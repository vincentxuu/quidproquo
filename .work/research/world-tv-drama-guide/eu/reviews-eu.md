# EU 評價資料表：歐洲與拉美非英語劇 15 部（Metacritic／豆瓣／英文評論／台灣中文評論／分歧）

研究日期：2026-11-30。片單：`post-eu-shows.txt`（15 部）。IMDb、RT、Netflix 榜、Parrot 沿用 `candidates-ratings-viewing-buzz.md`，獎項與年度榜單沿用 `candidates-awards-critics.md`，PTT／Dcard／Netflix 台灣週榜沿用 `candidates-fans-taiwan.md`，這裡不重抓，只在「分歧」欄引用並標「（ratings 檔）」「（awards 檔）」「（fans 檔）」。

## 來源與方法

| 欄位 | 來源 | 工具 | 狀態 |
|---|---|---|---|
| Metacritic S1 Metascore＋評論數 | `metacritic.com/tv/<slug>/season-1/`，抓 `title="Metascore N out of 100" … data-testid="global-score-value-wrapper"`（頁面第一個 global-score，就是本季分數）＋ `Based on N Critic Reviews`；評論數再用 `critic-reviews/?season=season-1` 的 `Showing N Critic Reviews` 核對 | Groundlane `web_extract`（render=never）；slug 探測與 critic-reviews 頁改用終端機 `curl`（MC 可直連） | 15/15 查過。**11 部有頁面**，其中 **3 部 S1 沒有 Metascore**：紙房子（0 則）、找我經紀人（0 則）、菁英殺機（只有 2 則，「Available after 4 critic reviews」）。**4 部 MC 沒有這部劇的頁面**：親愛的孩子、逃離火山島、維京人的挑戰（`/tv/<slug>/` 404，MC 站內搜尋也沒有結果）。slug 陷阱：洗拿是 `senna-2024`、找我經紀人是 `call-my-agent!`（含驚嘆號）、柏林是 `berlin`（頁面描述確認是紙房子外傳）。**陷阱**（同英劇版）：沒分數的頁面，若用 `Metascore N out of 100` 全文比對，會抓到下方推薦區別部劇的分數（紙房子頁就出現一串 93、90、89…），必須只取 `global-score-value-wrapper` 那一格 |
| 豆瓣 S1 | 不直抓 `movie.douban.com/subject/`、不繞過 sec.douban.com。Exa 搜尋結果裡的豆瓣頁副本（行動版 subject 頁、站內搜尋頁、劇評頁）標 **cache**；豆列、百度摘要、評分聚合站（影哨 ysdb、片單志、Moovie 影牛、4kcine）與盜版站（看片狂人、迷你影視，只當數字線索）標 **snippet**；中文媒體引述附媒體與日期 | Exa `web_search_exa` | 3 部 cache 讀到分數＋人數（闇、親愛的孩子、洗拿）；2 部是 cache 的豆瓣劇評頁轉述分數（深空永航、亞森·羅蘋）；其餘 10 部 snippet 或中文媒體引述 |
| 英文評論 | MC `critic-reviews/?season=season-1` 抽外部連結（只取 NYT、Guardian、Variety、THR、IndieWire、Vulture、RogerEbert、Decider 等）→ 讀原文；MC 沒有頁面或沒有評論的，用 Exa／Groundlane 搜尋找署名評論 | Groundlane `web_fetch`（Guardian、Variety、THR、Vulture、RogerEbert）；jina `read_url`（Decider、IndieWire 的 Groundlane 抽取失敗或過大）；Exa `web_fetch_exa`／搜尋 highlights（NYT 預覽、NPR、Decider、Spectator、Globe and Mail） | **15/15 有署名評論**（read 8、partial 7）。NYT 兩篇（深空永航、出走布魯克林）只有付費牆預覽，降為補充 |
| 台灣中文評論 | 指定媒體（電影神搜、聯合報〈娛樂有評〉、500輯、鏡週刊、關鍵評論網、釀電影、VERSE、天下、報導者、風傳媒、方格子知名專欄）；找不到再列方格子個人沙龍或部落格並標明；香港、中國媒體不算 | Groundlane `web_search`（keenable＋browserbase，可用 `site:`）、Exa `web_search_exa`；讀文用 Groundlane `web_fetch`，換日線用 Exa `web_fetch_exa` | 見各條與文末統計 |

標記說明：**read** = 工具讀到頁面內文（全文或大半）；**read (Exa)** = Exa 抓到的全文副本或幾乎全文的 highlights；**partial** = 只讀到前段（輸出截斷、付費牆預覽或 Exa highlights）；**cache** = Exa 搜尋結果裡的豆瓣頁副本（快照日期不明）；**snippet** = 只看到搜尋摘要或聚合站數字，不算讀過、不能當評論用。

> **英文作者使用次數**（上限 3）：Joel Keller（Decider）主評 2 部＝柏林、親愛的孩子（逃離火山島另列為補充，若改當主評就到上限 3）；其餘各 1：Jade Budowski（Decider）、Caroline Framke（Variety）、Aramide Tinubu（Variety；英劇 UK1 也用過 1 次）、Bob Mondello（NPR）、Daniel Fienberg（THR）、Steve Greene（IndieWire）、Jen Chaney（Vulture；UK1 用過 1 次）、James Delingpole（The Spectator）、Julia Raeside（Guardian）、Sam Wollaston（Guardian；UK1 用過 1 次）、Robert Daniels（RogerEbert）、John Doyle（The Globe and Mail）、Jack Seale（Guardian）。
>
> **英文媒體分布**：Decider 3、Guardian 3（上限 6，未超）、Variety 2、THR 1、IndieWire 1、Vulture 1、RogerEbert 1、NPR 1、The Spectator 1、The Globe and Mail 1。後三家不在優先名單：深空永航的 NYT 只有預覽、逃離火山島與找我經紀人沒有優先名單媒體的 S1 評論可讀，才改用。
>
> **台灣中文作者**：各 1 部，沒有人重複：潘光中（電影神搜）、翁健偉（鏡週刊）、黃郁書（釀電影）、芬多經（關鍵評論網，筆名）、陳怡潔（天下《換日線》〈在倫敦醒來〉專欄）、曾蘭淑（信傳媒）；方格子個人沙龍：Castle（黑咖啡聊美劇）、楚天闊（影音亞空間）、職場讀書人、沐謙（影劇馬鈴薯）、夏流。**跨篇重複**：潘光中、翁健偉、Castle 在 UK1 各用過 1 次；潘光中是《柏林》唯一找到的台灣媒體署名評論，所以仍列出，寫作時可視情況改用或不引用。凱特C、艾米希莉這篇都沒有採用（艾米希莉有《亞森·羅蘋》第二部心得，未採用）。**4 部找不到台灣評論**：親愛的孩子、逃離火山島、維京人的挑戰、洗拿。

---

## 1. Money Heist 紙房子（Antena 3 → Netflix，2017；西班牙）

1. **Metacritic S1**：**沒有 Metascore**（tbd，「Critic reviews are not available yet」，0 則）。https://www.metacritic.com/tv/money-heist/season-1/ （read；頁面上的 93、90、89 等是推薦區別部劇的分數）。全劇頁 https://www.metacritic.com/tv/money-heist/ 也是 TBD。
2. **豆瓣 S1**：**8.5**（**60,982** 人，豆列〈大家都来抢银行〉摘要，https://www.douban.com/doulist/45755203/ ，snippet）。豆瓣劇評〈一部又刺激又无聊的剧〉2022-01-18 寫「《纸钞屋》第一季8.6，第二季8.2」（https://movie.douban.com/review/14149714/ ，cache，較早數字）。豆瓣譯名《纸钞屋 第一季》；subject：27185036（Moovie 影牛轉錄）。
3. **英文評論**：Decider，Jade Budowski，2017-12-20，〈Netflix's 'La Casa de Papel' Is A Top-Notch Spanish Heist Thriller That Keeps You Guessing〉。https://decider.com/2017/12/20/netflixs-la-casa-de-papel-is-a-top-notch-spanish-heist-thriller-that-keeps-you-guessing/ （read (Exa)；Netflix 初上架時的 13 集版第一季，文中未說看了幾集）
   - 摘要：她說搶劫公式大家都熟，但本劇「每一步都讓它顯得新鮮」，劇本緊、轉折出人意料，演員沒有演成漫畫人物；第一個鏡頭東京從床上彈起來就很難不上鉤。立場：強推。
   - 原文：「Come for the heist story, stay for the top-notch thriller.」
   - 補充：MC S1 沒有收錄任何評論；Guardian 2020-04-02 Ellen E Jones〈'It's pure rock'n'roll': how Money Heist became Netflix's biggest global hit〉是專題報導，不是評論（snippet）。
