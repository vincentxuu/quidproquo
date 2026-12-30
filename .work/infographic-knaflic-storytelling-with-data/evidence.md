# 證據紀錄：Knaflic《Storytelling with Data》（order 22，二手材料導讀）

查核日期：2026-12-19。本檔只記查證過程與原文依據，不進正文。
文章：`src/content/posts/design/2026-12-10-infographic-knaflic-storytelling-with-data.md`／`-en.md`。

## 讀取範圍與二手材料規則

這篇是二手材料導讀，**沒有讀完整本書**。正文開頭三段已明講。取得與實際讀過的材料：

| # | 來源 | 年份 | 類型 | 讀取程度 | 網址 |
|---|---|---|---|---|---|
| S1 | Wiley 官方書頁：Storytelling with Data: A Data Visualization Guide for Business Professionals | 2015 | 出版社書目／文案 | ✅ 全文讀過（書目、Description、About the Author） | https://www.wiley.com/en-us/Storytelling+with+Data%3A+A+Data+Visualization+Guide+for+Business+Professionals-p-9781119002253 |
| S2 | Wiley 官方第一章樣章 PDF（Chapter 1, the importance of context） | 2015 | 作者正文（授權公開樣章） | ✅ 全文讀過（第一章，p.19–33） | https://media.wiley.com/product_data/excerpt/57/11190022/1119002257-4.pdf |
| S3 | Knaflic, my guiding principles（storytellingwithdata.com） | 2017-09-07 | 作者公開文字 | ✅ 全文讀過 | https://www.storytellingwithdata.com/blog/2017/8/9/my-guiding-principles |
| S4 | Knaflic, let's practice!（storytellingwithdata.com） | 2019-08-27 | 作者公開文字 | ✅ 全文讀過 | https://www.storytellingwithdata.com/blog/2019/8/27/lets-practice |
| S5 | Storytelling with Data 書目頁（storytellingwithdata.com/books） | 現行 | 作者官方書目 | ✅ 全文讀過 | https://www.storytellingwithdata.com/books |
| S6 | Ajani, Lee, Xiong, Knaflic, Kemper, Franconeri, "Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication"（IEEE TVCG） | 2021 | 實證論文（Knaflic 為共同作者） | ✅ 全文讀過（PDF，含結果、討論、限制、作者聲明） | https://par.nsf.gov/servlets/purl/10350268 ；DOI https://doi.org/10.1109/TVCG.2021.3068337 ；OSF https://osf.io/wes9u/ |
| S7 | 研究筆記 `facet-books.md`、`seg-D-practice-concept.md`、`gap-closure.md`、`books-public-text.md` | 2026-12 | 站內研究紀錄 | ✅ 讀過相關段落 | 本地檔案 |
| S8 | 已上線同系列〈讓重點跳出來：聚焦勝過去雜訊〉與〈圖表標題要寫結論嗎〉 | 2026-12-10 | 站內交叉對照 | ✅ 讀過全文 | 本地檔案 |

未讀原書全文；不使用 archive.org 借閱本、盜版、Google Books 片段。正文所有「書主張」都至少對上作者本人公開文字（S3/S4/S5）與獨立出版頁或論文（S1/S2/S6 Table 1）兩份來源。

## 書目與定位（S1、S6）

- S1：ISBN 978-1-119-00225-3，November 2015，288 pages；E-Book October 2015。作者介紹："founder and CEO of storytelling with data (SWD) and author of the best-selling book... translated into a dozen languages, is used as a textbook by more than 100 universities and serves as the course book for tens of thousands of SWD workshop participants."
- S6 引用："We take representative examples from a popular practitioner guide [21], 100,000+ copies sold according to storytellingwithdata.com [66]"；[21] = Cole Nussbaumer Knaflic, *Storytelling with data: A data visualization guide for business professionals*, John Wiley & Sons, 2015。
- 繁體中文版資訊（《Google必修的圖表簡報術》，商周 2016；修訂版 2020-09-24，ISBN 9789865519216）見研究筆記 facet-books B11 與搜尋結果（Shopee／Goodreads 書目）；正文只寫「2020 年有修訂版」，不引內文。書店連結因 403 擋機器人，正文連博客來搜尋頁。

