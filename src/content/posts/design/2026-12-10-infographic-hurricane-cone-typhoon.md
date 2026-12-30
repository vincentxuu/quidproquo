---
title: "颶風錐與颱風潛勢圖：二十年被讀錯的官方圖"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, probability, user-research, taiwan]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 48
tldr: "美國颶風錐和台灣颱風潛勢圖畫的都是颱風中心大約七成機會經過的範圍，不是暴風圈。2019 年佛州 2,847 人的問卷裡，48% 以為錐外不會受損。圖上的說明文字擋不住這種誤讀，美國 2026 年才把內陸警報區正式畫在錐上面、壓過錐。畫任何範圍之前，先寫下讀者要做的決定，再拿「錐外安全嗎」這類問題測自己的圖。"
description: "導讀美國國家颶風中心的預報錐（2002 年起）與中央氣象署的颱風路徑潛勢圖：錐怎麼畫、2004 年 Charley 颶風與「細黑線」、Ruginski 2016 與 Evans 2022 量到的三種誤讀、2019 年川普手改預報圖、2024–2026 年把警報疊上錐的改版與它沒解決的事，以及台灣氣象署 2024 年「紅圈不是暴風圈」的說明。最後給一套畫範圍前的檢查方法。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-hurricane-cone-typhoon-en)

