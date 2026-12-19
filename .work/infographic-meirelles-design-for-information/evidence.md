# 查證紀錄：Meirelles《Design for Information》（order 54）

查核日期：2026-12-18。文章：`src/content/posts/design/2026-12-10-infographic-meirelles-design-for-information.md`（＋ `-en.md`）。
性質：二手材料導讀。**沒有讀全書**（無授權公開全文）；只用作者本人公開文字／訪談／演講、獨立書評、書評轉引的書中片段。不使用 archive.org 借閱本、盜版 PDF、Google Books 片段、出版社通路試閱或大學課程上傳章節當正文／引句。正文不寫「第 N 章說」或書中原句，唯一書中引句是 Sheila Pontis 公開文章自己轉引的 p.11，文中已寫明轉引。

## 1. 子題清單

1. 作者是誰、書何時／為何而寫、目標讀者與核心主張
2. 六類資料結構（階層、關係、時間、空間、時空、文本）與對應經典畫法
3. 作者如何寫這本書（歷史、理論、案例、邊欄、圖解小示意圖）
4. 書評的共識與分歧（漂亮、分類學、非操作手冊、理論深度、實證缺口）
5. 後來研究與作者自己的後續工作
6. 今天如何讀、系列問題（規則的依據）與讀者可做的動作

## 2. 來源表

| 來源 | 年份 | 類型 | 讀取程度 | 網址 |
|---|---|---|---|---|
| Meirelles 官網書頁（作者自述） | 2014 更新 | 作者主張 | ✅ 全文 | https://isabelmeirelles.com/book-design-for-information/ |
| Meirelles 官網 About（作者背景） | 2013–2016 | 作者傳記 | ✅ 全文 | https://isabelmeirelles.com/about/ |
| Data Stories #79 訪談頁 | 2016-07-27 | 作者訪談 | ✅ 節目頁全文 | https://datastori.es/79-information-design-with-isabel-meirelles |
| Data Stories #79 自動轉錄稿（archive） | 2016 | 作者訪談（自動轉錄） | ✅ 相關段落讀完；引文以轉述為主 | https://archive.datastori.es/episode/79 |
| Visualising Data 六問 | 2015-08-04 | 作者訪談 | ✅ 全文 | https://visualisingdata.com/2015/08/six-questions-with-isabel-meirelles/ |
| Meirelles, Why do we need visualizations?（NetSci High 投影片） | 2014-07-19 | 作者演講 | ✅ 投影片文字 extract（pdftotext） | https://bu.edu/networks/files/2012/08/Meirelles_NetSciEd2014.pdf |
| Meirelles, Hidalgo & Simoes, Case study: The development of the HDI tree（SBDI） | 2013 | 作者公開論文 | ✅ 全文（pdftotext；專案段落讀完） | https://isabelmeirelles.com/pdfs/SelectedReadings_2013_meirelles.pdf |
| Meirelles, Diagrams and Problem Solving（SBDI） | 2007 | 作者公開論文 | ✅ 全文（pdftotext；Larkin & Simon 段） | https://isabelmeirelles.com/pdfs/sbdi05_im.pdf |
| Meirelles & Sun, Teaching information visualization…（InfoDesign） | 2013 | 作者公開論文 | ✅ 全文（相關段落） | https://openresearch.ocadu.ca/id/eprint/911/1/Meirelles_Teaching_2013.pdf |
| Meirelles, Learning from Constraints in Visualizations of Information（KU） | 2014-09-13 | 作者演講摘要 | ✅ 摘要頁 | https://kuscholarworks.ku.edu/entities/publication/0b10f673-9a98-4de5-a4de-d26ea92bc1fd |
| Art of Networks II Exhibition（BU Networks） | 2016-01-13 | 展覽說明（Meirelles 共同策劃） | ✅ 全文 | https://www.bu.edu/networks/2016/01/13/art-of-networks-ii-exhibition |
| Robert Kosara, Review: Isabel Meirelles, Design for Information（eagereyes） | 2013-10-21 | 書評 | ✅ 全文 | https://eagereyes.org/blog/2013/review-isabel-meirelles-design-information |
| Jorge Frascara, Book Review（Visible Language 48.3，pp.109–110） | 2014-11 | 書評（同儕期刊） | ✅ PDF 全文（curl＋pdftotext） | https://journals.uc.edu/index.php/vl/article/view/5890 ；PDF https://distantreader.org/stacks/journals-ojs/vl/vl-5888.pdf |
| Nadieh Bremer, Data Visualization Book Reviews | 2024-08-14 頁面 | 書評 | ✅ 相關全文 | https://www.visualcinnamon.com/resources/learning-data-visualization/books |
| Doug Caldwell, Book Review: Design for Information（Smart Cville） | 2021-01-15 | 書評 | ✅ 全文（Wayback 存檔） | https://web.archive.org/web/20210304130151/https://www.smartcville.com/blog/2021/01/15/book-review-design-for-information-by-isabel-meirelles/ |
| Alberto Cairo's ‘Little Gems’（Tableau） | 2015-06-10 | 訪談推薦 | ✅ 全文（Wayback 存檔；原站 403） | https://web.archive.org/web/2024/https://www.tableau.com/blog/alberto-cairos-little-gems-5-lesser-known-books-data-visualization-39514 |
| Sheila Pontis, Defining Information Design | 2015-02-11 | 二手整理（轉引書中 p.11、p.13） | ✅ 全文 | https://sheilapontis.com/2015/02/11/defining-information-design |
| O'Reilly 書目頁／Google Books 書目頁 | 2013 | 書目與目錄 | 🟡 搜尋結果可見目錄（O'Reilly 直接抓 403）；只用書名、224 頁、六章標題與章名，不引正文 | https://www.oreilly.com/library/view/design-for-information/9781592538065 |
| Systematic Biology 書評書目（Morrison 2014） | 2014-11-21 | 書評書目 | 🟡 只讀到書目與出版資訊（付費牆） | https://academic.oup.com/sysbio/article/64/2/363/1631488 |
| Aaron Marcus IDJ 書評 DOI | 2013 | 書評 | ⚪ 未讀（Cloudflare 擋）；僅從作者書頁得知存在，未引用其評價 | https://doi.org/10.1075/idj.20.3.10mar |

