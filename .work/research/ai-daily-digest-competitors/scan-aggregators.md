# 掃描：自動化／聚合型 AI 每日資訊來源（英文為主）

- 掃描日：2026-12-06（測試時間約 03:30–04:00 UTC）
- 用途：交叉檢核自家 AI 日報的事實正確性與選題多元性，所以優先看「能不能機器收集」和「條目是否連回一手來源」。
- 「最近更新」是本次實際抓到的最新日期，不是網站自己宣稱的頻率。所有 HTTP 狀態都用 `curl -sL`（Chrome UA）實測過。
- 「可機器收集」的判準：不用登入、不用付費金鑰，就能拿到 RSS 或 JSON，而且本次測試回 200、內容有日期。

## A. 新聞聚合站、排行、社群

| # | 名稱 | URL | 更新頻率 | 最近更新（實測） | 自動／人工 | 取得方式（實測） | 連回原始來源 | 覆蓋語言／地區 | 授權／條款 |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Techmeme | https://www.techmeme.com/ | 全天持續更新 | 2026-12-05 17:55 -0500 | 演算法加人工編輯（about 頁寫的是「editorial pyramid」） | RSS `https://www.techmeme.com/feed.xml` 回 200，只有最新 15 則，涵蓋整個科技業，**沒有 AI 專屬 feed**，要自己用關鍵字過濾；`/river` 的 HTML 回 200 | 有。`<description>` 裡第一個 `HREF` 就是原文（例：bloomberg.com），`<link>` 是 Techmeme 的 permalink | 英文，以美國為主 | robots.txt 禁止 `/r/`、`/goto/`、`/search/`、`/timeline/` 等路徑；授權條款未查 |
| 2 | Hacker News 前頁（AI 項） | https://news.ycombinator.com/ | 即時 | 2026-12-06 02:30 UTC | 社群投票 | ① hnrss `https://hnrss.org/frontpage?q=AI+OR+LLM+...` 回 200（第三方服務）② Algolia `hn.algolia.com/api/v1/search?tags=front_page&query=AI` 回 200 JSON ③ 官方 Firebase `hacker-news.firebaseio.com/v0/topstories.json` 回 200 | 有（每筆都有 `url`），也附討論串 | 英文，偏北美工程師社群 | 未查 |
| 3 | HN Daily（daemonology） | https://www.daemonology.net/hn-daily/ | 每日 | 2026-12-06 00:03 UTC | 自動（每天取前 10 名） | RSS `/hn-daily/index.rss` 回 200 | 有 | 英文，全科技，沒有 AI 過濾 | 未查 |
| 4 | Google News（AI 主題、搜尋） | https://news.google.com/ | 即時 | 2026-12-05 12:00 GMT | 演算法 | 主題 RSS `news.google.com/rss/topics/CAAqJAgK...?hl=en-US` 和搜尋 RSS `rss/search?q="artificial intelligence"` 都回 200 | 間接。`<link>` 是 `news.google.com/rss/articles/...` 編碼過的轉址，`<source url>` 只給網域，要解碼或跟著轉址才拿得到原文 | 用 `hl`／`gl`／`ceid` 切換語言和地區（**可以拿來補非英美地區**） | 未查 |
| 5 | Lobsters `ai` 標籤 | https://lobste.rs/t/ai | 即時，量少 | 2026-12-03 | 社群 | RSS `https://lobste.rs/t/ai.rss` 回 200 | 有 | 英文 | 未查 |
| 6 | Reddit r/MachineLearning、r/LocalLLaMA | https://www.reddit.com/r/LocalLLaMA/ | 即時 | 未取得 | 社群 | `/top/.rss` 回 404 或 429，`top.json` 回 403，`old.reddit .rss` 回 HTML。**匿名抓取被擋**，要走 OAuth API | 有（貼文連結） | 英文 | 要遵守 Reddit API 條款，細節未查 |
| 7 | Product Hunt AI 類別 | https://www.producthunt.com/ | 每日 | 2026-12-05 17:31 -0800 | 社群投票 | Atom `producthunt.com/feed?category=artificial-intelligence` 回 200 | 連到 PH 產品頁，不是官方網站 | 英文 | 未查 |
| 8 | GitHub Trending RSS（第三方 mshibanami） | https://mshibanami.github.io/GitHubTrendingRSS/ | 每日 | 2026-12-04 | 自動 | 例：`/daily/python.xml` 回 200；**官方 Trending 沒有 RSS** | 有（repo） | 程式語言維度，不分地區 | 未查 |
| 9 | Hugging Face Daily Papers | https://huggingface.co/papers | 每日 | 2026-12-03（論文日期） | 人工投稿加社群投票 | API `https://huggingface.co/api/daily_papers` 回 200 JSON，50 筆 | 有（arXiv id） | 英文論文，作者全球 | 未查 |
| 10 | Kagi News（AI 類別） | https://news.kagi.com/ | 每日一次（文件寫 12:00 UTC） | `ai.json` timestamp 是 2026-12-05 09:25 UTC，`kite.json` 是 2026-12-05 12:01 UTC | **LLM 全自動**：叢集後摘要，官方說法是「nobody picks」 | `https://kite.kagi.com/kite.json`（220 類）回 200；`/ai.json` 回 200，含 12 個 cluster，每個 cluster 有 `articles[]`（`domain`、`date`、`link`） | 有，但 `link` 多半是 Google News 轉址，`domain` 欄位才是原站 | 多語來源自動翻譯；同時有 Taiwan、各國分類，**跨地區很強** | **CC BY-NC 4.0**：要標示來源，只能非商業使用，商用要另外洽談（kite-public README） |
| 11 | OpenTrends | https://opentrends.io/ | 持續更新，另有每日摘要 | 摘要的 citation 日期是 2026-12-05 20:04 UTC；GitHub push 2026-12-06 | **LLM 全自動**：叢集、排序、翻譯、十行摘要 | 公開 JSON API 不用金鑰（`llms.txt` 有寫）：`api.opentrends.io/api/stories/top?topics=ai&window=24h`、`/api/trends/ai/summary?format=json` 回 200；另有 RSS `/api/trends/{topic}/feed.xml`、`summary.xml`，以及 MCP `api.opentrends.io/mcp` | **有，而且標了一手來源**：`primarySource.firstHand`、citation 的 `official:true`（例：openai.com） | 8 種介面語言；topics 含 `cn`（中國科技）。來源有 240+ 個 | 程式碼 MIT（opentrends-io/opentrends）；資料使用條款未查 |
| 12 | Ground News（AI 主題） | https://ground.news/interest/artificial-intelligence | 即時 | 未解析 | 演算法，加上媒體偏向評等 | HTML 回 200（467KB，Next.js），沒找到公開 RSS 或 API | 有（列出各家報導） | 多國媒體，特色是比較各家立場 | terms 頁沒解析出內容，未查 |
| 13 | Particle | https://particle.news/ | 即時 | 未解析 | LLM 摘要加叢集 | 首頁 HTML 回 200；主要是 app，沒找到公開 feed | 有（多來源） | 英文，美國為主 | 未查 |
| 14 | Feedly AI feeds | https://feedly.com/i/top/artificial-intelligence | 即時 | 未解析 | 使用者自選，加上 AI 過濾（Leo） | 頁面回 200，內容由 JS 產生；API 要帳號 | 有 | 看使用者訂了什麼 | 未查 |

