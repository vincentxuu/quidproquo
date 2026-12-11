---
title: "分級決定結論：同一份空污資料為什麼一邊黃一邊紫"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, statistics, color, misinformation, taiwan]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 42
tldr: "分級地圖的顏色由斷點決定：2025 年 5 月 3 日全台 PM2.5 日平均 20–29 μg/m³，環境部 AQI 是黃色「普通」，民間用 WHO 指引自訂的色階卻是一片紅紫。畫之前先把資料排在數線上看分布，有法定門檻、平均或零就拿來當斷點，沒有就用分位數；同一系列地圖共用一套圖例，圖說寫出斷點和彙總方式。讀兩張圖例不同的地圖時，不要直接比深淺。"
description: "分級（classification）怎麼讓同一份資料畫出不同結論：等距、分位數、自然斷點各自會漏掉什麼，Brewer & Pickle 的 56 人實驗、Schiewe 的 260 人實驗怎麼說，以及台灣空污地圖、地震報告的彙總方式。附交圖前的分級檢查清單。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-map-classification-breaks-en)

2025 年 5 月 3 日，網路上流傳一張對照圖。左邊是民間團體「台灣健康空氣行動聯盟」的即時空品地圖，中南部一片紅紫，貼文說這是「世衛紫爆」。右邊是環境部同一天的空品預報，大多是黃色的「普通」。貼文的結論是環境部「自打嘴巴」。

