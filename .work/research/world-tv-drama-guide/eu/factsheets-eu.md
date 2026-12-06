# 歐拉非英語劇事實表（15 部，order 21）

- 查核日：2026-11-30。順序照 `post-eu-shows.txt`。這份是資料表，不是文章草稿。
- 讀取狀態：**read** 表示整頁或目標區塊真的讀到了；**partial** 表示只讀到前段或部分欄位；**cache** 表示 Exa 索引內的快取副本（IMDb 標題頁；分數與 `candidates-ratings-viewing-buzz.md` 同日讀到的一致，只有出走布魯克林票數 100K 對 101K）；**snippet** 表示只看到搜尋摘要，不能當成讀過。
- 欄位 6（推薦 tag）直接取自 `candidates-awards-critics.md`（A/B）、`candidates-ratings-viewing-buzz.md`（C/D/E）、`candidates-fans-taiwan.md`（F/G），並對照 `merged-candidates.md` 的類別字串。每類只留 2–4 個（該類只有 1 筆的照實列 1 筆），得獎排在提名前面。已刪掉：snippet（例如紙房子的 Observer／Nielsen P5）、該檔標「不計」或「S11 不計」的項目（例如深空永航的 PTT 心得 1 篇、找我經紀人的 PTT 列表）、負評（紙房子後三季負評串、亞森·羅蘋 Dcard「好像還好」等）。C/D/E **同一資料家族只列一次**：IMDb、Netflix 自報（NFAT／NF*／FUT26W）、Google（GYISG*）、Parrot（P*／PARMH21／PARES／PARIB26）各算一筆，Nielsen 另成一家，照該檔 §1 末段與 §5 的分組；同家族多筆數據放在同一個 tag 的括號裡。
- **merge.py 與本表的類別差異**（逐筆看過原檔後改判，請主稿確認）：
  - 百年孤寂、1899、深空永航的 **G** 在 fans 檔裡其實是「Netflix 台灣週榜上架後 N 週都沒進」，是缺席紀錄，不是推薦訊號，merge.py 只看開頭字母把它算成 G。本表刪掉。
  - 深空永航的 **F**（PTT 心得 1 篇）fans 檔標「S11 不計」、來源數 0，merge.py 沒算；本表也不算。
  - 深空永航的 **B**（NYT-Hale-Intl2025 honorable mention）被 merge.py 的 `mention` 過濾詞誤刪（那個過濾詞是給 Parrot 的 `(m)` 用的）。awards 檔說明這份名單是「10 picks + 10 more/honorable mentions」，屬正式名單位置，本表算入。
  - 結果：百年孤寂 7→6 類（ABCDEF）、深空永航 ACEG→ABCE（仍 4 類）、1899 CFG→CF（**2 類**）。
- 欄位 8（台灣串流）照抄 `tw-availability-1.md`，不另改判定。該檔判準：Netflix `/tw/title/` 頁依請求端 IP 顯示，只算 lead；只有 2023 年以前證據的標 licensed-old；Netflix zh_tw newsroom、Netflix Taiwan YouTube、台灣媒體才算 confirmed。
- 欄位 4 的 IMDb **Certifications 與 Parents Guide 都是使用者可編輯的資料**，不是官方分級；嚴重度用 IMDb 原文詞（None / Mild / Moderate / Severe），括號內是頁面顯示的「X of Y found this …」票數。jina 回傳的頁面有幾頁沒有印出類別標題，順序照 IMDb 固定順序（Sex & Nudity → Violence & Gore → Profanity → Alcohol, Drugs & Smoking → Frightening & Intense Scenes）對應；有印標題的頁（柏林、百年孤寂、深空永航、逃離火山島）順序相同。

## 這份資料的限制

1. **沒有台灣 IP**：台灣串流欄完全沿用 tw-availability-1 的判定，本輪沒有重查。8 部只有 2023 年以前證據（licensed-old），寫作時要標「可能已下架」。
2. **IMDb 標題頁是 Exa 快取**（cache），分數與票數會漂移；Parents Guide 與 Certifications 是本輪用 jina 讀的線上頁（read），但內容是使用者投稿。
3. **IMDb 條目與 Wikipedia 條目不一一對應**：柏林的 IMDb `tt16288804` 是第 1 季《Berlin and the Jewels of Paris》（TV Mini Series 2023），第 2 季另有條目，本輪沒查；權力的堡壘的 `tt1526318` 只含 S1–3（頁面顯示「S1-3」），第 4 季《Power & Glory》另有條目，本輪沒查。這兩部的 IMDb 分數、分級都只代表前段。
4. **Wikipedia 是 2026-11-30 的 wikitext**，只用 pattern 抽 infobox、導言與含關鍵字的句子，沒有逐段讀全文；季數、集數以 infobox 為準，第 1 季集數讀 `episodes1`、`List of … episodes` 或導言句。infobox 與內文不一致處在各條標出（亞森·羅蘋第 3 部日期、深空永航集數）。
5. **製作國與語言**以 Wikipedia infobox 的 `country`、`language`、`channel/network`、`company` 與導言為準。Netflix 上實際提供哪一個音軌，只有維京人的挑戰有來源（Wikipedia infobox 把 English 與 Netflix 都標「International」，加上 tw-availability-1 記錄的 Netflix 頁「English [Original]」）；1899、洗拿、出走布魯克林、逃離火山島沒有讀 Netflix 音軌資訊。
6. **RT 分數**全部讀第 1 季頁 `/tv/<slug>/s01`；紙房子 s01 是「Part 1」頁，亞森·羅蘋也是「Part 1」頁，評論數少（紙房子 6 則）。7 部 S1 頁沒有 Critics Consensus（評論不足）。沒有讀後期季頁。
7. **沒有做豆瓣**（另做），也沒有讀 Metacritic。
8. 推薦 tag 只反映三份候選檔「有收到的來源」。awards 檔明說各國獎項覆蓋不均（法國、丹麥 2020 後、荷比葡沒有讀），B 類非英語劇本來就少；fans 檔說明歐拉劇在台灣週榜訊號很薄。類別數偏低不等於作品弱。

## 來源與方法

| 用途 | 來源 | 工具 | 讀取狀態 |
|---|---|---|---|
| 劇情、季數、狀態、S1 集數、首播／完結、頻道、片長、製作國、語言、前置作品、續季 | 英文 Wikipedia wikitext（`index.php?title=…&action=raw`），抽 infobox 行首欄位 `num_seasons`/`num_series`、`num_episodes`、`first_aired`/`released`、`last_aired`、`network`/`channel`、`runtime`、`country`、`language`、`company`、`based_on`、`episodesN`，導言第一段，以及含 renewed／final／cancel／re-cut 等關鍵字的句子；紙房子、菁英殺機的分季集數改讀 `List of Money Heist episodes`、`List of Elite episodes` | Groundlane `web_extract`（pattern，render=never） | read（15/15＋2 個 episode list） |
| Wikipedia 條目名與 IMDb ID | Wikipedia API `action=query&redirects=1&prop=pageprops`（Lupin、Berlin 的 `(TV series)` 指向消歧義頁，改用 `Lupin (French TV series)`、`Berlin (Spanish TV series)`；`Dear Child (TV series)` 不存在，條目是 `Dear Child`）＋ Wikidata SPARQL `wdt:P345` | Groundlane `web_fetch` | read（15/15） |
| IMDb 分數、票數、標題列美國分級、簡介 | IMDb 標題頁 `https://www.imdb.com/title/<id>/` | Exa `web_fetch_exa`（maxCharacters 700–1200） | cache（15/15） |
| 分級細項、Certifications（原製作國／美國／台灣列） | IMDb Parents Guide `https://www.imdb.com/title/<id>/parentalguide/`（頁面下方含 Certifications） | jina `read_url`（不帶 key，`question` 無效，回傳全頁；一次 1–4 頁） | read（15/15） |
| Tomatometer／Popcornmeter／Critics Consensus | RT 季頁 `/tv/<slug>/s01`，選取 `[slot="critics-score"]`、`[slot="audience-score"]`、`[slot="critics-reviews"]`、`[slot="audience-reviews"]`、`#critics-consensus p` | Groundlane `web_extract`（render=never） | read（15/15；柏林 slug 是 `berlin_2023`，`/tv/berlin/s01` 導回首頁；`/tv/norsemen/s01` 轉址到 `/tv/vikingane/s01`） |
| 推薦 tag | `eu/candidates-awards-critics.md` §2a、`eu/candidates-ratings-viewing-buzz.md` §3、`eu/candidates-fans-taiwan.md` §2、`eu/merged-candidates.md` | 本機讀檔 | read |
| 台灣串流 | `eu/tw-availability-1.md` | 本機讀檔 | read（照抄） |

---

## 1. Money Heist