## 3. 逐項發現與原文句

### 3.1 作者、出版資訊、核心主張

- 書名全稱與副標出自作者書頁與 Systematic Biology 書目："Design for Information: An Introduction to the Histories, Theories, and Best Practices Behind Effective Information Visualizations"（Rockport，2013，224 頁，ISBN 978-1-59253-806-5，書評標價 $40 平裝）。作者書頁另有英、法、西文購買連結；未見中譯。
- 作者背景：官網 About（建築學位、倫敦 AA 建築史與理論碩士、第二個 master 在 MassArt Dynamic Media Institute；2003–2014 Northeastern，2015 起 OCAD University）。Data Stories 訪談自述博物館與編輯設計經歷。
- 作者書頁自述："The objective is to provide readers with critical and analytical tools that can benefit the design process of visualizing data. While the book targets design students, it can be helpful to students in other disciplines…"；"My intention was to represent all disciplines… reduce the gap between two communities —designers and scientists"。
- 書中定義（**轉引** Pontis 2015，標 p.11、p.13）：「Information design is broadly used to describe communication practices in which the main purpose is to inform… All examples share the common objective of revealing patterns and relationships not known or not so easily deduced without the aid of the visual representation of information.」(p.11)；「Independent of the term, the analytical methods, the media, and the source field of knowledge, I use information design and information visualisation interchangeably in this book.」(p.13)。
- 寫作動機與方法（Data Stories 自動轉錄）：出版社 Rockport 找她寫入門書，她原本從未想過寫書；她說「I used the way I learned into how I wrote it」；傳統分章（perception、color、algorithms）之外，改成以資料結構與案例整合歷史、理論、感知與實作建議；不深入演算法與計算方法，只提供參考文獻；很多歷史例子因版權與資源放不進；保留歷史是因為過去的人面對類似挑戰（如 Playfair），可讓自己謙虛、接受貢獻可能只是漸進。文中只轉述，不逐字引自動轉錄。
- 2015 六問：資料草圖（data sketching）、理解讀者任務／期待／專業程度、感知與認知以及文化與教育程度；「Visualizations are human-centred projects… they are not universal and will not be effective for all humans uniformly.」
- 2014 NetSci High 投影片五課：external aids enhance cognitive abilities；context is key；there is not a single answer；solving a problem requires finding the right representation；human-centered design constraints and capabilities。

