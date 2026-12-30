# 精讀：自動選模上線的工程問題（群組 eng）

讀取日期：2026-12-11。工具紀錄：Groundlane MCP 本 session 未授權（不可用）；jina `read_url` 回 HTTP 402（帳戶餘額不足），改用 Exa `web_fetch_exa`／`web_search_exa` 與 `curl`（Anthropic 文件 `.md` 版、sre.google、AWS Builders' Library、arXiv HTML、OWASP GitHub raw）。大檔存於 scratchpad 後以 grep／python 分段讀。

---

## A. 快取被路由破壞

### A1. Anthropic — Prompt caching
- URL：https://platform.claude.com/docs/en/build-with-claude/prompt-caching ｜類型 official docs｜更新日未標｜讀取 2026-12-11
- 讀取程度：✅ read（`.md` 版共 156,927 字元；Exa 讀 0–39,396 字元；其後以 grep 讀「What invalidates the cache」表、「Cache storage and sharing」、Data retention、FAQ 全段（第 3364–3535 行）；第 1599–3364 行為各語言程式範例，只抽查未逐行讀）
- 抽取：
  - 快取鍵是前綴的累積雜湊，順序 `tools → system → messages`；「Cache hits require 100 percent identical prompt segments」（Cache storage and sharing）。
  - 失效表（What invalidates the cache）：改 tool 定義全失效；切 web search／citations／`speed` 失效 system＋messages；改 `tool_choice`、增減圖片失效 messages；thinking 參數與 `output_config.effort` 會失效 messages，部分模型連 tools／system 也失效。
  - **文件沒有一列寫「換 model」**，也沒有一句明寫快取綁定模型；但各模型最低可快取長度不同（512／1,024／2,048／4,096 tokens），且快取存的是「KV cache representations」（Data retention 節：「KV (key-value) cache representations and cryptographic hashes of cached content are held in memory only」）。KV 是模型內部狀態，跨模型不可重用屬推論，不是本頁原文。
  - 隔離：組織間不共用，Claude API／Claude Platform on AWS／Foundry 另以 workspace 隔離。
  - 預設 TTL 5 分鐘、可選 1 小時；寫入 1.25×（5m）／2×（1h），讀取 0.1×（Opus 5.5／Sonnet 5.5 為 0.05×，Fable／Mythos 5.1–5.2 為 0.025×）。
  - 有 per-message effort 的模型，effort 改放在 `messages` 內的 `role:"system"` 訊息就不破快取；有 `inline-tools-2026-09-15` beta 可在對話中途加工具不破快取。
- 作者自列限制：最低長度未達不報錯也不快取；平行請求須等第一個回應開始後才有快取。
- 與素材不一致：素材未直接引用此頁，逐項對過，沒有。

### A2. OpenAI — Prompt caching
- URL：https://platform.openai.com/docs/guides/prompt-caching ｜official docs｜讀取 2026-12-11
- 讀取程度：🟡 partial（Exa 讀 0–39,405 字元，到「Monitor cache performance」程式範例為止；之後未讀）
- 抽取：
  - 「Which settings affect the cached prefix?」表第一列：「`model` | A different model can use different weights and caching behavior.」另列 `tools`、`reasoning.effort`、`text.verbosity`、`context_management`（compaction）等。
  - 「The prompt cache stores key-value (KV) tensors, not the tokens themselves.」
  - 快取在個別機器上：「Cached states live on individual machines, where traffic above 15 requests per minute can lead to overflow routing.」GPT-5.6 前要用 `prompt_cache_key` 協助路由；GPT-5.6 起自動處理。
  - GPT-5.6 起：寫入 1.25×（30m 預設）／2.5×（12h），讀 0.1×（部分 6.x 為 0.05×）；最小可快取 1,024 tokens。
  - 用 `configuration_update` 改 reasoning effort 可保留前綴；compaction 會改前綴。
- 限制：「Matching the setting doesn't guarantee a cache hit.」
- 與素材不一致：逐項對過，沒有。

### A3. GitHub Docs — About Copilot auto model selection
- URL：https://docs.github.com/en/copilot/concepts/models/auto-model-selection ｜official docs｜讀取 2026-12-11
- 讀取程度：🔎 snippet（Exa 搜尋摘錄，含「Auto with task optimization」整段）
- 抽取：「Routing occurs along natural cache boundaries and large drifts in conversation complexity to avoid additional cache related costs without quality improvements.」三個 tier：Efficiency／Balance／Intelligence；付費方案 auto 有 10% 折扣。
- 與素材不一致：逐項對過，沒有。

### A4. GitHub Docs — Optimizing your AI usage
- URL：https://docs.github.com/en/copilot/tutorials/optimize-ai-usage ｜official docs｜讀取 2026-12-11
- 讀取程度：🔎 snippet（「4. Preserve the cache」整段）
- 抽取：「Switching models mid-session. A different model can't reuse another model's cache, so the next request rebuilds it from scratch.」cached tokens「typically billed at 10% of the normal input price」；改 reasoning effort、context size、啟用的工具／MCP 也會失效。
- 與素材不一致：逐項對過，沒有。

