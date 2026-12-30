# British dramas, batch 1: where to watch legally in Taiwan (checked 2026-11-29)

Scope: the 31 shows in `uk/tw-batch-1.tsv`. For each one, this file records the official Taiwan title, the Taiwan platform(s) with a title-page link, and the evidence. We have no Taiwan IP, and no proxy, VPN or bot-check workaround was used.

Evidence rules (same as `jp/tw-availability-1.md`, with the UK-specific findings below):
- **YouTube**: channel, title and date come from Exa's search/fetch of the watch URL (Exa reports the channel as author and the publish timestamp). "Netflix Taiwan" (`@NetflixTaiwan`) is the Taiwan channel.
- **Netflix `netflix.com/tw/title/<id>`** links are given so readers can click through. They are **not** proof, because Netflix serves those pages by requester IP. Where a search index shows a localized TW page title (「觀賞《…》 | Netflix」), that is recorded as a **lead** and used only as the source of the TW title.
- **Apple TV (`tv.apple.com/tw`)**, **Disney+ (`/zh-tw/browse/entity-…`)** and **HBO Max (`hbomax.com/tw/zh/…`)** pages count when they load with the show's TW title. A Disney+ zh-tw entity URL that returns a page with no `<title>` (while the en-gb copy of the same entity exists) is read as "not in the TW catalogue".
- **myVideo** (`myvideo.net.tw/details/…`): unlike in the JP batch, the licence notice is **title-specific** this session. Calibration: 《追殺夏娃》 S1 (`/details/3/11415`) and 《唐頓莊園》 S1 (`/details/1/13067`) contain 「本影片因授權因素 暫時無法提供觀看」, while 《遺骨懸案》 and 《鬼屋歡樂送》 pages do not. So a myVideo page that loads with the title, shows 「訂閱」 and has **no** licence notice counts as a service page. A page with the notice counts as **lapsed**. The 「下架日期」 (licence end) is quoted where the page shows one. Search used the rendered `myvideo.net.tw/search/?q=` page.
- **CATCHPLAY+ (incl. its BBC First section)**: every `catchplay.com/tw/video/<uuid>` page redirects our non-TW requests to the global landing page (Groundlane HTTP and browser, Exa and jina all got the same redirect). CATCHPLAY title pages therefore could **not** be loaded, and an indexed CATCHPLAY page title is recorded as a **lead only**. CATCHPLAY's own sitemaps were tried as a catalogue check but are not usable: the series sitemap (lastmod 2026-11-29) does not even contain the current CATCHPLAY exclusive 《特種部隊：母獅》 S1, and the season sitemaps exceed the fetch byte limit.
- **LINE TV**: a page that says 「此戲劇因授權到期，已下架」 counts as **lapsed**. LINE TV's own notice of 2025-01-03 says its whole **BBC FIRST section was removed on 2025-02-03** (https://help.linetv.tw/hc/zh-tw/articles/48954494196889). The list includes 幸福谷 S1–2, 新世紀福爾摩斯 S1–4, 遺骨懸案 S1–4, 藍光警報 S1 and 超時空奇俠 S13 and specials.
- **Prime Video `primevideo.com/-/zh_TW/…`** pages are language pages only and are never counted. Example: the zh_TW page for 《夜班經理》 S2 shows US$ purchase prices.
- **KKTV** closed at the end of 2025 and is not counted. **Linear TV** (BBC Entertainment, BBC First linear channel), **iQIYI international**, **WeTV**, HK services (Now TV, myTV SUPER) and aggregators (JustWatch, GloboWatch, flickfinder) are not counted.
- **Taiwan media** means a Taiwan outlet that names the Taiwan platform, with its date. UpToGo (uptogo.com.tw) is noted but not relied on. Its Sherlock article (2026-10-27) claims myVideo has all four seasons, but a myVideo search for 新世紀福爾摩斯 returned none, and it lists HK-only Now TV as a Taiwan option.

## Table

