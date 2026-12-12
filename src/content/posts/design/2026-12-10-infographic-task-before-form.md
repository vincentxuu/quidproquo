---
title: "先寫讀者要做的判斷，再選形式：讀值、比大小、看趨勢、找異常各用什麼圖或表"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, tables, benchmark]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 4
tldr: "選圖前先寫一句「讀者看完要回答什麼」：讀精確值或查自己那一列用表格，挑最好用排序長條並標數字，問差多少就直接畫差值，看趨勢用折線，找異常用點圖，只有一個數字就寫成一句話。位置比角度準的排序只在讀精確比例時成立，換了判斷，最好的形式也跟著換。"
description: "同一份資料該畫成什麼、什麼時候不用畫：讀值、比大小、差多少、看趨勢、找異常、看整體六種判斷各配哪種形式，任務與個人差異的實驗證據，表格、一句話與大數字的使用時機，並以一組模型 benchmark 分數示範三種設計與一張「判斷、形式、不選什麼」對照表。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-task-before-form-en)

假設你手上有五個模型在同一個 benchmark 的分數，要放進一篇技術文章。最常見的做法是打開試算表、選一種圖、按下產生。問題是，讀者點進來可能想問三件不同的事。哪個最好？我現在用的那個差多少？這半年誰進步最快？三個問題，適合的形式不一樣，有一個甚至不需要畫圖。

這篇的做法只有一步：動手前先寫下讀者要做的判斷，再依判斷選形式。系列第 1 篇〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉談的是先決定目標；目標是「被看懂」時，就用這一步選出讓讀者讀對的形式。

## 讀者會做的判斷，常見六種

研究視覺化效果的實驗，通常不問「這張圖好不好」，而是給受試者一個任務，量答得多準、多快。把這些任務換成讀者的問題，日常做圖最常遇到這六種：

| 判斷 | 讀者心裡的問題 | 例子 |
|---|---|---|
| 讀值 | 某一個是多少？ | 模型 C 九月的分數幾分？ |
| 比大小 | 哪個最大、怎麼排？ | 哪個模型分數最高？ |
| 差多少 | 兩者差距有多大？ | 換成 A 比現在用的 D 多幾分？ |
| 看趨勢 | 隨時間往哪個方向走？ | 這半年誰進步最快？ |
| 找異常 | 哪一個不對勁？ | 哪個分數跳得不合理？ |
| 看整體 | 一群資料平均或分布如何？ | 開源模型整體比閉源低多少？ |

寫判斷時用讀者的口吻寫成一句問題，而不是寫「呈現分數」。「呈現」不是判斷，它無法幫你在長條、折線、表格之間做選擇。

## 「位置比角度準」只對一種判斷成立

