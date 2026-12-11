# 段落 C：圖上的字、敘事與影片畫面（研究筆記）

> 狀態：2026-12-09 完稿（單一 session 完成 C1–C6；原本分派的三個 subagent 因 API 額度中斷，未留下任何產出，全部改由主 session 重做）。
> 全文抽取用的暫存檔在 `/private/tmp/claude-501/s/118061649498/scratchpad/segC/dl/`（PDF→txt，用腳本抓關鍵句），不進 repo。

## 1. 子題清單

| 代號 | 子題 | 讀者要回答的問題 |
|---|---|---|
| C1 | 標題：結論式 vs 描述式 | 圖的標題該寫「主題」還是「結論」？會不會誤導？ |
| C2 | 標註：貼近對象 vs 圖例、指引線、空間鄰近 | 字放哪裡？放多少？有沒有證據？ |
| C3 | 敘事視覺化 | 「說故事」真的讓人懂更多、記更久嗎？ |
| C4 | 一系列畫面的順序與連貫 | 懶人包、多格、投影片怎麼排？ |
| C5 | 解說影片畫面 | 旁白要不要上字？要不要動？要不要切段？ |
| C6 | 中文排版在圖上 | 標點、中西混排、字體字重、字幕字數 |

## 2. 來源表

讀取程度：✅ 讀過全文（以腳本抽關鍵句＋核對方法與結果段）／⚪ 整條管道試完仍無公開全文／✉️ 只在登入區（補查紀錄見 gap-closure.md）。

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| 1 | Kong, Liu, Karahalios — Frames and Slants in Titles of Visualizations on Controversial Topics (CHI) | 2018 | 實證 | ✅ | https://www.hidykong.com/papers/Kong-CHI18.pdf |
| 2 | Kong, Liu, Karahalios — Trust and Recall … Title-Visualization Misalignment (CHI) | 2019 | 實證 | ✅ | https://hidykong.com/papers/Kong-CHI19-titles.pdf |
| 3 | Borkin et al. — Beyond Memorability: Visualization Recognition and Recall (TVCG) | 2016 | 實證（眼動） | ✅ | http://olivalab.mit.edu/Papers/07192646.pdf |
| 4 | Stokes, Setlur, Cogley, Satyanarayan, Hearst — Striking a Balance (TVCG) | 2022 | 實證 | ✅ | https://arxiv.org/pdf/2208.01780 |
| 5 | Wanzer, Azzam, Jones, Skousen — The role of titles in enhancing data visualization (Eval. Program Planning) | 2021 | 實證 | ✅（前 4 頁方法全文＋摘要結果；結果表未讀到） | Scribd 副本 https://www.scribd.com/document/924730087 ；資料 https://osf.io/hq824/ |
| 6 | Lim, Pandey, Wang, Quadri — Quick-View Takeaways: Title Framing … Line Charts (arXiv) | 2026 | 實證（短論文） | ✅ | https://arxiv.org/pdf/2609.17485 |
| 7 | Zhu, Cheng, Wu — How Do Captions Affect Visualization Reading? (arXiv v5) | 2022–24 | 實證 | ✅（摘要＋結果句） | https://arxiv.org/pdf/2205.01263v5 |
| 8 | Ren, Brehmer, Lee, Höllerer, Choe — ChartAccent (PacificVis) | 2017 | 設計空間＋工具研究 | ✅（前 9,000 字：摘要、引言、設計空間來源） | https://sites.cs.ucsb.edu/~holl/pubs/Ren-2017-PacificVis.pdf |
| 9 | Rahman, Quadri, Szafir, Rosen — Exploring annotation taxonomy in grouped bar charts (InfoVis journal) | 2024 | 質性 | ✅ | https://par.nsf.gov/servlets/purl/10630408 |
| 10 | Arunkumar, Padilla, Bryan — Lost in Translation: Bilingualism … Annotated Charts (CHI) | 2025 | 實證 | ✅ | https://arxiv.org/pdf/2503.14965v1 |
| 11 | Chun — Giving Guidance to Graphs: Evaluating Annotations … for the News (Visual Communication Quarterly) | 2020 | 實證 | ⚪ T&F 付費；OpenAlex closed；Keenable 只回 Hofstra 教師頁 | https://doi.org/10.1080/15551393.2020.1749842 |
| 12 | Milroy & Poulton — Labeling graphs for improved reading speed | 1979 | 實證 | ⚪ IEEE 付費、無典藏 | https://doi.org/10.1109/tpc.1979.6500181 |
| 13 | Schroeder & Cenkci — Spatial Contiguity and Split-Attention Meta-Analysis (Educ Psych Rev) | 2018 | 統合分析 | ⚪ 原文 Springer 付費（正確 DOI 10.1007/s10648-018-9435-9；firecrawl 回 HTML、RG Request PDF、ProQuest 只有預覽）；仍用 TUM Clearinghouse 全文二手摘要 | https://www.clearinghouse.edu.tum.de/wp-content/uploads/2019/06/CHU_KR-23_Schroeder-2018_Lernmaterial.pdf |
| 14 | Segel & Heer — Narrative Visualization: Telling Stories with Data (TVCG) | 2010 | 作者主張（設計空間，58 例） | ✅ | http://vis.stanford.edu/files/2010-Narrative-InfoVis.pdf |
| 15 | Hullman & Diakopoulos — Visualization Rhetoric: Framing Effects in Narrative Visualization (TVCG) | 2011 | 作者主張（質性分析） | ✅ | https://users.eecs.northwestern.edu/~jhullman/vis_rhetoric.pdf |
| 16 | Boy, Détienne, Fekete — Storytelling in Information Visualizations: Does it Engage Users to Explore Data? (CHI) | 2015 | 實證（田野實驗） | ✅（摘要＋引言；HAL PDF 被 curl 擋，經 Exa 讀取） | https://inria.hal.science/hal-01133595/file/paper1717.pdf |
| 17 | Wang, Wang, Farinella, Murray-Rust, Riche, Bach — Comparing Effectiveness and Engagement of Data Comics and Infographics (CHI) | 2019 | 實證 | ✅ | https://www.pure.ed.ac.uk/ws/files/78946952/Data_Comics_Study_CHI_2019_2_.pdf |
| 18 | Bach et al. — Design Patterns for Data Comics (CHI) | 2018 | 作者主張＋工作坊 | ✅（摘要、方法） | https://aviz.fr/~bbach/datacomics/Bach2018designpatterns.pdf |
| 19 | Fogwill & Manataki — Interactive data comics for communicating medical data (Computers & Graphics) | 2024 | 實證 | ✅ | https://research-repository.st-andrews.ac.uk/handle/10023/30818 |
| 20 | Shao et al. — Data Storytelling in Data Visualisation: Does it Enhance Efficiency and Effectiveness … (CHI) | 2024 | 實證 | ✅ | https://arxiv.org/pdf/2402.12634v2 |
| 21 | Agarwal & Anuva — Scroll or Stroll: Evaluating Scrollytelling and Free Exploration | 2026 | 實證（N=8） | ✅ | https://sejalagarwal.ca/scroll-or-stroll.pdf |
| 22 | Errey et al. — An Age-based Study into Interactive Narrative Visualization Engagement | 2025 | 實證（N=2400） | ✅ | https://arxiv.org/pdf/2507.12734 |
| 23 | Hullman, Drucker, Riche, Lee, Fisher, Adar — A Deeper Understanding of Sequence in Narrative Visualization (TVCG) | 2013 | 質性＋實證 | ✅ | https://users.eecs.northwestern.edu/~jhullman/story_sequence_infovis_final.pdf |
| 24 | Amini, Riche, Lee, Hurter, Irani — Understanding Data Videos (CHI) | 2015 | 質性（50 支影片） | ✅ | https://hci.cs.umanitoba.ca/assets/publication_files/DataVideoStorytellingCHI2015_Revision_Final.pdf |
| 25 | Qu & Hullman — Keeping Multiple Views Consistent (TVCG) | 2018 | 作者主張＋小型研究（N=10） | ✅ | https://mucollective.northwestern.edu/files/2017-consistency-InfoVis.pdf |
| 26 | Mayer — The Past, Present, and Future of the Cognitive Theory of Multimedia Learning (Educ Psych Rev, OA) | 2024 | 回顧（含 15 原則的中位數效果量表） | ✅ | https://link.springer.com/article/10.1007/s10648-023-09842-1 |
| 27 | Schneider, Beege, Nebel, Rey — A meta-analysis of how signaling affects learning with media (Educ Res Rev) | 2018 | 統合分析 | ⚪ Elsevier 付費；RG 的作者分享連結已過期；摘要數字經 learntechlib 再確認 | https://doi.org/10.1016/j.edurev.2017.11.001 |
| 28 | Richter, Scheiter, Eitel — Signaling text-picture relations … meta-analysis (Educ Res Rev) | 2016 | 統合分析 | ⚪ Elsevier 付費；共用鏈無 OA | https://doi.org/10.1016/j.edurev.2015.12.003 |
| 29 | Alpizar, Adesope, Wong — A meta-analysis of signaling principle (ETR&D) | 2020 | 統合分析 | ⚪ Springer 付費；WSU REX 只有書目；ProQuest 只有預覽 | https://doi.org/10.1007/s11423-020-09748-7 |
| 30 | Rey et al. — A Meta-analysis of the Segmenting Effect (Educ Psych Rev) | 2019 | 統合分析 | ✅ | https://maria-wirzberger.de/wp-content/uploads/2019/01/Rey2019_Article_AMeta-analysisOfTheSegmentingE.pdf |
| 31 | Adesope & Nesbit — Verbal redundancy in multimedia learning environments: A meta-analysis (J Educ Psych) | 2012 | 統合分析 | ⚪ 正式版 APA 付費；讀了前身 SFU 博論全文（48 效果量／32 報告／3,192 人，方向一致） | https://doi.org/10.1037/a0026147 |
| 32 | Trypke, Stebner, Wirth — Two types of redundancy in multimedia learning: a literature review (Front Psych, OA) | 2023 | 文獻回顧（63 篇） | ✅ | https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2023.1148035/full |
| 33 | Trypke, Stebner, Wirth — The More, the Better? Modal and Codal Redundancy (Educ Sci, OA) | 2024 | 實證（N=158） | ✅ | https://www.mdpi.com/2227-7102/14/8/872 |
| 34 | Tversky, Morrison, Bétrancourt — Animation: can it facilitate? (IJHCS) | 2002 | 回顧＋作者主張 | ✅ | https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf |
| 35 | Höffler & Leutner — Instructional animation versus static pictures: A meta-analysis (L&I) | 2007 | 統合分析 | ✉️ academia.edu/8873433 有上傳但要登入；摘要數字經 academia 與 Leuphana 典藏頁再確認 | https://doi.org/10.1016/j.learninstruc.2007.09.013 |
| 36 | Berney & Bétrancourt — Does animation enhance learning? A meta-analysis (EARLI 2016 作者稿；C&E 2016) | 2016 | 統合分析 | ✅（作者會議稿） | https://tecfa.unige.ch/perso/sandra/pdf/Earli2016_berney_betrancourt_FINAL.pdf |
| 37 | Ploetzner, Berney, Bétrancourt — When learning from animations is more successful than learning from static pictures (Instr Sci, OA) | 2021 | 實證＋再分析 | ✅（摘要、引言、討論） | https://link.springer.com/article/10.1007/s11251-021-09541-w |
| 38 | Noetel et al. — Video Improves Learning in Higher Education: A Systematic Review (RER) | 2021 | 統合分析 | ✅（OSF preprint） | https://doi.org/10.31234/osf.io/kynez |
| 39 | W3C — Requirements for Chinese Text Layout 中文排版需求（clreq），Group Note Draft 2026-11-04 | 2026 | 規範 | ✅ | https://www.w3.org/TR/clreq/ |
| 40 | 教育部國語推行委員會 —《重訂標點符號手冊》修訂版（引號頁） | 2008 | 規範 | ✅ | https://language.moe.gov.tw/001/upload/files/site_content/m0001/hau/h6.htm |
| 41 | Netflix — Traditional Chinese Timed Text Style Guide | 持續更新（2026 讀取） | 規範 | ✅ | https://partnerhelp.netflixstudios.com/hc/en-us/articles/215994807 |
| 42 | Dobres, Chahine, Reimer, Gould, Zhao — Chinese typeface design, stroke weight, contrast polarity on glance legibility (Displays) | 2016 | 實證 | ✅ | https://jdobr.es/pdf/Dobres-etal-2016-Displays.pdf |
| 43 | Understanding glyph characteristics on legibility for native and non-native speakers in VR (Front. Virtual Real.) | 2025 | 實證 | ✅（假設與背景段；結果只粗讀） | https://www.frontiersin.org/journals/virtual-reality/articles/10.3389/frvir.2025.1579525/full |
| 44 | Effects of font size, stroke, background on legibility of Chinese characters in VR for the elderly (Ergonomics) | 2024 | 實證 | ⚪ T&F 付費；共用鏈無 OA | https://doi.org/10.1080/00140139.2024.2392798 |
| 45 | Text Readability of Smartphone in Dark Mode: Font Type, Weight, Color（HCII） | 2023 | 實證（N=40） | ⚪ Springer 付費；RG Request PDF | https://doi.org/10.1007/978-3-031-34866-2_2 |
| 46 | 以眼動追蹤法探討電子書文字編排易讀性研究（文化大學碩論） | 2010 | 實證（N=24–41） | ⚪ 機構典藏只給摘要；Keenable 無全文 | https://irlib.pccu.edu.tw/handle/987654321/19873 |

