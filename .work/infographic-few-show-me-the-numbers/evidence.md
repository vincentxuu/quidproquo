# evidence：Stephen Few《Show Me the Numbers》二手材料導讀（infographic-few-show-me-the-numbers）

日期：2026-12-18～19。文章：`src/content/posts/design/2026-12-10-infographic-few-show-me-the-numbers.md` 與 `-en.md`。
**讀取範圍**：全書正文沒有公開，沒有讀全書；沒有使用 archive.org、盜版、Google Books 片段或第三方上傳的書本 PDF。所有「書主張」以作者本人公開文字（算一份）＋至少一份獨立來源對照；單一來源者正文寫明是誰的筆記。正文不寫「書中第 N 章說」，不引書中原句。

## 1. 來源表

| # | 來源 | 年份 | 類型 | 讀取 | 網址／取得方式 | 備註 |
|---|---|---|---|---|---|---|
| S1 | Perceptual Edge, About | 現行頁 | 作者官方網站 | ✅ 頁面全文 | https://www.perceptualedge.com/about.php (Groundlane web_fetch) | "founded ... in 2003 and continued until 2020. This website now serves primarily as an archive..."；"six books" |
| S2 | Perceptual Edge, Library | 現行頁 | 作者官方書目與文章清冊 | ✅ 頁面全文 | https://www.perceptualedge.com/library.php (Groundlane web_fetch；curl 取 HTML) | 三本書書介與年份；VBI Newsletter 最新為 Oct/Nov/Dec 2017；列出文章標題 |
| S3 | Perceptual Edge, blog 首頁與 p=3207 | 2020–2021 | 作者官方部落格 | ✅ 頁面全文 | https://www.perceptualedge.com/blog/ ；https://www.perceptualedge.com/blog/?p=3207 (Groundlane web_fetch／curl) | 首頁最新 5 篇：2021-02-22、2020-08-07、2020-07-12、2020-04-13、2020-04-09；p=3207 內文宣布 Now You See It 2nd ed 2021-04-15 出版 |
| S4 | Few, S., *Effectively Communicating Numbers* 白皮書 | 2005 | 作者公開白皮書（基於本書） | ✅ 全文（34 頁 PDF，pdftotext） | https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf | "Based on the recent book, Show Me the Numbers..."；tables vs graphs 定義與引句；七種關係；六階段；雷達圖 vs 表格例子 |
| S5 | Few, S., *Designing Effective Tables and Graphs* | 2012 | 作者替本書二版寫的官方摘要 | ✅ 全文（2 頁 PDF，pdftotext） | https://www.perceptualedge.com/images/Effective_Chart_Design.pdf | 頁尾 "Derived from the book Show Me the Numbers, Second Edition"；開頭引句；兩挑戰；表格／圖 best when；八種關係的 Graph Selection Matrix |
| S6 | Few, S., *Table and Graph Design for Enlightening Communication* | 2009 | 作者公開工作坊投影片（IES 網站） | ✅ 全文（10,543 字，pdftotext） | https://ies.ed.gov/national-forum-education-statistics-nfes/2026/02/table-and-graph-design-effective-communication | PDF metadata Title "Show Me the Numbers", Author Stephen Few, 2009-07-29；data-ink 兩步；表格設計：white space、淡底色、highlight four attributes、numbers right aligned、text left aligned 例外、dates 位數一致、titles/units/date/notes/contact |
| S7 | Few, S., *Grid Lines in Graphs are Rarely Useful* | 2005 | 作者公開文章 | ✅ 全文（4 頁 PDF） | https://www.perceptualedge.com/articles/dmreview/grid_lines.pdf | 原刊 DM Review；"Grid lines are rarely useful and dark grid lines are never useful."；四種例外；作者 bio 說在 UC Berkeley MBA 教書 |
| S8 | Few, S., *Information Visualization Research as Pseudo-Science* | 2015 | 作者公開評論 | ✅ 全文（9 頁 PDF） | https://www.perceptualedge.com/articles/visual_business_intelligence/infovis_research_as_pseudo-science.pdf | 開頭句；批評 Borkin 等人研究樣本與方法 |
| S9 | Analytics Press, Show Me the Numbers 書頁；官方 TOC PDF | 2012 | 出版社官方 | ✅ 頁面／目錄 PDF | https://www.analyticspress.com/smtn.php ；https://analyticspress.com/images/SMTN-TOC.pdf | 二版 2012；頁數／章節標題；目錄含 Table Design、Silly Graphs That Are Best Forsaken 七項、Telling Compelling Stories with Numbers |
| S10 | Principus, Show Me the Numbers 章節筆記 | 2021-03-22 | 獨立讀後筆記 | ✅ 全文（curl HTML 解析） | https://principus.si/2021/03/22/stephen-few-show-me-the-numbers-designing-tables-and-graphs-to-enlighten | when to use tables；table design 詞彙與規則；time series across columns、ranking top-to-bottom；rules/fill、grouping；used for single-source 排序細節 |
| S11 | Data Rocks, 書評 | 無日期（頁面稱以二版為準） | 獨立書評 | ✅ 全文（curl HTML） | https://www.datarocks.co.nz/blog/data-viz-bookshelf_show-me-the-numbers-stephen-few | "prescriptive"；"brutalism" 類比；不談 persuasion/engagement/entertainment/delight；肯定表格與長條圖參考價值 |
| S12 | Dallas Marks, 書評 | 2013-12-11 | 獨立書評 | ✅ 全文（curl HTML） | https://dallasmarks.com/show-me-the-numbers/ | 371 頁、14 章；"cranky guy that hates pie charts"；認為批評根基是視覺知覺科學；不綁軟體 |
| S13 | Wilke, C., *Fundamentals of Data Visualization* bibliography | 2019 線上版 | 獨立作者書目短評 | ✅ 頁面全文（Groundlane web_fetch） | https://clauswilke.com/dataviz/bibliography.html | Few "contains more material... in more depth"；"the book is not as well written and as carefully produced..." |
| S14 | PolicyViz, Episode #259: Nick Desbarats | 2024 | 第三方 podcast 頁面與逐字稿 | ✅ 全文頁面（curl HTML；簡中無關） | https://policyviz.com/podcast/episode-259-nick-desbarats/ | 頁首 bio：唯一獲 Few 授權教工作坊者，2014 到 2019；逐字稿：主持人說 "He has since retired"；Desbarats 說 2019 年 Few 宣布退休 |
| S15 | 系列研究筆記（既有查證） | 2026-12-09～10 | 研究筆記 | ✅ 已讀 | `.work/research/infographic-design/new-a11y-tables-icons.md`、`.work/infographic-when-to-use-tables/evidence.md`、`.work/infographic-table-typesetting/evidence.md`、`seg-B-embellishment.md` | 表格實驗與 Haroz 2015、Meyer 1997、Katsarava 2025、Li 2020、Enders 2008、Tensmeyer 2023、Ji 2024、Remshard 2023、Schwabish 2020、Haroz 2015 原文句 |
| S16 | Analytics Press 官方 TOC metadata | 2012 | 出版社目錄 | ✅ 目錄 PDF | https://analyticspress.com/images/SMTN-TOC.pdf | 2012-07-09 產生；Table Design 章名副標 "table design best practices" |
| S17 | Schwabish 2020 JBCA DOI；Remshard 2023 DOI；Meyer 1997 DOI；Katsarava 2025 Springer；Li 2020 DOI；Tensmeyer DOI；Ji OSF；Haroz PDF | 1997–2025 | 實證／作者主張 | ✅ 系列既有全文紀錄（本輪未重讀） | 見正文參考資料 | 正文只引系列已查證結論，細節連既有文章 |

