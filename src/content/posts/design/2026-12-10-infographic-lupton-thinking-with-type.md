---
title: "西文排版規則搬到中文長圖，哪些要改：Lupton《Thinking with Type》的字、文字、網格，對照 Bringhurst 與 clreq"
date: 2026-12-10
category: design
type: deep-dive
tags: [infographic, reading-guide, book, cjk, traditional-chinese]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 90
tldr: "Lupton 的層級、網格、不拉歪字形可以照用；行長、行距、段首縮排、強調要改用中文規則。clreq 建議書籍正文每行 17 到 40 字、行高約字級的 1.5 到 2 倍、每段縮排兩字；中文沒有斜體，強調改用粗黑體或顏色。西文的 45 到 75 字元行長、120% 行距和首段不縮排，都不要直接搬到中文長圖。"
description: "導讀 Ellen Lupton《Thinking with Type》（繁中版《圖解字型思考指南》，2026）作者官方網站公開的 Letter、Text、Grid 三部分摘錄與〈Text〉章開頭長文，對照 Bringhurst《The Elements of Typographic Style》的行長規則與 W3C〈中文排版需求〉（clreq），整理西文排版規則搬到中文長圖時哪些照用、哪些要改、哪些用不到。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-lupton-thinking-with-type-en)

做中文長圖的人，常從西文排版書學到幾條規則：一行 45 到 75 個字元、行距是字級的 120%、第一段不縮排、用斜體強調。這些規則直接套到中文上，行會太長、行與行太擠，強調的字被軟體斜成歪字。這篇拿一本經典的西文排版入門書，逐條對照 W3C〈[中文排版需求](https://www.w3.org/TR/clreq/)〉（clreq），把規則分成照用、要改、用不到三類。讀完你能拿自己的長圖，改掉行長、行距、段首縮排和強調方式這四個最常出錯的地方。

這本書是 [Ellen Lupton](https://www.aiga.org/inspiration/talks/ellen-lupton-thinking-with-type-with-ellen-lupton) 的《Thinking with Type》。Lupton 是美國的平面設計師、策展人和設計教育者。她在巴爾的摩的馬里蘭藝術學院（MICA）教平面設計，也在 Cooper-Hewitt 國家設計博物館策畫當代設計展多年。2007 年，她拿到美國平面設計協會（AIGA）的金質獎章。這本書寫給「設計師、寫作者、編輯和學生」（副標原文），2004 年初版，2024 年 3 月出了[第三版](https://papress.com/products/thinking-with-type-3-edition)。繁體中文版是商周 2026 年 3 月出版的《[圖解字型思考指南](https://www.books.com.tw/products/0011046511)》（林庭如譯），譯自第三版。

這篇根據作者在官方網站公開的段落寫：全書分字、文字、網格三大部分，網站各放了幾千字摘錄，另外放了〈Text〉一章開頭的長文。網站已經關閉，引用的是 [Internet Archive 2020 年的存檔](https://web.archive.org/web/2020/http://thinkingwithtype.com/)，內容屬第二版。拿來對照的 Robert Bringhurst《[The Elements of Typographic Style](http://webtypography.net/2.1.2)》沒有公開章節，只引出版社摘句和網路上引用的原文段落。

## Lupton 想說什麼：排版是讓讀者少讀一點的介面

〈Text〉章開頭的[長文](https://web.archive.org/web/2020/http://thinkingwithtype.com/misc/TextEssay.pdf)，第一頁就把立場講完：

> Although many books define the purpose of typography as enhancing the readability of the written word, one of design's most humane functions is, in actuality, to help readers avoid reading.

多數排版書說排版是為了讓文字更好讀；Lupton 說，設計最體貼的功能之一，是幫讀者不必讀。縮排告訴你這裡開始一個新想法，連結告訴你可以跳去別處，頁碼、標題、索引都是讓人從一條直線的文字裡進出的工具。讀者可能在找一個數字，也可能要在很短的時間裡從一大堆內容裡挑出能用的部分。

長文也回顧了一個古典的比喻：排版是盛裝內容的透明水晶杯，讀者只看見酒，看不見杯子。1980 年代的設計師開始挑戰這個比喻。到了結尾，Lupton 把排版叫作「an interface to the alphabet」，也就是讀者和文字之間的介面。她承認讀者大多不會注意這個介面，但也說「the interface should be allowed to fail」。

「失靈」要放回介面的比喻來讀：好用的介面讓人感覺不到它，讀者一旦注意到排版，介面就算失靈了。Lupton 的意思是，這種失靈有時候是故意的，排版被看見，讀者才看得出一頁東西是怎麼組起來的。Text 摘錄裡有一個例子：Jan van Toorn 2004 年設計的《Design beyond Design》收了一段持續的對話，每次換人說話，整行或整段文字就滑進頁邊。讀者一眼就看到版面在動，也就看到了說話的人換了。

Bringhurst 的立場比較接近水晶杯。《The Elements of Typographic Style》1992 年初版，繁中版是 2021 年網路與書出版的《[字體的技藝](https://www.books.com.tw/products/0010900654)》（陳中寬譯）。出版社公開的摘句裡，開宗明義是「字體排印的存在，是為了榮耀文字內容」。另一句說排版者應該「做好自己的工作，之後便隱於無形」。

對做資訊圖的人，Lupton 的說法比較好用。資訊圖的讀者很少從頭讀到尾，他們掃標題、找數字、看標註。長文裡還有兩段跟資訊圖直接相關。一段說圖示沒有大家以為的那麼通用：文字常常比圖片給出更明確的提示，而且圖示翻成別的語言時一樣要附說明。另一段說留白不一定是體貼。她引 [Edward Tufte](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia) 提高單頁資訊密度的主張：一個組織良好、塞滿資訊的版面，有時比好幾頁大片留白更好找東西。

## 字：大小是相對的，字形不要拉歪

[Letter 這部分的摘錄](https://web.archive.org/web/2020/http://thinkingwithtype.com/contents/letter/)從字的大小講起。西文用點（point）量字，1 點是 1/72 英寸。但她馬上補一句「Scale is relative」：同樣 12 點的字，放在 32 吋螢幕上看起來很小，印在書頁上卻顯得臃腫。字看起來多大，要看它和周圍元素、和讀者的距離比起來多大。

接著是一條她反覆強調的禁令：不要用軟體把字水平或垂直壓扁拉長。拉伸會讓筆畫粗細跟著變形，粗的地方變細、細的地方變粗。版面放不下時，應該改選本來就設計成窄體或寬體的字。網站的「Type Crimes」小遊戲把這列為第一條罪行。另外兩條是用直的英寸符號 " 代替彎引號，以及把正體字直接斜過去冒充斜體（pseudo italics）。真正的斜體是另外設計的一套字形，不是把正體斜過去。

混用字體，她用做沙拉比喻：材料少、每樣有明確角色，要讓每種字體一眼看得出差別，不要挑兩種長得差不多的。同一行混兩種西文字體時，通常要調字級，讓小寫字母 x 的高度（x-height）對齊。

其餘幾段處理西文特有的東西：全大寫和小型大寫字母（small caps），以及兩種數字。等高數字（lining）和大寫字母一樣高；舊式數字（old style）有上下伸部，像小寫字母，放在內文裡比較不突兀。Lupton 寫等高數字時也說它們寬度一致、列表時能對齊。不過高度和寬度是兩件事。每個數字占同樣寬度的叫等寬數字（tabular figures），[OpenType 規格](https://learn.microsoft.com/en-us/typography/opentype/spec/features_pt)把它和等高數字列成兩個不同的功能，舊式數字也可以做成等寬。表格要的是等寬，數字才會上下對齊。

## 文字：字距、行距、對齊、段落與層級

[Text 這部分](https://web.archive.org/web/2020/http://thinkingwithtype.com/contents/text/)是三部分裡和中文最容易衝突的，因為它處理的是一行一行、一段一段的文字。

**字距。** 拉丁字母不是為了機械排列而設計的，W、Y、V、T 旁邊常常有空洞。所以西文字體裡有一張字偶間距表（kerning table），專門調整特定兩個字母之間的距離。整段文字的字距（tracking）通常只做很小的調整；白字放在黑底上時，她說稍微拉開字距會比較好讀。

**行距。** 行距是一行基線到下一行基線的距離。她寫道，多數排版與繪圖軟體的預設值是字級的 120%，也就是 10 點的字配 12 點的行距。設計師會在這個基礎上加減：行距越小，文字色塊越密；行距越大，每一行越像獨立的線條。

**對齊。** 置中、左右對齊、靠左、靠右四種，各有傳統用途：書名頁置中，詩靠左，因為斷行本身是詩的一部分。

**直排。** 拉丁字母是設計來左右並排的，把字母一個個疊起來會很不穩，小寫尤其難看。她說中文等亞洲文字傳統上直寫，方塊字形支撐了這個方向；拉丁文字要直放，最簡單的做法是整行轉 90 度，而不是一個個疊。

**段落。** 「Paragraphs do not occur in nature」：段落是寫作的慣例，用來把大量內容切成好入口的份量。常見的縮排是一個 em（約等於字級的寬度），但她建議全文第一段不要縮排，因為文章才剛開始，不需要「分隔」的訊號。段與段之間也可以改用段後間距。

**層級。** 這是整部分最能直接搬到資訊圖的一條。每一個層級要用一種以上的線索標示，而且整份文件要一致。線索可以是空間的（縮排、行距、位置），也可以是圖形的（字級、字體、顏色）。她允許適度重複，例如段落同時用換行和縮排，兩個訊號互相備援；但建議每一個層級或分段「no more than three cues」，不超過三種線索。在一段文字裡強調一個詞，通常只要一種訊號，「Italic is the standard form of emphasis」，斜體是標準的強調方式。

## 網格：用行距當單位

[Grid 這部分](https://web.archive.org/web/2020/http://thinkingwithtype.com/contents/grid/)篇幅最短。她先談黃金比例，兩邊的意見都列出來：有些設計師著迷，有些認為它不比從標準紙張尺寸、對半切或整數格線推出來的比例更有道理。

接著是三種網格。多欄網格讓文字和圖可以占一欄或跨好幾欄，「Not all the space has to be filled」，不必填滿。橫向可以拉一條懸掛線（hang line），讓所有內文從同一條線往下排。模組網格則把頁面縱橫都切成等分，1950、60 年代的瑞士設計師發展出這套方法。

模組網格的單位來自基線網格（baseline grid）。先定內文的字級和行距，例如 10 點字配 12 點行距；整份文件的元素都對齊這個 12 點的節奏。一欄排得下 42 行，就可以切成 7 個模組、每個 6 行。標題、圖說也選和基線網格配得上的行距，她舉的例子是標題 18 點字配 24 點行距，剛好占兩格。圖片則由模組決定擺放和裁切：上緣對齊一條格線，高度裁成整數個模組，6 行一個模組就裁成 72 點或 144 點高。最後她補一句「Don't force it」：有時候打破網格版面反而比較好。

## 搬到中文長圖：哪些照用、哪些要改

把上面的規則一條條拿來對照 clreq，可以分成三類。clreq 由 W3C 國際化興趣小組的中文排版工作組撰寫，整理繁簡中文的排版慣例，不是強制標準。目前的版本是 2026 年 11 月的工作草稿（Group Note Draft）。下表的中文欄都出自 clreq。

| 規則 | 西文的寫法 | 中文的寫法 | 長圖怎麼做 |
|---|---|---|---|
| 行長 | Bringhurst（[原文段落](http://webtypography.net/2.1.2)）：45 到 75 個字元（含空格） | 書籍正文多在 17 到 40 字；不少於 10 字，橫排不超過 48 字；行長是字級的整數倍 | 數每行的中文字數 |
| 行距 | Lupton：軟體預設約字級的 120%（基線到基線） | 行與行之間的空白約字級的 50% 到 100%，換算成行高是 1.5 到 2 倍；再大也不會更好讀 | 行高設 1.5 到 2 倍 |
| 段落 | Lupton：縮一個 em，全文第一段不縮 | 每段首行縮兩字，第一段也縮；第一段不縮是西文書的做法。也可以不縮排、改加段落間距 | 兩種擇一，整張圖一致 |
| 強調 | Lupton：斜體是標準強調 | 用字重較粗的黑體；字下加點的強調點（clreq 稱「著重號」）是另一種，但教育部《重訂標點符號手冊》沒有收 | 粗黑體或顏色，不要斜體 |
| 字距 | 字偶間距表、整段微調字距 | 字框是正方形，原則上密排；標題、字少的圖說、兒童書才加大字距 | 內文不加字距 |
| 對齊 | 四種對齊各有用途 | 除了段落最後一行，每行行首行尾都要對齊 | 內文用左右對齊 |
| 混排 | 調字級讓 x-height 對齊 | 漢字與西文、數字間不多於四分之一字寬的空白 | 照 clreq 留空隙 |
| 直排 | 拉丁字整行轉 90 度，不要疊 | 直排裡的西文詞順時針轉 90 度；兩三位數字可以橫著放進一格 | 兩邊一致 |
| 網格 | 以行距為單位的基線網格 | 以字為格，縱橫對齊；標題占幾行用整數行計算 | 以字為單位設網格 |

**照用的**：層級最多三種線索、網格的邏輯、字的大小看相對尺寸、不拉歪字形、不用假斜體。這些規則管的是讀者怎麼掃一頁，和用哪一種文字無關。網格那條甚至兩邊一致：Lupton 要標題的行距和基線網格配得上，clreq 用「占行」計算標題的空間。例如單行標題占三行，標題本身一行，另外兩行是上下的空白；雙行標題占五行，就多出三行空白。clreq 沒有規定空白上下怎麼分。資訊圖的標題要跟它下面那段看起來是一組，我會把多的那行放在上面，例如占五行時上面兩行、下面一行。差別只在單位，西文用行距，中文用字。

**要改的**：行長、行距、段落和強調。行長最容易出錯，因為兩邊的「字」不是同一個單位。Bringhurst 數的是拉丁字母加空格，原文段落見 Richard Rutter 的《[The Elements of Typographic Style Applied to the Web](http://webtypography.net/2.1.2)》。clreq 數的是全形的中文字。所以不要把 66 個字元除以二當成中文的行長，直接用 clreq 的數字。行距也一樣：照西文預設的 120% 排中文，行與行之間只剩兩成字高的空白，比 clreq 的下限還擠。

**用不到的**：小型大寫、舊式數字、字偶間距表、x-height 對齊。這些都建立在拉丁字母的大小寫和上下伸部上，中文沒有對應的東西。

中英混排的空隙、行首不能放的標點、引號用「」，系列的〈[手機與中文版面的圖怎麼改](/posts/design/2026-12-10-infographic-mobile-cjk-type)〉已經逐條講過，這裡不重複。

## 為什麼這張表的數字只能當起點

長圖不是書。clreq 的 17 到 40 字是書籍正文的參考值，它也寫明報紙期刊的行比書短。手機上看的長圖通常更窄，所以 10 字的下限比 40 字的上限更常碰到。clreq 訂這個下限，是為了避免讀者頻繁換行、看錯行。

Lupton 自己也不把規則當教條。[網站首頁](https://web.archive.org/web/2020/http://thinkingwithtype.com/)引用設計策展人 Andrew Blauvelt 的推薦語，說這本書「offers principles without dogma」，給原則而不給教條。網格那段的「Don't force it」、黃金比例那段兩邊並陳，都是同一種態度。

## 這兩本書今天還值不值得讀

《Thinking with Type》值得，尤其是第三版。摘錄的強項是詞彙和練習。讀完你會分得清 kerning 和 tracking，也知道字體（typeface）是一套字的長相，字型檔（font）是讓電腦能用這套長相的軟體。表格為什麼要用等寬數字，也會講清楚。每一部分都附一個課堂練習，例如只用一種字級、只用靠左對齊，單靠空間位置排出層級。第二版的摘錄裡有些軟體已經過時，例如 QuarkXPress 和 Type 1 字型。第三版改寫了內容，多了 32 頁。出版社列出的新內容包括世界各地文字的專章、可變字型，以及可讀性與無障礙的建議；其中韓文一章由威斯康辛大學的 Taekyeom Lee 等人撰寫。繁中版譯自這一版。

但它的規則主體建立在拉丁字母上。用它學「怎麼想」，用 clreq 查「中文怎麼排」，兩本一起放在手邊比較穩。

《字體的技藝》適合想知道規則從哪裡來的人。它的立場是排版應該隱形，跟 Lupton 那句「有時候介面應該被看見」剛好相反，兩本對照讀，可以看清楚自己的圖要哪一種排版。它同樣以西文書籍排版為對象，行長、行距的數字不要直接套到中文上。

## 這些規則是規範、共識，還是實驗結果

一條設計規則背後有實驗、只是業界共識，還是作者主張，決定你能多放心照做。這篇讀到的規則，絕大多數屬於後兩種。Lupton 的規則來自印刷傳統和教學經驗，例如「每個層級不超過三種線索」是她的建議，摘錄裡沒有附實驗。Bringhurst 說 45 到 75 字元時，用的詞是「widely regarded」，廣被認為。clreq 是整理既有出版慣例的規範文件。

長文裡有一處引了實驗：1980 年代末的人機互動研究發現，清晰的白底黑字在螢幕上讀起來，可以和紙本一樣快。Lupton 用它論證網路讀者比較沒耐心，是文化造成的，不是螢幕本身難讀。

中文這邊，證據更少。中文讀者在圖表上讀標籤，行多長、行距多大最好讀，系列的[總覽](/posts/design/2026-12-10-infographic-design-series-intro)和〈手機與中文版面的圖怎麼改〉都提過，目前沒有直接的實驗。所以這篇的建議是「先照規範排，再拿給讀者測」，不是「照這樣排一定最好讀」。

判斷一條西文規則能不能搬，可以先問它在管什麼：

1. **管拉丁字母的形狀**（大小寫、x-height、斜體、字母間的空洞）：規則本身用不到，去 clreq 找中文對應的做法。
2. **管每行多長、行與行多近、段落怎麼開頭**（行長、行距、縮排）：原則可以借，數字要換成 clreq 的。
3. **管讀者怎麼掃描**（層級、網格、對比、相對大小）：照用，再找人測。

## 今晚就能做

打開你最近做的一張中文長圖，找出最長的一段內文，檢查四件事：

1. **數字數。** 每行幾個中文字？超過 40 字就切成兩欄或縮窄文字區。少於 10 字時先別縮字：手機上字級優先，不能低於〈手機與中文版面的圖怎麼改〉算出的下限（手機上字高約 2.3 公釐）。字級已經到下限還放不下 10 字，就改版面，例如拿掉並排、讓文字區變寬，或把內容拆到下一段畫面。
2. **量行高。** 行高是字級的幾倍？低於 1.5 倍就加大，高過 2 倍就收回來。
3. **看段首。** 段落是縮兩字，還是用段落間距分開？兩種都可以，同一張圖只用一種。
4. **找強調。** 有沒有被軟體斜過去的中文字？改成粗黑體或換顏色；同一個層級的標示，數一數有沒有超過三種線索。

做完再把圖給一個沒看過的人，請他在十秒內找出你最想讓他看到的那個數字。找不到，先回頭檢查層級，再調字。

## 參考資料

- Ellen Lupton.《[Thinking with Type](https://web.archive.org/web/2020/http://thinkingwithtype.com/)》官方網站（Internet Archive 2020 年存檔）：[Letter](https://web.archive.org/web/2020/http://thinkingwithtype.com/contents/letter/)、[Text](https://web.archive.org/web/2020/http://thinkingwithtype.com/contents/text/)、[Grid](https://web.archive.org/web/2020/http://thinkingwithtype.com/contents/grid/)、[Extras](https://web.archive.org/web/2020/http://thinkingwithtype.com/extras/)
- Ellen Lupton. [Text Essay from Thinking with Type](https://web.archive.org/web/2020/http://thinkingwithtype.com/misc/TextEssay.pdf)（PDF，官方網站提供，Internet Archive 存檔）
- Princeton Architectural Press. [Thinking with Type, 3rd Edition](https://papress.com/products/thinking-with-type-3-edition)（出版社書頁）
- AIGA. [Thinking With Type with Ellen Lupton](https://www.aiga.org/inspiration/talks/ellen-lupton-thinking-with-type-with-ellen-lupton)
- UW–Madison School of Education. [Graphic design faculty member is coauthor of book chapter](https://education.wisc.edu/news/graphic-design-faculty-member-is-coauthor-of-book-chapter/)（2024-05-15）
- 博客來.《[圖解字型思考指南](https://www.books.com.tw/products/0011046511)》（商周，2026，林庭如譯）
- 博客來.《[字體的技藝](https://www.books.com.tw/products/0010900654)》（網路與書，2021，陳中寬譯；出版社公開摘句）
- Richard Rutter. [2.1.2 Choose a comfortable measure](http://webtypography.net/2.1.2)，*The Elements of Typographic Style Applied to the Web*
- W3C. [Requirements for Chinese Text Layout 中文排版需求](https://www.w3.org/TR/clreq/)（clreq），W3C Group Note Draft, 2026-11-04
- [手機與中文版面的圖怎麼改：用視角換算字級、先刪再縮、標點禁則與從右往左讀的時間軸](/posts/design/2026-12-10-infographic-mobile-cjk-type)
- [PowerPoint 讓人變笨嗎：Tufte〈The Cognitive Style of PowerPoint〉、哥倫比亞號投影片與反駁](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia)
