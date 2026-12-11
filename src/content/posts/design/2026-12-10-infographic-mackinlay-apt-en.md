---
title: "Turning Chart-Choice Criteria into Code: Mackinlay's 1986 APT, Expressiveness, Effectiveness, and a Ranking Nobody Verified"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, paper-reading, agent-skills, automation]
lang: en
series:
  name: "Infographic Design"
  order: 102
tldr: "APT chose charts with two criteria. Expressiveness (a chart must encode all the facts in the data and only those facts) can be checked with logic. Effectiveness rests on a perceptual ranking whose ordinal and nominal columns the author himself said were never empirically verified. That ranking flowed into Tableau Show Me, Voyager, and Draco; a 2021 retest found it did not hold when people reproduced charts from memory. Before putting a rule into a skill, label it as derivable by logic, backed by experiment, or the author's conjecture."
description: "A reading guide to Jock Mackinlay's 1986 APT paper: charts as sentences of graphical languages, the expressiveness and effectiveness criteria, the composition algebra and its 200-rule implementation, the channel ranking the author admitted was unverified, and how Show Me, Voyager, and Draco reused it and McColeman 2021 retested it."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-mackinlay-apt)

In 1986, Jock Mackinlay, then a PhD student at Stanford, published "[Automating the Design of Graphical Presentations of Relational Information](https://iihm.imag.fr/blanch/teaching/infovis/readings/1986-Mackinlay-Automating_Graphical_Presentations_Design.pdf)" in *ACM Transactions on Graphics*. He built a program called APT (A Presentation Tool). You gave it a data table and told it which fields mattered most; it decided on its own whether to draw a scatter plot, a bar chart, or a network diagram, and then drew it. Earlier systems could pick among a pie, bar, or line chart, but their rules were wired into the rendering code. APT pulled the criteria for choosing a chart out into separate, editable rules, and used them to compose many kinds of charts.

Anyone asking AI to make charts today is doing the same thing: writing design judgment into prompts, skills, or lint rules. APT is where the road to chart-design automation starts, and its author was unusually candid. He kept apart the rules that follow from logic, the ones backed by experiments, and the ones he conjectured and never tested. Over the next forty years, that separation faded with each reuse.

APT's criteria were later reused by Tableau and by a University of Washington recommender, and in 2021 its ranking was retested. Once you have followed that story, you will be able to take a set of chart-choice rules, label each one "derivable by logic / backed by experiment / author's conjecture," and decide which ones can become hard checks.

## What the paper set out to solve

The situation Mackinlay describes in his introduction looks familiar. Application developers had to anticipate how every kind of data should be drawn, and they had to be graphic design experts for the result to be readable. His answer was a "presentation tool": the application hands over the data, and the tool takes responsibility for how it is drawn.

He named two open problems:

1. Design criteria had to be written in a form a program could use.
2. The tool had to generate enough variety of designs to handle many kinds of input.

