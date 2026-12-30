# 繁中／簡中 AI 日報母群掃描

掃描日：2026-12-06（台灣時間上午）。目的：找可定期收集、用來交叉檢核事實與選題多元性的中文 AI 日報。
「最近一期」都是這次實際看到的日期（RSS pubDate、頁面日期或 issue 標題），不是推估。沒查到的寫「未查」。

母群判定欄：
- **核心**：每日或每工作日出刊、以 AI 為主的彙整。
- **邊界**：AI 一手中文媒體（逐篇報導、不是彙整）、綜合科技日報、週報、頻率不穩。這類可以當來源，但不是同類競品。
- **排除**：停刊、非 AI、或是工具／程式而非刊物。

RSS 實測欄：`200/N` 表示 curl 拿到 HTTP 200，feed 裡有 N 個 item。`rsshub.app` 公開實例對 curl 一律回 403（Cloudflare challenge），所以表中 RSSHub 路由都**只確認路由存在於 RSSHub 原始碼**，要用就得自架。

「附原始來源」是看頁面 HTML 或 feed 內文裡，有沒有連到站外一手網域（官方 blog、arXiv、GitHub、媒體原文）。只連站內的記「僅站內」；JS 渲染、抓不到連結的記「HTML 未見（疑 JS 渲染）」。

## 繁體中文

