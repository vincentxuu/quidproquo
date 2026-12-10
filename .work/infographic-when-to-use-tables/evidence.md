# evidence：什麼時候該用表格，不要畫圖（infographic-when-to-use-tables）

2026-12-10 讀取。全文存 scratchpad（/private/tmp/claude-501/s/118061649498/scratchpad/tables/），不進 repo。

## Meyer, Shinar, Leiser 1997（Human Factors 39(2):268–286）✅ 全文
- 取得：SAGE 付費頁只有摘要；Groundlane web_fetch 對 thefreelibrary 回 browser-challenge；curl 回 5.6KB 挑戰頁；firecrawl scrape 成功取得全文（約 10,600 字，表 1 數字被網站省略，正文數字完整）。
- 實驗一：60 名工業工程三年級大學生；IBM PS/2 單色 CRT；表、折線、長條；資料固定 3 系列 × 5 天（"Flowers Sold"）；五種任務：讀精確值、同系列跨 x 比較、同 x 跨系列比較、讀趨勢、找最大值；語音觸發計時。"Reaction times for all tasks were faster for tables than for the other displays." 準確率："accuracy for tables was equal to or better than the accuracy for the graphic displays"；讀精確值沒收準確率。跨系列比較：折線 84.7%、長條 90.5%、表 91.4%。練習效果：表格 RT 4.07→3.44→3.32 s 下降最多。
- 實驗二：20 名大學生；重寫高解析繪圖程式、依 Kosslyn 1989 建議改圖（兩側 y 軸、折線加線型）；2 或 4 系列 × 3/5/7 個 x。"The results for Experiment 2 replicated the findings of Experiment 1 closely." RT 表 3.76 s、長條 4.66 s、折線 5.07 s；正確率 94.2%、92.1%、84.4%。趨勢任務差異最小（"marginally significant"）。系列數 2→4：表 3.5→4.02 s、折線 4.45→5.7 s。
- 解釋："the relative disadvantage of the graphs may be attributable to the need to study the legend"；"the study of visual displays of quantitative information is largely the study of visual search"。與 Schutz 1961 的差別：Schutz 單系列、無圖例。
- 作者自己的限制："although the results of our experiments showed a clear advantage of tables over graphs, we chose to present the results throughout the paper in graphs"；"for communication purposes, graphs might be preferable"；只量速度與正確率，不量偏好。
- Gelman 等 2002 的批評（轉述 Meyer, Kuskin & Gopher 1999 的論點）：資料只有 3×5、數值結尾都是 0 或 5、題目沒用到圖的組織優勢。Meyer 1999 原文未讀，正文標「Gelman 等人轉述」。

## Katsarava & Gaschler 2025（SN Social Sciences）✅ 全文
- 取得：Groundlane web_fetch link.springer.com HTML 全文。
- 實驗一：招 218 人，排除 28，N=190，FernUniversität Hagen 遠距大學生（年齡 M=33），線上約 20 分鐘；每人看 2 張折線＋2 張表（Excel 製，2011–2018 八年，冰川、海溫、CO2、海平面；拉丁方平衡）；標籤組 vs 無標籤組。判斷上升或下降。正確率圖 90.53% vs 表 85.79%，F(1,188)=3.13, p=.08；RT 有標籤組圖 17.98 s vs 表 23.44 s；確信度圖較高（4.51 vs 4.29）。
- 實驗二：N=206；預測 2023 年值。圖的預測較極端、較接近線性外推（有標籤 d=0.291、無標籤 d=0.335），四個資料集中各兩個達顯著。有標籤組 RT 無顯著差（39.44 vs 42.80 s），無標籤組圖較快。
- 作者："Our findings are incompatible with studies indicating either the superiority of tables compared to graphs or no difference between these formats (Carter 1947; DeSanctis 1984; Meyer et al. 1997)."；也提到表格可能有利於準確理解數值、Benbasat & Dexter 1986 主張兩者並用（未讀原文，正文不用）。

## Gelman 2011（JCGS，預印本 2009-10-28）✅ 全文
- 網址 sites.stat.columbia.edu/gelman/research/published/tables4.pdf。
- "this article presents a series of criticisms of graphical methods in the voice of a hypothetical old-school analytical statistician"；"Although this originated as an April Fool's blog entry (Gelman, 2009a)"；"if graphs really are so wonderful and underused in applied statistics (as I in fact believe)"。
- 反話：四位有效數字、照軟體預設、用全大寫程式變數名、用 Excel 3D 彩色長條、第二 y 軸。
- 半真半諷的正面論點：經濟學期刊標準化表格 "allows the expert readers ... to find and evaluate the key results ... without having to figure out new sorts of displays"。
- 期刊討論稿（Wainer、Friendly、Wills 等）未讀，正文不引用。

## Gelman, Pasarica, Dodhia 2002（Am Stat 56:121–130）✅ 全文
- JASA 2000 年 3 月號 72 張圖、60 張表；把七張代表性表格改成圖。"tables are best suited for looking up specific information, and graphs are better for perceiving trends and making comparisons and predictions"；"If precise values are needed along with a visualization ... these values may be displayed as quantitative labels on a graph"；"Tables are more effective if the goal is to read off exact numbers"；結論 "graphs require a larger initial investment of effort than tables"。Feliciano 等人反諷：研究圖較好卻用表呈現結果。

## Few 2005 白皮書 ✅ 全文
- "neither is better than the other—they are simply different"；"Tables work best when the display will be used to look up individual values or the quantitative values must be precise. Graphs work best when the message you wish to communicate resides in the shape of the data (that is, in patterns, trends, and exceptions)."；六步驟第 2 步 "Determine if a table, graph, or combination of both is needed"。

## Muth 2019 Datawrapper ✅ 全文
- 查值、精確數字做決定、讀者已有直覺的資料（年齡、飲料容量）、兩向比較（"In a table, you offer both. However, consider that readers will need to do some maths in their heads"）、排名（"Visualizing ranks might support that false reading"）。改善：表內長條只放最重要欄、熱度圖、走勢小圖各自 y 軸不能互比、可搜尋可排序。

## 沒用的
- Vessey 1991 認知契合：原文未讀，只經 Katsarava 轉述 → 正文不單獨引用。
- Take your Time 2024：只有資料集摘要 → 不用。
- Benbasat & Dexter 1986：未讀 → 不用。
