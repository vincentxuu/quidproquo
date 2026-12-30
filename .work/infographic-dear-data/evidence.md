# evidence：《Dear Data》導讀（order 66，slug infographic-dear-data）

查核日期：2026-12-14。工具鏈：Groundlane web_fetch / web_search / paper_search（ToolSearch 載入）；PRINT 被 Groundlane browser-challenge 擋（兩次：http、render=always 連線中斷）→ 改 Exa web_fetch_exa 取得全文。論文 PDF 用 curl 從 arXiv / HAL 下載，pdftotext 讀全文。明信片影像用 curl 從 squarespace CDN 下載到 scratchpad 後逐張看圖。toolDegradation：PRINT 一頁從 Groundlane 降到 Exa。

## 書的正文（books-public-text.md order 66：官網明信片）
- dear-data.com/all：52 週主題清單全部讀過（Week 1 clocks … Week 52 goodbyes）；頁面列出各週 Giorgia／Stefanie 卡片。
- 逐張看圖（正反面）：Week 1 兩人四張、Week 11 兩人四張（Lupi 11 正面未逐點讀，只讀背面圖例）。
  - Lupi W1 背面："each symbol represents every moment I glanced at the clock, grouped by hours of the day"；x 軸 M T W T F S S、y 軸 1AM–12AM；符號：on purpose / just glanced / because I thought of this project / I thought "don't look!" but I did / bored / hungry / heard somebody saying the time aloud；attributes：f**ck I'm late / oh ok I'm fine / analog support (wrist watch) / alarm clock rang / glanced while texting or emailing with Stefanie。郵戳 07 OCT 2014；另有方框「SECOND ATTEMPT」字樣（性質不明：可能是郵局投遞註記，正文不採用）。
  - Posavec W1 背面：Each line = one hour of the day, moving clockwise；each segment on hour line = one day, week begins in centre + moves outward；phone 151、laptop 84、tablet 10、husband's phone 3、watch 11、car 22、microwave 1、friend's oven 1、church clock 1；"Other insights I've learned: I'm addicted to my phone + I always check the time in bed even before the alarm goes off"；"Lots of the car radio clocks at 4am are because I had to leave too early to fly back from holiday"。郵戳 15-09-2014。
  - Posavec W11 背面："2ND POSTING COS THE 1ST DIDN'T ARRIVE, GRRRR"；gathered hourly；gaps due to sleep/drunkenness/my data-gathering timers in my phone not going off；line length = how I feel 1–10；top 5：tired 19、happy 15、anxious 14、excited 13、efficient 8。
  - Lupi W11 背面：every dash = an emotion/sensation, collected every time I felt a "change" of status；colors = kind of emotion（12 種：unproductive, stressed, anxious, confused, just ok, relaxed, happy, silly, blurry, productive, excited, nostalgic）；groups = activities（work: emails/working/talking/dear data/meetings；other: waiting/walking；life: morning prep/lunch-dinner/shopping/planning/spa/events/couch）。
- dear-data.com/theproject：year-long analog data drawing project；front drawing、back keys；"slow data" transmission；"personal documentary" rather than quantified-self；邀請老師 mailing group、data pen pals。
- giorgialupi.com/dear-data-2：書 300 頁；"The postcards have not been edited: they appear exactly as they did when originally received"；書另含 "the thoughts we had while conceiving and crafting them" 與新繪插圖 → 正文說明官網版≠紙本書。《衛報》書評引文轉載於此頁："The keys to each chart are minute, cypher-like instructions, peppered with anecdotes and asides."
- dear-data.com/news：2016-09-01 US Princeton Architectural Press、UK Penguin Random House UK。
- dear-data.com/press："acquired as part of the permanent collection of the Museum of Modern Art in November 2016"；多家媒體 best books of 2016。
- MoMA 典藏頁：Dear Data, 2015, 8 moleskin sketchbooks, 963.2016.1-8（Groundlane browser 讀到；check:links 403 為擋機器人）。
- 簡中版：豆瓣《亲爱的数据》北京日报出版社 2020-9，304 頁，譯者曾熙（搜尋結果頁面摘要；繁中版未找到，正文只寫簡中版存在，不寫「無繁中」）。

## 作者文字（取代未上網的書中文字）
- Slate 2016-09-06 "Our Data, Ourselves"，"This essay is adapted from Dear Data"：met only two times；"By noticing our behavior, we were influencing our behavior."；"Instead of using data just to become more efficient, we can use it to become more humane and to connect with ourselves and others at a deeper level."（逐字核）
- PRINT 2017-01-30 Lupi〈Data Humanism〉全文（Exa）：subtitle "We've reached peak infographics"；"false claim…" 逐字；first wave 讓讀者熟悉新語言；四節；Dear Data 放在 Sneak Context In 節；"Can you get to know another human being through data only?"；"met only twice in person"；same age, only-children；Posavec "American and lives in London"；"Dense and unconventional data visualizations promote slowness…"（推論，無資料）。原文 "Beginning Sept. 1, 2004" 為誤植，正文用 2014 年秋（Lithub "Starting in the fall of 2014"、Posavec W1 郵戳 2014-09-15）。Lupi bio：Accurat offices in Milan and New York。
- Literary Hub 2016-10-14 Bausells：met at a conference in Minneapolis；tried an app for first two weeks；performative weeks；friends touching / silly noises；Posavec 誠實度那段；郵差折四折、留在雨中；legends take a few minutes。

## 後來研究（全文）
- Al-Hazwani 等 2025（arXiv 2509.00440，IEEE VIS 2025；Zurich、Bergen）：50 works；48% 只在 intro/conclusion；9 interviews（4 email）；13 principles；Lupi email validation；P08 質疑 slowness，多人 context-dependent；Lupi："small data… any data that transcends cold aggregated numbers…"；future：heuristic evaluation metrics beyond efficiency and accuracy。
- Lan, Wu, Cao 2023（arXiv 2308.02831，IEEE TVCG）：109 papers、61 projects；Dear Data 歸 socialize（並列 experiment、provoke）；O1 many techniques lack evaluation；anthropomorphism 有的無效、大樣本小效果；近距離地點一研究顯著、另一研究無效。作者單位未從 PDF 取得，正文不寫學校。
- Blair, Wang, Périn 2024（arXiv 2407.18427，IEEE TVCG）：5 crowdsourced experiments（Prolific）；SAM nine-point arousal/valence；color > trend > chart type；data no semantic meaning 仍影響情緒。
- Peck, Ayuso, El-Etr 2019（arXiv 1901.01920，CHI）：42 interviews rural PA（farmers market 等）；10 graphs on drug use；簡單長條／折線排名高；Graph E 郡別地圖（全體最低）因含自己的郡被排高，P37 引文；Limitations：should be replicated with controlled studies, different populations。
- Thudt 等 2018（HAL hal-02310547，CHI）：9 participants；≥2 weeks at home；kit beads/plasticine/pins/tape/thread；diary＋pre/exit interview；collection-construction-reflection intertwined；cites Dear Data for short-term tracking insights；tracking too many things → time-consuming, difficult to interpret。

## 研究過但沒放進正文
- Bertini, Correll, Franconeri 2020〈Why Shouldn't All Charts Be Scatter Plots?〉：引 Lupi「spend time」作為超越精確度目標之例；與 101 篇重疊，未用。
- Knight 等 2017 Dear learner、Galvão Ferreira & Hsi 2024 Dear Nature、Cumby 2018：只讀摘要，未用。
- Boukhelifa 2012 sketchiness：只讀摘要，與本篇問題偏離，未用。