選圖規則裡最有名的一條，是視覺編碼的準確度排序：位置（點或長條頂端對著同一條刻度比高低）最準，長度（例如堆疊長條中間那段，起點不齊，只能比長短）與角度其次，面積更差，顏色排在最後。它來自 [Cleveland 與 McGill 1984 年的實驗](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf)，受試者判斷「小的是大的幾 %」；[Heer 與 Bostock 2010 年](https://vis.stanford.edu/files/2010-MTurk-CHI.pdf)用線上受試者重做，大致的排序還在。兩篇的實驗細節，以及下面幾篇後續研究的樣本與做法，見系列的論文導讀〈[「位置比角度準」怎麼量出來的](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)〉。

要記住的是條件：這個排序量的是「讀精確比例」這一種判斷。換了判斷，結果就會變。

- **五種圖、十種任務，沒有一種全勝。** [Saket、Endert 與 Demiralp 2019](https://arxiv.org/pdf/1709.08546) 比較表格、長條、折線、散佈圖、圓餅在十種任務上的表現。讀出單一數值時，表格、長條、圓餅比折線和散佈圖快；找最大最小值時，長條最快；找異常點時，散佈圖準、快，受試者也偏好它。作者的建議之一是：讀者要讀出某一點的精確值時，避免用折線。
- **比單點與看平均，結論相反。** [Kim 與 Heer 2018](https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf) 發現，用顏色區分類別的散佈圖，比較個別資料點時表現好；類別一多、要比較各類平均時就表現差。用點的大小表示數值，在比單點時輸給位置，在看整體時卻跟位置差不多好。
- **綜述的結論。** [Quadri 與 Rosen 2022](https://arxiv.org/abs/2107.07477) 整理 1980 年以來依任務分類的感知研究，寫得很直接：沒有一種視覺化適合所有情況。

所以排序可以當成預設值：讀者要讀準某個數字時，用位置或長度。讀者要的是趨勢、平均或找出怪的那一個時，要回去看那個判斷的證據。

## 同一張圖，不同人讀出來的準確度也不同

就算判斷固定，讀者之間的差異也很大。[Davis 等人 2024](https://mucollective.northwestern.edu/files/2022-perception-individual-differences.pdf) 重做 Cleveland 與 McGill 的比較任務、替每個人分別估計，發現有些人的準確度排序和經典排序明顯不同。作者的結論是，個人之間的差異可能大過圖型之間的平均差異。

這不代表排序沒用，而是它只能告訴你「平均而言」。你的讀者是誰、他們習慣看什麼圖，實驗替你回答不了。Saket 的實驗也觀察到偏好和表現不一致。有些任務，受試者偏好表格和長條，但它們不是那個任務最有效的形式；有人直接說「我常看長條，我知道怎麼讀」。

能做的事很簡單：圖做完，找三個沒看過的人，問他們你寫下的那一句判斷問題，看答案對不對。這比照著任何排序表選圖都可靠。

## 不畫圖也是選項：表格、一句話、大數字

判斷寫出來後，常會發現答案不是任何一種圖。

**讀者要查值、要精確數字時，用表格。** Stephen Few 在[〈Effectively Communicating Numbers〉](https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf)把分工講得很清楚：要查個別數值或數字必須精確時用表格，訊息在資料的形狀（模式、趨勢、例外）裡時用圖。Datawrapper 的[表格設計指南](https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables)再補幾種情況：讀者要找跟自己有關的那一列、讀者要拿數字做決定、呈現排名，以及讀者要兩個方向都能比。最後這種像是既要看每個模型跨月份的變化，也要看每個月份裡模型之間的高低。排名的理由是，第 1 名不代表比第 2 名好一倍，畫成長短不同的長條反而會讓人這樣讀。

**表格也有輸的時候。** 讀者要判斷趨勢時，[Katsarava 與 Gaschler 2025](https://link.springer.com/article/10.1007/s43545-025-01165-y) 的實驗發現圖和表的正確率沒有顯著差別，但看圖的人答得較快，也比較有信心。趨勢是圖的地盤。

**只有一兩個數字時，寫成一句話。** 「延遲從 800 毫秒降到 200 毫秒」不需要兩根長條。要做成醒目的大數字也可以，但一定附上比較對象：只寫「200 ms」，讀者無從判斷好不好。設計師 Giorgia Lupi 在[〈Data Humanism〉](https://www.printmag.com/article/data-humanism-future-of-data-visualization/)批評過「幾個圖示加幾個大數字就能簡化複雜」的想法（這篇宣言怎麼讀，見〈[資料視覺化宣言怎麼讀](/posts/design/2026-12-10-infographic-dataviz-manifestos)〉）。大數字適合答案本來就只有一個數字的情況，不適合拿來代替比較。

**同一份資料，讀者不同，判斷也不同。** 日本中央部會常用的一頁式簡報（俗稱霞が関ポンチ絵）幾次被顧問、設計師重畫得「更好懂」，網路上反而吵起來。反對的一方指出，行政文件的首要目標是不留誤解空間，刪掉的字對某些讀者有利害關係（[Togetter 2021](https://togetter.com/li/1766292)、[はてな 2023](https://b.hatena.ne.jp/entry/s/togetter.com/li/2249060)）。這是輿論，不是研究，但它說明了同一件事：要逐條查條件的官員，和要知道大意的民眾，做的是不同的判斷。先寫下是誰在讀、要判斷什麼，才知道哪些字能刪。

## 例子：同一組模型分數，三個問題，三種形式

下面是一組示範用的虛構資料：五個模型在同一個 benchmark 上，三次評測的分數。

| 模型 | 2026-03 | 2026-06 | 2026-09 |
|---|---|---|---|
| A | 61.2 | 66.0 | 71.4 |
| B | 68.5 | 69.1 | 69.8 |
| C | 55.0 | 63.2 | 70.9 |
| D | 70.2 | 70.5 | 70.6 |
| E | 48.7 | 52.3 | 58.1 |

### 問題一：「九月哪個模型最好？」

判斷是比大小。形式選**橫向長條，由高到低排序，每根標上數值**：

| 設計決定 | 做法 | 理由 |
|---|---|---|
| 排序 | 由高到低：A、C、D、B、E | 讀者要找第一名，排好就不用自己找 |
| 數值軸 | 從 0 開始 | A、C、D 差不到 1 分，長條幾乎一樣長，這正是事實 |
| 標註 | 每根尾端寫分數 | 差距小，讀者會想看精確數字 |
| 標題 | 「A、C、D 九月分數差不到 1 分」 | 答案不是「A 最好」，而是前三名難分高下 |

不選的形式有兩種。一是**截斷數值軸**：從 69 分開始畫，不到一分的差距會被放大成好幾倍長。二是**只列名次**：名次藏起了「其實差不多」這件事。

### 問題二：「換成 A，比我們現在用的 D 多幾分？」

判斷是差多少。讀者要的數字是差值，就**直接把差值畫出來**，不要讓讀者在兩根長條之間心算：

| 模型 | 與 D 的差距（九月） |
|---|---|
| A | +0.8 |
| C | +0.3 |
| B | −0.8 |
| E | −12.5 |

畫成以 D 為 0 的長條：0 線在中間，正值往右、負值往左，每根標上差值。如果讀者只關心 A 和 D 兩個，連圖都不必畫，一句「A 比 D 高 0.8 分」就回答完了。

不選的形式：**五根原始分數的長條**（差值要讀者自己減）、**圓餅**（這不是部分占整體的資料）。

### 問題三：「這半年誰進步最快？」

判斷是看趨勢。形式選**折線**：橫軸是三次評測，每個模型一條線，線尾直接寫模型名稱，不用另外放圖例。要強調的一兩條線（例如進步最多的 C）用強調色，其餘用灰色。

[Zacks 與 Tversky 1999](https://bpb-us-e2.wpmucdn.com/sites.wustl.edu/dist/e/952/files/2017/09/zacksmemcog99-12d5ktx.pdf) 的實驗發現，同樣兩個數字，畫成折線，讀者會描述成趨勢（「隨著 X 增加，Y 下降」）；畫成長條，讀者會描述成比較（「A 比 B 大」）。要讀者看見變化，就用會被讀成變化的形式。

不選的形式：**每個月一組的分組長條**（讀者會逐組比大小，不會看出走勢）、**上面那張原始表格**（趨勢要讀者自己在腦中連起來）。

三個問題用的是同一份資料。差別只在動手前寫下的那一句判斷。

## 對照表：判斷 → 形式 → 不選什麼

| 讀者要做的判斷 | 選這個形式 | 不選什麼 | 為什麼 |
|---|---|---|---|
| 讀值：某一個是多少 | 表格，或在圖上直接標數字 | 沒標數字的折線 | 從折線讀單點精確值最吃虧（Saket 2019） |
| 查自己那一列 | 可排序、可搜尋的表格 | 任何圖 | 讀者只看自己那一列（Datawrapper 2019） |
| 比大小：誰最大、怎麼排 | 排序長條，軸從 0，標數值 | 截斷數值軸、只列名次 | 截斷放大差距；名次藏起差距大小 |
| 差多少 | 直接畫差值（以基準為 0），或一句話 | 讓讀者自己相減的並排長條 | 讀者要的數字就是差值 |
| 看趨勢 | 折線，線尾標名稱 | 分組長條、原始表格 | 長條被讀成個別比較（Zacks & Tversky 1999）；表格較慢（Katsarava 2025） |
| 找異常 | 點圖（每個項目一個點，排在同一條軸上）或散佈圖 | 長表格 | 散佈圖找異常又準又快（Saket 2019）；長表格要逐列掃 |
| 看整體：各類平均或分布 | 先算好平均再畫，或每類一小張圖（刻度一致才能直接比） | 類別很多、只靠顏色區分的散佈圖 | 類別一多，讀者看不出各類平均（Kim & Heer 2018） |
| 只有一兩個數字 | 一句話，或附比較對象的大數字 | 為一個數字畫圖 | 圖沒有多給讀者任何判斷 |

這張表是預設值，不是定律。讀者族群特殊、資料量很大（Saket 的實驗只有 5 到 34 個資料點），或判斷不在表上時，就用前面那招：找三個人，問那一句判斷問題。

## 今晚就能做的事

1. 打開你最近做的一張圖，在旁邊寫一句「讀者看完要能回答：＿＿？」。寫不出來，或寫出兩三個問題，這張圖多半想同時做太多事，拆成兩張或改成表格。
2. 把那一句對照上面的表，看你用的形式在不在「選這個」那一欄。在「不選什麼」那一欄的，先換掉。
3. 把那一句問題拿去問三個沒看過圖的人，只給他們看 10 秒。答錯的人多，先改形式，再改配色和字。

## 自我檢查

下面五個判斷句，各配一種形式，再想一下不選什麼。

1. 「新模型在 20 種語言上的分數，我想知道日文是幾分。」
2. 「過去 12 個月，這個 API 每百萬 token 的價格怎麼變。」
3. 「我們的模型和對手在三個 benchmark 上各差多少。」
4. 「30 個 benchmark 的分數裡，有沒有哪一個高得不合理。」
5. 「這次更新最重要的消息：首字延遲降到 200 毫秒。」

<details>
<summary>參考答案</summary>

1. **讀值、查自己那一列** → 可排序或可搜尋的表格。不選 20 根長條的圖：讀者只想找一列，圖要他從頭掃到尾。
2. **看趨勢** → 折線，橫軸是月份，價格變動的時間點直接標註。不選每月一根的長條，也不選表格。
3. **差多少** → 每個 benchmark 一列，畫出「我們減對手」的差值，0 線在中間，標上數字。只有三個數字的話，表格加一欄差值，或直接寫成一句話也可以。不選兩家各三根長條的分組圖。
4. **找異常** → 點圖或散佈圖（例如橫軸是同類模型的平均分數，縱軸是這個模型的分數），偏離的那一點標名字。不選 30 列的表格。
5. **只有一個數字** → 一句話或大數字，附上比較對象（「從 800 毫秒降到 200 毫秒」）。不選為一個數字畫的長條。

</details>

還沒讀系列總覽的話，可以先看[系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)。教學情境裡要不要畫圖，可以搭配站上的〈[教學文章什麼時候該畫圖](/posts/learning/2026-10-13-diagrams-in-teaching-articles)〉。

## 參考資料

- Cleveland, W. S., & McGill, R. (1984). [Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf). *Journal of the American Statistical Association*, 79(387).
- Heer, J., & Bostock, M. (2010). [Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design](https://vis.stanford.edu/files/2010-MTurk-CHI.pdf). CHI.
- Saket, B., Endert, A., & Demiralp, Ç. (2019). [Task-Based Effectiveness of Basic Visualizations](https://arxiv.org/pdf/1709.08546). *IEEE TVCG*.
- Kim, Y., & Heer, J. (2018). [Assessing Effects of Task and Data Distribution on the Effectiveness of Visual Encodings](https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf). *Computer Graphics Forum* (EuroVis).
- Quadri, G. J., & Rosen, P. (2022). [A Survey of Perception-Based Visualization Studies by Task](https://arxiv.org/abs/2107.07477). *IEEE TVCG*.
- Davis, R., Pu, X., Ding, Y., Hall, B. D., Bonilla, K., Feng, M., Kay, M., & Harrison, L. (2024). [The Risks of Ranking: Revisiting Graphical Perception to Model Individual Differences in Visualization Performance](https://mucollective.northwestern.edu/files/2022-perception-individual-differences.pdf). *IEEE TVCG*, 30(3).
- Few, S. (2005). [Effectively Communicating Numbers: Selecting the Best Means and Manner of Display](https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf). Perceptual Edge.
- Muth, L. C. (2019). [What to consider when creating tables](https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables). Datawrapper Blog.
- Katsarava, M., & Gaschler, R. (2025). [Trend evaluation in short time series of climate change data: numerous advantages of line graphs over numbers](https://link.springer.com/article/10.1007/s43545-025-01165-y). *SN Social Sciences*.
- Zacks, J., & Tversky, B. (1999). [Bars and lines: A study of graphic communication](https://bpb-us-e2.wpmucdn.com/sites.wustl.edu/dist/e/952/files/2017/09/zacksmemcog99-12d5ktx.pdf). *Memory & Cognition*, 27(6).
- Lupi, G. (2017). [Data Humanism: The Revolutionary Future of Data Visualization](https://www.printmag.com/article/data-humanism-future-of-data-visualization/). PRINT.
- Togetter (2021). [「見やすくなった」「なにもわからん」政府が出すポンチ絵を「わかりやすく」手直しした資料へ賛否両論](https://togetter.com/li/1766292)。（日文）
- はてなブックマーク (2023). [霞ヶ関パワポをデザイナーが作り直してみた→ポンチ絵には単語一つ一つに利権が絡んでいてプレゼン資料とは目的が異なるという話](https://b.hatena.ne.jp/entry/s/togetter.com/li/2249060)。（日文）
