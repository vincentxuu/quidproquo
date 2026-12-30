---
title: "How Much Should You Trust \"Research Shows\"? Kosara and Haroz on Why Visualization Studies Are Rarely Replicated"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, paper-reading, user-research]
lang: en
series:
  name: "Infographic Design"
  order: 3
tldr: "Visualization never had a replication crisis mainly because few people replicate its studies, which says nothing about whether the findings hold. When a design rule cites research, ask three questions: has anyone replicated it, who were the participants, and did it measure understanding or preference. If you cannot answer them, treat the rule as a hypothesis and test it with three to five readers and comprehension questions."
description: "A reading guide to Kosara and Haroz's 2018 BELIV position paper: six threats to the validity of visualization studies, three kinds of replication, preregistration and registered reports, what has changed since 2018 (the VIS 2024 open practices report, reVISit 2, a 2026 survey of 86 replication studies), and three questions for judging how far to trust a design rule."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-kosara-haroz-replication)

In 2014 a study got wide press coverage. Its finding: add a simple bar chart to a drug advertisement, and readers become more convinced the drug works. The authors' explanation was that charts make people think of "science". For anyone who makes infographics, that is a tempting conclusion. Three years later, two visualization researchers [replicated it four times](https://aviz.fr/blinded) on two crowdsourcing platforms, with 623 participants in total, and the effect did not come back: the version with a chart was no more persuasive, and sometimes less. What they did find was something else. The chart helped readers judge the drug's efficacy a little better, though the effect was small.

This kind of check is rare in visualization, because few people run replications. In 2018 Robert Kosara (then at Tableau Research) and Steve Haroz (then at Sorbonne Université in Paris) published a six-page position paper, "[Skipping the Replication Crisis in Visualization](https://kosara.net/papers/2018/Kosara-BELIV-2018.pdf)", at BELIV, the methods workshop of IEEE VIS. It lays out where the findings of visualization studies can go wrong and what to do about it.

Afterwards, when you read a sentence like "research shows that adding illustrations makes charts more memorable", you will know which three questions to ask and what to do when you cannot answer them.

## The claim: no crisis, because no one replicates

Psychology went through a "replication crisis" in the 2010s: when studies were repeated, many failed to show what the original claimed. Kosara and Haroz ask whether visualization research is in the same position. Their answer is in the introduction:

> There is no replication crisis in visualization, but that does not necessarily prove that our results are strong – we just rarely question them.

They go on to say that the lack of a crisis is more likely due to the fact that very few replications are attempted, let alone published.

Their diagnosis of the background: visualization grew mostly out of computer science and design, and it has valued applicability and aesthetics over falsifiability. Psychology is already adopting remedies (registering plans before running a study, sharing data and materials, large multi-lab collaborations), and visualization can learn them without first going through a crisis.

This is a position paper with no new data. Its material is existing replications plus the authors' experience as reviewers: each of them has had to "push hard" to get the rare submitted replication accepted.

## Six reasons a finding can be wrong

The core of the paper is six threats to validity, each with ways to spot and address it. In plain terms:

| Threat | What it means | Example or warning sign in the paper | Remedy |
|---|---|---|---|
| Statistical fluke | The effect does not exist; the study hit significance by luck | The usual 5% cutoff means about one in 20 studies may report an effect that is not there | Replicate; publish replications that find nothing |
| Questionable research practices | Adding participants, excluding people, or switching tests after seeing the data until the statistical test passes (p below 0.05) | "Just significant" p-values; almost every paper finds that the authors' own new design is better | Preregistration: file the procedure and analysis in a timestamped place that cannot be edited later |
| Analysis problems | The wrong statistics | Repeated answers from the same person treated as independent observations, which inflates significance | Publish data and analysis scripts so others can rerun them |
| Study design flaws | The experiment does not test the question | The rule that readers compare the slopes of two lines in a line chart best when their average slope is near 45 degrees turned out to be an artifact of an experiment that only covered part of the range of angles | Test the same effect with a different experiment |
| Overgeneralized conclusions | Results from narrow conditions stated as a general rule | A user study comparing two complete products, with conclusions applied to other designs | Compare the complexity of the method with the reach of the claim |
| Misinterpreted results | The data are right, the explanation is wrong | Cleveland and McGill assumed people read pie charts by angle; later experiments showed area and arc length are possible cues, and angle is the least likely | Comment papers; a reader's own doubts |

