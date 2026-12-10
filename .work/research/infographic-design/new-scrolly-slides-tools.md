# 新主題研究：捲動與互動敘事／簡報投影片／AI 生圖與圖表工具（2026-12-09）

範圍：BRIEF-newtopics.md 指定的三個主題。站內已寫過的不重做：`learning/2026-10-14-interactive-figures-in-teaching-articles.md`（Conlen 2019 點擊紀錄、Tse 2016、Aisch 2017、Mosca 2021、Hohman 2020、Distill 暫停）、seg-C（Agarwal & Anuva 2026 捲動 vs 自由探索、Errey 2025）、seg-D（Kosslyn 2012 PowerPoint 違規研究）、seg-E1（VisEval、IGenBench、Paper2Poster、PPTAgent 等 benchmark）。本檔只補那幾份沒有的東西，用到舊來源時註明出處檔。

標記：✅ 讀過全文（附原文句）／🟡 只讀摘要（列出試過的工具）／⚪ 確認無公開全文。

---

## 1. 子題清單

| # | 主題 | 子題 | 要回答的問題 |
|---|---|---|---|
| A1 | 捲動敘事 | 實證：捲動式有沒有讓人更懂、更投入 | 跟靜態、翻頁（stepper）、自由探索比，理解與投入差多少？ |
| A2 | 捲動敘事 | 讀者有沒有讀完 | 讀者實際停留多久、捲多深？ |
| A3 | 捲動敘事 | Snow Fall（2012）之後編輯部的轉變 | 從 stepper／slider／tab 轉到「只要捲」，證據是什麼？ |
| A4 | 捲動敘事 | 互動圖的點擊率原文 | Tse「讀者只想捲」與「85% 不點」的原文到底寫什麼？（站內已寫，本檔只核對並接上 2026 資料） |
| B1 | 簡報 | assertion–evidence（主張句標題＋視覺證據）實證 | Alley 團隊的實驗量了什麼、效果多大、自己的複製有沒有成功？ |
| B2 | 簡報 | 條列式（bullet points）研究 | 條列字、旁白、圖同時出現時會怎樣？「用 PowerPoint」本身有沒有效？ |
| B3 | 簡報 | Tufte《The Cognitive Style of PowerPoint》與反駁 | Tufte 的論證與證據、Doumont／Kaplan／Farkas 的反駁各站在哪？ |
| C1 | AI 工具 | 程式路線（D3、Vega-Lite、Observable Plot、matplotlib、SVG） | 2025–2026 的評測說 LLM 寫圖表程式錯在哪？中間語言（grammar／DSL）有沒有幫助？ |
| C2 | AI 工具 | 生圖模型畫資訊圖 | 官方文件自己承認的限制是什麼？有方法的評測怎麼說？繁體中文？ |
| C3 | AI 工具 | 設計工具的 AI 功能 | Figma、Canva、Flourish、Datawrapper 的 AI 做什麼、不做什麼？ |
| C4 | AI 工具 | 給 agent 的建議 | 上面的證據合起來，agent 該怎麼分工？ |

---

## 2. 來源表

### A. 捲動與互動敘事

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| A-1 | Tse, Why We Are Doing Fewer Interactives（Malofiej 投影片） | 2016 | 規範（編輯部經驗，無數據） | ✅ | https://raw.githubusercontent.com/archietse/malofiej-2016/master/tse-malofiej-2016-slides.pdf |
| A-2 | Aisch, In Defense of Interactive Graphics | 2017 | 作者主張＋自己量的點擊率（未公開原始資料） | ✅ | https://www.vis4.net/blog/in-defense-of-interactive-graphics/ |
| A-3 | McKenna, Henry Riche, Lee, Boy, Meyer, Visual Narrative Flow（EuroVis/CGF） | 2017 | 實證（80 件作品分析＋兩個探索研究＋群眾外包 N=240） | ✅ | https://sci.utah.edu/~vdl/papers/2017_eurovis_narrative-flow.pdf |
| A-4 | Song, Roth et al., Visual Storytelling with Maps（Cartographic Perspectives） | 2022 | 實證（N=125，2×2×2 因子） | ✅ | https://cartographicperspectives.org/index.php/journal/article/download/1759/2103 |
| A-5 | Méndez & Such, Scrollytelling as an Alternative Format for Privacy Policies（CHI'26） | 2026 | 實證（N=454，五種格式組間） | ✅ | https://arxiv.org/pdf/2603.04367 |
| A-6 | Chen et al., Static vs Scrollytelling vs Chatbot Visualization Onboarding | 2026 | 實證（N=25） | ✅ | https://arxiv.org/pdf/2607.03023 |
| A-7 | Solen, Barth, O'Brien, Munzner, User Engagement in Visualization: Scoping Review of 243 Articles | 2026 | 文獻回顧（證據品質評估） | ✅ | https://arxiv.org/pdf/2611.02238 |
| A-8 | Roth et al., Designing Maps in News Stories: Longitudinal Content Analysis（NYT、WaPo 2014 vs 2021） | 2026 | 實證（內容分析，119 則） | ✅ | https://cartographicperspectives.org/index.php/journal/article/download/2039/2571 |
| A-9 | Houtman, Mobile thematic map design for data journalism（CaGIS） | 2025 | 質性（18 位新聞製圖者訪談） | 🟡 摘要。curl 403；firecrawl_scrape 只回頁框；jina read_url 遇 Cloudflare 驗證頁。T&F 標為開放取用但擋爬蟲 | https://doi.org/10.1080/15230406.2025.2484210 |
| A-10 | Tjärnhage et al., Impact of Scrollytelling on Long-Form Journalism（ECCE） | 2023 | 實證（受試者內，人數摘要未寫） | 🟡 摘要。ACM PDF 與 fullHtml：curl 回 HTML 驗證頁、jina 遇 Cloudflare | https://doi.org/10.1145/3605655.3605683 |
| A-11 | NN/g, Scrolling and Attention（眼動，2018 更新） | 2018 | 實證（眼動，業界研究） | ✅ | https://www.nngroup.com/articles/scrolling-and-attention/ |
| A-12 | Haile（Chartbeat CEO）, What You Think You Know About the Web Is Wrong（TIME） | 2014 | 業界數據（20 億次造訪，方法未公開） | ✅ | https://time.com/12933/what-you-think-you-know-about-the-web-is-wrong/ |
| A-13 | Pew Research Center, Long-Form Reading Shows Signs of Life in Our Mobile News World | 2016 | 實證（1.17 億次手機互動、74,840 篇文章） | ✅ | https://www.pewresearch.org/journalism/2016/05/05/long-form-reading-shows-signs-of-life-in-our-mobile-news-world/ |
| A-14 | Dowling & Vogan, Can We "Snowfall" This?（Digital Journalism） | 2015 | 個案分析 | 🟡 摘要。T&F 付費，OpenAlex 無 OA 版本 | https://doi.org/10.1080/21670811.2014.930250 |
| A-15 | Oesch, Renner, Roth（NZZ）, Scrolling into the Newsroom: A vocabulary for scrollytelling（IDJ） | 2022 | 描述（50 件分析） | 🟡 摘要。標為 OA，但 jbe-platform curl 403 | https://doi.org/10.1075/idj.22005.oes |
| A-16 | 楊佳真（臺大資管碩論）, 滾動講述網頁設計對遠距臨場感、感知趣味性與造訪意圖的影響 | 2024 | 實證（組間實驗，旅遊網站，人數摘要未寫） | 🟡 摘要（華藝，全文需授權） | https://www.airitilibrary.com/Article/Detail/U0001-0221240730575040 |
| A-17 | Caudevilla Lambán, Roth et al., Narrative Structure on Story Map Engagement（ICA 摘要） | 2026 | 研究設計（N=135，尚無結果） | ✅（全文就是延伸摘要，沒有結果段） | https://ica-abs.copernicus.org/articles/12/22/2026/ica-abs-12-22-2026.pdf |
| （舊） | Conlen, Kale & Heer 2019；Hohman et al. 2020 | — | — | 站內文章已讀 | 見 interactive-figures 文章 |
| （舊） | Agarwal & Anuva 2026；Errey 2025 | — | — | seg-C ✅ | seg-C-text-narrative.md |