## 3. 各子題發現

### C1 標題：結論式 vs 描述式

**主張 1：讀者最先看、最常記住的是標題。**
- 證據：Borkin et al. 2016，393 張圖、33 人眼動＋回憶描述。標題在編碼階段被注視的機率 59%；辨識階段總注視時間最長的元素是標題（M=274ms），回憶時最常被描述的也是標題。
- 原文：「When participants were shown visualizations with titles during encoding, the titles were fixated 59% of the time.」「titles were the element most likely to be described if present」
- 限制：測的是記憶與注意，不是理解正確率；圖庫是各種來源混合，不是控制實驗操弄標題措辭。

**主張 2：標題的立場會改變讀者「看到的重點」，而且讀者多半察覺不到偏向。**
- 證據：Kong et al. 2018，美國人口比例樣本（實驗 2：104 人）；同一張圖配支持或反對某政策的標題。「the slant of a title heavily influenced how people perceived the message of a visualization」，但「title slant and attitude consistency of the title did not influence attitude change」。
- Kong et al. 2019，每條件 100 人；標題與圖「錯置」或「直接矛盾」。矛盾時較多人覺得有偏見，但「visualizations were persistently perceived as impartial by the majority」；「the recalled messages were more frequently aligned with the title than with the visualizations」。
- 限制：只有兩張圖（敘利亞難民、國防預算）、爭議題材；2019 年沒有「標題與圖一致」的基準組（作者自承：「we did not have a baseline condition where the title and the visualization were aligned」）。

