# 母群掃描：英文 AI 日報電子報（人類編輯為主）

掃描日：2026-12-06（週日）。範圍：每日或每個工作日出刊、以 AI 產業／技術新聞為主的英文公開電子報。
不含：自動化 digest 與聚合站、中文、日韓（其他 agent 負責）；純論文清單、單一公司 blog、個人社群帳號。

欄位說明：
- **最近一期**：本次實際打開 RSS、封存頁或 sitemap 看到的最新日期，不是推估。
- **RSS**：用 `curl -sI` 加上 XML 解析驗證，要回 200、content-type 是 XML、能解析出 item 才算「可用」。beehiiv 只有在發行者開啟時才有 `rss.beehiiv.com/feeds/<id>.xml`，而且 id 無法從網址推出；首頁沒有 rss link、`/feed` `/rss` `/feed.xml` `/rss.xml` 都 404 的，記為「無公開 RSS」。
- **來源連結**：打開最近一期（或 feed 全文），看內文有沒有連到外部原始來源，再數外部網域。沒有逐條核對「每一條都附」。
- **更正**：用 `correction|corrected|erratum|clarification|an earlier version` 掃近 20 期 feed 全文或本期頁面，命中的字都人工看過上下文。「未見」只代表這段期間沒有出現編輯更正，不代表沒有更正機制。

## A. 在範圍內：日更或工作日更新，2026-11～12 仍在出刊（21 家）