1. **片名**：紙房子（Netflix TW page title as indexed; Netflix zh_tw newsroom）／*La casa de papel*／*Money Heist*／IMDb `tt6468322`
2. **劇情**：Álex Pina 創作的西班牙搶案犯罪劇。「教授」帶領一群以代號相稱的搶匪，先後搶劫西班牙皇家造幣廠與西班牙銀行，故事由搶匪之一「東京」敘述，大量用倒敘、時間跳躍與不可靠敘事者。Wikipedia：「The series traces two long-prepared heists led by the Professor (Álvaro Morte), one on the Royal Mint of Spain, and one on the Bank of Spain, told from the perspective of one of the robbers, Tokyo (Úrsula Corberó).」來源：https://en.wikipedia.org/wiki/Money_Heist （read）
3. **季數與狀態**：infobox `num_seasons = 3 (5 parts)`、`num_episodes = 41`，**已完結**。**集數算法要寫清楚**：
   - Antena 3 原播 15 集（第 1 部 9 集＋第 2 部 6 集，每集約 70 分鐘），2017-05-02 至 2017-11-23。
   - Netflix 買下後把前兩部重剪成 22 集（第 1 部 13 集，2017-12-20 上架；第 2 部 9 集，2018-04-06 上架），每集約 50 分鐘。
   - 第 3 部 8 集（2019-07-19）、第 4 部 8 集（2020-04-03）、第 5 部 10 集分兩卷（2021-09-03、2021-12-03），都是 Netflix 製作。
   - 所以 Wikipedia／IMDb 的 41 集＝15＋26（以原播計）；**在 Netflix 上看到的是 22＋26＝48 集**。infobox 註解特別寫「Do not change this entry to the 48, which include the Netflix re-edited 22 episodes」。
   - 片長 67–77 分鐘（Antena 3）、42–76 分鐘（Netflix）。
   - **製作國與語言：西班牙、西班牙語**（infobox `country = Spain`、`language = Spanish`）。衍生作品有《紙房子：韓國篇》與《柏林》（infobox `related`）。
   來源：同上、https://en.wikipedia.org/wiki/List_of_Money_Heist_episodes （read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：西班牙 **16**、美國 **TV-MA**、台灣 **16+**。Parents Guide：Sex & Nudity **Moderate**（627/1905）、Violence & Gore **Moderate**（407/776）、Profanity **Moderate**（349/788）、Alcohol, Drugs & Smoking **Mild**（457/746）、Frightening **Moderate**（349/701）。投稿提到：全劇兩起性暴力，搶匪與人質雙方都有性威脅；女性胸部、男女臀部裸露，人質被脫光；未經同意拍下女性裸露照片；槍傷與手術特寫，第 4 部「most violent」，有刑求、假處決、上吊（「shocking … for people who have experience with suicides」）；f-word、c-word；抽菸、大麻與古柯鹼。來源：https://www.imdb.com/title/tt6468322/parentalguide/ （read）
5. **評分**：RT `/tv/money_heist/s01`（頁名「Money Heist: Part 1」）Tomatometer **100%**（6 則），Popcornmeter **86%**（1,000+）；**無 Critics Consensus**（評論不足）。來源：https://www.rottentomatoes.com/tv/money_heist/s01 （read）。IMDb **8.2**（625K）（cache）。
6. **推薦 tag**（7 類：ABCDEFG）：
   - A：IntlEmmy Drama 2018（win）；Platino Series 2020（win）；Feroz Drama 2018（nom）；Feroz Drama 2020（nom）
   - B：BBC2021 #43
   - C：IMDb 8.2（625K）
   - D：Netflix 非英語影集歷來 #4 Part 4 106.0M（另 #6 Part 5 99.2M、#7 Part 3 80.0M；H1 2025 目錄片 >100M 小時）；Nielsen 美國串流 #10（2021-08-30 週，Part 5，452M 分鐘）
   - E：Parrot GDA 2021 Most In-Demand European Export（另 2021-12 平均需求 110.4×、西語劇 travelability #1 59.0×）；Google 全球 2020 #3
   - F：PTT〈看完紙房子求西班牙劇〉原 PO 推；PTT 列表第 1 頁 20 篇（結局串 38 推）；Dcard 2025 私藏清單串 2（「看原版不要看韓版」「一生推」）
   - G：Netflix 台灣週榜第 5 部抽樣最高 #3（累計 5 週）＋第 1 部 1 週 #8
   - 註：fans 檔另記後三季負評串（PTT〈345季難看到爆〉原 PO＋附和約 20，多數說前兩部好看），依規則不列 tag；寫作時建議分季評價。
7. **前置作品**：沒有，原創劇本（導言只寫「created by Álex Pina」，沒有 `based_on`）。來源：同欄位 2（read）。
8. **台灣串流**：Netflix（Netflix-acquired from Antena 3; Parts 1–5）：https://www.netflix.com/tw/title/80192098 （lead）。證據：Netflix zh_tw newsroom, 2020-07-31 (https://about.netflix.com/zh_tw/news/la-casa-de-papel-p-5-the-heist-comes-to-an-end)；Yahoo TW, 2021-09-06「台灣人氣No.1《紙房子》第5部…」。2026 TW coverage of 《柏林》 calls it「Netflix《紙房子》衍生劇」but does not state the parent show's availability. — **licensed-old (evidence 2021)**。Netflix-branded worldwide, so lapse risk is low.

## 2. Berlin (Money Heist spin-off)

1. **片名**：**柏林**（series）；各季標題《柏林：巴黎皇家珠寶》（S1, retitled）與《柏林：抱銀貂的女子》（S2）（zh-Wikipedia; Netflix TW page title as indexed; TW media）／*Berlín*（*La casa de papel: Berlín*）／*Berlin*（also *Money Heist: Berlin*）／IMDb `tt16288804`（**只對應 S1**《Berlin and the Jewels of Paris》，TV Mini Series 2023）
2. **劇情**：Álex Pina 與 Esther Martínez Lobato 為 Netflix 創作的《紙房子》前傳，講搶匪「柏林」（Andrés de Fonollosa）在本傳之前的人生。第 1 季他在巴黎召集團隊，一夜偷走價值 4,400 萬歐元的珠寶。Wikipedia：「A prequel to Money Heist, it focuses on the life of Andrés de Fonollosa, aka "Berlin", before the events of the first two seasons of the original series.」來源：https://en.wikipedia.org/wiki/Berlin_(Spanish_TV_series) （read）；巴黎珠寶設定取自 IMDb 簡介（cache）。
3. **季數與狀態**：2 季 16 集，每季 8 集（導言「consists of eight episodes」指 S1；infobox 總數 16）。S1 2023-12-29 上架；2024-02-19 續訂，S2《Berlin and the Lady with an Ermine》2026-05-15 上架。每季當成獨立迷你劇發行。**已完結**：Wikipedia「The series creator has announced that there will not be a third season」。每集 41–81 分鐘。**製作國：西班牙**；**語言：西班牙語與法語**（infobox `language = Spanish and French`；故事在巴黎）。製作 Vancouver Media，頻道 Netflix。來源：同上（read）
4. **分級**（S1 條目）：IMDb 標題列 **TV-MA**（cache）。Certifications：西班牙 **16**、美國 **TV-MA**、台灣 **16+**。Parents Guide：Sex & Nudity **Mild**（54/175）、Violence & Gore **Moderate**（22/46）、Profanity **Moderate**（21/37）、Alcohol, Drugs & Smoking **Mild**（24/40）、Frightening **Moderate**（16/36）。投稿只寫到性方面：調情對話、監視器畫面裡穿內褲跳舞、餐廳廁所性邀約、一場性愛戲。來源：https://www.imdb.com/title/tt16288804/parentalguide/ （read）。S2 條目沒查。
5. **評分**：RT `/tv/berlin_2023/s01`（頁名「Berlin: The Jewels of Paris」）Tomatometer **70%**（10 則），Popcornmeter **63%**（250+）；**無 Critics Consensus**。來源：https://www.rottentomatoes.com/tv/berlin_2023/s01 （read；slug 用 Groundlane 搜尋確認）。IMDb（S1 條目）**7.1**（44K）（cache）。
6. **推薦 tag**（4 類：CDFG）：
   - C：IMDb「Berlin and the Jewels of Paris」7.1（44K）
   - D：Netflix H1 2024 49M（另 H2 2023 11M、H1 2026 S2 28M）
   - F：PTT 心得（列表，2024-01，13 推）；Dcard 第 2 季心得 原 PO「喜愛紙房子的趕快去看」
   - G：Netflix 台灣週榜 2024-01-07 #8（累計 1 週）
