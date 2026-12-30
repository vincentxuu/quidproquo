---
title: "資料墨水越少越好嗎：Tufte《The Visual Display of Quantitative Information》的資料墨水比、圖表垃圾與四十年後的實驗"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, books, design]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 20
tldr: "Tufte 1983 年主張刪掉不承載資料的墨水、拉高資料墨水比（data-ink ratio），四十年後的實驗只支持其中一半：放在資料旁的插畫不害讀者理解，但長期記憶的優勢不穩；改到長條形狀的裝飾則會讓人讀錯。改圖時先問裝飾有沒有動到資料編碼，再決定留或刪；Tufte 事後為挑戰者號畫的散佈圖，被當年工程師指出用了他們當晚拿不到的資料。"
description: "二手材料導讀 Edward Tufte《The Visual Display of Quantitative Information》：書的寫作背景與核心主張、data-ink 與 chartjunk 的原文轉引、Bateman 2010 與 2023 年重做、Skau 2015、Ajani 2021、Correll 2020 等後續實驗的修正、挑戰者號那章被當年工程師批評的爭議，以及今天做圖時怎麼用。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-tufte-visual-display-en)

1983 年，[Edward Tufte](https://www.edwardtufte.com/about/) 自費出版了《[The Visual Display of Quantitative Information](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/)》。他在普林斯頓與耶魯大學教統計、政治學與電腦科學。1970 年代，他替一群來訪的記者準備統計圖表讀物。他發現當時的文獻「很薄，大多在教怎麼用鴨嘴筆，以及推銷一些不在乎數量推理是否合理的『圖表標準』」。後來他和統計學家 John Tukey 合開研討課，講稿慢慢長成這本書。出版社只願意少量印製、定價偏高，還要把版面交給出版社。Tufte 決定自己開 Graphics Press，拿房子再去抵押借錢，請設計師 Howard Gralla 逐頁排版，把圖直接嵌進句子裡。2001 年第二版補上 William Playfair 圖表的彩色複製。出版細節與他後來的[書店訪談](https://kkh.ltrr.arizona.edu/kkh/dendro/PDFs.Tufte/Edward%20R.%20Tufte%20--%20CLB%20Interview%201994-1997.pdf)見[官網書頁](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/)。

這篇沒有讀全書。書本身沒有公開全文，以下根據四類材料來寫。第一類是 Tufte 貼在官網的[歷年筆記與討論](https://www.edwardtufte.com/notebook/)及前述訪談。第二類是書評與批評者轉引的書中原文，包括 Stephen Few、Bateman 等人的實驗論文，以及一份 NASA 技術報告。第三類是後續實驗與綜述：Bateman 與後來的四次重做、Skau、Ajani、Franconeri 的綜述、Correll 的截斷軸實驗。第四類是當年挑戰者號工程師 Roger Boisjoly 共同署名的反駁。下面只談書的核心主張、這些主張怎麼被檢驗或反駁，以及引句的出處。章節安排與全書細節不談；引到書中原句時，都會寫明從哪裡轉引。

如果你曾經被要求把一張圖「改乾淨一點」，這條規矩的源頭就是這裡。讀完你能分清四件事。第一，哪些主張有實驗支持。第二，哪些只是作者的審美判斷。第三，哪些實驗只支持到某個條件為止。第四，怎麼檢查自己今晚要交出去的圖。Tufte 也談過投影片與 2003 年的哥倫比亞號事故。那是另一本書與另一個事件，見〈[PowerPoint 讓人變笨嗎：Tufte〈The Cognitive Style of PowerPoint〉、哥倫比亞號投影片與反駁](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia)〉。

## 這本書的核心主張：先讓資料說話

NASA 艾姆斯研究中心 1994 年一份介紹 Tufte 著作的[技術報告](https://www.nas.nasa.gov/assets/nas/pdf/techreports/1994/nas-94-002.pdf)，把他對「統計圖的卓越」的定義轉引得很完整。卓越的圖「把複雜的想法用清楚、精確、有效率的方式傳達出去」。它也應該「在最短時間內、用最少的墨水、在最小的空間裡，給讀者最多的想法」。同一份報告整理了書中對圖表的幾條要求。要顯示資料，讓讀者去想資料本身，少想製圖方法或工具。避免扭曲資料，用少的空間呈現許多數字，讓大圖後的人也能比較各資料。在細節的各個層次上呈現資料，以及「絕不離開脈絡引用資料」。報告也直白說明，它大部分是 Tufte 的改寫，引號裡的才是原句。

書裡最有名的操作原則，是把「墨水」拆成兩種。畫出資料的墨水叫 data-ink（資料墨水），其他都算非資料墨水。Tufte 定義的[資料墨水比](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/)是「資料墨水 ÷ 整張圖的總墨水」：比例越高，表示越多墨水真的在呈現資料。《Visual Display》開宗明義的第一句原則就是「Above all else show the data」。其他四條是把比例拉高、擦掉非資料墨水、擦掉重複畫同一筆資料的墨水，以及像改文章一樣反覆修圖。這份 NASA 報告把資料墨水比寫成「資料墨水占整張圖總墨水的比例」，也寫成「1.0 − 可擦掉而不損失資料資訊的比例」。它引用 Tufte 的原話：要 maximize the data-ink ratio, within reason，意思是「在合理範圍內把比例拉高」。擦掉非資料墨水與重複墨水，他也一樣加上 within reason。Bateman 等人 2010 年的〈Useful Junk?〉引了同一個定義與同一句但書。所以「刪到越多越好」不是書本來的意思；原書的規定比較像「每一滴墨水都要有理由，然後在合理範圍內取捨」。

「圖表垃圾」（chartjunk）也是這本書定下的詞。Few 在 2011 年的〈[The Chartjunk Debate](https://perceptualedge.com/articles/visual_business_intelligence/the_chartjunk_debate.pdf)〉裡轉引 Tufte 書中的句子：圖上的「內部裝潢」會生成許多不告訴讀者任何新東西的墨水。那些多餘的格子、刻度、習慣性重複的標示、電腦繪圖留下的雜物，不管原因是什麼，都屬於非資料墨水或重複資料墨水。它們通常就是 chartjunk。Few 也引了 Tufte 的另一句：圖表垃圾無法達成目的，數據圖終究靠內容本身站得住，呈現得優雅只是其次。Tufte 自己的[官網筆記區](https://www.edwardtufte.com/notebook/chartjunk/)把 chartjunk 指向《Visual Display》的 106 到 121 頁。他在官網的[另一篇討論](https://www.edwardtufte.com/notebook/cancer-survival-rates-tables-slopegraphs-barcharts/)裡也把 PowerPoint 預設圖表批成「chartjunk」，說那是「統計推理被系統性隔絕」的結果。對照 Tufte 的標準，chartjunk 不只是「加了插畫」。它包含密線造成的視覺震動（moiré vibration）、過度搶眼的格線，以及為了造型而讓整張圖變成裝飾的「duck」。這個詞來自紐約長島一間蓋成巨大鴨子形狀的鴨蛋店，整棟建築本身就是招牌。

書的另一半是「圖形誠實」：數字在圖面上的大小應該與數值成比例。Tufte 提出一個叫「lie factor」的比值，公式是「圖上顯示的效應大小 ÷ 資料本身的效應大小」。理想值是 1，離 1 越遠就表示圖上放大或縮小的程度越大。[官網討論區](https://www.edwardtufte.com/notebook/computing-lie-factor-by-dividing-percentages/)的讀者留言指出，這個定義寫在書的第 57 頁。他也列出圖形誠實的其他要求。標籤要清楚、詳細、完整，把資料的解釋寫在圖上，標出重要事件。要顯示資料的變異，別只顯示設計的變異；畫出來的變數維度不要超過資料本身的維度。最後，不要把資料抽離脈絡引用。這些規則用今天的白話說，就是在管「圖有沒有把數據講成另一個故事」。

## 書裡的論證方式：一張張圖當判例

《Visual Display》不是先跑實驗再歸納原則的書。Tufte 的證據主要是他自己蒐集的 250 張圖、前後對照的改圖示範，以及一套新的詞彙。NASA 報告轉述了他常拿來示範的「範圍框」。xy 圖的外框本身是墨水；擦掉大部分、只留下資料最小到最大值那一段，剩下的框反而變成資料的一部分。Danny Yee 的[書評](https://dannyreviews.com/h/Visual_Display.html)也整理出他批評的三類 chartjunk：密線花紋造成的視覺震動、過度使用的格線，以及「整張圖長得像廣告招牌」的 duck。

書的寫作方式也服務同一個主張。Tufte 在訪談裡說，他希望這本書「self-exemplifying」：自己就是自己原則的示範。他和設計師花了一整個夏天逐頁排版，把圖放進文字中間，甚至直接嵌在句子裡。這消除了傳統上文字和圖片分離的做法。他又說：「the making of the book has become part of the book。」這點在後來讀者手裡變成雙面刃。他的文字、紙張和排版本身說服了很多人。書裡大部分的規則來自他挑選的判例與他的眼光，讀者實驗很少。Bateman 2010 在引言也承認，在他們做實驗之前，關於裝飾會不會害人讀圖，「there is very little evidence from prior research to answer these questions」。這也解釋了為什麼後來的爭論常常一邊在談「我覺得好不好看」，另一邊要求拿出受試者數據。

## 四十年後：哪些主張被實驗修正

### Bateman：放在資料旁的插畫，沒有害人讀錯

最常被拿來反駁 chartjunk 的實驗，來自 Bateman 等人 2010 年的 CHI 論文。標題是〈[Useful Junk? The Effects of Visual Embellishment on Comprehension and Memorability of Charts](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf)〉。他們拿《時代》雜誌圖像設計師 Nigel Holmes 的插畫圖表，跟資料、圖型、標題、軸標籤都一樣的灰階素圖相比。受試者看圖後口頭回答四題：主題、類別與數值、趨勢、價值訊息。當下描述得一樣準；隔幾週再問，插畫版四題都記得比較多。作者自己寫明，他們不建議所有圖都照 Holmes 的風格做，而且實驗沒有限時、只問大意。Few 更指出他們的素圖長條只有外框、整張加框，做得太醜，比較對極簡派不公平。完整實驗、受試者人數與 Few、Fung 的批評寫在系列〈[裝飾圖表比較好記嗎：Bateman 2010〈Useful Junk?〉的 20 人實驗、Few 的批評與四次重做](/posts/design/2026-12-10-infographic-bateman-useful-junk)〉。

重做之後，這個反駁能撐的範圍小了很多。Northeastern 大學團隊 2023 年的[《More Useful Junk?》](https://osf.io/dferj)做了四次重做。他們發現最穩定的結果是「讀者更容易讀出作者想表達的立場」，長期記得更多細節則不穩定。長期記憶的優勢只在其中一次重現，另外幾次不顯著或要看有沒有研究者追問；有一組還出現素圖的主題描述比較好。換句話說，Bateman 實驗真正推翻的是 Tufte 的一個強版本：「只要是非資料墨水就一定害理解」。它支持的是窄得多的版本：放在資料旁邊、與那張圖要講的訊息有關的插畫，可以不傷當下理解，還可能讓一句話的立場更好記。至於形狀亂改、放進同一套資料編碼裡的裝飾，接下來的研究反而站在 Tufte 這一邊。

### Skau：動到長條形狀的裝飾，讀值就會變差

2015 年 Skau、Harrison 與 Kosara 在 EuroVis 發表〈[An Evaluation of the Impact of Visual Embellishments in Bar Charts](https://kosara.net/papers/2015/Skau-EuroVis-2015.pdf)〉。他們在 Amazon Mechanical Turk 找了約一百名受試者，請大家讀一系列長條圖。任務分成「估一根長條的絕對高度」與「比較兩根長條的相對比例」。他們測的裝飾直接長在長條上，不是放在旁邊的插畫。做法包括把長條頂端修圓、加三角帽、把面積拉成二次方、讓長條互相重疊，以及往上或往下延伸。結論段寫得很清楚。幾乎所有改到長條形狀的裝飾都讓讀值誤差變高，連把頂端修圓也不例外。唯一明顯的例外是前面加一截 T 形帽蓋的長條，因為那條水平線反而幫讀者把長條頂端對到數值軸。這把 Tufte 的「非資料墨水」主張切成兩半：插畫放在圖外，不一定害人；裝飾碰到資料本身的編碼，就會直接傷準確度。

### Ajani：只去雜訊沒有用，加上聚焦才有

第三個修正來自 Ajani 等人的論文，發表於 2021 年。標題是〈[Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication](https://par.nsf.gov/servlets/purl/10350268)〉。共同作者包含《Storytelling with Data》的 Cole Nussbaumer Knaflic。他們把幾張圖各做成三個版本。雜亂版有多色、格線、粗框、背景色、立體陰影。去雜訊版拿掉顏色、格線、邊框、刻度，改成灰階與直接標註。去雜訊加聚焦版則在灰階圖上替要講的那組資料加一個強調色，再用一句同色的結論標註指出重點。24 名大學生每張看 10 秒，然後憑記憶重畫、寫下結論，最後對三版評美感、清楚、專業、可信度。

結果是：**只去雜訊**會提高「專業」評分，但讀者重畫的內容與寫出的結論跟雜亂版沒有顯著差別。**去雜訊再加聚焦**才讓讀者更可能寫出作者要講的結論，機率是雜亂版的 2.96 倍、去雜訊版的 2.49 倍。這個對比把 Tufte 的核心操作推了一步：刪掉 non-data-ink 本身沒讓讀者看到更多重點，重點需要靠顏色與文字標註指出來。當然，這份實驗也有限制。受試者人數少，作業是短時間後的記憶回想；作者自己說不知道能不能推到慢慢看的情境。聚焦版同時加了顏色和標註句，分不出各自貢獻；有些受試者覺得聚焦版「有推銷味」而降低信任。實驗細節與限制見系列〈[讓重點跳出來：聚焦勝過去雜訊，一個重點、一個強調色、其餘灰](/posts/design/2026-12-10-infographic-focus-over-declutter)〉。

### 綜述與截斷軸：沒證據顯示刪越多越好，扭曲卻是真的

2021 年 Franconeri 等人的[視覺資料溝通綜述](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)整理了去雜訊的實驗文獻。結論是：這類做法能不能讓圖「更好看」，證據好壞參半；能不能讓人讀得更快更準，幾乎沒有證據。它也轉引研究：受試者反而偏好比較不極簡的長條圖版本；把刻度全部刪掉會讓估算平均的速度略快，但刪掉其他元素反而變慢。這些結果與 Tufte 的審美信條沒有正面衝突。它們說明「極簡＝好讀」是從原則推出來的假設，還沒有實驗結論支持。

另一條線是圖形誠實。Tufte 用 lie factor 提醒圖面上的比例不能跟資料脫節，這個直覺後來有實驗支持，但也不能簡化成不管任務的一條線。2020 年 Correll、Bertini 與 Franconeri 的〈[Truncating the Y-Axis: Threat or Menace?](https://arxiv.org/pdf/1907.02035)〉用群眾外包實驗發現一件事。把長條圖的 y 軸從非零開始，會放大讀者感受到的效應大小。即使圖上加了明確的截斷提示，主觀感受的誇大仍然存在。摘要原文說，截斷的影響在多種設計上都持續存在。有明確截斷提示的設計也一樣（「even for designs with explicit visual cues that indicate truncation has taken place」）。另一方面，Tufte 自己在 2003 年於[官網討論區](https://www.edwardtufte.com/notebook/cancer-survival-rates-tables-slopegraphs-barcharts/)回覆讀者時也寫：「real scientists don’t show the zero point; they show the data」。他說零點只有在很靠近資料範圍時才該畫，而且「The Visual Display of Quantitative Information never recommends showing zero-points」。所以把他的書讀成「每一張圖都從零開始」也是誤讀。書要求的是圖上呈現的差異與資料的差異成比例，別把它縮成一條不管任務的基線規則。

## 挑戰者號：一個事後重畫的範例怎麼被反駁

《Visual Display》裡還有一個常被後人引用的小故事。Tufte 轉述流行病學者 E. W. Gilbert 對倫敦 Broad Street 霍亂的描述，說拆掉幫浦把手之後「新病例幾乎立刻停止」。他後來在《Visual Explanations》第 2 章修正了這個說法，並把同一章擴大成對「清楚呈現證據＝清楚思考」的長篇論證。一邊是 John Snow 的霍亂地圖，另一邊是 1986 年太空梭挑戰者號的 O 形環決策。每個領域的人都愛說「如果當年他們有我們這行的本事，悲劇就不會發生」。Tufte 的版本則是：工程師「had the correct theory and they were thinking causally, but they were not displaying causally」。如果他們把溫度與 O 形環損傷畫成正確的散佈圖或資料表，「no one would have dared to risk the Challenger in such cold weather」。

這段論證在 2002 年遭到最直接的反駁。當年在電話會議上反對發射的工程師 Roger Boisjoly，與倫理學者 Wade Robison 等人共同署名。他們在《Science and Engineering Ethics》發表〈[Representation and Misrepresentation: Tufte and the Morton Thiokol Engineers on the Challenger](https://people.rit.edu/wlrgsh/FINRobison.pdf)〉。他們的批評有三點。第一，Tufte 假設工程師知道所有發射的氣溫，但事實不然。工程師當晚只掌握兩次飛行的 O 形環溫度，而且那些數字還是事後推算的。Boisjoly 前一年列出的資料需求，一項都沒拿到。第二，Tufte 把兩種溫度混在一起：散佈圖的橫軸標的是接縫溫度，實際上把 O 形環溫度與發射時的環境氣溫混用。第三，縱軸「O-ring damage」量錯了東西。工程師擔心的是低溫下 O 形環封不住、燃氣直接穿過（blow-by）。Tufte 的指數卻把燒蝕、受熱與 blow-by 加在一起。他們的總結是，用 Tufte 自己的標準檢查，這張散佈圖也「fatally flawed」。

Tufte 這一邊仍有一部分成立。Rogers 調查委員會的[第六章](https://history.nasa.gov/rogersrep/v1ch6.htm)早就指出，如果放進沒出問題的所有飛行，O 形環溫度與損傷的關聯就會出現。委員會寫道，只要仔細分析飛行史就會看到關聯，而「Neither NASA nor Thiokol carried out such an analysis」。統計學者 Dalal 等人 1989 年只用發射前資料也算出低溫下風險升高。問題在於：工程師要的資料沒拿到，而且那晚的決定主要受到 NASA 對 Thiokol 管理層的壓力影響。把組織的失誤說成「工程師畫錯圖」，超過這項反駁能證明的範圍。反過來說，Tufte 用事後重畫的漂亮圖來證明「畫對圖就能救命」，也錯過了當年工程師真正拿得到的資訊。完整時間線與兩邊證據見系列〈[「一張圖救了倫敦」是真的嗎：Snow 霍亂地圖、挑戰者號散佈圖，與圖在決策裡真正的位置](/posts/design/2026-12-10-infographic-snow-cholera-challenger)〉。這也和〈[PowerPoint 讓人變笨嗎：Tufte〈The Cognitive Style of PowerPoint〉、哥倫比亞號投影片與反駁](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia)〉談的是不同年、不同事故、不同一本書。那裡是 2003 年的哥倫比亞號投影片，這裡是 1986 年的挑戰者號與《Visual Explanations》。

## 今天還值不值得讀：把規則分三類

四十年後回看，《Visual Display》在學院裡的身分有點像「古典」。Stanford 大學 2025 年秋季的 CS448B 視覺化課[仍把這本書列為指定教科書的第一本](https://magrawala.github.io/cs448b-fa25/)。另一邊，Wilke 在《Fundamentals of Data Visualization》[書末推薦書目](https://clauswilke.com/dataviz/bibliography.html)把它放進「Historical texts（歷史文獻）」。他說書中「numerous recommendations that have not stood the test of time」，尤其「recommends an excessively minimalistic plot design」。兩種評價都對，只是看的東西不同：它留下的詞彙和問題到今天還是討論的起點，它的一些具體處方則被後來的實驗修正了。完整評價見系列〈[醜、壞、錯三種圖怎麼分：Wilke《Fundamentals of Data Visualization》的分級、對 Tufte 的評價，與把檢查清單分成三級](/posts/design/2026-12-10-infographic-wilke-fundamentals)〉。

把書的主張放到今天，可以分成三欄來看：

| 書的規則 | 後來的研究怎麼說 | 今天怎麼用 |
|---|---|---|
| 非資料墨水越少越好，chartjunk 盡量刪（原文加上 within reason 的但書） | 去雜訊本身未見提高理解或記憶；與訊息相關、放在資料旁的插畫不傷當下理解 | 刪之前先分：這是干擾讀值的垃圾、幫讀者對照的輔助，還是在替一句話服務的訊息圖像 |
| 裝飾會害人讀錯資料 | 改到長條形狀、面積、重疊的裝飾確實讓讀值誤差變高 | 裝飾碰到資料編碼就拆掉；放在圖外的圖說、插畫另算 |
| 資料墨水比盡量高，但 within reason | 刪刻度有時快、刪其他元素有時慢；極簡不是普遍偏好 | 先留讓讀者對照數值所需的淡格線、標籤與刻度，其餘再刪 |
| 圖面比例要跟資料成比例，用 lie factor 檢查 | 截斷長條的 y 軸會誇大感受，加提示也救不回來；但線圖與部分任務需要靠近資料範圍 | 長條從有意義的零點開始；折線要看變化大小決定範圍，別把「從零開始」當成唯一規則 |

這份整理也回答了系列一直問的問題：這條規則是實驗、共識，還是作者主張？Tufte 的答案是作者主張加上精選的判例。他給了這個領域一套很好用的名字，讀者數據卻不多。後續實驗支持的部分集中在兩件事：「動到資料編碼的裝飾會傷讀值」與「圖面比例誇大會誤導」。「把墨水擦到最少會讓人更懂」至今沒有得到同樣的支持。至於「什麼樣的圖才美」，那是他的品味。品味本身可以學，只是別把它當成實驗結論。

## 今晚就能做的三個檢查

讀完這篇，最實用的用法是把書裡的原則當成檢查表，不是當成刪除令。

1. **先問「這滴墨水是資料嗎？」** 打開你最近做的一張圖，把圖上所有元素分成三堆。畫出資料的：長條、線、點、數值標籤。幫讀者對照的：必要的刻度、淡格線、單位、直接標註。跟資料無關的：背景圖、陰影、裝飾框、重複圖例。第三堆才考慮刪。第二堆先留著，因為它可能在幫讀者把長條對到數值上，像 Skau 實驗裡那條 T 形帽蓋。
2. **想讓讀者帶走一句話時，先加聚焦，再考慮去雜訊。** 把整張圖設成灰色，只替你最想講的那一組資料上一個顏色，再在旁邊寫一句說出結論的標註。Ajani 的結果是，單純刪格線、刪顏色不會讓讀者記住你的重點；一個強調色加一句標註才會。
3. **檢查裝飾有沒有動到資料本身。** 用手遮住插畫、圖示或造型，只看資料部分。數值還讀得出來嗎？長條高度還對得上嗎？如果圓頂、三角形、3D 透視或面積放大改變了讀者看到的長度或面積，拆掉它。如果插畫只是放在資料旁邊，與那張圖要講的那句話有關，可以留，別期待它讓數字更好讀。

還有一個更快的版本。下次有人說「這張圖太花，刪掉一些東西就會變好」，先問他「你要讀者看完記住哪一句」。如果答不出來，問題可能不在墨水太多，而在這張圖還沒決定要說什麼。這也是 Tufte 留給四十年後的人最有用的一句話：先讓資料說話，再決定哪些東西不該說。

## 延伸閱讀：Tufte 的其他三本書

這篇只聚焦《The Visual Display of Quantitative Information》與挑戰者號那一章的爭議。Tufte 後來另外出了三本延伸不同主題的書。這裡只列書名與官網連結，不展開：《[Envisioning Information](https://www.edwardtufte.com/book/envisioning-information/)》（1990）、《[Visual Explanations](https://www.edwardtufte.com/book/visual-and-statistical-thinking-displays-of-evidence-for-making-decisions/)》（1997）與《[Beautiful Evidence](https://www.edwardtufte.com/book/beautiful-evidence/)》（2006）。想看《Beautiful Evidence》的導讀，見〈[走勢小圖（sparkline）該怎麼用：Tufte《Beautiful Evidence》的字大小圖、會說話的箭頭、證據檢查，與臨床實驗找到的盲點](/posts/design/2026-12-10-infographic-tufte-beautiful-evidence)〉。

## 參考資料

- Tufte, E. R. (1983; 2nd ed. 2001). [The Visual Display of Quantitative Information](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/). Graphics Press.（官網書頁：書目、197 頁、250 張圖、第二版說明）
- [Books & Interviews (CLB, 1994–1997)](https://kkh.ltrr.arizona.edu/kkh/dendro/PDFs.Tufte/Edward%20R.%20Tufte%20--%20CLB%20Interview%201994-1997.pdf). Computer Literacy Bookshops.
- [Tufte, E. R. ET Notebooks](https://www.edwardtufte.com/notebook/)（官網筆記索引與各篇討論）
- [Chartjunk](https://www.edwardtufte.com/notebook/chartjunk/) （Edward Tufte 官網，2015）
- [Cancer survival rates: tables, slopegraphs, barcharts](https://www.edwardtufte.com/notebook/cancer-survival-rates-tables-slopegraphs-barcharts/)（Edward Tufte 官網討論，2002–2003）
- [Computing Lie Factor by Dividing Percentages](https://www.edwardtufte.com/notebook/computing-lie-factor-by-dividing-percentages/)（Edward Tufte 官網討論，2001）
- Globus, A. (1994). [Principles of Information Display for Visualization Practitioners](https://www.nas.nasa.gov/assets/nas/pdf/techreports/1994/nas-94-002.pdf). NASA Ames Research Center, NAS-94-002.
- Few, S. (2011). [The Chartjunk Debate: A Close Examination of Recent Findings](https://perceptualedge.com/articles/visual_business_intelligence/the_chartjunk_debate.pdf). Perceptual Edge.
- Yee, D. (2003). [The Visual Display of Quantitative Information (Edward Tufte)](https://dannyreviews.com/h/Visual_Display.html). Danny Yee's Book Reviews.
- Ajani, K., Lee, E., Xiong, C., Nussbaumer Knaflic, C., Kemper, W., & Franconeri, S. (2021). [Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication](https://par.nsf.gov/servlets/purl/10350268). *IEEE TVCG*. [DOI](https://doi.org/10.1109/TVCG.2021.3068337)
- Bateman, S., Mandryk, R. L., Gutwin, C., Genest, A., McDine, D., & Brooks, C. (2010). [Useful Junk? The Effects of Visual Embellishment on Comprehension and Memorability of Charts](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf). *CHI 2010*, 2573–2582.
- Syeda, U. H., South, L., Raynor, J., Panavas, L., Saffo, D., Morriss, T., Dunne, C., & Borkin, M. A. (2023). [More Useful Junk? Replicating the Effects of Visual Embellishment on Description and Recall of Charts](https://osf.io/dferj). OSF preprint.
- Skau, D., Harrison, L., & Kosara, R. (2015). [An Evaluation of the Impact of Visual Embellishments in Bar Charts](https://kosara.net/papers/2015/Skau-EuroVis-2015.pdf). *Computer Graphics Forum (EuroVis)*.
- Franconeri, S. L., Padilla, L. M., Shah, P., Zacks, J. M., & Hullman, J. (2021). [The Science of Visual Data Communication: What Works](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf). *Psychological Science in the Public Interest*, 22(3).
- Correll, M., Bertini, E., & Franconeri, S. (2020). [Truncating the Y-Axis: Threat or Menace?](https://arxiv.org/pdf/1907.02035). *CHI 2020*.
- Robison, W., Boisjoly, R., Hoeker, D., & Young, S. (2002). [Representation and Misrepresentation: Tufte and the Morton Thiokol Engineers on the Challenger](https://people.rit.edu/wlrgsh/FINRobison.pdf). *Science and Engineering Ethics*, 8, 59–81.
- [Report of the Presidential Commission on the Space Shuttle Challenger Accident (1986), Vol. 1, Chapter VI](https://history.nasa.gov/rogersrep/v1ch6.htm). NASA History Office.
- Wilke, C. O. (2019). [Fundamentals of Data Visualization: Bibliography](https://clauswilke.com/dataviz/bibliography.html). O'Reilly Media.
- [Stanford CS448B: Visualization, Fall 2025](https://magrawala.github.io/cs448b-fa25/). Stanford University.
- Tufte, E. R. (1990). [Envisioning Information](https://www.edwardtufte.com/book/envisioning-information/). Graphics Press.
- Tufte, E. R. (1997). [Visual Explanations: Images and Quantities, Evidence and Narrative](https://www.edwardtufte.com/book/visual-and-statistical-thinking-displays-of-evidence-for-making-decisions/). Graphics Press.
- Tufte, E. R. (2006). [Beautiful Evidence](https://www.edwardtufte.com/book/beautiful-evidence/). Graphics Press.
- [Edward Tufte 官網](https://www.edwardtufte.com/)