| # | 名稱 | URL | 頻率（實測依據） | 最近一期 | 發行者類型 | 訂閱數（出處） | 封存頁 | RSS（實測） | 來源連結 | 更正 | 付費牆 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | The Rundown AI | https://www.therundown.ai/ | 工作日（feed 12-04, 12-03, 12-02, 12-01, 11-30…） | 2026-12-04 | 獨立（創作者創辦的媒體公司） | 首頁寫 3,500,000+ readers（2026-12-06 讀取）；Doomers 列 AI 報 1.7M，旗下全部電子報 2.5M+（2026-10-21） | https://www.therundown.ai/articles | 可用：https://www.therundown.ai/feed（application/rss+xml，50 items；item 是單篇文章，不是整期，正文只有摘要） | 有。本期連到 anthropic.com、ft.com、github 原文 | 未見 | 免費（另有付費的 Rundown University） |
| 2 | TLDR AI | https://tldr.tech/ai | 工作日（feed 12-04 到 11-25 跳過週末；11-28 感恩節隔天沒出） | 2026-12-04 | 獨立（TLDR 電子報公司） | 1,100,000（tldr.tech/ai 頁面）；Doomers 列 1.15M | https://tldr.tech/ai/archives | 可用：https://tldr.tech/api/rss/ai（text/xml，20 items，每期 1 item；feed 只有標題，正文要開 `/ai/YYYY-MM-DD`） | 有。每條一個原文連結（本期 17 個外部網域：anthropic.com、huggingface.co、blog.google…） | 未見 | 免費 |
| 3 | Superhuman AI | https://www.superhuman.ai/ | 每日（sitemap /p/ 12-05 週六有 Robotics special，12-04、12-03…） | 2026-12-05 | 獨立 | 首頁同時寫 1,500,000+ professionals 和 1 million+ readers，兩數不一致 | https://www.superhuman.ai/archive | 無公開 RSS（/feed 等都 404） | 有（本期 20 個外部網域） | 未見 | 免費（頁面模板有 premium 字樣，本期全文可讀） |
| 4 | The Neuron | https://www.theneurondaily.com/ | 每日，週六也出（feed 12-05、12-04…） | 2026-12-05 | 媒體（2025-01 被 TechnologyAdvice 收購，出處 Gizmodo） | 首頁寫 700,000+ professionals | https://www.theneurondaily.com/archive | 可用：https://rss.beehiiv.com/feeds/N4eCstxvgX.xml（application/xml，20 items，含全文） | 有（本期 25 個外部網域，含 aisi.gov.uk、npr.org） | 未見（命中的 correction 出自業配文） | 免費 |
| 5 | Mindstream | https://www.mindstream.news/ | 工作日（sitemap 與封存頁 12-04、12-03…；Gizmodo 稱連續 1,000+ 期沒漏） | 2026-12-04 | 廠商（HubSpot 收購，出處 Gizmodo） | 首頁寫 200,000+ readers | https://www.mindstream.news/archive | 無公開 RSS | 部分（本期外部來源只有 reuters、bbc 等少數幾個） | 未見 | 免費 |
| 6 | The Deep View | https://www.thedeepview.com/ | 工作日（feed 12-04、12-03、12-02、12-01） | 2026-12-04 | 獨立（母公司未查） | 首頁寫 750,000+ readers | https://www.thedeepview.com/newsletter | 可用：https://www.thedeepview.com/feed.xml（25 items，item 是單篇文章，正文只有摘要） | 有（本期含 cisa.gov、nature.com、nytimes.com） | 未見 | 免費 |
| 7 | Techpresso（Dupple） | https://dupple.com/techpresso | 每日，週六也出（feed 12-05…） | 2026-12-05 | 媒體集團（Dupple） | 810K+（Gizmodo）；820,000+（Dupple 廣告頁，經搜尋摘要） | https://archive.techpresso.co/ | 可用：https://rss.beehiiv.com/feeds/ez2zQOMePQ.xml（20 items，含全文） | 有（本期 22 個外部網域） | 未見 | 免費 | 
| 8 | AIpresso（Dupple） | https://aipresso.com/ | 工作日（封存頁 12-04, 12-03, 12-02, 12-01, 11-30, 11-27…） | 2026-12-04 | 媒體集團（Dupple） | 32,000+（Dupple「best AI newsletters to advertise in」頁，經搜尋摘要） | https://aipresso.com/archives/（2026-08 創刊，共 89 期） | 無公開 RSS（/feed 等 404；有 sitemap） | 有（本期 33 個外部網域，含 arxiv、developer.nvidia.com） | **有更正政策**：about 頁 schema 標了 correctionsPolicy，並附更正回報信箱 | 免費 |
| 9 | Axios AI+ | https://www.axios.com/newsletters/axios-ai-plus | 工作日（Gizmodo 列 Weekdays；本次只看到最新一期，沒有逐日核對） | 2026-12-04 | 媒體 | 未公開（Gizmodo 列 n/d） | 未查（只有最新一期公開；curl 被 Cloudflare 擋，改用 firecrawl 取得） | 無公開 RSS（沒找到專屬 feed） | 有（連到 WSJ、NYT、X 原文和 Axios 自家報導） | Axios 有 /about/ethics 頁，但內容是 JS 渲染，沒讀到更正段落：未查。本期署名了編輯與校對（copy editing） | 免費 |
| 10 | The AI Brief（Gizmodo） | https://gizmodo.com/gizmodo-is-launching-a-daily-newsletter-about-ai-2000829171 | 工作日早上 7 點 ET（自稱） | 未查（沒找到公開網頁封存，2026-10 下旬創刊） | 媒體 | 100K+（Gizmodo 自稱，2026-11-17 文章） | 未查 | 未查到 | 未查 | 未查 | 免費 |
| 11 | There's An AI For That（TAAFT）newsletter | https://newsletter.theresanaiforthat.com/ | 每日，含週末（封存頁 11-27 到 12-05 每天都有） | 2026-12-05 | 廠商（AI 工具目錄站） | 首頁寫 1.8 million readers；Readless 寫 2.5M+ | https://newsletter.theresanaiforthat.com/archive | 無公開 RSS（Cloudflare challenge，curl 被擋；Groundlane 用瀏覽器取得頁面，頁內沒有 rss link） | 未查 | 未查 | 免費 |
| 12 | The Code（Superhuman 旗下） | https://codenewsletter.ai/ | 工作日（sitemap 與封存頁 12-01 到 12-04） | 2026-12-04 | 獨立（Superhuman 旗下） | 350K+（自家網站，經 Dupple 頁摘要轉引；沒直接核對） | https://codenewsletter.ai/archive | 無公開 RSS | 未查 | 未查 | 免費 |
| 13 | AlphaSignal | https://alphasignal.ai/ | 近乎每日（封存頁 11-25、11-29、11-30、12-02、12-03、12-04） | 2026-12-04（電子報封存）；feed 到 12-06 | 獨立 | 320k+（Dupple 轉引其合作表單；首頁沒寫） | https://alphasignal.ai/archive | 有 feed：https://alphasignal.ai/feed.xml（rss+xml，50 items），但內容是網站上的 model/paper/news 單篇，一天好幾則，**不是電子報本身** | 未查（feed 只有摘要） | 未見 | 免費（未查是否有付費層） |
| 14 | AI Breakfast | https://aibreakfast.beehiiv.com/ | 每週約 3 期（封存頁 12-04、12-02、11-30、11-25；topainewsletters 寫 3x/week） | 2026-12-04 | 獨立 | 首頁寫 100,000 subscribers | https://aibreakfast.beehiiv.com/archive | 無公開 RSS | 有（本期 32 個外部網域，原始來源多：aisi.gov.uk、bair.berkeley.edu、nikkei…） | 未見 | 免費 |
| 15 | AI Valley | https://www.theaivalley.com/ | 每週約 3 期（12-04、12-02、11-30、11-27）。多個名單仍標「Daily」，**實際已降頻** | 2026-12-04 | 獨立 | 首頁寫 100,000+ people | https://www.theaivalley.com/archive | 無公開 RSS | 有（本期 21 個外部網域） | 未見 | 免費 |
| 16 | Neatprompts（舊名 Prompts Daily） | https://www.neatprompts.com/ | 每日，含週末（feed 12-06 週日、12-05…） | 2026-12-06 | 獨立 | 首頁寫 100,000+ leaders | https://www.neatprompts.com/archive | 可用：https://rss.beehiiv.com/feeds/vGKavlVUFO.xml（20 items，含全文） | 有（本期 25 個外部網域） | 未見 | 免費 |
| 17 | Forward Future（The Future Today） | https://forwardfuture.com/newsletter | 工作日（封存頁 12-04, 12-03, 12-02, 12-01, 11-30, 11-27） | 2026-12-04 | 獨立（YouTube 創作者 Matthew Berman 品牌） | 首頁寫 105k professionals | https://forwardfuture.com/newsletter/daily | 無公開 RSS | 有（本期含 reuters、economist、politico、bbc） | 未見 | 免費 |
| 18 | The AI Report（舊名 AI Tool Report，aitoolreport.com 已轉址到這裡） | https://www.theaireport.ai/ | 名義上每日；封存頁 11-12 到 11-19 幾乎每天出，**11-19 之後就沒有新期** | 2026-11-19 | 獨立 | 400,000+（封存頁 meta 描述） | https://www.theaireport.ai/newsletters | 無公開 RSS | 有（本期 18 個外部網域） | 未見 | 免費 |
| 19 | The Microdose AI | https://themicrodose.ai/ | 大致工作日，有空檔（12-03, 12-02, 12-01, 11-24, 11-23, 11-20…；感恩節那週停） | 2026-12-03 | 獨立 | 未查 | 未查（/archive 404） | 可用：https://themicrodose.ai/feed/（rss+xml，10 items，含全文） | 有（ft.com、theinformation、arxiv、ethz.ch） | 未見 | 免費 |
| 20 | Superpower Daily | https://superpowerdaily.com/ | 首頁標「Newsletter frequency: Daily」；網站一天發多篇 | 2026-12-06（網站 feed） | 獨立 | 首頁寫 350k readers | https://superpowerdaily.com/archive | 有 feed：https://superpowerdaily.com/rss.xml（50 items），內容是網站單篇新聞，**不是整期電子報** | 部分（本則只有 cnbc、mckinsey、x） | 未見 | 免費 |
| 21 | Beginners in AI | https://beginnersinai.org/ | 自稱「A new issue every morning… seven days a week」；網站 /feed/ 只看到指南，每 2～3 天一篇 | 電子報：未查；網站指南 2026-12-04 | 獨立 | 未查 | https://beginnersinai.org/newsletter/（沒有逐期封存） | /feed/ 可用，但只有網站文章；/newsletter/feed/ 是留言 feed，不能用 | 未查 | 未查 | 免費 |