| 名稱 | URL | 頻率 | 最近一期（實見） | 發行者類型 | 取得方式 | RSS 實測 | 附原始來源 | 更正 | 付費牆 | 母群 |
|---|---|---|---|---|---|---|---|---|---|---|
| 5min AI | https://5min-ai.com/daily | 每日（約台灣 06:00 前） | 2026-12-06（feed 標題「2026-12-06 AI 日報 — 9 則新聞」） | 獨立小團隊；AI 撰寫加人工監修（about 頁） | 原生 RSS `/feed.xml`、封存頁 | 200/40 | 頁面有少量外連（arxiv）；feed 僅站內 | 有：about 頁寫「發現錯誤時會更正並留下說明」，另有編輯政策頁（未打開） | 免費電子報 | 核心 |
| Brief AI 電子報 | https://ai.briefnewsletter.com/ | 每日（早上） | 2026-12-04（feed pubDate 12-03 23:47 UTC） | 個人／小團隊電子報（beehiiv） | 原生 RSS `rss.beehiiv.com/feeds/kdQL8Qkqgp.xml` | 200/20 | 有外連，但跟贊助、廣告連結混在一起 | 未查 | 免費，有贊助方案與業配欄位 | 核心 |
| AIDaily（AI 新聞總覽） | https://aidaily.chiba.tw/ | 每日（約 UTC 19:30） | 2026-12-06（35 條） | 未查（個人站，疑自動化） | 原生 RSS `/feed.xml`，另有 `/podcast.xml` | 200/14 | 有（anthropic、ithome.com.tw、arxiv、huggingface，也有 zenn、qiita 等日文來源） | 未查 | 免費 | 核心 |
| IFAI 繁中版 | https://ifai.io/zh-hant/news | 快訊流，每日多則 | 2026-12-06 | 未查（疑簡中內容轉繁，產地未確認） | 原生 RSS `/zh-hant/news/rss.xml` | 200/50 | 內文寫來源名稱，HTML 未見外連 | 未查 | 免費 | 核心（快訊型） |
| 小八的未來投資屋「AI 日報」 | https://hachi.cz/ | 每日 10 輪（標題「#1/10」到「#10/10」） | 2026-12-06（#2/10，10:00） | 個人部落格（投資向） | WordPress RSS `/feed/` | 200/10 | 有（Reuters、CNBC、Anthropic 等，逐條標「🔗 來源」） | 未查 | 免費 | 核心 |
| 每日 AI 電子報（Yu Hsuan） | FB `facebook.com/ozawaeiji`、Threads `@satoshi943764`；訂閱頁在 muse.ai | 每日 | 2026-12-03（Threads）、2026-12-02（FB） | 個人 | 只有社群貼文加電子報；沒找到 RSS 或封存頁 | 無 | 未查（貼文只有標題列） | 未查 | 未查 | 核心（難收集） |
| 巴哈姆特 AI 應用討論板「每日 AI 新知」 | Threads `@junyan.fu`（巴哈板原址未查） | 名為每日，實際第 16 期整理 12/01～12/04 | 2026-12-04 | 個人／論壇版主 | Threads；巴哈板 RSS 未查 | 未查 | 未查 | 未查 | 免費 | 邊界（頻率不穩） |
| Look AI 一分鐘 | https://lukeverstopia.com/news | 原本每日 | 2026-10-30（feed 最新一則） | 個人 | 原生 RSS `/feed.xml` | 200/29 | 有（大量外連） | 未查 | 免費 | 排除（11–12 月未見更新） |
| AI郵報 | https://www.aiposthub.com/ | 網站以教學文為主；IG 每週五出 5 則週報；FB 每日貼文 | 2026-12-06（網站 feed） | 台灣媒體公司（台北） | Ghost RSS `/rss/` | 200/15 | feed 內有外連 | 未查 | 免費，另賣課程 | 邊界（不是日報） |
| InfoAI | https://www.infoai.com.tw/ | 社論加精選；about 頁寫明「不追逐即時快訊」 | 2026-11-30（feed） | 台灣內容公司 | RSS `/blog/feed` | 200/10 | feed 僅站內 | 未查 | 免費電子報 | 邊界 |
| iThome | https://www.ithome.com.tw/ | 新聞站，每日多篇 | 2026-12-05（全站 feed）；AI 線 2026-12-04 | 台灣 IT 媒體 | 原生 RSS `/rss.xml`、`/rss/ai`；RSSHub `/ithome/tw/feeds/ai` | 全站 200/10；`/rss/ai` 200/30 | 有（官方新聞稿、HF、GitHub，也有 twse 公告） | 未查 | 免費 | 邊界（一手台灣在地來源） |
| TechNews 科技新報 | https://technews.tw/ | 新聞站，每日多篇 | 2026-12-06 | 台灣科技媒體 | 原生 RSS `/feed/`（全站；AI 分類 feed 未測） | 200/40 | feed 只有摘要、僅站內 | 未查 | 免費 | 邊界 |
| 數位時代 | https://www.bnext.com.tw/ | 新聞站 | 2026-12-06（首頁） | 台灣商業科技媒體 | `/rss` 回 404；RSSHub `/bnext`（rsshub.app 403） | 原生無 | 未查 | 未查 | 部分文章會員制（未逐篇確認） | 邊界 |
| INSIDE | https://www.inside.com.tw/ | 新聞站 | 2026-12-06（feed） | 台灣科技媒體 | 原生 RSS `/feed/rss`（首頁 curl 回 403，feed 可取） | 200/10 | 部分有（Reuters、SemiAnalysis） | 未查 | 免費 | 邊界 |
| TechOrange 科技報橘 | https://techorange.com/ | 新聞站 | 2026-12-05（feed） | 台灣科技媒體 | 原生 RSS `/feed/`（首頁 403） | 200/20 | 有（Reuters、arXiv、TechCrunch 等） | 未查 | 免費 | 邊界 |
| Meet 創業小聚 | https://meet.bnext.com.tw/ | 創業媒體 | 未查（302 轉址，沒追） | 數位時代旗下 | 未查 | 未查 | 未查 | 未查 | 未查 | 排除（不是 AI 日報） |
| 一天一AI（數位時代） | https://1day1ai.bnextmedia.com.tw/ | 教學文 | 頁面最新日期 2026-10-01 | 數位時代旗下 | 沒找到 RSS | 無 | 未查 | 未查 | 未查 | 排除（教學，不是新聞） |
| AI觀察日記・AI未來週報 | https://futureaitw.substack.com/ | 週報 | 未查 | 個人 Substack | Substack RSS（`/feed`，未實測） | 未查 | 未查 | 未查 | 免費加付費方案 | 邊界（週報） |
| 梅林的 AI 識報 | https://wayneh.tw/daily/about | 未查 | 未查（`/daily` 回 404；站內 `rss.xml` 是哲學新聞） | 個人 | 不明 | 站內 feed 200/389，但內容不是 AI | 未查 | 未查 | 未查 | 狀態不明 |
| 365 AI News | https://365newss.com/ | 搜尋片段顯示為每日 | 未見（首頁 503；搜尋片段只到 08-28） | 未查 | 未查 | 503 | 未查 | 未查 | 未查 | 狀態不明 |
| AI學院 每日AI新聞（香港） | https://www.aiacademy.hk/news/ | 每日 | 未見（2026-04-13 那頁回 404） | 未查 | 未查 | 未查 | 未查 | 未查 | 未查 | 狀態不明 |
| AI 日報（廣東話，YouTube「AI NEWS EVERYDAY」） | YouTube | 每日 | 2026-07-31（搜尋片段） | 個人，香港 | YouTube（channel RSS 未查） | 未查 | 未查 | 未查 | 免費 | 狀態不明 |
| base-camp.ai 電子報 | https://base-camp.ai/newsletter | 搜尋標題寫「每天 5 分鐘」 | 未見（回 HTTP 402） | 未查 | 未查 | 402 | 未查 | 未查 | 未查 | 狀態不明 |

