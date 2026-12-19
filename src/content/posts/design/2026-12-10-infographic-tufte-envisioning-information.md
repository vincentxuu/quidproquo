---
title: "平面太擠時怎麼重排：Tufte《Envisioning Information》的逃離平面、微觀宏觀、分層與小倍數"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, design]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 21
tldr: "Tufte 在《Envisioning Information》提出四個把多維資料擠上平面的做法：在平面上長出額外維度、讓同一張圖同時看得到整體與細節、把資料與格線分層、用同一個設計重複成小倍數。小倍數的實證結果要看任務：找兩組資料裡變化最大的點，疊圖或動畫更有利；面板張數增加，判讀正確率會下降。"
description: "Edward Tufte 1990 年《Envisioning Information》的四個核心主張：逃離平面、微觀／宏觀、分層與分離、小倍數；對照作者公開章節、兩篇 1991 年書評與 2019–2025 年小倍數實驗，並給出重排一張擁擠圖表的步驟。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-tufte-envisioning-information-en)

[Edward Tufte](https://www.edwardtufte.com/about/) 是統計學家，也是耶魯大學政治學、統計與電腦科學的榮譽教授。《[Envisioning Information](https://www.edwardtufte.com/book/envisioning-information/)》1990 年由他自己的出版社 Graphics Press 出版，是他談資料呈現的第二本書。官方書頁說這是「Tufte 最偏設計的一本」。書評者 Patrick Wilson 也說，前一本《The Visual Display of Quantitative Information》談統計圖表。這一本把範圍擴到地圖、時刻表、心電圖、電腦介面、法院證物等各種要攤在紙上或螢幕上的多維資料。

這篇沒有讀全書。我讀了 Tufte 官網的書頁與筆記、網路上可公開閱讀的第一到第四章、兩篇 1991 年的學術書評，以及三篇小倍數的實驗研究。第五、六章談顏色與敘事，這裡只從書評知道大意，不談章節細節；下面只講四個核心主張、它們引起的討論，和重排圖表的做法。

讀完你能做兩件事。第一，拿一張塞滿系列或數字的圖，分開資料、格線與註解，再判斷該不該拆成小倍數並重排一次。第二，聽到「小倍數是最好的設計」時，先問讀者要做哪一種比較，再決定用並排、疊圖還是動畫。

## 這本書要證什麼：平面太小，資料太多

Tufte 在第 1 章開頭先承認一個基本限制：世界是三維、動態、多變數的，紙和螢幕卻只有二維。書名裡的 Envisioning 是「在心裡看見」，也是「把資訊畫出來讓別人看見」，而這本書要處理的就是怎麼在平面上保住那些多出來的維度。

> Escaping this flatland is the essential task of envisioning information—for all the interesting worlds (physical, biological, imaginary, human) that we seek to understand are inevitably and happily multivariate in nature. Not flatlands.

這段出自第 1 章〈[Escaping Flatland](https://www.labster8.net/wp-content/uploads/2013/11/tufte-Esc-Flatland.pdf)〉公開章節頁 13。他所謂的「逃離平面」有兩條路：讓同一個平面能表示更多維度，以及提高資料密度，也就是每單位面積裝進多少資訊。官方書頁列出全書主題：逃離平面、顏色與資訊、微觀／宏觀設計、分層與分離、小倍數、敘事。後面四個動作，都是為了服務這兩條路。

書評者 D. Van Laar 在 1991 年的 [Knowledge Engineering Review 書評](https://maxapress.com/data/article/ker/preview/pdf/S0269888900005713.pdf)裡，把全書介紹成一連串示範。他說這本書要打破平面的限制，把複雜多維資訊講得清楚又吸引人。他也提到 Patrick Wilson 的 [College & Research Libraries 書評](https://crl.acrl.org/index.php/crl/article/viewFile/14648/16094)。Wilson 認為，這本書站在「文字才是主要思考工具、圖只是裝飾」的對面。兩位書評者都注意到，Tufte 是用好例子和壞例子對照來說服讀者，沒有用量化結果證明哪一種比較好。

## 逃離平面：在一張圖上疊出第二、第三個變數

第 1 章的做法很簡單：資料有幾個變數，就讓平面多出幾個軸，不要急著把變數刪掉。Tufte 看了伽利略手繪的太陽黑子紀錄、1937 年爪哇鐵路的圖形時刻表、日本報紙的天氣剖面圖，也看了電腦畫的洛杉磯煙霧地圖。煙霧圖把三種污染物和四個時段排成十二張小地圖；每張地圖有兩千四百個小格，十二張加起來是兩萬八千八百筆讀數。每張小地圖本身又成為另一層矩陣裡的一格，所以同一張紙上同時讀到空間、時間、污染物和濃度。

他的說法是，這些設計提高了圖的「資訊解析度」：同一個平面，多放進幾條可以一起看的軸，就多回答幾個問題。時刻表把時間放在橫軸、車站放在縱軸，對角線是每班車的路徑，整張圖一眼看出班距疏密，沿著一條線又能讀出某一班車停靠哪些站。後面的表格例子也一樣。法學院入學資料表把大學成績和入學考試百分位排成二維格，每格放申請人數和錄取人數。一張表再重複成好幾張，就把第三、第四個變數塞進同一頁。

對做圖的人，這一章的動作是：先問「這張圖現在只用掉了平面的幾個維度」，再想還缺哪一個變數。常見的做法包括把同一張地圖依時段或類別複製成矩陣、把類別放到列與欄、把剖面或另一種視角疊在同一張圖上。代價是讀者要花一點時間學會怎麼讀第一格；設計得好的圖，學會一次就能讀完全部。

## 微觀與宏觀：遠看是總量，近看是每一筆

第二章〈[Micro/Macro Readings](https://ocw.ui.ac.id/pluginfile.php/1323/mod_folder/content/0/37-65_EDWARD%20TUFTE__Envisioning_Information.pdf)〉問的是相反的問題：一張圖能不能同時給總覽和細節？開頭是 1989 年完成的曼哈頓等角地圖。圖上有 1,686 個建築、商店與公園名稱，還有 657 個街道地址。Tufte 說，這張圖的細節多到可以讓人找到自己工作的那扇窗，整座城市又仍然是一個完整的結構。他從這裡歸納出一句反直覺的策略：「To clarify, add detail.」——想讓圖更清楚，就加細節，前提是細節要排得有秩序。

他舉的例子還有越戰退伍軍人紀念碑：五萬八千個名字刻在黑色花崗岩上。遠看是一整片灰色的量體，走近才拆成一個一個名字。名字按死亡日期排列，讓參觀的人能在自己服役的那段時間找到同袍。日本新幹線的圖形時刻表也是同一個原理：每一條斜線是一班車，整體看得出早晚尖峰的疏密，沿線看得出個別班次停哪些站。Tukey 的莖葉圖則讓每個數字本身就是一個記號。每個數字既說出自己的值，又堆成整份資料的分布。太空垃圾那張圖則用七千個點同時表現總量與軌道位置。

Tufte 認為，把細節拿掉換來的乾淨，往往只是損失資訊。他回過頭批評「資訊過載」的說法：會亂是設計沒排好，不是資料太多。下面這段話他在第 2、3 章都寫了一次：

> Clutter and confusion are failures of design, not attributes of information.

微觀與宏觀的檢查問題很簡單。讀者要能在一張圖上先看到整體的量或型態，再往下看到他要的那一筆。總覽和細節如果被拆到兩頁、兩個投影片或兩張圖，讀者就得記住上一頁的畫面再回來比，心智負擔就增加了。Tufte 的解法通常落在記號本身：讓同一個記號同時做兩件事，例如同一條線既是某一班車，又參與整張時刻表的波紋。

## 分層與分離：把格線、框和註解壓到資料後面

第 3 章〈[Layering and Separation](https://people.cs.rutgers.edu/~mdstone/pointers/tufte-envisioning-information-ch3.pdf)〉是四個動作裡最接近今晚就能動手的一個。Tufte 從 Josef Albers 的「一加一等於三」說起。兩個元素放在一起，除了它們自己，還會多生出交界、陰影或紋理。這些都不在原本的設計裡。圖表裡的格線、外框、粗體字和資料線放在一起，也會互相干擾，讓讀者看到不存在的圖案。

他拿紐澤西運輸公司（New Jersey Transit）的通勤時刻表當反例。粗重的格線和數字打架，整張表出現一條一條的紋理。最上面的位置最醒目，放的卻是乘客根本用不到的列車編號。重新設計後，紐約出發時間移到最上面，格線安靜下來，行與行之間改用細小的點組成引導線。遠看它像一條灰線，分得出兩列，卻不擋住視線；Tufte 形容這是「做了區分，但不是一道牆」。同樣的例子還有心電圖：粗格線把波形吃掉了，把格線淡化之後，十二個導程的波形才看得清楚。他在這章的結論很直接：「Gray grids almost always work well… Dark grid lines are chartjunk.」。他自己設計的公車時刻表路線圖，也把灰色格線設成十分鐘一格，方便讀者目測插入到達時間。

其他例子也指向同一件事。1748 年 Nolli 的羅馬地圖裡，河川墨色太重，讓橋名和小船的細節在旁邊發抖；淡掉河川之後，名字就浮出來了。一張紐約地圖把四百六十條燈柱的細線擦掉，只留下有資訊的少量飽和色點。另一張電腦圖的格線交點冒出白色亮點，那些格線占了全圖畫面的 18%。這些都是同一個動作：把畫面分成「資料層」「底板層」和「註解層」，底板的任務是幫讀者定位，不是跟資料搶注意力。

他寫道，資料的層次常常是靠「減掉重量」做出來的：把視覺效果排出層級，讓它對應資訊內容的重要性。文字和線條也一樣。替每個字加一圈小方框，文字和框之間會多出一條白縫。把註解用第二種顏色或更輕的線放在資料旁邊，例如書法字帖用紅線標註黑字，兩層就能同時存在。至於去雜訊本身能提高多少理解，後來的[文獻回顧](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)說證據是混合的。分層與分離有清楚的案例和設計理由，卻還沒有直接拿讀者做對照的實驗。

## 小倍數：同一個設計重複，讓眼睛直接比

第 4 章〈[Small Multiples](https://blogs.ischool.berkeley.edu/i247s12/files/2012/01/EnvisioningInformationChap4.pdf)〉是這本書最常被引用的一章。它開頭是一句很短的問句：

> At the heart of quantitative reasoning is a single question: Compared to what?

小倍數就是用同一套設計，把資料切片重複排成好多小圖：可以依類別排、依時間排，或依一個不在單張圖裡的數量變數排。每一格的圖都小得像郵票，全部放在讀者的視線範圍之內，讓眼睛可以在格子之間直接跳著比。Tufte 強調，關鍵在「設計不變」：每個小圖用同樣的座標、同樣的符號、同樣的顏色，改變的只剩資料本身。讀者學會怎麼讀一格，就能讀完所有格；不用每看一張就重新適應一次圖例和版面。他說，對很多資料呈現的問題，小倍數是最好的設計方案。

章裡的例子很多。1659 年惠更斯畫的土星觀測圖，用三十二個土星依觀測位置排開。它把地球軌道、土星軌道和望遠鏡看到的形狀放在同一張圖上。四張中國歷代詩人出生地地圖把唐宋明清一萬多名詩人合在一起，看出出生地往東南移動、集中在少數地區。還有一張神經醫學圖，把不同診斷排成橫列、不同腦波頻帶排成直欄，形成兩層索引的矩陣。他也放了一張反例：媽祖廟分布圖被排到前兩頁，和詩人地圖隔開了，讀者想比較也比較不到。他的結論是：「Comparisons must be enforced within the scope of the eyespan.」——要比較的東西必須放在同一個視線範圍內。

小倍數好用，靠的是重複的框架固定住，讓變化留給資料；把圖縮小本身幫不上忙。要畫得好，得先決定用哪個變數當格子的索引，再逼自己把重複的車輪、底圖、框線減到最輕，讓每一格裡真正不同的部分跳出來。鐵路訊號燈的手冊那張圖就是這樣：重畫時把每一格都一樣的火車外框淡掉，只留下會變化的燈號顏色。Tufte 自己也在官網筆記裡示範過：同一套時刻表設計重複成多張小圖，遠處看一整個系統的節奏，近處看單一班次。

## 書怎麼說：精選例子撐起四個主張

回到 Tufte 的寫法。他很少做實驗，也幾乎不報樣本數；他的證據主要是一組精心挑選的歷史案例，加上他自己或別人重畫的版本。第 3 章把紐澤西時刻表、心電圖、Nolli 地圖擺在一起，先給你看壞的版本，再給你看改好的版本，讓你「看出來」差在哪裡。兩位書評都注意到這種寫法。Van Laar 說這本書「避開了說教狂的陷阱」，只是用好例子和壞例子提出解法，但也說它「也許在學術上不如前一本」。Wilson 則說新書對理論增加不多，主要把範圍擴到各種資訊和顏色。

這本書本身也是一個設計示範。[官方書頁](https://www.edwardtufte.com/book/envisioning-information/)寫它有四百幅插圖、用六到十二色印刷，拿到十七座設計與內容獎項。Wilson 的書評特別數了印刷色數，說它幾乎美得讓人捨不得放下。換句話說，Tufte 的主張有一半是靠這本書自己的版面在使用者眼前示範出來的：書的紙張、字體、留白與顏色都在實踐他說的層次和密度。這是很有力的說服方式，但它仍然屬於作者主張，不是實驗結果。讀的時候可以把四個動作當成四個好問題，而不是四條已被驗證的通則。

## 後來的研究：小倍數什麼時候快，什麼時候讓位

小倍數被拿去做實驗之後，結果比書裡的斷言有條件得多。三個研究剛好從三個角度修正它。

**兩組資料找「變化最大的那一點」，疊圖和動畫可能更好。** [Ondov 等人 2019 年的〈Face to Face〉](https://ondovb.github.io/assets/pub/face2face.pdf)（IEEE TVCG）找了兩百位群眾受試者。他們在五種排列上做兩種比較任務：找出兩組資料裡變化最大的項目，以及判斷哪一組資料的相關性較高。排列包括上下堆疊的小倍數、並排小倍數、鏡像並排、疊在同一張圖，以及動畫過渡。結果有一半是舊經驗的確認：疊圖優於並排、並排優於堆疊。但他們也發現，長條圖找最大變化時，動畫和疊圖都優於傳統小倍數。斜率圖則是疊圖最好，動畫沒有優勢。長條圖的相關性任務，鏡像並排最好，動畫幫不上忙。作者在結論裡說，每一種排列各有強項，沒有一個在所有任務都最好；研究只比兩組資料，也不能直接推到很多系列。

**在手機上比較趨勢，小倍數通常較快。** [Brehmer、Lee、Isenberg 與 Choe 2020 年的研究](http://petra.isenberg.cc/publications/papers/Brehmer_2020_ACE.pdf)（IEEE TVCG）請 96 位群眾用自己手機做九個趨勢比較任務，比較靜態小倍數散佈圖和動畫散佈圖。結果小倍數受試者在九題中的七題完成得比較快；正確率則看題目而定，有些題小倍數較準，有些題動畫較有利。受試者用動畫時信心稍高，表示小倍數雖然快，動畫的流暢感仍然有吸引力。作者整理出初步線索：需要判斷長度或角度時，小倍數較有優勢；要看軌跡轉折或方向異常時，動畫較有優勢。文中也回顧 2008 年 Robertson 等人的研究：在分析情境裡小倍數較快也較準，在講述簡報情境裡動畫較快、也較好玩。

**小倍數的格子不是越多越好。** 2025 年《Examining Limits of Small Multiples》的摘要報告了兩組線上實驗（各 141 與 360 人）與一組五人眼動追蹤。研究用折線圖小倍數做七種電網情境任務，第一組實驗的格子數從兩格到七十格。結果是正確率隨著格子數增加而線性下降，而且不完全是因為每一格變小；作者認為視覺搜尋的負擔也是原因。把特定幾格加亮可以緩解一些困難，卻沒有完全消除。這篇研究讀到的是 IEEE VIS 的官方摘要，細節有限。方向仍很清楚：小倍數的比較優勢有容量上限，設計時要把「幾格」本身當成一個要決定的變數。

把三個結果放回 Tufte 的主張。小倍數在「很多系列、要看長期趨勢、要在小螢幕上比」時很好用，這點得到部分支持。至於「對很多問題都是最佳解」這句話，後來的實驗把它拆成了「看任務」。如果任務是從兩組資料裡挑出變化最大的點，疊圖或動畫可能勝過小倍數；如果格子多到超出了一眼能搜尋的範圍，就得減格或加標示。分層與分離則停在設計原則和案例示範的位置，它的直接實驗證據比小倍數少。

## 這本書今天還值不值得讀

值得，但要帶著任務意識讀。2025 年史丹佛大學的資訊視覺化課 [CS448B](https://magrawala.github.io/cs448b-fa25/)仍把 Tufte 的兩本書列為指定教科書。這本書的價值，在於它給了做圖的人一套看得懂、也說得出口的詞彙：平面、微觀／宏觀、分層、小倍數。你今天拿一張擁擠的圖，問自己「跟什麼比」「哪個是總覽、哪個是細節」「格線是不是跟資料一樣黑」「要比較的格子有沒有跑出視線範圍」。這些問題仍然很好用，而且馬上能動手改圖。

它不適合當成實驗證據的總整理。書裡沒有樣本、沒有對照組，例子也是作者挑的；小倍數那一章的「最佳解」說法，已經被後來的實驗修正成看任務。真的想讀，建議把第三、四章當成重排圖表的工作手冊：第三章教你分層，第四章教你拆成小倍數，並把比較留在同一個視線範圍。第一、二章則像看一場設計史的展覽，知道平面可以怎麼被撐開、細節可以怎麼和整體共存。第五、六章談顏色與敘事，這篇沒有讀，只從書評知道它們各是什麼題目。

## 回答系列的問題：先問「跟什麼比」，再談形式

這個系列一直問兩件事。怎麼把數字和概念做成讀者看得懂的圖？每條規則背後又有多少證據？《Envisioning Information》補上的是選圖之前的一步：先問這張圖要讀者做哪一種比較。Tufte 的「Compared to what?」和本站〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉是同一件事的兩種說法。先確定讀者要比時間、比類別、比差距還是比分布，再決定要不要拆成小倍數。

它和本站〈[讓重點跳出來：聚焦勝過去雜訊，一個重點、一個強調色、其餘灰](/posts/design/2026-12-10-infographic-focus-over-declutter)〉的關係也值得分清楚。Tufte 的分層與分離給的是「把底板壓灰、讓資料出來」的具體手法。後來的[實驗](https://par.nsf.gov/servlets/purl/10350268)提醒，去雜訊本身未必讓讀者記住更多。還要加標題、強調色和標註，來告訴讀者該看什麼。兩者合起來用：先用分層把場地清乾淨，再用聚焦告訴讀者站在哪裡看。至於規則的證據強度，這本書的四個動作屬於作者主張加設計案例；小倍數有後續實驗，結果是「看任務」，不是一條可以到處套的定律。

## 怎麼重排一張擁擠的圖：先分層，再決定要不要拆

拿到一張你覺得太擠的圖，先看它擠的是「太多層」還是「太多系列」。前者靠分層和排版解決，後者才考慮拆成小倍數。可以照下面這張表判斷：

| 你手上的狀況 | 先做什麼 | 依據 |
|---|---|---|
| 一張圖有好多系列，每個系列都有同一段時間 | 拆成小倍數：一格一個系列，x 軸、y 軸和設計完全相同，面板照時間、地區或總量排序 | Tufte 第 4 章；Brehmer 等 2020 |
| 只有兩組資料，讀者要找出「哪一筆變化最大」 | 疊在同一張圖上，或用動畫過渡；不要硬拆成兩張並排 | Ondov 等 2019 |
| 要看兩組資料的整體相關或形狀 | 長條圖用鏡像並排；其他資料型態先試疊圖，再看小倍數 | Ondov 等 2019 |
| 格線、外框、文字框和資料一樣搶眼 | 分層：格線轉淺灰、拆掉外框、拿掉文字方框、直接標註，只留一個強調色 | Tufte 第 3 章 |
| 面板很多，每一格都變得很小 | 先減面板數；非留不可時把要讀的那幾格加底色或粗體標題，並確認整組在同一視線範圍內 | Tufte 第 4 章；2025 Limits |

今晚就能做的動作：找一張你最近覺得太擠的圖，例如六個產品、兩年、二十四個月的月營收，照下面四步改一次。

1. **先寫下「跟什麼比？」** 主角是同一產品隨時間的變化，就拆成六格小倍數；主角是同一時間產品之間的差距，就留在同一張圖比較。如果只有兩個時間點，用斜率圖或疊圖。
2. **先把一格做對，再複製六次。** 在一格小圖上留下資料線、標題和最少刻度；格線調成淺灰，拿掉圖框和文字外的方框，資料用深色。每一格的 x 軸、y 軸上下限鎖在一起，重複的火車外框（也就是每格都一樣的軸線、底色）壓到最輕。
3. **排成一眼掃得完的版面。** 面板照時間、地區或總量排序；標題寫在每格左上方，不用圖例；簡報就放同一頁，不拆到下一頁。縮到手機大小或瞇眼看：先跳出來的是不是你要的整體型態？再放大看其中一格，細節還在不在？
4. **回頭數格數，也檢查任務。** 如果格子多到眼睛要逐格搜尋，就砍到剩需要的；非要留就替重點格加底色或粗體標題，但別以為這樣就完全補回來。如果你的任務其實是從兩組資料裡找出變化最大的點，關掉小倍數，改用疊圖或動畫。最後把原圖和新圖並排，不讀文字，看五秒說出你看到什麼；說得出來，再看要不要加美化。

## 參考資料

- Tufte, E. R. (1990). [Envisioning Information](https://www.edwardtufte.com/book/envisioning-information/). Graphics Press.（官網書頁）
- Tufte, E. R. (1990). [Envisioning Information, Chapter 1: Escaping Flatland](https://www.labster8.net/wp-content/uploads/2013/11/tufte-Esc-Flatland.pdf)（公開章節 PDF）.
- Tufte, E. R. (1990). [Envisioning Information, Chapter 2: Micro/Macro Readings](https://ocw.ui.ac.id/pluginfile.php/1323/mod_folder/content/0/37-65_EDWARD%20TUFTE__Envisioning_Information.pdf)（公開章節 PDF）.
- Tufte, E. R. (1990). [Envisioning Information, Chapter 3: Layering and Separation](https://people.cs.rutgers.edu/~mdstone/pointers/tufte-envisioning-information-ch3.pdf)（公開章節 PDF）.
- Tufte, E. R. (1990). [Envisioning Information, Chapter 4: Small Multiples](https://blogs.ischool.berkeley.edu/i247s12/files/2012/01/EnvisioningInformationChap4.pdf)（公開章節 PDF）.
- Tufte, E. R. [Graphical timetables](https://www.edwardtufte.com/notebook/graphical-timetables/). Edward Tufte 官網筆記。
- Wilson, P. (1991). [Envisioning Information; The Visual Display of Quantitative Information (Book Review)](https://crl.acrl.org/index.php/crl/article/viewFile/14648/16094). *College & Research Libraries*, 52(4), 382–383.
- Van Laar, D. (1991). [Envisioning information by E. R. Tufte (Book Review)](https://maxapress.com/data/article/ker/preview/pdf/S0269888900005713.pdf). *The Knowledge Engineering Review*, 6, 131–132.
- Ondov, B., Jardine, N., Elmqvist, N., & Franconeri, S. (2019). [Face to Face: Evaluating Visual Comparison](https://ondovb.github.io/assets/pub/face2face.pdf). *IEEE Transactions on Visualization and Computer Graphics*, 25(1), 861–871.
- Brehmer, M., Lee, B., Isenberg, P., & Choe, E. K. (2020). [A Comparative Evaluation of Animation and Small Multiples for Trend Visualization on Mobile Phones](http://petra.isenberg.cc/publications/papers/Brehmer_2020_ACE.pdf). *IEEE Transactions on Visualization and Computer Graphics*, 26(1), 364–374.
- [Examining Limits of Small Multiples: Frame Quantity Impacts Judgments With Line Graphs](https://ieeevis.org/year/2024/program/paper_v-tvcg-20243372620.html). *IEEE Transactions on Visualization and Computer Graphics*, 31(3), 1875–1887 (2025).（IEEE VIS 2024 官方摘要，未讀全文）
- Ajani, K., et al. (2021). [Declutter and Focus](https://par.nsf.gov/servlets/purl/10350268). *IEEE Transactions on Visualization and Computer Graphics*.
- Franconeri, S. L., et al. (2021). [The Science of Visual Data Communication: What Works](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf). *Psychological Science in the Public Interest*.
- Agrawala, M. [CS448B: Visualization (Fall 2025) syllabus](https://magrawala.github.io/cs448b-fa25/). Stanford University.
