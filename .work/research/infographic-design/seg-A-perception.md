# 段落 A：感知與視覺編碼——讀者怎麼「看」一張圖

研究日期：2026-12-08～09。全文以 curl＋pdftotext 抽取後用 grep 找原文句，引句皆可在下列網址的 PDF／HTML 找到。

## 1. 子題清單

| # | 子題 | 核心問題 |
|---|---|---|
| A1 | 視覺編碼準確度排序 | 位置／長度／角度／面積／顏色的排名從哪來、還成不成立、換任務會不會變 |
| A2 | 圓餅、面積、3D 的實證爭議 | 圓餅到底差在哪、什麼任務不差；3D 的代價有多大 |
| A3 | 前注意處理與完形分組 | 哪些「一眼跳出」有實證；分組靠位置還是靠框 |
| A4 | 顏色 | 類別色上限、強調色、色盲、知覺均勻色階、語意色 |
| A5 | 字級與小螢幕 | 最小可讀字級、手機／手錶看圖、中文字的差異 |

## 2. 來源表

讀取程度：✅ 讀過全文（附網址）／⚪ 整條管道試完仍無公開全文／✉️ 只在登入區（補查紀錄見 gap-closure.md）。

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| S1 | Cleveland & McGill, Graphical Perception (JASA 79:387) | 1984 | 實證＋理論 | ✅ | https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf |
| S2 | Heer & Bostock, Crowdsourcing Graphical Perception (CHI) | 2010 | 實證（複製） | ✅ | https://vis.stanford.edu/files/2010-MTurk-CHI.pdf |
| S3 | Kay & Heer, Beyond Weber's Law (TVCG) | 2016 | 實證（二次分析） | ✅ | https://www.mjskay.com/papers/infovis2015-ranking-correlation.pdf |
| S4 | McColeman, Yang, Brady, Franconeri, Rethinking the Ranks of Visual Channels (TVCG) | 2021 | 實證 | ✅ | https://arxiv.org/pdf/2107.11367 |
| S5 | Davis et al., The Risks of Ranking (TVCG 30(3), 2024 正式刊出) | 2022/2024 | 實證（複製） | ✅ | https://mucollective.northwestern.edu/files/2022-perception-individual-differences.pdf |
| S6 | Lee, Park, Chang, Seo, Revisiting Channel Effectiveness (TVCG) | 2026 | 實證 | ✅ | https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf |
| S7 | Saket, Endert, Demiralp, Task-Based Effectiveness of Basic Visualizations (TVCG) | 2019 | 實證 | ✅ | https://arxiv.org/pdf/1709.08546 |
| S8 | Bertini, Correll, Franconeri, Why Shouldn't All Charts Be Scatter Plots? (VIS) | 2020 | 作者主張（立場論文） | ✅ | https://arxiv.org/pdf/2008.11310 |
| S9 | Albers, Correll, Gleicher, Task-Driven Evaluation of Aggregation in Time Series Visualization (CHI) | 2014 | 實證 | ✅ | https://graphics.cs.wisc.edu/Papers/2014/ACG14/affordances-preprint.pdf |
| S10 | Schloss, Perceptual and Cognitive Foundations of Information Visualization (Annu. Rev. Vis. Sci. 11) | 2025 | 綜述 | ✅ | https://par.nsf.gov/servlets/purl/10648638 |
| S11 | Skau & Kosara, Arcs, Angles, or Areas (EuroVis) | 2016 | 實證 | ✅ | https://kosara.net/papers/2016/Skau-EuroVis-2016.pdf |
| S12 | Kosara & Skau, Judgment Error in Pie Chart Variations (EuroVis short) | 2016 | 實證 | ✅ | https://kosara.net/papers/2016/Kosara-EuroVis-2016.pdf |
| S13 | Hill, Are pie charts evil? (Information Visualization 24(1)) | 2025（2024 線上） | 實證 | ✅（firecrawl 取 Sage 全文） | https://journals.sagepub.com/doi/full/10.1177/14738716241259432 |
| S14 | Bailey & Gleicher, Anchoring and Alignment: Data Factors in Part-to-Whole Visualization (VIS short) | 2025 | 實證 | ✅ | https://arxiv.org/pdf/2508.01881 |
| S15 | Hill & Imokhai, More than one way to get information from infographic glyphs (Information Visualization) | 2025 | 實證 | ✅（firecrawl） | https://journals.sagepub.com/doi/full/10.1177/14738716251315912 |
| S16 | Zacks, Levy, Tversky, Schiano, Reading Bar Graphs: Effects of Extraneous Depth Cues (J Exp Psych: Applied 4(2)) | 1998 | 實證 | ✅ | https://www.tc.columbia.edu/faculty/bt2158/faculty-profile/files/argraphs_Effectsofdepthcuesandgraphicalcontext.pdf |
| S17 | Wiederich & VanderPlas, Evaluating Perceptual Judgements on 3D Printed Bar Charts (JDS 22(2)) | 2024 | 實證 | ✅ | https://jds-online.org/journal/JDS/article/1367/file/pdf |
| S18 | Svalina, Banić, Kovačević, Interpreting Bar Charts: Effects of 3D Depth Cues on Gaze (Digital 4(4)) | 2024 | 實證 | ✅ | https://www.mdpi.com/2673-6470/4/4/46/pdf |
| S19 | Siegrist, use or misuse of 3D graphs (Behaviour & Information Technology 15(2)) | 1996 | 實證 | ⚪ 期刊更正為 Behaviour & Information Technology 15(2)。T&F 付費；OpenAlex／S2／Unpaywall 無 OA；Keenable 只有 EBSCO（登入）、wikidata、dblp。只用 S7、S13 轉述（見 gap-closure.md） | — |
| S20 | Healey & Enns, Attention and Visual Memory in Visualization and Computer Graphics (TVCG 18(7)) | 2012 | 綜述 | ✅（Wayback 版 PDF） | http://web.archive.org/web/2020/http://www.csc.ncsu.edu/faculty/healey/download/tvcg.12a.pdf |
| S21 | Xiong Bearfield, Stokes, Lovett, Franconeri, What Does the Chart Say? Grouping Cues (TVCG) | 2023 | 實證 | ✅ | https://arxiv.org/pdf/2310.02076 |
| S22 | Bae & Watson, Reinforcing Visual Grouping Cues to Communicate Complex Informational Structure (TVCG 20(12)) | 2014 | 實證 | ✅ | https://vis.cs.ucdavis.edu/vis2014papers/TVCG/papers/1973_20tvcg12-bae-2346998.pdf |
| S23 | Mairena, Dechant, Gutwin, Cockburn, A Baseline Study of Emphasis Effects in Information Visualization | 約 2020（GI，依頁首與引用推定） | 實證 | ✅ | https://hci.usask.ca/wp-content/cache/mendeley-file-cache/668cb985-b192-30ca-84de-31114a9bce59.pdf |
| S24 | Grioui, Amzir, Doerr, Blascheck, Comparing Pre-attentive Visual Variables… Glanceable Visualizations (IEEE VIS short) | 2025 | 實證 | ⚪ IEEE 付費；CSDL 下載連結回目錄 PDF；HAL API 0 筆；Stuttgart puma 只有 bibtex；arXiv 無。以同實驗學士論文 S25 全文補足 | https://doi.org/10.1109/vis60296.2025.00080 |
| S25 | Amzir, Assessing the Use of Pre-attentive Visual Variables for Micro Visualization while in Motion（學士論文，S24 的實驗來源） | 2025 | 實證 | ✅ | https://elib.uni-stuttgart.de/server/api/core/bitstreams/e193f75f-d3ed-4ce7-8ef8-f4308e15e403/content |
| S26 | Lin, Fortuna, Kulkarni, Stone, Heer, Selecting Semantically-Resonant Colors (EuroVis) | 2013 | 實證 | ✅ | https://idl.cs.washington.edu/files/2013-SemanticColor-EuroVis.pdf |
| S27 | Liu & Heer, Somewhere Over the Rainbow: Quantitative Color Encodings (CHI) | 2018 | 實證 | ✅ | https://idl.cs.washington.edu/files/2018-QuantitativeColor-CHI.pdf |
| S28 | Reda & Szafir, Rainbows Revisited (TVCG) | 2021（2020 線上） | 實證 | ✅（firecrawl PDF 解析） | https://scholarworks.indianapolis.iu.edu/bitstream/1805/28432/1/Reda2020Rainbows.pdf |
| S29 | Tseng, Quadri, Wang, Szafir, Measuring Categorical Perception in Color-Coded Scatterplots (CHI) | 2023 | 實證 | ✅ | https://arxiv.org/pdf/2303.15583 |
| S30 | Tseng, Wang, Quadri, Szafir, Revisiting Categorical Color Perception in Scatterplots (EuroVis short) | 2024 | 實證 | ✅ | https://arxiv.org/pdf/2404.03787 |
| S31 | Szafir, Modeling Color Difference for Visualization Design (TVCG) | 2018 | 實證 | ✅ | https://danielleszafir.com/colordiff_vis2017.pdf |
| S32 | Angerbauer et al., Accessibility for Color Vision Deficiencies (CHI) | 2022 | 實證（大規模標註） | ✅ | https://visvar.github.io/assets/pdf/angerbauer2022accessibility.pdf |
| S33 | Crameri, Shephard, Heron, The misuse of colour in science communication (Nat. Commun. 11:5444) | 2020 | 作者主張／規範 | ✅ | https://www.nature.com/articles/s41467-020-19160-7.pdf |
| S34 | Harrower & Brewer, ColorBrewer.org (Cartographic Journal 40(1)) | 2003 | 規範／工具 | ✅ | https://www.cs.rpi.edu/~cutler/classes/visualization/S18/papers/colorbrewer.pdf |
| S35 | Nuñez, Anderton, Renslow, cividis (PLOS ONE) | 2018 | 工具＋模擬 | ✅ 全文 PDF 已讀（PLOS ONE OA）；本段只作背景 | https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0199239 |
| S36 | Schoenlein, Sidibe, Schloss, opaque-is-more and saturated-is-more bias (APP) | 2026 | 實證 | ✅ PMC 全文 https://pmc.ncbi.nlm.nih.gov/articles/PMC12929228/ ："we also found evidence for a new, 'saturated-is-more bias'" | https://link.springer.com/article/10.3758/s13414-025-03172-w |
| S37 | Legge & Bigelow, Does Print Size Matter for Reading? (JOV 11(5)) | 2011 | 綜述＋資料 | ✅（firecrawl 取 PMC） | https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264/ |
| S38 | Wang, Lin, Guo, Visual requirement for Chinese reading with normal vision (Brain & Behavior 9(4)) | 2019 | 實證 | ✅（firecrawl 取 PMC） | https://pmc.ncbi.nlm.nih.gov/articles/PMC6456801/ |
| S39 | Huang S.-M., Font size and style of Traditional Chinese characters on smartphones (Int J Ind Ergon 69) | 2019 | 實證 | ⚪ Elsevier 付費；RG 只有 Request PDF；OpenAlex／S2／Unpaywall／Europe PMC／Keenable 無公開版 | https://doi.org/10.1016/j.ergon.2018.10.002 |
| S40 | Simplified Chinese font size & line spacing on smartphone (Interacting with Computers) | 2021 | 實證 | ⚪ OUP 付費；Keenable、OpenAlex／S2／Unpaywall 無預印本 | https://doi.org/10.1093/iwc/iwab020 |
| S41 | Brehmer, Lee, Isenberg, Choe, Visualizing Ranges over Time on Mobile Phones (TVCG) | 2019 | 實證 | ✅（firecrawl 取 HAL PDF） | https://inria.hal.science/hal-01857469/document |
| S42 | Kim, Moritz, Hullman, Design Patterns and Trade-Offs in Responsive Visualization (EuroVis) | 2021 | 語料分析 | ✅ | https://arxiv.org/pdf/2104.07724 |
| S43 | Grioui, Blascheck, Yao, Isenberg, Micro Visualizations on a Smartwatch While Walking (IEEE VIS short) | 2024 | 實證 | ✅（firecrawl 取 HAL） | https://inria.hal.science/hal-04782873v1/document |
| S44 | Prakash et al., Towards Enhancing Low Vision Usability of Data Charts on Smartphones (TVCG 31(1)) | 2024 | 訪談＋可用性實驗 | ✅ | https://www.cs.odu.edu/~sampath/publications/conferences/2024/vis_2024_yash.pdf |

