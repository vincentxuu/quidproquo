---
title: "What Goes Wrong with Pie Charts, 3D and Area Icons: Part-to-Whole, Ranking, Distortion and Height"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, user-research]
lang: en
series:
  name: "Infographic Design"
  order: 15
tldr: "When readers only need to know how much of the whole one slice is, pie, donut and bar charts are equally accurate; switch to a bar chart when readers must rank items or compare two close values. Never explode or squash a pie into 3D, and whenever area or enlarged person icons encode quantity, print the numbers next to them, because about half of readers compare height instead."
description: "Can you use a pie chart: what readers actually read in a pie, experimental results for part-to-whole versus ranking tasks, the cost of exploded and 3D pies, why area and person icons get misread, with a pie/donut/bar comparison of the same data, a three-question check and a four-chart self-test."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-pie-3d-area)

"Don't use pie charts" is probably the most famous rule in data visualization. Style guides say it, presentation courses teach it, and people still leave comments correcting other people's pies. Yet open your phone and you will find battery level, storage and activity rings, all circular part-to-whole charts that most people read at a glance.

Both observations are right, because they answer different questions. Experiments on pie charts largely agree on one thing: **the judgement the reader has to make decides whether a pie works.** Ask "how much of the whole is this slice" and a pie does no worse than a bar chart. Ask "which is bigger, rank them by size" and bars win. What actually makes pies fail is usually the decoration: exploded slices, squashed shapes, 3D.

This article gives you a three-question check for deciding whether the pie in front of you should be replaced. It also covers two problems that tend to travel with pies: 3D charts, and quantities encoded as area or as person icons.

## Why pies have a bad name: readers supposedly compare angles

