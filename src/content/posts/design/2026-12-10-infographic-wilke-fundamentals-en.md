---
title: "Ugly, Bad, or Wrong: Wilke's Fundamentals of Data Visualization, Its Three-Level Rating, Its Verdict on Tufte, and Sorting Your Checklist into Three Levels"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, agent-skills, lint]
lang: en
series:
  name: "Infographic Design"
  order: 109
tldr: "Wilke sorts flawed figures into three levels: ugly has aesthetic problems but reads correctly, bad has perceptual problems that lead readers astray, and wrong is mathematically incorrect, so the true numbers cannot be recovered. Only 4 figures in the whole book are marked wrong; most problems fall under bad. When handing rules to an agent, write wrong as a script that blocks, make bad a warning that says whether an experiment backs it, and never block on ugly: produce a few drafts and let a person pick."
description: "A reading guide to Claus O. Wilke's 2019 Fundamentals of Data Visualization (free online; Traditional Chinese edition from O'Reilly Taiwan): the ugly/bad/wrong ratings and the book's examples, the principle of proportional ink, why Tufte lands among the 'historical texts', later experiments on truncated axes and decluttering, and how to sort your own checklist into three levels for an agent."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-wilke-fundamentals)

[Claus O. Wilke](https://clauswilke.com/) is a professor of integrative biology at the University of Texas at Austin who works on computational biology and molecular evolution. He also wrote widely used R plotting packages such as cowplot and ggridges and is a long-time contributor to ggplot2. In 2019 O'Reilly published his *[Fundamentals of Data Visualization](https://clauswilke.com/dataviz/)*. The book has a concrete origin: working with students and postdocs in his lab on thousands of figures, he kept seeing the same problems, so he wrote down what he had learned. The full text is free on his website under a CC BY-NC-ND 4.0 license. A Traditional Chinese edition, translated by 張雅芳, came out from O'Reilly Taiwan in 2020 as [《資料視覺化：製作充滿說服力的資訊圖表》](https://www.books.com.tw/products/0010853444) (in Chinese).

This guide reads the online version. Wilke notes on the front page that the site holds the complete author manuscript before final copy-editing, so quotations may differ slightly from the printed book. Of the thirty chapters, this guide centers on the ugly/bad/wrong ratings from Chapter 1, "Introduction". The ratings run through the whole book, and every labeled figure is a ruling on a case. The cases that best show how the three levels are judged sit in Chapter 17 on proportional ink, Chapter 19 on color pitfalls, Chapter 23 on balancing data and context, and Chapter 24 on axis labels, and they are laid out below. Wilke's verdict on Tufte in the annotated bibliography comes up too.

By the end you should be able to do one thing: mark every rule in your own design checklist as ugly, bad, or wrong. Once marked, you know which rules a script should block on, which should only warn, and which should be left to a person. For anyone having AI make charts, this is the simplest yardstick for deciding how an agent should treat each rule.

## What Wilke sets out to show: get the art right without getting the science wrong

The first paragraph of Chapter 1 states the book's thesis:

> Data visualization is part art and part science. The challenge is to get the art right without getting the science wrong and vice versa.

A figure must first convey the data accurately and must not mislead. It should also look good, because jarring colors and unbalanced layouts make it harder for readers to interpret it correctly. Wilke sees two groups each missing half: scientists rarely make grossly misleading figures but often lack a sense of aesthetics, while designers make beautiful figures that "play fast and loose with the data". The book is written for both.

One line in the preface tells you how to read the book: "please don't take anything I say as gospel." Editors talk about having an "ear" for whether prose works; Wilke says figures need an "eye", and that eye takes years to develop. He explains his reasoning for each rating and asks readers to decide for themselves. That is also a reminder of how to read the book: most ratings in the book are the judgment of a seasoned practitioner, and experiments are cited only occasionally.

## How the book is organized: by message, not by data type

The book has three parts. Part I, "From data to visualization", covers chart types and emphasizes the science. Wilke deliberately organizes it by the message a figure conveys: how large something is, how values are distributed, how parts make up a whole, how two variables relate. Statistics texts usually organize by the number and type of variables, such as one continuous variable or two discrete ones. His verdict on that scheme: "I believe that only statisticians find this organization helpful." Chapter 5, "[Directory of visualizations](https://clauswilke.com/dataviz/directory-of-visualizations.html)", lays out every chart type by message as one page of thumbnails that you can consult when choosing a chart.

Part II, "Principles of figure design", deals with color, font size, grids, multi-panel layouts, and titles and captions, with more emphasis on aesthetics. Part III collects the rest: image file formats, choosing software, and telling a story with a set of figures. The book covers only static figures (print, web, slides), not interactive graphics or animation, and it never teaches how to use any software. Nearly every figure was made with R's ggplot2, yet the book contains no code at all; if you want to see how a figure was made, you read the [source on GitHub](https://github.com/clauswilke/dataviz).

## The ratings themselves: ugly, bad, wrong

The book often shows the same data in several versions, some to emulate and some to avoid. To make the difference visible at a glance, Wilke stamps flawed figures with one of three labels ([Chapter 1](https://clauswilke.com/dataviz/introduction.html)):

- **ugly**: aesthetic problems, but otherwise clear and informative.
- **bad**: perceptual problems; it may be unclear, confusing, overly complicated, or deceiving.
- **wrong**: mathematical problems; it is objectively incorrect.

He demonstrates all three on one bar chart. The original shows three bars, A = 3, B = 5, C = 4. The ugly version uses glaring colors, an overbearing grid, and three fonts in three sizes, yet the numbers can still be read. The bad version gives each bar its own y-axis scale; the scales don't align, so the three values look closer together than they are. The wrong version starts the y axis at 2 and removes all the tick numbers. The three bars rise from 2, so the visible lengths are only 1, 3, and 2; with no tick labels, readers can't tell that 2 is hidden below, and have no way to recover 3, 5, and 4.

Any figure without a label should be assumed to be at least acceptable and could be printed as is. Good figures still differ in quality, but he does not grade them.

He also flags the scheme's weak spots up front: ugly is the most subjective rating, and the boundary between ugly and bad is fluid. When a design choice interferes enough with perception, the rating moves from ugly to bad.

## The book's rulings: the same data can be wrong, or merely bad

Put all the labeled figures side by side and the three levels carry very different weight. In the online manuscript, around forty figures are stamped bad, over twenty ugly, and only 4 wrong. Most problems are of the kind "you can read the numbers, but you will probably misread them".

**The 4 wrong figures** all have numbers that don't add up:

1. The bar chart in Chapter 1 with no y-axis scale.
2. In [Chapter 3](https://clauswilke.com/dataviz/coordinate-systems-axes.html), a log scale whose axis title reads "log10(x)". The tick labels on a log scale already show the original values, so the axis title should be the variable's name.
3. In [Chapter 11](https://clauswilke.com/dataviz/nested-proportions.html), a single pie chart showing Pittsburgh bridges by both material (steel, iron, wood) and era (crafts, modern). The three material slices (steel, iron, wood) already cover every bridge and sum to 100%. The era slices show only crafts and modern bridges, about 35% of the total; those bridges already sit in the material slices, so they are counted a second time, and the pie sums to 135%.
4. In [Chapter 7](https://clauswilke.com/dataviz/histograms-density-plots.html), a density estimate of Titanic passengers' ages that extends into negative ages. A density curve smears each data point into a small bump and stacks the bumps into a smooth curve, so passengers near age 0 spill over to the left of 0. The software doesn't know that ages can't be negative (for temperatures, negative values would be fine); the person making the figure has to tell it where the boundary is, for example by limiting the curve to ages 0 and up.

Chapter 11 then makes a useful comparison. Redraw the same bridge data as side-by-side bars and nothing requires the values to sum to 100%, so the figure is "not technically wrong". But readers can't see that steel bridges and modern bridges overlap and may think there are five separate kinds of bridge, so it gets a bad label. Going from wrong to bad changed the chart type; the reader's misunderstanding stayed.

**Bad** is the most common label. A few representative cases:

- In [Chapter 17](https://clauswilke.com/dataviz/proportional-ink.html), median household income in Hawaii's five counties, drawn as bars starting at $50,000, makes Hawaii County look desperately poor. Here Wilke quotes Bergstrom and West's principle of proportional ink: the sizes of shaded areas need to be proportional to the data values they represent. A bar's length encodes its value, so if the bar doesn't start at 0, its length and its endpoint say two different things.
- The same chapter covers log scales. On an ordinary axis each step adds the same amount (0, 10, 20, 30); on a log axis each step multiplies by the same factor (1, 10, 100, 1000), which lets data spanning several orders of magnitude fit in one figure. A log axis has no 0; it extends to the left forever, so wherever a bar starts is arbitrary and its length means nothing. His rule: on an ordinary axis, bars show amounts and start at 0; on a log axis, bars suit only ratios (such as "how many times country X's GDP") and start at 1, because 1 means "the same size", with multiples to the right and fractions to the left. To show amounts on a log axis, use dots.
- In [Chapter 19](https://clauswilke.com/dataviz/color-pitfalls.html), a map of Texas counties colored with a rainbow scale. The rainbow's two ends look alike and its lightness jumps around, so it hides features of the data and highlights arbitrary ranges.
- The scatter plot that opens [Chapter 24](https://clauswilke.com/dataviz/small-axis-labels.html), with labels so small you have to zoom in.

**Ugly** is best shown by another Chapter 19 figure: population growth by US state as bars, each state in its own saturated color, forming a rainbow. The numbers are readable; the colors encode nothing and are hard on the eyes, so the figure is merely ugly. Within that one chapter, the rainbow is ugly on bars and bad as a map's value scale. The difference is whether color carries the data values.

Chapter 24 shows how the boundary moves. Labels too small to read are bad. Labels that are readable but too small for the figure, leaving it unbalanced, drop to ugly. Labels that are too big, with data points too small by comparison, are also ugly. Wilke says that if you take away only one lesson from the book, it should be this: your axis labels and annotations are probably too small, because everyone previews figures on large monitors. His check is simple: shrink the figure to its real print width, or look at it from across the room.

## How much grid to remove: where Wilke and Tufte part ways

Edward Tufte is a Yale statistician whose 1983 book *The Visual Display of Quantitative Information* popularized the data-ink ratio: the share of a chart's ink spent on drawing data. He argued for pushing that share as high as possible, deleting every grid line and frame you can. Another article on this site covers his critique of slides: "[Does PowerPoint Make Us Stupid?](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia-en)".

In [Chapter 23](https://clauswilke.com/dataviz/balance-data-context.html) Wilke shows the disagreement on one figure. Titanic survival is drawn as six small bar charts. Strip each panel's background and grid lines in the minimalist direction, and the bars float in space and it's hard to tell which bar belongs to which panel; he says it looks "more like a piece of modern art" and labels it bad. Adding back a light gray background and thin horizontal lines lets the six panels stand on their own. The opposite direction fails too: a scatter plot that keeps every frame, a dense grid, and a boxed legend buries its data points.

His conclusion: Tufte's own wording is "Maximize the data–ink ratio, within reason", and the trouble is that "within reason" gets forgotten, even by Tufte, who later in the book recommends minimalist designs that are "neither elegant nor easy to decipher". That is why the [annotated bibliography](https://clauswilke.com/dataviz/bibliography.html) files the book under "Historical texts", noting that it "recommends an excessively minimalistic plot design". For your own reports the trade-off is practical: keep the few light grid lines readers need to look up values, and delete the other frames and grid lines.

## What later research added

Most ratings in the book are the author's eye. Where later experiments tested his rules, the results mostly side with him, and in one place go further than he did.

**Truncated axes.** Wilke rates the bars starting at $50,000 as bad, a perceptual problem rather than a mathematical error: the axis has tick labels, so the true values can be recovered. [Correll, Bertini, and Franconeri's 2020 online experiments](https://arxiv.org/abs/1907.02035) support that classification and add two findings. First, truncation makes differences look bigger in line charts too, with no robust difference from bar charts. Wilke had already said in Chapter 17 that the y-axis range of his Facebook stock chart would be questionable even without the shading; the experiment confirms it. Second, axis-break marks don't fix it, and the exaggeration persists even when participants report the numbers accurately. In other words, bad does not mean milder than wrong. Annotation can't remove the exaggeration of a truncated axis, because readers read the numbers correctly and still come away with a skewed impression. The series article "[Which Newsroom Chart Rules Have Evidence](/posts/design/2026-12-10-infographic-newsroom-rules-evidence-en)" covers the experiment in more detail.

**How minimal is too minimal.** Wilke's case against Tufte-style minimalism rests on his own rulings. A later review supports that position. [Franconeri and colleagues' 2021 review](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf) found mixed evidence that decluttering makes charts look better and almost no evidence that it makes them faster or more accurate to read. See "[Make the Point Pop Out: Focus Beats Decluttering](/posts/design/2026-12-10-infographic-focus-over-declutter-en)". Still, no experiment has located the point where removing ink goes too far; the Chapter 23 rulings remain the author's judgment.

**Pie charts.** Where many authors reject pies outright, Wilke's [Chapter 10](https://clauswilke.com/dataviz/visualizing-proportions.html) has a section titled "A case for pie charts". His example is the West German Bundestag of 1976–1980: the governing SPD and FDP together held only a slim majority over the CDU/CSU, and only the pie chart makes that obvious at a glance. He says that when reading a pie we mostly judge areas, not angles. [Skau and Kosara (2016)](https://kosara.net/papers/2016/Skau-EuroVis-2016.pdf) tested arc length, angle, and area separately and found angle to be the least important cue. That agrees with Wilke (see "[What Goes Wrong with Pie Charts, 3D and Area Icons](/posts/design/2026-12-10-infographic-pie-3d-area-en)").

**Memorability.** Chapter 29 notes that clean, simple figures can be forgettable. Wilke cites Bateman and colleagues' 2010 study of embellished charts and suggests adding pictograms that represent the data itself. Another team replicated that study four times in 2023, and the long-term memory advantage vanished in the online-form version; see "[Are Embellished Charts More Memorable?](/posts/design/2026-12-10-infographic-bateman-useful-junk-en)".

**The ratings in tools.** Nobody has tested the three-level scheme itself experimentally, but later visualization linters (programs that check charts against rules automatically) drew a very similar line. [VizLinter](https://arxiv.org/abs/2108.10299) (2021) has 41 rules, all for construction errors that make a chart invalid, unrenderable, or show the data incorrectly. The paper explicitly leaves out perception and aesthetics: "Due to subjective considerations, there is no clear right or wrong judgment for such errors." Earlier, [McNutt and Kindlmann (2018)](https://www.mcnutt.in/assets/McNutt_Kindlmann_2018.pdf) framed a linter as a spell checker: its rules can be "configured to taste and selectively ignored", and it only comments on the chart the user is already making. What a program can judge reliably is roughly the wrong level plus the measurable part of bad; the rest needs a person.

## Is the book worth reading today?

Yes, and the barrier is low: it's free, and most of its thirty chapters stand alone. For people who make charts, the most useful parts are the chart directory in Chapter 5, the color chapters 4 and 19, and Chapters 17, 23, and 24. Chapter 19 includes hex codes for the eight-color Okabe–Ito palette used throughout the book, which stays distinguishable for readers with color-vision deficiency (for choosing colors with color-blind readers in mind, see "[Five Colour Decisions for a Chart](/posts/design/2026-12-10-infographic-color-decisions-en)"). For people handing design rules to an agent, Chapter 1 is worth reading for the ratings alone; then pick a chapter or two to see the rulings applied to real figures.

Keep three limits of scope in mind. First, it is a book about scientific figures: scatter plots, distributions, trends, uncertainty, with examples mostly from biology, demographics, and stock prices. Explainers, concept diagrams, and video graphics are outside its range. Second, it covers only static figures and has nothing on Chinese or other CJK typography. Third, most ratings are the author's eye with few cited experiments, and he asks readers not to treat them as gospel. When you copy one of his rules into your own checklist, first note whether it rests on an experiment or on Wilke's judgment.

## Beyond strength of evidence: what happens when a rule is broken

This series keeps asking one question: is a design rule backed by experiments, by professional consensus, or only by its author? Wilke's ratings ask one more thing: **how serious is a violation, and who can tell it happened?**

Strength of evidence and severity are different things. "Start bars at 0" is only bad in Wilke's scheme, yet Correll's experiments back it. "Title a log axis with the variable's name" is wrong and needs no experiment, because the math settles it. "Keep the grid light" is ugly and rests only on the author's eye. To decide who should handle a rule, look at both the evidence and the consequences.

## Sorting your checklist into three levels

To rate a rule, ask two questions in order:

1. **When this rule is broken, could readers still get the correct numbers if they zoomed in and took their time?** If not, it's wrong. A wrong figure is broken in itself: the scale is missing, the parts sum to more than 100%, or it shows impossible values, so the correct answer isn't on the page.
2. **If they could, are readers looking at it the normal way likely to misread, misunderstand, or give up?** If yes, it's bad; if it merely looks off, it's ugly.

Take font size from Chapter 24 as the example. With labels too small to read, readers have to squint, but zoom in and every tick number is correct, so the answer to the first question is "yes, they could"; it isn't wrong. At a normal reading distance many people will misread or give up, so it's bad. Labels that are readable but a little small for the figure won't cause misreading; that's ugly.

```diagram
title: Two questions sort a rule into three levels
desc: First ask whether readers, zooming in and taking their time, could still get the correct numbers from the figure when the rule is broken. If not, it is wrong: write a script that blocks the figure. If they can, ask whether readers are likely to misread or misunderstand it. If yes, it is bad: warn and state the evidence. If no, it is ugly: don't block, produce a few drafts, and let a person pick.
caption: Decision flow built from the three definitions in Wilke's Chapter 1; the handling for each level is this site's recommendation, not the book's.
---
<svg viewBox="0 0 640 330">
  <defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
  <path class="dg-line" d="M200 70H250" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M110 110V200" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M450 70H476" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M350 110V200" marker-end="url(#arrow)"/>
  <g>
    <rect class="dg-box" x="20" y="30" width="180" height="80" rx="6"/>
    <text class="dg-label" x="110" y="58" text-anchor="middle" dominant-baseline="central">Zoomed in, can readers</text>
    <text class="dg-label" x="110" y="82" text-anchor="middle" dominant-baseline="central">still get the numbers?</text>
  </g>
  <text class="dg-small" x="225" y="56" text-anchor="middle" dominant-baseline="central">yes</text>
  <text class="dg-small" x="120" y="155" text-anchor="start" dominant-baseline="central">no</text>
  <g>
    <rect class="dg-box" x="250" y="30" width="200" height="80" rx="6"/>
    <text class="dg-label" x="350" y="58" text-anchor="middle" dominant-baseline="central">Are they likely to</text>
    <text class="dg-label" x="350" y="82" text-anchor="middle" dominant-baseline="central">misread it?</text>
  </g>
  <text class="dg-small" x="463" y="56" text-anchor="middle" dominant-baseline="central">no</text>
  <text class="dg-small" x="360" y="155" text-anchor="start" dominant-baseline="central">yes</text>
  <g>
    <rect class="dg-box" x="20" y="200" width="180" height="100" rx="6"/>
    <text class="dg-label" x="110" y="226" text-anchor="middle" dominant-baseline="central">wrong</text>
    <text class="dg-sub" x="110" y="252" text-anchor="middle" dominant-baseline="central">script</text>
    <text class="dg-sub" x="110" y="274" text-anchor="middle" dominant-baseline="central">blocks output</text>
  </g>
  <g>
    <rect class="dg-box" x="250" y="200" width="200" height="100" rx="6"/>
    <text class="dg-label" x="350" y="226" text-anchor="middle" dominant-baseline="central">bad</text>
    <text class="dg-sub" x="350" y="252" text-anchor="middle" dominant-baseline="central">warn</text>
    <text class="dg-sub" x="350" y="274" text-anchor="middle" dominant-baseline="central">state the evidence</text>
  </g>
  <g>
    <rect class="dg-box" x="476" y="30" width="144" height="80" rx="6"/>
    <text class="dg-label" x="548" y="58" text-anchor="middle" dominant-baseline="central">ugly</text>
    <text class="dg-sub" x="548" y="82" text-anchor="middle" dominant-baseline="central">don't block</text>
  </g>
</svg>
```

Each level gets its own handling:

| Level | Wilke's examples | How the agent handles it | How to verify |
|---|---|---|---|
| wrong | Bars with no axis scale, a pie summing to 135%, a log axis titled log10(x), a density curve running into negative values | Write a script; if the rule is broken, block the figure | Make a deliberately wrong figure and confirm the script fails |
| bad | Bars not starting at 0, a rainbow-scale map, labels too small to read, side-by-side bars that hide an overlap | Measurable cases (axis origin, minimum font size) become script warnings; the rest become yes/no questions for a model, then a human review. Mark each rule "experiment" or "author's judgment" | Every warning carries its reason, and a person decides whether to let it through |
| ugly | A different color for every bar, an overbearing grid, text out of proportion to the data points | Don't block. Give a few good examples, produce two or three different drafts, and let a person pick (see "[Diverge, Then Converge](/posts/design/2026-12-10-infographic-diverge-then-converge-en)") | The person's choice is the verification |

This table stacks with another article in the series, "[Split Design Judgment into Four Kinds: Scripts, Knowledge, Examples, People](/posts/design/2026-12-10-infographic-four-kinds-of-judgment-en)". That article asks who can reliably say a rule was broken; this one asks how serious the breakage is. Wrong almost always lands with scripts; bad is spread across scripts, knowledge, and people; ugly lands with examples and people.

Two mistakes are easy to make when sorting. First, don't treat bad as minor. The truncated-axis case shows that some bad figures mislead more quietly than wrong ones, because every number on them is correct. Second, don't turn ugly into hard rules. Wilke himself calls ugly the most subjective rating; write "grids must always be light gray" as a blocking script and your agent will keep handing back figures that all look the same.

## Something you can do tonight

Open your design guidelines or skill checklist, pick ten rules, and write one letter next to each: W, B, or U. Use only the two questions above. Then check three things: every W has a script blocking it; every B names its source of evidence; no U has been written as a rule that blocks a figure. Finally, following Wilke's four panels in Chapter 1, make a bar chart of A = 3, B = 5, C = 4, plus an ugly, a bad, and a wrong version. Run them through your checks and see how each one is handled.

## References

- [Claus O. Wilke, *Fundamentals of Data Visualization* (full text online, O'Reilly 2019, CC BY-NC-ND 4.0)](https://clauswilke.com/dataviz/)
  - [Preface](https://clauswilke.com/dataviz/preface.html), [Ch. 1 Introduction](https://clauswilke.com/dataviz/introduction.html), [Ch. 3 Coordinate systems and axes](https://clauswilke.com/dataviz/coordinate-systems-axes.html), [Ch. 5 Directory of visualizations](https://clauswilke.com/dataviz/directory-of-visualizations.html), [Ch. 7 Histograms and density plots](https://clauswilke.com/dataviz/histograms-density-plots.html), [Ch. 10 Visualizing proportions](https://clauswilke.com/dataviz/visualizing-proportions.html), [Ch. 11 Visualizing nested proportions](https://clauswilke.com/dataviz/nested-proportions.html)
  - [Ch. 17 The principle of proportional ink](https://clauswilke.com/dataviz/proportional-ink.html), [Ch. 19 Common pitfalls of color use](https://clauswilke.com/dataviz/color-pitfalls.html), [Ch. 23 Balance the data and the context](https://clauswilke.com/dataviz/balance-data-context.html), [Ch. 24 Use larger axis labels](https://clauswilke.com/dataviz/small-axis-labels.html), [Ch. 29 Telling a story and making a point](https://clauswilke.com/dataviz/telling-a-story.html), [Annotated bibliography](https://clauswilke.com/dataviz/bibliography.html)
- [clauswilke/dataviz: R Markdown source of the book (GitHub)](https://github.com/clauswilke/dataviz)
- [Claus O. Wilke's website](https://clauswilke.com/)
- [Traditional Chinese edition, 《資料視覺化：製作充滿說服力的資訊圖表》 (books.com.tw listing, in Chinese)](https://www.books.com.tw/products/0010853444)
- [Correll, Bertini & Franconeri, Truncating the Y-Axis: Threat or Menace? (CHI 2020)](https://arxiv.org/abs/1907.02035)
- [Franconeri et al., The Science of Visual Data Communication: What Works (Psychological Science in the Public Interest, 2021)](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)
- [Skau & Kosara, Arcs, Angles, or Areas: Individual Data Encodings in Pie and Donut Charts (EuroVis 2016)](https://kosara.net/papers/2016/Skau-EuroVis-2016.pdf)
- [Chen et al., VizLinter: A Linter and Fixer Framework for Data Visualization (IEEE VIS 2021)](https://arxiv.org/abs/2108.10299)
- [McNutt & Kindlmann, Linting for Visualization: Towards a Practical Automated Visualization Guidance System (IEEE VIS 2018 C4PGV workshop)](https://www.mcnutt.in/assets/McNutt_Kindlmann_2018.pdf)