### 3.2 六類結構與經典畫法

- 六章章名（O'Reilly/Google Books 目錄與 Frascara、Kosara、Bremer、Caldwell 書評一致）：1 Hierarchical Structures: Trees；2 Relational Structures: Networks；3 Temporal Structures: Timelines and Flows；4 Spatial Structures: Maps；5 Spatio-Temporal Structures；6 Textual Structures；附錄 Data Types。
- Frascara：六章組織；"an exhaustive taxonomy of data visualization types… kind of encyclopedia… hundreds of examples… discussions normally focus on what information is represented and how"。
- Caldwell 2021：每章先歷史；階層結構選項含 cartesian, polar, other geometries；cartesian 例子：node-link layouts, dendrograms, indented layouts, cone-trees, icicle trees, treemaps；historical range 從 7 世紀 Isidore of Seville genealogical trees 到 Munzer 1998 3-D Hyperbolic Tree；階層章案例 "TREEMAPS: SmartMoney Map of the Market"（Martin Wattenberg 1998 互動股市 treemap）；分析 domain, task, structure, data types, visual encodings；不綁定軟體。
- Bremer：六章各一種 data type；每章 history、如何 create/interpret 與 variations、case studies；"A tree can be visualized as a treemap or a sunburst for example."；"small breakouts that explain several Gestalt Laws, such as similarity and continuity and Preattentive principles."；3 星；"a book that visualizes and (quickly) explains a lot of the more famous visualizations found online."；最佳實務建議 Ware 或 Few。
- Kosara：六章 trees, networks, time, maps, spatio-temporal, text；case studies 含歷史與現在；text viz 的 Many Eyes phrase nets、word trees 被低估。
- 關係結構：Meirelles & Sun 2013 教學論文 "network visualizations, including how to encode centrality, connectedness, categories… quantities"；Art of Networks II 展覽說明 "five projects where entities are geo-located and fourteen that use other types of layouts, such as node-link representations, that use symbolic elements to stand for nodes, and lines to represent the connections between them."；展覽說明也提抽象資料 network 沒有先驗空間位置。
- 時間結構：章名已有 timelines and flows；Meirelles & Sun 2013 提到 line graph 表達 conversations over time，並問 temporal primitives（point in time / time intervals）；投影片與文中亦提 strategies for encoding events over time。
- 空間結構：章名 Spatial Structures: Maps；Meirelles & Sun 提到 map symbolization；NetSci High 投影片列出 13th century World Map。
- 時空結構：作者 2015 六問 Q5 點名 human mobility、diffusion of information、spread of diseases，說 spatio-temporal representation 仍需更多工作；教學論文提到把 spatial and temporal data 與 timelines、calendars 連接。
- 文本結構：章名；Kosara 點名 Many Eyes 的 phrase nets、word trees；作者 2015 六問 Q5 說文本視覺化發展不如預期（frequencies 之外還要語意內容）。
- HDI 樹（作者 2013 公開論文，書外獨立案例）：HDI 由 health / education / income 三指標組成；用「development is growth」樹比喻，樹幹 HDI、樹枝三指標；黃＝所得、紅＝健康、藍＝教育；探索 20 多種視覺選項、測試 5 種、精修 2 種、最終描述 Spline 與 Diamond 兩種；樹幹高度線性比例 HDI，樹枝順序與長度編碼貢獻與指標值。文中只用「二十多種方案」與「三指標」等必要事實，避免數字堆疊。

