---
title: "When to Use a Table Instead of a Chart: Lookup, Ranking, and Two-Way Comparison"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, tables, design]
lang: en
series:
  name: "Infographic Design"
  order: 12
tldr: "Use a table when readers need to look up a precise value in a particular cell, read ranks, or compare in both directions across rows and columns. Use a chart when they need to see direction, outliers, or the overall shape. When both needs are present, pair them: the chart in the body, the full numbers in a table. The research is split: in a 1997 experiment tables were faster on all five chart-reading tasks, while in 2025, judging the direction of a single line was faster and more confident with a chart, with no difference in accuracy."
description: "The cases where tables beat charts: lookup and precise values, ranks, and two-way comparison; the conditions under which Meyer 1997 and Katsarava 2025 reached opposite results; why Gelman 2011, 'Why Tables Are Really Much Better Than Graphs', is satire and should not be quoted at face value; and a three-question decision table for table, chart, or both, with a self-check."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-when-to-use-tables)

Say you need to show six models' scores on four benchmarks. The reflex is a grouped bar chart: six groups, four bars each, four colors, one legend. Now a reader wants to know "what did the model I use score on the coding benchmark?" They have to find the coding color in the legend, find that bar in the right group, and then follow the gridlines to estimate "somewhere in the 70s." Put the same numbers in a six-row, four-column table and the reader sees 73.4 at a glance.

That doesn't make tables better. If you want readers to see that "the new model beats the old one on every benchmark," a table makes them subtract cell by cell, while a chart shows it at once. Tables and charts are good at different things. The trouble is that people who make graphics often treat "I have numbers" as "I need a chart."

An earlier post in this series, "[Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)," argued that you should first write down what judgment the reader has to make, then pick the form. One option is not to draw a chart at all. Which judgments does a table handle better? What does the research say? And one paper on this is routinely misquoted.

## Three questions: table, chart, or both

Before you start, ask these three questions of your numbers:

| Question | Examples of "yes" | Recommendation |
|---|---|---|
| Does the reader need to look up a precise value in a particular cell? | Their own county's electricity rate, the score of the model they use, a number they'll put into a quote or a form | Table |
| Does the reader need ranks? | University rankings, top-ten sales, a benchmark leaderboard | Table (if they need the size of the gaps, chart the underlying scores, not the ranks) |
| Does the reader need to compare in both directions? | Region × month, model × benchmark, where readers sometimes compare along a row and sometimes down a column | Table; if one direction matters most, chart only that direction and attach the full table |

If all three answers are "no" and the reader needs to see direction, outliers, the shape of a distribution, or the relationship between two variables, draw a chart. If at least one answer is "yes" and there is also a shape the reader should see at a glance, use both.

The three questions rest on different kinds of evidence. Lookup and precision have experimental support and are the consensus across style guides. Ranks and two-way comparison rest on newsroom guidance, not experiments.

## Lookup and precise values: what tables are for

