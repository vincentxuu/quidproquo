# 段落 D：實務規範、專書主張與概念圖解（原文核對＋補缺口）

研究日期：2026-12-08～09。範圍：回原文核對 `.agents/skills/infographic-design/references/`（以 newsroom-rules.md、relab-method.md 為主）的規則，並補實證、反證與非英語圈做法。
標記：✅ 讀過全文／⚪ 整條管道試完仍無公開全文／✉️ 只在登入區（補查紀錄見 gap-closure.md）。規則核對標：**原文確認**／**原文沒這樣講**／**只有二手**。

---

## 1. 子題清單

1. 編輯部規範原文核對（FT、BBC、Economist、Reuters、NYT、Datawrapper）＋一致與衝突
2. 專書主張（Tufte、Cairo、Knaflic、Kosslyn、Munzner）：哪些有實證、哪些是作者主張
3. 概念圖解（無數據）：Larkin & Simon、Tversky、Heiser & Tversky 箭頭、流程圖／架構圖研究、2024+
4. 資訊設計工作室與非英語圈方法：RE:LAB、日本図解、香港 SCMP、Kurzgesagt、Information is Beautiful
5. 反證：規範之間的衝突、被研究推翻或削弱的常見建議

---

## 2. 來源表

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| S1 | FT Visual Vocabulary README | 2016– | 規範 | ✅ | https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md |
| S2 | GIJN：Burn-Murdoch 講座整理 | 2025 | 規範（二手轉述） | ✅ | https://gijn.org/stories/data-visualization-storytelling-tips-john-burn-murdoch/ |
| S3 | BBC bbplot 原始碼 `bbc_style.R`、`finalise_plot.R` | 2019– | 規範（程式） | ✅ | https://github.com/bbc/bbplot/tree/master/R |
| S4 | BBC R cookbook `index.Rmd` | 2019– | 規範 | ✅ | https://github.com/bbc/rcookbook/blob/master/index.Rmd |
| S5 | Economist chart style guide v1.2 | 2017 | 規範 | ✅ | https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf |
| S6 | Sarah Leo, "Mistakes, we've drawn a few"（Economist） | 2019 | 規範／案例 | ✅ | https://medium.economist.com/mistakes-weve-drawn-a-few-8cdd8a42d368 |
| S7 | Reuters graphics-components（`themes/light.js`、`common.js`） | 2024– | 規範（程式） | ✅（以 gh code search 讀到目標行） | https://github.com/reuters-graphics/graphics-components |
| S8 | Reuters style repo（舊） | 2019 | 規範（程式） | ✅ | https://github.com/reuters-graphics/style |
| S9 | Archie Tse, Malofiej 2016 投影片 | 2016 | 規範 | ✅ | https://raw.githubusercontent.com/archietse/malofiej-2016/master/tse-malofiej-2016-slides.pdf |
| S10 | Amanda Cox 訪談（Simply Statistics） | 2012 | 規範（作者主張） | ✅ | https://simplystats.github.io/2012/06/01/interview-with-amanda-cox-graphics-editor-at-the-new/ |
| S11 | Datawrapper：Emphasize with color | 2023 | 規範 | ✅（前半） | https://www.datawrapper.de/blog/emphasize-with-color-in-data-visualizations |
| S12 | Datawrapper：Text in data visualizations | 2022 | 規範 | ✅（前半） | https://www.datawrapper.de/blog/text-in-data-visualizations |
| S13 | Tufte, Envisioning Information ch.4 Small Multiples | 1990 | 作者主張 | ✅ | https://blogs.ischool.berkeley.edu/i247s12/files/2012/01/EnvisioningInformationChap4.pdf |
| S14 | Cairo, The Functional Art 樣章 | 2012 | 作者主張 | ✅ | https://ptgmedia.pearsoncmg.com/images/9780321834737/samplepages/0321834739.pdf |
| S15 | Cairo, The Truthful Art 目錄＋作者部落格 | 2016／2014 | 作者主張 | ✉️ 書；O'Reilly／Pearson 全文要登入，樣章只有目錄 | http://ptgmedia.pearsoncmg.com/images/9780321934079/samplepages/9780321934079.pdf ；http://thefunctionalart.blogspot.com/2014/09/a-truthful-art.html |
| S16 | Knaflic, "my guiding principles"＋六課（作者部落格） | 2017／2019 | 作者主張 | ✅ | https://www.storytellingwithdata.com/blog/2017/8/9/my-guiding-principles ；https://www.storytellingwithdata.com/blog/2019/8/27/lets-practice |
| S17 | Storytelling with Data 讀書筆記（Broyhill） | — | 二手 | ✅ | https://www.broyhillasset.com/hubfs/Research/Storytelling%20with%20Data%20new%20brand.pdf |
| S18 | Kosslyn et al., PowerPoint flaws and failures（Frontiers） | 2012 | 實證 | ✅ | https://pmc.ncbi.nlm.nih.gov/articles/PMC3398435/ |
| S19 | Munzner VAD ch.5 Marks & Channels 投影片＋書目錄 | 2014／2017 | 作者主張（建立在實證排序上） | ✅（投影片）；書本 ✉️（CRC 付費） | https://www.cs.ubc.ca/~tmm/courses/547-17/slides/marks.pdf ；https://www.cs.ubc.ca/~tmm/vadbook/ |
| S20 | Franconeri et al., The Science of Visual Data Communication（PSPI） | 2021 | 實證綜述 | ✅ | https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf |
| S21 | Ajani et al., Declutter and Focus（TVCG） | 2021 | 實證 | ✅ 全文 https://par.nsf.gov/servlets/purl/10350268 ："would increase the likelihood of them writing a story-relevant conclusion afterwards during free-recall by 2.96 fold" | https://par.nsf.gov/servlets/purl/10350268 |
| S22 | Stokes et al., Striking a Balance（TVCG） | 2022 | 實證 | ✅ | https://arxiv.org/pdf/2208.01780 |
| S23 | Correll, Bertini, Franconeri, Truncating the Y-Axis（CHI） | 2020 | 實證 | ✅ | https://arxiv.org/pdf/1907.02035 |
| S24 | Kong, Liu, Karahalios, Frames and Slants in Titles（CHI） | 2018 | 實證 | ✅（結果段） | https://www.hidykong.com/papers/Kong-CHI18.pdf |
| S25 | Borkin et al., Beyond Memorability（TVCG） | 2016 | 實證 | ✅（§5、§6.2 標題與其他元素段落；Oliva Lab PDF） | http://olivalab.mit.edu/Papers/07192646.pdf |
| S26 | Bateman et al., Useful Junk?（CHI） | 2010 | 實證 | ✅（結果段） | https://sites.stat.columbia.edu/gelman/communication/Bateman2010.pdf |
| S27 | Haroz, Kosara, Franconeri, ISOTYPE Visualization（CHI） | 2015 | 實證 | ✅ | https://visxvision.com/wp-content/uploads/2017/08/p1191-haroz.pdf |
| S28 | Inbar, Tractinsky, Meyer, Minimalism in InfoVis（ECCE） | 2007 | 實證 | ✅ firecrawl 取 ACM PDF（dl.acm.org/doi/pdf/10.1145/1362550.1362587）："Eighty seven students, divided into three experimental conditions, rated their preference" | https://cris.bgu.ac.il/en/publications/minimalism-in-information-visualization-attitudes-towards-maximiz/ |
| S29 | Ondov et al., Face to Face: Evaluating Visual Comparison（TVCG） | 2019 | 實證 | ✅ | https://ondovb.github.io/assets/pub/face2face.pdf |
| S30 | Larkin & Simon, Why a Diagram is (Sometimes) Worth Ten Thousand Words | 1987 | 理論＋計算模型 | ✅ | https://mechanism.ucsd.edu/bill/teaching/F12/cs200/Readings/larkin.whyadiagramissometimesworth.1987.pdf |
| S31 | Tversky, Visualizing Thought（Topics in CogSci） | 2011 | 實證綜述 | ✅ | https://www.tc.columbia.edu/faculty/bt2158/faculty-profile/files/2011_Tversky_VisualizingThoughts.pdf |
| S32 | Heiser & Tversky, Arrows in Comprehending and Producing Mechanical Diagrams | 2006 | 實證 | ✅ | https://www.tc.columbia.edu/faculty/bt2158/faculty-profile/files/sincomprehendingandproducingmechanicaldiagrams.PDF |
| S33 | Heijstek, Kühne, Chaudron, Textual vs Graphical SW architecture（ESEM） | 2011 | 實證 | ✅ Leiden 博論 ch.6（based on ESEM 2011）https://scholarlypublications.universiteitleiden.nl/download/1887/20225/8 ："neither diagrams nor textual descriptions proved to be significantly more efficient" | https://doi.org/10.1109/esem.2011.25 ；https://scholarlypublications.universiteitleiden.nl/handle/1887/20225 |
| S34 | Figl, Soffer, Weber, Consistent flow in process models（DSS） | 2024 | 實證 | ⚪ Elsevier 付費；SSRN 預印本對 curl 回 Cloudflare 挑戰、下載逾時 | https://doi.org/10.1016/j.dss.2024.114292 |
| S35 | Subramonyam et al., Causal Pattern Diagrams in Science Texts（ICLS） | 2024 | 實證 | ✅（短論文全文） | https://doi.org/10.22318/icls2024.106268 |
| S36 | Schmidt et al., Concept maps vs verbal explanations（Behav. Sci.） | 2024 | 實證 | ✅（結果段，PMC 開放） | https://pmc.ncbi.nlm.nih.gov/articles/PMC11428796/ |
| S37 | Schreiber et al., Abstraction vs fragmentation in modular process models（Inf. Systems） | 2024 | 實證 | ✅ KIT 典藏全文 https://publikationen.bibliothek.kit.edu/1000172998/154251178 ：46 人；"For global tasks, we observe lower task comprehension, higher cognitive load" | https://doi.org/10.1016/j.is.2024.102424 |
| S38 | Chabris & Kosslyn, Representational Correspondence（LNCS） | 2005 | 作者主張＋綜述 | ✅ | https://www.chabris.com/Chabris2005a.pdf |
| S39 | C4 model Notation | 現行 | 規範 | ✅ | https://c4model.com/diagrams/notation |
| S40 | Ilograph, 7 Common Mistakes in Architecture Diagrams | 2020 | 作者主張 | ✅（前 5 點） | https://www.ilograph.com/blog/posts/diagram-mistakes/ |
| S41 | Arunkumar, Padilla, Bryan, Bilingualism & annotated charts | 2025 | 實證 | ✅ 全文 https://arxiv.org/pdf/2503.14965 （CHI'25，DOI 10.1145/3706598.3713380）："Full-text annotations yielded the highest comprehension accuracy across all languages" | https://arxiv.org/abs/2503.14965 |
| S42 | Li et al., Confirmation Bias: data facts（CHI） | 2025 | 實證 | ✅ firecrawl 取 ACM PDF："Data facts that support prior beliefs can exacerbate confirmation bias, whereas those that refute an individual's beliefs can mitigate it." | https://dl.acm.org/doi/10.1145/3706598.3713831 |
| S43 | Xiong Bearfield et al., Same Data, Diverging Perspectives（TVCG） | 2024 | 實證 | ✅ 全文 https://arxiv.org/pdf/2401.09289 | https://ieeexplore.ieee.org/document/10499869 |
| S44 | Lim et al., Title framing & pattern identification（arXiv） | 2026 | 實證 | ✅ | https://arxiv.org/pdf/2609.17455 |
| S45 | RE:LAB〈資訊圖表是什麼〉 | — | 工作室方法 | ✅ | https://relab.cc/blog/資訊圖表/ |
| S46 | 福岡情報ビジネスセンター〈図解デザインの作り方〉 | 2024（更新 2025） | 實務 | ✅ 全文（九條逐條核對） | https://fbicenter.co.jp/blog/20240523_figure-point |
| S47 | LIG〈伝わる図解の作り方〉 | 2022 | 實務 | ✅ 全文："使う色は3〜4色程度に絞る""一度使ったアイコンに別の意味を持たせない" | https://liginc.co.jp/575236 |
| S48 | SoftBank News 訪問日高由美子（囲み・矢印・人） | 2023 | 實務 | ✅ 全文："覚えるのは「囲み」「矢印」「人」の3つパーツだけ！" | https://www.softbank.jp/sbnews/entry/20230523_02 |
| S49 | SCMP〈How the SCMP creates infographics in 5 steps〉 | 2024 | 工作室方法 | ✅ | https://multimedia.scmp.com/infographics/news/hong-kong/article/3253386/behindthescenes/index.html |
| S50 | Kurzgesagt〈What we do〉＋〈How research and factchecking work〉 | 現行／2023 | 工作室方法 | ✅ | https://kurzgesagt.org/what-we-do?visit=videos ；https://medium.com/@Kurzgesagt/how-research-and-factchecking-work-at-kurzgesagt-f5b239188255 |
| S51 | McCandless, What Makes A Good Data Visualization? | 2015 | 作者主張 | ✅ | https://informationisbeautiful.net/visualizations/what-makes-a-good-data-visualization/ |