## B. LLM 自動生成（或高度自動化）的每日 AI digest

| # | 名稱 | URL | 更新頻率 | 最近更新（實測） | 自動／人工 | 取得方式（實測） | 連回原始來源 | 覆蓋語言／地區 | 授權／條款 |
|---|---|---|---|---|---|---|---|---|---|
| 15 | AINews（原 smol.ai，**已搬到 Latent Space**） | https://latent.space/news/ | 每日（平日） | 2026-12-05 02:53 UTC（標題「[AINews] Anthropic joins OpenAI and MAI…」） | 主體自動整理 Discord、X、Reddit；人工介入多少未查 | `news.smol.ai` 301 轉到 `latent.space/news/`。**舊的 `news.smol.ai/rss.xml` 還會回 200，但停在 2026-09-09，不要用**。新 RSS `https://latent.space/feeds/all.xml`（只有 7 則，混著 podcast）或 `https://www.latent.space/feed`；用標題前綴 `[AINews]` 篩選 | 有（大量連到推文、Discord、原文） | 英文，偏美國的 AI 工程圈 | 未查 |
| 16 | TLDR AI | https://tldr.tech/ai | 平日每日 | 2026-12-04 | **人工編輯的 newsletter**（不是 LLM 生成，列進來是使用者點名） | RSS `https://tldr.tech/api/rss/ai` 回 200（每期一則，連到 `tldr.tech/ai/YYYY-MM-DD`）；當期 HTML 回 200 | 有，但帶 `utm_source=tldrai`，也夾廣告連結（例：aws.amazon.com） | 英文 | 未查 |
| 17 | Emergent Mind | https://www.emergentmind.com/ | 不定期 | 2026-12-03 | LLM 生成的論文主題頁 | RSS `https://www.emergentmind.com/feeds/rss` 回 200 | 有（arXiv） | 英文研究 | 未查 |
| 18 | inbrief.info（frankzch/ai-news-brief） | https://inbrief.info/ | 持續更新 | sitemap 的 lastmod 是 2026-12-06 02:58 UTC | LLM：過濾、摘要、評分、去重 | 沒有 RSS（`/rss.xml`、`/feed` 都 404）；`sitemap.xml` 回 200；robots 允許 `/archives`。要爬 HTML | 有（README 說 370+ 來源） | 中英雙語；來源有 X 上約 310 位 AI builder | repo MIT；網站條款未查 |
| 19 | AATF AI News Daily（flyryan/ai-news-aggregator） | https://news.aatf.ai/ | 每日（美東 3–4 AM） | `data/index.json` 的 latestDate 是 2026-12-05 | 多 agent LLM 管線，自動 | JSON `https://news.aatf.ai/data/index.json` 回 200；各日 `data/YYYY-MM-DD/news.json` 回 200（有 news、research、social、reddit 四類）；沒有 RSS | 有（`url` 指向 the-decoder、theguardian 等原文） | 英文；來源含 RSS、arXiv、X、Reddit、Bluesky、Mastodon | repo Apache-2.0 |
| 20 | agents-radar（duanyytop/agents-radar） | https://duanyytop.github.io/agents-radar/ | 每日 07:00 CST | 2026-12-06（feed 和 commit 都是） | GitHub Actions 加 LLM，全自動 | RSS `https://duanyytop.github.io/agents-radar/feed.xml` 回 200（977KB）；也發 GitHub Issues，並把 Markdown commit 進 repo | 有（第一則就含 191 個 URL）；偏工具 repo、HN、arXiv、HF、PH | 中英雙語 | MIT；1169★ |
| 21 | SuYxh/ai-news-aggregator | https://suyxh.github.io/ai-news-aggregator/ | 每 2 小時 | `generated_at` 是 2026-12-06 01:19 UTC | 自動聚合；標題翻譯是否用 LLM 未查 | JSON `.../data/latest-24h.json` 回 200（470 筆）；頁面是 SPA | 有（`url`） | **中文來源為主**（新智元、52 個公眾號）加 70+ 個英文 RSS | README 寫 MIT 徽章，但 GitHub API 的 license 欄位是 null |
| 22 | AI News Daily（ai-news-daily.github.io） | https://ai-news-daily.github.io/ | 每 4 小時（README） | 2026-12-06 | 本地 LLM 分類 | 網站沒有 RSS（404）；資料在 repo：`raw.githubusercontent.com/ai-news-daily/ai-news-daily.github.io/main/data/latest-processed.json` 回 200 | 有 | 英文，來源 50–70+ | license 欄位 null |
| 23 | Hacker News Summary（hackernews.betacat.io，polyrabbit/hacker-news-digest） | https://hackernews.betacat.io/ | 持續更新 | Atom updated 2026-12-06 03:36 UTC | LLM 摘要 HN 前頁 | Atom `https://hackernews.betacat.io/feed.xml` 回 200 | 有 | 英文（另有中文版），全科技 | LGPL-3.0；754★ |
| 24 | HN-Brief（jnd0/hn-brief） | https://hn-brief.com/ | 每 2 小時（README） | 未確認（首頁是 JS 產生；repo 最後 commit 2026-07-16） | LLM | `/rss.xml` 回 HTML，不是 feed。資料放哪裡未查 | 有 | 英文，全科技 | MIT |
| 25 | TechTally（Mehdiest/tech-news-curator） | https://mehdiest.github.io/techtally/ | 每日 04:30 UTC | 2026-12-04 | LLM，全自動 | RSS `https://mehdiest.github.io/techtally/feed.xml` 回 200 | 未查 | 9 種語言版本（EN/AR/FA/FR/DE/ES/ZH/HI/RU）；只有約 16 個來源 | 0★，個人專案 |
| 26 | notbrighton/ai-daily-digest | https://notbrighton.github.io/ai-daily-digest/ | 每日 | 2026-12-05 | LLM | 頁面回 200；沒在頁面上找到 RSS 連結（README 說有 RSS，路徑未查） | 未查 | 英文 | 6★ |
| 27 | vigorX777/ai-daily-digest（產生器，不是發布站） | https://github.com/vigorX777/ai-daily-digest | 使用者自己跑 | repo push 2026-02-15 | LLM 評分 | 沒有公開輸出，只是工具 | — | 來源是 Karpathy 推薦的 90 個技術部落格 | 1659★，license null |
| 28 | Hacker News Daily（email） | https://www.hackernewsdaily.com/ | 每日 19:00 ET | 未取得 | LLM 摘要 | 第一次 curl 回 000；只有 email，沒找到 feed | 未查 | 英文 | 未查 |
| 29 | AI 资讯日报（justlovemaki/CloudFlare-AI-Insight-Daily） | https://hex2077.dev/ | 每日 | RSS 最新是 2026-11-29 | LLM | RSS `https://hex2077.dev/rss-zh-CN.xml` 回 200 | 未查 | **中文**（其他語言組的範圍，這裡只登錄） | GPL-3.0；1827★ |

