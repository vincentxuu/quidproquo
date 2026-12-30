---
title: "圖什麼時候比文字省力：Larkin & Simon 1987〈Why a Diagram is (Sometimes) Worth Ten Thousand Words〉、後來的實驗與反證"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, paper-reading, cognition]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 52
tldr: "同樣的資訊，圖比文字省力，是因為一起用的資訊擺在同一處、讀者用眼睛就能看出文字要推算的關係；前提是讀者會讀這種圖。後來的實驗證實滑輪題用圖快好幾倍，但記號要另外學的圖幫不上忙，軟體架構文件裡圖和文字的正確率也沒有差別。"
description: "導讀 Larkin 與 Simon 1987 年的經典論文：它用計算模型而不是受試者實驗說明圖為什麼省力，滑輪題與幾何題怎麼算，後來 Cheng、Bauer 與 Johnson-Laird、Blake 等人的實驗撐起哪些部分，Heijstek 的架構文件實驗又反駁了什麼，以及怎麼判斷一段內容該畫圖還是寫文字。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-larkin-simon-diagrams-en)

1987 年，Carnegie-Mellon 大學研究物理解題的 Jill Larkin 和 Herbert Simon 在《Cognitive Science》發表了〈[Why a Diagram is (Sometimes) Worth Ten Thousand Words](https://mechanism.ucsd.edu/bill/teaching/F12/cs200/Readings/larkin.whyadiagramissometimesworth.1987.pdf)〉。標題玩的是那句「一圖勝萬言」，論文第一段還順便吐槽：引語辭典說這是中國諺語，他們去問了，中國人好像沒聽過。

標題裡真正的重點是括號裡的 Sometimes。這篇論文問的是：同一份資訊，畫成圖和寫成文字，為什麼一個好算、一個難算？這個優勢什麼時候會消失？後來四十年研究「圖解推理」的人，常把它當成起點。

讀完你能做一件事：拿到一段內容時，判斷它該畫圖還是寫成文字；決定畫圖時，知道要檢查哪三件事，這張圖才真的替讀者省力。

## 論文要證明什麼

作者在摘要裡把主張講得很清楚：

> Diagrammatic representations also typically display information that is only implicit in sentential representations and that therefore has to be computed, sometimes at great cost, to make it explicit for use.

白話說：文字裡沒有明講、要讀者自己推出來的東西，圖常常直接畫出來了；在文字裡，這些東西得花力氣算。

結論那段又把範圍收回來：

> None of these points insure that an arbitrary diagram is worth 10,000 of any set of words.

隨便一張圖不會自動勝過文字。圖要省力，得刻意設計成能用上這些優勢，而且只對「知道怎麼讀它的人」有用。整篇論文就在講清楚這兩句之間的條件。

## 同樣的資訊，不同的計算成本

論文先區分兩件事（這組概念 Simon 在 1978 年就提過，這篇把它用到圖和文字上）：

- **資訊等價**：兩種表示法能互相推出對方的全部內容。
- **計算等價**：除了資訊等價，在一種表示法裡容易推出的東西，在另一種裡也一樣容易。

圖和文字可以資訊等價，卻不計算等價。這篇論文刻意把兩邊的資訊做成一模一樣，所以差別只會來自「用起來」。

接著作者把解題拆成三個動作：

- **搜尋**：找出下一步推論需要的那幾條資訊。
- **辨認**：看出手上的資訊符合哪條規則的條件。
- **推論**：套用規則，得到新的資訊。

文字是一條一條排下去的，找東西只能從頭往下掃，需要的幾條還可能相隔很遠。圖把資訊依平面上的位置排，看向某個位置，那裡的東西就一起到手，相關的東西常常就在隔壁。

作者還強調，這個優勢取決於讀者腦中有沒有對應的規則。他們舉了兩個例子。塞爾維亞文和克羅埃西亞文口語幾乎一樣，但一個用西里爾字母、一個用拉丁字母，兩邊讀對方的報紙都很吃力。物理老師常抱怨學生「不肯畫圖」；作者說，學生如果沒有從圖做物理推論的那套規則，圖對他們確實沒什麼用。

這篇論文沒有找受試者做實驗。作者把兩種表示法下的解題過程寫成程式，再數每一步要看多少條資訊。程式用的是產生式系統：一組「條件成立就執行某動作」的規則，是當時模擬人類解題的標準做法。下面兩個例子就是這樣算出來的。

## 滑輪題：省的是搜尋

第一題是力學課本裡的滑輪題：三個滑輪、兩個重物、幾條繩子，已知第一個重物的重量，求第二個重物是它的幾倍。題目用三段文字描述繩子怎麼繞、誰吊著誰。作者說，他們看過的每個人拿到這題，第一件事都是拿紙筆畫出來。

解法只需要四條規則，例如「重物只掛在一條繩子上，這條繩子的張力就等於重物的重量」、「同一條繩子繞過滑輪，兩邊張力相等」。從已知的重物一路往上推，七步算出答案。

難的不是推論，是找資料。作者把題目寫成一串依序排列的敘述，假設程式的注意力只能從清單開頭一條一條往下掃，數出七步總共要檢查 [138 次敘述](https://mechanism.ucsd.edu/bill/teaching/F12/cs200/Readings/larkin.whyadiagramissometimesworth.1987.pdf)。最花力氣的是第一步和最後一步，因為規則要求「沒有別的繩子掛著它」，要確定「沒有」，就得把整份清單看完。

```diagram
title: 文字版最花力氣的，是確認「沒有別的繩子」的那兩步
desc: 滑輪題寫成文字清單時，七步各要檢查的敘述數：第 1 步 25、第 2 步 7、第 3 步 20、第 4 步 19、第 5 步 14、第 6 步 22、第 7 步 31，合計 138。第 1 步與第 7 步都要確認重物沒有掛在別的繩子上，所以要掃過整份清單。
caption: 資料來源：Larkin & Simon 1987 表 2（文字版的計算模型，不是受試者實測）。圖解版論文沒有給對應數字，只說每一步最多看兩個相鄰位置。
---
<svg viewBox="0 0 440 340">
  <text class="dg-sub" x="40" y="32" dominant-baseline="central">要檢查的敘述數</text>
  <line class="dg-grid" x1="48" y1="60" x2="428" y2="60"/>
  <line class="dg-grid" x1="48" y1="140" x2="428" y2="140"/>
  <line class="dg-grid" x1="48" y1="220" x2="428" y2="220"/>
  <text class="dg-sub" x="40" y="60" text-anchor="end" dominant-baseline="central">30</text>
  <text class="dg-sub" x="40" y="140" text-anchor="end" dominant-baseline="central">20</text>
  <text class="dg-sub" x="40" y="220" text-anchor="end" dominant-baseline="central">10</text>
  <text class="dg-sub" x="40" y="300" text-anchor="end" dominant-baseline="central">0</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="114" y="244" width="36" height="56"/>
    <rect class="dg-bar dg-bar--soft" x="166" y="140" width="36" height="160"/>
    <rect class="dg-bar dg-bar--soft" x="218" y="148" width="36" height="152"/>
    <rect class="dg-bar dg-bar--soft" x="270" y="188" width="36" height="112"/>
    <rect class="dg-bar dg-bar--soft" x="322" y="124" width="36" height="176"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="62" y="100" width="36" height="200"/>
  <rect class="dg-bar dg-c-accent" x="374" y="52" width="36" height="248"/>
  <line class="dg-axis" x1="48" y1="300" x2="428" y2="300"/>

  <text class="dg-label dg-text--accent" x="80" y="86" text-anchor="middle" dominant-baseline="central">25</text>
  <text class="dg-sub" x="132" y="230" text-anchor="middle" dominant-baseline="central">7</text>
  <text class="dg-sub" x="184" y="126" text-anchor="middle" dominant-baseline="central">20</text>
  <text class="dg-sub" x="236" y="134" text-anchor="middle" dominant-baseline="central">19</text>
  <text class="dg-sub" x="288" y="174" text-anchor="middle" dominant-baseline="central">14</text>
  <text class="dg-sub" x="340" y="110" text-anchor="middle" dominant-baseline="central">22</text>
  <text class="dg-label dg-text--accent" x="392" y="38" text-anchor="middle" dominant-baseline="central">31</text>

  <text class="dg-sub" x="40" y="320" text-anchor="end" dominant-baseline="central">步驟</text>
  <text class="dg-label dg-text--accent" x="80" y="320" text-anchor="middle" dominant-baseline="central">1</text>
  <text class="dg-sub" x="132" y="320" text-anchor="middle" dominant-baseline="central">2</text>
  <text class="dg-sub" x="184" y="320" text-anchor="middle" dominant-baseline="central">3</text>
  <text class="dg-sub" x="236" y="320" text-anchor="middle" dominant-baseline="central">4</text>
  <text class="dg-sub" x="288" y="320" text-anchor="middle" dominant-baseline="central">5</text>
  <text class="dg-sub" x="340" y="320" text-anchor="middle" dominant-baseline="central">6</text>
  <text class="dg-label dg-text--accent" x="392" y="320" text-anchor="middle" dominant-baseline="central">7</text>
</svg>
```

換成圖解版，同一份資料改用位置當索引：每條敘述掛在一個位置上，注意力只能移到「出現在同一條敘述裡」的相鄰位置。結果每一步最多只有兩個相鄰位置可看，只要檢查掛在這兩個位置上的敘述，不必把整份清單從頭看到尾；偶爾試錯一次也會立刻失敗。論文沒有替圖解版算檢查次數，所以兩邊不能直接比數字，能比的是搜尋範圍：從整份清單縮到兩個位置。同樣七步、同樣四條規則，搜尋幾乎消失了。

作者指出圖還省了第二件事：標籤。文字版要靠 W1、Rp 這些代號，才知道第三段說的「第二個重物」和第一段是同一個東西；圖上，同一個位置就是同一個東西，不用對代號。

## 幾何題：省的是辨認

第二題是幾何證明。兩條截線穿過兩條平行線，在平行線之間相交；其中一條截線平分另一條夾在平行線間的線段。要證明截出來的兩個三角形全等。

這題的難處在另一個地方。題目沒有提到任何角，也沒有說三角形在哪裡；要用的定理卻全都在講內錯角、對頂角、兩角夾一邊。光看文字，規則找不到可以對上的東西。

作者的做法是把「一個人看著圖馬上看得出來的東西」逐一寫成敘述：交點、線段、角、哪一點在線的哪一側、兩個三角形。這些「一眼就看得到」的元素寫出來有 [40 條](https://mechanism.ucsd.edu/bill/teaching/F12/cs200/Readings/larkin.whyadiagramissometimesworth.1987.pdf)，真正靠幾何推論加進去的只有 5 條（包括最後「兩個三角形全等」那條結論）。作者把它寫成程式實際跑一次，結果也一樣：大部分步驟都花在補這些知覺元素上。

換句話說，文字版的大部分工夫花在「把圖上看得見的東西算出來」。畫圖這個動作本身就把這些東西做出來了，看圖的人幾乎不花成本。作者的結論是：圖解表示法最大的差別在辨認。至於推論，兩邊都是同樣四次幾何推論，前面那 5 條就是這四次推論加進去的，沒有差別。

## 不是空間的東西，也一樣

滑輪和幾何本來就是空間問題。作者接著問：如果圖畫的不是實際空間，這些優勢還在嗎？他們看了三種「人造」的圖：經濟學的供需圖、物理的自由體圖，以及氫原子的能階圖。

供需圖是最好懂的例子。橫軸是數量、縱軸是價格，需求線往下斜、供給線往上斜，兩線交點就是均衡價格和數量。對每單位課 k 元的稅，供給線整條往上移 k，交點跟著移動。看圖就能讀出：價格會漲，但漲得比稅少；成交量會減少；需求線越平，價格漲得越少、數量掉得越多。「漲得比稅少」在圖上是：新交點比舊交點高出的距離，比供給線上移的 k 短。作者建議讀者試試只用文字或代數推出同樣的結論。

三種圖都有同樣三個性質：一起用的資訊放在一起、幾乎不需要標籤、用斜率和交點這類一眼可見的特徵承載重要資訊。這讓論文的主張從「空間題目適合畫圖」推廣到「把關係擺成位置，就能省力」。

## 常見的轉述少了什麼

這篇論文常被濃縮成「圖比文字有效，因為一起用的資訊擺在一起」。這句話只有一半。原文還有三個條件，轉述時最容易掉：

- **資訊要真的擺在一起。** 能擺在一起，不代表這張圖有擺；能讓人一眼看出某件事，不代表看出的那件事對解題有用。作者說，這可能就是有些圖幫得上忙、有些圖沒用的原因之一。
- **讀者要有讀這種圖的規則。** 論文最後一段寫得很直白：圖只對知道怎麼利用它的人有用，解題的人往往還得知道怎麼畫出一張好圖。
- **這是計算模型，不是實驗。** 作者自己說，關於心像的部分「沒有新證據可以提供」；整篇的數字是程式裡的檢查次數，不是人的反應時間。圖對真人到底快多少，要等後人去量。

## 後來的實驗撐起了哪些部分

### Cheng 2004：滑輪題真的快好幾倍，但不全是搜尋的功勞

論文發表後十七年，英國 Sussex 大學的 Peter Cheng 指出，似乎一直沒有人直接驗證過論文裡那種滑輪圖真的比文字好解。他在 [Diagrams 2004 研討會](https://adrenaline.ucsd.edu/kirsh/fileupload/Diagrams/whay_diagrams_are_worth.pdf)發表了第一個直接測試。

36 名非工程科系大學生先學同一套四條滑輪規則，再分三組解題：一組看圖，一組看表格，一組看文字敘述。表格是刻意放進來、介於圖和文字之間的呈現方式：它用欄和列把相關資訊對齊，有位置索引，但不像圖那樣把相關東西擺在一起。每人解簡單、中等、複雜三題，量解題時間；正確率幾乎全對，所以不比。

結果：文字組解題時間大約是圖組的 [四到六倍](https://adrenaline.ucsd.edu/kirsh/fileupload/Diagrams/whay_diagrams_are_worth.pdf)。論文的基本主張成立。

但兩個預測落空了。第一，表格有位置索引，照理應該接近圖，實際上只在最複雜那題比文字快，整體更像文字。Cheng 看了受試者的作答紙：36 份裡有 34 份把表格每一格都填滿了，連不在解題路徑上的格子也填。表格讓找資料變容易，卻看不出整個系統的結構，受試者只好全部算一遍。看圖的人看得到繩子和滑輪怎麼連，能直接沿著最短的路徑往下推。

第二，照位置索引的說法，題目越複雜、圖的優勢應該越大，結果圖的優勢在最簡單那題最大。簡單題左右對稱、一條繩子直接連著兩個重物，Cheng 推測，看圖的人可能一眼就看出兩邊一樣重；文字和表格看不出這種捷徑。

Cheng 的結論是：位置索引解釋了一部分，另一部分來自「圖讓人看見整體結構，能先規劃再動手」。這一點 Larkin 與 Simon 的模型沒有算進去。

### Bauer 與 Johnson-Laird 1993：圖也能幫推論，前提是把可能性畫出來

Larkin 與 Simon 認為圖主要幫搜尋和辨認，推論本身跟表示法無關。普林斯頓的 Malcolm Bauer 與 Philip Johnson-Laird 在〈[How diagrams can improve reasoning](http://modeltheory.org/papers/1993diags&reasoning.pdf)〉直接引了這段，然後用實驗挑戰它。

題目是雙重「或」的邏輯推理，例如「Raphael 在 Tacoma 或 Julia 在 Atlanta，或兩者皆是；Julia 在 Atlanta 或 Paul 在 Philadelphia，或兩者皆是。可以推出什麼？」這類題目難，是因為得同時記住好幾種可能的情況。

他們先做了一個預備研究，用橢圓代表城市，再用一個小方塊代表「可以兩者皆是的或」、一個圓圈加叉代表「只能其一的或」。結果圖解組答對 28%，文字組 32%，圖完全沒幫上忙。作者事後的檢討是：這些符號是任意規定的，圖沒有把「有哪幾種可能」畫出來。

正式實驗換了一種圖。一版是電路圖：並聯的開關代表「或」，連動的開關代表兩者不能同時成立。另一版是拼圖：形狀各異的人物塊只塞得進形狀對應的城市槽，要拼出一條通路。受試者是 48 名普林斯頓大學生。看圖的人答對 [74%，看文字的人 46%](http://modeltheory.org/papers/1993diags&reasoning.pdf)，看圖的人作答也比較快。

這個實驗有兩層意思。它撐起 Larkin 與 Simon 的「把隱含的東西畫出來」：圖把每種可能的情況直接擺在眼前，讀者不必自己記。它也修正了原文：當圖把推論需要的可能性畫出來時，推論本身也會變容易。而預備研究那張靠任意符號的圖，正好示範了反面：記號要另外學、結構沒有畫出來，圖就只是換個樣子的文字。

### Blake 等人 2021：一眼看出的事實要對，圖才有用

後來的研究者提出一個和「知覺推論」相近的概念，叫 free ride（免費搭便車）。意思是：把文字翻成圖時，圖自動多出了文字裡要推論才知道的事實。[Blake、Stapleton、Rodgers 與 Touloumis 2021 年](https://link.springer.com/content/pdf/10.1007/s10849-021-09331-0.pdf)第一次用受試者實驗，在集合圖上檢驗它。

題目是五個集合之間的關係（「去過 A 國的人都去過 B 國」「沒有人同時去過 A 和 B」），問的是要推論才知道的事。第一個研究有 404 名線上受試者，分成只看文字，或文字加上歐拉圖、線性圖、文氏圖其中一種。加上歐拉圖或線性圖，表現都明顯變好；加上文氏圖，有時反而明顯變差，有受試者留言說文氏圖「讓事情難很多，只好專心看文字」。

同樣是「把關係畫出來」，圖的畫法決定了讀者一眼看出的是不是他需要的那件事。這和 Larkin 與 Simon 結論裡的那句提醒一致：每張圖都會讓人一眼看出某些事，但不保證那些事對解題有用。

## 反證：軟體架構文件裡，圖沒有贏

前面的實驗都是解題，答案唯一、規則先教好。真實文件呢？

[Heijstek、Kühne 與 Chaudron 2011 年](https://scholarlypublications.universiteitleiden.nl/download/1887/20225/8)在軟體工程研討會 ESEM 發表的實驗，問的正是一般人預設「當然要畫圖」的場合：軟體架構文件。47 名受試者，包含紐西蘭與荷蘭兩所大學的學生，以及一群業界開發者。每個架構同時給一頁文字和一頁 UML 圖；有的架構把細節多寫在文字裡（以文字為主），有的多畫在圖裡（以圖為主），兩種輪流出現。受試者要回答 13 個問題（例如「元件 X 能不能直接驗證使用者」），全程錄影、請他們邊想邊說。

結果和直覺相反：

- 以圖為主或以文字為主，答對題數和作答時間都沒有統計上顯著的差別（顯著指差距大到不太像巧合）。這不等於證明兩種一樣好，只是這個實驗看不出哪邊比較好。
- 連問「誰連到誰」這類拓樸問題，圖也沒有比較有效。
- 主要讀文字的人，答對得反而較多；偏好圖的人，則明顯高估圖的效果。
- 受試者有 77% 母語不是英文，圖也沒有幫他們跨過語言。母語離英文越遠，答對越少。

圖還是有它的角色：13 題裡有 10 題，受試者都先看圖；回答拓樸問題的那一刻，他們也比較常在看圖。作者的建議是兩種都要，就算是拓樸資訊，也要另外用文字寫出來。

這個結果和 Larkin 與 Simon 並不矛盾，反而是他們的條件沒有被滿足的例子。架構圖上的方框和箭頭用的是要另外學的記號（UML；框和箭頭一般會被讀成什麼，見〈[框、線、箭頭不是裝飾](/posts/design/2026-12-10-infographic-boxes-lines-arrows)〉）。一個問題需要的資訊，常常分散在好幾張圖，或根本只寫在文字裡，例如「這個元件負責什麼」。圖能讓人一眼看出結構，問題問的卻常常不是結構。

## 這篇論文今天還值得讀嗎

值得，主要是為了那組區分：資訊等價和計算等價。它讓「要不要畫圖」從品味問題變成一個可以問的問題：讀者要做的那一步推論，在這張圖上要花多少力氣？

讀的時候要記得它的限制：這是兩個解題例子加上三種圖的分析，讀者被假設成已經會規則的解題者，沒有一個真人受試者。後來的實驗大致撐起了它的方向，也補上了它沒算到的東西：圖讓人看見整體結構（Cheng），圖也能幫推論（Bauer 與 Johnson-Laird）。對資訊圖表來說最要緊的修正來自 Heijstek：讀者的任務從解一道題換成查一個事實，圖就不一定贏。

全文 35 頁。滑輪題那一節（第 2 節）最好讀，約十頁就能看懂整個論證。幾何題的表格很難讀，作者自己也說它「難懂是有原因的」，正好示範了文字版的成本。

## 對做資訊圖表的人，這篇補了什麼

做圖的人通常從「讀者要做什麼判斷」開始選形式（見〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉）。這篇把「圖為什麼有用」講到機制：圖替讀者省的是找資料、看出關係、對代號這三種力氣。由此可以推出三件事：

- 讀者要用到的幾條資訊，在圖上要擺在一起。圖上擺得很遠、要靠圖例或代號對照的，等於把文字的搜尋成本搬到圖上。
- 圖一眼讓人看出的那件事，要是讀者需要的那件事。歐拉圖和文氏圖畫的是同一組關係，看出來的東西不同。
- 讀者要會讀這種圖。記號要另外學的圖（UML、自創符號），對沒學過的人，就只是另一種寫法的文字。

反過來，三件事都做不到時，文字或表格可能比較好。要查單一數值、要列很多屬性，表格通常更省力（見〈[什麼時候該用表格，不要畫圖](/posts/design/2026-12-10-infographic-when-to-use-tables)〉）；要講「這個元件負責什麼」這種不是結構的資訊，就寫成句子。至於「研究顯示圖比較好」這類說法能信幾分，可以拿〈[「研究顯示」能信幾分](/posts/design/2026-12-10-infographic-kosara-haroz-replication)〉的三個問題來檢查：這篇的主張大半來自計算模型，直接的人類實驗只有寥寥幾個。

教學文章裡哪種內容畫成哪種圖，本站另有一篇整理：〈[教學文章什麼時候該畫圖](/posts/learning/2026-10-13-diagrams-in-teaching-articles)〉。

## 怎麼判斷：該畫圖還是寫文字

先寫下讀者讀完要做的那一步推論，再問三個問題：

| 問題 | 答「是」 | 答「否」 |
|---|---|---|
| 這一步需要的幾條資訊，在圖上能擺在一起嗎？ | 畫圖，把它們放在相鄰位置 | 寫成文字或表格，依讀者會查的順序排 |
| 圖上一眼看得出的關係（連接、對稱、高低、交點），正是讀者要的那個嗎？ | 畫圖，把那個關係畫成最顯眼的東西 | 換畫法，或直接寫成一句話 |
| 讀者不用另外學記號，就看得懂這張圖嗎？ | 可以只放圖 | 圖旁邊加一段文字，把關鍵關係寫出來 |

三題都是「是」，圖會替讀者省力。有一兩題「否」，先照表上「否」那一欄處理，能換畫法就換；換了還是答不了，就保留圖，再用文字把那幾題的答案寫出來。三題都「否」，寫文字。

今晚能做的事：打開你最近畫的一張架構圖或流程圖，寫下讀者看它時最常問的一個問題，在圖上把回答需要的每一條資訊圈出來。如果圈出來的東西散在圖的兩端、要對照圖例或代號才看得懂，或者答案根本不在圖上，就在圖下方補一段文字直接回答那個問題。

## 參考資料

- Larkin, J. H., & Simon, H. A. (1987). [Why a Diagram is (Sometimes) Worth Ten Thousand Words](https://mechanism.ucsd.edu/bill/teaching/F12/cs200/Readings/larkin.whyadiagramissometimesworth.1987.pdf). *Cognitive Science*, 11, 65–99. [DOI: 10.1111/j.1551-6708.1987.tb00863.x](https://doi.org/10.1111/j.1551-6708.1987.tb00863.x)
- Cheng, P. C.-H. (2004). [Why Diagrams Are (Sometimes) Six Times Easier than Words: Benefits beyond Locational Indexing](https://adrenaline.ucsd.edu/kirsh/fileupload/Diagrams/whay_diagrams_are_worth.pdf). In *Diagrams 2004*, LNAI 2980, 242–260. Springer.
- Bauer, M. I., & Johnson-Laird, P. N. (1993). [How diagrams can improve reasoning](http://modeltheory.org/papers/1993diags&reasoning.pdf). *Psychological Science*, 4(6), 372–378.
- Blake, A., Stapleton, G., Rodgers, P., & Touloumis, A. (2021). [Evaluating Free Rides and Observational Advantages in Set Visualizations](https://link.springer.com/content/pdf/10.1007/s10849-021-09331-0.pdf). *Journal of Logic, Language and Information*, 30, 557–600.
- Heijstek, W., Kühne, T., & Chaudron, M. R. V. (2011). Experimental Analysis of Textual and Graphical Representations for Software Architecture Design. *ESEM 2011*, 167–176. [DOI: 10.1109/ESEM.2011.25](https://doi.org/10.1109/ESEM.2011.25)；全文見 Heijstek 博士論文第 6 章（[Leiden 大學典藏](https://scholarlypublications.universiteitleiden.nl/download/1887/20225/8)）
- [先寫讀者要做的判斷，再選形式：讀值、比大小、看趨勢、找異常各用什麼圖或表](/posts/design/2026-12-10-infographic-task-before-form)
- [什麼時候該用表格，不要畫圖：查值、排名、兩向比較](/posts/design/2026-12-10-infographic-when-to-use-tables)
- [「研究顯示」能信幾分：Kosara 與 Haroz 談視覺化研究為什麼很少被重做](/posts/design/2026-12-10-infographic-kosara-haroz-replication)
- [教學文章什麼時候該畫圖：流程、樹、逐步執行與比較各用哪種表示法](/posts/learning/2026-10-13-diagrams-in-teaching-articles)
