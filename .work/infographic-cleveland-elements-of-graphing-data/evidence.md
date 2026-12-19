# evidence：Cleveland《The Elements of Graphing Data》二手材料導讀（order 6）

寫稿日期：2026-12-18～19。本篇是**二手材料導讀**：沒有讀全書正文（books-public-text.md 盤點：作者與 Hobart Press 沒有公開章節，archive.org 只有借閱本，不用）。只讀作者本人公開論文、獨立書評／讀後筆記、後續重測論文與訃聞。

## 來源表

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| S1 | Cleveland,〈Graphical Methods for Data Presentation: Full Scale Breaks, Dot Charts, and Multibased Logging〉, *The American Statistician* 38(4):270–280 | 1984 | 作者主張＋圖例比較 | ✅ 全文 PDF（JSTOR 掃描） | https://emilyfuhrman.co/library/cleveland_1984_graphicalMethodsForDataPresentationFullScaleBreaksDotChartsAndMultibasedLogging.pdf ；JSTOR https://www.jstor.org/stable/2683401 |
| S2 | Cleveland & McGill,〈Graphical Perception〉, *JASA* 79(387):531–554 | 1984 | 實證＋理論 | ✅ 全文（前篇導讀已讀，見 `.work/infographic-cleveland-mcgill-heer-bostock/evidence.md`） | https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf |
| S3 | Cleveland, McGill & McGill,〈The Shape Parameter of a Two-Variable Graph〉, *JASA* 83(402):289–300 | 1988 | 理論＋實證 | ✅ 全文 PDF（JSTOR 掃描；讀 abstract、1–2、6–9 節） | https://emilyfuhrman.co/library/cleveland-mcgill-mcgill_1988_theShapeParameterOfATwoVariableGraph.pdf ；JSTOR https://www.jstor.org/stable/2288843 |
| S4 | Heer & Agrawala,〈Multi-Scale Banking to 45°〉, *IEEE TVCG* 12(5) | 2006 | 方法＋理論 | ✅ PDF（abstract、intro、2 節） | http://jheer.org/publications/2006-Banking-InfoVis.pdf |
| S5 | Heer & Bostock,〈Crowdsourcing Graphical Perception〉, CHI 2010 | 2010 | 實證（重做） | ✅ 全文（前篇導讀已讀） | https://idl.cs.washington.edu/files/2010-MTurk-CHI.pdf |
| S6 | Talbot, Gerth & Hanrahan,〈An Empirical Model of Slope Ratio Comparisons〉, IEEE InfoVis／TVCG 18(12)（2013-02-01 更正版） | 2012（更正 2013） | 實證（重測） | ✅ PDF（abstract、intro、2 節、6.3–6.4、7 節開頭） | https://justintalbot.com/research/slope-ratio-comparisons.pdf |
| S7 | Civil Statistician（Jerzy Wieczorek）〈The Elements of Graphing Data, William S. Cleveland〉讀後筆記 | 2016-01 | 書評／讀後筆記 | ✅ 全文 | https://civilstat.com/2016/01/the-elements-of-graphing-data-william-s-cleveland |
| S8 | Danny Yee's Book Reviews,〈The Elements of Graphing Data〉 | 2011-12 | 書評 | ✅ 全文 | https://dannyreviews.com/h/Graphing_Data.html |
| S9 | 日本語読書ノート〈グラフ書法 / The Elements of Graphing Data (Cleveland)〉（macroscope） | 未標日期（讀後筆記；比較 1985 與 1994 版） | 讀後筆記 | ✅ 全文 | http://macroscope.world.coocan.jp/ja/reading/cleveland/index.html |
| S10 | IMS,〈Obituary: William S. Cleveland 1943–2026〉 | 2026-05-16 | 訃聞（機構） | ✅ 全文 | https://imstat.org/2026/05/16/obituary-william-s-cleveland-1943-2026 |
| S11 | Robert Kosara,〈Aspect ratio and banking to 45 degrees〉, eagereyes | 2013-06-03 | 評述 | ✅ 全文 | https://eagereyes.org/blog/2013/banking-45-degrees |
| S12 | 書本正文 | 1985（Wadsworth）；2 版 1994（Hobart Press，297 頁） | 書 | ❌ 未讀（無授權公開全文，不用借閱本／盜版） | books-public-text.md |

## 逐條原文與核對