## 2. 關鍵原文與對應

### 作者公開白皮書（S4，2005）
- "Based on the recent book, Show Me the Numbers: Designing Tables and Graphs to Enlighten, this white paper will introduce the best practices in graph design."
- "Neither is better than the other—they are simply different"（表格與圖比較段開頭）。
- "Tables work best when the display will be used to look up individual values or the quantitative values must be precise. Graphs work best when the message you wish to communicate resides in the shape of the data (that is, in patterns, trends, and exceptions)."
- 六階段（目錄與正文同）：Determine Your Message and Identify Your Data; Determine If a Table, Graph, or Both Is Needed; Determine the Best Means to Encode the Values; Determine Where to Display Each Variable; Determine the Best Design for the Remaining Objects; Determine If Particular Data Should Be Featured.
- 七種關係：Time-Series, Ranking, Part-to-Whole, Deviation, Distribution, Correlation, Nominal Comparison。
- "Studies have indicated that approximately 75% of all business graphs display time series."（未列研究名稱）
- 開頭例子：三位候選人、六項能力、雷達圖 vs 依 Average Rating 排列的表格。

### 作者替二版官方摘要（S5，2012）
- "Most presentations of quantitative business data are poorly designed – painfully so, often to the point of misinformation."
- 兩個 fundamental challenges：selecting the best medium of display；designing the visual components of the display to convey the message as clearly as possible。
- A graph works best when："the message is contained in the shape of the data (patterns, trends, exceptions to the norm)"；"entire sets of values must be compared"。
- Graph Selection Matrix 八種：Time Series, Ranking, Part-to-Whole, Deviation, Distribution, Correlation, Geospatial, Nominal Comparison。2005 白皮書只有七種（無 Geospatial）。
- 表格工作與圖的解讀：part-to-whole 建議 bars；ranking bars／dot plot 等（矩陣）。

