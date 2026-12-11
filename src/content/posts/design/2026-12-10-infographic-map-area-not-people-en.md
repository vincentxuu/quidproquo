---
title: "Area on a Map Is Not People: Choropleths, Cartograms and Dot Maps"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, user-research]
lang: en
series:
  name: "Infographic Design"
  order: 41
tldr: "First check whether your number is a count or a rate. Do not paint counts such as cases or votes onto districts; use sized symbols or a dot map instead. Use a choropleth only for rates, and label small areas separately, because without a legend roughly a third of readers miss extreme values in small areas. For election maps where the question is where the people are, consider a cartogram or tile grid, at the cost of a learning curve and distorted positions."
description: "When a choropleth map of shaded districts works: the difference between counts and rates, how choropleths perform on rate data in experiments, how often small-area extremes are missed, election maps from the Philippines and Taiwan, the costs of cartograms and dot maps, and research on the Mercator effect, with a decision diagram, a four-question check and a self-test."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-map-area-not-people)

"[What Goes Wrong with Pie Charts, 3D and Area Icons](/posts/design/2026-12-10-infographic-pie-3d-area-en)" made one point: when readers see two shapes of different size, they compare quantities by size. A map also speaks through area, except the one doing the talking is not the designer but the administrative boundary.

After Taiwan's 2014 local elections, [a commentary on Vigor Media](https://vigormedia.tw/%e5%be%9e%e4%ba%ba%e5%8f%a3%e5%9c%b0%e5%9c%96%e7%9c%8b%e8%97%8d%e7%b6%a0%e7%89%88%e5%9c%96-9dccc0008ab3/) (in Chinese) redrew the counties and cities by population. Taipei, New Taipei, Keelung and Taoyuan, about 10% of the area on an ordinary map, took up nearly 40% of the population map. The same piece noted that Changhua County is only about a quarter the size of neighbouring Nantou County, yet has as many people as Nantou, Taitung and Hsinchu counties combined. When the media colour a county map blue and green, readers see land, not voters.

For election, epidemic and population data, when can you simply colour in the districts, and when should you switch to a different kind of map? After reading this you should be able to tell whether your number is a count or a rate, pick among a choropleth, proportional symbols, a dot map and a cartogram, and know what each one costs.

## First ask: is this number a count or a rate?

A map that shades each administrative area by its value is called a choropleth map. It is the most common map in news stories, epidemic dashboards and government reports.

The cartographer Mark Monmonier, in his 2005 article "[Lying with Maps](https://projecteuclid.org/journals/statistical-science/volume-20/issue-3/Lying-with-Maps/10.1214/088342305000000241.pdf)", is blunt about the most common misuse. Darker shading suggests "denser" or "more intense", which suits rates and is wholly inappropriate for counts. Counts need symbols where bigger means more, such as circles or squares of varying size. In his words:

> while rate data mesh nicely with the choropleth map's darker-means-more rule, count data require bigger-means-more coding.

The reasoning is simple. Case counts, births and votes all follow population: populous counties have big numbers and dark colours, and the map just redraws where people live. What readers want to know, where things are worse, needs the count divided by population first: cases per 100,000, birth rate, vote share. Only then is it fit for shading. Pick the denominator by asking who the thing can happen to: usually the total population, but for data tied to one age group, such as long-term care or childcare, divide by the size of that age group.

Monmonier also warns that software will not stop you. No warning pops up when you ask for a choropleth of counts, and some training manuals even use counts as their choropleth examples. This check is yours to do.

