---
title: "A Good Chart Starts by Being True: Cairo's The Truthful Art, Its Five Qualities, and Chapter 4 on Hypotheses, Variables, Study Types, and Uncertainty"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, statistics, journalism]
lang: en
series:
  name: "Infographic Design"
  order: 18
tldr: "Cairo ranks the qualities of a good chart in order: truthful, functional, beautiful, insightful, enlightening. The first one is mostly settled before you draw: whether the data measure what you think, whether the study design lets you claim cause, and whether a gap sits inside the margin of error. When scoring a chart, fix truthfulness before you touch the styling."
description: "A reading guide to the publisher-released preface and Chapter 4 of Alberto Cairo's 2016 The Truthful Art: the order of the five qualities of great visualizations, the Miami-Dade schools scatter plot, three tests of a good conjecture, scales of measurement, what cross-sectional, longitudinal, and controlled studies each let you conclude, sampling error, and what reviewers and replication studies added."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-cairo-truthful-art)

[Alberto Cairo](http://www.thefunctionalart.com/) holds the Knight Chair in Visual Journalism at the University of Miami's School of Communication; before that he spent years running infographics desks at newspapers and magazines in Spain and Brazil. In 2012 he published [The Functional Art](/posts/design/2026-12-10-infographic-cairo-functional-art-en), about how to design charts. In 2016 he followed it with [The Truthful Art: Data, Charts, and Maps for Communication](https://www.peachpit.com/store/truthful-art-data-charts-and-maps-for-communication-9780133440546). This one runs about 400 pages and covers the research methods and statistics that chart makers need first. In the acknowledgments he credits Philip Meyer's Precision Journalism as an early inspiration and says he wrote this book to be "a Precision Journalism for the new century." A Traditional Chinese edition was published by Flag in Taiwan in 2022 as [視覺設計大師的數據溝通聖經](https://www.books.com.tw/products/0010925958) (in Chinese).

This post reads the [official sample](https://ptgmedia.pearsoncmg.com/images/9780321934079/samplepages/9780321934079.pdf) the publisher released: the full table of contents, the preface "It All Begins with a Spark," and all of Chapter 4, "Of Conjectures and Uncertainty." Peachpit also [published the opening of Chapter 4 on its site](https://www.peachpit.com/articles/article.aspx?p=2485154). Chapter 2, on the five qualities of great visualizations, is not public, so for the five qualities this post relies on what Cairo has said in public interviews and on his blog. Chapter 4 is worth reading because it deals with the "truthful" in the title: of the five qualities, Cairo ranks truthfulness first, and this chapter teaches how to judge, before you draw, whether the data can be trusted. The preface shows where one of his charts begins.

After reading you can do two things: score a chart on the five qualities and find its weakest one, and use six questions drawn from Chapter 4 to check, before you draw, whether the chart's truthfulness holds up.

## What Cairo is arguing: truth comes first, and it is mostly decided before you draw

When the book came out, Cairo put the argument plainly in [an interview with Visualoop](https://infogram.com/blog/interview-alberto-cairo-and-the-truthful-art/). Great visualizations are usually truthful, functional, beautiful, insightful, and, "as a consequence," enlightening. Of these, "striving to be truthful is paramount. It comes before anything else." He also said that The Functional Art coming out first was really the wrong order; this book should have come first.

Chapter 4 opens by saying that being truthful starts with learning the language of research:

> To become a visualization designer, it is advisable to get acquainted with the language of research.

In a footnote on the same page he adds a line for journalists and designers: if you cannot evaluate and manipulate data and evidence at all, what are you going to write (design) about?

The table of contents shows where the weight falls. Part I, "Foundations," has two chapters that introduce visualization and the five qualities. Part II, "Truthful," has two chapters on cognitive biases and research methods. Part III, "Functional," has seven chapters, and only Chapter 5 is purely about chart design principles; the other six cover averages and ranges, distributions, time series, correlation, maps, and uncertainty, teaching statistics and charting side by side. Part IV, "Practice," has one chapter showcasing work from many fields. The statistician Kaiser Fung, in [his review](https://web.archive.org/web/20230320221902/https://junkcharts.typepad.com/junk_charts/2016/04/book-review-the-truthful-art-by-alberto-cairo-and-the-enduring-problem-of-statistical-illiteracy.html), called it "two books for the price of one": a book about analytical thinking with a short book about graphic design woven through it.

## The five qualities, in the author's own words

In 2017 Cairo appeared on [Stats + Stories](https://statsandstories.net/media1/2018/8/2/visualization-and-reporting-goals-truth-function-beauty-insight-enlightenment-and-morality-stats-stories-episode-42), a podcast produced in partnership with the American Statistical Association. Asked which of the five qualities matters most, he answered, "they come in order for a reason," and went through them one by one. The table follows what he said that day; the third column turns each description into a question you can score against:

| Quality | What Cairo said in the interview | Ask when scoring |
|---|---|---|
| Truthful | Built on good data: read the metadata and how the data were generated, make sure the measures capture what you think, and that there are no errors | Can I say where the data came from and how it was measured? Does the data support the claim on the chart? |
| Functional | Clear, and delivers the information correctly | Can readers make the judgment they need (compare, see a trend), and make it correctly, on this chart? |
| Beautiful | Elegant and well designed in typography, color, and composition; scientists and statisticians tend to dismiss this one | Will the layout, type, and color make the intended readers stop and look? |
| Insightful | It needs to matter: it shows you something meaningful you could not see before | Take the chart away: what would readers no longer know? |
| Enlightening | The result of the others: it makes you a more informed reader | After reading, will readers' view of the issue be closer to the facts? |

"Insightful" and "enlightening" sound alike. The difference: the first is about what the chart reveals, the second about whether what readers take away is right. Take Chapter 4's made-up data. A scatter plot showing that writers who spend more time on Twitter write less reveals a pattern you could not see before, so it can score 2 on insight. But if the title says "Twitter stops writers from writing," readers leave with a causal claim the data cannot support, and it scores 0 on enlightening. That is why enlightening is the result of the other four: when you score a chart, it usually falls along with truthfulness. Also, on the same episode he said he would add a sixth quality, "moral": over the previous couple of years he had seen too many misleading graphics, some designed to deceive on purpose.

These five are a framework Cairo drew from newsroom experience; the order is his ranking of priorities, and no experiment has measured it. He had planned to give each quality its own part of the book, found that one book could not hold it all, and so this one goes deep only on truthful and functional (see his 2014 [blog post](http://thefunctionalart.blogspot.com/2014/09/a-truthful-art.html)).

### Which quality gets sacrificed most

Going by what Cairo has said in public, different people drop different qualities. Journalists and designers drop truthfulness. In the Visualoop interview he said that after his first book he realized how far most of his peers were from a good grasp of thinking methods; the media make these mistakes every day, and he has made them himself. Chapter 4 adds that over two decades he has seen many designers and journalists "terrified by science and math for no good reason." Scientists and statisticians drop beauty, as he said outright on Stats + Stories.

## The preface: one scatter plot, a pile of questions

The preface describes a side project. During his fall break in 2014, to learn R and Tableau, Cairo downloaded a spreadsheet of performance scores for every school from the Miami-Dade County Public Schools website. It had one row per school, 461 rows in all, with the percentage of students at each school who reached a satisfactory level in reading and in math.

He started with rankings and bar charts and found nothing striking. Then he drew a scatter plot, one dot per school, reading on the x-axis and math on the y-axis; the two clearly rose together. Splitting that chart into nine side-by-side panels, one per school board district, made the differences jump out: most schools in Districts 3, 7, and 8 were fine, while Districts 1 and 2 lagged. He then overlaid a Census Bureau map of household income, and the two worst-performing districts covered several low-income neighborhoods.

At that point Cairo did not draw a conclusion. He listed questions instead:

- Does a bad education lead to lower wages later? Or do kids from low-income families arrive at school already at a disadvantage, dragging down the scores?
- Are there other variables that affect both school performance and income?
- What about the outlier schools far from their flocks?
- Have the scores changed because education really changed, or because the way attainment is measured changed?

He jotted notes to himself in a sticky-notes app: "Find some education experts. Ask them. Contact the folks running dadeschools.net."

The preface demonstrates the working order of the whole book: a chart is where reporting starts. Once you see a pattern, you trace where it comes from before you decide what the chart should say.

## Chapter 4: truth starts with a good conjecture

Chapter 4 turns that habit of asking into the process of scientific research. Science, Cairo says, is a stance, a way of looking at the world that anyone can adopt. The idealized process has five steps:

1. You grow curious about a phenomenon and form a conjecture.
2. You turn the conjecture into a testable hypothesis.
3. You measure, and the measurements become data.
4. You draw conclusions from the evidence: the hypothesis may be rejected, or tentatively corroborated.
5. After repeated tests and peer review, a set of related hypotheses may become a theory.

Cairo calls this a loop: good answers lead to more good questions.

### Three tests of a good conjecture

1. **It makes sense** in light of what we already know. His counterexample is the Sports Illustrated cover jinx: athletes often perform worse after appearing on the magazine's cover. The simpler explanation is that athletes make the cover at the peak of their careers, so afterward they are more likely to drift back toward their own average than to climb higher, and they are getting older too. This is regression toward the mean: after an extreme value, the next one is usually closer to the average.
2. **It is testable, and so falsifiable.** He cites Bertrand Russell's teapot: a claim that no evidence could ever refute is not a good conjecture.
3. **It is hard to vary.** Every link in the explanation is tied to the phenomenon itself; take any one away and the whole explanation collapses. His example is an infectious disease. Saying it comes from negative energy around priests is a bad conjecture, because swapping in pixies or lingering souls works just as well. Saying the agent is airborne and spreads in crowded places is a good one, because every step connects to the next; even if it turns out wrong, it remains a good conjecture.

Tests 2 and 3 can look contradictory, but they are two sides of one idea. A conjecture whose parts can be swapped at will simply changes its story whenever evidence goes against it, so it can never be refuted. A hard-to-vary conjecture has no such escape: if evidence breaks one link, the whole thing falls, which is exactly what makes it testable. "Hard to vary" means you cannot rewrite it on the fly to fit the results, not that it cannot be proven wrong.

### Variables: first ask whether the measure captures what you think

To turn "using Twitter too much makes writers write less" into a hypothesis, you need two variables: an explanatory variable (minutes on Twitter a day) and an outcome variable (words written a day). Cairo wants readers to ask of any source: do the variables the study defines, and the way they are measured, reflect the reality the authors are analyzing?

He then introduces four scales of measurement, which later in the book help decide which chart to use:

| Scale | Examples | What you can say |
|---|---|---|
| Nominal | Sex, city, party preference | Categories only; codes like 0 and 1 carry no quantity |
| Ordinal | Countries ranked by GDP; "very happy" to "very unhappy" | Order, but not how far apart |
| Interval | Degrees Fahrenheit, IQ | You can add and subtract but not say "twice": an IQ of 140 is not twice as intelligent as 70 |
| Ratio | Weight, height, speed | A true zero, so "twice as fast" makes sense |

A "true zero" means zero stands for "none at all." A weight of 0 means no weight, so 6 feet really is twice 3 feet. Zero degrees Fahrenheit is just a point someone picked on the scale; it does not mean no temperature, and colder days are common. So 10°F is not "twice as hot" as 5°F.

### The study design sets how strong a conclusion can be

This section is the most directly useful part of Chapter 4 for chart makers. Cairo works through made-up data (a figure caption reminds you "this is all bogus data") to show how the same question, studied with different designs, supports different conclusions. The table summarizes one of his footnotes:

| Study type | How it works | The most you can say | What you cannot say |
|---|---|---|---|
| Cross-sectional | Data from a single point in time, such as polling 30 writer friends today | "The kind of people who tweet little are also the kind who write a lot" | Anything about change over time or cause |
| Longitudinal | Follow the same people for a long time | "The kind of people who start tweeting less are also the kind who start writing more" | Cause |
| Controlled experiment | Split subjects into an experimental and a control group, and expose only one to the condition | "Whichever kind of person you are, if you tweet less, you'll write more" | How many of these people are naturally inclined to tweet or to write |

"Science is hard!" he writes. A chart maker can use this table as a hard limit on headlines: if the data come from a cross-sectional study, the title can say "linked to," not "causes."

The same section adds three warnings:

- **Where the sample came from.** His writer friends do not represent all writers. Be suspicious of studies whose samples were not randomly chosen; a news site's online poll cannot even tell you what its own audience thinks, only what the readers who feel strongly about the topic think.
- **Confounding and lurking variables.** If his friends happen to be geeks who are online all the time anyway, geekiness distorts the result. A factor you know about and build into the analysis is a confounding variable; one you do not know exists is a lurking variable, and it is the more insidious kind. In Cairo's definition, what matters is whether the factor is in the analysis. If you know a factor might matter but have no data on it, it is still uncontrolled and can distort the result just as a lurking variable would; the difference is that you can at least state the limitation in the caption. When reading a study, ask whether the authors searched hard for lurking variables.
- **Do not stop at the abstract.** When a chart rests on an experiment, check whether the journal is peer reviewed, read the methods, and if you do not understand them, ask other researchers in the field.

His example is a [study](https://www.science.org/doi/10.1126/science.1239918) by David Comer Kidd and Emanuele Castano published in Science in October 2013. In one experiment, participants read a single short text, some a piece of literary fiction and some a piece of nonfiction; those who read literary fiction were then better at identifying facially expressed emotions. Headlines immediately announced that reading fiction improves empathy. Cairo says the study looked sound but left a crucial question open: what did the groups read? Compare To Kill a Mockingbird with Thomas Piketty's Capital in the Twenty-First Century and the result is almost predictable. What about a haunting work of literary journalism? And can "literariness" even be measured?

The paper itself answers half of that question: of its five experiments, only the first used nonfiction as the comparison, and the other four compared literary fiction with popular fiction. The literary nonfiction comparison Cairo worried about was indeed never tested.

### Data are always noisy, and uncertainty can be drawn

The last section of Chapter 4 opens: "Here's a dirty little secret about data: it's always noisy and uncertain."

Cairo illustrates with his own weight. He had been exercising, weighed himself one morning at 192 pounds, and the next day saw 194. He then weighed himself at exactly 6:45 a.m. every day for more than a month. The downward trend only became visible across five or six days in a row; looking at two or three days, he would have mistaken noise for signal.

Sampling works the same way. Poll a random sample of 1,000 people about politics and find 51.8 percent conservative; draw a different sample and the figure shifts a little. So researchers do not report a single number. They say that, at a given confidence level, the error is about plus or minus 3 percentage points. In plain terms, the confidence level says how often, if you repeated the same sampling many times, the stated range would cover the true value; Cairo notes it is usually 95 percent. He shows how to draw this with Adrian Raftery's world population projections: the projection line sits inside two bands, the darker one for 80 percent and the lighter one for 95 percent, and the bands widen the farther the projection runs from today.

## How Cairo writes: his own life as the example

These two chapters do not read like a textbook. Nearly every example comes from the author's life: checking schools after moving house, getting nothing written after too much Twitter, cursing at the bathroom scale, "curing" his kid's cold with a samba dance to explain regression toward the mean. When a statistical term first appears, he often gives the example before the name. The data visualization consultant Steve Wexler, in [his review](https://www.datarevelations.com/truthful-art/), said reading it was like "a terrific introductory college course presented by a terrific professor," and also that it never goes deep into any one topic, relying on the "To Learn More" list at the end of each chapter.

## What reviewers and later research added

**The Kidd and Castano result turned out to be shaky.** In 2016 Cairo said the study looked sound. Several teams then tried to replicate it, with mixed results. In 2018 the original authors published [three preregistered replications](https://emanuelecastano.org/wp-content/uploads/2018/08/2018KiddCastano_SPPS.pdf) (the analysis plan made public before running the study): one succeeded and two were uninformative. They also reviewed other teams' attempts: some found no effect, and some found a small effect similar to the original. The original authors' conclusion is that the effect is modest and needs large samples and careful controls to detect reliably. This extends Cairo's advice: besides reading the methods and asking experts, ask whether anyone has replicated the result. For why visualization studies are so rarely replicated, see "[How Much Should You Trust 'Research Shows'?](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en)."

**Kaiser Fung disagreed about how to teach statistics.** He praised the chapters on cognitive biases and research design but felt the book still teaches statistics the conventional way, through formulas, for example presenting hypothesis testing as a step-by-step manual. What journalists really need, he argued, is the ability to tell good peer-reviewed studies from bad ones. He also cited an example from Chapter 11: the Spanish newspaper El País ran a headline saying Catalan opinion had swung to "no" on independence when the gap was within the poll's margin of error. Fung said he used to see this as statistical illiteracy and now sees it as an ethical issue: journalists know about margins of error and choose to ignore them, because a tie does not make a story. The sixth quality, "moral," that Cairo proposed on Stats + Stories the following year points the same way.

**Later experiments measured "beautiful" more finely.** Cairo defines beauty as what makes the intended readers want to look. Experiments covered in this series show that readers [form a stable judgment of how appealing an infographic is within half a second](/posts/design/2026-12-10-infographic-click-remember-understand-en), and that [a memorable chart is not necessarily an understandable one](/posts/design/2026-12-10-infographic-borkin-memorability-en). So score beauty separately from function, and never let liking stand in for understanding.

**Readers often misread drawn uncertainty, too.** Cairo teaches drawing uncertainty as bands or error bars, yet misreading error bars is common; see "[Why Error Bars Get Misread](/posts/design/2026-12-10-infographic-error-bars-misread-en)" and "[Drawing Probability as Something You Can Count](/posts/design/2026-12-10-infographic-countable-probability-en)." Drawing the range is the first step; whether readers understand it needs its own check.

## Is the book still worth reading

Yes, if what you lack is research methods and statistical intuition rather than software skills. [Claus Wilke](/posts/design/2026-12-10-infographic-wilke-fundamentals-en), in the [recommended reading](https://clauswilke.com/dataviz/bibliography.html) for Fundamentals of Data Visualization, calls it an "excellent all-around introduction to data visualization, in particular for journalists." He notes that it covers distributions, trends, uncertainty, and maps, and introduces basic statistical ideas such as population, sample, and confidence level along the way.

Three limits to know. First, the statistics chapters are introductory; Fung and Wexler both say it does not go deep, and you will need the end-of-chapter reading lists. Second, it was published in 2016, so its examples and the software it mentions stop there. Third, it does not teach tools; the author keeps software tutorials on his blog. If you want to look up which chart suits which data, that is in Chapter 5 onward, which this post does not cover.

## Add a step to the workflow: check that the data can carry the headline

This series is about making charts readers understand, with evidence behind each rule, and its workflow starts with setting the goal. Cairo points to a step before that: however clear the goal and however readable the chart, if the data cannot carry the headline, the whole chart is wrong.

Wilke's three levels make a useful comparison. A "wrong" figure (mathematically incorrect, so the true numbers cannot be recovered) roughly corresponds to a failure of truthfulness, "bad" (leads readers astray) to a failure of function, and "ugly" to a failure of beauty. Cairo adds two questions Wilke does not grade: does the chart reveal something worth knowing, and are readers better informed for it? For Wilke's levels, see "[Ugly, Bad, or Wrong](/posts/design/2026-12-10-infographic-wilke-fundamentals-en)."

## A scorecard and six questions to ask before you draw

**Five-quality scorecard.** Give each quality 0 (missing), 1 (partly), or 2 (done), using the questions in the third column of the table above. The lowest score is what you fix first; on a tie, follow Cairo's order and fix the one listed earlier. If truthfulness scores 0, leave color and type alone for now: polishing a chart the data cannot support only makes it more persuasive.

**For truthfulness, ask six questions before drawing** (drawn from Chapter 4 and the preface):

1. **Compared to what?** A rule of thumb Cairo teaches in the previous chapter and repeats at the start of Chapter 4: compared to whom, where, and when?
2. **Does the measure capture what you think?** Read how the data are defined and measured, for example whether the standard for "satisfactory" changed over the years.
3. **How strong a conclusion can this kind of study support?** A cross-sectional study supports "linked to," never "causes," in the title.
4. **Where did the sample come from?** A self-selected online poll cannot be reported as "the public thinks."
5. **Is a variable missing?** Like the household income behind district test scores.
6. **Is the gap within the margin of error?** If it is, say "about the same," and draw the range. How to estimate it is in the next paragraph.

**Estimating the margin of error.** Say a conversion rate went from 3% to 3.2%. What matters is how many people are in each group. For a difference between two proportions, the 95% margin is about 1.96 × √(p₁(1−p₁)/n₁ + p₂(1−p₂)/n₂). With 10,000 visitors in each group that comes to about plus or minus 0.5 percentage points, so a 0.2-point gap sits inside it and you can only say "about the same"; to push a 0.2-point gap outside the range you need roughly 60,000 visitors per group. If you would rather not compute it by hand, any A/B-test significance calculator will do it from the two groups' visitors and conversions. For what error bars and confidence intervals each mean, see "[Why Error Bars Get Misread](/posts/design/2026-12-10-infographic-error-bars-misread-en)."

**Something you can do tonight:** open the last chart you made, read its title aloud, and answer the six questions one by one. For any question you cannot answer, or where the answer is "not allowed," change the wording of the title ("causes" to "linked to," "leads" to "within the margin of error") or add a band, then score the chart on the five qualities.

## References

- [The Truthful Art official sample PDF (contents, preface, Chapter 4, index)](https://ptgmedia.pearsoncmg.com/images/9780321934079/samplepages/9780321934079.pdf), Pearson / New Riders
- [Of Conjectures and Uncertainty (opening of Chapter 4)](https://www.peachpit.com/articles/article.aspx?p=2485154), Peachpit, 2016
- [The Truthful Art book page](https://www.peachpit.com/store/truthful-art-data-charts-and-maps-for-communication-9780133440546), Peachpit
- [視覺設計大師的數據溝通聖經 (Traditional Chinese edition)](https://www.books.com.tw/products/0010925958), Flag, 2022 (in Chinese)
- [Visualization And Reporting Goals: Truth, Function, Beauty, Insight, Enlightenment And Morality](https://statsandstories.net/media1/2018/8/2/visualization-and-reporting-goals-truth-function-beauty-insight-enlightenment-and-morality-stats-stories-episode-42), Stats + Stories episode 42 transcript, 2017
- [Interview: Alberto Cairo and The Truthful Art](https://infogram.com/blog/interview-alberto-cairo-and-the-truthful-art/), Visualoop interview (republished by Infogram), 2016
- [A truthful art](http://thefunctionalart.blogspot.com/2014/09/a-truthful-art.html), Alberto Cairo's blog, 2014
- [Book review: The Truthful Art by Alberto Cairo, and the Enduring Problem of Statistical Illiteracy](https://web.archive.org/web/20230320221902/https://junkcharts.typepad.com/junk_charts/2016/04/book-review-the-truthful-art-by-alberto-cairo-and-the-enduring-problem-of-statistical-illiteracy.html), Kaiser Fung, Junk Charts, 2016 (Wayback archive)
- [Some thoughts on Alberto Cairo's "The Truthful Art"](https://www.datarevelations.com/truthful-art/), Steve Wexler, Data Revelations, 2016
- [Fundamentals of Data Visualization: recommended reading](https://clauswilke.com/dataviz/bibliography.html), Claus O. Wilke
- [Reading Literary Fiction Improves Theory of Mind](https://www.science.org/doi/10.1126/science.1239918), Kidd & Castano, Science, 2013
- [Reading Literary Fiction and Theory of Mind: Three Preregistered Replications and Extensions of Kidd and Castano (2013)](https://emanuelecastano.org/wp-content/uploads/2018/08/2018KiddCastano_SPPS.pdf), Kidd & Castano, Social Psychological and Personality Science, 2018
