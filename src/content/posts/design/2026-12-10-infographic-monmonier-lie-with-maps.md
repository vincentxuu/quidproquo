---
title: "哪些簡化是必要的、哪些是操弄：Monmonier《How to Lie with Maps》"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, reading-guide, book, misinformation]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 43
tldr: "地圖把複雜世界壓到平面上，必然要簡化；Monmonier 要讀者分辨的是讓資料看得懂的必要取捨，還是讓作者把話說死的操弄。判斷時問同一份資料還能畫出哪幾張圖，並檢查人數有沒有被塗成面量圖、分級斷點從哪裡來；後來的實驗也提醒，投影本身對讀者腦中地圖的影響比想像小。"
description: "Monmonier《How to Lie with Maps》的核心主張、必然的白色謊言與常見操弄：人數畫成面量圖、預設五級分級、投影的選擇；以及後來的分級、面量圖與麥卡托效應研究怎麼修正它。依出版社公開導論、作者 2005 年回顧文章與第 3 版書評寫成。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-monmonier-lie-with-maps-en)

2025 年 5 月，台灣網路上流傳一組空污地圖對照。同一批 PM2.5 數字，環境部的預報是一排黃色「普通」，民間團體依 WHO 指引自訂色階的版本卻是一片紅紫。選舉地圖也有類似的效果：同一份票數，用一般縣市面積來畫，大台北看起來不占多少分量；按人口重畫，它卻占了將近四成。圖沒有改數字，讀起來卻像兩件事。

