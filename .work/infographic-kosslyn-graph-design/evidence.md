# 查證紀錄：Kosslyn《Graph Design for the Eye and Mind》（order 38）

文章：`src/content/posts/design/2026-12-10-infographic-kosslyn-graph-design.md`／`-en.md`
日期：2026-12-19
性質：二手材料導讀。**未讀全書**（全書無授權公開全文；OUP Academic 只有書目與章節摘要，books-public-text.md 已盤點；pageplace preview 屬通路試閱、不使用，vdoc/epdf 是盜版）。依 BRIEF-batch-9：書的主張至少有兩份獨立來源（作者本人公開文字算一份）對上才寫「書主張…」；引書中句只引書評轉引並標明。

## 1. 子題清單

1. 這本書是誰、何時、為誰而寫；核心主張是什麼。
2. 八條心理學原則的內容與三階段分組。
3. 2005 年 Chabris & Kosslyn 的「表徵對應原則」。
4. 原則的證據性質：從機制推論，還是實驗證明遵守有效果。
5. Kosslyn 2012 三個研究量了什麼、沒量什麼（違規頻率、惱人、辨識）。
6. 後來研究對個別推論的補充與界線。
7. 今天如何讀、系列問題（證據分類）與今晚可做的動作。

## 2. 來源表

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| S1 | Kosslyn, *Graph Design for the Eye and Mind*, Oxford University Press（290 pp.；書目資料另見 Civil Statistician 書評、books-public-text.md） | 2006 | 專書・作者主張 | ❌ 正文未公開；只讀書評轉引、作者公開論文與訪談、書目 | https://academic.oup.com/book/11432 （Groundlane web_fetch 回 browser-challenge；curl 回空；Google/OUP 摘要只作書目） |
| S2 | Kosslyn, Kievit, Russell & Shephard, “PowerPoint® presentation flaws and failures: A psychological analysis”, *Frontiers in Psychology* 3:230 | 2012 | 實證（三個研究） | ✅ 全文（Frontiers HTML＋校園鏡像 PDF，pdftotext 讀全文） | https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2012.00230/full ；https://pmc.ncbi.nlm.nih.gov/articles/PMC3398435/ （PMC 對 Groundlane 回 403，改讀 Frontiers 與 PDF） |
| S3 | Chabris & Kosslyn, “Representational Correspondence as a Basic Principle of Diagram Design”, *Knowledge and Information Visualization*, LNCS 3426, pp. 36–57 | 2005 | 作者主張＋綜述 | ✅ 全文（curl 下載 PDF，pdftotext；22 頁） | https://www.chabris.com/Chabris2005a.pdf |
| S4 | Civil Statistician, “Graph Design for the Eye and Mind, Stephen Kosslyn” | 2012-11 | 獨立書評（讀完全書） | ✅ 全文（Groundlane web_fetch） | https://civilstat.com/2012/11/graph-design-for-the-eye-and-mind-stephen-kosslyn/ |
| S5 | Rebecca A. Clay, “The art of graphics”, *gradPSYCH*（APA） | 2009-03 | 作者訪談／報導 | ✅ 全文（Groundlane web_fetch） | https://www.apa.org/gradpsych/2009/03/graphics |
| S6 | Franconeri, Padilla, Shah, Zacks & Hullman, “The Science of Visual Data Communication: What Works”, *PSPI* | 2021 | 實證綜述 | ✅ 研究筆記 seg-D S20 ✅（本篇依筆記原文引句引用；未重讀全文） | https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf |
| S7 | Ajani, Lee, Xiong, Knaflic, Kemper & Franconeri, “Declutter and Focus”, *IEEE TVCG* | 2021 | 實證 | ✅ 研究筆記 seg-D S21 ✅（本篇依筆記結果段引用） | https://par.nsf.gov/servlets/purl/10350268 |
| S8 | Arunkumar, Padilla & Bryan, “Lost in Translation: How Does Bilingualism Shape Reader Preferences for Annotated Charts?”, CHI ’25 | 2025 | 實證 | ✅ 研究筆記 seg-D S41 ✅；arXiv 書目以 curl 核對 | https://arxiv.org/abs/2503.14965 |