7. **前置作品／要不要先看紙房子**：是《紙房子》前傳（`related = Money Heist`；導言「A prequel to Money Heist … before the events of the first two seasons of the original series」）。時間線在本傳之前，劇情上不必先看；但柏林這個角色的命運、教授的客串（RT 頁評論摘要提到「a late-season cameo by The Professor is a total treat for the fans」，snippet）是給本傳觀眾的彩蛋。建議：看過紙房子前兩部再看最順，沒看過也能獨立看（編輯判斷，來源沒有給觀看順序建議）。
8. **台灣串流**：Netflix（original），S1–S2（final; no S3）。S2 page：https://www.netflix.com/tw/title/82152349 （lead）。證據：Yahoo TW（文／Sophie Yeh），2026-06-18：「Netflix 5月片單話題劇《柏林：抱銀貂的女子》… 是西班牙全球爆火影集《紙房子》衍生劇的續作」。— **confirmed（Taiwan media, 2026-06）**

## 3. Elite

1. **片名**：菁英殺機（Netflix TW page title as indexed; TW media）／*Élite*／*Elite*／IMDb `tt7134908`
2. **劇情**：Carlos Montero 與 Darío Madrona 為 Netflix 創作的西班牙青少年劇。三名勞工階級學生拿獎學金進入貴族私校 Las Encinas，和富家同學之間的摩擦最後釀成一樁命案。Wikipedia：「The show is set in Las Encinas, a fictional elite high school which caters to privileged and wealthy teenagers. Elite initially focuses on three working-class students who win their enrollment … through a scholarship program」。命案設定取自 IMDb 簡介「The friction that ensues results in a murder」（cache）。來源：https://en.wikipedia.org/wiki/Elite_(TV_series) （read）
3. **季數與狀態**：8 季 64 集（每季 8 集），2018-10-05 至 2024-07-26，**已完結**（「The eighth and final season was released on 26 July 2024」）。另有 4 組短篇（每組 3 集、每集 10–15 分鐘），Wikipedia 說明它們是銜接第 4 季的小故事，不是衍生劇。每集 41–61 分鐘。**製作國：西班牙**；**語言：西班牙語**。製作 Zeta Producciones，頻道 Netflix。來源：同上、https://en.wikipedia.org/wiki/List_of_Elite_episodes （read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：西班牙 **18**（另列「16 some episodes」）、美國 **TV-MA**、台灣 **16+**。Parents Guide：Sex & Nudity **Severe**（1029/1369）、Violence & Gore **Mild**（236/469）、Profanity **Moderate**（231/435）、Alcohol, Drugs & Smoking **Severe**（290/470）、Frightening **Mild**（212/403）。投稿提到：大量性愛戲與裸露（S8E7 女性正面全裸、多人性愛、雜交派對），也有亂倫、性侵、未經同意偷拍；青少女被獎盃砸頭致死、青少年被玻璃瓶刺中心臟；未成年飲酒、古柯鹼交易、多名角色用藥過量；第 4 季性內容最多、第 5 季派對與毒品最重。來源：https://www.imdb.com/title/tt7134908/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **100%**（14 則），Popcornmeter **83%**（500+）。Consensus：「Elite is highly digestible, technically strong trash TV for anyone with a guilty pleasure palate.」來源：https://www.rottentomatoes.com/tv/elite/s01 （read）。IMDb **7.1**（104K）（cache）。
6. **推薦 tag**（4 類：ACEF）：
   - A：Feroz Drama 2019（nom）
   - C：IMDb 7.1（104K）
   - E：Parrot 西語劇 travelability #2（PARES，未標日期）
   - F：PTT〈推薦 Netflix 西班牙劇 Elite 菁英殺機 S1+S2〉原 PO＋正評約 14（負評 3，多數理由是顏值）；PTT 列表 20 篇（2018–2023）；Dcard〈七部西班牙劇〉原 PO＋B25
   - 註：fans 檔提醒推文多講顏值或「八點檔但爽快」，適合放「好追」而非「代表作」。
7. **前置作品**：沒有，原創劇本。來源：同欄位 2（read；導言只寫 created by，沒有 `based_on`）。
8. **台灣串流**：Netflix（original），S1–S8（S8 final, 2024-07-26）：https://www.netflix.com/tw/title/80200942 （lead）。證據：udn 女子漾，2024-06-27（https://woman.udn.com/woman/story/123164/8059023）：「Netflix影集《菁英殺機：第 8 季》7/26」in its Netflix July list。— **confirmed（Taiwan media, 2024-06）**

## 4. One Hundred Years of Solitude

1. **片名**：百年孤寂（TW media; zh-Wikipedia）／*Cien años de soledad*／*One Hundred Years of Solitude*／IMDb `tt9892936`
2. **劇情**：改編馬奎斯 1967 年同名小說的哥倫比亞劇。Buendía 家族七代人在虛構小鎮馬康多的愛、遺忘與宿命。Wikipedia：「a Colombian television series based on Gabriel García Márquez's 1967 novel of the same name.」IMDb 簡介：「In the timeless town of Macondo, seven generations of the Buendía family navigate love, oblivion and the inescapability of their past and their fate.」（cache）。來源：https://en.wikipedia.org/wiki/One_Hundred_Years_of_Solitude_(TV_series) （read）
3. **季數與狀態**：2 季（Netflix 稱 Part 1／Part 2）16 集，**已完結**。S1 8 集 2024-12-11 一次上架；S2 前 7 集 2026-08-05 上架、完結篇 2026-08-26。每集 59–68 分鐘。**製作國：哥倫比亞**（`country = Colombia`）；語言欄是 Plainlist 未抽到內容，tw-availability-1 引 Yahoo TW 2024-04-18 說馬奎斯堅持以西班牙語改編。製作 Dynamo，頻道 Netflix。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：哥倫比亞 **18**、美國 **TV-MA**、台灣 **16+**。Parents Guide：Sex & Nudity **Severe**（148/275）、Violence & Gore **Moderate**（32/92）、Profanity **Mild**（40/59）、Alcohol, Drugs & Smoking **Mild**（42/57）、Frightening **Moderate**（25/59）。投稿提到：兩場兒童裸露（E1 男孩、E8 女孩，都只拍背面）、洗澡與性愛戲有女性胸部裸露；動物死亡（E1 驢子墜崖、E2 宰豬）、E1 有人被矛刺穿脖子失血而死。來源：https://www.imdb.com/title/tt9892936/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **87%**（30 則），Popcornmeter **90%**（500+）。Consensus：「One Hundred Years of Solitude faithfully realizes Gabriel García Márquez's seminal novel with sumptuous polish, making for an adaptation that is nothing short of magical.」來源：https://www.rottentomatoes.com/tv/one_hundred_years_of_solitude/s01 （read）。IMDb **8.3**（23K）（cache）。
6. **推薦 tag**（6 類：ABCDEF；merged 檔寫 7 類，G 是缺席紀錄，已刪）：
   - A：Platino Series 2025（win）；IntlEmmy Actor 2025（nom，Diego Vásquez）
   - B：THR2024（Fienberg #10）
   - C：IMDb 8.3（23K）
   - D：Netflix H2 2024 9M（breakout；另 H1 2025 5M）
   - E：Parrot PARIB26（被當成文學 IP 範例，「massive international attention」）
   - F：PTT 列表 約 15 篇（2024-12～2026-11，〈E1-8〉27 推、新聞 38 推）
7. **前置作品**：**有原著**，馬奎斯長篇小說《百年孤寂》（1967；`based_on`）。不必先讀；讀過的觀眾可對照改編。來源：同欄位 2（read）。「不必先讀」是編輯判斷。
8. **台灣串流**：Netflix（original），Part 1（2024, 8 eps）＋Part 2（2026, 8 eps）。Global ID 81417794 from the Netflix trailer description（lead）。證據：瘋先生 mrmad，2026-08-24（https://mrmad.com.tw/netflix-august-2026-editors-picks）：「Netflix《百年孤寂》第2部 … 前7集已於2026年8月5日上線，最終章則預計8月26日推出」。Also 蕃新聞 2026-08-01。— **confirmed（Taiwan media, 2026-08）**。Complete（16 eps）。

## 5. The Eternaut

