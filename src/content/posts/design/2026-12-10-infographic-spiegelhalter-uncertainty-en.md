---
title: "Saying Uncertainty So Readers Don't Hear Certainty: The Public Chapters of Spiegelhalter's The Art of Uncertainty and The Art of Statistics, What 'Likely' Means, and Whether Ranges Cost You Trust"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, statistics, probability, communication]
lang: en
series:
  name: "Infographic Design"
  order: 45
tldr: "Spiegelhalter argues that uncertainty is a relationship between someone and something, so any probability you report should say whose judgement it is, about what, and on what basis. Words like 'likely' or 'common' get read as wildly different numbers: told constipation is a 'common' side effect, statin patients guessed 34% on average when the real rate is about 4%. His team's experiments show that adding a numeric range barely affects trust in the source, while saying 'there is some uncertainty around this figure' does more damage."
description: "A reading guide to the official Penguin sample chapters of David Spiegelhalter's The Art of Uncertainty (2024) and The Art of Statistics (2019): the subject, object, source and expression of uncertainty, the Bay of Pigs 'fair chance' and how agencies define 'likely', positive and negative framing, and where an axis starts. Then the BBC News field experiment, a 12-country COVID statistics experiment and a review of 48 experiments on how numeric ranges and verbal caveats affect trust."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-spiegelhalter-uncertainty)