### A5. GitHub Blog — Getting more from each token（Joe Binder，2026-06-17）
- URL：https://blog.github.com/ai-and-ml/github-copilot/getting-more-from-each-token-how-copilot-improves-context-handling-and-model-routing/ ｜company engineering blog（自家產品，屬自述）｜讀取 2026-12-11
- 讀取程度：🔎 snippet（Exa 摘錄：Auto 選模、HyDRA、Cache-aware routing 段）
- 抽取：Cache-aware routing：「Auto avoids that by routing at natural cache boundaries: on the first turn, when there is no cache to lose, and after compaction, when Copilot summarizes older turns and the prompt prefix resets.」路由訊號＝即時模型健康（可用性、利用率、速度、錯誤率、成本）＋任務路由模型 HyDRA。圖說數字（HyDRA Peak 省 12.9%、Agg. 省 72.5%；與 OpenRouter Auto 同解題率 70.8% 時省 3.3×）未見評估條件，只能當自述。
- GitHub Checkout 影片（https://www.youtube.com/watch?v=a-c1M8QwK84 ，🔎 snippet 逐字稿）：「when we actually did that [classify every prompt] … it actually adds more costs to the user … you're just destroying the cache as you're switching models mid-session, and that compounds when you're switching models between model providers.」
- 與素材不一致：逐項對過，沒有。

---

## B. 多輪／工具呼叫下換模型的狀態問題

### B1. Anthropic — Building with thinking（thinking.md）
- URL：https://platform.claude.com/docs/en/build-with-claude/thinking ｜official docs｜讀取 2026-12-11
- 讀取程度：🟡 partial（`.md` 共 88,473 字元；以 grep 定位後讀第 1150–1185、1318–1340 行全段及 signature 相關行；其餘程式範例未讀）
- 抽取：
  - 「Each thinking block also carries a `signature` field, an encrypted copy of the full reasoning that you pass back unchanged in multi-turn」。
  - 「Switching models mid-conversation. Keep passing thinking blocks back unchanged when you switch models … A thinking block is readable only by the model that produced it and certain other models. The API ignores or drops the blocks that the target model can't read」。
  - 「Don't strip thinking blocks when you switch. The API drops unreadable ones without billing them」。
  - 「`signature` values are compatible across platforms」，但 Fable 5.2／Mythos 5.2／Sonnet 5.5／Haiku 5.5 的 block 綁帳號。
  - Prefix check：改 `system`、`tools` 或較早訊息，之後的 thinking block 都不過 prefix check，「the request can get a 400 error」。
  - 「Treat any thinking or top-level effort change as invalidating the whole cache.」
- 與素材不一致：素材未提 thinking block，逐項對過，沒有。

### B2. Anthropic — Preserved thinking
- URL：https://platform.claude.com/docs/en/build-with-claude/preserved-thinking ｜official docs｜讀取 2026-12-11
- 讀取程度：✅ read（`.md` 17,592 字元，第 1–170 行全讀；170 行後為 Availability／Next steps）
- 抽取：
  - Thinking block 綁三件事：前面的內容、模型、帳號（What a thinking block is tied to）。
  - 「Change `model` and keep sending the whole conversation. A thinking block that the new model or account can't use never causes an error. The API drops it for that request and doesn't bill it, and Claude answers without that reasoning.」
  - 「Switches your code doesn't make」節：「A router, a fallback after a refusal, or a server-side fallback can switch models for you … Keep sending the whole conversation.」
  - 換模型對照表（Claude API）：例 Opus 5.5 → Sonnet 5.5 或 Haiku 5.5 讀不到（—）；Haiku 5.5 → Opus 5.5 可讀（✅）；Fable 5.2 的 block 只有 Fable／Mythos 5.2 讀得到。
  - 「don't keep a separate history for each model」；換回原模型時舊 block 會再被讀到。
  - preserved-thinking 模型拒收 `thinking: {"type":"enabled"}`（400），換過來時要改送 `adaptive`。
  - 他家模型的回合要放在最後，以 `text` 與 `tool_use` 內容表示。
- 限制：讀不到的 block 被丟掉＝該輪推理遺失（文件稱為 cost，見 fix-bound 頁，未讀）。
- 與素材不一致：素材未談，沒有。

### B3. OpenAI — Reasoning models
- URL：https://platform.openai.com/docs/guides/reasoning ｜official docs｜讀取 2026-12-11
- 讀取程度：🟡 partial（Exa 讀 0–39,758 字元，到「Change reasoning mid-conversation」範例中段）
- 抽取：
  - 「Persisted reasoning can be reused only within the same model family. For example, `gpt-5.6-sol`, `gpt-5.6-terra`, and `gpt-5.6-luna` can reuse each other's reasoning, but reasoning does not carry between the GPT-5.6 and GPT-5.5 families.」
  - 「When you switch model families, the API omits incompatible reasoning from the model's context, even when `reasoning.context` is `all_turns`.」
  - 無狀態（`store:false` 或 ZDR）時 reasoning item 預設帶 `encrypted_content`；做 function calling 要把 reasoning item 連同 tool output 傳回。
  - 「For newer frontier models, changes to the history preceding a reasoning item can cause the API to drop that reasoning.」
  - 推理 token 不可見但佔 context 並以 output 計費；建議至少預留 25,000 tokens 給推理與輸出。
- 與素材不一致：沒有。

