# daily-digest-framework 2026-12-17

今日無框架更新，未產出文章。

檢查窗口：published_at >= 2026-12-15T00:00:00Z，12 個追蹤 repo 全數查過。
- langgraph 1.3.4（12-16）：patch，僅棄用 `step_timeout`＋checkpoint 4.4.1，跳過
- claude-code v2.1.349（12-16）：patch 級日常更新，跳過（同 12-16 先例）
- pydantic-ai：只有 `clai2-bleeding`（非 release）；最新 v2.81.0 已於 12-12 發文
- composio：只有 CLI beta，跳過
- agno v3.3.4（12-14）已發文；crewAI、haystack、mastra、dspy、smolagents、llama_index、MCP spec 皆在窗口外

toolDegradation：`gh api` 對追蹤 repo 回 403（session 未授權）→ Groundlane `web_fetch` 讀 releases.atom；Groundlane `web_search` 補充查詢無新框架 release。
