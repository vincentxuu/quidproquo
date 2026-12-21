---
title: "agent 對話中途換模型的代價：快取重寫、推理狀態與換模型的時機"
date: 2026-12-19
category: ai
type: deep-dive
tags: [llm-routing, model-routing, prompt-caching, kv-cache, coding-agent, cost-optimization, copilot-fusion]
lang: zh-TW
tldr: "agent 長對話中途換模型，新模型要用寫入價重新處理整段歷史：快取讀取約是輸入價的 0.1 倍、寫入 1.25 倍，同單價的兩個模型之間換一次，那一輪的歷史輸入成本是不換時的 12.5 倍。前幾輪的推理內容也可能被 API 靜默丟掉。所以預設留在同一個模型，只在第一輪、compaction 之後，或任務明顯改變、硬性條件逼你換時才換。"
description: "多輪 agent 對話裡逐輪重新選模的代價：prompt 快取為什麼換模型就要重寫、換去與換回差在哪（GitHub Copilot Fusion 與 LiteLLM 的線上數字）、Anthropic 與 OpenAI 換模型時怎麼處理推理狀態、改寫歷史為什麼會 400、工具迴圈中為什麼不要換，以及 OpenRouter、Copilot、Requesty、LiteLLM、Microsoft Foundry 各怎麼把對話黏在同一個模型上；附一個六回合修 bug session 在三種策略下的帳單算例。"
draft: false
series:
  name: "AI Auto Model——自動選模與 LLM 路由"
  order: 6
---

> :globe: [English version](/posts/ai/2026-12-19-llm-auto-model-multi-turn-switching-en)

在 agent 的長對話裡每輪重新選模，候選模型價位相近時，會比一直用同一個模型更貴；價差大時，換模型造成的快取重寫會吃掉大部分本來能省下的錢。本文的算例裡，每輪重選把一半回合交給便宜模型，輸入帳單只比整段用貴模型少 3%；同樣三輪貴、三輪便宜，只在邊界換的策略少了 38%。原因是快取：前幾輪的上下文已經被目前的模型算過、存成快取，後面每一輪只要付約十分之一的輸入價就能重用。中途換到另一個模型，新模型讀不到這份快取，整段歷史要用寫入價重新算一次。兩個模型單價相同時，換的那一輪光是歷史部分的輸入成本，就是不換時的 12.5 倍。

換模型還有一筆不在帳單上的代價：前幾輪模型的推理內容（thinking、reasoning item），新模型可能讀不到，API 會直接把它丟掉，不報錯。所以實用的規則是：預設留在同一個模型，只在不會浪費快取的時間點換，也就是第一輪與 compaction（把較早的回合壓成摘要、縮短上下文）之後。對話中途，只有任務明顯改變、模型不健康，或需要新的硬性能力時才換。

[order 5](/posts/ai/2026-12-18-llm-auto-model-router-evaluation) 的所有證據都來自單回合：一題進來、一個模型回答。評測商用路由器的 Misguided 作者也在限制段寫明：他們只評單回合；逐輪套用這種路由反而可能吃虧，因為有 KV 快取，換模型不是免費的（「this myopic approach applied per-turn can hurt performance since with KV caching, switching models is not free」）。這一篇處理這件事：agent 長對話中每輪重新選模，快取、推理狀態和工具呼叫各會發生什麼，以及什麼時候才值得換。讀完你應該能替自己的 agent 寫出換模型的時機規則，並估算一次換模型要多付多少快取重寫成本。

範例沿用 [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview) 的情境：小型 SaaS 團隊的 AI 助理，模型池有便宜快速的 S、中階的 M、前沿推理的 L。前幾篇主要用翻譯與文件問答兩種單回合流量；這一篇輪到第三種，工程師在 coding agent 裡修 bug 的多回合 session。

## 快取是「這個模型」算過的狀態

