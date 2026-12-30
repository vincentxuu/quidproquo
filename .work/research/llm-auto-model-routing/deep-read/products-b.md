# products-b：雲端與路由廠商的自動選模（精讀）

讀取日期：2026-12-11。工具：Groundlane 本 session 未授權（不可用）；主要用 Exa `web_fetch_exa`／`web_search_exa`、`gh api`、`curl`；jina `read_url` 回 HTTP 402（額度不足）改用 Exa offset 分段。

---

## 1. Understanding intelligent prompt routing in Amazon Bedrock
- URL：https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html
- 類型：official docs；更新日期頁面未標；讀取 ✅ read
- 讀取紀錄：Exa 一次抓完全頁（約 9.5k 字元，含全部 7 節：Supported Regions and models → How to use），頁尾結束。
- 抽取：
  - 定義：「route requests between different foundational models within the same model family. It can dynamically predict the response quality of each model for each request」——只在**同一家族**內路由，靠「預測回應品質」。
  - 支援模型表（目前頁面）：只有 Amazon Nova Lite／Nova Pro、Meta Llama 3.1 70B／3.1 8B／3.3 70B（〈Supported Regions and models〉表）。**現行表上沒有 Anthropic**，但 CLI 範例的 placeholder 寫 `anthropic.claude-sonnet-4-5-20250929-v1:0`（自相矛盾，見不一致）。
  - 限制（〈Considerations and limitations〉）：「only optimized for English prompts」、「can't adjust routing decisions or responses based on application-specific performance data」、「might not always provide the most optimal routing for unique or specialized use cases. How effective the routing is depends on the initial training data.」
  - fallback model 意義（〈Fallback models〉）：「This model serves as a reliable baseline… The fallback model acts as an anchor, and the routing criteria determines when to switch to the other model based on the response quality difference.」→ 是決策基準，不是故障轉移。
  - response quality difference 例：「if you set a response quality difference of 10% and choose Amazon Nova Lite as the fallback model, the router switches to … Nova Pro, only if its predicted response quality is more than 10% better than Amazon Nova Lite's.」
  - console 步驟：「You must choose exactly two models within the same family.」
  - API：`create-prompt-router --routing-criteria '{"responseQualityDifference": 0.5}'`；回應會帶實際使用的模型。
- 作者自列限制：同上三條。
- 不一致：支援表只剩 Nova＋Llama，但 GA 部落格（2025-04）列 Anthropic Claude 家族，且本頁 CLI 範例仍用 Claude Sonnet 4.5 ID。素材若說「支援 Anthropic」需標明「GA 時支援，現行文件表未列」。

## 2. Use Amazon Bedrock Intelligent Prompt Routing for cost and latency benefits（AWS ML Blog，GA 公告）
- URL：https://aws.amazon.com/blogs/machine-learning/use-amazon-bedrock-intelligent-prompt-routing-for-cost-and-latency-benefits/
- 類型：official blog（廠商自述）；2025-04-22；讀取 🟡 partial
- 讀取紀錄：僅 Exa 搜尋 highlights（涵蓋 Highlights and improvements、表格、How to read this table、response quality difference、Benchmark results、Caveats），未單獨全文抓取，可能缺圖說與 Get started 段。
- 抽取：
  - GA 可選模型：「Anthropic's Claude family: Haiku, Sonnet3.5 v1, Haiku 3.5, Sonnet 3.5 v2；Llama 3.1 8b, 70b, 3.2 11B, 90B and 3.3 70B；Nova Pro and Nova lite」。
  - 路由額外開銷：「reduced overhead … by over 20% to approximately 85 ms (P90)」。
  - 表（ARQGC＝0.5 隨機、1 oracle；成本節省＝相對全用家族最強模型、在「達到強模型表現」設定下）：Nova 0.75／35%／延遲 9.98%；Anthropic 0.86／56%／6.15%；Meta 0.78／16%／9.38%。「only meant for comparing against random routing within the family … not across families」。
  - 個案：Claude 3 Haiku vs 3.5 Sonnet v2 → 48%；3.5 Haiku vs 3.5 Sonnet v2 → 56%；RAG 資料集平均 63.6%（87% 送 3.5 Haiku）；某內部測試 60%。皆為 AWS 內部資料。
  - Caveats：「optimized for English prompts for typical chat assistant use cases」；「You can select only two models … (pairwise routing), with one of these two models being the fallback model. These two models have to be in the same AWS Region.」
