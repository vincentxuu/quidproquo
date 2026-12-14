---
title: "圓餅、3D 與面積圖示錯在哪：部分占整體、排序、變形與高度"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, user-research]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 15
tldr: "只問「這塊占全部多少」時，圓餅、甜甜圈和長條一樣準；要讀者排出順序或比兩塊接近的值，才改用長條。圓餅不要爆開、不要壓扁成 3D；用面積或放大的人形圖示表示數量時，旁邊一定寫數字，因為約一半讀者會拿高度去比。"
description: "圓餅圖到底能不能用：讀者讀圓餅靠什麼、部分占整體與排序兩種任務的實驗結果、爆開與 3D 圓餅的代價、面積與人形圖示為什麼被讀錯，附同一份資料的圓餅／甜甜圈／長條對照、三題檢查與四張圖的自我檢查。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-pie-3d-area-en)

「不要用圓餅圖」大概是資料視覺化最有名的一條規則。很多設計規範這樣寫，簡報課這樣教，看到別人的圓餅還會有人留言糾正。可是打開手機，電池電量、儲存空間、運動圓環都是圓形的部分占整體圖，大多數人一眼就讀得懂。

這兩件事都對，因為它們回答的是不同的問題。研究圓餅的實驗大致得到一個結論：**讀者要做的判斷決定圓餅能不能用。** 問「這塊占全部多少」，圓餅不輸長條；問「哪塊比較大、照大小排」，長條比較好。真正讓圓餅出錯的，常是爆開、壓扁、做成 3D 這些加工。

這篇給你三題檢查，用來決定手上的圓餅要不要換，也順便處理兩個常一起出現的問題：3D 圖表，以及用面積或人形圖示表示數量。

## 圓餅被嫌的理由：據說讀者在比角度

反對圓餅的理由，多半追溯到 [Cleveland 與 McGill 1984 年的圖形知覺研究](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf)。他們把讀圖拆成幾種基本判斷，排出「共同軸上的位置（例如幾根長條的頂端對著同一條刻度）最準，長度、角度次之，面積更差」的順序。圓餅被歸在角度與面積，長條被歸在位置與長度，於是「長條比圓餅準」就成了規則。這份排序怎麼量出來、後來的重做改了什麼，見系列的論文導讀〈[「位置比角度準」怎麼量出來的](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)〉。

