---
title: "Eight Graph Principles Derived from Psychology, and Which Ones Were Actually Tested: Kosslyn's Graph Design for the Eye and Mind, Representational Correspondence, and the 2012 Slideshow Violation Studies"
date: 2026-12-10
category: design
type: deep-dive
tags: [infographic, visualization, reading-guide, books, cognition]
lang: en
series:
  name: "Infographic Design"
  order: 38
tldr: "Kosslyn derived eight graph principles from perception and memory research, but his three 2012 studies only measured how common violations are, how annoying they are, and how poorly observers identify them; they did not test whether following the principles improves comprehension. Use the eight principles as a checklist for which cognitive bottleneck a rule addresses, then look for comprehension or recall experiments on each specific practice."
description: "A guide to Stephen M. Kosslyn's 2006 Graph Design for the Eye and Mind: the eight psychological principles across three stages, the 2005 representational correspondence principle, what the three 2012 slideshow studies did and did not measure, and later experimental evidence on direct labels, focus, and text annotations."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-kosslyn-graph-design)

In 2006, Harvard psychologist Stephen M. Kosslyn published *[Graph Design for the Eye and Mind](https://academic.oup.com/book/11432)* (Oxford University Press). His argument was that graph design should not rest on personal taste but on how the human mind processes visual information; the book lays out eight psychological principles and illustrates them with paired Do/Don't figures. A [Civil Statistician review](https://civilstat.com/2012/11/graph-design-for-the-eye-and-mind-stephen-kosslyn/) compares the book to *The Elements of Style* for graphics, except that its basis is psychology research rather than personal preference. The review also notes that Kosslyn is writing for people who communicate results to others, not for statisticians exploring data or for data artists chasing visual effects.

This guide has not read the full book. The full text is not publicly available, so the account below relies on four kinds of public material: Kosslyn's own [2012 Frontiers in Psychology paper](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2012.00230/full) (three studies measuring how common slideshow violations are, how annoying they are, and how poorly observers identify them), his 2005 chapter with Christopher F. Chabris, "[Representational Correspondence as a Basic Principle of Diagram Design](https://www.chabris.com/Chabris2005a.pdf)," the [full-book review at Civil Statistician](https://civilstat.com/2012/11/graph-design-for-the-eye-and-mind-stephen-kosslyn/), and a [2009 APA interview with Kosslyn](https://www.apa.org/gradpsych/2009/03/graphics). It therefore discusses the book's core claims and the discussion around them, not chapter details; where a sentence from the book is quoted, it is marked as quoted by the review.

By the end you will be able to tell the difference between a design principle derived from psychology and a principle backed by experiments showing that following it improves comprehension. You will also have an eight-principle checklist you can use tonight, knowing what each principle asks and how far its evidence goes.

## What the book sets out to show

The review quotes Kosslyn's definition from the book:

> a good graph forces the reader to see the information the designer wanted to convey

In other words, a good graph shows readers the information the designer wanted to convey. This is the difference between graphics for communication and graphics for data analysis. He also separates the designer's job from the book's job: making a display attractive is the designer's task, but those properties should not obscure the message of the graph.

In the [APA interview](https://www.apa.org/gradpsych/2009/03/graphics), Kosslyn turns the same claim into practical advice: for each graph, first ask what question it should help readers answer, and include only data relevant to that point rather than interesting but irrelevant comparisons. He adds that "certain kinds of data invite certain kinds of display": pie charts for proportions of a whole, bar graphs for point values, line graphs for trends and interactions. Research conventions, such as the dependent variable on the y-axis and the independent variable on the x-axis, should be followed too.

The review says the book backs this position with eight psychological principles, paired Don't/Do examples, and research citations. Kosslyn does not dismiss pie charts outright; he explains when they are appropriate and how to use them well. The core claim is clear: graph rules are derived from cognitive mechanisms, not aesthetic preference.

## The eight principles: three psychological gates a graph must pass

In the 2012 paper, Kosslyn groups the eight principles into three sets corresponding to stages of viewing a presentation: encoding (seeing), working memory (integrating), and accessing long-term memory (making meaning). The same grouping works for checking a chart: it has to be visible first, it must not overload the mind, and it has to let readers use what they already know. The names and definitions below follow the 2012 paper, where Kosslyn notes that this organization comes from another book of his on presentations and then uses it to examine slideshows.

| Stage | Principle | What it says | Common corollaries for graphs |
|---|---|---|---|
| Encoding | Discriminability | Two properties (colors, shades of gray, sizes) cannot convey different information unless they differ enough to be easily distinguished | Text must stand apart from the background; points and connecting lines need clearly different thickness; deep blue text is hard to focus on; adjacent red and blue regions shimmer |
| Encoding | Perceptual organization | People automatically group nearby, similar, same-colored, or commonly ordered elements | Labels are read as belonging to the nearest graphic element; key order should match bar order; unrelated elements should not be grouped by proximity |
| Encoding | Salience | Attention is drawn to large perceptible differences | The most important data should be the most visually striking; animation and special formatting capture attention; warm colors seem closer than cool ones, so do not draw warm lines beneath cool ones |
| Working memory | Limited capacity | People can retain and process only a limited amount of information at once (Kosslyn 2012 cites Cowan 2001: about four units) | Direct labeling saves looking up a key; too many lines or categories at once overload the reader; readers need time |
| Working memory | Informative change | People expect changes in appearance to carry information, and expect necessary information to be conveyed by a perceptible change | Do not change colors, typefaces, or layout arbitrarily; change them only for a real category or emphasis; mark the beginning and end of sections clearly |
| Long-term memory | Appropriate knowledge | Communication requires prior knowledge of relevant concepts, jargon, and symbols | Introduce unfamiliar formats the first time they appear; icons should depict typical examples (a duck works for waterfowl, not for a pet bird) |
| Long-term memory | Compatibility | The form should be compatible with the meaning | Hue works for categories, not for amounts; use lightness or saturation for quantity; line graphs for trends, bars for specific values; animation should match natural movement |
| Long-term memory | Relevance | Neither too much nor too little information, calibrated to this audience and message | Irrelevant pictures, text, or sounds force readers to search; state the topic and give a roadmap; label ambiguous pictures |

Separately, Chabris and Kosslyn's 2005 chapter proposes the "representational correspondence" principle: effective diagrams depict information the way internal mental representations do, stripping irrelevant detail while preserving objects and spatial relations. They use it to defend the traditional bar: a bar is a single object, whereas breaking it into lines or points makes the viewer combine more objects and increases load. Three-dimensional bars, and Chernoff faces whose features encode different variables, also force readers to unpack or ignore extra dimensions. This is a principle the authors propose, not an experimental result; they acknowledge that research on the benefits of illustrations "does not reveal the design characteristics" and that later work must turn mechanisms into design recommendations.

## Derived from theory, or proven by experiment?

Kosslyn's 2012 paper is explicit about the source: the eight principles "grow out of a straightforward task analysis," starting with what viewers must do to understand a presentation and then drawing on research on perception, memory, and comprehension. The authors say this gives the principles "face validity"—violating one taxes information processing, so the display can reasonably be called flawed. That is an argument, not an effect size. Chabris and Kosslyn 2005 likewise call representational correspondence a principle and say future research must test it.

The evidence behind the eight principles falls into three layers:

1. **Mechanisms have laboratory evidence.** Limited working memory, the Stroop effect (where word meaning and ink color interfere), perceptual grouping, and the difficulty of focusing red and blue at once are documented psychological phenomena. They show that the mind has these limits, not that changing a graph according to a principle will improve comprehension.
2. **The principles are design recommendations inferred from mechanisms.** Moving from "working memory is limited" to "direct labels beat a legend" requires an assumption: that eliminating legend lookups really reduces load. It is reasonable, but still an inference.
3. **The three 2012 studies measure current violations and recognition.** They do not test whether following the principles improves comprehension or memory. In the discussion the authors explicitly call for future research to examine the effects of violating specific principles on comprehension and subsequent memory.

## What the 2012 studies measured: common, annoying, hard to name

The first study drew a stratified sample of online slideshows from five categories—research, education, government, business, and miscellaneous—and had four judges score them against more than a hundred rules derived from the eight principles. Under strict scoring, the average slideshow violated 6.23 of the nine classes (the eight principles plus one additional class of other rules), and not one slideshow was scored flawless.

Violations concentrated in a few principles: Discriminability and Limited Capacity were violated in every single slideshow, Informative Change in 93%, and even the least frequent, Compatibility, in 31%. The five most frequently violated rules were mostly bullet-text formatting issues: bullets not appearing one at a time, lists too long, more than two lines per bulleted sentence, no hierarchy, and all-uppercase, all-italic, or all-bold type. The authors also found similar violation rates across fields.

These are slideshow violations, not graph violations. The sample consists of web slideshows and the most common rules concern text layout, so 6.23 cannot be read as "every chart breaks six principles." Like the series' other slide-design pieces, the study measures the usual flaws of presentations (see "[Does PowerPoint Make People Dumber? Tufte's The Cognitive Style of PowerPoint, the Columbia Slides, and the Counterarguments](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia-en)").

The second study asked survey respondents whether presentations they had seen over the past year had these problems and how much those problems bothered them. The authors analyzed more than two hundred valid responses; fearing that respondents could not recall fine details, they omitted Perceptual Organization and asked about the other seven principles. For all seven, more than 60% reported at least some presentations with violations, and annoyance followed a similar range. Among the most annoying were speakers reading slides word for word, slides with too much material to absorb before the next one, and the main point buried under irrelevant detail. The authors acknowledge that asking only about problems, never strengths, may have nudged respondents toward negative answers.

The third study showed participants pairs of correct and flawed illustrations, asking which slide was better and why. More than forty pairs came from another book of Kosslyn's on presentations and more than twenty from this one, covering all eight principles; about forty participants were analyzed. The mean error rate for choosing the better slide was 20.5% (chance is 50%); even among correct choices, 16.8% of explanations were wrong. The authors conclude that viewers notice that something is wrong overall but often cannot identify which principle was violated or say why.

None of the three studies showed two groups of readers a compliant and a violating version of the same chart and compared their comprehension or memory. The 2012 discussion states that future work should "explicitly examine the effects of violating specific principles on comprehension and subsequent memory." The studies answered only three questions: how common violations are, how annoying viewers find them, and how poorly viewers identify them.

## What later research added, and what it did not

Specific corollaries have since received experimental support, but usually one practice at a time rather than the eight principles as a bundle.

- **Direct labels and legends.** A [2021 review by Franconeri and colleagues](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf) notes that looking back and forth between a chart and its legend slows reading, and recommends direct labels whenever possible; this supports Kosslyn's inference from limited capacity. A 2025 CHI [cross-language annotation study](https://arxiv.org/abs/2503.14965) also found that full-text annotations yielded the highest comprehension accuracy for English, Tamil, and Arabic readers. The series article "[Where Should the Words Go? Direct Labels, Legends, Leader Lines, and Annotation Load](/posts/design/2026-12-10-infographic-annotation-legends-en)" collects the practical rules.
- **Focus and declutter.** [Ajani et al. 2021](https://par.nsf.gov/servlets/purl/10350268) separated decluttering from decluttering plus focus: decluttering alone did not improve recall or conclusions, while adding a highlight color and a matching annotation made participants 2.96 times as likely to write a story-relevant conclusion as with a cluttered chart. That experiment tests a bundle called "focus" and connects to Kosslyn's salience and relevance principles, but it is not a test of all eight principles together. The series article "[Let the Key Point Stand Out: Focus Beats Declutter](/posts/design/2026-12-10-infographic-focus-over-declutter-en)" covers how to do it.
- **An older counterexample.** Chabris and Kosslyn 2005 already cite a 1994 experiment by Gillan and Richman (as reported in the chapter): stripping a bar chart's ink down to thin lines did not make readers faster or more accurate, and in fact made them slower. This shows that representational correspondence can rebut Tufte's data-ink minimalism, and also reminds us that a principle's prediction still needs someone else's experiment to check it.

Taken together, Kosslyn's contribution is to clarify which psychological bottleneck each rule targets; later work adds evidence, practice by practice, about which tasks and which readers benefit. So far the eight principles are best read as a mechanism-derived checklist, not as eight separate prescriptions with individual effect sizes.

## Is the book still worth reading today?

Yes, if read for the right purpose. The [Civil Statistician review](https://civilstat.com/2012/11/graph-design-for-the-eye-and-mind-stephen-kosslyn/) recommends keeping it at your desk to quickly check whether your latest graphic follows its advice. The paired Don't/Do examples are clear, and although much of the advice is close to common sense, it is organized and quick to look up. It does not treat pie charts as a sin; it gives reasons for which display suits which data, which is more than a bare rule list offers.

The limits are clear too. The book is from 2006 and is a teaching guide assembled by the author, not a report of new experiments. The 2012 studies show that violations are common, that viewers are annoyed, and that they often cannot say what is wrong—but they do not show that compliance improves comprehension. The sentence the review quotes from the book—a good graph shows readers the information the designer wanted to convey—still holds; how to achieve it is something later research fills in one practice at a time. Read the book as a map of "why," alongside studies that "measure the effect," rather than as a stand-alone rulebook.

## Experiment, consensus, or author's claim?

This book adds a category the series keeps needing: **an author's claim inferred from mechanisms**. A rule may cite real laboratory findings without itself being the experiment. When reading Kosslyn, sort the evidence into four layers (adding a separate layer for effect experiments beyond the three above):

1. **Mechanism experiments**: perceptual grouping, working-memory capacity, the Stroop effect—these measure how the mind works.
2. **Design principles**: the author's inference that graphs should therefore be drawn a certain way.
3. **Descriptive surveys**: the 2012 studies measure how common violations are, how annoying they are, and how well people recognize them, not their effects.
4. **Outcome experiments**: later studies comparing compliant vs. violating versions, or two practices, and measuring comprehension accuracy, recall, or decisions.

For any graph rule, ask three questions: does the cited research measure a mental mechanism, or comprehension after reading the chart? Did the study compare compliant and violating versions, or merely ask whether people found something annoying? Did it measure preference, annoyance, or recognition of a violation, or comprehension and memory? If you have only mechanism plus a survey of current practice, file the rule as "derived from theory," not "experimentally proven." This is the same yardstick the series uses elsewhere, such as "[Clicked, Remembered, and Understood Are Three Different Things](/posts/design/2026-12-10-infographic-click-remember-understand-en)," which separates recall, comprehension, and behavior.

## One thing you can do tonight

Pick one chart you will use in a presentation or article next week and spend ten minutes checking the principles that most often go wrong:

1. **Fix three high-yield spots first.** Circle every change in color, size, typeface, or arrangement and ask whether it corresponds to different information (informative change). Make sure the largest visual difference goes to what you want readers to notice first (salience). Move labels that require a legend look-up directly beside the lines or bars (limited capacity, perceptual organization). Kosslyn 2012's most frequently violated principles and its accuracy-related corollaries cluster around these spots.
2. **Show the chart to someone who has not seen it, for thirty seconds.** Ask only: "What is this chart saying? Where did you have to look back or guess?" Do not ask "Does this look professional?" and do not quiz them on which principle was violated—the 2012 study shows people often sense that something is wrong without being able to name the principle. Test comprehension, not recognition of principles.
3. **Write a one-line evidence tag on the draft.** For example: "Direct labels: inferred from working memory; supported by a 2021 review," or "This color scheme: mechanism-based inference, not yet tested with readers." Writing it down reminds you which choices you can make with confidence and which ones not to treat as settled tonight.

## References

- Kosslyn, S. M. (2006). *Graph Design for the Eye and Mind*. Oxford University Press. [Oxford Academic book page](https://academic.oup.com/book/11432) (full text not public; not read in full for this guide)
- Kosslyn, S. M., Kievit, R. A., Russell, A. G., & Shephard, J. M. (2012). [PowerPoint® presentation flaws and failures: A psychological analysis](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2012.00230/full). *Frontiers in Psychology*, 3, 230. [PMC version](https://pmc.ncbi.nlm.nih.gov/articles/PMC3398435/)
- Chabris, C. F., & Kosslyn, S. M. (2005). [Representational Correspondence as a Basic Principle of Diagram Design](https://www.chabris.com/Chabris2005a.pdf). In *Knowledge and Information Visualization*, LNCS 3426, pp. 36–57. Springer.
- Civil Statistician. (2012, November). [Graph Design for the Eye and Mind, Stephen Kosslyn](https://civilstat.com/2012/11/graph-design-for-the-eye-and-mind-stephen-kosslyn/).
- Clay, R. A. (2009, March). [The art of graphics](https://www.apa.org/gradpsych/2009/03/graphics). *gradPSYCH*, American Psychological Association.
- Franconeri, S. L., Padilla, L. M., Shah, P., Zacks, J. M., & Hullman, J. (2021). [The Science of Visual Data Communication: What Works](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf). *Psychological Science in the Public Interest*.
- Ajani, K., Lee, E., Xiong, C., Knaflic, C. N., Kemper, W., & Franconeri, S. (2021). [Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication](https://par.nsf.gov/servlets/purl/10350268). *IEEE Transactions on Visualization and Computer Graphics*.
- Arunkumar, A., Padilla, L., & Bryan, C. (2025). [Lost in Translation: How Does Bilingualism Shape Reader Preferences for Annotated Charts?](https://arxiv.org/abs/2503.14965). CHI '25.
