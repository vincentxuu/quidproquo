產出：AG2 v1.4.0 框架更新（中英雙語），series order 77。觀察到 16 個追蹤框架中只有 AG2 v1.4.0（2026-11-29T16:38:27Z，在 24h 窗內）與 pydantic-ai「clai2-bleeding」（非正式 release，release body 自述「Not a release」，跳過），其餘皆非窗內或為 patch/beta/rc；pydantic-ai 的真正最新版 v2.77.0 已由 2026-11-29 的 routine 覆蓋。

- 工具降級：`gh api` 對未附加的公開 repo（langgraph、crewAI、ag2 等）一律回 403「GitHub access to this repository is not enabled for this session」，`curl api.github.com` 同樣回同一訊息（非網域白名單問題，是 session 的 repo 範圍限制）；改用 `firecrawl_scrape` 讀各 repo 的 `releases.atom` 取得版本與時間，GitHub release 全文頁另開 scrape 取得細節，屬全域 fallback 鏈第 5 層（雲端 MCP）。
- diagram-preview 未跑：無瀏覽器（`/opt/pw-browsers` 缺 chrome-headless-shell），`check:diagram-geometry`、`check:diagram-text` 皆已過（中英各 1 張循序圖）。
- `pnpm verify` 全綠。
