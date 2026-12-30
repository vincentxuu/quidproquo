---
title: "什麼時候該用表格，不要畫圖：查值、排名、兩向比較"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, tables, design]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 12
tldr: "讀者要查某一格的精確數字、要看名次、要在列與欄兩個方向都能比較時，用表格；讀者要看走向、異常或整體形狀時，用圖；兩種需求都有就並列，圖放正文、完整數字放表。研究結果不一致：1997 年的實驗裡表格在五種讀圖任務都比較快，2025 年判斷單一折線的走向時則是圖較快、讀者較有把握，正確率沒有差。"
description: "表格勝過圖的情況：查值與精確數字、排名、兩向比較；Meyer 1997 與 Katsarava 2025 兩個相反結果各在什麼條件下成立；Gelman 2011〈Why Tables Are Really Much Better Than Graphs〉是反諷不能照字面引用；以及表、圖、並列的三題決策表和自我檢查。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-when-to-use-tables-en)

假設你要在文章裡放六個模型在四項評測上的分數。直覺是畫一張分組長條圖：六組、每組四根，配四種顏色和一個圖例。畫完之後，讀者想知道「我在用的那個模型，程式題幾分」。他得先在圖例找到程式題的顏色，再找到那一組裡那一根，最後沿著格線估出大概 70 幾分。同一份數字放成六列四欄的表，讀者掃一眼就看到 73.4。

這不是說表格比較好。如果你想讓讀者看出「新版模型每一項都比舊版高」，表格得讓讀者自己一格一格減，圖一眼就看出來。表和圖各自擅長不同的事，問題是做圖的人常把「有數字」直接當成「要畫圖」。

系列前面談過〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉：先寫下讀者看完要做什麼判斷，再決定形式。其中一個選項是乾脆不畫圖：哪些判斷交給表格比較好？研究怎麼說？還有一篇論文常被引錯。

## 三題決定：表、圖，或兩者並列

動手前，對著你的數字問這三題：

| 問題 | 答「是」的例子 | 建議 |
|---|---|---|
| 讀者要查某一格的精確數字嗎？ | 查自己縣市的電價、自己用的模型的分數、要拿數字去報價或填表 | 表格 |
| 讀者要看名次嗎？ | 大學排名、銷售前十名、評測榜單 | 表格（要比差距就畫背後的分數，不畫名次） |
| 讀者要在兩個方向都能比較嗎？ | 各區 × 各月、各模型 × 各評測，讀者有時比同一列、有時比同一欄 | 表格；某一方向特別重要時，圖只畫那個方向，完整數字另附表 |

三題都答「否」，而讀者要看的是走向、異常值、分布形狀或兩個變數的關係，就畫圖。有一題答「是」、同時又有一個需要一眼看出的形狀，就兩者並列。

這三題的依據不是同一種證據。查值與精確數字有實驗支持，也是各家規範的共識；排名與兩向比較的依據是編輯部規範，不是實驗。

## 查值與精確數字：表格的本業

資料視覺化顧問 [Stephen Few 的白皮書](https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf)先說表和圖「沒有誰比較好，只是不同」，接著畫出分工：

> Tables work best when the display will be used to look up individual values or the quantitative values must be precise. Graphs work best when the message you wish to communicate resides in the shape of the data (that is, in patterns, trends, and exceptions).

他的作圖六步驟裡，第二步就是「決定要用表、圖，還是兩者並用」，排在選圖型之前。

圖表工具 Datawrapper 的設計師 Lisa Charlotte Muth 在[〈What to consider when creating tables〉](https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables)補了兩個情境。第一，讀者要拿數字去做決定時，表格就是決策工具：找最低的利率、最便宜的方案，精確數字會影響選擇。第二，有些數字讀者本來就有強烈的直覺，例如年齡或飲料容量。6 歲和 18 歲，沒有人會讀成「三倍老」，把年齡畫成長條反而奇怪。

精確這件事，後面會談到的 1997 年實驗也講得很直接。表格上的 47.125，讀者就讀成 47.125；同一個數字畫在圖上，最好也只能讀成「大約 47」。

