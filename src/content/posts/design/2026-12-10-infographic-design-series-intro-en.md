---
title: "Infographic Design: Series Overview"
date: 2026-12-10
category: design
type: guide
tags: [infographic, visualization, series, intro]
lang: en
description: "Overview of the Infographic Design series: the six-step process for making a graphic (set the goal, choose the form, pick the focus, write the text, cut, check), where each of the eight parts sits in that process, how to read the five kinds of articles, the three evidence labels, four reading paths, and the biases in this body of research."
tldr: "Before making a graphic, decide whether it needs to be clicked, remembered, or understood, then choose the form, pick the focus, write the text, cut, and check, in that order; the three goals need different graphics and different checks. The most consistent findings: appeal and understanding are measured separately; classic rules mostly come with conditions; focusing works better than decluttering; health infographics in randomized trials mostly did not beat text; and when AI makes a graphic, data and text should stay in the code layer. Almost all the evidence comes from English-speaking readers, and there is no direct research on Chinese chart labels."
series:
  name: "Infographic Design"
  order: 0
draft: false
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-design-series-intro)

The Infographic Design series has 113 articles on turning numbers and concepts into graphics readers can understand: data charts, explainer cards, concept diagrams, and frames in explainer videos, with every rule marked by how much evidence stands behind it. The first seven parts are for people who make graphics themselves; the eighth is for engineers who want AI to make them. This overview lays out the process, what each part covers, and where to start.

## One dataset, three different graphics

Say you have one dataset: a new AI model's scores on five benchmarks, next to the scores of three competing models. You need to turn it into a graphic.

Don't open the tool yet. This dataset can become at least three completely different graphics, depending on what you need it to do:

| Goal | Where the reader sees it | What the graphic looks like | How you know it worked |
|---|---|---|---|
| Clicked | A social feed, phone thumbnail, scrolled past in under a second | One big number plus one conclusion ("No. 1 on coding"), model name, brand color, no axes | Click-through rate, dwell time |
| Remembered | One slide in a deck, the header image of an article, seen for a few seconds | The title is the message; the frame holds one recognizable element, for example the benchmark with the biggest lead, enlarged | The next day, the reader can repeat that conclusion |
| Understood | The body of a technical article, where readers stop and read | A dot plot (each score drawn as one dot) with one row per benchmark, competitors in gray, the new model in one accent color, scores and gaps labeled next to the dots, test conditions noted | Ask "which benchmark does it lose on, and by how much?" and the reader answers correctly |

