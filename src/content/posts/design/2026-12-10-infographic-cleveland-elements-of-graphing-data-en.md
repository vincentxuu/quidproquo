---
title: "Writing Accuracy into Rules: Cleveland's The Elements of Graphing Data, Dot Charts, Log Scales, Banking to 45°, and What Later Research Changed"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, statistics]
lang: en
series:
  name: "Infographic Design"
  order: 6
tldr: "Cleveland turned graphical-perception experiments into checkable rules: use dot charts for named values without a meaningful baseline, log scales for data that span ratios, and line-chart aspect ratios that put average slopes near 45°. Later work found that 45° was an edge of the original experimental design, and that slope-ratio errors are generally not minimized there. Banking to 45° is better treated as a starting point; dot charts, plotting differences directly, and splitting broken axes still hold up."
description: "A secondhand guide to William S. Cleveland's The Elements of Graphing Data (1985; 2nd ed. 1994): how his 1984 perception experiments became rules for dot charts, full scale breaks, multibased log scales, and banking to 45°, what three independent reviews noticed about the book's style and limits, and how Heer & Agrawala (2006) and Talbot et al. (2012) revised the 45° rule."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-cleveland-elements-of-graphing-data)

[William S. Cleveland](https://imstat.org/2026/05/16/obituary-william-s-cleveland-1943-2026) was an American statistician, born in 1943. He spent many years at Bell Laboratories, led its Statistics Research Department, moved to Purdue University in 2004, and died in March 2026.

In 1985 he published *The Elements of Graphing Data* (Wadsworth); Hobart Press issued a second edition in 1994. Along with *Visualizing Data* (1993), it became a classic in statistical graphics and data visualization. The book was written for scientists and engineers: it emphasizes conveying data accurately and making decoding easy, not dramatic effect ([Danny Yee's review](https://dannyreviews.com/h/Graphing_Data.html)).

This article has not read the whole book. Neither the author nor the publisher released its text, and course-site scans do not count as authorized copies. This is a secondhand guide built from four kinds of material: three journal papers Cleveland published himself — his [1984 *The American Statistician* paper](https://emilyfuhrman.co/library/cleveland_1984_graphicalMethodsForDataPresentationFullScaleBreaksDotChartsAndMultibasedLogging.pdf) on dot charts, full scale breaks, and multibased logging, his [1984 JASA paper](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf), and the [1988 JASA paper](https://emilyfuhrman.co/library/cleveland-mcgill-mcgill_1988_theShapeParameterOfATwoVariableGraph.pdf) on the shape parameter of a two-variable graph; three independent reviews and reading notes ([Civil Statistician](https://civilstat.com/2016/01/the-elements-of-graphing-data-william-s-cleveland), [Danny Yee](https://dannyreviews.com/h/Graphing_Data.html), and a [Japanese reading note](http://macroscope.world.coocan.jp/ja/reading/cleveland/index.html)); and two later papers that retested the rules; plus the 2026 IMS obituary for biographical and publication details. It covers only the book's core claims and the discussion around them, not chapter-level detail.

By the end you will have a checklist you can use to fix a scientific graph. You will also be able to separate rules with experimental support from those argued from perceptual principles and those later work has downgraded. If you haven't read [Start with the judgment the reader has to make](/posts/design/2026-12-10-infographic-task-before-form-en) and [How "position beats angle" was measured](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock-en), those two will make this easier. This piece picks up from their conclusions.

## What the book sets out to show: graph design can have an experimental basis

Cleveland's [1984 TAS paper](https://emilyfuhrman.co/library/cleveland_1984_graphicalMethodsForDataPresentationFullScaleBreaksDotChartsAndMultibasedLogging.pdf) opens its abstract bluntly: "Experimentation with graphical methods for data presentation is important for improving graphical communication in science." He opposed deciding how a graph should look by intuition and convention alone, arguing that graphical methods should be evaluated and developed through experiment much as data-analysis methods are ([the Japanese reading note](http://macroscope.world.coocan.jp/ja/reading/cleveland/index.html) says he deliberately avoided dogmatic judgments of good and bad). The [1984 JASA paper](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf) in the same year broke reading a graph into ten elementary perceptual tasks and tested two links in the proposed accuracy ordering; that ordering became the backbone of the book's explanation of why some drawings work better than others.

The book starts from an unflattering observation. Cleveland surveyed the 377 graphs in one 1980 volume of *Science*. He found that roughly three in ten had at least one problem: inadequate explanation, unclear symbols, faulty construction, or details lost in reproduction (the Japanese note summarizes section 1.4). Hence the book's method of showing a bad graph and redrawing it. [Civil Statistician's reading notes](https://civilstat.com/2016/01/the-elements-of-graphing-data-william-s-cleveland) say Cleveland summarizes his experimental papers in the book and expands them with many examples and underlying principles: "It's a lovely mix of theory, experimental evidence, and practical advice including concrete examples."

## How the book relates to the two 1984 papers

The first edition appeared in 1985, before the 1988 paper on the shape parameter. It rewrites Cleveland's 1984 research for people who make graphs rather than binding the papers together:

- The **[1984 TAS paper](https://emilyfuhrman.co/library/cleveland_1984_graphicalMethodsForDataPresentationFullScaleBreaksDotChartsAndMultibasedLogging.pdf)** proposed full scale breaks, dot charts, and multibased logging. [Danny Yee's review](https://dannyreviews.com/h/Graphing_Data.html) lists dot plots and log scales among the core methods surveyed in the book.
- The **[1984 JASA paper](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf)** supplied the perception experiments and the ordering of ten tasks. The Japanese note observes that chapter 4 of the first edition uses psychological experiments to explain why position beats length and why angle and area are easily confused.
- The **[1988 JASA paper](https://emilyfuhrman.co/library/cleveland-mcgill-mcgill_1988_theShapeParameterOfATwoVariableGraph.pdf)** came out after the first edition. Comparing the editions, the Japanese note says about half of the 1994 second edition changed, and the newly emphasized claim is that the slopes of line segments in a line chart should be close to 45°.

## Dot charts, log scales, and 45°: three claims you can apply to a graph

### For named data, use a dot chart

The argument in the [1984 TAS paper](https://emilyfuhrman.co/library/cleveland_1984_graphicalMethodsForDataPresentationFullScaleBreaksDotChartsAndMultibasedLogging.pdf) is concrete: a bar encodes data through two aspects at once — its size (length and area) and the position of its end along a common scale. Size is a visually imposing factor, so bar length and area should encode something meaningful. When the data have no meaningful baseline (for example, a set of journal-article fractions that would squeeze most values into a corner if drawn from zero), or when the axis must be broken, bar size encodes nothing meaningful and can mislead readers into attending to the wrong thing. Cleveland's words: "The sizes of bars encode the magnitudes of deviations from the baseline. If the deviations have no important interpretation, the changing sizes are wasted energy and even have the potential to mislead."

A dot chart keeps only position: each value is a dot on a common scale, connected to its label on the left by a light dotted guide line. The line is deliberately faint so it does not overpower the data dots. With a meaningful baseline such as zero, the dotted line starts at the baseline; without one, or with a scale break, it runs across the graph. With several groups, values can be stacked with indented labels or placed on one line with a symbol key. The paper also shows a dot chart with error bars: on a bar chart the lower halves of the intervals are visually camouflaged by the bars; on a dot chart they are not.

For a broken axis, Cleveland recommends a full scale break: two juxtaposed panels, each with its own complete frame and scale. A partial break — two short slashes on the axis — is too weak a signal, he argues; readers still treat the two scales as one continuous panel, and authors are tempted to connect lines across the break. Both are failures he explicitly wants to prevent.

### Log scales: turn ratios into distances

The case for a log scale is about comparing multiples, not about large numbers. The paper writes that logarithms turn ratios into differences: on a log scale, equal ratios correspond to equal distances, so a reader can see directly whether "Naples is bigger than Vienna by the same percentage as Lisbon is bigger than Copenhagen" without reading numbers and doing mental arithmetic. Logs also buy resolution. Amounts and counts are often heavily right-skewed; on the original scale a few large values fill the plot and most points are squashed into a corner, while on a log scale no break is needed and differences among small values survive.

As for the base, Cleveland argues that "Log base 10 is almost always used in scientific presentation graphs for a log scale. This is much too limiting. Log base 2 and log base e should always be considered." His rule of thumb depends on the ratio of the largest to smallest value. Data spanning many powers of 10 can reasonably use log10. Data spanning only two or three powers of 10 work better with log2, because most people have a poor feel for fractional powers of 10 but are comfortable with multiples of 2. If the values being compared lie within ±25% of one another, as in a slowly changing time series, use natural logs: ln(1 + r) is close to r, so a difference on the log scale reads directly as a percentage change. One more detail: tick marks should be equally spaced on the log scale while the labels show values on the original scale; importing the unequally spaced ticks of the original scale "subverts the power of the logarithm to convey equal ratios."

### 45°: make slopes easier to compare

The [1988 JASA paper](https://emilyfuhrman.co/library/cleveland-mcgill-mcgill_1988_theShapeParameterOfATwoVariableGraph.pdf) addresses a different problem: the aspect ratio of a two-variable graph changes the slopes of its line segments, and with them how easy it is to judge differences in slope. Cleveland, Marylyn McGill, and Robert McGill define the shape parameter as the height-to-width ratio of the data rectangle, and propose a theory of orientation resolution: when the mid-angle between two lines is 45°, readers can best discriminate their slopes. They test this with an experiment. Sixteen subjects each judged 44 pairs of line segments shown for 2.25 seconds, estimating the slope of one as a percentage of the other.

The conclusion: setting the aspect ratio so the average orientation of line segments is near 45° improves accuracy in judging slope ratios. Later literature calls this banking to 45°. They also give an algorithm using the median absolute slope to choose the shape. The idea went into the 1994 second edition as a newly emphasized claim, according to the Japanese reading note; [Danny Yee's review](https://dannyreviews.com/h/Graphing_Data.html) lists banking to 45 degrees among the book's basic principles; and Heer and Agrawala, introducing the technique in their [2006 paper](http://jheer.org/publications/2006-Banking-InfoVis.pdf), cite Cleveland's book and related papers.

But Cleveland himself drew the boundary plainly in the 1988 paper:

> The principle is far more important than the criterion.

The point is to move orientations toward 45°: any heuristic that does so counts, without insisting on the exact number some algorithm returns. Section 9.2 of the same paper also concedes that slope judgments give "at best ... a rough visual estimate of rate of change." Where an accurate rate is needed, graph the rate of change directly so it can be read by position along a common scale.

## How the author writes: what three reviews noticed

The three independent reviews agree on the book's strengths: it puts rules, worked examples, and experiments between the same covers and argues clearly ([Civil Statistician](https://civilstat.com/2016/01/the-elements-of-graphing-data-william-s-cleveland), [Danny Yee](https://dannyreviews.com/h/Graphing_Data.html), [Japanese reading note](http://macroscope.world.coocan.jp/ja/reading/cleveland/index.html)). The before-and-after redrawings are especially convincing. Danny Yee says it does not grab the reader the way showier books on graphical presentation do, but its rigor makes it more compelling. Civil Statistician says it gives historical context for many aspects of R's base graphics.

The criticisms cluster too:

- **The first edition looks severe.** Civil Statistician calls the first edition's graphics unattractive — blocky all-caps fonts, black-and-white only — with dated examples (Cold War, nuclear winter) and principles that are not all coherent. Every new graph variant is given a name, producing a "plot zoo" that fans of the Grammar of Graphics would hate. The book is also written for practicing scientists, and may be too technical for lay readers.
- **Written for scientists and engineers.** Danny Yee describes the subject as graphical presentation for scientific and technical purposes, emphasizing accurate conveyance of large amounts of information and easy decoding ahead of dramatic effect. Today statistical software handles many of the low-level formatting rules by default, but it still will not tell you which kind of graph to use.
- **The revised edition shifted its center of gravity.** The Japanese reading note observes that about half of the 1994 second edition changed, with less before-and-after editing and less cognitive science, and a new emphasis on keeping line-chart slopes near 45°. That is a reader's comparison of the two editions, not an official statement, but it fits the direction of the 1988 paper.

## What later research changed

**The perception ranking.** Heer and Bostock moved the 1984 JASA comparisons online in 2010 and retested them. Position was still more accurate than length and area worse than angle, but the expected gap between angle and length was not supported. Later work on task differences and individual differences shrank the ranking into a default for reading exact ratios. The details and follow-up studies are in [How "position beats angle" was measured](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock-en); here one sentence is enough.

**Banking to 45°.** Two lines of work revised this rule.

- **One aspect ratio cannot serve every scale.** [Heer and Agrawala (2006)](http://jheer.org/publications/2006-Banking-InfoVis.pdf) point out that banking to 45° can make high-frequency oscillations easy to see while flattening or hiding low-frequency trends. They combine spectral analysis with banking to generate a banked chart for each frequency scale, calling it multi-scale banking. One aspect ratio that suits one scale of variation may not suit another.
- **45° was an edge of the original design space.** [Talbot, Gerth, and Hanrahan (2012; corrected 2013)](https://justintalbot.com/research/slope-ratio-comparisons.pdf) repeated the Cleveland et al. slope-ratio experiment. They note that the original tested only moderate slope ratios and moderate mid-angles, and instructed subjects to compare only the vertical extents of the two lines. With a wider range and with angle-based strategies allowed, subjects used both angle and height estimates, and "slope ratio estimation accuracy is not, in general, minimized at 45°."

For the angle strategy the minimum error shifted below 30°. The Cleveland et al. model turned upward when extrapolated beyond its sampling range, producing a false minimum at 45°. [Robert Kosara's commentary](https://eagereyes.org/blog/2013/banking-45-degrees) puts it more directly: 45° sat at the boundary of the explored space; Cleveland et al. assumed accuracy would fall below 45° without data to show it, and Talbot et al., testing shallower slopes, found people did better. Talbot et al. also found that a visible horizontal baseline substantially reduces errors in slope judgment.

**Dot charts and log scales.** In the material reviewed here, I found no new experiment that directly retests the 1984 TAS arguments for dot charts or log scales and overturns them. Their basis is closer to an argument from the structure of visual decoding plus before-and-after examples, rather than a controlled experiment like the 1988 paper. Statistical software now handles many such low-level settings by default, which makes the book's formatting reminders less urgent ([Danny Yee](https://dannyreviews.com/h/Graphing_Data.html)).

## Which rules still hold today

| Rule | Cleveland's basis | How to use it today |
|---|---|---|
| Dot charts for named data without a meaningful baseline | Bars encode with size as well as position; a meaningless baseline makes length and area mislead (1984 TAS argument) | Keep. For named comparisons, rankings, or shares where starting at zero would squeeze values together, start with a dot chart |
| Split a broken axis into two panels | Partial breaks are too weak; readers see false patterns across the break, and authors connect lines across it (1984 TAS argument) | Keep. Use two complete side-by-side panels and no line across the break |
| Choose the log base by the ratio of values | Logs turn ratios into equal distances; base 10 for many powers, base 2 for two or three, base e within ±25% (1984 TAS argument) | Keep the argument, not the base as a hard rule; equally spaced log ticks labeled with original values matter more than the base |
| Bank line charts to 45° | 1988 experiment found mid-angle 45° gave the most accurate slope-ratio judgments (controlled, narrow range) | Downgrade to a starting point. Talbot et al. 2012 found the minimum generally not at 45°, possibly below 30°; Heer & Agrawala 2006 noted it cannot serve every frequency scale |
| Position beats length, angle, and area | Two 1984 JASA experiments, covering position vs. length and position vs. angle | Treat as a default only for reading exact ratios; task and individual differences change it (see the earlier guide) |
| Plot differences directly instead of asking readers to compute them | The closest distance between two lines is often not the vertical distance; plot the difference as its own line (1984 JASA and the book's examples; Civil Statistician's notes also cite the Playfair example) | Keep. When the gap between two lines is the point, add a difference line |

## A checklist and something to do tonight

Here are the rules as a five-question checklist to stick next to your monitor:

1. **Do the data have names, and is the baseline meaningful?** If the values have names and no meaningful zero, use a dot chart. Reserve bars for data that start at zero and whose length represents a real quantity.
2. **Is there an axis break?** If so, redraw as two side-by-side panels, each with a full frame and scale, and make sure no line crosses the break.
3. **Is the reader comparing multiples or sums?** For ratios or skewed data, use a log scale with equally spaced log ticks labeled with original values. Use log10 across many powers of 10, log2 across two or three, and natural logs when values vary within ±25%.
4. **Is the reader supposed to read the gap between two lines?** If so, plot the difference directly instead of making the eye measure the distance between lines.
5. **Is the line chart about short-term wiggles or a long-term trend?** Set the aspect ratio so the main segments average close to 45°, then make it wider and narrower once each and compare. If the long-term trend is the point, do not let 45° hide the low-frequency shape. To read an exact rate of change, plot the rate itself.

Two smaller practical reminders from [Civil Statistician's reading notes](https://civilstat.com/2016/01/the-elements-of-graphing-data-william-s-cleveland): say on the graph whether an error bar is one standard deviation, one standard error, or a confidence interval; and before printing, shrink the graph to its final reproduced or projected size and check that it is still legible.

**Something to do tonight:** take a bar chart you have made with many named categories starting at zero when zero has no meaning, and redraw it as a dot chart. Put the categories in one column, one dot per value on a common scale, a faint dotted guide from each dot back to its label, and set the horizontal axis to the data range instead of zero. Put the two versions side by side and ask a colleague which one makes the top three and their gaps easier to see.

## References

- [Cleveland, W. S. (1984). Graphical Methods for Data Presentation: Full Scale Breaks, Dot Charts, and Multibased Logging. *The American Statistician*, 38(4), 270–280](https://emilyfuhrman.co/library/cleveland_1984_graphicalMethodsForDataPresentationFullScaleBreaksDotChartsAndMultibasedLogging.pdf)
- [Cleveland, W. S., & McGill, R. (1984). Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods. *Journal of the American Statistical Association*, 79(387), 531–554](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf)
- [Cleveland, W. S., McGill, M. E., & McGill, R. (1988). The Shape Parameter of a Two-Variable Graph. *Journal of the American Statistical Association*, 83(402), 289–300](https://emilyfuhrman.co/library/cleveland-mcgill-mcgill_1988_theShapeParameterOfATwoVariableGraph.pdf)
- [Heer, J., & Agrawala, M. (2006). Multi-Scale Banking to 45°. *IEEE Transactions on Visualization and Computer Graphics*, 12(5)](http://jheer.org/publications/2006-Banking-InfoVis.pdf)
- [Heer, J., & Bostock, M. (2010). Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design. CHI 2010](https://idl.cs.washington.edu/files/2010-MTurk-CHI.pdf)
- [Talbot, J., Gerth, J., & Hanrahan, P. (2012). An Empirical Model of Slope Ratio Comparisons. *IEEE Transactions on Visualization and Computer Graphics*, 18(12) (corrected February 1, 2013)](https://justintalbot.com/research/slope-ratio-comparisons.pdf)
- [Civil Statistician (Jerzy Wieczorek) reading notes: The Elements of Graphing Data, William S. Cleveland (January 2016)](https://civilstat.com/2016/01/the-elements-of-graphing-data-william-s-cleveland)
- [Danny Yee's Book Reviews: The Elements of Graphing Data (December 2011)](https://dannyreviews.com/h/Graphing_Data.html)
- [日本語読書ノート：グラフ書法 / The Elements of Graphing Data (Cleveland) (in Japanese)](http://macroscope.world.coocan.jp/ja/reading/cleveland/index.html)
- [Institute of Mathematical Statistics: Obituary: William S. Cleveland 1943–2026 (May 16, 2026)](https://imstat.org/2026/05/16/obituary-william-s-cleveland-1943-2026)
- [Kosara, R. (June 3, 2013). Aspect ratio and banking to 45 degrees. eagereyes](https://eagereyes.org/blog/2013/banking-45-degrees)
