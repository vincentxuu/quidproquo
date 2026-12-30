# UK2 評價資料表：英劇｜喜劇、愛情、奇幻與時代 16 部（Metacritic／豆瓣／英文評論／台灣中文評論／分歧）

研究日期：2026-11-29。片單：`post-uk2-shows.txt`（16 部）。IMDb、Netflix 榜、BARB、Google 年度搜尋沿用 `candidates-ratings-viewing-buzz.md`；獎項與年度榜單沿用 `candidates-awards-critics.md`；PTT／Dcard／LINE TODAY 沿用 `candidates-fans-taiwan.md`，這裡不重抓，只在「分歧」欄引用並標「（ratings 檔）」「（awards 檔）」「（fans 檔）」。

## 來源與方法

| 欄位 | 來源 | 工具 | 狀態 |
|---|---|---|---|
| Metacritic 第 1 季 Metascore＋評論數 | `metacritic.com/tv/<slug>/season-1/`，抓 `aria-label="Metascore N out of 100" data-testid="global-score-value-wrapper"` 和 `Based on N Critic Reviews` | Groundlane `web_extract`（render=never）；slug 不確定的先用站內搜尋 `metacritic.com/search/<詞>/?category=1` | 16/16 read。**15 部有分數；《北愛少女》第 1 季是 tbd**（頁面寫「Critic reviews are not available yet」，只有第 3 季有 87 分／5 則）。超時空奇俠同時列 2005 版第 1 季與 2024 版第 1、2 季 |
| 豆瓣第 1 季 | 豆瓣頁沒有直抓，沒有繞過 sec.douban.com。用 Exa 索引內的 m.douban subject 頁快取（**cache**）；其餘用豆列、百度摘要、聚合站或新聞引述（**snippet**，附日期） | Exa `web_search_exa`、`web_fetch_exa` | **3 cache**（超時空奇俠 2024、宿敵、珍的不一樣）、**13 snippet** |
| 英文評論 | 署名評論，讀全文或大半；英媒優先 | Groundlane `web_search`（keenable／browserbase）找網址；Groundlane `web_fetch` 讀 Guardian、BBC Culture、THR；Exa `web_fetch_exa` 讀 Telegraph、Evening Standard | **16/16 read**（Rivals、Normal People 輸出截斷在後段，仍讀到大半） |
| 台灣中文評論 | 電影神搜、聯合報〈娛樂有評〉、關鍵評論網、天下獨立評論、釀電影、女人迷、ETtoday 等；找不到指定媒體時列方格子／痞客邦／個人站並標明 | Exa `web_search_exa`（Groundlane `web_search` 加 domains 參數時回 `PROVIDER_UNAVAILABLE`，改用 Exa）；讀文用 Groundlane `web_fetch`，天下獨立評論、關鍵評論網被 Groundlane 擋（browser-challenge）改用 Exa `web_fetch_exa` | 見各條與總表 |

標記說明：**read** = 工具讀到頁面內文（全文或大半）；**read (Exa)** = Exa 抓到的全文副本或搜尋回傳的完整內文；**partial** = 只讀到前段（付費牆或擷取截斷）；**cache** = Exa 快取的豆瓣頁（非即時、快照日不明）；**snippet** = 只看到搜尋摘要，不算讀過、不當評論用。

> **Metacritic slug 陷阱**：`/tv/one-day/` 不存在，要用 `/tv/one-day-2024/`；《去X的世界末日》是 `/tv/the-end-of-the-fing-world/`（不是 `f-ing`）；超時空奇俠 `/tv/doctor-who/` 是 2005 版，Disney+ 合作版是 `/tv/doctor-who-2024/`。`/tv/rivals/season-1/` 經頁面內文確認是 2024 Disney+ 版（Tennant、Disney、2024）。
>
> **《北愛少女》Metacritic 陷阱**：第 1 季頁面上的「Metascore 97」是側欄推薦其他劇的分數，不是本劇。本劇第 1、2 季都是 tbd。

> **英文媒體與作者使用次數（建議正文用）**：
> - **The Guardian 9 部**：Lucy Mangan 4（性愛自修室、王冠、黑暗元素、好預兆）＝**到上限**；Sam Wollaston 2（去X的世界末日、梅爾羅斯）；Chitra Ramaswamy（真愛挑日子）、Rebecca Nicholson（戀愛修課）、Jack Seale（健力士王朝）各 1。
> - The Telegraph 2：Ed Power（北愛少女）、Anita Singh（生命轉彎那一天）。
> - Evening Standard 2：Martin Robinson（超時空奇俠 2024）、Emma Loffhagen（珍的不一樣）。
> - BBC Culture 2：Clare Thorp（宿敵）、Sarah Hughes（正常人）。
> - The Hollywood Reporter 1：Keith Uhlich（最後的王國）。
> - **集中情形**：Guardian 佔 9/16，偏重。每部都另有讀到網址的替代（Variety、NYT、Vulture、Irish Times、Radio Times 等，見各條「備用」），若要分散可換。
>
> **台灣中文評論作者（照實寫）**：台灣媒體署名評論（寬鬆算法，含 ETtoday、女人迷、JUKSY、共誌）只有 7 部，見總表下方說明；3 部完全找不到。作者都只出現 1 次，沒有集中問題。跨檔提醒：胡芩、凱特C 也出現在 `tw/reviews-tw1.md`；艾米希莉 Amesily 已用於 `us/reviews-post2a.md`（雷普利），本檔不建議再用她。

---

## 1. One Day 真愛挑日子（Netflix，2024，迷你劇 14 集）

1. **Metacritic S1**：**76**（23 則）。https://www.metacritic.com/tv/one-day-2024/season-1/ （read）
2. **豆瓣**：**8.1**（人數不明）。奈飛推薦〈2024年Netflix精選21部好劇推薦〉2024-04-24 寫「豆瓣評分：8.1」（https://www.naifeituijian.com/front/article/tw/1998/viewArticle ，snippet）；影哨豆瓣插件頁寫 8.4（https://www.ysdb.cc/titles/1240101 ，snippet，聚合站、日期不明）。豆瓣譯名《一天》，subject ID 35684027（取自 Exa 快取的短評頁網址 https://movie.douban.com/subject/35684027/comments?status=P ，cache，頁面只有短評，沒有分數）。盜版站轉錄的 8.1／1,240 人未採用。
3. **英文評論**：The Guardian，Chitra Ramaswamy，2024-02-06，〈One Day review – a flawless romcom you'll fall for, hard〉。https://www.theguardian.com/tv-and-radio/2024/feb/06/one-day-review-a-flawless-romcom-youll-fall-for-hard-ambika-mod-leo-woodall （read；評全 14 集）
   - 摘要：她說這個前提「不該成立」，但限定劇的格式正適合一年只寫一天的結構；配角、年代細節、配樂都好，Ambika Mod 是驚喜。她也坦白一個保留：那個年代「白人男孩不會喜歡棕色皮膚女孩」，前幾集避談 Emma 的種族讓她出戲，但看下去還是愛上。立場：強推（附族裔設定的保留）。
   - 原文：「Because we now have the hot 2020s version. And this one’s a keeper.」
   - 備用（網址已取得，未讀）：Variety 2024-02-06、Vanity Fair、The Spectator〈Evocative and immaculate〉。