## B. 掃到、打開，但頻率不符或已停刊（生命週期紀錄）

| 名稱 | URL | 實測狀態 | 最近一期 | RSS |
|---|---|---|---|---|
| Ben's Bites | https://www.bensbites.com/ | **原本是日報，現在每週 2 期**（feed 12-01、11-24、11-19、11-17、11-12…；Gizmodo 寫「Twice a week」、已搬到 Substack）。118K+（Gizmodo）／172,000+（Doomers） | 2026-12-01 | 可用：https://www.bensbites.com/feed |
| Daily Zaps | https://www.dailyzaps.com/ | **疑似停刊**：sitemap 和封存頁最後一期是 2026-09-02，之前已經變成不定期（08-04、08-01、07-31） | 2026-09-02 | 無公開 RSS |
| AI Secret | https://www.aisecret.us/ | **網站無法存取**：Cloudflare 1000「DNS points to prohibited IP」（2026-12-06）。生命週期無法判定 | 未查 | 無法取得 |
| The AI Break | https://theaibreak.substack.com/ | 免費新聞期每週 2～3 期，其餘是付費教學；整體不是日報 | 2026-12-04 | 可用：/feed（Substack） |
| Nate's Substack | https://natesnewsletter.substack.com/ | 約隔日出，但大多是付費策略長文，不是新聞彙整，排除 | 2026-12-04 | 可用：/feed |
| Opinion AI | https://opinionai.substack.com/ | 近乎每日，但全是付費教學／清單文，不是新聞彙整，排除 | 2026-12-05 | 可用：/feed |
| Future Tools（Matt Wolfe） | https://futuretools.io/newsletter | 週三、週五各一期（封存頁 12-04、12-02、11-27…） | 2026-12-04 | 無公開 RSS |
| Fortune Eye on AI | https://fortune.com/topic/eye-on-ai/ | 不是日報（頁面寫「each Tuesday」；實際頻率推測每週 1～2 期，未確認） | 未查 | 只有全站 fortune.com/feed，沒有專屬 feed |
| Sources（Alex Heath） | https://sources.news/ | 每週約 1 期（12-04、11-17、11-14、11-10） | 2026-12-04 | 可用：/feed |
| Import AI | https://importai.substack.com/ | 週更（11-30、11-23、11-16…） | 2026-11-30 | 可用：/feed |
| Last Week in AI | https://lastweekin.ai/ | 名義週更，實際有斷層（10-09 之後到 11-11 才出下一期） | 2026-12-01 | 可用：/feed |
| Latent Space／AINews | https://latent.space/news/ | AINews 工作日出，但主要靠自動化生成，**歸自動化 digest 那組**；這裡只做邊界紀錄 | 2026-12-05 | 可用：https://latent.space/feeds/all.xml（AINews 和 podcast 混在同一條） |
| The Batch | https://www.deeplearning.ai/the-batch/ | 週更（claudeaitrainer 寫 issue 376 是 2026-10-23） | 未查 | 未查到 |