## 3. 各子題發現

### A1 視覺編碼的準確度排序

**主張 1：「位置 > 長度 > 角度 > 面積 > 體積 > 顏色」來自比例判斷任務，而且 Cleveland & McGill 自己只說這是假設的排序。**
- 證據：S1 先依心理物理學文獻「假設」排序，再做兩個實驗驗證其中幾段。實驗一 55 人、實驗二 54 人，任務是「小的是大的幾 %」，量測 log 絕對誤差。
- 原文：「The following are the 10 elementary tasks in Figure 1, ordered from most to least accurate: 1. Position along a common scale 2. Positions along nonaligned scales 3. Length, direction, angle 4. Area 5. Volume, curvature 6. Shading, color saturation」；效果量：「position judgments were more accurate than length judgments by factors varying from 1.4 to 2.5 … position judgments were 1.96 times as accurate as angle judgments」。
- 限制：只有位置－長度、位置－角度兩組有實驗數據，面積、體積、色彩的排名大多來自理論推導。

**主張 2：群眾外包的複製大致重現排名，但「角度比長度差」沒有被證實。**
- 證據：S2 用 MTurk 複製（每張圖 N=50，全部實驗共 186 名 Turker）。
- 原文：「the rough shape and ranking of judgment types by accuracy (T1-5) are preserved」「psychophysical theory predicts area to perform worse than angle, and both to be significantly worse than position. Theory also suggests that angle should perform worse than length, but the results do not support this.」
- 同篇的額外發現（設計可直接用）：矩形面積判斷時正方形最難（「comparisons of rectangles with aspect ratio 1 exhibited the worst performance」，推測讀者拿邊長當代理）；圖高 40px 時誤差顯著變大，「little benefit for increasing chart height beyond 80 pixels」；格線間距「at least 8 pixels」。