4. **中文評論（台灣）**：
   - 關鍵評論網〈TNL+ 影劇〉，胡芩（爾思出版共同創辦人），2024-02-17，〈Netflix《真愛挑日子》影集版：跟安海瑟薇電影版是同一個故事，但對現代女性來說可能有些過時〉。https://www.thenewslens.com/article/198880 （partial (Exa)：TNL+ 只讀到前半）
     - 摘要：她看過原著和電影，認為影集更適合細述每一年的轉變，但細節變多反而讓她對劇情起疑；讀到的段落開始談「90 年代年輕人的生存危機」，結論沒讀到。立場：有保留。
     - 原文：「在影集中看到比較多的細節，反而讓我對劇情產生了一些懷疑。」
   - 聯合報〈娛樂有評〉，凱特C，2024-03-02，〈《真愛挑日子》影集版／重新演繹愛情經典 比電影版情感細膩也更虐〉。https://stars.udn.com/star/story/10093/7802976 （read）
     - 摘要：兩位主角少了明星光環但毫不遜色；每集隔一年的寫法讓相遇、分離有更多時間鋪陳。立場：推。
     - 原文：「影集版更深刻地刻畫了艾瑪和達斯特相處的點滴」
   - 電影神搜，艾米希莉 Amesily，2024-02-19，〈【劇評】Netflix《真愛挑日子》：完美重現令人動心又同時心碎的愛情經典〉。https://news.agentm.tw/273943/ （read，後段輸出截斷）。立場：強推，拿《正常人》比。原文：「得以更縝密、精細刻鏤達斯特與艾瑪刻骨銘心的雋永愛戀。」
   - 釀電影，Kristin，2023-07-13，〈以前種種譬如昨日死，再看《真愛挑日子》〉（https://filmaholic.tw/films/64af6811fd897800011084cd/ ，snippet；評的是 2011 年電影，不是影集，不用）。
   - **建議正文用**：胡芩（有保留）＋凱特C（推）。艾米希莉已用於美劇篇，避開。
5. **分歧**：**評論、觀眾、收視都高，爭議在族裔選角**。IMDb 8.0（69K）、Netflix 2024 上半年 #10（39.4M 次觀看）、Google UK 2024 搜尋 #4（ratings 檔）；BAFTA 2025 迷你劇提名、Guardian 2024 年度 #3（awards 檔）；台灣只在 LINE TODAY 2024 歐美劇列表第 15 項（fans 檔）。MC 76 是「普遍好評、沒有滿分」。Guardian 的 Ramaswamy 和台灣的胡芩都提出同類保留（年代與族裔／性別觀念），PTT 討論串也有人先挑女主角膚色（fans 檔外，PTT EAseries 2024-02-09，snippet）。

## 2. Heartstopper 戀愛修課（Netflix，2022–2024）

1. **Metacritic S1**：**85**（9 則）。https://www.metacritic.com/tv/heartstopper/season-1/ （read）
2. **豆瓣 S1**：**8.9**（**107,402** 人）。百度搜尋摘要轉錄 subject 頁「豆瓣评分 8.9 107402 人评价」（snippet，日期不明）。豆瓣影評 2022-06-23 寫「目前豆瓣评分8.9」（https://m.douban.com/movie/review/14470672/ ，snippet）；Netflix中文网 2024-01-09 寫 S1 9.0、S2 8.9（snippet）。豆瓣譯名《心跳漏一拍》，subject ID 未取得。
3. **英文評論**：The Guardian，Rebecca Nicholson，2022-04-22，〈Heartstopper review – possibly the loveliest show on TV〉。https://www.theguardian.com/tv-and-radio/2022/apr/22/heartstopper-review-alice-oseman-netflix-tv-drama （read；評全 8 集）
   - 摘要：甜到近乎復古，像 Byker Grove／Grange Hill 年代的青少年劇，但角色對性向光譜的理解很成熟，Olivia Colman 演開明的媽媽；她自認「老憤青」不是目標觀眾，看完仍理解它的魅力。立場：推（自承不是目標觀眾）。
   - 原文：「It is unutterably sweet and wholesome, and by the end of its zippy eight episodes, it leaves the sensation of being on the receiving end of a solid hug.」
   - 備用：Decider 2022-04-15、THR 2022-04-22、Radio Times（〈for young viewers only〉）。
4. **中文評論（台灣）**：**沒有找到指定媒體的署名專評**。找到的：
   - 陳樂融自選輯（作家、作詞人陳樂融的個人站），2022-05-16，〈[劇評]《戀愛修課》：台劇、泰劇都有類似甜度的同志劇〉。https://fc.iwant-in.net/?p=39063 （read；個人站，非指定媒體）
     - 摘要：他認為情節「差不多就是偷看了台灣20年前偶像劇的水平」，RT 100% 有點太扯；攝影好、畫面美，但難說喜歡。立場：**反方**。
     - 原文：「《戀愛修課》攝影好，畫面美，可以輕鬆看完，但實在難說特別喜歡。」
   - 方格子，Allison 喵啾啾（沙龍「啾。影評」），2022-11-03，〈【影評】《戀愛修課》第一季：關於出櫃的自由〉。https://vocus.cc/article/63614497fd89780001795449 （read (Exa)；個人專欄）。立場：推。原文：「《戀愛修課》對於當代青少年 LGBTQ+ 的身影有著細膩的刻畫」
   - 入迷 Physical Obsession，2022-05-19，〈【劇評】《戀愛修課》用糖霜包裝性平教育仍待努力的殘酷現況…〉（https://physicalobsession.com/heartstopper-s1/ ，read (Exa)；**署名只有「編輯部」**）。
   - 迷誠品，2022-06-10（https://meet.eslite.com/tw/tc/article/202206080013 ，read (Exa)；**誠品內容中心撰文、文末導購原著書**，算平台導流，不算評論）。
   - **建議正文用**：陳樂融（反方，標明是個人站）＋ Allison 喵啾啾（推，標明方格子）。兩篇都不是指定媒體，正文要寫清楚。
5. **分歧**：**評論與觀眾一致偏甜，台灣有明確反方**。IMDb 8.5（96K）、Netflix 2023 下半年 24M（ratings 檔）；Guardian 2022 年度 #28（awards 檔，獎項訊號弱）；PTT 請推薦英劇 1、Dcard 2022 推薦串約 3、LINE TODAY 2024 片單（fans 檔）。MC 85 只有 9 則評論，樣本小。陳樂融與 Nicholson 都說「甜」，差別在一個覺得是缺點、一個覺得是療癒。

## 3. Sex Education 性愛自修室（Netflix，2019–2023）

1. **Metacritic S1**：**79**（19 則）。https://www.metacritic.com/tv/sex-education/season-1/ （read）
2. **豆瓣 S1**：**9.2**（**330,838** 人，豆列「影片」2026-03-01 摘要）。https://www.douban.com/doulist/163602526/ （snippet）。OBPAI 2026-08-06 整理豆瓣「電視劇 Top250」片單，列第 46、9.2／332,304 人（https://obpai.com/blog/tv-shows-tier-list ，snippet）。subject ID 未取得。
3. **英文評論**：The Guardian，Lucy Mangan，2019-01-11，〈Sex Education review – a horny teen comedy … and so much more〉。https://www.theguardian.com/tv-and-radio/2019/jan/11/sex-education-review-netflix-asa-butterfield-gillian-anderson （read；內文只談第 1 集情節，未說看了幾集）
   - 摘要：每個角色都可能是刻板丑角，但在 Laurie Nunn「immaculately, densely written」的劇本裡都不是；像 Catastrophe 一樣隨時讓人笑出聲又鼻酸；特別點名 Ncuti Gatwa。立場：強推。
   - 原文：「I know it’s early but if there’s a better, sweeter, punchier comedy this year then, for sure, 2019 is on Viagra too.」
   - 備用：NYT 2019-01-09、RogerEbert、THR、Vox、EW（作者未讀到，read 摘要段）。
4. **中文評論（台灣）**：
   - ETtoday 星光雲，彭紹宇（自由影評人），2019-02-14，〈《性愛自修室》劇評：這才是我們需要的性教育〉。https://star.ettoday.net/news/1377787 （read；評 S1）。ETtoday 不在名單內，但是台灣媒體、署名。
     - 摘要：尺度大膽卻不模糊焦點，用個案帶出性向、自我認同、家庭；最後連到台灣 2018 公投後的性平教育處境。立場：推。
     - 原文：「我們要的不只是這樣一間「性愛診療室」，而是一套真正成熟且涵蓋任何面向的「Sex Education」（性教育）。」
   - 釀電影，張婉兒（台灣影評人協會會員），2020-02-26，〈《性愛自修室》第二季：超越「性愛」的野心續篇〉。https://filmaholic.tw/films/5e55dbb2fd897800015407df/ （read (Exa)；**評 S2**）
     - 摘要：S2 延續 S1 的成功公式與角色翻轉，女性觀點更強；但敘事套路重複、議題「字典式的羅列」。立場：有保留的推。
     - 原文：「這齣劇雖以「性愛」為糖衣，其野心卻遠不僅止於此。」
   - Savoir，林期遠，2020-02-12，〈靈與肉的共振，愛與性的難題：《性愛自修室》第二季〉（https://www.savoirtw.org/article/3065 ，read (Exa)；評 S2）。
   - GQ Taiwan〈第 4 季…4 大槽點〉2023-10-12（CY，snippet 層級，評最終季，不用）。
   - **建議正文用**：彭紹宇（S1）＋張婉兒（S2，指定媒體）。
