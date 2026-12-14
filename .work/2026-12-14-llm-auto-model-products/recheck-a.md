# recheck-a：各家 Auto 自動選模官方文件重查（2026-12-14）

讀取日期：2026-12-14。對照基準：`.work/research/llm-auto-model-routing/deep-read/products-a.md`（2026-12-11 抽取；其原始快取在 `/private/tmp/claude-501/s/536970037118/scratchpad/pa/`，本次直接 `diff` 比對）。

抓取工具鏈紀錄：
- Groundlane MCP：本 session 只有 `mcp__claude_ai_groundlane__authenticate`（未授權），不可用。
- Keenable keyless：是搜尋 API，不是全文抓取；因目標 URL 都已知、直接抓得到，未用。
- 全文主要用 `curl`：help.openai.com／support.google.com／docs.github.com／github.blog 走 `r.jina.ai`；docs.grok.com、code.claude.com 直接抓 `.md` 版；GitHub Docs 表格的勾叉另用 `docs.github.com/api/article/body` 取原始 markdown。
- Exa `web_search_exa`：找 Gemini Auto 公告與 Copilot 2026-09-14 之後的 changelog；Exa `web_fetch_exa`：讀 Gemini 社群公告全文。
- 大頁存在 `/private/tmp/claude-501/s/536970037118/scratchpad/recheck-a/` 後用 grep 讀。

標記：✅ 全文／🟡 部分／🔎 只有片段／🔴 讀不到。

---

## 1. ChatGPT

### 1.1 ChatGPT release notes

- URL：https://help.openai.com/en/articles/6825453-chatgpt-release-notes
- 讀取：🟡 部分。用 r.jina.ai 存成 368,909 字元（12-11 是 364,393 字元）。用 grep 掃 `model switching|auto-switch|switch automatically|Higher intelligence|Auto routing|real-time router|route each query|Auto` 找出條目，再用 sed 讀每個命中條目的全文。整頁沒有逐行讀完。
- 頁面日期：最新條目是 **December 11, 2026**（GPT-6.3 Astra、影音分析、Advanced/Standard Voice 退役）。這些條目都和自動選模無關。**2026-12-11 之後沒有新條目。** 跟路由有關的那幾行和 12-11 快取逐行 diff 過，完全相同。
- 條目原句（日期取自所屬的 `#` 標題）：
  - **2025-08-07**："It simplifies ChatGPT to a single auto-switching system that brings together the best of our previous models into a smart, fast model."
  - **2025-08-12**："You can now choose between “Auto”, “Fast”, and “Thinking” for GPT-5. Most users will want Auto, but the additional control will be useful for some people."
  - **2025-10-03**（安全路由）："we've been using our real-time router to direct sensitive parts of conversations—such as those showing signs of acute distress—to reasoning models."
  - **2025-11-12**："GPT-5.1 Auto continues to route each query to the best model"
  - **2025-12-11**（GPT-5.2 條目內）："**Update for free and Go users:** We’re removing automatic model switching for reasoning in ChatGPT. Previously, some questions were automatically routed to the Thinking model when ChatGPT determined it might help. To maximize choice, free users will now use **GPT-5.2 Instant** by default, and can still choose to use reasoning anytime by selecting **Thinking** from the tools menu in the message composer."
  - **2026-03-17**〈Updates to the model picker in ChatGPT〉：適用 "Plus, Pro, Business, Enterprise, and Edu"。"The Auto functionality can be accessed by clicking **Configure** in the model picker menu and choosing "Auto-switch to Thinking.” This setting will automatically be on if your last chat was set to Auto." Configure 底下有 "Turn **automatic switching** between Instant and Thinking on or off" 和 "Set **thinking effort** when Thinking or Pro is selected"。
  - **2026-03-18**〈GPT-5.4 mini in ChatGPT〉："For Plus, Pro, and other paid users, GPT-5.4 mini will be used as a fallback for GPT-5.4 Thinking when rate limits are reached … Enterprise customers will retain the option to default Auto routing to GPT-5.4 mini, if preferred."
  - **2026-06-10**〈Simplified controls in the model picker〉："Users have the ability to decide whether Instant auto-switches to Medium for higher reasoning when required. You can turn this on or off in General > Settings."
  - **2026-07-06**〈GPT-5.5 Instant Mini in ChatGPT〉："It replaces GPT-5.3 Instant Mini as the fallback model users reach after hitting their GPT-5.5 Instant or Auto rate limits. Because it serves as a fallback, it won’t appear in the model picker."
  - **2026-09-14**〈Changes to automatic switching to thinking in ChatGPT (Plus and Pro)〉："We’re retiring automatic switching from **Instant** to **Thinking** (reasoning) for ChatGPT Plus and Pro users globally. You can still select an available option in the model picker to give ChatGPT more time to think or reason. We’re also removing the **Higher intelligence** setting from ChatGPT on the web for these plans. ChatGPT can still switch automatically for safety purposes."
