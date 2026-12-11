---
title: "Can Today's Readers Still Read Minard, Nightingale and Playfair? What the Three Charts Were For, the 2025 Retest, and the Temperature-Line Dispute"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, history, statistics]
lang: en
series:
  name: "Infographic Design"
  order: 11
tldr: "A 2025 preprint gave three famous nineteenth-century charts to 54 present-day readers: Nightingale's polar area diagram scored about 90% correct, Minard's map of Napoleon's march about 30% (nearly 60% once redrawn as small-multiple line charts), and Playfair's trade chart dropped to about 50% when 'modernised' into a dual-axis chart. When you meet a famous chart, ask separately whom it was meant to persuade and whether today's reader can look up a number in it."
description: "A reading guide to three canonical statistical graphics: Playfair's 1786 East Indies trade chart, Nightingale's 1858–59 causes-of-mortality diagram and Minard's 1869 map of Napoleon's Russian campaign. Whom each was meant to persuade, how He's 2025 retest was designed, what it measured and how far it goes, the historical dispute over Minard's temperature line suggesting the army froze to death, and what to check before redrawing a famous chart."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-minard-nightingale-playfair)

In 1983 Edward Tufte wrote in *The Visual Display of Quantitative Information* that Charles Minard's map of Napoleon's march "may well be the best statistical graphic ever drawn". The art historian Richard Taws notes that the line has since been [repeated "faithfully" by all subsequent scholars](https://discovery.ucl.ac.uk/id/eprint/10122749/). The map is usually shown alongside Florence Nightingale's causes-of-mortality diagram and William Playfair's trade charts as the founding works of data visualisation.

In November 2025 an arXiv preprint, ["Do Nineteenth-Century Graphics Still Work for Today's Readers?"](https://arxiv.org/abs/2511.12510) (arXiv:2511.12510), put all three in front of 54 present-day readers. The three charts went three different ways: Nightingale's stayed easy to read however it was redrawn, Minard's original produced only about 30% correct answers, and Playfair's got worse once it was "modernised".

By the end you should be able to ask two separate questions of any "classic" chart: what it was originally for, and whether today's reader can get from it what you need them to get. The answers often differ.

## Three charts, three audiences

All three are persuasive graphics, but they addressed different people and asked them to take away different things. That decided how they fared in the experiment.

### Playfair, 1786: for important people with no time for tables

![Playfair's East Indies import and export chart: two curves, imports and exports, on a single vertical axis, with the gap between them shaded and labelled BALANCE AGAINST ENGLAND](https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/1786_Playfair_-_3_Export_%26_Import_to_and_from_the_East_Indies_from_the_year_1700_to_1780.jpg/1280px-1786_Playfair_-_3_Export_%26_Import_to_and_from_the_East_Indies_from_the_year_1700_to_1780.jpg)

*William Playfair, "Exports & Imports to and from the East Indies", The Commercial and Political Atlas, 3rd edition (1801). Public domain, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:1786_Playfair_-_3_Export_%26_Import_to_and_from_the_East_Indies_from_the_year_1700_to_1780.jpg).*

Playfair published *The Commercial and Political Atlas* in 1786, using line charts to show England's trade with different regions. The East Indies chart has just two lines, imports and exports, sharing one vertical axis in millions of pounds. The area between them is shaded and labelled "BALANCE AGAINST ENGLAND". Without looking up a single figure, the reader can see when the deficit began and how large it grew.

Playfair's [introduction to the Atlas](https://archive.org/details/PLAYFAIRWilliam1801TheCommercialandPoliticalAtlas) is blunt about the purpose. Someone who has worked through a printed table is left with "a very faint and partial idea" that, "like a figure imprinted on sand", is soon erased; and "Men of high rank, or active business, can only pay attention to general outlines". He wanted busy decision-makers to remember the shape of a trend, with precision "as near accuracy as is in any way useful".

### Nightingale, 1858–59: proving that deaths from disease were avoidable

![Nightingale's Diagram of the Causes of Mortality in the Army in the East: two circles made of wedges, the first year on the right and the second on the left, with blue wedges for preventable disease](https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Nightingale-mortality.jpg/1280px-Nightingale-mortality.jpg)

*Florence Nightingale, "Diagram of the Causes of Mortality in the Army in the East", 1858. Public domain, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nightingale-mortality.jpg) (original in the David Rumsey Map Collection).*

The diagram shows the British army's monthly death rate during the Crimean War, split into three causes: blue for preventable infectious disease, red for wounds, black for everything else. The right-hand circle is the first year (April 1854 to March 1855), the left-hand circle the second, one wedge per month. The note at the lower left says "The Areas of the blue, red, & black wedges are each measured from the centre": the values are encoded as **area**, not radius.

It is usually called the "coxcomb", and that name is a mistake. Nightingale's biographer Hugh Small went through her letters and found that ["coxcomb" was her word for a colourful booklet](https://www.york.ac.uk/depts/maths/histstat/small.htm); a 1914 biography first attached the word to this diagram. An earlier version, the "bat's wing", really was misleading: its values were radial lengths but looked like areas. She inserted an erratum slip and later replaced it with the version above.

In a [2010 talk](https://florence-nightingale-avenging-angel.co.uk/Nightingale_Hockey_Stick.pdf), Small explains why she did not draw a bar chart. The diagram was first published in January 1859 to rebut England's Chief Medical Officer, John Simon, who had called deaths from epidemic disease practically unavoidable. She wanted readers to compare the two years **before and after** the Sanitary Commission arrived, whereas a bar chart invites month-by-month comparison; and the shocking death rate of the first January would, as a bar, suggest that winter was to blame. Encoding by area amounts to taking square roots, which tones down extreme values; two circles put the two years side by side. Small's verdict: "your graphic should support the message, the whole message, and nothing but the message".

### Minard, 1869: a retired engineer's anti-war graphic

![Minard's map of Napoleon's 1812 Russian campaign: a light band narrowing from left to right for the advance, a thin black band for the retreat, and a temperature line along the bottom](https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Minard.png/1280px-Minard.png)

*Charles Joseph Minard, "Carte figurative des pertes successives en hommes de l'Armée Française dans la campagne de Russie 1812–1813", 1869. Public domain, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Minard.png) (the file page has the full legend and an English translation).*

Minard was a French civil engineer who made most of his statistical maps after retiring. This one shows Napoleon's 1812 invasion of Russia: band width is the number of men, one millimetre per ten thousand; the light band is the advance on Moscow, the black band the retreat. By the map's own figures, the army set out with 422,000 men, reached Moscow with 100,000 and returned to the river where it started with 10,000. A line along the bottom plots temperatures during the retreat, tied to places on the band by thin vertical lines.

The statistical historian Michael Friendly, in ["Visions and Re-Visions of Charles Joseph Minard"](https://friendly.github.io/papers/jebs.pdf), points out two things. First, Minard deliberately sacrificed geographic accuracy so the map would fit the data, which is why he called such maps "cartes figuratives et approximatives". Second, Friendly quotes the obituary by Minard's colleague Chevallier, who said this chart and the Hannibal chart printed on the same sheet inspire "bitter reflections on the human cost of the thirst for military glory". Ten months after drawing it, Minard fled Paris ahead of the Prussian army. It is an argument against war, not a table for looking up troop numbers.

## The 2025 retest: 54 readers, three charts, nine versions

The study was run by a single author, Yingke He, posted to arXiv in November 2025; so far it exists only as a preprint, with no journal or conference version. The design:

- **Materials**: each of the three datasets in three versions. A recreation of the original (participants saw a redrawn version, not the original lithograph) plus two modern redesigns based on perception research. Nightingale became a stacked bar chart and a heatmap; Playfair a dual-axis line chart and an alternative modern version; Minard small-multiple line charts (a row of small line charts side by side on the same scale) and binned bar charts.
- **Questions**: three four-option multiple-choice questions per dataset, in rising difficulty: look up a value, find a pattern, draw an inference.
- **Assignment**: everyone did all three datasets but saw only one version of each. Across the two groups, each version was answered by 18 people.
- **Measures**: accuracy, response time, and perceived workload after each dataset (four items from the widely used NASA-TLX workload questionnaire: mental demand, time pressure, effort and frustration, each rated 1 to 10).

Results, as accuracy estimated by the paper's statistical model (a mixed-effects model that adjusts for differences between participants), not a raw count of correct answers:

| Chart | Recreated original | Modern version | Alternative modern version |
|---|---|---|---|
| Nightingale | about 90% | about 90% (stacked bars, faster) | about 90%, slightly lower (heatmap) |
| Playfair | above 75% | about 50% (dual axis) | above 75% |
| Minard | about 30% | nearly 60% (small multiples) | in between (binned bars) |

Each chart ended up somewhere different:

**Minard's numbers cannot be read off.** The original got about 30% right; redrawn as small-multiple line charts, nearly 60%. The author's explanation is that the original conveys troop numbers through "width along curved paths", a channel the eye judges poorly, while the redesigns put values back as position or length on a common scale. But the redesigns did not speed people up, and whatever the version, the Minard dataset was rated about 6 points (out of 10) more demanding than the other two.

**Nightingale survives every redesign.** Area and angle are also poorly judged channels in perception research, yet all three versions scored around 90% with the lowest workload. The author attributes this to task alignment: the questions asked about seasonal change, and a circle per year matches the seasonal cycle.

**Playfair was made worse.** The original's two lines share one axis, so comparing imports with exports is direct. Given two axes, each line has its own scale and readers must cross-check between left and right; accuracy fell to about half. The alternative modern version did about as well as the original.

## How far the experiment goes

Few experiments directly compare these three originals with redesigns, and this is one of them; its direction matches long-standing perception findings. It cannot carry a conclusion like "Minard's chart is bad", for four reasons, most of which the author lists among the limitations:

- **A small, homogeneous sample.** The 54 participants averaged 25 years old, were mostly undergraduate or master's students, and mostly reported intermediate or better chart experience. Each version had only 18 readers.
- **The second group was added after seeing results.** The first 27 participants all did Nightingale, then Playfair, then Minard. When Minard came out very low, the author recruited 27 more in the reverse order to check for an order effect. Order did not change the redesign effects, though Minard's original did worse when shown first.
- **Only lookup and inference were tested.** Every question had a right answer. The human cost Minard wanted remembered, and the policy Nightingale wanted adopted, were not on the test. The author concedes it did not cover "exploratory, or narrative uses".
- **The redesigns are one option among many.** A different designer might produce different results.

What the experiment supports is this: **today's readers find it hard to look up a number in Minard's original, and turning a famous chart into a dual-axis chart can make it worse.** It did not measure what Minard set out to do.

## Minard's temperature line: making readers think the army froze

The other long-running dispute about Minard's chart is not about looking up values but about the cause it leads readers to infer.

The temperature line covers only the retreat. One of the sources named in the legend is "the unpublished diary of Jacob, pharmacist of the army since October 28th". The temperature line starts on 18 October, around the time the army left Moscow; there is not a single temperature for the advance. On the chart, temperatures fall to −30 degrees Réaumur (−37.5 °C) as the black band thins, and readers naturally conclude that the army froze to death in the Russian winter.

Yet by the chart's own figures, more than three-quarters of the army was gone before Moscow: most of the losses came during the summer and autumn advance. Small put it most plainly in 1998: the temperature chart "misleadingly suggests that Napoleon's army froze to death". He adds that Nightingale herself studied the campaign and concluded that Napoleon's army, like most others, died of disease. The cartographer Menno-Jan Kraak, who spent two years studying the map, writes in ["The best map ever?"](https://doi.org/10.1080/23729333.2021.1909404) that battle deaths were only a minor part of the decline, with hunger, disease and desertion playing a bigger role; Taws adds that heat exhaustion, starvation and disease cost the army two-thirds of its strength before it reached Moscow.

Even the retreat was not only about cold. A [2025 ancient-DNA study in Current Biology](https://doi.org/10.1016/j.cub.2025.09.047) analysed teeth from 13 soldiers who died in Vilnius during the retreat and found the pathogens of paratyphoid fever and relapsing fever. The authors stress that 13 soldiers is a small number and that deaths on the retreat came from exhaustion, cold, starvation and infection combined.

The temperature data has its own problem. Friendly reports an anomaly the statistician Leland Wilkinson found while recreating the chart: the positions of the 6 December and 7 December points imply the army moved more than 50 miles in a single day, which is implausible.

None of this means Minard set out to mislead: his subject was the cost of war, not an analysis of causes of death. The problem lies with readers. Robert Kosara wrote [in 2012](https://eagereyes.org/blog/2012/storytelling-minard-vs-nightingale) that a map makes it easy to trace a route and fill in a story: "We are incredibly creative at filling in the blanks", which "can also lead to misinterpretation and wrong conclusions". The chart shows temperature and not disease, so readers fill in "froze".

## Different goals, different scores

Put the material together and the same chart earns opposite verdicts:

- Kosara argues Minard is far easier to tell a story with than Nightingale, because the map lets readers "walk" the route; the 2025 experiment found Nightingale easy and Minard hard. They measured different things: narrative pull versus lookup accuracy.
- Kraak quizzed Minard's map with a series of where, what and when questions. Where was the Battle of Borodino? How long did Napoleon stay in Moscow? The map cannot answer. He still calls it "one of the best maps ever made", because "It has probably never been designed with the purpose to answer these detailed questions".
- Nightingale's chart held up because she chose the form with a specific comparison in mind; the circle itself has no special advantage. So did Playfair.

This links directly to the distinction drawn earlier in the series, in ["[Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en)"](/posts/design/2026-12-10-infographic-click-remember-understand-en). Minard wanted readers to feel the cost of war, which the experiment did not measure; at being understood and letting readers find numbers it does poorly, and it sends readers away with a wrong cause. "Best ever" does not say best at what, so it cannot be tested. As for Playfair, he wanted busy people to see a trend at a glance; the modern redesign added a second scale and undid the thing he got right.

## Two questions to ask of a famous chart

Next time you meet a "classic example" in a textbook, a slide deck or a social post, or you plan to redraw a famous chart:

1. **What was it meant to make readers do?** Look for the author's own explanation: the legend, the preface, the publication context. Nightingale wanted a before-and-after comparison, Playfair wanted busy people to see a trend, Minard wanted readers to feel the cost of war.
2. **What do your readers need to do with it?** If they need to look up numbers or compare sizes, recheck the encoding against that task: are the values on a common scale, and do the two lines being compared share one axis?

Something you can do tonight: open a chart you made recently and write beside it the one thing readers should take away. Then write one question with a right answer and ask someone who has not seen the chart to answer it. If they get it right but also take away a cause you never drew and they supplied themselves (like Minard's "froze"), state the cause clearly on the chart or remove the element that invites the misreading. If you are about to "modernise" a chart, first check whether the two lines in the original already share an axis; if they do, do not split them onto two.

## Self-check

**Scenario 1:** A colleague puts Minard's original on a slide titled "This is what good data visualisation looks like", then asks the audience to say from the chart which stretch cost Napoleon the most men.

<details>
<summary>Suggested answer</summary>

The chart's purpose and the task do not match. Minard's original is good at conveying the cost of war, but comparing quantities means judging band widths along curved paths, and in the 2025 experiment the original got only about 30% of lookup questions right. If the task is "which stretch lost the most", use small-multiple line charts or bars ordered by time, or at least label the numbers on the band. Also point out that the temperature line covers only the retreat, while most of the losses came on the advance.

</details>

**Scenario 2:** You are charting monthly revenue for two product lines, one in the millions and one in the hundreds of thousands. A designer suggests a dual axis so the two lines look equally tall.

<details>
<summary>Suggested answer</summary>

First ask what readers need to compare. If they need to compare the size of the two lines, keep them on one axis, as Playfair's original did; the dual-axis version of his chart fell to about half correct. If they need to compare each line's growth, use two side-by-side small charts with clearly labelled scales, or plot growth relative to a base period on a shared axis. On a dual-axis chart, which line sits higher and where they cross depend on how you set the two scales, not on the data.

</details>

**Scenario 3:** You read an article saying "Nightingale's rose diagram is the classic misleading chart, so circular charts should never be used".

<details>
<summary>Suggested answer</summary>

The claim conflates two charts. The one with the real problem was her earlier "bat's wing", which encoded values as radius but looked like area; she added an erratum herself. The later version encodes by area and was chosen on purpose to compare two years and tone down the first winter's extreme; in the 2025 experiment it was as readable as a stacked bar chart. The useful question is "what do readers need to compare?", not "are circular charts good?".

</details>

The series pieces on choosing a form from the reader's judgement and on Bertin's visual variables pair well with this one.

## References

- [He, Y. (2025). Do Nineteenth-Century Graphics Still Work for Today's Readers? arXiv:2511.12510](https://arxiv.org/abs/2511.12510)
- [Friendly, M. (2002). Visions and Re-Visions of Charles Joseph Minard. Journal of Educational and Behavioral Statistics, 27(1), 31–51](https://friendly.github.io/papers/jebs.pdf)
- [Kraak, M.-J. (2021). The best map ever? International Journal of Cartography, 7(2)](https://doi.org/10.1080/23729333.2021.1909404)
- [Kraak, M.-J. (2014). Mapping Time: Illustrated by Minard's Map of Napoleon's Russian Campaign of 1812, chapter 2 sample (Esri Press)](https://www.esri.com/content/dam/esrisites/en-us/esri-press/book-pages/sample-page/mapping-time-illustrated-minards-map-napoleons-russian-campaign-1812.pdf)
- [Taws, R. (2021). Death from Above in Minard's Napoleon Map. Grey Room 83 (UCL repository preprint)](https://discovery.ucl.ac.uk/id/eprint/10122749/)
- [Small, H. (1998). Florence Nightingale's Statistical Diagrams. Stats & Lamps Research Conference](https://www.york.ac.uk/depts/maths/histstat/small.htm)
- [Small, H. (2010). Florence Nightingale's Hockey Stick: The Real Message of her Rose Diagram. Royal Statistical Society](https://florence-nightingale-avenging-angel.co.uk/Nightingale_Hockey_Stick.pdf)
- [Kosara, R. (2012). Storytelling: Minard vs. Nightingale. eagereyes](https://eagereyes.org/blog/2012/storytelling-minard-vs-nightingale)
- [Barbieri, R. et al. (2025). Paratyphoid fever and relapsing fever in 1812 Napoleon's devastated army. Current Biology](https://doi.org/10.1016/j.cub.2025.09.047)
- [Playfair, W. (1801). The Commercial and Political Atlas, 3rd ed. (Internet Archive)](https://archive.org/details/PLAYFAIRWilliam1801TheCommercialandPoliticalAtlas)
- [Minard's map with legend transcription (Wikimedia Commons)](https://commons.wikimedia.org/wiki/File:Minard.png)
- [Nightingale's causes-of-mortality diagram (Wikimedia Commons)](https://commons.wikimedia.org/wiki/File:Nightingale-mortality.jpg)
- [Playfair's East Indies import and export chart (Wikimedia Commons)](https://commons.wikimedia.org/wiki/File:1786_Playfair_-_3_Export_%26_Import_to_and_from_the_East_Indies_from_the_year_1700_to_1780.jpg)
- [Clicked, Remembered, Understood Are Three Different Goals (this series)](/posts/design/2026-12-10-infographic-click-remember-understand-en)
