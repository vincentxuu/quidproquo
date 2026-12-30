# daily-digest-framework 2026-12-19

無合格事件，未產出（今日無框架更新）。

窗口：published_at >= 2026-12-17T00:00Z，檢查 B2 清單 12 個 repo。
- langgraph 1.3.5（patch）、prebuilt 1.2.0（子套件）：跳過
- crewAI 1.15.53：以 bug fix 為主，新功能只有選用依賴與 checkpoint 恢復，非重要版本：跳過
- mastra 1.44.1 與各子套件：patch／例行同步：跳過
- claude-code 2.1.352：CLI 日常迭代，不屬框架 release：跳過
- MCP spec 最新仍為 2026-07-28；pydantic-ai 2.82.0（12-16）在窗口外；agno／haystack／dspy／smolagents／llama_index／composio 窗口內無新版（composio 僅 CLI beta）
- Step 3b（搜尋不在清單的框架）未做：adk-java 2.0.0 當日已有文章

toolDegradation: `gh api` 對 B2 repos 回 403（session 未授權，只限 quidproquo／gatelane）→ 改用 Groundlane `web_fetch` 讀各 repo 的 `releases.atom`。
