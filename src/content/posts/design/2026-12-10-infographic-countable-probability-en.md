---
title: "Drawing Probability as Something You Can Count: Icon Arrays, Quantile Dotplots, HOPs, and the Chance of Rain"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, probability, user-research]
lang: en
series:
  name: "Infographic Design"
  order: 46
tldr: "When you report a probability, first write how many times out of 100 comparable cases it happens, then draw it as dots people can count: a 10×10 icon array for a single probability, a 20-dot quantile dotplot for a forecast range. These charts beat density plots by only 1–3 percentage points, and a text summary like \"wins 85 in 100 outcomes\" earns as much trust; when you draw a range, say what it is a range of and how likely the value is to land inside it."
description: "How forecasts and model outputs can get readers to read likelihood correctly: the misreading of rain probability and a government \"clarification\" that got it wrong, the evidence and effect sizes for icon arrays, quantile dotplots, and HOPs (hypothetical outcome plots), and the three things a range needs to state."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-countable-probability)

What does "a 30% chance of rain tomorrow" mean? In a 2005 study, Gerd Gigerenzer's team stopped people at random on the streets of five cities (Amsterdam, Athens, Berlin, Milan, and New York) and asked exactly that. [Only in New York did a majority give the standard meteorological meaning](https://library.mpib-berlin.mpg.de/ft/gg/GG_30_Chance_2005.pdf): on days with weather like today, it rains the next day 3 times out of 10. The most common answer among Europeans was "it will rain 30% of the time tomorrow," followed by "it will rain in 30% of the area."

