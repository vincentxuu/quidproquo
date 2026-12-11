---
title: "Why Error Bars Get Misread: Standard Deviation, Standard Error, Confidence and Prediction Intervals"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, statistics]
lang: en
series:
  name: "Infographic Design"
  order: 44
tldr: "Every caption should say whether the error bars are standard deviations, standard errors or 95% confidence intervals, and how many people are in each group. If readers need to judge whether the averages differ, draw confidence intervals; if they need to judge how much difference it makes to one person, draw standard deviations, prediction intervals or the individual data points. Shown only confidence intervals, readers overestimate effects: for a treatment with a true 57% chance of winning, people who saw confidence intervals guessed 86% on average."
description: "The same error bar can mean a standard deviation, a standard error, a confidence interval or a prediction interval: the researcher experiment in Belia 2005, the bar-chart-with-error-bars experiments in Correll & Gleicher 2014, the confidence versus prediction interval comparisons in Hofman 2020 and Zhang 2023, and steps for writing the caption and picking error bars based on the reader's decision."
glossary:
  - term: "standard error"
    aliases: ["SE"]
    definition: "How precisely the average itself is estimated: if you reran the same study many times, how much the computed average would wobble. It equals the standard deviation divided by the square root of the sample size, so it shrinks as you add people."
    context: "This post contrasts it with the standard deviation: the standard error is about the average, the standard deviation about individuals."
  - term: "confidence interval"
    aliases: ["CI"]
    definition: "The range where the true average plausibly lies, inferred from a sample. A 95% confidence interval is roughly the mean plus or minus 2 standard errors, and it narrows as the sample grows."
    context: "The key point here: it describes the range of the average, not the range of individual outcomes."
  - term: "prediction interval"
    aliases: ["PI"]
    definition: "The range where the next individual outcome is likely to fall. A 95% prediction interval is roughly the mean plus or minus 2 standard deviations, and it does not shrink much however large the sample gets."
    context: "This post uses it to answer how much difference something makes to one person."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-error-bars-misread)

