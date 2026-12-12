---
title: "Beck's Tube Map: A Map People Like Is Not the Same as a Map That Works — 18,894 London Journeys, Expert Ratings, and Redesigns in New York, Seoul, Hong Kong and Taipei"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, user-research, history, taiwan]
lang: en
series:
  name: "Infographic Design"
  order: 100
tldr: "In 18,894 London Underground journeys, how long a route looked on the Tube map influenced passengers' route choice about twice as much as actual travel time, even for daily riders. Separate experiments found that the ratings people give transit maps do not match how fast they plan journeys with them, and self-described experts rate no better. To know whether a graphic works, have people use it for a task; asking whether they like it is not enough."
description: "A reading guide to Harry Beck's 1933 London Underground map: how he straightened lines and enlarged the centre; how Guo (2011) used 1998–2005 London Underground journey data to measure the effect of map distance on route choice; how Roberts' experiments found that ratings do not track performance and that self-described experts rate like everyone else; what the archives say about why Vignelli's New York map was dropped; Seoul's 2023 redesign, Hong Kong's 2026 MTR screens, Taipei's two line-numbering changes; and how to run a small usability test before you change a graphic."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-beck-tube-map)

In 1931, Harry Beck, an engineering draughtsman, sketched a new map of the London Underground. Every line ran horizontally, vertically or at 45 degrees. The centre was enlarged and the suburbs compressed. Every street was removed; only the Thames stayed. The map was issued as a pocket map in January 1933. For nearly a century since, London's Tube map has kept his rules, and the official map still carries the line "This design is an evolution of the original design conceived in 1931 by Harry Beck" ([TfL Corporate Archives research guide](https://tfl.gov.uk/api/document/researchguide24harrybeck.pdf?id=b93d0139-ded9-427b-b45c-74ac12fc04a6&type=document)). Today [most large metro systems draw their official maps the same way](https://repository.essex.ac.uk/37720/), Taipei's included.

Almost everyone praises this map. But "everyone says it's good" and "passengers make the right choice with it" are two different claims. This guide reads two bodies of research. The first is Zhan Guo's 2011 paper, which used real London Underground journey data to measure how lengths on the map change which route passengers take. The second is more than a decade of experiments by Maxwell Roberts: the scores people give transit maps do not match how well they use them, and self-described experts are no different. Then it looks at how New York, Seoul, Hong Kong and Taipei later changed their maps.

By the end you should be able to do two things. When you see a graphic that is not drawn to scale (a route map, a flowchart, a timeline), check whether its distortions could steer readers to the wrong choice. And when someone says "this graphic looks great, it's really clear", know that one test is still missing.

## What Beck changed: draw the connections, not the geography

Before Beck, the Underground map sat on top of geography. Central stations were crammed together, suburban lines stretched out, and passengers struggled to see where to change. TfL's archives describe his idea this way: "Unlike his contemporaries, he emphasised the connections on the network rather than its geography."

