# 英劇 2 事實表：英劇｜喜劇、愛情、奇幻與時代（16 部）

- 查核日：2026-11-29。順序照 `post-uk2-shows.txt`。這份是資料表，不是文章草稿。
- 讀取狀態：**read** 表示整頁或目標區塊真的讀到了；**partial** 表示只讀到前段（輸出截斷）；**cache** 表示 Exa 索引內的快取副本；**snippet** 表示只看到搜尋摘要，不能當成讀過。
- 欄位 6（推薦 tag）直接取自 `candidates-awards-critics.md`（A/B）、`candidates-ratings-viewing-buzz.md`（C/D/E）、`candidates-fans-taiwan.md`（F/G），對照 `merged-candidates.md`。每類只留 2–4 個，得獎排在提名前。同一資料家族（IMDb、Barb、Netflix 自報、Google、Parrot）在同一類只算一次。已刪掉：snippet／不計的條目、反面意見（Good Omens 原 PO「頻率不太對」、「S2 完全不推」；Doctor Who 的 1 則負評與 1 人棄劇；Doctor Who 2025 季 Popcornmeter 53% 這種偏負面的 C 條目）。**扣掉之後 16 部都還有 3 類以上，沒有不足 3 類的劇**。剛好 3 類的有 6 部：珍的不一樣、生命轉彎那一天、健力士王朝、好預兆、最後的王國、梅爾羅斯；其中健力士王朝（C 只有 Popcornmeter 68%）、好預兆（F 原本褒貶互見）、最後的王國（A 只有一次 RTS 提名）最薄，見各劇。
- 欄位 8（台灣串流）照抄 `tw-availability-1.md`／`tw-availability-2.md`，沒有另改判定。
- 製作國：照 en.wikipedia infobox 的 `country` 與 `production_companies` 抄，並註明拆篇提案（`split-proposal.md`）與使用者確認時的寫法。

## 這份資料的限制

- **IMDb Parents Guide 與 Certifications 都是使用者投稿、使用者可編輯**，不是官方分級。Certifications 的台灣列很多標 `self-applied`（平台自訂），有幾部（超時空奇俠 2005 版、黑暗元素、生命轉彎那一天、正常人、梅爾羅斯）IMDb 根本沒有台灣列。
- Parents Guide 票數少的（珍的不一樣多數類別不到 40 票、超時空奇俠 2023 版約 50 票）參考價值低。
- IMDb 標題頁經 Exa `web_fetch_exa` 讀取，Exa 可能回傳自己的快取副本；分數與票數以 2026-11-29 讀到的為準，會漂移。超時空奇俠 2023 版的 IMDb 頁只出現在 Exa 搜尋結果的全文摘錄裡（記 cache）。
- RT 分數以 2026-11-29 讀到的為準。超時空奇俠在 RT 拆成兩個條目：`doctor_who`（2005 年起）與 `doctor_who_2023`（Disney+ 時期），兩邊都寫。
- 「要不要先看原著／前作」是編輯判斷，只在來源有說的地方引用來源。
- 第 1 季集數多數取自 Wikipedia 條目內的 Series overview 表格（rendered HTML 的第一個 `table.wikitable`）；《王冠》《最後的王國》改讀 `List of … episodes` 的 `episodesN`；《戀愛修課》《去X的世界末日》取自內文句子。
- 續季消息取自 Wikipedia wikitext 的內文句子（含它引用的 Deadline／Variety 標題），沒有另開新聞原文。
- **toolDegradation**：
  - Groundlane MCP 為主（`web_extract` pattern／selector、`web_fetch`、`web_search`）。`web_search` 內部的 tavily、exa、brave、you、parallel 都回報 unavailable，只剩 keenable 與 browserbase 回應。
  - Groundlane `web_extract` 的 pattern 引擎拒絕巢狀量詞（`high_risk`），Wikidata `wbgetentities` 全量 claims 超過輸入上限；改用 Wikidata SPARQL 查 P345（IMDb ID），read。
  - 部分 `List of … episodes` 是轉址頁（48 bytes），改讀主條目的 rendered 表格。
  - RT `one_day/s01`、`rivals/s01` slug 錯誤（回首頁），用 Groundlane `web_search` 找到 `one_day_2024`、`rivals_2024`、`doctor_who_2023` 後重讀，read。
  - IMDb Parents Guide 用 jina `read_url`（沒有 API key，`question` 參數無效，回傳全文）。《珍的不一樣》第一次 HTTP 520，重試成功。
  - Exa 用在 IMDb 標題頁與找超時空奇俠 2023 版的 IMDb ID。Tavily、Firecrawl 沒有用到。沒有用終端機 curl。

## 來源與方法

| 用途 | 來源 | 工具 | 讀取狀態 |
|---|---|---|---|
| 劇情、季數、狀態、集數、片長、頻道、製作公司、製作國、原著、續季 | 英文 Wikipedia wikitext（`action=raw`）infobox 欄位與導言；超時空奇俠另讀 `Doctor_Who_series_14`、`Doctor_Who_series_15` | Groundlane `web_extract`（pattern） | read（16/16） |
| 第 1 季集數 | Wikipedia rendered 頁的 Series overview 表格；`List_of_The_Crown_episodes`、`List_of_The_Last_Kingdom_episodes`（`episodesN`） | Groundlane `web_extract`（selector／pattern） | read |
| IMDb ID | Wikidata SPARQL（P345）；超時空奇俠 2005 版 tt0436992 由 IMDb 頁確認，2023 版 tt31433814 由 Exa 搜尋 | Groundlane `web_fetch`／Exa | read（15）＋cache（1） |
| IMDb 分數、票數、標題列美國分級 | IMDb 標題頁 `https://www.imdb.com/title/<id>/` | Exa `web_fetch_exa` | read（16 部 17 頁；超時空奇俠 2023 版為 cache） |
| 分級細項、Certifications | IMDb Parents Guide `https://www.imdb.com/title/<id>/parentalguide/` | jina `read_url` | read（17 頁） |
| Tomatometer／Popcornmeter／Critics Consensus | RT 季頁 `/tv/<slug>/s01`，選取 `[slot=critics-score]`、`[slot=audience-score]`、`[slot=critics-reviews]`、`[slot=audience-reviews]`、`#critics-consensus p` | Groundlane `web_extract`（render=never） | read（17 頁，含超時空奇俠三頁） |
| 超時空奇俠能不能從 2024 季看起 | doctorwhowatch.com 2024-11-12 文章 | Groundlane `web_search`＋`web_extract`（pattern） | read |

嚴重度用 IMDb 原文詞（None / Mild / Moderate / Severe），括號內是頁面顯示的「X of Y found this …」票數，順序固定為 Sex & Nudity、Violence & Gore、Profanity、Alcohol, Drugs & Smoking、Frightening & Intense Scenes。

---

## 1. One Day

1. **片名**：真愛挑日子（tw-availability-1）／*One Day*／IMDb tt16283804
2. **劇情**：Emma Morley 與 Dexter Mayhew 在愛丁堡大學畢業舞會相遇，劇集每集一年、同一天，追蹤兩人 14 年的關係。改編自 David Nicholls 2009 年小說（也參考 2011 年電影版）。來源：https://en.wikipedia.org/wiki/One_Day_(TV_series) （read；導言：「It follows the 14-year relationship of Emma Morley and Dexter Mayhew, who meet at a graduation ball after graduating from the University of Edinburgh」）。「每集一年、同一天」是小說結構的背景知識，本次未從來源抽到原句，寫作前要再查。
3. **季數與狀態**：**限定劇**，1 季 14 集，2024-02-08 在 Netflix 一次上架（「premiered on 8 February 2024 on Netflix as a limited-run series」），**已完結、沒有續季**。每集 19–38 分鐘。製作國：**英國**（infobox `country = United Kingdom`）；製作公司 Drama Republic、Universal International Studios、Focus Features，Netflix 出品。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（read）。Certifications（使用者可編輯）：United Kingdom **15**、United States **TV-MA**、Taiwan **16+**。Parents Guide：Sex & Nudity **Moderate**（70/209）、Violence & Gore **Mild**（34/56）、Profanity **Mild**（30/57）、Alcohol, Drugs & Smoking **Moderate**（39/67）、Frightening **Mild**（30/58）。投稿提到：有性愛場面但裸露很少，幾次露出臀部；幾乎每集都有抽菸喝酒，也有吸毒、宿醉的場景。來源：https://www.imdb.com/title/tt16283804/parentalguide/ （read）
5. **評分**：RT（Limited Series）Tomatometer **92%**（49 則），Popcornmeter **85%**（500+）。Consensus：「Chronicling the passage of time with well-observed sweep, One Day is by turns giddy and somber but always swooningly romantic.」來源：https://www.rottentomatoes.com/tv/one_day_2024/s01 （read）。IMDb **8.0**（69K 票）：https://www.imdb.com/title/tt16283804/ （read）
6. **推薦 tag**（6 類）：
   - A：BAFTA Limited Drama 2025 nom
   - B：Guardian 2024 #3；Variety2024（Tinubu #6）；CT10-2024（彙整約 #20）
   - C：IMDb 8.0（69K）
   - D：Netflix 2024 上半年 #10（39.4M views）
   - E：Google UK 2024 #4
   - G：LINE TODAY 2024 打光團歐美劇列表頁第 15 項（fans 檔註明「可能在前十外」，最弱的一條）