**主張 3：結論式標題省力、比較好看，但不一定更準確或更可信。（反證）**
- 證據：Wanzer et al. 2021，MTurk 238 人，2（圖：簡單/複雜）×2（標題：generic/informative）×3（結果正/負/混合）受試者間。informative 標題例：「More students in the Treatment group increased their English GPA … compared to students in the Control group」。
- 原文（摘要）：「informative titles required less mental effort and were viewed as more aesthetically pleasing, but otherwise did not lead to greater accuracy, credibility, or perceived effectiveness.」
- 限制：題目可以邊看圖邊答（開卷），天花板效應可能壓掉差異；單一虛構方案情境。

**主張 4：標題字數與訊息類型會改變讀者辨認出的趨勢；但圖形本身夠明顯時，短而中性的標題也能讓人看出。**
- 證據：Lim et al. 2026（arXiv 短論文），42 人（Prolific＋校內）× 50 張新聞折線圖。長標題（11 字以上）與「情感式」標題的圖，有較多圖達到過半受試者認出設計者想傳的模式（88.9%、50.0%）。
- 原文：「pattern identification varied significantly across both dimensions of title framing: word count and intended message.」「a visually salient structure helps the viewer identify the pattern, even when the title framing remains neutral and short.」
- 限制：真實新聞圖，標題與圖形特徵沒有拆開操弄；短論文，效果量只描述。

