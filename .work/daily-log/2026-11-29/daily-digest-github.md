產出 2026-11-29-ai-agent-github-digest(zh-TW + en):4 個 Trending Repos(fast-anything、agy-fast、sap-data-mcp、traxagent-claude-plugin)+ 2 個 Notable Releases(Pydantic AI v2.77.0、browser-use 1.0.9)。

- toolDegradation:`gh api repos/<owner>/<repo>` 與 `gh api repos/<owner>/<repo>/releases` 對未在本 session repo scope 內的倉庫一律回 403(GitHub access to this repository is not enabled for this session),改用 Groundlane `web_fetch` 讀 `https://github.com/<owner>/<repo>/releases.atom` 取得 release 時間與內容;trending repos 改用 `gh api search/repositories`(search 端點不受此限)找候選,再用 Groundlane `web_fetch` 讀 repo README 核實內容與授權。watchlist B2 框架逐一檢查後,48 小時內只有 browser-use 1.0.9 與 pydantic-ai v2.77.0/v2.76.0(v2.76.0 已被 11-28 那篇用過,故只取 v2.77.0)符合門檻,其餘(langgraph、crewAI、mastra、composio 等)皆為 patch/beta 雜訊或超出 48 小時,予以排除。
- 圖解:無適合段落(內容為條列式 repo／release 說明,無流程、比較矩陣或時間軸可畫)。
- diagram-preview:未跑,因新檔無 diagram/flow-diagram 區塊。
