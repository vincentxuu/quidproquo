---
title: "格與格之間怎麼跳：McCloud《Understanding Comics》的六種格間轉換、無限畫布與資料漫畫"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, cognition]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 76
tldr: "McCloud 用六種格間轉換描述相鄰兩格之間跳了什麼：時間的一小步、完整動作、同一場景的不同對象或角度、換場景或無關，背後靠讀者把格間的空隙自己補起來。這套分類來自作者的直接觀察，不是實驗結果；做多格資訊圖可以拿它逐格檢查跳躍，資料漫畫的實驗則顯示分格有幫助，但格間重複太多會讓讀者看不出變化。"
description: "導讀 Scott McCloud《Understanding Comics》：這篇根據作者的網站、TED 演講與訪談、當年書評、Horrocks 與 Cohn 的批評，以及資料漫畫與 2024 年事件模型實驗，整理漫畫的定義、closure、六種格間轉換、Big Triangle 與無限畫布，並示範怎麼用六種轉換檢查一串資訊圖畫面。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-mccloud-understanding-comics-en)

1993 年，美國漫畫家 [Scott McCloud](https://scottmccloud.com/) 用漫畫形式寫了一本談漫畫的書《Understanding Comics: The Invisible Art》。繁體中文版《漫畫原來要這樣看》由愛米粒在 2017 年出版（[三民書店書目](https://www.sanmin.com.tw/product/index/007061981)）。當時英文圈很少把漫畫當成一門有自己文法的藝術來拆解。他想先清掉「漫畫只是給小孩子看的超人書」這個成見。他最想問的是，把圖並排起來，為什麼就能講時間、說故事、傳達想法。這本書後來翻譯成 16 種語言，也常出現在資料視覺化、遊戲設計與介面設計的書單上（[官網書介](https://scottmccloud.com/2-print/1-uc/)）。

這篇沒有讀整本書。我根據的是作者自己公開的資料：官網書介、Big Triangle 互動導覽、[TED 演講](https://www.ted.com/talks/scott_mccloud_the_visual_magic_of_comics)與 [99% Invisible 訪談](https://99percentinvisible.org/episode/speech-bubbles-understanding-comics-scott-mccloud/transcript)。還有 [Gunnar Swanson 的長訪談](http://www.gunnarswanson.com/writing/McCloudInterview.pdf)與他談無限畫布的[網站文章](https://scottmccloud.com/4-inventions/canvas/)。另外加上當年的[書評](https://www.publishersweekly.com/978-1-56862-019-0)、漫畫研究者 Dylan Horrocks 與 Neil Cohn 的批評。再加上 Brich 等人 2024 年的事件模型實驗，還有資料漫畫（data comics）的研究論文。下面只談書的核心主張、它引起的討論與後來的研究，不談哪一章寫了什麼。

讀完你能做一件事：拿六種格間轉換當檢查表，逐格問你做的多格資訊圖或懶人包「這一格到下一格跳了什麼、讀者要自己補什麼」。接著判斷哪裡該補上下文、哪裡該把變化標出來。

## 書想證明什麼：漫畫是用空間換時間的刻意排列

McCloud 先把問題重新定義。他接受老師 Will Eisner 用「sequential art（連續藝術）」稱呼漫畫，但嫌它不夠精準，因為動畫也是一張接一張。在 99% Invisible 訪談裡，他回憶自己最後定下的說法是「juxtaposed pictorial and other images in deliberate sequence」（刻意排列的並置圖像）。他在同一個訪談把漫畫的基本元素講得更白：

> The essential elements of comics are just putting one picture after another, and substituting space for time.

意思是：把一張圖放到下一張圖旁邊，讀者從一個空間移動到另一個空間，就等於從一個時刻走到下一個時刻。他在 [TED 演講](https://www.ted.com/talks/scott_mccloud_the_visual_magic_of_comics)裡也用「space equals time」概括這件事：你往右讀一格，時間就往後走一步；你把格子拉大、拉開，節奏也跟著變慢。這套說法把視覺設計的尺寸、距離、順序都接到時間感上，是他拿來分析所有漫畫的起點。

那格與格之間沒有畫出來的部分怎麼辦？McCloud 用「closure（補完）」這個詞來指讀者自己把空隙接起來的動作。他的說法在 [Cohn 2010 年論文](https://visuallanguagelab.com/P/NC_Time%26Transitions.pdf)裡被轉引（出處標為書中第 67 頁）：

> Comics panels fracture both time and space, offering a jagged staccato rhythm of unconnected moments. But closure allows us to connect these moments and mentally construct a continuous unified reality.

所以格間轉換其實是設計一個讀者接得上的缺口：前後兩格留下夠多的共同線索，讀者就會自己把中間發生的事補完。線索太少，讀者就卡住或補錯。這正是把這本書搬到多格資訊圖時最有用的一句話。

## 六種格間轉換：相鄰兩格之間跳了什麼

McCloud 把相鄰兩格的關係分成六類。Cohn 2010 年與資料漫畫團隊 [Bach 等人 2018 年](https://www.pure.ed.ac.uk/ws/files/57948259/Bach2018designpatterns.pdf)都轉述了同一份清單，兩邊的定義對得上：

| 轉換類型 | 兩格之間發生什麼 | 多格資訊圖的例子（我自己的套法） |
|---|---|---|
| 時刻到時刻（moment-to-moment） | 同一動作裡很短的時間前進 | 同一杯咖啡從滿的變成只剩一口，時鐘指針往前走一格 |
| 動作到動作（action-to-action） | 同一主角把一串動作做完 | 手按下開關，下一格燈亮了 |
| 主體到主體（subject-to-subject） | 留在同一場景或同一主題，但換角色、換物件 | 同一場記者會，從台上的人換到他背後簡報上的數字 |
| 場景到場景（scene-to-scene） | 跨過一段時間與空間，換到另一個場景 | 從 1970 年的台北街頭跳到今天的同一條街 |
| 面向到面向（aspect-to-aspect） | 不強調時間流逝，只是在同一環境裡換一個面向、細節或角度 | 一張老屋圖卡，先看屋頂的裂痕，再看不遠處的門牌 |
| 無關（non-sequitur） | 兩格沒有明顯的邏輯關係 | 上一格還在講缺水，下一格忽然接一張無關的吉祥物貼圖 |

Cohn 指出，分類不只 McCloud 這一家，學界另外有 Christiansen 2000 年的版本，也有幾份研究是在 McCloud 的基礎上擴充。這張表的好處是拿來溝通很快。當同事說「這兩格接不起來」，你可以指著表說：「你們這裡從時刻到時刻直接跳到場景到場景，中間少了為什麼換地點的線索。」

要注意的是，六個名字是作者從閱讀與創作經驗整理出來的分類，本身沒有經過讀者實驗驗證。它們描述的是創作者意圖：這一格想讓讀者感覺時間過了一小段、換了一個對象，還是換了一個世界。讀者實際讀到什麼，要看後來的研究。

## 作者怎麼寫這本書，又怎麼看自己的主張

《Understanding Comics》本身就是一本 215 頁的漫畫。McCloud 把自己畫成一個戴眼鏡的導覽員，一邊講解一邊用畫出的例子示範「並置」「closure」「時間感」怎麼運作。[Publishers Weekly 1993 年的書評](https://www.publishersweekly.com/978-1-56862-019-0)說它把理論本身也畫出來，讚它「rare and exciting work」。[洛杉磯時報 1994 年的書評](https://www.latimes.com/archives/la-xpm-1994-06-26-bk-8519-story.html)則說漫畫與連環圖很少被認真分析，這本給了「unusually intelligent overview」。換句話說，他的方法是用一本漫畫示範他的論點：漫畫有足夠的空間做複雜說明。

不過 McCloud 自己對這套理論的邊界講得相當坦白。2004 年[接受 Gunnar Swanson 訪問](http://www.gunnarswanson.com/writing/McCloudInterview.pdf)時，他說學院批評他沒讀符號學理論、思想天真，「they're right, too because it does」。他承認書確實沒處理那些文獻，自己是「從直接觀察撞進符號學的房間」，把看到的東西描述下來就走。他也說書的前三個部分是他能站得住的基礎，後面的部分如果錯了，「history will sort it out」；整本書不是規定創作該怎麼做的教條。

他對 Big Triangle 的態度更直接。那是一張把漫畫視覺詞彙放進三角形的圖，三個角分別是寫實再現、簡化卡通與抽象。它用來討論一張臉畫得像照片、畫成簡單線條或拆成幾何形狀，傳達意思的方式有什麼差別（[互動導覽](https://scottmccloud.com/4-inventions/triangle/index.html)）。導覽最後一頁他寫，這個三角形「isn't a particularly scientific or exact tool」，也忽略創作者意圖與觀眾詮釋。他自己先標明這只是拿來看風格關係的濾鏡，不是科學測量工具。

## 無限畫布：作者自己承認沒成為主流

書裡「空間等於時間」的主張，McCloud 後來拿去推論數位漫畫的未來。他在 2000 年《Reinventing Comics》與 [2005 年 TED 演講](https://www.ted.com/talks/scott_mccloud_the_visual_magic_of_comics)提出「無限畫布」：螢幕該被當成一扇窗，不是一張紙。如果漫畫不必分頁，它可以往 X 軸、Y 軸、樓梯形狀任意延伸；格子之間的距離可以直接對應時間長短，平行敘事就真的並排走。他也替 Google 畫過介紹 Chrome 瀏覽器的[說明漫畫](https://www.scottmccloud.com/googlechrome/)，是漫畫拿來解釋技術的早期大型案例。

十幾年後，他自己在網站上做了檢討。[無限畫布的文章](https://scottmccloud.com/4-inventions/canvas/)寫著，這個做法「still a poor fit for most readers' day-to-day reading habits」。他在 2009 年 2 月的 [Webcomics 回顧頁](https://scottmccloud.com/1-webcomics/index.html)說得更白，今天「most webcomics are short gag strips and most long-form comics are page-by-page formats」。他把早期投入的人形容成「a fringe movement」。到了[發明總覽頁](https://scottmccloud.com/4-inventions/index.html)，無限畫布則變成「a spatial concept with a checkered history and potentially interesting future」。

這段失敗史對做多格資訊圖的人有用。格子的距離、大小、並排方式確實能拿來控制節奏，但「讓讀者沿著一張更大的畫布自己走」不是預設該做的事。讀者習慣的是一頁一頁、一格一格的成品。沒有證據說拉長畫布就會更好懂，只有自己拿讀者來測才知道。

## 後來的研究與批評修正了什麼

**定義被看成一份有立場的地圖。** 漫畫研究者 Dylan Horrocks 在 2001 年寫了〈[Inventing Comics](http://hicksvillecomics.com/wp-content/uploads/2018/10/Inventing-Comics-final.pdf)〉，刊在《The Comics Journal》第 234 期。他指出，這本書既是理論，也是「a powerful piece of polemic」。他認為書先挑出「sequential art（連續藝術）」當作漫畫的本質，是因為這個定義最能凸顯 McCloud 最看重的 closure，不是因為它唯一正確。Horrocks 指出，這等於用定義悄悄把一套價值觀放進讀者的字典。連「漫畫和圖畫書的邊界在哪」也經過作者後來受訪時補條件（圖像要主導敘事才算漫畫）才畫得出來。Horrocks 認為這正說明界線是後補的、任意的。

**「一格接一格」的線性解釋被挑戰。** Cohn 2010 年的論文直接針對 McCloud 的六種轉換與「空間等於時間」。他說，把閱讀時的空間移動對應到故事裡的時間流逝，會把「讀者花時間看」和「故事時間過去」混成同一件事。有些格子本身就可以包含一段時間、容納兩個人物在同一個時刻的不同動作，不是一格等於一瞬。他的結論是，只分析相鄰兩格的線性轉換不足以說明讀者怎麼懂漫畫；理解更靠近腦中把一連串事件組織成階層結構。不過 Cohn 也肯定了 McCloud 的一點：光說「這裡有一個轉換」不夠，必須指出讀者心裡發生了什麼，這是 McCloud 敏銳察覺到的。

**2024 年的實驗支持「缺口大小」確實不同。** [Brich、Papenmeier、Huff 與 Merkt 2024 年](https://link.springer.com/article/10.3758/s13423-023-02424-w)在《Psychonomic Bulletin & Review》發表實驗，找來 80 位受試者看一連串短篇圖像故事。研究者操弄兩種斷點：把一個事件切開、換到另一個事件，或在同一事件裡抽掉一格關鍵畫面；同時量閱讀時間、事件切分與理解度。結果是：讀者遇到「換事件」的邊界時，閱讀時間與事件切分都明顯跳高，像重新搭一個新的情境模型。同一事件裡抽掉一格時，閱讀時間變長（在推論補畫面），但理解度仍高。而在換事件前抽掉一格，並沒有再增加額外成本。作者提醒實驗材料用的是很極端的例子（空白格與突然切換），真實作品不一定這麼誇張。翻成做圖的話：讀者能自己補的是同一事件裡的小缺口；跨事件、跨場景的跳躍成本較高，需要多一點路標。

**資料漫畫把六種轉換搬進圖表，也有實驗。** [Bach 等人 2018 年](https://www.pure.ed.ac.uk/ws/files/57948259/Bach2018designpatterns.pdf)的資料漫畫設計模式直接引用 McCloud 的格間轉換。他們把「面板內容的關係」分成時間、粒度、面向等維度，再配上面板版面；這份整理來自工作坊，是作者主張，不是對照實驗。[Wang 等人 2019 年](https://www.pure.ed.ac.uk/ws/files/78946952/Data_Comics_Study_CHI_2019_2_.pdf)的實驗室研究找受試者分別讀同故事的資料漫畫、資訊圖與圖文，漫畫平均正確率約高 23%，但不是每一題都贏。偏好上漫畫與資訊圖差別不大。受試者也抱怨格與格之間視覺重複太多，反而看不出這一格變了什麼，作者建議把變化直接用強調標出，或先給一張總覽圖當地圖。([Fogwill & Manataki](https://research-repository.st-andrews.ac.uk/handle/10023/30818)另外比較互動資料漫畫與同內容純文字，看漫畫的人覺得更投入，回憶與理解也較好；但對照組是文字，不是資訊圖。)

## 今天還值不值得讀

值得，但要知道它提供的是什麼。Horrocks 在 2001 年說，這可能是當時英語世界最重要的漫畫理論書。它留下 closure、格間轉換、Big Triangle 這些大家都會用的詞彙，也留下一套檢查畫面序列的問法。資料漫畫的研究至今仍把它當成理論起點，2024 年的實驗也還在引用它對省略與切換的描述。

它的限制同樣清楚。六種轉換是作者從直接觀察整理出的分類，沒有實驗證明每個類型各自造成什麼效果。Big Triangle 不是科學工具，作者自己這樣說。無限畫布沒有成為主流的閱讀方式。定義本身被批評為帶有立場的修辭。用這系列的問法來說：這條規則有實驗、只是共識，還是作者主張？格間轉換屬於作者主張。後來的事件模型實驗支持的是更大的區分——同一事件裡的小缺口與換事件的斷點。資料漫畫的實驗支持的是分格形式在特定任務下能提高正確率，並沒有逐一檢驗六種轉換。所以把它當成診斷與討論的工具，不要當成保證讀者看懂的法律。

要入門這套詞彙，可以直接讀繁體中文版《漫畫原來要這樣看》。不想買書的話，作者官網的 Big Triangle 導覽與 TED 演講是免費的起點。它們只涵蓋其中一部分概念。

## 今晚就能做的事

打開你最近做的一串畫面（五到八格就好，懶人包、簡報、多格圖卡都可以），在每兩格之間做三件事：

1. **標出這一步是哪一種轉換。** 在相鄰兩格中間寫下：時刻到時刻、動作到動作、主體到主體、場景到場景、面向到面向，還是無關。寫不出來的地方，可能正是讀者會卡住的地方。
2. **分開處理小缺口和大跳躍。** 同一事件、同一場景的小缺口，檢查兩格是否留下足夠的共同線索（同一個物件、同一條座標、同一個顏色代碼），讓讀者補得出來。換場景或換主體的格子，加一句標題、一個箭頭或一張小總覽圖，告訴讀者「現在跳到哪裡了」。如果兩格看起來太像，用強調色或一句標註直接說出這一格變了什麼。
3. **找一個人讀。** 把手機遞給沒看過這份成品的人，從第二格開始問：「這一格跟上一格差在哪裡？」他卡住的地方就是你該補線索的轉換。改完再問一次。

## 參考資料

- [Scott McCloud 官網](https://scottmccloud.com/)：[Understanding Comics 書介](https://scottmccloud.com/2-print/1-uc/)、[The Big Triangle 互動導覽](https://scottmccloud.com/4-inventions/triangle/index.html)（結論頁在 [12.html](https://scottmccloud.com/4-inventions/triangle/12.html)）、[The "Infinite Canvas"](https://scottmccloud.com/4-inventions/canvas/)、[Webcomics 回顧](https://scottmccloud.com/1-webcomics/index.html)、[Inventions 總覽](https://scottmccloud.com/4-inventions/index.html)、[Google Chrome 漫畫](https://www.scottmccloud.com/googlechrome/)
- McCloud, S. (2005-02). [The visual magic of comics](https://www.ted.com/talks/scott_mccloud_the_visual_magic_of_comics). TED2005.（逐字稿）
- McCloud, S. (2018). [Speech Bubbles: Understanding Comics with Scott McCloud](https://99percentinvisible.org/episode/speech-bubbles-understanding-comics-scott-mccloud/transcript). 99% Invisible.（訪談逐字稿）
- Swanson, G. (2004-01-28). [An interview with Scott McCloud](http://www.gunnarswanson.com/writing/McCloudInterview.pdf).（PDF）
- [Understanding Comics: The Invisible Art](https://www.publishersweekly.com/978-1-56862-019-0). Publishers Weekly, 1993-01-04 書評.
- Solomon, C. (1994-06-26). [UNDERSTANDING COMICS: The Invisible Art](https://www.latimes.com/archives/la-xpm-1994-06-26-bk-8519-story.html). Los Angeles Times.
- Horrocks, D. (2001-06). [Inventing Comics: Scott McCloud's Definition of Comics](http://hicksvillecomics.com/wp-content/uploads/2018/10/Inventing-Comics-final.pdf). *The Comics Journal* #234.（PDF 重印版）
- Cohn, N. (2010). [The limits of time and transitions: challenges to theories of sequential image comprehension](https://visuallanguagelab.com/P/NC_Time%26Transitions.pdf). *Studies in Comics*, 1(1), 127–147.
- Brich, I. R., Papenmeier, F., Huff, M., & Merkt, M. (2024). [Construction or updating? Event model processes during visual narrative comprehension](https://link.springer.com/article/10.3758/s13423-023-02424-w). *Psychonomic Bulletin & Review*, 31, 2092–2101.
- Bach, B., Wang, Z., Farinella, M., Murray-Rust, D., & Henry Riche, N. (2018). [Design Patterns for Data Comics](https://www.pure.ed.ac.uk/ws/files/57948259/Bach2018designpatterns.pdf). CHI 2018.
- Wang, Z., Wang, S., Farinella, M., Murray-Rust, D., Henry Riche, N., & Bach, B. (2019). [Comparing Effectiveness and Engagement of Data Comics and Infographics](https://www.pure.ed.ac.uk/ws/files/78946952/Data_Comics_Study_CHI_2019_2_.pdf). CHI 2019.
- Fogwill, M., & Manataki, A. (2024). [Interactive data comics for communicating medical data to the general public: a study of engagement and ease of understanding](https://research-repository.st-andrews.ac.uk/handle/10023/30818). *Computers & Graphics*, 124.（只讀到摘要）
- Scott McCloud《漫畫原來要這樣看》繁體中文版，朱浩一譯，愛米粒，2017（[三民書店三冊盒裝版書目](https://www.sanmin.com.tw/product/index/007061981)）
- 站上相關文章：[資訊圖表設計：系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)、[懶人包與多格畫面怎麼排](/posts/design/2026-12-10-infographic-explainer-panels)、[資料故事選哪種結構](/posts/design/2026-12-10-infographic-segel-heer-narrative)、[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)
