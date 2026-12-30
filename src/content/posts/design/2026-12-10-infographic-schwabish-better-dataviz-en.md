---
title: "How to Choose Among 80-Plus Chart Types and Redesign a Chart: Five Guidelines, an Eight-Category Catalog and Nine Redesigns in Schwabish's Better Data Visualizations"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, design]
lang: en
series:
  name: "Infographic Design"
  order: 36
tldr: "Schwabish's Better Data Visualizations sorts more than 80 chart types into eight data categories, distills general advice into five guidelines, and shows how to revise a chart through nine before-and-after redesigns. The guidelines are practitioner experience, not rules each tested by controlled experiments: in later research, decluttering alone did not change what readers remembered, while decluttering plus one accent color and one annotation made readers 2.96 times as likely to write out the author's intended conclusion as the cluttered version did."
description: "A guide to Jonathan Schwabish's Better Data Visualizations (Columbia University Press, 2021; Traditional Chinese edition from Sun Color, 2023), written without reading the whole book and based on the author's public posts, the publisher's description, book reviews and an interview. Covers the five guidelines, the eight-category catalog of 80-plus chart types, the style guides and nine redesigns, and what later experiments found about decluttering, annotation and the ten table guidelines."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-schwabish-better-dataviz)

[Jonathan Schwabish](https://policyviz.com/about/) is an economist with a PhD from Syracuse University. He spent years doing research at the Congressional Budget Office and then at the Urban Institute, and he runs PolicyViz, a teaching and consulting site on data visualization. Columbia University Press published his *[Better Data Visualizations](https://cup.columbia.edu/book/better-data-visualizations/9780231193115/)* in 2021 with the subtitle "A Guide for Scholars, Researchers, and Wonks". The Traditional Chinese edition, [《資料視覺化圖表全書》](https://sanmin.com.tw/product/index/011986355), came out from Sun Color in 2023, translated by 戴至中. In an interview, Schwabish said that when he worked in government he noticed many researchers had never been taught how to show their data to other people. He wanted to open up the toolbox so people would not stop at bar charts, line charts and pie charts.

This guide has not read the whole book. It draws on the author's own public posts and newsletter, Columbia University Press's description and table of contents, Datawrapper's book-club introduction, and several reviews: Questions in Dataviz, Better Posters and Scott J. Pearson. It also uses Schwabish's 2020 paper on tables and the Taiwanese bookstore listing for the Chinese edition. What follows covers the book's core claim, its structure, how reviewers read it, and where later research tested it; it does not go into chapter details.

After reading, you can do two things: when you are stuck choosing a chart, use the eight-category catalog to find two or three alternatives; when you are revising a graphic, run your existing chart through a before-and-after using the five guidelines. More than a book of answers, this one stands beside you and says: you have these other charts available, and you can start in gray, then decide where color and words belong.

## What Schwabish sets out to show: open up the menu of charts

Datawrapper's [book-club introduction](https://www.datawrapper.de/blog/better-data-visualizations-book-club) quotes a sentence from the author's introduction that states the book's core claim:

> I discovered that one of the most important things I can show people is the incredibly wide array of graphs available to them.

The Chinese edition's description makes the same point when it says the book aims to expand your graphic literacy and put more charts in your toolbox, so that the next time you open Excel, Tableau or R you are not limited to the chart choices on the drop-down menu or in the manual.

His tone about this is practical. In the [post introducing the book](https://policyviz.com/2021/02/11/inside-better-data-visualizations-a-guide-for-scholars-researchers-and-wonks/), after listing the five guidelines, he adds that these rules guide his own visualizations. When he reposted the five guidelines in a [2024 newsletter](https://jschwabish.substack.com/p/five-guidelines-for-better-data-visualizations), he called them only a starting point, not everything you need to be a good data communicator. The book's conclusion also leaves room for disagreement: readers will likely find parts they disagree with, and that is why data visualization is a mix of art and science and why the field keeps evolving.

## How the book is put together: principles first, a chart catalog next, then redesigning your own chart

The publisher's [table of contents](https://cup.columbia.edu/book/better-data-visualizations/9780231193115/) divides the book into three parts: principles of data visualization, chart types, and designing and redesigning your visual. In his introduction post, Schwabish calls Part II the "meat chapters", the chunk with the most weight.

### Part I: perception and the five guidelines

Part I starts with visual processing: Gestalt principles, preattentive processing (the way a differently colored point catches your eye before you think about it), and the five guidelines Schwabish uses again and again. The post and the 2024 newsletter list the same five:

- **Show the Data**: make it clear what you want readers to pay attention to. The author adds that this does not mean showing all the data all the time.
- **Reduce the Clutter**: remove or reduce non-data elements such as unnecessary gridlines, tick marks, data labels and markers.
- **Integrate the Graphics and Text**: put active, concise titles, useful labels and effective annotations into the graphic. The author says he does not agree with the idea that a good chart should be understood at a glance without needing text.
- **Small Multiples / Avoid the Spaghetti Chart**: when a graphic is dense, break it into several smaller charts, for example turning one line chart of fifty states into a few regional charts, or into three charts for rising, falling and flat lines.
- **Start with Gray**: make every element the same gray and the same weight first, forcing yourself to use color, labels and other elements on purpose.

The five read like familiar chart advice, but the book is not just telling you to delete things. The [Questions in Dataviz review](https://questionsindataviz.com/2021/05/13/how-do-you-make-better-data-visualisations/) quotes two sentences from Part I, joking that Tufte and Few should close their eyes:

> Perceptual accuracy is not always the goal. And sometimes it's not a goal at all.

> Boring graphs are forgettable.

In other words, accurate reading is not always the goal, and sometimes it is not a goal at all; boring charts get forgotten. The reviewer says the book brings audience attention, aesthetics and the desire to look into chart choice: whether a chart should be a bar or a line depends on who should see it and what they will do with it. That makes the book read like a practitioner weighing trade-offs rather than a minimalist manifesto.

### Part II: how to look up the eight categories and 80-plus chart types

Part II is the thickest part of the book. The publisher says it surveys more than eighty visualization types, from histograms to horizon charts and ridgeline plots to choropleth maps. The Better Posters review adds that each type usually gets several color illustrations plus tips on avoiding pitfalls and getting the most out of that chart, and that it is not quite an encyclopedia of charts but is thorough. According to the author, each entry covers three things: what the chart is, what to consider, and a specific example. Every example uses real data, either his own charts made from real data or historical charts such as John Snow's Voronoi diagram and Florence Nightingale's rose diagram.

The eight categories, following the Columbia University Press chapter titles and the Chinese edition's description, are:

| Category | What readers want from the data |
|---|---|
| Comparing Categories | Which items are higher or lower, and by how much |
| Time | How something changes over time and when it turns |
| Distribution | Where values fall, where they cluster, and whether there are outliers |
| Geospatial | Patterns and regional differences on a map |
| Relationship | Whether two variables move together, and how |
| Part-to-Whole | How much each part makes up of the whole |
| Qualitative | Text, concepts, interviews and other non-numeric data |
| Tables | Exact values, lookup and side-by-side comparison |

The point of the table is to ask which question your data answers, then look for chart types in that category. Datawrapper's write-up says that if you want practical advice for a specific chart type, on its advantages and disadvantages, when to use it and how, this book tells you; it does not say much about the tools you use to make the charts, though a tool list sits in the appendix. Better Posters also singles out the qualitative chapter: it is shorter than the quantitative section, but humanities fields are often ignored completely, so it is a welcome addition.

The table chapter's rules are his ten table guidelines: separate the header from the body, use light rules instead of heavy grids, right-align numbers and their headers, left-align text, use appropriate precision and do not repeat units. The other four are row and column spacing, calling out outliers, grouping with extra space, and adding a small visual when appropriate. The full comparison is in [Table Typesetting: The Evidence on Alignment, Numeral Styles and Zebra Stripes](/posts/design/2026-12-10-infographic-table-typesetting-en).

### Part III: a style guide and nine redesigns

Part III is short and works like a toolkit. Chapter 12 explains how to build a data visualization style guide, covering color, fonts and layout so that teams stay consistent, along with high-resolution images and a more accessible, equitable presentation of data. The author says a style guide helps individuals and organizations alike because it can make creating charts easier, faster and more consistent.

Chapter 13 presents nine redesigned and reimagined charts. Schwabish says the examples come from government agencies or individuals who gave him permission to include them, and that his goal is "to demonstrate how to pull the lessons from the book—different graph types, better integration of text and graphs, and better design—into real-world examples". Both Questions in Dataviz and Better Posters single out the before-and-after section as one of the most enjoyable parts; Better Posters adds that the style guide chapter is useful even for someone making a conference poster, since inconsistency between the charts and the rest of the poster is one of the most common problems.

## What reviewers saw: strengths and limits

The reviews agree on the main point: the book's value is its **chart catalog and practical checklists**, and it is a big book that is still enjoyable to read. Datawrapper's introduction estimates that 280 of its roughly 400 pages cover more than eighty chart types. Questions in Dataviz says the subtitle undersells it, since anyone who works with data can use the book, and praises Part III's style guide as something it had not seen documented in a book before. Better Posters says it is not quite a chart encyclopedia but is thorough, and the tool list in the appendix is unexpectedly helpful.

The limits come in three kinds. The first is coverage: [Scott J. Pearson's review](https://scottjpearson.com/better-data-visualizations-a-guide-for-scholars-researchers-wonks/) notes that the author is an economist, so examples come mostly from government and the social sciences; as a scientist he wished for more examples from the basic sciences and for exploratory analysis, and finds the book most useful to beginners. The second is the form: the same review says the variety and insight of the images far surpass the text, and he browsed and critiqued the pictures more than read every word. The third is the boundary the author himself draws: he says the book focuses on static graphics meant to make a point or support an argument, only touches on interactive and exploratory visualization, and is not a guide to dashboards or software operations. The tools and links reviewers mention also date from around 2021, so that kind of information ages.

## What later research tested

The book's five guidelines are practical rules the author has used again and again; when he reposted them in 2024 he called them only a starting point. No study has directly tested the full set of guidelines, the style guide or the nine redesigns. Later research has tested pieces of them, with mixed results.

### Decluttering has to be paired with focus

The experiment most directly relevant to the second, third and fifth guidelines is [Ajani et al.'s 2021 Declutter and Focus study](https://par.nsf.gov/servlets/purl/10350268) (see the series article [Make the Point Pop Out: Focus Beats Decluttering, with One Point, One Accent Color, Everything Else Gray](/posts/design/2026-12-10-infographic-focus-over-declutter-en)). The researchers made three versions of the same chart: a cluttered version, a decluttered version with extra color, gridlines and the like removed, and a focused version that started from the gray decluttered chart, added one accent color to the target data points and placed one annotation in the same color. Participants saw each chart for ten seconds and then redrew it from memory. The decluttered version alone did not significantly change what readers remembered compared with the cluttered version; the decluttered-plus-focus version made readers 2.96 times as likely to write out the author's intended conclusion as the cluttered version did.

That result lines up three of Schwabish's guidelines: reducing clutter is not enough on its own, and it needs the integrated text (the annotation) and the start in gray (only the key points get color). The experiment has limits too: few participants, a short memory task, and color and annotation bundled together so their separate contributions cannot be isolated. Details and other studies are in the linked article.

### Adding words helps only if you choose what to add and for whom

The third guideline says text belongs inside the graphic, but the experiments do not say that more text always means better comprehension. Studies comparing direct labels with legends disagree, with some finding readers faster and more accurate and a news-chart experiment finding no difference. For explanatory annotations, readers tend to prefer charts with more annotations, but accuracy does not always follow; [Arunkumar et al.'s 2025 experiment](https://arxiv.org/pdf/2503.14965) found that full-text annotations produced the highest comprehension accuracy across groups, yet for readers whose first language was not English, comprehension got worse once a chart carried a third annotation (see [Where the Words Go: Direct Labels, Legends, Leader Lines and How Much to Annotate](/posts/design/2026-12-10-infographic-annotation-legends-en)). Whether to state the conclusion in the title has a similar trade-off between saving readers effort and steering them (see [Should a Chart Title State the Conclusion? Less Effort, Better Recall, and the Risk of Steering Readers](/posts/design/2026-12-10-infographic-conclusion-titles-en)). The safer reading is to treat integrating graphics and text as the direction and annotation quantity as a variable to test with real readers.

### Starting in gray is a working habit; the ten table guidelines are mostly conventions

"Start with gray" is a workflow, and no experiment directly compares making everything gray first and then choosing colors with picking colors from the start. But a gray base plus one accent color is part of the focused condition Ajani et al. tested, so the direction has experimental support while the method itself is the author's habit.

The table chapter's principles come from Schwabish's 2020 paper [Ten Guidelines for Better Tables](https://doi.org/10.1017/bca.2020.11). That paper contains no experiments; the author notes in a figure caption that the guidelines were inspired by Stephen Few's *Show Me the Numbers* and a blog post. Another article on this site, [Table Typesetting: The Evidence on Alignment, Numeral Styles and Zebra Stripes](/posts/design/2026-12-10-infographic-table-typesetting-en), checks the ten one by one: only the last guideline, adding a small visual such as bars or a heat map when appropriate, has relatively direct experimental support; the only direct experiment on right-aligning numbers is a small sample of sixteen people and found a speed advantage when digit counts vary but no difference when they are the same; zebra striping is not one of the ten guidelines, and across five studies its results depend on the reader's lookup task. In short, the table advice is mostly craft convention with thin experimental evidence.

### Accurate reading is not always the goal

The line quoted earlier, that perceptual accuracy is not always the goal, points in the same direction as the series article [Clicked, Remembered, Understood Are Three Different Goals: What Engagement, Recall, Comprehension Tests and Behaviour Each Measure](/posts/design/2026-12-10-infographic-click-remember-understand-en): a chart can be memorable or likable without being read correctly, and those outcomes have to be measured separately. Schwabish did not run an experiment on that distinction, but by putting whether readers will want to look ahead of pure correctness he reminds us not to treat all design rules as serving the same goal.

## Is the book still worth reading today?

Yes, provided you know which slot in your toolbox it fills. It serves as a **catalog of chart types and a revision handbook for static explanatory graphics**. If you make charts for reports, slides, policy or research and keep returning to bars, lines and pies, this book gives you more than eighty alternatives, each with examples, when to use it and common pitfalls. If you need to set up a team's color, font and layout rules, Chapter 12 and the nine redesigns give you material to compare against. The Traditional Chinese edition is available in Taiwan, which lowers the barrier compared with reading the English original.

Its boundaries are clear too. The examples lean toward government and the social sciences (Scott J. Pearson's observation), so people doing basic science or exploratory dashboards will find it thin there. The five guidelines and the ten table rules are mostly the author's and the field's conventions rather than experimental findings; when a rule has to persuade colleagues, you still need to go back to the experimental literature. The book is from 2021, so its tool appendix ages. The author has kept expanding the toolbox since: he published *Data Visualization in Excel* and, with Alice Feng, *Thoughtful Data*, a book on empathy, equity and inclusion in data work; his newsletter still opens with the same five guidelines. The praise on Columbia University Press's page comes from people including Cole Nussbaumer Knaflic, Alberto Cairo, Max Roser and former U.S. chief data scientist DJ Patil, and the author says the book is used in classrooms and research institutions. As a reference manual it still holds up.

## A toolkit offers the menu; the evidence still has to be checked separately

Put the book back into the question this series keeps asking—whether a rule is an experiment, a field consensus or an author's claim—and the answer is clear: it is mainly a **menu of author claims and craft consensus**. That does not make it useless; quite the opposite. It turns "which charts are available" and "how can I revise a chart I already have" into steps you can follow, and those two tasks depend more on experience than on any single rule.

When choosing a chart, follow its order: write down the audience and goal, decide which of the eight categories the data belong to, browse that category for two or three candidate chart types, sketch each one and compare which lets the relationship you want to show be seen most directly. When revising, use the five guidelines as a checklist but do the experiment-backed combination first: turn everything gray and remove gridlines and borders unrelated to the point, write one conclusion as an annotation, give only the key data one color, then check what else still competes with the point. Decluttering without focus leaves readers remembering much the same thing as before, which is the most important patch later research gives this handbook.

## Tonight: run a before-and-after on one chart

Pick a chart you have to deliver soon and spend twenty minutes on these steps:

1. **Save the original.** Take a screenshot or save a copy named "before"; do not edit the original, or you will not see the difference.
2. **Make a copy and turn everything gray.** Give all bars or lines the same gray and the same weight; remove gridlines, borders and background fills you can live without, using Start with Gray to force a fresh decision.
3. **Write one conclusion and put it inside the chart.** State in one sentence what readers should take away, in the title or as an annotation; give only the data supporting that sentence one accent color and leave the rest gray.
4. **Delete only what does not serve that sentence.** Replace legends with direct labels, remove 3D, shadows and repeated data labels; after deleting, check that the conclusion still holds.
5. **Ask someone to look for ten seconds.** Show the before and after side by side to someone outside the project and ask, "What is this chart saying?" If they cannot say your sentence back, go back and adjust the focus; only when they can should you use this routine on your next chart.

If what you are stuck on is not revision but "what other chart could I use", write down which of the eight categories your data belong to and pick two chart types you have never tried, sketch both quickly with the same data and compare.

## References

- Columbia University Press. [Better Data Visualizations: A Guide for Scholars, Researchers, and Wonks](https://cup.columbia.edu/book/better-data-visualizations/9780231193115/) (description, table of contents, praise and publication details).
- Schwabish, J. (2021-02-11). [Inside Better Data Visualizations: A Guide for Scholars, Researchers, and Wonks](https://policyviz.com/2021/02/11/inside-better-data-visualizations-a-guide-for-scholars-researchers-and-wonks/). *PolicyViz*.
- Schwabish, J. (2024-12-18). [Five Guidelines for Better Data Visualizations](https://jschwabish.substack.com/p/five-guidelines-for-better-data-visualizations). *The PolicyViz Newsletter*.
- Muth, L. C. (2021-03-08). [Read “Better Data Visualizations” with us!](https://www.datawrapper.de/blog/better-data-visualizations-book-club). *Datawrapper Blog*.
- Richards, N. (2021-05-13). [How do you make better data visualisations?](https://questionsindataviz.com/2021/05/13/how-do-you-make-better-data-visualisations/). *Questions in Dataviz*.
- Faulkes, Z. (2021-07-08). [Review: Better Data Visualizations](http://betterposters.blogspot.com/2021/07/review-better-data-visulizations.html). *Better Posters*.
- Pearson, S. J. (2026-04-21). [Better Data Visualizations: A Guide for Scholars, Researchers & Wonks](https://scottjpearson.com/better-data-visualizations-a-guide-for-scholars-researchers-wonks/). *Scott J. Pearson's Book Review*.
- Schwabish, J. [About Jonathan Schwabish](https://policyviz.com/about/) and [Books by Jon Schwabish](https://policyviz.com/pv_books/better-data-visualizations-a-guide-for-scholars-researchers-and-wonks/). *PolicyViz*.
- Schoder, D. (2018-03-23). [Data visualization for economists: An interview with Jonathan Schwabish](https://www.aeaweb.org/research/data-visualization-for-economists-jonathan-schwabish). American Economic Association.
- Schwabish, J. A. (2020). [Ten Guidelines for Better Tables](https://doi.org/10.1017/bca.2020.11). *Journal of Benefit-Cost Analysis*, 11(2), 151–178.
- 三民網路書店.[《資料視覺化圖表全書：全方位掌握數據探索、統計分析及資料敘事》](https://sanmin.com.tw/product/index/011986355) (Sun Color, 2023-08-04, translated by 戴至中) product page (in Chinese).
- Ajani, K., et al. (2021). [Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication](https://par.nsf.gov/servlets/purl/10350268). *IEEE TVCG*.
- Arunkumar, A., Padilla, L., & Bryan, C. (2025). [Lost in Translation: How Does Bilingualism Shape Reader Preferences for Annotated Charts?](https://arxiv.org/pdf/2503.14965) CHI 2025.
- On this site: [Make the Point Pop Out: Focus Beats Decluttering, with One Point, One Accent Color, Everything Else Gray](/posts/design/2026-12-10-infographic-focus-over-declutter-en); [Where the Words Go: Direct Labels, Legends, Leader Lines and How Much to Annotate](/posts/design/2026-12-10-infographic-annotation-legends-en); [Table Typesetting: The Evidence on Alignment, Numeral Styles and Zebra Stripes](/posts/design/2026-12-10-infographic-table-typesetting-en); [Should a Chart Title State the Conclusion? Less Effort, Better Recall, and the Risk of Steering Readers](/posts/design/2026-12-10-infographic-conclusion-titles-en); [Clicked, Remembered, Understood Are Three Different Goals: What Engagement, Recall, Comprehension Tests and Behaviour Each Measure](/posts/design/2026-12-10-infographic-click-remember-understand-en)