5. **分歧**：**開局最強、最終季口碑下滑**。IMDb 8.2（407K）、Parrot UK 2023 前十（ratings 檔）；國際艾美喜劇 2022 得獎、Guardian 2019 #14／2020 #36（awards 檔）；PTT、Dcard 推薦串都有（fans 檔）。豆瓣 S1 9.2／33 萬人，是本表豆瓣人數第二多。台灣端 GQ 列「4 大槽點」、港媒 Harper's Bazaar 評 S2「水準大大下降」（snippet），和 S1 的一致好評形成落差，寫作時可建議「S1–S2 為主」（編輯判斷）。

## 4. Derry Girls 北愛少女（Channel 4，2018–2022）

1. **Metacritic S1**：**tbd**（第 1 季頁面「Critic reviews are not available yet」）。https://www.metacritic.com/tv/derry-girls/season-1/ （read）。第 2 季也是 tbd；**第 3 季 87（5 則）**，https://www.metacritic.com/tv/derry-girls/season-3/ （read）。美國評論界是第 3 季才大量評。
2. **豆瓣 S1**：**8.3–8.4**（人數不明）。影牛 Moovie 轉錄 subject 頁 8.4（https://moovie.c2v2.com/movie/27622945 ，snippet；subject ID **27622945**）；百度摘要轉錄 8.3（snippet）；影哨插件 8.4（snippet）。360 娛樂 2024-07-17 寫「第一季在豆瓣上已經有高達12萬的剧迷评分，且分数稳定在9.1」（snippet），與其他來源衝突，**未採用**。
3. **英文評論**：The Telegraph，Ed Power，2018-01-04，〈Derry Girls, episode 1 review: as much a black comedy about the Troubles as a teenage nostalgia fest〉。https://www.telegraph.co.uk/tv/2018/01/04/derry-girls-episode-1-review-much-black-comedy-troubles-teenage/ （read (Exa)；**只評第 1 集**）
   - 摘要：比起動亂時代的黑色喜劇，首集更像 90 年代懷舊；炸彈威脅被當成塞車抱怨，很真實；McGee 前作 London Irish 失敗，這次寫家鄉就穩了；唯一失手是英國表弟 James 的廁所梗。立場：推（有小保留）。
   - 原文：「Derry Girls was messy, irreverent and given to wild mood swings – just like the teenagers whose growing pains it brought so endearingly to life.」
   - 備用：Guardian 2018-01-19〈Daft, profane and absolutely brilliant: Derry Girls is the funniest thing on TV〉、i〈a female Inbetweeners〉、Radio Times。
4. **中文評論（台灣）**：
   - 電影神搜，龍貓大王通信（筆名），2022-10-14，〈【劇評】《北愛少女》第三季終季：依舊低級爆笑又動人，北爛少女的 90 年代最終告別依舊完美〉。https://news.agentm.tw/237632/ （read；**評 S3**）
     - 摘要：麥基半自傳地寫 90 年代德里少女的苦與樂，台灣經歷過解嚴前後的觀眾會更有感；第三季把結局放在 1998 年耶穌受難日協議公投，嘻笑中有告別。立場：強推。
     - 原文：「第三季仍然是能讓北愛鄉親為之驕傲的「北愛之光」。」
   - 關鍵評論網，新婚少婦（記者、網誌作者），2020-06-09，〈這個時勢煲什麼劇：北愛神劇《Derry Girls》〉。https://www.thenewslens.com/article/136241 （read (Exa)；用語「七國咁亂」「煲劇」，作者應是香港寫手，**不算台灣作者**）。原文：「劇中的黑色幽默來自現實中人們不會說、不敢說、不能說的真實想法，卻在戲裡被大伙理直氣壯地說了出來。」
   - **建議正文用**：龍貓大王通信（說明評的是終季）。
5. **分歧**：**英國獎項滿貫、美國評論晚到、台灣討論少**。BAFTA 喜劇 2023 得獎、RTS 2019／2023 得獎、國際艾美 2023 喜劇、Guardian 2018 #6（awards 檔，7 類訊號，本表獎項最多之一）；IMDb 8.5（81K）（ratings 檔）；PTT 請推薦英劇 1、Dcard 1（fans 檔）。Metacritic 前兩季沒有分數，豆瓣 S1 只有 8.3–8.4，都比它在英國的地位低，可能跟口音、北愛背景門檻有關（推論）。

## 5. The Crown 王冠（Netflix，2016–2023）

1. **Metacritic S1**：**81**（29 則）。https://www.metacritic.com/tv/the-crown/season-1/ （read）
2. **豆瓣 S1**：**9.3**（**95,473** 人，豆列「追：英剧」2026-07-07 摘要）。https://www.douban.com/doulist/159459378/ （snippet）。百度摘要轉錄 subject 頁 9.3／94,151 人（snippet）。新聞摘要（2025-05-14）提到全劇後期豆瓣「從9.4降到8.1」（snippet，季別不明）。
3. **英文評論**：The Guardian，Lucy Mangan，2016-11-04，〈The Crown review – the £100m gamble on the Queen pays off royally〉。https://www.theguardian.com/tv-and-radio/2016/nov/04/the-crown-review-netflix-100m-gamble-on-the-queen-pays-off-royally （read，後段輸出截斷；評全 10 集）
   - 摘要：Peter Morgan 的「頂級肥皂劇」，不向王室低頭；節奏莊重，一次看一兩集剛好；Foy 不搶戲的演出貼近女王本人，Lithgow 的邱吉爾令人動容。立場：強推。
   - 原文：「Foy’s performance as Elizabeth Mountbatten is as ruthlessly unshowy as the woman herself.」
   - 備用：Telegraph Ben Lawrence 2016-11-02（5/5，註冊牆，只讀到星等與首句，partial）；TIME Daniel D'Addario（read (Exa)，**反方**：「She’s a bore.」）；Salon Melanie McFarland（read (Exa)）。
4. **中文評論（台灣）**：
   - 女人迷，波瑟芬妮，2019-12-05，〈Netflix《王冠》：惡女之惡，或許源自於失愛〉。https://womany.net/read/article/22196 （read，後段截斷；**評 S1 第 6、8 集**的姊妹關係）
     - 摘要：用「家庭動力理論」讀伊莉莎白與瑪格麗特，認為「完全沒有問題」的女王，正是讓身邊人崩壞的根源。立場：議題評論（非好壞評分）。
     - 原文：「《王冠》第一季用了 10 集劇情，來鋪陳伊莉莎白的沒有自信，和沒自信延伸的控制與強勢。」
   - 痞客邦「Alan的影劇娛樂閒聊」，朱哲輝（台灣影評人協會成員、自由時報電影專欄客座），2021-06-04，〈劇評《王冠》近乎完美的皇室秘辛歷史劇〉。https://alan0831.pixnet.net/blog/posts/1033405518 （read；**主要評 S3–S4**，S1 只提 Claire Foy）。立場：強推。原文：「《王冠》應該是我看過水準最高的歷史影集之一了，非常好看！」
   - **建議正文用**：波瑟芬妮（S1，女人迷）；要談整體評價再加朱哲輝（標明個人部落格、評後兩季）。
5. **分歧**：**獎項與收視最大、評論分數只是好**。艾美劇情類 2021 得獎、金球 2017／2021 得獎、BAFTA 劇情四度提名、NYT 2026 #20、BBC 2021 #16（awards 檔，10 類訊號，本表最多）；Netflix 2023 下半年 50M（ratings 檔）。MC S1 81、TIME 直說「She’s a bore」，評論界有異議。豆瓣 S1 9.3 但後期季下滑。台灣只有 PTT、Dcard 各 1–2 次推薦（fans 檔）。

## 6. Doctor Who 超時空奇俠（BBC／Disney+；台灣只有 2024–25 兩季）

