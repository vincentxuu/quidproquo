---
title: "Classification Decides the Conclusion: Why the Same Air Pollution Data Turns Yellow on One Map and Purple on Another"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, statistics, color, misinformation, taiwan]
lang: en
series:
  name: "Infographic Design"
  order: 42
tldr: "The colours on a classed map come from its breaks: on 3 May 2025, Taiwan's daily PM2.5 averages of 20–29 μg/m³ were yellow (Moderate) on the government AQI, but red and purple on a civic map whose scale was built from WHO guidelines. Before mapping, put the values on a number line; use a legal threshold, the average or zero as a break when one exists, and quantiles when none does; give every map in a series the same legend, and state the breaks and the aggregation in the caption. When two maps have different legends, do not compare their shading directly."
description: "How classification makes the same data tell different stories: what equal intervals, quantiles and natural breaks each miss, what the Brewer & Pickle experiment with 56 participants and the Schiewe experiment with 260 participants found, and how aggregation shapes Taiwan's air quality and earthquake maps. Includes a pre-publication classification checklist."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-map-classification-breaks)

On 3 May 2025, a side-by-side image spread online in Taiwan. On the left was the real-time air quality map run by the Taiwan Healthy Air Action Alliance, a civic group, with central and southern Taiwan covered in red and purple; the post called it a "WHO purple alert". On the right was the Ministry of Environment's air quality forecast for the same day, mostly yellow, meaning "Moderate". The post concluded that the ministry was contradicting itself.

