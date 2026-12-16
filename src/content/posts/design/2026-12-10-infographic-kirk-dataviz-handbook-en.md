---
title: "What to Decide Before You Touch the Data: Kirk's Data Visualisation Chapter 3 on Context, Questions, and Reading Values vs Getting the Gist"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, workflow]
lang: en
series:
  name: "Infographic Design"
  order: 99
tldr: "Kirk splits a visualisation project into four stages: brief, data, editorial, design. The first stage, before any data work, is a one-page brief: who commissions it, who reads it, where they read it, how often it updates, what constrains it; the questions readers want answered (written as questions, not messages); whether readers should read exact values or get the gist; and whether you explain or let them explore. The checklist comes from practice, not experiments; when you can only guess what readers want to know, ask two or three real readers first."
description: "A reading guide to the official sample chapter of Andy Kirk's Data Visualisation: A Handbook for Data Driven Design, 3rd edition (Sage, 2024), Chapter 3 'Formulating the Brief': the people/deliverables/constraints checklist, defining purpose through questions, reading values vs getting the gist, explanatory/exhibitory/exploratory experiences, and when to keep or drop early ideas, compared with the Seeing Data audience study and Munzner's nested model, ending with a one-page brief filled in for a departmental sickness absence chart."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-kirk-dataviz-handbook)

