# daily-digest-signals 2026-12-18

- 數量：17 則。非淡日，但第二層官方 blog 直讀只做了一部分（Anthropic、OpenAI、HF blog、the-decoder、Cursor、DeepMind、Adobe 等約 10 頁，非完整 75 頁；Anthropic/HF/DeepMind 列表頁抽不出文章清單）。其餘靠廣域、區域搜尋與 compare 的漏報候選補一手來源。這是覆蓋不足，不是「查過沒有」。
- toolDegradation：Groundlane `web_search` 的 brave/tavily/exa 常 unavailable，實際由 you/keenable/serpapi 回；`web_fetch` 的 deepmind.google 回亂碼、nvidia HF 頁 404。
- 初次 `competitor-feeds.mjs` 失敗（缺 node_modules），已 `pnpm install --frozen-lockfile` 後恢復；快照 17/17 成功。
- 區域：東亞（南韓 AI for All）、拉丁美洲（巴西、墨西哥）、大洋洲（Maincode）、歐洲（MLex）有收；東南亞、南亞、中東、非洲查過，未找到 48 小時內來源可靠且與 AI 直接相關的事件，0 筆。北美由廣域查詢涵蓋。
- 社群：HN、r/LocalLLaMA 查過（結果皆舊）；r/MachineLearning 沒查。
- source-dates：sig-001、006、007 為 HTTP 403，日期靠搜尋結果與 research.perplexity.ai 列表（12/16）；sig-002 無 metadata，日期取自新聞稿頁；sig-009（Omnigent GHSA）日期未確認，標 unverified。已移除 stale：Cursor Agent SDK（10/20）、Cursor voice chat（11/06）、OpenAI Dynamic Weird Machine Programming（12/10）。
- 漏報候選（compare.md 38 條）：多數為非 agent 範圍或未讀原文；未補入的較重要者：Anthropic Economic Index（12/15，超出窗口）、Nvidia 停止對中國出貨合規晶片（Reuters 轉載，未找到一手）、Claude plugin 帳號連接（未讀）、Google Flow agent（未讀）。下次可補。
- 未收：Nemotron 3.5 Decision（僅 Dataconomy，HF 頁 404）、Sabi-Noema-1.5、Okta MCP CVE-2026-135413、Agentica CVE-2026-154724（皆僅 C 級或部落格來源，沒找到官方 advisory）、Doppel $150M（12/15，超出窗口）。
- 官方網域：Perplexity 主來源改用 perplexity.ai blog，check-sources 0 問題。