**主張 5：說明文字要寫「哪一層」資訊，會影響讀者帶走什麼。**
- Stokes et al. 2022，302 人排序 + 取 takeaway。Guideline 3：「Perceptual content relating to patterns or trends should be positioned in the title. … Statistical or numerical information should be positioned by a relevant point.」Guideline 2：描述軸與編碼的文字不會變成讀者的 takeaway；統計數字與外部脈絡會。
- Zhu, Cheng, Wu（arXiv）：單線圖用「統計層級」說明最能讓主特徵被記住；多線圖用「感知層級」較好；「many readers will tend to recall y-axis numerical values when a caption is present」。
- 二手引述：Kim, Setlur, Agrawala 2021（Stokes 轉述）——說明文字講的是圖上不顯眼的特徵時，讀者仍以圖為主，報出顯眼的那個。未讀原文，列為待補。

**對站內既有規則的補正**：`newsroom-rules.md` 第 7 行寫「實驗中『敘述標題＋多個標註』效果最好，極簡版最差」。Stokes 2022 量的是「偏好排序」，不是理解正確率；而 Arunkumar 2025 測理解正確率時，全文字版最高（見 C2）。建議改寫成「讀者最偏好標註多的版本；理解正確率另有證據，結果不一」。

### C2 標註：貼近對象、圖例、指引線

**主張 1：文字貼近對應的圖，學得比較好（空間鄰近原則）。**
- Schroeder & Cenkci 2018（統合分析，經 TUM Clearinghouse 全文二手摘要）：58 組比較、2,426 名學習者，整合呈現 vs 分開呈現 g=0.63；紙本比電腦效果大；2D 圖 g=0.71；圖文互補時 g=0.72。先前 Ginns 2006 為 g=0.72（37 個效果）。
- Mayer 2024 Table 6（Mayer 自己實驗室的中位數）：spatial contiguity d=0.82（9 個實驗）。
- 限制：多為實驗室中的教學材料（自然科學過程圖），不是新聞圖表；Mayer 的數字來自自己實驗室，可能高估。

**主張 2：直接標在線上，比去圖例對照快。**
- Milroy & Poulton 1979（摘要）：直接標籤、圖內圖例、圖說位置圖例三者比較，「direct labeling reliably gave the quickest readings (p<0.01) without loss of accuracy」。
- 反證：Chun 2020（摘要）用 NYT/WaPo/WSJ 三張新聞圖做群眾外包實驗：「direct labeling offers no advantage over indirect labeling. More significantly, annotations on visualizations do no better to enhance comprehension than visualizations without them, contradicting data visualization orthodoxy.」原文付費，無法查樣本數。

**主張 3：讀者喜歡多標註，但理解正確率不一定跟著升。**
- Stokes 2022：「heavily annotated charts were not penalized. In fact, participants preferred the charts with the largest number of textual annotations」——量的是偏好。
- Arunkumar, Padilla, Bryan 2025（CHI）：英語＋泰米爾語 557 人、英語＋阿拉伯語 539 人，六種圖。「Full-text annotations yielded the highest comprehension accuracy across all languages」；英語讀者偏好高標註量，泰米爾/阿拉伯語讀者偏好全文字或少標註；「Semantic variations in annotations (L1–L4) did not significantly affect comprehension」；非英語條件中，中量標註的理解優於高量。
- 限制：這篇的「全文字」版是段落文字，與 Stokes 的 text-only 類似；中文讀者未測。

**主張 4：標註的設計空間與分類（描述性，不是效果證據）。**
- ChartAccent 2017：從六家新聞圖表部門 106 張標註圖整理出設計空間，引用 NYT Amanda Cox：「the annotation layer is the most important thing we do… otherwise it's a case of here it is, you go figure it out」。研究只測「能不能用工具重做」，沒測讀者理解。
- Rahman et al. 2024：學生在分組長條圖上做標註的質性分類；「the annotations used significantly varied by the task they were supporting」。
- 限制：兩篇都是作者/製作者端的整理，不能拿來支持「標註提升理解」。

### C3 敘事視覺化

