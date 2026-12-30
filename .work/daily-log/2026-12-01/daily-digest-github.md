產出 AI Agent GitHub Digest 2026-12-01（中英雙版）：AG-UI Protocol 凍結 1.0、Plannotator、Google Stitch Skills、n8n Nod、新 MCP server DPOLens；Notable Releases 為 AG-UI 1.0 與 crewAI 1.15.46。

- 圖解：無適合段落（本篇是獨立條目的 trending repo 列表，沒有單一結構可畫）
- toolDegradation：Groundlane MCP `web_search` 自動降到 keenable public endpoint（tavily/brave/you 回報 unavailable），web_fetch 本身正常直連 GitHub 頁面；Firecrawl Alexandria `github-com` provider 在查到 10 個框架的 releases 後額度用盡（billing 提示 22h31m 後重置），改用 Groundlane `web_fetch` 直接讀 GitHub repo 頁與 release 頁完成剩餘驗證
- `gh api` 對未 attach 的 repo（watchlist 13 個框架）全部回 403（session 的 GitHub 權限只開放 vincentxuu/quidproquo、lanefoundry/gatelane），改走 Firecrawl Alexandria `github-com` provider 的 `repositories/releases` capability 取得各框架最新 release；`search/repositories` 端點不受此限制，可直接用
- check:tw 擋到一處：trending repo 條目用了 SKILL.md 範例裡的「技術棧」標籤，被 A 級擋，依既有文章慣例改成「Tech Stack」後過