## 書的六個課題（S4、S1、S3）

S4（2019-08-27）原文列出練習本前六章對齊原書核心課題：

> "The first six chapters are aligned with the core lessons from the original book: (1) understand the context, (2) choose an effective visual, (3) identify and eliminate clutter, (4) draw attention, (5) think like a designer, and (6) tell a story."

S1 Description 的六句與其一一對應：

> "Understand the importance of context and audience"／"Determine the appropriate type of graph for your situation"／"Recognize and eliminate the clutter clouding your information"／"Direct your audience's attention to the most important parts of your data"／"Think like a designer and utilize concepts of design in data visualization"／"Leverage the power of storytelling to help your message resonate with your audience"

S1 另："Don't simply show your data—tell a story with it!"；"The lessons in this illuminative text are grounded in theory, but made accessible through numerous real-world examples—ready for immediate application to your next graph or presentation."

S4 另：Let's Practice! 有 "more than 100 hands-on exercises and over 250 data visualizations"；出版方頁面註記 "Knaflic, Cole. Storytelling With Data: Let's Practice! Wiley, © 2019."

S5 books 頁：`before & after` 是 "20 case studies"，依 "the SWD process outlined in the original storytelling with data book"；`Let's Practice!` 的練習 "follow the same learning path as the original storytelling with data book"；"Hundreds of universities worldwide (plus some high schools) teach from our books."

## 第一章樣章重點（S2）

- 開場："This may sound counterintuitive, but success in data visualization does not start with data visualization."
- 區分 exploratory（"hunting for pearls in oysters"）與 explanatory（"the two pearls"）；"Here, we focus on explanatory analysis and communication."
- "Who, what, and how" 三節；"It's only after you can concisely answer these first two questions that you're ready to move forward with the third: How can you use data to help make your point?"
- 小學暑期科學營例子：預算委員會是聽眾；What："The summer learning program on science was a success; please approve budget of $X to continue."
- "Ignore the nonsupporting data?"："I do not recommend this."
- "3‐minute story" 與 Nancy Duarte 的 "Big Idea"（三要件：unique point of view／what's at stake／完整句子）。
- "Storyboarding"："don't start with presentation software... Use a whiteboard, Post‐it notes, or plain paper."；便利貼方便重排。
- 章末 "In closing"："You now understand the importance of context."（這是 Lessons learned 的第一課。）

## 作者公開原則（S3）

- "When an individual creates a graph, they make a ton of different choices—many intentional and some perhaps not—that influence the overall design."
- "No 'expert' is 'right' when it comes to the many specific design choices that go into visualizing data."
- "Data visualization sits at this fun intersection between art and science. Science in the guidelines and best practices to follow but also artistic in the many choices one gets to make"
- 提到 2016 年與 Stephen Few 的辯論（"the 2016 exchange between Stephen Few and me on his blog and mine"）。
- 七條原則："Be clear on your intent."／"The right graph creates an 'aha' moment."／"Don't overcomplicate."／"Get rid of the non-essential."（引 Antoine de Saint-Exupéry）／"Make it clear where to look."／"Words make a graph accessible."（"every graph needs a title and every axis needs a title"；"Include a footnote with your data source, methodology, and to spell out any acronyms."）／"Audience trumps all else."（"In some cases, it may mean softening on some of the fore-mentioned principles."）
- 文章開頭就說："These concepts will be familiar if you've read my book or attended a workshop, but they are framed slightly differently here, in terms of seven guiding principles for making an effective graph"。

## Ajani 2021 全文核對（S6）

