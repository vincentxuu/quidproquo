# products-a：面向終端使用者／開發者的自動選模產品機制

讀取日期：2026-12-11。工具：Groundlane MCP 本 session 未授權（不可用）；主要用 Exa `web_fetch_exa`／`web_search_exa`，大檔用 `curl`（`.md` 版、r.jina.ai）存 scratchpad 後 grep／sed 分段讀。

> 重要環境事實：`cursor.com/docs/models` 現已轉為「Grok Build（SpaceX Super Intelligence）」文件，`cursor.com/llms.txt` 指向 `docs.grok.com/build/...`。原 Cursor Auto／Cursor Router 文件現以「Grok Build Router」之名存在（頁面路徑仍是 `cursor-router.md`，SDK 套件仍叫 `@cursor/sdk`）。以下 Cursor 段落皆以這批現行文件為準。

---

## 1. OpenAI — Introducing GPT-5

- URL：https://openai.com/index/introducing-gpt-5/
- 類型：official；發布 2025-08-07
- 讀取程度：✅ read（Exa 讀到 19,495 字元，剩餘部分為 Contributors 名單與註腳，已確認無關路由；正文全進輸出）
- 抽取：
  - 〈One unified system〉："a real‑time router that quickly decides which to use based on conversation type, complexity, tool needs, and your explicit intent (for example, if you say “think hard about this” in the prompt)."
  - 同節："The router is continuously trained on real signals, including when users switch models, preference rates for responses, and measured correctness, improving over time."
  - 同節："Once usage limits are reached, a mini version of each model handles remaining queries. In the near future, we plan to integrate these capabilities into a single model."
  - 〈How to use GPT‑5〉："Paid users can still select “GPT‑5 Thinking” from the model picker, or type something like ‘think hard about this’ in the prompt to ensure reasoning is used"
  - 取代模型："replacing GPT‑4o, OpenAI o3, OpenAI o4-mini, GPT‑4.1, and GPT‑4.5 for signed-in users."
- 作者自列限制：計畫未來整合成單一模型（暗示路由是過渡方案）。
- 與素材不一致：逐項對過，沒有。

## 2. OpenAI — GPT-5 System Card（網頁摘要版）

- URL：https://openai.com/index/gpt-5-system-card/
- 類型：official；發布 2025-08-07
- 讀取程度：🟡 partial — 網頁摘要頁全文已讀（短頁）；完整 PDF（cdn.openai.com）未讀。路由描述在摘要頁已完整出現。
- 抽取：
  - 路由描述與 Introducing GPT-5 逐字相同（conversation type, complexity, tool needs, explicit intent；signals: user switches, preference rates, measured correctness）。
  - 模型命名對照表：gpt-5-main（接替 GPT-4o）、gpt-5-main-mini、gpt-5-thinking（接替 o3）、gpt-5-thinking-mini、gpt-5-thinking-nano（API 專用）、gpt-5-thinking-pro。"In the API, we provide direct access to the thinking model, its mini version, and an even smaller and faster nano version" → 路由器只在 ChatGPT，API 直接選模型。
- 與素材不一致：逐項對過，沒有。

## 3. ChatGPT release notes（OpenAI Help Center）

- URL：https://help.openai.com/en/articles/6825453-chatgpt-release-notes
- 類型：official（changelog）；頁面持續更新（最新條目 2026-12-10）
- 讀取程度：🟡 partial — 經 r.jina.ai 存成 364,393 字元 markdown，以關鍵字（auto-switch / automatic switching / router / Auto routing / Higher intelligence）抽段，讀了第 720–740、1559、1994、2013–2019、2422、2498、2698、2969、3016 行附近段落；未逐行讀完整頁。
- 抽取（依時間）：
  - 2025-08-07："It simplifies ChatGPT to a single auto-switching system"
  - 2025-08-12："You can now choose between “Auto”, “Fast”, and “Thinking” for GPT-5. Most users will want Auto"
  - 2025-10-03（安全路由）："we've been using our real-time router to direct sensitive parts of conversations—such as those showing signs of acute distress—to reasoning models. … When GPT-5 Auto or a non-reasoning model is selected, we'll instead route these conversations to GPT-5 Instant"
  - 2025-11-12："GPT-5.1 Auto continues to route each query to the best model"
  - 2025-12-11（GPT-5.2）："Update for free and Go users: We’re removing automatic model switching for reasoning in ChatGPT. … free users will now use GPT-5.2 Instant by default"
  - 2026-03-17："The Auto functionality can be accessed by clicking Configure in the model picker menu and choosing "Auto-switch to Thinking.”"（Auto 從預設降為設定項）
  - 2026-03-18："Enterprise customers will retain the option to default Auto routing to GPT-5.4 mini, if preferred."
  - 2026-06-10："Users have the ability to decide whether Instant auto-switches to Medium for higher reasoning when required. You can turn this on or off in General > Settings."
  - **2026-09-14**："We’re retiring automatic switching from Instant to Thinking (reasoning) for ChatGPT Plus and Pro users globally. … We’re also removing the Higher intelligence setting from ChatGPT on the web for these plans. ChatGPT can still switch automatically for safety purposes."
- 作者自列限制：無。
- 與素材不一致：素材若把「ChatGPT Auto 模式」描述為現行產品機制 → 與官方現況不符：Free/Go 於 2025-12-11 移除、Plus/Pro 於 2026-09-14 退役自動切換；只剩 Business 的 Higher intelligence 與安全用途的自動切換。

## 4. GPT-6 and other models in ChatGPT（OpenAI Help Center）

