今日無合格事件，未產出文章。B2 watchlist 16 個框架（REPOS 清單 12 個 + 補查 AG2/AutoGen/Temporal/Inngest）逐一查最新 release，過去窗口內（>= 2026-12-04T00:00:00Z）只有 crewAI 1.15.50（2026-12-04 22:04 UTC）、claude-code v2.1.337（2026-12-04 19:25 UTC）、composio `@composio/cli@0.6.6-beta.610`（2026-12-04 22:46 UTC，prerelease）三筆有發布，其餘（langgraph、MCP spec、mastra、pydantic-ai、agno、haystack、dspy、smolagents、llama_index、ag2、autogen、temporal、inngest）全部在窗口外或已由前幾日 digest 報過。

- crewAI 1.15.50：僅「Add approval stand-in to specify reason for resumed call」一項小功能＋幾項 bug fix，無 breaking changes，不足以單獨成文；今日已由 daily-digest-github 當作 Notable Release 報過，排除避免重複。
- claude-code v2.1.337：延續 build-number 式連號發版（UI／VS Code 擴充、修錯為主，無新 Agent 原語或 breaking change），依規則跳過。
- composio CLI beta 0.6.6-beta.610：prerelease，依規則跳過（非 watchlist 重點框架首個 beta）。
- pydantic-ai 的 `clai2-bleeding` 是持續更新的 rolling prerelease tag（非正式版號），非合格候選。
- AG2 v1.4.0（2026-11-29，含多項 breaking changes）在窗口外，留供日後若有新版本時一併評估，本次不追溯。
- Step 3b `web_search` 兩輪查詢（通用新版/變更日誌、框架名稱+major/breaking changes）均未發現窗口內的新框架重大發布，僅比較文與既有框架介紹文。
- toolDegradation：`gh api`／直連 `curl api.github.com` 對未掛載的第三方 repo 回 403「GitHub access to this repository is not enabled for this session」（session repo-scope，非網域白名單問題）→ 改用 Groundlane `web_fetch` 直打 `https://api.github.com/repos/{owner}/{repo}/releases`，12+4 個 repo 均成功取得資料。
- 圖解：無產出文章，無圖解需求。
- diagram-preview 未跑：無產出文章。
