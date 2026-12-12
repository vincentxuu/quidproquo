---
title: "Did One Map Save London? Snow's Cholera Map, the Challenger Scatterplot, and Where Charts Actually Sit in a Decision"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, history, statistics]
lang: en
series:
  name: "Infographic Design"
  order: 57
tldr: "Snow persuaded the parish to remove the Broad Street pump handle on September 8, 1854; his famous cholera map was not shown in public until December, and his own table shows new cases per day had already fallen from 143 to 12 before the handle came off. The Challenger scatterplot that 'would have stopped the launch' was drawn by Tufte in 1997, and the engineers who were there pointed out that it mixes air temperature with O-ring temperature and uses temperature data they could not get that night. Before you cite a 'one chart changed history' story, put the chart, the decision, and the outcome in date order."
description: "A reading guide to the two stories most often used to prove that good charts save lives: John Snow's 1854 Broad Street cholera map, and the O-ring scatterplot Edward Tufte drew for the Challenger in Visual Explanations. Checked against Snow's own book, Brody et al.'s 2000 historical study, Tom Koch's map research, the Rogers Commission report, and the 2002 rebuttal co-written by Roger Boisjoly: the order of events, case counts that were already falling before the pump handle came off, the same dot data leading to different conclusions, and what the charts actually did in each decision."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-snow-cholera-challenger)

Data visualization has two favorite stories. The first: in 1854 cholera broke out in London, Dr. John Snow plotted the deaths on a map, saw that they clustered around one water pump, had the pump handle removed, and the epidemic stopped. The second: the night before the space shuttle Challenger launched in 1986, the engineers had data on temperature and O-ring damage but never drew it as a scatterplot. Had they drawn it, seven astronauts would still be alive.

Both stories are in textbooks and design courses, and both get used to convince managers that "charts matter." This post goes back to the primary material. For cholera: Snow's own book, Brody et al.'s historical study in *The Lancet*, and geographer Tom Koch's research on the map. For Challenger: the report of the presidential commission (the Rogers Commission), Tufte's original chapter, and a rebuttal co-written by Roger Boisjoly, one of the engineers in the room.

By the end you should be able to line up three dates before citing any "one chart changed history" story: when the chart was made, when the decision was made, and when the outcome started to change. Once you line up the dates for these two stories, the stories change.

## Broad Street, 1854: the order of events

The dominant theory in London at the time was miasma: cholera spread through foul air from rotting matter. Snow was a London physician who had published the first edition of *[On the Mode of Communication of Cholera](https://www.gutenberg.org/cache/epub/72894/pg72894-images.html)* in 1849. He argued that cholera was a disease of the gut: the agent entered through the mouth and traveled long distances in water contaminated with sewage. In 1854 he was busy with a different study in south London, comparing death rates in households supplied by two water companies: one drew water from a polluted stretch of the Thames, the other had moved its intake upstream.

On the night of August 31, cholera erupted around Broad Street in Soho. Snow wrote that within 250 yards of the corner of Broad Street and Cambridge Street, more than 500 people died in ten days. Most residents of the worst-hit streets fled.

Here is what happened next, from Snow's own account and [Brody et al.'s 2000 study](https://johnsnow.matrix.msu.edu/documentUploads/15-78-160/15-78-160-22-2000-07-Snowflakes-Map-making.pdf):

| Date | What happened |
|---|---|
| 1854-09-03 | Snow examines water from the Broad Street pump; it shows little impurity, and he hesitates to conclude anything |
| 09-05 | He gets the list of local cholera deaths from the General Register Office and goes door to door asking where the dead got their water |
| 09-07, evening | He tells the Board of Guardians of St James's parish that there has been no unusual outbreak in the area except among people who drank from this pump |
| 09-08 | The parish removes the pump handle on his advice |
| Late September | Edmund Cooper, an engineer for the sewer commission, draws the first death spot map and concludes the sewers were not to blame |
| 12-04 | Snow shows his cholera spot map for the first time, at the Epidemiological Society of London |
| January 1855 | The second edition of his book comes out, with the map |
| April 1855 | Rev. Henry Whitehead finds the first case: a baby at No. 40 whose mother poured the water from washing nappies into a drain a few feet from the well |

What persuaded the parish to remove the handle was Snow's door-to-door evidence. He explained the exceptions the same way. Ten of the dead lived closer to another pump; five of their families said they preferred to walk to Broad Street for water, and three were children who went to school nearby. Brody et al. write that when Snow presented his case to the parish, he "neither said nor alluded to the idea that a map had been instrumental."

![John Snow's 1854 map of cholera deaths around Broad Street: a street plan with one short black bar stacked at the victim's house for each death, densest around the Broad Street pump](https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Snow-cholera-map-1.jpg/1280px-Snow-cholera-map-1.jpg)

*John Snow, map of cholera deaths around Broad Street, from the second edition of On the Mode of Communication of Cholera (1855). Each black bar is one death. Public domain, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Snow-cholera-map-1.jpg).*

