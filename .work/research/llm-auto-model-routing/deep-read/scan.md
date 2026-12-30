# 母群掃描：LLM 自動選模／模型路由（scan）

- 群組：`scan`；讀取日期：2026-12-11；只到摘要層級，不下結論，用途是給選案。
- 母群定義（暫定，沿用派工）：在多個獨立 LLM（或同家不同等級模型）之間，於每次請求或任務階段自動決定由哪個模型處理的產品、開源專案、研究方法；含 cascade。鄰接類另記：單一模型內部 MoE、純供應商端點負載平衡／failover、規則式條件路由（依 metadata，不看內容）、單模型內「自動思考」（hybrid reasoning）、AutoML。
- 讀取程度符號照 `_brief.md`。本表的 🟡 多數是「Exa 搜尋 highlights 抽段」，不是全文；🔎 包含「只看 GitHub API metadata（星數／license／pushed_at）」與「只看 arXiv 標題」。

## 工具鏈紀錄（toolDegradation）

| 工具 | 結果 |
|---|---|
| Groundlane MCP | 本 session 未授權，視為不可用（照 brief） |
| jina `read_url`／`search_arxiv` | HTTP 402「Account balance not enough」，整批改用其他工具 |
| Exa `web_search_exa`／`web_fetch_exa` | 正常，產品與公司現況主要靠它（highlights＝🟡） |
| `gh search repos`／`gh api` | 正常，GitHub topic 掃描與 repo metadata |
| arXiv export API（`curl -A Mozilla`） | 正常；不帶 UA 時回空。以標題關鍵字查 `"LLM routing"`(93 筆)、`router AND LLM`(54)、`"model routing"`(63)、`cascade AND LLM`(98)，合併去重 253 筆，原始清單在 scratchpad `scan/axall.txt` |
| `curl` arxiv.org/html | 正常（2502.00409 抓 HTML 抽章節） |

## 掃描方法與來源

1. **分類目錄**：GitHub topic `llm-routing`／`llm-router`／`model-routing` 各取星數前 30（`gh search repos --topic … --sort stars`）；awesome list：`Not-Diamond/awesome-ai-model-routing`（✅ 全文 6,995 字元）、`ymoslem/awesome-llm-routing-cascading`（✅ 全文 17,684 字元，2603.04445 的配套清單）、`dstripelis/Awesome-LLM-Routing`（🟡 只抽 Companies/Open Source 兩節，全長 16,692）、`wwdda/Awesome-LLM-Routing`（🔎 下載 35,512 字元未讀，對應 survey「Model Routing for LLMs: A Unified Taxonomy」）。另見 `cuihuan/awesome-ai-gateway`（🔎 280+ gateway，鄰接類）。
2. **綜述**：2502.00409（🟡 讀章節標題全表＋§5.1 產業考量＋§5.2.2 評測標準化）；2603.04445（🟡 讀摘要＋§1.2；分類以配套 awesome list 的 when／what／how 三軸與六範式為準）。
3. **產品**：Exa 逐類搜尋（消費產品、coding agent、雲端、API 聚合、gateway、中文「智能路由／模型路由」、韓／日／歐）。
4. **研究**：arXiv API 標題檢索（上列）＋兩份 awesome list 的論文清單。
5. **失敗／停更**：公司官網現況（Exa fetch 首頁）、GitHub org 的 archived／pushed_at、第三方「停業 gateway 整理」頁（只當線索）。

---

## A. 消費級聊天產品（終端使用者看到 Auto／自動）

