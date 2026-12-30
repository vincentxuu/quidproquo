# daily-digest-security — 2026-12-09

本機補跑（雲端 routine 因用量上限未執行）。產出 1 則資安警報（中英雙版，series order 99）：Microsoft 揭露 ClickFix 攻擊濫用 OpenCode 竊資。

- 檔案：`src/content/posts/daily/2026-12-09-security-clickfix-opencode-agent-infostealer.md`、`-en.md`
- toolDegradation：無（Groundlane web_search／web_fetch 正常；web_news 部分查詢回 PROVIDER_UNAVAILABLE，改用 web_search 補齊）
- 圖解：1 張（攻擊鏈流程圖，中英同座標）；diagram-preview 中英皆 ✓
- 未採用候選：Alt Security MCP(T) 五個 MCP 漏洞（AWS API MCP、Ruflo 已於 11-26／11-27 報過，屬重複）；阿里雲 CLI 對 agent 回傳提示注入（12-02～12-05 揭露，超出 48 小時時間窗）；Unit 42 531 網域 IDPI 活動（未確認是否有 agent 實際中招，僅在本文影響範圍段落帶過）
- 研究 pool（`scripts/research-pool.mjs`）未寫入：平行補跑多支 routine，避免共用檔衝突，留待合併後處理