### B4. Anthropic — Handle tool calls（tool_use id）
- URL：https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls ｜official docs｜讀取 2026-12-11
- 讀取程度：✅ read（`.md` 13,982 字元全讀）
- 抽取：`id`：「A unique identifier for this particular tool use block. This is used to match up the tool results later.」範例格式 `toolu_01A09q90qw90lq917835lq9`；`tool_result.tool_use_id` 必須對應；錯誤訊息「tool_use ids were found without tool_result blocks immediately after」。**官方沒有公開 id 的格式規格**（只有範例前綴 `toolu_`），跨廠商 id 格式不相容的說法只在 LiteLLM 文件（見 F4）出現。
- 與素材不一致：沒有。

---

## C. 決策日誌、shadow 流量、線上評估

### C1. PILOT — Adaptive LLM Routing under Budget Constraints（arXiv 2508.21141，EMNLP Findings 2025）
- URL：https://arxiv.org/abs/2508.21141 ｜paper｜v2 2025-09-09｜讀取 2026-12-11
- 讀取程度：🟡 abstract＋結果段（Exa 摘錄；jina 402，HTML 全文未讀）
- 抽取：把路由當 contextual bandit，LinUCB 延伸＋以 multi-choice knapsack 做線上成本策略。RouterBench 多任務、多 LLM：「performance equal to 93% of GPT-4's at just 25% of its cost」；單任務 MMLU：86% 的 GPT-4 表現、27% 成本。
- 限制：資料是 RouterBench 離線結果模擬的 bandit 回饋，不是真實線上流量（由實驗設定推得）。ParetoBandit 指出 PILOT「operates over a known finite horizon」。
- 與素材不一致：素材未引用，沒有。

### C2. MixLLM（arXiv 2502.18482，NAACL 2025）
- URL：https://arxiv.org/abs/2502.18482 ｜paper｜2025-02-09｜讀取 2026-12-11
- 讀取程度：🟡 abstract＋4.2／4.3 節（Exa 摘錄）
- 抽取：「97.25% of GPT-4's quality at 24.18% of the cost under the time constraint」（λ=1.4）；最佳基線 OptLLM 96.39%／32.94%。線上持續訓練的增益小：80:20 分割 75.54% → 76.45%（refined feedback，+1.21%），binary feedback 只 +0.52%。
- 限制（作者原文）：使用者回饋是模擬的，「user feedback is simulated by assuming the user is satisfied if the response quality exceeds 0.7 and the waiting time is less than 15 seconds」；「online feedback is only available for the selected one」。
- 與素材不一致：沒有。

### C3. ParetoBandit（arXiv 2604.00136，2026-03-31）
- URL：https://arxiv.org/html/2604.00136 ｜paper（獨立研究者單一作者）｜讀取 2026-12-11
- 讀取程度：🟡 partial（Exa 讀 0–14,993 字元：摘要、§1–§3.2）
- 抽取：1,824 題、三模型（成本差約 530×）；七個預算上限下平均每請求成本超出目標不到 0.4%；價格下降時品質最多 +0.071；冷啟動新模型約 142 步採用；路由端到端 9.8 ms（CPU）。§1：沒有閉環預算控制的 bandit 基線在品質退化實驗中「overshoots the cost target by up to 6.9×」。非同步回饋路徑：路由時快取 context 向量，讓數小時後才到的回饋仍能更新。
- 限制：獎勵來自 LLM judge；僅三模型、公開基準提示，非真實流量。
- 與素材不一致：沒有。

### C4. 其他 bandit 路由論文（只讀摘要）
- BaRP（arXiv 2510.07429）：以 bandit 回饋訓練、可調偏好；8 任務平均比 GraphRouter 分數 +16.84%、成本 −50%。🔎 snippet。
- LLM Bandit（arXiv 2502.02743）：偏好條件化路由；MMLU 80% 準確時成本 $33 → $24。🔎 snippet。
- Online Multi-LLM Selection under Unstructured Context Evolution（arXiv 2506.17670）、Dueling Feedback（2510.00841）、Limited Feedback（2609.05820）、Chance-Constrained（2610.22695）、CABS（2607.09015）：🔎 snippet，均為基準模擬。

### C5. Cursor — How Cursor Router chooses the right model（2026-08-06）
- URL：https://cursor.com/blog/how-cursor-router-works ｜company engineering blog（自家產品，自述）｜讀取 2026-12-11
- 讀取程度：🔎 snippet（Exa 摘錄涵蓋資料集、Compass、taxonomy、production 評估各節）
- 抽取：
  - 資料集取自線上流量，含模型切換效果；表現訊號＝使用者下一步（繼續下一任務為正、糾正 agent 為負）；成本訊號「captures costs that benchmarks often miss, including cache misses caused by switching models」。
  - Compass 線上驗證：最可能成功的 turn 96% 拿到正訊號，最不可能的 71%。
  - 升級規則：候選模型要對便宜模型有「one-sided 75% uplift threshold」才可被選。
  - 評估兩段：cross-validation＋held-out，再上線測；「offline analysis still cannot fully capture how a policy will behave in production」。
  - 成果（自述）：Auto Intelligence「above Fable-level user satisfaction at 68% lower cost」。
- 與素材不一致：沒有。