4. **中文評論（台灣）**：方格子「黑咖啡聊美劇」沙龍，Castle，2018-09-22，〈【影集推薦】《紙房子》第一季影評：史上最狂搶劫計畫，分秒都是驚喜的連環鬥智〉。https://vocus.cc/article/5ba59b97fd8978000147b20d （read (Exa)；評第一季 13 集）
   - 摘要：他逐一拆解教授、東京、柏林等角色的定位與弱點，說本劇吸引人的是「與人性環環相扣的策略」，而最大的變因正是人；結合密室內鬨、臥底與重細節的警匪對峙。立場：推。
   - 原文：「《紙房子》相當成功地在大眾已經相當熟悉的銀行搶案類型故事中，發展出一個全新的敘事方式」
   - 其他：關鍵評論網〈【串流哈燒片】Netflix《紙房子》第五季：缺少最初兩季的鬥智感…〉2021-09-08（https://www.thenewslens.com/article/156109 ，snippet，作者未讀到；評的是第五季）；珊迪瘋美劇〈《紙房子》一二季影評〉2020-06-12（部落格，partial）。
   - **建議正文用**：Castle（方格子個人沙龍；UK1 已用過他一次）。如要媒體來源，只能引關鍵評論網第五季文的標題，並說明評的是後期季。
5. **分歧**：**觀眾、收視、獎項都很高，英美評論幾乎缺席，口碑分季斷裂**。MC S1 0 則；RT S1 只有 6 則（100%），Popcorn 86%（RT 頁，cache）；IMDb 8.2（62.5 萬人）、Netflix 非英語史上 #4/#6/#7（第 3–5 部）、Google 2020 全球 #3、Parrot 2021 歐洲最高需求輸出劇（ratings 檔）；國際艾美劇情類 2018 得獎（awards 檔）。台灣 PTT 有「345季難看到爆」負評串，附和約 20 人，多數說前兩季好看（fans 檔）。**寫作要分季談**：本表數字只代表第一季（第 1–2 部）。

## 2. Berlin 柏林（Netflix，2023–；西班牙；紙房子外傳）

1. **Metacritic S1**：**40**（**4 則**）。https://www.metacritic.com/tv/berlin/season-1/ （read；頁面描述「The Money Heist spin-off is a prequel」，確認不是同名他劇）。**本表最低分**。
2. **豆瓣 S1**：**7.4–7.5**（人數約 5,800，不確定）。奈飛推薦 2024-01-07〈剧王「纸钞屋」衍生剧「柏林」不尽人意〉寫「刚刚开播，口碑一般，目前豆瓣 7.4分」（https://www.naifeituijian.com/front/article/1698/viewArticle ，snippet）；迷你影視轉錄 7.5／5,778 人（snippet，盜版站，只當線索）。豆瓣譯名《纸钞屋：柏林 第一季》。
3. **英文評論**：Decider，Joel Keller，2023-12-29，〈Stream It Or Skip It: 'Berlin' On Netflix, A 'Money Heist' Prequel Where Berlin Leads A Heist In His Glory Days As A Thief〉。https://decider.com/2023/12/29/berlin-netflix-review/ （read，jina；**只評第 1 集**）
   - 摘要：他說這是「相當標準的搶案劇」，有團隊、有計畫、有魅力領袖；比較特別的是柏林為了愛情明知會壞事也不在乎；團員之間的感情線「還看不出效果」。結論 STREAM IT。立場：推（溫和）。
   - 原文：「While Berlin doesn't bring anything new to the heist genre, the charm of Alonzo as Berlin makes the prequel worth watching for both fans of Money Heist and newcomers to the franchise.」（原文把 Alonso 拼成 Alonzo）
   - 補充：MC 列表上另外 3 則都偏負：Washington Post 2023-12-29〈"Money Heist" was a thriller. "Money Heist: Berlin" is the opposite.〉、Collider〈Netflix's 'Money Heist' Prequel Only Steals Your Time〉、Daily Beast〈soapy Money Heist prequel needs more heists〉（皆 snippet，只看到標題）。
4. **中文評論（台灣）**：電影神搜，潘光中，2024-01-03，〈【劇評】《柏林》：戀愛腦上身！當「柏林」還不是禁慾系男神完全體的時候〉。https://news.agentm.tw/271108/ （read；評全 8 集）
   - 摘要：他說這時的柏林計畫縝密卻常常見招拆招、前後矛盾；三條感情線讓劫案「支離破碎破綻百出」，衝著本傳精密犯案而來的觀眾「恐怕會大失所望」；若有第二季，希望柏林「再向完全體多邁進一點」。立場：有保留（偏負）。
   - 原文：「最最讓人受不了的是：這時候的柏林，完完全全是個戀愛腦。」
   - 其他：Netflix追劇筆記本〈【4看點】《紙房子柏林-外傳》影評〉2023-12-30（平台導流性質的追劇部落格，snippet，不算）。
   - **建議正文用**：潘光中（電影神搜），但他在 UK1 已用過；若要分散作者，本劇沒有第二篇台灣媒體署名評論可替換。
5. **分歧**：**評論低、收視高、中文觀眾不買單**。MC 40（4 則）、Collider／WaPo 都嫌「不是搶案劇是愛情劇」；Netflix 2024 上半年 49M、第二季 2026 上半年 28M（ratings 檔），台灣週榜 2024-01-07 #8（fans 檔）；IMDb 7.1、豆瓣 7.4，比本傳低一截。Keller 與潘光中對「戀愛腦」的觀察一致，差別在 Keller 認為演員魅力撐得住。

## 3. Elite 菁英殺機（Netflix，2018–2024；西班牙）

1. **Metacritic S1**：**沒有 Metascore**（tbd，只有 **2 則**，「Available after 4 critic reviews」）。https://www.metacritic.com/tv/elite/season-1/ （read）。2 則是 Variety 與 Vulture。
2. **豆瓣 S1**：**7.9**（**27,806** 人，百度百科轉錄、經百度搜尋摘要，snippet）。影哨 ysdb 7.8（snippet）、電影FM 7.8／7,963 人（較舊，snippet，未採用）。豆瓣譯名《名校风暴 第一季》（又名「菁英杀机(台)」）。
3. **英文評論**：Variety，Caroline Framke，2018-10-23，〈'Elite' Season 1 Review: Netflix Spanish Teen Drama Finds New Depth〉。https://variety.com/2018/tv/reviews/elite-season-1-review-netflix-1202989934/ （partial：前段約 5,000 字元；評全 8 集，文首註明含第一季劇透）
   - 摘要：朋友說它像《The O.C.》乘《Gossip Girl》除以《Veronica Mars》，她本來擔心是大雜燴，看十分鐘就放心了；三角戀、出櫃、頭巾等老梗都被「轉出更有趣的形狀」，倒敘的謀殺案讓人停不下來。還提醒觀眾要選西班牙原音。立場：推。
   - 原文：「"Élite" does indeed include countless teen show clichés, but it also relishes the opportunity to dig a bit deeper and twist them into more interesting shapes.」
   - 補充：Vulture 2018-10〈elite-netflix-teen-drama-review〉在 MC 列表（snippet，沒讀）。RT S1 14 則 100%，共識「highly digestible, technically strong trash TV」（RT 頁，cache）。
