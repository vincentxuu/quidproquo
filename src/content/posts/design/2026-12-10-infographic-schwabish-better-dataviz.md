---
title: "80 多種圖型怎麼選、怎麼改：Schwabish《資料視覺化圖表全書》的五條準則、八大類目錄與九個改圖案例"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, design]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 36
tldr: "Schwabish《Better Data Visualizations》把 80 多種圖型照資料類型分成八大類，用五條準則整理通則，再用九個前後對照案例示範改圖。五條準則是實務經驗，沒有實驗逐條驗證；後來研究顯示，只去雜訊不會讓讀者記得重點，去雜訊再加上一個強調色與一句標註，讀者寫出作者結論的機率才是雜亂版的 2.96 倍。"
description: "導讀 Jonathan Schwabish《Better Data Visualizations》（Columbia University Press，2021；繁中《資料視覺化圖表全書》，三采 2023）：依據作者公開文章、出版社介紹、書評與訪問整理，沒有讀全書；談五條準則、八大類 80 多種圖型的選法、樣式指南與九個改圖案例，以及後來實驗對去雜訊、標註與表格十原則的檢驗。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-schwabish-better-dataviz-en)

[Jonathan Schwabish](https://policyviz.com/about/) 是經濟學家，雪城大學（Syracuse University）博士。他曾在美國國會預算辦公室做研究，之後在 Urban Institute 任資深研究員，也是資料視覺化教學與顧問網站 PolicyViz 的經營者。2021 年哥倫比亞大學出版社出版他的《[Better Data Visualizations](https://cup.columbia.edu/book/better-data-visualizations/9780231193115/)》，副標是「給學者、研究者與專家的指南」。繁體中文版《[資料視覺化圖表全書](https://sanmin.com.tw/product/index/011986355)》由三采在 2023 年出版，戴至中翻譯。他受訪時說，自己以前在政府做研究，發現很多研究人員從沒學過怎麼把資料畫給別人看。他一直想把圖表工具箱打開，讓大家不只停在長條、折線和圓餅圖。

這篇導讀沒有讀全書。材料分成三類：第一類是作者自己的公開文章與電子報，加上哥倫比亞大學出版社的書介和目錄。第二類是 Datawrapper 的讀書會介紹，以及三篇書評：Questions in Dataviz、Better Posters、Scott J. Pearson。第三類是作者 2020 年的表格論文與台灣書店的繁中版資訊。下面只談書的核心主張、結構、書評怎麼看它，以及後來研究檢驗到哪裡，不談章節細節。

讀完你可以做兩件事：卡在選圖時，先用它八大類的圖型目錄找兩三個替代方案；改圖時，照五條準則替自己現有的圖做一次前後對照。這本書與其說是告訴你答案，更像是在一旁說：「你手上還有這些圖可以用，先從灰色開始，再決定哪裡該有色、哪裡該有字。」

## Schwabish 想證明什麼：把圖表菜單打開

書的核心主張，Datawrapper 的[讀書會介紹](https://www.datawrapper.de/blog/better-data-visualizations-book-club)直接引了作者導論一句話：

> I discovered that one of the most important things I can show people is the incredibly wide array of graphs available to them.

翻成中文是：他發現自己能給大家看的最重要一件事，就是圖表其實有非常多的種類。三民書店的繁中版簡介也把同一件事寫成「擴展你的圖形素養，將更多圖表放進你的工具箱裡」。它還說，下次打開 Excel、Tableau 或 R 時，不必受限於下拉式選單或手冊上的圖表。

他對這件事的語氣很務實。作者在[介紹新書的貼文](https://policyviz.com/2021/02/11/inside-better-data-visualizations-a-guide-for-scholars-researchers-and-wonks/)裡列出了五條準則，後面補一句「這些規則也引導我自己的視覺化」。他在 2024 年底的[電子報](https://jschwabish.substack.com/p/five-guidelines-for-better-data-visualizations)重貼五條準則時，又說它們只是起點，不是當個好圖表溝通者的全部。書的結語也留了退路：讀者大概會找到不同意的部分，而資料視覺化就是藝術與科學的混合，這個領域還會繼續演進。

## 書的骨幹：先通則，再圖型目錄，最後改自己的圖

出版社的[目錄](https://cup.columbia.edu/book/better-data-visualizations/9780231193115/)把全書分成三部：第一部分講資料視覺化的原則，第二部分是圖型目錄，第三部分談怎麼設計與重新設計一張圖。作者自己在介紹貼文裡說，第二部分是他和編輯口中的「主菜」，也是書最有分量的地方。

### 第一部：知覺原則與五條準則

第一部先講視覺處理：完形心理學、前注意處理（像是一眼先看到顏色不同的點），以及作者反覆使用的五條準則。作者貼文與 2024 年電子報列的是同一組：

- **Show the Data（顯示資料）**：把要讀者注意的東西畫清楚。作者說這不代表任何時候都要把全部資料搬出來。
- **Reduce the Clutter（減少雜訊）**：能拿掉的非資料元素就少放，例如多餘的格線、刻度、資料標籤與標記。
- **Integrate the Graphics and Text（圖文整合）**：主動的標題、有用的標籤、有效的標註，都直接放進圖裡。作者說他不同意好圖一定要一眼看懂、不需要文字。
- **Small Multiples／Avoid the Spaghetti Chart（拆成小圖、避開義大利麵圖）**：資料很多時拆成好幾張小圖。例如把五十州折線分成幾區，或分成上升、下降、持平三張。
- **Start with Gray（從灰色開始）**：先把所有元素做成同樣的灰色與同樣的粗細，逼自己有目的地使用顏色、標籤和其他元素。

這五條讀起來像常見的圖表守則，但書不是只教人刪東西。Questions in Dataviz 的[書評](https://questionsindataviz.com/2021/05/13/how-do-you-make-better-data-visualisations/)引了第一部裡兩句話，還開玩笑要 Tufte 和 Few「閉上眼睛」：

> Perceptual accuracy is not always the goal. And sometimes it's not a goal at all.

> Boring graphs are forgettable.

意思是，讀得準確不總是目標，有時候根本不在目標裡；無聊的圖會被忘掉。書評說，作者在挑圖時把讀者的注意力、美感與想不想看放進來：一張圖該不該是長條或折線，要看它想被誰看見、被拿來做什麼。這讓整本書比較像一位實務者在權衡，而不是極簡主義的宣言。

### 第二部：八大類、八十多種圖型怎麼查

第二部分是整本書最厚的一塊。出版社說書裡介紹了八十多種視覺化類型，從直方圖到地平線圖、脊線圖到面量圖都有。Better Posters 的書評也說，每個圖型通常有好幾個彩色例子，列出優缺點與避免踩坑的提示。它算不上圖表百科全書，但很全面。作者說他寫每個圖型時都有三樣東西：這個圖是什麼、要注意什麼、具體例子。例子一律用真實資料，有的是他自己用真資料畫的，有的是歷史名圖。例如 John Snow 的 Voronoi 圖與 Florence Nightingale 的玫瑰圖。

八大類照哥倫比亞大學出版社的章名與繁中版簡介，是：

| 類別 | 讀者想從資料裡看到的東西 |
|---|---|
| 比較類別（Comparing Categories） | 幾個項目誰高誰低、差多少 |
| 時間（Time） | 一段時間裡怎麼變、何時轉折 |
| 分布（Distribution） | 數值散在哪裡、集中在哪、有沒有異常值 |
| 地理空間（Geospatial） | 地點上的模式與區域差異 |
| 關係（Relationship） | 兩個變數是不是一起動、怎麼動 |
| 局部對整體（Part-to-Whole） | 各部分占整體多少 |
| 質化資料（Qualitative） | 文字、概念、訪談等非數值資料 |
| 表格（Tables） | 精確數值、查值與並排比較 |

這張分類表的用處，是先問自己的資料在回答哪一種問題，再到那一類裡找圖型。Datawrapper 的介紹說，如果你要的是「某個圖型的優缺點是什麼、什麼時候該用、怎麼用」的實務建議，這本書就是這樣寫的。它不太教工具操作，工具清單放在附錄。Better Posters 還特別提到質化資料那一章：篇幅比數值圖短，但人文領域常被忽略這塊，有這章很值得。

表格那一章的原則也就是他的表格十原則。十條涵蓋表頭與表身分開、用淡分隔線、數字與欄名靠右、文字與欄名靠左、精度適當、單位不重複。其餘四條是行列間距、標出離群值、分組留白，以及適當時加小圖。完整對照見站上〈[表格排版：對齊、數字字型、斑馬紋的證據](/posts/design/2026-12-10-infographic-table-typesetting)〉。

### 第三部：樣式指南與九個改圖案例

第三部分只有兩章，性質是工具包。第 12 章談怎麼建立資料視覺化的樣式指南，包含顏色、字型、版面怎麼讓團隊一致，也談高解析度圖片與更易讀、更公平的呈現方式。作者說，樣式指南對個人或組織都有用，因為它可以讓做圖的過程更快、更一致。

第 13 章放九個重新設計的圖表案例。作者說，這些例子來自政府機關或個人，而且都經過對方許可。他的目標是「把書裡學到的東西——不同圖型、更好的圖文整合、更好的設計——帶進真實世界的例子」。Questions in Dataviz 與 Better Posters 都把前後對照當成這本書最有趣的部分之一。Better Posters 甚至說樣式指南那一章對做海報的人也適用。海報最常出錯的地方，就是圖表和海報其他地方的字型、顏色沒對齊。

## 書評看到的優點與限制

幾篇書評的共識很一致：這本書的價值在**圖型目錄與實務檢查表**，而且大部頭但好讀。Datawrapper 的介紹估計，全書約四百頁裡有兩百八十頁在講八十多種圖型。Questions in Dataviz 說它的副標把讀者寫窄了，其實任何和資料工作的人都能用。它還特別稱讚第三部的樣式指南是「以前沒看過有書寫過」的內容。Better Posters 說它不完全是圖表百科，但很周到，附錄的工具清單也意外有用。

限制則分成三種。第一是取樣範圍。Scott J. Pearson 的[書評](https://scottjpearson.com/better-data-visualizations-a-guide-for-scholars-researchers-wonks/)說，作者是經濟學家，例子多來自政府與社會科學。他身為自然科學研究者，希望看到更多基礎科學與探索型分析的例子。這本書對資料探索的著墨比較少，對初學者最有用。第二是形式：同一篇書評說圖片比文字更有啟發性，他自己多半在翻圖與批圖，只有卡住才讀字。第三是作者自己也講明的邊界。他說這本書主要談靜態、用來說明或支持論點的圖。互動與探索型視覺化只是點到，這本書並不是儀表板或工具操作書。此外，書評提到的工具與連結到 2021 年為止，這類資訊會隨時間過時。

## 後來的研究檢驗了哪幾條

這本書的五條準則是作者「一再使用」的實務規則，2024 年重貼時也說是起點。目前沒有研究直接檢驗這整組準則、樣式指南或九個改圖案例。後來的研究主要檢驗其中幾塊，結果好壞參半。

### 去雜訊要和聚焦一起做

與第二、第三、第五條準則最直接相關的實驗，是 [Ajani 等人 2021 年的 Declutter and Focus](https://par.nsf.gov/servlets/purl/10350268)。研究細節與其他實驗見站上整理的〈[讓重點跳出來：聚焦勝過去雜訊，一個重點、一個強調色，其餘灰](/posts/design/2026-12-10-infographic-focus-over-declutter)〉。研究者把同一張圖做成三個版本：雜亂版、只拿掉顏色與格線等雜訊的版本，以及灰階加聚焦的版本。聚焦版是在灰階圖上替目標資料點加一個強調色，再配一句同色標註。受試者每張看十秒後憑記憶重畫。結果只去雜訊的版本，讀者記得的重點跟雜亂版沒有顯著差別；去雜訊再加聚焦的版本，讀者寫出作者想講結論的機率是雜亂版的 2.96 倍。

這個結果正好把 Schwabish 的三條準則串在一起：減少雜訊獨自不夠，要加上圖文整合（那句標註）與從灰色出發（只替重點上色）。實驗也有限制：受試者人數少，看的是短時間的記憶任務，而且顏色與標註綁在一起，分不出各自貢獻多少。這些細節見站上那篇。

### 加字有沒有用，要看加什麼、給誰看

第三條準則說文字要進圖，但實驗不是「加字一定更好懂」。直接標註取代圖例的研究結論不一，有的發現讀者更快更準，也有新聞圖實驗沒有差別。說明標註的實驗則顯示，讀者最喜歡標註多的版本，正確率不一定跟著上升。[Arunkumar 等人 2025 年的實驗](https://arxiv.org/pdf/2503.14965)發現，完整文字標註在各地讀者身上正確率最高。可是母語非英語的讀者，圖上標到第三則理解反而變差。細節見系列〈[字放哪裡：直接標註、圖例、指引線與標註量](/posts/design/2026-12-10-infographic-annotation-legends)〉。標題要不要直接寫結論也一樣，省力與帶偏讀者之間有取捨，見〈[圖表標題要寫結論嗎：省力好記，也會把讀者帶偏](/posts/design/2026-12-10-infographic-conclusion-titles)〉。比較穩的讀法是：把圖文整合當方向，把標註量當需要實測的變數。

### 從灰色開始是流程習慣，表格十原則多數是慣例

「從灰色開始」是一種做圖流程，沒有實驗直接比較「先全設灰再決定顏色」和「一開始就上色」哪個好。灰底加一個強調色是 Ajani 聚焦版測到的做法，方向上有實驗支撐；方法本身則是作者習慣。

表格那一章的原則出自 Schwabish 2020 年的論文〈[Ten Guidelines for Better Tables](https://doi.org/10.1017/bca.2020.11)〉。那篇論文裡沒有任何實驗，作者在圖說寫明準則受 Few 的《Show Me the Numbers》與一篇部落格文章啟發。站上另一篇〈[表格排版：對齊、數字字型、斑馬紋的證據](/posts/design/2026-12-10-infographic-table-typesetting)〉逐條對過。十條裡只有最後一條「適當時加小圖」有比較直接的實驗支持。靠右對齊的唯一直接實驗只有十幾人的小樣本：位數不一時靠右較快，位數相同則沒差。斑馬紋不在十原則內，五份研究的結果則隨讀者的查表任務而不同。換句話說，表格建議同樣是實務慣例多、實驗證據少。

### 讀得準不總是目標

系列有一篇〈[被點開、被記住、被看懂是三件事：互動數、回憶、理解題與行為各量什麼](/posts/design/2026-12-10-infographic-click-remember-understand)〉。它把圖表可能讓人記住、讓人喜歡，卻沒有讓人讀對，分成三件事量。前面引過的那句「知覺準確不總是目標」，和這條線方向一致。Schwabish 沒有替這條線做實驗，但他把「讀者會不會想看」放在純粹的正確之前，提醒讀者不要把所有設計規則當成同一個目標。

## 這本書今天還值不值得讀

值得，但要知道把它放在工具箱的哪一格。它是一本**靜態說明圖的圖型選單與改圖手冊**。如果你做報告、投影片、政策或研究圖表，常常只會用長條、折線和圓餅，這本書會給你八十多種選項。每個選項附例子、適用情況和常見錯誤。如果你需要整理團隊的配色、字型與版面規範，第 12 章與九個改圖案例也有可以直接拿來對照的素材。繁中版在台灣買得到，門檻比讀英文低。

它的界線也清楚。書中例子以政府與社會科學為主（Scott J. Pearson 的觀察），做自然科學或探索型儀表板的人會覺得不夠。五條準則與表格十原則多數是作者與業界慣例，不是實驗結果；真要拿規則去說服同事，還是要回到實驗文獻查。書是 2021 年的作品，工具附錄會過時。作者後來也持續更新這個工具箱，出了 Excel 專書《Data Visualization in Excel》。他也與 Alice Feng 合出《Thoughtful Data》，談資料工作的同理、公平與包容。他的電子報仍把五條準則當做自己的起手式。哥倫比亞大學出版社頁的推薦語來自 Cole Nussbaumer Knaflic、Alberto Cairo、Max Roser、前美國首席資料科學家 DJ Patil 等人。作者說這本書在課堂和研究機構被使用，作為參考手冊仍然站得住。

## 工具書給選單，證據要另外查

系列一直問一條規則是實驗、業界共識，還是作者主張。把這本書放回這個問題，答案很清楚：它主要是一本**作者主張與實務共識的選單**。這不代表它沒用，正好相反。它把「有哪些圖可以選」和「拿到一張圖可以怎麼改」整理成可操作的步驟，這兩件事比單一條規則更需要經驗。

選圖時，照它的順序走一次：先寫下讀者和目標，再判斷資料屬於八大類的哪一類。翻該類目錄挑兩三個候選圖型，各畫一張小稿，比較哪個圖型讓你要講的關係最直接被看到。改圖時，把五條準則當檢查表，但優先做有實驗支持的那組動作。先全部設灰並拿掉與重點無關的格線、邊框，寫出一句結論當標註、只替重點上一個顏色，再檢查還剩哪些元素會和重點搶眼。只刪雜訊而沒有聚焦，讀者記得的重點和原本差不多。這就是後來研究替這本工具書補上最重要的一課。

## 今晚就能做：替一張圖做前後對照

挑一張你最近要交出去的圖，花二十分鐘照下面的步驟做一次：

1. **先存原圖。** 截圖或另存一份，命名為「before」；不要在原檔上改，這樣才看得到差別。
2. **複製一份，全部先設灰。** 把所有長條或線改成同樣的灰色、同樣粗細；能拿掉的格線、邊框、背景色先拿掉，照 Start with Gray 逼自己重新決定。
3. **寫一句結論，放進圖裡。** 用一句話寫出讀者要帶走什麼，放進標題或當圖上標註；只替支持這句話的那一組資料上一個顏色，其餘留灰。
4. **只刪和那句話無關的東西。** 圖例改成直接標註，3D、陰影、重複的數字標籤拿掉；刪完再看那句結論還成不成立。
5. **找人看十秒。** 把 before 與 after 並排給一位不在專案裡的人看，問他「這張圖在說什麼？」。他說不出你寫的那句結論，就回去改聚焦；說得出來，才把這組做法用到下一張圖。

如果卡住的是「不知道還能用什麼圖」，另外拿一張紙寫下你的資料屬於八大類的哪一類。翻目錄挑兩個這輩子沒用過的圖型，各用同一份資料畫一張醜醜的小稿再比。

## 參考資料

- Columbia University Press. [Better Data Visualizations: A Guide for Scholars, Researchers, and Wonks](https://cup.columbia.edu/book/better-data-visualizations/9780231193115/)（書介、目錄、推薦語與出版規格）.
- Schwabish, J. (2021-02-11). [Inside Better Data Visualizations: A Guide for Scholars, Researchers, and Wonks](https://policyviz.com/2021/02/11/inside-better-data-visualizations-a-guide-for-scholars-researchers-and-wonks/). *PolicyViz*.
- Schwabish, J. (2024-12-18). [Five Guidelines for Better Data Visualizations](https://jschwabish.substack.com/p/five-guidelines-for-better-data-visualizations). *The PolicyViz Newsletter*.
- Muth, L. C. (2021-03-08). [Read “Better Data Visualizations” with us!](https://www.datawrapper.de/blog/better-data-visualizations-book-club). *Datawrapper Blog*.
- Richards, N. (2021-05-13). [How do you make better data visualisations?](https://questionsindataviz.com/2021/05/13/how-do-you-make-better-data-visualisations/). *Questions in Dataviz*.
- Faulkes, Z. (2021-07-08). [Review: Better Data Visualizations](http://betterposters.blogspot.com/2021/07/review-better-data-visulizations.html). *Better Posters*.
- Pearson, S. J. (2026-04-21). [Better Data Visualizations: A Guide for Scholars, Researchers & Wonks](https://scottjpearson.com/better-data-visualizations-a-guide-for-scholars-researchers-wonks/). *Scott J. Pearson's Book Review*.
- Schwabish, J. [About Jonathan Schwabish](https://policyviz.com/about/) 與 [Books by Jon Schwabish](https://policyviz.com/pv_books/better-data-visualizations-a-guide-for-scholars-researchers-and-wonks/). *PolicyViz*.
- Schoder, D. (2018-03-23). [Data visualization for economists: An interview with Jonathan Schwabish](https://www.aeaweb.org/research/data-visualization-for-economists-jonathan-schwabish). American Economic Association.
- Schwabish, J. A. (2020). [Ten Guidelines for Better Tables](https://doi.org/10.1017/bca.2020.11). *Journal of Benefit-Cost Analysis*, 11(2), 151–178.
- 三民網路書店.[《資料視覺化圖表全書：全方位掌握數據探索、統計分析及資料敘事》](https://sanmin.com.tw/product/index/011986355)（三采文化，2023-08-04，戴至中譯）商品頁.
- Ajani, K., et al. (2021). [Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication](https://par.nsf.gov/servlets/purl/10350268). *IEEE TVCG*.
- Arunkumar, A., Padilla, L., & Bryan, C. (2025). [Lost in Translation: How Does Bilingualism Shape Reader Preferences for Annotated Charts?](https://arxiv.org/pdf/2503.14965) CHI 2025.
- 站內：[讓重點跳出來：聚焦勝過去雜訊，一個重點、一個強調色，其餘灰](/posts/design/2026-12-10-infographic-focus-over-declutter)；[字放哪裡：直接標註、圖例、指引線與標註量](/posts/design/2026-12-10-infographic-annotation-legends)；[表格排版：對齊、數字字型、斑馬紋的證據](/posts/design/2026-12-10-infographic-table-typesetting)；[圖表標題要寫結論嗎：省力好記，也會把讀者帶偏](/posts/design/2026-12-10-infographic-conclusion-titles)；[被點開、被記住、被看懂是三件事：互動數、回憶、理解題與行為各量什麼](/posts/design/2026-12-10-infographic-click-remember-understand)
