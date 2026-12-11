---
title: "地圖上的面積不是人：面量圖、卡托圖、點圖"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, user-research]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 41
tldr: "先看數字是人數還是比率：確診數、票數這類人數不要直接塗在行政區上，改用大小不同的符號或點圖；比率才用面量圖，而且小區要另外標出來，因為不加圖例時約三到四成讀者會漏看小區的極值。要比「哪邊人多」的選舉圖，考慮卡托圖或格網圖，代價是讀者要花時間學、位置會變形。"
description: "行政區塗色的面量圖什麼時候能用：人數與比率的差別、面量圖在比率資料上的實驗表現、小區極值被漏看的比例、菲律賓與台灣選舉地圖的例子、卡托圖與點圖的代價、麥卡托投影效應的研究，附決策圖、四題檢查與自我檢查。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-map-area-not-people-en)

〈[圓餅、3D 與面積圖示錯在哪](/posts/design/2026-12-10-infographic-pie-3d-area)〉談過一件事：讀者看到兩塊大小不同的圖形，會拿大小去比數量。地圖也是用面積在說話，只是說話的不是設計師，是行政區的邊界。

2014 年九合一選舉後，[銳傳媒一篇評論](https://vigormedia.tw/%e5%be%9e%e4%ba%ba%e5%8f%a3%e5%9c%b0%e5%9c%96%e7%9c%8b%e8%97%8d%e7%b6%a0%e7%89%88%e5%9c%96-9dccc0008ab3/)把台灣各縣市按人口重畫：北北基桃在一般地圖上只占約 10% 的面積，在人口地圖上占了將近四成。同一篇也指出，彰化縣的面積只有隔壁南投縣的四分之一左右，人口卻跟南投、台東、新竹縣三個縣加起來一樣多。媒體用縣市地圖標藍綠版圖時，讀者看到的是土地，不是選民。

選舉、疫情、人口這類資料，什麼時候可以直接在行政區上塗色，什麼時候該換成別的地圖？讀完你能先分辨手上的數字是「人數」還是「比率」，再從面量圖、比例符號、點圖、卡托圖裡挑一種，並知道每一種的代價。

## 先問：這個數字是人數，還是比率

行政區依數值深淺塗色的地圖叫面量圖（choropleth map）。新聞、疫情儀表板、政府報告最常見的就是它。

地圖學者 Mark Monmonier 2005 年的文章〈[Lying with Maps](https://projecteuclid.org/journals/statistical-science/volume-20/issue-3/Lying-with-Maps/10.1214/088342305000000241.pdf)〉把最常見的誤用講得很直接。顏色越深代表越「密」、越「強」，這種塗法適合比率，完全不適合人數。人數要用「越大代表越多」的符號，例如大小不同的圓或方塊。他的原話是：

> while rate data mesh nicely with the choropleth map's darker-means-more rule, count data require bigger-means-more coding.

道理不難懂。確診人數、出生數、得票數，本來就會跟著人口走：人多的縣市數字大，顏色深，地圖只是換個方式畫出人口分布。讀者想知道的「哪裡比較嚴重」，要先除以人口，變成每十萬人確診數、出生率、得票率，才能拿來塗色。分母要選「這件事會發生在誰身上」：多數情況是總人口，長照、托育這類只跟某個年齡層有關的資料，就除以那個年齡層的人數。

Monmonier 也提醒，繪圖軟體不會幫你擋。把人數畫成面量圖時，軟體不會跳出任何警告；有些教學手冊甚至直接拿人數當面量圖的範例。所以這一步只能靠自己檢查。

```diagram
title: 人數不塗色，比率才塗色
desc: 先判斷數值是不是人數或件數。是的話用大小不同的符號或點圖。不是，代表是比率，再問讀者是不是要比哪邊人多：要比的話用卡托圖或格網圖，不用的話用面量圖，並把小區另外標出來。
caption: 決策示意，依本文引用的研究與 Monmonier 的建議整理。
---
<svg viewBox="0 0 640 384">
  <path class="dg-line" d="M240 34V56" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M352 104H420" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M240 148V180" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M352 228H420" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M240 272V304" marker-end="url(#arrow)"/>
  <circle class="dg-dot" cx="240" cy="28" r="6"/>
  <g>
    <path class="dg-box" d="M240 60L352 104L240 148L128 104Z"/>
    <text class="dg-label" x="240" y="94" text-anchor="middle" dominant-baseline="central">是人數或件數？</text>
    <text class="dg-sub" x="240" y="116" text-anchor="middle" dominant-baseline="central">確診數、票數、人口</text>
  </g>
  <g>
    <rect class="dg-box" x="424" y="76" width="192" height="56" rx="6"/>
    <text class="dg-label" x="520" y="95" text-anchor="middle" dominant-baseline="central">比例符號或點圖</text>
    <text class="dg-sub" x="520" y="116" text-anchor="middle" dominant-baseline="central">越大越多，點數可數</text>
  </g>
  <g>
    <path class="dg-box" d="M240 184L352 228L240 272L128 228Z"/>
    <text class="dg-label" x="240" y="218" text-anchor="middle" dominant-baseline="central">要比哪邊人多？</text>
    <text class="dg-sub" x="240" y="240" text-anchor="middle" dominant-baseline="central">選舉、席次</text>
  </g>
  <g>
    <rect class="dg-box" x="424" y="200" width="192" height="56" rx="6"/>
    <text class="dg-label" x="520" y="219" text-anchor="middle" dominant-baseline="central">卡托圖或格網圖</text>
    <text class="dg-sub" x="520" y="240" text-anchor="middle" dominant-baseline="central">面積不再照土地畫</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="144" y="308" width="192" height="56" rx="6"/>
    <text class="dg-label" x="240" y="327" text-anchor="middle" dominant-baseline="central">面量圖</text>
    <text class="dg-sub" x="240" y="348" text-anchor="middle" dominant-baseline="central">小區另外標出來</text>
  </g>
  <text class="dg-edge" x="386" y="92" text-anchor="middle" dominant-baseline="central">是</text>
  <text class="dg-edge" x="250" y="164" text-anchor="start" dominant-baseline="central">否，是比率</text>
  <text class="dg-edge" x="386" y="216" text-anchor="middle" dominant-baseline="central">是</text>
  <text class="dg-edge" x="250" y="288" text-anchor="start" dominant-baseline="central">否</text>
</svg>
```

*動作：打開你的資料表，看要上色那一欄的單位。單位是「人」「件」「票」，就先除以人口（只跟某個年齡層有關的資料，除以那個年齡層的人數），或改用大小不同的符號；單位是「%」「每十萬人」，才往下考慮面量圖。*

## 比率畫成面量圖，讀者其實讀得不錯

讀到這裡，很容易得出「面量圖很爛」的結論。實驗不支持這個說法。

[Słomska-Przech 與 Gołębiowska 2021](https://www.mdpi.com/2220-9964/10/2/69) 找了波蘭 366 名高中生做實驗。同一份資料畫成三種地圖：面量圖、比例符號圖（每區放一個大小不同的符號）、等值線圖（像等高線那樣畫出數值相同的線）。資料是每十萬人的比率，題目包括找極值、讀某區的值、比兩區、找群聚。結果面量圖的正確率最高，受試者也覺得它最容易讀。作者的結論是，面量圖足以應付多數讀圖任務，但「做對看似容易，其實不然」。

所以問題不在面量圖本身，而在兩件事：資料是不是比率，以及讀者要做什麼判斷。比率資料、找大範圍的趨勢、讀某一區的值，面量圖都是合理的預設。

## 小區的極值會被漏看

面量圖真正的弱點，是面積小的區域在畫面上不顯眼。

[Schiewe 2019](https://link.springer.com/article/10.1007/s42489-019-00026-y) 與德國通訊社 dpa 的圖表部門、SPIEGEL ONLINE 合作，找了 260 名讀者做線上測驗，題目是在美國各州地圖上找出最大和最小值。答案落在大州時，九成以上的人找得到；落在小州時，找到的比例掉到六到七成。作者的說法是，大約三到四成的讀者漏看了小區域。加上圖例之後，小區的漏看比例降到一到兩成多，仍然明顯比大區高。

台灣的縣市地圖也有這個結構：新竹市、嘉義市、基隆市在全島地圖上都只是小點，連江縣、金門縣還常被縮進角落的插圖框裡。如果最嚴重的那一區剛好是小區，讀者很可能看不到。

*動作：做完面量圖後，找出數值最高的三個區和最低的三個區。只要其中有小區，就在圖上直接寫出區名和數值，或拉一條指引線到圖外標註；離島放在插圖框時，插圖框也要用同一套色階。*

## 選舉地圖：誰贏了哪一區，不等於多少人投給誰

選舉地圖同時踩到前面兩個問題：選民人數跟土地面積不成比例，而且最常見的畫法是「每區塗上贏家的顏色」，把得票比例壓成二選一。

菲律賓是好例子。2016 年大選時，菲律賓各家媒體都用省級地圖標出各省贏家。[資料公司 Thinking Machines 指出](https://stories.thinkingmachin.es/election2016/)，大約一成人口住在馬尼拉都會區，在地圖上卻只是一小塊，常常得另開插圖。他們改用按登記選民數重畫的卡托圖，結果看得出副總統選舉的另一面：小馬可仕贏的省分比較多，但羅布雷多在中型省分拉開差距，最後全國總得票數領先。

2022 年大選後，一張鄉鎮層級的贏家地圖在網路上爆紅。菲律賓資深記者 [John Nery 在 Rappler 的評論](https://www.rappler.com/voices/thought-leaders/newsstand-fight-erasure-guard-against-exaggeration/)形容它「beautiful, precise – and misleading」：北呂宋三個區域約 58.5 萬名投給羅布雷多的選民，在地圖上完全消失。他建議改用依支持度深淺塗色的地圖，並承認這種圖「aren't as elegant」，但每一票都算進去了。

把得票率壓成兩種顏色，也會改變讀者的判斷。[Furrer 等人 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9908792/) 在美國 2020 年大選前後做了兩次實驗。只分紅藍兩色的州地圖，會讓讀者覺得選民更兩極、自己那一票影響更小。改成連續的深淺漸層，這個效果就減弱，第二次實驗也重現了這一點。

台灣也有人討論過。地理學者葉高華在部落格〈[避免面積誤導的四種方法](https://mapstalk.blogspot.com/2012/03/blog-post.html)〉拿維基百科的立委選區席次圖當例子。他比較了普通地圖、幾種卡托圖、泡泡圖與蜂窩圖，還有用明暗表示人口的 value-by-alpha 地圖。原圖作者回應說，蜂狀圖也會讓不相鄰的選區看起來相鄰。葉高華的結論是，沒有一種畫法十全十美，每一種都同時突顯了、也遮蔽了一些東西。

*動作：做選舉圖前先寫下讀者要回答的問題。問題是「誰贏了哪個選區」，贏家地圖可以用；問題是「多少人支持誰」，改用得票率漸層、卡托圖，或在贏家地圖旁加一條各候選人得票數的長條。*

## 卡托圖與格網圖：修正面積，換來別的代價

卡托圖（cartogram）把每個區域的面積改成跟人口或選民數成比例。物理學者 [Gastner、Shalizi 與 Newman 2005](https://michael-gastner.com/publications/full_text_pub/GastnerShaliziNewman2005.pdf) 用 2004 年美國總統大選示範，開頭就寫：一般的選舉地圖會誤導讀者對候選人支持度的印象，因為人口分布極不均勻。

修正了面積，代價出現在別的地方：

- **形狀和相對位置會變。** 變形卡托圖把區域扭成讀者不熟悉的形狀；每區一格的格網圖（tile map）每格一樣大，小區不會被大區蓋過，但也看不出哪邊人多，人數要寫在格子裡或旁邊加長條；鄰居關係也會亂掉。Schiewe 2019 用一張德國等面積格網圖示範，圖上好幾處邦與邦的鄰接關係被畫錯。
- **不同卡托圖差很多。** [Nusrat、Alam 與 Kobourov 2018](https://www2.cs.arizona.edu/~kobourov/nak-tvcg16.pdf) 讓 33 名受試者比較四種卡托圖，連續變形與 Dorling 圓圈卡托圖表現好、受試者也喜歡；矩形卡托圖是明顯的例外，作者建議小心使用。
- **讀數值不一定變準。** [Fung、Perrault 與 Gastner 2024](https://michael-gastner.com/publications/full_text_pub/FungPerraultGastner2024.pdf) 測試卡托圖要不要加面積圖例和格線：加了之後估計值比較集中，卻偏向低估；比較兩區時，圖例和格線讓讀者答得更慢，準確度沒有提升。

Nusrat 等人整理前人研究時也提到一個反證：加上註記的面量圖，整體上比卡托圖更準、更快。卡托圖適合「誰贏、哪邊人多」這種類別問題，讀精確數值時不一定佔優勢。

*動作：決定用卡托圖時，旁邊放一張小的普通地圖當對照，讓讀者對得到位置；縣市數量不多時（例如台灣 22 個縣市），每格直接寫縣市名，不要靠形狀辨認。*

## 點圖：讓一個點代表固定的人數

點圖（dot map）讓一個點代表固定數量，例如一點代表一萬人或一萬名新生兒，讀者看點的疏密。它避開了行政區邊界：人口集中在哪個角落，點就擠在哪個角落。前提是資料夠細：手上只有各縣市總數時，點只能在縣市範圍內平均撒開，看得出縣市之間的差別，看不出縣市裡哪裡人多；要畫出真正的聚集，需要鄉鎮或村里層級的資料。

Monmonier 在同一篇文章裡，把美國各州出生「數」從面量圖改畫成點陣圖，每個點代表一萬名新生兒。他喜歡這種畫法，因為點可以數，整堆點又像一個大小符號，一眼看得出哪州多。

點圖的讀者實驗很少。最常被引用的是 [Provin 1977 年的研究](https://doi.org/10.1559/152304077784080374)。這篇只查得到摘要，下面的結論都來自摘要，樣本多大、效果多大無法確認。讀者會低估點的數量，對疏密變化也不太敏感。圖例裡放一個已知數量的參考、點畫小一點、底色淡一點，都讀得比較準，不過作者說這部分還不是定論。

*動作：畫點圖時，在圖例寫明「一點＝多少人」，再放一小塊已知數量的點陣（例如 10 個點）當參考；點不要大到互相重疊成一片。*

## 麥卡托投影沒有傳說中那麼可怕

談地圖誤導，常有人舉麥卡托投影：格陵蘭看起來跟非洲差不多大，於是「看久了大家都以為非洲很小」。

投影讓面積失真是幾何事實，但讀者腦中的地圖有沒有因此變形，研究結果不太支持。[Battersby 與 Montello 2009](https://people.geog.ucsb.edu/~montello/pubs/area_estim.pdf) 請受試者估計各州和各國的面積，發現麥卡托這類非等積投影對受試者心中地圖的形狀「幾乎沒有影響」。[Lapon、Ooms 與 De Maeyer 2020](https://www.mdpi.com/2220-9964/9/4/196) 用線上測驗收了 97,082 名受試者的面積估計，結論是準確度會隨投影不同而有差異，但沒有大到讓人腦中的世界地圖變成某一種投影的樣子。

這不代表投影可以亂選。要讀者比較面積時（例如森林覆蓋、國土大小），用等積投影就好；只是不必把麥卡托當成讀者誤會的主要來源。做一般資訊圖時，先處理前面講的人數與比率、小區漏看。

## 同一份疫情資料，四種畫法

假設你手上有各縣市一週的新增確診數，要做一張給一般讀者看的圖。讀者可能想知道不同的事：

| 讀者想知道 | 用什麼 | 為什麼 |
|---|---|---|
| 哪裡病例最多、醫療壓力最大 | 比例符號圖或點圖，直接用確診數 | 這是人數，越大越多最直覺 |
| 哪裡感染風險比較高 | 面量圖，改用每十萬人確診數 | 先除以人口才能比較；小縣市另外標出來 |
| 哪幾個縣市占了全國大部分病例 | 排好序的長條，或每格寫上數字的格網圖 | 要比的是數量排名，土地面積會干擾 |
| 我住的縣市是多少 | 表格，或在地圖上直接標數值 | 查單一數值時，表格最快 |

最常見的錯，是把第一列的確診數拿去畫第二列的面量圖：新北、台中、高雄這些人口最多的縣市顏色最深，讀者以為那裡風險最高，其實只是人最多。

## 四題檢查

1. **要上色的數字是人數還是比率？** 人數不直接塗色。*動作：看單位，是人、件、票，就除以人口或改用比例符號。*
2. **讀者要比的是土地，還是人？** 比人的話，面積會誤導。*動作：寫下讀者看完要說的那一句話；句子裡有「多少人」「哪邊人多」「誰贏」，就考慮卡托圖、格網圖或旁邊加長條。*
3. **最高和最低的區有沒有小區？** 有的話，讀者可能看不到。*動作：在圖上直接標出那幾區的名字與數值；離島插圖框用同一套色階。*
4. **選舉圖有沒有把得票率壓成兩色？** 有的話，讀者會覺得更兩極。*動作：改用支持度深淺漸層，或在贏家地圖旁附上得票率。*

分級的斷點怎麼選、兩張地圖能不能並排比，是另一個問題，留給系列下一篇〈[分級決定結論](/posts/design/2026-12-10-infographic-map-classification-breaks)〉。

## 證據強度

綠點代表「有讀者實驗支持」，黃點代表「編輯部或專家共識」，三種圓點的完整說明見[系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)。

| 規則 | 證據 |
|---|---|
| 人數不要畫成面量圖 | :yellow-circle: 地圖學界共識（Monmonier 2005 與地圖學教科書），還沒有直接比較兩種畫法的讀者實驗 |
| 比率資料用面量圖，讀者讀得不錯 | :green-circle: 有實驗（Słomska-Przech 與 Gołębiowska 2021，波蘭高中生） |
| 小區的極值會被漏看，圖例只能部分改善 | :green-circle: 有實驗（Schiewe 2019，新聞網站讀者，四成多自評為專家） |
| 只分兩色的選舉圖讓讀者覺得更兩極 | :green-circle: 有實驗，並重現一次（Furrer 等人 2023，美國兩黨脈絡） |
| 卡托圖修正面積，但有形狀與位置的代價 | :green-circle: 有實驗，但樣本小（Nusrat 等人 2018、Fung 等人 2024，數十人） |
| 點圖的讀者會低估數量 | 只有 1977 年的舊研究，只查得到摘要；證據弱 |
| 麥卡托投影讓人以為非洲很小 | 實驗不支持（Battersby 與 Montello 2009、Lapon 等人 2020） |

## 自我檢查：四張地圖該不該換

先自己判斷，再看答案。

- **A**：一張各縣市「長照機構數」的面量圖，新北、台中、高雄顏色最深。
- **B**：一張各縣市「65 歲以上人口比例」的面量圖，最高的是嘉義縣，圖上看得很清楚。
- **C**：一張鄉鎮層級的總統大選地圖，每個鄉鎮塗上得票最多的候選人顏色，標題寫「全台政治版圖」。
- **D**：一張各縣市「每十萬人登革熱病例」的面量圖，最高的是嘉義市，但讀者反映看不出哪裡最嚴重。

答案：

- **A 換。** 機構數是件數，跟著人口走，深色只是在畫人口。要看資源夠不夠，改成每萬名長者的機構數再塗色；要看機構在哪，改用比例符號或點圖。
- **B 留著。** 是比率，最高的區面積夠大、看得到。可以再加一句圖說點出最高的縣。
- **C 換，或至少補充。** 贏家地圖把每個鄉鎮的得票比例壓成一種顏色，人少面積大的鄉鎮會被放大。標題說的是「版圖」，讀者會讀成支持度。改用得票率漸層，或在旁邊放各候選人總得票數的長條。
- **D 改標註。** 比率用面量圖沒錯，問題是嘉義市太小。在圖上直接寫出「嘉義市 最高」與數值，或拉一條指引線到圖外。

延伸閱讀：先決定讀者要做什麼判斷再選圖，見〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉；色階本身怎麼挑，見〈[配色的五個決定](/posts/design/2026-12-10-infographic-color-decisions)〉。

## 參考資料

- [Monmonier, M. (2005). Lying with Maps. Statistical Science 20(3)](https://projecteuclid.org/journals/statistical-science/volume-20/issue-3/Lying-with-Maps/10.1214/088342305000000241.pdf)
- [Słomska-Przech, K. & Gołębiowska, I. M. (2021). Do Different Map Types Support Map Reading Equally? ISPRS International Journal of Geo-Information 10(2)](https://www.mdpi.com/2220-9964/10/2/69)
- [Schiewe, J. (2019). Empirical Studies on the Visual Perception of Spatial Patterns in Choropleth Maps. KN – Journal of Cartography and Geographic Information](https://link.springer.com/article/10.1007/s42489-019-00026-y)
- [Thinking Machines (2016). Off the map: An alternative way of visualizing the Philippine election results](https://stories.thinkingmachin.es/election2016/)
- [Nery, J. (2022). Fight against erasure, but guard against exaggeration. Rappler](https://www.rappler.com/voices/thought-leaders/newsstand-fight-erasure-guard-against-exaggeration/)
- [Furrer, R. A. et al. (2023). Red and blue states: dichotomized maps mislead and reduce perceived voting influence. Cognitive Research: Principles and Implications](https://pmc.ncbi.nlm.nih.gov/articles/PMC9908792/)
- [葉高華（2012）。避免面積誤導的四種方法。地圖會說話](https://mapstalk.blogspot.com/2012/03/blog-post.html)
- [鄭良瑩（2014）。從人口地圖看藍綠版圖。銳傳媒](https://vigormedia.tw/%e5%be%9e%e4%ba%ba%e5%8f%a3%e5%9c%b0%e5%9c%96%e7%9c%8b%e8%97%8d%e7%b6%a0%e7%89%88%e5%9c%96-9dccc0008ab3/)
- [Gastner, M. T., Shalizi, C. R. & Newman, M. E. J. (2005). Maps and cartograms of the 2004 US presidential election results. Advances in Complex Systems 8(1)](https://michael-gastner.com/publications/full_text_pub/GastnerShaliziNewman2005.pdf)
- [Nusrat, S., Alam, M. J. & Kobourov, S. (2018). Evaluating Cartogram Effectiveness. IEEE TVCG](https://www2.cs.arizona.edu/~kobourov/nak-tvcg16.pdf)
- [Fung, K. L. T., Perrault, S. T. & Gastner, M. T. (2024). Effectiveness of Area-to-Value Legends and Grid Lines in Contiguous Area Cartograms. IEEE TVCG 30(8)](https://michael-gastner.com/publications/full_text_pub/FungPerraultGastner2024.pdf)
- [Provin, R. (1977). The Perception of Numerousness on Dot Maps. The American Cartographer](https://doi.org/10.1559/152304077784080374)
- [Battersby, S. E. & Montello, D. R. (2009). Area Estimation of World Regions and the Projection of the Global-Scale Cognitive Map. Annals of the AAG 99(2)](https://people.geog.ucsb.edu/~montello/pubs/area_estim.pdf)
- [Lapon, L., Ooms, K. & De Maeyer, P. (2020). The Influence of Map Projections on People's Global-Scale Cognitive Map: A Worldwide Study. ISPRS International Journal of Geo-Information 9(4)](https://www.mdpi.com/2220-9964/9/4/196)
