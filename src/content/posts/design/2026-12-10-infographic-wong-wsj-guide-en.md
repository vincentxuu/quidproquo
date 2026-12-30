---
title: "What Happens When a Chart Guide Gives Rules Without Reasons: Dona Wong's WSJ Guide and Stephen Few's Critique"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, learning-science, agent-skills]
lang: en
series:
  name: "Infographic Design"
  order: 34
tldr: "Dona Wong's The Wall Street Journal Guide to Information Graphics is a 2010 newsroom chart handbook built around dos and don'ts. Stephen Few's review faults it for rarely explaining why, leaving readers with rules that have no exceptions; later learning research and AI skill-writing guidance point the same way: hand over a rule together with its reason, its exceptions, and the strength of its evidence."
description: "A secondhand guide to Dona M. Wong's 2010 The Wall Street Journal Guide to Information Graphics: her interviews and articles, Stephen Few's and other reviewers' assessments of the rule list, the specific disagreements between Wong and Few, and a method for adding why, exceptions, and evidence strength to your own dos and don'ts."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-wong-wsj-guide)

In 2010, W. W. Norton published [The Wall Street Journal Guide to Information Graphics](https://wwnorton.com/books/The-Wall-Street-Journal-Guide-to-Information-Graphics/), subtitled "The Dos and Don'ts of Presenting Data, Facts, and Figures." Its author, [Dona M. Wong](https://donawong.wordpress.com/), had worked as a business graphics editor at The New York Times and became graphics director of The Wall Street Journal in 2001; earlier she had studied with [Edward Tufte](https://www.edwardtufte.com/) at Yale. Wong says the book distills nearly two decades of visual journalism, and that its rules and tips were "road-tested by millions of readers of the Wall Street Journal."

This is not a full-book reading; no authorized full text of the book is online. What follows rests on three kinds of public material: interviews and articles by Wong herself (a [PRINT magazine Q&A](https://www.printmag.com/daily-heller/info-graphics-graphically-defined/), a [Content Science Review Q&A](https://review.content-science.com/data-visualization-qa-with-dona-wong-author-of-the-wall-street-journal-guide-to-information-graphics/), her [CIO Review article](https://bigdata.cioreview.com/cxoinsight/telling-compelling-stories-with-data-nid-11800-cid-15.html), and her website); reviews by Stephen Few, [FlowingData](https://flowingdata.com/2010/02/18/review-the-wall-street-journal-guide-to-information-graphics), [UXPA Magazine](https://uxpamagazine.org/information_graphics), [Communication Arts](https://www.commarts.com/book-reviews/the-wall-street-journal-guide-to-information-graphics), [Elsa Birch](https://www.elsabirch.com/dataviz/bookreview.html), and [Dallas Marks](https://dallasmarks.com/the-wall-street-journal-guide-to-information-graphics/); and the publisher's catalogue entry. Because the full contents and interior pages are not public, this post covers only the book's central claims, what its rule list roughly looks like, and the discussion it sparked, not chapter-by-chapter detail.

After reading, you can do one thing: take the chart checklist you already use, or the design rules you plan to hand to an AI, and add three fields to every rule: why it exists, when it has exceptions, and how strong its evidence is. If you make charts for reports and slides at a Taiwanese company, or teach students to build data projects, the book can serve as a starting point, but not as a universal law; Few's critique is not a reason to skip it, but a guide to how to read it.

## Wong's own account: charts are a grammar you have to learn

In the [PRINT Q&A](https://www.printmag.com/daily-heller/info-graphics-graphically-defined/), Wong says nobody has yet defined a basic grammar of information graphics. People learn to write from the alphabet and spelling before essays; with charts, they install software and start drawing with zero training. She puts it this way:

> A pie chart with 15 slices or a bar chart without a zero baseline is like a misspelled word in the headline.

In the same interview she says the most important thing in an information graphic is "the balance of visual impact and data richness." A purely visual treatment looks good but lacks substance; dumping unfiltered data overwhelms readers. Information graphics have one common goal—communicating the intended message—and she reminds readers that "not all words or data should be replaced by visuals." Later, in her [CIO Review article](https://bigdata.cioreview.com/cxoinsight/telling-compelling-stories-with-data-nid-11800-cid-15.html), she cites a passage from her own book on the three essential elements of good information graphics: rich content, inviting visualization, and sophisticated execution. She also stresses that an information graphic is not a form of self-expression; it always has a targeted audience.

As for why she wrote a rulebook, [Communication Arts's review](https://www.commarts.com/book-reviews/the-wall-street-journal-guide-to-information-graphics) quotes her: "My goal is to give readers the confidence to express themselves in the language of graphics more eloquently. These rules and tips have been road-tested by millions of readers of the Wall Street Journal." In other words, the book's aim is not a new theory; it is to write down the judgments a newsroom makes every day and turn them into a handbook you can look things up in.

## What the rule list looks like: pages of up and down arrows

[FlowingData's review](https://flowingdata.com/2010/02/18/review-the-wall-street-journal-guide-to-information-graphics) describes the book as avoiding deep theory and the history of information graphics, offering instead "page after page of dos and don'ts and really direct statements about what to do and what not to do." About 150 pages are content, roughly half text and half graphics; the examples look like newspaper graphics, mostly time series and bar charts with a little mapping, plus an organizational chart and a timeline, covering axes, proportions, arithmetic, and common pitfalls. [Elsa Birch's review](https://www.elsabirch.com/dataviz/bookreview.html) calls it "incredibly concise and formatted as dos and don'ts," thin and portable, covering tables, basic formulas, and common pitfalls; the trade-off is that it leaves out references, history, and the underlying cognitive science.

The [UXPA Magazine review](https://uxpamagazine.org/information_graphics) describes the whole book as a brief, illustrated "chart-design" workshop. Each example carries an up or down arrow, like a thumbs-up or thumbs-down; [Communication Arts](https://www.commarts.com/book-reviews/the-wall-street-journal-guide-to-information-graphics) says Chapter 1, "The Basics," gives font and color guidelines and a charting workflow running from research through editing and plotting to review. The UXPA review quotes a few rules from the book: place the largest slice of a pie chart at 12 o'clock on the right to emphasize it; do not set scale numbers in bold; do not angle type to fit it along the bottom or sides of a chart.

Wong says these rules come from newsroom practice. How did a practitioner read them? [Stephen Few's review](http://www.perceptualedge.com/blog?p=707) quotes several rules from the book and writes his reaction beside each. Few is the author and teacher behind Show Me the Numbers; his review appeared in February 2010. Here are the rules he quotes, with his responses:

| Rule from the book (quoted by Few; page numbers are his) | Few's reaction |
|---|---|
| "Do not plot more than four lines on a simple [line] chart." (p. 54) | "Rule of thumb with many exceptions." Whether lines are close in value and how much they vary matters; when a line chart is meant to show overall patterns and exceptions rather than compare individual lines, it can hold far more than four. |
| "Don't use different colors or colors on the opposite side of the color wheel in a multiple-bar chart." (p. 40) | "It depends." Different hues work best for differentiating items, which is what multiple-line or multi-series bar charts usually need. |
| "Choose the y-axis scale so that the height of the fever line occupies roughly two-thirds of the chart area." (p. 51) | "Ineffective rule." He thinks Wong wants the line sloped near 45 degrees, but this does not guarantee it; start the y-axis just below the lowest value and end just above the highest, then adjust the aspect ratio. |
| "A segmented bar chart in general is more effective than a pie chart at showing proportions of a whole." (p. 79) | "Not true." For a single part-to-whole relationship, a segmented bar is never more effective than a pie chart, and in his view neither works as well as a standard bar graph. |
| When shading bars to distinguish series: "The shading of the bars should move from the lightest to the darkest for easy comparison." (p. 67) | "Huh? Why not ever from the darkest to the lightest bars?" |
| When plotting horizontal bars over time, order the most recent data at the bottom and proceed upward (p. 71) | "Don't do this." He recommends never using horizontal bars for time-series data, because people naturally think of time as moving left to right. |

Few also notes that in four different sections Wong recommends giving multiple line graphs different y-axis scales to make them more comparable; he calls that misleading and suggests using the same percentage scale instead, or a richer collection of small graphs. These are Few's judgments, not experimental findings.

## Few's critique: plenty of rules, few reasons

Few's review is titled "What can the Wall Street Journal teach us about information graphics?" It opens by saying the book "has its merits, but unfortunately it has its problems as well." He argues that while the dust jacket calls it "the definitive guide to the graphic presentation of information" and "invaluable ... for students and professionals in all fields," the book is more accurately "a graphical style guide for financial journalism." He even suspects it began as an internal WSJ graphics style guide, lightly revised for publication; that is Few's speculation, not a verified fact.

His central criticism is about how the book teaches:

> She says "Do this and don't do that," but rarely helps her readers understand why.

Then he gives the reason:

> When you tell people what they should and shouldn't do without explaining why, they can at best learn only superficially.

Telling people what to do and not do without explaining why leaves them with surface learning at best. He says he found himself writing "it all depends" and even "not true" in the margins; in his view Wong states emphatically what are at best rules of thumb, which must allow many exceptions.

Few is not wholly negative, though. In the comments under his review he says he agrees with most of Wong's suggestions, which align with best practices, but that she does not explain the principles that make them work. He also says she offers a few unfamiliar guidelines specific to financial infographics that financial journalists may find useful, and that a brief monograph focused on those would have been better. He explicitly says he is not against rules as such, but that "Following a set of rules is not a substitute for understanding."

Other reviewers fill in strengths and limits that Few does not dwell on:

- [FlowingData](https://flowingdata.com/2010/02/18/review-the-wall-street-journal-guide-to-information-graphics) says the book is all about fundamentals, useful for beginners who have to make many charts for reports and presentations, but not for data exploration. It also warns that the bullet-point rules "aren't set in stone": like grammar in grade school, graphs vary case by case, and once you know the basics you learn which rules you can break.
- [UXPA Magazine](https://uxpamagazine.org/information_graphics) recommends the book overall as a practical, brief illustrated workshop, but quibbles with the color section: Wong cites the National Institutes of Health (NIH) saying about one in ten men has some form of color blindness; the reviewer prefers "color-deficient" to "color blind," and her own reading from decades past put the ratio closer to one in twelve.
- [Communication Arts](https://www.commarts.com/book-reviews/the-wall-street-journal-guide-to-information-graphics) says the dos and don'ts alone are worth the price of the book, and quotes Wong on the rules being tested by WSJ readers.
- [Dallas Marks's blog](https://dallasmarks.com/the-wall-street-journal-guide-to-information-graphics/) borrowed the book from a library and found it more of a desktop reference than a tutorial; some advice could not be followed with the tools of the time, and the color section gives no RGB codes. He finds Few's critique "a bit self serving," yet agrees that some concepts are hard to explain in a few words; his conclusion is that visualization professionals are better off with Few or Tufte, while business users can use this book as a handy quick reference.
- [Elsa Birch](https://www.elsabirch.com/dataviz/bookreview.html) lists it as a "Jump-start" book: concise, easy to flip through, a fine first handbook, but not a source for theory, history, or cognitive science.

## What later evidence adds: explanations are what make learning stick

When Few says rules without reasons teach only superficially, he is drawing on his experience as a teacher and author, not running an experiment on this book. Is there later evidence? One indirect clue comes from learning science. A 2025 meta-analysis (I only read the abstract) pooled studies and found that prompting learners to explain material to themselves during study produced a medium overall improvement in academic performance (g = 0.46; g is the gap between group means divided by a standard deviation). Gains were larger for conceptual and mixed knowledge than for procedural knowledge. These studies measure learners generating their own explanations, not a direct comparison of rules with and without reasons in a book, so they are not a verdict on Wong's book; still, they suggest that prompting people to say why is not a minor teaching style choice but a mechanism that changes learning.

When the rules are handed to an AI agent, the same issue becomes practical. Anthropic's official [skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) tell authors to match specificity to how fragile the task is: when multiple approaches are valid and decisions depend on context, give high-freedom general direction; give low-freedom exact instructions only when operations are fragile and must happen in a fixed sequence. The official skill-creator guide is more direct: "If you find yourself writing ALWAYS or NEVER in all caps ... that's a yellow flag"—explain why. A rule stated as an absolute without a reason strips an agent of the basis for judging an unanticipated chart; the model can only follow the literal words or guess at an explanation. That is what "rules need reasons" means in the skill-building context: the reason is not decoration, it is the part that lets a rule work correctly in a new situation.

## Is the book still worth reading today?

Yes, depending on who you are and what you want. If you are early in your career and have to make charts in Excel or slides for reports, this thin handbook quickly gives you a checklist: what to watch for in bars, lines, and pies, which decorations work against you, and how to keep color from confusing readers. Its rules come from a newsroom doing graphics under deadline, closer to "I need this chart tomorrow" than most design books. If you already know visualization and want theory, primary research, or guidance for exploratory analysis, the book will not help much; read it as a 2010 newsroom working manual, not a universal textbook.

Keep the context of Few's criticism in mind too: he is arguing from his own teaching position. Put his review next to [FlowingData](https://flowingdata.com/2010/02/18/review-the-wall-street-journal-guide-to-information-graphics)'s recommendation: a good starter checklist helps you avoid common mistakes, but real growth comes from understanding how readers see a chart and when a rule can be broken. On color specifically, compare Wong's advice with this series's pieces on [five color decisions](/posts/design/2026-12-10-infographic-color-decisions-en), [pies and 3D area distortion](/posts/design/2026-12-10-infographic-pie-3d-area-en), and [making the point stand out](/posts/design/2026-12-10-infographic-focus-over-declutter-en); that makes it easier to tell which rules are hard perceptual limits and which were newsroom habits of the time.

## A rule needs reasons and exceptions, not just a list

This series keeps asking whether a design rule is an experimental finding, an industry consensus, or an author's claim. Wong's rule list magnifies that question. Some rules are hard perceptual limits—bars need a zero baseline, 3D perspective distorts area, red/green or blue/yellow with similar lightness can be unreadable for color-deficient viewers—because the reason is how readers perceive the chart, and breaking the rule makes them read it wrong. Others are rules of thumb—no more than four lines, light-to-dark bars, a line occupying two-thirds of the chart height—and no single mechanism guarantees the result; it varies with the data and the purpose.

What makes Few's critique persuasive is that he asks why for each rule rather than simply rejecting them. Asking why turns up rules that are "not true," rules that "depend," and rules of thumb "with many exceptions." A book that states only conclusions leaves readers unable to tell these three apart, and unable to decide what to do in a new situation. Adding a reason is really adding the rule's scope and evidence level; that is why our own [four kinds of design judgment](/posts/design/2026-12-10-infographic-four-kinds-of-judgment-en) piece argues against treating every rule as a hard rule. For a fuller comparison of which newsroom rules have experimental support, see [which newsroom rules have evidence](/posts/design/2026-12-10-infographic-newsroom-rules-evidence-en).

## What you can do tonight: add three columns to every rule

Take the chart checklist you use now, or pick three rules from the table above, and make a four-column table:

| Rule | Why (where readers misread or get confused) | When it can be broken (exception) | Strength of evidence (experiment / consensus / rule of thumb / unknown) |
|---|---|---|---|
| Don't use 3D pies | Perspective distorts area, so readers cannot compare proportions | Almost never; this is a perceptual limit | Perceptual principle + industry consensus |
| No more than four lines in a line chart | Close lines tangle and make individual series hard to follow | When showing overall trends and the lines separate clearly | Rule of thumb; Few lists it as full of exceptions |
| Start bars at zero | Length must be proportional to value | Ratios and logarithmic axes are different cases | Supported by experiments and industry consensus |

If you cannot fill in the "why" cell, mark it "unknown" and treat the rule as a reminder, not a hard rule. If the "exception" cell is empty, go find a counterexample chart, or check whether Few's review shows one. Finally, if you are handing rules to an AI, rewrite them in this sentence pattern: **"When [situation], do [action], because [reason]; if [exception], you may [alternative]."** For example, turn "no more than four lines in a line chart" into: "When comparing individual series, more than four lines usually crowd one another; first consider keeping only the key lines, fading the rest, or splitting the chart. If you are only showing an overall trend and the lines separate clearly, you can draw more." Some rules deserve to be hard stops; others should be reminders. Writing out the reason is how both readers and agents can tell which is which.

## References

- [The Wall Street Journal Guide to Information Graphics — W. W. Norton official book page](https://wwnorton.com/books/The-Wall-Street-Journal-Guide-to-Information-Graphics/)
- [Dona Wong's website](https://donawong.wordpress.com/)
- [Steven Heller, "Info Graphics Graphically Defined" — PRINT Magazine (2010-03-11)](https://www.printmag.com/daily-heller/info-graphics-graphically-defined/)
- ["Data Visualization Q&A with Dona Wong" — Content Science Review](https://review.content-science.com/data-visualization-qa-with-dona-wong-author-of-the-wall-street-journal-guide-to-information-graphics/)
- [Dona Wong, "Telling Compelling Stories with Data" — CIO Review](https://bigdata.cioreview.com/cxoinsight/telling-compelling-stories-with-data-nid-11800-cid-15.html)
- [Stephen Few, "What can the Wall Street Journal teach us about information graphics?" — Visual Business Intelligence (2010-02-22)](http://www.perceptualedge.com/blog?p=707)
- [Nathan Yau, "Review: The Wall Street Journal Guide to Information Graphics" — FlowingData (2010-02-18)](https://flowingdata.com/2010/02/18/review-the-wall-street-journal-guide-to-information-graphics)
- ["Book Review: Do's and Don'ts of Information Graphics" — UXPA Magazine](https://uxpamagazine.org/information_graphics)
- [Linda Cooper Bowen, "The Wall Street Journal Guide to Information Graphics" — Communication Arts](https://www.commarts.com/book-reviews/the-wall-street-journal-guide-to-information-graphics)
- ["Guide to Information Graphics" — Elsa Birch, Data Viz Book Reviews](https://www.elsabirch.com/dataviz/bookreview.html)
- ["The Wall Street Journal Guide to Information Graphics" — Dallas Marks](https://dallasmarks.com/the-wall-street-journal-guide-to-information-graphics/)
- ["Enhancing Academic Performance Through Self-Explanation in Digital Learning Environments (DLEs): A Three-Level Meta-Analysis" — Educational Psychology Review (2025)](https://doi.org/10.1007/s10648-025-10001-x)
- [Claude Docs, "Skill authoring best practices"](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
- [anthropics/skills: skill-creator/SKILL.md](https://github.com/anthropics/skills/tree/main/skills/skill-creator)
