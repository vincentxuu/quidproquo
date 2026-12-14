---
title: "按下 Auto 之後：自動選模的三個決定與系列地圖"
date: 2026-12-14
category: ai
type: deep-dive
tags: [llm-routing, model-routing, llm, cost-optimization, ai-gateway]
lang: zh-TW
tldr: "Auto 把三件事包在一個按鈕裡：呼叫前依內容選模型與 effort、選哪家供應商服務、失敗後換誰。看任何一個 Auto 先問三題：它看什麼訊號、能不能限制候選、會不會告訴你選了誰；再記得多數路由器在獨立評測裡追不上「固定用一個好模型」。"
description: "AI Auto Model 系列導讀：拆開自動選模的決定點（硬性篩選、選模型與 reasoning effort、選端點、失敗處理、決策日誌），分清模型路由、端點路由、故障轉移與級聯，並標出系列九篇各回答哪一段。"
draft: false
series:
  name: "AI Auto Model——自動選模與 LLM 路由"
  order: 0
---

> :globe: [English version](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en)

ChatGPT、GitHub Copilot、OpenRouter、Microsoft Foundry 都有一個叫 Auto（或 router、智慧路由）的選項：你不指定模型，系統替每個請求挑一個。按下去之後其實發生了三個決定：**這個請求交給哪個模型、用多少推理預算（reasoning effort）**；**這個模型由哪家供應商的端點服務**；**呼叫失敗或答案不合格時改找誰**。三件事的訊號、時機和失敗方式都不一樣，混在一起談就會出現「Auto 讓品質變差了嗎」這種答不出來的問題。

這個系列把三個決定拆開，一篇回答一段。這一篇是地圖：先講每個決定在哪裡發生，再用一個小團隊的三種流量走一遍，最後列出九篇各自回答什麼。

## 給誰、先備知識與這個系列的偏誤

寫給在做 AI 應用、或每天用 coding agent 的工程師與 PM：會呼叫 LLM API，知道 token 計價與 prompt caching 是什麼，碰過「要不要開 Auto」「要不要自己做一個 Auto」的決定。不預設讀過路由論文。

先講清楚這個系列的證據長什麼樣，因為它會影響你怎麼讀後面的數字：

- **產品端的節省率幾乎都是廠商自述**，自家資料、自選基準，沒有第三方重現。文中一律標「廠商自述」並附條件。
- **產品以美國廠商為主。** 非英語產品只收阿里雲百煉，因為它有可讀的官方文件；中國消費端產品只有第三方轉述，不收。
- **獨立評測多是單回合的公開題目**，不是真實流量；多輪對話的證據幾乎都來自廠商的線上實驗。

## Auto 是哪三個決定

| 決定 | 什麼時候做 | 看什麼 | 例子 |
|---|---|---|---|
| 模型路由：選模型與 effort | 呼叫前 | 請求內容、成本政策、候選清單 | ChatGPT 的 GPT-5 路由器、Copilot Auto、OpenRouter Auto |
| 端點路由：選供應商 | 呼叫前 | 價格、延遲、健康度、資料政策 | OpenRouter 的 provider routing |
| 故障轉移：失敗後換誰 | 呼叫失敗後 | 錯誤碼、逾時、重試預算 | AgentCore gateway 的 `targetFallback` |

