---
title: "沒有標註資料的第一版 Auto：硬性篩選、規則與語意路由"
date: 2026-12-15
category: ai
type: deep-dive
tags: [llm-routing, model-routing, embedding, classification, litellm, cost-optimization]
lang: zh-TW
tldr: "第一版 Auto 不需要訓練路由器用的標註資料：先用權限、資料區域、模態、工具與 context 長度排除不能用的模型，再依任務類別從合格清單挑最便宜的，分類信心不夠就退回候選中最強的模型，沒有候選就回明確錯誤。語意路由的門檻要用自家流量的標註樣本校準，semantic-router 1.x 預設沒有門檻。"
description: "自己做第一版 Auto 的做法：硬性篩選清單、任務類別對照合格模型、信心低時退回強基線；用 LiteLLM 的規則評分器、semantic-router 的語意路由與決策模型當分類器，並說明語意門檻怎麼校準、為什麼相似度不是答對機率。"
draft: false
series:
  name: "AI Auto Model——自動選模與 LLM 路由"
  order: 2
---

> :globe: [English version](/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing-en)

沒有任何標註資料，也做得出一個可控、可解釋的 Auto。做法是四步。先用硬性條件排除不能用的模型，再判斷請求屬於哪個任務類別，然後從該類別「已確認夠好」的模型清單裡挑最便宜的。分類信心不夠、或清單和剩下的候選沒有交集時，退回候選中最強的模型。全部被排除時回明確錯誤，不放寬政策。這樣設計，最壞情況就是「固定用強模型」，不會更差。

這裡的「沒有標註資料」，指的是不需要訓練路由器用的大批偏好或品質標註（那是 order 3 的路線）。你仍然需要兩份小資料：每個任務類別幾十題的評估集，用來決定哪些模型合格；以及幾十筆標好類別的真實請求，用來校準分類器的信心。

[order 1](/posts/ai/2026-12-14-llm-auto-model-products) 結尾提到，十個產品的 Auto 骨子裡多半是同一件事：先篩、再分類、再挑便宜的。這一篇把它拆成你自己做得出來的版本。讀完你應該能為自己的模型池寫出硬性篩選清單與「任務類別 → 候選模型」對照表，並說出語意路由的門檻要拿什麼資料校準。

範例沿用 [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview) 的情境：小型 SaaS 團隊的 AI 助理，模型池有便宜快速的 S、中階的 M、前沿推理的 L，流量分短翻譯、產品文件問答、coding agent 修 bug 三種。

## 第一版長什麼樣

下圖是一個請求從進來到被交給某個模型的完整路徑。三個判斷各有一條「不通過」的出口，每條都走到終點：要嘛退回強基線，要嘛明確拒絕。