## 簡體中文

| 名稱 | URL | 頻率 | 最近一期（實見） | 發行者類型 | 取得方式 | RSS 實測 | 附原始來源 | 更正 | 付費牆 | 母群 |
|---|---|---|---|---|---|---|---|---|---|---|
| 橘鴉 AI 早報（Juya） | https://daily.juya.uk/ ；鏡像 https://decohack.com/ai-daily | 每日 | 2026-12-06（16 條） | 個人創作者；製作說明稱 AI 加人工核查，只留最官方或最早的信源 | 原生 RSS `daily.juya.uk/rss.xml`。舊的 `imjuya.github.io/.../rss.xml` 和 GitHub repo 都已 404 | 200/10 | 有（anthropic、openai、minimax、x.com、GitHub 等一手來源） | 靠留言區讀者指錯，沒有正式更正機制（未查到） | 免費 | 核心 |
| AI HOT 日報 | https://aihot.news/daily | 每日 | 頁面 2026-12-06；搜尋片段顯示 12-04 那期 | 未查 | 頁面標了 `/feed/daily.xml`，但 curl 回 406（加 Accept 也一樣）；第三方專案說有 JSON API（未實測） | 406 | 有，逐條標「一手」並附原文連結 | 聲明「正式引用請以各條原始來源為準」 | 免費 | 核心 |
| AI 熱點雷達 | https://aihotradar.com/digest | 每日 08:00 | 2026-12-06 | 未查 | 原生 RSS：`/api/agent/rss/digest.xml`、`curated.xml`、`all.xml` | digest 200/7 | 頁面有（ithome、the-decoder、mistral、techcrunch 等）；feed 僅站內 | 未查 | 免費 | 核心 |
| AIbase AI日報 | https://news.aibase.com/daily | 每日 | 2026-12-04（id 32718） | 商業 AI 資訊平台 | 沒有原生 RSS；RSSHub `/aibase/daily` | 原生無；rsshub.app 403 | 僅站內（連到 AIbase 自家新聞頁） | 未查 | 免費 | 核心 |
| AI 工具集「每日AI資訊」 | https://ai-bot.cn/daily-ai-news/ | 每日 | 2026-12-05 | 商業 AI 導航站 | WP feed 已關（回「Feed已经关闭」）；RSSHub `/ai-bot/daily-ai-news` | 原生關閉；rsshub.app 403 | 有，逐條寫「來源：機器之心／財聯社…」，頁面有 21 個外部網域 | 未查 | 免費 | 核心 |
| agents-radar | https://duanyytop.github.io/agents-radar/ | 每日 07:00 CST | 2026-12-06 | 開源專案（GitHub Actions 自動產生，1k+ stars） | RSS `feed.xml`、GitHub Issues、repo markdown、MCP server、Telegram | 200/30 | 有（GitHub、HN、Product Hunt、dev.to） | 不適用（全自動） | 免費 | 核心（偏開發工具與社群） |
| 大黑AI速報 | https://news.daheiai.com/ | 每 4 小時一期 | 2026-12-06（第 2322 期附近） | 未查 | 原生 RSS `rss.php` | 200/20 | 有（ithome、qbitai、the-decoder、techcrunch、公眾號） | 未查 | 免費 | 核心 |
| AI225 AI 日報 | https://daily.ai225.com/ | 每日 | 2026-12-06 | 未查 | 原生 RSS `/rss.xml` | 200/30 | 有（the-decoder、arxiv、zhidx、qbitai、leiphone） | 未查 | 免費 | 核心 |
| 果比AI 日報 | https://www.guobi.ai/daily/ | 每日 | 2026-12-06 | 未查 | 沒找到 RSS | 無 | HTML 未見（疑 JS 渲染）；頁面有「X／rss」來源類型和「N源」標記 | 未查 | 免費 | 核心 |
| 12PB 數字港 AI日報 | https://12pb.com/news/ | 每日 | 2026-12-06 | 轉載站；註明「整理自 AI HOT」 | 沒找到 RSS | 無 | 有 | 未查 | 免費 | 邊界（轉載 AI HOT） |
| AI日報（zhoulingyu） | https://aidaily.zhoulingyu.net/ | 每日 | 2026-12-06 | 個人 | 沒找到 RSS | 無 | HTML 未見（疑 JS 渲染） | 未查 | 免費 | 核心 |
| Kuoo AI 日報 | https://kuoo.uk/zh/blog/ | 名為每日，feed 在 11-24 到 12-05 之間有缺口 | 2026-12-05 | 個人 | 原生 RSS `/zh/daily/rss.xml` | 200/191 | 頁面有（官方模型卡、公告、CNBC、路透） | 內文有「未能充分核實」和「不等於…」這類邊界說明；正式更正未查 | 免費 | 核心 |
| AI 行業簡報（luojinping） | https://luojinping.com/ai-daily/ | 每日 08:30 | 2026-12-05 | 個人 | 原生 RSS `/ai-daily/feed.xml` | 200/30 | 有（theverge、arxiv、mistral、arstechnica），每條有「存疑與邊界」欄 | 有核實機制：「36 條線索待核實，未收錄」 | 免費 | 核心 |
| NightIndex AI 產業動態日報 | https://chase-dream.cn/digests/ | 每日 | 2026-12-06（feed） | 未查 | 原生 RSS `/feed.xml`（混了「隔夜海外動態」等其他日報） | 200/40 | 有（36kr、格隆匯、華爾街見聞、第一財經，偏財經） | 未查 | 免費 | 核心 |
| AI知見 每日早報 | https://aizhijian.com.cn/brief/ | 每日 07:00 | 2026-12-05 | 標示「編輯部人工篩選」 | 沒找到 RSS | 無 | 括號寫來源媒體名，外連很少 | 未查 | 免費 | 核心 |
| AITOP100 每日AI資訊 | https://www.aitop100.cn/ai-daily-YYYY-MM-DD | 每日 | 2026-12-04 | 商業 AI 導航站 | 沒找到 RSS | 無 | 部分（廠商產品頁） | 未查 | 免費 | 核心 |
| AI工具庫 AI日報 | https://www.aitoolku.cn/news/ | 每日 08:00 | 2026-12-06 | 未查 | 頁面寫有 RSS、微信、Email（RSS 網址沒找到，未實測） | 未查 | HTML 外連少 | 未查 | 免費 | 核心 |
| TodayAI AI 日報 | https://todayai.com.cn/ai-daily | 每日 | 2026-12-05 | 未查 | 沒找到 RSS | 無 | 有（x.com、latent.space、HF、wired） | 未查 | 免費 | 核心 |
| ai-daily.cn | https://ai-daily.cn | 每日 | 2026-12-05 | 未查 | 沒找到 RSS | 無 | 有（infoq、the-decoder、thepaper） | 未查 | 免費 | 核心 |
| BALA 扒拉 AI 資訊 | https://balahub.com/news | 即時流加每日 | 2026-12-06 | 未查 | 沒找到 RSS | 無 | 有（逐條「看原文」連到 36kr、虎嗅、qbitai、HF） | 未查 | 免費 | 核心 |
| AI Reading Hub 資訊日報 | https://secreter.github.io/ai-reading-daily/timeline | 每日 | 2026-12-05 | 個人公眾號加 GitHub Pages | 可以 git 抓 repo `secreter/ai-reading-daily`（12-05 有 push）；沒找到 RSS | 無 | 有「阅读原文」 | 未查 | 免費 | 核心 |
| ibywind ai-daily-news | https://ibywind.github.io/ai-daily-news/ | 每日 | 2026-12-05 | 個人 GitHub Pages | 可以 git 抓 repo（12-05 有 push） | 無 | 有（新浪、環球、IT之家、彭博等 21 個網域） | 未查 | 免費 | 核心 |
| kejun/daily-rss | https://github.com/kejun/daily-rss | 每日 06:30 | 2026-12-05（push） | 個人，用 OpenClaw cron 自動產生 | git markdown | 不適用 | README 規定「所有條目必須含原文連結」（未逐條驗） | 不適用 | 免費 | 核心（英文來源翻譯） |
| zhangferry AIDailyNews | https://daily.zhangferry.com/ | 每日 | feed 最新是「Daily News #2026-12-07」（pubDate 比今天晚，疑似預排） | 個人 | 原生 RSS `/rss.xml` | 200/871 | 未查 | 未查 | 免費 | 核心（主題範圍沒逐條核） |
| AI圈兒（播客） | https://aidailynews.com.cn/ ；Apple Podcasts「AI圈儿」 | 每日 | 2026-12-02（Apple Podcasts 單集） | 小團隊 | 播客 RSS（Apple、小宇宙，未實測）；網站沒抓到日期 | 未查 | 文稿在小宇宙（未查） | 未查 | 免費 | 核心（音訊） |
| 每日AI簡報（YouTube） | YouTube「每日AI简报」 | 早晚各一 | 2026-12-05 晚報 | 個人 | YouTube channel RSS（channel id 未查） | 未查 | 只有條目清單，沒連結 | 未查 | 免費 | 核心（影音） |
| 虎嗅「每日早報」（虎嗅嗅，AI 生成） | https://xiuxiu.huxiu.com/hxgpt_agent/morning_daily/YYYY-MM-DD.html | 工作日（12-05 週六頁面寫「今日休刊」） | 2026-12-04 | 媒體（頁面標「本內容由AI生成」） | curl 回 405，Groundlane 抓得到；沒有 RSS | 無 | 未查 | 未查 | 免費 | 邊界（綜合科技財經） |
| Readhub 每日早報 | https://readhub.cn/daily | 每日 | 2026-12-06 | 科技資訊聚合平台 | RSSHub `/readhub/daily` | 原生無；rsshub.app 403 | 僅站內 | 未查 | 免費 | 邊界（綜合科技） |
| 少數派「派早報」 | https://sspai.com/ | 工作日 | 2026-12-05（feed） | 科技媒體 | 原生 RSS `/feed` | 200/10 | 未查 | 未查 | 部分 Plus 付費 | 排除（綜合科技，不是 AI 專門） |
| 量子位 | https://www.qbitai.com/ | 每日多篇（不是彙整） | 2026-12-05 | AI 媒體 | 原生 RSS `/feed`；RSSHub `/qbitai/category/资讯` | 200/10（只有摘要） | 本身是報導；feed 僅站內 | 未查 | 免費 | 邊界（一手中文媒體） |
| 新智元 | https://aiera.com.cn/ | 每日多篇 | 2026-12-06 | AI 媒體 | 原生 RSS `/feed` | 200/15 | feed 僅站內 | 未查 | 免費 | 邊界（一手中文媒體） |
| 機器之心 | https://www.jiqizhixin.com/ | 每日多篇；另有付費 PRO 會員通訊 | 未直接看到（首頁 JS 渲染；第三方彙整引用到 11-28） | AI 媒體 | `/rss` 回 HTML，不是 feed；RSSHub 原始碼目前沒有 jiqizhixin 路由；主要管道是公眾號 | 不可用 | 未查 | 未查 | PRO 付費 | 邊界（只有公眾號或網站） |
| 36氪 | https://36kr.com/ | 沒找到 AI 日報欄目（頁尾有「AI產品日報」字樣，沒追到網址） | 未查 | 商業科技媒體 | RSSHub `/36kr/newsflashes`（快訊，不是 AI 專門） | rsshub.app 403 | 未查 | 未查 | 免費 | 邊界／未查 |
| 即刻 | https://web.okjike.com/ | 沒有日報產品 | 未查 | 社群 | RSSHub `/jike/topic/:id` | 未測 | 未查 | 未查 | 未查 | 排除 |
| 新浪 AI熱點小時報 | https://cj.sina.cn/（新浪財經頻道） | 每小時 | 2026-12-02 01 時（搜尋結果） | 入口媒體，自動彙整 | 沒有 RSS（未查） | 未查 | 寫了來源名稱 | 未查 | 免費 | 邊界（頻率高、偏財經） |
| Telegram「ChatGPT / AI新聞聚合」 | https://t.me/s/ai_news_cn | 每天多則（轉發多個頻道） | 2026-12-06 | 頻道主（24.4K 訂閱） | `t.me/s/` 網頁預覽抓得到；RSSHub `/telegram/channel/ai_news_cn` | t.me/s 200 | 有（x.com、anthropic、cnbeta） | 無 | 免費 | 核心（聚合轉發） |
| Telegram「AI一線 ShareCentre」 | https://t.me/s/sharecentre | 每日 | 2026-12-05 | 頻道主（16K 訂閱） | 同上 | 200 | 有（GitHub、HF、arxiv、AMD IR） | 無 | 免費 | 核心 |
| Telegram「Agents Radar」 | https://t.me/s/agents_radar | 每日 | 2026-12-06 | agents-radar 推播 | 同上 | 200 | 連回報告 | 無 | 免費 | 重複（等同 agents-radar） |
| Telegram「在花 科技圈」 | https://t.me/s/zaihuanews | 每天多則 | 2026-12-06 | 頻道主（293K 訂閱） | 同上 | 200 | 有（AP、新華、彭博） | 無 | 免費 | 排除（綜合科技） |
| Telegram「AI News」 | https://t.me/s/aigcnote | — | 2023-09-24（最後一則） | 頻道主（6.6K） | 同上 | 200 | — | — | — | 排除（已停更） |
| Neodrop「量子位・新智元・機器之心 AI 日報」 | https://neodrop.ai/channel/-00ZokjD7-6 | 原本每日 | 封存只到 2026-07；頻道標「Paused」 | 第三方聚合 | 網頁 | 無 | 未查 | 未查 | 未查 | 排除（暫停） |
| CSDN／知乎個人 AI 日報（u130130、IT_ORACLE、NingboWill、debug_fan、知乎「每日AI行業簡報」） | blog.csdn.net 等 | 每日 | 2026-12-01～12-04（搜尋片段） | 個人 | CSDN 有作者 RSS（未實測） | 未查 | 部分寫來源名稱 | 未查 | 免費 | 邊界（個人，品質沒驗證） |
| AI情報站（zhaoyanblog） | https://zhaoyanblog.com/ai-intel/ | 每日 | 只看到 2026-11-09 那頁，最新期未查 | 個人 | 沒找到 RSS | 無 | 寫了來源媒體名 | 未查 | 免費 | 狀態未查 |
| Coonee AI 日報 | https://www.coonee.com/report/ai/ | 每日 | 只看到 2026-07-06 那頁，最新期未查 | 未查 | 未查 | 未查 | 寫了來源名稱 | 未查 | 未查 | 狀態未查 |
| 前沿科技洞見・日報 | https://fintech-frontier-insights.online/daily/ | 每日 | 只看到 2026-10-28 那頁，最新期未查 | 未查 | 未查 | 未查 | 有 | 未查 | 未查 | 狀態未查 |
| GitHubLizh ai-news-daily | https://githublizh.github.io/ai-news-daily/ | 每日 | 2026-12-06（push） | 個人（0 star） | git | 未查 | 未打開 | 未查 | 免費 | 未打開 |
| YeeKal ai-daily | https://yeekal.com/daily/ | 即時推送加定時彙整 | repo 最後 push 2026-05-27 | 個人 | 未查 | 未查 | 未查 | 未查 | 未查 | 疑停更 |

