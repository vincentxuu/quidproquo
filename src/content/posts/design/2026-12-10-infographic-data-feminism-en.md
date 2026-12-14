---
title: "Who Gets Drawn In and Who Gets Left Out: Data Feminism's Seven Principles, the God Trick, the Paradox of Exposure, and Three Versions of One Title"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, ethics, privacy, data-science]
lang: en
series:
  name: "Infographic Design"
  order: 70
tldr: "D'Ignazio and Klein's Data Feminism (2020) argues that data is never neutral: if a form offers only male and female, nonbinary people never appear on a chart, and counting people can also expose them to the institutions that harm them, which the authors call the paradox of exposure. The book's claim that emotional charts help people learn more has mostly not held up in later anthropographics experiments, but its three questions stand: whose data is this, who becomes visible, and who could be harmed. Before you publish a chart, name the groups that weren't counted in the caption, and write three versions of the title to find the one that doesn't frame the problem as a deficit of the disadvantaged group."
description: "A reading guide to Catherine D'Ignazio and Lauren Klein's open-access book Data Feminism (MIT Press, 2020): the seven principles, Haraway's god trick, two New York Times charts of the same jobs report, gender fields and the paradox of exposure, the Guardian's all-grey map, and three titles for one jail mental-health chart; checked against the anthropographics experiments of Boy 2017 and Morais 2021, Dhawka 2022's critique, Tacheva 2022's transnational feminist critique, and the authors' own 2024 paper Data Feminism for AI."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-data-feminism)

