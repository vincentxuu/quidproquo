---
title: "誤差線為什麼常被讀錯：標準差、標準誤、信賴區間與預測區間"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, statistics]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 44
tldr: "圖說一定要寫明誤差線是標準差、標準誤還是 95% 信賴區間，以及每組幾個人。讀者要判斷「平均有沒有差」就畫信賴區間；要判斷「對一個人有多大差別」就畫標準差、預測區間或每個資料點。只畫信賴區間時，讀者會把效果看得比實際大：猜勝率 57% 的處理，看信賴區間的人平均猜 86%。"
description: "同一條誤差線可以代表標準差、標準誤、信賴區間或預測區間：Belia 2005 的研究者實驗、Correll & Gleicher 2014 的長條加誤差線實驗、Hofman 2020 與 Zhang 2023 的信賴區間與預測區間比較，以及圖說寫法和依讀者決定選誤差線的步驟。"
glossary:
  - term: "標準誤"
    aliases: ["SE", "standard error"]
    definition: "平均值本身估得多準：把同樣的研究重做很多次，算出來的平均會晃動多少。等於標準差除以樣本數的平方根，人越多越小。"
    context: "本文用它和標準差對照：標準誤講平均，標準差講個人。"
  - term: "信賴區間"
    aliases: ["CI", "confidence interval"]
    definition: "根據樣本推估真正平均值可能落在的範圍。95% 信賴區間大約是平均值上下各 2 個標準誤，樣本越大越窄。"
    context: "本文的重點是：它講的是平均值的範圍，不是個人結果的範圍。"
  - term: "預測區間"
    aliases: ["PI", "prediction interval"]
    definition: "下一個個人結果可能落在的範圍。95% 預測區間大約是平均值上下各 2 個標準差，樣本再大也不會縮到很窄。"
    context: "本文用它回答「對一個人有多大差別」。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-error-bars-misread-en)