```diagram
title: 一個請求怎麼一路被篩到一個模型
desc: 請求先經硬性篩選，沒有候選就回明確錯誤；有候選就分類，信心不夠或該類別的合格清單與候選沒有交集，都退回候選中最強的模型；兩關都過才在合格清單裡選最便宜的。
caption: 強基線是「通過篩選的候選中最強的模型」，只要有候選就一定存在，所以失敗終點只有一個。
step: 請求進來，先用權限、資料區域、模態、工具、context 長度做硬性篩選
step: 篩完一個候選都不剩，回明確錯誤，不放寬政策
step: 有候選就分類；校準後的信心低於門檻，退回強基線
step: 信心夠，就查這個類別的合格清單；清單和候選沒有交集，也退回強基線
step: 有交集，就在交集裡選最便宜的模型
---
<svg viewBox="0 0 640 624">
  <path class="dg-line" d="M240 30V48" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M240 108V132" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line dg-line--warn" d="M344 180H428" marker-end="url(#arrow-warn)" data-step="2"/>
  <path class="dg-line" d="M240 224V252" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line dg-line--dashed" d="M344 300H504Q512 300 512 308V328" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M240 344V372" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line dg-line--dashed" d="M344 420H504Q512 420 512 412V392" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line" d="M240 464V492" marker-end="url(#arrow)" data-step="5"/>

  <circle class="dg-dot" cx="240" cy="24" r="6" data-step="1"/>

  <g data-step="1">
    <rect class="dg-box" x="144" y="52" width="192" height="56" rx="6"/>
    <text class="dg-label" x="240" y="70" text-anchor="middle" dominant-baseline="central">硬性篩選</text>
    <text class="dg-sub" x="240" y="92" text-anchor="middle" dominant-baseline="central">權限・區域・工具・長度</text>
  </g>

  <g data-step="2">
    <path class="dg-box" d="M240 136L344 180L240 224L136 180Z"/>
    <text class="dg-label" x="240" y="170" text-anchor="middle" dominant-baseline="central">還有候選？</text>
    <text class="dg-sub" x="240" y="192" text-anchor="middle" dominant-baseline="central">至少一個通過</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--warn" x="432" y="152" width="176" height="56" rx="6"/>
    <text class="dg-label" x="520" y="170" text-anchor="middle" dominant-baseline="central">明確失敗</text>
    <text class="dg-sub" x="520" y="192" text-anchor="middle" dominant-baseline="central">回錯誤，不放寬政策</text>
  </g>

  <g data-step="3">
    <path class="dg-box" d="M240 256L344 300L240 344L136 300Z"/>
    <text class="dg-label" x="240" y="290" text-anchor="middle" dominant-baseline="central">分類信心夠？</text>
    <text class="dg-sub" x="240" y="312" text-anchor="middle" dominant-baseline="central">校準後 ≥ 門檻</text>
  </g>

  <g data-step="3 4">
    <rect class="dg-box" x="424" y="332" width="176" height="56" rx="6"/>
    <text class="dg-label" x="512" y="350" text-anchor="middle" dominant-baseline="central">強基線</text>
    <text class="dg-sub" x="512" y="372" text-anchor="middle" dominant-baseline="central">候選中最強的模型</text>
  </g>

  <g data-step="4">
    <path class="dg-box" d="M240 376L344 420L240 464L136 420Z"/>
    <text class="dg-label" x="240" y="410" text-anchor="middle" dominant-baseline="central">清單有交集？</text>
    <text class="dg-sub" x="240" y="432" text-anchor="middle" dominant-baseline="central">合格清單 ∩ 候選</text>
  </g>

  <g data-step="5">
    <rect class="dg-box dg-box--accent" x="144" y="496" width="192" height="56" rx="6"/>
    <text class="dg-label" x="240" y="514" text-anchor="middle" dominant-baseline="central">選最便宜的</text>
    <text class="dg-sub" x="240" y="536" text-anchor="middle" dominant-baseline="central">交集中單價最低</text>
  </g>

  <text class="dg-edge dg-text--warn" x="386" y="168" text-anchor="middle" dominant-baseline="central" data-step="2">否</text>
  <text class="dg-edge" x="250" y="238" text-anchor="start" dominant-baseline="central" data-step="3">是</text>
  <text class="dg-edge" x="386" y="288" text-anchor="middle" dominant-baseline="central" data-step="3">否</text>
  <text class="dg-edge" x="250" y="358" text-anchor="start" dominant-baseline="central" data-step="4">是</text>
  <text class="dg-edge" x="386" y="408" text-anchor="middle" dominant-baseline="central" data-step="4">否</text>
  <text class="dg-edge" x="250" y="478" text-anchor="start" dominant-baseline="central" data-step="5">是</text>

  <line class="dg-rule" x1="20" y1="576" x2="620" y2="576"/>
  <text class="dg-tag" x="20" y="600" dominant-baseline="central">圖例</text>
  <rect class="dg-box dg-box--accent" x="76" y="592" width="16" height="16" rx="3"/>
  <text class="dg-small" x="100" y="600" dominant-baseline="central">依類別放行</text>
  <path class="dg-line dg-line--dashed" d="M204 600H236"/>
  <text class="dg-small" x="244" y="600" dominant-baseline="central">退回強基線</text>
  <rect class="dg-box dg-box--warn" x="348" y="592" width="16" height="16" rx="3"/>
  <text class="dg-small" x="372" y="600" dominant-baseline="central">拒絕請求</text>
</svg>
```

這張圖有兩個刻意的順序：

- **「還有候選？」放在分類之前。** 硬性篩選後一個模型都不剩，分類器就不用呼叫了。分類器如果是 LLM 或外部 API，這一步同時省下一次呼叫和一次資料外送。
- **強基線定義成「候選中最強的模型」，不是固定某一個。** 如果強基線寫死成 L，而這個請求因為資料區域把 L 排除了，退回 L 就違反政策。改成「依你事先排好的強弱順序，取候選裡排最前面的」，只要有候選就有強基線。

## 第一步：硬性篩選，先排除不能用的

