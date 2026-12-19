# 查證紀錄：Schwabish《Better Data Visualizations》（order 36，slug `schwabish-better-dataviz`）

查核日期：2026-12-18～19。二手材料導讀：沒有讀全書。哥倫比亞大學出版社只公開約 12 頁導論（Issuu，`books-public-text.md` order 36；未拿來當正文依據），正文依下列作者公開文字、出版社介紹、書評與訪問寫成。書的主張至少兩份獨立來源對上才寫成「書主張」；只有一份的寫明是誰說的。

## 來源表

| # | 來源 | 日期 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| S1 | Columbia University Press 書籍頁：Description、Contents、Praise、規格 | 紙本 2021-02-09；頁面 2026 查 | 出版社介紹 | ✅ 全文（curl） | https://cup.columbia.edu/book/better-data-visualizations/9780231193115/ |
| S2 | Jonathan Schwabish, PolicyViz〈Inside Better Data Visualizations〉 | 2021-02-11 | 作者本人公開文章 | ✅ 全文（curl） | https://policyviz.com/2021/02/11/inside-better-data-visualizations-a-guide-for-scholars-researchers-and-wonks/ |
| S3 | The PolicyViz Newsletter〈Five Guidelines for Better Data Visualizations〉 | 2024-12-18 | 作者本人公開文章 | ✅ 全文（curl） | https://jschwabish.substack.com/p/five-guidelines-for-better-data-visualizations |
| S4 | Datawrapper〈Read “Better Data Visualizations” with us!〉（Lisa Charlotte Muth） | 2021-03-08 | 書評／讀書會介紹 | ✅ 全文（curl） | https://www.datawrapper.de/blog/better-data-visualizations-book-club |
| S5 | Questions in Dataviz〈How do you make better data visualisations?〉（Neil Richards） | 2021-05-13 | 書評 | ✅ 全文（curl） | https://questionsindataviz.com/2021/05/13/how-do-you-make-better-data-visualisations/ |
| S6 | Better Posters〈Review: Better Data Visualizations〉（Zen Faulkes） | 2021-07-08 | 書評 | ✅ 全文（curl） | http://betterposters.blogspot.com/2021/07/review-better-data-visulizations.html |
| S7 | Scott J. Pearson〈Better Data Visualizations… Book Review〉 | 2026-04-21 | 書評 | ✅ 全文（curl） | https://scottjpearson.com/better-data-visualizations-a-guide-for-scholars-researchers-wonks/ |
| S8 | PolicyViz〈About Jonathan Schwabish〉 | 現行頁；頁面記至 2026-12 | 作者網站／簡介 | ✅ 全文（curl） | https://policyviz.com/about/ |
| S9 | PolicyViz〈Books by Jon Schwabish〉 | 現行頁；頁面記 2026-12 | 作者網站／書目 | ✅ 全文（curl） | https://policyviz.com/pv_books/better-data-visualizations-a-guide-for-scholars-researchers-and-wonks/ |
| S10 | American Economic Association〈Data visualization for economists: An interview with Jonathan Schwabish〉 | 2018-03-23 | 訪談 | ✅ 全文（curl） | https://www.aeaweb.org/research/data-visualization-for-economists-jonathan-schwabish |
| S11 | Schwabish〈Ten Guidelines for Better Tables〉*J. Benefit-Cost Analysis* 11(2) | 2020 | 同行評審論文（作者主張；無實驗） | ✅ 內文（研究筆記 new-a11y-tables-icons 已讀；第三方公開 PDF） | https://doi.org/10.1017/bca.2020.11 |
| S12 | 三民網路書店《資料視覺化圖表全書》商品頁（繁中版規格、出版日、內容簡介） | 出版 2023-08-04；頁面 2026 查 | 台灣書店書目 | ✅ 全文（curl） | https://sanmin.com.tw/product/index/011986355 |
| S13 | 金石堂《資料視覺化圖表全書》商品頁 | 出版 2023-08-04；頁面 2026 查 | 台灣書店書目 | ✅ 全文（curl） | https://kingstone.com.tw/basic/2024941814043 |
| S14 | Ajani et al., Declutter and Focus（IEEE TVCG） | 2021 | 實證 | ✅ 原文與站上文章已查（order 19） | https://par.nsf.gov/servlets/purl/10350268 |
| S15 | 站上〈讓重點跳出來：聚焦勝過去雜訊〉、〈表格排版：對齊、數字字型、斑馬紋的證據〉、〈字放哪裡〉 | 2026-12-10 | 站內二手整理（已對過原研究） | ✅ | `/posts/design/2026-12-10-infographic-focus-over-declutter` 等 |