4. **中文評論（台灣）**：鏡週刊【追劇指南】，翁健偉，2019-01-11，〈《菁英殺機》如果流星花園尺度寬又大，鮮肉全都露〉。https://www.mirrormedia.mg/story/20190103ent019 （read (Exa)；評第一季 8 集）
   - 摘要：他拆解編劇公式：「好人角色就配一個壞人手足」，再讓不同階級、宗教、性別的人互相戀愛，衝突自然就出來；短短 8 集把階級、移民、同志、愛滋議題講得「異常豐富，又能講的很到位」。立場：強推。
   - 原文：「《菁英殺機》基本上就是《漢娜的遺言》＋《流星花園》＋《飛躍比佛利》＋《雙峰》＋《佈局》」
   - 其他：A Day Magazine，Wan W.（資深編輯），2019-08-27〈被譽為西班牙版《Gossip Girl》：懸疑影集《Elite》藏著更深的社會黑暗面〉（https://www.adaymag.com/2019/08/27/elite-netfliex.html ，partial，偏推薦導讀）；iamsy.com、Netflix追劇筆記本是個人部落格。
   - **建議正文用**：翁健偉（鏡週刊；UK1 用過一次）；想換作者可用 A Day Magazine Wan W.，但它偏第二季上架前的導讀。
5. **分歧**：**英美評論樣本極小、觀眾與台灣網友熱、評語集中在「好看的垃圾劇」**。MC 只有 2 則、RT 共識直接叫它「trash TV」；IMDb 7.1（10.4 萬人）、Parrot 西語劇輸出 #2（ratings 檔）；台灣 PTT 推薦串正評約 14，理由多是顏值與狗血，有人說「第四季超難看」（fans 檔）。獎項只有 Feroz 2019 提名（awards 檔）。適合放「好追的入門」，不適合當代表作。

## 4. One Hundred Years of Solitude 百年孤寂（Netflix，2024；哥倫比亞）

1. **Metacritic S1**：**80**（16 則）。https://www.metacritic.com/tv/one-hundred-years-of-solitude/season-1/ （read）
2. **豆瓣 S1**：**9.2**（人數不明）。Sir電影（毒Sir）2025-08-18 轉載於觀察者網風聞〈9.1，今年目前無人能敵〉：「2024年的第一季，至今豆瓣9.2」（https://user.guancha.cn/main/content?id=1717066 ，snippet）。財新 2025-01-22 寫「國內獲得豆瓣評分9.1」（https://mini.caixin.com/2025-01-22/102282027.html ，snippet）；城市頭條 2024-12-31 寫「開分拿下了8.7分…現如今已飆上了9.1分」（snippet）。開分 8.7 → 9.1 → 9.2。
3. **英文評論**：Variety，Aramide Tinubu，2024-12-11，〈'One Hundred Years of Solitude' Review: Netflix's Series Is Stunning〉。https://variety.com/2024/tv/reviews/one-hundred-years-of-solitude-review-netflix-1236233757/ （partial：前段約 4,500 字元；評 Part 1 全 8 集）
   - 摘要：她說馬奎斯生前拒賣版權，這次在兒子背書下拍成 16 小時兩部曲；不趕不省略，鏡頭會停在烏蘇拉廚房的麵包和湯上；第 6 集千日戰爭拍得血腥；演員表現「exceptional」。立場：強推。
   - 原文：「"One Hundred Years of Solitude" is exquisitely detailed and layered in intricate symbolism. The show is one of the most faithful page-to-screen adaptations in recent years.」
   - 補充：Guardian 2024-12-11〈Gabriel García Márquez's classic makes for startling TV beauty〉、THR〈Gorgeous, Ambitious Adaptation Captures Some of the Novel's Magic〉、Telegraph、The Atlantic 都在 MC 列表（皆 snippet，沒讀）。
4. **中文評論（台灣）**：方格子「影音亞空間」沙龍，楚天闊，2024-12-13，〈影集【百年孤寂】2024—這是對馬奎斯逝世十週年的最高敬意〉。https://vocus.cc/article/675c039ffd89780001d652f6 （read；評上架的 8 集）
   - 摘要：他自承大學讀完就把小說束之高閣，看完第一集回頭重翻；說影集「將馬奎斯魔幻寫實的文學，變成條理分明的敘事故事」，畫面構圖水準極高，雖遠不及閱讀時的想像，但不是濃縮版，是誠摯的改編。立場：推。
   - 原文：「這是一套可以讓你親近原小說的影集。」
   - 其他：釀電影〈埋了時間的人──馬奎斯《百年孤寂》與寺山修司《再見箱舟》的鏡像顯影〉2024-05-24（評小說與電影，不是影集，snippet）。
   - **建議正文用**：楚天闊（方格子個人沙龍）。找不到指定媒體的影集專評。
5. **分歧**：**評論、豆瓣、獎項一致高，觀看量相對小**。MC 80、豆瓣 9.2、IMDb 8.3；國際艾美男主角提名、Platino 影集獎、THR Fienberg 2024 #10（awards 檔）；但 Netflix 2024 下半年只有 9M、2025 上半年 5M（ratings 檔），台灣週榜上架後 3 週都沒進前十（fans 檔）。中文圈（豆瓣 9.2）比英美 MC（80）熱，原著讀者是主要觀眾。

## 5. The Eternaut 深空永航（Netflix，2025；阿根廷）

1. **Metacritic S1**：**73**（**5 則**）。https://www.metacritic.com/tv/the-eternaut/season-1/ （read）
2. **豆瓣 S1**：**6.2**（**4,382** 人，4kcine 轉錄，snippet）。豆瓣劇評〈Netflix的重磅新剧，又翻车了？〉2025-05-05 寫「目前IMDb7.7分，豆瓣仅6.2分」（https://movie.douban.com/review/16702309/ ，cache）；影哨 ysdb 6.2（snippet）。豆瓣譯名《永航员 第一季》；subject：36467839。
3. **英文評論**：NPR，Bob Mondello，2025-06-09，〈Review: 'The Eternaut' transforms an esteemed comic into a haunting Netflix series〉。https://www.npr.org/2025/06/09/nx-s1-5422356/netflix-the-eternaut-el-eternauta-argentina （read (Exa)；全文只描述到第 1 集開頭幾分鐘，其餘講原著與阿根廷背景）
   - 摘要：他詳述開場毒雪落下、街上人倒地的場面，再交代原著作者 Oesterheld 與四個女兒在軍政府時期「被失蹤」，說這讓故事在阿根廷有特殊重量；Darín 演得「soulfully」，整體「largely faithful」。立場：推。
   - 原文：「Chilling for any viewer — I'll stop here, just a few minutes into the first episode so you can discover the rest for yourself — these scenes have a special resonance in Argentina」
   - 補充：NYT 2025-05-01〈'The Eternaut' Review: Netflix Gives a Genre Classic New Life〉（partial：付費牆預覽，署名沒顯示）開頭：「One true thing to say about Netflix's perfectly decent alien-invasion series "The Eternaut": It's not bad, but you really should read the book first.」NPR 不在優先名單，NYT 讀不到全文，所以以 NPR 為主。
4. **中文評論（台灣）**：方格子「職場讀書人」沙龍，2025-05-16，〈【職場讀書人追劇】明明是科幻作品 卻暗藏了國家獨裁的歷史傷痕—《深空永航》〉。https://vocus.cc/article/682490b6fd89780001aaf196 （read；評全 6 集）
   - 摘要：作者說本劇不刻意描繪人性黑暗面，前半沉悶的鋪陳反而幫觀眾建立角色；毒雪有「磁極倒轉」解釋，讓科幻有現實感；知道背後的獨裁隱喻後，情節會多出政治意涵；對結局有疑惑，期待第二季。立場：推。
   - 原文：「儘管前半的步調相對緩慢，但故事的結構完整、具備十足的娛樂效果，充滿伏筆的結局，更會讓關種期待後續到底會怎麼發展。」（原文「關種」照錄）
   - 其他：電影神搜〈劇情&結局解析〉2025-05-06（解析文，不算評論）；biochono 痞客邦觀後感（部落格）；travelerwithmovie.com、Yahoo 香港影評（香港，不算）。
   - **建議正文用**：職場讀書人（方格子個人沙龍，也在 udn 女子漾寫專欄）。找不到指定媒體專評。
5. **分歧**：**阿根廷與英美評論、獎項高，中文觀眾低**。MC 73、RT 96%（ysdb snippet）、IMDb 7.2；國際艾美男主角提名、Platino 影集獎、Martín Fierro、NYT Hale 2025 國際劇榮譽提及、Parrot 2025 拉美最佳原創（awards 檔、ratings 檔）；但豆瓣只有 6.2，劇評普遍嫌前三集太慢、看不懂政治隱喻；台灣週榜上架當週沒進（fans 檔）。是本表**豆瓣與評論落差最大**的一部，落差原因（文化脈絡、節奏）正好是正文可以講的點。

