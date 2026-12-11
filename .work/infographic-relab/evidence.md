# infographic-relab 查證紀錄（2026-12-11）

## 來源與讀取程度
| 來源 | 讀取 | 工具 | 用在 |
|---|---|---|---|
| relab.cc/blog/資訊圖表/ | ✅ 全文 | curl（Groundlane web_fetch 對 relab.cc 300 秒無回應，降級） | 五法則原句、六種目的、323%/25%/17% 無出處 |
| relab.cc/blog/懶人包/ | ✅ 全文 | curl | 懶人包定義、六步、境外資金 20%→4%、智慧城鄉、讀冊流程圖「想從中觀察使用者的行為是否會被影響」 |
| relab.cc/blog/圖表製作攻略/ | ✅ 全文 | curl | 六種視覺化方式、八大圖表功能、三套選圖法、華頓 68%→97%、50%／70–80%、文末參考 Merieb & Hoehn、McCabe & Castel、Levie & Lentz |
| relab.cc/about/ | ✅ | curl | 「我們10歲了」、三個價值 |
| 倡議家 2021-02-18 ubrand.udn.com/ubrand/story/12117/5257650 | ✅ 全文 | curl | 2011 六個大學生、2014 選舉遊戲、2016 立委衝啥毀、2019 數據百閱 100 組雙封面、展覽翻牌、2012 癌症報告改單色引句、中立引句（前半是記者敘述，後半「這也是我們一直小心不要犯到的錯誤。」才是劉又瑄） |
| 靛花 2023-12-12 tienfa.tw | ✅ 全文（facet-orgs 原標 🟡 前段，本次讀完） | Groundlane web_fetch | 三類工作、OOOPEN Lab 用戶、內部計畫無 KPI 引句、速配城市 前 5 城市 |
| Shopping Design 2025-03-11 post/view/11712 | ✅ 全文 | jina read_url（Groundlane 與 firecrawl 被導到廣告頁 13990） | 14 年、兩個問題、中信「100 種老後人生哲學」、2023 推出 OOOPEN Lab、小規模行銷測試、新普利反差萌「大量自然流量」無數字、AI 段 |
| transform.tw 2018-11-25 | ✅（搜尋結果含完整 Q1–Q6） | Groundlane web_search | 「喜歡設計有趣的實驗來驗證作品的溝通成效」 |
| TeSA 2017 書摘 tesa.today/article/1659 | ✅ | curl | 2017-08-22 時報出版、2011 成立、成軍五年、客戶名單含台積電、環保署、端傳媒、關鍵評論網 |
| ooopenlab.cc | ✅ 首頁 | curl | 10 分鐘、25 款模組、100+ 範本、AI 與你共創測驗內容 |
| Chabris & Kosslyn 2005 PDF | ✅ 全文 | curl + pdftotext | "Levie and Lentz (1982) surveyed 46 experiments ... In one case ... 323% better"；"truly irrelevant illustrations had a minimal effect (5%" |
| aviz.fr/blinded | ✅ | curl | 四次重做、N = 623、"text with chart appeared to be no more persuasive – and sometimes less persuasive" |
| Tal & Wansink 2014/2016 | 🟡 摘要（SAGE 付費；SSRN 下載被擋；HAL 版 Dragicevic PDF 被擋） | Groundlane search、curl SSRN/HAL | 68%→97% 歸屬：PSI 2024 投影片與 2014 部落格轉載 HBR 圖都標 Tal & Wansink；正文寫「一般歸給」，不寫成直接讀過 |

## 本次核對修正
- 中立引句：初稿把記者敘述「更容易直接、主觀性影響一個人」當劉又瑄引句 → 改成記者敘述＋劉又瑄原句。
- 「幫台積電做 CSR 報告」只見於簡中轉載（knowcat，非一手）→ 改為 TeSA 客戶名單。
- 鮮乳「五個玻璃杯」數量只來自站內 skill 筆記 → 改「一排」。
- 「轉向／重心」無證據顯示全公司接案比重改變 → tldr 與開頭改為「新開的業務是互動測驗」。
- 作品集標籤統計（本機 list.json 210 件）來源頁是 JS 載入，無法回原頁核對 → 不用。

## toolDegradation
- Groundlane web_fetch relab.cc：300 秒無回應 → curl（一般瀏覽器 UA）。
- Shopping Design：Groundlane／firecrawl 被導向廣告頁 → jina read_url 取得正文。
- relab.cc/page-data JSON：Mod_Security 擋；作品集資料不在 static query。
