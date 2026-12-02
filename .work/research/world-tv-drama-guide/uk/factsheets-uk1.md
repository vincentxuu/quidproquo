# 英劇 1 事實表：犯罪、懸疑與驚悚（20 部，order 19）

- 查核日：2026-11-29。順序照 `post-uk1-shows.txt`。這份是資料表，不是文章草稿。
- 讀取狀態：**read** 表示整頁或目標區塊真的讀到了；**partial** 表示只讀到前段或部分欄位；**cache** 表示 Exa 索引內的快取副本（IMDb 標題頁，數字與 `candidates-ratings-viewing-buzz.md` 同日讀到的完全一致）；**snippet** 表示只看到搜尋摘要，不能當成讀過。
- 欄位 6（推薦 tag）直接取自 `candidates-awards-critics.md`（A/B）、`candidates-ratings-viewing-buzz.md`（C/D/E）、`candidates-fans-taiwan.md`（F/G），並對照 `merged-candidates.md` 的類別字串。每類只留 2–4 個，得獎排在提名前面。已刪掉：snippet、該檔標「不計」的項目（例如 Luther 的 Google UK 2023 #9 是電影、PistonHeads 摘要、ELLE TW／beauty321 選單）、反面意見（例如懸案解碼「籠中女人被改編得超爛」）。C/D/E **同一資料家族只列一次**（Barb 家族＝BARB*／Ofcom／Deadline／BBC Media Centre；Netflix 自報＝NFAT／NF*／WON26；Google＝GYIS*；Parrot＝P*／PARUK*；Nielsen 另成一家），照該檔 §1 末段與 §5 的分組。Parrot 的 `(m)`（只被當成類型舉例、不是數據）比照 `merge.py` 的結果不計，因此天堂島疑雲、藍光警報、謎探路德維希、不良姐妹、馴鹿寶貝的 Parrot 提及都沒有列。
- 欄位 8（台灣串流）照抄 `tw-availability-1.md`／`tw-availability-2.md`，不另改判定。這兩份的判準：Netflix `/tw/title/` 頁依請求端 IP 顯示，不能當證據；myVideo 頁面「有片名＋訂閱＋沒有授權到期字樣」才算服務頁確認；CATCHPLAY+ 頁面從境外一律轉址，只算線索；LINE TV 的 BBC FIRST 專區 2025-02-03 整區下架。
- 欄位 4 的 IMDb **Certifications 與 Parents Guide 都是使用者可編輯的資料**，不是官方分級；嚴重度用 IMDb 原文詞（None / Mild / Moderate / Severe），括號內是頁面顯示的「X of Y found this …」票數。

## 這份資料的限制

1. **沒有台灣 IP**：台灣串流欄完全沿用 tw-availability 兩份的判定，本輪沒有重查，也無法確認 CATCHPLAY+ 的 BBC First 片庫。
2. **IMDb 標題頁是 Exa 快取**（cache），分數與票數會漂移；Parents Guide 與 Certifications 是本輪用 jina 讀的線上頁（read），但內容是使用者投稿。
3. **Wikipedia 是 2026-11-29 的 wikitext**，本輪只用 pattern 抽 infobox、導言與含「renewed／series」等關鍵字的句子，沒有逐段讀全文；季數、集數以 infobox 為準。少數 infobox 與內文不一致的地方在各條目標出（外放特務組 `last_aired`、上層男孩 `last_aired`、黑鏡 `last_aired`）。
4. **製作國**：以 Wikipedia infobox 的 `country`、導言的國籍描述與製作公司欄為準。合拍主導方是依製作公司與首播平台判斷（編輯判斷），已在各條註明。
5. **RT 分數**：全部讀第 1 季頁 `/tv/<slug>/s01`（選集劇黑鏡、分秒必爭也用 s01）。台灣只能看後期季的藍光警報、分秒必爭另讀了 S3 頁。天堂島疑雲 S14 頁分數未顯示（評論不足）。
6. **沒有做豆瓣**（評價表另做），也沒有讀 Metacritic。
7. 推薦 tag 只反映三份候選檔「有收到的來源」；candidates-awards-critics 檔的 A 類只涵蓋 2016–2026 年，所以路德探長、上層男孩 C4 時期、天堂島疑雲早期的獎項沒有進來。

## 來源與方法

| 用途 | 來源 | 工具 | 讀取狀態 |
|---|---|---|---|
| 劇情、季數、狀態、S1 集數、首播／完結、頻道、片長、製作國、前置作品、續季 | 英文 Wikipedia wikitext（`index.php?title=…&action=raw`），抽 infobox `num_series`/`num_seasons`、`num_episodes`、`first_aired`/`released`、`last_aired`、`network`、`runtime`、`country`、`company`、`based_on`、`episodes1`，導言兩段與含 renewed／series 的句子；黑鏡、浴血黑幫、天堂島疑雲的 S1 集數改讀 `List of … episodes` 的 Series overview | Groundlane `web_extract`（pattern，render=never） | read（20/20） |
| Wikipedia 條目名與 IMDb ID | Wikipedia API `action=query&redirects=1&prop=pageprops`（找出正確條目與 Wikidata QID）＋ Wikidata SPARQL `wdt:P345` | Groundlane `web_fetch` | read（20/20） |
| IMDb 分數、票數、標題列美國分級、簡介 | IMDb 標題頁 `https://www.imdb.com/title/<id>/` | Exa `web_fetch_exa`（maxCharacters 500–1500） | cache（20/20） |
| 分級細項、Certifications（英國／美國／台灣列） | IMDb Parents Guide `https://www.imdb.com/title/<id>/parentalguide/`（頁面下方含 Certifications 區塊） | jina `read_url`（不帶 key，回傳全頁；一次 4–5 頁） | read（20/20；追密的五類都是「No data」） |
| Tomatometer／Popcornmeter／Critics Consensus | RT 季頁 `/tv/<slug>/s01`（另讀藍光警報 s03、分秒必爭 s03、天堂島疑雲 s14），選取 `[slot="critics-score"]`、`[slot="audience-score"]`、`[slot="critics-reviews"]`、`[slot="audience-reviews"]`、`#critics-consensus p` | Groundlane `web_extract`（render=never） | read（20/20；守夜號 slug 是 `vigil_2021`） |
| 推薦 tag | `uk/candidates-awards-critics.md` §2a、`uk/candidates-ratings-viewing-buzz.md` §3、`uk/candidates-fans-taiwan.md` §2、`uk/merged-candidates.md` | 本機讀檔 | read |
| 台灣串流 | `uk/tw-availability-1.md`、`uk/tw-availability-2.md` | 本機讀檔 | read（照抄） |

---

## 1. Adolescence

1. **片名**：混沌少年時（TW media；Netflix，見 tw-availability-1）／*Adolescence*／IMDb `tt31806037`
2. **劇情**：Jack Thorne 與 Stephen Graham 創作、Philip Barantini 執導的心理犯罪劇。13 歲男孩 Jamie Miller（Owen Cooper）因為同校女孩遇害被捕，全劇每一集都是一鏡到底。Wikipedia：「It centres on a 13-year-old schoolboy, Jamie Miller (Owen Cooper), who is arrested after the murder of a girl in his school. Every episode was shot in one continuous take.」來源：https://en.wikipedia.org/wiki/Adolescence_(TV_series) （read）
3. **季數與狀態**：迷你劇，1 季 4 集，2025-03-13 在 Netflix 一次上架。每集 51–65 分鐘。**製作國：英國主導、英美合製**（infobox `country = United Kingdom / United States`；製作公司 Warp Films、It's All Made Up、Matriarch Productions、One Shoe Films 為英方，Plan B Entertainment 為美方）。續季：Deadline 2025 年 4 月報導 Netflix 與 Plan B 在談第二季；2026 年 1 月 Graham 說「we'll pull it out in three or four years」，**沒有正式續訂**，目前視為已完結的迷你劇。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications（使用者可編輯）：英國 **15**、美國 **TV-MA**、台灣 **15+**。Parents Guide：Sex & Nudity **Mild**（280/572）、Violence & Gore **Mild**（221/313）、Profanity **Severe**（263/378）、Alcohol, Drugs & Smoking **None**（265/314）、Frightening **Moderate**（175/318）。投稿提到：女孩遇刺發生在畫面外，暴力多半在對話中描述；有網路霸凌、女生半裸照片作為證物被討論；大量 f-word；「extremely heavy and depressing」。來源：https://www.imdb.com/title/tt31806037/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **97%**（112 則），Popcornmeter **74%**（2,500+）。Consensus：「Stylistically bold and beautifully acted from top to bottom, Adolescence is a masterclass in televisual storytelling and a searing viewing experience that scars.」來源：https://www.rottentomatoes.com/tv/adolescence/s01 （read）。IMDb **8.1**（323K）（cache）。
6. **推薦 tag**（7 類：ABCDEFG）：
   - A：Emmy Limited 2025（win）；GG Limited 2026（win）；BAFTA Limited Drama 2026（win）；Peabody 2025
   - B：G2025 #1；Ind2025 #1；RT2025 #1；NYT2026 #40
   - C：IMDb 8.1（323K）；RT Popcorn 74%（RT25）
   - D：Ofcom 2025 全年 #2 16.0M（Barb）；Netflix 歷來英語影集 #2 142.6M；Nielsen 美國串流 #1（2025-03-17 週）
   - E：Google UK 2025 #1（全球 2025 #3）；Parrot 26.21× 平均需求
   - F：PTT 心得串 原 PO＋正評 7；PTT 2025 年度最佳 原 PO #3＋推文 2；Dcard 戲劇綜藝板心得 29 愛心；Digital Spy 讀者票選英劇 #1（弱訊號）
   - G：LINE TODAY 2025 十大追劇榜 #2；LINE TODAY 2025 歐美劇年度榜 #1；Netflix 台灣週榜抽樣最高 #2（累計 5 週）
7. **前置作品**：沒有，原創劇本。來源：同欄位 2（read；導言只寫「created by Jack Thorne and Stephen Graham」，沒有原著）。
8. **台灣串流**：Netflix（原創）。tw-availability-1 沒找到 Netflix TW 連結；全球 ID 81756070 取自 Netflix Korea 預告（lead）。證據：ELLE TW 2025-09-15 更新 https://www.elle.com/tw/entertainment/drama/g64238829/netflix-adolescence/ 「Netflix熱門影集迷你英劇《混沌少年時》」；GQ Taiwan 2025-09-15。— **confirmed（Taiwan media, 2025-09）**
- **類型核對**：符合（犯罪、心理劇）。

## 2. Baby Reindeer

