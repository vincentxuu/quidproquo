---
title: "How to Read Data Visualization Manifestos: Meeks's Three Waves, Lupi's Data Humanism, Victor's Explorable Explanations, and Two Experiments on Interactive Explainers"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, learning-science, user-research]
lang: en
series:
  name: "Infographic Design"
  order: 101
tldr: "Meeks's three waves, Lupi's Data Humanism, and Victor's Explorable Explanations are claims backed by the authors' own work and experience, with no reader experiments. The one idea that was later tested is that interactive explanations teach better: Lo et al. 2023 and Zhao et al. 2025 both found readers improved after reading, but the interactive version did not beat text or a static version. Label each sentence of a manifesto as claim, example, or evidence, and test the ones you want to turn into rules with three to five readers and a comprehension question."
description: "A reading guide to three widely cited data visualization manifestos: Meeks's 2018 waves of clarity, systems, and convergence plus the 2025 fourth wave; Lupi's 2017 Data Humanism; Victor's 2011 Explorable Explanations and its 2024 postscript; Bostock's Visualizing Algorithms. Also what two experiments on interactive explainers (Lo et al. 2023, Zhao et al. 2025) measured, and a way to split any manifesto into claims, examples, and evidence."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-dataviz-manifestos)

If you work in data visualization, you keep running into the same essays in syllabi, blogs, and conference talks. The three most common are Elijah Meeks's "[Third Wave Data Visualization](https://www.experfy.com/blog/bigdata-cloud/third-wave-data-visualization/)" (2018), Giorgia Lupi's "[Data Humanism](https://www.printmag.com/article/data-humanism-future-of-data-visualization/)" (2017), and Bret Victor's "[Explorable Explanations](https://worrydream.com/ExplorableExplanations/)" (2011). All three authors are practitioners known for their work. Meeks wrote a D3 textbook and was building internal data products at Netflix; Lupi co-founded the design firm Accurat; Victor builds interactive interface prototypes. Each essay says where the field should go, and each gets cited as a design rationale: "interaction helps readers understand," "charts need a human touch," "decluttering is passé."

This guide reads the three essays in the original, plus one essay influenced by Victor: Mike Bostock's "[Visualizing Algorithms](https://bost.ocks.org/mike/algorithms/)" (2014). For each, it covers what the author claims and what examples they use, then what supports the claim, then whether anyone later tested it. The only claim ever put to an experiment comes from Victor's line of work, "interactive explanations help readers learn better," and what got tested was the teaching use, which Victor himself says is not quite what he meant.

By the end, you will be able to take any manifesto and sort its sentences into three layers: claims, examples, and evidence. You will know which sentences you can act on directly and which you should test first. The same reading works for a colleague's design principles doc or an AI tool's "best practices" list.

## Three layers: claim, example, evidence

- **Claim**: what the author wants the field to become, usually with words like "should," "need," or "we must." A claim can be very sensible, but it is not a fact.
- **Example**: a piece of work or a case the author uses to illustrate the claim, usually their own or a success story they picked. An example shows something can be done, not that it works better.
- **Evidence**: readers measured under controlled conditions, where the result could have gone against the author. Only this kind of measurement answers "does it work better."

This maps onto the evidence labels in the series overview, "[Infographic Design: Series Overview](/posts/design/2026-12-10-infographic-design-series-intro-en)": claims and examples alone are "author's claim"; only reader experiments earn "tested."

## Meeks's three waves: a way of dividing history

Meeks's essay is the written version of his 2018 keynote at the Tapestry Conference. He splits computer-era data visualization into three waves:

| Wave | Core idea | Associated with | Meeks's verdict |
|---|---|---|---|
| 1st: Clarity | Simplicity, data mapped one-to-one to marks, neutral colors plus one accent, plain-language titles | Edward Tufte | Left good rules, but its ideal is a single chart read at a glance |
| 2nd: Systems | Rules for mapping data to position, length, and color written down as specification, then built into tools | Leland Wilkinson's *The Grammar of Graphics*, D3, ggplot | Tools multiplied, with "a concurrent rise in hideous graphics posing as charts" |
| 3rd: Convergence | Notebooks, dashboards, and long-form stories blur together; tools converge | Explanatory notebooks inside Netflix | Already happening, and the field should face it deliberately |

