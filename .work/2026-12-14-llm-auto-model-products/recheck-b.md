# recheck-b：Auto 自動選模產品官方文件重查（2026-12-14）

對照基準：`.work/research/llm-auto-model-routing/deep-read/products-a.md`（§13–18、20、21）、`products-b.md`（§1、5、6、8），以及 `research-note.md`、`deep-read/scan.md` 中百煉／火山的條目（皆 2026-12-11 狀態）。

## 讀取工具紀錄

- Groundlane MCP：本 session 只有 `mcp__claude_ai_groundlane__authenticate`（未授權），不可用。
- Keenable 是搜尋 API，不是抓取工具；本次每個 URL 都已知，所以沒用。
- 改用 `curl` 抓官方原始檔。能抓 Markdown 的都抓 Markdown（OpenRouter、Devin、Kiro、Not Diamond 的 `.md` 端點），其他抓 HTML 後用 stdlib HTMLParser 轉成純文字再全文讀完。每頁都拿到完整內容，所以沒有再往下試 Exa／tavily／jina。
- Foundry routing fee 的金額不在靜態定價頁（只顯示 `$-`，由 JS 填入），改查 Azure Retail Prices API（`prices.azure.com/api/retail/prices`，官方公開 API）。
- OpenRouter 11-06 公告的基準表是圖片，下載 `benchmark-comparison-light.png` 後直接看圖讀數字。
- 原始檔存放位置：`/private/tmp/claude-501/s/536970037118/scratchpad/recheck/`。

---

## 1. OpenRouter — Auto Router docs

- URL：https://openrouter.ai/docs/guides/routing/routers/auto-router （讀的是 `.md` 版）
- 讀取：✅ 全文（curl `.md`，38,062 bytes，從頭讀到 〈Related〉）
- 頁面日期：頁面沒有標日期
- 適用方案：API（所有帳號）；〈Limitations〉"The router is available only in the global data region."
- **路由訊號**（〈How it works〉）：
  - "A fast decision model rates eleven aspects of the request in one call, such as what kind of task it is, whether the task just changed, how hard it is, whether speed matters, whether it needs vision or knowledge of a codebase, and whether a bigger model or more thinking would help."
  - "The routing policy weighs that rating against live prices, cache status, and benchmark performance, within your cost tier, to pick both the model and the reasoning effort."
  - "Later turns use what happened earlier in the session, such as whether the model is struggling and how much context is already cached."
- **控制**：
  - 〈Allowed models〉"The list is a hard restriction: the router routes only to models it matches, including older models it wouldn't otherwise consider."
  - 〈Excluding models〉"Exclusions are applied after `allowed_models`, so an excluded model is never selected even when it matches an allowed pattern." 全部被排除時回 `404`；上下文塞不進任何候選模型時回 `400`（"On the decisions router, if no eligible pool model's context length or `max_prompt_tokens` can fit the input … the request fails with `400`."）
  - 〈Cost tier〉"`low`, `medium`, or `high` … `xhigh` and `max` are still accepted and route as `high`. If you omit `cost_tier`, the router uses its default policy." "The default policy costs more per task than the previous generation of the Auto Router … To keep costs closer to the previous behavior, set `cost_tier` to `low`."（本頁沒寫預設是哪一檔，見 §3 的圖）
  - 〈Account defaults〉Routing 頁可以儲存 allowed／excluded／cost preference；"unless you enable the section's "prevent overrides" toggle, which makes your saved values final."
  - 〈Deprecated settings〉"`cost_quality_tradeoff` and `pin_model` belonged to the previous generation … the current router doesn't use them, and they can change routing only if a request falls back to the previous-generation router."
  - 頁首 WARNING：`openrouter/auto-beta` 必須用 plugin id `auto-beta-router`，用錯的話 "accepted but silently ignored"。
- **揭露**：
  - 〈Response〉"The response includes the `model` field showing which model was actually used"
  - 〈How it works〉要開 `X-OpenRouter-Metadata: enabled` 才看得到選模理由："The `jev-router` stage … lists `resolved_models`, the routed `candidates` with their reasoning effort and estimated cost, and the `reason` for the pick." chatroom 有 routing insights panel。
- **計價**（〈Pricing〉）："You pay the standard rate for whichever model is selected. There is no additional fee for using the Auto Router." `provider.max_price` 仍然有效。
- **同時選 reasoning effort**：是。開頭寫 "It picks a model and a reasoning effort for each request"；〈Session stickiness〉"It favors a change in reasoning effort when that's enough, and switches models only when the gain is worth it"。

## 2. OpenRouter — Auto Code docs