未採用／失敗：`notes.datawrapper.de/p/bookclub-jon-schwabish` 讀書會存檔需權限（Etherpad 顯示 no permission）；`books.com.tw` 回 403（改用三民、金石堂）；`storytellingwithdata.libsyn.com` 該集頁面 404；`centerforcivic.org` 該篇回 404；PolicyViz 2021 貼文第一次用 Groundlane `web_fetch` 逾時，改用 curl 取得。哥倫比亞大學出版社頁的 Issuu 導論未下載；pageplace preview、Google Books 依規則不用。沒有使用 archive.org 或盗版站。

## 核心事實與交叉來源

| 主張 | S1 | S2 | S3 | S4 | S5 | S6 | S7 | 其他 |
|---|---|---|---|---|---|---|---|---|
| Columbia University Press 2021-02-09 出版；464 頁；533 張彩色圖表／插圖 | ✅ | — | — | — | — | — | — | 出版社規格 |
| 作者是經濟學家（Syracuse PhD）、PolicyViz 經營者、曾在 CBO 9 年、Urban Institute 資深研究員近 13 年（至 2026-12） | — | — | — | ✅（書評提及經濟學家背景） | ✅（政府背景） | — | — | S8、S10 |
| 全書分三部：第一部原則、第二部圖型、第三部樣式指南與改圖 | ✅（目錄） | ✅ | — | ✅ | ✅ | ✅ | — | S12、S13 |
| 80 多種圖表、500 多個範例 | ✅ | ✅ | — | ✅ | — | ✅ | — | S12、S13 |
| 第二部分八類：比較類別、時間、分布、地理空間、關係、局部對整體、質化資料、表格 | ✅（章名 4–11） | ✅（六類＋質化＋表格） | — | — | — | — | — | S12、S13（繁中簡介） |
| 五條準則：Show the Data／Reduce the Clutter／Integrate Graphics and Text／Avoid the Spaghetti Chart（Small Multiples）／Start with Gray | — | ✅（原文列舉） | ✅（逐條說明） | — | ✅（列出五條） | — | — | — |
| 第 12 章樣式指南（顏色、字型、版面、無障礙） | ✅（目錄） | ✅ | — | — | ✅（少見有書寫） | ✅ | — | — |
| 第 13 章九個改圖案例（政府機關或個人授權） | ✅（章名 Redesigns） | ✅ | — | — | ✅ | ✅（前後對照） | — | — |
| 第 11 章表格與 2020 年十原則同一套 | ✅（目錄 Tables） | ✅（說明連結到 JBCA 文章） | — | — | — | ✅（精簡的表格建議） | — | S11 |
| 定讀者和目標、選最適合資料的圖、清楚傳達訊息（作者對書的定位） | ✅ | ✅ | — | ✅ | — | — | — | S10（2018 訪談：把資料溝通當第一次教人） |
| 作者說這本書以靜態、說服／論證型圖為主，也會談互動與探索 | — | ✅ | — | — | — | — | — | S2 |
| 作者說希望讀者不同意也沒關係、圖表領域會持續演進 | — | ✅（"areas in which you disagree"／"mix of art and science"） | ✅（五條只是起點） | — | — | — | — | S2、S3 |

## 原文引句（逐字）