- 作者自列限制：英文、只兩模型、不依應用資料調整、專門領域未必最佳。
- 不一致：preview 公告（2024-12）與產品頁寫「up to 30%」，GA 部落格表為 16%–56%（不同條件），兩者不可混用。

## 3. AWS preview 公告與產品頁（"up to 30%"）
- URL：https://aws.amazon.com/blogs/aws/reduce-costs-and-latency-with-amazon-bedrock-intelligent-prompt-routing-and-prompt-caching-preview/ ；https://aws.amazon.com/bedrock/intelligent-prompt-routing/ ；What's New https://aws.amazon.com/about-aws/whats-new/2025/04/amazon-bedrock-intelligent-prompt-routing-generally-available/
- 類型：official；2024-12-04／無日期／2025-04-22；讀取 🔎 snippet
- 抽取：「Intelligent Prompt Routing can reduce costs by up to 30 percent without compromising on accuracy.」（preview 部落格與產品頁）；What's New：GA 可「choosing any two models from a model family」。
- 不一致：「up to 30%」無對照條件；GA 部落格給更高且附條件的數字。

## 4. IPR: Intelligent Prompt Routing with User-Controlled Quality-Cost Trade-offs（arXiv 2509.06274）
- URL：https://arxiv.org/html/2509.06274v4
- 類型：paper（AWS 作者，即 Bedrock IPR 底層）；v4 2025-10；讀取 🟡 abstract＋部分結果段
- 抽取：品質估計器以 1.5M prompts、11 個 LLM 候選標註訓練；tolerance τ∈[0,1]；「Deployed on a major cloud platform, IPR achieves 43.9% cost reduction while maintaining quality parity with the strongest model in the Claude family」；Bounded-ARQGC 0.821（Claude）／0.685（Llama）／0.766（Nova），oracle 0.915／0.868／0.905；Qwen3-0.6B 版在 100% 品質門檻 48.7% 節省、59.9% 送 Haiku。
- 不一致：與 GA 部落格 56%（Anthropic）數字不同，條件／版本不同。

## 5. Amazon Bedrock AgentCore — Model routing and fallback
- URL：https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html
- 類型：official docs；讀取 ✅ read
- 讀取紀錄：Exa 一次抓完全頁（約 10k 字元，7 小節至 Observability and billing 結尾）。
- 抽取：
  - 這是**規則式**路由＋可用性故障轉移，不是依 prompt 自動選模：`matchModels` 條件＋`routeToTarget` `staticRoute`／`weightedRoute`。
  - `targetFallback`：「An ordered list of 1 to 2 alternative destinations」；`triggerOn.statusCodes`（1–10 個 4xx/5xx）、`errors`（`CONNECTION_ERROR`、`FIRST_BYTE_TIMEOUT`、`UNROUTABLE`）；「2xx and 3xx responses are never fallback-eligible」。
  - 「Once a streaming response has started, the gateway can no longer fall back」。
  - circuit breaker 預設 ENABLED，三狀態表含計費。
  - 計費（〈Observability and billing〉Important）：「Each outbound attempt the gateway makes counts as a gateway invocation and is billed at gateway rates. A request that falls back across multiple destinations therefore counts as one gateway invocation for each attempt … The model and inference cost of each attempt is billed separately by Amazon Bedrock or the model provider」。
  - 「The gateway adds no caller-facing indicator of which destination was used」（只在 routing logs）。
- 作者自列限制：串流開始後不能 fallback；目的地須互異。
- 不一致：素材「每次 fallback 嘗試可能產生額外計費」→ 官方是「確定」每次 attempt 計一次 gateway invocation，且模型推論費另計；open 狀態被跳過的 primary 不計費。