作者與單位："Kiran Ajani, Elsie Lee, Cindy Xiong, Cole Nussbaumer Knaflic, William Kemper, and Steven Franconeri"；Knaflic "is with storytelling with data"。

**材料**
- 六個主題：Car（汽車設計顧客關切）、Holiday（節慶購物頻率）、News（新聞來源）、Plants（花卉種子）、Prison（美國囚犯罪名）、Tires（輪胎價格）。
- "using examples adapted from Nussbaumer Knaflic [21]"；"the alternate designs were created in collaboration with that book's author."
- 雜亂版："a more diverse color palette, low-legibility fonts, gridlines, heavy borders, background shading, axis tick marks, data markers, redundant numeric labeling, diagonally rotated text, overuse of bolded text, and 3D shading cues"（"we included a large number of them for each cluttered design to maximize the chances..."）。
- 去雜訊版："removed backgrounds, all colors, chart borders, gridlines, tick marks, and even axis lines in some cases, but kept the graph's title, data values, and axes and their labels. Text... oriented horizontally... aligned... White space was added... Legends were converted into direct labels."
- 圖 2 的修改清單：Cluttered→Decluttered 的勾選項包含 "Changed title to reflect narrative"、"Reordered bars largest to smallest"、"Removed legend"、"Moved numbers inside bars" 等；Decluttered→Focused 包含 "Added annotation"、"Added color to highlight"、"Matched highlight color to annotation"，另有各圖小項（Holiday "Added darker shade to highlight 'Aug' and 'Sep' bars"；Plants "Added total percentage of proportions (30% and 50%)"；Tires "Added end data markers"）。
- 聚焦版："focused graphs added a single highlight color (e.g. red) to the grayscale graph... A one-sentence annotation described a conclusion that could be drawn from that data pattern, with key words in the same font color as the highlighted data pattern."
- **更正**：摘要把 "a clear headline that describes the relevant data pattern" 寫在 focus guidelines 裡；但實際 focused 版加的是 highlight color + one-sentence annotation，標題改寫列入 declutter 步驟（圖 2）。文章照全文寫，並註明這個常見轉述的落差。

**受試者與流程**
- 24 位資料納入最終分析，"either students or community members at Northwestern University (18 female, age range 18 to 26, average age 19.5, all normal or corrected-to-normal vision)"；$10/hour 或 course credit。
- 每人看六張圖（每種設計兩張），拉丁方格平衡；每張 10 秒；重畫 1–2 分鐘（prompt 要求 1-2 minutes）；寫 subject 與 conclusion；Part 2 三版本並排評四量表（1–5：aesthetics、clarity、professionalism、trustworthiness）。
- 評分分析 N = 23（one participant's data not analyzed because they did not complete this component due to a computer power failure）；Part 2 質性 N = 23。
- OSF: https://osf.io/wes9u/

**結果（逐字）**
- 重畫相關性分數（mixed-effect linear model）：focused vs cluttered "Est = 0.75, p < 0.001"；focused vs decluttered "Est = 0.62, p = 0.007"；cluttered vs decluttered "Est = 0.13, p = 0.81"（"There is no significant difference between relevance scores for the cluttered and decluttered designs"）。
- 寫結論（logistic general linear regression）：focused vs cluttered "would increase the likelihood of them writing a story-relevant conclusion afterwards during free-recall by 2.96 fold (Est = 1.08, p = 0.006)"；focused vs decluttered "by 2.49 fold (Est = 0.91, p = 0.017)"；cluttered vs decluttered "Est = 0.17, OR = 1.19, p = 0.67"（不顯著）。
- 討論段："Participants were 2.5-3x more likely to recall a focus-relevant conclusion for focused designs relative to the non-focused designs"。
- 評分（Tukey）：
  - focused vs cluttered：aesthetics Est = 0.86, p = 0.005；clarity Est = 0.60, p = 0.08（trending）；professionalism Est = 1.10, p < 0.001；trustworthiness Est = 0.22, p = 0.64（不顯著）。
  - focused vs decluttered：aesthetics Est = 0.53, p = 0.06；clarity Est = 0.55, p = 0.06；professionalism Est = 0.01, p = 0.99；trustworthiness Est = 0.31, p = 0.31。
  - decluttered vs cluttered：aesthetics Est = 0.33, p = 0.43；clarity Est = 0.05, p = 0.98；professionalism Est = 1.11, p < 0.001；trustworthiness Est = 0.53, p = 0.06。
