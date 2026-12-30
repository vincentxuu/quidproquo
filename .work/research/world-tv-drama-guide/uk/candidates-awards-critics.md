# British TV (英劇) candidates — awards juries (A) + critics polls / year-end lists (B)

Collected 2026-11-29 for the zh-TW 「各國影劇導讀」 series (UK round). Raw data only; no curation applied. Scope: scripted live-action series where the UK is the lead production country (BBC, ITV, Channel 4, Sky, E4/Dave/U&Alibi etc., and UK-produced originals for Netflix / Apple TV+ / Disney+ / Prime Video), mainly 2016–2026; older classics kept when they appear in a read source (flagged `classic`). Single TV films that show up in award lists are kept but flagged `[single]`; one-off specials / mockumentaries flagged `[special]` / `[mockumentary]`. Animation, non-scripted, soaps (not extracted) and non-UK productions found in the sources are listed in 2b so nothing is silently dropped.

**Year conventions** (read before using tags):
- `BAFTA` (British Academy Television Awards): tag = **ceremony year** (held each spring, honouring the previous calendar year's broadcasts). Categories extracted 2016–2026: Drama Series; Mini-Series (2016–2023) → renamed **Limited Drama** from 2024 (Mini-Series + Single Drama merged); Scripted Comedy; Single Drama (2016–2023, category ended). Winner + all nominees.
- `RTS` (Royal Television Society Programme Awards): tag = **ceremony year** (March; previous year's TV). Categories: Drama Series; Drama Serial (2016) / Mini-Series (2017–2021) / Limited Series (2022–2024) / Limited Series & Single Drama (2025–2026); Single Drama (to 2024); Scripted Comedy; Comedy Drama (2023–). First-listed = winner. Performer / writer categories **not** extracted (2026 page lists them; not counted).
- `BPG` (Broadcasting Press Guild Awards, voted by UK TV journalists): tag = **ceremony year** (March; previous year's UK TV). Programme categories counted (Drama Series, Single Drama / Mini-Series, Comedy, Online-first/Streaming, Multichannel, Innovation, Jury Prize). Winners only (BPG publishes winners). Actor/actress/writer/breakthrough wins are listed in §2c as `BPG-indiv` and **not counted**.
- `IntlEmmy`: ceremony year (November). Drama Series / Comedy / TV Movie or Miniseries rows = programme awards; Actor/Actress rows included as tags (they count toward the same key; a show only appearing via an acting nom is flagged in the tag). 2026 (54th, 23 Nov 2026): en.wikipedia rows not yet bolded → shown as `nom` (results not resolved).
- `Emmy` (Primetime, Drama / Comedy / Limited series categories) and `GG` (Golden Globes, Drama / Musical-Comedy / Limited series): **ceremony year**, taken from the US round's read of the en.wikipedia category pages (`../us/candidates-awards-critics.md` §1 + §2b). Several categories/years inside one body = one source.
- `Peabody`: year = en.wikipedia section year (programme year; the award is announced the following spring).
- `SeriesMania`: festival year (Grand Prix / Best Series only).
- B tags use the list's **publication year**: `G2024 #5` = The Guardian, 50 best TV shows of 2024, rank 5. `G100` = Guardian 100 best TV shows of the 21st century (Sept 2019). `BBC2021` = BBC Culture 100 greatest TV series of the 21st century (critics' poll, Oct 2021). `NYT2026` = NYT 100 Best TV Shows of the 21st Century (industry poll, 2026). `Variety/Vulture/THR/CT10 2024–2025` = US critics' year-end lists (via US file). `Ind` = The Independent; `Tel` = The Telegraph (single critic, top 10 + 3 worst — worst list not counted); `RT` = Radio Times.

**Distinct sources** = count of distinct source keys a show appears in. Keys (34): A — `BAFTA`, `RTS`, `BPG`, `IntlEmmy`, `Emmy`, `GG`, `Peabody`, `SeriesMania`; B — `G2016`…`G2025` (10 Guardian annual lists, one key each, like the JP file's per-year Real Sound keys), `G100`, `BBC2021`, `NYT2026`, `Variety2024`, `Variety2025`, `Vulture2024`, `Vulture2025`, `THR2024`, `THR2025`, `CT10-2024`, `CT10-2025` (CriticsTop10 aggregate), `Ind2024`, `Ind2025`, `Tel2025`, `RT2024`, `RT2025`. Several placements inside one key count once. **Bias warning**: per-year Guardian keys reward long-running shows (e.g. Inside No. 9 scores 5 Guardian keys); A-side counts reward shows eligible in several years.

**Seasons / anthologies merged into one row**: Wolf Hall (2015) + Wolf Hall: The Mirror and the Light (2024); Save Me + Save Me Too; I Hate Suzie + I Hate Suzie Too; Time S1 (2021) + S2 (2023); The Trip + The Trip to Spain / to Greece; This Is England '86/'88/'90; Manhunt + Manhunt: The Night Stalker; Black Mirror (anthology; episodes named in tags); I Am... (Victoria / Ruth); Gavin & Stacey incl. the 2024 Finale special; Top Boy (C4 + Netflix revival). Split them if the article treats them separately.

**Metadata**: titles and broadcasters come from the sources (BAFTA/RTS/BPG/Intl Emmy rows name the channel). **First-air years and the `origin / flags` column (co-production partners, Irish/US involvement) are general knowledge = unsourced; verify before publishing.** Taiwanese titles: only the two already sourced in this repo (US round) are filled; everything else blank (not checked).

**UK–US co-productions already covered in the US round** (`../us/post*-shows.txt`): *Chernobyl* (HBO/Sky, written up as American in US post3, 核爆家園) and *Band of Brothers* (HBO, US post3, 諾曼第大空降) → flag before reusing. *Andor* (US post1) was shot in the UK but is a US (Lucasfilm/Disney+) production → 2b. *Industry* (HBO/BBC) and *The Great* (Hulu) are in the US file's main table as "US/UK co" but **not** in any US post. The US file's 2b (non-US) lists the following as UK, so they were **not** written up as American: Adolescence, Baby Reindeer, Slow Horses, Black Mirror, Fleabag, The Crown, Downton Abbey, I May Destroy You, Normal People (Ireland/UK), One Day, The Day of the Jackal, We Are Lady Parts, Killing Eve, Bodyguard, etc.

## 1. Sources

| Key | Source | URL | Read status | What was extracted |
|---|---|---|---|---|
| BAFTA | BAFTA TV Award for Best Drama Series (en.wikipedia) | https://en.wikipedia.org/wiki/British_Academy_Television_Award_for_Best_Drama_Series (`action=raw`) | read (full wikitext, parsed) | Winner + 3 nominees, 2016–2026 |
| BAFTA | BAFTA TV Award for Best Mini-Series / Limited Drama (en.wikipedia) | https://en.wikipedia.org/wiki/British_Academy_Television_Award_for_Best_Mini-Series (`action=raw`) | read | 2016–2023 Mini-Series, 2024–2026 Limited Drama |
| BAFTA | BAFTA TV Award for Best Scripted Comedy (en.wikipedia) | https://en.wikipedia.org/wiki/British_Academy_Television_Award_for_Best_Scripted_Comedy (`action=raw`) | read | 2016–2026 |
| BAFTA | BAFTA TV Award for Best Single Drama (en.wikipedia) | https://en.wikipedia.org/wiki/British_Academy_Television_Award_for_Best_Single_Drama (`action=raw`) | read | 2016–2023 (category merged into Limited Drama 2024) |
| RTS | Royal Television Society Programme Awards (en.wikipedia) | https://en.wikipedia.org/wiki/Royal_Television_Society_Programme_Awards (`action=raw`) | partial (Groundlane returned ~100 KB of the 215 KB wikitext; the 2016–2025 blocks were present and parsed; 2020/2021 blocks have a different header format and were assigned by position — check) | Drama Series, Drama Serial/Mini/Limited, Single Drama, Scripted Comedy, Comedy Drama, 2016–2025 (winner + 2 nominees) |
| RTS | RTS, "Winners of the RTS Programme Awards 2026 announced" (official) | https://rts.org.uk/article/winners-rts-programme-awards-2026-announced | read (jina) | 2026 winners + nominees, all categories (only programme categories counted) |
| BPG | BPG official winners pages 2016–2026 | https://www.broadcastingpressguild.org/2016/03/bpg-tv-radio-awards-winners-2016/ ; …/awards/2017-awards/ ; …/awards/2018-awards/ ; …/awards/2019-awards/ ; …/awards/2020-awards/ ; …/awards/2021-awards/ ; …/awards/2022-awards/ ; …/awards/2023-awards/ ; …/2024/03/winners-of-50th-bpg-awards-announced-today/ ; …/2025/03/bpg-awards-announce-2025-television-streaming-and-audio-awards-winners/ ; …/2026/03/bpg-awards-announce-2026-television-streaming-and-audio-award-winners | read (jina for 2016–2024 + 2026; Exa fetch for 2025; Groundlane got a 202 bot page) | Full winners lists 2016–2026 (no nominees) |
| IntlEmmy | International Emmy — Best Drama Series / Best Comedy Series / Best TV Movie or Miniseries / Best Actor / Best Actress (en.wikipedia) | https://en.wikipedia.org/wiki/International_Emmy_Award_for_Best_Drama_Series (and _Best_Comedy_Series, _Best_TV_Movie_or_Miniseries, _Best_Actor, _Best_Actress) | read (pattern extraction of `{{UK}}`/United Kingdom rows + ceremony-year markers; winner = highlighted row) | UK rows 2016–2026 |
| Emmy, GG | Primetime Emmy Drama/Comedy/Limited + Golden Globe Drama/Comedy/Limited (en.wikipedia) | via `../us/candidates-awards-critics.md` §1 (US round read the category pages) + its §2b (non-US rows) | read (indirect) | UK rows 2016–2026. Emmy TV Movie category (e.g. Black Mirror "San Junipero"/"USS Callister"/"Bandersnatch", Sherlock special) and GG acting categories **not** covered |
| Peabody | List of Peabody Award winners (2010–2019) and (2020–2029) (en.wikipedia) | https://en.wikipedia.org/wiki/List_of_Peabody_Award_winners_(2010–2019) ; https://en.wikipedia.org/wiki/List_of_Peabody_Award_winners_(2020–2029) | partial (pattern search on UK broadcaster/producer keywords — BBC, Channel 4, ITV, Sky, Clerkenwell, Left Bank, Warp…; a UK winner credited only to a US streamer could be missed) | Wolf Hall 2015, Happy Valley 2016, National Treasure 2016, End of the F***ing World 2018, Killing Eve 2018, Chernobyl 2019, I May Destroy You 2020, Small Axe 2020, Baby Reindeer 2024, Mr Bates 2024, Adolescence 2025 (+ docs → 2b) |
| SeriesMania | Series Mania (en.wikipedia) | https://en.wikipedia.org/wiki/Series_Mania (`action=raw`) | partial (Grand Prix list 2018–2026 only; other prizes not read) | The Virtues = 2019 Grand Prix; no other UK Grand Prix |
| — | Canneseries (en.wikipedia) | https://en.wikipedia.org/wiki/Canneseries (`action=raw`) | partial (edition table: Best Series winner only) | No UK Best Series winner 2018–2025 (When Heroes Fly, Perfect Life, Partisan, Mister 8, The Lesson, Power Play, The Zweiflers, A Better Man; 2026 TBA on wiki). Other Canneseries prizes not read → no key |
| G2016 | Guardian, 50 best TV shows of 2016 (countdown) | https://www.theguardian.com/tv-and-radio/series/best-tv-of-2016 | partial (only the top 10 recovered, from the per-show article slugs on the series page; full 50 list page not found) | #1–#10 |
| G2017 | Guardian, The 50 best TV shows of 2017: 50-1 | https://www.theguardian.com/tv-and-radio/2017/nov/30/the-50-best-tv-shows-of-2017 | read (h2 headings in order 1→50) | 50 ranks |
| G2018 | Guardian, The 50 best TV shows of 2018: the full list | https://www.theguardian.com/tv-and-radio/2018/dec/03/the-50-best-tv-shows-of-2018 | read (numbered headings) | 50 ranks |
| G2019 | Guardian, The 50 best TV shows of 2019 | https://www.theguardian.com/tv-and-radio/2019/dec/02/50-best-tv-shows-2019 | read | 50 ranks |
| G2020 | Guardian, The 50 best TV shows of 2020 | https://www.theguardian.com/tv-and-radio/2020/dec/03/the-50-best-tv-shows-of-2020 | read (#20 PEN15 checked separately) | 50 ranks |
| G2021 | Guardian, The 50 best TV shows of 2021 | https://www.theguardian.com/tv-and-radio/2021/dec/03/the-50-best-tv-shows-of-2021 | read | 50 ranks |
| G2022 | Guardian, The 50 best TV shows of 2022 | https://www.theguardian.com/tv-and-radio/2022/dec/02/the-50-best-tv-shows-of-2022 | read | 50 ranks |
| G2023 | Guardian, The 50 best TV shows of 2023 | https://www.theguardian.com/tv-and-radio/2023/dec/01/the-50-best-tv-shows-of-2023 | read | 50 ranks |
| G2024 | Guardian, The 50 best TV shows of 2024 | https://www.theguardian.com/tv-and-radio/2024/dec/09/the-50-best-tv-shows-of-2024 | read (#10 Nobody Wants This checked separately) | 50 ranks |
| G2025 | Guardian, The 50 best TV shows of 2025 | https://www.theguardian.com/tv-and-radio/ng-interactive/2025/dec/10/the-50-best-tv-shows-of-2025 | read (headings in countdown blocks 50-41 … 10-1; rank derived from order inside each block) | 50 ranks |
| G100 | Guardian, The 100 best TV shows of the 21st century (2019) | https://www.theguardian.com/tv-and-radio/2019/sep/16/100-best-tv-shows-of-the-21st-century | read | 100 ranks |
| BBC2021 | BBC Culture, The 100 greatest TV series of the 21st century (2021) | https://www.bbc.com/culture/article/20211015-the-100-greatest-tv-series-of-the-21st-century | read (indirect: UK rows from the US file, which read all 100 ranks) | UK ranks |
| NYT2026 | NYT, The 100 Best TV Shows of the 21st Century (2026) | https://www.nytimes.com/interactive/2026/arts/television/best-tv-shows-21st-century.html | read (indirect via US file; US round read the full page through Tavily extract) | UK ranks |
| Variety2024/2025, Vulture2024/2025, THR2024/2025, CT10-2024/2025 | Variety / Vulture / THR best TV of 2024 & 2025; CriticsTop10 aggregates | URLs as in `../us/candidates-awards-critics.md` §1 | read (indirect via US file §2b) | UK placements |
| Ind2025 | The Independent, The 20 best TV shows of 2025 (Hilton & Smith) | https://www.the-independent.com/arts-entertainment/tv/features/best-tv-year-2025-adolescence-traitors-b2882460.html | read (h2 headings; #13/#16 checked separately) | 20 ranks |
| Ind2024 | The Independent, The 20 best TV shows of 2024, ranked | https://www.the-independent.com/arts-entertainment/tv/features/best-tv-shows-2024-baby-reindeer-gogglebox-shogun-b2672049.html | read | 20 ranks |
| Tel2025 | The Telegraph, "The best (and worst) TV of 2025" (single critic) | https://www.telegraph.co.uk/tv/0/tv-best-shows-2025/ | read (jina; Groundlane got a 1 KB stub) | Top 10 + 3 worst (worst not counted) |
| RT2025 | Radio Times, 2025's 25 best drama series | https://www.radiotimes.com/tv/drama/top-25-drama-shows-2025/ | read | 25 ranks (drama only; RT comedy/sci-fi lists not read) |
| RT2024 | Radio Times, Best TV shows of the year 2024, 10-1 | https://www.radiotimes.com/tv/drama/best-tv-show-of-2024-revealed/ | partial (10-1 part only of a 5-part top 50; parts 50-11 not read) | #1–#10 |
| — | Exa search highlights for BPG index; serp snippets for Telegraph/Independent/RT; keenable snippet of BPG 2026 | (search results) | snippet only — not counted (the pages were then read directly) | — |
| — | The Times, Empire, Telegraph 2016–2024, Independent 2016–2023, Radio Times 2016–2023, Time, Rolling Stone, NYT critics' year-end lists | — | not checked | — |

## 2. Candidates

### 2a. UK-led scripted candidates (291 shows)

Sorted by distinct sources (desc), then first-air year. `[single]` = single TV film/two-parter; `classic` = pre-2016 series kept because a read source lists it.

| # | title | Taiwanese title | first-air year (unsourced) | network/platform | origin / flags (unsourced unless stated) | evidence tags | distinct sources |
|---|---|---|---|---|---|---|---|
| 1 | Adolescence |  | 2025 | Netflix | UK-led (Warp Films/Matriarch, with US Plan B); in US file 2b as UK | A BAFTA Limited Drama 2026 (win); A RTS Limited Series & Single Drama 2026 (win); A BPG Single Drama or Mini-Series 2026 (win); A Emmy Limited 2025 (win); A GG Limited 2026 (win); A Peabody 2025; B CT10-2025 (agg #2); B G2025 #1; B Ind2025 #1; B NYT2026 #40; B RT2025 #1; B THR2025 (Fienberg #8, Han #10); B Tel2025 #2; B Variety2025 (Aramide Tinubu #1); B Vulture2025 (other highlights, unranked) | 15 |
| 2 | Slow Horses |  | 2022 | Apple TV+ | UK-produced (See-Saw Films) Apple original; in US file 2b as UK | A BAFTA Drama Series 2024 (nom); A RTS Drama Series 2026 (nom); A Emmy Drama 2024/2025/2026 (nom×3); A GG Drama 2025/2026 (nom×2); B CT10-2024 (agg ~#16); B G2024 #4; B G2025 #18; B Ind2024 #16; B NYT2026 #62; B RT2024 #8; B RT2025 #4; B Tel2025 #6; B Vulture2024 (VanArendonk #10) | 13 |
| 3 | Baby Reindeer |  | 2024 | Netflix | UK-produced (Clerkenwell Films) Netflix original; in US file 2b as UK | A BAFTA Limited Drama 2025 (nom); A Emmy Limited 2024 (win); A GG Limited 2025 (win); A Peabody 2024; B CT10-2024 (agg #2); B G2024 #2; B Ind2024 #1; B NYT2026 #89; B RT2024 #1; B THR2024 (Han #7, Fienberg HM); B Variety2024 (Tinubu #3) | 11 |
| 4 | Black Mirror |  | 2011 | Channel 4 → Netflix | anthology; Netflix-commissioned since S3, UK-produced | A BAFTA Limited Drama 2024 (nom) ["Demon 79"]; A BAFTA Single Drama 2018 (nom) ["Hang the DJ"]; A BAFTA Single Drama 2019 (nom) ["Bandersnatch"]; A RTS Single Drama 2016 (nom) ["White Christmas"]; A RTS Single Drama 2019 (nom) ["USS Callister"]; A BPG Innovation 2019 (win) ["Bandersnatch"]; A Emmy Limited 2025 (nom); A GG Limited 2026 (nom); B BBC2021 #22; B G100 #23; B G2016 #6; B G2023 #30; B NYT2026 #26 | 10 |
| 5 | Fleabag |  | 2016 | BBC Three | UK (Two Brothers; Amazon co-financing) | A BAFTA Scripted Comedy 2017 (nom); A BAFTA Scripted Comedy 2020 (nom); A RTS Scripted Comedy 2020 (win); A BPG Comedy 2020 (win); A Emmy Comedy 2019 (win); A GG Comedy 2020 (win); B BBC2021 #4; B G100 #8; B G2016 #2; B G2019 #2; B NYT2026 #5 | 10 |
| 6 | The Crown |  | 2016 | Netflix | UK-produced (Left Bank) Netflix original; in US file 2b as UK | A BAFTA Drama Series 2017 (nom); A BAFTA Drama Series 2018 (nom); A BAFTA Drama Series 2020 (nom); A BAFTA Drama Series 2021 (nom); A RTS Drama Series 2018 (nom); A BPG Online First/Streaming 2017 (win); A BPG Streaming 2018 (win); A Emmy Drama 2017/2018/2020 (nom), 2021 (win), 2023/2024 (nom); A GG Drama 2017 (win), 2018/2020 (nom), 2021 (win), 2023/2024 (nom); B BBC2021 #16; B G100 #44; B G2019 #25; B G2020 #13; B NYT2026 #20 | 10 |
| 7 | Industry |  | 2020 | BBC Two/HBO | US/UK co — in US file 2a as US/UK co, NOT in any US post | A RTS Drama Series 2025 (win); B CT10-2024 (agg #3); B G2020 #33; B G2022 #8; B G2024 #5; B Ind2024 #8; B RT2024 #5; B THR2024 (Han HM); B Variety2024 (Alison Herman #3); B Vulture2024 (Hadadi #8, McHenry #1, VanArendonk #4) | 10 |
| 8 | Line of Duty |  | 2012 | BBC Two/One |  | A BAFTA Drama Series 2018 (nom); A RTS Drama Series 2017 (nom); A BPG Drama Series 2018 (win); B BBC2021 #27; B G100 #13; B G2016 #8; B G2017 #2; B G2019 #41; B G2021 #19 | 9 |
| 9 | Happy Valley |  | 2014 | BBC One | S3 co-pro with AMC | A BAFTA Drama Series 2017 (win); A BAFTA Drama Series 2024 (nom); A RTS Drama Series 2017 (win); A RTS Drama Series 2024 (win); A BPG Drama Series 2024 (win); A Peabody 2016; B BBC2021 #54; B G100 #11; B G2016 #4; B G2023 #3; B NYT2026 #45 | 9 |
| 10 | Killing Eve |  | 2018 | BBC America/BBC One | UK-produced (Sid Gentle) for BBC America — US file 2b as UK | A BAFTA Drama Series 2019 (win); A RTS Drama Series 2019 (nom); A BPG Drama Series 2019 (win); A BPG Online First/Streaming 2019 (win); A Emmy Drama 2019/2020 (nom); A GG Drama 2019/2020 (nom); A Peabody 2018; B G100 #30; B G2018 #1; B G2019 #50 | 9 |
| 11 | Chernobyl | 核爆家園 | 2019 | HBO/Sky Atlantic | US/UK co — already written up as American in US post3 (tw 核爆家園) | A BAFTA Mini-Series 2020 (win); A RTS Mini-Series 2020 (nom); A BPG Drama Series 2020 (win); A Emmy Limited 2019 (win); A GG Limited 2020 (win); A Peabody 2019; B BBC2021 #15; B G2019 #3; B NYT2026 #19 | 9 |
| 12 | Inside No. 9 |  | 2014 | BBC Two | anthology | A BAFTA Scripted Comedy 2021 (win); B BBC2021 #48; B G100 #66; B G2017 #45; B G2018 #12; B G2020 #19; B G2021 #22; B G2024 #47 | 8 |
| 13 | Catastrophe |  | 2015 | Channel 4 | UK/US co (Amazon) | A BAFTA Scripted Comedy 2018 (nom); A BAFTA Scripted Comedy 2020 (nom); A RTS Scripted Comedy 2016 (win); A RTS Scripted Comedy 2017 (nom); A BPG Comedy 2016 (win); B BBC2021 #96; B G100 #34; B G2017 #18; B G2019 #9; B NYT2026 #91 | 8 |
| 14 | Wolf Hall |  | 2015 | BBC Two/One | S1 2015 + The Mirror and the Light 2024 merged; UK/US co (Masterpiece) | A BAFTA Drama Series 2016 (win); A BAFTA Drama Series 2025 (nom) [Wolf Hall: The Mirror and the Light]; A RTS Drama Serial 2016 (nom); A RTS Drama Series 2025 (nom) [The Mirror and the Light]; A BPG Drama Series 2016 (win); A BPG Jury Award 2025 (win) [The Mirror and the Light]; A GG Limited 2016 (win); A Peabody 2015; B G100 #59; B G2024 #6 [The Mirror and the Light]; B Ind2024 #5 [The Mirror and the Light] | 8 |
| 15 | I May Destroy You |  | 2020 | BBC One/HBO | UK/US co (HBO) | A BAFTA Mini-Series 2021 (win); A RTS Mini-Series 2021 (win); A BPG Drama Series 2021 (win); A Emmy Limited 2021 (nom); A Peabody 2020; B BBC2021 #6; B G2020 #1; B NYT2026 #18 | 8 |
| 16 | Blue Lights |  | 2023 | BBC One | Northern Ireland | A BAFTA Drama Series 2025 (win); A BAFTA Drama Series 2026 (nom); A RTS Drama Series 2026 (win); A BPG Drama Series 2026 (win); B G2023 #7; B G2024 #23; B G2025 #5; B RT2025 #3; B Tel2025 #4 | 8 |
| 17 | Derry Girls |  | 2018 | Channel 4 | Northern Ireland | A BAFTA Scripted Comedy 2019 (nom); A BAFTA Scripted Comedy 2020 (nom); A BAFTA Scripted Comedy 2023 (win); A RTS Scripted Comedy 2019 (win); A RTS Scripted Comedy 2020 (nom); A RTS Scripted Comedy 2023 (win); A BPG Comedy 2019 (win); A BPG Comedy 2023 (win); A IntlEmmy Comedy 2023 (win); B G2018 #6; B G2019 #15; B G2022 #9 | 7 |
| 18 | We Are Lady Parts |  | 2021 | Channel 4 | UK/US co (Peacock) | A BAFTA Scripted Comedy 2022 (nom); A RTS Scripted Comedy 2022 (nom); A RTS Scripted Comedy 2025 (nom); B CT10-2024 (agg ~#28); B G2021 #15; B G2024 #22; B THR2024 (Han #2, Fienberg HM); B Vulture2024 (Hadadi #9) | 7 |
| 19 | A Very English Scandal |  | 2018 | BBC One | UK/US co (Amazon) | A BAFTA Mini-Series 2019 (nom); A RTS Mini-Series 2019 (win); A BPG Single Drama/Mini 2019 (win); A GG Limited 2019 (nom); B G100 #76; B G2018 #2 | 6 |
| 20 | Ghosts |  | 2019 | BBC One | (not the US remake) | A BAFTA Scripted Comedy 2021 (nom); A BAFTA Scripted Comedy 2023 (nom); A BPG Comedy 2024 (win); B G2019 #19; B G2020 #10; B G2021 #34; B G2023 #22 | 6 |
| 21 | Small Axe |  | 2020 | BBC One/Amazon | UK/US co (Amazon); anthology of films | A BAFTA Mini-Series 2021 (nom); A RTS Mini-Series 2021 (nom); A GG Limited 2021 (nom); A Peabody 2020; B BBC2021 #51; B G2020 #3 | 6 |
| 22 | Big Boys |  | 2022 | Channel 4 |  | A BAFTA Scripted Comedy 2023 (nom); A BAFTA Scripted Comedy 2024 (nom); A BAFTA Scripted Comedy 2026 (nom); A RTS Scripted Comedy 2023 (nom); A RTS Comedy Drama 2024 (nom); A RTS Comedy Drama 2026 (win); B G2022 #6; B G2024 #21; B G2025 #14; B Ind2025 #2 | 6 |
| 23 | Mr Bates vs The Post Office |  | 2024 | ITV | UK/US co (Masterpiece) | A BAFTA Limited Drama 2025 (win); A RTS Limited Series & Single Drama 2025 (nom); A BPG Jury Prize 2024 (win); A BPG Drama Series 2025 (win); A Peabody 2024; B G2024 #13; B Ind2024 #19 | 6 |
| 24 | A Thousand Blows |  | 2025 | Disney+ | UK-produced Disney+ original | A BAFTA Drama Series 2026 (nom); A IntlEmmy Drama 2026 (nom); B G2025 #35; B RT2025 #5; B Variety2025 (Tinubu #7); B Vulture2025 (other highlights, unranked) | 6 |
| 25 | Top Boy |  | 2011 | Channel 4 → Netflix | Netflix revival 2019–23 | A BAFTA Drama Series 2024 (win); A RTS Drama Series 2023 (nom); A RTS Drama Series 2024 (nom); B G2019 #12; B G2022 #11; B G2023 #8 | 5 |
| 26 | Detectorists |  | 2014 | BBC Four |  | A RTS Scripted Comedy 2019 (nom); A BPG Comedy 2018 (win); B BBC2021 #64; B G100 #38; B G2017 #42 | 5 |
| 27 | Patrick Melrose |  | 2018 | Sky Atlantic/Showtime | UK/US co | A BAFTA Mini-Series 2019 (win); A BPG Multichannel 2019 (win); A Emmy Limited 2018 (nom); B G100 #51; B G2018 #4 | 5 |
| 28 | Stath Lets Flats |  | 2018 | Channel 4 |  | A BAFTA Scripted Comedy 2019 (nom); A BAFTA Scripted Comedy 2020 (win); A BAFTA Scripted Comedy 2022 (nom); A RTS Scripted Comedy 2020 (nom); B G2018 #23; B G2019 #13; B G2021 #11 | 5 |
| 29 | I Hate Suzie |  | 2020 | Sky Atlantic | incl. I Hate Suzie Too (2022) | A BAFTA Drama Series 2021 (nom); A RTS Drama Series 2021 (nom); A BPG Drama Mini-Series 2023 (win) [I Hate Suzie Too]; A IntlEmmy Actress 2023 (nom, Billie Piper) [I Hate Suzie Too]; B G2020 #2 | 5 |
| 30 | Normal People |  | 2020 | BBC Three/Hulu | Irish production (Element Pictures) for BBC/Hulu — origin IE/UK; US file 2b "Ireland/UK" | A BAFTA Mini-Series 2021 (nom); A GG Limited 2021 (nom); B BBC2021 #84=; B G2020 #4; B NYT2026 #49 | 5 |
| 31 | Alma's Not Normal |  | 2021 | BBC Two |  | A BAFTA Scripted Comedy 2022 (nom); A BAFTA Scripted Comedy 2025 (win); A RTS Scripted Comedy 2022 (win); A RTS Comedy Drama 2025 (win); A BPG Comedy 2022 (win); B G2021 #8; B G2024 #7 | 5 |
| 32 | Time |  | 2021 | BBC One | S1 2021 + S2 2023 merged | A BAFTA Mini-Series 2022 (win); A RTS Limited Series 2022 (nom); A BPG Drama Mini-Series 2024 (win); B G2021 #7; B G2023 #23 [series 2] | 5 |
| 33 | Sherwood |  | 2022 | BBC One |  | A BAFTA Drama Series 2023 (nom); A BAFTA Drama Series 2025 (nom); A RTS Drama Series 2023 (win); A BPG Drama Series 2023 (win); B G2022 #2; B G2024 #18 | 5 |
| 34 | One Day |  | 2024 | Netflix | UK-produced (Drama Republic) Netflix original | A BAFTA Limited Drama 2025 (nom); B CT10-2024 (agg ~#20); B G2024 #3; B Variety2024 (Tinubu #6); B Vulture2024 (other highlights) | 5 |
| 35 | Rivals |  | 2024 | Disney+ | UK-produced Disney+ original | A IntlEmmy Drama 2025 (win); B CT10-2024 (agg ~#24); B G2024 #8; B Ind2024 #9; B RT2024 #4 | 5 |
| 36 | The Day of the Jackal |  | 2024 | Sky/Peacock | UK/US co (Peacock); in US file 2b as UK | A GG Drama 2025 (nom); B CT10-2024 (agg ~#33); B G2024 #44; B Ind2024 #10; B Variety2024 (Tinubu #4) | 5 |
| 37 | Amandaland |  | 2025 | BBC One |  | A BAFTA Scripted Comedy 2026 (win); A BPG Comedy 2026 (win); B G2025 #29; B Ind2025 #13; B Tel2025 #3 | 5 |
| 38 | This City Is Ours |  | 2025 | BBC One |  | A BAFTA Drama Series 2026 (nom); A RTS Drama Series 2026 (nom); B G2025 #37; B RT2025 #11; B Tel2025 #7 | 5 |
| 39 | Peep Show |  | 2003 | Channel 4 | classic | A BAFTA Scripted Comedy 2016 (nom); B BBC2021 #42; B G100 #9; B NYT2026 #60 | 4 |
| 40 | Downton Abbey |  | 2010 | ITV | UK/US co (Masterpiece) | A Emmy Drama 2016 (nom); B BBC2021 #36=; B G100 #50; B NYT2026 #52 | 4 |
| 41 | The Trip |  | 2010 | BBC Two → Sky Atlantic | incl. The Trip to Spain (2017) / to Greece (2020); semi-improvised | A BPG Multichannel 2018 (win) [The Trip to Spain]; B G100 #95; B G2017 #17 [The Trip to Spain]; B G2020 #29 [The Trip to Greece] | 4 |
| 42 | This Is England |  | 2010 | Channel 4 | '86/'88/'90 serials (2010–15); film 2006 excluded | A BAFTA Mini-Series 2016 (win) [This Is England '90]; A RTS Drama Serial 2016 (nom) [This Is England '90]; B BBC2021 #52; B G100 #35 | 4 |
| 43 | Unforgotten |  | 2015 | ITV | UK/US co (Masterpiece) | A BAFTA Drama Series 2022 (nom); A RTS Drama Series 2022 (nom); B G2017 #38; B G2021 #31 | 4 |
| 44 | Mum |  | 2016 | BBC Two |  | A BAFTA Scripted Comedy 2019 (nom); A BPG Comedy 2017 (win); B G2018 #32; B G2019 #20 | 4 |
| 45 | The Night Manager |  | 2016 | BBC One/AMC | UK/US co (AMC) | A BPG Drama Series 2017 (win); A Emmy Limited 2016 (nom); A GG Limited 2017 (nom); B G2016 #7 | 4 |
| 46 | The End of the F***ing World |  | 2017 | Channel 4/Netflix | UK/US co (Netflix) | A BAFTA Drama Series 2018 (nom); A BAFTA Drama Series 2020 (win); A RTS Drama Series 2018 (win); A Peabody 2018; B G2019 #28 | 4 |
| 47 | This Country |  | 2017 | BBC Three |  | A BAFTA Scripted Comedy 2018 (win); A BAFTA Scripted Comedy 2021 (nom); A RTS Scripted Comedy 2018 (win); B G2018 #13; B G2020 #8 | 4 |
| 48 | Three Girls |  | 2017 | BBC One |  | A BAFTA Mini-Series 2018 (win); A RTS Mini-Series 2018 (win); A BPG Single Drama/Mini 2018 (win); B G2017 #23 | 4 |
| 49 | Bodyguard |  | 2018 | BBC One |  | A BAFTA Drama Series 2019 (nom); A Emmy Drama 2019 (nom); A GG Drama 2019 (nom); B G2018 #3 | 4 |
| 50 | Save Me |  | 2018 | Sky Atlantic | incl. Save Me Too (2020) | A BAFTA Drama Series 2019 (nom); A BAFTA Drama Series 2021 (win) [Save Me Too]; A RTS Drama Series 2019 (win); A RTS Drama Series 2021 (nom) [Save Me Too]; B G2018 #26; B G2020 #47 [Save Me Too] | 4 |
| 51 | Sex Education |  | 2019 | Netflix | UK-produced (Eleven) Netflix original | A RTS Scripted Comedy 2021 (nom); A IntlEmmy Comedy 2022 (win); B G2019 #14; B G2020 #36 | 4 |
| 52 | The Virtues |  | 2019 | Channel 4 |  | A BAFTA Mini-Series 2020 (nom); A BPG Single Drama/Mini 2020 (win); A SeriesMania Grand Prix 2019 (win); B G2019 #5 | 4 |
| 53 | Help |  | 2021 | Channel 4 | [single] | A BAFTA Single Drama 2022 (nom); A RTS Single Drama 2022 (win); A IntlEmmy TV Movie/Mini 2022 (win); B G2021 #28 [single drama] | 4 |
| 54 | It's a Sin |  | 2021 | Channel 4 | UK/US co (HBO Max) | A BAFTA Mini-Series 2022 (nom); A RTS Limited Series 2022 (win); A BPG Drama Series 2022 (win); B G2021 #1 | 4 |
| 55 | Am I Being Unreasonable? |  | 2022 | BBC One |  | A BAFTA Scripted Comedy 2023 (nom); A RTS Comedy Drama 2023 (nom); B G2022 #35; B G2025 #43 | 4 |
| 56 | The Responder |  | 2022 | BBC One |  | A BAFTA Drama Series 2023 (nom); A RTS Drama Series 2023 (nom); B G2022 #5; B G2024 #17 | 4 |
| 57 | Dreaming Whilst Black |  | 2023 | BBC Three |  | A BAFTA Scripted Comedy 2024 (nom); A RTS Comedy Drama 2026 (nom); B G2023 #18; B G2025 #23 | 4 |
| 58 | Extraordinary |  | 2023 | Disney+ | UK-produced Disney+ original | A BAFTA Scripted Comedy 2024 (nom); A RTS Scripted Comedy 2024 (win); B THR2024 (Han #6); B Vulture2024 (Chaney #7) | 4 |
| 59 | Such Brave Girls |  | 2023 | BBC Three |  | A BAFTA Scripted Comedy 2024 (win); A RTS Scripted Comedy 2024 (nom); A RTS Scripted Comedy 2026 (nom); B G2025 #13; B THR2025 (Fienberg #9) | 4 |
| 60 | The Sixth Commandment |  | 2023 | BBC One |  | A BAFTA Limited Drama 2024 (win); A RTS Limited Series 2024 (win); A IntlEmmy TV Movie/Mini 2024 (nom); B G2023 #9 | 4 |
| 61 | Ludwig |  | 2024 | BBC One |  | A BAFTA Scripted Comedy 2025 (nom); A RTS Comedy Drama 2025 (nom); A IntlEmmy Comedy 2025 (win); A IntlEmmy Actor 2025 (nom, David Mitchell); B G2024 #45 | 4 |
| 62 | Supacell |  | 2024 | Netflix | UK-produced Netflix original | A BAFTA Drama Series 2025 (nom); A RTS Drama Series 2025 (nom); B G2024 #30; B RT2024 #10 | 4 |
| 63 | I Fought the Law |  | 2025 | ITV |  | A BAFTA Limited Drama 2026 (nom); A RTS Limited Series & Single Drama 2026 (nom); A IntlEmmy Actress 2026 (nom, Sheridan Smith); B RT2025 #2 | 4 |
| 64 | What It Feels Like for a Girl |  | 2025 | BBC Three |  | A BAFTA Limited Drama 2026 (nom); A RTS Limited Series & Single Drama 2026 (nom); B G2025 #30; B Ind2025 #12 | 4 |
| 65 | Band of Brothers | 諾曼第大空降 | 2001 | HBO | US/UK co — already written up in US post3 (tw 諾曼第大空降) | B BBC2021 #36=; B G100 #68; B NYT2026 #28 | 3 |
| 66 | The Office (UK) |  | 2001 | BBC Two | classic | B BBC2021 #9; B G100 #6; B NYT2026 #16 | 3 |
| 67 | Doctor Who |  | 2005 | BBC One | revival; 2023– with Disney+ | B G100 #46; B G2017 #24; B G2018 #22 | 3 |
| 68 | The Thick of It |  | 2005 | BBC Four/Two | classic | B BBC2021 #20; B G100 #4; B NYT2026 #63 | 3 |
| 69 | Gavin & Stacey |  | 2007 | BBC Three/One | classic; 2024 Finale special counted | A RTS Scripted Comedy 2025 (nom) [The Finale, special]; A BPG Comedy 2025 (win) [The Finale, special]; B G100 #81 | 3 |
| 70 | Peaky Blinders |  | 2013 | BBC Two/One |  | A BAFTA Drama Series 2018 (win); A RTS Drama Series 2019 (nom); B NYT2026 #43 | 3 |
| 71 | People Just Do Nothing |  | 2014 | BBC Three |  | A BAFTA Scripted Comedy 2016 (nom); A BAFTA Scripted Comedy 2017 (win); A RTS Scripted Comedy 2016 (nom); A RTS Scripted Comedy 2017 (win); A RTS Scripted Comedy 2018 (nom); B G2017 #28 | 3 |
| 72 | Chewing Gum |  | 2015 | E4 |  | A BAFTA Scripted Comedy 2016 (nom); A BAFTA Scripted Comedy 2018 (nom); A RTS Scripted Comedy 2018 (nom); B G2017 #34 | 3 |
| 73 | Peter Kay's Car Share |  | 2015 | BBC One |  | A BAFTA Scripted Comedy 2016 (win); A RTS Scripted Comedy 2016 (nom); A BPG Made for Online 2016 (win) | 3 |
| 74 | Motherland |  | 2016 | BBC Two |  | A BAFTA Scripted Comedy 2022 (win); B G2017 #14; B G2021 #35 | 3 |
| 75 | National Treasure |  | 2016 | Channel 4 | UK/US co (Hulu) | A BAFTA Mini-Series 2017 (win); A RTS Mini-Series 2017 (win); A Peabody 2016 | 3 |
| 76 | The State |  | 2017 | Channel 4 |  | A BAFTA Mini-Series 2018 (nom); A RTS Mini-Series 2018 (nom); B G2017 #35 | 3 |
| 77 | In My Skin |  | 2018 | BBC Three |  | A BAFTA Drama Series 2022 (win); A RTS Drama Series 2021 (win); A RTS Drama Series 2022 (win); B G2020 #45 | 3 |
| 78 | The Cry |  | 2018 | BBC One |  | A RTS Mini-Series 2019 (nom); A IntlEmmy Actress 2019 (nom, Jenna Coleman); B G2018 #31 | 3 |
| 79 | Gentleman Jack |  | 2019 | BBC One | UK/US co (HBO) | A BAFTA Drama Series 2020 (nom); A RTS Drama Series 2020 (win); B G2019 #31 | 3 |
| 80 | Adult Material |  | 2020 | Channel 4 |  | A BAFTA Mini-Series 2021 (nom); A RTS Mini-Series 2021 (nom); B G2020 #15 | 3 |
| 81 | Stephen |  | 2021 | ITV |  | A BAFTA Mini-Series 2022 (nom); A RTS Limited Series 2022 (nom); B G2018 #42 [Stephen: The Murder That Changed a Nation] | 3 |
| 82 | Vigil |  | 2021 | BBC One |  | A BAFTA Drama Series 2022 (nom); A IntlEmmy Drama 2022 (win); B G2021 #23 | 3 |
| 83 | Bad Sisters |  | 2022 | Apple TV+ | Irish-set; co-pro (Merman UK / ABC Signature US) — origin borderline UK/IE/US | A BAFTA Drama Series 2023 (win); B G2022 #20; B RT2024 #3 | 3 |
| 84 | Life and Death in the Warehouse |  | 2022 | BBC Three | [single] | A BAFTA Single Drama 2023 (nom); A RTS Single Drama 2023 (win); A IntlEmmy TV Movie/Mini 2023 (nom) | 3 |
| 85 | The Gold |  | 2023 | BBC One |  | A BAFTA Drama Series 2024 (nom); A RTS Drama Series 2024 (nom); B G2023 #37 | 3 |
| 86 | Lost Boys and Fairies |  | 2024 | BBC One | Wales | A BAFTA Limited Drama 2025 (nom); A IntlEmmy TV Movie/Mini 2025 (win); B G2024 #14 | 3 |
| 87 | Mr Loverman |  | 2024 | BBC One |  | B G2024 #20; B Ind2024 #6; B THR2025 (Han #9) | 3 |
| 88 | Code of Silence |  | 2025 | ITV |  | A BAFTA Drama Series 2026 (win); A RTS Drama Series 2026 (nom); B RT2025 #10 | 3 |
| 89 | Dept. Q |  | 2025 | Netflix | UK-produced (Left Bank) Netflix original | B CT10-2025 (agg #17); B G2025 #38; B RT2025 #7 | 3 |
| 90 | How Are You? It's Alan (Partridge) |  | 2025 | BBC One |  | A BAFTA Scripted Comedy 2026 (nom); A RTS Scripted Comedy 2026 (nom); B G2025 #8 | 3 |
| 91 | Trespasses |  | 2025 | Channel 4 |  | A BAFTA Limited Drama 2026 (nom); B G2025 #25; B RT2025 #24 | 3 |
| 92 | Sherlock |  | 2010 | BBC One | classic; UK/US co (Masterpiece) | B BBC2021 #25; B G100 #60 | 2 |
| 93 | Utopia |  | 2013 | Channel 4 | classic | B BBC2021 #74; B G100 #55 | 2 |
| 94 | Cyberbully |  | 2015 | Channel 4 | [single] | A BAFTA Single Drama 2016 (nom); A RTS Single Drama 2016 (nom) | 2 |
| 95 | Doctor Foster |  | 2015 | BBC One |  | A BAFTA Mini-Series 2016 (nom); B G2017 #25 | 2 |
| 96 | Humans |  | 2015 | Channel 4 | UK/US co (AMC) | A BAFTA Drama Series 2016 (nom); A RTS Drama Series 2016 (nom) | 2 |
| 97 | London Spy |  | 2015 | BBC Two | UK/US co (BBC America) | A BAFTA Mini-Series 2016 (nom); A RTS Mini-Series 2017 (nom) | 2 |
| 98 | No Offence |  | 2015 | Channel 4 |  | A BAFTA Drama Series 2016 (nom); A RTS Drama Series 2016 (win) | 2 |
| 99 | Damilola, Our Loved Boy |  | 2016 | BBC One | [single] | A BAFTA Single Drama 2017 (win); A RTS Single Drama 2018 (nom) | 2 |
| 100 | Murdered by My Father |  | 2016 | BBC Three | [single] | A BAFTA Single Drama 2017 (nom); A RTS Single Drama 2017 (win) | 2 |
| 101 | Reg |  | 2016 | BBC One | [single] | A RTS Single Drama 2017 (nom); A IntlEmmy TV Movie/Mini 2017 (nom) | 2 |
| 102 | The Durrells |  | 2016 | ITV | UK/US co (Masterpiece) | A BAFTA Drama Series 2017 (nom); A RTS Drama Series 2017 (nom) | 2 |
| 103 | The Witness for the Prosecution |  | 2016 | BBC One | two-part | A BAFTA Mini-Series 2017 (nom); A BPG Single Drama 2017 (win) | 2 |
| 104 | King Charles III |  | 2017 | BBC Two | [single] | A BAFTA Single Drama 2018 (nom); A RTS Single Drama 2018 (nom) | 2 |
| 105 | Murdered for Being Different |  | 2017 | BBC Three | [single] | A BAFTA Single Drama 2018 (win); A RTS Single Drama 2018 (win) | 2 |
| 106 | Informer |  | 2018 | BBC One |  | A BAFTA Drama Series 2019 (nom); B G2018 #43 | 2 |
| 107 | Killed by My Debt |  | 2018 | BBC Three | [single] | A BAFTA Single Drama 2019 (win); A RTS Single Drama 2019 (win) | 2 |
| 108 | Kiri |  | 2018 | Channel 4 |  | A BAFTA Mini-Series 2019 (nom); B G2018 #33 | 2 |
| 109 | Sally4Ever |  | 2018 | Sky Atlantic | UK/US co (HBO) | A BAFTA Scripted Comedy 2019 (win); B G2018 #24 | 2 |
| 110 | There She Goes |  | 2018 | BBC Four/Two |  | A RTS Comedy Drama 2024 (nom); A IntlEmmy Drama 2021 (nom); A IntlEmmy Actress 2024 (nom, Jessica Hynes) | 2 |
| 111 | Back to Life |  | 2019 | BBC Three |  | B G2019 #18; B G2021 #18 | 2 |
| 112 | Brassic |  | 2019 | Sky One/Sky Max |  | A BAFTA Scripted Comedy 2025 (nom); A RTS Scripted Comedy 2021 (nom); A RTS Comedy Drama 2023 (win) | 2 |
| 113 | Brexit: The Uncivil War |  | 2019 | Channel 4 | [single] UK/US co (HBO) | A BAFTA Single Drama 2020 (nom); A RTS Single Drama 2020 (nom) | 2 |
| 114 | Elizabeth Is Missing |  | 2019 | BBC One | [single] | A BAFTA Single Drama 2020 (nom); A RTS Single Drama 2021 (win) | 2 |
| 115 | Guilt |  | 2019 | BBC Scotland/BBC Two |  | B G2019 #46; B G2021 #29 | 2 |
| 116 | Manhunt |  | 2019 | ITV | incl. Manhunt: The Night Stalker (2021) | A BAFTA Drama Series 2022 (nom) [Manhunt: The Night Stalker]; A RTS Drama Series 2022 (nom) [Manhunt: The Night Stalker] | 2 |
| 117 | Responsible Child |  | 2019 | BBC Two | [single] | A BAFTA Single Drama 2020 (nom); A IntlEmmy TV Movie/Mini 2020 (win) | 2 |
| 118 | The Capture |  | 2019 | BBC One |  | A RTS Drama Series 2020 (nom); B G2019 #37 | 2 |
| 119 | The Left Behind |  | 2019 | BBC Three | [single] | A BAFTA Single Drama 2020 (win); A RTS Single Drama 2020 (win) | 2 |
| 120 | This Way Up |  | 2019 | Channel 4 |  | B G2019 #32; B G2021 #17 | 2 |
| 121 | Years and Years |  | 2019 | BBC One/HBO | UK/US co (HBO) | A RTS Mini-Series 2020 (nom); B G2019 #4 | 2 |
| 122 | Anthony |  | 2020 | BBC One | [single] | A BAFTA Single Drama 2021 (nom); A RTS Single Drama 2021 (nom) | 2 |
| 123 | Des |  | 2020 | ITV |  | A IntlEmmy TV Movie/Mini 2021 (nom); B G2020 #18 | 2 |
| 124 | Feel Good |  | 2020 | Channel 4/Netflix | UK/US co (Netflix) | B G2020 #16; B G2021 #6 | 2 |
| 125 | Gangs of London |  | 2020 | Sky Atlantic | UK/US co (AMC+) | A BAFTA Drama Series 2021 (nom); B G2020 #34 | 2 |
| 126 | Quiz |  | 2020 | ITV | UK/US co (AMC) | A BPG Drama Mini-Series 2021 (win); B G2020 #6 | 2 |
| 127 | Sitting in Limbo |  | 2020 | BBC One | [single] | A BAFTA Single Drama 2021 (win); A RTS Single Drama 2021 (nom) | 2 |
| 128 | The Great |  | 2020 | Hulu | US/UK co — in US file 2a as US/UK co | A GG Comedy 2021/2022 (nom); B G2022 #32 | 2 |
| 129 | Death of England: Face to Face |  | 2021 | Sky Arts | [single] | A BAFTA Single Drama 2022 (nom); A RTS Single Drama 2022 (nom) | 2 |
| 130 | Starstruck |  | 2021 | BBC Three/HBO Max | NZ creator; UK-produced (Avalon) UK/US co | B G2021 #9; B G2023 #33 | 2 |
| 131 | Together |  | 2021 | BBC Two | [single] | A BAFTA Single Drama 2022 (win); B G2021 #46 [single drama] | 2 |
| 132 | Anne |  | 2022 | ITV |  | A RTS Limited Series 2023 (nom); B G2022 #30 | 2 |
| 133 | Cheaters |  | 2022 | BBC One/Three | short-form | A RTS Comedy Drama 2023 (nom); B G2022 #38 | 2 |
| 134 | Chloe |  | 2022 | BBC One | UK/US co (Amazon) | A RTS Limited Series 2023 (nom); B G2022 #50 | 2 |
| 135 | Here We Go |  | 2022 | BBC One |  | A RTS Scripted Comedy 2026 (nom); B Ind2025 #8 | 2 |
| 136 | Mood |  | 2022 | BBC Three |  | A BAFTA Mini-Series 2023 (win); A RTS Limited Series 2023 (win) | 2 |
| 137 | Somewhere Boy |  | 2022 | Channel 4 |  | A BAFTA Drama Series 2023 (nom); B G2022 #18 | 2 |
| 138 | This Is Going to Hurt |  | 2022 | BBC One/AMC+ | UK/US co | A BAFTA Mini-Series 2023 (nom); B G2022 #10 | 2 |
| 139 | Best Interests |  | 2023 | BBC One |  | A BAFTA Limited Drama 2024 (nom); A RTS Limited Series 2024 (nom) | 2 |
| 140 | Black Ops |  | 2023 | BBC One |  | A RTS Scripted Comedy 2024 (nom); B G2023 #38 | 2 |
| 141 | Boiling Point |  | 2023 | BBC One |  | A RTS Limited Series 2024 (nom) [BBC series]; B G2023 #24 | 2 |
| 142 | The Change |  | 2023 | Channel 4 |  | B G2023 #46; B G2025 #33 | 2 |
| 143 | The Long Shadow |  | 2023 | ITV1 |  | A BAFTA Limited Drama 2024 (nom); B G2023 #34 | 2 |
| 144 | Things You Should Have Done |  | 2024 | BBC Three |  | A BAFTA Scripted Comedy 2026 (nom); A RTS Scripted Comedy 2025 (win); A RTS Scripted Comedy 2026 (win) | 2 |
| 145 | Down Cemetery Road |  | 2025 | Apple TV | UK-produced Apple original | B Ind2025 #17; B RT2025 #6 | 2 |
| 146 | Prisoner 951 |  | 2025 | BBC One |  | A IntlEmmy TV Movie/Mini 2026 (nom); B RT2025 #8 | 2 |
| 147 | Riot Women |  | 2025 | BBC One |  | B G2025 #22; B Ind2025 #5 | 2 |
| 148 | Unforgivable |  | 2025 | BBC Two | [single] | A IntlEmmy Actor 2026 (nom, Bobby Schofield); B RT2025 #16 [single drama] | 2 |
| 149 | Spaced |  | 1999 | Channel 4 | classic | B G100 #29 | 1 |
| 150 | Black Books |  | 2000 | Channel 4 | classic | B G100 #53 | 1 |
| 151 | Brass Eye |  | 2001 | Channel 4 | [special: Paedogeddon, satire] classic | B G100 #37 [Paedogeddon special] | 1 |
| 152 | State of Play |  | 2003 | BBC One | classic | B G100 #61 | 1 |
| 153 | Garth Marenghi's Darkplace |  | 2004 | Channel 4 | classic | B G100 #92 | 1 |
| 154 | Nighty Night |  | 2004 | BBC Three | classic | B G100 #16 | 1 |
| 155 | Shameless |  | 2004 | Channel 4 | classic (UK original) | B G100 #70 | 1 |
| 156 | The Mighty Boosh |  | 2004 | BBC Three | classic | B G100 #98 | 1 |
| 157 | Nathan Barley |  | 2005 | Channel 4 | classic | B G100 #47 | 1 |
| 158 | Life on Mars |  | 2006 | BBC One | classic | B G100 #99 | 1 |
| 159 | Skins |  | 2007 | E4 | classic | B G100 #94 | 1 |
| 160 | The Inbetweeners |  | 2008 | E4 | classic | B G100 #74 | 1 |
| 161 | Red Riding |  | 2009 | Channel 4 | classic (trilogy of TV films) | B G100 #26 | 1 |
| 162 | Luther |  | 2010 | BBC One | classic | B BBC2021 #95 | 1 |
| 163 | Fresh Meat |  | 2011 | Channel 4 | classic | B G100 #86 | 1 |
| 164 | The Shadow Line |  | 2011 | BBC Two | classic | B G100 #97 | 1 |
| 165 | Broadchurch |  | 2013 | ITV |  | B G2017 #26 | 1 |
| 166 | Count Arthur Strong |  | 2013 | BBC Two/One |  | B G2017 #33 | 1 |
| 167 | The Lost Honour of Christopher Jefferies |  | 2014 | ITV |  | A RTS Drama Serial 2016 (win) | 1 |
| 168 | An Inspector Calls |  | 2015 | BBC One | [single] | A BPG Single Drama 2016 (win) | 1 |
| 169 | Capital |  | 2015 | BBC One |  | A IntlEmmy TV Movie/Mini 2016 (win) | 1 |
| 170 | Coalition |  | 2015 | Channel 4 | [single] | A RTS Single Drama 2016 (win) | 1 |
| 171 | Don't Take My Baby |  | 2015 | BBC Three | [single] | A BAFTA Single Drama 2016 (win) | 1 |
| 172 | Hoff the Record |  | 2015 | Dave |  | A IntlEmmy Comedy 2016 (win) | 1 |
| 173 | Roald Dahl's Esio Trot |  | 2015 | BBC One | [single] | A IntlEmmy Actress 2016 (nom, Judi Dench) | 1 |
| 174 | The C Word |  | 2015 | BBC One | [single] | A BAFTA Single Drama 2016 (nom) | 1 |
| 175 | The Enfield Haunting |  | 2015 | Sky Living |  | A BAFTA Mini-Series 2016 (nom) | 1 |
| 176 | The Go-Between |  | 2015 | BBC One | [single] | A BAFTA Single Drama 2016 (nom) | 1 |
| 177 | The Last Kingdom |  | 2015 | BBC Two/Netflix | UK/US co (BBC America→Netflix) | A RTS Drama Series 2016 (nom) | 1 |
| 178 | The Last Panthers |  | 2015 | Sky Atlantic | UK/France co (Canal+) | A BAFTA Drama Series 2016 (nom) | 1 |
| 179 | A Midsummer Night's Dream |  | 2016 | BBC One | [single] | A RTS Single Drama 2017 (nom) | 1 |
| 180 | Aberfan: The Green Hollow |  | 2016 | BBC One | [single] | A BAFTA Single Drama 2017 (nom) | 1 |
| 181 | Alan Partridge's Scissored Isle |  | 2016 | BBC Two | [special, mockumentary] | A IntlEmmy Comedy 2017 (win) [mockumentary special] | 1 |
| 182 | Camping |  | 2016 | Sky Atlantic |  | A BAFTA Scripted Comedy 2017 (nom) | 1 |
| 183 | Flowers |  | 2016 | Channel 4 |  | A BAFTA Scripted Comedy 2017 (nom) | 1 |
| 184 | NW |  | 2016 | BBC Two | [single] | A BAFTA Single Drama 2017 (nom) | 1 |
| 185 | Pls Like |  | 2016 | BBC Three |  | B G2017 #19 | 1 |
| 186 | The Hollow Crown |  | 2016 | BBC Two | The Wars of the Roses | A BAFTA Mini-Series 2017 (nom) [The Hollow Crown: The Wars of the Roses] | 1 |
| 187 | The Secret |  | 2016 | ITV |  | A BAFTA Mini-Series 2017 (nom) | 1 |
| 188 | The Windsors |  | 2016 | Channel 4 |  | A RTS Scripted Comedy 2017 (nom) | 1 |
| 189 | Thirteen |  | 2016 | BBC Three |  | A RTS Mini-Series 2017 (nom) | 1 |
| 190 | War & Peace |  | 2016 | BBC One | UK/US co (Weinstein/A&E) | A BAFTA Drama Series 2017 (nom) | 1 |
| 191 | Ackley Bridge |  | 2017 | Channel 4 |  | A RTS Drama Series 2018 (nom); A RTS Drama Series 2020 (nom) | 1 |
| 192 | Against the Law |  | 2017 | BBC Two | [single] | A BAFTA Single Drama 2018 (nom) | 1 |
| 193 | Apple Tree Yard |  | 2017 | BBC One |  | A IntlEmmy Actress 2018 (nom, Emily Watson) | 1 |
| 194 | Back |  | 2017 | Channel 4 |  | B G2017 #49 | 1 |
| 195 | Born to Kill |  | 2017 | Channel 4 |  | A RTS Mini-Series 2018 (nom) | 1 |
| 196 | Broken |  | 2017 | BBC One |  | B G2017 #15 | 1 |
| 197 | Howards End |  | 2017 | BBC One | UK/US co (Starz) | A BAFTA Mini-Series 2018 (nom) | 1 |
| 198 | Man Like Mobeen |  | 2017 | BBC Three |  | A BAFTA Scripted Comedy 2021 (nom) | 1 |
| 199 | Man in an Orange Shirt |  | 2017 | BBC Two |  | A IntlEmmy TV Movie/Mini 2018 (win) | 1 |
| 200 | Taboo |  | 2017 | BBC One/FX | UK/US co (FX) | B G2017 #31 | 1 |
| 201 | The Moorside |  | 2017 | BBC One |  | A BAFTA Mini-Series 2018 (nom) | 1 |
| 202 | Timewasters |  | 2017 | ITV2 |  | A BAFTA Scripted Comedy 2018 (nom) | 1 |
| 203 | Urban Myths |  | 2017 | Sky Arts | anthology shorts | A IntlEmmy Drama 2018 (nom) | 1 |
| 204 | Black Earth Rising |  | 2018 | BBC Two | UK/US co (Netflix) | B G2018 #8 | 1 |
| 205 | Butterfly |  | 2018 | ITV |  | A RTS Mini-Series 2019 (nom) | 1 |
| 206 | Care |  | 2018 | BBC One | [single] | A BAFTA Single Drama 2019 (nom) | 1 |
| 207 | Come Home |  | 2018 | BBC One |  | A IntlEmmy Actor 2019 (nom, Christopher Eccleston) | 1 |
| 208 | Cunk on Britain |  | 2018 | BBC Two | [mockumentary] | B G2018 #30 [mockumentary] | 1 |
| 209 | Doing Money |  | 2018 | BBC Two | [single] | A RTS Single Drama 2020 (nom) | 1 |
| 210 | Famalam |  | 2018 | BBC Three | sketch | A RTS Scripted Comedy 2019 (nom) | 1 |
| 211 | McMafia |  | 2018 | BBC One | UK/US co (AMC) | A IntlEmmy Drama 2019 (win) | 1 |
| 212 | Mother's Day |  | 2018 | BBC Two | [single] | A RTS Single Drama 2019 (nom) | 1 |
| 213 | Mrs Wilson |  | 2018 | BBC One |  | A BAFTA Mini-Series 2019 (nom) | 1 |
| 214 | Ordeal by Innocence |  | 2018 | BBC One |  | B G2018 #48 | 1 |
| 215 | The Bisexual |  | 2018 | Channel 4 | UK/US co (Hulu) | B G2018 #17 | 1 |
| 216 | The Little Drummer Girl |  | 2018 | BBC One/AMC | UK/US co (AMC) | B G2018 #35 | 1 |
| 217 | The Long Song |  | 2018 | BBC One |  | A RTS Mini-Series 2020 (win) | 1 |
| 218 | The Young Offenders |  | 2018 | BBC Three/RTÉ | Irish co (RTÉ) — origin IE/UK | A RTS Scripted Comedy 2021 (win) | 1 |
| 219 | Through the Gates |  | 2018 | Channel 4 | [single, On the Edge] | A BAFTA Single Drama 2019 (nom) | 1 |
| 220 | A Confession |  | 2019 | ITV |  | A BAFTA Mini-Series 2020 (nom) | 1 |
| 221 | Criminal: UK |  | 2019 | Netflix | UK-produced Netflix original | A IntlEmmy Drama 2020 (nom) | 1 |
| 222 | Don't Forget the Driver |  | 2019 | BBC Two |  | B G2019 #35 | 1 |
| 223 | Giri/Haji |  | 2019 | BBC Two | UK/US co (Netflix) | A BAFTA Drama Series 2020 (nom) | 1 |
| 224 | His Dark Materials |  | 2019 | BBC One/HBO | UK/US co (HBO) | B G2019 #24 | 1 |
| 225 | I Am... |  | 2019 | Channel 4 | anthology of single dramas (I Am... Victoria / Ruth) | A BAFTA Single Drama 2022 (nom) [I Am... Victoria]; A BAFTA Single Drama 2023 (win) [I Am... Ruth] | 1 |
| 226 | Ladhood |  | 2019 | BBC Three |  | B G2021 #50 | 1 |
| 227 | State of the Union |  | 2019 | BBC Two/SundanceTV | short-form; UK/US co | B G2019 #27 | 1 |
| 228 | The Victim |  | 2019 | BBC One |  | A BAFTA Mini-Series 2020 (nom) | 1 |
| 229 | This Time with Alan Partridge |  | 2019 | BBC One |  | B G2019 #8 | 1 |
| 230 | World on Fire |  | 2019 | BBC One | UK/US co (Masterpiece) | B G2019 #49 | 1 |
| 231 | Antiviral Wipe |  | 2020 | BBC Two | [special, satire/mockumentary — borderline scripted] | B G2020 #38 [Charlie Brooker satire] | 1 |
| 232 | BBW |  | 2020 | Channel 4 | [single, On the Edge strand] | A BAFTA Single Drama 2021 (nom) | 1 |
| 233 | Dracula |  | 2020 | BBC One/Netflix | UK/US co (Netflix) | B G2020 #25 | 1 |
| 234 | Staged |  | 2020 | BBC One |  | A BPG Comedy 2021 (win) | 1 |
| 235 | The Salisbury Poisonings |  | 2020 | BBC One |  | B G2020 #50 | 1 |
| 236 | The Third Day |  | 2020 | Sky Atlantic/HBO | UK/US co (HBO) | B G2020 #43 | 1 |
| 237 | The Windermere Children |  | 2020 | BBC Two | [single] | A BAFTA Single Drama 2021 (nom) | 1 |
| 238 | Us |  | 2020 | BBC One |  | B G2020 #46 | 1 |
| 239 | A Very British Scandal |  | 2021 | BBC One | UK/US co (Amazon) | A BPG Drama Mini-Series 2022 (win) | 1 |
| 240 | Bloods |  | 2021 | Sky Comedy |  | A RTS Scripted Comedy 2022 (nom) | 1 |
| 241 | Landscapers |  | 2021 | Sky Atlantic | UK/US co (HBO) | A BAFTA Mini-Series 2022 (nom) | 1 |
| 242 | Romeo and Juliet |  | 2021 | Sky Arts | [single, filmed theatre] | A RTS Single Drama 2022 (nom) | 1 |
| 243 | Showtrial |  | 2021 | BBC One |  | A IntlEmmy Actress 2022 (nom, Céline Buckens) | 1 |
| 244 | The Cleaner |  | 2021 | BBC One |  | B G2021 #32 | 1 |
| 245 | The North Water |  | 2021 | BBC Two/AMC+ | UK/US co | B G2021 #48 | 1 |
| 246 | The Outlaws |  | 2021 | BBC One/Prime Video | UK/US co (Amazon) | B G2022 #42 | 1 |
| 247 | The Pursuit of Love |  | 2021 | BBC One/Prime Video | UK/US co (Amazon) | B G2021 #44 | 1 |
| 248 | A Spy Among Friends |  | 2022 | ITVX | UK/US co (MGM+) | A BAFTA Mini-Series 2023 (nom) | 1 |
| 249 | Cunk on Earth |  | 2022 | BBC Two/Netflix | [mockumentary] | A RTS Scripted Comedy 2023 (nom) | 1 |
| 250 | Don't Hug Me I'm Scared |  | 2022 | Channel 4 | puppet (live-action/mixed) comedy — check if treated as animation | B G2022 #31 | 1 |
| 251 | Ellie & Natasia |  | 2022 | BBC Three | sketch | B G2022 #48 [sketch] | 1 |
| 252 | Heartstopper |  | 2022 | Netflix | UK-produced Netflix original | B G2022 #28 | 1 |
| 253 | SAS: Rogue Heroes |  | 2022 | BBC One | UK/US co (MGM+/Epix) | B G2022 #46 | 1 |
| 254 | The Devil's Hour |  | 2022 | Prime Video | UK-produced (Hartswood) Amazon original | A IntlEmmy Drama 2023 (nom) | 1 |
| 255 | The Dry |  | 2022 | BritBox/RTÉ | Irish production — origin IE, flag | B G2024 #46 | 1 |
| 256 | The English |  | 2022 | BBC Two/Prime Video | UK/US co (Amazon) | B G2022 #45 | 1 |
| 257 | The Thief, His Wife and the Canoe |  | 2022 | ITV |  | A BAFTA Mini-Series 2023 (nom) | 1 |
| 258 | The Tourist |  | 2022 | BBC One | UK/AU co (Stan); Australia-set | B G2022 #24 | 1 |
| 259 | The Walk-In |  | 2022 | ITV |  | B G2022 #43 | 1 |
| 260 | Then Barbara Met Alan |  | 2022 | BBC Two | [single] | A RTS Single Drama 2023 (nom) | 1 |
| 261 | Boat Story |  | 2023 | BBC One |  | B G2023 #45 | 1 |
| 262 | Champion |  | 2023 | BBC One |  | B G2023 #41 | 1 |
| 263 | Consent |  | 2023 | Channel 4 | [single] | A RTS Single Drama 2024 (nom) | 1 |
| 264 | Hijack |  | 2023 | Apple TV+ | UK-produced Apple original | B G2023 #29 | 1 |
| 265 | Juice |  | 2023 | BBC Three |  | A RTS Comedy Drama 2024 (win); A RTS Comedy Drama 2026 (nom) | 1 |
| 266 | Maryland |  | 2023 | ITV |  | B G2022 #40 | 1 |
| 267 | Men Up |  | 2023 | BBC One | [single] | A RTS Single Drama 2024 (nom) | 1 |
| 268 | Partygate |  | 2023 | Channel 4 | [single, drama-doc] | A RTS Single Drama 2024 (win) | 1 |
| 269 | Rain Dogs |  | 2023 | BBC One | UK/US co (HBO) | B G2023 #50 | 1 |
| 270 | The Gallows Pole |  | 2023 | BBC Two |  | B G2023 #32 | 1 |
| 271 | Boarders |  | 2024 | BBC Three |  | A RTS Comedy Drama 2025 (nom) | 1 |
| 272 | Breathtaking |  | 2024 | ITV1 |  | A RTS Limited Series & Single Drama 2025 (nom) | 1 |
| 273 | Criminal Record |  | 2024 | Apple TV+ | UK-produced Apple original | B Variety2024 (Tinubu #7) | 1 |
| 274 | G'wed |  | 2024 | ITV2 |  | A BAFTA Scripted Comedy 2025 (nom) | 1 |
| 275 | Joan |  | 2024 | ITV |  | B Variety2024 (Tinubu #8) | 1 |
| 276 | Kaos |  | 2024 | Netflix | UK-produced Netflix original | B G2024 #34 | 1 |
| 277 | The Gentlemen |  | 2024 | Netflix | UK-produced Netflix original | A GG Comedy 2025 (nom) | 1 |
| 278 | This Town |  | 2024 | BBC One | (wiki RTS row lists Netflix — verify) | A RTS Limited Series & Single Drama 2025 (win) | 1 |
| 279 | Until I Kill You |  | 2024 | ITV |  | B G2024 #26 | 1 |
| 280 | We Might Regret This |  | 2024 | BBC Three |  | B Ind2024 #4 | 1 |
| 281 | Bookish |  | 2025 | U&Alibi |  | B RT2025 #22 | 1 |
| 282 | Brian and Maggie |  | 2025 | Channel 4 |  | B Tel2025 #10 | 1 |
| 283 | Death Valley |  | 2025 | BBC One |  | B RT2025 #9 | 1 |
| 284 | Get Millie Black |  | 2025 | Channel 4 | UK/US co (HBO) | A RTS Limited Series & Single Drama 2026 (nom) | 1 |
| 285 | House of Guinness |  | 2025 | Netflix | UK-produced (Kudos) Netflix original, Ireland-set | B RT2025 #15 | 1 |
| 286 | Just Act Normal |  | 2025 | BBC Three |  | B G2025 #20 | 1 |
| 287 | Man vs Baby |  | 2025 | Netflix | UK-produced Netflix original | A IntlEmmy Comedy 2026 (nom) | 1 |
| 288 | Shifty |  | 2025 | BBC Two |  | B G2025 #19 | 1 |
| 289 | Suspect: The Shooting of Jean Charles de Menezes |  | 2025 | Disney+ | UK-produced Disney+ original | B RT2025 #25 | 1 |
| 290 | The Death of Bunny Munro |  | 2025 | Sky Atlantic |  | B Ind2025 #9 | 1 |
| 291 | The Girlfriend |  | 2025 | Prime Video | UK-produced Amazon original | A GG Limited 2026 (nom) | 1 |


Notes on specific rows:
- **RTS In My Skin**: en.wikipedia lists *In My Skin* as Drama Series winner in both the 2021 and 2022 blocks — verify against rts.org.uk before quoting either.
- **This Town** (RTS 2025 Limited Series & Single Drama winner): the wiki row says "(Netflix)"; the show is generally known as BBC One — verify.
- **Black Mirror** counts include Channel 4 era rows (RTS 2016 "White Christmas") and Netflix-era rows; Emmy TV Movie wins (San Junipero 2017, USS Callister 2018, Bandersnatch 2019 — general knowledge) are **not** in the counted data because that category was not read.
- **Bad Sisters / Normal People / The Young Offenders / The Dry / House of Guinness**: Irish setting and/or Irish production partners → decide editorially whether they count as 英劇. The Dry is an Irish (RTÉ/BritBox) production and is kept only because Guardian 2024 lists it; consider moving to 2b.
- **Killing Eve**: made by UK Sid Gentle Films for BBC America; BPG and Peabody credit BBC America; the US round classed it as UK.
- **Adolescence**: Warp Films + Matriarch (UK) with Plan B (US) for Netflix; every award body treated it as British (BAFTA, RTS, BPG).
- **Antiviral Wipe / Cunk on Britain / Cunk on Earth / Alan Partridge's Scissored Isle / Brass Eye (Paedogeddon)**: scripted satire/mockumentary specials — keep or drop.
- **Don't Hug Me I'm Scared**: puppet series (live-action puppetry with stop-motion/animated segments) — borderline vs the animation exclusion.
- **Wolf Hall** row merges two separate productions ten years apart.

### 2b. Found in sources but excluded

| Title | Why excluded | Where it appeared |
|---|---|---|
| The House (Netflix) | stop-motion animation anthology | BAFTA Single Drama 2023 nom; RTS Single Drama 2023 nom |
| Wallace and Gromit: Vengeance Most Fowl | animated film (BBC One/Netflix) | BPG Best Single Drama/Mini-Series 2025 (win) |
| Bluey | animation, Australian-led (Ludo/ABC with BBC Studios) | Peabody 2023 |
| Andor | US (Lucasfilm/Disney+), UK-shot; already in US post1 | Guardian 2022 #29, 2025 #27 |
| Succession | US (HBO), British creator | Guardian 2018 #5, 2019 #1, 2021 #4, 2023 #2; G100 #62 |
| Shōgun; Ripley; Mr & Mrs Smith; Masters of the Air; Say Nothing (FX, Northern Ireland-set); Mo; Death by Lightning; Smoke; Ted Lasso (UK-set); The Penguin; Nobody Wants This; Hacks; The Bear; Severance; Pluribus; The White Lotus; Dying for Sex; The Studio; The Chair Company; Alien: Earth etc. | US productions | Guardian 2021–2025; Independent 2024/2025; Telegraph 2025; Radio Times 2024/2025 |
| The Great | US-led (Hulu) per US file; kept in 2a with flag because GG noms + Guardian 2022 #32 — decide editorially | US file 2a; Guardian 2022 |
| Top of the Lake: China Girl | Australia/NZ/UK co (US file: non-US, Australia-led) | Guardian 2017 #16; GG Limited 2018 nom |
| The Newsreader; After the Party (NZ); Colin from Accounts; Apple Cider Vinegar; Deadloch | Australian / NZ productions | Guardian 2023–2025; Radio Times 2025; Intl Emmy 2024 |
| Lupin | French (Netflix), British co-creator George Kay | Guardian 2021 #45; Intl Emmy 2022 nom |
| My Brilliant Friend; Mussolini: Son of the Century (Sky Studios co); The Lying Lives of Adults | Italian productions | Guardian 2020/2023/2025; Peabody 2025 (Mussolini) |
| Call My Agent!; Spiral; Borgen; The Bridge; The Killing | French / Danish / Swedish | Guardian 2021; G100 |
| Squid Game; Hellbound | Korean | Guardian 2021/2025 |
| The Traitors; The Celebrity Traitors; Squid Game: The Challenge; Last One Laughing UK; Gogglebox; The Great British Bake Off; Strictly Come Dancing; Big Brother; I'm a Celebrity...; Love Island; Race Across the World; Mortimer & Whitehouse: Gone Fishing; Clarkson's Farm; The Assembly; Married at First Sight (UK/Australia) | reality / entertainment | Guardian; Telegraph 2025 #1; Independent; BPG Entertainment; RTS |
| Planet Earth II/III; Blue Planet II; Frozen Planet II; Seven Worlds, One Planet; HyperNormalisation; The Power of Nightmares; Once Upon a Time in Iraq; Once Upon a Time in Northern Ireland; Louis Theroux: The Settlers; Russell Brand: In Plain Sight; Undercover: Exposing the Far Right; Gaza: Doctors Under Attack; The Last Musician of Auschwitz; Unforgotten: The Bradford City Fire; Mr Scorsese; Everybody in the Place; Leaving Neverland; 63 Up / Up series; Blair and Brown; The Rise of the Murdoch Dynasty; Grenfell; For Sama; Boybands Forever; Freddie Flintoff: Field of Dreams; Chris Packham: Asperger's and Me; The Real Mo Farah; Mariupol: The People's Story; The Beatles: Get Back | documentaries / factual | Guardian; G100; BPG documentary categories; RTS; Peabody; Telegraph 2025 |
| The Hunt for a Killer | not verified whether drama or documentary — not counted | Guardian 2021 #41 |
| Stewart Lee: Content Provider; Bo Burnham: Inside | stand-up / comedy entertainment | Guardian 2018 #50, 2021 #40 |
| EastEnders, Casualty, Coronation Street, Emmerdale, Hollyoaks, Holby City, Waterloo Road | soaps / continuing drama — RTS "Soap and Continuing Drama" category **not extracted** (rows seen only) | RTS 2016–2026 |
| Exposure (ITV) / Dispatches / Frontline items | current-affairs documentaries | Peabody |

### 2c. Individual-only citations (not counted)

`BPG-indiv` (performer/writer/breakthrough prizes): Doctor Foster (Suranne Jones 2016); Poldark / And Then There Were None (Aidan Turner 2016); National Treasure (Robbie Coltrane 2017); Line of Duty / The Durrells / The Missing (Keeley Hawes 2017); Fleabag (writer 2017); Eric, Ernie and Me / Apple Tree Yard / Catastrophe / Unforgotten (Mark Bonnar 2018); The Crown (Claire Foy 2018); Line of Duty (writer 2018); A Very English Scandal (actor + writer 2019); Killing Eve (Jodie Comer 2019); The Virtues / Line of Duty / A Christmas Carol (Stephen Graham 2020); Elizabeth Is Missing (Glenda Jackson 2020); Chernobyl (writer 2020); Sex Education (Ncuti Gatwa 2020); Des / Staged (David Tennant 2021); I May Destroy You (actress + writer 2021); The Crown (Emma Corrin 2021); Help / Time (Stephen Graham 2022); A Very British Scandal (Claire Foy 2022); It's a Sin (writer 2022); Starstruck (Rose Matafeo 2022); This Is Going to Hurt (actor + actress 2023); Derry Girls (writer 2023); Big Boys (Jack Rooke 2023); Happy Valley (actress + writer 2024); Slow Horses (Gary Oldman 2024); Murder Is Easy (David Jonsson 2024); Rivals (actor + breakthrough 2025); Baby Reindeer (Jessica Gunning 2025); Mr Bates (writer 2025); Adolescence / A Thousand Blows (actor + actress 2026), Adolescence / Toxic Town / The Hack (Jack Thorne writer 2026), Adolescence / Film Club (Owen Cooper 2026).
`RTS-indiv` 2026 (not counted): Unforgivable (lead actor + supporting actress), Prisoner 951 (lead actress), Adolescence (writer, supporting actor, breakthrough), Amandaland (comedy performance), How Are You? It's Alan (Partridge) (comedy performance), Such Brave Girls (comedy writer); nominees incl. House of Guinness, A Thousand Blows, Code of Silence, Get Millie Black, Toxic Town, Slow Horses, Dept. Q, The Gold, Transaction, Changing Ends, Riot Women. RTS 2016–2025 individual categories not extracted.

## 3. Could not access / caveats

- **toolDegradation**: (1) Groundlane `web_fetch` / `web_extract` / `web_search` was primary and handled en.wikipedia (`action=raw`), the Guardian, Independent, Radio Times and rts.org.uk search. Groundlane search repeatedly reported `tavily/exa/brave/you/parallel unavailable` and fell back to keenable / browserbase / serpapi. Groundlane fetch of broadcastingpressguild.org returned a 202 / 250-byte bot page, and telegraph.co.uk returned a 1 KB stub. (2) Exa `web_fetch_exa` read BPG 2025 but failed on BPG 2026 (`CRAWL_UNKNOWN_ERROR`); Exa search used once to locate BPG year pages (highlights not counted). (3) jina `read_url` read BPG 2016–2024 + 2026, RTS 2026 and Telegraph 2025 (jina 2017 timed out once, succeeded on retry). Tavily not needed; Firecrawl not used; terminal curl not used.
- **RTS wiki truncated**: only ~100 KB of the 215 KB wikitext came back; 2016–2025 blocks were present, earlier years partially. Positional assignment of the 2020/2021 blocks should be spot-checked (esp. In My Skin 2021/2022, Gentleman Jack 2020).
- **Guardian 2016**: only the top 10 recovered; ranks 11–50 missing (likely more UK titles: e.g. Fleabag-era comedies, The Night Manager is #7).
- **Radio Times 2024**: only 10-1; parts 50-11 not read. Radio Times comedy lists not read for any year.
- **Not checked at all**: The Times, Empire, Telegraph 2016–2024, Independent 2016–2023, Time, Rolling Stone, NYT critics' year-end lists, Metacritic. B coverage is therefore Guardian-heavy (10 of 23 B keys) and skewed to 2024–2025 for the other UK papers.
- **Primetime Emmy / GG** UK rows are second-hand from the US file (series categories only; no Emmy TV Movie, no acting).
- **Peabody** extraction is keyword-based; a UK show credited only to a US streamer (e.g. Apple/See-Saw) could be missed.
- **Series Mania / Canneseries**: only the top prize read.
- **International Emmy 2026**: ceremony 23 Nov 2026; wiki rows not yet marked with winners — all 2026 UK rows tagged `nom`.
- **First-air years, the origin/co-production column and all Taiwanese titles except Chernobyl / Band of Brothers are unsourced.**
- Snippets were never counted as placements.