### 3.3 寫法、圖解小示意圖

- 作者書頁：以案例為 sounding board 檢視資訊設計原則（作者自己的書頁說明；正文不引書中「章節圍繞 main visualization」原句，因屬書中正文）。
- Kosara 讚賞小示意圖原文："Perhaps my favorite part of the book are the little diagrams that explain visualizations by drawing over them or by adding a little schematic version to show how it works. I don't understand why this is so rare, it clearly works incredibly well."；"I wish there were more of these even in this book."；metadata list connected with arrows；"mostly done in the beginning of the book and trail off later"；"A book that explains visualization. What a concept."
- Kosara：theory 與 case studies 清楚分開；sidebars 解釋 encoding、perception 等理論；appendix 兩頁解釋 continuous/nominal/ordinal。
- Kosara 批評：較簡單、有歷史前例的圖；no real multi-dimensional data visualization，想看 parallel coordinates、scatterplots 不適合；interaction 少、資料簡單。
- Frascara 批評：perception/cognition 討論很短，principles asserted without discussion；Gestalt theory 在分析例子時未派上用場；部分 reproductions 太小；URLs 補償；問 comprehension、memorization、use；不可能一本書既這麼廣又 critic 全領域。
- Caldwell 說 marginal information highlights relevant Gestalt principles；Bremer 說 breakouts 解釋 Gestalt laws 與 preattentive principles。兩者與 Frascara 的張力：有提到但深度有限（正文寫成「標註與提醒」，不宣稱深度）。

### 3.4 書評共識與分歧（原文）

- Kosara 開頭："When I'm asked for a good book about visualization, I usually try to change the subject… But thanks to Isabel Meirelles, I can now give a straight answer: Design for Information."；"The book is beautifully laid out and designed, and works well as a coffee-table book. But it has a lot more depth than many other books"；歷史與現代例子平衡、NYT 與 Twitter 例子多。
- Cairo（Tableau 2015）："In my opinion, this is one of the most beautiful overviews of the world of visualization—not just data visualization, but information visualization in general"；"There are some really interesting insights in the book that people can learn from"；contains lessons on relational structures, data mapping, statistical charts。
- Frascara："an extensive taxonomy… 'a must'… forming a kind of encyclopedia… rare historical diagrams… uncommon erudition… extensive and useful bibliography… indispensable"；也提到 "I do not expect that one volume could be so extensive as this one and also cover the field critically."
- Caldwell：不是典型 dataviz 書，從 fundamental structures 入手而非 bar/line/scatter；避免綁軟體；2021 重讀仍 relevant。
- Bremer：3 星；最 colorful 的書之一；一分鐘總結；最佳實務請看 Ware、Few。

### 3.5 後來討論與作者後續

- 沒有找到直接以實驗檢驗六類結構的研究或「書中主張被推翻」的文獻（已搜 web 多次；書評與作者頁為主）。
- Kosara & Haroz 2018 視覺化研究很少被重做：以站上已上線文章〈「研究顯示」能信幾分〉為準（不重複實驗細節）。
- Frascara 2014 的 comprehension / memorization / use 問題，後續對應實驗（站上已上線 borkin-memorability 等）；文中只一句概括連到 wikle 導讀與系列文章，不新增實驗數字。
- 作者後續：
  - Data Stories 2016（節目於 2016-07-27）：搬到 OCAD 後想做 interactive information visualization 的設計框架，10 個 projects，區分 presentation 與 representation（轉述）。
  - Learning from Constraints（KU 2014 摘要）：「information visualizations should not serve all research problems uniformly」；要用例子檢視 limitations。
  - Visualising Data 2015 Q5：text viz、spatio-temporal 仍未充分發展。