## C. 結構化新聞 API（只看可行性）

| # | 名稱 | URL | 實測 | 可行性摘要 |
|---|---|---|---|---|
| 30 | GDELT DOC 2.0 | https://api.gdeltproject.org/api/v2/doc/doc | 連續 3 次回 429 或限流文字：「Please limit requests to one every 5 seconds」，**沒拿到資料** | 不用金鑰、65+ 語言、每 15 分鐘更新，只給 metadata 和 URL（沒有全文）。對多元地區最有價值，但要排程限速；官方建議高流量改用 ngrams 資料集 |
| 31 | NewsAPI.org | https://newsapi.org/ | 沒帶 key 時回 401 | 免費 Developer 方案：24 小時延遲、每日 100 次、只能用於開發測試；正式使用要 Business 方案，每月 $449（pricing 頁實測）。**不適合拿來做免費的每日核對** |
| 32 | NewsAPI.ai（Event Registry） | https://newsapi.ai/ | 未測 | 二手資料（newsoid 比較文）：有全文、事件叢集、跨語言連結；免費 2,000 tokens，付費每月 $90 起 |
| 33 | NewsData.io | https://newsdata.io/ | 未測 | 二手資料：免費每日 200 credits、多語言 |
| 34 | Perigon | https://perigon.io/ | 未測 | 二手資料：專為 AI 管線設計、有叢集；價格未查 |