- 質性：去雜訊版被一些人說 "boring"、"vague"；聚焦版 "some of our participants reported lower trust in the focused design because they found them 'pushy'"；受試者原話 "The [focused] graph made the point of emphasis most clear, though took a hit in trustworthiness because the extra text made it seem like it had an agenda."
- Prison："half of participants who viewed the focused design drawing the focused trend, and none doing so for drawings or free response conclusions in the non-focus designs... most participants instead focused on 'Immigration' as the largest bar, and around half of the conclusions focused on Immigration being the most prominent cause of incarceration."
- Plants："even in the cluttered design, a salient set of diverging lines showed the same trend that was highlighted in the focus design."
- Holiday/News 效果小時作者只說 "possibly because of complexity" 等推測；Tires 也有小幅。

**作者自己的限制與結論**
- "we do not know whether these results would generalize beyond our memory-based tasks"；"we cannot be sure that these results would extrapolate beyond our memory-based task to more 'online' understanding tasks."
- Focus 兩件事一起加："The focused designs included not only color highlighting of the most relevant data points, but also an annotation sentence that verbally pointed the viewer to a particular pattern. We purposely used both of these additions to generate a maximal contrast... Future work should tease apart the independent contributions of these two techniques."
- Declutter 一整包："Another limitation... the declutter design manipulation included a large set of design changes... there are likely cases where our 'clutter' could be beneficial. For example, one recent blog post from a practitioner book author decried blanket rules against gridlines, which can be critical for helping people read values far from an axis [73]."；結論："The results show no downside of decluttering, and a mild improvement in ratings"；摘要 "we do not know whether these results would generalize beyond our memory-based tasks"；結論 "we found weaker but generally positive evidence for the benefits of the declutter guideline"；"We were surprised to find little existing empirical evidence in support of the power of the focus guideline."
- 利益衝突聲明："Because paper author C.N.K. is an author of practitioner books that prescribe the methods tested here, she could be perceived as having a conflict of interest in the outcome of this study. Therefore, while she offered advice in the design of the stimuli and offered abstract contextualization advice on the design of qualitative coding schemes, she was purposely excluded from both the data analysis stage and initial drafts of the manuscript."
- 不適用聚焦的情況："The designer may not know what patterns are most important, and may want to show data to gain the audience's perspective, or to initiate a group brainstorm."；"The technique may also feel heavy handed at times"；"There may be too many patterns to highlight, especially in a static document. We do not use the technique for Figures 3 and 4 in this paper simply because there are too many trends to highlight without creating clutter for the paper's reader."
- 結論段有 "The results largely empirically validate the intuitions of visualization designers and practitioners."

## 五關自查（二手材料版）