His criticism of the field comes down to two points. First, what gets evaluated and celebrated are charts designed for a single visit. He argues for also studying charts designed for repeated visits, like a dashboard opened every day. Second, the only language for judging charts is perceptual accuracy, meaning how precisely readers can read values off a chart. Everyone can say pie-chart angles are hard to compare, but no one can say why readers like bubbles. He admits plainly that "we also don't know how to evaluate appeal."

What supports this? Mostly his own experience. When he arrived at Netflix he assumed colleagues would have to use his charts, but his dashboards were competing with a dozen other reports. So his team started using images, GIFs, and playful color to draw people in. His conclusion: "no chartjunk" is a good rule, but applied too strictly it backfires. He also cites the annual practitioner survey he ran, to show that people think "design" matters but can't say what they mean by it.

These are examples and observations, not evidence. The three waves are the author's periodization of history; no data could prove them right or wrong. Their use is to give people a vocabulary for asking which kind of "good" the field rewards.

### The 2025 fourth wave, and a study cited as one rule

In 2025, Meeks and Amanda Makulec, executive director of the Data Visualization Society, co-wrote "[The 4th Wave](https://nightingaledvs.com/fourth-wave-a-changing-world/)" in the society's publication *Nightingale*. They call the fourth wave "democratization": charts are now how everyone makes sense of elections, health, and climate, and generative AI lowers the bar to making them once more. They say a reader's first question about any chart should be who made it, including whether AI played a supporting or leading role.

The essay also cites an experiment, saying research has validated some first-wave principles, such as how "a declutter and focus approach" makes a chart's key takeaways more memorable. The link goes to [Ajani et al. 2021](https://par.nsf.gov/servlets/purl/10350268). But that experiment measured the two things separately. Decluttering alone produced no significant difference from the cluttered version in what readers concluded ("significant" here means a gap too large to be plausibly due to chance). Only when the decluttered chart added an accent color and a one-line annotation pointing at the takeaway were readers more likely to write the conclusion the author intended. Details are in "[Make the Point Pop Out: Focus Beats Decluttering](/posts/design/2026-12-10-infographic-focus-over-declutter-en)."

When a manifesto cites research, it often bundles several rules into one and labels the whole bundle "validated." When you see that, click through and check which parts the study actually measured separately, and which one worked.

## Lupi's "Data Humanism": against two pictograms and a big number

Lupi's essay ran in the design magazine *PRINT* under the subhead "We've reached peak infographics." She criticizes the 2010s infographic boom for dressing complex issues up as simple ones:

> the false claim that a couple of pictograms and a few big numbers have the innate power to "simplify complexity."

She also gives that wave credit: it made general audiences familiar with new visual languages, which lets a second wave go deeper. She proposes four directions:

- **Embrace complexity**: showing people something new requires a certain level of visual complexity. She argues that "dense and unconventional data visualizations promote slowness," and readers who slow down will value the data more.
- **Move beyond standards**: she rejects "load the data into a tool, pick a suggested chart, done in a couple of clicks." On a new project she leaves the screen and sketches, "with data in my mind, but with no data in my pen," to understand the data's structure before deciding how to draw it.
- **Sneak context in (always)**: data is collected by people, and what was included or omitted determines what story it can tell.
- **Remember that data is flawed (as we are)**: "data-driven" never meant "unmistakably true"; charts should show uncertainty and possible errors.