He estimated the size of the second problem. Take just two binary relations, such as "each car's price" and "each car's mileage." The combinations of field types, functional dependencies, and shared fields already give [over 17,000](https://iihm.imag.fr/blanch/teaching/infovis/readings/1986-Mackinlay-Automating_Graphical_Presentations_Design.pdf) possible inputs. A precomputed list of "which data gets which chart" could never be finished.

The paper's founding assumption appears in Section 4: "graphical presentations are sentences of graphical languages." A chart is a sentence in a graphical language, with syntax and semantics like a programming language. Once "bar chart" is defined as a language, you can ask two questions. First, can this language say what the data says? Second, among the languages that can, which one do readers read most accurately? The first is expressiveness; the second is effectiveness.

## Expressiveness: all the facts, and only the facts

The definition of expressiveness has two conditions. A set of facts is expressible in a graphical language if the language contains a sentence that:

> (1) encodes all the facts in the set,
> (2) encodes only the facts in the set.

The first condition is intuitive: whatever is in the data, the chart has to be able to show. Mackinlay illustrates it with a small theorem. If one car maps to several prices (a one-to-many relation), you cannot draw it using only "position on one axis." The convention in this language is one mark per car, with the mark's position on the axis giving the price; a car with two prices would need its one mark to sit at two places on the same axis. Mackinlay also notes that if you instead draw one mark per car-and-price pair, the theorem no longer holds, but that convention is less common because readers naturally assume each mark stands for one car.

The second condition is easier to overlook: a chart must not say things the data does not. His example is the country of origin of 1979 car models. Draw the countries (USA, Japan, Germany, France, Sweden) as horizontal bars, and the bars have different lengths, so readers naturally read an order into them, "as if the USA cars were longer or better." Countries have no order. So a bar chart is not expressive for this data; a plot chart that draws points without lengths is the right choice. In the paper's words: "Expressing additional information is potentially dangerous because it may not be correct."

This half of the rules has one distinctive feature: **it needs no reader experiments**. Once you define "bar length encodes an ordering," you can prove by logic that "nominal data must not be drawn with length." Mackinlay tabulated which data types each primitive graphical language can express. For example, single-axis position can only express a function from one value to one value, and size and saturation should not encode nominal data because they "will probably be perceived to be ordered."

## Effectiveness: a ranking built on conjecture

Usually more than one chart can express the same data. Price and mileage can go on an ordinary scatter plot, or mileage can stay on the horizontal axis while price is shown by the area of each dot. Which is better?

Mackinlay first narrows "better" to one thing: whether readers can read the chart accurately. Speed, visual impact, and production cost are set aside, and he states that handling multiple, possibly conflicting criteria "is beyond the scope of this research."

Then comes the key passage of the paper (Section 6):

> there does not yet exist an empirically verified theory of human perceptual capabilities that can be used to prove theorems about the effectiveness of graphical languages. Therefore, one must conjecture a theory of effectiveness …

With no experimentally verified perceptual theory to prove which charts work better, he had to conjecture one. At its core is Cleveland and McGill's 1984 ranking: position is most accurate, followed by length, angle and slope, area, volume, and finally color and density. How that ranking was measured and later revised is covered in the series post [How "Position Beats Angle" Was Measured](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock-en). Mackinlay describes it with restraint, too: Cleveland and McGill have "some" experimental evidence supporting the "basic properties" of the ranking.

The catch is that Cleveland and McGill only dealt with quantitative data. APT also had to draw ordinal data (great, OK, terrible) and nominal data (country). Color sits at the bottom of the quantitative ranking, yet it works very well for telling categories apart. So Mackinlay extended the ranking into three columns:

| Quantitative | Ordinal | Nominal |
|---|---|---|
| Position | Position | Position |
| Length | Density | Color hue |
| Angle | Color saturation | Texture |
| Slope | Color hue | Connection |
| Area | Texture | Containment |
| Volume | Connection | Density |
| Density | Containment | Color saturation |
| Color saturation | Length | Shape |
| Color hue | Angle | Length |
| (texture, connection, containment, shape not applicable) | Slope | Angle |
| | Area | Slope |
| | Volume | Area |
| | (shape not applicable) | Volume |

Source: Mackinlay (1986), Figure 15, listed top to bottom as in the original; higher is more accurate. Hue is the kind of color (red, yellow, blue); saturation is how vivid or grayish a single color is; density is how dark the fill is.

The extension drew on existing psychophysical results plus his own analysis of each perceptual task. Take area. Used for quantities, a small misjudgment only causes a small error, so it ranks in the middle. Used for an order such as Monday through Wednesday, the steps must be large enough not to be confused. Used for bird species, readers tend to read size as an order, so it ranks low.

Then comes the sentence:

> Although this extension was developed using existing psychophysical results and various analyses of the different perceptual tasks, it has not been empirically verified.

The two right-hand columns, by the author's own account, were never tested.

The ranking can only compare charts that use different perceptual tasks. If two candidates use the same tasks, for example two scatter plots that both use position plus dot area and differ only in whether weight gets area and price gets position or the other way round, the ranking cannot tell them apart. Mackinlay added a principle: "Encode more important information more effectively." More important fields get more accurate channels (position, length, color: the visual properties that carry data). That is why APT's input is an ordered list of fields, and the first ones get position.

## Composition: building charts from Bertin's vocabulary

Two criteria still need something to filter. Instead of a list of chart types, Mackinlay borrowed the vocabulary of the French cartographer Jacques Bertin's *[Semiology of Graphics](https://www.esri.com/en-us/esri-press/browse/semiology-of-graphics-diagrams-networks-maps)*. Charts are made of marks (points, lines, areas) that encode data through their position and their "retinal properties." Retinal properties are color, shape, size, saturation, texture, and orientation: the eye picks them up regardless of where a mark sits.

He split these techniques into families of primitive graphical languages: single-axis position, two-axis position (bar, line, and plot charts), retinal properties, maps, and connection diagrams (trees, networks). Then he defined three ways to compose them:

- **Same two axes: overlay them.** Ozone readings for two cities over the same month go on one scatter plot.
- **One shared axis: align them side by side.** A price bar chart and a mileage bar chart share the "car" axis and sit next to each other.
- **Marks represent the same things: merge them.** One set of points uses position for one field and color for another.

The idea came from a class schedule. He saw a diagram that used links for prerequisites between computer science courses and vertical position for the quarter each course was offered: two techniques that rarely appear together, combined in one picture. That suggested many charts could be seen as compositions of a few primitive languages. The three operators also differ in effectiveness. Merging marks is best because the number of objects does not grow; side-by-side alignment is worst because readers have to look back and forth between two charts.

## How APT actually ran

APT ran on a Symbolics LISP Machine. The design component was about 200 logic rules; the rendering component was about 60 pages of LISP. The algorithm had three steps:

1. **Partition**: split the fields into groups, each of which at least one primitive language can express. Important fields are partitioned first.
2. **Select**: for each group, filter candidate languages with the expressiveness criteria, then order them with the effectiveness ranking.
3. **Compose**: try the three composition operators to join the groups; if that fails, backtrack and take the next-best choice.

A design typically took 1 to 2 minutes. The paper shows its bar-chart rule. The expressiveness condition: the independent variable must be non-numeric and the dependent one numeric. The effectiveness condition: fewer than 20 bars, because "too many bars make the presentation difficult to read." The paper gives only that reason and no experiment, so by the scheme at the end of this guide the rule counts as the author's conjecture.

APT also took the output device into account. With color available, the four car fields became one scatter plot: price and mileage by position, repair record by color, weight by size. On a monochrome device the repair record had no color to use. Saturation was rejected by its effectiveness condition because five levels of gray blend together, and size was already taken by weight. APT fell back to four aligned bar charts.

The paper contains no user study. APT's charts are printed as a demonstration that the method works; whether they read better than charts people would pick was never measured. In closing, the author notes that presentation graphics and human perception are "not yet well understood," which is why he chose logic rules that are easy to change as understanding improves.

## Where the ranking went over forty years

### Tableau's Show Me: a ranking from design books, an evaluation from usage logs

Mackinlay later moved to Tableau. In 2007 he, Pat Hanrahan, and Chris Stolte published "[Show Me: Automatic Presentation for Visual Analysis](https://www.tableau.com/research/publications/show-me-automatic-presentation-visual-analysis)," describing Tableau's automatic chart choice. VizQL, the visual query language behind Tableau, is based on Bertin and on the algebra used in APT.

Show Me broke APT's idea into defaults: pick a mark type from field types (a date means a line), add one field with a click, and suggest one of 14 chart types. Which chart becomes the default depends on a ranking. The paper says that ranking was "crafted" to embody best practices from the books of Bertin, Stephen Few, and Tufte, not from experiments.

The evaluation is worth a look as well. Tableau collected almost a year of interface logs from about 10 skilled users; there was no reader experiment. Users changed the automatically chosen mark type 6.8% of the time, so it was mostly right. But the add-a-field command was barely used, and the Show Me button was used far less than dragging fields by hand. The authors' own conclusion is practical: "Predictability is likely to be a general problem." Skilled users want to predict the result, and automatic chart choice cannot give them that.

The paper also names what APT left out: designing an effective chart requires knowing the reader's task, which "is almost always inaccessible inside the user's head." Show Me's answer was not to guess the task and to let users switch charts themselves. Today's [Tableau help page](https://help.tableau.com/current/pro/desktop/en-us/buildauto_showme.htm) describes the same approach: select fields, and Show Me outlines the suggested chart type in orange.

### Voyager and Draco: the ranking moves into recommenders

Jeffrey Heer's group at the University of Washington (with Mackinlay as a coauthor) built the recommender [Voyager](https://idl.cs.washington.edu/files/2015-Voyager-InfoVis.pdf) in 2015; it received the [IEEE VIS 10-year Test-of-Time Award](https://ieeevis.org/year/2026/info/history/test-of-time-awards/) in 2025. Its recommendation engine "applies prior work by Cleveland and Mackinlay" to rank each channel's effectiveness by data type.

[Draco](https://idl.cs.washington.edu/files/2019-Draco-InfoVis.pdf) (2018, an [IEEE VIS Best Paper](https://ieeevis.org/year/2026/info/history/best-paper-awards/)) rewrote design knowledge as constraints and handed them to a solver to find the best chart. Its first demonstration re-implements APT's ranking. The way it describes APT: the ranking is "informed by human-subjects studies." The original line that the two right-hand columns were never tested is no longer visible.

Draco also went a step further: it can learn weights from experimental data. Trained on perception data from Kim and Heer and from Saket and colleagues, it picked better charts than hand-tuned weights within the design space those experiments covered. Outside that space it has nothing to learn from. [Draco 2](https://arxiv.org/abs/2308.14247) (2023) compared the old and new versions on chart pairs from Kim and Heer's experiment; they agreed on 86% of rankings, and the authors warn that "even slight weight changes to the knowledge base can lead to very different results."

"[Too Many Cooks](https://arxiv.org/abs/2308.14241)" (2023) fed 30 perception studies into Draco one at a time, using a baseline model trained on APT's rules. A few studies dominated the recommendations while others had almost no effect, and charts like maps and parallel coordinates could not be represented in Draco's specification at all.

### The 2021 retest: change how people read, and the ranking breaks

[McColeman and colleagues](https://arxiv.org/abs/2107.11367) (2021, IEEE TVCG) state in their introduction that channel rankings come either from expert judgment (they cite Mackinlay) or from one particular task. They used a reading task closer to real life: 49 participants saw a chart, it disappeared, and they redrew its 2, 4, or 8 values from memory. They compared bars, lines, heat maps, bubble charts, misaligned bars, and a "wind map" that encodes values as line angles: six encodings.

The abstract states the result: "The ranking did not hold, even for reproductions of only 2 marks." With just two values the ranking failed, and with more values it shifted around. Other factors mattered more, such as how many values there were and the size of each value. Their influence was about ten times larger than the choice of channel.

This matches the other retests covered in [How "Position Beats Angle" Was Measured](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock-en) (Saket 2019, Kim and Heer 2018, Lee 2026): rankings shift with the task and the reader.

Most of those retests concern the quantitative column. Of the ordinal and nominal columns APT added, only scattered cells have been tested. [Taieb-Maimon and colleagues](https://doi.org/10.1080/10447318.2022.2118009) (2022) asked analysts to find anomalies in quantitative, ordinal, and nominal data. Position beat size and saturation for all three data types, consistent with the top of the ranking. No public full text could be found, only the abstract, so the order between size and saturation is not known from it. A review by [Zeng and colleagues](https://arxiv.org/abs/2109.01271) (2021) of existing perception experiments also notes that many combinations in the design space have never been compared experimentally. The order of the dozen or so cells in the middle of the ranking is, for the most part, still a 1986 conjecture.

### LLMs as the checker

In 2026, [Sinnona and colleagues](https://arxiv.org/abs/2602.20084) wrote Draco's design principles in natural language and asked LLMs to check about 2,000 Vega-Lite specifications (a JSON format that describes a chart) for violations. The abstract's finding: the strongest current models "tend to be more effective at correcting violations than at detecting them reliably." When rules move from a logic program into a prompt, the question of where each rule came from and whether it was tested does not move with them.

## Is the paper still worth reading?

Yes, and read the original, because it is more careful than the later citations.

Read Sections 5 and 6, about ten pages. Section 5's expressiveness criteria are usable almost unchanged: no length or size for nominal data, no line charts for data that is not continuous, one mark cannot stand for two values. They hold by definition and logic, so a new group of participants will not overturn them. Read Section 6 as a hypothesis: the author tells you which column has experiments and which is conjecture, and that separation is the most valuable lesson in the paper.

The composition algebra and implementation sections can be skimmed; today's chart grammars (Vega-Lite, ggplot2) do this more completely.

## Before handing rules to an agent, sort them by source

When you hand chart choice and revision to an agent, first separate what can become a program check, what can only be a suggestion, and what must stay with a person (the full split is in "[Split Design Judgment into Four Kinds](/posts/design/2026-12-10-infographic-four-kinds-of-judgment-en)"). APT was the earliest attempt, and its rules fall into three groups by source:

| Source of the rule | Example from APT | In a skill |
|---|---|---|
| Derivable by logic | Nominal data cannot use bar length; one-to-many cannot use single-axis position | Hard check: block output that violates it |
| :green-circle: Backed by experiment | For quantities, position is more accurate than area (Cleveland and McGill, for reading precise ratios only) | Default, with the experiment's conditions attached |
| :orange-circle: Author's conjecture | Density second for ordinal data; texture third for nominal data | Candidate ordering only, marked "unverified," may be overridden |

Show Me's default ranking comes from yet another source, which this series marks :yellow-circle: newsroom consensus: several design books say it, but there is no direct reader experiment. In a skill, treat it like a conjecture.

There is one more category APT never handled: what judgment the reader needs to make. Show Me admits it cannot infer this, so it lets users choose. With an agent, a person should state it in the prompt, for example "readers need to compare two group averages," instead of leaving the model to guess. For how to write that judgment as one sentence, see [Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en).

To judge how far to trust a rule labeled "backed by experiment," use the three questions from [How Much Should You Trust "Research Shows"?](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en): Has anyone replicated it? Who were the participants? Did it measure understanding or preference?

## What you can do tonight

Open the chart-choice rules you give your agent, whether a skill file, a prompt, or a lint config, and add a label to the end of each rule:

- `[logic]`: follows from definitions, e.g. "no length for nominal data."
- `[experiment: source | conditions]`: e.g. "position beats angle | Cleveland & McGill 1984 | reading precise ratios."
- `[untested]`: no experiment found; the author's conjecture or what design books say.

Then do one thing: turn the `[logic]` rules into checks that block output, and leave the rest as suggestions. Next time someone says "research shows channel X works better," find out which column it belongs to first.

## References

- Mackinlay, J. (1986). [Automating the Design of Graphical Presentations of Relational Information](https://iihm.imag.fr/blanch/teaching/infovis/readings/1986-Mackinlay-Automating_Graphical_Presentations_Design.pdf). *ACM Transactions on Graphics*, 5(2), 110–141. [doi:10.1145/22949.22950](https://doi.org/10.1145/22949.22950)
- Mackinlay, J., Hanrahan, P., & Stolte, C. (2007). [Show Me: Automatic Presentation for Visual Analysis](https://www.tableau.com/research/publications/show-me-automatic-presentation-visual-analysis). *IEEE TVCG*, 13(6), 1137–1144. [doi:10.1109/TVCG.2007.70594](https://doi.org/10.1109/tvcg.2007.70594)
- Tableau. [Use Show Me to Start a View](https://help.tableau.com/current/pro/desktop/en-us/buildauto_showme.htm). Tableau Desktop documentation.
- Bertin, J. [Semiology of Graphics: Diagrams, Networks, Maps](https://www.esri.com/en-us/esri-press/browse/semiology-of-graphics-diagrams-networks-maps). Esri Press (French original 1967).
- Wongsuphasawat, K., Moritz, D., Anand, A., Mackinlay, J., Howe, B., & Heer, J. (2016). [Voyager: Exploratory Analysis via Faceted Browsing of Visualization Recommendations](https://idl.cs.washington.edu/files/2015-Voyager-InfoVis.pdf). *IEEE TVCG*, 22(1).
- Moritz, D., Wang, C., Nelson, G. L., Lin, H., Smith, A. M., Howe, B., & Heer, J. (2019). [Formalizing Visualization Design Knowledge as Constraints: Actionable and Extensible Models in Draco](https://idl.cs.washington.edu/files/2019-Draco-InfoVis.pdf). *IEEE TVCG*, 25(1), 438–448.
- Yang, J., Gyarmati, P. F., Zeng, Z., & Moritz, D. (2023). [Draco 2: An Extensible Platform to Model Visualization Design](https://arxiv.org/abs/2308.14247). arXiv:2308.14247.
- Zeng, Z., Yang, J., Moritz, D., Heer, J., & Battle, L. (2023). [Too Many Cooks: Exploring How Graphical Perception Studies Influence Visualization Recommendations in Draco](https://arxiv.org/abs/2308.14241). arXiv:2308.14241.
- McColeman, C. M., Yang, F., Brady, T. F., & Franconeri, S. (2022). [Rethinking the Ranks of Visual Channels](https://arxiv.org/abs/2107.11367). *IEEE TVCG*, 28(1).
- Taieb-Maimon, M., Ya'akobi, E., Itzhak, N., & Zaltsman, Y. (2022). [Comparing Visual Encodings for the Task of Anomaly Detection](https://doi.org/10.1080/10447318.2022.2118009). *International Journal of Human–Computer Interaction*. (abstract only)
- Zeng, Z., Xie, M., Gouzoulis, M., & Battle, L. (2021). [Are We There Yet? A Review on Existing Perceptual Theory and Experiment Support for Visualization Recommendation Systems](https://arxiv.org/abs/2109.01271). arXiv:2109.01271.
- Sinnona, M., et al. (2026). [Do Large Language Models Understand Data Visualization Principles?](https://arxiv.org/abs/2602.20084) arXiv:2602.20084.
- IEEE VIS. [Test-of-Time Awards](https://ieeevis.org/year/2026/info/history/test-of-time-awards/); [Best Paper Awards](https://ieeevis.org/year/2026/info/history/best-paper-awards/).