### B. 簡報投影片

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| B-1 | Garner & Alley, How the design of presentation slides affects audience comprehension（IJEE 29(6)） | 2013 | 實證（N=110，隨機分派） | ✅ | https://writing.engr.psu.edu/ae_comprehension.pdf |
| B-2 | Garner, Alley, Wolfe, Zappe, Sawarynski, Assertion-Evidence Slides Appear to Lead to Better Comprehension…（ASEE） | 2011 | 實證（55 vs 56） | ✅ | https://peer.asee.org/17510.pdf |
| B-3 | Wolfe, Alley, Garner, High-quality Visual Evidence May Offset the Negative Effects of Redundant Text…（ASEE） | 2012 前後 | 實證（48 vs 52，作者團隊自己的再測） | ✅ | https://peer.asee.org/21451.pdf |
| B-4 | Farkas, A brief assessment of Michael Alley's ideas regarding the design of PowerPoint slides | 2010 | 作者主張（反駁） | ✅ | https://faculty.washington.edu/farkas/dfpubs/Farkas-Assessment%20Of%20Alleys%20Slide%20Design.pdf |
| B-5 | Bland, Guo, Dousay, Multimedia design for learner interest and achievement（BMC Med Educ） | 2024 | 實證（準實驗，100 vs 40，不同校區） | ✅ | https://link.springer.com/article/10.1186/s12909-024-05077-y |
| B-6 | Sripradith, Assertion-Evidence Design for Thai EFL grammar | 2023 | 實證（N=59，隨機分兩組） | 🟡 只讀摘要與全文抽取的方法段；期刊品質不明，不當主證據 | https://shanlaxjournals.in/journals/index.php/education/article/download/6375/6237 |
| B-7 | Alzayed & Alzamel, AE vs Traditional PowerPoint（科威特，N=108，量的是「做投影片的人」） | 2022 | 實證 | 🟡 摘要（期刊頁 curl 回 HTML 首頁，未取得 PDF） | https://doi.org/10.36909/jer.16963 |
| B-8 | Wolfe J. et al., Advancing the Knowledge Base on Effective Presentation Slide Design: Three Pilot Studies（JTWC） | 2023（刊期 2024） | 實證（三個前導研究） | 🟡 摘要。Sage PDF curl 403；Groundlane paper_lookup 只給摘要與參考文獻；無 OA | https://doi.org/10.1177/00472816231169433 |
| B-9 | Baker, Goodboy, Bowman, Wright, Does teaching with PowerPoint increase students' learning? A meta-analysis（Computers & Education） | 2018 | 統合分析（48 研究） | ✅（Academia 上的作者 PDF，經 firecrawl 讀取；ScienceDirect 403） | https://doi.org/10.1016/j.compedu.2018.08.003 |
| B-10 | Trypke, Stebner, Wirth, Two types of redundancy in multimedia learning（Frontiers） | 2023 | 文獻回顧（63 研究） | ✅ | https://pmc.ncbi.nlm.nih.gov/articles/PMC10192876/ |
| B-11 | Tufte, PowerPoint Is Evil（Wired，《Cognitive Style of PowerPoint》摘文） | 2003 | 作者主張 | ✅（小冊本身付費，未讀） | https://www.wired.com/2003/09/ppt2/ |
| B-12 | Tufte, PowerPoint Does Rocket Science（作者網站筆記，含 CAIB 引用、McMaster 訪談轉引） | 2005– | 作者主張 | ✅ | https://www.edwardtufte.com/notebook/powerpoint-does-rocket-science-and-better-techniques-for-technical-reports/ |
| B-13 | Columbia Accident Investigation Board Report, Vol. 1（p.191 PowerPoint 段） | 2003 | 官方調查報告 | ✅（該段） | https://s3.amazonaws.com/akamai.netstorage/anon.nasa-global/CAIB/CAIB_lowres_full.pdf |
| B-14 | Doumont, The Cognitive Style of PowerPoint: Slides Are Not All Evil（Technical Communication 52(1)） | 2005 | 作者主張（反駁；作者稱基於 150+ 次工作坊討論） | ✅（MIT 課程掃描版，firecrawl PDF 解析） | https://web.mit.edu/5.95/readings/doumont-responds-to-tufte.pdf |
| B-15 | Kaplan, Strategy and PowerPoint（Organization Science） | 2011 | 質性實證（單一組織民族誌） | ✅（多倫多大學典藏接受稿） | https://utoronto.scholaris.ca/server/api/core/bitstreams/3e7b0b5f-dcd2-400d-a36a-db01af5bdad9/content |
| B-16 | Kernbach, Bresciani, Eppler, Slip-Sliding-Away: Review of the Constraining Qualities of PowerPoint | 2015 | 文獻回顧 | 🟡 摘要（Sage 付費；ResearchGate 需登入） | https://doi.org/10.1177/2329490615595499 |
| （舊） | Kosslyn et al. 2012 PowerPoint flaws and failures | — | — | seg-D ✅ | seg-D-practice-concept.md S18 |

