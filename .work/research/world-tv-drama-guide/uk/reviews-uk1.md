# UK1 評價資料表：英劇｜犯罪、懸疑與驚悚 20 部（Metacritic／豆瓣／英文評論／台灣中文評論／分歧）

研究日期：2026-11-29。片單：`post-uk1-shows.txt`（20 部）。IMDb、RT、收視、Netflix 榜沿用 `candidates-ratings-viewing-buzz.md`，獎項與年度榜單沿用 `candidates-awards-critics.md`，PTT／LINE TODAY／台灣榜沿用 `candidates-fans-taiwan.md`，這裡不重抓，只在「分歧」欄引用並標「（ratings 檔）」「（awards 檔）」「（fans 檔）」。

## 來源與方法

| 欄位 | 來源 | 工具 | 狀態 |
|---|---|---|---|
| Metacritic S1 Metascore＋評論數 | `metacritic.com/tv/<slug>/season-1/`，抓 `Metascore N out of 100`、`Based on N Critic Reviews`；沒分數的再抓 `global-score-sentiment` 與 `title="Metascore …"` | Groundlane `web_extract`（render=never） | 20/20 read。**4 部 S1 沒有 Metascore**：遺骨懸案、天堂島疑雲、上層男孩（「Critic reviews are not available yet」）、浴血黑幫（只有 3 則，「Available after 4 critic reviews」）。**陷阱**：沒分數的頁面，第一個 `Metascore N out of 100` 會抓到頁面下方推薦區別部劇的分數（都是 96），必須用 `global-score-*` 欄位確認 |
| 豆瓣 S1 | 沒有直抓 `movie.douban.com/subject/`（Exa `web_fetch_exa` 回 `CRAWL_HTTP_403`；不繞過 sec.douban.com）。Exa 搜尋回傳的豆瓣頁面副本標 **cache**；豆列、百度摘要、評分聚合站（影哨 ysdb、lwlTV、片單志）標 **snippet**；中文媒體引述附媒體與日期 | Exa `web_search_exa` | 3 cache（藍光警報、守夜號、豺狼之日系列頁），其餘 17 部 snippet 或媒體引述 |
| 英文評論 | MC `critic-reviews/?season=season-1` 頁的外部連結（只抽 Guardian、Telegraph、Independent、Times、FT、Standard、BBC、NYT、Variety、THR、IndieWire、Vulture、RogerEbert、Decider 等）→ 讀原文；MC 列表沒有的用 Groundlane `web_search`（`site:theguardian.com`）找 | Groundlane `web_fetch`；The Arts Desk 改 jina `read_url` | **20/20 有讀到的署名評論**（read 7、partial 13；partial 都是輸出截斷，前段 3,000–4,500 字元，評價段落已讀到）。Telegraph 全部 402（TollBit），Times 是付費牆沒試 |
| 台灣中文評論 | 指定媒體（電影神搜、聯合報〈娛樂有評〉、500輯、鏡週刊、關鍵評論網、釀電影、VERSE、天下、報導者、風傳媒、方格子知名專欄）；找不到再列台灣部落格並標明 | Groundlane `web_search`（後段 `RATE_LIMITED`）、Exa `web_search_exa`；讀文用 Groundlane `web_fetch`，換日線、思想坦克用 Exa `web_fetch_exa`（換日線 Groundlane 被 browser-challenge 擋） | 見各條與文末統計 |

標記說明：**read** = 工具讀到頁面內文（全文或大半）；**read (Exa)** = Exa 抓到的全文副本；**partial** = 只讀到前段（輸出截斷或 Exa highlights）；**cache** = Exa 搜尋結果裡的豆瓣頁副本（快照日期不明）；**snippet** = 只看到搜尋摘要或聚合站數字，不算讀過、不能當評論用。

> **英文作者使用次數**（上限 4）：Lucy Mangan（Guardian）4 部＝混沌少年時、懸案解碼、分秒必爭、追密，**到上限**；Rebecca Nicholson（Guardian）2＝馴鹿寶貝、豺狼之日；John Crace（Guardian）2＝黑鏡、浴血黑幫；Phil Hogan（The Observer）2＝天堂島疑雲、上層男孩；其餘各 1：Sam Wollaston、Barbara Ellen（Observer）、Jasper Rees（The Arts Desk）、Sean O'Grady、Adam White、Nick Hilton、Ed Cumming、Amanda Whiting（以上 Independent）、Aramide Tinubu（Variety）、Jen Chaney（Vulture）。
>
> **英文媒體分布**：Guardian 9（含 1 篇未署名不採用）＋ Observer 3（都刊在 theguardian.com）、Independent 6、The Arts Desk 1、Variety 1、Vulture 1。**Guardian 系佔 12/20**，原因是 Telegraph 讀不到、Times 付費牆；寫作時可改用 MC 列表上已抽到但沒讀的 Telegraph／Times 標題當補充（只能當 snippet）。
>
> **台灣中文作者**：凱特C（聯合報〈娛樂有評〉）3 部＝懸案解碼、逝者不安息、不良姐妹；潘光中（電影神搜）1；其他各 1：香功堂主（釀電影）、劉沐恩（換日線）、張茵惠（思想坦克）、翁稷安（關鍵評論網）、丁肇九（關鍵評論網）、MB（VERSE）、膝關節（書評書目）、翁健偉（鏡週刊）、龍貓大王通信（電影神搜）、Philip（Punchline 娛樂重擊）、羊老賊（Savoir）。部落格（非媒體）：呂仁、小若、Pei's Film、Castle（方格子）。

---

## 1. Adolescence 混沌少年時（Netflix，2025）

1. **Metacritic S1**：**91**（29 則）。https://www.metacritic.com/tv/adolescence/season-1/ （read）
2. **豆瓣 S1**：**8.7–8.8**（人數不明）。開分 8.1（360 新聞 2025-03-18 摘要：「642人打分，分數則是8.1分」，snippet）→ 最高 8.8 → 回落 8.7（豆瓣劇評〈一个incel的诞生〉2025-04-12，https://movie.douban.com/review/16651412/ ，cache）。網易「追劇九號廳」〈Netflix2025年度十大高分片單〉2025-12-20 寫「豆瓣8.8」（https://www.163.com/dy/article/KH7G9VPP0553XS9Z.html ，snippet）。subject：36820950（取自劇評列表網址）。
3. **英文評論**：The Guardian，Lucy Mangan，2025-03-13，〈Adolescence review – the closest thing to TV perfection in decades〉。https://www.theguardian.com/tv-and-radio/2025/mar/13/adolescence-review-the-closest-thing-to-tv-perfection-in-decades （read；評全 4 集）
   - 摘要：她拿 1980 年代的《A Wanted Man》比，說這是她心中最接近「電視完美」的作品；一鏡到底的技術配上一整排得獎級演出；第三集心理師對談最驚人，第四集「略弱，但只是相對前面而言」。立場：強推。
   - 原文：「Adolescence is a deeply moving, deeply harrowing experience.」
4. **中文評論（台灣）**：釀電影，香功堂主，2025-03-24，〈《混沌少年時》：從個人悲劇到社會病灶的生存殘酷物語〉。https://filmaholic.tw/series/67e17c26fd89780001d04623/ （read；評四集）
   - 摘要：他逐集讀，認為殺人只是結果，真正的問題是同儕霸凌、學校體制、世代溝通失能；第三集心理師與傑米的對談是核心，還點出警衛等兩個「不起眼卻重要的男性角色」對照傑米的可能未來。立場：推。
   - 原文：「《混沌少年時》展現了戲劇的魅力來自紮實的劇本和演技，而非花俏的特效或爆破場面」（文章摘要欄）
   - 其他（snippet，沒讀）：天下《換日線》〈看完《混沌少年時》，你還記得那個死去的女孩嗎？〉2025-04-21（https://crossing.cw.com.tw/article/19813 ）；udn 閱讀〈《混沌少年時》影評：社會結構性失衡如何養出厭女殺意？〉2025-04-01（https://reading.udn.com/read/story/124409/8643799 ）。ELLE、VOGUE 是劇情解析／導流文，不算評論。
   - **建議正文用**：香功堂主（釀電影）。
5. **分歧**：**評論與收視都到頂，觀眾分數反而最低**。MC 91、RT 97%，但 RT Popcorn 只有 74%、IMDb 8.1（ratings 檔）；收視是 Netflix 英語劇史上 #2（142.6M）、Ofcom 2025 全英 #2（ratings 檔）；Emmy、金球、BAFTA 迷你劇全拿、Guardian 與 Independent 年度 #1（awards 檔）。豆瓣網易文也提到有人吐槽「又一次被評分騙了」、嫌一鏡到底炫技（snippet）。觀眾分歧集中在「說教」與形式，評審幾乎一致。

