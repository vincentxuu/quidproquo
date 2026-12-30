---
title: "Which Newsroom Chart Rules Have Evidence: Direct Labels, Gray-Plus-One-Accent and Zero-Based Bars Are Safe; Legends and Boxes Depend on Context"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, journalism, design]
lang: en
series:
  name: "Infographic Design"
  order: 37
tldr: "Of the chart rules published by the FT, BBC, The Economist, Reuters, The New York Times and Datawrapper, only three are both shared by everyone and backed by experiments: label data directly instead of using a legend, gray out everything except one accent color, and start bar charts at zero. Rules like keeping categories to about four and not hiding important content in hover tooltips are shared but untested. Whether to use a legend, whether to draw boxes and whether line charts must start at zero are points where the guides disagree, so they depend on the reader and the setting."
description: "Going back to the FT Visual Vocabulary, the BBC R cookbook, The Economist's style guide, Reuters' component library, NYT editors' talks and Datawrapper's blog, this post sorts newsroom chart rules into three columns: shared and tested, shared but untested, and in conflict. It also covers three common misattributions (BBC #dddddd, FT and zero, FT's annotation experiment) and rewrites one branch-satisfaction bar chart rule by rule."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-newsroom-rules-evidence)

The quickest way to make better charts is usually to copy the big newsrooms. The FT, the BBC, The Economist, Reuters and The New York Times have all published how they make charts, and Datawrapper's blog lays out a full set of advice too. Can you follow these rules as they are? Which ones rest on experiments, and which are just one paper's habits?

After reading all six sets of rules in the original and checking them against research, the rules fall into three columns:

1. **Shared and tested**: label data directly instead of using a legend, gray out everything except one accent color, start bar charts at zero. These three can be your defaults.
2. **Shared but untested**: keep categories few, cite the source, don't hide important content in tooltips. Following them costs nothing; just don't call them "proven by research."
3. **In conflict**: legends, boxes, whether line charts start at zero, what the title says. For these, first ask who the reader is and where the chart will be used.

"Shared" here means every house that addresses the rule points the same way and none contradicts it; it doesn't mean all six wrote it down.

By the end you'll have a short list you can follow safely, and you'll know which rules need a question about context first. Experimental details live in their own posts; here you get the conclusion and a link. If you're new to the series, start with [Infographic Design: Series Overview](/posts/design/2026-12-10-infographic-design-series-intro-en).

## What the six newsrooms have published

First, the material being compared. What each newsroom has made public varies a lot: some publish rule lists, others only default values in code.

