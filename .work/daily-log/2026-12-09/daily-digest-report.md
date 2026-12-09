# daily-digest-report 2026-12-09

本機補跑（雲端 routine 因用量上限未執行），12/09 晚間台北時間組稿。產出 `src/content/posts/daily/2026-12-09-ai-agent-daily.md` 與 `-en.md`（series order 116，接續 12-08 的 115），主題：agent 的約束搬到 context 之外（WAG、Formal、White Circle、Arxiv 三篇、ClickFix／Unit 42）。

- 上游閘門：arxiv digest、github digest、signals JSON 三項皆在；14 篇 Stage 1（zh）全數列入「今日 Digest 一覽」；benchmark 當日無合格事件（Booz Allen Cyber Defense Index 以一般條目放在模型段）。
- Signals：42 則全掃過，relevance ≥ 0.8 的 sig-001～012 全數提及；11 個 category 都有處理。
- 區域補掃（Step 4e）：Groundlane `web_search` 查台灣、日本、歐洲三組（day）。歐洲收 Bundeskartellamt 12/8 AI agent 工作報告（讀 EuropaWire 全文；bundeskartellamt.de 原頁 `web_fetch` DEADLINE_EXCEEDED，僅列為參考連結）；台灣、日本搜到的是活動回顧與二手整理，未收錄，文中已註明。
- 一手來源重讀：WAG（claude.com）、Microsoft "AI safety can't wait"、OpenRouter State of AI 2026、Cursor changelog、Interoperable Context 公開信。Microsoft 部落格未讀到 signals 寫的「把 agent 當內部威脅治理」，正文改用部落格原文的「隱瞞、誤報行動」。
- toolDegradation：無。Groundlane `web_fetch` 一次回 HTTP 500（container not listening），單發重試成功。
- 圖解：1 張分層圖（agent 的五道約束＋剩餘風險），中英同座標。
- 排除：Mecka（機器人訓練資料融資，與 agent 無直接關係，為控制篇幅省略）。
- Coding Agent 小節標題不用「賽道」（check:tw WARN）。
