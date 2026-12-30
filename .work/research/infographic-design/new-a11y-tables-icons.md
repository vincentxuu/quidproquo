# 新主題研究：無障礙（圖的替代文字）、表格設計、圖示設計

2026-12-09。依 BRIEF-newtopics.md、BRIEF-common.md 執行；未派子 agent。站內已有 `learning/2026-10-14-accessibility-in-teaching-articles.md`（下稱「站內 a11y 篇」）已講：WCAG 對文章元件的逐條要求、WebAIM 問卷、Sharif 2021（34% vs 87%、附資料表 73%）、Lundgard 四層的「盲人讀者偏好第 2、3 層」、W3C 複雜圖片教學、本站 mermaid 實測。本檔不重做這些，只補「資訊圖表」角度；引用時標「站內已有」。
與既有研究的分工：色盲配色主體在 seg-A（Angerbauer 2022、ColorBrewer、viridis），本檔只補 2025 實證與台灣盛行率；圖示當資料單位（Haroz、icon array）在 seg-B；1964 東京 pictogram 與日本測試傳統在 facet-classics；Chartability 的 57% 在 seg-E1。

---

## 1. 子題清單

**主題一：無障礙**
- A1 圖表替代文字要寫什麼、照什麼順序、多長（Jung 2021；Lundgard 2022 的細節補充）
- A2 實際作者寫得如何（Jung 2021 實務盤點、Chintalapati 2022）
- A3 資料表替代：給盲人、給低視能者的效果不同（Jung 2021、Alcaraz-Martínez 2024）
- A4 Chartability：圖表無障礙稽核清單（50 條、14 條 critical）
- A5 色盲：模擬器夠不夠、台灣盛行率（Hue-Man 2025、Kuo 2023、Birch 2012）
- A6 WCAG 與台灣法規：2026 年新版《網站無障礙規範》改採 WCAG 2.2
- A7 編輯部規範：BBC GEL 2024 複雜圖片寫法
- A8 AI 自動產生圖表描述：2024–2026 研究（MATCHA 2026、FigurA11y 2024、Yan 2025 綜述）
- A9 中文 alt text 實務

**主題二：表格**
- T1 什麼時候用表格（Few 2005、Gelman 2002、Datawrapper 2019、認知契合）
- T2 表格勝過圖的反例與 2025 新實驗（Meyer 1997、Katsarava & Gaschler 2025）
- T3 Gelman 2011「表格真的比圖好」是反諷
- T4 Schwabish 十原則（作者主張）與 Remshard 2023 的期刊盤點
- T5 斑馬紋的實證（Enders 2007–08、Tensmeyer 2023、Ji 2024）
- T6 對齊與數字字型（Schwabish、Remshard、Li 2020）
- T7 表格裡加視覺編碼（色階、資料長條）

**主題三：圖示**
- I1 圖示辨識度由什麼決定：具體 vs 抽象、語意距離、熟悉度（McDougall 1999/2009、Isherwood 2007）
- I2 加文字標籤（Wiedenbeck 1999、Leung 2009、Song 2024、NN/g 2014）
- I3 圖示風格：扁平/擬物、線框/實心、一致性（Arledge 2019、Shen 2024、2025）
- I4 ISO 9186-1 理解度測試法與門檻（66–67% / ANSI 85%）
- I5 亞洲資料：廣州醫院標誌 2025、安徽大學生 2024、南京高齡者 2024

---

## 2. 來源表

