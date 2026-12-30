---
title: "From Dataset to Finished Chart: Yau's Visualize This, 2nd Edition — Tool Choices, the 2024 Rewrite, and What You Can Hand to an Agent"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, workflow, agent-skills]
lang: en
series:
  name: "Infographic Design"
  order: 105
tldr: "The second edition of Visualize This (Wiley, 2024) teaches a data-first workflow: ask questions of the data and check it first, then choose the chart from purpose, audience, and device. Yau mixes R, Python, Illustrator, web tools, and point-and-click apps; there is no single best tool. The 2024 edition replaces outdated tools such as Flash and reworks every example to include mobile layouts. You can hand data checks, exploratory charts, and layout drafts to an agent, but the question, the trade-offs, and the final call stay with you."
description: "A reading guide to Nathan Yau's Visualize This, 2nd Edition (Wiley, 2024). This piece has not read the whole book; it draws on Wiley's official Chapter 1 excerpt, the book's official site, Yau's FlowingData posts and interviews, the publisher's description, and reviews to cover the data-first workflow, the mixed toolset, the changes from the 2011 edition, Yau's pushback against rule checklists, and a table for splitting the workflow between you and an agent."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-yau-visualize-this)

[Nathan Yau](https://flowingdata.com/about-nathan/) holds a PhD in statistics with a focus on visualization for presenting data to non-professionals. He has run the blog [FlowingData](https://flowingdata.com/) since 2007, analyzing data and making charts, and he once interned for a summer on *The New York Times* graphics desk. In 2011, Wiley published his *[Visualize This: The FlowingData Guide to Design, Visualization, and Statistics](https://www.wiley.com/en-us/Visualize+This:+The+FlowingData+Guide+to+Design,+Visualization,+and+Statistics,+2nd+Edition-p-9781394214860)*, a how-to guide he wrote in 2010 as a graduate student, for the version of himself who needed it. In May 2024 he released a rewritten second edition (Wiley, 384 pages). The premise is simple: walk the reader through turning a real dataset into a finished, publishable graphic, step by step.

This piece has not read the whole book. The only public text I read in full was Wiley's official Chapter 1 sample and the table of contents and introduction in the publisher's preview PDF. The rest comes from the [book's official website](https://book.flowingdata.com/), Yau's FlowingData posts about the new edition and his older posts, interviews with PolicyViz and Storybench, the publisher's description, and public reviews by Alberto Cairo, Alexander Loth, and several reviewers of the 2011 edition. So this guide covers the book's core argument, the workflow that is publicly visible, and the discussion around it; it does not go through the examples and code in Chapters 2 through 9.

By the end you can do two things. First, pick a toolset for a dataset you already have and run it through the steps: ask questions of the data, clean and check it, explore, choose a chart and design it, then publish. Second, split each step into what you can hand to an agent and what you have to decide yourself. The table near the end is ready to copy.

## What Yau sets out to show: a question about the data comes before the chart

The official site states the starting point plainly. There is a template-like approach that says you can plug a dataset into software, make a series of mechanical decisions based on data type, and get great charts; "[this almost never works how you want it to](https://book.flowingdata.com/)." The book runs the other way: start with the data, ask questions about it, learn about it, then make worthwhile charts. Wiley's description uses the same term, calling it a "data-first approach": the data does not speak for itself, and graphics provide little value unless they are built on a firm understanding of the data behind them.

That stance did not start with the second edition. Before the 2011 edition came out, Yau wrote on FlowingData:

> You don't find a tool, and then go look for data that you can plug in. It's the other way around. You get your data, decide what you initially want to know about it, and then pick the tool that's right for the job.
> —Yau, "[Visualize This: Preview](https://flowingdata.com/2011/06/17/visualize-this-preview/)" (2011)

In the introduction to the second edition, he describes his own method as a loop: answer questions with data, visualize the answers, ask more questions, and repeat until there are no more questions. In the same passage he offers a caveat: this is how he visualizes data, and "it isn't the only way to do things." After working through the book, readers should know the mechanics, refine the process for their own needs, and form their own opinions about what makes visualization great. That sentence sets the kind of book this is: a hands-on guide, not a systematic research review and not a manual to follow literally.

## Walk through the public Chapter 1

Chapter 1, "Telling Stories with Data," is published in full in Wiley's official sample, 20 pages, in four parts: More than Numbers, Ask Questions About the Data, Design, and Wrapping Up. Those 20 pages are a miniature of the whole book.

**What kind of story a chart tells.** Yau sorts visualization he enjoys into several kinds: statistically informative, entertaining, emotional, and compelling (doing more than one at once). The examples run from a remake of the 1874 US Census Bureau's Statistical Atlas, a road trip routed through breweries, and a HappyDB chart built from a hundred thousand happy moments to Hans Rosling's animated bubbles. His point is that visualization is more than a search for the most efficient or perceptually accurate answer. If that were all we wanted, he writes, we would mostly use bar charts, or better yet, skip the visualization and show a table for full accuracy. He is exaggerating, he admits, but not by much, and that is not the only path he wants to take.

**Ask questions of the data.** He splits questioning into three areas:

- **Verification**: does the sample represent the full population? Why are there so many gaps, and do they matter? Are outliers measurement errors or true standouts? Is the data reliable? Did you make a calculation error? Does the data hold up against your expectations? He writes that "numbers don't always mean truth": data is subjective in how it is collected, who collects it, and what is collected.
- **Exploration**: start from everyday curiosity, such as how people earn an income, whether you are old, or whether it is too late for a career change. Ask questions more specific than "What is the mean?": How did things change over time? How are these things related? What makes one group different from or similar to another? What is most common or most rare? What stands out? Is this normal?
- **Communication**: Who is the audience? What do you want to highlight? Which details have to be explained, and which can be summarized quickly? What is the purpose of the chart?

The sample includes a direct rebuttal to "let the data speak":

> Some might tell you to just let the data speak, as if you could plug a dataset into your favorite charting software and a magical, visual tale comes out. If that were the case, we could end the book here, but as of this writing, there's still more to the process.
> —*Visualize This*, 2nd ed., Chapter 1 (Wiley's official sample)

**Design exists to show readers where to look.** The later part of Chapter 1 breaks design into purpose, audience, devices, clarity and insight, and trade-offs. He first clears up a common misconception: some people treat design in visualization as merely making charts look pretty. Anyone who says that, he writes, either does not know what they are talking about or has a very narrow view of visualization. A good-looking chart is a sign that someone cared enough about the data to make it look good. Design shows readers where to look, and at its best it lets them understand and appreciate a dataset as well as you do, without the hours of analysis.

He uses several contrasts. The same American Time Use Survey data can become a summary of when people sleep, work, and eat, or an animation simulating a day in the lives of 1,000 individuals; different purposes lead to different designs. The same dataset can serve an overview or a detail view; the reader may be in the back row of an auditorium, scrolling social media on a phone, reading a report for their boss, or be you analyzing it yourself. Devices are a design condition too: in the second edition he writes that before publishing he usually makes at least two versions of a chart and tests different sizes in the browser.

On choosing a chart, he notes that FlowingData lists more than 60 chart types, yet filtering rarely leaves a single option. The goal is to show patterns honestly and without confusion: use geometries and colors correctly, explain encodings your audience may not know, and label charts to give context to the numbers. The closing sentence of Chapter 1 sums up the whole workflow: start with a question, explore the data with a critical eye, and work out the purpose of the graphic and who it is for.

### The nine-chapter skeleton: organized by data type and purpose

The official table of contents lists nine chapters: Telling Stories with Data, Choosing Tools to Visualize Data, Handling Data, Visualizing Time, Visualizing Categories, Visualizing Relationships, Visualizing Space, Analyzing Data Visually, and Designing with Purpose. Chapter 2's sections are Mixed Toolbox, Point-and-Click Visualization, Programming, Mapping, Illustration, Small Visualization Tools, Pencil and Paper, and Survey Your Options. Chapter 3 runs from finding, collecting, loading, formatting, and processing data to filtering and aggregating sampled data. Chapter 8 covers visual analysis (overviews, exploring details, drawing conclusions), and Chapter 9 covers designing with purpose.

The chapters are organized by data type and by what you want to see, not by tool. Reviewers of the 2011 edition noticed the same choice: examples cluster around data problems such as time, categories, relationships, and space, and the same kind of data can be handled with different tools. I have not read the body or code of Chapters 2 through 9, so the summary above goes only as far as the official contents, Chapter 1, and the reviews support. The data and code live at [book.flowingdata.com/vt2](https://book.flowingdata.com/vt2).

## How to choose tools: a mixed toolbox, not one to rule them all

The official site's "Building a Toolset" section notes that people love arguing over which tool is best: which programming language, which charting suite, which visualization method. Yau's answer is direct: go with the tool that is best for your situation. That may mean several tools, or one tool that does everything. He uses a mix of R, Python, Illustrator, and web development tools, which works best for him, while other practitioners may use a different combination that works best for them.

A 2024 interview makes the division of labor more concrete. When PolicyViz host Jon Schwabish asked how he gets from data to chart, Yau said interactivity is "always way on the tail end of my process"; he does not start there. He first analyzes and explores in R, his "thinking language." Once he finds something worth presenting, he decides whether interaction or animation will make it easier to understand; only then does he clean and format the data for JavaScript, CSS, and HTML. For static graphics, he often draws the base in R and moves to Illustrator to adjust color, type, labels, and layout, because he wants to see exactly what it will look like and export it in different formats.

The 2nd edition's tool list, according to Yau's publication-day post, includes point-and-click tools Datawrapper and RAWGraphs, Adobe Illustrator, and R, Python, and HTML/CSS/JavaScript. Wiley's description says the edition has major updates for the latest R packages, Python libraries, JavaScript libraries, illustration software, and point-and-click applications. Here is a summary:

| Tool | How the book and author frame it | A reasonable place to start if... |
|---|---|---|
| Point-and-click tools (Datawrapper, RAWGraphs) | New entry points in the 2nd edition, under Point-and-Click Visualization; you can make charts without writing code first | You want to see a finished chart early and figure out what you need |
| R, Python | Cleaning, analysis, exploration, and base charts; Yau calls R his thinking language, and the 2nd edition updates packages and examples | Your data is large, or you need to rerun and compare patterns |
| Adobe Illustrator | Final polish: labels, type, color, layout, and export. Reviewer Alexander Loth notes its cost and learning curve and mentions Inkscape as an alternative | The chart is going to print, or you care about fine layout details |
| Web (HTML/CSS/JavaScript) | Interactivity and animation; Yau puts it at the end of the process, and static and interactive are two different paths | You are building an interactive or animated piece |
| Small tools and pencil and paper | The contents list two sections, Small Visualization Tools and Pencil and Paper; I did not read those sections | You want low-cost ideation or hand sketches first |

Yau does not tell readers they must use any one tool. In a 2020 Storybench interview he said he prefers a more tool-agnostic approach rather than sticking with one tool all the time. In the same interview he said that when a tool no longer lets him do everything he wants, he finds another to supplement it, and the toolbox grows. In practice, a lower-effort way to read the book is to pick one main line first, such as "R or Python for analysis and base charts, plus one tool for polish," and keep the rest as backup.

Tools fade, and the book itself is an example. The first edition spent almost a full chapter on Flash and ActionScript and used Protovis, a predecessor to D3, for web interactivity; more than a decade later both are gone from the mainstream, so the second edition switched to today's R, Python, and JavaScript ecosystem plus point-and-click tools. The 2011 reviewer Robert Kosara also criticized the book's breadth: readers without a computing background would struggle when every chapter used a different tool, and at the time the author barely mentioned commercial tools such as Tableau. The second edition adds point-and-click tools such as Datawrapper and RAWGraphs, giving readers who do not want to start with code another way in. Yet the book still spans programming, illustration, and web work, so readers still have to choose a path.

## What changed in the 2024 second edition

In his publication-day post, Yau writes: "This is a different book from the original." New software, new examples, and new methods come from another decade and a half of analyzing data and making charts, plus changes in the field. On PolicyViz he said he originally meant to do "a very simple update," but ended up changing all the examples and rewriting almost all the copy; it became "basically a brand new book." What survived is the root of the process he developed in 2011. Alberto Cairo's newsletter calls the second edition "a different beast": the examples, the software, the code, everything has changed, and it is a more cohesive book both tonally and thematically. What has not changed, Cairo says, is Yau's friendly voice, like sitting next to an experienced designer while he works at his computer. Wiley calls it a "completely updated, full-color second edition."

The changes fall into a few groups:

- **An entirely new tool set.** Flash/ActionScript and Protovis are gone. The second edition brings in Datawrapper and RAWGraphs, keeps Adobe Illustrator, R, Python, and HTML/CSS/JavaScript, and updates the packages and software examples. Data visualization designer Jan Willem Tulp came on as technical editor to make sure the examples actually worked.
- **A shift of emphasis toward communication.** In the introduction, Yau recalls that when he wrote the first edition more than a decade earlier, visualization in practice was in a different place: tools were different (like Flash), people followed stricter design guidance (like ratios between data and ink), the purpose was narrower (analysis and quantitative insights only), and organizations were still figuring out what data to make public. His first edition was written as an exploration handbook; the second focuses on "making charts to communicate" and offers "all new examples, explanations, and guidance."
- **Every example redone.** The official site says the second edition introduces new tools, datasets, methods, resources, and examples. Chapter 1 alone shows a remake of the 1874 Statistical Atlas, one life-expectancy dataset drawn 25 different ways, the same time-use data as both a summary chart and an animation, and desktop and mobile versions of a social media usage chart.
- **Devices and mobile enter the design.** Yau said that when he wrote the first edition they did not have to think about mobile; now he talks about designing for mobile. Chapter 1's "Devices" section says he makes at least two versions of a chart before publishing and tests different sizes in the browser. The contents also add a chapter on "Analyzing Data Visually," from overviews to exploring details to drawing conclusions.
- **Chapter order and titles adjusted.** The first edition ran Telling Stories, Handling Data, Choosing Tools, Visualizing Patterns over Time, Proportions, Relationships, Spotting Differences, Spatial Relationships, Designing with a Purpose. The second moves Choosing Tools ahead of Handling Data, reworks the data chapters into four—Visualizing Time, Categories, Relationships, and Space—and ends with Analyzing Data Visually and Designing with Purpose. The structure is similar, but the sequence and slicing changed.

There is one practical difference for readers here: the first edition had a Simplified Chinese translation, 《鲜活的数据：数据可视化指南》 (trans. 向怡宁, People's Posts and Telecommunications Press, 2012), while no Chinese translation of the second edition turned up in my checks (December 2026). Asked which edition to buy, Yau was blunt on the podcast: do not get the first edition, get the second, because the tools are different and the second edition is much more useful.

## The pushback against the rule school: a checklist is a starting point, not a stamp

Yau's attitude toward rules in the second edition deserves its own look. In his 2024 publication-day post he recalls the climate in 2010: "If a chart didn't tick certain boxes off a list, many dismissed it as garbage. Not very nice." The introduction likewise says that more than a decade ago people tended to follow stricter design guidance, such as ratios between data and ink, and the purpose of visualization was narrower.

Chapter 1's "Trade-offs" section states the position plainly:

> A lot of visualization design advice would have you believe that there is a fixed set of rules that every chart should follow. Some people act as if there is a checklist, and the visualization is classified as unsuccessful or misleading if there are any missing boxes. However, in practice, professionals don't work through a checklist or pontificate about the placement of every single element on a chart... The goal isn't to follow a certain set of magical rules. The goal is to make the best thing you can with what you have.
> —*Visualize This*, 2nd ed., Chapter 1 (Wiley's official sample)

He then lists the constraints: the right data to answer the original question may not be available, an idea may not be feasible on the current platform or in the time available, or the team may lack the skill to understand the data in a particular way. Every chart involves trade-offs, and the professional move is to make the best thing you can within the limits. In the interview he also remembers that meetings at *The New York Times* graphics desk were not about checking off rules one by one but about discussing what was best, given the technology, people, and data on hand.

Yau is not against rules as such. In 2010 he wrote "[7 Basic Rules for Making Charts and Graphs](https://flowingdata.com/2010/07/22/7-basic-rules-for-making-charts-and-graphs/)": check the data, explain encodings, label axes, include units, keep geometry in check (size circles by area, not diameter), include your sources, and consider your audience. The post opens by saying there is wiggle room with all of them and that they are more of a framework than a hard set of rules; it closes by saying all of them can be broken in specific cases. The second edition's "Clarity and Insight" section still asks for correct geometries and colors, explained encodings, and labeled charts that give numbers context. The difference is placement: rules sit at the end as a check, not at the front as a chart-selection program.

This lines up with the evidence the series has gathered elsewhere. Some newsroom rules have experimental support, such as bars starting at zero, direct labeling, and gray emphasis; others depend on context, such as legends and frames. See "[Which Newsroom Chart Rules Have Evidence](/posts/design/2026-12-10-infographic-newsroom-rules-evidence-en)" and "[Make the Point Pop Out: Focus Beats Decluttering](/posts/design/2026-12-10-infographic-focus-over-declutter-en)". Yau's pushback reads more like a reminder: rules are a floor for beginners and a debugging checklist for veterans. Design decisions grow out of the question, the data, the audience, and the constraints.

## What reviewers saw, and what research adds

- **How it is written: first person, example-driven, full of figures.** Previewing the 2011 edition, Yau said there are pictures on just about every page, and it is all in color. In a 2011 Simply Statistics interview he said he wrote the book he wished he had in his early days: plenty of books describe what makes good graphics, few say how to actually go about doing it. The 2011 storytelling with data review calls the book first-person and accessible, with public datasets and links so readers can follow along. In 2024 Cairo says the feeling of sitting next to a seasoned designer sharing dozens of tips and tricks has not changed.
- **A practical guide, not a theory book.** Andy Kirk's 2011 Visualising Data review says the book leans practical more than theoretical, "less about the why and more about the what, how and when," and suits readers willing to pick up programming. Graphic Sociology's 2012 review describes the repeated pipeline: start in R or Python to find patterns, then tidy and annotate in Illustrator. It also notes Yau's remark that getting data into shape often takes more than half his time, though the book does not dwell on the tedium of cleaning.
- **Criticism centers on breadth and trade-offs.** Robert Kosara's accompanying notes to his *Science* review say the book is straightforward and complete, focused on presentation and storytelling rather than analysis, but its extreme breadth makes it hard for someone without a computing background to get enough from each tool when every chapter uses a different one; he was also disappointed that Yau effectively dismissed tools like Tableau. Graphic Sociology wished the book spent more time generating different types of graphics from the same data. Alexander Loth's 2024 review calls the second edition essential reading for data professionals, while warning that Illustrator's cost and learning curve may be daunting and that readers wanting deeper walkthroughs from raw data to final graphics may find the examples don't go far enough, since that would make the book much thicker and shift its focus.

As for what later research revised, one thing needs saying first: this is a hands-on guide, with no controlled experiments and no claim that following its workflow guarantees a better chart. What can be checked are individual practices. In design research, Bigelow et al. (2014) observed 15 designers and saw many sketch from imagined data first, then get stuck or redo the work when real data arrives; that supports Yau's repeated instruction to explore and question the data first. The site's guide to "[How Data Sketches Takes a Chart from Data to Finished Piece](/posts/design/2026-12-10-infographic-data-sketches-en)" summarizes that study and later sketch research. On rules, the strength of evidence varies by rule; Yau's trade-off argument is a practitioner's observation of how work actually gets done, not a license to ignore every rule. As for tools, new AI tools and agent workflows have appeared since 2024, and this 2024 book does not cover them; it is about a person making charts by hand.

## Is the book still worth reading today?

On PolicyViz, Yau describes the book as for people who know what visualization is but do not know how to do it. Today it still suits three kinds of readers: newcomers who want a complete path from data to finished chart, people who analyze data in code and want to pick up design and communication, and readers curious about how an experienced practitioner chooses between tools and trade-offs. It is not a statistics textbook or a design theory book; readers seeking statistical depth or one tool to use forever may find it a poor fit. Alexander Loth also notes that if you are not printing or fussing over fine layout, you do not have to use Illustrator just because the book does.

The edition advice is simple: read the second edition, not the first. The second edition is in English only (as of December 2026, I found no Chinese translation); Wiley lists it as May 2024, 384 pages. The first edition has a Simplified Chinese translation, 《鲜活的数据：数据可视化指南》, but its tools and examples are dated. Before buying, read Wiley's free Chapter 1 sample to see whether the step-by-step, first-person style suits you; the official site also says you can read the book cover to cover or jump to the chapter matching your data type. The book has nothing on AI or agents; the delegation table below is my attempt to map its workflow onto today's tools, not a claim by Yau.

## What it adds to the series' question: beyond rules, there is a process

The series keeps asking how a good graphic gets made, which rules have evidence, and which are consensus or author opinion. Yau's book fills the stretch between knowing rules and finishing a chart. Earlier posts covered "[Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)" and "[Set the Scenario and Purpose Before Touching Data](/posts/design/2026-12-10-infographic-kirk-dataviz-handbook-en)". Yau answers the same question from the other direction: the form is not looked up from a data-type table. It emerges layer by layer from questions about the data, who will see the chart, on what device, and what the current constraints are.

For anyone writing an agent skill, the most useful thing in this book is its order. Rules can become a checklist at the output end. The process steps—what question to ask, whether that outlier is real or an error, which detail to sacrifice for this purpose, who should notice what at first glance—are where a person has to decide. The series' post on "[Split Design Judgment into Four Kinds](/posts/design/2026-12-10-infographic-four-kinds-of-judgment-en)" marks those kinds of judgment; Yau's workflow shows where each one lands.

## Splitting the workflow with an agent: what to hand over and what to keep

The table below maps Yau's publicly visible workflow onto an agent division of labor; it is not the book's claim. The book does not discuss AI, and its tools are meant for people to operate. Still, following its steps shows what can be batched, compared, and rerun, and what can only be decided by a person.

| Step | What Yau does (public material) | Hand to an agent | Keep for yourself |
|---|---|---|---|
| 1. Ask and set purpose | Start from everyday curiosity; ask questions of the data, then decide what to communicate and to whom (Chapter 1, Exploration / Communication) | Draft candidate questions from the columns and data dictionary, flagging which ones need outside data | Choose one question worth answering; decide who the reader is and what the chart should let them do |
| 2. Check the data | Check whether the sample represents the population, gaps, whether outliers are errors or real, and calculation errors (Chapter 1, Verification) | Script missing values, duplicates, ranges, and group counts; list anomalous rows and a data-quality summary | Judge whether an outlier is a real feature or an error, whether data is comparable, and whether to use it |
| 3. Explore | Quick, unpolished exploratory charts; in R, keep drawing and asking the next question to see what patterns appear | Produce batches of exploratory charts and slices; list candidate patterns and counterexamples | Read the charts and decide which finding is worth chasing and which is an artifact or already known |
| 4. Choose form and draft | One dataset has many forms; purpose, audience, and device decide | List 3–5 candidate forms and drafts with their trade-offs | Pick one for the purpose and say why the others are cut |
| 5. Make and design | Build the base in code or a tool; design directs attention; make desktop and mobile versions | Write code, layouts, and two-size versions; produce first-pass annotations and alt text | Set the emphasis, annotation wording, palette, and what details to drop; check on real devices |
| 6. Check and publish | Run basic checks such as geometry, labels, units, sources, and audience (Yau's seven rules from 2010) | Run the checklist, reconcile chart numbers with the source data, check links and accessibility | Do a final read, confirm with the source, and decide whether and how to publish and respond to readers |

One principle sums up the handoff: give away what can be rerun, compared, and turned into options; keep what defines the question, judges truth, and decides trade-offs. This matches the series' lessons on "[What Goes Wrong with AI-Made Infographics](/posts/design/2026-12-10-infographic-ai-infographic-errors-en)" and on "[Diverge, Then Converge](/posts/design/2026-12-10-infographic-diverge-then-converge-en)": code can run many rounds for you, but picking and deciding should stay human.

## One thing you can do tonight

Pick a dataset you already have; you do not need a new project. Then do this once:

1. On paper or in a note, write one question and one reader. For example: "Help a colleague who has never seen this data see in one minute which two months dropped the most."
2. Give the data to an agent and ask only for checks, not charts yet. Try: "Check this CSV for missing values, duplicates, outliers, units, and date range. List the rows you suspect are data-entry errors. Do not make charts yet."
3. After the checks, ask the agent for three exploratory charts from the same data, or make them yourself in R or Python. Pick one finding and write it as one sentence.
4. Choose a tool for the final chart. If it will be interactive, follow Yau's order: get the static chart working before moving to JavaScript. If it needs layout polish, produce the base in code and move to Illustrator or a similar vector tool for annotations and type.
5. Before publishing, run the seven rules from 2010, make desktop and mobile versions, and show it to one person. Ask what they noticed first.
6. Finally, write three lines in your notes for "what I handed to the agent" and three for "what I decided myself"; next time you make a similar chart, reuse them.

## References

- [Visualize This: The FlowingData Guide to Design, Visualization, and Statistics, 2nd Edition — Wiley](https://www.wiley.com/en-us/Visualize+This:+The+FlowingData+Guide+to+Design,+Visualization,+and+Statistics,+2nd+Edition-p-9781394214860)
- [Visualize This, Second Edition — official book site](https://book.flowingdata.com/)
- [Visualize This, 2nd edition, Chapter 1 excerpt (Wiley official PDF)](https://media.wiley.com/product_data/excerpt/63/13942148/1394214863-8.pdf)
- [Visualize This, 2nd edition preview: introduction and contents (e-bookshelf PDF)](https://content.e-bookshelf.de/media/reading/L-23986341-745964033d.pdf)
- [Visualize This: Publication Day, Fourteen Years Later — FlowingData (2024-05-29)](https://flowingdata.com/2024/05/29/visualize-this-publication-day-fourteen-years-later)
- [Visualize This, Second Edition: Updating a Visualization Guide for My Past Self — FlowingData (2024-04-12)](https://flowingdata.com/2024/04/12/visualize-this-second-edition-updating-a-visualization-guide-for-my-past-self)
- [Visualize This (2nd ed.): Finding the Best Visualization Tools — FlowingData (2024-05-17)](https://flowingdata.com/2024/05/17/visualize-this-2nd-ed-finding-the-best-visualization-tools)
- [Visualize This: Preview — FlowingData (2011-06-17)](https://flowingdata.com/2011/06/17/visualize-this-preview/)
- [Visualize This: Brainstorming Book Ideas — FlowingData (2011-06-03)](https://flowingdata.com/2011/06/03/visualize-this-brainstorming-book-ideas/)
- [7 Basic Rules for Making Charts and Graphs — FlowingData (2010-07-22)](https://flowingdata.com/2010/07/22/7-basic-rules-for-making-charts-and-graphs/)
- [Visualize This, 1st edition book page — FlowingData](https://flowingdata.com/visualize-this/)
- [Episode #262: Nathan Yau — PolicyViz Podcast (2024-05-29, with transcript)](https://policyviz.com/podcast/episode-262-nathan-yau/)
- [How FlowingData's Nathan Yau thinks about data stories — Storybench (2020-08-17)](https://www.storybench.org/how-flowingdatas-nathan-yau-thinks-about-data-stories)
- [Interview with Nathan Yau of FlowingData — Simply Statistics (2011-12-16)](https://simplystatistics.org/posts/2011-12-16-interview-with-nathan-yau-of-flowingdata/)
- [Nathan Yau's friendly voice — The Art of Insight (Alberto Cairo, 2024-05-29)](https://theartofinsight.substack.com/p/nathan-yaus-friendly-voice)
- [#datamustread: Visualize This, 2nd Edition — Alexander Loth (2024-06-01)](https://alexloth.com/datamustread-visualize-this-the-flowingdata-guide-to-design-visualization-and-statistics-2nd-edition-by-nathan-yau/)
- [Book review – Visualize This, by Nathan Yau — Visualising Data (2011-08-02)](https://visualisingdata.com/2011/08/book-review-visualize-this-by-nathan-yau/)
- [My review of Visualize This and Visual Complexity for Science magazine — eagereyes (2012-01-05)](https://eagereyes.org/blog/2012/review-visualize-visual-complexity-science-magazine)
- [visualize this — storytelling with data (2011-09)](https://www.storytellingwithdata.com/blog/2011/09/visualize-this)
- [Visualize This | book review — Graphic Sociology (2012-11-08)](https://thesocietypages.org/graphicsociology/2012/11/08/visualize-this-book-review/)
- [《鲜活的数据：数据可视化指南》— Douban (Simplified Chinese 1st edition, trans. 向怡宁, People's Posts and Telecommunications Press, 2012; in Chinese)](https://book.douban.com/subject/19952397/)