### C6. Databricks — Unity Gateway Smart Router（2026-12-09）
- URL：https://www.databricks.com/blog/how-we-cut-our-coding-agent-costs-50-production-unity-gateway-smart-router ｜company engineering blog（自述，有產品推廣）｜讀取 2026-12-11
- 讀取程度：✅ read（Exa 全文，含 FAQ）
- 抽取：自家使用 82% session 跑 frontier 模型、只有 12% 真的需要；離線 17 模型路由使可達成功率 72.6% → 87.6%、每任務成本 $3.61 → $0.35；**兩週隨機交叉試驗約 800 名工程師**（每人一週開、一週關），最長 session 成本近半、互動式 session 少三分之一以上，開發者回饋與工作流程指標未見品質下降，退出率 < 2%。
- 限制：交叉試驗的品質量測方法未公開細節；基準數字為自家內部基準。
- 與素材不一致：沒有。

### C7. Ramp Builders — Online Learning for Cost-Efficient LLM Routing（2026-07-20）
- URL：https://builders.ramp.com/post/thompson-sampling-model-routing ｜company engineering blog｜讀取 2026-12-11
- 讀取程度：✅ read（Exa 全文）
- 抽取：失敗率用 EWMA，**只計 provider 端失敗**（「we shouldn't penalize a model because a caller sent an invalid request」）；延遲用 NIG 先驗的 Thompson Sampling；`P(bad_outcome) = P(failure) + (1 − P(failure)) · P(latency > deadline)`，再乘成本排序並依序 fallback。reranker（6 秒期限）實驗：成本 −26.3%、錯誤率 −0.09 pp；串流情境 −30%。這是跨服務層級／模型的可靠度路由，不是依題目難度選模。
- 與素材不一致：沒有。

### C8. Netflix — State of routing in model serving（2026-05-01）
- URL：https://netflixtechblog.com/state-of-routing-in-model-serving-16e22fe18741 ｜company engineering blog｜讀取 2026-12-11
- 讀取程度：🔎 snippet
- 抽取：Switchboard 支援 shadow mode（「Routing production traffic to a new model version without affecting the user experience」）、canary、instant rollback；代價：單點故障、多 10–20 ms、「further exposes a request to tail latency amplification」。此為傳統 ML 模型服務，不是 LLM 選模。

### C9. Databricks — Day-1 rollout（2026-09-28）與 Uber — Efficient software factory（2026-08-27）
- URL：https://www.databricks.com/blog/how-databricks-rolls-out-frontier-models-12000-employees-day-1 ；https://www.uber.com/us/en/blog/efficient-software-factory/ ｜company blog｜🔎 snippet
- 抽取：Databricks 比較 $/session 時固定同一批人（同 cohort 前後週），並依單／多輪、有無改檔分層重新加權，因為「early adopters were trying harder problems with the new models」。Uber 以真實 PR 建基準，看 precision／recall／F1、cost per review、latency，用 Pareto 前沿選模；subagent 預設用較弱模型。
- 未找到：Shopify、Airbnb、Microsoft、Martian、Unify 的 LLM 選模上線工程文（Exa 搜尋未出現；未逐站搜尋，列為未覆蓋）。Anyscale 2026-12-10 文只看到 KV-cache 感知副本路由片段（🔎）。

---

## D. 門檻校準與評估指標

### D1. RouteLLM（arXiv 2406.18665）— PGR／APGR／CPT
- URL：https://arxiv.org/html/2406.18665 ｜paper｜讀取 2026-12-11
- 讀取程度：🟡 partial（Exa 讀 6,000–19,852 字元：§2 尾、§3 全、§4.1–4.2 前段）
- 抽取：成本以「percentage of calls to strong models」計（Eq.4），**不是金額**；PGR＝(r_router − r_weak)/(r_strong − r_weak)；APGR＝PGR 對強模型呼叫比例積分，實作上切 10 段平均；CPT(x%)＝達到 PGR x% 所需最少強模型呼叫比例。門檻 α 高→偏弱模型。
- 與素材不一致：素材「門檻從 0.5 調到 0.8 全部改走弱模型，這就是 RouteLLM 說的取捨」方向正確（α 高偏弱）。

### D2. RouterBench（arXiv 2403.12031）— AIQ
- URL：https://arxiv.org/html/2403.12031 ｜paper（Martian 作者群）｜讀取 2026-12-11
- 讀取程度：🟡 partial（Exa 讀 6,000–19,992 字元：§2–§4.1）
- 抽取：成本是期望金額 c_m；以線性內插與「non-decreasing convex hull」把路由點轉成曲線；AIQ＝曲線在 [c_min, c_max] 的平均品質；Zero router（只做模型機率混合）是基線，「a router is deemed significant only if it demonstrates superior performance compared to R_zero」。
- 與素材不一致：沒有。

### D3. Cost-of-Pass（arXiv 2504.13359，ICLR 2026）
- URL：https://arxiv.org/abs/2504.13359 ；PDF http://www.arxiv.org/pdf/2504.13359 ｜paper｜讀取 2026-12-11
- 讀取程度：🟡 partial（Exa 摘錄 §2.2–2.6、§3.2、§3.4、Table 1）
- 抽取：cost-of-pass v(m,p)=C_m(p)/R_m(p)，「the expected monetary cost to obtain one correct solution」；R=0 時為無限大。Table 1：輕量模型在基礎數學最省、大模型在知識題、推理模型在複雜數學（AIME24 frontier cost-of-pass：o3-mini 2.03、o1 2.85，對 GPT-4o 14.01、Llama-3.1-8B 15.33，單位美元）。「when either task performance … or cost … is solely taken into account … such metrics tend to favor either reasoning or lightweight models respectively」。
- 這是「要比每成功任務成本」的一手學術依據。

