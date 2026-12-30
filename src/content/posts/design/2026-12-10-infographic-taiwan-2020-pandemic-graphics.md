---
title: "總柴與口罩地圖有效嗎：2020 年台灣防疫圖卡的讚數、分享數、搶購量與理解，各有什麼證據"
date: 2026-12-10
category: design
type: deep-dive
tags: [infographic, visualization, reading-guide, taiwan, communication, health]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 68
tldr: "衛福部臉書 925 則防疫貼文裡，配動物圖（多半是柴犬總柴）的貼文讚數顯著多於純文字，分享數卻沒有差別；口罩地圖用得多的區域搶購減少，但效果只在大學畢業率高的區域看得到；可愛圖有沒有讓人更懂防疫知識，沒有研究直接量過。做防疫圖卡或資料地圖前，先寫下要的是讚、理解還是行為，再挑對應的量法。"
description: "2020 年台灣防疫溝通的三件代表作：衛福部的柴犬總柴、口罩實名制後的口罩地圖、唐鳳講的 humor over rumor。依日期重建 2 月兩週內發生的事，再逐一對照證據：Lien & Wu 2021 的讚數與分享數、Shibuya 等人 2022 的搶購分析與教育程度差異、疾管署動漫風宣導的眼動研究、2022 年 Omicron 期的圖卡內容分析，以及藥局號碼牌讓地圖數字失準的經過。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-taiwan-2020-pandemic-graphics-en)

2020 年 2 月，台灣同時出現兩種後來被全世界拿來當範例的防疫溝通。一種是衛福部臉書上的柴犬「總柴」，用小編自家狗狗的照片配上洗手、保持距離的提醒。另一種是口罩地圖：口罩改成實名制後，健保署把每間藥局的即時庫存開放出來，民間工程師幾週內做出上百個查詢應用，多數有地圖。