### C. AI 生圖與圖表工具

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| C-1 | OpenAI, Image generation guide（API 文件） | 讀取日 2026-12-09 | 官方文件 | ✅ | https://platform.openai.com/docs/guides/image-generation |
| C-2 | Google, Gemini API Nano Banana image generation（含 Limitations） | 讀取日 2026-12-09 | 官方文件 | ✅ | https://ai.google.dev/gemini-api/docs/image-generation |
| C-3 | Google, 7 tips to get the most out of Nano Banana Pro（含「A note on current limitations」） | 2025-11-20 | 官方部落格 | ✅ | https://blog.google/products-and-platforms/products/gemini/prompting-tips-nano-banana-pro/ |
| C-4 | Google, Nano Banana Pro 發布文 | 2025-11 | 官方部落格（行銷） | ✅ | https://blog.google/technology/ai/nano-banana-pro/ |
| C-5 | Zhang et al., STRICT: Stress-Test of Rendering Image Containing Text（EMNLP'25） | 2025 | Benchmark（英、法、中，5–5,000 字） | ✅ | https://aclanthology.org/2025.emnlp-main.1070.pdf |
| C-6 | Irger et al., Raiven: LLM-Based Visualization Authoring via DSL Mediation | 2026 | 系統＋100 題 benchmark＋專家使用者研究 | ✅ | https://arxiv.org/pdf/2604.10008 |
| C-7 | Rahman et al., VisEditBench（EMNLP'26） | 2026 | Benchmark（1,395 題、24 個 VLM） | ✅ | https://aclanthology.org/2026.emnlp-main.1038.pdf |
| C-8 | Meng et al., DV-World（ICML'26） | 2026 | Benchmark（260 題） | 🟡 摘要（未下載 PDF，時間優先給 C-6/C-7） | https://arxiv.org/abs/2604.25914 |
| C-9 | Deng et al., Crystalis（多視圖協調） | 2026 | 系統＋12 題 benchmark | 🟡 摘要 | https://arxiv.org/abs/2607.24766 |
| C-10 | D3 官方文件 What is D3? | 讀取日 | 官方文件 | ✅ | https://d3js.org/what-is-d3 |
| C-11 | Vega-Lite 官網 | 讀取日 | 官方文件 | ✅ | https://vega.github.io/vega-lite/ |
| C-12 | Flourish Assistant 產品頁（含 FAQ） | 讀取日 | 官方產品頁 | ✅ | https://flourish.studio/product/ai-assistant/ |
| C-13 | Canva, Canva Sheets is here（Magic Charts） | 2025-05 | 官方新聞稿 | ✅（Groundlane web_fetch；curl 403） | https://www.canva.com/newsroom/news/introducing-canva-sheets/ |
| C-14 | Figma Help, Use First Draft with Figma AI | 讀取日 | 官方說明 | ✅ | https://help.figma.com/hc/en-us/articles/23955143044247-Use-First-Draft-with-Figma-AI |
| C-15 | Figma Help, Explore Figma Make | 讀取日 | 官方說明 | ✅ | https://help.figma.com/hc/en-us/articles/31304412302231-Explore-Figma-Make |
| C-16 | The Verge, Figma pulls AI tool after criticism that it ripped off Apple's design | 2024-07-02 | 新聞（引 Figma 發言） | ✅ | https://www.theverge.com/2024/7/2/24190823/figma-ai-tool-apple-weather-app-copy |
| C-17 | palewire/datawrapper-mcp README（第三方，非 Datawrapper 官方） | 2025–2026 | 開源工具文件 | ✅ | https://github.com/palewire/datawrapper-mcp |
| C-18 | AI峰哥（autolab.cloud）, Nano Banana 繁體中文四題實測 | 2026-08 | 個人測試（4 題，無重複、無統計） | ✅；只當現象提示，不當評測 | https://autolab.cloud/blog/nano-banana-traditional-chinese |
| （舊） | IGenBench 2026、Paper2Poster、PPTAgent、VisEval、Text2Vis、ChartMimic、VisJudge | — | — | seg-E1 ✅ | seg-E1-ai-generation-eval.md |

---

## 3. 各子題發現

### A1 捲動式敘事：理解多半打平，投入感與偏好比較好

**主張：捲動式（scrollytelling）和其他形式比，理解多半沒有差別；差在主觀投入、流暢、偏好。** 實證。

| 研究 | 樣本 | 比什麼 | 理解 | 主觀／行為 |
|---|---|---|---|---|
| McKenna et al. 2017（A-3） | 群眾外包 N=240，每人看兩種條件 | 翻頁（stepper）vs 捲動（scroller）、靜態 vs 動畫轉場等 flow-factor 組合 | 五題理解平均 4/5，「We did not find any major differences in comprehension across condition pairs.」 | 動畫轉場與視覺有助投入；stepper vs scroller「we did not find a significant difference in engagement」，stepper 平均略高但不顯著；很多人兩者都沒偏好 |
| Song, Roth et al. 2022（A-4） | N=125，線上，2 故事 × 2 形式 × 2 手法 | 長捲動資訊圖 vs 動態投影片（slideshow） | 記憶題答對 74.5% vs 68.3%（F=5.47, p=0.02）；理解錯誤數無顯著差 | 長捲動較可信、較被說服（僅 α=0.10 邊緣）；投影片組更「upset」 |
| Méndez & Such 2026（A-5） | N=454，五種格式組間 | 隱私權政策：純文字、兩種營養標示、獨立互動圖、捲動式 | 答對率 75.5%，營養標示 78.1% 小幅勝出，其他與捲動式「statistically indistinguishable」 | 捲動式投入較高、認知負荷較低、清楚感較高；完成時間與純文字相同（中位數約 240 秒），獨立互動圖最慢（約 328 秒） |
| Chen et al. 2026（A-6） | N=25 | 靜態 vs 捲動 vs 聊天機器人（視覺化入門教學） | 「Comprehension did not differ significantly across conditions.」 | 互動組（合併）做圖時較守規則；投入評分較高 |
| Agarwal & Anuva 2026（seg-C） | N=8 受試者內 | 捲動 vs 自由探索 | 無顯著差 | 自由探索找資訊較快；捲動式較連貫、好看、投入 |
| Tjärnhage et al. 2023（A-10，🟡） | 年輕讀者，同一篇兩種形式 | 捲動 vs 靜態長文 | 摘要未報理解 | 「significant difference in perceived engagement favoring the scrollytelling format」 |
| 楊佳真 2024（A-16，🟡，臺灣） | 組間實驗，旅遊網站，桌機 | 捲動 vs 一般網頁 | 未量理解 | 遠距臨場感、感知趣味性、造訪意圖都較高 |