| 名稱 | 類型 | 地區/語言 | 年份 | 狀態 | URL | 讀取程度 |
|---|---|---|---|---|---|---|
| ChatGPT GPT-5 real-time router／Auto | 消費產品（OpenAI 自家模型分級＋thinking） | 美／多語 | 2025-08 起 | 轉型：2025-12 對 Free／Go 撤回路由（WIRED），付費版保留；2026 說明頁仍見「Auto routing」字樣 | https://openai.com/index/introducing-gpt-5/ ；https://help.openai.com/en/articles/9624314-model-release-notes ；https://www.wired.com/story/openai-router-relaunch-gpt-5-sam-altman/ | 🟡 |
| Gemini Apps「Auto」（Smart model selection） | 消費產品（Gemini 分級＋thinking level） | 美／多語 | 2026-10 起無訂閱者預設 Auto | 活躍 | https://support.google.com/gemini/answer/18648722 ；社群公告 https://support.google.com/gemini/thread/472706487 | 🟡 |
| Perplexity「Best」 | 消費產品（跨供應商自動選模，Search 內） | 美／多語 | 2024? 起 | 活躍 | https://www.perplexity.ai/help-center/en/articles/10354919 ；https://www.perplexity.ai/help-center/en/articles/12802813 | 🟡 |
| DeepSeek「智能模式」（快速／專家／識圖合併、自動判斷複雜度） | 消費產品 | 中／中文 | 2026-09-10 | 活躍（專家模式 2026-04→09 撤併） | https://www.chooseai.net/news/7228/ （第三方，官方公告未取得） | 🔎（非一手） |
| 豆包 App／PC「Auto」（Turbo↔Pro） | 消費產品 | 中／中文 | 2026 | 活躍（待一手） | https://www.sina.cn/weibo/detail/5335181759350433.html （用戶貼文） | 🔎（非一手） |
| 豆包工作「Auto」、騰訊 WorkBuddy「Auto」 | 辦公 Agent | 中／中文 | 2026-11 | 活躍（待一手） | https://www.itiger.com/hans/news/2682376550 （華爾街見聞轉載） | 🔎（非一手） |
| 騰訊元寶（混元／DeepSeek 雙引擎） | 消費產品 | 中 | 2025– | 手動選模＋深度思考開關，未見自動選模 | https://daoark.com/books/yuanbao/ch04-… | 🔎（鄰接，無 Auto） |
| souveraen.ai Smart Routing（Mistral 系模型 simple/medium/complex） | 消費／企業聊天 | 德／歐 | 2026 | 活躍 | https://souveraen.ai/en/smart-routing | 🟡 |
| Claude.ai（消費端） | — | 美 | — | 本輪未查到自動選模功能；只查了 Claude Code（見 B） | — | ⚪ 未查完 |

## B. Coding agent／IDE

| 名稱 | 類型 | 地區/語言 | 年份 | 狀態 | URL | 讀取程度 |
|---|---|---|---|---|---|---|
| GitHub Copilot Auto model selection（含 Efficiency/Balance/Intelligence 三檔） | coding agent | 美 | 2025-09 preview → 2026-05 依任務路由 → 2026-09 三檔 | 活躍 | https://docs.github.com/en/copilot/concepts/models/auto-model-selection ；changelog 2026-05-20、2026-09-14 | 🟡 |
| GitHub Copilot Fusion（single／cascade／critique 執行模式） | coding agent（路由＋多模型協作） | 美 | 2026 | 活躍（範圍邊界：含 cascade） | https://docs.github.com/en/copilot/concepts/models/copilot-fusion | 🟡 |
| VS Code model routers（使用者自訂規則，preview） | IDE | 美 | 2026 | 活躍 | https://code.visualstudio.com/docs/agent-customization/automatic-model-selection | 🟡 |
| Cursor Router（Auto Intelligence／Auto Balance；Compass 複雜度預測＋任務分類） | coding agent | 美 | 2026-07-22 | 活躍；有方法文 | https://cursor.com/blog/how-cursor-router-works | 🟡 |
| Windsurf／Devin「Adaptive」 | coding agent | 美 | 2026-04-06 | 活躍（企業預設關閉） | https://devin.ai/blog/windsurf-adaptive ；https://docs.devin.ai/desktop/adaptive | 🟡 |
| Kiro「Auto」 | coding agent（AWS） | 美 | 2025– | 活躍 | https://kiro.dev/docs/models/ ；https://kiro.dev/docs/models/available-models/ | 🟡 |
| Claude Code `opusplan`（plan mode 用 Opus、執行用 Sonnet）／advisor tool | coding agent（規則式依階段切換） | 美 | 2025– | 活躍；屬「任務階段」規則切換，非內容學習式 | https://code.claude.com/docs/en/model-config | 🟡 |
| Roo Code Router | coding agent 內建路由 | 美 | –2026-05 | 停：2026-05-15 隨 Roo Code 關閉（第三方整理） | https://standardcompute.com/alternatives/discontinued-ai-gateways | 🔎（非一手） |
| 社群 Claude Code/Codex 路由外掛：AutoMode、claude-model-router-hook、delegate-router、ypollak2/llm-router、nidhi-singh02/agent-router | 開源 | 多 | 2026 | 活躍（小型） | GitHub（見 E 表） | 🔎 meta |

## C. 雲端平台與 API 聚合（開發者端點 `model=auto`）