讀取程度：✅ 讀過全文（或讀過相關章節並抽原文）；🟡 只讀摘要（原因寫在備註）；⚪ 確認無公開全文。

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| A-1 | Jung, Mehta, Kulkarni, Zhao, Kim〈Communicating Visualizations without Visuals〉TVCG | 2021 | 實證（22 名視障者訪談＋實務盤點） | ✅ | https://arxiv.org/pdf/2108.03657 |
| A-2 | Lundgard & Satyanarayan〈Accessible Visualization via Natural Language Descriptions〉TVCG | 2022 | 實證（30 盲＋90 明眼排序） | ✅（補細節） | https://arxiv.org/pdf/2110.04406 |
| A-3 | Chintalapati, Bragg, Wang〈A Dataset of Alt Texts from HCI Publications〉ASSETS | 2022 | 描述性（語料分析） | ✅ | https://arxiv.org/pdf/2209.13718 |
| A-4 | Elavsky, Bennett, Moritz〈Chartability〉EuroVis | 2022 | 規範＋小型使用者研究 | ✅ | https://www.frank.computer/papers/2022-eurovis-chartability.pdf |
| A-5 | Chartability 工作簿（POUR+CAF，50 條、14 critical） | 線上現行版 | 規範 | ✅ | https://chartability.github.io/POUR-CAF/ |
| A-6 | Alcaraz-Martínez 等〈Enhancing statistical chart accessibility for people with low vision〉UAIS | 2024 | 實證（12 名低視能者） | ✅（Jina 全文） | https://link.springer.com/article/10.1007/s10209-024-01111-4 |
| A-7 | Jiang, Arunkumar, Bryan〈The Hue-Man Factor〉TVCG | 2025（2026 卷） | 實證（97＋67/64 CVD＋18 訪談） | ✅（摘要、方法、結論段） | https://chrisbryan.github.io/assets/pdf/jiang2026hueman.pdf |
| A-8 | Kuo, Tsao, Wu〈Prevalence of Congenital CVD in Southern Taiwan〉IJMS | 2023 | 實證（篩檢資料） | 🟡 摘要（MDPI 頁面 HTML 只抓到摘要；數字已足夠，正文為基因分析） | https://www.mdpi.com/1422-0067/24/20/15247 |
| A-9 | Birch〈Worldwide prevalence of red-green color deficiency〉JOSA A | 2012 | 綜述 | 🟡 摘要（Optica 付費） | https://doi.org/10.1364/josaa.29.000313 |
| A-10 | 數位發展部《網站無障礙規範》（115 年 5 月 29 日令，115-11-30 生效） | 2026 | 規範 | ✅（行政院公報 PDF，讀定義、1.1.1、1.4.1、1.4.11、HM1110103E、附件三） | https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032097/ch05/type2/gov87/num11/images/Eg01.pdf |
| A-11 | BBC GEL〈Complex images〉 | 2024-05-30 | 規範（編輯部） | ✅ | https://www.bbc.co.uk/gel/features/complex-images |
| A-12 | W3C WAI〈Complex Images〉教學 | 現行 | 規範 | ✅（站內已有，本檔只引兩段式） | https://www.w3.org/WAI/tutorials/images/complex/ |
| A-13 | Kahn 等〈MATCHA: LLM-Based Chart Summarization for Screen Reader Users〉NLP4PI | 2026 | 實證（N=126 三階段） | ✅ | https://aclanthology.org/2026.nlp4pi-1.24.pdf |
| A-14 | Singh, Wang, Bragg〈FigurA11y〉IUI | 2024 | 實證（14 位作者） | 🟡 只用摘要（全文 PDF 已下載但未逐段讀；本檔只引摘要層級的結論） | https://arxiv.org/pdf/2402.03285 |
| A-15 | Yan 等〈Chart Accessibility: A Review of Current Alt Text Generation〉IEEE Access | 2025 | 綜述（38 篇） | 🟡 摘要（PDF 已下載，未逐段讀） | https://ieeexplore.ieee.org/document/11007153 |
| A-16 | Cardia 等〈Human vs LLM-Generated Alt Text for STEM Image Accessibility〉W4A | 2026 | 實證 | 🟡 摘要（ACM PDF curl 回 HTML 驗證頁；未再走 firecrawl） | https://dl.acm.org/doi/10.1145/3800424.3800457 |
| A-17 | Seo 等〈MAIDR Meets AI〉ASSETS | 2024 | 實證 | 🟡 只看標題摘要（arXiv 號碼查錯，抓到別篇；未補） | https://doi.org/10.1145/3663548.3675660 |
| A-18 | Wang, Srinivasan, Kim〈Enabling Tabular Data Exploration for BLV Users〉DIS | 2024 | 實證（18 名 BLV） | 🟡 摘要（PDF 已下載未讀） | https://pages.cs.wisc.edu/~yeaseulkim/assets/papers/2024_table.pdf |
| A-19 | Yin 等〈"Malicious" Pictorials〉DIS | 2024 | 質性 | 🟡 摘要（ACM 擋 curl） | https://dl.acm.org/doi/10.1145/3643834.3660747 |
| A-20 | doma11〈1.1.1 非文字內容〉、hackmd 檢測碼筆記 | 2026 | 業界中文說明 | ✅（搜尋結果全文段落） | https://doma11.domoidea.com/guide/1-1-1 |
| T-1 | Few〈Effectively Communicating Numbers〉白皮書（Show Me the Numbers 摘要版） | 2005 | 作者主張 | ✅ | https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf |
| T-2 | Few《Show Me the Numbers》2 版 | 2012 | 作者主張 | 🟡 書未讀，只讀同作者白皮書（T-1） | — |
| T-3 | Gelman, Pasarica, Dodhia〈Let's Practice What We Preach: Turning Tables into Graphs〉Am Stat | 2002 | 作者主張＋文獻回顧 | ✅ | http://www.stat.columbia.edu/~gelman/research/published/dodhia.pdf |
| T-4 | Gelman〈Why Tables Are Really Much Better Than Graphs〉JCGS（含討論） | 2011 | 反諷評論 | ✅ 正文（預印本）；🟡 Wainer/Friendly/Wills 討論未讀（T&F 付費） | https://sites.stat.columbia.edu/gelman/research/published/tables4.pdf |
| T-5 | Schwabish〈Ten Guidelines for Better Tables〉J. Benefit-Cost Anal. | 2020 | 作者主張 | ✅ | https://pme-campus.de/wp-content/uploads/2024/05/ten-guidelines-for-better-tables.pdf |
| T-6 | Muth〈What to consider when creating tables〉Datawrapper | 2019 | 規範（業界） | ✅ | https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables |
| T-7 | Remshard & Queenborough〈Design of tables…〉Ecology and Evolution | 2023 | 描述性（>1000 張表盤點） | ✅（Europe PMC 全文） | https://doi.org/10.1002/ece3.10062 |
| T-8 | Enders〈Zebra Striping: Does it Really Help?〉A List Apart（OZCHI 2007 同研究） | 2008 | 實證（244 人） | ✅ | https://alistapart.com/article/zebrastripingdoesithelp/ |
| T-9 | Enders〈Zebra Striping: More Data for the Case〉 | 2008 | 實證（限時作業＋1,200 人偏好） | ✅ | https://alistapart.com/article/zebrastripingmoredataforthecase/ |
| T-10 | Tensmeyer 等〈Web Table Formatting Affects Readability on Mobile Devices〉WWW | 2023 | 實證（590 人、14,000+ 次） | ✅（摘要、導論結果段） | https://thereadabilityconsortium.org/wp-content/uploads/2023/10/Tensmeyer_etal_2023_Web-Table-Formatting-Affects-Readability-on-Mobile-Devices.pdf |
| T-11 | Ji, Perin, Nacenta〈The Effect of Visual Aids on Reading Numeric Data Tables〉TVCG（VIS 2024） | 2024 | 實證（21 人、眼動） | ✅（OSF 預印本） | https://doi.org/10.31219/osf.io/2t3sc |
| T-12 | Katsarava & Gaschler〈Trend evaluation in short time series of climate change data〉SN Soc Sci | 2025 | 實證（190＋206 人） | ✅ | https://link.springer.com/article/10.1007/s43545-025-01165-y |
| T-13 | Meyer, Shinar, Leiser〈Multiple Factors that Determine Performance with Tables and Graphs〉Human Factors | 1997 | 實證 | 🟡 摘要（SAGE 付費；經 T-3、T-12 轉述） | https://doi.org/10.1518/001872097778543921 |
| T-14 | Vessey〈Cognitive fit〉Decision Sciences | 1991 | 理論＋文獻 | 🟡 未讀原文，經 T-12 轉述（Wiley 付費） | https://doi.org/10.1111/j.1540-5915.1991.tb00344.x |
| T-15 | Li 等〈Research on the Influence of Information Alignment on the Performance of HCI〉BDET | 2020 | 實證（16 名男性，中國） | ✅（firecrawl 取得 PDF 全文） | https://dl.acm.org/doi/10.1145/3378904.3378924 |
| T-16 | 〈Take your Time〉資料集：圖／表／加標籤圖對多準則決策一致性 | 2024 | 實證 | 🟡 只有 figshare 資料集摘要，論文本體沒找到 | https://doi.org/10.6084/m9.figshare.25756251.v1 |
| I-1 | McDougall, Curry, de Bruijn〈Measuring symbol and icon characteristics〉BRMIC | 1999 | 常模資料 | 🟡 摘要（Springer hybrid；未下載） | https://doi.org/10.3758/BF03200730 |
| I-2 | McDougall & Isherwood〈What's in a name?〉BRM | 2009 | 實證 | ✅（firecrawl 取得全文） | https://link.springer.com/content/pdf/10.3758/BRM.41.2.325.pdf |
| I-3 | Isherwood, McDougall, Curry〈Icon identification in context〉Human Factors | 2007 | 實證（30 人） | 🟡 結構化摘要（SAGE 付費；ResearchGate 需登入；OpenAlex 無 OA） | https://pubmed.ncbi.nlm.nih.gov/17552310/ |
| I-4 | Wiedenbeck〈The use of icons and labels in an end user application program〉BIT | 1999 | 實證 | 🟡 摘要（T&F 付費；OpenAlex/S2 標 closed；Ingenta 付費） | https://doi.org/10.1080/014492999119129 |
| I-5 | Leung, McGrenere, Graf〈Age-related differences in the initial usability of mobile device icons〉BIT | 2009/2011 | 實證 | 🟡 摘要（closed） | https://doi.org/10.1080/01449290903171308 |
| I-6 | Harley〈Icon Usability〉NN/g | 2014 | 作者主張（業界） | ✅ | https://www.nngroup.com/articles/icon-usability/ |
| I-7 | ISO 9186-1:2014 試讀本（前 11 頁） | 2014 | 規範 | ✅ 試讀範圍（方法、受試者、作答分類）；🟡 驗收門檻在 TC145 文件，未取得 | https://cdn.standards.iteh.ai/samples/59226/10ccdf51569a4aeb87e0b42671a6c0e9/ISO-9186-1-2014.pdf |
| I-8 | ISO 9186-1 與 ISO 7001:2023 官方頁 | 2023–2026 | 規範 | ✅ 頁面（9186-1 標「預計由 ISO/DIS 9186-1 取代」） | https://www.iso.org/standard/59226.html |
| I-9 | Xie & Galea 補充資料：ISO 與 ANSI 理解度測試方法 | 2021 | 方法整理 | ✅ | https://gala.gre.ac.uk/id/eprint/34049/1/34049%20GALEA_Signage_Comprehension_Survey_%28Sup-Info%29_2021.pdf |
| I-10 | Deng, Wang, Li〈Effects of age and cognitive features on comprehension of healthcare symbols in hospitals in Guangzhou〉Sci Rep | 2025 | 實證（50＋50 人、42 個標誌） | ✅ | https://www.nature.com/articles/s41598-025-20128-0 |
| I-11 | 〈The Effects of Icon Characteristics and Metaphors on the Recognition of Icons by Students With Different Knowledge Structures〉IEEE Access | 2024 | 實證（100 人，安徽） | ✅（摘要、方法；結果表未逐格讀） | https://ieeexplore.ieee.org/document/10601164 |
| I-12 | Song, Lin, Tang〈Developing icons for older adults: icon design categories, text labels, and learning strategies〉Int J Ind Ergon | 2024 | 實證（南京） | 🟡 Highlights（Elsevier 付費、OpenAlex closed） | https://doi.org/10.1016/j.ergon.2024.103613 |
| I-13 | Arledge〈Filled-in vs. Outline Icons〉UNC 碩論 | 2019 | 實證（1,260 人） | 🟡 摘要（CDR 下載逾時中止） | https://doi.org/10.17615/jqx8-3d26 |
| I-14 | Shen 等〈Skeuomorphic or flat?〉Displays | 2024 | 實證 | 🟡 Highlights（付費） | https://doi.org/10.1016/j.displa.2024.102813 |
| I-15 | Shen 等〈Outline or Solid?〉HFEMSI | 2025 | 實證（27 人） | 🟡 摘要（付費） | https://doi.org/10.1002/hfm.70006 |
| I-16 | 〈Keep it real, keep it simple: icon characteristics on visual search〉BIT | 2023 | 實證 | 🟡 摘要（closed） | https://doi.org/10.1080/0144929x.2023.2286527 |

