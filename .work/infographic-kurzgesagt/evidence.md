# evidence：infographic-kurzgesagt（order 87）

查證日期：2026-12-11。原文快照存在 `.work/infographic-kurzgesagt/src/`（YouTube 字幕用 yt-dlp 下載 `en` 字幕；Medium 用 firecrawl 抓）。

## 來源與讀取程度

| # | 來源 | 日期 | 讀取 | 取得方式 |
|---|---|---|---|---|
| K1 | Lizzy Steib〈How research and factchecking work at Kurzgesagt〉Medium | 2023-03-28 | ✅ 全文（`src/medium-factchecking.md`） | Groundlane web_fetch 被 Medium 挑戰頁擋（browser-challenge）→ jina read_url HTTP 500 → firecrawl_scrape 成功 |
| K2 | 〈How to Make a Kurzgesagt Video in 1200 Hours〉YouTube uFk0mgljtns | 2020-02-16 | ✅ 字幕全文（`src/uFk0mgljtns.en.txt`） | yt-dlp |
| K3 | 〈Can You Trust Kurzgesagt Videos?〉YouTube JtUAAXe_0VI | 2019-03-03 | ✅ 字幕全文 | yt-dlp |
| K4 | 〈AI Slop Is Destroying The Internet〉YouTube _zfN9wnPvU0 | 2025-10-07 | ✅ 字幕全文（取代 facet-orgs O27 的第三方轉錄 🟡） | yt-dlp |
| K5 | LinkedIn 公司貼文：Workout Paradox UPDATE | 2024-07-16 | ✅ | Groundlane web_fetch |
| K6 | LinkedIn 公司貼文：updated version is now live | 2024-09-12 | ✅ | Groundlane web_fetch |
| K7 | Sources – Workout Paradox（Google Sites 來源表，含修改紀錄） | 2024-09 | ✅ 前 12k 字（修改紀錄全在開頭） | Groundlane web_fetch |
| K8 | kurzgesagt.org/what-we-do（Phase 1–5） | 現行 | ✅ | Groundlane web_fetch extract=full |
| K9 | kurzgesagt.org/who-we-are（時間軸） | 現行 | ✅ | Groundlane web_fetch extract=full |
| K10 | Internet Archive「Addiction」條目 | 2019 | ✅（條目說明） | Groundlane web_search（exa）結果含條目全文說明 |
| K11 | Sources – AI Slop 來源表 | 2025-10 | ✅ 開頭 6k 字（看格式） | Groundlane web_fetch |

## 關鍵原文

K1：
- 編輯團隊六名全職：「a head of research, two fact checkers, two researchers and scriptwriters and one social media editor」
- 研究文件「usually around 10 pages long, but can also grow to a couple dozen pages」
- 查核員：「their goal is basically to dismantle it」「going through the script statement by statement」「They recalculate numbers that initially made it into the script as back-of-the-envelope estimates. They assess if concepts have been simplified or summarized so much as to be misleading.」
- 來源表：「a source sheet that is published in the infobox of every video」「statement by statement, sorted chronologically」「usually around 15 to 30 pages long, but some count up to 50 pages」
- 專家：「We usually reach out to two experts per video」「our aim is to make sure every simplification is a deliberate choice based on a discussion」
- QA：「first established when we noticed a typo in a final render in 2016 (looking at you, bacteria/o/um!)」「planets spin the right way, infographics are labeled correctly, numbers are consistent throughout the video and also match sources」「after the sketch phase, finalization of the storyboards and after the first render with final timing. One QA round for a YouTube video takes at least two hours, often more, and at least two people are involved」
- 變形蟲例子：「the locomotion of an amoeba that isn't physically able to do what we are showing might be taken at face value … this needs to change. (True story.)」

K2：「On average, 200 panels need to be illustrated」「two to three illustrators spend 8 to 12 weeks」「two to three animators … eight to ten weeks」「at least 1,200 hours for a single Kurzgesagt video」「we usually work on two to four videos at the same time」

K3：「Scripts have around 1,300 words」；難民片「written on one Sunday afternoon, and illustrated and animated within a week」；成癮片「based on only one source」「we did not reach out to scientists」「We simplified an idea so much, that it made a great story, but became distorting」「So, today, we deleted them」「going through our older videos to add sources」

K4：「fact checked in depth by 2-3 people」「1-3 experts」「Fact checking and compiling our sources alone takes around 100 hours per video」；「condensed into one fake project」（棕矮星）；「More than 80% of the info and factoids were pretty solid and we could reconstruct where they were from」「experts … flagged the exact same facts」「An AI essay detection tool gave it a 72% match」；幾週後另一頻道影片「contained all the brown dwarf facts we had flagged」；「Like the align tool in adobe illustrator」「We would rather quit than make AI slop」「almost 70 full time people」
- 證據類型：團隊自述、多個專案合併成一個虛構案例，無樣本數、無對照；80% 是他們的估計。正文已標。

K5：「our video on the Workout Paradox was too simplified … Scripts start out more detailed and then get shortened, and this time we obviously overdid it.」
K6：「All changes and the link to the original video (now unlisted) are listed in the infobox」「Special thanks to Ben Carpenter」
K7：「initially released on 16.07.2024」「blue added or changed content / red removed content」；01:26「In reality, focusing on exercising is not a reliable way to lose weight.」（舊句「a bad way to burn fat」被刪）；01:44 新增 Disclaimer 段；04:47 新增 muscles 段
K9：2013「The first Kurzgesagt video about evolution is created as a university project」；20 million subscribers 是時間軸最後一個里程碑之一（年份 2023 附近，正文不寫年份）
K10：成癮片 2015-10-29 發布，「adapted from Johann Hari's … 'Chasing The Scream'」，「deleted from YouTube on March 4, 2019 UTC」，下架時 19,085,173 次觀看

## 未採用

- 2019 Coffee Break 頻道與下架時序的爭議：只找到論壇（ResetEra）與個人部落格，沒有一手來源，不寫。
- Everett 2022 對肉食影片的批評（Substack 作者主張）：未確認影片是否改版，不寫。
- 商業模式、Gates 基金會贊助爭議：範圍卡「不講頻道商業」。

## toolDegradation

- Medium：Groundlane web_fetch → browser-challenge 失敗；jina read_url → HTTP 500；firecrawl_scrape ✅。
- Groundlane web_search 兩次「upstream closed the stream」，重試成功（provider exa；tavily unavailable）。
- K12 Ben Carpenter TikTok（2024-08-09）：「I recently made a response video to Kurzgesagt」；Groundlane web_search（exa）結果含貼文說明 ✅（貼文說明文字）https://www.tiktok.com/@bdccarpenter/video/7401228974287818017
- K12 補查（2026-12-11）：firecrawl_scrape 取 TikTok 貼文說明全文 ✅（Groundlane web_fetch upstream closed）。原文：「I made a video response to Kurzgesagt and although I thought their video overall was excellent, I thought some of the wording was a little strong. Rather than getting angry at me, they messaged me personally and asked if I would help them make some amendments to their video.」
- K10 補查：Groundlane web_fetch archive.org 條目 ✅：「This video was deleted from YouTube on March 4, 2019 UTC」「At the time of download it had 19,085,173」「adapted from Johann Hari's … 'Chasing The Scream'」