- 五欄：
  - 路由訊號：release notes 只寫 "when ChatGPT determined it might help"（2025-12-11）、"when required"（2026-06-10），以及安全訊號 "signs of acute distress"（2025-10-03）。
  - 控制：2026-03-17 起可在 Configure 開關自動切換；2026-06-10 起改在 General > Settings；2026-09-14 起 Plus/Pro 退役自動切換；Enterprise 可把 Auto 路由預設到 mini（2026-03-18）。
  - 揭露所選模型：release notes 沒寫。
  - 計價：沒有另收費；用量上限到了就自動降級到 mini／Instant Mini（2026-03-18、2026-07-06）。
  - 是否同時選 thinking level：2026-06-10 的切換目標是 "Medium"（同時選了推理強度）。

### 1.2 Choosing a model in ChatGPT（原〈GPT-6 and other models in ChatGPT〉）

- URL：https://help.openai.com/en/articles/20001354-gpt-6-and-other-models-in-chatgpt → 會轉址到 `…/20001354-choosing-a-model-in-chatgpt`
- 讀取：✅ 全文（r.jina.ai 存成 25,025 字元，主體逐段讀過）。
- 頁面日期：**"Updated: 10 minutes ago"**，就是 2026-12-14 當天改版。**標題改成〈Choosing a model in ChatGPT〉，整頁重寫**；與 12-11 快取 diff 後，大部分段落都不一樣。
- 原句：
  - Free/Go 預設：「Free and Go use GPT-6 Luna by default in Chat. You can give GPT-6 Luna more time to think for one message without choosing a different model.」（Web 按 **Think**，行動版用 **Think harder**）
  - Plus/Pro：「On **Plus**, open the picker and choose **Instant** … **Medium** … or **High** … On **Pro**, you have the same choices plus **Extra High**」
  - 〈Where is the Higher intelligence setting?〉："In Business, go to **Settings > General**. With **Higher intelligence** turned on, ChatGPT can use additional thinking automatically while **Instant** is selected. This can count toward your reasoning allowance." / "On Plus and Pro, **Higher intelligence** isn’t available on the web. Use the thinking-level control in the message box instead."
  - 〈Thinking limits and resets〉："If you reach a thinking limit, ChatGPT may continue with another available model."
  - 〈GPT-6 Pro and GPT-5.6 Sol Pro limits〉："**Pro 200.** If you reach the GPT-6 Pro limit, ChatGPT switches to GPT-5.6 Thinking at **Medium**."（同節還列出 Pro 100、Pro 500 兩種方案）
  - 既有對話："On Plus, Pro, and Business, an older Work chat using GPT-6 Astra or GPT-6.2 Astra may switch to GPT-6.3 Astra automatically when you reopen it."（這是版本升級，不是依內容路由）
  - 全頁 grep `safety|sensitive|distress` 都沒有命中：本頁不談安全切換。
- 五欄：
  - 路由訊號：沒寫，只說 "additional thinking automatically"。
  - 控制：只有 Business 有 Higher intelligence 開關；Plus/Pro 用手動 thinking level。
  - 揭露所選模型：message box 顯示所選模型（"The message box shows the model selected for this conversation"），但沒提自動加思考時會不會標示。
  - 計價："This can count toward your reasoning allowance."
  - 是否選推理強度：Higher intelligence 只加思考（推理強度），不換模型家族；額度用完的降級則是換到另一個模型並指定 Medium。

### 1.3 Introducing GPT-5

- URL：https://openai.com/index/introducing-gpt-5/
- 讀取：✅ 全文（r.jina.ai 26,417 字元）。頁面日期 2025-08-07。
- 路由訊號原句（跟 12-11 抽取一字不差）：「a **real‑time router** that quickly decides which to use based on conversation type, complexity, tool needs, and your explicit intent (for example, if you say “think hard about this” in the prompt). The router is continuously trained on r[eal signals …]」；〈How to use〉："Paid users can still select **“GPT‑5 Thinking”** from the model picker, or type something like ‘think hard about this’ in the prompt to ensure reasoning is used"

---

## 2. Gemini Apps

> products-a.md 沒有 Gemini 段落，本節全部都是新增內容。

