# 查證紀錄：infographic-datawrapper-flourish

2026-12-11。抓取方式：Groundlane web_fetch（前兩次成功，之後 web_fetch／web_search 連續 300 秒無回應逾時）→ 改用 Keenable keyless API 搜尋＋本機 curl 抓頁（純文字快照存 `snapshots/`）；Flourish 說明中心（Zendesk）curl 被挑戰頁擋，改用 Groundlane web_fetch（browser fallback）成功。toolDegradation：Groundlane 逾時 → Keenable＋curl。

| 正文主張 | 來源 | 讀取 | 結論 |
|---|---|---|---|
| 直條／橫條圖軸最小值不能大於零；引 Pandey 等 2015；三個替代（點圖、折線、差值） | Datawrapper Docs, Why our column and bar charts start at zero（Last updated 2021-03-23）snapshots/zero.txt | 全文 | Confirmed |
| Lorenz：「we never have and we never will」 | dirkmjk 2016-10-23（引訪談，via 連結）snapshots/dirk.txt | 全文 | Confirmed（二手引述；正文不寫訪談年份） |
| 除散布圖外沒有軸標題選項；三點理由；替代做法 | Datawrapper Docs, axis labels snapshots/axislabels.txt | 全文 | Confirmed |
| 不提供分頁／下拉；Archie Tse 引言；explanatory 定位 | Datawrapper Academy, Our explanatory approach snapshots/explanatory.txt | 全文 | Confirmed |
| 發散式堆疊長條 2018-03-06 決定不做（for now）；兩前提；人口金字塔例外；中立各算一半的批評 | Muth & Aisch 2018 snapshots/diverging.txt＋Groundlane 全文 | 全文 | Confirmed |
| 桌機折線／圓餅／甜甜圈預設直接標註；手機圖例在上 | Muth 2022 text-in-data-vis snapshots/text.txt | 相關段 | Confirmed |
| 色盲檢查 2018-02-05 上線；三種色覺異常；約 1,200 張中約 9% 有問題 | Aisch 2018 colorblind-check snapshots/colorblind.txt | 全文 | Confirmed |
| 自動深色模式、自有對比演算法；免註冊 | datawrapper.de/dark-mode snapshots/dark.txt | 全文 | Confirmed |
| 2026-10-14 完整鍵盤操作、chart explorer、螢幕閱讀器 | keyboard-navigation 文 snapshots/keyboard.txt | 前段 | Confirmed |
| 雙軸圖：2018-05-08 原文；2026-07 更正段、Business 方案、金融業例 | dualaxis snapshots/dualaxis.txt | 全文前段＋更正段 | Confirmed |
| 雙軸圖新指南 2026-07-23；「只在單位不同時用」 | dual-axis-charts-guide snapshots/dualguide.txt | 前段 | Confirmed |
| 2025-12-22 官網改版：深色模式、無障礙、PowerPoint 匯出放前面 | new-website-launch snapshots/website.txt | 全文 | Confirmed |
| 2012 一張圖要數小時；ABZV 初期經費；2012-02-23 測試版 | Lorenz 2022 beta anniversary snapshots/beta.txt | 前段 | Confirmed |
| 團隊超過 30 人、多數在柏林；Kokkelink 共同創辦人兼共同執行長；Aisch 共同創辦人負責產品設計與開發 | about-us snapshots/aboutus.txt；website.txt 作者欄；colorblind.txt 作者欄 | 全文 | Confirmed（「多數在柏林」依成員介紹） |
| Flourish 2022-02-02 加入 Canva；私人作品免費、Personal 方案停收新客；Canva 外掛；Kiln；2018 上線；想讓非工程師做動畫互動敘事 | Clark 2022（Groundlane 全文） | 全文 | Confirmed |
| Robin Houston 為共同創辦人 | duncanclark.net（Keenable 摘要：「I cofounded Flourish in 2016, with Robin Houston」） | 摘要 | Confirmed（摘要是作者本人自述頁原句；未另抓全頁） |
| 2025-04-11 Start with data（pattern matching、scoring algorithms、Beta）；Canva 內外掛改版、Canva 帳號登入 | start-with-data snapshots/startdata.txt | 全文 | Confirmed |
| 2025-11-17 方案重整：Presenter 只透過 Canva Business；圖片下載歸 Presenter；新作品發佈後可被任何人複製；進階範本（3D Globe、Marimekko…）免費 | Presenter plan FAQ（Groundlane，更新於 2025-11-18） | 前 6k 字（全 6.5k） | Confirmed |
| Flourish 軸最小／最大可自訂，未提長條圖例外 | Flourish 說明中心 axes 文（Groundlane browser） | 全文 | Confirmed |
| 6–8 色、重要上色其他灰 | Flourish 2023-11-15 color pitfalls snapshots/fl_color.txt | 前半 | Confirmed |
| 無障礙功能；不做整體 WCAG AA 認證 | flourish.studio/accessibility snapshots/fl_a11y.txt | 前半 | Confirmed |
| Assistant：自然語言改樣式、檢查無障礙、改動可見可復原、Powered by Claude | flourish.studio/product/ai-assistant snapshots/assistant.txt | 全文 | Confirmed |

作者判斷（正文寫成主張、不加但書）：預設值理由綁讀者；Datawrapper 往簡報／報告使用者靠近（依據：PowerPoint 匯出、金融業雙軸圖）；Flourish 重心往 Canva 使用者移動（依據：Presenter 方案、Canva 外掛）；三種放法分類。

刪掉的未查證內容：facet-orgs「44 人併入」（找不到一手來源，未用）；Adam Frost 2021 長條間距比較（第三方且舊，未用）；「新聞編輯部最常用」改為「常用」；Kiln 所在地未寫。
