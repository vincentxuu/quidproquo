---
title: "Which Simplifications Are Necessary and Which Are Manipulation: Monmonier's How to Lie with Maps"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, reading-guide, book, misinformation]
lang: en
series:
  name: "Infographic Design"
  order: 43
tldr: "A map compresses a complex world onto a flat surface, so simplification is unavoidable. What Monmonier asks readers to separate is the trade-off that makes data legible from the manipulation that makes the author's case for them. Ask what other maps the same data could produce, and check whether counts have been painted as a choropleth or where the class breaks came from; later experiments also suggest that a projection's effect on a reader's mental map is weaker than assumed."
description: "The core argument of Monmonier's How to Lie with Maps, its necessary white lies and common manipulations (counts painted as choropleths, default five-class classification, chosen projections), and how later research on classification, choropleths and the Mercator effect revised it. Based on the publisher's public introduction, the author's 2005 review essay and a review of the third edition."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-monmonier-lie-with-maps)

In May 2025, two air-pollution maps circulated in Taiwan: the same PM2.5 readings appeared as a row of yellow "moderate" in the Environment Ministry's forecast and as a sheet of red and purple in a version a civic group drew with its own colour scale based on WHO guidelines. Election maps do something similar. With the same vote counts, drawing counties by land area makes greater Taipei look like a small slice; redrawing them by population gives it nearly 40%. No number changed, yet the two maps read like different stories.