- Datawrapper S4 引作者導論： “I discovered that one of the most important things I can show people is the incredibly wide array of graphs available to them”
- S2：“These rules guide my own visualizations.”；Start with Gray：“make everything gray so that you are forced to make purposeful decisions about your data visualizations.”
- S2 第二部分：“what my editor and I have called the ‘meat chapters’ of the book”；每種圖“describe each graph in detail, things to consider, and specific examples”；例：John Snow Voronoi Diagram（作者說「no, it's not really a map」）、Florence Nightingale's Rose Diagram；“the entire book is rooted in actual data and actual examples—I didn’t make up any data or any visualizations”。
- S2 第三部改圖：“My goal is to demonstrate how to pull the lessons from the book—different graph types, better integration of text and graphs, and better design—into real-world examples.”；九個例子來自政府機關或個人，經許可收錄。
- S2 結語：“You may also find areas in which you disagree with me. But that’s why data visualization is a mix of art and science, and why the field continues to evolve.”；該書「不是領域的 end-all-and-be-all」。
- S3 五條逐條原句：Show the Data（“This doesn’t mean we need to show all of the data all of the time but we should try to make clear what we want our readers to focus on.”）；Reduce the Clutter（“The more non-data stuff you can reduce or remove from your graphs, the more your readers will be better able to see the data you are trying to share with them.”）；Integrate the Graphics and the Text（“we need text to at least describe if not explain what’s going on in the graph.”）；Small Multiples（“consider breaking it out into smaller, multiple chunks”；例：50 州折線拆成區域）；Start with Gray（“I make everything the same weight and color (gray, obviously). Doing so, I force myself to be purposeful and strategic in my use of color, labels, and other elements.”）。
- S5 引書中第一部：“Perceptual accuracy is not always the goal. And sometimes it’s not a goal at all.”；另一句 “Boring graphs are forgettable.”。書評作者指出書中承認知覺準確只是考量之一，並舉 Federica Fragapane 的圖、W. E. B. Du Bois 的弧形長條圖。
- S5 對副標的批評：副標 “A Guide for Scholars, Researchers and Wonks” 低估了書，內容對任何和資料工作的人都適用；頁 39 的標註圖是“functional yet beautiful data visualisation”；第三部樣式指南“something I haven’t seen documented in a book before”；書評說附有 #OneChartAtATime 影片，54 位不同專家講圖型。
- S6：“The bulk of the book is a big ol’ list of different graph types... It's not quite an ‘encyclopedia of charts,’ but it is thorough.”；“Every entry has a series of tips of how to avoid pitfalls and maximize the effectiveness of that particular chart type.”；人文領域的 qualitative section“slimmer... but... an extremely welcome addition”；“There is a section showing ‘before and after’ revisions of charts that is quite fun.”；樣式指南對海報作者也有用；工具附錄有幫助（提到 Charticulator）。
- S4：“The big chunk – 280 of the 400 pages – are about do’s and don’ts for more than 80 (!) specific chart types”；“Jon won’t tell you much about the tools you can use to create these different chart types.”（注意：全書附錄 1 有工具清單，見 S1、S2、S6；「不教工具操作」是書評對正文的觀察）。
- S7：作者以經濟學家背景給的例子多為政府／社會科學；“As a scientist, I wish he had more examples from the basic sciences... limited at portraying data for more exploratory purposes.”；“The insightfulness of image types far surpass the text.”；“most useful to beginners in the field”；附錄幫助從展示圖到實際工具。
- S10（2018 訪談，書出版前）：作者在 CBO 工作時注意到自家報告沒得到國會關注，開始研究圖表溝通；“Really do need to think about writing and presenting data as teaching someone content for the first time.”；“expand their own toolbox... that is one way to try to expand who's going to be looking at the graphs”。
- S8：作者為 Syracuse 經濟學博士；PolicyViz；Better Presentations（2016）、Better Data Visualizations（2021）、Data Visualization in Excel（2023）、Thoughtful Data（2026，與 Alice Feng 合著）；Do No Harm Project 共同主持人。
- S9：作者自稱 Better Data Visualizations 是 “My most comprehensive guide to data visualization — now used in classrooms and research institutions around the world.”
- S12／S13：繁中《資料視覺化圖表全書：全方位掌握數據探索、統計分析及資料敘事》，三采 2023-08-04，戴至中譯；彭介說收錄 500 多個範例、80 多張圖表、8 大類（比較、時間、分布、地理空間、關係、局部對整體、質化資料與表格）；作者為美國聯邦政府經濟學家（出版社文案）。

## 後來的研究修正到哪裡