## 2. Baby Reindeer 馴鹿寶貝（Netflix，2024）

1. **Metacritic S1**：**88**（18 則）。https://www.metacritic.com/tv/baby-reindeer/season-1/ （read）
2. **豆瓣 S1**：**8.5**（**43,970** 人，豆列 2024-06-11 摘要，經百度搜尋結果轉錄，snippet）。開分 8.5、一度 8.6（奈飛推薦 2024-04-30，snippet）；豆瓣行動版 subject 摘要 8.5（https://m.douban.com/movie/subject/36151169/ ，snippet）。
3. **英文評論**：The Guardian，Rebecca Nicholson，2024-04-11，〈Baby Reindeer review – features the most chilling TV episode of the entire year〉。https://www.theguardian.com/tv-and-radio/2024/apr/11/netflix-baby-reindeer-review-features-the-most-chilling-tv-episode-of-the-entire-year （partial：前段約 4,500 字元；評全 7 集，她也看過 2019 年愛丁堡舞台版）
   - 摘要：拍得像恐怖片，壓力一路疊高；Gadd 沒有把舞台版的道德灰色地帶抹平，反而挖得更深；Jessica Gunning 的 Martha「真的很棒」。她也吐槽 Netflix 宣傳說它「仍然非常好笑」是行銷在開玩笑。立場：強推（但強調很壓抑）。
   - 原文：「This is a self-loathing horror that is relentlessly bleak.」
4. **中文評論（台灣）**：
   - 天下《換日線》「轉角的光影沙龍」專欄，劉沐恩，2024-05-16，〈《馴鹿寶貝》分析：看懂悲劇之下的「有毒同理」，以及結局真正寓意〉。https://crossing.cw.com.tw/article/18899 （read (Exa)；Groundlane 被擋）
     - 摘要：她用「有毒同理」解釋唐尼為何遲遲不報案：他在瑪莎身上投射了被性侵後的自己；結局酒保請他一杯酒，主客對調，是和解的可能。立場：推（議題分析）。
     - 原文：「在這樣相濡以沫的關係裡，『加害』與『被害』並沒有絕對。」
   - 思想坦克（Voicettank）張茵惠專欄，2024-09-23，〈我們必須談談《馴鹿寶貝》中顯而易見的問題〉。https://voicettank.org/20240923-1/ （read (Exa)）
     - 摘要：肯定演出與敘事，但質疑「真人實事」的倫理：瑪莎原型被網友肉搜，真正的加害者達里安卻沒人追究；讓受害者重演自身經歷是否道德。立場：有保留（倫理批評）。
     - 原文：「用自己的真實創傷來獲得關注，令《馴鹿寶貝》比起戲劇影集更接近『真人實境秀』或者『罪案紀錄片』」
   - **建議正文用**：劉沐恩（解讀）＋張茵惠（倫理異議）並列。思想坦克是政論平台，引用時可註明。
5. **分歧**：**評論、獎項、收視一致，分歧在倫理**。MC 88、RT 99%；Emmy 迷你劇、金球、Peabody、Independent 與 RT 2024 年度 #1（awards 檔）；Netflix 2024 上半年 #3、全球 2024 #1（ratings 檔）。觀眾面：IMDb 7.7、RT Popcorn 81%（ratings 檔、ysdb snippet），明顯低於評論；台灣 LINE TODAY 2024 追劇榜 #8、唯一歐美劇（fans 檔）。張茵惠點出的真人原型訴訟，是評論和觀眾都沒有反映在分數裡的爭議。

## 3. Black Mirror 黑鏡（Channel 4 → Netflix，2011–）

1. **Metacritic S1**：**89**（**只有 4 則**）。https://www.metacritic.com/tv/black-mirror/season-1/ （read）。頁面寫 S1 獲 2012 國際艾美獎迷你劇。MC 列表上的 4 則多是美國 2013 年 DirecTV 播出時的評論（Variety 2013），英國首播時的評論不在列。
2. **豆瓣 S1**：**9.4**（**460,497** 人，豆列「黑镜」2025-03-16 摘要，https://www.douban.com/doulist/161204751/ ，snippet）。電影FM 轉錄 9.4／279,167 人（較舊，snippet，未採用）。subject：7054120（Moovie 影牛轉錄）。
3. **英文評論**：The Guardian，John Crace，2011-12-04，〈TV review: Black Mirror; Mark Zuckerberg: Inside Facebook; and The Party's Over〉。https://www.theguardian.com/tv-and-radio/2011/dec/04/weekend-tv-highlights-black-mirror （read；**只評第 1 集〈國歌〉**，是合評專欄）
   - 摘要：他說這集與其說是科技反烏托邦，更像一流的政治諷刺；綁架公主的前提「很難相信」，但全劇當正劇演，Rory Kinnear 的首相既動人又好笑。立場：推。
   - 原文：「looked suspiciously like political satire – and a very superior one – rather than a sci-fi vision of technology's power to distort the world」
4. **中文評論（台灣）**：關鍵評論網，翁稷安，2017-12-26，〈當人手一面《黑鏡》之後〉。https://www.thenewslens.com/article/86238 （partial：Exa highlights 約大半篇）
   - 摘要：他稱《黑鏡》是當前最佳科幻影集，以 S1E1〈國歌〉為例說 Channel 4 時期「影像不夠精緻」卻留下經典；但 Netflix 第四季更易懂好看，也「漸漸失去了最初辛辣、憤世嫉俗的尖牙利爪」。立場：前兩季推、Netflix 時期有保留。（評的是第四季，S1 是對照。）
   - 原文：「新的《黑鏡》已成為另一項純粹感官消費的影像。」
   - 其他：方格子 希米露〈《黑鏡》上：控制就在雲端，隱私將成絕響〉2017-06-29（partial，個人沙龍）。
   - **建議正文用**：翁稷安（關鍵評論網），並說明他評的是 S4、S1 只當對照。
5. **分歧**：**S1 評審樣本極小、觀眾分數極高、後期季下滑**。MC S1 只有 4 則評論；豆瓣 S1 9.4、IMDb 全劇 8.7（ratings 檔）；S7 RT 只有 75%（ratings 檔）。翁稷安「Netflix 後失去尖牙」與豆瓣前兩季最高的走勢一致。獎項多給單集（〈Hang the DJ〉〈Bandersnatch〉提名 BAFTA 單劇）（awards 檔）。

## 4. Dept. Q 懸案解碼（Netflix，2025）

1. **Metacritic S1**：**69**（22 則）。https://www.metacritic.com/tv/dept-q/season-1/ （read）
2. **豆瓣 S1**：**8.5**（**39,459** 人，SubHD 轉錄，snippet）。騰訊新聞「豆瓣電影」帳號 2025-06-19 寫「豆瓣上觀看人數不足1萬人，但卻有8.5的高分」（https://view.inews.qq.com/a/20250619A067XN00 ，snippet）。subject：36392949。
3. **英文評論**：The Guardian，Lucy Mangan，2025-05-29，〈Dept. Q review – this excellent crime drama is a grimy, gothic treat〉。https://www.theguardian.com/tv-and-radio/2025/may/29/netflix-dept-q-review-this-excellent-detective-drama-is-a-grimy-gothic-treat （partial：前段約 4,500 字元，評價段已讀；評全 9 集）
   - 摘要：Matthew Goode 終於擺脫古裝貴族戲路，演一個「很糟的人、很糟的同事」；愛丁堡的花崗岩與哥德氛圍換掉北歐雪景很成功；節奏從容，有人會嫌慢，但角色優先的寫法「豐厚地回報最初的耐心」。立場：強推。
   - 原文：「It is all fantastically well, and rigorously, done.」
4. **中文評論（台灣）**：聯合報〈娛樂有評〉，凱特C，2025-09-21，〈冷峻色調裡的低語：《懸案解碼》非解謎遊戲，而是療傷之旅〉。https://stars.udn.com/star/story/10093/9016624 （partial：Exa highlights 約大半篇）
   - 摘要：她說本劇的吸引力不在兇手揭露，而在「傾聽」：留白場景累積壓力、讓「無聲」本身成為線索；Q 部門是把不合群者逐出體制的嘲諷，反而讓這些人看見被塵封的事件。也提醒習慣快節奏的人會覺得冗長。立場：推。
   - 原文：「導演將焦點放在『傾聽』而非『解謎』，因此懸案成為探索人心與傷口的切入口。」
   - 其他：udn 女子漾「職場讀書人」〈傲慢、自大又有PTSD 看難搞警探如何面對自己的恐懼偵破懸案〉2025-06-15（partial，部落客專欄）；電影神搜〈劇情與結局解析〉2025-06-10（partial，解析文、無署名，不算評論）。
   - **建議正文用**：凱特C（娛樂有評）。