1. **片名**：馴鹿寶貝（TW media；Netflix）／*Baby Reindeer*／IMDb `tt13649112`
2. **劇情**：Richard Gadd 自編自演、改編自他自傳式獨角戲的迷你劇。失意的倫敦喜劇演員 Donny 被一名女性跟蹤者 Martha 纏上，最後被迫面對自己深埋的創傷。Wikipedia：「a British black comedy, drama and thriller television miniseries created by and starring Richard Gadd. It is adapted from his autobiographical one-man show.」來源：https://en.wikipedia.org/wiki/Baby_Reindeer （read）；Donny／Martha 的設定取自 IMDb 簡介與 S1E1 簡介（cache）。
3. **季數與狀態**：迷你劇 1 季 7 集，2024-04-11 在 Netflix 上架，每集 27–45 分鐘，**已完結**（抽取的段落沒有續季消息）。**製作國：英國**（infobox `country = United Kingdom`）。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **18**、美國 **TV-MA**、台灣 **18+（self-applied）**。Parents Guide：Sex & Nudity **Severe**（341/530）、Violence & Gore **Moderate**（112/258）、Profanity **Severe**（164/226）、Alcohol, Drugs & Smoking **Severe**（205/243）、Frightening **Severe**（163/240）。投稿提到：暗示在教堂發生的強暴、非自願的性觸碰（男性受害者）、性愛場面與裸露；大麻、古柯鹼、GHB、LSD、冰毒、海洛因都有出現；跟蹤、操控與被誘騙（grooming）的情節「could be upsetting for viewers who have experienced … an unsafe relationship」。來源：https://www.imdb.com/title/tt13649112/parentalguide/ （read）
5. **評分**：RT（Limited Series 頁）Tomatometer **99%**（69 則），Popcornmeter **81%**（1,000+）。Consensus：「A bracing work of autofiction by creator and star Richard Gadd, Baby Reindeer can be a punishing watch but richly rewards viewers with its emotional complexity and excellent performances.」來源：https://www.rottentomatoes.com/tv/baby_reindeer/s01 （read；頁面標題為「Limited Series」）。IMDb **7.7**（199K）（cache）。
6. **推薦 tag**（7 類：ABCDEFG）：
   - A：Emmy Limited 2024（win）；GG Limited 2025（win）；Peabody 2024；BAFTA Limited Drama 2025（nom）
   - B：Ind2024 #1；RT2024 #1；G2024 #2；NYT2026 #89
   - C：IMDb 7.7（199K）
   - D：Ofcom 2024 全年 #8 11.6M（Barb）；Netflix H1 2024 #3 87.6M
   - E：Google UK 2024 #1（全球 2024 #1）
   - F：PTT 新聞串〈英劇馴鹿真實改編串流霸榜〉25 推（列表）
   - G：LINE TODAY 2024 十大追劇榜 #8（唯一歐美劇）；LINE TODAY 2024 年度兩大話題新劇；Netflix 台灣週榜抽樣最高 #3（累計 5 週）
7. **前置作品**：改編自 Gadd 的獨角戲 *Baby Reindeer*（`based_on` 欄），不必先看。來源：同欄位 2（read）。
8. **台灣串流**：Netflix（原創）。證據：GQ Taiwan 2024-05-07 https://www.gq.com.tw/article/netflix-%E9%A6%B4%E9%B9%BF%E5%AF%B6%E8%B2%9D-richard-gadd-%E5%B0%88%E8%A8%AA 「他的全新 Netflix 影集《馴鹿寶貝》」。— **confirmed（Taiwan media, 2024-05）**，Netflix 原創，下架風險低。
- **類型核對**：**真人經驗改編的跟蹤題材**，Wikipedia 定位是「black comedy, drama and thriller」，IMDb Parents Guide 摘要把它歸在「biography」。放在驚悚篇可以，但要寫清楚它是自傳式黑色喜劇／心理劇，不是破案劇；性暴力與藥物內容很重（見欄位 4）。

## 3. Black Mirror

1. **片名**：黑鏡（Netflix Taiwan YouTube）／*Black Mirror*／IMDb `tt2085059`
2. **劇情**：Charlie Brooker 創作的英國選集劇，多數集是設在近未來反烏托邦的推想小說，以科技與媒體評論當代社會，靈感來自《陰陽魔界》。Wikipedia：「Most episodes are speculative fiction, set in near-future dystopias containing sci-fi technology … uses the themes of technology and media to comment on contemporary social issues.」來源：https://en.wikipedia.org/wiki/Black_Mirror （read）
3. **季數與狀態**：7 季（series）、33 集＋1 集特別篇，另有互動電影 *Bandersnatch*（2018）。前兩季與 2014 特別篇〈White Christmas〉在 Channel 4 播出（2011-12-04 起），之後移到 Netflix，2016、2017、2019、2023、2025 各一季。**2026 年 1 月續訂第 8 季**，Wikipedia 寫「An eighth series is in development」。第 1 季 3 集（`List of Black Mirror episodes` 的 `episodes1 = 3`）。每集 40–90 分鐘。infobox `last_aired` 寫 2014-12-16，是 Channel 4 時期的欄位，不代表完結。**製作國：英國**（infobox；Netflix 從 S3 起出資）。來源：同上、https://en.wikipedia.org/wiki/List_of_Black_Mirror_episodes （read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **18**（另列 DVD：S1–3、S5 多數集 15，S4 一集 18）、美國 **TV-MA**、台灣 **16+**。Parents Guide：Sex & Nudity **Severe**（510/1008，但第一則投稿說「This should say moderate at most」）、Violence & Gore **Severe**（219/373）、Profanity **Severe**（268/382）、Alcohol, Drugs & Smoking **Mild**（187/360）、Frightening **Severe**（306/374）。投稿提到：各集差異很大；S1E2 有色情廣告與性愛場面；〈Metalhead〉的頭部槍傷、自殺現場、嬰兒遇害；〈Playtest〉偏恐怖；「The first two seasons are the most bleak」。來源：https://www.imdb.com/title/tt2085059/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **98%**（69 則），Popcornmeter **92%**（2,500+）。Consensus：「Black Mirror begins with a disquieting shudder in a canny first season that will instantly hook viewers into a brave new world of alienation.」來源：https://www.rottentomatoes.com/tv/black_mirror/s01 （read）。IMDb **8.7**（756K）（cache）。
6. **推薦 tag**（7 類：ABCDEFG）：
   - A：BPG Innovation 2019（win，〈Bandersnatch〉）；BAFTA Limited Drama 2024（nom，〈Demon 79〉）；Emmy Limited 2025（nom）；GG Limited 2026（nom）
   - B：BBC2021 #22；G100 #23；NYT2026 #26；G2016 #6
   - C：IMDb 8.7（756K）；RT Popcorn S7 75%（RT25）
   - D：Netflix H1 2025 S7 31M
   - E：Parrot 全球需求大獎 2023、2025「Most In-Demand European Original」；Google UK 2023 #10
   - F：PTT 2026 推薦串 推文 1；PTT 列表〈關鍵報告根本是英劇黑鏡電影版〉
   - G：LINE TODAY 2025 歐美劇年度榜 前十（S7）
   - 註：candidates 檔說明 Emmy TV Movie 類（〈San Junipero〉等）沒有讀，所以沒有 Emmy 得獎 tag。
7. **前置作品／從哪裡開始**：沒有前置作品。選集劇，每集獨立故事（Wikipedia「anthology」、IMDb 簡介「stand-alone dramas」，cache），可以從任何一季、任何一集開始。Parents Guide 投稿提醒 S1–S2 調性最陰暗（read）。「從哪集開始都可以」是依選集形式的編輯判斷，來源沒有給推薦起點。
8. **台灣串流**：Netflix，全部季數（S1–2 原為 Channel 4，S3 起 Netflix 委製）。預告連結 https://www.netflix.com/title/81651202 。證據：https://www.youtube.com/watch?v=1XO2VcoNIrk 「《黑鏡》第 7 季 | 正式預告 | Netflix」，Netflix Taiwan，2025-03-13（per Exa）。— **confirmed（official channel）**
- **類型核對**：**科幻選集劇**，不是犯罪劇。部分集數有犯罪、驚悚元素，但寫作時要明說它是「科技反烏托邦選集」，收進驚悚篇是調性上的歸類。

## 4. Dept. Q

1. **片名**：懸案解碼（TW media；Netflix Macau 頁同名）／*Dept. Q*／IMDb `tt27995114`
2. **劇情**：Scott Frank 與 Chandni Lakhani 改編丹麥作家 Jussi Adler-Olsen 的《懸案密碼》（*Department Q*）系列，背景移到愛丁堡。前頂尖警探 Carl Mørck 在一次襲擊中讓搭檔癱瘓、另一名警員喪命，回到工作崗位後被派去主持懸案部門，接手一樁吞噬他生活的舊案。來源：導言 https://en.wikipedia.org/wiki/Dept._Q （read）；劇情取自 IMDb 簡介（cache）。愛丁堡背景取自 fans 檔與 Wikipedia「Parts of the second series were shot in Aberdeen, as well as Edinburgh」（read）。
3. **季數與狀態**：已播 1 季 9 集（infobox），2025-05-29 在 Netflix 上架，每集 42–71 分鐘。**2025 年 8 月續訂第 2 季**，2026 年 7–12 月拍攝，預計 2027 年上線（Wikipedia；IMDb 頁也寫「Season 2 premiere 2027」，cache）。IMDb 標題頁寫「Episodes 10」，與 Wikipedia 的 9 集不一致，以 Wikipedia 為準。**製作國：英國**（導言「a British crime thriller」；country 欄是 Plainlist，未抽到內容）。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **15**、美國 **TV-MA**、台灣 **15+**。Parents Guide：Sex & Nudity **Mild**（119/287）、Violence & Gore **Severe**（81/122）、Profanity **Severe**（88/113）、Alcohol, Drugs & Smoking **Mild**（60/85）、Frightening **Moderate**（41/84）。投稿提到：槍擊流血、頭插刀的屍體反覆出現；有角色長期被囚禁且狀況越來越糟；兒童受虐與童年創傷的討論；大量 f-word 與 c-word。來源：https://www.imdb.com/title/tt27995114/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **88%**（60 則），Popcornmeter **90%**（1,000+）。Consensus：「In a sea of generic crime dramas, Dept. Q stakes it's claim amongst the thrilling, enthralling, and sublime thanks to a winning cast and veteran creative Scott Frank.」來源：https://www.rottentomatoes.com/tv/dept_q/s01 （read）。IMDb **8.1**（122K）（cache）。
6. **推薦 tag**（6 類：BCDEFG）：
   - B：RT2025 #7；G2025 #38；CT10-2025（彙整 #17）
   - C：IMDb 8.1（122K）；RT Popcorn 90%（RT25）
   - D：Barb 28 天 2025 串流 #7 5.8M（Deadline）；Netflix H1 2025 S1 25M
   - E：Google UK 2025 #10；Parrot 2025 強勢英國新劇
   - F：PTT 心得串 原 PO＋正評約 20；PTT 2026 推薦串 推文 1
   - G：LINE TODAY 2025 歐美劇年度榜 前十（名次不明）