| 名稱 | 類型 | 地區/語言 | 年份 | 狀態 | URL | 讀取程度 |
|---|---|---|---|---|---|---|
| Microsoft Foundry model router（45 模型跨 OpenAI/Anthropic/xAI/DeepSeek…；Balanced/Quality/Cost；`model=auto`） | 雲端 | 美 | 2025– | 活躍 | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router ；how-it-works 頁 | 🟡 |
| Azure AI Gateway auto model selection | 雲端 gateway | 美 | 2026 preview | 活躍 | https://ai.gateway.azure.com/docs/models/auto-model-selection | 🔎 |
| Amazon Bedrock Intelligent Prompt Routing（同家族兩模型；只對英文最佳化） | 雲端 | 美 | 2024-12 起 | 活躍（模型清單停在 Nova/Llama 3.x/Claude 3.5，待查是否更新） | https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html | 🟡 |
| Vertex AI Model Optimizer（Gemini Pro/Flash；`model-optimizer-exp-04-09`） | 雲端 | 美 | 2025 | 狀態不明：文件仍列 2.5 Pro preview 與 2.0 Flash，疑似停在實驗版 | https://cloud.google.com/vertex-ai/generative-ai/docs/model-reference/vertex-ai-model-optimizer | 🟡 |
| 阿里雲百煉「智能路由」（`auto-model-xxxx`；效果優先／成本優先；路由模型版本 model-router-20260908） | 雲端 | 中（北京＋新加坡）／中文 | 2026 | 活躍 | https://help.aliyun.com/zh/model-studio/model-routing | 🟡 |
| 百煉 Agent 2.0 智能模式 AUTO（依複雜度路由到經濟／均衡／性能檔；>200K 至少性能檔） | 雲端 agent | 中 | 2026 | 活躍 | https://help.aliyun.com/zh/model-studio/new-single-agent-application | 🟡 |
| 火山方舟「智能模型路由」（舊版多模型自主路由／新版基線模型降本增效；<32K 純文字） | 雲端 | 中／中文 | 2025– | 活躍（內測不收路由費） | https://ark.volcengine.com/region:cn-beijing/docs/intelligent-model-routing | 🟡 |
| 火山 AI 加速網關「智能模型路由（Beta）」（難度×任務標籤） | 雲端 gateway | 中 | 2026 | 活躍 | https://docs.volcengine.com/docs/station-wide-acceleration/configure-multi-model-routing | 🟡 |
| 火山 AgentKit 模型網關「按任務場景」路由 | 雲端 gateway | 中 | 2026 | 活躍 | http://docs.volcengine.com/docs/agentkit/configure-model-routing | 🟡 |
| 騰訊雲 模型路由（CMR：意圖路由＋模型間／模型內路由，可接 Jev 類決策模型） | 雲端 gateway | 中 | 2026 | 活躍 | https://www.tencentcloud.com/zh/document/product/1333/85391 | 🟡 |
| OpenRouter Auto Router（`openrouter/auto`、`auto-code`、`auto-beta`） | API 聚合 | 美 | 2024（NotDiamond）→ 2026-08（市場支出排名）→ 2026-11（決策模型評 11 面向） | 活躍；引擎兩度更換 | https://openrouter.ai/docs/guides/routing/routers/auto-router ；https://openrouter.ai/blog/announcements/introducing-the-new-auto-router/ | 🟡 |
| OpenRouter Jev Router（`typesafe/jev-router`） | API 聚合（第三方路由器上架） | 美 | 2026 | 活躍 | https://openrouter.ai/docs/guides/routing/routers/jev-router | 🟡 |
| Requesty Auto Routing（決策模型讀首則訊息選 route，會話釘選 60 分） | API 聚合 | 英 | 2026 beta | 活躍 | https://docs.requesty.ai/features/auto-routing | 🟡 |
| Not Diamond（現定位：coding agent 路由，推薦制、推論走使用者 gateway） | 路由新創 | 美 | 2023– | 轉型（收窄到 coding agent；SDK archived） | https://www.notdiamond.ai/ | 🟡（首頁 fetch） |
| Martian（model router 首創者） | 路由新創 | 美 | 2023– | 轉型：首頁改為可解釋性研究實驗室（Exa fetch 2026-12-11 確認無 router 字樣） | https://withmartian.com/ | 🟡（首頁 fetch） |
| Unify | 路由新創 | 英 | 2023– | 轉型：首頁改賣「continual learning」模型，無路由產品 | https://unify.ai/ | 🟡（首頁 fetch） |
| Neutrino AI、Pulze、TensorOpera Router、Weave Router、XiuRouter、ModelSite、FerryAPI、Impact Relay、APIClaw、Standard Compute | 路由新創／聚合 | 多 | 2023–2026 | 未查現況（Pulze knn-router repo 2024-05 後停更） | 見 dstripelis／Not Diamond awesome list | 🔎 |
| Cafe24 LLM Router（`cafe24/auto`，quality/balanced/cost） | API 聚合 | 韓／韓文 | 2026 | 活躍 | https://llm-router.cafe24.com/docs | 🟡 |
| KT Model Orchestrator／Model Router（Task×Domain×Level 類別路由） | 企業內部＋SaaS＋開源文件 | 韓／韓文 | 2025-09、2026-02 | 活躍 | https://kode.kt.com/blog/article/11855 ；https://github.com/KT-A-Autonomous-Tech-Team/ModelRouter | 🟡 |
| ロリポップ AI Gateway `auto`（候選依序／最低價優先） | API 聚合 | 日 | 2026 | 活躍；屬規則式（價格順），偏鄰接 | https://ai-gateway.lolipop.jp/docs/guides/routing/provider-routing | 🟡 |
| ARouter `auto` | API 聚合 | 日文文件 | 2026 | 活躍 | https://docs.arouter.ai/jp/model-routing | 🟡 |