- 原文（A-5）：「Scrollytelling matched Text on both accuracy and completion time, while Interactive Vis, which lacked a coherent [narrative]… required substantially more time」
- 原文（A-3）：「Our results indicate that visuals and navigation feedback (e.g., static vs. animated transitions) have an impact on readers' engagement, while level of control (e.g., discrete vs. continuous) may not.」
- 解讀：Song 2022 是唯一在「記得多少」上捲動勝出的，比的是「連續捲」vs「一頁一頁換」；作者推測是因為捲動可以「quick scrolling upwards」回看，投影片得重載上一頁。這跟 McKenna 的 stepper vs scroller 打平不衝突：McKenna 的 stepper 有進度與回看按鈕。

**限制與反證**
- Solen, Munzner et al. 2026（A-7）回顧 243 篇宣稱「engagement」的視覺化論文：77% 只用自陳量表，能比較對照組的研究不到 20%（39/197），而這 39 篇「zero… included a definition」。原文：「the overall quality of visualization engagement research is poor, often with weak evidence, inconsistent conceptualizations」。上表「投入較高」幾乎都是自陳。
- 除 A-5（N=454）外樣本都小；多數是單一故事、桌機為主。沒有一篇在真實新聞網站上做隨機分流量理解。
- 新奇效應：多數受試者「第一次」看到捲動式，研究都沒有長期重複暴露。

### A2 讀者讀不讀得完

**主張：多數點進來的人讀不到後面；長文的平均投入時間約兩分鐘。** 業界大樣本，非實驗。
- Chartbeat（A-12，20 億次造訪、一個月）：「a stunning 55% spent fewer than 15 seconds actively on a page」；只看文章頁時「one in every three visitors spend less than 15 seconds」。方法與定義由廠商自訂，未公開。
- Pew 2016（A-13，1.17 億次手機互動、30 個新聞網站）：1,000 字以上的長文平均投入 123 秒，短文約一半；「72%」的長文讀者一個月只在該站看一篇。Pew 沒有量捲動深度，也沒有區分捲動式與一般長文。
- NN/g 2018（A-11，眼動）：「users spent about 57% of their page-viewing time above the fold. 74% of the viewing time was spent in the first two screenfuls」；2010 年是 80%。原文：「the pattern of a sharp decrease in attention following the fold remains the same」。
- **缺口**：找不到任何公開的「捲動式作品完讀率」數據（NYT、WaPo、Pudding 都沒公開）。Conlen 2019（站內已寫）是唯一有逐元件紀錄的學術資料，且量的是 Idyll 互動文章，不是新聞捲動式。2024+ 沒有找到新的公開完讀率資料。

### A3 Snow Fall 之後：互動變少、改成捲動觸發

**主張：2012 年 Snow Fall 之後，大編輯部從「讓讀者點」轉成「讓讀者捲」，互動減少、捲動觸發的動畫增加。** 規範＋內容分析。
- Tse 2016（A-1）投影片原文：以前常做 steppers、tabs、sliders，「But readers weren't getting to all of the content.」「Readers just want to scroll.」三條規則（站內文章已引）。本檔補上後半段沒被引用的：「Most visuals are static.」「We are writing and editing a lot more text.」「If animation or motion is needed, try to trigger it when user scrolls.」以及「Fewer small graphics in articles. More stand-alone embedded visual stories.」
- Roth et al. 2026（A-8，NYT 與 WaPo，2014 vs 2021，119 則含地圖的新聞）：沒有互動的新聞從 72% 升到 78%；到 2021 年有互動的只比有動畫的多一則（9/41 vs 8/41）。原文：「This contrast of interaction versus animation does point to a simplification… confirming Tse's (2016) argument for and intention to replace interactives with scrollytelling at the NYTimes.」並觀察到「a substantial increase in scrollytelling accounting for a decrease in static visual stories. Dynamic slideshows and narrated animations appear to be mostly absent from newsrooms」。
- Houtman 2025（A-9，🟡 摘要）：18 位新聞製圖者訪談，「News cartographers have also reduced their use of interactivity, which reduces complexity related to designing for both desktop and mobile.」
- Dowling & Vogan 2015（A-14，🟡）：Snow Fall 成為數位長文的模板，各媒體用它建立品牌聲望；把多媒體當成「cognitive container」把讀者留在頁內。這是產業分析，不是讀者研究。
- Snow Fall 本身（2012-12）：原頁仍在 nytimes.com/projects/2012/snow-fall/，本檔只確認頁面存在，沒有找到 NYT 公開的讀者數據。
- 限制：Roth 2026 只看「含地圖」的新聞，只有兩家、兩個時間點。

### A4 互動圖的點擊率原文（核對）

站內文章已寫清楚，本檔重新打開原件核對無誤：Tse 投影片沒有數字；「85%」來自 Aisch 自己量的「a prominent button」點擊率，原文：「It is also not true that "85% of the Times' page visitors online simply ignore interactive infographics altogether"」，以及「All it means is that you should not hide important content behind interactions.」2024 年以後沒有找到 NYT 或其他大編輯部公開新的點擊率數字；Roth 2026 的內容分析是目前唯一從「產出端」驗證 Tse 方向的 2024+ 資料。

### B1 assertion–evidence：第一個實驗效果大，作者團隊自己的再測沒有顯著

**主張：句子標題＋視覺證據的投影片，比主題詞標題＋條列的投影片，讓聽眾更懂複雜流程。** 實證，但證據主要來自提倡者本人。