---

## 3. 各子題發現

### 3.1 編輯部規範原文核對

#### 核對表（站內規則 → 原文）

| 站內規則（newsroom-rules.md） | 判定 | 原文／說明 |
|---|---|---|
| FT：9 類關係先選，再選圖 | 原文確認 | S1 分 Deviation、Correlation、Ranking、Distribution、Change over Time、Part-to-whole、Magnitude、Spatial、Flow 共 9 類（README 後面另有 Uncertainty 等延伸閱讀，不算類別）。 |
| FT：長條一定從 0 開始 | 原文確認（限 column/bar） | S1 Magnitude > Column："Must always start at 0 on the axis"；同段 Lollipop："does not HAVE to start at zero (but preferable)"；Change over Time 段還列了 ONS、Quartz、Vox「折線不必從 0」的文章。**站內應補「折線不必」。** |
| FT：觀眾依序看標題→軸→資料（Z 形） | 只有二手（「先看標題」有實證，「Z 形順序」沒有） | S2：Burn-Murdoch 引「另一個眼動研究」，講座整理沒給出處。Borkin 2016（S25，33 人眼動、393 張圖）：有標題時 59% 的情況標題被注視，標題在上方 76% vs 在下方 63%；有標題的圖回憶描述品質 1.90 vs 1.30（p < 0.001）。原文 "People spend the most amount of time looking at the text in a visualization, and more specifically, the title"。但論文量的是注視總時長與次數，沒有報告「標題→軸→資料」的順序。 |
| FT：「敘述標題＋多個標註」實驗效果最好、極簡最差 | 原文確認（他這樣講），但要修措辭 | S2 轉述；底層研究對應 Stokes et al. 2022（S22，302 人）：量的是**偏好與 takeaway 內容**，不是理解正確率。原文："heavily annotated charts were not penalized. In fact, participants preferred the charts with the largest number of annotations"；同時 "a sizable minority prefer text without visualization"。 |
| FT：不用圖例，名稱標在線尾 | 原文確認（案例） | S2：COVID 圖 "he moved the labels directly onto the lines"。 |
| FT：Minimize distraction, maximize contrast | 原文確認 | S2 直接引語。 |
| BBC：字級 28 粗／22／18 | 原文確認 | S3：title size=28 bold、subtitle 22、axis.text 18、legend.text 18，色 `#222222`。來源字 16 本輪未核（在 finalise_plot 的 grob 裡）。 |
| BBC：只留一向格線 #cbcbcb；無軸標題、刻度、軸線、背景 | 原文確認 | S3：`panel.grid.major.y = element_line(color="#cbcbcb")`、`axis.title/axis.ticks/axis.line = element_blank()`、`panel.background = element_blank()`。 |
| BBC：零基線 1pt #333333 | 原文確認 | S4 範例一律 `geom_hline(yintercept = 0, size = 1, colour="#333333")`。 |
| BBC：標題、副標、來源靠左，左下 "Source:" | 原文確認 | S4："left-align the title, subtitle and add the footer with a source ... bottom left corner"。 |
| BBC：不用圖例，直接標註 | 原文確認，但預設不是這樣 | S3 `bbc_style()` 預設 `legend.position = "top"`（保留圖例）；S4 才建議 "Remove the legend to become one - it's better to label data directly with text annotations"。 |
| BBC：標註字 #555555、不加框；指引線 0.5、中灰、微彎 | 原文確認 | S4：`geom_label(colour="#555555", fill="white", label.size=NA)`；`geom_curve(colour="#555555", curvature=-0.2, size=0.5)`。 |
| BBC：一個亮色強調，其餘 #dddddd | **原文沒這樣講** | S4 裡 `#dddddd` 只出現在 dumbbell 圖的連接線；cookbook 沒有「其他一律 #dddddd」的規則。這條是 Datawrapper／Knaflic 的通則被貼到 BBC 名下，應改掛到 Datawrapper。 |
| Economist：字級 9.5／8／7／6.5pt | 部分確認 | S5：標題 "Econ sans bold 9.5/11pt"、副標 "cnd regular 8/9.5"、軸 "cnd reg 7/7.5"；6.5pt 本輪沒找到（有 7.5、7pt 的變體）。 |
| Economist：格線 0.4pt，只有零基線黑 | 原文確認 | S5："TICKMARKS 0.4pt thickness"；散佈圖頁 "use black for zero"。 |
| Economist：類別超過 4 個就重想；「其他」用灰 | 原文確認 | S5："any more than 4 categories is probably too many and you should have a rethink"；"Use grey for 'other'"；圓餅 "Should probably be abandoned in favour of stacked bar if over 4 categories"。 |
| Economist：降不透明度強調，不換顏色 | 原文確認 | S6："a change of colour often implies a categorical change ... I have changed the opacity of those that aren't labelled"。 |
| Economist：小尺寸版本砍格線與刻度 | 原文確認 | S5："Leader blocks should be simplified as much as possible, with minimal grid lines and tick-mark labelling"。 |
| Reuters：#404040、#666666、強調 #d64000 | 部分確認（來源要改） | S7：graphics-components `light.js` 有 `'text-primary': '#404040'`、`accent: '#d64000'`。站內寫的來源 `reuters-graphics/style` 是舊 repo，裡面是 `#313132`／`#717375`／`#ff8000`（S8）。#666666 只在舊 repo 的 brand-secondary 看到。 |
| Reuters：字級比 1.125（小螢幕）／1.25（大螢幕） | 原文確認 | S7 `common.js` 的 fluid type scale 連結參數 `minRatio=1.125&minWidth=320 ... maxRatio=1.25&maxWidth=1280`。 |
| NYT：圖上的字點出模式；標三個範例點；能單獨成立、去行話 | 原文確認 | S10 Cox："If you annotate three points in a scatterplot, I'm probably good"；"the words in a graphic should highlight the relevant pattern ... and not merely say 'Here is some data.'"；"Most of our graphics can stand on their own"。 |
| NYT：重要內容不藏 hover | 原文確認 | S9 Tse 規則 2："If you make a tooltip or rollover, assume no one will ever see it."。 |
| Datawrapper：先全部設灰，再上色 | 原文確認 | S11："I actually recommend graying out all your colorful categories first"。 |
| Datawrapper：直接標註 | 原文確認，有手機例外 | S12："remove the color key and directly label"；但 "On mobile devices, the space is tighter, so the color key will be shown at the top"。 |
| Tufte：small multiples 同尺度同設計 | 原文確認 | S13："Constancy of design puts the emphasis on changes in data, not changes in data frames"；"small multiples are the best design solution"（作者主張）。 |
| Cairo：好圖五特質，真實第一 | 原文確認，但**來源掛錯** | 站內掛 The Functional Art 樣章（S14），樣章裡沒有五特質。五特質出自 The Truthful Art ch.2（S15 目錄：Truthful／Functional／Beautiful／Insightful／Enlightening）。S14 有的是 "what you show can be as important as what you hide"。 |