In Taiwan, someone tried to clear this up. In 2022 the Ministry of Education posted on Facebook that there are two international definitions of rain probability, "area" and "chance," and [that the United States uses the area definition](https://www.storm.mg/lifestyle/4262943) (in Chinese). The clarification was itself wrong. The US National Weather Service (NWS) says plainly that the probability of precipitation is [the chance that a given point in the forecast area gets a measurable amount of rain](https://www.weather.gov/ffc/pop). Teaching material from the NWS office in Paducah [states outright that 40% does not mean "40% of the area will get rain"](https://www.weather.gov/media/pah/WeatherEducation/pop.pdf). Area does enter the forecaster's arithmetic: they multiply how certain they are that rain will form by how much of the area they expect it to cover. But the number that comes out and gets published is still the chance of rain at the point where you are standing.

Wu Der-rong, former director of Taiwan's Central Weather Bureau forecast center, got it right in one sentence when a reporter asked: a 10% chance of rain in Taipei means ["in 100 similar atmospheric situations, it rains 10 times"](https://www.nownews.com/news/6144348) (in Chinese). Gigerenzer's paper reaches the same conclusion: when experts state a probability, they need to say what it is a percentage *of*, the reference class.

Drawing probability well starts from that same phrase: how many times out of 100.

## Why draw something countable

A lone percentage leaves readers to decide for themselves what the 30% is 30% of. Rewrite it as "30 days out of 100" and the reference class is right there in the sentence. Charts work the same way: break the probability into dots someone can count, and the reader sees "this many times out of that many," instead of estimating the area under a curve.

Three techniques are in common use, and they differ in what they show:

| Technique | Best for | What it looks like | Limitation |
|---|---|---|---|
| Icon array | A single probability or risk: will it happen? | 100 squares, 30 shaded | Shows only one proportion |
| Quantile dotplot | The likely range of one number: minutes until the bus, vote counts | A stack of 20 dots, each one possible outcome | Too many dots and nobody counts |
| HOPs (hypothetical outcome plots) | Comparing two or more numbers: the chance that B beats A | An animation that shows a new possible outcome every 0.4 seconds | Can't be printed; needs viewing time |

## Icon arrays: one square per person or day

Icon arrays are the standard format in medical risk communication: 100 small figures, 8 of them shaded, meaning 8 people in 100 experience some outcome. In a 2009 experiment with older adults and university students, Galesic, Garcia-Retamero, and Gigerenzer found that [icon arrays made people with both low and high numeracy more accurate](https://pure.mpg.de/rest/items/item_2099767_4/component/file_2562291/content), even when the numbers were already written in an easy-to-read form. The same study saw two side effects. Risks shown as icon arrays seemed less serious than the same risks shown as numbers alone. And switching from 100 icons to 1,000 made the same risk seem more serious.

So the number of icons itself shapes how readers feel. Risks you want people to compare within one report should use the same grid size.

<img src="/images/posts/2026-12-10-infographic-countable-probability/rain-icon-array-en.svg" alt="A 10 by 10 grid of squares. The title reads: 30% chance of rain: of 100 days like tomorrow, about 30 get rain. The first three rows, 30 squares, are dark blue and labeled 30 days with rain; the other 70 are light gray and labeled 70 days without. The subtitle says each square is one day and rain means at least 0.1 mm in the forecast period." width="640" height="440">

Compared with bar charts, icon arrays hold up well. Kandel and colleagues ran two experiments in 2025. The first asked people to [estimate the difference between two risk values](https://arxiv.org/pdf/2509.16465); the second asked them to choose between two drugs based on survival rates. Icon arrays performed consistently on both the estimates and the choices. The study also found that estimating accurately and choosing well did not always line up, and results differed between people with low and high graph literacy.

How much better natural frequencies ("8 in 100 people") really are than percentages, and how much of the effect survives when other teams rerun the experiments, is the subject of the series' reading guide to Gigerenzer's *Risk Savvy*.

## Quantile dotplots: cut a range into 20 dots

Icon arrays handle "will it happen?" When the forecast is a number, such as how many minutes until the bus arrives, you need a different chart.

The usual approach is a bell-shaped density curve, which asks readers to estimate the area under part of it. In their 2016 bus study, Matthew Kay and colleagues replaced the curve with a quantile dotplot. You split the predicted distribution into 20 slices of equal probability and draw one dot for a representative value from each slice. Stacked up, the dots look like a bar chart. If your model gives you a long list of simulated outcomes, take 20 evenly spaced percentiles from it, for example the 2.5th, 7.5th, and so on up to the 97.5th. Each dot is one possible outcome, a 5% chance. To find "the chance the bus arrives within 8 minutes," a reader just counts the dots to the left of 8.

<img src="/images/posts/2026-12-10-infographic-countable-probability/quantile-dotplot-en.svg" alt="A dot distribution chart. The title reads: Leave now and you miss the bus about 3 times in 20. The horizontal axis shows predicted minutes until the bus arrives, from 3 to 19. Twenty dots are stacked between 5 and 17 minutes, clustered at 9 to 11. A dashed line at 8 minutes is labeled You need 8 minutes to walk to the stop. The 3 dots left of the line are orange, labeled 3 dots: bus comes first; the 17 on the right are blue, labeled The other 17: you make it. The subtitle notes the data are fictional." width="640" height="400">

Kay and colleagues had 541 people read bus arrival predictions and answer probability questions. [The 20-dot version produced the steadiest answers](https://www.mjskay.com/papers/chi_2016_uncertain_bus.pdf), roughly 1–3 percentage points more precise than the density plot. With 100 dots the advantage disappeared and people did about as well as with the density plot. The authors' explanation: with that many dots, readers stop counting and go back to judging area.

Do more accurate estimates lead to better choices? In 2018, Fernandes and colleagues turned the same bus scenario into an experiment with real money at stake. Over many rounds, 408 participants decided when to leave for the bus, and better choices earned bigger bonuses. People who saw a 50-dot dotplot [earned on average 97% of the expected payoff of the optimal strategy](https://www.mjskay.com/papers/chi2018-uncertain-bus-decisions.pdf) (what someone who knew the true distribution would choose), 5 percentage points more than a control group that saw only the predicted arrival time, and their decisions were more consistent. A cumulative distribution plot did nearly as well; it draws the chance of the bus arriving "within N minutes" as a curve rising over time. The text-only version of the uncertainty was less stable: results shifted depending on which probability interval the text described.

## HOPs: show one possible outcome at a time

The third approach skips drawing the distribution and uses animation. HOPs (hypothetical outcome plots) show one possible outcome per frame, frame after frame. After a few dozen frames, readers count for themselves how often B came out above A.

In 2015, Hullman, Resnick, and Adar compared HOPs, error bars, and violin plots with 288 people; the animation advanced every 0.4 seconds. On questions comparing two or three values, such as "the chance that B is larger than A," [people using HOPs were more accurate](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0142444). People reading error bars and violin plots did badly on these questions: their mean error was above 36 percentage points on every one. For estimating the average of a single value, though, error bars were more accurate.

The cost of HOPs is time. Accuracy depends on watching enough frames, and they cannot be printed, so they stop working in a PDF or a slide deck. How error bars themselves get misread is covered in the series post "Why error bars are so often misread."

## The effects are small, and text works too

These results are easy to turn into "switch to a dotplot and readers will understand." The effect sizes tell a less dramatic story:

- **Kay 2016's advantage was 1–3 percentage points.** Real, but small.
- **Text summaries earn as much trust.** In 2024, Yang and colleagues had 498 people choose among fictional US presidential election forecast sites over ten rounds. [Over the ten rounds, text summaries and quantile dotplots were the most trusted](https://mucollective.northwestern.edu/files/2024-dice.pdf), clearly more than histogram intervals. Look at how that text was written: "Davis wins 85 in 100 outcomes." It is itself a "how many out of 100" statement. This experiment measured trust, not accuracy.
- **Accurate judgments don't guarantee good decisions.** In 2024, Oral and colleagues ran two preregistered experiments (the analysis plan was published before data collection) comparing quantile dotplots, density plots, and probability bars. Their conclusion: [how well readers estimate probabilities cannot stand in for how well they decide](https://research-portal.uu.nl/ws/portalfiles/portal/239630068/Decoupling_Judgment_and_Decision_Making_A_Tale_of_Two_Tails.pdf). They also describe another study in which readers estimated best with quantile dotplots but decided best with density plots and intervals.

My reading of these three points: what helps readers is mainly the "how many out of 100" framing itself. Drawing it as dots or writing it as a sentence makes little difference; dots add one benefit, which is that readers can count. The field's results still conflict, too. An earlier experiment by Yang and colleagues on the 2022 US midterms found that intervals earned the most trust. A review by Mason and colleagues argues that [the conflicting results](https://arxiv.org/pdf/2411.10482) come mainly from a vague research goal, "helping people make decisions," so different studies end up measuring different things.

The more common problem is not drawing uncertainty at all. Hullman analyzed 612 charts published by news and research organizations in February 2019. Of the 449 meant to support inferences, [only 14 (3%) showed uncertainty](https://arxiv.org/pdf/1908.01697). The most common reason authors gave in her survey was fear of confusing or overwhelming readers. Given the evidence above, that worry has a cheap answer: one sentence saying how many times out of 100.

## When you draw a range, say what the range is

Rain probability is misread because readers don't know what the 30% is 30% of. Ranges have the same problem.

Taiwan's typhoon track-potential map is the most familiar example. According to the Central Weather Administration, the radius of the red circle comes from [the 70th percentile of its official track forecast errors over the past five years](https://www.cwa.gov.tw/V8/C/K/Encyclopedia/typhoon/typhoon-90.txt) (in Chinese). In other words, 70% of past forecast errors were smaller than that distance, so the typhoon's center has roughly a 70% chance of landing inside the circle. It is not the size of the storm. In September 2024 the agency [had to explain it again](https://news.ltn.com.tw/news/life/breakingnews/4798290) (in Chinese): the red circle is not the storm's wind field, and the white dashed line is not the path the typhoon will definitely take. The circle was drawn correctly and readers still misread it, because the map never said "there is a 70% chance the center passes through this area." A later post in this series, "Hurricane cones and typhoon potential maps," will cover how these maps get misread and how the redesigns changed them.

So every range, interval, or shaded band needs a caption that says three things:

1. **What it is a range of**: the typhoon center's position, not the wind field; next year's revenue, not the average.
2. **How likely the value is to land inside**: 70%, 90%, or "18 times in 20."
3. **What it is based on**: five years of forecast errors, 1,000 model runs, predictions from 12 institutions.

## Do it tonight: make a forecast chart countable

Take a forecast, prediction, or model-output chart you made recently and work through these steps:

1. **Write one "out of 100" sentence first.** Rewrite the chart's most important probability as "in 100 cases like this, about N times ___." If you can't fill in the blank, you haven't worked out the reference class yet; don't draw anything.
2. **Pick a technique.** A single probability (will it rain, will it fail) → a 10×10 icon array. The range of one number (minutes until arrival, revenue) → a 20-dot quantile dotplot. Comparing two numbers, with animation available → HOPs.
3. **Control the dot count.** Use about 20 dots in a dotplot. Keep icon arrays in one report at the same grid size, not 100 here and 1,000 there.
4. **Mark the reader's decision line.** Draw a line at the threshold where the reader has to decide ("You need 8 minutes to walk to the stop") and label how many dots fall on each side.
5. **Give every range a three-part caption**: what it is a range of, how likely the value is to land inside, and what it is based on.
6. **Add a one-sentence text summary.** Put the "85 in 100" sentence under the chart. Text earns as much trust as the chart, and it doubles as alt text.
7. **Test the decision, not just the judgment.** Show the chart to three people. Besides "what are the chances," ask "when would you leave?" Record the two answers separately. For how to design that check, see [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en).

## Self-check

**Question 1:** A colleague made an icon array for a new drug's side effect using 1,000 icons for 12 in 1,000 people. The chart for the old drug uses 100 icons for 2 in 100 people. Can they sit side by side as is?

<details>
<summary>Suggested answer</summary>

No. Grid size changes how serious a risk feels (Galesic 2009: 1,000 icons look more serious than 100), so the comparison between the drugs would be skewed by the grid. Switch both to 1,000 icons: 12 for the new drug, 20 for the old. With 100 icons the new drug would need 1.2 icons, which you can't draw, so 1,000 it is.

</details>

**Question 2:** Your app shows a delivery estimate of 25 minutes, and the model's 90% interval is 18 to 40 minutes. If you draw just a bar from 18 to 40, what is missing?

<details>
<summary>Suggested answer</summary>

Three things: what it is a range of (delivery time, not food-prep time), how likely the value is to land inside (90%, meaning it falls outside once in 10 times), and what it is based on (for example, past orders at the same time of day). Better still, draw a 20-dot quantile dotplot so users can count how many dots fall before 30 minutes, and add a sentence such as "about 14 times in 20 it arrives within 30 minutes" (fill in the number from the model output).

</details>

**Question 3:** Someone says, "Research proves quantile dotplots beat text, so every forecast page should switch to dotplots." How would you respond?

<details>
<summary>Suggested answer</summary>

Dotplots beat density plots, but by only 1–3 percentage points (Kay 2016). In Yang 2024's election forecast experiment, a text summary like "wins 85 in 100 outcomes" earned as much trust as a dotplot, and Oral 2024 found that estimating probabilities well doesn't mean deciding well. The safer approach is to give both: one "out of 100" sentence plus a countable chart, then test them against the decision readers actually have to make.

</details>

## References

- Gigerenzer, G., Hertwig, R., van den Broek, E., Fasolo, B., & Katsikopoulos, K. V. (2005). ["A 30% Chance of Rain Tomorrow": How Does the Public Understand Probabilistic Weather Forecasts?](https://library.mpib-berlin.mpg.de/ft/gg/GG_30_Chance_2005.pdf) *Risk Analysis*, 25(3).
- Pan, C.-C. (2022). [Rain probability of 30% doesn't mean a 30% chance of rain? The Ministry of Education explains](https://www.storm.mg/lifestyle/4262943). Storm Media (in Chinese; includes the original Ministry of Education Facebook post).
- National Weather Service Atlanta. [What is the Meaning of PoP](https://www.weather.gov/ffc/pop).
- National Weather Service Paducah. [Precipitation Probability](https://www.weather.gov/media/pah/WeatherEducation/pop.pdf).
- Huang, Y.-W. (2023). [Is "rain probability" about chance or area? A weather expert answers](https://www.nownews.com/news/6144348). NOWnews (in Chinese).
- Galesic, M., Garcia-Retamero, R., & Gigerenzer, G. (2009). [Using Icon Arrays to Communicate Medical Risks: Overcoming Low Numeracy](https://pure.mpg.de/rest/items/item_2099767_4/component/file_2562291/content). *Health Psychology*, 28(2).
- Kandel, J., Liu, J., Wang, A. Z., Tseng, C., & Szafir, D. A. (2025). [Graphical Perception of Icon Arrays versus Bar Charts for Value Comparisons in Health Risk Communication](https://arxiv.org/pdf/2509.16465). arXiv:2509.16465.
- Kay, M., Kola, T., Hullman, J. R., & Munson, S. A. (2016). [When (ish) is My Bus? User-centered Visualizations of Uncertainty in Everyday, Mobile Predictive Systems](https://www.mjskay.com/papers/chi_2016_uncertain_bus.pdf). CHI 2016.
- Fernandes, M., Walls, L., Munson, S., Hullman, J., & Kay, M. (2018). [Uncertainty Displays Using Quantile Dotplots or CDFs Improve Transit Decision-Making](https://www.mjskay.com/papers/chi2018-uncertain-bus-decisions.pdf). CHI 2018.
- Hullman, J., Resnick, P., & Adar, E. (2015). [Hypothetical Outcome Plots Outperform Error Bars and Violin Plots for Inferences about Reliability of Variable Ordering](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0142444). *PLOS ONE*, 10(11).
- Yang, F., Mortenson, C., Nisbet, E. C., Diakopoulos, N., & Kay, M. (2024). [In Dice We Trust: Uncertainty Displays for Maintaining Trust in Election Forecasts Over Time](https://mucollective.northwestern.edu/files/2024-dice.pdf). CHI 2024.
- Oral, B., Dragicevic, P., Telea, A., & Dimara, E. (2024). [Decoupling Judgment and Decision Making: A Tale of Two Tails](https://research-portal.uu.nl/ws/portalfiles/portal/239630068/Decoupling_Judgment_and_Decision_Making_A_Tale_of_Two_Tails.pdf). *IEEE TVCG*, 30(10).
- Mason, H., Cook, D., Goodwin, S., Tanaka, E., & VanderPlas, S. [The Noisy Work of Uncertainty Visualisation Research: A Review](https://arxiv.org/pdf/2411.10482). arXiv:2411.10482.
- Hullman, J. (2020). [Why Authors Don't Visualize Uncertainty](https://arxiv.org/pdf/1908.01697). *IEEE TVCG*, 26(1).
- Central Weather Administration. [Typhoon FAQ 90: What do the typhoon track potential forecast and the storm arrival time and probability mean?](https://www.cwa.gov.tw/V8/C/K/Encyclopedia/typhoon/typhoon-90.txt) (in Chinese).
- Wu, L.-Y. (2024, September 12). [Typhoon track potential map "getting bigger"? Weather agency: it's not size, and certainly not strength](https://news.ltn.com.tw/news/life/breakingnews/4798290). Liberty Times (in Chinese).
