---
title: "裝飾不是原罪：插畫放旁邊、長條不改形、圖示當資料單位"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, design]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 59
tldr: "插畫放在長條旁邊、跟要講的那句話有關，讀者理解不輸素圖，也更喜歡；把長條頂端改成圓頂、三角或拿人形放大當長條，讀者比大小就變不準；長條後面墊一張不表示資料的背景圖，即使主題相同，讀者也會記錯數字、讀得慢。每個裝飾先問兩題：它有沒有改到代表數字的形狀？它有沒有幫忙講這張圖的結論？"
description: "加插畫、圖示會不會害讀者看錯：Tufte 的 chartjunk 主張、Bateman 2010 插畫圖表實驗與 Syeda 2023 的四次重做、Skau 2015 圓頂與三角長條的讀值誤差、Haroz 2015 象形圖當資料單位與當背景的差別，整理成兩題判準，附同一份資料的素長條、插畫放旁邊、圓頂長條三張對照圖與四題自我檢查。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-icons-pictographs-en)

做資訊圖表的人常被兩種聲音夾在中間。一邊說「刪掉所有不承載資料的東西」，插畫、圖示、背景圖都是雜訊；另一邊是報紙、懶人包、社群貼文，畫面上一定有人物、物件和小圖示，讀者看起來也沒有讀不懂。

實驗的答案在兩者之間，而且分得很清楚：**問題不在有沒有裝飾，在裝飾放在哪裡。** 放在長條旁邊、幫忙講結論的插畫，讀者理解不輸素圖，也更喜歡。改掉長條形狀的裝飾，例如圓頂或三角，讀者比較兩根長條時就變不準。墊在長條後面、不表示資料的背景圖，即使主題相同，也會讓讀者記錯數字、讀得比較慢。

讀完你可以拿手上每個裝飾問兩題：它有沒有改到代表數字的形狀？它有沒有幫忙講這張圖的結論？兩題的答案決定留著、搬位置，還是刪掉。

如果還沒決定這張圖要被點開、被記住還是被看懂，先讀〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉；裝飾在三個目標上的表現不一樣。用面積或放大的人形圖示表示數量的問題，在〈[圓餅、3D 與面積圖示錯在哪](/posts/design/2026-12-10-infographic-pie-3d-area)〉。

## Tufte 反對的是什麼