### RSSHub 中有、但公開實例抓不到的 AI 日報相關路由
看的是 DIYgod/RSSHub 原始碼的 `lib/routes`：
- `/aibase/daily`（AIbase AI日報）
- `/ai-bot/daily-ai-news`（AI 工具集每日AI資訊）
- `/readhub/daily`（Readhub 每日早報）
- `/ithome/tw/feeds/:category`（iThome 台灣，分類有 AI）
- `/bnext`（數位時代）
- `/qbitai/category/:category`（量子位）
- `/36kr/:category`（快訊等）
- `/jike/topic/:id`
- `/telegram/channel/:username`

原始碼裡沒看到 jiqizhixin（機器之心）、technews、inside、aiera（新智元）的 namespace。`rsshub.app` 根路徑對 curl 回 403（Cloudflare），要用這些路由得自架 RSSHub。

## 統計

- 列入表格：繁中 23 家、簡中 46 家（包含邊界、排除和狀態不明）。
- 核心而且 2026-11～12 月實際看到有出刊：
  - 繁中 6 家：5min AI、Brief AI、AIDaily chiba、IFAI 繁中、小八 AI 日報、每日 AI 電子報 Yu Hsuan。巴哈「每日 AI 新知」12-04 也有出，但頻率不穩，算邊界。
  - 簡中 28 家：橘鴉、AI HOT、AI 熱點雷達、AIbase、AI 工具集、agents-radar、大黑、AI225、果比、zhoulingyu、Kuoo、luojinping、NightIndex、AI知見、AITOP100、AI工具庫、TodayAI、ai-daily.cn、BALA、AI Reading Hub、ibywind、kejun、zhangferry、AI圈兒、每日AI簡報 YT、TG ai_news_cn、TG sharecentre、12PB。另有邊界的虎嗅早報、Readhub、新浪小時報、量子位、新智元也還在出。
