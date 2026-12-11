---
title: "Where the Words Go: Direct Labels, Legends, Leader Lines and How Much to Annotate"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, learning-science]
lang: en
series:
  name: "Infographic Design"
  order: 30
tldr: "By default, write series names at the end of each line and drop the legend; put the trend in the title and pin numbers and outside events to the data points they describe. Readers like heavily annotated charts best, but when comprehension is tested a full paragraph of text often scores highest, and readers of non-English native-language annotations did worse at the third annotation, so test annotation volume separately instead of trusting preference."
description: "Evidence and use cases for direct labels, legends and leader lines: the spatial contiguity principle, the back-and-forth cost of legends, Stokes et al. 2022 on preference and text placement, Arunkumar et al. 2025 on bilingual readers' comprehension, and step-by-step instructions for turning a legend chart into a directly labelled one."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-annotation-legends)

At the 1900 Paris Exposition, the sociologist W. E. B. Du Bois and his students showed a set of hand-drawn statistical charts on the population, education and work of Black Americans. One of them, "City and Rural Population. 1890", draws Georgia's rural population as a long red band wound into a spiral, with the city populations as short diagonal strokes beside it. Nobody can compare the lengths of a spiral and a diagonal by eye. Elijah Meeks, commenting on the chart, put it this way: Du Bois knew readers could not compare those lengths, [so he wrote the numbers next to them](https://nightingaledvs.com/exploring-the-craft-and-design-of-w-e-b-du-bois-data-visualizations-part-3/).

More than a century later, chart makers face the same questions. Do series names go in a legend or next to the lines? Should the numbers be written out? How many sentences should one chart carry? Below I separate three ways of placing words, look at how far the evidence supports each, and end with steps for turning a legend chart into a directly labelled one. How to write the title itself has its own article in this series, "[Should a chart title state the conclusion?](/posts/design/2026-12-10-infographic-conclusion-titles-en)"; this one focuses on the words on the chart, outside the title.

## Three ways to place words

| Method | What it looks like | What the reader has to do |
|---|---|---|
| Legend | A key outside the plot: orange = Plan A | Look at a line, find the swatch, read the name, go back to the line |
| Direct label | The name sits at the end of the line or next to the bar, in the same colour | Read the name while looking at the line |
| Annotation (with a leader line if needed) | A sentence pinned to a point or range, sometimes with a thin line pointing at it | Read one sentence and learn why this spot matters |

The first two answer "what is this?"; the third answers "what happened here?". I compare the first two, then turn to what an annotation should say, where it goes and how many to use.

## Words next to their referent: the most solid finding

Multimedia learning research has a "spatial contiguity principle": text placed next to the part of the picture it describes is learned better than text placed far away. Richard Mayer's 2024 review lists [a median effect size of d = 0.82](https://link.springer.com/article/10.1007/s10648-023-09842-1) (the two groups' average scores differed by about 0.8 standard deviations) across 9 experiments from his own lab, one of the larger effects in his table. Because the figure comes from one lab it may run high; an independent meta-analysis (Schroeder & Cenkci 2018, paywalled, abstract only) points the same way. Most of these experiments used science teaching diagrams rather than news charts, but the logic carries over: every trip the eye makes back and forth is one more thing to hold in mind.

A legend is exactly that kind of trip. Franconeri and colleagues' 2021 [review of visual data communication](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf) shows the cost with a demonstration figure. With a colour legend you keep looking between the chart and the key; try to memorise the key first and you hit the limit of working memory. The review cites a 1993 experiment by Lohse in which people answered questions faster and more accurately when data were labelled directly rather than through a legend. Its advice: use direct labels instead of legends whenever possible. Eye tracking shows the same cost: in [Borkin et al. 2016](http://olivalab.mit.edu/Papers/07192646.pdf), the legend was among the elements readers went back to most often (the experiment is covered in the series paper guide "[What Makes a Chart Memorable](/posts/design/2026-12-10-infographic-borkin-memorability-en)").