2001 年起，澳洲 La Trobe 大學的 Geoff Cumming 團隊寄信給心理學、神經科學與醫學期刊的作者，請他們上網做一件小事。畫面上有兩組平均值，各帶一條誤差線；拖動第二組，拖到你覺得兩組「剛好達到統計顯著」為止。有人看到的誤差線是 95% 信賴區間，有人看到的是標準誤。兩種線寬度差一倍，所以兩題該拖到的位置也該差一大段；可是作者們在兩題拖到的位置，平均只拉開了應有距離的三成（[Belia 等人 2005](https://www.edmeasurement.net/5245/Belia-2005-CIs-SEs.pdf)）。也就是說，多數人看到誤差線，沒有先問它代表什麼，就照同一套直覺去讀。

天天在論文裡畫誤差線的研究者都這樣，一般讀者更不用說。好在做圖的人就能先擋掉大多數誤讀：圖說寫清楚是哪一種線，再依讀者要做的決定挑線。

## 同一條短線，可能代表四種東西

誤差線的畫法都一樣：一個點或一根長條，上下各伸一段短線。可是那段短線的長度，可能是下面任何一種：

| 名稱 | 回答的問題 | 寬度大約多少 | 人變多時 |
|---|---|---|---|
| 標準差（SD） | 個人和平均差多遠 | 上下各 1 個標準差 | 不變 |
| 標準誤（SE） | 平均值本身估得多準 | 標準差 ÷ √人數 | 變窄 |
| 95% 信賴區間（CI） | 真正的平均值可能落在哪 | 上下各約 2 個標準誤 | 變窄 |
| 95% 預測區間（PI） | 下一個人的結果可能落在哪 | 上下各約 2 個標準差 | 幾乎不變 |

這四種分成兩類，分清楚是整篇文章的核心。標準差和預測區間講的是**個人**：同一組裡的人彼此差多少，下一個人會落在哪。標準誤和信賴區間講的是**平均**：這個平均值估得準不準。人數夠多時，平均值可以估得非常準，信賴區間很窄；但組裡每個人照樣參差不齊，標準差一點都沒變。

此外，誤差線也可能是全距（最大到最小值），箱形圖的鬚也常有自己的算法。[Correll 與 Gleicher 2014](https://graphics.cs.wisc.edu/Papers/2014/CG14/Preprint.pdf) 翻了四年份 IEEE 資訊視覺化研討會的論文。有畫平均值的論文裡，將近一半的誤差線沒有標明是哪一種。這還是一群專門研究怎麼畫圖的人。

同一組資料換一種誤差線，看起來會像另一個結論：

```diagram
title: 同一組資料，換一種誤差線就像換了一個結論
desc: A、B 兩組各 25 人，平均 100 與 110，標準差 20。畫正負 1 個標準差時兩段大幅重疊；畫正負 1 個標準誤時兩段沒碰到；畫 95% 信賴區間時重疊約四成。三種畫法背後的兩組差異檢定都是 p 約 0.08。
caption: 示意資料：兩組各 25 人，平均 100 與 110，標準差 20。
---
<svg viewBox="0 0 440 380">
  <text class="dg-sub" x="40" y="32" text-anchor="end" dominant-baseline="central">分數</text>
  <line class="dg-grid" x1="48" y1="100" x2="428" y2="100"/>
  <line class="dg-grid" x1="48" y1="180" x2="428" y2="180"/>
  <line class="dg-grid" x1="48" y1="260" x2="428" y2="260"/>
  <text class="dg-sub" x="40" y="100" text-anchor="end" dominant-baseline="central">120</text>
  <text class="dg-sub" x="40" y="180" text-anchor="end" dominant-baseline="central">100</text>
  <text class="dg-sub" x="40" y="260" text-anchor="end" dominant-baseline="central">80</text>

  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="88" y1="100" x2="88" y2="260"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="81" y1="100" x2="95" y2="100"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="81" y1="260" x2="95" y2="260"/>
    <circle class="dg-point" cx="88" cy="180" r="5"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="132" y1="60" x2="132" y2="220"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="125" y1="60" x2="139" y2="60"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="125" y1="220" x2="139" y2="220"/>
    <circle class="dg-point" cx="132" cy="140" r="5"/>
  </g>

  <g class="dg-c-accent">
    <line class="dg-plot-line" x1="218" y1="164" x2="218" y2="196"/>
    <line class="dg-plot-line" x1="211" y1="164" x2="225" y2="164"/>
    <line class="dg-plot-line" x1="211" y1="196" x2="225" y2="196"/>
    <circle class="dg-point" cx="218" cy="180" r="5"/>
    <line class="dg-plot-line" x1="262" y1="124" x2="262" y2="156"/>
    <line class="dg-plot-line" x1="255" y1="124" x2="269" y2="124"/>
    <line class="dg-plot-line" x1="255" y1="156" x2="269" y2="156"/>
    <circle class="dg-point" cx="262" cy="140" r="5"/>
  </g>

  <g class="dg-c-s1">
    <line class="dg-plot-line dg-plot-line--thin" x1="348" y1="147" x2="348" y2="213"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="341" y1="147" x2="355" y2="147"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="341" y1="213" x2="355" y2="213"/>
    <circle class="dg-point" cx="348" cy="180" r="5"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="392" y1="107" x2="392" y2="173"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="385" y1="107" x2="399" y2="107"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="385" y1="173" x2="399" y2="173"/>
    <circle class="dg-point" cx="392" cy="140" r="5"/>
  </g>

  <text class="dg-sub" x="88" y="284" text-anchor="middle" dominant-baseline="central">A</text>
  <text class="dg-sub" x="132" y="284" text-anchor="middle" dominant-baseline="central">B</text>
  <text class="dg-sub" x="218" y="284" text-anchor="middle" dominant-baseline="central">A</text>
  <text class="dg-sub" x="262" y="284" text-anchor="middle" dominant-baseline="central">B</text>
  <text class="dg-sub" x="348" y="284" text-anchor="middle" dominant-baseline="central">A</text>
  <text class="dg-sub" x="392" y="284" text-anchor="middle" dominant-baseline="central">B</text>

  <text class="dg-label" x="110" y="320" text-anchor="middle" dominant-baseline="central">±1 標準差</text>
  <text class="dg-sub" x="110" y="344" text-anchor="middle" dominant-baseline="central">幾乎整段重疊</text>
  <text class="dg-label dg-text--accent" x="240" y="320" text-anchor="middle" dominant-baseline="central">±1 標準誤</text>
  <text class="dg-sub dg-text--accent" x="240" y="344" text-anchor="middle" dominant-baseline="central">完全沒碰到</text>
  <text class="dg-label" x="370" y="320" text-anchor="middle" dominant-baseline="central">95% 信賴區間</text>
  <text class="dg-sub" x="370" y="344" text-anchor="middle" dominant-baseline="central">重疊約四成</text>
</svg>
```

三張圖畫的是同一份資料，兩組差異的檢定都是 p≈0.08。p 值的意思是：假設兩組其實沒差，還會看到這麼大差距的機率；慣例上小於 0.05 才叫「顯著」。讀者看中間那張，最容易以為「兩組分得很開，差異一定顯著」；看左邊那張，又容易以為「兩組根本差不多」。哪一張都沒畫錯，錯在圖說沒告訴讀者這是哪一種線。

## 讀者在哪裡讀錯

### 用「有沒有重疊」判斷顯著

最常見的讀法是看兩條誤差線有沒有碰到：碰到就是沒差，分開就是有差。這條直覺在醫學界流傳很廣，但兩種線都會讓它出錯。Belia 等人整理了 Cumming 與 Finch 算出的對照，適用於兩組獨立、各至少 10 人、兩條線寬度相近的情況：

- **95% 信賴區間剛好碰到**時，p 約 0.006，比 0.05 嚴格得多。兩條信賴區間重疊的長度約為一條區間全長（上端到下端）的四分之一，也就是單邊長度的一半時，p 才大約是 0.05。
- **標準誤剛好碰到**時，p 約 0.16，根本不顯著。兩條標準誤之間要空出大約一個標準誤的距離，p 才大約是 0.05。

所以同一條「碰到就算」的直覺，套在信賴區間上太嚴，套在標準誤上太鬆。Belia 的實驗也看到作者們照這兩個方向猜錯：看信賴區間的作者把兩組拖得太開，平均答案相當於 p≈0.009；看標準誤的作者拖得太近，相當於 p≈0.11。另外約三成的作者不管看哪一種，都把兩條線拖到剛好碰在一起。

還有一個更難察覺的陷阱：同一群人測兩次（前測、後測）時，兩個平均值各自的誤差線根本不能拿來比。這些誤差線沒算進「同一個人兩次分數會連動」這件事。Belia 給一部分作者看的就是這種前後測圖，只有約一成的人察覺這題無解。

### 把信賴區間當成個人結果的範圍

第二種錯更普遍：讀者看到窄窄的信賴區間，以為「大部分人的結果都落在這裡」。[Hofman、Goldstein 與 Hullman 2020](https://mucollective.northwestern.edu/files/2020-Visualizing-Inferential-Uncertainty.pdf) 設計了一個冰上推石頭比賽：受試者可以花錢租一顆「特製石頭」，平均推得比較遠。同一組資料，一半的人看 95% 信賴區間，一半看 95% 預測區間，再估計用特製石頭贏過對手的機率。真正的勝率是 57%，看信賴區間的人平均猜 86%，幾乎以為穩贏；看預測區間的人也猜高了，但近得多。把信賴區間的縱軸拉寬、讓它看起來沒那麼分開，只改善一點；畫預測區間，或用動畫一格一格輪播可能的個人結果，答案最接近正確。

這不只是一般人的問題。[Zhang 等人 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10438372/) 在《PNAS》發表三個預先註冊的實驗，受試者是有處方權的醫療人員、大型軟體公司的資料科學家，以及美國大學的專任教師。三群人看到只畫標準誤的圖，都把治療效果估得太大。醫療人員那組裡，先看到標準誤圖的人事後被問到「剛才的誤差線代表什麼」，只有約三分之一答對。

用前面那張示意圖的資料算一次就懂了：A、B 兩組平均差 10 分，標準差 20。假設分數呈常態分布，隨便各挑一個人，B 組的人分數比 A 組高的機率只有 64%。平均差距是真的，可是放到個人身上，三次裡就有一次以上反過來。只看中間那張標準誤圖，很難想像是這個比例。

### 長條加誤差線：長條本身又加了兩個問題

誤差線最常見的搭檔是長條圖。Correll 與 Gleicher 的實驗共 240 位線上受試者，把它和漸層圖、小提琴圖、箱形圖比較，找到長條的兩個額外問題：

- **長條內的值看起來比較可能。** 一個可能的結果落在平均值下方、也就是長條「裡面」時，受試者覺得它比落在上方同樣距離的值更可能發生。資料明明是對稱的，長條的形狀卻讓人覺得平均以下才是資料「裝著」的地方。Correll 與 Gleicher 引用 Newman 與 Scholl 2012 的研究：這種偏誤先在一般的平均值長條圖上被發現，他們確認推論題也一樣。
- **只有「在裡面、在外面」兩種讀法。** 誤差線的端點是一道硬邊，讀者只會判斷某個值在不在範圍內。比較兩組時，看長條的受試者預測的差距比看其他圖的人大，信心也比較高，連兩組差異其實不顯著的題目也一樣。

把誤差範圍拿掉、改寫在圖下方的文字裡，能不能解決？實驗顯示偏誤是消失了，可是受試者連「照樣本平均猜」這種基本題都答得更差，信心反而更高。

比較好的做法，是改用以平均值上下對稱、往外逐漸變淡或變窄的畫法，例如漸層圖、小提琴圖。讀者不再偏向長條內側，對不顯著的差異也比較保留。[Helske 等人 2021](https://arxiv.org/pdf/2002.07671) 找了 114 位懂統計的研究者，結果也一樣：漸層和小提琴圖讓人比較不會一刀切。傳統信賴區間圖會讓人在 p=0.05 附近信心驟降，這叫「懸崖效應」。漸層與小提琴畫法的懸崖，大約只有傳統畫法的一半。

誤差線也不是一無是處。[Hullman、Resnick 與 Adar 2015](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0142444) 比較誤差線、小提琴圖和動畫抽樣，讀者只需要估一組資料的平均值時，誤差線表現最好或不相上下；要比較兩組、推估「B 比 A 大」的機率時，誤差線才落後。Correll 與 Gleicher 自己也提醒：讀者對熟悉的圖比較放心，換成陌生畫法有成本。

## 不畫誤差線，問題也沒消失

看到這裡，有人會想乾脆不畫。實務上也多半沒畫：[Hullman 2020](https://arxiv.org/pdf/1908.01697) 檢查一個月內資料新聞、社會調查與經濟統計單位發布的資料圖，大多數在讓讀者做推論，真的把不確定性畫出來的只有約 3%。她調查的作者最常給的理由，是怕讀者看不懂、負擔太重。

但前面的實驗已經說明，不畫或只畫窄窄的信賴區間，讀者會自己補上一個「效果很穩、人人有效」的印象。所以該做的是選對要畫哪一種，並且寫清楚。

## 依讀者要做的決定選誤差線

先寫下讀者看完這張圖要做什麼決定，再挑線。決定的種類比圖的種類少，大致可以分成三種：

| 讀者要決定的事 | 例子 | 畫什麼 |
|---|---|---|
| 兩組平均有沒有差、差多少 | 政策評估、A/B 測試看整體轉換率 | 點加 95% 信賴區間；要讀者判斷差距時，直接畫「差值」與它的信賴區間 |
| 對一個人（或一次）有多大差別 | 病人要不要吃藥、我要不要換方案 | 點加 95% 預測區間或 ±1 標準差；人數不多就畫出每個資料點 |
| 兩者都要 | 研究報告、要同時給決策者和個人看的圖 | 信賴區間與每個資料點並排，或信賴區間外再畫一段較細的預測區間 |

第二列的兩種線怎麼挑：想讓讀者看到「大多數人會落在哪」，畫 95% 預測區間；±1 標準差比較短，在資料常態分布時只涵蓋約三分之二的人，用它就要在圖說寫明，免得讀者當成大多數人的範圍。

選好之後，盡量不要用長條。平均值用一個點表示，誤差範圍用線或漸層，長條留給「從 0 起算的總量」這類真的需要長度的資料。圖要讀者判斷哪件事，跟[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)是同一個思路。

## 今晚就能做：改一張有誤差線的圖

找一張你最近做的、帶誤差線的圖，照順序改：

1. **在圖說寫一句誤差線的身分。** 格式是「點為平均值，誤差線為 95% 信賴區間，每組 n=36」。標準誤就寫「±1 標準誤」，不要只寫「誤差線」。這句放在圖說第一行，不要藏在正文或附錄。
2. **先替自己寫下讀者的決定。** 寫在草稿或筆記裡，不用放進成品。一句話就好：「讀者要判斷新方案的平均轉換率是否較高」或「讀者要判斷自己換方案會不會變好」。寫不出來，就先別決定畫哪一種線。
3. **照上表換線。** 原本畫標準誤、讀者卻要判斷個人效果的，改成標準差或預測區間，或把每個資料點用半透明小點畫出來。
4. **把長條換成點。** 刪掉長條，只留平均值的點和誤差範圍；長條本身有意義（例如總數）時才保留。
5. **前後測、重複量測的圖，畫差值。** 每個人的「後測減前測」算出來，畫這個差值的平均與信賴區間，不要讓讀者拿兩個平均各自的誤差線比。
6. **不要讓讀者靠重疊判斷顯著。** 結論需要「有沒有差」，就把差值和 p 值或信賴區間直接寫進標題下方的一句話裡。
7. **找一位沒看過的人測一題。** 問他：「隨便挑一個 B 組的人，比 A 組的人好的機率大約多少？」答案明顯偏高，就是你的圖讓人以為效果比實際穩。

圖說與標註要寫在哪裡、怎麼貼近資料，可以配合[字放哪裡：直接標註、圖例、指引線與標註量](/posts/design/2026-12-10-infographic-annotation-legends)一起看。想讓讀者直接「數」出可能性，系列另一篇〈[把機率畫成可以數的東西](/posts/design/2026-12-10-infographic-countable-probability)〉介紹用 100 個點表示機率的畫法。

## 自我檢查

**題一：** 一份藥物研究報告畫了兩根長條，上面的誤差線沒有標明是什麼，兩條剛好碰在一起。報告結論寫「兩組沒有顯著差異」。你會怎麼回？

<details>
<summary>參考答案</summary>

先問誤差線是什麼。如果是 95% 信賴區間，剛好碰到時 p 約 0.006，反而是顯著的；如果是標準誤，剛好碰到時 p 約 0.16，結論才對得上。再問是不是同一群人前後測：如果是，兩組各自的誤差線不能拿來比，要看差值的信賴區間。光看圖無法判斷，請作者在圖說寫明誤差線類型與每組人數。

</details>

**題二：** 你要替一家健身房做圖，說明新課程讓會員平均體脂下降 1.5 個百分點，樣本 2,000 人，95% 信賴區間很窄。行銷同事想在廣告上放這張圖，主打「每位會員都瘦下來」。你會怎麼改圖？

<details>
<summary>參考答案</summary>

信賴區間窄是因為人數多，說明的是「平均確實下降」，不代表每個人都下降。讀者（潛在會員）要決定的是「我參加會不會瘦」，這是個人層級的問題，要畫預測區間或每位會員的變化分布，讓人看到有多少人沒下降。廣告標語也要改成平均值的說法。

</details>

**題三：** 主管說「誤差線讓圖太亂，讀者看不懂，拿掉吧」。你會怎麼回？

<details>
<summary>參考答案</summary>

拿掉不會讓讀者變得不確定，只會讓他們自己假設「效果很穩」。實驗裡只看窄窄的信賴區間或不看範圍的人，都把效果估得太大。可以做的是換成更好讀的畫法：用點取代長條、在圖說寫清楚誤差線是什麼，讀者要判斷個人效果時改畫資料點或預測區間。

</details>

## 參考資料

- Belia, S., Fidler, F., Williams, J., & Cumming, G. (2005). [Researchers Misunderstand Confidence Intervals and Standard Error Bars](https://www.edmeasurement.net/5245/Belia-2005-CIs-SEs.pdf). *Psychological Methods*, 10(4), 389–396.
- Correll, M., & Gleicher, M. (2014). [Error Bars Considered Harmful: Exploring Alternate Encodings for Mean and Error](https://graphics.cs.wisc.edu/Papers/2014/CG14/Preprint.pdf). *IEEE TVCG*, 20(12).
- Hofman, J. M., Goldstein, D. G., & Hullman, J. (2020). [How Visualizing Inferential Uncertainty Can Mislead Readers About Treatment Effects in Scientific Results](https://mucollective.northwestern.edu/files/2020-Visualizing-Inferential-Uncertainty.pdf). CHI 2020.
- Zhang, S., Heck, P. R., Meyer, M. N., Chabris, C. F., Goldstein, D. G., & Hofman, J. M. (2023). [An illusion of predictability in scientific results: Even experts confuse inferential uncertainty and outcome variability](https://pmc.ncbi.nlm.nih.gov/articles/PMC10438372/). *PNAS*, 120(33).
- Helske, J., Helske, S., Cooper, M., Ynnerman, A., & Besançon, L. (2021). [Can visualization alleviate dichotomous thinking? Effects of visual representations on the cliff effect](https://arxiv.org/pdf/2002.07671). *IEEE TVCG*, 27(8).
- Hullman, J., Resnick, P., & Adar, E. (2015). [Hypothetical Outcome Plots Outperform Error Bars and Violin Plots for Inferences about Reliability of Variable Ordering](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0142444). *PLOS ONE*, 10(11).
- Hullman, J. (2020). [Why Authors Don't Visualize Uncertainty](https://arxiv.org/pdf/1908.01697). *IEEE TVCG*, 26(1).