- Garner & Alley 2013（B-1）：110 名工程系學生隨機分派，同一段錄音旁白（MRI 偵測腫瘤），只換投影片。結果：
  - 申論題理解 t(93.43)=3.67, p<0.001, **Cohen's d=0.81**；誤解數較少（d=0.47）；動態過程描述 d=0.60。
  - 立即選擇題：**主效果不顯著**（F(1,108)=1.21），只有需要推論的高層次題顯著。
  - 延遲測驗（約 10 天後）：t(93)=4.34, **d=0.89**。
  - 自評心智負荷較低（d=0.50）。
  - 限制：AE 組自評先備知識顯著較高（2.87 vs 2.24, p<0.001；作者說與學習結果不相關）；同時操弄六個多媒體原則，無法拆出是「句子標題」還是「圖」起作用；只有一個主題。
- Garner et al. 2011（B-2，55 vs 56）：AE 組在複雜概念「some of which achieved statistical significance」；**條列組在投影片上寫著的次要統計數字記得比較好**（69% vs 39% 的題目寫在條列上、不在 AE 上）。作者原文：「Perhaps what is most important… is not whether audiences viewing assertion-evidence slides recalled and comprehended significantly more… Rather… that those viewing assertion-evidence slides did not recall and comprehend significantly less.」
- Wolfe, Alley, Garner（B-3，48 vs 52，加入條列動畫）：「although not statistically significant, a positive trend occurred」；作者自己的解釋是條列組這次有逐條出現的動畫，而且**條列組的圖和 AE 組一樣**。原文：「If the visual evidence of the topic-subtopic slides significantly affected the results, then the design of visual evidence appears to play a larger role in the comprehension of complex concepts than previously assumed.」
  → 這是本主題最重要的反證：效果可能主要來自「好的圖」，不是「句子標題」或「拿掉條列」。
- Bland et al. 2024（B-5，2024+）：醫學院藥理課，按 CTML 重做投影片（大圖整合、配色一致、少字），準實驗：主校區 100 人用舊版、分校 40 人用新版＋舊版。CPR 區塊成績 84.8% vs 80.6%（p=0.013），18 個月藥理總成績 85.9% vs 84.7%（p=0.043）；其他 6 個區塊無差。28 位填問卷者 100% 偏好新版。限制：校區不同、新版組同時有舊版可用、成績差約 1 個百分點、主觀評分只來自新版組。作者也寫「the redesigned slides either increased achievement or had no effect」。
- Sripradith 2023（B-6，🟡）：泰國 EFL 文法課 59 人，AE 組後測較高。期刊與方法品質無法確認。
- Alzayed & Alzamel 2022（B-7，🟡）：量「做投影片的人」，AE 組自評負荷較低，但動機、自我效能、理解無差。
- 原作者團隊的說法（Alley 的研究頁）把 2011–2013 寫成一致支持；本檔讀了三份原文後，結論應寫成「第一個大實驗效果大、再測方向一致但不顯著」。

**反駁（作者主張）**：Farkas 2010（B-4）：「he very often contrasts his designs to particularly bad instances of standard designs」「to conduct a valid experiment Alley should compare his design with competently designed standard slides」「his findings, while statistically significant, are surprisingly modest」；並指出 Alley 忽略講者：「How can you meaningfully talk about the comprehension of slides in an oral presentation when you leave out the speaker?」但 Farkas 也同意句子標題有好處：「there is a good case for sentence-style slide titles」，反對的是「每張都要視覺證據」與「條列本身有錯」。

### B2 條列式與「用不用 PowerPoint」

- Baker et al. 2018（B-9，48 研究、22 年）：用 PowerPoint 教 vs 傳統教學，**Hedges' g=0.067（95% CI −0.103 到 0.236）**，無差；K-12 有效果、大學無效果（Q_between=8.575, p=.003）；學科、測量方式不是顯著調節變項。作者建議：「researchers should move past strictly comparing the absence or presence of this instructional tool」，並引 Garner & Alley 2013 說時間該花在照 CTML 原則設計投影片上。→ 工具本身不是變項，設計才是。
- Trypke et al. 2023（B-10，63 研究）：「在有旁白的圖上再加一模一樣的文字」多數研究是負效果（Mayer 2001、Sombatteera & Kalyuga 2012、Yue 2013），而**「短的關鍵字」比「整段相同文字」好**（Sombatteera & Kalyuga、Yue 2013 exp.1–2）；但也有研究沒差（Dooley 2015、Roscoe 2015、Wu 2011）；只有旁白＋文字（沒有圖）時，重複常常有利，尤其是先備知識低的人。→ 投影片上的條列若是講稿逐字稿，在有圖的情況下傷害學習；若是幾個關鍵字，傷害小或有益。這比「條列一律不好」精確。
- Kosslyn et al. 2012（seg-D）：每份簡報平均違反 6.23 類原則，但只量違規頻率，不量理解。
- Wolfe J. et al. 2023/2024（B-8，🟡，2024+ 刊期）：前導研究二發現 SmartArt 類「視覺組織圖」會「backfire by unintentionally indicating imprecise relationships while adding little in terms of visual interest」；前導研究三：長引文不要逐字唸。三個都是前導研究。

### B3 Tufte《Cognitive Style of PowerPoint》與反駁

**Tufte 的主張**（B-11、B-12）：PowerPoint 的模板與條列造成低解析度、碎片化的思考。Wired 摘文：「It induced stupidity, turned everyone into bores, wasted time, and degraded the quality and credibility of communication.」核心案例是哥倫比亞號事故：Boeing 給 NASA 的一張投影片把關鍵風險埋在第五層條列。Tufte 對條列的描述：「base-touching grunts, which show effects without causes, actions without actors」。
**官方調查報告**（B-13，CAIB 2003 Vol.1 p.191）真的採納了這個觀點，原文：「The Board views the endemic use of PowerPoint briefing slides instead of technical papers as an illustration of the problematic methods of technical communication at NASA.」報告該頁的旁注直接引自 Tufte 的分析（「significant」在一張投影片出現 5 次、意思從可測差異到「everyone dies」）。→ 寫文章時要分清：CAIB 說的是「用投影片取代技術報告」，不是「PowerPoint 害死太空人」。
**反駁**：
- Doumont 2005（B-14）三點：口語與書面不分（「Tufte seems to consider throughout the booklet that the slides are the presentation」）；把產品（投影片）、製作工具（PowerPoint）、投影工具混為一談；證據偏誤——「Out of the three much criticized Boeing reports, only three slides are shown… and only one is analyzed—the worst one」，且缺比較基準：「comparison points are inappropriate or absent」。Doumont 同意 Tufte 的部分：投影片是給聽眾理解的、不是給講者提詞的；很多投影片雜訊太多。
- Kaplan 2011（B-15，單一組織民族誌）：PowerPoint「should not be characterized simply as effective or ineffective」，它在策略制定中讓人能協作、重組、決定誰被納入。→ 不是學習成效研究，回應的是「PowerPoint 讓組織變笨」的說法。
- Farkas 2010（B-4）把 Tufte、Alley、Atkinson 放在一起批評：都忽略講者。
- Kernbach et al. 2015（B-16，🟡）：把文獻分成 Early Criticism → Heated Debate → Scientific Take-Off 三期，整理出 18 種「constraining qualities」（認知、情緒、社會）。
- 2024+：沒有找到直接重新檢驗 Tufte 論點的新實驗；Baker 2018 是最接近的系統性證據（工具本身無效果，也無害）。

