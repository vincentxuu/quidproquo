# evidence：Bertin《圖形符號學》二手材料導讀（order 8）

文章：`src/content/posts/design/2026-12-10-infographic-bertin-semiology-of-graphics.md`（＋ `-en.md`）
查證日期：2026-12-18～19。
定位：二手材料導讀。**沒有讀全書**；正文開頭三段已明講，依 Esri Press 官方樣章（約 6%）、Bertin 遺產回顧與整理、實驗論文與批評二手整理。沒用 archive.org 借閱本、第三方上傳 PDF、Google Books 片段當正文。

## 來源與讀取程度

| 來源 | 類型 | 讀取程度 | 網址 | 用途 |
|---|---|---|---|---|
| Bertin《Semiology of Graphics》Esri Press 官方樣章（2010；1983 英譯本，原書 1967） | 作者本人公開章節 | ✅ 全文（25 頁，樣章印刷頁 15–39，pdftotext 全文逐段讀） | https://www.esri.com/content/dam/esrisites/en-us/esri-press/book-pages/sample-page/semiology-graphics-diagrams-networks-maps.pdf | 書的核心主張；直接引句（p.15、p.32、p.34） |
| Axis Maps〈Visual Variables〉Cartography Guide | 規範整理 | ✅ 全文（webfetch） | https://www.axismaps.com/guide/visual-variables | 七個變數、四性質（selective／associative／dissociative／ordered／quantitative）、Bertin 轉引句 |
| Roth, R. E. (2015)〈Visual Variables〉 | 學術百科條目 | ✅ 相關章節全文（PDF pdftotext，讀 visual variables 與 syntactics 段） | https://geography.wisc.edu/cartography/projects/publications/Roth_2015_EG.pdf | 第二份獨立整理：七個變數、四層級、各性質清單、retinal 翻譯、MacEachren 補充 |
| Edney, M. H. (2021)〈Some Thoughts on Jacques Bertin's "[Carto]graphic Semiology"〉 | 地圖史學者評論（部落格） | ✅ 全文（webfetch） | https://www.mappingasprocess.net/blog/2021/8/20/some-thoughts-on-jacques-bertins-cartographic-semiology | 1967 背景、版本與引用、monosemic／syntax、效率定義、接受史、1977 手冊、Harvey 2019 特刊、Palsky 2019 |
| Masure, A. (2019)〈From Semiology of Graphics to Cultural Analytics〉 | 大會摘要（作者立場） | ✅ 摘要全文（ICA 頁面 HTML） | https://doi.org/10.5194/ica-abs-1-242-2019 | 批評：efficiency at the expense of precision、簡化資訊、ordinable matrices、壓抑美感 |
| Gleicher, M. (2022，頁面更新 2024)〈Bertin's Books (Semiology of Graphics)〉CS765 | 大學課程講義頁 | ✅ 全文（curl） | https://pages.graphics.cs.wisc.edu/765-22/pages/books/bertin/ | 難讀、翻譯、形式化、手繪少色、想法被後人重新發明；1977 書較不知名 |
| Kruchten, N. (2020)〈Remaking Figures from Bertin's Semiology of Graphics〉 | 重製者紀錄（部落格／notebook） | ✅ 全文（webfetch） | https://nicolas.kruchten.com/semiology_of_graphics/ | 450 頁、「The Graphic Problem」40 頁上百圖、法國行政區 1954 就業資料、glyph、Grammar of Graphics 系譜 |
| Kosara, R. (2010)〈Beyond Bertin: Seeing the forest despite the trees〉（介紹 Ziemkiewicz & Kosara, CG&A 30(5):7–11, 2010） | 作者公開部落格（對自家論文摘要） | ✅ 全文（webfetch） | https://eagereyes.org/blog/2010/beyond-bertin | 批評：treemap vs node-link 隱喻相容、版面變動影響解讀、需要結構理論 |
| Cleveland & McGill (1984)〈Graphical Perception〉JASA 79(387):531–554 | 實證論文 | ✅ 全文（研究筆記 seg-A S1 ✅；本系列 order 5 evidence 已逐段核對；本輪讀 seg-A 與 order 5 evidence 的原句） | https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf | 十種判斷、假設排序、兩個實驗、1.96 倍、限制句 |
| Heer & Bostock (2010)〈Crowdsourcing Graphical Perception〉CHI | 實證論文 | ✅ 全文（seg-A S2 ✅；order 5 evidence 已逐段核對） | https://idl.cs.washington.edu/files/2010-MTurk-CHI.pdf | 線上重做；角度不比長度差；矩形 1:1 最難 |
| Saket, Endert, Demiralp (2019)〈Task-Based Effectiveness of Basic Visualizations〉TVCG | 實證論文 | ✅ 全文（seg-A S7 ✅；order 5 evidence） | https://arxiv.org/abs/1709.08546 | 180 人、5 圖 × 10 任務、效果隨任務、圓餅 7 任務相當 |
| Kim & Heer (2018)〈Assessing Effects of Task and Data Distribution…〉EuroVis | 實證論文 | ✅ 全文（order 5 evidence；seg-A 引用） | https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf | 1,920 人、12 編碼 × 4 任務；顏色彙總變差；大小彙總可用、第二變數干擾 |
| Davis et al. (2024)〈The Risks of Ranking〉TVCG 30(3) | 實證論文 | ✅ 全文（seg-A S5 ✅；order 5 evidence） | https://mucollective.northwestern.edu/files/2022-perception-individual-differences.pdf | 109 人、130,800 次；20–25% 另有較準圖；<40% 標準排序；約 2 個百分點 |
| Lee, Park, Chang, Seo (2026)〈Revisiting Channel Effectiveness〉TVCG | 實證論文 | ✅ 全文（seg-A S6 ✅；order 5 evidence） | https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf | 7 通道 × 4 任務；長度準但偵測中等；面積偵測最好但估值差 |
| McColeman, Yang, Brady, Franconeri (2021)〈Rethinking the Ranks of Visual Channels〉TVCG | 實證論文 | ✅ 全文（seg-A S4 ✅） | https://arxiv.org/abs/2107.11367 | 49 人、重現 2／4／8 值；排名不成立；數量影響大一個數量級 |
| Kay & Heer (2016)〈Beyond Weber's Law〉TVCG | 實證論文／二次分析 | ✅ 全文（seg-A S3 ✅） | https://www.mjskay.com/papers/infovis2015-ranking-correlation.pdf | Harrison 等 1,687 人資料；部分排序；scatterplot 低個體差異高精度 |