Researchers later treated four of his techniques as the standard toolkit of a schematic map (as summarised by [Roberts 2023](https://repository.essex.ac.uk/37720/)):

- **Variable scale**: enlarge the dense centre, compress the sparse suburbs.
- **Omit surface detail**: no streets, just the river.
- **Straighten lines**: only horizontals, verticals and 45-degree diagonals, which researchers call "octolinear".
- **Move stations locally**: to straighten a line, stations can shift relative to each other, sometimes even swapping north–south or east–west.

Guo's paper gives an example: between Paddington and Notting Hill Gate, the map runs east–west while the track actually runs north–south. By his estimate, where stations sit relative to each other on the map explains only about 4% of the variation in their real geographic positions ([Guo 2011](https://doi.org/10.1016/j.tra.2011.04.001)). In other words, you can tell almost nothing about real distances from distances on the map.

The Publicity Department first rejected Beck's design: 45- and 90-degree angles were thought too revolutionary for the public to understand. Nearly a year later, with no alternative, it agreed to a trial print. Beck was paid 10 guineas for the whole design. The [London Transport Museum](https://www.ltmuseum.co.uk/collections/collections-online/maps/item/1999-321) holds the first pocket edition from January 1933. Beck kept updating the map as a freelancer; the last poster version he drew was published in 1959. The arrangement then ended abruptly, another designer took over, and he never got the job back.

## How the map is celebrated

In Britain the map is close to a national symbol. Guo notes that in a 2006 televised poll of the best-known British design icons it came second, and that it appeared on the city's logo during London's bid for the 2012 Olympics. He calls it "a masterpiece of the map design". The usual reason given is that it shows only what passengers need: underground, nobody needs to know which street they are passing beneath.

Half of that story is right: passengers really don't need the streets. The other half went unchecked: do passengers treat lengths on the map as real distances?

## Guo 2011: map distance mattered about twice as much as travel time

Guo was at New York University at the time; the study was funded by TfL through the MIT–TfL Research Initiative. He used TfL's Rolling Origin and Destination Survey (RODS), run between 1998 and 2005. The survey recorded each journey's entry, transfer and exit stations, more than 250,000 trips in all.

### How he measured it

He first took each link's actual travel time from TfL's network model: in-vehicle time, walking in and out of stations, waiting, and transfer walking. Then he measured, link by link in Photoshop, how long the same stretch was on the official map. He kept origin–destination pairs with at least two plausible routes, dropping paths that were rarely used, involved more than two transfers, or carried no more than a tenth of the pair's trips. That left 2,240 origin–destination pairs and 18,894 journeys.

He then fitted two route-choice models (multinomial logit, which predicts which route a passenger picks from each route's attributes): one with actual times only, one that added map distance. Adding map distance raised the model's explanatory power (higher means it better predicts the routes passengers actually took) only slightly, from 0.579 to 0.604. The bigger finding is that the influence of in-vehicle time fell by about 70%. Much of what had looked like an effect of travel time was really an effect of the map.

### What he found

He compared the two with "elasticities": if a factor changes by 1%, by how many percent does the chance of choosing that route change? Map distance had an elasticity of −0.0416; actual travel time, −0.0194. Guo's conclusion: "the tube map was about two times more influential than the actual travel time on a passenger's path choice."

As an example: draw a route 10% longer on the map and its chance of being chosen drops by about 0.4%; of 100 passengers who would have taken it, fewer than one switches. That is small on its own; what matters is the ratio. The same 10% lengthening has about twice the effect when it happens on the map as when it happens in real travel time.

The regulars are the striking part. For passengers who rode at least five days a week, the map's influence fell only slightly; the ratio was still 1.69, so the map still outweighed their own experience. For first-time riders the ratio barely moved.

How interchanges are drawn mattered too. Where the same two lines meet at two stations, one drawn as a single dot and the other as two dots joined by a link, passengers treat the linked one as the harder change. Guo estimates that because Victoria is drawn as a single dot, looking easier than it is, it may attract about 960 extra transfers on a typical weekday. When Guo was writing, Victoria routinely closed its gates to manage platform overcrowding.

### How far it goes

These are observational data, not an experiment, and the alternative routes were generated by rules rather than reported by passengers. Guo also warns that London is unusual. Its map has barely changed for decades, its streets are no grid, and the map shows only a river, so passengers have little else to check against; other cities may show smaller effects. Later, a small study in Japan tried a similar question with Tokyo's subway map. At the University of Tsukuba, [Ogushi and Kim (2012)](https://www.jstage.jst.go.jp/article/jssd/59/0/59_92/_pdf) asked 20 students to pick the fastest route for 23 station pairs on Tokyo's official subway map. For Ginza to Mita, 90% chose the route that looked shorter on the map but was longer in reality. A small sample, pointing the same way as London.

## Roberts: ratings don't track performance, and experts are no exception

Guo's data show that route choice tracks lengths on the map, and strongly; they are observational, not experimental, but the direction is clear. The next question is how to tell which map is better. The cheapest answer is to ask people. Maxwell Roberts, a psychologist at the University of Essex, has spent over a decade testing that answer, and his conclusion is that asking people is unreliable.

### Earlier work: the more usable map didn't get better ratings

In his 2023 paper Roberts summarises his own earlier studies. He drew a curvilinear Paris Métro map and compared it with the official octolinear one on journeys needing two changes; with the curved map, planning was up to 50% faster. Yet participants rated the two maps no differently, and when asked to choose, were slightly less likely to pick the curved one. In another study of prototype maps for London's Docklands Light Railway (DLR), the highest-rated design produced the most journey-planning errors.

His summary is a "persistent failure to find any correlation" between subjective ratings and objective performance. People favour designs that are harder for them to use and reject designs that are easier. It isn't peculiar to transit maps: Hegarty and colleagues found the same gap with weather maps in 2009.

### 2023: self-described experts rate like everyone else

If ordinary users' ratings can't be trusted, what about experts? [Roberts 2023](https://doi.org/10.1080/00087041.2023.2246742) (The Cartographic Journal) re-analysed an online survey of 649 people. They rated nine London Underground maps he had drawn, crossing three line rules (octolinear, multilinear, curvilinear) with three priorities (simplest lines, most geographically faithful, deliberately convoluted), each as "easy to use / neutral / hard to use".

Who counted as an expert? Anyone who said yes to either "Have you read books or articles on map design by Maxwell Roberts?" or "Does your profession involve graphic design, information design, or public transport information?" That gave 274 experts.

Both groups ranked the maps in exactly the same order. The share rating octolinear maps easy to use was 63% among experts and 65% among non-experts. In both groups, fewer than three in ten people rated consistently enough to show a fixed design preference (for example, rating every octolinear map easy to use). Among those who did, experts were slightly less likely to hold a theory already refuted by experiments (such as "octolinear is always best"), but the difference was not statistically significant (meaning a gap that small could easily vanish with a different sample). In Roberts' words, the differences were "at best, marginal", and the evidence is "insufficient to give special credence en masse to the judgements of people categorized as potential experts."

### How far it goes

Keep three limits in mind together:

- **Expertise was self-reported**, via two yes/no questions. The finding is that people who *describe themselves* as knowledgeable rate no better; it doesn't automatically extend to trained, formal reviewers.
- **Participants came through the author's own map newsletter**; 541 of the 649 were men, skewed towards map enthusiasts. Roberts cites another, lab-recruited sample of his with similar results.
- **The "ratings don't track performance" evidence comes from his earlier studies**; this paper itself only compares two groups' ratings. Most of the maps tested, including the better-performing curvilinear ones, were drawn by Roberts himself.

### 2025: eighteen thousand likes online, beaten in the lab

Roberts' latest work tests concentric-circle maps, where lines are drawn as rings and straight spokes. A London concentric-circles map he drew collected about 18,000 likes on X in August 2024. But in his experiment with Berlin maps, the circles version lost to the octolinear version on both planning speed and ratings. A 2025 follow-up switched to choosing between two pre-drawn routes; choice times didn't differ, yet ratings still favoured the octolinear map, and only about one in five of 60 participants preferred the circles. Roberts suggests the difficulty lies in coming up with routes yourself: on the circles map, every option looks roundabout. In his [overview](https://tubemapcentral.com/writing/academicfiles/Roberts_circlesoverview_SMW2025_2025.pdf) he writes that the public's positive reactions "are not valid criteria from the point of view of assessing usability."

Likes measure first impressions. Roberts' suggestion is that people find such maps striking at first glance and only turn against them after trying to plan journeys.

## New York: a withdrawn classic, and not because it ignored geography

The most cited counter-example is Massimo Vignelli's 1972 New York subway map. It used the same horizontals, verticals and 45-degree lines, drew Central Park as a square, and was replaced by a geographic map in 1979. The usual story: "New Yorkers couldn't read it, so it was dropped." Even Guo's paper repeats it, saying the 1972 map was abandoned because of too much distortion.

Peter Lloyd of the University of Kent spent years, starting in 2003, going through transit-agency archives and interviewing the people involved. His [2018 paper](https://www.cs.kent.ac.uk/projects/metromap/papers/Diagrams2018-paper104.pdf) tells a different story:

- In April 1974, the Metropolitan Transportation Authority (MTA) chairman who had championed the map was replaced by a Macy's marketing executive.
- The new chairman set up a marketing department, which in 1975 formed a Subway Map Committee to produce a map that would lure more riders; in Lloyd's words, "subway maps had become primarily a marketing tool."
- John Tauranac, who chaired the committee, already wanted a geographic map. It came out in June 1979.

Lloyd concludes: "There is no grand narrative… Each change was made by individuals either to solve pragmatic problems or to express personal preferences." The archives do not support the idea that diagrams don't suit New York.

In 2011, the MTA brought back a Vignelli-style diagram for weekend service changes. The reason was practical: with each route drawn separately, a suspended route can simply be greyed out, while the geographic map merges routes into shared trunk lines and has to list changes station by station in text. Change the task, and the verdict on the same drawing style changes with it.

## Seoul, Hong Kong, Taipei: what was tested before the change

Three Asian cities have recently changed their metro maps or line labels, which makes a useful check on whether anyone tested before changing.

**Seoul 2023: tested, but with incomplete numbers.** In December 2023, Seoul [announced the final design of its first metro map redesign in 40 years](https://mediahub.seoul.go.kr/archives/2009879): octolinear lines, Line 2 drawn as a circle, "traffic-light" interchange markers listing each line's colour, and geographic features such as the Han River and airports. The city says eye-tracking tests with domestic and foreign users in their twenties and thirties cut station-finding time "by up to about 55%" ([Seoul design policy page](https://news.seoul.go.kr/culture/archives/522224)). It has not published the sample size, tasks or comparison; "up to" means the best result, not the average, so treat it as the agency's own claim. The city also calls octolinear "the international standard", while Roberts' experiments show octolinear is not necessarily the most usable.

**Hong Kong 2026: launched without visible testing, seen reverting three months later.** From late June 2026, the MTR switched some trains' dynamic route displays to show only the current line. Passengers complained that they couldn't see interchanges with other lines or tell which direction they were heading at stops, and that they had to look up the full map on their phones before boarding ([unwire.hk, 30 June 2026](https://unwire.hk/2026/06/30/mtr-dynamic-route-map-controversy/life-tech/smartcity/), in Chinese). In September, passengers photographed Kwun Tong line screens showing the whole line and interchange branches again ([unwire.hk, 11 September 2026](https://unwire.hk/2026/09/11/mtr-route-map-restored/life-tech/smartcity/), in Chinese). Both reports are based on passengers' Threads posts; we found no public MTR statement. The new screens got worse at the task passengers need most, deciding where to change, and that failure was visible without any rating survey.

**Taipei 2014–2017: changed twice in two years, after asking for opinions rather than testing use.** Taipei Metro station codes, made of a line-colour abbreviation plus a number, existed from the planning stage but were only used for engineering; in the early years trains ran across lines of different colours, so the codes weren't shown to the public ([Department of Rapid Transit Systems engineering handbook](https://ebook.dorts.gov.taipei/ebook/no2/files/basic-html/page109.html), in Chinese).

- In November 2014, when the Songshan Line opened, the five lines were numbered 1 to 5 in order of opening, and more than 15,000 signs were replaced ([Taipei Metro press release, reposted by the Ministry of Transportation](https://168.motc.gov.tw/theme/news/post/1906121101012), in Chinese).
- In April 2016, Taipei Metro announced a switch to colour initials plus station numbers, so Xindian became G01. The basis was opinions collected on a city online forum from November 2015 to January 2016, of which about 54% favoured adding station codes ([Taipei City Government news](https://english.tfam.gov.taipei/News_Content.aspx?n=C70A8C69F16C23CF&s=E5B8868538274E2E&sms=DFFA119D1FD5602C)).
- Having just paid for number signage two years earlier, the city now budgeted about NT$30 million, and online critics called it a waste ([Liberty Times, 14 April 2016](https://news.ltn.com.tw/news/local/paper/979073), in Chinese). In May 2017, before the Universiade, about 25,000 signs across the network were updated ([Taipei Metro policy report](https://www-ws.gov.taipei/Download.ashx?n=Nzk3MTcxMTI4NzEucGRm&u=LzAwMS9VcGxvYWQvNDA1L3JlbGZpbGUvMjAxODYvNzM1MzkwMC83OTcxNzExMjg3MS5wZGY%3D), in Chinese).

In the public record for both changes, we found no before-and-after usability test, such as asking foreign visitors to find stations and transfers with old and new labels and comparing time and errors. An opinion forum answers "do you approve?", not "can you find your way with it?"

Taipei's route map itself has been tested by researchers. At National Taipei University of Technology, [Zheng and Liu (2021)](https://www.mdpi.com/2220-9964/10/8/569) redrew the Taipei Metro map in three versions (hybrid, conventional octolinear, all-curve) and gave each of 30 participants one map. Route-planning performance differed only slightly across the three, but the hybrid version with a perfectly circular loop line received the highest subjective ratings. With only 10 people per map, treat it as a pointer rather than a conclusion; still, it shows once more that the best-liked version is not necessarily the one that works best.

## Why liking and working come apart

Putting the cases side by side:

| Case | What was measured | Result |
|---|---|---|
| London, Beck's map (Guo 2011) | Route choice in real journeys | Map length about twice as influential as travel time |
| Paris, DLR (Roberts' earlier work) | Planning time, errors, plus ratings | The more usable map wasn't rated higher; the top-rated map had the most errors |
| Nine London maps (Roberts 2023) | Ratings by self-described experts and others | Both groups ranked identically |
| Berlin concentric circles (Roberts 2025) | Planning and choice times, ratings | Popular online, lost in the lab |
| New York, Vignelli | No usability test | Dropped after a change of management, not a test result |
| Seoul 2023 | Eye tracking | Only the best figure published |
| Hong Kong 2026 | No public test | Passenger complaints, seen reverting about three months later |
| Taipei 2016 | Opinion forum | No usability test found |

Roberts' explanation: without clear feedback on performance, people rate by surface features (colours, how tidy the lines look) and by expectations ("a metro map should be octolinear"). A tidy map gives you the impression you can use it, but "feeling I can use it" and "choosing the right route" are driven by different things. Experts are no exception: Roberts argues that since designers disagree even on basic layout, schematic map design does not yet have a body of experimentally validated shared knowledge that experts could judge by.

This doesn't make ratings useless. Roberts also notes that a map passengers reject has failed however usable it is, so collect ratings, but don't let them replace a usability test.

This also answers the question running through the series: whether an infographic is good depends on what readers do with it. [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en) separates "clicked" from "understood"; Beck's map goes a step further and shows that even "looks clear" can come apart from "used correctly". The third question in [How Much Should You Trust "Research Shows"?](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en), whether a study measured understanding or preference, gets its fullest answer in transit-map research.

The same applies to AI reviewers. [Split Design Judgment into Four Kinds](/posts/design/2026-12-10-infographic-four-kinds-of-judgment-en) notes that a VLM scoring a whole graphic from 1 to 5 agrees poorly with people; and even if it agreed, it would be matching people's *ratings*, which Roberts' work shows do not stand in for usability. To accept a graphic, someone eventually has to use it for a task.

## Before you change a graphic, run a small usability test

Two checks before you change a graphic:

1. **For anything not drawn to scale, check where the distortion leads people.** Beyond metro maps, readers may also take literally the size of boxes in a flowchart, the spacing of events on a timeline, or how close components sit in an architecture diagram. List the decisions readers will make with the graphic, and check whether any length, size or distance on it runs opposite to reality. Guo's interchange example is a reminder: draw the same thing as one dot or as two dots with a link, and readers will judge it easier or harder.
2. **"Everyone says it looks good" is one kind of data; test use separately.** Ratings, likes, a manager's nod, a self-described expert's approval: none of them measures whether readers get things right when they use it.

Something you can do tonight: take a graphic you are revising and write three tasks with right answers (for example, "where's the fastest change from A to B?" or "which step takes longest?"). Find six people who haven't seen it; give three the new version and three the old one. Record how long each takes and whether they get it right. Only then show everyone both versions and ask which they prefer. If the favourite version produced more wrong answers, put both results in your change notes so the people deciding see more than a vote.

## Self-check

**Scenario 1:** You are drawing a service architecture diagram for an internal system. To keep the layout tidy, you put the two services that call each other most at opposite ends, joined by a long, winding line. A colleague says it's "very clear".

<details>
<summary>Suggested answer</summary>

"Very clear" is a rating, not a usage result. Readers may read distance on the diagram as closeness of relationship or cost of the call, the way London passengers read map distance as travel time. Ask two or three people unfamiliar with the system "which two services exchange the most traffic?" and see whether they get it wrong. If they do, draw those two services closer or label the line with call volume.

</details>

**Scenario 2:** Your manager says: "The design team voted, 80% picked version B of the homepage infographic, so we're going with B."

<details>
<summary>Suggested answer</summary>

A vote measures preference, and Roberts' research shows preference often fails to track performance, even among people who say they know design. Keep the vote, but also split a few target readers into two groups, one using A and one using B, and have them complete the same two or three tasks (find a figure, state the conclusion). Compare accuracy and time. If B also works better, use it with confidence; if not, hand both results to your manager to decide.

</details>

**Scenario 3:** Your slide says: "New York returned to a geographic subway map in 1979, proving diagrams don't suit grid cities."

<details>
<summary>Suggested answer</summary>

That's the popular story. Lloyd's work in the MTA archives found the change began when a marketing executive became MTA chairman and a map committee was formed whose chair already wanted a geographic map; no usability test showed diagrams didn't suit New York. In 2011 the MTA returned to a Vignelli-style diagram for service-change notices because the task had changed. Before citing a withdrawn graphic as proof of design failure, find out who withdrew it and why.

</details>

## References

- Guo, Z. (2011). [Mind the map! The impact of transit maps on path choice in public transit](https://doi.org/10.1016/j.tra.2011.04.001). *Transportation Research Part A*, 45(7), 625–639. [Author's preprint](https://wagner.nyu.edu/files/faculty/publications/Mind_the_Map_Guo_Zhan_2010.pdf)
- Roberts, M. J. (2023). [Objective and Subjective Methods for Evaluating the Usability of Schematic Maps: The Case Against Informal Expert Assessments](https://doi.org/10.1080/00087041.2023.2246742). *The Cartographic Journal*. [Full text, Essex repository](https://repository.essex.ac.uk/37720/)
- Roberts, M. J., Ng, D., & Baruela, C. (2025). [Using Forced-Journey Choice Methodology to Investigate the Usability of Octolinear Versus Concentric Circles Transit Maps](https://tubemapcentral.com/writing/academicfiles/Roberts_etal_route-choice_SMW2025_2025.pdf). Schematic Mapping Workshop 2025.
- Roberts, M. J. (2025). [Concentric Circles Maps Twelve Years On](https://tubemapcentral.com/writing/academicfiles/Roberts_circlesoverview_SMW2025_2025.pdf). Schematic Mapping Workshop 2025.
- Lloyd, P. B. (2018). [Diagrammatic Maps of the New York Subway: an Historical Perspective](https://www.cs.kent.ac.uk/projects/metromap/papers/Diagrams2018-paper104.pdf). Diagrams 2018.
- Ogushi, T., & Kim, S. (2012). [The Influence of Transit Maps on Path Selection: A Study of the Tokyo Subway Map](https://www.jstage.jst.go.jp/article/jssd/59/0/59_92/_pdf). Japanese Society for the Science of Design, 59 (in Japanese).
- Zheng, M.-C., & Liu, Y.-W. (2021). [Effect of Compositions of MRT System Route Maps on Cognitive Mapping](https://www.mdpi.com/2220-9964/10/8/569). *ISPRS International Journal of Geo-Information*, 10(8), 569.
- TfL Corporate Archives. [Research Guide No 24: Harry Beck](https://tfl.gov.uk/api/document/researchguide24harrybeck.pdf?id=b93d0139-ded9-427b-b45c-74ac12fc04a6&type=document) (2024).
- TfL. [FOI-2341-1617: List of pocket tube maps](https://tfl.gov.uk/corporate/transparency/freedom-of-information/foi-request-detail?referenceId=FOI-2341-1617) (2017).
- London Transport Museum. [Pocket Underground map, by Henry C Beck, January 1933](https://www.ltmuseum.co.uk/collections/collections-online/maps/item/1999-321).
- Seoul Metropolitan Government. [Final design of the Seoul subway map, changed for the first time in 40 years](https://mediahub.seoul.go.kr/archives/2009879) (December 2023, in Korean); [Seoul subway map design development](https://news.seoul.go.kr/culture/archives/522224) (revised October 2026, in Korean).
- unwire.hk. [MTR's new in-train electronic route map draws criticism](https://unwire.hk/2026/06/30/mtr-dynamic-route-map-controversy/life-tech/smartcity/) (30 June 2026, in Chinese); [MTR electronic route map quietly reverts](https://unwire.hk/2026/09/11/mtr-route-map-restored/life-tech/smartcity/) (11 September 2026, in Chinese).
- Taipei Rapid Transit Corporation. [Largest signage update since opening: 15,000+ signs](https://168.motc.gov.tw/theme/news/post/1906121101012) (24 November 2014, reposted by the Ministry of Transportation, in Chinese).
- Taipei City Government. [TRTC Unveils Adjustments in Labeling of MRT Stations](https://english.tfam.gov.taipei/News_Content.aspx?n=C70A8C69F16C23CF&s=E5B8868538274E2E&sms=DFFA119D1FD5602C) (12 April 2016).
- Liberty Times. [Taipei Metro to spend NT$30 million on English line labels, draws criticism](https://news.ltn.com.tw/news/local/paper/979073) (14 April 2016, in Chinese).
- Taipei City Government (Taipei Rapid Transit Corporation). [Policy report, data to 31 August 2017](https://www-ws.gov.taipei/Download.ashx?n=Nzk3MTcxMTI4NzEucGRm&u=LzAwMS9VcGxvYWQvNDA1L3JlbGZpbGUvMjAxODYvNzM1MzkwMC83OTcxNzExMjg3MS5wZGY%3D) (in Chinese).
- Department of Rapid Transit Systems, Taipei City Government. [MRT Engineering Series 2: Station Planning and Design Practice, p. 109](https://ebook.dorts.gov.taipei/ebook/no2/files/basic-html/page109.html) (in Chinese).