7. **前置作品**：原著是 Jussi Adler-Olsen 的 *Department Q* 小說系列（`based_on` 欄），不必先讀。來源：同欄位 2（read）。原著的丹麥電影版本輪沒有查。
8. **台灣串流**：Netflix（原創）。全球 ID 81487661 取自 Netflix 巴西與日本預告（lead）。證據：電影神搜 2025-06-10 https://news.agentm.tw/358635/ 「Netflix《懸案解碼》劇情與結局解析」；udn 女子漾 2025-06-15 https://woman.udn.com/woman/story/123164/8798201 。— **confirmed（Taiwan media, 2025-06）**
- **類型核對**：符合（犯罪驚悚、懸案）。

## 5. Unforgotten

1. **片名**：遺骨懸案（myVideo）／*Unforgotten*／IMDb `tt4192812`
2. **劇情**：Chris Lang 創作的 ITV 犯罪劇，倫敦警探小組偵辦失蹤與謀殺的懸案（cold cases），S1–4 由 DCI Cassie Stuart（Nicola Walker）帶隊，S5–6 換成 DCI Jessie James（Sinéad Keenan），DI Sunny Khan（Sanjeev Bhaskar）貫穿全劇。來源：https://en.wikipedia.org/wiki/Unforgotten （read）
3. **季數與狀態**：已播 6 季（series）、36 集，2015-10-08 起在 ITV 播出，**仍在播**。每季 6 集（「Each series consists of six episodes」），第 1 季 6 集，每集約 45 分鐘。S6 於 2025-02-09 開播；**2025 年 2 月 ITV 續訂第 7 季**（IMDb 頁寫「Season 7 premiere 2027」，cache）。**製作國：英國**（infobox）。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **15（DVD rating）**、美國 **TV-MA**、台灣：**IMDb 沒有列**。Parents Guide：Sex & Nudity **Mild**（16/51）、Violence & Gore **Moderate**（8/17）、Profanity **Moderate**（11/34）、Alcohol, Drugs & Smoking **Mild**（12/14）、Frightening **Moderate**（7/16）。投稿提到：對強暴與性的詳細口述（含一名嫌犯對未成年少女的迷戀）；屍體在不尋常處被發現，謀殺以閃回呈現；每集約 10 次 f-word。**票數很少（最多 51 票）**。來源：https://www.imdb.com/title/tt4192812/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **73%**（11 則），Popcornmeter **89%**（100+）。Consensus：「Though at times heavy-handed in its observations, Unforgotten's procedural premise is elevated by its humane approach.」來源：https://www.rottentomatoes.com/tv/unforgotten/s01 （read）。IMDb **8.4**（39K）（cache）。
6. **推薦 tag**（5 類：ABCDF）：
   - A：BAFTA Drama Series 2022（nom）；RTS Drama Series 2022（nom）
   - B：G2017 #38；G2021 #31
   - C：IMDb 8.4（39K）
   - D：Barb 28 天 2025 全年 #10 8.1M（S6E1，Deadline）
   - F：PTT BBC 推薦串 原 PO＋推文 4；PTT BBC First 串 推文 2
7. **前置作品／從哪裡開始**：沒有前置作品。每季偵辦一樁新懸案（Wikipedia：「as they solve cold cases」），但主角群的私人線會延續，S5 起換女主角。來源沒有建議起點；「建議從 S1 看，S5 是換角後的第二個起點」是編輯判斷。
8. **台灣串流**：myVideo（BBC 專區，訂閱）https://www.myvideo.net.tw/details/4/17292 （系列頁顯示「共6季」，開在第六季 2025）。LINE TV 的 S1–4 已於 2025-02-03 下架。證據：頁面 2026-11-29 載入，有片名、「訂閱」，沒有授權到期字樣。— **confirmed（service page），S1–S6**
- **類型核對**：符合（警察程序、懸案）。

## 6. Blue Lights

1. **片名**：藍光警報（myVideo；LINE TV）／*Blue Lights*／IMDb `tt14466018`
2. **劇情**：北愛爾蘭貝爾法斯特的警察程序劇，以虛構的 Blackthorn 警局為舞台。第 1 季跟著三名北愛警察局（PSNI）的見習警員和帶他們的資深警官；第 2 季是一年後同一批人面對保皇派幫派內鬥。來源：https://en.wikipedia.org/wiki/Blue_Lights_(2023_TV_series) （read；英文條目名是「(2023 TV series)」）
3. **季數與狀態**：已播 4 季（series）、24 集，2023-03-27 起在 BBC One 播出，每集約 60 分鐘，第 1 季 6 集。S3 於 2025-09-29 開播，S4 於 2026-09-29 開播（S4 設在 S3 結束六個月後）。創作者 Declan Lawn 與 Adam Patterson 宣布在 S4 結局（11 月 3 日）後離開，「**but there has been no announcement of cancellation**」——目前沒有續訂也沒有停播消息。**製作國：英國（北愛爾蘭）**，導言用「Northern Irish」，在貝爾法斯特拍攝。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **15**、美國 **TV-MA**、台灣：**IMDb 沒有列**。Parents Guide：Sex & Nudity **Mild**（23/55）、Violence & Gore **Moderate**（14/25）、Profanity **Severe**（24/41）、Alcohol, Drugs & Smoking **Mild**（11/22）、Frightening **Moderate**（16/24）。投稿提到：一場性愛但沒有露點；部分集數有大量血；「Lots of swearing」。票數很少。來源：https://www.imdb.com/title/tt14466018/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **91%**（11 則），Popcornmeter **90%**（100+）。Consensus：「Intelligently plotted and well-acted, this gruff low-budget procedural gets the green light for an addictive binge watch.」來源：https://www.rottentomatoes.com/tv/blue_lights/s01 （read）。**台灣唯一能看的 S3**：Tomatometer **100%**（13 則），Popcornmeter **92%**（100+），沒有 Consensus。來源：https://www.rottentomatoes.com/tv/blue_lights/s03 （read）。IMDb **8.2**（26K）（cache）。
6. **推薦 tag**（4 類：ABCF）：
   - A：BAFTA Drama Series 2025（win）；RTS Drama Series 2026（win）；BPG Drama Series 2026（win）；BAFTA Drama Series 2026（nom）
   - B：G2025 #5；G2023 #7；RT2025 #3；Tel2025 #4
   - C：IMDb 8.2（26K）
   - F：PTT BBC 推薦串 推文 2；PTT 類 Slow Horses 串 推文 1
7. **前置作品／從哪裡開始**：沒有原著。**連續劇，同一批角色跨季發展**（Wikipedia：第 2 季「followed the same characters a year later」）。台灣只能看 S3，等於從中段切入；來源沒有說 S3 可以單獨看，寫作時要提醒讀者會漏掉前兩季的人物關係（編輯判斷）。
8. **台灣串流**：myVideo，**只有 S3**：https://www.myvideo.net.tw/details/3/33526 。S1 原在 LINE TV 的 BBC FIRST 清單，2025-02-03 下架；myVideo 搜尋沒有 S1／S2 頁。證據：頁面 2026-11-29 載入為「藍光警報 第三季 線上看-BBC-戲劇-MyVideo」，沒有授權到期字樣。— **confirmed（service page；S3 only）**；S1 lapsed。
- **類型核對**：符合（警察程序）。

## 7. Slow Horses

1. **片名**：外放特務組（Apple TV TW 頁）／*Slow Horses*／IMDb `tt5875444`
2. **劇情**：改編自 Mick Herron 的《斯勞馬屋》（*Slough House*）小說系列，由英國喜劇演員 Will Smith 改編。Slough House 是 MI5 收容出包或失格特工的冷宮部門，由 Jackson Lamb（Gary Oldman）掌管。來源：https://en.wikipedia.org/wiki/Slow_Horses （read）
3. **季數與狀態**：已播 6 季、36 集，2022-04-01 在 Apple TV+ 首播，每集 39–62 分鐘，第 1 季 6 集。S6 於 2026-09-16 開播、2026-10-21 播完（內文）；infobox 的 `last_aired` 還停在 2025-10-08，與內文不一致，以內文為準。**已續訂 S7（原著 *Bad Actors*）、S8（*Clown Town*），2026 年 11 月再續訂 S9、S10**。**製作國：英國製作、美國平台**（infobox `country = United Kingdom`；製作公司 See-Saw Films、Flying Studio Pictures，S1 另有 Sony Pictures Television Studios；Apple TV+ 原創）。tw 清單寫「英美合拍（Apple TV+）」，主導方是英國製作公司。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **15**、美國 **TV-MA**、台灣 **15+**。Parents Guide：Sex & Nudity **Mild**（93/225）、Violence & Gore **Moderate**（55/136）、Profanity **Severe**（101/148）、Alcohol, Drugs & Smoking **Moderate**（67/106）、Frightening **Moderate**（57/97）。投稿提到：暴力不是每集都有但一出現就很血腥（近距離槍擊、斷頭）；S2 起幾乎每集都有；「Season 6 is arguably the bloodiest and goriest season」；S1 有人質被虐待。來源：https://www.imdb.com/title/tt5875444/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **95%**（60 則），Popcornmeter **88%**（1,000+）。Consensus：「Slow Horses refreshes the espionage genre by letting its band of snoops be bumbling, with Gary Oldman giving a masterclass in frumpy authority.」來源：https://www.rottentomatoes.com/tv/slow_horses/s01 （read）。IMDb **8.4**（173K）（cache）。
6. **推薦 tag**（6 類：ABCEFG）：
   - A：Emmy Drama 2024／2025／2026（nom×3）；GG Drama 2025／2026（nom×2）；BAFTA Drama Series 2024（nom）；RTS Drama Series 2026（nom）
   - B：G2024 #4；RT2025 #4；Tel2025 #6；NYT2026 #62
   - C：IMDb 8.4（173K）；RT Popcorn S5 82%（RT25）
   - E：Parrot 全球需求大獎 2024「Most In-Demand European Original」
   - F：PTT 2022–2026 心得串 20 篇（S6 心得 28 推）；PTT〈還有像 Slow Horses 的劇嗎〉原 PO＋附和 6；Digital Spy 讀者票選英劇 #3（弱訊號）
   - G：FlixPatrol Apple TV 台灣 #1（2026-10-09，在榜 926 天）
   - **待核對**：awards 檔把 Emmy 2026 記為提名，但 Wikipedia 引用的 Deadline 文章標題是「'Slow Horses' Season 8 Coming To Apple TV After Emmy Win」（2026-09-15，只看到引用標題，等同 snippet）。是否在 2026 年得獎要另查，寫作前不要寫成得獎。