2024 年 9 月 12 日，颱風貝碧佳還在海上，中央氣象署先發了一篇說明。路徑潛勢圖的[紅圈不是暴風圈，黃色底色也不是暴風範圍](https://news.ltn.com.tw/news/life/breakingnews/4798290)；白色虛線更不是颱風一定會走的路徑。這張圖台灣人每年夏天都會看到，氣象署每年也都得再解釋一次。

太平洋另一邊，美國國家颶風中心（NHC）有一張「預報錐」（forecast cone，俗稱 cone of uncertainty），從 2002 年用到現在。電視、網站與手機 App 上的颶風圖，多半以它為底。2019 年邁阿密大學的團隊問了 2,847 名佛州居民，[48% 以為錐外的地方不會受損](https://journals.ametsoc.org/view/journals/bams/103/10/BAMS-D-21-0250.1.xml)。

這兩張圖都畫對了：範圍怎麼算、代表什麼，官方都寫得清清楚楚。問題出在讀者。它怎麼畫、二十年來怎麼被讀錯、美國 2024 到 2026 年的改版改了什麼又還剩什麼沒解決，正是這張經典圖值得細讀的地方。讀完你會多一個檢查習慣：畫任何範圍、區間或陰影帶之前，先寫下讀者要拿它做什麼決定，再用「錐外安全嗎」這類問題測自己的圖。

## 這張圖畫的是什麼

![NHC 現行的五天預報錐範例：白色錐形區從颶風目前位置向前展開，陸地上塗著紅、粉紅、藍、黃色的颶風與熱帶風暴警報區，圖上方註明錐只包含風暴中心的可能路徑、不代表風暴大小](https://www.nhc.noaa.gov/images/cone_5day_with_ww.png)

*NHC 現行的預報錐範例圖。圖片來源：[NHC](https://www.nhc.noaa.gov/aboutnhcgraphics.shtml)。*

錐的做法是這樣的：在預報路徑上的 12、24、36 小時直到 120 小時，各放一個看不見的圓，圓心就是那個時刻的預報位置；再用線把相鄰圓的外緣接起來，圍出一塊錐形。每個圓的半徑，取的是[過去五年官方路徑預報誤差中，三分之二落在裡面的距離](https://www.nhc.noaa.gov/aboutcone.shtml)。換句話說，這個比例是逐個時間點算的：過去的預報裡，在某個預報時刻，大約每三次有兩次，颶風中心真的落在那個時刻的圓裡；另外一次落在圓外。

這個定義有三個後果，讀圖的人通常不知道：

1. **錐只管中心。** 颶風本身可能幾百公里寬，NHC 的說明寫著，暴風[可以從中心延伸到幾百英里外](https://www.nhc.noaa.gov/aboutnhcgraphics.shtml)。錐外照樣會颳強風、淹水。
2. **錐越往前越寬，是因為預報越不準。** 以今年的大西洋為例，五天後那個圓的半徑約 370 公里，是半天後的八倍。變寬的是不確定性，不是颶風。
3. **同一季的颶風，在同一個預報時刻用的圓一樣大。** 半徑來自過去的誤差統計，不看這個颶風多大、多強。

台灣的路徑潛勢圖是同一套邏輯。氣象署取[過去五年官方路徑預報誤差的第 70 百分位當半徑](https://www.cwa.gov.tw/V8/C/K/Encyclopedia/typhoon/typhoon-90.txt)，畫出颱風中心未來五天大約七成機會經過的範圍。官方說明直接寫：「並非颱風暴風區大小」。氣象署的[產品說明](https://www.cwa.gov.tw/V8/assets/pdf/know/typhoon/TY_NEWS_QA_ZHTW.pdf)還提到，因為形狀像圓錐，這張圖俗稱「甜筒圖」。

這張圖回答的是預報員的問題：「颱風中心接下來可能走到哪裡？」讀者看圖時，心裡想的卻是：「我家會不會被打到？」二十年的誤讀，幾乎都從這兩個問題的落差開始。

## 2004 年的 Charley 和那條細黑線

錐在 [2002 年首次出現在 NHC 的圖上](https://climatecommunication.yale.edu/app/uploads/2016/02/2007_05_Misinterpretations-of-the-%E2%80%9CCone-of-Uncertainty%E2%80%9D-in-Florida.pdf)，中間還畫了一條預報路徑線。隔年，錐往後延長到第五天，後段用斜線區表示。當時的半徑取前十年的平均誤差。2007 年起才[改成五年誤差的第 67 百分位](https://www.weather.gov/media/notification/pdf_2026/pns26-22_proposedchanges_TC_conegraphics.pdf)，也就是現在的「三分之二」。

第一次大規模出事是 2004 年 8 月的 Charley 颶風。邁阿密大學的 Kenneth Broad 等人整理了當時的訪談、報紙與公眾意見。連續一天多的預報裡，錐中間那條線都指向坦帕灣（Tampa Bay）。直到登陸當天下午，線才改指南邊的夏洛特郡（Charlotte County）。不到兩小時後，Charley 以四級颶風在蓬塔戈爾達（Punta Gorda）登陸。郡內很多人沒有撤離。

NHC 主任 Max Mayfield 事後說，那一帶在警報區內 24 小時，[在錐裡整整四天](https://climatecommunication.yale.edu/app/uploads/2016/02/2007_05_Misinterpretations-of-the-%E2%80%9CCone-of-Uncertainty%E2%80%9D-in-Florida.pdf)，不應該意外。預報本身沒錯，路徑一直在錐內。可是民眾盯著的是那條線。Mayfield 半開玩笑說，他的墓碑上該刻「別盯著那條細黑線」（Don't focus on the skinny black line）。Broad 的結論是：線讓人以為沒被線經過的地方安全，等於拆掉了這張圖原本要傳達的不確定性。佛州幾家電視台與 The Weather Channel 後來自己把線拿掉。

## 實驗量到的三種讀錯

Broad 的資料是訪談與自願填寫的意見，不能算出多少人讀錯。後來的研究才開始量。

**一、把變寬讀成變大。** 猶他大學的 Ian Ruginski 等人 [2016 年找了 200 名大學生](https://regehr.org/sarah/Ruginskietal2016_NonExpertHurricaneForecastInterpretations.pdf)，分組看五種畫法：錐加中線、只有錐、模糊邊的錐、只有中線、多條可能路徑（ensemble）。每一題，受試者要判斷海上某個鑽油平台會受損多嚴重。看錐的人，對兩天後的位置給出更高的受損分數，好像颶風越走越大。事後問卷裡，錐加中線組有 69% 同意「圖上的颶風越來越大」，看多條路徑的組只有 31%。

**二、錐內危險、錐外安全。** Ruginski 讓受試者邊做邊把想法說出來，紀錄裡，受試者常說「它還在藍色區裡，給 5 分」。研究者把這種判斷叫 containment（包含效應）：只問在不在框裡，不管離中心多遠。Evans 等人 2022 年的佛州問卷給出了比例。除了開頭提到的錐外誤讀，也有將近一半的人以為錐涵蓋了颶風中心所有可能的路徑。關於錐的四題，全部答對的不到兩成。

這份問卷透過付費線上問卷平台 Amazon Mechanical Turk 招人，受訪者比全州平均年輕、學歷高，比例只能當參考。但它量到的方向，和實驗室裡的結果一致。

**三、說明文字擋不住。** 科羅拉多州立大學 Jessica Witt 的團隊做實驗時，[直接把 NHC 的說明寫進指示](https://journals.ametsoc.org/view/journals/wcas/15/2/WCAS-D-21-0173.1.xml)：錐不代表風暴大小，錐外也可能有危險。受試者要決定每個城鎮撤不撤離，結果還是錐內撤、錐外不撤，風險在錐的邊線上一刀切。他們先前測過真的經歷過颶風走出錐外的佛州居民，包含效應一樣強。

這三種讀錯有同一個來源：錐是一塊有硬邊、會變寬的實心區域。讀者的眼睛會把「大小」讀成颶風大小，把「邊線」讀成安全線。圖上任何一行小字，都比不過這兩個視覺訊號。

改畫多條路徑也不是萬靈丹。Witt 團隊在討論段整理前人結果：看多條路徑的人，會覺得剛好被某一條線碰到的地方特別危險。換一種畫法，換來另一種偏誤。

## 2019 年：一支麥克筆把錐拉進阿拉巴馬

錐的硬邊還被拿來吵過一次架。2019 年 9 月 1 日上午，川普在推特說阿拉巴馬州可能被 Dorian 颶風「打得比預期更重」。二十分鐘後，國家氣象局伯明罕站發文：[「Alabama will NOT see any impacts from #Dorian.」](https://www.oversight.gov/sites/default/files/documents/reports/2020-07/OIG-20-032-I.pdf)

三天後，川普在白宮橢圓形辦公室拿出一張一週前的預報錐，[上面多了一道手畫的半圓](https://www.pbs.org/newshour/nation/watch-trump-says-u-s-is-well-prepared-for-hurricane-dorian)，把錐延伸到阿拉巴馬。這件事後來被稱為[「Sharpiegate」](https://www.science.org/content/article/noaa-watchdog-chides-agency-how-it-handled-hurricane-dorian-s-sharpiegate)（麥克筆門）。兩天後，國家氣象局的上級機關美國國家海洋暨大氣總署（NOAA）在商務部要求下發出一份沒有署名的聲明，反過來指責伯明罕站的推文「說得太絕對」，和當時預報產品算出的機率不一致（這裡的預報產品，指的是下一段那張強風機率圖）。商務部監察長 2020 年的報告認為，[這份聲明的產出過程有缺陷](https://www.oversight.gov/reports/evaluation-noaas-september-6-2019-statement-about-hurricane-dorian-forecasts)，也沒有考量伯明罕站那則推文的公共安全用意。

這件事和讀圖有關的地方在兩處。第一，川普要證明阿拉巴馬「在預報裡」，選的工具是錐，因為錐的邊線讓「在裡面／在外面」變成可以爭的事。第二，NOAA 代理署長 Neil Jacobs 對監察長解釋，當時颶風中心的機率產品，確實還把阿拉巴馬一小角[列在可能有熱帶風暴等級風的範圍](https://www.oversight.gov/sites/default/files/documents/reports/2020-07/OIG-20-032-I.pdf)。但路徑中心早就轉向東岸。真正回答「阿拉巴馬會不會颳強風」的，是那張機率圖，不是錐。

## 2024 到 2026 年的改版：讓警報蓋過錐

NHC 的回應不是廢掉錐，而是讓錐退到後面。2024 年 2 月，NHC [宣布 8 月中起發布實驗版](https://www.nhc.noaa.gov/pdf/NHC_Cone_Graphic_Change_Announcement.pdf)，理由寫的是社會科學研究的建議：在錐上加內陸的颶風與熱帶風暴警報，又不要堆太多圖層。

![NHC 2024 年實驗版預報錐：Ian 颶風的錐上方，佛州內陸大片塗上紅色與藍色的警報區](https://noaanhc.wordpress.com/wp-content/uploads/2024/08/nhc-experimental-cone-graphic.png)

*2024 年實驗版，以 2022 年 Ian 颶風為例。圖片來源：[NHC 部落格](https://noaanhc.wordpress.com/2024/08/12/nhc-cone-heads-in-a-new-direction/)。*

NHC 的部落格把改版講成三點：

1. **內陸也畫警報。** 以前只在海岸線上畫一條色帶，實驗版把整片內陸警報區塗出來。
2. **警報在視覺上優先。** NHC 寫得很直接：[錐本身不代表強風風險，只看錐會被誤導](https://noaanhc.wordpress.com/2024/08/12/nhc-cone-heads-in-a-new-direction/)。所以警報色塊壓在錐上面。
3. **後兩天不再用點狀。** 前後段的意思其實一樣，改成同一種白色。Evans 的問卷裡，過半受訪者把這塊點狀區讀成風暴最大時的範圍，這次正好拿掉。

2025 年繼續實驗，依使用者回饋補了圖例。新版圖上方也印著一行字：錐只包含風暴中心的可能路徑，不代表風暴大小，錐外也可能有危險。[2026 年 5 月中](https://www.weather.gov/media/notification/pdf_2026/scn26-27_AdditionofInlandWatchesandWarningstoTCConeGraphicsT2O.pdf)，這個版本正式取代舊版。同一季，NHC 又推出另一個實驗：把沿著路徑方向和垂直路徑方向的誤差分開算，所以每個圓變成橢圓；範圍也從三分之二改成 [90%](https://www.nhc.noaa.gov/experimental/cone/)，也就是每十次約有九次中心落在裡面，畫出來會比現在的錐大。這個實驗版徵求意見到 2026 年 11 月底。

改版有沒有用？佛州州立大學 Elizabeth Ray 等人 2026 年的線上實驗給了一個不太好的答案。依[論文摘要](https://journals.ametsoc.org/view/journals/wcas/18/3/WCAS-D-25-0158.1.xml)與[校方新聞稿](https://news.fsu.edu/news/science-technology/2026/08/11/fsu-study-finds-new-hurricane-graphic-helps-people-identify-watch-areas-doesnt-change-risk-perception/)，398 名佛州與喬治亞州居民隨機看舊版或新版。看新版的人比較能指出哪些內陸地區在警戒範圍，但風險感受和防護意圖沒有差別。更麻煩的是，他們自評「能從圖看出風暴大小」的程度反而更高，而這張圖根本沒畫風暴大小。我的猜測是，塗滿陸地的色塊被讀成了颶風的身體。

## 台灣：同一張圖，同一種誤讀

氣象署的潛勢圖這幾年也在加東西。2023 年在圖上加了粉紅色的七級風不對稱暴風區，讓「暴風範圍」和「中心可能經過的範圍」用不同顏色分開。2024 年在暴風侵襲機率圖上加了暴風可能到達的時間線。產品說明還[逐條寫出這些圖不代表什麼](https://www.cwa.gov.tw/V8/assets/pdf/know/typhoon/TY_NEWS_QA_ZHTW.pdf)：不是登陸機率，不是災害大小，也不是颱風警報什麼時候發。

這些做法和 NHC 的方向一致：把讀者真正要的答案（暴風會不會到、何時到）畫成獨立的圖層，不要讓他們從潛勢範圍去猜。但潛勢圖本身的硬邊和變寬沒變，所以 2024 年 9 月那篇「別再誤會」的說明，內容和 NHC 二十年來的提醒幾乎一模一樣。我沒有找到以台灣潛勢圖為題、量誤讀比例的研究，美國的實驗結果是目前最接近的參考。

## 為什麼畫對了，還是會被讀錯

回頭看，這張圖的問題不在數字，而在它回答的問題。錐回答的是「中心可能走到哪」，這是預報員做路徑預報時最在意的不確定性。讀者要決定的是「我要不要撤離、要不要備水、明天上不上班」，需要的是「我這裡會不會颳強風、什麼時候」。

當圖回答的問題和讀者的決定不同，讀者就會從圖上最顯眼的東西推答案。錐最顯眼的是邊線和寬度，於是邊線變成安全線，寬度變成颶風大小。中線最顯眼的時候，中線就變成「颶風會走這裡」。二十年的經驗說明，這種推論用說明文字很難攔住，要改的是圖上什麼東西最顯眼。

這也是錐今天還值得讀的原因。它是少數被長期研究、又有官方紀錄可查的「畫對了卻被讀錯」案例。它和[把機率畫成可以數的東西](/posts/design/2026-12-10-infographic-countable-probability)是同一件事的兩面。那篇講怎麼把機率畫得讓人讀對；這張錐則示範，數字畫對了，圖回答錯了問題，讀者照樣讀錯。

## 畫範圍之前的四個檢查

不管你畫的是颱風、營收預測、模型的信賴區間還是交期估計，畫成一塊範圍之前，照這個順序檢查：

1. **寫下讀者要做的決定。** 一句話：「讀者看完要決定 ___」。如果你的範圍回答的不是這個決定，就像錐回答的是中心位置、讀者要的是會不會颳強風，那要另外畫回答決定的圖層，或把範圍降成配角。
2. **問「邊線外安全嗎」。** 找一個沒看過這張圖的人，指著範圍外面一點的位置問：「這裡會不會出事？」如果對方答「不會」，而真實答案是「有可能」，你的邊線太硬了。
3. **問「變寬代表什麼」。** 範圍會隨時間或條件變寬的，問對方：「這裡比較寬，是因為什麼？」答成「量變大了」而不是「比較不確定」，就要在圖上直接標出寬度的意思。改畫多條可能路徑也可以，但前面說過，多條線會讓被線碰到的地方看起來特別危險，改之前一樣要用第 2 步的問題測一次。
4. **把最顯眼的位置留給決定需要的資訊。** NHC 花了二十年才讓警報色塊壓在錐上面。你的圖不用等：讀者最需要的那層，用最深的顏色、放最上層，範圍本身用淺色。範圍的圖說要寫哪三件事，[把機率畫成可以數的東西](/posts/design/2026-12-10-infographic-countable-probability)已經整理過。

今晚就能做的一件事：找一張你做過、帶有範圍或區間的圖，照第 2 步問一個同事「邊線外面這裡會怎樣」，把他的回答原文記下來。這句話比任何設計原則都更能告訴你這張圖要不要改。先寫讀者要做的判斷、再選形式的完整做法，見[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)；怎麼讓一個重點跳出來、其他退成灰色，見[讓重點跳出來](/posts/design/2026-12-10-infographic-focus-over-declutter)。

## 自我檢查

**題一：** 朋友看到颱風潛勢圖說：「圈越畫越大，代表颱風登陸時會變超強。」你怎麼用一句話糾正？

<details>
<summary>參考答案</summary>

圈變大是因為越後面的預報越不準，半徑取的是過去五年預報誤差的第 70 百分位；它跟颱風大小、強度無關。要看暴風範圍，看圖上粉紅色的暴風區或暴風侵襲機率圖。

</details>

**題二：** 你住在颶風錐邊線外 50 公里。根據這篇提到的定義，你可以放心不準備嗎？

<details>
<summary>參考答案</summary>

不行。錐只包含颶風中心大約三分之二機會經過的範圍，每三次約有一次中心會跑出錐外；而且暴風可以從中心延伸幾百公里。該看的是你所在地區有沒有警報，以及強風侵襲機率。

</details>

**題三：** 你的團隊要在儀表板上畫「下季營收 90% 區間」的扇形圖，主管要用它決定要不要增聘。照這篇的四個檢查，第一步要寫什麼？哪個問題最可能暴露誤讀？

<details>
<summary>參考答案</summary>

第一步寫「主管看完要決定下季要不要增聘」。接著發現扇形回答的是「營收可能落在哪」，主管要的可能是「營收低於某個門檻的機會有多大」，所以該另外標出門檻線和低於它的機率。最可能暴露誤讀的是「邊線外安全嗎」：問主管「低於扇形下緣會怎樣」，如果他答「不可能發生」，就要改，因為 90% 區間外，上下兩側合計還有一成的機會。

</details>

## 參考資料

- National Hurricane Center. [Definition of the NHC Track Forecast Cone](https://www.nhc.noaa.gov/aboutcone.shtml).
- National Hurricane Center. [NHC Graphics Product Descriptions](https://www.nhc.noaa.gov/aboutnhcgraphics.shtml).
- National Hurricane Center (2024-02-06). [National Hurricane Center Experimental Tropical Cyclone Forecast Cone Graphic](https://www.nhc.noaa.gov/pdf/NHC_Cone_Graphic_Change_Announcement.pdf).
- Berg, R., Brown, D., & Kelly, L. (2024-08-12). [NHC Cone Heads in a New Direction](https://noaanhc.wordpress.com/2024/08/12/nhc-cone-heads-in-a-new-direction/). Inside the Eye（NHC 官方部落格）.
- National Hurricane Center (2025). [Products and Services Update for 2025 Hurricane Season](https://www.nhc.noaa.gov/pdf/NHC_New_Products_Updates_2025.pdf).
- National Hurricane Center (2026). [Products and Services Update for 2026 Hurricane Season](https://www.nhc.noaa.gov/pdf/2026NHCNewProductsAndServices.pdf).
- National Weather Service (2026-03-16). [Service Change Notice 26-27: Operational Implementation of the Cone Graphic with U.S. Inland Watches and Warnings](https://www.weather.gov/media/notification/pdf_2026/scn26-27_AdditionofInlandWatchesandWarningstoTCConeGraphicsT2O.pdf).
- National Weather Service (2026-03-24). [Public Information Statement 26-22: Experimental Tropical Cyclone Track and Error Cone Graphics](https://www.weather.gov/media/notification/pdf_2026/pns26-22_proposedchanges_TC_conegraphics.pdf)；[NHC Experimental Cone 說明頁](https://www.nhc.noaa.gov/experimental/cone/).
- Broad, K., Leiserowitz, A., Weinkle, J., & Steketee, M. (2007). [Misinterpretations of the "Cone of Uncertainty" in Florida during the 2004 Hurricane Season](https://climatecommunication.yale.edu/app/uploads/2016/02/2007_05_Misinterpretations-of-the-%E2%80%9CCone-of-Uncertainty%E2%80%9D-in-Florida.pdf). *Bulletin of the American Meteorological Society*, 88(5), 651–668.
- Ruginski, I. T., et al. (2016). [Non-expert interpretations of hurricane forecast uncertainty visualizations](https://regehr.org/sarah/Ruginskietal2016_NonExpertHurricaneForecastInterpretations.pdf). *Spatial Cognition & Computation*, 16(2), 154–172.
- Evans, S. D., Broad, K., Cairo, A., Majumdar, S. J., McNoldy, B. D., Millet, B., & Rauk, L. (2022). [An Interdisciplinary Approach to Evaluate Public Comprehension of the "Cone of Uncertainty" Graphic](https://journals.ametsoc.org/view/journals/bams/103/10/BAMS-D-21-0250.1.xml). *Bulletin of the American Meteorological Society*, 103(10).
- Witt, J. K., Labe, Z. M., Warden, A. C., & Clegg, B. A. (2023). [Visualizing Uncertainty in Hurricane Forecasts with Animated Risk Trajectories](https://journals.ametsoc.org/view/journals/wcas/15/2/WCAS-D-21-0173.1.xml). *Weather, Climate, and Society*, 15(2), 407–424.
- Ray, E. C., Merle, P. F., & Johnson, B. (2026). [Uncertain about the New Cone? How Nonexperts Perceive NHC's Experimental Track-Forecast Product](https://journals.ametsoc.org/view/journals/wcas/18/3/WCAS-D-25-0158.1.xml). *Weather, Climate, and Society*, 18(3)；Florida State University News (2026-08-11). [FSU study finds new hurricane graphic helps people identify watch areas, doesn't change risk perception](https://news.fsu.edu/news/science-technology/2026/08/11/fsu-study-finds-new-hurricane-graphic-helps-people-identify-watch-areas-doesnt-change-risk-perception/).
- U.S. Department of Commerce Office of Inspector General (2020-06-26). [Evaluation of NOAA's September 6, 2019, Statement About Hurricane Dorian Forecasts](https://www.oversight.gov/sites/default/files/documents/reports/2020-07/OIG-20-032-I.pdf)（OIG-20-032-I；[摘要頁](https://www.oversight.gov/reports/evaluation-noaas-september-6-2019-statement-about-hurricane-dorian-forecasts)）.
- Sobczyk, N. (2020). [NOAA watchdog chides agency for how it handled Hurricane Dorian's 'Sharpiegate'](https://www.science.org/content/article/noaa-watchdog-chides-agency-how-it-handled-hurricane-dorian-s-sharpiegate). *Science*（原刊 E&E News）.
- Associated Press (2019-09-04). [Trump uses altered, week-old map in briefing to falsely show Alabama was in Dorian's path](https://www.pbs.org/newshour/nation/watch-trump-says-u-s-is-well-prepared-for-hurricane-dorian). PBS NewsHour.
- 中央氣象署。[颱風百問 90：颱風路徑潛勢預報與颱風暴風到達時間及機率的意義？](https://www.cwa.gov.tw/V8/C/K/Encyclopedia/typhoon/typhoon-90.txt)
- 中央氣象署（2025-03-04 更新）。[中央氣象署颱風機率預報產品說明](https://www.cwa.gov.tw/V8/assets/pdf/know/typhoon/TY_NEWS_QA_ZHTW.pdf)。
- 自由時報（2024-09-12）。[颱風路徑潛勢圖「越來越大顆」？ 氣象署：不是大小、更不是強度](https://news.ltn.com.tw/news/life/breakingnews/4798290)。