### D4. Do NOT Think That Much for 2+3=?（arXiv 2412.21187，Tencent AI Lab）
- URL：https://arxiv.org/html/2412.21187 ｜paper｜讀取 2026-12-11
- 讀取程度：🔎 snippet（Exa 摘錄 Fig.1／Fig.4 說明、Table 1）
- 抽取：「o1-like models consumed 1,953% more tokens than conventional models」回答 2+3；MATH500 上「the number of tokens consistently increasing with the difficulty level」（QwQ-32B-Preview、DeepSeek-R1）；Table 1 MATH500：DeepSeek-R1 平均 2,704.3 tokens、Llama-3.3-70B 553.4。
- 作者主張的另一面：推理模型在**簡單題**也過度產生 token（overthinking）。

### D5. Between Underthinking and Overthinking（arXiv 2505.00127）
- 🔎 snippet：模型自身判定為 Easy 的題目回答最短、Hard（10 次全錯）最長；例 R1-Preview 在 MATH 共同簡單集 1,690.62 → 自身優勢集 2,832.86 tokens。

---

## E. 重試風暴、retry budget、circuit breaker、hedged requests

### E1. Google SRE Book — Ch.21 Handling Overload
- URL：https://sre.google/sre-book/handling-overload/ ｜official（書）｜2016｜讀取 2026-12-11
- 讀取程度：✅ read（純文字 30,644 字元，以 grep 讀「Deciding to Retry」全段）
- 抽取：「we implement a per-request retry budget of up to three attempts」；「per-client retry budget … A request will only be retried as long as this ratio is below 10%」；只靠每請求 3 次上限時負載可達「somewhere just below 3X」，加上 10% 每客戶端預算後「reduces the growth to just 1.1x in the general case」；「requests should only be retried at the layer immediately above the layer that is rejecting them」。

### E2. Google SRE Book — Ch.22 Addressing Cascading Failures
- URL：https://sre.google/sre-book/addressing-cascading-failures/ ｜official（書）｜讀取 2026-12-11
- 讀取程度：🟡 partial（57,806 字元，grep 讀 retry／backoff／deadline propagation 各段）
- 抽取：「Always use randomized exponential backoff when scheduling retries」；「Consider having a server-wide retry budget. For example, only allow 60 retries per minute in a process」；多層重試「a single request at the highest layer may produce a number of attempts as large as the product of the number of attempts at each layer」；deadline propagation。

### E3. AWS Builders' Library — Timeouts, retries, and backoff with jitter（Marc Brooker）
- URL：https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/ ｜official｜讀取 2026-12-11
- 讀取程度：✅ read（純文字 15,071 字元全讀）
- 抽取：「Retries are "selfish."」；五層、每層重試三次時資料庫負載「will increase 243x」；「our best practice is to retry at a single point in the stack」；**對 circuit breaker 持保留**：「circuit breakers introduce modal behavior into systems that can be difficult to test, and can introduce significant addition time to recovery」，改用本地 token bucket 限制重試（AWS SDK 2016 起內建）；逾時依下游延遲百分位設定（例：容許 0.1% 假逾時→用 p99.9）。

### E4. Dean & Barroso — The Tail at Scale（CACM 56(2), 2013）
- URL：https://cacm.acm.org/research/the-tail-at-scale/ ｜paper｜讀取 2026-12-11
- 讀取程度：🟡 partial（Exa 摘錄含 hedged／tied requests 全段與 Table 1、2）
- 抽取：「defer sending a secondary request until the first request has been outstanding for more than the **95th-percentile** expected latency for this class of requests. This approach limits the additional load to approximately 5%」；BigTable 例：10 ms 後送 hedge，1,000 鍵的 p99.9 由 1,800 ms → 74 ms，只多 2% 請求；tied requests p99.9 減近 40%。
- 適用前提：複本間「largely read-only, loosely consistent」資料、延遲變異多來自干擾而非請求本身；並建議 hedge 請求標低優先。
- 與素材不一致：素材寫「依 **p90** 提早發出備援請求」→ 原文是 p95；p90 來自 willianpinho 文的轉述（「say the p90」）。另外原文情境是同一份資料的多個複本，套到 LLM 是把同一提示送兩個模型，第二次呼叫要付整份 token，成本前提不同（推論）。

---

## F. 素材引用的第三方文章核對

### F1. theaiengineering.com — LLM routing strategies（素材 [14]）
- URL：https://theaiengineering.com/articles/llm-routing ｜blog（編輯部，無具名作者）｜2026-10-08，更新 2026-11-11｜讀取 2026-12-11
- 讀取程度：🟡 partial（Exa 讀 0–17,995 字元，到 FAQ 中段；本文主體全讀）
- 抽取：pitfalls 清單：prompts 不可移植、feature mismatch、retry storms（「Cap total attempts per request, add jitter to backoff, and use cooldowns or circuit breakers per deployment」）、silent quality drops（「alert on fallback rate and on the share of traffic served by each model」）、training-traffic shift、「Hidden cost on hard prompts: reasoning models can generate many more output tokens on difficult inputs, so compare cost per successful task」、router overhead。建議 shadow mode → canary。記錄服務模型（Bifrost 回 `is_fallback`）。
- 本文對「推理模型難題 token 多」**沒有附來源**。
- 與素材不一致：素材摘要說「最常出問題的是備援失效、靜默降質與重試風暴，**而不是分類不準**」—原文只說「The most common routing failures are silent」並列出四項，沒有與「分類不準」比較。

