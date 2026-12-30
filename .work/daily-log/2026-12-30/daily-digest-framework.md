# daily-digest-framework 2026-12-30

無新合格事件，未產出。窗口 >= 2026-12-28T00:00Z 內唯一的正式 minor release 是 pydantic-ai v2.85.0（12-28），已由 2026-12-29 的文章涵蓋（2026-12-29-framework-pydantic-ai-v2.85.0）。其餘為 langgraph-checkpoint-postgres 3.3.1（子套件 patch）、composio CLI 0.6.10（CLI patch）、pydantic-ai 滾動 pre-release tag「CLAI2 bleeding」，依篩選規則跳過。crewAI 1.15.56（12-27）、MCP spec（2026-07-28）、其餘框架皆在窗口外。

toolDegradation: `gh api` 對追蹤 repo 全回 403（session 未授權）；firecrawl API key 失效、Exa 402 無額度 → 改用內建 WebFetch 讀各 repo 的 releases.atom 與 release 頁。