## 3. 每個子題的發現

### 3.1 書的身份與核心主張
- Civil Statistician 書評：把書比喻為圖表版 *The Elements of Style*，並說「Kosslyn's grounded in actual psychology research rather than personal preferences」；對象是「communicator-of-results」，不是探索資料的統計學家或 data artist。
- 書評轉引書中句（只透過書評引用）：`For present purposes I would say that a good graph forces the reader to see the information the designer wanted to convey. This is the difference between graphics for data analysis and graphics for communication.`；以及 `Making a display attractive is the task of the designer [...] But these properties should not obscure the message of the graph, and that's where this book comes in.`。文章標明「書評轉引」，不寫頁碼／章節。
- Civil Statistician：Kosslyn 呈現 8 條 psychological principles、以成對 Don't/Do 例子與研究引用支持；不妖魔化圓餅圖，有條件地給建議；適合放桌邊快速查。
- APA 2009 訪談：Kosslyn 是 *Graph Design for the Eye and Mind* 作者、哈佛社會科學院院長／John Lindsley 心理學教授；受訪建議「Have a goal for each graph」「Your graphs should help readers focus on the data that answer that question」「Only include data that are relevant to the point at hand」；`Certain kinds of data invite certain kinds of display`（圓餅＝部分占整體、長條＝個別值、折線＝趨勢／交互作用）；遵守研究慣例（y 軸依變項、x 軸自變項）。與書評轉引核心主張互相對上 → 文章寫成「書主張」。
- 書目：290 pp.、2006（Macroscope 讀書筆記與 facet-books；books-public-text：OUP 只公開前言摘要）。

### 3.2 八條原則（S2 全文；S4 說全書是 8 條）
Kosslyn 2012 的八條 Cognitive Communication Principles，三組：
- 編碼：Discriminability、Perceptual organization、Salience。
- 工作記憶：Limited capacity、Informative change。
- 長期記憶（accessing long-term memory）：Appropriate knowledge、Compatibility、Relevance。
原文關鍵句：
- `In formulating our eight Cognitive Communication Principles, we began with a task analysis`；八原則 `grow out of a straightforward task analysis`；`face validity: if a presentation violates a principle, it taxes human information processing`。
- 2012 文中說 principles 取自 `Kosslyn (2007)`；Study 3 的 41 對 Do/Don't 取自 Kosslyn 2007（*Clear and to the Point*），另 23 對取自 Kosslyn 2006（本書）。文章只寫「另一本談簡報的書」，不假裝讀過 2007 那本。
- 各原則定義與推論（Table 1 上方原文）：Discriminability（兩屬性要能區分；字級／對比／紅藍／點線粗細）；Perceptual organization（靠近、相似、同色、同排列會被分組；標籤屬於最近元素；key 與長條同序；避免 spurious group）；Salience（注意力被大差異吸引；動畫、特殊字樣；溫暖色看似較近；pie 爆炸）；Limited capacity（Cowan 2001 約 4 units；直接標註取代 key；給時間）；Informative change（外觀變化會被讀成資訊變化；不要隨意改色／字體／版面）；Appropriate knowledge（非慣用格式、術語、符號要先介紹；鴨子＝水鳥 vs 寵物鳥）；Compatibility（hue 是 metathetic 不自動表量；明暗／飽和度量；折線趨勢、長條個別值、crossing lines 交互作用；動態符合自然運動）；Relevance（太多太少都不好；多餘圖文聲迫使搜尋；先給主題與 roadmap；標籤澄清歧義圖）。
- 2012 定義中的數字「約 4 units」引自 Cowan 2001；文章保留並標引註。其他 corollary 的數字（2:1 粗細、30° 紋理等）文章未逐一搬入，避免數字密度。