| English | 台灣官方譯名 (source) | Platform(s) + title-page URL | Evidence URL + type + date | Verdict |
|---|---|---|---|---|
| Adolescence | 混沌少年時 (TW media; Netflix) | Netflix (original). The Netflix TW link was not found; the global ID from the Netflix Korea trailer is 81756070 (lead). | ELLE TW, updated 2025-09-15 (https://www.elle.com/tw/entertainment/drama/g64238829/netflix-adolescence/): 「Netflix熱門影集迷你英劇《混沌少年時》」. GQ Taiwan 2025-09-15 (https://www.gq.com.tw/article/netflix-%E5%BD%B1%E9%9B%86-%E6%B7%B7%E6%B2%8C%E5%B0%91%E5%B9%B4%E6%99%82-%E7%A4%BE%E6%9C%83%E8%AD%B0%E9%A1%8C-%E5%85%92%E7%AB%A5%E5%BF%83%E7%90%86). No Netflix Taiwan YouTube upload surfaced. | confirmed (Taiwan media, 2025-09) |
| Baby Reindeer | 馴鹿寶貝 (TW media) | Netflix (original) | GQ Taiwan, 2024-05-07 (https://www.gq.com.tw/article/netflix-%E9%A6%B4%E9%B9%BF%E5%AF%B6%E8%B2%9D-richard-gadd-%E5%B0%88%E8%A8%AA): 「他的全新 Netflix 影集《馴鹿寶貝》」. | confirmed (Taiwan media, 2024-05). Netflix original, so lapse risk is low. |
| Black Mirror | 黑鏡 (Netflix Taiwan YT) | Netflix: all seasons (S1–2 began on Channel 4; Netflix-commissioned since S3). The trailer links https://www.netflix.com/title/81651202. | https://www.youtube.com/watch?v=1XO2VcoNIrk 「《黑鏡》第 7 季 \| 正式預告 \| Netflix」, Netflix Taiwan, 2025-03-13 (per Exa). | confirmed (official channel) |
| Dept. Q | 懸案解碼 (TW media; the Netflix Macau page has the same title) | Netflix (original). Global ID 81487661 is from the Netflix Brasil and Japan trailers (lead). | 電影神搜, 2025-06-10 (https://news.agentm.tw/358635/): 「Netflix《懸案解碼》劇情與結局解析」. udn 女子漾 2025-06-15 (https://woman.udn.com/woman/story/123164/8798201). | confirmed (Taiwan media, 2025-06) |
| Happy Valley | 幸福谷 (CATCHPLAY indexed title; LINE TV; DramaQueen) | None confirmed. LINE TV BBC FIRST section (S1–2) removed 2025-02-03 (**lapsed**). CATCHPLAY+ BBC First page https://www.catchplay.com/tw/video/56890179-d83a-4904-95d5-8edeb3b4836f is indexed as 「共3季｜CATCHPLAY+｜BBC First 正版影集專區- 幸福谷」 but redirects for us (lead only). Not on myVideo (search 幸福谷, 2026-11-29). | LINE TV notice 2025-01-03 (link in header). | lapsed (LINE TV); CATCHPLAY+ is an unverified lead |
| One Day | 真愛挑日子 (TW media) | Netflix (original) | Vogue Taiwan, 2024-01-25 (https://www.vogue.com.tw/article/one-day-netflix): 「將於 Netflix 獨家播出」. A Day Magazine, 2024-02-01 (Netflix Feb list). | confirmed (Taiwan media, 2024-01). Netflix original. |
| Slow Horses | 外放特務組 (Apple TV TW page) | Apple TV (original): https://tv.apple.com/tw/show/%E5%A4%96%E6%94%BE%E7%89%B9%E5%8B%99%E7%B5%84/umc.cmc.2szz3fdt71tl1ulnbp8utgq5o | Page loaded 2026-11-29 as 「觀看《外放特務組》- Apple TV」, season selector 第 1–6 季. | confirmed (service page). S1–S6 listed. |
| The Crown | 王冠 (TW media) | Netflix (original), S1–S6 | VOCO News (TW), 2023-10-27 (https://news.vocofm.com/%e5%a8%9b%e6%a8%82%e6%96%b0%e8%81%9e/64186/): Netflix S6 trailer and dates. DramaQueen 2023-10-27 (https://www.dramaqueen.com.tw/news/20231027/004.html). No newer TW source or Netflix Taiwan upload surfaced. | licensed-old (evidence 2023). Netflix original, so lapse risk is low. |
| Bodyguard | 內政保鑣 (DramaQueen; zh-Wikipedia) | Netflix: global rights outside UK/IE since 2018 (zh-Wikipedia). No current TW page or source. | DramaQueen (https://dramaqueen.com.tw/tvshow/Bodyguard.html): 「發行：BBC One,Netflix(台灣)」, 台灣首播 2018-10-24. GQ TW 2018-11-01 and LTN 2018-11-06 name Netflix. | licensed-old (evidence 2018) |
| Ghosts (BBC, not the US remake) | **鬼屋歡樂送** (myVideo). The hint said 「PTT 用英文原名」. | myVideo (BBC section, 訂閱): S1 https://www.myvideo.net.tw/details/3/24311, S2 https://www.myvideo.net.tw/details/3/24312. Both pages show 「共5季」. | Both pages loaded 2026-11-29 with the title, 「訂閱」 and no licence notice, but **both show 「下架日期：11月30日」**, i.e. leaving 2026-11-30. S3–S5 pages were not opened. | confirmed (service page), **expiring 2026-11-30** |
| Heartstopper | 戀愛修課 (TW media) | Netflix (original), S1–S3 | ELLE TW, 2024-09-23 (https://www.elle.com/tw/entertainment/drama/g62294975/heartstopper-netflix-season-three/). Cosmopolitan TW, updated 2024-11-15 (https://www.cosmopolitan.com/tw/entertainment/movies/g62381837/netflix-2024-october/): 「10月3日於Netflix正式上線」. | confirmed (Taiwan media, 2024-09/11). Netflix original. |
| Line of Duty | **反腐先鋒** (Netflix TW page title as indexed; DramaQueen). The hint said 「PTT 用英文原名」. The CN title 重任在肩 is also seen. | None confirmed. Netflix TW https://www.netflix.com/tw/title/70263817 is indexed as 「觀賞《反腐先鋒》 \| Netflix」 (lead). Not on myVideo (search 重任在肩). Not in LINE TV's BBC FIRST removal list. No CATCHPLAY page found. | — | not found (Netflix TW lead only) |
| Peaky Blinders | 浴血黑幫 (Netflix TW page title; TW media) | Netflix series: https://www.netflix.com/tw/title/80002479 (lead). Film 《浴血黑幫：不朽傳奇》: https://www.netflix.com/tw/title/81319485. | Series: 電影神搜, 2022-08-12 (https://news.agentm.tw/231860): 「全 6 季的英國影集《浴血黑幫》已經在網飛上架」. Film: GQ Taiwan 2026-03-16 (https://www.gq.com.tw/article/%E6%B5%B4%E8%A1%80%E9%BB%91%E5%B9%AB%E4%B8%8D%E6%9C%BD%E4%B9%8B%E4%BA%BA): film on Netflix from 2026-03-20. UpToGo 2026-04-03 also lists the series as on Netflix (low-reliability source). | licensed-old (series, evidence 2022); the 2026 film is confirmed (Taiwan media) |
| Sex Education | 性愛自修室 (TW media; Netflix TW title as indexed) | Netflix (original), S1–S4: https://www.netflix.com/tw/title/80197526 (lead) | GQ Taiwan 2023-09-13 (https://www.gq.com.tw/article/%E6%80%A7%E6%84%9B%E8%87%AA%E4%BF%AE%E5%AE%A4-%E7%AC%AC4%E5%AD%A3-%E9%A0%90%E5%91%8A-netflix). 女人迷 2023-09-26 (https://womany.net/read/article/32347). 造咖 2026-01-17 (https://cava.tw/entertainment/moviestv/259469) lists it in a Netflix-heavy roundup but does not name its platform outright. | licensed-old (evidence 2023). Netflix original. |
| Sherlock | 新世紀福爾摩斯 (LINE TV, CATCHPLAY titles) | None confirmed. LINE TV https://www.linetv.tw/drama/14950 was part of the BBC FIRST removal on 2025-02-03 (**lapsed**). CATCHPLAY+ page https://www.catchplay.com/tw/video/d63c8dba-efe7-4d48-91b9-286b3bd4b61d is indexed as 「《新世紀福爾摩斯》線上看｜共4季- BBC First」 (lead only). Not on myVideo (search 2026-11-29). Netflix TW 70202589 is indexed (lead). UpToGo (2026-10) says Netflix TW has dropped it. | LINE TV notice 2025-01-03. | lapsed (LINE TV); CATCHPLAY+ is an unverified lead |
| The Gentlemen | 紳士追殺令 (TW media) | Netflix (original), S1–S2; S3 renewed | udnSTYLE, 2026-09-04 (https://style.udn.com/style/story/121034/9734022): 「Netflix 超人氣犯罪喜劇《紳士追殺令》第二季正式上線」. | confirmed (Taiwan media, 2026-09) |
| The Night Manager | **夜班經理** (DramaQueen; the Prime Video zh_TW page title). The hint said 「PTT 用英文原名」. | S2 (2026) is a Prime Video co-production, available "in more than 240 countries and territories worldwide (excluding the UK)" (Amazon MGM press page https://press.amazonmgmstudios.com/us/en/original-series/the-night-manager/2). The zh_TW Prime Video page is language-only and shows US$ prices. S1 is not on Disney+ TW (the zh-tw entity page is empty). | No Taiwan media naming the TW platform was found; only aggregators (GloboWatch) and HK Esquire name Prime Video. | not found (strong Prime Video lead) |
| Top Boy | **上層男孩** (Netflix TW page title as indexed; DramaQueen). The hint was blank. | Netflix (Netflix revival S1–S3 2019–23 plus the earlier Channel 4 seasons): https://www.netflix.com/tw/title/80217669 (lead) | DramaQueen (https://dramaqueen.com.tw/tvshow/Top%20Boy.html): 「台灣最新季首播日期：2023.09.07」. UpToGo 2026-04-03 lists it as on Netflix (low-reliability source). | licensed-old (evidence 2023). Netflix-branded. |
| Unforgotten | 遺骨懸案 (myVideo) | myVideo (BBC section, 訂閱): https://www.myvideo.net.tw/details/4/17292 (series page, shows 「共6季」, opens on 第六季 2025). LINE TV S1–4 removed 2025-02-03. | Page loaded 2026-11-29 with the title, 「訂閱」 and no licence notice. | confirmed (service page). S1–S6 listed. |
| Bad Sisters | **不良姐妹** (Apple TV TW page; 姐, not 姊 as in the hint) | Apple TV (original): https://tv.apple.com/tw/show/%E4%B8%8D%E8%89%AF%E5%A7%90%E5%A6%B9/umc.cmc.14kr4vv65unannh7doqgvlh20 | Page loaded 2026-11-29 as 「觀看《不良姐妹》- Apple TV」, 第 1–2 季. | confirmed (service page). S1–S2. |
| Blue Lights | 藍光警報 (myVideo; LINE TV) | myVideo: S3 only, https://www.myvideo.net.tw/details/3/33526. S1 was on LINE TV's BBC FIRST list and was removed 2025-02-03. The myVideo search returned no S1/S2 pages. | Page loaded 2026-11-29 as 「藍光警報 第三季 線上看-BBC-戲劇-MyVideo」 with no licence notice. | confirmed (service page; **S3 only**). S1 lapsed. |
| Code of Silence | — (no TW title found) | None found (no TW platform, title or media). | — | not found |
| Derry Girls | 北愛少女 (Netflix TW page title as indexed; TW media) | Netflix (international rights, S1–S3): https://www.netflix.com/tw/title/80238565 (lead) | 電影神搜, 2022-10-14 (https://news.agentm.tw/237632/), S3 review. | licensed-old (evidence 2022) |
| Doctor Who (2005–) | 超時空奇俠 (Disney+ TW page) | Disney+ (Disney era only: 2024–2025, 2 seasons): https://www.disneyplus.com/zh-tw/browse/entity-29965333-8179-4002-9228-b356a21b636a. Spin-off 《超時空奇俠：外星秘聞》: https://www.disneyplus.com/zh-tw/browse/entity-002cb93f-9744-470a-8c8d-99a9497ef9e1 (not fetched). The 2005–2022 seasons have no current TW home: LINE TV removed S13 and specials on 2025-02-03, and myVideo has none. | Disney+ page loaded 2026-11-29 as 「觀看超時空奇俠 \| Disney+」, 12+, 2024 – 2025, 2 季. | confirmed (service page; **2024–25 Disney seasons only**) |
| Downton Abbey | 唐頓莊園 (myVideo; Netflix TW title as indexed) | Series: none current. myVideo S1 https://www.myvideo.net.tw/details/1/13067 shows 「本影片因授權因素」 (**lapsed**). Not on Disney+ TW (the zh-tw copy of the en-gb entity d2003661… is empty). Netflix TW https://www.netflix.com/tw/title/70213223 is indexed (lead). Only the films are on myVideo and Hami Video (e.g. 《唐頓莊園：全新世代》 https://hamivideo.hinet.net/product/229935.do?cs=2). | myVideo page fetched 2026-11-29. | lapsed (myVideo); Netflix TW lead only |
| Fleabag | **邋遢女郎** (DramaQueen https://dramaqueen.com.tw/tvshow/Fleabag.html; Prime Video zh_TW page). 倫敦生活 is the CN title, also seen in a 2019 DramaQueen article. The hint said 「PTT 用英文原名」. | Prime Video (Amazon co-financed, S1–S2): https://www.primevideo.com/-/zh_TW/detail/0KLDQ95VOTVJK5RDLY84KX3SI0 (language page, not proof) | No Taiwan media naming the TW platform. Aggregators (flickfinder) list Taiwan on Prime Video. | not found (strong Prime Video lead) |
| Gavin & Stacey | — (no TW title found) | None found. | — | not found |
| His Dark Materials | 黑暗元素 (HBO Max TW page) | HBO Max: https://www.hbomax.com/tw/zh/show/c85c42d0-3d9b-4d5c-bf5d-9a976dbbe7d2 | Page loaded 2026-11-29 as 「觀看 黑暗元素 \| HBO Max」 with NT$183 pricing and S1 episode links. The other seasons were not enumerated in the static HTML. | confirmed (service page) |
| Inside No. 9 | **9號秘事** (bilibili 港澳台 licensed page; unverified). The hint was 「九號密室／9號秘事」; 九號密室 was not seen on any TW service. | None confirmed. https://www.bilibili.com/bangumi/play/ss44725 is indexed as 「9號秘事 第一季（僅限港澳台地區）」, but it did not load with content for us (lead only). | — | not found (bilibili lead) |
| Killing Eve | 追殺夏娃 (LINE TV, myVideo) | None current. myVideo S1 https://www.myvideo.net.tw/details/3/11415 shows 「本影片因授權因素」 (**lapsed**). LINE TV https://www.linetv.tw/drama/15502/eps/1 says 「此戲劇因授權到期，已下架」 (**lapsed**). Netflix added it in some markets in Oct 2025 (FR/SG pages), but no TW evidence was found. | Both pages checked 2026-11-29 (LINE TV via Exa). zh-Wikipedia: myVideo was the TW premiere platform. | lapsed |
| Mr Bates vs The Post Office | — (no TW title found; CN Wikipedia has 贝茨先生大战邮局) | None found. | — | not found |

## Notes

- **Counts (31 shows)**:
  - **Confirmed: 14.**
    - Official channel: 1 (Black Mirror).
    - Service page: 7. These are Slow Horses and Bad Sisters (Apple TV), Doctor Who (Disney+, 2024–25 only), His Dark Materials (HBO Max), and Ghosts (expires 2026-11-30), Unforgotten and Blue Lights (S3 only) on myVideo.
    - Taiwan media: 6 (Adolescence, Baby Reindeer, Dept. Q, One Day, Heartstopper, The Gentlemen; all Netflix originals).
  - **Licensed-old: 6.** These are The Crown, Sex Education, Top Boy, Derry Girls, Bodyguard, and Peaky Blinders (series; the 2026 film is confirmed).
  - **Lapsed: 4.** These are Happy Valley, Sherlock, Downton Abbey and Killing Eve. Happy Valley and Sherlock have unverified CATCHPLAY+ leads.
  - **Not found: 7.** These are Line of Duty, The Night Manager, Fleabag, Inside No. 9, Code of Silence, Gavin & Stacey and Mr Bates vs The Post Office.
- **Partial or expiring**:
  - Ghosts S1–S2 on myVideo show 下架日期 11月30日 (tomorrow).
  - Blue Lights: S3 only on myVideo.
  - Doctor Who: only the Disney-era seasons.
  - LINE TV's whole BBC FIRST section (幸福谷, 新世紀福爾摩斯, 遺骨懸案, 藍光警報 S1, 超時空奇俠 S13 and specials, among others) lapsed on 2025-02-03.
- **hint corrections**:
  - Ghosts → 鬼屋歡樂送.
  - Line of Duty → 反腐先鋒.
  - The Night Manager → 夜班經理.
  - Fleabag → 邋遢女郎.
  - Top Boy → 上層男孩 (was blank).
  - Bad Sisters → 不良姐妹 (姐).
  - Inside No. 9 → 9號秘事 (bilibili; unverified).
  - Code of Silence, Gavin & Stacey and Mr Bates: no TW title found.
- **Platforms confirmed**:
  - Netflix: 7 (Taiwan channel or media). A further 6 Netflix shows are licensed-old.
  - myVideo: 3.
  - Apple TV: 2.
  - Disney+: 1.
  - HBO Max: 1.
  - Nothing could be confirmed on CATCHPLAY+: its title pages geo-redirect, so CATCHPLAY+ BBC First titles (幸福谷 共3季, 新世紀福爾摩斯 共4季) remain leads.
  - Not seen for these titles: friDay, Hami Video (Downton films only), LINE TV (lapsed).
- **toolDegradation**:
  - Groundlane MCP was primary (web_search, web_fetch, web_extract).
    - Its federated search mostly ran on keenable and browserbase: tavily, exa, brave, you and parallel were reported "unavailable" inside Groundlane on most calls; serpapi ran on two calls.
    - Rendered myVideo search pages sometimes failed with 「browser-challenge could not be resolved」 or a 60 s timeout. Retries worked for 追殺夏娃 but not for 反腐先鋒.
    - The LINE TV search page closed the stream (proxy error) twice and was abandoned. LINE TV pages were read through Exa search instead.
    - CATCHPLAY title pages redirect to the global landing page for Groundlane (HTTP and browser), Exa and jina.
    - The CATCHPLAY season sitemaps exceeded Groundlane's byte limit.
  - Exa (web_search_exa, web_fetch_exa) was used for Netflix YouTube channel/date, the LINE TV and myVideo page leads, and the UpToGo article.
  - jina read_url was used once (GQ TW) and returned full content because there was no API key.
  - Tavily was not needed. Firecrawl was not used. No terminal curl, VPN or proxy was used.
