---
title: "How to Use Sparklines: Tufte's Beautiful Evidence on Word-Sized Graphics, Articulate Arrows, Checking Evidence, and the Blind Spot Clinical Experiments Found"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, tables, health]
lang: en
series:
  name: "Infographic Design"
  order: 28
tldr: "Tufte defined sparklines as data graphics the size of a word, embedded in text and tables: a line with a gray normal-range band and the latest number lets you take in a whole history at a glance. Two clinical experiments found that sparklines helped people judge trends faster, but made values just outside the normal range easier to miss. Use sparklines for trends; where readers must judge whether a threshold was crossed, keep the number and a red flag next to it."
description: "A reading guide to the pre-publication drafts Edward Tufte posted on his website for Beautiful Evidence (2006): the sparklines chapter's definition, examples, and advice on aspect ratio, frames, and scales; the links and causal arrows chapter on Barr's art-history chart and the SARS transmission diagram; the questions from the chapter on corrupt techniques in reports; plus the reviews by Few and Engelhardt and three experiments (Bauer 2010, Torsvik 2012, Goffin 2015)."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-tufte-beautiful-evidence)

[Edward Tufte](https://www.edwardtufte.com/about/) is a statistician and Professor Emeritus of Political Science, Statistics, and Computer Science at Yale. His books are published by his own press, Graphics Press. *[Beautiful Evidence](https://www.edwardtufte.com/book/beautiful-evidence/)*, his fourth book on presenting data, came out in July 2006. The first three were mostly about drawing data well; this one adds a question: how does the viewer judge whether a chart or a report deserves trust? It is also where the word "sparkline" was formally set down.

There is no official sample chapter, so this guide reads three chapter drafts Tufte posted on his own website in 2004 and 2005 for readers to critique: [sparklines](https://web.archive.org/web/20050527080555/http://www.edwardtufte.com:80/bboard/q-and-a-fetch-msg?msg_id=0001OR&topic_id=1), [links and arrows](https://www.edwardtufte.com/notebook/links-causal-arrows-networks/), and [corrupt techniques in reports](https://www.edwardtufte.com/notebook/corrupt-techniques-in-evidence-presentations/). Drafts and the printed book differ: the sentence about presenting evidence being a moral matter begins "Making a presentation" in the draft and "Making an evidence presentation" in print, so quote the printed edition. Chapters that were never posted appear here only through reviews.

After reading, you should be able to do three things. First, put a sparkline in a table or a paragraph, and put it there correctly. Second, know which kind of judgment it makes readers miss. Third, when handed a flow chart full of arrows or a report with a suspiciously clean conclusion, know which questions to ask first.

## Tufte's thesis: words, numbers, and pictures are all evidence

The second paragraph of the book's page on his website states the thesis:

> Evidence is evidence, whether words, numbers, images, diagrams, still or moving.

Whether evidence arrives as a paragraph, a column of numbers, or a picture, the reader's job is the same: make sense of it, draw conclusions from it, and decide whether it holds up. So half the book is about how to lay evidence out for others, with sparklines as his new design, and half is about how readers can check what others lay out. As quoted in data visualization consultant Stephen Few's [2006 review](https://www.perceptualedge.com/articles/b-eye/beautiful_evidence.pdf), the published introduction puts it strongly: presenting evidence is a question of integrity, not just skill, and audiences are entitled to hold presenters responsible for what they show and say.

## What a sparkline is: starting from "glucose 128"

The sparklines chapter opens with a medical example and builds it up one step at a time:

1. The most common data display in a medical record looks like this: **glucose 128**, a noun followed by a number.
2. A single number gains meaning in context. Put a line in front of it showing this patient's last 80 glucose readings. The line has no scale: you can see it go up and down, but you can't read the value of any point on it. That is what Tufte means by "dequantified." The only thing you know for sure is that the rightmost point is the 128 next to it.
3. Color the last point of the line and the number 128 red to tie them together.
4. Add a gray band behind the line for the normal range. Readings above the band are elevated; readings below are low.
5. Stack the same format: glucose, respiration, temperature, white blood cell count. Tufte says such stacks can hold hundreds of variables and thousands of measurements and still allow quick side-by-side comparison.

After these five steps he gives the definition: sparklines are "small, high-resolution graphics embedded in a context of words, numbers, images," data-intense, design-simple, and word-sized. "High-resolution" here doesn't mean screen pixels; it means how much data fits in a small space: a line the width of a word holds 80 readings.

Simulated with text characters, it looks roughly like this (illustrative data, not a real medical record):

| Number only | With a sparkline |
|---|---|
| glucose 128 | ▂▃▂▄▃▂▃▅▃▆ glucose 128 |
| respiration 16 | ▃▃▃▃▇▃▃▃▃▃ respiration 16 |

Why the size of a word? Tufte compares them to type. A single letter at 11 points carries dozens of visible distinctions, and a practiced eye can name a typeface from a few letters; readers take in a word as an overall shape and then local detail. He argues that data graphics can work at that level of detail and be read like words, only more slowly and carefully. When a reader asked why they were called sparklines, he answered that the key word is "wordlike."

### Examples from the chapter

- **A fund table**: He takes a *New York Times* table of returns for 10 popular mutual funds and puts a sparkline of a year's daily prices in front of each row. Something invisible in the original table jumps out: only PIMCO is a bond fund, and its line differs from the other nine stock funds. The other nine look almost identical, because several track the same index and all are pushed daily by the same news and economic events.
- **Exchange rates**: A sparkline of the euro exchange rate sits beside four numbers. The first and last values are red, the year's low and high are blue, and the colors match points on the line. He also argues that a year of daily history reduces recency bias, the tendency to overweight the last few days.
- **Baseball wins and losses**: Binary data is drawn as short ticks, up for a win and down for a loss, 161 games in a row. Home games get a line underneath, shutouts turn red. Stack six teams and you have a whole season's comparison table.
- **Galileo's Saturn**: Describing Saturn's shape in 1613, Galileo drew a tiny picture straight into his sentence as part of the sentence. Tufte holds it up as the model of "writing with data graphics."

### Four rules he wrote down himself

A section near the end on actual construction is more worth taking away than the examples:

- **Aspect ratio**: The same data, stretched tall or squashed flat, takes a different shape. He cites William Cleveland: slopes up and down should average about 45 degrees, where changes are easiest to see. You don't need to measure angles; judge by eye. If the line looks like a row of spikes, make it wider; if it's nearly flat, make it taller. Tufte's phrasing is a lumpy profile rather than a spiky or flat one. In a spreadsheet, widening the column and raising the row height is how you adjust it.
- **Scale**: Sparklines usually have no axes, so the surrounding context supplies them: the gray normal band, the latest number nearby, the first and last and the high and low values. He concedes you can label values directly on the line, at the cost of the wordlike quality.
- **No frames**: He shows a row of sparklines in heavy boxes, where the most prominent thing on the page becomes the empty space between the boxes. His test question: "Do the prominent visual effects convey relevant content?"
- **Line spacing**: Binary ticks packed too closely produce moiré vibration, a flicker caused by fine lines interfering with each other. Thinner lines and lower contrast with the background reduce it.

## What experiments found: faster on trends, slower to catch values just out of range

Tufte made his case for sparklines with hand-picked examples and never tested them on readers. The first serious tests came in the very setting he opened with: medicine.

**[Bauer, Guerlain, and Brown 2010](https://pmc.ncbi.nlm.nih.gov/articles/PMC2995657/)** (*Journal of the American Medical Informatics Association*). A University of Virginia team designed a lab-results display for a pediatric intensive care unit built around sparklines. Twelve physicians assessed lab results for four patients with this display and with a conventional table, thinking aloud as they went. The sparkline display was faster (3.6 versus 4.4 minutes on average). But more than a third of interpretations changed when the same data appeared in the other display. Sparklines made trends within a range easier to see; slightly abnormal values were easier to spot in the table. In their design review the authors write that the current size obscures slightly abnormal values, but enlarging it would cost the sparklines' main benefit, fitting a lot of data on one screen.

**[Torsvik, Lillebo, and Mikkelsen 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3638193/)** (same journal). At the Norwegian University of Science and Technology, 20 medical students assessed lab data for four kinds of patients using a table, sparklines (each with a gray reference-range band but no numbers shown), and two kinds of multi-line graph. Sparklines and one of the multi-line graphs were fastest, and for the complex case 16 of 20 students preferred sparklines. But when the same data was judged differently in two displays, the sparkline version was the one more often judged to be within the reference range, against each of the other three displays. The authors' explanation matches Bauer's: sparklines give each test the least height, so a value just beyond the range sits on the edge of the gray band, while the table printed out-of-range values in red where they caught the eye. Their conclusion is that no display was best everywhere: for simple, short-term cases a table is enough; for long-term monitoring with many samples, line graphs did better.

**[Goffin et al. 2015](https://petra.isenberg.cc/publications/papers/Goffin_2015_ETE.pdf)** (CHI Extended Abstracts). An Inria team in France tested whether word-scale graphics in a sentence disrupt reading. Twelve PhD students in visualization read single sentences with the graphic above a word, to its right, revealed on click, or absent; reading times differed by less than half a second. The more interesting condition was a conflict: the sentence said "increasing," the graphic went down. Participants who missed the conflict mostly answered from the graphic, not the sentence. The sample is small and the texts were single sentences, but the warning is clear: when text and sparkline disagree, readers believe the sparkline.

One more limitation was raised by a reader on Tufte's forum when the first draft went up. Each sparkline is squeezed into the height of a word and scaled to its own range. A swing of 100 around 500 and a swing of 100 around 5,000 can look equally steep, and stacking them invites comparisons that shouldn't be made. This site's "[When to Use a Table Instead of a Chart](/posts/design/2026-12-10-infographic-when-to-use-tables-en)" makes the same point.

Tufte himself later added a different caution to his [sparklines page](https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/): people see streaks and trends even in random data. His remedy is to generate ten random win-loss sequences, weighted by the season's record and home-road split, and place them next to the real one. The result: "Hard to see the difference between real and random." Compressing a whole history into one shape also makes it easier to invent stories about noise.

## Trend or threshold: decide what the reader has to judge

Both clinical experiments found that long-term trends are read faster from a sparkline than from a row of numbers. "Sparklines are as readable as words" and "denser is better" are Tufte's own claims; nobody has tested them on readers. The experiments also found a cost he didn't mention: when the reader has to decide whether a threshold was crossed, sparklines make misses more likely.

So first ask which judgment the reader has to make, then decide what to show:

| The reader needs to judge | Show |
|---|---|
| Direction, shape, turning points over time | A sparkline |
| Whether a value crossed a threshold | The number, flagged with color or a symbol when out of range |
| Both | A sparkline with a normal-range band, plus the latest number with out-of-range flags |
| Which row is bigger than another | One shared min and max for every row, or an ordinary line chart |

Tufte's glucose example has the line, the gray band, and the latest number. The sparklines in Torsvik's experiment had the band but no numbers, and values just out of range were missed. In the third row, then, the number and the flag are the half you can't drop.

## Lines and arrows should say what they stand for

The draft of "Links and Causal Arrows" begins with a famous art-history chart. In 1936 Alfred Barr, director of the Museum of Modern Art in New York, drew the catalog cover for the exhibition "Cubism and Abstract Art." Time runs down from 1890 to 1935, art movements are placed on it, and 51 arrows connect them to show who influenced whom.

Tufte praises it, then asks: "what exactly do the arrows mean?" Every arrow says something: that an influence exists, has a direction, and happened at a certain time. Missing arrows say something too: why does only one arrow leave Futurism, and none leave Modern Architecture? The same question applies to every diagram built from lines and arrows: flow charts, org charts, project schedules.

He uses maps as the contrast. Map legends routinely distinguish many kinds of line, with highways, railways, boundaries, and contours each drawn differently; the three legends he shows distinguish 34, 15, and 17 kinds. Most flow charts, by contrast, draw every arrow the same, even when the relationships are entirely different. Yuri Engelhardt of the University of Amsterdam reviewed the book in *Information Design Journal* ([review](https://www.yuriweb.com/tufte/)). By his quotation, the published chapter sums it up in one sentence: arrows, links, and other connectors should become more articulate, more differentiated, less generic.

The positive example in the draft is a SARS transmission diagram published in *The Lancet* in 2004. Starting from Patient 1 in Hong Kong, about 20 arrows trace the virus from Guangdong through Hong Kong to Vietnam, Singapore, and Canada. Tufte draws several practices from it:

- **Each arrow means one thing**: here, one route of transmission.
- **Draw uncertain links as dotted lines**: Routes with weaker evidence are drawn differently from confirmed ones.
- **Annotate both links and nouns**: Arrows carry notes like "travel to Vietnam" or "admitted to French Hospital"; patient names carry virus strain IDs and travel history.
- **Drop the boxes**: In passing he redraws an "Assistant Dean of Bureaucracy" org chart without boxes, using only type and position, and uses the space saved to note each position's salary in faculty equivalents.
- **Show where it came from**: Who the authors are, where it was published, and who funded it all help readers decide whether to trust the diagram.

He also uses an evolutionary tree from a *Nature* paper as a negative example, to make another point: numbers printed with great precision in a caption don't mean the underlying data is that accurate.

This site's "[Boxes, Lines and Arrows Are Not Decoration](/posts/design/2026-12-10-infographic-boxes-lines-arrows-en)" covered how readers actually read arrows: often as "operates on" or "causes." Tufte's demand is the same point from the other side: since readers will read them that way, the person drawing should make each kind of line stand for one relationship and say so in the legend or next to the line.

## What to check first when you're handed a report

This draft chapter, "Corrupt Techniques in Evidence Presentations," is about the misleading and dishonest moves common in reports and presentations, written from the reader's side. He asks readers to keep an open mind "but not an empty head." A presenter using tricks may still be right; one harm of the tricks is that they make even the truth hard to believe.

**Results with no one responsible.** He quotes a passage from *The 9/11 Commission Report*: domestic agencies were not mobilized, borders were not hardened, the public was not warned. Nearly all of it is passive, and no sentence says who failed to act. Bullet-point slides have the same problem. He cites a 1998 *Harvard Business Review* case from 3M: a five-year plan lists three objectives, increase market share, increase profits, introduce ten new products a year. Those three bullets fit three entirely different causal stories: market share drives profits which fund development, or development drives both, or windfall profits buy market share. The bullets don't say which. His advice is for readers to sketch the arrows themselves, "and do what the presenter should have done in the first place."

**Picking only the favorable data.** When a result looks too good to be true, be suspicious. He cites Thomas Chalmers, a founder of evidence-based medicine. Of 53 published studies of the portacaval shunt (a surgery for esophageal bleeding), only 6 were randomized controlled trials, which assign patients to treatment or control at random so that no one picks the more promising patients. None of those 6 strongly endorsed the surgery; of the other 47, 34 did. The looser the design, the easier it is to reach the conclusion the authors wanted.

**Borrowing credibility from technical words.** Statistical words like "significance" and "confidence" have narrow technical meanings and much broader everyday ones. Statistical significance only means that, under a stack of assumptions, the result is unlikely to be chance; it does not mean the effect is large enough to matter.

The chapter ends with three questions. Were the findings produced by the way the evidence was put together? Did the answer the author wanted shape the analysis? How much does my decision depend on this report? For an operations report, that translates into a few concrete checks:

1. **Who set the data range.** When does the comparison period start, which stores or channels were left out, and is there a one-line note like "outliers removed"? Would the conclusion survive a different starting point?
2. **Was the method changed after seeing the results.** Are the metric definitions, denominators, and segments the same as last period? If not, what does the old method give?
3. **Do the sentences have subjects.** "Growth slowed," "conversion fell short": whose decision caused it? If you can't find a subject, draw the causal arrows yourself.

## Tufte's evidence is examples he chose

Turn the same lens on Tufte, and his claims also rest on examples he selected. Galileo's sentence, the Cambridge rowing bumps chart, Swiss topographic maps, Dürer's engraving are all stunning, and all hand-picked. He calculates that sparklines reach 5 to 500 times the data density of ordinary statistical graphics and tables. He never had readers make the same judgment with a sparkline and a table to see which was more accurate. His two reviewers checked him with his own method.

Few calls sparklines his favorite chapter, "brilliant, practical, and necessary," and says he had already been promoting them in dashboard design for two years. But he points out that the PowerPoint chapter claims to analyze 2,000 slides and 28 books on templates without explaining how the sample was drawn or naming the books. That is precisely what Tufte, in the same book, demands of others. Few also disagrees with treating words and images as interchangeable: text is read one word at a time, while images are taken in at a glance, and the two have different strengths.

Engelhardt is blunter. He says Tufte himself uses the "blatant rhetorical ploys" he condemns, such as comparing PowerPoint to a parade in front of a Stalin statue. He judges chapters 1 to 5 more useful to information designers than chapters 6 to 9, and the book overall "running out of focus." He also makes one positive observation: posting drafts online and collecting readers' comments helped the early chapters mature.

## Is the book still worth reading?

Sparklines are everywhere now. [Google Sheets' SPARKLINE function](https://support.google.com/docs/answer/3093289) draws a line, column, or win-loss chart in a single cell, and column and win-loss sparklines can color the first, last, highest, and lowest values separately, much like Tufte's exchange-rate example. Tufte's sparklines page also collects examples from the Apple Watch and Twitter analytics. They spread because of a memorable name, a set of beautiful examples, and because they really do save space.

The chapter worth reading is the sparklines one: its advice on aspect ratio, scale, frames, and line spacing is concrete, and the draft is online. The arrows chapter is just as useful to anyone drawing flow charts or architecture diagrams. Most of the PowerPoint chapter is his 2003 pamphlet, covered in "[Does PowerPoint Make Us Stupid?](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia-en)" The chapters on annotated pictures and sculpture were never posted, and both reviewers found the two sculpture chapters far from the subject.

## Something to try tonight

Take a table where each row has 12 or more periods of numbers, such as monthly revenue by product or weekly traffic by page, and do three things in Google Sheets:

1. **Add sparklines.** Insert a column at the front of each row, enter `=SPARKLINE(B2:M2)`, and fill down. If the lines look like rows of spikes, widen the column; if they're nearly flat, raise the row height. Look for a row whose shape differs from the rest: that is your PIMCO from Tufte's fund table.
2. **Decide whether to share a scale.** If the rows share a unit and you want readers to compare sizes, give every row the same min and max: `=SPARKLINE(B2:M2,{"ymin",0;"ymax",500})`, replacing 500 with the table's maximum. If you only want each row's own trend, keep the default and add a note in the header: "each row has its own scale; compare shapes only."
3. **Keep the latest number, and flag what's out of range.** Keep the most recent value after each sparkline. If there's a threshold (a target, an alert level), use conditional formatting to turn values past it red. Finally, reread the text next to the table: where the text says "rising," does the line actually go up?

## References

- Tufte, E. R. (2006). [Beautiful Evidence](https://www.edwardtufte.com/book/beautiful-evidence/). Graphics Press. (Book page on the author's website)
- Tufte, E. R. (2004). [Sparklines—revised chapter for Beautiful Evidence](https://web.archive.org/web/20050527080555/http://www.edwardtufte.com:80/bboard/q-and-a-fetch-msg?msg_id=0001OR&topic_id=1) (pre-publication draft, Internet Archive copy; the first draft and reader discussion are [here](https://web.archive.org/web/20050305160041/http://www.edwardtufte.com/bboard/q-and-a-fetch-msg?msg_id=0001Eb&topic_id=1))
- Tufte, E. R. [Sparkline theory and practice](https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/). Edward Tufte's website.
- Tufte, E. R. (2004). [Links and causal arrows](https://www.edwardtufte.com/notebook/links-causal-arrows-networks/) (pre-publication draft). Edward Tufte's website.
- Tufte, E. R. (2005). [Corrupt techniques in evidence presentations](https://www.edwardtufte.com/notebook/corrupt-techniques-in-evidence-presentations/) (pre-publication draft). Edward Tufte's website.
- Tufte, E. R. (2005). [PowerPoint does rocket science—and better techniques for technical reports](https://www.edwardtufte.com/notebook/powerpoint-does-rocket-science-and-better-techniques-for-technical-reports/). Edward Tufte's website.
- Few, S. (2006). [Beautiful Evidence: A journey through the mind of Edward Tufte](https://www.perceptualedge.com/articles/b-eye/beautiful_evidence.pdf). Perceptual Edge.
- Engelhardt, Y. (2007). [A review of Edward Tufte's 'Beautiful Evidence'](https://www.yuriweb.com/tufte/). *Information Design Journal*, 15(2), 190–193.
- Bauer, D. T., Guerlain, S., & Brown, P. J. (2010). [The design and evaluation of a graphical display for laboratory data](https://pmc.ncbi.nlm.nih.gov/articles/PMC2995657/). *Journal of the American Medical Informatics Association*, 17(4), 416–424.
- Torsvik, T., Lillebo, B., & Mikkelsen, G. (2013). [Presentation of clinical laboratory results: an experimental comparison of four visualization techniques](https://pmc.ncbi.nlm.nih.gov/articles/PMC3638193/). *Journal of the American Medical Informatics Association*, 20(2), 325–331. (Published online 2012)
- Goffin, P., Bezerianos, A., Willett, W., & Isenberg, P. (2015). [Exploring the effect of word-scale visualizations on reading behavior](https://petra.isenberg.cc/publications/papers/Goffin_2015_ETE.pdf). *CHI '15 Extended Abstracts*.
- Google. [SPARKLINE](https://support.google.com/docs/answer/3093289). Google Docs Editors Help.