### C1 程式路線：會跑不等於畫對，最大的風險是「默默捏造資料」

已在 seg-E1：VisEval（GPT-4 matplotlib 通過率 75%、21% 跑得出但畫錯）、Text2Vis、PlotCraft、ChartMimic。本檔補 2026：
- **Raiven 2026（C-6）**：100 題 benchmark，對照 ChatGPT 5.4、Claude Opus 4.6、Gemini 3.1 Pro 直接寫 HTML/D3。最嚴重的失敗是「silent data fabrication」：資料檔讀不進來時，基準系統「silently substituted fabricated or simulated datasets, producing plausible-looking visualizations built on invented data」；使用者研究中有人用 Cursor 做出「no real data at all」的圖，有人花 20 分鐘才發現。Raiven 讓 LLM 只看欄位等 metadata、輸出受 schema 約束的 DSL，再由確定性編譯器產生 D3／VTK.js，100% 可編譯；原文：「Silent data fabrication of this kind is architecturally impossible in Raiven: data is handled entirely by deterministic code, and the LLM never directly accesses or processes the underlying data.」限制：作者自己的系統、100 題、偏科學視覺化。
- **VisEditBench 2026（C-7）**：1,395 題「改既有圖表程式」，24 個 VLM；最佳 Claude Opus 4.6 通過率 76.0%，依參考圖改風格最弱（Claude-4.6-Sonnet 55.71%）；把 GPT-4o 包成「產生→執行→看渲染圖→再改」的 VisEditAgent，從 55.75% 升到 67.99%。原文：「demonstrating the importance of render-grounded feedback for faithful visualization editing」。與 seg-E2 的 S27（只看 JSON 自查沒進步、看渲染圖才進步）一致。
- DV-World 2026（C-8，🟡）：真實情境 260 題，最強模型整體不到 50%。Crystalis 2026（C-9，🟡）：多視圖協調，通用 agentic coding 基準端到端成功 8.3%，拆成結構化查詢後最高 75%。
- **函式庫本身的定位（官方文件）**：D3「is a low-level toolbox… not a charting library in the traditional sense」，官方建議「Unless you need D3's low-level control, we recommend our high-level sister library: Observable Plot… a histogram in D3 might require 50 lines of code, Plot can do it in one」（C-10）。Vega-Lite「provides a concise, declarative JSON syntax」（C-11）。
- **缺口**：找不到在同一批任務上比較「LLM 寫 D3 vs Vega-Lite vs Plot vs matplotlib」錯誤率的公開評測。Raiven 的結果支持「中間有一層可驗證的宣告式規格」這個方向，但它比的是自家 DSL vs 自由寫 HTML，不是 Vega-Lite vs D3。

### C2 生圖模型：官方自己寫「資料圖要自己查」

**官方文件的限制段（原文）**
- OpenAI（C-1，2026-12-09 讀取；文件目前列 gpt-image-2.5／2.6 Sunburst、Flare，提到 SVG 輸出與 complexity 參數）：「Text Rendering: Although significantly improved, the model can still struggle with precise text placement and clarity.」「Composition Control: … the model may have difficulty placing elements precisely in structured or layout-sensitive compositions.」complexity 參數說明：「Higher complexity can help with dense text, complex layouts… Higher complexity can increase latency and introduce unwanted changes」。（文件同頁同時寫 2.5 與 2.6，版本號以讀取當下為準，動筆前要重查。）
- Google 提示詞指南（C-3，2025-11-20）「A note on current limitations」：「Rendering small text, fine details, and producing accurate spellings may not work perfectly.」「Data and factual accuracy: Always verify the factual accuracy of data-driven visuals like diagrams and infographics.」「Multilingual text generation may make grammar mistakes or miss specific cultural nuances.」
- Gemini API 文件（C-2）：「For best performance, use the following languages: EN, ar-EG, de-DE, es-MX, fr-FR, hi-IN, id-ID, it-IT, ja-JP, ko-KR, pt-BR, ru-RU, ua-UA, vi-VN, zh-CN.」**清單只有 zh-CN，沒有 zh-TW**。「When generating text for an image, Gemini works best if you first generate the text and then ask for an image with the text.」所有輸出帶 SynthID。
- Google 發布文（C-4）是行銷：「create accurate visuals with legible text in multiple languages」「represent data as infographics」。同一家公司的提示詞指南就要求「Always verify」。

**有方法的評測**
- IGenBench 2026（seg-E1）：最強 Nano Banana Pro 逐題正確 0.90、整張全對 0.49；資料完整度平均 0.21。
- STRICT 2025（C-5）：英、法文在 GPT-4o、Gemini 2.0 約 800 字以內維持良好，之後下降；「For Chinese, the overall model performance remains poor. However, GPT-4o still consistently outperforms the other models.」Flux、Gemini 2.0 字數變長時常不照指令。限制：測的是 2025 年初的模型，不代表 Nano Banana Pro／gpt-image-2.x。
- 繁中：沒有找到有方法的繁體中文資訊圖評測。個人測試（C-18，4 題）：大字封面標題全對，「多個文字區塊、字級小」的圖解出現壞字；作者另稱重存檔後 C2PA 憑證消失（未驗證）。這只能當「待測現象」，正好和 Google 的「small text」限制一致。

### C3 設計工具的 AI 功能：改設定，不畫像素

