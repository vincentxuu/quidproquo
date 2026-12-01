無合格事件，未產出。

- 查過去 24 小時（2026-11-30T00:00:00Z 起）內的 release：LangGraph langgraph==1.2.25（2026-12-01，純版本同步 bump，無功能內容）、CrewAI 1.15.47（2026-11-30，僅文件更新）、Composio CLI @composio/cli@0.6.5（2026-12-01，小功能＋修 bug＋文件，無 breaking changes）、Claude Code v2.1.333（2026-11-30，多為產品／mod 功能，非 Agent 框架原語或 breaking change）。四者皆未達「必寫」或「寫」門檻，依篩選規則跳過。
- 其餘追蹤 repo（MCP spec、Mastra、Pydantic AI、Agno、Haystack、DSPy、smolagents、LlamaIndex、Temporal、Inngest、AG2、AutoGen）最新 release 皆在 24 小時窗口之外。
- toolDegradation：Firecrawl MCP 的 alexandria `github-com` provider 額度用盡（`alexandria_library_read` 回「out of credits」），改用 `raw.githubusercontent.com` 直接讀檔驗證（GitHub API／頁面本身被 session 的 repo 權限擋 403，用 add_repo 確認為公開 repo 唯讀可 clone 後改走這條路）。查詢過程本身（批次 release 查詢）在額度用盡前已完成，未受影響。