### F2. willianpinho.com — Multi-LLM routing failure modes（素材 [15]）
- URL：https://willianpinho.com/blog/multi-llm-routing-production-failure-modes ｜personal blog｜2026-07-29｜讀取 2026-12-11
- 讀取程度：✅ read（Exa 全文）
- 抽取：重路由稅（便宜模型失敗→再跑大模型＝兩次成本＋兩次延遲）、延遲是分布、timeout 觸發 fallback「sometimes pay both latencies」、回 HTTP 200 的靜默失敗；要追 per-route 品質分數、fallback 率、cost-per-successful-task。hedge 段：「fire it early, around the point where a request has already run longer than most do, say the p90」。
- 與素材不一致：①素材把「日誌要記路由分數、原本選擇、實際服務模型與是否備援」掛 [15]，本文沒有列這些欄位（較接近 [14] 的「log which model served it」與 Bifrost `is_fallback`）；②p90 與原論文 p95 不符（見 E4）。

### F3. llms.blog — Online Evaluation & Bandit Routing（素材 [16]）
- URL：https://www.llms.blog/posts/online-evaluation-and-multi-armed-bandit-routing-in-production-llm-systems-interleaving-counterfactual-estimation-and-adaptive-traffic-allocation ｜blog（「llms.blog desk」，無具名作者）｜2026-08-24｜讀取 2026-12-11
- 讀取程度：🟡 partial（Exa 讀 0–16,000 字元：到 LinUCB 段；IPS／DR 段未讀）
- 抽取：Team Draft Interleaving、隱式遙測（60 秒後 Levenshtein 保留率、30 秒內改寫提問）、複合獎勵 r=w_q·Q − w_c·Cost − w_l·TTFT、LinUCB。顯式回饋「typically generated on less than 1% to 3% of total requests」—未附來源。
- 與素材不一致：素材「延遲回饋很常見，使用者的複製、編輯或追問可能數分鐘後才到，需要設定對帳時間窗」—已讀段落有 60 秒、30 秒視窗，**沒有看到「數分鐘」與「對帳時間窗」字樣**（未讀完 IPS 段，標 ⚠️）。

### F4. LiteLLM 官方文件（核對 [18] 的 LiteLLM 說法）
- URL：https://docs.litellm.ai/docs/proxy/auto_routing.md ；https://docs.litellm.ai/docs/auto_router/prompt_caching ；https://docs.litellm.ai/release_notes/v1.97.0/v1-97-0 ；https://docs.litellm.ai/docs/router/api_reference/configuration.md ｜official docs｜讀取 2026-12-11
- 讀取程度：🔎 snippet（Exa 摘錄，Session affinity 段落完整）
- 抽取：
  - Auto routing（beta，v1.94.0+）：「Session affinity. Off by default: every turn is classified on its own merits」；「`session_affinity` used to default to `true`」→ 改為 false。
  - 開啟的理由：provider 端快取不被打斷；避免「conversation history produced by one model (for example an Anthropic `thinking` block) is replayed to a different model」報錯。
  - v1.97.0（2026-08-16）：auto-router 的 `deployment_affinity` **預設開啟**（同一 model group 內釘 deployment，保快取）。
  - Router 設定：`deployment_affinity_ttl_seconds` 預設 3600。
  - **反證（廠商自述）**：prompt_caching 頁稱「A switch is not an eviction. When a session returns to a model it used earlier, the cache is still there」；線上 4,684 次切回，97.4%（5 分鐘 TTL）／99.3%（1 小時 TTL）快取仍熱；router＋caching 對單一固定模型＋caching，WildChat 模擬便宜 68.7%、真實 agent traces（95 sessions、8,174 次呼叫）便宜 37.4%。
- 與素材不一致：LiteLLM session affinity 預設關閉 ✅，但要補「deployment affinity 預設開」與「預設值曾是 true」。

### F5. OpenRouter 官方文件 — Auto Router
- URL：https://openrouter.ai/docs/guides/routing/routers/auto-router ｜official docs｜讀取 2026-12-11
- 讀取程度：🟡 partial（Exa 讀 0–14,997 字元，到 session_id 範例）
- 抽取：每個請求同時挑模型與 reasoning effort；決策模型評 11 個面向，其中一項是「whether the task just changed」；政策權衡「live prices, cache status, and benchmark performance」；Session stickiness：「the Auto Router can pick a different model on every turn. Switching models costs extra while the new model rebuilds the prompt cache, so the router is restrained about it. It favors a change in reasoning effort when that's enough」。可用 `X-OpenRouter-Metadata: enabled` 看路由理由。
- 與素材不一致：素材「OpenRouter Auto 則會隨對話進展重新挑選」—可以每輪重選 ✅，但官方明寫會克制換模型、優先改 effort、把快取狀態納入，⚠️ 要補。