- 五條準則整組、樣式指南、九個改圖案例本身：沒有找到對照實驗直接檢驗；作者 S2 也稱是自己一再使用的規則（“rules that I have used time and again”），S3 說只是起點（“only the beginning”）。寫成「實務準則／作者主張」。
- 「Reduce the Clutter」：Ajani et al. 2021（S14）把雜亂版、去雜訊版、去雜訊＋聚焦版並排測。只去雜訊版讀者記得的重點與雜亂版無顯著差別；去雜訊＋聚焦版寫出作者結論的機率是雜亂版的 2.96 倍、去雜訊版的 2.49 倍。聚焦版是在灰階圖上替目標資料點加一個強調色、加一句同色標註。細節與限制（24 名大學生、看 10 秒、顏色與標註綁在一起）見站上 order 19 篇。這說明去雜訊要配聚焦才看得到效果，也正好對上本書的 Reduce the Clutter＋Integrate Graphics and Text＋Start with Gray 三條的組合。
- 「Integrate Graphics and Text」：直接標註 vs 圖例有混合結果（Lohse 1993 支持直接標註；Chun 2020 沒差），說明標註量的實驗（Stokes 2022 量偏好／帶走的重點；Arunkumar 2025 量理解，完整文字標註正確率最高、非英語母語讀者加到第三則反而變差）見站上 order 30 篇。標題寫結論見 order 24 篇。不能把「加字就更好懂」寫成定論。
- 「Start with Gray」：做圖流程建議，沒有實驗直接比較「先全設灰再決定顏色」與否；但「其餘灰＋目標一個強調色」正是 Ajani 聚焦版的一部分，有實驗支持（同上）。寫成「流程習慣，方向與聚焦實驗一致，本身未被直接測」。
- 「Avoid the Spaghetti Chart／Small Multiples」：作者說是個人反覆使用的規則（S2）；本輪沒有找到直接測「書的這條規則」的實驗，正文不誇稱有。
- 第 11 章表格十原則：S11 原文無實驗，作者說是受 Few《Show Me the Numbers》等啟發的實務整理；站上 order 13 篇逐條對過，對得上的實驗只有 Li 2020 的 16 人對齊研究（位數不一時靠右較快、欄位相同時無差），斑馬紋不在十原則內但有五份研究條件不同。正文只寫「十原則來自 2020 年論文，論文沒有實驗；後續直接檢驗很少」。
- 「Perceptual accuracy is not always the goal」：和系列 order 1「被點開、被記住、被看懂是三件事」、Borkin 2013／2016 記憶度研究相呼應；記憶不等於理解。正文不宣稱書引用了 Borkin，只說這種提醒和後來研究分開量三件事的方向一致。

## 值不值得讀與限制（給寫作用）

- 值得：以「圖型選單＋改圖前後對照＋樣式指南」三件事當參考手冊；對做報告、投影片、政策或研究圖表的人很適合。繁中版台灣買得到（三采 2023）。
- 限制：以靜態、說明／論證型圖為主（作者 S2 自述）；例子偏政府／社會科學（S7）；不是互動圖表或儀表板教科書，也不深入教軟體操作（S4；工具清單在附錄）；五條準則不是實驗結果；頁數與工具資訊會過時（2021 出版，作者 2023 另寫 Excel 專書、2026 出新書）；Scott Pearson（2026）說對探索型資料分析幫助較小，且文字不如圖片；Better Posters 說不是圖表百科全書但很全面。
- 流傳原因：作者在 PolicyViz、播客、One Chart at a Time 影片長期經營社群；暢銷推薦語有 Knaflic、Cairo、Max Roser、Manuel Lima、DJ Patil、Cass Sunstein、Robert Reich、Mara Averick（S1 Praise）；作者自稱課堂與研究機構使用（S9）；2024 年作者仍重述五條準則（S3）；2023 繁中版。

## 工具紀錄

Groundlane `web_search` / `web_fetch`（查詢與部分 curl 失敗時的備援搜尋）正常；`web_fetch` 對 policyviz.com 一次逾時中斷後改用 curl 短 timeout。其餘網頁以 Python urllib / curl 取得。未使用 Keenable、You.com、Tavily、Exa、firecrawl 等（cap 外）。無需付費牆繞路。