- 可以直接機器收集（原生 RSS 或 git 實測可用；t.me/s 網頁預覽另算）：
  - 繁中核心 5 家：5min、Brief AI、chiba、IFAI、小八。
  - 簡中核心 14 家：橘鴉、AI 熱點雷達、agents-radar、大黑、AI225、Kuoo、luojinping、NightIndex、zhangferry（RSS）；AI Reading Hub、ibywind、kejun（git）；TG ai_news_cn、sharecentre（t.me/s HTML）。
  - 另有台灣新聞站 RSS 可用：iThome（含 `/rss/ai`）、TechNews、INSIDE、TechOrange、AI郵報、InfoAI。
  - 要額外處理的：AI HOT 的 feed 對 curl 回 406，要試 JSON API 或瀏覽器 header；AIbase、AI 工具集、Readhub 要自架 RSSHub；虎嗅早報對 curl 回 405。

## 掃描方法

1. 搜尋聚合：Groundlane `web_search`（實際用到 tavily 加 brave fusion）查了這些詞：「AI日报 每日AI资讯 2026年12月」「AI 日報 每日 AI 新聞 繁體 2026」「AI早报 RSS github 自动生成 日报」「橘鸦 AI早报 RSS」「AI 電子報 每日 台灣 Substack」「agents-radar」「Telegram 频道 AI 日报」「机器之心/量子位/新智元 日报」「36氪/智东西/虎嗅 AI 每日」「每日 AI 電子報」「InfoAI／AI 郵報」。另外用 Keenable keyless API 補查「繁體中文 AI 日報」「AI 新聞 每日整理 台灣 電子報」「AI早报 每日 RSS」，chiba、luojinping、zhangferry、ai-daily.cn 都是這一輪找到的。
2. RSSHub：用 `gh api` 拉 DIYgod/RSSHub 的 git tree（10,018 個路徑、2,023 個 namespace），grep 中文媒體的 namespace，再讀相關 route 檔的 `path` 和 `example`。
3. 推薦鏈：Ai-luren/Ainews-to-Feishu README（引到橘鴉、AI HOT、follow-builders）、Unite.AI 中文通訊清單、ALPHA Camp 電子報推薦、Q kangber「5 個管道」文、telegram-groups 清單、12PB（引到 AI HOT）、decohack（引到 daily.juya.uk）。
4. 驗證：寫了 `probe.sh` 和 `fprobe.sh`，用 curl 抓首頁、單期頁和 feed，記下 HTTP 狀態、`<link rel=alternate>`、頁內 2026-11～12 的日期、item 數和最新 pubDate。再用 `analyze.py` 統計每頁的站外網域，判斷有沒有附原始來源。Telegram 用 `t.me/s/<name>` 取最後一則 `datetime` 和訂閱數。GitHub 專案用 `gh api repos/...` 看 `pushed_at`。腳本和抓下來的原始檔放在 session scratchpad（臨時目錄，沒進 repo）。
5. toolDegradation：
   - Groundlane 的 `web_search` 和 `web_fetch` 都正常。在 Groundlane 裡指定 `provider: exa` 回 PROVIDER_UNAVAILABLE，改用 auto（tavily 加 brave）。
   - 知乎專欄直連回 403，Groundlane browser engine 抓得到。
   - 虎嗅早報 curl 回 405，Groundlane 抓得到。
   - rsshub.app 對 curl 回 403，沒有其他替代實例可測。
   - 沒用到雲端 MCP fallback 或內建 WebFetch。