## 關鍵原文句與筆記

### Esri Press 官方樣章（作者本人的書中文字；轉引時正文標明「官方樣章」）
- p.15：「A rigorous definition of the components of the information, specifying their number, length, and level, must precede any graphic construction.」
- p.15–18：invariant（invariable common ground）與 components（variational concepts）；股票例子：invariant＝quotation in new francs for stock X, cash payment, closing price on the Paris exchange；components＝quantities (francs), time (days)；三個成分→三個變數（加 size）；四個成分→加 texture。
- p.24–25：兩個平面維度之外的變化稱 "retinal" variations：size of points or lines, value or color of marks, etc., independent of position on the plane。
- p.28：「The number of visual variables necessary for the representation is at least equal to the number of components in the information.」「With three components, the information can be perceived as a single image. Beyond that, the perception of several successive images is often necessary.」
- p.32：「The layout must be considered a scientific problem, linked to the imperatives of reading and comparison, before it can be treated as an aesthetic problem.」
- p.33：short components ≤4；long components >15 divisions；range 是最大最小比。
- p.34：「The visual variables must have a level of organization at least equal to that of the components which they represent.」「An order will not be perceptible if the variable is not ordered; a ratio will not be perceptible if the variable is not quantitative.」
- p.36：qualitative／nominal：categories not ordered universally、可任意重排、equidistant；兩種知覺取向：selective（"Where is a given category—the beech trees?"）與 associative（"Where is a component—the forest—all categories of trees combined?"）。
- p.37：ordered：universally acknowledged order、equidistant。
- p.38–39：quantitative（interval-ratio）：ratio「this is double, half, four times that」。
- 整份樣章（25 頁）沒有受試者、誤差、實驗；全是定義、例子、圖名／圖例格式（external／internal identification）。
- 樣章比例：25 頁 ÷ 全書約 438 頁 ≈ 6%（books-public-text.md 記錄）。