### 作者工作坊講義（S6，2009，IES 網站）
- Data-Ink Ratio 段落：two steps 1 Reduce the non-data ink; 2 Enhance the data ink。
- "Use the least visible means to support the function of the non-data ink."
- "In most cases, white space is all that is needed... refrain from making it taller than the height than the row of text."
- When white space not enough, subtle fill color delineates rows/columns；subtle shades group sections。
- Highlight sections of data via：border (enclosure), fill color, boldfaced text, colored text；Gestalt enclosure。
- Aligning numbers：right aligned to decimal point or right-most digit；same number of decimal places per column； percentages include %。
- Aligning text：left aligned；exception all same number of characters and much shorter than column label → centered。
- Dates：left/right/center not important；consistent number of digits for month/day/year。
- Descriptive text：titles, unit of measure, date range/collection date, notes, contact information。
- 投影片另引 Grice maxims、Tufte data-ink ratio、preattentive attributes、Gestalt、Weber's law 在圖表線段（S6/S7）。

### 獨立章節筆記（S10，Principus 2021）
- "When to use tables: Look up individual values; Compare individual values; Use of precise value; The quantitative information involves more than one unit of measure."
- Table components：data（categorical subdivision, quantitative values, complementary text）；support（white space/page breaks, rules/grids/fill color）。
- "Use one-to-one ratio of data height to white space height." "When you use rules, be sure to subdue them visually ... keeping lines as thin and light as possible." "fill shades and hues work better than grids and rules."
- "Time series should be arranged across the columns. Ranking look more natural when arranged from top to bottom."
- grouping：vertical white space、repeat column headers、don't vary structure、group header same row、new page when isolation。
- sorting：numbers and dates natural order；alphabetical order for data with no meaningful order。（**唯一單一來源的細節**：正文排序列標「獨立章節筆記記到」。）

### 評與批評（S11–S14）
- Data Rocks：Show Me the Numbers "is prescriptive. It is a guide. It tells you how things should or should not be done."；"doesn't consider the use of visualisations as means to persuade, engage, entertain or delight"；"This approach is to datavis like brutalism is to architecture — it is not bad or wrong, just a bit too bleak and utilitarian."
- Dallas Marks：clear、easy、tool agnostic；"widely cited (or disparaged) as 'the cranky guy that hates pie charts'"；"criticism of pie charts ... grounded in the science of visual perception, not his personal taste".
- Wilke bibliography："Few's book contains more material and covers many topics in more depth. At the same time, the book is not as well written and as carefully produced as the Nussbaumer Knaflic book."（正文只引後半句，未在正文提 Knaflic，避免同批書名干擾）
- PolicyViz：#259 bio "Nick was the first and only educator to be authorized by Stephen Few to deliver his foundational data visualization and dashboard design workshops, which he taught from 2014 until launching his own workshops in 2019."；逐字稿開場 "Wrote a great book, show me the numbers ... He has since retired."；Desbarats："until, 2019 ... Steve announced that he he was gonna retire."
- S1：Perceptual Edge "founded ... 2003 and continued until 2020. This website now serves primarily as an archive ..."；says "six books"。
- S3：最後 post 2021-02-22（Now You See It 2nd ed，2021-04-15 出版）；前四篇 2020-08-07、2020-07-12、2020-04-13、2020-04-09；curl 抓 `?m=202102` 與 `?m=202103` 無文章列表（站台存檔頁），首頁 top 固定為 2021-02-22。S2：VBI Newsletter 最新 Oct/Nov/Dec 2017；S14：退休宣告 2019。
- S8："Research in the field of information visualization is usually mediocre, often severely flawed, and only occasionally well done."

## 3. 證據分級對照（每條規則）

