# 查證紀錄：Wurman《Information Anxiety》二手材料導讀

文章：`src/content/posts/design/2026-12-10-infographic-wurman-information-anxiety.md`（＋ `-en.md`）
查證日期：2026-12-18。工具：內建 websearch／webfetch（主）、Groundlane web_search 補搜尋；`curl` 抓 Wayback 的 Hartog PDF；`pdftotext` 抽文字。

## 讀取範圍（先說清楚）

這篇是二手材料導讀，沒有讀全書。全書沒有合法公開正文；archive.org 只有借閱本，dokumen.pub、scribd 等非授權全文一律不採用；Google Books 片段也不用來當正文。文章開頭三段已明說未讀全書與材料類別。

## 來源表

| 來源 | 年份 | 類型 | 讀取程度 | 網址 |
|---|---|---|---|---|
| 《洛杉磯時報》書摘 INFORMATION OVERLOAD（作者提供、出版社新書預告） | 1989-01-22 | 作者文字（書摘） | ✅ 全文 | https://www.latimes.com/archives/la-xpm-1989-01-22-tm-1044-story.html |
| 《洛杉磯時報》書評，Alex Raksin | 1989-02-12 | 書評 | ✅ 全文 | https://www.latimes.com/archives/la-xpm-1989-02-12-bk-3094-story.html |
| Wurman,〈Information Anxiety: Towards Understanding〉，Scenario 05（作者網站轉載） | 2012 | 作者文字（書節錄） | ✅ 全文 | https://www.wurman.com/publishedarticles/2017/5/5/information-anxiety-towards-understanding |
| Knemeyer, InfoDesign interview | 2004 | 作者訪談 | ✅ 全文 | https://www.informationdesign.org/special/wurman_interview.htm |
| Walsh, ArchDaily interview（作者網站轉載） | 2019 | 作者訪談 | ✅ 全文 | https://www.wurman.com/publishedarticles/2019/10/30/arch-daily-interview-of-richard-saul-wurman-by-niall-patrick-walsh |
| Walsh, Archinect conversation | 2023 | 作者訪談 | ✅ 全文 | https://archinect.com/features/article/150353475/what-is-truly-good-about-ai-nobody-has-probably-thought-of-yet-a-conversation-with-richard-saul-wurman |
| Wurman 個人網站 bio／作品年表 | 2017 後 | 作者網站 | ✅ 全文 | https://www.wurman.com/ |
| Kirkus 書評 | 1988 書評期 | 書評 | ✅ 全文 | https://www.kirkusreviews.com/book-reviews/a/richard-saul-wurman-2/information-anxiety/ |
| UXmatters 書評，D. Ben Woods | 2019-03-18 | 書評 | ✅ 全文 | https://www.uxmatters.com/mt/archives/2019/03/book-review-information-anxiety.php |
| Spirituality & Practice 書評 | 無日期 | 書評 | ✅ 全文 | https://www.spiritualityandpractice.com/book-reviews/view/26225/information-anxiety |
| Readmoo 分享書《資訊焦慮》書目頁（正文採用） | 1994 | 出版資訊 | ✅ 全文 | https://share.readmoo.com/book/465388 |
| 三民書局《資訊焦慮 NEXT14》書目頁（輔助核對，網站擋 check:links） | 1994 | 出版資訊／譯本簡介 | ✅ 全文 | https://www.sanmin.com.tw/product/index/001009763 |
| Morville,〈Information Anxiety (IA)〉讀書記 | 2025-06-06 | 資訊架構師評論＋書中引句 | ✅ 全文 | https://intertwingled.org/information-anxiety-ia |
| Resmini & Rosati,〈A Brief History of Information Architecture〉 | 2011 | 同儕審查期刊（IA 史） | ✅ 全文 | https://journalofia.org/volume3/issue2/03-resmini/ |
| Klyn,〈An Opposite Truth〉 | 2017-07-14 | 資訊架構師評論 | ✅ 全文 | https://medium.com/@danklyn/an-opposite-truth-eccfd816eab8 |
| Klyn,〈Explaining Information Architecture〉逐字稿 | 2019-11-09 | 資訊架構師解說 | ✅ 全文 | https://understandinggroup.com/ia-theory/explaining-information-architecture |
| Maeda,〈Richard Saul Wurman's Wisdom〉 | 2018-12-01 | 轉錄 Wurman LATCH 段落 | ✅ 全文 | https://maeda.pm/2018/12/01/richard-saul-wurmans-wisdom/ |
| Tankala & Sherwin,〈Card Sorting〉 | 2024-02-02 | UX 研究方法指南 | ✅ 全文 | https://www.nngroup.com/articles/card-sorting-definition/ |
| NN/g〈Organize Information with "LATCH"〉影片頁 | 無日期 | UX 教學頁 | ✅ 頁面全文（未看影片） | https://www.nngroup.com/videos/latch-framework/ |
| InfoVis:Wiki〈Five Hat Racks〉 | 2013 最後編輯 | 百科條目 | ✅ 全文 | https://infovis-wiki.net/wiki/Five_Hat_Racks |
| TIME 書評 Understanding USA，Daniel S. Levy | 2000-03-06 | 書評 | ✅ 全文 | https://time.com/archive/6740571/books-understanding-usa-richard-saul-wurman/ |
| Hartog,〈A Generation of Information Anxiety〉 | 2017 | 期刊論文 | 🟡 只讀到 pp.44–46（Wayback PDF 只有 4 頁） | https://digitalcommons.georgefox.edu/tcl/vol60/iss1/8/ |