#### 彼此一致（最可靠，可當 skill 的硬規則）

1. **直接標註取代圖例**：FT（S2）、BBC cookbook（S4）、Datawrapper（S12）一致；Franconeri 綜述（S20）引 Lohse 1993 等給出實證理由（來回看圖例造成減速），原文 "instead of legends, use direct labels whenever possible"。
2. **灰底＋單一強調色**：FT「紅線在灰線裡」、Datawrapper「先全灰」、Economist「降不透明度」、Knaflic（S16/S17）「base color + single highlight color」。實證：Ajani 2021（S21）的 focus 條件含「用獨特顏色突顯一部分資料」，提升了回憶裡與故事相關的結論。
3. **標題寫結論、加標註**：FT、NYT（Cox）、Datawrapper、Knaflic 一致；實證 S21、S22、S24、S44 都支持「標題會左右讀者帶走的訊息」。
4. **長條從 0 開始**：FT、Economist（S6 Corbyn 案例）一致；Correll 2020（S23）實證：截斷軸會誇大效果，即使加了截斷提示也一樣。
5. **類別少**：Economist ≤4、Wong ≤5（站內二手）、日本図解 2–4 色（S46）、Flourish 6–8 色；數字不同但方向一致。

#### 規範之間的衝突（不選邊，列給讀者）