The case against pies usually traces back to [Cleveland and McGill's 1984 study of graphical perception](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf). They broke chart reading into elementary judgements and ranked them: position on a common scale (say, the tops of several bars read against the same axis) is most accurate, length and angle come next, area is worse. Pies were filed under angle and area, bars under position and length, and "bars are more accurate than pies" became a rule. How that ranking was measured and what later replications changed is the subject of the series paper guide "[How "Position Beats Angle" Was Measured](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock-en)".

The trouble is that readers do not necessarily compare angles when they read a pie. [Skau and Kosara 2016](https://kosara.net/papers/2016/Skau-EuroVis-2016.pdf) took the pie apart into arc length only, angle only and area only, made each into its own chart, and asked online participants to read values. Angle turned out to be the least important of the three cues. In the authors' words, "Angle is clearly not a significant bearer of information in pie charts." Donut charts, with the centre cut out, were read as accurately as pies.

So the chain "pies rely on angle, angle is inaccurate, therefore pies are inaccurate" fails at its first link. Readers actually mix arc length and area, probably together with the common-sense knowledge that the whole circle is 100%.

## For "how much of the whole," all three charts are equally accurate

The main job of a pie is part-to-whole: what share of the total this slice is. On that task pies have consistently done fine.

[Hill 2025, "Are pie charts evil?"](https://journals.sagepub.com/doi/full/10.1177/14738716241259432) recruited 42 business analytics master's students and tracked their eyes while they read bar, pie and donut charts. When estimating how much of the whole a slice was, all three were equally accurate, with mean bias around 1 percentage point. The author's view is that an error of one or two points is irrelevant for most business decisions.

The values themselves matter too. [Bailey and Gleicher 2025](https://arxiv.org/pdf/2508.01881) compared pies with percentage stacked bars and found no significant difference between chart types. What drove accuracy was whether a part sat near a recognisable size such as 25% or 50%. A slice that is exactly a quarter or exactly a half is read quickly and accurately.

Hill also recorded something worth noting: a small minority of less confident participants took a very long time with pies and donuts, checking the question and the chart again and again, up to 80 seconds on a single item. They ended up just as accurate, but they got stuck. If many of your readers rarely look at charts, this is the real cost of a pie.

## For ranking or comparing close values, switch to bars

[Saket, Endert and Demiralp 2019](https://arxiv.org/pdf/1709.08546) had participants perform ten tasks with five chart types, and the answer again depended on the task. Pies were as accurate and as fast as bars and tables on seven tasks, including retrieving a value, finding extremes, ordering and filtering. They were worse on correlation, anomalies and distribution.

Ranking depends on how close the values are. Hill 2025 found that when readers were asked "which is bigger, A or B" and the two differed by less than 3 percentage points, they answered much more precisely with bars than with pies or donuts. The author puts it plainly: if readers must rank elements precisely, a bar chart is the better choice.

Hill's conclusion is directly usable: bar charts are more "flexible," handling both part-to-whole and ranking. If you are unsure what readers will take from the chart, bars are the safer default. If you know readers only need "how much is this share," a pie or donut works just as well, and the cake-slicing analogy helps.

The number of slices is the same question in disguise. Hill considers bar, pie and donut charts suitable only for simple data with about five categories or fewer; The Economist's [chart style guide](https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf) says a pie with more than four categories should probably become a stacked bar. The often-repeated "no more than three slices" has never been tested as a threshold. With more slices, readers naturally start comparing some of them, which brings you back to ranking.

## Exploded, squashed and 3D: decoration is the main error

Most pie errors come from things designers add to make the chart look better. [Kosara and Skau 2016](https://kosara.net/papers/2016/Kosara-EuroVis-2016.pdf) tested four variations common in infographics: pulling one slice out (exploded), enlarging one slice's radius, squashing the pie into an ellipse, and cutting it into a square. All four produced more error than a standard pie, and the ellipse was the worst.

None of the four changed the central angle, yet error went up every time, more evidence that readers are not reading angles alone. Even the authors did not expect the exploded pie to hurt: pulling out one slice raised error, perhaps because the gap makes the whole circle harder to judge. Their recommendation is to drop these variations and use plain pies and donuts.

On screen, a 3D pie is a squashed circle with occlusion on top. Saket and colleagues summarise an experiment by Siegrist 1996: 3D bars showed no significant accuracy difference from flat bars, only slower. 3D pies, by contrast, were significantly less accurate, probably because some slices are hidden behind others.

The cost of 3D bars is smaller than its reputation. [Zacks et al. 1998](https://www.tc.columbia.edu/faculty/bt2158/faculty-profile/files/argraphs_Effectsofdepthcuesandgraphicalcontext.pdf) found that perspective depth cues did lower accuracy, but the gap shrank when readers waited briefly before answering. Neighbouring bars mattered far more: the height of the judged bar relative to nearby bars produced an effect about an order of magnitude larger. The authors concluded that warnings about 3D may be overstated, and distortions from neighbouring elements deserve more concern. More recently, [Wiederich and VanderPlas 2024](https://jds-online.org/journal/JDS/article/1367/file/pdf) tested rotatable 3D bars and 3D-printed bars and found no significant disadvantage, but they did not test the fixed-angle 3D charts common in reports.

In short: do not use 3D pies, because occlusion is a real problem. 3D bars will not mislead readers much, but they add no information, and the flat version reads just as well.

## Area and person icons: readers often compare height

Encoding quantity as circle size, square size or an enlarged person icon is common in infographics. When these charts fail, it is often because readers are not looking at area at all.

[Hill and Imokhai 2025](https://journals.sagepub.com/doi/full/10.1177/14738716251315912) showed participants two shapes of different sizes, asked "if A is 100, what is B," and inferred from the answers whether they had used height or area. For circles, squares, triangles and person icons, around half the answers were based on height, and the closer the two shapes were in size, the more readers compared height. Person icons were the clearest case, with height users outnumbering area users. The authors conclude that designers using squares, triangles or person icons to encode quantity should say on the chart whether readers should go by the icon's height or its area.

This fits a finding from [Heer and Bostock 2010](https://vis.stanford.edu/files/2010-MTurk-CHI.pdf): when comparing rectangle areas, squares were the hardest, which the authors read as viewers using side length as a proxy for area.

Person icons are not the problem; using their size to show quantity is. [Burns et al. 2021](https://groups.cs.umass.edu/hci-vis/wp-content/uploads/sites/33/2021/06/DesigningWithPictos_TVCG21.pdf) compared infographics that counted repeated icons with versions that used geometric area, and accuracy for reading off numbers and drawing conclusions did not differ overall. Repetition rather than enlargement was a founding principle of the Isotype system (see "[Why Pictographs Come in Rows of Little People](/posts/design/2026-12-10-infographic-neurath-isotype-en)"). If you use person icons, let each icon stand for a fixed quantity and show amounts by count.

Administrative areas on a map are the same kind of problem: a large district does not mean many people.

## The same data, three ways

Say you are reporting last month's blog traffic sources: search 47%, social 24%, direct 13%, referral links 11%, newsletter 5%. Drawn three ways, the same data makes different questions easy:

| The reader wants to know | Pie | Donut | Horizontal bars (sorted largest first) |
|---|---|---|---|
| What share comes from search? | Easy: close to half a circle, "almost half" at a glance | Easy, and you can write "47% from search" in the hole | Readable, but you need the axis or labels to see it is "almost half" |
| Is social roughly half of search? | Fine: the gap is large enough to see | Fine | Easy: two bars side by side, compare lengths |
| Is direct bigger than referral? | Hard: only 2 points apart, the slices look the same | Hard, same as pie | Easy: sorted, the upper bar is bigger |
| Rank the five sources | You have to go round the circle | Same as pie | Easy: already sorted |
| Compare with last month | Two pies side by side are hard to compare | Same as pie | Fine, though grouped bars or a slope chart (each month's values in a column on either side, with a line joining each category) are better |

If the point of the chart is "almost half our traffic comes from search," a donut with 47% in the middle does it best. If you then need to discuss whether to invest in direct or referral traffic, switch to sorted bars with values beside each bar. You can include both charts, each answering one question.

Details that apply to all three: keep it to five slices or fewer, merge small ones into "Other" and put it last; label each slice directly with its category and percentage instead of making readers match a legend. Do not thin a donut's ring to a hairline either: in Skau and Kosara's experiment, the version thinned down to an outline had the highest error.

## The three-question check: should this pie be replaced?

When you get a pie chart (or are about to draw one), ask three questions in order:

1. **Is this part-to-whole?** Do the slices add up to a meaningful whole? The total of five years of revenue or of five countries' populations is not something the reader cares about; do not use a pie for them. *Action: add up the slice values. If they do not make 100%, or the total means nothing, switch to bars or a line.*
2. **Must readers rank items or compare two close values?** If the point is "which is largest" or "is A bigger than B," and some slices differ by only a few points, switch to sorted bars. *Action: write down the sentence readers should be able to say afterwards. If it contains "more than," "the most" or "ranked," use bars.*
3. **Is anything exploded, distorted or 3D?** If so, go back to a flat, plain pie or donut. *Action: turn off the 3D and "explode slice" options in your charting tool; to emphasise one slice, use colour and make the others grey.*

A pie that passes all three can stay. When area or person icons encode quantity, add one more rule: print the numbers next to them, or switch to counting repeated icons.

## Strength of evidence

A green dot means "measured in a reader experiment" (all three markers are explained in the [series overview](/posts/design/2026-12-10-infographic-design-series-intro-en)). Every rule here has an experiment behind it, but the conditions differ:

| Rule | Evidence |
|---|---|
| Pies are not read mainly by angle; donuts are as accurate as pies | :green-circle: Experimental (Skau and Kosara 2016, online participants) |
| For part-to-whole, pie, donut and bar are equally accurate | :green-circle: Experimental, several studies pointing the same way (Hill 2025, Bailey and Gleicher 2025, Saket et al. 2019); Hill's sample is small and drawn from one master's programme |
| Bars are better for ranking or comparing close values | :green-circle: Experimental (Hill 2025, which the author says agrees with earlier ranking studies) |
| Exploded, elliptical and square pies increase error | :green-circle: Experimental (Kosara and Skau 2016); the authors note their distortions were mild, so real effects may be stronger |
| 3D pies are less accurate | :green-circle: Experimental, but cited here through Saket et al.'s summary of Siegrist 1996 |
| 3D bars cost little | :green-circle: Experimental (Zacks et al. 1998); recent studies did not test fixed-angle 3D |
| About half of readers judge area and person icons by height | :green-circle: Experimental (Hill and Imokhai 2025), a single study so far |
| Pies with more than four categories should become stacked bars | :yellow-circle: Newsroom consensus (The Economist chart style guide) |
| No more than three slices | The threshold has never been tested |

## Self-test: should these four charts be replaced?

Decide for yourself before reading the answers.

- **A**: A slide with five pies side by side, one each for annual revenue from 2021 to 2025.
- **B**: A satisfaction survey drawn as a donut, "satisfied" 62%, "neutral" 25%, "dissatisfied" 13%, with "62% satisfied" in the middle.
- **C**: A market-share chart as a 3D pie with six brands, the largest slice pulled out for emphasis, and the second and third brands just 2 points apart.
- **D**: An explainer comparing hospital beds in two countries, using a small person and a person enlarged to three times the height.

Answers:

- **A: replace.** It fails the first question: each year's revenue is its own total, not part of one whole. Readers want the change over time; use bars or a line.
- **B: keep.** It passes all three: the parts add to 100%, readers want to know how many are satisfied, 62% is written in the middle, and nothing is distorted.
- **C: replace.** It fails the second and third questions: readers will want to compare second and third place, only 2 points apart, and there is 3D and an exploded slice. Use sorted bars and colour the bar you want to emphasise.
- **D: replace.** Three times the height means nine times the area, and some readers compare height while others compare area, so the ratio they read varies wildly. Count repeated icons (one person per fixed number of beds), or just write the two numbers.

Further reading: to decide the goal of a chart first, see [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en) in this series; for choosing figures in teaching articles, see [When Should a Teaching Article Use a Diagram](/posts/learning/2026-10-13-diagrams-in-teaching-articles-en).

## References

- [Cleveland & McGill (1984). Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods. JASA 79(387)](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf)
- [Skau & Kosara (2016). Arcs, Angles, or Areas: Individual Data Encodings in Pie and Donut Charts. EuroVis](https://kosara.net/papers/2016/Skau-EuroVis-2016.pdf)
- [Kosara & Skau (2016). Judgment Error in Pie Chart Variations. EuroVis Short Papers](https://kosara.net/papers/2016/Kosara-EuroVis-2016.pdf)
- [Hill (2025). Are pie charts evil? An assessment of the value of pie and donut charts compared to bar charts. Information Visualization 24(1)](https://journals.sagepub.com/doi/full/10.1177/14738716241259432)
- [Bailey & Gleicher (2025). Anchoring and Alignment: Data Factors in Part-to-Whole Visualization. IEEE VIS Short Papers](https://arxiv.org/pdf/2508.01881)
- [Saket, Endert & Demiralp (2019). Task-Based Effectiveness of Basic Visualizations. IEEE TVCG](https://arxiv.org/pdf/1709.08546)
- [The Economist (2017). Chart style guide v1.2](https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf)
- [Zacks, Levy, Tversky & Schiano (1998). Reading Bar Graphs: Effects of Extraneous Depth Cues and Graphical Context. J. Exp. Psych.: Applied 4(2)](https://www.tc.columbia.edu/faculty/bt2158/faculty-profile/files/argraphs_Effectsofdepthcuesandgraphicalcontext.pdf)
- [Wiederich & VanderPlas (2024). Evaluating Perceptual Judgements on 3D Printed Bar Charts. Journal of Data Science 22(2)](https://jds-online.org/journal/JDS/article/1367/file/pdf)
- [Hill & Imokhai (2025). There's more than one way to get information from infographic glyphs. Information Visualization](https://journals.sagepub.com/doi/full/10.1177/14738716251315912)
- [Heer & Bostock (2010). Crowdsourcing Graphical Perception. CHI](https://vis.stanford.edu/files/2010-MTurk-CHI.pdf)
- [Burns, Xiong, Franconeri, Cairo & Mahyar (2021). Designing with Pictographs. IEEE TVCG](https://groups.cs.umass.edu/hci-vis/wp-content/uploads/sites/33/2021/06/DesigningWithPictos_TVCG21.pdf)
