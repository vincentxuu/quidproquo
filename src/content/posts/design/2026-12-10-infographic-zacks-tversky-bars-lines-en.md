---
title: "Bars or Lines: The Three Experiments in Zacks & Tversky's \"Bars and Lines\" and a 4,000-Person Forecasting Study"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, paper-reading, cognition]
lang: en
series:
  name: "Infographic Design"
  order: 7
tldr: "Draw the same two numbers as bars and readers mostly say \"A is bigger than B\"; draw them as a line and nearly everyone says \"as X increases, Y decreases.\" A 2023 study with over 4,000 people also found that bar charts make people forecast the next values lower. Use bars when readers should compare, lines when they should see or extend a trend, and never connect categories with a line."
description: "A reading guide to Zacks and Tversky's 1999 paper \"Bars and lines\": how the three experiments worked, what they measured, how the authors explained it, what Reimers and Harvey's forecasting experiments added, and how to choose between bars and lines."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-zacks-tversky-bars-lines)

In 1999, Stanford graduate student Jeff Zacks and psychologist Barbara Tversky published a seven-page paper in *Memory & Cognition*, "[Bars and lines: A study of graphic communication](https://bpb-us-e2.wpmucdn.com/sites.wustl.edu/dist/e/952/files/2017/09/zacksmemcog99-12d5ktx.pdf)." It answers a question chart makers face every day but rarely measure: if you draw the same numbers as bars or as a line, do readers take away the same thing?

A 2023 online study with over 4,000 people pushed the question a step further: when readers have to forecast rather than just describe, do bars and lines lead them in different directions?

After reading, you can do two things: before choosing bars or a line, write down the sentence you want readers to say; and when the data are categories (men and women, regions, product lines), don't connect them with a line.

## What the paper set out to show

The authors state their claim plainly in the abstract:

> people should more readily associate bars with discrete comparisons between data points because bars are discrete entities and facilitate point estimates. They should more readily associate lines with trends because lines connect discrete entities and directly represent slope.

In plain terms: bars are separate objects, so readers compare them; a line joins the points and draws the slope directly, so readers read it as change. The authors call this pairing the bar–line message correspondence: the form of the graph corresponds to the message its author wants to send.

They give two reasons. One comes from Gestalt psychology: bars are like containers or fences that enclose one group and separate it from others; lines are like paths or outstretched hands that connect separate things. The other comes from the graph-comprehension models of the time: readers first build a visual description of the display, then derive "what the graph says" from it, and different graph types make different inferences easier.

## The three experiments

### Experiment 1: a two-point graph with no content

Sixty-nine Stanford undergraduates each received a graph with only two data points. The axes were labeled X and Y, the points A and B, with no topic at all. Some participants saw bars; the rest saw a line. Below the graph was a single instruction: describe in a sentence what the graph shows.

Using two points was deliberate. With two points, "Y falls from A to B" and "A has a larger Y than B" carry exactly the same information; each implies the other. So whichever phrasing a reader chose only reflects where the graph type led them.