**主張 3（修正）：排名在「個人」與「任務」層級都不穩定。**
- S3（二次分析 Harrison 等 1,687 人的相關性判斷資料）：改用對數模型與貝氏統計後只能給「partial ranking」，並發現「scatterplots are unique in combining low variance between individuals and high precision」。教訓是排名要給群組與不確定性，而不是一條全序。
- S4（49 人，記憶重現 2／4／8 個值）：「The ranking did not hold, even for reproductions of only 2 marks … Other factors besides channel choice had an order of magnitude more influence on performance, such as the number of values … small values were systematically overestimated」。
- S5（109 人、130,800 次判斷，複製 C&M 比較任務）：「some people show patterns of accuracy that credibly deviate from the canonical rankings」「the effects of variance across individuals can dwarf the mean effects of chart type」。
- S9（582 人，時間序列的彙總任務）與 S10 綜述轉述：點比較時位置編碼較好，但「were better at making summary judgments when interpreting color-based visualizations (opposite of the ranking in Cleveland & McGill)」。
- S7（180 人，5 種圖 × 10 種任務）：「the effectiveness of these visualization types significantly varies across task」。
- S6（2026，crowdsourced，各任務約 105–150 人）：七種通道在準確度、可分辨度、可分離度、跳出度四種任務上排名大幅變動；「length shows only moderate detection effectiveness despite top-tier accuracy, while area achieves the highest detection rates despite poor quantitative accuracy」，並建議「prioritizing hue over luminance or saturation for highlighting when pop-out is the goal」。
- S8（立場論文）：反對把排名推成「所有圖都該是散佈圖」，指出彙總任務、部分占整體的隱喻、記憶度等都不是精確度能涵蓋的。
- 限制：S4、S5 樣本約 50–110 人；S6 是剛出的 2026 論文，作者自己也說面積的跳出優勢「may partly reflect stimulus-level cues」。