---

## 3. 各子題發現

### 主題一：無障礙

#### A1 圖表替代文字寫什麼、什麼順序、多長

**主張**：先說圖型與主題，再給軸的範圍、資料趨勢（附區間），最後告訴讀者資料表在哪；趨勢用資料講，不用顏色講；不要加形容詞。
**證據**：Jung 2021。先整理四份指引（WCAG、Penn State、Diagram Center、CFPB），再盤點作者實際寫法，再請 22 名視障者（21 全盲、1 低視能）用自己的螢幕閱讀器聽四種寫法（簡述、趨勢、資料點、含視覺屬性的描述），之後訪談。量的是偏好與質性意見，**沒有量理解正確率**。
**原文**：
- 圖型放最前面："The chart type serves as a 'template' that provides people a starting point for constructing a mental picture of the visualization"
- 用資料不用顏色："use 'the English cluster is located below zero' instead of 'the orange cluster is located below zero'"
- 趨勢附區間："use 'it shows an increasing trend between Jan 3rd to Feb 3rd' instead of 'it shows an increasing trend'"
- 長度："The length suggested by the majority of participants ranges from 2 to 8 sentences"；一位說超過六句會 "overwhelming and confusing"。
- 語氣："Avoid decorating data (e.g., only 10%, very large gap) to maintain objectivity"；受試者 P17 說連 "only" 都像意見。
- 先短後長："place a brief description of the visualization first … then describe it in detail"，可加一句「以下是細節」讓不想聽的人跳過。
**與 Lundgard 2022 的關係**（補站內 a11y 篇沒寫的細節）：2,147 句語料，第 2 層 35.1%、第 3 層 42.9%、第 4 層 12.9%；盲人讀者 63%（19/30）明說不要第 4 層的主觀詮釋；但第 1 層雖整體排最低，卻在 101 次排序被盲人讀者排為最有用，40%（12/30）盲人讀者說最好的描述是多層組合："descriptions which *only* elaborated on x/y and color-coding are almost useless"。所以「圖型＋軸」不是不要寫，是不能只寫這些。
**限制／反證**：Jung 的指引說不要描述顏色，但部分受試者想知道顏色（"it levels the playing field"），偏好因人而異；連續色階的顏色描述則被一致嫌棄。兩篇都只量偏好，沒量讀完後答題正確率。

