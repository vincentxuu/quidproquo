---
title: "資訊只有五種排法嗎：Wurman《資訊焦慮》的 LATCH、五頂帽架與懶人包的主軸"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, design, history]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 74
tldr: "Wurman《資訊焦慮》（1989）把資訊焦慮定義為「我們懂的」與「我們以為該懂的」之間的落差，不是單純的資訊過量。書把組織資訊的方法收成五種：位置、字母、時間、類別、連續量；後來把連續量改稱階層，湊成縮寫 LATCH。這五種是作者的分類法，沒有對照實驗證明只有五種；排一串畫面前，先從五種挑一種當主軸，不同排法會讓讀者讀到不同的結論。"
description: "未讀全書的二手材料導讀：根據 Richard Saul Wurman 1989 年《資訊焦慮》的公開書摘、作者訪談與書評，介紹他的落差式焦慮定義、1989 年的五頂帽架與後來的 LATCH、《Understanding USA》專案，再對照資訊架構後來的轉向、Peter Morville 對「只有五種」的反駁、Dan Klyn 的批評與 NN/g 的卡牌分類法，最後用六格懶人包示範怎麼先選主軸。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-wurman-information-anxiety-en)

六格懶人包要做「租屋補助怎麼申請」。格子裡的內容都定了：誰能申請、要帶什麼、補助多少、去哪辦。接下來要決定的是順序。先排申請步驟，讀者看到一個流程。先按身分分成學生、上班族、家庭，讀者先找自己屬於哪一類。先排補助金額，讀者先比較自己拿得到多少。同一批內容，前面放哪一格，讀者記得的重點也跟著換。

