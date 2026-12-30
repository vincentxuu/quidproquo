---
title: "Did Rosling's Audience Understand the Animated Bubbles? The 2006 TED Talk, Robertson's 2008 Experiment and a 2025 Data-Video Retest"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, animation, paper-reading]
lang: en
series:
  name: "Infographic Design"
  order: 85
tldr: "Robertson and colleagues tested Rosling-style animated bubble charts in 2008: animation was the fastest and most enjoyable for presentation, but across presentation and analysis, small multiples (one small chart per country, side by side) were answered more accurately. In 2025, data videos with narration and step-by-step highlighting still did not beat static charts on comprehension. Use animation when the audience follows a speaker who says which bubble to watch first; when readers must compare and find answers themselves, end on a static chart with the trails drawn."
description: "A reading guide to Hans Rosling's 2006 TED talk \"The best stats you've ever seen\" and Gapminder's animated bubble chart: what Rosling actually did on stage, how Robertson et al. (2008; IEEE VIS Test-of-Time award in 2018) compared animation, overlaid traces and small multiples, what a 2019 mobile-phone follow-up and a 2025 CHI data-video study found, and how to decide whether a time series should be animated, split into panels or shown as one static chart."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-rosling-bubbles)

In February 2006 the Swedish physician Hans Rosling gave a TED talk called "[The best stats you've ever seen](https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen)". Each country on the screen was a bubble: children per woman on one axis, life expectancy on the other, bubble size for population. He pressed play, decades of UN statistics ran in under a minute, and he called the action like a sportscaster: "It's China there, moving against better health there." The talk has more than 16 million views on TED's own site (December 2026) and is often held up as the model of data visualization.

The question here is simple: did the audience actually understand it? Nobody measured that in the room. In 2008, George Robertson and colleagues at Microsoft Research put this kind of animated bubble chart in front of study participants. Their paper, "[Effectiveness of Animation in Trend Visualization](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/tvcg2008-trendvis.pdf)", won IEEE VIS's [ten-year Test-of-Time award](https://ieeevis.org/year/2026/info/history/test-of-time-awards/). A mobile-phone follow-up came in 2019 and a data-video experiment in 2025. Rosling's arguments about global health and poverty are outside this piece; it looks only at his chart and how he used it.

By the end you should be able to decide, for any data that changes over time, whether to animate it, split it into small panels (what researchers call small multiples: one chart per country on identical axes, side by side), or show one static chart. You will also see that the "great show" in Rosling's talks was carried mostly by the speaker.

## A moving bubble chart, and what it was meant to prove

The software was called Trendalyzer. According to Robertson's paper, Hans, Ola and Anna Rosling built it in 2003. The three founded the [Gapminder Foundation](https://www.gapminder.org/about/about-gapminder/history/) in Stockholm in 2005, naming it after the London Underground announcement "Mind the gap". Google bought Trendalyzer in 2007 and the team moved to its California headquarters; [Gapminder Tools](https://www.gapminder.org/tools/) on Gapminder's site still offers the same kind of bubble chart for free.

The encoding is simple: one indicator on each axis, population as bubble size, region as colour, and then time moves forward. Time sits on no axis at all; it is shown by motion.

Rosling was explicit about what he wanted to prove. He had tested his students at the Karolinska Institute on five pairs of countries, asking which had higher child mortality. They averaged 1.8 correct, worse than chance. His conclusion: "The problem for me was not ignorance; it was preconceived ideas." His students still saw the world as "we" and "them": the West with long lives and small families, the Third World with short lives and large families. The animation was built to break that split. In 1962 there really were two groups; played forward to the present, most countries move into the "long life, small family" corner.

He also knew statisticians would object. Near the end he said they don't like this kind of chart, because they think real understanding needs statistical analysis. His answer: "But this is hypothesis-generating." The chart was for raising questions, not settling them.

```youtube
url: https://www.youtube.com/watch?v=hVimVzgtD6w
title: Hans Rosling, "The best stats you've ever seen", TED 2006
```

## What Rosling actually did on stage

