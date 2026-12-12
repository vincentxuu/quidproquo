---
title: "Rosling 的動畫氣泡圖，觀眾看懂了嗎：TED 2006 演講、Robertson 2008 實驗與 2025 年資料影片重測"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, animation, paper-reading]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 85
tldr: "Robertson 2008 年把 Rosling 的動畫氣泡圖拿去考受試者：簡報時動畫最快、最好玩，但不論簡報或分析，每個國家各畫一張小圖並排的小倍數圖都比動畫答得準；2025 年加了旁白和逐步提示的資料影片，理解分數也沒贏過靜態圖。要讓觀眾跟著講者的故事走，用動畫並事先說要看哪顆泡泡；要讓讀者自己比較、找答案，播完停在畫出軌跡的靜態圖。"
description: "導讀 Hans Rosling 2006 年 TED 演講〈The best stats you've ever seen〉與 Gapminder 的動畫氣泡圖：Rosling 在台上做了哪幾件事，Robertson 等人 2008 年（2018 年獲 IEEE VIS 十年經典論文獎）怎麼比較動畫、軌跡疊圖與小倍數圖，2019 年手機版重做與 2025 年 CHI 資料影片實驗的結果，以及一段資料該做成動畫、分格還是靜態圖的判斷。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-rosling-bubbles-en)