In 1991, Mark Monmonier, a geography professor at Syracuse University's Maxwell School, published [How to Lie with Maps](https://press.uchicago.edu/ucp/books/book/chicago/H/bo27400568.html). The first four words of the title come from Darrell Huff's 1954 How to Lie with Statistics, and the method follows it: a pile of examples showing how mapmakers can make a map say a particular thing, reasonably or maliciously. The third edition came out from the University of Chicago Press in 2018. In the [introduction](https://press.uchicago.edu/dam/ucp/books/pdf/course_intro/978-0-226-43592-3_course_intro.pdf), Monmonier writes that the book aims to promote a healthy skepticism about maps, not cynicism or deliberate dishonesty.

This article has not read the whole book. It draws on the publisher's public full text of the third edition's introduction, Monmonier's 2005 review essay "[Lying with Maps](https://projecteuclid.org/journals/statistical-science/volume-20/issue-3/Lying-with-Maps/10.1214/088342305000000241.pdf)" in Statistical Science, the publisher's description, and Evan I. Levine's 2018 [review](https://cartographicperspectives.org/index.php/journal/article/view/1498/) of the third edition in Cartographic Perspectives. It therefore covers the book's core argument and the discussion around it, not chapter details. After reading, you should be able to tell a necessary simplification from one that clears the way for the author's case, and check any map you meet with three questions.

## Core argument: without white lies, a map cannot tell the truth

Monmonier opens the introduction bluntly:

> Not only is it easy to lie with maps, it's essential. … There's no escape from the cartographic paradox: to present a useful and truthful picture, an accurate map must tell white lies.

Putting a complex, three-dimensional world onto paper or a screen forces symbols to be thicker and larger than the things they stand for, and forces details to be dropped; otherwise the useful relationships drown in irrelevant information. He calls these distortions, made so that relationships can be seen, "white lies"—necessary distortions that let the relationships show. In the 2005 essay he puts it just as directly: such white lies are unavoidable if maps are to tell the truth without burying it in meaningless details.

The trouble is that readers trust maps and understand that mapmakers must select. White lies therefore open the door to more serious lies. In the 2005 essay Monmonier adds a judgment: rather than deliberate deceit, the more common problem is that "prevaricating mapmakers often lie more to themselves than to an audience". Most misleading maps come from people who do not realise they are manipulating; friendly mapping software and its default settings are some of the worst offenders.

The title says "how to lie", but the goal is a skeptical habit. The introduction offers the book's central warning: **for the same situation or the same data, an indefinitely large number of different maps could be produced**, and a single map is only one of them. Mapmakers can freely experiment with which features to include, what to measure, how much area to cover and which symbols to use, then pick the map that best supports their case. Readers need to remember that cartographic licence is extremely broad.

## What separates a necessary simplification from manipulation

Laid out side by side, the book's examples look like this:

| | Necessary simplification (white lies) | Manipulation |
|---|---|---|
| Purpose | Let readers understand compressed data | Give readers the conclusion the author wants |
| Examples in the book | A small village becomes one circle; a railway and a road are nudged apart so they do not merge; a world map carries no scale bar | Birth counts painted as a choropleth, which is just a shadow of population; the same birth rates classified to look "dangerously low" and "dangerously high"; a Mercator map that makes the Soviet Union and China look huge (as summarised by the review) |
| Question to ask | Does this trade-off help readers answer their question? | Would a different but equally legitimate drawing reverse the conclusion? |

Start with the white lies. Monmonier compares two US Geological Survey maps of the same small place: at the larger scale it is a cluster of buildings, while at the smaller scale it becomes an open circle and the railway and main road are moved apart for clarity. A printed line cannot be thinner than a certain width; on a large-scale map that line may stand for a corridor wider than the actual street. He also argues that world maps should never carry a bar scale, because flattening the globe makes distance scale vary greatly by position and direction, and a single bar invites grossly wrong estimates.

The first kind of manipulation is **painting counts as if they were rates**. A 2000 choropleth of US births by state looks like a map of birth rates but is really a map of where people live: populous states have more births. Darker shading suggests "denser" or "more intense", which suits rates; counts need "bigger means more" symbols, such as a dot array where one dot stands for a fixed number of births. Monmonier complains that software raises no warning when a user feeds counts into a choropleth, and that training manuals even use counts as examples. One program scales graduated symbols by height, like the blast-furnace chart Huff ridiculed; readers see area.

The second is **classification deciding the conclusion**. Monmonier notes that software defaults are usually five equal-interval or five quantile classes, and that how you group matters more than how many groups you make. His example is the 2000 US crude birth rate by state: equal intervals reveal Utah's exceptionally high rate, while quantiles lump Utah in with other high-rate states and hide the difference. Algorithms also miss obvious cut-points such as the national average, or zero on a map of change that separates gains from losses. From one dataset he draws a map that places nearly three quarters of the states in the lowest class, making fertility look dangerously low, and another that paints much of the country black, making it look alarmingly high. Both use real numbers. He advises anyone seeking full disclosure to plot a number line first, and warns readers to be suspicious of a map with one huge class and several tiny ones.

The same trick works across pairs of maps. The book shows how an optimisation algorithm can choose cut-points to make two strongly correlated maps (population change and net migration) look either very similar or very dissimilar. The data do not change; only the class breaks do, and with them the reader's impression of how closely the two phenomena are related.

The third is **projection and scale**. The 2005 essay discusses distortion on small-scale maps and how bar scales mislead on world maps. Levine's review notes that the third edition's chapter on political propaganda covers how the Mercator projection was used to make the Soviet Union and Communist China look like oversized threats, and also mentions the political uses of the Gall-Peters projection.

## What kind of evidence is this book?

Monmonier himself admitted in the 2005 essay that the first edition "gleefully indulged in contrived Huffian examples and blithely ignored the scholarly record", adding 72 references only when the press commissioned the second edition. That tells you what kind of book it is. It uses demonstrations and decades of teaching experience to prove that maps *can* be manipulated this way, which is true whenever the example works. How readers actually read maps, and which classification they are most likely to read correctly, are questions later experiments had to measure.

Levine's review also notes that although the third edition adds three chapters on image maps, prohibitive cartography and fast maps, updates to older chapters are uneven. The political-propaganda chapter still dwells on Cold War and Nazi examples and does not connect to the maps of an oversized Russia that appeared after the 2014 annexation of Crimea; the public-health and data-map chapter stays with John Snow's 1854 London cholera map and does not link to recent water-contamination cases. Levine concludes the book remains worth reading, while some passages feel inserted after the fact.

## What later research revised

Start with classification and reader behaviour. The experiments back Monmonier's worry that readers take shading at face value. Jochen Schiewe's 2019 online study with the German news agency dpa and Spiegel Online (260 participants) showed two maps with different classifications and no legends and asked which had the higher average. Only 3.8% chose "cannot determine"; 93.1% picked the map that looked darker overall. The same study found that roughly 30–40% of readers missed extreme values in small areas.

But when it comes to which classification is best, the experiments do not agree with his preference for equal intervals in the birth-rate example. [Brewer and Pickle's 2002 experiment](https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/1/84355/files/2024/05/Brewer-Pickle_2002_Epi-Choropleth-Classing_Annals.pdf) used nine sets of US mortality maps and 56 participants answering general map-reading questions. Quantiles came out most accurate; natural breaks and a modified equal-interval method did worse. When a series of maps shared one legend, accuracy on questions comparing two maps rose from the low 40s to around 70%. The two lines of work answer different reader tasks: Brewer and Pickle wanted readers to see overall highs and lows and compare across maps, while Monmonier wanted them to see Utah's outlier. There is no universally best classification; it depends on the judgment the reader has to make.

Next, the choropleth itself. Słomska-Przech and Gołębiowska (2021) had 366 participants read the same data drawn as a choropleth, a graduated symbol map and an isoline map; the choropleth performed best. This does not contradict Monmonier. His point was that counts do not belong in a choropleth and that extreme values in small areas are easy to miss, not that the form is useless. Separate data type from reader task and the two findings fit together.

Finally, the Mercator effect. Monmonier and later reviewers treat the Mercator projection as a ready tool for political propaganda; that is a claim about how mapmakers can choose projections. The popular inference that looking at Mercator maps long enough warps a reader's mental world map has much weaker support. [Battersby and Montello's 2009 experiment](https://people.geog.ucsb.edu/~montello/pubs/area_estim.pdf) found that non-equal-area projections, especially Mercator, had little if any influence on the shape of participants' cognitive maps. [Lapon and colleagues' 2020 online study of 97,082 people](https://www.mdpi.com/2220-9964/9/4/196) found that accuracy of area estimates differed by projection, but not enough to say that a person's cognitive map reflects a particular projection. Geometric distortion is real; how far it shapes a reader's mind cannot be inferred from common sense alone.

## Is it still worth reading today?

Yes, provided you read it as a set of checking habits rather than a collection of experimental evidence. Levine concludes that the book's relevance has not faded and that its weaknesses lie in an incomplete revision. That is close to how I would use it: the early principles on scale, symbols, classification, colour and projection remain clear, while the individual cases in the later chapters are best read as historical examples rather than as today's landscape.

Its most durable gift is the opening question: **does this simplification help the reader understand, or does it help the author close the case?** The 2025 Taiwan air-quality pair is a ready-made exercise. Both maps used colour breaks with a source; the difference is whether the breaks answer "can I go outside today?" or "what is the long-term health risk?", plus hourly versus daily averaging (details in "[Classification Decides the Conclusion: Why the Same Air Pollution Data Turns Yellow on One Map and Purple on Another](/posts/design/2026-12-10-infographic-map-classification-breaks-en)"). Taiwan's election maps since 2014 are another reminder that area alone changes readers' impression of where the people are (see "[Area on a Map Is Not People: Choropleths, Cartograms and Dot Maps](/posts/design/2026-12-10-infographic-map-area-not-people-en)").

## Which map rules are author claims and which have experiments

The series keeps asking whether a rule has experimental evidence, is merely consensus, or is an author's claim. Monmonier's book sits on the author's-claim side, but it supplies three things later experiments could test: the distinction between white lies and manipulation, the rule that counts and rates should not use the same colour shading, and the demonstration that one dataset can yield opposite conclusions through class breaks. Later studies gave evidence for some of these and corrected several overstated claims. Read alongside "[What Goes Wrong with Pie Charts, 3D and Area Icons](/posts/design/2026-12-10-infographic-pie-3d-area-en)", the pair covers both ends of the same warning about area standing in for quantity: one about shapes, one about whole tracts of land.

## Three checks for a map tonight

When you meet a map, ask three questions in order:

1. **Whose question does this simplification serve?** Cover the map and write down the decision the reader originally had to make. If the trade-off is not needed for that decision yet still pushes readers to the author's conclusion, that is a signal of manipulation.
2. **What other maps could the same data produce?** Copy the values into a spreadsheet and line them up on a number line. Try a different reasonable classification, or switch from counts to rates, and see whether the conclusion flips. If it does, the conclusion came from the drawing.
3. **Who chose these defaults?** Shading, five-class breaks, projection and scale bars are usually chosen by the software. Ask of each one: if the author wanted to persuade me, would they choose this?

*Tonight's action: pick a county-level number you are about to map, copy the column into a spreadsheet and divide by population if it is a count, then line the values up on a number line. Draw one version with equal intervals and one with quantiles. If both versions say the same thing, at least the classification did not change the conclusion. If the conclusion flips, put the class breaks and the number line into the caption, or try another classification before trusting the map.*

## Self-test

**1.** A colleague paints confirmed cases by county straight onto a choropleth and says it shows "which county is worst". What is the map mainly drawing, according to Monmonier?

<details>
<summary>Sample answer</summary>

It is mainly drawing population: populous counties naturally have more cases and get darker colours. It should show confirmed cases per 100,000 (a rate), or use sized symbols or a dot array to show counts.

</details>

**2.** A map of illegal arcade extensions by county has an author declaring triumphantly that "outside the six big cities there are almost none". Someone else uses the same data and draws a map showing that illegal extensions are widespread. How do you decide which to trust?

<details>
<summary>Sample answer</summary>

First ask whether the number is a count or a rate, then find the legend and class breaks. Line the values up on a number line and see whether the breaks dumped most counties into the lowest class or split nearly equal values apart. If a reasonable alternative classification reverses the conclusion, both maps are author versions, not the data itself.

</details>

## References

- [Monmonier, M. (2018). *How to Lie with Maps*, 3rd ed. University of Chicago Press](https://press.uchicago.edu/ucp/books/book/chicago/H/bo27400568.html)
- [Monmonier, M. (2018). *How to Lie with Maps*, 3rd ed. — Introduction (publisher's public full-text PDF)](https://press.uchicago.edu/dam/ucp/books/pdf/course_intro/978-0-226-43592-3_course_intro.pdf)
- [Monmonier, M. (2005). Lying with Maps. *Statistical Science*, 20(3), 215–222](https://projecteuclid.org/journals/statistical-science/volume-20/issue-3/Lying-with-Maps/10.1214/088342305000000241.pdf)
- [Levine, E. I. (2018). Review of *How to Lie with Maps, Third Edition*. *Cartographic Perspectives*, 91](https://cartographicperspectives.org/index.php/journal/article/view/1498/)
- [Brewer, C. A., & Pickle, L. (2002). Evaluation of Methods for Classifying Epidemiological Data on Choropleth Maps in Series. *Annals of the Association of American Geographers*, 92(4)](https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/1/84355/files/2024/05/Brewer-Pickle_2002_Epi-Choropleth-Classing_Annals.pdf)
- [Schiewe, J. (2019). Empirical Studies on the Visual Perception of Spatial Patterns in Choropleth Maps. *KN – Journal of Cartography and Geographic Information*, 69](https://link.springer.com/article/10.1007/s42489-019-00026-y)
- [Słomska-Przech, K., & Gołębiowska, I. M. (2021). Do Different Map Types Support Map Reading Equally? *ISPRS International Journal of Geo-Information*, 10(2)](https://www.mdpi.com/2220-9964/10/2/69)
- [Battersby, S. E., & Montello, D. R. (2009). Area Estimation of World Regions and the Projection of the Global-Scale Cognitive Map. *Annals of the Association of American Geographers*, 99(2)](https://people.geog.ucsb.edu/~montello/pubs/area_estim.pdf)
- [Lapon, L., Ooms, K., & De Maeyer, P. (2020). The Influence of Map Projections on People's Global-Scale Cognitive Map: A Worldwide Study. *ISPRS International Journal of Geo-Information*, 9(4)](https://www.mdpi.com/2220-9964/9/4/196)
- [MyGoPen: Did the viral WHO air-quality map show the Environment Ministry contradicting itself? (2025, in Chinese)](https://www.mygopen.com/2025/05/AQI.html)
- [Vigor Media: Reading blue and green territory from a population map (2014, in Chinese)](https://vigormedia.tw/%e5%be%9e%e4%ba%ba%e5%8f%a3%e5%9c%b0%e5%9c%96%e7%9c%8b%e8%97%8d%e7%b6%a0%e7%89%88%e5%9c%96-9dccc0008ab3/)
