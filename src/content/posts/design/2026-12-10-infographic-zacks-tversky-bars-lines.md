---
title: "長條還是折線：Zacks & Tversky〈Bars and lines〉的三個實驗與 4,000 人預測實驗"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, paper-reading, cognition]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 7
tldr: "同樣兩個數字畫成長條，讀者多半說「A 比 B 大」；畫成折線，幾乎都說「X 增加、Y 下降」，2023 年 4,000 多人的實驗還發現長條會讓人把下一期預測得更低。要讀者比較用長條，要讀者看趨勢或往下推用折線，類別資料不要連線。"
description: "導讀 Zacks 與 Tversky 1999 年的〈Bars and lines〉：三個實驗怎麼做、量到什麼、作者怎麼解釋，Reimers 與 Harvey 的預測實驗補了什麼，以及選長條或折線時怎麼用。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-zacks-tversky-bars-lines-en)

1999 年，史丹佛的研究生 Jeff Zacks 和心理學家 Barbara Tversky 發表了一篇七頁的短論文〈[Bars and lines: A study of graphic communication](https://bpb-us-e2.wpmucdn.com/sites.wustl.edu/dist/e/952/files/2017/09/zacksmemcog99-12d5ktx.pdf)〉，刊在認知心理學期刊《Memory & Cognition》。它回答一個做圖的人天天碰到、卻很少有人量過的問題：同樣的數字，畫成長條和畫成折線，讀者讀到的東西一樣嗎？

2023 年一組 4,000 多人的線上實驗，又把這個問題往前推了一步：讀者不只描述，還要往下預測時，長條和折線會不會把人帶往不同方向。

讀完你能做兩件事：選長條或折線之前，先寫下希望讀者說出的那一句話；遇到類別資料（男女、地區、產品線），不要用線把它們連起來。

## 論文要證明什麼

作者在摘要裡把主張寫得很直接：

> people should more readily associate bars with discrete comparisons between data points because bars are discrete entities and facilitate point estimates. They should more readily associate lines with trends because lines connect discrete entities and directly represent slope.

白話說：長條是一根一根分開的東西，讀者會拿它們互相比；線把點連起來，直接畫出斜率，讀者會把它讀成變化。作者把這個對應叫做 bar–line message correspondence，這裡譯成「訊息對應」：圖的形式對應到作者想傳的訊息。

理由有兩條。一條來自完形心理學：長條像容器或圍籬，把一群東西圈起來、和別群分開；線像路徑或伸出的手，把分開的東西接起來。另一條來自當時的讀圖模型：讀者先從畫面建出視覺描述，再從描述推出「圖在說什麼」，不同圖型讓不同的推論比較容易。

## 三個實驗

### 實驗一：沒有內容的兩點圖

69 名史丹佛大學生，每人拿到一張只有兩個資料點的圖。橫軸標 X、縱軸標 Y，兩點標 A 和 B，沒有任何主題。一部分人看到長條，其餘看到折線。圖下方只有一行指示：用一句話描述這張圖。

只用兩個點是刻意的。兩點時，「Y 從 A 到 B 下降」和「A 的 Y 比 B 大」講的是同一件事，邏輯上可以互推。所以讀者選哪一種說法，只反映圖型把他往哪裡帶。

```diagram
title: 同樣兩個點，長條被寫成比較，折線被寫成趨勢
desc: 同一組 A、B 兩個數值，畫成長條時 33 人中 28 人寫成兩點比較，畫成折線時 36 人全部寫成趨勢。
caption: 依 Zacks & Tversky 1999 實驗一的刺激形式重畫，高度為示意；人數取自原文表 1。
---
<svg viewBox="0 0 440 332">
  <text class="dg-heading" x="8" y="28" dominant-baseline="central">畫成長條</text>
  <text class="dg-sub" x="8" y="54" dominant-baseline="central">33 人中 28 人寫成比較</text>
  <text class="dg-heading" x="232" y="28" dominant-baseline="central">畫成折線</text>
  <text class="dg-sub" x="232" y="54" dominant-baseline="central">36 人全部寫成趨勢</text>
  <line class="dg-rule" x1="220" y1="16" x2="220" y2="316"/>

  <g class="dg-c-s1">
    <rect class="dg-bar" x="56" y="100" width="52" height="148"/>
    <rect class="dg-bar" x="132" y="180" width="52" height="68"/>
  </g>
  <line class="dg-axis" x1="40" y1="84" x2="40" y2="248"/>
  <line class="dg-axis" x1="40" y1="248" x2="196" y2="248"/>
  <text class="dg-sub" x="28" y="96" text-anchor="middle" dominant-baseline="central">Y</text>
  <text class="dg-sub" x="206" y="248" text-anchor="middle" dominant-baseline="central">X</text>
  <text class="dg-sub" x="82" y="266" text-anchor="middle" dominant-baseline="central">A</text>
  <text class="dg-sub" x="158" y="266" text-anchor="middle" dominant-baseline="central">B</text>
  <text class="dg-label" x="112" y="300" text-anchor="middle" dominant-baseline="central">「A 的 Y 比 B 大」</text>

  <line class="dg-axis" x1="264" y1="84" x2="264" y2="248"/>
  <line class="dg-axis" x1="264" y1="248" x2="420" y2="248"/>
  <path class="dg-plot-line dg-c-s1" d="M306 100 L382 180"/>
  <circle class="dg-point dg-c-s1" cx="306" cy="100" r="5"/>
  <circle class="dg-point dg-c-s1" cx="382" cy="180" r="5"/>
  <text class="dg-sub" x="252" y="96" text-anchor="middle" dominant-baseline="central">Y</text>
  <text class="dg-sub" x="430" y="248" text-anchor="middle" dominant-baseline="central">X</text>
  <text class="dg-sub" x="306" y="266" text-anchor="middle" dominant-baseline="central">A</text>
  <text class="dg-sub" x="382" y="266" text-anchor="middle" dominant-baseline="central">B</text>
  <text class="dg-label" x="336" y="300" text-anchor="middle" dominant-baseline="central">「X 增加，Y 下降」</text>
</svg>
```

結果幾乎一面倒。看折線的 36 人全部寫成趨勢；看長條的 33 人裡，28 人寫成兩點比較。分類由三位評審做，其中兩位不知道研究假設、也不知道受試者看的是哪種圖，三人的判斷大多一致。

作者舉的兩個例句是 "A is a larger Y quantity than B" 和 "As X increases, Y decreases"。兩句資訊相同，但用作者的話說：「the conceptual content of the two kinds of description is very different」。

### 實驗二：加上內容，看哪個力量大

實驗一的圖沒有內容，有人會說這只是實驗室裡的小把戲：真實的圖有主題，主題會蓋過圖型。實驗二就是來測這件事。

106 名大學生，縱軸固定是身高（英吋），橫軸換成兩種內容：女性和男性（類別），或 10 歲和 12 歲（連續的年齡）。再乘上長條或折線，共四種圖。每格是寫成該類描述的人數：

| | 性別・長條 | 性別・折線 | 年齡・長條 | 年齡・折線 |
|---|---|---|---|---|
| 寫成比較 | 28 | 22 | 28 | 9 |
| 寫成趨勢 | 0 | 3 | 2 | 14 |

兩個因素都有作用：內容是年齡時，人比較常寫趨勢；圖是折線時也是。用勝算比（寫成趨勢的機會是寫成比較的幾倍）來量：折線相對於長條約 15 倍，年齡相對於性別約 7 倍，圖型的影響約是內容的兩倍。

最常被引用的是性別折線那格。25 人裡有 3 人把男女身高寫成趨勢，其中一句是 "The more male a person is, the taller he/she is"（越男性的人越高）。性別沒有「越來越男」這種連續變化，但一條線把兩點接起來，就有人照線的語法去讀。

同一格也要看另一面：25 人裡有 22 人仍然寫成男女比較。內容會把大多數人拉回來，圖型改變的是比例，不是每個人都被帶走。

### 實驗三：換成畫圖的人

前兩個實驗看讀者，實驗三看作者。99 名大學生拿到一句描述和一個空白座標框，要自己畫出圖。描述有兩種寫法：比較式（「男性身高大於女性」）和趨勢式（「身高從女性到男性增加」），內容同樣分性別和年齡。

拿到比較式描述的人多畫長條，拿到趨勢式描述的人多畫折線，描述方式的影響同樣大過內容。拿到「身高從 10 歲到 12 歲增加」的 24 人，全部畫了折線。

### 他們是照背過的規則作答嗎

一個可能：受試者學過「什麼時候用長條、什麼時候用折線」，只是照規則作答。作者用問卷排除這個解釋：

- 實驗一的 69 人裡，修過或正在修統計課的只有 9 人。
- 另外問 32 名大學生知不知道選長條或折線有什麼慣例，說知道的人裡，只有 3 人講的是跟訊息有關的規則。
- 14 名心理學研究生裡，多數說得出規則，但講的大多是另一條：橫軸是類別就用長條、是連續的就用折線。

## 兩條規則：看資料型態，還是看你要說什麼

這是全文最值得帶走的區分。上面那條研究生記得的規則，作者叫它 bar–line data correspondence，這裡叫「資料對應」：依橫軸資料是類別還是連續決定圖型。當時的製圖手冊與學術寫作手冊都這樣教。

論文證明的是另一條，訊息對應：圖型跟你要讀者說出的那句話綁在一起，跟資料型態無關。兩條規則多半給出同一個答案（年份畫線、國家畫長條），但有些情況會分開：

- 年度營收是連續的時間，卻切成一年一格。你要讀者比「今年和去年」，用長條；要讀者看「這五年在變好」，用折線。
- 兩個類別之間有高低差時，用線連起來，讀者就可能讀出一個方向，連男女都會。

手冊常教的是資料對應（「類別用長條、時間用折線」），問卷也顯示學過規則的人記得的多半是這一條。這篇論文發現，讀者實際照著走的是訊息對應。

## 作者怎麼解釋，又承認了什麼

作者坦白，知覺上的偏好本身很小。他們先前的實驗裡，長條讓「比較」稍快，折線卻沒有讓「看趨勢」更快。小偏誤怎麼會造成實驗裡這麼一面倒的結果？他們的解釋是溝通慣例會自我強化。做圖的人順著小偏誤選圖，讀者習慣了這個規律、更依賴它，做圖的人又更照著用。像語言裡的慣用法一樣，越用越固定。這是推論，論文沒有直接測。

適用範圍作者也寫明了：「This principle surely does not govern all choices or interpretations of graphic displays」。資料複雜度、長條寬度、顏色、3D 陰影都可能改變結果。

實驗本身的限制同樣要記得：受試者是史丹佛大學生、紙本問卷、圖只有兩個點、量的是一句自由描述。它證明了「形式會改變人說的話」，沒有量讀者據此做的判斷有沒有跟著變。

## 2023 年：4,000 多人的預測實驗

二十多年後，倫敦城市大學的 Stian Reimers 和倫敦大學學院的 Nigel Harvey 發表了〈[Bars, lines and points: The effect of graph format on judgmental forecasting](https://openaccess.city.ac.uk/id/eprint/29623/)〉，刊在《International Journal of Forecasting》。他們把問題從「讀者怎麼描述」推到「讀者怎麼往下預測」。

### 實驗怎麼做

受試者來自英國一個集點換禮的網站，扮演公司顧問：看過去 50 期的銷售數字，在畫面上點出接下來 8 期的預測，最準的人有額外點數。同一段資料隨機畫成長條、折線或散點，每人只看一種。四組實驗各做上升與下降兩版，排除重複參加與明顯亂點的人之後，進入分析的約 4,800 人。

### 量到什麼

| 實驗 | 改了什麼 | 結果 |
|---|---|---|
| 1 | 長條、折線、散點 | 長條的預測最低，上升與下降趨勢都是 |
| 2 | 長條與折線底下塗淺色、深色或不塗 | 塗色整體沒有影響，長條大致仍較低 |
| 3 | 長條 vs 拿掉直邊的階梯線 | 階梯線的預測較高 |
| 4 | 長條改成從上方往下垂 | 偏低消失；上升趨勢、雜訊小時還反過來 |

第四組實驗把原因指向長條的形狀：讀者傾向「把長條畫短」，預測點被拉向長條裡面、靠近基線（長條起始的那條線，通常是 0）的那一側。作者提出兩種可能。一是注意力被長條的直邊和內部吸過去；二是先前研究發現的「長條內偏誤」（within-the-bar bias）：落在長條範圍內的點，被認為比較可能出現。

另一個發現是雜訊。在起伏大的序列上，看長條的人比看散點的人預測得更上下亂跳。好的預測應該沿著趨勢畫平順的線，亂跳只會增加誤差。

### 長條偏低一定是壞事嗎

不一定。人預測時本來就會把趨勢壓平（trend damping）：上升趨勢估太低、下降趨勢估太高。長條讓預測整體偏低，所以在上升趨勢上錯得更多，在下降趨勢上反而抵銷了一部分高估。作者也提醒反面的用法：基金經理人把歷史績效畫成折線而不是長條，投資人對未來的期待可能會樂觀一些。

### 跟 1999 年的論文差在哪

Reimers 與 Harvey 沒有重做「寫一句描述」，他們證明的是另一件事：形式不只改變讀者說的話，也改變讀者估出來的數字。

它也碰到了資料對應那條規則。受試者預測的是「銷售件數」，一件一件數的離散資料，照資料對應應該畫長條；偏誤卻恰好出在長條上。作者自己的結論是，結果跟「資料型態配圖型」的說法不一致。

限制也寫在論文裡：資料是人工的趨勢序列、受試者不是預測專家、效果量屬小到中。實驗用的長條緊密排列、中間沒有間隙，跟一般報表常見的寬間隙長條不同，換成那種會不會一樣，作者說還沒有答案。

### 排序也會說出趨勢

長條本身不會被讀成趨勢，但排列方式可以替它說出一個。2023 年的論文〈[The Arrangement of Marks Impacts Afforded Messages](https://arxiv.org/abs/2308.13321)〉開頭舉了一個實例：美國五個郡的 COVID 確診長條圖。把日期依數值大小排序，看起來像病例一路下降；照時間排回去，才看得出先升後降。

## 這篇論文今天還值得讀嗎

值得，而且很好讀：七頁、三個實驗、三張表，一個下午讀得完。它把「選圖」從美感問題變成可以測的問題：給讀者看一張圖，請他寫一句話，數一數動詞是「比」還是「增加」。上面兩篇後續研究都在文獻回顧引用它，當作「形式會改變讀者帶走的訊息」的早期證據。

它過時的地方也很清楚：受試者來源單一、實驗用的圖極簡、只量讀者怎麼描述。要用在真實報表上，得搭配 Reimers 與 Harvey 這類規模大、任務接近實務的實驗一起看。

## 選形式時多檢查一件事

選形式時，通常先問讀者要做什麼判斷（〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉），再看哪種畫法讀得準（〈[「位置比角度準」怎麼量出來的](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)〉）。這篇補上第三件事：形式自己會提出一句話。你還沒寫標題，長條已經在說「誰比較大」，折線已經在說「正在變」。選形式時要檢查的不只是讀得準不準，還有它替你說的那句話是不是你要的。

目標是「看懂」時，得先講清楚讀者該看懂的是哪一句（目標怎麼分，見〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉；整個系列的六個步驟見[系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)）。

## 怎麼用

先寫下你希望讀者看完說出的那一句，再看動詞：

| 那句話的動詞 | 用 | 例子 |
|---|---|---|
| 比、高於、多於、最大 | 長條 | 「A 方案的轉換率比 B 高」 |
| 增加、下降、隨著、一路 | 折線 | 「轉換率這半年持續下降」 |
| 往下推、預測下一期 | 折線或散點；用長條就要知道讀者會估低 | 「照這個速度，明年會到多少」 |

再過三條檢查：

- 橫軸是類別（性別、地區、產品線）就不要用線連起來。線會邀請讀者讀出不存在的「越來越」。
- 時間資料畫成長條時照時間排，不要依數值排序。
- 拿不定主意時，給一位同事看五秒，請他用一句話說這張圖在講什麼，聽他用的是「比」還是「變」。

今晚能做的事：打開你最近做的一張圖，在旁邊寫下「我要讀者說出的那一句」，看動詞和圖型對不對得上。對不上就換圖型，或把那句話直接寫成標題。

## 參考資料

- Zacks, J., & Tversky, B. (1999). [Bars and lines: A study of graphic communication](https://bpb-us-e2.wpmucdn.com/sites.wustl.edu/dist/e/952/files/2017/09/zacksmemcog99-12d5ktx.pdf). *Memory & Cognition*, 27(6), 1073–1079. [DOI: 10.3758/BF03201236](https://doi.org/10.3758/BF03201236)
- Reimers, S., & Harvey, N. (2023). [Bars, lines and points: The effect of graph format on judgmental forecasting](https://openaccess.city.ac.uk/id/eprint/29623/). *International Journal of Forecasting*, 40(1), 44–61（2022 年線上刊出，2024 年卷期）. [DOI: 10.1016/j.ijforecast.2022.11.003](https://doi.org/10.1016/j.ijforecast.2022.11.003)
- Fygenson, R., Franconeri, S., & Bertini, E. (2023). [The Arrangement of Marks Impacts Afforded Messages: Ordering, Partitioning, Spacing, and Coloring in Bar Charts](https://arxiv.org/abs/2308.13321). arXiv:2308.13321.
- [資訊圖表設計系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)
- [被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)