**對設計的結論**：排名是「讀精確數值」這一種任務的預設值。圖要回答的是比較單值時，位置／長度優先；要看整體趨勢或平均時，顏色、面積不一定比較差；要讓一個點跳出來時，色相與面積比長度有效。

### A2 圓餅、面積、3D 的實證爭議

**主張 1：讀圓餅主要不靠中心角。**
- S11（研究一招募 102 人、分析 92 人；研究二招募 117 人、完成 96 人；MTurk）：「Both studies point to angle being the least important visual cue for both charts, and the donut chart being as accurate as the traditional pie chart.」
- S12（108 人）：「even variants that do not distort central angle cause greater error than regular pie charts. Charts that distort the shape show the highest error.」——爆開、放大一片、橢圓、方形圓餅都比標準圓餅差。

**主張 2：在「部分占整體」任務，圓餅不比長條差；在「排序、比大小」任務，長條較好。（反證主線）**
- S13（2025，42 人招募、36 人納入分析，含眼動與瞳孔量測認知負荷；樣本為商業分析碩士生）：「bar charts were more precise than pie and donut charts for ranking elements, but all charts were equally accurate for extracting the part-whole relationship … where there were statistically significant differences between charts, the effect sizes were often small」。
- S14（2025，Prolific 60 人）：圓餅與 100% 堆疊條差異不顯著；真正影響準確度的是資料值本身是否接近 25%、50% 這類「錨點」以及是否對齊刻度。「We did not find that chart type had a significant effect on performance and so cannot provide a recommendation of chart type based on performance.」
- S7：圓餅在擷取、範圍、排序、篩選、極值、衍生、分群七種任務與長條和表格一樣準確、一樣快，在相關、異常、分布三種任務較差。
- 歷史反證：Eells 1926（✉️ JSTOR，經 S7 轉述）發現圓餅讀比例比分段長條準；Spence & Lewandowsky 1991（✅ 作者上傳掃描本 OCR）發現圓餅與長條差不多，**只有判斷較複雜時圓餅略勝**，兩者都勝過表格——"there is little to choose between the pie and the bar chart, with the former enjoying a slight advantage if the required judgement is a complicated one"。
- 限制：S13 樣本小且同質；S14 只比圓餅與堆疊條，沒有並列長條。

