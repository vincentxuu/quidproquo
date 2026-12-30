---
title: "What Makes a Chart Memorable: Borkin's 2013 and 2016 Memorability Studies, Eye Tracking, Titles, and Why Remembering Is Not Understanding"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, paper-reading, user-research]
lang: en
series:
  name: "Infographic Design"
  order: 2
tldr: "When each chart is shown for 1 second, charts with people or objects, many colors, and unusual chart types are easier to remember, but the authors of Borkin 2013 say themselves that this measures charts remembered as pictures, not understanding; their 2016 eye-tracking study found that the title is what readers look at and write down most. Later work shows readers recognize about eight in ten charts but answer only half of the questions about them, so if you want a chart understood, put the conclusion in a title at the top and test it with questions that have right answers."
description: "A reading guide to Borkin et al. 2013, 'What Makes a Visualization Memorable?', and 2016, 'Beyond Memorability': the MASSVIS image set, the 1-second memory game, the 10-second eye-tracking and blurred-recall study, the limits the authors drew themselves, how Li & Chen 2018, Kong 2019, VisRecall 2022, and Arunkumar 2023 revised the picture, and how to test recognition, recall, and understanding separately."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-borkin-memorability)

Articles about chart design often repeat one line: "Research shows charts with illustrations and color are more memorable." That line usually traces back to a 2013 IEEE visualization conference paper by Michelle Borkin and colleagues, "[What Makes a Visualization Memorable?](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Borkin-WhatMakesAVisualizationMemorable.pdf)" Borkin was a graduate student at Harvard at the time, working with Aude Oliva's lab at MIT, which studied why some photographs are especially easy to remember. They applied the same method to charts, hoping to give the visualization field's long-running argument over "chartjunk" (decoration unrelated to the data) something it could measure.