1. **片名**：深空永航（Netflix TW page as indexed:「Watch 深空永航」, 2025, 共 6 集; TW media）／*El Eternauta*／*The Eternaut*／IMDb `tt27740241`
2. **劇情**：Bruno Stagnaro 改編阿根廷經典漫畫的科幻生存劇。一場致命降雪奪走數百萬人性命，Juan Salvo（Ricardo Darín）和倖存者對抗受隱形力量操控的外星威脅。Wikipedia：「an Argentine science fiction television series created by Bruno Stagnaro, based on the classic and acclaimed comic book The Eternaut, first published in 1957 by Héctor Germán Oesterheld and Francisco Solano López.」降雪與外星設定取自 IMDb 簡介（cache）。來源：https://en.wikipedia.org/wiki/The_Eternaut_(TV_series) （read）
3. **季數與狀態**：已播 1 季 6 集（infobox），2025-04-30 在 Netflix 上架，每集 44–68 分鐘。IMDb 標題頁顯示「Episodes 7」（cache），與 Wikipedia、Netflix TW 頁（共 6 集）不一致，以 Wikipedia 為準。**續季**：2025-05-01 Netflix 確認第 2 季，「which will conclude the series」；`last_aired = present`。第 2 季上線日本輪沒有抽到。**製作國：阿根廷**；**語言：西班牙語**（infobox；版權方要求「filmed in Buenos Aires and spoken in Spanish」）。製作 K&S Films 與 Netflix。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：阿根廷 **16**、美國 **TV-MA**、台灣 **16+**。Parents Guide：Sex & Nudity **None**（53/82）、Violence & Gore **Moderate**（23/51）、Profanity **Moderate**（26/54）、Alcohol, Drugs & Smoking **Mild**（30/44）、Frightening **Moderate**（22/39）。投稿提到：E4 哺乳特寫；「Typical sci-fi action, there's barely any blood」；大量 f-word 與阿根廷髒話（pelotudo、boludo）；有人抽大麻。來源：https://www.imdb.com/title/tt27740241/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **96%**（24 則），Popcornmeter **88%**（1,000+）。Consensus：「Grounded by layered performances and a foreboding pace, The Eternaut is a post-apocalyptic adventure that derives its thrills from character as much as it does set pieces.」來源：https://www.rottentomatoes.com/tv/the_eternaut/s01 （read）。IMDb **7.2**（38K）（cache）。
6. **推薦 tag**（4 類：ABCE；merged 檔寫 ACEG，見開頭說明）：
   - A：Platino Series 2026（win）；Martín Fierro Cine y Series 2025 Drama（win）；IntlEmmy Actor 2026（nom，Ricardo Darín）
   - B：NYT-Hale-Intl2025（honorable mention；merge.py 誤刪）
   - C：IMDb 7.2（38K）
   - E：Parrot GDA 2025 Most In-Demand Latin American Original（另 PARIB26：230K+ Netflix 新訂戶，2024–2026-09 西語劇拉新效果最高）
7. **前置作品**：**有原著**，Oesterheld 編劇、Solano López 作畫的阿根廷漫畫《El Eternauta》（1957 起連載；`based_on`）。不必先讀（編輯判斷）。來源：同欄位 2（read）。
8. **台灣串流**：Netflix（original），S1（6 eps; S2 announced）：https://www.netflix.com/tw/title/80216888 （lead）。證據：udn 女子漾，2025-05-18（https://woman.udn.com/woman/story/123164/8747528）：「Netflix新上線的阿根廷改編影集《深空永航》」。— **confirmed（Taiwan media, 2025-05）**

## 6. Dark

1. **片名**：闇（Netflix TW page title as indexed; TW media）／*Dark*／IMDb `tt5753856`
2. **劇情**：Baran bo Odar 與 Jantje Friese 創作的德國科幻懸疑劇，Wikipedia 導言引用的 Netflix 新聞稿標題稱它是「The First Netflix Original Series Produced In Germany」。虛構小鎮 Winden 有孩子失蹤，四個家族追查真相，揭開橫跨幾代人的時間旅行陰謀。Wikipedia：「The story primarily follows four families from the fictional town of Winden, Germany, as they pursue the truth in the aftermath of a child's disappearance, unraveling a sinister time travel conspiracy that spans several generations.」來源：https://en.wikipedia.org/wiki/Dark_(TV_series) （read）
3. **季數與狀態**：3 季 26 集（10／8／8），2017-12-01 至 2020-06-27，**已完結**（「a third and final season was announced … released on 27 June 2020」）。每集 44–73 分鐘。**製作國：德國**；**語言：德語**（另列德國手語）。製作 Wiedemann & Berg Television，頻道 Netflix。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：德國 **16**、美國 **TV-MA**、台灣 **16+**。Parents Guide：Sex & Nudity **Moderate**（644/1782）、Violence & Gore **Moderate**（372/638）、Profanity **Moderate**（278/581）、Alcohol, Drugs & Smoking **Mild**（401/599）、Frightening **Moderate**（324/604）。投稿提到：第 1 集開場性愛戲有胸部裸露、暗示亂倫；多名兒童眼部被燒毀、有人砸碎孩童頭骨；第 1 集有人上吊自殺；鶴嘴鋤殺人、孕婦流產暗示；髒話很少。來源：https://www.imdb.com/title/tt5753856/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **90%**（50 則），Popcornmeter **93%**（5,000+）。Consensus：「Dark's central mystery unfolds slowly, both tense and terrifying, culminating in a creepy, cinematic triumph of sci-fi noir.」來源：https://www.rottentomatoes.com/tv/dark/s01 （read）。IMDb **8.7**（570K）（cache）。
6. **推薦 tag**（3 類：BCF）：
   - B：BBC2021 #58
   - C：IMDb 8.7（570K）
   - F：PTT 闇全劇心得 原 PO＋正評約 16；PTT〈比闇更腦洞〉原 PO＋約 8；PTT〈歐洲小鎮〉串 4；Dcard 必看串 1（「燒腦神劇」）
   - 註：沒有 G（第 3 季 2020-06 上架，早於 Netflix 台灣週榜 2021-06 起的紀錄）；fans 檔記常見抱怨是臉盲、角色太多。
7. **前置作品**：沒有，原創劇本。來源：同欄位 2（read）。
8. **台灣串流**：Netflix（original），S1–S3：https://www.netflix.com/tw/title/80100172 （lead）。證據：電影神搜，2020-06-16（https://news.agentm.tw/112639/）：「前兩季共 18 集已在台灣 Netflix 上線播出，第三季最終季將於 6 月 27 日起上架」。DramaQueen 2020-05-26 and 2020-06-15。— **licensed-old（evidence 2020）**。Netflix original。

## 7. 1899

1. **片名**：1899（Netflix TW page title as indexed; zh-Wikipedia「台灣: 1899」）／*1899*／IMDb `tt9319668`
2. **劇情**：《闇》原班主創 Jantje Friese 與 Baran bo Odar 的多語科幻懸疑劇。1899 年從歐洲駛往紐約的移民船，在海上遇到失蹤四個月的姊妹船，船上乘客來自多國、各說母語。IMDb 簡介：「Multinational immigrants traveling from the old continent to the new encounter a nightmarish riddle aboard a second ship adrift on the open sea.」（cache）Wikipedia：「a multilingual German mystery science fiction television series」。來源：https://en.wikipedia.org/wiki/1899_(TV_series) （read）。「失蹤四個月」本輪來源沒寫到，**寫作時不要用**。
3. **季數與狀態**：1 季 8 集，2022-11-17 在 Netflix 上架，每集 50–62 分鐘。**2023-01-02 被取消**（「The series was cancelled in January 2023」），故事停在未完結狀態。**製作國：德國**（`country = Germany`；製作 Dark Ways）。**語言：多語**：infobox 依序列 English、Spanish、French、Polish、German、Danish、Portuguese、Cantonese，英語列第一。主創在 Deadline 2021-05-03 訪談說：「we never wanted to have characters from different countries but everyone speaks English」。**沒有單一主要語言**，卡片應標「德國製作、多語（英語比例高）」。Netflix 上的預設音軌本輪沒查。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：德國 **16**、美國 **TV-MA**、台灣 **15+**。Parents Guide：Sex & Nudity **Moderate**（205/689）、Violence & Gore **Moderate**（74/168）、Profanity **Moderate**（66/150）、Alcohol, Drugs & Smoking **Mild**（106/148）、Frightening **Moderate**（58/171）。投稿提到：一場強暴（無裸露）、穿著部分衣物的性愛；武器殺人與屍體；自殺題材。來源：https://www.imdb.com/title/tt9319668/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **77%**（44 則），Popcornmeter **73%**（1,000+）。Consensus：「1899 navigates its multicultural passengers through an atmospheric mystery and delivers a suspenseful journey, even if it may never reach a satisfying destination.」來源：https://www.rottentomatoes.com/tv/1899/s01 （read）。IMDb **7.3**（127K）（cache）。
6. **推薦 tag**（**2 類：CF**；merged 檔寫 CFG，G 是缺席紀錄，已刪）：
   - C：IMDb 7.3（127K）
   - F：PTT〈比闇更腦洞〉串 1；PTT 列表 13 篇（〈第二季取消續訂〉91 推；褒貶互見，含〈1899爛爆竟然評價高？〉23 推）
   - 註：**少於 3 類**。fans 檔另記 PTT 闇心得串 2 人說不如闇、上架後 2 週沒進台灣週榜。