1. **Metacritic**：
   - **2024 版第 1 季（Ncuti Gatwa，Disney+ 合作）：72**（19 則）。https://www.metacritic.com/tv/doctor-who-2024/season-1/ （read）
   - 2024 版第 2 季（2025）：66（14 則）。https://www.metacritic.com/tv/doctor-who-2024/season-2/ （read）
   - 2005 復活版第 1 季（Eccleston）：70（9 則）。https://www.metacritic.com/tv/doctor-who/season-1/ （read，頁面年份 2005）
   - MC 用戶分：2024 版整體 **2.9**（360 則，68% 負評）（Exa 搜尋回傳的 https://www.metacritic.com/tv/doctor-who-2024/ 快照，cache）。
2. **豆瓣（2024 版第 1 季）**：**6.6**（**1,823** 人）。Exa 快取的 m.douban subject 頁（https://m.douban.com/movie/subject/35642159/ ，cache；「好於 23% 科幻片」；又名寫「超时空奇侠(港/台)」「神秘博士第十四季」）。2005 版與 2025 季未查。
3. **英文評論（2024 版第 1 季）**：Evening Standard，Martin Robinson，2024-05-11，〈Doctor Who: Space Babies & The Devil's Chord review — with Ncuti Gatwa's Doctor the show is alive and kicking〉。http://www.standard.co.uk/culture/tvfilm/doctor-who-space-babies-and-the-devils-chord-review-b1156655.html （read (Exa)；**只評首兩集**，後段截斷）
   - 摘要：首兩集是 Gatwa 任期「不錯的開始」，但比聖誕特輯收斂；問題在劇本：這個博士會怕、比較自我中心、「沒有使命」，Davies 在打造 2024 年的博士，「世代可能會分裂」；Space Babies 有點蠢但難民寓言有效。立場：有保留的推。
   - 原文：「Nothing to do with Gatwa’s game performance, it’s the writing, which restrains as much as it unleashes」
   - 備用：Guardian 2024-05-06 first-look（Gatwa「far more fun than it’s been for years」，未讀）、Independent（作者未讀到，snippet）、THR、RogerEbert、Empire。
4. **中文評論（台灣）**：**找不到**。Exa 搜尋「超時空奇俠／舒提蓋特瓦／劇評」只有 Disney+ 頁、百度百科、Fkan 影評聚合（中國網友短評轉錄）、騰訊網（中國）。
   - **建議正文用**：無台灣評論可用；正文可只用英文評論＋分數落差。
5. **分歧**：**本表評論與觀眾落差最大**。MC 評論 72、用戶 2.9；RT 2025 季評論 92% vs Popcornmeter 53%（ratings 檔）；騰訊網 2024-05-13 轉述 RT 96% vs 爆米花 46%（snippet）；豆瓣 6.6 是本表最低。舊版：IMDb 8.5（2005–2022）、Guardian 百大 #46（awards 檔）；PTT 請推薦英劇 6 次「英劇必看」，但 BBC 推薦串也有 1 人「棄女博士」（fans 檔）。寫作時要分清楚「經典 2005 版」與「台灣看得到的 2024–25 版」（編輯判斷）。

## 7. His Dark Materials 黑暗元素（BBC One／HBO，2019–2022）

1. **Metacritic S1**：**69**（22 則）。https://www.metacritic.com/tv/his-dark-materials/season-1/ （read）
2. **豆瓣 S1**：**7.5**（**22,739** 人，百度百科「大眾評分」表，統計截止 2023-12-11）。https://baike.baidu.com/item/黑暗物质三部曲第一季/24566928 （snippet）。開播一集時曾到 8.7–8.8（豆瓣劇評 2019-11-13、11-18，snippet）。豆瓣譯名《黑暗物质三部曲》。
3. **英文評論**：The Guardian，Lucy Mangan，2019-11-03，〈His Dark Materials review – a riveting realisation of Philip Pullman's magic〉。https://www.theguardian.com/tv-and-radio/2019/nov/03/his-dark-materials-review-bbc （read；**只評第 1 集**）
   - 摘要：Jack Thorne 的改編沒有重蹈 2007 年電影刪掉反教會思想的覆轍；Dafne Keen 的 Lyra 兇悍聰明，Ruth Wilson「fantastically unsettling」；擔心太黑暗的家長不必，孩子會各取所需。立場：推。
   - 原文：「the first episode, in all its steampunkish glory, gave every sign that the potential is to be realised.」
   - 備用（反方）：Variety Caroline Framke 2019-10-24（read (Exa)，看 4 集）：「there’s a strange flatness to the show itself」；The Arts Desk〈generic TV fantasy〉（未讀）。
4. **中文評論（台灣）**：**沒有找到指定媒體的署名專評**。
   - 大紀元，蔡宜霖，2019-12-25，〈《黑暗元素》影評：遭腰斬的電影 在電視重獲新生〉。https://www.epochtimes.com/gb/19/12/25/n11743825.htm （read (Exa)；評全季；大紀元有台灣版但非名單內媒體，立場與報系性質要自行判斷）。原文：「本剧整体水准杰出」（簡體版）。
   - 痞客邦「電影大道」，癮評倫 ALLEN，2019-11-12，〈《黑暗元素》第一季〉（https://allen201242002.pixnet.net/blog/posts/7120039633 ，read (Exa)；只評第 1 集；個人部落格）：「《黑暗元素》第一季第一集表現中規中矩」。
   - **建議正文用**：無指定媒體；若要用，ALLEN（標明部落格、只看首集）。
5. **分歧**：**收視高、評論普通、豆瓣開高走低**。BARB 2019 #8（9.72M）、IMDb 7.7（97K）（ratings 檔）；只有 Guardian 2019 #24（awards 檔）。MC 69 是本表倒數第二；Mangan（首集）推、Framke（四集）嫌平，差在看的集數。豆瓣從開播 8.8 落到 7.5，豆瓣影評〈从7.6到8.3〉說「第一季高开低走」、第二季回升（snippet）。fans 檔沒有台灣討論。

## 8. Rivals 宿敵（Disney+，2024–）

1. **Metacritic S1**：**84**（14 則）。https://www.metacritic.com/tv/rivals/season-1/ （read；確認是 2024 Disney+ 版）
2. **豆瓣 S1**：**7.1**（**290** 人）。Exa 快取的 m.douban subject 頁（https://m.douban.com/movie/subject/36323222/ ，cache）。豆瓣譯名《对手》。人數本表最少。
3. **英文評論**：BBC Culture，Clare Thorp，2024-10-09，〈Rivals review: 'Racy, glamorous, camp - and very silly'〉。https://www.bbc.com/culture/article/20241009-rivals-review （read，結尾截斷）
   - 摘要：Jilly Cooper「bonkbuster」的改編沒有為了現代觀眾收斂；角色多半是「terrible people」但很好看；Aids、Section 28 等嚴肅議題插在黃色笑話間有點尷尬；不把自己當回事時最好看。立場：推。
   - 原文：「It's racy, glamorous, camp – and very silly.」
   - 備用：Guardian 2024-10-18〈even the naked tennis scene is a triumph〉、New Statesman、The Atlantic、Vulture Jackson McHenry（read (Exa)，2024-12-20）。
4. **中文評論（台灣）**：**找不到**。搜到的只有 ARCH雅趣（機器翻譯 TechRadar 的內容農場，評 S2，不算）、LoopIn 劇集資料頁、中國網站。
   - **建議正文用**：無。
5. **分歧**：**英國評論與獎項很熱、中文圈冷**。國際艾美劇情 2025 得獎、RT 2024 #4、Guardian 2024 #8、Independent 2024 #9（awards 檔）；Google UK 2024 搜尋 #7、IMDb 7.9（22K）（ratings 檔）。豆瓣 7.1／290 人、台灣 fans 檔沒有任何訊號；豆瓣短評主要抱怨改編把八集拆得太碎、Taggie 角色演不好（cache）。

## 9. Extraordinary 珍的不一樣（Disney+，2023–2024）

