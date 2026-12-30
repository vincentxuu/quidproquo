# 查證與來源紀錄：Alan Smith《How Charts Work》二手材料導讀（order 35）

日期：2026-12-18～19。文章：`src/content/posts/design/2026-12-10-infographic-smith-how-charts-work.md`／`-en.md`。

**讀取範圍聲明**：沒有讀全書。出版社沒有公開全書正文（僅 O'Reilly 訂閱平台）；只公開 4 頁目錄 PDF 與 8 頁試閱 PDF（含推薦語、目錄、第 6 章樣章 pp. 84–89）。未使用 archive.org 借閱本、Google Books 片段、Scribd/dokumen.pub 等非授權全文。正文所有「書主張」至少對上兩份獨立來源（作者公開訪談／FT 團隊公開 README／出版社目錄與樣章／書評）；只有單一來源的句子寫明「某書評說」。

## 1. 子題清單

1. 書的書目、作者、版本（英／繁中／日文）與章節結構。
2. 書的核心主張與作者自己的公開說法（何謂 Visual Vocabulary、為什麼是「文法」與「微型故事」）。
3. FT 的 Visual Vocabulary 從哪裡來：Graphic Continuum 的影響、編輯部訓練需求、九類關係的分類邏輯。
4. 書裡怎麼講一種關係：核對出版社公開的第 6 章樣章（相關係）與評述。
5. 後來的研究修正了什麼：九類分法、基準線、聚焦、圓餅、通道排序、對數座標、中文讀者限制。
6. 今天還值不值得讀、怎麼買／怎麼挑章、書評的批評。
7. 畫面可直接用的九類選圖表與讀者今晚動作。

## 2. 來源表

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| S1 | Pearson 官方目錄 PDF（`pearson_toc.pdf`，4 頁） | 2022 | 出版社一手中繼資料 | ✅ pdftotext 全文（推薦語＋18 章目錄） | https://www.pearson.de/media/muster/toc/toc_9781292342801.pdf |
| S2 | Pearson 官方試閱 PDF（`pearson_ext.pdf`，8 頁：推薦語、目錄、第 6 章 pp. 84–89） | 2022 | 出版社一手正文樣章 | ✅ pdftotext 全文（第 6 章逐頁閱讀） | https://pearson.de/media/muster/ext/9781292342801.pdf |
| S3 | Financial Times Visual Journalism Team, Visual Vocabulary README | 2016– | 作者團隊一手公開文字 | ✅ curl 全文（22,912 bytes；前言、九類說明、圖型清單） | https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md |
| S4 | Smith, A. (2024-05-16), "Start With the Charts", Stats + Stories Episode 327 | 2024 | 作者本人訪談（逐字稿） | ✅ curl 全文（28,961 字元；相關段落逐句核對） | https://statsandstories.net/economics1/start-with-the-charts |
| S5 | Smith, A. (2016-04), "Six questions with… Alan Smith", Visualising Data（Andy Kirk 訪談） | 2016 | 作者本人訪談 | ✅ curl 全文 | https://visualisingdata.com/2016/04/six-questions-alan-smith |
| S6 | Schwabish, J. (2014-09-09), "The Graphic Continuum: A Poster Project for Your Office" | 2014 | 前作作者一手說明 | ✅ curl 全文 | https://policyviz.com/2014/09/09/graphic-continuum/ |
| S7 | Power of BI (2023-02-05), "How Charts Work: Understand and Explain Data with Confidence by Alan Smith" | 2023 | 書評（二手） | ✅ Groundlane web_fetch 全文 | https://www.powerofbi.org/2023/02/05/how-charts-work-understand-and-explain-data-with-confidence-by-alan-smith/ |
| S8 | Greatest Hits Blog (2025-10-21), "How Charts Work – Alan Smith" | 2025 | 書摘／書評（二手） | ✅ curl 全文 | https://greatesthitsblog.com/how-charts-work-alan-smith/ |
| S9 | Goodreads 書目頁（含出版社書介） | — | 通路書目＋出版社文案 | ✅ curl HTML（書介段全文） | https://www.goodreads.com/book/show/63127668-how-charts-work |
| S10 | 城邦讀書花園《金融時報首席專家的資料視覺化聖經》書目頁 | 2023 | 繁中版出版社書目 | ✅ curl 全文（出版日 2023-06-01、吳慕書譯、320 頁全彩、目錄） | https://www.cite.com.tw/book?id=96171 |
| S11 | ダイヤモンド社《フィナンシャル・タイムズ式 図解の技術》書籍頁 | 2023 | 日文版出版社書目＋目次 | ✅ curl HTML 全文（2023-03、304 頁、譯者、70 多範例文案、章節細目） | https://www.diamond.co.jp/book/9784478117101.html |
| S12 | Books.com.tw／金石堂《金融時報首席專家的資料視覺化聖經》書目 | 2023 | 繁中版通路書目 | ✅ web_search 回傳書目頁全文（翻譯 TOC、320 頁、2023-06-03）；另以 S10 一手城邦頁核對 | https://www.books.com.tw/products/0010957650 ；https://www.kingstone.com.tw/basic/2800000109199/ |
| S13 | Correll, Bertini, Franconeri (2020), "Truncating the Y-Axis: Threat or Menace?" CHI | 2020 | 實證研究 | ✅ 研究筆記 seg-D S23 已核（arXiv PDF） | https://arxiv.org/pdf/1907.02035 |
| S14 | Ajani et al. (2021), "Declutter and Focus", IEEE TVCG | 2021 | 實證研究 | ✅ seg-D S21 已核（NSF PDF） | https://par.nsf.gov/servlets/purl/10350268 |
| S15 | Franconeri et al. (2021), "The Science of Visual Data Communication: What Works", PSPI | 2021 | 實證綜述 | ✅ seg-D S20 已核（作者上傳 PDF） | https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf |
| S16 | Hill (2025), "Are pie charts evil?", Information Visualization 24(1) | 2025 | 實證研究 | ✅ seg-A S13 已核（42 人招募、36 人分析；商業分析碩士生） | https://journals.sagepub.com/doi/full/10.1177/14738716241259432 |
| S17 | McColeman, Yang, Brady, Franconeri (2021), "Rethinking the Ranks of Visual Channels", IEEE TVCG | 2021 | 實證研究 | ✅ seg-A S4 已核（49 人；記憶重現 2/4/8 個值） | https://arxiv.org/pdf/2107.11367 |
| S18 | Romano, Sotis, Dominioni, Guidi (2020), "The scale of COVID-19 graphs affects understanding, attitudes, and policy preferences", Health Economics 29(11) | 2020 | 實證研究 | ✅ 已在系列 order 39 與 seg-* 核過（PMC 全文） | https://pmc.ncbi.nlm.nih.gov/articles/PMC7461444/ |

