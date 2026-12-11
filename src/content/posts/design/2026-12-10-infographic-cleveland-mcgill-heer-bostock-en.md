---
title: "How \"Position Beats Angle\" Was Measured: Cleveland & McGill 1984, Heer & Bostock 2010, and the Replications That Followed"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, paper-reading, reading-guide]
lang: en
series:
  name: "Infographic Design"
  order: 5
tldr: "In 1984 Cleveland and McGill asked people to judge what percent a smaller value was of a larger one; reading a pie chart (angle) produced about 1.96 times the error of reading a bar chart (position on a common scale). In 2010 Heer and Bostock reran the study on Mechanical Turk and the ranking largely held. Later experiments found the ranking shifts when the task becomes finding a maximum, comparing averages, or judging correlation, or when you look at individual readers. Treat position > length > angle > area as the default for reading exact proportions, and choose separately for other judgments."
description: "A reading guide to Cleveland & McGill's \"Graphical Perception\" (JASA 1984) and Heer & Bostock's \"Crowdsourcing Graphical Perception\" (CHI 2010): the ten elementary tasks and their hypothesized ordering, how the two experiments worked, the conditions behind the 1.96 figure, the online replication, and the corrections from Saket 2019, Kim & Heer 2018, and Davis et al. 2024 on task and individual differences."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)

Most people who make charts have heard the rule: encode data as position (the top of a bar, a dot in a scatterplot) first, then length, and only then angle, area, or color. The rule comes from two Bell Labs statisticians, William Cleveland and Robert McGill, and their 1984 paper in the *Journal of the American Statistical Association* (JASA), "[Graphical Perception](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf)." It went on to shape textbooks, style guides, and automatic chart-recommendation software. If you have ever been told at work to "turn that pie into a bar chart, it's clearer," this rule is usually what sits behind the advice.