- URL：https://help.openai.com/en/articles/20001354-gpt-6-and-other-models-in-chatgpt
- 類型：official（help center）；「Updated: 5 days ago」（約 2026-12-06）
- 讀取程度：🟡 partial — 經 r.jina.ai 存 20,829 字元，以 auto/switch/higher intelligence/route 抽段（第 74、170–198 行）。
- 抽取：
  - "On Plus and Pro plans, the Higher intelligence setting isn’t available on ChatGPT web. Use the model picker to choose how much ChatGPT thinks."
  - "In ChatGPT Business, you can find Higher intelligence under Settings > General. This setting controls whether ChatGPT automatically uses additional thinking while Instant is selected."
  - 用量上限的自動降級仍存在："On Pro $200, when you reach your GPT-6 Pro weekly limit, ChatGPT automatically switches to GPT-5.6 Thinking at Medium."
- 與素材不一致：同上（現行為手動 thinking level，自動切換僅 Business 與安全／限額回退）。

## 5. GitHub Docs — About GitHub Copilot auto model selection

- URL：https://docs.github.com/en/copilot/concepts/models/auto-model-selection
- 類型：docs；無日期（讀取當下版本）
- 讀取程度：✅ read（全文，約 4,000 字元）
- 抽取：
  - 〈Discount〉："If you are on a paid Copilot plan, you qualify for a 10% discount on model costs while using auto model selection in Copilot Chat, or Copilot cloud agent."
  - 〈Auto with task optimization〉："combines two systems … One system tracks real-time system health and availability, while the other evaluates task complexity."
  - "Routing occurs along natural cache boundaries and large drifts in conversation complexity to avoid additional cache related costs without quality improvements."
  - "Language invariance: Routing decisions depend on what you are trying to do, not what language you're asking in."
  - 〈Tier options〉：Efficiency（Cost）／Balance（cost, quality, latency）／Intelligence（Quality）；"The same models remain available in each tier"；"Usage is still charged based on the model auto selects, regardless of tier, alongside the 10% discount"
  - 〈Policies〉：排除方案外模型、管理員政策排除、data-resident／FedRAMP 限制、Evaluation models 政策、本機模型。
  - 可用面：Copilot in the cloud、GitHub.com Chat/cloud agent、Mobile、Eclipse、Xcode、Visual Studio；"If you see Copilot Fusion in the picker, rather than Auto, it means that Copilot Fusion is available in your Copilot surface."
- 與素材不一致：「10% 折扣」現行文件寫的是 "model costs"（AI credits 計價），不是 premium request multiplier；且僅限 Copilot Chat／cloud agent。VS Code／CLI／JetBrains 已改由 Copilot Fusion 取代 Auto（見 7、8）。

## 6. GitHub Changelog — Copilot auto model selection 系列

- URL：
  - 2025-11-11 https://blog.github.com/changelog/2025-11-11-auto-model-selection-for-copilot-in-visual-studio-in-public-preview/
  - 2025-12-10 https://blog.github.com/changelog/2025-12-10-auto-model-selection-is-generally-available-in-github-copilot-in-visual-studio-code/
  - 2026-03-12 https://blog.github.com/changelog/2026-03-12-copilot-auto-model-selection-is-generally-available-in-jetbrains-ides/
  - 2026-04-17 https://blog.github.com/changelog/2026-04-17-github-copilot-cli-now-supports-copilot-auto-model-selection/
  - 2026-05-20 https://blog.github.com/changelog/2026-05-20-auto-model-selection-now-routes-based-on-your-task-in-vs-code/
  - 2026-07-01 https://blog.github.com/changelog/2026-07-01-copilot-cli-auto-model-selection-routes-based-on-task/
  - 2026-09-14 https://blog.github.com/changelog/2026-09-14-configure-cost-and-quality-in-copilot-auto-model-selection/
- 類型：official（changelog）
- 讀取程度：🔎 snippet — Exa 搜尋結果的 highlights；這些 changelog 都很短，highlights 看起來涵蓋了大部分內文，但未用 fetch 讀全文，依規定標 snippet。
- 抽取：
  - 2025-12-10（VS Code GA）："With auto, Copilot chooses a model on your behalf based on current model availability." "All paid subscribers get a 10% discount on the model multiplier when using auto (e.g., when auto uses a model that has a 1x multiplier, you will draw down 0.9 premium requests instead of 1)." 限 0x–1x multiplier 模型。"You can see which model was used by hovering over the model response." 預告："Soon, auto will … select the most appropriate model for your task, matching the model to the complexity level"
  - 2026-05-20／07-01（任務路由）："Auto weighs real-time model availability and reliability signals, then evaluates your task across several dimensions like reasoning, code generation complexity, bug diagnosis difficulty, and tool orchestration needs" "Auto routes along natural cache boundaries … Our evaluations show gains in token efficiencies with no quality regression"
  - 2026-07-01（計價改 AI credits）："Paid subscribers get a 10% discount on model costs when using auto, so you consume 10% fewer AI credits than directly running the same model." 舊年約方案仍是 multiplier 折扣。
  - 2026-09-14（三層）："All three tiers use the same set of available models. … a simple task like adding a docstring … may use a small, efficient model even when auto is optimizing for intelligence." "Paid subscribers continue to receive a 10% discount"
- 與素材不一致：素材說「10% 折扣」✅；但「是不是 multiplier 折扣」要分時期：2025-11～2026-06 是 premium request multiplier 折扣；2026-07-01 起改為 AI credits 的 model cost 折扣（舊年約仍 multiplier）。

## 7. GitHub Docs — About GitHub Copilot Fusion

