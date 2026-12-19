# 查證紀錄：McCandless《Information is Beautiful》與設計界的批評（order 65，二手材料導讀）

日期：2026-12-19（台灣時間）。檔案：`src/content/posts/design/2026-12-10-infographic-mccandless-information-beautiful.md`、`-en.md`。審稿紀錄：`.work/reviews/2026-12-10-infographic-mccandless-information-beautiful.md`。

## 材料性質與範圍

- 《Information is Beautiful》（David McCandless，Collins，2009；美國版書名 *The Visual Miscellaneum*）**沒有公開正文**。`books-public-text.md` 已記 ❌，僅官網 `/books/` 有作者作品，無官方表示是書的內容；本輪沒有也不使用 archive.org 借閱本、盜版、Google Books 片段。
- 依 `BRIEF-batch.md` 二手材料導讀規則：本文明講未讀全書，只談核心主張與引起的討論；書主張以「作者本人公開文字」加至少一份獨立來源對上；不寫「第 N 章說」、不編造書中原句。實際出現的引文全部來自 TED 逐字稿、官方試讀本作者的話、Few/Lupi 原文或書評原句，並在正文標出處。

## 工具鏈與失敗紀錄

- 主要用 Groundlane `web_search`／`web_fetch`（`execute` 內 `tools.groundlane`）。平行發 5 個 search 時遇 `CONCURRENCY_LIMIT`，改為循序單次呼叫後成功。
- Groundlane web_fetch：Few 部落格三篇、Information is Beautiful 官網兩頁、FlowingData 2009、Ministry of Type、Backreaction 2013、TED 頁動態抓不到全文；改用 `curl` 抓 TED 頁內 `application/ld+json` 的 `transcript`（16,853 字元，全文讀完，存本機暫存 `/tmp/mcc-ted.txt`）。
- `curl --max-time 15~25`：
  - 官方試讀本 PDF 下載成功（約 5 MB），`pdftotext` 轉出 2,367 字，讀作者開頭與試讀跨頁、封底文案。
  - SmartData Collective 書評 HTML 取回，正文讀完（約 7,000 字元）。
  - PRINT Lupi 原文取回，核對「peak infographics」「cosmetic retouch」「false claim」「first wave was successful」四句逐字。
  - Vox 2014 專訪取回，讀開頭至設計段與結尾。
  - Artefact 2014 報導取回，讀全文相關段。
  - Caffeine Creative 書評取回，讀全文。
  - Few 2017 PDF 取回，`pdftotext` 核對 Billion Pound-O-Gram 段與原句。
- 失敗未用：Simon Rogers 2022 專訪（curl 429）；Guernica〈Heart of the Dataset〉（Cloudflare 429/1020 擋）；TED 頁面本身為 JS 動態（已由 ld+json 補到逐字稿）。以上未進參考資料。
- 研究筆記 `facet-books.md`（B23）、`facet-essays-videos.md`（S7、McCandless TED）、`facet-applied.md`（M2）、`seg-D-practice-concept.md`（S51）、`books-public-text.md`（order 65）作為入口與交叉核對；事實與引文全回原始頁面重讀。

## 來源表（全部 ✅ 讀過正文；實際引用者列進文末參考資料）