### 七個變數與四性質（兩份獨立整理）
- Axis Maps：Bertin 原始 "retinal variables" 七個：Position, Size, Shape, Value (lightness), Color hue, Orientation, Texture。後人擴充：color saturation、arrangement（Joel Morrison）；crispness、resolution、transparency（Alan MacEachren）。
- Axis Maps：four levels of how visual variables perceived：selective、associative、ordered、quantitative。Shape 是唯一 Bertin 認為 never selective（另 orientation 用於面積時也不 selective）。Value 與 Size 是 dissociative。轉引 Bertin："An associative variable does not cause the visibility of the signs to vary. […] A dissociative variable causes the visibility of the signs to vary." Ordered：size、value、position 有立即順序；hue 非 ordered。Quantitative：除 position 外，Bertin 認為只有 size 是 quantitative。轉引 Bertin："We must remember that quantitative perception represents an accurate approximation but not a precise measurement."
- Roth 2015：Bertin (1967|1983) 七個：Location, Size, Shape, Orientation, Color hue, Color value, Texture；"direct translation of Bertin is 'retinal' variable rather than 'visual' variable"；四層級：associative（location, shape, orientation, color hue, texture）；dissociative（size, color value）；selective（shape 唯一非 selective）；ordered（location, size, color value, texture；MacEachren 1995 認為 texture 只是 marginally ordered，另加 saturation/crispness/resolution/transparency）；quantitative（location, size only）。Syntactics：unordered（hue, orientation, shape）→ nominal；ordered non-quantitative（value, saturation…）→ ordinal；quantitative（location, size）→ numerical，也可用於 nominal/ordinal。
- 兩份對 texture ordered 有出入：Axis Maps 未列 texture 於 ordered 例子；正文如實標出，並寫「本表依 Roth」？正文寫「Roth 列為有序，Axis Maps 沒有把它列進有序的例子」。
- 正文表為兩份重組，非書中原表；已在文中明講。