- URL：https://docs.github.com/en/copilot/concepts/models/copilot-fusion
- 類型：docs；無日期（讀取當下版本）
- 讀取程度：✅ read（全文）
- 抽取：
  - "Copilot Fusion is an intelligent runtime model router and orchestrator. It chooses models and execution patterns for your task, then returns a single response."
  - 執行模式：Single／Cascade（"An efficient model drafts a solution, and a judge inspects the draft and decides whether to accept it or escalate"）／Critique（多模型平行批評後原模型修訂）。
  - "uses capability signals for reasoning, code generation, debugging, and tool use"；"considers real-time system health and availability"；"Routing occurs along natural cache boundaries"
  - 透明度："you can follow the progress of each step and the model being used … only shows you the final response." "hover over the effort level name below the response to see a list of models used."
  - 等級：Fusion Standard／High／Max（Fast 僅 VS Code inline chat，不可選）。
  - 計價："billed for each model it uses, at that model's standard rate. There's no separate charge"；"Through December 31, 2026, users on paid Copilot plans receive a 30% discount on model costs"
  - 本機模型：Fusion Standard 可用本機 MAI Code 1.1 Flash／Qwen3.8 Flash Next（public preview）。
  - 限制（作者自列）："If Copilot Fusion discards a draft, changes that the draft already made in your workspace, such as file edits, aren't undone automatically."；不啟動 subagents；模型池與模式會變。
- 與素材不一致：素材只談 Copilot auto；現況多數面（VS Code、CLI、JetBrains、app）的 picker 已是 Fusion（見 8），auto 文件只列 Visual Studio、Eclipse、Xcode、GitHub.com 等。

## 8. GitHub Blog — Copilot Fusion: #1 among coding agents, at one-third the cost

- URL：https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/
- 類型：official blog（廠商自述＋第三方基準）；發布 2026-12-07
- 讀取程度：✅ read（全文）
- 抽取：
  - 快取代價："only about one in 10 same-model turns for one model family started with a full cache hit, against nearly nine in 10 when that model ran on its own."
  - "In an online experiment, keeping the root by default cut root-model changes from 52% to 37% of turns."
  - "re-checking the task during a session with the user's recent messages reduced user churn by 10.5% compared with routing once per session, at 7% higher cost."（條件：Copilot CLI 線上路由實驗）
  - "Copilot Fusion Max's 95% cache hit rate on the Artificial Analysis index"
  - Cascade 規則："a read-only judge scores the result from 1 to 5. A score of 3 or more accepts the draft."；Fusion Max 開放 "more than 150" plans。
  - 健康回退："If a model in a cascade or critique plan is unhealthy, the request falls back to a single healthy model chosen by a fine-tuned ranker"
  - 教訓："On multi-turn conversational tasks, no workflow beat the best single model." "One learned router that looked strong offline lost engagement online, because its reward ignored quota effects."
  - 基準（條件：Artificial Analysis Coding Agent Index v2.1，2026-12-04，list API 價含快取）：Fusion Max 指數 60、$4.13/task；Claude Code + Opus 5.5 (max) 58、$12.61；Terminal-Bench 4.1：71.2%，領先 Opus 5.5／Fable 5.2 5.4 個百分點。
- 作者自列限制："Results, models, and product behavior may change"；成本以 list 價計，排除促銷與訂閱。
- 與素材不一致：本文說 "now generally available"（12-07）；第三方 SPP Pricing Observatory 說 GA 在 2026-10-28。GA 確切日期未從 GitHub 一手 changelog 確認（⚪）。

## 9. Grok Build（原 Cursor）— Grok Build Router 參考頁

- URL：https://docs.grok.com/build/agents-window/cursor-router.md（由 cursor.com/llms.txt 導向）
- 類型：docs；無日期
- 讀取程度：✅ read（全文 4,915 字元）
- 抽取：
  - "Grok Build Router is the model routing system behind Auto."；"currently only available on Teams and Enterprise plans."
  - "runs a classifier on each agent request and routes it based on task type and complexity. The router picks the most cost-effective model that still produces comparable quality"
  - "You can't hand-pick which model handles a request, and the model pool changes over time"
  - 模式：Cost（"Uses the previous Auto routing logic. It optimizes token spend."）／Balance／Intelligence（"at a lower cost than running a single frontier model"）。
  - 管理員：Underlying model — "Display which model Auto routed to at the start of each response, or keep it hidden. Hidden is the default and recommended, so results are judged on their own merit rather than by model name. Applies to Balance and Intelligence modes."；Impose Auto（Soft／Hard）；Enterprise 預設關閉需手動開；可停用至多 2 個模式。
  - 封鎖全部可路由模型時 "sends requests back to classic Auto routing"。
  - SDK：model id `auto-smart`，參數 `optimize_for`（cost／balanced／intelligence）。
  - 計價：Cost 走第一方模型 weekly pool；Balance／Intelligence 依路由到的模型 list price，第三方另加 Grok Build Token Rate（快取讀取價 < $0.10/M 者豁免）。
- 與素材不一致：素材「Cost／Balance／Intelligence 模式」✅、「預設隱藏所選模型」✅（但僅適用 Balance／Intelligence，且是管理員設定）、「任務類型與複雜度分類器」✅。差異：僅 Teams／Enterprise；產品已改名 Grok Build Router。

## 10. Grok Build — How does Grok Build Router choose a model?（help）

- URL：https://docs.grok.com/build/agents-window/help/models-and-usage/cursor-router.md
- 類型：docs（help）
- 讀取程度：✅ read（全文 3,731 字元）
- 抽取：
  - "Grok Build Router is the relaunched Auto mode. A machine-learning classifier routes each Auto request"
  - "Legacy Auto is now called Cost"；"Balance is the default mode for new users"
  - "Routing is data-driven and not configurable per request."
  - Intelligence："Delivers about 20 to 30% higher quality than Cost mode."（廠商自述，未給評測條件）