唐鳳在國際場合反覆講這段故事。2026 年 2 月一場談台灣國際參與的演講裡，她說柴犬梗圖的那種幽默「[pre-bunked the tension and polarization around mask use](https://archive.tw/speech/635015)」，也就是在口罩爭議變成對立之前就先化解掉了。她把這套做法叫作「humor over rumor」（用幽默壓過謠言）。口罩地圖則被當成開放資料加公民科技的成功案例。

這些說法有多少證據？證據量的又是什麼？下面先把 2 月那兩週發生的事照日期講清楚。接著一項一項看，研究量到的是讚數、分享數、搶購量，還是讀者有沒有看懂。讀完你應該能分清楚互動數、態度、理解、行為這四種成效各要用什麼證明。下次做可愛圖卡之前，你也會先問一句：這隻狗會不會把讀者的眼睛從重點搶走？

## 2020 年 2 月的兩週：從超商地圖到藥局地圖

口罩地圖不是政府先做、民間跟上，順序剛好相反。

**2 月 2 日（週日）**，台南工程師吳展瑋（Howard）上線「超商口罩現況回報地圖」。民眾可以回報全台一萬多家超商的口罩存貨，紅色售完、黃色量少、綠色充足。他在[天下〈未來城市〉的專訪](https://futurecity.cw.com.tw/article/1239)裡說，起因是看到親友群組不斷轉傳「這家賣完了、那家剛進貨」。地圖上線 6 小時點擊超過 50 萬次，Google 地圖 API 的帳單約 2 萬美元（Google 事後免除）。

**2 月 3 日**，中央流行疫情指揮中心[宣布口罩販售實名制](https://www.cdc.gov.tw/Bulletin/Detail/4SQmkbT4pXkirVMKhzySKA?typeid=9)。超商隔天起停售，改由全台健保特約藥局販售，憑健保卡 7 天買 2 片，依身分證末碼單雙號分日購買。吳展瑋的地圖因此活不到 60 小時。

**2 月 4 日**，唐鳳在 g0v 零時政府的 Slack 宣布藥局端同意釋出即時存貨資料。同一天晚上，台南的江明宗（kiang）在 GitHub 開了[藥局口罩採購地圖](https://github.com/kiang/pharmacies)的專案。

**2 月 6 日**，實名制上路，健保署的[防疫口罩管控系統](https://covid19.mohw.gov.tw/ch/cp-4822-53563-205.html)上線，各藥局的口罩庫存同步放上政府開放資料平台。江明宗在[上線後記](https://k.olc.tw/2020/02/%e8%97%a5%e5%b1%80%e5%8f%a3%e7%bd%a9%e6%8e%a1%e8%b3%bc%e5%9c%b0%e5%9c%96%e4%b8%8a%e7%b7%9a%e5%be%8c%e8%a8%98/)寫，他的地圖當天有超過 42 萬人造訪。g0v 社群在[口罩供需資訊平台](https://g0v.hackmd.io/@kiang/mask-info)共筆上整理各家做出的應用。

**2 月 11 日、15 日**，健保署兩度發新聞稿處理同一個問題：地圖上的數字和藥局現場對不起來（下一節細講）。

```diagram
title: 2020 年 2 月，口罩地圖兩週內的變化
desc: 2 月 2 日民間超商口罩地圖上線；2 月 3 日宣布實名制，超商隔天停售；2 月 6 日實名制上路，藥局即時庫存開放，民間藥局地圖當天超過 42 萬人造訪；2 月 11 日健保署讓藥局填開賣時間；2 月 15 日健保署承認號碼牌讓地圖數字與現場不符。
caption: 日期依指揮中心、健保署新聞稿、天下專訪與江明宗自述。
---
<svg viewBox="0 0 780 276">
  <path class="dg-axis" d="M36 124H744"/>
  <path class="dg-axis" d="M60 124V130M160 124V130M260 124V130M360 124V130M460 124V130M560 124V130M660 124V130"/>
  <text class="dg-small" x="60" y="144" text-anchor="middle" dominant-baseline="central">2</text>
  <text class="dg-small" x="160" y="144" text-anchor="middle" dominant-baseline="central">4</text>
  <text class="dg-small" x="260" y="144" text-anchor="middle" dominant-baseline="central">6</text>
  <text class="dg-small" x="360" y="144" text-anchor="middle" dominant-baseline="central">8</text>
  <text class="dg-small" x="460" y="144" text-anchor="middle" dominant-baseline="central">10</text>
  <text class="dg-small" x="560" y="144" text-anchor="middle" dominant-baseline="central">12</text>
  <text class="dg-small" x="660" y="144" text-anchor="middle" dominant-baseline="central">14</text>
  <text class="dg-small" x="752" y="124" dominant-baseline="central">日</text>
  <rect class="dg-band" x="60" y="236" width="100" height="24"/>
  <text class="dg-small" x="110" y="248" text-anchor="middle" dominant-baseline="central">超商地圖</text>
  <rect class="dg-band dg-band--accent" x="260" y="236" width="460" height="24"/>
  <text class="dg-small" x="490" y="248" text-anchor="middle" dominant-baseline="central">藥局實名制＋開放庫存資料</text>
  <g>
    <line class="dg-rule" x1="60" y1="76" x2="60" y2="118"/>
    <circle class="dg-dot" cx="60" cy="124" r="4"/>
    <text class="dg-label" x="60" y="40" text-anchor="middle" dominant-baseline="central">超商地圖</text>
    <text class="dg-sub" x="60" y="62" text-anchor="middle" dominant-baseline="central">民間回報</text>
  </g>
  <g>
    <line class="dg-rule" x1="110" y1="130" x2="110" y2="172"/>
    <circle class="dg-dot" cx="110" cy="124" r="4"/>
    <text class="dg-label" x="110" y="186" text-anchor="middle" dominant-baseline="central">宣布實名制</text>
    <text class="dg-sub" x="110" y="208" text-anchor="middle" dominant-baseline="central">超商隔天停售</text>
  </g>
  <g>
    <line class="dg-rule" x1="260" y1="76" x2="260" y2="118"/>
    <circle class="dg-dot dg-dot--accent" cx="260" cy="124" r="6"/>
    <text class="dg-label" x="260" y="40" text-anchor="middle" dominant-baseline="central">實名制上路</text>
    <text class="dg-sub" x="260" y="62" text-anchor="middle" dominant-baseline="central">庫存資料開放</text>
  </g>
  <g>
    <line class="dg-rule" x1="510" y1="130" x2="510" y2="172"/>
    <circle class="dg-dot" cx="510" cy="124" r="4"/>
    <text class="dg-label" x="510" y="186" text-anchor="middle" dominant-baseline="central">加開賣時間</text>
    <text class="dg-sub" x="510" y="208" text-anchor="middle" dominant-baseline="central">藥局自填</text>
  </g>
  <g>
    <line class="dg-rule" x1="710" y1="76" x2="710" y2="118"/>
    <circle class="dg-dot dg-dot--accent" cx="710" cy="124" r="6"/>
    <text class="dg-label" x="710" y="40" text-anchor="middle" dominant-baseline="central">承認數字不符</text>
    <text class="dg-sub" x="710" y="62" text-anchor="middle" dominant-baseline="central">號碼牌問題</text>
  </g>
</svg>
```

總柴差不多在同一時間出現。2 月初衛福部臉書貼出[柴犬示範「正確洗手時機」](https://www.cna.com.tw/news/ahel/202002050176.aspx)的圖文，中央社 2 月 5 日報導時，這兩則柴犬貼文各有三千到五千個讚。三立新聞 4 月[報導](https://www.setn.com/news/725592)：狗是臉書小編自己養的，名字取「總裁」的諧音。風傳媒引述衛福部幕僚，[用自家寵物是因為「比較沒有版權爭議」](https://www.storm.mg/article/2496529)。6 月 7 日是指揮中心最後一場每日記者會。會後播了一支部長陳時中[抱著總柴的宣導短片](https://www.cna.com.tw/news/ahel/202006070126.aspx)，網友這才發現總柴是真的狗，不是布偶。

## 讚數有差，分享數沒差

總柴被稱讚的證據，最常被引用的是 Lien 與 Wu 2021 年發表在《Global Health Promotion》的[〈Affective communication〉](https://pmc.ncbi.nlm.nih.gov/articles/PMC8127018/)。作者收集衛福部臉書 2019 年 12 月到 2020 年 5 月的貼文，挑出 925 則和疫情有關的。作者依內容與圖片形式分類，再比較各類平均拿到幾個讚、幾次分享。

圖片形式的分布是這樣：44% 是純文字卡，28.5% 配動物圖（264 則裡 263 則是柴犬），其餘是照片、漫畫和影片。

結果分成兩半：

- **讚數**：各種圖片形式的平均讚數有顯著差異。照片（例如第一線醫護與官員）最高，配動物圖的貼文讚數顯著高於純文字，平均約 1.1 萬對 7 千。
- **分享數**：各種形式之間沒有差異。論文表 4 的 p 值是 0.81，意思是就算各形式的平均分享數其實一樣，光靠碰巧也很容易看到這麼大的差別，所以不能說誰比較會被分享。

可是同一篇論文的討論段寫：「COVID-19 posts containing text paired with images of cute dogs were more likely to be liked and shared」，配可愛狗狗的貼文比較容易被按讚和分享。後半句，自己的表格並不支持。

更重要的是量了什麼。這份研究只有讚數和分享數。作者在限制段也寫，讚和分享只能估計訊息傳播的範圍，實際傳到誰手上要另外研究；留言內容也沒分析。讀者看完有沒有記住洗手時機、有沒有照做，這份資料沒有量。它也是觀察資料：配柴犬的貼文和純文字卡，主題、發文時間本來就不同，讚數差異不能全算在狗頭上。

## 口罩地圖減少搶購，但只在大學畢業率高的區域

口罩地圖的行為證據來自 Shibuya 等人 2022 年在《Scientific Reports》發表的[〈Do open data impact citizens' behavior?〉](https://pmc.ncbi.nlm.nih.gov/articles/PMC9584957/)。作者寫，在這之前，口罩地圖的成功只見於新聞報導，沒有科學研究檢驗過。

他們沒辦法回到 2 月搶購最兇的時候，選的是另一個時間點：**4 月 9 日政府放寬購買上限**。放寬當天起，全台賣出的口罩量暴增。研究比較 1,658 家藥局在放寬前約兩週、放寬後一週的每戶每日售出量。口罩地圖網站的 Google Analytics 流量拿來把 55 個行政區分成「地圖用得多」和「用得少或沒用」兩組。

整體結果：地圖用得多的區域，放寬後的每戶每日售出量比另一組少約 2 片。放寬上限後一下子多買的部分，作者視為搶購；地圖用得多的區域多買得少，所以解讀為搶購減少。研究看的是售出量，沒有問買的人為什麼買。

再細分就不一樣了。研究把大學畢業率排在所有樣本區域前四分之一的叫「高教育區」，其餘叫「低教育區」：

- 高教育區裡，地圖用得多的地方，搶購量仍然較少。
- 低教育區裡，看不出地圖有任何效果。
- 研究用兩種門檻來劃分「地圖用得多」。換一種統計方法（先把條件相近的區域配對再比較）時，其中一種門檻下，全部藥局一起算的效果就不顯著了，只剩高教育區的效果還在。

作者自己的結論是：「such open-data-based countermeasures did not equally impact every citizen」，開放資料的對策，效果沒有平均落在每個人身上，差別主要在教育程度。他們提出兩個可能解釋：教育程度高的人比較能在家工作，本來就不急著買；或者他們比較習慣用數位工具做決定。哪一個才對，這份資料分不出來。

這篇研究還有兩個要知道的限制。第一，它看的是區域平均，不知道是誰用了地圖、誰去買了口罩。第二，論文的個案描述把研究用的藥局地圖寫成吳展瑋與唐鳳做的。依 GitHub 專案紀錄與江明宗本人的文章，藥局地圖是江明宗做的，吳展瑋做的是更早的超商地圖。資料來源（好想工作室提供的流量紀錄）不受影響，但轉述這篇論文時別照抄這一句。

## 地圖上的數字，讀者讀成另一件事

口罩地圖還有一個比較少人講的「看懂」問題，而且有當事人的一手紀錄。

江明宗在[上線後記](https://k.olc.tw/2020/02/%e8%97%a5%e5%b1%80%e5%8f%a3%e7%bd%a9%e6%8e%a1%e8%b3%bc%e5%9c%b0%e5%9c%96%e4%b8%8a%e7%b7%9a%e5%be%8c%e8%a8%98/)裡記下 2 月 6 日那天的經過。中午開始有民眾反映地圖不準：地圖上明明還有庫存，到了藥局卻貼著「售完」。原因是很多藥局先發號碼牌，號碼牌發完就算賣完，但口罩還沒真的賣出去，系統庫存不會減少。地圖忠實顯示了資料，讀者卻把「系統裡的庫存」讀成「我現在去還買得到」。

同一天上午還有一個例子。資料裡出現醫院，江明宗把它們加進地圖；一小時後醫院來訊息，說那批口罩是醫療用、不對外賣，地圖卻讓大批民眾跑去醫院要買。他立刻把醫院拿掉。

後來的修法都在補「這個數字是什麼意思」：

- g0v 共筆建議所有應用在介面上加註「部分藥局採號碼牌，系統無法顯示已發放數量」與「線上數量僅供參考」。
- 健保署 [2 月 11 日](https://mohw.gov.tw/cp-16-51480-1.html)讓藥局在系統裡填開賣時間，開放給民間地圖顯示。
- 健保署 [2 月 15 日](https://mohw.gov.tw/fp-16-51535-1.html)的新聞稿直接承認，號碼牌的數量「目前無法顯示」，部分數字會和實際情形不符。

這段經過量不到效果，但它說明了一件事：資料地圖做得再快、再好看，讀者還是會用自己的問題去讀它。他想知道「現在去買不買得到」，地圖給的是「系統裡還剩幾片」。兩個答案在大多數時候一樣，偏偏在排隊最多的時候不一樣。

地圖也不是唯一的形式。台北榮總團隊[統計到 3 月中的 110 個口罩查詢應用](https://pmc.ncbi.nlm.nih.gov/articles/PMC7199767/)，只有地圖的占 43%，只有表格的占 37%，其餘多半兩種都有；算上兩種都有的，約六成有地圖。另有兩個語音介面、一個 AR。三分之二是個人開發的。江明宗隔天去問熟識的藥師，藥師說現場排隊的大多是比較年長的人，也有些年輕人說是網路上查到有庫存才來。

## 可愛圖讓人更懂了嗎：沒有直接的研究

總柴有沒有讓人更懂防疫知識，目前沒有研究直接量過。最接近的證據來自另一個宣導，結果並不樂觀。

台北醫學大學 Leach（李澈）2022 年的碩士論文〈[比較台灣大學生傳染病教育的書面和視覺材料的有效性](http://libir.tmu.edu.tw/handle/987654321/62384)〉，測的是疾管署把傳染病畫成動漫雜誌封面人物的宣導。研究讓大學生分別看動漫風圖、疾管署一般宣導圖和純文字，前後各做一次知識與態度問卷，同時用眼動儀記錄視線。依論文摘要：

- 看動漫風圖的人，知識增加得比較少，擔心染病的感覺反而增加。
- 他們看圖的時間比較長，但大部分時間在讀旁邊的字，不是看圖本身。
- 多數人第一眼落在疾病角色的臉上；一般宣導圖沒有這個現象。

這份論文全文沒有公開，樣本數與效果大小只能等全文。它也不是總柴：動漫封面是把病毒畫成角色，總柴是真狗照片配文字。但它看到的現象，和系列前面講的「無關插圖」方向一致：第一眼落在角色臉上，知識也增加得比較少。摘要沒有說這兩件事有沒有被連起來分析，所以只能說方向相同。吸住第一眼的東西，不一定是你要讀者帶走的東西（細節見〈[插畫、隱喻與主視覺](/posts/design/2026-12-10-infographic-illustration-metaphor)〉）。

兩年後的情況也值得對照。政大李例嬛 2022 年的碩士論文〈[緊急公衛危機下的視覺化溝通策略](https://thesis.lib.nccu.edu.tw/detail/7ae38f01139f0fc2ce7e04b993fc8727/)〉分析 Omicron 疫情期間政府公衛粉專的圖卡。摘要的結論有三點。訊息主題「多停留在疫情初期的防疫宣導」；形式上「多以文字卡呈現，缺乏能讓公眾快速理解並提高其風險感知的圖表」；還常用紅字、粗體把注意力引到較不重要的資訊上。2020 年被稱讚的做法，到了 2022 年需要讀者看懂確診趨勢與風險時，沒有跟著換。

## 四種成效，各有什麼證據

把上面的研究對回四種成效（分法見〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉）：

| 成效 | 總柴與防疫圖卡 | 口罩地圖 |
|---|---|---|
| 互動數（讚、分享、點擊） | 讚數顯著較多；分享數沒有差別（Lien & Wu 2021） | 上線當天數十萬人造訪（開發者自述） |
| 態度（安心、信任、擔心） | 沒有直接測量；作者從讚數推論民眾想要安心感。另一個動漫風宣導讓擔心增加（Leach 2022） | 沒有測量 |
| 理解（看完答得對） | 沒有研究；最接近的動漫風宣導讓知識增加較少（Leach 2022） | 沒有研究；號碼牌讓數字被讀錯，有一手紀錄 |
| 行為（照做） | 沒有研究 | 搶購減少，只在高教育區（Shibuya 等人 2022） |

表裡最滿的一列是互動數，最空的是理解。這不是巧合：讚數每則貼文底下都有，誰都看得到；理解要另外設計題目、找人來測，2020 年 2 月沒有人有空做。

「humor over rumor 讓台灣度過疫情」這個說法，所以有一部分是真的、一部分沒被量過。按讚的人確實比較多，這有資料。幽默是否化解了口罩爭議，目前的證據是唐鳳本人的敘述，沒有測量態度或對立程度的研究。同一時期台灣的確診數很低，到 2020 年 5 月底累計 442 例。這種時候任何防疫溝通看起來都像成功，很難把功勞分給哪一張圖卡。

## 為什麼「成功」的版本流傳下來

這個版本好講。一隻柴犬、一張地圖、一句押韻的口號。法新社 2020 年 2 月 17 日的報導（[《台北時報》轉載](https://www.taipeitimes.com/News/taiwan/archives/2020/02/18/2003731193)）已經稱總柴為「spokesdog」（發言犬），說牠的貼文被分享了數十萬次。Lien 與 Wu 後來的統計是，配動物圖的貼文平均每則分享約 630 次，和純文字卡差不多。研究跟上時，用的也是最容易取得的資料：讚數是公開的，口罩售出量是政府的開放資料。最容易量的東西，先被量了，也先被引用。

這不代表那些做法沒用。衛福部粉專疫情貼文的平均讚數，4 月是 1 月的約七倍；口罩地圖在高教育區減少了搶購；民間在一個多月內做出上百個查詢應用。它們的價值是真的，只是證據停在讚數和搶購量，沒有延伸到「大家看懂了」。

一張資訊圖怎樣才算有效？從這個案例看，同一個作品在四種成效上的證據可以落差很大。流傳最廣的那句評價，常常來自最容易量的那一種。

## 做可愛圖卡或資料地圖之前

**做可愛圖卡前，問一句：第一眼會落在哪裡？** 把你的圖給三個人看 3 秒，請他指出第一眼看到什麼。如果答案是角色的臉，不是你要他做的那件事，有兩個改法。把行動那一句放大、放到角色的視線方向；或者讓角色本身做出那個動作（柴犬在洗手，不是柴犬在笑）。

**選一種成效當主要目標，寫在設計稿角落。** 「這張要讓長輩知道 7 天能買 2 片、要帶健保卡」是理解；「這張要讓人轉傳」是互動。兩者要的設計不同，驗收方式也不同。互動看後台數字，理解就要事先寫好兩三題有標準答案的問題，請沒看過的人看完作答。

**做資料地圖前，寫下「這個數字是什麼、不包括什麼」。** 口罩地圖的數字是「系統裡的庫存」，不包括號碼牌，不包括不對外販售的醫院。把這句話寫在地圖上、靠近數字的地方，不是藏在說明頁。今晚可以做的：打開你手上任何一張即時資料的圖表或儀表板，替每個數字寫一行「這個數字回答的是哪個問題」。再找一個會用它做決定的人，問他以為這個數字代表什麼。兩個答案不同的地方，就是要加註的地方。

**補上不看地圖的人。** 口罩地圖的效果集中在高教育區，江明宗問到的藥局，排隊的也多半是長輩。公共資訊做成地圖的同時，留一條不用上網的路：電話、紙本公告、藥局門口的牌子，並在圖上寫出這條路。

## 自我檢查

**情境一：** 主管說：「我們的防疫懶人包上週拿到三千個讚，比上一版多一倍，證明新設計比較好懂。」你會怎麼回？

<details>
<summary>參考答案</summary>

讚數量的是互動，不是理解。衛福部 925 則貼文的研究裡，配柴犬的貼文讚數顯著較多，連分享數都沒有差別，更沒量到讀者懂了什麼。要說「比較好懂」，要另外測：寫三題有標準答案的問題，各找幾個人看新舊兩版作答，比答對率。

</details>

**情境二：** 你在報告裡寫「研究證明台灣的口罩地圖成功減少搶購」。哪裡要改？

<details>
<summary>參考答案</summary>

兩處。第一，效果只在大學畢業率高的區域看得到，低教育區看不出效果，要寫出這個範圍。第二，研究量的是 4 月放寬購買上限後的區域平均售出量，不是 2 月搶購最兇的時候，也不是個人行為。比較準確的寫法是「地圖用得多的高教育區，放寬限購後的售出量較少」。

</details>

**情境三：** 你要替社區做一張「本週疫苗接種站剩餘名額」的地圖，資料來自各站每小時回報。上線前要先確認什麼？

<details>
<summary>參考答案</summary>

先問這個數字和讀者想知道的事是不是同一件事。讀者想知道「我現在去有沒有得打」，資料給的是「上一次回報時的剩餘名額」。中間有沒有現場發號碼牌、預約保留、不對外開放的名額？有的話，像口罩地圖的號碼牌一樣，數字會在最多人去的時候失準。在數字旁寫明回報時間與不包含的項目，並附電話讓不用地圖的人也能查。

</details>

延伸閱讀：資訊圖表四種成效怎麼量，見〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉；放不放插畫的判斷，見〈[插畫、隱喻與主視覺](/posts/design/2026-12-10-infographic-illustration-metaphor)〉；教學文章裡無關趣聞的實驗，見〈[教學文章要不要講用途、放趣聞](/posts/learning/2026-10-14-utility-interest-seductive-details)〉。

## 參考資料

- [Lien, C. Y., & Wu, Y.-H. (2021). Affective communication: a mixed method investigation into COVID-19 outbreak communication using the Taiwanese government Facebook page. Global Health Promotion, 28(2), 56–66](https://pmc.ncbi.nlm.nih.gov/articles/PMC8127018/)
- [Shibuya, Y., Lai, C.-M., Hamm, A., Takagi, S., & Sekimoto, Y. (2022). Do open data impact citizens' behavior? Assessing face mask panic buying behaviors during the Covid-19 pandemic. Scientific Reports, 12, 17607](https://pmc.ncbi.nlm.nih.gov/articles/PMC9584957/)
- [Yuan, E. J., et al. (2020). Where to buy face masks? Survey of applications using Taiwan's open data in the time of coronavirus disease 2019. Journal of the Chinese Medical Association, 83(6), 557–560](https://pmc.ncbi.nlm.nih.gov/articles/PMC7199767/)
- [Leach, A. C.（李澈）(2022). 比較台灣大學生傳染病教育的書面和視覺材料的有效性。臺北醫學大學碩士論文（摘要）](http://libir.tmu.edu.tw/handle/987654321/62384)
- [李例嬛 (2022). 緊急公衛危機下的視覺化溝通策略：以 2022 年台灣 Omicron 變異株事件為例。政治大學碩士論文（摘要與目次）](https://thesis.lib.nccu.edu.tw/detail/7ae38f01139f0fc2ce7e04b993fc8727/)
- [衛福部疾病管制署（2020-02-03）。口罩販售實名制 2 月 6 日上路，民眾可持健保卡購買](https://www.cdc.gov.tw/Bulletin/Detail/4SQmkbT4pXkirVMKhzySKA?typeid=9)
- [衛福部（2020-02-06）。行政院唐鳳政務委員邀集民間社群透過健保署 open data 資料產製「防疫口罩查詢」應用平臺](https://covid19.mohw.gov.tw/ch/cp-4822-53563-205.html)
- [衛福部（2020-02-12）。口罩實名制系統升級 藥師查詢更便利](https://mohw.gov.tw/cp-16-51480-1.html)
- [衛福部（2020-02-15）。部分健保特約藥局不賣口罩，請民眾電話查詢](https://mohw.gov.tw/fp-16-51535-1.html)
- [江明宗（2020-02-06）。藥局口罩採購地圖上線](https://k.olc.tw/2020/02/%e8%97%a5%e5%b1%80%e5%8f%a3%e7%bd%a9%e6%8e%a1%e8%b3%bc%e5%9c%b0%e5%9c%96%e4%b8%8a%e7%b7%9a/)
- [江明宗（2020-02-07）。藥局口罩採購地圖上線後記](https://k.olc.tw/2020/02/%e8%97%a5%e5%b1%80%e5%8f%a3%e7%bd%a9%e6%8e%a1%e8%b3%bc%e5%9c%b0%e5%9c%96%e4%b8%8a%e7%b7%9a%e5%be%8c%e8%a8%98/)
- [kiang/pharmacies（GitHub，藥局口罩採購地圖原始碼）](https://github.com/kiang/pharmacies)
- [g0v 口罩供需資訊平台共筆](https://g0v.hackmd.io/@kiang/mask-info)
- [天下〈未來城市〉（2020-02-04）。自製「超商口罩地圖」的工程師：地圖上線 6 小時，我收到 60 萬 Google 帳單](https://futurecity.cw.com.tw/article/1239)
- [法新社 Amber Wang（2020-02-17）。Virus outbreak: Mascots embraced for virus prevention campaign（《台北時報》轉載）](https://www.taipeitimes.com/News/taiwan/archives/2020/02/18/2003731193)
- [中央社（2020-02-05）。衛福部宣導正確洗手時機 超萌柴犬親身示範](https://www.cna.com.tw/news/ahel/202002050176.aspx)
- [風傳媒／新新聞（2020-04-09）。蘇揆帶起風潮，公部門忙著找小編](https://www.storm.mg/article/2496529)
- [三立新聞（2020-04-14）。防疫宣導拚創意！衛福部「總柴」親上陣](https://www.setn.com/news/725592)
- [中央社（2020-06-07）。衛福部總柴是真的 與陳時中合拍影片引討論](https://www.cna.com.tw/news/ahel/202006070126.aspx)
- [唐鳳 SayIt 逐字稿（2026-02-02）。Invisible Nation: Why Taiwan must be included in International Organizations，第 635015 段](https://archive.tw/speech/635015)
- [唐鳳 SayIt 逐字稿（2026-02-25）。Interview with Julien Devaureix，第 636368 段](https://archive.tw/speech/636368)
- [被點開、被記住、被看懂是三件事（本系列）](/posts/design/2026-12-10-infographic-click-remember-understand)
- [插畫、隱喻與主視覺（本系列）](/posts/design/2026-12-10-infographic-illustration-metaphor)