There is counter-evidence. Chun (2020) ran an online experiment with three news charts from three major US newspapers and [concluded that direct labelling offered no advantage over a legend](https://doi.org/10.1080/15551393.2020.1749842). Charts with annotations were not understood any better than charts without them (paywalled; I could read only the abstract, which does not give the sample size). So "direct labels make readers understand more" is not a law. The safer statement is that direct labels are at least no worse and save the back-and-forth, which makes them a cheap default.

Legends still have their place:

- **Colour encodes a continuous value.** The colour scale of a heatmap or choropleth cannot be written cell by cell, so the scale legend is the only way to look values up. Franconeri's review also names this exception: legends that let readers index values that labels cannot.
- **Narrow phone screens.** On desktop, Datawrapper labels line and pie charts directly by default; [on mobile, where space is tight, it shows the colour key at the top](https://www.datawrapper.de/blog/text-in-data-visualizations).
- **One key serving many small charts.** Small multiples (the same chart split into a row of small panels by category or region, all on the same axes) that share a legend are cleaner than labelling every panel.

## Which words go where

Once you label directly, the next question is what annotations should say and where to put them. [Stokes et al. 2022](https://arxiv.org/pdf/2208.01780) showed 302 online participants in the US nine fictional line charts. Each chart carried a different kind of content in its title or annotations, and participants then wrote down their takeaways. The researchers split chart text into four levels:

1. Describing the axes and what each colour stands for, such as "approval rating, 2015–2020"
2. Statistics, such as "maximum"
3. Perceptible trends, such as "steep fall slows to a steady decrease"
4. Outside context, such as "president starts a popular initiative"

Different levels stuck best in different places:

- **Trends in the title.** A trend written as the title was the version most often echoed in readers' takeaways.
- **Numbers and outside context next to the relevant data point, marked with a dot.** Context placed at the data point was about 1.9 times as likely to be echoed as the same context written as the title.
- **Axis descriptions next to the axis.** But this kind of text rarely becomes a takeaway anyway; writing "the x-axis shows years" does not make anyone remember anything.

This is one of the design guidelines the authors draw up in the paper. As chart-making moves: one trend sentence in the title, one number next to the point it describes, one outside event at the moment it happened. Here are two versions of the same fictional data.

<img src="/images/posts/2026-12-10-infographic-annotation-legends/legend-version-en.svg" alt="Legend version of a line chart titled 'Monthly support tickets by plan'. Three lines for Plans A, B and C are identified only by a legend below the chart. Readers must match colours to tell the lines apart and cannot see what happened in June." width="640" height="420">

<img src="/images/posts/2026-12-10-infographic-annotation-legends/direct-label-version-en.svg" alt="Directly labelled version titled 'Tickets on Plan A halved after the help page launched'. The plan names are written at the end of each line in matching colours. A dashed line in June is labelled 'Self-service help page, June', and Plan C's December point has a dot and the note 'Dec: 1,240, the high'." width="640" height="420">

The second version adds three short pieces of text and removes the legend. Readers no longer match colours, and they do not have to guess where the June turn came from.

## Readers like more words; that does not mean they read more accurately

The other widely cited result from Stokes et al. is that readers liked the most heavily annotated version best. Participants ranked several versions of the same data: axes only, a title plus one annotation, a chart full of story annotations, and a paragraph of plain text. Whether they described themselves as chart people or text people, the most annotated chart came out on top and the axes-only version came last. Another 14% ranked the plain-text paragraph first.

Note what was measured: rankings, not accuracy. The result is often retold as "heavily annotated charts work best", but the study did not test whether readers read the charts correctly.

[Arunkumar, Padilla and Bryan 2025](https://arxiv.org/pdf/2503.14965) did test accuracy. They recruited over a thousand computer science undergraduates in the UAE and India, each fluent in English and in Arabic or Tamil. Participants saw English and native-language versions of six chart types, from bar and pie charts to scatterplots and heatmaps, and picked the true conclusions from five statements. The results did not match the preference rankings:

- **A full paragraph of text was the most accurate**, in all three languages.
- **More English annotations meant higher accuracy**; versions with only a title or no text did worst.
- **Native-language annotations got worse at three**: going from two to three annotations in Tamil or Arabic lowered accuracy.
- **Preferences split**: with English charts, participants preferred the densest annotations; with native-language charts, they preferred plain text or almost no text.

Read the limits alongside the results. The correct answers were written to match the annotations, and the authors themselves note that this kind of question favours text-heavy versions. All participants were computer science students, and the Arabic charts kept a left-to-right layout. Chinese readers were not tested.

Annotations have one more side effect. [Li et al. 2025](https://dl.acm.org/doi/10.1145/3706598.3713831) found that data facts written on a chart deepen confirmation bias when they agree with what readers already believe, and that the effect grows when they are paired with visual annotations. Annotations make readers trust the spot you point at, so pointing at the wrong spot, or at only one side, does more damage too.

## How many: three limits

The evidence does not give an optimal number of annotations, but it is enough to set limits you can work with:

1. **Start with three annotations or fewer.** Amanda Cox, a graphics editor at The New York Times, once said that [if you annotate three points in a scatterplot she is probably good](https://simplystats.github.io/2012/06/01/interview-with-amanda-cox-graphics-editor-at-the-new/), even if she is not comfortable reading scatterplots. That is newsroom experience, not an experiment. In Arunkumar et al., accuracy was still rising at three English annotations but dropped at the third native-language one, so treat three as a ceiling, not a target.
2. **Every annotation should be something worth taking away.** Before writing one, ask whether the reader is better off remembering it. Sentences that restate the axes go first.
3. **For annotations not in English, use one fewer and add a paragraph below the chart.** One of Arunkumar et al.'s recommendations is to put a full text summary below or beside complex charts instead of packing long explanations into the plot. Chinese readers have not been tested; the cautious move is to follow the native-language result: two short annotations on the chart, the full explanation in the caption.

For leader lines, the BBC approach is enough. The [BBC's R graphics cookbook](https://github.com/bbc/rcookbook/blob/master/index.Rmd) advises removing the legend and labelling data directly with text annotations. In its example code, annotations are grey text on white with no box, and leader lines are thin grey lines that may curve slightly. The grey keeps the words and lines behind the data.

## Tonight: turn one legend chart into a directly labelled chart

Take a recent line or bar chart of yours that has a legend and work through these steps in order:

1. **Cover the legend and look again.** If you cannot tell the lines apart, write each name at the end of its line in the line's colour. When line ends crowd together, nudge the labels apart and draw a short line back.
2. **Put one trend sentence in the title.** Say only what the chart visibly shows; for details see "[Should a chart title state the conclusion?](/posts/design/2026-12-10-infographic-conclusion-titles-en)" in this series.
3. **Pick one number readers should remember.** Put a dot on that point and write the number with its unit next to it ("1,240 tickets", not just "1,240").
4. **Find one outside event that explains a turn.** Draw a dashed line at that moment and add one line of text.
5. **Count the annotations.** Above three, cut the one that restates an axis first. For non-English charts, keep two and move the rest into the caption.
6. **Test "like" and "understand" separately.** Show both versions to three people who have not seen them. First ask which they prefer, then ask each person three questions with right answers ("Which plan fell the most?"). Record the two results separately and do not let the first stand in for the second. For how to design that test, see [Clicked, remembered and understood are three different goals](/posts/design/2026-12-10-infographic-click-remember-understand-en).

Direct labels have one more benefit for colour-coded lines: colour-blind readers no longer have to match colours against a legend. The same labels are ready-made material for alt text for readers who cannot see the chart; how to write it is covered in this series' "[Beyond Alt Text: Getting the Point of a Chart to Readers Who Can't See It](/posts/design/2026-12-10-infographic-accessibility-beyond-alt-en)", and the site's article on [accessibility in teaching articles](/posts/learning/2026-10-14-accessibility-in-teaching-articles-en) is a useful companion.

## Check yourself

**Question 1:** A heatmap shows server errors by hour over a week (24 × 7), with darker cells meaning more errors. Should you remove the colour-scale legend and label directly?

<details>
<summary>Suggested answer</summary>

No. Colour encodes a continuous value and 168 cells cannot each carry a label, so the scale legend is the only way to look values up. What you can add is one or two annotations, for example next to the darkest cell: "Mon 09:00, 412 errors, deploy window", to point readers at what matters.

</details>

**Question 2:** A line chart has five lines labelled at their ends, plus five notes: "x-axis is month", "y-axis in thousands of dollars", "peak", "price increase in March", "overall upward". How would you cut and revise them?

<details>
<summary>Suggested answer</summary>

"Overall upward" is a trend: move it into the title and make it specific ("Revenue kept rising after the March price increase"). "x-axis is month" and "y-axis in thousands of dollars" are axis descriptions: put them in the axis labels, not in annotations. Give "peak" a number and unit and pin it to that point. Keep "price increase in March" at the March position. You end up with two annotations and a conclusion title.

</details>

**Question 3:** A colleague says, "Research shows readers like heavily annotated charts best, so more annotations are always better." How would you answer?

<details>
<summary>Suggested answer</summary>

That study (Stokes et al. 2022) measured preference rankings, not accuracy. In the experiment that did measure accuracy, a full paragraph of text often scored highest, and with non-English native-language annotations a third annotation made things worse; none of these studies tested Chinese readers. So you can annotate generously, but every annotation has to earn its place, and you should check with comprehension questions rather than only asking what people like.

</details>

## References

- Forrest, J. (2018). [Exploring the Craft and Design of W.E.B. Du Bois' Data Visualizations (Part 3)](https://nightingaledvs.com/exploring-the-craft-and-design-of-w-e-b-du-bois-data-visualizations-part-3/). *Nightingale*. (Includes Elijah Meeks's comment on the Du Bois spiral.)
- Mayer, R. E. (2024). [The Past, Present, and Future of the Cognitive Theory of Multimedia Learning](https://link.springer.com/article/10.1007/s10648-023-09842-1). *Educational Psychology Review*, 36.
- Schroeder, N. L., & Cenkci, A. T. (2018). [Spatial Contiguity and Spatial Split-Attention Effects in Multimedia Learning Environments: a Meta-Analysis](https://doi.org/10.1007/s10648-018-9435-9). *Educational Psychology Review*, 30. (Abstract only.)
- Franconeri, S. L., Padilla, L. M., Shah, P., Zacks, J. M., & Hullman, J. (2021). [The Science of Visual Data Communication: What Works](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf). *Psychological Science in the Public Interest*, 22(3).
- Borkin, M. A., Bylinskii, Z., et al. (2016). [Beyond Memorability: Visualization Recognition and Recall](http://olivalab.mit.edu/Papers/07192646.pdf). *IEEE TVCG*.
- Chun, R. S. (2020). [Giving Guidance to Graphs: Evaluating Annotations of Data Visualizations for the News](https://doi.org/10.1080/15551393.2020.1749842). *Visual Communication Quarterly*, 27(2). (Abstract only.)
- Muth, L. C. (2022). [What to consider when using text in data visualizations](https://www.datawrapper.de/blog/text-in-data-visualizations). Datawrapper Blog.
- Stokes, C., Setlur, V., Cogley, B., Satyanarayan, A., & Hearst, M. A. (2022). [Striking a Balance: Reader Takeaways and Preferences when Integrating Text and Charts](https://arxiv.org/pdf/2208.01780). *IEEE TVCG*.
- Arunkumar, A., Padilla, L., & Bryan, C. (2025). [Lost in Translation: How Does Bilingualism Shape Reader Preferences for Annotated Charts?](https://arxiv.org/pdf/2503.14965) CHI 2025.
- Li, Davidson, Xiong Bearfield, & Wall (2025). [Confirmation Bias: The Double-Edged Sword of Data Facts in Visual Data Communication](https://dl.acm.org/doi/10.1145/3706598.3713831). CHI 2025.
- Simply Statistics (2012). [Interview with Amanda Cox, Graphics Editor at the New York Times](https://simplystats.github.io/2012/06/01/interview-with-amanda-cox-graphics-editor-at-the-new/). *Simply Statistics*.
- BBC Visual and Data Journalism. [BBC Visual and Data Journalism cookbook for R graphics](https://github.com/bbc/rcookbook/blob/master/index.Rmd). GitHub.