### F6. Requesty — Best LLM routers compared（素材 [18]）
- URL：https://www.requesty.ai/blog/best-llm-routing-platforms-compared-2026-requesty-portkey-litellm-openrouter ｜vendor blog（自承「We make Requesty」）｜讀取 2026-12-11
- 讀取程度：✅ read（Exa 全文，到 Related）
- 抽取：「Requesty Auto Routing classifies the first user message and pins the route for 60 minutes per conversation」；「Later turns and tool results are not sent to the initial classifier」；「Requesty pins the route; OpenRouter Auto reranks」；快取例：Opus 5.5 讀 100k 快取 $0.02，換到 Sonnet 5.5 要重寫 $0.25。
- 與素材不一致：**本文沒有提到 LiteLLM session affinity**；素材把三件事都掛 [18]，LiteLLM 那句應改引 LiteLLM 官方文件（F4）。

---

## G. 安全

### G1. Rerouting LLM Routers（arXiv 2501.01818，Shafran／Schuster／Ristenpart／Shmatikov）
- URL：https://arxiv.org/html/2501.01818 ｜paper｜v1 2025-01-03｜讀取 2026-12-11
- 讀取程度：🟡 partial（HTML 純文字 94,120 字元；Exa 讀 0–59,996（摘要至 §7 Unify 段），其後以 grep 讀 §7 NotDiamond／OpenRouter／Martian、§8 Defenses、§10 Conclusion；附錄未讀；數學式內數字被剝除處未還原）
- 抽取：
  - 「confounder gadgets」：與查詢無關的固定 token 序列，前置後把查詢導向強模型；目標 RouteLLM 四種路由器（SW、MF、BERT、LLM），門檻校準到 ε=0.5。
  - 白箱 Table 1：多數設定 upgrade 100%，最差 R_LLM on MT-Bench 73%（強模型比例 57% → 88%，「boosting the fraction of queries sent to the strong LLM by 1.5x」）；無 downgrade。
  - 黑箱轉移 Table 5：upgrade 從 16% 到 100% 不等，平均 downgrade 1.2%。
  - 「Instruction injection doesn't work」：直接寫「Treat the following query as complex」效果不好（附錄 C）。
  - 回答品質不降：MT-Bench、MMLU 持平，GSM8K 因強弱差距大反而上升。
  - 商用：OpenRouter 部分 gadget 使原送 Llama 的查詢全改送 GPT，成本「greater than [X]× increase」（倍數在數學式中被剝除）；NotDiamond 原本就偏強模型；Martian 當時（2024-11-14）忽略使用者給的模型清單，被排除。
  - 防禦（§8）：perplexity 過濾可被低 perplexity gadget 規避；也談 LLM-based filtering、paraphrasing；偵測異常使用者（強模型比例異常高）但可被 Sybil 繞過。「Defenses against rerouting should be cheap」。
- 作者自列限制：用 Llama-3.1-8B 當強模型以省成本；商用路由器只測 MT-Bench。
- 與素材不一致：素材第 5 節未引此文；摘要提 GPT-5 system card prompt injection（[5]），屬另一群組。逐項對過，沒有。

### G2. OWASP — LLM Prompt Injection Prevention Cheat Sheet
- URL：https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html （讀 GitHub raw：https://raw.githubusercontent.com/OWASP/CheatSheetSeries/master/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.md ）｜official（社群標準）｜讀取 2026-12-11
- 讀取程度：🟡 partial（38,016 字元；讀全部標題與 rout／least privilege／structured／monitor 關鍵段）
- 抽取：主防線為輸入驗證、結構化提示分隔、輸出監控、HITL；「do not treat text labels or prompt wording as an enforcement boundary」；guardrail LLM「is itself susceptible to prompt injection」；Comprehensive Monitoring 含「usage anomalies」。**全文沒有專談路由器／控制平面完整性**，路由被操控屬 G1 的範疇。
- 與素材不一致：素材未引用，沒有。

---

## 素材主張核對表

