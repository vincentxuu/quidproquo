---
title: "資料故事選哪種結構：Segel & Heer 2010 的七種類型、馬丁尼杯，以及後來哪些有實驗支持"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, paper-reading, journalism]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 75
tldr: "Segel 與 Heer 2010 年分析 58 件作品，把資料故事分成七種類型，並指出多數互動作品是「先由作者講完、再放讀者探索」的馬丁尼杯結構；論文本身沒有讀者實驗。後來的實驗支持作者主導的那一半：加上文字說明與固定順序，讀者多答對約一成，但開頭先講故事不會讓人多去探索。做懶人包或捲動文，先把要讀者帶走的那句話講完，探索區放最後，留給想多看的人。"
description: "導讀 Segel 與 Heer 的〈Narrative Visualization: Telling Stories with Data〉：58 件作品怎麼分析、七種類型與作者主導到讀者探索的光譜、馬丁尼杯等三種混合結構，再對照 Boy、Sarma 與 Kay、Shao、McKenna、Hullman、Liem 等後續實驗，整理哪些結構有證據、怎麼拿來排懶人包與捲動文。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-segel-heer-narrative-en)

2010 年，史丹佛的 Edward Segel 和 Jeffrey Heer 在視覺化領域的年會 InfoVis 發表〈[Narrative Visualization: Telling Stories with Data](http://vis.stanford.edu/files/2010-Narrative-InfoVis.pdf)〉，論文刊在 IEEE TVCG 期刊。當時紐約時報、衛報、金融時報開始把互動圖表當成報導本身，研究圈的工具卻幾乎都是給分析師找規律用的。兩位作者想替「用資料說故事」這件事畫一張地圖：一則資料故事有哪些做法，各種做法差在哪裡。這篇論文十年後拿到 IEEE VIS 的[十年經典論文獎](https://ieeevis.org/year/2026/info/history/test-of-time-awards/)。到今天它還是視覺化課程的指定閱讀，史丹佛 [CS448B 2025 年秋季班](https://magrawala.github.io/cs448b-fa25/)就把它排在「視覺解說」那一週。

論文分析了 58 件作品，分出七種類型，畫出「作者主導」到「讀者探索」這條軸，也點名最常見的「馬丁尼杯」結構。但它本身沒有找任何讀者來測，哪些說法站得住，要靠後來十幾年的實驗回答。

讀完你能做兩件事：替一份懶人包（排法見〈[懶人包與多格畫面怎麼排](/posts/design/2026-12-10-infographic-explainer-panels)〉）或一篇捲動式報導（見〈[捲動、點擊，還是一張靜態圖](/posts/design/2026-12-10-infographic-scroll-click-static)〉）選結構，並判斷哪一段該由你帶著讀、哪一段可以放手讓讀者自己看。

## 論文要回答什麼

作者在摘要裡把問題講得很清楚：資料故事和小說、電影不同，它要在兩股力量之間找平衡。一邊是作者安排的敘事順序（「the narrative flow intended by the author」）。另一邊是讀者自己發現故事（「story discovery on the part of the reader」）。

小說和電影的順序由作者決定。互動圖表可以讓讀者自己點、自己篩。論文的說法是它「inviting verification, new questions, and alternative explanations」：讀者可以驗證、提出新問題、找別的解釋。這是資料故事獨有的能力，也是它的麻煩：讀者被放出去之後，不一定會找到作者想講的那件事。

這篇論文的貢獻是分類，不是實驗。作者在引言就講明，他們只看作品的圖像與互動設計。讀者實際怎麼理解、有什麼感受，他們承認著墨較少。討論段又寫了一次：他們不是敘事研究的專家，哪種作者與讀者的比例最好，要留給以後的研究。

## 58 件作品怎麼分析

兩位作者從新聞網站、視覺化部落格、書和論文蒐集帶有故事成分的作品。主要來源是紐約時報、衛報、金融時報、華盛頓郵報和 Slate。最後挑出 58 件，七成來自線上新聞（online journalism），其餘是商業簡報、廣告、飛安影片和研究作品。

他們用便利貼歸類法（affinity diagramming）反覆分組，把每件作品用到的手法記進一張大表。表上記的是有沒有進度條、有沒有動畫轉場、文字說明多不多、讀者能不能自己選路徑。作者承認樣本不是窮舉，歸類「some inevitable subjectivity」，難免有主觀判斷。

論文先用五個案例示範怎麼拆一件作品。兩個最值得記：

- **紐約時報〈Budget Forecasts, Compared With Reality〉**：一組投影片，左邊文字、右邊折線圖，上方有進度條。讀者按下一張，圖就跟著換，文字點出「八成的赤字預測太樂觀」這類重點。播到一半，橫軸上方出現時間滑桿，第五張的文字直接請讀者拖拖看。等故事講完，讀者已經會用這個滑桿了。作者把這種「邊講邊示範怎麼操作」的做法叫隱性教學（tacit tutorial）。
- **明尼蘇達公共廣播的就業探索器**：一組各產業失業率的小圖，讀者可以在圖上留言、標記自己看到的趨勢。製作團隊希望在地居民分享各行業的經驗。結果失敗了：[總共 62 則留言](http://vis.stanford.edu/files/2010-Narrative-InfoVis.pdf)，四成是製作團隊自己寫的。其餘留言的人，多半是被視覺化部落格吸引來的外地人。作者檢討：圖放在頁面下方、沒有任何示範、資料只到 2007 年，報導卻在講 2008 年的衰退。他們的結論是，與其指望讀者在資料圖上留言、補上自己的故事，不如由作者先把故事寫好，再在故事裡放上資料。

## 七種類型

作者把 58 件作品分成七種類型。分法只看兩件事：一件作品有幾個畫面，以及畫面之間有沒有規定順序。

| 類型 | 畫面數 | 順序 | 論文的例子或說明 |
|---|---|---|---|
| 雜誌式（magazine style） | 一個 | 跟著文章 | 一張圖嵌在文章裡；靜態圖最常見的形式 |
| 註解圖（annotated chart） | 一個 | 由註解引導 | 一張圖直接標出重點，例如 [Gapminder](/posts/design/2026-12-10-infographic-rosling-bubbles) 每張投影片裡的圖 |
| 分區海報（partitioned poster） | 多個、同時出現 | 鬆散 | 紐約時報 Barry Bonds 全壘打那張：大圖、插圖、一排小圖各講一段 |
| 流程圖（flow chart） | 多個、同時出現 | 用箭頭或色帶指路 | Bonds 那張也用了：陰影路徑把視線從主圖帶到插圖 |
| 連環漫畫（comic strip） | 多個 | 嚴格線性 | 一格接一格 |
| 投影片（slide show） | 多個、一次一張 | 線性 | 預算預測、Gapminder |
| 影片／動畫（film/video/animation） | 連續 | 由作者控制時間 | 飛安影片、《The Story of Stuff》 |

作者特別說明，七種類型可以疊著用：Bonds 那張同時是分區海報和流程圖，預算預測是「投影片裡放註解圖」。用哪一種，要看資料、故事、讀者和媒介。論文的說法是「there will be no 'right answer' a priori」，事前沒有標準答案。作者自己舉的例子是，學生用投影片、影片還是漫畫學得最好，並不明顯。

在七種類型之上，還可以疊兩層：文字訊息（標題、圖說、註解、旁白）和互動（按鈕、滑鼠懸停顯示細節、篩選、搜尋、時間滑桿）。作者也點出兩者的代價：文字說明會讓畫面變擠，互動可能讓讀者偏離作者要講的事。

## 作者主導到讀者探索

論文最常被引用的是這條軸。兩端的定義如下：

| | 作者主導（author-driven） | 讀者探索（reader-driven） |
|---|---|---|
| 順序 | 畫面依作者安排的順序出現 | 沒有規定順序 |
| 文字訊息 | 多 | 沒有 |
| 互動 | 沒有 | 自由操作 |
| 例子 | 影片、不能操作的投影片 | Tableau 這類分析工具 |
| 適合 | 說故事、有效率地傳達訊息 | 檢查資料、找規律、形成假設 |

作者觀察到，他們蒐集的互動作品全都落在兩端之間。最常見的混合方式有三種：

```diagram
title: 三種混合結構，從作者帶著讀排到讀者自己逛
desc: 橫軸左端是作者主導，例如影片與不能操作的投影片；右端是讀者探索，例如分析工具。中間依序是馬丁尼杯、互動投影片、深入探索式三種混合結構，其中馬丁尼杯是論文樣本裡最常見的。
caption: 依 Segel 與 Heer（2010）第 4.4 節的描述排列，位置只表示偏向哪一端，不是量測值。
---
<svg viewBox="0 0 640 200">
  <path class="dg-axis" d="M24 36H616" marker-end="url(#arrow)"/>
  <text class="dg-small" x="24" y="20">作者主導</text>
  <text class="dg-small" x="616" y="20" text-anchor="end">讀者探索</text>
  <g>
    <rect class="dg-box dg-box--ghost" x="16" y="64" width="112" height="72" rx="6"/>
    <text class="dg-label" x="72" y="90" text-anchor="middle" dominant-baseline="central">影片</text>
    <text class="dg-sub" x="72" y="112" text-anchor="middle" dominant-baseline="central">靜態投影片</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="140" y="64" width="112" height="72" rx="6"/>
    <text class="dg-label" x="196" y="90" text-anchor="middle" dominant-baseline="central">馬丁尼杯</text>
    <text class="dg-sub" x="196" y="112" text-anchor="middle" dominant-baseline="central">先講完再放手</text>
  </g>
  <g>
    <rect class="dg-box" x="264" y="64" width="112" height="72" rx="6"/>
    <text class="dg-label" x="320" y="90" text-anchor="middle" dominant-baseline="central">互動投影片</text>
    <text class="dg-sub" x="320" y="112" text-anchor="middle" dominant-baseline="central">每張裡可操作</text>
  </g>
  <g>
    <rect class="dg-box" x="388" y="64" width="112" height="72" rx="6"/>
    <text class="dg-label" x="444" y="90" text-anchor="middle" dominant-baseline="central">深入探索式</text>
    <text class="dg-sub" x="444" y="112" text-anchor="middle" dominant-baseline="central">讀者挑實例看</text>
  </g>
  <g>
    <rect class="dg-box dg-box--ghost" x="512" y="64" width="112" height="72" rx="6"/>
    <text class="dg-label" x="568" y="90" text-anchor="middle" dominant-baseline="central">分析工具</text>
    <text class="dg-sub" x="568" y="112" text-anchor="middle" dominant-baseline="central">沒有順序與說明</text>
  </g>
  <text class="dg-small" x="196" y="164" text-anchor="middle">樣本裡最常見</text>
</svg>
```

- **馬丁尼杯（martini glass）**：前段由作者帶，用提問、觀察或一段文章介紹這張圖，這是杯腳。講完之後整張圖開放給讀者操作，這是杯口。杯腳可長可短，杯口可寬可窄。作者說這是他們看過的互動作品中最常見的結構。
- **互動投影片（interactive slideshow）**：照投影片的順序走，但每一張裡都可以操作，再往下一張。預算預測和 Gapminder 都是這種。作者認為它適合資料複雜或故事分成好幾段的情況：讀者準備好才往下，也可以回頭重看。
- **深入探索式（drill-down story）**：先給一個主題，讓讀者挑其中一個實例看細節。例子是紐約時報比較歷次空頭市場的作品，以及華盛頓郵報的北韓監獄營地圖，點一個營區就跳出它的資料。這種最偏讀者，但作者提醒，哪些實例能點、每個實例寫什麼，還是要作者事先寫好。

從這些例子，作者下了一句概括：資料故事在敘事中途設幾個「有限度的互動檢查點」時看起來最有效。檢查點就像預算預測那組投影片：播到一半才出現時間滑桿，請讀者拖一下，拖完再繼續往下講。這句話是從作品歸納出來的印象，沒有量過讀者。

論文還點出三件當時很少人做的事：隱性教學、一打開就吸引人的預設畫面，以及重複重點、開頭導言、結尾總結這類敘事文字。投影片和影片比較常用這些手法，作者推測這是它們讀起來「更像故事、比較不像資料工具」的原因。

## 後來的實驗量到什麼

論文發表後十幾年，有幾組研究真的找讀者來測。它們各自只碰到論文的一部分，下面依結構分開看。

### 先講故事，讀者會比較想探索嗎

這是馬丁尼杯的核心假設：杯腳講完，讀者帶著問題進杯口。法國 Inria 等單位的 [Boy、Détienne 與 Fekete 2015 年在 CHI 發表的研究](https://inria.hal.science/hal-01133595/file/paper1717.pdf)直接測了這件事。他們做了三個探索型圖表網頁，發布在法國新聞網站 Mediapart 和視覺化作品網站上。新訪客輪流分到兩個版本：一版開頭有幾張投影片講故事，講完才進入探索區；另一版直接進探索區。

結果和他們的預期相反。以第一個二氧化碳排放網頁為例，有故事的版本整頁停留時間較長。但讀者在探索區停留的時間只有沒故事版本的一半，互動次數也比較少。看完全部段落的訪客裡，照順序從頭看到探索區的只有約三分之一。三個網頁的結論一致：開頭加故事不會讓人多去探索。

作者也提醒，他們量的是點擊和停留時間，沒量讀者學到什麼。有故事的讀者可能已經拿到重點，只是那是作者給的，不是自己找到的。

### 作者帶著讀，讀者記得比較多嗎

密西根大學的 Sarma 與 Kay 補上了「學到什麼」這一塊。他們在[一份研究稿](https://abhsarma.github.io/pubs/MTOP2018.pdf)裡拿四件專業作品，各改成四個版本：有沒有作者的文字說明與固定順序、有沒有讓讀者自由探索的互動，兩兩組合。兩者都有的版本，就是先講故事、最後開放探索的馬丁尼杯。三百多位線上受試者每人看一個版本，看完不能回頭，回答十題是非題。

有作者說明的版本，十題大約多對一題。自由探索的互動只多對零點二題左右，它的信賴區間跨過零。信賴區間可以理解成「真實效果大概落在這個範圍」，跨過零代表互動可能完全沒幫助。區間的上限也只到多對 0.6 題左右，所以就算有幫助，也不大。互動次數多寡和答對率也幾乎無關。這份研究稿沒有正式刊登，數字當方向看。

### 一張圖加上說明，讀者比較快、比較準嗎

論文的註解圖這一型，後來有比較直接的測試。蒙納許大學 [Shao 等人 2024 年在 CHI 發表的研究](https://arxiv.org/pdf/2402.12634v2)，把 Our World in Data 的氣候圖表做成兩版。一版是一般圖表；另一版加上結論式標題、文字註解、資料點標註與顏色強調，作者稱為「資料故事」。103 位受試者每人看三張一般圖、三張故事版。

故事版的答對率中位數從 0.67 提高到 0.89，在只需要抓一個重點的理解題上進步最多，作答也快了幾秒。但它不是每一題都贏：單純查一個數值時，故事版沒有變快。作者也發現，這個好處和受試者讀圖能力的高低無關。標題和註解怎麼寫，可以接著讀〈[圖表標題要寫結論嗎](/posts/design/2026-12-10-infographic-conclusion-titles)〉與〈[字放哪裡](/posts/design/2026-12-10-infographic-annotation-legends)〉。

### 投影片、捲動、直式長文，哪種比較好懂

這是論文裡「投影片」和「雜誌式」兩型的直接比較，結果不一致。

- [McKenna 等人 2017 年](https://sci.utah.edu/~vdl/papers/2017_eurovis_narrative-flow.pdf)讓 240 位線上受試者讀同一則機器學習故事的不同版本。按鈕翻頁和連續捲動兩種讀法，自評的投入程度沒有顯著差異（差距小到可能只是抽樣誤差），理解題也沒有明顯差別。有圖比純文字、動畫轉場比靜態圖，讀者覺得比較投入。
- [Zhi、Ottley 與 Metoyer 2019 年](https://visualdata.wustl.edu/files/linking.pdf)把紐約時報一篇報導改成兩版：直式長文，以及左文右圖的投影片。180 位受試者讀完，作者的結論是投影片版理解較好。不過這只是一篇報導。而且論文表格裡的平均數，照它自己的計分方式讀，反而是直式長文表現較好。這和文字結論相反，可能是欄位放反了；作者自己也提醒讀者在投影片裡可能比較不會看到最後。

翻頁和捲動怎麼取捨，還牽涉完讀率、手機操作與製作成本，不在這篇論文的範圍。這裡能帶走的是：讀法本身不是決定讀者懂不懂的主要因素。

### 一張接一張，順序怎麼排

投影片和漫畫都要決定畫面順序。[Hullman 等人 2013 年](https://users.eecs.northwestern.edu/~jhullman/story_sequence_infovis_final.pdf)分析 42 件專業的投影片式作品，提出「轉換成本」的概念。轉換成本是相鄰兩張圖之間變了幾樣東西：比較的對象、量的指標、時間、細節層級。在選擇題實驗裡，讀者明顯偏好只變一樣的接法；幾種接法中，最受偏好的是按時間往下接。

他們另外找 73 位碩士生看一組六張的投影片。用平行結構（例如每一組都照同一個順序比較）的版本，讀者比較記得投影片的順序，但理解題的答對率沒有顯著差別。平行結構幫的是記憶，不是理解。

漫畫這一型的證據比較少。[Wang 等人 2019 年](https://www.pure.ed.ac.uk/ws/files/78946952/Data_Comics_Study_CHI_2019_2_.pdf)找 36 人比較同一份內容做成資料漫畫、資訊圖和圖文。漫畫的平均答對率最高，但樣本小、只有三個故事。

### 結構能改變讀者的看法嗎

很多人做資料故事是想改變讀者的態度。倫敦城市大學與維多利亞大學的 [Liem、Perin 與 Wood 2020 年](http://charlesperin.net/publis/2020_CGF_structure_empathy.pdf)用英國移民資料做了三版。第一版是六個虛構移民用第一人稱講的個人故事；第二版是結構化敘事，分成幾段，多數段落先提問再揭曉答案；第三版只有一張互動地圖，當對照組。兩個實驗各 300 人。

摘要的話很直接：態度上的效果「smaller than we expected」，比預期小。第一個實驗裡，兩種敘事都讓讀者覺得移民的威脅略低，但幅度不到 2%。第二個實驗裡，結構化敘事那組覺得移民的威脅反而比另外兩組高。結構清楚，不保證讀者往作者希望的方向想。

## 哪些結構有證據

把上面的研究對回論文，可以整理成這張表：

| 論文的結構或類型 | 後來的實驗 | 結果 |
|---|---|---|
| 馬丁尼杯（先講故事再開放） | Boy 2015 | 開頭的故事沒有讓人多探索，探索時間反而變短 |
| 作者主導的文字與順序 | Sarma 與 Kay | 記得的事實多約一成；自由探索幾乎沒加分 |
| 註解圖 | Shao 2024 | 單一重點題更準更快；查數值沒有變快 |
| 投影片 vs 捲動或直式 | McKenna 2017、Zhi 2019 | 理解打平或結果不一致；動畫與連動影響的是投入感 |
| 投影片的順序 | Hullman 2013 | 一次只變一樣、平行結構，幫讀者記順序，不幫理解 |
| 連環漫畫 | Wang 2019 | 小樣本下比資訊圖準 |
| 結構化敘事改變態度 | Liem 2020 | 效果小，還可能反向 |
| 分區海報、流程圖、深入探索式 | 少有直接比較 | 目前只能照論文的描述用 |

整體方向是：作者主導的那一半有證據，論文期待的「先講故事、讀者自然會去探索」沒有。這也呼應〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉：停留久、點得多，不代表讀者懂了。

## 這篇論文今天還值得讀嗎

值得，理由是它給了一套共用的詞。七種類型、作者主導與讀者探索、馬丁尼杯，上面多數後續研究都引用了它，好幾篇直接照它的分類設計實驗條件。

但要知道它的邊界。McKenna 等人就指出，同樣叫「投影片」或「捲動」，進度提示、轉場、操作方式可以差很多。只說它是哪一型，描述不了讀者實際的體驗。論文舉的例子多半是 2008 到 2010 年的網頁，當時互動圖還很新。後來新聞編輯台轉向少做互動、重要內容不藏在點擊後面，[紐約時報圖表部的做法](/posts/design/2026-12-10-infographic-nyt-graphics)就是例子。Sarma 與 Kay 也拿自己的結果來解釋這個轉向。

論文最有遠見的一點，是它在結尾列出的問題：作者主導和讀者探索該怎麼配，要看資料、故事和讀者，而且要去量讀者。十幾年後的實驗回答了其中一部分。

## 對做圖的人多了什麼

這個系列一直在問：怎麼讓讀者真的看懂一張圖。Segel 與 Heer 把問題從單張圖拉到一串畫面：除了每張畫什麼，還要決定讀者走哪條路、誰來決定那條路。後來的實驗給的答案相當一致：要讀者帶走一個特定的訊息，就由作者帶路。自由探索是給想深挖的讀者的附加，不是讓多數人看懂的方法。

## 怎麼用

拿這篇論文排一份懶人包或捲動式報導，可以照這個順序判斷：

1. **先寫下讀者要帶走的那一句話。** 寫得出來，前段就用作者主導：固定順序、每個畫面配一句說明。寫不出來，代表你還在探索資料，先別急著做成故事。
2. **每個畫面只講一個重點，標題直接寫那個重點。** Shao 的結果在單一重點的題目上最明顯；一張圖塞三個結論，好處就變小。
3. **相鄰兩個畫面一次只改一樣東西。** 要換比較對象就別同時換指標和時間；讀者最偏好照時間往下接。
4. **探索區放在最後，留給想多看的人。** 不要指望開頭講了故事，讀者就會去操作；重要的結論一定要在杯腳裡講完。
5. **想改變讀者看法，先量一次。** 結構化敘事可能沒效，也可能反向。發布前找幾位目標讀者，問他們讀完的看法。

今晚就能做的事：打開你最近做的一份懶人包。在最上面寫它屬於七種類型的哪一種（類型可以疊用，例如「投影片裡放註解圖」），再在每一頁旁邊寫這一頁要讀者帶走哪一句話。寫不出那句話的頁面，先改標題；同一頁寫出兩三句的，拆成兩頁。

## 參考資料

- [Segel, E., & Heer, J. (2010). Narrative Visualization: Telling Stories with Data. IEEE TVCG, 16(6), 1139–1148.](http://vis.stanford.edu/files/2010-Narrative-InfoVis.pdf)（[DOI](https://doi.org/10.1109/TVCG.2010.179)）
- [IEEE VIS Test-of-Time Awards](https://ieeevis.org/year/2026/info/history/test-of-time-awards/)
- [Stanford CS448B Visualization（Fall 2025）課程網站](https://magrawala.github.io/cs448b-fa25/)
- [Boy, J., Détienne, F., & Fekete, J.-D. (2015). Storytelling in Information Visualizations: Does it Engage Users to Explore Data? CHI 2015.](https://inria.hal.science/hal-01133595/file/paper1717.pdf)
- [Sarma, A., & Kay, M. Tell don't just show: Explanatory narrative may improve recall more than exploratory interactivity in communicative visualization（研究稿）](https://abhsarma.github.io/pubs/MTOP2018.pdf)
- [Shao, H., et al. (2024). Data Storytelling in Data Visualisation: Does it Enhance the Efficiency and Effectiveness of Information Retrieval and Insights Comprehension? CHI 2024.](https://arxiv.org/pdf/2402.12634v2)
- [McKenna, S., Henry Riche, N., Lee, B., Boy, J., & Meyer, M. (2017). Visual Narrative Flow: Exploring Factors Shaping Data Visualization Story Reading Experiences. Computer Graphics Forum, 36(3).](https://sci.utah.edu/~vdl/papers/2017_eurovis_narrative-flow.pdf)
- [Zhi, Q., Ottley, A., & Metoyer, R. (2019). Linking and Layout: Exploring the Integration of Text and Visualization in Storytelling. Computer Graphics Forum, 38(3), 675–685.](https://visualdata.wustl.edu/files/linking.pdf)
- [Hullman, J., Drucker, S., Henry Riche, N., Lee, B., Fisher, D., & Adar, E. (2013). A Deeper Understanding of Sequence in Narrative Visualization. IEEE TVCG.](https://users.eecs.northwestern.edu/~jhullman/story_sequence_infovis_final.pdf)
- [Wang, Z., et al. (2019). Comparing Effectiveness and Engagement of Data Comics and Infographics. CHI 2019.](https://www.pure.ed.ac.uk/ws/files/78946952/Data_Comics_Study_CHI_2019_2_.pdf)
- [Liem, J., Perin, C., & Wood, J. (2020). Structure and Empathy in Visual Data Storytelling: Evaluating their Influence on Attitude. Computer Graphics Forum, 39(3), 277–289.](http://charlesperin.net/publis/2020_CGF_structure_empathy.pdf)
- [被點開、被記住、被看懂是三件事：互動數、回憶、理解題與行為各量什麼](/posts/design/2026-12-10-infographic-click-remember-understand)
- [圖表標題要寫結論嗎：省力好記，也會把讀者帶偏](/posts/design/2026-12-10-infographic-conclusion-titles)
- [字放哪裡：直接標註、圖例、指引線與標註量](/posts/design/2026-12-10-infographic-annotation-legends)
- [紐約時報圖表部怎麼做圖：分工、誰看過才發布、少做互動的三條規則](/posts/design/2026-12-10-infographic-nyt-graphics)