| 工具 | AI 功能（官方說法） | 動到什麼 | 值得記的限制 |
|---|---|---|---|
| Flourish（Canva 旗下）（C-12） | Flourish Assistant：用自然語言改樣式、標題、來源、版面、檢查無障礙 | **直接改視覺化設定**：「applies changes directly to your visualization settings, so you can see what changed and undo it」 | 「The Assistant is powered by Claude Haiku.」自訂模板尚未支援；公司帳號可整個關閉；額度制 |
| Canva（C-13） | Magic Charts 依資料建議圖型；Magic Insights 自動找趨勢；Magic Formulas | 圖型建議＋洞見文字 | 新聞稿無準確度說明；「Magic Insights」自動寫洞見，對應 seg-E1 的「說得通但不一定是使用者要的」 |
| Figma（C-14、C-15、C-16） | First Draft：用 Figma 自建的線框／設計元件庫拼出初稿；Figma Make：prompt 生互動 app 程式 | First Draft 拼元件；Make 產生程式碼 | First Draft「excel at… common design patterns… you might find things go awry when generating concepts from outside these design frameworks」；目前不能用自己的設計系統。前身 Make Designs 2024-07 因產出近乎 Apple 天氣 app 被下架，Figma 說沒有訓練模型，問題出在委託製作的設計系統「variability is too low」（Field，經 The Verge） |
| Datawrapper | 搜尋官網部落格與說明，**沒有找到官方內建 AI 功能** | — | 有第三方 MCP（C-17，Ben Welsh，README 自稱「early and experimental」），透過官方 API 建立、改樣式、發布圖表 |

共同模式：做得穩的工具都讓 AI 改**結構化設定或元件**，不讓它產生像素；Figma 2024 的事件則說明「從少量範本拼裝」會讓輸出長得一樣（與 seg-E2 的 distributional convergence 同一件事）。

### C4 給 agent 的建議（由上面證據推出；標明依據）

1. **數字、文字、結構留在程式或宣告式規格裡，生圖模型只做無字底圖或風格**（IGenBench、Google「Always verify」、Paper2Poster、LayerCanvas；Gemini 官方建議先產文字再上圖）。
2. **LLM 不碰原始資料值**：讓它寫規格（Vega-Lite JSON、Plot 呼叫、自訂 DSL），由程式讀檔與綁資料；讀檔失敗要報錯，不准用模擬資料補（Raiven 的 silent fabrication）。
3. **一般圖表預設用高階函式庫**（Plot／Vega-Lite／matplotlib 高階 API），D3 留給需要客製互動或特殊版面（D3 官方文件自己這樣建議）。這是工具定位，不是錯誤率比較的結論。
4. **一定要看渲染結果再改**：產生→執行→截圖→VLM 或規則檢查→修（VisEditBench、seg-E2 S27）。
5. **繁體中文字一律由字型排版**，不要讓生圖模型寫小字；需要圖中有字時，大標可試，標註與說明用 SVG／HTML 疊上（Gemini 語言清單無 zh-TW、Google 小字限制、STRICT 中文差、個人測試現象）。
6. **用設計工具 API 時，讓 agent 改設定、保留 undo**（Flourish Assistant 的設計；Datawrapper MCP）。
7. **捲動式與互動**：重要內容不藏在點擊後；需要動就用捲動觸發；先確定靜態版本身完整（Tse、Aisch、Roth 2026、Conlen）。
8. **簡報**：標題寫成一句結論可以當預設，但不要強制每張配圖；條列若要留，寫成關鍵字而不是講稿（B1 反證、Farkas、Trypke）。

---

## 4. 衝突與未解（不選邊）

1. **捲動 vs 翻頁誰記得多**：Song 2022 長捲動記憶較好（74.5% vs 68.3%）；McKenna 2017 stepper vs scroller 投入與理解都沒差。兩者的「翻頁」設計不同（Song 的投影片無快速回看）。
2. **捲動式比較投入**：多數研究說是，但 Solen 2026 指出這個領域的投入研究大多只有自陳、沒有定義。
3. **assertion–evidence 的效果**：Garner & Alley 2013 d≈0.8–0.9；同團隊 2011 部分顯著、另一次再測不顯著；Farkas 認為對照組被做得太爛。效果該歸給「句子標題」「拿掉條列」還是「好的圖」，現有資料分不開。
4. **條列有沒有害**：Trypke 的回顧在「有圖＋旁白」時多數負面，但也有無差研究；Garner 2011 條列組反而記得投影片上的次要數字。
5. **PowerPoint 有沒有讓人變笨**：Tufte 與 CAIB 說投影片取代技術報告有害；Kaplan 說它讓協作成為可能；Baker 統合分析說對學習無效果也無害。三者量的東西不同（組織決策、組織實踐、課堂學習）。
6. **生圖模型的中文能力**：Google 行銷說多語言文字準確；同一家公司的 API 文件語言清單沒有 zh-TW、提示詞指南說小字與拼字不可靠；STRICT 說中文差但測的是舊模型。沒有新模型的繁中評測。
7. **OpenAI 文件版本號**：同一頁同時寫 gpt-image-2.5 與 GPT-Image-2.6，動筆時要重查。

---

## 5. 五關自查

| 關 | 結果 |
|---|---|
| 1 一手來源 | 主要主張都有原文：A 主題 13 份 ✅（A-1 到 A-8、A-11 到 A-13、A-17）；B 主題 11 份 ✅；C 主題 15 份 ✅。🟡 共 11 份（A-9、A-10、A-14、A-15、A-16、B-6、B-7、B-8、B-16、C-8、C-9）：都是付費牆或 Cloudflare 擋爬蟲，或時間優先順序較低，結論不依賴它們單獨成立。Tufte 小冊本身付費未讀，用作者自己發表的 Wired 摘文與網站筆記代替。 |
| 2 證據類型 | 每份都標了實證／作者主張／規範／官方文件；實證記了樣本、對照、量什麼（理解、記憶、投入自陳、完成時間、通過率）與效果量（Garner d、Baker g、Song F、Méndez 百分比）。 |
| 3 時效 | A1：Méndez 2026、Chen 2026、Solen 2026；A2：無 2024+ 公開完讀率（已標缺口）；A3：Roth 2026、Houtman 2025；A4：Roth 2026。B1：Bland 2024；B2：Wolfe 2024（🟡）、Trypke 2023；B3：無 2024+ 新實驗（已標）。C1：Raiven、VisEditBench、DV-World、Crystalis 2026；C2：官方文件 2025-11 與 2026-12 讀取、STRICT 2025、IGenBench 2026；C3：各產品頁 2025–2026 讀取。 |
| 4 反證 | A：Solen 2026 證據品質、McKenna 無差；B：Alley 團隊自己的不顯著再測（B-3）、Farkas、Doumont、Kaplan、Baker 無效果；C：Raiven 的捏造資料、Google 自己的限制段、Figma 2024 下架。 |
| 5 飽和 | 英文換過：scrollytelling／scroller vs stepper／longform infographic vs slideshow／narrative visualization engagement；assertion-evidence／sentence headline／bullet points／verbal redundancy／PowerPoint meta-analysis／Cognitive Style of PowerPoint critique；LLM visualization code generation／DSL／render-grounded／text rendering benchmark Chinese。中文換過：捲動式敘事、滾動講述、簡報投影片設計實證、AI 生圖繁體中文資訊圖。最後兩輪新結果多為已讀或同團隊重複。未飽和處：捲動式完讀率（業界不公開）、繁中生圖評測（找不到有方法的）。 |