| 關 | 結果 |
|---|---|
| 一手來源 | 作者公開文字 S2（書第一章全文）、S3、S4、S5 與 Wiley S1 直讀；實驗 S6 讀全文 PDF（結果、限制、利益衝突段落逐句核對）。原書其餘章節未讀，正文已明講，且不引章節細節或書中頁碼。 |
| 證據類型 | 分清作者實務主張（S1–S5）與實證（S6）：正文用「作者公開原則」「Wiley 說明」對比「Ajani 2021 測到什麼」；樣本、對照、量什麼、效果大小都在正文與表格，限制節列出。 |
| 時效 | S6 為 2021 年，且後續《before & after》《Let's Practice!》與 2017／2019 部落格到現行書籍頁都查過；2024+ 的重做／批評：這篇是二手材料導讀，沒有找到針對 Ajani 2021 的 2024+ 直接重做（研究筆記 seg-D 與 focus-over-declutter 亦未列）；正文不宣稱這是 2024+ 新證據，並以 S6 自己的限制段落補足。 |
| 反證 | 主動納入 S6 自己指出的反例：去雜訊只提升專業感、聚焦版被覺得 "pushy/agenda"、可信度無顯著差異、花卉種子圖與節慶圖幾乎沒效果、作者利益衝突與資料分析排除聲明。也納入 Knaflic 自己承認「沒有專家在每個細節是對的」與「聽眾勝過一切」的讓步。 |
| 飽和 | 作者公開網站、Wiley／官方樣章、Ajani 全文、站內焦點篇與標題篇都已核對；對本書的二手材料（書評、訪談）未再補抓，因核心主張與實驗已由作者公開文字與論文全文覆蓋；正文沒有用任何未讀書評。 |

## 衝突與未解（不選邊）

1. **聚焦版到底包含什麼**：論文摘要的 focus 原則寫了 clear headline，實際實驗材料把標題改寫放在部分圖的去雜訊步驟；正文照全文與圖 2 寫，並與已上線 focus-over-declutter 一致。
2. **去雜訊的效果**：作者結論說「沒有壞處、評分略升」，但記憶與結論沒有提升；受試者評價兩極（有人覺得專業，有人覺得無聊）。正文並列，不簡化成「去雜訊無效」。
3. **樣本與外部效度**：24 人、Northwestern 學生／社區、10 秒記憶作業；作者自己說不能直接推到慢讀與其他聽眾。正文明確標示。

## 範圍卡對照

- 聚焦問題：最暢銷的商業圖表書，作者自己參與的實驗驗證了什麼？→ 正文用六課題表與 Ajani 2021 的「測了哪些、沒測哪些」回答。
- 講：書的六步（六課題）；Ajani 2021 只去雜訊無效、結論標題＋強調才有效（兩組統計數字以全文為準）。→ 六課題依 S4＋S1 寫；兩個結果（重畫與寫結論）的分數與倍數表照 S6 全文；**校正**：聚焦條件為「一個強調色＋一句同色標註」，標題改寫屬於部分圖的去雜訊步驟，與已上線 focus-over-declutter 一致。
- 不講：簡報技巧。→ 正文只提「不談簡報與上台表達技巧」，沒有展開。
- 讀完後讀者能：把書的建議分成「有實驗支持」與「還沒驗證」兩欄。→ 有六課題對照表與今晚動作。
- 例子：Ajani 實驗的監獄圖與花卉種子圖；第一章樣章的小學科學營。自我檢查無強制範圍卡要求，未另設練習題。
- 沒有縮小範圍卡；只有把「結論標題＋強調」按原文校正為「強調色＋一句標註（標題改寫屬部分圖去雜訊步驟）」。

## toolDegradation 紀錄

- Groundlane MCP `web_search` 批次查詢第一次在 execute 中因工具呼叫卡住被中斷（aborted/interrupted）；接續後依照指示每次短 timeout，改用 curl 直接抓官方公開頁面與 PDF 成功，沒有沿用失敗結果。
- `curl` 抓 storytellingwithdata.com（Squarespace）與 wiley.com 用一般 Chrome UA、`--max-time 15` 成功；用 Python HTMLParser 去標籤讀正文。
- par.nsf.gov PDF 與 Wiley excerpt PDF 以 curl 下載、`pdftotext -layout` 轉文字全文核對成功。
- 博客來書店頁回 403（擋機器人），正文只連博客來搜尋頁、不列入參考資料；繁中譯本資訊取自研究筆記與搜尋摘要（未引內文）。