**模型路由**是這個系列的主角。OpenAI 在 [Introducing GPT-5](https://openai.com/index/introducing-gpt-5/)（2025-08-07）這樣描述 ChatGPT 的路由器：

> a real‑time router that quickly decides which to use based on conversation type, complexity, tool needs, and your explicit intent

現在的 Auto 多半同時決定 reasoning effort。[OpenRouter Auto Router 文件](https://openrouter.ai/docs/guides/routing/routers/auto-router)寫它「picks a model and a reasoning effort for each request」；effort 和模型是同一個「這題花多少算力」決定的兩個旋鈕，所以這個系列把它們放在一起談。

**端點路由**是同一個模型換供應商。OpenRouter 的[路由指南](https://openrouter.ai/blog/insights/model-routing)把它和模型路由分開：「Routing in OpenRouter is 2 independent decisions: which model answers the request and which provider serves that model.」這部分站上已經有 [OpenRouter](/posts/ai/2026-08-22-openrouter-model-routing) 與 [LiteLLM](/posts/ai/2026-08-22-litellm-gateway) 兩篇，這個系列只在需要時連過去。

**故障轉移**是呼叫失敗才做的決定。[AWS Bedrock AgentCore 的 gateway](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html) 讓你為每條路由設 1 到 2 個備援目的地，依狀態碼或連線錯誤觸發，而且「Once a streaming response has started, the gateway can no longer fall back」。有界重試怎麼設計，站上的 [Provider retry policy](/posts/ai/2026-08-30-coding-agent-provider-retry-policy) 已經講過。

### 同一個詞，兩種意思：fallback

讀產品文件最容易卡住的是 fallback。[Bedrock 的 Intelligent Prompt Routing](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html) 也有「fallback model」，指的卻是決策的錨點，跟故障轉移無關：

> The fallback model acts as an anchor, and the routing criteria determines when to switch to the other model based on the response quality difference.

也就是說，Bedrock 預設用 fallback model，只有在預測另一個模型的回應品質高出你設定的差距時才換過去。AgentCore 的 fallback 則是主目的地回錯才換。看到 fallback 先問：它是在呼叫前依內容決定，還是呼叫失敗後才啟動？

### 跟級聯、MoE 的差別

- **級聯（cascade）**先讓便宜模型回答，驗證不過才交給強模型。決定發生在呼叫**之後**、依答案品質，被升級的請求要付兩次錢。GitHub [Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion) 的 Cascade 模式就是這種：小模型先寫草稿，judge 決定接受或升級。
- **MoE（mixture of experts）**是單一模型內部的結構，每個 token 由哪幾個專家層處理是模型自己決定的，外面看不到，也不是這個系列的範圍。

判準只有一條：**決定是在呼叫前依內容做（路由）、呼叫後依答案品質做（級聯），還是呼叫失敗才做（故障轉移）。**

## 一個請求經過哪些決定點

把三個決定放回一次請求的時間順序，就是下面這張圖。每個節點旁的小方塊標出系列裡哪一篇回答它。捲到圖上會自動逐步播放，也可以用按鈕停在任一步。

```diagram
title: 一個請求在 Auto 裡經過的決定點
desc: 請求先經過硬性篩選，沒有合格候選就回明確錯誤；接著依內容與成本政策選模型與 effort、選端點、呼叫；答案可用就回應並寫決策日誌，出錯或驗證不過時判斷能否重試或換候選，不能就回錯誤；下一輪對話回到選模型。
caption: 示意流程；小方塊是系列篇次。order 1 比較各家產品把這條流程做到哪裡，order 5 評估整條流程值不值得。重試同一個模型也畫成回到「選模型」，因為它仍要經過候選與預算的判斷。
step: 請求進來先做硬性篩選；沒有合格候選就回明確錯誤，不放寬政策
step: 通過篩選後，依內容訊號與成本政策選模型與 reasoning effort
step: 為選到的模型挑供應商端點，然後呼叫
step: 答案可用就回應使用者，並寫下這次選了誰、為什麼
step: 出錯或驗證不過，判斷能不能重試或換候選；不能就回錯誤
step: 下一輪對話回到選模型，這時要考慮快取與推理狀態
---
<svg viewBox="0 0 640 664">
  <path class="dg-line" d="M240 30V52" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M240 144V172" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line dg-line--warn" d="M352 100H616Q624 100 624 108V568Q624 576 616 576H596" marker-end="url(#arrow-warn)" data-step="1"/>
  <path class="dg-line" d="M240 236V264" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M240 320V344" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M240 392V420" marker-end="url(#arrow)" data-step="4 5"/>
  <path class="dg-line dg-line--accent" d="M240 512V540" marker-end="url(#arrow-accent)" data-step="4"/>
  <path class="dg-line dg-line--warn" d="M352 468H420" marker-end="url(#arrow-warn)" data-step="5"/>
  <path class="dg-line dg-line--warn" d="M512 512V544" marker-end="url(#arrow-warn)" data-step="5"/>
  <path class="dg-line dg-line--warn dg-line--dashed" d="M512 424V214Q512 206 504 206H348" marker-end="url(#arrow-warn)" data-step="5"/>
  <path class="dg-line dg-line--dashed" d="M136 572H88Q80 572 80 564V214Q80 206 88 206H132" marker-end="url(#arrow)" data-step="6"/>

  <circle class="dg-dot" cx="240" cy="24" r="6" data-step="1"/>
  <text class="dg-sub" x="256" y="24" dominant-baseline="central" data-step="1">使用者送出請求</text>

  <g data-step="1">
    <path class="dg-box" d="M240 56L352 100L240 144L128 100Z"/>
    <text class="dg-label" x="240" y="90" text-anchor="middle" dominant-baseline="central">有合格候選？</text>
    <text class="dg-sub" x="240" y="112" text-anchor="middle" dominant-baseline="central">權限・模態・context</text>
  </g>

  <g data-step="2 6">
    <rect class="dg-box" x="136" y="176" width="208" height="60" rx="6"/>
    <text class="dg-label" x="240" y="196" text-anchor="middle" dominant-baseline="central">選模型與 effort</text>
    <text class="dg-sub" x="240" y="218" text-anchor="middle" dominant-baseline="central">看內容訊號與成本政策</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="152" y="268" width="176" height="52" rx="6"/>
    <text class="dg-label" x="240" y="284" text-anchor="middle" dominant-baseline="central">選端點</text>
    <text class="dg-sub" x="240" y="306" text-anchor="middle" dominant-baseline="central">同模型挑供應商</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="168" y="348" width="144" height="44" rx="6"/>
    <text class="dg-label" x="240" y="370" text-anchor="middle" dominant-baseline="central">呼叫模型</text>
  </g>

  <g data-step="4 5">
    <path class="dg-box" d="M240 424L352 468L240 512L128 468Z"/>
    <text class="dg-label" x="240" y="458" text-anchor="middle" dominant-baseline="central">答案可用？</text>
    <text class="dg-sub" x="240" y="480" text-anchor="middle" dominant-baseline="central">沒出錯・通過驗證</text>
  </g>

  <g data-step="5">
    <path class="dg-box" d="M512 424L600 468L512 512L424 468Z"/>
    <text class="dg-label" x="512" y="458" text-anchor="middle" dominant-baseline="central">能重試或換？</text>
    <text class="dg-sub" x="512" y="480" text-anchor="middle" dominant-baseline="central">錯誤類型・預算</text>
  </g>

  <g data-step="4">
    <rect class="dg-box dg-box--accent" x="136" y="544" width="208" height="56" rx="6"/>
    <text class="dg-label" x="240" y="562" text-anchor="middle" dominant-baseline="central">回應＋決策日誌</text>
    <text class="dg-sub" x="240" y="584" text-anchor="middle" dominant-baseline="central">記下選了誰、為什麼</text>
  </g>

  <g data-step="1 5">
    <rect class="dg-box dg-box--warn" x="448" y="548" width="144" height="56" rx="6"/>
    <text class="dg-label" x="520" y="566" text-anchor="middle" dominant-baseline="central">回明確錯誤</text>
    <text class="dg-sub" x="520" y="588" text-anchor="middle" dominant-baseline="central">不放寬政策</text>
  </g>

  <rect class="dg-chip" x="368" y="116" width="64" height="18" rx="2"/>
  <text class="dg-tag" x="400" y="125" text-anchor="middle" dominant-baseline="central">order 2</text>
  <rect class="dg-chip" x="356" y="226" width="80" height="18" rx="2"/>
  <text class="dg-tag" x="396" y="235" text-anchor="middle" dominant-baseline="central">order 1–3</text>
  <rect class="dg-chip" x="340" y="285" width="64" height="18" rx="2"/>
  <text class="dg-tag" x="372" y="294" text-anchor="middle" dominant-baseline="central">既有篇</text>
  <rect class="dg-chip" x="364" y="486" width="64" height="18" rx="2"/>
  <text class="dg-tag" x="396" y="495" text-anchor="middle" dominant-baseline="central">order 4</text>
  <rect class="dg-chip" x="528" y="398" width="64" height="18" rx="2"/>
  <text class="dg-tag" x="560" y="407" text-anchor="middle" dominant-baseline="central">order 8</text>
  <rect class="dg-chip" x="356" y="563" width="64" height="18" rx="2"/>
  <text class="dg-tag" x="388" y="572" text-anchor="middle" dominant-baseline="central">order 7</text>

  <text class="dg-edge" x="250" y="158" text-anchor="start" dominant-baseline="central" data-step="2">是</text>
  <text class="dg-edge dg-text--warn" x="376" y="88" text-anchor="middle" dominant-baseline="central" data-step="1">否</text>
  <text class="dg-edge" x="250" y="526" text-anchor="start" dominant-baseline="central" data-step="4">是</text>
  <text class="dg-edge dg-text--warn" x="386" y="456" text-anchor="middle" dominant-baseline="central" data-step="5">否</text>
  <text class="dg-edge dg-text--warn" x="522" y="528" text-anchor="start" dominant-baseline="central" data-step="5">否</text>
  <text class="dg-edge dg-text--warn" x="522" y="320" text-anchor="start" dominant-baseline="central" data-step="5">換候選・升級</text>
  <text class="dg-edge" x="70" y="380" text-anchor="end" dominant-baseline="central" data-step="6">下一輪</text>
  <rect class="dg-chip" x="12" y="391" width="60" height="18" rx="2"/>
  <text class="dg-tag" x="42" y="400" text-anchor="middle" dominant-baseline="central">order 6</text>

  <line class="dg-rule" x1="20" y1="624" x2="620" y2="624"/>
  <text class="dg-tag" x="20" y="648" dominant-baseline="central">圖例</text>
  <line class="dg-line dg-line--warn" x1="68" y1="648" x2="100" y2="648"/>
  <text class="dg-small" x="108" y="648" dominant-baseline="central">拒絕或失敗路徑</text>
  <line class="dg-line dg-line--dashed" x1="228" y1="648" x2="260" y2="648"/>
  <text class="dg-small" x="268" y="648" dominant-baseline="central">回到前面重選</text>
  <rect class="dg-chip" x="376" y="639" width="56" height="18" rx="2"/>
  <text class="dg-tag" x="404" y="648" text-anchor="middle" dominant-baseline="central">order N</text>
  <text class="dg-small" x="440" y="648" dominant-baseline="central">系列第 N 篇回答這一段</text>
</svg>
```

幾個節點要多說一句：

- **硬性篩選先於打分。** 權限、資料區域、模態、工具支援、context 長度，任何一條不符就先排除，不讓它進入比較。OpenRouter 的 Auto 只在「your guardrails, zero data retention, provider restrictions, and BYOK keys allow」的模型裡挑，就是這一步。全部被排除時應該回明確錯誤，而不是悄悄放寬政策；這是 order 2 的主題。
- **選模型與 effort** 是三條方法路線的戰場（下一節）。
- **答案可用**有兩層：沒出錯（order 8 處理錯誤碼與重試），以及通過品質驗證（只有級聯會做，order 4）。
- **決策日誌**記下這次的候選清單、選了誰、為什麼、有沒有 fallback。沒有它，上線後就無法回答「品質下降是不是路由造成的」（order 7）。
- **下一輪**是 agent 長對話特有的問題：換模型等於丟掉前一個模型的 prompt 快取與推理狀態（order 6）。

## 同一張圖，三種流量各卡在哪裡

這個系列用同一個情境貫穿：一個小型 SaaS 團隊的 AI 助理，模型池有三個——便宜快速的 S、中階的 M、前沿推理的 L。流量分三種：

| 流量 | 硬性篩選 | 選模型與 effort | 失敗時 |
|---|---|---|---|
| 短翻譯、改寫語氣（單回合、無工具） | 幾乎都通過 | 多半 S 就夠；難的是認出少數需要 M 的句子 | 換供應商重送，沒有副作用 |
| 依產品文件回答客戶問題（RAG） | 文件含客戶資料時，資料區域會排除部分端點 | 查價格和除錯問題的難度差很多，值得分流 | 可以重送；但答錯比回錯更難發現 |
| 工程師在 coding agent 裡修 bug（多回合、工具呼叫） | 需要工具呼叫與長 context，只剩 M、L | 每一輪要不要重選，牽涉快取與推理狀態 | 工具已經改過檔案時，不能盲目重送 |

同一個「Auto」，在第一種流量是省錢工具，在第三種流量可能是成本來源。後面每篇都會回到這張表，問「這一步的決定在三種流量上各會發生什麼」。

## 選模型的三條路線

- **規則與語意路由**：不需要標註資料。先硬性篩選，再依任務類別或語意相似度挑候選，分類信心低就走強模型。分類器可以是 embedding 比對，也可以是[決策模型](/posts/tech/2026-10-22-ai-model-family-decision-models)這類專門做分類的小模型。可控、可解釋，是自己做的第一版（order 2）。
- **學習式路由**：用偏好或品質標註資料，學「這題強模型會不會贏過弱模型」，再用門檻決定送誰。代表作是 [RouteLLM](https://arxiv.org/abs/2406.18665)；換一批跟訓練資料不像的流量就可能退化（order 3）。
- **級聯**：先答再驗，不夠好才升級。驗證器越不準越容易賠錢（order 4）。

## Auto 想解決什麼，證據怎麼說

Auto 承諾兩件事：使用者不用懂每個模型的強弱，營運端可以把簡單請求交給便宜模型、控制成本。承諾是合理的，證據卻比宣傳保守得多：

- **獨立評測：多數路由器追不上簡單基線。** [LLMRouterBench](https://arxiv.org/abs/2601.07206)（2026）裡，最好的方法在追平 GPT-5 準確率時最多省 31.7%，而且多個路由器追不上最好的單一模型。[Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762)（2026-10）測了六個商用路由器，沒有一個在相同成本下贏過「在兩個選好的模型之間隨機挑」；條件是單回合、英文、公開基準題。
- **廠商自己也承認。** OpenRouter 在 [2026-11-06 的新版 Auto 公告](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/)寫：「no router on the market beats the single best frontier model at every point on the cost and quality curve」，並建議「If you know the model that works best for your specific work, keep using it.」GitHub 在 [Copilot Fusion 的文章](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)（2026-12-07）寫：「On multi-turn conversational tasks, no workflow beat the best single model.」
- **最大的消費產品把自動切換收回了。** 依 [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)，2025-12-11 對 Free 與 Go 使用者移除推理模型的自動切換，2026-09-14 對 Plus 與 Pro 使用者全面退役「Instant 自動切到 Thinking」，只保留安全用途的切換。

這不代表 Auto 沒用，而是代表「有沒有比基線好」必須在你自己的流量上量。系列的主軸因此是：**判斷路由值不值得，值得的話怎麼做才不賠**。每一篇都會回扣同一個問題：對照的基線是什麼。

## 看到一個 Auto，先問三個問題

1. **它看什麼訊號？** 只看健康度與可用性，還是看請求內容、任務類型、對話歷史？
2. **能不能限制候選？** 有沒有白名單、黑名單、成本上限？管理員的模型政策它會不會遵守？
3. **會不會告訴你選了誰？** 回應裡有沒有實際模型的欄位、介面上看不看得到？沒有揭露，你就無法稽核，也無法比較。

order 1 用這三題加上「怎麼收費」，逐家查十個產品。

## 系列地圖

| order | 主題 | 回答的問題 |
|---|---|---|
| 0 | 按下 Auto 之後（本篇） | Auto 做了哪幾個決定？每篇回答哪一段？ |
| 1 | [十個產品的 Auto 怎麼選模](/posts/ai/2026-12-14-llm-auto-model-products) | 各家看什麼訊號、讓你控制什麼、告訴你什麼、怎麼收費？ChatGPT 為什麼收回？ |
| 2 | 沒有標註資料的第一版 | 怎麼做出可控、可解釋、不會比固定用強模型差的 Auto？ |
| 3 | 學習式路由 | 學習式路由器學的是什麼？為什麼換一批流量就可能退回隨機？ |
| 4 | 級聯 | 什麼時候「先答再驗」比事先預測划算？驗證器多不準就開始賠？ |
| 5 | 路由器值不值得 | 怎麼判斷路由器真的比固定用一個模型、或兩模型隨機挑更好？ |
| 6 | 多輪對話裡換模型的代價 | agent 長對話每輪重選為什麼常更貴？什麼時候才該換？ |
| 7 | 從離線到真實流量 | 離線過關後，怎麼確認品質沒有在真實流量上悄悄下降？ |
| 8 | 上線後看不見的失效 | 哪些失效不會出現在錯誤率上？怎麼早點看到？ |

只想知道要不要開 Auto，讀 order 1 與 order 5；想自己做一個，從 order 2 讀到 order 5；已經上線，直接跳 order 6 到 8。

## 自我檢查

下面四個情境各屬於哪一種決定？

- (a) 呼叫回 429 之後，改送另一家的模型。
- (b) Auto 判斷這題簡單，改用 mini 模型。
- (c) 同一個模型，改由另一家供應商服務。
- (d) 先讓小模型寫草稿，judge 不滿意再交給大模型。

答案：(a) 故障轉移、(b) 模型路由、(c) 端點路由、(d) 級聯。判準是決定的時機：呼叫前依內容做是路由（再分模型或端點），呼叫後依答案品質做是級聯，呼叫失敗才做是故障轉移。(a) 雖然換了模型，觸發條件是失敗，所以算故障轉移；它的風險是在你沒注意時把流量換到較弱的模型，order 8 會談。

## 參考資料

- [OpenAI — Introducing GPT-5](https://openai.com/index/introducing-gpt-5/)（2025-08-07）
- [OpenAI — ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [OpenRouter Docs — Auto Router](https://openrouter.ai/docs/guides/routing/routers/auto-router)
- [OpenRouter — How OpenRouter model routing works](https://openrouter.ai/blog/insights/model-routing)
- [OpenRouter — Introducing the New Auto and Auto Code Routers](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/)（2026-11-06）
- [AWS — Understanding intelligent prompt routing in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html)
- [AWS — Amazon Bedrock AgentCore: Model routing and fallback](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html)
- [GitHub Docs — About GitHub Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion)
- [GitHub Blog — Copilot Fusion: #1 among coding agents, at one-third the cost](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)（2026-12-07）
- [Ong et al. — RouteLLM: Learning to Route LLMs with Preference Data](https://arxiv.org/abs/2406.18665)
- [LLMRouterBench: A Massive Benchmark and Unified Framework for LLM Routing](https://arxiv.org/abs/2601.07206)（2026）
- [Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762)（2026）
- 站內：[OpenRouter：一把 API Key 串起多模型與多供應商的 LLM 路由層](/posts/ai/2026-08-22-openrouter-model-routing)、[LiteLLM：從 Python SDK 到自架 AI Gateway 的多模型控制層](/posts/ai/2026-08-22-litellm-gateway)、[跟成熟 coding agent 學設計（7）：Provider retry policy](/posts/ai/2026-08-30-coding-agent-provider-retry-policy)、[決策模型怎麼選](/posts/tech/2026-10-22-ai-model-family-decision-models)