- URL：https://openrouter.ai/docs/guides/routing/routers/auto-code （讀的是 `.md` 版）
- 讀取：✅ 全文（curl `.md`，10,606 bytes）
- 頁面日期：頁面沒有標日期
- **路由訊號**（〈How it works〉）："A fast decision model rates the turn, for example what kind of coding task it is, whether the task just changed, how hard it is, and whether a bigger model or more thinking would help." "The routing policy weighs measured pass rate, speed, and cost per solved task across models and reasoning efforts, plus live prices and cache status."
  - 跟 Auto 的差別（開頭）："It starts in a higher cost tier that includes stronger coding models. It weighs speed more heavily. It penalizes failures more harshly"
- **控制**：〈Restrict the models〉allowed／excluded 都是 "hard restrictions"。〈Change the cost tier〉"`medium`: the default Auto Code policy, which also applies when neither the request nor your workspace sets a tier." "A cost tier never swaps Auto Code for the Auto Router's general policy". "Changing tiers starts a new routing session".
- **揭露**：〈Inspect routing decisions〉同樣靠 `jev-router` metadata；實際跑哪一檔看 `cost_tier` 欄位（`auto-code-low`／`auto-code`／`auto-code-high`）。
- **計價**（〈Pricing〉）："You pay the standard price of whichever model serves each request. Auto Code doesn't add a fee."
- **reasoning effort**：是。〈How it works〉5 "Auto Code favors a change in reasoning effort over a model switch"

## 3. OpenRouter Blog — Introducing the New Auto and Auto Code Routers

- URL：https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/
- 讀取：✅ 全文（curl HTML 轉文字讀完，基準表是圖片，下載後讀過）
- 日期：Brian Thomas · 11/6/2026
- **"eleven factors" 原句**（〈What's new in this generation〉）："The new Auto Router and Auto Code choose models by weighing eleven factors about each request and combining them with live pricing, provider health, and cache status." 〈How a request moves through Auto Router〉寫的是 "In one call it rates eleven things"。
- **74% 原句與條件**（同節）："Across the five benchmarks below, Auto Code scores in line with Claude Opus 5.5 while costing 74% less per task."
  - "below" 指的圖是〈Auto Router and Auto Code against the previous Auto Router〉，五個基準是 Deep SWE、SWE-Atlas QA、Terminal Bench 4.0、τ³-bench Banking、MMMU Pro Vision。**圖裡只有 Auto Router、Auto Code、Previous Auto Router 三列，沒有 Claude Opus 5.5 那一列**，所以「與 Opus 5.5 同分、便宜 74%」這個對照的 Opus 數據不在本文裡（文中指向 benchmarks/routers 頁）。
  - 圖中數字（分數／每題成本）：
    - Auto Code：Deep SWE 74.3%／$1.98；SWE-Atlas QA 62.5%／$0.66；TB 4.0 50.0%／$4.96；τ³ Banking 52.6%／$0.60；MMMU Pro 82.3%／$0.025
    - Auto Router（**default tier (medium)**）：69.0%／$0.57；59.7%／$0.36；45.7%／$1.33；53.1%／$0.60；80.1%／$0.020
    - Previous Auto Router（default tier）：64.6%／$1.37；44.0%／$0.12；28.3%／$0.61；13.7%／$0.087；74.4%／$0.006
- **no router beats single best 原句**（〈Routers versus single models〉）："Benchmarks consistently show that no router on the market beats the single best frontier model at every point on the cost and quality curve. The new Auto Router is no exception, and we publish its benchmarks to show its strengths and weaknesses plainly." 條件是 "at every point on the cost and quality curve"。同節還寫 "Choosing Auto Router or Auto Code over a single model trades a little peak performance for consistent, cost efficient performance over time." "If you know the model that works best for your specific work, keep using it."
- **cost_tier 預設**：內文沒有直接寫，但基準圖的列標是 "Auto Router — default tier (medium)"。文中提到 "return to pricing closer to where Auto was a few months ago … If you preferred the previous behavior, you can set the cost_tier to low"。
- 其他：
  - FAQ〈Does a router cost extra?〉"No. You pay the standard price of whichever model serves the request, and the response's model field tells you which one it was."
  - "In our beta period it stayed on the same model for nearly nine of every ten agent turns."
  - "invalid tool calls were 4× lower and agentic responses were cut off half as often"
  - "Every one of the 600+ models on OpenRouter enters the consideration set the day it's added"

## 4. OpenRouter Blog — Model Routing Powered by Wisdom of the Market（2026-08-10）

- URL：https://openrouter.ai/blog/announcements/introducing-the-new-auto-router/
- 讀取：✅ 全文（curl HTML 轉文字）；這篇只核對關鍵句
- 日期：OpenRouter · 8/10/2026
- 關鍵句：
  - "By referencing the past 7 days of OpenRouter usage"
  - "A fast, lightweight classifier assigns each prompt one of ~30 fine-grained task types"
  - "Default on the new router is cost_tier=low and cost_quality_tradeoff=7 on the old router."（這是 8 月版的預設）
  - "If classification or rankings are ever unavailable, the router falls back to a default model set"
  - "The response's model field tells you which model was selected, and there's no additional fee"
  - 本文沒有提到 Not Diamond。