#### A2 作者實際寫得如何

- Jung 2021：抽 NYT、華盛頓郵報、FiveThirtyEight 共 30 張圖，**全部沒有 alt 或 SVG desc**："we found no alt texts associated with the sampled visualizations"。改抽學術論文（ASSETS、CHI 的 alt text）：幾乎都有主題摘要；ASSETS 集合 73% 寫了軸，CHI 集合只有 34% 寫出圖型。
- Chintalapati 2022（3.4K 則 alt text、899 篇 HCI 論文）："only 50% of alt texts in our sample contain information about extrema or outliers, and only 31% contain information about major trends or comparisons"。
- 意涵：最常缺的正是盲人讀者最想要的第 2、3 層。

#### A3 資料表：盲人要、低視能者不一定用

- Jung 2021：所有受試者都想取得資料；**要真的 HTML 表格**（th/td/tr），不要塞在 alt 裡："The problem is that I cannot use my table navigation commands because this is not an actual table element."（P14）。表格要排序並在表題說明怎麼排序、怎麼算；欄名要短，因為螢幕閱讀器每換一格都會再念欄名；列太多就抽樣並在表題註明。
- Alcaraz-Martínez 2024（12 名低視能者，含 4 名色覺缺陷；Excel 預設匯出 vs Highcharts 無障礙版）：無障礙版在長條與堆疊長條較快（21.3 s vs 44.58 s；23.2 s vs 33.38 s），堆疊長條與折線的完成率較高；**但一般長條圖反而是非無障礙版完成率較高（98.33% vs 91.67%）**。關鍵觀察："users prefer to solve tasks using the chart, even if it is not accessible, instead of using the data table"——低視能者先用殘餘視力看圖，答不出來才查表。圖樣（pattern）對一位全色盲受試者有用，但另一位說 "I prefer colors than textures or patterns"。作者結論：顏色與圖樣要冗餘編碼。
- 站內已有：Sharif 2021 附資料表的圖，螢幕閱讀器組正確率 73%，但時間最長。
- **讀法**：資料表是給螢幕閱讀器使用者的必要條件，不是給低視能者的替代品；低視能者需要的是對比、放大不糊（向量圖）、圖例位置正常、tooltip 不遮圖。

#### A4 Chartability（圖表無障礙稽核）

- 工作簿現行版：7 原則（POUR＋Compromising、Assistive、Flexible）、50 條 heuristic、**14 條 critical**：低對比、內容只有視覺、字太小、有閃爍風險、互動只有一種輸入、沒有互動提示、控制項蓋掉輔助科技、沒說明用途或怎麼讀、沒有標題摘要或圖說、閱讀難度不適當、**沒有表格**、資料密度不當、導覽與互動太繁瑣、不尊重使用者樣式。
- 論文（EuroVis 2022）稽核實例：對比是最常見的 critical 失敗（使用者研究中涉及此條的測試 8 次失敗 7 次，87.5%）；某儀表板只測 10 條 critical 就失敗 7 條。
- **證據類型**：規範彙整＋小型使用者研究（新手稽核者在真實專案上試用），量的是「稽核者自信」，不是讀者表現。工作簿自己說："It is possible to have 0 failures in Chartability but still have accessibility issues."
- 「沒有表格」條的例外："This may be excluded if the chart title, summary, context, or annotations are sufficient at conveying all relevant information"。
- 「資料密度」條自承無實證："we couldn't find any research on this from a cognitive or perceptual perspective"。
- Alcaraz-Martínez 2024 把自己的低視能 heuristics 對照 Chartability，屬同一條線的 2024 驗證。

#### A5 色盲：模擬器看得到顏色、看不到讀圖困難

- Hue-Man 2025（TVCG 2026 卷）：研究一 97 名正常色覺者看 46 張真實圖的原版與模擬紅綠色盲版；研究二 67 名正常＋64 名確診 CVD 看原版；研究三訪談 18 人。結論："simulations capture directional perceptual shifts but fail to reflect the interpretive breakdowns and emotional work described by real CVD users"；"perceptual breakdowns occur not only in high-interference charts but also when redundant encoding or layout scaffolding is missing"；"accessibility must go beyond color correction"。46 張圖裡 "color is often used without sufficient structural support"。
- 與 seg-A 的 Angerbauer 2022（"Don't rely on accessible color choices only"）同向，Hue-Man 是 2025 用真實 CVD 讀者的確認。
- 台灣盛行率：Kuo 2023（高雄學生篩檢）男性紅綠色覺缺陷 3.46%、女性 0.14%；Birch 2012 綜述：歐洲白人男性約 8%，華人與日本男性 4%–6.5%。1968 年台大學生篩檢 5.34%（8,050 名男生）只讀到摘要。**寫文章時不要直接搬「男性 8%」**，台灣讀者約是每 20–30 名男性 1 人。

#### A6 WCAG 與台灣法規

- 數位發展部 115 年 5 月 29 日令修正《網站無障礙規範》，**115 年 11 月 30 日生效**；附件三參考標準列「網頁內容可及性指引 2.2」；13 指引、87 項成功準則。
- 用語釋義第 29 條「替代文字」直接舉圖表例："某個圖表的某張圖片，在圖表後的文字段落中，以文字加以描述，則以圖表的簡短替代文字指出後面有這段描述，即為替代文字的一種可行做法。"
- 稽核碼 HM1110103E：「為非文字內容在相鄰處提供其他位置的長描述連結，或在靠近的文字中提供長描述並在非文字內容的短描述中參照對應」。
- 1.4.11 非文字對比：與相鄰顏色至少 3:1（與站內 a11y 篇一致）。
- 意義：台灣政府網站的法定做法與 W3C 兩段式（A-12）一致：短 alt 指向長描述。

#### A7 編輯部規範：BBC GEL 2024

