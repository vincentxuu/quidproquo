---
title: "Sequencing Explainer Packs and Multi-Panel Graphics: Evidence on Storytelling, a Four-Part Arc, One Change per Panel, and Consistency Across Panels"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, learning-science, user-research]
lang: en
series:
  name: "Infographic Design"
  order: 73
tldr: "Put the conclusion in the first panel, then move forward in time or along one measure, change only one thing between neighbouring panels, and give each variable the same scale, colour and unit in every panel. Adding a story helps readers pick up the point you give them more accurately, but does not make them explore more on their own; parallel structure helps readers remember the order, while comparison questions are not answered more accurately."
description: "How to order a sequence of frames (explainer packs, multi-panel cards, slides): experiments on whether storytelling helps (Boy 2015, Shao 2024, data comics), Segel & Heer's seven genres of narrative visualization, Hullman 2013's transition cost and parallelism experiments, Qu & Hullman on consistency across views, and two orderings of a six-panel explainer with a cross-panel check."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-explainer-panels)

A single chart only has to answer one question. An explainer pack, a set of carousel cards or a slide deck is different: readers move through it panel by panel, and at every new panel they have to work out again what they are looking at and how it differs from the last one. Makers usually spend their effort on whether each panel looks good, and think less about how the panels relate to each other.

Before ordering anything, go back to the question from the first article in this series. Is this sequence meant to be clicked, remembered, understood, or acted on? (See "[Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en)".) Below I first look at what "storytelling" actually helps with, then at the structures a sequence can take, how to order it, and how to keep panels consistent. At the end, a six-panel explainer is ordered two ways for comparison.

## Does storytelling help? It depends on what readers are meant to do

"Tell a story with your data" is the advice data journalists and explainer makers hear most often. The experiments split the answer in two.