## 5. OpenRouter Blog — Happy New Year! Introducing a new Auto Router（2025-01-01）

- URL：https://openrouter.ai/blog/announcements/happy-new-year-introducing-a-new-auto-router/
- 讀取：✅ 全文（極短）
- 日期：1/1/2025 · Updated 6/11/2026
- 關鍵句："it now routes to 19 different models, optimizing for quality." "the chatroom now more clearly shows which model was used. It's available via API as well!" "Meta Model: we're testing out routing powered by Not Diamond's meta model." "The API is currently free, but may change in the future"

## 6. Microsoft Foundry — What is model router?

- URL：https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router
- 讀取：✅ 全文（curl HTML 轉文字，讀到 Limitations 表與頁尾）
- 補讀：〈How model router works〉https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router-how-it-works ，🟡 只 grep 訊號與 reasoning effort 相關段落（Last updated 2026-11-18）
- 補讀：定價頁 https://azure.microsoft.com/en-us/pricing/details/ai-foundry-models/model-router/ ，靜態 HTML 的價格欄只有 `$-`；金額改用 Azure Retail Prices API 查
- 頁面日期：Last updated on 2026-11-20
- **模式**（〈Routing modes〉）：
  - Balanced (default)："Considers models within a small quality range of the best model for the prompt (for example, 1–2%), and picks the most cost-effective one."
  - Quality："Picks the highest-quality model for the prompt, and ignores cost."
  - Cost："Considers a wider quality band (for example, 5–6%), and picks the most cost-effective one."
  - "override it for one request with per-request controls (preview). Auto uses Balanced unless an admin configures Auto for the resource."
- **模型數與版本**（〈Models, regions, and versions〉）："As of November 18, 2026, model router version 2025-11-18 routes across 45 models from OpenAI, Anthropic, Microsoft AI, xAI, DeepSeek, Meta, and Fireworks … available in 32 regions for Global Standard deployments, 23 of which also offer Data Zone Standard, and Auto works in all 32." "Version 2025-11-18 is generally available … Preview versions 2025-08-07 and 2025-05-19 retire on January 27, 2027". 開頭導言寫的是 "more than 40 models"。
- **路由訊號**：導言 "a routing model, trained by Microsoft on billions of interactions, that judges how demanding each request is"；how-it-works 頁 "Model router ranks eligible models on the text of each request, including its complexity, reasoning needs, and task type, and then applies your routing mode."
- **只依文字**（〈Limitations〉Input types）："Model router accepts text and image input, but it bases the routing decision on the text only. Audio input isn't supported."
- **context**（〈Limitations〉Context window）："The effective context window is the smallest context window among the models in your pool. A request with a larger context succeeds only if it's routed to a model that supports it."
- **控制**（〈Data, privacy, and security〉Governance）："Admins decide which models model router can use. For a deployment, choose a model subset of approved models; Azure Policy checks … For Auto, an admin can limit the models for each Foundry resource, or turn Auto off." 另外有 `routing_config.require_parameters`（preview）。
- **揭露**（〈Why use model router〉）："Each response's model field names the model that answered, and your deployment's Monitor tab compares your cost with single-model baselines." how-it-works 頁另有 `model_selection_details`。
- **計價**（〈Pricing〉）："You pay a model router routing fee for each 1 million input tokens, plus the selected model's usage at that model's rates." "When your provisioned throughput (PTU) deployment of an OpenAI model serves it, you pay only the routing fee". "With AI Gateway, there's no model router routing fee while automatic model selection is in preview."
  - **routing fee 金額**（Azure Retail Prices API，productName `Model Tools`）：`Model Routers GL 1M Tokens` = **$0.14 / 1M**（Global，eastus2／westus2／swedencentral 等區相同）；`Model Routers DZ 1M Tokens` = **$0.154 / 1M**（Data Zone）。
- **reasoning effort**：**不幫你選，只轉送**。how-it-works〈Reasoning effort〉："Send reasoning effort in each API's native field. The routing_config object doesn't have a reasoning-effort field." "Model router passes the value to the selected model when that model supports it. It drops the value for a model that doesn't" "model_selection_details doesn't report the effort."
- 其他：〈Why use model router〉"If the selected model returns a retryable error, model router fails over to the next-best model automatically"；"Prompts aren't stored."；"Model router isn't available in Azure Government."

## 7. AWS Bedrock — Understanding intelligent prompt routing

