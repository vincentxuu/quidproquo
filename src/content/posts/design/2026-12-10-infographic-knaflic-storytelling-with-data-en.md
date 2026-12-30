---
title: "Decluttering Alone Did Not Make Readers Remember the Point: Knaflic's Storytelling with Data, Its Six Lessons, and the Experiment She Co-Authored"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, user-research, design]
lang: en
series:
  name: "Infographic Design"
  order: 22
tldr: "Knaflic's Storytelling with Data lays out six lessons as a practitioner's guide, and two of them, decluttering and focus, were later tested by a team she joined: decluttering alone made charts look more professional, but readers redrew and concluded no better than with cluttered charts; adding one accent color and a one-sentence matching annotation after decluttering made readers about 2.5 to 3 times more likely to write the intended conclusion. Write one takeaway, gray everything out, highlight the point in one color with a matching annotation, and only then decide what to delete."
description: "A secondary-source guide to Cole Nussbaumer Knaflic's 2015 Storytelling with Data: the book's six lessons, what her public blog posts and Wiley's official first-chapter excerpt say, how the 2021 Ajani et al. experiment she co-authored separated decluttering from focus, its results and limits, and how to sort the six lessons into experiment-backed and not-yet-tested columns."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-knaflic-storytelling-with-data)

In 2015 Wiley published Cole Nussbaumer Knaflic's *[Storytelling with Data: A Data Visualization Guide for Business Professionals](https://www.wiley.com/en-us/Storytelling+with+Data%3A+A+Data+Visualization+Guide+for+Business+Professionals-p-9781119002253)*. Knaflic is the founder and CEO of the consulting firm [storytelling with data](https://www.storytellingwithdata.com/); the author bio on Wiley's page says the book has been translated into a dozen languages and is used as a textbook by more than 100 universities. It is written for business professionals who need to communicate with charts to colleagues, managers, or clients. A Traditional Chinese edition was published as 《[Google必修的圖表簡報術](https://search.books.com.tw/search/query/key/Google%E5%BF%85%E4%BF%AE%E7%9A%84%E5%9C%96%E8%A1%A8%E7%B0%A1%E5%A0%B1%E8%A1%93)》, with a revised edition in 2020.

This guide has not read the whole book; it draws on three kinds of public material. The first is Wiley's official book page and its official first-chapter excerpt PDF. The second is Knaflic's own public posts: the 2017 "[my guiding principles](https://www.storytellingwithdata.com/blog/2017/8/9/my-guiding-principles)", the 2019 post introducing the workbook *Let's Practice!* that lists the [six core lessons](https://www.storytellingwithdata.com/blog/2019/8/27/lets-practice), and the [books page](https://www.storytellingwithdata.com/books). The third is [Ajani et al. 2021, "Declutter and Focus"](https://par.nsf.gov/servlets/purl/10350268) ([IEEE TVCG](https://doi.org/10.1109/TVCG.2021.3068337), open access), on which Knaflic is a co-author. It therefore discusses only the book's core claims and the discussion they prompted, not chapter-by-chapter content, and it leaves out presentation and speaking skills.

By the end you can ask one question of the book's advice: which parts have experimental support, and which remain the author's judgment? What makes this book unusual is that the author herself took part in an experiment on two of its recommendations. The result separates "removing what is not needed" from "pointing readers at the point". Decluttering alone did not improve what readers redrew from memory or concluded. Adding one accent color and one annotation after decluttering did steer readers toward the intended conclusion. Below I lay out the six lessons as the author describes them in public, then look at how the experiment was run, what the numbers show, and where its limits lie.

## The book's six lessons: know the audience first, then choose a chart, declutter, direct attention, and tell a story

Introducing *Storytelling with Data: Let's Practice!* in 2019, Knaflic wrote that its first six chapters align with the six core lessons of the original book: understand the context, choose an effective visual, identify and eliminate clutter, draw attention, think like a designer, and tell a story. The six bullets on Wiley's book page match them one for one and lay out the book's backbone. Readers often treat these as six steps for fixing a chart, and the order matters: first decide who you are talking to and what you want them to do, then decide what chart to draw, what to keep, and where to send the reader's eyes.

The first chapter is about the first lesson. The official excerpt opens:

> success in data visualization does not start with data visualization.

She first separates exploratory analysis from explanatory analysis: the former is you digging through data to see what is worth telling, while the latter is already knowing what you want to say and presenting just those points to the audience. Then come three questions: who is the audience, what do you want them to know or do, and how will you communicate and in what tone. The excerpt uses an elementary-school summer science program to show the point: the same survey data leads to a different emphasis, a different ask, and even a different decision about whether to show data at all when the audience is parents, other teachers, or the budget committee that decides funding. She also introduces two tools for compressing the message: the "3-minute story" and Nancy Duarte's "Big Idea", plus a sticky-note storyboard. Her advice is to start away from presentation software, because once you start building slides you become attached to what you have already made and are reluctant to cut it.

The other five lessons appear in her 2017 "[my guiding principles](https://www.storytellingwithdata.com/blog/2017/8/9/my-guiding-principles)" post as well. She says the right graph creates an "aha" moment; don't overcomplicate; get rid of the non-essential; make it clear where to look by building visual hierarchy that pushes some elements forward and others back. She also says words make a graph accessible through titles, axis titles, and a source and methodology footnote. Wiley's description adds that storytelling helps the message resonate with the audience. These six lessons are the book's argument and operating order, not rules derived from experiments.

## What the author says herself: judgment sits behind the guidelines

Writing about her own principles on her blog, Knaflic starts by saying how she sees the work:

> Data visualization sits at this fun intersection between art and science. Science in the guidelines and best practices to follow but also artistic in the many choices one gets to make.

She goes on to say that no "expert" is "right" about the many specific design choices, and that two people can approach the same task in different ways and both succeed. She also refers to a lively 2016 exchange with Stephen Few on each other's blogs about minimalism and embellishment. She notes in that post that the principles will be familiar to anyone who has read her book or attended a workshop. Her last principle is "audience trumps all else": the earlier principles may be softened when the audience's needs call for it.

That self-description matters for judging the book. Knaflic presents its advice as a practitioner's guide and training in judgment; she does not claim every item has been proved experimentally. Wiley's page likewise says the lessons are "grounded in theory" and made accessible through real-world examples, not that the book is a research report. So the experiment below tests two specific prescriptions from the book; it is not the author putting the whole book up for certification.

## Testing her own book: cluttered, decluttered, and focused versions

[Ajani et al. 2021, "Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication"](https://par.nsf.gov/servlets/purl/10350268), tested the two prescriptions most often quoted from this book and listed across many practitioner guides: remove clutter, and focus the viewer on one pattern. The authors are at Case Western Reserve University, the University of Michigan, UMass Amherst, Northwestern University, and storytelling with data; Knaflic is one of the co-authors. The paper states that the six example graphs were adapted from her book and that the alternate designs were created in collaboration with the book's author. Stimuli, data, analysis code, and supplementary materials are on [OSF](https://osf.io/wes9u/).

The participants were 24 students or community members at Northwestern University. Each saw six graphs, with the three designs balanced in a Latin-square counterbalanced order. Each graph appeared for 10 seconds; participants then redrew as much as they could from memory and typed what the subject was and what conclusions could be drawn from the graph. In Part 2 they saw all three designs of each topic side by side and rated them on four 1-to-5 scales: aesthetics, clarity, professionalism, and trustworthiness. The topics were concerns about automotive design, holiday shopping frequency, news sources, flower seeds, US prisoner offenses, and tire prices.

The paper describes the three versions this way:

| Version | What it did |
|---|---|
| Cluttered | Diverse colors, low-legibility fonts, gridlines, heavy borders, background shading, axis tick marks, data markers, redundant numeric labels, diagonally rotated text, overuse of bold, 3D shading cues |
| Decluttered | Removed backgrounds, all colors, borders, gridlines, tick marks, and sometimes axis lines; text set horizontally, titles left-aligned to the axis, white space added, legends converted to direct labels; kept the title, data values, and axis labels |
| Focused | Added a single highlight color to the grayscale graph, plus a one-sentence annotation stating a conclusion that could be drawn from that pattern, with key words in the same font color as the highlight |

One correction to a common retelling: the paper's abstract lists a clear headline among the focus guidelines, but the focused graphs actually shown to participants added a highlight color and a one-sentence annotation. Changing the title to reflect the narrative, and reordering bars from largest to smallest, belonged to the decluttering step in some graphs (as listed in the change table in Figure 2 of the paper). The focus condition in this experiment is therefore color and annotation together, not the title as a separate variable. A few topics had small additions: the holiday graph used a darker shade on specific months, the plants graph added total percentages, and the tires graph added end data markers. Figure 2 of the paper lists every change.

## Results: decluttering did not improve memory; focus did

Both the redraws and the written conclusions point the same way. Readers who saw focused graphs most often drew and wrote the highlighted pattern; decluttered and cluttered graphs did not differ significantly:

| Comparison | Redrew the focused pattern (Est, p) | Wrote a story-relevant conclusion (fold; Est, p) |
|---|---|---|
| Focused vs cluttered | 0.75, p < 0.001 | 2.96 fold (Est = 1.08, p = 0.006) |
| Focused vs decluttered | 0.62, p = 0.007 | 2.49 fold (Est = 0.91, p = 0.017) |
| Decluttered vs cluttered | 0.13, p = 0.81 (not significant) | Est = 0.17, OR = 1.19, p = 0.67 (not significant) |

The table follows the results section of the paper. Est is the model estimate: a mixed-effects linear model for redraw relevance scores and a logistic regression for the likelihood of writing a relevant conclusion. The fold figures follow the paper's discussion.

The prison graph shows the gap most clearly. Its longest bar is "Immigration", but the focused pattern is two bars that both refer to drug offenses. In the two non-focused versions nobody drew or wrote that drug trend, and around half of conclusions named immigration as the largest cause of incarceration; half of those who saw the focused version drew the two drug bars. The flower-seed graph showed little gain, because even the cluttered version had a salient set of diverging lines that pointed to the same trend the focused version highlighted. The authors suggest that when the intended pattern is already salient there is little room for focus to help, and when it is not, focus matters most. A fuller walk-through of these graphs is in the series post "[Make the Point Pop Out: Focus Beats Decluttering, with One Point, One Accent Color, Everything Else Gray](/posts/design/2026-12-10-infographic-focus-over-declutter-en)".

The ratings tell a different story. Decluttered graphs beat cluttered ones significantly only on professionalism; they did not differ significantly on aesthetics, clarity, or trustworthiness, and some participants called them "boring" or "vague". Focused graphs were rated significantly higher than cluttered ones on aesthetics and professionalism, with clarity only trending higher; compared with decluttered graphs, focused graphs did not differ significantly on professionalism or trustworthiness. Across all three designs trustworthiness showed no significant difference, and some participants said the focused graph seemed to push a single interpretation or "had an agenda". Decluttering is not without benefit, then; its benefit sits in perceived professionalism, not in what readers remember or conclude.

## What the experiment did not test, and its own limits

- **A narrow sample and task.** Only 24 participants, each answering from memory after a 10-second look. The authors state they do not know whether the results generalize to longer viewing and "online" comprehension tasks.
- **Focus added two things at once.** The highlight color and the annotation sentence appeared together, so the experiment cannot separate their contributions. The authors say they used both deliberately for the largest contrast and call for future work that teases them apart.
- **Decluttering was a bundle.** Removing backgrounds, colors, borders, gridlines, tick marks, diagonal text, plus horizontal text, alignment, white space, and direct labels all changed together. The authors say individual elements were not tested one by one; for example, gridlines can be useful for reading values far from the axis, and some "clutter" could help in some contexts. Their conclusion is "no downside of decluttering, and a mild improvement in ratings", not that deleting more always makes readers remember more.
- **Author involvement.** The paper states plainly that Knaflic is an author of practitioner books prescribing the methods tested and could be perceived as having a conflict of interest; she offered advice on stimulus design and abstract contextualization advice on the qualitative coding schemes but was purposely excluded from data analysis and the initial drafts. That disclosure is transparency, not evidence that the result is invalid, but readers should know the experimenters were connected to the practices being tested.
- **Only two lessons were tested.** Among the six lessons, the experiment manipulated decluttering and focus; context and audience, choosing a visual, thinking like a designer, and telling a story were not tested here. Because the narrative title change was part of the decluttering step in some graphs, "conclusion titles" were not isolated by this experiment either. Whether titles should state a conclusion and when that steers readers is covered in the series post "[Should a Chart Title State the Conclusion? Less Effort, Better Recall, and the Risk of Steering Readers](/posts/design/2026-12-10-infographic-conclusion-titles-en)".

## Sorting the six lessons into two columns: experiment-backed and not yet tested

Putting the author's public statements, Wiley's page, and the Ajani 2021 results side by side, the book's advice sorts like this:

| Lesson | What the public sources say | What the Ajani 2021 experiment found | How to use it |
|---|---|---|---|
| Understand the context | Separate exploratory and explanatory analysis; ask who, what, and how; 3-minute story, Big Idea, storyboard | Not tested | A low-cost thinking step; do it first |
| Choose an effective visual | The right graph creates an aha moment; don't overcomplicate | Not tested | Other perceptual research supports some chart-selection rules (see "[Write Down the Reader's Judgment Before Choosing a Form: Charts or Tables for Reading Values, Ranking, Trends and Outliers](/posts/design/2026-12-10-infographic-task-before-form-en)"), but this experiment did not test them |
| Identify and eliminate clutter | Get rid of the non-essential; eliminate distractions | Alone, no improvement in redraws or conclusions; higher professionalism ratings; authors conclude no downside and a mild ratings gain | Treat as hygiene for a clean, professional look; don't expect it by itself to make readers remember the point |
| Draw attention | Make it clear where to look; build hierarchy to push key elements forward | One accent color plus one matching annotation on a decluttered graph made readers about 2.5 to 3 times more likely to write a story-relevant conclusion | The recommendation with the strongest support from the author's experiment; spend effort here first, but note some readers found it pushy |
| Think like a designer | Use design concepts in charts; audience trumps all, so soften principles when needed | Not tested | Judgment in context; no support from this experiment |
| Tell a story | Use storytelling to help the message resonate | Not tested | Practitioner experience and communication judgment; not tested here |

This table does not mean the experiment rejected decluttering. The authors write that they found no downside to it and a mild improvement in ratings; its independent contribution is to how the chart feels. What moved readers toward the designated point was focus. Keeping that line in mind stops readers from equating a clean chart with a chart readers understand.

## Is it still worth reading today? Read it as a practitioner's guide with clear hypotheses

Yes, especially if your work involves making charts for managers, clients, or students. The book's strength is breaking down visual communication into six practiceable moves and showing many before-and-after examples. The 2019 workbook *Let's Practice!* turns the same six lessons into more than 100 exercises, and *before & after* walks through 20 real makeover case studies. Those follow-ups show that the six lessons form a stable teaching skeleton rather than a one-time slogan.

But the book's place should be clear. Most of its advice is practitioner argument distilled from years of consulting and teaching; Knaflic herself frames the work as part art and part science and says no expert is right on every detail. The 2021 experiment she co-authored gives evidence for two of the six lessons and a practical order: pointing readers at the point matters more than deleting clutter, at least for what readers remember after 10 seconds. Whether it helps readers answer questions more accurately or holds when they can take their time still needs follow-up work.

For the series' recurring question, "does this rule have experiments, consensus, or only an author's claim?", this book is a useful case. Its influence comes from a simple six-step story and many examples, not from all six steps having been tested; the experiment the author joined actually ranks two of them. So the takeaway is that decluttering is not focus: decide where readers need to be led before deciding what to delete, without turning it into "Knaflic says decluttering is useless".

## One thing you can do tonight

Take a chart you made recently that someone may see tomorrow, and rework it in this order:

1. **Write one line of audience and purpose beside the chart.** Note who will see it, what you want them to do, and the one sentence you want them to remember. If you cannot write it, go back and ask why this chart exists.
2. **Make everything gray.** Turn every bar, line, or dot into the same medium gray.
3. **Give one point a single color.** Change the data point named in your sentence to one saturated accent color; change only the color, not thickness, boxes, or shape.
4. **Add a matching annotation.** Beside the highlighted data, write one conclusion sentence with its key words in the same color. Say only what the chart visibly shows; leave causes or predictions for the body text or subtitle.
5. **Delete last.** Now remove gridlines, borders, background shading, legends, and extra tick marks. Treat this step as making the chart clean and professional, not as something that by itself will make readers remember your point.
6. **Ask someone to look for ten seconds.** Show the chart to a colleague who has not seen it and ask, "What is this chart saying?" If their answer is not your sentence, go back to the coloring and annotation steps before deleting anything else.

After these six steps you have your own two-column table: which advice in the book has experiments behind it and which rests on experience and judgment. For the series overview, see "[Infographic Design: Series Overview](/posts/design/2026-12-10-infographic-design-series-intro-en)"; for why "looks professional" and "readers remember" are different outcomes, see "[Clicked, Remembered, Understood Are Three Different Goals: What Engagement, Recall, Comprehension Tests and Behaviour Each Measure](/posts/design/2026-12-10-infographic-click-remember-understand-en)".

## References

- [Cole Nussbaumer Knaflic, Storytelling with Data: A Data Visualization Guide for Business Professionals (Wiley book page, 2015)](https://www.wiley.com/en-us/Storytelling+with+Data%3A+A+Data+Visualization+Guide+for+Business+Professionals-p-9781119002253)
- [Storytelling with Data Chapter 1 official excerpt (Wiley, PDF)](https://media.wiley.com/product_data/excerpt/57/11190022/1119002257-4.pdf)
- [Cole Nussbaumer Knaflic, my guiding principles (storytellingwithdata.com, 2017-09-07)](https://www.storytellingwithdata.com/blog/2017/8/9/my-guiding-principles)
- [Cole Nussbaumer Knaflic, let's practice! (storytellingwithdata.com, 2019-08-27)](https://www.storytellingwithdata.com/blog/2019/8/27/lets-practice)
- [Storytelling with Data books page (storytellingwithdata.com)](https://www.storytellingwithdata.com/books)
- [Ajani, K., Lee, E., Xiong, C., Knaflic, C. N., Kemper, W., & Franconeri, S. (2021). Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication. IEEE TVCG (open-access full text PDF)](https://par.nsf.gov/servlets/purl/10350268) (DOI: [10.1109/TVCG.2021.3068337](https://doi.org/10.1109/TVCG.2021.3068337); data and analysis: [OSF](https://osf.io/wes9u/))
- [Make the Point Pop Out: Focus Beats Decluttering, with One Point, One Accent Color, Everything Else Gray](/posts/design/2026-12-10-infographic-focus-over-declutter-en)
- [Should a Chart Title State the Conclusion? Less Effort, Better Recall, and the Risk of Steering Readers](/posts/design/2026-12-10-infographic-conclusion-titles-en)
- [Write Down the Reader's Judgment Before Choosing a Form: Charts or Tables for Reading Values, Ranking, Trends and Outliers](/posts/design/2026-12-10-infographic-task-before-form-en)
- [Clicked, Remembered, Understood Are Three Different Goals: What Engagement, Recall, Comprehension Tests and Behaviour Each Measure](/posts/design/2026-12-10-infographic-click-remember-understand-en)
- [Infographic Design: Series Overview](/posts/design/2026-12-10-infographic-design-series-intro-en)