未採用的候選：
- FT 2016 Chart Doctor〈Simple techniques for bridging the graphics language gap〉：curl 直接回 403；Wayback 2020 快照只抓到付費牆頁面（`ft2016_wayback.txt` 只有訂閱文案，無正文），不拿它當直接引文來源。改用 README（S3，直接寫明 Graphic Continuum 與訓練定位）與 S4、S5、S6。
- Scribd、dokumen.pub、Google Books、pageplace 試閱：非授權或片段，不讀不用。
- 日本 Amazon 個人評論（「応用的な使い方がわからない」）：個人書評無法核對評論者身分，不當來源。

## 3. 子題發現

### 3.1 書目、作者、版本、結構

- S1 目錄（18 章、兩部）：Foreword；1 Why you need this book；2 Why charts matter；Part 1 Know your charts：3 The Financial Times visual vocabulary；4 Charts of magnitude；5 Charts of change over time；6 Charts of correlation；7 Charts of distribution；8 Charts of flow；9 Charts of ranking；10 Charts of deviation；11 Charts of part to whole；12 Spatial is special；Part 2 Putting charts to work：13 The science behind good charts；14 Scales of justice; axes of evil；15 The best charts are well written；16 Designing for charts；17 Visualising uncertainty - a case study；18 Using the FT Visual Vocabulary in your own organisation；Index。
- S1 推薦語：Royal Statistical Society 執行長 Stian Westlake（「bringing the secrets of his widely acclaimed Royal Statistical Society courses to the general public」）；Andy Kirk（「Knowing what options are available is one thing, but knowing when and why – and when not and why not – you should use certain charts is the real art of this game」）；Alasdair Rae。
- S10：繁中版《金融時報首席專家的資料視覺化聖經》，商周出版，2023-06-01，吳慕書譯，膠裝全彩 320 頁，ISBN 9786263186699；目錄 18 章與 S1 對應（第 2 章「用圖表傳達數據的九大關係」、第 3 章「《金融時報》專用的視覺化辭典」等）。
- S11：日文版《フィナンシャル・タイムズ式 図解の技術》，ダイヤモンド社，2023-03，304 頁，濱浦奈緒子、深町あおい譯；出版社文案「70を超える見本に当てはめるだけで」；目次細目顯示第 6 章散布圖→XY ヒートマップ→シンプソンのパラドックス、第 13 章 3 個實驗、第 14 章對數 COVID、第 16 章 6 個ゲシュタルト法則與 alt 文字、第 18 章組織導入與 7 個工具。
- S9 出版社書介：「Charts, graphs and tables are essential devices in business, but all too often they present information poorly. This book will help Feel confident understanding different types of charts, graphs and tables – and how to read them / Recognise the true story behind the data presented and what the information really shows / Know the principles and rules of how best to represent information so you can create your own information-driven (and beautiful) visuals / Design visuals that people engage with, understand and act upon / Don't value design over information – present data persuasively.」
- S7 書評：「The Financial Times vocabulary poster is a simple yet comprehensive tool… This book, written by Alan Smith, who leads the FT's newsroom team of data reporters and visual journalists, explains the reasoning behind the FT's vocabulary and illustrates the vocabulary using well-designed FT charts and stories. Each example is based on an FT story and contains a link to the original FT article. Alan explains what works better for what purpose and why. It's not just a data visualization theory or a subjective essay, but years of experience in data storytelling for a wide audience and data visualization research.」「read once and then keep close at hand… I wish the links were shorter. QR code could be a solution.」
- S8 書摘：「The one-sentence summary: You can understand and explain data with confidence by mastering the principles of how best to represent information and by avoiding common data visualisation mistakes.」「WHAT YOU HAVE TO WATCH: This will be an invaluable handbook for anyone who has to portray data and information. For the rest of us, it is of general interest but can become quite technical quite quickly.」列出 Magnitude, Change over time, Correlation, Distribution, Flow, Ranking, Deviation, Part to whole 八項（未列 Spatial，不拿它證明九類，九類以 S1、S3 為準）。
- 出版年：S1 目錄 PDF／Pearson 商品頁搜尋結果顯示 FT Publishing International, October 5, 2022（© 2023）；S9 Kindle 版 2022-09-29。正文只寫「2022 年出版」。繁中／日文隔年 2023。