### 3.3 Chabris & Kosslyn 2005 表徵對應
- 摘要與 §2：`effective diagrams depict information the same way that our internal mental representations do`；去掉無關細節、保留物件與空間關係。
- §3.1：為長條圖辯護（bar 是單一物件；拆成線或點讀者要組合更多物件）；Tufte 的 data-ink；3D bars 難對軸、要忽略 apparent distance；Chernoff faces 因臉被整體處理而難以逐特徵比較（§3.2）。
- 證據定位：作者稱其為 principle；`Research that shows the value of adding illustrations to text does not reveal the design characteristics that make some illustrations more effective than others.`；`We expect principles based on such facts to be developed as more researchers study the anatomy of effective displays.`。
- 反例：`when Gillan and Richman (1994) actually tested Tufte's idea, they did not find that people could interpret simple bar graphs faster or more accurately after they were pared down`；即使是兩根長條也較慢。文章標明轉引 2005 章。

### 3.4 2012 三個研究（S2 全文；文章只作違規頻率／惱人／辨識）
- Study 1：140 份網路簡報，五類（research, education, government, business, miscellaneous），4 名評分者，137 條規則；strict 平均每份違反 6.23/9 類（9＝8 principles＋over-determined class）；只算 8 原則為 6.17 strict／5.86 liberal；沒有一份無違規（strict 或 liberal）。`the principles of Discriminability and Limited Capacity were violated in every single slideshow`（strict）；Informative Change 93%（strict；liberal 86%）；Compatibility 最低 31%（strict；liberal 27%）。最常見五規則：bulleted items not presented individually（96%）、more than two lines per bulleted sentence（91%）、more than four bulleted items（91%）、hierarchical organization not used（86%）、all uppercase/italics/bold（81%）。跨領域無整體顯著差異（部分個別規則有 interaction）。文章推論「這些是簡報違規，不是圖表違規；最常見多是條列格式」有 Table 3 支撐。
- Study 2：265 招募，205 有效分析（問惱怒時 197）；問 7 條原則（省略 Perceptual Organization，怕記不得細節）；自陳過去一年簡報；七原則至少一些違規 62.5%–73.5%，惱怒 58.6%–65.2%；最惱人五項包含講者照念、投影片內容太多、重點被無關細節蓋掉；作者自承 negative framing 可能偏負面（`we were biasing the participants to make negative responses`）。
- Study 3：53 人參與、5 人未照指示、48 人分析；41 對取自 Kosslyn 2007＋23 對取自 Kosslyn 2006；最後每原則 6–8 對（4 對因品質淘汰）；平均選錯率 20.5%（chance 50% errors）；選對後解釋錯誤率 16.8%；未有任何原則零錯誤；錯誤率因原則不同（F(7,329)=22.60, p<.0005）；作者結論 observers 不一定認得出違規，認出也常說不出原因。
- 關鍵限制：三個研究**都沒有**測「遵守 vs 違反」對理解／記憶的效果。Discussion 原文：`future studies should explicitly examine the effects of violating specific principles on comprehension and subsequent memory.`；作者預測即使觀眾沒注意到違規仍可能受影響（`it is well worth investigating this hypothesis in future research`）。文章寫明這點。
- 另外：文章把 2012 的「頻率、惱人」與 Study 3 的「辨識」都列出；範圍卡說「2012 只量違規多常見與多煩人」，Study 3 仍是同一論文量「認不認得出違規」，不是理解效果；文章明確不把 2012 當成效果證明。

### 3.5 後來研究（依研究筆記 ✅ 來源）
- Franconeri et al. 2021 綜述（seg-D S20 ✅）：直接標註取代 legend 的建議；原文引句（筆記）`instead of legends, use direct labels whenever possible`；來回看 legend 造成減速（Lohse 1993 等）。文章只寫「綜述指出查圖例拖慢，建議直接標註」。
- Arunkumar et al. 2025 CHI（seg-D S41 ✅）：三語言讀者（英文、Tamil、Arabic；n=557／539 等）中 `Full-text annotations yielded the highest comprehension accuracy across all languages`。文章寫跨三語言完整文字標註理解正確率最高。
- Ajani et al. 2021（seg-D S21 ✅）：declutter only 對重畫或結論無顯著改善（Est=0.13, p=.81；Est=0.17, OR=1.19, p=.67）；declutter+focus（強調色與一句同色標註；部分圖標題改寫屬 declutter 步驟）使自由回憶後寫出 story-relevant conclusion 機率為雜亂版 2.96 倍（`would increase the likelihood of them writing a story-relevant conclusion afterwards during free-recall by 2.96 fold`）；樣本大學生、記憶作業，作者不確定推至即時理解。文章只寫 2.96 倍與「聚焦組合、非八原則整體實驗」。
- Gillan & Richman 1994：透過 Chabris & Kosslyn 2005 轉引（見 3.3），文章標明轉引。

