---
title: "The Hurricane Cone and Taiwan's Typhoon Track Map: Official Graphics Misread for Twenty Years"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, probability, user-research, taiwan]
lang: en
series:
  name: "Infographic Design"
  order: 48
tldr: "The US hurricane cone and Taiwan's typhoon track potential map both show where the storm's center has roughly a 70% chance of going, not how big the storm is. In a 2019 survey of 2,847 Florida residents, 48% believed areas outside the cone would not be damaged. Explanatory text on the graphic does not stop the misreading; only in 2026 did the US officially paint inland warnings over the cone. Before you draw any range, write down the decision your reader has to make, then test your chart with questions like 'is it safe outside the cone?'"
description: "A reading guide to the US National Hurricane Center's forecast cone (in use since 2002) and Taiwan's Central Weather Administration typhoon track potential map: how the cone is built, Hurricane Charley in 2004 and the 'skinny black line', the three misreadings measured by Ruginski 2016 and Evans 2022, the 2019 hand-altered forecast map, the 2024–2026 redesign that puts warnings over the cone and what it still leaves unsolved, and Taiwan's 2024 'the red circle is not the storm' explainer. It ends with a checklist to run before you draw any range."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-hurricane-cone-typhoon)

On September 12, 2024, with Typhoon Bebinca still out at sea, Taiwan's Central Weather Administration (CWA) published an explainer first. The red circle on its track potential map [is not the storm's wind field, and the yellow shading is not the area of damaging winds](https://news.ltn.com.tw/news/life/breakingnews/4798290) (in Chinese). The white dashed line is not the path the typhoon will definitely take. People in Taiwan see this map every summer, and every year the agency has to explain it again.

Across the Pacific, the US National Hurricane Center (NHC) has published its "forecast cone", better known as the cone of uncertainty, since 2002. Most hurricane graphics on TV, websites and phone apps are built on top of it. In 2019 a University of Miami team surveyed 2,847 Florida residents, and [48% believed areas outside the cone would not be damaged](https://journals.ametsoc.org/view/journals/bams/103/10/BAMS-D-21-0250.1.xml).

Both graphics are drawn correctly. The agencies document exactly how the range is computed and what it means. The trouble is with how readers read them. How the cone is built, how it has been misread for twenty years, and what the 2024–2026 US redesign changed and still left unsolved are what make this classic worth reading closely. You'll come away with one habit: before you draw any range, interval or shaded band, write down the decision your reader will make with it, then test the chart with a question like "is it safe outside the cone?"

## What the graphic actually shows

![NHC's current five-day forecast cone example: a white cone extends forward from the hurricane's current position, with red, pink, blue and yellow hurricane and tropical storm watch and warning areas painted over land, and a note at the top saying the cone shows the probable path of the storm center, not the size of the storm](https://www.nhc.noaa.gov/images/cone_5day_with_ww.png)

*NHC's current example cone graphic. Source: [NHC](https://www.nhc.noaa.gov/aboutnhcgraphics.shtml).*

Here is how the cone is made. At 12, 24, 36 and so on out to 120 hours along the forecast track, NHC places an invisible circle centered on the forecast position for that hour, then connects the outer edges of neighboring circles to enclose a cone-shaped area. Each circle's radius is the distance within which [two-thirds of official track forecast errors over the past five years fell](https://www.nhc.noaa.gov/aboutcone.shtml). In other words, the ratio is counted one forecast hour at a time: in past forecasts, at a given forecast hour, the hurricane's center fell inside that hour's circle about two times out of three. The third time it fell outside.

That definition has three consequences most readers never learn:

1. **The cone only tracks the center.** A hurricane can be hundreds of kilometers across, and NHC notes that its effects [can span many hundreds of miles from the center](https://www.nhc.noaa.gov/aboutnhcgraphics.shtml). Areas outside the cone still get strong wind and flooding.
2. **The cone widens because the forecast gets less certain.** Taking this year's Atlantic cone as an example, the five-day circle has a radius of about 370 km, eight times the half-day circle. What grows is the uncertainty, not the hurricane.
3. **Within a season, every hurricane gets the same circle size at the same forecast hour.** The radii come from past error statistics and ignore how big or strong this particular storm is.

Taiwan's track potential map follows the same logic. The CWA uses [the 70th percentile of its official track errors over the past five years as the radius](https://www.cwa.gov.tw/V8/C/K/Encyclopedia/typhoon/typhoon-90.txt) (in Chinese), producing the area the typhoon's center has roughly a 70% chance of passing through in the next five days. The official text says plainly that it is "not the size of the typhoon's storm area". The agency's [product guide](https://www.cwa.gov.tw/V8/assets/pdf/know/typhoon/TY_NEWS_QA_ZHTW.pdf) (in Chinese) adds that because of its shape, people call it the "ice-cream cone map".

The graphic answers a forecaster's question: "Where might the center go next?" The reader is asking something else: "Will my home get hit?" Nearly twenty years of misreading start from the gap between those two questions.

## Hurricane Charley, 2004, and the skinny black line

The cone [first appeared on NHC graphics in 2002](https://climatecommunication.yale.edu/app/uploads/2016/02/2007_05_Misinterpretations-of-the-%E2%80%9CCone-of-Uncertainty%E2%80%9D-in-Florida.pdf), with a forecast track line running down the middle. The next year it was extended to day five, with the later part drawn as a hatched area. Back then the radius was the average error over the previous ten years. Only from 2007 did NHC [switch to the 67th percentile of five years of errors](https://www.weather.gov/media/notification/pdf_2026/pns26-22_proposedchanges_TC_conegraphics.pdf), today's "two-thirds".

The first big failure came with Hurricane Charley in August 2004. Kenneth Broad and colleagues at the University of Miami pulled together interviews, newspaper coverage and public comments from that season. For more than a day of forecasts, the line in the middle of the cone pointed at Tampa Bay. Only on the afternoon of landfall did it shift south to Charlotte County. Less than two hours later, Charley came ashore at Punta Gorda as a Category 4 hurricane. Many people in the county had not evacuated.

NHC director Max Mayfield said afterward that the area had been under a hurricane warning for 24 hours and [in the cone of uncertainty for four days](https://climatecommunication.yale.edu/app/uploads/2016/02/2007_05_Misinterpretations-of-the-%E2%80%9CCone-of-Uncertainty%E2%80%9D-in-Florida.pdf), so no one should have been surprised. The forecast was fine; the track stayed inside the cone the whole time. But people were watching the line. Mayfield joked that his tombstone should read "Don't focus on the skinny black line." Broad's conclusion: the line led people to think anywhere it didn't pass was safe, which undercut the very uncertainty the graphic was meant to convey. Several Florida TV stations and The Weather Channel later removed the line themselves.

## Three misreadings that experiments measured

Broad's material was interviews and self-selected comments; it couldn't tell you how many people misread the cone. Later studies started measuring.

**1. Reading "wider" as "bigger".** Ian Ruginski and colleagues at the University of Utah [tested 200 university students in 2016](https://regehr.org/sarah/Ruginskietal2016_NonExpertHurricaneForecastInterpretations.pdf). Groups saw one of five displays: cone plus centerline, cone only, fuzzy-edged cone, centerline only, or a set of possible tracks (an ensemble). On each trial they judged how badly an offshore oil rig would be damaged. People looking at the cone gave higher damage ratings for positions two days out, as if the hurricane grew as it moved. In the follow-up questionnaire, 69% of the cone-plus-centerline group agreed that "the display shows the hurricane getting larger over time", against 31% of the ensemble group.

**2. Inside is dangerous, outside is safe.** Ruginski also had participants think aloud as they worked. In those recordings, participants often said things like "A 5 because it's still in the general blue area." The researchers called this the containment heuristic: judging only whether a point is inside the shape, not how far it is from the center. Evans and colleagues' 2022 Florida survey put proportions on it. Besides the outside-the-cone error mentioned at the top, nearly half thought the cone contained every possible path of the storm's center. Fewer than one in five answered all four cone questions correctly.

That survey recruited through Amazon Mechanical Turk, a paid online survey platform, and respondents skewed younger and more educated than Florida as a whole, so treat the percentages as rough. The direction matches the lab results.

**3. Explanatory text doesn't stop it.** Jessica Witt's team at Colorado State University [put NHC's own wording into the instructions](https://journals.ametsoc.org/view/journals/wcas/15/2/WCAS-D-21-0173.1.xml): the cone does not show the size of the storm, and hazardous conditions can occur outside it. Participants decided whether to evacuate each town. They still evacuated inside the cone and not outside, with perceived risk dropping off a cliff at the edge. In earlier work, the team tested Florida residents who had experienced hurricanes leaving the cone, and the containment effect was just as strong.

All three misreadings come from the same place: the cone is a solid shape with a hard edge that gets wider. The eye reads its size as the storm's size and its edge as a safety line. No line of small print on the graphic beats those two visual signals.

Drawing multiple tracks isn't a cure either. In their discussion, Witt's team summarizes earlier findings: people viewing track ensembles treat a location that happens to be touched by one line as especially dangerous. A different display brings a different bias.

## 2019: a marker drags the cone into Alabama

The cone's hard edge also became the center of a political fight. On the morning of September 1, 2019, President Trump tweeted that Alabama would likely be hit "(much) harder than anticipated" by Hurricane Dorian. Twenty minutes later the National Weather Service office in Birmingham tweeted: ["Alabama will NOT see any impacts from #Dorian."](https://www.oversight.gov/sites/default/files/documents/reports/2020-07/OIG-20-032-I.pdf)

Three days later, in the Oval Office, Trump displayed a week-old forecast cone [with what appeared to be a hand-drawn half-circle](https://www.pbs.org/newshour/nation/watch-trump-says-u-s-is-well-prepared-for-hurricane-dorian) extending it over Alabama. The episode became known as ["Sharpiegate"](https://www.science.org/content/article/noaa-watchdog-chides-agency-how-it-handled-hurricane-dorian-s-sharpiegate). Two days after that, the National Oceanic and Atmospheric Administration (NOAA), the Weather Service's parent agency, acting at the Commerce Department's direction, issued an unsigned statement rebuking the Birmingham office for speaking "in absolute terms that were inconsistent with probabilities from the best forecast products available at the time." (The products meant here are the wind-probability map described in the next paragraph.) The Commerce Inspector General's 2020 report found that [the process behind the statement was flawed](https://www.oversight.gov/reports/evaluation-noaas-september-6-2019-statement-about-hurricane-dorian-forecasts) and failed to account for the public-safety intent of the Birmingham tweet.

Two parts of this matter for chart reading. First, to show Alabama was "in the forecast", Trump reached for the cone, because its edge turns "inside or outside" into something you can argue about. Second, acting NOAA administrator Neil Jacobs told the Inspector General that some of NHC's probability guidance [still had a corner of Alabama in the area that might see tropical-storm-force winds](https://www.oversight.gov/sites/default/files/documents/reports/2020-07/OIG-20-032-I.pdf). But the center of the track had long since turned toward the East Coast. The product that actually answered "will Alabama get strong winds?" was the probability map, not the cone.

## The 2024–2026 redesign: let the warnings cover the cone

NHC didn't scrap the cone. It pushed it into the background. In February 2024, NHC [announced an experimental version starting in mid-August](https://www.nhc.noaa.gov/pdf/NHC_Cone_Graphic_Change_Announcement.pdf), citing recommendations from social science research: add inland hurricane and tropical storm watches and warnings to the cone without piling on too many layers.

![NHC's 2024 experimental cone: over Hurricane Ian's cone, large inland areas of Florida are painted red and blue for warnings](https://noaanhc.wordpress.com/wp-content/uploads/2024/08/nhc-experimental-cone-graphic.png)

*The 2024 experimental version, shown with 2022's Hurricane Ian. Source: [NHC blog](https://noaanhc.wordpress.com/2024/08/12/nhc-cone-heads-in-a-new-direction/).*

NHC's blog described three changes:

1. **Warnings are drawn inland too.** The old graphic showed them only as a colored strip along the coast; the experimental one fills in the whole inland warning area.
2. **Warnings take visual precedence.** NHC was blunt: [the cone itself does not convey the risk of strong winds, and looking only at it can be misleading](https://noaanhc.wordpress.com/2024/08/12/nhc-cone-heads-in-a-new-direction/). So the warning colors sit on top of the cone.
3. **No more stippling for the last two days.** The early and late parts mean the same thing, so they now share one white fill. In Evans's survey, more than half of respondents read that stippled area as the storm at its largest; that area is now gone.

The experiment continued in 2025 with a revised legend based on user feedback. The new graphic also carries a line at the top: the cone contains the probable path of the storm center but does not show the size of the storm, and hazardous conditions can occur outside it. [In mid-May 2026](https://www.weather.gov/media/notification/pdf_2026/scn26-27_AdditionofInlandWatchesandWarningstoTCConeGraphicsT2O.pdf) this version replaced the old one. The same season NHC launched another experiment, computing errors along the track and across it separately, so each circle becomes an ellipse, and widening the range from two-thirds to [90%](https://www.nhc.noaa.gov/experimental/cone/), meaning the center falls inside about nine times out of ten. The result is larger than today's cone. Comments on the experimental version are open until the end of November 2026.

Did the redesign help? A 2026 online experiment by Elizabeth Ray and colleagues at Florida State University gives a discouraging answer. According to the [paper's abstract](https://journals.ametsoc.org/view/journals/wcas/18/3/WCAS-D-25-0158.1.xml) and the [university's press release](https://news.fsu.edu/news/science-technology/2026/08/11/fsu-study-finds-new-hurricane-graphic-helps-people-identify-watch-areas-doesnt-change-risk-perception/), 398 residents of Florida and Georgia were randomly shown the old or the new version. Those who saw the new one were better at identifying inland areas under a watch, but their perceived risk and their intention to take protective action did not differ. Worse, they rated themselves *more* able to tell the size of the storm from the graphic, which doesn't show storm size at all. My guess is that the colored blocks covering the land were read as the body of the hurricane.

## Taiwan: same graphic, same misreading

Taiwan's track potential map has been gaining layers too. In 2023 the CWA added a pink patch for the asymmetric gale-force wind area, giving "where the wind is" and "where the center might go" different colors. In 2024 it added estimated wind arrival times to its strike-probability map. The product guide also [lists what these graphics do not mean](https://www.cwa.gov.tw/V8/assets/pdf/know/typhoon/TY_NEWS_QA_ZHTW.pdf) (in Chinese): not the probability of landfall, not the size of the damage, and not when a typhoon warning will be issued.

These moves point the same way as NHC's: draw the answer readers actually need (will the wind reach me, and when) as its own layer, instead of leaving them to infer it from the potential area. But the potential map itself still has a hard edge and still widens, so the September 2024 "please stop misreading" explainer says almost exactly what NHC has been saying for twenty years. I found no study measuring how often Taiwanese readers misread the potential map; the US experiments are the closest evidence available.

## Why a correct graphic still gets misread

Looking back, the problem isn't the numbers. It's the question the graphic answers. The cone answers "where might the center go", the uncertainty forecasters care most about when making a track forecast. Readers have to decide whether to evacuate, stock water, or go to work tomorrow. They need "will strong winds hit here, and when".

When a graphic answers a different question from the reader's decision, the reader infers an answer from whatever is most prominent. On the cone, that's the edge and the width, so the edge becomes a safety line and the width becomes the storm's size. When the centerline is most prominent, it becomes "the hurricane will go here". Twenty years of experience show that explanatory text rarely stops this inference. What has to change is what stands out on the graphic.

That's why the cone is still worth studying. It is one of the few cases of "drawn correctly, read wrongly" that has been researched for years and documented in the official record. It is the flip side of [Drawing Probability as Something You Can Count](/posts/design/2026-12-10-infographic-countable-probability-en). That piece covers how to draw probability so people read it correctly; the cone shows that even with the numbers right, a graphic that answers the wrong question still gets misread.

## Four checks before you draw a range

Whether you're drawing a typhoon, a revenue forecast, a model's confidence interval or a delivery estimate, run these checks in order before you turn it into a shaded range:

1. **Write down the reader's decision.** One sentence: "After reading this, the reader decides ___." If your range doesn't answer that decision, the way the cone answers "where's the center" while readers need "will I get strong wind", add a layer that does, or demote the range to a supporting role.
2. **Ask "is it safe outside the edge?"** Find someone who hasn't seen the chart, point just outside the range and ask, "Will anything happen here?" If they say no and the honest answer is "possibly", your edge is too hard.
3. **Ask "what does the widening mean?"** If the range widens over time or conditions, ask, "Why is it wider here?" If the answer is "there's more of it" rather than "we're less sure", label what the width means directly on the chart. Drawing several possible tracks is an option, but as noted above, multiple lines make any place a line touches look especially dangerous, so test that version with the step 2 question too.
4. **Give the most prominent spot to what the decision needs.** It took NHC twenty years to put the warnings on top of the cone. Your chart doesn't have to wait: give the layer readers need most the darkest color and the top position, and draw the range itself in a light tint. The three things every range caption should state are covered in [Drawing Probability as Something You Can Count](/posts/design/2026-12-10-infographic-countable-probability-en).

One thing you can do tonight: take a chart you've made that includes a range or interval, run check 2 on a colleague by asking "what happens just outside this edge?", and write down their answer word for word. That sentence will tell you more about whether the chart needs changing than any design principle. For the full method of writing down the reader's judgment before choosing a form, see [Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en); for making one point stand out while everything else goes gray, see [Make the Point Pop Out](/posts/design/2026-12-10-infographic-focus-over-declutter-en).

## Self-check

**Question 1:** A friend looks at the typhoon track potential map and says, "The circles keep getting bigger, so the typhoon will be huge when it lands." How do you correct this in one sentence?

<details>
<summary>Suggested answer</summary>

The circles grow because later forecasts are less accurate; the radius is the 70th percentile of the last five years of forecast errors and has nothing to do with the typhoon's size or strength. For the wind field, look at the pink storm area on the map or the strike-probability map.

</details>

**Question 2:** You live 50 km outside the edge of the hurricane cone. Based on the definition in this article, can you skip preparing?

<details>
<summary>Suggested answer</summary>

No. The cone only contains the area the center passes through about two-thirds of the time, so roughly one time in three the center leaves the cone, and the winds can extend hundreds of kilometers from the center. What you should check is whether your area is under a watch or warning, and the wind-speed probabilities.

</details>

**Question 3:** Your team wants to put a fan chart of "next quarter's revenue, 90% interval" on a dashboard, and your manager will use it to decide whether to hire. Using the four checks, what do you write first, and which question is most likely to expose a misreading?

<details>
<summary>Suggested answer</summary>

First write "the manager decides whether to hire next quarter." Then you notice the fan answers "where might revenue land", while the manager probably needs "how likely is revenue to fall below a threshold", so you should mark that threshold and the probability of falling below it. The question most likely to expose a misreading is "is it safe outside the edge?": ask the manager "what happens below the bottom of the fan?" If the answer is "that can't happen", change the chart, because outside a 90% interval there is still a 10% chance, split between the two sides.

</details>

## References

- National Hurricane Center. [Definition of the NHC Track Forecast Cone](https://www.nhc.noaa.gov/aboutcone.shtml).
- National Hurricane Center. [NHC Graphics Product Descriptions](https://www.nhc.noaa.gov/aboutnhcgraphics.shtml).
- National Hurricane Center (2024-02-06). [National Hurricane Center Experimental Tropical Cyclone Forecast Cone Graphic](https://www.nhc.noaa.gov/pdf/NHC_Cone_Graphic_Change_Announcement.pdf).
- Berg, R., Brown, D., & Kelly, L. (2024-08-12). [NHC Cone Heads in a New Direction](https://noaanhc.wordpress.com/2024/08/12/nhc-cone-heads-in-a-new-direction/). Inside the Eye (official NHC blog).
- National Hurricane Center (2025). [Products and Services Update for 2025 Hurricane Season](https://www.nhc.noaa.gov/pdf/NHC_New_Products_Updates_2025.pdf).
- National Hurricane Center (2026). [Products and Services Update for 2026 Hurricane Season](https://www.nhc.noaa.gov/pdf/2026NHCNewProductsAndServices.pdf).
- National Weather Service (2026-03-16). [Service Change Notice 26-27: Operational Implementation of the Cone Graphic with U.S. Inland Watches and Warnings](https://www.weather.gov/media/notification/pdf_2026/scn26-27_AdditionofInlandWatchesandWarningstoTCConeGraphicsT2O.pdf).
- National Weather Service (2026-03-24). [Public Information Statement 26-22: Experimental Tropical Cyclone Track and Error Cone Graphics](https://www.weather.gov/media/notification/pdf_2026/pns26-22_proposedchanges_TC_conegraphics.pdf); [NHC experimental cone page](https://www.nhc.noaa.gov/experimental/cone/).
- Broad, K., Leiserowitz, A., Weinkle, J., & Steketee, M. (2007). [Misinterpretations of the "Cone of Uncertainty" in Florida during the 2004 Hurricane Season](https://climatecommunication.yale.edu/app/uploads/2016/02/2007_05_Misinterpretations-of-the-%E2%80%9CCone-of-Uncertainty%E2%80%9D-in-Florida.pdf). *Bulletin of the American Meteorological Society*, 88(5), 651–668.
- Ruginski, I. T., et al. (2016). [Non-expert interpretations of hurricane forecast uncertainty visualizations](https://regehr.org/sarah/Ruginskietal2016_NonExpertHurricaneForecastInterpretations.pdf). *Spatial Cognition & Computation*, 16(2), 154–172.
- Evans, S. D., Broad, K., Cairo, A., Majumdar, S. J., McNoldy, B. D., Millet, B., & Rauk, L. (2022). [An Interdisciplinary Approach to Evaluate Public Comprehension of the "Cone of Uncertainty" Graphic](https://journals.ametsoc.org/view/journals/bams/103/10/BAMS-D-21-0250.1.xml). *Bulletin of the American Meteorological Society*, 103(10).
- Witt, J. K., Labe, Z. M., Warden, A. C., & Clegg, B. A. (2023). [Visualizing Uncertainty in Hurricane Forecasts with Animated Risk Trajectories](https://journals.ametsoc.org/view/journals/wcas/15/2/WCAS-D-21-0173.1.xml). *Weather, Climate, and Society*, 15(2), 407–424.
- Ray, E. C., Merle, P. F., & Johnson, B. (2026). [Uncertain about the New Cone? How Nonexperts Perceive NHC's Experimental Track-Forecast Product](https://journals.ametsoc.org/view/journals/wcas/18/3/WCAS-D-25-0158.1.xml). *Weather, Climate, and Society*, 18(3); Florida State University News (2026-08-11). [FSU study finds new hurricane graphic helps people identify watch areas, doesn't change risk perception](https://news.fsu.edu/news/science-technology/2026/08/11/fsu-study-finds-new-hurricane-graphic-helps-people-identify-watch-areas-doesnt-change-risk-perception/).
- U.S. Department of Commerce Office of Inspector General (2020-06-26). [Evaluation of NOAA's September 6, 2019, Statement About Hurricane Dorian Forecasts](https://www.oversight.gov/sites/default/files/documents/reports/2020-07/OIG-20-032-I.pdf) (OIG-20-032-I; [summary page](https://www.oversight.gov/reports/evaluation-noaas-september-6-2019-statement-about-hurricane-dorian-forecasts)).
- Sobczyk, N. (2020). [NOAA watchdog chides agency for how it handled Hurricane Dorian's 'Sharpiegate'](https://www.science.org/content/article/noaa-watchdog-chides-agency-how-it-handled-hurricane-dorian-s-sharpiegate). *Science* (originally published by E&E News).
- Associated Press (2019-09-04). [Trump uses altered, week-old map in briefing to falsely show Alabama was in Dorian's path](https://www.pbs.org/newshour/nation/watch-trump-says-u-s-is-well-prepared-for-hurricane-dorian). PBS NewsHour.
- Central Weather Administration. [Typhoon FAQ 90: What do the track potential forecast and wind arrival time and probability mean?](https://www.cwa.gov.tw/V8/C/K/Encyclopedia/typhoon/typhoon-90.txt) (in Chinese)
- Central Weather Administration (updated 2025-03-04). [Guide to CWA Typhoon Probability Forecast Products](https://www.cwa.gov.tw/V8/assets/pdf/know/typhoon/TY_NEWS_QA_ZHTW.pdf) (in Chinese).
- Liberty Times (2024-09-12). [Is the typhoon track potential map "getting bigger"? CWA: it's not size, much less intensity](https://news.ltn.com.tw/news/life/breakingnews/4798290) (in Chinese).