- URL：https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html
- 讀取：✅ 全文（curl HTML 轉文字，7 節都讀完）
- 補讀：Bedrock 定價頁 https://aws.amazon.com/bedrock/pricing/ （✅ grep 後讀完 IPR 一節）、產品頁 https://aws.amazon.com/bedrock/intelligent-prompt-routing/ （✅）
- 頁面日期：頁面沒有標日期
- **支援模型表**（〈Supported Regions and models〉）：只有 Amazon Nova Lite、Nova Pro，以及 Meta Llama 3.1 70B Instruct、3.1 8B Instruct、3.3 70B Instruct。表上沒有 Anthropic，但 CLI 範例的 placeholder 仍寫 "For example, anthropic.claude-sonnet-4-5-20250929-v1:0"。
- **路由訊號**（開頭）："It can dynamically predict the response quality of each model for each request, and then route the request to the model with the best response quality." 〈How intelligent prompt routing works〉"Amazon Bedrock predicts the response quality of each specified model in the chosen family based on the prompt."
- **fallback model 的意義**（〈Fallback models〉）："This model serves as a reliable baseline … The fallback model acts as an anchor, and the routing criteria determines when to switch to the other model based on the response quality difference." 這是品質比較的基準，不是故障轉移。例子："if you set a response quality difference of 10% and choose Amazon Nova Lite as the fallback model, the router switches to … Amazon Nova Pro, only if its predicted response quality is more than 10% better"
- **控制**：預設 router 或自行設定 router；console "You must choose exactly two models within the same family."；`--routing-criteria '{"responseQualityDifference": 0.5}'`。
- **限制**（〈Considerations and limitations〉）："only optimized for English prompts"；"can't adjust routing decisions or responses based on application-specific performance data"；"might not always provide the most optimal routing for unique or specialized use cases. How effective the routing is depends on the initial training data."
- **揭露**（〈How intelligent prompt routing works〉Response handling）："The response includes information about the model that was used to process the request." CLI 段落寫 "It will contain information about the model that was used and the routing criteria."
- **計價**：使用指南本身沒寫。**Bedrock 定價頁另收路由費**：〈Intelligent Prompt Routing〉表 "Intelligent Prompt Routing | $1 per 1,000 requests | On-Demand"。模型推論依實際模型另計（定價頁沒有寫折抵）。
  - 定價頁與產品頁仍以 Claude 3.5 Sonnet／Claude 3 Haiku 當例子；產品頁寫 "any two models from the same family with Anthropic (Haiku, Haiku 3.5, Claude Sonnet 3.5 v1, Claude Sonnet 3.5 v2), Meta Llama (…) and Amazon Nova"，又寫 "can reduce costs by up to 30%"，跟使用指南的支援表互相矛盾。
- **reasoning effort**：頁面沒提到。

## 8. AWS Bedrock AgentCore — Model routing and fallback

- URL：https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html
- 讀取：✅ 全文（curl HTML 轉文字）
- 頁面日期：頁面沒有標日期
- **fallback 定義**（〈Add a fallback chain〉）：
  - "`targetFallback` – An ordered list of 1 to 2 alternative destinations to try, in order, when the primary fails."
  - 開頭："With model fallback, you define an ordered chain of alternative destinations, and the gateway automatically tries the next one when the primary fails."
  - 〈Fallback triggers〉"Fallback applies only to error responses; 2xx and 3xx responses are never fallback-eligible."
  - "Once a streaming response has started, the gateway can no longer fall back"
  - 路由本身是規則式：`matchModels` 加上 `routeToTarget` 的 `staticRoute`／`weightedRoute`，不看 prompt 內容。
- **計費**（〈Observability and billing〉）："Each outbound attempt the gateway makes counts as a gateway invocation and is billed at gateway rates. A request that falls back across multiple destinations therefore counts as one gateway invocation for each attempt … The model and inference cost of each attempt is billed separately by Amazon Bedrock or the model provider, not by the gateway." 〈Circuit breaker〉open 狀態："The gateway does not bill the skipped primary."
- **不回傳目的地原句**（〈Observability and billing〉）："From the calling client's perspective, fallback is transparent: the client sends one request and receives one response, from whichever destination served it. The gateway adds no caller-facing indicator of which destination was used." 實際目的地只記在 routing logs："These logs attribute the destination that actually served each request".

## 9. Windsurf／Devin — Adaptive

- URL：https://docs.devin.ai/desktop/adaptive （讀的是 `.md` 版）
- 讀取：✅ 全文（curl `.md`，4,700 bytes）。2026-12-11 的研究筆記只有 highlights，這次已讀正文。
- 頁面日期：HTML 的 `dateModified` 是 2026-11-13T19:44:01Z
- **路由訊號**（〈How it works〉）："Devin evaluates each request and dynamically chooses the right underlying model. Simple tasks get routed to fast, efficient models. Complex tasks get routed to more capable ones." 開頭："Adaptive analyzes your prompt and routes it to the model that will deliver the best result." 〈Tips〉"Staying on the same model across turns in a conversation enables caching … Adaptive takes this into account when routing."
- **控制**：
  - 〈Selecting Adaptive〉在 model picker 選擇；"Once selected, Adaptive will be used for all subsequent messages in the conversation." "You can switch away from Adaptive to a specific model at any time."
  - 〈Enterprise availability〉"For enterprise organizations, Adaptive is disabled by default. An admin must enable the Adaptive setting on the enterprise settings page." Devin Desktop 的路徑是 Settings > Devin Desktop > Models > Model routing；Windsurf 的路徑是 Team Settings > Models > "Adaptive model router"。
  - NOTE："If Adaptive shows as unavailable after it is enabled, check your model restrictions. Adaptive routes across a pool of models, so it needs those models to be allowed for your team."（候選池受團隊模型限制影響，但頁面沒寫能不能自選候選）