7. **前置作品／從哪裡開始**：原著是 Mick Herron 的 *Slough House* 系列，S1–S6 依序改編 *Slow Horses*、*Dead Lions*、*Real Tigers*、*Spook Street*、*London Rules*、*Joe Country* 與 *Slough House*（Wikipedia，read）。不必先讀原著。連續劇，建議從 S1 開始（編輯判斷；每季對應一本書，主線案件各季獨立，但角色關係延續）。
8. **台灣串流**：Apple TV（原創）https://tv.apple.com/tw/show/%E5%A4%96%E6%94%BE%E7%89%B9%E5%8B%99%E7%B5%84/umc.cmc.2szz3fdt71tl1ulnbp8utgq5o 。證據：頁面 2026-11-29 載入為「觀看《外放特務組》- Apple TV」，季數選單第 1–6 季。— **confirmed（service page），S1–S6**
- **類型核對**：符合（間諜驚悚，帶黑色幽默）。

## 8. The Day of the Jackal

1. **片名**：豺狼之日（HBO Max TW／Apple TV TW 頁）／*The Day of the Jackal*／IMDb `tt24053860`
2. **劇情**：改編自 Frederick Forsyth 小說與 1973 年同名電影的間諜驚悚劇，Ronan Bennett 編劇。Eddie Redmayne 飾演只認高價的神祕殺手「豺狼」，Lashana Lynch 飾演緊追不捨的英國情報官。來源：https://en.wikipedia.org/wiki/The_Day_of_the_Jackal_(TV_series) （read）；角色關係取自 IMDb 簡介（cache）。
3. **季數與狀態**：已播 1 季 10 集，2024-11-07 在 Sky Atlantic 首播（英國同步在 Now，美國在 Peacock），每集 46–61 分鐘。**2024-11-22 續訂第 2 季**，2026 年 2 月開拍，預計 2027 年播出。**製作國：英國主導的英美合製**（infobox `country = United Kingdom`；製作公司 Sky Studios、Carnival Films 為英方，Universal International Studios 為 NBCUniversal 旗下；Wikipedia：「The project for Carnival Films with Sky and Peacock was announced in November 2022」）。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **15**、美國 **TV-MA**、台灣 **12+**。Parents Guide：Sex & Nudity **Mild**（120/259）、Violence & Gore **Severe**（58/93）、Profanity **Severe**（49/88）、Alcohol, Drugs & Smoking **Mild**（51/78）、Frightening **Moderate**（36/71）。投稿提到：槍殺、刺殺、爆炸，有一場屠殺；一名男子毆打妻子並拖行；有隱含的同性與異性性愛但沒有裸露。來源：https://www.imdb.com/title/tt24053860/parentalguide/ （read）。IMDb 台灣列 12+ 與暴力 Severe 落差大，使用者資料，僅供參考。
5. **評分**：RT S1 Tomatometer **85%**（53 則），Popcornmeter **77%**（1,000+）。Consensus：「A globetrotting thriller made eerily plausible by Eddie Redmayne's reptilian performance, The Day of the Jackal turns dark deeds into good fun.」來源：https://www.rottentomatoes.com/tv/the_day_of_the_jackal/s01 （read）。IMDb **8.1**（141K）（cache）。
6. **推薦 tag**（4 類：ABCF）：
   - A：GG Drama 2025（nom）
   - B：Ind2024 #10；Variety2024（Tinubu #4）；G2024 #44
   - C：IMDb 8.1（141K）
   - F：PTT 2025 年度最佳 推文 2（1 人「我的第一」）；PTT 心得〈The Day of the Jackal 諜報動作英劇 S1E01〉（列表）
7. **前置作品**：改編自 Forsyth 1971 年小說與 1973 年電影（Wikipedia 導言：「based on the Frederick Forsyth novel and 1973 film of the same name」），不必先看。小說年份未在本次抽取段落出現，寫作時只寫「Forsyth 小說」即可。
8. **台灣串流**：HBO Max https://www.hbomax.com/tw/zh/show/27af8114-4826-4922-9031-298f79417542 （1 季 10 集）。Apple TV TW 也有中文頁 https://tv.apple.com/tw/show/%E8%B1%BA%E7%8B%BC%E4%B9%8B%E6%97%A5/umc.cmc.6k0l6zysdbsodiha3m8u8mvel ，但沒有寫提供方式，不計。證據：HBO Max TW 頁 2026-11-29 載入為「觀看 豺狼之日 | HBO Max」，NT$183 方案；Yahoo TW 2025-02-03 也提到 HBO Max。— **confirmed（service page）**
- **類型核對**：符合（間諜驚悚）。

## 9. Fool Me Once

1. **片名**：逝者不安息（DramaQueen；udn）／*Fool Me Once*（又名 *Harlan Coben's Fool Me Once*）／IMDb `tt5611024`
2. **劇情**：Danny Brocklehurst 改編 Harlan Coben 2016 年同名小說。喪夫的母親 Maya（Michelle Keegan）在幼女的保母攝影機畫面裡看到已故丈夫的身影。來源：https://en.wikipedia.org/wiki/Fool_Me_Once_(TV_series) （read）；劇情取自 IMDb 簡介「Widowed mum Maya is disturbed by an image of her late husband captured on her toddler's nanny cam」（cache）。
3. **季數與狀態**：迷你劇 8 集，2024-01-01 在 Netflix 上架，每集 35–55 分鐘，**已完結**（IMDb 標為 TV Mini Series，cache；Wikipedia 沒有續季句子）。**製作國：英國**（infobox；Quay Street Productions 為 Netflix 製作）。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **15**、美國 **TV-MA**、台灣 **16+**。Parents Guide：Sex & Nudity **Mild**（76/211）、Violence & Gore **Moderate**（28/57）、Profanity **Moderate**（22/68）、Alcohol, Drugs & Smoking **Mild**（27/52）、Frightening **Moderate**（22/45）。投稿提到：沒有性愛場面，只有男性臀部；多次槍擊，一段女子頭部中槍的閃回反覆出現「Very graphic」；每集都有 f-word。來源：https://www.imdb.com/title/tt5611024/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **72%**（18 則），Popcornmeter **45%**（500+）。Consensus：「Fool Me Once's reliance on twists might be too much a turnoff for some to check it out twice, but game performances by Michelle Keegan and Joanna Lumley ensure that there'll be no shame for those who stick around.」來源：https://www.rottentomatoes.com/tv/fool_me_once/s01 （read）。IMDb **6.8**（72K）（cache）。**評分是本篇 20 部最低**，觀眾分數 45%，熱度主要來自收視（見欄位 6）。
6. **推薦 tag**（3 類：DEF）：
   - D：Netflix H1 2024 #1 107.5M；Ofcom 2024 全年 #5 12.9M（Barb）；Nielsen 美國串流 #1（2024-01-08 週）
   - E：Google UK 2024 #2
   - F：PTT petestar 心得三篇（列表，最高 25 推）
   - 沒有 A、B；IMDb 6.8 低於 ratings 檔的 C 門檻（候選檔沒有 C tag）。
7. **前置作品**：改編自 Harlan Coben 2016 年小說 *Fool Me Once*，不必先讀。來源：同欄位 2（read）
8. **台灣串流**：Netflix（原創）。沒有在 Netflix 來源找到 ID，不附連結。證據：噓！星聞（udn）2024-01-20 https://stars.udn.com/star/story/10093/7720508 Netflix 劇評，附「截自 Netflix」劇照；DramaQueen 2023-12-08「2024 年 1 月 1 日在 Netflix 上線」；Harper's Bazaar TW 2024-01「Netflix1月片單」。— **confirmed（Taiwan media, 2024-01）**，Netflix 原創。
- **類型核對**：符合（懸疑驚悚）。

## 10. Death in Paradise

1. **片名**：天堂島疑雲（myVideo／CATCHPLAY／LINE TV）／*Death in Paradise*／IMDb `tt1888075`
2. **劇情**：Robert Thorogood 創作的喜劇犯罪劇，背景是虛構的加勒比海小島 Saint Marie。英國探長被不情願地派到島上辦案，之後一任換一任；Wikipedia：「The plots combine gentle murder mystery with primarily culture clash comedy.」來源：https://en.wikipedia.org/wiki/Death_in_Paradise （read）
3. **季數與狀態**：已播 15 季（series）、125 集，2011-10-25 起在 BBC One 播出，**仍在播**。每集 60 分鐘、聖誕特別篇 90 分鐘。第 1 季 8 集；S14、S15 也各 8 集（`List of Death in Paradise episodes`）。歷任主角：Ben Miller（S1–3）、Kris Marshall（S3–6）、Ardal O'Hanlon（S6–9）、Ralf Little（S9–13）、**Don Gilet（S14 起）**。本輪抽取的段落沒有 S16 續訂消息（讀不到，不是確認沒有）。**製作國：英法合製**（infobox `country = United Kingdom / France`；在法國由 France 2 播出）。衍生劇 *Beyond Paradise*（2023 起）。來源：同上、https://en.wikipedia.org/wiki/List_of_Death_in_Paradise_episodes （read）
4. **分級**：IMDb 標題列 **TV-PG**（cache）。Certifications：英國 **12**（部分集數 PG）、美國 **TV-PG**、台灣：**IMDb 沒有列**。Parents Guide：Sex & Nudity **None**（55/77）、Violence & Gore **Mild**（43/57）、Profanity **Mild**（29/62）、Alcohol, Drugs & Smoking **Mild**（41/55）、Frightening **Mild**（36/60）。投稿提到：只有提到古柯鹼、社交飲酒，部分角色有成癮問題。**本篇最溫和的一部**。來源：https://www.imdb.com/title/tt1888075/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **67%**（6 則），Popcornmeter **88%**（50+），**沒有 Critics Consensus**。來源：https://www.rottentomatoes.com/tv/death_in_paradise/s01 （read；轉址到 `/tv/death-in-paradise/s01`）。台灣可看的 S14：RT 頁只有 3 則評論、不到 50 則觀眾評分，**不顯示分數**（https://www.rottentomatoes.com/tv/death-in-paradise/s14 ，read）。IMDb **7.8**（34K）（cache）。
6. **推薦 tag**（3 類：CDF）：
   - C：IMDb 7.8（34K）
   - D：Barb 2023 年度 #8 7.84M（同家族另有 BBC 2023 劇集 #2、Ofcom Q1 2025／Q1 2026 #9，只算一次）
   - F：PTT BBC 推薦串 推文 1（「偏歡樂的推理」；另有 2 人提醒有不歡樂的轉折）
   - E 類只有 Parrot `(m)` 類型舉例，比照 merge 不計。
