---
title: "只給規則、不給理由會怎樣：Wong《The Wall Street Journal Guide to Information Graphics》與 Stephen Few 的批評"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, learning-science, agent-skills]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 34
tldr: "Wong《The Wall Street Journal Guide to Information Graphics》是一本 2010 年出版、以做與不做為主的編輯部圖表手冊。Stephen Few 的書評批它很少解釋為什麼，讀者只能學成沒有例外的規則；後來的學習研究與 AI skill 寫作指南都指向同一件事：把規則交出去時，要一併寫明原因、例外與證據強度。"
description: "二手材料導讀 Dona M. Wong 2010 年的《The Wall Street Journal Guide to Information Graphics》：作者訪談與文章、Stephen Few 等書評對其規則清單的評價、Wong 與 Few 的具體歧見，以及怎麼替自己的做與不做補上為什麼、例外和證據強度。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-wong-wsj-guide-en)

2010 年，W. W. Norton 出版《[The Wall Street Journal Guide to Information Graphics](https://wwnorton.com/books/The-Wall-Street-Journal-Guide-to-Information-Graphics/)》，副標是「The Dos and Don'ts of Presenting Data, Facts, and Figures」。作者 [Dona M. Wong](https://donawong.wordpress.com/) 做過《紐約時報》的商業圖表編輯，2001 年起擔任《華爾街日報》圖表總監；她更早曾在耶魯大學跟 [Edward Tufte](https://www.edwardtufte.com/) 學習。Wong 說，這本書集結她近二十年的視覺新聞經驗，裡面的規則和技巧「經過《華爾街日報》數百萬讀者的實測」。

這篇沒有讀全書，這本書也沒有公開授權的線上正文。可以查到的公開材料有三類。第一是 Wong 本人的訪談與文章：[Print 雜誌 Q&A](https://www.printmag.com/daily-heller/info-graphics-graphically-defined/)、[Content Science Review Q&A](https://review.content-science.com/data-visualization-qa-with-dona-wong-author-of-the-wall-street-journal-guide-to-information-graphics/)、她在 [CIO Review 的文章](https://bigdata.cioreview.com/cxoinsight/telling-compelling-stories-with-data-nid-11800-cid-15.html)，以及個人網站。第二是書評：[Stephen Few](http://www.perceptualedge.com/blog?p=707)、[FlowingData](https://flowingdata.com/2010/02/18/review-the-wall-street-journal-guide-to-information-graphics)、[UXPA Magazine](https://uxpamagazine.org/information_graphics)、[Communication Arts](https://www.commarts.com/book-reviews/the-wall-street-journal-guide-to-information-graphics)、[Elsa Birch](https://www.elsabirch.com/dataviz/bookreview.html) 與 [Dallas Marks](https://dallasmarks.com/the-wall-street-journal-guide-to-information-graphics/)。第三是出版社書目。公開材料沒有完整目錄與內頁，所以這篇只談書的核心主張、規則清單大致長什麼樣、以及它引起的討論，不談章節細節。

讀完你能做一件事：把自己手上的圖表檢查清單，或要交給 AI 的設計規則，逐條補上「為什麼」、「什麼時候例外」和「證據有多強」。如果你在台灣的公司做簡報圖表，或帶學生做專題，這本書適合當起點，卻不該當成放諸四海的規定。Few 的批評不妨當成閱讀指南：他示範怎麼問一條規則「為什麼」，以及什麼時候例外。

## Wong 自己怎麼說：圖表是一套要學的文法

Wong 在 [Print 雜誌的 Q&A](https://www.printmag.com/daily-heller/info-graphics-graphically-defined/)裡說，她認為還沒有人替資訊圖表定義出基本文法。大家學寫作是從 ABC、拼字到句子；學做圖卻是安裝軟體就開始畫，完全沒有訓練。她打了個比方：

> A pie chart with 15 slices or a bar chart without a zero baseline is like a misspelled word in the headline.

在她看來，15 片的圓餅圖和沒有零基準線的長條圖，就像標題裡拼錯的字。

她在同一篇訪談說，一張資訊圖表最重要的是「視覺衝擊與資料豐富度之間的平衡」。單靠視覺特效，圖會變得好看卻沒有內容；把資料未經篩選全倒進去，又會淹沒讀者。她說資訊圖表只有一個共同目標，就是把想說的訊息傳達出去，同時提醒並非所有文字或資料都該被視覺取代。她後來在 [CIO Review 的文章](https://bigdata.cioreview.com/cxoinsight/telling-compelling-stories-with-data-nid-11800-cid-15.html)裡引用自己書中的一段話。好圖有三個要素：豐富的內容（rich content）、吸引人的視覺化（inviting visualization）和細緻的執行（sophisticated execution）。她也在文中強調，資訊圖表並非自我表達，它永遠有特定的讀者。

至於為什麼寫成一本規則手冊，[Communication Arts 的書評](https://www.commarts.com/book-reviews/the-wall-street-journal-guide-to-information-graphics)引了她的說法。她希望給讀者信心，把圖表語言表達得更清楚；書裡的規則和技巧都經過《華爾街日報》讀者實測。這本書的目標是整理新聞編輯部每天做圖用的判斷，讓它們變成一份可以照著查的手冊，重點不在提出新理論。

## 規則清單長什麼樣：頁頁都是上箭頭與下箭頭

[FlowingData 的書評](https://flowingdata.com/2010/02/18/review-the-wall-street-journal-guide-to-information-graphics)形容，這本書沒有深入理論，也沒有繞去講資訊圖表的歷史。它是一頁接一頁的做與不做，直接告訴你做什麼、不要做什麼（“page after page of dos and don'ts”）。書大約有 150 頁是內容，圖片和文字各占一半左右。例子像報紙上的圖，以時間序列、長條圖為主，也有一點地圖、組織圖和時間軸，涵蓋座標軸、比例、數學計算與常見錯誤。[Elsa Birch 的書評](https://www.elsabirch.com/dataviz/bookreview.html)說它「incredibly concise and formatted as dos and don'ts」，薄薄一本。她指出書還包含表格、基本公式與常見陷阱；代價是省略了參考文獻、歷史與背後的認知科學。

[UXPA Magazine 的書評](https://uxpamagazine.org/information_graphics)把整本書形容成一場簡短、圖文並茂的「圖表設計工作坊」。每個例子旁邊有向上或向下的箭頭，像豎起大拇指或倒大拇指。[Communication Arts](https://www.commarts.com/book-reviews/the-wall-street-journal-guide-to-information-graphics)則說第 1 章提供字型與配色的準則，以及從研究、編輯、繪圖到檢查的製圖流程。UXPA 的書評舉了幾個書中規則。圓餅圖最大的那塊放在 12 點鐘方向右側，較能強調它的分量。軸上的數字不要用粗體。也不要為了塞進圖下方或兩側而把文字轉成斜的。

Wong 說這些規則來自編輯部實務，那麼第一線的評審怎麼看？[Stephen Few 的書評](http://www.perceptualedge.com/blog?p=707)直接轉引了幾條書中規則，再在旁邊寫下他的意見。他是資訊視覺化著作《Show Me the Numbers》的作者與教師，這篇書評發表在 2010 年 2 月。以下是他轉引的規則與他的回應：

| 書中規則（Few 轉引，頁碼為 Few 標註） | Few 的意見 |
|---|---|
| 「Do not plot more than four lines on a simple [line] chart.」（第 54 頁） | 這是「有許多例外的經驗法則」。線距近不近、變化幅度大不大，都會影響；如果折線圖不是用來比個別線條，而是看整體形態與例外，遠超過四條線也可以。 |
| 「Don't use different colors or colors on the opposite side of the color wheel in a multiple-bar chart.」（第 40 頁） | 「要看情況」。不同色相最適合區分不同項目，這正是多線折線圖或多組長條圖常需要的。 |
| 「Choose the y-axis scale so that the height of the fever line occupies roughly two-thirds of the chart area.」（第 51 頁） | 「沒有效的規則」。他認為 Wong 想讓線的斜度接近某個角度，但這樣不保證結果；應讓 y 軸從最低值略低處到最高值略高處，再調長寬比。 |
| 「A segmented bar chart in general is more effective than a pie chart at showing proportions of a whole.」（第 79 頁） | 「不是真的」。他認為單一的部分與整體關係，分段長條不會比圓餅有效；而兩者都不如一般長條圖。 |
| 長條依深淺區分系列時，「The shading of the bars should move from the lightest to the darkest for easy comparison.」（第 67 頁） | 「蛤？為什麼不能從最深排到最淺？」 |
| 橫向長條畫時間時，最新資料放最下面、往上回溯（第 71 頁） | 「不要這樣做」。他建議橫向長條不要用來畫時間序列，因為人更自然地把時間想成由左到右。 |

Few 另外指出，Wong 在書中四個不同段落建議讓多張折線圖使用不同的 y 軸尺度，好讓趨勢看起來可以比較。他認為這會誤導，建議用同一個百分比尺度，或用成一組小圖把故事講清楚。這些評論都是 Few 的判斷，並非實驗結果。

## Few 的批評：規則很多，理由很少

Few 的書評標題是〈What can the Wall Street Journal teach us about information graphics?〉，開頭先說這本書「有它的優點，但也有它的問題」。他認為封面宣稱它是「the definitive guide to the graphic presentation of information」，以及適合所有領域學生與專業人士的參考書。照內容看，它更像「一份金融新聞的圖形樣式指南」。他甚至推測這本書原本是《華爾街日報》內部的圖表樣式指南，稍微改寫後出版；這是 Few 的推測，並非查證過的事實。

他的核心批評是關於寫法：

> She says “Do this and don’t do that,” but rarely helps her readers understand why.

接著他補上理由：

> When you tell people what they should and shouldn’t do without explaining why, they can at best learn only superficially.

只告訴人該做什麼、不該做什麼，卻不解釋為什麼，讀者最多只能學到表面。他說自己讀這本書時，常在頁邊寫「it all depends」甚至「not true」。在他看來，Wong 把一些至多是經驗法則的東西講得很絕對，而經驗法則必須容許許多例外。

Few 在批評之外也留了餘地。他在自己的書評留言區補充，他同意 Wong 大部分的建議，那些都符合最佳實務，只是他覺得 Wong 沒有把這些原則解釋清楚。他也認為 Wong 對金融圖表有幾條比較少見、對財經記者有用的指南，如果只寫成一本簡短專冊會更好。他明白指出「規則」本身並非無用。他的結論是照著一套規則做不能取代理解（“Following a set of rules is not a substitute for understanding”）。

其他書評看到的長處與限制，剛好補齊 Few 沒細講的部分：

- [FlowingData](https://flowingdata.com/2010/02/18/review-the-wall-street-journal-guide-to-information-graphics)認為這本書全是基本功。對剛開始做大量報告圖表的初學者很好用，不太適合資料探索。它也提醒，書中的條列規則「aren't set in stone」，就像小學學文法，熟了以後會知道哪些規則可以打破。
- [UXPA Magazine](https://uxpamagazine.org/information_graphics)整體推薦，說它是實用、簡短的圖表設計工作坊。它對談色盲的一節有意見：作者說美國國家衛生研究院（NIH）估計約十分之一的男性有某種色盲。書評者認為用「色覺缺陷（color-deficient）」比「色盲」準確。她學到的比例也接近十二分之一，不是十分之一。
- [Communication Arts](https://www.commarts.com/book-reviews/the-wall-street-journal-guide-to-information-graphics)認為光是書裡的做與不做就值回書價，並引 Wong 的話說這些規則經過《華爾街日報》讀者實測。
- [Dallas Marks 的部落格](https://dallasmarks.com/the-wall-street-journal-guide-to-information-graphics/)從圖書館借來讀，覺得它比較像桌面參考書、不像教科書。有些建議在當時的工具裡做不到，配色章也沒有給 RGB 色碼。他覺得 Few 的批評「有一點為自己說話」，也同意有些概念很難用幾句話講完。他的結論是專業視覺化工作者讀 Few 或 Tufte 更合適，一般商業使用者則可以把這本當隨手查的參考。
- [Elsa Birch](https://www.elsabirch.com/dataviz/bookreview.html)把它列為適合快速上手的「Jump-start」書。它簡潔、方便翻，適合當成入門的第一本手冊，別期待它提供理論、歷史或認知科學的依據。

## 後來的證據：解釋為什麼，學習才走得遠

Few 說「只給規則只能學到表面」時，靠的是他教書和寫書的經驗，沒有針對這本書做實驗。後來的學習科學提供了一條間接線索。2025 年一篇統合分析（把多篇研究合併統計，只讀到摘要）整理多項研究。它發現要求學習者在學習時「自己解釋」內容，整體成績的提升屬中等效果。效果量 g＝0.46，而 g 是兩組平均差距除以標準差。其中概念性與混合性知識的增益大於程序性知識。這批研究測的是學習者自己開口解釋，沒有直接比較「同一條規則有沒有附理由」。所以它不能當成 Few 對這本書的判決。它顯示的是，「要求人說出為什麼」會影響學習成效，並非只是教學風格的小事。

到了把規則交給 AI agent 的時候，同一個問題變得更實際。Anthropic 的官方 [skill 寫作指南](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)要作者依任務的「脆弱程度」決定寫法。若多種做法都可行、判斷依情境而定，就給高自由度的一般方向；只有在操作很脆弱、必須照固定順序做時，才給低自由度的精確指令。官方的 skill-creator 文件更直接提醒：如果發現自己寫了一堆全大寫的 ALWAYS 或 NEVER，「that's a yellow flag」，要把理由講出來。因為對 agent 來說，一條沒有理由的絕對規則，等於拿掉它在遇到未預期圖表時判斷例外的依據。模型只能照字面執行，或猜一個不可靠的解釋。這正是把規則交給 AI 時，「規則要附理由」的實際意義。理由並非裝飾，它讓規則能在新情境裡正確使用。

## 這本書今天還值不值得讀

值得，但要看你是誰、想要什麼。如果你剛開始工作，每天要用 Excel 或簡報做報告圖表，這本薄薄的手冊能快速給你一套檢查清單。它會提醒長條、折線、圓餅該注意什麼，哪些裝飾會幫倒忙，配色怎麼避免讀者分不清。這些規則來自新聞編輯部大量實作，比一般設計書更貼近「明天就要交圖」的情境。如果你已經熟悉資訊視覺化，想找理論、原始研究或探索性分析的指引，這本書幫不上什麼忙。把它當成一份 2010 年新聞編輯部的作業手冊來翻，會比當成放諸四海的教科書安全。

Few 的批評也有它的脈絡：他站在自己的教學立場談這本書。你可以把它和 [FlowingData](https://flowingdata.com/2010/02/18/review-the-wall-street-journal-guide-to-information-graphics)的推薦放在一起看。一本好的入門清單，能幫你少犯一些常見錯誤；真正的成長要來自你知道每條規則背後讀者會怎麼看、什麼時候可以打破它。至於書裡的配色建議，可以對照這個系列談過的[配色五個決定](/posts/design/2026-12-10-infographic-color-decisions)、[圓餅與 3D 的面積問題](/posts/design/2026-12-10-infographic-pie-3d-area)以及[讓重點跳出來](/posts/design/2026-12-10-infographic-focus-over-declutter)。對照著看，會更容易分辨哪些是知覺上的硬限制、哪些只是當時的編輯習慣。

## 光有規則不夠，還要補上理由與例外

這個系列一直問：一條設計規則是實驗結論、業界共識，還是作者的主張？Wong 的規則清單正好把這個問題放大。她列出的規則裡，有些是知覺上的硬限制。例如長條要有零基準線（截斷軸會讓讀者誇大差距，見[編輯部規則的證據整理](/posts/design/2026-12-10-infographic-newsroom-rules-evidence)），不要用 3D 透視改變面積，紅綠或藍黃的明度太近會讓色覺缺陷者讀不出差異。這些規則的理由是讀者怎麼看圖，違反時圖會讀錯。另一些則是經驗法則。例如折線最多四條、長條由淺到深、y 軸要讓線占三分之二的高度；這些沒有單一機制保證結果，會隨資料和目的而變。

Few 的批評之所以有說服力，在於他每條都問「為什麼」，並不是逐條反對。一問理由，就會發現有些規則「不是真的」、有些「要看情況」、有些是「有許多例外的經驗法則」。如果一本書只寫結論，讀者就分不出這三種差別，也無法在遇到新情況時判斷該不該遵守。補上理由，其實就是在補上規則的適用範圍與證據等級。這也是本站[把設計判斷拆成四種](/posts/design/2026-12-10-infographic-four-kinds-of-judgment)時，強調規則不能一律當成硬規則的原因。想更完整看編輯部各家的規則哪些有實驗支持，可以再讀〈[編輯部的規則，哪些有證據](/posts/design/2026-12-10-infographic-newsroom-rules-evidence)〉。

## 今晚就能做的事：替每條規則補三格

拿出你現在用的圖表檢查清單，或從上面表格挑三條規則，做一張四欄表：

| 規則 | 為什麼（讀者會哪裡讀錯或看不懂） | 什麼時候可以不遵守（例外） | 證據強度（實驗／共識／經驗法則／未查） |
|---|---|---|---|
| 不要用 3D 圓餅 | 透視讓面積變形，讀者比不出比例 | 幾乎沒有；這是知覺限制 | 知覺原理＋業界共識 |
| 折線圖不要超過四條線 | 線靠近時會纏在一起，難追單一系列 | 只是看整體趨勢、線分得開時可以更多 | 經驗法則；Few 列為例外很多的規則 |
| 長條從 0 起 | 長度要跟數值成比例 | 畫比率或對數軸時另當別論 | 有實驗與業界共識支持 |

填的時候，如果「為什麼」那一格寫不出來，先標成「未查」，把這條當提醒而不是硬規則。如果「例外」欄空白，就去找一張反例圖，或看 Few 的書評有沒有示範。最後，如果你要把規則交給 AI，照這個句型改寫：**「當〔情境〕，要〔做法〕，因為〔理由〕；如果〔例外條件〕，可以〔替代做法〕。」**例如把「折線圖最多四條」改成：「比較個別系列時，折線超過四條通常會擠在一起；先考慮只留重點幾條、其他淡化或拆成小圖。若只是看整體趨勢且線彼此分得開，可以多畫幾條。」有的規則值得寫成一律擋下的嚴格規則，有的只該當提示；把理由寫出來，讀者和 agent 才知道是哪一種。

## 參考資料

- [The Wall Street Journal Guide to Information Graphics — W. W. Norton 官方書頁](https://wwnorton.com/books/The-Wall-Street-Journal-Guide-to-Information-Graphics/)
- [Dona Wong 個人網站](https://donawong.wordpress.com/)
- [Steven Heller, “Info Graphics Graphically Defined” — PRINT Magazine（2010-03-11）](https://www.printmag.com/daily-heller/info-graphics-graphically-defined/)
- [“Data Visualization Q&A with Dona Wong” — Content Science Review](https://review.content-science.com/data-visualization-qa-with-dona-wong-author-of-the-wall-street-journal-guide-to-information-graphics/)
- [Dona Wong, “Telling Compelling Stories with Data” — CIO Review](https://bigdata.cioreview.com/cxoinsight/telling-compelling-stories-with-data-nid-11800-cid-15.html)
- [Stephen Few, “What can the Wall Street Journal teach us about information graphics?” — Visual Business Intelligence（2010-02-22）](http://www.perceptualedge.com/blog?p=707)
- [Nathan Yau, “Review: The Wall Street Journal Guide to Information Graphics” — FlowingData（2010-02-18）](https://flowingdata.com/2010/02/18/review-the-wall-street-journal-guide-to-information-graphics)
- [“Book Review: Do’s and Don’ts of Information Graphics” — UXPA Magazine](https://uxpamagazine.org/information_graphics)
- [Linda Cooper Bowen, “The Wall Street Journal Guide to Information Graphics” — Communication Arts](https://www.commarts.com/book-reviews/the-wall-street-journal-guide-to-information-graphics)
- [“Guide to Information Graphics” — Elsa Birch, Data Viz Book Reviews](https://www.elsabirch.com/dataviz/bookreview.html)
- [“The Wall Street Journal Guide to Information Graphics” — Dallas Marks](https://dallasmarks.com/the-wall-street-journal-guide-to-information-graphics/)
- [“Enhancing Academic Performance Through Self-Explanation in Digital Learning Environments (DLEs): A Three-Level Meta-Analysis” — Educational Psychology Review（2025）](https://doi.org/10.1007/s10648-025-10001-x)
- [Claude Docs, “Skill authoring best practices”](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
- [anthropics/skills: skill-creator/SKILL.md](https://github.com/anthropics/skills/tree/main/skills/skill-creator)
