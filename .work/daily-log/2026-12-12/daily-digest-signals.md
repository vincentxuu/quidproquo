# daily-digest-signals 2026-12-12

- 數量：13 則。查過後合格的就這些（含 compare 補進 2 則漏報），不是搜尋壞掉；但覆蓋有缺口，見下。
- toolDegradation：Groundlane `web_search` 多數 query 只有 keenable/brave/exa 回應（tavily、serpapi、linkup 等 unavailable）；功能正常，未降級到後面幾層。
- 覆蓋缺口（須誠實記錄）：第二層官方 blog 約 75 個列表頁只抓了 anthropic.com/news、openai.com/news、huggingface.co/blog、GitHub trending（Groundlane 抽取只回極少內容，OpenAI 還走 browser fallback），其餘未逐頁直讀；改以 compare.md 的漏報候選與官方網域搜尋補強。下次要把第二層補完整。
- 全球區域 8 組都查過。非洲、日本當天無合格事件（非洲 Tuner $1.5M 為 12/6 公告、SARB 論文 12/7，超出窗口）。
- 刻意排除：F5 AI Guardrails SSRF（CVE-2026-144435，CISA KEV 12/9，超出 48h）、Runlayer/Rogo/Exa/Conduct/Gemini agent（已在 12-11 收錄）、Viktor $100M（12/7）、WhatsApp 移除第三方 agent（僅 C 級來源）。
- source-dates：sig-001/002/004/005 頁面無 metadata（not-found），日期以搜尋結果顯示的頁面日期為準；sig-007 BBC 403（fetch-failed）。
- compare.md 其餘漏報候選（AlphaFold Kinome、OpenAI 暴力風險介入、Midjourney V9、Qwen-SVG、Time 人物等）未逐一補，視為本日未評估。
- 圖解：不適用（本 routine 只產 JSON）。