## 6. Dark 闇（Netflix，2017–2020；德國）

1. **Metacritic S1**：**61**（10 則）。https://www.metacritic.com/tv/dark/season-1/ （read）。全劇總分 72（18 則，MC 全劇評論頁經 Exa highlights，snippet），第三季拿到 Daily Beast、RogerEbert 的 100 分。
2. **豆瓣 S1**：**9.0**（**110,244** 人）。Exa 快取的豆瓣站內搜尋頁（https://www.douban.com/search?cat=1002&q=dark ，cache）。豆列 2025-12-13 摘要 9.0／110,401 人（snippet，較新）。百度摘要另提到 2019 年時第一季曾是 8.3（snippet，未採用）。豆瓣譯名《暗黑 第一季》。
3. **英文評論**：The Hollywood Reporter，Daniel Fienberg，2017-11-30，〈'Dark': TV Review〉。https://www.hollywoodreporter.com/tv/tv-reviews/dark-review-1063180/ （partial：前段約 5,000 字元；**根據前 5 集寫成**）
   - 摘要：**這是保留偏負的評論**。他說本劇像少了溫暖與幽默的德國版《怪奇物語》；台詞與片名一再強調「一切都有關聯」，主題「用鏝刀抹上去」；畫面確實出色，1986 年線比現代線好看，因為那時的角色還能開玩笑。標題列的 Bottom Line：「A simultaneously on-the-nose and baffling puzzle.」立場：保留。
   - 原文：「Through five of its first 10 episodes, Dark is tremendously successful at making me unsure of what's going on and how its world is operating — and largely unsuccessful at making me care beyond that.」
   - 補充：NYT 2017-12-05〈With 'Dark,' Netflix Delivers Science Fiction With European Roots〉、IndieWire、Vulture 在 MC 列表（snippet，沒讀）；The Verge Tasha Robinson 2017-12-01「hard to watch, and impossible to stop watching」（Exa highlights，partial，可當正評對照）。
4. **中文評論（台灣）**：方格子「影劇馬鈴薯」沙龍，沐謙，2020-10-05，〈Netflix《闇》：時間是永無止盡的循環〉。https://vocus.cc/article/5f7ad20afd897800014cc89a （read (Exa)；評全三季，S1 只是一部分）
   - 摘要：她說第一季燒腦主要是角色太多造成臉盲，熟了就好；第三季才真正讓人腦袋打結，看完結局才知道是為了填前兩季的坑；抱怨坑挖太多、拖到最後才一次收、第一季恐怖配樂濫用。立場：推（有保留）。
   - 原文：「對劇情鋪陳最大的抱怨，是三季中坑挖得太多，卻沒有陸續填補，而是拖到最後一刻才一口氣將來龍去脈串接起來。」
   - 其他：DramaQueen〈第一季結局解析〉2017-12-21（解析文，不算）；FILMBURNS 沈維彬（spill.hk）、虛詞 紅眼、Corrupt the Youth Yu Hui（原刊《號外》）都是**香港**，不算台灣。
   - **建議正文用**：沐謙（方格子個人沙龍），並說明她評的是全三季。找不到指定媒體專評。
5. **分歧**：**首季評論冷淡、觀眾與中文圈封神、越評越高**。MC S1 61、Fienberg 嫌「說教又難懂」；但豆瓣 S1 9.0（11 萬人）、IMDb 8.7（57 萬人，本表最高人數之一）（ratings 檔）、BBC 2021 二十一世紀百大 #58（awards 檔），第三季 MC 單篇拿到 100。台灣 PTT 稱「神劇」，常見抱怨是臉盲、角色太多（fans 檔），與沐謙、Fienberg 的抱怨一致。和英劇《浴血黑幫》同一型：首播評論不代表系列評價。

## 7. 1899 1899（Netflix，2022；德國；多語劇，英語比例高）

1. **Metacritic S1**：**68**（12 則）。https://www.metacritic.com/tv/1899/season-1/ （read）
2. **豆瓣 S1**：**7.0**（約 1 萬人，2022-11 數字）。澎湃新聞〈《1899》：《暗黑》原班人馬的新劇，怎麼不靈了？〉M. 伍德，2022-11-27：「它目前的豆瓣7.0評分（一路下降）與《暗黑》的9分以上差距很大」（https://www.thepaper.cn/newsDetail_forward_20859739 ，read (Exa)，中國媒體）。百度摘要：開分 8.2–8.3，2022-11-21 跌到 7.1、約 1 萬人；2024-12 的轉錄是 6.8（皆 snippet）。
3. **英文評論**：IndieWire，Steve Greene，2022-11-17，〈'1899' Is Netflix's Next Big TV Experiment〉。https://www.indiewire.com/criticism/shows/1899-review-netflix-big-experiment-1234783342/ （read，jina；評全 8 集；**B+**）
   - 摘要：他說《1899》和《闇》一樣幾乎只交易「宏大的想法」；船艙從甲板到鍋爐房的階級空間很清楚，多國演員用語言以外的方式溝通；但第一季像序章，「刻意不完整」。立場：推（有保留）。
   - 原文：「So "1899" is long on ideas and relatively short on answers, setting up a dynamic where success or failure depends entirely on who is setting sail.」
   - 補充：Guardian 2022-11-17〈1899 review – this painfully slow sci-fi show is absolutely agonising〉（snippet，沒讀，作者未見，是明確負評）；Variety〈Netflix's Crafty Puzzle Drifts Off Course〉（snippet）。
4. **中文評論（台灣）**：方格子，夏流，2022-12-01，〈虛實變幻的大洋迷航｜1899〉。https://vocus.cc/article/6388b470fd897800013a0884 （read；評第一季全 8 集）
   - 摘要：她介紹三艘姊妹船與倒三角符號，肯定劇組用虛擬攝影棚、考究各國服裝，並透過乘客帶出階級、性暴力與同志處境；承認許多謎團像「故弄玄虛」，但相信是第二、三季的伏筆。立場：推。
   - 原文：「整部影集在劇情、人物營造、美術上都維持高水準的表現，相信許多未解釋，甚至令人感到突兀的部分，也是在為後續劇情埋下伏筆。」
   - **注意**：這篇打了方格子「我的必推影劇清單」SEO 有獎徵文標籤，是個人投稿；而且 Netflix 已在 2023 年取消續訂，她期待的後續不會來。
   - **建議正文用**：夏流（方格子個人沙龍），引用時說明寫於取消續訂前。找不到指定媒體專評。
5. **分歧**：**評論中等、豆瓣崩盤、續訂被砍**。MC 68、IndieWire B+、Guardian 罵「agonising」；豆瓣 8.3 開分跌到 7.0／6.8，澎湃評論說它「貪多而淺薄」；IMDb 7.3（12.7 萬人）（ratings 檔）；台灣 PTT 有〈第二季取消續訂〉91 推、〈1899爛爆竟然評價高？〉23 推，台灣週榜上架 2 週沒進（fans 檔）。正文要提它是多語劇、英語比例高。

## 8. Dear Child 親愛的孩子（Netflix，2023；德國）

1. **Metacritic S1**：**MC 沒有這部劇的頁面**（`/tv/dear-child/`、`/tv/liebes-kind/`、`/tv/dear-child-2023/` 皆 404；MC 站內搜尋 dear child 也沒有）。
2. **豆瓣 S1**：**7.1**（**2,918** 人）。Exa 快取的豆瓣行動版 subject 頁（https://m.douban.com/movie/subject/36456852/ ，cache；豆瓣譯名《亲爱的孩子》）；星級分布 5 星 12.1%、4 星 39.3%、3 星 41.0%。熱門短評多說「最後一集拉胯」「虎頭蛇尾」（cache）。
3. **英文評論**：Decider，Joel Keller，2023-09-07，〈'Dear Child' Netflix Review: Stream It Or Skip It?〉。https://decider.com/2023/09/07/dear-child-netflix-review/ （partial：Exa highlights 約大半篇；**只評第 1 集**）
   - 摘要：他說很多驚悚劇故意對觀眾隱瞞，本劇的碎片化敘事卻是有機的，讓觀眾和劇中人一起拼湊真相；Naila Schuberth 演的 13 歲漢娜把觀眾帶進她的世界。結論 STREAM IT。立場：推。
   - 原文：「Dear Child presents its audience with a confounding puzzle and fragmented perspectives, but in a way that draws viewers in instead of ticking them off, which happens less often than you might think.」
   - 補充：The Saturday Paper（澳洲），Sarah Krasnostein，2024-04-03〈Dear Child〉（partial，評全劇）：「This is a show that avoids the prurience of horror for its own sake and lands on something of high human worth: imperfect hope.」