## D. Gateway／基礎設施（自架或託管，含自動選模功能）

| 名稱 | 類型 | 地區 | 年份 | 狀態 | URL | 讀取程度 |
|---|---|---|---|---|---|---|
| Cloudflare AI Gateway Auto Router（`cloudflare/auto`）＋ Dynamic routes（metadata 規則，鄰接） | gateway | 美 | 2026 | 活躍 | https://developers.cloudflare.com/ai-gateway/features/routing/auto-router/ | 🟡 |
| LiteLLM Auto Routing（beta，v1.94+：heuristic／LLM classifier／JEV／keyword；Thompson sampling 池）；舊 Semantic Auto Router 已 deprecated | 開源 gateway | 美 | 2025– | 活躍（BerriAI/litellm 64,950★，2026-12-11 push） | https://docs.litellm.ai/docs/proxy/auto_routing | 🟡 |
| Portkey conditional routing | gateway | 美（2026-05 被 Palo Alto Networks 收購，第三方說法） | 2024– | 活躍；規則式（metadata／params），鄰接 | https://portkey.ai/docs/product/ai-gateway/conditional-routing | 🟡 |
| Kong AI Proxy Advanced semantic balancing | gateway | 美 | 3.8+ | 活躍；embedding 比對 target 描述 | https://developer.konghq.com/plugins/ai-proxy-advanced/examples/semantic/ | 🟡 |
| vLLM Semantic Router（6,683★，Apache-2.0） | 開源基礎設施 | 美/中社群 | 2025– | 活躍（2026-12-11 push）；另有 vision paper 2603.21354 | https://github.com/vllm-project/semantic-router | 🔎 meta |
| katanemo/plano（原 archgw，Arch-Router 1.5B；7,148★） | 開源 proxy | 美 | 2024– | 活躍 | https://github.com/katanemo/plano | 🔎 meta |
| NVIDIA AI Blueprints llm-router（363★） | 開源藍圖 | 美 | 2025– | 活躍 | https://github.com/NVIDIA-AI-Blueprints/llm-router | 🔎 meta |
| aurelio-labs/semantic-router（4,076★） | 開源函式庫（語意意圖路由，常被拿來做模型路由） | 英 | 2023– | 活躍 | https://github.com/aurelio-labs/semantic-router | 🔎 meta |
| TensorZero（11,704★） | 開源 gateway | 美 | 2024– | 停：2026-06 archived（鄰接） | https://github.com/tensorzero/tensorzero | 🔎 meta |
| Bifrost、mozilla-ai/otari、new-api、OrcaRouter-Lite、ClawRouter、NadirClaw、Routerly、olla 等 gateway | 開源 gateway（多數只做 failover／負載平衡，少數有 cheap-first 自動選模） | 多 | 2024–2026 | 活躍 | 見 E 表 | 🔎 meta |

### 鄰接新類：決策模型（decision model／System One）當路由器底座

| 名稱 | 類型 | 年份 | 狀態 | URL | 讀取程度 |
|---|---|---|---|---|---|
| TypeSafe Jev（`typesafe/jev-1.14`；Choice/Noul/Score/Box 型別化輸出） | 決策模型 | 2026 | 活躍；被 OpenRouter、Requesty、LiteLLM、騰訊雲 CMR 接為路由分類器 | https://openrouter.ai/docs/guides/community/jev | 🟡 |
| Cloudflare Clef／Clef-flash／Clef-omni（Apache-2.0 開源，Jev API 相容） | 決策模型 | 2026-10-01 | 活躍 | https://blog.cloudflare.com/clef-decision-models ；https://developers.cloudflare.com/workers-ai/concepts/decision-models/ | 🟡 |
| Microsoft `azure/decision-1` | 決策模型 | 2026 | 活躍（只在 Requesty 表格看到） | https://docs.requesty.ai/features/auto-routing | 🔎 |

## E. 開源專案（研究框架、基準、社群路由器）