模型讀進一段輸入時，會替每個 token 算出中間狀態（key 與 value，合稱 KV），後面的 token 靠它回頭參照前文。[OpenAI 的 prompt caching 文件](https://developers.openai.com/api/docs/guides/prompt-caching)這樣定義快取：把一段可重用前綴的 KV 狀態存起來，下一個請求的開頭完全相同、又找到對應的快取項目時，就直接重用，不必再算一次。KV 狀態本身怎麼算、為什麼佔記憶體，站上的[台大 ML2026 KV cache 篇](/posts/ai/2026-09-30-ntu-ml2026-kv-cache)與 [CMU 11-868 serving 篇](/posts/ai/2026-09-30-cmu11868-serving-at-scale-kv-cache)有完整說明。

從這個定義可以直接推出三件事：

- **快取綁定模型。** KV 是某一組權重算出來的，換一組權重就用不上。OpenAI 在「哪些設定會影響快取前綴」的表裡第一列就是 `model`；GitHub 的 [Copilot 用量最佳化指南](https://docs.github.com/en/copilot/tutorials/optimize-ai-usage)寫得更直接：別的模型用不了這個模型的快取，下一個請求要從頭重建（「A different model can't reuse another model's cache」）。
- **前綴要完全相同。** [Anthropic 的文件](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)寫明快取命中需要提示片段百分之百相同（「100 percent identical prompt segments」）。前綴中間改了一個字，從那裡以後都要重算。
- **快取會過期。** Anthropic 預設 5 分鐘（每次命中會重新計時，另有 1 小時選項）；OpenAI 在 GPT-5.6 以後的模型預設至少 30 分鐘（另有 12 小時選項）。

價格是這樣算的：寫入是一般輸入價的 1.25 倍，Anthropic 的 5 分鐘快取和 OpenAI 預設的 30 分鐘快取都是；命中讀取約是 0.1 倍。Anthropic 部分新模型的讀取更便宜，例如 Claude Opus 5.5 是 0.05 倍。prompt caching 在 Claude Code 裡實際怎麼省錢，見站上的 [Claude Code 方案分析](/posts/ai/2026-04-02-agent-cli-claude-code)。

## 換一次模型要多付多少

設歷史有 H 個 token，舊模型的輸入單價是 p_舊，新模型是 p_新。這一輪只看歷史那段的輸入成本：

> 不換：0.1 × p_舊 × H（讀快取）
> 換：1.25 × p_新 × H（新模型從頭寫入）

兩個模型單價相同時，換的那一輪歷史成本是不換的 1.25 ÷ 0.1 ＝ 12.5 倍。這裡假設新模型會把整段歷史寫進快取；在 Claude API 上用手動斷點時，可以不標 `cache_control`，讓這一輪的歷史以一般輸入價（1.0 倍）計，倍數變成 10 倍，結論不變，只是之後的回合就沒有快取可讀。單價不同時，**換的方向**決定一切：

- **往便宜的換。** 新模型單價要低於舊模型的 1/12.5，換的那一輪才比留著讀舊快取便宜。例如單價是 1/20 時，換的那一輪是 1.25 × 1/20 ＝ 0.0625，低於 0.1，當輪就回本。價差沒有這麼大時，換下去那一輪仍然比較貴，要靠之後幾輪在便宜模型上讀快取，以及輸出單價的差距，才能把多付的寫入賺回來。
- **往貴的換。** 從 S 換到單價 20 倍的 L，是 1.25 × 20 ＝ 25，對比留在 S 讀快取的 0.1，那一輪的歷史成本是 250 倍。

H 越大，這筆差距越大。GitHub 在 [Copilot Fusion 的文章](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)裡把它寫成設計原則：換一次的代價，隨歷史長度與目前模型快取的熱度一起增加（「The cost of a switch grows with the length of the history and the warmth of the current model's cache」）。agent session 越後面，上下文越長，往上換一次就越貴。

## 換去與換回：兩份線上數字

### GitHub：多模型分工時，快取幾乎留不住

GitHub 2026-12-07 的 Fusion 文章公開了一個早期遙測數字。多個模型分工時，某個模型家族的「同模型回合」只有約十分之一以完整快取命中開始；同一個模型單獨跑時，接近十分之九。文章給的原因是工作在不同角色之間移動，對話前綴跟著改變：同一個模型的兩個回合之間，其他角色的工作改動了它看到的前綴，模型沒換，前綴對不上，一樣沒有命中。前綴具體改了哪些部分，文章沒有說。

他們的對策是把快取穩定當成設計限制：

- **一個 root 模型擁有對話。** 評審、批評者只讀需要的內容、回傳意見，不接手主對話的上下文。
- **預設保留。** 後續回合優先選「保留目前 root 模型與工作流形狀」的方案。線上實驗裡，這讓更換 root 模型的回合從 52% 降到 37%。
- **值得才換。** 任務真的變了才重新路由，例如從小修補變成跨模組重構，其他時候不動。

GitHub 也量了「重新檢查任務」本身的價值。Copilot CLI 的線上實驗裡，session 中途用使用者最近的訊息重新判斷任務，和整個 session 只路由一次相比，使用者流失少 10.5%，成本多 7%。重新判斷不等於每輪都換，它是在判斷「任務變了沒」。

Copilot 的 Auto 選模用同一個原則。GitHub [2026-06-17 的文章](https://blog.github.com/ai-and-ml/github-copilot/getting-more-from-each-token-how-copilot-improves-context-handling-and-model-routing/)說它只在自然的快取邊界換模型：第一輪，因為還沒有快取可丟；以及 compaction 之後，因為 Copilot 把舊回合摘要掉，前綴本來就重設了。兩個邊界之間，選定的模型不動，讓快取持續累積。

### LiteLLM：換回來時，快取多半還在

LiteLLM 的 [Auto Router 快取文件](https://docs.litellm.ai/docs/auto_router/prompt_caching)提出相反方向的觀察：換模型不等於把快取清掉（「A switch is not an eviction」）。他們在自家 gateway 的真實流量上量了 4,684 次「換回之前用過的模型」，在 5 分鐘 TTL 下有 97.4% 快取仍然有效。

同一份量測裡，路由加快取比「全部送一個前沿模型、也開快取」便宜 37% 到 69%；路由器不開快取，成本則約是固定模型開快取的 4 倍。這些是廠商自述，路由器的三個檔次全是 Claude 家族（Claude Haiku 4.5、Claude Sonnet 5、Claude Opus 5），基線是全送 Opus。依 Anthropic 的價目表，這三個模型的輸入單價是每百萬 token 1、2、5 美元，最大價差只有 5 倍。

### 兩份數字不衝突

把兩邊的條件攤開，就看得出它們量的是不同的事：

- **第一次換去一定要寫。** LiteLLM 量的是「換回」；換去一個這段對話還沒用過的模型，那一輪照樣是整段寫入。
- **換回只省到離開前那一段。** 舊模型的快取停在你離開的那一輪，離開期間新增的回合，換回時還是要寫。
- **價差和後續回合決定換下去划不划算。** LiteLLM 的三個檔次最大價差 5 倍，沒有一組超過 12.5 倍，換下去的那一輪都比留著貴；省下來的錢來自之後在便宜檔次上讀快取的回合、輸出單價的差距，以及換回時快取多半還在。GitHub 的多家族角色分工改變了前綴，又是同價位模型之間來回，快取損失就直接變成成本。

所以判斷的單位不是「換不換」，而是**換的頻率、換的方向、價差，加上快取 TTL**。下一節用一個 session 把這四件事放在一起算。

## 貫穿例子：六回合修 bug session，三種策略

工程師在 coding agent 裡修一個「匯出 CSV 偶爾少一列」的 bug。session 有六回合：

1. 描述症狀、貼錯誤紀錄。
2. agent 讀相關檔案。
3. 找出根因（分頁邊界少算一筆）。
4. compaction 之後，寫修補。
5. 跑測試、修 lint。
6. 寫 commit 訊息與修補說明。

三種策略：

- **每輪重選**：路由器只看當輪訊息，判斷要推理就給 L、偏執行就給 M，於是 L、M 交替。
- **整段用 L**：session 一開始選 L，之後不動。
- **邊界才換**：第 1 輪依任務選 L；第 3 輪結束後 compaction，前綴本來就要重寫，這時換成 M 做後半的執行工作。

```diagram
title: 每輪重選在六回合裡因換模型多寫了四次快取，邊界才換的策略一次也沒有
desc: 三條泳道是三種策略，六欄是六個回合，第 3 與第 4 輪之間有一次 compaction。每輪重選在第 2、3、5、6 輪都因換模型而整段或部分重寫；整段用 L 與邊界才換只在第 1 輪和 compaction 後寫入，其中邊界才換在 compaction 那一輪換成 M，沒有多付。
caption: 示意，數字是本文的算例：每輪送出的上下文依序約 30k、45k、60k token，第 3 輪後 compaction 成 25k，再增為 40k、55k；只算輸入，寫入 1.25 倍、命中 0.1 倍，L 與 M 的輸入單價比 20:4，以 L 每千 token＝1 單位計；每輪都把快取斷點推到最新內容（例如 Anthropic 的自動快取），所以每輪新增、沒命中的 token 都以寫入價計；所有回合都在快取 TTL 內。實際線上數字見 GitHub Copilot Fusion 部落格（2026-12-07）的早期遙測：多個模型分工時，某個模型家族的同模型回合只有約 1/10 以完整快取命中開始，單獨跑時近 9/10。
---
<svg viewBox="0 0 440 336">
  <text class="dg-sub" x="12" y="20" dominant-baseline="central">回合</text>
  <text class="dg-sub" x="134" y="20" text-anchor="middle" dominant-baseline="central">1</text>
  <text class="dg-sub" x="186" y="20" text-anchor="middle" dominant-baseline="central">2</text>
  <text class="dg-sub" x="238" y="20" text-anchor="middle" dominant-baseline="central">3</text>
  <text class="dg-sub" x="290" y="20" text-anchor="middle" dominant-baseline="central">4</text>
  <text class="dg-sub" x="342" y="20" text-anchor="middle" dominant-baseline="central">5</text>
  <text class="dg-sub" x="394" y="20" text-anchor="middle" dominant-baseline="central">6</text>
  <line class="dg-rule" x1="8" y1="36" x2="432" y2="36"/>
  <line class="dg-rule" x1="8" y1="108" x2="432" y2="108"/>
  <line class="dg-rule" x1="8" y1="180" x2="432" y2="180"/>
  <line class="dg-rule" x1="8" y1="252" x2="432" y2="252"/>
  <line class="dg-line dg-line--dashed" x1="264" y1="36" x2="264" y2="252"/>
  <text class="dg-label" x="12" y="62" dominant-baseline="central">每輪重選</text>
  <text class="dg-sub" x="12" y="84" dominant-baseline="central">輸入 153.50</text>
  <text class="dg-label" x="12" y="134" dominant-baseline="central">整段用 L</text>
  <text class="dg-sub" x="12" y="156" dominant-baseline="central">輸入 157.75</text>
  <text class="dg-label" x="12" y="206" dominant-baseline="central">邊界才換</text>
  <text class="dg-sub" x="12" y="228" dominant-baseline="central">輸入 97.55</text>
  <rect class="dg-chip" x="112" y="50" width="44" height="44" rx="6"/>
  <text class="dg-label" x="134" y="63" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="134" y="82" text-anchor="middle" dominant-baseline="central">寫</text>
  <rect class="dg-chip dg-chip--warn" x="164" y="50" width="44" height="44" rx="6"/>
  <text class="dg-label" x="186" y="63" text-anchor="middle" dominant-baseline="central">M</text>
  <text class="dg-sub" x="186" y="82" text-anchor="middle" dominant-baseline="central">重寫</text>
  <rect class="dg-chip dg-chip--warn" x="216" y="50" width="44" height="44" rx="6"/>
  <text class="dg-label" x="238" y="63" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="238" y="82" text-anchor="middle" dominant-baseline="central">部分</text>
  <rect class="dg-chip" x="268" y="50" width="44" height="44" rx="6"/>
  <text class="dg-label" x="290" y="63" text-anchor="middle" dominant-baseline="central">M</text>
  <text class="dg-sub" x="290" y="82" text-anchor="middle" dominant-baseline="central">寫</text>
  <rect class="dg-chip dg-chip--warn" x="320" y="50" width="44" height="44" rx="6"/>
  <text class="dg-label" x="342" y="63" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="342" y="82" text-anchor="middle" dominant-baseline="central">重寫</text>
  <rect class="dg-chip dg-chip--warn" x="372" y="50" width="44" height="44" rx="6"/>
  <text class="dg-label" x="394" y="63" text-anchor="middle" dominant-baseline="central">M</text>
  <text class="dg-sub" x="394" y="82" text-anchor="middle" dominant-baseline="central">部分</text>
  <rect class="dg-chip" x="112" y="122" width="44" height="44" rx="6"/>
  <text class="dg-label" x="134" y="135" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="134" y="154" text-anchor="middle" dominant-baseline="central">寫</text>
  <rect class="dg-chip" x="164" y="122" width="44" height="44" rx="6"/>
  <text class="dg-label" x="186" y="135" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="186" y="154" text-anchor="middle" dominant-baseline="central">命中</text>
  <rect class="dg-chip" x="216" y="122" width="44" height="44" rx="6"/>
  <text class="dg-label" x="238" y="135" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="238" y="154" text-anchor="middle" dominant-baseline="central">命中</text>
  <rect class="dg-chip" x="268" y="122" width="44" height="44" rx="6"/>
  <text class="dg-label" x="290" y="135" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="290" y="154" text-anchor="middle" dominant-baseline="central">寫</text>
  <rect class="dg-chip" x="320" y="122" width="44" height="44" rx="6"/>
  <text class="dg-label" x="342" y="135" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="342" y="154" text-anchor="middle" dominant-baseline="central">命中</text>
  <rect class="dg-chip" x="372" y="122" width="44" height="44" rx="6"/>
  <text class="dg-label" x="394" y="135" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="394" y="154" text-anchor="middle" dominant-baseline="central">命中</text>
  <rect class="dg-chip" x="112" y="194" width="44" height="44" rx="6"/>
  <text class="dg-label" x="134" y="207" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="134" y="226" text-anchor="middle" dominant-baseline="central">寫</text>
  <rect class="dg-chip" x="164" y="194" width="44" height="44" rx="6"/>
  <text class="dg-label" x="186" y="207" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="186" y="226" text-anchor="middle" dominant-baseline="central">命中</text>
  <rect class="dg-chip" x="216" y="194" width="44" height="44" rx="6"/>
  <text class="dg-label" x="238" y="207" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="238" y="226" text-anchor="middle" dominant-baseline="central">命中</text>
  <rect class="dg-chip dg-chip--accent" x="268" y="194" width="44" height="44" rx="6"/>
  <text class="dg-label" x="290" y="207" text-anchor="middle" dominant-baseline="central">M</text>
  <text class="dg-sub" x="290" y="226" text-anchor="middle" dominant-baseline="central">寫</text>
  <rect class="dg-chip" x="320" y="194" width="44" height="44" rx="6"/>
  <text class="dg-label" x="342" y="207" text-anchor="middle" dominant-baseline="central">M</text>
  <text class="dg-sub" x="342" y="226" text-anchor="middle" dominant-baseline="central">命中</text>
  <rect class="dg-chip" x="372" y="194" width="44" height="44" rx="6"/>
  <text class="dg-label" x="394" y="207" text-anchor="middle" dominant-baseline="central">M</text>
  <text class="dg-sub" x="394" y="226" text-anchor="middle" dominant-baseline="central">命中</text>
  <text class="dg-sub" x="264" y="270" text-anchor="middle" dominant-baseline="central">虛線：compaction，前綴重設</text>
  <line class="dg-rule" x1="8" y1="290" x2="432" y2="290"/>
  <text class="dg-sub" x="12" y="312" dominant-baseline="central">圖例</text>
  <rect class="dg-chip dg-chip--warn" x="52" y="304" width="16" height="16" rx="2"/>
  <text class="dg-sub" x="76" y="312" dominant-baseline="central">換模型造成的重寫</text>
  <rect class="dg-chip dg-chip--accent" x="200" y="304" width="16" height="16" rx="2"/>
  <text class="dg-sub" x="224" y="312" dominant-baseline="central">換模型但沒有多付</text>
</svg>
```

帳單（只算輸入，單位與計價假設同圖說：每輪新增、沒命中快取的 token 都以 1.25 倍寫入價計；金額不四捨五入，百分比取整數）：

| 策略 | 六輪的模型 | 換模型造成的重寫 | 輸入成本 | 相對整段用 L |
|---|---|---|---|---|
| 每輪重選 | L M L M L M | 4 輪 | 153.50 | 97% |
| 整段用 L | L L L L L L | 0 | 157.75 | 100% |
| 邊界才換 | L L L M M M | 0 | 97.55 | 62% |

讀這張表要注意三件事：

- **每輪重選和邊界才換用的模型一模一樣**：都是三輪 L、三輪 M。假設各回合的輸出量相近，輸出費用也就差不多，差別全在快取（兩種策略把 L、M 排在不同回合，輸出量差很多時這個假設就不成立）。每輪重選有一半回合交給 M，輸入帳單卻只比整段用 L 少 3%。
- **換回有用，但跨不過 compaction。** 每輪重選的第 3 輪換回 L 時，L 在第 1 輪留下的 30k 快取還在，只需寫入第 2、3 輪新增的部分，這是 LiteLLM 說的「換回時快取還在」。第 5 輪又換回 L，這次 compaction 已經重設前綴，L 手上的舊快取對不上，這一輪送出的 40k 全部重寫，單這一輪就付 50 單位。
- **邊界才換的那次換模型是免費的。** compaction 之後整段前綴本來就要重寫，這時換成 M，只是把這筆寫入改用 M 的單價付。

這個算例也說明邊界策略的風險。假設第 6 輪工程師突然要求順便重構整個匯出模組，任務明顯變難。邊界才換的策略若在這時換回 L，L 手上的快取是第 3 輪、compaction 之前的前綴，compaction 已經把前綴換成摘要，對不上，所以這一輪的 55k 要整段用 L 的寫入價重寫，付 68.75 單位，總額變成 161.75，比整段用 L 還貴。這是 GitHub 說的「值得才換」：任務變了要換，但換之前要知道這次換的價錢，有時候更好的做法是開一個新 session，只帶摘要過去。

## 推理狀態：換模型時被靜默丟掉的東西

快取丟了，多付的是錢。推理狀態丟了，付的是品質，而且不會出現在錯誤率上。

推理模型在回答前產生的思考內容，API 會用加密區塊交還給你（Anthropic 叫 thinking block，OpenAI 叫 reasoning item），下一輪你把它原封不動送回去，模型就能延續前幾輪的推理。換模型時，兩家都會把新模型讀不了的部分拿掉：

- **Anthropic。** [thinking 文件](https://platform.claude.com/docs/en/build-with-claude/thinking)寫：一個 thinking block 只有產生它的模型和特定幾個模型讀得懂，換模型時 API 會忽略或丟掉目標模型讀不了的區塊，不計費、不報錯，Claude 會在沒有那段推理的情況下回答。哪些模型讀得懂哪些，文件有逐一列出，而且和方向有關：在 Claude API 上，從 Claude Opus 5.5 往上換到 Claude Fable 5.1 會保留推理，反方向就丟掉。
- **OpenAI。** [reasoning 文件](https://developers.openai.com/api/docs/guides/reasoning)寫：保存下來的推理只能在同一個模型家族內重用；換家族，或在同家族內換到能力較低的模型，API 會移除 reasoning item，原因是防止蒸餾。同家族往上換則可以保留。

這兩條規則有一個共同的後果：**往便宜的模型換，正是推理最容易被丟的方向。** 上一節的價格分析說換下去最省錢，這裡則是它的另一面：帳單下降，新模型卻是在沒有前面推理的情況下接手。兩家都提供一個觀察點：回應裡的 `input_transformations` 會列出這次被移除的區塊與原因（OpenAI 的原因碼是 `model_mismatch`）。把它記進日誌，才看得到這種靜默降質，order 8 會再回到這類「錯誤率看不到」的失效。

Anthropic 的 [preserved thinking 文件](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking)還補了一個實作重點：換回原模型時，被丟掉的區塊會重新被讀到，因為 API 從來不改你送的 `messages`。推理只有在你自己的程式把它刪掉時才會永久消失。所以文件的建議是：不要自己刪 thinking，也不要替每個模型各存一份歷史。

## 改寫歷史與工具呼叫：有時報錯，有時靜默

改寫歷史與在工具迴圈中換模型，後果不一定是報錯：同一種動作，換一家 API 或換一個設定，可能拿到 400，也可能只是推理被靜默拿掉。所以不能靠錯誤率發現這類問題。

- **改寫前文會 400。** Anthropic 對支援 preserved thinking 的模型做前綴檢查：你的程式改了 `system`、`tools` 或任何一則較早的訊息，改動之後的每個 thinking block 都會檢查失敗，請求可能拿到 400（可以用 `prefix_mismatch_behavior` 改成丟掉失敗的區塊）。直接修改 thinking block 本身，一律 400。OpenAI 從 GPT-6.2 開始，前綴被改動時會移除之後的 reasoning item，不報錯。
- **路由器最容易踩到的就是這條。** 換到另一家的模型時，常見的做法是把歷史轉成對方的格式、依對方的 context window 裁掉一些舊訊息、換一份 system prompt。每一項都是改寫歷史。LiteLLM 的文件把這列為少數該開 session 黏著的情況：一個模型產生的歷史，重播給另一家模型可能失敗，例如 Anthropic 的 `thinking` 區塊或 `cache_control` 標記被送到非 Anthropic 的檔次，或兩家的工具呼叫格式不同。
- **不要在工具迴圈中間換。** 這裡的「回合」指從使用者送出一個請求，到模型給出最終回覆的整段過程；中間模型發 `tool_use`、你回 `tool_result`、模型再決定下一步的工具迴圈，都算同一回合。Anthropic 的 thinking 文件也是這樣定義（「A tool-use loop is one assistant turn」）。接著看兩條規則：工具文件規定 `tool_result` 必須緊接在對應的 `tool_use` 之後，中間不能插入其他訊息，所以在迴圈中間換模型，沒有地方放交接訊息，新模型接手的是另一個模型開了頭、還沒結束的回合；thinking 文件規定一個回合只能用一種 thinking 設定，中途切換時 API 不報錯，而是靜默關掉那次請求的 thinking，也可能拿掉會讓回合結構不合法的 thinking block。再加上舊模型的 thinking block 本來就可能因為換模型被丟，在迴圈中間換，新模型就是在缺了這一回合推理的狀態下，接手一個做到一半的工具迴圈。回合結束、模型回到使用者之後，下一回合可以重新決定模型與 thinking 設定，這是沒有這些衝突的換點。

## 各家怎麼把對話黏在同一個模型上

截至 2026-12，提供自動選模的幾個產品都替多輪對話加了黏著機制，預設值差很多：

| 產品 | 預設 | 黏著方式 | 什麼時候仍會換 |
|---|---|---|---|
| [OpenRouter Auto](https://openrouter.ai/docs/guides/routing/routers/auto-router) | 每輪評估，但克制換模型 | 用 `session_id` 或訊息指紋認出同一段對話；同時黏住供應商 | 任務改變，或重複錯誤、測試失敗等訊號指向模型本身；能靠調 reasoning effort 解決就先調 effort |
| GitHub Copilot Auto、Fusion | 只在快取邊界換 | Auto 只在第一輪與 compaction 後換；Fusion 由一個 root 模型擁有對話，輔助模型只拿需要的上下文 | Fusion：任務真的改變時 |
| [Requesty](https://docs.requesty.ai/features/auto-routing) | 每段對話只分類一次 | 選定的模型釘 60 分鐘，用 `trace_id` 或對話內容認出同一段對話 | 不換；新的 `trace_id` 才重新決定 |
| [LiteLLM Auto Router](https://docs.litellm.ai/docs/proxy/auto_routing) | 每輪重新分類 | `session_affinity` 預設關（早期版本預設開）；v1.97.0 起 `deployment_affinity` 預設開，同一個模型群組內黏住同一個部署 | 開了 `session_affinity` 就不換，升級請求可把釘選往上移一檔 |
| [Microsoft Foundry model router](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router-how-it-works) | 每個請求獨立路由；用 `previous_response_id` 延續時，排名會參考前幾輪 | 預覽版 session affinity：`adaptive`（預設）在前文沒變、舊模型品質落在模式容許範圍內時保留；`sticky` 每輪先試舊模型，30 分鐘沒有成功請求就失效 | 政策、安全、能力、配額、可用性與故障轉移都優先於黏著 |

這張表有兩個值得注意的地方。

第一，**黏著有兩層**。一層是黏住模型，一層是黏住部署或供應商。同一個模型放在兩個區域、兩家雲上做負載平衡時，每個部署的快取只看到一部分回合；模型沒換，快取一樣接不上。LiteLLM 的 `deployment_affinity` 與 OpenRouter 的供應商黏著都在處理這一層。

第二，**「黏著」不是「永不換」**。Foundry 寫明政策、能力、可用性與故障轉移都優先於黏著，黏著只是盡力而為、不會讓請求失敗。OpenRouter 也會在重複錯誤時換。這些是快取以外、真的該換的理由，也是下一節規則的一部分。

## 換 effort 會不會比較便宜

effort 和模型是同一個「這一輪花多少算力」決定的兩個旋鈕（[order 1](/posts/ai/2026-12-14-llm-auto-model-products) 提過 OpenRouter 和 Fusion 會一起選）。OpenRouter 的文件說它在 effort 夠用時優先調 effort，不換模型。直覺上這比較便宜：模型沒變，快取應該還在。

實際上要看怎麼調。Anthropic 的文件寫，thinking 設定與 effort 等級會被渲染進 prompt 本身，所以「把任何 thinking 或頂層 effort 的變更都當成讓整份快取失效」；OpenAI 的快取文件也列了 `reasoning.effort`，因為它可能改寫隱藏的系統指示；GitHub 的指南則直接把「session 中途改 reasoning effort」列為讓快取失效的操作。直接改請求上的 effort 參數，快取的損失和換模型差不多。

兩家都提供了不破快取的做法，方式也一樣：**把變更附加在對話後面，不改前面。**

- **Anthropic**：[per-message effort](https://platform.claude.com/docs/en/build-with-claude/effort-per-message)（beta）。在 `messages` 裡加一則 `role: "system"` 的訊息改 effort，頂層參數不動，快取前綴就仍然相符。這則訊息要放在已送出內容之後，之後也不能移動或刪除。
- **OpenAI**：在 input 後面附加一個 `configuration_update` 項目改 effort，請求層級的 `reasoning.effort` 保持原值（GPT-6 以後的模型支援）。

用這種方式調 effort，快取還在；模型也沒換，推理狀態不會因為換模型而被移除。所以 order 1 那句「換 effort 比換模型便宜」要補一個條件：用對話內的設定更新來換才成立。

## 什麼時候值得換：一份可以照抄的規則

把前面的證據收成規則，可以直接寫進 agent 的路由設定：

1. **第一輪選好，之後預設不動。** 第一輪沒有快取可丟，是唯一免費的選擇點。
2. **在自然邊界重新評估。** compaction 之後、使用者開新任務或新 session 時，前綴本來就要重寫，這時換模型不多付。
3. **中途只有三種理由換。** 硬性條件改變（需要看圖、上下文超過目前模型的視窗、政策限制）；模型不健康（逾時、限流，處理方式在 order 8）；任務明顯變了（從小修補變成跨模組重構，或同一個錯誤重複出現、測試一直失敗）。
4. **換之前算一下價錢。** 多付的輸入成本約是 H × (1.25 × p_新 − 0.1 × p_舊)。往上換、歷史又長時，考慮開新 session 只帶摘要。
5. **工具迴圈跑完再換。** 不要在 `tool_use` 與 `tool_result` 之間換模型。
6. **先調 effort，而且用對話內的設定更新。** 不要直接改頂層參數。
7. **送完整歷史，不要替模型改寫。** 不刪 thinking、不替每個模型各存一份歷史；跨供應商要轉格式時，改用 session 黏著。
8. **把副任務交給子代理，而不是換主模型。** GitHub 的指南建議子代理用便宜模型：子代理有自己的 session，不繼承主對話歷史，也就不影響主代理的快取。
9. **記錄看得到的訊號。** 每輪記下用了哪個模型、快取讀寫 token 數，以及 `input_transformations` 裡被移除的推理。

回到貫穿情境，修 bug 流量的設定可以寫成：第一輪依任務選 L 或 M；compaction 後重新評估；工具迴圈中不換；測試連續失敗兩次才往上換，並在日誌裡記下這次換模型多付的寫入成本。翻譯和文件問答兩種流量多半是單回合或很短的追問，order 2 到 order 5 的逐請求路由照用即可。

## 自我檢查

問題：一段 agent 對話的上下文有 100k token，快取讀取是輸入價的 0.1 倍、寫入是 1.25 倍。第 4 輪換到另一個單價相同的模型，這一輪的歷史輸入要多付多少？如果第 5 輪又換回原模型呢？

答案：

- **第 4 輪**：不換時，100k 以讀取價計，等於 10k token 的一般輸入費；換了以後，新模型要以寫入價處理整段，等於 125k token 的一般輸入費。這段輸入成本是不換時的 12.5 倍，多付了相當於 115k token 的一般輸入費。
- **第 5 輪換回**：原模型的快取如果還在 TTL 內（Anthropic 預設 5 分鐘、OpenAI 新模型預設 30 分鐘），前 100k 可以命中，只需要寫入第 4 輪新增的那段；過了 TTL 就要再整段重寫一次。
- **延伸**：Claude Opus 5.5 的快取讀取是 0.05 倍，同樣的換法就是 25 倍。回到讀取 0.1 倍的模型：換到單價只有 1/20 的模型時，寫入只要 1.25 × 1/20 ＝ 0.0625，反而比留下來讀快取的 0.1 便宜（舊模型若是 0.05 倍讀取的 Opus 5.5，0.0625 就比 0.05 貴，不再回本）；反方向換上去則是 250 倍。

判準：把換的次數、方向和 TTL 一起算，不要只看單價。

## 下一步：離線算得出帳單，品質要上線才看得到

這一篇算的是錢：換一次模型要多寫多少快取、在哪些時間點換不多付。另一半看不到：換模型後推理被丟、新模型在別人寫的歷史上接手，品質有沒有變差，離線的帳單算不出來。[order 7](/posts/ai/2026-12-20-llm-auto-model-online-rollout) 接著處理這件事：決策日誌要記什麼、shadow 與小流量實驗怎麼做，以及怎麼在真實流量上確認路由器沒有讓品質悄悄下降。

## 參考資料

- [Wang et al. — Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762)（arXiv 2610.02762 v1，2026-10-02；預印本；Limitations「Single-turn routing」）
- [GitHub Blog — Copilot Fusion: #1 among coding agents, at one-third the cost](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)（2026-12-07；廠商自述，含線上實驗）
- [GitHub Blog — Getting more from each token: How Copilot improves context handling and model routing](https://blog.github.com/ai-and-ml/github-copilot/getting-more-from-each-token-how-copilot-improves-context-handling-and-model-routing/)（2026-06-17；廠商自述）
- [GitHub Docs — Optimizing your AI usage](https://docs.github.com/en/copilot/tutorials/optimize-ai-usage)（「Preserve the cache」「Use cheaper models for subagents」）
- [OpenAI — Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching)（「Which settings affect the cached prefix?」、Cache lifetime）
- [OpenAI — Reasoning models](https://developers.openai.com/api/docs/guides/reasoning)（Reasoning item removal across requests、configuration_update）
- [Anthropic — Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)（Pricing、cache storage and sharing）
- [Anthropic — Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking)（Switching models mid-conversation、Thinking and prompt caching、thinking with tool use）
- [Anthropic — Preserved thinking](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking)（Switch models and back、prefix check）
- [Anthropic — Per-message effort](https://platform.claude.com/docs/en/build-with-claude/effort-per-message)（beta）
- [Anthropic — Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)
- [LiteLLM — Auto Router: Prompt Caching](https://docs.litellm.ai/docs/auto_router/prompt_caching)、[Prompt Caching Works with Auto Router](https://docs.litellm.ai/blog/auto-router-prompt-caching-benchmark)（2026-07-31；廠商自述）
- [LiteLLM — Auto Routing（Session affinity、deployment affinity）](https://docs.litellm.ai/docs/proxy/auto_routing)、[v1.97.0 release notes](https://docs.litellm.ai/release_notes/v1.97.0/v1-97-0)（2026-08-16）
- [OpenRouter — Auto Router（Session stickiness）](https://openrouter.ai/docs/guides/routing/routers/auto-router)
- [Requesty — Auto Routing](https://docs.requesty.ai/features/auto-routing)
- [Microsoft Learn — How model router works](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router-how-it-works)（2026-11-18；Session affinity and prompt caching）
- 站內：[加快生成（下）——KV Cache（台大 ML2026）](/posts/ai/2026-09-30-ntu-ml2026-kv-cache)、[prefill／decode 拆分、KV cache 與異質硬體（CMU 11-868）](/posts/ai/2026-09-30-cmu11868-serving-at-scale-kv-cache)、[Claude Code 完整方案分析](/posts/ai/2026-04-02-agent-cli-claude-code)、本系列 [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview)、[order 1](/posts/ai/2026-12-14-llm-auto-model-products)、[order 5](/posts/ai/2026-12-18-llm-auto-model-router-evaluation)