- "The text description must provide all the information available to a sighted reader. If the information conveyed is also given within the piece, a less detailed text description is acceptable."
- 放不下就改放正文或 HTML 表格／條列："present a chart in an alternative format, such as a bulleted list or an HTML table"。
- **分工規則**："Designers creating complex images must also create a suggested text description to go with their data visualisations"——描述由做圖的人寫，跟圖一起交。
- 例子：原文「Graph showing drug death rates across Europe.」改成寫出圖型、最高者、數值範圍；圖上的註與來源也要以可讀方式提供（圖說或正文）。

#### A8 AI 自動產生圖表描述（2024–2026）

- MATCHA 2026（N=126，三階段；受試者為自認低視能或神經多樣的螢幕閱讀器使用者，**不是全盲**）：需求評估裡，只有 16.6% 能完成跨區域比較加計算的題目。總結性評估（44 組配對）：最佳化提示詞＋可追問，正確率 29.17%→55.00%（d=0.36），信心 2.79→3.15（d=0.44）；摘要長度加倍但可用性仍升。**圖本身的缺陷會讓模型摘要漂移**：缺 y 軸標籤時語意相似度最低（M=0.722）；作者提醒忠實摘要一張截斷軸的圖會把誤導傳下去。限制：只用 Gemini 2.5 Flash。
- FigurA11y 2024（14 位論文作者）：AI 先生草稿、作者再改，能較快寫出較詳細的 alt text（只讀摘要）。
- Cardia 2026（摘要）：LLM 寫的 STEM 圖 alt text 流暢，但在結構細節與形式語意上仍落後人寫的版本，BLEU/METEOR 抓不到無障礙相關錯誤。
- Yan 2025 綜述 38 篇：目前仍以人工寫為主，自動生成是輔助（摘要）。
- **給 skill 篇的意涵**：讓 agent 寫圖表描述時，資料要從原始資料算（Lundgard 指出第 2 層從資料生成很容易、從點陣圖生成很難），不要從圖片反推；圖缺標籤時先修圖。

#### A9 中文 alt text 實務

- 法規層：見 A6，政府規範與 W3C 一致。
- 業界中文說明（doma11 2026）：「複雜圖表｜簡短說明＋在頁面上提供完整的文字或表格｜`alt="2025 年各區人口統計長條圖，詳細數字見下表"`」。
- 中文專屬問題（數字、單位、全半形標點在螢幕閱讀器的念法）：**沒有找到研究**。找到的只有 NVDA 台灣教材說明符號等級（預設「一些」，標點以停頓表示）與 TTS 文字正規化規則說明；這些是軟體行為說明，不是讀者研究。標為缺口。

### 主題二：表格

#### T1 什麼時候用表格

- Few 2005（作者主張）："Tables work best when the display will be used to look up individual values or the quantitative values must be precise. Graphs work best when the message you wish to communicate resides in the shape of the data (that is, in patterns, trends, and exceptions)." 同段開頭："neither is better than the other—they are simply different"。
- Datawrapper 2019（業界規範）多給四種情境：讀者要查自己那一列、要精確數字做決定、讀者已有直覺的資料（年齡）、**要雙向比較**（圖得選一個比較方向，表兩向都能比）、**排名**（"Visualizing ranks might support that false reading"）。
- Gelman 2002 的文獻摘要："tables are best suited for looking up specific information, and graphs are better for perceiving trends and making comparisons and predictions"；另引 Vernon 1952：表格看起來較不嚇人，但不帶來較好表現；偏好表格的多是新手。
- 認知契合（Vessey 1991，經 Katsarava 2025 轉述）：空間型任務配圖，符號型任務（讀精確值）配表。

#### T2 反例與 2025 新實驗

- Meyer, Shinar, Leiser 1997（摘要）："Tables led to faster responses for all tasks, and the accuracy for tables was equally high or higher than for graphs"——讀精確值、比較、趨勢、找最大值都包括。Meyer 1999 的解釋（經 Gelman 2002）：資料集太小（3×5）時，圖的組織優勢出不來。
- Katsarava & Gaschler 2025（實驗一 N=190：判斷 8 年氣候資料趨勢；實驗二 N=206：預測下一年值）：正確率圖 90.53% vs 表 85.79%（p=.08，不顯著）；圖較快（有標籤組 17.98 s vs 23.44 s）、信心較高；預測時圖的估計較接近線性外推、離資料平均較遠（d≈0.29–0.34）。作者明說與 Meyer 1997 等「表格較好或無差」的結果不相容。
- 〈Take your Time〉2024 資料集摘要：多準則決策裡表格帶來最高決策一致性（只讀摘要）。
- **讀法**：任務決定格式這個結論沒變；2025 的資料是「判斷趨勢與外推」任務，圖較快、較有信心，正確率沒差。

#### T3 Gelman 2011 是反諷

- 預印本開頭說明寫作目的 "to elicit lively discussion"，文中"in the voice of a hypothetical old-school analytical statistician"；作者自己 "if graphs really are so wonderful and underused in applied statistics (as I in fact believe)"。
- 文中「表格至少四位有效數字、照軟體預設、用程式變數名當列名」都是反話。**系列文若引用，不能寫成「Gelman 主張表格比圖好」**。可引用的正面論點：標準化格式讓專家讀者快速找到數字（文中經濟學期刊的例子），這段半真半諷，要標明。

#### T4 Schwabish 十原則與期刊盤點

- Schwabish 2020 十條（作者主張，**論文中無實證測試**）：1 表頭與表身分開；2 用淡分隔線不用粗格線；3 數字與其欄名靠右、沿小數點或千分位對齊；4 文字與其欄名靠左；5 精度適當；6 用行列間距引導閱讀方向；7 單位不要每格重複；8 標出離群值；9 分組並加大組間留白；10 適當時加視覺化（如熱度圖、走勢小圖）。
- 數字字型原文："Always use fonts that have 'lining numbers,' meaning all the numerals rest on the baseline"；並提醒 "the numerals are not always the same size"（等寬數字問題）。
- 規則 4 的理由是 "The English language is read from left to right"——中文橫排同樣成立，但沒有中文研究。
- Remshard & Queenborough 2023：彙整準則成三原則（助比較、減雜訊、增可讀），盤點 43 本生態與演化期刊 >1000 張表：多數沒有粗格線、易讀，**但多數不利於縱向比較數字**；建議 "right‐flush alignment of numeric columns typeset with a tabular font"。也承認 "whether tables used … a tabular font was hard to evaluate objectively"。

#### T5 斑馬紋