**主張 3：面積編碼被讀錯，常因讀者拿「高度」當線索。**
- S15（2025）：「almost half of participants' estimates were likely based on the encoding mechanism of relative height, not area, for all two-dimensional glyphs … much more likely to choose relative height if the smaller glyph was over 60% of the size of the larger glyph」。
- 與 S2 的正方形最難一致：讀者會拿一維長度估二維面積。對資訊圖的意涵：用人形圖示或圓圈大小編碼時，要在旁邊寫數字，不能只靠形狀。

**主張 4：3D 有代價，但被高估；鄰近元素的干擾更大。**
- S16（1998）：「The addition of 3-dimensional (3D) perspective depth cues lowered accuracy. This accuracy disadvantage diminished when a short delay was introduced … The height of the judged bar relative to nearby graphical elements also affected accuracy; this effect was about 1 order of magnitude larger」「warnings about accuracy decrements due to 3D shading may be overstated, whereas distortions due to neighboring elements should be of more concern」。
- S19（⚪，經 S7 轉述）：3D 長條準確度與 2D 無顯著差，但較慢；3D 圓餅顯著較不準，可能因部分扇區被遮住。
- S17（2024，38 人）：可旋轉的 3D 渲染與 3D 列印長條沒有顯著較差，但作者承認可能檢定力不足，而且固定視角的 3D 透視圖沒有測（「a far cry from the 3D perspective charts in the original study」）。
- S18（2024，眼動）：特定間隙深度下 3D 長條與 2D 理解度無顯著差異。
- 限制：近年 3D 研究多半樣本小、情境特殊（VR、列印）；沒有新研究替固定視角的 3D 圓餅翻案。

**對設計的結論**：「不要用圓餅」是過度簡化。部分占整體、份數少、值接近 25%／50% 時，圓餅或甜甜圈可以用；要讀者排序或比兩片大小時改用長條。不要爆開、不要變形、不要做 3D 圓餅（遮蔽是實際問題）。站內 `form-chooser.md` 的「圓餅只在 ≤3 份時」是慣例，沒有實證支持「3」這個門檻。

### A3 前注意處理與完形

**主張 1：「前注意」是方便的說法，嚴格的「不需注意力」已被推翻，但「單一特徵 200–250ms 內一眼找到」仍成立；多特徵組合（conjunction）不行。**
- S20 綜述：「We now know that attention plays a critical role in what we see, even at this early stage of vision. The term preattentive continues to be used, however, for its intuitive notion of the speed and ease」「tasks that can be performed on large multielement displays in less than 200-250 milliseconds (msec) are considered preattentive」「conjunction targets cannot be detected preattentively. Viewers must perform a time-consuming serial search」。
- 特徵階層：「during boundary detection Callaghan showed that the visual system favors color over shape … The interference is asymmetric」，因此「the most important data attributes should be displayed with the most salient visual features」。

**主張 2：哪種強調最醒目，研究結論不一致，取決於強度與情境。**
- S23（眼動＋點擊時間＋主觀評分；散佈圖與 MASSVIS 真實圖）：「blur/focus was most prominent, and colour least prominent, with size in between depending on magnitude」。
- S6（2026）：色相與面積的跳出率最高。
- S25／S24（2025，48 人，250ms 曝光，手錶上的長條／折線／進度圖，坐著與走路）：「motion and color yield the best perception rates, while area proves to be the least effective」，而且時間序列圖越複雜，準確度越低。
- 衝突見第 4 節。共通點：強調效果有強度曲線，不是開關；要選夠強的差距。

**主張 3：分組時位置（接近）通常勝過顏色；但要傳達多層結構時，「框」（共同區域）很有效。**
- S21（實驗一 58 人，另有 37、39 人的追加實驗）：讀者先比「組」再比單根長條；「spatial proximity being a stronger grouping cue」「proximity is by far the dominant cue, at least within bar charts」；而且一旦用某種線索分好組，就不會再考慮其他分法。
- S22（125 人，卡片分類＋樹編輯距離）：「communicating complex structure is best done with multiple reinforcing grouping cues; 3) common region (use of containers such as boxes) is particularly effective at communicating structure; and 4) alignment is a weak structural communicator」。
- S10 綜述用 Wickens & Carswell 的「接近相容原則」解釋：視覺上靠近的，應該是讀者要一起比較的。
- 限制：S21 只測長條圖；S22 是概念結構（文字＋圖像）而非數據圖。2024 年 MIPRO 的完形眼動研究（22 人）只讀到摘要，未納入。

