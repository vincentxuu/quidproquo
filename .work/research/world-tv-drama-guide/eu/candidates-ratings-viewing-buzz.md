# European & Latin American non-English scripted TV (歐洲與拉美非英語劇) candidates — Category C (ratings) / D (viewing data) / E (buzz/demand)

Collected 2026-11-30 for the zh-TW series「各國影劇導讀」. Data file only — no article copy.
Scope: scripted live-action series whose **main language is not English** and whose lead production country is in Europe (ES, FR, DE, IT, DK/SE/NO/FI/IS, BE, NL, PL, other) or Latin America (MX, CO, AR, BR, CL …). Turkish series included but flagged `TR (borderline)`. D/E focus 2016–2026; C lists keep older classics. Non-scripted, animation, films and English-language shows excluded (§4).
Tools: Exa `web_fetch_exa` (IMDb JS pages, Netflix Tudum, about.netflix.com, trends.google.com, Variety), Groundlane `web_search` / `web_fetch` / `web_extract` (Parrot, Rotten Tomatoes, What's on Netflix, Deadline, FormulaTV, Futon Critic), jina `read_url` (Parrot GDA 2023/2024, ARD). See §6 toolDegradation.

## 1. Sources

Read status: **read** = page body fetched and parsed; **partial** = fetched but only part of the needed data present; **snippet** = only a search-result excerpt seen (shown in tags but **not counted**); **unread** = blocked / not reachable / not attempted.

| Key | Source | URL | Read status | What was extracted |
|---|---|---|---|---|
| IMDb | IMDb advanced search: TV series + mini-series, genre ≠ Animation, ≥20,000 votes, sorted by user rating — **one query per country** (`countries=ES / FR / DE / IT / DK / SE / NO / FI / BE / NL / PL / MX / CO / BR / AR / TR`) plus **primary-language** cross-checks (`primary_language=es / fr / de / it`) | pattern: https://www.imdb.com/search/title/?title_type=tv_series,tv_miniseries&countries=ES&genres=!animation&sort=user_rating,desc&num_votes=20000, (FI, BR, AR run at `num_votes=10000,` because ≥20K returned 0–1 rows) | read (Exa) — every query returned < 50 rows, so each list is complete *as rendered*. Multi-country comma queries (`countries=DK,SE,NO,FI,IS`, `BE,NL,PL`) behave as AND, not OR → discarded, re-run per country. Iceland not run separately (Trapped appears in DK/SE/NO/FI/FR/DE lists) | Rating + votes. IMDb "country" includes many English-language co-productions and documentaries → dropped in §4. Lists look **thinner than expected** (e.g. no *Club de Cuervos*, *Who Killed Sara?*, *Pablo Escobar: El patrón del mal*, *Sky Rojo*, *Kaamelott*, *Call My Agent!*, *Suburra*, *El marginal*) — either < 20K votes or not tagged with that country; not verified title by title |
| RT25 | Rotten Tomatoes "Best TV Shows of 2025" (Certified Fresh, ranked, 100 titles) | https://editorial.rottentomatoes.com/guide/best-tv-shows-of-2025/ | read (Groundlane `web_extract` `a.meta-title` + `.meta-scores-wrapper`, 100:100 aligned) | Only one in-scope title (Carême). Popcornmeter = **C**; Tomatometer = `B-score` |
| MC | Metacritic | — | unread (not attempted). Two Metascores shown on IMDb rows (Generation War 57, Dekalog 100) are tagged `B-score`, not counted | — |
| NFAT | Netflix Tudum "Top 10 Most Popular Non-English Shows of All Time" (first-91-day views) | https://www.netflix.com/tudum/top10/most-popular/tv-non-english | read (Exa) | Rank + views. In-scope: Money Heist P3/P4/P5, Lupin P1/P2, La Palma. Others = Korean (Squid Game ×3, Teach You a Lesson) |
| NF23H1 | Netflix "What We Watched: A Netflix Engagement Report" (Jan–Jun 2023) | https://about.netflix.com/en/news/what-we-watched-a-netflix-engagement-report | read (Exa; text only, hours not given per title in text) | Named "returning favorites" / "popular new series" |
| NF23H2 | Netflix "What We Watched the Second Half of 2023" | https://about.netflix.com/en/news/what-we-watched-the-second-half-of-2023 | read (Exa, text) | Named titles + views |
| NF24H1 | Netflix "What We Watched the First Half of 2024" | https://about.netflix.com/en/news/what-we-watched-the-first-half-of-2024 | read (Exa, text) | Named titles + views |
| NF24H2 | Netflix "What We Watched the Second Half of 2024" | https://about.netflix.com/en/news/what-we-watched-the-second-half-of-2024 | read (Exa, text; top-10 graphic is image) | Named titles + views |
| NF25H1 | Netflix "What We Watched the First Half of 2025" | https://about.netflix.com/en/news/what-we-watched-the-first-half-of-2025 | read (Exa, text; graphic is image) | Named titles + views |
| NF25H2 | Netflix "What We Watched the Second Half of 2025" | https://about.netflix.com/en/news/what-we-watched-the-second-half-of-2025 | read (Exa, text; graphic is image) | Named titles + views |
| NF26H1 | Netflix "What We Watched the First Half of 2026" | https://about.netflix.com/en/news/what-we-watched-the-first-half-of-2026 | read (Exa, text; graphic is image) | Named titles + views. Netflix says it moves to a yearly snapshot from Q1 2027 |
| FUT26W | The Futon Critic reprint of Netflix's weekly Top 10 release, week of 2026-10-26 – 11-01 (global, all four lists with hours/views/weeks) | http://www.thefutoncritic.com/ratings/2026/11/03/netflix-top-10-week-of-october-26-lupin-part-4-captures-the-no-1-spot-in-this-weeks-top-10-253511/20261103netflix07 | read (Groundlane) | One week only: Lupin P4 #1 non-English TV |
| TUD-W | Netflix Tudum weekly global non-English TV Top 10 — #1 weeks per show, all weeks | https://www.netflix.com/tudum/top10 (and the all-weeks spreadsheet https://www.netflix.com/tudum/top10/data/all-weeks-global.xlsx) | **unread** — not walked week by week; spreadsheet too large to parse inside the output budget | — |
| NLS21W | Deadline: Nielsen US streaming top 10, week of 2021-08-30 – 09-05 | https://deadline.com/2021/09/clickbait-nielsen-streaming-chart-netflix-cruella-disney-1234847345/ | read | Money Heist #10, 452M min |
| NLS26W | Wisevoter (citing NBC Palm Springs): Nielsen US streaming top 10, week of 2026-11-02 – 11-08 | https://wisevoter.com/world/2026/11/22/love-is-blind-tops-nielsen-streaming-rankings | read (low-tier aggregator; Hollywood Reporter / Nielsen original not read) | Lupin #10, 316M min |
| NLS-other | Observer (2021-10): Nielsen hours for Money Heist P5 (16.5M h / 2 wks) and *Who Killed Sara?* (15.2M h / 2 wks) | https://observer.com/2021/10/netflix-squid-game-viewership-money-heist-lupin-ratings | **snippet** — not counted | — |
| P20 / P21 / P22 / P23 / P24 / P25 | Parrot Analytics Global (TV) Demand Awards, data years 2020–2025 | P20 https://www.parrotanalytics.com/announcements/3rd-annual-global-tv-demand-awards-winners ; P21 https://www.parrotanalytics.com/announcements/anime-and-asian-series-dominate-4th-annual-global-tv-demand-awards/ ; P22 https://www.parrotanalytics.com/announcements/franchise-ip-dominates-parrot-analytics-5th-annual-global-demand-awards ; P23 https://www.parrotanalytics.com/announcements/6th-annual-global-demand-awards-announces-jujutsu-kaisen-most-in-demand-tv-series-in-the-world-and-pathaan-most-in-demand-movie-of-2023/ ; P24 https://www.parrotanalytics.com/insights/7th-annual-global-demand-awards-announces-house-of-the-dragon-most-in-demand-tv-series-and-stree-2-most-in-demand-movie-of-2024/ ; P25 https://www.parrotanalytics.com/insights/8th-annual-global-demand-awards-stranger-things-shatters-streaming-records-and-pushpa-the-rule-part-2-redefines-the-global-blockbuster/ | read (all six) | Category winners. European Original 2022–2025 = UK titles (Peaky Blinders, Black Mirror ×2, Slow Horses) → no EU non-English winner. LatAm categories → MX/AR winners. P20 LatAm winner *Plim Plim* = animation (excluded). GDA 2018/2019 unread |
| PARMH21 | Parrot press, "Money Heist has been the most in-demand TV show in the world" (2021-12-09) | https://www.parrotanalytics.com/press/money-heist-has-been-the-most-in-demand-tv-show-in-the-world | read | 110.4× demand; post-S4 peak = highest of any non-English show Parrot had tracked |
| PARES | Parrot insight, "Which Spanish language series are conquering the world?" (undated; context suggests 2020–21) | https://parrotanalytics.com/insights/which-spanish-language-series-are-conquering-the-world | partial — text read; the ranked top-10 travelability chart is an image | Money Heist #1 (59.0× travelability), Elite #2, El Inocente 2.8× |
| PARIB26 | Parrot press, "Global Demand for Spanish- and Portuguese-Language TV Rises 25%" (2024 → Sept 2026; first published on TheWrap) | https://www.parrotanalytics.com/press/global-demand-for-spanish-and-portuguese-language-tv-rises-25/ | read (charts are images) | Named: One Hundred Years of Solitude, The Eternaut (230K+ Netflix sign-ups, most impactful Spanish-language title) |
| GWR26 | Parrot × Guinness World Records 2026 | https://www.parrotanalytics.com/announcements/parrot-analytics-and-guinness-world-records-crown-the-worlds-most-in-demand-tv-shows-in-guinness-world-records-2026/ | read — **no EU/LatAm title** | — |
| GYISG20 | Google Year in Search 2020 — global TV shows top 10 (via Variety; trends.google.com 2020 TV module did not render) | https://variety.com/2021/tv/news/netflix-bridgerton-top-tv-shows-google-1234888088/ | read (Exa). Same list also seen as snippet in Wion/OutKick/Fox8 (Fox8 403 px-captcha) | Money Heist #3; Big Brother Brasil #2 = reality (excluded) |
| GYISG21 | Google Year in Search 2021 — global TV shows | https://trends.google.com/trends/yis/2021/GLOBAL/ | read (Exa renders the JS page) | Lupin #7; BBB21 #10 = reality (excluded) |
| GYISG22 / GYISG23 | Google YIS 2022 / 2023 global TV shows | https://trends.google.com/trends/yis/2022/GLOBAL/ ; https://trends.google.com/trends/yis/2023/GLOBAL/ | read — **no EU/LatAm non-English title** | — |
| GYISG24 / GYISG25 | Google YIS 2024 / 2025 global TV shows (via What's on Netflix) | https://www.whats-on-netflix.com/news/baby-reindeer-tops-googles-global-trending-tv-shows-for-2024/ ; https://www.whats-on-netflix.com/news/netflix-tops-googles-year-in-search-2025-with-monster-squid-game-and-kpop-demon-hunters/ | read — **no EU/LatAm non-English title** | — |
| GYISTW | Google 台灣年度搜尋排行榜 | https://blog.google/intl/zh-tw/products/explore-get-answers/2025-year-in-search/ | unread this round (UK round read 2025: only 台劇 / 電影 lists, no foreign-drama list) | — |
| ES25 | FormulaTV blog "Las cinco series españolas más vistas este 2025 (¡sumando diferido!)" — linear + time-shifted average audience, Spanish FTA series | https://blogs.formulatv.com/terrorinblog/las-cinco-series-espanolas-mas-vistas-este-2025-sumando-diferido/ | read | Top 5 Spanish TV series 2025. Barlovento annual PDF (https://barloventocomunicacion.es/wp-content/uploads/2026/02/Analisis-Audiencia-TV_ano-2025_Barlovento.pdf) unread |
| ARD25 | ARD press release, Jahresbilanz 2025 ARD Mediathek & Das Erste (AGF data, 1 Jan–22 Nov 2025) | https://www.ard.de/die-ard/ard-programmdirektion/programmpresse/pressemeldungen/rekordreichweite-fuer-die-ard-die-jahresbilanz-2025-fuer-die-ard-mediathek-und-das-erste,20251127-jahresbilanz-ard-mediathek-und-das-erste-100.html | read (jina) | Broadcaster self-report: named fiction series + Mediathek streams + TV avg |
| MX-rt | Mexico national ratings (Nielsen IBOPE México) | — | unread (not attempted; time) | — |
| ZDF25 | ZDF "TOP-Sendungen nach Genre" PDF 2025 | https://presseportal.zdf.de/fileadmin/zdf_upload/Bilder/Teaser-Bilder/2025/Pressemitteilungen_2025/ZDF_TOP_Sendungen_nach_Genre_bis_17.12.2025.pdf | unread (seen in search results only) | — |
| FLX | FlixPatrol "most watched TV shows from Mexico / Colombia 2025" | https://flixpatrol.com/most-watched/2025-1/tv-shows-from-mexico-grouped | unread (third-party points aggregate, not attempted) | — |

Key counting: one key per report/year (NF half-years, P years, GYIS years separate). **Same-family groups**: **IMDb** = all per-country/per-language IMDb queries (one key `IMDb`); **Netflix self-reported** = NFAT, NF23H1–NF26H1, FUT26W; **Nielsen** = NLS21W, NLS26W; **Parrot** = P20–P25, PARMH21, PARES, PARIB26, GWR26; **Google** = GYISG*; **RT** = RT25; **national broadcast** = ES25 (Spain, Kantar-based), ARD25 (Germany, AGF; broadcaster self-report). See §5 before ranking by independent families.

## 2. Coverage check — biggest names × source families

| Show | IMDb | RT25 | Netflix (NFAT/NF/FUT) | Nielsen | Parrot | Google global | National TV |
|---|---|---|---|---|---|---|---|
| La casa de papel / Money Heist (ES) | 8.2 (625K) | n/a | NFAT #4/#6/#7; NF25H1 >100M h | #10 (2021-08-30 wk) | P21 European Export; 110.4×; 59.0× travelability | 2020 #3 | – (Antena 3 era not checked) |
| Lupin (FR) | 7.5 (167K) | n/a | NFAT #5/#9; NF23H2 ~100M; P4 #1 wk 2026-10-26 | #10 (2026-11-02 wk) | – | 2021 #7 | n/a |
| Dark (DE) | 8.7 (570K) | n/a | – (not named in any report read) | – | – | – | n/a |
| The Eternaut / El Eternauta (AR) | 7.2 (38K) | – | – (not named in NF25H1/H2 text) | – | P25 LatAm Original; PARIB26 | – | n/a |
| One Hundred Years of Solitude (CO) | 8.3 (23K) | – | NF24H2 9M; NF25H1 5M | – | PARIB26 | – | n/a |
| Elite (ES) | 7.1 (104K) | n/a | – | – | PARES #2 | – | n/a |
| Berlin (ES, Money Heist spin-off) | 7.1 (44K) | – | NF23H2 11M; NF24H1 49M; NF26H1 S2 28M | – | – | – | n/a |
| La Palma (NO) | 6.2 (28K) | – | NFAT #8 70.3M; NF24H2 52M | – | – | – | n/a |

"–" = checked, absent. "n/a" = metric/source does not apply. **Main finding: the Google global lists (2022–2025), Parrot European Original (2022–2025) and Parrot × Guinness carry no EU non-English title at all** — the E layer is thin and dominated by Money Heist (2020–21) plus two LatAm Parrot winners. Two populations: (a) IMDb-heavy classics/prestige (Dark, Gomorrah, The Bridge, Babylon Berlin, Turkish dizi) with little or no D/E; (b) Netflix-era volume titles (Scandi crime, Spanish thrillers, LatAm series) that appear only in Netflix's own half-year reports. Only Money Heist and Lupin span C + D + E with ≥ 4 families.

## 3. Candidate table

Distinct-source count uses the keys in §1; snippet tags are shown but not counted. **Original title, first-air year, network and genre are from memory (unsourced) for every row** unless a Netflix/Parrot/national source printed the platform; the English title is the one the source used. Seasons and parts merged into one row; spin-offs get their own row with a franchise note. Language column: main dialogue language from memory.

Shows with ≥ 3 sources: Money Heist (8); Lupin (6); Berlin, One Hundred Years of Solitude (4); The Eternaut, La Palma, Alpha Males (3). Total: ~129 titles in 95 rows (1-source titles bundled per country). By country (titles): ES 21, DE 16, DK 7 (+The Bridge DK/SE), NO 7, SE 6, FR 5, IT 4, BE/NL 2, PL 2, FI 2, IS 1, MX 7, BR 6, CO 5, AR 3, TR (borderline) 34.

| # | Original title | English title | Country | Language | Year(s) | Network / platform | Genre | Evidence tags | Distinct sources | Keys |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | La casa de papel | Money Heist | ES | Spanish | 2017–2021 | Antena 3 → Netflix | heist thriller | `C IMDb 8.2 (625K)`; `D Netflix non-English all-time #4 Part 4 106.0M, #6 Part 5 99.2M, #7 Part 3 80.0M`; `D Netflix H1 2025 >100M hours (catalogue, named)`; `D Nielsen US #10 wk 2021-08-30, 452M min (Part 5)`; `E Parrot GDA 2021 Most In-Demand European Export`; `E Parrot 110.4× avg demand Dec 2021; S4 peak = highest non-English show ever tracked`; `E Parrot Spanish-language travelability #1, 59.0×`; `E Google global 2020 #3`; snippet: Observer/Nielsen P5 16.5M h in 2 wks | 8 | GYISG20, IMDb, NF25H1, NFAT, NLS21W, P21, PARES, PARMH21 |
| 2 | Lupin | Lupin | FR | French | 2021– (Part 4 2026) | Netflix (Gaumont) | gentleman-thief crime | `C IMDb 7.5 (167K)`; `D Netflix non-English all-time #5 Part 1 99.5M, #9 Part 2 68.4M`; `D Netflix H2 2023 ~100M views across Parts 1–3`; `D Netflix weekly non-English TV #1 wk 2026-10-26 Part 4 10.8M (week 2); Parts 1/2/3 back at #2/#6/#8`; `D Nielsen US #10 wk 2026-11-02, 316M min`; `E Google global 2021 #7` | 6 | FUT26W, GYISG21, IMDb, NF23H2, NFAT, NLS26W |
| 3 | Berlín | Berlin (Money Heist spin-off) | ES | Spanish | 2023– | Netflix | heist | `C IMDb "Berlin and the Jewels of Paris" 7.1 (44K)`; `D Netflix H2 2023 11M`; `D Netflix H1 2024 49M`; `D Netflix H1 2026 "Berlín and the Lady with an Ermine" 28M` | 4 | IMDb, NF23H2, NF24H1, NF26H1 |
| 4 | Cien años de soledad | One Hundred Years of Solitude | CO | Spanish | 2024– | Netflix | literary family saga | `C IMDb 8.3 (23K)`; `D Netflix H2 2024 9M (breakout)`; `D Netflix H1 2025 5M`; `E Parrot: literary-IP example, "massive international attention"` | 4 | IMDb, NF24H2, NF25H1, PARIB26 |
| 5 | El Eternauta | The Eternaut | AR | Spanish | 2025– | Netflix | sci-fi survival | `C IMDb 7.2 (38K)`; `E Parrot GDA 2025 Most In-Demand Latin American Original (est. ARS 41bn / ~US$34M local economic impact)`; `E Parrot: 230K+ Netflix sign-ups, most impactful Spanish-language title for acquisition (2024–Sep 2026)` | 3 | IMDb, P25, PARIB26 |
| 6 | La Palma | La Palma | NO | Norwegian (+English) | 2024 | Netflix | disaster limited series | `C IMDb 6.2 (28K)`; `D Netflix non-English all-time #8 70.3M`; `D Netflix H2 2024 52M (among most-watched series)` | 3 | IMDb, NF24H2, NFAT |
| 7 | Machos alfa | Alpha Males | ES | Spanish | 2022– | Netflix | comedy | `D Netflix H1 2023 named popular new series`; `D Netflix H1 2024 14M (two seasons)`; `D Netflix H1 2025 S3 10M` | 3 | NF23H1, NF24H1, NF25H1 |
| 8 | Élite | Elite | ES | Spanish | 2018–2024 | Netflix | teen thriller | `C IMDb 7.1 (104K)`; `E Parrot Spanish-language travelability #2` | 2 | IMDb, PARES |
| 9 | El inocente | The Innocent | ES | Spanish | 2021 | Netflix | thriller miniseries (Harlan Coben) | `C IMDb 7.8 (45K)`; `E Parrot travelability 2.8×` | 2 | IMDb, PARES |
| 10 | Liebes Kind | Dear Child | DE | German | 2023 | Netflix | thriller miniseries | `C IMDb 7.3 (36K)`; `D Netflix H2 2023 53M (stand-out)` | 2 | IMDb, NF23H2 |
| 11 | Die Kaiserin | The Empress | DE | German | 2022–2026 | Netflix | royal period drama | `C IMDb 7.8 (23K)`; `D Netflix H2 2024 S2 19M` | 2 | IMDb, NF24H2 |
| 12 | Senna | Senna | BR | Portuguese (+English) | 2024 | Netflix | biographical miniseries | `C IMDb 8.2 (22K)`; `D Netflix H2 2024 15M` | 2 | IMDb, NF24H2 |
| 13 | Harry Hole / Jo Nesbøs Detektiv Hole | Jo Nesbø's Detective Hole | NO | Norwegian | 2026– | Netflix | crime | `C IMDb 7.6 (27K)`; `D Netflix H1 2026 S1 22M` | 2 | IMDb, NF26H1 |
| 14 | Kastanjemanden | The Chestnut Man (+ Hide and Seek) | DK | Danish | 2021– | Netflix | crime | `C IMDb 7.6 (71K)`; `D Netflix H1 2026 "The Chestnut Man: Hide and Seek" 11M` | 2 | IMDb, NF26H1 |
| 15 | Deseo oscuro | Dark Desire | MX | Spanish | 2020–2022 | Netflix | erotic thriller | `E Parrot GDA 2021 Most In-Demand Latin American Export`; `E Parrot GDA 2022 Most In-Demand Latin American Original` (not in IMDb MX ≥20K list) | 2 (1 family) | P21, P22 |
| 16 | La rosa de Guadalupe | La Rosa de Guadalupe | MX | Spanish | 2008– | Las Estrellas (Televisa) | anthology melodrama | `E Parrot GDA 2023 + 2024 Most In-Demand Latin American Original (third win, also 2019 per P24 text)` | 2 (1 family) | P23, P24 |
| 17 | Carême | Carême | FR | French | 2025 | Apple TV+ | period chef drama | `C RT Popcorn 79%` (`B-score Tomatometer 95%`, RT25 #46) | 1 | RT25 |
| 18 | Dark | Dark | DE | German | 2017–2020 | Netflix | sci-fi mystery | `C IMDb 8.7 (570K)` | 1 | IMDb |
| 19 | Babylon Berlin | Babylon Berlin | DE | German | 2017–2026 | Sky / ARD | period crime | `C IMDb 8.4 (35K)` | 1 | IMDb |
| 20 | Unsere Mütter, unsere Väter | Generation War | DE | German | 2013 | ZDF | WWII miniseries | `C IMDb 8.4 (36K)`; `B-score Metascore 57` | 1 | IMDb |
| 21 | Unorthodox | Unorthodox | DE | Yiddish/German/English (flag) | 2020 | Netflix | drama miniseries | `C IMDb 8.0 (101K)` | 1 | IMDb |
| 22 | How to Sell Drugs Online (Fast) | How to Sell Drugs Online (Fast) | DE | German | 2019–2025 | Netflix | teen comedy | `C IMDb 7.7 (48K)` | 1 | IMDb |
| 23 | Maxton Hall – Die Welt zwischen uns | Maxton Hall | DE | German | 2024–2026 | Prime Video | teen romance | `C IMDb 7.5 (28K)` | 1 | IMDb |
| 24 | 1899 | 1899 | DE | multilingual (flag) | 2022 | Netflix | sci-fi mystery | `C IMDb 7.3 (127K)` | 1 | IMDb |
| 25 | Barbaren | Barbarians | DE | German/Latin | 2020–2022 | Netflix | historical action | `C IMDb 7.2 (34K)` | 1 | IMDb |
| 26 | Cassandra | Cassandra | DE | German | 2025 | Netflix | sci-fi thriller | `C IMDb 6.7 (22K)` | 1 | IMDb |
| 27 | Das Boot | Das Boot (1985 TV version) | DE | German | 1985 | ZDF/BBC | WWII | `C IMDb 8.8 (41K)` | 1 | IMDb |
| 28 | Germany national TV (ARD) bundle | — | DE | German | 2025 | Das Erste / ARD Mediathek | crime/drama | `D ARD 2025 Spuren 8.6M streams + 5.9M avg TV`; `D ARD 2025 Hundertdreizehn 6.1M streams, 3.2M avg TV (14.7%)`; `D ARD 2025 Schattenseite 2.5M streams`; `D ARD 2025 Tatort up to 12.5M (strongest crime franchise; TV-film series, flag)` | 1 each | ARD25 |
| 29 | Gomorra – La serie | Gomorrah | IT | Neapolitan/Italian | 2014–2021 | Sky Atlantic | crime | `C IMDb 8.6 (51K)` | 1 | IMDb |
| 30 | L'amica geniale | My Brilliant Friend | IT | Italian/Neapolitan | 2018–2024 | Rai 1 / HBO | literary drama | `C IMDb 8.6 (24K)` | 1 | IMDb |
| 31 | ZeroZeroZero | ZeroZeroZero | IT | multilingual (flag) | 2019–2020 | Sky / Canal+ / Prime | crime | `C IMDb 8.1 (34K)` | 1 | IMDb |
| 32 | Italy Netflix bundle | — | IT | Italian | 2026 | Netflix | — | `D Netflix H1 2026 The Big Fake 17M (type unverified: series or film)` | 1 | NF26H1 |
| 33 | Le Bureau des légendes | The Bureau | FR | French | 2015–2020 | Canal+ | spy | `C IMDb 8.7 (20K)` | 1 | IMDb |
| 34 | Les Revenants | The Returned | FR | French | 2012–2015 | Canal+ | supernatural | `C IMDb 8.0 (23K)` | 1 | IMDb |
| 35 | Marianne | Marianne | FR | French | 2019 | Netflix | horror | `C IMDb 7.3 (23K)` | 1 | IMDb |
| 36 | Into the Night | Into the Night | BE | French (multilingual) | 2020–2021 | Netflix | sci-fi thriller | `C IMDb 7.0 (40K)` | 1 | IMDb |
| 37 | Undercover | Undercover | BE/NL | Dutch | 2019–2022 | Eén / Netflix | crime | `C IMDb 7.8 (23K)` | 1 | IMDb |
| 38 | Vis a vis | Locked Up | ES | Spanish | 2015–2020 | Antena 3 → Fox | prison drama | `C IMDb 7.8 (31K)` | 1 | IMDb |
| 39 | El caso Asunta | The Asunta Case | ES | Spanish | 2024 | Netflix | true-crime drama | `D Netflix H1 2024 31M` | 1 | NF24H1 |
| 40 | Ni una más | Raising Voices | ES | Spanish | 2024 | Netflix | teen drama | `D Netflix H1 2024 25M` | 1 | NF24H1 |
| 41 | El jardinero | The Gardener | ES | Spanish | 2025 | Netflix | thriller | `D Netflix H1 2025 34M` | 1 | NF25H1 |
| 42 | Ángela | Ángela | ES | Spanish | 2025 | Netflix | thriller | `D Netflix H2 2025 36M` | 1 | NF25H2 |
| 43 | Bunker / Billionaires' Bunker | Billionaires' Bunker | ES | Spanish | 2025 | Netflix | thriller (Álex Pina) | `D Netflix H2 2025 28M` | 1 | NF25H2 |
| 44 | Dos tumbas | Two Graves | ES | Spanish | 2025 | Netflix | thriller miniseries | `D Netflix H2 2025 26M` | 1 | NF25H2 |
| 45 | Spain Netflix bundle | — | ES | Spanish | 2025–2026 | Netflix | various | `D Netflix H2 2025 Old Dog, New Tricks S1 15M`; `D Netflix H1 2026 Firebreak 34M (type unverified)`; `D Netflix H1 2026 The Marked Woman 26M (type unverified)`; `D Netflix H1 2026 Oasis S1 10M` | 1 each | NF25H2, NF26H1 |
| 46 | Spain national TV bundle | — | ES | Spanish (Ena: Spanish/Catalan?) | 2025 | La 1 (TVE) / Antena 3 | period & procedural | `D Spain 2025 #1 series Ena (La 1) 1.602M avg incl. time-shift`; `#2 Sueños de libertad (Antena 3, telenovela) 1.395M`; `#3 Sin gluten (La 1, comedy) 1.266M`; `#4 La promesa (La 1, telenovela) 1.256M`; `#5 Asuntos internos (La 1) 1.109M` | 1 each | ES25 |
| 47 | Bron / Broen | The Bridge | DK/SE | Danish/Swedish | 2011–2018 | DR / SVT | Nordic noir | `C IMDb 8.6 (86K)` | 1 | IMDb |
| 48 | Forbrydelsen | The Killing | DK | Danish | 2007–2012 | DR | Nordic noir | `C IMDb 8.4 (33K)` | 1 | IMDb |
| 49 | Borgen | Borgen | DK | Danish | 2010–2022 | DR / Netflix | political drama | `C IMDb 8.4 (33K)` | 1 | IMDb |
| 50 | Riget | The Kingdom | DK | Danish/Swedish | 1994–2022 | DR | horror-comedy | `C IMDb 8.2 (22K)` | 1 | IMDb |
| 51 | Ragnarok | Ragnarok | NO (DK prod.) | Norwegian | 2020–2023 | Netflix | teen fantasy | `C IMDb 7.3 (56K)` | 1 | IMDb |
| 52 | The Rain | The Rain | DK | Danish | 2018–2020 | Netflix | post-apocalyptic | `C IMDb 6.3 (47K)` | 1 | IMDb |
| 53 | Denmark Netflix bundle | — | DK | Danish | 2025 | Netflix | crime | `D Netflix H1 2025 Secrets We Keep 34M`; `D Netflix H2 2025 The Asset S1 23M`; (Mango 21M = film, §4) | 1 each | NF25H1, NF25H2 |
| 54 | Young Royals | Young Royals | SE | Swedish | 2021–2024 | Netflix | teen LGBTQ drama | `C IMDb 8.2 (53K)` | 1 | IMDb |
| 55 | Kalifat | Caliphate | SE | Swedish/Arabic | 2020 | SVT / Netflix | thriller | `C IMDb 8.2 (25K)` | 1 | IMDb |
| 56 | Störst av allt | Quicksand | SE | Swedish | 2019 | Netflix | courtroom drama | `C IMDb 7.4 (29K)` | 1 | IMDb |
| 57 | Sweden Netflix bundle | — | SE | Swedish | 2025 | Netflix | crime | `D Netflix H1 2025 The Åre Murders S1 33M`; `The Breakthrough 29M`; `The Glass Dome 20M` | 1 each | NF25H1 |
| 58 | Skam | Skam | NO | Norwegian | 2015–2017 | NRK | teen drama | `C IMDb 8.5 (43K)` | 1 | IMDb |
| 59 | Lilyhammer | Lilyhammer | NO | Norwegian/English (flag) | 2012–2014 | NRK / Netflix | crime comedy | `C IMDb 7.9 (35K)` | 1 | IMDb |
| 60 | Hjem til jul | Home for Christmas | NO | Norwegian | 2019–2025 | Netflix | rom-com | `C IMDb 7.7 (21K)` | 1 | IMDb |
| 61 | Vikingane | Vikingane (Norsemen) | NO | Norwegian (also shot in English) | 2016–2020 | NRK / Netflix | comedy | `C IMDb 7.7 (25K)` | 1 | IMDb |
| 62 | Ófærð | Trapped | IS | Icelandic | 2015–2021 | RÚV | Nordic noir | `C IMDb 8.0 (27K)` | 1 | IMDb |
| 63 | Sorjonen | Bordertown | FI | Finnish | 2016–2020 | Yle / Netflix | crime | `C IMDb 7.6 (13K — below 20K, from ≥10K query)` | 1 | IMDb |
| 64 | Karppi | Deadwind | FI | Finnish | 2018–2021 | Yle / Netflix | crime | `C IMDb 7.3 (16K — below 20K, from ≥10K query)` | 1 | IMDb |
| 65 | Dekalog | Dekalog | PL | Polish | 1989–1990 | TVP | anthology (Kieślowski) | `C IMDb 8.9 (36K)`; `B-score Metascore 100` | 1 | IMDb |
| 66 | Poland Netflix bundle | — | PL | Polish | 2026 | Netflix | crime | `D Netflix H1 2026 Colors of Evil: Black 23M (type unverified; Colors of Evil: Red was a film)` | 1 | NF26H1 |
| 67 | Pacto de silencio | Pact of Silence | MX | Spanish | 2023 | Netflix | thriller | `D Netflix H2 2023 21M (stand-out)` | 1 | NF23H2 |
| 68 | El accidente | The Accident | MX | Spanish | 2024 | Netflix | drama | `D Netflix H2 2024 41M (among most-watched series)` | 1 | NF24H2 |
| 69 | El Chapo [co-pro US] | El Chapo | MX/US | Spanish | 2017–2018 | Univision / Netflix | narco biopic | `C IMDb 7.8 (23K)` (in IMDb Spanish-language list only, not in MX country list) | 1 | IMDb |
| 70 | Mexico Netflix bundle | — | MX | Spanish | 2026 | Netflix | — | `D Netflix H1 2026 A Father's Miracle 21M (type unverified)`; FUT26W: The Fall of El Mayo limited series #3 non-English TV 5.2M (type unverified, possibly docuseries) | 1 each | NF26H1, FUT26W |
| 71 | Perfil falso | Fake Profile | CO | Spanish | 2023– | Netflix | erotic thriller | `D Netflix H1 2023 named popular new series`; note: NF25H1 "Fake Profile: Killer Match (20M)" listed among Colombian titles — relation to the scripted series unverified, not tagged | 1 | NF23H1 |
| 72 | Pálpito | The Marked Heart | CO | Spanish | 2022–2023 | Netflix | thriller | `D Netflix H1 2023 named returning favourite` | 1 | NF23H1 |
| 73 | Medusa | Medusa | CO | Spanish | 2025 | Netflix | thriller | `D Netflix H1 2025 S1 21M` | 1 | NF25H1 |
| 74 | La huésped | The Guest | CO | Spanish | 2025 | Netflix | thriller | `D Netflix H2 2025 S1 13M` | 1 | NF25H2 |
| 75 | Envidiosa | Envious | AR | Spanish | 2024– | Netflix | comedy | `D Netflix H1 2025 S2 10M` | 1 | NF25H1 |
| 76 | En el barro | In the Mud | AR | Spanish | 2025 | Netflix | prison drama (El marginal spin-off) | `D Netflix H2 2025 S1 16M` | 1 | NF25H2 |
| 77 | O Mecanismo | The Mechanism | BR | Portuguese | 2018–2019 | Netflix | political crime | `C IMDb 8.0 (37K)` | 1 | IMDb |
| 78 | 3% | 3% | BR | Portuguese | 2016–2020 | Netflix | dystopian | `C IMDb 7.2 (31K)` | 1 | IMDb |
| 79 | Sintonia | Sintonia | BR | Portuguese | 2019–2025 | Netflix | youth crime | `D Netflix H2 2023 20M` | 1 | NF23H2 |
| 80 | Brazil Netflix bundle | — | BR | Portuguese | 2025–2026 | Netflix | — | `D Netflix H2 2025 Rulers of Fortune S1 22M`; `D Netflix H1 2026 Radioactive Emergency S1 22M` | 1 each | NF25H2, NF26H1 |
| 81 | **TR (borderline)** Leyla ile Mecnun | Leyla and Mecnun | TR (borderline) | Turkish | 2011–2023 | TRT 1 → Exxen | absurdist comedy | `C IMDb 9.0 (104K)` | 1 | IMDb |
| 82 | **TR (borderline)** Gibi | As If | TR (borderline) | Turkish | 2021–2025 | Exxen | comedy | `C IMDb 9.0 (38K)` | 1 | IMDb |
| 83 | **TR (borderline)** Persona | Persona | TR (borderline) | Turkish | 2018–2024 | puhutv | crime | `C IMDb 8.9 (58K)` | 1 | IMDb |
| 84 | **TR (borderline)** Behzat Ç. Bir Ankara Polisiyesi | Behzat Ç.: An Ankara Detective Story | TR (borderline) | Turkish | 2010–2019 | Star TV → BluTV | police | `C IMDb 8.8 (37K)` | 1 | IMDb |
| 85 | **TR (borderline)** Ezel | Ezel | TR (borderline) | Turkish | 2009–2011 | Show TV / ATV | revenge thriller | `C IMDb 8.6 (45K)` | 1 | IMDb |
| 86 | **TR (borderline)** Halka | Halka | TR (borderline) | Turkish | 2019 | TRT 1 | crime | `C IMDb 8.7 (28K)` | 1 | IMDb |
| 87 | **TR (borderline)** Bir Başkadır | Ethos | TR (borderline) | Turkish | 2020–2026 | Netflix | drama | `C IMDb 8.4 (34K)` | 1 | IMDb |
| 88 | **TR (borderline)** Masum | Innocent | TR (borderline) | Turkish | 2017 | BluTV | crime miniseries | `C IMDb 8.3 (22K)` | 1 | IMDb |
| 89 | **TR (borderline)** Diriliş: Ertuğrul | Resurrection: Ertugrul | TR (borderline) | Turkish | 2014–2019 | TRT 1 | historical action | `C IMDb 7.9 (43K)` | 1 | IMDb |
| 90 | **TR (borderline)** Muhteşem Yüzyıl | The Magnificent Century | TR (borderline) | Turkish | 2011–2014 | Show TV / Star TV | Ottoman period drama | `C IMDb 7.1 (23K)` | 1 | IMDb |
| 91 | **TR (borderline)** İçerde / Çukur | Insider; The Pit | TR (borderline) | Turkish | 2016–2021 | Show TV | crime | `C IMDb Insider 8.1 (24K); The Pit 7.7 (25K)` | 1 | IMDb |
| 92 | **TR (borderline)** comedies (Avrupa Yakası, İşler Güçler, Çılgın Dersane Üniversitede) | The European Side; Isler Güçler; Çilgin Dersane at the University | TR (borderline) | Turkish | 2004–2014 | ATV / Star / Show | sitcom | `C IMDb The European Side 8.6 (24K); Isler Güçler 8.6 (22K); Çilgin Dersane 7.8 (20K)` (IMDb plot line for Çilgin Dersane looks wrong — data oddity) | 1 | IMDb |
| 93 | **TR (borderline)** dizi bundle 8.3–7.7 | Valley of the Wolves 8.3 (28K); Tree of Life 8.3 (20K); Brave and Beautiful 8.0 (20K); Azize 7.9 (23K); Fi 7.8 (23K); Love Doesn't Understand Words 7.7 (32K); Black Pearl 7.7 (22K) | TR (borderline) | Turkish | 2003–2019 | various FTA / puhutv | drama/romance | `C IMDb` values as listed | 1 | IMDb |
| 94 | **TR (borderline)** dizi bundle ≤ 7.4 | Love 101 7.4 (21K, Netflix); Another Self 7.3 (27K, Netflix); Love Is in the Air 7.3 (27K); Ebb and Tide 7.3 (22K); Another Love 7.2 (29K); Girls of the Sun 7.0 (25K); The Gift 6.9 (26K, Netflix); The Protector 6.4 (38K, Netflix); Thank You, Next 5.6 (27K, Netflix); Shahmaran 5.5 (24K, Netflix); Money Trap: The Karun Treasure 2.6 (32K, 2026) | TR (borderline) | Turkish | 2013–2026 | various | various | `C IMDb` values as listed | 1 | IMDb |
| 95 | **TR (borderline)** (original title unverified) | Old Money | TR (borderline) | Turkish | 2025 | Netflix | drama | `D Netflix H2 2025 S1 17M` | 1 | NF25H2 |

Row-label note: row 95's Turkish original title is unknown; all other original titles are from memory and need fact-sheet checking.

## 4. Excluded on purpose (found in the sources, not in scope)

- **English-language productions that appear in EU/LatAm IMDb country lists** (main language English → out of scope): The Young Pope / The New Pope (IT/FR/ES co-pro), Medici, The Offer, Angels in America, Jesus of Nazareth, The Odyssey, Fate: The Winx Saga, Those About to Die, Versailles (FR, English-language), The Spy, The Missing, Criminal: UK, The White Queen, Death in Paradise, The Agency, Guillermo del Toro's Cabinet of Curiosities, Constellation, War of the Worlds (2019), The Pillars of the Earth, The 10th Kingdom, Ludwig, A Good Girl's Guide to Murder, Departure, Resident Evil, Dune (2000), H2O, Ned's Declassified, Humans, Bad Sisters, The Strain, Mighty Morphin Power Rangers, Queen of the South (US, ES/MX-tagged), White Lines, **Narcos** (US, English-majority; IMDb CO 8.7/541K), **The Witcher** + Blood Origin (PL-tagged, US/English; 7.8/628K).
- **Documentaries / unscripted**: Planet Earth II, Blue Planet I/II, Life, Frozen Planet, The Vietnam War, Apocalypse: The Second World War (FR doc, 8.9/21K), The Staircase (FR-produced doc); Big Brother Brasil (Google global 2020 #2) and BBB21 (2021 #10); Karol G: Tomorrow Was Beautiful (NF25H1 13M); Babo: The Haftbefehl Story (NF25H2 7M); "Fake Profile: Killer Match" (NF25H1 20M — type unverified, held out).
- **Animation / kids**: El Payaso Plim Plim (P20 LatAm winner), Asterix & Obelix: The Big Fight (NF25H1 16M).
- **Films**: Society of the Snow (NF24H1 104M), Under Paris (85M), The Tearsmith (53M), Family Pack (41M), Nowhere (86M), Forgotten Love (PL, 43M), Exterritorial (88M), Counterattack (71M), iHostage (57M), Ad Vitam (70M), K.O. (44M), Troll 2 (44M), Caramelo (53M), Surviving Hurricane Otis (FUT26W film #1), Number 24 (NF25H1 24M — Norwegian WWII film per memory), French Lover (33M), Abandoned Man (28M), Mango (21M) — the last three classified as films from memory (Netflix text doesn't state the format), verify before re-including; Parrot export-movie winners Biônicos, Diablo, God Is a Bullet.
- **Other regions in the same sources**: Korean (Squid Game, Teach You a Lesson, etc.), Japanese, Indian, Indonesian, South African, Thai titles in NF reports; Israeli *The Spy* / *Tehran*.

## 5. Caveats

- **Same-family double counting.** Collapsed to independent families: Money Heist = 5 (IMDb, Netflix, Nielsen, Parrot, Google) from 8 keys; Lupin = 4 (IMDb, Netflix, Nielsen, Google) from 6 keys; Berlin = 2 (IMDb, Netflix); One Hundred Years of Solitude = 3 (IMDb, Netflix, Parrot); The Eternaut = 2 (IMDb, Parrot); La Palma = 2 (IMDb, Netflix); Alpha Males = 1 (Netflix ×3); Dark Desire and La Rosa de Guadalupe = 1 (Parrot only). Berlin and Money Heist are one franchise; the merge may combine them.
- **IMDb lists are thin.** Every country query came back with < 50 rows, so nothing was truncated, but obviously popular titles are missing (see §1 IMDb note). The ≥20K vote threshold excludes almost all Latin American and many Nordic titles; FI/BR/AR were re-run at ≥10K. IMDb country tags are unreliable for co-productions (Narcos tagged CO; The Witcher tagged PL; Ragnarok tagged DK). Ratings as of 2026-11-30 (Exa crawl date not shown).
- **Netflix is the only D source with breadth**, and it is self-reported: views = hours ÷ runtime; the half-year texts name only a curated subset (top-10 graphics are images, not parsed); full engagement spreadsheets not read. Weekly #1 history (TUD-W) not walked — only one week (FUT26W) read, so "#1 weeks" are missing for every other show.
- **Nielsen** covers US TV-set streaming only; non-English series rarely chart. Only two weeks read; NLS26W comes from a low-tier aggregator (Wisevoter citing NBC Palm Springs).
- **E layer is thin.** Google global 2022–2025 and Parrot European Original 2022–2025 contain no EU non-English title; Parrot × Guinness 2026 none. Parrot LatAm winners (La Rosa de Guadalupe, Dark Desire) reflect Spanish-speaking home/diaspora demand rather than cross-border reach. PARES is undated and its ranked chart is an image (only #1, #2 and El Inocente's multiple are in text).
- **National ratings** only for Spain (one blog analysis of 2025, linear + diferido) and Germany (ARD self-report, mixed TV avg + Mediathek streams); not comparable with each other or with Netflix. Mexico, France (Médiamétrie), Italy (Auditel), Nordics, Brazil (Kantar IBOPE) not read. Spanish/German broadcast hits (Ena, Sueños de libertad, Tatort, Spuren) are invisible to IMDb/Netflix/Google.
- **Type uncertainty**: several Netflix-report titles (Firebreak, The Marked Woman, A Father's Miracle, The Big Fake, Colors of Evil: Black, The Fall of El Mayo) could be films or docuseries; the Netflix text does not say. Tagged but flagged.
- **Language flags**: Unorthodox, 1899, ZeroZeroZero, Lilyhammer, Vikingane/Norsemen, La Palma, Senna, Caliphate are multilingual; Ena may be partly Catalan — verify main language before curation.
- **Years, networks, genres and original titles are from memory (unsourced)** for every row unless a read source printed them (Netflix reports name country of origin for most NF-tagged titles; Parrot names Las Estrellas for La Rosa de Guadalupe; ES25 names La 1 / Antena 3; ARD25 names Das Erste).

## 6. toolDegradation

| Step | Tool tried | Result | Fallback used |
|---|---|---|---|
| Groundlane MCP | loaded via ToolSearch | `web_search` worked but inner providers Tavily/Exa/Brave/You repeatedly "unavailable"; Keenable + Browserbase answered | — |
| IMDb advanced search | Exa `web_fetch_exa` | FR and DE first attempts CRAWL_LIVECRAWL_TIMEOUT when batched with IT | re-run singly — read |
| IMDb multi-country | Exa, `countries=DK,SE,NO,FI,IS` and `BE,NL,PL` | returned AND-intersection (1 and 0 rows) | per-country queries — read |
| Netflix Tudum / about.netflix.com | Exa | read (text); top-10 graphics are images | — |
| trends.google.com YIS | Exa | 2021–2023 TV module rendered; 2020 TV module empty | Variety 2020 article — read |
| Fox8 Google 2020 list | Groundlane `web_fetch` | 403 px-captcha | Variety — read |
| Parrot GDA 2023/2024 | jina `read_url` (question mode needs API key → returned full page) | read | — |
| Parrot GDA 2021 | Groundlane `web_extract` `li` | read | — |
| Netflix all-weeks spreadsheet | not attempted (output budget) | — | FUT26W single week |
| Terminal curl | not used (blocked per brief) | — | MCP tools only |
| Tavily / Firecrawl | not needed | — | — |