### 3.2 核心主張與作者公開說法

- S4 逐字（Episode 327 / May 16, 2024）：
  - 「in the run up to COVID, and in the few years before COVID, we had spent a lot of time working on graphic efficacy in the newsroom, right? Like, we spent a lot of time not just within the visual and data part of the newsroom, but across the whole newsroom…」
  - 「we've created this resource called visual vocabulary at the FT. And this was like a learning resource for the rest of the newsroom to sort of say, to steal someone else's phrase that there's a bit of a grammar to graphics, that there are different ways of presenting data, depending on the type of data that you're presenting.」
  - 「in the years before COVID, we started to sort of get editors to come up to me and ask about Sankey diagrams. Now, believe me that that's not normally how newsrooms talk. Right? They don't come over, you know… we'd spent a lot of time building and understanding of different types of charts and data so that we could move away from just the sort of regular line on pie charts and bar charts…」
  - 「I kind of like to think of charts in some ways, just as micro stories, they have to be self sufficient. They have to be on their own. And you know, for journalists, here's a great technique to write a story. Start with the charts, put a set of charts on a page, and then right around them, write… write the titles for those charts, and then write around them… you can use that narrative intent to guide you. And that's how we kind of created the visual vocabulary to allow people to think in that term. So if you're writing about a surge, inward investment, that's a hint in that word right there that you're looking at change over time… if something fits to the top of the rankings, well, maybe pick a rankings chart, right? So it's about the narrative purpose of the chart.」
  - 也可佐證視覺在編輯部先拿來探索：圖表「using data visualization more as an exploratory tool for helping to find those stories」；判斷是否值得做圖的粗略問題「does it surprise you?」。