A weekly report says "next quarter's conversion rate is forecast at 12%" and the manager hears "next quarter will be 12%". A news item says a typhoon "may turn north" and some people bring in their laundry while others carry on as normal. The writer knows these numbers and words are not that certain; readers take them as certain, or as wildly different degrees of uncertainty. The British statistician David Spiegelhalter (emeritus professor of statistics at Cambridge and former chair of Cambridge's Winton Centre for Risk and Evidence Communication) has spent his career on that gap, and wrote two books about it for general readers: *[The Art of Uncertainty](https://cdn.penguin.co.uk/dam-assets/books/9780241658635/9780241658635-sample.pdf)* (2024; Traditional Chinese edition *[世界，本來就不可預測](https://www.books.com.tw/products/0011065294)*, in Chinese) and *[The Art of Statistics](https://cdn.penguin.co.uk/dam-assets/books/9780241258767/9780241258767-sample.pdf)* (2019; *[統計的藝術](https://www.books.com.tw/products/0010898591)*, in Chinese).

This guide reads the official Penguin samples: from the new book, the introduction, Chapter 1, "Uncertainty is Personal", and the opening of Chapter 2, "Putting Uncertainty into Numbers"; from the older book, the introduction and the first half of Chapter 1, "Getting Things in Proportion". The new book's thesis is set out in Chapter 1, and the author says it runs through the whole book; Chapter 1 of the older book is where it turns to how numbers are presented. The new book's chapter on communication is not public, so the section on whether stating uncertainty costs you trust draws on open-access papers by Spiegelhalter and his colleagues.

After reading, you should be able to do one thing: whenever you report a probability or an estimate, write down five things: whose judgement it is, what is being estimated, what it rests on, how wide the plausible range is, and how confident you are in the evidence behind it.

## Spiegelhalter's thesis: uncertainty is someone's judgement about something

The new book's introduction states its thesis in one sentence:

> Put simply, it's that uncertainty is a relationship between someone (perhaps 'you') and the outside world, so it depends on the subjective perspective and knowledge of the observer.

The older book opens with a quote from Nate Silver: "The numbers have no way of speaking for themselves. We speak for them." Chapter 1 turns it into a working principle: "the basic presentation of statistics is important". A number does not tell readers how reliable it is; whoever writes it has to speak for it. And "how reliable" has no single answer. It depends on who is looking and what they know.

## One coin flip: six things a probability should say

Chapter 1 of the new book opens with a small experiment. He is about to flip a coin and asks your probability of heads. You say a half. He flips it, catches it, covers it, takes a quick peek, and asks again. The outcome is now settled, with no randomness left, and you still say a half, though more grudgingly.

The example separates two kinds of uncertainty. Before the flip, you are unsure about something that has not happened and that nobody can know: aleatory uncertainty. After he covers it, you are unsure about something that has happened but that you don't know: epistemic uncertainty.

He has seen the answer, so his probability is 1 or 0. That is still a probability, just one with no uncertainty left: 1 means he is sure it is heads, 0 that it isn't. Probability measures what a person knows, not a property of the coin. Same coin: you say a half, he says 1, and both are right. That is why he insists on "your probability" rather than "the probability".

He then lists what you need to state when you describe an uncertainty:

- **Who is uncertain**: a person, or a group consensus.
- **What they are uncertain about**: something at least potentially verifiable. "The best Beatles song" does not count.
- **What that person knows or assumes.**
- **Where the uncertainty comes from**: natural variation, limited knowledge, limits of computation, possible error.
- **How it is expressed**: words, numbers or a picture.
- **What it feels like**: dread, excitement, anxiety.

Applied to the coin: you are the one uncertain, about that particular flip, assuming the coin is fair; the uncertainty comes from his covering the result; you express it as a number; and the feeling is probably irritation.

Chart makers can use this directly: a "30%" on a chart covers only how the uncertainty is expressed. The rest has to come from the title, the caption and the notes.

## How much is "a fair chance"? The Bay of Pigs, medicine leaflets and "likely"

Chapter 2 begins with a fiasco. In 1961 the US Joint Chiefs of Staff reckoned the planned invasion of Cuba had about a 30% chance of success. The brigadier general drafting the report for President Kennedy wrote this as "a fair chance", meaning "not too good"; Kennedy apparently read it as reasonable odds and backed the invasion. Of the Cuban exiles who landed at the Bay of Pigs, over a hundred were killed and most of the rest captured.

General Taylor, who led the inquiry, later told the writer Peter Wyden that someone should have looked the President in the eye and said: "I think it's a lousy idea, Mr President. The chances of us succeeding are about one in ten." That one in ten is Taylor's own judgement, not the same estimate as the Joint Chiefs' 30%. Two people putting a threefold different probability on the same event is exactly what "your probability" means. The real point is elsewhere: not even the 30% made it into the report to the President.

The second example is closer to everyday life. European and UK medicines regulators require any side effect with an incidence between 1% and 10% to be labelled "common" in the patient leaflet. Spiegelhalter cites a study that asked patients taking statins: if constipation is a "common" side effect, what proportion will get it? The average answer was 34%. The real rate is about 4%. Among health professionals, side effects are assumed to be rare, so 4% counts as common; ordinary readers hear something else.

"Likely" behaves the same way. The book reports that when people in many countries were asked what percentage "likely" means, the median was 60%, but the answers were widely spread, with one in ten below 25% or above 90%. Agencies have therefore fixed their own definitions, and they differ: NATO and the Canadian, US and UK intelligence services each use a different interval. The Intergovernmental Panel on Climate Change (IPCC) defines "likely" as 66–100%, so the public's 60% is not even inside it.

The same word can mean numbers several times apart to writer and reader, and a bare number still doesn't tell readers whose judgement it is or what it rests on. You need both.

## Same number, different framing, different feeling

Chapter 1 of the older book covers the other half: even with a number on the page, presentation changes how it feels.

His data are recent children's heart surgery at 13 hospitals in the UK and Ireland: nearly 13,000 children, with an average 30-day survival rate of 98%. The same table can report survival or mortality; the US reports mortality, the UK survival. "5% mortality" sounds worse than "95% survival": that is positive versus negative framing. Turning a percentage into a count of people raises the sense of risk further, because readers picture a crowd of real people.

He cites a 2011 London Underground advert: "99% of young Londoners do not commit serious youth violence". Two steps reverse its effect. Switch to the negative frame: 1% of young Londoners do. Convert to people: there are roughly a million young Londoners, so 1% is 10,000. His advice is to give both frames, especially when you want to be impartial.

Charts work the same way. Plot the 13 hospitals' survival rates as horizontal bars starting at 0% and every bar is nearly full length, with no visible difference; start at 95% and the differences look dramatic, even if they are only chance variation. He quotes Alberto Cairo's advice to start from a "logical and meaningful baseline". He chose 86%, roughly Bristol's survival rate twenty years earlier, which had been judged unacceptable. Readers can see what that line means: how far each hospital's bar extends past it is how much better it is than that period. With your own data, pick a reference readers recognize and that means something, such as a target, a regulatory threshold or last year's figure. If there is no such value, start at zero, or follow his suggestion and use dots instead of bars, and say in the caption why the axis starts where it does.

How you order a table also leads readers to a conclusion. The table is sorted by number of operations; sorting by mortality, worst first, would suggest that this is a valid way to rank hospitals. Birmingham, he notes, may take the most severe cases, so putting its survival rate at the bottom would be unfair. Once case severity is taken into account, there is no good evidence of systematic differences between these hospitals.

## The author checks himself first: a regretted phrase, an arbitrary axis, a range too narrow

The most persuasive thing about both books is that Spiegelhalter applies the same standard to himself.

**A phrase he regrets.** In the 1990s, survival after children's heart surgery at Bristol Royal Infirmary was unusually poor, and he led the statistical team for the public inquiry. Even the number of deaths differed between hospital administrative data and the surgeons' own registry. The team calculated that at the average UK risk Bristol would have had about 30 fewer deaths in 1991–95, and reported "30 excess deaths". In a footnote he says he regrets the term: newspapers read it as "avoidable deaths", but around half of all hospitals will have more deaths than expected by chance alone, and only a few of those might be avoidable.

**He admits his axis is arbitrary.** The 86% baseline above is, in his words, "rather arbitrary".

**He doubts someone else's range is too narrow.** The introduction discusses an estimate of 3.04 trillion trees on Earth, with a margin of error of 0.1 trillion. In a footnote he says that, given the many assumptions in the modelling, this may be "rather too accurate". The new book's introduction generalizes the point: calculated margins of error are usually too small, because they assume every assumption in the model is true.

All three come from one habit: give a number its definition, its range, and what the range leaves out.

## Do ranges cost you trust?

People who don't want to show a range often say readers will think they are incompetent. The new book's introduction mentions that fear of losing trust is a frequent excuse for keeping quiet about uncertainty, and promises evidence that points the other way. That chapter is not public, but Spiegelhalter and his Winton Centre colleagues ran experiments on exactly this, published open access.

In 2019, van der Bles, Spiegelhalter and colleagues published "[Communicating uncertainty about facts, numbers and science](https://doi.org/10.1098/rsos.181870)" in *Royal Society Open Science*. It splits uncertainty into two levels: **direct uncertainty** is about the number itself (a range, a probability); **indirect uncertainty** is confidence in the quality of the evidence behind it. The IPCC reports both: "likely" is direct, "medium confidence" is indirect.

The 2020 *PNAS* paper "[The effects of communicating uncertainty on public trust in facts and numbers](https://doi.org/10.1073/pnas.1913678117)" ran five experiments with 5,780 people in total. Participants read a news-like text, for example that UK unemployment was estimated at 1,484,000, in one of three versions: the number alone; the number plus "minimum 1,413,000 to maximum 1,555,000"; or the number plus "The report states that there is some uncertainty around this estimate, it could be somewhat higher or lower". The numeric range left trust in the source essentially unchanged. The verbal statement lowered trust, and trust in the number most. The word "estimated" on its own didn't register as uncertainty at all.

One experiment ran on the live BBC News website. In autumn 2019, readers of an article on UK labour market figures were randomly shown one of three versions: unemployment "rose to 3.9%", "rose to an estimated 3.9%", or "rose to an estimated 3.9% (between 3.7% and 4.1%)". Among the 1,531 readers who answered the survey, those who saw the range judged the figure more uncertain, but their trust in the number, the statisticians and the journalist did not differ. The same group [repeated the test](https://doi.org/10.1098/rsos.230604) in 12 countries with COVID-19 statistics in 2023, got the same result, and advised plainly against rewriting quantified uncertainty as "there is some uncertainty around this figure".

All of this comes from one centre, which may have a stake. An independent review is the check: Gustafson (Yale) and Rice (UC Santa Barbara) went through 48 experiments in "[A review of the effects of uncertainty in public science communication](https://doi.org/10.1177/0963662520942122)" (2020). Uncertainty quantified as ranges or probabilities had only positive or null effects in these studies, never negative ones; what cost trust was mostly portraying disagreement among scientists. They also note that many of the studies had small samples and may be subject to publication bias (studies that find nothing are less likely to be published).

There are limits. Showing a range never increased trust, and readers barely noticed whether a range was wide or narrow, so they need context to judge whether it is big. And one question is still open: if you give a range and the true value later falls outside it, will readers still trust you?

## Are these books still worth reading?

Yes, for different reasons.

*The Art of Uncertainty* suits anyone who writes probabilities for other people: journalists, engineers building dashboards, people writing research summaries. On the evidence of the three public chapters, its strength is breaking "uncertain" into things you can check one by one, then showing what goes wrong when each is missing with examples people remember, like the Bay of Pigs and the medicine leaflet. It is not a charting book; the public chapters do not tell you which uncertainty chart to draw.

Chapter 1 of *The Art of Statistics* is a short presentation checklist: positive versus negative framing, percentages versus counts, how to order a table, where to start an axis, [why pie charts are hard to compare](/posts/design/2026-12-10-infographic-pie-3d-area-en). The rest of the book is an introduction to statistical concepts, useful but not essential for chart makers.

One caution: most of the examples are single events or survey results. The "fair chance" story comes from Wyden's account in one book, and the book gives only the headline figures for the cross-country "likely" survey. They are good for persuading colleagues, not precise measurements of how much worse words are than numbers.

## Why readers hear certainty

The two books point to three reasons, each with a fix.

First, **a bare number looks certain**. 1,484,000 people, 3.9%: with no range attached, readers have no reason to doubt them. The BBC experiment shows that even the word "estimated" is not enough; readers notice only when given a range.

Second, **the same word means different numbers to different people**. "Likely", "common" and "a fair chance" carry one number in the writer's head and another in the reader's. Either write the number, or put it next to the word.

Third, **the range itself is conditional**. A margin of error covers only what the model can compute; if the model's assumptions are wrong, a narrow range doesn't help. So besides a range, say how confident you are in the evidence behind it.

For which range to draw, see [Why Error Bars Get Misread: Standard Deviation, Standard Error, Confidence and Prediction Intervals](/posts/design/2026-12-10-infographic-error-bars-misread-en); for turning probabilities into dots readers can count, see [Drawing Probability as Something You Can Count: Icon Arrays, Quantile Dotplots, HOPs, and the Chance of Rain](/posts/design/2026-12-10-infographic-countable-probability-en). For the sentences next to the chart, use the five questions below.

## Five questions before you report a number

| Ask | What goes wrong if it's missing | Fix |
|---|---|---|
| Whose judgement? | Readers take it as objective fact | Name the agency or model: "the weather service's model estimates" |
| Estimating what? | Nobody knows what "30%" is 30% of | State the reference class: "out of 100 days like this" |
| Based on what? | Readers can't judge reliability | One sentence on the data source and main assumptions |
| How wide a range? | A single number reads as certain | Point estimate with bounds: "3.9% (3.7%–4.1%)" |
| How confident in the evidence? | A narrow range is taken as reliable | State the level and the reason: "one survey only, medium confidence" |

The first four rows come from the new book's Chapter 1; the last is the indirect uncertainty from the 2019 paper, and it is Spiegelhalter's doubt about the tree count: a narrow range is not the same as strong evidence.

How do you decide between high, medium and low? The new book's introduction notes that the intelligence community pioneered confidence levels for analyses, and that his own team used one when estimating how many people in the UK had been infected with hepatitis C through blood transfusions. The 2019 paper lists existing scales: the US National Intelligence Council asks analysts to rate confidence high, medium or low "based on the scope and quality of information supporting our judgments"; the IPCC looks at two things, how robust the evidence is (multiple independent, high-quality, consistent lines of inquiry) and how much experts agree. Along those two axes:

- **High**: several independent sources using different methods point to the same result.
- **Medium**: only one or two sources, or broadly consistent sources with clear gaps.
- **Low**: a single small sample, mostly assumptions, or sources that contradict each other.

Write the reason along with the level ("one survey only"), because "medium" is itself a word people read differently.

## Something to do tonight

Take a chart you made or a summary you wrote recently and pick its most important number:

1. If it is a word ("likely", "most", "common"), write the number you have in mind next to it, say whose estimate it is, and give a range if you can: "my estimate is 10–30%". If you can't name a number, you don't know what you meant either.
2. If it is a single number, check whether the original report gives a range; if so, add it as "estimate (lower–upper)".
3. If the report only says something like "there is some uncertainty", don't copy that sentence. Find the range it quantified; if there is none, say where the uncertainty lies: "surveyed only three northern counties".
4. Show it to a colleague who hasn't seen it and ask how high and how low the number could plausibly be. If they can answer, your chart isn't being read as certain.

A common objection to step 1: won't a gut feeling written as a number mislead more? The Bay of Pigs 30% was a judgement, not a measurement, and the trouble came from writing it as "a fair chance". A written number can be challenged and later checked against what happened. The new book's introduction says that once you put your ignorance into numbers, you can also score how good your judgements are. What to avoid is making a guess look like a measurement: write "my estimate is 10–30%", not "18.7%".

## References

- Spiegelhalter, D. (2024). *The Art of Uncertainty: How to Navigate Chance, Ignorance, Risk and Luck*. Pelican. [Official Penguin sample (introduction, Chapter 1, start of Chapter 2)](https://cdn.penguin.co.uk/dam-assets/books/9780241658635/9780241658635-sample.pdf); Traditional Chinese edition [世界，本來就不可預測](https://www.books.com.tw/products/0011065294), translated by Hsu Li-yen, Bastion, 2026 (in Chinese).
- Spiegelhalter, D. (2019). *The Art of Statistics: Learning from Data*. Pelican. [Official Penguin sample (introduction, first half of Chapter 1)](https://cdn.penguin.co.uk/dam-assets/books/9780241258767/9780241258767-sample.pdf); Traditional Chinese edition [統計的藝術](https://www.books.com.tw/products/0010898591), translated by Lo Yao-tsung, EcoTrend, 2021 (in Chinese).
- van der Bles, A. M., van der Linden, S., Freeman, A. L. J., Mitchell, J., Galvao, A. B., Zaval, L., & Spiegelhalter, D. J. (2019). [Communicating uncertainty about facts, numbers and science](https://doi.org/10.1098/rsos.181870). *Royal Society Open Science*, 6(5), 181870.
- van der Bles, A. M., van der Linden, S., Freeman, A. L. J., & Spiegelhalter, D. J. (2020). [The effects of communicating uncertainty on public trust in facts and numbers](https://doi.org/10.1073/pnas.1913678117). *PNAS*, 117(14), 7672–7683.
- Kerr, J., van der Bles, A.-M., Dryhurst, S., Schneider, C. R., Chopurian, V., Freeman, A. L. J., & van der Linden, S. (2023). [The effects of communicating uncertainty around statistics, on public trust](https://doi.org/10.1098/rsos.230604). *Royal Society Open Science*, 10(11), 230604.
- Gustafson, A., & Rice, R. E. (2020). [A review of the effects of uncertainty in public science communication](https://doi.org/10.1177/0963662520942122). *Public Understanding of Science*, 29(6), 614–633.
- [Why Error Bars Get Misread: Standard Deviation, Standard Error, Confidence and Prediction Intervals](/posts/design/2026-12-10-infographic-error-bars-misread-en)
- [Drawing Probability as Something You Can Count: Icon Arrays, Quantile Dotplots, HOPs, and the Chance of Rain](/posts/design/2026-12-10-infographic-countable-probability-en)
