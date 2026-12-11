---
title: "Make the Point Pop Out: Focus Beats Decluttering, with One Point, One Accent Color, Everything Else Gray"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, design]
lang: en
series:
  name: "Infographic Design"
  order: 19
tldr: "Removing gridlines, borders, and extra colors alone leaves readers remembering about the same thing as the cluttered chart; they just rate it as more professional. Giving the data you want to talk about one accent color, graying out the rest, and adding one annotation in the same color made readers 2.5 to 3 times as likely to write down the intended conclusion. Work in this order: pick one point, gray everything, color only the point and write one annotation, and only then decide what to delete."
description: "The experimental evidence behind two common chart guidelines, declutter and focus: Tufte's data-ink argument, the 2021 Ajani et al. experiment that tested them separately, why emphasis should use a single feature with a large enough difference, the conflicting studies on grouping by position versus enclosure, and a cluttered, decluttered, and focused version of the same technical comparison chart."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-focus-over-declutter)

The most common advice for fixing a chart is to delete things: delete the gridlines, the border, the background color, the 3D effect, and keep only one color. The result is cleaner. But does it make readers see what you want them to see?

One experiment tested exactly that. Researchers made three versions of the same chart: cluttered, decluttered, and decluttered plus focus. Undergraduates looked at each for 10 seconds, then redrew it from memory and wrote down a conclusion. [With the decluttered version alone, readers remembered the same things as with the cluttered one](https://par.nsf.gov/servlets/purl/10350268). With an accent color and one annotation sentence added, readers were roughly 2.5 to 3 times as likely to write the conclusion the author intended.

By the end you will have an order of operations: pick one point, gray everything, color only that point and write one annotation, and decide what to delete last.

It follows "[Write down the reader's judgment before choosing a form](/posts/design/2026-12-10-infographic-task-before-form-en)" in this series: once the form is chosen, the next job is getting readers to look at the right place first. If you haven't decided whether the chart should get clicked, remembered, or understood, read [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en) first.

## Where the declutter advice comes from

The best-known version of "remove whatever doesn't carry data" is Edward Tufte's 1983 [The Visual Display of Quantitative Information](https://archive.org/details/tufte_visual_display_of_quantitative_information_low-res). He called the ink that represents data "data-ink" and argued for maximizing its share of all the ink on the page. The slogan: "Above all else show the data. Maximize the data-ink ratio. Erase non-data-ink."

What usually gets dropped is the qualifier in the body of the book: "Maximize the data-ink ratio, *within reason*." Tufte also writes that the principle gives reasonable advice for "perhaps two-thirds of all statistical graphics," and that for the rest it is ill-defined or just not appropriate.

Later research found little support for deleting as such. [Franconeri et al.'s 2021 review](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf) concludes that the evidence on whether decluttering improves aesthetic ratings is mixed, and that there is little evidence it improves objective performance. Among the studies the review cites, some found that participants actually preferred less minimal versions (Inbar et al. 2007). Another found that removing tick marks made computing averages slightly faster while removing other elements made it slower (Gillan and Richman 1994).

So deleting isn't wrong; the evidence just can't support it as the first step. What the experiments do support is something else.

## One experiment that separated "delete" from "focus"

[Ajani et al.'s 2021 Declutter and Focus](https://par.nsf.gov/servlets/purl/10350268) ([TVCG](https://doi.org/10.1109/TVCG.2021.3068337)) adapted six charts from Cole Nussbaumer Knaflic's *Storytelling with Data*, with Knaflic herself as a co-author. Each chart came in three versions:

| Version | What changed |
|---|---|
| Cluttered | One color per category, gridlines, heavy borders, background shading, tick marks, data markers, redundant numeric labels, diagonal text, 3D shading |
| Decluttered | Removed backgrounds, all color, borders, gridlines, and tick marks; horizontal text, left-aligned title, added white space, legends turned into direct labels |
| Focused | On the grayscale decluttered chart, one accent color on the data points that matter, plus one annotation sentence stating the conclusion, with its key words in the same color |

Twenty-four undergraduates each saw six charts for 10 seconds apiece, then redrew each from memory and wrote down "what conclusions can be drawn from the graph." At the end they rated all three versions side by side.

The results split in two:

- **Decluttered only**: redrawings and written conclusions were not significantly different from the cluttered version. The one rating that clearly went up was "looks professional."
- **Decluttered plus focus**: the odds of writing the intended conclusion were 2.96 times those for the cluttered version and 2.49 times those for the decluttered one. Redrawings were also more likely to include the highlighted part.

The prison chart shows the difference best. Its longest bar was "Immigration," but the point the author wanted to make was about two bars that both concerned drug offenses. Among people who saw the two unfocused versions, nobody drew or wrote about the drug trend, and about half the conclusions said immigration was the main cause of incarceration. Among those who saw the focused version, half drew the two drug bars. Left unguided, readers go to the biggest, most salient thing, which isn't necessarily your point.

The same experiment also shows where focus helps little. In the flower-seed chart, the cluttered version already had a salient set of diverging lines showing the very trend the focused version highlighted, so focus added only a small effect. If your point is already the most visible shape on the chart, focus does less; it matters most when your point is the inconspicuous part.

Four things to keep in mind when reading this result:

- The participants were 24 undergraduates, and the task was recall after 10 seconds. The authors themselves say they don't know whether the results extend to readers who can study the chart at leisure.
- The focused version added both color and an annotation sentence, so the experiment can't separate their contributions. The authors did this on purpose to maximize the contrast.
- Rewriting the title as a narrative sentence counted as part of decluttering for some charts, not something only the focused version had. Whether titles should state the conclusion is a separate question, covered in "[Should a Chart Title State the Conclusion?](/posts/design/2026-12-10-infographic-conclusion-titles-en)" in this series.
- Some participants felt the focused version "had an agenda" and trusted it less.

## Emphasize with one feature, and make the difference large

The first step in focusing is making those data points pop out at a glance. Vision research offers two rules you can use directly.

**Rely on one feature at a time.** [Healey and Enns's 2012 review](http://web.archive.org/web/2020/http://www.csc.ncsu.edu/faculty/healey/download/tvcg.12a.pdf) summarizes that in a large set of elements, a target that differs by one feature (a different color, a different size) can be found within about 200–250 milliseconds. A target that can only be told apart by a combination of two features (say, "red and square") requires searching item by item. Their advice is that "the most important data attributes should be displayed with the most salient visual features." So change one thing about the emphasized data point: everything else gray, that one red. Don't make it "a bit thicker, slightly orange, with a dashed outline" and expect readers to put it together.

**Make the difference large enough.** [Mairena et al.'s study of emphasis effects](https://hci.usask.ca/wp-content/cache/mendeley-file-cache/668cb985-b192-30ca-84de-31114a9bce59.pdf) tested color, size, and blur as emphasis on artificial scatterplots and on real charts from the MASSVIS dataset. For each, the bigger the difference, the more prominent, rather than a simple on/off. A pale blue among grays and a saturated red among grays are two different strengths of emphasis.

Which feature is most prominent varies between studies. Mairena et al. found color the least prominent and blur the most; [Lee et al. 2026](https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf) found hue and area had the highest pop-out rates (how often the target was found at a glance), and recommend prioritizing hue over luminance or saturation when pop-out is the goal. The chart types, exposure times, and magnitudes differed. For anyone making charts, the takeaway is: pick one feature, widen the gap, then shrink the chart and glance at it to confirm it actually pops out. Having "added a color" isn't enough.

When you use color, newsroom practice matches the experiments. [Datawrapper's advice](https://www.datawrapper.de/blog/emphasize-with-color-in-data-visualizations) is to gray out all categories first, then color the important one. Which colors, how many, and how to handle color blindness are covered in "[Five Colour Decisions for a Chart](/posts/design/2026-12-10-infographic-color-decisions-en)" in this series.

## Grouping: place things together, or box them

The other half of getting readers to look at the right place is deciding what they compare first. Two studies here seem to point in opposite directions.

**In data charts, position beats color.** [Xiong Bearfield et al. 2023](https://arxiv.org/pdf/2310.02076) asked readers to look at grouped bar charts and type the first conclusion that came to mind. Readers compared groups before individual bars, and what decided which bars formed a group was mainly spatial proximity; shared color was a weaker cue. More importantly, once readers had grouped the bars one way, they stopped considering other groupings. So if you want readers to compare A and B, put A and B next to each other rather than placing them apart and coloring them the same.

**In concept diagrams, boxes work well.** [Bae and Watson 2014](https://vis.cs.ucdavis.edu/vis2014papers/TVCG/papers/1973_20tvcg12-bae-2346998.pdf) showed participants a visual with multiple levels of grouping and had them rebuild the hierarchy they saw using folders. Multiple reinforcing grouping cues worked best, enclosure (common region) was particularly effective at communicating structure, and alignment alone was weak.

The materials differ: one is bar charts, the other is hierarchical structure. No single experiment has directly compared position and enclosure on data charts. In practice you can split it like this:

- Data charts: place things that should be compared next to each other; don't rely on color to bind scattered elements into a group.
- Concept diagrams with two or more levels: use boxes for the outer level and position or color for the inner level, so several cues point to the same grouping.

This doesn't conflict with "don't put text in boxes": that rule is about annotation text, while this is about using a box to say "these belong together."

## Example: one technical comparison chart, three versions

Here's a fictional dataset: six embedding APIs, 1,000 requests each, measuring p95 latency. Your team currently uses D and wants to convince your manager to switch.

**Cluttered.** One color per service, dashed gridlines, background shading, a heavy border, 3D shading, diagonal labels, numbers with two decimal places, and a legend.

![Cluttered version: six 3D vertical bars in different colors with gridlines, background shading, a legend, and diagonal labels](/images/posts/2026-12-10-infographic-focus-over-declutter/cluttered-en.svg)

**Decluttered.** Color, gridlines, border, and 3D removed; horizontal bars sorted from largest to smallest with values at the ends. Much cleaner, but the chart doesn't say which bar is yours or what to look at.

![Decluttered version: six identical gray horizontal bars sorted largest to smallest with values at the ends](/images/posts/2026-12-10-infographic-focus-over-declutter/decluttered-en.svg)

**Focused.** Only three more changes: D turns red and everything else light gray; next to D, "the service we use now" in the same red; next to A, a gray note on how much switching would save. The title also becomes a conclusion; the trade-offs of that step are left to "[Should a Chart Title State the Conclusion?](/posts/design/2026-12-10-infographic-conclusion-titles-en)"

![Focused version: D's bar is red and the rest light gray, with a same-color note "the service we use now"; the title says D's p95 latency is more than double the other five](/images/posts/2026-12-10-infographic-focus-over-declutter/focused-en.svg)

The differences between the three:

| | Cluttered | Decluttered | Focused |
|---|---|---|---|
| What readers see first | The most eye-catching colors, the legend | The longest bar, D | Red D, and that it's "ours" |
| Emphasis feature | None (six colors cancel each other out) | None (only length differs) | Just one: hue, red against gray |
| Conclusion readers take away | Uncertain | "D is slowest" | "Our D is slowest; switching to A saves 440 ms" |

In this example D is already the longest bar, so the decluttered version makes it fairly visible; what the focused version adds is "this one is ours" and "here's what to do." If your point were that B and C differ by only 30 ms and are interchangeable, those two bars would be invisible in the decluttered version, and focus would be the only way to get readers to see them.

## When not to focus

Focusing picks a conclusion for the reader, which doesn't suit every situation. Ajani et al. list several themselves:

- **You don't know the point yet.** If you're bringing data to a meeting to hear what people see, or to brainstorm, hold off on the accent color.
- **There are too many points.** Four accent colors for four messages turns the chart back into the cluttered version. Split it into four charts, or use a table. Ajani et al.'s own results figures aren't focused, because there were too many trends to highlight.
- **Readers may feel sold to.** Some participants said the focused version "had an agenda" and trusted it less. What you emphasize must be something actually visible in the chart, and the annotation should only say what the data supports.

## What you can do tonight

Take a chart you made recently (a slide, a technical doc, a weekly report) and fix it in this order:

1. **Write one sentence.** Next to the chart, write "the one thing readers should remember," for example "Our D is the slowest." If you can't, you're in the first case of the previous section; don't focus yet.
2. **Gray everything.** Set all the data to the same mid-gray.
3. **Color only the point.** Give the data points that your sentence mentions one saturated accent color. Change only the color; don't also make them bold, boxed, or a different shape.
4. **Write one annotation with matching key words.** Place it next to the emphasized data, not in a legend.
5. **Shrink it and glance for one second.** Scale the chart to phone width, or step back and look for one second. If the first thing you see isn't what your sentence says, go back to step 3 and widen the gap.
6. **Delete last.** Now decide whether gridlines, borders, and tick marks stay. If readers need to read values far from the axis labels (say, a point in the top right that has to be traced back to the scale on the left), keep light gridlines.

## Self-check

**1.** Go back to the three charts above and answer two questions for each: what will readers see first, and what feature does the chart use for emphasis?

<details>
<summary>Answer</summary>

- Cluttered: the first glance usually lands on the tallest blue bar or the legend on the right; six colors compete for attention and there is no single emphasis feature. Readers have to decide what to look at, and the conclusion varies by person.
- Decluttered: the first glance goes to D, the longest bar; length is the only difference. Readers will read "D is slowest," but won't know D is the one you use or what you want them to do.
- Focused: the first glance goes to the red D and the red text next to it; the only emphasis feature is hue (red against gray), and the annotation's key words use the same red, tying data and conclusion together.

</details>

**2.** A colleague's chart emphasizes one bar by making it "bold, orange, and with a dashed outline" all at once. What would you change?

<details>
<summary>Answer</summary>

Stacking three features doesn't make the bar easier to spot; it makes the chart busier. Keep one: gray out the other bars, make the emphasized one saturated orange, and drop the bold and the dashed outline. If it still doesn't pop when shrunk, lighten the other grays rather than adding a second feature.

</details>

**3.** A grouped bar chart is meant to let readers compare revenue for the "Taipei store" and the "Kaohsiung store," but the two bars sit at opposite ends of the chart, so the author colored them the same. Is that enough?

<details>
<summary>Answer</summary>

No. In bar charts readers group mainly by position, and shared color is a weaker cue; once readers have grouped by position, they don't consider other groupings. Place the two bars next to each other, then decide whether to add an accent color.

</details>

## References

- [Ajani et al., Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication (IEEE TVCG, 2021)](https://par.nsf.gov/servlets/purl/10350268)
- [Franconeri et al., The Science of Visual Data Communication: What Works (Psychological Science in the Public Interest, 2021)](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)
- [Tufte, The Visual Display of Quantitative Information (1983, archive.org scan)](https://archive.org/details/tufte_visual_display_of_quantitative_information_low-res)
- [Healey & Enns, Attention and Visual Memory in Visualization and Computer Graphics (IEEE TVCG, 2012)](http://web.archive.org/web/2020/http://www.csc.ncsu.edu/faculty/healey/download/tvcg.12a.pdf)
- [Mairena, Dechant, Gutwin & Cockburn, A Baseline Study of Emphasis Effects in Information Visualization](https://hci.usask.ca/wp-content/cache/mendeley-file-cache/668cb985-b192-30ca-84de-31114a9bce59.pdf)
- [Lee et al., Revisiting Channel Effectiveness: A Multi-Dimensional Evaluation with Primitive Visual Stimuli (IEEE TVCG, 2026)](https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf)
- [Xiong Bearfield, Stokes, Lovett & Franconeri, What Does the Chart Say? Grouping Cues Guide Viewer Comparisons and Conclusions in Bar Charts (2023)](https://arxiv.org/pdf/2310.02076)
- [Bae & Watson, Reinforcing Visual Grouping Cues to Communicate Complex Informational Structure (IEEE TVCG, 2014)](https://vis.cs.ucdavis.edu/vis2014papers/TVCG/papers/1973_20tvcg12-bae-2346998.pdf)
- [Datawrapper, How to emphasize with color in data visualizations](https://www.datawrapper.de/blog/emphasize-with-color-in-data-visualizations)
- [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en)