4. **中文評論（台灣）**：**找不到台灣媒體署名評論**。只有 Netflix追劇筆記本〈《親愛的孩子》影評與評價〉2023-09-09（https://screenpotatoes.com/2023/09/09/dear-child-review/ ，snippet；追劇部落格，作者自稱只寫心得不寫影評）。
   - **建議正文用**：無；中文面只能引豆瓣短評的「虎頭蛇尾」。
5. **分歧**：**評審大獎、收視爆量、觀眾嫌結局**。國際艾美電視電影／迷你劇 2024 得獎、德國電視獎提名（awards 檔）；Netflix 2023 下半年 53M、被點名為亮眼作品（ratings 檔）；但 IMDb 只有 7.3、豆瓣 7.1，英美主流媒體幾乎沒評（MC 沒頁面）。觀眾面一致的抱怨是第 6 集收尾太倉促。

## 9. Unorthodox 出走布魯克林（Netflix，2020；德國製作；意第緒語為主）

1. **Metacritic S1**：**85**（11 則）。https://www.metacritic.com/tv/unorthodox/season-1/ （read）
2. **豆瓣 S1**：**8.7**（約 **1.1 萬**人，片單志轉錄，https://www.cinepd.com/work/lijingpandao-2020/ ，snippet）。界面新聞〈故事满分、全程高能，这种良心剧，怎么就没人看呢？〉2020-05-25（首席影評官，一盎油）寫「尽管豆瓣评分达到了8.7，但数据显示观影人数只有两千多人」（https://www.jiemian.com/article/4426688.html ，read (Exa)，中國媒體，較早數字）。豆瓣譯名《离经叛道》。
3. **英文評論**：Vulture，Jen Chaney，2020-03-27，〈Unorthodox Is a Beautiful, Immersive Portrait of a Woman's Rebirth〉。https://www.vulture.com/2020/03/unorthodox-netflix-series-review.html （partial：前段約 4,500 字元；她說是疫情開始後第一部一口氣看完的劇，評全 4 集）
   - 摘要：她說本劇在疫情封城時提供了「被帶到別處」的魔法；Maria Schrader 用紀錄片的眼光拍哈西迪儀式，面紗、窗簾、玻璃門都是隔閡的隱喻；直白呈現女性受到的對待，同時尊重宗教本身。立場：強推。
   - 原文：「Haas gives an extraordinary performance here, evoking fear, grief, and a mix of both naïveté and wonder at what she discovers in Berlin.」
   - 補充：NYT 2020-03-25〈Review: 'Unorthodox,' a Stunning Escape From Brooklyn〉，NYT Critic's Pick（partial：付費牆預覽，署名沒顯示）。
4. **中文評論（台灣）**：釀電影，黃郁書，2020-04-23，〈《出走布魯克林》：帶著歷史傷痕，找尋自我的可能性〉。https://filmaholic.tw/series/5ea04f5efd89780001c1291c/ （read；評全 4 集）
   - 摘要：她說上線後台灣討論度不高但頗受好評；從柏林湖畔「湖就只是湖而已」一場對照德國人與哈西迪社群面對大屠殺記憶的方式：後者把集體創傷刻成血脈相承的團結，也因此排外；艾絲蒂的出走不只是女性反抗宗教，也是受害者後代「以自我而非群體的面目而活」。立場：推。
   - 原文：「儘管題材冷門，觀看時卻不會覺得疏離或沉重……短短四集，張力十足，後勁深刻。」
   - 其他：cacao 可口雜誌〈《出走布魯克林》：從猶太教極端正統派，看娜拉在二十一世紀〉2020-05-21（snippet）；Vogue Taiwan 2020-04-08（導流性質，snippet）。
   - **建議正文用**：黃郁書（釀電影）。
5. **分歧**：**評審、獎項、豆瓣都高，看的人少**。MC 85、RT 96%（ysdb snippet）、Emmy 迷你劇 2020 提名、金球 2021 提名、Guardian 2020 年度 #11（awards 檔）；IMDb 8.0（10 萬人）（ratings 檔）；豆瓣 8.7，但界面 2020 年說只有兩千多人看。台灣只在譯名清單出現，沒有 PTT 討論熱度（fans 檔）。正文要標語言：意第緒語為主，夾英語與德語；美德合拍，fans 檔曾暫列英語劇排除。

## 10. La Palma 逃離火山島（Netflix，2024；挪威）

1. **Metacritic S1**：**MC 沒有這部劇的頁面**（`/tv/la-palma/`、`/tv/la-palma-2024/` 皆 404；站內搜尋沒有）。
2. **豆瓣 S1**：**6.1**（**1,406** 人，看片狂人轉錄，snippet，盜版站只當數字線索）。Moovie 影牛 6.1（subject 36676277，snippet）。豆瓣譯名《逃离火山岛》。豆瓣短評常見「剧情很拖沓」「违背地理常识」（經轉錄，snippet）。
3. **英文評論**：The Spectator，James Delingpole，2025-01-30，〈Not a complete waste of time: Netflix's La Palma reviewed〉。https://spectator.com/article/not-a-complete-waste-of-time-netflixs-la-palma-reviewed/ （partial：Exa highlights 約大半篇；評全 4 集）
   - 摘要：他把 Netflix 比作「義大利麵配現成青醬」，說本劇是典型 Netflix：不會向朋友大推，但看完不覺得浪費時間；外景很美，結尾橡皮艇逃巨浪「不完全可信」，但有幾個巧妙情節讓它高於一般電視災難片；嫌角色被塞進 Netflix 的多元框框。他也質疑劇中的氣候與海嘯模型。立場：有保留的推。
   - 原文：「La Palma is classic Netflix. You wouldn't necessarily rave about it to your friends.」
   - 補充：Decider，Joel Keller，2024-12-12〈Stream It Or Skip It: 'La Palma' On Netflix…〉（partial，只評首集，STREAM IT）：「La Palma is fairly typical disaster fare, but a relatively small main cast and a lack of melodrama make the show worth a watch」。Delingpole 是英國右派專欄作家，引用時可註明他對氣候議題的立場；若要換成優先名單媒體，就改用 Keller（Keller 會到 3 部上限）。
4. **中文評論（台灣）**：**找不到台灣媒體署名評論**。只有部落格：chinthings〈Netflix 挪威影集《逃離火山島》簡介與觀後感（上）〉2025-01-02（snippet）；Netflix追劇筆記本〈《逃離火山島》評論＋劇情＋解析＋結局〉2024-12-13（partial，追劇部落格）：「整體來說，這是一部格局不大的影集」。
   - **建議正文用**：無；可引 fans 檔的 PTT 新聞串反應（觀眾反應整理，不是評論）。
5. **分歧**：**全本表收視最高之一、口碑最低之一**。Netflix 非英語劇史上 #8（70.3M）、2024 下半年 52M（ratings 檔），台灣週榜從 #8 爬到 #2，Yahoo 稱「以挪威劇來說非常罕見」（fans 檔）；但 IMDb 6.2、豆瓣 6.1、MC 沒頁面、零獎項；PTT 新聞串正評約 6、負評約 8，十多人罵女兒角色（fans 檔）。英文評論的共同語氣是「普通但看得完」。

## 11. Norsemen 維京人的挑戰（NRK → Netflix，2016–2020；挪威；挪威語與英語雙版，Netflix 為英語版）