- **揭露**：頁面**沒有提到**會不會顯示所選模型。
- **計價**（〈Pricing〉，依方案分三個分頁）：
  - Self-serve："Adaptive draws down your quota at a **fixed per-token rate**, regardless of which underlying model is selected"，Input $0.50、Output $2.00、Cache read $0.10（每 1M tokens）；"These rates also apply to extra usage beyond your included quota." **跟筆記一致，仍是這個價格。**
  - Enterprise (Cognition Platform - ACUs)："ACU consumption scales with the tokens used and the model selected by the router for each request."
  - Enterprise (Legacy Credits)："variable-token credit pricing. Each request consumes credits based on the actual tokens used and the model that Adaptive selects"
- **reasoning effort**：頁面沒提到。
- TIP："For most users we recommend Fusion — it pairs a frontier lead model with a cost-efficient sidekick."

## 10. Kiro — Models

- URL：https://kiro.dev/docs/models/ （讀的是 `https://kiro.dev/docs/models.md`）
- 讀取：✅ 全文（curl `.md`，19,211 bytes）。2026-12-11 的研究筆記只有 highlights，這次已讀正文。
- 頁面日期：HTML 的 `dateModified` 是 2026-12-10T05:21:17Z
- 適用方案：〈Quick comparison〉Auto 在 Free、Pro、Pro+、Pro Max、Power 都有勾；地區 US、EU
- **倍率**（〈Quick comparison〉）：Auto **1.0x**；GPT-5.6 Sol 4.4x*／Terra 2.2x*／Luna 0.6x*；GPT 6 Luna 0.2x*；GPT 6.2 Astra 7.2x*；Claude Fable 5.2／5.1 6x；Opus 5.5 2.0x；Sonnet 5.5 1.3x；Haiku 5.5 0.06x*；Opus 5／4.8／4.7／4.6／4.5 2.2x；Sonnet 5／4.6／4.5／4.0 1.3x；Haiku 4.5 0.4x；Grok 4.7 2.7x*；Amazon Ergo 1.2x；Kimi K3 2.4x；DeepSeek 3.2 0.25x；MiniMax M2.5 0.25x；GLM-5 0.5x；MiniMax M2.1 0.15x；Qwen3 Coder Next 0.05x（* 表示有兩段式 context 計價）
  - "Cost is relative to Auto (1.0x baseline). For example, a task that costs 10 credits on Auto would cost 20 credits on Opus 5.5"
- **路由訊號**：開頭 "select Auto to let Kiro route each task to the optimal model automatically"；〈Which model should you use?〉"Routes to the optimal model per task, balances quality and cost automatically"。沒有寫看哪些訊號。
- **控制**：〈Inference endpoint regions〉中 Auto 的狀態是 Active，US profile 走 US、EU profile 走 EU。〈Model fallback notices〉可以設定 fallback 模型。
- **揭露**：〈Model fallback notices〉"When a model is unavailable or refuses a request, Kiro can move the turn to a fallback model, and the transcript names the model that answered."（這句只講 fallback，沒說 Auto 平常會揭露所選模型）。Reasoning effort 頁（https://kiro.dev/docs/models/effort.md ，🟡 只讀前段）："The model button shows the selected model or **Auto**, without the effort level."
- **計價**：用 credit 倍率計，Auto 是基準 1.0x，不另外收路由費。
- **reasoning effort**：Models 頁〈Reasoning effort〉"For models that support configurable reasoning effort, you can control how much reasoning …"，是使用者自己選；沒寫 Auto 會不會自動決定 effort。

## 11. Kiro — Available models

- URL：https://kiro.dev/docs/models/available-models/ （讀的是 `https://kiro.dev/docs/models/available-models.md`）
- 讀取：✅ 全文（curl `.md`，26,508 bytes）
- 頁面日期：HTML 的 `dateModified` 是 2026-12-10T05:21:17Z
- **治理原句，仍然存在**，在〈Auto (recommended)〉第二段：
  > "Auto is treated as its own selectable option under model governance: administrators can allow or block Auto for their users. When Auto is enabled, it may route requests to any Active model available to the user's Kiro profile, including models outside the administrator's approved list. Auto keeps requests in your Kiro profile's geography, as the Inference endpoint regions table shows, and does not route to Experimental models. To limit processing to models on the approved list, block Auto and set an approved model as the default."