Go back through [TED's transcript](https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen/transcript) and the moving bubbles turn out to be only one ingredient. Before and during each playback he did these things:

- **Asked the question before pressing play.** "Are the students right? It's still two types of countries? Or have these developing countries got smaller families?" The audience watched with a yes-or-no question in mind and only had to see which corner the bubbles headed for.
- **Named the bubbles as they moved.** "Can you see there? It's China there." "All the green Latin American countries are moving towards smaller families." "In the '80s here, you have Bangladesh still among the African countries." Nobody had to search through a hundred-plus bubbles; whatever he named, everyone looked at.
- **Compared two or three countries at a time.** The United States against Vietnam; South Korea against Brazil and Uganda. Everything else was background.
- **Broke averages apart.** Sub-Saharan Africa started as one big bubble; one click and it "bursts" into its countries. Then he split Uganda into five income groups to show the gaps beneath a national average.
- **Switched to trails when comparing speed.** To compare how fast South Korea and Brazil developed, he went back to 1960, said "we put trails on them", and played it again. The bubbles left their paths behind as they moved, and at the end the screen held two routes that could be compared for length and direction.

That last point deserves a second look: when Rosling himself needed a comparison, he made the screen end on a chart with the trails drawn. That choice, animation versus a static chart of trajectories, is exactly what Robertson's experiment tested.

## Robertson 2008: turning the audience into participants

Robertson, his Microsoft colleagues and John Stasko of Georgia Tech noticed something in their pilot studies: what made animation work in presentations was a narrator explaining what the data was doing and pointing out the important features. In analysis there is no narrator. The analyst does not know where to look and replays the animation over and over, waiting for something to pop out.

So they compared three designs, each under two kinds of use:

| Design | What it looks like |
|---|---|
| Animation | Trendalyzer-style; 25 years in 10 seconds; pause, scrub the time slider, select countries to see their trails |
| Traces | Every country's bubble for every year drawn on one chart and joined into lines; earlier years more transparent |
| Small multiples | One small chart per country on identical axes, side by side and grouped by continent; bubbles grow from small to large to show the direction of time |

The data were UN country statistics, split into a smaller and a larger set of countries. Tasks were adapted from questions in Rosling's talks, such as "Select 2 countries with significant decreases in energy consumption" and "Which continent had the least changes in GDP per capita?" Each kind of use had 18 participants:

- **Analysis**: each person worked alone and could replay the animation as often as they liked.
- **Presentation**: groups of six watched a projected screen, simulating a talk. The presenter first described a related but different trend, highlighting relevant countries during playback; then reset the animation, stated the task, and played it a second time with nothing selected. While answering, participants saw only the final year and could not replay.

## Results: fastest, most fun, and more error-prone

Overall accuracy was only 65%; the authors admit the tasks were harder than expected. Three findings stand out:

- **Accuracy: small multiples beat animation.** Pooling presentation and analysis, small multiples were significantly more accurate than animation; traces sat in between and could not be distinguished from either.
- **Speed depended on use.** In presentation, animation was fastest, about 16 seconds per task against more than 25 for the other two. In analysis it flipped: animation was slowest, averaging 83 seconds, because people kept replaying. All that replaying did not make them more accurate than the presentation group.
- **Enjoyment: animation won.** On a 0–6 scale for "I found the Animation view enjoyable", animation scored 4.8 while the other two stayed below 4. In the same questionnaire, "I lost track of some data points as they moved" got equally strong agreement.

In the group discussions afterwards, people called the animation "fun", "exciting", in one case "emotionally touching", and also complained that "the dots flew everywhere". One participant, watching a country reverse direction partway through, said: "I was following it until then, but then I lost it."

Yet asked which design they preferred, animation won only a few more votes. With many countries in a presentation setting, the condition most like a Rosling talk, traces actually got the most votes.

The authors' advice is a division of labour: analysts should explore the data with small multiples, then present with animation. Presenters should make sure the data tells a clean story; too many points, trajectories that reverse, and points that move out of step all confuse the audience.

## How far the experiment goes

Three limits matter if you want to use this result to claim "Rosling's audiences didn't understand":

1. **The presentation condition was not a real talk.** The presenter described a "related but different" trend, then participants answered a new question. Rosling's audiences only had to follow the point he was making, not find a different answer on their own. The experiment measured "can you answer a new question after watching", not "can you follow the speaker".
2. **Animation was fast in presentation partly because replay was impossible.** The authors say so in their discussion: only the final year was on screen, so participants had either decided during the first playback or had to guess.
3. **Eighteen people per group, and hard tasks.** Changes in bubble size were not tested, because the authors, citing [Cleveland and McGill](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock-en), expected area to be judged less accurately than position anyway.

So what the paper supports is this: when viewers must read trends and compare countries from moving bubbles themselves, animation leads to more errors and more lost points than side-by-side small charts. It does not show that the TED audience missed Rosling's argument.

## The 2019 mobile follow-up: the task picks the winner

Robertson's study used desktop monitors and a projector. In 2019, Matthew Brehmer, Bongshin Lee (a co-author of the 2008 paper) and colleagues moved the experiment onto phones in "[A Comparative Evaluation of Animation and Small Multiples for Trend Visualization on Mobile Phones](https://www.microsoft.com/en-us/research/wp-content/uploads/2020/02/TrendVisOnMobilePhones-InfoVis2019.pdf)". Ninety-six crowdworkers answered on their phones, with only a dozen or so points per chart.

Small multiples were faster on seven of nine tasks, but accuracy was mixed: no difference on five, small multiples more accurate on two, animation more accurate on two. Looking task by task, the authors offered an explanation:

- **Comparing length or angle** (which trail is straightest, which two changed most) favoured small multiples. The trails are on screen and the eye can go back and forth; with animation you have to rely on memory.
- **Spotting a point moving against the crowd** favoured animation. Points moving together are seen as a group, so the one going the other way pops out; split into separate panels, each point sits in its own cell and you can no longer see who is going against the crowd.
- People using small multiples reported slightly less confidence.

Their design recommendation was to use both in sequence: play the animation first to show that the data changes over time and which way it is heading, then transition to small multiples so readers can compare lengths and angles. That is the same direction as Rosling adding trails and letting the screen rest on the routes.

## The 2025 data-video study: narration didn't win either

Robertson's animation had no narration. What if, as in today's explainer videos, you add a voice-over and light up each element as it is mentioned?

Jen Rogers, Remco Chang and colleagues at Tufts and elsewhere published "[House Advantage or House of Cards? Stacking the Deck for Data Videos Leads to Null Results](https://www.cs.tufts.edu/~remco/publications/2025/CHI2025-DataVideo.pdf)" at CHI 2025. Its first paragraph is about Rosling. They sorted data videos into four categories and tested the one with "animation plus audio narration but no on-screen presenter"; the static group saw the same chart and the same caption text. "Stacking the deck" in the title means they deliberately set the conditions up in the video's favour:

- **Experiment 1**: an unfamiliar chart of overnight stays in national parks. The video read the caption aloud with synthetic speech and dimmed everything except the element being mentioned. After cleaning, 32 people in the static group and 34 in the video group answered 20 multiple-choice questions. Scores did not differ.
- **Experiment 2**: a parallel coordinates plot (one vertical axis per variable, each record a line crossing all of them), which most people find hard to read, with animated cues marking an outlier, a positive and a negative relationship. With 93 static and 86 video participants, comprehension still did not differ; the static group reported higher mental demand and effort.

As for "videos are more fun", the results were inconsistent too. In Experiment 1, two engagement items differed between groups, but the authors, looking at the distributions, read the static group as agreeing more that "the visualization was fun to explore". In Experiment 2, none of the four differed. Their conclusion is that data videos are "not categorically better", and that what needs study is whether their engagement benefits are worth their costs.

These two newer studies don't point exactly the same way as Robertson's: Robertson found more errors with animation, the phone study found it depends on the task, and the 2025 study found a tie. What they share: **none found that making it move makes it easier to understand**.

## Why the talk still feels understood

Back to Rosling. The 2025 study deliberately removed the human presenter, and Robertson's presentation condition was a scripted simulation. To this day, no experiment has tested the whole Rosling: a speaker who knows what is about to happen, asks the question first, points as it plays, and ends on the trails.

Robertson put it plainly when describing Trendalyzer: Rosling "is telling a story about the data and at key points in the presentation primes the observer to look at a particular part of the bubble chart before some significant event occurs." The animation supplies anticipation and emotion; the judgement has already been made for the audience by the speaker.

So what the audience "understood" was Rosling's claim: the world is no longer two groups of countries. They were never asked to read anything off the chart that he hadn't said. That effect is real, but it belongs to the speaker and the story, not to the animated bubble chart as a chart type. Put the same chart on a web page and let readers press play themselves, and you are in Robertson's analysis condition: replaying again and again and still losing track.

The Infographic Design series starts from the claim that [being clicked, being remembered and being understood are three different things](/posts/design/2026-12-10-infographic-click-remember-understand-en). Rosling's animated bubble chart is a good example: people like it and it helped the talk spread widely, but there is no evidence it beats a static chart for readers understanding it on their own, and sometimes it does worse. An audience saying it looked great is not evidence that they understood it.

## Animation, panels or one static chart

For any data that changes over time, answer three questions first:

| Question | Leans animation | Leans trails or small multiples | Leans one static chart |
|---|---|---|---|
| Who decides where to look? | A speaker or narration says "watch this one" first | Readers search and compare on their own | There is only one conclusion to see |
| What must readers answer? | The overall direction; who moves against the crowd | Who changed most, which path is straightest, which country was faster | A value or ranking in one year |
| How many points; do they reverse? | Few points, moving together, few reversals | Many points, reversals, each going its own way | No time axis needed |

In practice the usual answer is both, in order:

1. **Give the question before playing.** Have the narration or title say "watch whether the African countries catch up" instead of leaving viewers to hunt through dozens of bubbles.
2. **Light up only two or three bubbles while playing**, fade the rest, and highlight each one as it is mentioned. This is the same as [the signalling principle for explainer videos](/posts/design/2026-12-10-infographic-explainer-video-frames-en).
3. **End on a frame with trails**, or switch to small multiples, so readers can go back and compare lengths and angles. For interactive web versions, turn trails on by default (Gapminder Tools has a Trails toggle at the bottom).
4. **For versions readers explore on their own**, lead with static small multiples and make animation an optional play button. That matches what [the scroll, click or static experiments](/posts/design/2026-12-10-infographic-scroll-click-static-en) found: most readers won't press it.

Something you can do tonight: take a chart you plan to animate and, before each playback, write one line, "Now watch ___". Then write one question readers should be able to answer after it plays. If you can't write the first line, there is no speaker role yet, so make it static. If you can't write the second, the animation is only decoration.

## Self-check

**Scenario 1:** A marketing colleague wants to turn ten years of revenue and gross margin for the company's 30 product lines into a Rosling-style animated bubble chart on the annual-report website, so investors can "explore it themselves".

<details>
<summary>Suggested answer</summary>

This is Robertson's analysis condition: no speaker, readers looking for answers on their own, and a fair number of points. There animation was slowest and more error-prone than small multiples, and extra replays didn't make it more accurate. Use small multiples grouped by product line, each panel showing its ten-year trail, or at least turn trails on by default next to the animation. If you must animate, use it only at the start to show the one overall direction ("most product lines moved toward higher margins"), then stop on a static chart.

</details>

**Scenario 2:** You are making a three-minute explainer video about which of two countries developed faster over twenty years.

<details>
<summary>Suggested answer</summary>

This is exactly where Rosling switched to trails in his talk. Play the animation once, with the narration saying "watch South Korea and Brazil" before it starts and only those two highlighted; then rewind, draw the two trails and hold, so viewers can compare the routes. The mobile follow-up also found that for comparing lengths and angles, a static chart with trails beat animation.

</details>

**Scenario 3:** Someone says: "Data videos get far more views than static charts, so videos are easier to understand."

<details>
<summary>Suggested answer</summary>

Views measure being clicked, not being understood. The 2025 experiments deliberately gave the videos narration and step-by-step cues, and comprehension scores still did not beat static charts in either experiment; even "more fun" was inconsistent. To claim videos are easier to understand, you need a set of questions with right answers and a comparison between a video group and a static group.

</details>

## References

- Hans Rosling, "[The best stats you've ever seen](https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen)", TED 2006 (recorded February 2006); [transcript](https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen/transcript); [YouTube](https://www.youtube.com/watch?v=hVimVzgtD6w)
- Gapminder, "[History](https://www.gapminder.org/about/about-gapminder/history/)" (founding, Google's acquisition of Trendalyzer); [Gapminder Tools](https://www.gapminder.org/tools/) and its [guide (PDF)](https://www.gapminder.org/tools/assets/guide.pdf)
- Robertson, G., Fernandez, R., Fisher, D., Lee, B., & Stasko, J. (2008). [Effectiveness of Animation in Trend Visualization](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/tvcg2008-trendvis.pdf). *IEEE TVCG*, 14(6). [doi:10.1109/TVCG.2008.125](https://doi.org/10.1109/TVCG.2008.125)
- IEEE VIS, [Test-of-Time Awards](https://ieeevis.org/year/2026/info/history/test-of-time-awards/) (Robertson et al. 2008 received the 10-year InfoVis award at VIS 2018)
- Brehmer, M., Lee, B., Isenberg, P., & Choe, E. K. (2020). [A Comparative Evaluation of Animation and Small Multiples for Trend Visualization on Mobile Phones](https://www.microsoft.com/en-us/research/wp-content/uploads/2020/02/TrendVisOnMobilePhones-InfoVis2019.pdf). *IEEE TVCG*, 26(1). [doi:10.1109/TVCG.2019.2934397](https://doi.org/10.1109/TVCG.2019.2934397)
- Rogers, J., Shen, L., Mosca, A., Peck, E., Li, M., Hakone, A., Potter, K., & Chang, R. (2025). [House Advantage or House of Cards? Stacking the Deck for Data Videos Leads to Null Results](https://www.cs.tufts.edu/~remco/publications/2025/CHI2025-DataVideo.pdf). *CHI EA '25*. [doi:10.1145/3706599.3720256](https://doi.org/10.1145/3706599.3720256)
