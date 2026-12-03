產出 `src/data/daily-signals/2026-12-04.json`，30 則信號。

例外：
- 第二層官方 blog 直讀中，以下來源單次請求失敗或逾時，未逐一走完整 fallback 鏈重試（視為該來源當日無法確認，非 Groundlane 整體失效）：Snowflake blog（browser-challenge）、Writer blog（Bad Gateway，後續重試成功但無 48h 內新文）、Palantir blog（browser-challenge）、DeepMind blog（JS 空頁）、x.ai/news（重定向到 spacexsi.com，內容為舊文）、MiniMax news（重定向到 minimax.cn，無法擷取列表）、Tencent newsroom／DeepSeek news（頁面本身無 48h 內更新）。
- 社群層（HN／Reddit）三組查詢皆為舊討論串，0 筆收錄，符合「查無合格事件 = 0 筆」。
- 全球區域矩陣 8 組皆已查詢；東南亞、南亞、中東、非洲、拉丁美洲 5 組查無 48h 內合格事件，0 筆為正確結果；東亞與大洋洲各收錄 1 則 region-news。
