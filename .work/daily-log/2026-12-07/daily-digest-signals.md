2026-12-07 signals：收 10 則（<10 的門檻剛好；原因是淡日，非工具故障：週日、12/5–12/6 的新事件本來就少，多數熱門事件已在 12/3–12/6 收過）。

- 數量原因：查過、今天合格的就這些。unverified 比例 4/10（mcpfs、Freehand、MMM-Bench、Egypt 新聞稿；頁面無 metadata 日期，僅 HN 12/5 front 或發布時間為佐）；sig-003/009 的日期取自編輯媒體報導的明確日期（businessmirror 2026/12/06、ITmedia 12/05），標 verified。
- 第二層（官方 blog 直讀）**只抓了縮減版**：Anthropic/OpenAI/HF/Cloudflare/LangChain/Simon Willison 列表頁與 HN front，並讀了各候選的一手頁面；`official-blog-urls.md` 約 75 個列表頁沒有逐一抓完。Anthropic /news 列表頁抓回空內容（extract 移除全文）。
- 區域矩陣 8 組皆已查詢；東亞、東南亞、南亞、歐洲、中東、非洲、拉美、大洋洲中，僅歐洲（UK）、非洲（埃及）有合格事件。東南亞、拉美、大洋洲查無 48 小時內合格事件。
- 未收（查過）：中國公安部網安局「逾 60% 受查 AI 公司訓練資料有問題」（12/6）— 只找到 investing.com（C 級）與二手轉載，無公安部原文，依規則不收；下次可補。Pangram $50M（12/3）、Matters.AI $12M（12/2）、RBI 模型風險指引（12/3）、Anthropic 配速研究（12/4）超出 48 小時。
- 來源檢查：source-dates 無 mismatch／stale；sig-001/002 為 HTTP 403（Guardian、Bloomberg 擋腳本，Groundlane 已讀到 Guardian 頁面日期 2026-12-06）；sig-003 fetch failed。
- toolDegradation：無（Groundlane MCP 全程可用）；Brave provider 多次 unavailable，Groundlane 自動退到 Tavily/Exa。`pnpm install --frozen-lockfile` 成功（腳本需 opencc-js）。