- 與素材不一致：素材說 Cursor Router「推出中」→ 現況已是 Auto 的重新上線版本（relaunched Auto），僅團隊方案。

## 11. Grok Build — Available models（help）

- URL：https://docs.grok.com/build/agents-window/help/models-and-usage/available-models.md
- 類型：docs（help）
- 讀取程度：✅ read（全文 9,275 字元）
- 抽取：
  - 路由池：Grok 4.7（或 4.6／4.5）、Claude Haiku 5.5／Sonnet 5.5／Opus 5.5／Fable 5.2／Fable 5.1、Gemini 4 Carbon／Hydrogen／Argon、Gemini 3.8 Flash、Muse Wonder、GPT-5.6 Terra／Luna、GLM 5.2、Kimi K3；"Balance and Intelligence each route across a subset of this list. Cost mode is classic Auto and doesn't use it."
  - "By default, the routed model identity is hidden so you judge results on merit. Team admins can change this to Displayed"
  - "Built-in subagents (Explore and Browser) select their model automatically based on the subtask."
  - 區域限制時建議用 Auto："Auto is available in all regions and selects an available model for each request"
- 與素材不一致：逐項對過，沒有。

## 12. Grok Build — Models & pricing（原 cursor.com/docs/models）

- URL：https://cursor.com/docs/models → https://docs.grok.com/build/agents-window/models-and-pricing.md
- 類型：docs（pricing）
- 讀取程度：🟡 partial — Exa 讀前 19,798 字元（方案表、模型價表）；`.md` 版 15,460 字元以 auto/router grep（第 26、41、206、212–216 行）。
- 抽取：
  - Plus 方案："No Auto, Cloud Agents, …"
  - 〈Auto modes〉："Individual plans have Cost mode only."；"Cost mode (classic Auto) bills as an included-model request and draws from your weekly pool whatever model serves it."
- 與素材不一致：素材若暗示個人用戶可選三模式 → 不符，個人方案只有 Cost。

## 13. OpenRouter Docs — Auto Router

- URL：https://openrouter.ai/docs/guides/routing/routers/auto-router
- 類型：docs；無日期（讀取當下版本）
- 讀取程度：✅ read（全文 34,066 字元，Exa 分兩段 0–19,742、19,742–34,066）
- 抽取：
  - "It picks a model and a reasoning effort for each request, from the models your guardrails, zero data retention, provider restrictions, and BYOK keys allow."
  - 家族：`openrouter/auto`、`openrouter/auto-code`、`openrouter/auto-beta`（beta 用 plugin id `auto-beta-router`；用錯 id 時 allowed_models 等設定 "silently ignored"）。
  - 〈How it works〉：(2) "A fast decision model rates eleven aspects of the request in one call…" (3) "weighs that rating against live prices, cache status, and benchmark performance, within your cost tier, to pick both the model and the reasoning effort." (5) "Later turns use what happened earlier in the session, such as whether the model is struggling and how much context is already cached."
  - 可觀測：`X-OpenRouter-Metadata: enabled` → `jev-router` stage 列 `resolved_models`、`candidates`（含 reasoning effort、估計成本）、`reason`。
  - 〈Response〉："The response includes the `model` field showing which model was actually used"
  - 〈Session stickiness〉："It favors a change in reasoning effort when that’s enough, and switches models only when the gain is worth it"；以 `session_id` 或訊息指紋辨識對話。
  - 〈Allowed models〉：`allowed_models` "is a hard restriction"，支援 wildcard（`anthropic/*`）、dated revision、`~author/family-latest`；`excluded_models` 優先於 allowed；全被排除時回 404。
  - 〈Cost tier〉：`low`／`medium`／`high`（`xhigh`、`max` 視為 high）；"The default policy costs more per task than the previous generation … To keep costs closer to the previous behavior, set cost_tier to low."
  - 〈Deprecated〉：`cost_quality_tradeoff`、`pin_model` 屬前一代，現行 router 不使用。
  - 〈Pricing〉："You pay the standard rate for whichever model is selected. There is no additional fee"；`provider.max_price` 仍適用。
  - 帳號預設：Routing 頁可存 allowed／excluded／cost preference，可開 "prevent overrides"。
  - 〈Limitations〉：需對話式輸入（不收 legacy `prompt`）；僅 global data region；不可與其他 router 模型合用。
- 與素材不一致：素材 A「依近 7 日社群花費」❌ 已非現行（見 14、15）；素材 B ✅ 符合現行。

## 14. OpenRouter Blog — Introducing the New Auto and Auto Code Routers

- URL：https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/
- 類型：official blog；發布 2026-11-06（作者 Brian Thomas）
- 讀取程度：✅ read（全文）
- 抽取：
  - "rebuilt it from the ground up on an entirely new technical foundation that outperforms the old router by up to 4× depending on the benchmark, with a routing step that is 3× faster at the p90 in our live test (0.65s against 1.96s)."
  - "Auto Router sees over 2.5T tokens from over 100k people every month"
  - "The previous Auto Router relied on a couple of imprecise signals, such as task type … The new Auto Router and Auto Code choose models by weighing eleven factors about each request and combining them with live pricing, provider health, and cache status."
  - "Auto Code scores in line with Claude Opus 5.5 while costing 74% less per task."（條件：其文中「five benchmarks」，表格未在 Exa 輸出中出現）
  - 成本回調："the remarkable efficiency of the lowest cost models had caused Auto router to drift lower on cost per task, leaving out many exceptional models. We made a decision … to return to pricing closer to where Auto was a few months ago"
  - "The most common complaint about previous versions of Auto Router was how it performed in coding harnesses."
  - "In our beta period it stayed on the same model for nearly nine of every ten agent turns." "against the previous router, invalid tool calls were 4× lower and agentic responses were cut off half as often."