- S3 README 逐字：「The FT Visual Vocabulary is at the core of a newsroom-wide training session aimed at improving chart literacy. This learning resource is inspired by the Graphic Continuum by Jon Schwabish and Severino Ribecca. This is not an attempt to teach everyone how to make charts, but how to recognise the opportunities to use them effectively alongside words.」
- S5 逐字：「Given my background at the Office for National Statistics, I would have to say the statistical principles! Are you picking out and emphasising key statistical relationships in your data in a way that will make sense to users? That doesn't mean everything has to be a bar chart – but it can be a very strong way of managing the audition process when it comes to choosing the right symbology.」
- 主張對上兩源：S4 與 S3 都說 Visual Vocabulary 是為整個編輯部做的學習／訓練資源；S9 出版社書介與 S7、S8 書評都把目標放在看懂圖表、認出資料真正的故事、掌握呈現原則；S1 目錄與 S7 都說書以 FT Visual Vocabulary 為骨架、例子來自 FT 報導（S7 明說每例連回原文，S2 樣章圖說實際出現 FT 同事 John Burn-Murdoch 的圖與 FT 網址）。

### 3.3 Visual Vocabulary 從哪裡來

- S3：「inspired by the Graphic Continuum by Jon Schwabish and Severino Ribecca」；README 九類標題為 Deviation、Correlation、Ranking、Distribution、Change over Time、Magnitude、Part-to-whole、Spatial、Flow，各類開頭是一句定義＋「Example FT uses」＋圖型清單＋相關文章。
- S6：Graphic Continuum 是 Schwabish 做了一年多的專案，與 Severino Ribecca 合作；「We've plotted nearly 90 different graphics across five main categories: Distribution, Time, Comparing Categories, Geospatial, Part-to-Whole, and Relationships.」（原文寫 five 卻列六個名，正文只寫「近 90 種圖形分門別類排開」，不引用類別數）；「we view it as a thought-starter. You can use the poster to develop ideas, consider different options, or simply as a piece of art.」
- S4：Visual Vocabulary 的緣起是編輯部訓練需求（見 3.2 引文）；疫情前編輯開始詢問 Sankey 圖。
- 九類定義（S3 原文，正文表格依此整理）：Deviation「Emphasise variations (+/-) from a fixed reference point. Typically the reference point is zero but it can also be a target or a long-term average.」；Correlation「Show the relationship between two or more variables. Be mindful that, unless you tell them otherwise, many readers will assume the relationships you show them to be causal」；Ranking「Use where an item's position in an ordered list is more important than its absolute or relative value.」；Distribution「Show values in a dataset and how often they occur. The shape (or 'skew') of a distribution can be a memorable way of highlighting the lack of uniformity or equality in the data.」；Change over Time「Give emphasis to changing trends… Choosing the correct time period is important to provide suitable context for the reader.」；Magnitude「Show size comparisons… Usually these show a 'counted' number… rather than a calculated rate or per cent.」；Part-to-whole「Show how a single entity can be broken down into its component elements. If the reader's interest is solely in the size of the components, consider a magnitude-type chart instead.」；Spatial「Used only when precise locations or geographical patterns in data are more important to the reader than anything else.」；Flow「Show the reader volumes or intensity of movement between two or more states or conditions.」
- 圖型候選（S3 各類 `####` 標題）：Deviation: Diverging bar, Diverging stacked bar, Spine chart, Surplus/deficit filled line；Correlation: Scatterplot, Line + Column, Connected scatterplot, Bubble, XY heatmap；Ranking: Ordered bar, Ordered column, Ordered proportional symbol, Dot strip plot, Slope, Lollipop chart；Distribution: Histogram, Boxplot, Violin plot, Population pyramid, Dot strip plot, Dot plot, Barcode plot, Cumulative curve；Change over Time: Line, Column, Line + column, Stock price, Slope, Area chart, Fan chart (projection), Connected scatterplot, Calendar heatmap, Priestley timeline；Magnitude: 包含 column/bar、proportional symbol、isotype、dot plot 等（README Magnitude 段）；Part-to-whole: Pie, Donut, Stacked bar、Treemap、Waterfall、Gridplot 等；Spatial: Choropleth、Proportional symbol、Cartogram、Flow map、Locator map 等；Flow: Flow map、Sankey、Chord、Network graph 等。正文表格只列每類 3–5 個代表候選，並寫明「先從這些試」。

### 3.4 第 6 章樣章（S2，pp. 84–89）