## 6. What is model router in Microsoft Foundry?
- URL：https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router
- 類型：official docs；更新 2026-11-20；讀取 ✅ read
- 讀取紀錄：Exa 一次抓完全頁（約 10.5k 字元，從 What is model router 到 Limitations 表與頁尾）。
- 抽取：
  - 「a routing model, trained by Microsoft on billions of interactions, that judges how demanding each request is」。
  - 「As of November 18, 2026, model router version `2025-11-18` routes across 45 models from OpenAI, Anthropic, Microsoft AI, xAI, DeepSeek, Meta, and Fireworks」；32 個 Global Standard 區域，23 個有 Data Zone Standard。
  - 模式表：Balanced（預設）「within a small quality range of the best model … (for example, 1–2%)」挑最省；Quality「ignores cost」；Cost「wider quality band (for example, 5–6%)」。
  - 狀態：「Version `2025-11-18` is generally available」；preview 版 `2025-08-07`、`2025-05-19` 2027-01-27 退役；Auto（`model: auto`）、per-request controls、session affinity、Messages API、用自有部署服務皆 preview。
  - 計費：「You pay a model router routing fee for each 1 million input tokens, plus the selected model's usage」；PTU 服務時只付 routing fee。
  - 故障：「If the selected model returns a retryable error, model router fails over to the next-best model automatically」。
  - 限制表：「effective context window is the smallest context window among the models in your pool」；「accepts text and image input, but it bases the routing decision on the text only. Audio input isn't supported」；Claude 需同資源部署；不支援的 optional 參數會被丟掉（可用 `routing_config.require_parameters`）；Azure Government 不提供。
  - 「Prompts aren't stored」。
- 不一致：若素材寫「model router 仍是 preview」→ 本體 GA，周邊功能 preview。

## 7. Use model router with AI Gateway（Microsoft Foundry how-to）
- URL：https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/model-router-ai-gateway
- 類型：official docs；比較表「current as of November 17, 2026」；讀取 ✅ read
- 讀取紀錄：總長 15,738 字元；Exa 0–14,997、14,997–15,738（頁尾）兩段讀完。
- 抽取：
  - 「AI Gateway is generally available. Its automatic model selection feature is in preview」；API version `2026-11-01`。
  - 模型路由器只「排名」，由 gateway 依 priority／weight 選後端：「Model router ranks the models, but it doesn't serve the request.」
  - `selectionOrder`：Model first vs Priorities first。
  - 計費：「There's no model router routing fee while automatic model selection is in preview」，AI Gateway 另計。
  - 限制：不支援的參數直接報錯（不調適）；`previous_response_id` 後續回合不重新排名；Claude 與 OpenAI 模型不能同一 alias。
- 不一致：逐項對過，沒有。

## 8. Not Diamond docs（What is Not Diamond／Key concepts／Training a custom router／/trainCustomRouter）
- URL：https://docs.notdiamond.ai/docs/what-is-not-diamond（✅ read，全頁短）；https://docs.notdiamond.ai/docs/key-concepts、https://docs.notdiamond.ai/docs/router-training-quickstart、https://docs.notdiamond.ai/reference/train_custom_router_v2_pzn_traincustomrouter_post、https://docs.notdiamond.ai/docs/what-is-model-routing（🟡 partial：Exa highlights）
- 類型：official docs
- 抽取：
  - **棄用通知**：「we're retiring the legacy APIs in these docs on Wednesday, December 16, 2026 … when the legacy APIs will stop processing requests.」（轉向 Not Diamond Code）
  - 預訓練 router（Chat）＋custom router；tradeoff：quality（預設）／cost／latency；`cost_quality_tradeoff` 0–10 只支援預訓練 router。
  - custom router 訓練輸入：prompts、各候選模型回應、評分；quickstart 寫「minimum number of samples required is 15」「up to 5mb … or 10,000 samples per training job」；API reference 寫「Minimum samples: 25」「typically takes 5-15 minutes」（兩頁數字不一）。API reference：「analyzes your evaluation dataset, clusters similar queries, and learns model performance patterns」。
  - Not Diamond Code（https://code.notdiamond.ai/docs/ 🟡）：coding agent 每步選模型＋reasoning effort，「20%+ lower inference cost」，gated waitlist；本地 proxy 只送衍生 metadata。Pre-trained router: Code 頁寫「30%+」。
- 不一致：最低樣本數 15 vs 25；Code 節省 20%+ vs 30%+（廠商自述，無條件）。