未放進文章的來源：Hartog 2017 只當背景（知道「資訊焦慮」一詞被認為進入大眾語彙、有人批評其前提）；正文沒有引用它。

## 逐條核對（正文主張 → 原文）

| 正文主張 | 依據／原文 | 判定 |
|---|---|---|
| 書的焦慮定義：懂與該懂之間的落差、資料與知識間的黑洞 | LA Times 1989-01-22 書摘逐字："INFORMATION ANXIETY is produced by the ever-widening gap between what we understand and what we think we should understand. Information anxiety is the black hole between data and knowledge. It happens when information doesn’t tell us what we want or need to know."；Morville 2025 記書封同句；Archinect 2023 Wurman："Information anxiety is the gap between what we know and what we think we should know." | ✅ 三來源對上 |
| 2023 訪談糾正「過載」讀法、讀不懂頭版是作者的事 | Archinect 2023："It isn’t the overload, which is what many people assume it to be."；"If I don’t understand the story on the front page of the paper, I’m not stupid. The writer was." | ✅ 逐字核對 |
| 資訊時代是「非資訊」爆炸、是資料爆炸；資訊必須導向理解 | Wurman 2012 Scenario："So the great information age is really an explosion of non-information; it is an explosion of data."；"Information must be that which leads to understanding."；"Raw data can be, but isn’t necessarily, information… It must be imbued with form and applied to become meaningful information." | ✅ |
| 五頂帽架；1989 年五種為 category, time, location, alphabet, continuum | Morville 2025 轉引書中 p.59："The ways of organizing information are finite. It can only be organized by 1) category, 2) time, 3) location, 4) alphabet, 5) continuum."；p.60："Each way of organizing will permit a different understanding."；UXmatters 2019："five ultimate hat racks"；InfoVis Wiki 帽子／帽架比喻與 1989／1996 差異 | ✅ 兩份以上對上，正文註明是外部轉錄 |
| 1990 年代中改名 LATCH（Hierarchy），作者 2023 仍稱自己的 LATCH 理論 | InfoVis Wiki：1996《Information Architects》改為 LATCH；UXmatters："later abbreviated as LATCH for Location, Alphabet, Time, Category, and Continuum, then Hierarchy"；Archinect 2023："my LATCH Theory on how there are only five ways of organizing information: Location, Alphabet, Time, Category, and Hierarchy." | ✅ 作者本人公開說法＋兩份二手 |
| hierarchy 指依連續量排大小，非巢狀階層 | Archinect 2023 列 LATCH 後接 A-NOSE；Maeda 轉錄 Wurman：汽車例 "Consumer Reports ratings (hierarchy)"、"from the least expensive to the most"；InfoVis Wiki："Hierarchy organizes by magnitude. From small to large, least expensive to most expensive" | ✅（正文說明語意） |
| 每種排法給不同理解、選法看想說的故事 | Maeda 轉錄："Your choice will be determined by the story you want to tell. Each way will permit a different understanding of the information"；Morville p.60；Morville p.70："The creative organization of information creates new information."；ArchDaily 2019 Wurman："The principles of how you organize information actually generates new information." | ✅ |
| Understanding USA：1999、17 位設計師、324 頁、總統步驟／土地利用／戰爭傷亡機率 | TIME 2000-03-06："With the help of 17 other designers… 324-page graphic snapshot"；"what steps must be taken by a would-be President; how our land is used … Kit Hinrichs’ bull’s-eye chart … chance of being a casualty of war"；Wurman 網站 1990s 書目列 Understanding USA | ✅ |
| 作者背景：費城、賓大建築、Louis Kahn、LA Access、電話簿、1976 AIA 資訊架構、1984 TED、主持近二十年 | Wurman 個人網站 bio（Penn、Kahn、1976 主持 AIA、TED 1984–2002、90 本書）；LA Times 1989-02-12（Access guides、Smart Yellow Pages）；InfoDesign 2004（1976 AIA National Convention coining term）；Archinect 2023（1935 Philadelphia、Penn、Kahn、TED 1984）；Resmini & Rosati 2011（1976 AIA address） | ✅ |
| 書的目錄約 21 頁、可跳讀、旁註多 | UXmatters："Running for 21 pages"；"read the chapters in any order"；Kirkus："20-page table of contents… full outline… read forward or backward"；頁邊 "larded with marginal material"；Morville："rich content… 'personal reading path'" | ✅（正文用「二十多頁」係依 UXmatters 21 頁） |
| 書摘列出的毛病與處方（熟悉盲目、嗯哼症、多餘精確、user-friendly、承認不懂、資訊飲食、撕文章） | LA Times 1989-01-22 書摘原文（THE DISEASES／THE CURES 各段） | ✅ |
| Kirkus 批「格式勝過內容」、旁註干擾、訪談零散 | Kirkus："A triumph of format over substance"；"marginal material… less Talmudic than distracting"；"Desultory interviews" | ✅ |
| LA Times 1989 書評：提供者建議實在、消費者建議危險狹隘 | LA Times 1989-02-12："Wurman’s ideas about presenting information are no doubt sensible"；"his notions about how we can best receive information are far less thoughtful and even dangerous"；"encourage narrow-minded and self-righteous thinking" | ✅ |
| UXmatters 讚開山之作、批框架硬拗、旁註反增焦慮 | UXmatters："foundational book for the emerging field of information architecture"；"too many of his insights and frameworks feel contrived or forced"；"can also—somewhat ironically—lead to greater information anxiety" | ✅ |
| Wurman 1976 無意創立學問、對回響意外；Morville 覺得他的書是資訊設計；頁面 vs 頁面間 | Resmini & Rosati 2011："he had no master plan… trying to 'find patterns for himself'… quite surprised and probably a little upset"；"this is not information architecture, this is information design"；"between the pages… pages themselves"；2010 IA Summit keynote | ✅ |
| Morville 2025 反對「只有五種」、認為無限多種、LATCH 是輔助輪、自然秩序 vs 需求 | Morville 2025："I embrace the opposite of LATCH. I believe the ways of organizing information are infinite. I see LATCH as the training wheels… it helps you get started but hurts later on."；"natural order… Michelangelo… categories according to our wants and needs" | ✅ 逐字核對 |
| Klyn 2017：LATCH 是最先五種嘗試；Wurman 的「好」主觀；UX 等於假設人人都是 Wurman | Klyn 2017："LATCH gives you your first five iterations"；"standard for what 'good' means… is Richard Saul Wurman"；"only way… compatible with UX or user centered design would be if the user population… comprised entirely of Richard Saul Wurmans" | ✅ 逐字核對 |
| NN/g 2024 卡牌分類：受試者自己分堆命名、質性至少 15 人、只看一層、不看導覽路徑 | NN/g 2024："participants place individually labeled cards into groups according to criteria that make the most sense to them"；"at least 15 participants"；limitations："Limited navigation pathways"、"Users can create only one level of categorization, not subcategories" | ✅ |
| 繁中譯本 1994 時報、張美惠、市面上不好找 | Readmoo：時報文化出版企業股份有限公司、9789571312569、318 頁、1994/08/15；三民書局："資訊焦慮 NEXT14"、"張美惠"、"時報文化"、"1994/08/15"、"無庫存，下單後進貨"；books.com.tw 與台灣學位論文書目引 1994 時報 | ✅（正文寫目前市面上不好找，依三民無庫存與博客來絕版頁） |

