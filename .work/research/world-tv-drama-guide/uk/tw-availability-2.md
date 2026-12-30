# British dramas, batch 2: where to watch legally in Taiwan (checked 2026-11-29)

Scope: the 30 shows in `uk/tw-batch-2.tsv`. For each one, this file records the official Taiwan title, the Taiwan platform(s) with a title-page link, and the evidence. We have no Taiwan IP, and no proxy or bot-check workaround was used.

Evidence rules (same as `jp/tw-availability-1.md`, with the platform calibrations below):
- **Netflix `netflix.com/tw/title/<id>`** links are given so readers can click through. They are **not** proof, because Netflix serves those pages by requester IP (Exa's copy of 82135567 and 80065658 came back as US pages with a US phone number). Netflix availability is proved only by Taiwan media that name the platform, with a date.
- **Disney+ `/zh-tw/browse/entity-…`**: a title in the TW catalogue returns its zh-TW title (「觀看《宿敵》 | Disney+」). Calibration: entity IDs that exist in other regions but not in TW (Normal People, Peep Show, It's a Sin) return a 92,680-byte page with no title or text, or a 404.
- **HBO Max `hbomax.com/tw/zh/show/<uuid>`**: a TW title returns 「觀看 <title> | HBO Max」 with NT$ pricing. The line 「This title currently isn't available to watch in your country」 is template text shown to our non-TW IP (same finding as `us/tw-availability-2.md`). Calibration: UUIDs not in the TW catalogue (Years and Years, It's a Sin) return 「哎唷！ | HBO Max」 / 「連結好像失效了。」.
- **myVideo** (home of **BBC Player** in Taiwan since 2023-08; renewed 2026-08, see Notes): this batch found a working lapse signal, which corrects the "inconclusive" note in `jp/tw-availability-1.md`. The page HTML carries a developer comment: 「下架：僅授權到期時輸出，避免爬蟲/AI 讀到上架中影片的「無法觀看」文字」. So the visible notice 「本影片因授權因素暫時無法提供觀看」 is output **only when the licence has expired**. Calibration: *哈莉懷爾德 第五季* (https://www.myvideo.net.tw/details/3/33999, uploaded 2026-08) has no notice; *天堂島疑雲 第十二季* (https://www.myvideo.net.tw/details/1/24661) does. Here a myVideo page with the title and **no** notice counts as **confirmed (service page)**, and a page with the notice counts as **lapsed**. Checked with Groundlane `web_extract` on 2026-11-29. Exa's cached copies of some episode pages still show the notice after the live page has dropped it (Ludwig ep. 1), so only live fetches are used.
- **LINE TV**: its whole **BBC FIRST** section was taken down on 2025-02-03 (LINE TV help-centre notice dated 2025-01-03: https://help.linetv.tw/hc/zh-tw/articles/48954494196889). Titles on that list count as **lapsed** on LINE TV.
- **CATCHPLAY+** (including its 「BBC First 正版影集專區」): every `catchplay.com/tw/video/…` page redirects to `catchplay.com/` from our IP, and Groundlane (http and browser), Exa, jina and Tavily all got the same redirect. CATCHPLAY title pages therefore **could not be loaded**. Their indexed titles from search (e.g. 「《路德探長》線上看｜共5季- BBC First」) are recorded as **leads only**. One indexed snippet already reads 「此影片已下架」 (夜警先鋒), which shows that indexed CATCHPLAY pages can be stale. CATCHPLAY's own dated ed-says articles and Taiwan media that name CATCHPLAY+ count as evidence, like any Taiwan media.
- **Prime Video `/-/zh_TW/` pages** are language pages, not Taiwan catalogue pages, and are not counted.
- **Aggregators** (GloboWatch zh-hant, izlebunu, both built on JustWatch-type data) are recorded as leads only. GloboWatch says "not on any TW platform" for several titles that myVideo carries (Ludwig, Time), so it misses myVideo and CATCHPLAY.
- **Taiwan media** means a Taiwan outlet that names the Taiwan platform, with its date. Evidence dated 2023 or earlier only = **licensed-old**.
- **Linear TV** (AXN, BBC First/BBC Entertainment channels) is noted where seen but does not count. Pirate sites seen in search results (Gimy, DramasQ, 99itv etc.) were ignored and are not listed.

## Table

| English | 台灣官方譯名 (source) | Platform(s) + title-page URL | Evidence URL + type + date | Verdict |
|---|---|---|---|---|
| Normal People | **正常人** (CATCHPLAY+ editorial; zh-Wikipedia 台灣「正常人（CatchPlay+）」). The hint said 「PTT 用英文原名」, which is wrong. | CATCHPLAY+ (no title-page URL could be loaded; CATCHPLAY pages redirect from non-TW IPs). Disney+ TW: not in catalogue (entity-57048262… returns the empty shell). | UpToGo, 2026-04-07 (https://uptogo.com.tw/%E5%A8%9B%E6%A8%82/%E9%9B%BB%E5%BD%B1/%E6%AD%A3%E5%B8%B8%E4%BA%BA%E5%93%AA%E8%A3%A1%E7%9C%8B%EF%BC%9F/): 「台灣觀眾目前可透過 CatchPlay+ 觀看」, and it says TW Disney+ does not carry it. The original exclusive launch was 2020-07-03 (ZEEK 2020-07-03; CATCHPLAY ed-says 2020-07-08 https://edsays.catchplay.com/tw/article-3696-icewdswo). | confirmed (Taiwan media, 2026-04-07). UpToGo is an SEO guide site, so this is the weakest "confirmed" row. |
| Rivals | **宿敵** (Disney+ TW page). The hint was blank. | Disney+: https://www.disneyplus.com/zh-tw/browse/entity-97399b9f-964e-444c-91f3-7db9f11efe5d | The service page loaded on 2026-11-29 as 「觀看《宿敵》 \| Disney+」, 發行日期 2024–2026 (S2 is airing now). | confirmed (service page) |
| The Day of the Jackal | 豺狼之日 (HBO Max TW / Apple TV TW pages) | HBO Max: https://www.hbomax.com/tw/zh/show/27af8114-4826-4922-9031-298f79417542 (1 season, 10 episodes). Apple TV TW also has a zh-TW page (https://tv.apple.com/tw/show/%E8%B1%BA%E7%8B%BC%E4%B9%8B%E6%97%A5/umc.cmc.6k0l6zysdbsodiha3m8u8mvel), but it does not say how the show is offered, so it is not counted. | The HBO Max TW page loaded on 2026-11-29 as 「觀看 豺狼之日 \| HBO Max」 with NT$183 pricing. Yahoo TW 2025-02-03 also names HBO Max. | confirmed (service page) |
| The End of the F***ing World | 去 X 的世界末日 (Netflix TW indexed title 「Watch 去 X 的世界末日」) | Netflix: https://www.netflix.com/tw/title/80175722 (lead) | Harper's Bazaar TW, 2019-10-28 (https://www.harpersbazaar.com/tw/culture/drama/g29603273/the-end-of-the-fxxxing-world-2-trailer/): S2 「11月5日於Netflix正式上線」. DramaQueen lists 「發行：Channel 4, Netflix(台灣)」 (undated). A Dcard post from 2024-12 is a user post, not media. | licensed-old (latest Taiwan media 2019). Netflix co-production, so lapse risk is low. |
| This Is Going to Hurt | **傷痛難免** (official Taiwan DVD title, 百禾文化 2023, per the CGMH library record http://libshk.cgmh.org.tw/bookDetail.do?id=115976). No streaming title was found. The hint said 「PTT 用英文原名」. | None found. Netflix has a new global ID https://www.netflix.com/tw/title/82135567 (lead only; Exa's copy is a US page). | No Taiwan media or TW service page found. | not found |
| Boiling Point (2023 series) | **餐廳失控夜** (LINE TV list; myVideo writes 餐廰失控夜 第一季). The hint 「失控餐廳夜」 is wrong. The 2021 film is also 餐廳失控夜 (friDay https://video.friday.tw/movie/detail/80631; Hami 193173). | myVideo S1: https://www.myvideo.net.tw/details/1/25954 shows 「本影片因授權因素暫時無法提供觀看」 (**lapsed**). LINE TV 餐廳失控夜 第1季 left with the BBC FIRST section on 2025-02-03 (**lapsed**). | No current page found for the series (the friDay and Hami pages are the film, not this series). | lapsed |
| Broadchurch | 小鎮疑雲 (DramaQueen; GloboWatch TW) | None found. | GloboWatch zh-hant (lead): no TW platform. No friDay, Hami, LINE TV, myVideo or CATCHPLAY page surfaced. | not found |
| Catastrophe | 大禍臨頭 (DramaQueen; zh-Wikipedia) | None found. A Prime Video original abroad; Prime zh_TW pages are not proof. | GloboWatch zh-hant (lead): no TW platform. | not found |
| Chloe | **追密** (DramaQueen 2022). The hint said 「PTT 用英文原名」. | Prime Video (no TW catalogue proof possible) | DramaQueen, 2022-05-25 (https://dramaqueen.com.tw/news/20220525/006.html): 「即將在台上線…台灣觀眾可在 6 月 24 日觀看」 via Amazon Prime Video. | licensed-old (2022) |
| Death in Paradise | 天堂島疑雲 (myVideo / CATCHPLAY / LINE TV) | myVideo (BBC Player): S15 https://www.myvideo.net.tw/details/3/33039 and S14 https://www.myvideo.net.tw/details/3/30817 (no lapse notice). S12 https://www.myvideo.net.tw/details/1/24661 shows the notice (**lapsed**). CATCHPLAY+ lead: 「《天堂島疑雲》線上看｜共6季- BBC First」 (https://www.catchplay.com/tw/video/6b7ccfd2-4350-46fb-91c3-2960e1cc3f9c, could not be loaded). LINE TV S13 and the 2023 special have **lapsed** (2025-02-03). | myVideo S14 and S15 pages loaded on 2026-11-29 with the title and no lapse notice. Spin-offs 超越天堂島疑雲 and 重返天堂島疑雲 are also on myVideo. | confirmed (service page; S14–S15 on myVideo) |
| Detectorists | 尋寶搭檔 (DramaQueen) | None found. Netflix https://www.netflix.com/tw/title/80065658 (lead only; Exa's copy is a US page). | No Taiwan media or TW service page found. | not found |
| Extraordinary | **珍的不一樣** (Disney+ TW page). The hint was blank. | Disney+: https://www.disneyplus.com/zh-tw/browse/entity-e93d439a-4868-4222-a03a-f3f7e2652a9d | The service page loaded on 2026-11-29 as 「觀看珍的不一樣 \| Disney+」. It shows 發行日期 2023 only, while the Singapore page shows 2023–2024 / 2 seasons, so S2 on TW is unconfirmed. | confirmed (service page; S1 certain) |
| Fool Me Once | 逝者不安息 (DramaQueen; udn) | Netflix (original). No ID was found in a Netflix source, so no link is given. | 噓！星聞 (udn), 2024-01-20 (https://stars.udn.com/star/story/10093/7720508), a review of the Netflix series with 「截自 Netflix」 stills. DramaQueen 2023-12-08: 「2024 年 1 月 1 日在 Netflix 上線」. Harper's Bazaar TW 2024-01 lists it in 「Netflix1月片單」. | confirmed (Taiwan media, 2024-01). Netflix original. |
| Gangs of London | 倫敦黑幫 (DramaQueen; GloboWatch) | None found. Prime Video zh_TW S1 page exists (language page only). | GloboWatch zh-hant (lead): no TW platform. The Storm Media column of 2022-04-18 says 「初期在Prime與AMC播放」 but does not name a TW service. | not found |
| Good Omens | **好預兆** (Prime Video zh_TW title; zh-Wikipedia; DramaQueen). The hint 「好兆頭」 is the mainland/JGuru form, not the TW one. | Prime Video (Amazon original; S1–S3, the S3 finale was released 2026-05-13). The zh_TW page https://www.primevideo.com/-/zh_TW/detail/%E5%A5%BD%E9%A0%90%E5%85%86/0Q7GFNBQ6IPO87MX4G4WD4GT4I is a language page, not proof. | DramaQueen, 2023-06-08 (https://www.dramaqueen.com.tw/news/20230608/003.html): S2 「7 月 28 日在 Amazon Prime Video 上線」. Leads: GloboWatch and izlebunu (updated 2026-11-27) list Prime Video TW. | licensed-old (latest Taiwan media 2023). Amazon original, so lapse risk is low. |
| House of Guinness | **健力士王朝** (Taiwan media). The hint was blank. | Netflix (original): https://www.netflix.com/tw/title/81664250 (ID from the Netflix trailer description quoted on TheFutonCritic) | 獨立評論@天下, 2025-10-12 (https://opinion.cw.com.tw/blog/profile/300/article/16661): 「現在台灣Netflix正在上映」. Harper's Bazaar TW 2025-10-13 also names Netflix. | confirmed (Taiwan media, 2025-10) |
| I May Destroy You | **生命轉彎那一天** (HBO Max TW page). The hint was blank. | HBO Max: https://www.hbomax.com/tw/zh/show/a15b4064-4899-4381-bdf1-676986137ee1 | The service page loaded on 2026-11-29 as 「觀看 生命轉彎那一天 \| HBO Max」, 1 season (12 episodes), 18+, NT$183. | confirmed (service page) |
| It's a Sin | 這是罪 (DramaQueen; GloboWatch) | None found. HBO Max TW returns 「哎唷！」 for its UUID (9125253d-…). Disney+ TW returns the empty shell (the old series URL redirects to entity-c72911ca-…). | GloboWatch zh-hant (lead): no TW platform. | not found |
| Ludwig | **謎探路德維希** (myVideo / CATCHPLAY). The hint was blank. | myVideo (BBC Player): https://www.myvideo.net.tw/details/3/31331 (S1, 6 episodes; no lapse notice). CATCHPLAY+ lead: 「《謎探路德維希》線上看- BBC First」 (https://www.catchplay.com/tw/video/2870d666-e522-46c6-a36f-3192220d6a30, indexed 2025-08-11; could not be loaded). | The myVideo series page and episode 1 (https://www.myvideo.net.tw/details/0/421799) loaded on 2026-11-29 with no lapse notice. S2 (BBC One from 2026-08-20) was not seen on a TW page. | confirmed (service page; S1) |
| Luther | 路德探長 (myVideo / CATCHPLAY / LINE TV) | myVideo (BBC Player): S1 https://www.myvideo.net.tw/details/3/5697 and S5 https://www.myvideo.net.tw/details/3/5792 (no notice); S2–S4 are 5698/5699/5701 (not fetched). CATCHPLAY+ lead: 「《路德探長》線上看｜共5季- BBC First」 (https://www.catchplay.com/tw/video/743a062c-0fc4-4228-9949-358f2a126987). LINE TV https://www.linetv.tw/drama/14937/eps/1 has **lapsed** (BBC FIRST removal, 2025-02-03). | myVideo S1 and S5 pages loaded on 2026-11-29 with no lapse notice. Yahoo TW, 2025-07-01 (quoted on PTT OTT): CATCHPLAY+ 「《路德探長》犯罪英劇 共5季」. | confirmed (service page; myVideo S1–S5) |
| Patrick Melrose | 梅爾羅斯 (CTWANT / DramaQueen) | CATCHPLAY+ (2019 exclusive; no TW page could be loaded) | CTWANT, 2019-10-24 (https://www.ctwant.com/article/11729/): 「全集於CATCHPLAY+全台獨家上架中」. Nothing newer found. | licensed-old (2019) |
| Peep Show | 窺男誌 (GloboWatch) | None found. Disney+ TW returns the empty shell for entity-59d13d43-… (the show is on Disney+ UK). | GloboWatch zh-hant (lead): no TW platform. | not found |
| Sherwood | **雪伍德疑案** (myVideo / LINE TV / CATCHPLAY). The hint said 「PTT 用英文原名」. | myVideo S1 https://www.myvideo.net.tw/details/3/22113 and S2 https://www.myvideo.net.tw/details/3/29059 both show the lapse notice (**lapsed**). LINE TV S1 **lapsed** 2025-02-03. CATCHPLAY+ lead: 「《雪伍德疑案．第1季》線上看」 (https://www.catchplay.com/tw/video/4017e317-ffb9-47fe-808e-1329d27430c3) and a tw-en S2 page (https://www.catchplay.com/tw-en/video/35302bfd-bc6a-4d70-814c-f04b868dcce9); neither could be loaded. | No current, provable TW page. | lapsed (myVideo and LINE TV). The CATCHPLAY pages are unverified. |
| The Capture | **捕風捉影** (zh-Wikipedia; DramaQueen; AXN Taiwan 2020). 「真相捕捉」 is the mainland title. | None found (NBCU/Peacock production, not BBC Studios, so not in BBC Player). | izlebunu (lead): S2 「目前尚未在台灣的任何平台上架」; GloboWatch says the same. Linear only: AXN 2020. | not found |
| The Last Kingdom | 最後的王國 (zh-Wikipedia 台灣; DramaQueen) | Netflix (S3–S5 are Netflix originals; the 2023 film 七王喪鐘 is too). No title ID was found in a Netflix source. | DramaQueen, 2023-03-09 (https://www.dramaqueen.com.tw/news/20230309/002.html), Netflix film launch. Leads: izlebunu (updated 2026-10-30) and a Taiwan travel blog (updated 2026-10-30) list Netflix TW. | licensed-old (Taiwan media 2023). Lapse risk is low. |
| The Responder | **夜警先鋒** (myVideo / CATCHPLAY / LINE TV). The hint said 「PTT 用英文原名」. | myVideo S1 https://www.myvideo.net.tw/details/3/22814 and S2 https://www.myvideo.net.tw/details/3/28321 both show the lapse notice (**lapsed**). LINE TV S1 **lapsed** 2025-02-03. CATCHPLAY+ lead 「《夜警先鋒》線上看｜共2季」 (https://www.catchplay.com/tw/video/d528f3e6-388f-4c74-9a0a-9297f601599c); another CATCHPLAY entry (47d263e8-…) is indexed as 「此影片已下架」. | No current, provable TW page. | lapsed (myVideo and LINE TV). The CATCHPLAY pages are unverified. |
| This City Is Ours | — (no TW title found; Sony Pictures TV distributes it) | None found. | No Taiwan media or TW service page found. | not found |
| Time | 分秒必爭 (myVideo / CATCHPLAY / LINE TV) | myVideo (BBC Player): S3 https://www.myvideo.net.tw/details/3/34791 (no notice; tagged 獨家). S1 ep. 1 https://www.myvideo.net.tw/details/0/334311 and S2 ep. 1 https://www.myvideo.net.tw/details/0/385849 show the notice (**lapsed**). CATCHPLAY+ lead 「《分秒必爭》線上看｜共2季」 (https://www.catchplay.com/tw/video/6c065881-f66a-45c5-98f1-de4b1c0a1521, could not be loaded). LINE TV S2 **lapsed** 2025-02-03. | The myVideo S3 page loaded on 2026-11-29 with no notice; S3 also appears on the BBC Player 「每月新發現」 shelf (https://www.myvideo.net.tw/BBCPlayer/). TNN 2021-07-29 named myVideo and CATCHPLAY+ for S1. | confirmed (service page; S3 only on myVideo). S1–S2: lapsed on myVideo; CATCHPLAY unverified. |
| Vigil | 守夜號 (CTWANT; myVideo blog) | None current found. myVideo was the exclusive same-week platform in 2021, but no myVideo title page surfaced in search. | CTWANT, 2021-09-25 (https://www.ctwant.com/article/141719/): 「myVideo獨家跟播」. myVideo blog 2021-09-27. Nothing for S2 (2023) or S3 (2026). | licensed-old (2021) |
| Years and Years | **未來歲月** (DramaQueen). The hint was blank. | None found. HBO Max TW returns 「哎唷！」 for its UUID (9acf44ab-…). | No Taiwan media or TW service page found. | not found |

## Notes

- **Counts (30 shows)**:
  - **Confirmed: 11.**
    - Service page: 8.
      - Disney+: Rivals, Extraordinary.
      - HBO Max: The Day of the Jackal, I May Destroy You.
      - myVideo BBC Player: Death in Paradise (S14–S15), Ludwig (S1), Luther (S1–S5), Time (S3).
    - Taiwan media: 3 (Normal People 2026-04 via UpToGo; House of Guinness 2025-10; Fool Me Once 2024-01).
  - **Licensed-old: 6.** These are The End of the F***ing World (Netflix, 2019), Chloe (Prime Video, 2022), Good Omens (Prime Video, 2023), The Last Kingdom (Netflix, 2023), Vigil (myVideo, 2021) and Patrick Melrose (CATCHPLAY+, 2019).
  - **Lapsed: 3.** These are Boiling Point (series), Sherwood and The Responder (myVideo lapse notice plus LINE TV's BBC FIRST removal; CATCHPLAY not verifiable).
  - **Not found: 10.** These are This Is Going to Hurt, Broadchurch, Catastrophe, Detectorists, Gangs of London, It's a Sin, Peep Show, The Capture, This City Is Ours and Years and Years.
- **BBC content in Taiwan**:
  - BBC Studios' **BBC Player** is exclusive to myVideo. It launched on 2023-08-01 (BBC Media Centre https://www.bbc.co.uk/mediacentre/bbcstudios/2023/bbc-studios-and-myvideo-launch-bbc-player-exclusively-in-taiwan) and was renewed on 2026-08-21 (newspie https://www.newspie.com.tw/bbc-studios-myvideo-20260821/; it is myVideo's 豪華月租 tier).
  - LINE TV's BBC FIRST section closed on 2025-02-03.
  - CATCHPLAY+ has had a BBC First section since 2021-04 (數位時代 2021-04-04) and was still carrying BBC First titles in 2025 (Yahoo TW 2025-07-01). Its pages cannot be read from outside Taiwan.
  - A Taiwan-IP check of CATCHPLAY would most likely move Sherwood, The Responder, Time S1–S2, Death in Paradise (6 seasons), Luther and Normal People from lead to proof, or show them as lapsed.
- **Partial lapses** (the show is still confirmed elsewhere or for other seasons):
  - Death in Paradise S12 on myVideo; S13 and the 2023 special on LINE TV.
  - Time S1–S2 on myVideo; S2 on LINE TV.
  - Luther on LINE TV.
- **Platforms confirmed**:
  - myVideo: 4.
  - Disney+: 2.
  - HBO Max: 2.
  - Netflix: 2 (by Taiwan media).
  - CATCHPLAY+: 1 (Normal People, by Taiwan media).
  - Nothing was confirmed on friDay, Hami Video, LINE TV, Apple TV+ or 公視+ for this batch. Apple TV TW only has a store-style page for 豺狼之日.
- **tw_hint corrections**:
  - Normal People → 正常人 (was 「PTT 用英文原名」).
  - This Is Going to Hurt → 傷痛難免 (official TW DVD title; no streaming title).
  - Chloe → 追密.
  - Sherwood → 雪伍德疑案.
  - The Responder → 夜警先鋒.
  - Boiling Point → 餐廳失控夜 (the hint 「失控餐廳夜」 had the words swapped).
  - Good Omens → 好預兆 (not 好兆頭).
- **Blank hints filled**:
  - Rivals: 宿敵.
  - Extraordinary: 珍的不一樣.
  - I May Destroy You: 生命轉彎那一天.
  - House of Guinness: 健力士王朝.
  - Ludwig: 謎探路德維希.
  - Years and Years: 未來歲月.
  - It's a Sin: 這是罪.
  - The Capture: 捕風捉影.
  - Broadchurch: 小鎮疑雲.
  - Catastrophe: 大禍臨頭.
  - Detectorists: 尋寶搭檔.
  - Gangs of London: 倫敦黑幫.
  - Peep Show: 窺男誌.
  - Patrick Melrose: 梅爾羅斯.
  - Time: 分秒必爭.
  - Vigil: 守夜號.
  - Death in Paradise: 天堂島疑雲.
  - Luther: 路德探長.
  - Still none: This City Is Ours.
- **Method change worth carrying back to other batches**: myVideo pages are not uniformly "inconclusive". The licence notice appears only on lapsed titles (developer comment in the HTML, calibrated on a 2026-08 upload versus a lapsed season). The myVideo rows in `jp/tw-availability-1.md` (重啟人生 28033, べらぼう 29518, 紅豆麵包 30364) could be re-read with the same check.

toolDegradation:
- Groundlane MCP was the primary tool (`web_search`, `web_fetch`, `web_extract`).
  - In auto mode its tavily, exa, brave, you and parallel providers were "unavailable" throughout, leaving keenable + browserbase.
  - The serpapi provider worked for `site:` searches until it began returning "SerpApi rejected the request" / "malformed response" partway through.
  - JustWatch TW slugs could not be guessed (404 for `/tw/節目/normal-people`).
- Exa (`web_search_exa`, `web_fetch_exa`) was the fallback for search after serpapi failed, and for cached copies of Netflix and myVideo pages. Exa's myVideo copies can be stale, so the myVideo verdicts use live Groundlane fetches only.
- jina (`read_url`) and Tavily (`tavily_extract`) were used only to retry the CATCHPLAY page. Both were redirected to the CATCHPLAY home page.
- Firecrawl was not used. No terminal curl, VPN or proxy was used.