7. **前置作品／從哪裡開始**：沒有原著。**每換一任探長就是一個自然起點**：S14 起由 Don Gilet 飾演的 Mervin Wilson 接手（Wikipedia 導言「Don Gilet (Series 14-present)」、劇情段「Mervin Wilson (Don Gilet) happens to be visiting the island on holiday」，read）。台灣只有 S14–S15，剛好從新探長開始，是可以直接切入的位置（單元案件形式＋新主角，屬編輯判斷）。
8. **台灣串流**：myVideo（BBC Player）：S15 https://www.myvideo.net.tw/details/3/33039 、S14 https://www.myvideo.net.tw/details/3/30817 （沒有到期字樣）。S12 https://www.myvideo.net.tw/details/1/24661 有到期字樣（**lapsed**）。CATCHPLAY+ 線索：「《天堂島疑雲》線上看｜共6季- BBC First」（https://www.catchplay.com/tw/video/6b7ccfd2-4350-46fb-91c3-2960e1cc3f9c ，無法載入）。LINE TV 的 S13 與 2023 特別篇已 **lapsed**（2025-02-03）。衍生劇《超越天堂島疑雲》《重返天堂島疑雲》也在 myVideo。— **confirmed（service page；S14–S15 on myVideo）**
- **類型核對**：符合，但是**輕鬆的喜劇推理**（Wikipedia「comedy crime」；IMDb 類型標「Cozy Mystery」），調性和本篇其他重口味作品差很多。

## 11. Luther

1. **片名**：路德探長（myVideo／CATCHPLAY／LINE TV）／*Luther*／IMDb `tt1474684`
2. **劇情**：Neil Cross 編劇的心理犯罪驚悚劇。Idris Elba 飾演倫敦重案組 DCI John Luther，Ruth Wilson 飾演和他關係複雜的殺人犯 Alice Morgan。Wikipedia：「The detective Luther must make cases against criminals while the murderer Morgan has a complicated relationship with him.」來源：https://en.wikipedia.org/wiki/Luther_(TV_series) （read）
3. **季數與狀態**：5 季（series）、20 集，2010-05-04 到 2019-01-04，BBC One，每集 51–63 分鐘。第 1 季 6 集，第 2、3 季各 4 集（導言）。影集**已結束**，故事以電影延續：Netflix 電影《Luther: The Fallen Sun》2023-02-24 小規模上映、2023-03-10 上 Netflix；**第二部電影開發中**。**製作國：英國**。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **15**、美國 **TV-MA**、台灣：**IMDb 沒有列**。Parents Guide：Sex & Nudity **Mild**（53/119）、Violence & Gore **Severe**（63/82）、Profanity **Mild**（42/71）、Alcohol, Drugs & Smoking **Mild**（46/57）、Frightening **Severe**（53/78）。投稿提到：每集都有帶血的暴力（槍擊、刺殺、毆打）；一場險些被強暴的戲；S2 有性工作題材；「a high level of psychological terror」，S3 第一集有多處驚嚇場面；f-word 很少（S1 5 次、S2–S3 沒有、S5 12 次）。來源：https://www.imdb.com/title/tt1474684/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **91%**（23 則），Popcornmeter **91%**（500+）。Consensus：「Gritty and ambiguous, Luther is a captivating drama bolstered by a powerhouse performance from Idris Elba in the title role.」來源：https://www.rottentomatoes.com/tv/luther/s01 （read）。IMDb **8.4**（166K）（cache）。
6. **推薦 tag**（3 類：BCF）：
   - B：BBC2021 #95
   - C：IMDb 8.4（166K）
   - F：PTT BBC First 串 推文 3（「一定要看」）；PTT BBC 推薦串 原 PO＋推文 1；PTT 類 Slow Horses 串 推文 1
   - ratings 檔把 Google UK 2023 #9 的「Luther」判為電影 *The Fallen Sun*，不計。A 類資料只從 2016 年起，2010–2015 的獎項沒有收。
7. **前置作品／從哪裡開始**：沒有原著。**建議從 S1 看**：Alice Morgan 的關係線從 S1 開始貫穿（導言，read）；來源沒有給其他起點，這是編輯判斷。電影 *The Fallen Sun* 是影集之後的續篇，要看應該排在 S5 之後（Wikipedia「feature film continuation」）。
8. **台灣串流**：myVideo（BBC Player）：S1 https://www.myvideo.net.tw/details/3/5697 、S5 https://www.myvideo.net.tw/details/3/5792 （沒有到期字樣）；S2–S4 為 5698／5699／5701（未開）。CATCHPLAY+ 線索：「《路德探長》線上看｜共5季- BBC First」（https://www.catchplay.com/tw/video/743a062c-0fc4-4228-9949-358f2a126987 ）。LINE TV https://www.linetv.tw/drama/14937/eps/1 已 **lapsed**（2025-02-03）。證據：myVideo S1、S5 頁 2026-11-29 載入；Yahoo TW 2025-07-01（PTT OTT 轉述）CATCHPLAY+「《路德探長》犯罪英劇 共5季」。— **confirmed（service page；myVideo S1–S5）**
- **類型核對**：符合（心理犯罪驚悚）。

## 12. Ludwig

1. **片名**：謎探路德維希（myVideo／CATCHPLAY）／*Ludwig*／IMDb `tt27846061`
2. **劇情**：David Mitchell 與 Anna Maxwell Martin 主演的偵探喜劇。孤僻的解謎設計師 John「Ludwig」Taylor 為了查出雙胞胎哥哥 James 的失蹤真相，冒用哥哥的身分到劍橋重案組當探長。來源：導言 https://en.wikipedia.org/wiki/Ludwig_(2024_TV_series) （read；「a British detective dramedy」）；劇情取自 IMDb 簡介（cache）。
3. **季數與狀態**：已播 2 季（series）、12 集，2024-09-25 在 BBC One 首播，第 1 季 6 集，每集 56 分鐘。S2 於 2026-08-20 開播；**BBC 2026 年 7 月確認第 3 季已委製**（另有 2026 年 4 月的報導）。**製作國：英國**。來源：同上（read）
4. **分級**：IMDb 標題列**沒有美國分級**，Parents Guide 摘要「is not yet rated」（read）。Certifications：英國 **12**、美國：**沒有列**、台灣：**沒有列**（另有 Canada 18+ streaming、Norway 12）。Parents Guide：Sex & Nudity **None**（27/32）、Violence & Gore **Mild**（20/25）、Profanity **None**（19/33）、Alcohol, Drugs & Smoking **None**（14/20）、Frightening **Mild**（10/21）。投稿提到：犯罪現場有屍體、有時血不少；S1–S2 幾乎沒有髒話，只有 S2E6 一次 f-word。來源：https://www.imdb.com/title/tt27846061/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **97%**（33 則），Popcornmeter **87%**（250+）。Consensus：「Cleverly plotted and a wonderful showcase for star David Mitchell's brainy charm, Ludwig is a thoroughly pleasant mystery series that stays light on its feet.」來源：https://www.rottentomatoes.com/tv/ludwig/s01 （read）。IMDb **8.1**（28K）（cache）。
6. **推薦 tag**（3 類：ABC）：
   - A：IntlEmmy Comedy 2025（win）；BAFTA Scripted Comedy 2025（nom）；RTS Comedy Drama 2025（nom）；IntlEmmy Actor 2025（nom，David Mitchell）
   - B：G2024 #45
   - C：IMDb 8.1（28K）；RT Popcorn 87%（RT25）
   - E 類只有 Parrot `(m)`，比照 merge 不計；F、G 沒有條目。
7. **前置作品**：沒有，原創劇本。
8. **台灣串流**：myVideo（BBC Player）https://www.myvideo.net.tw/details/3/31331 （S1，6 集，沒有到期字樣）。CATCHPLAY+ 線索：「《謎探路德維希》線上看- BBC First」（https://www.catchplay.com/tw/video/2870d666-e522-46c6-a36f-3192220d6a30 ，2025-08-11 索引，無法載入）。證據：myVideo 系列頁與第 1 集 https://www.myvideo.net.tw/details/0/421799 2026-11-29 載入，沒有到期字樣。S2 沒有在台灣頁面看到。— **confirmed（service page；S1）**
- **類型核對**：符合，但是**溫和的喜劇推理**（Wikipedia「detective dramedy」，IMDb 摘要歸在「comedy series」），和天堂島疑雲同屬輕鬆路線。

## 13. Time

1. **片名**：分秒必爭（myVideo／CATCHPLAY／LINE TV）／*Time*／IMDb `tt13138834`
2. **劇情**：Jimmy McGovern 創作的監獄題材犯罪選集劇，每季換一組英國監獄裡的受刑人與獄方人員。S1 是 Sean Bean 與 Stephen Graham；S2 是 Jodie Whittaker、Tamara Lawrance、Bella Ramsey、Siobhan Finneran 的女子監獄；**S3 是 Siobhan Finneran 與 David Tennant，講少年犯管教所的資深獄警 Bobby Bailey 與陷入信仰危機的監獄牧師 Marie-Louise O'Dell 之間的衝突**。來源：https://en.wikipedia.org/wiki/Time_(2021_TV_series) （read；英文條目名是「(2021 TV series)」）
3. **季數與狀態**：3 季（series）、9 集，2021-06-06 到 2026-10-18，BBC One，每集 56–67 分鐘，第 1 季 3 集。S1 2021-06-06～06-20；S2 2023-10-29～11-12；S3 2026-10-11～10-18。本輪抽取段落沒有 S4 消息；IMDb 標題寫「2021–2026」（cache）。**製作國：英國**。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-14**（cache）。Certifications：英國 **15**、美國 **TV-14**、台灣：**IMDb 沒有列**。Parents Guide：Sex & Nudity **None**（19/37）、Violence & Gore **Severe**（10/20）、Profanity **Moderate**（9/17）、Alcohol, Drugs & Smoking **Moderate**（10/14）、Frightening **Moderate**（12/17）。投稿提到：**自殘與自殺未遂的場面**；咬掉耳朵、潑燃燒物到臉上；獄中吸毒、販毒是主線；S2 有強脫衣物搜藏毒的場面；「extremely dark, dramatic and bleak」。票數很少（最多 37 票）。來源：https://www.imdb.com/title/tt13138834/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **100%**（23 則），Popcornmeter **94%**（100+）。Consensus：「Time's heavy load can be challenging, but strong writing and a magnificent performance from Sean Bean make for an incredible, thought-provoking watch.」來源：https://www.rottentomatoes.com/tv/time/s01 （read）。**台灣唯一能看的 S3**：Tomatometer **100%**（8 則），Popcornmeter **92%**（50+），沒有 Consensus（https://www.rottentomatoes.com/tv/time/s03 ，read）。IMDb **8.2**（34K）（cache）。
6. **推薦 tag**（3 類：ABC；fans 檔另有 1 筆 F）：
   - A：BAFTA Mini-Series 2022（win，S1）；BPG Drama Mini-Series 2024（win，S2）；RTS Limited Series 2022（nom）
   - B：G2021 #7；G2023 #23（S2）
   - C：IMDb 8.2（34K）
   - F（merge 沒算進去）：fans 檔 §2b「其他 S3 單一提及」把 *Time* 列為 PTT〈請推薦英劇〉推文 1 人（全用英文原名）。這列是合併列，merge.py 沒有對到，所以 merged-candidates 寫 ABC；要不要算 F 請主稿決定。