- **路由訊號／品質門檻**（同節第一段）："Kiro's model router. Auto routes your requests to frontier models with automatic fallback capabilities … Free tier users get Claude Sonnet-class quality or better, while paid tiers get Claude Opus-class quality or better. Auto maintains a high quality bar to ensure results compare to or exceed the individual models available to you."
- 〈Launch dates〉："Auto | September 17, 2025 | Active"
- 〈Claude Sonnet 4.0〉："Same model for all interactions with no routing or optimization layers."（拿來和 Auto 對照）
- **揭露**：本頁沒寫 Auto 會不會顯示所用模型。

## 12. 阿里雲百煉〈智能路由〉

- URL：https://help.aliyun.com/zh/model-studio/model-routing
- 讀取：✅ 全文（curl HTML 113 KB，轉成文字約 20 KB，從概述讀到〈模型監控〉）
- 頁面日期：HTML 的 `lastModifiedTime` 是 1796969802000，等於 **2026-12-11 14:16:42（UTC+8）**
- 適用範圍（〈概述〉表）：地域「北京（cn-beijing）+ 新加坡（ap-southeast-1）」；模型類型「仅文本输入」；協定「支持 OpenAI 兼容接口（Chat Completions、Responses）与 Anthropic 协议（Messages），不支持 DashScope 原生协议」；網域只能用 `maas.aliyuncs.com`；計費「按量计费」。
- **路由訊號**：〈概述〉「路由服务动态分析请求内容并从备选集中自动匹配最合适的模型」；〈路由策略〉「两种策略均按请求内容动态匹配（非固定路由），创建时选定」。
- **控制**：
  - 〈路由策略〉「效果优先（EFFECT_FIRST）：每条请求选备选集内效果最强的模型」「成本优先（COST_FIRST）：在满足效果下限前提下智能调度轻量级模型」
  - 〈备选模型配置〉「至少选择 2 个备选模型，否则无法部署」「路由模型版本由平台统一发布，每个版本规定了可选的路由策略与备选模型，二者不能跨版本组合。」
  - **路由模型版本**：現在列兩版，**`model-router-20261210`**（備選：qwen4-max、qwen3.8-flash、kimi-k3.1-pro、deepseek-v4-pro-0813、deepseek-v4.1-flash-1017、glm-5.3）和 `model-router-20260908`（qwen3.8-flash、kimi-k3、qwen3.7-plus、deepseek-v4-flash-0731、qwen3.7-max、glm-5.2、deepseek-v4-pro-0813、qwen3.8-max、qwen3.7-flash…）。
  - 〈修改路由配置〉「路由版本默认不自动更新；新版本发布不会自动应用到存量服务，如需升级至新版本，需手动编辑路由配置。」
  - 〈实时过滤规则〉會過濾掉無權限、已下線、跟請求參數不相容的模型。
- **揭露**：
  - 〈概述〉「响应返回（响应体标注实际执行模型，保留真实 token 用量）」
  - 〈调用智能路由〉程式範例 `print(resp.model) # 实际执行的模型名`；「响应体 model 字段为实际执行模型的标识，可验证路由是否生效」
  - 〈模型监控〉「该页面展示 auto-model 维度的模型监控和日志，不展示实际路由到的各模型的独立监控。」
  - 〈路由效果指标〉控制台顯示實際成本、基線成本、節約金額（預估值）。
- **計價**：〈调用智能路由〉「计费：按实际路由到的模型计费，智能路由服务本身暂不收费。」〈故障自动切换〉「故障自动切换不重复计费：模型 A → 故障自动切换 → 模型 B 成功，只计模型 B 费用。」「备选模型开启思考模式时，思考 token 按输出价格计费。」
- **reasoning effort／thinking**（〈参数说明〉）：路由不替你選 effort，而是依參數過濾候選。「reasoning_effort：默认仅路由到支持该参数的备选模型，该参数仅支持 none、minimal、low、medium、high、xhigh、max 枚举值。」「enable_thinking：设置为 false 关闭思考，倾向选择 non-thinking 模型；设置为 true 自动排除 non-thinking 模型并自动开启 thinking。」`thinking_budget` 不支援；Anthropic 協定的 `thinking` 不支援。
- 其他限制（〈使用限制〉）：「上下文长度：上限 = 备选集内模型的最小上下文窗口；超长直接报错」；不支援圖片、視訊、Batch、Embedding；不支援 `temperature`、`top_p`、`tool_choice` 等參數（Chat Completions），Responses 協定不支援 `tools`。〈缓存〉「智能路由不保障缓存命中率」。〈故障自动切换〉429、確定性錯誤、逾時、串流開始後出錯都不會切換。

## 13. 火山方舟〈智能模型路由〉