**主張 1：敘事視覺化有可辨識的類型，作者主導與讀者主導是一條軸。**（作者主張）
- Segel & Heer 2010，58 例：「We describe seven genres of narrative visualization: magazine style, annotated chart, partitioned poster, flow chart, comic strip, slide show, and video.」並提出 martini glass 結構（先窄後開放）。
- Hullman & Diakopoulos 2011：四個編輯層「the data, visual representation, textual annotations, and interactivity」，與 information access / provenance / mapping / linguistic / procedural 等修辭手法。這是分類框架，不是效果實驗；框架效應的實驗證據要看 C1 的 Kong 系列。

**主張 2：說故事不一定讓人更投入或記得更多。（反證）**
- Boy, Détienne, Fekete 2015，新聞網站與圖庫網站三個田野實驗：「In contrast to our hypotheses, our results indicate that augmenting exploratory visualizations with introductory 'stories' does not seem to increase user-engagement in exploration.」
- Shao et al. 2024 轉述：Zdanovic et al. 的控制研究「found no significant impact … on either short-term or long-term memory recall」；Boy 與 Morais 的擬人化元素研究沒發現同理心提升；Liem 的個人敘事也沒有（二手，未讀原文）。

**主張 3：在特定任務上，加了敘事元素的圖讓理解更快、單一重點更準。**
- Shao et al. 2024（CHI），103 人，每人看 3 張一般圖＋3 張加敘事元素的圖：「data stories do improve the efficiency of comprehension tasks, as well as the effectiveness of comprehension tasks that involve a single insight」；好處與視覺化素養無關。
- 限制：只有一個資料情境；資訊檢索（找數值）任務沒顯示同樣好處。

**主張 4：資料漫畫比資訊圖、圖文更好懂、更投入，但不是每題都贏。**
- Wang et al. 2019（CHI），實驗室 36 人，每人讀 3 個故事各一種形式：漫畫平均正確率 .70，資訊圖與圖文都是 .57，「comics are on average 23% more accurate」；但 Alliances 故事差異不明顯，某題（虛線代表什麼）漫畫反而最差（.25 vs .66/.83），因為資訊圖「a respective text was placed close to these lines」。偏好上漫畫與資訊圖的差異「minor and not significant」。
- Fogwill & Manataki 2024：98 人受試者間，互動資料漫畫 vs 同內容文字：漫畫較投入，回憶與理解較好。
- 限制：Wang 的樣本小、故事少；Fogwill 對照組是純文字，不是資訊圖。

**主張 5：捲動式敘事（scrollytelling）理解沒比較好，主觀感受較好。**
- Agarwal & Anuva 2026，8 人受試者內（Pew 兩篇文章）：「no significant difference in comprehension accuracy, but free exploration enabled faster information retrieval, while scrollytelling was perceived as more coherent, aesthetic, and engaging.」
- Errey et al. 2025，2,400 人：年長族群投入分數略低（「small but significant difference」）。
- 限制：Agarwal N=8，只能當方向訊號。

### C4 一系列畫面怎麼排

**主張 1：專業作品的轉場有固定類型；觀眾偏好低轉換成本、平行結構。**
- Hullman et al. 2013：分析 42 個線性敘事作品，歸納出時間、比較、粒度（總覽→細節）、空間、因果、對話等轉場；提出「轉換成本」＝相鄰兩張圖在自變項、依變項、時間、粒度上變了幾項。
- 實驗（82 名碩士生，剩 73 人有效；6 張圖自動播放，每張 8 秒）：平行結構組記住原順序的錯誤顯著較少（F(3,69)=5.59, p=0.002）；但理解題正確率差異不顯著（between 題 p=0.12、within 題 p=0.57），「好不好懂」的自評也不顯著（p=0.21）。
- 原文：「support for memory and subjective rating benefits of visualization sequences that use parallelism as a structural device.」
- 解讀：平行結構幫的是「記得順序」，不是「答對比較題」。

**主張 2：資料影片常見「起—鋪—高潮—收」結構。**（描述性）
- Amini et al. 2015，50 支專業資料影片，用 Establisher / Initial / Peak / Release 分析：「The most common pattern we identified in 34% of the videos is the "E+I+PR+" pattern.」常用的注意力提示前三名是動畫、出現/消失、強調。
- 限制：只描述常見做法，沒測效果。

**主張 3：多張圖之間同一變項要用同一編碼（比例尺、顏色），否則讀者會誤讀。**（作者主張＋小型研究）
- Qu & Hullman 2018：「Solely following these guidelines can lead to effective yet inconsistent views … making interpretation slow and error-prone.」10 名參與者做了 15 份簡報/儀表板，觀察何時維持一致、何時刻意破例。
- 限制：沒有讀者端實驗量化誤讀率。

**主張 4：連續畫面重複太多，讀者找不到差異；要明講「這格變了什麼」。**
- Wang et al. 2019 的討論：「Too much (visual) repetition and redundancy between panels can lead to confusion as readers struggle to notice the differences.」建議 highlight 變化、先給總覽圖當心智地圖。
- Bach et al. 2018 提出資料漫畫設計模式（23 人工作坊），屬作者主張。