7. **前置作品／從哪裡開始**：沒有原著。**選集劇，每季是新的故事與角色**（Wikipedia：「Each series presents a new scenario」），**S3 可以單獨看**，台灣只有 S3 不影響理解。S3 有 Siobhan Finneran 回歸，但飾演的角色本輪沒有核對是否與 S2 相同。
8. **台灣串流**：myVideo（BBC Player）：**只有 S3** https://www.myvideo.net.tw/details/3/34791 （沒有到期字樣，標「獨家」）。S1 第 1 集 https://www.myvideo.net.tw/details/0/334311 與 S2 第 1 集 https://www.myvideo.net.tw/details/0/385849 有到期字樣（**lapsed**）。CATCHPLAY+ 線索「《分秒必爭》線上看｜共2季」（https://www.catchplay.com/tw/video/6c065881-f66a-45c5-98f1-de4b1c0a1521 ，無法載入）。LINE TV S2 已 **lapsed**（2025-02-03）。證據：myVideo S3 頁 2026-11-29 載入，也出現在 BBC Player「每月新發現」貨架（https://www.myvideo.net.tw/BBCPlayer/ ）；TNN 2021-07-29 曾寫 S1 在 myVideo 與 CATCHPLAY+。— **confirmed（service page；S3 only on myVideo）**；S1–S2 在 myVideo lapsed，CATCHPLAY 未驗證。
- **類型核對**：符合（監獄犯罪劇），但重點是人物與制度，不是懸疑破案。

## 14. The Gentlemen

1. **片名**：紳士追殺令（TW media；Netflix）／*The Gentlemen*／IMDb `tt13210838`
2. **劇情**：Guy Ritchie 為 Netflix 創作的黑色喜劇犯罪劇，是他 2019 年同名電影的衍生劇，同一個世界觀、但是新角色與獨立故事。貴族次子 Eddie（Theo James）繼承家族莊園後，發現莊園底下是一座大麻帝國，而經營者不打算搬走。來源：https://en.wikipedia.org/wiki/The_Gentlemen_(2024_TV_series) （read；英文條目名是「(2024 TV series)」）；劇情取自 IMDb 簡介（cache）。
3. **季數與狀態**：已播 2 季、16 集，2024-03-07 在 Netflix 上架，第 1 季 8 集，每集 41–67 分鐘。S2 於 2026-09-03 上架；**2026-08-24 續訂第 3 季**。**製作國：英美**（infobox `country = United Kingdom / United States`），Netflix 原創，在英國拍攝與設定；主導方本輪沒有從製作公司欄確認（該欄是 Plainlist，未抽到），candidates 檔記為「UK-produced Netflix original」（未查證）。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **18**、美國 **TV-MA**、台灣 **16+**。Parents Guide：Sex & Nudity **Mild**（203/497）、Violence & Gore **Moderate**（107/221）、Profanity **Severe**（159/217）、Alcohol, Drugs & Smoking **Severe**（131/192）、Frightening **Mild**（78/164）。投稿提到：S1E4 有正面全裸；帶血的暴力與刑求，近距離槍擊爆頭；「"Fuck" is used constantly」；販毒是主線、每集都有大麻；S2 更血腥。來源：https://www.imdb.com/title/tt13210838/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **75%**（71 則），Popcornmeter **85%**（1,000+）。Consensus：「Slick as a well-pressed suit and given watchable wattage by its cast, Guy Ritchie's The Gentlemen doesn't seamlessly expand upon the original movie but has enough verve to be fun on its own terms.」來源：https://www.rottentomatoes.com/tv/the_gentlemen/s01 （read）。IMDb **8.1**（219K）（cache）。
6. **推薦 tag**（5 類：ACDEG）：
   - A：GG Comedy 2025（nom）
   - C：IMDb 8.1（219K）
   - D：Netflix H1 2024 #4 75.9M；Ofcom 2024 全年 #10 11.4M（Barb）
   - E：Google UK 2024 #3
   - G：Netflix 台灣週榜 2024-03-17 #3（累計 1 週）
7. **前置作品**：衍生自 2019 年電影《紳士追殺令》（*The Gentlemen*），但是「standalone story with a new cast」（Wikipedia，read），**不必先看電影**。
8. **台灣串流**：Netflix（原創），S1–S2；S3 已續訂。證據：udnSTYLE 2026-09-04 https://style.udn.com/style/story/121034/9734022 「Netflix 超人氣犯罪喜劇《紳士追殺令》第二季正式上線」。— **confirmed（Taiwan media, 2026-09）**
- **類型核對**：**犯罪喜劇**（Wikipedia「black comedy crime drama」，金球獎提名在喜劇類），收進犯罪篇要標明喜劇調性。

## 15. Bodyguard

1. **片名**：內政保鑣（DramaQueen；zh-Wikipedia）／*Bodyguard*／IMDb `tt7493974`
2. **劇情**：Jed Mercurio 編劇的政治驚悚劇。患有創傷後壓力症候群的退伍軍人、倫敦警察廳王室與要人保護組警佐 David Budd（Richard Madden），被派去保護野心勃勃、而且政見是他所厭惡的內政大臣 Julia Montague（Keeley Hawes）。來源：https://en.wikipedia.org/wiki/Bodyguard_(British_TV_series) （read；英文條目名是「(British TV series)」）
3. **季數與狀態**：1 季 6 集，2018-08-26 到 2018-09-23，BBC One，每集 56–75 分鐘。IMDb 標為 TV Mini Series（cache）。本輪抽取段落沒有續季消息（讀不到，不是確認沒有）。World Productions（ITV Studios 旗下）為 BBC 製作。**製作國：英國**。Wikipedia：首播創下多頻道時代 BBC 新劇最高收視。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **15**、美國 **TV-MA**、台灣 **16+**。Parents Guide：Sex & Nudity **Moderate**（128/375）、Violence & Gore **Moderate**（88/157）、Profanity **Moderate**（67/138）、Alcohol, Drugs & Smoking **Mild**（101/127）、Frightening **Moderate**（78/130）。投稿提到：兩場性愛戲、男主角臀部；槍戰與暗殺，有自殺式攻擊；約 33 次 f-word；整體緊張。來源：https://www.imdb.com/title/tt7493974/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **93%**（71 則），Popcornmeter **84%**（1,000+）。Consensus：「Bodyguard maintains a palpable tension throughout its pulpy proceedings to create an absorbing and addicting psychological thriller.」來源：https://www.rottentomatoes.com/tv/bodyguard/s01 （read）。IMDb **8.0**（175K）（cache）。
6. **推薦 tag**（5 類：ABCDF）：
   - A：Emmy Drama 2019（nom）；GG Drama 2019（nom）；BAFTA Drama Series 2019（nom）
   - B：G2018 #3
   - C：IMDb 8.0（175K）
   - D：Barb 2018 年度 #5 14.34M
   - F：PTT〈請推薦英劇〉原 PO 喜歡＋推文 1；PTT 好雷〈內政保鑣－短而精緻的英劇〉（列表）；Dcard 2022 推薦串 1（舊口碑）
7. **前置作品**：沒有，原創劇本。
8. **台灣串流**：Netflix：2018 年起取得英國／愛爾蘭以外的全球版權（zh-Wikipedia）。沒有找到現行台灣頁面或來源。證據：DramaQueen 劇頁 https://dramaqueen.com.tw/tvshow/Bodyguard.html 「發行：BBC One,Netflix(台灣)」，台灣首播 2018-10-24；GQ TW 2018-11-01、自由時報 2018-11-06 也寫 Netflix。— **licensed-old（evidence 2018）**：台灣證據偏舊，可能已下架。
- **類型核對**：符合（政治驚悚）。

## 16. Peaky Blinders

1. **片名**：浴血黑幫（Netflix TW 頁標題；TW media）／*Peaky Blinders*／IMDb `tt2442560`
2. **劇情**：Steven Knight 創作的歷史犯罪劇，背景是一次大戰剛結束的伯明罕，講 Shelby 家族帶領的 Peaky Blinders 幫派。這個幫派鬆散地取材自 1880 到 1920 年代真實存在的街頭幫派。Cillian Murphy 飾演 Tommy Shelby。來源：https://en.wikipedia.org/wiki/Peaky_Blinders_(TV_series) （read）
3. **季數與狀態**：6 季（series）、36 集，2013-09-12 到 2022-04-03，**已完結**（2021 年 1 月宣布 S6 為最終季）。S1–S4 在 BBC Two，S5–S6 移到 BBC One。第 1 季 6 集（`List of Peaky Blinders episodes`），每集 55–83 分鐘。後續：電影 *Peaky Blinders: The Immortal Man* 2026-03-06 上映（設在影集結局幾年後）；**2025 年 10 月宣布續篇影集**，由 Kudos 與 Garrison Drama 為 BBC One 和 Netflix 製作。**製作國：英國**。來源：同上、https://en.wikipedia.org/wiki/List_of_Peaky_Blinders_episodes （read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **18**、美國 **TV-MA**、台灣 **15+**。Parents Guide：Sex & Nudity **Severe**（1400/2037）、Violence & Gore **Severe**（831/1035）、Profanity **Severe**（820/1018）、Alcohol, Drugs & Smoking **Severe**（871/995）、Frightening **Severe**（567/1025）。投稿提到：露骨性愛與全裸、妓院與雜交場面、強暴未遂，S2 有一場強暴；幾乎每集都有剃刀、槍戰、割喉、用肉鉤刺殺等血腥暴力；全劇約 1,250 次 f-word；古柯鹼、鴉片、酗酒，抽菸幾乎每場都有；有刑求、汽車炸彈炸死兒童、上吊自殺未遂。來源：https://www.imdb.com/title/tt2442560/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **88%**（16 則），Popcornmeter **95%**（2,500+）。Consensus：「Peaky Blinders moves at its own speed, taking its time to create a portrait of post-war Britain that's as bloody and brutal as it is impressively immersive.」來源：https://www.rottentomatoes.com/tv/peaky_blinders/s01 （read）。IMDb **8.7**（801K）（cache），本篇票數最多。
6. **推薦 tag**（5 類：ABCEF）：
   - A：BAFTA Drama Series 2018（win）；RTS Drama Series 2019（nom）
   - B：NYT2026 #43
   - C：IMDb 8.7（801K）
   - E：Parrot 2023 全球需求前十英國影集
   - F：PTT〈請推薦英劇〉推文 4
