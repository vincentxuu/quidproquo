---
title: "Who Defined Visual Variables: Bertin's Semiology of Graphics, the Table of Seven Variables, and the Cells Later Experiments Rewrote"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, design]
lang: en
series:
  name: "Infographic Design"
  order: 8
tldr: "Bertin divided graphical variation into seven visual variables and argued that each variable's level must match both the data (qualitative, ordered, quantitative) and the reader's question (pick out a category, see a group as a whole, rank, estimate a ratio). He never ranked the variables by accuracy. Experiments later added an accuracy ranking for one task only—estimating proportions, where position beats length and angle—and it shifts when the task or the reader changes."
description: "A reading guide to Jacques Bertin's Semiology of Graphics: the seven visual variables and their table of data levels and perceptual properties, the rule that a variable's level must be at least that of the data, the accuracy ranking measured by Cleveland & McGill 1984 and Heer & Bostock 2010, and the task and individual-difference corrections from Saket 2019, Kim & Heer 2018, Davis 2024, and Lee 2026. Based on Esri Press's official sample chapter, retrospectives on Bertin, and the experiment papers; the whole book was not read."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-bertin-semiology-of-graphics)

In 1967 the French cartographer [Jacques Bertin](https://pages.graphics.cs.wisc.edu/765-22/pages/books/bertin/) published [*Semiology of Graphics*](https://www.esri.com/content/dam/esrisites/en-us/esri-press/book-pages/sample-page/semiology-graphics-diagrams-networks-maps.pdf) (*Sémiologie graphique*, translated into English in 1983 and later reprinted by Esri Press). The book grew out of cartographic practice and set out to turn marks on a page into a set of checkable rules. Its most cited idea is seven "visual variables": position, size, shape, orientation, color hue, color value, and texture. It also argues a principle: each variable can express a particular level of data, and the variable you use must be at least at the same level as the data. Those seven words still show up in textbooks, cartography guides, and automatic chart recommenders. When someone makes a slide by instinct—"use color for categories, length for numbers"—the tidy version of that instinct mostly traces back here.

This guide has **not** read the whole book. It read the official sample chapter released by Esri Press. The sample is about 6% of the book: the opening part of the 1983 English translation on "Analysis of the information," plus the rules and examples the author wrote there. The full visual-variables chapter is not public, so the definitions and property table below were cross-checked across two independent summaries: [Axis Maps' cartography guide](https://www.axismaps.com/guide/visual-variables) and [Roth's encyclopedia entry](https://geography.wisc.edu/cartography/projects/publications/Roth_2015_EG.pdf). I also checked them against the cartography historian [Edney's review](https://www.mappingasprocess.net/blog/2021/8/20/some-thoughts-on-jacques-bertins-cartographic-semiology) and [Kruchten's remake notes](https://nicolas.kruchten.com/semiology_of_graphics/). A claim is attributed as "Bertin argues" only when two sources agree; where only one source says it, the text names that source. The corrections section reads [Cleveland & McGill](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf), [Heer & Bostock](https://idl.cs.washington.edu/files/2010-MTurk-CHI.pdf), and the recent task and individual-difference experiments in full; the critiques come from [Ziemkiewicz and Kosara](https://eagereyes.org/blog/2010/beyond-bertin) and [Masure](https://doi.org/10.5194/ica-abs-1-242-2019). It covers the book's core claims and the discussion they started, not chapter-by-chapter details.

Of all the semiology in the book, this guide takes only the part most useful for making charts: the table linking visual variables to the kind of judgment they suit, and the cells that experiments later rewrote. After reading you can take that table to every encoding in your own chart. First ask whether the data is qualitative, ordered, or quantitative. Then ask whether the reader needs to pick out one category, see several categories as a single group, rank them, or estimate a ratio. You will also know which cells experiments have rewritten and which are merely stated more confidently than the evidence allows. Bertin gives you a checklist for whether the data level matches, not a leaderboard of which variable is most accurate. That leaderboard was measured later by other people, and it holds only for certain tasks.

## Analyse the information first, then choose a visual variable

The book fixes the order at the very start. The first page of the official sample reads: "A rigorous definition of the components of the information, specifying their number, length, and level, must precede any graphic construction." Before any graphic construction, you define the components of the information: how many there are, how long they are, and what level they belong to.

Bertin splits a piece of information into an "invariant" and "components." The invariant is the fixed ground shared by all the data; the components are what vary. One of his examples is the trend of a stock on the Paris exchange: the invariant is "quotation in new francs for stock X, cash payment, closing price on the Paris exchange," and the components are quantities in francs and dates. Two components call for two visual variables—the two dimensions of the plane. Comparing two stocks adds a third component, so the drawing has to add a variation such as size or texture.

Next come the three levels of organization that form the skeleton of the table below: qualitative (nominal) categories have no universal order, can be reordered arbitrarily, and are equidistant; ordered categories have a single agreed order and are also equidistant; quantitative values let you say "this is double, half, four times that." The book puts the rule plainly: "The visual variables must have a level of organization at least equal to that of the components which they represent," and "An order will not be perceptible if the variable is not ordered; a ratio will not be perceptible if the variable is not quantitative." A variable's level must be at least as high as the component it stands for: if the variable has no order, the reader cannot see order; if the variable cannot express a ratio, the reader cannot read a ratio.

## Seven variables, four properties: Bertin's table

Following Roth and Axis Maps, Bertin's seven variables are position, size, shape, orientation, color hue, color value, and texture. The French term is closer to "retinal variables"—differences the eye sees immediately, before any thinking—which is why some translations use that name instead of "visual variables." Color is not one cell in Bertin: he splits it into hue (red, blue, green) and value (dark, light). Position is special: it occupies the plane, while the other six are retinal variations on top of it.

Bertin describes four properties a variable can have, and these correspond to four kinds of judgment a reader can make:

- **Selective:** can the reader immediately isolate one category across the whole chart? The reader's question is "where are the red ones?"
- **Associative:** when different styles sit together, can they still be seen as one group? Size and value make big or dark marks jump out and interfere with the rest; Bertin calls these dissociative. As [Axis Maps quotes him](https://www.axismaps.com/guide/visual-variables), an associative variable does not cause the visibility of the signs to vary, while a dissociative variable does. The reader's question is "where is the overall distribution of all these categories together?"
- **Ordered:** can the reader rank high and low without checking a legend?
- **Quantitative:** can the reader estimate a numerical ratio and answer "by what factor?"

| Visual variable | Data levels it can express | Selective: pick out a category | Associative: see as one group | Ordered: rank high/low | Quantitative: estimate a ratio |
|---|---|---|---|---|---|
| Position | Qualitative, ordered, quantitative | ✓ | ✓ | ✓ | ✓ |
| Size | Qualitative, ordered, quantitative | ✓ | ✗ (changes visibility) | ✓ | ✓ |
| Value | Qualitative, ordered | ✓ | ✗ (changes visibility) | ✓ | ✗ |
| Texture | Qualitative, ordered | ✓ | ✓ | ✓ | ✗ |
| Hue | Qualitative | ✓ | ✓ | ✗ | ✗ |
| Orientation | Qualitative | ✓ | ✓ | ✗ | ✗ |
| Shape | Qualitative | ✗ | ✓ | ✗ | ✗ |

This table is reconstructed from Roth (2015) and Axis Maps, not copied cell by cell from the book. How to read it: position and size can express quantities; value and texture only go as far as order; hue, orientation, and shape only go as far as categories. In the selective column only shape is marked ✗ (Axis Maps adds that orientation used on areas is not selective either); in the associative column size and value are marked ✗; in the quantitative column only position and size are marked ✓. The sources differ on whether texture is ordered: Roth lists it as ordered, while Axis Maps do not include it among its ordered examples, so check that readers can actually rank textures before relying on it. The list of seven is not frozen either: later cartographers added saturation, arrangement, crispness, resolution, and transparency.

Bertin himself warned that quantitative perception is only approximate. Axis Maps quotes him: "We must remember that quantitative perception represents an accurate approximation but not a precise measurement." Position and size let readers estimate quantities; that does not mean they estimate them accurately. That sentence leads straight into the experiments.

## What the book says: satisfy the logic before aesthetics

Bertin writes like a spec sheet. The same sentence shape recurs: this information has so many components, so the drawing must use that many visual variables; every component must be identified in the title and legend, split into "external identification" (the reader needs to know what the invariant and components are) and "internal identification" (the reader needs to know which visual variable represents which component). The official sample contains no participants, no error measurements, and no experiments from start to finish; its examples take one dataset and demonstrate which construction can be read and which requires flipping through several drawings to assemble. The criterion is logic and reading order. The sample says: "The layout must be considered a scientific problem, linked to the imperatives of reading and comparison, before it can be treated as an aesthetic problem." Layout must first serve reading and comparison; aesthetics comes after.

Later retrospectives put the stance more bluntly. The map historian Matthew Edney notes that Bertin's "semiology" deals with the rules for combining signs—syntax—and demands that a graphic have one reading, without addressing how signs are interpreted or who the reader is socially. Anthony Masure, at the University of Toulouse, argues in a conference abstract that the system pursues an "efficiency" of communication—fast, correct reading—at the expense of precision; it simplifies the information first and subordinates aesthetics to efficiency and logical rules. Both critiques point at the same thing: the book's strength is a logical check that variable and data level match. How accurately or how quickly readers actually read was not measured in the book.

## Which cells later experiments rewrote

Bertin's table asks whether a variable can express a given data type and perceptual level. Cleveland and McGill in 1984 asked a different question: when a reader has to estimate an exact proportion, which encoding is read most accurately? They did not test Bertin's table; they built a separate accuracy leaderboard. That leaderboard is often treated as an extension of Bertin, yet the two tables govern different things.

Their paper "[Graphical Perception](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf)" first lists ten elementary visual judgments, then **hypothesizes** an order from most to least accurate based on the psychophysics literature (the study of how people perceive differences in length, size, brightness, and so on): position along a common scale, positions along nonaligned scales, length and direction and angle, area, volume and curvature, shading and color saturation. The order was a hypothesis, not a result: the two experiments tested only two segments of it. Groups of about 50 participants judged "what percent is the smaller of the larger?", reading grouped and stacked bars (position versus length) and pies versus bars (angle versus position). Position was clearly more accurate than length, and angle produced about 1.96 times the error of position. The authors explicitly limited their claim to the particular types of graphs in the experiment; whether laboratory results carry over to the real world, they wrote, "we have no proof that our laboratory results are realistic and work in the field, but it appears plausible." For the experiment details and later replications, see "[How 'Position Beats Angle' Was Measured](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock-en)."

In 2010 Jeffrey Heer and Michael Bostock at Stanford moved the experiment online to see whether paid web participants could reproduce the lab results. The bar-chart ranking roughly reproduced, with position still clearly beating length; area was worse than angle, and both were worse than position. But the prediction that angle should also be worse than length was not supported by the data. In other words, in the often-quoted chain "position > length > angle," the cell between length and angle still had no experimental backing in 2010. They also found that when comparing rectangular areas, squares with equal width and height were hardest to judge; the authors guessed that readers use side length as a proxy for area.

Research after 2010 pushed the question from "which variable is accurate" to "what task is the reader doing, what does the data look like, and who is the reader":

- **Changing the task.** [Saket, Endert, and Demiralp](https://arxiv.org/abs/1709.08546) (2019) compared tables, bars, lines, scatterplots, and pie charts across ten tasks and found that effectiveness "significantly varies across task." Pie charts were as accurate and fast as bars and tables on seven tasks including retrieve, extremum, sort, filter, and cluster; they fell behind only for correlation and distribution.
- **Changing whether the reader compares single points or a whole group.** [Kim and Heer](https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf) (2018) compared twelve encodings and four tasks: color-coded scatterplots performed well for comparing individual points but poorly for summary tasks once the number of categories grew. Encoding the main value with size performed comparably to position on summary tasks; using size for the second variable interfered with reading the main value from position.
- **Changing to making one mark pop out.** [Lee et al.](https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf) (2026) removed axes and frames and compared seven channels across four tasks. Length was among the most accurate channels for estimating values but only middling for detecting a mark; area was inaccurate for quantitative estimation yet had the best detection rate, though the authors caution that area's detection advantage may partly come from the stimuli themselves.

Placed side by side with Bertin's table, the revised cells look like this:

| Bertin's classification or a commonly cited claim | Later experiments | How to use it now |
|---|---|---|
| Match data levels: qualitative data to qualitative variables, ordered data to ordered variables, quantitative data to position or size | Not directly overturned; Mackinlay turned it into a logically checkable "expressiveness" rule | Keep it. Check the level first: an unordered variable cannot show order, a non-quantitative variable cannot show a ratio |
| No accuracy differences among variables | Cleveland & McGill 1984: for estimating proportions, position on a common scale beats length and angle | Add a ranking only for reading exact proportions: among level-appropriate variables, choose position |
| The familiar chain "position > length > angle > area" | Heer & Bostock 2010: length still loses to position and area still loses to angle, but angle is not worse than length | "Length > angle" has no experimental support; Cleveland & McGill did not measure that cell either |
| The same variable suits every task | Saket 2019, Kim & Heer 2018, Lee 2026: results change with task; color gets worse for summary tasks; area pops out well but reads values poorly | Write down the reader's judgment before picking a variable; accuracy for estimating values alone will mislead you |
| The ranking holds for every reader | Davis et al. 2024: many people consistently do better with another chart type; McColeman et al. 2021: the ranking did not hold even when reproducing a couple of marks; Kay & Heer 2016: only a partial ranking | Treat the ranking as a group average; test with a few readers rather than treating it as a law for individuals |
| The list of seven variables and "only position and size are quantitative" | Later cartographers added saturation, arrangement, and more; experimental corrections to quantitative accuracy mainly concern the difference between position and size | The list is a starting point; name the precise variable and what the reader needs to do with it |

The [Kim and Heer](https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf) experiments are a useful warning about "use color for categories." Coloring unordered categories by hue satisfies Bertin's rule; once the reader has to compare group averages, scattered colors make aggregation harder. The rule was not overturned—it only answers whether a variable *can* express a field, not what inference the reader will make with it next.

The individual-difference experiments unsettle the idea of one ranking for everyone. [Davis et al.](https://mucollective.northwestern.edu/files/2022-perception-individual-differences.pdf) (2024) reran Cleveland and McGill's comparison task and modeled each person separately: about 20% to 25% of people consistently perform better with another chart type, and fewer than 40% share the canonical "bars first, pie second" order; the authors write that individual differences can dwarf the average effects of chart type. [McColeman et al.](https://arxiv.org/abs/2107.11367) (2021) had participants reproduce marks from memory and found the ranking did not hold even when reproducing only two marks; the number of values had an order of magnitude more influence than channel choice. [Kay and Heer](https://www.mjskay.com/papers/infovis2015-ranking-correlation.pdf) (2016) reanalyzed correlation-judgment data and argued that the data support only a partial ranking; scatterplots stand out for combining low individual variance with high precision.

Beyond experiments, there are critiques of the whole model. [Ziemkiewicz and Kosara](https://eagereyes.org/blog/2010/beyond-bertin) (2010), in "Beyond Bertin," argue that a marks-centered model looks only at how individual visual variables encode and ignores how readers read overall structure: in their experiments, whether linguistic and graphical metaphors matched in treemaps versus node-link diagrams, and even seemingly meaningless design variations, changed how readers interpreted a chart; they call for a structural theory to complement the marks-based one. [Masure](https://doi.org/10.5194/ica-abs-1-242-2019) (2019) critiques from design and cultural analytics that a system prioritizing efficiency subordinates precision and aesthetics, a tendency dataviz often repeats. Both are position papers and critiques, not replications; they remind us that Bertin's table governs a single encoding, not the structure of the whole graphic, its words, or its readers' context.

## Why the book survived, and whether it is worth reading today

*Semiology of Graphics* was not an instant hit in cartography. Edney's review notes that it was coolly received at first and later spread through academic cartography, with the visual variables as its most durable claim. A 1990s citation count in the International Yearbook of Cartography tied it with Robinson's *Elements of Cartography* for the most citations; in 2019 *Cartography and Geographic Information Science* devoted a fiftieth-anniversary special issue to it. Edney's own verdict is more reserved: he considers the book an isolated period piece in international cartography, and argues that the work that actually moved map design toward geovisualization was Bertin's later 1977 book, *La graphique et le traitement graphique de l'information*.

The book is also hard going. A University of Wisconsin data visualization course lists Bertin's books as reference rather than required reading: the ideas are interesting and many were rediscovered by later people, but the writing is highly formal, translated from French, and produced by hand at a time when color was hard to print. Kruchten's remake notes single out "The Graphic Problem" as the best part: it takes one dataset of French departmental employment and lays out a hundred-odd drawings from it, a handmade tour of the whole design space. He sees this mapping of visual variables onto data variables as the line that, through Wilkinson's *The Grammar of Graphics*, led into modern charting tools.

Today the answer splits in two. As a checklist, it is worth it: ask whether the data is qualitative, ordered, or quantitative; ask whether the reader needs to pick out one category, see several as a group, rank them, or estimate a ratio; then check the table for an unordered variable carrying order or a non-quantitative variable carrying a ratio. That part is a logical check and stands without experiments. As a law of "which variable is most accurate," it is not worth it: Bertin never measured reader accuracy, and later experiments measured position beating length and angle only for tasks such as estimating proportions; change the task, the data, or the reader and it shifts. Occasions to read the whole book are rare; understanding the sample chapter's analysis steps and the variable table assembled by later writers already captures the most useful layer for making charts today.

## What this adds to the question "what judgment does the reader need to make?"

The series keeps asking: what judgment will the reader make? Bertin's answer asks two things first. First, what level is this field: qualitative, ordered, or quantitative. Second, what question does the reader ask of this variable: where is a given category (selective), where is a component with all its categories combined (associative), which is higher (ordered), or by what factor do they differ (quantitative)? Write those two things down and choose a variable that does not invert the levels; before drawing anything you rule out charts destined to be misread, such as using lightness for industry categories that have no inherent order, or hue for revenue differences that readers must estimate as ratios.

The book also teaches a distinction: matching levels is a logical matter, while ranking accuracy is an empirical one. Bertin completed the former; Mackinlay in his 1986 APT paper turned it into an "expressiveness" rule and used Cleveland & McGill's ordering as an "effectiveness" ranking so a program could check it automatically (see "[Turning Chart-Selection Rules into Code: Mackinlay's 1986 APT, Expressiveness, Effectiveness, and an Unverified Ranking](/posts/design/2026-12-10-infographic-mackinlay-apt-en)"). The latter has only been measured since 1984, and only for some tasks. When making a chart today, keep the two apart: first check levels and the reader's question against Bertin's table, then use the experimentally revised cells to decide whether to use position and whether to test with three readers, and only then turn to color, type size, and layout.

If the judgments your chart must support are reading values, comparing magnitudes, seeing trends, or spotting anomalies, "[Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)" already maps six judgments to forms; Bertin's table here lets you recheck each encoding once the form is chosen.

## What you can do tonight

1. Open the last chart you made and list every encoding on it: position, length or size, shape, orientation, hue, value, texture. Next to each, write whether the field it stands for is qualitative, ordered, or quantitative. Compare with the table and replace inverted pairings first, such as using value or size for categories that have no order.
2. On the same sheet, write the reader's judgment: pick out where one category is, see several categories as a group, rank them, or estimate a ratio. Check the variable's four properties. To let readers pick out one category, avoid shape. To let them see categories as a group, avoid size or value, because big and dark marks jump out. To estimate a ratio, use position on a common scale.
3. If the reader has to estimate proportions or compare close values, put the things being compared on one shared scale side by side rather than leaving it to angle or area. When the chart is done, show it for ten seconds to three people who have not seen it and ask the judgment question you wrote down; if they answer inaccurately, change the variable first and adjust color and type after.

## Self-check

Three scenarios. For each, decide what Bertin's table and later experiments say.

**Scenario 1:** Seven departments are plotted in one scatterplot using seven hues. The manager only wants to see at a glance "where the marketing people are clustered."

<details>
<summary>Suggested answer</summary>

Hue is both selective and associative and can express categories, so Bertin's table says yes. Watch what the manager does next: if the task is just "where is marketing," hue lets them isolate it; if it turns into comparing departmental averages, color-coded scatterplots get worse at summary tasks as categories multiply (Kim & Heer 2018). For the latter, use a small panel per department, or compute the averages first and rank them in a bar chart.

</details>

**Scenario 2:** Lightness (value) encodes this year's growth rate for five regions, and the reader must answer "region A is how many times region B?"

<details>
<summary>Suggested answer</summary>

It does not fit. Value is ordered but not quantitative: readers can rank dark and light but cannot read a ratio. Switch to position on a common scale, or at least to length (size); for estimating proportions, position beats length (Cleveland & McGill 1984).

</details>

**Scenario 3:** Six product categories are marked with six shapes beside a bar, and the reader must see at a glance which category has the largest total.

<details>
<summary>Suggested answer</summary>

Shape is not selective, so readers cannot readily pull every instance of one category out of the whole chart. To let them isolate a category at a glance, use hue directly on the bars or sort and group the bars by category; shape fits the case where each symbol has to be recognized on its own.

</details>

If you have not read the series overview yet, start with the [series overview](/posts/design/2026-12-10-infographic-design-series-intro-en). To see why categorical colors also have limits as the number of categories grows, see "[Five Decisions in Color](/posts/design/2026-12-10-infographic-color-decisions-en)."

## Appendix: samples and results of the main studies

The body keeps only the numbers a reader needs for a decision; the rest of the experimental detail is here.

| Study | Sample and method | Result (and conditions) |
|---|---|---|
| Cleveland & McGill 1984 (position vs. length) | 55 participants, 51 analyzed; 50 paper charts; "what percent is the smaller of the larger?" | Length error was 1.4 to 2.5 times position error; error rose when the two bars were separated horizontally by 0, 2.8, or 5.6 cm |
| Cleveland & McGill 1984 (angle vs. position) | 54 participants, 51 analyzed; 10 sets of numbers drawn as pies and bars | Mean log-error difference between angle and position was 0.97, i.e. 2^0.97 ≈ 1.96 (95% interval 0.79 to 1.15) |
| Heer & Bostock 2010 (replication) | 50 online participants per chart; 7 judgment types; added pie angle and bubble area | Position still significantly beat length; area was worse than angle; data did not support angle being worse than length |
| Heer & Bostock 2010 (rectangles and layout) | Rectangular areas and treemaps; chart heights 40 to 320 px; grid spacing 10 to 100 units | Equal width and height (1:1) gave the worst error; little benefit above 80 px height; gridlines at least 8 px apart |
| Saket, Endert, and Demiralp 2019 | 180 participants; 5 chart types × 10 tasks; 5 to 34 data points | Effectiveness varied significantly by task; pies matched bars and tables on 7 tasks; bars were fastest and most accurate overall |
| Kim & Heer 2018 | 1,920 participants; 12 three-variable encodings × 4 tasks × 24 data distributions | Color-coded scatterplots were good for single points and poor for category averages; size as the main value compared to position on summary tasks; size as the second variable interfered with reading position |
| Davis et al. 2024 | 109 participants, 130,800 judgments; replication of Cleveland & McGill's comparison task | About 20% to 25% consistently did better with another chart type; fewer than 40% matched the canonical ranking; bars were about 2 percentage points better for most people |
| Lee et al. 2026 | About 105 completions; 7 channels × 4 tasks | Length was accurate for estimation but middling for detection; area detected best but estimated poorly; authors note area's detection advantage may partly come from the stimuli themselves |
| McColeman et al. 2021 | 49 participants; reproducing 2, 4, or 8 values from memory | Ranking did not hold; other factors such as number of values had an order of magnitude more influence; small values were systematically overestimated |
| Kay & Heer 2016 | Secondary analysis of Harrison et al.'s 1,687 correlation judgments | Only a partial ranking is supported; scatterplots had low individual variance and high precision |

## References

- Bertin, J. (2010). [Semiology of Graphics: Diagrams, Networks, Maps (official Esri Press sample chapter)](https://www.esri.com/content/dam/esrisites/en-us/esri-press/book-pages/sample-page/semiology-graphics-diagrams-networks-maps.pdf). Esri Press. (Original *Sémiologie graphique*, 1967; English translation 1983, University of Wisconsin Press)
- [Axis Maps. Visual Variables](https://www.axismaps.com/guide/visual-variables). Cartography Guide.
- Roth, R. E. (2015). [Visual Variables](https://geography.wisc.edu/cartography/projects/publications/Roth_2015_EG.pdf). University of Wisconsin–Madison.
- Edney, M. H. (2021). [Some Thoughts on Jacques Bertin's "[Carto]graphic Semiology"](https://www.mappingasprocess.net/blog/2021/8/20/some-thoughts-on-jacques-bertins-cartographic-semiology). Mapping as Process.
- Gleicher, M. (2022). [Bertin's Books (Semiology of Graphics)](https://pages.graphics.cs.wisc.edu/765-22/pages/books/bertin/). CS765 Data Visualization, University of Wisconsin–Madison.
- Kruchten, N. (2020). [Remaking Figures from Bertin's Semiology of Graphics](https://nicolas.kruchten.com/semiology_of_graphics/).
- Masure, A. (2019). [From Semiology of Graphics to Cultural Analytics: flaws in the mathematization of visible](https://doi.org/10.5194/ica-abs-1-242-2019). Abstracts of the ICA, 1, 242.
- Ziemkiewicz, C., & Kosara, R. (2010). [Beyond Bertin: Seeing the Forest despite the Trees](https://eagereyes.org/blog/2010/beyond-bertin). IEEE Computer Graphics and Applications, 30(5), 7–11.
- Cleveland, W. S., & McGill, R. (1984). [Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf). Journal of the American Statistical Association, 79(387), 531–554.
- Heer, J., & Bostock, M. (2010). [Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design](https://idl.cs.washington.edu/files/2010-MTurk-CHI.pdf). ACM CHI 2010.
- Saket, B., Endert, A., & Demiralp, Ç. (2019). [Task-Based Effectiveness of Basic Visualizations](https://arxiv.org/abs/1709.08546). IEEE TVCG.
- Kim, Y., & Heer, J. (2018). [Assessing Effects of Task and Data Distribution on the Effectiveness of Visual Encodings](https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf). Computer Graphics Forum, 37(3).
- Davis, R., Pu, X., Ding, Y., Hall, B. D., Bonilla, K., Feng, M., Kay, M., & Harrison, L. (2024). [The Risks of Ranking: Revisiting Graphical Perception to Model Individual Differences in Visualization Performance](https://mucollective.northwestern.edu/files/2022-perception-individual-differences.pdf). IEEE TVCG, 30(3), 1756–1771.
- Lee, S., Park, S., Chang, M., & Seo, J. (2026). [Revisiting Channel Effectiveness: A Multi-Dimensional Evaluation with Primitive Visual Stimuli](https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf). IEEE TVCG.
- McColeman, C. M., Yang, L., Brady, T. F., & Franconeri, S. (2021). [Rethinking the Ranks of Visual Channels](https://arxiv.org/abs/2107.11367). IEEE TVCG.
- Kay, M., & Heer, J. (2016). [Beyond Weber's Law: A Second Look at Ranking Visual Encodings](https://www.mjskay.com/papers/infovis2015-ranking-correlation.pdf). IEEE TVCG.
