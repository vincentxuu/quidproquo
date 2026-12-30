---
title: "Tables or Graphs in Business Reports: Stephen Few's Show Me the Numbers, Which Rules Have Evidence, and What Changed After 2021"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, tables]
lang: en
series:
  name: "Infographic Design"
  order: 14
tldr: "Few's Show Me the Numbers reduces the choice between tables and graphs to one rule: use a table when readers look up individual values or need precision, and a graph when the message lives in shape, trends, or exceptions. Most of his table rules come from perceptual principles and practice, not experiments; only right-aligning numbers has a direct small-sample test, and it helped when digit lengths varied."
description: "A second-hand reading guide to Stephen Few's Show Me the Numbers: how his public white papers, slides, and reading notes set out tables versus graphs, eight relationships, and table design; which rules have experimental support and which are conventions; and how to read the book after Few's 2019 retirement and his blog's final post in 2021."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-few-show-me-the-numbers)

In offices in Taiwan, the most common way to present numbers in a weekly report, a monthly review, or a board deck is still an Excel table: every cell has a grid line, numbers sit centered, units are repeated in every cell, and decimal places vary from row to row. That is exactly the setting [Stephen Few](https://www.perceptualedge.com/about.php) wrote *[Show Me the Numbers: Designing Tables and Graphs to Enlighten](https://www.analyticspress.com/smtn.php)* for. Few founded the data visualization consultancy Perceptual Edge in 2003. Before that he spent years in business intelligence and information technology, and he taught data visualization in the MBA program at UC Berkeley. The book first appeared in 2004; Analytics Press published a second edition in 2012. It was his first book and, among his six books, the one devoted specifically to tables and graphs in business reports. Every office has seen the charts it criticizes, yet most people still hit Excel's defaults and stop there.

This post has not read the whole book. No full text or substantial official sample of *Show Me the Numbers* is public, so this post draws on several kinds of public material: Few's own [white paper](https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf), the [official summary](https://www.perceptualedge.com/images/Effective_Chart_Design.pdf) he wrote for the book's second edition, a [workshop presentation](https://ies.ed.gov/national-forum-education-statistics-nfes/2026/02/table-and-graph-design-effective-communication), articles, and blog posts on Perceptual Edge; the publisher's [book page and table of contents](https://analyticspress.com/images/SMTN-TOC.pdf); and independent reading notes and reviews ([Principus](https://principus.si/2021/03/22/stephen-few-show-me-the-numbers-designing-tables-and-graphs-to-enlighten), [Data Rocks](https://www.datarocks.co.nz/blog/data-viz-bookshelf_show-me-the-numbers-stephen-few), [Dallas Marks](https://dallasmarks.com/show-me-the-numbers/), and [Claus Wilke's bibliography note](https://clauswilke.com/dataviz/bibliography.html)). It also checks the table and graph experiments already reviewed in this series, and a [PolicyViz interview](https://policyviz.com/podcast/episode-259-nick-desbarats/) in which instructor Nick Desbarats discusses Few's retirement. So this post covers only the book's core claims and the discussion around them, not chapter details. Whenever a claim is attributed to the book, it has been checked against the author's official material and at least one independent record; where only one source exists, the post names that source.

Our focus is on two things: choosing between a table and a graph, and designing tables. These are the parts of Few's rules that get copied most and tested least. After reading you can do two things: repair one of your weekly report tables with Few's table rules, and tell whether a piece of "chart best practice" rests on an experiment, a perceptual principle, or merely convention.

## What Few sets out to prove: pick the right form first, then make the important numbers stand out

The official summary that Few wrote for the second edition opens by saying that most presentations of quantitative business data are "poorly designed – painfully so, often to the point of misinformation." He notes that the problem is rarely noticed and even more rarely addressed, because almost no one has been trained in table and graph design. The publisher's [book page](https://www.analyticspress.com/smtn.php) and the independent reading notes describe the same scope: the book starts with basic statistics and visual perception, moves through the varieties and design of tables and graphs, and the second edition adds practice sections and quantitative narrative.

The whole book reduces to an order of decisions. Effective presentation of quantitative information involves two fundamental challenges: first, selecting the best medium of display; second, designing the visual components of that display so they convey the message clearly. Few's official summary puts it as "selecting the best medium of display" and "designing the visual components of the display to convey the message as clearly as possible." That sounds obvious, but the book spends its length showing that choosing a form is not a matter of taste; you work backward from the judgment readers need to make. And a table is not "the chart I didn't have time to draw." It is a form with its own design craft.

## Pick the medium first: are numbers being looked up, or is the shape doing the talking?

Few states the division of labor most directly in a 2005 white paper. First the definitions: a table expresses data as text arranged in columns and rows; a graph encodes data as visual objects positioned against scales on axes. Then comes the sentence quoted most often:

> Tables work best when the display will be used to look up individual values or the quantitative values must be precise. Graphs work best when the message you wish to communicate resides in the shape of the data (that is, in patterns, trends, and exceptions).

The same section opens by reminding readers that for tables and graphs, "neither is better than the other—they are simply different." The 2012 official summary adds "entire sets of values must be compared" to the case for graphs. In plain terms: if readers need to look up one number, take it to a quote or fill in a form, or have numbers that must be precise, use a table. If the point is the shape of the data, such as a trend, a pattern, or an outlier, use a graph. That order matches [Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en).

Few then breaks chart selection down by relationships. His 2005 white paper lists seven common relationships in business data: time series, ranking, part-to-whole, deviation (the gap between actuals and a target), distribution, correlation, and nominal comparison. The 2012 official summary lists eight, adding geospatial data. Each relationship maps to suitable points, lines, bars, or boxes, which becomes the "Graph Selection Matrix" in the official summary. Readers do not need to memorize that matrix. The point is that Few puts "know your message first" at step one. The six stages in his 2005 white paper are:

1. Determine your message and the data.
2. Decide whether you need a table, a graph, or both.
3. Decide how to encode the values.
4. Decide where each variable goes.
5. Design the remaining objects.
6. Decide whether particular data should be featured.

The table-or-graph decision comes before encoding and styling. The order itself is the argument.

The opening example in the white paper is telling too. Three job candidates are rated in six areas of competence. Someone makes a radar chart because it looks impressive. Few says a plain table that ranks candidates by their average rating lets the big boss see who is strong where much faster. His claim is not that bars always beat tables. It is that the message decides the medium.

## Table design: remove non-data ink first, then line up the numbers

In a 2009 [presentation](https://ies.ed.gov/national-forum-education-statistics-nfes/2026/02/table-and-graph-design-effective-communication) at a U.S. National Forum on Education Statistics session, Few puts table design under two steps: reduce the non-data ink, and enhance the data ink. The idea of a "data-ink ratio" comes from Edward Tufte's 1983 *[The Visual Display of Quantitative Information](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/)*. Few's use of it is practical. Text and numbers are the data; grid lines, fills, and empty space are supporting components. Supporting components should help, not steal the scene. His rule is to use the least visible means that supports the function of the non-data ink, and the least visible means is usually white space. When white space cannot separate columns and rows well enough, use a subtle fill or a thin, light rule. For grouping, use white space and subtle shading instead of heavy boxes that chop up the data.

The rest of the rules line up across his official presentation and the independent reading notes. Put into one table:

| Rule | What to do | Main basis |
|:---|:---|:---|
| Drop grid lines; separate with white space | In most tables white space alone is enough. When rows are wide and hard to track, add more space or a subtle fill; use thin, light rules only when needed | Perceptual principles and practice |
| Right-align numbers, left-align text | Align numbers on the decimal point or rightmost digit, with the same number of decimal places per column. Align text and headers left. Center a text column only when every value has the same character count and is much shorter than the header; keep each part of a date a fixed width | The mechanics of place value; reading direction for text |
| Sort by the reader's question | The independent chapter notes record: run time series across columns and rank from top to bottom; numbers and dates follow natural order, and alphabetical order is for data with no built-in order | Symbolic convention and reader expectations |
| Group without heavy lines | Insert only enough vertical space to make the break visible; repeat column headers for each group; keep group structure the same; line up columns to ease comparison | Gestalt proximity and continuity |
| Make the table self-contained | Title says what it contains; give units, date range and collection date, notes when needed, and contact information. Highlight key values with a border, subtle fill, bold, or colored text | Communication convention; Gestalt enclosure supports borders |

Together, the first two columns form a checklist for repairing an existing report. Here is a fictional training-completion weekly report. The "before" version looks like a typical Excel export: centered, units repeated after every number, inconsistent decimals, no sort order.

| Department | Required | Completed | Completion rate | Average hours |
|:---:|:---|:---|:---|:---|
| R&D | 42 people | 40 people | 95.24% | 3.5 hours |
| Sales | 28 people | 21 people | 75.00% | 4.00 hours |
| Support | 18 people | 17 people | 94.44% | 2 hours |
| Warehouse | 15 people | 11 people | 73.33% | 2.50 hours |

Apply Few's rules in five moves. Write a title that states the period and content. Move units to the title and headers. Right-align numbers and use one decimal place per column. Sort rows by completion rate from high to low. Mark the cell that needs attention. In an actual report, drop the grid lines and keep only a light rule under the header (in Markdown, the site's table styles handle the lines, while the spacing and right alignment come from CSS).

**Training completion by department, November 2026** (units: people, %, hours; fictional data)

| Department | Required | Completed | Completion rate (%) | Average hours |
|:---|---:|---:|---:|---:|
| R&D | 42 | 40 | 95.2 | 3.5 |
| Support | 18 | 17 | 94.4 | 2.0 |
| Sales | 28 | 21 | 75.0 | 4.0 |
| Warehouse | 15 | 11 | **73.3** | 2.5 |

Of these changes, only right-aligning numbers has a direct experiment. Most of the rest are conventions Few derived from perceptual principles and consulting experience. The next sections say how far the evidence goes.

## How Few writes: absolute rules with the exceptions tucked into the details

Read Few's public articles and his tone is blunt; his verbs are often always and never. His 2005 piece "[Grid Lines in Graphs are Rarely Useful](https://www.perceptualedge.com/articles/dmreview/grid_lines.pdf)" says that "Grid lines are rarely useful and dark grid lines are never useful." The same article then lists four cases where grid lines do help: a very wide graph where readers need help tracking back to the scale; comparing subtle differences close to the baseline; comparing two lines along a categorical axis where the eye drifts to the wrong position; and isolating a region in a scatter plot.

The pattern of an absolute rule followed by exceptions shows up in his table advice too. He says numbers should "always" be right-aligned, yet a text column can be centered when every entry has the same character count and is much shorter than the column label. Date alignment does not matter as long as each part has a consistent number of digits. Rules and grid lines in tables are not forbidden; they should serve their function in the least visible way. Many secondary summaries keep only the "always" half and turn it into a slogan such as "tables must never have lines." Reading Few's own text shows rules that are closer to principles with conditions attached.

His basis is mainly three things. The first is Tufte's data-ink ratio. The second is visual perception research: pre-attentive attributes (differences such as color or length that pop out before close inspection), Gestalt enclosure and proximity (the eye reads things that sit close or connect as a group), and the eye judging relative differences rather than absolutes. The third is before-and-after examples drawn from his consulting and teaching. His 2005 white paper gives no list of experiments in its tables-versus-graphs section; even the line that roughly "75% of all business graphs display time series" is attributed only to "studies" that are not named. He was openly skeptical of academic visualization research, too. His 2015 essay "[Information Visualization Research as Pseudo-Science](https://www.perceptualedge.com/articles/visual_business_intelligence/infovis_research_as_pseudo-science.pdf)" opens by saying that research in the field is "usually mediocre, often severely flawed, and only occasionally well done." That helps explain what the rules are: a practitioner's distillation of perceptual principles and experience, not laws derived from controlled experiments. It does not make them useless; it tells you what kind of claim you are holding.

## Later experiments and reviews: which rules have evidence, which are convention

Lay Few's rules beside the experiments reviewed in this series and a useful line appears. The broad rule "pick the form by task" has experimental support, but studies pull in different directions. For the table details, only a few have direct tests; the rest are mechanisms that make sense and have not been measured. Item by item:

| Few's rule | Evidence reviewed in this series | How to read it |
|:---|:---|:---|
| Use tables to look up values or demand precision; use graphs when the message is shape, trend, or exception | [Meyer et al. 1997](https://doi.org/10.1518/001872097778543921) had university students do five tasks and tables were faster on all five. [Katsarava and Gaschler 2025](https://link.springer.com/article/10.1007/s43545-025-01165-y) had students judge trends in single line series; graphs were faster and readers were more confident, with no significant accuracy difference | The direction holds; the boundary depends on task and number of series. Details in [When to Use a Table Instead of a Chart](/posts/design/2026-12-10-infographic-when-to-use-tables-en) |
| Right-align numbers on the decimal point, same decimal places per column | The only direct experiment this series found is [Li et al. 2020](https://doi.org/10.1145/3378904.3378924): in a small sample on a monitoring interface, right alignment was clearly faster when digit lengths varied; with equal-length values, the three alignments made no difference. Tabular figures and fixed decimal places have no separate experiment | The place-value reason is solid; the experimental base is thin. Right-align columns whose digits vary |
| Left-align text | In the same study, an alignment test on Chinese equipment names found no significant difference among left, center, and right | A reading-direction convention with no direct evidence |
| Remove grid lines; use white space and light, thin rules | The studies reviewed in this series do not test this rule directly. [Tensmeyer et al. 2023](https://doi.org/10.1145/3543507.3583506), testing tables on phones, found that tighter cell padding led to faster completion, the opposite of the print-table intuition to add more white space | A convention drawn from data-ink and Gestalt ideas; judge mobile long tables separately |
| Use subtle fills or row shading when space runs out | [Enders 2008](https://alistapart.com/article/zebrastripingdoesithelp/)'s online studies and [Ji et al. 2024](https://doi.org/10.31219/osf.io/2t3sc)'s eye-tracking study found zebra striping (shading alternate rows) helped tasks that require horizontal back-and-forth, such as looking up values and comparing ratios. Readers preferred it, and no one was slower or less accurate | Evidence exists, but it depends on task. Zebra striping extends Few's white-space advice; it is not his core claim. Details in [Table Typesetting](/posts/design/2026-12-10-infographic-table-typesetting-en) |
| Highlight key values with borders, fill, bold, or colored text | Perceptual psychology supports that enclosure and contrast are noticed first. Which of the four works best inside tables has no direct test in this series | A principle derived from perception, with no experimental ranking; use it sparingly and clearly |
| Make titles, units, dates, notes, and sources complete | No direct experiment found in this series | Communication convention; the least controversial part in practice |
| The second edition's list of "silly graphs that are best forsaken" (donut, radar, stacked area, circle, unit, funnel, waterfall) | Perceptual studies support problems with 3D, area, and angle judgments; see [What Goes Wrong with Pie Charts, 3D and Area Icons](/posts/design/2026-12-10-infographic-pie-3d-area-en). But a blanket ban is a stance. Unit charts appear on the list, while [Haroz et al. 2015](https://kosara.net/papers/2015/Haroz-CHI-2015.pdf) found countable icon units easier to remember without hurting reading; see [Decoration Is Not the Sin](/posts/design/2026-12-10-infographic-icons-pictographs-en) | Separate the mechanism (how a form distorts) from the prohibition (never use it). The mechanism has evidence; the prohibition is the author's stance |

This distribution of evidence explains why Few's table rules became common sense in business. Economist Jonathan Schwabish's 2020 [ten guidelines for better tables](https://doi.org/10.1017/bca.2020.11) credits *Show Me the Numbers* and a blog post in a caption, yet the paper contains no experiments. Later, [Remshard and Queenborough 2023](https://doi.org/10.1002/ece3.10062) surveyed tables actually published in journals and found that only about a quarter of more than a thousand tables right-aligned their numeric columns. Right alignment and removing grid lines are written into guidelines, but not many people apply them in practice, and even fewer rules have been tested. A separate post in this series, [Make the Point Pop Out](/posts/design/2026-12-10-infographic-focus-over-declutter-en), covers experiments on focusing attention in charts overall; bolding one cell in a table has no comparable evidence yet.

Reviews of the book are balanced, too. In his [bibliography for *Fundamentals of Data Visualization*](https://clauswilke.com/dataviz/bibliography.html), Claus Wilke says Few's book targets business readers and contains more material and covers topics in more depth than comparable books, but that "the book is not as well written and as carefully produced." [Dallas Marks's 2013 review](https://dallasmarks.com/show-me-the-numbers/) calls the writing clear and tool-agnostic, and notes that Few is often cited (or disparaged) as "the cranky guy that hates pie charts" while treating his criticism as grounded in visual perception rather than personal taste. The [Data Rocks review](https://www.datarocks.co.nz/blog/data-viz-bookshelf_show-me-the-numbers-stephen-few) finds the book strongly prescriptive, built around clarity and speed for business reporting, with no interest in persuasion, entertainment, or delight. It likens the approach to brutalist architecture: not wrong, just functional and a bit cold. That is a useful boundary. Few's method fits business reports; take it to social cards or brand decks and it will feel restrictive.

## After 2021: a book that stopped at 2012, and whether it is still worth reading

First, what happened to Few. The Perceptual Edge [About page](https://www.perceptualedge.com/about.php) says the consultancy was founded by Few in 2003 and continued until 2020, and that the website now serves mainly as an archive of his writing.

The [PolicyViz interview](https://policyviz.com/podcast/episode-259-nick-desbarats/) introduces guest Nick Desbarats as the only educator authorized by Few to deliver his foundational data visualization and dashboard design workshops. He taught them from 2014 until he launched his own in 2019. The show's introduction says Few has since retired, and Desbarats says in the conversation that Few announced his retirement in 2019.

Few's [blog](https://www.perceptualedge.com/blog/) has its final post on February 22, 2021, announcing the coming second edition of *Now You See It*.

Before that come several 2020 posts about pandemic charts. In his [library](https://www.perceptualedge.com/library.php), the last quarterly *Visual Business Intelligence Newsletter* entry is from late 2017.

The second edition of *Show Me the Numbers* (summer 2012, with 91 more pages than the first) is the last major revision. There is no third edition, and the blog stopped after early 2021. The book is therefore fixed in the time it was published: it includes Excel appendices, static reports, and print-style layouts, but not phone-length tables, interactive dashboards, web tables, or AI-generated charts. Few wrote about dashboards separately in *Information Dashboard Design*, which is a different line of work.

Is it still worth reading today? Yes. The key is to separate two layers. The first is the order of decisions: ask what readers need to do, then choose table or graph, then design the visual components, plus the attitude that tables deserve real design. That skeleton still works. Wilke listed the book in 2019, and Schwabish's 2020 table guidelines drew on it. For readers in Taiwanese offices who produce reports every week, Few's table checklist is more relevant than many books that talk only about charts. The second layer is the details: remove grid lines, add white space, use zebra stripes, move units out of cells. These carry the flavor of convention. Some work as they stand, some depend on the medium, and some have later evidence or corrections (phone-table padding is one). Treat the book as a set of defaults left by an experienced consultant rather than as unassailable experimental findings, and it still pays off.

## What this adds to the series' question

The series keeps asking which design rules have evidence and which are convention. Few's book suggests sorting rules into three layers. The first layer is order and judgment: message before form, with tables and graphs each doing their own job. This has a clear rationale and partial experimental support, so it works as a process. The second layer is design principles derived from perception, such as cutting non-data ink, using white space and position to group, and aligning decimal points. These make sense, yet the experiments behind them are often a small step. Follow them while knowing they are conventions. The third layer is personal preference or the limits of its time, such as which charts should never be used or specific operational advice from 2012. Here the reader's judgment and newer research have more say than the author.

For the series' question about comprehension, Few's biggest contribution is putting tables back at the center of design. Many data visualization books treat charts as a higher form than tables. Few reminds us that most quantitative information read in business appears in tables. When readers need to look up a number in one row or compare two columns, a beautiful but hard-to-read chart does not help. That judgment holds in both directions of the experiments: Meyer's and Katsarava's studies point opposite ways, and both say the form should match the task.

## Two things you can do tonight

**Practice judging whether a rule deserves trust.** Next time you see a slide guideline or an article that says tables "must always" follow a rule, ask three things in order. First, ask whether any experiment directly tests the rule. Second, ask whether the task, medium, and readers in that experiment match yours. Third, look for counterexamples or replications under different conditions. If fewer than one experiment survives, treat the rule as a convention: follow it first, then watch how your readers respond.

**Take one table you email every week and repair it with five moves.**

1. Write a title that states content, period, and units.
2. Remove grid lines, keep only a light rule under the header, and separate columns and rows with white space.
3. Right-align numbers, use one decimal place per column, and move repeated units to headers or the title.
4. Sort rows by the question readers ask most, and mark the most important cell with bold or a subtle fill.
5. Before sending, ask whether readers need to look up values or see shape. If lookup, keep the table; if shape, draw a separate chart and do not stuff bars into cells.

Print the before and after and ask a colleague to find a number. Your colleague is the closest thing to a small experiment you have.

## References

- Few, S. (2012). [*Show Me the Numbers: Designing Tables and Graphs to Enlighten* (2nd ed.)](https://www.analyticspress.com/smtn.php). Analytics Press. ([Publisher's table of contents](https://analyticspress.com/images/SMTN-TOC.pdf); full book text not read)
- Few, S. (2012). [Designing Effective Tables and Graphs](https://www.perceptualedge.com/images/Effective_Chart_Design.pdf). Perceptual Edge. (Official summary written for the book's second edition)
- Few, S. (2005). [Effectively Communicating Numbers: Selecting the Best Means and Manner of Display](https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf). Perceptual Edge white paper.
- Few, S. (2009). [Table and Graph Design for Enlightening Communication](https://ies.ed.gov/national-forum-education-statistics-nfes/2026/02/table-and-graph-design-effective-communication). Presentation hosted by the National Forum on Education Statistics.
- Few, S. (2005). [Grid Lines in Graphs are Rarely Useful](https://www.perceptualedge.com/articles/dmreview/grid_lines.pdf). *DM Review*.
- Few, S. (2015). [Information Visualization Research as Pseudo-Science](https://www.perceptualedge.com/articles/visual_business_intelligence/infovis_research_as_pseudo-science.pdf). *Visual Business Intelligence Newsletter*.
- Perceptual Edge. [About](https://www.perceptualedge.com/about.php), [Library](https://www.perceptualedge.com/library.php), [Blog](https://www.perceptualedge.com/blog/).
- PolicyViz. (2024). [Episode #259: Nick Desbarats](https://policyviz.com/podcast/episode-259-nick-desbarats/).
- Principus. (2021). [Stephen Few: Show Me the Numbers; Designing Tables and Graphs to Enlighten](https://principus.si/2021/03/22/stephen-few-show-me-the-numbers-designing-tables-and-graphs-to-enlighten). Chapter notes.
- Data Rocks. [No, it doesn't need to be a bar chart, featuring Show Me the Numbers by Stephen Few](https://www.datarocks.co.nz/blog/data-viz-bookshelf_show-me-the-numbers-stephen-few). Book review.
- Marks, D. (2013). [Show Me the Numbers by Stephen Few](https://dallasmarks.com/show-me-the-numbers/). Book review.
- Wilke, C. [Fundamentals of Data Visualization bibliography](https://clauswilke.com/dataviz/bibliography.html).
- Schwabish, J. (2020). [Ten Guidelines for Better Tables](https://doi.org/10.1017/bca.2020.11). *Journal of Benefit-Cost Analysis*.
- Meyer, J., Shinar, D., & Leiser, D. (1997). [Multiple Factors that Determine Performance with Tables and Graphs](https://doi.org/10.1518/001872097778543921). *Human Factors*.
- Katsarava, M., & Gaschler, R. (2025). [Trend evaluation in short time series of climate change data – numerous advantages of line graphs over numbers](https://link.springer.com/article/10.1007/s43545-025-01165-y). *SN Social Sciences*.
- Li, N., Huang, J., Cheng, G., & Du, Z. (2020). [Research on the Influence of Information Alignment on the Performance of Human-Computer Interaction](https://doi.org/10.1145/3378904.3378924). *BDET 2020*.
- Enders, J. (2008). [Zebra Striping: Does it Really Help?](https://alistapart.com/article/zebrastripingdoesithelp/). *A List Apart*.
- Tensmeyer, C., Bylinskii, Z., Cai, T., Miller, D., Nenkova, A., Niklaus, A. G., & Wallace, S. (2023). [Web Table Formatting Affects Readability on Mobile Devices](https://doi.org/10.1145/3543507.3583506). *WWW '23*.
- Ji, Y., Perin, C., & Nacenta, M. A. (2024). [The Effect of Visual Aids on Reading Numeric Data Tables](https://doi.org/10.31219/osf.io/2t3sc). IEEE VIS 2024 (OSF preprint).
- Remshard, M., & Queenborough, S. A. (2023). [Design of tables for the presentation and communication of data in ecological and evolutionary biology](https://doi.org/10.1002/ece3.10062). *Ecology and Evolution*.
- Haroz, S., Kosara, R., & Franconeri, S. (2015). [ISOTYPE Visualization: Working Memory, Performance, and Engagement with Pictographs](https://kosara.net/papers/2015/Haroz-CHI-2015.pdf). *CHI 2015*.