- 作者自列限制："Benchmarks consistently show that no router on the market beats the single best frontier model at every point on the cost and quality curve. The new Auto Router is no exception" "If you know the model that works best for your specific work, keep using it."
- 與素材不一致：推翻素材 A 的「現行依 7 日花費訊號」——那是 2026-08-10 版本，已於 2026-11-06 被 11 因子決策模型取代。

## 15. OpenRouter Blog — Model Routing Powered by Wisdom of the Market

- URL：https://openrouter.ai/blog/announcements/introducing-the-new-auto-router/
- 類型：official blog；發布 2026-08-10
- 讀取程度：✅ read（全文）
- 抽取：
  - "informed by the over 55T in weekly token spend on OpenRouter … By referencing the past 7 days of OpenRouter usage"
  - "A fast, lightweight classifier assigns each prompt one of ~30 fine-grained task types"；"looks up which models the OpenRouter community actually spends on over the past 7 days"
  - cost_tier：low／medium／high／xhigh／max；舊版 `cost_quality_tradeoff` 0（高品質）～預設 7。
  - 基準（New Default=cost_tier low vs Old Default=cost_quality_tradeoff 7）：MMLU Pro 85.2% vs 86.6%；τ³-bench Banking 20.6% vs 21.0%；WideSearch 61.6% vs 53.1%；DSQA 62.9% vs 43.2%；SWE-Atlas QnA 30.4% vs 30.4%。Max：SWE-Atlas QnA 60.7% vs 2.4%。成本：MMLU Pro $140.93 vs $393.34；DSQA $276.00 vs $147.11（新版較貴）；SWE-Atlas Max $1,325.08 vs $205.52。
  - "If classification or rankings are ever unavailable, the router falls back to a default model set"
  - "there’s no additional fee"
- 作者自列限制："These results capture a moment in time and will shift as community preferences change over time."
- 與素材不一致：素材 A「2026 年 8 月改依近 7 日社群花費訊號、不收額外路由費」✅ 對 8 月版本正確；但本文**未提及 NotDiamond**，「原本由 NotDiamond 驅動」無法由本文確認（見 16）。

## 16. OpenRouter Blog — Happy New Year! Introducing a new Auto Router

- URL：https://openrouter.ai/blog/announcements/happy-new-year-introducing-a-new-auto-router/
- 類型：official blog；發布 2025-01-01，更新 2026-06-11
- 讀取程度：✅ read（全文，極短）
- 抽取："it now routes to 19 different models, optimizing for quality." "Meta Model: we’re testing out routing powered by Not Diamond’s meta model." "The API is currently free, but may change in the future"
- 與素材不一致：官方用詞是 2025-01「testing out routing powered by Not Diamond」，不是明確的「由 NotDiamond 驅動」；之後何時正式採用／停用 NotDiamond 未在讀到的一手文件中說明。

## 17. OpenRouter Blog Insights — How OpenRouter Model Routing Works

- URL：https://openrouter.ai/blog/insights/model-routing
- 類型：official blog（指南）；發布 2026-06-12，更新 2026-09-24
- 讀取程度：🟡 partial — Exa 讀前 17,983 字元（至 FAQ 中段），剩餘 FAQ 未讀。
- 抽取：
  - 兩層路由："Routing in OpenRouter is 2 independent decisions: which model answers the request and which provider serves that model."
  - 〈The Auto Router〉（2026-09-24 版）："it classifies your prompt into a task type, then ranks candidates by the aggregate spend of the OpenRouter community over a trailing 7-day window"
  - provider 預設：30 秒內無重大中斷者優先、依價格平方反比加權。
  - "the August 2025 outage (a roughly 50-minute database incident) took the whole service down, fallbacks included."
- 與素材不一致：本頁（9 月更新）仍描述 7 日花費版本，與 2026-11-06 以後的 docs 不一致 → 官方文件之間有時差；以 docs 與 11-06 公告為現況。素材 A 可能即源自此頁。

## 18. OpenRouter Docs — Auto Code（搜尋片段）＋ openrouter.ai/openrouter/auto-code

- URL：https://openrouter.ai/docs/guides/routing/routers/auto-code ；https://openrouter.ai/openrouter/auto-code
- 類型：docs
- 讀取程度：🔎 snippet（Exa highlights）
- 抽取："It starts in a higher cost tier that includes stronger coding models. It weighs speed more heavily. It penalizes failures more harshly"；tiers `auto-code-low`／`auto-code`／`auto-code-high`；"Auto Code was released on November 5, 2026."（模型頁；公告為 11-06）
- 與素材不一致：上線日 11-05（模型頁）vs 公告 11-06，差一天，屬時區／發布差。

## 19. Claude Code Docs — Model configuration