Two years later the same group published "[Beyond Memorability](http://olivalab.mit.edu/Papers/07192646.pdf)" (dated 2016 by the journal issue). They gave people more time per chart, added eye tracking, and asked participants to write down what they remembered. The image set behind both papers was later released as [MASSVIS](http://massvis.mit.edu/), and later memory studies often draw their charts straight from it.

If you make social media cards, slides, or figures for documentation and have heard "add pictures, it helps people remember," this explains where that line comes from and how far it goes. By the end you should be able to tell apart three things: a chart being recognized, its message being recalled, and its content being understood. You will also know which design advice these papers actually support (titles at the top, conclusions in the title) and which is a misreading ("more decoration works better").

## What the two papers set out to show

The 2013 question was simple: which charts are easier to remember? The authors drew a line in the introduction: "Clearly, a more memorable visualization is not necessarily a more comprehensible one." Their reasoning was that knowing what makes a chart memorable is a step toward asking what makes it engaging or effective.

The end of the same paper's abstract reaches further: measuring memorability, it says, is a "general metric" of whether information is useful, which ties being remembered to being useful. The paper holds both statements, so when you cite it, check which one you are citing.

The 2016 paper pushed further. Its conclusion: "a memorable visualization is often also an effective one." To back that up, the authors needed to show that people did more than recognize a chart; they could also say what it was about.

## 2013: a memory game with 1 second per chart

**Where the charts came from.** The team ([Borkin et al. 2013](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Borkin-WhatMakesAVisualizationMemorable.pdf)) scraped thousands of real charts from government and international organization reports, news media, the infographic site Visual.ly, and scientific journals, keeping only charts with a single plot area (not several small charts combined) for the image set. From these they picked 410 "target" charts, matching the mix of chart types and sources in the full set.

**How they tested it.** Participants were 261 online workers on Amazon Mechanical Turk. Charts flashed on screen one after another, 1 second each, and participants pressed a key when they saw one they had seen before; about a hundred other charts came between a chart's first and second appearance. The researchers computed how often each chart was recognized, and also, chart by chart, how often people said "seen it" when they had not (false alarms); together these gave each chart its memorability score.

The method was built for photographs, so it measures whether a chart's appearance can be recognized. Participants had no time to read titles or numbers.

**Finding 1: memorability belongs to the chart.** Split the participants randomly into two halves, and the two halves rank the charts almost identically, with a correlation of 0.81. Swap in different people, and the same charts get remembered.

**Finding 2: which charts are memorable.**

- Charts containing recognizable things such as people, animals, or objects (the authors call them human recognizable objects; "objects" below) scored clearly higher. Of the 12 most memorable charts overall, 11 contained objects.
- More colors meant higher memorability.
- Denser charts, with more non-data ink (gridlines, borders, decoration, and other marks that do not encode numbers), were also more memorable. This overturned the authors' own hypothesis that clean, minimal charts would be easier to remember.
- Unusual chart types (diagrams, trees and networks, matrices) beat bar and line charts. The authors' explanation: bar charts all look alike and interfere with each other, while charts with a distinctive look are less likely to get mixed up in memory.
- By source, Visual.ly infographics were the most memorable and government report charts the least. The authors note that Visual.ly charts are screened before publication and are made to grab attention.

**The line the authors drew.** The results section opens by saying the design "does not evaluate the cognitive impact or engagement of the visualization" and measures "how visualizations would be remembered if they were images." The conclusion adds that they do not want readers to remember the chartjunk but the data and trends the author meant to convey, and that the next step is to show that remembering a chart as a picture does not mean understanding it.

So what the 2013 paper supports is this: within 1 second, charts with objects, more color, and a distinctive look are easier to recognize. It does not support "decoration helps readers understand."

## 2016: 10 seconds, eye tracking, and written recall

**How they tested it.** This time the study ([Borkin et al. 2016](http://olivalab.mit.edu/Papers/07192646.pdf)) ran in a lab with 33 participants recruited around Cambridge and Boston, average age about 23. Using the 2013 target charts, the researchers first outlined every element in each chart: title, axes, legend, text annotations, objects, data area. The experiment had three phases:

1. **Encoding**: each chart was shown for 10 seconds while an eye tracker recorded where people looked. Each person saw about 100 charts.
2. **Recognition**: the old charts were mixed with an equal number of new ones, 2 seconds each; participants pressed a key when they recognized one.
3. **Recall**: recognized charts were shrunk and blurred until the text was unreadable, and participants were asked to "describe the visualization in as much detail as possible." Visualization experts scored each description from 0 to 3; a top score had to cover the topic, the data, the main message, and one extra detail.

**Finding 1: charts memorable at 1 second are still memorable at 10.** The memorability rankings from the two studies correlated at 0.62. With more time everyone remembered more, but which charts stuck and which were forgotten stayed broadly the same.

**Finding 2: the title is what people look at and write down.** When a chart had a title, it was among the elements participants looked at most, and the element most often mentioned in their descriptions. Position mattered too: titles at the top of a chart were looked at 76% of the time, titles at the bottom 63%.

The authors' example is blunt. A chart titled "66% of Americans feel Romney Performed Better Than Obama in Debates" got its main message recalled more often than a chart titled just "Cities."

**Finding 3: objects did not steal attention.** Overall, people spent less time looking at objects than at any other element, and charts with objects got better descriptions. The authors also warn that objects unrelated to the data or message can make people misremember what a chart was about.

**Finding 4: saying it twice helps.** Charts that repeated the main message through the title, annotations, or pictures ("message redundancy") got better descriptions. So did "data redundancy," such as printing values directly on bars.

### How far the 2016 data goes

"A memorable chart is often also effective" rests on a correlation: the 1-second memorability score and the description quality after 10 seconds correlate at 0.34, a weak positive relationship. The authors themselves say they cannot claim causation and suggest a third factor, such as how relevant the topic is to the viewer, could drive both.

Three more conditions matter:

- **Description quality is a score assigned by experts**, not a reader's accuracy on questions. Writing down the topic and one message earns a high score, which does not show the reader could read off numbers or trends.
- **Recall was cued with a blurred version of the chart**, which the authors acknowledge may make visual elements easier to recall.
- **The participants were 33 young people from the Boston area**, unlike the 2013 Mechanical Turk workers, who spanned a wide age range.

So the safer reading is: readers can say more about memorable charts, but the gap between "can say what it is about" and "understood it" was not measured.

## What later research changed

### "More color and more clutter" does not hold for every image set

Researchers at Ohio State used the same memory game on figures from scientific papers, such as 3D simulations and medical images ([Li & Chen 2018](https://arxiv.org/pdf/1808.00607)). They first re-tested a sample of Borkin's charts, and the memorability ranking closely matched the original (correlation 0.69), so the method itself reproduces.

For scientific visualizations, though, the result flipped: colorful, cluttered images were harder to remember. The authors say outright that this contradicts the infographic results. The 2013 finding that more color and density help looks more like a property of that particular mix of news, government, and infographic charts than a rule for all charts.

### Titles cut both ways

The 2016 paper showed people remember titles. [Kong, Liu, and Karahalios 2019](https://hidykong.com/papers/Kong-CHI19-titles.pdf) deliberately made titles and charts say different things: for example, the chart emphasized US military spending rising in dollars while the title said spending as a share of GDP was falling. Each condition had 100 participants recruited to match the US population on age, gender, income, and other traits.

The most common recall was just the topic (about half). Among the rest, those who echoed the title outnumbered those who echoed the chart about two to one. Most participants also did not see the information as biased. The study had no condition where title and chart agreed, so it cannot say how large the shift is; but it is enough to show that what readers remember is often the sentence you wrote, and that sentence can pull them away from the data.

### Recognizing a chart is not the same as answering questions about it

[VisRecall](https://arxiv.org/pdf/2112.15217) (Wang et al. 2022, University of Stuttgart) turned recall into a quiz. The team took 200 charts from MASSVIS (deliberately leaving out infographics) and wrote five kinds of multiple-choice questions for each: what the title said, the overall trend, the highest or lowest point, picking out items that meet a condition, and reading off a specific value. Online participants viewed each chart, then answered next to a blurred version.

The gap was large: participants recognized 83% of the charts on average but answered only 49% of the questions correctly. Title questions were the easiest; for questions about specific values, a quarter of participants simply chose "I cannot remember."

Scores on these questions correlated with Borkin 2016's description quality at only 0.35, so the two methods are not capturing quite the same thing.

VisRecall also found no chart that was hard to recognize yet easy to answer questions about. Being memorable is a precondition for being recallable, but it does not guarantee it. Charts that were easy to recognize but hard to answer about were mostly single-color charts with little decoration, including some built from stacked pictograms. Charts that scored high on both shared a large, prominent title plus explanatory text.

### Readers store a chart as an "image" or as "information"

[Arunkumar et al. 2023](https://arxiv.org/pdf/2307.10571) came at it from another angle. Their question: does a reader take a chart in as an "image" or as "information"? They had online participants rate 500 real-world charts, then had a separate group of in-person participants view charts and describe aloud what they remembered.

What pushed a chart toward "information" was mainly axes, tick marks, and text annotations; objects, photo-realistic pictograms, many colors, and dark backgrounds pushed it toward "image." Charts seen as images felt more pleasant, and recall focused on their appearance and individual data points; charts seen as information were recalled through their title, message, and trends. The authors describe the work as exploratory, with recall spoken immediately after viewing and no measure of long-term memory.

Put next to Borkin 2013, the overlap is objects and many colors: they make a chart recognizable in 1 second, and they also lead readers to treat it as a picture rather than as data.

### The 2013 memory game has not been redone at scale

The studies above each re-test a small part or switch to a different measure. No study has yet repeated the 2013 1-second memory game at the same scale, and there is no version with Chinese-language readers. When you cite "what makes a chart memorable," remember that the evidence still rests mostly on this set of early-2010s, mostly English charts.

## Why these papers got read as "decoration works," and are they still worth reading

The misreading is easy to understand. The 2013 title asks what makes a visualization memorable, and the list of findings is easy to lift: objects, color, unusual chart types. In the conclusion the authors quote Tufte and also Nigel Holmes, the infographic designer who argued charts can be fun (the experiment run on his illustrated charts is covered in "[Are Embellished Charts More Memorable?](/posts/design/2026-12-10-infographic-bateman-useful-junk-en)"), and say the results seem to support both sides; in retelling, that easily shrinks to "the decoration camp won." The limit that this measures charts remembered as pictures sits in the methods and results, and it is the first thing to drop out of a summary.

Both papers are still worth reading, for three reasons:

- **They break "remembering" into measurable steps.** 1-second recognition, 10-second viewing, blurred recall: VisRecall and Arunkumar both build on this framework with new measures. To read the follow-up work, you need to know what these two papers measured.
- **The 2016 title evidence is practical.** Titles are looked at most, written down most, and looked at more when placed at the top. Kong 2019 and VisRecall both see the pull of titles too.
- **The MASSVIS image set is public.** If you want to run your own test, or just see what memorable and forgettable charts look like, you can browse it.

## Is remembering a chart the same as understanding it?

No. Taken together, these papers and the follow-up work suggest that a reader's memory of a chart has at least three layers, each measured differently:

| Layer | What the reader can do | How it is measured | Main evidence |
|---|---|---|---|
| Recognize | Knows they have seen it before | 1–2 second recognition test | Borkin 2013; objects, color, unusual chart types help |
| Recall the message | Can state the topic and a one-line conclusion | Free recall, scored for description quality | Borkin 2016; titles and message redundancy help |
| Understand | Can answer about trends, extremes, values | Questions with right answers | VisRecall 2022; 83% recognized, 49% answered correctly |

Each layer is the entrance to the next, but it does not lead there on its own. [Borkin 2016](http://olivalab.mit.edu/Papers/07192646.pdf) closes by quoting the communication writer Jean-Luc Doumont: to get people to understand, "we must first get them to pay attention." A memorable chart makes readers stop; whether they then understand it depends on the title, axes, and annotations delivering the message.

## Using this when you make a chart

### A way to judge claims: which layer did the study measure?

Next time you see "research shows this design is more memorable," ask whether it measured recognition, recall, or correct answers. A 1-second recognition result cannot support "readers understand it better"; a description-quality result cannot support "readers can read the numbers." When you later read studies on decoration, pictograms, or explainer graphics, ask the same question first.

### Four things you can do tonight

1. **Put the conclusion in a title at the top.** Open a chart you made recently. If its title is a noun like "Revenue" or "Model scores," rewrite it as a one-sentence conclusion, such as "Model A scores higher than B at half the inference cost," and put it above the chart.
2. **Remove illustrations unrelated to the data.** For every person, icon, or photo, ask: which thing in the data does it stand for? If you cannot answer, remove it or replace it with a pictogram that maps to a number.
3. **Say the key point twice.** Label the most important bar with its value, and add a one-line annotation next to it that restates the conclusion. You do not need to label every bar.
4. **Test the three layers.** Show the chart for 10 seconds to three people who have not seen it. The next day, first ask "Do you remember this chart?" (recognize), then ask them to write one sentence about what it says (recall). Finally ask one question with a right answer, such as "Which year was highest?" (understand). Record the three layers separately and you will see where your chart gets stuck.

For the overall framework of being clicked, remembered, and understood, see [the first article in the series](/posts/design/2026-12-10-infographic-click-remember-understand-en). To check how far a design claim can be trusted, read on to "[How Much Should You Trust "Research Shows"?](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en)": why visualization studies are rarely replicated, and three questions for checking any design claim.

## Appendix: study setups for both papers and the follow-up work

| Study | Charts | Participants | Viewing time | What was measured | Key numbers |
|---|---|---|---|---|---|
| Borkin 2013 | 5,693 scraped, 2,070 single-panel, 410 targets (17 dropped for extreme aspect ratios) | 261 MTurk workers, ages 16–66 | 1 s, 1.4 s gap | Recognizing repeated charts | Mean hit rate 55% (scene photos 67.5%, faces 53.6%); split-half rank correlation 0.81 |
| Borkin 2016 | The same 393 targets plus 393 new charts | 33 people from the Boston area, mean age 22.9 | 10 s encoding, 2 s recognition, 20 min recall | Eye movements, recognition, free descriptions over blurred charts | With a title present, it was fixated 59% of the time and described 46%; description quality 1.90 with title vs 1.30 without; 1-second memorability vs description quality correlation 0.34 |
| Li & Chen 2018 | 50 charts from Borkin's set plus 228 scientific visualizations | 677 MTurk workers | 1 s | Same as 2013 | Rank correlation with Borkin 0.69; colorful, cluttered scientific images harder to remember |
| Kong et al. 2019 | 2 custom charts with mismatched titles | 100 per condition via Qualtrics | Untimed | Recalled main message, perceived bias | About half recalled only the topic; 34% echoed the title, 14% the chart (milder mismatch condition) |
| VisRecall 2022 | 200 from MASSVIS (infographics excluded) | 305 MTurk workers | 10 s and 20 s | Recognition plus five question types | 83% recognized, 49% answered correctly; title questions 66% |
| Arunkumar et al. 2023 | 500 charts, 100 in the recall study | 250 on Prolific; 101 in person | 10 s for rating; 30 s in the recall study | Image-vs-information rating, spoken recall | Split-half rating correlation 0.82; effect size for axes pushing a chart toward "information" around d = 0.9 (large by convention) |

## References

- Borkin, M. A., Vo, A. A., Bylinskii, Z., Isola, P., Sunkavalli, S., Oliva, A., & Pfister, H. (2013). [What Makes a Visualization Memorable?](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Borkin-WhatMakesAVisualizationMemorable.pdf) *IEEE Transactions on Visualization and Computer Graphics*, 19(12), 2306–2315.
- Borkin, M. A., Bylinskii, Z., Kim, N. W., Bainbridge, C. M., Yeh, C. S., Borkin, D., Pfister, H., & Oliva, A. (2016). [Beyond Memorability: Visualization Recognition and Recall](http://olivalab.mit.edu/Papers/07192646.pdf). *IEEE Transactions on Visualization and Computer Graphics*, 22(1), 519–528.
- [MASSVIS: Massachusetts (Massive) Visualization Dataset](http://massvis.mit.edu/). MIT / Harvard.
- Li, R., & Chen, J. (2018). [Toward A Deep Understanding of What Makes a Scientific Visualization Memorable](https://arxiv.org/pdf/1808.00607). IEEE Scientific Visualization Conference (SciVis).
- Kong, H.-K., Liu, Z., & Karahalios, K. (2019). [Trust and Recall of Information across Varying Degrees of Title-Visualization Misalignment](https://hidykong.com/papers/Kong-CHI19-titles.pdf). CHI.
- Wang, Y., Jiao, C., Bâce, M., & Bulling, A. (2022). [VisRecall: Quantifying Information Visualisation Recallability via Question Answering](https://arxiv.org/pdf/2112.15217). *IEEE Transactions on Visualization and Computer Graphics*, 28(12), 4995–5005.
- Arunkumar, A., Padilla, L., Bae, G.-Y., & Bryan, C. (2023). [Image or Information? Examining the Nature and Impact of Visualization Perceptual Classification](https://arxiv.org/pdf/2307.10571). IEEE VIS.
