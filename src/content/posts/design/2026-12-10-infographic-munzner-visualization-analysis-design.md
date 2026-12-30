---
title: "先寫 what、why、how 三欄再選圖：Munzner《Visualization Analysis and Design》的表達力、有效性與四層 nested model"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, design, evaluation]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 9
tldr: "Munzner 把選圖拆成 what、why、how 三欄：通道類型要配資料型態（表達力），最重要的屬性放排名最高的通道（有效性），而這套排名只在讀精確值時是預設。她的四層 nested model 主張外層決策錯了會往內傳，每一層的驗證也要對得上那一層的宣稱；三欄寫不出 why，圖就只是挑出來的。"
description: "導讀 Tamara Munzner 2014 年《Visualization Analysis and Design》：what-why-how 三題、標記與通道、表達力與有效性兩條編碼原則、四層 nested model 與立即／下游驗證。依據作者公開的課程投影片、2009 年論文、官網圖解與出版社書介，加上 Michael Gleicher 的課程導讀與教材評論，並對照 2021 年與 2026 年的通道排名研究；附 113 張 CC BY 4.0 圖解的授權說明，以及一份今晚就能填的三欄設計理由表。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-munzner-visualization-analysis-design-en)

2014 年，英屬哥倫比亞大學（UBC）資訊視覺化教授 Tamara Munzner 出版《[Visualization Analysis and Design](https://www.routledge.com/Visualization-Analysis-and-Design/Munzner/p/book/9781466508910)》（A K Peters／CRC Press）。視覺化課程常把它當成「先建立思考方式、再談技術」的教科書。它問 what、why、how 三個問題，再用四層 nested model 把設計和驗證綁在一起。對要自己做圖的人，它最有用的地方是把「為什麼選這張圖」拆成寫得出來、別人可以逐欄挑錯的句子。

這篇沒有讀完整本書的正文。作者沒有公開全書正文。這篇根據她本人公開的[第 5 章標記與通道課程投影片](https://www.cs.ubc.ca/~tmm/courses/547-17/slides/marks.pdf)、[2009 年的 nested model 論文](http://www.cs.ubc.ca/labs/imager/tr/2009/NestedModel/NestedModel.pdf)、[書籍官網](https://www.cs.ubc.ca/~tmm/vadbook/)與[圖解下載頁](https://www.cs.ubc.ca/~tmm/vadbook/figures.html)、[出版社書介與書評](https://www.routledge.com/Visualization-Analysis-and-Design/Munzner/p/book/9781466508910)來寫。另一部分是威斯康辛大學麥迪遜分校 Michael Gleicher 的[課程導讀](http://pages.graphics.cs.wisc.edu/VisSnacks/papers/nested-model)與[教材說明](http://pages.graphics.cs.wisc.edu/VisSnacks/resources/munzner)，以及兩篇後續的通道實驗研究。所以只談書的核心主張和它引起的討論，不逐章介紹。

讀完你能做一件事：替手上任何一張圖寫出 what、why、how 三欄設計理由，再用四層 nested model 問「這一層怕什麼錯、我拿什麼證據檢查」。你也會分清哪些話是作者的框架、哪些有實驗撐著。

## 主張：先回答 what、why、how，再選圖

出版社書介把全書主軸寫成三個問題：「使用者需要看到哪些資料、為了完成任務需要什麼、提議的視覺表徵可以怎麼建構與操作」。翻成白話：先列出讀者要看哪些資料，再寫清楚讀者拿這些資料做什麼任務，最後才決定資料怎麼呈現、怎麼操作。Gleicher 的課程導讀也把這本書記成「整本書圍繞 what／why 與 how 這幾個問題組織」，和出版社書介對得上。

她的第二個核心主張是四層 nested model。2009 年她在《IEEE Transactions on Visualization and Computer Graphics》發表〈A Nested Model for Visualization Design and Validation〉。論文把設計分成嵌套的四層，上層的輸出是下層的輸入。原話是：

> an upstream error inevitably cascades to all downstream levels.

外層選錯，內層做得再精緻也救不回來。論文摘要說，這個模型要給「哪一層該用哪一種方法驗證」一個可依循的準則。它想取代的做法，是把評估方法列成一大張清單，卻不說何時該挑哪一種。

## what、why、how 各在問什麼

把作者的框架攤開成日常問題，大概是這三欄：

- **what（資料抽象）**：畫面上要出現哪些資料屬性，各自是類別、有順序，還是數值？
- **why（任務抽象）**：讀者看完要回答什麼問題、做什麼判斷？是找出最高的一位、比較兩者差多少、看隨時間的變化，還是找出異常？
- **how（視覺編碼與互動）**：用哪些標記（marks）與通道（channels）來表現資料，以及要不要讓讀者縮放、篩選。作者的投影片把 marks 定義成點、線、面積這類幾何基本元素。channels 則是控制標記外觀的性質，例如位置、長度、角度、面積、色相、形狀。

這是套用框架自己填的例子，不是書裡的範例。假設五家門市本月營收要給主管看，他想知道哪一家最高、差多少：

| 欄位 | 你要寫的內容 |
|---|---|
| What | 門市名稱（類別）、本月營收（數值） |
| Why | 找出最大值，並比較它和第二名的差距 |
| How | 長條圖：長條的長度（端點在共同刻度上的位置）代表營收，按營收由高到低排，最高的那家直接標出差額 |

填完就看得出來，how 從什麼地方來：先有 what 和 why，才輪到選標記與通道。若把 why 改成「看這五家近半年的走勢」，what 會多出「月份（有順序）」這個屬性，how 也跟著換成折線圖。

三題是檢查清單，不等於只能從第一欄走到第三欄一次。2009 年的論文也說，真實設計很少是嚴格線性的，會在不同層之間來回。

## 表達力與有效性：通道要配資料型態，重要屬性放排名高的通道

她的第 5 章投影片用兩句話總結視覺編碼的兩條原則：

> effectiveness principle – encode most important attributes with highest ranked channels
>
> expressiveness principle – match channel and data characteristics

有效性在說：最重要的資料屬性，交給排名最高的通道。表達力在說：通道的特性和資料的特性要配對。西門菲莎大學（SFU）CMPT 733 的公開講義也原樣引用這兩句，當成獨立來源的對照。

投影片把通道分成兩組。量值通道對應有順序的屬性。排名由高到低的前五個是：共同刻度上的位置、未對齊刻度上的位置、長度（一維大小）、傾斜／角度、面積（二維大小）。後五個是深度（三維位置）、顏色明度、顏色飽和度、曲率、體積（三維大小）。認同通道對應類別屬性，列了空間區域、色相、動態、形狀。表達力指的是：有大小順序的資料用第一組的量值通道，純類別用第二組的認同通道。把類別畫成長短不一的長條，等於讓讀者讀出不存在的順序。有效性則是接著問：同一組裡哪個通道排前面？主角要讓讀者讀得精確，就放共同刻度上的位置或長度，別讓面積或顏色明度扛主編碼。

排名不是憑感覺排的。同一份投影片放了 Cleveland & McGill 的實驗結果，以及 Heer & Bostock 2010 年在群眾外包平台重做的圖。這兩篇論文也列在延伸閱讀。也就是說，「位置比角度準」這條圖形知覺排序，被拿來當有效性排名的依據。這兩組實驗怎麼做、後來怎麼被重做。站內〈[「位置比角度準」怎麼量出來的：Cleveland & McGill 1984、Heer & Bostock 2010 與後來的重做](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)〉有完整報導。

## 四層 nested model：外層決策錯了，內層再好也救不回來

2009 年論文把視覺化設計拆成四層，每一層都有自己會出的錯，所以每一層需要不同的證據：

| 層級 | 要決定什麼 | 論文列出的風險 |
|---|---|---|
| 1 領域問題 | 目標使用者在哪個領域、用什麼資料、想解決什麼問題 | wrong problem：他們根本不做這件事 |
| 2 任務與資料抽象 | 把領域問題改寫成一般化的操作與資料型態 | wrong abstraction：你給他們看了錯的東西 |
| 3 視覺編碼與互動設計 | 用哪些標記、通道與互動方式支撐這些操作 | wrong encoding/interaction：這樣的呈現沒有用 |
| 4 演算法 | 用什麼計算方法自動算出這個設計、執行得夠快 | wrong algorithm：程式太慢 |

四層像俄羅斯娃娃一層包一層，外層包住內層。外層的錯會一路往內傳：抽象若選錯，再完美的編碼和再快的演算法也做不出解決目標問題的系統。論文有一句話很適合貼在桌邊：別忙著把錯誤的問題解得漂亮。

它也區分兩種驗證時機。立即驗證（immediate）在內層還沒做出來之前就能做，例如訪談目標使用者、拿知覺原則替編碼設計說明理由、分析演算法複雜度。下游驗證（downstream）要等內層完成才能做。例子包括量測系統時間與記憶體、做實驗室研究量受試者的時間與錯誤、觀察部署後的使用與採用率。麻煩在於，外層最有力的證據多半是下游驗證。想知道有沒有誤解使用者的問題，得等系統在真人手上跑；但成果不好時，也可能只是內層任何一層出了差錯。

所以核心紀律是「驗證要對得上宣稱的層級」。演算法跑得快，不能證明編碼設計有效；實驗室裡用研究者自己指定的任務測得準，也不能證明你解決了目標使用者自己的工作問題。論文裡對應的要求是：第 2 層的驗證要讓目標使用者做他們自己的事，而非做研究者指定的抽象操作。

## 作者公開的材料怎麼說同一套框架

把投影片、論文和獨立導讀放在一起，可以看出這套主張的邊界在哪裡。

**版本差異**：2009 年論文用的名稱是領域問題刻畫（domain problem characterization）、資料與操作抽象、編碼與互動技術設計、演算法設計。Gleicher 的導讀整理，書中第 4 章把四層改稱 domain situation、task and data abstraction、idiom、algorithm。這一章也把抽象層對到 what／why、把 idiom 層對到 how。書裡還加了 blocks（每層設計的產出）與 angles of attack（從真實問題往下，或從新技術往上）。這些是 Gleicher 轉述的書中詞彙，不是這篇從正文抄來的。

**作者自承的限制**：2009 年論文最後一節自承，這個模型「errs on the side of oversimplifying the situation」。意思是為了清楚的指引，她刻意簡化了情況。她接著說，把複雜的意義建構拆成低階元件，這種化約假設不太可能完全為真；論文這一段也承認模型不是唯一的做法。Gleicher 比對論文與書章後指出，書章沒有保留這段限制自述。他認為那句但書值得留著。

**公開圖解與授權**：書籍官網列出書中共 113 張圖解開放下載，格式是 PDF，授權是 CC BY 4.0。[圖解下載頁](https://www.cs.ubc.ca/~tmm/vadbook/figures.html)寫明掛名即可使用，指定字串是：

```
Visualization Analysis and Design. Tamara Munzner, with illustrations by Eamonn Maguire. A K Peters Visualization Series, CRC Press, 2014.
```

放出來的是書中的示意圖解（diagram figures）。整本書的圖片與正文不在開放範圍。

## 後來的研究與課程使用者修正了什麼

### 通道排名跟著任務變

有效性排名來自「讀兩個值、判斷比例、量誤差」這類任務。2021 年 Franconeri 等人的回顧指出，這類排名量的是讀值精確度。當讀者要看整組數字的平均或極值這種彙總判斷時，視覺系統快得多。有時以顏色為主的圖反而表現更好，和把顏色排在後面的排名相反。任務換了，排名跟著改。

2026 年 Lee 等人的《Revisiting Channel Effectiveness》把七種通道放到四種任務上比較。結果顯示排名大幅變動。長度雖然讀值準確度頂尖，被注意到並分辨出來的效果只有中等。面積讀精確數值很差，在「跳出來」這類任務卻拿到最高偵測率。作者對「要用顏色讓重點跳出來」的建議是優先選色相，明度和飽和度擺後面。這不代表兩條原則失效。表達力問的是型態配不配，有效性問的是重要屬性放哪裡，仍然可以用。被縮小適用範圍的，是把那張單一排名當成通用排行榜的用法。排名只是讀精確值時的預設，個別讀者的差異也會讓排序鬆動，這在〈[「位置比角度準」怎麼量出來的](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)〉已有討論。

### nested model 被擴充，也提醒它不是流程表

Gleicher 的導讀整理，Meyer、Sedlmair、Quinan 與 Munzner 2015 年後續的 nested blocks and guidelines model 補上 blocks 與 guidelines，書裡採用了一部分。Gleicher 自己在課堂上則把它改成 Scenario、Abstraction、Design、Details 四層。他指出模型是在每層問「怕什麼錯、證據夠不夠」的檢查透鏡。他也強調「recipe is not the model」：可以按順序工作，但驗證是逐層對照，不是走完流程就算過關。他提醒這個模型原本是寫給寫論文、審論文的人看，用來評估視覺化研究。拿來檢查實務設計很順手，出發點仍是研究貢獻的驗證。

### 課程老師怎麼定位這本書

Gleicher 在給自己學生的教材說明裡，說這本書很會給人「思考視覺化的方式」，是他課程最接近主要教科書的一本。他也列出它的邊界。它是給資工研究所學生準備做視覺化研究用的教科書，當工具書查用處有限。書裡幾乎不談實務議題和實作細節，也跳過了知覺、實作與特定設計。他還提醒作者有很強且特定的觀點；雖然思考過、講得清楚，讀者仍要看別的觀點。這篇導讀也把證據等級分清楚。what-why-how 和 nested model 是作者提出的框架；論文用 conjecture（推測）說明設計師常隱含走過這些步驟，並沒有實驗證明「套用框架會讓圖比較好懂」。有實驗基礎的是其中依據圖形知覺實驗排出來的通道排名。

## 這本書今天還值不值得讀

先說出版現況。書籍官網最後更新於 2025 年 7 月，仍只列 2014 年的第一版與第一版的勘誤表；出版社也只列第一版。這本書目前沒有繁體中文譯本。台灣讀者若要讀原文，官網的投影片、課程影片與圖解是最便宜的入口。

值不值得讀，取決於你要從它拿什麼。它給的是一套能檢查的思考結構，把資料、任務、編碼和驗證分層講清楚；這套結構今天仍沒有被取代，課程也一直用。官網列了 2021 年錄製的 22 段課程影片與全部章節的公開投影片，讀者不必只靠文字。要的是最新工具、實作技巧、互動設計或作品研究，就得自己接上這十年的事，Gleicher 的課程評論也指出這本書把這些留給其他讀物。把它當成一張地圖，不是一本操作手冊，會讀得比較順。

對簡報、教學和文章配圖的人，113 張 CC BY 4.0 的圖解還有一個實際好處。書裡的示意圖可以直接放進你的簡報或講義，只要照指定字串掛名。放出來的是 diagram figures，書中的資料圖與正文不在開放範圍。

## 它讓系列多懂了什麼

系列反覆問兩件事：一條規則是有實驗、只是共識，還是作者主張；讀者要做什麼判斷。這本書把第二件事往前推了一步。〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉教你先寫 why。Munzner 補上 what 和 how，讓「選形式」變成三欄都寫得出來的檢查。Mackinlay 1986 年用來自動選圖的表達力與有效性，在 Munzner 這裡變成兩條可以逐張圖回答的原則，並接上圖形知覺實驗的通道排名；來龍去脈見〈[把選圖準則寫成程式：Mackinlay 1986 APT 的表達力、有效性，與一張沒驗證過的排名](/posts/design/2026-12-10-infographic-mackinlay-apt)〉。

nested model 還補了系列原本較少談的一層：驗證要對得上宣稱的層級。把設計判斷寫成 agent 的檢查規則時，這點很直接。資料欄位抓錯是問題表徵和抽象層的錯，圖表 lint 再嚴也抓不到。長條是否從零開始是編碼層的規則，不該拿來證明整張圖回答了讀者的問題。每一條規則先標它在哪一層防什麼錯，再決定用哪一種檢查驗收。

## 今晚就能做的動作

拿你最近做過或正在做的一張圖，花五分鐘填這張表，每一欄只寫一句：

| 欄 | 寫下什麼 | 檢查的老問題 |
|---|---|---|
| What | 畫面上有哪幾個資料屬性，各自是類別、有順序，還是數值 | 有沒有把類別當順序畫，或把順序當類別？ |
| Why | 讀者看完要回答的那一個問題 | 把圖名遮住，還讀得出來嗎？ |
| How | 用哪些 marks、哪個 channel 編碼哪個屬性，最重要的屬性放在哪個 channel | 型態配不配？最重要的屬性有沒有放在適合這個任務的通道？ |

接著在紙上寫四行，替這張圖各寫一種可能出的錯：問題問錯了什麼、抽象錯會長什麼樣、idiom 失效會長什麼樣、實作慢或錯在哪。每一行補一句「我手上的證據是什麼」；想不出證據的那一行，就是下一輪要先補的地方。Why 欄寫不出具體句子時，先別打開繪圖軟體。

## 參考資料

- [Tamara Munzner, Visualization Analysis and Design 官方網站](https://www.cs.ubc.ca/~tmm/vadbook/)
- [書中圖解 PDF 下載頁（CC BY 4.0）](https://www.cs.ubc.ca/~tmm/vadbook/figures.html)
- [Munzner, CPSC 547 第 5 章 Marks and Channels 投影片（2017）](https://www.cs.ubc.ca/~tmm/courses/547-17/slides/marks.pdf)
- [Munzner, A Nested Model for Visualization Design and Validation（IEEE TVCG 2009）](http://www.cs.ubc.ca/labs/imager/tr/2009/NestedModel/NestedModel.pdf)
- [Routledge 書籍頁：書介、目錄與書評](https://www.routledge.com/Visualization-Analysis-and-Design/Munzner/p/book/9781466508910)
- [Michael Gleicher, The Nested Model(s): A Reader's Guide（VisSnacks）](http://pages.graphics.cs.wisc.edu/VisSnacks/papers/nested-model)
- [Michael Gleicher, Munzner: Visualization Analysis and Design（VisSnacks 教材說明）](http://pages.graphics.cs.wisc.edu/VisSnacks/resources/munzner)
- [Franconeri et al., The Science of Visual Data Communication: What Works（Psychological Science in the Public Interest, 2021）](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)
- [Lee et al., Revisiting Channel Effectiveness（IEEE TVCG, 2026）](https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf)
- [SFU CMPT 733 課程講義 Lecture 7a（引用 Munzner 2014 的兩條原則）](https://sfu-db.github.io/bigdata-cmpt733/Lectures/lec7a.pdf)