2006 年 2 月，瑞典醫師 Hans Rosling 在 TED 講了〈[The best stats you've ever seen](https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen)〉。螢幕上每個國家是一顆泡泡，橫軸是每位婦女生幾個小孩，縱軸是平均壽命，泡泡大小是人口。他按下播放，幾十年的聯合國統計在不到一分鐘內跑完，他像體育主播一樣在旁邊喊：「中國在這裡，往健康變好的方向走。」這支演講在 TED 官網的觀看次數超過 1,600 萬（2026 年 12 月），常被當成資料視覺化的代表作。

這篇要回答的是：觀眾真的看懂了嗎？演講現場沒有人量過。2008 年，微軟研究院的 George Robertson 等人把這種動畫氣泡圖拿去考受試者。這篇論文〈[Effectiveness of Animation in Trend Visualization](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/tvcg2008-trendvis.pdf)〉十年後拿到 IEEE VIS 的[十年經典論文獎](https://ieeevis.org/year/2026/info/history/test-of-time-awards/)。後來又有 2019 年的手機版重做和 2025 年的資料影片實驗。Rosling 對世界衛生與貧窮的論點本身不在這篇的範圍，只看他用的圖和講法。

讀完你應該能替一段會隨時間變化的資料做決定：做成動畫、拆成一格一格的小圖（研究裡叫小倍數圖：每個國家各畫一張座標相同的小圖並排），還是一張靜態圖。你也會知道 Rosling 那種「好看的演出」，大半是講者撐起來的。

## 一張會動的泡泡圖，和它要證明的事

這套軟體叫 Trendalyzer，根據 Robertson 的論文，是 Hans、Ola 與 Anna Rosling 三人在 2003 年做的。三人 2005 年在斯德哥爾摩成立 [Gapminder 基金會](https://www.gapminder.org/about/about-gapminder/history/)，名字取自倫敦地鐵的廣播「Mind the gap」。2007 年 Google 買下 Trendalyzer，團隊搬到加州總部；今天 Gapminder 官網上的 [Gapminder Tools](https://www.gapminder.org/tools/) 還是免費的同一種泡泡圖。

圖的編碼很簡單：橫軸、縱軸各放一個指標，泡泡大小放人口，顏色分地區，然後讓時間往前走。時間不在任何一個軸上，而是用「動」來表示。

Rosling 在演講裡講得很清楚他要證明什麼。他先在卡羅林斯卡醫學院考學生，五組國家比兒童死亡率，學生平均答對 1.8 題，比隨便猜還差。他的結論是：「The problem for me was not ignorance; it was preconceived ideas.」問題不在不知道，而在先入為主。學生腦中的世界還是「我們」和「他們」兩群：西方是長壽、小家庭，第三世界是短命、大家庭。這張動畫要打破的就是這個二分法：1962 年確實分成兩群，播到今天，大多數國家都移進了「長壽、小家庭」那個角落。

他也知道統計學家會反對。演講快結束時他說，統計學家不喜歡這種圖，認為要用統計分析方法才看得到現實。他的回答是：「But this is hypothesis-generating.」這張圖是用來產生問題的，不是用來下結論的。

```youtube
url: https://www.youtube.com/watch?v=hVimVzgtD6w
title: Hans Rosling〈The best stats you've ever seen〉TED 2006
```

## Rosling 在台上做了哪幾件事

照著 [TED 官網的逐字稿](https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen/transcript)重看一次，會發現泡泡會動只是其中一件事。他按下播放之前和播放當中，做了這幾件事：

- **先問問題，再播放。** 播之前他問：「學生說得對嗎？還是兩種國家？還是開發中國家家庭變小了？」觀眾帶著一個是非題看動畫，只要看泡泡往哪個角落去。
- **邊播邊指名。** 「看到了嗎？中國在這裡」「綠色的拉丁美洲國家正往小家庭移動」「80 年代孟加拉還跟非洲國家在一起」。觀眾不必自己在上百顆泡泡裡找，他說哪一顆，大家就看哪一顆。
- **一次只比兩三個國家。** 美國對越南，南韓對巴西和烏干達，其他國家只當背景。
- **把平均拆開。** 撒哈拉以南非洲先是一顆大泡泡，他按一下就「爆開」成各國；再把烏干達拆成五個所得組別，讓觀眾看到國家平均底下的差距。
- **要比速度時，改用軌跡。** 比較南韓和巴西的發展速度時，他把時間倒回 1960 年，說「we put trails on them」，再播一次。泡泡一邊移動一邊留下走過的路線，播完畫面上就是兩條可以直接比長短、比方向的路徑。

最後一點值得多看一眼：Rosling 自己在需要比較的時候，也讓畫面最後停在一張畫出軌跡的圖。Robertson 的實驗要測的，正好就是「動畫」和「畫出軌跡的靜態圖」之間的選擇。

## Robertson 2008：把觀眾換成受試者

Robertson 和微軟的同事、Georgia Tech 的 John Stasko 在做預備實驗時就發現：簡報用的動畫，關鍵是旁邊有一位講者，說資料在做什麼、指出重點。分析的時候沒有講者，分析者不知道該看哪裡，只能一遍遍重播，等什麼東西跳出來。

所以他們比較三種畫法，各在兩種用途下測：

| 畫法 | 長什麼樣 |
|---|---|
| 動畫 | 仿 Trendalyzer，10 秒播完 25 年，可以暫停、拖時間軸、點選國家看軌跡 |
| 軌跡疊圖（traces） | 把每個國家每一年的泡泡全畫在同一張圖上連成線，越早越透明 |
| 小倍數圖（small multiples） | 每個國家各畫一張同樣座標的小圖並排，依洲分組；泡泡由小到大表示時間方向 |

資料是聯合國的各國統計，分成小、大兩組國家。題目照 Rosling 演講裡的問題改寫，例如「選出兩個能源消耗明顯下降的國家」「哪一洲的人均 GDP 變化最少」。兩種用途各找 18 人：

- **分析組**：每人自己操作，動畫想重播幾次都可以。
- **簡報組**：六人一組看投影，模擬聽演講。講者先描述一個相關但不同的趨勢，邊播邊標出相關國家；接著把動畫倒回開頭、說出題目，不選任何國家再播第二次。作答時畫面停在最後一年，不能重播。

## 結果：最快、最好玩，也比較容易錯

整體正確率只有 65%，作者承認題目比預想的難。三件事最清楚：

- **準確度：小倍數圖贏動畫。** 簡報和分析兩組合起來看，小倍數圖的正確率明顯高於動畫；軌跡疊圖夾在中間，和兩邊都分不出差別。
- **速度看用途。** 簡報時動畫最快，平均約 16 秒答完一題，另外兩種要 25 秒以上。分析時反過來，動畫最慢，平均 83 秒，因為大家一直重播；重播了這麼多次，正確率也沒有比簡報組高。
- **喜好：動畫最好玩。** 「我覺得這個畫法很好玩」滿分 6 分，動畫拿 4.8 分，另外兩種都不到 4 分。同一份問卷裡，「泡泡移動時我會跟丟幾個點」的同意程度一樣高。

會後討論，受試者說動畫「很好玩」「很刺激」，有人說「令人感動」，同時也說「點到處亂飛」。有人看到某國的趨勢中途反轉，抱怨：「I was following it until then, but then I lost it.」我原本一直跟著，到那裡就跟丟了。

但問到最後偏好哪一種，動畫只多拿了幾票。在國家多、又是簡報用的條件下，也就是最像 Rosling 演講的情況，得票最多的反而是軌跡疊圖。

作者的建議是分工：分析的人先用小倍數圖看資料，簡報時再用動畫。上台的人要確定資料講的是一個乾淨的故事，點太多、軌跡會反轉、各點不同步移動，都會讓觀眾看亂。

## 這個實驗能說到哪裡

讀這個結果，要記得三個限制，它們都會影響你能不能拿它來說「Rosling 的觀眾沒看懂」：

1. **簡報組不是真的演講。** 講者只描述「相關但不同」的趨勢，再讓受試者回答新的問題。Rosling 的觀眾只需要跟上他說的那件事，不必自己從圖上找另一個答案。實驗量的是「看完能不能自己回答新問題」，不是「能不能跟上講者」。
2. **簡報組的動畫快，部分是因為不能重播。** 作者自己在討論裡寫，畫面只剩最後一年，受試者要嘛在第一次播放時就決定了，要嘛只能猜，所以答得快。
3. **每組 18 人，題目偏難。** 沒有量泡泡大小的變化，因為作者引用 [Cleveland 與 McGill 的研究](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)，認為面積本來就比位置難判斷，就不拿來出題。

所以這篇論文能說的是：觀眾要自己從會動的泡泡裡讀出趨勢、比較國家時，動畫比並排的小圖容易讀錯，也容易跟丟。它不能說 TED 現場的觀眾沒聽懂 Rosling 的主張。

## 2019 年手機版重做：贏家看任務

Robertson 的實驗用的是桌機螢幕和投影。2019 年，Matthew Brehmer 與 Bongshin Lee（2008 年那篇的作者之一）等人把實驗搬到手機上。論文是〈[A Comparative Evaluation of Animation and Small Multiples for Trend Visualization on Mobile Phones](https://www.microsoft.com/en-us/research/wp-content/uploads/2020/02/TrendVisOnMobilePhones-InfoVis2019.pdf)〉。96 位線上受試者用手機作答，每張圖只有十幾個點。

小倍數圖在九題裡有七題比較快，但準確度沒有一面倒：五題分不出差別，兩題小倍數圖較準，兩題動畫較準。作者逐題看圖之後提出一個解釋：

- **要比長度或角度**（哪條軌跡最直、哪兩個變化最大），小倍數圖較好。軌跡畫在那裡，眼睛可以來回比；看動畫只能靠記憶。
- **要找「方向跟大家不一樣」的點**，動畫較好。大家往同一邊移動時會被看成一群，逆向的那顆會跳出來；拆成一格一格的小圖，每個點各在自己的格子裡，就看不出誰跟大家走反方向。
- 用小倍數圖的人，自評信心略低。

他們的設計建議是兩者接著用：先播動畫，讓觀眾知道資料隨時間在變、大方向往哪裡走；播完轉成小倍數圖，讓讀者比長度和角度。這和 Rosling 加上軌跡、讓畫面停在路線圖上，是同一個方向。

## 2025 年資料影片：加了旁白也沒贏

Robertson 的動畫沒有旁白。如果像今天的解說影片那樣，配上語音，講到哪裡就讓哪裡亮起來呢？

Tufts 大學的 Jen Rogers、Remco Chang 等人在 CHI 2025 發表了〈[House Advantage or House of Cards? Stacking the Deck for Data Videos Leads to Null Results](https://www.cs.tufts.edu/~remco/publications/2025/CHI2025-DataVideo.pdf)〉。論文第一段就是 Rosling。他們把資料影片分四類，測的是「動畫加語音旁白、但沒有真人講者」這一類，靜態組看同一張圖和同一段說明文字。標題裡的「stacking the deck」，意思是故意把條件設計得對影片有利：

- **實驗一**：一張陌生的國家公園住宿圖，影片用合成語音念說明，念到哪個元素就把其他部分調暗。清理資料後靜態組 32 人、影片組 34 人，答 20 題選擇題，兩組分數沒有差別。
- **實驗二**：換成一般人很難讀的平行座標圖（每個變數一條直立的軸，每筆資料是一條穿過各軸的折線），影片加上標示離群值、正相關、負相關的動畫提示。靜態組 93 人、影片組 86 人，理解分數還是沒有差別；靜態組自評的腦力負荷和費力程度比較高。

至於「影片比較好玩」，結果也不一致。實驗一有兩題參與感題目兩組不同，但作者自己看分布，覺得靜態組反而比較同意「這張圖探索起來很好玩」；實驗二四題都沒差。作者的結論是資料影片「not categorically better」，不是天生比較好，該研究的是它在參與感上的好處值不值得它的成本。

這兩份新研究和 Robertson 的結論方向不完全一樣：Robertson 說動畫錯得多，手機版說看任務，2025 年說打平。共同的地方是：**沒有一個實驗找到「動起來就比較看得懂」**。

## 為什麼演講還是讓人覺得看懂了

回到 Rosling。2025 年的實驗刻意拿掉了真人講者，Robertson 的簡報組也只是照稿念的模擬。到今天，沒有實驗測過完整的 Rosling：一位知道接下來會發生什麼、會先問問題、邊播邊指、播完換成軌跡的講者。

Robertson 描述 Trendalyzer 時寫得很直接，Rosling「is telling a story about the data and at key points in the presentation primes the observer to look at a particular part of the bubble chart before some significant event occurs」。他在說故事，並在關鍵事件發生之前，先讓觀眾看向那個位置。動畫負責製造期待和情緒，判斷由講者事先替觀眾做好了。

所以這場演講「被看懂」的是 Rosling 的主張：世界不再是兩群國家。觀眾沒有被要求從圖上讀出任何他沒說的東西。這個效果是真的，但它屬於講者和故事，不屬於動畫氣泡圖這個圖型。把同一張圖放上網頁、讓讀者自己按播放，就落到 Robertson 的分析組：一遍遍重播，還是容易跟丟。

資訊圖表設計系列一開始就主張，[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)。Rosling 的動畫氣泡圖是很好的例子：它讓人喜歡，也讓這場演講傳得很廣；但在「讀者自己看懂」上沒有證據比靜態圖好，有時更差。觀眾說好看，不能拿來當觀眾看懂的證據。

## 動畫、分格，還是一張靜態圖

拿到一段會隨時間變化的資料，先回答三個問題：

| 問題 | 偏向動畫 | 偏向軌跡圖或小倍數圖 | 偏向一張靜態圖 |
|---|---|---|---|
| 誰決定看哪裡？ | 有講者或旁白先說「看這顆」 | 讀者自己找、自己比 | 只有一個結論要看 |
| 讀者要回答什麼？ | 大方向、誰跟大家反方向 | 誰變最多、哪條最直、兩國誰快 | 某一年的值或排名 |
| 點多不多、會不會反轉？ | 點少、同步、不太反轉 | 點多、會反轉、各走各的 | 不需要時間軸 |

實際做的時候，常見的答案是兩者都用，照順序來：

1. **播之前先給問題**。旁白或標題先說「看非洲國家會不會跟上」，不要讓觀眾自己在幾十顆泡泡裡找。
2. **播的時候只亮兩三顆**，其他變淡，講到哪一顆就標哪一顆。這和[解說影片的提示原則](/posts/design/2026-12-10-infographic-explainer-video-frames)一樣。
3. **播完停在有軌跡的畫面**，或轉成小倍數圖，讓讀者回頭比長度和角度。網頁上的互動版，預設開著軌跡（Gapminder Tools 底下就有 Trails 開關）。
4. **要讀者自己探索的版本**，先給靜態小倍數圖，動畫當成附加的播放鍵。這和[捲動、點擊或靜態圖的實驗](/posts/design/2026-12-10-infographic-scroll-click-static)看到的一樣：多數讀者不會自己按。

今晚可以做的事：找一段你準備做成動畫的圖表，在每次播放之前寫一句「現在請看＿＿＿」，再寫一句播完後讀者應該能回答的問題。寫不出第一句，代表這段還沒有講者的角色，先改成靜態圖；寫不出第二句，代表這段動畫只是好看。

## 自我檢查

**情境一：** 行銷同事想把公司 30 個產品線十年的營收和毛利，做成 Rosling 風格的動畫氣泡圖放在年報網頁上，讓投資人「自己探索」。

<details>
<summary>參考答案</summary>

這是 Robertson 的「分析」情境：沒有講者，讀者自己找答案，點也不少。在那個情境裡，動畫最慢，也比小倍數圖容易錯，重播再多次也沒有比較準。改成依產品線分組的小倍數圖，每格畫出十年軌跡，或至少在動畫旁邊預設打開軌跡。如果一定要動畫，只用在開頭，帶出「多數產品線往高毛利移動」這一個大方向，播完就停在靜態圖。

</details>

**情境二：** 你在做一支三分鐘的解說影片，要講兩個國家二十年的發展速度誰快。

<details>
<summary>參考答案</summary>

這是 Rosling 自己在演講裡改用軌跡的情境。先用動畫播一次，旁白在播之前說「看南韓和巴西」，只亮這兩顆；然後倒回去、畫出兩條軌跡並停住，讓觀眾比路線長短。手機版重做也發現，比長度和角度時，畫出軌跡的靜態圖比動畫好。

</details>

**情境三：** 有人說：「資料影片觀看數比靜態圖高很多，所以影片比較能讓人看懂。」

<details>
<summary>參考答案</summary>

觀看數量的是被點開，不是看懂。2025 年的實驗刻意替影片加了語音、逐步提示，兩次實驗的理解分數都沒有贏過靜態圖，連「比較好玩」都不一致。要說影片比較好懂，得出一組有標準答案的題目，讓看影片和看靜態圖的兩組人作答比較。

</details>

## 參考資料

- Hans Rosling，〈[The best stats you've ever seen](https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen)〉，TED 2006（2006-02 錄製）；[逐字稿](https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen/transcript)；[YouTube](https://www.youtube.com/watch?v=hVimVzgtD6w)
- Gapminder，〈[History](https://www.gapminder.org/about/about-gapminder/history/)〉（成立、Trendalyzer 被 Google 收購）；[Gapminder Tools](https://www.gapminder.org/tools/) 與[使用說明 PDF](https://www.gapminder.org/tools/assets/guide.pdf)
- Robertson, G., Fernandez, R., Fisher, D., Lee, B., & Stasko, J. (2008). [Effectiveness of Animation in Trend Visualization](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/tvcg2008-trendvis.pdf). *IEEE TVCG*, 14(6). [doi:10.1109/TVCG.2008.125](https://doi.org/10.1109/TVCG.2008.125)
- IEEE VIS，[Test-of-Time Awards](https://ieeevis.org/year/2026/info/history/test-of-time-awards/)（Robertson 等 2008 於 VIS 2018 獲 InfoVis 十年獎）
- Brehmer, M., Lee, B., Isenberg, P., & Choe, E. K. (2020). [A Comparative Evaluation of Animation and Small Multiples for Trend Visualization on Mobile Phones](https://www.microsoft.com/en-us/research/wp-content/uploads/2020/02/TrendVisOnMobilePhones-InfoVis2019.pdf). *IEEE TVCG*, 26(1). [doi:10.1109/TVCG.2019.2934397](https://doi.org/10.1109/TVCG.2019.2934397)
- Rogers, J., Shen, L., Mosca, A., Peck, E., Li, M., Hakone, A., Potter, K., & Chang, R. (2025). [House Advantage or House of Cards? Stacking the Deck for Data Videos Leads to Null Results](https://www.cs.tufts.edu/~remco/publications/2025/CHI2025-DataVideo.pdf). *CHI EA '25*. [doi:10.1145/3706599.3720256](https://doi.org/10.1145/3706599.3720256)
