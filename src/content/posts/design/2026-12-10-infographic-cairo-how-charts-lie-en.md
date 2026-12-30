---
title: "Are Misleading Charts Mostly Badly Made, or Misread? Cairo's How Charts Lie Introduction, 9,958 Pandemic Tweets and the Inverted Y-Axis Experiments"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, misinformation, books]
lang: en
series:
  name: "Infographic Design"
  order: 16
tldr: "When people mislead with charts on social media, they mostly use charts that are drawn correctly: a 2023 study of 9,958 pandemic tweets with charts found that only about 12% broke common design guidelines, and the misleading came from cherry-picked time windows, missing comparison groups and coincidences read as causes. The introduction of Cairo's How Charts Lie already calls a bar chart that does not start at zero the most conspicuous trick, but only one of many. Before publishing, write one sentence on how readers are most likely to misread your chart and draw the missing baseline onto it; never flip the vertical axis, because at a glance most readers read an inverted axis backwards."
description: "A reading guide to the publisher-released introduction and one excerpt of Alberto Cairo's 2019 How Charts Lie: the five ways charts lie, and the introduction's election map, murder rate, tax-rate bar and scatter plot examples. It then sets them against Lisnic et al.'s 2023 analysis of 9,958 COVID tweets, their idea of vulnerable visualizations, and the inverted y-axis experiments of Pandey 2015 and Rho 2024, and ends with a way to head off misreadings of your own charts."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-cairo-how-charts-lie)

In April 2017, U.S. President Donald Trump sat down with three Reuters journalists. Partway through, he handed them a county-level map of the 2016 election: "Here, you can take that, that's the final map of the numbers. It's pretty good, right? The red is obviously us." Roughly 80% of the map's surface is red, which reads like a landslide. The popular vote was Trump 46.1%, Clinton 48.2%. Every county on the map is colored correctly; the problem is that it shows land, not people.