[MyGoPen 向環境部查證](https://www.mygopen.com/2025/05/AQI.html)後，問題不在誰把數字算錯，而在兩張圖用了不同的規則。那天全台 PM2.5 日平均大約 20 到 29 μg/m³，環境部的 AQI 把這個範圍算作黃色「普通」。聯盟依世界衛生組織（WHO）2021 年的指引自訂色階，PM2.5 小時值到 15 就是紅色。下圖先只看斷點：同樣 20 到 29 的數字，套進環境部的級距是黃色，套進聯盟的級距是紅色。兩張圖用的數值其實也不一樣，環境部看日平均，聯盟看小時值，這是第二個差別。

```diagram
title: 同樣是 PM2.5 20–29，一套色階給黃色，另一套給紅色
desc: 兩條數線並排。環境部 AQI 的 PM2.5 分級：12.4 以下良好、12.5 到 30.4 普通（黃）、30.5 到 50.4 橘、50.5 以上紅。台灣健康空氣行動聯盟依 WHO 指引自訂的分級：6 以下較低、6 到 15 橘、15 到 30 紅、30 以上紫。2025 年 5 月 3 日全台日平均 20 到 29，在第一條落在黃色，在第二條落在紅色。
caption: 斷點依 MyGoPen 2025 年查證報導中環境部的說明。環境部 AQI 以日平均判定「普通」，聯盟地圖用小時值；網站無法顯示原本的燈號色，以深淺代表各自色階中的級別，級別名稱寫在色塊內。
---
<svg viewBox="0 0 640 290">
  <text class="dg-label" x="80" y="56" dominant-baseline="central">環境部 AQI</text>
  <rect class="dg-heat-0" x="80" y="72" width="107" height="40" rx="2"/>
  <text class="dg-sub" x="134" y="92" text-anchor="middle" dominant-baseline="central">良好</text>
  <rect class="dg-heat-1" x="189" y="72" width="154" height="40" rx="2"/>
  <text class="dg-sub" x="266" y="92" text-anchor="middle" dominant-baseline="central">普通（黃）</text>
  <rect class="dg-heat-2" x="345" y="72" width="171" height="40" rx="2"/>
  <text class="dg-sub" x="430" y="92" text-anchor="middle" dominant-baseline="central">橘</text>
  <rect class="dg-heat-3" x="518" y="72" width="82" height="40" rx="2"/>
  <text class="dg-sub" x="559" y="92" text-anchor="middle" dominant-baseline="central">紅</text>

  <text class="dg-label" x="80" y="140" dominant-baseline="central">聯盟 WHO 版</text>
  <rect class="dg-heat-0" x="80" y="156" width="51" height="40" rx="2"/>
  <text class="dg-sub" x="105" y="176" text-anchor="middle" dominant-baseline="central">較低</text>
  <rect class="dg-heat-1" x="133" y="156" width="76" height="40" rx="2"/>
  <text class="dg-sub" x="171" y="176" text-anchor="middle" dominant-baseline="central">橘</text>
  <rect class="dg-heat-2" x="211" y="156" width="128" height="40" rx="2"/>
  <text class="dg-sub" x="275" y="176" text-anchor="middle" dominant-baseline="central">紅</text>
  <rect class="dg-heat-3" x="341" y="156" width="259" height="40" rx="2"/>
  <text class="dg-sub" x="470" y="176" text-anchor="middle" dominant-baseline="central">紫</text>

  <rect class="dg-box dg-box--accent" x="253" y="206" width="78" height="8" rx="2"/>
  <line class="dg-axis" x1="80" y1="222" x2="600" y2="222"/>
  <text class="dg-small" x="80" y="238" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-small" x="167" y="238" text-anchor="middle" dominant-baseline="central">10</text>
  <text class="dg-small" x="253" y="238" text-anchor="middle" dominant-baseline="central">20</text>
  <text class="dg-small" x="340" y="238" text-anchor="middle" dominant-baseline="central">30</text>
  <text class="dg-small" x="427" y="238" text-anchor="middle" dominant-baseline="central">40</text>
  <text class="dg-small" x="513" y="238" text-anchor="middle" dominant-baseline="central">50</text>
  <text class="dg-small" x="600" y="238" text-anchor="middle" dominant-baseline="central">60</text>
  <text class="dg-sub" x="292" y="266" text-anchor="middle" dominant-baseline="central">5/3 全台日平均 20–29</text>
  <text class="dg-small" x="600" y="266" text-anchor="end" dominant-baseline="central">PM2.5（μg/m³）</text>
</svg>
```

兩張圖的差別不只斷點。WHO [空氣品質指引](https://www.ncbi.nlm.nih.gov/books/NBK574591/table/ch3.tab26/)裡 PM2.5 的 15 是 24 小時平均的指引值，聯盟拿來套在小時值上；環境部那張則是整天的預報。斷點加上彙總方式，決定了地圖是黃是紫。環境部回覆「國際上沒有和該聯盟計算方式相同的指標」。這句話沒有回答讀者真正想問的：看到兩張顏色相反的地圖，該信哪一張？

做圖和讀圖的人都會碰到兩個問題：斷點怎麼選？兩張地圖能不能直接比？簡答如下，後面各節是證據和做法。

| 問題 | 預設做法 | 證據 |
|---|---|---|
| 斷點怎麼選 | 先把資料排在數線上看分布；有法定門檻、平均或零就用它當斷點（換顏色的那個數字）；沒有就用分位數（每一級放一樣多的地區） | :green-circle: 有實驗（分位數在一般讀圖題最準）＋ :orange-circle: 作者主張（有意義的斷點） |
| 兩張地圖能不能比 | 圖例相同才比深淺；圖例不同就先對斷點 | :green-circle: 有實驗 |
| 系列地圖 | 同一系列共用一套斷點和圖例 | :green-circle: 有實驗 |
| 圖說寫什麼 | 斷點從哪來、是小時值還是日平均、取平均還是最大值 | :orange-circle: 作者主張 |

三種圓點的意思見[系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)。面量圖（用顏色深淺塗行政區的地圖）本身的問題，例如大面積比較搶眼、人數不該拿來塗面積，在系列〈[地圖上的面積不是人：面量圖、卡托圖、點圖](/posts/design/2026-12-10-infographic-map-area-not-people)〉談。

## 分級是什麼：把連續的數字切成幾格顏色

面量圖（choropleth map）是用顏色深淺塗行政區的地圖。數字是連續的，顏色只有五六級，所以要先決定在哪裡切，這一步叫分級（classification），切的位置叫斷點（break）。常見的切法有三種：

| 切法 | 怎麼切 | 會漏掉什麼 |
|---|---|---|
| 等距（equal interval） | 最大值減最小值，平均切成幾段 | 資料擠在一端時，大多數地區同一色；一個極端值就把其他段撐得很寬 |
| 分位數（quantile） | 排序後每一級放一樣多的地區 | 差很多的值被塞進同一級，差很少的值被切開 |
| 自然斷點（natural breaks／Jenks） | 演算法找資料裡的空隙，讓每一級內部差異最小 | 空隙不一定有意義；每份資料算出來的斷點都不同，系列地圖沒辦法對 |

地圖學者 Mark Monmonier 在 2005 年的[〈Lying with Maps〉](https://projecteuclid.org/journals/statistical-science/volume-20/issue-3/Lying-with-Maps/10.1214/088342305000000241.pdf)用美國 2000 年各州粗出生率示範。等距版把出生率特別高的猶他州和德州凸顯出來。分位數版則把每千人 15.8 以上的州全塞進最深那一級，猶他州比別州高很多這件事就看不到了。他也指出另一個陷阱：亞利桑那州 17.5、德州 17.8，幾乎一樣，卻可能被切進不同級。

他的結論是：軟體給的預設大多是「五級等距或五級分位數」，而分組方法通常比分幾級更麻煩。演算法也會錯過兩種人一看就懂的斷點：全國平均，讓讀者知道哪些州高於全國；以及變化率地圖上的零，分開增加和減少。同一份出生率資料，他還畫了兩張故意偏向一邊的版本。一張把將近四分之三的州放進最低級，看起來生育率低得危險；另一張把大半個國家塗成黑色，看起來高得嚇人。兩張都沒有改任何數字。

台灣空污那兩張圖是同一件事。AQI 和 WHO 的斷點都有來源，只是回答不同的問題。AQI 的級別對應今天能不能照常在戶外活動，WHO 指引值對應長期下來對健康的影響。斷點本身沒有對錯，錯在讀者不知道兩張圖用的是哪一套。所以回到「該信哪一張」：要決定今天出門、運動要不要調整，看 AQI；想知道長期對健康的影響，看 WHO 指引值，但要拿同樣時間長度的平均去比，例如 24 小時平均對 24 小時指引值，不是拿小時值去套。

## 哪一種切法最好讀

[Brewer 與 Pickle 2002 年的實驗](https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/1/84355/files/2024/05/Brewer-Pickle_2002_Epi-Choropleth-Classing_Annals.pdf)是這個題目最常被引用的讀者實驗。他們用九組美國死亡率地圖比較七種分級方法，請 56 位受試者回答一般讀圖題。題目像是某個地區落在哪一級、哪個區域比較高、一系列圖裡哪個時期下降最多。

結果，分位數的答對率最高，約 76%；自然斷點和作者改良過的等距（極端值另成一級，其餘等分）約 70%。作者的結論是，費工的最佳化演算法在這類一般讀圖題上，沒有比簡單的分位數更好。

這個結果有它的範圍：資料是流行病學的比率，地圖是一系列一起看，題目是一般讀圖題。Monmonier 在出生率例子裡偏好等距，因為他要讀者看到猶他州那個極端值。兩邊沒有矛盾，答案取決於你要讀者做什麼判斷：

- 讀者要看「哪些地區相對高、相對低」，沒有現成的門檻：分位數。
- 讀者要找出極端值：先看數線，極端值自己一級，或用等距。
- 讀者要知道「超過標準了沒」：用那個標準當斷點，例如 AQI 級距、法定上限、全國平均。

讀者該做什麼判斷，比圖型更早決定，這件事在系列[〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉](/posts/design/2026-12-10-infographic-task-before-form)談過；選分級方法，也是在回答讀者要做什麼判斷。

## 兩張地圖能不能直接比

不能，除非圖例一樣。

Jochen Schiewe 2019 年和德新社（dpa）、《明鏡》線上版合作做了一個 [260 人的線上實驗](https://link.springer.com/article/10.1007/s42489-019-00026-y)。其中一題給兩張沒有圖例的地圖，用的是不同的分級，問哪一張的平均值比較大。嚴格來說，正確答案是「無法判斷」，因為不知道兩張的斷點。選這個答案的人只有 3.8%，93.1% 選了整體看起來比較深的那一張。

換句話說，讀者幾乎不會去懷疑分級，會直接把「比較深」讀成「比較多」。網路上那張空污對照圖之所以有說服力，就是靠這個反應：左邊比較紫，所以左邊比較糟。

把圖例對齊就能改善。Brewer 與 Pickle 的實驗第二部分，讓同一系列的地圖共用一套圖例。需要比較兩張圖的題目，答對率從 43% 升到 72%；只看單張圖的題目則沒有差別。所以共用圖例幫的是比較，不是單張圖的讀法。

這有一個實際的代價。共用圖例的斷點要涵蓋整個系列的範圍，單看某一年的時候，可能大半地區都擠在同一級。這是值得付的代價：讀者看系列地圖，通常就是為了比較。真的需要看清某一年的細節，另外畫一張單年圖，並在圖說寫明圖例不同。

## 斷點以外：彙總方式也會改顏色

空污那個例子還有第二層：小時值和日平均。即使斷點相同，取哪段時間的值、怎麼把測站的數字變成一塊區域的顏色，也會改變地圖。

2016 年 11 月，[三立新聞報導](https://www.setn.com/news/199264)台中民眾發現，同一時間環保署的監測是綠燈、黃燈，手機 App 卻是紅燈甚至紫爆。原因是環保署在台中有 5 個測站，用移動平均；台中市環保局有 16 個測站加 232 個空氣盒子，用即時值。站點多、時間短，就比較容易抓到局部的高值。

地震報告也有同樣的取捨。中央氣象局（現為中央氣象署）2020 年的[媒體說明會簡報](https://www.cwa.gov.tw/V8/C/P/conference/2020data/course_media2.pdf)寫明了地震報告怎麼列各地最大震度。每個縣市只列兩個測站：縣市政府所在地，以及區域內震度最大的一站。縣市欄位上的那個數字，是「最大值」，不是「全縣大多數地方」。氣象局 2019 年[宣布震度新制](https://www.cwa.gov.tw/Data/service/Newsbb/CH/1081218earthquakepress.pdf)時也提到，地震站越來越密，舊的算法在小規模地震時容易算出高震度，但那個高震度只出現在局部、時間很短。新制把 5 級、6 級拆成弱和強，並改了 5 級以上的算法，讓震度和災情更對得上。

這三個例子都沒有人作假。彙總規則是一個編輯決定，跟斷點一樣，會直接改變讀者看到的顏色，所以要跟斷點一起寫在圖上。

## 交圖前的分級檢查

1. **先畫數線。** 把所有地區的值排在一條橫軸上，每個地區一個點。Monmonier 說，想把資料完整攤給讀者看、不藏東西的製圖者，這一步「必做」：它會讓你看到極端值、擠在一起的群，以及差一點就被切開的兩個值。試算表做一張只有一列的散佈圖就可以。
2. **找有意義的斷點。** 有法定標準（AQI 級距、管制值）、平均或零的，直接用，並在圖例旁寫出來源，例如「依環境部 AQI」。沒有的話，用分位數當起點，再對照數線調整，別讓幾乎一樣的值被切開。
3. **系列地圖鎖定一套斷點。** 同一個指標的多年份地圖並排時，所有圖共用同一套斷點和圖例。工具預設會替每張圖各自重算，要改成手動輸入的固定值，例如 [Datawrapper 的分段色階](https://www.datawrapper.de/docs/how-to-customize-stepped-color-scales)選「Custom」。
4. **圖說寫彙總方式。** 一句就好：「PM2.5 小時值」「日平均」「各縣市取最大測站」。
5. **深色代表多。** 色階用單一色相、由淺到深，選色方法見[〈[配色的五個決定：顏色數量、強調色、數值色階、色盲與聯想色](/posts/design/2026-12-10-infographic-color-decisions)〉](/posts/design/2026-12-10-infographic-color-decisions)。圖例放在哪、要不要改成直接標註，見[〈[字放哪裡：直接標註、圖例、指引線與標註量](/posts/design/2026-12-10-infographic-annotation-legends)〉](/posts/design/2026-12-10-infographic-annotation-legends)。
6. **讀別人的地圖時反過來做。** 看到兩張顏色差很多的地圖，先找圖例，把兩張的斷點抄在同一條數線上，再比顏色。

Monmonier 在同一篇文章裡建議，網路上的互動地圖可以讓讀者自己拖動斷點，並附上數線。這樣讀者得自己判斷，我會把它當成給想深入看資料的人的附加版本，新聞圖本身仍給一套固定、寫明來源的斷點。他整本書的論點，系列之後會在〈Monmonier《How to Lie with Maps》〉導讀。

## 自我檢查

**一、** 你要畫一張全台各縣市的 PM2.5 年平均地圖，讀者是一般民眾，想知道自己住的地方空氣好不好。斷點該怎麼選？

<details>
<summary>參考答案</summary>

讀者要判斷的是「好不好」，所以用有來源的門檻當斷點，例如環境部的空氣品質標準或 WHO 年平均指引值，並在圖例寫明用的是哪一套。用分位數會讓「最差的五分之一」永遠是深色，就算全台都已經低於標準也一樣。

</details>

**二、** 同事做了 2015、2020、2025 三張失業率地圖，每張都用軟體預設的五級自然斷點，結論寫「失業問題越來越集中在東部」。哪裡有問題？

<details>
<summary>參考答案</summary>

三張圖的斷點各自計算，同一個顏色在不同年代表不同的數值，深淺不能直接比。改成三張共用一套固定斷點與圖例，再看東部是不是真的越來越深。

</details>

**三、** 地震報告上某縣顯示震度 5 弱，你的家人住在同一縣的另一頭，該怎麼解讀？

<details>
<summary>參考答案</summary>

縣市欄位只列縣市政府所在地和區域內震度最大的一個測站，5 弱是那個測站的值，不代表全縣都是 5 弱。家人那頭可能搖得比較小，打電話問之前，不要先用那一格推斷他們的狀況。

</details>

## 參考資料

- [MyGoPen：網傳世衛紫爆的空氣品質地圖？環境部預報自打嘴巴？指標計算方式詳解（2025）](https://www.mygopen.com/2025/05/AQI.html)
- [WHO global air quality guidelines（2021），Table 3.26：2021 AQG levels](https://www.ncbi.nlm.nih.gov/books/NBK574591/table/ch3.tab26/)
- [Monmonier, M. (2005). Lying with Maps. *Statistical Science*, 20(3), 215–222](https://projecteuclid.org/journals/statistical-science/volume-20/issue-3/Lying-with-Maps/10.1214/088342305000000241.pdf)
- [Brewer, C. A., & Pickle, L. (2002). Evaluation of Methods for Classifying Epidemiological Data on Choropleth Maps in Series. *Annals of the Association of American Geographers*, 92(4), 662–681](https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/1/84355/files/2024/05/Brewer-Pickle_2002_Epi-Choropleth-Classing_Annals.pdf)
- [Schiewe, J. (2019). Empirical Studies on the Visual Perception of Spatial Patterns in Choropleth Maps. *KN – Journal of Cartography and Geographic Information*, 69, 217–228](https://link.springer.com/article/10.1007/s42489-019-00026-y)
- [Datawrapper Docs: How to customize stepped color scales](https://www.datawrapper.de/docs/how-to-customize-stepped-color-scales)
- [三立新聞：環保署、APP 空汙監測大不同（2016）](https://www.setn.com/news/199264)
- [中央氣象局：地震與防災，109 年媒體說明會簡報（2020）](https://www.cwa.gov.tw/V8/C/P/conference/2020data/course_media2.pdf)
- [中央氣象局新聞稿：震度新分級 應變更實用（2019）](https://www.cwa.gov.tw/Data/service/Newsbb/CH/1081218earthquakepress.pdf)
