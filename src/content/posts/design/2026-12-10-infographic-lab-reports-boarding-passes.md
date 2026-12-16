---
title: "檢驗報告與登機證怎麼畫：得獎重設計沒測過，數線加參考點有三個實驗"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, user-research, health, ux]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 72
tldr: "2013 年美國政府辦病歷重設計比賽，230 多件參賽，得獎作品沒有做過使用者測試。密西根大學團隊 2015、2016 年找上千名美國成人做線上實驗，結果是：同一個檢驗值畫在數線上，讀者比較分得出「稍微超標」和「真的危險」；再加一條「很多醫生到這裡才擔心」的線，想馬上打電話或跑醫院的人更少；給慢性病人看的報告，用個人目標範圍取代標準範圍效果最好，兩條並列反而變差。登機證重設計在 2010 年紅遍設計圈，同樣沒人測，2025 年才有一篇 38 人的比較。報告類資訊要加對的參考點，發表前至少找幾個人問「看到這張你會怎麼做」。"
description: "導讀檢驗報告與登機證兩組著名的重設計：Wired 2010 年的血液報告改版、2013 年 Health Design Challenge 的得獎作品與 Tyler Thompson 的登機證，哪些測過、哪些沒有；Zikmund-Fisher 團隊三篇實驗（數線取代表格、危險錨點、目標範圍）怎麼做、量到什麼、作者承認的限制，後來的眼動研究與系統性回顧，以及台灣健康存摺的檢驗結果頁可以怎麼對照。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-lab-reports-boarding-passes-en)