| 名稱 | 類型 | 年份 | 狀態（pushed_at／archived） | 星數／License | URL | 讀取程度 |
|---|---|---|---|---|---|---|
| lm-sys/RouteLLM | 研究框架（strong/weak） | 2024 | 停更：pushed 2024-08-10 | 5,762／Apache-2.0 | https://github.com/lm-sys/RouteLLM | 🔎 meta |
| ulab-uiuc/LLMRouter（含 GraphRouter、Router-R1 系） | 研究函式庫 | 2025 | 活躍 2026-12-02 | 3,117／MIT | https://github.com/ulab-uiuc/LLMRouter | 🔎 meta |
| ulab-uiuc/GraphRouter | 論文碼（ICLR'25） | 2024 | 2025-12-30 | 84／MIT | https://github.com/ulab-uiuc/GraphRouter | 🔎 meta |
| ulab-uiuc/Router-R1 | 論文碼（NeurIPS'25） | 2025 | 2025-12-30 | 158／Apache-2.0 | https://github.com/ulab-uiuc/Router-R1 | 🔎 meta |
| withmartian/routerbench | 基準 | 2024 | 停更：2024-06-13 | 194／MIT | https://github.com/withmartian/routerbench | 🔎 meta |
| RouteWorks/RouterArena | 基準／排行榜（ICLR'26） | 2025 | 活躍 2026-12-08 | 166／Apache-2.0 | https://github.com/RouteWorks/RouterArena | 🔎 meta |
| ynulihao/LLMRouterBench | 基準（ACL Findings'26） | 2025 | 2026-11-02 | 147 | https://github.com/ynulihao/LLMRouterBench | 🔎 meta |
| CommonstackAI/TwinRouterBench | agentic 逐步路由基準 | 2026 | 2026-11-19 | 37／Apache-2.0 | https://github.com/CommonstackAI/TwinRouterBench | 🔎 meta |
| CommonstackAI/UncommonRoute | 社群路由器 | 2026 | 2026-06-26 | 703／MIT | https://github.com/CommonstackAI/UncommonRoute | 🔎 meta |
| Not-Diamond/RoRF | 開源路由器（random forest） | 2024 | 停更：2024-09-24 | 246／MIT | https://github.com/Not-Diamond/RoRF | 🔎 meta |
| Not-Diamond/notdiamond-python、notdiamond-node、go-notdiamond | SDK | 2024 | archived（python 2025-12-11、node 2025-11-20、go 2025-08-12）；新 repo `not-diamond-python` 2026-08 push | 91／— | https://github.com/Not-Diamond/notdiamond-python | 🔎 meta |
| pulzeai-oss/knn-router | 開源路由器 | 2024 | 停更：2024-05-06 | 117／Apache-2.0 | https://github.com/pulzeai-oss/knn-router | 🔎 meta |
| anyscale/llm-router | 教學 | 2024 | 停更：2024-07-19 | 260 | https://github.com/anyscale/llm-router | 🔎 meta |
| microsoft/best-route-llm（BEST-Route、Hybrid LLM） | 論文碼 | 2025 | 2026-10-19 | 71／MIT | https://github.com/microsoft/best-route-llm | 🔎 meta |
| lamini-ai/llm-routing-agent | 合成資料訓練小分類器 | 2023 | 停更：2024-06-25 | 46 | https://github.com/lamini-ai/llm-routing-agent | 🔎 meta |
| kcolemangt/llm-router（Cursor 用） | 社群 | 2024 | 2025-04-01 | 385／MIT | https://github.com/kcolemangt/llm-router | 🔎 meta |
| ymoslem/CRE-Router | 論文碼（cluster→route→escalate） | 2026 | 2026-12-10 | 4 | https://github.com/ymoslem/CRE-Router | 🔎 meta |
| ZhangYiqun018/MTRouter | 論文碼（多輪，ACL'26） | 2026 | 2026-06-16 | 26／MIT | https://github.com/ZhangYiqun018/MTRouter | 🔎 meta |
| LAMDA-Model-Reuse/SaveRouter、ORBIT、RouteFM | 研究工具 | 2026 | 活躍 | 26／MIT 等 | https://github.com/LAMDA-Model-Reuse/SaveRouter | 🔎 meta |
| xorbitsai/xrouter-llm | 開源路由器 | 2026 | 2026-10-26 | 42 | https://github.com/xorbitsai/xrouter-llm | 🔎 meta |
| mralexivy/AutoMode（Claude Code 依 prompt 選 Haiku/Sonnet/Opus） | 社群 | 2026 | 2026-12-11 | 324／MIT | https://github.com/mralexivy/AutoMode | 🔎 meta |
| tzachbon/claude-model-router-hook | 社群 | 2026 | 2026-09-02 | 118／MIT | https://github.com/tzachbon/claude-model-router-hook | 🔎 meta |
| NadirRouter/NadirClaw、BlockRunAI/ClawRouter、Continuum-AI-Corp/OrcaRouter-Lite（含論文 2605.30736） | 社群／新創開源 | 2026 | 活躍 | 664／6,675／4,321 | GitHub | 🔎 meta |
| peva3/SmarterRouter（VRAM-aware，Ollama/llama.cpp） | 社群 | 2025 | 2026-05-10 | 164／MIT | https://github.com/peva3/SmarterRouter | 🔎 meta |
| harrrshall/tinyrouter（~10K 參數） | 社群 | 2026 | 2026-07-06 | 315 | https://github.com/harrrshall/tinyrouter | 🔎 meta |
| Liu-Bot24/chatgpt-route-inspector（偵測 ChatGPT 實際回應模型／降級） | 社群（使用者側稽核） | 2026 | 2026-12-07 | 175 | https://github.com/Liu-Bot24/chatgpt-route-inspector | 🔎 meta |
| 2FastLabs/agent-squad（原 awslabs/multi-agent-orchestrator）、openai/swarm | 代理路由框架（被 2502.00409 §5.1 列為 prompt-based routing） | 2024 | 活躍／2026-04 | 7,812／22,285 | GitHub | 🔎 meta（鄰接） |