All three are "good graphics," but none of them does all three jobs. Put the first one in a technical article and readers cannot see where the model loses; put the third one in a feed and nobody stops. Research measures these three things separately too. A large online experiment found that readers [form a stable judgment of whether an infographic looks appealing within the first 500 milliseconds](https://valt.cs.tufts.edu/pdf/harrison2015infographic.pdf). That judgment is driven mainly by colorfulness and visual complexity. Participants saw each graphic for half a second, and the study measured liking, not understanding.

This series starts from that step: before you start, write down the goal of the graphic.

## Six steps to make a graphic

The whole series boils down to six decisions made in order. Each step has a question to answer first:

1. **Set the goal**: does this graphic need to be clicked, remembered, or understood? Where will readers see it, and for how long? (Getting readers to act, such as getting a flu shot, is a fourth goal; the first article covers it too.)
2. **Choose the form**: what judgment does the reader need to make? Read a value, compare sizes, see a trend, spot an outlier, or understand a mechanism? Which form suits that judgment best? Or should it not be a graphic at all, but a table or a single sentence?
3. **Pick the focus**: where should the reader look first? Pull it out with one accent color, position, or size, and push everything else back to gray.
4. **Write the text**: whether the title states the conclusion, where annotations go, whether to keep a legend, whether type is large enough on a phone, how to mix Chinese with Latin letters and numbers.
5. **Cut**: once the focus is set, what isn't helping? Does a decoration alter the lengths, positions, or areas that show the numbers? Is it related to the message?
6. **Check**: test in a way that matches the goal. For a graphic meant to be understood, ask readers questions instead of asking whether they like it; readers who cannot see the graphic must still get the point; misleading elements must be caught before publishing.

"Cut" comes after "pick the focus" on purpose. Decide what readers should see first, then look for what gets in the way. If you start by deleting gridlines and borders, the frame gets cleaner but the point does not surface on its own.

### Run your own graphic through it

Take a graphic you made recently, start from step one, and stop at the first question you can't answer:

- You can't say whether it should be clicked, remembered, or understood → stuck at setting the goal.
- You can't say what judgment the reader should make after seeing it → stuck at choosing the form.
- Cover the title, and the eye doesn't land first on the number you care about → stuck at picking the focus.
- The title only names the topic ("Model scores") and readers have to keep checking the legend → stuck at writing the text.
- There is an element you could remove without changing the message, and you can't say why it's there → stuck at cutting.
- The only thing you asked colleagues was whether it looks good → stuck at checking.

Wherever you got stuck, start reading from the matching part below.

## Eight parts, and where each sits in the process

The series has 113 articles in eight parts. The first seven are for people who make graphics themselves: engineers, PMs, content writers, marketers, no design background needed. The eighth is for AI engineers who want an agent to make or review graphics.

| Part | Main steps covered |
|---|---|
| 1. Before you start | Set the goal; how to judge a "research shows" claim |
| 2. Choosing the form | Choose the form |
| 3. Focus, color, text | Pick the focus, write the text, cut, and part of checking (accessibility, misleading charts) |
| 4. Maps and uncertainty | Choosing the form and picking the focus, applied to maps and probabilities |
| 5. Concept diagrams, icons, illustration | Choose the form (graphics without numbers); cut (whether decoration stays) |
| 6. Sequences of frames and video | Choose the form (static, scrolling, video); write the text (narration and captions) |
| 7. Reading conditions and workflow | Write the text (phones and Chinese); check (who must review before publishing) |
| 8. Turning it into an agent skill | All six steps, focused on which checks can be handed to code |

### 1. Before you start

This part answers: what kinds of goals a graphic can have and what research measured for each, and how much to trust a "research shows." The first article also covers a fourth goal, getting readers to act, measured through real behavior such as vaccination rates.

- [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en)
- Further reading: [Borkin 2013/2016 on memorability](/posts/design/2026-12-10-infographic-borkin-memorability-en); [Kosara & Haroz 2018 on how much to trust "research shows"](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en)

### 2. Choosing the form

This part answers: what to draw from a given dataset, and when not to draw at all. Where the classic "position beats angle" comes from and which tasks it holds for, and whether readers today can still read the graphics held up as classics.

- [Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)
- [When to use a table instead of a chart](/posts/design/2026-12-10-infographic-when-to-use-tables-en)
- [Table layout: the evidence on alignment, numeric fonts, and zebra stripes](/posts/design/2026-12-10-infographic-table-typesetting-en)
- [What's wrong with pie charts, 3D, and area icons](/posts/design/2026-12-10-infographic-pie-3d-area-en)
- Further reading: [Cleveland & McGill's ranking experiments](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock-en), [Cleveland's *The Elements of Graphing Data*](/posts/design/2026-12-10-infographic-cleveland-elements-of-graphing-data-en), [Zacks & Tversky's bars-and-lines experiments](/posts/design/2026-12-10-infographic-zacks-tversky-bars-lines-en), [Bertin's *Semiology of Graphics*](/posts/design/2026-12-10-infographic-bertin-semiology-of-graphics-en), [Munzner's *Visualization Analysis and Design*](/posts/design/2026-12-10-infographic-munzner-visualization-analysis-design-en), [Ware's *Information Visualization*](/posts/design/2026-12-10-infographic-ware-information-visualization-en), [Few's *Show Me the Numbers*](/posts/design/2026-12-10-infographic-few-show-me-the-numbers-en), [Minard and Nightingale retested](/posts/design/2026-12-10-infographic-minard-nightingale-playfair-en), [Cairo's *How Charts Lie*](/posts/design/2026-12-10-infographic-cairo-how-charts-lie-en), [Cairo's *The Functional Art*](/posts/design/2026-12-10-infographic-cairo-functional-art-en), [Cairo's *The Truthful Art*](/posts/design/2026-12-10-infographic-cairo-truthful-art-en)

### 3. Focus, color, text

This part answers: how to make readers see the right place first, how to choose colors, how to write titles and annotations. The second half covers readers who can't see the graphic, and which newsroom rules have evidence and which are just habit.

- [Make the Point Pop Out: Focus Beats Decluttering](/posts/design/2026-12-10-infographic-focus-over-declutter-en)
- [Five decisions about color (including color blindness)](/posts/design/2026-12-10-infographic-color-decisions-en)
- [Should a chart title state the conclusion?](/posts/design/2026-12-10-infographic-conclusion-titles-en)
- [Write the slide title as a conclusion: the assertion–evidence experiments, the counter-evidence, and how to revise a deck](/posts/design/2026-12-10-infographic-assertion-evidence-slides-en)
- [Where the words go: direct labels, legends, leader lines and how much to annotate](/posts/design/2026-12-10-infographic-annotation-legends-en)
- [Beyond alt text: getting the point to people who can't see the chart](/posts/design/2026-12-10-infographic-accessibility-beyond-alt-en)
- [Which newsroom rules have evidence](/posts/design/2026-12-10-infographic-newsroom-rules-evidence-en)
- Further reading: [Tufte's *The Visual Display of Quantitative Information*](/posts/design/2026-12-10-infographic-tufte-visual-display-en) and [*Envisioning Information*](/posts/design/2026-12-10-infographic-tufte-envisioning-information-en), [Knaflic's *Storytelling with Data*](/posts/design/2026-12-10-infographic-knaflic-storytelling-with-data-en), [Minto's *The Pyramid Principle*](/posts/design/2026-12-10-infographic-minto-pyramid-en), [Huff's *How to Lie with Statistics*](/posts/design/2026-12-10-infographic-huff-how-to-lie-en), [Wong's *The Wall Street Journal Guide to Information Graphics*](/posts/design/2026-12-10-infographic-wong-wsj-guide-en), [Smith's *How Charts Work*](/posts/design/2026-12-10-infographic-smith-how-charts-work-en), [Schwabish's *Better Data Visualizations*](/posts/design/2026-12-10-infographic-schwabish-better-dataviz-en), [Kosslyn's *Graph Design for the Eye and Mind*](/posts/design/2026-12-10-infographic-kosslyn-graph-design-en), [who regulates misleading charts](/posts/design/2026-12-10-infographic-misleading-chart-regulation-en), [PowerPoint and the Columbia disaster](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia-en), [Tufte's *Beautiful Evidence* and sparklines](/posts/design/2026-12-10-infographic-tufte-beautiful-evidence-en), [Reynolds's *Presentation Zen* and Duarte's *slide:ology*](/posts/design/2026-12-10-infographic-presentation-zen-en), the [FT](/posts/design/2026-12-10-infographic-ft-visual-data-en) and [NYT](/posts/design/2026-12-10-infographic-nyt-graphics-en) graphics teams

### 4. Maps and uncertainty

This part answers: why area on a map misleads, how to choose class breaks, and how to draw error bars and probabilities so readers don't read "possible" as "certain."

- [Area on a map is not people: choropleths, cartograms, dot maps](/posts/design/2026-12-10-infographic-map-area-not-people-en)
- [Class breaks decide the conclusion: why the same air-pollution data turns yellow on one map and purple on another](/posts/design/2026-12-10-infographic-map-classification-breaks-en)
- [Why error bars are so often misread](/posts/design/2026-12-10-infographic-error-bars-misread-en)
- [Drawing probability as something you can count](/posts/design/2026-12-10-infographic-countable-probability-en)
- Further reading: [Monmonier's *How to Lie with Maps*](/posts/design/2026-12-10-infographic-monmonier-lie-with-maps-en), [Spiegelhalter on uncertainty](/posts/design/2026-12-10-infographic-spiegelhalter-uncertainty-en), [Gigerenzer's *Risk Savvy*](/posts/design/2026-12-10-infographic-gigerenzer-risk-savvy-en), [the hurricane cone and Taiwan's typhoon threat maps](/posts/design/2026-12-10-infographic-hurricane-cone-typhoon-en), [Our World in Data](/posts/design/2026-12-10-infographic-our-world-in-data-en)

### 5. Concept diagrams, icons, illustration

This part answers: how to draw graphics without numbers. What boxes, lines, and arrows mean, when decoration and illustration help and when they get in the way, and whether readers understand an icon the first time they see it.

- [Boxes, Lines and Arrows Are Not Decoration](/posts/design/2026-12-10-infographic-boxes-lines-arrows-en)
- [Decoration Is Not the Sin: Illustrations Beside the Chart, Bars Left Unshaped, Icons as Data Units](/posts/design/2026-12-10-infographic-icons-pictographs-en)
- [Will Readers Understand Your Icons? Recognition, Text Labels, and Comprehension Testing](/posts/design/2026-12-10-infographic-icon-comprehension-en)
- [Illustration, Metaphor and Hero Images](/posts/design/2026-12-10-infographic-illustration-metaphor-en)
- Further reading: [Christiansen's *Building Science Graphics*](/posts/design/2026-12-10-infographic-christiansen-science-graphics-en), [Larkin & Simon 1987 on when a diagram saves effort](/posts/design/2026-12-10-infographic-larkin-simon-diagrams-en), [Tversky's *Mind in Motion*](/posts/design/2026-12-10-infographic-tversky-mind-in-motion-en), [Meirelles's *Design for Information*](/posts/design/2026-12-10-infographic-meirelles-design-for-information-en), [Lima's *Visual Complexity* and *The Book of Trees*](/posts/design/2026-12-10-infographic-lima-trees-networks-en), [Roam's *The Back of the Napkin*](/posts/design/2026-12-10-infographic-roam-back-of-napkin-en), [Bateman's "Useful Junk?" and its four replications](/posts/design/2026-12-10-infographic-bateman-useful-junk-en), [Snow's cholera map and the Challenger chart](/posts/design/2026-12-10-infographic-snow-cholera-challenger-en), [Tufte's *Visual Explanations*](/posts/design/2026-12-10-infographic-tufte-visual-explanations-en), [Neurath and Isotype](/posts/design/2026-12-10-infographic-neurath-isotype-en), [who invented public symbols and how they were chosen](/posts/design/2026-12-10-infographic-public-symbols-en), [McCandless's *Information is Beautiful* and the criticism he drew](/posts/design/2026-12-10-infographic-mccandless-information-beautiful-en), [Lupi and Posavec's *Dear Data*](/posts/design/2026-12-10-infographic-dear-data-en), [Bremer and Wu's *Data Sketches*](/posts/design/2026-12-10-infographic-data-sketches-en), [Taiwan's 2020 pandemic graphics](/posts/design/2026-12-10-infographic-taiwan-2020-pandemic-graphics-en), [Korea's patient-movement disclosures and China's health codes](/posts/design/2026-12-10-infographic-korea-routes-health-code-en), [D'Ignazio and Klein's *Data Feminism*](/posts/design/2026-12-10-infographic-data-feminism-en), [nutrition and front-of-pack labels](/posts/design/2026-12-10-infographic-nutrition-front-of-pack-en), [designing lab reports and boarding passes](/posts/design/2026-12-10-infographic-lab-reports-boarding-passes-en)

### 6. Sequences of frames and video

This part answers: once one graphic becomes a sequence of frames, how to order them, whether to make it scrolling or a video, and whether narration should also appear as on-screen text.

- [Sequencing Explainer Packs and Multi-Panel Graphics](/posts/design/2026-12-10-infographic-explainer-panels-en)
- [Scroll, Click, or One Static Chart](/posts/design/2026-12-10-infographic-scroll-click-static-en)
- [Designing Explainer Video Frames](/posts/design/2026-12-10-infographic-explainer-video-frames-en)
- Further reading: [Segel & Heer's seven genres of data stories](/posts/design/2026-12-10-infographic-segel-heer-narrative-en), [Wurman's *Information Anxiety*](/posts/design/2026-12-10-infographic-wurman-information-anxiety-en), [McCloud's *Understanding Comics*](/posts/design/2026-12-10-infographic-mccloud-understanding-comics-en), [the 2014 Cross-Strait Service Trade Agreement explainers](/posts/design/2026-12-10-infographic-taiwan-2014-explainers-en), [how The Pudding picks topics](/posts/design/2026-12-10-infographic-the-pudding-en), [Simpleinfo and 志祺七七](/posts/design/2026-12-10-infographic-simpleinfo-shasha77-en), [Mayer's *Multimedia Learning*](/posts/design/2026-12-10-infographic-mayer-multimedia-learning-en), [Sato Masahiko's *Atarashii Wakari-kata*](/posts/design/2026-12-10-infographic-sato-new-wakari-kata-en), [explainer-video classics: Powers of Ten, whiteboard animation, Khan, Veritasium](/posts/design/2026-12-10-infographic-explainer-video-classics-en), [Rosling's animated bubble charts](/posts/design/2026-12-10-infographic-rosling-bubbles-en), [Rosling's *Factfulness*](/posts/design/2026-12-10-infographic-rosling-factfulness-en), [Kurzgesagt](/posts/design/2026-12-10-infographic-kurzgesagt-en), [3Blue1Brown](/posts/design/2026-12-10-infographic-3blue1brown-manim-en)

### 7. Reading conditions and workflow

This part answers: what to change when the same graphic appears on a phone, a projector, or in captions, and what rules govern Chinese typesetting. The second half looks at where studios and newsrooms place their checkpoints between topic and publication.

- [Fixing charts for phones and Chinese text](/posts/design/2026-12-10-infographic-mobile-cjk-type-en)
- [How Studios and Newsrooms Make a Graphic](/posts/design/2026-12-10-infographic-studio-newsroom-workflow-en)
- Further reading: [Lupton's *Thinking with Type*](/posts/design/2026-12-10-infographic-lupton-thinking-with-type-en), [《字型散步 Next》 (a Taiwanese guide to Chinese typefaces)](/posts/design/2026-12-10-infographic-font-walk-next-en), [Japanese 図解 books (Kimura and Sakurada)](/posts/design/2026-12-10-infographic-japan-zukai-books-en), [RE:LAB](/posts/design/2026-12-10-infographic-relab-en), [RE:LAB's *Information Graphics Design* book](/posts/design/2026-12-10-infographic-relab-infographic-book-en), [The Reporter (報導者)](/posts/design/2026-12-10-infographic-twreporter-en), [SCMP](/posts/design/2026-12-10-infographic-scmp-graphics-en), [road-sign typefaces: Transport and Clearview](/posts/design/2026-12-10-infographic-road-sign-typefaces-en), [Kirk's *Data Visualisation* and the project brief](/posts/design/2026-12-10-infographic-kirk-dataviz-handbook-en), [Beck's Tube map](/posts/design/2026-12-10-infographic-beck-tube-map-en), [how to read data visualization manifestos](/posts/design/2026-12-10-infographic-dataviz-manifestos-en)

### 8. Turning it into an agent skill

This part answers: when you hand the judgments from the first seven parts to an agent, which can become code checks, which need examples, and which have to stay with people. It assumes you already know what an agent skill is; if not, start with this site's [Agent Skills: A Skill Framework That Makes AI Agents Work Like Senior Engineers](/posts/ai/2026-04-10-agent-skills-engineering-workflows-en).

- [Where AI-Made Infographics Go Wrong](/posts/design/2026-12-10-infographic-ai-infographic-errors-en)
- [What AI Changes in Design Tools](/posts/design/2026-12-10-infographic-design-tool-ai-en)
- [Why AI-Made Designs All Look Alike](/posts/design/2026-12-10-infographic-ai-design-sameness-en)
- [Split Design Judgment into Four Kinds: Scripts, Knowledge, Examples, People](/posts/design/2026-12-10-infographic-four-kinds-of-judgment-en)
- [Diverge, Then Converge](/posts/design/2026-12-10-infographic-diverge-then-converge-en)
- This site's case: [Every Gate Passed, the Drawing Still Lost](/posts/design/2026-12-10-infographic-site-case-gates-passed-en)
- Further reading: [Mackinlay's 1986 APT](/posts/design/2026-12-10-infographic-mackinlay-apt-en), [Yau's *Visualize This*, 2nd ed.](/posts/design/2026-12-10-infographic-yau-visualize-this-en), [Wilke's *Fundamentals of Data Visualization*](/posts/design/2026-12-10-infographic-wilke-fundamentals-en), [Datawrapper and Flourish](/posts/design/2026-12-10-infographic-datawrapper-flourish-en), [the vanishing graphics teams](/posts/design/2026-12-10-infographic-disappearing-graphics-teams-en)

## How to read the five kinds of articles

The 113 articles mix five kinds. Topic articles give rules and evidence; the other four go one level deeper, sit right after the topic article they answer to, and assume only that you've read that one.

| Kind | Count | What you get |
|---|---|---|
| Topic articles | 32 | One question, what research says, an action you can take tonight |
| Book guides | 45 | Who wrote the book, when and why, its core claims, what later research corrected, whether it's still worth reading |
| Paper guides | 8 | The question at the time, how the experiment worked, what it measured, later replications or rebuttals |
| Classics | 16 | What a work, essay, video, or product did at the time, how it was passed on, how evidence revised it |
| Organizations | 12 | A team's published process and checkpoints, and which checklist you can take away |

If you're short on time, read the first five: this overview, [Clicked, remembered, understood](/posts/design/2026-12-10-infographic-click-remember-understand-en), [Borkin](/posts/design/2026-12-10-infographic-borkin-memorability-en), [Kosara & Haroz](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en), and "[Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)." After those, each part can be read on its own.

## Three evidence labels

Whenever an article presents a rule, it marks what kind of evidence sits behind it:

- :green-circle: **Experiment**: measured in a reader experiment, ideally replicated. Still check the conditions: who the participants were, and whether it measured understanding or preference.
- :yellow-circle: **Newsroom consensus**: several newsrooms or style guides say the same thing, but no direct reader experiment was found. Use it as a default, and let an experiment win when they conflict.
- :orange-circle: **Author's claim**: the view of one book or one author, often sensible, but untested.

The three labels are this series' own scheme. A study labeled "experiment" still needs a credibility check; the questions draw on [Kosara and Haroz's account of threats to validity in visualization research](https://kosara.net/papers/2018/Kosara-BELIV-2018.pdf), condensed into three: has anyone replicated it? Who were the participants? Did it measure understanding or preference?

## Four reading paths

You don't need to read front to back. Pick a path that matches the work in front of you:

**Topic articles only.** Skip every guide and organization article, and read the titles listed in each of the eight parts above, excluding the "Further reading" lines, in order: 32 articles including this one. Each topic article links to the books and papers behind it when you want to go deeper.

**Making data charts.** For people who make charts for technical articles, reports, and slides. Read the topic articles in parts 1, 2, and 3, plus "Why Error Bars Get Misread" and "Fixing charts for phones and Chinese text." To go deeper, start with Cleveland & McGill, Cairo's *How Charts Lie*, Knaflic's *Storytelling with Data*, and Schwabish's *Better Data Visualizations*.

**Making explainer cards and videos.** For people who make social cards, explainers, and explainer videos. Start with "Clicked, Remembered, Understood Are Three Different Goals," "Write Down the Reader's Judgment Before Choosing a Form," "Make the Point Pop Out," and "Should a Chart Title State the Conclusion?" Then read the topic articles in parts 5 and 6, and finish with "Fixing charts for phones and Chinese text." For guides, start with [the 2014 trade-agreement explainers](/posts/design/2026-12-10-infographic-taiwan-2014-explainers-en), [Simpleinfo and 志祺七七](/posts/design/2026-12-10-infographic-simpleinfo-shasha77-en), Mayer's *Multimedia Learning*, and [Taiwan's 2020 pandemic graphics](/posts/design/2026-12-10-infographic-taiwan-2020-pandemic-graphics-en).

**Having an agent make graphics.** For AI engineers writing skills that make or review graphics. Read part 1 first (including the Borkin and Kosara & Haroz paper guides), then "Write Down the Reader's Judgment Before Choosing a Form," "Make the Point Pop Out," and "Boxes, Lines and Arrows Are Not Decoration," so you know what judgments the agent has to make. Then read all of part 8.

## What you'll know after the whole series

1. **Appeal, memorability, and understanding are made and checked separately.** Borkin and colleagues write outright in their memorability study that [a more memorable visualization is not necessarily a more comprehensible one](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Borkin-WhatMakesAVisualizationMemorable.pdf). When a title and its chart disagree, readers' [recall usually follows the title](https://zcliu.cs.umd.edu/vistitles/degree-of-misalignment-CHI19.pdf): what they remember is the title's sentence, not necessarily the data.
2. **Classic rules mostly come with conditions.** "Bars beat pies" holds when readers need to put the slices in order; when the question is only "what share of the whole is this," [pie, donut, and bar charts are equally accurate](https://journals.sagepub.com/doi/full/10.1177/14738716241259432). Before following a rule, check which judgment your readers actually need to make.
3. **Focusing works better than decluttering.** In one controlled experiment, [cleaning up a chart alone did not make readers' written conclusions better than the cluttered version](https://par.nsf.gov/servlets/purl/10350268); adding a conclusion title, a single accent color, and annotations clearly raised the odds of a story-relevant conclusion.
4. **Judge decoration by whether it takes part in the data, and don't assume explainer graphics work.** [Only pictographs that themselves encode data were beneficial or at least not harmful](https://kosara.net/papers/2015/Haroz-CHI-2015.pdf); superfluous pictographs distract. Randomized trials in health communication mostly found "no worse than text, but no better." In one trial of more than 22,000 patients, for example, [infographics sent by physicians to patients did not raise flu vaccination; the gap from usual care was under one percentage point](https://pmc.ncbi.nlm.nih.gov/articles/PMC12351418/).
5. **When AI makes a graphic, keep the data and text in the code or SVG layer.** When text-to-image models make infographics, [even the best model gets most individual questions right but fewer than half of whole graphics fully right](https://aclanthology.org/2026.acl-long.1713.pdf). Typical errors are bar heights that do not match the numbers and misspelled text; the authors conclude that human checking and editing are still needed. Which checks can go to code and which stay with people is the subject of part 8.

## Biases in this body of research

As you read the series, keep in mind where the evidence comes from:

- **Language**: the empirical work comes almost entirely from English-speaking readers. There is no direct research on how readable labels are on Chinese charts, or on how Chinese readers respond to conclusion titles and annotations. Where the series discusses Chinese typesetting, it relies on specifications such as the [W3C Requirements for Chinese Text Layout](https://www.w3.org/TR/clreq/), not reader experiments.
- **Participants**: mostly university students and participants on online research platforms, doing short, abstract tasks. Randomized trials in health communication are among the few measured in real settings.
- **Time**: the classic studies cluster between 1984 and 2016. Every subtopic has been supplemented with work from 2024 onward, but memorability still has no rigorous recent replication.
- **Region**: classics with reader experiments are concentrated in the US and UK, such as [the hurricane forecast cone](/posts/design/2026-12-10-infographic-hurricane-cone-typhoon-en), [road-sign typefaces](/posts/design/2026-12-10-infographic-road-sign-typefaces-en), and [the London Tube map](/posts/design/2026-12-10-infographic-beck-tube-map-en). Outside the English-speaking world, the only methods found were Taiwan's RE:LAB and Japanese 図解 books; no usable first-hand methodology turned up for Korea or mainland China.
- **The AI part**: studies measure how well model output agrees with reference answers or judges; none yet measures how much readers understand after seeing an AI-made graphic.
- **This site's case**: the last article in part 8 records four rounds of blind testing of this site's skill, each round with one judge, one graphic, and a different prompt. It is a case, not an experiment.

So for long vertical Chinese graphics or phone-first explainer cards, much of the series' advice is extrapolated from English-language research. Before relying on it, find three to five readers from your target audience, ask them one question about the graphic's content, and see whether they get it right.

## Related articles on this site

Three articles in the "How to Write Teaching Articles" series touch on graphics. They cover whether a teaching article should include a graphic and which kind, and complement this series:

- [When a Teaching Article Should Use a Diagram: Flows, Trees, Step-by-Step Traces, and Comparisons](/posts/learning/2026-10-13-diagrams-in-teaching-articles-en)
- [Should a Teaching Article Use Interactive Figures](/posts/learning/2026-10-14-interactive-figures-in-teaching-articles-en)
- [Who Can't Read a Teaching Article: What WCAG Requires of Diagrams, Code, Formulas, and Video](/posts/learning/2026-10-14-accessibility-in-teaching-articles-en)

## Self-check

The three graphics below use the benchmark data from the opening. Which goal was each designed for?

- **Graphic A**: dark background, a huge "92.4" in the center, one line below it reading "No. 1 on coding," the model's logo in the bottom right. No other numbers.
- **Graphic B**: a horizontal dot plot with five rows, one dot per model per row; the new model is the only one in color, the rest gray. Each dot is labeled with its score, the title reads "Wins three of five; loses to competitors by 2 to 4 points on math and long context," and the test setup is noted below.
- **Graphic C**: the title "It can code, but it can't do math," with an illustration of a robot holding a keyboard next to a crossed-out calculator, and two scores in small type in a corner.

<details>
<summary>Answers and criteria</summary>

- **Graphic A: clicked.** One number and one sentence, readable in a second as a thumbnail; but readers can't tell where the model loses. Check it with clicks and dwell time.
- **Graphic B: understood.** Readers can answer "where does it lose, and by how much?" The accent color goes to one model only, labels sit right next to the dots, and the test conditions are stated. Check it by asking readers questions.
- **Graphic C: remembered.** The title is the message, and the illustration turns it into a memorable picture; but the illustration doesn't encode data, so what readers remember is the sentence. Check it by asking readers the next day what they remember, and also check whether that sentence overstates the conclusion.

Criteria: how long it expects readers to look, whether readers can answer a specific question about the data afterward, and how it is checked. All three can be good graphics; the mistake is putting Graphic A in a technical article, or using Graphic B as a social thumbnail.

</details>

## References

- [Harrison, Reinecke & Chang (2015). Infographic Aesthetics: Designing for the First Impression. CHI](https://valt.cs.tufts.edu/pdf/harrison2015infographic.pdf): 1,278 participants, each graphic shown for 500 milliseconds, formed a stable judgment of appeal.
- [Borkin et al. (2013). What Makes a Visualization Memorable? IEEE InfoVis](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Borkin-WhatMakesAVisualizationMemorable.pdf): the memorability experiment, whose authors state that memorable does not mean comprehensible.
- [Kong, Liu & Karahalios (2019). Trust and Recall of Information across Varying Degrees of Title-Visualization Misalignment. CHI](https://zcliu.cs.umd.edu/vistitles/degree-of-misalignment-CHI19.pdf): recall follows the title.
- [Hill (2025). Are pie charts evil? Information Visualization](https://journals.sagepub.com/doi/full/10.1177/14738716241259432): pie, donut, and bar charts are equally accurate for part-to-whole judgments.
- [Ajani et al. (2022, online 2021). Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication. IEEE TVCG](https://par.nsf.gov/servlets/purl/10350268): a controlled comparison of decluttering and focusing.
- [Haroz, Kosara & Franconeri (2015). ISOTYPE Visualization: Working Memory, Performance, and Engagement with Pictographs. CHI](https://kosara.net/papers/2015/Haroz-CHI-2015.pdf): only pictographs that encode data help.
- [Szilagyi et al. (2025). Video and Infographic Messages From Primary Care Physicians and Influenza Vaccination Rates: A Randomized Clinical Trial. JAMA Network Open](https://pmc.ncbi.nlm.nih.gov/articles/PMC12351418/): a randomized trial of infographic and video messages on vaccination rates.
- [Tang et al. (2026). IGenBench. ACL](https://aclanthology.org/2026.acl-long.1713.pdf): accuracy of text-to-image models making infographics; the best model gets 0.49 of whole graphics fully right.
- [Kosara & Haroz (2018). Skipping the Replication Crisis in Visualization. BELIV](https://kosara.net/papers/2018/Kosara-BELIV-2018.pdf): threats to validity and replication in visualization research.
- [W3C. Requirements for Chinese Text Layout](https://www.w3.org/TR/clreq/): the Chinese typesetting specification.