## 4. 衝突與未解

1. 書本正文無法讀取：所有「書主張」以作者公開論文／訪談＋獨立書評交叉支持；書評只轉引兩段核心句，文章未多引書中句。
2. 8 原則在 2012 論文自註出自 2007 年 *Clear and to the Point*，不是明寫 2006 書；文章區分「這套分類引自他另一本談簡報的書」，且 Study 3 有 41 對取自 2007、23 對取自 2006，避免把 2012 說成 2006 書的直接實驗。
3. 2012 研究是簡報不是圖表，且 Study 1 最常見規則是條列格式；文章明寫不可把 6.23 當「每張圖違反六條」。
4. 個別推論有後續實驗，但沒有整組八原則的效果實驗；文章不寫「八原則已證明有效」。

## 5. 五關自查

| 關 | 結果 |
|---|---|
| 1 一手來源 | 作者本人公開文字：2012 Frontiers（全文）、2005 Chabris & Kosslyn（全文）、2009 APA 訪談（全文）。獨立書評：Civil Statistician（全文）。後續研究依研究筆記標 ✅ 的 S20／S21／S41。書本全文無公開，開頭三段明講未讀全書與使用材料。 |
| 2 證據類型 | 文章表格與「三層／四層證據」分開：機制實驗、作者推論、現況調查、效果實驗；每個 2012 數字標明研究與樣本。 |
| 3 時效 | 2025 CHI 跨語言標註研究、2021 綜述與 Ajani；書 2006 與 2012 研究作為歷史材料並說明限制。 |
| 4 反證 | 納入 2012 作者自承未測理解／記憶、Study 2 negative framing、Study 3 小樣本與非理解作業；Gillan & Richman 1994 反駁 Tufte 也反過來顯示 2005 原則需實驗檢驗；個別推論只限有實驗者。 |
| 5 飽和 | 搜尋書評、Kosslyn 8 principles、Hegarty 2011、Chopeta review、Clear and to the Point review 等；Hegarty 2011（Wiley browser challenge）與 Chopeta（站已失效）未取得全文，故不列為來源；Kosslyn 2012、2005、APA 訪談、Civil Statistician 已足以回答範圍卡。無使用盜版／archive／Google Books 片段。 |

## 6. 範圍卡對照

範圍卡：聚焦「從心理學推出的圖表原則，測了什麼、沒測什麼？」；講八原則；Kosslyn 2012 只量違規多常見、多煩人；讀者能分辨從理論推與實驗證明的原則。
→ 全部回答，**未縮小範圍**（但依公開材料限制，不談章節細節；Study 3 的辨識結果一併說明，並明示不是理解效果）。

## 7. toolDegradation 紀錄

- Groundlane `web_search`／`web_fetch`：Civil Statistician、Frontiers HTML、APA 訪談成功；OUP `academic.oup.com` 與 Wiley Hegarty 回 `browser-challenge`；PMC 回 403。
- `curl`＋`pdftotext`：Chabris & Kosslyn 2005 PDF（成功，22 頁）、Kosslyn 2012 鏡像 PDF（成功，38 頁）、Frontiers HTML（備援）。OUP global curl 回空；Chopeta 站已失效（只回空白）。
- arXiv API／abs curl：取得 Arunkumar 2025 標題與作者。
- 研究筆記已讀 ✅ 來源（Franconeri、Ajani、Arunkumar）不重抓全文，依筆記原文引句使用。
- 本 session 先前一次 execute 批次抓取被中斷（aborted），之後改短 timeout、逐一抓取或沿用已讀來源；未因工具失敗停止寫作。
