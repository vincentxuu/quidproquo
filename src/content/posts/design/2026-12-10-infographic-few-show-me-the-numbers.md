---
title: "商業報表的表格與圖怎麼分工：Few《Show Me the Numbers》的規則、證據與停更之後"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, tables]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 14
tldr: "Few 在《Show Me the Numbers》把表格與圖的分工寫成一句準則：查個別數值或要精確就用表格，訊息在形狀、趨勢或例外裡就用圖。表格設計細則大多來自知覺原理與實務慣例，數字靠右只有一個小樣本實驗直接測過，位數不一時才較快。"
description: "導讀 Stephen Few《Show Me the Numbers》的二手材料版：從作者公開的白皮書、講義與內容筆記整理表格與圖的選擇、八種關係與表格設計，對照系列查過的實驗與書評看哪些規則是慣例，並交代 Few 2019 年退休、2021 年部落格停更後這本書今天怎麼讀。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-few-show-me-the-numbers-en)

台灣職場的週報、月報和董事會簡報裡，最常見的數字呈現方式是一張 Excel 表格。每格都有格線，數字置中，每個數後面重複寫著單位，小數位數不一定一樣。這正是 [Stephen Few](https://www.perceptualedge.com/about.php) 寫《[Show Me the Numbers: Designing Tables and Graphs to Enlighten](https://www.analyticspress.com/smtn.php)》要處理的場景。他在 2003 年創辦資料視覺化顧問公司 Perceptual Edge，之前長期做商業智慧與資訊科技工作。他也曾在加州大學柏克萊分校的 MBA 課程教資料視覺化。這本書 2004 年初版，2012 年由 Analytics Press 出第二版。它是 Few 的第一本書，也是他六本著作裡專講商業報表表格與圖的一本。辦公室的圖表設計，很多人讀過或至少聽過它，但多數人只做完 Excel 預設就交出去了。

這篇沒有讀全書。《Show Me the Numbers》沒有公開完整正文或足夠長的官方樣章。這篇根據的是幾類公開材料：作者本人在 Perceptual Edge 網站上的[白皮書](https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf)、替這本書第二版寫的[官方摘要](https://www.perceptualedge.com/images/Effective_Chart_Design.pdf)、[工作坊講義](https://ies.ed.gov/national-forum-education-statistics-nfes/2026/02/table-and-graph-design-effective-communication)、文章與部落格。另外有出版社的[書介與目錄](https://analyticspress.com/images/SMTN-TOC.pdf)，以及獨立的章節筆記和書評（[Principus](https://principus.si/2021/03/22/stephen-few-show-me-the-numbers-designing-tables-and-graphs-to-enlighten)、[Data Rocks](https://www.datarocks.co.nz/blog/data-viz-bookshelf_show-me-the-numbers-stephen-few)、[Dallas Marks](https://dallasmarks.com/show-me-the-numbers/)、[Claus Wilke 的書目短評](https://clauswilke.com/dataviz/bibliography.html)）。我們也對照了系列先前查過的表格與圖實驗，以及講師 Nick Desbarats 在 [PolicyViz 訪談](https://policyviz.com/podcast/episode-259-nick-desbarats/)裡談 Few 退休的段落。這篇只談書的核心主張與它引起的討論，不談章節細節。提到「書主張」時，都對過作者官方材料與至少一份獨立紀錄；只有單一來源的，會寫明是誰的筆記。

這本書的重心在兩件事：表格與圖的選擇，以及表格設計。這是 Few 的規則被抄得最多的部分，也是最少被實驗直接驗證的部分。讀完你能做兩件事。第一，拿 Few 的表格規則修一張你每週寄出的報表。第二，拿到一條「圖表最佳實務」時，分得出它背後是有實驗、有知覺原理，還是只有慣例。

## Few 想證明什麼：先選對形式，再把重要數字放出來

作者替第二版寫的官方摘要開頭就說，多數商業量化資訊的呈現設計得很糟。他的用語更重：糟到常常形成誤導。他指出問題很少被注意到，因為幾乎沒有人受過表格與圖的設計訓練。出版社[書介](https://www.analyticspress.com/smtn.php)和獨立章節筆記列出的範圍也一樣。這本書從基本統計、視覺知覺談起，中段講表格與圖的種類與設計，二版再補上練習和量化敘事。

全書的主張可以縮成一個順序：有效的量化呈現有兩個基本挑戰，第一是選對顯示形式，第二才是把這個形式的視覺元件設計清楚。Few 在官方摘要裡寫的是「selecting the best medium of display」和「designing the visual components of the display to convey the message as clearly as possible」。這聽起來像廢話，但他花整本書的力氣證明一件事：選形式靠的是從讀者要做的判斷往回推，不是美感。表格也有自己的一套設計功夫，不能當成「沒畫成圖的替代品」。

## 先選形式：數字要拿來查，還是形狀要說話

Few 在 2005 年的白皮書裡把表格和圖的分工講得最直接。先定義：表格把資料當成文字，排在欄與列裡；圖把資料編碼成視覺物件，放在有刻度的軸上。接著是那句被引用最多的準則：

> Tables work best when the display will be used to look up individual values or the quantitative values must be precise. Graphs work best when the message you wish to communicate resides in the shape of the data (that is, in patterns, trends, and exceptions).

同一段開頭也提醒，表格和圖「沒有誰比較好，只是不同」（"neither is better than the other—they are simply different"）。2012 年的官方摘要把「整組數值必須互相比較」也列進圖的適用情境。換成白話：讀者要查某一格的數字、要拿去報價或填表、要求精確，就用表格。讀者要看的重點在資料的形狀，例如趨勢、模式、離群值，就用圖。這個順序和系列〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉談的是同一件事。

他再把選圖型拆成關係分類。2005 年的白皮書列了七種商業資料常見的關係：時間序列、排名、部分與整體、偏離（實際與目標的差距）、分布、相關、名目比較。2012 年的官方摘要變成八種，多出地理資料。每種關係對到適合的點、線、長條或盒鬚圖，構成官方摘要裡那張「Graph Selection Matrix」。讀者不必背那張矩陣；重點是 Few 把「先想清楚訊息」放在第一步。他在 2005 年白皮書列出六個設計階段：

1. 先定訊息與資料。
2. 決定要用表、圖還是兩者並用。
3. 決定怎麼編碼數值。
4. 決定每個變數放哪裡。
5. 設計其餘物件。
6. 最後才決定要不要突顯某個資料點。

表格或圖的選擇排在編碼與造型之前，這個順序本身就是他的主張。

白皮書開頭的範例也很有趣：三個應徵者、六個能力項目的評分，有人做成雷達圖，看起來很酷。Few 說一張把候選人依平均分數排列的普通表格，反而讓大主管更快看出誰在哪一項強。他的重點是看訊息長什麼樣子，而不是先認定長條圖一定比表好。

## 表格設計：先拿掉非資料的墨水，再讓數字排好隊

Few 在 2009 年一場美國教育統計論壇的[投影片](https://ies.ed.gov/national-forum-education-statistics-nfes/2026/02/table-and-graph-design-effective-communication)裡，把表格設計放在「減少非資料墨水、加強資料墨水」兩步底下。這個「資料墨水比」的概念來自 Edward Tufte 1983 年的《[The Visual Display of Quantitative Information](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/)》。Few 的用法很實務：表格裡的文字、數字是資料，格線、底色、空白是支撐元件。支撐元件只該幫忙，不該搶戲。他給的原則是「用最不顯眼的方式達到非資料墨水的功能」，而最不顯眼的方式通常是留白。留白不夠分辨欄列時才用淡底色或淡細線，而且線要細、要淺；分組時用留白和淡底色，不要用粗框把資料切碎。

其餘幾條在官方講義和獨立章節筆記裡互相對得上，整理成一張表：

| 規則 | 具體做法 | 主要依據 |
|:---|:---|:---|
| 拿掉格線，用留白分欄列 | 多數表格留白就夠；列很寬、眼睛不容易追蹤時才加空白或淡底色；必要時用細而淺的線 | 知覺原理與實務慣例 |
| 數字靠右、文字靠左 | 數字對齊小數點或最右位數，同一欄小數位數一致；文字與標題靠左。文字欄全部同字數且比欄名短很多時可置中；日期各段位數固定即可 | 位值對齊的機械理由；文字靠左是閱讀慣例 |
| 排序跟著讀者的問題 | 獨立章節筆記記到：時間序列橫跨欄、排名由上往下；數字和日期照自然順序，沒有內建順序的才照字母 | 符號慣例與讀者預期 |
| 分組不靠粗線 | 組間留白只要大到看得出來；每組重複欄名；各組結構不要變；組內欄位對齊以方便比較 | 格式塔的鄰近與連續原則 |
| 讓表格自成完整 | 標題寫內容，標單位、日期範圍與蒐集日期、必要說明和聯絡資訊；重點用框線、淡底色、粗體或文字顏色挑出 | 溝通慣例；框線的包圍效果有格式塔原理支持 |

這張表的左兩欄合起來，就是「拿一張現成報表來修」的檢查表。下面用一份虛構的訓練完成率週報示範。改之前像多數 Excel 匯出的表：置中、每個數字後面都跟著單位、百分比小數位不一、沒有排序。

| 部門 | 應完成人數 | 已完成人數 | 完成率 | 平均時數 |
|:---:|:---|:---|:---|:---|
| 研發 | 42 人 | 40 人 | 95.24% | 3.5 小時 |
| 業務 | 28 人 | 21 人 | 75.00% | 4.00 小時 |
| 客服 | 18 人 | 17 人 | 94.44% | 2 小時 |
| 倉儲 | 15 人 | 11 人 | 73.33% | 2.50 小時 |

依 Few 的規則改，有五個動作。標題寫清楚期間和內容；單位放到標題與欄名；數字靠右，同一欄小數位一致；列依完成率由高到低排；把最該追的那一格標出來。格線在實際報表裡拿掉，只留表頭底下一條淡線（Markdown 表格的格線由網站樣式決定，留白與靠右靠 CSS）。

**2026 年 11 月各部門教育訓練完成情形**（單位：人、%、小時；示範資料）

| 部門 | 應完成 | 已完成 | 完成率（%） | 平均時數 |
|:---|---:|---:|---:|---:|
| 研發 | 42 | 40 | 95.2 | 3.5 |
| 客服 | 18 | 17 | 94.4 | 2.0 |
| 業務 | 28 | 21 | 75.0 | 4.0 |
| 倉儲 | 15 | 11 | **73.3** | 2.5 |

這些改動裡，只有「數字靠右」有直接實驗；其他多半是 Few 從知覺原理和實務經驗推出來的慣例。以下逐項說明證據到哪裡。

## Few 的寫法：規則講得絕對，例外藏在細節裡

讀 Few 的公開文章會發現他的語氣很衝，動詞常常是 always 和 never。Few 在 2005 年的[一篇文章](https://www.perceptualedge.com/articles/dmreview/grid_lines.pdf)裡寫道，格線很少有用，而深色格線從來沒有用。同一篇文章接著列了四種格線真的有用的情況。第一是圖很寬時幫讀者對回刻度。第二是比較貼近基線的細微差異。第三是兩條線在分類軸上容易看錯位置時。第四是散佈圖要圈出特定區域時。

這種「先給絕對規則，再補例外」的寫法，在表格也一樣。他說數字「應該永遠」靠右，文字欄在字數相同又短很多時則可以置中。日期的對齊方式不拘，只要各段位數一致。表格的框線和格線可以用，條件是用最不顯眼的方式服務功能。很多二次整理只留下 always 那半句，就變成「表格絕對不能有線」這類口號。讀 Few 自己的原文，會看到他的規則比較像附帶判斷條件的原則。

他的依據主要是三塊。第一是 Tufte 的資料墨水比。第二是視覺知覺研究。這塊包括前注意屬性（顏色、長度這類不必細看就跳出來的差異）。格式塔（人眼會把靠近、相連的東西看成一組）的包圍與鄰近也在內。人眼另外傾向比較相對差異而非絕對值。第三是他自己在企業顧問和授課現場整理出來的對照案例。2005 年的白皮書在講 Table versus Graphs 時沒有附上實驗清單。連「大約七成五的商業圖表是時間序列」那句也只寫「研究顯示」，沒有列出研究名稱。他對學界研究也有明顯保留。2015 年他在[一篇文章](https://www.perceptualedge.com/articles/visual_business_intelligence/infovis_research_as_pseudo-science.pdf)裡，開頭就批評視覺化領域的實驗研究通常平庸、常常有嚴重缺陷。這說明他的規則是自己消化知覺原理與實務後的結晶，不是從實驗室推導出來的定律。這不表示規則沒用；只是讀的時候要知道它的身分。

## 後來的實驗與書評：哪幾條有證據，哪幾條是慣例

把 Few 的規則攤開，對照系列查過的實驗，會得到一個很有用的分界。大方向的「看任務選形式」有實驗，結果卻互相拉扯。表格的細則只有少數有直接實驗，其餘是機制合理、還沒被測的慣例。逐條看：

| Few 的規則 | 系列查到的證據 | 怎麼讀 |
|:---|:---|:---|
| 查值、要求精確用表；訊息在形狀、趨勢、例外用圖 | [Meyer 等人 1997](https://doi.org/10.1518/001872097778543921) 讓大學生看五種任務，表格全部較快；[Katsarava 與 Gaschler 2025](https://link.springer.com/article/10.1007/s43545-025-01165-y) 讓學生判斷單一折線的趨勢，圖較快、較有把握，正確率沒有顯著差別 | 大方向站得住，邊界由任務和系列數決定。細節見〈[什麼時候該用表格，不要畫圖](/posts/design/2026-12-10-infographic-when-to-use-tables)〉 |
| 數字靠右、小數點對齊、同欄小數位一致 | 系列找到的唯一直接實驗是 [Li 等人 2020](https://doi.org/10.1145/3378904.3378924)：小樣本受試者在監控介面查值，位數不一致時靠右明顯較快；位數一樣時三種對齊沒差。等寬數字、小數位一致沒有獨立實驗 | 位值對齊的道理很硬，實驗很薄；位數會變的欄先靠右 |
| 文字靠左 | Li 等人同一個實驗的中文名稱欄，靠左、置中、靠右沒有顯著差別 | 閱讀方向的慣例，沒有直接證據 |
| 拿掉格線、用留白與淡細線 | 系列找到的文獻沒有直接測這條規則。[Tensmeyer 等人 2023](https://doi.org/10.1145/3543507.3583506) 在手機上測表格，格距越緊完成越快，方向反而和印刷表格「多留白」的直覺相反 | 從資料墨水與格式塔推出來的慣例；手機長表要分開判斷 |
| 留白不夠時用淡底色／隔列底色 | [Enders 2008](https://alistapart.com/article/zebrastripingdoesithelp/) 的線上實驗與 [Ji 等人 2024](https://doi.org/10.31219/osf.io/2t3sc) 的眼動追蹤研究發現，查值與比較比例這類需要橫向來回的任務，斑馬紋（隔列上淡底色）有幫助；讀者偏好它，沒有人因此變慢或答錯 | 有實驗，效果則看任務；斑馬紋是 Few 留白規則的延伸，不是他的核心主張。細節見〈[表格排版](/posts/design/2026-12-10-infographic-table-typesetting)〉 |
| 用框線、底色、粗體、文字顏色標重點 | 知覺心理學的包圍與對比原理支持「會被先看到」；四種手法在表格裡哪一種最有效，系列沒有找到直接實驗 | 知覺原理推導出的原則，沒有實驗排序；少而明確地用 |
| 標題、單位、日期、註解、來源讓表格完整 | 系列沒有找到直接實驗 | 溝通慣例，實務上爭議最小 |
| 二版新增「最好放棄的圖」清單（甜甜圈、雷達、堆疊面積、圓圈、unit、漏斗、瀑布） | 立體圖、面積與角度判斷有知覺研究支持，見〈[圓餅、3D 與面積圖示錯在哪](/posts/design/2026-12-10-infographic-pie-3d-area)〉；整批禁止則是立場，unit chart 被列入清單，[Haroz 等人 2015](https://kosara.net/papers/2015/Haroz-CHI-2015.pdf) 卻發現圖示當成可數的資料單位不傷讀取、還可能幫記憶，見〈[裝飾不是原罪](/posts/design/2026-12-10-infographic-icons-pictographs)〉 | 把「哪種畫法會扭曲」的機制和「一律別用」的禁令分開；機制有證據，禁令是作者立場 |

這個證據分布也解釋了為什麼 Few 的表格規則會被當成業界常識。經濟學家 Jonathan Schwabish 2020 年的[表格十原則](https://doi.org/10.1017/bca.2020.11)在圖說註明受《Show Me the Numbers》和一篇部落格文章啟發，論文裡卻沒有實驗。後來 [Remshard 與 Queenborough 2023](https://doi.org/10.1002/ece3.10062) 盤點期刊實際刊出的表格。他們發現超過一千張表裡只有約四分之一把數字欄靠右。右對齊、去除格線這些規則寫在規範裡，實務上做到的人還不多，被實驗驗過的更少。系列另有一篇講[聚焦勝過去雜訊](/posts/design/2026-12-10-infographic-focus-over-declutter)，講的是圖表整體注意力配置的實驗；表格裡單獨把某一格標粗的效果，目前沒有對到相當的證據。

書評對這本書的評價也算平衡。[Wilke 在《Fundamentals of Data Visualization》的推薦書目](https://clauswilke.com/dataviz/bibliography.html)說，Few 這本鎖定商業讀者，跟同類書比起來材料更多、主題更深入。「寫得沒有那麼好、製作也沒有那麼仔細」（"the book is not as well written and as carefully produced"）是他補上的評語。[Dallas Marks 2013 年的書評](https://dallasmarks.com/show-me-the-numbers/)說它的寫法清楚、不綁特定軟體。書評也提到 Few 常被引為「那位討厭圓餅圖的壞脾氣先生」，但認為他的批評是站在視覺知覺科學上，而非個人品味。[Data Rocks 的書評](https://www.datarocks.co.nz/blog/data-viz-bookshelf_show-me-the-numbers-stephen-few)則認為這本書非常規定式（prescriptive），以企業報表的清晰和速度為最高價值。它不談說服、娛樂或讓人愉悅的視覺化，被形容成視覺化界的粗獷主義：不是錯，只是偏實用與冷調。這也提醒我們：Few 的方法特別適合商業報表，拿去做社群圖卡或品牌簡報就會覺得它綁手綁腳。

## 2021 年之後：一本停在 2012 年的書，今天還值不值得讀

先說清楚 Few 後來的狀態。Perceptual Edge 官網的[關於頁](https://www.perceptualedge.com/about.php)寫明，這家顧問公司由 Few 在 2003 年創辦，持續到 2020 年，網站現在主要作為他的寫作典藏。

[PolicyViz 訪談](https://policyviz.com/podcast/episode-259-nick-desbarats/)介紹來賓 Nick Desbarats 時說，他是唯一獲 Few 授權教授 Few 的資料視覺化與儀表板工作坊的講師。他從 2014 年教到 2019 年，之後自己開課。節目開場介紹也說 Few 已經退休，Desbarats 則在訪談中說 Few 在 2019 年宣布要退休。

他的[部落格](https://www.perceptualedge.com/blog/)最後一篇文章停在 2021 年 2 月 22 日，宣布《Now You See It》第二版即將出版。

再往前是 2020 年幾篇疫情圖表文章。網站的[文章清冊](https://www.perceptualedge.com/library.php)裡，季刊形式的 Visual Business Intelligence Newsletter 更早已停，最後在 2017 年底。

《Show Me the Numbers》第二版（2012 年夏天，頁數比初版多了 91 頁）是最後一次大改版。沒有第三版，部落格也在 2021 年初之後停更。這本書因此停在出版當時的時空。裡面有 Excel 附錄、靜態報表和印刷式版面；手機上的長表格、互動儀表板、網頁表格、AI 生成圖表這些後來的題目，它都沒有處理。Few 另有《Information Dashboard Design》專門談儀表板，那是另一條線。

那今天還值得讀嗎？值得。重點是把兩層分開。第一層是決策順序：先問讀者的任務，再決定表格或圖，再設計視覺元件；還有「表格值得當成正規設計對象」這個態度。這一層到今天仍是好用的骨架。2019 年 Wilke 仍把它列進推薦書目，2020 年 Schwabish 的表格十原則也從它得到啟發。對台灣辦公室裡每週要產出報表的讀者，它的表格檢查表比許多只談圖表的書更對症。第二層是細則：格線拿掉、留白多一點、斑馬紋怎麼用、單位移到哪裡。這些帶著慣例色彩，有些可以用，有些要看載體，有些後來有實驗或修正（手機表格的格距就是一例）。把這本書當成一位經驗豐富的顧問留下的預設值，而不是不可質疑的實驗結論，它今天仍然划算。

## 對系列問題的回答：表格規則的證據等級

系列一直追問：設計規則哪些有證據、哪些只是慣例。Few 這本書給的答案是，規則要分成三種層級來用。第一種是順序與判斷框架：訊息先於形式，表格與圖各有任務。這部分有清楚的理由和部分實驗支持，可以放心當工作流程。第二種是從知覺原理推出來的設計原則，例如減少非資料墨水、用留白和位置分組、對齊小數點。這部分機制合理，實驗卻常常只有一小步，值得照著做，也該知道自己是在用慣例。第三種是作者個人偏好或時代限制，例如哪些圖一輩子別用、2012 年的特定操作建議；這部分讀者的判斷和更新的研究比作者更有發言權。

對系列關心的「看懂」問題，Few 補上的最大一塊是把表格拉回設計中心。許多資料視覺化書往往把圖當成比表高級的呈現。Few 提醒我們，商業世界裡最常被讀的量化資訊常常以表格出現。讀者要查一行的數字、比兩欄的大小時，給他一張漂亮但難查的圖並沒有幫到他。這個判斷在 Katsarava 和 Meyer 兩個方向不同的實驗裡都成立：形式要跟任務對齊。

## 今晚就能做的兩件事

**練習判斷一條規則值不值得信。** 下次在簡報規範或網路文章看到「表格一定要這樣」時，依序問三件事。先問這條規則有沒有直接實驗。再問實驗的任務、載體和讀者跟你一不一樣。最後找有沒有條件相反的例子或重做。三個答案裡少於一個實驗，就把它當成慣例，先照做再觀察自己的讀者。

**拿一份你每週寄出的表格，用五個動作修一遍。**

1. 把標題寫清楚內容、期間和單位。
2. 刪掉格線，只留表頭底下一條淡線，用留白分欄列。
3. 數字靠右、同欄小數位一致，把重複的單位移到欄名或標題。
4. 照讀者最常問的那個問題排序，把最重要的那一格用粗體或淡底色標出來。
5. 寄出前再問自己：讀者要查值還是看形狀？查值就留這張表，看形狀就另外畫一張圖，別把長條圖塞進儲存格。

做完把改前改後各印一份給同事，看他們找數字的速度有沒有變快。你的同事就是最接近你的一場小實驗。

## 參考資料

- Few, S. (2012). [*Show Me the Numbers: Designing Tables and Graphs to Enlighten* (2nd ed.)](https://www.analyticspress.com/smtn.php). Analytics Press.（[出版社目錄](https://analyticspress.com/images/SMTN-TOC.pdf)；全書正文未讀）
- Few, S. (2012). [Designing Effective Tables and Graphs](https://www.perceptualedge.com/images/Effective_Chart_Design.pdf). Perceptual Edge.（作者替本書第二版整理的官方摘要）
- Few, S. (2005). [Effectively Communicating Numbers: Selecting the Best Means and Manner of Display](https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf). Perceptual Edge 白皮書.
- Few, S. (2009). [Table and Graph Design for Enlightening Communication](https://ies.ed.gov/national-forum-education-statistics-nfes/2026/02/table-and-graph-design-effective-communication). 投影片，刊於美國國家教育統計論壇網站.
- Few, S. (2005). [Grid Lines in Graphs are Rarely Useful](https://www.perceptualedge.com/articles/dmreview/grid_lines.pdf). *DM Review*.
- Few, S. (2015). [Information Visualization Research as Pseudo-Science](https://www.perceptualedge.com/articles/visual_business_intelligence/infovis_research_as_pseudo-science.pdf). *Visual Business Intelligence Newsletter*.
- Perceptual Edge. [About](https://www.perceptualedge.com/about.php)、[Library](https://www.perceptualedge.com/library.php)、[Blog](https://www.perceptualedge.com/blog/).
- PolicyViz. (2024). [Episode #259: Nick Desbarats](https://policyviz.com/podcast/episode-259-nick-desbarats/).
- Principus. (2021). [Stephen Few: Show Me the Numbers; Designing Tables and Graphs to Enlighten](https://principus.si/2021/03/22/stephen-few-show-me-the-numbers-designing-tables-and-graphs-to-enlighten). 章節筆記.
- Data Rocks. [No, it doesn't need to be a bar chart, featuring Show Me the Numbers by Stephen Few](https://www.datarocks.co.nz/blog/data-viz-bookshelf_show-me-the-numbers-stephen-few). 書評.
- Marks, D. (2013). [Show Me the Numbers by Stephen Few](https://dallasmarks.com/show-me-the-numbers/). 書評.
- Wilke, C. [Fundamentals of Data Visualization bibliography](https://clauswilke.com/dataviz/bibliography.html).
- Schwabish, J. (2020). [Ten Guidelines for Better Tables](https://doi.org/10.1017/bca.2020.11). *Journal of Benefit-Cost Analysis*.
- Meyer, J., Shinar, D., & Leiser, D. (1997). [Multiple Factors that Determine Performance with Tables and Graphs](https://doi.org/10.1518/001872097778543921). *Human Factors*.
- Katsarava, M., & Gaschler, R. (2025). [Trend evaluation in short time series of climate change data – numerous advantages of line graphs over numbers](https://link.springer.com/article/10.1007/s43545-025-01165-y). *SN Social Sciences*.
- Li, N., Huang, J., Cheng, G., & Du, Z. (2020). [Research on the Influence of Information Alignment on the Performance of Human-Computer Interaction](https://doi.org/10.1145/3378904.3378924). *BDET 2020*.
- Enders, J. (2008). [Zebra Striping: Does it Really Help?](https://alistapart.com/article/zebrastripingdoesithelp/). *A List Apart*.
- Tensmeyer, C., Bylinskii, Z., Cai, T., Miller, D., Nenkova, A., Niklaus, A. G., & Wallace, S. (2023). [Web Table Formatting Affects Readability on Mobile Devices](https://doi.org/10.1145/3543507.3583506). *WWW '23*.
- Ji, Y., Perin, C., & Nacenta, M. A. (2024). [The Effect of Visual Aids on Reading Numeric Data Tables](https://doi.org/10.31219/osf.io/2t3sc). IEEE VIS 2024（OSF 預印本）.
- Remshard, M., & Queenborough, S. A. (2023). [Design of tables for the presentation and communication of data in ecological and evolutionary biology](https://doi.org/10.1002/ece3.10062). *Ecology and Evolution*.
- Haroz, S., Kosara, R., & Franconeri, S. (2015). [ISOTYPE Visualization: Working Memory, Performance, and Engagement with Pictographs](https://kosara.net/papers/2015/Haroz-CHI-2015.pdf). *CHI 2015*.