硬性篩選回答的是「這個模型能不能接這個請求」，不是「好不好」。任何一條不符就排除，被排除的模型不進後面的比較。最少要列這六條：

| 條件 | 排除什麼 | 資料從哪來 |
|---|---|---|
| 權限 | 這個使用者、團隊或 API key 沒被核准使用的模型 | 管理員白名單 |
| 資料區域 | 請求含有限定區域的資料，而模型端點不在該區域 | 端點部署位置、合約 |
| 模態 | 請求有圖片或音訊，模型只吃文字 | 模型能力表 |
| 工具呼叫 | 請求帶工具定義，模型不支援 tool calling | 模型能力表 |
| 結構化輸出 | 請求要求 JSON schema，模型不支援 | 模型能力表 |
| context 長度 | 輸入＋預留輸出＋協定開銷超過模型上限 | 模型能力表、token 計數 |

context 長度最容易算錯。要算的不只是使用者的訊息，還有 system prompt、工具定義（coding agent 的工具定義常常占掉請求的一大塊），以及要預留給輸出的 token。[LiteLLM 的 Auto Routing](https://docs.litellm.ai/docs/proxy/auto_routing) 有一個「context 放不下就升級到下一層」的檢查，估算範圍就包含 system、instructions 與序列化後的工具定義，而且預設只用到上限的 95%，留一點餘裕。

現成產品不一定替你做這一步。[Microsoft Foundry 的 model router](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router) 文件寫：「The effective context window is the smallest context window among the models in your pool」。池子裡只要有一個短 context 模型，整個路由器能保證的長度就被它拉低；長請求只有剛好被送到長 context 模型，才會成功。Foundry 的建議是自己另建一個只有長 context 模型的子集。LiteLLM 那邊，Auto Router 本身不宣告 context 長度，真正的檢查要另外打開 pre-call checks，前面提到的升級檢查也預設關閉。兩家的共同點是：**長度篩選不會自動發生，要你自己放進第一步。**

篩完一個都不剩時，回明確錯誤。這裡要分清兩種失敗：

- **政策失敗**：沒有任何模型同時符合權限、區域、能力與長度。這時悄悄放寬（例如把歐盟資料送到美國端點）會讓 Auto 變成繞過政策的後門，[order 1](/posts/ai/2026-12-14-llm-auto-model-products) 提過 Kiro 的 Auto 可以路由到白名單外的模型，就是這類問題。應該回錯誤，訊息寫明是哪一條條件沒有模型滿足。
- **可用性失敗**：分類器逾時、壞掉。這時退回保守路線是對的。LiteLLM 的做法是分類器失敗就改用規則評分器，文件寫「A plugin that is down degrades routing; it never fails the request」。

兩者的差別在於：可用性失敗時，候選本身仍然合法，只是少了選擇依據；政策失敗時，候選根本是空的。

## 第二步：任務類別 → 合格清單 → 最便宜

硬性篩選留下的候選都「能用」，接下來要決定「誰夠好」。第一版不預測每個請求的品質，而是先把流量分成少數幾個任務類別，每個類別事先確認一份「品質過關」的模型清單，執行時在清單與候選的交集裡挑最便宜的。

以貫穿情境為例，對照表大致長這樣：

| 任務類別 | 合格清單（由便宜到貴） | 依據 |
|---|---|---|
| 短翻譯、改寫語氣 | S、M | 抽樣比對後 S 的錯誤率可接受 |
| 文件問答：查價格 | S、M | 答案就在文件某一段，照抄即可 |
| 文件問答：退款 | M、L | 要正確套用退款條件，答錯有金錢後果 |
| 文件問答：技術問題 | M、L | 要跨段落推理，S 常漏條件 |
| 修 bug（coding agent） | M、L | 要多步工具呼叫與長 context |

「依據」那欄是這張表的重點。合格清單不是憑印象排的，而是每個類別拿幾十到上百個真實請求，讓候選模型各答一遍，人工或用評分規則判斷誰過關。這份小型評估集也是之後 order 5 比基線時要用的資料。沒有這一步，表格只是把直覺寫成設定檔。

### 品質門檻是講得清楚的旋鈕

「合格」可以進一步寫成一個允許的品質差距。兩家雲端產品都這樣設計，而且把旋鈕的意思寫在文件上：

- [Amazon Bedrock 的 Intelligent Prompt Routing](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html) 讓你選一個 fallback model 當錨點，再設「response quality difference」。文件的例子：設 10%、以 Nova Lite 為錨點，路由器只有在預測 Nova Pro 的回應品質好超過 10% 時才換過去。
- [Foundry model router](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router) 的三種模式就是三種品質帶：Balanced 在最佳模型「1–2%」的品質範圍內挑最省的，Cost 放寬到「5–6%」，Quality 完全不管成本。

這兩個旋鈕好用的地方在於可以講清楚：「我們允許品質比最強候選低 2% 以內，換取成本」，主管與稽核聽得懂。差別在於 Bedrock 與 Foundry 用模型去預測每個請求的品質，第一版則用每個類別的離線評估結果代替這個預測，粒度粗，但每一格都能追溯到評估資料。

## 分類器：規則、語意比對、決策模型

「這個請求屬於哪個類別」需要一個分類器。三種做法都不需要標註資料就能起步，差在成本、延遲與可解釋性。

### 規則：LiteLLM 的七維加權評分器

最便宜的分類器是規則。LiteLLM Auto Routing 的預設分類器是一個啟發式評分器，零 API 呼叫、不到一毫秒，從七個面向替請求打分，再依分數分到 SIMPLE、MEDIUM、COMPLEX、REASONING 四層：

| 面向 | 抓什麼 | 預設權重 |
|---|---|---|
| codePresence | 「function」「class」「api」「database」等詞 | 0.30 |
| reasoningMarkers | 「step by step」「think through」「analyze」 | 0.25 |
| technicalTerms | 「architecture」「distributed」「encryption」 | 0.25 |
| tokenCount | 很短（少於 15）或很長（多於 400） | 0.10 |
| simpleIndicators | 「what is」「define」、打招呼 | 0.05 |
| multiStepPatterns | 「first…then」、編號步驟 | 0.03 |
| questionComplexity | 多個問號 | 0.02 |

另外有一條硬規則：提問裡出現兩個以上 reasoning marker，不管加權分數多少都直接送 REASONING。

這張表適合當範本，原因不在權重本身，而在兩個設計決定：

- **只看真人的那句提問。** LiteLLM 從訊息列表裡由新到舊找「最後一則真人寫的提問」，先剝掉 `<system-reminder>` 這類由 harness（coding agent 外層的執行框架）注入的區塊，tool 輸出一律不算。文件的說法是：這樣「fix this typo」和「refactor the auth subsystem」才會各自被評分，不會因為共用一段四萬 token 的 system prompt 被分到同一層。
- **system prompt 不能觸發推理層。** reasoning marker 只讀真人提問，所以一段寫著「Always think step by step」的 system prompt 不會讓整個 session 的每個請求都被送到 REASONING。

規則的弱點也很明顯：關鍵字表是通用的。LiteLLM 文件自己舉例，內建清單有「tcp」但沒有「udp」、有「api」但沒有「kafka」，要靠 `custom_technical_keywords` 補。規則只看字面，同一個意思換個說法就認不出來。站上的 [Multi-Model Routing 開源工具篇](/posts/ai/2026-04-02-multi-model-routing-opensource-tools) 拆過另一套 14 維度評分器與 budget ladder（先用便宜模型、驗證不過再升級），可以對照著看；gateway 本身的路由、重試與 fallback 設定見站上的 [LiteLLM 篇](/posts/ai/2026-08-22-litellm-gateway)，只依 metadata 分流的 conditional routing 見 [Portkey 篇](/posts/ai/2026-08-22-portkey-ai-gateway)。

### 語意路由：拿例句比相似度

語意路由解決「換個說法就認不出來」的問題。每個類別寫幾個例句（utterance），系統把例句轉成 embedding 向量存起來；請求進來時也轉成向量，看它和哪個類別的例句最接近。[aurelio-labs/semantic-router](https://github.com/aurelio-labs/semantic-router) 是這類做法常見的開源實作，[LiteLLM 舊版的 semantic auto router](https://docs.litellm.ai/docs/proxy/auto_routing_semantic) 底層用的就是這個套件（這個舊版現在已標為 deprecated，新版把語意比對收進關鍵字規則）。

semantic-router 文件對例句的建議是：照使用者實際的說法寫，涵蓋同一件事的不同問法，每個類別 5 到 20 句起步，類別越寬或和鄰居越像就寫越多。

語意比對同樣用在其他地方：從幾百個工具裡挑幾個給模型看（站上的 [tool selection 篇](/posts/ai/2026-06-04-tool-selection-at-scale)），或讓 RAG 系統先判斷問題類型再決定怎麼檢索（[Query Classification 篇](/posts/ai/2026-03-12-query-classification-adaptive-routing)）。這兩篇講的機制可以直接套到選模型上。

### 決策模型當分類器

第三種是讓一個小模型讀請求、回答「屬於哪一類」。可以是一般的小 LLM 加結構化輸出，也可以是專門做分類決策的模型，例如 Jev 這類[決策模型](/posts/tech/2026-10-22-ai-model-family-decision-models)。LiteLLM 的 LLM classifier 與 JEV classifier、semantic-router 1.x 的 `DecisionRouter` 都是這種做法。

它比 embedding 比對更能讀懂上下文。LiteLLM 文件舉的例子是：助理回「計畫在這裡，很複雜，要執行嗎？」，使用者回「yes」；只看使用者那句，路由器會把「yes」分到最便宜的一層。打開讓分類器也看到前一輪助理回覆的選項，才判斷得出這個「yes」批准的是一件複雜工作。代價是每個請求多一次模型呼叫，而且前幾輪對話會被送到分類器的供應商那裡；這個選項預設關閉，原因之一就是它會改變資料外送範圍。

三種分類器不互斥。常見的組合是：關鍵字規則先攔明確的情況（LiteLLM 的 `keyword_tier_rules` 就在評分器之前跑），剩下的交給語意比對或決策模型。

## 門檻要用自己的資料校準

語意路由最常被誤用的是門檻。分類器總會給出一個「最接近的類別」，門檻決定接近到什麼程度才算數；低於門檻就當成「不屬於任何類別」，走強基線。

這個門檻在 semantic-router 的兩個大版本之間改過意思：

| | 0.x | 1.x（截至 1.4.0） |
|---|---|---|
| 參數名 | `score_threshold` | `confidence_threshold` |
| 預設值 | 每個 encoder 各有預設，例如 OpenAI `text-embedding-3-small` 是 0.3、FastEmbed 是 0.5 | **沒有預設**：沒設就永遠回傳最接近的類別，不管多弱 |
| 門檻比的是什麼 | 原始相似度 | `fit()` 之後是校準過的機率 |

網路上常見的 `from semantic_router import RouteLayer` 只存在於 0.0.x；0.1 起改名 `SemanticRouter`，1.x 再改成 `IndexedRouter`。照舊教學升級到 1.x，最危險的不是 import 失敗，而是門檻消失：[遷移指南](https://docs.aurelio.ai/docs/semantic-router/v1/user-guide/guides/migration-to-v1)寫，0.x 時離題問題通常會回 `name=None`，1.x 沒設門檻就一律有類別。如果你的「信心不夠就走強基線」靠的是 `None`，升級後這條保護就不見了。

### 原始相似度為什麼不能直接當門檻

[semantic-router 的校準文件](https://github.com/aurelio-labs/semantic-router/blob/main/docs/user-guide/features/calibration.md)第一句就講原因：「A raw similarity of 0.8 means something different for every encoder, every set of routes and every kind of query.」換一個 embedding 模型、加一個類別，同一個 0.8 的意思就變了。

1.x 的解法是 `fit()`：拿一批標好類別的問題，學一條「原始分數 → 最接近的類別確實是對的機率」的曲線。預設用 Platt scaling（擬合一條 S 形曲線，幾十筆標註就夠），資料到幾百筆以上可以改用 isotonic regression（只假設「分數越高越可信」的階梯曲線）。`fit()` 回傳的報告有 `accuracy` 與 `ece`（expected calibration error，宣稱的信心和實際準確率平均差多少，0 最好）。校準之後，0.85 的信心才代表「這個類別大約 85% 的時候是對的」，門檻也才變成一個講得清楚的政策。

校準資料有三條規則，都來自官方文件：

1. **不能用例句本身來 fit。** 例句一定會在索引裡找到自己，相似度接近 1，真實問題永遠到不了。用例句 fit，校準器會學到「只有接近完美的分數才可信」，真實問題全部被判成沒把握、湧向強基線。`fit()` 偵測到這種情況會發出警告。
2. **要有「不屬於任何類別」的樣本，標成 `None`。** 沒有它們，校準器學不到「離題」長什麼樣。
3. **測試集和校準集分開。** 用 `evaluate()` 在沒拿來 fit 的資料上量準確率，門檻要在這份資料上挑。文件的說法是：試幾個值，挑「錯誤你承受得起」的那一個。

這批資料從哪來？從自家流量抽樣，請人標類別。這和合格清單的評估集一樣，量不大：Platt scaling 幾十筆就能起步。但它必須是你的流量，換 encoder 或改類別都要重新 fit。

### 門檻放在哪一個類別

semantic-router 1.x 的門檻可以設在三個地方，優先序是單次呼叫 > 單一類別 > 整個 router。文件的例子是：判錯成本高的類別設 0.95，判錯成本低的設 0.6。

放到選模型的情境，「判錯成本高」的通常是**會把請求送去便宜模型的那個類別**。以文件問答為例，把一個退款問題誤判成「查價格」，它就會被送到 S，答錯了有金錢後果；反過來把查價格誤判成退款，只是多花一點錢用 M。所以嚴格的門檻要設在「查價格」上，而不是「退款」上。

### 相似度不是答對機率

校準過的信心也只回答一件事：**這個請求被分到這個類別，分對的機率是多少。** 它不回答「分到這個類別後，選中的模型會答對嗎」。後者取決於合格清單有沒有做對，是兩個獨立的錯誤來源。

LiteLLM 文件在 JEV 分類器的段落講得很直接：記錄下來的 `classifier_probabilities`（TypeSafe 是提供 Jev 的公司）「describe TypeSafe's choice, not independently measured correctness」。站上的[語意相似 ≠ 檢索相關篇](/posts/ai/2026-06-04-semantic-similarity-retrieval-relevance-gap)談的是同一個陷阱的檢索版本：兩段文字很像，不代表一段回答得了另一段。

### 一段可以照著改的範例

下面這段依 semantic-router 1.4.0 官方文件的 API 寫成，沒有附執行輸出；例句用英文，是因為範例 encoder `BAAI/bge-small-en-v1.5` 是英文模型。中文流量要換多語 encoder，換了就要重新 `fit()`。

```python
# pip install "semantic-router[fastembed]==1.4.0"
from semantic_router import IndexedRouter, Route
from semantic_router.encoders import FastEmbedEncoder

routes = [
    # 判錯會把請求送去便宜模型，門檻設嚴
    Route(name="pricing", confidence_threshold=0.9, utterances=[
        "how much is the pro plan", "do you offer annual discounts",
        "what does the team tier include", "is there a free trial"]),
    Route(name="refund", utterances=[
        "I want my money back", "I was charged twice",
        "how do I cancel and get a refund", "you billed me after I cancelled"]),
    Route(name="technical", utterances=[
        "the export keeps failing", "webhook returns 401",
        "sync stopped after the update", "SSO login loops forever"]),
]
router = IndexedRouter(
    encoder=FastEmbedEncoder(name="BAAI/bge-small-en-v1.5"),
    routes=routes,
    confidence_threshold=0.7,   # 沒有自己門檻的類別用這個
)

# X_calib／y_calib：從真實流量抽樣標註，不含上面的例句；離題問題標 None
report = router.fit(X=X_calib, y=y_calib)   # FitReport(method, n, accuracy, ece)
print(report, router.evaluate(X=X_test, y=y_test))  # 測試集不能和校準集重疊

QUALIFIED = {                     # 類別 → 合格清單（由便宜到貴），來自離線評估
    "pricing":   ["S", "M"],
    "refund":    ["M", "L"],
    "technical": ["M", "L"],
}
STRENGTH = ["L", "M", "S"]        # 強弱順序，強基線取候選中排最前的

class NoEligibleModel(Exception):
    """政策失敗：沒有模型同時符合權限、區域、模態、工具與長度。"""

def pick(query: str, candidates: set[str]) -> tuple[str, str]:
    """candidates 是硬性篩選後剩下的模型；回傳（模型, 寫進決策日誌的理由）。"""
    if not candidates:
        raise NoEligibleModel("no model satisfies permissions / region / modality / tools / context")
    fallback = next(m for m in STRENGTH if m in candidates)
    try:
        choice = router(query)    # 低於門檻時 choice.name 與 choice.confidence 都是 None
    except Exception as exc:      # 可用性失敗：分類器壞了，退回強基線，不讓請求失敗
        return fallback, f"cause=classifier_error error={type(exc).__name__}"
    allowed = [m for m in QUALIFIED.get(choice.name, []) if m in candidates]
    if allowed:
        return allowed[0], f"cause=category category={choice.name} confidence={choice.confidence:.2f}"
    return fallback, f"cause=fallback category={choice.name} confidence={choice.confidence}"
```

分類器出錯時，`pick` 走的是圖上「信心不夠」那條路：退回強基線，請求照常完成。`pick` 回傳的第二個值是給決策日誌的理由。[order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview) 講過，沒有這份日誌，上線後就答不出「品質下降是不是路由造成的」。LiteLLM 也是每個決策寫一行帶 `cause=` 的日誌（規則評分、關鍵字命中、語意命中、LLM 分類），方便事後依原因分組統計。

## 語意路由的盲點：依來源分流，不是依難度

語意路由分的是「這個請求在講什麼」，不是「這個請求有多難」。兩者常常相關，但不相等。

[Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762)（2026-10）測了六個商用路由器，指出其中一種常見模式叫 **semantic matching**：同一個資料來源的題目難度高低都有，多數路由器卻把同一來源幾乎整批送到同一個模型，看起來是依「題目從哪來」分流，而不是依難度。依類別路由的 [vLLM Semantic Router](https://github.com/vllm-project/semantic-router) 在這項指標上最明顯。作者舉的例子是：如果訓練資料裡的數學題剛好偏難，路由器就學會把所有數學題都送強模型，連很簡單的也一樣。

這項研究的條件是單回合、英文、公開基準題，不是真實流量；但它點出的機制在第一版一樣存在。「技術問題」這個類別裡，有「怎麼重設密碼」也有「跨區同步為什麼偶爾漏資料」，合格清單只能照最難的那一端排，簡單的那些就被多付了錢。

第一版可以做的事有三件：

1. **類別切在難度會分開的地方。** 如果「技術問題」裡的難度落差太大，與其切更多主題類別，不如切成「設定與操作」和「除錯與推理」。
2. **在評估集裡看類別內的難度分布。** 同一類別的題目，S 有的過、有的不過，就代表這個類別混了難度，合格清單會被最難的那批決定。
3. **候選不要太多。** 同一篇研究發現，在他們的模型組合上，三個（多數情況兩個）挑對的模型就接近能達到的最好結果，多放模型只是多了選錯的機會。S、M、L 三個已經夠用。

## 三種流量走一遍

| 流量 | 硬性篩選後 | 分類 | 結果 |
|---|---|---|---|
| 短翻譯、改寫語氣 | S、M、L 都過 | 不需要語意路由：請求來自翻譯功能的固定入口，直接用規則標成「翻譯」 | 合格清單 S、M，選 S |
| 文件問答 | 文件含客戶資料時，限定區域會排除部分端點 | 語意路由分查價格、退款、技術問題；查價格門檻 0.9 | 查價格且信心 ≥ 0.9 → S；退款、技術問題 → M；信心不夠 → 候選中最強的 |
| coding agent 修 bug | 要工具呼叫、輸入動輒數萬 token，S 被排除，只剩 M、L | 類別固定是「修 bug」 | 合格清單 M、L，選 M；context 超過 M 的上限時 M 也被排除，只剩 L |

翻譯流量說明一件常被忽略的事：**能用規則就不要用語意。** 請求從哪個功能入口進來、帶哪個 metadata，本身就是最準的分類訊號，不需要 embedding。LiteLLM 的 custom classifier 也是這個想法，文件舉的例子是依團隊或租戶方案決定層級，根本不看提問內容。

修 bug 流量說明另一件事：第一步的硬性篩選常常就決定了大半。只剩 M、L 時，路由能省的空間本來就小；而 agent 長對話每輪重選還會丟掉 prompt 快取，這筆帳留到 order 6 算。

## 怎麼確認第一版沒有比強基線差

這個設計的保證是「最壞情況等於固定用強模型」。這個保證要成立，有三個前提：

1. 硬性篩選沒有漏排（否則會送到根本接不了的模型）。
2. 合格清單是用評估資料定的，不是憑印象。
3. 信心門檻是在自家流量上校準過的。

上線前至少比三個數字：同一批請求在「全部用強基線」「全部用最便宜的合格模型」與「第一版 Auto」下的品質與成本。成本那一側要把分類器自己的花費算進去。LiteLLM 回報 Auto Router 省了多少時，基線取「最難那一層裡最貴的模型」，並扣掉分類器呼叫的成本；文件也提醒這個數字可以是負的，因為換模型會讓新模型的快取從冷的開始。完整的比較方法（配對比較、信賴區間、跟兩模型隨機挑比）在 order 5。

## 自我檢查

模型能力表（虛構情境；k＝1,000 token）：

| 模型 | 模態 | context 上限 | 工具呼叫 | 可用資料區域 |
|---|---|---|---|---|
| S | 文字 | 32k | 不支援 | 美國、歐盟 |
| M | 文字、圖片 | 128k | 支援 | 美國、歐盟 |
| L | 文字、圖片 | 200k | 支援 | 美國 |

下面五個請求，各有哪些模型在打分前就該被排除？

- (a) 中翻英一段話，輸入約 1k token，預留輸出 1k。
- (b) 客戶上傳一張發票截圖，問能不能退款。
- (c) coding agent 修 bug：輸入 100k token、預留輸出 16k、工具定義約 6k、system prompt 與訊息格式等協定開銷約 2k，需要工具呼叫。
- (d) 歐盟客戶的文件問答，資料必須留在歐盟，輸入（含檢索到的文件）約 40k token。
- (e) 歐盟客戶的 coding agent session，資料必須留在歐盟，輸入 150k token，需要工具呼叫。

答案：

- (a) 都不排除，三個都進入分類。
- (b) 排除 S（不支援圖片）。
- (c) 排除 S（不支援工具，長度也不夠）。M 要算總量：100k＋16k＋6k＋2k＝124k，在 128k 之內，保留，但只剩 4k 餘裕；L 保留。如果你照 LiteLLM 的預設只用上限的 95%，M 的可用長度約 121.6k，就該排除，只剩 L。
- (d) 排除 S（40k 加上輸出超過 32k）與 L（不在歐盟），只剩 M。
- (e) S 不支援工具、M 長度不夠、L 不在歐盟，三個全被排除。回明確錯誤，寫明「沒有模型同時符合歐盟資料區域與 150k context」，不要為了讓請求成功而把資料送到美國。

判準：模態不支援、context 不夠（輸入＋預留輸出＋協定開銷）、資料區域不符、工具不支援，任一條成立就排除；全部被排除時回明確錯誤，不放寬政策。

## 下一步：有資料之後

第一版的合格清單與門檻都是人定的，粒度停在「類別」：同一類別裡的難題和簡單題，拿到的是同一份清單。如果你手上累積了「同一題，強模型和弱模型誰答得好」的偏好資料，就可以讓模型直接學「這一題強模型會不會贏」，把判斷細到每個請求。[order 3](/posts/ai/2026-12-16-llm-auto-model-learned-routing) 講這條路線：RouteLLM 學的是什麼、門檻怎麼定，以及為什麼換一批流量就可能退回隨機。

## 參考資料

- [LiteLLM Docs — [Beta] Auto Routing](https://docs.litellm.ai/docs/proxy/auto_routing)（文件更新 2026-12-14）
- [LiteLLM Docs — Semantic Auto Router (deprecated)](https://docs.litellm.ai/docs/proxy/auto_routing_semantic)
- [aurelio-labs/semantic-router](https://github.com/aurelio-labs/semantic-router)（v1.4.0，2026-12-08）
- [semantic-router — Calibration and thresholds](https://github.com/aurelio-labs/semantic-router/blob/main/docs/user-guide/features/calibration.md)
- [semantic-router — Migrating to v1](https://docs.aurelio.ai/docs/semantic-router/v1/user-guide/guides/migration-to-v1)
- [semantic-router — Routes](https://github.com/aurelio-labs/semantic-router/blob/main/docs/user-guide/components/routes.md)
- [Microsoft Learn — What is model router in Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router)（更新 2026-11-20）
- [AWS — Understanding intelligent prompt routing in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html)
- [Wang et al. — Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762)（arXiv 2610.02762，2026-10-02）
- [vLLM Semantic Router](https://github.com/vllm-project/semantic-router)
- 站內：[Multi-Model Routing 開源工具與實作](/posts/ai/2026-04-02-multi-model-routing-opensource-tools)、[語意相似 ≠ 檢索相關](/posts/ai/2026-06-04-semantic-similarity-retrieval-relevance-gap)、[幾百個工具怎麼選得準](/posts/ai/2026-06-04-tool-selection-at-scale)、[Query Classification](/posts/ai/2026-03-12-query-classification-adaptive-routing)、[決策模型怎麼選](/posts/tech/2026-10-22-ai-model-family-decision-models)、[LiteLLM gateway](/posts/ai/2026-08-22-litellm-gateway)、[Portkey](/posts/ai/2026-08-22-portkey-ai-gateway)
