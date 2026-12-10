# evidence：先寫讀者要做的判斷，再選形式（order 4）

日期：2026-12-10。研究筆記沒有 Kim & Heer 2018 與 Quadri & Rosen 2022，本篇自己補讀全文（curl＋pdftotext，存 scratchpad/order4/）。Saket 2019 筆記已 ✅，這次重讀結果與建議段。

## 本次補讀（✅ 全文）

- Kim & Heer 2018, EuroVis, https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf
  - MTurk，分析 1,920 人（招募 1,943），12 種編碼 × 4 任務（Read Value、Compare Values、Find Maximum、Compare Averages）× 24 種資料分布。
  - 摘要："colored scatterplots (with positionally-coded quantities and color-coded categories) perform well for comparing individual points, but perform poorly for summary tasks as the number of categories increases."
  - 4.2.2："For summary tasks, dot plots with Q1:size ... outperformed other encodings using position channels ..., even though size is known to be less effective than position channels for value comparison tasks."
- Saket, Endert, Demiralp 2019, TVCG, https://arxiv.org/pdf/1709.08546
  - 203 人招募、180 人完成，MTurk，5 種圖（表、折線、長條、散佈、圓餅）× 10 任務，5–34 個資料點，靜態圖。
  - Retrieve Value：Table, Pie, Bar 比 Scatter、Line 快；Bar/Table/Pie 比 Line 準（圓餅有數值標籤）。
  - Find Extremum：正確率無顯著差；Bar 比 Table、Pie 快。
  - Compute Derived Value：Table 比 Bar、Scatter、Line 快。
  - 建議 G3："Use scatterplots for finding anomalies"；G4："Avoid line charts for tasks that require readers to precisely identify the value of a specific data point"；G5：相關任務避免表與圓餅。
  - 限制：只對 5–34 個標記的靜態圖成立。
  - 偏好不等於表現：Cluster、Distribution 任務受試者偏好表與長條，但它們不是最有效的。
- Quadri & Rosen 2022, TVCG（arXiv 2107.07477）
  - 4.1 "Visualization Effectiveness Is Task-Dependent"："there is no single visualization that is suitable for all situations."
- Datawrapper, Muth 2019（Groundlane web_fetch 全文）："Tables are great for showing ranks. Ranks are special numbers: 1 doesn't mean half as good as 2, but 'somehow better'. Visualizing ranks might support that false reading."；"Use tables if precise numbers are important."；"Tables work better than charts if your readers should compare data in two directions."

## 沿用研究筆記 ✅

- Cleveland & McGill 1984（seg-A S1）、Heer & Bostock 2010（S2）：一句結論，細節留論文導讀。
- Davis et al. 2024（S5）："the effects of variance across individuals can dwarf the mean effects of chart type"（109 人）。
- Few 2005 白皮書（new-a11y T-1）。
- Katsarava & Gaschler 2025（T-12）：趨勢判斷圖 vs 表正確率不顯著，圖較快、信心較高。
- Zacks & Tversky 1999（facet-papers F4）：長條→比較、線→趨勢。
- Lupi 2017 PRINT（facet-essays-videos）："a couple of pictograms and a few big numbers"。
- 霞が関ポンチ絵（facet-world-asia A25，Togetter／はてな，輿論）。

## 例子資料
文中五個模型三季分數是虛構示範資料，正文已標明。
