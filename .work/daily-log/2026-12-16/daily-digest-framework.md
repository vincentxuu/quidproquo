# daily-digest-framework 2026-12-16

今日無框架更新，未產出文章。

檢查窗口：published_at >= 2026-12-14T00:00:00Z，12 個追蹤 repo 全數查過。
- langgraph：只有 cli 0.5.2、checkpoint 4.4.0、checkpoint-conformance 0.0.3（子套件，無核心版本；核心最新 1.3.2 為 12-10 patch）
- agno v3.3.4（12-14）：已於 2026-12-15 發文
- claude-code v2.1.347（12-14）：patch 級日常更新，跳過
- composio：只有 CLI beta，跳過
- crewAI 1.15.52、pydantic-ai v2.81.0：12-11 發布，12-12 已發文
- mastra、haystack、dspy、smolagents、llama_index、MCP spec：窗口外

toolDegradation：`gh api` 對追蹤 repo 回 403（session 未授權，add_repo 只給 git 讀取、無 API）；改用 Groundlane `web_fetch` 讀各 repo 的 releases.atom。shell `curl github.com` 回 403（網域未在白名單）。