### 2.1 About Gemini models（就是 support.google.com/gemini/answer/18648722）

- URL：https://support.google.com/gemini/answer/18648722?hl=en（頁面標題 "About Gemini models - Computer"；任務要找的〈About Gemini models〉就是這一頁）
- 讀取：✅ 全文（r.jina.ai 4,989 字元；Exa 的搜尋 highlights 也跟這份一致）。頁面日期：頁上沒寫日期。適用範圍："accurate if your access to Gemini is through a personal Google Account"（Workspace 帳號依 license 而定）。
- 原句：
  - 模型：Gemini 4 Hydrogen（"high-speed, capable"）、Gemini 4 Neon（"Frontier-level intelligence"）、Gemini 4 Carbon（"Our strongest model … advanced coding and your hardest, long-horizon problems"）。
  - 〈Model availability〉表格（Chats 欄）：No plan＝Auto；AI Plus＝Auto、Hydrogen；AI Pro＝Auto、Hydrogen、Neon；AI Ultra＝Auto、Hydrogen、Neon、Carbon。
  - 註腳："*When you use Auto, Gemini will select Hydrogen or a fast, lightweight model, as well as the appropriate thinking level for each prompt, while conserving your usage."
  - 〈Auto model selection〉："Your prompts are automatically routed between Hydrogen and our fast, lightweight model with the most appropriate thinking level to deliver the best possible response and preserve your usage." / "To use more advanced models, select them manually."
  - 〈Thinking levels〉：手動選模型時可選 Low／Medium／High；"If you don’t select a thinking level when you manually select a model, it will default to Low."
  - 額度："More advanced models and higher thinking levels require more of your usage." / "If you have a Google AI plan and reach your usage limit, your chats will continue with our fast, lightweight model." / 可加購 AI credits。
- 五欄：
  - 路由訊號：沒有具體說明，只寫 "decide the best model for your prompt"，同時考量 "preserve your usage"。
  - 控制：付費方案可以手動選模型（"If you have a Google AI plan you can manually switch models"）。本頁沒寫怎麼關閉 Auto（見 2.3）。
  - 揭露所選模型：本頁沒寫（見 2.3）。
  - 計價：計算式用量額度（compute-based usage），Auto "conserving your usage"；沒有路由費。
  - 推理強度：✅ Auto 會同時選 thinking level。

### 2.2 Changes to Gemini model access and limits

- URL：https://support.google.com/gemini/answer/17004136?hl=en
- 讀取：✅ 全文（4,024 字元）。頁面日期：沒寫；內文寫 "Starting in October 2026"。
- 原句："These changes will start to take effect for users without an AI subscription on October 9th." / "**Auto will be the default setting for users without a Google AI plan.** Gemini will use auto model selection to send each prompt to the Gemini model that suits it best. Most prompts will go to Flash-Lite, our fastest model. Prompts that need deeper reasoning may go to Flash or Pro." / "If smart model selection is turned off, chats for users without an AI plan will use Flash-Lite for all responses." / "For each available model, you can also select the model’s effort level from low, medium, and high … but will also use more of your limit."
- ⚠️ 兩頁不一致：2.2 用的名稱是 Flash-Lite／Flash／Pro，說 Auto 可能送到 Pro；2.1 用的是 Gemini 4 Hydrogen／Neon／Carbon，說 Auto 只在 "Hydrogen and our fast, lightweight model" 之間選，要用更進階的模型得手動選。2.1 是較新的模型命名，應視為現況；2.2 是 10 月的變更公告，沒有跟著改。

### 2.3 Gemini Apps Community：Understanding "Auto" in the Gemini Model Picker

- URL：https://support.google.com/gemini/thread/472706487/understanding-auto-in-the-gemini-model-picker?hl=en
- 類型：Google 員工（Community Manager, Gemini Apps Team）在官方社群發的公告，2026-10-13，討論串已鎖定。
- 讀取：✅ 全文（Exa fetch）。
- 原句：「users without a Google AI subscription will now see Auto as their default setting in the model picker」/「routing everyday questions for fast responses and using more advanced models when a task calls for deeper reasoning」/「**You can view the model used at the bottom of any response under More (Show thinking steps on Web, or See response details on Mobile).**」/「You can disable Auto at any time by going to **Settings > Usage limits** and turning off **Smart model selection**. … users without a Google AI plan will only have access to Flash-Lite」/「Choosing a specific model directly from the picker is now part of Google AI subscription plans.」
- 補充：Gemini Apps limits 頁（https://support.google.com/gemini/answer/16275805 ，✅ 13,303 字元）寫額度是 "compute-based usage limits"，"refreshes every 5 hours until you reach your weekly limit"；Plus 2x、Pro 4x、Ultra 是 Pro 的 5x 或 20x。這頁沒提 Auto。Gemini release notes（gemini.google/release-notes，r.jina.ai 快取最新到 2026.11.19）grep 不到 Auto 選模條目；2026.10.13 有 "Gemini 4 Argon … rolling out globally for Google AI Pro & Ultra"，但 Argon 沒出現在 2.1 的模型表。🔎 第三方（9to5Google 2026-10-09）報導「Free users "without a plan" can no longer manually switch models」，與 2.3 一致。

