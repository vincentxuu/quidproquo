---
title: "FT 的 Visual Vocabulary 從哪裡來：Alan Smith《How Charts Work》的九類關係與後來的實驗修正"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, design, journalism]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 35
tldr: "FT 的 Visual Vocabulary 把圖表依讀者想看的九種資料關係分類，最初是給整個編輯部的用圖訓練資源，設計上受 Graphic Continuum 啟發，後來由 Alan Smith 在《How Charts Work》裡展開成書，用 FT 圖例逐章說明每種關係該挑什麼圖、什麼時候換圖。九類分法是教學用的共同詞彙，沒有實驗比較過；書中規則有的有實驗支持，有的要看任務與讀者，對數座標的爭議則至今沒有定論。"
description: "二手材料導讀 Alan Smith《How Charts Work》（FT Publishing，2022；繁中《金融時報首席專家的資料視覺化聖經》2023、日譯《フィナンシャル・タイムズ式 図解の技術》2023）：這篇沒有讀全書，根據作者訪談、FT Visual Vocabulary、Graphic Continuum、出版社目錄與第 6 章樣章、中英日書目與書評，整理書的核心主張、相關係數一章的例子、後來的實驗修正，以及用九類關係替資料找候選圖型的步驟。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-smith-how-charts-work-en)