1. **Metacritic S1**：**75**（10 則）。https://www.metacritic.com/tv/extraordinary/season-1/ （read）
2. **豆瓣 S1**：**7.9**（**21,206** 人）。Exa 快取的 m.douban subject 頁（https://m.douban.com/movie/subject/36059104/ ，cache；豆瓣譯名就是《珍的不一样》）。騰訊網 2023-03-13 寫 8.1（snippet）、BT 站轉錄 8.0／13,472 人（未採用），分數隨時間下降。
3. **英文評論**：Evening Standard，Emma Loffhagen，2023-01-24，〈Extraordinary on Disney+ review: What it lacks in depth the show makes up for in awkward hilarity〉。https://www.standard.co.uk/culture/tvfilm/extraordinary-on-disney-review-what-it-lacks-in-depth-the-show-makes-up-for-in-awkward-hilarity-b1054966.html （read (Exa)）
   - 摘要：合租公寓喜劇的老前提，加上「人人有超能力只有她沒有」；它知道自己很蠢，所以好笑；Tyers 與新人 Bilal Hasna 都很好；缺點是沒有深度，只有「沒關係，普通也很好」這種有點陳腐的訊息。立場：推（嫌淺）。
   - 原文：「But what the show lacks in profundity it makes up for in a blend of comforting and awkward hilarity.」
   - 備用：Guardian 2023-01-25〈help, my bum has become a 3D printer!〉、Observer Barbara Ellen（read (Exa) 前段）、IndieWire Steve Greene（read (Exa)，B）、NYT。
4. **中文評論（台灣）**：**找不到**。PopDaily 波波黛莉〈珍的不一樣Extraordinary劇情評價…〉2023-01-28（https://www.popdaily.com.tw/forum/life/1368959 ，read (Exa)）是**論壇用戶文**（暖樂Loftwarm），不算媒體評論；原文說它是「無聊打發時間的輕鬆小品」。其餘是澎湃新聞、新民週刊（中國）、KONGGOK（香港）。
   - **建議正文用**：無；若需台灣觀感，只能引 PopDaily 用戶文並標明。
5. **分歧**：**英國獎項肯定、全球討論度低**。BAFTA 喜劇 2024 提名、RTS 喜劇 2024 得獎、THR／Vulture 2024 年度榜（awards 檔）；IMDb 7.7（21K）（ratings 檔）；台灣只在 PTT 請推薦英劇被單一提及（fans 檔）。KONGGOK 2023-02-19 寫它「於香港台灣未有太大迴響」（snippet）。

## 10. I May Destroy You 生命轉彎那一天（BBC One／HBO，2020）

1. **Metacritic S1**：**86**（27 則）。https://www.metacritic.com/tv/i-may-destroy-you/season-1/ （read）。**本表最高的 Metascore**。
2. **豆瓣**：**8.4**（**2,124** 人，豆列「21世纪百大剧集」2021-10-22 摘要）。https://m.douban.com/doulist/146197916/ （snippet；人數是 2021 年的）。影哨插件、deepflood 2025-10 都寫 8.4（snippet）。豆瓣譯名《我可以毁掉你》。
3. **英文評論**：The Telegraph，Anita Singh（首席電視評論），2020-06-08，〈I May Destroy You, review: a hard-hitting, yet funny, sexual assault drama that deserves to be seen〉。https://www.telegraph.co.uk/tv/2020/06/08/may-destroy-review-hard-hitting-yet-funny-sexual-assault-drama/ （read (Exa)；內文寫到第 2 集，應根據前兩集）
   - 摘要：Coel 身兼編導演不是自大，是才華；最意外的是幽默，「創傷不會抹去你的本質」；懷疑這種性與毒品生活放在 BBC One（觀眾平均 61 歲）是否合適，但呼籲大家給它機會。立場：強推。
   - 原文：「What you do not expect from this story is humour. Yet Coel has pulled off the seemingly impossible by creating a drama that is frequently funny.」
   - 備用：Guardian 2020-06-08〈could this be the best drama of the year?〉、Evening Standard、NYT、The New Yorker、TIME（read (Exa)）。
4. **中文評論（台灣）**：**沒有找到指定媒體的署名專評**。
   - JUKSY，wednesday，2021-05-31，〈你所經歷的一切都需要你同意！淺談影集《生命轉彎那一天》為什麼被稱作 2020 年度神作？〉。https://www.juksy.com/article/108834 （read (Exa)；台灣潮流媒體，非名單，介紹兼評論）。原文：「創傷也可以讓你崩潰到失去生活。」文中也嫌台灣譯名「有夠不吸引人」。
   - Medium「雜食性烤肉學徒」2021-02-21（個人部落格，snippet）。
   - **建議正文用**：JUKSY（標明非名單、偏介紹）；或不放台灣評論。
5. **分歧**：**評審最愛、豆瓣人數最少之一、艾美冷落**。BAFTA 迷你劇 2021、RTS、BPG、Peabody 都得獎，Guardian 2020 #1、BBC 2021 百大 #6、NYT 2026 #18（awards 檔，8 類訊號）；但艾美迷你劇只提名（awards 檔），JUKSY 提到它「沒受到金球獎、艾美獎的青睞」。IMDb 只有 8.0（29K）（ratings 檔）；fans 檔沒有台灣討論。評論與觀眾規模落差是本表最大。

## 11. Normal People 正常人（BBC Three／Hulu，2020；愛爾蘭製作）

1. **Metacritic S1**：**82**（25 則）。https://www.metacritic.com/tv/normal-people/season-1/ （read）
2. **豆瓣**：**8.5**（**180,595** 人）。電影FM 聚合頁轉錄（https://www.dianying.fm/movie/normal-people-2020 ，snippet，日期不明）。開播時較高：新浪 2020-05-18「豆瓣评分8.9」、上觀新聞 2020-08-03「8.7…7万多名」（snippet）。豆瓣譯名《正常人》（又名《普通人》）。
3. **英文評論**：BBC Culture，Sarah Hughes，2020-04-23，〈Normal People review: A great love story, perfectly adapted〉。https://www.bbc.com/culture/article/20200422-normal-people-review-a-great-love-story-perfectly-adapted （read，後段截斷；**只看了 Abrahamson 執導的前 6 集**，文中註明 McDonald 的後 6 集沒提供）
   - 摘要：改編走出「忠實／自由」之外的第三條路；選角完全符合原著；原本懷疑 12 集半小時太多，結果是神來之筆；不軟化性愛場面的尷尬與真實。立場：強推。
   - 原文：「Instead it’s a masterstroke with the shorter half-hour format producing an intimacy that, almost counter-intuitively, allows the audience to feel that they really know these characters.」
   - 備用：Guardian 2020-04-26、Irish Times〈Painful, joyful, gorgeous〉、i〈the best drama of the year〉、Variety Caroline Framke（read 摘要段，前幾集嫌老套）。
4. **中文評論（台灣）**：**沒有找到名單內媒體的署名專評**。找到的：
   - Savoir（台灣哲學普及網站），曹立寬，2021-10-06，〈我們都是破碎了還必須照本演出的演員：《正常人》影集與小說評論〉。https://www.savoirtw.org/article/3955 （read (Exa)；影集與小說合評）
     - 摘要：以「他者」概念讀梅黎安與康諾，兩人在「正常」與「他者」間拉扯；談階級自卑、家庭暴力與死亡驅力。立場：推（深度解讀）。
     - 原文：「我認為「他者」（The Other）是這個故事的中心概念。」
   - BIOS monthly，2020-07-22，〈追劇吧｜《正常人》：曾經這麼親近過，是幸還是不幸？〉（https://www.biosmonthly.com/article/10429 ，read (Exa)；**作者欄只寫 BIOS monthly**）：「可謂近年來文學改編的成功典範」。
   - 電影神搜〈迷人的二十一世紀愛情故事！…CATCHPLAY+ 7/3 上架〉2020-07-03（https://news.agentm.tw/118430/ ，read；文末「消息來源：CATCHPLAY+」，**平台新聞稿**，不算評論）。
   - ELLE 台灣、Harper's BAZAAR 台灣（傅天余書評專欄，談小說為主）、中央社座談新聞（林柏宏、傅天余）：都不是劇評。
   - **建議正文用**：曹立寬（Savoir，標明非名單媒體）。