Overgeneralization deserves a closer look, because it is where design advice most often goes wrong. The paper distinguishes two kinds of studies. A user study compares two complete designs. The result is directly usable, but the designs differ in many ways at once, so you cannot tell which difference produced the effect. A controlled experiment changes one variable at a time. It can explain why and generalize to other situations, but its stimuli are often far simpler than real charts. In the authors' words, user studies are "applicable and useful but rarely generalizable". When you meet a design recommendation, first ask which kind of study it came from, then whether the claim goes beyond what that kind of study can support.

## Three kinds of replication, each catching different errors

The paper sorts replications into three types. Each needs different materials and catches different problems:

- **Reanalysis**: run the original data through a different analysis. Needs the original data and analysis scripts. Catches analysis errors and tests alternative explanations.
- **Direct replication**: run the same experiment code again with new participants. Needs the original experiment code. Catches statistical flukes, and the new sample also tests whether the result was limited to the original population. The authors note that no replication is ever exact, since time and participants differ.
- **Conceptual replication**: design a new experiment that tests the same effect. Needs only a well-documented method in the original paper. Catches design flaws: when two different experiments show the same effect, the effect is much more likely to be real.

The paper's fullest example is a chain of studies on correlation in scatterplots. The row to watch is 2016: the same data, analyzed a different way, turned "one ranking" into "a few groups". The chain was still going in 2025:

| Year | Study | What it did |
|---|---|---|
| 2010 | Rensink and Baldridge | Found that people's precision in judging correlation in scatterplots could be modeled with Weber's law from psychophysics (the smallest noticeable difference scales with the baseline) |
| 2014 | [Harrison et al.](https://doi.org/10.1109/tvcg.2014.2346979) | Replicated and extended it to many chart types, ranking them with Weber's law |
| 2016 | [Kay and Heer](https://www.mjskay.com/papers/infovis2015-ranking-correlation.pdf) | Reanalyzed the same data and found Weber's law was not the best explanation; the charts fall into a few tiers, with no clear order within a tier |
| 2025 | [reVISit 2](https://arxiv.org/abs/2508.03876) | Replicated it again on a new platform with a preregistration; results for scatterplots and parallel coordinates matched 2014 |

This also shows why the paper keeps insisting on open data: Kay and Heer could reanalyze only because Harrison et al.'s data were available.

## The authors' remedies: register first, then make replications publishable

The second half of the paper is about making replication feasible. Three points stand out.

**Preregistration and registered reports.** Preregistration means filing your hypotheses, procedure, and analysis before collecting data, in a timestamped place you cannot edit later, such as the [Open Science Framework](https://osf.io) (OSF). A registered report goes further: the journal reviews the methods first and commits to publishing if they pass, whatever the results. Studies that "found nothing" then stop ending up in a file drawer.

**Give replications somewhere to be published.** Visualization prizes novelty, and pure replications are hard to get accepted. The simplest workaround the authors suggest is to make a replication the first step of a new study: replicate a known effect to show your tools work, then extend it. [Heer and Bostock 2010](https://vis.stanford.edu/files/2010-MTurk-CHI.pdf) did exactly that. They used online participants on Amazon Mechanical Turk to replicate Cleveland and McGill's classic experiments. The goal was to confirm that online studies give results close to lab studies; once confirmed, they added new experiments on area judgments.

**Share experiment materials.** Methods sections often leave out parameters that live only in the code. The authors argue that experiment code, materials, and data should be available as a matter of course, so replicators do not have to plead with the original authors.

The authors also note their own restraint: they know real examples of all six threats but deliberately avoided naming recent papers. The paper reads as a checklist; it names no paper as the culprit.

## Since 2018: more replication, still a minority

Eight years on, each of the paper's proposals has moved, though not far.

**The conference now says replications matter.** The IEEE VIS 2024 overall paper chairs cited this paper in an [official blog post](https://ieeevis.org/year/2024/blog/vis-2024-OPC-blog-replication) and gave reviewers explicit instructions for reviewing replication studies. A survey of HCI papers cited in the same post found that only 3% re-examined earlier results.

**Preregistration is still rare.** In the VIS 2024 [open practices report](https://ieeevis.org/year/2024/blog/vis-2024-openpractices-report), based on authors' self-reports, 8 of the 124 accepted full papers had preregistered their studies. The report calls this "a clear area where our community has room to improve". Preregistration is often misread as a straitjacket. A 2024 BELIV paper ([Besançon et al.](https://doi.org/10.31219/osf.io/n7ej3)) summarizing a VIS panel puts it as "a plan, not a prison": researchers can deviate from the plan, as long as the paper reports the deviations.

**More people replicate, and the tools have improved.** Bateman et al.'s 2010 "[Useful Junk?](https://doi.org/10.1145/1753326.1753716)" found that charts with illustrations were remembered better. A team at Northeastern University [replicated it four times](https://osf.io/dferj), and the result held only partly. The same team then built replications into graduate courses, and two courses [produced five replication studies](https://doi.org/10.31219/osf.io/h2qfn). reVISit 2, mentioned above, is an open-source framework for online user studies; its paper replicated three earlier studies with it, all preregistered on OSF.

**Fewer than half of replications fully agree.** A 2026 paper ([Liang, Marriott, and Purchase](https://arxiv.org/abs/2609.18181)) surveyed 86 replication studies in visualization: fewer than half reported results consistent with the original, and most of the rest were partly consistent. Most of the original studies had been replicated only once. A further descriptive difference: replications by independent teams reported inconsistent results far more often than those with an original author on the team. The authors warn against reading this causally, since topics and designs differ too. For readers, it adds one more question after "has anyone replicated it": who did.

So the paper's diagnosis largely still holds. Few of visualization's classic findings have been seriously replicated; in that survey, the most replicated original was Cleveland and McGill's 1984 graphical perception experiments.

## Why the paper is still worth reading

The paper is short and light on jargon. Its value is that it breaks "can I trust this study?" into questions you can check one at a time. Most design books cite research as "studies show", which leaves readers no way to weigh it. This paper gives you vocabulary: this is a fluke risk, this is overgeneralization, this might be a misinterpretation.

Its list of threats leans toward statistics and experimental design, because it was written for researchers. For people who make charts, two other things go wrong more often, and the paper mentions them only in passing: who the participants were, and what the experiment measured. In discussing direct replication, the paper notes that a new sample tests whether an effect is limited to one population; in discussing overgeneralization, it says conclusions should not reach beyond the experimental conditions. This series pulls those two points out and sets them beside "has anyone replicated it" as three questions.

## Three questions, applied to studies in this series

The series [overview](/posts/design/2026-12-10-infographic-design-series-intro-en) labels evidence in three ways. Anything labeled "Experiment" gets these three questions:

| Question | Why ask | Example you will meet in this series | If the answer is weak |
|---|---|---|---|
| Has anyone replicated it? Who? | A single study may be a fluke or an artifact of its procedure | Bateman 2010, "illustrated charts are more memorable": four replications by another team held only partly; in one, where participants answered an online form on their own, none of the differences in description or recall were significant | Write "one study found", not a rule |
| Who were the participants? | Online participants focus on a screen for a few seconds; real readers glance while scrolling | The memorability study used paid participants on an online platform, one second per chart; the flu vaccine trial enrolled real patients | Test it yourself with three to five target readers |
| Did it measure understanding or preference? | Liking, remembering, and understanding are measured separately and often disagree | In a Taiwanese experiment on GM crops, the animated infographic got the highest reading-experience ratings and the lowest comprehension scores | Apply it only to the goal it measured: a preference study does not show that readers understood |

The examples for the second and third questions are covered in the first article of the series, "[Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en)".

If a study does badly on the three questions, you need not throw it away. For perceptual tasks such as reading exact proportions, online participants give results close to lab studies, as Heer and Bostock's replication showed. An online sample counts for nothing against a study on its own; what matters is how far your readers and their task are from the experiment. A study that fails all three questions can still be a hypothesis worth trying, as long as you test it yourself.

If your readers do not read English, the second question has a follow-up: what language did the participants read? Almost always English. Reader experiments with Chinese titles and annotations, for example, are still rare, so applying English-language studies to charts in other languages is an inference, best checked with a few of your own readers.

## Something you can do tonight

Pick the design rule you use most, such as "illustrations make charts more memorable" or "use a single accent color for the key point". Trace it to the study it cites and write three lines in your notes:

1. Has anyone replicated it? Search the paper title plus "replication" or "revisited" and see whether another team has.
2. Who were the participants? Find the number and source in the methods section (students, an online platform, real users).
3. What was measured? Find the metric in the results: accuracy, recall, ratings, preference.

If you cannot write the three lines, test it yourself as the first article in the series suggests: write three questions with correct answers in advance, and ask five people who have not seen the chart to answer them.

## Self-check

**Scenario 1:** A design article says "research proves that charts with illustrations are remembered longer" and links to Bateman 2010. You are making a chart for a technical report, and readers need to read off correct numbers. Does the study support adding illustrations?

<details>
<summary>Suggested answer</summary>

Go through the questions. It has been replicated, but the result is unstable: the original had only 20 participants, and another team's four replications held only partly. The participants were university students paying full attention during the study, unlike readers glancing at a phone. It measured memory and preference; on comprehension, illustrated charts were only "no worse". Your goal is for readers to read correct numbers, which is the "understood" goal, and the study does not show that illustrations help with that. You can still add them, but check with comprehension questions, and do not cite this study as the reason.

</details>

**Scenario 2:** A white paper from a charting tool vendor says: "Our user study shows the new chart templates make comprehension 40% faster." Should you switch tools?

<details>
<summary>Suggested answer</summary>

Run the questions. There is no independent replication, and the vendor tested its own design, exactly the "the authors' new design is always better" pattern the paper warns about. The participants are unclear and may be the vendor's own users. "Comprehension speed" could mean time to answer questions or users' own ratings. And this is a comparison of two complete products, so even if it holds, you do not know which difference caused it. Treat it as a hypothesis: make one of your own charts in both tools, ask five people the same three questions, and compare accuracy and time.

</details>

## References

- Kosara, R., & Haroz, S. (2018). [Skipping the Replication Crisis in Visualization: Threats to Study Validity and How to Address Them](https://kosara.net/papers/2018/Kosara-BELIV-2018.pdf). *BELIV 2018* (IEEE VIS workshop), pp. 102–107.
- Dragicevic, P., & Jansen, Y. (2018). [Blinded with Science or Informed by Charts? A Replication Study](https://doi.org/10.1109/tvcg.2017.2744298). *IEEE TVCG*, 24(1). Materials and summary: [aviz.fr/blinded](https://aviz.fr/blinded)
- Harrison, L., Yang, F., Franconeri, S., & Chang, R. (2014). [Ranking Visualizations of Correlation Using Weber's Law](https://doi.org/10.1109/tvcg.2014.2346979). *IEEE TVCG*.
- Kay, M., & Heer, J. (2016). [Beyond Weber's Law: A Second Look at Ranking Visualizations of Correlation](https://www.mjskay.com/papers/infovis2015-ranking-correlation.pdf). *IEEE TVCG*, 22(1).
- Heer, J., & Bostock, M. (2010). [Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design](https://vis.stanford.edu/files/2010-MTurk-CHI.pdf). CHI.
- Cutler, Z., et al. (2025). [ReVISit 2: A Full Experiment Life Cycle User Study Framework](https://arxiv.org/abs/2508.03876). IEEE VIS 2025 (*IEEE TVCG*, 2026).
- VIS 2024 Overall Paper Chairs. (2024). [The Road to VIS 2024 – On Replication Studies](https://ieeevis.org/year/2024/blog/vis-2024-OPC-blog-replication). IEEE VIS blog.
- VIS Open Practices Committee. (2024). [VIS 2024 – State of Open Practices Report](https://ieeevis.org/year/2024/blog/vis-2024-openpractices-report). IEEE VIS blog.
- Besançon, L., Nosek, B. A., Haven, T., Meyer, M., Dunne, C., & Ghoniem, M. (2024). [Merits and Limits of Preregistration for Visualization Research](https://doi.org/10.31219/osf.io/n7ej3). *BELIV 2024*.
- Isenberg, T. (2024). [The State of Reproducibility Stamps for Visualization Research Papers](https://arxiv.org/abs/2408.03889). *BELIV 2024*. (About whether code reproduces a paper's results, a different level from replicating experiments with people.)
- Bateman, S., et al. (2010). [Useful Junk? The Effects of Visual Embellishment on Comprehension and Memorability of Charts](https://doi.org/10.1145/1753326.1753716). CHI.
- Syeda, U. H., et al. (2023). [More Useful Junk? Replicating the Effects of Visual Embellishment on Description and Recall of Charts](https://osf.io/dferj). OSF preprint.
- Syeda, U. H., et al. (2024). [Vis Repligogy: Towards a Culture of Facilitating Replication Studies in Visualization Pedagogy and Research](https://doi.org/10.31219/osf.io/h2qfn). EuroVis 2024 Education Papers.
- Liang, Y., Marriott, K., & Purchase, H. C. (2026). [Replication Studies: Not Just a Copy](https://arxiv.org/abs/2609.18181). arXiv:2609.18181.
- Open Science Framework: [osf.io](https://osf.io)