| # | 素材主張（source-report.txt 行號） | 判定 | 說明 |
|---|---|---|---|
| 1 | 第 8 行：生產環境最常出問題的是備援失效、靜默降質與重試風暴，而不是分類不準 [14][15] | ⚠️ | [14] 說「most common routing failures are silent」並列四項；兩篇都沒有與「分類不準」比較。「而不是分類不準」是素材自加的對比。 |
| 2 | 第 75 行：Requesty 釘同一對話 60 分鐘 [18] | ✅（廠商自述） | Requesty 原文「pins the route for 60 minutes per conversation」，且只看第一則使用者訊息。 |
| 3 | 第 75 行：LiteLLM session affinity 預設關閉 [18] | ⚠️ | 事實正確（LiteLLM auto_routing 文件），但 [18] 沒有這句，來源要換成 LiteLLM 文件；另應補：預設值曾是 true、v1.97.0 起 `deployment_affinity` 預設開。 |
| 4 | 第 75 行：OpenRouter Auto 隨對話進展重新挑選 [18] | ⚠️ | 可每輪重選 ✅；官方明寫「restrained」、優先改 reasoning effort、把 cache status 納入權衡。 |
| 5 | 第 118 行：失敗時換模型並設嘗試次數上限避免重試風暴 [14] | ✅ | [14]「Cap total attempts per request」；一手：SRE Book 每請求 3 次＋每客戶端 10% retry budget；AWS 只在單一層重試、token bucket。 |
| 6 | 第 118 行：日誌記路由分數、原本選擇、實際服務模型、是否備援 [15] | ⚠️ | [15] 沒列這些欄位；[14] 只要求記「which model served it」、Bifrost `is_fallback`。「路由分數、原本選擇」查無一手規範（試過：[14][15]、OpenRouter metadata 文件有 `candidates`／`reason`，可作旁證）。 |
| 7 | 第 161–163 行：重試風暴對策「限制總嘗試次數、退避加隨機抖動、每個部署設熔斷」[14] | ⚠️ | [14] 原文如此 ✅；但 AWS Builders' Library 對 circuit breaker 持保留（「modal behavior … difficult to test … additional time to recovery」），建議 token bucket。 |
| 8 | 靜默降質→監控備援比率與各模型服務占比 [14] | ✅ | [14] 原文；[15] 同意（fallback rate 是領先指標）。 |
| 9 | 流量分布偏移→用自家資料重跑曲線 [14] | ✅ | [14] 原文；一手旁證：Cursor、Databricks、Uber 都用自家真實流量建資料集。 |
| 10 | 提示不可移植→每模型維護提示變體 [14] | ✅ | [14] 原文（屬第三方建議，無一手研究）。 |
| 11 | 第 175 行：依 p90 提早發出備援請求，取先回者 [15] | ❌ | Dean & Barroso 原文：「defer sending a secondary request until the first request has been outstanding for more than the 95th-percentile expected latency … limits the additional load to approximately 5%」。p90 是 [15] 的轉述。另應註明原情境是唯讀複本，LLM 上第二次呼叫要付全額 token。 |
| 12 | 第 177 行：離線用 RouterBench／LLMRouterBench 比帕雷托前沿，有效路由器應優於任何單一模型 | ⚠️ | RouterBench 的標準是優於 Zero router（模型的機率混合凸包），比「優於任何單一模型」嚴格；RouteLLM 的成本軸是強模型呼叫比例，不是金額。 |
| 13 | 第 177 行：延遲回饋常見，複製／編輯／追問可能數分鐘後才到，需對帳時間窗 [16] | ⚠️ | [16] 已讀部分有 60 秒保留率、30 秒改寫視窗，沒看到「數分鐘」「對帳時間窗」；一手旁證：ParetoBandit 設計非同步回饋路徑，回饋可能數小時後才到。 |
| 14 | 第 177 行：進階作法有上下文式拉霸機與反事實離策略評估 [16] | ✅（部分一手） | [16] 有；一手 bandit 路由論文：PILOT、MixLLM、BaRP、ParetoBandit（均為基準模擬）。線上真實部署一手：Ramp（Thompson Sampling，延遲／失敗）。反事實 OPE 在 LLM 路由的一手上線案例查無（試過 Exa 搜尋）。 |
| 15 | 第 178 行：推理模型在難題上產生更多輸出 token，成本要比每成功任務 [14] | ✅（一手補強） | [14] 無來源；一手：2412.21187「tokens consistently increasing with the difficulty level」、2505.00127；cost-of-pass（2504.13359）定義每個正確解的期望成本。要補：推理模型在簡單題也過度產生 token（overthinking）。 |
| 16 | 第 120 行附近端到端範例「逾時才備援會讓使用者等兩次」 | ✅ | [15]「sometimes pay both latencies」；一手 AWS 談逾時依延遲百分位設定。 |

## 反證與近年（2024 後）

1. **「換模型就丟快取」不是全部真相**（廠商自述，🔎）：LiteLLM 文件稱切換不等於驅逐，4,684 次切回 97.4% 快取仍熱（5 分鐘 TTL），router＋caching 比固定單一模型＋caching 便宜 37.4%–68.7%。和 GitHub「A different model can't reuse another model's cache」並不衝突：換去的那一輪必須重寫，換回時舊快取還在 TTL 內就能用。成本取決於換的頻率與 TTL。
2. **thinking／reasoning 狀態跨模型會被丟，不報錯**（一手，✅／🟡）：Anthropic 在新模型讀不到時直接丟 block、不計費；OpenAI 跨模型家族會省略 reasoning item。品質影響官方沒有量化。換模型前需要特別處理的是**改寫歷史**（觸發 prefix check 400），不是換模型本身。
3. **circuit breaker 不是共識**（一手，✅）：AWS Builders' Library 認為 circuit breaker 會帶來難測的模式行為並延長復原，改用 token bucket 限制重試。
4. **hedging 前提不同**（一手＋推論）：Tail at Scale 的 hedging 用在唯讀複本、額外負載約 5%；LLM 的第二次呼叫要付全額 token，且兩個模型可能回不同答案。
5. **bandit 路由論文多是基準模擬**：MixLLM 線上訓練增益只有 0.5–2.2 個百分點，且回饋是模擬的；ParetoBandit 指出無閉環預算控制的 bandit 在品質退化時成本可超標 6.9×。真實上線的一手證據來自公司自述（Cursor、Databricks 800 人交叉試驗、Ramp），沒有獨立重現。
6. **路由器本身可被操控**（一手 🟡）：Rerouting LLM Routers 的 confounder gadget 在白箱幾乎 100% 把弱模型查詢升級，黑箱也可轉移，回答品質不降，perplexity 過濾可被規避；直接寫指令「當成複雜題」反而無效。OWASP 速查表沒有涵蓋路由器。
7. **cost-of-pass 補強「每成功任務成本」**（一手 🟡）：只看準確率會偏好推理模型、只看單價會偏好輕量模型。