---

## 3. GitHub Copilot

### 3.1 About GitHub Copilot auto model selection

- URL：https://docs.github.com/en/copilot/concepts/models/auto-model-selection
- 讀取：✅ 全文（r.jina.ai 77,675 字元，其中大半是導覽列；另用 docs API 取得 5,383 字元的正文 markdown）。頁面日期：沒寫。
- 原句：
  - 〈Who can use this feature?〉："Auto model selection is available with all GitHub Copilot plans."
  - 〈Overview〉："If you see **Copilot Fusion** in the picker, rather than **Auto**, it means that Copilot Fusion is available in your Copilot surface."
  - 〈Availability〉：Copilot in the cloud；"On Copilot Free, Copilot cloud agent and Copilot Chat on GitHub.com"；GitHub Mobile；Eclipse；Xcode；Visual Studio。（VS Code、CLI、JetBrains 不在清單裡）
  - 〈Discount〉："If you are on a paid Copilot plan, you qualify for a 10% discount on model costs while using auto model selection in Copilot Chat, or Copilot cloud agent."
  - 〈Auto with task optimization〉："generally available in Copilot Chat on the GitHub website." / "One system tracks real-time system health and availability, while the other evaluates task complexity." / "Routing occurs along natural cache boundaries and large drifts in conversation complexity" / "Language invariance"
  - 〈Tier options〉：Efficiency（Cost）／Balance（"Balances cost, quality and latency"）／Intelligence（Quality）；"The same models remain available in each tier"；"Usage is still charged based on the model auto selects, regardless of tier, alongside the 10% discount for users on paid plans."
  - 〈Policies〉：不會選到的模型有方案外模型、管理員政策排除的模型、data-resident／FedRAMP 限制的模型、Evaluation models 政策排除的模型，以及本機或區網安裝的模型。
  - 〈Disabling evaluation models〉："Auto model selection may serve evaluation models to users on Copilot plans for individuals. Individuals can disable use of these models at any time."
- 五欄：訊號＝任務複雜度＋即時健康度（含快取邊界）；控制＝三種 tier、管理員政策、可關閉 evaluation models；揭露＝本頁沒寫（changelog 寫可以 hover 查看，見 3.3）；計價＝依實際選到的模型計，付費方案打 9 折；推理強度＝本頁沒提 Auto 會選 effort。

### 3.2 About GitHub Copilot Fusion

- URL：https://docs.github.com/en/copilot/concepts/models/copilot-fusion
- 讀取：✅ 全文（r.jina.ai 84,074 字元；docs API 27,361 字元，方案表的勾叉從 `aria-label` 解析）。頁面日期：沒寫。
- 原句：
  - "GitHub Copilot Fusion is available with all GitHub Copilot plans."；Note："**Through December 31, 2026**, users on paid Copilot plans receive a 30% discount on model costs when using Copilot Fusion."
  - "intelligent runtime model router and orchestrator"；"uses capability signals for reasoning, code generation, debugging, and tool use"；"considers real-time system health and availability"；"Routing occurs along natural cache boundaries"
  - 三種執行模式：Single／Cascade／Critique；"**Reasoning effort and model choice are set per step.**"
  - 透明度："you can follow the progress of each step and the model being used … only shows you the final response." / "hover over the effort level name below the response to see a list of models used."
  - Context window："a conservative value based on the smallest limits among the models it uses."
  - Effort levels：Standard（"Copilot Fusion selects one model for each task"）／High／Max／Fast（"Not selectable by users. Only available in Visual Studio Code inline chat."）
  - **方案表**（docs API 原始 markdown）：Fusion Standard 與 Fusion Fast 在 Free、Student、Pro、Pro+、Max、Business、Enterprise 全部 Included；**Fusion High 與 Fusion Max 只有 Pro+、Max、Business、Enterprise 是 Included**，Free、Student、Pro 是 Not included。
  - 〈Policies and availability〉GA 面：VS Code、Visual Studio、Copilot CLI、GitHub Copilot app、JetBrains IDEs、Copilot in the cloud on GitHub.com、GitHub Mobile。"If none of the models Copilot Fusion uses are available to you, Copilot Fusion doesn't appear in the model picker."
  - 〈Billing〉："billed for each model it uses, at that model's standard rate. There's no separate charge for Copilot Fusion." / "keeps your main conversation on the same model whenever possible"
  - 本機模型（public preview）：MAI Code 1.1 Flash、Qwen3.8 Flash Next，只用在 Fusion Standard。
  - 限制："works separately from subagents and doesn't start them" / 丟棄的草稿 "aren't undone automatically" / "execution patterns and model pool used may change over time."