Starting in 2001, Geoff Cumming's team at La Trobe University in Australia emailed authors of psychology, neuroscience and medical journals and asked them to do one small task online. The screen showed two group means, each with an error bar. Drag the second group until you judge the two to be "just statistically significantly different." Some authors saw error bars that were 95% confidence intervals; others saw standard errors. The two kinds of bar differ in width by a factor of two, so the positions they dragged to should have been far apart. Yet the authors' positions in the two versions were, on average, only about 30% as far apart as they should have been ([Belia et al. 2005](https://www.edmeasurement.net/5245/Belia-2005-CIs-SEs.pdf)). Most people, in other words, read an error bar with the same intuition without first asking what it stands for.

If researchers who draw error bars in their own papers do this, general readers will too. The good news is that most misreadings can be fixed on the chart-maker's side: say in the caption which kind of bar it is, and pick the bar to fit the decision the reader has to make.

## One short line, four possible meanings

Error bars all look the same: a dot or a bar with a short line extending above and below. But the length of that line can be any of these:

| Name | Question it answers | Roughly how wide | With more people |
|---|---|---|---|
| Standard deviation (SD) | How far individuals sit from the average | 1 SD either side | Unchanged |
| Standard error (SE) | How precisely the average is estimated | SD ÷ √n | Narrower |
| 95% confidence interval (CI) | Where the true average plausibly lies | About 2 SE either side | Narrower |
| 95% prediction interval (PI) | Where the next person's outcome may fall | About 2 SD either side | Barely changes |

These four fall into two kinds, and telling them apart is the core of this post. Standard deviations and prediction intervals are about **individuals**: how much people in a group differ and where the next one will land. Standard errors and confidence intervals are about **the average**: how precisely it has been estimated. With enough people the average can be pinned down very precisely and the confidence interval becomes narrow, but the individuals in the group are just as scattered as before and the standard deviation has not moved at all.

An error bar can also be the full range (minimum to maximum), and box-plot whiskers have their own conventions. [Correll and Gleicher 2014](https://graphics.cs.wisc.edu/Papers/2014/CG14/Preprint.pdf) went through four years of IEEE information visualization conference papers. Among the papers that plotted means, nearly half did not say what their error bars were. These were people who study chart design for a living.

Switch the error bar on the same data and it can look like a different conclusion:

```diagram
title: Same data, different error bar, different-looking conclusion
desc: Groups A and B have 25 people each, means of 100 and 110 and a standard deviation of 20. With plus or minus 1 standard deviation the two bars overlap heavily; with plus or minus 1 standard error they do not touch; with 95% confidence intervals they overlap by about 40%. The test of the difference is p of about 0.08 in all three.
caption: Illustrative data. 25 people per group, means of 100 and 110, standard deviation 20.
---
<svg viewBox="0 0 440 380">
  <text class="dg-sub" x="40" y="32" text-anchor="end" dominant-baseline="central">Score</text>
  <line class="dg-grid" x1="48" y1="100" x2="428" y2="100"/>
  <line class="dg-grid" x1="48" y1="180" x2="428" y2="180"/>
  <line class="dg-grid" x1="48" y1="260" x2="428" y2="260"/>
  <text class="dg-sub" x="40" y="100" text-anchor="end" dominant-baseline="central">120</text>
  <text class="dg-sub" x="40" y="180" text-anchor="end" dominant-baseline="central">100</text>
  <text class="dg-sub" x="40" y="260" text-anchor="end" dominant-baseline="central">80</text>

  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="88" y1="100" x2="88" y2="260"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="81" y1="100" x2="95" y2="100"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="81" y1="260" x2="95" y2="260"/>
    <circle class="dg-point" cx="88" cy="180" r="5"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="132" y1="60" x2="132" y2="220"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="125" y1="60" x2="139" y2="60"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="125" y1="220" x2="139" y2="220"/>
    <circle class="dg-point" cx="132" cy="140" r="5"/>
  </g>

  <g class="dg-c-accent">
    <line class="dg-plot-line" x1="218" y1="164" x2="218" y2="196"/>
    <line class="dg-plot-line" x1="211" y1="164" x2="225" y2="164"/>
    <line class="dg-plot-line" x1="211" y1="196" x2="225" y2="196"/>
    <circle class="dg-point" cx="218" cy="180" r="5"/>
    <line class="dg-plot-line" x1="262" y1="124" x2="262" y2="156"/>
    <line class="dg-plot-line" x1="255" y1="124" x2="269" y2="124"/>
    <line class="dg-plot-line" x1="255" y1="156" x2="269" y2="156"/>
    <circle class="dg-point" cx="262" cy="140" r="5"/>
  </g>

  <g class="dg-c-s1">
    <line class="dg-plot-line dg-plot-line--thin" x1="348" y1="147" x2="348" y2="213"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="341" y1="147" x2="355" y2="147"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="341" y1="213" x2="355" y2="213"/>
    <circle class="dg-point" cx="348" cy="180" r="5"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="392" y1="107" x2="392" y2="173"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="385" y1="107" x2="399" y2="107"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="385" y1="173" x2="399" y2="173"/>
    <circle class="dg-point" cx="392" cy="140" r="5"/>
  </g>

  <text class="dg-sub" x="88" y="284" text-anchor="middle" dominant-baseline="central">A</text>
  <text class="dg-sub" x="132" y="284" text-anchor="middle" dominant-baseline="central">B</text>
  <text class="dg-sub" x="218" y="284" text-anchor="middle" dominant-baseline="central">A</text>
  <text class="dg-sub" x="262" y="284" text-anchor="middle" dominant-baseline="central">B</text>
  <text class="dg-sub" x="348" y="284" text-anchor="middle" dominant-baseline="central">A</text>
  <text class="dg-sub" x="392" y="284" text-anchor="middle" dominant-baseline="central">B</text>

  <text class="dg-label" x="110" y="320" text-anchor="middle" dominant-baseline="central">±1 SD</text>
  <text class="dg-sub" x="110" y="344" text-anchor="middle" dominant-baseline="central">Heavy overlap</text>
  <text class="dg-label dg-text--accent" x="240" y="320" text-anchor="middle" dominant-baseline="central">±1 SE</text>
  <text class="dg-sub dg-text--accent" x="240" y="344" text-anchor="middle" dominant-baseline="central">Not touching</text>
  <text class="dg-label" x="370" y="320" text-anchor="middle" dominant-baseline="central">95% CI</text>
  <text class="dg-sub" x="370" y="344" text-anchor="middle" dominant-baseline="central">~40% overlap</text>
</svg>
```

All three panels show the same data, and the test of the group difference gives p≈0.08 in each. A p-value is the chance of seeing a gap this large if the two groups did not really differ; by convention, below 0.05 counts as "significant." Looking at the middle panel, readers are most likely to conclude "the groups are clearly apart, so the difference must be significant." Looking at the left one, they may conclude "the groups are basically the same." None of the panels is drawn wrong. What is wrong is a caption that never tells the reader which kind of bar this is.

## Where readers go wrong

### Judging significance by overlap

The most common reading is to check whether the two error bars touch: touching means no difference, separated means a difference. This rule of thumb is widespread in medicine, and both kinds of bar break it. Belia and colleagues summarize the benchmarks Cumming and Finch worked out, which hold for independent groups of at least 10 each with bars of similar width:

- **When 95% confidence intervals just touch**, p is about 0.006, far stricter than 0.05. Only when the overlap is about a quarter of one whole interval's length (top to bottom), or half of one arm, is p roughly 0.05.
- **When standard error bars just touch**, p is about 0.16, nowhere near significant. The two SE bars need a gap of about one standard error for p to be roughly 0.05.

So the same "touching counts" intuition is too strict for confidence intervals and too lenient for standard errors. Belia's experiment caught exactly this pattern: authors who saw confidence intervals dragged the groups too far apart, with an average answer equivalent to p≈0.009, while those who saw standard errors dragged them too close, equivalent to p≈0.11. About three in ten authors, whichever bar they saw, positioned the two bars to just touch.

There is a subtler trap. When the same people are measured twice (a pre-test and a post-test), the error bars on the two separate means cannot be compared at all. Those bars ignore the fact that each person's two scores move together. Belia showed some authors exactly this kind of pre/post chart, and only about one in ten noticed that the task could not be solved.

### Taking a confidence interval for the range of individual outcomes

The second mistake is even more common: readers see a narrow confidence interval and assume "most people's results fall in here." [Hofman, Goldstein and Hullman 2020](https://mucollective.northwestern.edu/files/2020-Visualizing-Inferential-Uncertainty.pdf) set up a boulder-sliding contest on ice: participants could pay to rent a "special boulder" that slides farther on average. With the same underlying data, half saw 95% confidence intervals and half saw 95% prediction intervals, and then estimated how often the special boulder would win against an opponent. The true chance was 57%. Those who saw confidence intervals guessed 86% on average, close to a sure win; those who saw prediction intervals also guessed high, but much closer. Stretching the confidence-interval chart's vertical axis so the intervals looked less separated helped only a little; prediction intervals, or an animation cycling through possible individual outcomes frame by frame, came closest to the right answer.

This is not only a lay problem. [Zhang et al. 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10438372/), three preregistered experiments in *PNAS*, recruited medical providers with prescribing privileges, data scientists at a large software company and tenure-track university faculty. All three groups overestimated treatment effects when shown charts with standard errors only. Among the medical providers who saw the standard-error chart first, only about a third could later say correctly what the error bars had represented.

Run the numbers on the illustrative chart above and the point becomes concrete. Groups A and B differ by 10 points on average, with a standard deviation of 20. Assuming scores are normally distributed, pick one person at random from each group, and the person from B scores higher only 64% of the time. The average gap is real, yet for individuals it goes the other way more than one time in three. Nobody looking only at the middle, standard-error panel would guess that.

### Bars plus error bars: the bar adds two problems of its own

The most common partner for an error bar is a bar chart. Correll and Gleicher ran 240 online participants through experiments comparing it with gradient plots, violin plots and box plots, and found two extra problems that come from the bar itself:

- **Values inside the bar look more likely.** When a possible outcome sat below the mean, inside the bar, participants judged it more likely than an outcome the same distance above. The data were symmetric, but the bar's shape made the region below the mean feel like where the data "live." Correll and Gleicher cite Newman and Scholl 2012, who first found this within-the-bar bias on ordinary bar charts of averages; Correll and Gleicher confirmed it holds for inference tasks too.
- **Only "inside or outside."** The end of an error bar is a hard edge, so readers only judge whether a value is in range or not. When comparing two groups, participants looking at bars predicted larger differences than those looking at other charts, and were more confident too, even on trials where the difference was not significant.

Would it help to remove the error bars and state the margin of error in text below the chart? In the experiment the bias did disappear, but participants then got worse at even the basic task of following the sample mean, while becoming more confident.

A better fix is to use shapes that are symmetric around the mean and fade or taper outward, such as gradient plots and violin plots. Readers stopped leaning toward the inside of the bar and were more cautious about non-significant differences. [Helske et al. 2021](https://arxiv.org/pdf/2002.07671) tested 114 statistically literate researchers and found the same direction. A classic confidence-interval plot makes confidence drop sharply around p=0.05, the so-called cliff effect. With gradient and violin plots, the cliff was about half as steep.

Error bars are not useless. [Hullman, Resnick and Adar 2015](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0142444) compared error bars, violin plots and animated draws: when readers only had to estimate a single group's mean, error bars did as well as or better than the alternatives. They fell behind when readers had to compare two groups or estimate the probability that B beats A. Correll and Gleicher also note that readers trust familiar charts more, so switching to an unfamiliar form has a cost.

## Leaving out error bars does not make the problem go away

At this point some people decide to skip error bars altogether, and in practice most charts do. [Hullman 2020](https://arxiv.org/pdf/1908.01697) examined a month of charts from publishers of data journalism, social surveys and economic statistics: most were meant to support inferences, yet only about 3% showed uncertainty visually. The reason authors gave most often was fear of confusing or overwhelming readers.

The experiments above show, though, that without error bars, or with only narrow confidence intervals, readers fill in an impression of "a solid effect that works for everyone." The job is to pick the right kind of bar and label it clearly.

## Choose the error bar by the reader's decision

First write down what decision the reader will make after seeing the chart, then pick the bar. There are fewer kinds of decision than kinds of chart; roughly three:

| What the reader decides | Example | What to draw |
|---|---|---|
| Whether the group averages differ, and by how much | Policy evaluation, overall conversion in an A/B test | Dots with 95% confidence intervals; if readers must judge the gap, plot the difference and its confidence interval directly |
| How much difference it makes to one person (or one occasion) | Whether a patient should take a drug, whether I should switch plans | Dots with 95% prediction intervals or ±1 SD; with few people, plot every data point |
| Both | Research reports, charts for both decision-makers and individuals | Confidence intervals next to the individual points, or a thinner prediction interval drawn outside the confidence interval |

For the second row, choosing between the two: if readers should see where most people will land, draw a 95% prediction interval. A ±1 SD bar is shorter and, for normally distributed data, covers only about two thirds of people, so if you use it, say so in the caption so readers do not take it as the range for most people.

Once you have chosen, avoid bars where you can. Show the mean as a dot and the uncertainty as a line or gradient; keep bars for quantities that really need length, such as totals counted from zero. Deciding what judgment the chart supports is the same idea as in [Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en).

## Things you can do tonight: fix one chart with error bars

Take a recent chart of yours that has error bars and work through it in order:

1. **Add one sentence to the caption saying what the error bars are.** For example: "Dots are means; error bars are 95% confidence intervals; n=36 per group." For standard errors, write "±1 standard error," never just "error bars." Put this on the first line of the caption, not in the body text or an appendix.
2. **Write down the reader's decision for yourself.** Put it in your draft or notes, not in the finished chart. One sentence is enough: "Readers need to judge whether the new plan's average conversion is higher" or "Readers need to judge whether switching plans will help them." If you cannot write it, do not pick a bar yet.
3. **Swap the bar using the table above.** If you drew standard errors but readers need to judge individual effects, switch to standard deviations or prediction intervals, or plot every data point as a small semi-transparent dot.
4. **Replace bars with dots.** Delete the bars and keep only the mean and its uncertainty; keep a bar only when its length means something (such as a total).
5. **For pre/post or repeated-measures charts, plot the difference.** Compute each person's post-minus-pre score and plot the mean of that difference with its confidence interval, instead of letting readers compare the error bars on two separate means.
6. **Do not make readers judge significance from overlap.** If the conclusion depends on whether there is a difference, put the difference and its p-value or confidence interval in a sentence just below the title.
7. **Test one question on someone who has not seen the chart.** Ask: "If you pick one person from group B at random, how likely are they to do better than someone from group A?" If the answer is clearly too high, your chart is making the effect look more reliable than it is.

For where to place captions and labels and how to keep them close to the data, see [Where the Words Go: Direct Labels, Legends, Leader Lines and How Much to Annotate](/posts/design/2026-12-10-infographic-annotation-legends-en). To let readers literally count chances, another post in this series, "[Drawing probability as something you can count,](/posts/design/2026-12-10-infographic-countable-probability-en)" covers showing probability as 100 dots.

## Self-check

**Question 1:** A drug study report shows two bars whose error bars are unlabeled and just touch. The conclusion says "no significant difference between groups." How would you respond?

<details>
<summary>Suggested answer</summary>

First ask what the error bars are. If they are 95% confidence intervals, just touching means p is about 0.006, which is significant. If they are standard errors, just touching means p is about 0.16, and the conclusion holds. Then ask whether the same people were measured twice: if so, the two separate error bars cannot be compared and you need the confidence interval of the difference. The chart alone cannot settle it; ask the authors to state the error-bar type and group sizes in the caption.

</details>

**Question 2:** You are making a chart for a gym showing that a new class lowered members' body fat by 1.5 percentage points on average, with a sample of 2,000 and a very narrow 95% confidence interval. Marketing wants to put it in an ad that says "every member slimmed down." How would you change the chart?

<details>
<summary>Suggested answer</summary>

The interval is narrow because the sample is large; it says the average really went down, not that everyone's did. The ad's readers (prospective members) are deciding "will I lose fat if I join," an individual-level question, so draw a prediction interval or the distribution of each member's change, showing how many did not go down. The slogan should also be reworded as a statement about the average.

</details>

**Question 3:** Your manager says, "Error bars clutter the chart and readers don't understand them. Take them out." How would you reply?

<details>
<summary>Suggested answer</summary>

Removing them does not make readers uncertain; it makes them assume the effect is solid. In the experiments, people shown only narrow confidence intervals, or no range at all, overestimated effects. What you can do is switch to an easier-to-read form: dots instead of bars, a caption that says what the error bars are, and data points or prediction intervals when readers need to judge individual effects.

</details>

## References

- Belia, S., Fidler, F., Williams, J., & Cumming, G. (2005). [Researchers Misunderstand Confidence Intervals and Standard Error Bars](https://www.edmeasurement.net/5245/Belia-2005-CIs-SEs.pdf). *Psychological Methods*, 10(4), 389–396.
- Correll, M., & Gleicher, M. (2014). [Error Bars Considered Harmful: Exploring Alternate Encodings for Mean and Error](https://graphics.cs.wisc.edu/Papers/2014/CG14/Preprint.pdf). *IEEE TVCG*, 20(12).
- Hofman, J. M., Goldstein, D. G., & Hullman, J. (2020). [How Visualizing Inferential Uncertainty Can Mislead Readers About Treatment Effects in Scientific Results](https://mucollective.northwestern.edu/files/2020-Visualizing-Inferential-Uncertainty.pdf). CHI 2020.
- Zhang, S., Heck, P. R., Meyer, M. N., Chabris, C. F., Goldstein, D. G., & Hofman, J. M. (2023). [An illusion of predictability in scientific results: Even experts confuse inferential uncertainty and outcome variability](https://pmc.ncbi.nlm.nih.gov/articles/PMC10438372/). *PNAS*, 120(33).
- Helske, J., Helske, S., Cooper, M., Ynnerman, A., & Besançon, L. (2021). [Can visualization alleviate dichotomous thinking? Effects of visual representations on the cliff effect](https://arxiv.org/pdf/2002.07671). *IEEE TVCG*, 27(8).
- Hullman, J., Resnick, P., & Adar, E. (2015). [Hypothetical Outcome Plots Outperform Error Bars and Violin Plots for Inferences about Reliability of Variable Ordering](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0142444). *PLOS ONE*, 10(11).
- Hullman, J. (2020). [Why Authors Don't Visualize Uncertainty](https://arxiv.org/pdf/1908.01697). *IEEE TVCG*, 26(1).