Every dot and bar on a chart comes from some box on some form. If the form offers only "male" and "female," nonbinary people never show up on any chart of gender statistics. As late as 2018 the United States still had no national system for tracking complications in pregnancy and childbirth, so a map of "childbirth complications by state" [could not be drawn](https://data-feminism.mitpress.mit.edu/pub/vi8obxh7). People who make charts usually pick a chart type as soon as the data arrives and rarely ask: who did this data leave out first? How many options the gender field on your sign-up form, user survey, or open-government download has, and whether it includes "prefer not to say," decides who any later chart can show.

[*Data Feminism*](https://data-feminism.mitpress.mit.edu/) is a 2020 book by Catherine D'Ignazio and Lauren F. Klein, published by MIT Press. The full text is free on its website under a CC BY 4.0 license. Both authors worked in software development before becoming professors. D'Ignazio spent fifteen years as a freelance software developer and experimental artist; Klein studies eighteenth-century American literature and was writing a history of data visualization at the time. The book's homepage states the reason plainly: data science is a form of power that can expose injustice and can also discriminate and surveil. So we have to ask: data science by whom, for whom, and with whose interests in mind?

The book covers data science as a whole, not just visualization. Three chapters bear most directly on charts: chapter 3 on emotion and how neutral-looking charts persuade, chapter 4 on counting and classification, and chapter 6 on context and titles. Later experiments and critics have also corrected a few of the book's claims. You should come away with a habit to run before making a chart: ask whose data it is, who becomes visible, and who could be harmed.

## What the authors set out to show

The book's [introduction](https://data-feminism.mitpress.mit.edu/pub/frfa9szd) defines data feminism as "a way of thinking about data, both their uses and their limits, that is informed by direct experience, by a commitment to action, and by intersectional feminist thought." Intersectionality is a term the legal scholar Kimberlé Crenshaw coined in the late 1980s. It means that the discrimination a Black woman faces can't be split into "racism" plus "sexism" and examined one piece at a time.

The authors state their core claim near the end of the introduction:

> Data feminism can help to remind us that before there are data, there are people... There are also, always, people who go uncounted—for better or for worse.

"For better" matters. The authors are not asking you to count everyone; all of chapter 4 deals with cases where being counted hurts people. They also stress that the book is not only about women or only about gender. It's about power: who gets to decide what data is collected, how it is classified, and how it is shown.

The introduction opens with a chart. In 1967 Christine Darden joined NASA's Langley Research Center as a data analyst. She noticed that men with math degrees were placed in engineering jobs where they could be promoted, while women with the same degrees were sent to the computing pool until they retired or quit. When she asked her division chief why, he said, "Nobody's ever complained. The women seem to be happy doing that." Later Gloria Champine of the Equal Opportunity Office turned statistics on gender and rank into a bar chart and showed it to the director, who was "shocked at the disparity," and Darden was promoted. The authors read it this way: Darden lived that disparity every day, but the institution didn't trust her experience; it trusted the bar chart. The chart had power, and it also showed whose word had to become data before anyone would believe it.

## The seven principles

Each of the seven chapters covers one principle. The names below are the book's own, and each links to the full chapter:

| Principle | What it means | The book's main example |
|---|---|---|
| [1 Examine power](https://data-feminism.mitpress.mit.edu/pub/vi8obxh7) | Start by looking at how power works: who does data science, who benefits, who is overlooked | Mimi Onuoha's *The Library of Missing Datasets*: a file cabinet with folders labeled things like "People excluded from public housing because of criminal records," all of them empty |
| [2 Challenge power](https://data-feminism.mitpress.mit.edu/pub/ei7cogfn) | Use data to challenge inequality | A 1971 map, made from data Detroit residents gathered themselves, of where commuters ran over Black children, set against the 1939 redlining map banks used to deny loans |
| [3 Elevate emotion and embodiment](https://data-feminism.mitpress.mit.edu/pub/5evfe9yd) | Treat emotion and bodily experience as knowledge too | Periscopic's animation of US gun deaths |
| [4 Rethink binaries and hierarchies](https://data-feminism.mitpress.mit.edu/pub/h1w0nbqp) | Question binaries and classification systems | The gender field on sign-up forms; airport body scanners |
| [5 Embrace pluralism](https://data-feminism.mitpress.mit.edu/pub/2wu7aft8) | Combine many perspectives, putting local and lived knowledge first | San Francisco's Anti-Eviction Mapping Project, where residents make eviction maps together |
| [6 Consider context](https://data-feminism.mitpress.mit.edu/pub/czq9dfs5) | Numbers don't speak for themselves | The gap between official campus sexual assault reports and anonymous surveys |
| [7 Make labor visible](https://data-feminism.mitpress.mit.edu/pub/0vgzaln4) | Show the work behind the data | The *Atlas of Caregiving*, a time log of caring for a family member |

Chapter 1 offers two ideas that explain why data leaves people out. One is sociologist Patricia Hill Collins's "matrix of domination," which says oppression operates at four levels at once: laws and policies, their administration, culture and media, and everyday interpersonal experience. The other is the authors' own term, privilege hazard: data teams mostly come from dominant groups, and harms they have never experienced are harms they don't think to prevent. In the authors' words, "This is not usually intentional; it comes from the ignorance of being on top." Put plainly, people at the top don't see what people below them deal with every day.

Chapter 2's two Detroit maps make the best entry point. Both use an aerial view, a legend, and shaded areas; the cartographic technique is nearly the same. The 1939 map, made by the Detroit Board of Commerce with the Federal Home Loan Bank Board, shaded Black neighborhoods red to mark them as "high risk" for loans. The 1971 map was made by local Black young adults led by organizer Gwendolyn Warren, with black dots marking where children had been killed. On one street corner six children died in six months, and the dots blot out the whole block. Same technique; what differs is who made the map, for whom, and where the data came from. The police didn't publish these records; Warren got them through political contacts.

## Chapter 3: Charts that look neutral still persuade

### The god trick

The feminist philosopher Donna Haraway described data visualization as "the god trick of seeing everything from nowhere." Picture an unsigned city map seen from directly above, with clean lines. Readers feel they are seeing an objective whole and forget that someone decided what to draw and what to leave out. That is the trick. The authors argue that this place is really a "partial perspective," usually the perspective of the dominant group, presented as neutral.

Their example is two charts the [New York Times](https://data-feminism.mitpress.mit.edu/pub/5evfe9yd) made from the same September 2012 jobs report. One takes the view of the Democrats, then in power: its title stresses that unemployment had fallen well below its recent peak, and it adds a thick downward arrow. The other takes the Republican view: an area chart with a reference line, titled "The rate was above 8 percent for 43 months." Both use standard chart types and no decoration. Both are factual, and they reach opposite conclusions. In Tufte's terms they have a high data-ink ratio: almost all the ink on the chart goes to drawing data (see "[Make the Point Pop Out](/posts/design/2026-12-10-infographic-focus-over-declutter-en)"). The journalist Jonathan Stray put it this way: "The constraints of truth leave a very wide space for interpretation." In other words, as long as the numbers are right, there are still many stories you can tell.

The book also summarizes research by Helen Kennedy and colleagues: four conventions make people perceive a chart as objective. They are a two-dimensional viewpoint, a clean layout, geometric shapes and lines, and a data source at the bottom. These are exactly what most charting guides recommend. The authors' point is that charts following those rules persuade just as much; readers just can't see it.

### Emotion isn't noise

Chapter 3 compares two charts of gun deaths. The Washington Post's is a bar chart of "active shooter" incidents by year; without the caption, the authors say, you couldn't tell whether it counted gun deaths, haystacks in Kansas, or exports from Malaysia. Periscopic's animation draws one arc for each person killed by a gun in the US in 2013. An orange line rises from birth and turns white and drops at the age the person was killed, labeled with their name and age. A grey line then continues to the age they "could have lived to." The arcs multiply and speed up until they stop at 11,419.

The authors use this chart to push back on Tufte's data-ink tradition. Treating every bit of ink that doesn't draw data as clutter to delete amounts to treating emotion as the enemy of reason. And "women are more emotional" is one of the most persistent gender stereotypes there is. Their conclusion is that Periscopic's visuals are actually minimal: emotion and minimalism can coexist.

### An overview can protect people

The chapter's last section is titled "Don't Never Do a God Trick," and the authors walk their argument partway back: there is no "never" in design, and context is what matters. Their example is cartographer Margaret Pearce's *Coming Home to Indigenous Place Names in Canada*. She spent fifteen months collecting place names from Indigenous communities and deliberately gave the map the same paper size, fold, scale, and projection as the official Canadian map. The same air of authority carries a different set of names. At a scale of 1:5,000,000, readers learn roughly where a place is but can't pinpoint it, because communities didn't want outsiders to find those sites. Each time someone wants to reproduce part of the map, Pearce goes back to the communities to ask permission. Here the view from above protects people.

## Chapter 4: Being counted helps, and it can also endanger

### Two boxes on a form

Chapter 4 takes its title from the geographer Joni Seager: "What gets counted counts." It opens with Maria Munir, a British college student who has to choose male or female every time they sign up for a website. Munir puts it bluntly: "If you refuse to register non-binary people like me with birth certificates, and exclude us in everything from creating bank accounts to signing up for mailing lists, you do not have the right to turn around and say that there are not enough of us to warrant change."

In 2014 Facebook expanded its gender options to more than fifty, and in 2015 it switched to a free-text field. Research by information scholar Rena Bivens found that underneath, the system still sorted everyone into male or female, because that's how paying advertisers wanted to target. Users could change the gender their friends saw, but not the one Facebook sold to advertisers. The authors use this to show that the platform, not the people being classified, decides the categories.

### The paradox of exposure

So is the fix just to add more boxes? The authors' answer is "not necessarily." They cite a two-question gender survey designed by Public Health England. The first asks how you identify your gender, with the options woman, man, nonbinary, in another way, and prefer not to say. The second asks whether this is the gender you were assigned at birth, again with an option not to answer. The authors call it current best practice, then add a warning: being counted also means being seen, and being seen by an institution that punishes you can be more dangerous than staying invisible. Even within large datasets, small groups can be identified.

They call this the paradox of exposure: the people who stand to gain the most from being counted are also the ones most endangered by being counted. Their example is the citizenship question once proposed for the 2020 US census. Undocumented immigrants, afraid of deportation, would skip the form; their communities would be undercounted and receive fewer voting districts and less federal money. The series post "[When Public Information Becomes Identification](/posts/design/2026-12-10-infographic-korea-routes-health-code-en)" covers South Korea's COVID route disclosures, the same paradox playing out in pandemic notices.

The options the authors list are therefore wide: not collecting whether someone is trans, making gender optional, not collecting gender at all, or even keeping the binary. One example they cite is FollowBias, which infers gender from names and deliberately outputs only male or female. That seems to contradict the critique of binaries, but here it protects people: if the tool labeled someone "trans" or "nonbinary," it would be making their gender identity public without their consent. The point is to work out first who gains from that box and who could be harmed by it.

### What chart makers can do

The authors also admit that chart makers usually don't control how data is collected; what arrives is mostly already split into men and women. They give two examples of "hacking" from inside existing data.

For International Women's Day in 2018, the British *Telegraph* ran a feature, "Born Equal. Treated Unequally," that skipped pink and blue in favor of the purple and green of the early twentieth-century Votes for Women campaign. Women got purple because purple has stronger contrast against white, which brought women back into focus in charts where men outnumbered them. The authors think the team could have gone further: say in the text or a caption that gender isn't binary and that the data has no nonbinary people.

The *Guardian*'s 2018 interactive "Does the New Congress Reflect You?" took that step. Readers choose their own gender, ethnicity, and age, and the map lights up the members of Congress who match. Choose "trans or nonbinary," and the whole map stays grey with the line "0 people in Congress are like you." The authors' verdict: the absence of data becomes a takeaway in itself.

## Chapter 6: The numbers don't speak for themselves

Two examples from this chapter are the most useful for chart makers.

The first concerns campus sexual assault reports. The US Clery Act requires colleges to publish on-campus crime statistics. In D'Ignazio's data journalism class at Emerson College, three students noticed something odd: Boston University, a large urban school, reported strikingly few cases. They compared the numbers with the school's own anonymous survey. In [BU's 2015 survey](https://data-feminism.mitpress.mit.edu/pub/czq9dfs5), nearly one in five respondents reported some form of sexual harassment or assault during their time at BU. The school's official report for 2014 came to about one case per 2,500 students.

The two figures can't simply be divided. The survey includes harassment, covers a student's whole time at school, and only about a fifth of students responded; the official figure counts formally reported assaults in a single year. The book's caption admits both datasets have quality problems. The students' point isn't the exact ratio: the better a school supports survivors, the smaller the gap between the two numbers should be. They also found that schools with higher reported numbers were often the ones putting more resources into supporting survivors. Ranking schools by their reported numbers would reward the ones that underreport.

The second is the authors' own demonstration of three titles. The data come from a study of New York City jails: white people were more likely to get a mental health diagnosis, while Black and Latinx people were more likely to be put in solitary confinement.

1. **"Mental Health in Jail"**: looks neutral, but hides the study's main finding, which is that diagnosis numbers can't be trusted because of racial discrimination. The chart also calls the people "inmates," a word the authors consider dehumanizing.
2. **"Racism in Jail: People of Color Less Likely to Get Mental Health Diagnosis"**: names racism, but its subtitle describes what people of color lack. The authors call this a deficit narrative. It also implies that race is something only people of color have.
3. **"Racism in Jail: White People Get More Mental Health Services"**: the same four numbers, with the subject switched to the group receiving the unfair advantage.

The bars are identical in all three versions; only the title and subtitle change. The series post "[Should a Chart Title State the Conclusion?](/posts/design/2026-12-10-infographic-conclusion-titles-en)" shows that readers remember what the title tells them. Chapter 6 adds that whom you make the subject of the sentence is also a choice.

## How the authors applied their principles to the book

The book does something unusual: the authors apply their principles to themselves. The introduction states their position directly, "two straight, white women based in the United States, with four advanced degrees and five kids between us," and acknowledges that some forms of oppression, racism for example, are ones they haven't lived and can only speak about by educating themselves. An appendix, "Our Values and Our Metrics for Holding Ourselves Accountable," sets target proportions for the people and projects they cite by race, gender, and region. A research assistant, Isabel Carter, audited the book's citations at two stages. They published only the aggregated results and kept the disaggregated data private, for the same reason chapter 4 gives: counting wrong can hurt people. The draft was also posted online for open peer review.

This answers chapter 3's argument: instead of pretending to stand nowhere, say where you stand.

## What later research corrected

### "Emotion helps people learn more": the experiments came out weaker than the book suggests

Chapter 3 makes a strong claim: scientific researchers "are now proving by experiment" what designers and artists already knew, that activating emotion, using the body, and creating novel presentation forms help people grasp data-driven arguments and remember them more fully. The main text doesn't say which experiments.

The most commonly cited studies are two memory studies. In "[Are Embellished Charts More Memorable?](/posts/design/2026-12-10-infographic-bateman-useful-junk-en)," Bateman 2010 found that illustrated charts were remembered better two to three weeks later, but in four replications in 2023 the long-term memory advantage disappeared in the online-form version. "[What Makes a Chart Memorable](/posts/design/2026-12-10-infographic-borkin-memorability-en)" covers Borkin's work and its reminder that remembering is not understanding.

The approach closest to Periscopic's, drawing each data point as a person, is what researchers call anthropographics (see also "[Illustration, Metaphor and Hero Images](/posts/design/2026-12-10-infographic-illustration-metaphor-en)"). Boy and colleagues presented [seven experiments](http://visualizingrights.org/pdf/showing-people-behind-data.pdf) at CHI 2017 that used stories about the humanitarian crisis in Syria to compare anthropographics with standard charts such as pie charts, measuring empathy and how readers split a donation. The authors expected the anthropographics to win. Instead they wrote: "Contrary to our expectations, we consistently find that anthropomorphized data graphics and standard charts have very similar effects on empathy and prosocial behavior." Morais and colleagues tested again in 2021 with large samples and a richer anthropographic, and found [an effect that was "at best, small"](https://anthropographics.github.io/), so small that it takes very large samples to detect.

So for the idea that "emotional charts make readers care more," current experiments show only a small effect or none. Periscopic's chart may well have moved many people, but the book mentions no reader test comparing it with a bar chart.

### Drawing people as people can also go wrong

A [paper](https://arxiv.org/abs/2210.02660) by Dhawka, He, and Willett in 2022 extends the book's critique from another direction. Looking at anthropographics about marginalized groups, they found three problems. First, human-shaped icons depict marginalized groups as identical figures. Second, marginalization becomes a criterion for choosing topics, so these groups appear only as people who suffer. Third, the data's background is not explained well enough. They also note that few of the designers and journalists who make these charts come from the groups being drawn. That is chapter 1's privilege hazard, showing up in a kind of chart meant to build empathy.

### The jittering needle

Chapter 3 also praises the New York Times's jittering election-night needle from 2016, saying it exhibited current best practice for communicating uncertainty. Readers called it irresponsible; the authors say this "probably had less to do with the ethics of the visualization and more to do with the outcome of the election." That second part is the authors' judgment, and the book offers no reader data for it. The animation with experimental support is a different one: HOPs, covered in the series post "[Drawing Probability as Something You Can Count](/posts/design/2026-12-10-infographic-countable-probability-en)," show one possible outcome at a time, and readers using them answered more accurately on questions comparing two values. Animation can help readers feel uncertainty, but "makes people anxious" and "helps people read it correctly" need to be tested separately.

### Three critiques, each changing one reporting habit

- **A US-centered lens**: Zhasmina Tacheva's 2022 [commentary](https://journals.sagepub.com/doi/full/10.1177/20539517221112901) argues that the seven principles reflect a Western view, and that oppression keeps changing shape faster than fixed rules can follow. When you build a report, don't copy the book's race and gender categories wholesale; ask who decides the categories in your data and who is most likely to be missed.
- **The book won't convince skeptics**: Elizabeth Garbee's [review](https://issues.org/doing-the-work-data-feminism-review/) asks who the book is really for. To persuade a manager or client, lay out a concrete gap the way Darden's bar chart did, rather than citing principles.
- **Emotion framed as a "female" way of knowing**: one [reviewer](https://www.memria.org/blog/book-review-data-feminism-by-catherine-d-ignazio-and-lauren-f-klein) found chapter 3 read like a stereotype in new packaging. Using names and personal stories to make a chart move people is one option; whether to use it depends on what judgment your readers need to make.

### The authors' own update

In 2024 Klein and D'Ignazio presented "[Data Feminism for AI](https://arxiv.org/abs/2405.01286)" at FAccT, applying the seven principles to AI research and proposing two possible new principles: environmental impact and consent. The second picks up chapter 4's discussion of refusing to be counted: did the people behind the social media posts, family photos, and original work in training data agree to have them included? They also note that since the US overturned the constitutional right to abortion, personal data has become a legal weapon against people seeking abortions. "Who could be harmed" is a more concrete question now than when the book came out in 2020.

## Is the book still worth reading?

Yes, if you know what kind of book it is. It's an argument with case studies, not an experimental report. Look in it for evidence that emotional charts work better and you'll come up empty; look in it for the questions to ask before making a chart and few books do it better. The full text is free, and the website also has Spanish and Persian translations. If you only want the parts about charts, read chapters 3, 4, and 6 plus the list of seven principles in the introduction.

The book's examples also go out of date. Periscopic, the studio behind the gun-deaths animation, closed in 2025; see "[The Disappearing Graphics Teams (2021–2026)](/posts/design/2026-12-10-infographic-disappearing-graphics-teams-en)." Before you show colleagues a project from the book, check that the link and the work are still there.

## Push the question back to before the data arrives

Most charting advice starts from the reader: should the chart be remembered or understood, and which rules have experiments behind them? All of that assumes the data is already there. This book asks an earlier question: whom did the data leave out before it arrived? Most of its principles are author claims, and the few that have been tested came out weaker than the book suggests; but the three questions below are a pre-chart checklist and need no experimental backing.

## Three questions before you make a chart

Boil the book down to three questions and ask them before choosing a chart type:

1. **Whose data is this?** Write down who collected it, for what purpose, and what options each category field offered. Look at the original form: who had no box to check? Who had a box but a reason not to check it?
2. **Who becomes visible?** Groups with no data should show up as grey on the chart or get a line in the caption, such as "This data records only two genders," instead of quietly disappearing. Conversely, when a group has only a handful of people, think about whether publishing could break their privacy and identify them; the "try to re-identify someone yourself" check from the Korea post applies directly.
3. **Who could be harmed?** Write three titles: one neutral, one that names the problem, and one that makes the advantaged group the subject. See which one doesn't frame the problem as a deficit of the disadvantaged group, Finally, cover the title and look only at the chart: do the bars, axes, and caption support what the title says? When all three versions share the same chart, first drop any title that claims more than the data shows, such as calling a correlation a cause. Among the rest, pick the one that makes the advantaged group the subject without going beyond the data.

Something you can do tonight: open the most recent chart you made about people, such as a user breakdown, staff composition, or complaint categories. Go back to the original form or database fields and count how many options the gender, age, and region fields have, and whether "prefer not to say" is one of them. Add a line under the chart: "Not counted in this data: ___." Fill it in if you can. If you can't, you don't yet know whom the data excluded; tomorrow, ask the people who collected it.

## References

- D'Ignazio, C., & Klein, L. F. (2020). [*Data Feminism*](https://data-feminism.mitpress.mit.edu/). MIT Press (open-access edition, CC BY 4.0)
  - [Introduction: Why Data Science Needs Feminism](https://data-feminism.mitpress.mit.edu/pub/frfa9szd)
  - [1. The Power Chapter](https://data-feminism.mitpress.mit.edu/pub/vi8obxh7)
  - [2. Collect, Analyze, Imagine, Teach](https://data-feminism.mitpress.mit.edu/pub/ei7cogfn)
  - [3. On Rational, Scientific, Objective Viewpoints from Mythical, Imaginary, Impossible Standpoints](https://data-feminism.mitpress.mit.edu/pub/5evfe9yd)
  - [4. "What Gets Counted Counts"](https://data-feminism.mitpress.mit.edu/pub/h1w0nbqp)
  - [5. Unicorns, Janitors, Ninjas, Wizards, and Rock Stars](https://data-feminism.mitpress.mit.edu/pub/2wu7aft8)
  - [6. The Numbers Don't Speak for Themselves](https://data-feminism.mitpress.mit.edu/pub/czq9dfs5)
  - [7. Show Your Work](https://data-feminism.mitpress.mit.edu/pub/0vgzaln4)
  - [Conclusion: Now Let's Multiply](https://data-feminism.mitpress.mit.edu/pub/a1ao95xs)
- Boy, J., Pandey, A. V., Emerson, J., Satterthwaite, M., Nov, O., & Bertini, E. (2017). [Showing People Behind Data: Does Anthropomorphizing Visualizations Elicit More Empathy for Human Rights Data?](http://visualizingrights.org/pdf/showing-people-behind-data.pdf) CHI 2017
- Morais, L., Jansen, Y., Andrade, N., & Dragicevic, P. (2021). [Can Anthropographics Promote Prosociality? A Review and Large-Sample Study](https://anthropographics.github.io/) (authors' companion site with abstract, preregistrations, and analyses). CHI 2021
- Dhawka, P., He, H. A., & Willett, W. (2022). [Representing Marginalized Populations: Challenges in Anthropographics](https://arxiv.org/abs/2210.02660) (arXiv:2210.02660). IEEE VIS 2022 Workshop on Visualization for Social Good
- Tacheva, Z. (2022). [Taking a critical look at the critical turn in data science: From "data feminism" to transnational feminist data science](https://journals.sagepub.com/doi/full/10.1177/20539517221112901). *Big Data & Society*
- Garbee, E. (2020). [Doing the Work](https://issues.org/doing-the-work-data-feminism-review/) (review). *Issues in Science and Technology*
- Memria. (2024). [Book Review: Data Feminism by Catherine D'Ignazio and Lauren F. Klein](https://www.memria.org/blog/book-review-data-feminism-by-catherine-d-ignazio-and-lauren-f-klein)
- Klein, L. F., & D'Ignazio, C. (2024). [Data Feminism for AI](https://arxiv.org/abs/2405.01286) (arXiv:2405.01286). FAccT 2024
- In this series: "[When Public Information Becomes Identification](/posts/design/2026-12-10-infographic-korea-routes-health-code-en)," "[Should a Chart Title State the Conclusion?](/posts/design/2026-12-10-infographic-conclusion-titles-en)," "[Are Embellished Charts More Memorable?](/posts/design/2026-12-10-infographic-bateman-useful-junk-en)," "[What Makes a Chart Memorable](/posts/design/2026-12-10-infographic-borkin-memorability-en)," "[Drawing Probability as Something You Can Count](/posts/design/2026-12-10-infographic-countable-probability-en)," "[The Disappearing Graphics Teams (2021–2026)](/posts/design/2026-12-10-infographic-disappearing-graphics-teams-en)," "[Make the Point Pop Out](/posts/design/2026-12-10-infographic-focus-over-declutter-en)"