1991 年，雪城大學麥斯威爾學院地理學教授 Mark Monmonier 出版了《[How to Lie with Maps](https://press.uchicago.edu/ucp/books/book/chicago/H/bo27400568.html)》。書名前四個字取自 Darrell Huff 1954 年的《How to Lie with Statistics》，寫法也向那本書看齊。它用大量例子告訴讀者，地圖製造者可以怎樣合理地、或惡意地讓一張圖說出特定的話。第 3 版在 2018 年由芝加哥大學出版社出版。他在[導論](https://press.uchicago.edu/dam/ucp/books/pdf/course_intro/978-0-226-43592-3_course_intro.pdf)裡寫，寫這本書是為了培養對地圖的健康懷疑，不是助長犬儒，也不是教人刻意說謊。

這篇沒有讀完整本書。材料包括出版社公開的第 3 版導論全文、Monmonier 2005 年的回顧文章〈[Lying with Maps](https://projecteuclid.org/journals/statistical-science/volume-20/issue-3/Lying-with-Maps/10.1214/088342305000000241.pdf)〉（《Statistical Science》），以及出版社書介。另外也參考 Evan I. Levine 2018 年的第 3 版[書評](https://cartographicperspectives.org/index.php/journal/article/view/1498/)（《Cartographic Perspectives》）。所以這裡只談書的核心主張與它引起的討論，不談章節細節。讀完你能分辨哪一種簡化是必要的、哪一種是在替作者鋪路，並在拿到一張地圖時，用三個問題檢查它。

## 核心主張：不說白色謊言，地圖就說不了真話

Monmonier 在導論開頭就把話說到底：

> Not only is it easy to lie with maps, it's essential. … There's no escape from the cartographic paradox: to present a useful and truthful picture, an accurate map must tell white lies.

意思是：把三維、複雜的世界放到平面或螢幕上，符號一定要比實際物件粗、大，細節一定要刪，不然整張圖會淹沒在無關的資訊裡。這種為了讓關係看得出來而做的扭曲，他叫「白色謊言」（white lies，指為了讓關係看得出來而做的必要失真）。他在 2005 年的文章裡說得更直接：這些白色謊言若是要讓地圖說出真話、又不必把真話埋進無意義的細節裡，就無可避免。

麻煩在於，讀者通常信任地圖，也知道製圖者必須取捨，於是白色謊言成了更嚴重的謊言的入口。他在 2005 年那篇回顧裡補了一句判斷：與其說製圖者常刻意欺騙讀者，不如說「prevaricating mapmakers often lie more to themselves than to an audience」。多數誤導來自不知道自己在操弄的人。友善的繪圖軟體和它預設的設定，常是最糟的共犯。

書名說是「如何用地圖說謊」，目標卻是養成懷疑的習慣。導論裡有一句整本書的預警：**同一種情況、同一份資料，可以做出無限多張不同的地圖**，而一張地圖只是其中一張。製圖者可以自由實驗要放哪些特徵、用什麼測量、涵蓋多大範圍、選什麼符號。再挑出最支持自己立場的那張。讀者要記得製圖的自由非常大。

## 必要的簡化與操弄，差在哪裡

把書裡的例子攤開，必要的簡化和操弄長這樣：

| | 必要的簡化（白色謊言） | 操弄 |
|---|---|---|
| 目的 | 讓讀者看懂被壓縮的資料 | 讓讀者得到作者要的結論 |
| 書中例子 | 小村莊用一個圓圈代表，鐵路和公路挪開一點才不會黏在一起；世界地圖不放比例尺 | 出生人數畫成面量圖，圖只是人口的影子；同一份出生率用不同斷點畫成「低得危險」和「高得嚇人」；用麥卡托投影讓蘇聯和中國顯得巨大（書評轉述） |
| 判斷問題 | 這個取捨幫讀者回答他的問題嗎？ | 換一種同樣正當的畫法，結論會不會反過來？ |

先看白色謊言。Monmonier 用美國地質調查所兩種比例尺的地圖對照。同一個小地方，在大比例尺地圖上還是一簇建築，到了小比例尺地圖就變成一個圓圈，鐵路和主要公路也被移開才看得清楚。線條要印得出來，不能比某個寬度更細；在大比例尺地圖上，那條線代表的可能是一條比實際道路還寬的走廊。他也主張，世界地圖不該放比例尺。把球面攤平之後，不同位置、不同方向的距離比例差很多，一條比例尺會讓讀者做出嚴重錯誤的估計。

操弄的第一種是**把人數資料塗成面量圖**。2000 年美國各州出生人數的面量圖，深淺看起來跟出生率差不多，其實只是在畫人口分布：人多的州出生數自然多。顏色越深的本意是代表比率或強度，人數則要用「越大代表越多」的符號，例如一點代表固定人數的點陣圖。他在文章裡抱怨，使用者把人數丟進面量圖時軟體不會跳警告，教學手冊還拿人數當範例。有軟體把比例符號按高度放大，就像 Huff 諷刺過的鋼鐵產量圖，讀者看到的卻是面積。

第二種是**分級決定結論**。他在文章裡說，繪圖軟體給的預設通常是五級等距或五級分位數，而「怎麼分組」幾乎總比「分幾級」更麻煩。他拿 2000 年各州粗出生率示範：等距版看得出猶他州特別高；分位數版把猶他州和其他高出生率州塞進同一級，那個差異就消失了。演算法也常漏掉人一看就懂的斷點，例如全國平均，或變化率地圖上的零（分開增加與減少）。同一份資料，他可以畫出一張把將近四分之三的州放進最低級、看起來生育率低得危險的圖。他也可以畫一張把大半國家塗黑、看起來高得嚇人的圖。兩張都用真實數字。他建議想把資料完整攤給讀者看的人，一定要先畫一條數線（把每個值排在一條軸上）。看到一張圖裡有一個超大的分級、旁邊好幾個超小的分級，也要起疑。

同樣的手法也用在兩張地圖的關聯上。書裡示範用最佳化演算法找斷點，讓兩張本來高度相關的地圖（人口變化和淨遷移）看起來非常相似，或非常不相似。資料沒變，只是切法變了，讀者對兩個現象有多相關的印象就變了。

第三種是**投影與尺度**。2005 年的文章談比例尺和投影時，重點放在小比例尺地圖的失真，以及世界地圖上的比例尺會誤導。Levine 的書評則指出，第 3 版講政治宣傳的一章，就在講麥卡托投影怎麼被用來把蘇聯和中國畫成一個過大的威脅。書評也提到加爾－彼得斯投影（Gall-Peters）在政治上的用途。

## 這本書的證據是哪一種

Monmonier 自己在 2005 年那篇回顧裡承認，第 1 版刻意設計了大量例子，幾乎沒理會學術文獻。第 2 版才由出版社委託增訂，補進 72 筆參考文獻。這說明了這本書的性質。它用示範和作者多年的教學經驗證明「地圖可以這樣被操作」。這一點只要例子成立就成立。讀者實際上會怎麼讀、哪一種分級最容易被讀對，則是後來的實驗才量的。

Levine 的書評也提醒，第 3 版雖然補了影像地圖、禁止性地圖、快速地圖三章，舊章節的更新並不平均。例如政治宣傳一章仍停在冷戰和納粹的例子，沒有接上 2014 年克里米亞之後大量出現的俄羅斯威脅地圖。講公共衛生和資料地圖的章節仍以 1854 年倫敦霍亂地圖為主，沒連到近年的水污染事件。他說，這本書仍然值得讀，但有一些內容讓人感覺是後來補上去的。

## 後來的研究修正了什麼

先看分級和讀者行為。這方面的實驗支持 Monmonier 的擔心：讀者真的會把深淺直接當成數字。Jochen Schiewe 2019 年與德國 dpa 通訊社、《明鏡》線上版合作的 260 人實驗裡，受試者看兩張分級不同、沒有圖例的地圖，問哪張平均值較大。只有 3.8% 選「無法判斷」，93.1% 選了整體看起來比較深的那張。同一個實驗也量到，小面積區域的極端值被大約三到四成的人漏看。

但「哪一種分級最好」和他在出生率例子裡偏好的等距，實驗結果並不一致。[Brewer 與 Pickle 2002 年的實驗](https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/1/84355/files/2024/05/Brewer-Pickle_2002_Epi-Choropleth-Classing_Annals.pdf) 用九組美國死亡率地圖問 56 位受試者一般讀圖題。分位數的答對率最高，自然斷點和改良等距反而較差。同一系列地圖共用圖例後，需要比較兩張圖的題目答對率從四成多升到七成左右。兩邊其實在回答不同的讀者任務：Brewer 與 Pickle 要讀者看整體高低和跨圖比較，Monmonier 要讀者看到猶他州那個極端值。沒有放諸四海都最好的分級，取決於讀者要做的判斷。

再看面量圖本身。Słomska-Przech 與 Gołębiowska 2021 年讓 366 位受試者讀同一份資料，分別畫成面量圖、分級符號圖和等值線圖，面量圖的表現反而最好。這不代表 Monmonier 說錯：他的重點是「人數不要用面量圖」和「小區域的極端值容易被漏看」，不是面量圖這個形式一無是處。把資料型態和讀者任務分開，兩種說法才能並存。

最後是麥卡托效應。Monmonier 和後來的書評都把麥卡托投影當成政治宣傳的現成工具，這說的是製圖者可以怎麼選投影。至於「看多了麥卡托地圖，讀者腦中的世界地圖就變形」這個常見推論，證據比想像中弱。[Battersby 與 Montello 2009 年的實驗](https://people.geog.ucsb.edu/~montello/pubs/area_estim.pdf)發現，非等面積投影（尤其是麥卡托）對受試者腦中地圖的形狀影響很小，甚至沒有。[Lapon 等人 2020 年橫跨 97,082 人的線上研究](https://www.mdpi.com/2220-9964/9/4/196)也發現，投影不同會讓面積估計的準確度有差，但差不到能說腦中地圖反映了某一種投影。幾何失真是事實；讀者的認知會被哪一種投影綁住，不能只憑常識推論。

## 今天還值不值得讀

值得，前提是把它當成一套檢查習慣，不是實驗證據的彙編。Levine 的結論是這本書在當代的相關性不減，不足的地方在於改版不夠徹底。我也會這樣用：前半部講比例尺、符號、分級、顏色和投影的原則仍然清楚。後半部的個別案例要當成歷史個案讀，不要當成今天的現況。

它最耐用的地方是那個開場問題：**這張圖的簡化，是為了讓讀者看懂，還是為了替作者把話說死？** 2025 年台灣的空污對照圖就是現成教材。兩張圖都用了有來源的斷點，差別在斷點回答的是「今天能不能出門」，還是「長期健康風險多大」。另一個差別是小時值和日平均（細節見〈[分級決定結論：同一份空污資料為什麼一邊黃一邊紫](/posts/design/2026-12-10-infographic-map-classification-breaks)〉）。2014 年後的台灣選舉地圖則提醒面積本身就會改變讀者對「哪裡人多」的印象（見〈[地圖上的面積不是人：面量圖、卡托圖、點圖](/posts/design/2026-12-10-infographic-map-area-not-people)〉）。

## 地圖規則裡，哪些是作者主張、哪些有實驗

系列一直問一件事：一條規則是有實驗、只是共識，還是作者主張？Monmonier 這本書站在「作者主張」那一邊，但它給了三樣後來的實驗可以檢驗的東西。第一是白色謊言與操弄的區別。第二是人數和比率不能用同一種顏色深淺來畫。第三是同一份資料可以因斷點而畫出相反的結論。後來的實驗替其中幾條補上證據，也修正了其中幾條過頭的說法。它和系列〈[圓餅、3D 與面積圖示錯在哪](/posts/design/2026-12-10-infographic-pie-3d-area)〉放在一起看更清楚：兩邊都在談「面積拿來表數量」會騙人，只是一個談圖形，一個談整片土地。

## 今晚就能檢查一張地圖的三件事

拿到一張地圖，依序問三個問題：

1. **這個簡化幫誰回答問題？** 先把圖遮住，寫下讀者原本要做的決定。如果這個決定不需要圖裡的取捨，取捨卻仍把讀者推向作者的結論，就是操弄的訊號。
2. **同一份資料還能畫出哪一張圖？** 把數值抄進試算表排成一條數線，看看換個正常的分級、換成比率或人數，結論會不會反過來。會反過來，就表示結論是畫法決定的。
3. **這些預設是誰選的？** 面量圖的顏色、五級分級、投影和比例尺，多半是軟體替使用者選的。每一個都問一句：如果作者要說服我，他會不會選這個？

*今晚的動作：挑一份你要畫成縣市地圖的數字，把要上色的那一欄抄進試算表，除以人口（如果它本來是人數），再排成數線。用等距和分位數各畫一版。兩個版本結論一樣，至少分級沒有改變結論；結論反過來，把斷點和數線一起放進圖說，或改用其他分級再確認。*

## 自我檢查

**一、** 同事把全台各縣市的確診人數直接塗成面量圖，說「看哪個縣市最嚴重」。依 Monmonier 的說法，這張圖主要在畫什麼？

<details>
<summary>參考答案</summary>

主要在畫人口分布：人多的縣市確診數自然多，顏色就深。應該改成每十萬人確診數（比率）來塗色，或改用大小不同的符號、點陣圖來表示人數。

</details>

**二、** 一張騎樓違建數量的縣市地圖，作者用很高興的語氣說「六都以外幾乎都沒有違建」。臉書上有另一個人用同一份資料畫出「各縣市違建普遍」。你要怎麼判斷哪一張可信？

<details>
<summary>參考答案</summary>

先問數字是人數還是比率，再找圖例和斷點。把數字排成一條數線，看斷點是不是把大部分縣市塞進最低一級，或把幾乎一樣的值切開。如果換一個正常的分級就得出相反結論，兩張都只能當作者版本，不能當資料本身。

</details>

## 參考資料

- [Monmonier, M. (2018). *How to Lie with Maps*, 3rd ed. University of Chicago Press](https://press.uchicago.edu/ucp/books/book/chicago/H/bo27400568.html)
- [Monmonier, M. (2018). *How to Lie with Maps*, 3rd ed. — Introduction（出版社公開全文 PDF）](https://press.uchicago.edu/dam/ucp/books/pdf/course_intro/978-0-226-43592-3_course_intro.pdf)
- [Monmonier, M. (2005). Lying with Maps. *Statistical Science*, 20(3), 215–222](https://projecteuclid.org/journals/statistical-science/volume-20/issue-3/Lying-with-Maps/10.1214/088342305000000241.pdf)
- [Levine, E. I. (2018). Review of *How to Lie with Maps, Third Edition*. *Cartographic Perspectives*, 91](https://cartographicperspectives.org/index.php/journal/article/view/1498/)
- [Brewer, C. A., & Pickle, L. (2002). Evaluation of Methods for Classifying Epidemiological Data on Choropleth Maps in Series. *Annals of the Association of American Geographers*, 92(4)](https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/1/84355/files/2024/05/Brewer-Pickle_2002_Epi-Choropleth-Classing_Annals.pdf)
- [Schiewe, J. (2019). Empirical Studies on the Visual Perception of Spatial Patterns in Choropleth Maps. *KN – Journal of Cartography and Geographic Information*, 69](https://link.springer.com/article/10.1007/s42489-019-00026-y)
- [Słomska-Przech, K., & Gołębiowska, I. M. (2021). Do Different Map Types Support Map Reading Equally? *ISPRS International Journal of Geo-Information*, 10(2)](https://www.mdpi.com/2220-9964/10/2/69)
- [Battersby, S. E., & Montello, D. R. (2009). Area Estimation of World Regions and the Projection of the Global-Scale Cognitive Map. *Annals of the Association of American Geographers*, 99(2)](https://people.geog.ucsb.edu/~montello/pubs/area_estim.pdf)
- [Lapon, L., Ooms, K., & De Maeyer, P. (2020). The Influence of Map Projections on People's Global-Scale Cognitive Map: A Worldwide Study. *ISPRS International Journal of Geo-Information*, 9(4)](https://www.mdpi.com/2220-9964/9/4/196)
- [MyGoPen：網傳世衛紫爆的空氣品質地圖？環境部預報自打嘴巴？指標計算方式詳解（2025）](https://www.mygopen.com/2025/05/AQI.html)
- [銳傳媒：從人口地圖看藍綠版圖（2014）](https://vigormedia.tw/%e5%be%9e%e4%ba%ba%e5%8f%a3%e5%9c%b0%e5%9c%96%e7%9c%8b%e8%97%8d%e7%b6%a0%e7%89%88%e5%9c%96-9dccc0008ab3/)
