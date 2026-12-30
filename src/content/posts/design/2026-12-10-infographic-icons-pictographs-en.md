---
title: "Decoration Is Not the Sin: Illustrations Beside the Chart, Bars Left Unshaped, Icons as Data Units"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, design]
lang: en
series:
  name: "Infographic Design"
  order: 59
tldr: "An illustration placed beside the bars that supports the chart's one-line message does not hurt comprehension, and readers like it more. Rounding or pointing the tops of bars, or scaling up a human figure as a bar, makes readers worse at comparing values. A background image that encodes no data, even one on the same topic, makes readers misremember values and answer more slowly. Ask two questions of every decoration: does it change the shape that carries the number, and does it help say the chart's conclusion?"
description: "Do illustrations and icons make readers misread charts? Tufte's chartjunk argument, Bateman 2010's embellished-chart experiment and Syeda 2023's four replications, Skau 2015's reading errors for rounded and triangular bars, and Haroz 2015 on pictographs as data units versus backgrounds, condensed into a two-question test, with plain, illustration-beside and rounded-top versions of the same data and four self-check cases."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-icons-pictographs)

People who make infographics get caught between two voices. One says "remove everything that doesn't carry data": illustrations, icons and background images are all noise. The other is newspapers, explainer carousels and social posts, which almost always include people, objects and small icons, and readers seem to understand them fine.

The experiments land between the two, and they draw a clear line: **the question is not whether there is decoration, but where it sits.** An illustration placed beside the bars that helps say the conclusion does not hurt comprehension, and readers like it more. Decoration that changes the shape of the bars, such as rounded or triangular tops, makes readers worse at comparing two bars. A background image behind the bars that encodes no data, even one on the same topic, makes readers misremember values and answer more slowly.

After reading this you can ask two questions of every decoration on your chart: does it change the shape that carries the number, and does it help say the chart's conclusion? The answers decide whether it stays, moves, or goes.

If you haven't decided whether this chart is meant to be clicked, remembered or understood, start with [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en); decoration behaves differently for each goal. Using area or an enlarged human figure to show quantity is covered in [What Goes Wrong with Pie Charts, 3D and Area Icons](/posts/design/2026-12-10-infographic-pie-3d-area-en).

## What Tufte objected to

The word "chartjunk" comes from Edward Tufte's 1983 book [The Visual Display of Quantitative Information](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/). In the passages quoted in [Stephen Few's 2011 review of the debate](https://perceptualedge.com/articles/visual_business_intelligence/the_chartjunk_debate.pdf), most of what Tufte calls chartjunk is "over-busy grid lines and excess ticks, redundant representations of the simplest data, the debris of computer plotting"; artistic decoration is only part of it. The "remove non-data ink" half is covered in [Make the Point Pop Out](/posts/design/2026-12-10-infographic-focus-over-declutter-en): decluttering without focusing leaves readers remembering about as much as the cluttered version.

Tufte's sharpest line about decoration is the one on page 59 of the book, as quoted in [Bateman et al.'s 2010 paper](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf):

> it's wrong to distort the data measures—the ink locating values of numbers—in order to make an editorial comment or fit a decorative scheme

What this sentence objects to is distorting the ink that locates values for the sake of decoration. The later experiments largely back that half. What they don't back is the other half: treating every decoration as harmful.

## Illustrations beside the data: comprehension holds, memory depends on method

The most-cited experiment is Bateman and colleagues' comparison of illustrated charts by the illustrator Nigel Holmes with grayscale plain versions. In one sentence: readers described the subject, values and trend about equally well, were better at stating the author's message, and preferred the illustrated versions; the famous "remembered more two to three weeks later" was broadly reproduced in only one of another team's four replications. How the experiment was run, Stephen Few's critique and the four replications are covered in the paper guide "[Are Embellished Charts More Memorable?](/posts/design/2026-12-10-infographic-bateman-useful-junk-en)".

The usable conclusion: an illustration that sits beside the data and relates to the message leaves readers just as accurate at describing the subject, values and trend, though the experiment did not ask for exact numbers and had no time limit. Readers will like it more and are more likely to pick up the sentence you want them to take away. Treat "illustrations make people remember longer" as a possible bonus, not a promise.

