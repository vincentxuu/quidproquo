# 查證紀錄：infographic-ft-visual-data（2026-12-11）

原始檔快照：`.work/infographic-ft-visual-data/src/`（chart-doctor root README、visual-vocabulary README、海報 en／繁中／FT4Schools PDF 與 pdftotext 轉文字、visual-vocabulary-templates README）。GitHub 中繼資料用 `gh api` 即時查。

## 工具與降級
- Groundlane web_fetch：ft.com 全部回 403（CG000 安全驗證）；GIJN 回 browser-challenge；PMC 回 403。toolDegradation → firecrawl_scrape（ft.com 專欄、ft.com 影片逐字稿、GIJN、Pew、PMC 摘要皆成功讀全文）。
- ig.ft.com/science-of-charts 付費牆（firecrawl 被導到訂閱頁），正文未採用。

## 逐條
| # | 主張 | 來源 | 讀取 | 判定 |
|---|---|---|---|---|
| 1 | 2020-03 Burn-Murdoch 畫各國確診軌跡圖，原本只想放追蹤頁，反應大到「data visualisation is essentially going to be the language of the pandemic」 | Eye 2021 Walters 訪談 | ✅（前段，後段付費） | Confirmed |
| 2 | 橫軸「確診滿 100 例後的天數」、縱軸累計確診；第一版 ggplot2 | GIJN 2025（Duggal） | ✅ 全文 | Confirmed |
| 3 | Alan Smith：Head of Visual and Data Journalism；前 ONS head of digital content；OBE（2011）；How Charts Work 作者 | ft.com/alan-smith（Exa 摘要含作者簡介全文）、O'Reilly 書目頁 | ✅ | Confirmed |
| 4 | 2015-09 加入 FT 任 Data Visualisation Editor、2019-07 起任現職 | LinkedIn（Exa 抓取個人頁） | 🟡 本人頁面，第三方抓取 | Confirmed（本人自述） |
| 5 | 繁中《金融時報首席專家的資料視覺化聖經》商周 2023 | facet-books B19（博客來書目頁 ✅） | ✅ | Confirmed |
| 6 | Burn-Murdoch 2013 進 FT | Eye 2021 | ✅ | Confirmed |
| 7 | 現為 chief data reporter、週專欄 Data Points | GIJN 2025 | ✅ | Confirmed |
| 8 | 團隊約 20 人，一半開發／設計／統計，另一半三群 | Eye 2021 原文 "It's about twenty of us..." | ✅ | Confirmed（2021 當時） |
| 9 | 有持續修訂的樣式指南、D3 重度範本化、請標題編輯一起改圖表標題 | Eye 2021 | ✅ | Confirmed |
| 10 | Visual Vocabulary 2016 起；海報 © 2016–2019；CC BY-SA 4.0 | 海報 PDF 文字 | ✅ | Confirmed |
| 11 | 九類名稱與繁中譯名（離散差異…流向） | 繁中海報 PDF | ✅ | Confirmed |
| 12 | 靈感來自 Graphic Continuum（Schwabish & Ribecca） | VV README；2016 專欄 | ✅ | Confirmed |
| 13 | Pew：63% 美國成人讀得懂散布圖 | Pew 2015 原頁 | ✅ | Confirmed |
| 14 | 脫歐散布圖是 FT 當年 24,000 則推文中表現最好的 | Smith 2016 專欄 | ✅ | Confirmed |
| 15 | README："not an attempt to teach everyone how to make charts, but how to recognise the opportunities to use them effectively alongside words"；全編輯部訓練課核心 | VV README、2016 專欄 | ✅ | Confirmed |
| 16 | 各欄提醒（相關＝讀者假設因果；量＝counted 非 rate；直條 must start at 0；lollipop 不必但最好；部分整體只看大小改用量；地圖只在位置最重要時；面量圖用比率不用總數） | 英文海報 PDF＋繁中海報（「軸線的起始值得為0」「起始值不需要為0」「表達比率╱比值」） | ✅ | Confirmed |
| 17 | 語言版本：en/JP/繁/簡（2018 前）、fr/es（2022-10）、de（2024-03）、FT4Schools（2021-02） | gh api commits | ✅ | Confirmed |
| 18 | Tableau 版（Kriebel 2018）、Power BI 版（Jason Thomas 2018） | Tableau blog、sqljason.com（搜尋摘要）；Tableau Public 頁 | 🟡 摘要 | 只寫「社群做過」，未引細節 |
| 19 | Chart Doctor 專欄頁文章 2016-05 至 2019-03；主題含選舉地圖、互動圖、Marimekko、sonification；Smith 與 Cocco 合寫一篇 | ft.com/chart-doctor（firecrawl 全頁） | ✅ | Confirmed |
| 20 | UNESCO 改圖：2014 受邀、GPI 1＝平等、原軸 0.82–1.12 是軟體預設、改以 1 為中線、轉向加標籤、灰區＝目標、只替未達標上色兩色兩原因、標註、標題與副標／註腳、巴基斯坦成主角、fewer but better、what/how much vs why/so what | Smith 2017-11 專欄全文 | ✅ | Confirmed。原文沒有編號；「七步」是本文依原文順序整理。「直條改橫條」原文是 "re-orient the chart, making the country labels easier to read"，改版終圖已下載檢視（d54bf36c）：橫條、以 1 為中線、軸上方標 "More boys enrolling ← Equality → More girls enrolling"、藍＝女孩吃虧、橘＝男孩吃虧、其餘灰、淡橘底為 UNESCO 目標區；原文 "Simple text labels" 指方向說明，不是逐條數值，正文已照圖修正 |
| 21 | COVID 改版：標題回答問題、標籤移到線上、東亞藍／義大利黑／英美醒目／其他灰、每兩天翻倍參考線與政策標註、幾何不變；"Minimize distraction. Maximize contrast." | GIJN 2025 | ✅ | Confirmed（講座二手整理，GIJN 為記者轉述＋直接引語） |
| 22 | chart-doctor repo 2016 建立，描述 "Sample files to accompany the FT's Chart Doctor column"；README 延伸閱讀含 Cleveland & McGill、ONS/Quartz/Vox 折線不必從 0；"work in progress" | gh api、VV README | ✅ | Confirmed |
| 23 | visual-vocabulary-templates：D3、"starting points for static graphics to be further refined through Illustrator"；2021-06 更新 highlight 與 axis banding 顏色；2025-06 只升 CI Node；README 寫 MIT（GitHub license 欄位空） | gh api commits、README | ✅ | Confirmed |
| 24 | Burn-Murdoch：團隊花很多時間讀學術研究 | FT Professional Q&A（約 2021） | ✅ | Confirmed |
| 25 | Correll 2020：截斷軸誇大，加截斷記號仍在 | seg-D S23 ✅（arXiv 全文） | ✅ | Confirmed（沿用研究筆記） |
| 26 | Ajani 2021：聚焦（顏色＋結論標註）提高寫出故事相關結論；只去雜訊無效 | seg-D S21 ✅ 全文 | ✅ | Confirmed |
| 27 | Franconeri 2021：直接標註取代圖例，來回對照拖慢 | seg-D S20 ✅ | ✅ | Confirmed |
| 28 | Stokes 2022：偏好最多標註；量偏好與 takeaway，非正確率 | seg-D S22 ✅ | ✅ | Confirmed |
| 29 | Borkin 2016：標題被注視最多；未報告順序 | seg-D S25 ✅ | ✅ | Confirmed |
| 30 | 九類分法沒有實驗比較 | 研究筆記全域檢索（seg-A、seg-D、facet-papers 無此類實驗） | — | 依筆記範圍判定；正文寫「沒有實驗比較過」 |
| 31 | Smith 承認分類法有過度簡化風險、作曲家音階比喻 | 2016 專欄（原話針對 Graphic Continuum） | ✅ | Confirmed；正文已寫明是在介紹 Graphic Continuum 時說的 |
| 32 | FT 影片 2020-03-29：log 理由、不要恐慌、不除人口（斜率不變）、軸標籤改成 confirmed positive tests、每兩三四天翻倍 | FT 影片逐字稿全文 | ✅ | Confirmed |
| 33 | Romano 2020 Health Economics：線性 vs 對數，對數組理解、預測較差、政策偏好不同；建議預設線性 | PMC 摘要（firecrawl）＋facet-classics K22（全文，美國成人約 2,000 人） | ✅ | Confirmed |
| 34 | FT 從財經資料慣用對數座標 | Eye 2021 "we were comfortable using logarithmic scales" | ✅ | Confirmed |
| 35 | 鮭魚粉底色 | GIJN 2025 "salmon-pink Financial Times charts" | ✅ | Confirmed |
| 36 | 上表實驗都沒測過中文讀者 | 各論文受試者（Correll／Stokes／Borkin／Ajani 皆英語受試者；Romano 美國） | ✅（研究筆記） | Confirmed |

## 未採用
- 2019 science-of-charts 測驗：原頁付費牆，只有 GIGAZINE／GIJN 二手描述，正文不寫。
- 2026 人事（Dan Clark 任 Visual Storytelling graphics editor、Sam Joiner 任 Editorial Creative Director、Visual and Data desk 招約聘）：Exa 摘要讀到，與讀者「怎麼用 FT 規範」無關，不寫。