7. **前置作品**：原著小說（David Nicholls，2009）與 2011 年電影，**都不必先看**。來源：同欄位 2（read）。「不必先看」是編輯判斷。
8. **台灣串流**：Netflix（原創）。證據：Vogue Taiwan 2024-01-25（https://www.vogue.com.tw/article/one-day-netflix）「將於 Netflix 獨家播出」；A Day Magazine 2024-02-01（Netflix 2 月片單）。— **confirmed (Taiwan media, 2024-01). Netflix original.**（tw-availability-1）
- **類型核對**：愛情劇，符合。

## 2. Heartstopper

1. **片名**：戀愛修課（tw-availability-1）／*Heartstopper*／IMDb tt10638036
2. **劇情**：Alice Oseman 改編自己的網路漫畫與圖像小說，講男校裡容易緊張、已出櫃的 Charlie 與開朗的橄欖球隊員 Nick 從朋友變成戀人，隨角色長大延伸到性傾向、性別認同、心理健康與親密關係。來源：https://en.wikipedia.org/wiki/Heartstopper_(TV_series) （read；「it follows two teenagers whose friendship at Truham Grammar School develops into a romantic relationship」）
3. **季數與狀態**：3 季，每季 8 集（2022-04-22、2023-08-03、2024-10-03 上架），**第 1 季 8 集**。Netflix 2025 年 4 月宣布不做第 4 季，改以完結電影《*Heartstopper Forever*》收尾，電影 **2026-07-17 上線**，infobox 把電影算進去記 25 集、結束日 2026-07-17。**已完結**。每集 26–40 分鐘。製作國：**英國**；製作公司 See-Saw Films，Netflix 出品。來源：同上（read；「Three series of eight episodes each were released between 2022 and 2024」「conclude with a feature-length finale film, Heartstopper Forever, which was released on 17 July 2026」）
4. **分級**：IMDb 標題列 **TV-14**（read）。Certifications：United Kingdom **12**、United States **TV-14**、Taiwan **13+**。Parents Guide：Sex & Nudity **Mild**（244/669）、Violence & Gore **Mild**（285/406）、Profanity **Mild**（205/435）、Alcohol, Drugs & Smoking **None**（271/414）、Frightening **Mild**（271/388）。投稿提到：以接吻為主，第 3 季有兩次性愛但無裸露；霸凌與騷擾、一次非自願親吻；飲食失調、自殘（只在對話中）、身體畸形恐懼；第 2、3 季有未成年飲酒；第 3 季髒話變多。來源：https://www.imdb.com/title/tt10638036/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **100%**（60 則），Popcornmeter **96%**（5,000+）。Consensus：「An inclusive romance told with striking sensitivity, Heartstopper is so effortlessly charming that viewers won't dare skip a beat.」來源：https://www.rottentomatoes.com/tv/heartstopper/s01 （read）。IMDb **8.5**（96K）：https://www.imdb.com/title/tt10638036/ （read）
6. **推薦 tag**（5 類）：
   - B：Guardian 2022 #28
   - C：IMDb 8.5（96K）
   - D：Netflix 2023 下半年 24M views（點名）；Netflix 2024 上半年兩季合計 5M（點名）（同屬 Netflix 自報家族，算一次）
   - F：PTT 請推薦英劇 1；Dcard 2022 推薦串 約 3（「Netflix 必看」）
   - G：LINE TODAY 2024 打光團歐美劇片單（第 3 季）
7. **前置作品**：原著圖像小說，不必先看。完結篇是電影《*Heartstopper Forever*》，看完三季再看。來源：同欄位 3（read）
8. **台灣串流**：Netflix（原創），S1–S3。證據：ELLE TW 2024-09-23（https://www.elle.com/tw/entertainment/drama/g62294975/heartstopper-netflix-season-three/）；Cosmopolitan TW 2024-11-15 更新「10月3日於Netflix正式上線」。— **confirmed (Taiwan media, 2024-09/11). Netflix original.**（tw-availability-1）。完結電影在台灣的上架情況 tw-availability 沒有查。
- **類型核對**：青春愛情，符合。

## 3. Sex Education

1. **片名**：性愛自修室（tw-availability-1）／*Sex Education*／IMDb tt7767422
2. **劇情**：Laurie Nunn 為 Netflix 創作的青少年性喜劇，講虛構小鎮 Moordale 的高中生與大人們面對各種多半跟性有關的煩惱；主角 Otis（Asa Butterfield）的媽媽是性治療師（Gillian Anderson）。來源：https://en.wikipedia.org/wiki/Sex_Education_(TV_series) （read）；「媽媽是性治療師、在校內開地下諮詢」取自 IMDb 簡介「A teenage boy with a sex-therapist mother teams up with a high-school classmate to set up an underground sex-therapy clinic at school」（read）。
3. **季數與狀態**：4 季、32 集，2019-01-11 到 2023-09-21，**已完結**（RT 第 4 季 consensus 稱「final season」）。**第 1 季 8 集**。每集 46–83 分鐘。製作國：**英國**；製作公司 Eleven Film，Netflix 出品。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（read）。Certifications：United Kingdom **18**、United States **TV-MA**、Taiwan **16+**。Parents Guide：Sex & Nudity **Severe**（2120/2782）、Violence & Gore **Mild**（798/1103）、Profanity **Severe**（835/1184）、Alcohol, Drugs & Smoking **Moderate**（610/1009）、Frightening **Mild**（569/945）。投稿提到：露骨性愛與女性裸胸、自慰蒙太奇；大量性相關髒話；青少年抽菸喝酒、大麻、迷幻蘑菇；公車上的性騷擾／性侵場景；霸凌；第 2 季有自殘情節（不血腥）。來源：https://www.imdb.com/title/tt7767422/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **91%**（80 則），Popcornmeter **94%**（2,500+）。Consensus：「Bawdy, heartfelt, and surprisingly wise, Sex Education is a raucous romp through a group of teenagers whose sexual misadventures are so thoughtfully rendered, adults could learn a thing or two from them.」來源：https://www.rottentomatoes.com/tv/sex_education/s01 （read）。IMDb **8.2**（407K）：https://www.imdb.com/title/tt7767422/ （read）
6. **推薦 tag**（5 類）：
   - A：IntlEmmy Comedy 2022 win；RTS Scripted Comedy 2021 nom
   - B：Guardian 2019 #14；Guardian 2020 #36
   - C：IMDb 8.2（407K）
   - E：Parrot UK top-10 2023
   - F：PTT 請推薦英劇 1；PTT 板內心得（列表）；Dcard 2022 推薦串 約 2
7. **前置作品**：沒有。來源：同欄位 2（read）
8. **台灣串流**：Netflix（原創），S1–S4：https://www.netflix.com/tw/title/80197526 （lead）。證據：GQ Taiwan 2023-09-13；女人迷 2023-09-26；造咖 2026-01-17 列在以 Netflix 為主的片單但沒明寫平台。— **licensed-old (evidence 2023). Netflix original.**（tw-availability-1）
- **類型核對**：青少年喜劇，符合。

## 4. Derry Girls