《How Charts Work: Understand and explain data with confidence》是 Alan Smith 的書。他是《金融時報》（Financial Times，以下簡稱 FT）視覺與資料新聞主管。繁中版《[金融時報首席專家的資料視覺化聖經](https://www.cite.com.tw/book?id=96171)》由商周於隔年六月出版，吳慕書譯。日文版《[フィナンシャル・タイムズ式 図解の技術](https://www.diamond.co.jp/book/9784478117101.html)》也在隔年三月由ダイヤモンド社出版。原書由 FT Publishing／Pearson 於 2022 年出版，全書 18 章分兩部。第一部從 FT 的 [Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md) 談九類資料關係與空間。第二部談好圖背後的科學、座標軸、標題寫法、設計、不確定性個案，以及怎麼把這套詞彙導入自己的組織（[Pearson 目錄](https://www.pearson.de/media/muster/toc/toc_9781292342801.pdf)）。

這篇沒有讀完整本書。出版社沒有公開全書正文，只釋出目錄與第 6 章樣章，下方連結都在出版社網站。以下是幾類公開材料。第一類是 Smith 本人的公開文字與訪談：FT 團隊的 Visual Vocabulary README、[Visualising Data 2016 年訪談](https://visualisingdata.com/2016/04/six-questions-alan-smith)、[Stats + Stories 2024 年廣播逐字稿](https://statsandstories.net/economics1/start-with-the-charts)。第二類是出版社釋出的目錄與樣章，以及繁中與日文版的書目頁。第三類是書評，包括 [Power of BI](https://www.powerofbi.org/2023/02/05/how-charts-work-understand-and-explain-data-with-confidence-by-alan-smith/) 與 [Greatest Hits Blog](https://greatesthitsblog.com/how-charts-work-alan-smith/)。

所以下面只談書的核心主張、出版社示範的那一章與它引起的討論，不談其他章節的細節。讀完這篇，你可以把手上的一份資料用九類關係對一次，替它挑出兩三個候選圖型。你也能分辨哪些選圖規則是編輯部的共同詞彙、哪些有實驗撐著、哪些換了讀者或任務就要重想。

## 書的主張：圖表是可以學的共同語言

出版社書介說圖表、圖形和表格是商業裡的必備工具，卻常把資訊呈現得很差。書要幫讀者看懂各種圖表、認出資料真正的故事、掌握呈現資訊的原則，做出讓人願意看、看得懂、能據以行動的圖（[Goodreads 書目頁](https://www.goodreads.com/book/show/63127668-how-charts-work)）。目錄回答了怎麼做。全書先花一章講 FT 的 Visual Vocabulary。接著八章逐一講八種關係：量、時間變化、相關、分布、流向、排序、離散差異、部分與整體。最後用一章講空間。之後才談科學、軸、文字、設計、不確定性與組織導入。書評也把重點放在這裡。[Power of BI](https://www.powerofbi.org/2023/02/05/how-charts-work-understand-and-explain-data-with-confidence-by-alan-smith/) 說這本書解釋 FT 詞彙背後的道理，並用設計良好的 FT 圖表與報導當例子。[Greatest Hits Blog](https://greatesthitsblog.com/how-charts-work-alan-smith/) 的一句話摘要，是掌握怎麼呈現資訊、避開常見錯誤，就能更有信心理解與解釋資料。

Smith 在 2024 年 [Stats + Stories](https://statsandstories.net/economics1/start-with-the-charts) 訪談裡講他自己怎麼看這套東西。他說 FT 團隊在疫情前花了很多時間，讓整個編輯部更習慣用視覺呈現資料。Visual Vocabulary 是為編輯部做的學習資源。他借用別人的說法，「圖表設計有一點像文法」，不同的資料有不同的呈現方式。他也把圖表想成「微型故事」，必須自己站得住。選圖可以跟著故事要講的目的走：寫到某項投資「激增」，這個詞就在提示你要呈現時間變化。某個東西「衝上排行」，那就考慮排序圖。Visual Vocabulary 的 [README](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md) 說得更直接：它要教的是認出什麼時候該在文字旁邊用一張圖、怎麼用對，不是教每個人怎麼做圖。

## Visual Vocabulary 是從哪裡來的

先有前作。Visual Vocabulary 的 [README](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md) 寫明它受到 [Jon Schwabish 與 Severino Ribecca 的 Graphic Continuum](https://policyviz.com/2014/09/09/graphic-continuum/) 啟發。Graphic Continuum 是 2014 年做成海報的選圖地圖。Schwabish 說他們把近 90 種圖形分門別類排開，定位是幫人發展想法、比較不同選項的思考起點。FT 的版本改按「你想讓讀者看到哪種資料關係」分成九欄。每一欄先寫這種關係要回答什麼，再列適用的圖型、FT 自己用過的例子與延伸閱讀（[README](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md)）。九類是離散差異、相關、排序、分布、時間變化、量的比較、部分與整體、空間、流向。

第二個來源是編輯部的日常需求。Smith 在 [Stats + Stories](https://statsandstories.net/economics1/start-with-the-charts) 回憶，疫情前幾年編輯開始跑來問他桑基圖（Sankey）。這在以前的新聞編輯室不是平常會出現的對話。團隊希望記者和編輯不只知道長條圖與圓餅圖，也能在文字旁邊認出該用哪種圖的時機。所以海報像一份選圖的共同語彙，讓非設計背景的人也能參與選圖。Smith 在 [Visualising Data 2016 年訪談](https://visualisingdata.com/2016/04/six-questions-alan-smith) 也說，他選視覺形式時最重視的是統計原則。也就是有沒有把資料裡重要的統計關係挑出來、強調得讓讀者看得懂。這不代表每張圖都該是長條圖，但它是挑選符號時很強的篩選原則。

書把這張海報展開成兩部十八章。第一部先介紹 FT 的 Visual Vocabulary，再一章講一種關係。第二部才處理科學、座標軸、標題、設計、不確定性。最後一章題目就是「Using the FT Visual Vocabulary in your own organisation」，示範怎麼把這套詞彙帶進自己的團隊（[Pearson 目錄](https://www.pearson.de/media/muster/toc/toc_9781292342801.pdf)）。日本出版社介紹說書裡有 70 多個範例；[Power of BI](https://www.powerofbi.org/2023/02/05/how-charts-work-understand-and-explain-data-with-confidence-by-alan-smith/) 的書評則提到每個例子都連回一篇 FT 原始報導，方便讀者回去看那張圖在報導裡怎麼用。對讀者來說，書比海報多出來的是每種關係的失敗案例與取捨，以及怎麼在組織裡推行。

## 第 6 章相關的例子：書怎麼講一種關係

出版社公開的第 6 章樣章示範了這本書的講法。該章開頭的「學習重點」先提醒相關不等於因果。冰淇淋銷量與暴力犯罪相關，是因為天氣熱讓兩者都上升；也可能有沒被看見的第三個變數，或根本是巧合。作者舉了 Tyler Vigen 的搞笑相關圖當例子（[出版社樣章](https://pearson.de/media/muster/ext/9781292342801.pdf)）。接著他介紹相關關係最常用的散布圖。散布圖最早可追到 Herschel 1833 年的圖，50 年後 Galton 讓它進入科學界。圖上通常畫迴歸線與 R²（配適程度），但作者接著帶讀者看加上了 R² 還是密密麻麻的圖。這個章節先給預設圖型，再示範它哪裡會壞掉；它沒有列出一張圖就叫大家照用。

第一個壞掉的地方是資料太多。樣章用英格蘭 2019 年地方社區的收入剝奪與健康剝奪散布圖，一張圖塞了三萬兩千多個點（原文 32,844 點）。加上迴歸線看得出方向，還是看不透；把點調成半透明改善有限。最後作者改用六角形的 XY 熱圖，把圖面切成格子、用顏色表示每格有幾個點。代價寫得很明白：讀者看到的是彙總後的格子，看不到個別社區。

第二個壞掉的地方是整體趨勢會騙人。2017 年德國大選 AfD 得票率與非基督徒人口比例呈現正相關，但把各選區依東西德分組上色後，東西兩邊的趨勢方向相反。這是辛普森悖論（合併看與分組看的趨勢相反），圖由 FT 同事 John Burn-Murdoch 製作。讀者在這章看到的是同一種關係的不同處理與各自代價。

寫法上，樣章用大字標題、短段落、清楚的圖說與「學習重點」框。每張圖都標資料來源與單位，圖旁用黑體小標講重點，文字與圖逐點對照。書評說全書插圖多、例子都連到 FT 報導（[Power of BI](https://www.powerofbi.org/2023/02/05/how-charts-work-understand-and-explain-data-with-confidence-by-alan-smith/)）。也有書評提醒，一般讀者可能會覺得有些技術內容「很快就變得相當專門」（[Greatest Hits Blog](https://greatesthitsblog.com/how-charts-work-alan-smith/)）。

## 後來的研究修正了什麼

九類關係是編輯部的共同詞彙與訓練分類，沒有實驗比較過。目前查到的文獻裡，也找不到研究測量「照這九類選圖」與其他選法的效果差異。Smith 受訪時把它稱為「有一點像文法」，意思是先學一套規則，才有辦法在需要時刻意破例（[Stats + Stories](https://statsandstories.net/economics1/start-with-the-charts)）。實務上把它當成選圖前的檢查清單，而不是「研究證明」。但書與海報在每類裡給的具體規則，證據強弱就不一樣了。

有實驗撐著的規則，最清楚的兩條是基準線與聚焦。長條圖與量的比較從 0 開始。[Correll 等人 2020 年](https://arxiv.org/pdf/1907.02035)的實驗顯示，截斷縱軸會誇大差距，加上截斷記號也補不回來。[Ajani 等人 2021 年](https://par.nsf.gov/servlets/purl/10350268)把去雜訊與聚焦拆開比較。只刪格線與多餘顏色，沒有讓讀者更記得重點；用強調色與同色標註把重點指出來才有。這些規則在〈[編輯部的規則，哪些有證據](/posts/design/2026-12-10-infographic-newsroom-rules-evidence)〉與〈[讓重點跳出來：聚焦勝過去雜訊](/posts/design/2026-12-10-infographic-focus-over-declutter)〉有完整對照。

但有些規則要看任務與讀者。書用一章講部分與整體，列了圓餅、甜甜圈、堆疊長條等圖型。2025 年 [Hill 的實驗](https://journals.sagepub.com/doi/full/10.1177/14738716241259432)讓受試者看圓餅、甜甜圈與長條圖。結果讀出部分占整體比例時三種一樣準，要排出先後順序時長條比較準。有差異的地方效果量（差距大小的指標）通常不大。圓餅該不該換掉，要看讀者要做哪一種判斷，不能只看圖型名稱（〈[圓餅、3D 與面積圖示錯在哪](/posts/design/2026-12-10-infographic-pie-3d-area)〉有更完整的重做）。同樣地，Cleveland 與 McGill 的視覺通道（把數字畫成位置、長度、角度等方式）準確度排序後來也有重做。[McColeman 等人 2021 年](https://arxiv.org/pdf/2107.11367)改用記憶與重現數值的任務，發現原本的排名不成立，數值個數等因素的影響還更大（系列的[論文導讀](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)）。

書裡最具時效性、到今天還有爭議的規則是對數座標（刻度每格是前格固定倍數）。公開書評提到，書中從「改變尺度就改變故事角度」談起，替 FT 2020 年 COVID 疫情追蹤圖的對數縱軸辯護。指數成長畫在對數軸上是直線，能看出各國翻倍速度。但同年 [Romano 等人 2020 年](https://pmc.ncbi.nlm.nih.gov/articles/PMC7461444/)的實驗讓美國成人看同一份死亡資料的線性或對數版。看對數版的人對疫情嚴重程度與發展的理解較不準，預測也較不準，作者建議媒體預設用線性座標。兩邊回答的是不同問題：FT 要讀者比各國成長速度，實驗問讀者現在有多嚴重；這件事在〈[FT 的圖表醫生怎麼改圖](/posts/design/2026-12-10-infographic-ft-visual-data)〉也談過。如果你的圖要讓一般讀者看嚴重程度，就別只因為「對數軸看得出成長」而上；若用了，至少在標題寫清怎麼讀。

還有一個使用限制：樣章與書評引用的實驗、案例、讀者調查，幾乎都來自英語讀者與英國新聞情境。中文讀者看到標註、圖例與標題寫法時的反應，還沒有同等規模的檢驗。FT 的圖表詞彙能幫你組織問題，不能取代用自己的讀者做的測試。

## 今天還值不值得讀：什麼時候買書、什麼時候用海報就好

這本書 2022 年出版，隔年就有繁中與日譯，代表它的內容對不只英語圈的讀者也有需求。出版社書前推薦語裡，[Royal Statistical Society](https://www.pearson.de/media/muster/ext/9781292342801.pdf) 執行長說 Smith 把他在學會課程裡教的東西帶給一般讀者。Andy Kirk 的推薦則強調它兼顧「有哪些圖能用」與「什麼時候該用、為什麼不該用」。台灣讀者最大的方便是商周版全彩 320 頁，不用讀原文。若習慣日文，日文版 304 頁也保留了完整目錄與案例。要注意的是，中文版書名《金融時報首席專家的資料視覺化聖經》裡「聖經」是出版社的行銷字眼，不是原書主張。

值不值得讀，取決於你要哪一層。

- **只要一張選圖海報**：直接印 [FT Visual Vocabulary 海報](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary)，有繁中版，免費。九類關係、每類的圖型與提醒都在上面，今晚就能用。
- **想把背後的理由、失敗案例與組織推行讀完**：買《How Charts Work》。它把「一個編輯部怎麼用同一套語言討論圖」寫成 18 章。[Power of BI](https://www.powerofbi.org/2023/02/05/how-charts-work-understand-and-explain-data-with-confidence-by-alan-smith/) 說它適合讀一次放桌邊當參考，也抱怨書中 FT 連結太長、希望有 QR code。[Greatest Hits Blog](https://greatesthitsblog.com/how-charts-work-alan-smith/) 說對需要做圖的人是有用手冊，但一般讀者可能會覺得技術內容很快變深。這兩點都提醒你按需要挑章讀，不要把它當小說或軟體教學。
- **只想改手上某張圖**：先照〈[FT 的圖表醫生怎麼改圖](/posts/design/2026-12-10-infographic-ft-visual-data)〉的七步改圖表，再從書裡找對應關係那一章翻例子。

## 系列的答案：哪些是實驗、哪些是共識、哪些是作者主張

把這本書放回系列一直問的問題，可以分三層：

| 書裡的東西 | 是哪一類 | 怎麼用 |
|---|---|---|
| 九類關係與選圖海報 | 編輯部共識＋教學分類，沒有對照實驗 | 當選圖前的問題清單，不是研究證明 |
| 「圖表有一套文法」與「微型故事」 | 作者的類比與主張（Smith 訪談） | 幫團隊或非設計背景同事建立共同語言 |
| 長條從 0、強調色加標註、直接標註取代圖例 | 有實驗支持（Correll 2020、Ajani 2021、Franconeri 2021 綜述） | 放心照做；見系列規則證據篇 |
| 圓餅、對數座標、通道排序 | 看任務與讀者，有重做與爭議（Hill 2025、Romano 2020、McColeman 2021） | 先問讀者要做的判斷，必要時加說明或做小測試 |

這也回答了「FT 規則是不是真理」：Visual Vocabulary 強的是幫你生出候選圖型與討論詞彙，不是替每一張圖下判決。書裡把不確定性獨立成第 17 章、在第二部談軸與標題，代表作者知道選圖只是一部分。後來的實驗則提醒，同一個圖型在不同任務、不同讀者身上表現會變。

## 今晚就能做：用九類關係替資料挑候選圖型

拿你最近要做的一張圖，照下面四步走：

1. 寫一句「讀者看完要能說出的話」，動詞要具體，例如「A 比去年多」「B 排在 C 前面」「這三個群的收入分布差很多」。
2. 對照下表，找出這句話落在哪一種關係。一句話只放一種主要關係；有兩種就拆成兩張圖。
3. 在那一列抄下兩到三個候選圖型，各畫一張便利貼大小的草圖。
4. 用最後一欄問自己這個圖型會不會踩雷，再拿給一位沒看過資料的同事看，問他從圖上讀到什麼。

| 關係 | 讀者要說出的話 | 候選圖型（先從這些試） | 選之前問一句 |
|---|---|---|---|
| 離散差異（Deviation） | 比基準高或低多少 | 分歧長條、脊狀圖、盈虧填色折線 | 基準是 0、目標還是長期平均？先標出來 |
| 相關（Correlation） | X 越高，Y 也越高嗎 | 散布圖、連接散布圖、泡泡圖、XY 熱圖 | 讀者會不會以為是因果？點太多就換熱圖或分組上色 |
| 排序（Ranking） | 誰排第幾、名次怎麼變 | 排序長條、點圖、斜率圖、棒棒糖圖 | 位置比數值重要嗎？把要講的點標出來 |
| 分布（Distribution） | 數值集中哪裡、多常出現 | 直方圖、箱型圖、小提琴圖、人口金字塔、點圖 | 要呈現偏態或兩群差異，別只畫平均 |
| 時間變化（Change over time） | 隨時間往哪走、何時轉折 | 折線、直條、斜率、面積、扇形圖、日曆熱圖 | 時間區間會不會改變結論？直條通常一次一條系列 |
| 量的比較（Magnitude） | 誰大誰小、差多少 | 直條、長條、比例符號、點圖、象形圖示 | 比的是數出來的量，不是比率；直條從 0 開始 |
| 部分與整體（Part-to-whole） | 每部分占全部多少 | 圓餅、甜甜圈、堆疊長條、樹狀圖、瀑布圖 | 讀者只在意各部分大小就改用量的比較；超過少數幾塊考慮堆疊長條 |
| 空間（Spatial） | 在哪裡、地理分布重不重要 | 面量圖、比例符號圖、卡托圖、定位圖 | 只有位置或地理模式比什麼都重要時才用；面量圖用比率 |
| 流向（Flow） | 從哪裡流向哪裡、量怎麼變 | 流向地圖、Sankey 圖、弦圖、網路圖 | 節點太多會變成一團線，先限制要看的路徑 |

最後一個動作：把你選中的那句話寫在便利貼、貼在螢幕邊。畫完圖後，先請一位同事只看含標題與圖說的完整圖，說出那句話；再請他只看遮住標題與圖說的圖，看圖本身還能不能傳達同一句話。他如果說不出來，就回到表格，換同一列的另一個候選圖型。如果他的說法和你寫的不一樣，先檢查是不是標題、基準線或顏色把另一個關係講得比你要的更搶眼。這一步花的時間不多，卻能替每一次簡報省下「我以為圖上看得出來」的來回。

如果你是在把選圖規則寫給 AI 或 agent 做，順序也一樣：先要它寫出它從資料判斷的關係、列出兩三個候選圖型與理由，再讓它產圖。直接叫工具從資料畫出「一張圖」，它會跳過這張表，挑第一個能跑的圖型。哪些步驟交給工具、哪些留給人，要看工具能不能穩定產出候選圖型並說明理由；至少先讓它把資料關係和選圖理由講清楚，再產圖。

## 參考資料

- Smith, A. (2022). *How Charts Work: Understand and explain data with confidence*. FT Publishing International／Pearson. [出版社目錄 PDF](https://www.pearson.de/media/muster/toc/toc_9781292342801.pdf)；[第 6 章樣章 PDF](https://pearson.de/media/muster/ext/9781292342801.pdf)；[Goodreads 書目頁與出版社書介](https://www.goodreads.com/book/show/63127668-how-charts-work).
- 艾倫・史密斯（Alan Smith）著，吳慕書譯（2023）。《金融時報首席專家的資料視覺化聖經》。商周出版。[城邦讀書花園書目頁](https://www.cite.com.tw/book?id=96171).
- アラン・スミス（Alan Smith）著，濱浦奈緒子、深町あおい譯（2023）。《フィナンシャル・タイムズ式 図解の技術》。ダイヤモンド社。[出版社書籍頁](https://www.diamond.co.jp/book/9784478117101.html).
- Financial Times Visual Journalism Team. [Financial Times Visual Vocabulary README](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md). GitHub；[海報 PDF 與各語版本](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary).
- Smith, A. (2016). [Six questions with… Alan Smith](https://visualisingdata.com/2016/04/six-questions-alan-smith). Visualising Data（Andy Kirk 訪談）.
- Smith, A. (2024). [Start With the Charts | Stats + Stories Episode 327](https://statsandstories.net/economics1/start-with-the-charts). Stats + Stories（Miami University 統計系與美國統計學會，逐字稿）.
- Schwabish, J. (2014). [The Graphic Continuum: A Poster Project for Your Office](https://policyviz.com/2014/09/09/graphic-continuum/). PolicyViz.
- Power of BI (2023-02-05). [How Charts Work: Understand and Explain Data with Confidence by Alan Smith](https://www.powerofbi.org/2023/02/05/how-charts-work-understand-and-explain-data-with-confidence-by-alan-smith/).
- Greatest Hits Blog (2025-10-21). [How Charts Work – Alan Smith](https://greatesthitsblog.com/how-charts-work-alan-smith/).
- Correll, M., Bertini, E., & Franconeri, S. (2020). [Truncating the Y-Axis: Threat or Menace?](https://arxiv.org/pdf/1907.02035) *CHI 2020*.
- Ajani, K., Lee, E., Xiong, C., Knaflic, C. N., Kemper, W., & Franconeri, S. (2021). [Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication](https://par.nsf.gov/servlets/purl/10350268). *IEEE TVCG*.
- Franconeri, S. L., Padilla, L. M., Shah, P., Zacks, J. M., & Hullman, J. (2021). [The Science of Visual Data Communication: What Works](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf). *Psychological Science in the Public Interest*.
- Hill (2025). [Are pie charts evil? An assessment of the value of pie and donut charts compared to bar charts](https://journals.sagepub.com/doi/full/10.1177/14738716241259432). *Information Visualization*, 24(1).
- McColeman, C. M., Yang, Y., Brady, T. F., & Franconeri, S. (2021). [Rethinking the Ranks of Visual Channels](https://arxiv.org/pdf/2107.11367). *IEEE TVCG*.
- Romano, A., Sotis, C., Dominioni, G., & Guidi, S. (2020). [The scale of COVID-19 graphs affects understanding, attitudes, and policy preferences](https://pmc.ncbi.nlm.nih.gov/articles/PMC7461444/). *Health Economics*, 29(11).
