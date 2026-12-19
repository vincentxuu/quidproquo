---
title: "資料結構怎麼挑圖：Meirelles《Design for Information》的六類結構、圖解小示意圖與書評的批評"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, design]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 54
tldr: "Meirelles 把資訊視覺化按資料結構分成六章：階層、關係、時間、空間，加上時空與文本；每章用歷史與案例講該結構有哪些經典畫法。它是選方法的詞彙地圖，沒有實驗驗證，也不教實作步驟。"
description: "導讀 Isabel Meirelles 2013 年《Design for Information》：書的核心主張、六類資料結構與經典畫法、Kosara 稱讚的圖解小示意圖、書評對理論深度與實證缺口的批評，以及今天怎麼用它挑圖。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-meirelles-design-for-information-en)

[Isabel Meirelles](https://isabelmeirelles.com/) 是資訊設計師與設計教育者。她先讀建築，在倫敦取得建築史與理論碩士。之後她在聖保羅的博物館與雜誌做編輯設計，再到麻州藝術學院 Dynamic Media Institute 讀第二個碩士。她長期在美國東北大學教資訊設計。2013 年，Rockport 出版了她的《[Design for Information](https://isabelmeirelles.com/book-design-for-information/)》，全書 224 頁。書名副標把歷史、理論與最佳實務並列。她在 [Data Stories 訪談](https://datastori.es/79-information-design-with-isabel-meirelles)說，自己從沒想過寫書，是出版社找上門。她照自己學東西的方式，也是她教設計學生的方式來寫，所以沒有「知覺一章、色彩一章、演算法一章」的傳統安排。她把歷史、理論、感知原則和實作提醒，放進每一種資料結構的案例裡。書的目標讀者是設計系學生，她希望縮小設計師與科學家兩個社群之間的距離。

這篇沒有讀完整本書。這本書沒有公開全文，我只讀到零散引用與書評。我依據幾類二手與作者公開材料。作者自己的有[書頁](https://isabelmeirelles.com/book-design-for-information/)、[Data Stories 訪談](https://datastori.es/79-information-design-with-isabel-meirelles)、[Visualising Data 的六個問題](https://visualisingdata.com/2015/08/six-questions-with-isabel-meirelles/)與 2014 年 [NetSci High 演講投影片](https://bu.edu/networks/files/2012/08/Meirelles_NetSciEd2014.pdf)。另有她與人合寫的 [HDI 樹案例](https://isabelmeirelles.com/pdfs/SelectedReadings_2013_meirelles.pdf)和 [〈Diagrams and Problem Solving〉](https://isabelmeirelles.com/pdfs/sbdi05_im.pdf)。書評有 [Robert Kosara](https://eagereyes.org/blog/2013/review-isabel-meirelles-design-information)、[Jorge Frascara 在《Visible Language》](https://journals.uc.edu/index.php/vl/article/view/5890)的評論，以及 [Nadieh Bremer 的短評](https://www.visualcinnamon.com/resources/learning-data-visualization/books)。還有 [Doug Caldwell 的書評](https://web.archive.org/web/20210304130151/https://www.smartcville.com/blog/2021/01/15/book-review-design-for-information-by-isabel-meirelles/)，以及 [Alberto Cairo 在 Tableau 部落格的推薦](https://web.archive.org/web/2024/https://www.tableau.com/blog/alberto-cairos-little-gems-5-lesser-known-books-data-visualization-39514)。另外也用了 [Sheila Pontis](https://sheilapontis.com/2015/02/11/defining-information-design)整理資訊設計定義時轉引的書中兩句。底下只談書的核心主張、它引起的評價與討論，不假裝複述章節細節或書中原句。

這篇把焦點放在階層、關係、時間、空間四種結構，也補上書裡另外兩章（時空、文本），因為六章合起來才看得出作者的選法。讀完你能做一件事：拿到一份資料，先寫出它是哪一種結構，再從對應的經典畫法裡挑兩三種畫草圖，而不是打開工具就從預設圖表開始。

## 她說這本書要證明什麼

Sheila Pontis 在整理各家資訊設計定義時，轉引了書中 p.11 的句子：

> Information design is broadly used to describe communication practices in which the main purpose is to inform, in contrast to persuasive approaches more commonly used in practices such advertising. ... All examples share the common objective of revealing patterns and relationships not known or not so easily deduced without the aid of the visual representation of information.

同一篇也轉引 p.13，作者說她在書中把資訊設計與資訊視覺化當同義詞使用。作者在書頁上說，這本書要給讀者「critical and analytical tools that can benefit the design process of visualizing data」。換句話說，它想當一本幫設計學生建立分析語彙的教科書。它要替讀者累積一套面對問題時可以拿出來用的表徵方法，而不是提出一個可檢驗的科學假設。她在 [2015 年六問訪談](https://visualisingdata.com/2015/08/six-questions-with-isabel-meirelles/)補了同一套立場：視覺化是「human-centred projects」，不會對所有人都有效。她說要先做資料草圖（data sketching），並想清楚讀者的任務、期待與背景。

## 六種結構：先分清楚資料長什麼樣

| 資料結構 | 先問的問題 | 書評與作者公開資料提到的經典畫法 | 例子或提醒 |
|---|---|---|---|
| 階層（樹） | 誰包含誰、誰下轄誰、總共幾層 | 節點—連線樹、樹狀分枝圖（dendrogram）、縮排列表、冰柱圖（icicle tree）、矩形樹狀圖（treemap）、放射狀樹狀圖（sunburst）；變體還有圓錐樹與雙曲樹 | 七世紀主教 Isidore of Seville 的親屬樹；1998 年 Wattenberg 的股市矩形樹狀圖 | 
| 關係（網路） | 誰和誰相連、誰在中心、有沒有社群 | 節點—連線圖（node-link）：符號代表節點、線代表關係；把有地理座標的節點放進地圖；用大小、粗細、形狀編碼中心性、連結、類別與數量 | 她共同策劃的展覽說明指出，多數抽象資料的網路用節點—連線圖，少數把節點放回地圖 |
| 時間（時間軸與流量） | 何時發生、事件先後、量怎麼隨時間變 | 時間軸排事件、流量表示（flows）看量的流動、折線圖看數量變化；要先分清楚「時點」與「時段」 | 時間軸處理事件先後，流量處理量的流動，是兩種不同的問題 |
| 空間（地圖） | 在哪裡、怎麼分布、哪一區多 | 地圖與地圖符號（map symbolization），把資料疊在位置上 | 作者演講把十三世紀世界地圖列為空間表徵的老例子 |
| 時空（第五章） | 位置和時間一起變時怎麼看 | 把空間分布隨時間的變化畫出來 | 作者訪談點名移動、資訊擴散、疾病傳播；她說這塊仍難 |
| 文本（第六章） | 詞和詞、字句與文件之間有什麼關係 | 詞語網路（phrase net）、字詞樹（word tree）等文本視覺化 | Kosara 說 Many Eyes 團隊的這類方法長期被低估 |

表裡的分類由書評和作者公開資料整理，不是書的目錄原文。Caldwell 的書評說，每一章會先從歷史講起，把同一個結構的各種畫法並排。[Bremer 的書評](https://www.visualcinnamon.com/resources/learning-data-visualization/books)也說，每章依序講這個圖型的歷史、怎麼做與怎麼讀、有哪些變體，最後是案例研究。作者的 HDI 樹案例是這種思路的現場版。聯合國開發計畫署的人類發展指數（HDI）由健康、教育、所得三個指標合成，兩個國家總分接近，組成卻可能差很多。她與 César Hidalgo、Alex Simoes 用「發展就是成長」的樹比喻，把 HDI 畫成樹幹、三個指標畫成樹枝。顏色分別對應所得、健康、教育。設計過程試過二十多種視覺方案才定案，樹幹高度對應總分，樹枝伸出的位置與長度對應各指標的貢獻。這是書外的獨立專案，但剛好示範了她「先找對表徵，再談畫法」的做法。

## 理論收在邊欄，圖解放大：一本用圖解釋圖的書

作者在 Data Stories 訪談裡說，她把理論拆進案例。談顏色時，她不急著先上一章色彩學，而是在正在做的圖裡談色覺、錯覺與色盲。學生分開學理論，真正設計時反而接不起來。Kosara 的書評說，這本書打動他的地方是清楚分開理論與案例，而且把視覺化技巧講得清楚。他最喜歡的是書裡的小示意圖：

> Perhaps my favorite part of the book are the little diagrams that explain visualizations by drawing over them or by adding a little schematic version to show how it works. I don't understand why this is so rare, it clearly works incredibly well.

也就是直接在原圖上圈畫，或在旁邊放一個簡化的重畫版本，說出這張圖是怎麼運作的。有些案例還把資料屬性列在旁邊，用箭頭連回圖上。Kosara 說這個格式簡單卻有效，希望別人「borrow」；他也抱怨後面章節用得越來越少。書裡另有邊欄解釋編碼、感知等較深的理論，讀者可以挑著看；資料型態（連續、名目、順序）放在兩頁附錄。例子新舊並陳，他認為作者沒有因為名氣或好看而亂放歷史名圖，而是把每張圖扣回該章的主題。

Bremer 補了另一塊：書裡散落著小專欄，解釋完形心理學（Gestalt laws）的相似、連續等原則與前注意（pre-attentive）處理。Caldwell 也說，書頁邊緣會標出這張圖用到哪一條完形原則。這些標註幫讀者看出人如何分組、認出模式。對剛接觸的人來說，把原則貼在圖旁邊，比單獨讀一章知覺心理學容易接上。

## 書評的共識與分歧：漂亮、好讀，但不是操作手冊

幾篇書評對書的價值說得很一致：它好看、例子多、歷史材料罕見，而且提供了一張少見的地圖。Kosara 開頭就說，以前被問到有什麼好的視覺化書，他總想轉移話題。現在可以直接回答這一本。Cairo 稱它是「one of the most beautiful overviews of the world of visualization」。他指的範圍不只資料視覺化，還包括整體的資訊視覺化；書裡對關係結構、把資料對應到圖形，以及統計圖表都有可學的東西。Frascara 說它是一本詳盡的分類學，幾乎像百科全書，歷史圖版與參考書目罕見而紮實。Caldwell 說它不像一般的資料視覺化書，不從長條圖、折線圖、散佈圖談起，而是從資訊的基本結構入手。它也不綁特定軟體，所以出版多年後仍站得住。

分歧則在「這本書該做到什麼」。Bremer 給三顆星，說它是一本把網路上常見的知名視覺化快速解釋一遍的書。真想學最佳實務，她建議去看 Colin Ware 的《Information Visualization》或 Stephen Few 的《Now You See It》。Kosara 也提醒它偏重較簡單、有歷史前例的圖：沒有真正的多維資料視覺化，想看平行座標或散佈圖的人會失望。互動的例子不多，資料也偏簡單。他同時替它說話：書裡介紹了當時文獻少吃到的文本視覺化，例如 Many Eyes 的詞語網路與字詞樹。Frascara 則從使用者角度追問。這些圖對原本的讀者來說，在理解、記憶和使用上表現如何？他覺得書中對感知與認知的討論很短，一些原則被直接提出而沒有討論。完形理論也沒有在分析例子時派上用場。部分複製品太小，無法單獨評估它們作為資料視覺化的品質，只好靠書附的網址去看原圖。他自己也說，不太可能期待一本這麼廣的書同時把整個領域批判地處理完。

對照 Bremer 與 Caldwell 的說法，可以看出這套原則的實際分量：邊欄確實提到完形與前注意，但主要是標註與提醒，不是拿來檢驗每個例子。這也符合作者自己的說明。她在 Data Stories 說，書裡不會深入演算法或計算方法，那也不是她的專長。她只開門、給參考文獻。受版權與資源限制，很多歷史例子想放卻放不進來。她保留歷史章節的理由很直接：以前的人面對類似問題也想出辦法，像 Playfair 那樣。知道這件事會讓人謙虛一點，接受自己的貢獻可能只是漸進的一小步。

## 後來的討論與作者自己的下一步

這本書是一張分類地圖，沒有提出可以被重做或推翻的實驗假設。後來視覺化研究對「研究顯示」的追問，主要針對實驗本身。Kosara 與 Haroz 2018 年整理視覺化研究很少被重做的問題，提醒讀者分清證據強弱；系列的[〈「研究顯示」能信幾分〉](/posts/design/2026-12-10-infographic-kosara-haroz-replication)有完整說明。Frascara 當年問的理解、記憶與使用表現，後來成為一系列實驗的主題，例如記憶度實驗與閱讀準確度研究。系列也分別談過，書的導讀篇則用[醜、壞、錯三種圖怎麼分](/posts/design/2026-12-10-infographic-wilke-fundamentals)說明設計判斷可以怎麼分級。這些研究沒有直接檢驗 Meirelles 的六類結構，而是把「怎麼看圖」變成可測量的問題。

作者本人後來則把重心往互動與限制移動。她轉到多倫多 OCAD 大學任教後，在 Data Stories 訪談說下一項工作是想替互動資訊視覺化建立一個從設計出發的框架。她要把呈現（presentation）與表徵（representation）分開討論。她在 2014 年的主題演講〈[Learning from Constraints in Visualizations of Information](https://kuscholarworks.ku.edu/entities/publication/0b10f673-9a98-4de5-a4de-d26ea92bc1fd)〉更直接說，視覺化雖然有力，不該拿來套所有研究問題。她要用一串例子檢查視覺化的限制。她在 2015 年訪談也說，文本視覺化與時空資料的表徵都還有很大發展空間。換句話說，這本書是她的入口教材，之後她花更多力氣談這張地圖的邊界。

## 今天還值不值得讀

值得，但要知道帶走什麼。想要一份按資料結構排好的選圖詞彙表，這本書仍然方便。想看七世紀親屬樹到 1998 年互動矩形樹狀圖這樣的路徑，或想學 Kosara 稱讚的那種小示意圖，它也都派得上用場。Caldwell 在 2021 年重讀時也認為它沒有綁軟體，內容不過時。Bremer 在 2024 年的書單裡仍把它列在學習資料視覺化的類別。作者書頁只列英、法、西文版，繁中讀者得找英文版或圖書館；真的只想學怎麼做，先讀系列裡談任務與形式的文章會更快。

要留意的限制也清楚：它不教軟體、不提供步驟，也不告訴你哪一種畫法在實驗上比較準。想看多維資料、互動或遊戲化的做法，這裡不夠；想找可套用到自己圖上的完形與前注意練習，書頁邊註只是起點。把它當「候選畫法清單」，不要當「品質保證」。

## 對系列的問題：結構給詞彙，實驗才給信心

這系列一路上在問同一件事：一條設計規則的依據，是實驗、業界共識，還是作者主張？Meirelles 給的答案屬於第三種加上歷史分類。她把「問題 → 表徵 → 畫法」的階梯搭起來，權威來自她蒐集的經典案例與設計教學傳統，不是來自受控實驗。這在選圖的第一步很有用，因為它能逼你先把資料結構說清楚。第二步要收斂到哪一種，就交給讀者的任務與實證證據。系列[〈先寫讀者要做的判斷，再選形式〉](/posts/design/2026-12-10-infographic-task-before-form)也是同一方向。她 2015 年受訪時說，要先理解讀者的任務、期待與專業程度，才決定怎麼表徵。

書裡反覆出現的另一條線，是圖解作為思考工具。她 2007 年的〈Diagrams and Problem Solving〉引 Larkin 與 Simon 的實驗，說明圖為什麼能減少搜尋、把推論留在紙上。系列[〈圖什麼時候比文字省力〉](/posts/design/2026-12-10-infographic-larkin-simon-diagrams)談過那篇研究。她的立場是：圖要幫人想，也要幫人看你怎麼想。小示意圖正是後者，讓讀者知道這張圖該從哪裡看起。

## 今晚就能做的事

1. 拿你手上的一份資料，用上面列出的六類結構寫下它屬於哪幾種。一份選舉資料可能同時有空間、時間與文本成分，先寫出來，免得只挑自己最熟的那一種。
2. 從表裡挑兩三種對應的經典畫法，各畫一張 A5 草圖。每張旁邊寫一句「讀者要回答的問題」；寫不出來，就先回去重讀你的任務。
3. 挑一張你喜歡的圖，用 Kosara 稱讚的小示意圖做法：在原圖上圈出關鍵編碼，旁邊再畫一個只有幾條線的簡化版。然後照 Caldwell 整理的五欄拆一次：領域、任務、結構、資料型態、視覺編碼。拆不完整的地方，就是你還沒看懂那張圖的地方。
4. 抄下一條你打算採用的原則時，在旁邊標「歷史案例」、「作者判斷」或「有實驗」。標到第三種的，再點進系列的研究篇確認樣本與任務。

## 參考資料

- [Isabel Meirelles, *Design for Information: An Introduction to the Histories, Theories, and Best Practices Behind Effective Information Visualizations* 書頁](https://isabelmeirelles.com/book-design-for-information/)
- [Isabel Meirelles 個人網站](https://isabelmeirelles.com/)
- [Data Stories #79: Information Design with Isabel Meirelles（2016-07-27；節目另存自動轉錄稿）](https://datastori.es/79-information-design-with-isabel-meirelles)
- [Data Stories #79 自動轉錄稿](https://archive.datastori.es/episode/79)
- [Six questions with… Isabel Meirelles（Visualising Data，2015-08-04）](https://visualisingdata.com/2015/08/six-questions-with-isabel-meirelles/)
- [Meirelles, Why do we need visualizations?（NetSci High，2014-07-19 投影片 PDF）](https://bu.edu/networks/files/2012/08/Meirelles_NetSciEd2014.pdf)
- [Meirelles, Hidalgo & Simoes, Case study: The development of the HDI tree（SBDI Selected Readings，2013）](https://isabelmeirelles.com/pdfs/SelectedReadings_2013_meirelles.pdf)
- [Meirelles, Diagrams and Problem Solving（SBDI Selected Readings，2007）](https://isabelmeirelles.com/pdfs/sbdi05_im.pdf)
- [Meirelles, Learning from Constraints in Visualizations of Information（University of Kansas，2014）](https://kuscholarworks.ku.edu/entities/publication/0b10f673-9a98-4de5-a4de-d26ea92bc1fd)
- [Meirelles & Sun, Teaching information visualization by exploring their power in engaging users of social media applications（InfoDesign，2013）](https://openresearch.ocadu.ca/id/eprint/911/1/Meirelles_Teaching_2013.pdf)
- [Robert Kosara, Review: Isabel Meirelles, Design for Information（eagereyes，2013-10-21）](https://eagereyes.org/blog/2013/review-isabel-meirelles-design-information)
- [Jorge Frascara, Book Review: Design for information（Visible Language 48.3，2014）](https://journals.uc.edu/index.php/vl/article/view/5890)
- [Nadieh Bremer, Data Visualization Book Reviews（Visual Cinnamon，2024 更新）](https://www.visualcinnamon.com/resources/learning-data-visualization/books)
- [Doug Caldwell, Book Review: Design for Information（Smart Cville，2021-01-15；Wayback 存檔）](https://web.archive.org/web/20210304130151/https://www.smartcville.com/blog/2021/01/15/book-review-design-for-information-by-isabel-meirelles/)
- [Alberto Cairo's ‘Little Gems’: 5 Lesser-Known Books on Data Visualization（Tableau，Wayback 存檔）](https://web.archive.org/web/2024/https://www.tableau.com/blog/alberto-cairos-little-gems-5-lesser-known-books-data-visualization-39514)
- [Sheila Pontis, Defining Information Design（2015-02-11；轉引書中 p.11、p.13）](https://sheilapontis.com/2015/02/11/defining-information-design)
- [Art of Networks II Exhibition（Boston University Networks；Meirelles 共同策劃）](https://www.bu.edu/networks/2016/01/13/art-of-networks-ii-exhibition)