```diagram
title: Shade rates, not counts
desc: First decide whether the value is a count of people or cases. If it is, use sized symbols or a dot map. If not, it is a rate; then ask whether readers need to compare where more people are. If they do, use a cartogram or tile grid; if not, use a choropleth and label small areas separately.
caption: Decision sketch, summarising the studies cited here and Monmonier's advice.
---
<svg viewBox="0 0 640 384">
  <path class="dg-line" d="M240 34V56" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M352 104H420" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M240 148V180" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M352 228H420" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M240 272V304" marker-end="url(#arrow)"/>
  <circle class="dg-dot" cx="240" cy="28" r="6"/>
  <g>
    <path class="dg-box" d="M240 60L352 104L240 148L128 104Z"/>
    <text class="dg-label" x="240" y="94" text-anchor="middle" dominant-baseline="central">A count?</text>
    <text class="dg-sub" x="240" y="116" text-anchor="middle" dominant-baseline="central">cases, votes, people</text>
  </g>
  <g>
    <rect class="dg-box" x="424" y="76" width="192" height="56" rx="6"/>
    <text class="dg-label" x="520" y="95" text-anchor="middle" dominant-baseline="central">Sized symbols or dots</text>
    <text class="dg-sub" x="520" y="116" text-anchor="middle" dominant-baseline="central">bigger means more</text>
  </g>
  <g>
    <path class="dg-box" d="M240 184L352 228L240 272L128 228Z"/>
    <text class="dg-label" x="240" y="218" text-anchor="middle" dominant-baseline="central">Who has more?</text>
    <text class="dg-sub" x="240" y="240" text-anchor="middle" dominant-baseline="central">elections, seats</text>
  </g>
  <g>
    <rect class="dg-box" x="424" y="200" width="192" height="56" rx="6"/>
    <text class="dg-label" x="520" y="219" text-anchor="middle" dominant-baseline="central">Cartogram or tiles</text>
    <text class="dg-sub" x="520" y="240" text-anchor="middle" dominant-baseline="central">area no longer follows land</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="144" y="308" width="192" height="56" rx="6"/>
    <text class="dg-label" x="240" y="327" text-anchor="middle" dominant-baseline="central">Choropleth</text>
    <text class="dg-sub" x="240" y="348" text-anchor="middle" dominant-baseline="central">label small areas</text>
  </g>
  <text class="dg-edge" x="386" y="92" text-anchor="middle" dominant-baseline="central">yes</text>
  <text class="dg-edge" x="250" y="164" text-anchor="start" dominant-baseline="central">no, a rate</text>
  <text class="dg-edge" x="386" y="216" text-anchor="middle" dominant-baseline="central">yes</text>
  <text class="dg-edge" x="250" y="288" text-anchor="start" dominant-baseline="central">no</text>
</svg>
```

*Action: open your data table and look at the unit of the column you plan to shade. If the unit is people, cases or votes, divide by population first (or by the relevant age group, for data tied to one) or switch to sized symbols. Only if the unit is a percentage or a per-100,000 figure should you consider a choropleth.*

## Rates on a choropleth: readers do fairly well

At this point it is tempting to conclude that choropleths are bad. The experiments do not support that.

