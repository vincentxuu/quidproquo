# evidence：圓餅、3D 與面積圖示錯在哪（infographic-pie-3d-area）

2026-12-10。全文快照在 session scratchpad（curl＋pdftotext），下列為逐條核對的原文句。

## 取得方式
- curl＋pdftotext：Skau & Kosara 2016、Kosara & Skau 2016、Bailey & Gleicher 2025（arXiv）、Zacks 1998、Saket 2019（arXiv）、Wiederich & VanderPlas 2024、Heer & Bostock 2010、Burns 2021
- Hill 2025（Sage）：Groundlane web_fetch 全文（約 11.8k 字）
- Hill & Imokhai 2025（Sage）：Groundlane 斷線（需重新登入）→ Groundlane 直接 HTTP 無回應 → Exa web_fetch 只給摘要 → firecrawl_scrape 全文（toolDegradation）
- Siegrist 1996：⚪（研究筆記：T&F 付費、無 OA），只用 Saket 2019 轉述，正文標「Saket 等人轉述」，不列參考資料
- Economist 規範：沿用 seg-D ✅ 引句（"Should probably be abandoned in favour of stacked bar if over 4 categories"）
- Cleveland & McGill 1984：只引一句排序結論（細節留給論文導讀），沿用 seg-A ✅

## 逐條原文
- Skau & Kosara 2016：abstract "Both studies point to angle being the least important visual cue for both charts, and the donut chart being as accurate as the traditional pie chart."；Conclusions "Angle is clearly not a significant bearer of information in pie charts"；Table 2 inner radius 100%（thin outline）log error 1.553 最高
- Kosara & Skau 2016：四種變形（exploded、larger slice、ellipse、square），Table 1 log error 1.151／1.236／1.338／1.487／1.570（ellipse 最高）；"The increased error in the exploded pie chart was unexpected … white space between the slices made it harder to estimate the total area"；"We recommend that all such designs be avoided in favor of simple pie and donut charts."；Limitations "stronger effects had we used a more compressed ellipse"；橢圓用直向以「minimize it being read as a 3D pie chart」
- Hill 2025："Forty-two participants were recruited from the Business Analytics MSc at the University of Surrey"；part-whole "mean bias around 1 percentage point for all chart types"；ranking "relative difference between A and B was very small (less than three percentage points); in this case bar charts were clearly the more precise"；"if chart users must be able to rank elements at a percentage point accuracy, then a bar chart is a better choice"；"bar chart is more flexible … may represent a safer option"；"no more than about five or so categories"；slow minority "up to 80 s"、"lack of confidence or familiarity"；"agrees with previous ranking studies"
- Bailey & Gleicher 2025：60 participants（Prolific）；"We did not find that chart type had a significant effect on performance"；anchors 25%、50%；alignment effect small
- Saket 2019："While Pie Chart is comparably as accurate and fast as Bar Chart and Table for Retrieve, Range, Order, Filter, Extremum, Derived and Cluster tasks, it is less accurate for Correlation, Anomalies and Distribution tasks."；轉述 Siegrist："not a significant [difference] between 2D and 3D bar charts in terms of accuracy … take slightly longer … accuracy of perceiving 3D pie charts is significantly lower … probably because some of the slices … are more obscured"
- Zacks 1998 abstract："3D perspective depth cues lowered accuracy. This accuracy disadvantage diminished when a short delay was introduced … about 1 order of magnitude larger … warnings about accuracy decrements due to 3D shading may be overstated"
- Wiederich & VanderPlas 2024：38 participants；"underpowered"；"a far cry from the 3D perspective charts in the original study, which have a fixed angle"
- Hill & Imokhai 2025："almost half of participants' estimates were likely based on … relative height, not area, for all two-dimensional glyphs"；">60%" 大小接近時偏向高度；Table 2 human icon height 63%／58%；"designers … using squares, triangles and human icons explicitly state how quantitative difference has been encoded"
- Heer & Bostock 2010："rectangles with aspect ratio 1 exhibited the worst performance … consistent with the hypothesis that viewers use 1D length comparisons to help estimate area"
- Burns 2021："accuracy for extracting information and generating insights did not differ overall between the two versions"；ISOTYPE "use repetition, not size, to represent quantities"

## 文中自擬
- 流量來源例子（47/24/13/11/5）為示範資料，文中以「假設」引入
- 自我檢查四張圖為虛構情境
