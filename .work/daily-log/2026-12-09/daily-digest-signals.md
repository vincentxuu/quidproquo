# daily-digest-signals 2026-12-09

本機補跑（雲端 routine 因用量上限未執行），12/09 晚間台北時間執行。產出 `src/data/daily-signals/2026-12-09.json`，42 則 signals。

- toolDegradation：無。搜尋與抓取全程用 Groundlane MCP（`web_search`／`web_fetch`）。第一批 21 個平行查詢有 2 個回 `CONCURRENCY_LIMIT`（queue full），之後降成每批 5–6 個重跑成功，沒有換用其他工具。
- 第二層直讀：Snowflake blog、Replit blog 被 browser-challenge 擋（`UPSTREAM_ERROR`），沒抓到，兩家今天的動態無法確認。Mistral、Cohere、DeepSeek、Kimi、MiniMax 新聞頁、xAI、a16z 等列表頁抓到內容但讀不出日期（JS 渲染），改由廣域查詢與參考源快照兜底。
- competitor-feeds：17/17 個 feed 正常（africa-ai 時間窗內 0 則）。
- source-dates：還剩 2 則 `mismatch`，都是腳本誤判，不是日期寫錯。sig-009（openai.com/index/vulnerability-response-with-ai）和 sig-027（openai.com/index/millennium-expands-openai-access）的頁面沒有 JSON-LD 或 meta 日期，腳本讀到的第一個 `<time datetime>` 是頁尾「Keep reading」裡其他文章的日期（12/05、12/02）。頁首與頁面資料裡的 `publicationDateText` 都是 "December 8, 2026"，openai.com/news 列表也標 Dec 8，所以 publishedDate 維持 2026-12-08。建議之後修 `scripts/source-dates.mjs`，在 openai.com 頁面優先讀 `publicationDateText`，或跳過相關文章區塊裡的 `<time>`。
- 官方網域：`scripts/config/official-domains.json` 的 meta 加上 `meta.ai`（research.meta.ai 是 Meta AI Research 官方站，og:site_name 為 "Meta AI Research"，whois 註冊者是 Meta Platforms, Inc.）。不加的話，Muse Ember 1.1 的 model-release 會被 check-sources 擋。
- 區域覆蓋：東亞（韓國）、東南亞（馬來西亞）、南亞（印度）、中東（阿聯）、非洲（肯亞）、拉丁美洲（智利）、大洋洲（澳洲；另有 Canva Cora）都有收錄。歐洲今天沒找到 48 小時內合格的區域事件（Meta Muse 進歐盟的新聞 12/08 已收）。
- 刻意不收（超過 48 小時）：SGLang 1.0（12/04）、MCP reference servers 2.7.0（12/05）、Upstage Solar Mini 4.5（12/03 發佈）、Alibaba AgentCore 升級（12/02）、Claude Frontier Academy（10/02）、ENISA 成為 CVE TL-Root（12/03）、DOJ AI 起訴指引（12/03）。Interoperable Context（12/07）與 Cursor 多人協作 Cloud Agents（12/07）是前一天漏掉、參考源也有提到，所以補收。
