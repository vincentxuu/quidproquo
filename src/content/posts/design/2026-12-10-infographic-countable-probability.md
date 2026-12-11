---
title: "把機率畫成可以數的東西：圖示陣列、quantile dotplot、HOPs 與降雨機率"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, probability, user-research]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 46
tldr: "報機率時先寫「像這樣的 100 次裡有幾次」，再畫成可以數的點：一個機率用 10×10 圖示陣列，一段預測範圍用 20 顆點的 quantile dotplot。這些圖比密度圖只準 1–3 個百分點，寫成「100 次裡 85 次」的文字摘要也一樣受信任；畫範圍時要寫明它是什麼東西、有幾成機會落在裡面。"
description: "預報與模型輸出怎麼讓讀者讀對可能性：降雨機率的誤解與教育部「澄清」本身的錯誤、圖示陣列、quantile dotplot、HOPs（假想結果動畫）的實驗證據與效果大小，以及畫範圍時要寫清楚的三件事。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-countable-probability-en)

「明天降雨機率 30%」是什麼意思？2005 年，Gerd Gigerenzer 的團隊在阿姆斯特丹、雅典、柏林、米蘭、紐約五個城市的街頭隨機攔人，問的就是這句話。[只有紐約有過半數的人答出氣象學的標準意思](https://library.mpib-berlin.mpg.de/ft/gg/GG_30_Chance_2005.pdf)：天氣條件像今天這樣的日子，10 次裡有 3 次隔天會下雨。歐洲受訪者最常見的答案是「明天有三成的時間在下雨」，其次是「三成的地區會下雨」。

台灣也有人試著澄清。2022 年教育部臉書貼文說，降雨機率在國際上有「面積」和「機會」兩種算法，[美國用的是面積](https://www.storm.mg/lifestyle/4262943)。這個澄清本身就錯了。美國國家氣象局（NWS）的說明寫得很清楚：降雨機率指的是[預報區內任一點下到可測量雨量的機率](https://www.weather.gov/ffc/pop)。NWS 帕迪尤卡站的教材還[直接寫明 40% 不是「40% 的面積會下雨」](https://www.weather.gov/media/pah/WeatherEducation/pop.pdf)。面積確實出現在預報員的算法裡，他們會把「多確定會下雨」乘上「預計覆蓋多少地區」。但乘出來、發布出去的數字，仍是你所在那一點會下雨的機率。

前氣象局預報中心主任吳德榮受訪時，一句話就講對了：台北市降雨機率 10%，代表[每 100 次類似的大氣環境，會有 10 次下雨](https://www.nownews.com/news/6144348)。Gigerenzer 的論文結論也是同一件事：專家報機率時，要講清楚這個百分比是「什麼東西的百分之幾」，也就是參照群體（reference class）。

把機率畫好，也從這句「100 次裡幾次」開始。

## 為什麼要畫成可以數的

一個單獨的百分比，讀者得自己決定「30% 是 30% 的什麼」。改寫成「100 天裡有 30 天」，參照群體就寫在句子裡了。畫成圖也一樣：把機率拆成一顆一顆可以數的點，讀者看到的是「這麼多次裡有這幾次」，不必估一塊曲線下的面積有多大。

常用的畫法有三種，差別在它們要表達的東西：

| 畫法 | 適合表達 | 長什麼樣子 | 限制 |
|---|---|---|---|
| 圖示陣列（icon array） | 一個機率或風險：會不會發生 | 100 格方塊，30 格塗色 | 只能表達一個比例 |
| quantile dotplot | 一個數值的可能範圍：公車幾分鐘到、選舉幾票 | 20 顆點疊成的分布，每顆是一種可能結果 | 點太多就沒人數 |
| HOPs（假想結果動畫） | 兩個以上數值之間的比較：B 比 A 大的機率 | 每 0.4 秒換一個可能結果的動畫 | 不能印、要看夠久 |

## 圖示陣列：一格代表一個人或一天

圖示陣列是醫療風險溝通最常用的格式：100 個小人，其中 8 個塗色，表示 100 人裡有 8 人會發生某件事。Galesic、Garcia-Retamero 與 Gigerenzer 2009 年拿高齡者和大學生做實驗，[圖示陣列讓數學能力高低的人都讀得更準](https://pure.mpg.de/rest/items/item_2099767_4/component/file_2562291/content)，連數字已經寫成好懂的形式時也一樣。同一篇也看到兩個副作用：用圖示陣列呈現的風險，看起來比只寫數字時輕微；把 100 格換成 1,000 格，同一個風險又會看起來嚴重一些。

所以格數本身就會改變讀者的感受。同一份報告裡要比較的風險，要用同樣的格數。

<img src="/images/posts/2026-12-10-infographic-countable-probability/rain-icon-array.svg" alt="10×10 的方格圖。標題是「降雨機率 30%：像明天這樣的 100 天，大約 30 天會下雨」。前三列 30 格塗成深藍色，標「會下雨的 30 天」；其餘 70 格是淺灰色，標「不下雨的 70 天」。副標說明一格代表一天，下雨指預報時段內下到 0.1 毫米以上。" width="640" height="440">

拿去和長條圖比，結果也不差。Kandel 等人 2025 年做了兩個實驗，第一個請受試者[估兩個風險數值的差距](https://arxiv.org/pdf/2509.16465)，第二個請他們根據兩種藥的存活率選藥。圖示陣列在估差距和做選擇上都表現穩定。這篇也發現估得準和選得對不一定一致，讀圖能力高低的兩群人也不一致。

自然頻率（「100 人中 8 人」）到底比百分比好懂多少，別的團隊重做實驗後效果還剩多少，系列有一篇 Gigerenzer《機率陷阱》的書籍導讀會專門談。

## Quantile dotplot：把一段範圍切成 20 顆點

圖示陣列處理「會不會發生」。如果要預報的是一個數值，例如公車還要幾分鐘到，就需要另一種圖。

最常見的做法是畫一條鐘形的密度曲線，讀者得估曲線底下某一段的面積。Matthew Kay 等人 2016 年的公車研究把這條曲線換成 quantile dotplot。做法是把預測分布切成 20 個機率相等的區段，每段取一個代表值畫成一顆點。點疊起來，形狀像長條圖。手上如果是模型跑出的一大串模擬結果，就從中取 20 個等間隔的百分位，例如第 2.5、7.5、一直到第 97.5 百分位。每顆點代表一種可能結果，也就是 5% 的機會。讀者要知道「8 分鐘內到站的機會」，數 8 左邊有幾顆點就好。

<img src="/images/posts/2026-12-10-infographic-countable-probability/quantile-dotplot.svg" alt="點狀分布圖。標題是「現在出門，20 次裡大約 3 次會錯過公車」。橫軸是公車還要幾分鐘到站，從 3 到 19 分鐘。20 顆點堆疊在 5 到 17 分鐘之間，集中在 9 到 11 分鐘。8 分鐘處有一條虛線，標「你需要 8 分鐘走到站牌」；虛線左邊 3 顆點是橘色，標「這 3 點：公車先到」；右邊 17 顆是藍色，標「其餘 17 點：趕得上」。副標註明虛構資料。" width="640" height="400">

Kay 等人找了 541 人，請他們看公車到站預測回答機率題。[20 顆點的版本答得最穩](https://www.mjskay.com/papers/chi_2016_uncertain_bus.pdf)，換算下來比密度圖準約 1–3 個百分點。換成 100 顆點就沒有這個好處了，表現跟密度圖差不多。作者的解釋是點太多，讀者懶得數，又回去估面積。

估得比較準，選擇有沒有比較好？Fernandes 等人 2018 年把同一個公車情境改成有獎金的實驗。408 位受試者一回合接一回合決定何時出門等車，選得好，拿到的獎金就多。看 50 顆點 dotplot 的人，[平均拿到最佳策略 97% 的期望收益](https://www.mjskay.com/papers/chi2018-uncertain-bus-decisions.pdf)。最佳策略指的是知道真實機率分布的人會怎麼選。這個成績比只看「預計幾分鐘到」一個數字的對照組高 5 個百分點，決策也比較穩定。累積分布圖幾乎一樣好，它畫的是「幾分鐘內到站」的機率隨時間往上爬的曲線。只用文字寫不確定性的版本就不穩定，結果會隨著文字寫的是哪一段機率區間而變。

## HOPs：一次只給一個可能結果

第三種做法乾脆不畫分布，改成動畫。HOPs（hypothetical outcome plots，假想結果圖）每一幀只畫一種可能結果，一幀接一幀播。讀者看幾十幀之後，自己數「B 比 A 高的次數有多少」。

Hullman、Resnick 與 Adar 2015 年找了 288 人比較 HOPs、誤差線和小提琴圖，動畫每 0.4 秒換一幀。在比較兩個或三個數值的題目上，例如「B 比 A 大的機率」，[HOPs 的使用者答得較準](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0142444)。看誤差線和小提琴圖的人在這類題目上錯得很多：每一題的平均誤差都超過 36 個百分點。反過來，如果只是估單一數值的平均，誤差線比較準。

HOPs 的代價是時間：要看夠多幀才準，而且印不出來，放進 PDF 或簡報就失效。誤差線本身怎麼被讀錯，系列〈[誤差線為什麼常被讀錯](/posts/design/2026-12-10-infographic-error-bars-misread)〉一篇有完整的整理。

## 效果其實不大，文字也行

上面這些結果容易被講成「換成 dotplot 讀者就懂了」。看效果大小，事情沒那麼戲劇化：

- **Kay 2016 的優勢是 1–3 個百分點。** 有，但小。
- **文字摘要一樣受信任。** Yang 等人 2024 年讓 498 人在虛構的美國總統選舉預測網站之間挑選，連續十輪。[連續十輪下來，最受信任的是文字摘要和 quantile dotplot](https://mucollective.northwestern.edu/files/2024-dice.pdf)，明顯高於直方圖畫成的區間。值得注意的是那段文字的寫法：「Davis 在 100 種結果裡贏 85 種」。它本身就是「100 次裡幾次」。這個實驗量的是信任，不是讀得準不準。
- **判斷準，不等於決定好。** Oral 等人 2024 年做了兩個預註冊實驗（實驗前就公開登記分析方法），比較 quantile dotplot、密度圖和機率長條。結論是[讀者估機率的表現，不能拿來代表他們做決定的表現](https://research-portal.uu.nl/ws/portalfiles/portal/239630068/Decoupling_Judgment_and_Decision_Making_A_Tale_of_Two_Tails.pdf)。他們也轉述了另一個研究：讀者看 quantile dotplot 估得最準，做決定時卻是看密度圖和區間的表現最好。

我對這三點的讀法是：幫上讀者的，主要是「100 次裡幾次」這種講法本身。畫成點或寫成句子，差距都不大；畫成點多了一個好處，讀者可以自己數。這個領域的實驗結果也還在互相打架：Yang 等人先前用 2022 年美國期中選舉做的實驗，信任最高的反而是區間圖。Mason 等人的回顧認為，[結果彼此衝突](https://arxiv.org/pdf/2411.10482)的主因是「幫讀者做決定」這個研究目標定義得太模糊，每篇量的東西其實不一樣。

真正常見的問題，反而是根本沒畫。Hullman 2020 年分析了 2019 年 2 月新聞與研究機構發布的 612 張圖，其中 449 張是要讓讀者做推論的，[只有 14 張（3%）畫出不確定性](https://arxiv.org/pdf/1908.01697)。作者問卷裡最常見的理由是怕讀者困惑或負擔太重。看完上面的證據，這個顧慮有解：寫一句「100 次裡幾次」，成本很低。

## 畫範圍時，寫清楚範圍是什麼

降雨機率被誤讀，是因為讀者不知道 30% 是「什麼的 30%」。範圍也有一樣的問題。

颱風路徑潛勢圖是台灣最常見的例子。中央氣象署的說明是：紅圈的半徑取自[過去五年官方路徑預報誤差的第 70 百分位](https://www.cwa.gov.tw/V8/C/K/Encyclopedia/typhoon/typhoon-90.txt)。換句話說，過去七成的預報誤差都小於這個距離，所以颱風中心大約有七成機會落在圈內。它不是暴風圈大小。2024 年 9 月，氣象署又得[再發一次說明](https://news.ltn.com.tw/news/life/breakingnews/4798290)：紅圈不是暴風圈，白色虛線也不是颱風一定會走的路徑。圈畫對了，讀者還是讀錯，因為圖上沒寫「這是颱風中心有 70% 機會經過的範圍」。颶風錐與颱風潛勢圖怎麼被讀錯、改版後怎麼改，系列之後會有一篇〈颶風錐與颱風潛勢圖〉專門談。

所以每個範圍、區間、陰影帶，圖說都要寫出三件事：

1. **這是什麼東西的範圍**：颱風中心的位置，不是暴風圈；明年的營收，不是平均值。
2. **有幾成機會落在裡面**：70%、90%，或「20 次裡 18 次」。
3. **依據是什麼**：過去五年的預報誤差、模型跑 1,000 次的結果、12 家機構的預測。

## 今晚就能做：把一張預測圖改成可以數的

找一張你最近做的預報、預測或模型輸出的圖，照順序改：

1. **先寫一句「100 次裡幾次」**。把圖上最重要的機率改寫成「像這樣的 100 次裡，大約有 N 次 ___」。寫不出 ___ 是什麼，代表參照群體還沒想清楚，先別畫。
2. **選畫法**。只有一個機率（會不會下雨、會不會出錯）→ 10×10 圖示陣列。一個數值的範圍（幾分鐘到、多少營收）→ 20 顆點的 quantile dotplot。要比較兩個數值、又能放動畫 → HOPs。
3. **控制點數**。dotplot 用 20 顆左右；圖示陣列同一份報告用同樣的格數，不要這張 100、那張 1,000。
4. **標出讀者的決策線**。在讀者要做決定的門檻畫一條線（「你需要 8 分鐘走到站牌」），標出線兩邊各幾顆點。
5. **範圍的圖說寫三件事**：是什麼的範圍、有幾成機會落在裡面、依據是什麼。
6. **配一句文字摘要**。圖下寫「100 次裡 85 次」那句話。文字受信任的程度不輸圖，又能直接當替代文字。
7. **測一次決定，不只測判斷**。請三個人看圖，除了問「有幾成機會」，也問「你會幾點出門」。兩個答案分開記，驗收怎麼設計見[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)。

## 自我檢查

**題一：** 同事做了一張新藥副作用的圖示陣列，用 1,000 格表示 1,000 人中 12 人。另一張舊藥的圖用 100 格表示 100 人中 2 人。直接並排放可以嗎？

<details>
<summary>參考答案</summary>

不行。格數不同會改變讀者感受到的嚴重程度（Galesic 2009：1,000 格看起來比 100 格嚴重），兩種藥的比較會被格數帶偏。兩張都改成 1,000 格：新藥 12 格、舊藥 20 格。改成 100 格的話新藥只剩 1.2 格，畫不出來，所以統一用 1,000 格。

</details>

**題二：** 你要在 App 上顯示外送預計 25 分鐘送達，模型給出的 90% 區間是 18 到 40 分鐘。只畫一條 18 到 40 的橫條，缺什麼？

<details>
<summary>參考答案</summary>

缺三件事：這條是什麼的範圍（送達時間，不是出餐時間）、有幾成機會落在裡面（90%，也就是 10 次裡有 1 次會超出）、依據是什麼（例如過去同時段的訂單）。更好的做法是畫 20 顆點的 quantile dotplot，讓使用者數「30 分鐘以前送到」有幾顆；再配一句文字，例如「20 次裡大約 14 次會在 30 分鐘內送到」（數字依模型輸出填）。

</details>

**題三：** 有人說「研究證明 quantile dotplot 比文字好，所以預測頁一律改用 dotplot」。你會怎麼回？

<details>
<summary>參考答案</summary>

dotplot 比密度圖準，但優勢只有 1–3 個百分點（Kay 2016）。Yang 2024 的選舉預測實驗裡，「100 種結果裡贏 85 種」這種文字摘要和 dotplot 一樣受信任；Oral 2024 也發現估機率估得準，不代表決定做得好。比較穩的做法是兩者都給：一句「100 次裡幾次」的文字，加一張可以數的圖，再拿讀者真正要做的決定去測。

</details>

## 參考資料

- Gigerenzer, G., Hertwig, R., van den Broek, E., Fasolo, B., & Katsikopoulos, K. V. (2005). ["A 30% Chance of Rain Tomorrow": How Does the Public Understand Probabilistic Weather Forecasts?](https://library.mpib-berlin.mpg.de/ft/gg/GG_30_Chance_2005.pdf) *Risk Analysis*, 25(3).
- 潘京婕（2022）。[降雨機率30％不是3成機會會下雨？教育部公布正確意思](https://www.storm.mg/lifestyle/4262943)。風傳媒（含教育部臉書原貼文）。
- National Weather Service Atlanta. [What is the Meaning of PoP](https://www.weather.gov/ffc/pop).
- National Weather Service Paducah. [Precipitation Probability](https://www.weather.gov/media/pah/WeatherEducation/pop.pdf).
- 黃韻文（2023）。[「降雨機率」是機會還是面積 氣象專家解答了](https://www.nownews.com/news/6144348)。NOWnews 今日新聞。
- Galesic, M., Garcia-Retamero, R., & Gigerenzer, G. (2009). [Using Icon Arrays to Communicate Medical Risks: Overcoming Low Numeracy](https://pure.mpg.de/rest/items/item_2099767_4/component/file_2562291/content). *Health Psychology*, 28(2).
- Kandel, J., Liu, J., Wang, A. Z., Tseng, C., & Szafir, D. A. (2025). [Graphical Perception of Icon Arrays versus Bar Charts for Value Comparisons in Health Risk Communication](https://arxiv.org/pdf/2509.16465). arXiv:2509.16465.
- Kay, M., Kola, T., Hullman, J. R., & Munson, S. A. (2016). [When (ish) is My Bus? User-centered Visualizations of Uncertainty in Everyday, Mobile Predictive Systems](https://www.mjskay.com/papers/chi_2016_uncertain_bus.pdf). CHI 2016.
- Fernandes, M., Walls, L., Munson, S., Hullman, J., & Kay, M. (2018). [Uncertainty Displays Using Quantile Dotplots or CDFs Improve Transit Decision-Making](https://www.mjskay.com/papers/chi2018-uncertain-bus-decisions.pdf). CHI 2018.
- Hullman, J., Resnick, P., & Adar, E. (2015). [Hypothetical Outcome Plots Outperform Error Bars and Violin Plots for Inferences about Reliability of Variable Ordering](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0142444). *PLOS ONE*, 10(11).
- Yang, F., Mortenson, C., Nisbet, E. C., Diakopoulos, N., & Kay, M. (2024). [In Dice We Trust: Uncertainty Displays for Maintaining Trust in Election Forecasts Over Time](https://mucollective.northwestern.edu/files/2024-dice.pdf). CHI 2024.
- Oral, B., Dragicevic, P., Telea, A., & Dimara, E. (2024). [Decoupling Judgment and Decision Making: A Tale of Two Tails](https://research-portal.uu.nl/ws/portalfiles/portal/239630068/Decoupling_Judgment_and_Decision_Making_A_Tale_of_Two_Tails.pdf). *IEEE TVCG*, 30(10).
- Mason, H., Cook, D., Goodwin, S., Tanaka, E., & VanderPlas, S. [The Noisy Work of Uncertainty Visualisation Research: A Review](https://arxiv.org/pdf/2411.10482). arXiv:2411.10482.
- Hullman, J. (2020). [Why Authors Don't Visualize Uncertainty](https://arxiv.org/pdf/1908.01697). *IEEE TVCG*, 26(1).
- 中央氣象署。[颱風百問 90：颱風路徑潛勢預報與颱風暴風到達時間及機率的意義？](https://www.cwa.gov.tw/V8/C/K/Encyclopedia/typhoon/typhoon-90.txt)
- 吳亮儀（2024-09-12）。[颱風路徑潛勢圖「越來越大顆」？ 氣象署：不是大小、更不是強度](https://news.ltn.com.tw/news/life/breakingnews/4798290)。自由時報。