### 3.3 Changelog 2026-05-20：Auto model selection now routes based on your task in VS Code

- URL：https://github.blog/changelog/2026-05-20-auto-model-selection-now-routes-based-on-your-task-in-vs-code/（轉址到 blog.github.com）
- 讀取：✅ 全文（2,744 字元）。發布時間 2026-05-20T15:24:40Z。
- 原句："using utilization and model health metrics" / "Auto weighs real-time model availability and reliability signals, then evaluates your task across several dimensions like reasoning, code generation complexity, bug diagnosis difficulty, and tool orchestration needs" / "**Transparency**: You can see which model was used by hovering over the model response." / "**Stay in control**: Switch between **Auto** and any specific model at any time." / "Auto honors all model policies set by admins." / "Auto is billed based on the model it selects, which is currently limited to models with 0x to 1x multipliers. Paid subscribers get a 10% discount on the model multiplier when using auto (e.g., … 0.9 premium requests instead of 1)." / "Auto routes along natural cache boundaries … no quality regression"

### 3.4 Changelog 2026-09-14：Configure cost and quality in Copilot auto model selection

- URL：https://github.blog/changelog/2026-09-14-configure-cost-and-quality-in-copilot-auto-model-selection/（轉址到 blog.github.com）
- 讀取：✅ 全文（1,845 字元）。發布時間 2026-09-14T16:05:27Z。
- 原句："three tiers: efficiency, balance, and intelligence" / "All three tiers use the same set of available models. Auto individually evaluates each prompt … a simple task like adding a docstring … may use a small, efficient model even when auto is optimizing for intelligence." / "**This feature is currently rolling out in Visual Studio Code, Copilot CLI, and GitHub Copilot app.** Usage is charged based on the model auto selects, regardless of tier. Paid subscribers continue to receive a 10% discount on usage billed through auto." / "This is the first step in our journey toward letting you customize how model selection works for you, with more visibility into the tradeoffs"

### 3.5 2026-09-14 之後的 Copilot auto／Fusion changelog（新找到）

- 2026-09-30〈HydraFusion in VS Code and the GitHub Copilot app〉🔎（Exa highlights）：research preview；"Auto selects a model for each request. HydraFusion explores how Copilot can both select a workflow and coordinate multiple models within a turn."；限 Pro、Pro+、Business、Enterprise。
- 2026-10-14〈HydraFusion updates and new Max option〉🔎：「Previously, HydraFusion only used each model’s default reasoning effort. With this update, it explicitly tailors effort to each stage, using medium effort for initial drafts and high effort for review.」
- **2026-10-28〈Route and orchestrate models with GitHub Copilot Fusion〉** ✅ 全文（r.jina.ai 6,388 字元）：
  - "GitHub Copilot Fusion is generally available."
  - "Copilot Fusion brings together Project HydraFusion’s multi-model orchestration and Copilot auto model selection’s fine-tuned model selection"
  - 管理員控制："Enterprise administrators can view what models Copilot Fusion picks from, independently set each model’s effective policy state, and disable models for Copilot Fusion without disabling the model for everyone." / "Administrators can set Copilot Fusion, at any effort level, as the **default model** for Copilot users with Enterprise managed settings."
  - 計價："For a limited time, users on paid Copilot plans will receive a 30% discount on model costs"
  - 可用面："available on all Copilot plans in Visual Studio Code, the GitHub Copilot app, GitHub Copilot CLI, and JetBrains IDEs."
  - "if you previously enabled auto, HydraFusion, or HydraFusion Max, your selections will automatically transition to the corresponding Copilot Fusion effort levels."