- URL：https://code.claude.com/docs/en/model-config（讀 `.md` 版）
- 類型：docs；無日期（讀取當下版本，提及 v2.1.32x）
- 讀取程度：🟡 partial — `.md` 全檔 145,178 字元；Exa 讀前 19,701 字元，其餘以 grep（opusplan／fallback／default／threshold／usage／percent／auto mode）抽段並 sed 讀第 369–374、520–560、562–627 行附近。
- 抽取：
  - 別名表：`default`、`best`、`fable`、`sonnet`、`opus`、`haiku`、`sonnet[1m]`、`opus[1m]`、`opusplan`（"uses `opus` during plan mode, then switches to `sonnet` for execution"）。
  - 〈`default` model setting〉："Pro, Max, Ultra, Team, Enterprise, and Anthropic API: defaults to Opus 5.5"；Microsoft Foundry 預設 Sonnet 5.5；"Before v2.1.280, `default` resolved to Sonnet 5 on Pro and Team Standard, and to Opus 5 on Max…"
  - 〈opusplan〉："In plan mode: uses opus for complex reasoning and architecture decisions / In execution mode: automatically switches to sonnet"；另指向 advisor tool："For a hybrid approach where Claude decides mid-task when to consult a second model"
  - 〈Fallback model chains〉：主模型 overloaded／unavailable 時依序切換，"The switch lasts for the current turn only"，最多 3 個；rate-limit、billing 等錯誤不觸發。
  - 〈Automatic model fallback〉：內容安全分類器（cyber、bio）標記時改用 fallback 模型重跑，"After a fallback, the session continues on the fallback model."
  - grep "threshold／percent／usage limit／50%／20%" 未找到任何「用量達門檻自動由 Opus 降到 Sonnet」的現行描述。
- 與素材不一致：素材「自動從 Opus 降到 Sonnet 的用量門檻」❌ 現行文件沒有此機制（現行的自動切換只有 opusplan 的模式切換、可用性 fallback chain、安全分類器 fallback）。歷史版本（2025 年 Max 方案）是否有此機制本次未找到一手存檔 → ⚪。

## 20. Kiro Docs — Models ／ Available models ／ Pricing FAQ ／ 2025-09-15 公告

- URL：https://kiro.dev/docs/models/ ；https://kiro.dev/docs/models/available-models/ ；https://kiro.dev/pricing/ ；https://kiro.dev/blog/new-pricing-plans-and-auto/
- 類型：docs／official blog；models 頁更新 2026-12-10；公告 2025-09-15
- 讀取程度：🔎 snippet（Exa highlights，多段）
- 抽取：
  - "Pick the right model for the job, or select Auto to let Kiro route each task to the optimal model automatically."；Auto 為 1.0x 成本基準（Opus 5.5 2.0x、Sonnet 5.5 1.3x、Haiku 5.5 0.06x）。
  - Available models："Free tier users get Claude Sonnet-class quality or better, while paid tiers get Claude Opus-class quality or better."
  - **治理缺口**："When Auto is enabled, it may route requests to any Active model available to the user's Kiro profile, including models outside the administrator's approved list. … To limit processing to models on the approved list, block Auto"
  - FAQ："Auto, an agent that uses a mix of different frontier models, combined with specialized models that are experts in specific tasks, intent detection, caching"
  - 2025-09-15："a given task that consumes X credits to execute in Auto, will cost you 1.3X credits to execute via Sonnet 4."（Auto 為預設）
- 與素材不一致：無素材主張；值得注意的是 Kiro Auto 不受管理員模型白名單約束，與 Copilot／Cursor／OpenRouter 相反。

## 21. Windsurf／Devin — Adaptive model router

- URL：https://docs.devin.ai/desktop/adaptive ；https://devin.ai/blog/windsurf-adaptive（2026-04-06）；https://docs.devin.ai/windsurf/plugins/changelog
- 類型：docs／official blog／changelog
- 讀取程度：🔎 snippet（Exa highlights；Adaptive docs 的 highlight 近乎全文但未用 fetch 確認）
- 抽取：
  - "Adaptive is Cognition’s intelligent model router … Simple tasks get routed to fast, efficient models. Complex tasks get routed to more capable ones."
  - 計價："Adaptive draws down your quota at a fixed per-token rate, regardless of which underlying model is selected"：$0.50/M input、$2.00/M output、$0.10/M cache read（self-serve）。
  - Enterprise 預設關閉；"For most users we recommend Fusion — it pairs a frontier lead model with a cost-efficient sidekick."
  - Changelog v2.12.21（2026-04-09）："We fixed a bug with the adaptive model router which prevented switching models after the first request. All users who encountered the bug have had quota reset and overage restored."
- 與素材不一致：無素材主張。

## 22. OpenAI Codex — model 設定文件＋GitHub issue #34278

- URL：https://learn.chatgpt.com/docs/developer-commands.md ；https://learn.chatgpt.com/docs/config-file/config-reference ；https://github.com/openai/codex/issues/34278
- 類型：docs／community（官方 repo issue）
- 讀取程度：🔎 snippet
- 抽取：
  - `/model`："Choose the active model (and reasoning effort, when available)."；`config.toml` 的 `model`、`model_reasoning_effort`、`[models.new_thread]`、`agents.default_subagent_model`。沒有 auto 選項。
  - Issue #34278（2026-07-20 開，仍 open）請求 "per-thread Auto mode that routes both model and reasoning effort"；維護者 triage："In an independent Windows reproduction with no model/effort pins, trivial and complex tasks all remained on gpt-5.6-sol"；留言引 OpenAI Support："an unpinned Codex Desktop task uses the current/default selection and is not automatically re-routed per task or per turn"（二手轉述）。
- 與素材不一致：無素材主張；結論：Codex 目前沒有 auto 選模（社群請求中）。

## 23. 新聞報導：GPT-5 上線路由故障（TechCrunch／Axios／WIRED 等）

- URL：https://techcrunch.com/2025/08/08/sam-altman-addresses-bumpy-gpt-5-rollout-bringing-4o-back-and-the-chart-crime/ 等
- 類型：media（引述 OpenAI CEO 一手貼文）
- 讀取程度：🔎 snippet（多篇 highlights，引文一致）
- 抽取：Altman（X 與 Reddit AMA，2025-08-08）："Yesterday, we had a sev and the autoswitcher was out of commission for a chunk of the day, and the result was GPT-5 seemed way dumber. Also, we are making some interventions to how the decision boundary works that should help you get the right model more often. We will make it more transparent about which model is answering a given query."
- 限制：未直接讀到 X 原貼文（x.com 通常需登入），引文為多家媒體一致轉引。