## F. 研究方法（2023–2026，依類型）

來源：Not Diamond awesome list（✅）、ymoslem awesome list（✅）、arXiv 標題檢索（🔎 標題）。年份＝arXiv 首版。全部 🔎（只看標題／清單一句話），除非另註。

### F1. 綜述（3）
- 2502.00409 Doing More with Less: routing strategies survey（2025，🟡）— 分類：Q1 優化什麼／Q2 何時（pre/post-generation）／Q3 如何（similarity、supervised、RL、generative）。
- 2603.04445 Dynamic Model Routing and Cascading survey（2026，TMLR，🟡）— 三軸 when／what／how，六範式（difficulty、preference、clustering、RL、uncertainty、cascade）＋多模態、LoRA。
- wwdda「Model Routing for LLMs: A Unified Taxonomy and Survey」（🔎，未取得 arXiv 號）；2407.06089 Merge, Ensemble, and Cooperate（鄰接）。

### F2. 學習式 pre-generation 路由（代表作）
RouteLLM 2406.18665（2024）；Hybrid LLM 2404.14618（2024）；Zooter 2311.08692（2023）；Tryage 2308.11601；Fly-Swat or Cannon 2308.06077；LLM Routing with Benchmark Datasets 2309.15789；EmbedLLM 2410.02223（2024）；RouterDC（NeurIPS'24）；GraphRouter 2410.03834（2024）；Eagle 2409.15518（2024）；IRT-Router 2506.01048（2025）；BEST-Route 2506.22716（2025）；Arch-Router 2506.16655（2025）；UniRoute／Universal Model Routing 2502.08773（2025）；P2L（ICML'25）；Causal LLM Routing 2505.16037（2025）；ICL-Router 2510.09719（2025）；Meta-Router 2509.25535（2025）；OmniRouter 2502.20576；RadialRouter 2506.03880；Capability Instruction Tuning 2502.17282；Smoothie 2412.04692（label-free）；R2-Router 2602.02823（2026）；LLM Router w/ Prefill Activations 2603.20895（2026）；Pretrain Once, Route Anywhere 2609.37362（2026）；FlexRouter 2609.38585；RouteProfile 2605.00180（冷啟動）；Breaking Model Lock-in 2601.06220（零樣本）；Continual Model Routing in Evolving Model Hubs 2605.28577。

### F3. RL／bandit／線上學習
Router-R1 2506.09033（2025）；xRouter 2510.08439（2025）；MetaLLM 2407.10834；MixLLM（NAACL'25）；PILOT（EMNLP F'25）；LLM Routing with Dueling Feedback 2510.00841；PickLLM 2412.12170；Reward-Based Online Routing via NeuralUCB 2603.30035；SeqRoute 2605.25424；Lodestar 2606.00946；ReCal 2606.12479；Correlation-Aware Contextual Bandits 2607.09015；Drift-Aware LLM Routing 2609.00662；Ballad 2611.17241；Pathwise-Budgeted Routing 2611.05835；GreenServ 2601.17551（能耗）。

### F4. Cascade／不確定性
FrugalGPT 2305.05176（2023）；AutoMix 2310.12963（2023）；EcoAssistant 2310.03046；Cache & Distil 2310.13561；Two-Tier Selection 2405.02134；Cascade Routing（ICML'25）；Self-REF（ICML'25）；CP-Router 2505.19970；Confident or Seek Stronger 2502.04428；UCCI 2605.18796；Conformal Cascade 2607.25018；Compositional Conformal Risk Control 2611.11114；Is Escalation Worth It? 2605.06350；Cluster, Route, Escalate 2606.27457；RLM-Cascade 2606.22840；Online Pandora's Box for Contextual Cascading 2606.07392；R2R（token 級，NeurIPS'25）。

### F5. 多輪／agentic／逐步路由（2025–2026 新增最多的一支）
GMTRouter 2511.08590；PersonalizedRouter 2511.16883；Aragog 2511.20975；Confidence-Guided Stepwise Routing 2511.06190；MTRouter 2604.23530；Sequential Routing for Multi-Turn Dialogue 2604.12385；Explainable Model Routing for Agentic Workflows 2604.03527；TwinRouterBench 2605.18859；Policy-Guided Stepwise Routing 2605.06116；Agent-as-a-Router 2606.22902；AgentRouter 2609.22951；Planner-as-Router 2609.32917；RSI-Router 2609.34712；Handoff Curves 2610.15993；Response-Informed Value Estimation 2610.23239；Whose turn is it? 2610.19292；MultiTurnRoute 2611.10848；SHADOWPREFILL 2611.13176；Relay-Router 2612.10269；HarnessWeaver 2612.16328。