7. **前置作品**：沒有原著，原創劇本。和《闇》同一組主創，但故事無關，不必先看《闇》（編輯判斷；Wikipedia 只寫兩人共同創作）。被取消、沒有結局這點要先告訴讀者。來源：同欄位 2（read）。
8. **台灣串流**：Netflix（original），single season（cancelled）：https://www.netflix.com/tw/title/80214497 （lead）。證據：GQ Taiwan，2022-11-30（https://www.gq.com.tw/entertainment/article/1899-netflix-%E7%B6%B2%E9%A3%9B-%E4%BA%AE%E9%BB%9E）：「Netflix 驚悚影集《1899》5 大亮點」。Netflix zh_tw newsroom 2021-05-03（production announcement）。— **licensed-old（evidence 2022）**。Netflix original。tw-availability-1 的 scope check：「It is a German production but not a German-language show.」

## 8. Dear Child

1. **片名**：**親愛的孩子**（Netflix TW page as indexed:「Watch 親愛的孩子」, 2023, 迷你影集; TW media）／*Liebes Kind*／*Dear Child*／IMDb `tt20863760`
2. **劇情**：Isabel Kleefeld 與 Julian Pörksen 編導、改編 Romy Hausmann 小說的德國犯罪迷你劇。一名神秘女子逃離囚禁，線索把警方帶回 13 年前一樁懸而未破的失蹤案。Wikipedia：「a German crime drama miniseries … Based on Romy Hausmann's book」。IMDb 簡介：「A mysterious woman's escape from her harrowing captivity points investigators toward the dark truth behind an unsolved disappearance 13 years earlier.」（cache）。來源：https://en.wikipedia.org/wiki/Dear_Child （read）
3. **季數與狀態**：迷你劇 6 集，2023-09-07 在 Netflix 上架，每集 45–50 分鐘，**已完結**（抽取的段落沒有續季消息）。**製作國：德國**；**語言：德語**。製作 Constantin Film 與 Netflix。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：德國 **16**、美國 **TV-MA**、台灣 **15+**。Parents Guide：Sex & Nudity **None**（38/73）、Violence & Gore **Moderate**（14/34）、Profanity **Mild**（12/28）、Alcohol, Drugs & Smoking **Mild**（16/27）、Frightening **Moderate**（16/32）。投稿提到：強暴與性侵是暗示、沒有畫面；女子長期被毆打、綁住、嚴重燒傷；殘缺屍體、器官摘除、手術畫面、炸彈炸死人；孩子們的行為「very unsettling」；有男子對倒地女子小便的羞辱場面。來源：https://www.imdb.com/title/tt20863760/parentalguide/ （read）
5. **評分**：RT `/tv/dear_child/s01`（頁名「Limited Series」）Tomatometer **100%**（11 則），Popcornmeter **82%**（250+）；**無 Critics Consensus**。來源：https://www.rottentomatoes.com/tv/dear_child/s01 （read）。IMDb **7.3**（36K）（cache）。
6. **推薦 tag**（3 類：ACD）：
   - A：IntlEmmy TV Movie/Mini 2024（win）；DFP Drama-Serie 2024（nom）
   - C：IMDb 7.3（36K）
   - D：Netflix H2 2023 53M（stand-out）
7. **前置作品**：**有原著**，Romy Hausmann 小說《Liebes Kind》（英譯 Jamie Bulloch；`based_on`）。不必先讀（編輯判斷）。來源：同欄位 2（read）。
8. **台灣串流**：Netflix（original），6-ep miniseries：https://www.netflix.com/tw/title/81513233 （lead）。證據：風傳媒，2023-09-20（https://www.storm.mg/lifestyle/4871770）：Netflix September top-10 article lists「8.《親愛的孩子》（Dear Child）」and its global non-English #1。— **licensed-old（evidence 2023）**。Netflix original。

## 9. Unorthodox

1. **片名**：**出走布魯克林**（Netflix TW page as indexed; Vogue Taiwan）／*Unorthodox*／IMDb `tt9815454`
2. **劇情**：Anna Winger 與 Alexa Karolinski 創作、Maria Schrader 執導的德國迷你劇，取材自 Deborah Feldman 2012 年自傳。極端正統派猶太社群的年輕女子逃離包辦婚姻與教團，到國外重新開始（IMDb：「flees her arranged marriage and religious community to start a new life abroad」，cache）。目的地與社群所在地本輪來源沒有原句，寫作前要補。Wikipedia：「Inspired by Deborah Feldman's 2012 autobiography, Unorthodox: The Scandalous Rejection of My Hasidic Roots, it is the first Netflix series to be primarily in Yiddish.」逃婚設定取自 IMDb 簡介（cache）。來源：https://en.wikipedia.org/wiki/Unorthodox_(miniseries) （read）
3. **季數與狀態**：迷你劇 4 集，2020-03-26 在 Netflix 上架，每集 52–54 分鐘，**已完結**。**製作國：德國**（infobox `country` 只列 Germany；製作 Studio Airlift、Real Film Berlin）。**語言：以意第緒語為主**，infobox 列 English、Yiddish、German，內文「The show has language switching from English to Yiddish to German」，並強調「the first Netflix series to be primarily in Yiddish」。fans 檔把它標成「美德合拍」並排除，與 Wikipedia 不符，以 Wikipedia 為準。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：德國 **12（self-applied）**、美國 **TV-MA**、台灣 **13+（self-applied）**。Parents Guide：Sex & Nudity **Moderate**（42/131）、Violence & Gore **Mild**（35/60）、Profanity **Mild**（15/25）、Alcohol, Drugs & Smoking **Mild**（44/52）、Frightening **Mild**（21/37）。投稿提到：E4 數秒男性正面全裸、E2 浸禮池（mikveh）女性全裸；新婚性行為帶來劇痛（陰道痙攣、擴張器的討論），「can be emotional to some viewers」；兩名男子去妓院。髒話極少。來源：https://www.imdb.com/title/tt9815454/parentalguide/ （read）
5. **評分**：RT `/tv/unorthodox/s01`（頁名「Miniseries」）Tomatometer **96%**（50 則），Popcornmeter **83%**（500+）。Consensus：「Unorthodox adapts its source material with extreme care, crafting a series that is at once intimate and urgent, all centered around Shira Haas' captivating performance.」來源：https://www.rottentomatoes.com/tv/unorthodox/s01 （read）。IMDb **8.0**（100K）（cache；候選檔記 101K）。
6. **推薦 tag**（3 類：ABC）：
   - A：Emmy Limited 2020（nom）；GG Limited 2021（nom）
   - B：G2020 #11
   - C：IMDb 8.0（101K）
   - 註：fans 檔把本劇放在排除區（判為美德合拍、意第緒語＋英語），所以沒有 F/G。
7. **前置作品**：**有原著**，Deborah Feldman 回憶錄《Unorthodox: The Scandalous Rejection of My Hasidic Roots》（2012）。劇集是「inspired by」，不是逐字改編。不必先讀（編輯判斷）。來源：同欄位 2（read）。
8. **台灣串流**：Netflix（original），4-ep miniseries：https://www.netflix.com/tw/title/81019069 （lead）。證據：Vogue Taiwan，2020-04-08（https://www.vogue.com.tw/entertainment/article/unorthodox-netflix）：「《出走布魯克林 Unorthodox》」。— **licensed-old（evidence 2020）**。Netflix original。

## 10. La Palma

1. **片名**：逃離火山島（Netflix TW page title as indexed; TW media）／*La Palma*／IMDb `tt30317229`
2. **劇情**：挪威災難迷你劇。挪威一家人到加那利群島的拉帕爾馬島度假，一名研究員發現火山即將噴發、可能引發大海嘯。Wikipedia：「a Norwegian disaster drama miniseries inspired by the Cumbre Vieja tsunami hazard hypothesis and partially based on the 2021 Cumbre Vieja volcanic eruption.」家庭度假設定取自 IMDb 簡介（cache）。來源：https://en.wikipedia.org/wiki/La_Palma_(miniseries) （read）
3. **季數與狀態**：迷你劇 4 集，2024-12-12 在 Netflix 上架，每集 39–50 分鐘，**已完結**。**製作國：挪威**；**語言：挪威語**（infobox 註腳「with some dialogue in English and Spanish」）。主要在拉帕爾馬島、部分在特內里費島拍攝。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：挪威 **12**（re-rating, Netflix rating；原 15 已撤回）、美國 **TV-MA**、台灣 **15+**。Parents Guide：Sex & Nudity **Mild**（33/96）、Violence & Gore **Mild**（26/40）、Profanity **Moderate**（15/51）、Alcohol, Drugs & Smoking **Mild**（28/36）、Frightening **Moderate**（19/33）。投稿提到：燒傷屍體的驗屍照片；第 2、3 集 f-word 很多；兩名少女接吻。來源：https://www.imdb.com/title/tt30317229/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **100%**（6 則），Popcornmeter **30%**（500+）；**無 Critics Consensus**。影評與觀眾落差極大。來源：https://www.rottentomatoes.com/tv/la_palma/s01 （read）。IMDb **6.2**（28K）（cache）。
6. **推薦 tag**（4 類：CDFG）：
   - C：IMDb 6.2（28K）
   - D：Netflix 非英語影集歷來 #8 70.3M（另 H2 2024 52M）
   - F：PTT 新聞串 37 推：正評約 6、負評約 8（褒貶互見，十多人罵女兒角色）
   - G：Netflix 台灣週榜抽樣 2 週（最高 #2，累計 3 週）；Yahoo 奇摩「台灣 Netflix 從第八名爬升至第 2 名」
   - 註：fans 檔結論「觀看高、口碑差」。F 那則是褒貶互見，fans 檔計入；若主稿只收正面訊號，這部剩 CDG 仍是 3 類。