1. **片名**：北愛少女（tw-availability-1）／*Derry Girls*／IMDb tt7120662
2. **劇情**：Lisa McGee 編劇的時代青少年情境喜劇，以她自己在 1990 年代北愛爾蘭德里長大的經驗為底，講北愛衝突（the Troubles）最後幾年，五個就讀天主教女校的青少年。來源：https://en.wikipedia.org/wiki/Derry_Girls （read）
3. **季數與狀態**：3 季、19 集，2018-01-04 到 2022-05-18，**已完結**。**第 1 季 6 集**（第 2 季 6 集、第 3 季 7 集）。第 3 季是最終季，最後一集是 45 分鐘特別篇〈The Agreement〉，背景是 1998 年《貝爾法斯特協議》（Good Friday Agreement），2022-05-18 播出。英國頻道 Channel 4。每集 22–45 分鐘。製作國：**英國**（Hat Trick Productions；在北愛爾蘭拍攝）。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（read）。Certifications：United Kingdom **15**、United States **TV-MA**、Taiwan **16+**（self-applied）。Parents Guide：Sex & Nudity **None**（109/191）、Violence & Gore **None**（110/138）、Profanity **Severe**（128/222）、Alcohol, Drugs & Smoking **Mild**（120/153）、Frightening **None**（109/143）。投稿提到：沒有性與裸露，但有強烈的性玩笑；北愛衝突的爆炸與殺戮常被提及，有一次電視播出爆炸後新聞；喜劇式的大量髒話（「fuck」）；第 2 季有大麻司康餅。來源：https://www.imdb.com/title/tt7120662/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **100%**（24 則），Popcornmeter **95%**（500+）。Consensus：「A perfectly curated cast and raw writing drive Derry Girls's dark humor as creator Lisa McGee makes frenetic light of teen life in 1990s Northern Ireland.」來源：https://www.rottentomatoes.com/tv/derry_girls/s01 （read）。IMDb **8.5**（81K）：https://www.imdb.com/title/tt7120662/ （read）
6. **推薦 tag**（4 類）：
   - A：BAFTA Scripted Comedy 2023 win；IntlEmmy Comedy 2023 win；RTS Scripted Comedy 2019、2023 win；BPG Comedy 2019、2023 win；BAFTA Scripted Comedy 2019、2020 nom
   - B：Guardian 2018 #6；Guardian 2019 #15；Guardian 2022 #9
   - C：IMDb 8.5（81K）
   - F：PTT 請推薦英劇 1；Dcard 2022 推薦串 1
7. **前置作品**：沒有。寫作時可以提醒讀者最好知道一點北愛衝突背景，這是編輯判斷。
8. **台灣串流**：Netflix（國際版權，S1–S3）：https://www.netflix.com/tw/title/80238565 （lead）。證據：電影神搜 2022-10-14（https://news.agentm.tw/237632/），S3 評論。— **licensed-old (evidence 2022)**（tw-availability-1）
- **類型核對**：時代喜劇，符合。

## 5. The Crown

1. **片名**：王冠（tw-availability-1）／*The Crown*／IMDb tt4786824
2. **劇情**：Peter Morgan 創作並主筆的歷史劇，講英國女王伊莉莎白二世在位的歷程，由 Morgan 2006 年電影《黛妃與女皇》（*The Queen*）與 2013 年舞台劇 *The Audience* 發展而來；女王在不同年齡由 Claire Foy、Olivia Colman、Imelda Staunton 飾演。來源：https://en.wikipedia.org/wiki/The_Crown_(TV_series) （read）；演員取自 IMDb 標題頁 Stars（read）。電影中文片名是背景知識。
3. **季數與狀態**：6 季、60 集（每季 10 集），2016-11-04 到 2023-12-14，**已完結**。**第 1 季 10 集**。每集 39–72 分鐘。**製作國：英國製作、Netflix 出品**（拆篇提案寫法）；但 Wikipedia 導言的編者註明「the series is both a British and an American production」，製作公司是英國的 Left Bank Pictures 與美國的 Sony Pictures Television，infobox `country` 列了兩國。來源：同上；集數：https://en.wikipedia.org/wiki/List_of_The_Crown_episodes （read）
4. **分級**：IMDb 標題列 **TV-MA**（read）。Certifications：United Kingdom **15**（第 3 季 12、部分集數 PG）、United States **TV-MA**、Taiwan **16+**。Parents Guide：Sex & Nudity **Moderate**（169/567）、Violence & Gore **Mild**（126/208）、Profanity **Mild**（95/225）、Alcohol, Drugs & Smoking **Mild**（100/186）、Frightening **Mild**（94/176）。投稿提到：第 2 季有一場帶男性正面裸露的性愛，其他集數很少；第 5 季處決羅曼諾夫家族（含兒童）的場面最震撼；第 2 季與第 4 季第 5 集 f-word 集中；抽菸（有角色因肺癌病逝）、第 5 季有吸古柯鹼。來源：https://www.imdb.com/title/tt4786824/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **88%**（77 則），Popcornmeter **95%**（2,500+）。Consensus：「Powerful performances and lavish cinematography make The Crown a top-notch production worthy of its grand subject.」來源：https://www.rottentomatoes.com/tv/the_crown/s01 （read）。IMDb **8.6**（287K）：https://www.imdb.com/title/tt4786824/ （read）
6. **推薦 tag**（6 類）：
   - A：Emmy Drama 2021 win；GG Drama 2017、2021 win；BPG Online First/Streaming 2017 win；BAFTA Drama Series 2017、2018、2020、2021 nom
   - B：BBC2021 #16；NYT2026 #20；G100 #44；Guardian 2020 #13
   - C：IMDb 8.6（287K）
   - D：Netflix 2023 下半年 50M（點名）；Netflix 2024 上半年 S6 12M（點名）（同一家族）
   - E：Parrot UK top-10 2023
   - F：PTT 請推薦英劇 1；Dcard 2022 推薦串 約 2
7. **前置作品**：電影《*The Queen*》與舞台劇 *The Audience* 是 Morgan 的前作，**不必先看**。來源：同欄位 2（read）。「不必先看」是編輯判斷。
8. **台灣串流**：Netflix（原創），S1–S6。證據：VOCO News 2023-10-27（https://news.vocofm.com/%e5%a8%9b%e6%a8%82%e6%96%b0%e8%81%9e/64186/）；DramaQueen 2023-10-27（https://www.dramaqueen.com.tw/news/20231027/004.html）。— **licensed-old (evidence 2023). Netflix original, so lapse risk is low.**（tw-availability-1）
- **類型核對**：**歷史傳記劇**（英國王室近代史），歸「時代」可以，但調性是正劇，不是喜劇或愛情。

## 6. Doctor Who（2005–）

1. **片名**：超時空奇俠（Disney+ TW 頁，tw-availability-1）／*Doctor Who*／IMDb **tt0436992**（2005–2022 條目）、**tt31433814**（2023–2025 Disney+ 時期條目，cache）
2. **劇情**：BBC 1963 年開播的科幻劇，外星時間領主「博士」（the Doctor）搭乘外型是英國警察電話亭的時空機器 TARDIS，帶著同伴在時間與宇宙間旅行、阻止危機。2005 年復播接續 1963 年版。來源：https://en.wikipedia.org/wiki/Doctor_Who （read）；IMDb 2005 版簡介「Continuing on from Doctor Who (1963), this revival…」（read）
3. **季數與狀態**：
   - 2005 年復播後到 2025 年共 15 個 series（2024 年那季是「the fourteenth to air since the programme's revival in 2005」）。2005 年的 Series 1 是 13 集（IMDb S1 列 E1–E13）。英國頻道 BBC One；每集約 45 分鐘（IMDb）。
   - **台灣只有 Disney+ 時期兩季**：
     - Series 14＝「**Season One**」：**8 集**（infobox 另記 +1 特別篇），2024-05-11 到 2024-06-22。Ncuti Gatwa 飾第 15 任博士、Millie Gibson 飾同伴 Ruby Sunday。Disney+ 取得英國與愛爾蘭以外的國際播映權，Bad Wolf 成為共同製作。來源：https://en.wikipedia.org/wiki/Doctor_Who_series_14 （read）
     - Series 15＝「**Season Two**」：8 集（+1 特別篇），2025-04-12 到 2025-05-31，Russell T Davies 任主筆的最後一季。來源：https://en.wikipedia.org/wiki/Doctor_Who_series_15 （read）
   - **能不能從 Disney+ 那季看起**：可以。doctorwhowatch.com（2024-11-12）：「even as a completely new viewer, you can easily begin watching the series from the new season. Starting with *The Church on Ruby Road*…」，並說 2023 年 David Tennant 的三集 60 週年特別篇「If you're a new viewer, then definitely not」不必先看。來源：https://doctorwhowatch.com/doctor-who-disney-know-when-watching-the-series-first-time （read）。IMDb 2023 版 Trivia：Davies 2023 年 11 月宣布 Gatwa 這季稱為「season one」（cache）。RT 編輯文 2024-05-09 也提到要向「younger or newer audience」交代關鍵設定（snippet）。
   - **續季**：Disney+ 2025 年 10 月退出合作；BBC 當時宣布 2026 年聖誕特別篇，但**聖誕特別篇已於 2026 年 6 月取消**，Davies 離任，BBC 規劃以競標方式找下一個製作方。**目前沒有已排定的新集數**。來源：series 15 條目（read；「the Christmas special was later cancelled in June 2026」）
   - 製作國：**英國**（BBC Studios、Bad Wolf；2024–25 與 Disney Branded Television 合作）。