| 議題 | 一方 | 另一方 |
|---|---|---|
| 圖例 | FT／BBC cookbook／Datawrapper：不用圖例 | C4 model（S39）："all diagrams should have a key/legend"；BBC 程式預設也保留圖例在上方；Datawrapper 手機版顯示圖例 |
| 折線要不要從 0 | FT 只要求 column 從 0 | Economist（S6）引 Gagnon：折線不從 0 時，資料下方至少留 33% 空白；FT 延伸閱讀列「折線不必從 0」 |
| 標題放什麼 | 編輯部：寫結論 | C4（S39）："Every diagram should have a title describing the diagram type and scope"（寫圖型與範圍，不寫結論） |
| 框線 | 站內、日本 fbicenter（S46）「図形の枠線をなくす」、NN/g | 日本日高由美子（S48）把「囲み」列為三大基本零件之一；C4 圖本身就是框＋線 |

### 3.2 專書主張：實證或作者主張

| 作者 | 主張 | 證據等級 | 支持／反證 |
|---|---|---|---|
| Tufte | data-ink ratio 最大化、刪 chartjunk | **作者主張** | S20 綜述："there is only mixed evidence that this practice improves aesthetic ratings and little evidence that the prescription affects objective performance"。Inbar 2007（S28，87 名學生）偏好**非極簡**長條圖；Gillan & Richman 1994（S20 轉引）刪刻度變快、刪其他元素變慢。 |
| Tufte | small multiples 是最佳解 | 作者主張；實證部分支持 | Ondov 2019（S29，約 200 人）：找「變化最大的項目」時，**疊在一起（overlaid）與動畫都勝過並排的 small multiples**；比相關性時鏡像並排最好。結論：small multiples 不是所有比較任務的最佳解。 |
| Cairo | 五特質（真實、實用、美、有洞見、啟發） | 作者主張（規範框架） | 沒有實驗檢驗；用作檢查清單。 |
| Knaflic | 去雜訊、聚焦、一個強調色、強調不超過畫面 10% | 作者主張；**部分已被實驗檢驗** | Ajani 2021（S21，Knaflic 是共同作者）：只去雜訊 → 只提升「專業感」評分，重畫圖與寫結論**都沒有**比雜亂版好（重畫圖 Est = 0.13, p = 0.81；寫結論 Est = 0.17, OR = 1.19, p = 0.67；N = 24）；去雜訊＋聚焦（結論標題＋上色＋標註）→ 寫出與故事相關結論的機率是雜亂版的 2.96 倍。限制：大學生、記憶作業，作者自言不確定能推到即時理解。「10%」只有二手（S17 讀書筆記）。 |
| Kosslyn | 八個心理原則（相關性、適當知識、顯著性、可辨別性、知覺組織、相容性、資訊變化、容量有限） | 原則從心理學文獻推出；**2012 實證只量「違反多常見、多煩人」** | S18：每份簡報平均違反 6.23 類；觀察者常認不出違規，認出了也說不出原因。**沒有測「遵守原則能不能提升理解」。** Chabris & Kosslyn 2005（S38）另提「表徵對應原則」：圖要像腦內表徵那樣呈現資訊（作者主張）。 |
| Munzner | what-why-how；expressiveness（通道類型配資料類型）、effectiveness（最重要的屬性用排名最高的通道） | 框架是作者主張；**通道排名**建立在 Cleveland & McGill、Heer & Bostock 等實驗上 | S19 投影片原文："effectiveness principle – encode most important attributes with highest ranked channels"；"expressiveness principle – match channel and data characteristics"。反證方向：排名只量「讀值精確度」，S20 指出看整體統計（平均、極值）時視覺系統快得多，任務不同排名不同。 |