7. **前置作品**：沒有原著；取材自 Cumbre Vieja 海嘯假說與 2021 年真實火山噴發。來源：同欄位 2（read）。
8. **台灣串流**：Netflix（original），4-episode miniseries：https://www.netflix.com/tw/title/81640070 （lead）。證據：Yahoo TW，2024-12-18「台灣Netflix排行榜竄紅！挪威災難劇《逃離火山島》…」；電影神搜，2024-12-24（https://news.agentm.tw/311633）。Titles/dates from search index; articles not opened。— **confirmed（Taiwan media, 2024-12）**

## 11. Norsemen

1. **片名**：**維京人的挑戰**（DramaQueen https://www.dramaqueen.com.tw/tvshow/Norsemen.html：「發行：NRK1,Netflix(台灣)」；台灣最新季首播 2020.07.22）／*Vikingane*／*Norsemen*／IMDb `tt5905354`（IMDb 標題頁主標題是「Vikingane」，original title 欄寫「Norsemen」）
2. **劇情**：Jon Iver Helgaker 與 Jonas Torgersen 編導的挪威喜劇，講西元 790 年前後 Norheim 村一群維京人的日常，用現代職場與政治的語氣演古代維京生活。Wikipedia：「a Norwegian comedy television series about a group of Vikings living in the village of Norheim around the year 790.」來源：https://en.wikipedia.org/wiki/Norsemen_(TV_series) （read）。「用現代語氣演古代」是編輯描述，來源沒有這句。
3. **季數與狀態**：3 季 18 集（第 1 季 6 集），2016-10-21 至 2020-03-13，每集約 30 分鐘。**已完結**：2020 年 9 月宣布取消、不拍第 4 季。**製作國：挪威**（NRK 委製、Viafilm 製作）。**語言與版本**：infobox `language` 列「Norwegian (Norway)、English (International)」，`channel` 列「NRK1 (Norway)、Netflix (International)」；內文「it was recorded simultaneously in both Norwegian and English-language versions by filming each scene twice」。也就是**每場戲拍兩次，挪威語版在 NRK 播、英語版給 Netflix 國際發行**；tw-availability-1 另記 Netflix 頁面音軌為「English [Original]」。台灣 Netflix 看到的是英語版，卡片要標明。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：挪威 **12（TV rating）**、美國 **TV-MA**、**台灣：無資料**。Parents Guide：Sex & Nudity **Moderate**（32/103）、Violence & Gore **Severe**（35/49）、Profanity **Mild**（16/33）、Alcohol, Drugs & Smoking **Mild**（25/35）、Frightening **Mild**（21/44）。投稿提到：第 1 季一對夫妻「演出」強暴情境才能行房，有自慰與肛交的聲音；長時間男性下體裸露（懲罰場面）；大量流血的戰爭與刑求；喜劇化但令人不適的儀式性自殺；喝到昏迷。來源：https://www.imdb.com/title/tt5905354/parentalguide/ （read）
5. **評分**：RT `/tv/norsemen/s01` 轉址到 `/tv/vikingane/s01`（頁名「Vikingane: Season 1」）Tomatometer **100%**（5 則），Popcornmeter **88%**（250+）；**無 Critics Consensus**。來源：https://www.rottentomatoes.com/tv/vikingane/s01 （read）。IMDb **7.7**（25K）（cache）。
6. **推薦 tag**（3 類：ABC）：
   - A：Gullruten 最佳幽默節目 2017（win）；Gullruten 最佳幽默節目 2020（win）
   - B：G2017 #29
   - C：IMDb 7.7（25K）
7. **前置作品**：沒有，原創劇本。來源：同欄位 2（read）。
8. **台灣串流**：Netflix，S1–S3：https://www.netflix.com/tw/title/80180182 （no TW page title was indexed; lead only）。證據：DramaQueen show page（TW latest season premiere 2020-07-22）。No dated TW news article found。— **licensed-old（evidence 2020）**。tw-availability-1 的 scope check：「In Taiwan, viewers get the English-language version, so it fails the non-English test as watched in Taiwan.」（使用者 2026-11-30 決定照收，卡片標語言。）

## 12. Borgen

1. **片名**：權力的堡壘（DramaQueen; TW media）。S4＝**權力的堡壘：無上榮耀**（Netflix TW page title as indexed）／*Borgen*（S4 *Riget, Magten og Æren*／*Power & Glory*）／IMDb `tt1526318`（**只含 S1–3**）
2. **劇情**：Adam Price 主導、與 Jeppe Gjervig Gram、Tobias Lindholm 共同編寫的丹麥政治劇，講中間黨黨魁 Birgitte Nyborg 意外成為丹麥首位女首相，以及權力如何改變她。IMDb 簡介：「A political drama about a prime minister's rise to power, and how power changes a prime minister.」（cache）。Wikipedia 說明劇名是丹麥國會、首相府、最高法院所在的克里斯蒂安堡宮的俗稱。來源：https://en.wikipedia.org/wiki/Borgen_(TV_series) （read）。「中間黨黨魁、首位女首相」本輪來源沒有抽到原句，**寫作前要補查**。
3. **季數與狀態**：4 季 38 集。S1–S3 由 DR 自製，各 10 集（「Two more seasons, each also ten episodes long」），S1 2010-09-26 首播，S2 2011 年 9 月、S3 2013 年 1 月；九年後的 2022 年 2 月推出 8 集第 4 季《Power & Glory》，由 SAM Productions 替 DR 製作、與 Netflix 合作。infobox `network = DR1`、`last_aired = 2022-04-03`。每集 55–59 分鐘。抽取段落沒有第 5 季消息，視為已完結（「讀不到續季」，不是「確認不拍」）。**製作國：丹麥**；**語言：丹麥語**。來源：同上（read）
4. **分級**（S1–3 條目）：IMDb 標題列 **TV-14**（cache）。Certifications：丹麥 **15（TV rating）**、美國 **TV-14**（另列 **TV-MA Netflix rating**）、台灣 **16+（self-applied）**。Parents Guide：Sex & Nudity **Mild**（11/38）、Violence & Gore **Mild**（3/6）、Profanity **Moderate**（8/18）、Alcohol, Drugs & Smoking **Moderate**（1/5）、Frightening **Moderate**（2/4）。票數很少。投稿提到：性愛多在畫面外、只見臀部；S2 有同性戀情曝光的劇情；一名主要角色是童年性侵倖存者，有被父親性侵的閃回；投稿者說髒話「Much stronger than the TV-14 rating」。來源：https://www.imdb.com/title/tt1526318/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **100%**（14 則），Popcornmeter **93%**（100+）。Consensus：「Borgen refreshingly couples an empowering feminist narrative with a clear-eyed view of political machinations -- culminating in a sterling standard bearer for Danish drama.」來源：https://www.rottentomatoes.com/tv/borgen/s01 （read）。Wikipedia 另記 S4 RT 95%（19 則），本輪沒讀 S4 頁。IMDb（S1–3 條目）**8.4**（33K）（cache）。
6. **推薦 tag**（3 類：BCF）：
   - B：BBC2021 #40；G100 #67
   - C：IMDb 8.4（33K）
   - F：DataLounge 多人（弱訊號）
   - 註：F 只有 DataLounge 弱訊號一筆；若主稿不收弱訊號，這部只剩 **2 類（BC）**。
7. **前置作品**：沒有原著。第 4 季是九年後的續作，要從第 1 季看起（編輯判斷：S4 延續 Nyborg 的角色線，Wikipedia「In the fourth season … Nyborg remains as foreign minister」）。來源：同欄位 2（read）。
8. **台灣串流**：Netflix：S4（Netflix co-production, 2022）：https://www.netflix.com/tw/title/81282868 （lead）。S1–S3 apparently also on Netflix TW in 2023。證據：信傳媒 cmmedia，2023-07-24（https://www.cmmedia.com.tw/home/articles/41271）：「Netflix 的丹麥影集「Borgen」… 讓他連追四季」與「Netflix決定讓此劇復活，重拍第四季《權力的堡壘：無上榮耀》」（Taiwan author describing her own binge）。— **licensed-old（evidence 2023）**。S1–S3 are licensed DR content, so lapse risk is real.