4. **分級**：
   - 2005 版：IMDb 標題列 **TV-PG**（read）。Certifications：United Kingdom **12**（多數集數 PG）、United States **TV-PG**（HBO Max 標 TV-14）、**沒有台灣列**。Parents Guide：Sex & Nudity **None**（222/374）、Violence & Gore **Mild**（205/287）、Profanity **Mild**（179/283）、Alcohol, Drugs & Smoking **None**（178/249）、Frightening **Moderate**（189/290）。投稿提到：死亡很多但幾乎不見血；戰爭、種族滅絕主題；「Blink」的哭泣天使、Cybermen 等怪物對小孩偏嚇人，每季通常有一兩集恐怖向。來源：https://www.imdb.com/title/tt0436992/parentalguide/ （read）
   - 2023 版（台灣可看的兩季）：IMDb **TV-PG**（cache）。Certifications：United Kingdom **12A**、United States **TV-PG**（streaming rating）、Taiwan **12+**（self-applied）。Parents Guide（票數少）：Sex & Nudity **None**（38/58）、Violence & Gore **Mild**（38/51）、Profanity **Mild**（32/52）、Alcohol, Drugs & Smoking **None**（31/50）、Frightening **Moderate**（31/57），投稿提到 Shreek 與 Bogeyman 可能嚇到小小孩。來源：https://www.imdb.com/title/tt31433814/parentalguide/ （read）。Disney+ TW 頁標 12+（tw-availability-1）。
5. **評分**：
   - RT **2005 版** Series 1（`doctor_who/s01`，首集 2005-03-26）：Tomatometer **85%**（13 則），Popcornmeter **94%**（250+），**沒有 Critics Consensus**。https://www.rottentomatoes.com/tv/doctor_who/s01 （read）
   - RT **2024 季**（`doctor_who_2023/s01`，台灣能看的第一季）：Tomatometer **93%**（189 則），Popcornmeter **31%**（1,000+）。Consensus：「Ncuti Gatwa's dashing interpretation of The Doctor brings a breath of fresh air aboard the TARDIS, piloting this perennial sci-fi series into an exciting new era.」https://www.rottentomatoes.com/tv/doctor_who_2023/s01 （read）。2025 季 **92% / 53%**（122 則）：https://www.rottentomatoes.com/tv/doctor_who_2023/s02 （read）。**評論與觀眾落差是本批最大**。
   - IMDb：2005–2022 條目 **8.5**（265K，read）；2023–2025 條目 **6.1**（27K，cache）。
6. **推薦 tag**（4 類）：
   - B：G100 #46；Guardian 2017 #24；Guardian 2018 #22（都指 2005 年後的版本，不是 Disney+ 季）
   - C：IMDb 8.5（265K，2005–2022 條目）
   - E：Parrot UK top-10 2023
   - F：PTT 請推薦英劇 6（「英劇必看」）；PTT BBC 推薦串（扣掉 1 則負評與 1 人棄劇後的正評）。fans 檔把本劇列在「2015 年以前首播（範圍外，經典口碑參考）」。
   - 刪掉：RT 2025「Season 2」Popcornmeter 53%（偏負面）。
   - 注意：**沒有任何一條 tag 是專指台灣能看的 2024–25 兩季**，寫作時不要把 2005 版的口碑套到 Disney+ 季上。
7. **前置作品**：從 2024 年 Disney+ 季（Season One）開始即可，前面 60 年的劇集與 2023 年 60 週年特別篇都不必先看（見欄位 3 來源）。注意台灣 Disney+ 頁列 2 季，是否含 2023 年聖誕特別篇〈The Church on Ruby Road〉tw-availability 沒有確認。
8. **台灣串流**：Disney+（只有 Disney 時期：2024–2025，2 季）：https://www.disneyplus.com/zh-tw/browse/entity-29965333-8179-4002-9228-b356a21b636a 。衍生劇《超時空奇俠：外星秘聞》https://www.disneyplus.com/zh-tw/browse/entity-002cb93f-9744-470a-8c8d-99a9497ef9e1 （not fetched）。2005–2022 各季目前沒有台灣平台：LINE TV 的 S13 與特別篇 2025-02-03 隨 BBC FIRST 專區下架，myVideo 沒有。證據：Disney+ 頁 2026-11-29 讀到「觀看超時空奇俠 | Disney+」、12+、2024 – 2025、2 季。— **confirmed (service page; 2024–25 Disney seasons only)**（tw-availability-1）
- **類型核對**：科幻冒險，歸「奇幻」可以。

## 7. His Dark Materials

1. **片名**：黑暗元素（HBO Max TW 頁，tw-availability-1）／*His Dark Materials*／IMDb tt5607976
2. **劇情**：改編自 Philip Pullman 的三部曲小說，孤女 Lyra Belacqua 為了尋找失蹤的朋友，揭開一樁與神祕宇宙物質「塵」（Dust）有關的綁架陰謀。來源：https://en.wikipedia.org/wiki/His_Dark_Materials_(TV_series) （read）
3. **季數與狀態**：3 季、23 集（8／7／8），2019-11-03 到 2022-12-18，**已完結**（三本小說各一季）。**第 1 季 8 集**。英國頻道 BBC One，美國 HBO。每集 47–59 分鐘。**製作國：英美合拍（BBC／HBO）**：infobox `country` 為 United Kingdom 與 United States；由英國 Bad Wolf 與美國 New Line Productions 為 BBC One 與 HBO 製作，HBO 負責國際發行；製作公司另列 BBC Studios、Scholastic。主導方：Bad Wolf（威爾斯卡地夫）是主要製作公司，Wikipedia 這裡沒有寫誰「主導」，「以英方為主」是編輯判斷。來源：同上（read；「It is produced by Bad Wolf and New Line Productions, for BBC One and HBO, with the latter handling international distribution」）
4. **分級**：IMDb 標題列 **TV-14**（read）。Certifications：United Kingdom **12**、United States **TV-14**（另有 TV-PG re-rating）、**沒有台灣列**。Parents Guide：Sex & Nudity **None**（182/244）、Violence & Gore **Mild**（99/159）、Profanity **Mild**（81/142）、Alcohol, Drugs & Smoking **Mild**（85/131）、Frightening **Mild**（78/154）。投稿提到：兩頭熊的激烈打鬥；兒童被綁架並被拿來做實驗，可能讓敏感觀眾不安。來源：https://www.imdb.com/title/tt5607976/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **77%**（114 則），Popcornmeter **82%**（1,000+）。Consensus：「The daemon is in the details and while His Dark Materials' visual splendor and exceptional performances deftly capture the essence of Philip Pullman's seminal novels, it could use a little more magic.」來源：https://www.rottentomatoes.com/tv/his_dark_materials/s01 （read）。IMDb **7.7**（97K）：https://www.imdb.com/title/tt5607976/ （read）
6. **推薦 tag**（4 類）：
   - B：Guardian 2019 #24
   - C：IMDb 7.7（97K）
   - D：BARB 2019 #8（9.72M）
   - E：Parrot UK top-10 2023
7. **前置作品**：原著三部曲（《黃金羅盤》《奧祕匕首》《琥珀望遠鏡》），**不必先看**；2007 年電影《黃金羅盤》也不必看。中文書名與電影是背景知識，未查證。
8. **台灣串流**：HBO Max：https://www.hbomax.com/tw/zh/show/c85c42d0-3d9b-4d5c-bf5d-9a976dbbe7d2 。證據：頁面 2026-11-29 讀到「觀看 黑暗元素 | HBO Max」、NT$183 方案價與 S1 分集連結；其他季在靜態 HTML 裡沒有列出。— **confirmed (service page)**（tw-availability-1）
- **類型核對**：奇幻，符合。

## 8. Rivals

