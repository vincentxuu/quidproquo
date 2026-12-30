---
title: "十個產品的 Auto 怎麼選模：訊號、控制、透明度與撤回"
date: 2026-12-14
category: ai
type: deep-dive
tags: [llm-routing, model-routing, openrouter, copilot, coding-agent, cost-optimization]
lang: zh-TW
tldr: "截至 2026-12，十個 Auto 裡有六家會標出實際用了哪個模型，Grok Build 預設隱藏，ChatGPT、Windsurf、Kiro 的文件沒寫；Kiro 的 Auto 還能路由到管理員核准清單外的模型。要稽核就選有揭露的，要鎖供應商先確認白名單管得住 Auto。"
description: "比較 ChatGPT、Gemini、GitHub Copilot、Grok Build Router、Windsurf、Kiro、OpenRouter、Microsoft Foundry、Amazon Bedrock、阿里雲百煉的 Auto 選模：看什麼訊號、能控制什麼、是否揭露所選模型、怎麼收費，以及 ChatGPT 為什麼把自動切換收回。"
draft: false
series:
  name: "AI Auto Model——自動選模與 LLM 路由"
  order: 1
---

> :globe: [English version](/posts/ai/2026-12-14-llm-auto-model-products-en)

截至 2026-12，十個有 Auto 的產品裡，同時讓你「限制候選、看到選了誰、不另付路由費」的只有 OpenRouter、GitHub Copilot 和阿里雲百煉。Microsoft Foundry 與 Amazon Bedrock 給控制與揭露，但另收路由費。Grok Build 預設不告訴你選了哪個模型，Kiro 的 Auto 甚至可以路由到管理員核准清單以外的模型。最大的消費產品 ChatGPT 則已經把自動切換收回，只留給 Business 方案與安全用途。

[order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview) 留下三個問題：看什麼訊號、能不能限制候選、會不會告訴你選了誰。這一篇再加一欄「怎麼收費」，逐家查一遍。讀完你應該能拿到一個新產品的 Auto，自己用這四欄查出它的行為，並判斷團隊要不要開、要不要鎖定候選。

## 選了哪十家

消費聊天兩家（ChatGPT、Gemini Apps）、coding agent 四家（GitHub Copilot、Grok Build Router、Windsurf Adaptive、Kiro Auto）、開發者 API 與雲端四家（OpenRouter、Microsoft Foundry、Amazon Bedrock、阿里雲百煉）。選法是每個使用場景都有代表、路由依據涵蓋規則、學習式與社群訊號，並收進有撤回或改版紀錄的產品。

這份名單偏美國廠商。非英語產品只收百煉，因為它的官方文件寫得出四欄；DeepSeek、豆包這類中國消費端產品只有第三方轉述，查不出四欄，所以不收。Claude Code 與 Codex 放在最後當對照：它們沒有依內容選模的 Auto。

所有產品行為以各家官方文件 2026-12-14 的版本為準。這些頁面幾週就改一次，引用前請回原頁確認。

## 四欄怎麼讀

- **路由訊號**：Auto 依什麼決定。常見的有請求內容（任務類型、難度、是否要工具）、系統健康度（哪個模型現在可用）、成本政策，以及對話歷史。
- **控制**：使用者或管理員能做什麼。最重要的是**能不能限制候選**，也就是設一份白名單（allow list），讓 Auto 只能在核准的模型之間挑；其次是模式（偏成本或偏品質）與能不能關掉。
- **揭露**：回應或介面上看不看得到實際用了哪個模型。沒有揭露，你無法稽核，也無法拿它跟固定用一個模型比。
- **計價**：依實際選到的模型收費、有沒有另收路由費、有沒有折扣，或乾脆用固定費率。

另外記一件事：**Auto 會不會同時選 reasoning effort**。reasoning effort 是推理模型「想多久」的旋鈕（low、medium、high 之類），換 effort 通常比換模型便宜，但不是一律不破快取：Anthropic 文件寫明改 `output_config.effort` 可能讓快取的訊息區塊失效，OpenAI 也把 reasoning effort 列為會影響快取比對的設定；要保住快取，得用 Anthropic 的逐則訊息 effort（beta）或 OpenAI 的 `configuration_update`。快取在多輪對話裡的代價留到 order 6 細講；這一篇只會在 Copilot 與 OpenRouter 的段落提到它們「沿快取邊界」或「傾向不換模型」。

## 十家一張圖

下圖每一列是一個產品，列名下方是它的路由訊號；四欄用實心、半滿、空心三級表示。重點欄是「揭露所選模型」，因為這一欄把十家分成兩派。