## 統計

- 登錄 34 家：A 類 14、B 類 15、C 類 5。
- **可機器收集（免登入、免付費金鑰，本次實測回 200 且有日期）：20 家能直接收 RSS 或 JSON，另有 3 家只能爬 HTML（合計 23）**
  - A 類 10 家：Techmeme、HN（hnrss、Algolia、Firebase）、HN Daily、Google News RSS、Lobsters、Product Hunt、GitHubTrendingRSS、HF Daily Papers、Kagi `ai.json`、OpenTrends API
  - B 類 13 家：Latent Space AINews、TLDR AI、Emergent Mind、AATF JSON、agents-radar、SuYxh JSON、ai-news-daily raw JSON、betacat、TechTally、hex2077，以及 inbrief、notbrighton、HN-Brief 三家（後三家只能爬 HTML 或資料位置未確認，屬於半可收）
  - 不算在內：GDELT（理論上可以，本次被限流）、NewsAPI（要金鑰，免費版只限開發）、Reddit（匿名被擋）、Ground News、Particle、Feedly（沒有公開 feed）
- 每筆都附一手來源連結、還標出官方來源的：**OpenTrends**（`firstHand`／`official` 欄位）最好；AATF、agents-radar、Techmeme（description 內）其次。Google News 和 Kagi 是轉址，要另外解析。