### 3.3 概念圖解（無數據）

**主張 1：圖比文字好，前提是讀者會用它。**
- Larkin & Simon 1987（S30，理論＋計算模型，非受試者實驗）：資訊相同時，圖的優勢來自「依位置索引」，相關資訊放在一起，省掉搜尋；也把文字裡隱含、需要推論的資訊直接顯示出來。原文："Diagrammatic representations also typically display information that is only implicit in sentential representations and that therefore has to be computed"；圖值不值一萬字取決於 "what productions are available for searching the data structure, for recognizing relevant information"——讀者沒有讀這種圖的能力，優勢就不存在。
- Levie & Lentz 1982（⚪，經 S38 轉述；ERIC 摘要寫的是 55 個實驗，與轉述的 46 個可能是不同層次的計數，未讀原文無法判斷）：46 個實驗中 45 個顯示圖改善記憶或理解；**純裝飾的圖反而讓成績變差**。常被引用的「323%」來自其中**單一一個**依指示操作的研究，不能當成通則（RE:LAB S45 引了這個數字，未附來源）。

**主張 2：框、線、箭頭有自己的語意，畫了就會被讀。**
- Tversky 2011（S31，綜述）："Lines are naturally produced and interpreted as paths connecting entities"；"Lines connect, bars contain"（Zacks & Tversky 1999：同一份資料畫成線會被讀成趨勢，畫成長條會被讀成離散比較）。平行座標等連線圖 "should be used with caution, and only when the lines are meaningful as connectors"。
- 箭頭：S31 "Arrows suggest many possible asymmetric relations ... Their ambiguity can cause misconceptions and confusion"；箭頭被用來標示、表順序、時間或因果、表運動或力。科學與工程教科書調查發現同一張圖裡箭頭有多種意思、"with no visual way to disambiguate them"。
- Heiser & Tversky 2006（S32）：實驗 1（67 名史丹佛學生）描述機械圖，有箭頭組的功能性描述 M = 2.24 vs 無箭頭 1.26（F(1,61) = 10.9, p < .01）；無箭頭組描述結構較多。實驗 2：讀功能性描述的人 66.7%（62/93）畫了箭頭，讀結構性描述的只有 15.5%（16/103），而且這 16 人全是自評機械能力高的人。**意義：要講「怎麼運作」就畫箭頭；只講「由什麼組成」就別畫箭頭，否則會被讀成流程。**
- 實務規範對應：C4（S39）"Every line should represent a unidirectional relationship"、"Every line should be labelled ... avoiding single words like 'Uses'"；Ilograph（S40）"unlabeled arrows are almost always wrong"、不要混抽象層級。這些是作者主張，但與 Tversky 的箭頭歧義研究方向一致。