## Change the bar's shape and comparisons get worse

Once decoration touches the data itself, the result flips. [Skau, Harrison and Kosara (2015)](https://kosara.net/papers/2015/Skau-EuroVis-2015.pdf) picked six common bar variations from an infographic site and changed one thing at a time: rounded tops, triangles, overlapping triangles, bars that grow taller and wider at once, so doubling the value quadruples the area, bars extending below the zero line, and a wider cap on top. About 100 online participants did two kinds of task: read the value of a single bar, and estimate what percentage one bar is of another.

When comparing two bars, every variation except the below-zero extension produced more error than a standard bar. Rounding the top alone raised error noticeably. The area-squared version was worst, and that is exactly what happens when an enlarged figure or object is used to show quantity.

Reading a single value showed smaller gaps; only the area-squared version was clearly worse. The authors' explanation is that readers use the horizontal line at the top of the bar to project across to the axis, and rounded or pointed tops remove that line. Capped bars were as accurate as standard bars for single values but worse for comparisons. Bars extending below zero did not get worse, provided the extension is a visibly different color so readers can see where zero is.

These are small changes, and all of them can be made with ordinary charting or design tools. The authors' advice is direct: avoid triangular bars, especially overlapping ones or ones whose area grows; don't scale a shape along two axes at once. The study used fully rounded tops and did not test small corner radii, but those remove the top line in the same way; the larger the radius, the closer it is to the tested condition.

## Icons as data units are fine; as backgrounds they distract

Pictographs are another kind of decoration: a row of people, a stack of coins, a line of cars. [Haroz, Kosara and Franconeri (2015)](https://kosara.net/papers/2015/Haroz-CHI-2015.pdf) split them into versions: icons stacked one by one to show quantity, a single icon stretched to show quantity, category labels replaced by icons, and an ordinary bar chart with a same-topic background image. Participants saw each chart briefly, then wrote down each value from memory.

Their conclusions come in two halves.

**When icons are part of the data, they do no harm and sometimes help.** Stacking icons was as accurate as stacking plain shapes. Stacked versions were remembered better than a single continuous bar, but only when there are just a few, about four or five or fewer, which people can count at a glance. When readers had to hold two charts in memory at once, icon charts were remembered slightly more accurately than shape charts. In a grid of text and chart thumbnails, the pictograph charts were opened first.

**When icons encode no values, they distract.** Adding a background image behind a bar chart made recall error almost half again as large as the other versions, and answers to "which has more" were slower. The background image belonged to the same category as the data and simply encoded no values, and it still interfered. Replacing the axis category labels with icons also produced more error than text. The authors' advice: use icons only to represent data; label categories with text.

This matches the first rule of [Isotype](https://en.wikipedia.org/wiki/Isotype_(picture_language)). Otto Neurath developed this pictorial statistics method in Vienna from 1925: one icon stands for a fixed quantity, a larger quantity gets more icons of the same size, and a single icon is never enlarged, because readers can't tell whether to compare height or area (for a guide to his rule book, see "[Why Pictographs Come in Rows of Little People](/posts/design/2026-12-10-infographic-neurath-isotype-en)"). The icon arrays in [Drawing Probability as Something You Can Count](/posts/design/2026-12-10-infographic-countable-probability-en) follow the same principle: one cell stands for one person.

## The two-question test

Putting the three experiments together gives two questions. This is a check distilled from the three studies above, not the conclusion of any single paper.

**Question one: does this decoration change the shape that carries the number?** Bar height, the line at the top of the bar, and the count of icons are what readers use to read values. Rounded tops, triangles, enlarged figures and 3D perspective all change it. If it does, change it back, however good it looks.

**Question two: does it help say the one sentence this chart is making?** Holmes's illustrations are tied to the conclusion, and readers picked up the message better. The background images in Haroz's study only shared the topic and had nothing to do with the values to be read, so they got in the way. Same topic is not enough; it has to be the same conclusion.

| Decoration | Changes the shape? | Helps say the conclusion? | What to do |
|---|---|---|---|
| Rounded, triangular or 3D bars | Yes | No | Switch back to square-topped bars |
| An enlarged figure or object showing quantity | Yes | Possibly | Use repeated icons, one per fixed amount; or write the numbers next to it |
| A row of people, one per 100,000 | No (the count is the data) | Usually | Keep; write the total when counts get large |
| A scene illustration by the title that draws the conclusion | No | Yes | Keep, beside the data, not over the bars |
| A same-topic background photo or watermark | No, but it overlaps the data | No | Remove, or move it out of the data area |
| Category labels replaced with icons | No | No | Use text; if you want icons, put them next to the text |

As noted above, Bateman's experiment did not ask for exact numbers and had no time limit. So when readers need exact numbers, or the chart has to be read very quickly (dashboards, a slide that is up for a few seconds), I take out even relevant illustrations first and add them back only after checking that the values read correctly.

## Example: one dataset, three versions

Say your weekly report shows how much copy paper each department used last month: Sales 12 boxes, Admin 8, R&D 5. The sentence you want readers to take away is "Sales used more than twice as much paper as R&D."

**Plain bars.** Square-topped bars, an axis, and a title that states the conclusion. The top of the Sales bar lines up with 12 and R&D with 5, and "more than twice" is visible at a glance.

![Plain bars: three gray square-topped bars, Sales 12, Admin 8, R&D 5, titled Sales used more than twice as much paper as R&D](/images/posts/2026-12-10-infographic-icons-pictographs/plain-en.svg)

**Illustration beside.** The bars are untouched; to the right is a teetering stack of copy paper. The illustration doesn't touch any bar, so it passes the first question. Be honest about the second: it depicts "a lot of paper," which carries the "uses a lot" half of the message; the "more than twice" ratio is still carried by the bars and the title. So it is related to the conclusion, but it only carries half of it.

![Illustration beside: the same three square-topped bars, with a stack of copy paper and two flying sheets drawn in the empty space on the right, not touching the bars](/images/posts/2026-12-10-infographic-icons-pictographs/illustration-en.svg)

**Rounded tops.** Each bar keeps its total height, but the top becomes a semicircle. It looks softer, but the top line is gone, so when readers compare "how many times 5 is 12" they have to guess which part of the dome to line up with the axis. This is the variation whose error rose noticeably in Skau and colleagues' study.

![Rounded tops: the same three bars with semicircular tops, same total heights as the plain version](/images/posts/2026-12-10-infographic-icons-pictographs/rounded-en.svg)

How the three compare:

| | Plain bars | Illustration beside | Rounded tops |
|---|---|---|---|
| Can readers compare accurately? | Yes | Yes, the bars are unchanged | Less so, no line at the top |
| First-glance appeal | Ordinary | Higher | About the same as plain |
| Helps say the conclusion? | Through the title | Title gives the ratio, illustration stresses the volume | Through the title |
| What to do | Use as is | Use as is | Switch back to square tops; if you can't, write the value on each bar |

The illustrated version costs drawing time and buys you readers who want to look and are more likely to catch your sentence. The rounded version costs almost nothing and buys you less accurate comparisons. That trade isn't worth it.

## What you can do tonight

Take a chart you made recently (a slide, an explainer, a weekly report) and go through it in this order:

1. **Circle everything that isn't a bar, line, dot or text.** Illustrations, icons, backgrounds, shadows, rounded corners: circle them all.
2. **Ask question one of each circle.** Does it change the shape that carries the number? Turn rounded, triangular, 3D or enlarged icons back into square bars or repeated icons. In your charting tool, look for settings like "corner radius", "3D" or "shape" and turn them off.
3. **Ask question two of what's left.** Write the chart's one sentence next to it, then check whether each decoration is saying that sentence. Anything that merely shares the topic goes, or moves out of the data area.
4. **Label categories with text.** If you want to keep icons, put them next to the text rather than in its place. Whether readers understand an icon, and how to test it, is covered in "[Will Readers Understand Your Icons?](/posts/design/2026-12-10-infographic-icon-comprehension-en)".
5. **Give it to someone who hasn't seen it for ten seconds.** Ask how many times larger the biggest bar is than the smallest, and what the chart is about. If the number is wrong, go back to step 2; if the conclusion is wrong, go back to step 3.

## Strength of evidence

A green dot means a reader experiment has measured it; an orange dot means an author's claim (the three markers are explained in the [series overview](/posts/design/2026-12-10-infographic-design-series-intro-en)).

| Rule | Evidence |
|---|---|
| Rounded, triangular and area-scaled bars make comparisons less accurate | :green-circle: Experiment (Skau et al. 2015, about 100 online participants, three bars per chart) |
| A background image unrelated to the data causes recall errors and slower answers | :green-circle: Experiment (Haroz et al. 2015; the authors note the tasks were short and abstract) |
| Icons used as data units don't hurt accuracy | :green-circle: Experiment (Haroz et al. 2015, three bars per chart, values mostly 15 or less) |
| Message-related illustrations don't hurt comprehension and readers prefer them | :green-circle: Experiment; the original had 20 participants, and four replications broadly agree on preference and picking up the message |
| Illustrations make people remember longer | :green-circle: Experiment, but replication results vary with method; treat as a possible bonus |
| Remove all non-data ink | :orange-circle: Author's claim (Tufte); for what decluttering alone does, see Make the Point Pop Out |

## Self-check: keep or remove four decorations

Decide first, then open the answers.

**1.** A bar chart compares the annual revenue of three bubble-tea shops. Each bar is drawn as a cup of bubble tea: taller cups for more revenue, and the cup widens in proportion as well.

<details>
<summary>Answer</summary>

Change it. The cup grows taller and wider at once, so its area scales with the square of the value, the variation with the largest error in Skau and colleagues' study. Use square-topped bars and put one cup by the title if you want to keep it; or use repeated icons, one cup per fixed amount of revenue.

</details>

**2.** A chart of Taiwan's population by age group, where each small figure stands for 500,000 people and each age group is one row.

<details>
<summary>Answer</summary>

Keep it. The number of figures is the data; nothing changes the shape. Write the total at the end of each row when counts get large, because past four or five figures readers can no longer count at a glance and end up estimating the row's length.

</details>

**3.** A bar chart of how many typhoon days off each county or city declared, with a semi-transparent satellite cloud image behind the bars.

<details>
<summary>Answer</summary>

Remove it, or move it out of the data area. The cloud image fits the topic but has nothing to do with the counts being compared, and it sits behind the bars. The background images in Haroz and colleagues' study were also on topic, and they still caused recall errors and slower answers. To keep the atmosphere, shrink the image and put it by the title.

</details>

**4.** A line chart showing food-delivery orders doubling over five years. The line is untouched; in the top-right corner is a delivery rider on a scooter with meal boxes piled on the back seat.

<details>
<summary>Answer</summary>

Keep it. The illustration doesn't touch the data and depicts the sentence itself, "more and more orders." It passes both questions. Just make sure it doesn't cover the last stretch of the line, so readers can see the final value.

</details>

Further reading: whether to draw a figure in a teaching article, and what to draw, see [When a Teaching Article Should Use a Diagram](/posts/learning/2026-10-13-diagrams-in-teaching-articles-en).

## References

- [Tufte, E. (1983). The Visual Display of Quantitative Information. Graphics Press](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/)
- [Few, S. (2011). The Chartjunk Debate: A Close Examination of Recent Findings. Visual Business Intelligence Newsletter](https://perceptualedge.com/articles/visual_business_intelligence/the_chartjunk_debate.pdf)
- [Bateman, S., et al. (2010). Useful Junk? The Effects of Visual Embellishment on Comprehension and Memorability of Charts. CHI](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf)
- [Syeda, U. H., et al. (2023). More Useful Junk? Replicating the Effects of Visual Embellishment on Description and Recall of Charts. OSF preprint](https://osf.io/dferj)
- [Skau, D., Harrison, L., & Kosara, R. (2015). An Evaluation of the Impact of Visual Embellishments in Bar Charts. EuroVis](https://kosara.net/papers/2015/Skau-EuroVis-2015.pdf)
- [Haroz, S., Kosara, R., & Franconeri, S. (2015). ISOTYPE Visualization: Working Memory, Performance, and Engagement with Pictographs. CHI](https://kosara.net/papers/2015/Haroz-CHI-2015.pdf)
- [Isotype (picture language). Wikipedia](https://en.wikipedia.org/wiki/Isotype_(picture_language))