Twenty-six years later, Jeffrey Heer and Michael Bostock at Stanford (Bostock is the one who published [D3.js](https://doi.org/10.1109/TVCG.2011.185) with Heer and others the following year) moved the same experiment onto Amazon Mechanical Turk, reran it with paid online participants, and wrote "[Crowdsourcing Graphical Perception](https://idl.cs.washington.edu/files/2010-MTurk-CHI.pdf)." Their question: can cheap, fast online experiments reproduce what the lab found?

By the end you should know when this ranking table is useful and when it is not: where the ranking came from, what the experiments actually measured, under what conditions the often-quoted "1.96 times" holds, and what later studies found when they changed the task or looked at individual people.

## 1984: chart design had no experimental basis

Cleveland and McGill open with complaints from two statisticians. William Kruskal wrote in 1975 that in choosing, constructing, and comparing graphical methods "we have little to go on but intuition, rule of thumb, and a kind of master-to-apprentice passing along of information." The American National Standards Institute manual on time-series charts admitted its standards were set "by general agreement" rather than "by scientific test." JASA had hosted several rounds of argument in the 1920s over whether bars or pies were better, with no resolution.

Their claim was that chart design could have a scientific foundation, built on studying how readers *decode* numbers from a graph. The paper works in three steps:

1. **List the elementary tasks.** To read numbers from a graph, a viewer performs one or more of ten basic visual judgments, such as judging position, length, angle, area, or shading. A pie chart relies on angle (and probably area and arc length too); a shaded map (a choropleth, where regions are darkened by value) relies on shading; a bubble chart relies on area.
2. **Order the tasks.** Based on psychophysics (the study of how people perceive differences in length, size, brightness, and so on) and their own reasoning, they **hypothesized** an ordering from most to least accurate: position along a common scale → position along nonaligned scales (for example, two side-by-side panels with their own axes, compared across panels) → length, direction, angle → area → volume, curvature → shading, color saturation.
3. **Test the ordering experimentally, then use it to redesign common charts.**

Note the verb in step 2. The paper says it will "hypothesize an ordering"; the ranking is a hypothesis to be tested, not a result. In the same section the authors put accuracy in its place: they are not saying the main purpose of a graph is to convey numbers to many decimal places, and if that were the only goal, tables would be better. A graph's power is in letting people see patterns and structure. Their premise is that more accurate judgments give readers a better chance of seeing the right patterns.

## How the two experiments worked

The paper runs only two experiments, each testing one segment of the ordering.

**Position versus length.** Participants received a stapled packet of printed charts, one per page. Each chart was a grouped or divided (stacked) bar chart with two marked elements, and the question was always the same: "What percent is the smaller of the larger?" Some pairs sat on a common scale (position); others required comparing floating segments within stacked bars (length).

**Position versus angle.** Sets of five numbers summing to 100 were each drawn once as a pie and once as a bar chart. The answer sheet marked the largest segment, and participants estimated what percent each of the other four was of it.

Both experiments asked for "a quick visual judgment," not measurement with a pencil or finger, and deliberately omitted tick marks except at the ends of the axis so that people could not read values off the scale and divide in their heads. "Position on a common scale" means the bars share one axis starting at zero; the intermediate tick marks are simply not drawn. Participants came from two groups: mostly homemakers without technical experience, and men and women in technical jobs. Accuracy did not differ between the groups. After dropping a few people who had not followed instructions, 51 remained in each experiment. The full specifications of both experiments are in the table at the end.

How error was computed determines how to read the numbers that follow. For each judgment they took the absolute difference between the estimated and true percentage, added a small constant, and took the base-2 logarithm. The constant is there because the log of an error of exactly 0 is undefined; the log is there because they cared about *how many times* larger an error was.

## 1.96 times what, exactly

In the position-angle experiment, angle judgments had a higher mean log error than position judgments; converted back to a multiplier, the gap is about 1.96. The paper's summary puts it as "position judgments were 1.96 times as accurate as angle judgments."

That figure compares the size of errors, not the share of correct answers: if the true value is 40% and you guess 30%, that judgment is off by 10 points, and the logged errors are then averaged for each chart type.

The conditions behind that number are specific:

- **Task:** estimate what percent a segment is of the largest one, which is reading an exact proportion.
- **Charts:** a five-slice pie with no tick marks, against a bar chart of the same data.
- **Measure:** a difference in mean log error, not a proportion of wrong answers and not extra seconds.
- **Scope:** comparisons only within one experiment. The authors state that the means of the two experiments should not be compared with each other, because the questions and value ranges differed.

So the 1984 paper never directly measured whether angle is worse than length. And 1.96 also happens to be the usual multiplier for a 95% confidence interval; the paper uses it for its own confidence intervals. The match is a coincidence. Do not read it as a statistical threshold.

The other experiment points the same way: length judgment errors were about 1.4 to 2.5 times those of position judgments. Large, wild errors also clustered on the length and angle side. Length and angle also showed systematic bias: when the true proportion was between a quarter and a half, people tended to underestimate.

The finding most worth remembering is that the authors revised their own theory. Even within "position on a common scale," the farther apart the two bars being compared, the larger the error, rising steadily from adjacent bars to bars 5.6 cm apart. Their conclusion: "Not surprisingly, after just two experiments a revision in the theory appears necessary." Position judgment should be treated as a continuum: the farther apart the two things being compared, the less accurate the judgment.

## From two experiments to "stop using pie charts"

The second half of the paper uses the ordering to redesign four common charts:

| Original chart | Judgment the reader has to make | Replacement |
|---|---|---|
| Pie chart | Angle | Bar chart or dot chart, scale can run 0 to 100% |
| Divided (stacked) bar chart | Length of the middle segments | Grouped dot chart, every item on a common scale |
| Gap between two curves (e.g., Playfair's import-export chart) | Vertical length between the lines | Plot the differences as their own line |
| Shaded statistical map | Shading | One framed rectangle per state |

The framed rectangle in the last row is clever. Put a fixed-size frame around each bar and readers can compare not only the bars but also the empty space left inside the frames. For two long bars of nearly equal length, the unfilled parts differ by a much larger proportion, so it is easier to see which bar is longer.

The paper ends strongly: "We do not lightly recommend the dismissal of some of the most popular graph forms, but it appears to be the inescapable conclusion of this analysis." On the 1920s bar-versus-pie debate, their verdict was that neither should be used, because other methods are demonstrably better.

Put the conclusions next to the experiments and a gap appears. The experiments measured two comparisons, position beating length and position beating angle, both on a proportion-estimation task. The places of area, volume, and shading in the ranking come mainly from theory. The authors did not hide this. They wrote that, strictly speaking, they could only claim the results hold for the particular graphs in the experiment, and that "we have no proof that our laboratory results are realistic and work in the field, but it appears plausible." What got passed down was the ranking table; these qualifiers did not travel with it.

## 2010: a new platform, a new set of people

Heer and Bostock were testing a tool: if Mechanical Turk workers could reproduce lab results, many more chart experiments could be run, faster and for less money.

They copied the original design as closely as they could. They kept the original five bar-chart judgments and added two: angle in a pie chart and circular area in a bubble chart, both in the same question format as the bars (two marked elements, estimate what percent the smaller is of the larger). For the first time, angle and length could be compared on the same scale. 50 people answered each chart. Participants first passed a short qualification test to confirm they understood the task; in a pilot without it, over a tenth of responses were unusable.

The result: the five bar-chart judgment types kept the same accuracy order, with errors varying across proportions in a similar way, and position still significantly beat length. Area did worse than angle, and both did clearly worse than position. Theory also predicted that angle should be worse than length, and the data did **not** support that. The original paper did not find angle worse than length either; its two experiments simply could not be compared. In other words, as of 2010 the "length > angle" slot still had no experiment behind it.

The same paper ran some new experiments with results you can apply directly:

- **Rectangle area:** when comparing the areas of two rectangles, error was highest when both were squares; slightly different aspect ratios were judged more accurately, and the same held inside a treemap (a chart that shows values as nested rectangle areas). The authors suggest readers use side lengths as a proxy for area.
- **Chart height:** on a 0–100 scale, extra height helped little beyond 80 pixels; charts that were too short had clearly more error.
- **Gridline spacing:** keep gridlines at least 8 pixels apart.

The cost was about one sixth of a comparable lab study, and the experiments finished in days. The price was spelled out too: no control over screens, lighting, or viewing distance; the standard interface could not time responses reliably; and results varied more than in the lab. The authors also admitted they had underestimated response times and paid workers less than the U.S. minimum wage.

The paper's lasting impact is methodological: it made "run a chart experiment with a few hundred people online" a credible approach. Nearly all the follow-up studies in the next section used that method.

## Change the task and the ranking changes

The 1984 and 2010 experiments asked the same question: what percent is the smaller of the larger? Real readers usually come to a chart for something else.

[Saket, Endert, and Demiralp](https://arxiv.org/abs/1709.08546) (2019, IEEE TVCG) had 180 online participants use five chart types (table, line, bar, scatterplot, pie) for ten tasks: retrieving a value, finding an extremum, ordering, finding clusters, judging correlation, judging distribution, and so on. Their abstract states the conclusion: the effectiveness of these charts "significantly varies across task." Pie charts were about as accurate and fast as bars and tables on seven tasks, including retrieving values, finding extremes, ordering, filtering, and finding clusters, and fell behind only for correlation, anomalies, and distribution. Bars were the fastest and most accurate overall, but did not win every task.

[Kim and Heer](https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf) (2018, EuroVis) scaled up to 1,920 participants, comparing 12 ways of mapping two quantities and one category onto x, y, color, and size, across tasks that either read or compared single points or found which category had the maximum and compared category averages. Color-coded scatterplots did well for comparing single points but got worse for comparing averages as the number of categories grew. Encoding the primary quantity as dot size fell short of position for single points, yet for summary tasks it did about as well as the position-based designs. They also found that using size for a second quantity made readers worse at reading the primary quantity from position: with dots of different sizes, it is harder to see exactly what height each one sits at. You cannot see this when testing one encoding at a time.

[Lee et al.](https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf) (2026, IEEE TVCG) stripped away axes and chart scaffolding and directly compared seven ways of encoding values, such as length, area, and brightness, on four tasks. Length was near the top for estimating values but only middling for making one item pop out at a glance; area was poor at estimating values but best at pop-out. The authors caution that part of area's pop-out advantage may come from the test shapes simply being more conspicuous.

[Quadri and Rosen](https://arxiv.org/abs/2107.07477) (2022, IEEE TVCG) surveyed graphical perception studies since 1980, organized by task, and concluded that effectiveness varies with the task, the data, and design details, so no single chart suits every situation. They also note that studies in this area are rarely replicated, and that participants are mostly university students or paid participants on online platforms.

Putting these together:

| Judgment the reader makes | 1984 ranking suggests | Later experiments |
|---|---|---|
| Read an exact proportion (what percent is the smaller of the larger) | Position on a common scale | Holds, reproduced in both 1984 and 2010 |
| Read one value, find the largest | Position | Bars still good; pies not necessarily worse with small data (Saket) |
| Compare group averages, see the overall picture | Position | Size and color not necessarily worse (Kim & Heer) |
| Judge correlation, spot anomalies, or judge distribution | Position | Scatterplots and lines good; pies and tables poor (Saket) |
| Make one point pop out | Not covered | Area beats length (Lee et al.) |

## Change the people and the ranking changes too

A ranking table describes the "average reader." Davis et al.'s "[The Risks of Ranking](https://mucollective.northwestern.edu/files/2022-perception-individual-differences.pdf)" (IEEE TVCG, 2024) asks a different question: do individual people follow the same order?

They reran Cleveland and McGill's comparison task, with 109 online participants answering repeatedly on bar, stacked bar, pie, and bubble charts, and then estimated each person separately. On average, bars were still the most accurate. But roughly a fifth to a quarter of people were consistently more accurate with another chart type, and only a minority fit the standard order of bars first and pies second. In the authors' words, differences between individuals can dwarf the average differences between chart types.

Their advice to designers is practical: for most people, bars are about 2 percentage points more accurate; if you need those 2 points of precision, use bars, and otherwise chart type is probably not the deciding factor. A ranking tells you who wins, not by how much, and "by how much" is what you need when trading off design choices.

## Is the ranking still worth reading today?

Yes, but read the paper, not just the table.

The table spread because it is short, memorable, and easy to turn into a rule. Heer and Bostock noted in 2010 that it had influenced automated presentation systems; Kim and Heer point out that [APT](/posts/design/2026-12-10-infographic-mackinlay-apt-en), the 1986 automatic chart-design system, used Cleveland and McGill's ordering as its basis for effectiveness. But once it became a rule, all that survived was "position first." The paper's own qualifiers (the ordering is a hypothesis, the results hold for the graphs tested, position judgments depend on distance) fell away.

Three things in the original are still worth taking with you:

- **The method.** List the judgments readers have to make, then measure accuracy experimentally. Every later correction started from this approach.
- **The distance effect.** Put the things to be compared on the same scale, and put them close together. This is more directly usable than "position first."
- **The redesign direction.** If you want readers to see a difference, plot the difference instead of making them estimate the gap between two lines.

## Position beats angle only for reading exact proportions

Back to the opening question: how was "position beats angle" measured, and does it hold with different people?

It was measured with one question, "what percent is the smaller of the larger," using bar and pie charts without tick marks, judged quickly by eye, on paper or on screen. With a different group of people online, it largely holds for that same question. Change the task to finding a maximum, comparing averages, or judging correlation, or look at individual people, and the order starts to loosen. So this ranking is the default for reading exact proportions, not a law for every chart.

The four judgments from the earlier article in this series, "[Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)" (reading values, comparing sizes, seeing trends, spotting anomalies), tell you when to use the table: for reading values and comparing sizes, follow the ranking and choose position on a common scale; for trends, anomalies, or making something pop out, consult the "later experiments" table above. Note that "what share of the whole is this slice" is a different question from "what percent of the largest slice is this one": the denominator changes from the largest slice to the whole circle, so the 1984 result does not carry over directly. That question is covered in "[What Goes Wrong with Pie Charts, 3D and Area Icons](/posts/design/2026-12-10-infographic-pie-3d-area-en)" in this series.

## Something to try tonight

Open a chart you made recently and write one sentence next to it: "A reader looking at this chart needs to answer ___."

- If the answer is "how many times bigger is A than B" or "how much more is X," put the things being compared on one common scale, side by side. Turn stacked bars into grouped bars, and draw the gap between two lines as its own difference line.
- If the answer is "which group averages higher," "which way is the overall trend going," or "which point looks wrong," do not switch encodings just because the ranking table says angle or color is worse. Test it on two or three people first.
- Borrow Cleveland and McGill's question for the test: show the chart for 5 seconds and ask "roughly what percent of the larger one is the smaller one?" (or whatever question you actually want answered), and note how far the answer is from the true value. Try another design, ask again, and keep the one with smaller errors.

## Self-check

For each scenario, decide whether the ranking table applies.

**Scenario 1:** A quarterly report needs to show your manager "how many times larger this year's cloud cost is than last year's," and you have two pie charts side by side.

<details>
<summary>Suggested answer</summary>

It applies. This is reading an exact proportion, the very task the 1984 experiment measured. Draw the two years' amounts as two bars on one common scale, side by side; that beats two pies.

</details>

**Scenario 2:** A weekly product report needs everyone to see at a glance "which region has the worst average response time," with 15 regions and dozens of data points per region.

<details>
<summary>Suggested answer</summary>

Not directly. This is a summary task (comparing averages) with many categories. Kim and Heer found that color-coded scatterplots get worse at comparing averages as categories increase. Compute each region's average first, plot them as a sorted dot chart or bar chart, and use one accent color for the worst region.

</details>

**Scenario 3:** A colleague says "research proves pie charts are the worst; ban them company-wide."

<details>
<summary>Suggested answer</summary>

The research proves something narrower. The 1984 study measured proportion estimation; later experiments found pies do not necessarily lose to bars for retrieving values or finding extremes, and individual differences can exceed chart-type differences. A reasonable reply: switch to bars when readers must compare exact proportions; when you only need people to see "this slice is about half," test with readers before deciding.

</details>

If you have not read the series overview yet, start with the [series overview](/posts/design/2026-12-10-infographic-design-series-intro-en). For why "understood" and "remembered" need to be measured separately, see [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en). On this site, [When Teaching Articles Need Diagrams](/posts/learning/2026-10-13-diagrams-in-teaching-articles-en) covers whether to draw a figure in teaching contexts and which kind.

## Appendix: experiment specifications

The main text keeps only the numbers you need to make a judgment. The remaining specifications are listed here for checking against the papers.

| Study | Item | Figures |
|---|---|---|
| Cleveland & McGill 1984, position vs. length | Participants | 55 took part, 51 analyzed |
| | Stimuli | 50 printed charts; judged ratios ranged from 0.18 to 0.83 |
| | Results | Length errors 1.4 to 2.5 times position errors; large errors (log error above 4) occurred 5.3 times as often for length as for position |
| | Distance effect | Bars 0, 2.8, and 5.6 cm apart horizontally; error rose in that order |
| Cleveland & McGill 1984, position vs. angle | Participants | 54 took part, 51 analyzed |
| | Stimuli | 10 data sets × pie and bar = 20 charts, 80 judgments |
| | Results | Angle minus position mean log error 0.97 (95% interval 0.79 to 1.15); 2 to the power 0.97 is about 1.96; large errors occurred 7.3 times as often for angle as for position |
| | Error formula | log₂(\|judged % − true %\| + 1/8); midmean (mean of the middle half) across the 51 people for each item, then averaged |
| | Bias | Length and angle systematically underestimated when the true proportion was 25% to 50% |
| Heer & Bostock 2010, proportional judgment | Setup | 380×380 pixels; 7 judgment types × 10 charts = 70 tasks; 50 people per chart; $0.05 per judgment |
| | Qualification | Only 14 of 3,481 (0.4%) picked the wrong "smaller" element; without the qualification test, over 10% of pilot responses were unusable |
| Heer & Bostock 2010, chart height and gridlines | Conditions | Heights 40, 80, 160, 320 pixels; gridlines every 10, 20, 50, 100 units |
| | Results | 40 pixels significantly worse; little difference at 80 pixels and above; gridlines at least 8 pixels apart |
| Heer & Bostock 2010, cost | All experiments | 186 participants; $367.77 spent versus an estimated $2,190 for comparable lab studies; median response time 42 seconds |
| Davis et al. 2024 | Scale | 109 people, 130,800 judgments |
| | Individual differences | About 20–25% consistently more accurate with another chart type; fewer than 40% fit "bars first, pies second" |
| | Effect size | For most people, bars about 2 percentage points more accurate than the other three types |

## References

- Cleveland, W. S., & McGill, R. (1984). [Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf). *Journal of the American Statistical Association*, 79(387), 531–554. ([JSTOR](https://www.jstor.org/stable/2288400))
- Heer, J., & Bostock, M. (2010). [Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design](https://idl.cs.washington.edu/files/2010-MTurk-CHI.pdf). *ACM CHI 2010*.
- Saket, B., Endert, A., & Demiralp, Ç. (2019). [Task-Based Effectiveness of Basic Visualizations](https://arxiv.org/abs/1709.08546). *IEEE TVCG*.
- Kim, Y., & Heer, J. (2018). [Assessing Effects of Task and Data Distribution on the Effectiveness of Visual Encodings](https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf). *Computer Graphics Forum (EuroVis)*, 37(3).
- Quadri, G. J., & Rosen, P. (2022). [A Survey of Perception-Based Visualization Studies by Task](https://arxiv.org/abs/2107.07477). *IEEE TVCG*.
- Davis, R., Pu, X., Ding, Y., Hall, B. D., Bonilla, K., Feng, M., Kay, M., & Harrison, L. (2024). [The Risks of Ranking: Revisiting Graphical Perception to Model Individual Differences in Visualization Performance](https://mucollective.northwestern.edu/files/2022-perception-individual-differences.pdf). *IEEE TVCG*, 30(3), 1756–1771.
- Lee, S., Park, S., Chang, M., & Seo, J. (2026). [Revisiting Channel Effectiveness: A Multi-Dimensional Evaluation with Primitive Visual Stimuli](https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf). *IEEE TVCG*.