**2024+ 確認**：本子題沒有找到 2024 年後直接測「序列順序」的新實驗；Shao 2024、Fogwill 2024 是敘事整體效果，不是順序。列入未解。

### C5 解說影片畫面

**主張 1：多媒體原則的效果量（Mayer 自家實驗中位數，2024 回顧）。**
- Mayer 2024 Table 6：coherence（刪掉無關素材）d=0.86（19 個實驗）；signaling d=0.69（16）；redundancy d=0.10（12），並註明條件「when the lesson is fast-paced」；spatial contiguity 0.82（9）；temporal contiguity 1.31（8）；segmenting 0.67（7）；modality（圖＋旁白 優於 圖＋畫面字）1.00（19）。
- 限制：只計 Mayer 與合作者的實驗，獨立統合分析多半較小（下列）。

**主張 2：提示（signaling）有效，但效果比 Mayer 自家數字小，先備知識是否調節，兩篇統合分析結論相反。**
- Schneider et al. 2018（摘要）：103 篇、N=12,201；retention g=0.53 [0.42, 0.64]，transfer g=0.33 [0.22, 0.43]；highlights：「Prior knowledge was not identified as an important moderator of signaling.」
- Richter et al. 2016（摘要）：小到中效果；「Signaling particularly supported low prior knowledge learners.」
- Alpizar et al. 2020（摘要）：29 篇、44 個效果、2,726 人，「signaling is associated with increased learning outcomes, with effect sizes varying from small to large」。

**主張 3：分段（segmenting）有小到中等效果。**
- Rey et al. 2019：56 個研究、88 組比較。retention d=0.32、transfer d=0.36、整體認知負荷降低 d=0.23；系統控制的分段也成立。意外結果：「learners with high prior knowledge benefitted more from segmenting … in terms of retention」——與 Kalyuga 的「專家反轉」直覺相反。

**主張 4：畫面字與旁白重複（redundancy）——全文照念有害或無益，關鍵字有幫助。**
- Trypke et al. 2023 回顧 63 篇：區分「內容重複」與「工作記憶通道重複」；Mayer & Johnson 2008 後改寫定義，因為「the benefits of embedding written keywords from a narrated text into visual displays」；Adesope & Nesbit 2012「narrations accompanied by short written keywords fosters learning」。
- Adesope & Nesbit 2012（摘要）：57 個研究；「spoken–written 與 written-only 沒差，但 spoken–written 勝過 spoken-only」，效果依先備知識而定。——跟 Mayer 的 redundancy 原則方向不一致。
- Trypke et al. 2024：158 人，2×2（模式重複×符碼重複）；「positive main effects of modal redundancy and negative effects of codal redundancy on learning and cognitive load」，且兩者有交互作用。

**主張 5：動畫平均只略勝靜態圖；動畫要「表現變化本身」才有用。**
- Tversky et al. 2002：Congruence Principle 與 Apprehension Principle；「In cases where animated graphics seem superior to static ones, scrutiny reveals lack of equivalence … the animated graphics convey more information or involve interactivity.」
- Höffler & Leutner 2007（摘要）：26 篇、76 組比較，d=0.37 [0.25, 0.49]；表徵性動畫 d=0.40，高擬真（影片）d=0.76，程序—動作知識 d=1.06。
- Berney & Bétrancourt 2016：61 個研究、N=7,036、140 組比較，g=0.226 [0.12, 0.33]，I²=78%；具象（iconic）表徵較有利；系統控制播放速度時 g=0.309；沒有配文字時動畫較有利。
- Ploetzner et al. 2021：「The results of three meta-analyses show that the effectiveness of learning from animations, when compared to learning from static pictures, is rather limited.」但要學「變化的細節」時動畫明顯較好（基於再分析，作者自稱 heuristic）。

**主張 6：影片本身通常有益，尤其是「加在」既有教學上。**
- Noetel et al. 2021（preprint）：105 個隨機試驗、7,776 人；以影片取代既有教學 g=0.28，加上影片 g=0.80；「results may be subject to some experimental and publication biases」。

### C6 中文排版在圖上

**主張 1：標點禁則與標點寬度。**（規範）
- clreq 6.1.1：「點號（頓號、逗號、句號、冒號、分號、嘆號、問號）、結束引號、結束括號……不能出現在一行的開頭。開始引號、開始括號……不能出現在一行的結尾。這是最推薦的方法。」
- clreq 6.3.2：標點通常占一字寬；「臺灣的很多印刷品都採用不調整的風格；而在中國大陸和香港的出版物中，多數採取調整的風格。」
- clreq：台港標點通常置於字身框的「垂直與水平中央」；大陸則靠字的左下。
- 教育部《重訂標點符號手冊》引號：「前後符號各占一個字的位置」；先用單引號「」，內層再用『』；「引用西文時，依照西文標點符號用法。」

**主張 2：中西文混排間距。**（規範）
- clreq 6.3.3：「原則上，漢字與西文字母、數字間使用不多於四分之一個漢字寬的字距或空白。但西文、數字出現在行首或行尾時，則毋須加入空白。」中文點號前後、括號內側的西文不加空白。可用 U+0020，但寬度隨字體變。