## 掃描方法實際做了什麼

1. **搜尋聚合**：用 Groundlane web_search 搜了 6 組關鍵字：best daily AI newsletters 2026；daily AI newsletter list subscribers；"AI news digest" daily newsletter every weekday；new daily AI newsletter launch 2026；AI newsletter shut down／final issue／moving to weekly 2026；daily AI newsletters list AI Valley／AI Breakfast／… 。打開了 Gizmodo「17 Best AI Newsletters」（2026-11-17）和 Doomers「Checked Subscriber Counts」（2026-10-21）兩份全文；Readless、DataCamp、daily.dev、Dupple、CiteHawk、navid.me、topainewsletters、holisticseo 只用了搜尋摘要。
2. **平台排行**：
   - Substack：直接打 `substack.com/api/v1/category/leaderboard/4/paid` API，抓了 Technology 類 Top Bestsellers 全部 100 名（4 頁），篩出 AI 相關的約 50 個。這個榜**按付費營收排名**，大多是週更分析或教學。符合「日更新聞」的只有 Nate's Substack、Opinion AI、The AI Break 三個邊界案例，查過都排除（見 B）。Rising 榜的 API 回傳是空的。Substack 沒有獨立的 AI 類別。
   - beehiiv：沒有公開排行或 API。用 BeeDirectory「10 Best AI Newsletters on Beehiiv」代替（全文被 Vercel 429 擋，只用了搜尋摘要），再加上 beehiiv 官方部落格兩篇推薦文的摘要。