## 9. OpenRouter Auto Router 與 Not Diamond 關係
- URL：https://openrouter.ai/blog/announcements/happy-new-year-introducing-a-new-auto-router/（🔎 snippet，2025-01-01）；https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/（🟡 partial，2026-11-06）；https://openrouter.ai/docs/guides/routing/routers/auto-router（🟡 partial，curl 全頁 1.09MB HTML，grep「Not Diamond／notdiamond」0 筆＋Exa highlights）
- 類型：official blog/docs
- 抽取：
  - 2025-01：「Meta Model: we're testing out routing powered by Not Diamond's meta model.」
  - 2026-11-06：「rebuilt it from the ground up on an entirely new technical foundation」；決策模型評 11 個面向＋即時價格、cache、benchmark；文件 metadata stage 名為 `jev-router`；「routing step that is 3× faster at the p90 … (0.65s against 1.96s)」；Auto Code「scores in line with Claude Opus 5.5 while costing 74% less per task」（廠商自述）。
  - 現行 Auto Router 文件不提 Not Diamond。第三方 DigIntoAI（🔎）報導 model page 寫「powered by Jev Router」（TypeSafe）。
- 不一致：「Not Diamond 驅動 OpenRouter」→ 2025 年起測試屬實，2026-11 起已換成 Jev Router 新架構。

## 10. Not-Diamond/RoRF 與 awesome-ai-model-routing
- URL：https://github.com/Not-Diamond/RoRF ；https://github.com/Not-Diamond/awesome-ai-model-routing
- 類型：repo；讀取 RoRF README 🟡 partial（前 60 行非空內容：介紹、安裝、Quickstart、Threshold、Pre-trained、Training 開頭）；awesome 清單只取 metadata 🔎
- 抽取：RoRF MIT、最後 push 2024-09-24（停更）、246 stars；「12 pre-trained routers across 6 model pairs and 2 embedding models (jina-embeddings-v3, voyage-large-2-instruct)」；採 RouteLLM `Controller` 與 `threshold`（控制送強模型比例，要用自家資料校準）；只做**兩模型**路由。awesome 清單 Apache-2.0、最後 push 2025-03-24。
- 不一致：逐項對過，沒有。

## 11. Martian
- URL：https://docs.withmartian.com/ 、https://docs.withmartian.com/gateway（✅ read，兩頁全文短）；https://withmartian.com/post/introducing-martian---better-ai-tools-through-better-understanding（2023-07-20，🟡 highlights）；https://withmartian.com/post/up-and-to-the-left（2025-10-03，🟡 highlights）；Martian SDK RoutersClient https://withmartian.github.io/martian-sdk-python/api/routers_client.html（🟡）；RouterBench arXiv 2403.12031（🔎/abstract＋5.1–5.2 段）
- 類型：official docs／blog（廠商自述）／paper
- 抽取：
  - 現行公開文件：「Martian is an AI research lab focused on understanding machine intelligence」；公開產品只列 Gateway（200+ 模型、需自己填 `model`）、ARES、K-Steering；「Additional tooling is available for our partners. Please log in」。**公開文件未再描述自動 model router**。
  - 2023 部落格：「model router outperforms GPT-4 … on 91.8% of tasks … 20% reduction in cost」（openai/evals）；方法稱「model mapping」。
  - 2025-10 部落格列方法方向（預測 (request, model)→score、CoT 檢視、自評、相似度預測），「some we're keeping to ourselves」；客戶個案（52.4% 錯誤率降、92% 成本降等）無公開資料。
  - SDK（hackathon 名稱 `martian_apart_hack_sdk`）：router 需 judge＋requests 訓練。
  - 公開論文：RouterBench（405k 推論結果；KNN/MLP 預測式 router「none of the routing algorithms significantly outperform the baseline Zero router」）。
- 不一致：若素材把 Martian 當現役公開 router 產品→現行公開文件只剩 gateway，router 為合作夥伴限定（推測，依「partners」語句）。