**主張 3：直排與橫排。**（規範＋少量實證）
- clreq 2.1.1：「台灣、香港的中文出版品適用直排與橫排；中國大陸的出版品則多為橫排。」
- 文化大學 2010 碩論（摘要）：固定讀量時橫排讀得比直排快；固定時間內兩者閱讀量相同；橫排平均眼跳幅度較大。樣本 24–41 人。

**主張 4：字體分類與字重——黑體在螢幕、一瞥的情境較易讀，粗體較易讀。**
- clreq 3.1.1：宋（明）、楷、黑、仿宋四類；黑體「筆畫寬度平均，較少裝飾」；傳統上少用於內文，受網路與數位出版影響開始用於內文；宋體用於標題時通常加粗。
- Dobres et al. 2016（簡中、22 人與 30 人）：最易讀的字體「MT YingHei could be read 33.1% faster than the least legible typeface in this glance-induced context」；「bold weight text is easier to read in this enforced glance-like context」；黑底白字比白底黑字難讀。
- 2023 手機暗色模式研究（摘要，40 人）：字體、背景色、字色有顯著效果，字重不顯著；最佳組合為黑體。——與 Dobres 的「粗體較好」不一致，任務不同（閱讀理解 vs 一瞥辨識）。
- 2024 VR 長者研究（摘要）：字太小時，加描邊與半透明背景能提升易讀；字級夠大時字體差異不顯著。

**主張 5：字幕的字數與速度。**（規範）
- Netflix 繁中字幕規範：每行 16 字、最多兩行、成人節目每秒最多 9 字、兒童 7 字；只用全形標點（雙人對話的連字號與縮寫句點除外）；行尾不放頓號、逗號、句號；引號用「」不加空格；字體以黑體為佔位。

## 4. 衝突與未解（不選邊）

1. **結論式標題到底幫到什麼**：Borkin（標題最常被記住）、Lim 2026（長標題讓趨勢辨認較一致）支持；Wanzer 2021 顯示只省力、好看，正確率與可信度沒差；Kong 2018/2019 顯示標題能把讀者帶偏，而且讀者仍覺得圖是中立的。
2. **多標註的效果**：Stokes 2022（偏好最高）vs Arunkumar 2025（理解正確率是全文字最高、非英語讀者中量標註優於高量）vs Chun 2020（有無標註理解無差）。各篇量的東西不同（偏好／理解／回憶）。
3. **文字的語意層級是否重要**：Stokes 2022、Zhu 認為會改變 takeaway；Arunkumar 2025 測理解正確率時，L1–L4 沒有顯著差異。
4. **signaling 對誰有用**：Richter 2016 說低先備知識者受益較多；Schneider 2018 說先備知識不是重要調節變項。
5. **redundancy**：Mayer 的原則（畫面字＋旁白不如只有旁白，d=0.10 且限快節奏）vs Adesope & Nesbit 2012（旁白＋文字勝過只有旁白）vs 關鍵字版普遍有益；Trypke 2024 把重複拆成兩種後方向相反。
6. **segmenting 與先備知識**：Rey 2019 發現高先備知識者在 retention 上受益更多，與「專家反轉」的預期相反。
7. **動畫**：統合分析小到中（0.23–0.37），但「學變化細節」、「程序動作」時大；Tversky 指出許多正向結果其實是動畫組資訊量較多。
8. **字重**：Dobres 2016 粗體較易讀（一瞥任務）vs 2023 手機暗色模式字重不顯著（閱讀任務）。
9. **序列順序**：Hullman 2013 的平行結構只改善「記得順序」，理解題無差；2024 年後未找到新的序列實驗。
10. **中文讀者**：C1–C3 的實驗幾乎都是英語讀者；Arunkumar 2025 顯示不同語言讀者偏好不同。中文圖表上的標題、標註效果沒有直接證據。

## 5. 五關自查

| 關卡 | 結果 |
|---|---|
| 1 一手來源 | 46 筆中 35 筆讀全文（腳本抽句＋核對方法/結果段）；11 筆只讀摘要，原因都是付費牆且 OpenAlex/Unpaywall 無開放版（Chun、Milroy、Schroeder & Cenkci、Schneider、Richter、Alpizar、Adesope & Nesbit、Höffler & Leutner、兩篇中文易讀性、文化大學碩論）。Schroeder & Cenkci 用全文二手摘要補到效果量與調節變項。 |
| 2 證據類型 | 來源表已分實證／統合分析／作者主張／規範；ChartAccent、Rahman、Segel & Heer、Hullman & Diakopoulos、Amini、Bach 明確標為描述性，不拿來支持效果。 |
| 3 時效 | C1：Lim 2026、Zhu（v5）；C2：Arunkumar 2025、Rahman 2024；C3：Shao 2024、Fogwill 2024、Errey 2025、Agarwal 2026；C4：**無 2024+ 序列實驗**（已列未解；用 2024 的敘事整體研究間接檢查）；C5：Mayer 2024、Trypke 2024；C6：clreq 2026-11 版、2024/2025 中文易讀性研究、Netflix 規範現行版。 |
| 4 反證 | 每個子題都有：Wanzer（C1）、Chun＋Arunkumar（C2）、Boy＋Zdanovic 轉述＋Agarwal（C3）、Hullman 的理解題不顯著（C4）、Adesope＋Ploetzner＋Tversky 等值性批評（C5）、暗色模式字重不顯著（C6）。 |
| 5 飽和 | 關鍵字換過：英文（title framing / takeaway / caption / annotation null / direct labeling / scrollytelling / data comics / segmenting / redundancy keywords / animation meta-analysis）＋中文（圖表 標題 結論式、漢字 字體 字級 螢幕 可讀性、標點符號手冊）。最後兩輪搜到的新結果（Zhu captions、Chun、Milroy）都已讀。未補：Kim, Setlur, Agrawala 2021 原文、Kalyuga 專家反轉原文、Kurokawa 2024 字幕詞彙統合分析（Wiley pdfdirect 被擋）。 |