5. **分歧**：**評論、觀眾、台灣出版熱度都高**。BAFTA 迷你劇、金球限定劇提名、Guardian 2020 #4、BBC 2021 百大 #84=、NYT 2026 #49（awards 檔）；IMDb 8.4（121K）（ratings 檔）。台灣端的熱度主要來自時報出版的小說（中央社 2020-08-29：暢銷榜連 7 週），PTT 只 1 次（fans 檔）。豆瓣從 8.9 落到 8.5。

## 12. House of Guinness 健力士王朝（Netflix，2025）

1. **Metacritic S1**：**72**（20 則）。https://www.metacritic.com/tv/house-of-guinness/season-1/ （read）
2. **豆瓣 S1**：**7.5**（**1,044** 人）。百度摘要轉錄 subject 頁（snippet，日期不明）。影哨插件、LMDB 也寫 7.5（snippet）。
3. **英文評論**：The Guardian，Jack Seale，2025-09-25，〈House of Guinness review – James Norton’s pheromones positively sizzle off the screen〉。https://www.theguardian.com/tv-and-radio/2025/sep/25/house-of-guinness-review-james-norton-pheromones-positively-sizzle-off-the-screen （read；看了不只一集）
   - 摘要：看起來像《浴血黑幫》愛爾蘭前傳，其實是 19 世紀都柏林版《繼承之戰》；四兄妹寫得好，Emily Fairn 搶眼；饑荒與愛爾蘭獨立運動織得細膩，是 Knight 的生涯高峰。立場：強推。
   - 原文：「This isn’t Peaky Blinders, the Irish prequel. It’s 19th-century Dublin’s answer to Succession.」
   - 備用（反方）：Variety 2025-09-25（第 5 集起「tedious and repetitive」，read 摘要段）；Flicks Clarisse Loughrey（read (Exa)，批淡化健力士家族在殖民壓迫中的角色）；Irish Times〈Wildly unfaithful retelling〉（未讀）。
4. **中文評論（台灣）**：天下雜誌〈獨立評論〉，洪德青（專欄「腳是最好的筆」），2025-10-12，〈《健力士王朝》：全球最知名的釀酒世家、富得過8代的愛爾蘭家族影集〉。https://opinion.cw.com.tw/blog/profile/300/article/16661 （read (Exa)；評全 8 集）
   - 摘要：第一集散亂，之後一路好看；欣賞三位不同階級女性的敘事線和跨度極大的選曲；但製片編劇都是英國人，片中對愛爾蘭人苦難「較多淡化處理」，健力士慈善也有資方利益考量。立場：推（附歷史保留）。
   - 原文：「第一集拍的略顯渙散凌亂，不過第二集之後節奏明快許多，之後可就一路好看，8集精采到底。」
   - 方格子 Joy〈權力的滋味：從《健力士王朝》到台灣名門家族的興衰〉2025-10-14（snippet，個人專欄）。
   - **建議正文用**：洪德青。
5. **分歧**：**評論中等、觀眾更冷**。RT 評論 90% vs Popcornmeter 68%、Netflix 首週 5.2M（ratings 檔）；只有 RT 2025 #15（awards 檔）。MC 72；Guardian 說是 Knight 最佳，Variety 說後半拖沓——英文評論內部就分裂。洪德青和 Loughrey 都提到淡化殖民史，是正文可以點的爭議。

## 13. The End of the F***ing World 去X的世界末日（Channel 4／Netflix，2017–2019）

1. **Metacritic S1**：**81**（12 則）。https://www.metacritic.com/tv/the-end-of-the-fing-world/season-1/ （read）
2. **豆瓣 S1**：**9.1**（**384,953** 人，豆列「我最爱的剧集」2025-05-11 摘要）。https://www.douban.com/doulist/158224528/ （snippet）。OBPAI 2026-08-06 列豆瓣 Top250 片單 #43、385,953 人（snippet）。**本表豆瓣人數最多**。
3. **英文評論**：The Guardian，Sam Wollaston，2017-10-25，〈The End of the F***ing World review – a binge-worthy comedy about teen nihilists on the run〉。https://www.theguardian.com/tv-and-radio/2017/oct/25/the-end-of-the-fing-world-review-a-binge-worthy-comedy-about-teen-nihilists-on-the-run （read；每日電視專欄的頭條，文中說已在 All 4 追完全季）
   - 摘要：兩個「誇張卡通化」的青少年，一個自認精神病、一個厭世；Lawther 低調近乎僵直、Barden 是憤怒化身，合起來對小鎮比雙重中指。立場：強推。
   - 原文：「It’s fabulous – comedy so dark that you can barely make out the comedy. And yet it is funny, as well as being convincing.」
   - 備用：The Atlantic Sophie Gilbert〈Pitch-Black Perfection〉、THR、Vulture、The Ringer。
4. **中文評論（台灣）**：**沒有找到指定媒體的署名專評**。
   - 痞客邦「艾米希莉的啃書觀影日常」，艾米希莉 Amesily（電影神搜撰稿人的個人部落格），2019-11-04，〈劇評．去X的世界末日第一季…〉。https://amesily1936.pixnet.net/blog/posts/8228463910 （read (Exa)）。原文：「《去X的世界末日》是一部非常貼近人們內心瘡疤的成長故事」。
   - 方格子「忘我時刻」，Martín Tu，2026-10-25（https://vocus.cc/article/6ad89633fd89780001df53a2 ，read (Exa)，個人專欄）；痞客邦「小眼睛」瓊斯里 2019-11-18（read (Exa)，個人部落格）。香港01 陸小菲（香港，不算）。
   - **建議正文用**：Martín Tu（方格子，避開已用於美劇篇的艾米希莉）；兩者都要標明個人專欄。
5. **分歧**：**中文圈觀眾熱度遠高於評論規模**。豆瓣 38 萬人 9.1、Dcard 2022 推薦串約 4、PTT 請推薦英劇 3（fans 檔）；BAFTA 劇情 2020 得獎、RTS 2018 得獎、Peabody（awards 檔）；IMDb 8.0（252K）（ratings 檔）。MC 只有 12 則評論。台灣沒有媒體專評，但網友推薦次數是本表前段班。

## 14. Good Omens 好預兆（Prime Video／BBC，2019–2025）

1. **Metacritic S1**：**66**（21 則）。https://www.metacritic.com/tv/good-omens/season-1/ （read）。**本表最低的 Metascore**。
2. **豆瓣 S1**：**8.8**（**114,533** 人，豆列「我欧美圈」2021-08-23 摘要，數字舊）。https://www.douban.com/doulist/143872648/ （snippet）。界面新聞 2019-06-22、鳳凰網 2019-06-14 都寫 8.8（snippet）。subject ID **26846856**（取自劇評頁網址）。
3. **英文評論**：The Guardian，Lucy Mangan，2019-05-31，〈Good Omens review – Sheen and Tennant fight the devil with dill sauce〉。https://www.theguardian.com/tv-and-radio/2019/may/31/good-omens-review-sheen-and-tennant-fight-the-devil-with-dill-sauce （read）
   - 摘要：Sheen 與 Tennant 的化學反應是一大樂趣，但兩人以外的角色「tissue-paper thin」，女性角色尤其弱；台詞過度忠於原著、旁白重複，Gaiman 出於對 Pratchett 遺願的責任感改得太保守。立場：**負評偏多**。
   - 原文：「It is a shame that Good Omens’ advent on to our screens at last feels like such a wasted opportunity.」
   - 備用：NYT、NPR、The Atlantic、Vulture、IndieWire〈David Tennant Is Heavenly, Despite Plot〉。
4. **中文評論（台灣）**：**沒有找到指定媒體的署名專評**。
   - 「蘊鏡顯影練習：一名讀者的故事旅遊指南」，bliphany，2022-09-16，〈你願意為了什麼，想像自己擁有選擇的自由？ –《好預兆》〉。https://onereadersguidetostories.com/story-review-good-omens/ （read (Exa)；個人站，小說與影集對照）。原文：「1990 年出版的小說討論的是「自由意志」，2019 年改編的影集討論的則是「愛與歸屬」」。
   - 方格子 Spark.（Hao.）2023-08-13、Matters Noreen 2023-07-27、部落格 dorisDC、奇諾隨筆記：都是個人粉絲心得（read (Exa)）。
   - **建議正文用**：bliphany（標明個人站）；或不放。
