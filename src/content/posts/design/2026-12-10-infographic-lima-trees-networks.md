---
title: "樹狀圖與網路圖的歷史怎麼看：Lima《Visual Complexity》與《The Book of Trees》兩本圖錄、從樹到網路的主張，與書評的批評"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, history, book, design]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 55
tldr: "Manuel Lima 的《Visual Complexity》與《The Book of Trees》是兩本視覺圖錄，沒有實驗或效果比較：一本收網路圖，一本收八百多年來的樹狀圖。他主張網路正在取代樹成為新的視覺隱喻，也提醒設計師別只看近十年的作品；書評們喜歡書裡罕見的例子，卻都說兩本書不教什麼時候該選哪一種排法。實用的讀法是在畫階層或網路前，先從中挑兩三種歷史排法，用同一份資料各畫一張再比較。"
description: "導讀 Manuel Lima 的《Visual Complexity: Mapping Patterns of Information》（2011）與《The Book of Trees: Visualizing Branches of Knowledge》（2014）：作者公開的 2009 年資訊視覺化宣言、2014 年文章與 Wired、MAS Context 訪談，Robert Kosara、Stephen Few、Eye Magazine、Data Ab Initio 的書評，整理從樹到網路的主張、兩本書的批評，以及畫階層或網路前怎麼用這些歷史排法。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-lima-trees-networks-en)