**主張 3：流程與架構圖，版面和拆分會改變理解。**
- Figl, Soffer, Weber 2024（S34，70 人眼動）：流程模型中**控制流模式可見**最重要；方向轉折越多，注意力越被拉到無關區域，但只要模式仍可見，理解受影響較小。
- Schreiber et al. 2024（S37）：拆成子流程對「局部任務」有利（抽象化），對「跨子流程任務」有害（碎片化），認知負荷上升。→ 一張圖拆成多張不是免費的。
- **反證**：Heijstek et al. 2011（S33，47 名業界與學界開發者）：架構文件裡**圖和文字溝通效率沒有顯著差異**，主要讀文字的人分數反而顯著較高；圖也沒有幫到英語非母語者。博論補充：讀者仍傾向先看圖，答拓撲問題時看圖。

**主張 4（2024+）：概念圖幫助建立因果模型，但不一定提高選擇題分數。**
- Subramonyam et al. 2024（S35，127 人，MTurk）：讀科學短文時附因果模式圖，寫出的解釋包含較多正確節點與連結（0.744 vs 0.627，η² = .073），尤其是**中間環節**；**選擇題測驗沒有差異**。
- Schmidt et al. 2024（S36，24 人，受試者內）：讓人畫概念圖解釋系統，正確功能命題 12.1 vs 口述 9.3（d = 0.79），但命題總數較少、耗時較長。

### 3.4 工作室與非英語圈方法