1. **Metacritic S1**：**MC 沒有這部劇的頁面**（`/tv/norsemen/`、`/tv/vikingane/`、`/tv/norsemen-2016/` 皆 404；站內搜尋 norsemen、vikingane 都沒有）。
2. **豆瓣 S1**：**8.3**（**502** 人，看片狂人轉錄，snippet，盜版站只當數字線索）。豆瓣短評頁（https://movie.douban.com/subject/27118094/comments?status=P ，cache，沒有分數欄）可見短評「Monty Python+Vikings」「第二季差評，只看第一季就可以了」；百度摘要顯示「看过(130)」（snippet）。豆瓣譯名《挪威的维京人 第一季》。**樣本很小**。
3. **英文評論**：The Guardian，Julia Raeside，2017-09-14，〈Norsemen review – Monty Python meets Game of Thrones in this Norwegian comedy〉。https://www.theguardian.com/tv-and-radio/2017/sep/14/norsemen-netflix-review （read；評全 6 集，「What is it? / Why you'll love it」推薦格式）
   - 摘要：她說這是挪威人特地拍成英語版的「喜劇魅力攻勢」，笑點來自八世紀的殘酷生存和現代人瑣碎煩惱的對撞；代理酋長 Orm 像《辦公室》的 David Brent，又有《老爸上戰場》與 Basil Fawlty 的影子；常常噁心、血腥。立場：強推。
   - 原文：「If you are left uncharmed by Norsemen you are both heartless and immune to their heartily irreverent approach to situation comedy.」
4. **中文評論（台灣）**：**找不到**。只有 PTT EAseries〈[心得] Norsemen S1-S3〉（https://www.ptt.cc/bbs/EAseries/M.1595862289.A.5AC.html ，snippet，網友心得）。
   - **建議正文用**：無。
5. **分歧**：**評論與挪威國內獎項肯定，國際觀眾數字小**。Guardian 2017 年度 #29、挪威 Gullruten 幽默節目獎 2017、2020 兩度得獎（awards 檔）；IMDb 7.7（2.5 萬人）（ratings 檔）；豆瓣 8.3 但只有約 500 人。台灣譯名在本輪來源都沒看到（fans 檔），PTT 只有一篇心得。正文要標語言：Netflix 播的是英語版。

## 12. Borgen 權力的堡壘（DR → Netflix，2010–2022；丹麥）

1. **Metacritic S1**：**91**（12 則）。https://www.metacritic.com/tv/borgen/season-1/ （read）。**本表最高分**。MC 列表多是美國 2012–2015 年經 Link TV、DVD、Netflix 晚到的評論（NYT 2012、Slate 2012、IndieWire 2013 DVD 評、Salon 2013），丹麥首播時的評論不在列。
2. **豆瓣 S1**：**8.9**（**1,207** 人，迷你影視轉錄，snippet；SubHD 轉錄 8.9／1,101 人，snippet）。豆瓣譯名《权力的堡垒 第一季》。**樣本小**。
3. **英文評論**：The Guardian，Sam Wollaston，2012-01-07，〈TV review: Borgen | Sherlock〉。https://www.theguardian.com/tv-and-radio/2012/jan/07/tv-review-borgen-sherlock （read：Borgen 段落全讀，後段 Sherlock 截斷；**只評 BBC Four 首播的前 2 集**，合評專欄）
   - 摘要：他先把劇情硬套成英國政壇（卡麥隆、米勒班、克萊格）再自承比喻失靈；說 Birgitte Nyborg 是「自 Sarah Lund 以來最棒的角色」，沒有《謀殺拼圖》那種啃指甲的急迫，但一樣有人味、更溫暖。立場：強推。
   - 原文：「It's a fantastically compelling and intricate drama about politics, gender, change and (mainly) power.」
4. **中文評論（台灣）**：信傳媒，曾蘭淑，2023-07-25，〈民主是公開透明 《Borgen》燒腦政治神劇 竟與國際現實如此相似〉。https://www.cmmedia.com.tw/home/articles/41271 （partial：前段約 3,000 字元；四季一起談，第一季第一集有專段）
   - 摘要：她因比爾·蓋茲夏季書單而追劇；以第一季第一集說明丹麥黨內會唾棄抹黑政治，對照台灣藍綠口水戰；劇中官員利益迴避的標準「展現丹麥高度道德性的民主本質」，也寫到首相家庭崩解。立場：強推（兼政治評論）。
   - 原文：「《Borgen》第一季第一集，讓我看了就著迷。」
   - 其他：Savoir〈如何想像一個女總理：《權力的堡壘》（Borgen）〉2020-12-13（https://www.savoirtw.org/article/3538 ，snippet；Groundlane 回 403 機器人驗證，沒讀）。
   - **建議正文用**：曾蘭淑（信傳媒），註明文章大半在談台灣政治對照；若讀得到 Savoir 那篇，可換用（Savoir 在 UK1 用過羊老賊，作者未確認）。
5. **分歧**：**評論與經典榜單一致高，華語圈觀眾很少**。MC 91（本表最高）、RT S1 100%（14 則，snippet）、Guardian 二十一世紀百大 #67、BBC 2021 #40（awards 檔）；IMDb 8.4（3.3 萬人）（ratings 檔）；豆瓣 8.9 只有約 1,200 人，台灣譯名在 fans 檔都沒確認、只有 DataLounge 弱訊號。第 4 季 2022 由 Netflix 合製，S1 的「Netflix 劇」身分是後來補上的。

## 13. Lupin 亞森·羅蘋（Netflix，2021–；法國）

1. **Metacritic S1**：**82**（8 則）。https://www.metacritic.com/tv/lupin/season-1/ （read）。MC 的 season 1 應是 Part 1（5 集；推測，頁面沒寫集數）。
2. **豆瓣 S1**：**7.9**（人數不明）。影哨 ysdb 7.9（https://www.ysdb.cc/titles/2373 ，snippet）。豆瓣劇評〈处处赢过福尔摩斯，却离神剧差了点〉2021-03-22：「在imdb上只拿到7.6分，豆瓣上也只有7.9分」（https://movie.douban.com/review/13336725 ，cache）；另一篇 2021-04-27 劇評說「豆瓣该剧评分已经跌破8分了」（cache）；澎湃「獨立魚電影」2021-01-29 寫豆瓣 8 分（snippet）。豆瓣譯名《亚森·罗宾 第一季》。
3. **英文評論**：RogerEbert.com，Robert Daniels，2021-01-05，〈Netflix's Lupin is the First Great Show of 2021〉。https://www.rogerebert.com/streaming/lupin-tv-review-2021-netflix （read：Groundlane `web_fetch` 讀前段＋`web_extract` 抓結尾段；署名取自作者連結 `/contributors/robert-daniels`；評 Part 1 全 5 集）
   - 摘要：他說本劇融合《路德探長》、福爾摩斯與《臥底》，劇情「像熔化的鐵軌一樣扭曲」但剪接總能把火車帶出隧道；Assane 利用白人對黑人移民的視而不見當掩護，警隊裡的阿拉伯裔警探也被同事忽視；缺點是華生型搭檔 Benjamin 前五集只是陪襯。立場：強推。
   - 原文：「"Lupin" is not only totally addictive, it's the first great television show of 2021.」
   - 補充：Variety、LA Times、Rolling Stone、The Atlantic、Decider 都在 MC 列表（snippet，沒讀）。
4. **中文評論（台灣）**：關鍵評論網，芬多經（筆名），2021-01-20，〈Netflix《亞森羅蘋》：充滿法式浪漫的怪盜紳士，但別要求看到正宗的推理劇〉。https://www.thenewslens.com/article/146221 （read (Exa)；評 Part 1 全 5 集）
   - 摘要：他從台灣人對東方出版社黃色封面亞森羅蘋的記憶切入，整理影集對〈王后的項鍊〉〈羅蘋越獄〉等原著的致敬；肯定導演 Leterrier 剪接俐落，但直言「更接近羅蘋的模仿犯」：懸疑性薄弱、對白蒼軟、逃獄段落太誇張。立場：有保留。
   - 原文：「《亞森羅蘋》與其說是改編，其實更接近羅蘋的模仿犯。」
   - 其他：GQ Taiwan，Daniel Hsu，2021-01-12〈【GQ科普】實際的「亞森羅蘋」是什麼樣子？〉（科普導讀，不算評論）；艾米希莉〈第二部影評心得〉（評 Part 2，依指示不採用）；ddm.com.tw 懶人包（解析）。
   - **建議正文用**：芬多經（關鍵評論網，筆名專欄）。