- URL：https://www.volcengine.com/docs/ark/intelligent-model-routing?lang=zh （DocumentID 1828788，`https://www.volcengine.com/docs/82379/1828788` 回的是同一頁）；原指定網址 `ark.volcengine.com/region:cn-beijing/docs/intelligent-model-routing` 沒有另外抓
- 讀取：✅ 全文（curl HTML，從側欄 JSON 找到 DocumentID，正文 SSR 在 HTML 裡）
- 頁面日期：「最近更新时间：2026.12.10 21:26:18」
- **路由訊號**：開頭「通过动态分析用户请求特征（如任务类型、复杂度、实时流量等），自动匹配最合适模型」；〈什么是智能模型路由〉「平台便会在您圈定的模型范围内，结合 Prompt 内容、效果需求及成本偏好，自动匹配最优模型」。
- **控制**（〈使用流程〉步驟一，建立推理接入點時「推理模式选择 模型智能路由」並選路由模型版本）：
  - 舊版「多模型自主路由」：策略有效果優先「基于场景分类，自动选择效果最优的模型」、成本優先「基于请求长度，在模型备选集中选择价格最低的模型」、平衡模式「基于效果、成本、速度的加权得分进行综合排序」；備選集可選「全自动模式」（「如您关闭某个模型，路由将屏蔽该模型」）或「指定模型集」。
  - 新版「基线模型智能降本/增效」：「您需要先指定一个基线模型」；效果優先「当模型备选集中存在效果优于基线模型的模型时，系统将自动路由至该模型」；成本優先「当模型备选集中存在成本低于基线模型的模型时，系统将自动路由至该模型」。
  - 「新用户仅支持选择新路由模型版本；已使用过该功能的存量用户可继续使用旧版本」
  - 「选定具体版本后，线上业务的路由行为将保持长期稳定」
- **揭露**：步驟二「平台会返回执行该请求的实际模型和响应信息。」步驟三：接入點概覽頁的「智能路由效果监控」顯示「总计使用次数、总计节约成本、不同模型的使用比例」。
- **計價**（〈其他说明〉）：「按实际路由到的模型计费，内测期间路由模型本身不收费。」限流「5,000,000 TPM 30,000 RPM」，路由後也會扣特定模型的限流額度。
- **reasoning effort／thinking**（〈参数说明〉）：跟百煉一樣是依參數過濾，不替你選。「thinking：设置为enabled：自动排除 non-thinking 模型，并自动开启 thinking。设置为disabled：倾向选择 non-thinking 模型。设置为auto：倾向在所有支持 thinking 和 non-thinking 的模型中选择。」「reasoning effort：默认仅路由到支持该参数的模型。」
- **限制**（〈请求限制〉）：「仅支持通过 Chat Completions 调用智能模型路由，不支持 Responses API。」「仅支持上下文长度 <32K tokens 的纯文本请求，不支持图片或视频输入。」「不支持与上下文缓存功能一起使用。」不支援 `top_logprobs`、`logit_bias`、`Stop`、`tool_choice`、`parallel_tool_calls`、`logprobs`。「如果您未参与协作奖励计划，智能路由不会收集您的数据信息。」

## 14. Not Diamond — What is Not Diamond?

- URL：https://docs.notdiamond.ai/docs/what-is-not-diamond （讀的是 `.md` 版）
- 讀取：✅ 全文（curl `.md`，1,785 bytes）
- 頁面日期：frontmatter `updatedAt: 2026-11-22T16:47:10.000Z`
- **2026-12-16 原句**（Deprecation notice callout）："As we roll out Not Diamond Code, we're retiring the legacy APIs in these docs on Wednesday, December 16, 2026. You can continue using these services until then. Please update any integrations before December 16, when the legacy APIs will stop processing requests." 原句仍在，日期沒變。距今天（12-14）還有 2 天。

---

## 與 2026-12-11 研究筆記不同之處

