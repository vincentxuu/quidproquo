產出框架更新文（中英雙版）：Mastra @mastra/core v1.87.0（Tenant-aware Schedules、Knowledge importer 批次化效能大幅提升、跨 process evented agent 訊號持久化，4 項窄範圍 breaking change）。

- 檢查範圍：`.agents/skills/daily-digest-framework/SKILL.md` Step 3a 的 12 個追蹤 repo，用 Alexandria `github-com` provider 的 `repositories/latest_release` 一次查詢，取代逐一 `gh api`（本 session 的 GitHub access 只開 vincentxuu/quidproquo、lanefoundry/gatelane，`gh api`／`curl api.github.com` 對未掛載的第三方 repo 回 403；改用 Firecrawl Alexandria 的 github-com provider 讀公開 release 資料，未使用 add_repo 掛載任何第三方 repo 的 push 權限）。
- Agno v3.3.0（發布於 2026-12-02，breaking changes：Company Product 改名 Goal、Authorization 收緊）已由先前一次 routine 執行寫成 2026-12-03 的文章，本次不重複。
- 同一時間窗內另檢查 CrewAI 1.15.48、Pydantic AI v2.78.0、Claude Code v2.1.335、Composio CLI 0.6.5：皆為 patch 等級或功能列表型更新，無 breaking changes 或足以單獨成文的重要新功能，依篩選規則跳過。
- Mastra v1.87.0 符合「必寫」（breaking changes）與「寫」（重要新功能／效能數據）雙重條件，補為今日第二篇。
- 圖解：中英版各補 1 張（Knowledge importer flush 的 SQL 量級前後對照長條圖）。
- diagram-preview 未跑：無瀏覽器（/opt/pw-browsers 缺 chrome-headless-shell），`check:diagram-text` 已過（0 error）。
- check:references／check:lang-parity／check:tw／check:series-order／check:no-emoji 皆通過；series order 用 79（上一筆 Agno 用 78）。