- 作者 2007 Diagrams and Problem Solving：引 Larkin & Simon 1987 比較圖與文字表徵，圖減少 search、降低 working memory、促進 perceptual inference；引 Bertin retinal variables；Gestalt laws；diagramming 是 segregation＋integration，task-dependent、context-related。

## 4. 衝突與未解

1. **理論與完形原則有多少**：Bremer 與 Caldwell 說有完形／前注意的小專欄與邊註；Frascara 說感知認知討論很短、原則只是被提出、完形未用在例子分析。兩邊不矛盾：有提示，但沒有逐例深入檢驗。正文並陳。
2. **「最佳實務」副標的期待**：副標列 best practices；Caldwell 說提供理解結構的強基礎、仍 relevant；Bremer 說想學最佳實務去看 Ware/Few；Frascara 說像百科全書而非批判性評估，並追問使用者理解。正文寫成不同讀者期待，不選邊。
3. **未讀項目**：Aaron Marcus IDJ 書評（Cloudflare）、Systematic Biology 書評全文（付費牆）、書本正文（無授權公開全文）。已試項目與失敗原因見第 7 節；這些不影響已寫主張（每條至少有作者公開資料或兩篇獨立書評對上）。

## 5. 五關自查

1. 一手來源：作者公開網站、訪談、投影片、論文 ✅；兩篇以上書評共識才寫成書的主張／架構 ✅；書中引句只轉引 Pontis 自己引的 p.11 並標明轉引 ✅。
2. 證據類型：分清作者主張（章節架構、閱讀方法）、書評判斷（美、深度、限制）、實驗（只引站上已核對篇，不新增效果量）。書未有可檢驗實證主張，文中明說。
3. 時效：引用 2021 Caldwell、2024 Bremer 重讀；作者 2016 後續；系列已上線研究篇。無 2024+ 新版本（未查得新版；不寫未查得的版本宣稱）。
4. 反證：Frascara 的理論深度與實證缺口、Kosara 的範圍限制、Bremer 的最佳實務替代建議、作者自承不深入演算法與版權限制，均寫入正文。
5. 飽和：查了中文、英文譯名與多組關鍵字（Meirelles, Design for Information review, 六章, Relational/Temporal/Spatial/Spatio-temporal/Textual, interview, talk, slides, HDI）；主要來源已讀，重複結果集中在同一批書評。

## 6. 對系列文的建議（本篇已採）

- 聚焦問題原樣可答：四種結構的經典畫法用表格對應；並補書的另外兩章。
- 讀者帶走：Kosara 的小示意圖做法＋Caldwell 的五欄拆解（domain, task, structure, data types, visual encodings）＋草圖前先寫資料結構與讀者問題。
- 與系列關係：規則來源第三種（作者主張＋歷史分類）；選圖第二步用實證篇收斂。

## 7. toolDegradation 紀錄

- O'Reilly 書目頁直接抓取 403；改用搜尋結果目錄與書評確認章名（不引正文）。
- Tableau 原文 403；改用 Wayback（網頁全文成功）。
- Smart Cville 原站已搬遷（轉到 centerforcivic.org）；改用 Wayback 2021-03-04 存檔全文。
- Visible Language OJS 頁只出摘要與作者名；改抓期刊期號 PDF（distantreader.org）以 curl＋pdftotext 讀到 Frascara 全文。
- JStore/DOI Aaron Marcus（jbenjamins）Cloudflare 擋；未讀，靠作者書頁得知書評存在，未引用。
- Systematic Biology 書評付費牆；只用搜尋顯示之書目資訊（頁數、ISBN、出版社、年份），不引評價。
- Groundlane web_search 多次出現 tavily／exa unavailable，brave 單源成功；Groundlane web_fetch 偶發 CONCURRENCY_LIMIT，改用 webfetch / curl；無停止。
- 未使用：archive.org 借閱本（僅書目）、pdfcoffee、perlego 試閱、bookey 摘要、Google Books 片段、NCSU 課程上傳章節——皆不當正文或引句來源。