- **RE:LAB（S45，✅）**：五法則原文確認——「重點……如果超過三個，其實就等於沒重點」；資訊層次「不是單純的簡化資訊」；完形四傾向；顏色；互動（問句）。本文的三個統計數字（323%、25%、17%）沒有附來源，323% 已追到 Levie & Lentz 轉述的單一研究（見 3.3）。
- **日本図解實務（S46–S48，✅）**：fbicenter 2024 的九條＝主次大小對比、整體收成長方形、留白、**去框線**、**弱化箭頭**、圖示風格一致、不用原色、依功能分色、2–4 色；LIG 2022 相同方向（色 3–4 種、「囲いはシンプルに」「矢印と表の線はひかえめに」「一度使ったアイコンに別の意味を持たせない」）。日高由美子把「囲み・矢印・人」當入門三零件。→ 日本實務在「少框、弱化箭頭、色數少」上和英語圈編輯部一致；分歧在入門教學把框當基本零件。
- **香港 SCMP（S49，✅，2024）**：五步驟＝點子（含與新聞無關的 off-agenda 題）→ 研究（可佔專案一半時間，含實地走訪、史料、政府文件）→ 草圖（讓文字記者看懂概念）→ 製作（粗稿到細稿、手機桌機測試）→ 發布前做可用性與可讀性測試。
- **Kurzgesagt（S50，✅）**：研究（約 10 頁至數十頁研究文件）→ 劇本約十幾稿 → 素描階段討論「最好的視覺隱喻」→ 插畫 → 旁白決定動畫節奏 → 音樂。每支影片至少諮詢兩位專家，事實查核列出逐句來源（15–50 頁 source sheet），QA 有檢查清單，在素描後、分鏡定稿後、第一次算圖後各跑一次，檢查「資訊圖標示正確、數字前後一致且與來源相符」。官方另說一支影片約 1,200 小時、約 200 個畫面（✅ YouTube 逐字稿：「On average, 200 panels need to be illustrated in Adobe Illustrator.」「at least 1,200 hours for a single Kurzgesagt video.」；2–3 位插畫師畫 8–12 週，2–3 位動畫師做 8–10 週）。
- **Information is Beautiful（S51，✅）**：好圖四要素＝資訊、故事、目標（功能）、視覺形式；少了故事會「無聊」，少了功能會「無用」。作者自述是個人經驗框架。
- **韓國、中國大陸**：本輪搜到的韓文頁是軟體商行銷文（3 色限制），不夠格當來源；中國大陸新聞編輯部（澎湃美數課等）的公開方法文未搜到。列為缺口。

### 3.5 反證：被研究推翻或削弱的常見建議

| 常見建議 | 研究怎麼說 |
|---|---|
| 「去雜訊」本身就會讓圖更好懂 | 削弱：S21 只去雜訊不改善回憶；S20 整體證據 mixed；S28 一般人偏好非極簡版。真正有效的是「聚焦」（結論標題＋上色＋標註）。 |
| chartjunk／插圖一律有害 | 分情況：S26（20 人，單尾檢定，樣本小）嵌入式插畫 2–3 週後回憶較好；S27 圖示**承載資料**時無害甚至有利，**多餘的裝飾圖**讓回憶誤差增加約 45%；S38 轉述 Levie & Lentz：純裝飾圖降低表現。→ 規則應寫成「圖像要編碼資料或主題，不能只是裝飾」。 |
| 標註越多越好 | 有邊界：S22 偏好多標註，但有可觀少數偏好純文字；S41（2025，Tamil n = 557、Arabic n = 539）英語讀者偏好重標註，Tamil／Arabic 讀者偏好全文字或少標註，全文字理解正確率最高；S42（CHI 2025）文字的資料事實＋視覺標註會**放大確認偏誤**（當它符合讀者既有立場時）。 |
| 標題是中性的 | 推翻：S24 標題立場左右了 77% 帶立場的回憶訊息，83% 的人仍自認圖是中立的；S44（2026，42 人、2,087 筆）標題字數與訊息類型顯著影響辨認出的模式，但視覺上有單一明顯結構時，中性標題也能被讀對。 |
| 有截斷提示就可以截斷長條 | 推翻：S23 即使加了明確的截斷視覺提示，誇大效果仍在。 |
| small multiples 是比較的最佳解 | 削弱：S29 依任務不同，疊合或動畫更好。 |
| 架構／概念圖一定比文字好 | 削弱：S33 架構文件圖文無顯著差異；S35 因果圖改善解釋品質但選擇題無差異；S30 圖的優勢以讀者會讀為前提。 |

---

## 4. 衝突與未解（列出來，不選邊）

1. 圖例：編輯部「不用」vs C4「一定要有」。可能的調和是受眾不同（一次性閱讀 vs 反覆查閱的技術文件），但沒找到直接比較的研究。
2. 標題寫結論 vs 寫圖型範圍（C4）；以及寫結論會放大偏誤（S24、S42）——「說清楚」與「不帶偏」之間的取捨沒有共識。
3. 去框線（站內、日本 fbicenter）vs 框是基本零件（日高、C4）。沒找到概念圖「有框 vs 無框」的理解實驗；Tversky 只說框會被讀成「容器／分類」。
4. 標註量：英語母語偏好重標註，其他語言讀者未必（S41）。**繁中讀者沒有資料**——對本系列是直接的缺口。
5. 折線從 0：FT 不要求；Economist 給 33% 留白經驗值；Correll 認為應依「有意義的效果大小」決定，沒有二元規則。
6. Burn-Murdoch 的「Z 形閱讀順序」研究出處未知；Borkin 2016 全文讀過，支持「標題先被看、被記住、放上方較好」，但沒有報告順序。另外 Borkin 發現圖例是被回頭注視最多、注視時間最長的元素之一，可當「圖例有成本」的旁證。
7. **補查後更正（S21 Ajani 2021）**：舊稿把 Est = 0.13、p = 0.81 寫成「回憶與結論」的比較；全文顯示這組是「重畫圖」雜亂 vs 去雜訊，「寫結論」那組是 Est = 0.17、OR = 1.19、p = 0.67。兩組都不顯著，「只去雜訊不改善記憶」的結論不變。另：Levie & Lentz 1982 的實驗數，ERIC 摘要寫 55，S38 轉述寫 46，原文付費未能核對。

