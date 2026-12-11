---
title: "「研究顯示」能信幾分：Kosara 與 Haroz 談視覺化研究為什麼很少被重做"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, paper-reading, user-research]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 3
tldr: "視覺化領域沒有爆發重做危機，主要是因為很少有人重做，不代表結論穩固。看到一條「研究顯示」的設計規則，先問三題：有人重做過嗎、樣本是誰、量的是理解還是喜好；答不出來，就把它當成待測的假說，找三到五位讀者用理解題自己測。"
description: "Kosara 與 Haroz 2018 年的 BELIV 立場論文導讀：視覺化研究的六種效度威脅、三種重做方式、預註冊與註冊報告，2018 年後的重做與預註冊現況（VIS 2024 開放實務報告、reVISit 2、2026 年 86 個重做研究的盤點），以及判斷設計規則能信幾分的三個問題。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en)

2014 年有一篇研究被媒體廣泛報導：在藥品廣告裡加一張簡單的長條圖，讀者就更相信藥有效，作者的解釋是圖表讓人聯想到「科學」。對做資訊圖表的人，這是個誘人的結論。三年後，兩位視覺化研究者在兩個線上受試平台上[重做了四次](https://aviz.fr/blinded)，總共 623 位受試者，結果沒有重現：有圖的版本沒有比較有說服力，有時反而較低。他們量到的是另一件事：圖讓讀者稍微更能判斷藥效，但效果很小。

這種事在視覺化領域很少發生，因為很少有人去重做。2018 年，Robert Kosara（當時在 Tableau Research）和 Steve Haroz（當時在巴黎索邦大學）發表了一篇六頁的立場論文〈[Skipping the Replication Crisis in Visualization](https://kosara.net/papers/2018/Kosara-BELIV-2018.pdf)〉。發表場合是 IEEE VIS 的方法論工作坊 BELIV。論文整理視覺化研究的結論會在哪些地方出錯、要怎麼補救。

讀完之後，你看到「研究顯示，加插圖讓圖表更好記」這類句子，會知道該問哪三個問題，也知道答不出來時該怎麼辦。

## 論文的主張：沒有危機，是因為沒人重做

心理學在 2010 年代經歷了「重做危機」（replication crisis）：很多研究被重做之後，沒有出現原研究宣稱的結果。Kosara 與 Haroz 問的是：視覺化研究會不會也一樣？他們的回答寫在引言：

> There is no replication crisis in visualization, but that does not necessarily prove that our results are strong – we just rarely question them.

意思是：視覺化領域沒有危機，不代表結論很穩，只是很少有人去質疑。他們接著說，沒有危機更可能的原因是「很少有人嘗試重做，發表出來的更少」。

他們給的背景是：視覺化研究大多從資訊工程和設計長出來，重視「能不能用、好不好看」，比較不重視「能不能被推翻」。心理學已經在推的補救措施（實驗前先登記計畫、公開資料與材料、跨實驗室的大型合作），視覺化可以不必等到危機爆發就先學起來。

這是一篇立場論文，沒有新的實驗資料。它的材料是既有的重做案例，加上兩位作者當審查者的經驗：他們各自都曾經「得很用力爭取」，才讓少數投稿的重做研究被接受。

## 六種讓結論出錯的原因

論文的主體是六種效度威脅，每一種都附上怎麼察覺、怎麼補救。白話整理如下：

| 威脅 | 白話 | 論文舉的例子或線索 | 補救 |
|---|---|---|---|
| 統計僥倖 | 效果其實不存在，運氣好剛好達到顯著 | 慣用的 5% 門檻，等於每 20 個研究就可能有一個報告了不存在的效果 | 重做；沒做出效果的研究也要發表 |
| 可疑的研究做法 | 看到資料之後才決定加人、排除受試者、換統計方法，一路調到統計檢定過關（p 值低於 0.05）為止 | 剛好過門檻的 p 值；幾乎每篇論文都發現「作者自己的新設計比較好」 | 預註冊：實驗前把流程和分析方法登記在無法事後修改的地方 |
| 分析錯誤 | 統計方法用錯 | 同一個人重複作答的資料，被當成彼此獨立的觀測值，顯著程度被灌大 | 公開資料和分析程式，讓別人能重算 |
| 實驗設計缺陷 | 實驗沒有測到想問的問題 | 「折線圖兩條線的平均斜率接近 45 度時，讀者最容易比較它們的斜率」這條規則，後來發現是原實驗只測了一部分角度範圍的產物 | 換一種實驗測同一個效果 |
| 過度推論 | 把有限條件下的結果講成通則 | 拿兩套完整產品比較的使用者研究，結論套到其他設計上 | 對照方法的複雜度和結論的範圍 |
| 解讀錯誤 | 資料沒錯，但解釋錯了 | Cleveland 與 McGill 假設讀者看圓餅是在比角度；後來的實驗發現面積和弧長也可能是線索，角度反而最不可能 | 評論文章；讀者自己的懷疑 |

「過度推論」一條值得多停一下，因為它最常發生在設計建議上。論文分出兩種研究。第一種是使用者研究：把兩個完整的設計拿來比，結果可以直接拿來用，但兩個設計同時差了很多地方，不知道是哪個差異造成效果。第二種是控制實驗：一次只改一個變數，能解釋原因、能推到別的情境，但實驗材料常常簡化到跟真實的圖差很遠。作者的話是：使用者研究「實用，但很少能推廣」。看到一個設計建議時，先看它是哪一種研究，再看它的結論有沒有超出那種研究能說的範圍。

## 重做有三種，各抓不同的錯

論文把重做分成三種，所需的材料不同，抓到的問題也不同：

- **重新分析**：拿原研究的資料，用別的統計方法重算。需要原始資料和分析程式。抓得到分析錯誤，也能測試別的解釋。
- **直接重做**：用同一套實驗程式，換一批受試者再跑一次。需要原始實驗程式。抓得到統計僥倖，換一批人也順便檢查結果是不是只適用於原本那群人。作者提醒，沒有任何重做是完全相同的，時間、受試者都不同。
- **概念重做**：設計一個新實驗，測同一個效果。只需要原論文把方法寫清楚。抓得到實驗設計缺陷：兩種不同的實驗都看到同一個效果，那個效果才比較可能是真的。

論文裡最完整的例子，是散布圖相關性的一連串研究。重點在 2016 年那一列：同一份資料換一種分析方法，結論就從「一條排名」變成「幾個群組」。這條線到 2025 年還在延續：

| 年份 | 研究 | 做了什麼 |
|---|---|---|
| 2010 | Rensink 與 Baldridge | 發現人判斷散布圖相關性的精準度，可以用心理物理學的韋伯定律描述（能分辨的最小差異，跟基準大小成比例） |
| 2014 | [Harrison 等人](https://doi.org/10.1109/tvcg.2014.2346979) | 重做並擴充到多種圖型，用韋伯定律替圖型排名 |
| 2016 | [Kay 與 Heer](https://www.mjskay.com/papers/infovis2015-ranking-correlation.pdf) | 拿同一份資料重新分析，發現韋伯定律不是最好的解釋，各種圖只能分成幾個等級，同一等級裡分不出先後 |
| 2025 | [reVISit 2](https://arxiv.org/abs/2508.03876) | 用新的實驗平台再重做一次並事先登記，散布圖和平行座標的結果與 2014 年一致 |

這也說明為什麼論文一直強調公開資料：Kay 與 Heer 能重新分析，是因為 Harrison 等人的資料拿得到。

## 作者提的補救：先登記，再讓重做能發表

論文後半談怎麼讓重做變得可行，重點有三個。

**預註冊與註冊報告。** 預註冊是在收資料前，把假設、流程、分析方法存到有時間戳記、事後改不了的地方，例如 [Open Science Framework](https://osf.io)（OSF）。註冊報告（registered report）更進一步：期刊先審研究方法，方法通過就保證刊登，不管結果是否顯著。這樣「做了但沒效果」的研究就不會被收進抽屜。

**讓重做研究有地方發表。** 視覺化領域重視新穎，純重做很難被接受。作者建議的最簡單做法，是把重做當成新研究的第一步：先重做一個已知效果，確認實驗工具可靠，再往外延伸。[Heer 與 Bostock 2010](https://vis.stanford.edu/files/2010-MTurk-CHI.pdf) 就是這樣做的。他們用 Amazon Mechanical Turk 的線上受試者，重做 Cleveland 與 McGill 的經典實驗。目的是確認線上實驗能得到跟實驗室相近的結果，確認之後再加上新的面積判斷實驗。

**公開實驗材料。** 方法段落常常漏掉只存在程式碼裡的參數。作者主張實驗程式、材料和資料都應該公開，重做的人不必去求原作者。

作者也承認自己的克制：六種威脅他們都知道實際案例，但刻意沒點名最近的論文。所以這篇讀起來像一份檢查清單，沒有點名哪篇論文出了問題。

## 2018 年之後：重做變多了，但還是少數

八年後回頭看，論文提的幾件事都有進展，只是幅度有限。

**大會開始明講重做研究有價值。** IEEE VIS 2024 的論文主席在[官方部落格](https://ieeevis.org/year/2024/blog/vis-2024-OPC-blog-replication)直接引用這篇論文，並給審查者審重做研究的明確指示。同一篇文章引用的一份人機互動領域盤點，只有 3% 的論文是在重新檢驗舊結果。

**預註冊仍然少見。** VIS 2024 的[開放實務報告](https://ieeevis.org/year/2024/blog/vis-2024-openpractices-report)請作者自報，124 篇長論文裡只有 8 篇預註冊了研究。報告自己也說，這是社群「明顯還有進步空間」的地方。預註冊常被誤解成綁手綁腳。一篇 2024 年的 BELIV 論文（[Besançon 等人](https://doi.org/10.31219/osf.io/n7ej3)）整理了 VIS 的一場座談，結論是「它是計畫，不是牢籠」。研究者可以偏離原計畫，只要在論文裡交代偏離了什麼。

**重做的人變多，工具也跟上。** Bateman 等人 2010 年的〈[Useful Junk?](https://doi.org/10.1145/1753326.1753716)〉發現加插畫的圖表比較好記。Northeastern 大學的團隊[重做了四次](https://osf.io/dferj)，結果只部分成立。這個團隊後來把重做研究放進研究所課程，兩門課[做出了五個重做研究](https://doi.org/10.31219/osf.io/h2qfn)。前面提到的 reVISit 2 是一套做線上使用者研究的開源工具，論文用它重做了三個既有研究，全部事先在 OSF 登記。

**重做的結果，不到一半完全一致。** 2026 年一篇論文（[Liang、Marriott 與 Purchase](https://arxiv.org/abs/2609.18181)）盤點視覺化領域的 86 個重做研究：結果與原研究一致的不到一半，其餘多半只部分一致。多數被重做的原始研究也只被重做過一次。另一個描述性的差異：由別的團隊做的重做，結果不一致的比例明顯高於有原作者參與的重做。作者提醒這不能解讀成因果，題目和設計也不同；對讀者來說，「有人重做過」之後還值得再問一句：是誰做的。

所以這篇論文的診斷今天大致仍然成立。視覺化的經典結論裡，被認真重做過的仍是少數；在那份盤點裡，被重做最多次的是 Cleveland 與 McGill 1984 年的圖形感知實驗。

## 這篇論文今天還值得讀的地方

論文不長，術語也不多，價值在於它把「這個研究可不可信」拆成可以逐項檢查的問題。多數設計書引用研究時只寫「研究顯示」，讀者沒辦法判斷份量。這篇給了一套語言：這是統計僥倖的風險、這是過度推論、這是解讀可能錯了。

它的威脅清單偏重統計與實驗設計，因為作者寫給的是做研究的人。對做圖的人，有兩件事更常出問題，論文只順帶提到：受試者是誰，以及實驗量的是什麼。論文在談直接重做時說，換一批受試者能檢查效果是不是只適用於特定族群；在談過度推論時說，結論不能超出實驗條件。這個系列把這兩點拉出來，跟「有沒有人重做」並列成三個問題。

## 三個問題，套在系列會遇到的研究上

這個系列的[總覽](/posts/design/2026-12-10-infographic-design-series-intro)把證據分成三種標示，其中「有實驗」那一種，都會再用這三題檢查：

| 問題 | 為什麼要問 | 系列裡會遇到的例子 | 答案不理想時 |
|---|---|---|---|
| 有人重做過嗎？是誰做的？ | 只有一個研究，可能是統計僥倖或做法造成的 | Bateman 2010「加插畫的圖表更好記」，別的團隊四次重做只部分成立；其中一次改成受試者自己用線上表單作答，描述與回憶的差異都不顯著 | 寫成「一個研究發現」，不寫成規則 |
| 樣本是誰？ | 線上受試者在螢幕前專心看幾秒，跟滑手機順便看到的讀者不同 | 記憶度研究的受試者是線上平台的付費受試者，每張圖只看 1 秒；疫苗試驗的對象是真實病人 | 自己找三到五位目標讀者測 |
| 量的是理解還是喜好？ | 喜歡、記得、看懂，研究分開量，結果常常相反 | 台灣一項基因改造議題的實驗，動態資訊圖的閱讀經驗評分最高，理解測驗卻最低 | 只用在它量的那種目標上：量喜好的研究，不拿來證明讀者看懂 |

第二、三題的例子，系列第 1 篇〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉有完整介紹。

三題答不好，也不必把研究丟掉。線上受試者在讀精確比例這類感知任務上，跟實驗室的結果相近，Heer 與 Bostock 的重做已經說明這點。樣本來自線上平台本身不扣分，要看的是你的讀者和任務跟實驗差多遠。三題都答不好的研究，仍然可以當成值得試的假說，只是要自己驗收。

對台灣讀者，第二題幾乎每次都要多問一句：受試者讀的是英文。中文標題、中文標註的讀者實驗目前很少，系列引用的英語研究套到中文圖上，都屬於推論，最好自己找幾位讀者驗收。

## 今晚就能做的事

挑一條你最常用的設計規則，例如「圖表加插畫比較好記」或「重點用一個強調色」，追到它引用的研究，在筆記裡寫三行：

1. 有人重做過嗎？搜尋論文標題加上 replication 或 revisited，看有沒有別的團隊做過。
2. 樣本是誰？在方法段落找受試者人數和來源（大學生、線上平台、真實使用者）。
3. 量的是什麼？找結果段落用的指標：答對率、回憶、評分、偏好。

三行寫不出來，就照系列第 1 篇的做法自己測：事先寫 3 題有標準答案的問題，請五個沒看過的人看圖作答。

## 自我檢查

**情境一：** 一篇設計文章寫「研究證明，加上插圖的圖表讓人記得更久」，連到 Bateman 2010。你正在做一份技術報告的圖，讀者要能讀出正確數字。這個研究能支持你加插畫嗎？

<details>
<summary>參考答案</summary>

三題逐一看。有人重做，但結果不穩：原研究只有 20 位受試者，別的團隊四次重做只部分成立。樣本是大學生，在實驗中專心看圖，跟滑手機順便看到的讀者不同。量的是記憶和喜好，理解只是「不輸素圖」。你的目標是讀者讀出正確數字，屬於「看懂」那一欄，這個研究沒有證明插畫幫得上忙。可以加，但要用理解題驗收，不能拿這篇當理由。

</details>

**情境二：** 一份出圖工具的產品白皮書寫：「我們的使用者研究顯示，新版圖表範本讓理解速度提升四成。」你要不要因此換工具？

<details>
<summary>參考答案</summary>

先看三題。沒有獨立重做，而且是廠商測自己的設計，正是論文說的「作者的新設計總是比較好」。樣本是誰不清楚，可能是自家使用者。「理解速度」要看它量的是答題時間，還是使用者自評。這屬於兩個完整產品的比較，即使可信，也不知道是哪個差異造成的。把它當假說：拿你自己的一張圖，用兩套工具各做一版，請五個人回答同樣三題，比答對率和時間。

</details>

## 參考資料

- Kosara, R., & Haroz, S. (2018). [Skipping the Replication Crisis in Visualization: Threats to Study Validity and How to Address Them](https://kosara.net/papers/2018/Kosara-BELIV-2018.pdf). *BELIV 2018*（IEEE VIS workshop）, pp. 102–107.
- Dragicevic, P., & Jansen, Y. (2018). [Blinded with Science or Informed by Charts? A Replication Study](https://doi.org/10.1109/tvcg.2017.2744298). *IEEE TVCG*, 24(1). 實驗材料與摘要：[aviz.fr/blinded](https://aviz.fr/blinded)
- Harrison, L., Yang, F., Franconeri, S., & Chang, R. (2014). [Ranking Visualizations of Correlation Using Weber's Law](https://doi.org/10.1109/tvcg.2014.2346979). *IEEE TVCG*.
- Kay, M., & Heer, J. (2016). [Beyond Weber's Law: A Second Look at Ranking Visualizations of Correlation](https://www.mjskay.com/papers/infovis2015-ranking-correlation.pdf). *IEEE TVCG*, 22(1).
- Heer, J., & Bostock, M. (2010). [Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design](https://vis.stanford.edu/files/2010-MTurk-CHI.pdf). CHI.
- Cutler, Z., et al. (2025). [ReVISit 2: A Full Experiment Life Cycle User Study Framework](https://arxiv.org/abs/2508.03876). IEEE VIS 2025（*IEEE TVCG*, 2026）.
- VIS 2024 Overall Paper Chairs. (2024). [The Road to VIS 2024 – On Replication Studies](https://ieeevis.org/year/2024/blog/vis-2024-OPC-blog-replication). IEEE VIS blog.
- VIS Open Practices Committee. (2024). [VIS 2024 – State of Open Practices Report](https://ieeevis.org/year/2024/blog/vis-2024-openpractices-report). IEEE VIS blog.
- Besançon, L., Nosek, B. A., Haven, T., Meyer, M., Dunne, C., & Ghoniem, M. (2024). [Merits and Limits of Preregistration for Visualization Research](https://doi.org/10.31219/osf.io/n7ej3). *BELIV 2024*.
- Isenberg, T. (2024). [The State of Reproducibility Stamps for Visualization Research Papers](https://arxiv.org/abs/2408.03889). *BELIV 2024*.（談程式碼能否重現論文結果，與重做人類受試實驗是不同層次）
- Bateman, S., et al. (2010). [Useful Junk? The Effects of Visual Embellishment on Comprehension and Memorability of Charts](https://doi.org/10.1145/1753326.1753716). CHI.
- Syeda, U. H., et al. (2023). [More Useful Junk? Replicating the Effects of Visual Embellishment on Description and Recall of Charts](https://osf.io/dferj). OSF preprint.
- Syeda, U. H., et al. (2024). [Vis Repligogy: Towards a Culture of Facilitating Replication Studies in Visualization Pedagogy and Research](https://doi.org/10.31219/osf.io/h2qfn). EuroVis 2024 Education Papers.
- Liang, Y., Marriott, K., & Purchase, H. C. (2026). [Replication Studies: Not Just a Copy](https://arxiv.org/abs/2609.18181). arXiv:2609.18181.
- Open Science Framework：[osf.io](https://osf.io)