### 1967 背景與接受史
- Edney：Sémiologie graphique（Paris: Gauthier-Villars, 1967）；2nd ed 1973；德譯 Graphische Semiologie 1974；英譯 The Semiology of Graphics 1983（William J. Berg 譯，University of Wisconsin Press）；Esri Press reprint（Edney 書目寫 2011，樣章版權頁 2010、books-public-text 2010；正文只寫「後來由 Esri Press 重印」不押年份）。
- Edney：Kanakubo & Morita 1993 統計 ICA International Yearbook of Cartography 引用，Sémiologie graphique 各版與 Robinson《Elements of Cartography》並列最高（引 Palsky 2019, 189）。1993 是年份，正文寫「1990 年代」。
- Edney：Bertin 的圖形指 networks, diagrams, maps，是 monosemic（單一讀法）；syntax 取向，不談 semantics/pragmatics（Ormeling 2015）；目標是 "efficient" communication＝閱讀正確時速度越快越佳。
- Edney：起初不受歡迎（Ormeling 2015；Head 1991；MacEachren 1995），後來在學術製圖圈傳開；學者覺得不完整而擴充，延伸到觸覺、動態、聽覺地圖（Head 1991；MacEachren 1994, 1995；Jégou 2019）。
- Edney：Harvey 2019 在 CGIS 46(2) 編五十週年特刊；Edney 認為 Sémiologie graphique「appears very much as an isolated period piece, without much significance for the international development of cartography」；依 Harvey 2019 特刊，Bertin 1981[1977] Graphics and Graphic Information–Processing（原 La graphique et le traitement graphique de l'information, 1977）對 geovisualization 更重要。
- Masure 2019（摘要）：「The Semiology of Graphics wants to build an 'efficiency' of communication at the expense of precision. According to Bertin, it is essential to simplify the information beforehand.」；ordinable matrices；"the painter's eye"（Palsky & Robic 2000）；Bertin 與 IBM 合作；批評 dataviz 常把技術效能放在理解之前；aesthetics 被壓抑。
- CS765（Gleicher）：Bertin 是法國製圖學者；書不適合當課程指定讀物，難讀（法文翻譯、形式化定義、手作時代少用色彩）；很多想法後人重新發明；1967 原書，1980s Wisconsin 版絕版，2010 Esri 版製作良好、譯文較好但仍難讀；1977／1981《Graphics and Graphic Information Processing》較不知名、開頭例子有趣。
- Kruchten 2020：450 頁；最愛 "The Graphic Problem" 約 40 頁，同一份資料（1954 年法國 90 個行政區農業／工業／服務業從業人數，加總與百分比等衍生欄）排出約 100 種視覺化，示範設計空間與「圖要對應要回答的問題」；每個圖有小 glyph 當 meta-legend（L 形指水平／垂直對應變數，斜線指 Geo 或 retinal variables 等）；此「visual variables 映射 data variables」的概念經 Wilkinson《The Grammar of Graphics》進到 Plotly Express 等工具；他重製了 17 個圖。
- Ziemkiewicz & Kosara 2010（Kosara 部落格）：treemap vs node-link 實驗，語言與圖形隱喻相容時反應較快；看似無意義的設計變動也能大幅影響簡單圖的解讀；靜態抽象場景有大量物理性解讀；主張需要 structural theory 補 marks-based theory。CG&A 30(5):7–11, 2010。
- C&M 1984 與後續實驗的完整數據與原句：見 `.work/research/infographic-design/seg-A-perception.md` 與 `.work/infographic-cleveland-mcgill-heer-bostock/evidence.md`；正文數字與附表逐條對過該兩份紀錄。
- 重要區分：C&M 沒有測 Bertin 的表格；C&M 排序為 hypothesized，只做 position–length、position–angle 兩個實驗；面積、體積、明暗排序多為理論推導。Heer & Bostock 2010 原文：「Theory also suggests that angle should perform worse than length, but the results do not support this.」；矩形「comparisons of rectangles with aspect ratio 1 exhibited the worst performance」。
- Mackinlay 1986 把 Bertin 層級配對寫成表達力、C&M 排序當有效性排名：見系列既有文章 `2026-12-10-infographic-mackinlay-apt.md` 與其 evidence（本次未重抓論文 PDF，只在正文連結既有文章並依該文已查證的整理）。

## 取用限制與工具紀錄
- Groundlane `web_search` 一次多查詢呼叫被中斷（tool execution interrupted）；改用 Opencode 內建 `websearch`／`webfetch` 與 `curl --max-time` 補搜，未卡住後續流程。
- Harvey 2019（T&F OA）用 curl 取回 Cloudflare 挑戰頁（"Just a moment..."），未直接引用其原文句；五十週年特刊與其內容改按 Edney 2021 的整理寫，Harvey 2019 未列參考資料。
- Bertin〈Postmortem of an example〉CS448B PDF（magrawala.github.io）為 EPSON 掃描無文字層（7 頁，pdftotext 0 行），未使用，也不在參考資料。
- Mackinlay 1986 PDF 候選網址回 HTML 非 PDF；沿用系列既有 APT 導讀與其 evidence，未新增為本篇參考資料。
- 未使用 archive.org、第三方上傳的 Semiology PDF（are.na／digitalsocietyschool）、Google Books；編號頁碼只引用 Esri 樣章印刷頁。