### F6. 基準與評測方法
RouterBench 2403.12031（2024）；MixInstruct（2023）；RouterEval（EMNLP F'25）；RouterArena 2510.00202（2025）；LLMRouterBench 2601.07206（2026）；VL-RouterBench 2512.23562；MMR-Bench 2601.17814；DSC Benchmark（EACL'26，安全）；Who Routes the Router（NeurIPS WS'25）；Towards Fair and Comprehensive Evaluation of Routers 2602.11877；RouteJudge 2606.18774；ContinuityBench 2607.15899；Task- and Session-Level Routing: Four Open-Source Routers 2608.14641；LLMRouter infra 2608.06867；CodeRouteBench 2612.10245；VidRouteBench（repo）。

### F7. 批判／負面結果（選案時要納入的反證池）
Harnessing the Power of Multiple Minds: Lessons Learned 2405.00467（2024）；When Simple kNN Beats Complex Learned Routers 2505.12601（2025）；How Robust Are Router-LLMs? 2504.07113；When LLM Routers Overpay 2602.03478；Unsolvability Ceiling 2605.07395；The Routing Plateau 2606.07587；Register Bias in Complexity-Based Routing 2609.17542；Most of the LLM Routing Gap Is Task Type 2608.23023；Opportunity Is Not Realizability 2608.08265；Dynamic LLM Routers are Often Misguided 2610.02762；Embedding Geometry Shapes LLM Routing: Failure Modes 2610.19198；Evaluating Escalation Signals: Five Ways to Fool Yourself 2610.07354；Predictable performance is suboptimal 2610.31428；Who Pays for Efficient Inference? (跨語言公平) 2610.23249；When Strong Reasoners Join the Pool 2611.04098；When the Cheapest Feasible Router Fails 2611.20417；Three Types of Cost-Aware LLM Routing 2612.07500；Routing, Cascades, and User Choice 2602.09902。

### F8. 攻擊與安全
Rerouting LLM Routers 2501.01818（2025）；Life-Cycle Routing Vulnerabilities 2503.08704；RerouteGuard 2601.21380；Route to Rome Attack 2604.15022；Forced Deferral (multimodal cascades) 2606.15308；When Efficiency Backfires: Cascades under Adversarial Attack 2605.17288；The Proxy Knows Too Much (TEE) 2606.16358；HoneyRoute 2609.08306；Sensitive-Topic Leakage Through Routing Metadata 2610.09981；Security-Conditioned Model-and-Budget Selection 2610.18566；VeriRouter 2610.17431；Privacy-Preserving LLMs Routing 2604.15728；Model Routing as a Trust Problem: Route Receipts 2605.01710。

### F9. 系統／serving 層
Intelligent Router for LLM Workloads 2408.13510；TensorOpera Router 2408.12320；RouteBalance 2606.17949；HW-Router 2608.14575；Unified AI Gateway (routing+KV cache) 2609.06940；TokenRouter 2610.12242；CEMA-Router 2610.26171；RouterWorld 2610.26511；98× Faster vLLM SR 2603.12646；Workload-Router-Pool vision paper 2603.21354；Smart Model Routing for Order-of-Magnitude Cost Reduction 2611.15911；TokenSpend 2612.09187；LLM Routing Auctions 2612.08681、Error-Aware Reverse Auction 2608.12719（機制設計）。

### F10. 多模態／特定領域
ReLope 2603.24787；Adaptive VLM Routing for Computer Use Agents 2603.12823；Pro-Router 2608.28726；RetryRoute（影像編輯）2610.41460；SQL Generation via LLM Routing 2411.04319；RouterKGQA 2603.20017；FairTutor 2606.20713；ComplianceGate（受監管產業）2606.31163；Carbon-Aware Routing 2610.35230。

## G. 失敗、停更、轉型案例（證據層級另標）