1. **片名**：宿敵（Disney+ TW 頁，tw-availability-2）／*Rivals*／IMDb tt21906238
2. **劇情**：改編自 Jilly Cooper 的《Rutshire Chronicles》系列小說的英國時代喜劇劇，背景是 1980 年代英格蘭的地方電視圈，花花公子議員 Rupert Campbell-Black 與電視台老闆 Tony Baddingham 的長年恩怨終於攤牌。來源：https://en.wikipedia.org/wiki/Rivals_(TV_series) （read）；兩人名字取自 IMDb 簡介（read）；「1980 年代英格蘭」取自 RT 簡介「In 1980s England, a rivalry between two powerful men finally comes to a head」（snippet）。「電視圈」「議員」「電視台老闆」是背景知識，寫作前要查。
3. **季數與狀態**：**播出中**。第 1 季 8 集，2024-10-18 在 Disney+ 一次上架。第 2 季 12 集分兩段：前 6 集 2026-05-15 到 06-05，後 6 集 2026-11-11 起、**2026-12-02 播完**（IMDb 標「Next episode December 2, 2026」）。**2026 年 6 月已續訂第 3 季**（Variety 2026-06-16）。每集 48–62 分鐘。製作國：**英國**；Happy Prince（ITV Studios 旗下）製作，Disney+ 出品（美國在 Hulu）。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（read）。Certifications：United Kingdom **Not Rated**、United States **TV-MA**、Taiwan **18+**。Parents Guide：Sex & Nudity **Severe**（168/294）、Violence & Gore **Mild**（52/81）、Profanity **Moderate**（44/80）、Alcohol, Drugs & Smoking **Moderate**（50/89）、Frightening **None**（54/82）。投稿提到：大量性愛與露骨裸露、外遇、換妻；職場性騷擾；一名 40 歲男性公開性侵 20 歲女性、之後被浪漫化；一名神職人員強暴女性。來源：https://www.imdb.com/title/tt21906238/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **95%**（40 則），Popcornmeter **90%**（250+）。Consensus：「A caustic comedy with swagger, Rivals makes class warfare and catty behavior addictive viewing.」來源：https://www.rottentomatoes.com/tv/rivals_2024/s01 （read）。Wikipedia 記第 2 季 95%（37 則，read，未另開 RT 頁）。IMDb **7.9**（22K）：https://www.imdb.com/title/tt21906238/ （read）
6. **推薦 tag**（4 類）：
   - A：IntlEmmy Drama 2025 win
   - B：Guardian 2024 #8；Independent 2024 #9；Radio Times 2024 #4
   - C：IMDb 7.9（22K）
   - E：Google UK 2024 #7
7. **前置作品**：原著小說，不必先看。
8. **台灣串流**：Disney+：https://www.disneyplus.com/zh-tw/browse/entity-97399b9f-964e-444c-91f3-7db9f11efe5d 。證據：頁面 2026-11-29 讀到「觀看《宿敵》 | Disney+」、發行日期 2024–2026（第 2 季播出中）。— **confirmed (service page)**（tw-availability-2）
- **類型核對**：時代喜劇劇（Wikipedia：「period comedy-drama」），符合；但性內容是本批最重的之一。

## 9. Extraordinary

1. **片名**：珍的不一樣（Disney+ TW 頁，tw-availability-2）／*Extraordinary*／IMDb tt14531842
2. **劇情**：Emma Moran 創作的英國超級英雄喜劇。在一個人人 18 歲都會覺醒超能力的世界，只有 Jen 什麼能力都沒有。來源：https://en.wikipedia.org/wiki/Extraordinary_(TV_series) （read，導言只抽到「British superhero comedy television series created by Emma Moran」）；設定取自 IMDb 簡介「Jen is a self-aware young woman who lives in a world where everybody except her has a superpower」（read）。「18 歲覺醒」未在來源中讀到，寫作前要查。
3. **季數與狀態**：2 季、16 集（8／8），2023-01-25 到 2024-03-06，**2025 年 1 月宣布不續訂，實質完結**（「cancelled after two seasons」）。**第 1 季 8 集**。每集 27–33 分鐘。製作國：**英國**；Sid Gentle Films 製作，Disney+（美國 Hulu）出品。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（read）。Certifications：United Kingdom **Not Rated**、United States **TV-MA**（self-applied）、Taiwan **15+**。Parents Guide（票數少）：Sex & Nudity **Mild**（25/85）、Violence & Gore **None**（14/19）、Profanity **Moderate**（17/39）、Alcohol, Drugs & Smoking **Mild**（12/24）、Frightening **None**（10/12）。投稿提到：每集都有大量性、自慰相關的對話與玩笑，數次男性裸臀；每集都有 f-word，部分集數有 c-word；有一集吸古柯鹼。來源：https://www.imdb.com/title/tt14531842/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **100%**（25 則），Popcornmeter **89%**（250+）。Consensus：「Amiable and cleverly constructed, Extraordinary grounds the fantastical and makes it all the more accessible and thrilling as a result.」來源：https://www.rottentomatoes.com/tv/extraordinary/s01 （read）。IMDb **7.7**（21K）：https://www.imdb.com/title/tt14531842/ （read）
6. **推薦 tag**（3 類，剛好達標）：
   - A：RTS Scripted Comedy 2024 win；BAFTA Scripted Comedy 2024 nom
   - B：THR2024（Han #6）；Vulture2024（Chaney #7）
   - C：IMDb 7.7（21K）
7. **前置作品**：沒有。來源：同欄位 2（read）
8. **台灣串流**：Disney+：https://www.disneyplus.com/zh-tw/browse/entity-e93d439a-4868-4222-a03a-f3f7e2652a9d 。證據：頁面 2026-11-29 讀到「觀看珍的不一樣 | Disney+」，只顯示發行日期 2023；新加坡頁顯示 2023–2024／2 季，所以台灣有沒有 S2 未確認。— **confirmed (service page; S1 certain)**（tw-availability-2）
- **類型核對**：奇幻喜劇，符合。

## 10. I May Destroy You

1. **片名**：生命轉彎那一天（HBO Max TW 頁，tw-availability-2）／*I May Destroy You*／IMDb tt11204260
2. **劇情**：Michaela Coel 創作、編劇、聯合執導並主演的英國黑色喜劇劇。她飾演倫敦年輕作家 Arabella，在一夜被下藥性侵後，試著重建自己的生活；Weruche Opia、Paapa Essiedu 飾演她的兩位好友。來源：https://en.wikipedia.org/wiki/I_May_Destroy_You （read；「a young writer in the public eye who seeks to rebuild her life after being raped」）。「被下藥」未在本次抽取的段落中，寫作前要查。
3. **季數與狀態**：**限定劇**，1 季 12 集，2020-06-07（HBO）／06-08（BBC One）到 2020-07-14，**已完結**。每集 28–35 分鐘。**製作國：英美合拍（BBC／HBO）**：infobox 列 United Kingdom 與 United States，頻道 BBC One（英）與 HBO（美）；製作公司 Various Artists Limited、FALKNA Productions。主導方是英國：Coel 與 **BBC** 簽約、保有完整創作控制與所有權，「the BBC brought on HBO as a co-producer to help fund the project」；導言稱「British black comedy drama」。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（read）。Certifications：United Kingdom **18**、United States **TV-MA**、**沒有台灣列**（HBO Max TW 頁標 18+，見 tw-availability-2）。Parents Guide：五類全部 **Severe**——Sex & Nudity（63/99）、Violence & Gore（36/60）、Profanity（38/60）、Alcohol, Drugs & Smoking（49/63）、Frightening（31/58）。投稿提到：大量性愛場面，多數是性侵或因欺騙而變成性侵的情節（只有背面裸露）；一名角色用刀割自己的腿；有人被打到昏迷；大麻、MDMA 與酒精；描寫黑人、LGBTQ+、移民與女性被邊緣化。來源：https://www.imdb.com/title/tt11204260/parentalguide/ （read）
5. **評分**：RT（Miniseries）Tomatometer **98%**（94 則），Popcornmeter **75%**（250+）。Consensus：「I May Destroy You is at once brave and delicate, untangling the trauma of sexual assault with dark humor and moments of deep discomfort all held together on the strength of Michaela Coel's undeniable talent.」來源：https://www.rottentomatoes.com/tv/i_may_destroy_you/s01 （read）。IMDb **8.0**（29K）：https://www.imdb.com/title/tt11204260/ （read）
6. **推薦 tag**（3 類，剛好達標）：
   - A：BAFTA Mini-Series 2021 win；RTS Mini-Series 2021 win；BPG Drama Series 2021 win；Peabody 2020；Emmy Limited 2021 nom
   - B：Guardian 2020 #1；BBC2021 #6；NYT2026 #18
   - C：IMDb 8.0（29K）