5. **分歧**：**評論普通、觀眾很高**。MC 69 是本表第三低，RT 88%；但 RT Popcorn 90%、IMDb 8.1（ratings 檔）、豆瓣 8.5，PTT 心得串正評約 20、負評 1（fans 檔）。評論與觀眾的共同保留都是「慢」（Mangan、凱特C 都提到），差別在評論把慢扣分、觀眾買單。年度榜只進 RT2025 #7、Guardian #38（awards 檔）。

## 5. Unforgotten 遺骨懸案（ITV，2015–）

1. **Metacritic S1**：**沒有 Metascore**（tbd，「Critic reviews are not available yet」，0 則）。https://www.metacritic.com/tv/unforgotten/season-1/ （read；注意頁面上的「96」是推薦區別部劇的分數）
2. **豆瓣 S1**：**8.3**（約 **1.0 萬**人，片單志轉錄，https://www.cinepd.com/work/bukeyiwang-diyiji-2015/ ，snippet；看片狂人轉錄 9,902 人，snippet）。豆瓣譯名《不可遗忘》。豆瓣短評摘要有「最后一集烂尾了」（snippet）。
3. **英文評論**：The Arts Desk，Jasper Rees，2015-10-09，〈Unforgotten, ITV〉（副標 Nicola Walker and Sanjeev Bhaskar lead stellar cast into the murky criminal past）。https://theartsdesk.com/tv/unforgotten-itv （read，jina；**只評第 1 集**；3/5）。清單外媒體。
   - 摘要：卡司陣容本身就是品質保證；警探線反而是「輕鬆調劑」，其餘角色像一部野心很大的國情劇被栓在一部稱職的犯罪劇旁邊。立場：中性偏正。
   - 原文：「it felt as if a vastly ambitious state-of-the-nation drama about church, education, health, social mobility and the generation gap had been bolted onto the side of a competent crime drama.」
   - 補充：The Guardian 2015-10-09〈Unforgotten review – magnificent cast, dodgy dialogue〉（https://www.theguardian.com/tv-and-radio/2015/oct/09/unforgotten-review-nicola-walker-sanjeev-bhaskar ，read，**頁面署名為「Guardian staff reporter」，不算署名評論**）：嫌台詞不像真警察，「I could not care less」。Telegraph〈Unforgotten, episode 1, review: 'strong storytelling'〉在搜尋結果裡（snippet，402 讀不到）。
4. **中文評論（台灣）**：**找不到指定媒體的專評**。只有方格子個人文章〈惡意長存善行枯槁《遺骨懸案(Unforgotten)》第1季〉（https://vocus.cc/article/6b058d6ffd89780001ab7e00 ，snippet，作者未讀到）。
   - **建議正文用**：無；如要引用只能標「方格子讀者心得」。
5. **分歧**：**英國收視長紅、評論起步冷淡**。首播評論只有 3/5 和 Guardian 的負評，MC 至今沒有 S1 分數、RT S1 73%（RT 頁，cache）；但 RT Popcorn 89%、IMDb 8.4，S6E1 是 Barb 2025 年度 #10（8.1M）（ratings 檔），BAFTA 劇集 2022 提名（awards 檔）。台灣只在 PTT BBC 推薦串出現（fans 檔）。是「看完才會愛上」的長壽劇，S1 評論不代表系列評價。

## 6. Blue Lights 藍光警報（BBC One，2023–）

1. **Metacritic S1**：**82**（**6 則**）。https://www.metacritic.com/tv/blue-lights/season-1/ （read）
2. **豆瓣 S1**：**8.4**（**2,029** 人）。Exa 快取的豆瓣行動版 subject 頁（https://m.douban.com/movie/subject/35419419/ ，cache；豆瓣譯名《警之光》，又名欄寫「蓝光警报(台)」）。豆列 2025-11-17 摘要為 8.4／3,073 人（snippet，較新）。
3. **英文評論**：The Independent，Sean O'Grady，2023-03-28，〈Blue Lights review: A tiresome look at policing in Northern Ireland〉。https://www.the-independent.com/arts-entertainment/tv/reviews/blue-lights-review-northern-ireland-b2309227.html （read；看來只評首集）
   - 摘要：**這是負評**。他說角色不是可惡就是可悲，三個實習警察笨到讓人不想支持；但肯定編劇抓到北愛警務的疲憊感。立場：負評。
   - 原文：「the problem with BBC One’s Blue Lights is that there’s no one to really root for.」
   - 補充：MC 列表上的 The Guardian 2023-03-27〈Blue Lights review – don’t sleep on this fantastically tense Belfast cop show〉是正評（snippet，沒讀）。Guardian 2025-10-14 另有〈‘The best cop show’: Blue Lights just gets better with every single episode〉（snippet）。
4. **中文評論（台灣）**：**找不到**。搜尋只有 DramaQueen 劇頁（簡介，不算評論）與百度百科。
   - **建議正文用**：無。
5. **分歧**：**首播評論分裂、之後越評越高**。S1 MC 只有 6 則、O'Grady 嫌「tiresome」，Guardian 卻叫大家「別錯過」；之後 BAFTA 劇集 2025 得獎、RTS 與 BPG 2026 得獎，Guardian 年度榜 2023 #7、2025 #5，RT2025 #3（awards 檔）。收視面沒有大數字（ratings 檔只有 IMDb 8.2）。台灣只有 S3 上架，PTT 推薦串提到 2 次（fans 檔）。正文用 O'Grady 要說明是少數派。

## 7. Slow Horses 外放特務組（Apple TV+，2022–；英美合拍）

1. **Metacritic S1**：**78**（22 則）。https://www.metacritic.com/tv/slow-horses/season-1/ （read）
2. **豆瓣 S1**：**8.7**（**88,529** 人，豆列「流人系列」摘要，https://www.douban.com/doulist/157154327/ ，snippet）。豆瓣譯名《流人》。9900 論壇 2022-12-26 轉載文寫「第一季豆瓣8.5，第二季豆瓣9.2」（snippet，較早數字）。subject：34890017。
3. **英文評論**：The Independent，Adam White，2022-04-01，〈Slow Horses review: Gary Oldman spy series is brilliant, grumpy and very British〉。https://www.the-independent.com/arts-entertainment/tv/reviews/slow-horses-review-apple-tv-b2048270.html （read；首播日評論，未說明看了幾集）
   - 摘要：拿同週的《月光騎士》對比，說本劇才是「英國到骨子裡」的倫敦：人人悲慘、街道髒、濾鏡像慈善二手店受潮的平裝書；恐怖分子情節有點過時，但 Oldman 與 Kristin Scott Thomas 的組合撐住全劇。立場：推。
   - 原文：「Unexpectedly, it all meshes well: the show never veers too far into levity as to overpower the drama, and vice versa.」
4. **中文評論（台灣）**：VERSE，MB，2025-10-08，〈《外放特務組》第五季開播：從米克赫倫原著到Apple TV影集，描寫一群失敗者間諜的黑色幽默〉。https://www.verse.com.tw/article/apple-tv-slow-horses （read (Exa)；圖片來源 Apple TV）
   - 摘要：把原著與影集放進勒卡雷之後的英國間諜文學脈絡，說赫倫寫的是「後冷戰的困惑」，Slough House 是衰老帝國的寓言，蘭姆是「冷戰遺緒的幽靈」。立場：推。**注意**：文章配合第五季開播、圖片由平台提供，偏導讀，不是單季劇評。
   - 原文：「在一個充滿謊言與失敗的世界裡……那些不在權力競技場中，帶著誠實、人性與幽默前行的人，也許才是最後的英雄。」
   - 其他：STYLE TC〈影爆點〉菜記士多 2022-09-08〈奧斯卡影帝蓋瑞·歐德曼首度主演影集《外放特務組》〉（partial，介紹文性質）；女子漾、TVBS、自由時報是新聞稿，不算評論。
   - **建議正文用**：MB（VERSE），並說明是導讀文。