- 開頭「Learning point – Correlation and causation」：相關可能是因果（冷天→暖氣費），也可能受未見第三變數影響（冰淇淋與暴力犯罪都跟天氣有關），或完全虛假；舉 `www.tylervigen.com` 的奶酪消費與床單糾纏死亡相關圖。
- 散布圖歷史句：「Data visualisation historians Michael Friendly and Daniel Denis have credited the astronomer John Herschel with the publication of the very first scatterplot in 1833, but it would be a further 50 years before Francis Galton's use of it helped make them a staple of the scientific community.」
- 散布圖構造：Variable X vs Variable Y、兩軸（dependent/independent）、線性迴歸線與 R²、相關係數 −1 到 1；出現 32,844 點的英格蘭收入剝奪 vs 健康剝奪圖（2019，來源 MHCLG）；處理順序：加迴歸線（R²=0.65）→ 調透明度 → XY heatmap（六角形格，代價「we are no longer plotting all the data (our 32,844 points) but aggregated summaries of it. This might mean we miss seeing interesting things at the individual level.」）
- 「When positive is negative」：2017 德國聯邦大選 AfD 得票率 vs 非基督徒比例，整體正相關 R²=0.33；把選區依東西德分色後趨勢反轉；「a paradox named after Edward Simpson」；圖說「Graphic: John Burn-Murdoch / @jburnmurdoch appeared in Germany's election and the trouble with correlation. Available at: https://www.ft.com/content/94e3acec-a767-11e7-ab55-27219df83c97」
- 寫法：章內標題與小標（Scatterplot、XY Heatmap、When positive is negative）、圖說含標題／副標／來源／單位、圖表內黑體註解文字、頁碼與章名頁眉；每頁一圖或一圖＋文字；無大量公式，相關係數用白話解釋。
- 正文使用方式：只用公開樣章內容說明「這一章怎麼講一種關係」，沒有把其他 17 章寫成讀過正文。

### 3.5 後來的研究修正

- 九類分法：無實驗比較「照九類選圖」與其他選法；S3 README 自己說目標是「recognise the opportunities to use them effectively alongside words」，不是傳授製圖；S4 說是 borrow someone else's phrase「a bit of a grammar to graphics」。正文寫成編輯部共識＋教學分類，不是實驗結論。
- 基準線：seg-D S23 Correll 2020：截斷縱軸誇大差距，加截斷提示也無法完全修正 → 支持長條從 0。
- 聚焦：seg-D S21 Ajani 2021：去雜訊單獨無效，加強調色與標註提升自由回憶中寫出故事相關結論的機率（原文「would increase the likelihood of them writing a story-relevant conclusion afterwards during free-recall by 2.96 fold」）；seg-D S20 Franconeri 2021 綜述支持直接標註取代圖例（來回看圖例拖慢）。
- 圓餅：seg-A S13 Hill 2025（42 人招募、36 人分析，商業分析碩士生）：「bar charts were more precise than pie and donut charts for ranking elements, but all charts were equally accurate for extracting the part-whole relationship … where there were statistically significant differences between charts, the effect sizes were often small」；樣本小、單一碩士班，限制寫在系列圓餅篇。
- 通道排序：seg-A S4 McColeman 2021（49 人，記憶重現 2／4／8 個值）：「The ranking did not hold, even for reproductions of only 2 marks … Other factors besides channel choice had an order of magnitude more influence on performance, such as the number of values … small values were systematically overestimated」。
- 對數座標：S2 目錄第 14 章「Scales of justice; axes of evil」；S11 日文目次第 14 章有「対数スケールで新型コロナの拡大規模を伝える／指数関数的な成長は対数スケールだと見やすい」；S18 Romano 2020 實驗（美國成人看同一份 COVID 死亡資料線性 vs 對數版，對數版理解與預測較不準，作者建議媒體預設線性）。兩邊問題不同，正文並陳不選邊。
- 讀者限制：S2 樣章與 S7 書評引用的案例在英國／FT；系列核過的研究樣本多為英語圈受試者；無中文讀者同規模檢驗。

### 3.6 今天值不值得讀與書評批評

- 兩年內有繁中（2023-06，320 頁全彩，S10）與日譯（2023-03，304 頁，S11）；S1 推薦語 Stian Westlake（RSS 執行長）與 Andy Kirk。
- 批評：S8「can become quite technical quite quickly」給一般讀者；S7 想要 QR code／短連結（「I wish the links were shorter」）與定位為讀一次放桌邊的參考書；S7 也肯定每例連回 FT 報導、解釋原因而非只是理論。
- 實用建議：只選圖可用免費海報（S3，有繁中版連結）；要理由與失敗案例讀第 6 章樣章／買書；只改一張圖可先看系列 order 39 的七步。

## 4. 衝突與未解