- 2026-10-28〈GitHub Copilot Fusion now supports selection of local models〉🔎："Copilot Fusion still makes routing decisions in the cloud"
- **2026-11-17〈GitHub Copilot Fusion updates: more availability, benchmarks, and models〉** ✅ 全文（3,086 字元）："you can select Copilot Fusion on the latest versions of github.com, Visual Studio, and GitHub Mobile beta apps"；模型池新增 Claude Sonnet 5.5（Max）、GPT-6.1 Terra（High）、MAI-Code-2（Standard）；Terminal-Bench 4.1 71.2%。
- 2026-06-17〈Auto mode in Copilot Chat available for all users〉🔎：github.com 與 mobile 上的 auto GA，對象是 "all Copilot plans"；"Use of auto is billed at a 10% discount for all paid subscribers."
- 2026-12-11〈GPT-6.3 Astra in GitHub Copilot〉、2026-12-12〈Decision models in GitHub Copilot〉🔎：都和 auto／Fusion 路由無關。decision models "do not appear in interactive model pickers"。
- 折扣到期：一手來源只寫 "For a limited time"（10-28 GA）和 "Through December 31, 2026"（docs、12-07 blog）。第三方 lainyzine（2026-12-06）🔎 說原本到 11-30、後來延到 12-31，這點沒有找到一手 changelog 佐證（⚪）。

---

## 4. Grok Build Router（原 Cursor Auto）

> 先說結論：四頁中有三頁（cursor-router.md、help/cursor-router.md、available-models.md）跟 12-11 快取 `diff` 後**一個位元組都沒變**；models-and-pricing.md 只多了一行 GPT-6.3 Astra 的價格。

### 4.1 Grok Build Router（reference）

- URL：https://docs.grok.com/build/agents-window/cursor-router.md
- 讀取：✅ 全文（4,915 字元）。頁面日期：沒寫。
- 原句："Grok Build Router is currently only available on Teams and Enterprise plans." / "runs a classifier on each agent request and routes it based on task type and complexity. The router picks the most cost-effective model that still produces comparable quality" / "You can't hand-pick which model handles a request, and the model pool changes over time" / 模式：Cost（"Uses the previous Auto routing logic. It optimizes token spend."）、Balance（"Optimizes for intelligence, speed, and cost."）、Intelligence（"at a lower cost than running a single frontier model"）/ "Balance and Intelligence use your usage limits faster than Cost." / 〈Pricing〉："Cost mode bills as a Grok Build-model request and draws from the weekly pool, with no Grok Build Token Rate. Balance and Intelligence bill at the list price of the model each request is routed to." / 〈Team settings〉：Enable（"Enterprise teams must enable the router manually as it's off by default"）、Routing preferences（"You can disable up to 2 modes"）、**Underlying model**（"Display which model Auto routed to at the start of each response, or keep it hidden. Hidden is the default and recommended … Applies to Balance and Intelligence modes."）、Impose Auto（Soft／Hard，"Both are off by default"）/ 全部模型都被封鎖時 "sends requests back to classic Auto routing" / SDK：`auto-smart` + `optimize_for`。
- 推理強度：沒提。

### 4.2 How does Grok Build Router choose a model?（help）

- URL：https://docs.grok.com/build/agents-window/help/models-and-usage/cursor-router.md
- 讀取：✅ 全文（3,731 字元）。
- 原句："Grok Build Router is the relaunched Auto mode. A machine-learning classifier routes each Auto request" / "Legacy Auto is now called **Cost**" / "**Balance** is the default mode for new users" / "Routing is data-driven and not configurable per request." / Intelligence："Delivers about 20 to 30% higher quality than Cost mode." / "Team admins can limit which modes members see and set the team default."

### 4.3 Available models（help）

- URL：https://docs.grok.com/build/agents-window/help/models-and-usage/available-models.md
- 讀取：✅ 全文（9,275 字元）。
- 原句：路由池共 15 項，跟 12-11 相同（Grok 4.7 或 4.6／4.5、Claude Haiku 5.5／Sonnet 5.5／Opus 5.5／Fable 5.2／Fable 5.1、Gemini 4 Carbon／Hydrogen／Argon、Gemini 3.8 Flash、Muse Wonder、GPT-5.6 Terra／Luna、GLM 5.2、Kimi K3）/ "Balance and Intelligence each route across a subset of this list. Cost mode is classic Auto and doesn't use it." / "By default, the routed model identity is hidden so you judge results on merit. Team admins can change this to **Displayed**" / "If model visibility is set to Displayed, check the model picker or request details in your chat after each turn." / "Built-in subagents (Explore and Browser) select their model automatically based on the subtask." / "Auto is available in all regions"

### 4.4 Models & pricing