| 案例 | 事件 | 日期 | 證據 | 讀取程度 |
|---|---|---|---|---|
| ChatGPT 路由撤回（Free／Go） | 路由改預設 GPT-5.2 Instant，推理改手動；不再把敏感對話路由到推理模型；發布一週內因反彈加回 model picker 與 Auto/Fast/Thinking | 2025-08-12、2025-12 | WIRED（媒體，引 OpenAI 發言人）＋ TechCrunch；一手來源為 OpenAI release notes（未取到該則原文） | 🟡（媒體） |
| Martian | 首頁改為可解釋性研究實驗室，無 router；第三方稱 route.withmartian.com 無法連線、router 頁 404 | 2026-07 | 官網 fetch（一手，2026-12-11）＋第三方整理（線索） | 🟡 |
| Unify | 首頁改賣「Models that keep learning」；GitHub org 只剩 unillm／unify-agent 等，`unifyai/unify` 404 | 2026 | 官網 fetch＋gh api（一手） | 🟡 |
| Not Diamond | 收窄為 coding agent 路由；Python／Node／Go SDK archived；OpenRouter 2026-08 不再用其引擎（但 Not Diamond 首頁仍掛 OpenRouter CEO 推薦語） | 2025-08～2026-08 | gh api（一手）＋ OpenRouter 官方部落格（一手，說「old Auto router」，未直接寫 NotDiamond）＋第三方 aireiter（寫明 NotDiamond） | 🟡 |
| OpenRouter Auto 兩度換引擎 | 2026-08-10 改「市場支出排名」；docs 現描述「fast decision model rates eleven aspects」；模型頁寫 Auto Router released 2026-11-05 | 2026 | 官方 blog＋docs | 🟡 |
| DeepSeek 專家模式 | 2026-04 上線、2026-09-10 與快速／識圖合併為自動判斷的智能模式 | 2026 | 第三方整理（引一財、界面新聞） | 🔎 |
| RouteLLM／RouterBench／RoRF／knn-router／anyscale 教學 | 2024 年後無 push | 2024 | gh api | 🔎 meta |
| TensorZero、Roo Code Router、Glama gateway、OpenPipe、Helicone（Mintlify 收購後維護模式） | 停止維護或關閉（多屬 gateway，鄰接） | 2026 | 第三方整理（standardcompute.com，2026-10-13 查核）；TensorZero archived 由 gh api 一手確認 | 🔎 |
| Bedrock Intelligent Prompt Routing | 支援模型清單未見 2025 後新模型（待查是否實質停滯） | — | AWS docs | 🟡（待驗） |
| Vertex AI Model Optimizer | 文件仍停在 `model-optimizer-exp-04-09` 與 Gemini 2.x | — | Google docs | 🟡（待驗） |

---

## 覆蓋缺口（只決定接下來讀哪些，不寫結論）

1. **消費產品一手缺**：DeepSeek 智能模式、豆包 Auto、騰訊 WorkBuddy／元寶、Kimi、千問 App 是否自動選模，目前只有第三方；Claude.ai 消費端、Mistral Le Chat、Meta AI、Grok 未查。ChatGPT 在 GPT-6 時代對各方案的路由現況（release notes 只看到 Enterprise「default Auto routing」一句）要再讀原文。
2. **評估證據幾乎都是廠商自述**：Cursor（使用者滿意度 proxy）、Copilot（「no quality regression」）、OpenRouter（自選 5 個 benchmark）、Requesty（43%）、Bedrock（30%）、KT（101%／56%）、Not Diamond 客戶推薦語。獨立重測只有 F6／F7 的學術基準，且多數不含這些商用路由器；RouterArena 是否收錄商用路由器待查。
3. **Gemini Auto、Copilot Auto、Kiro Auto、Windsurf Adaptive** 都沒有方法文；只有 Cursor、OpenRouter、Azure（how-it-works）、百煉、火山有機制說明。選案若要「機制可講清楚」，候選偏向後者。
4. **非英語圈**：中國雲（百煉、方舟、騰訊雲、火山網關）文件充足；韓國有 KT（含開源文件與實驗數字）、Cafe24；日本只找到規則式 gateway；歐洲只找到 souveraen.ai。百度千帆、華為雲、智譜 MaaS 未查。中文研究論文（CNKI 或中文技術部落格）未掃。
5. **研究檢索的方法偏誤**：arXiv 只用標題關鍵字（routing／router／cascade），會漏掉標題不含這些字的方法（FrugalGPT、AutoMix、Hybrid LLM 是靠 awesome list 補回）；ACL Anthology／OpenReview 沒直接檢索；2026 下半年論文量暴增（F5、F7、F8），只看標題，未判斷品質。
6. **範圍邊界待主控拍板**：(a) Copilot Fusion／Devin Fusion 這類「路由＋多模型協作（critique）」算不算；(b) 單模型 hybrid reasoning 自動思考（DeepSeek V3.1、豆包 Seed 1.6 Adaptive CoT、Kwai AutoThink）只決定思考深度不換模型，暫列鄰接；(c) Claude Code `opusplan` 是依工作階段的規則切換；(d) 決策模型（Jev／Clef）本身不是路由器，但已成為多家路由器的分類器底座。
7. **失敗案例的一手證據**：Martian／Unify 只有「首頁改了」的一手，沒有官方停售公告；Not Diamond 與 OpenRouter 的切換只有第三方寫明名字；ChatGPT 撤回靠 WIRED，要補 OpenAI release notes 該則原文。
8. **公司現況未查**：Neutrino、Pulze、TensorOpera、Weave、XiuRouter、ModelSite 等清單上的新創。