## 12. aurelio-labs/semantic-router
- URL：https://github.com/aurelio-labs/semantic-router ；遷移指南 https://docs.aurelio.ai/docs/semantic-router/v1/user-guide/guides/migration-to-v1
- 類型：repo／docs；讀取 README ✅ read（9,969 bytes 全讀）；遷移指南 🟡 partial（0–14,000 字元，至「Dynamic routes and the LLM classes are gone」）；原始碼以 `gh api` 直接核對 `__init__.py`、`encoders/openai.py`（main、v0、v0.0.72 三個 ref）
- 抽取：
  - License MIT（gh api `license.spdx_id`）；最新 release v1.4.0（2026-12-08）；PyPI 1.0.0 發布 2026-10-15；0.x 線止於 0.3.0（bug fix only）。
  - v1 匯出：`Route, IndexedRouter, DecisionRouter, Chain, Merge, load_router`；v0 分支匯出：`SemanticRouter, HybridRouter, Route, RouterConfig`；**`RouteLayer` 只存在 0.0.x（如 v0.0.72 `from semantic_router.layer import LayerConfig, RouteLayer`）**，0.1.0（PyPI 2025-03-11）起改名 SemanticRouter；main 與 v0 全部 .py 檔 grep `RouteLayer` 0 筆。
  - 預設門檻：0.x `encoders/openai.py`：「"text-embedding-3-small": EncoderInfo(… threshold=0.3)」（ada-002 為 0.82）；遷移指南：「every encoder came with a default score_threshold (0.3 for OpenAI, 0.5 for FastEmbed…)」；v1「a router has no threshold unless you set one, and the best route always wins」，`score_threshold` 改名 `confidence_threshold`，`fit()` 後是校準機率。遷移指南 0.x 範例出現 `SemanticRouter(..., score_threshold=0.75)`——那是範例值，不是預設。
  - v1 新增 `DecisionRouter`（呼叫 TypeSafe Jev 等決策模型）、`Chain`、`Merge`；hybrid `alpha` 預設 0.3→0.7。
- 不一致：見核對表（RouteLayer、0.75 均被推翻）。

## 13. vLLM Semantic Router
- URL：https://github.com/vllm-project/semantic-router ；https://vllm-sr.ai/docs/intro/ ；https://blog.vllm.ai/2025/09/11/semantic-router.html
- 類型：repo／docs／blog；讀取：README ✅ read（10,285 bytes 全讀，去 HTML 標籤後）；intro ✅ read（全頁短）；2025-09 部落格 ✅ read（全文）
- 抽取：
  - Apache-2.0；最新 release v0.5.0（2026-12-02，"Ariadne"）；README 安裝 `--channel stable`；v0.1 Iris 2026-01-05、v0.2 2026-03、v0.3 2026-06、v0.4 2026-09。
  - 2025-09 架構：「Uses ModernBERT … lightweight, standalone classifier」「Written in Rust using Hugging Face Candle」「Works out-of-the-box with Kubernetes and Envoy via the `ext_proc` plugin」；試驗「~10% higher accuracy, ~50% lower latency, ~50% fewer tokens」（無資料集條件）。
  - 現行（v0.5）：「open, programmable decision layer」；「In standalone mode, the Router serves the inference API directly and can run its built-in decision model on a CPU」；intro：「The Router serves its own listeners by default; an Envoy-based gateway is optional」；signals（intent、difficulty、context、modality、identity、risk…）；自家 decision／Vela 模型。
- 不一致：素材「Envoy ExtProc + BERT 分類器、公開測試版」是 2025-09 狀態；現行已有正式 release、Envoy 為選配、分類改為 decision model＋多種 signals。

## 14. LiteLLM routing（Auto Routing／strategies／complexity router README）
- URL：https://docs.litellm.ai/docs/proxy/auto_routing ；https://docs.litellm.ai/docs/router/learn/strategies ；https://docs.litellm.ai/docs/proxy/auto_routing_semantic.md ；https://github.com/BerriAI/litellm/blob/main/litellm/router_strategy/complexity_router/README.md ；https://docs.litellm.ai/blog/autorouter-v2.md
- 類型：docs／repo；讀取 🟡 partial（全部為 Exa 搜尋 highlights，涵蓋各頁主要表格與設定段落）
- 抽取：
  - 負載平衡 strategies：`simple-shuffle`（預設）、`least-busy`、`usage-based-routing-v2`、`latency-based-routing`、`cost-based-routing`、`lar1`——在同一 model group 的 deployment 間挑。
  - Sub-routers（選 model group）：semantic auto router（embedding 比對 utterances，**已 deprecated**）、complexity router、quality router、adaptive router（依請求類型＋bandit 從過往回應學習）、Switchyard（依 agent 近期工具呼叫，可選 judge）。
  - Auto Routing v2「[Beta]」自 v1.94.0：classifier 可選 heuristic（預設，7 維加權、sub-ms、零 API 呼叫）、LLM classifier、JEV、keyword（可語意比對）、custom plugin；tier pool 可 `adaptive: true` Thompson sampling；`session_affinity` 預設關。
  - heuristic 權重：codePresence 0.30、reasoningMarkers 0.25、technicalTerms 0.25、tokenCount 0.10…；邊界 0.15／0.35／0.60。
  - 舊 semantic router 用 `router.json`（`encoder_type`、`utterances`、`score_threshold`），格式源自 aurelio semantic-router。