7. **前置作品**：沒有。
8. **台灣串流**：HBO Max：https://www.hbomax.com/tw/zh/show/a15b4064-4899-4381-bdf1-676986137ee1 。證據：頁面 2026-11-29 讀到「觀看 生命轉彎那一天 | HBO Max」、1 季（12 集）、18+、NT$183。— **confirmed (service page)**（tw-availability-2）
- **類型核對**：形式是黑色喜劇，但**主題是性侵後的創傷與同意（consent）**，五類分級全是 Severe。放在「喜劇」底下要明講調性沉重、需要觸發警告。

## 11. Normal People

1. **片名**：正常人（CATCHPLAY+ 編輯文；zh-Wikipedia 台灣「正常人（CatchPlay+）」，tw-availability-2）／*Normal People*／IMDb tt9059760
2. **劇情**：改編自 Sally Rooney 2018 年同名小說，講愛爾蘭小鎮同校的 Marianne（Daisy Edgar-Jones）與 Connell（Paul Mescal）從中學到大學分分合合的關係。由 Rooney、Alice Birch、Mark O'Rowe 編劇，Lenny Abrahamson 與 Hettie Macdonald 執導。來源：https://en.wikipedia.org/wiki/Normal_People_(TV_series) （read）。「愛爾蘭小鎮」是背景知識。
3. **季數與狀態**：**限定劇**，1 季 12 集，2020-04-26 在 BBC Three（英國）上線，美國在 Hulu。**已完結**。每集 23–34 分鐘。**製作國：愛爾蘭製作**：製作公司是愛爾蘭的 **Element Pictures** 與 Screen Ireland；infobox `country` 列 Ireland、United Kingdom、United States（BBC 與 Hulu 委製）。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（read）。Certifications：United Kingdom **15**、United States **TV-MA**、**沒有台灣列**（Ireland 15，RTÉ Player 標 18）。Parents Guide：Sex & Nudity **Severe**（792/1023）、Violence & Gore **Mild**（238/318）、Profanity **Moderate**（146/267）、Alcohol, Drugs & Smoking **Mild**（162/301）、Frightening **Mild**（150/263）。投稿提到：幾乎每集都有露骨性愛與男女正面全裸；Marianne 在瑞典的段落有勉強同意的 SM 與性暴力；一個角色短暫吸古柯鹼。來源：https://www.imdb.com/title/tt9059760/parentalguide/ （read）
5. **評分**：RT Tomatometer **91%**（91 則），Popcornmeter **92%**（500+）。Consensus：「Anchored by Daisy Edgar-Jones and Paul Mescal's vulnerable performances, Normal People is at once intimate and illuminating, beautifully translating the nuances of its source material.」來源：https://www.rottentomatoes.com/tv/normal_people/s01 （read）。IMDb **8.4**（121K）：https://www.imdb.com/title/tt9059760/ （read）
6. **推薦 tag**（4 類）：
   - A：BAFTA Mini-Series 2021 nom；GG Limited 2021 nom（只有提名）
   - B：Guardian 2020 #4；NYT2026 #49；BBC2021 #84=
   - C：IMDb 8.4（121K）
   - F：PTT 請推薦英劇 1
7. **前置作品**：原著小說，不必先看。
8. **台灣串流**：CATCHPLAY+（CATCHPLAY 頁從非台灣 IP 會轉址，無法載入標題頁）。Disney+ TW：不在片庫（entity-57048262… 回傳空殼）。證據：UpToGo 2026-04-07（https://uptogo.com.tw/%E5%A8%9B%E6%A8%82/%E9%9B%BB%E5%BD%B1/%E6%AD%A3%E5%B8%B8%E4%BA%BA%E5%93%AA%E8%A3%A1%E7%9C%8B%EF%BC%9F/）「台灣觀眾目前可透過 CatchPlay+ 觀看」，並說台灣 Disney+ 沒有；原始獨家上線 2020-07-03（ZEEK 2020-07-03；CATCHPLAY ed-says 2020-07-08 https://edsays.catchplay.com/tw/article-3696-icewdswo）。— **confirmed (Taiwan media, 2026-04-07). UpToGo is an SEO guide site, so this is the weakest "confirmed" row.**（tw-availability-2）
- **類型核對**：愛情，符合；性內容很重。

## 12. House of Guinness

1. **片名**：健力士王朝（台灣媒體，tw-availability-2）／*House of Guinness*／IMDb tt13542714
2. **劇情**：Steven Knight（《浴血黑幫》創作者）創作的歷史劇，講 19 世紀健力士家族：釀酒大亨 Sir Benjamin Guinness 死後，他的遺囑如何決定四個成年子女 Arthur、Edward、Anne、Ben 的命運。來源：https://en.wikipedia.org/wiki/House_of_Guinness （read；「focuses on the Guinness family during the 19th century」）；遺囑與子女取自 IMDb 簡介（read）；「《浴血黑幫》創作者」取自 RT consensus 的「creator Steven Knight's previous historical dramas」只是間接佐證，劇名是背景知識。
3. **季數與狀態**：第 1 季 8 集，2025-09-25 在 Netflix 上架。**2026-06-12 Netflix 已續訂第 2 季，預計 2027 年初開拍**。每集 44–55 分鐘。製作國：infobox 列 **Ireland 與 United Kingdom**；製作公司是英國的 Kudos 與 Nebulastar，Netflix 出品；故事背景在都柏林（候選檔註「UK-produced (Kudos) Netflix original, Ireland-set」）。來源：同上（read；「On June 12, 2026, Netflix renewed the show for a second season, with filming set to begin in early 2027」）
4. **分級**：IMDb 標題列 **TV-MA**（read）。Certifications：United Kingdom **15**、United States **TV-MA**、Taiwan **16+**。Parents Guide：Sex & Nudity **Moderate**（54/193）、Violence & Gore **Moderate**（36/86）、Profanity **Moderate**（32/86）、Alcohol, Drugs & Smoking **Moderate**（28/76）、Frightening **Mild**（36/68）。投稿提到：第 3 集男性正面全裸、數場露骨性愛（含第 5 集兩名男性）；反覆出現「Jesus F***ing Christ」；整部劇圍繞釀酒家族，喝酒抽菸很多。來源：https://www.imdb.com/title/tt13542714/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **90%**（51 則），Popcornmeter **68%**（500+）。Consensus：「Overflowing with dynastic intrigue and the rough-hewn grit that distinguished creator Steven Knight's previous historical dramas, House of Guinness goes down smooth like a silky pint.」來源：https://www.rottentomatoes.com/tv/house_of_guinness/s01 （read）。IMDb **7.4**（32K）：https://www.imdb.com/title/tt13542714/ （read）
6. **推薦 tag**（3 類，剛好達標）：
   - B：Radio Times 2025 #15
   - C：RT Popcornmeter 68%（RT25 清單；同列 Tomatometer 90% 標 B-score 不計）
   - D：Netflix 首週 5.2M views（WON26）
   - 注意：C 類唯一的一條是 68% 的觀眾分數，偏弱。
7. **前置作品**：沒有。
8. **台灣串流**：Netflix（原創）：https://www.netflix.com/tw/title/81664250 （ID 取自 TheFutonCritic 引用的 Netflix 預告說明）。證據：獨立評論@天下 2025-10-12（https://opinion.cw.com.tw/blog/profile/300/article/16661）「現在台灣Netflix正在上映」；Harper's Bazaar TW 2025-10-13 也寫 Netflix。— **confirmed (Taiwan media, 2025-10)**（tw-availability-2）
- **類型核對**：**時代家族劇**（Wikipedia：「historical drama」），歸「時代」符合，調性是家族權力鬥爭正劇。

## 13. The End of the F***ing World

