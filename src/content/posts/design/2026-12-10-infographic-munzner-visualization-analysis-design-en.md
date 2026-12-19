---
title: "Write what, why, and how before choosing a chart: Munzner's Visualization Analysis and Design, expressiveness, effectiveness, and the four-level nested model"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, design, evaluation]
lang: en
series:
  name: "Infographic Design"
  order: 9
tldr: "Munzner splits chart choice into three columns: what, why, and how. Channel type must match data type (expressiveness), the most important attribute goes on the highest-ranked channel (effectiveness), and that ranking is only a default for reading precise values. Her four-level nested model says an outer mistake cascades inward, and each level needs evidence that matches its claim; if you cannot write a concrete why, you have picked a chart, not designed one."
description: "A guide to Tamara Munzner's 2014 Visualization Analysis and Design: the what-why-how questions, marks and channels, the expressiveness and effectiveness principles, the four-level nested model with immediate and downstream validation. Based on the author's public lecture slides, her 2009 paper, the official figure pages, the publisher description, Michael Gleicher's course notes and review, and later channel-ranking studies. Includes the CC BY 4.0 terms for 113 diagrams and a three-column rationale worksheet you can fill in tonight."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-munzner-visualization-analysis-design)

In 2014, Tamara Munzner, a professor of computer science at the University of British Columbia (UBC), published [Visualization Analysis and Design](https://www.routledge.com/Visualization-Analysis-and-Design/Munzner/p/book/9781466508910) (A K Peters/CRC Press). Visualization courses often use it as the textbook that builds a way of thinking before talking about tools: it asks three questions—what, why, and how—and then ties design to validation through a four-level nested model. For anyone who makes charts, its most useful contribution is turning "why this chart?" into sentences you can write down and someone else can check column by column.

This article has not read the whole book. The full text is not publicly available; the article is based on the author's public [Chapter 5 lecture slides on marks and channels](https://www.cs.ubc.ca/~tmm/courses/547-17/slides/marks.pdf), her [2009 nested model paper](http://www.cs.ubc.ca/labs/imager/tr/2009/NestedModel/NestedModel.pdf), the [official book site](https://www.cs.ubc.ca/~tmm/vadbook/) and [figure download page](https://www.cs.ubc.ca/~tmm/vadbook/figures.html), the [publisher description and reviews](https://www.routledge.com/Visualization-Analysis-and-Design/Munzner/p/book/9781466508910), Michael Gleicher's [course guide](http://pages.graphics.cs.wisc.edu/VisSnacks/papers/nested-model) and [textbook notes](http://pages.graphics.cs.wisc.edu/VisSnacks/resources/munzner) at the University of Wisconsin–Madison, and two later studies of channel effectiveness. It therefore discusses the book's central claims and the discussion around them, not chapter-by-chapter details.

After reading, you can do one thing: write a three-column design rationale—what, why, how—for any chart you are working on, then use the four-level nested model to ask "what can go wrong at this level, and what evidence do I have?" You will also be able to tell which parts are the author's framework and which are backed by experiments.

## The claim: answer what, why, and how before choosing a chart

The publisher's description summarizes the book's spine as three questions: "what data users need to see, why users need to carry out their tasks, and how the visual representations proposed can be constructed and manipulated." In plain words: list what data readers need to see, state what task they will do with it, and only then decide how the data is shown and manipulated. Gleicher's course guide also describes the book as organized around the "what/why" and "how" questions, which matches the publisher description.

Her second central claim is the four-level nested model. In her 2009 paper in *IEEE Transactions on Visualization and Computer Graphics*, "A Nested Model for Visualization Design and Validation," she splits design into four nested levels, where the output of an outer level is the input to the next one inside it. The paper puts it this way:

> an upstream error inevitably cascades to all downstream levels.

If the outer choice is wrong, no amount of polish inside can rescue it. The abstract says the model is meant to give prescriptive guidance on which evaluation approach fits which level, instead of offering a flat list of evaluation methods with no advice on when to choose one over another.

## What each question asks

Laid out as everyday prompts, the three columns look roughly like this:

- **What (data abstraction):** which data attributes appear on the page, and is each one categorical, ordered, or quantitative?
- **Why (task abstraction):** what question will the reader answer or what judgment will they make? Find the top store, compare a gap between two stores, follow a change over time, or spot an outlier?
- **How (visual encoding and interaction):** which marks and channels show the data, and should readers be able to zoom or filter? Her slides define marks as geometric primitives such as points, lines, and areas, and channels as the properties that control how marks appear, such as position, length, angle, area, hue, and shape.

Here is an example filled in with the framework—my own, not one from the book. Suppose a manager needs to see this month's revenue for five stores, find the highest one, and know the gap to second place:

| Column | What you write |
|---|---|
| What | Store name (categorical), this month's revenue (quantitative) |
| Why | Find the maximum and compare its gap to second place |
| How | Bar chart: bar length (endpoint position on a common scale) encodes revenue, sorted from high to low, with the gap labeled directly on the top bar |

Filling it in shows where the how comes from: what and why come first, and then you choose marks and channels. Change the why to "show the six-month trend for these five stores" and the what gains month (ordered), while the how changes to a line chart.

The three questions are a checklist, not a one-way pipeline. The 2009 paper also says real design is rarely strictly linear and loops back and forth between levels.

## Expressiveness and effectiveness: match channel and data type, put important attributes on high-ranked channels

Her Chapter 5 slides summarize visual encoding in two principles:

> effectiveness principle – encode most important attributes with highest ranked channels
>
> expressiveness principle – match channel and data characteristics

Effectiveness says: give the most important attribute to the highest-ranked channel. Expressiveness says: match the channel's characteristics to the data's characteristics. Simon Fraser University's public CMPT 733 lecture notes quote the same two sentences, giving an independent point of comparison.

The slides split channels into two groups. Magnitude channels, for ordered attributes, are ranked: position on a common scale, position on an unaligned scale, length (1D size), tilt/angle, area (2D size), depth (3D position), color luminance, color saturation, curvature, and volume (3D size). Identity channels, for categorical attributes, are spatial region, color hue, motion, and shape. Expressiveness means ordered or quantitative data uses the magnitude group and pure categories use the identity group; drawing categories as bars of different lengths makes readers read an order that is not there. Effectiveness then asks which channel within the group ranks higher: if the main comparison needs precision, put it on common-scale position or length, not area or luminance.

The ranking did not come from taste. The same deck shows Cleveland & McGill's experimental results and Heer & Bostock's 2010 crowdsourced replication, with both papers in the further reading. The graphical-perception ordering behind "position beats angle" is used here as the basis for the effectiveness ranking. How those experiments were run and later redone is covered in the companion article [How "position beats angle" was measured: Cleveland & McGill 1984, Heer & Bostock 2010, and later redos](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock-en).

## The four-level nested model: an outer mistake cascades inward

The 2009 paper splits design into four levels, each with its own threat and therefore its own kind of evidence:

| Level | What gets decided | Threat named in the paper |
|---|---|---|
| 1. Domain problem | Who the target users are, what data and problem they work with | Wrong problem: they don't do that |
| 2. Task and data abstraction | Restating the domain problem in generic operations and data types | Wrong abstraction: you're showing them the wrong thing |
| 3. Visual encoding and interaction | Which marks, channels, and interactions support those operations | Wrong encoding/interaction: the way you show it doesn't work |
| 4. Algorithm | Which computational method executes the design fast enough | Wrong algorithm: your code is too slow |

The levels nest like Russian dolls: an outer level wraps around everything inside it. A mistake at the outside cascades inward. If the abstraction is wrong, a perfect encoding and a fast algorithm still will not produce a system that solves the intended problem. The paper's blunt version is worth keeping nearby: do not work hard solving the wrong problem well.

The model also separates two validation timings. Immediate validation can happen before anything inside exists: interviewing target users, justifying an encoding against perceptual principles, or analyzing computational complexity. Downstream validation waits for the inner levels to be built. Examples include measuring system time and memory, running a lab study of human time and errors, and observing how a deployed system is used and adopted. The catch is that the strongest evidence for outer levels is often downstream. To learn whether you misunderstood the user's problem, you need a working system in real hands, and a poor result there could be the fault of any inner level.

That is why the central discipline is matching validation to the level of the claim. A fast algorithm does not show that an encoding works; a lab study where the researcher chose the task does not show that you solved the target user's own problem. The paper's corresponding requirement is that validation at the second level has to have target users do their own work, not an abstract operation specified by the study designers.

## What the author's public materials and readers say about the same framework

Putting the slides, the paper, and independent course notes side by side shows where the framework's edges are.

**Vocabulary changes.** The 2009 paper used domain problem characterization, data/operation abstraction, encoding/interaction technique design, and algorithm design. Gleicher's guide notes that Chapter 4 of the book renames the four levels domain situation, task and data abstraction, idiom, and algorithm. The chapter also lines the abstraction level up with what/why and the idiom level with how. It adds blocks (the outcome of design at each level) and angles of attack (working down from a real problem, or up from a new technique). Those are the book's terms as summarized by Gleicher, not quotations from the book's text.

**The author's own limitation.** The final section of the 2009 paper is candid that the model "errs on the side of oversimplifying the situation." She chose that deliberately so the guidance would be clear. She goes on to say the reductionist assumption that complex sensemaking tasks can be broken into low-level components is unlikely to be completely true, and that the model is by no means the only way to approach design. Gleicher compares the paper and the book chapter and notes that the chapter leaves this limitation section out. He thinks the caveat is worth keeping.

**Public figures and license.** The official site lists 113 diagrams from the book available as PDFs under CC BY 4.0. The [figure download page](https://www.cs.ubc.ca/~tmm/vadbook/figures.html) specifies the credit line:

```
Visualization Analysis and Design. Tamara Munzner, with illustrations by Eamonn Maguire. A K Peters Visualization Series, CRC Press, 2014.
```

The release covers the book's diagram figures. Images and text from the book are not included.

## What later research and course users changed

### Channel rankings depend on the task

The effectiveness ranking comes from tasks where people read two values, judge a proportion, and are scored on error. A 2021 review by Franconeri and colleagues points out that this ranking measures precision in reading values. When readers need a summary judgment such as a mean or an extreme over a whole set, the visual system is much faster, and color-based charts can sometimes outperform the position-based ordering—the opposite of the ranking that puts color near the bottom. Change the task and the ranking changes.

A 2026 paper by Lee and colleagues, "Revisiting Channel Effectiveness," compared seven channels across four tasks and found the rankings shift substantially. Length shows only moderate detection effectiveness despite top-tier accuracy, while area achieves the highest detection rates despite poor quantitative accuracy. For highlighting, the authors recommend prioritizing hue over luminance or saturation when the goal is pop-out. This does not erase the two principles: expressiveness still asks whether type matches, and effectiveness still asks where important attributes go. What shrinks is the use of one ranking as a universal leaderboard. The ranking is a default for reading precise values, and individual differences loosen the order as well, as discussed in [How "position beats angle" was measured](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock-en).

### The nested model was extended, and it is not a workflow checklist

Gleicher's guide notes that Meyer, Sedlmair, Quinan, and Munzner's 2015 nested blocks and guidelines model adds blocks and guidelines, some of which the book adopts. In his own teaching, Gleicher renames the levels Scenario, Abstraction, Design, and Details and treats the model as a lens for asking, at each level, what can go wrong and what evidence you have. He also stresses that "the recipe is not the model": you can work in an order, but validation checks each level; finishing the steps is not passing the check. He reminds readers that the model was written for people writing and reviewing visualization research papers. It transfers well to practical design, but its origin is validating research contributions.

### How a course instructor positions the book

In the textbook notes for his students, Gleicher says the book is good at giving you a way to think about visualization and is the closest thing to a primary textbook for his class. He also lists its limits. It is a graduate-level computer science textbook meant to prepare students to do visualization research, and its use as a reference book is limited. It barely discusses practical issues or implementation, and leaves out perception, implementation, and specific designs. He also notes that the author has a strong, specific viewpoint—well thought out and clearly explained, though students should see other viewpoints too. This article also grades the evidence. What-why-how and the nested model are the author's framework; the paper uses "we conjecture" when suggesting that past designers implicitly followed these steps, and offers no experiment showing that applying the framework makes charts easier to understand. What has an experimental basis is the channel ranking drawn from graphical-perception studies.

## Is the book still worth reading today?

First, the publication status. The official book site was last updated in July 2025 and still lists only the 2014 first edition and errata for that first edition; the publisher page also lists a first edition of 428 pages. The 113 diagram figures on the [download page](https://www.cs.ubc.ca/~tmm/vadbook/figures.html) remain available under CC BY 4.0. There is no Traditional Chinese translation; for readers working from the English text, the site's slides, course videos, and figures are the cheapest entry point.

Whether it is worth reading depends on what you want from it. If you want a checkable way of thinking that separates data, task, encoding, and validation, it has not been replaced since 2014 and courses keep using it; the official site lists 22 recorded lecture segments totaling about 6.5 hours and public slides for every chapter, so you are not limited to the printed text. If you want current tools, implementation tricks, interaction design, or case studies, the absence of a second edition means you have to connect it to developments after 2014 yourself; Gleicher's course notes also say the book leaves those to other readings. Treat it as a map, not a manual, and it reads much better.

For people making slides, teaching materials, or article illustrations, the 113 CC BY 4.0 figures have a practical benefit. The book's diagrams can go straight into a deck or handout as long as you use the specified credit line. The release covers diagram figures; data charts and text from the book are not included.

## What this adds to the series

The series keeps asking two questions: whether a rule has experiments behind it, is just consensus, or is the author's claim; and what judgment the reader needs to make. This book pushes the second question one step further. [Write the judgment your reader needs to make before choosing a form](/posts/design/2026-12-10-infographic-task-before-form-en) teaches you to start with why. Munzner adds what and how, so "choose a form" becomes a check you can write in three columns. Mackinlay's 1986 expressiveness and effectiveness automate chart choice; in Munzner they become two questions you answer for each chart, connected to channel rankings from graphical-perception experiments. The story is in [Turning chart-selection rules into a program: Mackinlay's 1986 APT, expressiveness, effectiveness, and an untested ranking](/posts/design/2026-12-10-infographic-mackinlay-apt-en).

The nested model adds a layer the series had discussed less: validation has to match the level of the claim. That matters when design judgment becomes rules for an agent to check. A wrongly parsed data field is a problem-characterization or abstraction error that no chart lint can catch. Whether bars start at zero is an encoding-level rule and cannot prove the chart answered the reader's question. Tag each rule with the level whose failure it guards, then decide which check validates it.

## One action you can take tonight

Take the last chart you made or the one you are working on, and spend five minutes filling in this table with one sentence per cell:

| Column | What to write | The check |
|---|---|---|
| What | Which data attributes appear, and is each categorical, ordered, or quantitative | Did you draw a category as an order, or an order as a category? |
| Why | The one question the reader will answer after looking | Cover the title: can you still say what question it answers? |
| How | Which marks and which channel encode which attribute, and where the most important attribute sits | Do type and channel match? Is the most important attribute on a channel suited to this task? |

Then write four lines, one possible failure at each model level: what could go wrong with the problem, what a wrong abstraction would look like, what an ineffective idiom would look like, and where the implementation is slow or wrong. Next to each line, add one sentence saying what evidence you actually have; the line with no evidence is what to work on next. If you cannot write a concrete sentence in the Why column, leave the charting tool closed for now.

## References

- [Tamara Munzner, Visualization Analysis and Design official site](https://www.cs.ubc.ca/~tmm/vadbook/)
- [Book diagram PDF downloads (CC BY 4.0)](https://www.cs.ubc.ca/~tmm/vadbook/figures.html)
- [Munzner, CPSC 547 Chapter 5 Marks and Channels slides (2017)](https://www.cs.ubc.ca/~tmm/courses/547-17/slides/marks.pdf)
- [Munzner, A Nested Model for Visualization Design and Validation (IEEE TVCG 2009)](http://www.cs.ubc.ca/labs/imager/tr/2009/NestedModel/NestedModel.pdf)
- [Routledge book page: description, table of contents, and reviews](https://www.routledge.com/Visualization-Analysis-and-Design/Munzner/p/book/9781466508910)
- [Michael Gleicher, The Nested Model(s): A Reader's Guide (VisSnacks)](http://pages.graphics.cs.wisc.edu/VisSnacks/papers/nested-model)
- [Michael Gleicher, Munzner: Visualization Analysis and Design (VisSnacks textbook notes)](http://pages.graphics.cs.wisc.edu/VisSnacks/resources/munzner)
- [Franconeri et al., The Science of Visual Data Communication: What Works (Psychological Science in the Public Interest, 2021)](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)
- [Lee et al., Revisiting Channel Effectiveness (IEEE TVCG, 2026)](https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf)
- [SFU CMPT 733 Lecture 7a (quotes Munzner 2014's two principles)](https://sfu-db.github.io/bigdata-cmpt733/Lectures/lec7a.pdf)