```diagram
title: Same two points: bars read as a comparison, a line as a trend
desc: The same pair of values A and B. Drawn as bars, 28 of 33 people described a comparison; drawn as a line, all 36 described a trend.
caption: Redrawn after the stimuli in Zacks & Tversky 1999, Experiment 1; heights are illustrative. Counts from Table 1 of the paper.
---
<svg viewBox="0 0 440 332">
  <text class="dg-heading" x="8" y="28" dominant-baseline="central">Drawn as bars</text>
  <text class="dg-sub" x="8" y="54" dominant-baseline="central">28 of 33 wrote a comparison</text>
  <text class="dg-heading" x="232" y="28" dominant-baseline="central">Drawn as a line</text>
  <text class="dg-sub" x="232" y="54" dominant-baseline="central">All 36 wrote a trend</text>
  <line class="dg-rule" x1="220" y1="16" x2="220" y2="316"/>

  <g class="dg-c-s1">
    <rect class="dg-bar" x="56" y="100" width="52" height="148"/>
    <rect class="dg-bar" x="132" y="180" width="52" height="68"/>
  </g>
  <line class="dg-axis" x1="40" y1="84" x2="40" y2="248"/>
  <line class="dg-axis" x1="40" y1="248" x2="196" y2="248"/>
  <text class="dg-sub" x="28" y="96" text-anchor="middle" dominant-baseline="central">Y</text>
  <text class="dg-sub" x="206" y="248" text-anchor="middle" dominant-baseline="central">X</text>
  <text class="dg-sub" x="82" y="266" text-anchor="middle" dominant-baseline="central">A</text>
  <text class="dg-sub" x="158" y="266" text-anchor="middle" dominant-baseline="central">B</text>
  <text class="dg-label" x="112" y="300" text-anchor="middle" dominant-baseline="central">"A has more Y than B"</text>

  <line class="dg-axis" x1="264" y1="84" x2="264" y2="248"/>
  <line class="dg-axis" x1="264" y1="248" x2="420" y2="248"/>
  <path class="dg-plot-line dg-c-s1" d="M306 100 L382 180"/>
  <circle class="dg-point dg-c-s1" cx="306" cy="100" r="5"/>
  <circle class="dg-point dg-c-s1" cx="382" cy="180" r="5"/>
  <text class="dg-sub" x="252" y="96" text-anchor="middle" dominant-baseline="central">Y</text>
  <text class="dg-sub" x="430" y="248" text-anchor="middle" dominant-baseline="central">X</text>
  <text class="dg-sub" x="306" y="266" text-anchor="middle" dominant-baseline="central">A</text>
  <text class="dg-sub" x="382" y="266" text-anchor="middle" dominant-baseline="central">B</text>
  <text class="dg-label" x="336" y="300" text-anchor="middle" dominant-baseline="central">"As X rises, Y falls"</text>
</svg>
```

The result was close to unanimous. All 36 people who saw the line described a trend; of the 33 who saw bars, 28 described a comparison between the two points. Three judges classified the sentences, two of whom knew neither the hypothesis nor which graph each participant saw, and they mostly agreed.

The authors' two example sentences were "A is a larger Y quantity than B" and "As X increases, Y decreases." Both carry the same information, but in the authors' words, "the conceptual content of the two kinds of description is very different."

### Experiment 2: add content and see which force wins

The graphs in Experiment 1 had no content, so one could object that this is a laboratory curiosity: real graphs have topics, and the topic would override the graph type. Experiment 2 tested exactly that.

For 106 undergraduates, the vertical axis was always height in inches, and the horizontal axis showed one of two contents: female and male (categorical), or 10-year-olds and 12-year-olds (age, which is continuous). Crossed with bars or a line, that made four graphs. Each cell is the number of people who wrote that kind of description:

| | Gender, bars | Gender, line | Age, bars | Age, line |
|---|---|---|---|---|
| Comparison | 28 | 22 | 28 | 9 |
| Trend | 0 | 3 | 2 | 14 |

Both factors mattered: people wrote trends more often when the content was age, and also when the graph was a line. Measured as odds ratios (how much the chance of writing a trend rather than a comparison is multiplied): about 15 for line versus bar and about 7 for age versus gender, so graph type had about twice the effect of content.

The most quoted cell is the gender line graph. Three of the 25 people described male and female height as a trend, including the sentence "The more male a person is, the taller he/she is." Gender has no continuous "more male," yet once a line joins the two points, some readers follow the grammar of the line.

The same cell has another side: 22 of those 25 still wrote a comparison between men and women. Content pulls most people back. Graph type shifts the proportions; it doesn't carry everyone along.

### Experiment 3: switch to the person drawing the graph

The first two experiments looked at readers; Experiment 3 looked at authors. Ninety-nine undergraduates received a sentence and an empty labeled frame and were asked to draw the graph. The sentence came in two styles: a comparison ("Height for males is greater than for females") or a trend ("Height increases from females to males"), again with gender or age as content.

People given a comparison mostly drew bars, people given a trend mostly drew lines, and the wording again outweighed the content. All 24 people given "Height increases from 10-year-olds to 12-year-olds" drew a line.

### Were they just following a rule they had learned?

One possibility is that participants had been taught when to use bars and when to use lines and simply applied the rule. The authors used questionnaires to rule this out:

- Of the 69 people in Experiment 1, only 9 had taken or were taking a statistics class.
- A separate sample of 32 undergraduates was asked whether they knew of any convention for choosing bars or lines; among those who said yes, only 3 described a rule about the message.
- Most of the 14 psychology graduate students could name a rule, but mostly a different one: use bars when the horizontal axis is categorical and lines when it is continuous.

## Two rules: the type of data, or what you want to say

This is the distinction most worth taking away. The rule those graduate students remembered is what the authors call the bar–line data correspondence: choose the graph by whether the horizontal-axis data are categorical or continuous. Graphing manuals and academic style guides of the time taught this rule.

The paper demonstrates the other one, the message correspondence: the graph type is tied to the sentence you want readers to say, regardless of the data type. Most of the time the two rules agree (years get a line, countries get bars), but sometimes they part ways:

- Annual revenue is continuous time sliced into yearly chunks. If you want readers to compare this year with last year, use bars; if you want them to see that the past five years are improving, use a line.
- When two categories differ, connecting them with a line can make readers see a direction, even between men and women.

Manuals tend to teach the data rule ("bars for categories, lines for time"), and the questionnaire shows that people who had learned a rule mostly remembered that one. What this paper found is that readers actually follow the message rule.

## How the authors explained it, and what they conceded

The authors admit that the underlying perceptual bias is small. In their earlier work, bars made comparisons slightly faster, while lines did not make trend judgments any faster. How can a small bias produce such lopsided results? Their explanation is that communicative conventions reinforce themselves: authors follow the small bias when choosing graphs, readers come to rely on the regularity, authors use it even more, and the convention hardens the way idioms do in a language. That is an inference; the paper does not test it directly.

They also state the limits: "This principle surely does not govern all choices or interpretations of graphic displays." Data complexity, bar width, color, and 3D shading could all change the outcome.

Keep the study's own limits in mind too: Stanford undergraduates, paper questionnaires, graphs with only two points, and a single free-form sentence as the measure. It shows that form changes what people say; it did not measure whether the judgments people make change with it.

## 2023: a forecasting study with over 4,000 people

More than twenty years later, Stian Reimers of City, University of London and Nigel Harvey of University College London published "[Bars, lines and points: The effect of graph format on judgmental forecasting](https://openaccess.city.ac.uk/id/eprint/29623/)" in the *International Journal of Forecasting*. It pushed the question from "how do readers describe a graph" to "how do readers extend it."

### How the experiments worked

Participants came from a UK points-for-rewards website and played the role of a company advisor: they saw sales figures for the past 50 periods and clicked on the graph to forecast the next 8, with bonus points for the most accurate. The same data were randomly drawn as bars, a line, or points, and each person saw only one. Each of four experiments had an upward and a downward version; after excluding repeat participants and obviously careless responses, about 4,800 people entered the analyses.

### What they found

| Experiment | What changed | Result |
|---|---|---|
| 1 | Bars, line, points | Bars gave the lowest forecasts, for both upward and downward trends |
| 2 | Area under bars and lines left blank, shaded light, or dark | Shading had no overall effect; bars were still mostly lower |
| 3 | Bars vs a stepped line with the vertical edges removed | The stepped line gave higher forecasts |
| 4 | Bars hanging down from the top | The low bias disappeared; for upward trends with little noise it even reversed |

The fourth experiment points the cause at the shape of the bar itself: readers tend to "shorten the bars," pulling their forecasts inside the bar, toward the baseline (the line the bars start from, usually 0). The authors offer two possibilities: attention is drawn to the vertical edges and the inside of the bar, or the previously reported within-the-bar bias, where points inside a bar's extent are judged more likely to occur.

The other finding concerns noise. On noisy series, people looking at bars made more jagged forecasts than people looking at points. A good forecast should follow the trend smoothly; the jaggedness only adds error.

### Are lower forecasts always bad?

Not necessarily. People already flatten trends when forecasting (trend damping): they forecast too low for rising trends and too high for falling ones. Because bars push forecasts down overall, they make things worse for rising trends but partly offset the overestimate for falling ones. The authors also flag the flip side: a fund manager who shows past performance as a line rather than bars may leave investors somewhat more optimistic about the future.

### How it differs from the 1999 paper

Reimers and Harvey did not repeat the write-a-sentence task. They showed something else: form changes not only what readers say but also the numbers they estimate.

