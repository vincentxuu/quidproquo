產出 35 則信號於 `src/data/daily-signals/2026-11-30.json`。

例外：
- 來源掛掉／抓不到內容（第二層官方 blog 直讀）：Snowflake blog（browser-challenge，UPSTREAM_ERROR）、Palantir blog（web_fetch timeout 60s）、Google DeepMind blog（JS 渲染後無文字內容）、商湯 SenseTime 新聞中心（JS 渲染後無文字內容）。這幾家今日計為「無法確認」，非 0 筆新文章的正常情況。
- 多則候選信號經跨天比對 `seen-signal-urls.txt` 發現與昨日（2026-11-29）已收錄事件重疊（日本 AI 法修正草案、英國國會要求 Anthropic 交 METR 報告、新加坡 MAS agentic 支付沙盒、百度 ERNIE 5.5 Flash、沙烏地阿美收購 HUMAIN 股權、AidenAI 融資、Kaszek 拉美基金），已排除並以其他未重疊的候選補足數量。