When the fact-checking site [MyGoPen asked the ministry](https://www.mygopen.com/2025/05/AQI.html) (in Chinese), the problem was not that someone got the numbers wrong but that the two maps used different rules. Daily average PM2.5 across Taiwan that day was about 20 to 29 μg/m³, which the ministry's AQI rates as yellow, "Moderate". The alliance built its own scale from the World Health Organization's (WHO) 2021 guidelines, under which hourly PM2.5 turns red at 15. The diagram below looks at the breaks alone: the same 20 to 29 lands in yellow on the ministry's bands and red on the alliance's. The two maps also used different values, daily averages for the ministry and hourly values for the alliance, which is the second difference.

```diagram
title: PM2.5 of 20–29 is yellow on one scale and red on the other
desc: Two number lines side by side. The Ministry of Environment AQI classes PM2.5 as Good up to 12.4, Moderate (yellow) from 12.5 to 30.4, orange from 30.5 to 50.4 and red from 50.5. The Taiwan Healthy Air Action Alliance scale, built from WHO guidelines, is lower below 6, orange from 6 to 15, red from 15 to 30 and purple from 30. The nationwide daily average on 3 May 2025, 20 to 29, falls in yellow on the first line and red on the second.
caption: Breaks as explained by the Ministry of Environment in MyGoPen's 2025 fact-check. The ministry's AQI rates "Moderate" on daily averages; the alliance map uses hourly values. The site cannot show the original alert colours, so shading shows each band's rank within its own scale, and the band names are written inside.
---
<svg viewBox="0 0 640 290">
  <text class="dg-label" x="80" y="56" dominant-baseline="central">Ministry AQI</text>
  <rect class="dg-heat-0" x="80" y="72" width="107" height="40" rx="2"/>
  <text class="dg-sub" x="134" y="92" text-anchor="middle" dominant-baseline="central">Good</text>
  <rect class="dg-heat-1" x="189" y="72" width="154" height="40" rx="2"/>
  <text class="dg-sub" x="266" y="92" text-anchor="middle" dominant-baseline="central">Moderate (yellow)</text>
  <rect class="dg-heat-2" x="345" y="72" width="171" height="40" rx="2"/>
  <text class="dg-sub" x="430" y="92" text-anchor="middle" dominant-baseline="central">Orange</text>
  <rect class="dg-heat-3" x="518" y="72" width="82" height="40" rx="2"/>
  <text class="dg-sub" x="559" y="92" text-anchor="middle" dominant-baseline="central">Red</text>

  <text class="dg-label" x="80" y="140" dominant-baseline="central">Alliance WHO scale</text>
  <rect class="dg-heat-0" x="80" y="156" width="51" height="40" rx="2"/>
  <text class="dg-sub" x="105" y="176" text-anchor="middle" dominant-baseline="central">Lower</text>
  <rect class="dg-heat-1" x="133" y="156" width="76" height="40" rx="2"/>
  <text class="dg-sub" x="171" y="176" text-anchor="middle" dominant-baseline="central">Orange</text>
  <rect class="dg-heat-2" x="211" y="156" width="128" height="40" rx="2"/>
  <text class="dg-sub" x="275" y="176" text-anchor="middle" dominant-baseline="central">Red</text>
  <rect class="dg-heat-3" x="341" y="156" width="259" height="40" rx="2"/>
  <text class="dg-sub" x="470" y="176" text-anchor="middle" dominant-baseline="central">Purple</text>

  <rect class="dg-box dg-box--accent" x="253" y="206" width="78" height="8" rx="2"/>
  <line class="dg-axis" x1="80" y1="222" x2="600" y2="222"/>
  <text class="dg-small" x="80" y="238" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-small" x="167" y="238" text-anchor="middle" dominant-baseline="central">10</text>
  <text class="dg-small" x="253" y="238" text-anchor="middle" dominant-baseline="central">20</text>
  <text class="dg-small" x="340" y="238" text-anchor="middle" dominant-baseline="central">30</text>
  <text class="dg-small" x="427" y="238" text-anchor="middle" dominant-baseline="central">40</text>
  <text class="dg-small" x="513" y="238" text-anchor="middle" dominant-baseline="central">50</text>
  <text class="dg-small" x="600" y="238" text-anchor="middle" dominant-baseline="central">60</text>
  <text class="dg-sub" x="292" y="266" text-anchor="middle" dominant-baseline="central">3 May daily avg 20–29</text>
  <text class="dg-small" x="600" y="266" text-anchor="end" dominant-baseline="central">PM2.5 (μg/m³)</text>
</svg>
```

The breaks are not the only difference. In the WHO [air quality guidelines](https://www.ncbi.nlm.nih.gov/books/NBK574591/table/ch3.tab26/), the PM2.5 level of 15 is a 24-hour average guideline; the alliance applied it to hourly values, while the ministry's map was a forecast for the whole day. Breaks plus aggregation decided whether the map came out yellow or purple. The ministry replied that "no international index is calculated the way the alliance does it". That does not answer what readers actually want to know: faced with two maps in opposite colours, which one should they believe?

People who make maps and people who read them both run into two questions: how should breaks be chosen, and can two maps be compared directly? The short answers are below; the sections after them give the evidence and the steps.

| Question | Default | Evidence |
|---|---|---|
| How to choose breaks | Put the data on a number line first; use a legal threshold, the average or zero as a break (the value where the colour changes) when one exists; otherwise use quantiles (the same number of areas in each class) | :green-circle: Experiment (quantiles were most accurate on general map-reading questions) + :orange-circle: Author's claim (meaningful breaks) |
| Can two maps be compared | Compare shading only when the legends match; otherwise line up the breaks first | :green-circle: Experiment |
| Maps in a series | One set of breaks and one legend for the whole series | :green-circle: Experiment |
| What the caption says | Where the breaks come from, hourly or daily values, average or maximum | :orange-circle: Author's claim |

The three markers are explained in the [series overview](/posts/design/2026-12-10-infographic-design-series-intro-en). The problems with choropleth maps (maps that shade administrative areas by value) themselves, such as big areas dominating and counts being painted onto area, are covered in the series post on area not being people: choropleths, cartograms and dot maps.

## What classification is: cutting continuous numbers into a few colours

A choropleth map shades administrative areas by value. The numbers are continuous but there are only five or six shades, so you have to decide where to cut. That step is called classification, and the cut points are called breaks. Three methods are common:

| Method | How it cuts | What it misses |
|---|---|---|
| Equal interval | Split the range from minimum to maximum into equal steps | When data bunch at one end, most areas share one colour; a single outlier stretches every other step |
| Quantile | Sort, then put the same number of areas in each class | Very different values share a class, and nearly equal values get split |
| Natural breaks (Jenks) | An algorithm finds gaps in the data so each class is as internally similar as possible | The gaps are not necessarily meaningful; every dataset gets different breaks, so maps in a series cannot be compared |

The cartographer Mark Monmonier demonstrated this in his 2005 article ["Lying with Maps"](https://projecteuclid.org/journals/statistical-science/volume-20/issue-3/Lying-with-Maps/10.1214/088342305000000241.pdf) with crude birth rates by US state for 2000. The equal-interval version picks out Utah and Texas, whose birth rates are well above the rest. The quantile version lumps every state from 15.8 per 1,000 upwards into the darkest class, and the fact that Utah is far above the others disappears. He also points to the opposite trap: Arizona at 17.5 and Texas at 17.8 are almost identical, yet can end up in different classes.

His conclusion: software defaults are usually five equal-interval or five quantile classes, and the grouping method is almost always more of a problem than the number of classes. Algorithms also miss two breaks anyone would understand at a glance: the national average, which tells readers which states are above the country as a whole, and zero on a map of change, which separates gains from losses. From the same birth-rate data he also drew two deliberately slanted versions. One puts nearly three-quarters of the states in the lowest class and suggests fertility is dangerously low; the other paints much of the country black and suggests it is alarmingly high. Neither changes a single number.

The two Taiwanese air pollution maps are the same story. The AQI breaks and the WHO breaks both have a source; they just answer different questions. AQI bands are tied to whether you can carry on with outdoor activities today, while the WHO guideline is about long-term health effects. Neither set of breaks is wrong; the problem is that readers did not know which set each map used. So, which one to trust: to decide whether to change today's outdoor plans or exercise, look at the AQI; to judge long-term health effects, look at the WHO guideline, but compare averages over the same period, such as a 24-hour average against the 24-hour guideline, not hourly values.

## Which method reads best

[Brewer and Pickle's 2002 experiment](https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/1/84355/files/2024/05/Brewer-Pickle_2002_Epi-Choropleth-Classing_Annals.pdf) is the reader study most often cited on this question. Using nine series of US mortality maps, they compared seven classification methods and asked 56 participants general map-reading questions, such as which class an area falls in, which region is higher, and which time span saw the biggest drop across a series.

Quantiles produced the most correct answers, about 76%; natural breaks and the authors' modified equal interval (outliers in their own class, the rest split evenly) produced about 70%. The authors conclude that careful optimisation algorithms offered no benefit over simple quantiles on these general tasks.

That result has a scope: epidemiological rates, maps read as a series, general map-reading questions. In the birth-rate example Monmonier prefers equal intervals because he wants readers to see Utah's extreme value. The two do not contradict each other; the answer depends on the judgment you want readers to make:

- Readers need to see which areas are relatively high or low, with no ready-made threshold: quantiles.
- Readers need to spot extremes: look at the number line first, give the extremes their own class, or use equal intervals.
- Readers need to know whether a standard has been exceeded: use that standard as a break, such as AQI bands, a legal limit or the national average.

Deciding the reader's judgment before the form is the subject of the series post [Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en); classification is the same decision applied to maps.

## Can two maps be compared directly

No, unless the legends match.

In 2019 Jochen Schiewe ran an [online experiment with 260 participants](https://link.springer.com/article/10.1007/s42489-019-00026-y) together with the German news agency dpa and SPIEGEL ONLINE. One question showed two maps without legends, classified differently, and asked which had the larger average value. Strictly speaking, the right answer is "don't know", because the breaks are unknown. Only 3.8% chose it; 93.1% picked the map that looked darker overall.

In other words, readers almost never question the classification; they read "darker" as "more". That reflex is what made the air pollution comparison persuasive online: the left map is more purple, so the left map must be worse.

Matching the legends helps. In the second part of Brewer and Pickle's experiment, maps in a series shared one legend. On questions that required comparing maps, correct answers rose from 43% to 72%; on questions about a single map there was no improvement. A shared legend helps comparison, not the reading of a single map.

There is a practical cost. Shared breaks have to cover the range of the whole series, so any single year may have most areas squeezed into one class. It is a cost worth paying, because people look at a map series mainly to compare. If one year really needs detail, draw a separate single-year map and say in the caption that its legend differs.

## Beyond breaks: aggregation changes the colours too

The air pollution example has a second layer: hourly values versus daily averages. Even with identical breaks, which time window you use and how you turn station readings into the colour of an area both change the map.

In November 2016, [SET News reported](https://www.setn.com/news/199264) (in Chinese) that residents of Taichung noticed the national Environmental Protection Administration showing green and yellow while a phone app showed red and even purple at the same moment. The EPA had 5 stations in Taichung and used moving averages; the city's environmental bureau had 16 stations plus 232 low-cost AirBox sensors and used real-time values. More stations and shorter time windows make local peaks easier to catch.

Earthquake reports make the same trade-off. A 2020 [media briefing](https://www.cwa.gov.tw/V8/C/P/conference/2020data/course_media2.pdf) (in Chinese) from the Central Weather Bureau (now the Central Weather Administration) explains how earthquake reports list maximum intensity by area. Each county lists only two stations: the one at the county seat, and the single station with the highest intensity in the county. The figure next to a county is a maximum, not what most of the county felt. When the bureau [announced a new intensity scale](https://www.cwa.gov.tw/Data/service/Newsbb/CH/1081218earthquakepress.pdf) (in Chinese) in 2019, it noted that as stations became denser, the old algorithm tended to report high intensities in small earthquakes, even though the high intensity appeared only locally and briefly. The new scale splits levels 5 and 6 into lower and upper, and changes the algorithm for level 5 and above so that intensity matches damage more closely.

Nobody faked anything in these three examples. An aggregation rule is an editorial decision; like the breaks, it directly changes the colours readers see, so it belongs on the map next to the breaks.

## A classification check before you publish

1. **Draw a number line first.** Put every area's value on one horizontal axis, one dot per area. Monmonier calls this "a must" for any mapmaker concerned with full disclosure: it shows you the outliers, the clumps, and the two values that are about to be split by a hair. A one-row scatter plot in a spreadsheet will do.
2. **Look for meaningful breaks.** If there is a legal standard (AQI bands, a regulatory limit), an average or a zero, use it and name the source beside the legend, for example "Ministry of Environment AQI". If not, start from quantiles and adjust against the number line so near-identical values are not split.
3. **Lock one set of breaks for a series.** When maps of the same indicator for several years sit side by side, give all of them the same breaks and legend. Tools recalculate breaks for each map by default, so type them in as fixed values instead, for example by choosing "Custom" for [Datawrapper's stepped colour scales](https://www.datawrapper.de/docs/how-to-customize-stepped-color-scales).
4. **Put the aggregation in the caption.** One phrase is enough: "hourly PM2.5", "daily average", "highest station per county".
5. **Dark means more.** Use a single-hue scale from light to dark; how to choose one is in [Five Colour Decisions for a Chart](/posts/design/2026-12-10-infographic-color-decisions-en). Where the legend goes, and whether to switch to direct labels, is in [Where the Words Go](/posts/design/2026-12-10-infographic-annotation-legends-en).
6. **Reverse the process when reading other people's maps.** When two maps look very different, find the legends, copy both sets of breaks onto one number line, and only then compare colours.

In the same article Monmonier suggests that interactive web maps could let readers drag the breaks themselves, with a number line alongside. Readers then have to make the judgment themselves, so I would offer it as an extra for people who want to dig into the data, and keep one fixed, sourced set of breaks on the news graphic itself. His book's wider argument will be covered in a later series post on Monmonier's *How to Lie with Maps*.

## Check yourself

**1.** You are mapping annual average PM2.5 for every county and city in Taiwan for a general audience who want to know whether the air where they live is good. How should you choose the breaks?

<details>
<summary>Suggested answer</summary>

Readers are judging "good or not", so use breaks with a source, such as Taiwan's air quality standard or the WHO annual guideline, and name which one in the legend. Quantiles would keep the worst fifth dark forever, even if every county were already below the standard.

</details>

**2.** A colleague made unemployment maps for 2015, 2020 and 2025, each with the software's default five natural-breaks classes, and wrote "unemployment is increasingly concentrated in the east". What is wrong?

<details>
<summary>Suggested answer</summary>

Each map computed its own breaks, so the same colour stands for different values in different years and the shading cannot be compared. Give all three maps one fixed set of breaks and one legend, then check whether the east really gets darker.

</details>

**3.** An earthquake report shows intensity 5 Lower for a county, and a relative lives at the other end of that county. How should you read it?

<details>
<summary>Suggested answer</summary>

The county entry lists only the county seat and the single station with the highest intensity in the county, so 5 Lower is that station's reading, not the whole county's. Your relative's area may have shaken less; do not infer their situation from that one figure before you call.

</details>

## References

- [MyGoPen: Fact-check of the "WHO purple alert" air quality map and the Ministry of Environment forecast (2025, in Chinese)](https://www.mygopen.com/2025/05/AQI.html)
- [WHO global air quality guidelines (2021), Table 3.26: 2021 AQG levels](https://www.ncbi.nlm.nih.gov/books/NBK574591/table/ch3.tab26/)
- [Monmonier, M. (2005). Lying with Maps. *Statistical Science*, 20(3), 215–222](https://projecteuclid.org/journals/statistical-science/volume-20/issue-3/Lying-with-Maps/10.1214/088342305000000241.pdf)
- [Brewer, C. A., & Pickle, L. (2002). Evaluation of Methods for Classifying Epidemiological Data on Choropleth Maps in Series. *Annals of the Association of American Geographers*, 92(4), 662–681](https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/1/84355/files/2024/05/Brewer-Pickle_2002_Epi-Choropleth-Classing_Annals.pdf)
- [Schiewe, J. (2019). Empirical Studies on the Visual Perception of Spatial Patterns in Choropleth Maps. *KN – Journal of Cartography and Geographic Information*, 69, 217–228](https://link.springer.com/article/10.1007/s42489-019-00026-y)
- [Datawrapper Docs: How to customize stepped color scales](https://www.datawrapper.de/docs/how-to-customize-stepped-color-scales)
- [SET News: EPA and app air pollution readings differ (2016, in Chinese)](https://www.setn.com/news/199264)
- [Central Weather Bureau: Earthquakes and disaster prevention, 2020 media briefing slides (in Chinese)](https://www.cwa.gov.tw/V8/C/P/conference/2020data/course_media2.pdf)
- [Central Weather Bureau press release: New intensity scale for more practical response (2019, in Chinese)](https://www.cwa.gov.tw/Data/service/Newsbb/CH/1081218earthquakepress.pdf)
