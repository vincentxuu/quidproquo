今日無合格事件，未產出文章。B2 watchlist 16 個框架（含 REPOS 清單外補查的 AG2/AutoGen/Temporal/Inngest）逐一查最新 release，過去 36 小時內（>= 2026-12-03T00:00:00Z）有發布的只有 crewAI 1.15.49（純 bug fix，無新功能，依規則跳過）；Mastra `@mastra/core@1.87.0` 已是 2026-12-04 digest 報過的同一版本；composio CLI 0.6.5 發布於窗口外且內容多為文件/雜項；其餘（langgraph、pydantic-ai、agno、haystack、dspy、smolagents、llama_index、ag2、autogen、temporal、inngest、MCP spec）全部發布於窗口外或已由前幾日 digest 報過。

- Step 3b 網路搜尋另發現 JetBrains／Spring 團隊 2026-12-03 宣布新框架 Spring AI Agent（取代 Koog），但 repo 目前僅 incubating、無正式 release tag、非 watchlist 框架，不符合「pre-release 除非是 watchlist 重點框架首個 beta」的例外，不套用本 routine 的版本發佈文章模板；留供其他 routine（如 daily-digest-tool）判斷是否收錄。
- Claude Code v2.1.336（2026-12-03 發布）今日已由 daily-digest-github 當作 Notable Release 報過，本 routine 排除避免重複。
- gh api 對未掛載的第三方 repo 回「not enabled for this session」（含 api.github.com 直連與 releases.atom 靜態頁），改用 Firecrawl Alexandria `github-com` provider 的 `repositories/latest_release` capability 取得等量結構化資料；記 toolDegradation。
- 圖解：無產出文章，無圖解需求。
- diagram-preview 未跑：無產出文章。
