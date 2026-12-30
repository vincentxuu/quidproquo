# daily-digest-signals 2026-12-17

- 數量：15 則（<50，沒有下限）。原因分兩類：
  - 查過了、今天合格的就這些：9 個廣域＋8 個區域＋2 個社群查詢都跑完，一手來源逐則打開確認。
  - 工具降級（要修）：第二層官方 blog 約 75 個列表頁**只讀了 9 個**（anthropic/openai/deepmind/aws/hf/nvidia-dev/mistral/cursor；deepmind 列表頁 JS 空白）。其餘由搜尋與參考源比對補位，沒逐頁掃，可能漏掉中國大廠、GH/HF 組織頁的動態。
- toolDegradation：
  - Groundlane web_search 多數時候 tavily/brave/you/linkup/exa 不可用，由 keenable public／serpapi／browserbase 回應；web_fetch 正常。
  - 第一次執行 `competitor-feeds.mjs` 因沒有 node_modules 報 `opencc-js` 缺失，補跑 `pnpm install --frozen-lockfile` 後正常（17/17 feeds）。
- 日期：Taipei 日期是 2026-12-17（排程在 UTC 12-16 19:33 觸發），窗口取 >= 2026-12-15。
- source-dates：3 則 not-found（Microsoft agent-framework release、Palantir 公告頁、AWS 安全公告），頁面內文有明確日期（Palantir 2026-12-15、AWS 12/15/2026）；Microsoft release 日期取自次級來源，標 verified 但頁面無 metadata。
- 排除：Docker Sandboxes CVE-2026-136998（約 12 月初已揭露，過期）、GPT-6.3 Astra（12-11）、Gemini agent／DeepSeek V4.1 Flash／南韓 AI for All（已在 12-14、12-15 收錄）。
- compare.md 漏報候選已看過，未補：Lyria 4、NYT-Google 授權、Nvidia 停運（12-16 已收）等視為不符範圍或舊聞；Anthropic economic index、OpenAI preserving-human-understanding 未讀原文，下次可補。
- 區域覆蓋：以色列（Meta 禁制令）有收；南韓當天事件已在前一日收錄；東南亞、南亞、歐洲（奧地利 AI Act 主管機關、MEP 聲明）、非洲、拉美、大洋洲查過，沒有 48 小時內來源可靠且直接相關的獨立事件，0 筆。
- 圖解：不適用（signals JSON）。
