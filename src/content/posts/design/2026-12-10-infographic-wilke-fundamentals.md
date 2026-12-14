---
title: "醜、壞、錯三種圖怎麼分：Wilke《Fundamentals of Data Visualization》的分級、對 Tufte 的評價，與把檢查清單分成三級"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, agent-skills, lint]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 109
tldr: "Wilke 把有問題的圖分成三級：ugly 是美感問題但讀得對，bad 是知覺問題會讓人讀錯，wrong 是數學上錯、讀不出正確數字。全書標 wrong 的只有 4 張，大多數毛病落在 bad。交給 agent 時，wrong 寫成腳本直接擋，bad 發警告並標明有沒有實驗，ugly 不擋，出幾張小稿讓人挑。"
description: "導讀 Claus O. Wilke 2019 年的《Fundamentals of Data Visualization》（線上全文免費，繁中版《資料視覺化》）：ugly／bad／wrong 三分法的定義與全書例子、比例墨水原則、把 Tufte 放進「歷史文獻」的理由、截斷軸與去雜訊的後續實驗，以及怎麼把自己的檢查清單分三級交給 agent。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-wilke-fundamentals-en)

[Claus O. Wilke](https://clauswilke.com/) 是德州大學奧斯汀分校的整合生物學教授，研究計算生物學與分子演化。他也寫了 cowplot、ggridges 這幾個常用的 R 繪圖套件，並長期替 ggplot2 貢獻程式碼。2019 年他在 O'Reilly 出版《[Fundamentals of Data Visualization](https://clauswilke.com/dataviz/)》。書的來源很具體：他在實驗室裡帶學生和博士後改過上千張圖，同樣的問題一再出現，於是把這些經驗寫成一本書。全書在作者網站免費公開，以 CC BY-NC-ND 4.0 授權。繁體中文版是歐萊禮 2020 年出版的《[資料視覺化：製作充滿說服力的資訊圖表](https://www.books.com.tw/products/0010853444)》（張雅芳譯）。

這篇讀的是線上版。作者在首頁寫明，網站放的是送交出版社校對前的完整原稿，所以引文和紙本可能有字句差異。全書三十章，這篇以第 1 章〈Introduction〉的 ugly／bad／wrong 三分法為主軸。這個分法貫穿全書，每張被標記的圖都是一個判例。最能看出三級怎麼判的例子，集中在四章：第 17 章比例墨水原則、第 19 章配色陷阱、第 23 章資料與脈絡的平衡、第 24 章軸標籤。下面會一一舉出來。書末推薦書目裡對 Tufte 的評語，也一併談。

讀完你能做一件事：把自己的設計檢查清單逐條標上 ugly、bad、wrong 三級。標完就知道哪些交給腳本直接擋、哪些只發警告、哪些留給人挑。對要讓 AI 出圖的人來說，這是決定「agent 遇到這條規則該怎麼處理」最省事的一把尺。

## Wilke 想證明什麼：藝術要做對，科學也不能錯

第 1 章的第一段就是全書的主張：

> Data visualization is part art and part science. The challenge is to get the art right without getting the science wrong and vice versa.

一張圖首先要正確傳達資料，不能誤導；同時要好看，因為刺眼的顏色和失衡的版面會讓讀者更難讀對。他觀察到兩種人各缺一半：科學家多半不會畫出嚴重誤導的圖，美感卻不太行；設計師畫得漂亮，處理資料卻常常很隨便。這本書想同時寫給兩邊。

序言裡還有一句話，決定了這本書該怎麼讀：「please don't take anything I say as gospel.」編輯靠「耳朵」聽出文章好不好；Wilke 說看圖也需要一雙「眼睛」，而這雙眼睛要練很多年。他會交代每個評分的理由，請讀者自己判斷要不要採用。這也提醒了讀這本書的方式：書裡的評分大多是一位資深實作者的判斷，引用實驗的地方不多。

## 全書的骨架：照「要說什麼」分，不照資料型態分

全書分三部。第一部「從資料到視覺化」介紹各種圖型，重點在視覺化的科學面。他刻意照圖要傳達的訊息分章：數量多大、分布長怎樣、部分怎麼組成整體、兩個變數有什麼關係。統計教科書習慣照變數的數量和型態分，例如一個連續變數、兩個類別變數。他對這種分法的評語是「I believe that only statisticians find this organization helpful」。第 5 章〈[Directory of visualizations](https://clauswilke.com/dataviz/directory-of-visualizations.html)〉把所有圖型照訊息排成一頁縮圖索引，選圖時可以直接查。

第二部「圖表設計原則」處理顏色、字級、格線、多圖排版、標題與圖說，重點偏美感。第三部收雜項：圖檔格式、怎麼選繪圖軟體、怎麼用一組圖講故事。整本書只談靜態圖（印刷、網頁、投影片），不談互動和動畫，也不教任何軟體怎麼操作。書裡幾乎所有圖都用 R 的 ggplot2 畫，但書裡一行程式碼都沒有，想看做法要去 [GitHub 原始碼](https://github.com/clauswilke/dataviz)。

## 三分法本身：ugly、bad、wrong

書裡同一份資料常畫成好幾個版本，有的示範該怎麼做，有的示範不該怎麼做。為了讓讀者一眼分辨，Wilke 把有問題的圖蓋上三種章（[第 1 章](https://clauswilke.com/dataviz/introduction.html)）：

- **ugly（醜）**：美感有問題，但圖本身清楚、資訊正確。
- **bad（壞）**：知覺有問題，可能不清楚、讓人困惑、太複雜，或帶有誤導。
- **wrong（錯）**：數學有問題，客觀上就是錯的。

他用同一張長條圖示範三級。原圖是 A＝3、B＝5、C＝4 三根長條。醜的版本用了刺眼的顏色、太搶眼的格線、三種字型三種字級，但數字一樣讀得出來。壞的版本讓每根長條各用一條 y 軸，刻度對不齊，讀者會以為三個數字差不多。錯的版本讓 y 軸從 2 起畫，又把刻度數字全部拿掉。三根長條從 2 往上長，露出來的長度只剩 1、3、2；讀者看不到刻度，不知道底下還藏著 2，沒有任何辦法讀出 3、5、4。

沒蓋章的圖一律視為「至少可以接受」，能直接付印。好圖之間還有高下，但他不替好圖打分數。

他也先講明這套分法的弱點：ugly 最主觀；ugly 和 bad 之間的界線會移動，設計選擇差到干擾知覺時，就該從醜升級成壞。

## 全書的判例：同一份資料，可以錯，也可以只是壞

把全書蓋章的圖排在一起看，三級的分量差很多。在線上版原稿裡，蓋 bad 章的圖約四十張，ugly 二十多張，wrong 只有 4 張。多數毛病屬於「讀得出數字，但會讀錯」。

**wrong 的 4 張**都是數字本身對不上：

1. 第 1 章那張沒有 y 軸刻度的長條圖。
2. [第 3 章](https://clauswilke.com/dataviz/coordinate-systems-axes.html)把對數軸的軸標題寫成「log10(x)」。對數軸上的刻度已經是原始數值，軸標題該寫變數名稱。
3. [第 11 章](https://clauswilke.com/dataviz/nested-proportions.html)用一個圓餅同時畫匹茲堡橋梁的材質（鋼、鐵、木）和年代（早期、現代）。材質三塊（鋼、鐵、木）已經涵蓋所有橋，加起來是 100%。年代只畫了早期和現代兩塊，這兩類橋合計約占 35%；它們同時也在材質那三塊裡，等於被算了第二次，所以切片加起來是 135%。
4. [第 7 章](https://clauswilke.com/dataviz/histograms-density-plots.html)鐵達尼號乘客年齡的密度曲線延伸到負數歲。密度曲線是把每筆資料抹成一小團、再疊起來的平滑曲線，靠近 0 歲的資料會被抹到 0 的左邊。程式不知道年齡不能是負的（換成氣溫，負值就合理），邊界要由畫圖的人告訴它，例如把曲線的範圍限制在 0 歲以上。

第 11 章接著做了一個很有教學價值的對照：同一份橋梁資料改畫成並排長條，就不再要求加總為 100%，所以「技術上沒錯」。但讀者看不出鋼橋和現代橋有重疊，會以為是五種互不相干的橋，所以蓋 bad。從錯降到壞，換掉的是圖型，讀者的誤會還在。

**bad** 最多，幾個代表：

- [第 17 章](https://clauswilke.com/dataviz/proportional-ink.html)夏威夷五個郡的家戶所得中位數，長條從 5 萬美元起畫，夏威夷郡看起來窮得離譜。Wilke 在這章引用 Bergstrom 與 West 的「比例墨水原則」：圖上塗色面積的大小，要跟它代表的數值成比例。長條的長度本身就在表示數值，起點不是 0，長度和終點就說了兩個不同的數字。
- 同一章談到對數軸。一般的軸每走一格，是加上同一個數（0、10、20、30）。對數軸每走一格，是乘上同一個倍數（1、10、100、1000），所以數值差好幾個數量級的資料也擠得進同一張圖。對數軸上沒有 0，往左可以無限延伸，長條從哪裡起畫都是任意選的，長度沒有意義。他的規則是：一般的軸上，長條表示數量，要從 0 起。對數軸上，長條只適合表示比值（例如「是某國的幾倍」），要從 1 起。1 代表「一樣大」，往右是幾倍大，往左是幾分之一。想在對數軸上畫數量，就改用點。
- [第 19 章](https://clauswilke.com/dataviz/color-pitfalls.html)用彩虹色階畫德州各郡的地圖。彩虹色階頭尾顏色接近、亮度忽高忽低，會遮掉資料特徵、凸顯不重要的區段。
- [第 24 章](https://clauswilke.com/dataviz/small-axis-labels.html)開頭那張軸標籤小到要放大才讀得到的散佈圖。

**ugly** 的代表是第 19 章另一張圖：美國各州人口成長的長條，每一州各給一種飽和的顏色，排成一道彩虹。數字讀得出來，顏色沒有表達任何東西，又刺眼，所以只是醜。同一章裡，彩虹用在長條上是 ugly，用在地圖的數值色階上是 bad。差別在於顏色有沒有負責表示數值。

第 24 章的判例則示範了界線怎麼移動。字小到讀不清楚，是 bad。字讀得到，但跟圖比起來太小、版面失衡，降成 ugly。字放太大、資料點相對太小，也是 ugly。Wilke 說，如果讀者只能從整本書帶走一件事，就帶走這條：軸標籤和註解多半太小，因為大家都在大螢幕上預覽。他的檢查方法很簡單：把圖縮到實際印出來的寬度，或走到房間另一頭看。

## 格線該刪到哪裡：Wilke 和 Tufte 的分歧

Edward Tufte 是耶魯大學的統計學家。他 1983 年出版的《The Visual Display of Quantitative Information》，帶起了「資料墨水比」這個詞：圖上用來畫資料的墨水，占整張圖墨水的比例。他主張這個比例要盡量拉高，能刪的格線、框線就刪。站上另一篇談過他對投影片的批評：〈[PowerPoint 讓人變笨嗎](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia)〉。

Wilke 在[第 23 章](https://clauswilke.com/dataviz/balance-data-context.html)用同一張圖示範兩人的分歧。鐵達尼號存活人數畫成六格小長條圖，照極簡的方向拿掉每格的底色和格線後，長條像浮在空中，也分不清哪根屬於哪一格。他說這張圖看起來「更像一件現代藝術品」，蓋 bad。補回淡灰底和細橫線，六格才各自成形。反方向也會出事：框線、密集格線、圖例外框全留著的散佈圖，資料點會被淹沒。

Tufte 的原話其實是「Maximize the data–ink ratio, within reason」。Wilke 說問題出在「within reason」常被忘記，連 Tufte 自己在書的後半也推薦了「既不優雅、也不好讀」的極簡設計。所以他在[書末推薦書目](https://clauswilke.com/dataviz/bibliography.html)把這本書放進「Historical texts」，評語是它「recommends an excessively minimalistic plot design」。做報表時的取捨很實際：留下讀者對照數值需要的那幾條淡色格線，其餘的框和格線刪掉。

## 後來的研究補了什麼

書裡多數評分是作者的眼光。幾條後來有實驗檢驗的規則，結果大致站在他那一邊，也有一處走得比他更遠。

**截斷的座標軸。**Wilke 把從 5 萬美元起畫的長條歸為 bad，也就是知覺問題，不是數學錯誤：軸上有刻度，讀者其實讀得出正確數字。[Correll、Bertini 與 Franconeri 2020 年的線上實驗](https://arxiv.org/abs/1907.02035)支持這個歸類，還補了兩點。第一，截斷讓讀者覺得差距變大，折線圖也一樣，跟長條圖之間沒有穩定的差別。Wilke 在第 17 章其實已經說過，那張臉書股價圖就算沒有塗色，y 軸範圍也有問題，這個實驗證實了他的說法。第二，畫上斷軸記號也救不回來，而且讀者把數值報得很準的時候，誇大的感覺仍然存在。換句話說，bad 不代表比 wrong 輕微。截斷軸的誇大效果拿標註壓不掉，因為讀者明明讀對了數字，觀感還是被帶偏。這條實驗細節在系列的〈[編輯部的規則，哪些有證據](/posts/design/2026-12-10-infographic-newsroom-rules-evidence)〉有更完整的說明。

**極簡到什麼程度。**Wilke 反對 Tufte 式的極簡，靠的是自己的判例。後來的綜述支持這個立場。[Franconeri 等人 2021 年](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)整理之後發現：去雜訊能不能讓圖更好看，證據好壞參半；能不能讓人讀得更快更準，幾乎沒有證據。細節見〈[讓重點跳出來：聚焦勝過去雜訊](/posts/design/2026-12-10-infographic-focus-over-declutter)〉。不過「刪到哪裡剛好」至今沒有實驗給出界線，第 23 章的判例仍是作者的眼光。

**圓餅。**多數作者直接否定圓餅，Wilke 在[第 10 章](https://clauswilke.com/dataviz/visualizing-proportions.html)專門寫了一節「A case for pie charts」。例子是 1976–1980 年的西德聯邦議院：執政的 SPD 加 FDP 只比 CDU/CSU 多一點點，這件事只有圓餅一眼看得出來。他說讀圓餅時我們看的多半是面積，不是角度。[Skau 與 Kosara 2016 年](https://kosara.net/papers/2016/Skau-EuroVis-2016.pdf)把圓餅的弧長、角度、面積拆開測，發現角度是最不重要的線索。這跟 Wilke 的說法一致（見〈[圓餅、3D 與面積圖示錯在哪](/posts/design/2026-12-10-infographic-pie-3d-area)〉）。

**記憶度。**第 29 章講到簡潔的圖容易被忘記，引用了 Bateman 等人 2010 年的裝飾圖研究，主張用代表資料本身的圖示提高記憶度。2023 年別的團隊重做了四次，長期記憶的優勢在線上表單版消失，見〈[裝飾圖表比較好記嗎](/posts/design/2026-12-10-infographic-bateman-useful-junk)〉。

**三分法落到工具裡。**沒有人專門拿實驗檢驗三分法本身，但後來的視覺化 linter（自動檢查圖表規則的程式）各自畫出了很接近的界線。[VizLinter](https://arxiv.org/abs/2108.10299)（2021）的 41 條規則，只管讓圖不合法、畫不出來或資料呈現錯誤的構造問題。論文明講不處理知覺與美感：「Due to subjective considerations, there is no clear right or wrong judgment for such errors.」更早的 [McNutt 與 Kindlmann 2018 年](https://www.mcnutt.in/assets/McNutt_Kindlmann_2018.pdf)則把 linter 定位成拼字檢查：規則可以依品味調整，必要時可以略過，它只對使用者正在做的圖給意見。程式能可靠判斷的大約是 wrong，加上一部分量得出來的 bad；剩下的都要人來判斷。

## 這本書今天還值不值得讀

值得，而且門檻很低：全文免費，三十章大多能單獨讀。對要做圖的人，最實用的是第 5 章的圖型索引，第 4 和 19 章的配色，以及第 17、23、24 章。第 19 章附了全書使用的 Okabe–Ito 八色色盤色碼，這組顏色對色覺障礙的讀者也分得開（配色怎麼顧到色盲讀者，見〈[配色的五個決定](/posts/design/2026-12-10-infographic-color-decisions)〉）。對要把設計規則交給 agent 的人，三分法本身就值得讀第 1 章，再挑一兩章看判例怎麼套到真的圖上。

讀的時候要記得三個範圍限制。第一，它是科學圖表的書：散佈圖、分布、趨勢、不確定性，例子多來自生物、人口和股價資料，懶人包、概念圖、解說影片不在範圍內。第二，它只談靜態圖，也沒有中文排版的規則。第三，大部分評分是作者的眼光，引用的實驗不多，他自己也請讀者別當聖經。把書裡的規則寫進自己的清單時，先分清哪條有實驗、哪條是 Wilke 的判斷。

## 證據強弱之外，再問違反的後果

這個系列一直在問同一件事：一條設計規則，背後是實驗、業界共識，還是作者主張？Wilke 的三分法多問了一件事：**違反這條規則，後果有多嚴重、誰判得出來**。

證據強弱和嚴重程度是兩回事。「長條從 0 起畫」在 Wilke 的分類只是 bad，卻有 Correll 的實驗支持。「對數軸的軸標題要寫變數名稱」是 wrong，不需要實驗，數學就判得出來。「格線要淡」是 ugly，只有作者的眼光。一條規則要交給誰處理，證據和後果兩件事都要看。

## 把檢查清單分成三級

替一條規則分級時，照順序問兩個問題：

1. **違反這條規則時，就算讀者把圖放大、慢慢看，還拿得到正確的數字嗎？**拿不到，就是 wrong。wrong 的毛病在圖本身：刻度缺了、加總超過 100%、畫到不可能的數值，圖上根本沒有正確答案。
2. **拿得到，但讀者照一般方式看，很可能讀錯、誤會或看不懂嗎？**會，就是 bad；不會，只是不好看，就是 ugly。

用第 24 章的字級當例子。字小到讀不清楚，讀者瞇眼看會很吃力，但把圖放大，刻度上的數字都是對的，所以第一題的答案是「拿得到」，不是 wrong。照一般的閱讀距離看，很多人會讀錯或乾脆放棄，所以是 bad。字讀得到、只是跟圖比起來偏小，讀者不會因此讀錯，就是 ugly。

```diagram
title: 用兩個問題把一條規則分到三級
desc: 先問違反這條規則時，讀者就算放大慢慢看，還能不能從圖上拿到正確數字。不能，就是 wrong，寫成腳本直接擋下。能的話，再問讀者會不會因此讀錯或誤會。會，就是 bad，發警告並標明證據；不會，就是 ugly，不擋，出幾張小稿讓人挑。
caption: 依 Wilke 第 1 章的三級定義整理成判斷流程；處理方式是本站建議，不是書裡的內容。
---
<svg viewBox="0 0 640 330">
  <defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
  <path class="dg-line" d="M200 70H250" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M110 110V200" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M450 70H476" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M350 110V200" marker-end="url(#arrow)"/>
  <g>
    <rect class="dg-box" x="20" y="30" width="180" height="80" rx="6"/>
    <text class="dg-label" x="110" y="58" text-anchor="middle" dominant-baseline="central">放大慢慢看，讀者還拿</text>
    <text class="dg-label" x="110" y="82" text-anchor="middle" dominant-baseline="central">得到正確的數字嗎？</text>
  </g>
  <text class="dg-small" x="225" y="56" text-anchor="middle" dominant-baseline="central">拿得到</text>
  <text class="dg-small" x="134" y="155" text-anchor="start" dominant-baseline="central">拿不到</text>
  <g>
    <rect class="dg-box" x="250" y="30" width="200" height="80" rx="6"/>
    <text class="dg-label" x="350" y="58" text-anchor="middle" dominant-baseline="central">讀者很可能因此</text>
    <text class="dg-label" x="350" y="82" text-anchor="middle" dominant-baseline="central">讀錯或誤會嗎？</text>
  </g>
  <text class="dg-small" x="463" y="56" text-anchor="middle" dominant-baseline="central">不會</text>
  <text class="dg-small" x="374" y="155" text-anchor="start" dominant-baseline="central">會</text>
  <g>
    <rect class="dg-box" x="20" y="200" width="180" height="100" rx="6"/>
    <text class="dg-label" x="110" y="226" text-anchor="middle" dominant-baseline="central">wrong</text>
    <text class="dg-sub" x="110" y="252" text-anchor="middle" dominant-baseline="central">寫成腳本</text>
    <text class="dg-sub" x="110" y="274" text-anchor="middle" dominant-baseline="central">直接擋下</text>
  </g>
  <g>
    <rect class="dg-box" x="250" y="200" width="200" height="100" rx="6"/>
    <text class="dg-label" x="350" y="226" text-anchor="middle" dominant-baseline="central">bad</text>
    <text class="dg-sub" x="350" y="252" text-anchor="middle" dominant-baseline="central">發警告</text>
    <text class="dg-sub" x="350" y="274" text-anchor="middle" dominant-baseline="central">標明有沒有實驗</text>
  </g>
  <g>
    <rect class="dg-box" x="476" y="30" width="144" height="80" rx="6"/>
    <text class="dg-label" x="548" y="58" text-anchor="middle" dominant-baseline="central">ugly</text>
    <text class="dg-sub" x="548" y="82" text-anchor="middle" dominant-baseline="central">不擋，讓人挑</text>
  </g>
</svg>
```

三級各配一種處理方式：

| 級別 | Wilke 的例子 | agent 怎麼處理 | 怎麼驗收 |
|---|---|---|---|
| wrong | 沒有刻度的長條、加總 135% 的圓餅、對數軸標題寫成 log10(x)、密度曲線跑到負值 | 寫成腳本，違反就擋下，不讓圖輸出 | 故意做一張錯的圖，確認腳本會紅 |
| bad | 長條不從 0 起、彩虹色階的地圖、字小到讀不清楚、看不出重疊的並排長條 | 量得出來的（軸起點、最小字級）寫成腳本發警告；量不出來的寫成是非題給模型，再交給人複核。每條註明「有實驗」或「作者判斷」 | 警告要附理由，讓人決定要不要放行 |
| ugly | 每根長條一種顏色、太搶眼的格線、字和資料點比例失衡 | 不擋。給幾張好的範例，出兩三張不同的小稿讓人挑（見〈[先發散，再收斂](/posts/design/2026-12-10-infographic-diverge-then-converge)〉） | 人的選擇就是驗收 |

這張表跟系列另一篇〈[把設計判斷拆成四種：腳本、知識、範例、人](/posts/design/2026-12-10-infographic-four-kinds-of-judgment)〉可以疊著用。那篇問的是「誰能可靠地說出錯了」，這裡問的是「錯了有多嚴重」。wrong 幾乎都落在腳本；bad 分散在腳本、知識和人三格；ugly 落在範例和人。

分級時有兩個容易犯的錯。第一，別把 bad 當成小問題。截斷軸的例子說明，有些 bad 的誤導比 wrong 更難察覺，因為圖上每個數字都是對的。第二，別把 ugly 寫成硬規則。Wilke 自己說 ugly 最主觀；把「格線一律淡灰」寫成會擋圖的腳本，agent 就會一直交出同一種長相的圖。

## 今晚就能做的事

打開你的設計規範或 skill 檢查清單，挑十條規則，每條旁邊寫一個字母：W、B 或 U。判斷時只問上面那兩題。寫完後檢查三件事：標 W 的有沒有腳本在擋；標 B 的有沒有註明證據來源；標 U 的有沒有被誤寫成會擋圖的規則。最後照 Wilke 第 1 章那四張圖，自己做一張 A＝3、B＝5、C＝4 的長條圖，再做醜、壞、錯三個版本。拿去跑你的檢查，看三個版本各被怎麼處理。

## 參考資料

- [Claus O. Wilke, *Fundamentals of Data Visualization*（線上全文，O'Reilly 2019，CC BY-NC-ND 4.0）](https://clauswilke.com/dataviz/)
  - [Preface](https://clauswilke.com/dataviz/preface.html)、[Ch. 1 Introduction](https://clauswilke.com/dataviz/introduction.html)、[Ch. 3 Coordinate systems and axes](https://clauswilke.com/dataviz/coordinate-systems-axes.html)、[Ch. 5 Directory of visualizations](https://clauswilke.com/dataviz/directory-of-visualizations.html)、[Ch. 7 Histograms and density plots](https://clauswilke.com/dataviz/histograms-density-plots.html)、[Ch. 10 Visualizing proportions](https://clauswilke.com/dataviz/visualizing-proportions.html)、[Ch. 11 Visualizing nested proportions](https://clauswilke.com/dataviz/nested-proportions.html)
  - [Ch. 17 The principle of proportional ink](https://clauswilke.com/dataviz/proportional-ink.html)、[Ch. 19 Common pitfalls of color use](https://clauswilke.com/dataviz/color-pitfalls.html)、[Ch. 23 Balance the data and the context](https://clauswilke.com/dataviz/balance-data-context.html)、[Ch. 24 Use larger axis labels](https://clauswilke.com/dataviz/small-axis-labels.html)、[Ch. 29 Telling a story and making a point](https://clauswilke.com/dataviz/telling-a-story.html)、[Annotated bibliography](https://clauswilke.com/dataviz/bibliography.html)
- [clauswilke/dataviz：全書 R Markdown 原始碼（GitHub）](https://github.com/clauswilke/dataviz)
- [Claus O. Wilke 個人網站](https://clauswilke.com/)
- [《資料視覺化：製作充滿說服力的資訊圖表》繁中版書目（博客來）](https://www.books.com.tw/products/0010853444)
- [Correll, Bertini & Franconeri, Truncating the Y-Axis: Threat or Menace?（CHI 2020）](https://arxiv.org/abs/1907.02035)
- [Franconeri et al., The Science of Visual Data Communication: What Works（Psychological Science in the Public Interest, 2021）](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)
- [Skau & Kosara, Arcs, Angles, or Areas: Individual Data Encodings in Pie and Donut Charts（EuroVis 2016）](https://kosara.net/papers/2016/Skau-EuroVis-2016.pdf)
- [Chen et al., VizLinter: A Linter and Fixer Framework for Data Visualization（IEEE VIS 2021）](https://arxiv.org/abs/2108.10299)
- [McNutt & Kindlmann, Linting for Visualization: Towards a Practical Automated Visualization Guidance System（IEEE VIS 2018 C4PGV workshop）](https://www.mcnutt.in/assets/McNutt_Kindlmann_2018.pdf)
