# daily-digest-signals 2026-12-28

toolDegradation: groundlane MCP 重連被拒（需重新登入）、直接 HTTP 無 token → Keenable keyless（web_search 替代）+ curl 讀頁面 metadata；Exa／linkup 未用到。
- 第二層官方 blog 約 75 個列表頁**未逐一抓取**（無 Groundlane web_fetch），改靠 17 個參考源快照 + Keenable 20 組查詢 + 逐則回頁面驗日期。屬「搜尋工具降級」造成的數量偏少，不是單純淡日。
- Keenable 無日期篩選，廣域／區域查詢多回傳舊聞（12 月初到中），區域矩陣 8 組皆查過，合格的僅沙烏地（中東）、南韓（東亞）；其餘區域無 48h 內合格事件。
- 8 則（<10）。排除：OpenAI BSD（12/20）、Hy World 3（12/23）、Cloudsmith（12/12）、Claude 3D Builds（12/21）、Muse Network（12/21）、Kimi K3.2 Flash（12/22）、Meta 眼鏡禁售（12/24）、Straive IPO（12/25，非 agent 相關）。
- source-dates：sig-003／004 對方站 403 無法自動讀日期，已用 curl 取得 datePublished 人工確認（12/27、12/26）；sig-005 頁面無 metadata，標 unverified（emergent.fm 12/25，juya 12/26 轉載）；sig-006 sabq 403，標 unverified。
- Ling-Harness（12/25 22:00Z）與南韓海關事件（12/25）略超出 48h，以台北時間 12/26 為界收錄，relevance 偏低。
- 官方網域待補：inclusionAI（Ant Group）未列在 official-domains.json，未補。