- 書中第 14 章對數座標替 FT 2020 COVID 追蹤圖辯護；Romano 2020 實驗結果相反。正文列兩邊與各自任務，不宣稱哪邊贏。
- 九類關係沒有實驗比較；它是編輯部訓練分類，製作方式與效果屬實踐共識，不是實證結論。正文明寫。
- 日本 Amazon 個人評論说「応用的な使い方がわからない」屬匿名個人意見，未採用；書評 S7/S8 的批評有署名網站與日期，才寫進正文。
- 中文版書名「資料視覺化聖經」為行銷字眼，非原書主張；已在正文註明。

## 5. 五關自查

| 關 | 結果 |
|---|---|
| 1 一手來源 | S1/S2 出版社目錄與第 6 章樣章 PDF 全文 pdftotext；S3 FT 團隊 README 全文；S4 作者 2024 訪談逐字稿全文；S5 作者 2016 訪談全文；S6 前作作者說明全文；S7/S8/S9/S10/S11 網頁全文；研究論文依系列 seg-* 已核全文（Correll、Ajani、Franconeri、Hill、McColeman、Romano）。全書正文未公開，已明講未讀全書。 |
| 2 證據類型 | 分清作者主張（S3/S4/S5/S6、書的架構）、出版社文案（S9/S11）、二手書評（S7/S8）、實證研究（S13–S18）。正文表格把三類分開。 |
| 3 時效 | 2024 作者訪談（S4）、2025 書評（S8）、2025 研究（Hill S16）；FT 規則與研究並列，2020–2025 研究均有核。 |
| 4 反證 | 書評批評（S7 長連結／參考書定位；S8 一般讀者門檻）；研究反證／修正（Correll 截斷、Ajani 去雜訊無效、Hill 圓餅任務差異、McColeman 排名不成立、Romano 對數座標）；九類分法無對照實驗也明講。 |
| 5 飽和 | 已搜英文（book review、interview、Visual Vocabulary、Graphic Continuum、author talk、critique）、中文（繁中書名＋目錄）、日文（日文書名＋出版社目錄）；換關鍵字後結果集中在同批來源（Goodreads、Power of BI、Greatest Hits、Stats + Stories、Visualising Data、官網與書店），不再有新獨立評論。 |
| 二手材料規則 | 開頭三段明講未讀全書與材料類別；書主張至少兩獨立來源；無自編章節內容或書中原句（所有引文皆出自公開網頁／樣章）；未用 archive.org／盜版／Google Books；作者公開文字、演講、訪談優先。 |

## 6. 對系列文的建議

- 本篇聚焦問題「FT 的 Visual Vocabulary 從哪裡來？」可由二手材料回答：來源是編輯部訓練需求＋Graphic Continuum 啟發，書把它展開成 18 章。沒有縮小聚焦問題。
- 讀者拿走：九類關係表（關係／讀者能說出的話／候選圖型／雷點）與「寫一句話→對表→挑 2–3 個候選→草圖→同事只讀圖」動作；並知道視覺通道與圓餅等在書外後續研究修正，可連到系列 order 4、15、39、37、19、5。
- 系列後段接 AI/agent 時，可沿用表格最後一段：先要 agent 回報判斷的關係與候選，再產圖，不要直接從資料跳形式。

## 7. toolDegradation 紀錄

- Groundlane web_search（execute）第一批成功；後續一次長 query 序列被中斷（tool execution interrupted），改為少量短查與內建 websearch，不再重試長序列。
- Groundlane web_fetch 一次遇 `CONCURRENCY_LIMIT`（佇列滿），改用 curl（短 timeout）與內建 websearch／已讀 HTML；statsandstories、powerofbi 由 Groundlane 成功取得，其餘主要頁面 curl 200。
- curl ft.com 直接回 403；Wayback 2020 快照回付費牆（`ft2016_wayback.txt` 8,340 bytes 無正文）→ 不引用該篇原文，改用 README 與作者訪談。
- Pearson US 商品頁 HTML 動態載入（文件 551 KB 但可見書介文字不在 HTML），改用 Pearson 官方目錄／試閱 PDF（pdftotext 成功）與 Goodreads 書介；Diamond、城邦、Visualising Data、PolicyViz、Goodreads、Greatest Hits 均 curl 200。
- books.com.tw 被 Cloudflare 擋（9,625 bytes 驗證頁）；用 web_search 回傳的博客來／金石堂書目內容，並以城邦官方頁（curl 200）核對繁中版資訊。
- 未使用 archive.org 借閱、Scribd、dokumen.pub、Google Books 片段或通路試閱 PDF 當正文。