---

## 6. 對系列文的建議

### 捲動與互動敘事：建議 1 篇（主題），可選 1 篇組織篇

- **〈捲動、點擊、還是一張靜態圖〉**（主題）
  - 聚焦問題：做成捲動式值得嗎？讀者會點嗎？
  - 內容：A1 表格（理解多半打平、投入感較好、證據品質警告）＋A3 編輯部轉向（Tse 原文全段、Roth 2026 數字）＋A2 讀者停留現況。點擊率的部分只摘要並連到站內 interactive-figures 那篇，不重寫。
  - 讀者讀完能做：用一張判斷表決定「靜態／捲動觸發／可操作」三選一；知道重要內容不要藏在互動後面；知道「捲動式比較好懂」目前沒有證據，好處在投入感與節奏。
  - 位置：放在 21〈懶人包與多格畫面怎麼排〉之後、23〈解說影片的畫面〉之前（同屬「一串畫面怎麼排」），或與 21 合併成上下篇。
- 可選：**〈Snow Fall 十四年〉**（經典篇格式）：Snow Fall → Tse 2016 → Roth 2026，講編輯部形式的興衰；材料偏產業史，讀者研究少，建議先不做，等使用者決定。

### 簡報投影片：建議 2 篇

- **〈投影片標題寫一句結論：assertion–evidence 的證據有多強〉**（主題）
  - 聚焦問題：把標題改成一句話、把條列換成圖，聽眾真的更懂嗎？
  - 內容：B1 三個實驗並排（d 0.8 → 部分顯著 → 不顯著）、Farkas 反駁、Bland 2024、Baker 2018「工具本身無效果」、Trypke「關鍵字 vs 講稿」。
  - 讀者讀完能做：改自己的簡報時，標題寫結論、條列只留關鍵字、圖要能當證據；知道哪部分有證據、哪部分是提倡者主張。
  - 位置：接在 11〈標題要寫結論嗎〉之後（同一個「結論式標題」問題延伸到簡報），與 seg-D 的 Kosslyn 互相引用。
- **〈Tufte 說 PowerPoint 讓人變笨，對嗎〉**（書籍／經典導讀格式）
  - 聚焦問題：哥倫比亞號那張投影片到底說明了什麼？
  - 內容：Tufte 論證、CAIB p.191 原文、Doumont 三點、Kaplan、Baker。
  - 讀者讀完能做：分清「投影片取代書面報告」與「投影片本身」的問題；知道什麼時候該改發文件。
  - 位置：放在 8〈Tufte《VDQI》〉之後，或併入 15〈Snow 霍亂地圖與挑戰者號的圖〉當姊妹篇（同為 NASA 太空梭事故與 Tufte 的分析）。建議與 15 相鄰。

### AI 生圖與圖表工具：建議擴充既有 29，外加 1 篇

- **擴充 29〈AI 畫的資訊圖錯在哪〉**：加入 C2 官方限制原文（OpenAI、Google 三份）、Gemini 語言清單無 zh-TW、STRICT 中文結果、Raiven 的資料捏造、VisEditBench 的渲染回饋。這些補的是 seg-E1 沒有的「官方自己承認的限制」與「2026 程式路線新證據」。
- **〈設計工具的 AI 功能在做什麼〉**（主題，新增，偏實作）
  - 聚焦問題：Figma、Canva、Flourish、Datawrapper 的 AI 各改了什麼？給 agent 用時怎麼接？
  - 內容：C3 表格＋C4 建議 1–8（每條附依據）。
  - 讀者讀完能做：為自己的 agent 選路線（程式規格／工具 API／生圖只做底圖）；寫出「不碰原始資料」「看渲染再改」「中文字用字型」三條 skill 規則。
  - 位置：放在 29 之後、30〈為什麼 AI 做的設計都長一樣〉之前；Figma 2024 事件可當 30 的開場例子。
- 注意：工具版本與功能變動快，動筆當週要重新讀 C-1、C-2、C-12 到 C-15。

---

## 7. toolDegradation 紀錄

| 時間 | 工具 | 狀況 | 改用 |
|---|---|---|---|
| 全程 | Groundlane `paper_search`／`web_search` | 可用（Tavily、Brave 子供應商偶爾 unavailable，自動改 Exa） | — |
| 一次 | Groundlane `web_search`（Figma 查詢） | 502 Bad gateway（Cloudflare） | 等待後重試成功 |
| 多次 | curl（Elsevier ScienceDirect、Sage、T&F、ACM、jbe-platform、utppublishing、Lancaster eprints） | 403／Cloudflare 驗證頁／連線失敗 | Academia 作者稿用 firecrawl；其餘標 🟡 |
| 一次 | Groundlane `web_fetch`（ScienceDirect） | 403 IP blocked | firecrawl_scrape（Academia 版本）成功 |
| 兩次 | jina `read_url`（T&F、ACM） | Cloudflare 驗證頁；問答抽取需 API key | 標 🟡 |
| 一次 | curl（MIT Doumont PDF） | 掃描檔，pdftotext 只得 106 字 | firecrawl_scrape PDF 解析成功 |
| 一次 | curl（deepmind.google、ai.google.dev） | 壓縮未解／JS 頁 | 加 `--compressed`；從原始 HTML 取 Markdown 原文 |
| 一次 | curl（canva.com newsroom） | 403 | Groundlane web_fetch 成功 |
| 未用 | Keenable、You.com、Tavily MCP、linkup | 不需要（前段工具已取得） | — |
