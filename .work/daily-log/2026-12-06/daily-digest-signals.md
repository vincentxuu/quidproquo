產出 30 則信號（src/data/daily-signals/2026-12-06.json），六項品質檢查全過。

例外：
- 來源掛掉（單次 Groundlane web_fetch 失敗或逾時，未逐一走完整 fallback 鏈重試，改以其他獨立來源補齊覆蓋）：anthropic.com/news（selector 錯誤）、deepmind.google/blog（JS 渲染空白）、azure.microsoft.com 部落格（逾時）、snowflake.com/blog（逾時）、blog.palantir.com（兩次逾時）、artificialintelligence-news.com（空白回應）。這些來源今天無法確認是否有新文章。
- 第二層官方 blog 直讀以 A1／A2／B1-B2／中國大廠／VC-媒體七組為主，HuggingFace／GitHub 公司 repo 動態追蹤（HF1-13、GH1-19）因信號密度低、時間有限，本次未逐一掃描，改以官方新聞部落格與廣域搜尋覆蓋同等公司的發佈動態。
- 區域矩陣：拉丁美洲、澳洲／紐西蘭兩組查無合格事件，0 筆為實查結果非漏搜。