做簡報的組織圖、網站的資訊架構、資料庫的樹狀選單，或一張誰連到誰的關係圖時，工具通常只給你幾種排法。像是垂直樹、水平樹、放射樹、矩形樹圖（treemap）與節點連結圖（node-link diagram），看來都像近十幾年的產物。葡萄牙設計師 Manuel Lima 的兩本書《[Visual Complexity](https://www.eyemagazine.com/review/article/networks-map-a-complex-world)》和《[The Book of Trees](https://www.locuspublishing.com/book/detail/329)》收了橫跨數百年的歷史例子。他想說明很多今天被當成新發明的形式，前幾個世紀就有人畫過。

這篇沒有讀 Lima 的《Visual Complexity》與《The Book of Trees》全書，兩本都由 Princeton Architectural Press 出版。根據的是 Lima 本人公開的文字與訪談。來源有〈[資訊視覺化宣言](https://designmanifestos.org/manuel-lima-information-visualization-manifesto/)〉與 [Interalia 的〈Visualization Metaphors: Old & New〉](https://www.interaliamag.org/articles/visualization-metaphors-old-new/)。另有 [Wired](https://www.wired.com/2014/04/tree-diagrams-the-most-important-data-viz-tool-in-history)、[MAS Context](https://mascontext.com/issues/visibility/visual-complexity) 的訪談與 [VisualComplexity.com](https://visualcomplexity.com/)。出版社資料來自[大塊文化《樹之書》書頁](https://www.locuspublishing.com/book/detail/329)。書評主要看 Robert Kosara 的[《Visual Complexity》心得](https://eagereyes.org/criticism/review-visualize-visual-complexity-science-magazine)與[《The Book of Trees》書評](https://eagereyes.org/blog/2014/review-manuel-lima-the-book-of-trees)，以及 [Stephen Few](https://perceptualedge.com/blog?p=1131)、[Eye Magazine](https://www.eyemagazine.com/review/article/networks-map-a-complex-world)、[Data Ab Initio](https://dataabinitio.com/?p=1056)。以下只談兩本書的核心主張與引起的討論，不談章節細節；引 Lima 的話都出自這些公開文字或訪談，不是書裡原文。

Lima 是葡萄牙設計師，在 Parsons 設計學院拿設計與科技碩士。他在 2005 年 10 月創辦 [VisualComplexity.com](https://visualcomplexity.com/)；網站原本只是個人書籤，後來變成公開的網路視覺化資料庫（[Eye Magazine](https://www.eyemagazine.com/review/article/networks-map-a-complex-world)）。他待過 R/GA、Nokia，也在 Microsoft 與 Google 帶過 UX 團隊（[Fast Company 訪談](https://jarrettfuller.com/projects/manuel-lima)）。《Visual Complexity》整理網站的研究；《The Book of Trees》的念頭則來自研究前一本書時開始累積的樹狀圖（[Wired](https://www.wired.com/2014/04/tree-diagrams-the-most-important-data-viz-tool-in-history)）。繁中版《樹之書：知識發展的樹狀視覺史》2020 年由[大塊文化](https://www.locuspublishing.com/book/detail/329)出版。讀完你能做一件事：畫階層或網路前，先翻歷史上有哪幾種排法，挑兩三種用同一份資料各畫一次再決定。

## 兩本書各自的主張

| 項目 | 《Visual Complexity》（2011） | 《The Book of Trees》（2014） |
|---|---|---|
| 談什麼 | 網路圖：如何從樹狀分類走向節點相連的網路視覺化 | 樹狀圖：從中世紀修道院手抄本到現代樹圖 |
| 前言 | Lev Manovich | Ben Shneiderman（現代矩形樹圖 treemap 的推手） |
| 核心主張 | 網路圖不只呈現資料，也是分析工具；網路正成為新的主流視覺隱喻 | 樹狀圖看似理所當然，其實有很長的歷史；到近代抽象化後才長出放射樹、樹圖等新形式 |
| 形式 | 歷史回顧、按形式分類的案例圖錄，末尾有他人撰寫的幾篇專文 | 導言、按十一類排法分章的案例、重要人物時間軸（從亞里斯多德到 Shneiderman） |
| 書評怎麼說 | 例子美而罕見、分類是好的起點；但沒說各類型何時用、強弱在哪，像寫了一半 | 很適合當靈感翻閱的圖錄書、能給人新的歷史眼光；但不談技術、不比較、也不談互動 |

Lima 在 Wired 訪談把兩本書連在一起：

> The tree, as a representational hierarchy, cannot accommodate things like the web and Wikipedia--things with linkage. The network is replacing the tree as the new visual metaphor.
>
> （樹狀作為階層再現，無法容納像網路和維基百科這種有連結的東西。網路正在取代樹，成為新的視覺隱喻。）

他在 Interalia 文章裡引《The Book of Trees》前言說明為什麼要研究歷史。要看懂視覺化的長期演進，不能只迷戀近十年的作品（not overly infatuated by the work created in the last decade alone）。他也引用 Michael Friendly 的話：視覺化世界裡確實有很多新東西，但若不知道歷史，每一樣都會顯得新奇。他在〈[資訊視覺化宣言](https://designmanifestos.org/manuel-lima-information-visualization-manifesto/)〉列出十條方向。第一條把「形式追隨功能」改成「形式追隨揭示」（Form follows Revelation）。第二條要求每個專案從一個問題出發。把強調美感勝過功能的作品，他分出去稱為「資訊藝術」。這份宣言不是學術論文，Few 與 Kosara 的書評都提到它，Kosara 還說這讓大家對 Lima 的期待更高。

## 樹狀圖那段歷史，Lima 怎麼說

Lima 的歷史敘事從一場「知識洪水」開始。他在 Wired 訪談說，12 世紀的歐洲面對大量從希臘、羅馬傳來的文獻，得想辦法消化。他的說法是：「也就是在那時，樹的隱喻變得這麼強，因為他們發現文字不夠」。早期例子大多畫得像真的樹，例如把德行排成棕櫚葉片、把羅馬法條畫成樹幹。他在 Wired 訪談也把 13 世紀的 Ramon Llull 說成資料視覺化之父的合適人選。理由是 Llull 在 1296 年的《Arbor scientiae》用大量樹狀圖整理知識。

到了十八、十九世紀，樹離開具象的枝葉，變成抽象結構：Darwin 1859 年的《物種起源》用生命樹示意演化，組織圖與家譜也大量採用樹形。Lima 認為這個抽象化是關鍵轉折，打開了後來放射樹、矩形樹圖、旭日圖等形式的門。他在 Interalia 文章補了一筆更早的前例：弧線圖（arc diagram）在千年前就出現，中世紀歐洲拿來畫音樂理論。樹圖（treemap）由 Shneiderman 在 1991 年以遞迴分割演算法做出現代版本，但矩形面積圖幾十年前就有人用。換句話說，他的方法是把「新發明」放回長時段，找出被遺忘的舊形式。

這種歷史寫法有清楚的範圍。書評指出《The Book of Trees》並不是完整的學術調查，例子是經過挑選的；Kosara 也認為 Lima 無意求全。Lima 在 [MAS Context 訪談](https://mascontext.com/issues/visibility/visual-complexity)談 VisualComplexity.com 的收錄標準時直說，要嘛在視覺呈現技法上有推進，要嘛題材概念特殊。「歸根究柢，這一直是個人且主觀的決定」。

## 書評為什麼說「圖錄不是方法書」

三篇《Visual Complexity》書評都給了相同的兩面評價。Eye Magazine 稱它是「目前所知第一本」替網路視覺化建立類型、原則與概念的書。「The Syntax of a New Language」一章列出十五種基本網路圖示，對實務設計師最有用。同一篇也批評 Lima 有「不加批判的樂觀」，為了美麗卻枝節的例子佔了太多篇幅。Kosara 在《Science》書評的〈我的書評與補充〉裡說，書很美、範圍很廣，最大缺點是「沒有兌現整理與理解網路視覺化技法的承諾」。他覺得讀起來像還沒寫完就出版，只在展示例子，分了多少類、怎麼分類也沒說清楚。他仍稱它是「有大量例子的絕佳資源，也是踏入網路圖設計空間的好第一步」。Stephen Few 講得更重：書中雖提出設計原則，卻從不拿這些原則檢視書裡的圖。分類只按形式，沒說各形式的強項、弱點與適用時機。他總結：書裡從未暗示「什麼時候該選這種形式勝過另一種」，整體像「一場和現實套用脫節的知性漫遊」。

《The Book of Trees》沒有再走同樣的分類爭論，Kosara 反而覺得它比較完整。他描述全書按十一種排法分章。前半是具象樹、垂直、水平、多方向、放射與雙曲樹。後半是矩形樹圖、Voronoi 樹圖（以多邊形分割面積）、圓形樹圖、旭日圖（同心環分層）與冰柱圖（層層長條）。每章附一張一到三層的小樹示意圖，說明該排法怎麼長出來，他說這種示意「出奇有效」。批評集中在書的用途：不談實際技術、不比較各排法、超過一半頁面是今天無法用來呈現資料的歷史樹圖，而且完全沒談互動。Darwin 的生命樹算不算資料視覺化，界線也沒畫清。他的結論是：這是一本「很適合當靈感與歷史資源的圖錄書」，很適合當作靈感與歷史資源。他希望有人拿 Lima 蒐集的兩本書例子，發展出比「一長串例子」更深的設計空間理解。Kristin Briney 在 [Data Ab Initio](https://dataabinitio.com/?p=1056) 的書評講得更直白：後半章節沒有敘事，只有大量全彩例子、出處與短說明。這些書「不會教你怎麼做視覺化，也不會給你『最好』的示範」，但能讓人思考樹與圓這兩種視覺家族的歷史與用途。不是視覺化或藝術史愛好者，可以先去圖書館借。

兩本書提供的材料是作者主張與歷史圖錄，沒有實驗數據，也沒有「哪種排法效果較好」的比較。Lima 的〈資訊視覺化宣言〉十條方向也是規範性主張，不是驗證過的效果。書評的批評沒有推翻任何數據，只指出圖錄能做到與做不到的事：它們擅長開眼界、補歷史，不能代替選形式的判斷。

## 今天還值不值得讀

想看歷史上的排法，《The Book of Trees》仍是方便的一本，繁中版《[樹之書](https://www.locuspublishing.com/book/detail/329)》收近兩百張圖像、談八百多年的樹狀圖，讀者不必翻英文原版。若你找的是「這份資料該畫成哪種樹圖、為什麼」，兩本書都不會直接回答。Kosara 與 Few 的書評正好補上這個缺口，先讀書評再翻圖，比較不會把圖錄當手冊。Lima 之後在 2017 年出了《The Book of Circles》續談圓形圖。2023 年他轉向設計倫理，在《The New Designer》檢討九條他認為妨礙設計師的迷思（[Fast Company 訪談](https://jarrettfuller.com/projects/manuel-lima)）。兩本圖錄仍適合當成他早期研究視覺化歷史的代表作。

如果你的問題是概念圖怎麼畫，例如流程、組成或箭頭該不該用，先讀站內兩篇。講框、線、箭頭的是〈[框、線、箭頭不是裝飾：箭頭讀成運作、框讀成同一組，線上要寫字，什麼時候拆成兩張](/posts/design/2026-12-10-infographic-boxes-lines-arrows)〉。講圖為什麼省力的是〈[圖什麼時候比文字省力：Larkin & Simon 1987〈Why a Diagram is (Sometimes) Worth Ten Thousand Words〉、後來的實驗與反證](/posts/design/2026-12-10-infographic-larkin-simon-diagrams)〉。這兩本書處理的是階層與網路的排法，重點不在箭頭的語意。

## 畫階層或網路前，先看歷史上的排法

1. **先分清關係。** 問你自己要讀者回答「誰屬於誰、誰在上位」還是「誰連到誰」。前者是樹的範圍，後者是網路的範圍；Lima 的從樹到網路敘事正是在講兩種關係不同。
2. **從歷史清單挑出三個版本。** 若是階層，把具象樹、垂直樹、水平樹、放射樹、矩形樹圖當成五個候選，挑三個不同方向的各畫一版。若是網路，至少拿節點連結圖、弧線圖（arc diagram）與集中環形（centralized ring）各畫一版。用同一份資料，每版只給五分鐘，先求畫得出，不急著美化。
3. **找沒看過資料的人試讀。** 給他一個和資料結構相符的具體任務：階層圖問「哪個產品屬於哪個上層？」，網路圖問「這兩個點之間有沒有連線？」記下他花多久、答對沒有。最慢或答錯的那版先排除；這一步補上的，正是兩本書沒有提供的「哪種排法在這裡有效」。

今晚就能做：挑一份你真的要畫的分類，例如公司產品線、資料夾結構或文章標籤，列出十到二十個節點與三層關係。翻《樹之書》的目錄或 Kosara 書評裡列的十一類，挑「水平樹」「放射樹」「矩形樹圖」三種，各在紙上畫五分鐘。把三張並排給一位同事，只問上面兩個問題，記下秒數與答案；保留他答得最快又正確的那張，再進工具裡畫正式版。

## 參考資料

- Lima, M. (2011). *[Visual Complexity: Mapping Patterns of Information](https://www.eyemagazine.com/review/article/networks-map-a-complex-world)*. Princeton Architectural Press.
- Lima, M. (2014). *[The Book of Trees: Visualizing Branches of Knowledge](https://www.locuspublishing.com/book/detail/329)*. Princeton Architectural Press；繁中版《[樹之書：知識發展的樹狀視覺史](https://www.locuspublishing.com/book/detail/329)》，林潔盈譯，大塊文化，2020。
- Lima, M. (2009). [Information Visualization Manifesto](https://designmanifestos.org/manuel-lima-information-visualization-manifesto/). Design Manifestos.
- Lima, M. (2014, June). [Visualization Metaphors: Old & New](https://www.interaliamag.org/articles/visualization-metaphors-old-new/). *Interalia Magazine*.
- Gil, I., & Clark, A. (2012, September 10). [Visual Complexity](https://mascontext.com/issues/visibility/visual-complexity). *MAS Context*, Issue 15.
- [900 Years of Tree Diagrams, the Most Important Data Viz Tool in History](https://www.wired.com/2014/04/tree-diagrams-the-most-important-data-viz-tool-in-history). *Wired*, 2014-04-08.
- [Networks map a complex world](https://www.eyemagazine.com/review/article/networks-map-a-complex-world). *Eye Magazine*.
- Few, S. (2011, November 16). [Visual Complexity: a review of Manuel Lima’s new book](https://perceptualedge.com/blog?p=1131). *Visual Business Intelligence*.
- Kosara, R. (2012, January 5). [My review of Visualize This and Visual Complexity for Science magazine](https://eagereyes.org/criticism/review-visualize-visual-complexity-science-magazine). *eagereyes*.
- Kosara, R. (2014, April 14). [Review: Manuel Lima, The Book of Trees](https://eagereyes.org/blog/2014/review-manuel-lima-the-book-of-trees). *eagereyes*.
- Briney, K. (2022, March 8). [Book Review: The Book of Trees & The Book of Circles](https://dataabinitio.com/?p=1056). *Data Ab Initio*.
- [Manuel Lima thinks it’s time to redesign design](https://jarrettfuller.com/projects/manuel-lima). *Fast Company*／Jarrett Fuller, 2023-06-20.
- [樹之書｜大塊 Online](https://www.locuspublishing.com/book/detail/329)（繁體中文版書頁）。
- [框、線、箭頭不是裝飾：箭頭讀成運作、框讀成同一組，線上要寫字，什麼時候拆成兩張](/posts/design/2026-12-10-infographic-boxes-lines-arrows)
- [圖什麼時候比文字省力：Larkin & Simon 1987〈Why a Diagram is (Sometimes) Worth Ten Thousand Words〉、後來的實驗與反證](/posts/design/2026-12-10-infographic-larkin-simon-diagrams)