**對設計的結論**：數據圖裡要比較的東西就排在一起，不要靠同色把散開的元素綁成一組。概念圖解有兩層以上結構時，外層用框、內層用位置或顏色，多種線索互相加強。「對齊」單獨使用分組效果弱。站內「字不要裝在框裡」的規則針對的是文字標註，與 S22 的「用框表達結構」不衝突，但寫進 skill 時要分清楚。

### A4 顏色

**主張 1：「類別色不超過 7 種」是經驗法則；實驗顯示準確度隨類別數穩定下滑，但 7 不是斷崖。**
- S29（91 人，2–10 類、10 種常見色盤）：「accuracy rate decreases based on the number of categories from 96.4% to 86.6%」「Contrary to past heuristics, we found that performance remained relatively high even for more than seven categories」；色盤的排名會隨類別數改變（7 類以下 ColorBrewer Set3、SFSO Parties 表現好，更多類別時 D3 Cat10 較好）。
- S30（2024，20 種色盤）：「Our results confirm heuristic guidance that hue-based categorical palettes are most effective. However … scalable categorical encoding relies on more than hue variance」（亮度也有貢獻）。
- 限制：任務是散佈圖的平均值比較，不涵蓋「對照圖例辨認是哪一類」。

**主張 2：標記越小、越細，需要的色差越大。**
- S31（461 人）：「just noticeable color difference generally varies inversely with the thickness of a mark and that elongated marks … are more discriminable」。對手機與細線圖：顏色差要比在大色塊上挑選時更大。

**主張 3：彩虹色階在「讀數值」任務最差；但在「需要分辨區段」的推論任務可能有優勢。**
- S27（每個實驗 54–56 人）：「a naïve rainbow colormap performs the worst among all colormaps considered」「Viridis excels in accuracy while jet is the most error-prone」；另發現「dark regions set against a white background afford much worse color discrimination than that predicted by perceptual color space models」。
- S28（180 人＋60 人）：「Contrary to conventional guidelines, participants were more accurate when viewing colormaps that cross a variety of uniquely nameable colors … cognitive advantages for colorful maps like rainbow … no evidence that color categorization would lead observers to infer false data features」。
- S33（作者主張）：彩虹與紅綠配色會扭曲資料、色盲讀者讀不到；引用全球約 8% 男性、0.5% 女性有色覺缺陷。
- 限制：S28 的任務是比較模型生成的純量場，不是讀單點數值。

**主張 4：色盲友善不只是換色盤。**
- S32（1,710 張 VIS 論文圖、200 名群眾標註者、30,000 筆評分）：約 60% 的圖被評為可讀；「Don't rely on accessible color choices only … issues are often connected to understandability and readability in addition to color」。
- S34（規範）：ColorBrewer 的色盲標示是「approximate evaluations … we would like to see more thorough testing」——工具本身也承認未完整驗證。

**主張 5：語意色（香蕉＝黃）讓讀圖更快；讀者對「深色＝多」有預設。**
- S26（140 人有效）：「Both expert and algorithm assignments improve performance across category types (t(126) = −2.24, p < 0.05) … resonant assignments helped most for the concrete, non-arbitrary categories」。
- S10 綜述（2025）：讀者有「dark-is-more」偏誤，圖例符合時反應更快；直接聯想（海水＝藍）強時可以蓋過深色＝多。語意可分辨度（semantic discriminability）能預測讀者能不能猜對顏色對應哪個概念。
- S36（2026，✅）：除 dark-is-more 外還有 opaque-is-more、saturated-is-more。
- 限制：S26 的效果主要在具體類別（水果、品牌），抽象類別幾乎沒幫助；顏色聯想有文化差異，研究多為美國受試者，台灣讀者未見研究。

**對設計的結論**：類別色盡量少、用色相拉開，但不要因為第 8 類就改圖型；細線、小點要加大色差；數值色階用 viridis 這類知覺均勻、亮度單調的色階，深色代表「多」；有自然聯想時照聯想配色；色盲友善靠「顏色＋直接標籤＋形狀」三件事，不能只換色盤。

### A5 字級、可讀性、小螢幕

**主張 1：最小可讀字級有生理基礎，但視角才是單位，不是 px。**
- S37：「The fluent range extends over a factor of 10 in angular print size (x-height) from approximately 0.2° to 2°. Assuming a standard reading distance of 40 cm … 1.4 mm (4 points) and 14 mm (40 points)」；臨界字級（低於它閱讀速度驟降）「typically lies in the range from about 0.15° to 0.3° depending on the individual」。
- 限制：這是連續閱讀內文的研究；圖上的軸標籤、數字是「找到並辨認」，不是流暢閱讀，臨界值可能不同，目前沒找到直接研究。