They also ran into the data rule. Participants were forecasting "number of sales," a count of discrete items, which by the data rule should be drawn as bars; yet the bias appeared precisely with bars. The authors conclude that their results are inconsistent with the idea that data type should match graph type.

Its limits are in the paper too: the series were artificial trends, the participants were not forecasting experts, and the effect sizes were small to medium. The bars were packed tightly with no gaps, unlike the wider, spaced bars common in reports; whether those would behave the same, the authors say, is an open question.

### Sorting can also say "trend"

Bars on their own don't read as a trend, but their arrangement can say one for them. A 2023 paper by Fygenson, Franconeri, and Bertini, "[The Arrangement of Marks Impacts Afforded Messages](https://arxiv.org/abs/2308.13321)," opens with a real example: a bar chart of COVID cases in five US counties. With the dates sorted by value, it looks like a steady decline; put back in time order, it shows a rise and then a fall.

## Is the paper still worth reading?

Yes, and it's easy to read: seven pages, three experiments, three tables, an afternoon's work. It turns choosing a graph from a question of taste into something you can test: show readers a graph, ask for one sentence, and count whether the verb is "compare" or "increase." Both follow-up studies above cite it in their literature reviews as early evidence that form changes the message readers take away.

Its dated parts are clear too: one narrow participant pool, very bare charts, and readers' descriptions as the only measure. To apply it to real reports, read it alongside larger, more realistic experiments like Reimers and Harvey's.

## One more check when choosing a form

When choosing a form, you usually first ask what judgment the reader needs to make ("[Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)"), then which encoding reads most accurately ("[How "Position Beats Angle" Was Measured](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock-en)"). This paper adds a third check: a form proposes a sentence of its own. Before you write a title, bars are already saying "which is bigger" and a line is already saying "it's changing." When you choose a form, check not only whether it reads accurately but also whether the sentence it says for you is the one you want.

When the goal is understanding, you first have to say which sentence readers should understand (for how the goals differ, see "[Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en)"; for the series' six steps, see the [series overview](/posts/design/2026-12-10-infographic-design-series-intro-en)).

## How to use it

Write down the sentence you want readers to say after seeing the chart, then look at its verb:

| Verb in that sentence | Use | Example |
|---|---|---|
| compare, higher than, more than, largest | Bars | "Plan A converts better than Plan B" |
| increase, decrease, as, steadily | A line | "Conversion has been falling for six months" |
| extend, forecast the next period | A line or points; with bars, expect readers to estimate low | "At this rate, where will we be next year?" |

Then run three checks:

- If the horizontal axis is categories (gender, region, product line), don't connect them with a line. A line invites readers to see a "more and more" that doesn't exist.
- When drawing time data as bars, keep them in time order; don't sort them by value.
- When unsure, show the chart to a colleague for five seconds and ask them to say in one sentence what it shows. Listen for whether they "compare" or describe a "change."

Something to do tonight: open the last chart you made, write next to it the one sentence you want readers to say, and check whether the verb matches the graph type. If it doesn't, change the graph type or make that sentence the title.

## References

- Zacks, J., & Tversky, B. (1999). [Bars and lines: A study of graphic communication](https://bpb-us-e2.wpmucdn.com/sites.wustl.edu/dist/e/952/files/2017/09/zacksmemcog99-12d5ktx.pdf). *Memory & Cognition*, 27(6), 1073–1079. [DOI: 10.3758/BF03201236](https://doi.org/10.3758/BF03201236)
- Reimers, S., & Harvey, N. (2023). [Bars, lines and points: The effect of graph format on judgmental forecasting](https://openaccess.city.ac.uk/id/eprint/29623/). *International Journal of Forecasting*, 40(1), 44–61 (online 2022, 2024 volume). [DOI: 10.1016/j.ijforecast.2022.11.003](https://doi.org/10.1016/j.ijforecast.2022.11.003)
- Fygenson, R., Franconeri, S., & Bertini, E. (2023). [The Arrangement of Marks Impacts Afforded Messages: Ordering, Partitioning, Spacing, and Coloring in Bar Charts](https://arxiv.org/abs/2308.13321). arXiv:2308.13321.
- [Infographic Design series overview](/posts/design/2026-12-10-infographic-design-series-intro-en)
- [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en)