## 24. WIRED — OpenAI Rolls Back ChatGPT’s Model Router System for Most Users

- URL：https://www.wired.com/story/openai-router-relaunch-gpt-5-sam-altman/
- 類型：media；2025-12-16
- 讀取程度：🔎 snippet
- 抽取："Altman said the router increased usage of reasoning models among free users from less than 1 percent to 7 percent."；"One source familiar with the matter tells WIRED that the router negatively affected the company’s daily active users metric."（匿名來源）；OpenAI 發言人："Free and Go users preferred staying in the default chat experience"；"will no longer route sensitive conversations to reasoning models due to GPT-5.2 Instant’s increased performance on safety benchmarks"
- 限制：DAU 影響為匿名來源，非一手；官方一手版本見 3（2025-12-11 release note）。

## 25. Cursor（Grok Build）社群論壇：Auto 不透明抱怨

- URL：https://forum.cursor.com/t/show-which-model-handled-each-step-when-using-auto-mode/164163 ；https://forum.cursor.com/t/cursor-auto-model-transparency/171127 ；https://forum.cursor.com/t/transparency-on-auto-model-selection/66961 ；https://forum.cursor.com/t/has-auto-mode-become-worse-quality/163936 ；https://forum.cursor.com/t/bring-cursor-router-to-individual-plans-pro-pro-ultra/169498
- 類型：community（含官方員工回覆）
- 讀取程度：🔎 snippet
- 抽取：
  - 員工 kevinn（2026-06-26）："Right now there is not a way to see the exact model used when choosing Auto. … if a particular model has very high load / availability issues, auto will route around that"
  - 員工 Colin（2026-09-09）："since September 7, Enterprise Auto (the “Cost” option in the Auto menu) bills at the rate of whichever model handled each request … Showing which model was picked is a separate piece and is actively being worked through."
  - 員工 mohitjain（2026-06-24）："for a lot of requests it’ll choose a faster, lighter model (Cursor’s Composer or a Flash-class model). … The fix is to stop using Auto for this work and pin a strong reasoning model"；同一則又說 "You can see which model handled any given response in the message metadata"（與其他員工說法矛盾）。
  - 使用者（2026-03-02）貼出疑似系統提示："If asked who you are or what your model is, this is the correct response. You are Auto, an agent router designed by Cursor."（未經官方證實）
  - 使用者（2026-11-25）："Optimize For (Cost / Balance / Intelligence) disappeared from the UI for individual plans, while docs still describe it."
- 限制：社群貼文，只能當反證線索；員工回覆可當「官方承認」但彼此不一致。

---

## 素材主張核對表

| # | 素材主張 | 判定 | 說明／原文 |
|---|---|---|---|
| 1 | GPT-5 即時路由依對話類型、複雜度、工具需求、明確意圖 | ✅ 一手確認 | Introducing GPT-5 與 System Card："based on conversation type, complexity, tool needs, and your explicit intent" |
| 2 | 路由用使用者手動切換、偏好、正確性持續訓練 | ✅ 一手確認 | "continuously trained on real signals, including when users switch models, preference rates for responses, and measured correctness" |
| 3 | ChatGPT 現行有 Auto 模式自動選模（GPT-5.x） | ⚠️ 部分正確（已過時） | 2025-08-12 起有 Auto；2025-12-11 Free/Go 移除自動切換；2026-03-17 Auto 降為 Configure 內的「Auto-switch to Thinking」；**2026-09-14 Plus/Pro 退役自動切換**；現僅 Business 的 Higher intelligence、安全用途切換、限額回退仍自動 |
| 4 | GPT-5 上線初期路由器故障 | ✅（CEO 公開說明，經媒體轉引） | "the autoswitcher was out of commission for a chunk of the day, and the result was GPT-5 seemed way dumber"；X 原文未直接讀到 |
| 5 | Copilot 付費方案用 auto 有 10% 折扣 | ✅ | docs："10% discount on model costs" |
| 6 | 該折扣是 premium request multiplier 折扣 | ⚠️ 部分正確 | 2025-11～2026-06 是 multiplier 折扣（1x→0.9）；2026-07-01 起改為 AI credits 的 model cost 折扣，舊年約方案仍 multiplier |
| 7 | Copilot auto 依任務複雜度＋系統健康度 | ✅ | "One system tracks real-time system health and availability, while the other evaluates task complexity." |
| 8 | Copilot「自然快取邊界」 | ✅ | "Routing occurs along natural cache boundaries and large drifts in conversation complexity" |
| 9 | Copilot 顯示所用模型 | ✅ | changelog："You can see which model was used by hovering over the model response."；CLI "See which model was used directly" |
| 10 | Copilot 管理員政策 | ✅ | docs〈Policies and model availability〉排除管理員政策排除的模型；changelog "Auto honors all administrator model settings" |
| 11 | Cursor Auto 有 Cost／Balance／Intelligence 模式 | ✅（附條件） | Grok Build Router 文件；僅 Teams／Enterprise，個人方案只有 Cost |
| 12 | Cursor 預設隱藏所選模型 | ✅（附條件） | "Hidden is the default and recommended … Applies to Balance and Intelligence modes."（管理員可改 Displayed）；Cost 模式員工 2026-09 說「正在處理」 |
| 13 | Cursor 用任務類型與複雜度分類器 | ✅ | "runs a classifier on each agent request and routes it based on task type and complexity" |
| 14 | Cursor Router 推出中 | ⚠️ 部分正確 | 已上線為「relaunched Auto mode」，限 Teams／Enterprise；產品現名 Grok Build Router（cursor.com docs 已轉 docs.grok.com） |
| 15 | OpenRouter Auto 原本由 NotDiamond 驅動 | ⚠️ 部分正確 | 2025-01-01 公告只寫 "we’re testing out routing powered by Not Diamond’s meta model"；2026-08-10 公告未提 NotDiamond，正式採用／停用時間查無一手 |
| 16 | 2026 年 8 月改依近 7 日社群花費訊號 | ✅（對該時點）但已過時 | 2026-08-10："By referencing the past 7 days of OpenRouter usage"；**2026-11-06 改為 11 因子決策模型**，見下一列 |
| 17 | OpenRouter Auto 現行依 7 日花費選模 | ❌ 被推翻 | 2026-11-06："The previous Auto Router relied on a couple of imprecise signals, such as task type … The new Auto Router … weighing eleven factors about each request and combining them with live pricing, provider health, and cache status." |
| 18 | 不收額外路由費 | ✅ | docs："There is no additional fee for using the Auto Router." |
| 19 | 素材 B：依請求需求、成本政策、價格及快取選模型和 reasoning effort | ✅ 符合現行 | docs："weighs that rating against live prices, cache status, and benchmark performance, within your cost tier, to pick both the model and the reasoning effort" |
| 20 | 回應含實際 model 欄位 | ✅ | "The response includes the `model` field showing which model was actually used" |
| 21 | 可限制候選模型（allowed_models） | ✅ | `allowed_models`（hard restriction、wildcard）＋`excluded_models`；可存帳號預設並鎖定 |
| 22 | Claude Code opusplan：plan 用 Opus、執行用 Sonnet | ✅ | model-config〈opusplan〉 |
| 23 | Claude Code default 模型 | ✅（版本已變） | 現行 Pro/Max/Ultra/Team/Enterprise/API 皆 Opus 5.5；舊版 Pro 為 Sonnet |
| 24 | Claude Code 用量達門檻自動由 Opus 降到 Sonnet | ❌（現行文件無）／⚪（歷史） | 全檔 grep threshold／percent／usage limit 無此機制；歷史版本未找到一手存檔（試過：code.claude.com 現行 .md；未試 Wayback） |
| 25 | Codex CLI 有 auto 模式 | ❌（查無，反證） | 只有 `/model`、`model_reasoning_effort`；issue #34278 仍在請求 Auto |
| 26 | Windsurf 有 auto 模式 | ✅（名為 Adaptive） | 2026-04-06 上線，固定每 token 費率 |
| 27 | Kiro 有 auto 模式 | ✅ | Auto 為預設，1.0x 基準；可路由到管理員白名單外模型 |