| 來源 | 年份／日期 | 類型 | 讀取程度 | 關鍵內容／原文句 |
|---|---|---|---|---|
| David McCandless, [The beauty of data visualization](https://www.ted.com/talks/david_mccandless_the_beauty_of_data_visualization)（TEDGlobal 2010，官方逐字稿） | 2010-07 演講／2010-08-23 上線 | 作者本人演講 | ✅ 逐字稿全文讀完（ld+json, 16,853 字元） | 視覺化讓人看見 patterns and connections；"Failing that, visualized information can just look really cool."；Billion Dollar-o-Gram：新聞金額縮放方塊、顏色＝動機（purple fighting / red giving / green profiteering），OPEC revenue 780bn vs climate fund $3bn、Africa debt 227bn、financial crisis 11,900bn；Mountains Out of Molehills＝媒體對恐懼的報導強度，swine flu/bird flu/SARS/millennium bug/asteroid collisions/killer wasps；violent video games 每年兩個高峰（November Christmas releases；April 1999 Columbine）；缺口始於 Sept 2001；data is the new soil；兩套語言（eye + mind）；營養補充品圖從 PubMed scrape 約 1,000 studies、一個月、只填兩頁；"knowledge compression"；名稱 TED 頁顯示約 4,019,262–4,024,263 次播放（不同 snapshot 略有差異，文寫「超過四百萬次」） |
| David McCandless, [What Makes A Good Data Visualization?](https://informationisbeautiful.net/visualizations/what-makes-a-good-data-visualization/)（官網） | 2015（頁內圖檔路徑 2015/05） | 作者本人公開文章／概念圖 | ✅ 正文讀完 | 四要素 information, story, goal (function), visual form；缺 story → boring，缺 function → useless；自述 "I'm not really a follow-this-system type of person. But this is just me thinking aloud in visuals."；自述 2009《Information is Beautiful》與 2014《Knowledge is Beautiful》 |
| [官方試讀本 PDF](https://infobeautiful2.s3.amazonaws.com/IIB_Sampler_Dec2016.pdf)（Information is Beautiful sampler，作者釋出） | 2016-12（封面／下載頁）；封底書訊講 2012 改版 | 作者本人公開文字＋官方書頁樣張 | ✅ PDF 全文轉文字讀完（2,367 字） | 作者開頭："This book is really about the relationship between facts: the context, the connections, the contrasts. That's often what makes information and data meaningful - and visually interesting, approachable, and beautiful."；Billion-Dollar-O-Gram 跨頁 source：MSNBC, Guardian, Washington Post, Forbes, UNODC, BBC News；Colours and Culture、Varieties of Intimate Relationship、Mountains Out of Molehills 跨頁；封底 "Fully revised, recalculated and reimagined."；作者提到美國版書名不同（long story） |
| Information is Beautiful 官網 [Books](https://informationisbeautiful.net/books/) | 抓取日 2026-12-19 | 作者／出版社書訊 | ✅ 正文讀完 | 美國版 *The Visual Miscellaneum*、英國版 *Information Is Beautiful*；"published across the world in nine languages plus a Kindle edition"；Time Out / Independent on Sunday / Vogue 推薦語。本文未用九語數字，只核作者書名 |
| Stephen Few, [Teradata, David McCandless, and yet another detour for analytics](http://www.perceptualedge.com/blog?p=935)（Perceptual Edge） | 2011-04-15（頁面下方） | 作者主張／專業批評 | ✅ 全文讀完 | 回應 Teradata 的 Mario Bonardo 稱讚 McCandless 演講；"My dismay does not stem from McCandless' words, but from his actual practices, which don't deliver what he claims"；"Stripping away the irrelevant—McCandless' stated goal—can only be done once you've found a way to display the relevant."；"He selects what will appeal superficially to the viewer (lots of circles, swirls, and vibrant colors), not what will most effectively express what's essential and meaningful"；圖說的訊息實為 "a short sentence or two"；Mountains Out of Molehills 山難辨識、無法比較；Disease Case Fatality Rates 同樣被點名；另提 2010 對 Colours in Cultures 的重畫（未另讀該 PDF，文中未寫細節） |
| Stephen Few, [The Billion Pound-O-Gram Redesigned](https://www.perceptualedge.com/blog?p=1030) | 2011-06-29（搜尋結果日期；頁內無明確日期，正文說 Originally appeared in Guardian 2009-11-07） | 作者主張／專業批評／重畫 | ✅ 全文讀完 | 原文引 McCandless 說明（2008/09 Treasury & Guardian 數字）；方塊圖用面積比較，人做不好；排列 arbitrary；相鄰的 Budget Deficit 與 Africa's entire debt 不看數字答不出；重畫為共用 baseline 橫條＋排序＋黑色赤字參考線；同色綠色深淺不一；"Some folks might find it more engaging purely on the level of entertainment, but not in a way that encourages or supports meaningful consideration of the information." 註：原 Guardian 日期 Few 寫 2009-11-07；FlowingData 連結列 2009-11-27 的 datablog 頁（不同轉載日期），本文不寫日期細節 |
| Stephen Few, [What Is the Best Response to Bad Practices?](https://www.perceptualedge.com/blog/?p=2154) | 2015-10-28（頁尾） | 作者主張／評論 | ✅ 全文讀完 | Alberto Cairo 邀 McCandless 到 University of Miami 演講，Few 反對無反方；"More than anyone else working in data visualization today, McCandless has influenced people to design data visualizations in ways that are eye-catching but difficult to read and often inaccurate."；讀者／學生說職場要 eye-candy、點名 McCandless 是來源；Few 自承 "I am more passionate in my criticism, however" |
| Stephen Few, [Data Visualization Effectiveness Profile](https://www.perceptualedge.com/articles/visual_business_intelligence/data_visualization_effectiveness_profile.pdf)（PDF） | 2017-02-28（PDF 頁面／搜尋結果標示） | 作者主張／自訂評估表 | ✅ PDF 全文轉文字，核對 Billion Pound-O-Gram 段 | "this treemap made comparisons unnecessarily difficult and the values were not accurately represented"；"its novelty provided a fair amount of engagement but relatively little meaningful engagement with the data."；評估表為 Few 本人的 effectiveness profile，非讀者實驗 |
| Giorgia Lupi, [Data Humanism: The Revolutionary Future of Data Visualization](https://www.printmag.com/article/data-humanism-future-of-data-visualization/)（PRINT） | 2017-01-30 | 設計師宣言／作品主張 | ✅ 全文讀完（另由 curl 核四句逐字） | 副標 "We've reached peak infographics. Are you ready for what comes next?"；"visual design is often applied to data simply as a cosmetic retouch of important and complicated issues in an attempt to make them look simpler than they are."；"the false claim that a couple of pictograms and a few big numbers have the innate power to 'simplify complexity.'"；"the first wave was successful in making others more familiar with new terms and visual languages"；第二波四節 Embrace Complexity / Move Beyond Standards / Sneak Context In (Always) / Remember That Data is Flawed (As We Are)；未點名 McCandless（全文無 McCandless 名） |
| Nathan Yau, [Review: The Visual Miscellaneum by David McCandless](https://flowingdata.com/2009/11/16/review-the-visual-miscellaneum-by-david-mccandless)（FlowingData） | 2009-11-16 | 書評 | ✅ 全文讀完 | 美國版；約 100 張原創圖；寫真／科學共識 vs sceptics、翻頁獨裁者太太；資料多來自 Wikipedia 與 open data；"experiments in design more than they belong in a Tufte book"；"There were a few where I wasn't sure what I was looking at or it took a little while for me to process"；整體喜歡（fun, interesting, informative） |
| Ministry of Type, [Charting Information](https://ministryoftype.co.uk/words/charting_information) | 2011（回 Few 2011 文） | 設計部落格評論 | ✅ 全文讀完 | 同意 Few 但不想只批 McCandless 個人；"there's a difference between graphical analysis and infographics"；"McCandless' pieces are often beautiful, and they are indeed based on information... but they rarely offer deep insight into the data."；"Time for an Analysis is Beautiful perhaps?" |
| Sabine Hossenfelder, [Book Review: "Information is Beautiful" by David McCandless](http://backreaction.blogspot.com/2013/08/book-review-information-is-beautiful-by-david-mccandless.html)（Backreaction） | 2013-08-12（頁面日期）；書為 Collins 2012-12-06 new edition | 科學部落客書評 | ✅ 全文讀完 | 圖為 "among the cleanest, neatest and well-designed ones that I've come across"；書是網站例子的 print version；適合翻閱非從頭讀；"Some of the graphics in the book are however quite useless or seem to be based on data, or interpretation of data, that I find questionable. This is to say, the emphasis of these graphics is on design, not on science." 整體仍覺值得價格 |
| Smart Data Collective, [Book Review: Information is Beautiful by David McCandless](https://www.smartdatacollective.com/review-information-beautiful-david-mccandless/) | 2013-12-30（搜尋結果） | 書評 | ✅ 全文讀完（curl HTML 轉文字） | 無圖表讀法解釋、無結論討論；開頭跨頁支出 vs financial crisis 選樣未說明；左右派圖句意來源不明；rape reports/prosecutions/convictions 重疊圓圈圖意："Prosecutions include rapes that are not reported, and that Convictions are exclusively obtained for non-reported rapes. I can't make sense of that."；Google Insights 圖無 y 軸標籤／單位，引 Google 自己說明趨勢為相對；白字黃底（Lack of Conviction）、相近色圖例（Most Successful Rock Bands） |
| Caffeine Creative, [Information Is Beautiful](https://www.caffeinecreative.co.uk/information-is-beautiful) | 頁面無年份（搜尋結果標 2023-05-26，未採年份） | 設計工作室書評 | ✅ 全文讀完 | "The sources of information can be a little flaky at times, a few details are incorrect or missing"；仍推薦、理由是一個人完成全書；引用書中一些主題（carbon footprints、renewables 等，本文未用細節） |
| Bianca Pascall, [Should information be beautiful?](https://www.artefactmagazine.com/2014/11/24/should-information-be-beautiful)（Artefact） | 2014-11-24 | 報導／設計評論 | ✅ 全文讀完 | McCandless 2014-11 在 London College of Communication 演講，約 80% 學生被問讀過他的書則舉手；Sarah Temple 說他僅憑暢銷書被公認把資訊設計帶回大眾想像；2010 BBC Newsnight 與 Neville Brody 辯論；Brody 稱 infographics might make us "feel cleverer" but fails to "empower" serious decisions；記者認為去政治化顧慮 valid |
| Joseph Stromberg, [How David McCandless makes beautiful visualizations that go viral over and over](https://www.vox.com/2014/12/26/7446733/data-visualization)（Vox） | 2014-12-26 | 作者專訪 | ✅ 全文讀完（curl HTML） | 談 2014《Knowledge is Beautiful》製作：與研究員 Miriam Quick 約兩年、400 ideas → 約 100 in book；"maybe 90 percent — I start with an idea or question, not a dataset"；data processing 約 80% 時間；design 占比較小；text 常最後放。正文明查這是續集流程、不是 2009 書 |

## 未採用的檢索結果（僅搜尋摘要，未當來源）

- Goodreads 讀者評論、TED-Ed、其他設計部落格摘要、2025 JAC 書評（研究筆記提及「2025 JAC 書評」，本輪 Groundlane/websearch 未找到可讀全文，未引用）。均未進參考資料或正文。

## 事實核對與修正紀錄（post-verify）

- 已修：初稿 Mountains Out of Molehills 把「swine flu」誤譯為「漩渦」→ 改「豬流感」；「killer wasps」譯「殺人蜂」→ 改「殺人黃蜂」；英文版把 Few「More than anyone else…」引句掛在 2011 連結 → 改為 2015 出處（p=2154）並改轉述以免重複引句；Backreaction 網址多出 `-by` → 修正；簡繁混字「看见」「裡」「顏色」等修正；「眼糖」改「吸睛糖衣（eye candy）」較易讀。
- 原文核對通過：Few 三篇與 2017 PDF 之關鍵引句、Lupi PRINT 引句、TED 逐字稿關鍵段落、試讀本作者前言與封底、FlowingData/Artefact/SmartData/Backreaction/Caffeine 評語、University of Miami 演講爭議、Few 自承比 Cairo 激烈、播放次數（約 4.02M）。
- 範圍聲明：只檢查正文已提出的宣告；未評估全書章節或逐頁內容（書未公開）。

## 範圍卡對照

- 聚焦問題「好看的資訊圖熱潮為什麼被設計界自己批評？」→ 以 Few、Brody、Lupi、Ministry of Type、書評並陳回答。
- 講：書的做法與影響（TED、試讀本、官網、Vox 2014、FlowingData、Artefact）✓；Few 的批評（2011 ×2、2015、2017）✓；Lupi「peak infographics」✓；跟第 1 篇「被點開、被記住、被看懂」對照 ✓。
- 不講：作者商業經歷 ✓（未寫商業合作、收入）。
- 讀者能：判斷漂亮資訊圖在服務點開、記住還是看懂 ✓（三問 ＋ 今晚動作）。
- 範圍卡未縮小；所有要求可由公開二手材料完成。