5. **分歧**：**評審與觀眾一致高，但台灣「好評、少人看」**。MC S1 78 偏保守，RT 95–97%；Emmy 劇情類連三年提名、金球兩次提名，Guardian、RT、Telegraph 年度榜多次入榜（awards 檔，13 個來源）。台灣 PTT 心得串 20 篇，但有人說「可惜平台的關係，看的人好少」（fans 檔）；FlixPatrol Apple TV 台灣 #1 在榜 926 天（fans 檔）。

## 8. The Day of the Jackal 豺狼之日（Sky／Peacock，2024；英美合拍）

1. **Metacritic S1**：**72**（28 則）。https://www.metacritic.com/tv/the-day-of-the-jackal/season-1/ （read）
2. **豆瓣 S1**：**8.8**（**192,734** 人）。Exa 快取的豆瓣系列頁（https://movie.douban.com/series/EC44DVKOI ，cache）。播出期間 8.4（騰訊 2024-11-23）→ 8.5（澎湃 2024-12-10）→ 8.6（騰訊 2024-12-24 完結時）（皆 snippet）。豆瓣譯名《豺狼的日子》。
3. **英文評論**：The Guardian，Rebecca Nicholson，2024-11-07，〈The Day of the Jackal review – Eddie Redmayne’s remake is hold-your-breath exciting〉。https://www.theguardian.com/tv-and-radio/2024/nov/07/the-day-of-the-jackal-review-eddie-redmayne-remake （partial：前段約 3,000 字元；**根據前 5 集寫成**；4/5 星取自 Guardian 評論列表摘要，snippet）
   - 摘要：開場 Redmayne 卸下偽裝那場戲「令人印象深刻、冷血，又有點蠢」，正好概括全劇；把 1971 年原著搬到暗網與國際政治的現代；一口氣看完前五集會覺得零件有點太多。立場：推。
   - 原文：「The scene is impressive, chilling and just a little bit silly – a neat summary of how the drama itself will unfold.」
4. **中文評論（台灣）**：書評書目（新匯流出版），膝關節（筆名），2025-02-03，〈《豺狼之日》：創意狙擊手法，嘆為觀止的高明佈局〉。https://www.twrbooks.com.tw/article_detail/337 （read (Exa)）
   - 摘要：最愛 Redmayne 的陰柔氣質與冷酷佈局的反差，狙擊與特製槍械細節過癮；直言不能接受 Lashana Lynch 的角色「行為邏輯過於冷血，且演技缺乏讓觀眾共情角度」；欣賞編導對歐陸新右派的批判角度。立場：推（對女主有保留）。
   - 原文：「本作光是欣賞艾迪瑞德曼的沈穩狙擊與時尚學分就夠滿足」
   - 其他：香港石琪〈神探智擒職業殺手〉2025-01-22（Lite News，read (Exa)，**香港**，不算台灣）；方格子 子穎〈觀影筆記〉2024-12-12（partial，個人沙龍）。
   - **建議正文用**：膝關節（書評書目），註明是筆名。書評書目不在指定名單，但是台灣署名評論。
5. **分歧**：**觀眾與中文圈遠比評論熱**。MC 72、RT 85%、Popcorn 77%；但豆瓣 8.8（近 20 萬人）、IMDb 8.1（ratings 檔）。金球劇情類提名、Variety Tinubu 年度 #4、Independent 2024 #10（awards 檔）。中文圈爭議集中在女主角：膝關節不接受、澎湃〈影史經典殺手的墮落〉更直接說改編「大大的失敗」（read (Exa)，中國）。台灣 PTT 年度最佳推文 2（fans 檔）。

## 9. Fool Me Once 逝者不安息（Netflix，2024）

1. **Metacritic S1**：**55**（**4 則**）。https://www.metacritic.com/tv/fool-me-once/season-1/ （read）。**本表最低分**。
2. **豆瓣 S1**：**6.5**（人數不明）。加西網轉載〈第一集就很上頭，網飛的大爆款太狗血了！〉2025-10-17 寫「豆瓣6.5，但真的別被分數騙了」（https://www.westca.com/News/article/sid=1147520/ ，snippet）。北美省錢快報 2024-11-19 也列「評分：6.5」（snippet，未註明平台）。豆瓣譯名《骗我一次》。
3. **英文評論**：The Independent，Nick Hilton，2024-01-01，〈Fool Me Once review: Your tolerance for this show will hinge entirely on your ability to switch off your brain〉。https://www.the-independent.com/arts-entertainment/tv/reviews/fool-me-once-netflix-michelle-keegan-b2468329.html （partial：前段約 3,500 字元）
   - 摘要：**負評**。他說這劇最適合「背景追劇」，邊做家事邊看；情節有軍方吹哨者、癲癇警探、陳年自殺案，荒謬到難以形容；Michelle Keegan 稱職但劇本沒給她挑戰。立場：負評。
   - 原文：「It’s hard to oversell how convoluted and implausible Fool Me Once really is.」
4. **中文評論（台灣）**：聯合報〈娛樂有評〉，凱特C，2024-01-20，〈《逝者不安息》／謀殺案解謎還要抗心魔 你能深信親眼所見的一切嗎？〉。https://stars.udn.com/star/story/10093/7720508 （read (Exa)）
   - 摘要：說哈蘭科本的故事總能給兇手合理動機，透過多條敘事線放線索，最後收成一個圓；本作「雖稱不上最優異」，但節奏明快、每集結尾丟新謎團；收視證明兩者合作「已找到了勝利方程式」。立場：中性偏推。
   - 原文：「儘管哈蘭科本系列影集的故事走向都頗為雷同，但……再度證明了這兩者間的合作已找到了勝利方程式。」
   - 其他：Netflix追劇筆記本 2024-01-02（部落格，給 6.5/10）；品嘗日常（電商部落格推薦文，不算評論）。
   - **建議正文用**：凱特C（娛樂有評）。
5. **分歧**：**本表「評論最低、收視最高」的極端案例**。MC 55（4 則）、豆瓣 6.5、Independent 負評；但 Netflix 2024 上半年 #1（107.5M）、英國 Netflix 開播週史上最高（37.1M）、Ofcom 2024 全英 #5、Nielsen 美國週榜 #1（ratings 檔）。獎項與年度榜 0（awards 檔沒有這部）。台灣 2024 年 1 月三個抽樣週都沒進 Netflix 台灣榜（fans 檔），在台熱度遠低於英美。

## 10. Death in Paradise 天堂島疑雲（BBC One，2011–）

1. **Metacritic S1**：**沒有 Metascore**（tbd，0 則）。https://www.metacritic.com/tv/death-in-paradise/season-1/ （read）
2. **豆瓣 S1**：**8.4**（**4,332** 人，迷你影視轉錄，snippet）；4K 影視小站寫 8.5（snippet）。subject：6804960（取自劇評列表網址，https://movie.douban.com/subject/6804960/reviews ，cache，12 篇劇評）。
3. **英文評論**：The Observer（刊於 theguardian.com「Rewind TV」），Phil Hogan，2011-10-29，〈Rewind TV: Death in Paradise; The Slap; Frozen Planet; Spooks – review〉。https://www.theguardian.com/tv-and-radio/2011/oct/30/death-in-paradise-the-slap （partial：前段約 3,500 字元；**只評第 1 集**）
   - 摘要：首集「決心不讓人驚訝」：異國小島、密室、富裕嫌犯；Ben Miller 演的克洛伊登警探很有說服力，文化刻板印象互相摩擦產生溫和笑料；「I Shot the Sheriff」鈴聲揭兇手那段很妙。立場：溫和正評。
   - 原文：「It was an enjoyable opener, with enough crispness and wit in the writing and storytelling」
4. **中文評論（台灣）**：**找不到指定媒體的專評**。替代：呂仁茶社話推理，呂仁（台灣推理作家，個人網站），2013-10-07，〈2011年電視劇《天堂島疑雲》〉。https://lueren.tw/p-1029258843/ （read (Exa)）
   - 摘要：用「暴風雨山莊」解釋本劇：小島沒有鑑識設備，把現代科學「隔在外面」，讓古典神探回來；逐集列出第一季八個詭計。立場：強推（古典推理迷角度）。
   - 原文：「古典神探的幽靈在這裡被召喚出來」
   - **建議正文用**：呂仁，註明是推理作家的個人站，不是媒體。