## 掃到但未打開

- 知勢電子報（人工智慧科技基金會）、AI新視界電子報、增長黑客AI週報、范凱說AI、一天一AI 電子報：都出自 Unite.AI 清單，多半是週報或不定期，沒打開。
- W-AI 實戰商學院「早安 AI 日報」（skool.com，會員制）、TheAI學院、源智匯、台新社科技新聞、Pinfu Atlas、eunomics.net（首頁不是 AI 日報）。
- 李慕約 AI 電子報（Generative AI 年會付費方案，每週）。
- A i 科技每日報（Spotify 播客）、AI日報頭條（Apple Podcasts，已宣布 6/1 停更並轉公眾號「AI布正經」）。
- 智東西早報（zhidx 首頁有 12-06 日期，但沒確認有日報欄目）、雷鋒網、鈦媒體、InfoQ AI、BestBlogs、寶玉：都在 RSSHub namespace 裡，但不是日報。
- follow-builders（AI 大佬動態 JSON feed）、AI觀潮 AmbroseX/aiguanchao（repo 404）、zenitlab/ai-hot-radar（是程式，不是刊物）、GitHubLizh/ai-news-daily、LeeFeee/ai-daily 和 YeeKal/ai-daily（工具）。
- Telegram：「AI情报局 | 全球 AI 動態簡報」（在 ai_news_cn 的轉發裡看到，handle 未查）、AI Copilot、AI 探索指南 aigc1024、chatGPT 中文社區 LptTech。
- 微信公眾號版本（量子位、新智元、機器之心、AI布正經、Kyro AI Tech）：只有公眾號的都沒有直接打開。