She gives two examples. One is Accurat's two-plus-year collaboration with the Sunday cultural supplement of Italy's *Corriere della Sera*. Each week had one topic, with several sources layered into one large graphic; readers start from the main structure, then follow the side details that interest them. The other is [Dear Data](http://www.dear-data.com/), with Stefanie Posavec (see the book guide "[What Dear Data Was Against](/posts/design/2026-12-10-infographic-dear-data-en)"). For a year, each of them tracked one aspect of daily life per week, hand-drew it on a postcard, and mailed it to the other; the first week's topic was how often they checked the time.

These examples show that the approach can produce good work, and work readers like. But the essay contains no reader data, and "slow reading makes people value data more" is the author's inference, never measured.

Some later studies point in a similar direction without testing Lupi's sentence itself. Researchers drew data as rows of human figures to make readers more empathetic. A series of experiments found human-figure charts and plain bar charts had very similar effects, and a large-sample retest found at most a small effect; see "[Illustration, Metaphor and Hero Images](/posts/design/2026-12-10-infographic-illustration-metaphor-en)." Unusual chart types are more memorable, but memorable is not the same as understood; see "[What Makes a Chart Memorable](/posts/design/2026-12-10-infographic-borkin-memorability-en)." Of Lupi's four directions, "show uncertainty" has its own body of research on how to draw it so readers read it right; see "[Drawing Probability as Something You Can Count](/posts/design/2026-12-10-infographic-countable-probability-en)." "Dense charts make people read slowly and value data more" is still a claim.

## Victor's "Explorable Explanations": let readers change the author's model

Victor's essay is itself interactive. He asks: an active reader asks questions, considers alternatives, questions assumptions, even questions whether the author can be trusted. But books and web pages show only the author's argument, and the reader's questions have nowhere to go. He wants text to stop being "information to be consumed" and become "an environment to think in."

He demonstrates three ideas:

- **Reactive document**: an analysis of a California ballot proposition that would add $18 to each vehicle registration in exchange for free state park admission. Numbers are underlined; drag them to change the fee or the share of drivers paying, and the following paragraph rewrites its conclusion.
- **Explorable example**: a digital filter from a textbook. Drag the parameters and six representations change together. Playing with it, you discover the author's frequency formula is an approximation.
- **Contextual information**: an advocacy passage says California leads the nation in wind capacity. Hover over "California," press a key to look it up on Wikipedia, and you see Texas and Iowa have already passed it.

He stresses that interactivity itself is not the point. Most interactive widgets dump the user in a sandbox to figure things out alone, and he says those are not explanations. The author has to guide the reader, and a reader who doesn't want to interact should still be able to read it like normal text.

His statements about effects are all conjecture. For instance, once authors are expected to disclose their models, "perhaps readers will learn to be skeptical of non-explorable arguments." Or: readers constantly trade off curiosity against laziness, so lowering the cost of checking will make them ask more questions. The essay contains no reader testing.

### The 2024 postscript: the term drifted

In 2024 Victor added a postscript. He says the term caught on and is now applied so broadly that it seems to mean "any article with interactive pictures," and almost all of these are pedagogical, which is not what he meant. What he meant was:

> a written argument whose assertions are backed by explorable computational models, whose facts, assumptions, and calculations are all visible and editable

The author's role is to convince; the reader's role is to evaluate critically and rebut, and the reader rebuts by modifying the models. He adds that he had already given up on the computer screen as the medium for this, and moved to spatial computing at [Dynamicland](https://dynamicland.org/).

### Bostock: a reactive document in the news

Bostock is the creator of D3. His 2014 "Visualizing Algorithms" draws sorting, sampling, and maze-generation algorithms. He argues that visualization is "more than a tool for finding patterns in data," because algorithms have no primary dataset, only rules. He credits Victor as an inspiration, and the essay includes the example closest to Victor's original meaning. It is the [rent-versus-buy calculator](https://www.nytimes.com/interactive/2014/upshot/buy-rent-calculator.html) he built for *The New York Times* with Shan Carter and Archie Tse. Inputs like home appreciation and investment returns can't be predicted, and a calculator that only outputs one answer hides which assumption the answer is most sensitive to. So every variable gets its own chart and slider; the steeper the slope, the more the decision depends on that variable.

Bostock doesn't claim interaction always wins either. He draws the same sorting algorithm as an animation and as two static displays, and concludes that animations are fun to watch while static displays let you inspect closely without being rushed; each has its use.

The cost of this approach is clear. *Distill*, the machine learning journal known for interactive articles, [announced a one-year hiatus](https://distill.pub/2021/distill-hiatus/) in 2021 that "may be extended indefinitely." The editors said the bottleneck was not the lack of a venue but the effort these articles take and the unusual mix of scientific and design expertise they require. For some early articles, volunteer editors each spent 50 or more hours helping with diagrams and writing.

## The one claim that was tested: do interactive explanations teach better?

Of the three manifestos, only "interactive explanations help readers learn more" was put to controlled experiments. Both studies below compare an interactive version with non-interactive ones.

### Lo et al. 2023: teaching readers to spot misleading charts

[Lo, Cao, Yang, and Qu](https://arxiv.org/abs/2309.01445) at the Hong Kong University of Science and Technology published this in IEEE TVCG. They first collected common ways of explaining "what's misleading about this chart" from books by Huff, Tufte, Cairo and others, online articles, and a design workshop. The experiments used a short text, highlighting the problem area, annotation, and a side-by-side corrected version. They added a Victor-style explorable version, such as letting readers drag the y-axis start point and watch the bar differences inflate. The five issues were a truncated y-axis on bar charts, too wide a y-axis range on line charts, categorical data drawn as a line, a rainbow scale for continuous values, and 3D pie charts, all built from real data.

**Experiment 1: do readers improve after the explanations?** 125 online participants were split into five groups, each seeing one explanation style. They judged 30 charts as misleading or accurate, read five explanations, then judged a second set of the same size. Overall, the median share of correct answers rose from 63% to 90%. The explorable version did better only than the "text plus annotation" group, with no significant difference from the other three. There was no group that saw no explanation, so how much of the gain came from the explanations versus simply having taken the test once can't be separated.

**Experiment 2: do readers accept the corrected version?** Another 125 people picked the better chart in 15 pairs; for pairs they got wrong, they saw an explanation and decided whether to switch to the corrected version. They accepted over 60% of corrections, with no significant difference between explanation styles; adding interaction did not make it more persuasive.

The most useful part is why people refused. Those who kept the truncated axis mostly said that without truncation the bars "look too similar to compare." Those who kept the rainbow said a single-hue ramp was hard to tell apart. Those who kept the 3D pie said it looked better, or that the numbers were labeled anyway. The authors' own conclusion is candid:

> It remains an open question: Is text explanation alone enough to explain misleading visualizations? We must admit that we did not find evidence to reject this idea.

### Zhao et al. 2025: teaching AI literacy with Google's AI Explorables

A Stanford-led team, [Zhao, Michal, Thain, and Subramonyam](https://arxiv.org/abs/2507.21090), used Google PAIR's [AI Explorables](https://pair.withgoogle.com/explorables/) as teaching material. They picked four, on how datasets carry their collectors' viewpoint (Datasets Have Worldviews), diversity, fairness, and large language models. The study was preregistered (the plan and analysis were registered before data collection) and is an arXiv preprint. About 600 US adults were randomly assigned to read the interactive page, read the same content as a PDF with the interaction removed, or read nothing and go straight to the post-test. Questions were scenarios adapted from real AI incidents, asking readers to identify the problem and choose mitigations.

Comparing each group's own pre- and post-test, the interactive group improved on most topics. But the static PDF improved more on some questions. On the dataset-worldviews topic, the static group's "identify the issue" score rose from 0.37 to 0.70, a bigger jump than the interactive group's. On the language-model topic, all three groups declined on some measures. Once pre-test scores were accounted for, post-test scores did not differ significantly among interactive, static, and no-reading groups. Where the interactive group beat the no-reading group was in applying what it learned to questions on other topics; there, too, interactive and static did not differ significantly.

The abstract says interactive simulations "effectively enhance AI literacy across topics, supporting greater knowledge transfer." The statistics in the body support a narrower statement: this study could not tell the interactive and static versions apart, and both transfer better (apply what was learned to other topics) than reading nothing. The authors also found that how much readers scrolled and clicked mostly did not predict how much they improved.

### What the two experiments add up to

- Readers do improve after an explanation; but in these two experiments, the interactive version did not beat text or a static version.
- Readers reject rules for their own reasons (the bars look too alike, the colors are hard to tell apart), and switching explanation styles doesn't change that. This echoes Meeks's line that "we don't know how to evaluate appeal."
- Both experiments tested teaching, the very use Victor said in 2024 was not what he meant. His actual claim, that readers rebut an argument by changing the author's model, has no controlled experiment yet.

Separately, most readers don't click interactive elements at all; see "[Scroll, Click, or One Static Chart](/posts/design/2026-12-10-infographic-scroll-click-static-en)."

## The three manifestos in one table

| | Meeks, three waves (2018/2025) | Lupi, "Data Humanism" (2017) | Victor, "Explorable Explanations" (2011/2024) |
|---|---|---|---|
| Claim | Don't reward only single-visit charts; evaluate appeal; fourth wave should disclose AI's role | Embrace complexity, move beyond standard charts, add context, show uncertainty | Let readers change the author's model to test the argument |
| Examples | Netflix internal dashboards and notebooks | *Corriere della Sera* supplement, Dear Data | Ballot-measure calculator, filter, wind-power check; Bostock's rent-vs-buy calculator |
| Evidence in the text | Self-run practitioner survey; the fourth wave cites Ajani 2021 (merging two rules) | No reader data | No reader data |
| Later experiments | Declutter alone didn't help; focus did | Human-figure charts had small effects on empathy; "slow reading" not directly tested | Interactive explanations didn't out-teach text or static versions; the original meaning is untested |

## Are manifestos still worth reading?

Yes, for the right job. Manifestos decide what is worth making and what is worth measuring. Meeks points out that the field only evaluates single visits; Lupi, that standard charts hide flaws in the data; Victor, that readers can't check the author's assumptions. Experiments can't produce judgments like these, and researchers often take their questions from essays like these; Lo et al.'s study started from Victor's idea.

What a manifesto can't do is serve as grounds for "readers will understand better if we do this." None of the three measured readers, and none of the authors said they did. The problem is when people citing them read "the author hopes" as "research shows."

This series keeps asking how to make charts readers actually understand, and which judgments can be handed to rules or an agent. Reading the three manifestos yields one distinction: rules can come from manifestos, but a manifesto gives direction, not an acceptance test. A rule that comes from a manifesto is only a default until it is tested, and it gives way to reader experiments. Kosara and Haroz ask "has anyone replicated this?"; for manifestos, step back one more and ask "has anyone measured this?" See "[How Much Should You Trust "Research Shows"?](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en)." For how studios and newsrooms check work after writing similar claims into their process, see "[How Studios and Newsrooms Make a Graphic](/posts/design/2026-12-10-infographic-studio-newsroom-workflow-en)."

## What you can do tonight

1. Open your team's design principles doc, or the chart rules you give an AI, and pick the three most-quoted sentences.
2. Tag each one: C (the author hopes), E (someone made good work this way), or V (a reader experiment, with a link).
3. For each V, click through and check which parts the study measured separately, and confirm the part you cite is the one that worked.
4. For C or E, pick the one that most affects the output and make two versions, one following it and one not. Show them to three to five readers, ask each one comprehension question with a right answer (for example, "which item is highest, and by how much"), and see which version gets more correct answers.

## References

- Meeks, E. (2018/2019). [Third Wave Data Visualization](https://www.experfy.com/blog/bigdata-cloud/third-wave-data-visualization/) (text of the 2018 Tapestry keynote, republished by the author).
- Makulec, A., & Meeks, E. (2025). [The 4th Wave: A Changing World](https://nightingaledvs.com/fourth-wave-a-changing-world/). *Nightingale*.
- Lupi, G. (2017). [Data Humanism: The Revolutionary Future of Data Visualization](https://www.printmag.com/article/data-humanism-future-of-data-visualization/). *PRINT*.
- Lupi, G., & Posavec, S. [Dear Data](http://www.dear-data.com/).
- Victor, B. (2011, postscript 2024). [Explorable Explanations](https://worrydream.com/ExplorableExplanations/).
- Bostock, M. (2014). [Visualizing Algorithms](https://bost.ocks.org/mike/algorithms/).
- Bostock, M., Carter, S., & Tse, A. (2014). [Is It Better to Rent or Buy?](https://www.nytimes.com/interactive/2014/upshot/buy-rent-calculator.html) *The New York Times*.
- Distill Editorial Team (2021). [Distill Hiatus](https://distill.pub/2021/distill-hiatus/).
- Lo, L. Y.-H., Cao, Y., Yang, L., & Qu, H. (2023). [Why Change My Design: Explaining Poorly Constructed Visualization Designs with Explorable Explanations](https://arxiv.org/abs/2309.01445). *IEEE TVCG*. [doi:10.1109/TVCG.2023.3327155](https://doi.org/10.1109/TVCG.2023.3327155)
- Zhao, Y., Michal, A., Thain, N., & Subramonyam, H. (2025). [Thinking Like a Scientist: Can Interactive Simulations Foster Critical AI Literacy?](https://arxiv.org/abs/2507.21090) arXiv preprint; preregistration [OSF F86GA](https://doi.org/10.17605/OSF.IO/F86GA).
- Google PAIR. [AI Explorables](https://pair.withgoogle.com/explorables/).
- Ajani, K., et al. (2021). [Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication](https://par.nsf.gov/servlets/purl/10350268). *IEEE TVCG*.