## 13. Lupin

1. **片名**：亞森·羅蘋（Netflix TW page title as indexed）。TW media write 亞森羅蘋 without the dot。／*Lupin*／IMDb `tt2531336`
2. **劇情**：George Kay 與 François Uzan 創作的法國懸疑犯罪劇。以盧布朗筆下怪盜亞森·羅蘋為偶像的紳士竊賊 Assane Diop（Omar Sy），要替父親討回富豪家族當年加諸的冤屈。IMDb 簡介：「Inspired by the adventures of Arsène Lupin, gentleman thief Assane Diop sets out to avenge his father for an injustice inflicted by a wealthy family.」（cache）。來源：https://en.wikipedia.org/wiki/Lupin_(French_TV_series) （read）
3. **季數與狀態**：infobox `num_seasons = 3 (4 parts)`、25 集：第 1 部 5 集（2021-01-08）、第 2 部 5 集（2021-06-11）、第 3 部 7 集、第 4 部 8 集（2026-10-23）。第 3 部日期 **infobox 寫 2023-09-29、導言寫 2023-10-05**，兩者不一致，本輪沒查證。`last_aired = present`；Wikipedia 引 Ouest France 2026-03 標題「why it won't be the last」，但抽取段落沒有正式續訂第 5 部的消息（讀不到）。每集 41–53 分鐘。**製作國：法國**；**語言：法語**。頻道 Netflix；製作公司欄是 Plainlist 未抽到。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：法國 **13（self-applied）**、美國 **TV-MA**、台灣 **16+**。Parents Guide：Sex & Nudity **Mild**（164/440）、Violence & Gore **Mild**（114/187）、Profanity **Moderate**（62/164）、Alcohol, Drugs & Smoking **Mild**（89/146）、Frightening **Mild**（81/145）。投稿提到：兩名角色上吊自殺，劇中反覆出現；獄中被牙刷柄刺傷；對主角的種族歧視語言與恐同語言；監獄背景有色情圖片。來源：https://www.imdb.com/title/tt2531336/parentalguide/ （read）
5. **評分**：RT `/tv/lupin/s01`（頁名「Lupin: Part 1」）Tomatometer **98%**（48 則），Popcornmeter **81%**（1,000+）。Consensus：「Omar Sy effortlessly hits every mark in Lupin, an engrossing espionage thriller that lives up to its source material and then some.」來源：https://www.rottentomatoes.com/tv/lupin/s01 （read）。Wikipedia 另記第 4 部 RT 100%（7 則），本輪沒讀該頁。IMDb **7.5**（167K）（cache）。
6. **推薦 tag**（7 類：ABCDEFG）：
   - A：IntlEmmy Drama 2022（nom）；GG Drama 2022（nom）
   - B：G2021 #45
   - C：IMDb 7.5（167K）
   - D：Netflix 非英語影集歷來 #5 Part 1 99.5M（另 #9 Part 2 68.4M；Part 4 於 2026-10-26 週非英語影集 #1）；Nielsen 美國串流 #10（2026-11-02 週，316M 分鐘；來源是低階彙整站 Wisevoter）
   - E：Google 全球 2021 #7
   - F：PTT 列表 20 篇（2021–2026；討論熱但負評多，褒貶互見）
   - G：Netflix 台灣週榜第 3 部 2023-10-08 #6（累計 3 週）＋第 4 部 2026-11-01、11-08 #10（累計 2 週）
7. **前置作品**：**有原著**，Maurice Leblanc 的亞森·羅蘋小說（`based_on`）。劇集不是改編小說情節，而是主角以羅蘋小說為靈感行事（IMDb 簡介「Inspired by the adventures of Arsène Lupin」）；不必先讀，讀過能看懂致敬（編輯判斷）。來源：同欄位 2（read）。
8. **台灣串流**：Netflix（original），Parts 1–4：https://www.netflix.com/tw/title/80994082 （lead）。證據：udn 女子漾，2026-09-24（https://woman.udn.com/woman/story/123164/9774926）：「Netflix 10月新劇推薦10.《亞森羅蘋》第4部 … 上線時間：10月23日」。Earlier：DramaQueen 2023-09-07（Part 3）。— **confirmed（Taiwan media, 2026-09）**。Part 4 since 2026-10-23。

## 14. Call My Agent!

1. **片名**：找我經紀人（換日線 with Netflix TW link）／*Dix pour cent*／*Call My Agent!*／IMDb `tt4277922`
2. **劇情**：Fanny Herrero 創作的法國職場喜劇。巴黎經紀公司 ASK 的經紀人周旋在真實法國明星客戶（由明星本人客串）之間。Wikipedia：「The series depicts talent agents at the fictional agency ASK (Agence Samuel Kerr) and their relationships with their actor clients, who are real, mainly French, celebrities playing themselves.」來源：https://en.wikipedia.org/wiki/Call_My_Agent! （read）；創作者取自 IMDb（cache）。
3. **季數與狀態**：4 季 24 集（每季 6 集），2015-10-14 至 2020-11-04 在 France 2 播出，每集 47–67 分鐘。影集**已完結**；Wikipedia 另寫續集電影《Call My Agent! The Movie》「was released on Netflix on 10 September 2026」（電影，不算季數；台灣是否上架本輪沒查）。**製作國：法國**；**語言：法語**。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：法國 **Tous publics**、美國 **TV-MA（self-applied）**、**台灣：無資料**。Parents Guide：Sex & Nudity **Mild**（21/48）、Violence & Gore **None**（17/20）、Profanity **Mild**（14/21）、Alcohol, Drugs & Smoking **Moderate**（8/19）、Frightening **None**（11/16）。投稿提到：同性與異性戀情、多為暗示的性愛、幾次短暫女性裸露；有一集以權勢者的性脅迫為主題；幾乎每個主角都抽菸，包括孕婦抽菸喝酒引發擔憂，偶有大麻。來源：https://www.imdb.com/title/tt4277922/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **100%**（7 則），Popcornmeter **97%**（100+）；**無 Critics Consensus**。來源：https://www.rottentomatoes.com/tv/call_my_agent/s01 （read）。IMDb **8.3**（19K）（cache）。
6. **推薦 tag**（3 類：ABF）：
   - A：IntlEmmy Comedy 2021（win）；IntlEmmy Comedy 2016（nom）
   - B：G2021 #24；BBC2021 #53
   - F：DataLounge 1（弱訊號）
   - 註：PTT 列表約 20 篇多為 mysmalllamb 一人所寫，fans 檔標「S11 不計」，已刪；另有 PTT〈歐洲小鎮〉串原 PO 不喜歡（負評，已刪）。**F 只剩 DataLounge 弱訊號**；若主稿不收弱訊號，這部只剩 **2 類（AB）**。候選檔 C 類找不到本劇（IMDb ≥20K 票門檻；本輪讀到 19K）。
7. **前置作品**：沒有，原創劇本（沒有 `based_on`）。義大利翻拍版《Call My Agent – Italia》是另一部劇。來源：同欄位 2（read）；義大利版見 awards 檔 #327。
8. **台灣串流**：Netflix（S1–S4）：https://www.netflix.com/tw/title/80133335 （lead; linked by the article）。證據：換日線 Crossing（天下），2021-02-18（https://crossing.cw.com.tw/article/14496）：「Netflix 喜劇《找我經紀人》」，S4 released Jan 2021。— **licensed-old（evidence 2021）**。Licensed France 2 show, so lapse risk is real.

## 15. Senna