```diagram
title: 十個產品的 Auto 在四個面向上各做到哪裡
desc: 十個產品依消費聊天、coding agent、開發者 API 與雲端排列。OpenRouter 四欄全滿；Copilot、Foundry、Bedrock、百煉都揭露所選模型；ChatGPT、Windsurf、Kiro 沒有揭露或文件未寫，Grok Build 預設隱藏；Foundry 與 Bedrock 另收路由費。
caption: 依各家官方文件（2026-12-14 版本）的定性比較。空心包含「文件沒寫」；Gemini 的揭露依 Google 官方社群公告。列依消費聊天、coding agent、API 與雲端排序。
---
<svg viewBox="0 0 640 592">
  <rect class="dg-band dg-band--accent" x="360" y="12" width="80" height="508" rx="6"/>

  <text class="dg-label" x="312" y="30" text-anchor="middle" dominant-baseline="central">可限制</text>
  <text class="dg-label" x="312" y="56" text-anchor="middle" dominant-baseline="central">候選</text>
  <text class="dg-label dg-text--accent" x="400" y="30" text-anchor="middle" dominant-baseline="central">揭露</text>
  <text class="dg-label dg-text--accent" x="400" y="56" text-anchor="middle" dominant-baseline="central">所選模型</text>
  <text class="dg-label" x="488" y="30" text-anchor="middle" dominant-baseline="central">同時選</text>
  <text class="dg-label" x="488" y="56" text-anchor="middle" dominant-baseline="central">effort</text>
  <text class="dg-label" x="576" y="30" text-anchor="middle" dominant-baseline="central">不另收</text>
  <text class="dg-label" x="576" y="56" text-anchor="middle" dominant-baseline="central">路由費</text>
  <line class="dg-rule" x1="20" y1="76" x2="620" y2="76"/>

  <text class="dg-label" x="28" y="91" dominant-baseline="central">ChatGPT</text>
  <text class="dg-sub" x="28" y="111" dominant-baseline="central">需要時自動加思考（Business）</text>
  <circle class="dg-dot dg-dot--hollow" cx="312" cy="100" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="400" cy="100" r="9"/>
  <circle class="dg-dot" cx="488" cy="100" r="9"/>
  <circle class="dg-dot" cx="576" cy="100" r="9"/>
  <line class="dg-rule" x1="20" y1="122" x2="620" y2="122"/>

  <text class="dg-label" x="28" y="135" dominant-baseline="central">Gemini Apps</text>
  <text class="dg-sub" x="28" y="155" dominant-baseline="central">提示難度，兼顧用量額度</text>
  <circle class="dg-dot dg-dot--hollow" cx="312" cy="144" r="9"/>
  <circle class="dg-dot" cx="400" cy="144" r="9"/>
  <circle class="dg-dot" cx="488" cy="144" r="9"/>
  <circle class="dg-dot" cx="576" cy="144" r="9"/>
  <line class="dg-rule" x1="20" y1="166" x2="620" y2="166"/>

  <text class="dg-label" x="28" y="179" dominant-baseline="central">GitHub Copilot</text>
  <text class="dg-sub" x="28" y="199" dominant-baseline="central">任務複雜度＋即時健康度</text>
  <circle class="dg-dot" cx="312" cy="188" r="9"/>
  <circle class="dg-dot" cx="400" cy="188" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="488" cy="188" r="9"/><path class="dg-dot" d="M488 179A9 9 0 0 0 488 197Z"/>
  <circle class="dg-dot" cx="576" cy="188" r="9"/>
  <line class="dg-rule" x1="20" y1="210" x2="620" y2="210"/>

  <text class="dg-label" x="28" y="223" dominant-baseline="central">Grok Build Router</text>
  <text class="dg-sub" x="28" y="243" dominant-baseline="central">任務類型與複雜度分類器</text>
  <circle class="dg-dot dg-dot--hollow" cx="312" cy="232" r="9"/><path class="dg-dot" d="M312 223A9 9 0 0 0 312 241Z"/>
  <circle class="dg-dot dg-dot--hollow" cx="400" cy="232" r="9"/><path class="dg-dot" d="M400 223A9 9 0 0 0 400 241Z"/>
  <circle class="dg-dot dg-dot--hollow" cx="488" cy="232" r="9"/>
  <circle class="dg-dot" cx="576" cy="232" r="9"/>
  <line class="dg-rule" x1="20" y1="254" x2="620" y2="254"/>

  <text class="dg-label" x="28" y="267" dominant-baseline="central">Windsurf Adaptive</text>
  <text class="dg-sub" x="28" y="287" dominant-baseline="central">任務簡單或複雜</text>
  <circle class="dg-dot dg-dot--hollow" cx="312" cy="276" r="9"/><path class="dg-dot" d="M312 267A9 9 0 0 0 312 285Z"/>
  <circle class="dg-dot dg-dot--hollow" cx="400" cy="276" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="488" cy="276" r="9"/>
  <circle class="dg-dot" cx="576" cy="276" r="9"/>
  <line class="dg-rule" x1="20" y1="298" x2="620" y2="298"/>

  <text class="dg-label" x="28" y="311" dominant-baseline="central">Kiro Auto</text>
  <text class="dg-sub" x="28" y="331" dominant-baseline="central">未公開，只寫品質門檻</text>
  <circle class="dg-dot dg-dot--hollow" cx="312" cy="320" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="400" cy="320" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="488" cy="320" r="9"/>
  <circle class="dg-dot" cx="576" cy="320" r="9"/>
  <line class="dg-rule" x1="20" y1="342" x2="620" y2="342"/>

  <text class="dg-label" x="28" y="355" dominant-baseline="central">OpenRouter Auto</text>
  <text class="dg-sub" x="28" y="375" dominant-baseline="central">11 個面向＋價格與快取</text>
  <circle class="dg-dot" cx="312" cy="364" r="9"/>
  <circle class="dg-dot" cx="400" cy="364" r="9"/>
  <circle class="dg-dot" cx="488" cy="364" r="9"/>
  <circle class="dg-dot" cx="576" cy="364" r="9"/>
  <line class="dg-rule" x1="20" y1="386" x2="620" y2="386"/>

  <text class="dg-label" x="28" y="399" dominant-baseline="central">Microsoft Foundry</text>
  <text class="dg-sub" x="28" y="419" dominant-baseline="central">文字的複雜度與任務類型</text>
  <circle class="dg-dot" cx="312" cy="408" r="9"/>
  <circle class="dg-dot" cx="400" cy="408" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="488" cy="408" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="576" cy="408" r="9"/>
  <line class="dg-rule" x1="20" y1="430" x2="620" y2="430"/>

  <text class="dg-label" x="28" y="443" dominant-baseline="central">Amazon Bedrock</text>
  <text class="dg-sub" x="28" y="463" dominant-baseline="central">預測兩模型的品質差</text>
  <circle class="dg-dot" cx="312" cy="452" r="9"/>
  <circle class="dg-dot" cx="400" cy="452" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="488" cy="452" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="576" cy="452" r="9"/>
  <line class="dg-rule" x1="20" y1="474" x2="620" y2="474"/>

  <text class="dg-label" x="28" y="487" dominant-baseline="central">阿里雲百煉</text>
  <text class="dg-sub" x="28" y="507" dominant-baseline="central">請求內容，效果或成本優先</text>
  <circle class="dg-dot" cx="312" cy="496" r="9"/>
  <circle class="dg-dot" cx="400" cy="496" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="488" cy="496" r="9"/>
  <circle class="dg-dot" cx="576" cy="496" r="9"/>

  <line class="dg-rule" x1="20" y1="544" x2="620" y2="544"/>
  <text class="dg-tag" x="20" y="568" dominant-baseline="central">圖例</text>
  <circle class="dg-dot" cx="76" cy="568" r="7"/>
  <text class="dg-small" x="90" y="568" dominant-baseline="central">有</text>
  <circle class="dg-dot dg-dot--hollow" cx="128" cy="568" r="7"/><path class="dg-dot" d="M128 561A7 7 0 0 0 128 575Z"/>
  <text class="dg-small" x="142" y="568" dominant-baseline="central">有條件或部分</text>
  <circle class="dg-dot dg-dot--hollow" cx="248" cy="568" r="7"/>
  <text class="dg-small" x="262" y="568" dominant-baseline="central">沒有或文件未寫</text>
  <rect class="dg-band dg-band--accent" x="388" y="560" width="16" height="16" rx="3"/>
  <text class="dg-small" x="412" y="568" dominant-baseline="central">把十家分成兩派的一欄</text>
</svg>
```

