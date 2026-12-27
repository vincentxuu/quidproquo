# daily-digest-security 2026-12-27

無合格事件，未產出。

掃描結果：
- ARTEX 暴露伺服器／51 個美國政府單位（SOCRadar、CyberScoop、The Register，12-24 前後發布）：超出 48 小時窗，且 ARTEX 已在 12-03 專文，12-24 PentestCode 文也已延伸引用，屬已知事件重複報導，不寫。
- ServiceNow AI Platform CVE-2026-138442（CVSS 9.3，CISA KEV 12-22）：12-19 日報已收錄，不重複。
- PaperCut 第二波 AI 輔助利用（CSA 研究筆記 12-26）：是攻擊者用 AI 加速利用傳統漏洞，非 AI／Agent 系統本身的資安事件，且主題已被 12-24 PentestCode 文涵蓋，列為觀察。
- 其餘為年終預測、課程、一般 CVE（OpenSign、authentik、Trellix HX、WordPress），與 AI/Agent 無關。
- 未發現新的 MCP／Agent 供應鏈事件（供應鏈查詢 48 小時內無新聞結果）。

toolDegradation：Groundlane 未授權、Exa 402 無額度（No API credits）、Keenable 直接 WebFetch 回 400、WebSearch 結果無 12 月新事件 → firecrawl_search（news，48 小時）+ firecrawl_scrape。