1. **片名**：**洗拿**（Netflix Taiwan YouTube; Netflix TW page as indexed）。HK uses 冼拿。／*Senna*／IMDb `tt9145758`
2. **劇情**：Vicente Amorim 創作、與 Júlia Rezende 共同執導的巴西傳記迷你劇，Gabriel Leone 飾演 F1 車手 Ayrton Senna，從出道一路演到 1994 年聖馬利諾大獎賽的致命事故。Wikipedia：「a Brazilian biographical drama television miniseries … based on the life of racing driver Ayrton Senna」。IMDb 簡介：「The life story of Brazil's most beloved Formula 1 hero, who died in a tragic racing accident at the 1994 San Marino Gran Prix.」（cache）。來源：https://en.wikipedia.org/wiki/Senna_(miniseries) （read）
3. **季數與狀態**：迷你劇 6 集，2024-11-29 在 Netflix 上架，每集 53–71 分鐘，**已完結**。**製作國：巴西**（`country = Brazil`；巴西製片 Gullane Entretenimento 製作、Netflix 出資，與 Senna 家族合作；預算 1.7 億美元，「the most expensive Brazilian television series in history」）。**語言：葡萄牙語與英語**（infobox `language` 依序列 Portuguese、English）。英語比例本輪沒有來源量化；F1 圍場場景用英語是合理推測，**寫作時不要寫比例**。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（cache）。Certifications：巴西 **14**、美國 **TV-MA**、台灣 **16+**。Parents Guide：Sex & Nudity **Moderate**（4/8）、Violence & Gore **Mild**（2/2）、Profanity **Mild**（3/3）、Alcohol, Drugs & Smoking **Mild**（2/2）、Frightening **Moderate**（2/2）。**票數極少**（2–8 票），只能參考。投稿提到：與 Xuxa 交往後有幾場帶裸露的性愛戲；多場撞車，有些是致命事故，鋪陳緊張；每集都有大量髒話。來源：https://www.imdb.com/title/tt9145758/parentalguide/ （read）
5. **評分**：RT `/tv/senna/s01`（頁名「Senna: Limited Series」）Tomatometer **33%**（15 則），Popcornmeter **87%**（500+）；**無 Critics Consensus**。影評與觀眾落差大。來源：https://www.rottentomatoes.com/tv/senna/s01 （read）。IMDb **8.2**（22K）（cache）。
6. **推薦 tag**（3 類：ACD）：
   - A：Platino Series 2025（nom）
   - C：IMDb 8.2（22K）
   - D：Netflix H2 2024 15M
7. **前置作品**：沒有原著（`based_on` 空白），真人真事改編。2010 年 Asif Kapadia 的紀錄片《Senna》是另一部作品；本輪沒有來源把兩者連結，**不要寫成前置作品**。來源：同欄位 2（read）。
8. **台灣串流**：Netflix（original），6-ep miniseries：https://www.netflix.com/tw/title/81068725 （lead）。證據：https://www.youtube.com/watch?v=rvfJ8KFaY0o「《洗拿》| 正式前導預告 | Netflix」，channel Netflix Taiwan（per Exa）；text says「本劇將於 2024 年上線」。TalkAce，2024-11-01（https://talkacemedia.com/article/20861）：「《洗拿》上線日：11/29」。— **confirmed（official channel; Taiwan media 2024-11）**

---

## 總覽

| # | 劇名 | 製作國／語言 | RT S1（則數）／Popcorn | IMDb（票數） | 推薦類別 | 台灣判定 |
|---|---|---|---|---|---|---|
| 1 | 紙房子 | 西班牙／西語 | 100%（6）／86%（Part 1） | 8.2（625K） | ABCDEFG（7） | licensed-old（2021） |
| 2 | 柏林 | 西班牙／西語＋法語 | 70%（10）／63% | 7.1（44K，S1 條目） | CDFG（4） | confirmed（2026-06） |
| 3 | 菁英殺機 | 西班牙／西語 | 100%（14）／83% | 7.1（104K） | ACEF（4） | confirmed（2024-06） |
| 4 | 百年孤寂 | 哥倫比亞／西語 | 87%（30）／90% | 8.3（23K） | ABCDEF（6） | confirmed（2026-08） |
| 5 | 深空永航 | 阿根廷／西語 | 96%（24）／88% | 7.2（38K） | ABCE（4） | confirmed（2025-05） |
| 6 | 闇 | 德國／德語 | 90%（50）／93% | 8.7（570K） | BCF（3） | licensed-old（2020） |
| 7 | 1899 | 德國／多語（英語列第一） | 77%（44）／73% | 7.3（127K） | **CF（2）** | licensed-old（2022） |
| 8 | 親愛的孩子 | 德國／德語 | 100%（11）／82% | 7.3（36K） | ACD（3） | licensed-old（2023） |
| 9 | 出走布魯克林 | 德國／意第緒語為主 | 96%（50）／83% | 8.0（100K） | ABC（3） | licensed-old（2020） |
| 10 | 逃離火山島 | 挪威／挪威語 | 100%（6）／30% | 6.2（28K） | CDFG（4） | confirmed（2024-12） |
| 11 | 維京人的挑戰 | 挪威／挪威語、英語兩版（Netflix 為英語版） | 100%（5）／88% | 7.7（25K） | ABC（3） | licensed-old（2020） |
| 12 | 權力的堡壘 | 丹麥／丹麥語 | 100%（14）／93% | 8.4（33K，S1–3 條目） | BCF（3，F 為弱訊號） | licensed-old（2023） |
| 13 | 亞森·羅蘋 | 法國／法語 | 98%（48）／81%（Part 1） | 7.5（167K） | ABCDEFG（7） | confirmed（2026-09） |
| 14 | 找我經紀人 | 法國／法語 | 100%（7）／97% | 8.3（19K） | ABF（3，F 為弱訊號） | licensed-old（2021） |
| 15 | 洗拿 | 巴西／葡語＋英語 | 33%（15）／87% | 8.2（22K） | ACD（3） | confirmed（2024-11） |

- **類別不足 3 的劇：1899**（只剩 C、F；merged 檔的 G 是「上架後 2 週沒進台灣週榜」的缺席紀錄）。
- **剛好 3 類而且有一類很薄的**：權力的堡壘（F 只有 DataLounge 弱訊號）、找我經紀人（F 只有 DataLounge 弱訊號）。若不收弱訊號，兩部都掉到 2 類。洗拿的 A 只有一筆提名，D 只有一筆 Netflix 半年報。
- **影評與觀眾落差大的**：逃離火山島（RT 100% 但只有 6 則評論，Popcorn 30%）、洗拿（RT 33%，Popcorn 87%）。

## 動筆前要補查的地方

1. **柏林第 2 季、權力的堡壘第 4 季**的 IMDb 條目（分數、分級）沒查，本表 IMDb 欄只代表前段。
2. **亞森·羅蘋第 3 部上架日**：infobox 2023-09-29、導言 2023-10-05，要核對；第 5 部有沒有正式續訂讀不到。
3. **深空永航集數**：Wikipedia 6 集、IMDb 標題頁「Episodes 7」（cache）；第 2 季上線日沒有抽到。
4. **1899 的劇情細節**（姊妹船失蹤多久等）與**權力的堡壘的主角設定**（黨派、首位女首相）本輪沒有原句，寫作前要補。
5. **Netflix 實際音軌**：只有維京人的挑戰有來源（英語版）；1899、洗拿、出走布魯克林、逃離火山島在 Netflix 上的預設音軌沒查。
6. **百年孤寂語言欄**：infobox 是 Plainlist 沒抽到，現在用 tw-availability-1 引的 Yahoo TW 2024-04-18 補；亞森·羅蘋、紙房子、權力的堡壘的製作公司 Plainlist 也沒抽到。
7. **Parents Guide 票數偏少**：洗拿（2–8 票）、權力的堡壘（4–38 票）、親愛的孩子、柏林、深空永航、逃離火山島、找我經紀人（多在 100 票以下）。
8. **IMDb Certifications 台灣列**：維京人的挑戰、找我經紀人沒有資料；出走布魯克林、權力的堡壘的台灣列是 self-applied。
9. **merge.py 類別差異**（見開頭）：百年孤寂、1899、深空永航的 G，深空永航的 B。請主稿確認是否採用本表的改判。
10. **找我經紀人電影版**（Netflix 2026-09-10）在台灣有沒有上架，tw-availability-1 沒查。

## 工具降級紀錄（toolDegradation）

- 終端機 `curl`：沒有使用。
- Groundlane MCP（先用 ToolSearch 載入 deferred 工具）：
  - `web_fetch`：Wikipedia API 兩次（找條目名）、Wikidata SPARQL 一次（15 個 IMDb ID 一次拿齊）。
  - `web_extract`（pattern，render=never）：Wikipedia wikitext 15 條＋`List of Money Heist episodes`、`List of Elite episodes`，全部成功。降級：第一版 infobox pattern 用 lazy 比對到第一個 `}}` 就停；第二版欄位 pattern 沒錨定行首，比對到引用模板裡的 `|language=`，兩次回 `OUTPUT_LIMIT`，改成行首錨定 `\n\s*\|` 後成功。Call My Agent! 第一次也回 `OUTPUT_LIMIT`，縮減欄位後成功。
  - `web_extract`（selector，render=never）：RT 季頁 16 次（含猜錯的 `/tv/berlin/s01` 導回首頁一次）。
  - `web_search`：一次，找柏林的 RT slug（`berlin_2023`）。Groundlane 內部 tavily／exa／brave／you／parallel 都回報 unavailable，由 keenable 回應。
- Exa `web_fetch_exa`：IMDb 標題頁 15/15（cache），三批各 5 頁。
- jina `read_url`：IMDb Parents Guide 15/15（不帶 key，`question` 參數無效，回傳全頁；部分頁面沒有印出類別標題，依 IMDb 固定順序對應）。
- Tavily、linkup、Firecrawl：沒有用到。沒有使用台灣地區代理或任何繞過人機驗證的方法。