5. **分歧**：**評論界幾乎無視、英國觀眾長年捧場**。MC 至今沒有 S1 分數、RT S1 67%（6 篇，迷你影視轉錄，snippet）；但 BBC 2023 劇集 #2（28 天 8.3M）、BARB 2023 #8、Ofcom 2025 與 2026 第一季都在前十（ratings 檔）；零獎項（awards 檔沒有）。中文維基「類型」段落轉述評論說它「平庸無奇」（snippet）。台灣只有 S14–S15，PTT 推薦串 1 次（fans 檔）。

## 11. Luther 路德探長（BBC One，2010–2019）

1. **Metacritic S1**：**83**（11 則）。https://www.metacritic.com/tv/luther/season-1/ （read）。MC 列表是美國 BBC America 播出時的 Variety、THR 評論。
2. **豆瓣 S1**：**8.1**（人數不明；影哨 ysdb 與 Moovie 影牛轉錄，snippet）。subject：3871785。
3. **英文評論**：The Guardian，Sam Wollaston，2010-05-05，〈Luther and The Boats That Built Britain〉。https://www.theguardian.com/tv-and-radio/2010/may/05/luther-boats-built-britain-review （partial：前段約 3,000 字元；**只評第 1 集**；頁面作者欄是「Guardian staff reporter」，署名在導言「Sam Wollaston doesn't believe in the cop…」）
   - 摘要：拿「打哈欠測試」嘲笑辦案邏輯；Elba 演得熱情，但他不相信 Luther 這個角色，也不相信天才殺手 Alice。立場：有保留。
   - 原文：「Luther is not bad, but nor is it The Wire. It's an above-average cop show」
4. **中文評論（台灣）**：鏡週刊〈追劇指南〉，翁健偉（主播：智偉），2017-02-24，〈【追劇指南】《路瑟督察》 過勞人抓邊緣人〉。https://www.mirrormedia.mg/story/20170223inf001 （read (Exa)）
   - 摘要：說路瑟本人就是警界邊緣人，用不被體制認同的手法維繫體制運作，所以「案子破了，觀眾卻不會有大快人心的感受」；第一集逃過制裁的 Alice 成了他的守護神兼粉絲。立場：推。（寫的是全系列，推薦型專欄。）
   - 原文：「我們只是目睹了一個被壓抑的靈魂，制止了另外一個被扭曲的靈魂。」
   - 其他：電影神搜 艾米希莉〈《路德探長：落日之殤》〉2023-03-16 評的是 Netflix 電影，不是影集。
   - **建議正文用**：翁健偉（鏡週刊），註明是「追劇指南」推薦型專欄。
5. **分歧**：**英國首播評論保留、美國評論與觀眾較高**。Wollaston 不買單，但 MC 83（美國評論）、RT S1 91%／91%（RT 頁，cache）、IMDb 8.4（ratings 檔）；BBC 2021 百大劇 #95（awards 檔）。鏡週刊文中寫 Elba 以本劇得艾美獎（未查證，不採用）。台灣 PTT BBC First 串有人說「一定要看」（fans 檔）。2023 年 Netflix 電影版評價兩極（電影神搜），不要和影集混用。

## 12. Ludwig 謎探路德維希（BBC One，2024–）

1. **Metacritic S1**：**78**（20 則）。https://www.metacritic.com/tv/ludwig/season-1/ （read）
2. **豆瓣 S1**：**8.7**（人數不明；影哨 ysdb、lwlTV 轉錄，snippet）。什麼值得買 2026-10-19〈翠鳥剛收官、路德維希跌到7.1…〉寫「第一季豆瓣8.7、IMDb 8.1；第二季……豆瓣開分只有7.1」（https://post.smzdm.com/p/ad7mzk8p/ ，snippet）；lwlTV 現值 S2 6.7（snippet）。subject：36419921。
3. **英文評論**：The Observer（刊於 theguardian.com「The week in TV」），Barbara Ellen，2024-09-29，〈The week in TV: Ludwig; Celebrity SAS: Who Dares Wins; …〉。https://www.theguardian.com/tv-and-radio/2024/sep/29/the-week-in-tv-ludwig-celebrity-sas-who-dares-wins-apples-never-fall-surviving-october-7-small-town-big-riot-review （read，Ludwig 段落全文；看了多集）
   - 摘要：喜劇推理很容易兩頭不到岸；前提很荒謬、每集小謎題很基本，但越看越喜歡，結尾主線謎團「啪地卡進位」；過度強調解謎大師主題。立場：溫和推。
   - 原文：「However, the more episodes I watched, the more I liked it.」
4. **中文評論（台灣）**：**找不到**。Exa 只找到豆瓣（中國）劇評。
   - **建議正文用**：無。
5. **分歧**：**S1 各方好評，S2 斷崖**。S1 MC 78、RT 97%、Popcorn 87%（ratings 檔），國際艾美獎喜劇 2025 得獎、BAFTA 喜劇提名（awards 檔），豆瓣 8.7；S2（2026）豆瓣開分 7.1、現值 6.7（snippet），什麼值得買文說爭議在「冒充哥哥的偷感沒了、支線太多」。台灣 candidates-fans 檔沒有本劇。寫作只推 S1。

## 13. Time 分秒必爭（BBC One，2021–；選集劇）

1. **Metacritic S1**：**82**（**7 則**）。https://www.metacritic.com/tv/time/season-1/ （read）。頁面把三季合在同一條目；S1 是 Sean Bean／Stephen Graham，S3 是 David Tennant。台灣只有 S3。
2. **豆瓣 S1**：**8.2**（**1,816** 人，百度百科「大眾評分」表，統計截止 2023-12-11，snippet）；影哨、Moovie 轉錄 8.1（snippet）。豆瓣譯名《警与囚》。subject：35205166。
3. **英文評論**：The Guardian，Lucy Mangan，2021-06-06，〈Time review – Sean Bean and Stephen Graham astound in enraging prison drama〉。https://www.theguardian.com/tv-and-radio/2021/jun/06/time-review-sean-bean-and-stephen-graham-astound-in-enraging-prison-drama （partial：前段約 3,500 字元；文中提到後面集數，評全 3 集）
   - 摘要：入監登記時「我寫你是聖公會」「不，比較算是不虔誠的天主教徒」一句，就展現 McGovern 的心理洞察；Graham 演的獄警是「普通人被放在極端壓力下」；第一集難熬，但有足夠光點讓人不別過頭。立場：強推。
   - 原文：「a series about the inhumanity of the penal system which lays bare Jimmy McGovern’s genius」（導言）
4. **中文評論（台灣）**：**找不到指定媒體的專評**。鏡週刊 2021-08-17〈西恩賓在獄中見澆熱水霸凌〉（read (Exa)）署名「娛樂組」、配 myVideo 上架，是宣傳新聞，不算評論。替代：小若生活漫旅，小若，2021-06-24，〈英劇《分秒必爭》：獄警與囚犯的危險監獄生活？〉（https://stillcarol.tw/time-bbc/ ，read (Exa)，個人部落格）：說故事讓人窒息「卻忍不住想看完，還引發省思後勁」。
   - **建議正文用**：無指定媒體；部落格只能標明後引用。
5. **分歧**：**評審一致、觀眾面很小**。BAFTA 迷你劇 2022 得獎、BPG 2024（S2）得獎、Guardian 2021 #7（awards 檔）；MC 只有 7 則、IMDb 8.2（34K）、豆瓣不到 2,000 人（ratings 檔、snippet）。是「得獎多、看的人少」的典型；台灣只上 S3，S1 的評論和得獎都不直接對應台灣能看的那一季。

## 14. The Gentlemen 紳士追殺令（Netflix，2024–）

1. **Metacritic S1**：**66**（27 則）。https://www.metacritic.com/tv/the-gentlemen/season-1/ （read）
2. **豆瓣 S1**：**8.1**（**20,906** 人，百度百科「大眾評分」，統計截止 2024-08-29，snippet）。南方周末〈鬼才出手，爽到顫抖〉2024-04-06 寫「豆瓣8.1、IMDb8.3」（https://www.infzm.com/contents/268488 ，snippet）。影哨現值 8.2（snippet）。
3. **英文評論**：Variety，Aramide Tinubu，2024-03-05，〈'The Gentlemen' TV Series Review: Guy Ritchie Spinoff Is A Thrill〉。https://variety.com/2024/tv/reviews/the-gentlemen-tv-series-review-guy-ritchie-1235926558/ （partial：前段約 3,000 字元）
   - 摘要：不用看過電影；Theo James 像全劇的「正經人」，在一片混亂中保持禪定，隨後變得陰沉，這是它成功的原因。立場：強推。
   - 原文：「is a brilliant show about legacy, family and the thrills of self-discovery.」