## 反證與近年（2024 後）

1. **ChatGPT 路由兩度回退**（一手）：2025-12-11 對 Free/Go 移除自動切換（release notes 🟡）；2026-09-14 對 Plus/Pro 全球退役「Instant→Thinking 自動切換」並移除 Higher intelligence（release notes 🟡）。WIRED（🔎）引匿名來源稱路由拉低 DAU、引 Altman 稱免費用戶推理模型使用率從 <1% 升到 7%。→ 消費端「自動選模」在 OpenAI 的旗艦產品上已從預設退成選項、再退成只剩 Business 與安全用途。
2. **上線事故**（CEO 公開承認，🔎 經媒體轉引）：2025-08-07 autoswitcher 故障「一段時間」，GPT-5「seemed way dumber」；OpenAI 隨後調整 decision boundary、恢復 model picker 與 GPT-4o。
3. **不透明是最大抱怨**（🔎 社群＋員工回覆）：Cursor 論壇 2025-03 至 2026-11 多串要求顯示 Auto 選了哪個模型；員工承認「目前沒辦法看到」（2026-06-26）、計價改為依實際模型後仍未顯示（2026-09-09）；官方文件把「隱藏」寫成預設且「建議」。對照：Copilot（hover）、OpenRouter（`model` 欄位＋router metadata）、Copilot Fusion（逐步顯示）都揭露。
4. **路由品質爭議**（🔎）：Cursor 員工回覆坦承 Auto「for a lot of requests it’ll choose a faster, lighter model」，建議重度用戶「stop using Auto … pin a strong reasoning model」。
5. **路由 bug**（一手 changelog 🔎）：Windsurf Adaptive 上線三天內修正「首次請求後無法切換模型」bug，並為受影響用戶重置額度（2026-04-09）。
6. **廠商自承 router 不贏最強單模型**（一手 ✅）：OpenRouter 2026-11-06："no router on the market beats the single best frontier model at every point on the cost and quality curve"；GitHub Fusion："On multi-turn conversational tasks, no workflow beat the best single model."；以及「離線強的 learned router 上線後因忽略配額效應而降低互動」。
7. **快取成本是路由的隱藏成本**（一手 ✅）：GitHub 量到多模型下同模型 turn 只有約 1/10 完整快取命中（單獨跑約 9/10）；OpenRouter、Copilot、Windsurf 都把「黏著／快取邊界」寫進設計。
8. **治理缺口**（一手 🔎）：Kiro Auto 可路由到管理員核准清單以外的 Active 模型，要限制得直接封鎖 Auto——與 Copilot／Cursor／OpenRouter「路由受白名單約束」相反。
9. **OpenRouter 官方文件間時差**（一手）：blog insights 頁（2026-09-24 更新）仍寫 7 日花費版，docs 與 11-06 公告已是 11 因子版；引用時要以 docs 為準。
10. **成本回調**（一手 ✅）：OpenRouter 承認前一代 Auto「drift lower on cost per task, leaving out many exceptional models」，新版預設成本提高；8 月版基準也顯示 DSQA 新預設成本 $276 高於舊 $147。