[Słomska-Przech and Gołębiowska (2021)](https://www.mdpi.com/2220-9964/10/2/69) tested 366 Polish high-school students. The same data were drawn as three maps: a choropleth, a graduated symbols map (one sized symbol per area), and an isoline map (lines joining equal values, like contour lines). The data were rates per 100,000 people, and the tasks included finding extremes, reading an area's value, comparing two areas and finding clusters. The choropleth produced the highest accuracy, and participants also rated it the easiest. The authors conclude that a choropleth can handle most map-reading tasks, but that making one correctly "may seem easy, but it is not".

So the problem is not the choropleth itself. It is two things: whether the data are rates, and what judgment the reader needs to make. For rate data, broad patterns and reading one area's value, a choropleth is a reasonable default.

## Extremes in small areas get missed

The real weakness of a choropleth is that small areas do not stand out.

[Schiewe (2019)](https://link.springer.com/article/10.1007/s42489-019-00026-y) worked with the German news agency dpa's graphics desk and SPIEGEL ONLINE to run an online test with 260 readers, who had to find the highest and lowest values on a map of US states. When the answer was a large state, more than nine in ten found it; when it was a small state, the share fell to six or seven in ten. In the author's words, small areas were missed by roughly 30–40% of map users. With a legend, the miss rate for small areas dropped to somewhere between 15% and 25%, still clearly higher than for large areas.

Taiwan's county map has the same structure. Hsinchu City, Chiayi City and Keelung are small dots on the island, and Lienchiang and Kinmen are often tucked into an inset in a corner. If the worst-hit area happens to be a small one, readers may well not see it.

*Action: when the choropleth is done, find the three highest and three lowest areas. If any of them is small, write its name and value directly on the map or run a leader line to a label outside the map; if outlying islands sit in an inset, give the inset the same colour scale.*

## Election maps: who won an area is not how many people voted for whom

Election maps hit both problems at once: voters are not distributed in proportion to land, and the most common design paints each area in the winner's colour, flattening the vote share into a binary.

The Philippines is a good example. During the 2016 election, Philippine media used province-level maps showing who won each province. [The data firm Thinking Machines pointed out](https://stories.thinkingmachin.es/election2016/) that about a tenth of the population lives in Metro Manila, which is a tiny patch on the map and often needs its own inset. They redrew the results as a cartogram sized by registered voters, which showed another side of the vice-presidential race: Bongbong Marcos won more provinces, but Leni Robredo built big margins in mid-sized provinces and won the popular vote.

After the 2022 election, a municipal-level winner map went viral. The veteran journalist [John Nery, writing in Rappler](https://www.rappler.com/voices/thought-leaders/newsstand-fight-erasure-guard-against-exaggeration/), called it "beautiful, precise – and misleading": some 585,000 Robredo voters in the three regions of Northern Luzon vanished from the map. He recommended maps shaded by level of support, admitting they "aren't as elegant" but noting that every vote is accounted for.

Collapsing vote share into two colours also changes what readers conclude. [Furrer et al. (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9908792/) ran two experiments around the 2020 US presidential election. State maps in just red and blue made readers see the electorate as more polarised and their own vote as less influential. A continuous gradient weakened that effect, and the second experiment replicated it.

The same debate has happened in Taiwan. The geographer Yap Ko-hua (葉高華), in a blog post on "[four ways to avoid being misled by area](https://mapstalk.blogspot.com/2012/03/blog-post.html)" (in Chinese), used Wikipedia's map of legislative seats by district as his example. He compared an ordinary map, several kinds of cartogram, bubble and hexagon maps, and a value-by-alpha map that uses lightness to show population. The original map's author replied that hexagon maps can also make non-adjacent districts look adjacent. Yap's conclusion was that no design is perfect; each one reveals some things and hides others.

*Action: before making an election map, write down the question the reader needs to answer. If it is "who won which district", a winner map is fine. If it is "how many people support whom", switch to a vote-share gradient or a cartogram, or put a bar chart of each candidate's total votes next to the winner map.*

## Cartograms and tile grids: fixing area at a different cost

A cartogram resizes each area in proportion to population or number of voters. The physicists [Gastner, Shalizi and Newman (2005)](https://michael-gastner.com/publications/full_text_pub/GastnerShaliziNewman2005.pdf) demonstrated this with the 2004 US presidential election, opening with the observation that conventional election maps give a misleading picture of popular support because population is so unevenly spread.

Fixing area moves the cost elsewhere:

- **Shape and relative position change.** A contiguous cartogram twists areas into unfamiliar shapes; a tile map with one cell per area makes every cell the same size, so small areas aren't swamped, but it no longer shows where more people live, so write the numbers in the cells or add a bar chart; it also scrambles neighbours. Schiewe (2019) shows this with an equal-area grid of Germany in which several state adjacencies come out wrong.
- **Cartograms differ a lot from each other.** [Nusrat, Alam and Kobourov (2018)](https://www2.cs.arizona.edu/~kobourov/nak-tvcg16.pdf) had 33 participants compare four types. Contiguous cartograms and Dorling circle cartograms performed well and were well liked; rectangular cartograms were a clear outlier, and the authors advise using them carefully.
- **Reading values does not necessarily get more accurate.** [Fung, Perrault and Gastner (2024)](https://michael-gastner.com/publications/full_text_pub/FungPerraultGastner2024.pdf) tested whether cartograms should carry an area legend and grid lines. With them, estimates clustered more tightly but drifted towards underestimation; when comparing two areas, the legend and grid lines slowed readers down without improving accuracy.

Nusrat and colleagues also note a counterpoint from earlier studies: overall, augmented choropleth maps were more accurate and faster than cartograms. Cartograms suit categorical questions such as who won and where the people are; for reading precise values they do not necessarily win.

*Action: when you use a cartogram, put a small ordinary map beside it so readers can find their way. When there are few areas (Taiwan has 22 counties and cities), write each name in its cell instead of relying on shape.*

## Dot maps: one dot for a fixed number of people

A dot map makes each dot stand for a fixed quantity, say 10,000 people or 10,000 births, and readers look at density. It sidesteps administrative boundaries: wherever people cluster, the dots crowd together. That assumes fine-grained data: with only county totals, the dots can only be spread evenly within each county, which shows differences between counties but not where people cluster inside one; real clustering needs township- or village-level data.

In the same article, Monmonier redraws the number of US births by state, first as a choropleth and then as a dot array where each dot is 10,000 births. He likes it because the dots can be counted, and each state's pile of dots works as a size symbol that shows at a glance which states have more.

There are few reader experiments on dot maps. The most cited is [Provin's 1977 study](https://doi.org/10.1559/152304077784080374). Only its abstract could be found, so the findings below come from the abstract alone, and the sample size and effect sizes can't be checked. Readers underestimated the number of dots and were fairly insensitive to changes in density. A reference quantity in the legend, smaller dots and a light background all improved accuracy, though the author says these results are not conclusive.

*Action: on a dot map, state in the legend how many people one dot represents, and add a small block of a known number of dots (say 10) as a reference; do not make the dots so large that they merge into a blob.*

## The Mercator projection is less of a villain than its reputation

Talk of misleading maps often turns to the Mercator projection: Greenland looks about as big as Africa, so "people who grow up with it think Africa is small".

That the projection distorts area is a geometric fact. Whether it distorts the map in readers' heads is another matter, and the research does not support it much. [Battersby and Montello (2009)](https://people.geog.ucsb.edu/~montello/pubs/area_estim.pdf) asked participants to estimate the areas of states and countries and found that non-equal-area projections, particularly Mercator, had little if any influence on the shape of their cognitive maps. [Lapon, Ooms and De Maeyer (2020)](https://www.mdpi.com/2220-9964/9/4/196) collected area estimates from 97,082 participants in an online test and concluded that accuracy differs with projection, but not to the extent that people's mental world map mirrors any one projection.

That is not licence to pick any projection. When readers must compare areas (forest cover, country size), use an equal-area projection. Just do not treat Mercator as the main source of misreading. For everyday infographics, deal first with counts versus rates and missed small areas.

## The same epidemic data, four ways

Suppose you have a week of new confirmed cases by county and need a map for general readers. Readers might want different things:

| Reader wants to know | Use | Why |
|---|---|---|
| Where are the most cases, where is the pressure on hospitals | Proportional symbols or a dot map, using raw case counts | This is a count; bigger means more is the most natural reading |
| Where is the risk of infection higher | A choropleth of cases per 100,000 | Divide by population before comparing; label small counties separately |
| Which few counties hold most of the country's cases | A sorted bar chart, or a tile grid with the number written in each cell | The comparison is a ranking of quantities; land area gets in the way |
| What is the number for my county | A table, or values written on the map | For looking up one value, a table is fastest |

The most common mistake is to take the counts from the first row and draw the choropleth from the second row: the most populous places, such as New Taipei, Taichung and Kaohsiung, come out darkest, and readers conclude the risk is highest there when they simply have the most people.

## A four-question check

1. **Is the number you are shading a count or a rate?** Do not shade counts directly. *Action: check the unit; if it is people, cases or votes, divide by population or switch to proportional symbols.*
2. **Are readers comparing land or people?** If people, area will mislead. *Action: write the sentence readers should say after looking; if it contains "how many people", "where are more people" or "who won", consider a cartogram, a tile grid or a bar chart alongside.*
3. **Are any of the highest or lowest areas small?** If so, readers may not see them. *Action: write those areas' names and values directly on the map; give island insets the same colour scale.*
4. **Does your election map flatten vote share into two colours?** If so, readers will see more polarisation. *Action: switch to a gradient by level of support, or add vote shares next to the winner map.*

How to pick class breaks, and whether two maps can be compared side by side, is a separate question for the next article in the series, "[Classification Decides the Conclusion](/posts/design/2026-12-10-infographic-map-classification-breaks-en)".

## Strength of evidence

A green dot means "measured in a reader experiment" and a yellow dot means "editorial or expert consensus"; the full key is in the [series overview](/posts/design/2026-12-10-infographic-design-series-intro-en).

| Rule | Evidence |
|---|---|
| Do not draw counts as a choropleth | :yellow-circle: Cartographic consensus (Monmonier 2005 and cartography textbooks); no reader experiment yet compares the two designs directly |
| Rate data on a choropleth are read fairly well | :green-circle: Experimental (Słomska-Przech and Gołębiowska 2021, Polish high-school students) |
| Small-area extremes are missed; a legend only partly helps | :green-circle: Experimental (Schiewe 2019, news-site readers, over 40% self-described experts) |
| Two-colour election maps make readers see more polarisation | :green-circle: Experimental, replicated once (Furrer et al. 2023, US two-party context) |
| Cartograms fix area but cost shape and position | :green-circle: Experimental, small samples (Nusrat et al. 2018, Fung et al. 2024, a few dozen people each) |
| Readers underestimate quantities on dot maps | Only a 1977 study, read in abstract only; weak evidence |
| Mercator makes people think Africa is small | Not supported by experiments (Battersby and Montello 2009, Lapon et al. 2020) |

## Self-test: should these four maps change?

Decide for yourself before reading the answers.

- **A**: A choropleth of the "number of long-term care facilities" by county, with New Taipei, Taichung and Kaohsiung darkest.
- **B**: A choropleth of the "share of the population aged 65 and over" by county; the highest is Chiayi County, clearly visible on the map.
- **C**: A township-level presidential election map in which each township is filled with the colour of the candidate who got the most votes, titled "Taiwan's political landscape".
- **D**: A choropleth of "dengue cases per 100,000" by county; the highest is Chiayi City, but readers say they cannot tell where things are worst.

Answers:

- **A: change it.** The number of facilities is a count that follows population, so the dark areas just show where people live. To show whether there are enough, shade facilities per 10,000 older residents; to show where they are, use proportional symbols or a dot map.
- **B: keep it.** It is a rate, and the highest area is large enough to see. You could add a caption naming the highest county.
- **C: change it, or at least supplement it.** A winner map squeezes each township's vote share into one colour, and sparsely populated large townships get magnified. The title says "landscape", which readers will take as support. Use a vote-share gradient, or put a bar chart of each candidate's total votes beside it.
- **D: add labels.** A choropleth is right for a rate; the problem is that Chiayi City is tiny. Write "Chiayi City: highest" and the value on the map, or run a leader line to a label outside the map.

Further reading: to decide what judgment the reader needs to make before choosing a chart, see "[Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)"; for choosing the colour scale itself, see "[Five Colour Decisions for a Chart](/posts/design/2026-12-10-infographic-color-decisions-en)".

## References

- [Monmonier, M. (2005). Lying with Maps. Statistical Science 20(3)](https://projecteuclid.org/journals/statistical-science/volume-20/issue-3/Lying-with-Maps/10.1214/088342305000000241.pdf)
- [Słomska-Przech, K. & Gołębiowska, I. M. (2021). Do Different Map Types Support Map Reading Equally? ISPRS International Journal of Geo-Information 10(2)](https://www.mdpi.com/2220-9964/10/2/69)
- [Schiewe, J. (2019). Empirical Studies on the Visual Perception of Spatial Patterns in Choropleth Maps. KN – Journal of Cartography and Geographic Information](https://link.springer.com/article/10.1007/s42489-019-00026-y)
- [Thinking Machines (2016). Off the map: An alternative way of visualizing the Philippine election results](https://stories.thinkingmachin.es/election2016/)
- [Nery, J. (2022). Fight against erasure, but guard against exaggeration. Rappler](https://www.rappler.com/voices/thought-leaders/newsstand-fight-erasure-guard-against-exaggeration/)
- [Furrer, R. A. et al. (2023). Red and blue states: dichotomized maps mislead and reduce perceived voting influence. Cognitive Research: Principles and Implications](https://pmc.ncbi.nlm.nih.gov/articles/PMC9908792/)
- [Yap Ko-hua (2012). Four ways to avoid being misled by area. Maps Talk (in Chinese)](https://mapstalk.blogspot.com/2012/03/blog-post.html)
- [Cheng Liang-ying (2014). Reading the blue-green map through a population map. Vigor Media (in Chinese)](https://vigormedia.tw/%e5%be%9e%e4%ba%ba%e5%8f%a3%e5%9c%b0%e5%9c%96%e7%9c%8b%e8%97%8d%e7%b6%a0%e7%89%88%e5%9c%96-9dccc0008ab3/)
- [Gastner, M. T., Shalizi, C. R. & Newman, M. E. J. (2005). Maps and cartograms of the 2004 US presidential election results. Advances in Complex Systems 8(1)](https://michael-gastner.com/publications/full_text_pub/GastnerShaliziNewman2005.pdf)
- [Nusrat, S., Alam, M. J. & Kobourov, S. (2018). Evaluating Cartogram Effectiveness. IEEE TVCG](https://www2.cs.arizona.edu/~kobourov/nak-tvcg16.pdf)
- [Fung, K. L. T., Perrault, S. T. & Gastner, M. T. (2024). Effectiveness of Area-to-Value Legends and Grid Lines in Contiguous Area Cartograms. IEEE TVCG 30(8)](https://michael-gastner.com/publications/full_text_pub/FungPerraultGastner2024.pdf)
- [Provin, R. (1977). The Perception of Numerousness on Dot Maps. The American Cartographer](https://doi.org/10.1559/152304077784080374)
- [Battersby, S. E. & Montello, D. R. (2009). Area Estimation of World Regions and the Projection of the Global-Scale Cognitive Map. Annals of the AAG 99(2)](https://people.geog.ucsb.edu/~montello/pubs/area_estim.pdf)
- [Lapon, L., Ooms, K. & De Maeyer, P. (2020). The Influence of Map Projections on People's Global-Scale Cognitive Map: A Worldwide Study. ISPRS International Journal of Geo-Information 9(4)](https://www.mdpi.com/2220-9964/9/4/196)