**主張 2：中文字的臨界字級比英文大一些。**
- S38（30 名大學生，RSVP）：「The critical font size for Chinese characters was larger than that for English letters (24.2 ± 2.8 arcmin vs. 20.7 ± 1.0 arcmin)」。注意量法不同：英文量 x-height，中文量整字高。中文整字高約等於字身，英文 x-height 約字身一半，換算成同一 font-size 時中文未必比較吃虧——這一步是我的推論，論文沒有算。
- S39、S40（⚪，只有摘要）：繁中 5.5 吋手機實驗（162 人）發現小字反而讀得快（推測因大字要捲動）；簡中 5.9 吋手機（115 人）字級顯著影響閱讀時間與正確率，中大字較舒適。皆為內文閱讀，非圖表。
- **缺口**：沒有找到「中文標籤放在圖表上」的可讀性研究（試過英文與中文關鍵字、台灣碩論庫只有內文閱讀研究）。

**主張 3：手機上看圖，線性版面較快；設計師的主要做法是刪減與重排，不是縮小。**
- S41（87 名群眾受試者，全部用手機）：「participants completed tasks more quickly with linear layouts than with radial ones, there were few differences in terms of error rate」。
- S42（378 組大螢幕／小螢幕成對作品）：最常改的是版面與標註（「serialize layout … one of the most frequent strategies」），其次是互動與敘事；作者要在「資訊密度」與「保住主要訊息」之間取捨，常見做法有移除標註、外移標註、轉置座標軸。
- S2：圖高 40px 誤差明顯變大，80px 以上差異不大；格線間距至少 8px。
- S43（2024，18＋24 人，手錶）：走路的速度越快，讀微型圖越不準。
- S44（2024，26 名低視能者）：放大後失去上下文（資料點與軸標籤脫鉤）是主要障礙。
- 限制：手機研究多為特定圖型；沒有找到 2024 年後專門研究「手機上圖表字級下限」的實驗。

**對設計的結論**：字級用「在預定觀看距離下的視角」決定，不要只抄 px；手機版先刪標註、把並排改成上下排，再考慮縮字；標籤要貼近資料（放大時才不會脫鉤）。

## 4. 衝突與未解（不選邊）

1. **哪種強調最醒目**：S23 說顏色最不醒目（模糊／焦點最強）；S6 說色相跳出率最高；S25 說顏色與閃動最好、面積最差，但 S6 說面積跳出率最高。可能原因：強度設定不同、圖型不同（散佈圖 vs 手錶進度圖）、曝光時間不同（自由觀看 vs 250ms）。
2. **分組靠位置還是靠框**：S21 在長條圖中位置壓倒顏色；S22 在概念結構中框（共同區域）最有效、對齊最弱。兩者任務與材料不同，尚無同一實驗直接比「位置 vs 框」在數據圖上的效果。
3. **7 色上限**：S29 說超過 7 類表現仍高；但作者也說受試者主觀覺得超過 4 類就很難。「讀得準」與「讀得輕鬆」可能是兩件事。
4. **彩虹色階**：S27、S33 說最差／應淘汰；S28 說在推論任務有優勢且沒有造成假特徵。差別在任務類型（讀值 vs 比較整體型態）。
5. **3D**：S16 說 3D 代價被高估；S19（轉述）說 3D 圓餅顯著較差；S17、S18 的新研究無顯著差但檢定力有限。
6. **排名該不該教**：S5、S4 主張個體差異與資料因素大於通道差異；但 S2、S1 的平均效果（位置比角度準約 2 倍）仍穩定。給一般讀者時要說「預設值」而不是「定律」。
7. **中文字級**：S38 顯示中文臨界字級（以整字高計）較大；S39 摘要顯示手機上小字反而快。量法與任務不同，無法直接比。
8. **補查後更正（Spence & Lewandowsky 1991）**：舊稿寫「比較比例組合時圓餅勝過長條」；原文是兩者差不多，"with the former enjoying a slight advantage if the required judgement is a complicated one"，且都勝過表格。另外 S19 Siegrist 1996 的期刊是 Behaviour & Information Technology，不是 Behav Res Methods。

## 5. 五關自查