「chartjunk」這個詞來自 Edward Tufte 1983 年的 [The Visual Display of Quantitative Information](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/)。依 [Stephen Few 2011 年的整理](https://perceptualedge.com/articles/visual_business_intelligence/the_chartjunk_debate.pdf)所引的原書段落，Tufte 說的 chartjunk 多半是「過密的格線和刻度、重複畫同一份簡單資料、繪圖軟體留下的殘渣」，藝術裝飾只占一小部分。刪掉不承載資料的筆墨這一半，系列在〈[讓重點跳出來](/posts/design/2026-12-10-infographic-focus-over-declutter)〉已經談過：只刪不聚焦，讀者記得的重點跟雜亂版差不多。

Tufte 對插畫最硬的一句，是 [Bateman 等人 2010 年的論文](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf)引用的原書第 59 頁：

> it's wrong to distort the data measures—the ink locating values of numbers—in order to make an editorial comment or fit a decorative scheme

這句話反對的是「為了裝飾而扭曲代表數值的那些筆墨」。後面的實驗大致證實了這一半；沒證實的，是把所有裝飾都當成有害的那一半。

## 插畫放旁邊：理解不輸，記憶看做法

最常被引用的實驗，是 Bateman 等人拿插畫家 Nigel Holmes 的插畫圖表和灰階素圖做的對照。一句話的結論：讀者描述主題、數值和趨勢大致一樣準，比較說得出作者想傳達的訊息，也更喜歡插畫版；最出名的「兩三週後記得比較多」，別的團隊四次重做只在一次裡大致重現。實驗怎麼做、Stephen Few 的批評與四次重做的結果，見論文導讀〈[裝飾圖表比較好記嗎](/posts/design/2026-12-10-infographic-bateman-useful-junk)〉。

拿來用的結論是：插畫放在資料旁邊、跟訊息相關時，讀者描述主題、數值和趨勢一樣準，只是實驗沒有要求讀出精確數字，看圖也不限時間。讀者也會更喜歡，比較抓得到你想講的那句話。「加插畫讓人記得更久」可以當可能的好處，不要當成保證。

## 改到長條形狀，讀者就比不準

裝飾一碰到資料本身，結果就換了。[Skau、Harrison 與 Kosara 2015](https://kosara.net/papers/2015/Skau-EuroVis-2015.pdf) 從資訊圖表網站上挑出六種常見的長條變形，每次只改一個地方。頂端改成圓頂、改成三角形、三角形互相重疊、長條同時變高變寬（數值變兩倍，面積變四倍）、長條往零線下方延伸、頂端加一個比較寬的帽子。他們請約 100 位線上受試者做兩種題目：讀出一根長條的數值，以及估一根是另一根的幾成。

比較兩根長條時，除了往零線下延伸的版本，每一種變形的誤差都比標準長條高。只把頂端改成圓頂，誤差就明顯上升。面積平方放大的版本誤差最大，這正是用放大人形或放大物件表示數量的做法。

讀單根長條的數值時，差距小一些，只有面積平方放大的版本明顯較差。作者的解釋是，讀者靠長條頂端那條水平線，往左對到刻度；圓頂和三角形把這條線拿掉了。加寬帽子的長條讀單一數值跟標準長條一樣準，比較兩根時卻比較差。往零線下延伸的長條沒有變差，前提是延伸的那段用不同顏色，讀者看得出哪裡是零。

這些變形都很小，也都是用一般的圖表或設計工具就做得出來的。作者的建議很直接：不要用三角形長條，尤其是重疊或面積會放大的版本；不要讓圖形同時往兩個方向放大。實驗用的是整個圓頂，常見的小圓角沒有測，但它拿掉頂端水平線的方式是一樣的，圓角越大越接近實驗裡的圓頂。

## 圖示當資料單位可以，當背景會分心

象形圖是另一種裝飾：一排小人、一疊硬幣、一列汽車。[Haroz、Kosara 與 Franconeri 2015](https://kosara.net/papers/2015/Haroz-CHI-2015.pdf) 把它拆成幾個版本。圖示一個一個疊起來代表數量、單一圖示拉長代表數量、把類別名稱換成圖示，以及在普通長條圖後面放一張同主題的背景圖。受試者看圖一下子，再憑記憶寫出每類的數值。

他們的結論分成兩半。

**圖示是資料的一部分時，沒有壞處，有時還有好處。** 用圖示疊出數量，跟用方塊疊出數量一樣準。疊成一個一個的版本，比一整根長條更好記，但只在數量只有幾個、大約四五個以內一眼數得出來時有效。讀者同時要記住兩張圖時，圖示版比幾何方塊版記得準一點。在一堆文字和圖表縮圖裡，象形圖最先被點開來看。

**圖示不表示任何數值時，會分心。** 長條圖後面加一張背景圖，讀者記數值的誤差比其他版本大了將近一半，回答「哪個比較多」也比較慢。這張背景圖跟資料屬於同一類主題，只是不表示任何數值，仍然造成干擾。把軸上的類別名稱換成圖示，誤差也比用文字高。作者的建議是：圖示只用來表示資料；類別名稱用文字。

這跟 [Isotype](https://en.wikipedia.org/wiki/Isotype_(picture_language)) 的第一條規則一致。Otto Neurath 1925 年起在維也納發展這套圖像統計，規則是一個圖示代表固定的數量，數量多就多排幾個同樣大小的圖示（他的規則書導讀見〈[象形圖為什麼是一排小人](/posts/design/2026-12-10-infographic-neurath-isotype)〉）。單一圖示不放大，因為放大之後讀者不知道該比高度還是面積。系列裡的〈[把機率畫成可以數的東西](/posts/design/2026-12-10-infographic-countable-probability)〉用的圖示陣列，也是同一個原則：一格代表一個人。

## 兩題判準

把三個實驗放在一起，可以整理成兩題。這是從上面三篇研究歸納出來的檢查方式，不是某一篇論文的結論。

**第一題：這個裝飾有沒有改到代表數字的那個形狀？** 長條的高度、頂端那條線、圖示的個數，是讀者拿來讀數字的東西。圓頂、三角、放大的人形、3D 透視都改到了它。改到了，就改回來，不管多好看。

**第二題：它有沒有幫忙講這張圖要講的那一句話？** Holmes 的插畫跟結論綁在一起，讀者因此更抓得到訊息；Haroz 實驗裡的背景圖只是同主題，跟要讀的數字無關，就變成干擾。「主題相關」不夠，要「結論相關」。

| 裝飾 | 改到形狀？ | 幫忙講結論？ | 怎麼處理 |
|---|---|---|---|
| 長條改圓頂、三角、加 3D | 改到 | 不相關 | 改回直角長條 |
| 用放大的人形或物件表示數量 | 改到 | 可能相關 | 改成重複圖示，一個代表固定數量；或旁邊寫數字 |
| 一排小人，一個代表 10 萬人 | 沒改到（個數就是資料） | 通常相關 | 留著；數量大時寫上總數 |
| 標題旁的情境插畫，畫的就是結論 | 沒改到 | 相關 | 留著，放在資料旁邊，不壓在長條上 |
| 同主題的背景照片、浮水印 | 沒改到，但跟資料疊在一起 | 不相關 | 刪掉，或移出資料區 |
| 軸上的類別名稱換成圖示 | 沒改到 | 不相關 | 用文字；想放圖示就放在文字旁邊 |

前面說過，Bateman 的實驗沒有要求讀出精確數字，看圖也不限時間。所以讀者需要讀準數字、或圖要在很短時間內被讀完時（例如儀表板、簡報上一閃而過的圖），我會連相關的插畫也先拿掉，等確認數值讀得對再考慮加回來。

## 例子：同一份資料，三種畫法

假設你要在週報裡報告上個月各部門用掉多少影印紙：業務 12 箱、行政 8 箱、研發 5 箱，想講的那句話是「業務部用掉的紙是研發部的兩倍多」。

**素長條。** 直角長條、刻度、標題寫結論。讀者看業務那根頂端對到 12，研發對到 5，兩倍多一眼就看得出來。

![素長條：三根灰色直角長條，業務 12、行政 8、研發 5，標題寫業務部用掉的影印紙是研發部的兩倍多](/images/posts/2026-12-10-infographic-icons-pictographs/plain.svg)

**插畫放旁邊。** 長條完全不動，右邊多一疊快要倒的影印紙。插畫沒碰到任何一根長條，第一題過。第二題要誠實看：它畫的是「紙用很多」，強調的是結論裡「用掉很多紙」這一半；「兩倍多」這個倍數，還是靠長條和標題講。所以它算跟結論相關，但只幫忙講了一半。

![插畫放旁邊：同樣三根直角長條，右側空白處畫一疊影印紙和兩張飛起來的紙，插畫沒有碰到長條](/images/posts/2026-12-10-infographic-icons-pictographs/illustration.svg)

**圓頂長條。** 每根長條的總高度沒變，只是頂端改成半圓。看起來比較柔和，但頂端少了那條水平線，讀者要比「12 是 5 的幾倍」時，得自己猜該從圓頂的哪裡對刻度。這正是 Skau 等人實驗裡誤差明顯上升的那一種。

![圓頂長條：同樣三根長條，頂端改成半圓，總高度與素長條相同](/images/posts/2026-12-10-infographic-icons-pictographs/rounded.svg)

三張圖的差別：

| | 素長條 | 插畫放旁邊 | 圓頂長條 |
|---|---|---|---|
| 讀者比大小準不準 | 準 | 準，長條沒變 | 比較不準，頂端沒有水平線 |
| 第一眼的吸引力 | 普通 | 較高 | 跟素長條差不多 |
| 有沒有幫忙講結論 | 靠標題 | 標題講倍數，插畫強調用量大 | 靠標題 |
| 該怎麼處理 | 可以直接用 | 可以直接用 | 改回直角；不能改就在每根上寫數字 |

插畫版要多花畫圖的時間，換來的是讀者比較想看、比較抓得到你要講的那句話。圓頂版不花什麼工夫，換來的卻是讀者比不準，這個交換不划算。

## 今晚就能做的事

拿一張你最近做的圖（簡報、懶人包、週報都可以），照這個順序看：

1. **圈出所有不是長條、線、點、文字的東西。** 插畫、圖示、背景、陰影、圓角，全部圈起來。
2. **每個圈問第一題。** 它有沒有改到代表數字的形狀？圓頂、三角、3D、放大的圖示，改回直角長條或重複圖示。在圖表工具裡找「圓角」「3D」「形狀」這類設定，關掉。
3. **剩下的問第二題。** 在圖旁邊寫下這張圖要講的那一句話，再看每個裝飾有沒有在講那句話。只是「同主題」的，刪掉或移出資料區。
4. **類別名稱用文字。** 想保留圖示，就放在文字旁邊，不要取代文字。圖示讀者看不看得懂、怎麼測，見〈[圖示看得懂嗎](/posts/design/2026-12-10-infographic-icon-comprehension)〉。
5. **找一個沒看過的人讀十秒。** 請他說出最大那根是最小那根的幾倍，以及這張圖在講什麼。數字講錯，回到第 2 步；結論講錯，回到第 3 步。

## 證據強度

綠點代表有讀者實驗量過，橘點代表作者主張（三種標示的說明見[系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)）。

| 規則 | 證據 |
|---|---|
| 圓頂、三角、面積放大的長條讓比較變不準 | :green-circle: 有實驗（Skau 等人 2015，約 100 位線上受試者，每張圖三根長條） |
| 跟資料無關的背景圖讓讀者記錯、讀得慢 | :green-circle: 有實驗（Haroz 等人 2015，任務短而抽象，作者自己提醒） |
| 圖示當資料單位不傷準確度 | :green-circle: 有實驗（Haroz 等人 2015，每張圖三根長條、數值多在 15 以內） |
| 跟訊息相關的插畫不傷理解、讀者更喜歡 | :green-circle: 有實驗，原研究 20 人，四次重做在喜好與「抓到訊息」上大致一致 |
| 插畫讓人記得更久 | :green-circle: 有實驗，但重做結果隨做法而變，當可能的好處 |
| 刪掉所有不承載資料的筆墨 | :orange-circle: 作者主張（Tufte）；只刪不聚焦的效果見〈讓重點跳出來〉 |

## 自我檢查：四個裝飾留或刪

先自己判斷，再展開答案。

**一、** 一張比較三家手搖飲料店年營收的長條圖，每根長條做成一杯珍奶的形狀，杯子越高營收越多，杯寬也跟著等比例變寬。

<details>
<summary>參考答案</summary>

改。杯子同時變高變寬，面積是照數值平方放大的，這是 Skau 等人實驗裡誤差最大的一種。改成直角長條，想保留珍奶就放一杯在標題旁；或改成重複圖示，一杯代表固定營收。

</details>

**二、** 一張全台人口年齡結構圖，每個小人代表 50 萬人，各年齡層排成一列。

<details>
<summary>參考答案</summary>

留。小人的個數就是資料，沒有改到形狀。數量多時每列尾端寫上總數，因為超過四五個之後，讀者已經數不過來，只能估那一列有多長。

</details>

**三、** 一張講「颱風假各縣市停班停課次數」的長條圖，背景放一張半透明的衛星雲圖。

<details>
<summary>參考答案</summary>

刪，或移出資料區。雲圖跟主題相關，但跟要比較的次數無關，而且疊在長條後面。Haroz 等人的背景圖也是同主題，仍然讓讀者記錯、讀得慢。想保留氣氛，把雲圖縮小放在標題旁。

</details>

**四、** 一張「近五年外送平台訂單量翻倍」的折線圖，線本身沒動，右上角畫一個騎機車、後座疊滿餐盒的外送員。

<details>
<summary>參考答案</summary>

留。插畫不碰資料，畫的就是「訂單越來越多」這句話，兩題都過。確認它不壓到折線最後一段，讀者才看得到終點的數值。

</details>

延伸閱讀：教學文章裡的圖要不要畫、畫什麼，見〈[教學文章什麼時候該畫圖](/posts/learning/2026-10-13-diagrams-in-teaching-articles)〉。

## 參考資料

- [Tufte, E. (1983). The Visual Display of Quantitative Information. Graphics Press](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/)
- [Few, S. (2011). The Chartjunk Debate: A Close Examination of Recent Findings. Visual Business Intelligence Newsletter](https://perceptualedge.com/articles/visual_business_intelligence/the_chartjunk_debate.pdf)
- [Bateman, S., et al. (2010). Useful Junk? The Effects of Visual Embellishment on Comprehension and Memorability of Charts. CHI](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf)
- [Syeda, U. H., et al. (2023). More Useful Junk? Replicating the Effects of Visual Embellishment on Description and Recall of Charts. OSF preprint](https://osf.io/dferj)
- [Skau, D., Harrison, L., & Kosara, R. (2015). An Evaluation of the Impact of Visual Embellishments in Bar Charts. EuroVis](https://kosara.net/papers/2015/Skau-EuroVis-2015.pdf)
- [Haroz, S., Kosara, R., & Franconeri, S. (2015). ISOTYPE Visualization: Working Memory, Performance, and Engagement with Pictographs. CHI](https://kosara.net/papers/2015/Haroz-CHI-2015.pdf)
- [Isotype (picture language). Wikipedia](https://en.wikipedia.org/wiki/Isotype_(picture_language))