5. **分歧**：**評論最冷、觀眾最熱的一部**。MC 66 vs 豆瓣 8.8（11 萬人）、IMDb 8.0（128K）、Parrot UK 2023 前十（ratings 檔）；awards 檔沒有任何獎項訊號。台灣 PTT 褒貶互見：有人「頻率不太對」、有人「S1 很棒，S2 完全不推」（fans 檔）。中文圈心得大量從 CP（天使×惡魔）角度切入，和英文評論在意的「改編鬆散」是兩種讀法（推論）。

## 15. The Last Kingdom 最後的王國（BBC Two → Netflix，2015–2022）

1. **Metacritic S1**：**78**（15 則）。https://www.metacritic.com/tv/the-last-kingdom/season-1/ （read）
2. **豆瓣 S1**：**8.2**（**3,781** 人）。新浪〈英國尺度超大的黃暴古裝電視劇〉2023-04-30 寫「第一季：豆瓣評分8.2分，綜合評分人數3781人」，並說五季 8.2–9.1、逐季上升（https://k.sina.cn/article_6293107597_17719338d00101408v.html ，snippet）。subject ID **25924036**（取自劇評頁網址）。盜版站轉錄 8.3／5,656 票未採用。豆瓣譯名《孤国春秋》。
3. **英文評論**：The Hollywood Reporter，Keith Uhlich，2015-10-09，〈'The Last Kingdom': TV Review〉。https://www.hollywoodreporter.com/tv/tv-reviews/last-kingdom-tv-review-830965/ （read；**根據前幾集**）
   - 摘要：骯髒血腥的維京入侵冒險劇，Uhtred 夾在丹麥與撒克遜之間的身分拉扯是主軸；David Dawson 的阿佛烈「介於陰柔與強硬」；Brida 讓陽剛戲有平衡。立場：推。
   - 原文（Bottom Line）：「A new series with a lot of Norse sense.」
   - 備用：Guardian Sam Wollaston 2015-10-23〈not a smaller-scale, less sexy, British Game of Thrones – it’s proper historical drama〉（Wollaston 已用 2 次，未用）、Telegraph〈the thinking person's Game of Thrones〉（Exa 逾時，未讀）。
4. **中文評論（台灣）**：**沒有找到指定媒體的署名專評**。
   - 方格子「電影經典談丨CSC MOVIE」，2022-03-26，〈影評｜Netflix影集《最後的王國》S1-S5：撒克遜與維京人的權力遊戲〉。https://vocus.cc/article/623eef21fd897800017a4731 （read (Exa)；**評五季**；作者欄是專欄名）
     - 摘要：權力遊戲精采、兩大男角鮮明，大衛道森是演技擔當；缺點是多數女角「只是花瓶」。立場：推（有保留）。
     - 原文：「其他女角大多只是花瓶，出現的目的只是成為烏特雷德的情人」
   - 「邊境男子的漂流記事」Maurice Lee 2021-10-07（WordPress 個人站，read (Exa)）；三明治先生理財筆記（個人站）。
   - **建議正文用**：CSC MOVIE（標明方格子、評全五季）。
5. **分歧**：**慢熱、越拍越好**。S1 MC 78、豆瓣 8.2；新浪說豆瓣五季 8.2→9.1（snippet）；IMDb 全劇 8.5（195K）（ratings 檔）。awards 檔只有 RTS 2016 提名。台灣 PTT 三個推薦串都提到、「不會拖戲」（fans 檔）。評論界看 S1 就停了，觀眾是看完五季才封神，寫作時可提醒「S1 是暖身」（編輯判斷）。

## 16. Patrick Melrose 梅爾羅斯（Sky Atlantic／Showtime，2018，迷你劇 5 集）

1. **Metacritic S1**：**80**（32 則）。https://www.metacritic.com/tv/patrick-melrose/season-1/ （read）
2. **豆瓣**：**9.0**（人數不明）。百度摘要轉錄 subject 頁「5 9.0 60分钟」（snippet）；愛美劇網 2021-03-24 寫 9.0／80,951 人（https://www.bukameiju.com/article/1.html ，snippet）；4Kcine 寫 9.0、12.5 萬人（snippet，聚合站，未採用為人數）。開播時 9.1–9.2（界面新聞，snippet）。
3. **英文評論**：The Guardian，Sam Wollaston，2018-05-13，〈Patrick Melrose review – a brilliant portrayal of addiction〉。https://www.theguardian.com/tv-and-radio/2018/may/13/patrick-melrose-review-brilliant-portrayal-addiction-benedict-cumberbatch （read；**看了 5 集中的 3 集**，以第 1 集為主）
   - 摘要：可能變成「嗑藥富家子的自憐劇」，結果是勝利；David Nicholls 把五本書壓成五小時不失味道，每集像交響樂的一個樂章；Cumberbatch 雖有「看我演戲」的成分，但對角色理解很深，搞笑又悲慘，不美化成癮。立場：強推。
   - 原文：「He is, and it is, brilliant.」
   - 備用：The New Yorker、The Atlantic〈a Tour de Force〉、Vulture、Irish Times Peter Crawley（read (Exa)，有保留：看不出 Patrick 還能成為什麼人）。
4. **中文評論（台灣）**：**沒有找到名單內媒體的署名專評**。
   - 共誌 COMMAGAZINE（政大傳播學院學生的獨立評論刊物），洪蜜禪，2019-05-02，〈《梅爾羅斯》：當人生像一坨爛泥〉。http://commagazine.twmedia.org/?p=5952 （read (Exa)；評全 5 集）
     - 摘要：從構圖、色調、壁虎意象讀童年創傷，用「煤氣燈操縱」「逃避型依附」解釋父母；拿《猜火車》對比：一個談選擇、一個談無法選擇。立場：推，但說「不是一部能令人放鬆享受的劇」。
     - 原文：「將長篇的五部曲小說改編，不免讓《梅爾羅斯》劇敘事節奏稍嫌跳躍」
   - 其餘找到的都是中國媒體（中國青年報、澎湃新聞）或豆瓣影評。
   - **建議正文用**：洪蜜禪（標明學生刊物）。
5. **分歧**：**評審與豆瓣都高、美國收視極低**。BAFTA 迷你劇 2019 得獎、Emmy 限定劇提名、Guardian 2018 #4、Guardian 百大 #51（awards 檔）；IMDb 8.0（36K）（ratings 檔）；豆瓣 9.0。壹讀轉載的知乎專欄說美國收視「極其慘澹（季終0.02）」（snippet，未查證原始數字）。fans 檔沒有台灣討論。

---

## 總表

| 劇 | Metacritic S1（評論數） | 豆瓣 S1（人數） | 英文評論 | 台灣中文評論（建議正文用） |
|---|---|---|---|---|
| 真愛挑日子 | 76（23） | 8.1（不明）snippet | Guardian Chitra Ramaswamy | 關鍵評論網 胡芩（partial）＋聯合報 凱特C |
| 戀愛修課 | 85（9） | 8.9（107,402）snippet | Guardian Rebecca Nicholson | ⚠ 無指定媒體；陳樂融個人站（反方）＋方格子 Allison 喵啾啾 |
| 性愛自修室 | 79（19） | 9.2（330,838）snippet | Guardian Lucy Mangan | ETtoday 彭紹宇（S1）＋釀電影 張婉兒（S2） |
| 北愛少女 | **tbd**（S3：87／5） | 8.3–8.4（不明）snippet | Telegraph Ed Power（首集） | 電影神搜 龍貓大王通信（S3，筆名） |
| 王冠 | 81（29） | 9.3（95,473）snippet | Guardian Lucy Mangan | 女人迷 波瑟芬妮（S1 單集） |
| 超時空奇俠（2024 S1） | 72（19）；2005 S1 70（9） | 6.6（1,823）cache | Evening Standard Martin Robinson（首兩集） | ⚠ 找不到 |
| 黑暗元素 | 69（22） | 7.5（22,739，2023）snippet | Guardian Lucy Mangan（首集） | ⚠ 無指定媒體；痞客邦 ALLEN（首集） |
| 宿敵 | 84（14） | 7.1（290）cache | BBC Culture Clare Thorp | ⚠ 找不到 |
| 珍的不一樣 | 75（10） | 7.9（21,206）cache | Evening Standard Emma Loffhagen | ⚠ 找不到（PopDaily 用戶文） |
| 生命轉彎那一天 | **86**（27） | 8.4（2,124，2021）snippet | Telegraph Anita Singh（前兩集） | ⚠ 無指定媒體；JUKSY wednesday |
| 正常人 | 82（25） | 8.5（180,595）snippet | BBC Culture Sarah Hughes（前 6 集） | ⚠ 非名單；Savoir 曹立寬 |
| 健力士王朝 | 72（20） | 7.5（1,044）snippet | Guardian Jack Seale | 天下獨立評論 洪德青 |
| 去X的世界末日 | 81（12） | 9.1（384,953）snippet | Guardian Sam Wollaston | ⚠ 無指定媒體；方格子 Martín Tu |
| 好預兆 | **66**（21） | 8.8（114,533，2021）snippet | Guardian Lucy Mangan（負評） | ⚠ 無指定媒體；個人站 bliphany |
| 最後的王國 | 78（15） | 8.2（3,781，2023）snippet | THR Keith Uhlich（前幾集） | ⚠ 無指定媒體；方格子 CSC MOVIE（五季） |
| 梅爾羅斯 | 80（32） | 9.0（不明）snippet | Guardian Sam Wollaston（看 3 集） | ⚠ 非名單；共誌 洪蜜禪（學生刊物） |