- URL：https://docs.grok.com/build/agents-window/models-and-pricing.md
- 讀取：✅ 全文（15,550 字元；方案、Token Rate、Auto modes 三段逐段讀，價格表 grep）。
- 和 12-11 的差異：只多了一行 "GPT-6.3 Astra (OpenAI): input $8/M, cache write $10/M, cache read $0.4/M, output $40/M"。
- 原句：Plus："No Auto, Cloud Agents, Automations, Bugbot, Origin, third-party models, or your own API keys." / 〈Grok Build Token Rate〉："On Teams and Enterprise plans, eligible third-party model requests include a Grok Build Token Rate of **$0.25 per million tokens** … Individual plans don't pay it." / "applies when you select an eligible third-party model directly, and when Grok Build Router (Balance or Intelligence) routes to one. It applies to input tokens, output tokens, and cached tokens." / 快取讀取價 "strictly below $0.10 per million tokens across every pricing tier" 的模型豁免 / 〈Auto modes〉："Cost mode (classic Auto) bills as an included-model request and draws from your weekly pool whatever model serves it. On Teams and Enterprise with Grok Build Router on, Balance and Intelligence bill at the routed model's list price … **Individual plans have Cost mode only.**"
- 適用方案：個人方案是 Plus／Premium／Super／Ultra（The X Subscription），其中 Plus 沒有 Auto，Premium 以上只有 Cost 模式；三種模式都有的是 Teams／Enterprise。舊方案（Hobby、Pro、Pro+、Ultra、Teams Standard/Premium）照舊延續。

---

## 5. 對照組

### 5.1 Claude Code — Model configuration

- URL：https://code.claude.com/docs/en/model-config（讀 `.md` 版）
- 讀取：🟡 部分（145,178 字元，**跟 12-11 快取 diff 後完全相同**；`default`、opusplan、Fallback model chains、Automatic model fallback 這幾節讀了全文，其餘只用 grep）。
- 原句：`opusplan`："uses `opus` during plan mode, then switches to `sonnet` for execution" / "**In execution mode**: automatically switches to `sonnet` for code generation and implementation" / Fallback chains："When the primary model is overloaded, unavailable, or returns another non-retryable server error … The switch lasts for the current turn only … caps chains at three models" / rate-limit、billing 等錯誤 "never trigger a switch" / Automatic model fallback：觸發條件是安全分類器（cyber、bio）標記，不是內容難度；"After a fallback, the session continues on the fallback model." / `default`："Pro, Max, Ultra, Team, Enterprise, and Anthropic API: defaults to Opus 5.5"；Microsoft Foundry 預設 Sonnet 5.5。
- 有沒有依內容自動選模：沒有。文件裡的 "auto mode" 指的是 permission mode 的分類器（`CLAUDE_CODE_AUTO_MODE_MODEL` 設定的是 "auto mode classifier requests" 用哪個模型），不是依內容選模型。

### 5.2 Codex issue #34278

- URL：https://github.com/openai/codex/issues/34278
- 讀取：✅ 用 `gh api` 讀 issue metadata 和最後 6 則留言。
- 狀態：**open**，state_reason 為 null；created 2026-07-20，**updated 2026-12-11T00:46:38Z**；12 則留言；labels `enhancement`、`app`、`app-server`；標題 "[Feature Request] Per-thread Auto mode that routes both model and reasoning effort"。最近的留言都來自 `author_association: NONE` 的使用者（+1 和情境描述），沒有新的維護者回覆。

---

## 與 2026-12-11 研究筆記不同之處

1. **ChatGPT 模型說明頁改版（今天）**：20001354 的標題從〈GPT-6 and other models in ChatGPT〉改成〈Choosing a model in ChatGPT〉，"Updated: 10 minutes ago"，全文重寫。
   - Free/Go 預設模型：12-11 寫 "GPT-5.6 Luna is becoming the default model for Free and Go users"，今天寫 "**Free and Go use GPT-6 Luna by default**"。
   - Pro 方案寫法："Pro $200" 改成 "Pro 200"，同節新增 "Pro 100"、"Pro 500" 的規則；超過 GPT-6 Pro 額度時仍是 "switches to GPT-5.6 Thinking at Medium"，沒變。
   - Higher intelligence（Business）新增一句："This can count toward your reasoning allowance."；Plus/Pro 的寫法從 "Use the model picker" 改成 "Use the thinking-level control in the message box instead."
   - 新增通用句："If you reach a thinking limit, ChatGPT may continue with another available model."