[Andy Kirk](https://visualisingdata.com/) is an independent data visualisation consultant based in the UK. He runs the Visualising Data website and makes his living from client work and training; the author bio in the book says that by the time of the third edition he had delivered over 400 training events. His [*Data Visualisation: A Handbook for Data Driven Design*](https://visualisingdata.com/book/) is published by Sage and first came out in 2016. The third edition, the one read here, was released in November 2024 and runs to ten chapters. According to his website, the main readers are social science undergraduates, postgraduates and early-career researchers, plus managers who commission visualisation work and need the vocabulary to do it well. It is, in his words, neither a technical book nor a coffee-table book.

This guide reads the official sample Sage has made public: the front matter, the table of contents, and the complete Chapter 3, "Formulating the Brief" (pages 63–94). A brief here means a one-page requirements sheet agreed before the project starts, not a slide deck. The other nine chapters are not public, so wherever this guide describes the book's overall structure, it relies on the table of contents and the chapter summaries on the author's website, not the chapters themselves. The chapter is not representative just because it happens to be available. The book's argument is that visualisation is an ordered sequence of decisions, and Chapter 3 covers the earliest ones: before you open the spreadsheet, write down the context, the purpose, and your first mental images. Kirk closes the chapter by warning that it is tempting to race ahead into the data or the design. When [Datawrapper](/posts/design/2026-12-10-infographic-datawrapper-flourish-en) ran a book club on the second edition in 2020, it asked Kirk to pick the must-read chapters; he chose five, and this was one of them ([Datawrapper book club announcement](https://www.datawrapper.de/blog/datavis-bookclub-andy-kirk-data-visualisation)).

What you can do afterwards: write a one-page brief for your next chart, listing who will read it, where they will read it, what constrains it, the three questions readers want answered, and whether the chart should let people read exact values or get the gist. At the end there is a brief filled in for a departmental sickness absence chart. The same page can sit at the top of the prompt when you hand the chart to an AI.

## What Kirk is arguing: visualisation is a sequence of decisions

The "purpose of this book" section on his website states the claim plainly:

> The purpose of this book is therefore to help you better understand what decisions you'll face, when you'll face them and how you might resolve them.

In the same section he says the difficulty comes from the many interlocking parts, not from technical complexity: "Every single choice made affects every other decision yet to be faced." Before the 2020 book club, the organiser asked him what one thing he hoped readers would take away. He described visualisation as "a game of decisions": know your options, then know what should influence your choice.

So the book is closer to a timetable of what to decide when; the chart catalogue is only part of Chapter 6. According to the table of contents, the process has four stages: write the brief (Chapter 3), work with the data (Chapter 4: gather, examine, transform, explore), decide what to say from the data (Chapter 5), and only then design the charts, interaction, annotation, colour and composition (Chapters 6–10). If early decisions really shape later ones, there should be a set of decisions you can, and must, make before touching any data. Chapter 3 lists them.

Chapter 3 also spells out the sequence: you define the purpose in this stage, refine it while working with the data, and finalise it when deciding what to say, before the design stage starts. The brief is a first working hypothesis, not a frozen specification.

## Decision one: the context you are working in

Kirk groups context into people, deliverables and constraints, four factors each. He also says a formal document is not required; the thinking is. With clients or colleagues, a written brief that both sides agree to helps pin down the deliverables. On a personal project, notes are enough.

**People.** Client: a manager, colleague or external customer who may want updates, sign-off on key decisions, and the final say on when the work is finished. Creator: modelled on de Bono's Six Thinking Hats, his "seven hats of visualisation design" profile the capabilities an ideal visualiser would have. He asks readers to be honest about where they are strong, where they are good enough, and what they dislike doing. His own answers: not skilled at programming, good enough at graphic design by instinct, not fond of proofreading. Collaborators: can someone fill your gaps, and who are the subject matter experts who can tell you whether a pattern is a real finding or noise? Audience: if you know your readers directly, their needs are clear; if not, you will be making assumptions. For a large, varied audience he suggests designing for two or three main personas and letting other types take second place. The audience section also covers motivation, visual literacy, accessibility needs and language.

**Deliverables.** Format: print, web, video or physical; static, interactive or animated. The same graphic published in print, on a site, in an app and on social media will need adjustments for each. Quantity: how many charts, what size. Delivery: will readers see it on their own, or will someone present it? With no presenter, notes on how the data was gathered and what was assumed have to go into the work itself.

Kirk then describes four settings in which readers meet the chart. They differ on two things: how much time and patience readers have, and what the chart is for. The boardroom: little time, little patience, it has to work at a glance. The coffee shop: more relaxed, unfamiliar chart types are fine if you show how to read them. The cockpit: the chart is a working instrument that readers use to monitor things and decide what to do next, so it needs breadth and depth. The prop: the chart does not stand alone but supports a presenter or an article's author. An internal product dashboard is a cockpit; Kirk's own example is an organisational operations dashboard. Screenshot that dashboard into a weekly meeting slide and the same chart becomes a prop.

Frequency: one-off pieces can be bespoke; for a monthly report, reproducibility matters most, so build templates or automation up front.

**Constraints.** Timescales: the deadline, when you can actually start (no complete survey data until the survey closes), milestones, and how long the tasks will really take. He suggests logging how long each stage takes so future estimates improve. Pressures: budget, politics, culture. In several of his projects, charts comparing cities or countries had to be sorted alphabetically rather than by any measure, to preserve diplomatic neutrality. Design: brand colours, required typefaces, logos, and size limits. Technology: your tools decide how much data you can handle, which charts and interactions you can build, and what you can publish.

## Decision two: what readers need to understand, written as questions

This section is the heart of the chapter. Many people define purpose by asking what the chart should say. Kirk prefers another route:

> When defining what understanding your visualisation is going to facilitate, I find forming questions, rather than messages, to be the most useful way to shape my ideas.

In other words, start from the questions readers want answered, not the conclusion you want to tell them. He says the book's subtitle could as well read "curiosity driven" design: without someone wanting to know something, data would never be collected in the first place. He starts every project by writing down many questions. His suggested exercise: take any news headline, list as many data questions about it as you can, then pick the ones that would most enrich a reader's understanding. Charts give visual answers to data questions, so you cannot pick the right chart until you know the right question.

Big questions need breaking down. In his Seinfeld project, the starting question, "What was the texture and rhythm of Seinfeld episodes?", could not be charted directly. He split it into four analysable sub-questions: how each episode was organised into scenes, when and for how long each character appeared, when each character got laughs, and when and for how long each location was used. A run works the same way: "How good was that run?" needs distance, time, route and past results; "How long did it take?" needs one number.

He then asks: who actually wants the answer? If a manager says "I want to see sickness absence trends in my department this year", the person asking is the reader, and you answer what they asked. If the manager says "Produce an analysis of sickness absence for all heads of department", the readers are someone else. Now you need to be clear how sure you are about what they want to know: they have said they need it (known), you judge they will find it interesting (anticipated), or you guess someone might (assumed). Kirk considers the last two the hardest, because you have the least idea whether anyone will want the result.

This classification is about the readers' questions, not about whether you know the readers. You may sit in meetings with that manager every day, but if they have never said what they want to know, the questions you write down are still "anticipated". The cheapest fix is to ask them.

## Decision three: exact values or the gist, and who does the interpreting

Once you know what readers should understand, you decide how to get them there. Kirk uses two dimensions.

**Reading values or getting the gist.** Kirk calls this dimension the chart's tone, with "reading" at one end and "feeling" at the other. At the reading end the aim is accurate judgement of values; the style is pragmatic and authoritative, even a bit boring, and the bar chart is the archetype: even without labels you can tell one bar is about three times another. At the feeling end, readers see what is big or small and what is going up, but not exactly by how much. One example is a 2016 New York Times graphic: Monopoly houses piled on the White House lawn, a few red ones standing for the families who supplied nearly half the early campaign money. You cannot count the houses and are not meant to, but the imbalance is instant. He admits that provoking feelings with data could be seen as manipulative. His line: what you draw must match the data, and the treatment must not be superficial or deceptive; a playful treatment of a serious topic undermines trust. He is also clear that feeling-led work is the exception and most of the time you will reach for the bar chart.

The two can be combined. The Finviz treemap of S&P 500 stocks shows company sizes and gains or losses at a glance, and hovering reveals exact values. That is Shneiderman's often-quoted "Overview first, details on demand": show the whole picture first, then give detail when readers ask for it.

**Experience: explanatory, exhibitory, exploratory.** This dimension decides who is responsible for working out what the chart means. In explanatory work the visualiser points out what matters; Kirk's emblem is the quotation mark, the visualiser speaking. The test is to imagine standing beside the reader: whatever you would point at and say, put into the chart, so it can stand alone.

Exploratory work lets users filter, compare and find their own answers; the emblem is a question mark. His success story is the New York Times dialect quiz: answer 25 questions and get a map of your own dialect. He also names the common failure: users finish and think "So what?". Usually that means readers needed an explanation and were handed an exploration tool.

Exhibitory work neither explains nor offers interaction. Like an artwork on display, it leaves interpretation to the viewer; the emblem is the ellipsis. It suits readers who already understand the subject. Opta Analyst plotted all 10,457 touches by Liverpool goalkeeper Alisson Becker during his time at the club; one dot sits far over at the other end of the pitch, his headed winner against West Bromwich Albion in 2021. Someone who doesn't follow football sees nothing; a Liverpool fan gets it at once. When a presenter is in the room, an exhibitory chart plus spoken commentary does the explanatory work. For a figure in an article, the surrounding text does it.

## Decision four: capture your first images, and drop them if the data disagrees

The final section is about creative vision. Kirk borrows Kahneman's System 1: when you think about the subject, colours, shapes and metaphors appear on their own, so write them down rather than fight them. His example is a Reuters graphic on grape varieties, where a bubble chart forms a bunch of grapes and subject and form click together. He recommends keeping a scrapbook of colours, patterns and metaphors you like, not only from visualisation, and sketching, on paper or on screen, with no need for artistic skill.

Early ideas do not always survive. Being influenced is not stealing, but if you use someone's specific idea, credit them. Ideas are only ideas and the data is what matters; if the data cannot support your early idea, drop it rather than forcing it. When a client arrives with "Can you make something like this?", you still lead, because the data, the questions, the subject and the audience will decide the form.

One closing tip ties the chapter together:

> The impact of any corners being cut here will be amplified later on.

## The chapter runs on experience, not experiments

The chapter is mostly questions (Who is your audience? How many charts? Who can help?) and examples, with short comments from graphics editors and designers alongside. The most usable comes from NPR's Alyson Hurt: when time is short, first work out the least the piece has to achieve. Her list is factually accurate, understandable to a general audience, readable on any screen size; everything else is added if time allows.

The chapter cites no reader experiments. The four settings, seven hats, reading vs gist and three experiences are categories assembled by an experienced consultant to prompt the right questions, not tested rules. A brief is a checklist, so that is not a flaw; you just have to look elsewhere to learn which items have evidence behind them.

## What later research adds

**The audience box holds more than the checklist.** Kirk was an external consultant on the [Seeing Data](https://firstmonday.org/ojs/index.php/fm/article/view/6389) project and a co-author of its 2016 paper. The team ran focus groups with 46 members of the UK public, who evaluated eight visualisations, and 13 of them kept a month-long diary. The authors identified six factors that shape whether and how people engage: subject matter, source or media location, beliefs and opinions, time, emotions, and confidence and skills. Chapter 3's audience section covers some of these (motivation, visual literacy, language) but not two of them: whether readers trust the outlet, and whether the data fits what they already believe. Time is not only about busy readers either: of the nine participants who said they lacked time to look at visualisations, seven were women, citing work and family commitments. The paper concludes that effectiveness cannot be defined only by recall or speed; provoking curiosity, creating empathy and prompting discussion also counted as effective for participants. That points the same way as Kirk's reading vs gist split, with more options than two.

**Upstream mistakes cascade.** Kirk says corners cut in the brief are amplified later. Tamara Munzner's 2009 paper "[A Nested Model for Visualization Design and Validation](https://www.cs.ubc.ca/labs/imager/tr/2009/NestedModel/NestedModel.pdf)" makes the same point from a research-methods angle. She divides design into four nested levels, the top one being characterising the users' problem: "an upstream error inevitably cascades to all downstream levels." Get the problem wrong and perfect encoding and code will not help. She adds two things. First, a problem like "cure disease" is too broad and must be broken into specific questions before it can be designed for, much as Kirk broke down Seinfeld. Second, asking users to introspect about their needs is notoriously insufficient; interview them and observe how they actually work with data. That lands squarely on the case Kirk calls hardest. When what readers want to know is only anticipated or assumed, go and ask or watch real readers instead of guessing further.

**Exploration's risk shows up in newsroom practice.** Kirk warns that exploratory work can leave readers thinking "So what?". The New York Times graphics desk moved away from interactives from 2016 and stopped hiding key content behind clicks and hovers (see "[How The New York Times Graphics Desk Works](/posts/design/2026-12-10-infographic-nyt-graphics-en)"). Experiments comparing scrolling, clicking and static graphics mostly find no difference in understanding, and few readers scroll to the end (see "[Scroll, Click, or One Static Chart](/posts/design/2026-12-10-infographic-scroll-click-static-en)"). Setting the experience to explanatory at the brief stage is usually the safer default.

**The price of the emotional end.** Kirk notes that provoking feelings can look manipulative. In the four 2023 replications of the illustrated-chart experiment, the most stable result was that readers picked up the author's stance more readily (see "[Are Embellished Charts More Memorable?](/posts/design/2026-12-10-infographic-bateman-useful-junk-en)"). Choosing an emotive treatment also means choosing to let readers sense your position, so the brief should say whether that is what you want.

## Is the book still worth reading?

Its value is that it orders "things to think about before you design" into a sequence, with an example for every item. The third edition's examples are recent (the Alisson chart counts touches up to February 2024), and the publisher promises more than 200 works and 40 chart types. For managers who commission charts and senior designers who train juniors, it offers a shared vocabulary: boardroom or coffee shop, reading or gist, explanatory or exploratory, each one a single phrase that aligns expectations.

A few things to know before you buy it. It is a practitioner's handbook, not a research review, so which rules have experimental support needs checking elsewhere. Its examples come from English-language readers and British and American media, with nothing on Chinese typesetting. The only translation listed on the author's site is a Japanese edition of the second edition (2021). Even reading only the public chapter, you can take away its most practical tools: the brief checklist and the two dimensions.

## Setting the goal takes more than a three-way choice

This series' "[Infographic Design: Series Overview](/posts/design/2026-12-10-infographic-design-series-intro-en)" calls the first step of making a chart setting the goal: should it be [clicked, remembered or understood](/posts/design/2026-12-10-infographic-click-remember-understand-en)? Kirk's Chapter 3 is a reminder that the goal also needs who the readers are, the setting they read in, whether anyone will present it, and the questions readers want answered. Once those questions exist, the table in "[Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)" can actually be used.

If AI is producing your charts, the brief matters even more: most of its items are things an agent cannot infer from the data, such as who the readers are, whether they will see it in a meeting or on a phone, and which orderings are politically sensitive. Only a person can fill these in (see "[Split Design Judgment into Four Kinds](/posts/design/2026-12-10-infographic-four-kinds-of-judgment-en)"). Putting them at the top of the prompt saves rounds of revision after the chart comes back.

## A one-page brief template

Chapter 3 condensed into a form you can fill in; the options separated by slashes are Kirk's categories:

```text
Project: ________   Deadline: ________   Earliest start: ________

[People]
Client: who decides, how many sign-offs?
Creator: which skill am I missing? Who can fill it? Who is the subject expert?
Audience: the two or three main personas? Visual literacy, language, accessibility needs?
          Do they trust this source? Prior views?

[Deliverables]
Format: print / web / video / slides; static / interactive / animated
Quantity and size: how many, how big, mobile version?
Setting: boardroom / coffee shop / cockpit / prop; will someone present it?
Frequency: one-off / regular update (build a template?)

[Constraints]
Budget, political or cultural sensitivities, brand rules, available tools

[Purpose]
Questions readers might ask (write ten, circle one to three):
Did readers say so (known) / do I judge so (anticipated) / am I guessing (assumed)?
Read exact values <————> get the gist
Experience: explanatory / exhibitory / exploratory

[Initial vision]
Colours, shapes, metaphors that come to mind; three reference works (credit anything you borrow)
```

## A filled-in example: sickness absence trends for department heads

Take the scenario from Kirk's chapter: the HR director asks you to "produce an analysis of this year's sickness absence trends to share with all heads of department". The details below are invented for illustration; substitute your own organisation's:

```text
Project: This year's sickness absence   Deadline: a week before next month's managers' meeting
Earliest start: after December payroll closes

[People]
Client: HR director, reviews the first draft and the final; decides if it goes to the meeting
Creator: I can clean data and chart it; unsure of sick-leave rules → check with HR compliance
Audience: 12 department heads. All comfortable with bar and line charts; 2 prefer English reports
          They trust HR's numbers, but the sales head may read it as "blaming us again"

[Deliverables]
Format: 1 slide + a PDF emailed to the heads; static
Quantity and size: 1 main chart, 1 backup table of department detail
Setting: boardroom (about 5 minutes per agenda item), HR director presents it
Frequency: quarterly → build a template, swap in data next quarter

[Constraints]
No budget; departments in org-chart order, not ranked by absence days, to avoid a public shaming;
company brand colours, PowerPoint and Excel

[Purpose]
Questions readers might ask (three circled):
 ◎ Is absence up or down on last year?
 ◎ Which months were worst?
 ◎ How does my department compare with the company average?
   Is it concentrated in a few people or spread out? Are Mondays worse? ... (seven more)
These are: anticipated (HR thinks heads will want them) → confirm with two heads before the meeting
Read exact values ●——————○ get the gist (heads need numbers to act on, so lean to values)
Experience: explanatory (HR director presents; the chart labels the two peak months and why)

[Initial vision]
Monthly line, this year dark, last year light grey; beside it, bars showing each department's difference from the average
```

Once this is filled in, later decisions have something to rest on. The org-chart ordering, for example, means the difference bars cannot be sorted by size, so the chart needs a visible average line for readers to see who is above or below.

## Something to do tonight

Take the next chart you need to make and spend fifteen minutes on it. Write ten questions a reader might ask, circle the one to three that matter most, and mark whether readers said so, you judge so, or you are guessing. If you are guessing, tomorrow find two or three people who will actually read the chart, read them your circled questions, and ask which one they want answered. Then choose exact values or gist, and explanatory or exploratory; without a specific reason, choose exact values and explanatory. Keep the page, revise it while you work with the data, and check it once more before you finalise.

## References

- Kirk, A. (2024). *Data Visualisation: A Handbook for Data Driven Design* (3rd ed.). Sage. Official sample (front matter, contents, Chapter 3 "Formulating the Brief"): [Sage PDF](https://in.sagepub.com/sites/default/files/upm-assets/146110_book_item_146110.pdf); [Sage book page](https://www.sagepub.com/shop/buy-a-book/data-visualisation-3-285882)
- Kirk, A. [Book: 'Data Visualisation: A Handbook for Data Driven Design'](https://visualisingdata.com/book/) (author's site: purpose, audience, chapter summaries, errata, Japanese edition)
- Kirk, A. [Book Online Resources](https://visualisingdata.com/book-online-resources/) (further reading and exercises by chapter)
- Muth, L. C. (2020). [Read "Data Visualisation" by Andy Kirk with us!](https://www.datawrapper.de/blog/datavis-bookclub-andy-kirk-data-visualisation) Datawrapper Blog.
- Kennedy, H., Hill, R. L., Allen, W., & Kirk, A. (2016). [Engaging with (big) data visualizations: Factors that affect engagement and resulting new definitions of effectiveness](https://firstmonday.org/ojs/index.php/fm/article/view/6389). *First Monday*, 21(11). [Full text (White Rose repository)](https://eprints.whiterose.ac.uk/id/eprint/107328/)
- Munzner, T. (2009). [A Nested Model for Visualization Design and Validation](https://www.cs.ubc.ca/labs/imager/tr/2009/NestedModel/NestedModel.pdf). *IEEE Transactions on Visualization and Computer Graphics*, 15(6).
