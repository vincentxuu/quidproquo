---
title: "Should a Chart Title State the Conclusion? Less Effort, Better Recall, and the Risk of Steering Readers"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, misinformation, journalism, user-research]
lang: en
series:
  name: "Infographic Design"
  order: 24
tldr: "Conclusion titles make a chart feel easier and look better, and they are what readers remember, but they did not raise comprehension accuracy or credibility. When a title picks one side or claims something the chart does not show, readers recall the title's message and still call the chart neutral. Write a conclusion when the chart has one obvious point, using only what the chart shows and covering both sides; for contested topics or decisions readers must weigh themselves, use a topic or a question, and check by covering the title and asking whether the chart says that sentence on its own."
description: "Topic titles, conclusion titles or question titles for charts: the evidence on conclusion titles (less effort, better recall, no gain in accuracy), the experiments on slanted titles (Kong 2018, 2019), what readers believe when a caption and chart disagree (Kim 2021), and a decision table for when to state a conclusion and when to ask a question."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-conclusion-titles)

You've finished a chart. The title could say "Monthly sign-ups, Plan A and Plan B", or it could say "Plan B tripled in eight months". Most data visualization and evaluation advice favours the second ([Wanzer et al. 2021](https://doi.org/10.1016/j.evalprogplan.2020.101896) open by summarising it): put the conclusion in the title so readers get the point at a glance.