| 規則 | 證據型態 | 來源 |
|---|---|---|
| 查值／精確用表；形狀、趨勢、例外用圖 | 作者主張＋任務相依實驗（方向不完全一致） | S4/S5；Meyer 1997（表格全數較快）；Katsarava & Gaschler 2025（單系列趨勢圖較快、信心較高、正確率無顯著差）透過 S15 |
| 表格右對齊小數點、同欄小數位一致 | 作者規則；唯一直接實驗 Li 2020（16 名男性，位數不一時靠右較快；位數相同無差；等寬數字無獨立實驗） | S6/S10；S15、`.work/infographic-table-typesetting/evidence.md` |
| 文字靠左 | 作者規則；Li 2020 中文名稱欄三種對齊無顯著差 | S6/S10；S15 |
| 拿掉格線、用留白、必要才淡細線 | 作者規則／知覺原理推導；系列文獻回顧無直接實驗；手機表格 Tensmeyer 2023 格距越緊越快（反向） | S6/S10；S15 |
| 隔列底色（斑馬紋） | 有實驗但看任務：Enders 2008、Ji 2024（橫向對照／查值較快；沒有變慢或答錯）；非 Few 的核心主張 | S15 |
| 框線、底色、粗體、顏色標重點 | 格式塔 enclosure 等知覺原理；表格情境未找到直接實驗 | S6；S15 |
| 表格自帶標題、單位、日期、註解、來源 | 溝通慣例；系列未找到直接實驗 | S6 |
| 二版「Silly Graphs」清單 | 機制有知覺研究支持（3D／面積角度）；整批禁止是立場；unit chart 被列，但 Haroz 2015（可數圖示當資料單位不傷讀取、可能幫記憶）是反例 | S9 目錄；S15、seg-B |
| Schwabish 2020 十原則受 Few 啟發但無實驗 | 作者主張；Remshard 2023 盤點 1,068 張表約 24% 數值欄靠右 | S15、`table-typesetting/evidence.md` |

## 4. 衝突與未解（正文處理方式）
- 「書的主張」全部以作者公開材料＋獨立來源對照；排序細節只有 Principus 一份獨立筆記，正文寫明「獨立章節筆記記到」，不放進「書主張」段。
- 二版「Silly Graphs」清單的具體項目取自官方 TOC（S9/S16）；正文不引書中內文。
- Few 的 2005 白皮書與 2009 講義屬第一版時期，2012 官方摘要才標明二版；正文以「作者在 2005 白皮書」「2009 講義」「2012 官方摘要」分別標明，不把早期材料說成二版原文。
- 2009 講義寫「日期的 left/right/center 不重要，只要各段位數一致」；Principus 筆記寫「Dates are best aligned to the left」。兩者可能版本差異或筆記摘要方式不同，正文只寫 2009 講義的「各段位數固定」，避開對齊方向衝突。
- 2005 白皮書七種關係 vs 2012 八種（多 Geospatial）：正文並列說明變化，不混寫。
- 無「書中第 N 章說」與書中原句引文。

## 5. 五關自查（二手材料版）
1. **一手／公開材料**：作者官方站（about、library、blog、PDF 白皮書、講義、文章）全文讀畢；出版社官方頁與 TOC；PolicyViz 頁面全文；Principus、Data Rocks、Dallas Marks、Wilke 頁面全文。書籍正文未公開且未讀，已於正文前 3 段內明講，範圍限核心主張與討論。
2. **證據類型**：正文用一表區分作者主張、知覺原理／慣例、直接實驗（Li 2020、Enders/Ji、Tensmeyer）、任務相依實驗（Meyer vs Katsarava）與機制／立場（3D、unit chart）。每個實驗細節連既有已查證文章，不新增未讀數字。
3. **時效**：2024 年 PolicyViz 說明退休；2025 Katsarava、2023 Tensmeyer/Remshard、2024 Ji 皆系列已查；1979 以前舊規則以「2012 年後停更」明示時效限制。部落格最後日期 2021-02-22 親自抓頁確認。
4. **反證**：Wilke 批評寫作與製作；Data Rocks prescriptive/utilitarian 批評；Haroz 2015 對 unit charts 的反例；Few 自己 2015 對視覺化研究之批評；手機表格格距與印刷留白相反。
5. **飽和**：作者公開 6 篇主要文字、出版社 2 頁、獨立二手 5 份、系列既有實驗證據互相對照；替換關鍵字（Stephen Few、Show Me the Numbers、table design、Few retired、Statement）與工具（Groundlane web_search/web_fetch、curl、社群搜尋）皆通過；沒有新的核心主張來源未進表。

## 6. toolDegradation
- Groundlane web_search 一次回 `CONCURRENCY_LIMIT`（並行佇列滿）；重試後成功。
- Groundlane web_fetch 抓 IES 連結回 PDF 原始 bytes（非 HTML 文字抽取），改用 curl 下載 PDF、pdftotext 全文讀。
- 部分 PDF（Communicating_Numbers、Effective_Chart_Design、SMTN-TOC）用 curl 直接下載，md5/size 正常，pdftotext 讀完。
- Perceptual Edge 站無阻擋；Edward Tufte 官網對 curl 回 403（既有筆記已記官網擋腳本），正文僅作為 Tufte 書目頁連結，不引用其頁面內容。
- PolicyViz 頁面 curl 200 並含逐字稿，但為機器逐字稿（有重複字詞如 "he he"），正文只引語意清楚且頁首簡介可對照的退休宣告，不引逐字句。
- 未使用 archive.org、盜版、Google Books、第三方上傳的書本 PDF（搜尋結果出現的 rackcdn「SMTN Part 1.pdf」與 analyticsconsultores PDF 未打開、未引用）。