## 偏誤

- **台灣資料少是常態**，不算研究缺口，但要寫出來：繁中核心日報只有 6 家實際在出刊，而且多是個人或小團隊、AI 生成為主（5min、IFAI、chiba、小八）。台灣大型科技媒體（iThome、數位時代、TechNews、INSIDE）都沒有獨立的「AI 日報」產品，只有新聞流。要抓台灣在地動態，比較實際的是收 iThome `/rss/ai` 和其他新聞站 RSS，不是收繁中日報。
- IFAI 繁中版的內容和用語像是簡中轉繁，產地沒確認，不能當成台灣視角。
- 搜尋引擎偏向簡中：tavily 和 brave 的結果裡簡中佔大宗，很多是 CSDN 或個人站的 SEO 頁，所以簡中家數被灌大，其中不少是 AI 自動生成、互相轉述的二手彙整（例如 12PB 轉 AI HOT、多個 GitHub 專案轉橘鴉）。真正獨立選題的大概是橘鴉、AI HOT、AIbase、AI 工具集、agents-radar、luojinping 這幾家，其他多是重新包裝。
- 公眾號和 Telegram 圈內的產品，搜尋引擎看不太到，這次大概低估了。微信公眾號日報沒辦法機器收集，所以只記到「只有公眾號」。
- 「最近一期」是在 2026-12-06（週日）上午看的。週末休刊的（虎嗅、少數派）看起來比較舊，但仍在出。
- 「附原始來源」是用 HTML 站外網域來判斷的。JS 渲染的網站（果比、zhoulingyu、AIbase 列表）可能被低估，要用瀏覽器渲染再核一次。
- 「更正」欄大多是未查：只有 5min AI 明寫了更正政策，Kuoo 和 luojinping 有核實邊界註記，橘鴉靠留言區。其他都沒找到。