- 不一致：素材「LiteLLM 路由偏規則式」→ 預設 complexity heuristic 確為規則式，但也有 embedding 語意、LLM classifier、bandit adaptive；「只有負載平衡／fallback」不成立。

## 15. Arch-Router: Aligning LLM Routing with Human Preferences（arXiv 2506.16655）
- URL：https://arxiv.org/html/2506.16655
- 類型：paper（Katanemo）；2025-06-19；讀取 🟡 partial
- 讀取紀錄：總長 >38k 字元；讀 0–15,993（摘要、Intro、Related Work、Problem Formulation、4 Methodology 開頭）與 24,000–37,990（5.2 Results、6 Analysis、6.3 Limitations、7 Conclusion、部分 References）；**15,993–24,000（資料生成細節、5.1 評估設定、Table 1）未讀**。
- 抽取：
  - 1.5B 生成式模型，輸入 query＋全部 route policy 描述，輸出 policy 名；R = T∘F，模型對應 T 可改不需重訓。Domain–Action taxonomy。
  - 結果：「highest overall routing score of 93.17% (Table 1), surpassing every other candidate model on average by 7.71%」；Table 2 Turn Overall：Arch-Router 96.05 vs Claude-sonnet-3.7 96.24、GPT-4o 93.96；fQfA 98.11。
  - 6.2：preference-aligned 是對使用者定義 policy 的多類分類；performance-based 是受約束最佳化。
  - 實作：github.com/katanemo/archgw（現 repo 名 katanemo/plano，Apache-2.0，2026-12-01 有 push）。
- 作者自列限制（6.3）：policy 描述重疊會造成任意決策；「If users assign inappropriate models to their route policies, even accurate routing will result in suboptimal outcomes.」
- 不一致：「SOTA／勝過頂尖專有模型」是平均值；逐回合 Turn Overall 略低於 Claude-sonnet-3.7。

---

## 素材主張核對表

| 素材主張 | 判定 | 說明／原文 |
|---|---|---|
| Bedrock IPR 預測各模型回應品質後路由 | ✅ | 「dynamically predict the response quality of each model for each request」（#1） |
| response quality difference 設定 | ✅ | 例：10%＋Nova Lite 為 fallback 時，Pro 需預測品質高 >10% 才切換（#1） |
| fallback model 是決策基準不是故障轉移 | ✅ | 「serves as a reliable baseline … acts as an anchor」（#1） |
| IPR 只支援英文 | ⚠️ | 官方是「only optimized for English prompts」，不是硬性不支援；其他語言要自測（#1、#2） |
| IPR 支援模型家族（含 Anthropic） | ⚠️ | GA（2025-04）含 Claude；現行文件表只列 Nova、Llama（#1 vs #2） |
| IPR 成本節省 % | ⚠️ | 「up to 30%」（preview/產品頁，無條件）；GA 部落格 16%／35%／56%（Meta／Nova／Anthropic，達強模型品質、AWS 內部資料）；論文 43.9%（#2–#4） |
| AgentCore「每次 fallback 嘗試可能產生額外計費」 | ⚠️ | 比「可能」更確定：每次 outbound attempt 計一次 gateway invocation，模型推論費另計；circuit breaker open 時跳過的 primary 不計（#5） |
| Foundry Balanced／Quality／Cost 模式 | ✅ | 1–2%／忽略成本／5–6% 品質帶（#6） |
| Foundry 底層模型清單 | ✅（需標日期） | 2026-11-18 起 45 個模型、7 家；舊素材若寫較少模型已過時（#6） |
| Foundry 計費 | ✅ | 每 1M input tokens routing fee＋所選模型用量；AI Gateway preview 期間免 routing fee（#6、#7） |
| Foundry 限制：context／preview | ⚠️ | context＝池中最小 context window；本體 `2025-11-18` GA，Auto 等周邊 preview（#6） |
| Not Diamond 仍驅動 OpenRouter | ❌ | 2025-01 曾「testing out routing powered by Not Diamond's meta model」；2026-11-06 Auto Router「rebuilt … on an entirely new technical foundation」，現行文件 metadata 為 `jev-router`，未提 Not Diamond（#9）。另 Not Diamond legacy API 2026-12-16 停止（#8） |
| Not Diamond custom router 訓練 | ✅ | 需 prompts＋各模型回應＋評分；最低樣本 15（quickstart）或 25（API ref）（#8） |
| Martian 有公開技術文件或論文 | ⚠️ | 有 RouterBench 論文（benchmark，非其產品方法）與 2023「model mapping」部落格；產品 router 方法未公開，現行公開文件只剩 Gateway（#11） |
| semantic-router 授權 MIT | ✅ | gh api `license.spdx_id: MIT`；README badge MIT（#12） |
| `from semantic_router import RouteLayer` 現行可用 | ❌ | 只在 0.0.x；0.1.0（2025-03）改名 `SemanticRouter`，1.x 再改 `IndexedRouter`；main、v0 分支原始碼皆無 `RouteLayer`（#12） |
| `score_threshold=0.75` 是 text-embedding-3-small 起點 | ❌ | 0.x 原始碼 `text-embedding-3-small … threshold=0.3`，遷移指南「0.3 for OpenAI」；1.x 已無預設門檻、改 `confidence_threshold`（#12） |
| 現行 API 為 RouteLayer vs SemanticRouter | ⚠️ | 都不是現行；1.x 用 `IndexedRouter`／`DecisionRouter`（#12） |
| vLLM SR「Envoy ExtProc + BERT 分類器、公開測試版」 | ⚠️ | 2025-09 時屬實（ModernBERT＋Envoy ext_proc）；現行 v0.5.0 正式 release，Envoy 選配、standalone 模式、decision model（#13） |
| LiteLLM「路由偏規則式」 | ⚠️ | 預設 complexity heuristic 是規則式；但另有 LLM classifier、語意 keyword、adaptive bandit、quality router；也不只有負載平衡／fallback（#14） |
| Arch-Router preference-aligned 1.5B | ✅ | 1.5B、Domain–Action policy、新增模型不需重訓（#15） |

