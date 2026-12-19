---
title: "把「圖要能被準確讀出」寫成規則：Cleveland《The Elements of Graphing Data》的點圖、對數軸、45 度斜率與後來的修正"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, statistics]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 6
tldr: "Cleveland 把圖形感知實驗寫成幾條可檢查的規則：有名字、沒有有意義基準值的資料用點圖，跨倍數的資料用對數軸，折線把平均斜率調到 45 度。後來的重測發現 45 度是原實驗設計的邊界，一般情況下誤差不會在 45 度最小；這條規則要降成起點，點圖、直接畫差值、斷軸分兩張畫則值得留著。"
description: "二手材料導讀 William S. Cleveland 1985 年的《The Elements of Graphing Data》（1994 年 2 版）：他如何把 1984 年的圖形感知實驗寫成點圖、滿版斷軸、多底對數與 45 度斜率規則，書評怎麼看它的寫法與限制，以及 Heer & Agrawala 2006、Talbot 等 2012 對 45 度規則的修正。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-cleveland-elements-of-graphing-data-en)

[William S. Cleveland](https://imstat.org/2026/05/16/obituary-william-s-cleveland-1943-2026) 是美國統計學家，1943 年生。他在貝爾實驗室待了多年，當過統計研究部門主管，2004 年轉到普渡大學，2026 年 3 月過世。

他在 1985 年出版《The Elements of Graphing Data》（Wadsworth），1994 年由 Hobart Press 出 2 版。這本書和 1993 年的《Visualizing Data》一起被統計與資料視覺化界視為經典。書的目標讀者是科學家和工程師，重點放在讓圖準確傳達資料、讓讀者解碼容易，不追求戲劇效果（[Danny Yee 的書評](https://dannyreviews.com/h/Graphing_Data.html)）。

這篇沒有讀全書。作者與出版社至今沒有公開書的正文，教育用途的掃描本也不算授權版。所以這篇是二手材料導讀，材料有四類。第一類是 Cleveland 本人公開的三篇期刊論文：[《The American Statistician》那篇](https://emilyfuhrman.co/library/cleveland_1984_graphicalMethodsForDataPresentationFullScaleBreaksDotChartsAndMultibasedLogging.pdf)談點圖、滿版斷軸、多底對數，[JASA 那篇](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf)與[另一篇 JASA](https://emilyfuhrman.co/library/cleveland-mcgill-mcgill_1988_theShapeParameterOfATwoVariableGraph.pdf)談圖形感知排序、兩變數圖的形狀參數。第二類是三份獨立書評與讀後筆記：[Civil Statistician](https://civilstat.com/2016/01/the-elements-of-graphing-data-william-s-cleveland)、[Danny Yee](https://dannyreviews.com/h/Graphing_Data.html)、[日文讀後筆記](http://macroscope.world.coocan.jp/ja/reading/cleveland/index.html)。第三類是後來重測這些規則的兩篇論文。第四類是 2026 年 IMS 的訃聞，用來確認作者生平與著作。只談書的核心主張與它引起的討論，不談章節細節。

讀完你能拿一份檢查清單去修一張科學圖。你也能分清 Cleveland 的規則裡哪些有實驗撐、哪些是從知覺原理推出來的論證、哪些已被後來的實驗降級。還沒讀過〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉和〈[「位置比角度準」怎麼量出來的](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)〉的話，先看那兩篇會更好懂。這篇直接接著用它們的結論。

## 這本書想證明什麼：圖的設計可以有實驗基礎

Cleveland 在 1984 年那篇 TAS 論文的摘要開門見山：「實驗圖形呈現的方法，對改善科學裡的圖形溝通很重要。」他反對只憑直覺和慣例決定圖怎麼畫。他主張像研究資料分析方法一樣，用實驗評估現有的圖形方法、發展新的方法（[日文讀後筆記](http://macroscope.world.coocan.jp/ja/reading/cleveland/index.html)也說他刻意避開教條式的好壞判斷）。[1984 年 JASA 論文](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf)則先把「讀者從圖上讀數字」拆成十種基本判斷，再用實驗驗證其中兩段排序。這套排序後來成了書裡「為什麼有些畫法比較準」的骨架。

書的起點是一個不太好看的觀察。Cleveland 調查 1980 年《Science》其中一卷的 377 張圖。他發現約三成至少有一個問題：說明不足、符號不清、構造不當或印刷後讀不出來（日文讀後筆記摘要書中 1.4 節）。所以書的寫法是把壞圖拿來改給你看。《[Civil Statistician](https://civilstat.com/2016/01/the-elements-of-graphing-data-william-s-cleveland) 的讀後筆記》說，Cleveland 在書裡把實驗論文的重點重新整理，加上大量例子與背後的原則。筆記的評語是 "It's a lovely mix of theory, experimental evidence, and practical advice including concrete examples."（理論、實驗證據和具體例子混得剛好。）

## 書和 1984 年那兩篇論文是什麼關係

《The Elements of Graphing Data》一版 1985 年出版，比 1988 年那篇形狀參數論文還早。它把 Cleveland 團隊 1984 年的研究重新寫成一本給做圖的人看的書，並非三篇論文的合訂本：

- **[1984 年 TAS 論文](https://emilyfuhrman.co/library/cleveland_1984_graphicalMethodsForDataPresentationFullScaleBreaksDotChartsAndMultibasedLogging.pdf)** 提出三種呈現方法：滿版斷軸、點圖、多底對數。書評直接把點圖與對數尺度列為書中方法調查的核心（[Danny Yee](https://dannyreviews.com/h/Graphing_Data.html)）。
- **[1984 年 JASA 論文](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf)** 的兩個實驗與十種判斷排序，變成書裡談圖形感知的那部分。日文讀後筆記指出，一版第 4 章就是用心理學實驗說明為什麼位置比長度好、角度與面積容易混淆。
- **[1988 年 JASA 論文](https://emilyfuhrman.co/library/cleveland-mcgill-mcgill_1988_theShapeParameterOfATwoVariableGraph.pdf)** 的形狀參數與 45 度斜率，發表的時間在初版之後。日文讀後筆記比對兩版，說 1994 年改訂版約有一半內容改過，新強調的論點正是「折線圖的線段斜率要靠近 45 度」。

## 點圖、對數軸與 45 度：三個能直接拿去改圖的主張

### 有名字的資料，用點圖

[1984 年 TAS 論文](https://emilyfuhrman.co/library/cleveland_1984_graphicalMethodsForDataPresentationFullScaleBreaksDotChartsAndMultibasedLogging.pdf)的論證很具體：長條同時用兩個面向編碼資料，一個是長條的大小（長度與面積），一個是端點在共同刻度上的位置。大小是很搶眼的視覺因素，所以長條的面積與長度應該編碼有意義的東西。許多資料沒有有意義的基準值，例如一堆期刊的佔比，從 0 起畫會把多數值擠成一團。遇到這種資料或必須斷軸時，長條的大小就沒有意義，還會誤導讀者把注意力放在不重要的地方。

點圖只留位置：每個值是一個點，落在共同刻度上，用一條很淡的虛線連回左邊的類別名稱。虛線刻意畫淡，才不會蓋過資料點；有意義的基準值（例如零）時虛線從基準值出發，沒有基準值或斷軸時虛線橫跨整張圖。有兩個以上的組時，可以把組內各值分開列、用縮排分組，或放在同一條線上用符號區分。論文也示範了帶誤差線的版本：長條圖的誤差線下半段被長條遮住，點圖沒有這個問題。

斷軸則建議用「滿版斷軸」：把圖切成兩個並排的面板，各自有完整外框與自己的尺度。只在一條軸上畫兩條小斜線的局部斷軸，Cleveland 認為是太弱的提示。讀者仍會把兩段尺度看成同一個連續脈絡，作者也容易在斷口把線連起來；這兩個毛病他都明講要避免。

### 對數軸：把比例變成距離

對數軸的理由在比較倍數，不在數字大小。論文寫道，對數把比例變成差距。在對數軸上，兩組比值相等，對應的距離就相等。讀者可以直接看出「那不勒斯比維也納大幾成」和另一組是否一樣，不必先讀數字再心算。對數軸還有解析度的好處。金額與計數常嚴重右偏，畫在原尺度上，少數大值占滿版面，多數點全擠在一角。畫在對數軸上就不必斷軸，也能保留小值的差距。

至於要用哪個底數，Cleveland 主張「以 10 為底幾乎是科學出版品的唯一選擇，這太受限了；以 2 為底和以 e 為底應該永遠列入考慮」。他的原則是看資料跨多少倍。資料跨很多個數量級，用 log10 沒問題；只跨兩、三個數量級，用 log2，因為一般人對 10 的分數次方沒有概念，對 2 的倍數比較有感覺。

如果主要比較的值彼此在正負 25% 以內，例如變化緩慢的時間序列，用自然對數；因為 ln(1＋r) 接近 r，對數軸上的差直接讀成百分比變化。還有一個細節：刻度線要在對數軸上等距，標示則寫回原尺度的數值。只把原尺度上不等距的刻度搬過來標，會破壞對數「等比例等距」的用處。

### 45 度：讓線段的斜率好比較

[1988 年那篇 JASA 論文](https://emilyfuhrman.co/library/cleveland-mcgill-mcgill_1988_theShapeParameterOfATwoVariableGraph.pdf)處理的是另一件事：兩變數圖的寬高比會改變線段的斜率，也就改變讀者判斷斜率差異的難易。Cleveland、Marylyn McGill 與 Robert McGill 定義「形狀參數」為資料矩形的高除以寬，提出方向解析度（orientation resolution）的理論：兩條線的夾角中線落在 45 度時，讀者最能分辨斜率。他們也做實驗檢驗。16 位受試者各判斷 44 對線段，每對只顯示 2.25 秒，要說出其中一條的斜率是另一條的幾 %。

結論是：讓線段走向的平均落在 45 度附近，可以提升斜率比判斷的準確度。後來的文獻把這個方法稱作 banking to 45°，他們也給了用中位數絕對斜率來選寬高比的演算法。這個想法被寫進 1994 年改訂版，成為日文讀後筆記所說的新強調論點。[Danny Yee](https://dannyreviews.com/h/Graphing_Data.html) 的書評也把它列在書的基本原則裡。Heer 與 Agrawala 在 [2006 年論文](http://jheer.org/publications/2006-Banking-InfoVis.pdf)介紹這個方法時，引用的是 Cleveland 的書與相關論文。

但 Cleveland 自己在 1988 年論文裡就把界線畫得很清楚：

> The principle is far more important than the criterion.

原則是讓方向靠近 45 度，任何把方向帶近 45 度的啟發式都算，不必非得用某個演算法算出的精確數值。同一篇論文的第 9.2 節也承認，斜率判斷「頂多只能得到變化率的粗略視覺估計」。真的需要準確的變化率，就直接把變化率畫成新的一條線，用共同刻度上的位置去讀。

## 作者怎麼寫，三份書評與讀後筆記看到什麼

三份獨立評論對這本書的長處說法一致：它把規則、實例與實驗放在同一本書裡，說理清楚、例子多（[Civil Statistician](https://civilstat.com/2016/01/the-elements-of-graphing-data-william-s-cleveland)、[Danny Yee](https://dannyreviews.com/h/Graphing_Data.html)、[日文讀後筆記](http://macroscope.world.coocan.jp/ja/reading/cleveland/index.html)）。實例修改的前後對照尤其有說服力。Danny Yee 說它不像更花俏的圖表書那樣搶眼，但嚴謹度讓它更有說服力。Civil Statistician 說它解釋了很多 R 基礎繪圖背後的做法。

批評也很集中：

- **一版的畫面很硬。** Civil Statistician 說一版的字是方正的全大寫、圖只有黑白，有些例子已經過時（冷戰、核子冬天），有些原則彼此不完全一致。每個新圖形都給一個名字，變成一座「圖形動物園」，偏愛圖形文法（Grammar of Graphics）的人會看不順眼。它也提醒，這本書是寫給科學家的，一般讀者會覺得太技術。
- **對象只有科學與工程。** Danny Yee 說書的目標是科學與技術用途的圖表呈現，強調準確傳達資訊、讓解碼容易有效，效果擺在戲劇性之前。今天統計軟體已經會預設做好很多低階的格式細則，但軟體不會告訴你該用哪一種圖。
- **改訂版換了重心。** 日文讀後筆記觀察，1994 年二版約一半內容改動，實例修改與認知科學的比例減少，改而強調折線斜率靠近 45 度；這是讀者對兩版的對照，並非官方說法，但和 1988 年論文的方向相符。

## 後來的研究修正了什麼

**感知排序：** 1984 年 JASA 論文的兩段比較與排序，2010 年被 Heer 與 Bostock 搬到線上重做。位置仍然比長度準，面積比角度差，但「角度比長度差」這一項沒有得到支持；後來的任務差異與個人差異也把排序縮小成「讀精確比例時的預設值」。細節和後續研究整理在〈[「位置比角度準」怎麼量出來的](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)〉，這裡只留結論。

**45 度斜率：** 這條規則被兩個方向修正。

- **單一寬高比照顧不了所有尺度。** [Heer 與 Agrawala（2006）](http://jheer.org/publications/2006-Banking-InfoVis.pdf)指出，banking to 45° 會讓高頻的震盪看得很清楚，卻可能把低頻的趨勢壓扁或藏起來。他們把頻譜分析加進來，針對不同頻率尺度各產生一張 bank 好的圖（multi-scale banking）。同一個寬高比，對一種變化尺度是好的，對另一種不一定。
- **45 度本身是原實驗的設計邊界。** [Talbot、Gerth 與 Hanrahan（2012，2013 年更正）](https://justintalbot.com/research/slope-ratio-comparisons.pdf)重做 Cleveland 等人的斜率比實驗。他們指出原實驗只測了中等程度的斜率比與中等的中線角度，而且要求受試者只比較兩條線的垂直高度。把範圍拉大、容許角度估計策略之後，受試者會同時用角度與高度兩種方式判斷，而且「斜率比的誤差一般來說並不是在 45 度最小」。

在角度近似下，誤差最小的位置甚至移到 30 度以下。Cleveland 等人的模型在原本取樣範圍外推時往上翹，才造出一個假的 45 度最低點。[Robert Kosara 的評述](https://eagereyes.org/blog/2013/banking-45-degrees)把這件事講得更直：45 度落在原實驗探索空間的邊界，Cleveland 等人假設低於 45 度會變差，卻沒有資料證明，Talbot 等人測了更淺的斜率，發現受試者表現更好。Talbot 等也證實，畫上一條可見的水平基準線能大幅降低角度判斷的誤差。

**點圖與對數軸：** 這輪查到的材料裡，沒有看到直接重測點圖或對數軸效果、並推翻 1984 年那篇 TAS 論證的新實驗。它們的依據比較像從視覺解碼的結構推出來的論證，加上前後對照的例子，不像 1988 年那篇是受控實驗。後來統計軟體已把很多這類低階設定做進預設值，書裡那些格式叮嚀也變得沒那麼急迫（[Danny Yee](https://dannyreviews.com/h/Graphing_Data.html)）。

## 哪些規則今天還站得住

| 規則 | Cleveland 的依據 | 今天怎麼用 |
|---|---|---|
| 有名字、沒有有意義基準值的資料用點圖 | 長條的大小也在編碼，沒有意義的基準會讓長度與面積誤導讀者（1984 TAS 論證） | 保留。分類比較、排名、佔比這類從 0 起會擠成一團的資料，先畫點圖 |
| 要斷軸就分兩張畫 | 局部斷軸太弱，讀者會跨斷口看出假趨勢，作者也會不小心連線（1984 TAS 論證） | 保留。真的有需要就並排兩個完整面板，不在斷口連線 |
| 對數軸的底數看資料跨幾倍 | 比例變成等距；跨多個 10 的次方用 10，兩三個用 2，正負 25% 內用 e（1984 TAS 論證） | 保留論證，但別把底數當硬規則；刻度在對數軸上等距、標原值比底數更重要 |
| 折線平均斜率調到 45 度 | 1988 年實驗顯示中線 45 度時斜率比判斷較準（受控實驗，但範圍窄） | 降成起點。Talbot 等 2012 發現一般情況最低不在 45 度、可能低於 30 度；Heer & Agrawala 2006 提醒它照顧不了所有頻率尺度 |
| 位置比長度、角度、面積準 | 1984 年 JASA 兩個實驗，只驗了位置對長度、位置對角度 | 只在讀精確比例時當預設值；任務換了、讀者換了都會變動（見前篇導讀） |
| 差值直接畫、不要叫讀者心算 | 兩條線最近的距離常不是垂直距離，乾脆把差值畫成線（1984 JASA 與書中例子；Civil Statistician 筆記也記了 Playfair 的例子） | 保留。兩條線的差距本身是重點時，多畫一張差值線 |

## 檢查清單與今晚就能做的動作

把上面的規則收成一份可以貼在螢幕旁的五題檢查表：

1. **這張圖的資料有名字嗎？基準值有意義嗎？** 有名字、沒有有意義的零點，就畫點圖；長條留給從 0 起、長度真的代表某種量的資料。
2. **有沒有斷軸？** 有就改成兩個並排面板，各自給完整外框與刻度，並確認沒有任何一條線跨過斷口。
3. **讀者要比較的是倍數，還是加減？** 是倍數或偏態資料，用對數軸；刻度線在對數軸上等距、標原數值；資料跨很多個 10 的次方用 log10，只跨兩三個用 log2，只在正負 25% 內變動用自然對數。
4. **讀者要讀的是兩條線的差距嗎？** 是就另外畫一張差值線，不要讓讀者眼睛量兩線距離。
5. **這張折線圖在講短期波動，還是長期趨勢？** 把寬高比調到使主要線段的平均斜率接近 45 度，再拉寬、拉窄各看一次；若重點是長期趨勢，別讓 45 度把低頻變化藏起來。要精確讀變化率，直接畫變化率。

另有兩個零碎但實用的提醒（來自 [Civil Statistician 的讀後筆記](https://civilstat.com/2016/01/the-elements-of-graphing-data-william-s-cleveland)）：圖上的誤差線要寫清楚是標準差、標準誤還是信賴區間；圖在複印或投影後還能不能讀，印前先縮到實際大小看一次。

**今晚就能做：** 挑一張你手上類別名稱很多、從 0 起卻沒有意義的長條圖，把它改成點圖。類別排成一欄、每個值一個點落在共同刻度上、用一條淡虛線把點連回標籤，再把橫軸從 0 改成資料實際範圍。做完把兩張圖並排，找一位同事，問他哪一張比較快看得出前三名和差距。

## 參考資料

- [Cleveland, W. S. (1984). Graphical Methods for Data Presentation: Full Scale Breaks, Dot Charts, and Multibased Logging. *The American Statistician*, 38(4), 270–280](https://emilyfuhrman.co/library/cleveland_1984_graphicalMethodsForDataPresentationFullScaleBreaksDotChartsAndMultibasedLogging.pdf)
- [Cleveland, W. S., & McGill, R. (1984). Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods. *Journal of the American Statistical Association*, 79(387), 531–554](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf)
- [Cleveland, W. S., McGill, M. E., & McGill, R. (1988). The Shape Parameter of a Two-Variable Graph. *Journal of the American Statistical Association*, 83(402), 289–300](https://emilyfuhrman.co/library/cleveland-mcgill-mcgill_1988_theShapeParameterOfATwoVariableGraph.pdf)
- [Heer, J., & Agrawala, M. (2006). Multi-Scale Banking to 45°. *IEEE Transactions on Visualization and Computer Graphics*, 12(5)](http://jheer.org/publications/2006-Banking-InfoVis.pdf)
- [Heer, J., & Bostock, M. (2010). Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design. CHI 2010](https://idl.cs.washington.edu/files/2010-MTurk-CHI.pdf)
- [Talbot, J., Gerth, J., & Hanrahan, P. (2012). An Empirical Model of Slope Ratio Comparisons. *IEEE Transactions on Visualization and Computer Graphics*, 18(12)（2013-02-01 更正版）](https://justintalbot.com/research/slope-ratio-comparisons.pdf)
- [Civil Statistician（Jerzy Wieczorek）讀後筆記：The Elements of Graphing Data, William S. Cleveland（2016-01）](https://civilstat.com/2016/01/the-elements-of-graphing-data-william-s-cleveland)
- [Danny Yee's Book Reviews: The Elements of Graphing Data（2011-12）](https://dannyreviews.com/h/Graphing_Data.html)
- [日本語読書ノート：グラフ書法 / The Elements of Graphing Data (Cleveland)](http://macroscope.world.coocan.jp/ja/reading/cleveland/index.html)
- [Institute of Mathematical Statistics: Obituary: William S. Cleveland 1943–2026（2026-05-16）](https://imstat.org/2026/05/16/obituary-william-s-cleveland-1943-2026)
- [Kosara, R. (2013-06-03). Aspect ratio and banking to 45 degrees. eagereyes](https://eagereyes.org/blog/2013/banking-45-degrees)