Half of that advice holds up. The title is what readers look at most and remember most, so a conclusion placed there does get carried away. The other half rarely comes up: give the same chart two titles with opposite slants, and readers walk away with opposite messages. Most of them still describe the chart as neutral ([Kong, Liu & Karahalios 2018](https://www.hidykong.com/papers/Kong-CHI18.pdf)).

So the answer depends on the situation. If the chart has one obvious point and you want readers to take it away, write the conclusion, using only what the chart shows and covering both sides. If the topic is contested or readers have to weigh the trade-off themselves, write a topic or a question. Charts get screenshotted and reshared with a new line of text on top; the researchers' own inference is that changing the text beside a chart may shift its message as much as changing the chart ([Kong et al. 2019](https://hidykong.com/papers/Kong-CHI19-titles.pdf)). How far a title can steer readers is a practical question for anyone who posts charts online.

## One chart, four titles

Start with an example. The data below are illustrative: monthly new sign-ups for two plans from January to August.

```diagram
title: Plan A still leads; Plan B closed to within 200 in eight months
desc: Plan A's monthly sign-ups stay flat between 900 and 960; Plan B rises from 250 to 760, so by August the gap is 200.
caption: Illustrative data; the y-axis starts at 0.
---
<svg viewBox="0 0 640 340">
  <text class="dg-small" x="64" y="32" dominant-baseline="central">New sign-ups per month</text>
  <line class="dg-grid" x1="72" y1="60" x2="508" y2="60"/>
  <line class="dg-grid" x1="72" y1="120" x2="508" y2="120"/>
  <line class="dg-grid" x1="72" y1="180" x2="508" y2="180"/>
  <line class="dg-grid" x1="72" y1="240" x2="508" y2="240"/>
  <text class="dg-small" x="64" y="60" text-anchor="end" dominant-baseline="central">1000</text>
  <text class="dg-small" x="64" y="120" text-anchor="end" dominant-baseline="central">750</text>
  <text class="dg-small" x="64" y="180" text-anchor="end" dominant-baseline="central">500</text>
  <text class="dg-small" x="64" y="240" text-anchor="end" dominant-baseline="central">250</text>
  <text class="dg-small" x="64" y="300" text-anchor="end" dominant-baseline="central">0</text>
  <line class="dg-axis" x1="72" y1="300" x2="508" y2="300"/>

  <g class="dg-c-s1">
    <polyline class="dg-plot-line dg-plot-line--thin" points="80,84 140,79.2 200,81.6 260,74.4 320,76.8 380,72 440,74.4 500,69.6"/>
    <text class="dg-sub dg-text--series" x="512" y="68" dominant-baseline="central">Plan A 960</text>
  </g>
  <g class="dg-c-accent">
    <polyline class="dg-plot-line" points="80,240 140,228 200,208.8 260,192 320,170.4 380,151.2 440,132 500,117.6"/>
    <circle class="dg-point" cx="80" cy="240" r="4"/>
    <circle class="dg-point" cx="140" cy="228" r="4"/>
    <circle class="dg-point" cx="200" cy="208.8" r="4"/>
    <circle class="dg-point" cx="260" cy="192" r="4"/>
    <circle class="dg-point" cx="320" cy="170.4" r="4"/>
    <circle class="dg-point" cx="380" cy="151.2" r="4"/>
    <circle class="dg-point" cx="440" cy="132" r="4"/>
    <circle class="dg-point" cx="500" cy="117.6" r="4"/>
    <text class="dg-label dg-text--series" x="512" y="118" dominant-baseline="central">Plan B 760</text>
  </g>

  <text class="dg-small" x="80" y="320" text-anchor="middle" dominant-baseline="central">Jan</text>
  <text class="dg-small" x="140" y="320" text-anchor="middle" dominant-baseline="central">Feb</text>
  <text class="dg-small" x="200" y="320" text-anchor="middle" dominant-baseline="central">Mar</text>
  <text class="dg-small" x="260" y="320" text-anchor="middle" dominant-baseline="central">Apr</text>
  <text class="dg-small" x="320" y="320" text-anchor="middle" dominant-baseline="central">May</text>
  <text class="dg-small" x="380" y="320" text-anchor="middle" dominant-baseline="central">Jun</text>
  <text class="dg-small" x="440" y="320" text-anchor="middle" dominant-baseline="central">Jul</text>
  <text class="dg-small" x="500" y="320" text-anchor="middle" dominant-baseline="central">Aug</text>
</svg>
```

This chart could carry four kinds of title:

| Title type | Title | What readers will probably take away | The problem |
|---|---|---|---|
| Topic | Monthly sign-ups, Plan A and Plan B | They find their own point, usually the most visible rising line | Readers have to judge for themselves; fast and slow readers take away different things |
| Conclusion covering both sides | Plan A still leads; Plan B closed to within 200 in eight months | How the two lines relate | A slightly longer sentence |
| One-sided conclusion | Plan A has led every month | A leads; B's rise is skipped | The sentence is true, but it picks one side |
| Overreach | Plan B's price cut worked; it will overtake A by year end | A cause and a forecast | The chart shows no price cut and no year end |

The third is the hardest to spot. Every word matches the chart, and the author doesn't feel they are steering anyone. In the experiments below, this is exactly the kind of slant that worked best.

## Readers look at the title first and remember it

When people recall a chart, the element they mention most is the title ([Borkin et al. 2016](http://olivalab.mit.edu/Papers/07192646.pdf)). In a set of government-report charts, the same study also found that titles at the top were looked at and described more often than titles at the bottom. The details of that eye-tracking experiment are in the series paper guide "[What Makes a Chart Memorable](/posts/design/2026-12-10-infographic-borkin-memorability-en)".

What level of content the title carries matters too. One experiment asked 302 people to look at line charts and write down their takeaways. When the sentence describing a trend sat in the title, it showed up in readers' takeaways most often; a sentence describing the axes rarely became a takeaway when placed in the title ([Stokes et al. 2022](https://arxiv.org/abs/2208.01780)). The authors therefore recommend putting trends in the title, numbers next to the data point, and external context next to the relevant point.

A 2026 short paper tested 50 news line charts from The New York Times and The Wall Street Journal ([Lim et al. 2026](https://arxiv.org/abs/2609.17485)). With long titles (11 words or more) and titles with evaluative language, the pattern participants identified matched the designer's intended pattern more often. The same paper also found that when the pattern was visually obvious, a short neutral title was enough for readers to see it.

Taken together, a conclusion title does lead readers to the point you want. The trouble is that this pull works in any direction.

## The benefit is smaller than expected: less effort, nicer look, no gain in accuracy

Does a conclusion in the title make readers more accurate? An online experiment with 238 participants compared the two kinds of title directly ([Wanzer et al. 2021](https://doi.org/10.1016/j.evalprogplan.2020.101896)). Participants read an evaluation report on a fictional tutoring programme. One group's chart title read "Average English GPA of Students from Before to After the Program"; the other stated the result: more students in the treatment group improved their English GPA than in the control group.

The conclusion-title group reported less mental effort (on a 9-point scale, the mean fell from 3.95 to 3.35) and rated the charts as more attractive. Accuracy, response time, credibility of the results and overall judgement of the programme's effectiveness did not differ between the groups. The authors' advice is that conclusion titles are worth considering because they ease the reader's effort, but they did not improve accuracy.

Keep the limits in mind. The chart stayed on screen while participants answered, so they could look things up; the programme was fictional; and the MTurk sample was younger and more educated than the US population. Under those conditions there was little room for a title to help. There was also a result the authors could not explain: the same conclusion title worked in opposite directions depending on the chart type. With a simple line chart, the conclusion title made readers see the programme as less effective; with a complex stacked bar chart, it made them see it as more effective.

The authors noted one more thing: in their study, conclusion titles did not make readers accept the message without thinking. But here the conclusion title agreed fully with the chart. When the title and chart say different things, the results change.

## The risk: readers follow the title and still call the chart neutral

### Same chart, opposite titles

Kong and colleagues' 2018 experiment used two charts on contested topics: Syrian refugees accepted by country, in numbers and as a share of population, and fifty years of the US defence budget. Each chart showed two variables, one supporting a policy and one opposing it.

Take the defence budget. In constant dollars it rises; as a share of GDP it falls. The researchers wrote two parallel titles for each chart, each picking one variable. For example, "Defense budget on a steady decrease as a percentage of GDP over the past 50 years" against "Defense budget on an increase in constant dollars heading towards $500 billion by 2019". Both titles are true.

What participants wrote as the chart's main message clearly followed the title. Among the answers that took a side, [about three in four matched the title's slant](https://www.hidykong.com/papers/Kong-CHI18.pdf). Asked how neutral the information was, about eight in ten said it was neutral, whether or not the title agreed with their own view. Nearly half gave the same reason: it just presented statistics. One wrote, "it is statistics not someones opinion".

The most telling detail is this. Quite a few participants said afterwards they did not remember the title, yet the "main message" they wrote was the title's sentence. One participant wrote:

> the title was not important enough to save to memory. graph more important.

The main message that participant wrote down was almost word for word the title they had seen.

In their discussion the authors argue that the most dangerous titles are not the loud ones but the ones that mention a single variable and look the most neutral. Readers connect the dots themselves and reach a conclusion the title never states. Another finding deserves attention from anyone who makes charts: when participants were asked to write a "neutral" title for a chart, many still wrote titles leaning toward their own prior view. The person steering the reader is often not a propagandist but the author.

### When the title says the opposite of the chart

A year later the same team made the mismatch larger ([Kong, Liu & Karahalios 2019](https://hidykong.com/papers/Kong-CHI19-titles.pdf)). In one condition, the chart used colour and solid lines to emphasise one side while the title described the other. In a more extreme condition, the side the title described was removed from the chart entirely.

The more clearly the title contradicted the chart, the less readers trusted the data, the chart and the title, with the title losing the most. For the defence budget chart, more people also called it biased (not for the refugee chart). Yet in every condition, between roughly 70% and nearly 90% still called the information neutral. Most people recalled only the topic; among those who recalled a specific message, 133 matched the title and only 68 matched the chart.

This study had no condition where the title and chart agreed, as the authors themselves note, so it cannot say how many more readers a contradicting title pulls away than an agreeing one. Both studies used only two charts, both on contested topics, with US online samples.

### When the caption disagrees, readers may trust the chart

Another experiment points the other way ([Kim, Setlur & Agrawala 2021](https://arxiv.org/abs/2101.08235)). The researchers first asked people to mark the most prominent features of line charts, then wrote different captions for the same chart, placed below it, and asked a new group to write down what they remembered.

When the caption described the chart's most prominent feature, readers' takeaways were the most consistent. When the caption described a small, low-prominence bump, readers went with the chart and wrote down the most prominent feature instead. A caption that only described the axes had the same effect as no caption at all. Adding outside context to the caption (for example "due to the 2008 financial crisis") made readers more likely to take that feature as the point.

This doesn't fully contradict Kong, because the conditions differ. Kim used captions below the chart, neutral topics and templated sentences; Kong used titles above the chart, contested topics and charts where both sides had numbers behind them. Taken together, the two lines of work leave chart makers with one shared conclusion: the title and the chart should point at the same thing. When they don't, readers may follow the title or the chart, you can't control which, and most won't notice: in Kong 2019, seventy to nearly ninety percent of each group still called the information neutral.

## When to state a conclusion, when to ask a question

Based on the evidence above, here is my decision table. The first four rows have experiments behind them. The fifth row, using a question as the title, has not been tested directly; it follows from Kong's design suggestions, which are to let readers see the chart before the title or to have readers write their own title.

| Situation | What the title says | Example | Basis |
|---|---|---|---|
| The chart has one obvious point you want readers to take away (reports, figures in technical posts) | A conclusion: name the variable and the direction, ideally with one number | "The new API's p95 latency fell from 420 to 180 ms" | Stokes 2022: trends in the title are taken away most often; Wanzer 2021: less effort for readers |
| The chart holds two facts pointing opposite ways (two variables, two metrics) | A conclusion that covers both; if it won't fit, one in the title and the other in a subtitle | "Plan A still leads; Plan B closed to within 200 in eight months" | Kong 2018: one-sided titles steer readers |
| The point you want to make is not visually prominent | Fix the chart first: crop, add an accent colour, annotate until it stands out, then write the conclusion | Zoom into the 2009 dip, then title it "Tourist numbers fell in 2009" | Kim 2021: when the caption names a low-prominence feature, readers follow the chart |
| The conclusion needs information outside the chart (a cause, a policy, a forecast) | The title says only what the chart shows; put the cause in a subtitle or the text, with a source | Title "Plan B accelerated from March", subtitle "the same month a student price launched (see text)" | Kim 2021: outside context strengthens a caption, which is why you should say which parts come from outside the chart |
| The topic is contested, or readers must weigh it against their own situation (policy, vendor choice) | A topic or a question, with both sides' numbers labelled on the chart | "Price and latency of three clouds: which is cheapest at your traffic?" | Design suggestions in Kong 2018 and 2019; untested |
| Readers come to look up numbers (dashboards, reference tables, appendices) | A topic | "Monthly electricity use by county, 2026" | Lookup needs no steering; Kim 2021 also found axis-only text did not change takeaways |

A question is not automatically safe. "Is Plan B about to overtake A?" leans just as much as a conclusion does. To keep a question neutral, ask about the judgement readers need to make, and let the numbers for both sides on the chart supply the answer.

Slide titles add the complication of an audience listening while they look. The series has a separate post on that: "[Write the Slide Title as a Conclusion: The Assertion–Evidence Experiments, the Counter-Evidence, and How to Revise a Deck](/posts/design/2026-12-10-infographic-assertion-evidence-slides-en)".

## A check before you publish: cover the title. Does the chart say that sentence on its own?

Once the title is written, run these three steps. They take under ten minutes.

1. **Show it with the title covered.** Hide the title (crop the screenshot or cover it with a sticky note). Show the chart for 10 seconds to someone who hasn't seen it and ask, "What is this chart saying?" Write down the answer and compare it with your title. If it's the same point, you pass. If they name the other line or another feature, your title is competing with the chart; go back to the third row of the table and fix the chart first.
2. **Match it word by word.** Can you find every noun in the title on the chart? Can you see every verb (rises, leads, falls) in the chart? Words like "because", "led to", "worked" or "will" usually have nothing on the chart behind them; move them to a subtitle or the text.
3. **Look for the other side.** Is there a second variable, a second line or a second way of counting (amount versus share, total versus rate) pointing the opposite way? If so, put it in the title or subtitle. This step is aimed at the one-sided title where every word is true.

There is one precondition: the check assumes the chart itself is honest. An audit of Korean newspapers' COVID-19 graphs in 2020 describes a chart of cumulative cases in Seoul. The dates on its x-axis were actually 14, 20 and 1 days apart but were laid out as if evenly spaced. As a result, an outbreak still accelerating in its last days looked as if it were levelling off ([Kwon et al. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7930526/)). Paired with the title "Outbreak slowing", that chart would pass all three steps. So check that the axis is evenly spaced and where the y-axis starts before you check the title.

## Limits of this evidence

- **Almost all participants read English.** There is no direct research on how Chinese readers handle conclusion titles. Chinese titles tend to be shorter, and the line between topic and conclusion falls differently, so carry these results over with caution.
- **Two charts on contested topics.** Both Kong studies rest on the refugee chart and the defence budget chart, and the authors say the results should not be extended to other chart types. On less political topics, readers' prior views are weaker and the results may differ.
- **Participants paid attention on screen.** Most experiments used paid online participants looking at a chart and answering questions. Real readers scroll past in a feed and may read only the title; the title's influence may be larger, but nobody has measured that directly.
- **The newest study is small.** Lim 2026 is a short paper and did not test the effects of title length and tone separately, so treat it as directional.

## Self-check: rewrite three titles

Each chart below has a problematic title. Rewrite it yourself before reading the suggested answer.

**1.** A line chart shows a service's monthly API error count and error rate for 2026. Traffic tripled over the year; the error count rose with it, and the error rate fell from 0.8% to 0.3%. The title reads "API errors surge".

<details>
<summary>Suggested answer</summary>

A one-sided conclusion: the error count did rise, but the title picks one side. Rewrite as "Traffic tripled and error counts rose with it, but the error rate fell from 0.8% to 0.3%". If the chart is meant to answer "has the service become more stable?", the error rate should be the main line and the count goes in the subtitle.

</details>

**2.** A bar chart compares employees' average self-rated productivity before and after the company went remote (5-point scale, 3.4 to 3.7). The title reads "Remote work raised productivity".

<details>
<summary>Suggested answer</summary>

Overreach: the chart shows only self-ratings, not actual output, and "raised" implies a cause with no comparison group on the chart. Rewrite as "After going remote, employees' average self-rated productivity rose from 3.4 to 3.7". If you want to discuss causes, do it in the text and address other explanations.

</details>

**3.** A chart lays out monthly cost and average latency for three cloud providers at three traffic levels. Provider C is cheapest at low traffic but has the highest latency; A has the lowest latency and the highest price. The title reads "C is the best choice".

<details>
<summary>Suggested answer</summary>

"Best" depends on whether the reader cares more about price or latency and how much traffic they have; this chart is for readers to weigh the trade-off themselves. Rewrite as a topic plus a question: "Cost and latency of three clouds: which is cheapest at your traffic?", and label each number directly on the chart. If the post does make a clear recommendation (say, "choose C below 10 million requests a month"), put that condition in the title and then state the conclusion.

</details>

If you haven't read the series overview, start with the [series overview](/posts/design/2026-12-10-infographic-design-series-intro-en). The point that readers often remember the title rather than the data also comes up in [Clicked, remembered, understood are three different goals](/posts/design/2026-12-10-infographic-click-remember-understand-en). The title carries the trend; for how numbers and context attach to the chart itself, see "[Where the Words Go: Direct Labels, Legends, Leader Lines and How Much to Annotate](/posts/design/2026-12-10-infographic-annotation-legends-en)".

## References

- Kong, H.-K., Liu, Z., & Karahalios, K. (2018). [Frames and Slants in Titles of Visualizations on Controversial Topics](https://www.hidykong.com/papers/Kong-CHI18.pdf). *CHI 2018*. DOI: [10.1145/3173574.3174012](https://doi.org/10.1145/3173574.3174012)
- Kong, H.-K., Liu, Z., & Karahalios, K. (2019). [Trust and Recall of Information across Varying Degrees of Title-Visualization Misalignment](https://hidykong.com/papers/Kong-CHI19-titles.pdf). *CHI 2019*. DOI: [10.1145/3290605.3300576](https://doi.org/10.1145/3290605.3300576)
- Kim, D. H., Setlur, V., & Agrawala, M. (2021). [Towards Understanding How Readers Integrate Charts and Captions: A Case Study with Line Charts](https://arxiv.org/abs/2101.08235). *CHI 2021*.
- Wanzer, D. L., Azzam, T., Jones, N. D., & Skousen, D. (2021). [The role of titles in enhancing data visualization](https://doi.org/10.1016/j.evalprogplan.2020.101896). *Evaluation and Program Planning*, 84. Data and materials: [OSF](https://osf.io/hq824/)
- Borkin, M. A., et al. (2016). [Beyond Memorability: Visualization Recognition and Recall](http://olivalab.mit.edu/Papers/07192646.pdf). *IEEE TVCG*, 22(1).
- Stokes, C., Setlur, V., Cogley, B., Satyanarayan, A., & Hearst, M. A. (2022). [Striking a Balance: Reader Takeaways and Preferences when Integrating Text and Charts](https://arxiv.org/abs/2208.01780). *IEEE TVCG*, 29(1).
- Lim, J., Pandey, T., Wang, A. Z., & Quadri, G. J. (2026). [Quick-View Takeaways: How Does Title Framing Influences Pattern Identification in Line Charts?](https://arxiv.org/abs/2609.17485) arXiv:2609.17485.
- Kwon, O. N., et al. (2021). [Graphs in the COVID-19 news: A mathematics audit of newspapers in Korea](https://pmc.ncbi.nlm.nih.gov/articles/PMC7930526/). *Educational Studies in Mathematics*, 108.