4. **中文評論（台灣）**：
   - 關鍵評論網，丁肇九，2024-03-23，〈Netflix影集《紳士追殺令》：重新拾回「狀況逐漸母湯」初衷，我等這樣的蓋瑞奇好久了〉。https://www.thenewslens.com/article/200353 （read (Exa)）
     - 摘要：說蓋瑞奇故事的核心是「狀況逐漸母湯」，影集幾乎每集都比電影版好看；唯一弱點是男主角說服力不足；也惋惜「小人物走狗運」的同情不見了。立場：強推（「接近滿分」）。
     - 原文：「影集版的《紳士追殺令》幾乎每一集都比電影版要好看」
   - 電影神搜，潘光中，2024-03-13，〈【劇評】Netflix《紳士追殺令》影集版：在「精緻」與「潦草」間來回擺盪，完全體蓋瑞奇還是沒回來〉。https://news.agentm.tw/275502/ （read (Exa)）
     - 摘要：卡司、配樂、混剪都到位，但「僅僅是前兩集曇花一現的錯覺」；前七集拖沓、第八集「三場說話戲就把事情給說完了」，結局倉促。立場：負評偏保留。
     - 原文：「兩集過後，大家看到的就是近來欲振乏力、怎麼拍怎麼垮的他。」
   - **建議正文用**：丁肇九（推）＋潘光中（不推）並列，台灣劇評正好分裂。
5. **分歧**：**評論中下、觀眾與收視很高，台灣劇評兩極**。MC 66 是本表第二低，RT 75–81%；但 IMDb 8.1（219K）、Netflix 2024 上半年 #4（75.9M）、Ofcom 2024 全英 #10、Google UK 2024 #3（ratings 檔）；只有金球喜劇提名（awards 檔）。Netflix 台灣週榜 2024-03-17 #3（fans 檔）。Variety Tinubu 叫好、丁肇九「接近滿分」、潘光中「完全體沒回來」，分歧點都在後半段收尾。

## 15. Bodyguard 內政保鑣（BBC One，2018）

1. **Metacritic S1**：**79**（12 則）。https://www.metacritic.com/tv/bodyguard/season-1/ （read）。MC 列表全是美國 Netflix 上架時的評論（Variety、IndieWire、LA Times、Vulture、THR）。
2. **豆瓣 S1**：**8.5**（**96,706** 人，百度搜尋結果轉錄 subject 頁，snippet）。開播時曾漲到 8.7（壹讀 2018-09-12，snippet）。豆瓣譯名《贴身保镖》。subject：27163287。
3. **英文評論**：Vulture，Jen Chaney，2018-10-24，〈Bodyguard Is Now on Netflix, So Prepare for a Nail-Biting Binge〉。https://www.vulture.com/2018/10/bodyguard-netflix-review.html （partial：前段約 3,000 字元）
   - 摘要：開場火車上的炸彈談判就說明它為何在英國爆紅，像巔峰期的《24》《Homeland》；也有同樣毛病：職場關係必然變性關係、每十分鐘換一個內鬼嫌疑、穆斯林角色被框成恐怖分子。立場：推（有保留）。
   - 原文：「gripping, nerve-rattling, can’t-look-away television」
4. **中文評論（台灣）**：
   - Punchline 娛樂重擊，Philip，2019-01-11，〈英劇《內政保鑣》：緊湊逼人的政治驚悚短跑〉。https://punchline.asia/archives/52125 （read (Exa)）
     - 摘要：延續 Mercurio《重責在肩》的陽剛快節奏與審問戲；Keeley Hawes 是全劇最大優勢；但後半「明顯後繼乏力，多數時候得依賴機器神和巧合」，Madden 拿金球「有些勉強」。立場：有保留的推。
     - 原文：「在其水準最高的段落，《內政保鑣》是近年最緊張刺激、最具爆發力、最引人入勝的影集之一」
   - Savoir，羊老賊，2024-03-01，〈恐懼迎面而來，真相並未在場：《內政保鏢》〉。https://www.savoirtw.org/article/4665 （read (Exa)）：以監視器為隱喻談資訊碎片化與認知偏差（議題評析）。
   - **建議正文用**：Philip（Punchline）。兩家都不在指定名單，但都是台灣署名評論。
5. **分歧**：**收視爆表、評論中上**。BARB 2018 #5（14.34M），BBC 十年來收視最高新劇（ratings 檔、壹讀 snippet）；Emmy、金球、BAFTA 劇集提名、Guardian 2018 #3（awards 檔）；但 MC 79。Chaney 與 Philip 都點出同一個問題：後半靠巧合與套路。台灣是 licensed-old（2018），PTT 有「短而精緻的英劇」好雷（fans 檔）。

## 16. Peaky Blinders 浴血黑幫（BBC Two → One，2013–2022）

1. **Metacritic S1**：**沒有 Metascore**（tbd，**只有 3 則**，「Available after 4 critic reviews」）。https://www.metacritic.com/tv/peaky-blinders/season-1/ （read）
2. **豆瓣 S1**：**9.1**（**146,388** 人，豆列 2025-12-06 摘要，https://www.douban.com/doulist/163023879/ ，snippet）。百度百科表格 9.1／115,096 人（統計 2024-02-03，snippet）。subject：11577091（取自分集頁網址，該頁快取 9.1／134,382 人，cache）。
3. **英文評論**：The Guardian，John Crace，2013-09-13，〈Peaky Blinders; The Guilty – TV review〉。https://www.theguardian.com/tv-and-radio/2013/sep/13/peaky-blinders-tv-review （read，本劇段落全文；**只評第 1 集**）
   - 摘要：說首集像西部片，伯明罕是「荒野西部」；好看，但比較像肥皂劇式的熱鬧，而不是正劇；每個細節都風格化到極致，反而失去可信度與威脅感，角色像卡通。立場：有保留（「值得撐下去」）。
   - 原文：「It was, however, undeniably entertaining, though more as a soap romp than a drama」
4. **中文評論（台灣）**：電影神搜，龍貓大王通信，2022-08-12，〈你追了嗎？神劇《浴血黑幫》魅力大解析：它太帥、太酷、讓人夢想成為 20 世紀初的英倫黑道〉。https://news.agentm.tw/231860/ （partial：Exa highlights 前半）
   - 摘要：從造型、Peaky Blinder 字義、湯瑪斯的雙面性格解釋它為何全球爆紅；說第一集的湯瑪斯「看來已經是個教父」。立場：強推。**注意**：文中寫「我們要向還不認識《浴血黑幫》的台灣觀眾……業配這部」，可能是玩笑也可能是真的合作稿，**疑似業配**，引用前要確認。
   - 其他：方格子「黑咖啡聊美劇」Castle，2017-02-07，〈《浴血黑幫》第一季影評：家族一心，無堅不摧〉（https://vocus.cc/article/5a1219a1eceaed97b402658e ，read (Exa)，有編輯與責任編輯，評 S1）。
   - **建議正文用**：Castle（方格子，S1 專評、非業配）；龍貓大王通信要先確認是否業配。
5. **分歧**：**首播評論冷淡、口碑與觀眾封神**。S1 只有 3 則 MC 評論、Crace 嫌像卡通；但豆瓣 S1 9.1（14 萬人）、IMDb 8.7（801K，本表最高票數）（ratings 檔）；BAFTA 劇集 2018 得獎（S4）、NYT 2026 #43（awards 檔）。台灣 PTT 請推薦英劇串 4 次（fans 檔）。是「後勁型」劇，S1 評論不能代表系列。

## 17. Top Boy 上層男孩（Channel 4 2011–13 → Netflix 2019–23）

1. **Metacritic S1**：**沒有 Metascore**（tbd，0 則）。https://www.metacritic.com/tv/top-boy/season-1/ （read）。全劇頁顯示 **86**（Universal Acclaim），季列表數字順序沒有逐一對應，S4／S5 約 83／88（read，對應未確認）。頁面註明 Netflix 把前兩季改名《Top Boy: Summerhouse》。
2. **豆瓣 S1**：**7.8–7.9**（人數極少：看片狂人轉錄 7.9／211 人，snippet）。Netflix中文網 2024-01-09 寫「豆瓣評分（4季）：7.8、8.2、8.6、7.9」（snippet，季數對應不明，可能是 Netflix 版編號）。
3. **英文評論**：The Observer（theguardian.com「Rewind TV」），Phil Hogan，2011-11-06，〈Rewind TV: Top Boy; Louis Theroux: America's Most Dangerous Pets; Misfits – review〉。https://www.theguardian.com/tv-and-radio/2011/nov/06/top-boy-louis-theroux-misfits （partial：前段約 3,500 字元；評整季 4 集）
   - 摘要：開播前大家都在問它會不會像《火線》；看起來有真實感，年輕演員「驚人地好」，但社區太和善、警察幾乎不見，太小心不去評判。立場：有保留。
   - 原文：「Top Boy was often compelling in its twists and turns, and its cast of young talent was eerily good, but it seemed too careful not to judge」