## How the popular version goes

Brody et al. open with a typical telling from a 1997 public health memoir. In it, Snow "sat down one afternoon with a map of London," marked where the dead had lived, and saw that the deaths all fell in the Golden Square area. So he went and removed the pump handle, and "Once the pump was out of commission, the epidemic abated."

Check it against the timeline:

- **"He saw the map, then formed the hypothesis"**: Snow's water hypothesis was in print in 1849, five years before this outbreak. He suspected the pump because his theory pointed there, not because a map showed it.
- **"He saw the map, then removed the handle"**: the handle came off on September 8. Brody et al. found that Snow did not draw a map until December; he first showed it on December 4, almost three months later.
- **"The handle came off and the epidemic stopped"**: see the next section.

The story has an earlier source too. In 1958 the geographer E. W. Gilbert wrote that after the handle was removed, "the incidence of new cases ceased almost at once." Tufte repeated this sentence in the first edition of *The Visual Display of Quantitative Information*. In chapter 2 of *[Visual Explanations](https://library.stlawu.edu/system/files/2021-02/tufte-visual-and-statistical.pdf)* (1997), Tufte pointed this out himself and corrected it.

## Cases were falling before the handle came off

On page 49 of his book, Snow gives a day-by-day table of new cases and deaths. New cases peaked on September 1 at 143 and fell every day after; on the day the handle came off there were 12. Snow put it plainly:

> the attacks had so far diminished before the use of the water was stopped, that it is impossible to decide whether the well still contained the cholera poison in an active state

He also named another reason for the decline: so many residents had fled that there were fewer people left to infect.

Tufte used the same table in *Visual Explanations* to show how time series can mislead. Plotted by day, the curve is one smooth downhill slope before and after the handle came off. Summed by week and split at September 8, weekly deaths drop from 458 to 112, and the removal looks like an instant success. His conclusion: the picture depends on where you cut the periods, "a sign that we are seeing method not reality." When in doubt, plot the finest-grained data you have and see what aggregation changed.

Removing the handle probably still mattered. Tufte writes that at a minimum it prevented a recurrence, and the epidemiologist Bradford Hill, whom he quotes, wrote in 1955 that more people would probably have died had the handle stayed. But it was not the turning point that ended the epidemic.

## The same dot data, three conclusions

If "putting deaths on a map shows you the cause," then everyone who mapped this outbreak in the autumn of 1854 should have reached the same answer. Brody et al. compared three sets of maps. They did not.

- **Cooper's sewer map (September)**: drawn before Snow's, with 316 deaths. Cooper's question was whether sewer vents spread cholera. After studying the map he concluded they did not; the cause was filthy, badly drained houses. He did not notice any cluster around the Broad Street pump.
- **The Board of Health map**: more accurate than Snow's, and it even included the baby Whitehead found. The Board's Committee on Scientific Inquiries looked at it and still rejected the pump theory in favor of a concentrated atmospheric poison.
- **The parish report version**: on the same base map, the parish committee, which backed Snow, drew a circle of 210 yards around the pump and called it the "cholera area." A circle was a gift to the miasma side. Edmund Parkes, a leading authority, had already looked at Snow's map and said the deaths spread outward in a rough circle and thinned toward the edge, which looked more like something in the air.

Snow's revised map drew no circle. It drew an irregular dotted line around the area where walking to the Broad Street pump was shorter than walking to any other pump. The line encodes his hypothesis: people walk to the nearest pump. Brody et al. conclude:

> the mere act of seeing data arranged graphically in space yields no new understanding without the support of a pathological theory

Without a theory of how the disease spreads, laying the data out in space teaches you nothing new. How you draw a boundary depends on which hypothesis you believe. The series post [Boxes, Lines and Arrows Are Not Decoration](/posts/design/2026-12-10-infographic-boxes-lines-arrows-en) makes the same point: readers take a box or a line to mean "these belong together," so decide what claim it makes before you draw it.

## Illustration, argument, or an icon later redrawn

Historians do not fully agree on what the map was in Snow's work.

**Brody and colleagues** see it as illustration. Snow's revised map added the walking-distance boundary, and the report text changed to match. Brody et al. read this as Snow drawing the map to explain a conclusion he had already reached, "illustrative rather than investigative." In a 2025 commentary in *[BMJ Medicine](https://pmc.ncbi.nlm.nih.gov/articles/PMC12458779/)*, Penelope Hawe follows this reading and adds what happened next. The Board of Health committee was not convinced, and London's great sewer reforms came more than a decade later, driven by the wider sanitary movement.

**Koch**, in his 2004 paper "[The Map as Intent](https://www.academia.edu/50344455/The_Map_as_Intent_Variations_on_the_Theme_of_John_Snow)," comes at it from another side. He notes that Snow called his map a "diagram of the topography of the outbreak." The map keeps the "exceptions," such as a brewery and a workhouse, and the text explains each one. The brewery was on Broad Street, yet almost none of its workers fell ill: it had its own well, and the men were given malt liquor. The workhouse was surrounded by cases, yet only five of its more than 500 inmates died, because it also had its own well.

Koch then compares this with the map people celebrate, and finds that most of them are not looking at Snow's map. When Gilbert redrew it in 1958, he turned the bars into dots and the pumps into crosses, and dropped the brewery, the workhouse, and many streets. Tufte printed Gilbert's version in *The Visual Display of Quantitative Information* as "Dr. John Snow's" map, and textbooks kept reprinting it. Each redraw was cleaner, until all that was left was one sentence: many deaths, one pump.

Koch and Denike's 2010 paper pulls back somewhat. They argue that calling the map "mere illustration" is also wrong: the map was a spatial argument in its own right, and Snow failed to convince his contemporaries because of how he handled the data, not because of the map. We read only the abstract. The readings differ, but the order of events is not in dispute: Snow had his hypothesis first, the handle came off first, and the map came later. The "he saw the answer on the map" plot does not hold.

## Challenger, 1986: the night before

The shuttle had a solid rocket booster on each side, made by Morton Thiokol. The boosters were built in segments, and each joint was sealed by two rubber O-rings. At ignition the joint flexes open, and the O-rings have to spring back to close the gap at once. If they don't, hot gas shoots past them. This is called blow-by.

The day before launch, the forecast for the next morning was 26 to 29°F (about −3 to −2°C), colder than any previous launch. In a teleconference that evening, Thiokol's engineers used 13 handwritten and typed charts to argue against launching. Their evidence was the launch of the previous January, the coldest to date and the one with the worst blow-by, with an O-ring temperature calculated at about 53°F (about 12°C). They recommended not flying with O-rings colder than that.

According to [chapter V of the Rogers Commission report](https://history.nasa.gov/rogersrep/v1ch5.htm), this is what followed:

- George Hardy of NASA's Marshall center said he was "appalled" by the recommendation, and NASA officials challenged the data.
- Thiokol's managers asked to go off line for a few minutes.
- In the caucus, Thiokol's Mason asked Bob Lund, who headed engineering, to "take off his engineering hat and put on his management hat."
- Management reversed and recommended launch. The engineers were not polled. Thiokol's Kilminster came back on the line and read a handwritten rationale for launching.

Lund later testified that the roles had flipped that night: "We had to prove to them that we weren't ready." Normally the contractor had to show the rocket was ready to fly; that night they had to show it was not, and they couldn't.

On the morning of January 28, Challenger broke apart 73 seconds after liftoff. The commission concluded that the decision to launch was flawed. The people who made it did not know about Thiokol's original written objection, or that the engineers kept objecting after management reversed. Had they known all the facts, the commission wrote, "it is highly unlikely that they would have decided to launch."

## Who first said "you should have plotted it"

The argument for plotting every flight together came from the commission, eleven years before Tufte. [Chapter VI](https://history.nasa.gov/rogersrep/v1ch6.htm) notes that the comparison that night looked only at flights that had O-ring problems, and among those, temperature showed no pattern. Add the flights without problems and the difference appears: all four flights with O-ring temperatures at 63°F or below had problems, while only three of the twenty at 66°F or above did. The commission set two plots side by side on one page and concluded:

> A careful analysis of the flight history of O-ring performance would have revealed the correlation of O-ring damage and low temperature. Neither NASA nor Thiokol carried out such an analysis

![The two plots on page 146 of the Rogers Commission report: the top plot shows only flights with O-ring thermal distress, scattered between 53 and 75 degrees with no visible pattern; the bottom plot adds the flights without distress, all of which sit on the warmer side](https://www.nasa.gov/wp-content/uploads/static/history/rogersrep/v1p146.jpg)

*Rogers Commission report, Vol. 1, p. 146: Figure 6 (top, only flights with problems) and Figure 7 (bottom, all flights). U.S. government publication, [NASA History Office](https://history.nasa.gov/rogersrep/v1ch6.htm).*

Tufte pushed the argument further in chapter 2 of *Visual Explanations* (1997). The chapter's claim is that "Clear and precise seeing becomes as one with clear and precise thinking": showing data clearly and reasoning clearly about cause are the same act. He set Snow beside Challenger as the good example and the bad one. Of the night's charts he wrote that "there is a scandalous discrepancy between the intellectual tasks at hand and the images created to serve those tasks," and that the engineers "had the correct theory and they were thinking causally, but they were not displaying causally." His analogy: it was as if Snow had ignored the cholera-free areas and their pumps.

He built his own O-ring damage index and plotted every earlier launch against temperature, with the axis stretched down to the forecast cold so readers could see how far this launch was from past experience. As quoted by Robison et al., he concluded that had the correct scatterplot or data table been drawn, "no one would have dared to risk the Challenger in such cold weather."

## What the engineers said back

In 2002 the ethicist Wade Robison, Roger Boisjoly, and two co-authors published "[Representation and Misrepresentation](https://people.rit.edu/wlrgsh/FINRobison.pdf)" in *Science and Engineering Ethics*. Boisjoly was one of the engineers who argued against the launch that night. They make three points:

1. **It uses data the engineers didn't have.** That night the engineers knew the O-ring temperature for only two flights, the 53°F and 75°F launches, and both figures were calculated after the fact. The previous September, Boisjoly had listed the data the engineers needed, including launch-time temperatures for every flight. They received none of what they asked for.
2. **It mixes two temperatures.** Air temperature is not O-ring temperature. On the 53°F launch the air was 64°F; on the 75°F launch it was 78°F. Tufte's axis is labeled as joint temperature, but it mixes both kinds of number.
3. **The vertical axis measures the wrong thing.** The engineers' fear was that in the cold the O-rings would not seal at all and gas would blow straight past them. Tufte's index leans on erosion, how much of the ring the hot gas burned away. The first means the seal failed; the second happens after a ring has sealed. Tufte's index adds erosion, heating, and blow-by together, which blurs the real danger signal.

Their verdict: by Tufte's own criteria, the scatterplot is "fatally flawed." The engineers' argument that night was "this launch is far outside our field experience," not a regression line. The visualization researcher Robert Kosara summarized the paper in 2011 under the blunt title "[Tufte and the truth about the Challenger](https://eagereyes.org/blog/2011/tufte-and-the-truth-about-the-challenger)." He added that the decision was not based on facts in the first place; NASA put pressure on Thiokol's management. Without the context, however elegant the chart, it means nothing.

Tufte's side has a point too. In 1989 the statisticians Dalal, Fowlkes, and Hoadley used pre-accident flight data in the *[Journal of the American Statistical Association](https://doi.org/10.1080/01621459.1989.10478858)* to estimate the risk. At the launch-day cold, they put the probability of at least one complete joint failure at 13% or more. They say the analysis used only "information available prior to the Challenger launch." Put the two together: the link between temperature and damage could be computed from flight records that existed, as the commission also found. But that data was scattered across the organization; the engineers making charts that night did not have it, and they had asked for it. "The engineers drew the wrong chart and the astronauts died" charges an organizational failure to the people holding the pen.

## What the charts actually did

Side by side, the two stories show where charts actually sit in a decision.

At Broad Street, the parish removed the handle on door-to-door evidence; the map appeared three months later and did not convince the Board of Health. With Challenger, the engineers' conclusion was right; even Tufte grants that they "had reached the right conclusion." What overruled them was a reversed burden of proof: the engineers had to prove the rocket would fail, or it would fly.

That doesn't make charts unimportant. Snow's map lets later readers see his argument. Tufte's lesson of plotting the cases where nothing went wrong is still good practice, and the commission's Figure 7 shows why. But for a chart to change a decision, someone has to get it at the right moment, understand it, and be willing to act on it. Being understood is a design problem; getting it in time and acting on it are organizational ones. On the Challenger night, the engineers' inability to get the data was itself an organizational failure.

Tufte himself wrote a sharp warning in the same chapter. Every field that retells Challenger says "if only the engineers and managers had the skills of field X," this would not have happened. Management schools tell it as groupthink, statistics as risk assessment, sociology as organizational norms. Data visualization telling it as "they drew the wrong chart" is the same move. Part of why these two stories travel so well is that they tell chart-makers their work saves lives. The medical historian Margaret Pelling says something similar about the Snow story: it turns public health into something one person with one action can fix (as summarized by Hawe 2025).

Understood does not mean adopted. The series opener [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en) separates three goals: clicked, remembered, understood. These two cases add a fourth stretch of road: even when a chart is understood, people and institutions still make the decision.

## Before you cite "one chart changed history," line up three dates

Next time you want to use a story like this in a talk or an article, answer three questions first:

1. **When did the chart appear?** Before the decision, after it, or years later as someone else's redraw? Snow's map came almost three months late; Tufte's scatterplot came eleven years late.
2. **Was the outcome already changing before the intervention?** Plot the finest-grained raw data, not weekly or annual totals. Broad Street cases were falling before the handle came off.
3. **Could the people at the time get the data the chart uses?** Redraws after the fact often slip in information nobody had then, and often put numbers with different definitions on the same axis.

Something you can do tonight: pick a "decided by one chart" example you like to cite, from a product meeting, the news, or a textbook. Make a three-row table: "date the chart appeared," "date of the decision," "date the outcome started to change," with a source for each. If you can't fill all three, don't use the story yet. If the order differs from how the story is told, retell it in the real order.

If you redraw someone else's famous chart, add one line to the caption: "which data in this chart the decision-makers did not have at the time." Note that "the data existed" and "the people deciding could get it" are different things; that gap is exactly where Challenger went wrong.

## References

- [Snow, J. (1855). On the Mode of Communication of Cholera, 2nd ed. (Project Gutenberg full text)](https://www.gutenberg.org/cache/epub/72894/pg72894-images.html)
- [Snow, J. (1855). On the Mode of Communication of Cholera (Michigan State University John Snow Archive, scan of the original)](https://johnsnow.matrix.msu.edu/work.php/id=15-78-52/)
- [Brody, H., Rip, M. R., Vinten-Johansen, P., Paneth, N., & Rachman, S. (2000). Map-making and myth-making in Broad Street: the London cholera epidemic, 1854. The Lancet, 356, 64–68](https://johnsnow.matrix.msu.edu/documentUploads/15-78-160/15-78-160-22-2000-07-Snowflakes-Map-making.pdf)
- [Koch, T. (2004). The Map as Intent: Variations on the Theme of John Snow. Cartographica, 39(4), 1–14](https://www.academia.edu/50344455/The_Map_as_Intent_Variations_on_the_Theme_of_John_Snow)
- [Koch, T., & Denike, K. (2010). Essential, Illustrative, or … Just Propaganda? Rethinking John Snow's Broad Street Map. Cartographica, 45(1), 19–31 (abstract only)](https://doi.org/10.3138/carto.45.1.19)
- [Hawe, P. (2025). The critical importance of design decisions in case studies. BMJ Medicine, 4(1), e001986](https://pmc.ncbi.nlm.nih.gov/articles/PMC12458779/)
- [Tufte, E. R. (1997). Visual Explanations, ch. 2, Visual and Statistical Thinking (St. Lawrence University library course scan)](https://library.stlawu.edu/system/files/2021-02/tufte-visual-and-statistical.pdf)
- [Tufte, E. R. (1997). Visual Explanations, Challenger section (Columbia University course reading)](https://datavis.cs.columbia.edu/files/readings/Tufte_VisualExplanations-Shuttle-Excerpt.pdf)
- [Report of the Presidential Commission on the Space Shuttle Challenger Accident (1986), Vol. 1, Chapter V](https://history.nasa.gov/rogersrep/v1ch5.htm)
- [Report of the Presidential Commission on the Space Shuttle Challenger Accident (1986), Vol. 1, Chapter VI](https://history.nasa.gov/rogersrep/v1ch6.htm)
- [Robison, W., Boisjoly, R., Hoeker, D., & Young, S. (2002). Representation and Misrepresentation: Tufte and the Morton Thiokol Engineers on the Challenger. Science and Engineering Ethics, 8, 59–81](https://people.rit.edu/wlrgsh/FINRobison.pdf)
- [Dalal, S. R., Fowlkes, E. B., & Hoadley, B. (1989). Risk Analysis of the Space Shuttle: Pre-Challenger Prediction of Failure. JASA, 84(408), 945–957](https://doi.org/10.1080/01621459.1989.10478858)
- [Kosara, R. (2011). Tufte and the truth about the Challenger. eagereyes](https://eagereyes.org/blog/2011/tufte-and-the-truth-about-the-challenger)
- [Snow's cholera map (Wikimedia Commons)](https://commons.wikimedia.org/wiki/File:Snow-cholera-map-1.jpg)
- [Clicked, Remembered, Understood Are Three Different Goals (this series)](/posts/design/2026-12-10-infographic-click-remember-understand-en)
- [Boxes, Lines and Arrows Are Not Decoration (this series)](/posts/design/2026-12-10-infographic-boxes-lines-arrows-en)