### 作者與書的基本資料
- S10：Cleveland 生於 1943-01-24（Sussex, New Jersey），Princeton 數學、Yale 統計博士 1969（指導 Leonard J. Savage）；在 Bell Laboratories 任 Distinguished Member of Technical Staff，當了 12 年 Statistics Research Department 主管；2004 年加入 Purdue，Shanti S. Gupta Distinguished Professor of Statistics；2026-03-27 過世，83 歲。兩本書 *The Elements of Graphing Data*、*Visualizing Data* 被稱為 classics；1999 當選 IMS Fellow、ASA Fellow、ASA Lifetime Achievement Award in Graphics and Computing。
- 版本：S9 標 1985 年 Wadsworth；日譯 1987 渡部宏邦（日刊工業新聞社，《科学技術者のためのグラフ処理技法》）；S9 說 1994 年改訂版約有一半內容改變，「折れ線グラフでは線の傾斜が45度に近くなるようにするのがよい」是新強調的論點。S7 的頁碼與 2016 年 Amazon ISBN 0963488414 對應 2 版；S8 也列 banking to 45 degrees。
- 1984 年兩篇的關係：S1 自述是前一篇 Cleveland 1984〈Graphs in Scientific Publications〉（TAS 38:261–269）的 companion piece；S3 第 9.2 節引用 Cleveland 1985 書，說讀變化率要用共同刻度上的位置直接畫。S7："In *Elements*, Cleveland summarizes his experimental research articles and expands on them, adding many helpful examples and summarizing the underlying principles."

### S1 1984 TAS（點圖、滿版斷軸、多底對數）
- 摘要原文："Experimentation with graphical methods for data presentation is important for improving graphical communication in science. Several methods—full scale breaks, dot charts, and multibased logging—are discussed."；"Dot charts show data that have labels and are replacements for bar charts"；"Logarithms are powerful tools for data presentation; base 2 or base e is often more effective than the commonly used base 10."
- 滿版斷軸（full scale break）：partial break（兩條短斜線）是 "a weak indicator that the reader can fail to appreciate fully; visually the graph is still a single panel that invites the viewer to see, inappropriately, patterns between the two scales"；還會引誘作者跨斷口連線。建議 full break：兩個並排面板、各自有完整外框與尺度，"shows the scale break about as forcefully as possible and discourages mental visual connections by viewers and actual connections by authors"。
- 點圖（dot chart）：有名字的資料用點圖；值多時用 light dotted line 把點連到標籤，線要淡以免壓過資料點；由小到大排序時點圖「in effect, is a sample cumulative distribution function」；有意義的基準值（零）時虛線從基準值出發，沒有或斷軸時虛線橫跨全圖。
- 為何不用長條：長條有兩個可供視覺解碼的面向——大小（長度與面積）與端點在共同刻度上的位置；"The changing sizes of the bars is an important and imposing visual factor; thus it is important that size encode something meaningful." 沒有有意義的基準值或斷軸時，長條的面積／長度沒有意義；分組長條圖較差，因為有些值只能靠困難的長度—面積判斷；"The sizes of bars encode the magnitudes of deviations from the baseline. If the deviations have no important interpretation, the changing sizes are wasted energy and even have the potential to mislead."
- 帶誤差線時點圖也較好："the lower sections of the intervals are visually camouflaged"（長條圖）。
- 多底對數（multibased logging）：對數把比例變成差距，"it is now a matter of perceiving that the distance along the log scale of log(t) to log(u) is equal to the distance from log(v) to log(w)"；偏態資料（金額、計數）有解析度優勢，原始尺度會逼出斷軸或把多數點擠在一角；科學出版幾乎都用 base 10，"This is much too limiting. Log base 2 and log base e should always be considered."；資料跨很多個 10 的次方用 base 10；跨兩個（或三個）10 的次方用 base 2，因為大家對 10 的分數次方不熟；比值在 ±25% 內用自然對數，因 log(t/v)≈r，等於直接讀百分比變化（圖 13 奧運 800 公尺）；刻度線要在對數軸上等距，標原尺度數值；把原尺度不等距刻度當對數軸會 "subvert the power of the logarithm to convey equal ratios"。