7. **前置作品**：沒有原著。完結的連續劇，從 S1 看。電影 *The Immortal Man* 接在 S6 之後，續篇影集尚未播出。來源：同欄位 3（read）
8. **台灣串流**：Netflix 影集 https://www.netflix.com/tw/title/80002479 （lead）；電影《浴血黑幫：不朽傳奇》https://www.netflix.com/tw/title/81319485 。證據：影集——電影神搜 2022-08-12 https://news.agentm.tw/231860 「全 6 季的英國影集《浴血黑幫》已經在網飛上架」；電影——GQ Taiwan 2026-03-16，2026-03-20 起在 Netflix。UpToGo 2026-04-03 也列影集在 Netflix（低可信度來源）。— **licensed-old（series, evidence 2022）**；2026 電影 confirmed（Taiwan media）。台灣證據偏舊，影集可能已下架。
- **類型核對**：符合（歷史幫派犯罪劇）。

## 17. Top Boy

1. **片名**：上層男孩（Netflix TW 頁標題，索引；DramaQueen）／*Top Boy*／IMDb `tt1830379`
2. **劇情**：Ronan Bennett 創作的犯罪驚悚劇，背景是倫敦哈克尼區虛構的 Summerhouse 國宅，跟著兩名毒販 Dushane（Ashley Walters）與 Sully（Kane Robinson）以及捲入販毒與幫派暴力的人們。來源：https://en.wikipedia.org/wiki/Top_Boy （read）
3. **季數與狀態**：5 季（series）、32 集，**已完結**。S1（4 集，2011-10-31～11-03）與 S2（2013-08-20～09-10）在 Channel 4 播出，2014 年被 Channel 4 砍掉；Drake 買下版權推給 Netflix，2017 年 11 月 Netflix 開綠燈，S3 起由 Netflix 製作，第 5 季（Netflix 第 3 季）為最終季，2023-09-07 上架。前兩季在 Netflix 上改名 *Top Boy: Summerhouse*。每集約 48 分鐘。infobox `last_aired` 寫 2013-09-10，是 Channel 4 時期的欄位，實際完結是 2023 年。**製作國：英國**。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **18（season 1）／15（seasons 2–5）**、美國 **Not Rated／TV-MA（self-applied）**、台灣 **16+（self-applied）**。Parents Guide：Sex & Nudity **Moderate**（59/241）、Violence & Gore **Severe**（70/97）、Profanity **Severe**（69/88）、Alcohol, Drugs & Smoking **Severe**（72/84）、Frightening **Severe**（54/83）。投稿提到：露骨性愛與裸露、Summerhouse S2E1 有男性正面全裸；幾乎每集都有血腥暴力與肢解；每集都有 f-word、c-word；販毒、製毒、吸毒是主線；無辜者被殘殺。來源：https://www.imdb.com/title/tt1830379/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **100%**（8 則），Popcornmeter **86%**（100+），**沒有 Critics Consensus**（評論數少）。來源：https://www.rottentomatoes.com/tv/top_boy/s01 （read）。IMDb **8.4**（51K）（cache）。
6. **推薦 tag**（5 類：ABCDE）：
   - A：BAFTA Drama Series 2024（win）；RTS Drama Series 2023、2024（nom）
   - B：G2023 #8；G2022 #11；G2019 #12
   - C：IMDb 8.4（51K）
   - D：Netflix H2 2023 26M
   - E：Google UK 2023 #5
   - F、G：沒有條目（fans 檔沒有收）。
7. **前置作品／從哪裡開始**：沒有原著。Netflix 版是 Channel 4 版的續篇，主角相同；Netflix 把 C4 兩季列為 *Top Boy: Summerhouse*。來源沒有說 Netflix 版能否單獨看；要提醒讀者「Summerhouse 是前兩季」，避免以為是另一部劇（依 Wikipedia 敘述的編輯判斷）。
8. **台灣串流**：Netflix（Netflix 復活版 S1–S3 2019–23，另有 Channel 4 時期的季）：https://www.netflix.com/tw/title/80217669 （lead）。證據：DramaQueen 劇頁 https://dramaqueen.com.tw/tvshow/Top%20Boy.html 「台灣最新季首播日期：2023.09.07」；UpToGo 2026-04-03 列為在 Netflix（低可信度來源）。— **licensed-old（evidence 2023）**，Netflix 品牌。台灣證據偏舊，可能已下架。
- **類型核對**：符合（幫派販毒犯罪劇）。

## 18. Vigil

1. **片名**：守夜號（CTWANT；myVideo blog）／*Vigil*／IMDb `tt11846996`
2. **劇情**：Tom Edge 創作、World Productions 製作的警察程序劇。第 1 季由 Suranne Jones、Rose Leslie 主演，背景是蘇格蘭外海與皇家海軍彈道飛彈潛艦 HMS *Vigil*：一艘蘇格蘭漁船神祕失蹤、潛艦上又有人死亡，讓警方與海軍、英國安全部門起衝突。來源：https://en.wikipedia.org/wiki/Vigil_(TV_series) （read）；事件設定取自 IMDb 簡介（cache）。
3. **季數與狀態**：infobox 3 季（series）、18 集，2021-08-29 起在 BBC One 播出，每季 6 集。S2 於 2023-12-10 開播，改成陸上的無人機科技題材；S3 於 2025 年 2 月續訂、設在斯瓦巴群島的北極研究站，2025 年 9 月開拍、多數是新卡司。S3 的播出日本輪沒有抽到（infobox 已記為 3 季）。每集片長 infobox 沒有抽到。**製作國：英國**。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **15**、美國 **TV-MA**、台灣：**IMDb 沒有列**。Parents Guide：Sex & Nudity **None**（41/75）、Violence & Gore **Moderate**（14/25）、Profanity **Moderate**（17/42）、Alcohol, Drugs & Smoking **Mild**（12/23）、Frightening **Moderate**（18/36）。投稿提到：兩位女主角是女同志情侶，只有擁抱與親吻；一名少年額頭中槍；無人機攻擊射殺多人。票數很少。來源：https://www.imdb.com/title/tt11846996/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **85%**（20 則），Popcornmeter **76%**（100+）。Consensus：「Vigil is ludicrous just as often as it is suspenseful, but a committed cast and pulpy pace make it worth diving in.」來源：https://www.rottentomatoes.com/tv/vigil_2021/s01 （read；slug 是 `vigil_2021`，`/tv/vigil/s01` 會導回首頁）。Wikipedia 另記 S2 為 58%（12 則，read，未另開 RT S2 頁）。IMDb **7.4**（33K）（cache）。
6. **推薦 tag**（merge 記 3 類：ABF；ratings 檔另有 1 筆 D）：
   - A：IntlEmmy Drama 2022（win）；BAFTA Drama Series 2022（nom）
   - B：G2021 #23
   - D（merge 沒算進去）：Barb 2021 年度 #9 10.75M——在 ratings 檔 §3 第 96 列「Single non-IMDb keys (bundled)」裡，merge.py 沒有對到這個合併列。要不要算 D 請主稿決定。
   - F：PTT BBC 推薦串 推文 1；PTT〈請推薦英劇〉推文 1
   - IMDb 7.4 低於 ratings 檔的 C 門檻。
7. **前置作品**：沒有原著。每季是新的案件與場景（S1 潛艇、S2 無人機、S3 北極），主角 Silva 與 Longacre 延續（Wikipedia：S3「where Silva and Longacre investigate」）。
8. **台灣串流**：沒有找到現行頁面。myVideo 是 2021 年的獨家跟播平台，但搜尋沒有出現 myVideo 片頁。證據：CTWANT 2021-09-25 https://www.ctwant.com/article/141719/ 「myVideo獨家跟播」；myVideo blog 2021-09-27。S2（2023）、S3 都沒有資料。— **licensed-old（2021）**：台灣證據偏舊，可能已下架。
- **類型核對**：符合（警察程序／軍事驚悚）。

## 19. Chloe

1. **片名**：追密（DramaQueen 2022）／*Chloe*／IMDb `tt14412362`
2. **劇情**：Alice Seabright 為 BBC One 與 Amazon Studios 創作的心理驚悚迷你劇。和母親同住、做臨時工的 Becky（Erin Doherty）在社群網站上看著別人「Instagram-perfect」的人生掙扎（IMDb 簡介：「Still living with her mom and working a temporary job, Becky grapples with Instagram-perfect lives」，cache）。來源：https://en.wikipedia.org/wiki/Chloe_(TV_series) （read；「a 2022 British psychological thriller television miniseries」）。劇名人物 Chloe 與 Becky 的關係、主線事件**本輪來源沒有讀到**，寫作前要補查。
3. **季數與狀態**：迷你劇 1 季 6 集，2022-02-06 到 2022-02-21 在 BBC One 播出，2022-06-24 在 Amazon Prime Video 全球上架，**已完結**。每集片長 infobox 沒有抽到（IMDb 標題列 58 分鐘，cache）。**製作國：英國（BBC One 與 Amazon Studios 合製）**；Amazon 於 2021-04-20 宣布加入合製。來源：同上（read）
4. **分級**：IMDb 標題列**沒有美國分級**，Parents Guide 摘要「is not yet rated」，**五類都是 No data**（read）。Certifications：英國 **15**、美國：**沒有列**、台灣：**沒有列**。來源：https://www.imdb.com/title/tt14412362/parentalguide/ （read）。**本輪沒有任何來源提到需要提醒的內容**，寫作時不要自行補寫。
5. **評分**：RT S1 Tomatometer **94%**（32 則），Popcornmeter **58%**（50+）。Consensus：「Chloe can sometimes strain credulity, but Erin Doherty's excellent performance brings a human touch to this technological thriller.」來源：https://www.rottentomatoes.com/tv/chloe/s01 （read）。IMDb **6.7**（5K）（cache），票數很少。
6. **推薦 tag**（3 類：ABF）：
   - A：RTS Limited Series 2023（nom）
   - B：G2022 #50
   - F：PTT〈請推薦英劇〉推文 1（用英文原名）
   - 三類都只有一筆，是本篇推薦證據最薄的一部。
7. **前置作品**：沒有，原創劇本。
8. **台灣串流**：Prime Video（無法取得台灣片庫證明）。證據：DramaQueen 2022-05-25 https://dramaqueen.com.tw/news/20220525/006.html 「即將在台上線…台灣觀眾可在 6 月 24 日觀看」，經由 Amazon Prime Video。— **licensed-old（2022）**：台灣證據偏舊，可能已下架。
- **類型核對**：符合（心理驚悚）。

## 20. Bad Sisters