4. **中文評論（台灣）**：**找不到**。史塔夫科技 2023-09-02 是最終季新聞稿（不算評論）。
   - **建議正文用**：無。
5. **分歧**：**原版小眾、Netflix 版才拿獎**。S1 MC 沒有分數、RT S1 100%（8 篇）、Popcorn 86%（RT 頁，cache）；Netflix 復活後 BAFTA 劇集 2024 得獎、Guardian 2019／2022／2023 年度榜（awards 檔），Netflix 2023 下半年 26M、Google UK 2023 #5（ratings 檔）。豆瓣與台灣討論都很少（fans 檔沒有台灣訊號）。正文要說明「S1」在 Netflix 上叫 Summerhouse。

## 18. Vigil 守夜號（BBC One，2021–）

1. **Metacritic S1**：**83**（**5 則**）。https://www.metacritic.com/tv/vigil/season-1/ （read）
2. **豆瓣 S1**：**8.1**（**34,593** 人）。Exa 快取的豆瓣行動版 subject 頁（https://m.douban.com/movie/subject/34953711/ ，cache；豆瓣譯名《不眠》，又名欄有「守夜号」）。
3. **英文評論**：The Independent，Ed Cumming，2021-08-29，〈Vigil review: Line of Das Booty shows why everything should be set on a submarine〉。https://www.the-independent.com/arts-entertainment/tv/reviews/vigil-bbc-review-b1910027.html （partial：前段約 3,500 字元；首播夜評論，應是首集）
   - 摘要：潛艇是幽閉又陰鬱的好場景，戲稱「Line of Das Booty」；Tom Edge 的劇本節奏明快，潛艇像太空船，Paterson Joseph 演的艦長最好。立場：推。
   - 原文：「Vigil has everything it needs.」
   - 補充：MC 列表上 The Times〈Vigil review: this subpar ocean drama made my heart sink〉是負評（snippet，付費牆沒讀）。
4. **中文評論（台灣）**：**找不到指定媒體的專評**。替代：Pei's Film，Pei，2022-03-07，〈英國BBC懸疑影集《守夜號》充滿驚喜的潛艇殺人事件〉（https://peisfilm.com/vigil/ ，read (Exa)，個人部落格）：喜歡由小到大的推進，嫌文戲沉悶、有不合理處。
   - **建議正文用**：無指定媒體；部落格需標明。
5. **分歧**：**評論與觀眾都分裂**。MC 83 只有 5 則，Independent 正評、Times 負評；RT 66%、Popcorn 55%、IMDb 7.4（影哨 ysdb 轉錄，snippet）偏低；但國際艾美劇集 2022 得獎、BAFTA 提名（awards 檔），BBC 劇集首播收視紀錄常被拿來比（ratings 檔 Night Manager 列）。豆瓣 8.1 比英美觀眾高。

## 19. Chloe 追密（BBC One／Prime Video，2022）

1. **Metacritic S1**：**86**（13 則）。https://www.metacritic.com/tv/chloe/season-1/ （read）
2. **豆瓣**：**7.4**（**1,559** 人，百度百科轉錄，snippet）；影哨、Moovie 寫 7.3（snippet）。豆瓣譯名《克洛伊的完美生活》。subject：35439846。
3. **英文評論**：The Guardian，Lucy Mangan，2022-02-06，〈Chloe review – Erin Doherty is outstanding in this social media thriller〉。https://www.theguardian.com/tv-and-radio/2022/feb/06/chloe-review-erin-doherty-is-outstanding-in-this-social-media-thriller （partial：前段約 3,500 字元）
   - 摘要：一部「凶猛、新鮮的類謀殺推理」，劇本與節奏一樣犀利；Erin Doherty 撐起所有線索；Alice Seabright 有《性愛自修室》的輕快。立場：強推。
   - 原文：「you have an absolute feast of a show」
4. **中文評論（台灣）**：**找不到**。Exa 只回傳英國論壇與 Hello! 報導。
   - **建議正文用**：無。
5. **分歧**：**評論很高、觀眾很冷，結局是爭議點**。MC 86、Guardian 導言說「沒有一個錯音」；但豆瓣 7.4（本表第二低）、IMDb 6.7（影哨 snippet）。Hello! 2022-02-22 整理觀眾抱怨開放式結局「浪費六小時」（read (Exa)）。獎項只有 RTS 提名、Guardian 2022 #50（awards 檔）。台灣只在 PTT 請推薦英劇串出現 1 次（fans 檔）。

## 20. Bad Sisters 不良姐妹（Apple TV+，2022–；愛爾蘭背景、英美合拍）

1. **Metacritic S1**：**79**（22 則）。https://www.metacritic.com/tv/bad-sisters/season-1/ （read）
2. **豆瓣 S1**：**8.4**（人數不明；影哨、lwlTV 轉錄，snippet）。百度摘要另有「豆瓣 8.5分」（2025-03-15 轉載文，snippet）。豆瓣譯名《坏姐妹》。
3. **英文評論**：The Independent，Amanda Whiting，2022-08-19，〈Bad Sisters review: Sharon Horgan’s dark, bonkers comedy will have you rooting for a clan of murderous women〉。https://www.the-independent.com/arts-entertainment/tv/reviews/bad-sisters-review-sharon-horgan-apple-tv-b2146919.html （partial：前段約 3,000 字元）
   - 摘要：改編自比利時《Clan》，但真正的樂趣是 Horgan 的劇本和五姐妹的演出；John-Paul 壞到讓人不惋惜；拿 Horgan 的《Motherland》對照，說這部談的是取代健康界線的手足羈絆。立場：推。
   - 原文：「the Garveys are so enchantingly charismatic together that it’s impossible not to root for them, even when the game is homicide.」
   - 補充：Guardian Lucy Mangan 2022-08-19 也是強推（partial，Exa highlights），但 Mangan 已用滿 4 部，不採用。
4. **中文評論（台灣）**：聯合報〈娛樂有評〉，凱特C，2022-11-21，〈《不良姊妹》／以黑色幽默探究情感操控、手足羈絆〉。https://stars.udn.com/star/story/10093/6776617 （partial：Exa highlights 大半）
   - 摘要：她把 John-Paul 讀成「情感操控」型的加害者，不是肢體暴力，而是先給鞭子再給糖；姐妹時而同心、時而互咬，劇名的「不良」反而襯托真摯。立場：推。
   - 原文：「這起家庭悲劇嚴格說來不算慘案，它反倒讓人重獲自由。」
   - **建議正文用**：凱特C（娛樂有評）。
5. **分歧**：**評論與獎項高、觀眾分數掉**。BAFTA 劇集 2023 得獎、RT2024 #3（S2）、Guardian 2022 #20（awards 檔）；S1 RT 100%，但 Popcorn 66%（lwlTV 轉錄，snippet）、IMDb 8.2（ratings 檔）。台灣只在 LINE TODAY 2024 打光團片單出現（fans 檔）。觀眾分數低的原因沒有查到來源，不推論。

---

## 總表