1. **OpenRouter Auto 的預設 cost tier 是 medium**：11-06 公告的基準圖列標寫「Auto Router — default tier (medium)」；Auto Code docs 也寫 "`medium`: the default Auto Code policy"。筆記只寫了「low／medium／high」，沒寫預設。Auto Router docs 本身仍只寫 "default policy"，沒寫是哪一檔。8 月版的預設是 `cost_tier=low`（§4），所以 11 月起預設改了。
2. **OpenRouter 74% 的條件**：筆記寫「表格未在 Exa 輸出中出現」。今天確認表格是圖片，五個基準是 Deep SWE、SWE-Atlas QA、Terminal Bench 4.0、τ³-bench Banking、MMMU Pro Vision，**但圖只和前一代 Auto 比，沒有 Claude Opus 5.5 那一列**，所以「與 Opus 5.5 同分、便宜 74%」在本文沒有可核對的 Opus 數據。圖中數字列在 §3。
3. **OpenRouter docs 新增細節**（筆記沒有）：上下文塞不進任何候選模型時回 `400`；`cost_quality_tradeoff`／`pin_model` "can change routing only if a request falls back to the previous-generation router"（代表仍存在退回前一代 router 的路徑）。
4. **Foundry routing fee 金額**：筆記只寫「每 1M input tokens 收 routing fee」。今天從 Azure Retail Prices API 查到 Global **$0.14／1M input tokens**、Data Zone **$0.154／1M**（官網定價頁的靜態 HTML 只顯示 `$-`）。
5. **Foundry 不替你選 reasoning effort**（筆記沒有）：how-it-works 頁寫 "routing_config object doesn't have a reasoning-effort field"，model router 只轉送或丟棄使用者給的值，`model_selection_details` 不回報 effort。路由訊號是 "the text of each request, including its complexity, reasoning needs, and task type"。
6. **Bedrock IPR 另收路由費**：筆記沒寫計價。今天在 Bedrock 定價頁讀到 "Intelligent Prompt Routing | $1 per 1,000 requests | On-Demand"。另外定價頁與產品頁仍以 Claude 3.5 Sonnet／3 Haiku 為例，並列出 Anthropic 家族，跟使用指南的支援表（只有 Nova＋Llama）矛盾。筆記已記下使用指南和 GA 部落格之間的矛盾，今天多了定價頁、產品頁兩個佐證。
7. **Bedrock 使用指南、AgentCore**：逐項對過，跟筆記沒有差異（支援表、fallback 定義、"1 to 2" 個目的地、每次嘗試都計費、"no caller-facing indicator" 原句都在）。
8. **Devin Adaptive**：今天讀了正文（筆記只有 highlights）。$0.50／$2.00／$0.10 仍是現價，但**只適用 Self-serve**。Enterprise 分兩種：Cognition Platform 用 ACU 計，「依 router 選的模型」計費；Legacy Credits 用 variable-token credit，也依所選模型計費。筆記寫成單一固定價格，需要補上方案差異。Enterprise 預設關閉，已確認；啟用路徑分 Devin Desktop 和 Windsurf 兩處。頁面沒提會不會揭露所選模型，也沒提 reasoning effort。頁面日期 2026-11-13。
9. **Kiro 治理原句**：今天讀了正文（筆記只有 highlights）。原句仍在，位置是 available-models〈Auto (recommended)〉第二段。原句後面還有筆記沒記的兩點限定："Auto keeps requests in your Kiro profile's geography … and does not route to Experimental models"；建議做法也比筆記完整："block Auto and set an approved model as the default"。
10. **Kiro 倍率**：Auto 1.0x、Opus 5.5 2.0x、Sonnet 5.5 1.3x、Haiku 5.5 0.06x 都跟筆記一致。完整倍率表見 §10，表上多了 GPT-5.6 三檔、GPT 6 Luna、GPT 6.2 Astra、Fable 5.2／5.1、Amazon Ergo、Kimi K3 等，筆記沒列。Auto 是否顯示所用模型，兩頁都**沒寫**；model 按鈕只顯示 "Auto"；transcript 只有在發生 fallback 時才會寫出作答模型。
11. **百煉新路由版本**：筆記（scan）只記 `model-router-20260908`。今天頁面（2026-12-11 14:16 更新）多了 **`model-router-20261210`**（qwen4-max、qwen3.8-flash、kimi-k3.1-pro、deepseek-v4-pro-0813、deepseek-v4.1-flash-1017、glm-5.3）。版本不會自動升級。
12. **百煉後段**：筆記沒讀到，今天補讀。「智能路由服务本身暂不收费」；故障切換不重複計費；`reasoning_effort`／`enable_thinking` 是過濾候選，不是由路由選 effort；上下文上限取備選集最小值；不保障快取命中；模型監控只看得到 auto-model 這一層，看不到各實際模型。筆記第 14 條（效果優先／成本優先、至少 2 個備選、回應標注實際模型、只支援文字）都確認仍成立。
13. **火山方舟**：筆記只有 highlights，今天讀了全文（更新 2026.12.10）。scan 表上記的「舊版多模型自主路由／新版基線模型降本增效；<32K 純文字；內測不收路由費」都確認。新增：舊版有第三種策略「平衡模式」；新用戶只能選新版；只支援 Chat Completions；不能和上下文快取一起用；回應會回傳實際模型；`thinking` 有 enabled／disabled／auto 三種值；限流 5M TPM／30K RPM。
14. **Not Diamond**：2026-12-16 停止的原句仍在，跟筆記沒有差異。頁面 updatedAt 2026-11-22。
15. **OpenRouter 8 月與 2025-01 公告**：關鍵句（7 日花費、約 30 種任務類型、預設 low、"testing out routing powered by Not Diamond's meta model"、19 models）逐項對過，跟筆記沒有差異。

## 仍讀不到的來源

- 沒有完全讀不到的頁面。
- 部分讀取：Foundry〈How model router works〉🟡，只 grep 了訊號與 reasoning effort 兩段；Kiro reasoning effort 頁 🟡，只讀前段。
- 本文找不到對照數據：OpenRouter「Auto Code vs Claude Opus 5.5」的數據不在公告裡，文中指向 https://openrouter.ai/benchmarks/routers ，那頁不在本次範圍，沒有讀。