| 研究 | 樣本 | 任務 | 結果 |
|---|---|---|---|
| Enders 2007/08 研究一 | 244 人線上 | 6 題查表，不限時 | 正確率無顯著差；速度不一致；46% 偏好斑馬、33% 無所謂 |
| Enders 2008 研究二 | 線上，每題限 15 秒，素面／加線／斑馬 | 8 題 | 斑馬在 3/8 題正確率較高（另 1 題 p=0.0545），其餘無差 |
| Enders 2008 研究三 | 約 1,200 名澳洲成人（Newspoll） | 六種樣式選最有幫助 | 單色單列斑馬 31% 選最好、4% 選最差；加線版 20% |
| Tensmeyer 2023 | 590 人手機、14,000+ 次、28 張表 | 手機查表 | **斑馬與列框線不加速，但受試者偏好**；較小的格距與凍結表頭較快 |
| Ji, Perin, Nacenta 2024 | 21 人（招 24）、眼動 | 找欄最大、找列最大、查值、比較比例差 | 色階與資料長條幫「找最大值」；**比例差比較只有斑馬有幫助**；查值也是斑馬最快；主觀排名斑馬第一；沒有任何情況素面表優於有輔助 |

- Ji 2024 自己的文獻回顧："We only identified three empirical studies of zebra"。
- Enders 的結論："the safest option is to shade the alternating, individual rows of your table with a single color"，做不到就每列畫一條線。
- Datawrapper 建議只在「長而多欄」的表加灰條紋。
- **讀法**：斑馬紋在簡單查值上沒有一致效果，在需要橫向追列、反覆往返的任務上有幫助；讀者普遍偏好；不會變差。

#### T6 對齊與數字字型

- 靠右對齊、等寬（tabular）數字：Schwabish、Remshard、Datawrapper 都主張，**唯一找到的實驗是 Li 等 2020**（16 名男性，中國國防科大，作業系統介面）：編號、時間等數值類型，對齊方式對搜尋表現無顯著差（如 F(2,30)=1.780, p=0.186）；小數位固定的值（速度、航向）在正確率無差下，靠右對齊加快搜尋；受試者主觀偏好置中或靠左，且在時間類達顯著（χ²=6.125, p=0.047）。樣本小、情境特殊。
- 結論：靠右對齊的實證很薄，理由主要是「讓位值上下對齊方便比大小」；這點在數字位數不一時才重要。

#### T7 表格裡加視覺編碼

- Ji 2024：色階比資料長條好（找最大值），作者推測因為色階在周邊視野也看得到；但色階要說清楚是按欄還是按列套用（THorMax 的色階錯誤來自誤會套用方向）。
- Schwabish 規則 10、Datawrapper：大表改熱度圖或加長條、走勢小圖；Datawrapper 提醒走勢小圖預設各自 y 軸，不能互比。

### 主題三：圖示

#### I1 辨識度由什麼決定

- Isherwood 2007（30 人，長序列學習試次；摘要）：圖示特性可解釋高達 69% 的表現變異；"Semantic distance is crucial initially while icon-function relationships are learned, but familiarity is important later"；"icon concreteness may not be of primary importance"。
- McDougall & Isherwood 2009（全文）：早期試次語意距離（圖與功能的關係多近）是最佳預測，解釋最多 55% 變異；後期功能的熟悉度較重要；圖形熟悉度與具體性也有作用。
- McDougall 1999：239 個符號的具體性、複雜度、意義性、熟悉度、語意距離常模（摘要）。
- Deng 2025（廣州醫院 42 個標誌，50 名年輕＋50 名高齡）：五種特性都正向預測理解正確率，且標誌越難預測力越強；高齡者在難標誌上更依賴熟悉度、具體性、語意準確。
- 〈Keep it real〉2023（摘要）：在視覺搜尋任務，具體且簡單的圖示較快；具體性與複雜度難完全分開。
- **讀法**：「具體比抽象好」只在第一次見面、搜尋、高齡讀者時明顯；長期使用後熟悉度主導。設計時先問「圖和意思的距離」，而不是「畫得像不像」。

#### I2 文字標籤

- Wiedenbeck 1999（摘要）：純文字與圖示＋文字介面在第一次使用表現最好；純圖示介面在時間與查說明次數上差很多，第二次使用接近其他組；圖示＋文字的易用評分一直最高。
- Leung 2009（摘要）：高齡者使用行動裝置圖示，語意近、熟悉、**有標籤**、具體者較好用。
- Song 2024（Highlights）："Text labels and learning mitigated age-related differences in icon comprehension"；"Text labels resolved differences in icon comprehension related to design principles"。
- NN/g 2014（作者主張）："text labels are necessary"；標籤要一直顯示、不要靠 hover；"5-second rule"：想不出圖示超過 5 秒就代表圖示傳達不了。
- 反向：IEEE Access 2024（安徽 100 名大學生）：文組偏好具體圖示、理組偏好抽象圖示；隱喻辨識受知識結構影響不大，作者推論較受文化影響。讀者群不同，最佳圖示不同。

#### I3 圖示風格與一致性

- Arledge 2019（1,260 人，摘要）：實心 vs 線框整體差很小，只有白圖黑底時線框略慢；個別圖示效果不一致；"one icon style is not objectively better than the other"。
- Shen 2025（27 人，摘要）：實心較好認、較好搜，尤其不熟悉時；熟悉後優勢下降；具體實心最快。
- Shen 2024（Highlights）：扁平圖示的搜尋表現優於擬物，任務越難差越大。
- **圖示庫內部一致性**（同一套線寬、視角、圓角）：**沒有找到直接實驗**；目前只有設計系統文件（Material、SF Symbols 等）的作者主張，本輪未讀。列為缺口。

#### I4 ISO 9186-1 測試方法