打開「全民健保行動快易通｜健康存摺」App 查抽血結果，超出參考值的數字會變成紅色（[成大醫院病理部的操作說明](https://pathology.hosp.ncku.edu.tw/p/404-1062-271754.php?Lang=zh-tw)）。紅字告訴你「不正常」，卻沒告訴你「多不正常、要不要明天就去掛號」。這個問題在美國吵了十幾年。2010 年《Wired》雜誌找了三組設計師重畫血液報告，2013 年美國衛生部門辦了一場病歷重設計比賽，收到 230 多件作品。同一時期，設計圈還流行另一種自發重設計：把航空公司的登機證重排一遍貼上網。

這些作品都很好看，也都有人轉貼，但幾乎都沒人測過讀者看了會不會做出對的判斷。真正去測的是密西根大學 Brian Zikmund-Fisher 的研究團隊。他們在 2015、2016 年兩次找上千名美國成人做線上實驗。比較的是表格、數線和幾種加了參考點的數線，看讀者會不會因此改變「要不要馬上找醫生」的決定。

讀完你能做兩件事。第一，替報告類資訊（檢驗值、帳單、成績單、儀表板）加上讀者需要的參考點。第二，發表前用最小成本測一次，不只拿給同事看好不好看。

## 一張檢驗報告要幫讀者做什麼決定

檢驗報告不是給人欣賞的。病人拿到它，要做的判斷只有幾種：沒事、下次回診再問、這週掛號、現在就去急診。設計得好不好，看的是讀者能不能分出這幾種情況。

傳統報告只給一個參考點：標準範圍，也就是多數健康的人落在的區間。數值在範圍內是正常，在範圍外就標紅或標 H。問題是「範圍外」包山包海。肝功能指數（ALT）稍微超標和超標很多，在表格上都只是一個紅字。〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉談過，同一份資料，讀者要做的判斷不同，該選的形式就不同。檢驗報告的判斷是「急不急」，這正是後面三篇實驗量的東西。

## 設計師先動手：2010 年 Wired 與 2013 年的比賽

### Wired 的血液報告改版

2010 年 11 月，《Wired》刊出〈[The Blood Test Gets a Makeover](https://www.wired.com/2010/11/ff-bloodwork/)〉。編輯部請達特茅斯醫學院的 Lisa Schwartz 與 Steven Woloshin 把關內容。接著找三組設計師各改一種報告：Mucca Design 改一般血液檢查，[David McCandless](https://informationisbeautiful.net/) 改心臟病風險檢查，Jung + Wenig 改攝護腺特異抗原（PSA）檢查。

改法有幾個共同點。參考範圍從報告最右邊搬到數字旁邊，畫成長條，讀者看得到自己落在哪裡。超出範圍時說明「低一點還是低很多」，再用綠黃紅三色標出需要注意的項目。PSA 報告還依年齡給不同的參考範圍。雜誌自己的定位很清楚，說這些是「proof of concept」（概念驗證），用來反駁「一般人看不懂自己的健康資料」這種說法。文章沒有提到任何讀者測試。

### Health Design Challenge：230 多件作品，沒有一件測過

2012 年底，美國衛生部國家衛生資訊科技協調辦公室（ONC）與退伍軍人事務部合辦 [Health Design Challenge](http://healthdesignchallenge.com/)。題目是重畫退伍軍人部「Blue Button」下載的病歷。原本的病歷是純文字檔，主辦單位自己形容它「looks and feels like a receipt」（看起來像一張收據）。

比賽分整體設計、用藥、病史、檢驗摘要四個獎項（[比賽頁](https://healthdesign.devpost.com/)）。參賽規則只要求交出設計圖或網頁，「不需要負責寫出可運作的版本」，只要做得出來、欄位照臨床摘要的標準格式就好。ONC 隔年 1 月在[部落格](https://healthit.gov/blog/consumer/winners-patient-health-record-graphic-design-contest-announced/)公布結果，說參賽件數創下紀錄。首獎是芝加哥設計公司 gravitytank 團隊的「Nightingale」，[獎金 1.6 萬美元](https://www.vitallaw.com/news/agency-news-winner-of-the-ehr-contest-announced/hld01860c96507bba1000acabd8d385ad169407b)。

[Nightingale 的提案](http://healthdesignchallenge.com/showcase/nightingale/nightingale.pdf)裡，檢驗結果那一頁的說明寫著：結果畫在「doing well」到「concerning」的色帶上，而不是只給「病人看不懂的數字」。每個項目旁邊還有歷次結果的[小折線](/posts/design/2026-12-10-infographic-tufte-beautiful-evidence)、白話解說和改善建議。這個色帶的想法，和後來實驗裡效果最好的漸層數線很接近。但整份提案裡看不到使用者訪談或測試，ONC 的公告也只說評審和策展人「受到啟發」。

公告當時說，策展人會從得獎作品挑出元素，做成開源框架放上 GitHub，讓病歷系統廠商直接套用。後來的成果是 [bbClear](https://github.com/blue-button/bbClear)，作者是檢驗摘要類第二名的 M. Jackson Wilkinson。它的最後一筆程式碼提交停在 2013 年 6 月。這次查證沒找到任何得獎作品或 bbClear 的使用者測試、上線評估或被哪家廠商採用的紀錄。

## 實驗一：同一個數字，從表格換成數線

密西根團隊 2017 年在《美國醫學資訊學會期刊》（JAMIA）發表〈[Graphics help patients distinguish between urgent and non-urgent deviations in laboratory test results](https://pmc.ncbi.nlm.nih.gov/articles/PMC5565988/)〉。論文引言寫明，就作者所知，還沒有實驗測過把檢驗值畫成數線、而不是放在表格裡，會不會改變讀者的解讀。他們提出「數線可能比表格好用」這個假設時，引用的正是 Wired 那篇改版。

### 怎麼做

2016 年 5 月，研究團隊透過市調公司的網路樣本，依年齡與種族配額找美國成人，最後分析 1,620 人。受試者想像自己剛抽完血，在醫院的病人網站上看結果。每個人依序看三項檢驗：血小板、ALT（肝功能）、肌酸酐（腎功能）。每項先給一個略超出標準範圍的值，再給一個嚴重的值，例如 ALT 先看 80，再看 360（單位 U/L）。

受試者隨機分到四種呈現方式之一：

- **表格**：數值、單位、標準範圍，接近醫院系統常見的樣子
- **簡單數線**：灰色長條，只有標準範圍塗綠色
- **色塊數線**：標準範圍外切成紅黃綠色塊，各寫「偏高」「非常低」這類標籤
- **漸層數線**：色塊改成連續漸層，標籤只剩兩端的「low」「high」

每看一個值，受試者用 1 到 6 分回答兩題：「這個結果讓你覺得多驚慌？」「這個問題有多緊急？」接著選打算怎麼做，從「什麼都不做」到「馬上去醫院」。研究看的主要指標是「嚴重值的緊急分數減掉略超標值的緊急分數」，差越大，代表讀者越分得出兩者。

### 量到什麼

嚴重的值，不管哪種呈現，大家都覺得很急。差別出在略超標的值。看表格的人，超過一半對 ALT 80 和 ALT 360 給了一模一樣的緊急分數。換成任何一種數線，多數人都會給嚴重值較高的分數。行為意向也跟著變：ALT 80 用漸層數線看，願意「等下次回診」的人比看表格的多了將近一倍（數字見文末附錄）。

三種數線之間也有差。比較讀者分不分得出輕重，也就是嚴重值和略超標值的緊急分數拉得多開。漸層數線在三項檢驗都比色塊數線好，色塊數線在血小板這項甚至和表格沒有差別。作者的解讀是：色塊多了「非常低」「偏高」這些分類，畫面變複雜，好處被抵掉了；資訊多寡和畫面簡潔之間怎麼取捨，要再研究。效果在血小板最小，因為血小板稍微偏離標準範圍就可能有風險，原本就不該讓人放心。

作者自己點出的限制有兩個。第一，情境是假設的，受試者看的不是自己的檢驗值，少了真實病人的焦慮。第二，數線要畫多寬沒有標準答案。範圍畫得窄，小變化看起來很大；畫得寬，多數結果會擠在一小段裡。每次依數值自動調整刻度也不是解方。已有研究清楚顯示，刻度一變，讀者往往沒跟著調整，還是用原本的長短感覺去判斷。

## 實驗二：加一條「很多醫生到這裡才擔心」

同一次招募的受試者裡，還有一組被隨機分去看第五種版面。結果在 2018 年另外發表在《醫學網路研究期刊》（JMIR），篇名〈[Effect of Harm Anchors in Visual Displays of Test Results](https://pmc.ncbi.nlm.nih.gov/articles/PMC5891666/)〉。這組看的是簡單數線，只多了一條線，標著「Many doctors are not concerned until here」（很多醫生到這裡才開始擔心）。這句話經過幾輪病人預試才定稿。線的位置由團隊裡的醫師決定，ALT 放在 160 U/L。

作者把它叫做「危險錨點」（harm anchor）：標準範圍告訴讀者什麼叫正常，危險錨點告訴讀者什麼叫危險，兩個參考點之間的區域就是「不正常但不急」。

```diagram
title: 同一個 ALT 80，三種畫法給讀者的參考點不同
desc: 第一列是表格，只有數值和標準範圍兩個數字，讀者只知道超標。第二列是數線，讀者看得到 80 落在整條可能數值的哪裡，離標準範圍不遠。第三列在數線上多一條「很多醫生到這裡才擔心」的線，位置是研究團隊的醫師定在 160，不是通用標準。80 落在標準範圍和這條線之間，讀者可以讀出「不正常但不急」。
caption: 示意圖，依 Zikmund-Fisher 等人 2017、2018 年論文描述的呈現方式重畫，刻度與配色不是原實驗的圖。
---
<svg viewBox="0 0 640 330">
  <text class="dg-tag" x="24" y="34">表格</text>
  <rect class="dg-box" x="24" y="46" width="592" height="52" rx="6"/>
  <text class="dg-label" x="48" y="72" dominant-baseline="central">ALT</text>
  <text class="dg-label dg-text--warn" x="200" y="72" dominant-baseline="central">80 U/L  H</text>
  <text class="dg-sub" x="400" y="72" dominant-baseline="central">超出標準範圍</text>
  <text class="dg-tag" x="24" y="122">數線</text>
  <rect class="dg-box dg-box--accent" x="24" y="152" width="90" height="16" rx="2"/>
  <rect class="dg-box" x="114" y="152" width="502" height="16" rx="2"/>
  <circle class="dg-point" cx="138" cy="160" r="7"/>
  <text class="dg-small" x="138" y="186" text-anchor="middle">你的結果 80</text>
  <text class="dg-small dg-text--accent" x="69" y="144" text-anchor="middle">標準範圍</text>
  <text class="dg-small" x="24" y="206">0</text>
  <text class="dg-small" x="616" y="206" text-anchor="end">400</text>
  <text class="dg-tag" x="24" y="242">數線＋危險錨點</text>
  <rect class="dg-box dg-box--accent" x="24" y="258" width="90" height="16" rx="2"/>
  <rect class="dg-box" x="114" y="258" width="502" height="16" rx="2"/>
  <path class="dg-line dg-line--warn" d="M261 248V284"/>
  <circle class="dg-point" cx="138" cy="266" r="7"/>
  <text class="dg-small" x="138" y="300" text-anchor="middle">你的結果 80</text>
  <text class="dg-small dg-text--warn" x="269" y="300">很多醫生到這裡（160）才擔心</text>
  <text class="dg-small" x="24" y="320">0</text>
  <text class="dg-small" x="616" y="320" text-anchor="end">400</text>
</svg>
```

結果和預期一樣：危險錨點讓略超標的 ALT 和肌酸酐看起來不那麼急，比另外三種數線都低；嚴重值的緊急程度沒有被拉低。行為意向的差距最明顯：看到 ALT 80 想馬上聯絡醫生或去醫院的人，簡單數線是 56%，加了錨點降到 35%。血小板則幾乎沒有效果。

作者在討論段承認，這個做法要上線有兩個難處。危險錨點本質上是臨床判斷，不同醫師會設在不同地方；同一個數值該不該緊張，也要看病人的狀況，例如第一次診斷和長期追蹤就不同。他們建議先用在「不熟悉、但要長期監測的檢驗」，例如長期吃藥時定期查肝腎功能。

## 實驗三：給慢性病人看的報告，參考點要換掉

第三篇在 2018 年同樣發表在 JMIR，第一作者是 Aaron Scherer，篇名〈[Improving the Understanding of Test Results by Substituting (Not Adding) Goal Ranges](https://pmc.ncbi.nlm.nih.gov/articles/PMC6231727/)〉。資料在 2015 年秋天收集，也是線上樣本，刻意多找了糖尿病患，分析人數超過六千（細節見附錄）。

問題換成：標準範圍不適合你的時候怎麼辦？糖化血色素（HbA1c）的標準範圍是健康人的 4.5% 到 5.7%。第二型糖尿病患的建議目標通常比這個高，年長病人壓得太低反而有風險。受試者想像自己是糖尿病患，醫師說目標是 6.5% 到 7.5%，三個月後在病人網站看到結果。

實驗同時改了三樣東西。第一是結果的值：6.2% 介於標準範圍和目標之間，8.2% 兩者都超過。第二是畫面上的參考點：只有標準範圍、兩個範圍並列，或只有目標範圍。第三是呈現方式：表格、簡單數線或色塊數線。

8.2% 的結果怎麼畫都差不多，大家都看得出太高。差別又出在中間的值。看到 6.2% 的人，畫面上有目標範圍，比較多人答得出「我低於目標」，也比較不沮喪。只放目標範圍，效果又比兩個範圍並列更好。真的有糖尿病的受試者差距最大：問他們「下次結果應該比這次高還是低」，兩個範圍並列時答對的比例，和完全沒給目標範圍時差不多；只放目標範圍，答對的人多了六成以上（數字見附錄）。

色塊數線又一次表現較差。它本身已經有好幾段顏色和分類標籤，再疊上一個目標範圍，讀者更難找到該比較的那一個。作者的解釋是：畫面上有兩個以上的參考範圍，讀者不知道該拿哪一個來比，而且很難忽略標準範圍，即使旁邊就寫著更適合自己的目標。限制同樣是假設情境，作者也提到，誰來定目標範圍（醫院、系統廠商、專家小組、醫師還是病人自己）還沒有共識。

## 實驗之外：真實病人和後來的研究

三篇實驗都是假設情境、網路樣本。之後的研究補了幾塊。

**真實病人看真實版面，結果沒那麼漂亮。** 英國曼徹斯特大學的 Fraccaro 等人 2018 年發表在《BMC 醫學資訊與決策》的[研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC5809992/)，找 20 位腎臟移植病人到眼動實驗室。病人看一整組檢驗組成的低、中、高風險情境，介面有三種：仿照醫院現行系統的基準版，以及兩個加了色條或分組的改版。三種介面判斷正確的比例沒有顯著差別，65% 的病人至少一次低估了需要行動的情況，中風險最難判斷。作者也指出，他們測的是「該行動卻沒行動」，和 Zikmund-Fisher 想降低的「不急卻很緊張」方向相反，不能直接比。

**系統性回顧：多數研究用的是假資料。** 荷蘭馬斯垂克大學 van der Mee 等人 2024 年在 JMIR 的[回顧](https://pmc.ncbi.nlm.nih.gov/articles/PMC11347896/)收了 18 篇研究。結論是帶色塊的橫向長條最受喜愛，加上參考範圍或個人目標範圍能提升理解，也讓讀者比較不會急著聯絡醫生。但 18 篇裡有 16 篇用的是假設的檢驗值，只有一篇看的是受試者自己的真實結果；回顧也指出，行為和記憶幾乎沒人量。

**病人比醫生先看到結果之後。** 美國依《21 世紀治癒法》（21st Century Cures Act）要求檢驗結果一出來就要開放給病人看，常常在醫師判讀之前。Lustria 等人 2026 年在 JMIR 的[回顧](https://pmc.ncbi.nlm.nih.gov/articles/PMC13222930/)整理了 39 篇研究。它提醒，顏色、紅旗、「異常」這類提示可以讓結果更清楚，也可能把輕微偏差放大成警報。病人常因此反覆傳訊息、打電話，確認醫師看過沒有。換句話說，參考點畫得好，只是整個流程的一段。

## 登機證：另一個沒測過、但人人轉貼的重設計

登機證是同一種問題的日常版。2009 年底，Squarespace 的創意總監 Tyler Thompson 在部落格〈[Boarding Pass / Fail](http://passfail.squarespace.com/)〉貼出一張達美航空的登機證，說它像有人「隨機把數字和字母吐在紙上」。他回想自己在甘迺迪機場什麼時候要看登機證，依查看的先後排出航班、登機門、座位、登機區，上午和下午的時間用黑白反轉區分。

2010 年 1 月起，其他設計師紛紛寄來自己的版本，他在同一篇文章裡一則則更新；4 月 [Core77](https://www.core77.com/posts/16434/Tyler-Thompsons-boarding-pass-re-design-pile-on) 報導時用的詞是「pile-on」（一窩蜂跟進）。留言很快有人點出現實限制：機場登機證多用熱感印表機，彩色版印不出來，大片黑底也耗材。Thompson 在文章裡補上這點，也轉貼了 Timoni Grone 一篇考慮系統限制的「實際可行版」。

這股風潮產出了很多好看的版面，但和 Health Design Challenge 一樣，沒有人去量旅客找登機門會不會比較快。直到 2025 年，伊朗的 Abareshi 等人在《國際人因與人體工學期刊》發表[一篇比較](https://doi.org/10.1504/ijhfe.2025.151134)：38 位受試者看九種紙本登機證，其中四種是伊朗航空公司正在用的、五種依人因原則重新設計，量反應時間與錯誤率。[摘要](https://trid.trb.org/View/2655698)說重設計版表現較好，但受試者是年輕、教育程度高的學生，作者自己提醒結果只適用這群人與這些任務。這次只讀到摘要，看不到用了哪些設計、差多少。

## 重設計和實驗各自回答了什麼

設計比賽和設計師的自發重設計有幾個共同點：有前後對照圖、一眼看得出改了什麼、可以轉貼。實驗論文給的是緊急分數和百分比，沒有一張「改造前後」的圖可以傳。再加上比賽規則本身只要求交設計圖，評審看的自然是設計圖。

但這兩組案例不是「設計師錯、研究者對」。Wired 改版提出的想法，成了 JAMIA 論文的研究假設；Nightingale 的色帶，和效果最好的漸層數線長得很像。設計師的直覺方向大致是對的。實驗多回答的是直覺回答不了的細節：色塊和漸層哪個好、參考點加一個還是換一個、對哪種檢驗沒有用。最後一項尤其重要：數線對血小板的幫助最小，危險錨點對它幾乎沒用，只看設計圖的人不會知道。

這也呼應〈[「研究顯示」能信幾分](/posts/design/2026-12-10-infographic-kosara-haroz-replication)〉談到的問題：三篇實驗出自同一個團隊、兩次資料收集，危險錨點那篇拿來對照的三種數線組，就是數線那篇的同一批受試者。結果方向一致，但獨立團隊的重做還很少，Fraccaro 那篇真實病人的研究也沒有直接重做同一個問題。

## 對「看懂」的意思多說了什麼

〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉把「看懂」拆成理解題與行為。檢驗報告的實驗是很好的例子。它量的是讀者打算怎麼做（行為意向），不是追蹤實際行動；喜好反而沒拉開（有量偏好的兩篇裡，各種數線的喜好差異都很小）。用這個標準看，表格最大的問題是讓一半的人分不出 80 和 360，好不好看是其次。

另一個收穫是，「加資訊」不一定讓人更懂。色塊比漸層多了分類標籤，兩個範圍比一個範圍多了目標，結果都變差。〈[什麼時候該用表格，不要畫圖](/posts/design/2026-12-10-infographic-when-to-use-tables)〉說表格適合查精確數字；檢驗報告的讀者真正要的，是「該多擔心」。

## 動手時怎麼用

### 判斷方法：讀者拿這個數字要做什麼決定

做任何報告類資訊之前，先寫下讀者看完要做的決定，再問三個問題：

1. **讀者有哪幾種該做的反應？** 檢驗報告是「沒事／下次問／盡快掛號／馬上就醫」；電費帳單可能是「正常／查查看哪台電器／打電話問電力公司」。
2. **每兩種反應之間的界線在哪？誰定的？** 這條界線就是你要畫的參考點。標準範圍只是其中一條；危險門檻、個人目標、去年同期都可能更有用。界線由誰定要寫出來，因為它是判斷，不是資料。
3. **畫面上有沒有一個以上的參考點在搶？** 有的話，先問能不能用讀者最需要的那個取代其他的，而不是全部疊上去。

### 今晚就能做的三件事

1. 找一份你最近做的報告類圖表（成績單、KPI 儀表板、月報），在每個重要數字旁邊補一個參考點，並用一句話寫出它的意思，例如「低於這條線才需要處理」。
2. 如果畫面上已經有兩條以上的參考線或三種以上的顏色分段，刪到只剩讀者做決定需要的那一條，對照前後版本。
3. 發表前做最小測試：找五個不是同事的人，每人只看一個版本。在同一個版本裡依序給一個輕微、一個嚴重的數字，各問一次「如果這是你的結果，你接下來會怎麼做？」，把答案記下來。兩次答案差不多的版本，就是需要改的版本。

## 附錄：三個實驗的設定

| | 數線取代表格（JAMIA 2017） | 危險錨點（JMIR 2018） | 目標範圍（JMIR 2018） |
|---|---|---|---|
| 資料收集 | 2016 年 5 月 | 同左，同一次收集多一組 | 2015 年 8–10 月 |
| 分析人數 | 1,620 | 1,618（四種數線組） | 6,766（摘要寫 6,776，與內文不一致） |
| 檢驗 | 血小板、ALT、肌酸酐，各一個略超標值和一個嚴重值 | 同左 | HbA1c 6.2% 或 8.2%，糖尿病情境 |
| 比較 | 表格、簡單數線、色塊數線、漸層數線 | 簡單數線＋危險錨點，對照前三種數線 | 只有標準範圍／加上目標範圍／只有目標範圍 × 表格／簡單數線／色塊數線 |
| 主要結果 | 數線讓略超標值的緊急感下降、嚴重值不變；漸層最好 | ALT、肌酸酐略超標值的緊急感與想立刻就醫比例下降；血小板幾乎無效 | 6.2% 時只放目標範圍理解最好、最不沮喪；色塊數線加目標範圍最差 |
| 代表數字 | 看表格的人 56% 對 ALT 80 與 360 給同樣緊急分數；ALT 80 願意等回診：表格 27%、漸層 52% | ALT 80 想馬上聯絡醫生或就醫：簡單數線 56%、加錨點 35% | 表格答對「低於目標」：只放目標 51%、兩範圍並列 44%；糖尿病受試者答對「下次應更高」：只放目標 44%、並列 27%、沒給目標 23% |
| 作者承認的限制 | 假設情境；數線刻度範圍難定 | 假設情境；危險門檻是臨床判斷，因人而異 | 假設情境；誰來定目標範圍未有共識 |

## 參考資料

- Zikmund-Fisher, B. J., Scherer, A. M., Witteman, H. O., et al. (2017). [Graphics help patients distinguish between urgent and non-urgent deviations in laboratory test results](https://pmc.ncbi.nlm.nih.gov/articles/PMC5565988/). *JAMIA*, 24(3), 520–528.
- Zikmund-Fisher, B. J., Scherer, A. M., Witteman, H. O., et al. (2018). [Effect of harm anchors in visual displays of test results on patient perceptions of urgency about near-normal values: Experimental study](https://pmc.ncbi.nlm.nih.gov/articles/PMC5891666/). *Journal of Medical Internet Research*, 20(3), e98.
- Scherer, A. M., Witteman, H. O., Solomon, J., et al. (2018). [Improving the understanding of test results by substituting (not adding) goal ranges: Web-based between-subjects experiment](https://pmc.ncbi.nlm.nih.gov/articles/PMC6231727/). *Journal of Medical Internet Research*, 20(10), e11027.
- Fraccaro, P., Vigo, M., Balatsoukas, P., et al. (2018). [Presentation of laboratory test results in patient portals: Influence of interface design on risk interpretation and visual search behaviour](https://pmc.ncbi.nlm.nih.gov/articles/PMC5809992/). *BMC Medical Informatics and Decision Making*, 18, 11.
- van der Mee, F. A. M., Schaper, F., Jansen, J., et al. (2024). [Enhancing patient understanding of laboratory test results: Systematic review of presentation formats](https://pmc.ncbi.nlm.nih.gov/articles/PMC11347896/). *Journal of Medical Internet Research*, 26, e53993.
- Lustria, M. L. A., Atrinawati, L., Aliche, O., et al. (2026). [Patient experiences with online laboratory test presentations from access to activation: Systematic review](https://pmc.ncbi.nlm.nih.gov/articles/PMC13222930/). *Journal of Medical Internet Research*, 28, e88259.
- Wired (2010-11-29). [The Blood Test Gets a Makeover](https://www.wired.com/2010/11/ff-bloodwork/).
- Health Design Challenge (2013). [d+collab // The Patient Record：得獎作品展示](http://healthdesignchallenge.com/)；[比賽規則與獎項（Devpost）](https://healthdesign.devpost.com/)。
- Panchadsaram, R. (2013-01-17). [Winners of Patient Health Record Graphic Design Contest Announced](https://healthit.gov/blog/consumer/winners-patient-health-record-graphic-design-contest-announced/). HealthIT.gov.
- Legaspi, T. (2013-01-16). [Winner of the EHR contest announced](https://www.vitallaw.com/news/agency-news-winner-of-the-ehr-contest-announced/hld01860c96507bba1000acabd8d385ad169407b). VitalLaw.
- gravitytank (2012). [Nightingale 提案 PDF](http://healthdesignchallenge.com/showcase/nightingale/nightingale.pdf)。
- [blue-button/bbClear](https://github.com/blue-button/bbClear)（GitHub）。
- Thompson, T. [Boarding Pass / Fail](http://passfail.squarespace.com/)（部落格，2009 年底發文，2010 年 1 月起更新）。
- Noe, R. (2010-04-21). [Tyler Thompson's boarding pass re-design pile-on](https://www.core77.com/posts/16434/Tyler-Thompsons-boarding-pass-re-design-pile-on). Core77.
- Abareshi, F., Ershadipour, M., Mokarami, H., & Choobineh, A. (2025). [Usability comparison of boarding pass designs: A human performance analysis among Iranian air travellers](https://doi.org/10.1504/ijhfe.2025.151134). *International Journal of Human Factors and Ergonomics*, 12(3), 183–205.（[TRID 摘要](https://trid.trb.org/View/2655698)）
- 黃冠菁（成大醫院病理部）。[運用「全民健保行動快易通APP」查詢檢驗結果](https://pathology.hosp.ncku.edu.tw/p/404-1062-271754.php?Lang=zh-tw)。