1. **片名**：不良姐妹（Apple TV TW 頁；「姐」不是「姊」）／*Bad Sisters*／IMDb `tt15469618`
2. **劇情**：Sharon Horgan、Dave Finkel 與 Brett Baer 改編比利時影集 *Clan* 的黑色喜劇。故事設在都柏林，Garvey 家五姐妹因父母早逝而彼此相依、約定要保護彼此（IMDb 簡介，cache）。謀殺懸疑的主線（RT Consensus 稱「a riotously funny murder mystery」）細節**本輪來源沒有讀到**，寫作前要補查。來源：https://en.wikipedia.org/wiki/Bad_Sisters （read；「Set in Dublin and filmed on location in Ireland and England, it is based on the Belgian series Clan」）
3. **季數與狀態**：2 季、18 集，2022-08-19 到 2024-12-24，Apple TV+，第 1 季 10 集，每集 49–58 分鐘。S2 於 2024-11-13 開播。本輪抽取段落沒有第 3 季消息。**製作國：愛爾蘭背景、英美合製**——Wikipedia 導言寫「an Irish black comedy」、infobox `country = Ireland`；製作公司是 Merman（Horgan 的英國公司）、Caviar 與 20th Television（S1 掛名 ABC Signature，屬美國 Disney）；在愛爾蘭與英格蘭拍攝，Apple TV+ 播出。BAFTA 以英國劇身分頒最佳劇集。歸入英劇是本系列的編輯決定（split-proposal：愛爾蘭背景、英美合拍都收，卡片標註製作國），卡片應寫「愛爾蘭背景，英（Merman）美（20th Television）合製」。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：英國 **15**、美國 **TV-MA（self-applied）**、台灣 **PG-15（self-applied）**。Parents Guide：Sex & Nudity **Mild**（28/80）、Violence & Gore **Moderate**（9/22）、Profanity **Moderate**（11/23）、Alcohol, Drugs & Smoking **Moderate**（11/19）、Frightening **Mild**（8/21）。投稿只寫到 Sex & Nudity：遠景男性臀部、一名男子看色情片自慰（只拍胸部以上）、婚外情；其他四類沒有文字說明。票數很少。來源：https://www.imdb.com/title/tt15469618/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **100%**（62 則），Popcornmeter **66%**（1,000+）。Consensus：「Dark secrets are a family affair in Bad Sisters, a riotously funny murder mystery that makes fine use of its gifted ensemble while exemplifying creator and star Sharon Horgan's penchant for salty warmth.」來源：https://www.rottentomatoes.com/tv/bad_sisters/s01 （read）。Wikipedia 另記 S2 為 77%（read，未另開 RT S2 頁）。IMDb **8.2**（57K）（cache）。
6. **推薦 tag**（4 類：ABCG）：
   - A：BAFTA Drama Series 2023（win）
   - B：RT2024 #3；G2022 #20
   - C：IMDb 8.2（57K）
   - G：LINE TODAY 2024 打光團歐美劇片單（S2）
   - 註：Wikipedia 寫 S1 獲 2022 年 Peabody 獎（read），但 awards 檔的 Peabody 是用英國頻道／公司關鍵字搜尋，沒有抓到這筆，所以不在 tag 裡；要用的話以 Wikipedia 為出處另寫。
7. **前置作品**：改編自比利時影集 *Clan*（Malin-Sarah Gozin 創作），不必先看。來源：同欄位 2（read）
8. **台灣串流**：Apple TV（原創）https://tv.apple.com/tw/show/%E4%B8%8D%E8%89%AF%E5%A7%90%E5%A6%B9/umc.cmc.14kr4vv65unannh7doqgvlh20 。證據：頁面 2026-11-29 載入為「觀看《不良姐妹》- Apple TV」，第 1–2 季。— **confirmed（service page），S1–S2**
- **類型核對**：**黑色喜劇**（Wikipedia「black comedy」，IMDb 摘要歸在「comedy series」），核心是謀殺懸疑，可以放犯罪篇，但要標明喜劇調性。

---

## 總覽

| # | 劇名 | 製作國 | RT S1（則數）／Popcorn | IMDb（票數） | 推薦類別 | 台灣判定 |
|---|---|---|---|---|---|---|
| 1 | 混沌少年時 | 英國主導、英美合製 | 97%（112）／74% | 8.1（323K） | ABCDEFG（7） | confirmed（Netflix） |
| 2 | 馴鹿寶貝 | 英國 | 99%（69）／81% | 7.7（199K） | ABCDEFG（7） | confirmed（Netflix） |
| 3 | 黑鏡 | 英國 | 98%（69）／92% | 8.7（756K） | ABCDEFG（7） | confirmed（Netflix） |
| 4 | 懸案解碼 | 英國 | 88%（60）／90% | 8.1（122K） | BCDEFG（6） | confirmed（Netflix） |
| 5 | 遺骨懸案 | 英國 | 73%（11）／89% | 8.4（39K） | ABCDF（5） | confirmed（myVideo S1–6） |
| 6 | 藍光警報 | 英國（北愛爾蘭） | 91%（11）／90%；S3 100%（13）／92% | 8.2（26K） | ABCF（4） | confirmed（myVideo，只有 S3） |
| 7 | 外放特務組 | 英國製作、Apple TV+ | 95%（60）／88% | 8.4（173K） | ABCEFG（6） | confirmed（Apple TV S1–6） |
| 8 | 豺狼之日 | 英國主導、英美合製（Sky／Peacock） | 85%（53）／77% | 8.1（141K） | ABCF（4） | confirmed（HBO Max） |
| 9 | 逝者不安息 | 英國 | 72%（18）／45% | 6.8（72K） | DEF（3） | confirmed（Netflix） |
| 10 | 天堂島疑雲 | 英法合製 | 67%（6）／88%；S14 不顯示 | 7.8（34K） | CDF（3） | confirmed（myVideo S14–15） |
| 11 | 路德探長 | 英國 | 91%（23）／91% | 8.4（166K） | BCF（3） | confirmed（myVideo S1–5） |
| 12 | 謎探路德維希 | 英國 | 97%（33）／87% | 8.1（28K） | ABC（3） | confirmed（myVideo S1） |
| 13 | 分秒必爭 | 英國 | 100%（23）／94%；S3 100%（8）／92% | 8.2（34K） | ABC（3；另 1 筆 F 待定） | confirmed（myVideo，只有 S3） |
| 14 | 紳士追殺令 | 英美（Netflix） | 75%（71）／85% | 8.1（219K） | ACDEG（5） | confirmed（Netflix） |
| 15 | 內政保鑣 | 英國 | 93%（71）／84% | 8.0（175K） | ABCDF（5） | licensed-old（2018） |
| 16 | 浴血黑幫 | 英國 | 88%（16）／95% | 8.7（801K） | ABCEF（5） | licensed-old（2022） |
| 17 | 上層男孩 | 英國 | 100%（8）／86% | 8.4（51K） | ABCDE（5） | licensed-old（2023） |
| 18 | 守夜號 | 英國 | 85%（20）／76% | 7.4（33K） | ABF（3；另 1 筆 D 待定） | licensed-old（2021） |
| 19 | 追密 | 英國（BBC×Amazon） | 94%（32）／58% | 6.7（5K） | ABF（3） | licensed-old（2022） |
| 20 | 不良姐妹 | 愛爾蘭背景、英美合製 | 100%（62）／66% | 8.2（57K） | ABCG（4） | confirmed（Apple TV S1–2） |

- **類別不足 3 的劇：沒有**。剛好 3 類的有 7 部：逝者不安息（DEF）、天堂島疑雲（CDF）、路德探長（BCF）、謎探路德維希（ABC）、分秒必爭（ABC）、守夜號（ABF）、追密（ABF）。其中追密三類各只有一筆、F 只有 1 則推文，證據最薄；天堂島疑雲若嚴格把 Barb 家族只算一筆，仍是 3 類。

## 動筆前要補查的地方

1. **外放特務組 2026 Emmy**：awards 檔記提名，Wikipedia 引用的 Deadline 標題寫「After Emmy Win」，要確認。
2. **追密、不良姐妹的主線劇情**：本輪只讀到導言與 IMDb 一句簡介，兩部的核心事件（追密的 Chloe 與 Becky 關係、不良姐妹的謀殺計畫對象）都沒有來源。
3. **天堂島疑雲 S16、內政保鑣第 2 季、不良姐妹第 3 季、分秒必爭第 4 季**：本輪抽取的句子裡沒有消息，屬「讀不到」，不是「確認沒有」。
4. **守夜號 S3 播出日期與每集片長**：infobox 已記 3 季，但播出日與 runtime 沒有抽到。
5. **懸案解碼集數**：Wikipedia 9 集，IMDb 標題頁顯示「Episodes 10」（cache），需要核對。
6. **紳士追殺令、懸案解碼的製作公司**：infobox 是 Plainlist，沒有抽到；紳士追殺令 infobox 寫英美雙國，主導方沒有確認。
7. **分秒必爭 S3 的 Siobhan Finneran 角色**是否延續 S2，未核對。
8. **Parents Guide 票數偏少**：遺骨懸案、藍光警報、分秒必爭、守夜號、不良姐妹（各 <80 票），謎探路德維希、天堂島疑雲也不多；追密完全沒有資料。
9. **IMDb Certifications 台灣列**有 8 部沒有資料（遺骨懸案、藍光警報、天堂島疑雲、路德探長、謎探路德維希、分秒必爭、守夜號、追密）；美國列缺謎探路德維希、追密兩部；豺狼之日台灣列 12+ 與暴力 Severe 落差大。
10. **merge 漏算**：分秒必爭的 F（fans 檔合併列）、守夜號的 D（ratings 檔合併列），請主稿決定是否算入。

## 工具降級紀錄（toolDegradation）

- 終端機 `curl`：照任務說明不使用（環境會擋）。
- Groundlane MCP（先用 ToolSearch 載入 deferred 工具）：`web_extract`（pattern，render=never）讀 Wikipedia wikitext 20 條＋3 個 episode list、RT 23 頁，全部成功。降級：
  - 第一次用的 `based_on` 跨行 pattern 被拒（「unsupported high-risk regex syntax」，巢狀量詞），改成單行 pattern 後成功。
  - 猜錯的條目名回傳 Wikimedia 404 頁（`Dept._Q_(TV_series)`、`List_of_Slow_Horses_episodes`）或 redirect（`Blue_Lights` → `Blue Light`；`Bodyguard (TV series)`、`Ludwig (TV series)` 指向消歧義頁；`Time (British TV series)` 不存在），改用 Wikipedia API `action=query&redirects=1&prop=pageprops` 找到正確條目後重抽。
  - 一次 `List_of_Black_Mirror_episodes` 抽取回「Bad Gateway」（結果不明），縮減欄位後重試成功。
  - RT `/tv/vigil/s01` 導回首頁，改用 `/tv/vigil_2021/s01`。
- Groundlane `web_fetch`：Wikidata SPARQL 查 P345（IMDb ID），兩次查詢拿齊 20 個 ID。
- Exa `web_fetch_exa`：IMDb 標題頁 20/20（cache）。
- jina `read_url`：IMDb Parents Guide 20/20（不帶 key，回傳全頁；多數頁同時含 Certifications 區塊）。
- Tavily、linkup、Firecrawl：沒有用到。沒有使用台灣地區代理或任何繞過人機驗證的方法。
