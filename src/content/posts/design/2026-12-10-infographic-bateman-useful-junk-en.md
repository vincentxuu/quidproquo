---
title: "Are Embellished Charts More Memorable? Bateman 2010 \"Useful Junk?\", Its 20-Person Experiment, Few's Critique, and Four Replications"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, paper-reading, user-research]
lang: en
series:
  name: "Infographic Design"
  order: 60
tldr: "Bateman 2010 showed 20 university students Nigel Holmes's illustrated charts and plain grayscale versions: they described both equally accurately, and two to three weeks later remembered the illustrated ones better. In four replications by another team in 2023, the steadiest result was that readers more easily pick up the author's point of view, while the long-term memory advantage disappeared in the online-form version. Before adding an illustration, write down the one sentence the chart should deliver; keep the illustration only if it draws that sentence, and use a plain chart when readers need exact numbers."
description: "A reading guide to Bateman et al.'s CHI 2010 paper \"Useful Junk?\": how the experiment comparing Holmes's illustrated charts with plain charts worked, what it measured, the limits the authors drew themselves, Stephen Few's and Kaiser Fung's critiques, Li and Moacdieh's time-limited extension, which results held up in Syeda et al.'s four replications in 2023, and how to decide before adding an illustration."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-bateman-useful-junk)