- 方法（ISO 9186-1:2014 試讀本＋Galea 2021 整理）：每個圖示變體至少 50 名受試者；只給情境不給答案，開放作答「你覺得這個圖示是什麼意思」；至少兩名獨立評審把回答歸類：1 正確、2a 錯、2b **錯且意思相反**（critical confusion，安全類要另列）、3 不知道、4 沒作答；多國測試再合併。
- 門檻：Galea 整理為 ISO 一般圖示無輔助文字 66%；ANSI Z535.3 安全圖示 ≥85% 正確、≤5% 相反理解。Deng 2025 用 67%／85% 對照：年輕組 42 個標誌有 32 個過 67%，高齡組只有 17 個；過 85% 的年輕組 7 個、高齡組 1 個。
- 時效：ISO 官網標示 9186-1:2014 "Expected to be replaced by ISO/DIS 9186-1 within the coming months"；ISO 7001 現行為 2023 第 4 版（附 4 份修正），官網摘要寫 "The symbols can be used in conjunction with text to improve comprehension."
- 給資訊圖表的轉用：做懶人包或文章圖示時，可以用小樣本版的 ISO 流程（開放作答＋分類＋特別記「意思相反」），比問「好不好看」更有用。這是我的推論，ISO 本身針對公共標誌。

#### I5 亞洲資料小結

- Deng 2025（廣州）、IEEE Access 2024（安徽）、Song 2024（南京）、Li 2020（表格對齊，長沙）、Kuo 2023（高雄色盲）。日本 pictogram 測試傳統見 facet-classics。台灣本地的圖示理解度研究本輪沒搜到。

---

## 4. 衝突與未解

1. **要不要在 alt text 描述顏色**：Jung 2021 的指引彙整說不用；部分視障受試者想知道（建立心像、跟明眼人有共同語言）；連續色階則一致不要。
2. **圖表描述要不要寫詮釋**：盲人讀者 63% 不要第 4 層；明眼讀者 41% 想要（Lundgard）；BBC 範例寫「蘇格蘭遠高於其他國家」屬第 3 層。
3. **資料表是解方還是負擔**：盲人受試者一致要表（Jung）；低視能受試者寧可看不無障礙的圖（Alcaraz-Martínez）；Chartability 允許標題摘要已足時省略表。
4. **圖還是表**：Meyer 1997 表格全面較快；Katsarava 2025 圖較快、信心較高、正確率無差；兩者任務與資料量不同。
5. **表格留白**：Schwabish 規則 6、9 主張加大行列間距引導閱讀；Tensmeyer 2023 手機上較小的格距較快（少捲動）。
6. **斑馬紋**：Tufte 的 data-ink 立場（Ji 2024 自己提到可能是 clutter）vs Ji 2024 比例差任務只有斑馬有效、Tensmeyer 2023 不加速但受偏好。
7. **靠右對齊**：三份規範都主張；唯一實驗（Li 2020，n=16）在多數數值類型無差，受試者偏好靠左或置中。
8. **具體 vs 抽象圖示**：Isherwood/McDougall 說具體性不是首要；Keep it real 2023、Shen 2025 在搜尋任務發現具體較快；IEEE Access 2024 說理組學生偏好抽象。差別在任務（辨識意思 vs 視覺搜尋）與讀者。
9. **AI 摘要長一點好不好**：MATCHA 摘要長度加倍、可用性仍升；Jung 受試者有人說超過六句太多。

---

## 5. 五關自查

| 關 | 結果 |
|---|---|
| 1 一手來源 | 每個子題的核心主張至少一份 ✅：A1 Jung、Lundgard；A2 Jung、Chintalapati；A3 Jung、Alcaraz；A4 Chartability 論文＋工作簿；A5 Hue-Man；A6 法規原文；A7 BBC；A8 MATCHA；T1 Few、Datawrapper、Gelman 2002；T2 Katsarava；T3 Gelman 2011；T4 Schwabish、Remshard；T5 Enders×2、Tensmeyer、Ji；T6 Li 2020；I1 McDougall 2009、Deng；I2 NN/g（主張）；I4 ISO 試讀本、Galea、Deng。**未過**：I2 的實證（Wiedenbeck、Leung、Song）、I3 的實證全部只有摘要（付費）。 |
| 2 證據類型 | 已逐筆標實證／規範／作者主張；Schwabish、NN/g、Datawrapper、Few 明確為作者主張；Gelman 2011 標為反諷；Jung、Lundgard 標「量偏好不量理解」。 |
| 3 時效（2024+） | A：Alcaraz 2024、Hue-Man 2025、台灣法規 2026、BBC 2024、MATCHA 2026、Cardia 2026、Yan 2025；T：Ji 2024、Katsarava 2025、Take your Time 2024（🟡）；I：Deng 2025、IEEE Access 2024、Song 2024、Shen 2024/2025、ISO 7001:2023 與 9186-1 改版中。每子題都有，T4（Schwabish 十原則）的 2024+ 對照只有 Ji 2024 與 Remshard 2023。 |
| 4 反證 | 已主動找到並寫入：Meyer 1997（表格較快）、Alcaraz 2024（低視能者不用表）、Gelman 2011 是反諷、Enders 研究一無效、Tensmeyer 斑馬不加速且小格距較快、Li 2020 對齊無差、Isherwood「具體性非首要」、Arledge「風格無優劣」、Chartability 自承密度條無研究。 |
| 5 飽和 | 搜尋語言：英、繁中、簡中；關鍵字組：alt text/chart description/screen reader/BLV、colorblind/CVD visualization、tables vs graphs/cognitive fit、zebra striping/row shading/alignment、icon recognition/concreteness/labels/ISO 9186、圖示辨識、替代文字 圖表、色覺異常 盛行率。**未飽和**：(a) 中文螢幕閱讀器念數字與標點對圖表描述的影響——沒有研究；(b) 圖示庫內部一致性的實驗——沒找到；(c) 台灣本地圖示理解度研究；(d) 日文、韓文來源本輪沒搜（韓文只看到 iOS 17 圖示年齡差異 2024 的標題）。 |

結案狀態：🟡 共 19 筆。可再關閉的：A-14 FigurA11y、A-15 Yan 2025、A-18 Wang 2024（PDF 都已下載在 scratchpad，未逐段讀）；I-13 Arledge（UNC 有 OA 版，下載逾時）。其餘 🟡 為付費期刊，已試 OpenAlex/S2 OA 狀態（closed）、出版社頁、curl；未試 Wayback 與作者個人頁。

---

## 6. 對系列文的建議

規劃表目前 35 篇（order 0–34）。三個主題建議新增 4 篇，皆屬「主題」類。