Data visualization consultant [Stephen Few's white paper](https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf) says that neither tables nor graphs are better, "they are simply different," and then draws the line:

> Tables work best when the display will be used to look up individual values or the quantitative values must be precise. Graphs work best when the message you wish to communicate resides in the shape of the data (that is, in patterns, trends, and exceptions).

In his six-step process, step two is deciding whether you need a table, a graph, or a combination of both, before any choice of chart type.

Lisa Charlotte Muth, a designer at the charting tool Datawrapper, adds two cases in ["What to consider when creating tables"](https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables). First, when readers will act on the numbers, the table becomes a decision tool: the best interest rate, the cheapest plan, where precise numbers change the choice. Second, some quantities already carry strong intuitions, such as ages or drink sizes. Nobody reads 6 and 18 years old as "three times as old," and drawing ages as bars looks strange.

Precision also has an experimental angle, stated plainly by the 1997 experiment discussed below. A reader reads 47.125 in a table as 47.125; the same number on a chart can at best be read as "about 47."

**Action**: next to your draft, write the one question a reader is most likely to ask. If it contains "how much," "what score," or "which is cheapest," start with a table.

## Ranks: a rank is not a length

Muth points out that ranks are a special kind of number:

> Ranks are special numbers: 1 doesn't mean half as good as 2, but "somehow better". Visualizing ranks might support that false reading.

Draw ranks as bars and the first-place bar is half as long as the second-place bar, so readers pick up a "twice as good" that isn't in the data. If all you have is ranks, use a table. If the ranks come from scores (total benchmark score, revenue) and readers want to know how far ahead first place is, chart the scores and put the ranks in the labels.

**Action**: check whether the numbers you're about to chart are ordinals like 1, 2, 3. If so, switch to a table, or go back and chart the scores behind the ranks.

## Two-way comparison: a chart has to pick a direction for the reader

With region × month data, a chart forces you to choose a direction first. Should readers compare regions within a month, or months within a region? A grouped bar chart or a line chart makes only one of those comparisons easy.

Muth's point is that a table offers both. She also names the cost: every comparison is mental arithmetic for the reader, and trends and outliers are easy to miss.

The 1997 experiment saw an extra cost for charts with several series. Going from two series to four slowed line graphs down by more than twice as much as it slowed tables. The authors suggest one reason: readers first have to check the legend to see which line is which.

**Action**: ask "which direction will readers compare most often?" If you can answer, chart only that direction and leave the other to an attached table. If you can't, or both directions matter equally, use a table. Then bold or color the highest and lowest value in each column, which adds the at-a-glance view of extremes that tables otherwise lack.

## What the research says: one study where tables win everything, one where charts are faster

Researchers have compared tables and graphs since at least the 1920s, and the results have never lined up. These two studies are the ones most often set against each other.

### Meyer 1997: tables were faster on all five tasks

In an experiment [published in *Human Factors*](https://doi.org/10.1518/001872097778543921), Israeli researchers Joachim Meyer, David Shinar, and David Leiser showed 60 industrial engineering undergraduates tables, line graphs, and bar graphs. The data were five days of sales for three kinds of flowers. There were five kinds of questions: read one point's value, compare two days for the same flower, compare two flowers on the same day, read the trend, and find the maximum. Tables were fastest on all five, and no less accurate than the graphs.

Worried that their graphs simply weren't good enough, the authors rewrote the plotting program, redesigned the graphs following the design advice of the time, and ran a second experiment with new participants and data of varying size. The results were nearly identical: graphs took about a second longer on average than tables, and tables were again the most accurate.

The authors explain the result as visual search. Every number in a table sits in a fixed position, while a point on a graph requires checking the legend, finding the location, and reading off the scale. They did not conclude that everyone should switch to tables; in fact every result in the paper is shown as a graph. They explain that the study measured only speed and accuracy, and that "for communication purposes, graphs might be preferable," because graphs let the designer point out which patterns matter.

Keep the conditions in mind: 1990s monochrome monitors, a legend on every graph, and in the first experiment just a 3 × 5 data set. [Gelman and colleagues' 2002 paper](http://www.stat.columbia.edu/~gelman/research/published/dodhia.pdf) relays the view of a 1999 follow-up paper by Meyer and colleagues: the data set was too small and the questions did not use the organizing advantage of graphs, which tilted the comparison toward tables.

### Katsarava & Gaschler 2025: for judging direction, charts were faster and more confident

In 2025, Katsarava and Gaschler at the FernUniversität in Hagen, a German distance-learning university, published [a pair of online experiments](https://link.springer.com/article/10.1007/s43545-025-01165-y) using climate data. Each of 190 students saw two line graphs and two tables, each showing a single eight-year series on glaciers, ocean temperature, carbon emissions, or sea level. The task was to say whether the series was rising or falling.

Accuracy did not differ significantly between graphs and tables. Graphs were faster: participants were split into a group whose charts and tables had labels and a group whose did not, and in the labelled group graphs took 18 seconds on average against 23 for tables. Readers were also more confident in their answers. In a second experiment, 206 people predicted each series' value for 2023. People looking at graphs made more extreme predictions, closer to what you get by drawing a straight line through the eight years and extending it to 2023; people looking at tables stayed closer to the numbers already shown.

The authors say outright that their results are incompatible with studies, including Meyer 1997, that found tables better or found no difference.

### Reading the two together

The two studies' conditions are close to opposite. Meyer's graphs had two to four series and every question required the legend, and most tasks asked for specific points. Katsarava's graphs had a single line and no legend to consult, and the task was the overall direction or an extrapolation. Meyer did test reading trends, and tables were faster there too, but readers first had to pick out the one line the question asked about from three. Put together, the studies line up with Few's division: when readers need a specific point, tables win; when they need the shape of one line, charts win. The more series a chart carries, the worse it fares.

Both studies measured how quickly, accurately, and confidently people read in the moment. Neither measured what readers remembered later or whether it changed their decisions. "Read faster" and "acted on it" are two different things.

## Gelman 2011 is satire: don't misquote it

People who write about tables and charts often cite statistician Andrew Gelman's ["Why Tables Are Really Much Better Than Graphs"](https://sites.stat.columbia.edu/gelman/research/published/tables4.pdf), published in 2011 in the *Journal of Computational and Graphical Statistics*. The title is blunt, and from the title alone it's easy to write "even statisticians say tables beat charts."

The paper is satire. Gelman explains at the start that it is written "in the voice of a hypothetical old-school analytical statistician," and that it began as an April Fool's blog post. His own position is in the same paragraph:

> if graphs really are so wonderful and underused in applied statistics (as I in fact believe), what is holding people back from integrating them much more into data analysis?

Most of the advice is ironic: give tables at least four significant digits, use the statistical software's default output, label rows with the program's all-caps variable names. If you must draw a chart, use Excel's 3-D colored bars with a different color for each bar. All of this mimics opponents of graphics, to provoke discussion. His real position is in a paper written nine years earlier with Pasarica and Dodhia. They went through an issue of the *Journal of the American Statistical Association* (JASA), which contained 60 tables, took seven of them, redrew them as graphs, and argued that statisticians should practice what they preach.

One passage is half-serious and worth keeping: economics journals use a standardized table format, so expert readers can find the numbers they want without learning a new kind of display for each paper. That echoes the earlier point about formats readers already know.

**When citing**: to cite Gelman on tables, cite the division of labor from the 2002 paper's literature review: "tables are best suited for looking up specific information, and graphs are better for perceiving trends and making comparisons and predictions." The 2011 paper can only be described as "Gelman satirically laying out the case against graphics," never as Gelman arguing that tables are better.

## Both: you don't have to choose

When one of the three questions is "yes" and there is also a shape the reader should see at a glance, pairing the two is usually the least effort. Few's six steps already list "a combination of both" as an option. Three concrete ways to do it:

1. **Label values directly on the chart.** Gelman and colleagues (2002) suggest that when precise values and relationships are both needed, the values can be shown as labels on the graph. This works for charts with few points, such as five bars.
2. **Chart in the body, full numbers in a table.** Chart only the direction readers need most, and put the table below the chart or in a collapsible section. This site's [post on accessibility in teaching articles](/posts/learning/2026-10-14-accessibility-in-teaching-articles-en) also recommends giving a one-sentence trend and a data table alongside any data chart; screen-reader users can go straight to the table.
3. **Add a little chart to the table.** Muth suggests in-cell bars for the most important column, color scales to mark high and low values, or [sparklines](/posts/design/2026-12-10-infographic-tufte-beautiful-evidence-en). Note that sparklines by default give each row its own y-axis, so each shows its own trend but rows can't be compared with each other: a row rising from 100 to 110 and another rising from 10 to 50 can look equally steep.

How to lay out the table itself (number alignment, typefaces, zebra striping, mobile) is covered in "[Table Typesetting: The Evidence on Alignment, Numeral Styles and Zebra Stripes](/posts/design/2026-12-10-infographic-table-typesetting-en)" in this series.

## Back to the model scores

Six models × four benchmarks, run through the three questions:

- **Lookup**: readers will look for the model they use. Yes → table.
- **Ranks**: readers want to know who's first. Leaderboard sites often give ranks directly; if you have the scores, sort the table by total score and skip a separate rank chart.
- **Two-way comparison**: readers sometimes ask "who's best on this benchmark" and sometimes "where is this model weak." Yes → table, with the top score in each column in bold.

So the main display is a table. If the article's point is "the new generation improved most on coding," add one bar chart showing only the coding benchmark, old generation against new, next to the paragraph that makes that claim.

## Self-check

**Scenario 1:** You're writing about air quality across Taiwan's 22 counties and cities in 2025, with monthly average PM2.5 for each of the 22 × 12 combinations. The article's point is that "central and southern Taiwan are clearly worse in winter."

<details>
<summary>Suggested answer</summary>

The point is a shape (winter, central and south higher), so the main display should be a chart: a county × month heatmap with counties ordered north to south, or line charts for a few representative counties. Readers will also want to look up their own county, and 22 × 12 is two-way data, so put the full table below the chart or in a collapsible section. With a table alone, readers have to assemble "winter in the central and south" from 264 numbers themselves.

</details>

**Scenario 2:** An internal weekly report lists the top ten salespeople of the quarter, and the manager only looks at ranks and names.

<details>
<summary>Suggested answer</summary>

This is ranking, and the reader only reads ranks → table. Don't draw ranks 1 to 10 as bars, which invites the reading "first place is half of second place." If the manager actually cares how far ahead first place is, chart the sales figures instead and put the ranks in the labels.

</details>

**Scenario 3:** A colleague sends a screenshot of a paper titled "Why Tables Are Really Much Better Than Graphs" and says, "See, even statisticians say tables are better. No charts in the report."

<details>
<summary>Suggested answer</summary>

That paper is Gelman's satire, written in the voice of an imaginary old-school statistician and originally an April Fool's post; at the start he says he believes graphs are underused. To cite Gelman, cite the 2002 division: tables for looking up specific numbers, graphs for trends and comparisons. To actually decide between a table and a chart for the report, go back to the three questions: does the reader need to look up values, read ranks, or compare in two directions?

</details>

This site's [When a Teaching Article Should Use a Diagram](/posts/learning/2026-10-13-diagrams-in-teaching-articles-en) has a table matching content types to representations, and it recommends a table for "comparing several options on the same dimensions"; it pairs well with this post.

## References

- Few, S. (2005). [Effectively Communicating Numbers: Selecting the Best Means and Manner of Display](https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf). Perceptual Edge white paper.
- Muth, L. C. (2019). [What to consider when creating tables](https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables). Datawrapper Blog.
- Meyer, J., Shinar, D., & Leiser, D. (1997). [Multiple Factors that Determine Performance with Tables and Graphs](https://doi.org/10.1518/001872097778543921). *Human Factors*, 39(2), 268–286. (Full text also at [The Free Library](https://www.thefreelibrary.com/Multiple+factors+that+determine+performance+with+tables+and+graphs.-a019793879).)
- Katsarava, M., & Gaschler, R. (2025). [Trend evaluation in short time series of climate change data – numerous advantages of line graphs over numbers](https://link.springer.com/article/10.1007/s43545-025-01165-y). *SN Social Sciences*, 5(9).
- Gelman, A., Pasarica, C., & Dodhia, R. (2002). [Let's Practice What We Preach: Turning Tables into Graphs](http://www.stat.columbia.edu/~gelman/research/published/dodhia.pdf). *The American Statistician*, 56(2), 121–130.
- Gelman, A. (2011). [Why Tables Are Really Much Better Than Graphs](https://sites.stat.columbia.edu/gelman/research/published/tables4.pdf). *Journal of Computational and Graphical Statistics*, 20(1), 3–7. (Preprint.)