## 6. 對系列文的建議

可拆成四篇（前段給讀者，最後一篇給 AI 工程師）：

1. **〈圖的標題要寫結論嗎？證據沒有你想的那麼一面倒〉**
   - 問題：標題寫主題還是結論？會不會誤導？
   - 讀完能做：寫結論式標題，但只寫圖上看得到的事；用「拿掉標題，圖自己還說得出這句話嗎」檢查；爭議題材同時給出兩種看法的數字。
   - 來源：Borkin、Kong×2、Wanzer、Lim、Stokes。
2. **〈字放哪裡：標註、圖例與「讀者其實比較喜歡多字」〉**
   - 問題：直接標註、圖例、指引線、標註量。
   - 讀完能做：趨勢寫在標題、數字貼著資料點、外部脈絡貼著事件點；分清「讀者喜歡」與「讀者看懂」；中文讀者要另外驗證。
   - 來源：Stokes、Arunkumar、Chun、Milroy、Schroeder & Cenkci、ChartAccent、Zhu。
3. **〈懶人包與多格畫面：說故事有用嗎？怎麼排？〉**
   - 問題：敘事、漫畫式分格、捲動、順序。
   - 讀完能做：選 Segel & Heer 的哪一型；用平行結構與低轉換成本排序；每格只變一件事並明講；同一變項的顏色與比例尺跨格不變。
   - 來源：Segel & Heer、Boy、Shao、Wang、Fogwill、Hullman 2013、Amini、Qu & Hullman。
4. **〈解說影片的畫面：旁白、畫面字、動畫與中文字幕〉**
   - 問題：旁白要不要上字、要不要動、怎麼切段；中文字幕與標點。
   - 讀完能做：畫面只放關鍵字、不照念旁白；動畫只用在「變化本身」；每段一個重點並留停頓；字幕每行 ≤16 字、每秒 ≤9 字、全形標點、行首不放點號、中英間 ≤1/4 字寬。
   - 來源：Mayer 2024、Schneider/Richter/Alpizar、Rey、Trypke×2、Adesope、Tversky、Höffler、Berney、Ploetzner、Noetel、clreq、教育部手冊、Netflix、Dobres。

給 AI 工程師的那篇（寫成 agent skill）可以直接轉成檢查項：標題語意層級（趨勢 → 標題）、標註位置（數字 → 資料點旁）、旁白與畫面字不得逐字重複、動畫是否表達變化、中文禁則（行首點號）、中西間距、字幕字數與速度。

## 7. toolDegradation 紀錄

| 工具 | 狀況 | 處理 |
|---|---|---|
| Agent subagent ×3（原分派 C1–C2、C3–C4、C5–C6） | API 每週額度用完（HTTP 429），三個都中止，沒有留下任何檔案 | 依協調者指示由主 session 全部重做，不再派 subagent |
| Groundlane MCP `paper_search` | Semantic Scholar rate limit（RATE_LIMITED） | 改用 Groundlane `web_search`（Exa＋Brave 融合）找論文與 PDF 網址 |
| Groundlane MCP `web_search` | 正常；部分查詢回報 tavily / brave unavailable，自動退回單一供應商 | 無需處理 |
| Groundlane MCP `web_fetch` | 對 PubMed 回 203 空白頁；Scribd 只回殼 | 改走 Jina／curl |
| Groundlane 直接 HTTP（POST /mcp） | 401，需要 OAuth Bearer | 跳到下一層 |
| curl（瀏覽器 UA）直接下載 PDF | 多數成功；UCSB（ChartAccent）逾時、HAL 回 HTML 驗證頁、Springer 回 HTML、Microsoft Research 與 Northwestern 個人頁失效 | ChartAccent、Boy 2015 改用 Exa `web_fetch_exa`；Springer OA 改用 `r.jina.ai` 存檔；換作者頁或機構典藏網址 |
| Jina `read_url`（MCP） | 無 API key 時 `question` 失效、回整頁 | 之後改用 `curl r.jina.ai/<url>` 存成檔案再用腳本抽句 |
| Semantic Scholar Graph API | 付費期刊的 abstract 欄位為 null | 改用 Groundlane 搜尋結果中的出版社摘要與 highlights |
| OpenAlex API | 正常，用來確認有無 OA 版（Noetel→OSF preprint；Chun、Milroy 確認 closed） | — |
| ugrep（系統 grep） | 中文長字串正規式超過複雜度上限 | 改用 Python 腳本抽句 |