## 反證與近年（2024 後）

- **Dynamic LLM Routers are Often Misguided**（arXiv 2610.02762，2026-10-02）🔎 snippet：6 個商業 router、14 種設定，「none of them outperforms a router that randomly selects between two well-chosen models at matched cost. Some underperform by more than 10 percentage points」；Table 1：Azure (balanced) −8.4±2.6pp、Azure (quality) −2.2、Not Diamond (cost) −8.8、OpenRouter auto (med) −5.5、vLLM SR −1.0（vLLM SR 用其訓練資料擬合）。歸因：difficulty blindness、length reversal、semantic matching、roster suboptimality。限制：只單回合、只英文、基準題非真實流量。註：所測 OpenRouter 可能含新舊版本，未讀全文無法確認時點。
- **How Robust Are Router-LLMs?**（Kassem 等，EACL 2026，aclanthology 2026.eacl-long.351）🔎 snippet（含 Table 1 片段）：測 3 個 preference-based router＋2 個 Bedrock 商業 router（Meta、Anthropic）；開源 router 把簡單 code/math 幾乎全送強模型；加 code/math 關鍵字「average flipping rate of 98%」；越獄提示被送弱模型提高攻擊成功率。
- **RouterArena**（ICLR 2026）🔎 snippet：robustness（擾動後選擇不變比例）NotDiamond 55.91%、Azure-Router 54.07%、vLLM-SR 35.00%；vLLM-SR 端到端選模延遲 546.8ms（依賴 OpenAI embedding API，當時版本）。
- **Rerouting LLM Routers**（arXiv 2501.01818，2025-01）🔎 abstract＋片段：query-independent「confounder gadgets」可讓 Unify、NotDiamond、OpenRouter、Martian 等商業 router 升級到強模型；Unify 例成本 ×1.7，perplexity 過濾無效。
- **When Routing Collapses**（arXiv 2602.03478，2026-02）🔎 abstract：預算提高時 router 系統性偏向最貴模型（routing collapse）。
- **RouterBench**（Martian，arXiv 2403.12031）🟡：KNN/MLP 預測式 router 未顯著勝過 Zero router；cascade 在 judge 錯誤率 >0.2 時快速劣化。
- 官方自承限制：Bedrock（英文最佳化、不依應用資料、專門領域）、Foundry（最小 context window、只依文字路由、參數丟棄）、AgentCore（串流開始後不可 fallback）。
- 未找到 2024 後 Microsoft Q&A／GitHub issue 等使用者回報的一手貼文（只搜一輪 Exa，未深挖，屬缺口）。
