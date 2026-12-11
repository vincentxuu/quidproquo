# daily-digest-pricing 2026-12-12

今日無定價變動，未產出。

- 候選與排除：
  - OpenAI GPT-6.2 Sol/Astra Ultrafast「降 50%」（ai.gotry.io 12/11）：官方 pricing 頁顯示是 3x 促銷倍率（至 2027-02-28），12/5 起已公開，不是新變動，屬資料集記錄延遲。
  - OpenAI GPT-5/o3 系列 12/11 shutdown、自助微調 12/15 提前：已分別由 2026-11-16、2026-12-03 的 pricing 文章涵蓋。
  - GPT-6.3 Astra 上架（$8/$40，同 6.2 Astra）：屬新模型，交 model-card routine，非調價。
  - Gemini Transcribe 1/Live 1：新模型定價低於前代，非既有模型調價，無官方頁二次確認，跳過。
  - Gemini omni-1.1-flash 路由（12/10）：類型同 12/11 已寫的 gemini-4-argon，利基，跳過。
  - Anthropic：Opus 4.5 退役 2027-01-22 為舊公告，無新變動。
  - 第三方託管商（Fireworks/Together/Snowflake/Makora 等）與 Alibaba/Tencent/NVIDIA 的聚合站價格：單一聚合來源、多為 spot 上下跳動，無官方確認，不滿足 Step 4d。
- toolDegradation：Groundlane MCP 一開始未載入，先用 Exa（web_search_exa）發現候選；ToolSearch 載入 Groundlane 後改用 web_search／web_fetch 做官方頁確認。
- 4c 抽查 OpenAI 定價頁（developers.openai.com/api/docs/pricing、deprecations），其他廠商頁未逐一抓取。