5. **分歧**：**評論與收視一致高，觀眾分數偏低**。MC 82、RT 98%，但 RT 爆米花只有 64%（ysdb snippet）、IMDb 7.5、豆瓣 7.9 且一路往下；收視是 Netflix 非英語史上 #5/#9、Part 4 在 2026-10-26 週拿全球非英語 #1（ratings 檔）；金球劇情類 2022 提名、國際艾美提名、Guardian 2021 #45（awards 檔）。台灣週榜三年都進前十，但 PTT 列表有〈評價有這麼慘？〉65 推、〈S1 PART2 秀出新一波的下限〉59 推（fans 檔）。英文評論強推「上癮」，中文評論與觀眾的共同保留是「推理不嚴謹」。

## 14. Call My Agent! 找我經紀人（France 2 → Netflix，2015–2020；法國）

1. **Metacritic S1**：**沒有 Metascore**（tbd，「Critic reviews are not available yet」，0 則）。https://www.metacritic.com/tv/call-my-agent!/season-1/ （read；slug 含驚嘆號）
2. **豆瓣 S1**：**9.0**（**6,080** 人，豆列〈法国电视剧｜看点法剧来消遣〉摘要，https://m.douban.com/doulist/132642338/ ，snippet）。百度摘要轉錄豆瓣 subject 頁：9.0／6,545 人、5 星 58.2%（snippet，較新）。豆瓣劇評頁（https://movie.douban.com/subject/26638338/reviews ，cache，沒有分數欄）確認 subject 26638338。豆瓣譯名《百分之十 第一季》。
3. **英文評論**：The Globe and Mail（加拿大），John Doyle，2018-03-04，〈Review: Call My Agent! is a gem of a series about showbiz strangeness〉。https://www.theglobeandmail.com/arts/television/review-call-my-agent-is-a-gem-of-a-series-about-showbiz-strangeness/article38200763/ （read (Exa)；評第一季 6 集）
   - 摘要：他說這可能是描寫演員經紀人最準確的劇，比《明星伙伴》的 Ari Gold 不那麼漫畫化；第一集 Cécile de France 因「太老」被昆汀刷掉，經紀人與演員雙方都被同情；新人 Camille 的常識視角讓觀眾容易代入。立場：強推。
   - 原文：「A French-language series, it's an absolute gem, making the professional and personal lives of agents the focus of humour that is gentle, yet astringent.」
   - 補充：BBC，Will Gompertz，2021-01-23〈Call My Agent! … ★★★★★〉（partial，評全四季）：「Call My Agent! is a masterpiece of contemporary television」。MC S1 沒有評論，優先名單媒體找不到讀得到的 S1 評論，所以用 Globe and Mail。
4. **中文評論（台灣）**：天下《換日線》〈在倫敦醒來〉專欄，陳怡潔，2021-02-19，〈法國另一半激動直嘆「真的很巴黎！」──Netflix 喜劇《找我經紀人》致敬法國影壇〉。https://crossing.cw.com.tw/article/14496 （read (Exa)；四季一起談）
   - 摘要：她說本劇的賣點是法國明星客串「演自己」並自嘲；拿《艾蜜莉在巴黎》對比，一個是「美國人眼中的巴黎」，一個是法國人看了都說很 parisien 的巴黎；以前法文系學生的身分，看老牌影星重出江湖像見到老朋友。立場：推。
   - 原文：「《找》沒有「法式想像」，只有「法式情境」」
   - 其他：ETtoday 雲論〈看劇人生》抱歉《艾蜜莉在巴黎》！《找我經紀人》才是Netflix上最佳法國影集〉，姬貴妃（筆名），2021-04-17（https://forum.ettoday.net/news/1961950 ，read；四季一起談，推）；文中提到此劇 2019 上架 Netflix 前曾在公視播出，譯名《王牌經紀人》。
   - **建議正文用**：陳怡潔（換日線專欄）；要第二聲音可加姬貴妃（ETtoday 雲論）。
5. **分歧**：**評論與獎項高、MC 缺席、台灣觀眾少**。國際艾美喜劇 2021 得獎、2016 提名、Guardian 2021 年度 #24、BBC 2021 #53（awards 檔）；豆瓣 9.0（本表第二高）；但 MC S1 0 則、IMDb 沒有出現在 ratings 檔的國家查詢結果（≥2 萬票門檻，可能票數不足或未標法國，ratings 檔）。陳怡潔直說它「成了許多台灣觀眾的漏網之魚」；PTT 有人把它列為「不喜歡」（fans 檔）。

## 15. Senna 洗拿（Netflix，2024；巴西；葡萄牙語為主、夾英語）

1. **Metacritic S1**：**50**（9 則）。https://www.metacritic.com/tv/senna-2024/season-1/ （read；slug 是 `senna-2024`）。
2. **豆瓣 S1**：**8.4**（**848** 人）。Exa 快取的豆瓣行動版 subject 頁（https://m.douban.com/movie/subject/36323217/ ，cache；豆瓣譯名《塞纳》，又名「冼拿(港/台)」）；星級 5 星 42.9%、4 星 37.3%。迷你影視轉錄 8.4／1,373 人（snippet，較新）。熱門短評兩極：有人說「样板戏拍法…主角面目模糊」（cache）。
3. **英文評論**：The Guardian，Jack Seale，2024-11-29，〈Senna review – turns everyone in the Formula One driver's life into a flat cartoon〉。https://www.theguardian.com/tv-and-radio/2024/nov/29/senna-review-turns-everyone-in-the-formula-one-drivers-life-into-a-flat-cartoon-f1 （partial：前段約 4,500 字元；評全 6 集，文中談到最終集）
   - 摘要：**這是負評**。他說本劇活在 Asif Kapadia 2010 年紀錄片的陰影下，六小時卻沒找到新角度；英國配角是「一串滿口解說台詞的老派紳士」，女性角色只會來去、嫌他太愛賽車；唯一好看的是賽道段落。立場：負評。
   - 原文：「This is a straightforward eulogising of the great sportsman that makes him seem more straightforward a character than he actually was, and relegates everyone in his life to a flat cartoon.」
   - 補充：MC 列表上 Radio Times 60（「slightly flat and predictable」）、Collider 50、Mercury News 75（皆 snippet）；RogerEbert、Telegraph、The Times、i 也在列表（沒讀）。
4. **中文評論（台灣）**：**找不到台灣媒體署名評論**。史塔夫科技事務所〈Netflix影集《洗拿》極速人生！一場未完的賽事〉，歐帝斯，2024-11-24（snippet；上架前稿，劇照由 Netflix 提供，附「史塔夫短評」，屬新聞稿性質，不算）；電影神搜〈《洗拿》Netflix 線上影集…〉2024-11-24（鴉小編，上架介紹，不算）；三明治先生（理財部落格）觀影心得 2025-05-09（個人部落格）。
   - **建議正文用**：無。
5. **分歧**：**評論是本表最低之一，觀眾分數高**。MC 50、RT 33%（迷你影視轉錄，snippet）；但 IMDb 8.2（2.2 萬人）、RT 觀眾 87%（snippet）、豆瓣 8.4；Netflix 2024 下半年 15M（ratings 檔），Platino 影集提名（awards 檔）。落差來自期待不同：評論拿它和 Kapadia 紀錄片比、嫌聖徒傳；車迷觀眾買單賽車重現。是本表**評論與觀眾落差最大**的一部（另一端是深空永航）。

---

## 總表