## 衝突與限制

- **初版第五項叫 continuum，LATCH 的 H 是 hierarchy**：InfoVis Wiki 明說 1989 五頂帽架在 1996《Information Architects》改寫成 LATCH；UXmatters 也寫「Continuum, then Hierarchy」。正文分開寫兩個版本，沒有把 1989 的書說成已在用 LATCH 縮寫。
- **書出版年份**：Kirkus 頁寫 Pub Date 1988-02-21、Issue 1988-01-15，但書封版權與各書評、出版社資料都是 1989；推測是出書前書評或日期誤植，正文統一寫 1989 Doubleday。
- **目錄頁數**：Kirkus 說 20 頁，UXmatters 說 21 頁；正文依 UXmatters 寫「二十多頁」，兩份都指向二十頁上下。
- **LATCH 有無實驗**：搜尋公開文獻與書評，找不到針對「只有五種」的對照實驗；Dan Klyn、Morville、Resmini & Rosati 都把資訊架構視為實務／歸納取向。正文寫成「作者的分類法、沒有實驗證明」，沒有寫成「研究證明」。
- **2024 年以後的文獻**：Wurman 本人 2023 受訪仍在講 LATCH；近年來源以 NN/g 2024 卡牌分類、Morville 2025 讀書記補上當代實務與反方意見。

## 範圍卡

原範圍卡問題「資訊只有五種排法，懶人包該用哪一種？」、要講 LATCH 與 information architecture 一詞、讀完先選定一種排法——全部寫進正文，**範圍卡未縮小**。唯一限制是沒有實驗可檢驗 LATCH 是否「只有五種」，文中如實寫成作者主張並補上反方與卡牌分類作法。

## toolDegradation

- 內建 websearch 對長引號查詢偶爾無結果；改用較短查詢與 Groundlane web_search 找到來源。
- Groundlane web_search 可用（確認 tools.groundlane.web_search／web_fetch／web_content／document_parse）；沒有用 Groundlane 抓 George Fox PDF 時 document_parse 回 "Malformed or unreadable PDF"；改 curl Wayback 只取得 4 頁部分，故 Hartog 標 🟡 且不進正文引用。
- 部分部落格／書店頁（books.com.tw、researchgate、jks.atu.ac.ir）403 或逾時；用三民、Sanmin、Groundlane 摘要與 websearch snippet 補足書目，正文只保留已讀到的資訊。