這種「順序也在產生意思」的想法，Richard Saul Wurman 在 1989 年的《Information Anxiety》推到極點。他建築師出身，在賓州大學受 Louis Kahn 影響很深。他做過 LA Access 等城市指南和電話簿。1976 年他在美國建築師協會（AIA）年會上提出「資訊架構」（information architecture）一詞，後來也自稱資訊架構師（information architect）。1984 年創辦 TED，主持了近二十年（[個人網站簡介](https://www.wurman.com/)）。

《Information Anxiety》由 Doubleday 在 1989 年出版，後來另有第二版《Information Anxiety 2》。繁中譯本《[資訊焦慮](https://share.readmoo.com/book/465388)》由張美惠翻譯、時報文化 1994 年出版，目前市面上不好找。我沒有讀完這本書，公開網路也沒有可合法全文閱讀的版本。這篇根據幾類材料寫成。Wurman 本人的公開文字與訪談包括《洛杉磯時報》的[書摘](https://www.latimes.com/archives/la-xpm-1989-01-22-tm-1044-story.html)與[書評](https://www.latimes.com/archives/la-xpm-1989-02-12-bk-3094-story.html)、[Scenario Journal 節錄](https://www.wurman.com/publishedarticles/2017/5/5/information-anxiety-towards-understanding)，以及 [InfoDesign](https://www.informationdesign.org/special/wurman_interview.htm)、[Archinect](https://archinect.com/features/article/150353475/what-is-truly-good-about-ai-nobody-has-probably-thought-of-yet-a-conversation-with-richard-saul-wurman)、[ArchDaily](https://www.wurman.com/publishedarticles/2019/10/30/arch-daily-interview-of-richard-saul-wurman-by-niall-patrick-walsh) 的訪談。書評有 [Kirkus](https://www.kirkusreviews.com/book-reviews/a/richard-saul-wurman-2/information-anxiety/) 與 [UXmatters](https://www.uxmatters.com/mt/archives/2019/03/book-review-information-anxiety.php)。另外用了資訊架構史料（Resmini & Rosati；Dan Klyn）、[Peter Morville 的讀書記](https://intertwingled.org/information-anxiety-ia)和 [NN/g 的卡牌分類教學](https://www.nngroup.com/articles/card-sorting-definition/)。所以只談書的核心主張和它引起的討論，不談章節細節。挑這兩部分，是因為它們直接影響圖表與懶人包怎麼排。讀完你可以在擺出第一格之前先選定一種主軸，也知道這五種是作者的分類法，需要找人測試。

## 焦慮來自懂與該懂之間的落差

《洛杉磯時報》1989 年 1 月刊出的書摘，開頭就放上書的定義：

> Information anxiety is produced by the ever-widening gap between what we understand and what we think we should understand. Information anxiety is the black hole between data and knowledge. It happens when information doesn't tell us what we want or need to know.
>
> （資訊焦慮來自「我們懂的」和「我們以為該懂的」之間愈來愈大的落差。它是資料與知識之間的黑洞；當資訊沒有告訴我們想知道的或該知道的事，焦慮就出現了。）

同樣的句子出現在書封（[Morville 2025 年的讀書記](https://intertwingled.org/information-anxiety-ia)轉錄），Wurman 在 2023 年的[訪談](https://archinect.com/features/article/150353475/what-is-truly-good-about-ai-nobody-has-probably-thought-of-yet-a-conversation-with-richard-saul-wurman)也再說一次。那時記者問他，生成式 AI 會不會讓人淹沒在資訊裡。他先糾正這個問法：他定義的資訊焦慮是所知與以為該知之間的落差，外界常把它讀成資訊過載。他的例子很直白：讀一則新聞，看不懂事件發生在哪裡，重讀一次還是覺得丟臉，中間那道落差就是焦慮來源。他補了一句，讀不懂頭版報導時，該檢討的是寫的人。

他 2012 年在 [Scenario Journal](https://www.wurman.com/publishedarticles/2017/5/5/information-anxiety-towards-understanding) 節錄的書裡，把資料和資訊分得很開：資料要經過形式與應用才可能變成資訊，沒讓人理解的東西不算資訊。他的說法是，那個所謂資訊時代其實是「非資訊」的爆炸，是資料的爆炸。做圖表的人認得這個場景：手上有十個欄位的資料，全部畫上去看起來很充實，讀者卻說不出這張圖要他做什麼。Wurman 的標準很簡單，資訊必須導向理解；形式是為了讓人懂，不只是把東西放上去。

## 五頂帽架與 LATCH：位置、字母、時間、類別、連續量

書裡把這套方法叫「五頂帽架」（five hat racks）：帽子是資訊，帽架是放資訊的方式。資訊架構師 [Peter Morville](https://intertwingled.org/information-anxiety-ia) 讀 1989 年版時，記下書中第 59 頁的句子：組織資訊的方式是有限的，只有類別、時間、位置、字母、連續量五種。下一頁接著說，每一種排法會讓人得到不同的理解。這幾句是我們從外部轉錄看到的書中文字，不是讀完整章。

1990 年代中，Wurman 在《Information Architects》把五種排法改成一組比較好記的縮寫。位置（Location）、字母（Alphabet）、時間（Time）、類別（Category）、階層（Hierarchy），字首合起來是 LATCH（[InfoVis Wiki](https://infovis-wiki.net/wiki/Five_Hat_Racks)、[UXmatters 書評](https://www.uxmatters.com/mt/archives/2019/03/book-review-information-anxiety.php)）。他 2023 年受訪時仍直接說，自己的 LATCH 理論主張「只有五種組織資訊的方法」：[Archinect 訪談](https://archinect.com/features/article/150353475/what-is-truly-good-about-ai-nobody-has-probably-thought-of-yet-a-conversation-with-richard-saul-wurman)。所以這句話確實是他的公開主張，不是後人替他歸納。

要注意 H 的意思。LATCH 裡的 hierarchy 指的是依同一個連續量排大小，例如價格由低到高、分數由高到低、排名先後。它不是組織圖那種巢狀階層，不是「大類底下再分小類」。John Maeda 在[部落格](https://maeda.pm/2018/12/01/richard-saul-wurmans-wisdom/)轉錄的一段 Wurman 文字，用汽車業當例子。想了解汽車業，可以按產地（位置）、年份（時間）、車型（類別）或《消費者報導》的評比（階層）排。每一種排法都會引出不同的理解，選哪一種要看你想說的故事。原版用「連續量」其實更精準。改叫 hierarchy 是為了湊出好記的縮寫，但讀者容易誤會成巢狀階層。

| 排法 | 回答的問題 | 常見例子 | 套回懶人包或長圖 |
|---|---|---|---|
| 位置 Location | 在哪裡？ | 地圖、城市指南、身體部位 | 按縣市、校區、樓層分格；讀者在找「我這裡的狀況」 |
| 字母 Alphabet | 叫什麼名字？ | 字典、電話簿、索引 | 查詢清單、名錄、文件編號；中文圖文很少拿它當主軸 |
| 時間 Time | 先後發生什麼？ | 年表、課表、行事曆 | 申請流程、事件經過、制度變化 |
| 類別 Category | 屬於哪一類？ | 商店分類、商品型錄、黃頁 | 按身分、方案、問題類型分格；讀者在找「我這種」 |
| 連續量 Continuum（後改稱 Hierarchy） | 多少、排第幾？ | 排行榜、搜尋結果、價格表 | 補助金額、分數、滿意度排序；讀者在找「哪個比較多」 |

Wurman 對「讓人看懂」的實踐不只在書裡，也做成公開專案。1999 年他與 17 位設計師做出《Understanding USA》，一本 324 頁的圖表集。它從當美國總統要經過哪些步驟、土地怎麼使用，到戰爭傷亡的機率，都拆成一張張圖（[TIME 書評](https://time.com/archive/6740571/books-understanding-usa-richard-saul-wurman/)）。這本書不是 LATCH 的實驗，它示範的是 Wurman 怎麼把一個大問題拆成一張張小圖，每張圖回答一個具體問題。

## 書怎麼寫：把目錄當大綱，用例子推著走

《資訊焦慮》本身就是一本在示範自己主張的書。[UXmatters 書評](https://www.uxmatters.com/mt/archives/2019/03/book-review-information-anxiety.php)說它的目錄長達二十多頁，把整本書的內容先列出來。[Kirkus](https://www.kirkusreviews.com/book-reviews/a/richard-saul-wurman-2/information-anxiety/) 的描述更直接：這個大綱讓讀者不必整本讀完，書裡也說可以從任何一章往前或往後讀。頁邊塞了引文、短評與小故事，章節短，句子常像格言。Morville 說這種目錄像在讓讀者自己畫一條閱讀路徑，這正是 Wurman 對資訊架構的想法：同一批內容提供不同的入口，讀者按自己的問題走。

例子也從生活來。書摘列了幾種「假資訊」的毛病。熟悉帶來的盲目，你問他幾點，他開始教你怎麼做時鐘；「嗯哼症」，聽不懂卻一直點頭，只怕看起來笨。還有「多餘的精確」，飛機高度講到英尺個位數並不讓人更懂；以及「使用者親切」的假保證。他的處方同樣具體。先承認自己有很多東西不懂，把不懂的地方當成好奇的起點。再幫閱讀材料設一套分類，排出行程；讀不完的雜誌刊物堆到某個高度就翻一遍，撕下真正有興趣的幾篇，其他放下。這些做法都指向同一件事：減少焦慮靠的是替資訊找出結構，不是把資料吞完。

評價兩極。Kirkus 罵得很重，說它「格式勝過內容」：旁註干擾閱讀，訪談零散，多數是華麗的排版在撐場面。[洛杉磯時報](https://www.latimes.com/archives/la-xpm-1989-02-12-bk-3094-story.html)在 1989 年的書評認為，他教資訊提供者怎麼整理內容的那一半很實在。至於教讀者安於無知、把世界縮小到自己觀點的那一半，讀來狹隘而危險。三十年後 UXmatters 改口說它是資訊架構的開山之作，同時仍覺得太多框架有點硬拗，旁註反而可能增加焦慮。這些反應本身也說明一件事：這是一本作者主張型的書，靠例子、格言與版面設計推進，沒有實驗數據。

## 後來的資訊架構怎麼轉向

Wurman 在 1976 年 AIA 年會提出資訊架構。後來談到這段往事，他對 Dan Klyn 說自己當時沒有要創立一門學問，只是在替自己找模式。發現這個詞引起這麼大回響時，他還有點意外（[Resmini & Rosati](https://journalofia.org/volume3/issue2/03-resmini/)）。網站興起後，Rosenfeld 與 Morville 在 1998 年出版《Information Architecture for the World Wide Web》。他們把資訊架構定義成網站的分類、標籤、導覽與搜尋結構。他們讀到 Wurman 的書時，[Resmini 與 Rosati](https://journalofia.org/volume3/issue2/03-resmini/) 轉述 Morville 的反應：「這不是資訊架構，這是資訊設計。」差別在於：Wurman 設計的是頁面本身，他們設計的是頁面之間的連結與結構。Wurman 直到 2010 年才在資訊架構峰會上以主講人身分，重新回到這個圈子的談話裡。

有人正面反駁「只有五種」。Morville 2025 年寫讀書記時，[說自己擁抱 LATCH 的反面](https://intertwingled.org/information-anxiety-ia)。他認為組織資訊的方式有無限多種，LATCH 像腳踏車的輔助輪，幫你起步，之後卻會礙事。他的理由是，Wurman 假設資訊裡有一種天然秩序等著被發現，像米開朗基羅從石頭裡放出大衛。至於人分類的方式，他認為受到需求與演化影響，類別會因目的而變。Klyn 在 2017 年的〈[An Opposite Truth](https://medium.com/@danklyn/an-opposite-truth-eccfd816eab8)〉也指出，LATCH 給的是最先試的五種排法。真正要判斷哪一種好，得靠使用者測試；但他認為 Wurman 判斷「好」的標準其實很主觀。若拿來做使用者中心設計，等於假設所有使用者都是 Wurman 本人。

實務上接手的是一套可測試的方法。[NN/g 2024 年的卡牌分類指南](https://www.nngroup.com/articles/card-sorting-definition/)讓受試者把一張張主題卡按自己覺得有道理的方式分堆、命名，再從結果看大家怎麼分類。他們建議質性研究至少找 15 位受試者，也明講這個方法只看得到一層分類，看不到實際的導覽路徑。對做懶人包的人來說，這比「選五種中的一種」多了一步：五種排法可以先拿來草擬，最後還是要問讀者看得懂哪一種。

## 這本書今天還值不值得讀

不必為了學做圖去讀完它。書已絕版，裡面的錄影機、打字機、報紙版面都是 1989 年前後的生活。Kirkus 與後來書評都提到旁註與跳讀的格式。想找可以照做的步驟，LATCH 一頁就講完了。值得讀的是它留下的兩個問題。一、你的資訊有沒有讓人更懂，還是只讓你看起來有很多資料？二、你有沒有意識到自己正在替讀者選擇看見的順序？

《資訊焦慮》今天還有用，主要在 LATCH 這份清單。它把「按什麼排」從靈感變成五選一的問句，在排一串畫面前先逼你選主軸。它的弱點也清楚：這是 Wurman 一個人的分類，沒有實驗證明只有五種，後來的資訊架構創始者也不全都同意。把它當草案工具，不要當定律。

## 排六格之前，先選一種主軸

回到懶人包。先寫下讀者看完要做什麼判斷，做法見〈[先寫讀者要做的判斷，再選形式：讀值、比大小、看趨勢、找異常各用什麼圖或表](/posts/design/2026-12-10-infographic-task-before-form)〉。再對照五種排法，挑出最能推出那句話的主軸。讀者要照步驟辦事，用時間。要找到自己屬於哪一類，用類別。要比金額、分數或排名，用連續量。要按地方找，用位置。要在名單裡查一個名字，才用字母。主軸只能選一個，同一個主軸底下可以再分小順序，例如先按類別分格，每格內再按金額排。若你寫不出主軸，通常表示讀者要做的判斷還沒定清楚。

多格畫面的其他順序證據，見〈[懶人包與多格畫面怎麼排：說故事的證據、起承轉合、每格只變一件事與跨格一致](/posts/design/2026-12-10-infographic-explainer-panels)〉。Wurman 自己把組織方式看成產生新資訊的手段：你怎麼排，讀者就得出不同的結論（[ArchDaily 2019 訪談](https://www.wurman.com/publishedarticles/2019/10/30/arch-daily-interview-of-richard-saul-wurman-by-niall-patrick-walsh)）。選排法就是選主軸，值得在動手前定下來。

今晚就能做的事：打開你下一張懶人包或長圖，把六個小標各寫在一張便條紙上。把它們洗牌，分別排出三種版本：按時間、按類別、按連續量。每排完一種，遮住內文，只看小標順序唸一次，問自己：讀者唸完會不會說出我要他做的那個決定？留下最像的那一版。旁邊有同事，就請他照自己的直覺再排一次；他先按哪一種分，往往比你以為的更接近讀者會怎麼讀。要正式一點，就照 NN/g 的做法，多找幾個人把卡片分類，記下他們的分組名稱。

## 參考資料

- Wurman, R. S. (1989). *Information Anxiety*. Doubleday.
  - [《洛杉磯時報》1989-01-22 刊出的書摘：INFORMATION OVERLOAD: What to Do When Anxiety Cripples You](https://www.latimes.com/archives/la-xpm-1989-01-22-tm-1044-story.html)（作者提供，出版社新書預告）
  - [《洛杉磯時報》1989-02-12 書評，Alex Raksin](https://www.latimes.com/archives/la-xpm-1989-02-12-bk-3094-story.html)
  - [Kirkus 書評：INFORMATION ANXIETY](https://www.kirkusreviews.com/book-reviews/a/richard-saul-wurman-2/information-anxiety/)
  - [UXmatters 書評，D. Ben Woods（2019-03-18）](https://www.uxmatters.com/mt/archives/2019/03/book-review-information-anxiety.php)
- Wurman, R. S. (2012). [Information Anxiety: Towards Understanding](https://www.wurman.com/publishedarticles/2017/5/5/information-anxiety-towards-understanding). *Scenario 05: Extraction*（節錄自《Information Anxiety》與《Information Anxiety 2》，作者網站轉載）
- 張美惠譯（1994）。《資訊焦慮》（Richard Saul Wurman 著）。時報文化：[Readmoo 分享書書目頁](https://share.readmoo.com/book/465388)
- Wurman, R. S. [個人網站簡介與作品年表](https://www.wurman.com/)
- Knemeyer, D. (2004). [Richard Saul Wurman: The InfoDesign interview](https://www.informationdesign.org/special/wurman_interview.htm). *InfoDesign*.
- Walsh, N. P. (2019). [An Interview with TED Founder and Architect Richard Saul Wurman](https://www.wurman.com/publishedarticles/2019/10/30/arch-daily-interview-of-richard-saul-wurman-by-niall-patrick-walsh). *ArchDaily*（作者網站轉載）
- Walsh, N. P. (2023). [‘What Is Truly Good About AI, Nobody Has Probably Thought of Yet’: A Conversation with Richard Saul Wurman](https://archinect.com/features/article/150353475/what-is-truly-good-about-ai-nobody-has-probably-thought-of-yet-a-conversation-with-richard-saul-wurman). *Archinect*.
- Levy, D. S. (2000). [Books: Understanding USA: Richard Saul Wurman](https://time.com/archive/6740571/books-understanding-usa-richard-saul-wurman/). *TIME*.
- Morville, P. (2025). [Information Anxiety (IA)](https://intertwingled.org/information-anxiety-ia). *Intertwingled*.
- Resmini, A., & Rosati, L. (2011). [A Brief History of Information Architecture](https://journalofia.org/volume3/issue2/03-resmini/). *Journal of Information Architecture*, 3(2), 33–46.
- Klyn, D. (2017). [An Opposite Truth](https://medium.com/@danklyn/an-opposite-truth-eccfd816eab8). *Medium*.
- Klyn, D. (2019). [Explaining Information Architecture](https://understandinggroup.com/ia-theory/explaining-information-architecture). The Understanding Group.
- Maeda, J. (2018). [Richard Saul Wurman’s Wisdom](https://maeda.pm/2018/12/01/richard-saul-wurmans-wisdom/).
- Tankala, S., & Sherwin, K. (2024). [Card Sorting: Uncover Users’ Mental Models for Better Information Architecture](https://www.nngroup.com/articles/card-sorting-definition/). Nielsen Norman Group.
- [Five Hat Racks](https://infovis-wiki.net/wiki/Five_Hat_Racks). *InfoVis:Wiki*.
- [Organize Information with "LATCH"](https://www.nngroup.com/videos/latch-framework/). Nielsen Norman Group.