**新 A｜〈替代文字之外：讓看不到圖的人也讀到重點〉**（無障礙，1 篇，不拆）
- 放在 order 12〈字放哪裡：標註與圖例〉之後（標題、標註寫好，alt text 才有材料），或併入 order 26〈手機與中文〉前後的「讀者條件」段。
- 聚焦問題：一張數據圖或資訊圖，要給螢幕閱讀器使用者、低視能者、色盲讀者什麼？
- 講：Jung 的寫法順序（圖型→軸範圍→有區間的趨勢→表在哪）；Lundgard 只寫圖型與軸幾乎沒用；新聞圖 30 張零 alt、論文只有 31% 寫趨勢；盲人要真表格、低視能者先看圖；色盲模擬器抓不到讀圖困難；BBC「做圖的人寫描述」；台灣 2026 新規範改採 WCAG 2.2；AI 寫描述要從資料算、圖缺標籤會漂移。
- 與站內 a11y 篇分工：那篇講教學文章的所有元件與本站實測；這篇只講圖，連結過去不重講 WCAG 條文表與 Sharif 數字。
- 讀者讀完能做：為自己的一張圖寫出 3–6 句的兩段式描述＋一張排序過、表題寫明排序方式的 HTML 表；跑 Chartability 的 14 條 critical；不用顏色名稱描述趨勢。
- 後段 skill 篇可用：把「描述從資料算、不從圖片反推」與「先修缺標籤」寫進 agent 規則（接 order 32）。

**新 B｜〈什麼時候該用表格，不要畫圖〉**（表格一，選擇）
- 放在 order 2〈先寫讀者要做的判斷，再選形式〉之後（order 2 已提「表格也是選項」，這篇展開）。
- 聚焦問題：同一份數字，表格勝過圖的情況有哪些？
- 講：查值與精確數字（Few）、雙向比較與排名（Datawrapper）、認知契合；Meyer 1997 表格全面較快 vs Katsarava 2025 圖較快、信心高、正確率無差；Gelman 2002 把 JASA 表格改成圖；Gelman 2011 是反諷，別引錯。
- 讀者讀完能做：用「讀者要查值、要排名、要兩向比較嗎？」三題決定表或圖，或兩者並列。

**新 C｜〈表格排版：對齊、數字字型、斑馬紋的證據〉**（表格二，排版）
- 緊接新 B。
- 聚焦問題：Schwabish 十原則哪些有實驗、哪些只是慣例？
- 講：十原則全是作者主張；靠右對齊只有 Li 2020（n=16）且多數無差；等寬數字是位值對齊的機械理由；斑馬紋五份研究的條件差異（查值無效、追列與往返有效、手機不加速但受偏好）；手機格距小較快與「加留白」衝突；表內色階比長條好找最大值。
- 讀者讀完能做：用 CSS `font-variant-numeric: tabular-nums`、數字欄靠右、長多欄表加單色斑馬、手機縮小格距並凍結表頭；替表加一欄色階找極值。
- 中文延伸（可放 order 26）：中文表格的全半形、千分位、單位放欄名。目前無中文研究，只能寫規範。

**新 D｜〈圖示看得懂嗎：辨識度、標籤與理解度測試〉**（圖示，1 篇）
- 放在 order 16〈裝飾不是原罪：圖示與象形圖〉之後、order 17 Isotype 之前；或在 order 18 日本 pictogram 經典篇之後，接著講「現代怎麼測」。order 16 講圖示當裝飾與資料單位，這篇講圖示當「標籤／按鈕／概念符號」，不重疊。
- 聚焦問題：懶人包或文章裡的小圖示，讀者第一次看懂得了嗎？要不要加字？怎麼測？
- 講：語意距離比具體性重要、熟悉度長期主導（McDougall/Isherwood）；第一次使用要加字（Wiedenbeck、Song 2024、NN/g）；線框實心沒有絕對優劣（Arledge）但不熟悉時實心較好認（Shen 2025）；ISO 9186-1 開放作答＋「意思相反」類別、66–67%／85% 門檻；廣州醫院 42 個標誌高齡組只有 17 個過 67%。
- 讀者讀完能做：用 10–20 人的簡化 ISO 測試檢查自己的一組圖示（開放作答、兩人歸類、另記相反理解）；第一次出現的圖示一律加字。
- 後段 skill 篇可用：agent 選圖示時先查常見圖示庫是否已有慣用意義，沒有就加文字標籤（接 order 32 的「規則」類）。

不建議另開「色盲」篇：order 10〈配色的五個決定〉已涵蓋，只需補 Hue-Man 2025（模擬器不夠）與台灣盛行率 3.46%。

---

## 7. toolDegradation 紀錄

| 時間點 | 工具 | 目標 | 結果 | 改用 |
|---|---|---|---|---|
| 搜尋 | Groundlane web_search | 全程 | 正常（部分查詢 brave/tavily unavailable，exa 仍回結果） | — |
| 論文搜尋 | Groundlane paper_search | tables vs graphs、cognitive fit | 回無關醫學統合分析 | 改 web_search |
| 全文 | curl（一般 UA） | arXiv、作者頁、OSF、ACL、Nature、IEEE stampPDF、gazette | 成功 | — |
| 全文 | curl | Springer content/pdf、ACM dl.acm.org/pdf、PMC | 回 HTML（cookie／Cloudflare／reCAPTCHA） | Springer→Jina read_url 或 firecrawl；PMC→Europe PMC REST fullTextXML；ACM→firecrawl（Li 2020 成功） |
| 全文 | Groundlane web_fetch | Springer Alcaraz 文章頁 | 成功但超長被截；`contentOffset` 參數驗證失敗（schema 未列） | Jina read_url（無 API key，回全文，成功） |
| 全文 | Groundlane web_fetch | dl.acm.org PDF | browser-challenge 失敗 | firecrawl_scrape 成功 |
| 全文 | Groundlane web_fetch | tandfonline 摘要頁 | proxy 中斷 | OpenAlex abstract_inverted_index |
| 搜尋 | Jina search_web | 中文 alt text | 需 API key | 改 Groundlane web_search 中文查詢 |
| 全文 | curl | UNC CDR（Arledge） | 逾時，背景任務中止 | 只用 OpenAlex 摘要 |
| 全文 | curl | Columbia Gelman 舊網址 | 404 | sites.stat.columbia.edu 新網址成功 |
| 全文 | curl | Cambridge Schwabish | 付費頁 | 第三方公開 PDF（pme-campus.de，含 Cambridge 下載浮水印） |