各格的依據寫在下面各家的段落裡。

## 消費聊天：ChatGPT 與 Gemini

### ChatGPT：自動切換已收回

- **訊號**：GPT-5 上線時，[OpenAI](https://openai.com/index/introducing-gpt-5/) 說路由器看「conversation type, complexity, tool needs, and your explicit intent」，並用使用者切換模型、偏好與正確性持續訓練。現行說明頁只寫 Business 的 Higher intelligence 會「use additional thinking automatically while Instant is selected」。
- **控制**：依[〈Choosing a model in ChatGPT〉](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt)，只有 Business 能在 Settings > General 開關 Higher intelligence；Plus 與 Pro 改用訊息框旁的 thinking level 手動選。不能限制候選模型。
- **揭露**：訊息框顯示這段對話所選的模型；自動加思考時會不會另外標示，說明頁沒寫。
- **計價**：訂閱額度內，沒有路由費；Higher intelligence「can count toward your reasoning allowance」。

ChatGPT 現在還會自動換模型的情況只剩兩種。一是安全用途，release notes 2026-09-14 寫「ChatGPT can still switch automatically for safety purposes」。二是額度用完時降級，例如 Pro 200 方案用完 GPT-6 Pro 額度後「switches to GPT-5.6 Thinking at Medium」。

### ChatGPT 為什麼把自動切換收回

依 [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) 與媒體報導，時間線是：

| 日期 | 事件 |
|---|---|
| 2025-08-07 | GPT-5 上線，ChatGPT 變成「a single auto-switching system」 |
| 2025-08-08 | Sam Altman 公開說上線首日「the autoswitcher was out of commission for a chunk of the day, and the result was GPT-5 seemed way dumber」（[TechCrunch](https://techcrunch.com/2025/08/08/sam-altman-addresses-bumpy-gpt-5-rollout-bringing-4o-back-and-the-chart-crime/) 轉引） |
| 2025-08-12 | 模型選單加回 Auto、Fast、Thinking 三選一 |
| 2025-12-11 | 對 Free 與 Go 使用者移除推理模型的自動切換，改為預設 Instant |
| 2026-03-17 | Auto 移進模型選單的 Configure，變成「Auto-switch to Thinking」開關 |
| 2026-09-14 | 對 Plus 與 Pro 使用者全球退役「Instant 自動切到 Thinking」，網頁版移除 Higher intelligence |

官方在 2025-12-11 給的理由只有一句「To maximize choice」，沒有公布使用數據。從這條時間線能讀出的是兩件事：路由器一出錯，使用者感受到的是「模型變笨」，而不是「路由錯了」；以及就算路由器運作正常，使用者仍想自己決定要不要等推理模型。這兩點在 order 7、8 會再出現。

GPT 家族本身的分層與後來的命名，站上 [GPT 模型家族](/posts/tech/2026-08-24-ai-model-family-gpt)一篇有完整介紹。

### Gemini Apps：免費方案預設 Auto，而且同時選 thinking level

- **訊號**：依 [〈About Gemini models〉](https://support.google.com/gemini/answer/18648722)，Auto 會「select Hydrogen or a fast, lightweight model, as well as the appropriate thinking level for each prompt, while conserving your usage」。也就是同時選模型與 thinking level，並把用量額度算進去。
- **控制**：2026-10-09 起，沒有 Google AI 方案的使用者預設 Auto、不能手動選模型（[〈Changes to Gemini model access and limits〉](https://support.google.com/gemini/answer/17004136)）；付費方案可手動選。Auto 可在 Settings > Usage limits 關掉 Smart model selection，免費使用者關掉後只剩最輕量的模型。不能限制候選。
- **揭露**：Gemini 團隊在[官方社群公告](https://support.google.com/gemini/thread/472706487/understanding-auto-in-the-gemini-model-picker)寫，可以在回應下方的 Show thinking steps（行動版 See response details）看到實際用的模型。
- **計價**：計入以運算量計算的用量額度，沒有路由費。

兩份 Google 說明頁的說法不一致：〈About Gemini models〉說 Auto 只在 Hydrogen 和輕量模型之間選，要用更強的模型得手動選；10 月的變更公告則說需要深度推理的提示「may go to Flash or Pro」。前者用的是較新的模型命名，比較可能是現況；要確定就看回應下方標的是哪個模型。

## Coding agent：Copilot、Grok Build、Windsurf、Kiro

### GitHub Copilot：Auto 與 Fusion

Copilot 現在有兩個入口：[Auto](https://docs.github.com/en/copilot/concepts/models/auto-model-selection) 與 2026-10-28 [正式推出](https://blog.github.com/changelog/2026-10-28-route-and-orchestrate-models-with-github-copilot-fusion/)的 [Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion)。截至 2026-12，Fusion 文件列出的正式支援介面已涵蓋 VS Code、Visual Studio、Copilot CLI、GitHub Copilot app、JetBrains、GitHub.com 雲端與 GitHub Mobile；Auto 文件仍列 GitHub.com 雲端、GitHub Mobile、Visual Studio、Eclipse、Xcode。兩頁有重疊，判斷方式以 Auto 文件的說法為準：選單上看到 Fusion 而不是 Auto，就代表那個介面已經改用 Fusion。

- **訊號**：Auto 由兩套系統組成，「One system tracks real-time system health and availability, while the other evaluates task complexity」；[2026-05-20 的 changelog](https://github.blog/changelog/2026-05-20-auto-model-selection-now-routes-based-on-your-task-in-vs-code/) 列出的任務面向是推理、程式碼生成複雜度、除錯難度與工具調度。Fusion 用同類能力訊號，另外決定執行模式（單一模型、cascade、critique）。兩者都「Routing occurs along natural cache boundaries」，也就是盡量在不會浪費快取的時機才換模型（order 6）。
- **控制**：Auto「honors all model policies set by admins」，不會選到方案外、管理員排除或資料駐留限制下的模型；有 Efficiency、Balance、Intelligence 三個 tier。Fusion 讓企業管理員只對 Fusion 停用某個模型，也能把 Fusion 設成預設。Fusion High 與 Max 兩級只開放 Pro+、Max、Business、Enterprise。
- **揭露**：Auto 把滑鼠移到回應上就看得到用了哪個模型；Fusion 逐步顯示每一步的模型，並可在回應下方的 effort 名稱上看到用過的模型清單。
- **計價**：依實際用到的模型、照該模型標準價計，沒有另收路由費。付費方案用 Auto 打 9 折；Fusion 到 2026-12-31 前打 7 折。
- **effort**：Fusion 文件寫「Reasoning effort and model choice are set per step」；Auto 的文件沒提 effort，所以矩陣上記為半滿。

### Grok Build Router（原 Cursor Auto）：預設不告訴你選了誰

Cursor 的文件現在導向 Grok Build，原本的 Auto 以 [Grok Build Router](https://docs.grok.com/build/agents-window/cursor-router.md) 之名重新上線，只開放 Teams 與 Enterprise 方案；個人方案只有沿用舊邏輯的 Cost 模式（[Models & pricing](https://docs.grok.com/build/agents-window/models-and-pricing.md)）。Cursor 過去的計費方式見站上的 [Cursor CLI 方案分析](/posts/ai/2026-04-02-agent-cli-cursor)。

- **訊號**：「runs a classifier on each agent request and routes it based on task type and complexity」，挑「the most cost-effective model that still produces comparable quality」。
- **控制**：Cost、Balance、Intelligence 三種模式，新使用者預設 Balance；管理員可停用最多兩種模式、強制使用 Auto。「You can't hand-pick which model handles a request」，路由也「not configurable per request」；能做的是由管理員封鎖模型，全部可路由模型都被封鎖時會退回 Cost 模式的舊邏輯。
- **揭露**：Balance 與 Intelligence 模式下，管理員可選擇在回應開頭顯示路由到的模型，但「Hidden is the default and recommended, so results are judged on their own merit rather than by model name」。
- **計價**：Cost 模式從每週額度扣；Balance 與 Intelligence 依路由到的模型牌價計，第三方模型在團隊方案另加每百萬 token $0.25 的 Grok Build Token Rate（直接選第三方模型也一樣收）。

Grok Build 的立場是透明度的另一派：不給名字，讓使用者只看結果。代價是你無法稽核，也無法自己比較 Auto 跟固定模型。

### Windsurf Adaptive：固定費率

- **訊號**：依 [Devin 文件](https://docs.devin.ai/desktop/adaptive)，「Simple tasks get routed to fast, efficient models. Complex tasks get routed to more capable ones.」路由時也會考慮同一段對話留在同一個模型以利快取。
- **控制**：在模型選單選 Adaptive，之後的訊息都用它，可隨時切回指定模型。企業方案預設關閉，要管理員開啟；候選池受團隊的模型限制影響，但文件沒寫能不能自選候選。
- **揭露**：文件沒寫。
- **計價**：自助方案不論選到哪個模型，都用固定費率扣額度：每百萬 token 輸入 $0.50、輸出 $2.00、快取讀取 $0.10。企業方案則依路由選到的模型計。

固定費率讓帳單好預測，但也讓你看不出路由到底選了什麼。

### Kiro Auto：可以繞過白名單

- **訊號**：[Kiro 文件](https://kiro.dev/docs/models/)只寫「route each task to the optimal model automatically」，以及免費方案保證「Claude Sonnet-class quality or better」、付費方案「Claude Opus-class quality or better」。
- **控制**：[〈Available models〉](https://kiro.dev/docs/models/available-models/)的原句是本篇最需要注意的一句：

  > When Auto is enabled, it may route requests to any Active model available to the user's Kiro profile, including models outside the administrator's approved list.

  Auto 會留在 profile 的地理區域、不路由到實驗模型，但不受管理員核准清單約束。要只用核准模型，官方建議「block Auto and set an approved model as the default」。
- **揭露**：模型按鈕只顯示「Auto」；只有發生 fallback 時，對話紀錄才會寫出作答的模型。
- **計價**：Auto 是 credit 倍率的基準 1.0x，例如 Claude Opus 5.5 是 2.0x；沒有路由費。

## 開發者 API 與雲端：OpenRouter、Foundry、Bedrock、百煉

### OpenRouter Auto：三代引擎與自承

OpenRouter 的 Auto 換過三次做法：2025-01 [測試 Not Diamond 的 meta model](https://openrouter.ai/blog/announcements/happy-new-year-introducing-a-new-auto-router/)；2026-08-10 改成[依約 30 類任務與過去 7 天社群花費](https://openrouter.ai/blog/announcements/introducing-the-new-auto-router/)排名；2026-11-06 [從頭重做](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/)，改用決策模型。網路上「OpenRouter 依 7 日花費選模」的說法指的是 8 月那一版，已經不是現況。

- **訊號**：依 [Auto Router 文件](https://openrouter.ai/docs/guides/routing/routers/auto-router)，「A fast decision model rates eleven aspects of the request in one call」，包括任務類型、任務是否剛改變、難度、是否在意速度、是否需要視覺或程式碼庫知識；再和即時價格、快取狀態、基準成績一起權衡，「to pick both the model and the reasoning effort」。後續回合會參考這段對話裡模型是否吃力、已經快取了多少。
- **控制**：`allowed_models`「is a hard restriction」，支援萬用字元；`excluded_models` 優先於白名單；全部被排除時回 404。`cost_tier` 有 low、medium、high，預設 medium，比前一代貴，想接近舊行為就設 low。帳號層級可存預設並鎖定不讓請求覆寫。
- **揭露**：回應的 `model` 欄位寫實際用的模型；加上 `X-OpenRouter-Metadata: enabled` 標頭，還會列出候選、各自的 effort 與估計成本，以及選擇理由。
- **計價**：「You pay the standard rate for whichever model is selected. There is no additional fee」。

它也會克制換模型：「It favors a change in reasoning effort when that's enough, and switches models only when the gain is worth it」。專門給 coding 的 Auto Code 起始 tier 更高、更重速度；OpenRouter 說它在五個自選基準上和 Claude Opus 5.5 同分、每題便宜 74%（廠商自述，對照的是 Opus 5.5 high effort，數據在 [router benchmark 頁](https://openrouter.ai/benchmarks/routers)）。同一篇公告也寫：「no router on the market beats the single best frontier model at every point on the cost and quality curve」。路由之外的端點選擇與 fallback，見站上的 [OpenRouter 篇](/posts/ai/2026-08-22-openrouter-model-routing)。

### Microsoft Foundry model router：三種模式，另收路由費

- **訊號**：依 [Foundry 文件](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router)（2026-11-20 更新），路由模型「trained by Microsoft on billions of interactions」，依請求文字的複雜度、推理需求與任務類型排名。路由只看文字：圖片可以送，但不影響決定。
- **控制**：Balanced（預設，在最佳模型品質差「1–2%」內挑最便宜）、Quality（不管成本）、Cost（放寬到「5–6%」）。管理員可指定模型子集，或關掉 Auto。2025-11-18 版可路由到 45 個模型。
- **揭露**：回應的 `model` 欄位寫作答模型，部署的 Monitor 分頁會拿成本和單一模型基線比。
- **計價**：所選模型照價計，另收每百萬輸入 token 的 routing fee；依 Azure 公開價格 API，Global 部署是 $0.14。
- **effort**：不替你選。reasoning effort 照你送的值轉給支援的模型，不支援的就丟掉。

還有一個容易踩的限制：「The effective context window is the smallest context window among the models in your pool」。池子裡只要有一個短 context 的模型，整個 router 的有效長度就被它拉低（order 2 會用到）。

### Amazon Bedrock Intelligent Prompt Routing：只在兩個模型之間

- **訊號**：依 [Bedrock 文件](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html)，它「predicts the response quality of each specified model in the chosen family based on the prompt」。
- **控制**：只能選「exactly two models within the same family」，其中一個是 fallback model。order 0 講過，這裡的 fallback 是決策錨點：只有預測另一個模型的品質高出你設的差距，才換過去。現行支援表只列 Amazon Nova 與 Meta Llama；定價頁與產品頁仍以 Claude 當例子，兩邊不一致，建立前先在主控台確認可選家族。文件也寫明「only optimized for English prompts」，而且不會依你的應用資料調整。
- **揭露**：回應帶有實際處理請求的模型資訊。
- **計價**：模型推論照價計，[Bedrock 定價頁](https://aws.amazon.com/bedrock/pricing/)另列 Intelligent Prompt Routing 每 1,000 次請求 $1。產品頁「up to 30%」的節省是廠商自述，沒有附條件。

### 阿里雲百煉智能路由：回應標注實際模型，暫不收費

- **訊號**：依[百煉文件](https://help.aliyun.com/zh/model-studio/model-routing)，路由服務「动态分析请求内容并从备选集中自动匹配最合适的模型」。
- **控制**：建立時選策略：效果優先（備選集中效果最強的模型）或成本優先（在效果下限之上調度輕量模型）；備選集至少兩個模型。路由模型版本由平台發布，目前有 `model-router-20260908` 與 `model-router-20261210`，不會自動升級，要手動改設定。只支援文字，地域是北京與新加坡。
- **揭露**：回應的 `model` 欄位是實際執行的模型；主控台顯示估計節省金額，但監控頁只看得到 auto-model 這一層。
- **計價**：依實際路由到的模型計費，「智能路由服务本身暂不收费」；故障切換時只計成功那個模型。
- **effort**：不替你選。`reasoning_effort`、`enable_thinking` 是拿來篩候選的條件：帶了 `reasoning_effort` 就只路由到支援它的模型。

火山方舟的[智能模型路由](https://www.volcengine.com/docs/82379/1828788)做法類似：依任務類型、複雜度與成本偏好選模，回應標實際模型，內測期間路由本身不收費；新版要你先指定一個基線模型，再決定往降本或增效的方向換。

## 透明度與治理：兩件最該先查的事

把十家放在一起，差異集中在兩個地方：

**揭露分兩派。** OpenRouter、Copilot、Foundry、Bedrock、百煉、Gemini 會告訴你實際用了哪個模型；Grok Build 的立場是預設隱藏，讓結果自己說話；ChatGPT、Windsurf、Kiro 的文件沒寫。沒有揭露，後面幾篇講的事都做不了：你沒辦法拿它和固定模型比（order 5），也沒辦法在品質下降時判斷是不是路由造成的（order 7）。

**白名單管不管得住 Auto 不一樣。** OpenRouter 的 `allowed_models` 是硬性限制，Copilot 遵守管理員政策，Foundry 可指定模型子集，Bedrock 與百煉本來就只在你選的候選裡挑。Kiro 是反例：Auto 可以路由到核准清單以外的模型，要限制只能整個封鎖 Auto。對有供應商核准流程的公司，這一欄比節省率重要。

節省率則不做橫向排名：各家的數字都是自家資料、對照的基線不同（相對最強模型、相對隨機、相對前一代），放在同一張表上比沒有意義。order 5 會講怎麼在自己的流量上量。

## 對照：沒有 Auto 的 Claude Code 與 Codex

[Claude Code](https://code.claude.com/docs/en/model-config) 沒有依內容選模的 Auto。它有三種自動換模型，但都不看請求內容：`opusplan` 在 plan mode 用 Opus、執行時切到 Sonnet，是依工作階段切換；fallback model chain 在主模型過載或無法使用時換下一個，「The switch lasts for the current turn only」；安全分類器（資安、生物類）標記時改用 fallback 模型，之後整個工作階段都留在 fallback 模型。Codex 目前也沒有 Auto，要求「Per-thread Auto mode that routes both model and reasoning effort」的 [issue #34278](https://github.com/openai/codex/issues/34278) 仍是 open。

這兩個產品代表另一種選擇：讓使用者或設定檔依角色指定模型。站上的 [model catalog 與 per-role 路由](/posts/ai/2026-08-30-coding-agent-model-catalog-routing)一篇講的就是這種靜態做法，各家 CLI 的訂閱與手動切換見 [Agent CLI 訂閱方案比較](/posts/ai/2026-04-02-agent-cli-subscription-multi-model-routing)。

## 同一個修 bug 的 session，三個 Auto 怎麼處理

回到 order 0 的情境：工程師在 coding agent 裡修 bug，多回合、會呼叫工具、會改檔案。

| | Copilot Fusion（VS Code） | Grok Build Router（Teams，Balance） | OpenRouter Auto Code（API） |
|---|---|---|---|
| 每輪怎麼選 | 每一步選模型與 effort，盡量讓主對話留在同一個模型 | 分類器依任務類型與複雜度選，不能逐請求設定 | 每輪評分，傾向先改 effort 再換模型 |
| 你看得到什麼 | 每一步用的模型 | 預設看不到，管理員可改成顯示 | `model` 欄位；開 metadata 看候選與理由 |
| 帳單 | 各模型標準價，2026 年底前 7 折 | 路由到的模型牌價，第三方另加 $0.25／百萬 token | 所選模型標準價，無路由費 |
| 要注意 | Cascade 丟棄草稿時，已改的檔案不會自動還原 | 無法稽核實際模型 | 預設 tier 比前一代貴，可改 low |

三者都把「不要頻繁換模型」寫進設計，原因是 agent 長對話裡換模型就要重建快取，order 6 會算這筆帳。

## 怎麼決定要不要開、要不要鎖

拿到一個新產品的 Auto，照四欄查：

1. 文件有沒有寫它看什麼訊號？只看健康度的 Auto 不會替你省錢，只是換個可用的模型。
2. 白名單管不管得住它？公司有核准清單時，這題答錯就不能開。
3. 回應裡有沒有實際模型？沒有就無法稽核，也無法和基線比。
4. 怎麼收費？有路由費的要把它算進每請求成本；固定費率要拿實際用量和直接選模型的帳單比。

最後一步是比基線：在自己的流量上，同一段時間，比較 Auto 和固定用一個便宜模型、固定用一個強模型的成本與品質。OpenRouter 自己都建議「If you know the model that works best for your specific work, keep using it」。

## 自我檢查

三個需求各該怎麼選？

- (a) 要能稽核每一次回覆是哪個模型產生的。
- (b) 公司只核准兩家供應商的模型。
- (c) 預算固定，品質可以讓一點。

答案：

- (a) 選有揭露的：Copilot 的 hover 與 Fusion 逐步顯示、OpenRouter 的 `model` 欄位與 metadata、Foundry 與百煉的 `model` 欄位。用 Grok Build 就要請管理員把模型顯示改成 Displayed，而且只對 Balance 與 Intelligence 有效。
- (b) 用 OpenRouter 的 `allowed_models`（可用萬用字元鎖供應商，如 `anthropic/*`）或 Copilot、Foundry 的管理員政策。Kiro 的 Auto 會繞過核准清單，要直接封鎖 Auto。
- (c) Foundry 的 Cost 模式、Copilot 的 Efficiency tier 或 OpenRouter 的 `cost_tier: low` 都是往成本偏；但要同時量「固定用便宜模型」的基線，Auto 的成本模式不見得比它便宜。

## 如果要自己做

看完十家，會發現多數產品的核心是同一件事：先用硬性條件篩掉不能用的模型，再依任務類別或難度挑最便宜的合格模型。這個第一版不需要任何標註資料，規則與語意比對就能做，也比較容易解釋與稽核。order 2 從這裡開始。

## 更新紀錄

- 2026-12-17：修正「換 effort 不用丟掉 prompt 快取」一句。依 [Anthropic prompt caching 文件](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)與 [OpenAI prompt caching 文件](https://developers.openai.com/api/docs/guides/prompt-caching)，直接改 effort 也可能讓快取失效，只有逐則訊息 effort 或 `configuration_update` 才保得住。其餘內容未重新查證。

## 參考資料

- [OpenAI — Introducing GPT-5](https://openai.com/index/introducing-gpt-5/)（2025-08-07）
- [OpenAI Help — ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [OpenAI Help — Choosing a model in ChatGPT](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt)
- [TechCrunch — Sam Altman addresses 'bumpy' GPT-5 rollout](https://techcrunch.com/2025/08/08/sam-altman-addresses-bumpy-gpt-5-rollout-bringing-4o-back-and-the-chart-crime/)（2025-08-08）
- [Google — About Gemini models](https://support.google.com/gemini/answer/18648722)
- [Google — Changes to Gemini model access and limits](https://support.google.com/gemini/answer/17004136)
- [Gemini Apps Community — Understanding "Auto" in the Gemini Model Picker](https://support.google.com/gemini/thread/472706487/understanding-auto-in-the-gemini-model-picker)（2026-10-13）
- [GitHub Docs — About GitHub Copilot auto model selection](https://docs.github.com/en/copilot/concepts/models/auto-model-selection)
- [GitHub Docs — About GitHub Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion)
- [GitHub Changelog — Auto model selection now routes based on your task in VS Code](https://github.blog/changelog/2026-05-20-auto-model-selection-now-routes-based-on-your-task-in-vs-code/)（2026-05-20）
- [GitHub Changelog — Route and orchestrate models with GitHub Copilot Fusion](https://blog.github.com/changelog/2026-10-28-route-and-orchestrate-models-with-github-copilot-fusion/)（2026-10-28）
- [Grok Build — Grok Build Router](https://docs.grok.com/build/agents-window/cursor-router.md)
- [Grok Build — Models & pricing](https://docs.grok.com/build/agents-window/models-and-pricing.md)
- [Devin Docs — Adaptive](https://docs.devin.ai/desktop/adaptive)
- [Kiro Docs — Models](https://kiro.dev/docs/models/)
- [Kiro Docs — Available models](https://kiro.dev/docs/models/available-models/)
- [OpenRouter Docs — Auto Router](https://openrouter.ai/docs/guides/routing/routers/auto-router)
- [OpenRouter — Introducing the New Auto and Auto Code Routers](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/)（2026-11-06）
- [OpenRouter — Model Routing Powered by Wisdom of the Market](https://openrouter.ai/blog/announcements/introducing-the-new-auto-router/)（2026-08-10）
- [OpenRouter — Happy New Year! Introducing a new Auto Router](https://openrouter.ai/blog/announcements/happy-new-year-introducing-a-new-auto-router/)（2025-01-01）
- [OpenRouter — Model routing benchmarks](https://openrouter.ai/benchmarks/routers)
- [Microsoft Learn — What is model router in Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router)
- [AWS — Understanding intelligent prompt routing in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html)
- [AWS — Amazon Bedrock pricing](https://aws.amazon.com/bedrock/pricing/)
- [阿里雲百煉 — 智能路由](https://help.aliyun.com/zh/model-studio/model-routing)
- [火山方舟 — 智能模型路由](https://www.volcengine.com/docs/82379/1828788)
- [Claude Code Docs — Model configuration](https://code.claude.com/docs/en/model-config)
- [openai/codex issue #34278 — Per-thread Auto mode](https://github.com/openai/codex/issues/34278)
- 站內：[GPT 模型家族](/posts/tech/2026-08-24-ai-model-family-gpt)、[Cursor CLI 完整方案分析](/posts/ai/2026-04-02-agent-cli-cursor)、[OpenRouter：一把 API Key 串起多模型與多供應商的 LLM 路由層](/posts/ai/2026-08-22-openrouter-model-routing)、[跟成熟 coding agent 學設計（35）：Model catalog 與 per-role 多 provider 路由](/posts/ai/2026-08-30-coding-agent-model-catalog-routing)、[Agent CLI 訂閱方案全比較](/posts/ai/2026-04-02-agent-cli-subscription-multi-model-routing)