1. **片名**：去X的世界末日（post-uk2-shows.txt；tw-availability-2 記 Netflix TW 索引標題「去 X 的世界末日」）／*The End of the F\*\*\*ing World*／IMDb tt6257970
2. **劇情**：改編自 Charles Forsman 2011–13 年的小誌漫畫，17 歲、自認是心理變態的 James（Alex Lawther）與憤怒、想逃離家庭的同學 Alyssa（Jessica Barden）一起出走公路旅行。來源：https://en.wikipedia.org/wiki/The_End_of_the_F***ing_World （read）
3. **季數與狀態**：2 季、16 集，2017-10-24 到 2019-11-04，**已完結**。**第 1 季 8 集**（「the eight-part first series」）。2019 年 10 月編劇 Charlie Covell 表示不打算做第 3 季。英國頻道 Channel 4，Netflix 負責國際發行（2018-01-05 國際上線）。每集 19–24 分鐘。製作國：**英國**（infobox）；製作公司 Clerkenwell Films、Dominic Buchanan Productions。候選檔把它標為「UK/US co (Netflix)」，但 Wikipedia infobox 只列英國，Netflix 的角色是國際發行。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（read）。Certifications：United Kingdom **15**、United States **TV-MA**、Taiwan **16+**。Parents Guide：Sex & Nudity **Moderate**（220/530）、Violence & Gore **Severe**（194/314）、Profanity **Severe**（260/332）、Alcohol, Drugs & Smoking **Moderate**（144/275）、Frightening **Moderate**（124/270）。投稿提到：James 在廁所被成年男子猥褻、Alyssa 差點被強暴；一場血腥的殺人；James 描述殺動物；一隻受傷的狗被開車輾過安樂死；第 1 季 79 次 f-word；青少年喝酒抽菸。來源：https://www.imdb.com/title/tt6257970/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **96%**（52 則），Popcornmeter **91%**（2,500+）。Consensus：「Misanthropy and humor pair perfectly in this romantically nihilistic show that proves that falling in love can feel like The End of the F***ing World.」來源：https://www.rottentomatoes.com/tv/the_end_of_the_f_ing_world/s01 （read）。IMDb **8.0**（252K）：https://www.imdb.com/title/tt6257970/ （read）
6. **推薦 tag**（4 類）：
   - A：BAFTA Drama Series 2020 win；RTS Drama Series 2018 win；Peabody 2018；BAFTA Drama Series 2018 nom
   - B：Guardian 2019 #28
   - C：IMDb 8.0（252K）
   - F：PTT 請推薦英劇 3；Dcard 2022 推薦串 約 4
7. **前置作品**：原著漫畫，不必先看。
8. **台灣串流**：Netflix：https://www.netflix.com/tw/title/80175722 （lead）。證據：Harper's Bazaar TW 2019-10-28（https://www.harpersbazaar.com/tw/culture/drama/g29603273/the-end-of-the-fxxxing-world-2-trailer/）S2「11月5日於Netflix正式上線」；DramaQueen「發行：Channel 4, Netflix(台灣)」（無日期）。— **licensed-old (latest Taiwan media 2019). Netflix co-production, so lapse risk is low.**（tw-availability-2）
- **類型核對**：黑色喜劇＋青春愛情，符合；暴力與性侵害情節偏重。

## 14. Good Omens

1. **片名**：好預兆（Prime Video zh_TW 頁標題；zh-Wikipedia；DramaQueen，tw-availability-2）／*Good Omens*／IMDb tt1869454
2. **劇情**：Neil Gaiman 改編他與 Terry Pratchett 1990 年的同名小說：末日將近，一個龜毛的天使（Michael Sheen）與一個貪圖享樂的惡魔（David Tennant）都太喜歡人間，只好聯手阻止世界末日。來源：https://en.wikipedia.org/wiki/Good_Omens_(TV_series) （read）；天使與惡魔的設定取自 IMDb 簡介（read）
3. **季數與狀態**：3 季、13 集（6／6／1）：2019-05-31、2023-07-28、2026-05-13。**已完結**。**第 1 季 6 集**（＝原著小說）；第 2 季是原創新故事，作為通往完結季的橋樑。2024 年 9 月 Gaiman 遭多名女性指控性侵，第 3 季停拍；同年 10 月 Gaiman 退出製作，第 3 季從 6 集縮成**一集 90 分鐘的完結篇**，2026-05-13 上線，評價褒貶不一。每集 45–99 分鐘。製作國：infobox 列 **United States 與 United Kingdom**，Amazon MGM Studios 與 BBC Studios 共同製作，Prime Video 播出。來源：同上（read；「the third series would be reduced to a single 90-minute episode, which was released on 13 May 2026」「The third series received mixed reviews from critics」）
4. **分級**：IMDb 標題列 **TV-14**（read）。Certifications：United Kingdom **12**（一集 PG）、United States **TV-14**、Taiwan **15+**。Parents Guide：五類都是 **Mild**——Sex & Nudity（166/302）、Violence & Gore（106/182）、Profanity（93/180）、Alcohol, Drugs & Smoking（125/159）、Frightening（95/151）。投稿提到：短暫裸臀；大量人群被燒死、有人被暴民燒死、釘十字架；核戰毀滅的威脅、從電話裡湧出的蛆。來源：https://www.imdb.com/title/tt1869454/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **85%**（98 則），Popcornmeter **93%**（2,500+）。Consensus：「A smörgåsbord of heavenly imagery and irreverent hilarity, Good Omens works thanks to Michael Sheen and David Tennant's very-nearly-holy (or maybe unholy?) chemistry -- though, at only six episodes, it's a rare adaptation that may have benefitted from being a little less faithful to the good book.」來源：https://www.rottentomatoes.com/tv/good_omens/s01 （read）。IMDb **8.0**（128K）：https://www.imdb.com/title/tt1869454/ （read）
6. **推薦 tag**（3 類，剛好達標）：
   - C：IMDb 8.0（128K）
   - E：Parrot UK top-10 2023
   - F：PTT 請推薦英劇 2 人推（原 PO 試看後的負評已刪）；PTT 2026 推薦串 1（只取「S1 很棒」，「S2 完全不推」已刪）
   - 注意：F 類原本是「褒貶互見」，扣掉負評後只剩 S1 的正評；寫作時不要說台灣觀眾普遍推薦整部。
7. **前置作品**：原著小說（第 1 季就是整本小說），不必先看。**寫作時要交代 Gaiman 性侵指控與第 3 季縮水成一集**。來源：同欄位 3（read）
8. **台灣串流**：Prime Video（Amazon 原創；S1–S3，S3 完結篇 2026-05-13 上線）。zh_TW 頁 https://www.primevideo.com/-/zh_TW/detail/%E5%A5%BD%E9%A0%90%E5%85%86/0Q7GFNBQ6IPO87MX4G4WD4GT4I 是語言頁，不是證據。證據：DramaQueen 2023-06-08（https://www.dramaqueen.com.tw/news/20230608/003.html）S2「7 月 28 日在 Amazon Prime Video 上線」。Leads：GloboWatch、izlebunu（2026-11-27 更新）列 Prime Video TW。— **licensed-old (latest Taiwan media 2023). Amazon original, so lapse risk is low.**（tw-availability-2）
- **類型核對**：奇幻喜劇，符合。

## 15. The Last Kingdom

1. **片名**：最後的王國（zh-Wikipedia 台灣；DramaQueen，tw-availability-2）／*The Last Kingdom*／IMDb tt4179452
2. **劇情**：Stephen Butchard 改編 Bernard Cornwell 的《撒克遜傳奇》（*The Saxon Stories*）系列小說。阿佛烈大帝抵禦北歐維京入侵時，生為撒克遜人、由維京人養大的 Uhtred 想奪回祖傳領地貝班堡。來源：https://en.wikipedia.org/wiki/The_Last_Kingdom_(TV_series) （read）；劇情取自 IMDb 簡介「As Alfred the Great defends his kingdom from Norse invaders, Uhtred--born a Saxon but raised by Vikings--seeks to claim his ancestral birthright」（read）。系列小說中文名是背景知識。
3. **季數與狀態**：5 季、46 集（8／8／10／10／10），2015-10-10 在 BBC Two 首播；Netflix 共同製作第 2 季、2018 年接手，2022-03-09 完結。續篇電影《*Seven Kings Must Die*》（七王喪鐘，tw-availability-2 用此名）2023-04-14 在 Netflix 上線，收尾整個故事。**已完結**。**第 1 季 8 集**。每集 50–59 分鐘。製作國：**英國**（infobox），Carnival Films 製作；第 3–5 季由 Netflix 出品。候選檔標「UK/US co (BBC America→Netflix)」。來源：同上；集數：https://en.wikipedia.org/wiki/List_of_The_Last_Kingdom_episodes （read）
4. **分級**：IMDb 標題列 **TV-MA**（read）。Certifications：United Kingdom **18**（部分集數 12、15）、United States **TV-MA**、Taiwan **16+**（self-applied）。Parents Guide：Sex & Nudity **Moderate**（227/761）、Violence & Gore **Severe**（212/279）、Profanity **Mild**（149/227）、Alcohol, Drugs & Smoking **Mild**（139/212）、Frightening **Moderate**（93/203）。投稿提到：有強暴場景（S1E3 女性被撕衣、觸摸）；斬首、肢解、頭骨碎裂見腦的特寫；多次自殺畫面；睡夢中被刺死。來源：https://www.imdb.com/title/tt4179452/parentalguide/ （read）
5. **評分**：RT S1 Tomatometer **87%**（31 則），Popcornmeter **94%**（2,500+）。Consensus：「The Last Kingdom fuses beautiful cinematography and magnificent action sequences to create highly gratifying historical drama.」來源：https://www.rottentomatoes.com/tv/the_last_kingdom/s01 （read）。IMDb **8.5**（195K）：https://www.imdb.com/title/tt4179452/ （read）
6. **推薦 tag**（3 類，剛好達標）：
   - A：RTS Drama Series 2016 nom（只有一次提名）
   - C：IMDb 8.5（195K）
   - F：PTT BBC 推薦串 1（「不會拖戲」）；PTT 請推薦英劇 1；PTT 2026 推薦串 1
   - 注意：A 類只靠一次 RTS 提名，三類裡最薄。