英文媒體分布：Guardian 9（Mangan 4、Wollaston 2、Ramaswamy／Nicholson／Seale 各 1）、Telegraph 2、Evening Standard 2、BBC Culture 2、THR 1。

台灣中文評論分布：讀到的台灣署名評論共 13 部（超時空奇俠、宿敵、珍的不一樣 3 部完全找不到）。其中算得上台灣媒體署名評論的 7 部：真愛挑日子（關鍵評論網、聯合報、電影神搜）、性愛自修室（ETtoday、釀電影）、北愛少女（電影神搜）、王冠（女人迷）、健力士王朝（天下獨立評論）、生命轉彎那一天（JUKSY，偏介紹）、梅爾羅斯（共誌，學生刊物）；另有 Savoir（正常人）這類知識網站。其餘只有方格子、痞客邦或個人站。

## 重點分歧（給寫作參考）

1. **評論冷、觀眾熱**：《好預兆》（MC 66 vs 豆瓣 8.8／11 萬人）、《去X的世界末日》（MC 只有 12 則 vs 豆瓣 38 萬人、Dcard 推薦最多）、《最後的王國》（S1 MC 78、豆瓣 8.2 → 五季後 9.1、IMDb 8.5）。
2. **評論熱、觀眾冷**：《超時空奇俠》2024（MC 72 vs 用戶 2.9、RT Popcorn 46–53%、豆瓣 6.6）、《健力士王朝》（RT 90% vs Popcorn 68%）、《宿敵》（國際艾美得獎 vs 豆瓣 290 人）。
3. **評審最愛、規模最小**：《生命轉彎那一天》（本表最高 MC 86、BAFTA 與 Peabody，但豆瓣 2,124 人、IMDb 29K、艾美與金球冷落）、《梅爾羅斯》（BAFTA 得獎、美國收視慘澹）。
4. **英國獎項滿貫、海外分數偏低**：《北愛少女》（BAFTA／國際艾美喜劇得獎，但 MC 前兩季 tbd、豆瓣 S1 8.3–8.4）。
5. **開高走低**：《黑暗元素》（豆瓣開播 8.8 → 7.5）、《性愛自修室》（S1 9.2，最終季台港媒體列槽點）、《正常人》（豆瓣 8.9 → 8.5）、《珍的不一樣》（8.1 → 7.9）。
6. **兩邊都穩**：《王冠》S1（MC 81、豆瓣 9.3、獎項最多）、《真愛挑日子》（MC 76、豆瓣 8.1、Netflix 前十）。
7. **反方評論可用**：TIME 評《王冠》「She’s a bore」、Variety 評《黑暗元素》「strange flatness」、Mangan 評《好預兆》「wasted opportunity」、陳樂融評《戀愛修課》「台灣20年前偶像劇的水平」。

## 缺口

1. **3 部完全找不到台灣署名評論**：超時空奇俠（2024–25）、宿敵、珍的不一樣。另有 7 部只有方格子／痞客邦／個人站或非名單網站（戀愛修課、黑暗元素、生命轉彎那一天、正常人、去X的世界末日、好預兆、最後的王國）。都試過 Exa 多組關鍵字（含媒體名）；Groundlane 加 domains 的搜尋不支援。建議人工再查鏡週刊、VERSE、報導者、500輯、聯合報〈娛樂有評〉站內搜尋，或接受個人專欄並在正文標明。
2. **台灣評論季數不一**：性愛自修室（張婉兒評 S2）、北愛少女（評 S3）、王冠（波瑟芬妮評 S1 單集；朱哲輝評 S3–S4）、最後的王國（評五季）。
3. **筆名與非真名**：龍貓大王通信（筆名）、JUKSY「wednesday」、CSC MOVIE（專欄名）、BIOS monthly（無作者）、入迷（編輯部）。
4. **英文評論根據部分集數**：北愛少女（首集）、黑暗元素（首集）、超時空奇俠（首兩集）、生命轉彎那一天（前兩集）、正常人（前 6 集）、梅爾羅斯（3 集）、最後的王國（前幾集）。性愛自修室 Mangan 沒寫看了幾集，內文只談第 1 集。
5. **豆瓣多為 snippet**：13/16 的分數或人數來自豆列、百度摘要、聚合站或新聞，日期從 2021 到 2026。人數很舊的：生命轉彎那一天（2021）、好預兆（2021）、黑暗元素（2023）、最後的王國（2023）。人數不明：真愛挑日子、北愛少女、梅爾羅斯。北愛少女有 9.1／12 萬人的衝突數字（未採用）。超時空奇俠只查了 2024 版第 1 季。
6. **Guardian 偏重**：9/16 篇英文評論來自 Guardian。每部都列了備用網址，可換 Telegraph（多數有 TollBit／註冊牆）、Independent、Times（付費牆，本輪沒試）。
7. **Telegraph 讀取不穩**：Groundlane 回 402 TollBit；jina 只拿到註冊牆（王冠，只看到 5/5 星與作者 Ben Lawrence）；Exa 有時讀得到（北愛少女、生命轉彎那一天），有時逾時（王冠、最後的王國）。

## 工具降級紀錄（toolDegradation）

- **Groundlane MCP**（ToolSearch 載入 `web_search`、`web_fetch`、`web_extract`）：
  - `web_extract`（render=never）：Metacritic 16 部全部成功，含 3 次站內搜尋找 slug。
  - `web_search`：子供應商 tavily、exa、brave、you 多次 unavailable，fusion 退回 keenable（public endpoint）＋browserbase；英文評論網址都從這裡找到。加 `domains` 參數時回 `PROVIDER_UNAVAILABLE`（no provider supports this request），台灣評論改用 Exa 搜尋。
  - `web_fetch`：Guardian 9 篇、BBC Culture 2 篇、THR 1 篇、電影神搜 3 篇、聯合報、ETtoday、女人迷、痞客邦、陳樂融站都成功。失敗：Telegraph 回 402（TollBit）；web.archive.org 的 Telegraph 存檔 `DEADLINE_EXCEEDED`；天下獨立評論回 `browser-challenge`（UPSTREAM_ERROR）。
- **Exa**（`web_search_exa`、`web_fetch_exa`）：豆瓣全部 16 部（含 3 個 m.douban subject 快取頁；其他 subject 頁 `CRAWL_LIVECRAWL_TIMEOUT`）；Telegraph 2 篇、Evening Standard 2 篇、天下獨立評論、關鍵評論網（TNL+ 只有前半）成功；Telegraph 王冠、最後的王國逾時。台灣評論搜尋全部用 Exa。
- **jina**（`read_url`）：Telegraph 王冠，只拿到註冊牆（作者、日期、5/5），內文沒有。
- **Tavily**：本輪沒有用到（前面的工具已足夠）。
- **Firecrawl**：沒有使用。
- 沒有讀豆瓣即時頁，沒有繞過 sec.douban.com；沒有採用盜版站數字；終端機 curl 沒有使用。