### S3 1988 JASA（shape parameter／banking to 45°）
- 摘要："The shape parameter of a two-variable graph is the ratio of the horizontal and vertical distances spanned by the data." 研究其對 slope 視覺解碼的影響，提出選 shape 的方法以最大化斜率判斷準確度。
- 理論：orientation resolution 在 midangle 45° 時最大；斜率判斷是「比較估計」（judging slope ratios）。
- 實驗（7 節）：16 位受試者，44 對線段，標準線段在左上、另一條在右下；標準方向 55°／35.5°／19.7°／10.1°；真實百分比 50–100（每 5 一個級距）；每對水平長度相同，受試者判斷「另一條的斜率是標準的幾 %」；每個 set 12 次重複，"limited subjects to a 2.25-second view"；共 8,448 次判斷；受試者背景有統計學家、工程師、技術打字員。摘要與結論：判斷斜率比以 midangle 45° 最佳；演算法用 median-absolute-slope criterion 選 shape。
- 作者保留（9.1–9.2）："The principle is far more important than the criterion. Any heuristic that brings orientations closer to ±45° will enhance slope judgments."；「最好的情況下也只能從斜率判斷得到粗略的變化率視覺估計」，要精確讀變化率就把變化率直接畫出來，用共同刻度上的位置讀。

### S4 2006 Heer & Agrawala
- 摘要：Cleveland 的 banking to 45° 是「選 aspect ratio 使線段平均絕對方向等於 45°」，用以最大化線段方向的辨識度；但單一 aspect ratio 會讓高頻震盪清楚、低頻趨勢難見；提出 multi-scale banking（頻譜分析＋banking to 45°），對不同頻率尺度各產生一張 banked chart。
- 內文：Cleveland 在 *Visualizing Data* 與其他論文 [1,3,4] 提出平均絕對方向 45°（另有 median-absolute-slope、weighted average-absolute-orientation、optimizing orientation resolution 等變體）。

### S6 2012 Talbot, Gerth & Hanrahan
- 摘要："According to Banking to 45°, a classic design guideline first proposed and studied by Cleveland et al., aspect ratios that center slopes around 45° minimize errors in visual judgments of slope ratios." 重檢此工作；模型與兩個實驗顯示 "slope ratio errors are not minimized around 45°"；第二個實驗驗證 visible baselines 可大幅減少斜率判斷錯誤。
- Intro：Cleveland et al. 的實驗只測 moderate slope ratios 與 moderate mid-angles；並指示受試者只比較兩線的垂直高度（y-extents）；因此結果未必一般化。原實驗 16 人、44 對線段、2.5 秒（文中寫 2.5s；S3 原文 2.25 秒）、真實比例 50–100%、斜率約 0.1 到略大於 1。
- 結果（6.3–6.4）：受試者同時用 angle 與 height 兩種策略；"slope ratio estimation accuracy is not, in general, minimized at 45°"；ANGLE 子模型誤差隨 mid-angle 有線性趨勢，"leads to a shift in the minimum location from near 45° to below 30°"；Cleveland 等人的模型在他們取樣範圍外外推很差，"their model goes back up, creating a false minimum at 45°"（原文此段是說在他們自己的資料上模型外推出現假極小；S11 則直接說 45° 是 study design 的 artifact，因為 45° 在探索空間邊界）。
- 7 節：測試 visible baseline 假說：沒有水平底邊時角度判斷誤差隨 mid-angle 上升。

### S11 eagereyes
- Talbot 等在 2012 InfoVis 發表複製嘗試；原研究 45° 落在探索空間邊界，Cleveland et al. 假設低於 45° 會變差但沒有資料；Talbot 等測更淺的斜率發現人們表現更好，45° 是 study design 的 artifact。Eagereyes 評：banking to 45° 仍是有用的啟發式（neutral-looking chart），但不是自然律；原研究只針對「比較兩條線的斜率」。

### S7 civilstat 讀後筆記（獨立審閱）
- *Elements* 講圖本身與人怎麼讀圖；*Visualizing Data* 講圖當資料分析工具。
- 評價："It's a lovely mix of theory, experimental evidence, and practical advice including concrete examples."；仍值得讀，對資料視覺化課程影響大。
- 批評：1 版圖不美（blocky all-caps fonts、黑白）；例子過時（冷戰／核子冬天）；"The principles aren't all coherent."；每個新圖型都給名字，變成 "plot zoo"（Grammar of Graphics 一派會討厭）；科學家實務導向，一般讀者太技術，推薦 Naomi Robbins *Creating More Effective Graphs*。
- 筆記頁碼（轉述，非書原文）：p.8/119 差值直接畫；p.20 不談 Chernoff faces；p.25-27 重畫 childcare 時間軸為 4 條並列；p.32/35/42/46 註解不要遮資料；p.55 注意複印／投影品質；p.63 寫清楚誤差線是 SD、SE 還是 CI；p.69 尺度讓資料填滿圖（banking to 45 另述）；p.76 散佈圖不必硬從 0 起，長條通常要從 0 起（waterfall 例外）；p.86-87 少用斷軸，必要時 full break 不連線；p.93-95 多試幾張圖。

