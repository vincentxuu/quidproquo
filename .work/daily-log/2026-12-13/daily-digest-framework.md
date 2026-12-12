# daily-digest-framework 2026-12-13

今日無框架更新，未產出文章。窗口 2026-12-11T00:00Z 起：
- langgraph 1.3.3（patch，deprecate v3 event streaming）、claude-code v2.1.346（增量功能與修 bug）、composio CLI beta：依篩選規則跳過
- pydantic-ai v2.81.0、agno v3.3.3、crewAI 1.15.52 已於 2026-12-12 發文；haystack 3.6.0 已於 2026-12-11 發文

例外：
- toolDegradation：`gh api repos/*/releases` 回 403（session 未附加這些 repo，add_repo 只給 git 讀取）→ `git ls-remote --tags` 列最新 tag + Groundlane `web_fetch` 讀 `releases.atom` 取發布時間（curl github.com 403）
- 未涵蓋：mastra（只有 mastra@1.43.0 / mastracode，12-09，窗口外）、MCP spec 最新 tag 2026-07-28，無新版