7. **前置作品**：原著小說，不必先看。電影《*Seven Kings Must Die*》是第 5 季之後的完結篇，看完影集再看。來源：同欄位 3（read）
8. **台灣串流**：Netflix（S3–S5 與 2023 年電影七王喪鐘為 Netflix 原創）。在 Netflix 來源裡沒有找到 title ID。證據：DramaQueen 2023-03-09（https://www.dramaqueen.com.tw/news/20230309/002.html）Netflix 電影上線。Leads：izlebunu（2026-10-30 更新）與一個台灣旅遊部落格（2026-10-30 更新）列 Netflix TW。— **licensed-old (Taiwan media 2023). Lapse risk is low.**（tw-availability-2）
- **類型核對**：時代動作劇，符合「時代」；暴力很重。

## 16. Patrick Melrose

1. **片名**：梅爾羅斯（CTWANT／DramaQueen，tw-availability-2）／*Patrick Melrose*／IMDb tt6586318
2. **劇情**：Benedict Cumberbatch 主演的迷你劇，改編 Edward St Aubyn 半自傳的 Patrick Melrose 系列小說，講貴族之子 Patrick 從童年受虐、成年後毒癮與酗酒，到試著復原的過程。五集都由 Edward Berger 執導、David Nicholls（《真愛挑日子》原著作者）編劇。來源：https://en.wikipedia.org/wiki/Patrick_Melrose_(miniseries) （read）；「尋求救贖與復原」取自 IMDb 簡介「the son of an aristocratic family seeks redemption and recovery」（read）；童年受虐、毒癮取自 Parents Guide（read）。
3. **季數與狀態**：**迷你劇**，5 集，2018-05-12 到 2018-06-09，**已完結**。英國 Sky Atlantic、美國 Showtime。每集約 1 小時（IMDb）。**製作國：英美合拍**：infobox 列 United Kingdom 與 United States；製作公司 Two Cities Television（STV Studios 旗下）、SunnyMarch（Cumberbatch 的公司，背景知識）、Rachel Horovitz Productions、Little Island Productions。來源：同上（read）
4. **分級**：IMDb 標題列 **TV-MA**（read）。Certifications：United Kingdom **18**、United States **TV-MA**、**沒有台灣列**。Parents Guide：Sex & Nudity **Moderate**（58/110）、Violence & Gore **Moderate**（30/51）、Profanity **Moderate**（27/46）、Alcohol, Drugs & Smoking **Severe**（64/67）、Frightening **Moderate**（23/45）。投稿提到：兩段閃回交代父親性侵兒子之前的情境（行為本身不拍）；主角長期吸食海洛因、古柯鹼等硬性毒品，母親酗酒；整部劇是兒童性侵創傷的長期後果，非常沉重。來源：https://www.imdb.com/title/tt6586318/parentalguide/ （read）
5. **評分**：RT（Miniseries）Tomatometer **90%**（68 則），Popcornmeter **45%**（1,000+）。Consensus：「Patrick Melrose is a scathing indictment of British high society's inherited dysfunction, cruelty, and the wealth that enables them. The Crown this ain't.」來源：https://www.rottentomatoes.com/tv/patrick_melrose/s01 （read）。**評論與觀眾落差很大**。IMDb **8.0**（36K）：https://www.imdb.com/title/tt6586318/ （read）
6. **推薦 tag**（3 類，剛好達標）：
   - A：BAFTA Mini-Series 2019 win；BPG Multichannel 2019 win；Emmy Limited 2018 nom
   - B：Guardian 2018 #4；G100 #51
   - C：IMDb 8.0（36K）
7. **前置作品**：原著五部小說，不必先看。
8. **台灣串流**：CATCHPLAY+（2019 年獨家；無法從非台灣 IP 載入標題頁）。證據：CTWANT 2019-10-24（https://www.ctwant.com/article/11729/）「全集於CATCHPLAY+全台獨家上架中」。沒有更新的證據。— **licensed-old (2019)**（tw-availability-2）
- **類型核對**：時代背景（1960 年代到 2000 年代的英國上流社會）的劇情劇，帶黑色幽默（RT consensus），但主題是兒童性侵與成癮，**不屬於輕鬆的喜劇或愛情**；放在「時代」底下要標明調性。

---

## 一覽

| # | 劇 | 製作國 | RT S1（則數）／Popcorn | IMDb（票數） | 推薦類別 | 台灣判定 |
|---|---|---|---|---|---|---|
| 1 | 真愛挑日子 | 英國（Netflix） | 92%（49）／85% | 8.0（69K） | A B C D E G（6） | confirmed |
| 2 | 戀愛修課 | 英國（Netflix） | 100%（60）／96% | 8.5（96K） | B C D F G（5） | confirmed |
| 3 | 性愛自修室 | 英國（Netflix） | 91%（80）／94% | 8.2（407K） | A B C E F（5） | licensed-old 2023 |
| 4 | 北愛少女 | 英國（Channel 4） | 100%（24）／95% | 8.5（81K） | A B C F（4） | licensed-old 2022 |
| 5 | 王冠 | 英國製作、Netflix 出品（Wikipedia：英美） | 88%（77）／95% | 8.6（287K） | A B C D E F（6） | licensed-old 2023 |
| 6 | 超時空奇俠 | 英國（BBC；2024–25 與 Disney） | 2005 版 85%（13）／94%；2024 季 93%（189）／31% | 2005–22：8.5（265K）；2023–25：6.1（27K） | B C E F（4） | confirmed（只有 2024–25） |
| 7 | 黑暗元素 | 英美合拍（BBC／HBO） | 77%（114）／82% | 7.7（97K） | B C D E（4） | confirmed |
| 8 | 宿敵 | 英國（Disney+） | 95%（40）／90% | 7.9（22K） | A B C E（4） | confirmed |
| 9 | 珍的不一樣 | 英國（Disney+） | 100%（25）／89% | 7.7（21K） | A B C（3） | confirmed（S1） |
| 10 | 生命轉彎那一天 | 英美合拍（BBC 主導、HBO 共製） | 98%（94）／75% | 8.0（29K） | A B C（3） | confirmed |
| 11 | 正常人 | 愛爾蘭製作（Element Pictures） | 91%（91）／92% | 8.4（121K） | A B C F（4） | confirmed（UpToGo） |
| 12 | 健力士王朝 | 愛爾蘭／英國（Kudos，Netflix） | 90%（51）／68% | 7.4（32K） | B C D（3） | confirmed |
| 13 | 去X的世界末日 | 英國（Channel 4；Netflix 國際發行） | 96%（52）／91% | 8.0（252K） | A B C F（4） | licensed-old 2019 |
| 14 | 好預兆 | 美英（Amazon／BBC Studios） | 85%（98）／93% | 8.0（128K） | C E F（3） | licensed-old 2023 |
| 15 | 最後的王國 | 英國（BBC Two → Netflix） | 87%（31）／94% | 8.5（195K） | A C F（3） | licensed-old 2023 |
| 16 | 梅爾羅斯 | 英美合拍（Sky／Showtime） | 90%（68）／45% | 8.0（36K） | A B C（3） | licensed-old 2019 |
