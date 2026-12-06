產出 AI Agent GitHub Digest 2026-12-06（zh-TW + en），series order 113：3 個 trending repos（dictator-win、wechat-notify-agent、geefox）+ 2 個 notable releases（CrewAI 1.15.50、Pydantic AI v2.79.0）。

例外：
- 圖解：無適合段落（純新聞條列，無可畫的結構）
- toolDegradation：`gh api` 對未在 session scope 內的 repo（langchain-ai/langgraph 等 watchlist 全部）回 403 GitHub access not enabled，改用 Alexandria `github-com` provider 的 `repositories/latest_release` 查 B2 watchlist release；查到一半 Firecrawl/Alexandria 額度用盡（402 insufficient_credits），claude-code／composio／llama_index 三筆改用 Groundlane `web_fetch` 直打 `api.github.com` 補齊
- composio 最新 release 是 prerelease（CLI beta），未達「只選有 breaking changes 或重要新功能」門檻，排除；llama_index 最新 release 在 48 小時窗外，排除
- 候選 repo `kiri-agent-extended`（topic:agent-framework 搜尋出現）因 size=1（repo 內容幾乎空）疑似低品質/刷星，排除；`unprompted` 昨天（12-05）digest 已介紹過，今天排除避免重複