| Newsroom | Public material | Kind |
|---|---|---|
| Financial Times (FT) | The [Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md) chart chooser, plus a [write-up of a talk](https://gijn.org/stories/data-visualization-storytelling-tips-john-burn-murdoch/) by chief data reporter John Burn-Murdoch | Chart-choice guide plus a second-hand summary |
| BBC | The [R cookbook](https://github.com/bbc/rcookbook/blob/master/index.Rmd) and the [bbplot package](https://github.com/bbc/bbplot) | Tutorial and code defaults |
| The Economist | Its [2017 chart style guide](https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf), plus visual journalist Sarah Leo's [review of past mistakes](https://medium.economist.com/mistakes-weve-drawn-a-few-8cdd8a42d368) | Style spec plus case studies |
| Reuters | The [graphics-components library](https://github.com/reuters-graphics/graphics-components) | Colors, type scale and other code settings |
| The New York Times | An [interview with graphics editor Amanda Cox](https://simplystats.github.io/2012/06/01/interview-with-amanda-cox-graphics-editor-at-the-new/) and Archie Tse's [Malofiej 2016 slides](https://raw.githubusercontent.com/archietse/malofiej-2016/master/tse-malofiej-2016-slides.pdf) | Editors' experience |
| Datawrapper | Blog posts such as [Emphasize with color](https://www.datawrapper.de/blog/emphasize-with-color-in-data-visualizations) and [Text in data visualizations](https://www.datawrapper.de/blog/text-in-data-visualizations) | A tool vendor's advice |

What Reuters publishes is almost entirely text colors, accent colors and type-scale ratios. Those are style settings, not rules about helping readers understand, so Reuters shows up less below. Point sizes and gridline weights differ from house to house anyway; their job is to make one paper's charts look consistent, so they're out of scope here.

## Column one: shared and tested

### Label directly, skip the legend

In his talk, the FT's Burn-Murdoch showed an early COVID chart that made readers check back and forth between legend and lines; the revision put country names directly on the lines. The BBC cookbook says to remove the legend because "it's better to label data directly with text annotations." Datawrapper also says to remove the color key and label categories directly.

On the research side, [Franconeri et al.'s 2021 review](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf) cites a 1993 experiment: when data were labeled directly, people answered questions faster and more accurately than with a legend. The review's advice is "instead of legends, use direct labels whenever possible." Counter-evidence and exceptions are in [Where the Words Go: Direct Labels, Legends, Leader Lines and How Much to Annotate](/posts/design/2026-12-10-infographic-annotation-legends-en).

### Gray everything, keep one accent color

As the write-up of Burn-Murdoch's talk puts it, a red line in a sea of gray lines stands out immediately. Datawrapper recommends graying out all colored categories first, then coloring the point. The Economist lowers the opacity of unlabeled points instead of changing their color, because "a change of colour often implies a categorical change."

This one is tested too. When a chart had one accent color, one annotation and a conclusion title together, readers were more likely to write down the intended conclusion afterwards. Removing gridlines and borders alone had no such effect. The experiment added these together, so it can't say how much graying out the rest, or the single accent color, does on its own. The design and limits of that experiment are in [Make the Point Pop Out: Focus Beats Decluttering, with One Point, One Accent Color, Everything Else Gray](/posts/design/2026-12-10-infographic-focus-over-declutter-en).

### Start bar charts at zero

In its magnitude section, the FT's Visual Vocabulary says column charts "must always start at 0 on the axis." The first case in The Economist's mistakes review is a truncated bar chart that shrank Labour leader Jeremy Corbyn's Facebook likes; the redesign shows his bar in full.

[An experiment by Correll, Bertini and Franconeri (2020)](https://arxiv.org/pdf/1907.02035) confirmed that truncation makes differences feel bigger. Visual cues that say "this axis is cut," such as a broken-axis mark or a gradient, didn't undo it. Follow this rule, but note one thing: in the same experiment, truncated line charts also made differences feel bigger, about as much as bar charts did; the experiment found no reliable difference between the two. Whether lines should start at zero is in column three.

## Column two: shared but untested

These rules point the same way across newsrooms, but no experiment tests them directly. Following them costs nothing; just know they are experience, not research findings.

- **Keep categories few**: The Economist's style guide says "any more than 4 categories is probably too many and you should have a rethink," and to use gray for "other." Japanese diagramming guides often recommend 2 to 4 colors too, for example the [diagram rules from Fukuoka Information Business Center](https://fbicenter.co.jp/blog/20240523_figure-point) (in Japanese). The numbers differ; the direction agrees.
- **Don't hide important content in tooltips**: In his 2016 slides, the NYT's Tse wrote that if you make a tooltip or rollover, "assume no one will ever see it." The slides cite the paper's observation that readers weren't getting to all the interactive content, with no numbers attached. The 85% often quoted alongside it is a single button's click rate that his colleague Gregor Aisch published in 2017, not a measure of whether readers looked at the chart; see [How The New York Times Graphics Desk Works](/posts/design/2026-12-10-infographic-nyt-graphics-en).
- **Words should point out the pattern**: Cox says the words in a graphic should highlight the relevant pattern "and not merely say 'Here is some data'"; annotate three points in a scatterplot and she's probably good. The write-up of the FT talk also says a bit of text annotation goes a long way. These are editors' experience; the study showing readers like heavy annotation measured preference, not whether they read the chart accurately.
- **Say where the numbers come from**: BBC templates put "Source:" in the bottom-left corner. When numbers are disputed, Reuters goes further. At the 1 July 2019 march in Hong Kong, the organizers' estimate was nearly three times the police figure, so Reuters sent a team to elevated spots along the route to count for itself. It drew where it counted, when it counted and how many it counted in each time slot, [arriving at an estimate of 227,000](https://www.informationisbeautifulawards.com/showcase/4106-mass-movement) ([Reuters article](https://www.reuters.com/article/uk-hongkong-extradition-crowdsize/mass-movement-counting-marchers-in-hong-kong-idUKKCN1TZ15A/)). We found no experiment on whether showing the method raises reader trust.

## Column three: in conflict, depends on context

| Issue | One side | Other side | How to decide |
|---|---|---|---|
| Legends | FT, BBC cookbook, Datawrapper: label directly | BBC's own bbplot puts the legend on top by default; Datawrapper's mobile view moves the legend to the top; the [C4 model](https://c4model.com/diagrams/notation) for software architecture says "all diagrams should have a key/legend" | Readers who look once and leave: label directly. Technical diagrams that people consult repeatedly and that use many symbols: keep a legend |
| Boxes | The same Japanese diagram rules: remove shape outlines, and use a fill if you need to enclose something | Diagram instructor Yumiko Hidaka lists "enclosing" as one of [three basic parts](https://www.softbank.jp/sbnews/entry/20230523_02) (in Japanese); C4 diagrams are boxes and lines by design | Boxes read as "these belong together." Box only when you mean to group; if you just want tidy text, use a fill or white space |
| Lines from zero | The FT only requires columns to start at zero; its line section even lists three articles saying lines don't have to | The Economist's review cites a rule of thumb: when a line chart doesn't start at zero, leave at least a third of the plot area (the space inside the axes) empty below the line | Correll's experiment found lines are exaggerated by truncation just the same; the authors suggest setting the range by how large a change is meaningful |
| Titles | Newsrooms: state the conclusion | C4: state the diagram type and scope | Conclusion titles save effort but can steer readers; see [Should a Chart Title State the Conclusion? Less Effort, Better Recall, and the Risk of Steering Readers](/posts/design/2026-12-10-infographic-conclusion-titles-en) |

Behind the legend and box conflicts is most likely a difference in readers. A news chart is read once; a technical document is consulted again and again. Unfortunately, no study compares the two directly, and we found no experiment on whether concept diagrams are easier to read with boxes or without; what a box in a concept diagram is usually read to mean is covered in "[Boxes, Lines and Arrows Are Not Decoration](/posts/design/2026-12-10-infographic-boxes-lines-arrows-en)".

## Three misattributions the originals correct

Retold often enough, a few of these rules ended up under the wrong name or stretched too far:

1. **"The BBC rule: everything except the highlight is #dddddd light gray."** #dddddd appears twice in the BBC cookbook: once for the connecting lines in a dumbbell chart, and once in the "colour bars conditionally" section, which colors one bar blue and the rest #dddddd to demonstrate the syntax. Both are example code; neither is stated as a rule. "Gray everything first" is Datawrapper's advice.
2. **"The FT says the axis must always start at zero."** The FT says that only for column charts. For lollipop charts it says they do "not HAVE to start at zero (but preferable)," and for line charts it makes no such demand.
3. **"FT's experiment proved heavily annotated charts work best."** The talk write-up says "the most successful version was the chart with a strong narrative title and multiple explanatory annotations." The underlying study measured which version readers ranked highest, not whether they read it more accurately. The same write-up's eye-tracking claim, that readers move in a "Z" from title to axes to data, comes with no citation either.

## Example: one chart, rule by rule

Here is a made-up branch-satisfaction chart built the way software defaults often go: five colors, a legend on the right, a value axis starting at 80, no source.

<img src="/images/posts/2026-12-10-infographic-newsroom-rules-evidence/before-en.svg" alt="The column chart before the rewrite. Title: 2026 customer satisfaction by branch. Five columns in different colors, a vertical axis from 80 to 90, names in a legend on the right. Kaohsiung's column looks a third as tall as Taipei's. No data source." width="640" height="420">

Applying the three columns one rule at a time:

| Rule | Column | Change to this chart |
|---|---|---|
| Bars from zero | One | Axis now runs 0 to 100. What looked like a threefold gap is 6 points |
| Direct labels | One | Legend removed; branch names sit to the left of each bar |
| Gray plus one accent | One | The chart is for a managers' meeting about Kaohsiung, so Kaohsiung is red and the other four gray |
| Few categories | Two | Five branches is more than four, but with only one color readers don't have to remember swatches, so no need to split |
| Cite the source | Two | A source line in the bottom-left corner |
| What the title says | Three | The meeting is about Kaohsiung, so a conclusion title fits; for a monthly report where each branch looks up its own score, a neutral title is better |
| Boxes | Three | A single data chart has nothing to group, so no box |

<img src="/images/posts/2026-12-10-infographic-newsroom-rules-evidence/after-en.svg" alt="The horizontal bar chart after the rewrite. Title: Kaohsiung scores lowest, 6 points behind Taipei. Subtitle: customer satisfaction out of 100, made-up data. Five bars start at zero; Taipei 89, Hsinchu 88, Taichung 87 and Tainan 86 are gray, Kaohsiung 83 is red with a red note reading 6 points behind Taipei. Source line in the bottom-left corner." width="640" height="420">

After the rewrite, "Kaohsiung is lowest" is still visible, but it no longer looks like a crisis. That sense of proportion is exactly what readers should take away.

## A short list you can follow safely

Take a chart you made recently and check it in this order:

1. **Start the value axis of bar charts at zero.** If you need to show small differences, switch to a dot plot or write the difference out; don't truncate the bars.
2. **Remove the legend and put names at line ends or next to bars.** Exceptions: color encodes a continuous value, a narrow phone layout has no room, or it's a technical diagram people consult repeatedly.
3. **Gray everything, then color one point.** If you can't name that one point, hold off on color.
4. **Cut categories to about four and fold the rest into a gray "other."** This is a rule of thumb; if you have a reason to show more, show more.
5. **Put the source in the bottom-left corner; when the numbers are disputed, say how they were counted.**
6. **Ask about context before deciding on titles and boxes.** For charts read once, state the conclusion and go light on boxes; for charts consulted repeatedly, state the scope and box only to group.

## Self-check: which column?

Which column does each of these five common rules belong in?

1. "Legends slow readers down; label directly."
2. "Never use more than four colors in a chart."
3. "Truncating a bar chart is fine as long as you draw a broken-axis mark."
4. "Line charts must start at zero too."
5. "Every element in a concept diagram should be enclosed in a box."

<details>
<summary>Answers</summary>

1. **Column one.** The FT, BBC cookbook and Datawrapper all do it, and an experiment found direct labels faster and more accurate. Exceptions are continuous color scales, narrow phone layouts and technical diagrams people consult repeatedly.
2. **Column two.** The Economist says to rethink beyond 4 categories and Japanese diagram guides often say 2 to 4 colors. They agree in direction, but no experiment sets the number.
3. **The claim itself is refuted by an experiment.** "Bars from zero" is in column one; Correll's experiment found the exaggeration remains even with broken-axis cues.
4. **Column three.** The FT doesn't require lines to start at zero, and The Economist offers a white-space rule of thumb. The experiment shows lines are exaggerated by truncation just the same, so set the range by how large a change is meaningful; there's no one-size rule.
5. **Column three.** A Japanese diagram instructor treats enclosing as a basic part and C4 diagrams are boxes by design, while other guides say to drop outlines and use fills. Boxes read as "these belong together," so use them only when you really mean to group.

</details>

## References

- [Financial Times, Visual Vocabulary README (GitHub)](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md)
- [GIJN, From Data to Storytelling: Concept and Design Tips from the Financial Times' John Burn-Murdoch (2025)](https://gijn.org/stories/data-visualization-storytelling-tips-john-burn-murdoch/)
- [BBC Visual and Data Journalism, R cookbook (index.Rmd)](https://github.com/bbc/rcookbook/blob/master/index.Rmd)
- [BBC, bbplot (bbc_style.R)](https://github.com/bbc/bbplot/blob/master/R/bbc_style.R)
- [The Economist, Chart style guide v1.2 (2017)](https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf)
- [Sarah Leo, Mistakes, we've drawn a few (The Economist, 2019)](https://medium.economist.com/mistakes-weve-drawn-a-few-8cdd8a42d368)
- [Reuters Graphics, graphics-components](https://github.com/reuters-graphics/graphics-components)
- [Reuters, Mass movement: counting marchers in Hong Kong (2019)](https://www.reuters.com/article/uk-hongkong-extradition-crowdsize/mass-movement-counting-marchers-in-hong-kong-idUKKCN1TZ15A/)
- [Information is Beautiful Awards, Mass Movement by Reuters](https://www.informationisbeautifulawards.com/showcase/4106-mass-movement)
- [Simply Statistics, Interview with Amanda Cox (2012)](https://simplystats.github.io/2012/06/01/interview-with-amanda-cox-graphics-editor-at-the-new/)
- [Archie Tse, Why We Are Doing Fewer Interactives (Malofiej 2016 slides)](https://raw.githubusercontent.com/archietse/malofiej-2016/master/tse-malofiej-2016-slides.pdf)
- [Datawrapper, Emphasize what you want readers to see with color (2023)](https://www.datawrapper.de/blog/emphasize-with-color-in-data-visualizations)
- [Datawrapper, Text in data visualizations](https://www.datawrapper.de/blog/text-in-data-visualizations)
- [C4 model, Notation](https://c4model.com/diagrams/notation)
- [Fukuoka Information Business Center, How to design diagrams (in Japanese)](https://fbicenter.co.jp/blog/20240523_figure-point)
- [SoftBank News, Yumiko Hidaka on diagramming (in Japanese)](https://www.softbank.jp/sbnews/entry/20230523_02)
- [Franconeri et al., The Science of Visual Data Communication: What Works (Psychological Science in the Public Interest, 2021)](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)
- [Correll, Bertini & Franconeri, Truncating the Y-Axis: Threat or Menace? (CHI 2020)](https://arxiv.org/pdf/1907.02035)
- [Where the Words Go: Direct Labels, Legends, Leader Lines and How Much to Annotate](/posts/design/2026-12-10-infographic-annotation-legends-en)
- [Make the Point Pop Out: Focus Beats Decluttering, with One Point, One Accent Color, Everything Else Gray](/posts/design/2026-12-10-infographic-focus-over-declutter-en)
- [Should a Chart Title State the Conclusion? Less Effort, Better Recall, and the Risk of Steering Readers](/posts/design/2026-12-10-infographic-conclusion-titles-en)