That story opens *How Charts Lie*, the 2019 book by [Alberto Cairo](https://com.miami.edu/profile/alberto-cairo) ([W. W. Norton](https://wwnorton.com/books/9781324001560); Traditional Chinese edition《[圖表會說謊](https://ipac.nlpi.edu.tw/search?searchField=ISBN&searchInput=9789864779222)》, Business Weekly Publications, 2020). Cairo has spent two decades making charts and teaching others to make them, and teaches at the University of Miami. The publisher released the whole [introduction](https://www.dropbox.com/s/mkleh7baja879xq/HowChartsLie_INTRODUCTION.pdf?dl=0) as a free download; this guide reads the book through that introduction plus one authorized excerpt, since the introduction gives one example of each way charts lie.

By the end you will know what the evidence says about whether misleading charts are mostly badly made or misread. You will also be able to write one sentence about the most likely misreading of your own chart and block it before you publish.

## The introduction's examples: only one is a badly made chart

The introduction is only twenty pages, but it is dense with examples. Sorted by where the error lies:

| Example | What is right on the chart | What goes wrong | Which kind |
|---|---|---|---|
| 2016 county map | Each county's winner is colored correctly | Land area answers "how many people backed whom" | Too little data: winners only, no vote counts |
| Krugman's murder-rate line | The 1960–2014 figures are right | An early-2018 column stops at 2014, missing three years of increases | Too little data |
| Fox News tax-rate bars | 35% and 39.6% are labeled | The axis doesn't start at zero, so a gap of under five points is blown up | Bad design |
| Pew's scatter plot question | A standard scatter plot | About four in ten respondents couldn't interpret it | Readers can't read it |
| Rep. King's violent-death table | The country rates are real | Infers individual migrants' violence from national averages | Readers read too much into it |

### The map: land, not people

The county map was widely reposted by conservative media and ended up on the cover of a book called *Citizens for Trump*. Cairo suggested the author either change the map or retitle the book *Counties for Trump*, since the map shows counties, not citizens. Liberals preferred a different version: one bubble per county, sized by the winner's vote count. That one is flawed too. It shows only the winner's votes, so Clinton voters in conservative areas vanish. Cairo's conclusion is that both sides miss the point. The president is chosen by the Electoral College, so if you want a victory chart, chart electoral votes: Trump 304, Clinton 227.

The same election data yields several maps that are each "not wrong" and each answer a different question. For how to handle the gap between area and population, see the series article "[Area on a Map Is Not People](/posts/design/2026-12-10-infographic-map-area-not-people-en)".

### The murder rate: a correct chart whose data stops too early

In January 2018, the economist Paul Krugman used his New York Times column to rebut Trump's claims of a crime wave. He included a U.S. murder-rate line running from 1960 to 2014, with a clear long-term decline. Cairo points out that the FBI already had solid figures for the next two years and a preliminary estimate for the year after. Add them and the murder rate rose three years running, which doesn't look like Krugman's "bobbles". Cairo also says he doesn't think Krugman hid the data on purpose. His rule is never to attribute to malice what carelessness explains.

Then he digs one level deeper: the national rate itself hides something. The rise is concentrated in a few neighborhoods of some cities; most of the country is safe. He uses a bar analogy. Nine people who have never killed anyone are having a drink when a Mob hitman with 50 kills walks in, and the average kill count per drinker jumps to 5. That doesn't make you an assassin.

### The tax bars: the most conspicuous trick

In July 2012, Fox News reported that if the Bush tax cuts expired, the top federal tax rate would rise from 35% to 39.6%. The bars on screen didn't start at zero, so the second towered over the first. Cairo's rule is simple: when numbers are encoded as the length or height of bars, the lengths must be proportional to the numbers, so the baseline should be zero.

He then adds a remark that shows how the book places badly made charts. A non-zero baseline, he says, is "the most conspicuous trick in the book". But fudging with scales is only one strategy among many: "There are many others that are far less easy to spot."

### The scatter plot and the fruit chart: a correct chart readers still can't read

Next Cairo writes that even a correctly designed chart can deceive us because we don't know how to read it. He cites a [2015 Pew Research Center science-knowledge survey](https://www.pewresearch.org/short-reads/2015/09/16/the-art-and-science-of-the-scatterplot/): one question asked people to interpret a scatter plot of sugar consumption and decayed teeth across countries, and about 37% didn't pick the right reading. Another example is a Columbia University study. Researchers showed more than 100 people a chart that used fruit icons for "servings of fruit per week". Many read it literally, as if they had to eat exactly the fruits pictured; one complained, "But a whole pineapple?"

Pew interviewed Cairo for that survey. He said: "Visualizations should be read. They are like a piece of text." A chart is not an illustration you take in at a glance; you read it the way you read prose.

### The violent-death table: readers reading too much into it

The last example has no design problem at all. In February 2018, Steve King, a congressman who favors strict limits on immigration, tweeted a table ranking countries by violent death rate. He said the U.S. imports young men from cultures with more than sixteen times its violent death rate. The numbers are real, but "these countries are violent" doesn't get you to "the people who come from them are violent". People fleeing violent countries may be the gentlest of all. Cairo calls this the ecological fallacy: inferring individual traits from population patterns. He traces such errors to confirmation bias, our habit of using numbers and charts to reinforce what we already believe.

### Another excerpt: not a lie, but not the whole truth

The [Marketplace excerpt](https://www.marketplace.org/story/2019/11/19/misleading-charts-are-everywhere-heres-how-to-spot-them) adds a harder case to catch. Cairo imagines running a 30-person company. His annual report says he employs equal numbers of men and women, and that three-fifths of his female employees earn more than men of the same rank. Both statements are true. What he leaves out is that, because managerial salaries are so unequal, men earn more on average. He then turns to a 2018 BBC report that women at Barclays earned up to 43.5% less than men. The figure is correct, but men and women at the same level earned nearly the same. The problem was that women were mostly in junior roles and managers were mostly men, so the fix lies in promotion, not in equal pay for equal work.

Put these together and the answer starts to take shape. By a badly made chart I mean one whose drawing breaks reading conventions: a scale that doesn't start at zero, an upside-down axis, quantities shown as area. By that definition only the tax bars are badly made. The other charts are drawn correctly; what goes wrong is which data was chosen, what was left out, and how readers read. Deliberately leaving data out is a problem too, but it is a problem of data selection, not of drawing.

## What Cairo sets out to show: charts lie, and readers lie to themselves

Near the end of the introduction, Cairo gathers these examples into one sentence:

> Charts may lie in multiple ways: by displaying the wrong data, by including an inappropriate amount of data, by being badly designed—or, even if they are professionally done, they end up lying to us because we read too much into them or see in them what we want to believe.

The first three are the chart maker's doing: wrong data, too little or too much data, bad design. The fourth sits with the reader. However professional the chart, a reader who reads too much into it, or sees only what they want to believe, gets lied to anyway. A page earlier he put it more bluntly:

> Very often, charts lie to us because we are prone to lying to ourselves.

He wrote the book because public debate is increasingly driven by statistics and charts, and people need to read charts to take part in it. So the book is not only about catching bad charts; it also asks readers to build a skill. Cairo borrows a term the geographer William Balchin coined in the 1950s: graphicacy. Literacy is reading and writing, numeracy is handling numbers, and graphicacy is interpreting visuals. In the introduction's last paragraph he promises that by the end of the book readers will be able to spot the lies and also recognize the truths in good charts. Chapters 2 through 6 follow these categories: poor design, dubious data, insufficient data, concealed uncertainty and misleading patterns.

## Later research: what misleading looks like in 9,958 pandemic tweets

Cairo's book distills one designer's experience, and he picked the examples. In 2023, Maxim Lisnic and three colleagues at the University of Utah published "[Misleading Beyond Visual Tricks: How People Actually Lie with Charts](https://doi.org/10.1145/3544548.3580910)" at CHI, the main human-computer interaction conference. They asked the question from the other end: instead of starting from known bad charts, look at how ordinary people actually use charts to spread misinformation online.

### How they did it

The team drew a random sample of English-language COVID-19 tweets from mid-2020 to autumn 2021. Two machine-learning models flagged tweets likely to contain charts, and the researchers then removed misclassified images and charts unrelated to the pandemic by hand. That left 9,958 tweets with pandemic charts, which the researchers classified one by one by hand: where the chart came from, which side the text took, whether there was a design violation, and where the reasoning went wrong.

How do you decide whether a chart misleads? The team first tried the obvious route: four people independently rated how deceptive the charts in 400 tweets were, and they barely agreed. Each focused on different features and was swayed by their own views about the pandemic. So the team turned to the tweet text instead. A tweet counted as misleading when its author used the chart as the main evidence for a conclusion and the reasoning was flawed.

### What they found

Some context first: about 85% of the tweets were neutral, simply posting a chart as a status update without arguing anything from it.

Across the whole data set, only about 12% of tweets had charts that broke common design guidelines, such as dual axes (two vertical axes with different scales on one chart), quantities shown as area or 3D shapes, truncated axes (a vertical axis that doesn't start at zero) or inverted axes. The share was about the same in tweets with and without reasoning errors (11% and 13%), and about the same in neutral tweets, tweets supporting public-health measures and tweets opposing them. In other words, guideline-breaking charts were not disproportionately used to mislead. Among tweets with COVID-skeptic readings, 87% of the charts had no design violation at all.

The misleading came from the reasoning. The team describes several common reasoning errors:

- **Cherry-picking**: posting Sweden's death curve alone to argue lockdowns were unnecessary. Or comparing the same summer weeks of two years while skipping the steep drop in cases after vaccines rolled out.
- **Deciding for yourself how bad is bad**: there is no agreed standard for how serious a pandemic has to be, so posters draw their own line and say the numbers fall short of it. For example, "only" 1 in 23 deaths was from COVID, or mortality was "only" 15% above the previous five years.
- **Causal inference**: marking the vaccination start date on Uruguay's case curve to imply vaccines caused the rise.
- **Data validity**: claiming the data was faked when it wasn't, and ignoring real caveats when it was convenient. One post compared Iceland's cases with Nigeria's, though Iceland ran over 200 times as many tests per person.
- **Ignoring statistical nuance**: giving numbers for one group with no comparison group. Or, like a chart from a U.S. CDC report on an outbreak in Massachusetts, showing that most cases were vaccinated without showing that most of the local population was vaccinated.
- **Incorrect reading of the chart**: misreading caused directly by a design problem was the rarest reasoning error of all.

More than 40% of COVID-skeptic charts were screenshots of data-exploration dashboards such as [Our World in Data](/posts/design/2026-12-10-infographic-our-world-in-data-en) or Worldometer, where anyone can pick countries and time windows. Among opinion tweets, 58% of the charts were existing charts from government, media or data sites.

The team coined a term for this: vulnerable visualizations. The data is accurate and the maker had no intent to mislead. But the chart doesn't show important context and doesn't anticipate a biased reading. That makes it easy to screenshot, annotate and pair with a caption that turns it into evidence for someone else's argument.

### Why badly made charts were rarer

The authors offer two explanations. First, someone attaching a chart to a post and writing text about it spends longer with the chart and reads it more carefully than a quick glance would. Second, unless the data is fabricated, a badly designed chart usually still contains what you need to read it correctly, so other users can point out the mistake. A correct chart with a missing premise is much harder to rebut.

They also compare their figures with an earlier study of charts that people online had tagged as "misleading": there, 57% had design or perception problems. The source of the gap is simple: people who collect bad charts are looking for visual tricks. If your sense of "misleading charts" comes from textbooks and collections of bad charts, you are looking at a selected sample.

### What the study can't measure

The authors list the limits themselves. The data covers only English-language pandemic discussion on Twitter (now X). They could only detect misreadings that posters spelled out in their text; viewers who were quietly misled and never posted are invisible. And the first author coded all 9,958 tweets alone, using a codebook that two authors finalized after iterating on a 200-tweet sample.

## Badly made charts still do harm: the inverted y-axis

Lisnic's results don't make design rules irrelevant. Posting on social media means looking at a chart for a while before writing. When an ordinary reader glances at a chart while scrolling, some design problems flip the conclusion outright.

The standard example is Reuters' 2014 "Gun deaths in Florida". The vertical axis is upside down, with zero at the top and the red area growing downward. Florida passed its Stand Your Ground law in 2005. Gun deaths then rose, but on this chart they look like they fell. The designer, Christine Chan, said on Twitter that she preferred to show deaths in negative terms: "It's a preference really, can be shown either way." Her inspiration was a chart of Iraq War deaths whose bars hang down like dripping blood (see [Skepchick's 2014 roundup of the tweets](https://skepchick.org/2014/04/bad-chart-thursday-stand-your-ground/)).

Two experiments measured the cost of inversion:

- **Pandey et al. 2015** ([CHI](https://doi.org/10.1145/2702123.2702608), New York University): participants recruited on the crowdsourcing platform Amazon Mechanical Turk. The chart showed a fictional group's access to safe drinking water, and the correct answer was "improved". Of 38 people who saw the inverted version, 30 answered "declined"; nearly everyone who saw the normal version got it right. The same paper tested bars that don't start at zero: people who saw the truncated version judged the difference to be larger.
- **Rho et al. 2024** (the Cognitive Science Society's annual conference, [CogSci](https://escholarship.org/uc/item/0kk6b4cn); University of Wisconsin–Madison): 68 undergraduates each saw 14 types of "misleading graph" and matching normal versions. Beforehand, they were told to read the charts quickly, as when scrolling social media. For a line chart with an inverted y-axis, accuracy fell from 97.0% to 16.5%, the second-most misleading type after an x-axis with irregular time intervals. Truncated y-axes on bar and line charts had an effect on getting the answer right that their statistical model rated negligible. Pictorial bars and an exaggerated y-axis maximum had no significant effect. One of the sources they drew the techniques from was Cairo's book.

Rho and colleagues read this as readers leaning heavily on the convention that values increase from bottom to top and left to right. Break that convention in an axis's direction or spacing and the damage can exceed that of 3D effects. The limits: all participants were undergraduates, the question types differed across chart types, and the authors themselves call for testing with broader audiences.

The two experiments disagree about truncated bars only on the surface, because they ask different questions. Pandey asked how big the difference looks, and the truncated version made it look much bigger. Rho asked for values that had to be worked out, and with a clearly labeled scale readers could still calculate them correctly. So truncated bars inflate the impression without making people misread the numbers much, while an inverted axis flips the direction itself. For other experiments on truncated axes, see "[Which Newsroom Chart Rules Have Evidence](/posts/design/2026-12-10-infographic-newsroom-rules-evidence-en)".

Now bring Lisnic back in. Inverted axes appear in under 1% of the tweets, yet in a quick-reading experiment they make most people read the chart backwards. Lisnic counted how often misleading happens; Rho and colleagues measured how bad it is when it does. You need both.

## Is the book still worth reading?

Yes, especially if you are starting to read charts seriously. Judging from the introduction, it is written for general readers and explains even how to read a scatter plot from scratch. The examples come from news stories, politicians' tweets and TV graphics, and most come with a redrawn version. Cairo is also generous toward chart makers. He says he has made most of the mistakes he calls out, so the book reads less like a scolding than like eye training. The Traditional Chinese edition is easy to find, and Taiwan's public libraries hold it.

Two caveats. First, nearly all the examples come from U.S. politics in 2016–2018. Readers elsewhere will need to translate them into familiar cases, such as election maps or median versus average pay. Second, the book predates Lisnic's study. Cairo already says in the introduction that truncated axes are only one trick among many. Still, if what sticks with you afterwards is truncated axes and 3D pies, Lisnic's data suggests giving more attention to the chapters on insufficient data and misleading patterns.

The book is written mainly for chart readers, though Cairo also notes in the introduction that by becoming a better chart reader you may become a better chart designer.

## Where misleading mostly comes from

Back to the opening question. On current evidence, **in public discussion, misleading mostly comes from charts that are drawn correctly but read wrongly or used to support a wrong conclusion**. Badly made charts are less common, and they vary a lot in how much harm they do. Inverted axes and uneven time axes make glancing readers read the chart backwards; truncated bars mostly exaggerate a difference.

For people who make infographics, this changes what "done" means. Earlier articles in this series dealt with getting readers to read correctly and quickly; "[What Goes Wrong with Pie Charts, 3D and Area Icons](/posts/design/2026-12-10-infographic-pie-3d-area-en)", for instance, covers misreadings caused by design itself. Cairo's book and Lisnic's study add another layer: once a chart leaves your article it gets screenshotted, reposted and paired with someone else's words. A readable chart also needs to carry, on the chart itself, the information that refutes the wrong conclusion when it is taken out of context.

## Write one sentence on how your chart is most likely to be misread

Lisnic and colleagues make a concrete recommendation: draw the premises readers might fill in for themselves directly onto the chart. Had the CDC chart included a bar for the local vaccination rate, the claim that vaccinated people get infected more easily would not stand. Data sites often put a small note under a chart saying actual cases are likely higher, and such notes tend to go unnoticed. The authors suggest replacing them with cues that change by country and appear on the curve itself.

Three steps:

1. **Write the misreading.** Next to your draft, write: "Readers are most likely to read this chart as ___, because the chart doesn't show ___." If nothing comes to mind, walk through the reasoning errors above. Did I pick the time window? Is there a comparison group? Do readers know the denominator? Is data quality the same across groups? Will two things that happen at the same time be read as cause and effect?
2. **Turn the missing premise into something on the chart.** Use a gray bar or reference line for the baseline, an annotation line with a short note for events, and a band for uncertainty: a pale strip drawn above and below the line, marking the range the value could plausibly fall in (for how such ranges are drawn and misread, see "[Why Error Bars Get Misread](/posts/design/2026-12-10-infographic-error-bars-misread-en)"). A note in the caption doesn't count, because captions often get left behind when a chart is screenshotted. For where to put labels, see "[Where the Words Go](/posts/design/2026-12-10-infographic-annotation-legends-en)"; for the trade-offs of conclusion titles, see "[Should a Chart Title State the Conclusion?](/posts/design/2026-12-10-infographic-conclusion-titles-en)".
3. **Check axis direction and spacing.** Values should increase upward, and time axes should be evenly spaced. If you genuinely need an inverted axis (depth, rank), label it next to the axis: "deeper going down" or "1 = top rank".

Something to do tonight: open a chart you published recently and pretend you want to refute it. Screenshot it, keep only the chart, and write the misleading caption you would add. Then check whether anything on the chart would make that caption fall apart. If nothing does, add it.

## References

- Cairo, A. (2019). *How Charts Lie: Getting Smarter about Visual Information*. W. W. Norton.
  - [Introduction PDF (released with the publisher's agreement, Dropbox)](https://www.dropbox.com/s/mkleh7baja879xq/HowChartsLie_INTRODUCTION.pdf?dl=0)
  - [Author's blog: Read the first 20+ pages of 'How Charts Lie' for free (2019-10-08)](http://thefunctionalart.blogspot.com/2019/10/read-first-20-pages-of-how-charts-lie.html)
  - [Marketplace excerpt: Misleading charts are everywhere. Here's how to spot them. (2019-11-19, used with the publisher's permission)](https://www.marketplace.org/story/2019/11/19/misleading-charts-are-everywhere-heres-how-to-spot-them)
  - [W. W. Norton book page](https://wwnorton.com/books/9781324001560)
- Cairo, A. (2020).《圖表會說謊》, trans. 洪夏天, Business Weekly Publications: [National Library of Public Information catalog record](https://ipac.nlpi.edu.tw/search?searchField=ISBN&searchInput=9789864779222) (in Chinese); [Tenlong bookstore page with table of contents](https://www.tenlong.com.tw/products/9789864779222) (in Chinese)
- Goo, S. K. (2015). [The art and science of the scatterplot](https://www.pewresearch.org/short-reads/2015/09/16/the-art-and-science-of-the-scatterplot/). Pew Research Center.
- Lisnic, M., Polychronis, C., Lex, A., & Kogan, M. (2023). [Misleading Beyond Visual Tricks: How People Actually Lie with Charts](https://doi.org/10.1145/3544548.3580910). CHI '23. ([Author version PDF](https://sci.utah.edu/~vdl/papers/2023_chi_misleading.pdf))
- Pandey, A. V., Rall, K., Satterthwaite, M. L., Nov, O., & Bertini, E. (2015). [How Deceptive are Deceptive Visualizations? An Empirical Analysis of Common Distortion Techniques](https://doi.org/10.1145/2702123.2702608). CHI '15.
- Rho, J., Rau, M. A., Bharti, S. K., Luu, R., McMahan, J., Wang, A., & Zhu, X. (2024). [Various Misleading Visual Features in Misleading Graphs: Do they truly deceive us?](https://escholarship.org/uc/item/0kk6b4cn) Proceedings of the Annual Meeting of the Cognitive Science Society, 46.
- Mallon, M. (2014). [Bad Chart Thursday: Stand Your Ground](https://skepchick.org/2014/04/bad-chart-thursday-stand-your-ground/). Skepchick. (Includes Christine Chan's tweets of 2014-04-15.)