People who argue about chart design tend to split into two camps. One follows Edward Tufte and says anything on a chart that doesn't draw data should go. The other follows [Nigel Holmes](https://www.nigelholmes.com/), the graphic designer at *TIME* magazine, who drew numbers into monsters, people, and objects. The two camps argued for nearly thirty years, yet almost nobody had tested Holmes-style illustrated charts in an experiment. In 2010, Scott Bateman and five colleagues at the University of Saskatchewan in Canada presented "[Useful Junk? The Effects of Visual Embellishment on Comprehension and Memorability of Charts](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf)" at CHI, the main human–computer interaction conference. They ran a controlled comparison between Holmes's originals and plain redrawings. The paper won a [Best Paper award](http://www.chi2010.org/attending/advance-program/130.html) that year and has been cited ever since as "research proves illustrated charts are more memorable."

This guide walks through the whole experiment: which charts, which questions, what was measured, and which limits the authors admitted. Then it looks at how two critics took it apart, and which results still stood after a team at Northeastern University [replicated it four times](https://osf.io/dferj) in 2023.

If you make explainer graphics, social media cards, or slides and keep hearing "add an illustration, it'll grab attention and stick," this guide shows how far the research behind that advice actually goes. After reading, you should be able to do two things: when someone says "research shows decoration is memorable," know under which conditions that holds; and when you want to add an illustration, first ask which message it serves.

## What the paper set out to show

The authors put their conclusion briefly in the abstract:

> We found that people's accuracy in describing the embellished charts was no worse than for plain charts, and that their recall after a two-to-three-week gap was significantly better.

In plain words: readers described illustrated charts just as accurately on the spot, and two to three weeks later remembered more of them.

The same abstract then puts on the brakes: "we are cautious about recommending that all charts be produced in this style." The introduction is clearer still: they do not recommend imagery as a general principle, because strong images carry messages of their own and may, intentionally or not, bias how readers interpret the data. What they wanted to show was narrower: the minimalist premise (decoration always hurts understanding) is not supported by experiment, and the effects of embellishment deserve study.

## The two sides: the data-ink ratio and Holmes's monster

In *[The Visual Display of Quantitative Information](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/)* (1983), Tufte proposed the "data-ink ratio": the share of a chart's ink that actually draws data, which should be as close to 1 as possible. Decoration that draws no data he called chartjunk. The term, and his critique of slides, are covered in "[Does PowerPoint Make Us Stupid?](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia-en)"

Holmes stood on the other side. A data graphic, he said, "must engage the reader's interest." The paper's discussion quotes another passage that explains who he was designing for:

> TIME magazine charts were aimed at lay readers, not unintelligent ones, but busy ones. I knew they'd get the point quicker if they were somehow attracted to the graphic.

The paper's signature example is Holmes's "Monstrous Costs," which shows U.S. House campaign spending rising from 1972 to 1982. The bars are drawn as the teeth in a monster's open mouth, each tooth longer than the last. The plain version has the same data and the same title, reduced to gray bars.

## How the experiment worked

**Charts.** The authors picked 14 charts from Holmes's 1984 book *Designer's Guide to Creating Charts and Diagrams* and drew a plain version of each. The plain version kept the data, chart type, title, axis labels, and tick values. The differences: the X and Y axis lines were removed, bar and line charts were framed in a black box, and everything was grayscale. The first two charts were practice and not scored.

**People.** Twenty students at the University of Saskatchewan, most of whom made or read charts at least occasionally. Each person saw every chart, but only one version of each, half illustrated and half plain.

**Questions.** Participants sat at a screen with no time limit while an experimenter asked four questions aloud:

1. Subject: what is the chart about?
2. Categories and values: how is the chart organized, and what are the values?
3. Trend: does anything change, and how? (not asked for pie charts)
4. Value message: is the author trying to make a point, or just presenting objective information?

The paper calls the fourth question the "value message": whether readers can tell the author's attitude toward the topic. This guide uses the same term.

If an answer was incomplete, the experimenter prompted in steps, from "Can you be more specific?" up to asking directly, "What were the values on the x-axis?" Each answer was scored 0 to 3 by a single experimenter.

**Recall.** Participants were not told about the recall test; they were told the two parts were unrelated, so they would not try to memorize the charts. After the reading phase they split into two groups of 10: one played a 5-minute game and then recalled, the other came back two to three weeks later. They first recalled whatever charts they could and described each; for charts they couldn't recall, the experimenter read out the title and asked again.

**Eye tracking.** During reading, an eye tracker recorded whether gaze fell on data, on decoration, or on areas that were both (the monster's teeth are the bars).

```diagram
title: Similar descriptions at first; illustrated charts remembered better weeks later
desc: Twenty participants first looked at each chart and answered four questions aloud; only the value message question favored illustrated charts. They then split into two groups of 10. The group that recalled after a 5-minute game also differed only on the value message. The group that recalled two to three weeks later did better with illustrated charts on all four questions: subject, categories, trend, and value message.
caption: Summarized from the method and results sections of Bateman et al. 2010; "better" means statistically significant.
---
<svg viewBox="0 0 640 300">
  <path class="dg-line" d="M204 150H232V72H256" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M204 150H232V228H256" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M430 72H452" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M430 228H452" marker-end="url(#arrow)"/>
  <g>
    <rect class="dg-box" x="24" y="110" width="180" height="80" rx="6"/>
    <text class="dg-label" x="114" y="138" text-anchor="middle" dominant-baseline="central">Read and describe</text>
    <text class="dg-sub" x="114" y="162" text-anchor="middle" dominant-baseline="central">20 people, 4 questions</text>
  </g>
  <text class="dg-small" x="114" y="214" text-anchor="middle" dominant-baseline="central">On the spot: only value</text>
  <text class="dg-small" x="114" y="234" text-anchor="middle" dominant-baseline="central">message favors illustrated</text>
  <g>
    <rect class="dg-box" x="260" y="40" width="170" height="64" rx="6"/>
    <text class="dg-label" x="345" y="62" text-anchor="middle" dominant-baseline="central">After 5 minutes</text>
    <text class="dg-sub" x="345" y="84" text-anchor="middle" dominant-baseline="central">10 people, after a game</text>
  </g>
  <g>
    <rect class="dg-box" x="260" y="196" width="170" height="64" rx="6"/>
    <text class="dg-label" x="345" y="218" text-anchor="middle" dominant-baseline="central">After 2–3 weeks</text>
    <text class="dg-sub" x="345" y="240" text-anchor="middle" dominant-baseline="central">10 people, not forewarned</text>
  </g>
  <g>
    <rect class="dg-box" x="456" y="40" width="168" height="64" rx="6"/>
    <text class="dg-label" x="540" y="62" text-anchor="middle" dominant-baseline="central">Value message only</text>
    <text class="dg-sub" x="540" y="84" text-anchor="middle" dominant-baseline="central">favors illustrated</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="456" y="196" width="168" height="64" rx="6"/>
    <text class="dg-label" x="540" y="218" text-anchor="middle" dominant-baseline="central">All four questions</text>
    <text class="dg-sub" x="540" y="240" text-anchor="middle" dominant-baseline="central">favor illustrated</text>
  </g>
</svg>
```

## What they found

**Describing on the spot.** On subject, categories, and trend, the two kinds of chart did not differ. Only on the value message did people who saw the illustrated version more often name the point the author was making. "Differ" here means statistically significant: the gap is unlikely to be chance, which does not mean the gap is large. Reading time was similar too, about 2.6 minutes for illustrated charts and 2.4 for plain ones, a gap that was not significant.

**After 5 minutes.** As on the spot, only the value message favored the illustrated charts; the other three questions showed no difference.

**After two to three weeks.** All four questions favored the illustrated charts, and people who had seen plain charts needed more prompting to recall the subject, categories, and trend. This is the result the paper is most cited for.

**Where the eyes went.** On illustrated charts, about 40% of viewing time fell on areas with decoration, most of it on parts that also drew data (the monster's teeth); pure decoration took a little over a tenth. Time spent on decoration did not slow down the descriptions.

**Preference.** On the questionnaire, participants overwhelmingly chose the illustrated charts: they enjoyed them more, found them more attractive, and felt they were easier and faster to remember.

## How the authors explained it, and what they admitted

The authors offered several possible reasons why illustration did not hurt understanding and helped long-term recall:

- **The illustration is bound to the data.** The monster's mouth and teeth are the rising bars, and the word "Monstrous" in the title is the monster. Remembering the picture means remembering the trend.
- **Every illustrated chart looks different.** Plain bar charts all look alike; illustrated ones are distinctive and harder to mix up.
- **Emotion.** Liking a picture or being moved by it may make the chart easier to recall.

On the value message, the authors' explanation is direct: images carry a point of view, usually by the designer's intent. The monster is negative; it is hard to imagine using the same device for "life expectancy keeps rising."

The authors also drew their own limits:

- **No time limit.** Readers had time to look at both the data and the illustration. With less time, the illustration might eat into the time spent on data.
- **Only the gist.** All four questions only asked readers to state the gist. For analysis that requires reading values closely, embellishment might hurt; in safety-critical displays such as flight control, only the essential information should be shown.
- **Extreme decoration.** The authors deliberately chose the most extreme cartoon imagery, and admitted that not every topic suits Holmes's style and that doing it well takes a skilled designer.

The discussion also makes a point that often gets lost: a plain chart is not objective. Ordering, axis range, and title can all carry a stance, and both versions of "Monstrous Costs" use the word "monstrous." The authors conclude that a Holmes chart is not necessarily more biased than its plain counterpart; it may simply deliver its point of view more effectively.

## How Few and Fung took the experiment apart

When the paper came out, some cheered. The visualization researcher Robert Kosara wrote on his blog eagereyes, in "[Chart junk considered useful after all](https://eagereyes.org/blog/2010/chart-junk-considered-useful-after-all)," that the award was well deserved, while noting that the study did not test whether readers remembered exact numbers and that the conclusion did not apply to analysis tasks. The criticism came soon after, mainly from two data visualization commentators.

**Stephen Few**, in his 2011 essay "[The Chartjunk Debate](https://perceptualedge.com/articles/visual_business_intelligence/the_chartjunk_debate.pdf)," first restated the finding with all its conditions. The conditions: the message is simple enough to say in one sentence, the illustration relates to that message, and the numbers are incidental. Under those conditions, readers understand just as well, remember the subject and pattern better two or three weeks later, and show no difference soon afterward. In other words, the result holds, but its reach is narrow. He agreed that Holmes's illustrations "do in fact support the message," which is why they help memory.

His main criticisms were three:

- **The plain charts were badly made.** In his words, "The plain charts used in this study were in fact plain ugly." The bars had outlines but no fill, the whole chart was boxed in, and one line chart crossed between positive and negative values with no zero line. Comparing against poorly made plain charts is unfair to the minimalists.
- **The use was not typical.** The charts in the study were newspaper-style, one-sentence charts; most charts at work ask readers to compare values and find differences, where illustration doesn't help. His example was steelworkers' hourly pay: both charts show the U.S. is highest, but to compare how far apart the countries are, the illustrated version leaves you reading the printed numbers.
- **Twenty university students are too few.** The sample was small and not representative of general readers, so the results can only be taken as suggestive.

Few also gave credit where due: Bateman sent him the raw data and answered all his questions.

**Kaiser Fung** wrote a series of critiques on his blog Junk Charts. In "[More questions than participants](https://www.junkcharts.com/more-questions-than-participants/)" he did the arithmetic. The experiment answered 31 questions with only 20 participants. Those questions were four each for description and the two recall conditions, four each for prompting in the two recall conditions, reading time, and ten preference items. Ask enough questions and, even if the two chart types don't really differ, a few will come out "significant" by luck alone; statisticians call this the multiple comparisons problem. He estimated that an experiment like this has about an even chance of producing at least one false result. He also noted that having one experimenter interview, prompt, and score left a lot of room for subjectivity.

Separately, the paper's methods section states that the recall comparisons used one-tailed tests: they checked only one direction ("illustrated is better"), which clears the threshold more easily than checking both directions.

## 2014: adding a time limit

The authors themselves named "no time limit" as a limitation. In 2014, Li and Moacdieh addressed it in "[Is "chart junk" useful?](https://doi.org/10.1177/1541931214581316)" at the Human Factors and Ergonomics Society annual meeting. They also compared Holmes charts with plain grayscale charts, but chose only charts with 10 or more data points and limited viewing time.

Only the abstract of this paper was available. It says that the time limit affected comprehension and short-term recall, that chart type also affected short-term recall, and that participants again found Holmes charts more attractive and memorable. The 2023 replication team summarizes its result as no significant difference in comprehension between the two kinds of chart.

## 2023: four replications, and what held up

In 2023, Uzma Haque Syeda and colleagues at Northeastern University posted the preprint "[More Useful Junk?](https://osf.io/dferj)" on OSF. One co-author, Michelle Borkin, is the first author of the memorability study covered in "[What Makes a Chart Memorable](/posts/design/2026-12-10-infographic-borkin-memorability-en)." The project began in an advanced visualization course where student groups replicated Bateman; it grew into four full studies of 20 people each.

The first problem was missing materials. The original paper published only 5 of its 14 charts, and the team could not reach the original authors, so they picked other charts from the same Holmes book and drew their own plain versions. Because of the pandemic, all four studies ran online, and the eye tracking could not be repeated. The four designs were deliberately different, and some were ones the team expected to work poorly:

| Study | How it was run | Result |
|---|---|---|
| 1 | Online form, typed answers, no prompting | No significant difference on any question; averages slightly higher for illustrated charts |
| 2 | Zoom video, original procedure, with prompting | Value message favored illustrated charts on the spot, after 5 minutes, and after two to three weeks; other questions not significant |
| 3 | Online form, each person saw both versions, immediate recall only | Subject descriptions were better for plain charts |
| 4 | Zoom video, no prompting, two-to-three-week recall only | Value message described better; after two to three weeks, subject, trend, and value message favored illustrated charts |

Taken together:

- **The value message is the steadiest.** Both studies with an experimenter present (2 and 4) reproduced it; Study 1 was not significant but its averages leaned the same way.
- **Long-term memory for details is unstable.** The original's best-known result, "all four questions better after two to three weeks," was broadly reproduced only in Study 4; Studies 1 and 2 were not significant. The authors also note that in Study 4 the effect sizes for subject, categories, and trend were small. Effect size is how big the gap actually is, which is a different thing from "significant."
- **Understanding was no worse, with one exception.** Describing categories and trends on the spot showed no difference in any of the five studies; in Study 3, subject descriptions favored the plain charts.
- **Preference is the most consistent.** All three studies that ran statistics on it found illustrated charts preferred.

The replication team's own reading leans positive. They consider the video studies with an experimenter present closer to the original and of higher quality. In the form studies, typing took effort, participants tired, and nobody was there to ask when the value message question confused them. Averaging all five studies, they conclude that illustration aids recall.

The same data can be read another way: the effect follows the procedure. When someone sits with the reader and prompts, the illustrated charts' advantage is clearer; when readers look and write on their own, it shrinks or disappears. The team also acknowledges that prompting in Study 2 may have introduced confirmation bias, meaning the experimenter unintentionally steers participants toward expected answers. They add that every study's plain charts were grayscale and more minimal than real-world charts, and that all participants were students at Western universities.

This replication is used as an example in "[How Much Should You Trust "Research Shows"?](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en)" to show how to read a design claim once it has been replicated.

## Why it got read as "decoration works," and is it still worth reading

The misreading is easy to understand. The question mark in "Useful Junk?" is easy to drop, and "remembered better after two to three weeks" is a line you can lift straight out. The conditions the authors wrote down (no time limit, gist-only questions, extreme illustration, poorly made plain charts) are scattered through the methods and discussion, and they are the first things lost in retelling. There is a misreading in the other direction too: using the 20-person sample to declare decoration useless also goes beyond what the evidence can carry.

The paper is still worth reading, for three reasons:

- **It splits "is decoration good?" into four questions you can measure separately.** Subject, values, trend, and stance came out differently. When you read later studies of decoration, icons, or explainer graphics, you can first ask which of these they measured.
- **Its steadiest finding is about stance.** Illustration most reliably helps readers pick up what the author wants to say, which is both its persuasive power and a source of bias.
- **It is one of the few visualization studies to be formally replicated.** The original plus four replications let you watch a result change shape as the procedure changes.

## Is looking good the same as being understood?

This series keeps asking whether a chart being clicked, remembered, and understood are the same thing ("[Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en)"). Bateman and its replications answer: illustration reliably makes people like a chart, and fairly reliably helps them read the author's stance. Reading off categories and values on the spot never improved because of illustration. Whether details are remembered weeks later depends on how you measure it. Where illustrations and icons can go without making readers misread the numbers is covered in "[Decoration Is Not the Sin](/posts/design/2026-12-10-infographic-icons-pictographs-en)".

So what illustration does is make one message stand out and carry more feeling; it does not make the numbers easier to read. Whether that message is right, and whether readers need more detail, the illustration won't answer for you.

## Putting it to use

### A way to judge: which sentence is the illustration speaking for?

When you look at an illustrated chart, or want to add an illustration to your own, ask three questions in order:

1. **Should the reader take away a sentence or a set of numbers?** A sentence ("campaign spending explodes every year") can justify an illustration; if readers need to compare or look up values, use a plain chart.
2. **Does the illustration draw that sentence?** Holmes's monster teeth are the bars; the illustration and the data are the same thing. If the illustration is a scene placed next to the data (a coffee cup beside coffee sales figures), this experiment does not back it.
3. **What stance does the illustration carry, and are you willing to own it?** A monster, a red warning sign, or a crying face passes judgment on the data. Use it only if that is what you mean to say; otherwise, choose a neutral image.

### Three things you can do tonight

1. **Write down the sentence.** Open an illustrated graphic or slide you made recently and write next to it, "What should readers remember after seeing this?" If you can't write it, or the illustration has nothing to do with it, remove the illustration for now.
2. **Look at it with the illustration covered.** Cover the illustration with a sticky note and look only at the data. Can you still read the numbers and see the trend? If not, the illustration has altered the data itself; switch back to ordinary bars or lines.
3. **Ask a friend "what is the author saying?"** Show it for 10 seconds and ask for one sentence on the chart's stance. If the stance they describe is stronger than you intended, tone the illustration down, for example by replacing the monster with a plain rising arrow.

## Appendix: setups of the original and follow-up studies

| Study | Charts | Participants | Procedure | Main results |
|---|---|---|---|---|
| Bateman et al. 2010 | 14 Holmes charts and redrawn plain versions; first 2 for practice | 20 at the University of Saskatchewan, ages 18–40 | Lab, spoken answers, prompting, eye tracking; recall after 5 minutes or 2–3 weeks, 10 each | Description: value message p=.003, other three not significant; long-term recall significant on all four (one-tailed); about 40% of gaze on decorated areas |
| Li & Moacdieh 2014 | Holmes charts and plain grayscale charts, 10+ data points | Not stated in abstract | Limited viewing time | Time limit affected comprehension and short-term recall; chart type affected short-term recall (abstract only) |
| Syeda et al. 2023, Study 1 | 14 charts, newly selected | 20, one excluded | Online form, no prompting | Nothing significant |
| Study 2 | 14 charts, newly selected | 20 | Zoom, original procedure, prompting | Value message: description p=.005, 5 minutes p=.032, 2–3 weeks p=.026 |
| Study 3 | 5 pairs, each person saw both versions | 20 | Online form, immediate recall only | Subject description better for plain charts, p<.001 |
| Study 4 | 8 charts | 20 | Zoom, no prompting, 2–3 weeks only | Value message description p=.002; long-term subject, trend, and value message significant (α=.006) |

A p-value is the probability of seeing a gap this large if the two kinds of chart really didn't differ; the smaller it is, the less likely the gap is luck. The studies used different thresholds (α), so the table gives the one Study 4 used.

## References

- Bateman, S., Mandryk, R. L., Gutwin, C., Genest, A., McDine, D., & Brooks, C. (2010). [Useful Junk? The Effects of Visual Embellishment on Comprehension and Memorability of Charts](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf). *CHI 2010*, 2573–2582. [DOI](https://doi.org/10.1145/1753326.1753716)
- [CHI 2010 Advance Technical Conference Program: Graphs session](http://www.chi2010.org/attending/advance-program/130.html) (Best Paper marker)
- Few, S. (2011). [The Chartjunk Debate: A Close Examination of Recent Findings](https://perceptualedge.com/articles/visual_business_intelligence/the_chartjunk_debate.pdf). *Visual Business Intelligence Newsletter*.
- Fung, K. (2010). [More questions than participants](https://www.junkcharts.com/more-questions-than-participants/). Junk Charts.
- Kosara, R. (2010). [Chart junk considered useful after all](https://eagereyes.org/blog/2010/chart-junk-considered-useful-after-all). eagereyes.
- Li, H., & Moacdieh, N. (2014). [Is "chart junk" useful? An extended examination of visual embellishment](https://doi.org/10.1177/1541931214581316). *Proceedings of the Human Factors and Ergonomics Society Annual Meeting*, 58(1), 1516–1520.
- Syeda, U. H., South, L., Raynor, J., Panavas, L., Saffo, D., Morriss, T., Dunne, C., & Borkin, M. A. (2023). [More Useful Junk? Replicating the Effects of Visual Embellishment on Description and Recall of Charts](https://osf.io/dferj). OSF preprint.
- Tufte, E. R. (1983). [The Visual Display of Quantitative Information](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/). Graphics Press.
- [Nigel Holmes](https://www.nigelholmes.com/), personal website.