**When readers are meant to explore on their own, the story did not help.** In [three field experiments by Boy and colleagues (2015)](https://inria.hal.science/hal-01133595/file/paper1717.pdf) on a French news site, visitors who stepped through an introductory story before the exploration section did not explore more; in the first experiment they spent only about half as long exploring as the control group.

**When readers need to understand the point you are making, the story helped.** In [Shao and colleagues' 2024 experiment](https://arxiv.org/pdf/2402.12634v2), adding an explanatory title, colour emphasis and annotations to a single chart made readers more accurate, and faster on comprehension questions about a single insight.

How these two experiments were run and what they measured is covered in the paper guide "[Which Structure for a Data Story](/posts/design/2026-12-10-infographic-segel-heer-narrative-en)".

**Readers of panel-based data comics answered more accurately on average than readers of infographics or illustrated text, but when the explanatory words sat too far from what they described, the comic did worst.** Zezhong Wang and colleagues compared data comics, infographics and illustrated text in the lab, with each participant reading three stories ([CHI 2019](https://www.pure.ed.ac.uk/ws/files/78946952/Data_Comics_Study_CHI_2019_2_.pdf)); comics were on average about 23% more accurate than the other two, in relative terms (roughly 70% versus under 60%). On one question, "What does the black dashed relation represent?", the comic did worst: the infographic version had written the explanation right next to those lines, while the comic had not highlighted it. Another experiment compared an interactive data comic with plain text carrying the same content; the comic group found it more engaging and showed better recall and understanding ([Fogwill & Manataki 2024](https://research-repository.st-andrews.ac.uk/handle/10023/30818)).

Taken together: stories and panels can take readers to the place you want them to look, at the cost of making them less likely to go looking for anything else. An explainer pack usually exists so that readers understand a few key points, so a story is worth it. If you want readers to look things up and compare on their own, build a separate entry point for exploration rather than hoping an opening story will lead them there.

## Choose a structure first: author-led or reader-led

Edward Segel and Jeffrey Heer analysed 58 data stories from news and other websites and identified seven genres ([Narrative Visualization, TVCG 2010](http://vis.stanford.edu/files/2010-Narrative-InfoVis.pdf)). It is a classification with no reader experiment behind it, but it is a handy way to check which kind of thing you are making:

| Genre | Typical form | Explainer-pack equivalent |
|---|---|---|
| Magazine style | Charts embedded in an article | Long article with figures |
| Annotated chart | One chart with a few notes | Single key-point card |
| Partitioned poster | One large graphic divided into regions | One long-scroll explainer image |
| Flow chart | Arrows lead the reader | Step-by-step diagram |
| Comic strip | Panels read in order | Multi-panel cards |
| Slide show | One page at a time | Instagram carousel, slide deck |
| Video | Plays along a timeline | Explainer video |

They also place these works on an axis: at one end the author sets the order and readers follow (author-driven); at the other, readers decide what to look at (reader-driven). A common compromise is the "martini glass" structure: an author-led narrative first (the stem), then control handed to the reader for exploration (the bowl). Boy's experiments in the previous section tested exactly this structure. In the first experiment, people who went through the stem spent less time in the bowl.

Most explainer packs and card sets sit at the author-driven end: readers can only scroll down or swipe right. That means the order is entirely yours to decide, which is what the next two sections deal with.

## Ordering: give the conclusion in the first panel

The second of RE:LAB's six steps for an explainer pack is "arrange the context of the answer: the opening, development, turn and conclusion should flow" (see "[How RE:LAB Makes Infographics and Explainer Packs](/posts/design/2026-12-10-infographic-relab-en)"). In an explainer pack, those four parts can be laid out like this:

- **Opening: the conclusion and one number.** Readers may leave before the second panel, so the first one should hand them the most important sentence. For how to write a conclusion title and its risks, see "[Should a Chart Title State the Conclusion?](/posts/design/2026-12-10-infographic-conclusion-titles-en)": state only what the chart itself shows.
- **Development: the evidence for the conclusion.** One piece of evidence per panel, ordered by time or by category.
- **Turn: the exception or counter-example.** Answer the "but what about X?" that will pop into readers' heads. Simpleinfo asks, before writing, what misconceptions readers bring with them, and the answer decides which panels get more space (see "[From Explainer Cards to a Daily Video Channel](/posts/design/2026-12-10-infographic-simpleinfo-shasha77-en)").
- **Conclusion: what readers should do.** Dates, contacts, next steps. This panel is often screenshotted and forwarded, so it has to make sense on its own.

Professional data videos often unfold in a similar order. One analysis broke 50 data videos into four narrative categories, Establisher, Initial, Peak and Release. The most common pattern was establishing first, then an initial event, followed by one or more Peak-plus-Release pairs ([Amini et al., CHI 2015](https://hci.cs.umanitoba.ca/assets/publication_files/DataVideoStorytellingCHI2015_Revision_Final.pdf)). That describes what professionals do; it does not measure effects on viewers.

The most common counter-example is ordering by the maker's process: background, motivation, method, data, and the conclusion last. That is the order in which the maker came to understand the topic, not the order readers need.

## Change only one thing between neighbouring panels

Jessica Hullman and colleagues analysed 42 professional linear narrative visualizations and recorded what changed between neighbouring charts. Six kinds of change were common: moving forward in time, switching category, switching measure, going from overview to detail, switching place, and showing cause ([A Deeper Understanding of Sequence in Narrative Visualization, TVCG 2013](https://users.eecs.northwestern.edu/~jhullman/story_sequence_infovis_final.pdf)). Transitions in time order were the most common, used in most of the works.

They call the number of things that change between two neighbouring charts the transition cost: a change of category, measure, time or level of detail each counts as one. Then they ran two experiments:

1. **Readers prefer low-cost transitions.** Online participants saw a starting chart and picked which of two candidates should come next. The candidate that changed one thing was chosen clearly more often than ones that changed two or three. Among single changes, moving forward in time was preferred most, followed by switching category or measure, with overview-to-detail last.
2. **Parallel structure helps readers remember the order, but comparison questions were not answered more accurately.** A group of master's students watched an auto-advancing sequence of six bubble charts, a few seconds each. Some groups saw a repeating pattern, such as "all US 1900, all US 2010, Eastern US 1900...", where each pair was the same region in the earlier and later year. Afterwards these groups made fewer mistakes when putting the six charts back in their original order. On true/false questions about how two charts compared, however, the differences in accuracy across groups were small enough to be chance (not statistically significant), and self-rated ease of understanding did not differ either.

So "one change per panel" has two practical benefits: readers like it better, and they are better at recalling the order of the sequence. It does not guarantee that readers can compare two panels. If you want readers to compare two things, put them in the same panel.

```diagram
title: Change one thing between panels and readers need not re-read the axes
desc: In the top row the three panels change only the department; measure, unit and chart type stay the same. In the bottom row the second panel changes department, measure and chart type at once, so readers have to re-read the axes and units.
caption: Illustration. Transition cost as defined by Hullman et al. 2013.
---
<svg viewBox="0 0 640 336">
  <text class="dg-heading" x="20" y="28" dominant-baseline="central">One change per panel</text>
  <path class="dg-line" d="M196 100H224" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M416 100H444" marker-end="url(#arrow)"/>
  <rect class="dg-box" x="20" y="56" width="176" height="88" rx="6"/>
  <text class="dg-label" x="108" y="88" text-anchor="middle" dominant-baseline="central">Sales</text>
  <text class="dg-sub" x="108" y="112" text-anchor="middle" dominant-baseline="central">Overtime/person, line</text>
  <rect class="dg-box" x="228" y="56" width="188" height="88" rx="6"/>
  <text class="dg-label" x="322" y="88" text-anchor="middle" dominant-baseline="central">Engineering</text>
  <text class="dg-sub" x="322" y="112" text-anchor="middle" dominant-baseline="central">Overtime/person, line</text>
  <rect class="dg-box" x="448" y="56" width="176" height="88" rx="6"/>
  <text class="dg-label" x="536" y="88" text-anchor="middle" dominant-baseline="central">Support</text>
  <text class="dg-sub" x="536" y="112" text-anchor="middle" dominant-baseline="central">Overtime/person, line</text>
  <line class="dg-rule" x1="20" y1="168" x2="620" y2="168"/>
  <text class="dg-heading" x="20" y="196" dominant-baseline="central">Three changes in one step</text>
  <path class="dg-line" d="M196 268H224" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M416 268H444" marker-end="url(#arrow)"/>
  <rect class="dg-box" x="20" y="224" width="176" height="88" rx="6"/>
  <text class="dg-label" x="108" y="256" text-anchor="middle" dominant-baseline="central">Sales</text>
  <text class="dg-sub" x="108" y="280" text-anchor="middle" dominant-baseline="central">Overtime/person, line</text>
  <rect class="dg-box dg-box--accent" x="228" y="224" width="188" height="88" rx="6"/>
  <text class="dg-label" x="322" y="256" text-anchor="middle" dominant-baseline="central">Engineering</text>
  <text class="dg-sub" x="322" y="280" text-anchor="middle" dominant-baseline="central">Satisfaction %, bars</text>
  <rect class="dg-box" x="448" y="224" width="176" height="88" rx="6"/>
  <text class="dg-label" x="536" y="256" text-anchor="middle" dominant-baseline="central">Support</text>
  <text class="dg-sub" x="536" y="280" text-anchor="middle" dominant-baseline="central">Overtime/person, line</text>
</svg>
```

## Consistency across panels: scales, colours, units

In a sequence, the same variable shows up in several panels. Each panel can be well designed on its own and still contradict the others. Sales is blue in one panel and orange in the next; the y-axis runs to 40 hours in one panel and to 20 in the next, so two bars of the same height actually differ by a factor of two.

Zening Qu and Jessica Hullman point out that existing design guidelines almost all deal with a single chart. Following only those guidelines produces a set of views that are each effective yet inconsistent with each other, which makes interpretation slow and error-prone ([Keeping Multiple Views Consistent, TVCG 2018](https://mucollective.northwestern.edu/files/2017-consistency-InfoVis.pdf)). They compiled a checklist whose core is two rules:

- **The same variable gets the same encoding in every panel.** The same measure uses the same scale range; the same category uses the same colour.
- **Different variables should not look the same.** Two different measures should not share a colour, or readers will think they are the same thing.

Watching 10 Tableau users turn an analysis into a presentation, they also saw people break the rules on purpose. For example, when two panels have very different value ranges, forcing a shared scale leaves large empty areas and flattens the detail. In that case, at least tell readers: write "Note: different scale in this panel" on that panel.

Consistency has a flip side. In Wang's data comics study, participants complained that too much repetition between panels made it hard to see what had changed. The authors suggest highlighting the change explicitly, or giving an overview picture first as a mental map and then explaining the details panel by panel. In other words, keep what has not changed consistent, and point out what has changed with a highlight colour or a sentence. For how to assign a highlight colour against the rest, see "[Five Colour Decisions for a Chart](/posts/design/2026-12-10-infographic-color-decisions-en)".

## Example: two orderings of a six-panel explainer

Say HR wants to tell the whole company how overtime has changed in the six months since a new shift system started (the numbers are illustrative). They have company-wide monthly overtime, overtime per person by department, and an employee satisfaction survey.

**Ordering A: the order in which the maker did the work**

| Panel | Content | Chart |
|---|---|---|
| 1 | Why the shift system changed | Text |
| 2 | Rules of the new system | Bullet list |
| 3 | Employee satisfaction | Bars, percentages |
| 4 | Overtime per person in Sales | Line, y-axis 0–40 hours, Sales in blue |
| 5 | Overtime by department | Bars, y-axis 0–20 hours, Sales in orange, unit switched to department total hours |
| 6 | Conclusion: overtime per employee down by about a third company-wide | Big number |

**Ordering B: the four-part arc**

| Panel | Role | Content | Chart |
|---|---|---|---|
| 1 | Opening | Six months into the new shifts, overtime per employee is down by about a third company-wide | Big number plus one line |
| 2 | Development | Monthly overtime per person across the company, falling from the month the system started | Line, y-axis 0–40 hours, dashed line at the start month |
| 3 | Development | Overtime per person by department, before and after | Same y-axis, fixed colour per department |
| 4 | Turn | Support did not go down | Same chart, only Support in the highlight colour, the rest grey |
| 5 | Turn | Support's peak is after 7 p.m., which the new rota does not cover | Bars by time of day, one annotation |
| 6 | Conclusion | From next month Support trials an evening rotation; who to contact | Text, readable as a standalone screenshot |

Ordering B changes three things. The conclusion moves from panel six to panel one. Panels two to four each change only one thing (time, then department, then the highlighted department), and those three keep the same scale and unit; department colours are set in panel three, and panel four only greys out the other departments. Panel five answers a new question (when the peak happens), so it switches to a bar chart by time slot. The satisfaction survey is gone: it does not answer the question of how overtime changed, and it can go into a different explainer.

## Tonight: order and check one explainer

Take an explainer pack, carousel or deck you have made or are making:

1. **Write down the goal.** One line: what readers should remember or do afterwards. Decide whether to leave an entry point for exploration.
2. **Copy each panel's title into one column.** Read only that column from top to bottom. Does it read like an opening, development, turn and conclusion? If the conclusion is not in the first panel, move it forward.
3. **Between every two panels, write down what changed.** Wherever you write two or more things, split it into two panels or reduce it to one change.
4. **List the encoding of every variable.** Make a table: variable, scale range, colour, unit, one row for each variable in each panel. Wherever a variable is written two ways, make it one; if it truly cannot be unified, say so on that panel.
5. **Mark what changes in each panel.** Point out the spot readers should look at with a highlight colour or one line of annotation, and grey out the rest.
6. **Have someone go through it once.** Ask a person who has not seen it to scroll from start to finish without going back, then ask what conclusion they remember and whether they can say how panel four differed from panel three.

## Self-check

**Question 1:** Go back to Ordering A in the example and find the inconsistencies across panels.

<details>
<summary>Suggested answer</summary>

There are at least three. Sales is blue in panel four and orange in panel five. The y-axis goes to 40 hours in panel four and to 20 in panel five, so the heights cannot be compared directly. Panel four shows overtime "per person" while panel five switches to "department total hours", a change of unit with no warning. On top of that, panel three to panel four changes the measure (satisfaction to overtime), the chart type (bars to line) and the scope (whole company to Sales) all at once, a high transition cost.

</details>

**Question 2:** A colleague says: "If we add an opening story, readers will want to click into the interactive chart and play with it." How do you respond?

<details>
<summary>Suggested answer</summary>

Boy 2015's three field experiments tested exactly this. With an opening story, readers did not explore more, and in the first experiment they spent less time exploring. A story is good for taking readers to the point you want them to see. If the goal is for readers to explore on their own, design a separate entry point, for example by listing a few questions they can look up right in the exploration area, and then check whether readers actually use it.

</details>

**Question 3:** You have ordered an eight-slide deck with parallel structure, changing only the department on each slide. Your manager wants the audience to compare the departments on slides two and seven. What do you change?

<details>
<summary>Suggested answer</summary>

Parallel structure helps the audience remember the order, but in Hullman 2013's experiment it did not raise accuracy on comparison questions; the further apart two slides are, the more the comparison depends on memory. Put the two departments in the same slide, side by side on the same scale, and if needed add one slide just for that comparison before returning to the original order.

</details>

## References

- Boy, J., Détienne, F., & Fekete, J.-D. (2015). [Storytelling in Information Visualizations: Does it Engage Users to Explore Data?](https://inria.hal.science/hal-01133595/file/paper1717.pdf) CHI 2015.
- Shao, H., Martinez-Maldonado, R., Echeverria, V., Yan, L., & Gašević, D. (2024). [Data Storytelling in Data Visualisation: Does it Enhance the Efficiency and Effectiveness of Information Retrieval and Insights Comprehension?](https://arxiv.org/pdf/2402.12634v2) CHI 2024.
- Wang, Z., Wang, S., Farinella, M., Murray-Rust, D., Henry Riche, N., & Bach, B. (2019). [Comparing Effectiveness and Engagement of Data Comics and Infographics](https://www.pure.ed.ac.uk/ws/files/78946952/Data_Comics_Study_CHI_2019_2_.pdf). CHI 2019.
- Fogwill, M., & Manataki, A. (2024). [Interactive data comics for communicating medical data to the general public: a study of engagement and ease of understanding](https://research-repository.st-andrews.ac.uk/handle/10023/30818). *Computers & Graphics*, 124. (abstract only)
- Segel, E., & Heer, J. (2010). [Narrative Visualization: Telling Stories with Data](http://vis.stanford.edu/files/2010-Narrative-InfoVis.pdf). *IEEE TVCG*, 16(6).
- Amini, F., Henry Riche, N., Lee, B., Hurter, C., & Irani, P. (2015). [Understanding Data Videos: Looking at Narrative Visualization through the Cinematography Lens](https://hci.cs.umanitoba.ca/assets/publication_files/DataVideoStorytellingCHI2015_Revision_Final.pdf). CHI 2015.
- Hullman, J., Drucker, S., Henry Riche, N., Lee, B., Fisher, D., & Adar, E. (2013). [A Deeper Understanding of Sequence in Narrative Visualization](https://users.eecs.northwestern.edu/~jhullman/story_sequence_infovis_final.pdf). *IEEE TVCG*, 19(12).
- Qu, Z., & Hullman, J. (2018). [Keeping Multiple Views Consistent: Constraints, Validations, and Exceptions in Visualization Authoring](https://mucollective.northwestern.edu/files/2017-consistency-InfoVis.pdf). *IEEE TVCG*, 24(1).