**動作**：在草稿旁寫下讀者最可能問的一個問題。問題裡有「多少」「幾分」「哪一個最便宜」，就先放表格。

## 排名：名次不是長度

Muth 提醒，名次是特殊的數字：

> Ranks are special numbers: 1 doesn't mean half as good as 2, but "somehow better". Visualizing ranks might support that false reading.

把名次畫成長條，第 1 名的長條是第 2 名的一半長，讀者會讀出「差一倍」這種原本不存在的資訊。所以手上只有名次時，用表格。名次背後若有分數（評測總分、營收），而讀者想知道「第一名領先多少」，那要畫的是分數，名次寫在標籤上就好。

**動作**：檢查你要畫的數字是不是 1、2、3 這種序號。是的話改成表格，或回頭找出名次背後的原始分數來畫。

## 兩向比較：圖得先替讀者選一個方向

同一份「各區 × 各月」的資料，畫成圖時你得先決定方向。要讓讀者比「同一個月的各區」，還是「同一區的各月」？分組長條圖、折線圖都只能讓其中一個方向好比。

Muth 的說法是：表格兩個方向都給得了。她也寫出代價：每一次比較都要讀者自己心算，趨勢和異常值容易被漏看。

1997 年的實驗也看到圖在多系列時的額外成本。系列從 2 個加到 4 個，折線圖變慢的幅度是表格的兩倍多。作者推測，原因之一是讀者得先去圖例確認哪一條是哪個系列。

**動作**：問自己「讀者最常比的是哪個方向」。答得出來，圖只畫那個方向，另一個方向交給附表。答不出來，或兩個方向一樣重要，就用表格。再把每欄最高和最低的數字加粗或上色，補上表格不擅長的「一眼看到極值」。

## 研究怎麼說：一篇表格全勝，一篇圖較快

表與圖哪個好，研究至少從 1920 年代就在比，結果一直不一致。最常被拿來對照的是下面兩篇。

### Meyer 1997：五種任務，表格都比較快