| # | 劇 | Metacritic S1（評論數） | 豆瓣 S1（人數）／標記 | 英文評論（作者，立場） | 台灣中文評論（作者） |
|---|---|---|---|---|---|
| 1 | 混沌少年時 | 91（29） | 8.7–8.8（不明）cache＋snippet | Guardian（Mangan，強推） | 釀電影 香功堂主 |
| 2 | 馴鹿寶貝 | 88（18） | 8.5（43,970）snippet | Guardian（Nicholson，強推） | 換日線 劉沐恩／思想坦克 張茵惠 |
| 3 | 黑鏡 | 89（4） | 9.4（460,497）snippet | Guardian（Crace，推，只評 E1） | 關鍵評論網 翁稷安（評 S4，partial） |
| 4 | 懸案解碼 | 69（22） | 8.5（39,459）snippet | Guardian（Mangan，強推） | 娛樂有評 凱特C（partial） |
| 5 | 遺骨懸案 | tbd（0） | 8.3（約 1 萬）snippet | The Arts Desk（Rees，3/5，只評 E1） | ⚠ 找不到（方格子，snippet） |
| 6 | 藍光警報 | 82（6） | 8.4（2,029）cache | Independent（O'Grady，**負評**） | ⚠ 找不到 |
| 7 | 外放特務組 | 78（22） | 8.7（88,529）snippet | Independent（White，推） | VERSE MB（導讀文） |
| 8 | 豺狼之日 | 72（28） | 8.8（192,734）cache | Guardian（Nicholson，推，前 5 集） | 書評書目 膝關節（筆名） |
| 9 | 逝者不安息 | 55（4） | 6.5（不明）snippet | Independent（Hilton，**負評**） | 娛樂有評 凱特C |
| 10 | 天堂島疑雲 | tbd（0） | 8.4（4,332）snippet | Observer（Hogan，正評，只評 E1） | ⚠ 無媒體（呂仁 個人站） |
| 11 | 路德探長 | 83（11） | 8.1（不明）snippet | Guardian（Wollaston，保留，只評 E1） | 鏡週刊 翁健偉（追劇指南） |
| 12 | 謎探路德維希 | 78（20） | 8.7（不明）snippet | Observer（Ellen，溫和推） | ⚠ 找不到 |
| 13 | 分秒必爭 | 82（7） | 8.2（1,816）snippet | Guardian（Mangan，強推） | ⚠ 無媒體（小若 部落格） |
| 14 | 紳士追殺令 | 66（27） | 8.1（20,906）snippet | Variety（Tinubu，強推） | 關鍵評論網 丁肇九／電影神搜 潘光中 |
| 15 | 內政保鑣 | 79（12） | 8.5（96,706）snippet | Vulture（Chaney，推有保留） | Punchline Philip／Savoir 羊老賊 |
| 16 | 浴血黑幫 | tbd（3） | 9.1（146,388）snippet | Guardian（Crace，保留，只評 E1） | 方格子 Castle／電影神搜 龍貓大王通信（⚠ 疑似業配） |
| 17 | 上層男孩 | tbd（0；全劇 86） | 7.8–7.9（211）snippet | Observer（Hogan，保留） | ⚠ 找不到 |
| 18 | 守夜號 | 83（5） | 8.1（34,593）cache | Independent（Cumming，推） | ⚠ 無媒體（Pei's Film 部落格） |
| 19 | 追密 | 86（13） | 7.4（1,559）snippet | Guardian（Mangan，強推） | ⚠ 找不到 |
| 20 | 不良姐妹 | 79（22） | 8.4（不明）snippet | Independent（Whiting，推） | 娛樂有評 凱特C（partial） |

## 重點分歧（給寫作參考）

1. **評論低、收視高**：《逝者不安息》（MC 55、豆瓣 6.5 vs Netflix 2024 上半年 #1、英國開播週紀錄）、《紳士追殺令》（MC 66 vs Netflix 2024 上半年 #4）、《天堂島疑雲》（無 MC 分數、零獎項 vs 英國年年前十）。
2. **評論高、觀眾冷**：《追密》（MC 86 vs 豆瓣 7.4、IMDb 6.7）、《混沌少年時》（RT 97% vs Popcorn 74%）、《不良姐妹》（RT S1 100% vs Popcorn 66%，snippet）。
3. **首播評論冷淡、事後封神**：《浴血黑幫》（Crace「像卡通」→ 豆瓣 9.1、IMDb 8.7）、《遺骨懸案》（3/5、Guardian 負評 → 英國收視前十、BAFTA 提名）、《藍光警報》（O'Grady「tiresome」→ BAFTA 劇集得獎）。
4. **後期崩盤**：《謎探路德維希》S2 豆瓣 8.7 → 7.1／6.7；《黑鏡》S7 RT 75%、翁稷安說 Netflix 後「失去尖牙」。
5. **中文圈比英美熱**：《豺狼之日》（豆瓣 8.8／19 萬人 vs MC 72、Popcorn 77%）、《守夜號》（豆瓣 8.1 vs RT Popcorn 55%）。
6. **台灣劇評本身分裂**：《紳士追殺令》丁肇九「接近滿分」vs 潘光中「完全體沒回來」；《馴鹿寶貝》劉沐恩解讀 vs 張茵惠倫理批評。
7. **MC 樣本太小**：黑鏡 4、逝者不安息 4、守夜號 5、藍光警報 6、分秒必爭 7 則；長壽英劇（遺骨懸案、天堂島疑雲、上層男孩、浴血黑幫）S1 根本沒有 Metascore。寫作不要單用 MC 比較老英劇。

## 缺口

1. **台灣指定媒體專評**：找到 13 部（含方格子專欄 Castle、書評書目、Punchline 這類非名單但署名的台灣媒體）。**7 部找不到指定媒體專評**：遺骨懸案、藍光警報、天堂島疑雲（只有呂仁個人站）、謎探路德維希、分秒必爭（只有部落格）、上層男孩、守夜號（只有部落格）、追密。其中**完全找不到任何台灣評論**的是：藍光警報、謎探路德維希、上層男孩、追密。
2. **疑似業配**：電影神搜〈《浴血黑幫》魅力大解析〉自稱「業配」，未確認。VERSE《外放特務組》文配合新季開播、圖片由平台提供，偏導讀。
3. **非評論已排除**：鏡週刊《分秒必爭》（娛樂組宣傳新聞）、女子漾／TVBS／自由時報《外放特務組》（新聞稿）、ELLE／VOGUE《混沌少年時》（解析／導流）、電影神搜《懸案解碼》結局解析（無署名）、史塔夫科技《上層男孩》（新聞稿）、品嘗日常《逝者不安息》（電商推薦文）。
4. **英文評論多根據首集或前幾集**：黑鏡（E1）、遺骨懸案（E1）、天堂島疑雲（E1）、路德探長（E1）、浴血黑幫（E1）、藍光警報（看來是 E1）、守夜號（首播夜）、豺狼之日（前 5 集）。2010–2015 年的英國 TV 評論多是首播隔天的日報專欄，這是結構性限制。
5. **Guardian 系集中**：12/20 來自 theguardian.com（含 Observer 3）。Telegraph 全部 402（TollBit），Times 付費牆，FT、Evening Standard、BBC Culture 這輪沒有讀到可用的 S1 評論（Standard 的分秒必爭、守夜號評論有連結，snippet，沒讀）。
6. **豆瓣**：只有 3 部是 cache（藍光警報、守夜號、豺狼之日），其餘 17 部是 snippet 或中文媒體引述；人數不明的有：混沌少年時、逝者不安息、路德探長、謎探路德維希、不良姐妹。上層男孩 S1 只有約 211 人評分、季數編號與 Netflix 版可能錯位。
7. **Unforgotten 2015 Guardian 評論**頁面沒有署名（「Guardian staff reporter」），Luther 2010 也是，但後者導言寫明 Sam Wollaston，所以採用。

## 工具降級紀錄（toolDegradation）

- Metacritic：Groundlane `web_extract`（render=never）20/20 成功；critic-reviews 頁 `/tv/<slug>/critic-reviews/?season=season-1` 抽外部連結 17 部成功（TBD 的 4 部沒抽）。
- 豆瓣：Exa `web_fetch_exa` 直抓 subject 回 `CRAWL_HTTP_403`，改 Exa `web_search_exa` 取快取頁與豆列摘要；沒有繞過 sec.douban.com。
- 英文評論：Groundlane `web_fetch` 讀 Guardian、Independent、Variety、Vulture 成功；Telegraph 402（TollBit，Black Mirror 2011 一篇實測）；RogerEbert 回 `browser-challenge`（豺狼之日），改用 Guardian；The Arts Desk 的 Groundlane 抽取只剩側欄，改 jina `read_url` 成功。
- 中文評論：Groundlane `web_search`（serpapi／keenable／browserbase）前段可用，domain 限定參數沒有生效，後段 4 次 `RATE_LIMITED`；**Tavily `tavily_search` 回 432（方案額度用完）**，沒有用到；改 Exa `web_search_exa` 為主力。換日線 Groundlane `browser-challenge` → Exa `web_fetch_exa` 成功；思想坦克 Exa 成功。
- 沒有使用 Firecrawl、cloudflare、linkup；終端機 curl 沒有用。沒有使用盜版站的評論內容（看片狂人、迷你影視等只拿來當豆瓣數字的 snippet 線索）。