| # | 劇名 | MC S1（則數） | 豆瓣 S1（人數）證據 | 英文評論（作者，立場） | 台灣評論（建議正文用） |
|---|---|---|---|---|---|
| 1 | 紙房子 | tbd（0） | 8.5（60,982）snippet | Decider（Budowski，強推） | 方格子 Castle（個人沙龍；UK1 用過） |
| 2 | 柏林 | 40（4） | 7.4–7.5（約 5,800）snippet | Decider（Keller，溫和推，只評 E1） | 電影神搜 潘光中（偏負；UK1 用過） |
| 3 | 菁英殺機 | tbd（2） | 7.9（27,806）snippet | Variety（Framke，推） | 鏡週刊 翁健偉（強推；UK1 用過） |
| 4 | 百年孤寂 | 80（16） | 9.2（不明）snippet | Variety（Tinubu，強推） | ⚠ 無媒體（方格子 楚天闊） |
| 5 | 深空永航 | 73（5） | 6.2（4,382）snippet／劇評 cache | NPR（Mondello，推）；NYT 預覽 | ⚠ 無媒體（方格子 職場讀書人） |
| 6 | 闇 | 61（10） | 9.0（110,244）cache | THR（Fienberg，**保留**，前 5 集） | ⚠ 無媒體（方格子 沐謙） |
| 7 | 1899 | 68（12） | 7.0（約 1 萬）媒體引述 | IndieWire（Greene，B+） | ⚠ 無媒體（方格子 夏流，徵文稿） |
| 8 | 親愛的孩子 | 無頁面 | 7.1（2,918）cache | Decider（Keller，推，只評 E1） | ⚠ 找不到 |
| 9 | 出走布魯克林 | 85（11） | 8.7（約 1.1 萬）snippet | Vulture（Chaney，強推） | 釀電影 黃郁書（推） |
| 10 | 逃離火山島 | 無頁面 | 6.1（1,406）snippet | The Spectator（Delingpole，保留推） | ⚠ 找不到 |
| 11 | 維京人的挑戰 | 無頁面 | 8.3（502）snippet | Guardian（Raeside，強推） | ⚠ 找不到 |
| 12 | 權力的堡壘 | 91（12） | 8.9（1,207）snippet | Guardian（Wollaston，強推，前 2 集） | 信傳媒 曾蘭淑（強推，partial） |
| 13 | 亞森·羅蘋 | 82（8） | 7.9（不明）snippet／劇評 cache | RogerEbert（Daniels，強推） | 關鍵評論網 芬多經（保留） |
| 14 | 找我經紀人 | tbd（0） | 9.0（6,080）snippet | Globe and Mail（Doyle，強推） | 換日線 陳怡潔（推） |
| 15 | 洗拿 | 50（9） | 8.4（848）cache | Guardian（Seale，**負評**） | ⚠ 找不到 |

## 重點分歧（給寫作參考）

1. **收視高、評論低**：《逃離火山島》（Netflix 非英語史上 #8、台灣週榜 #2 vs IMDb 6.2、豆瓣 6.1、MC 無頁面）、《柏林》（MC 40 vs 2024 上半年 49M）、《紙房子》後期季（PTT 負評串 vs Netflix 史上前十）。
2. **評論低、觀眾高**：《洗拿》（MC 50、RT 33% vs IMDb 8.2、豆瓣 8.4）、《闇》首季（MC 61、Fienberg 保留 vs 豆瓣 9.0／11 萬人、IMDb 8.7）。
3. **評論與獎項高、中文觀眾低**：《深空永航》（MC 73、RT 96%、國際艾美提名 vs 豆瓣 6.2）——中文觀眾嫌慢、看不懂獨裁隱喻。
4. **評審大獎、觀眾嫌結局**：《親愛的孩子》（國際艾美得獎、53M vs 豆瓣 7.1、「最後一集拉胯」）。
5. **評論、獎項、豆瓣都高，看的人少**：《出走布魯克林》、《權力的堡壘》、《找我經紀人》、《百年孤寂》——豆瓣人數 500 到 1 萬多，台灣週榜都沒進。
6. **MC 對非英語劇覆蓋很差**：15 部有 4 部沒頁面、3 部沒分數（紙房子、找我經紀人、菁英殺機），有分數的也多是 4–12 則。寫作不要用 MC 比較這篇的劇；RT、豆瓣、IMDb 的人數比較能說明熱度。
7. **台灣劇評的共同語氣是「好看但有保留」**：潘光中（柏林「戀愛腦」）、芬多經（亞森羅蘋「模仿犯」）、沐謙（闇「坑挖太多」）；正面無保留的是翁健偉（菁英殺機）、黃郁書（出走布魯克林）。

## 缺口

1. **台灣指定媒體專評**：找到 6 部（電影神搜、鏡週刊、釀電影、關鍵評論網、換日線、信傳媒各 1；信傳媒不在指定名單但是署名評論）。**5 部只有方格子個人沙龍**：紙房子、百年孤寂、深空永航、闇、1899。**4 部完全找不到台灣評論**：親愛的孩子、逃離火山島、維京人的挑戰、洗拿。關鍵評論網《紙房子》第五季文、Savoir《權力的堡壘》文只到 snippet。
2. **作者重複**：潘光中、翁健偉、Castle 在 UK1 各用過一次；《柏林》《菁英殺機》找不到替代的台灣媒體署名評論。凱特C、艾米希莉沒有採用。
3. **非評論已排除**：史塔夫科技《洗拿》（新聞稿＋短評，劇照由 Netflix 提供）、電影神搜《洗拿》上架介紹與《深空永航》結局解析、DramaQueen《闇》結局解析、GQ Taiwan《亞森羅蘋》科普、ddm.com.tw 懶人包、Vogue Taiwan《出走布魯克林》、Netflix追劇筆記本（多部，追劇部落格）。夏流《1899》是方格子 SEO 徵文稿，已標明。
4. **香港與中國來源只當旁證**：spill.hk、虛詞、Corrupt the Youth（闇）、Yahoo 香港（深空永航）、HK01（紙房子）是香港；澎湃（1899、亞森羅蘋）、界面（出走布魯克林）、財新（百年孤寂）是中國，只拿來佐證豆瓣數字或中文觀眾反應。
5. **英文評論只根據首集或前幾集**：柏林（E1）、親愛的孩子（E1）、權力的堡壘（前 2 集）、闇（前 5 集）；逃離火山島補充的 Keller 也是 E1。NYT 兩篇（深空永航、出走布魯克林）只有付費牆預覽，署名沒顯示。
6. **豆瓣**：只有 3 部是 cache 讀到 subject／搜尋頁分數（闇、親愛的孩子、洗拿）；深空永航、亞森·羅蘋是 cache 的劇評頁轉述分數；其餘 10 部是 snippet 或中文媒體引述。**人數不明**：百年孤寂、亞森·羅蘋。**樣本很小**：維京人的挑戰（約 500）、洗拿（848）、權力的堡壘（約 1,200）、逃離火山島（約 1,400）。柏林、逃離火山島、維京人的挑戰、權力的堡壘的人數來自盜版站轉錄，只能當線索。
7. **MC 評論數對照**：用 `critic-reviews/?season=season-1` 的「Showing N Critic Reviews」核對，與 `Based on N` 一致（紙房子 0、菁英殺機 2、找我經紀人 0）。

## 工具降級紀錄（toolDegradation）

- Metacritic：Groundlane `web_extract`（render=never）讀 13 個 season-1 頁成功（其中 5 個回 Page Not Found）；slug 探測（senna-2024、call-my-agent! 等 14 個候選）、critic-reviews 頁外部連結與「Showing N」改用終端機 `curl`（MC 直連可用）。MC 站內搜尋頁（`/search/<q>/?category=1`）用 curl 抓，結果只有推薦區，作為「沒有頁面」的旁證。
- 豆瓣：沒有直抓 subject，也沒有繞過 sec.douban.com；全部經 Exa `web_search_exa` 取快取頁、豆列摘要、聚合站。
- 英文評論：Groundlane `web_fetch` 讀 Variety、THR、Vulture、Guardian、RogerEbert（RogerEbert 走 browser fallback，`challenge_response`，作者名另用 `web_extract` 抓連結）成功；**Decider 回 `OUTPUT_LIMIT`**、**IndieWire 只抽到標題** → jina `read_url` 讀全文（jina 沒有 API key，`question` 參數無效，回傳整頁）；**NYT 回 403**（Groundlane browser）→ Exa `web_fetch_exa` 只拿到付費牆預覽。
- 搜尋：Groundlane `web_search` 帶 `domains` 參數（多網域）時回 `PROVIDER_UNAVAILABLE`（tavily、exa、brave、you、parallel 都 unavailable），改成不帶 domains、在 query 用 `site:` 後可用（keenable＋browserbase）；英文評論與豆瓣主力改用 Exa `web_search_exa`。
- 台灣評論：Groundlane `web_fetch` 讀釀電影、方格子、電影神搜、ETtoday、信傳媒成功；**Savoir 回 403 機器人驗證**（沒有再試其他工具）；換日線直接用 Exa `web_fetch_exa`（UK1 時 Groundlane 被 browser-challenge 擋）。
- 沒有使用 Tavily、Firecrawl、cloudflare、linkup。盜版站（看片狂人、迷你影視）只拿來當豆瓣數字線索，沒有使用其內容。