3. **推薦鏈**：從 Rundown、TLDR、Superhuman、Neuron、AlphaSignal、Import AI、Ben's Bites 出發，順著各榜單裡互相出現的名字往外擴，補到 Mindstream、Deep View、Techpresso、AIpresso、TAAFT、AI Report、AI Breakfast、AI Valley、Neatprompts、Forward Future、The Code、Microdose、Superpower Daily、Beginners in AI、Daily Zaps、AI Secret、Axios AI+、Gizmodo AI Brief。**電子報內文的「我們推薦」區塊（beehiiv Boosts／Recommendations）沒有逐家打開**，這一步做得比較淺。
4. **生命週期確認**：寫了兩支腳本：`probe.py` 找 RSS 並解析最新日期；`sitemap.py` 讀 beehiiv sitemap 的 /p/ lastmod 和封存頁上的日期。37 個候選都自動探測過，抓不到的再用 Groundlane web_fetch 或 firecrawl 補。Substack 用 `/api/v1/archive` 看每期的 audience（免費或付費）。最新一期的日期全部來自實際打開的頁面或 feed。
5. **來源連結與更正**：`issue.py` 會從最近一期或 feed 全文數外部網域、掃更正字樣，命中的地方都人工看過上下文。The Rundown 另外開了全文，確認內文有連到 Anthropic 和 FT 原文。

## 掃到但沒打開的名單

- 舊榜單裡的名字（多半是 2024–2025 的名單，存活狀態未查）：Big Brain Daily、Synthetic Mind、Morning With AI、Bot Eat Brain、AI Hustle、Not a Bot、Inside AI、Death to Humans、Through the Noise、AI News You Can Use、Futurepedia newsletter、80/20 AI（8020ai.com 是不相干的網站，正確網址沒找到）、AI Fire、AI Tidbits（週更）、AI Business Weekly（aibusinessweekly.net 自稱日更）。
- 主流媒體科技／AI 日報沒有系統掃：The Information「AI Agenda」（付費）、Politico「Digital Future Daily」、VentureBeat、Semafor Tech、Bloomberg Tech、WSJ、Business Insider、TechCrunch AI。這是明確的缺口。
- Substack 榜上與 AI 相關但非日更的（The Memo by LifeArchitect、AI Supremacy、Don't Worry About the Vase、Understanding AI、Interconnects、TheSequence 等）只看了簡介，沒有打開。
- Hark News、DevBrief、Readless、Skimless、daily.dev 屬於聚合或個人化 digest，留給自動化那組處理。

## 偏誤

- **搜尋結果偏 SEO 名單**：前排結果幾乎都是「best AI newsletters」文章，作者多半是廣告商、聚合產品或電子報本身（Gizmodo 把自己排第 1，Dupple 推自家 Techpresso）。大型、有在買曝光的電子報被過度代表，小型高品質的日報可能漏掉。
- **訂閱數全是自報**：表中數字都是首頁或廣告頁的自報值，沒有稽核。同一家常出現好幾個數字（Superhuman 首頁同時寫 1M+ 和 1.5M+；Rundown 有 3.5M 和 1.7M），不能拿來橫向比較。
- **平台偏差**：beehiiv 沒有公開排行，Substack 榜又是按付費營收排，兩者都無法代表「免費日報」母群。beehiiv 系電子報大多沒開 RSS，所以「RSS 可用」偏向 Substack 和自架站。
- **時點偏差**：掃描日是週日，又剛過感恩節週。週末不出刊、11-26 到 11-28 的空檔是正常現象，不代表停刊。The AI Report 的 11-19 是在連續出刊之後突然中斷，比較值得追蹤，但也可能只是封存頁還沒更新（推測）。
- **語言與地區**：只看英文，而且幾乎都是美國發行者。英國、印度、澳洲的英文日報沒有特別去找。
- **來源連結只抽一期**：「有來源連結」是看最近一期內文有外部原始連結，沒有逐條核對每一則都附來源。

## toolDegradation

- Groundlane web_search：正常（後端以 tavily 為主；多次回報 exa 或 brave unavailable）。
- Groundlane web_fetch：大多正常。axios.com 在 browser-navigate 階段 DEADLINE_EXCEEDED，**降級到 firecrawl_scrape** 才成功。bee-directory.com 回 Vercel 429，沒有再換工具重試，只用了搜尋摘要。aisecret.us 是站方 Cloudflare 1000 錯誤，換工具也沒用。
- curl：TAAFT（Cloudflare challenge）、beginnersinai.org 的 www 網域（403）、axios.com（challenge）被擋，前兩者改用 Groundlane（瀏覽器模式）或換網域取得。
- 沒有用到 Keenable、You.com 或其他雲端 MCP。