### S8 dannyreviews（獨立書評）
- 對象：科學與技術用途的圖表呈現，強調準確傳達大量資訊、讓解碼容易有效，而不是戲劇效果；比 Tufte 更 nuts-and-bolts；目標讀者科學家與工程師，不是設計、行銷、廣告。
- 內容：開頭基本原則（讓資料突出、圖例與標題、banking to 45 degrees、尺度）；有些低階到像指令清單；「software 不會告訴你用哪種圖」；核心是圖型調查：log scales、distributions／qq-plots、dot plots、time series、scatterplot matrices、coplots，也談顏色與 brushing；第三部分 graphical perception。
- 評語：清楚、插圖多、好壞例；有些例子冗長；"elegant presentation of important ideas"；推薦給做技術資訊圖表的人。2011 年評論，提到 R 等統計軟體已會預設做對很多低階事。

### S9 日本語讀後筆記（獨立）
- 1985 年版已經絕版；1994 改訂版約一半內容改變，實例添削與認知科學部分減少；新論點強調折線圖斜率靠近 45°。
- 1 版第 4 章「グラフの知覚」以心理學實驗為據講排序：位置最好、長度次之、斜率與角度易混、面積易與長度（平方根）混淆；顏色適合類別但不宜表達數量。第 3 章方法以散布圖、點圖（1 維散布圖）、箱型圖、散布圖矩陣、brushing 為主。lowess 是作者原創。第 2 章是「べし・べからず」集，用實例添削；與 Tufte 差異：Tufte 說軸只畫一側，Cleveland 認為兩側有刻度的軸較好；對 Huff「不從 0 開始就是說謊」的說法相反，主張資料填滿版面，但用點的位置而非長條以避免長度知覺。第 1 章 1.4 節摘要 Cleveland 1984 調查：*Science* 207 卷（1980）249 篇，67% 有圖，共 377 張圖，30% 有說明不足、符號不明、構造不當（刻度間隔錯、標題錯、漏項、尺度錯）、画像品質等問題；還有選圖樣式不當等更深的問題。

## 衝突與未解
- 實驗觀看時間：S3 原文 "2.25-second view"；S6 與 S11 寫 2.5 秒。正文採 S3 原文，或寫「約 2 秒」避免爭議。
- 第 2 版是否仍有第 1 版全部的 perception 章：S9 說認知科學部分減少，S8 仍列 graphical perception 為第三部分。兩者不衝突但無法確認頁數比例；正文只寫 S9 的觀察並歸屬。
- 點圖／對數軸沒有找到直接重測其效果的新實驗；不寫「已被證實」或「被推翻」，只寫「這輪材料沒看到推翻的實驗」，並保留作者 1984 年的論證。

## 五關自查
1. 一手來源：作者 1984 TAS、1988 JASA 全文 PDF；1984 JASA 與 2010 CHI 沿用前篇已讀全文；書本正文無授權公開，明講二手。
2. 證據類型：分清作者論證（1984 TAS 技術示範，無受試者實驗）、實證（1984 JASA、1988 shape parameter、2012 Talbot）、書評（S7–S9）與方法延伸（S4）。
3. 時效：2026 訃聞補作者現況；後續重測用 2012/2013 更正版；2024+ 的排序修正已在前篇導讀，這裡連過去。
4. 反證：Talbot et al. 2012 對 banking 45° 的直接反證；S7 對 1 版圖像與原則一致性的批評；S9 對 2 版減弱的觀察。
5. 飽和：作者論文（1984 TAS/JASA、1988）、兩篇英文書評、一篇日文讀後筆記、兩篇後續論文（2006、2012）、訃聞、評述都讀過；換關鍵字（Cleveland dot plot、multibased logging、banking to 45、shape parameter）皆指向同批來源。

## toolDegradation
- Groundlane `web_search`／`web_content`：可用；`web_content` 拒收 binary PDF（INVALID_INPUT），改 curl 下載＋pdftotext。
- Groundlane `document_parse`：一次呼叫被中斷（timeout），不再使用，改 curl＋pdftotext。
- eprints.lancs.ac.uk 的 1994 版書評 PDF：curl 25 秒內未下載成，未使用、未列參考資料。
- justintalbot.com／vis.stanford.edu 的 2012 論文：justintalbot.com PDF 下載成功（2013-02-01 更正版）。