問題是，讀者看圓餅時不一定在比角度。[Skau 與 Kosara 2016](https://kosara.net/papers/2016/Skau-EuroVis-2016.pdf) 把圓餅拆開：只留弧長、只留角度、只留面積，各做成一種圖讓線上受試者讀數值。結果角度是三種線索裡最不重要的一個，作者的結論是「Angle is clearly not a significant bearer of information in pie charts」。圓心被挖空的甜甜圈圖，讀起來跟圓餅一樣準。

所以「圓餅靠角度、角度不準、所以圓餅不準」這條推論，第一步就站不穩。讀者實際上混用弧長、面積，可能還加上「整個圓是 100%」的常識。

## 只問「占全部多少」時，三種圖一樣準

圓餅最主要的用途是部分占整體：這一塊占全部的幾成。在這個任務上，圓餅的表現一直不差。

[Hill 2025〈Are pie charts evil?〉](https://journals.sagepub.com/doi/full/10.1177/14738716241259432)找了 42 名商業分析碩士生，用眼動儀記錄他們讀長條、圓餅、甜甜圈。估計「這塊占全部多少」時，三種圖一樣準，平均偏差都在 1 個百分點左右。作者的看法是，一兩個百分點的誤差在多數商業決策裡無關緊要。

數值本身也會影響準確度。[Bailey 與 Gleicher 2025](https://arxiv.org/pdf/2508.01881) 比較圓餅和百分比堆疊長條，兩種圖型之間沒有顯著差異。真正影響準確度的，是那一塊接不接近四分之一、一半這類一眼認得的大小。剛好四分之一、剛好一半的那一塊，讀者估得又快又準。

Hill 也記下一個值得留意的現象：少數比較沒把握的受試者，讀圓餅和甜甜圈要花很久，反覆來回看題目和圖，最慢一題花了 80 秒。他們最後答得一樣準，但會卡住。讀者裡有很多不常看圖的人時，這是圓餅的實際成本。

## 要排序、比兩塊接近的值時，換長條

[Saket、Endert 與 Demiralp 2019](https://arxiv.org/pdf/1709.08546) 讓受試者用五種圖做十種任務，結果是看任務。在讀單一數值、找最大最小、排序、篩選等七種任務上，圓餅跟長條和表格一樣準、一樣快。看相關、找異常、看分布這三種任務，圓餅比較差。

排序要看差距多大。Hill 2025 發現，問「A 和 B 哪塊比較大」而兩塊只差不到 3 個百分點時，讀者用長條答得明顯比圓餅和甜甜圈精確。作者寫得很直接：讀者必須精確排出順序時，長條是比較好的選擇。

Hill 的結論可以直接拿來用：長條比較「有彈性」，部分占整體和排序都能做。如果你不確定讀者會從圖上拿走什麼，長條是比較保險的預設。如果你知道讀者只需要「這塊占多少」，圓餅或甜甜圈一樣可以，而且切蛋糕的直覺還能幫忙。

塊數也是同一件事。Hill 認為長條、圓餅、甜甜圈都只適合大約五類以內的簡單資料；《經濟學人》的[圖表規範](https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf)寫的是超過四類就該改成堆疊長條。至於常聽到的「圓餅不超過三塊」，目前沒有實驗測過這個門檻。塊數多了之後，讀者自然會想比較其中幾塊，又回到排序的問題。

## 爆開、壓扁與 3D：加工才是主要的錯

讓圓餅出錯最多的，是設計師為了好看做的加工。[Kosara 與 Skau 2016](https://kosara.net/papers/2016/Kosara-EuroVis-2016.pdf) 測了資訊圖表上常見的四種變形：把一塊拉出來（爆開）、把一塊的半徑放大、壓成橢圓、裁成方形。四種的誤差都比標準圓餅高，壓成橢圓的最高。

這四種變形都沒有改動圓心角，誤差卻都上升，這也再次說明讀者不只靠角度在讀圓餅。爆開的結果連作者都沒料到：只是拉出一塊，誤差就變大，他們推測空隙讓人難以估計整個圓。作者因此建議：拿掉這些變形，只用普通的圓餅與甜甜圈。

3D 圓餅在畫面上就是一個壓扁的圓，再加上遮蔽。Saket 等人在論文裡轉述了 Siegrist 1996 的實驗：3D 長條跟平面長條的準確度沒有顯著差異，只是比較慢。3D 圓餅則顯著比較不準，可能因為有些扇區被前面的扇區擋住。

3D 長條的代價其實比傳說的小。[Zacks 等人 1998](https://www.tc.columbia.edu/faculty/bt2158/faculty-profile/files/argraphs_Effectsofdepthcuesandgraphicalcontext.pdf) 發現加上透視深度確實降低準確度，但讓讀者稍等片刻再作答，差距就縮小了。影響大得多的是旁邊的長條：被判斷的那根跟鄰近長條的高低關係，造成的偏差約大十倍。作者的結論是，對 3D 的警告可能說過頭了，鄰近元素造成的扭曲更該擔心。近年 [Wiederich 與 VanderPlas 2024](https://jds-online.org/journal/JDS/article/1367/file/pdf) 測可旋轉的 3D 長條與 3D 列印長條，也沒有發現顯著較差，但他們沒有測報告常見的固定視角 3D 圖。

整理起來：3D 圓餅不要用，遮蔽是實際的問題；3D 長條不至於讓人讀錯很多，但它沒有帶來任何資訊，平面版本一樣好讀。

## 面積與人形圖示：讀者常拿高度去比

用圓圈大小、方塊大小或放大的人形圖示表示數量，是資訊圖表很常見的做法。這類圖出錯，常常是因為讀者根本沒在看面積。

[Hill 與 Imokhai 2025](https://journals.sagepub.com/doi/full/10.1177/14738716251315912) 給受試者看兩個大小不同的圖形，問「A 是 100，B 是多少」，再從答案推回他們用的是高度還是面積。圓圈、方塊、三角形、人形圖示，都有大約一半的答案是照高度估的；兩個圖形大小越接近，讀者越傾向比高度。人形圖示最明顯，用高度的人比用面積的人多。作者的結論是，用方塊、三角形、人形圖示表示數量時，要在圖上註明數量是看圖示的高度還是面積。

這跟 [Heer 與 Bostock 2010](https://vis.stanford.edu/files/2010-MTurk-CHI.pdf) 的發現一致：比較矩形面積時，正方形最難判斷，作者推測讀者是拿邊長來代替面積。

人形圖示本身沒有問題，問題在用「大小」表示數量。[Burns 等人 2021](https://groups.cs.umass.edu/hci-vis/wp-content/uploads/sites/33/2021/06/DesigningWithPictos_TVCG21.pdf) 比較用重複圖示計數的版本和用幾何面積的版本，讀者讀出數字、看出結論的準確度整體沒有差異。重複而不是放大，正是 Isotype 圖示系統一開始的原則（見〈[象形圖為什麼是一排小人](/posts/design/2026-12-10-infographic-neurath-isotype)〉）。想用人形圖示，就讓一個人代表固定的數量，用個數表示多寡。

地圖上的行政區面積也是同一類問題：面積大的區不代表人多。

## 同一份資料，三種畫法

假設你要報告部落格上個月的流量來源：搜尋 47%、社群 24%、直接造訪 13%、外部連結 11%、電子報 5%。同一份資料畫成三種圖，讀者能輕鬆回答的問題不一樣：

| 讀者想知道 | 圓餅 | 甜甜圈 | 橫條長條（由大到小排） |
|---|---|---|---|
| 搜尋占全部多少？ | 好讀：接近半個圓，一眼看出快一半 | 好讀：還能把「47% 來自搜尋」寫在中間的洞裡 | 可以讀，但要看刻度或數字標籤才知道是「快一半」 |
| 社群大概是搜尋的一半嗎？ | 可以：差距大，看得出來 | 可以 | 好讀：兩根並排，長短一比就知道 |
| 直接造訪和外部連結誰多？ | 難：只差 2 個百分點，兩塊看起來一樣 | 難：同圓餅 | 好讀：排好序，上面那根就是比較多的 |
| 五個來源的大小順序 | 要繞一圈比較 | 同圓餅 | 好讀：已經排好 |
| 拿來跟上個月比 | 兩個圓餅並排很難比 | 同圓餅 | 可以：改成分組長條或斜率圖（左右兩欄各放一個月的數值，同一類用一條線連起來）更好 |

如果這張圖的重點是「我們有快一半的流量靠搜尋」，甜甜圈中間寫上 47% 最有效。如果你接著要討論「直接造訪和外部連結哪個該加碼」，換成排好序的長條，並在每根旁邊寫數值。兩張圖可以都放，各自回答一個問題。

三種畫法都適用的細節：塊數控制在五塊以內，小的合併成「其他」並放在最後；每一塊直接標類別名稱和百分比，不要讓讀者去對圖例。甜甜圈的環也不要細到只剩一條線：Skau 與 Kosara 的實驗裡，環細到只剩外框線的版本誤差最高。

## 三題檢查：手上的圓餅要不要換

拿到一張圓餅（或你正要畫一張），依序問三題：

1. **這是部分占整體嗎？** 各塊加起來是不是一個有意義的整體？五年的營收、五個國家的人口，加總不是讀者關心的東西，這類資料不要用圓餅。*動作：把各塊數字加總，加起來不是 100%，或加總本身沒有意義，就換長條或折線。*
2. **讀者要排序，或要比兩塊接近的值嗎？** 圖的重點是「哪個最多」「A 有沒有比 B 多」，而且有兩塊差不到幾個百分點，就換成排好序的長條。*動作：寫下讀者看完要說的那一句話；那句話裡有「比較多、最多、排名」，就用長條。*
3. **有沒有爆開、變形或 3D？** 有的話，改回平面的普通圓餅或甜甜圈。*動作：在圖表工具裡關掉 3D 和「分離扇區」的選項；想強調某一塊，改用顏色，其他塊改成灰色。*

三題都通過的圓餅，留著就好。用面積或人形圖示表示數量時，再加一條：旁邊寫上數字，或改成重複圖示計數。

## 證據強度

綠點代表「有讀者實驗量過」（三種圓點的完整說明見[系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)）。這篇的規則都有實驗，但條件各不同：

| 規則 | 證據 |
|---|---|
| 讀圓餅不主要靠角度；甜甜圈和圓餅一樣準 | :green-circle: 有實驗（Skau 與 Kosara 2016，線上受試者） |
| 部分占整體時圓餅、甜甜圈、長條一樣準 | :green-circle: 有實驗，而且多篇方向一致（Hill 2025、Bailey 與 Gleicher 2025、Saket 等人 2019）；Hill 的樣本小且都是同一個碩士班 |
| 排序或比較接近的值時長條較好 | :green-circle: 有實驗（Hill 2025，作者說與更早的排序研究一致） |
| 爆開、壓扁、方形圓餅會增加誤差 | :green-circle: 有實驗（Kosara 與 Skau 2016），作者說他們用的變形幅度不大，實際效果可能更強 |
| 3D 圓餅較不準 | :green-circle: 有實驗，但本文是經 Saket 等人轉述 Siegrist 1996 |
| 3D 長條代價不大 | :green-circle: 有實驗（Zacks 等人 1998）；近年新研究沒測固定視角 |
| 面積與人形圖示有一半讀者看高度 | :green-circle: 有實驗（Hill 與 Imokhai 2025），目前只有這一篇 |
| 圓餅超過四類改堆疊長條 | :yellow-circle: 編輯部共識（《經濟學人》圖表規範） |
| 圓餅不超過三塊 | 沒有實驗測過這個門檻 |

## 自我檢查：四張圖該不該換

先自己判斷，再看下面的答案。

- **A**：一張簡報用五個圓餅並排，分別表示 2021 到 2025 年的年營收。
- **B**：一份滿意度調查做成甜甜圈，「滿意」62%、「普通」25%、「不滿意」13%，中間寫著「62% 滿意」。
- **C**：一張市占率圖是 3D 圓餅，六個品牌，最大的那塊被拉出來強調，第二名和第三名只差 2 個百分點。
- **D**：一張懶人包比較兩國的病床數，用一個小人和一個放大三倍高度的大人表示。

答案：

- **A 換。** 第一題就沒過：每年營收各自是一個總數，不是同一個整體的一部分。讀者要看的是逐年變化，用長條或折線。
- **B 留著。** 三題都通過：加起來是 100%，讀者要知道的是「多少人滿意」，62% 寫在中間，也沒有變形。
- **C 換。** 第二題和第三題都沒過：讀者會想比第二名和第三名，兩塊只差 2 個百分點；還有 3D 和爆開。改成排好序的長條，想強調的那根用顏色標出來。
- **D 換。** 高度放大三倍，面積就放大九倍，讀者有的看高度、有的看面積，讀出來的倍數差很多。改成重複圖示計數（一個人代表固定床數），或直接寫兩個數字。

延伸閱讀：動手前先決定這張圖的目標，見系列的〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉。教學文章裡的圖怎麼選，見〈[教學文章什麼時候該畫圖](/posts/learning/2026-10-13-diagrams-in-teaching-articles)〉。

## 參考資料

- [Cleveland & McGill (1984). Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods. JASA 79(387)](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf)
- [Skau & Kosara (2016). Arcs, Angles, or Areas: Individual Data Encodings in Pie and Donut Charts. EuroVis](https://kosara.net/papers/2016/Skau-EuroVis-2016.pdf)
- [Kosara & Skau (2016). Judgment Error in Pie Chart Variations. EuroVis Short Papers](https://kosara.net/papers/2016/Kosara-EuroVis-2016.pdf)
- [Hill (2025). Are pie charts evil? An assessment of the value of pie and donut charts compared to bar charts. Information Visualization 24(1)](https://journals.sagepub.com/doi/full/10.1177/14738716241259432)
- [Bailey & Gleicher (2025). Anchoring and Alignment: Data Factors in Part-to-Whole Visualization. IEEE VIS Short Papers](https://arxiv.org/pdf/2508.01881)
- [Saket, Endert & Demiralp (2019). Task-Based Effectiveness of Basic Visualizations. IEEE TVCG](https://arxiv.org/pdf/1709.08546)
- [The Economist (2017). Chart style guide v1.2](https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf)
- [Zacks, Levy, Tversky & Schiano (1998). Reading Bar Graphs: Effects of Extraneous Depth Cues and Graphical Context. J. Exp. Psych.: Applied 4(2)](https://www.tc.columbia.edu/faculty/bt2158/faculty-profile/files/argraphs_Effectsofdepthcuesandgraphicalcontext.pdf)
- [Wiederich & VanderPlas (2024). Evaluating Perceptual Judgements on 3D Printed Bar Charts. Journal of Data Science 22(2)](https://jds-online.org/journal/JDS/article/1367/file/pdf)
- [Hill & Imokhai (2025). There's more than one way to get information from infographic glyphs. Information Visualization](https://journals.sagepub.com/doi/full/10.1177/14738716251315912)
- [Heer & Bostock (2010). Crowdsourcing Graphical Perception. CHI](https://vis.stanford.edu/files/2010-MTurk-CHI.pdf)
- [Burns, Xiong, Franconeri, Cairo & Mahyar (2021). Designing with Pictographs. IEEE TVCG](https://groups.cs.umass.edu/hci-vis/wp-content/uploads/sites/33/2021/06/DesigningWithPictos_TVCG21.pdf)