以色列學者 Joachim Meyer、David Shinar、David Leiser 在 [Human Factors 期刊發表的實驗](https://doi.org/10.1518/001872097778543921)裡，讓 60 名工業工程系大學生看表格、折線圖、長條圖。資料是三種花五天的銷量。題目有五種：讀某一點的值、同一種花前後兩天比、同一天兩種花比、讀走向、找最大值。結果五種任務都是表格最快，正確率也不輸圖。

作者擔心是圖畫得不夠好，於是重寫繪圖程式、照當時的設計建議改圖，另找一批人做第二個實驗，資料也改成大小不一的版本。結果幾乎一樣：圖平均要比表格多花 1 秒左右，正確率也是表格最高。

作者對原因的解釋是視覺搜尋：表格的每個數字都在固定位置，圖上的點卻要先查圖例、再找位置、再對刻度。他們沒有因此主張全面改用表格，論文裡所有結果反而都畫成了圖。作者自己解釋：這份研究只量速度和正確率；「為了溝通，圖可能比較好」，因為圖能讓設計者指出哪些模式值得注意。

這篇的條件要一起記住：1990 年代的單色螢幕、每張圖都有圖例、第一個實驗的資料只有 3 × 5 格。[Gelman 等人 2002 年的論文](http://www.stat.columbia.edu/~gelman/research/published/dodhia.pdf)轉述了 Meyer 等人 1999 年後續論文的看法：資料太小、題目沒有用到圖把資料組織起來的優勢，所以表格占了便宜。

### Katsarava & Gaschler 2025：判斷走向，圖較快、較有把握

德國哈根遠距大學（FernUniversität in Hagen）的 Katsarava 與 Gaschler 在 2025 年發表[一組線上實驗](https://link.springer.com/article/10.1007/s43545-025-01165-y)，題材是氣候資料。190 名學生每人看兩張折線圖、兩張表，每張只有一條八年的數列，內容是冰川、海溫、碳排放或海平面。任務是判斷數列在上升還是下降。

結果：正確率圖和表沒有顯著差別；圖比較快：實驗把受試者分成圖表有加標籤、沒加標籤兩組，有標籤那組看圖平均 18 秒、看表 23 秒；讀者對自己答案的把握也比較高。第二個實驗請 206 人預測數列在 2023 年的數值，看圖的人預測得比較極端，較接近把前八年的走勢拉成一條直線、延長到 2023 年的值；看表的人則較貼近已經出現的數字。

作者直說，這個結果和 Meyer 1997 等「表格較好或沒差別」的研究不相容。

### 兩篇合起來怎麼讀

兩篇的條件幾乎相反。Meyer 的圖有 2 到 4 個系列，每題都要查圖例，任務多半是讀出特定的點；Katsarava 的圖只有一條線，用不到圖例，任務是看整體走向或往外推。Meyer 也考了讀走向，表格一樣較快，但讀者得先從三條線裡找出題目問的那一條。放在一起，結論和 Few 的分工一致：讀者要找特定的點，表格占優；讀者要看一條線的形狀，圖占優。圖上的系列越多，圖越吃虧。

兩篇量的都是當下讀得快不快、對不對、有沒有把握，都沒有量讀者事後記得什麼、會不會因此改變決定。「讀得比較快」和「讀完會照做」是兩件事。

## Gelman 2011 是反諷，別引錯

談表格與圖，常有人引統計學者 Andrew Gelman 的〈[Why Tables Are Really Much Better Than Graphs](https://sites.stat.columbia.edu/gelman/research/published/tables4.pdf)〉，2011 年刊在 *Journal of Computational and Graphical Statistics*。標題很直白，光看標題很容易寫成「連統計學者都說表格比圖好」。

這篇是反諷。Gelman 在開頭交代，全文是用「一位假想的老派統計學者」的口吻寫的，原本是部落格上的愚人節文章；他自己的立場寫在同一段：

> if graphs really are so wonderful and underused in applied statistics (as I in fact believe), what is holding people back from integrating them much more into data analysis?

文中的建議多半是反話：表格至少要四位有效數字、照統計軟體的預設輸出、列名直接用程式裡的大寫變數名。真要畫圖，就用 Excel 的 3D 彩色長條，每根一種顏色。這些都在模仿反對畫圖的人，目的是引出討論。他真正的立場在九年前與 Pasarica、Dodhia 合寫的論文。他們翻遍一期《美國統計學會期刊》（JASA）裡的 60 張表，挑出七張改畫成圖，主張統計學者應該照自己教的做。

文中有一段半真半假，值得留下：經濟學期刊的表格格式統一，專業讀者不用每篇重新學一種圖，就能找到自己要的數字。這呼應前面「讀者已經熟悉的格式」。

**引用時**：要引 Gelman 談表格，引 2002 年那篇整理文獻後的分工：「表格最適合查特定資訊，圖較適合看趨勢、做比較與預測」。2011 年那篇只能寫成「Gelman 以反諷口吻列出反對畫圖的理由」，不能寫成他主張表格比較好。

## 並列：表和圖不必二選一

三題裡有一題答「是」、又有形狀要讓讀者一眼看到時，並列通常是最省事的解法。Few 的六步驟本來就把「兩者並用」列為選項。具體有三種做法：

1. **圖上直接標數字**。Gelman 等人 2002 建議，同時需要精確值和關係時，把數值當成標籤寫在圖上。適合點數少的圖，例如五根長條。
2. **圖放正文、完整數字放表**。圖只畫讀者最需要的那個方向，表格放在圖下方或折疊區。站上[教學文章的無障礙一文](/posts/learning/2026-10-14-accessibility-in-teaching-articles)也建議放數據圖時附一句趨勢和一張資料表，螢幕閱讀器使用者可以直接讀那張表。
3. **表格裡加一點圖**。Muth 建議在最重要的一欄加資料長條、用色階標出高低，或加[走勢小圖](/posts/design/2026-12-10-infographic-tufte-beautiful-evidence)（sparkline）。注意走勢小圖預設每一列各用自己的 y 軸，只能看各自的走向，列和列之間不能互比：一列從 100 漲到 110、另一列從 10 漲到 50，兩條小線可能看起來一樣陡。

表格本身怎麼排（數字對齊、字型、斑馬紋、手機版），見系列〈[表格排版：對齊、數字字型、斑馬紋的證據](/posts/design/2026-12-10-infographic-table-typesetting)〉。

## 回到開頭的模型分數

六個模型 × 四項評測，用三題走一遍：

- **查值**：讀者會找自己在用的那個模型。是 → 表格。
- **排名**：讀者想知道誰第一。榜單網站多半直接給名次；你手上有分數，就按總分排序表格，不另外畫名次。
- **兩向比較**：讀者有時比「同一項評測誰高」，有時比「同一個模型哪一項弱」。是 → 表格，每一欄最高分加粗。

結論是主體放表格。如果文章的重點是「新一代模型在程式題進步最多」，再加一張只畫程式題、新舊兩代對照的長條圖，放在說這句話的段落旁邊。

## 自我檢查

**情境一：** 你在寫一篇台灣各縣市 2025 年空氣品質的文章，手上有 22 個縣市 × 12 個月的 PM2.5 月平均。文章重點是「冬季中南部明顯偏高」。

<details>
<summary>參考答案</summary>

重點是形狀（冬季、中南部偏高），所以主圖要畫：可以用縣市 × 月份的熱度圖（縣市照地理由北到南排），或挑幾個代表縣市畫折線。讀者也會想查自己縣市的數字，而且 22 × 12 是兩向資料，所以完整表格放在圖下或折疊區。只給表格的話，264 個數字裡的「冬季中南部」要讀者自己拼出來。

</details>

**情境二：** 公司內部週報要列出本季業績前十名的業務，主管只看名次和名字。

<details>
<summary>參考答案</summary>

這是排名，而且讀者只看名次 → 表格。不要把 1 到 10 名畫成長條，那會讓人讀出「第 1 名是第 2 名的一半」。如果主管其實在意「第一名領先多少」，就改畫業績金額的長條，名次寫在標籤上。

</details>

**情境三：** 同事傳來一篇論文截圖，標題是〈Why Tables Are Really Much Better Than Graphs〉，說「你看，統計學者也說表格比較好，報告別畫圖了」。

<details>
<summary>參考答案</summary>

這篇是 Gelman 用假想老派統計學者口吻寫的反諷，原本是愚人節文章；他在開頭就說自己相信圖被低估了。要引 Gelman，引 2002 年那篇的分工：查特定數字用表，看趨勢與比較用圖。真正要決定報告用表還是圖，回到三題：讀者要查值、看名次、兩向比較嗎？

</details>

站上[教學文章什麼時候該畫圖](/posts/learning/2026-10-13-diagrams-in-teaching-articles)一文也有一張「什麼內容配什麼表示法」的對照，其中「幾個方案在相同面向上的比較」就是建議用表格，可以和這篇一起讀。

## 參考資料

- Few, S. (2005). [Effectively Communicating Numbers: Selecting the Best Means and Manner of Display](https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf). Perceptual Edge white paper.
- Muth, L. C. (2019). [What to consider when creating tables](https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables). Datawrapper Blog.
- Meyer, J., Shinar, D., & Leiser, D. (1997). [Multiple Factors that Determine Performance with Tables and Graphs](https://doi.org/10.1518/001872097778543921). *Human Factors*, 39(2), 268–286.（全文另見 [The Free Library 轉載](https://www.thefreelibrary.com/Multiple+factors+that+determine+performance+with+tables+and+graphs.-a019793879)）
- Katsarava, M., & Gaschler, R. (2025). [Trend evaluation in short time series of climate change data – numerous advantages of line graphs over numbers](https://link.springer.com/article/10.1007/s43545-025-01165-y). *SN Social Sciences*, 5(9).
- Gelman, A., Pasarica, C., & Dodhia, R. (2002). [Let's Practice What We Preach: Turning Tables into Graphs](http://www.stat.columbia.edu/~gelman/research/published/dodhia.pdf). *The American Statistician*, 56(2), 121–130.
- Gelman, A. (2011). [Why Tables Are Really Much Better Than Graphs](https://sites.stat.columbia.edu/gelman/research/published/tables4.pdf). *Journal of Computational and Graphical Statistics*, 20(1), 3–7.（預印本）