2. **ChatGPT release notes**：跟路由有關的那幾行和 12-11 逐行相同，沒有新條目，最新是 2026-12-11（GPT-6.3 Astra，與路由無關）。products-a 有兩條沒收、這次補上：**2026-07-06** GPT-5.5 Instant Mini 是 "Instant or Auto rate limits" 之後的降級模型；**2026-03-17** 條目明列適用 Plus/Pro/Business/Enterprise/Edu，Configure 裡還能 "Set thinking effort"。
3. **Gemini Apps 是新增的產品**，products-a 沒有：
   - Auto 會同時選模型和 thinking level。
   - 2026-10-09 起，免費（No plan）用戶預設 Auto，而且不能手動選模型；付費方案也有 Auto，同時可手動選。
   - 可在 Settings > Usage limits 關掉 Smart model selection（免費用戶關掉後只剩 Flash-Lite）。
   - 所用模型可以在 Show thinking steps／See response details 裡看到（來源是官方社群公告，不是 help 頁）。
   - ⚠️ 兩個 help 頁說法不一致：18648722 說 Auto 只在 Hydrogen 和輕量模型之間選；17004136 說可能送到 Pro。
4. **Copilot Fusion GA 日期已由一手來源確認**：products-a 標 ⚪（只有第三方說 10-28），現在 GitHub changelog **2026-10-28** 原文是 "GitHub Copilot Fusion is generally available."。12-07 blog 的 "now generally available" 是回顧性的說法。
5. **Copilot Fusion 方案限制（新增）**：Fusion Standard 所有方案都有（含 Free、Student）；**Fusion High／Max 只有 Pro+、Max、Business、Enterprise**。
6. **Copilot Fusion 管理員控制（新增）**：可以只對 Fusion 停用某模型；可以透過 Enterprise managed settings 把 Fusion（任一 effort level）設成預設模型。
7. **Fusion 30% 折扣到期**：10-28 GA 時寫 "For a limited time"，docs 與 12-07 blog 寫 "Through December 31, 2026"。「原本到 11-30、後來延長」只有第三方說法，⚪ 未經一手確認。
8. **Copilot Fusion 可用面擴大**：10-28 GA 時是 VS Code／app／CLI／JetBrains；2026-11-17 加上 github.com、Visual Studio、GitHub Mobile（beta）。products-a 寫「auto 文件只列 Visual Studio、Eclipse、Xcode、GitHub.com」，大致沒錯，但現在 Visual Studio 和 GitHub.com 同時出現在 auto 和 Fusion 兩份清單（按 auto 文件的說法，picker 顯示哪個就用哪個）。auto 文件 "Who can use" 寫 "all GitHub Copilot plans"。
9. **Copilot auto 三種 tier 的適用面**：09-14 changelog 寫 "rolling out in Visual Studio Code, Copilot CLI, and GitHub Copilot app"。這三處後來都由 Fusion 取代 Auto，文章要寫明 tier 是在 Fusion 之前推出的。
10. **Copilot 2026-05-20 changelog 已讀全文**（products-a 只有 🔎 片段）：內容跟片段一致（multiplier 折扣 0.9、hover 查看、四個任務維度），沒有新差異。09-14 也已讀全文，一致。
11. **Copilot 是否選推理強度**：Fusion 文件明寫 "Reasoning effort and model choice are set per step"，2026-10-14 HydraFusion 也寫各階段指定 effort。products-a 沒抽這一點。auto（非 Fusion）文件沒提 effort。
12. **Grok Build Router**：三頁沒有變動；pricing 頁只多了 GPT-6.3 Astra 價格。products-a 沒寫出 Token Rate 金額，這次補上：**$0.25 / 百萬 tokens**，input、output、cached 都收。「Plus 沒有 Auto、Premium 以上的個人方案只有 Cost」也逐項對過，跟 products-a 一致。
13. **Claude Code model-config**：跟 12-11 的 `.md` 位元組完全相同，逐項對過沒有差異。另外確認文件裡的 "auto mode" 是權限模式分類器，不是內容式選模。
14. **Codex #34278**：仍是 open，updated 變成 2026-12-11（新的使用者 +1 留言），共 12 則留言。結論不變：Codex 沒有 Auto 選模。
15. **Introducing GPT-5**：路由訊號原句逐字一致，沒有差異。

仍讀不到的來源：無（🔴 為零）。只有片段（🔎）的是：2026-06-17、09-30、10-14 這三則 Copilot changelog、10-28 的 local models changelog，以及第三方的折扣延長說法；它們只當作補充，不是任務指定的必讀頁。