## 掃描方法

1. 搜尋：Groundlane `web_search`（tavily 加 brave 融合；有兩次 brave unavailable，只剩 tavily）。查詢字串：「AI news aggregator 2026」「automated AI daily digest github LLM generated news」「AI news API structured data GDELT NewsAPI」「"Techmeme for AI"」「LLM-generated daily AI news summary website RSS」「Kagi News kite AI」「Hacker News AI summary daily digest」。
2. GitHub：`gh search repos`，關鍵字有「ai daily digest」「ai news daily」「agents-radar」「ai news aggregator」「AI日报」「hacker news digest ai」，按星數排序；再用 `gh api repos/...` 讀 pushed_at、license、README 中有關 feed 或 API 的段落。
3. 可取得性：一律用 `curl -sL -A <Chrome UA>` 實測 HTTP code、content-type，用 grep 抓 pubDate、updated、date 欄位；再用 HTML 裡的 `<link rel=alternate>`、`llms.txt`、`sitemap.xml` 推出 feed 或 API 路徑。
4. 推薦鏈：smol.ai → latent.space；Kagi README → kite.json → ai.json；OpenTrends llms.txt → API；AATF index.json → 各日 JSON；Readless、Sentinel、Trace 的比較文 → 消費型 app 名單。
5. toolDegradation：沒有降級。Groundlane MCP 可用（brave 有兩次 provider unavailable，由 tavily 補上）；網頁內容全部改用 curl 直接取，沒有用到 Keenable、Exa 等後備工具。

## 掃到但未打開

- 消費型 AI 新聞 app：Inoreader（首頁 200，沒深入）、Otherweb（首頁 200）、Trace（yourtrace.online，200）、AIOnPulse（200）、Sentinel、Readless、GeoBarta、Syft AI、FeedWave、NewsBreak、SmartNews、Techpresso／Dupple。多半是 app 或要登入，判斷不是機器收集的目標。
- all-ai-news 類站 allainews.com：curl 回 000，沒連上。
- GitHub 小型專案：lanyasheng/ai-news-aggregator、shankarrrrr/ai-news-aggregator、delirehberi/news（news.emre.xyz）、hrnrxb/AI-News-Aggregator-Bot（Telegram）、Jimmuji/ai-daily-digest、freemty/no-more-fomo、Alionkissadeer/ai-daily-news（2★，工具）、chenjianweiwaitt/ai-news-digest、EmbraceAGI/AI-News-Daily（108★，中文）、Horizon（只找到一些 0★ 的 fork，上游 repo 沒確認）、n8n 的「Daily AI News Digest from Hacker News」模板。
- Reddit 上提到的「TechMeme-style AI news site」（r/indiehackers 2025），網址沒開。
- Webz.io、TheNewsAPI、Mediastack、Serpent News API（付費 API，只在比較文看過）。
- Techmeme Ride Home、AI Daily Brief 等 podcast，以及 Last Week in AI、The Rundown、Ben's Bites 等人工 newsletter（不在「自動化／聚合」範圍）。

## 偏誤

- **搜尋偏誤**：主要靠 tavily 加上 GitHub 星數排序。結果偏向英文 SEO 比較文和中文開發者的開源專案（GitHub 上「AI 日报」類 repo 明顯偏中國開發者），英美以外的英文聚合站可能漏掉。
- **時間點偏誤**：只抓了一個時間點（12/6 凌晨 UTC，週末）。TLDR、AINews 週末不出刊，「最近更新」會比實際頻率看起來落後。
- **「自動／人工」的判斷**：大多依官方自述（README、about 頁），沒有逐篇驗證 LLM 參與的程度。
- **連回原始來源**：只抽查第一則或前幾則，沒有統計全部條目。
- **可機器收集**：只代表本次匿名 curl 測得到，不代表授權允許商用轉載。明確有限制的是 Kagi（CC BY-NC）、NewsAPI（免費版只限開發），其他家條款大多未查。
- **地區多元性**：真正能補「非英美視角」的只有 Kagi（各國分類加自動翻譯）、Google News（可切 `gl`/`hl`）、GDELT（65+ 語言，本次沒取到資料），以及 OpenTrends 的 `cn` topic。其餘幾乎都是美國科技圈和 HN、X 生態。