---

## 5. 五關自查

| 關卡 | 結果 |
|---|---|
| 1 一手來源 | 編輯部規範全部回到原始碼、樣式指南 PDF 或作者原文；FT 的實驗說法只有講座轉述，已標二手並對應到 Stokes 2022 原文。補查後 Inbar 2007、Heijstek 2011（博論章節版）、Schreiber 2024 改為 ✅；Figl 2024 為 ⚪；Truthful Art 為 ✉️；Mind in Motion 未讀正文（以 Tversky 2011 全文代替）。 |
| 2 證據類型 | 每條標了實證／作者主張／規範；實證列了樣本、量什麼。Kosslyn 2012 明確標注「量違規頻率，不量理解」。 |
| 3 時效 | 子題 1：GIJN 2025、Reuters graphics-components 現行版；子題 2：Ajani 2021＋Franconeri 2021（近年驗證）；子題 3：S34–S37（2024）；子題 4：SCMP 2024、fbicenter 2024；子題 5：S41（2025）、S42（2025）、S43（2024）、S44（2026）。皆有 2024+。 |
| 4 反證 | 主動搜了 declutter 無效、chartjunk 有益、架構圖不勝文字、標註量文化差異、標題偏誤；見 3.5。 |
| 5 飽和 | 子題 1、2、3 已換關鍵字重搜，結果重複。子題 4 未飽和：韓國、中國大陸只搜了一輪，沒有可用的一手來源。 |

---

## 6. 對系列文的建議

1. **〈編輯部的規則，哪些有證據？〉**——把 FT／BBC／Economist／Reuters／NYT／Datawrapper 的規則排成三欄：大家都同意且有實驗（直接標註、灰底單色強調、結論標題、長條從 0）、大家同意但沒實驗（類別 ≤4）、彼此衝突（圖例、框）。讀者讀完能拿到一張「可以放心照做」的短清單。
2. **〈去雜訊沒你想的有用，聚焦才有用〉**——Tufte data-ink → Inbar、Franconeri 綜述 → Ajani 2021 的三組對照。讀者讀完會先做「結論標題＋一個顏色＋標註」，而不是先刪格線。
3. **〈標題會帶風向〉**——Kong 2018、Stokes 2022、Li 2025、Lim 2026、Arunkumar 2025。讀者能寫出清楚但不誤導的標題，也知道標註量要看受眾。
4. **〈箭頭不是裝飾：框、線、箭頭的語意〉**——Larkin & Simon、Tversky、Heiser & Tversky、C4／Ilograph、2024 流程模型研究、Heijstek 的反證。讀者能判斷「這裡該不該畫箭頭、箭頭上該寫什麼、要不要拆成兩張圖」。
5. **〈資訊設計工作室怎麼做一張圖〉**——RE:LAB、SCMP、Kurzgesagt、McCandless、日本図解並排比較流程：研究佔多少時間、哪一步找隱喻、何時做查核與 QA。讀者能套用一套「研究 → 草圖 → 查核」的流程；後段 AI 工程師篇可直接把 Kurzgesagt 的 QA 檢查點改寫成 agent 的驗收關卡。

站內 references 建議修正（交給主 session 決定，未改檔）：
- BBC「其餘 #dddddd」改掛 Datawrapper，或刪。
- Reuters 來源改為 graphics-components。
- Cairo 五特質來源改為 The Truthful Art。
- FT 實驗句改成「讀者**偏好**多標註版本（Stokes 2022）」；「長條從 0」補「折線不必」。
- checklist 加「沒有承載資料的插圖是負分（Haroz 2015）」。

---

## 7. toolDegradation 紀錄

| 工具 | 目標 | 結果 | 改用 |
|---|---|---|---|
| Groundlane web_fetch | bbc.github.io/rcookbook | 頁面超過 2MB 下載上限，只拿到開頭 | curl 抓 GitHub raw `index.Rmd`、`bbc_style.R` |
| Groundlane web_fetch | medium.economist.com | DEADLINE_EXCEEDED | jina read_url（逾時 422）→ curl（逾時，背景失敗）→ Exa web_fetch_exa 成功 |
| Groundlane paper_search | Semantic Scholar | RATE_LIMITED（4 次） | Groundlane web_search＋Exa 搜尋找開放 PDF，curl＋pdftotext 讀全文 |
| jina read_url | gijn.org | Cloudflare 驗證頁 | Exa web_fetch_exa 成功 |
| jina read_url（question 模式） | — | 需要 API key，改回全文 | 改用 Exa |
| curl | Borkin 2016（massvis、Harvard VCG、DASH 三個連結）、Bateman 2010、Haroz 2015 的原連結 | 回 HTML 不是 PDF | 三篇都改用 Exa 搜到的開放鏡像（Borkin：olivalab.mit.edu）讀到 |
| Groundlane web_search | provider brave／tavily | 部分查詢 unavailable | 由 exa 單一來源回結果 |