| 關卡 | 結果 |
|---|---|
| 1 一手來源 | 補查後：S35、S36、Spence & Lewandowsky 1991 改為 ✅；S19、S24、S39、S40 試完整條管道仍為 ⚪（S24 已用同實驗的學士論文 S25 全文補足）；Eells 1926 為 ✉️（JSTOR）。S19 僅以兩篇開放論文的轉述使用，文中已標明。 |
| 2 證據類型 | 實證研究都記了樣本、任務、量測；立場論文（S8）、作者主張（S33）、規範（S34）、綜述（S10、S20、S37）在來源表標出。效果量能取得的已寫（1.96 倍、1.4–2.5 倍、96.4%→86.6%、S2 的 40px／80px／8px 門檻）。 |
| 3 時效 | A1：S5(2024)、S10(2025)、S6(2026)；A2：S13、S14、S15(2025)、S17、S18(2024)；A3：S25/S24(2025)、S6(2026)；A4：S30(2024)、S10(2025)、S36(2026)；A5：S43、S44(2024)。全部子題都有 2024+ 來源。 |
| 4 反證 | 每個子題都有反方：排名（S4、S5、S9）、圓餅（S13、S14、S7）、3D（S16、S17）、強調（S23 vs S6）、分組（S21 vs S22）、7 色（S29）、彩虹（S28）。 |
| 5 飽和 | 每個子題至少換過 2–3 組關鍵字（含 replication、revisited、individual differences、中文關鍵字）。A5 的「中文圖表標籤」換了英中關鍵字都只找到內文閱讀研究，判定為研究缺口而非沒搜到。完形的 2024 眼動研究（MIPRO，22 人）只看過摘要，未納入結論。 |

## 6. 對系列文的建議

1. **〈「位置比角度準」只對一種任務成立〉**——問題：Cleveland & McGill 的排名能用在哪、不能用在哪？讀者讀完能做到：先寫下「這張圖要讀者做什麼判斷」（讀值、比大小、看趨勢、找異常），再選編碼；知道排名是預設值，不是定律。主要來源 S1–S10。
2. **〈圓餅圖平反：什麼時候可以用〉**——問題：圓餅、甜甜圈、3D、面積圖示到底錯在哪？讀者讀完能做到：用三題檢查（是不是部分占整體？讀者要排序嗎？有沒有爆開、變形、3D？）；面積或人形圖示一律附數字。主要來源 S11–S19。
3. **〈讓重點一眼跳出來：強調與分組〉**——問題：怎麼讓讀者先看到對的地方、把對的東西看成一組？讀者讀完能做到：只用一種強調特徵且強度夠大；要比較的放在一起；概念圖多層結構用框＋位置互相加強。主要來源 S20–S25、S10。
4. **〈配色的五個決定〉**——問題：幾種顏色、哪個當強調、數值用什麼色階、色盲怎麼辦、要不要照聯想配色？讀者讀完能做到：用 ColorBrewer／viridis 選色、細線加大色差、深色＝多、加直接標籤。主要來源 S26–S36。
5. **〈手機上的圖：字級、版面、刪減〉**——問題：手機上最小字多大、圖要怎麼改？讀者讀完能做到：用觀看距離換算字級、先刪標註與重排再縮字、標籤貼著資料；知道中文圖表標籤目前沒有直接研究。主要來源 S37–S44、S2。

給 skill（後段）的可轉寫規則：「先標任務再選編碼」「圓餅條件式允許」「單一強調特徵」「類別色依類別數選色盤而非硬上限」「字級以視角定義」，都能寫成可檢查的 checklist 項目。建議回頭修正 `form-chooser.md` 的「圓餅只在 ≤3 份時」為條件式規則（本研究不改 repo 檔案）。

## 7. toolDegradation 紀錄

- Semantic Scholar（Groundlane `paper_search` 與直接 API）：HTTP 429 rate limit，整個研究期間改用 `web_search`。
- Groundlane `web_search`：多數成功（exa、brave）；後段兩次 `RATE_LIMITED`，改用 Keenable keyless API 補搜（成功）。
- Groundlane `web_fetch`：Sage（瀏覽器挑戰無法解）、PMC（reCAPTCHA）失敗 → 改用 firecrawl_scrape 成功（S13、S15、S37、S38）。
- curl 直接下載：HAL（Anubis 機器人檢查）、IU ScholarWorks（Anubis）、Springer（挑戰頁）失敗 → HAL 與 IU 改用 firecrawl PDF 解析成功（S28、S41、S43）；Springer（S36）補查時改從 PMC12929228 讀到全文。
- 原始網址 404 後改用其他鏡像：S2（idl→vis.stanford.edu）、S3（mjskay.com 舊檔名）、S20（NCSU→Wayback）、S26（檔名 SemanticColor）。S1 第一個鏡像是掃描檔無文字層，改用 statsclass.com 的版本。
- Jina MCP：未設定 API key，無法使用。
- arXiv API：S24、S41、S43 無 arXiv 版本。
- ResearchGate：403（S24、S39）。
