---
title: "Which Structure for a Data Story: Segel & Heer 2010's Seven Genres, the Martini Glass, and Which Ones Later Experiments Support"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, paper-reading, journalism]
lang: en
series:
  name: "Infographic Design"
  order: 75
tldr: "Segel and Heer analyzed 58 works in 2010, sorted data stories into seven genres, and found that most interactive pieces follow a martini glass structure: the author tells the story first, then the reader explores. The paper itself tested no readers. Later experiments back the author-driven half: adding explanatory text and a fixed order raised correct answers by about ten percentage points, but an opening story did not make people explore more. For an explainer carousel or a scrollytelling piece, finish the one sentence you want readers to take away first, and put the exploration area last, for readers who want more."
description: "A reading guide to Segel and Heer's 'Narrative Visualization: Telling Stories with Data': how the 58 works were analyzed, the seven genres and the author-driven to reader-driven spectrum, the martini glass and two other hybrid structures, and what later experiments by Boy, Sarma and Kay, Shao, McKenna, Hullman, and Liem found about which structures work, with a checklist for laying out explainer carousels and scrollytelling pieces."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-segel-heer-narrative)

In 2010, Edward Segel and Jeffrey Heer of Stanford presented "[Narrative Visualization: Telling Stories with Data](http://vis.stanford.edu/files/2010-Narrative-InfoVis.pdf)" at InfoVis, the visualization field's annual conference; the paper appeared in the journal IEEE TVCG. The New York Times, the Guardian, and the Financial Times had started using interactive graphics as the story itself, while research tools were almost all built for analysts hunting for patterns. The two authors set out to map "telling stories with data": what approaches a data story can take, and how they differ. Ten years later the paper received the IEEE VIS [Test-of-Time Award](https://ieeevis.org/year/2026/info/history/test-of-time-awards/). It is still assigned reading in visualization courses; Stanford's [CS448B in Fall 2025](https://magrawala.github.io/cs448b-fa25/) puts it in the "Visual Explainers" week.

The paper analyzed 58 works, sorted them into seven genres, laid out an axis from author-driven to reader-driven, and named the most common structure, the "martini glass." It tested no readers itself, so which of its claims hold up is a question for the experiments of the following decade and more.

After reading, you will be able to pick a structure for an explainer carousel (see "[Sequencing Explainer Packs and Multi-Panel Graphics](/posts/design/2026-12-10-infographic-explainer-panels-en)") or a scrollytelling article (see "[Scroll, Click, or One Static Chart](/posts/design/2026-12-10-infographic-scroll-click-static-en)"), and decide which part you should guide and which part you can hand over to readers.

## What the paper set out to answer

The abstract frames the problem clearly. Data stories differ from novels and films: they have to balance two forces. One is "the narrative flow intended by the author." The other is "story discovery on the part of the reader."

In novels and films, the author sets the order. Interactive graphics let readers click and filter on their own. In the paper's words, they can be "inviting verification, new questions, and alternative explanations." That is the unique strength of data stories, and also their problem: once readers are let loose, they may never find what the author wanted to say.

The paper's contribution is a classification, not an experiment. The introduction states that the authors look only at the graphical and interactive design of the works, and that their approach "gives less attention to the cognitive and emotional experience of the reader." The discussion repeats it: they are not experts in narrative, and the best mix of author and reader control is left to future research.

## How the 58 works were analyzed

The authors collected works with a storytelling component from news sites, visualization blogs, books, and papers. The main sources were the New York Times, the Guardian, the Financial Times, the Washington Post, and Slate. They ended up with 58 works: about seven in ten from online journalism, the rest business presentations, ads, airline safety videos, and research projects.

They grouped and regrouped the works with affinity diagramming and logged the techniques each one used in a large table: whether it had a progress bar, animated transitions, how much explanatory text, and whether readers could choose their own path. The authors acknowledge that the sample is not exhaustive and that the categories involve "some inevitable subjectivity."

The paper opens with five case studies showing how to take a work apart. Two are worth remembering:

- **The New York Times, "Budget Forecasts, Compared With Reality"**: a slideshow with text on the left, a line chart on the right, and a progress bar on top. Each click changes the chart, and the text points out patterns such as most deficit forecasts having been too optimistic. Halfway through, a time slider appears above the x-axis, and the fifth slide's text invites readers to drag it. By the time the story ends, readers already know how to use the slider. The authors call this "show how to operate it while telling the story" technique a tacit tutorial.
- **Minnesota Public Radio's Employment Explorer**: small charts of unemployment by industry, on which readers could comment and mark the trends they noticed. The producers hoped residents would share experience from their own industries. It failed: [62 comments in total](http://vis.stanford.edu/files/2010-Narrative-InfoVis.pdf), four in ten written by the producers themselves. Most of the other commenters were out-of-state visitors drawn by a visualization blog. The authors' post-mortem: the graphic sat below the fold, offered no demonstration, and the data ended in 2007 while the feature was about the 2008 downturn. Their conclusion was that rather than hoping readers would comment on the charts and add their own stories, it may be more fruitful for the author to write the story first and place the data inside it.

## Seven genres

The authors sorted the 58 works into seven genres. The sorting looks at only two things: how many frames a work has, and whether the frames follow a set order.

| Genre | Frames | Order | Example or description in the paper |
|---|---|---|---|
| Magazine style | One | Follows the article | A graphic embedded in an article; the most common form for static graphics |
| Annotated chart | One | Guided by annotations | One chart that marks its own key points, such as the chart in each [Gapminder](/posts/design/2026-12-10-infographic-rosling-bubbles-en) slide |
| Partitioned poster | Several, shown at once | Loose | The New York Times Barry Bonds home run graphic: a main chart, an inset, and a row of small charts, each telling a sub-story |
| Flow chart | Several, shown at once | Arrows or shaded paths point the way | Also used in the Bonds graphic: a shaded path leads the eye from the main chart to the inset |
| Comic strip | Several | Strictly linear | One panel after another |
| Slide show | Several, one at a time | Linear | Budget Forecasts, Gapminder |
| Film/video/animation | Continuous | Author controls the timing | Airline safety videos, *The Story of Stuff* |

The authors stress that the genres can be stacked: the Bonds graphic is both a partitioned poster and a flow chart, and Budget Forecasts is "annotated charts inside a slide show." Which one to use depends on the data, the story, the audience, and the medium. In the paper's words, "there will be no 'right answer' a priori." Their own example: it is not obvious whether students learn best from a slide show, a video, or a comic strip.

Two more layers sit on top of the seven genres: messaging (headlines, captions, annotations, narration) and interactivity (buttons, hover details, filtering, search, time sliders). The authors also name the cost of each: text can clutter the frame, and interactivity can pull readers away from what the author meant to say.

## From author-driven to reader-driven

The most cited part of the paper is this axis. The two ends are defined as follows:

| | Author-driven | Reader-driven |
|---|---|---|
| Order | Frames appear in the author's order | No prescribed order |
| Messaging | Heavy | None |
| Interactivity | None | Free |
| Examples | Film, non-interactive slideshows | Analysis tools such as Tableau |
| Suited to | Storytelling, efficient communication | Checking data, finding patterns, forming hypotheses |

The authors observed that every interactive work they collected fell somewhere between the two ends. The three most common hybrids are:

```diagram
title: Three hybrid structures, from author-led to reader-led
desc: The left end of the axis is author-driven, such as film and non-interactive slideshows; the right end is reader-driven, such as analysis tools. In between, in order, are the martini glass, the interactive slideshow, and the drill-down story. The martini glass was the most common in the paper's sample.
caption: Ordered by the descriptions in section 4.4 of Segel and Heer (2010). Positions only show which end a structure leans toward; they are not measurements.
---
<svg viewBox="0 0 640 200">
  <path class="dg-axis" d="M24 36H616" marker-end="url(#arrow)"/>
  <text class="dg-small" x="24" y="20">Author-driven</text>
  <text class="dg-small" x="616" y="20" text-anchor="end">Reader-driven</text>
  <g>
    <rect class="dg-box dg-box--ghost" x="16" y="64" width="112" height="72" rx="6"/>
    <text class="dg-label" x="72" y="90" text-anchor="middle" dominant-baseline="central">Film</text>
    <text class="dg-sub" x="72" y="112" text-anchor="middle" dominant-baseline="central">Static slides</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="140" y="64" width="112" height="72" rx="6"/>
    <text class="dg-label" x="196" y="90" text-anchor="middle" dominant-baseline="central">Martini glass</text>
    <text class="dg-sub" x="196" y="112" text-anchor="middle" dominant-baseline="central">Tell, then open</text>
  </g>
  <g>
    <rect class="dg-box" x="264" y="64" width="112" height="72" rx="6"/>
    <text class="dg-label" x="320" y="90" text-anchor="middle" dominant-baseline="central">Interactive</text>
    <text class="dg-sub" x="320" y="112" text-anchor="middle" dominant-baseline="central">slideshow</text>
  </g>
  <g>
    <rect class="dg-box" x="388" y="64" width="112" height="72" rx="6"/>
    <text class="dg-label" x="444" y="90" text-anchor="middle" dominant-baseline="central">Drill-down</text>
    <text class="dg-sub" x="444" y="112" text-anchor="middle" dominant-baseline="central">Reader picks</text>
  </g>
  <g>
    <rect class="dg-box dg-box--ghost" x="512" y="64" width="112" height="72" rx="6"/>
    <text class="dg-label" x="568" y="90" text-anchor="middle" dominant-baseline="central">Analysis tool</text>
    <text class="dg-sub" x="568" y="112" text-anchor="middle" dominant-baseline="central">No order or text</text>
  </g>
  <text class="dg-small" x="196" y="164" text-anchor="middle">Most common</text>
</svg>
```

- **Martini glass**: the author leads first, introducing the graphic with questions, observations, or an article. That is the stem. Once the story is told, the whole graphic opens up for readers to explore. That is the bowl. Stems can be short or long, bowls narrow or wide. The authors call it the most common structure among the interactive works they examined.
- **Interactive slideshow**: follows slide order, but readers can interact within each slide before moving on. Budget Forecasts and Gapminder both work this way. The authors see it as a good fit for complex data or a story with several segments: readers move on when they are ready and can go back to repeat a step.
- **Drill-down story**: presents a theme, then lets readers pick one instance to see its details. Examples are the New York Times comparison of historical bear markets and the Washington Post's map of North Korean prison camps, where clicking a camp opens its details. This one leans most toward the reader, but the authors note that the author still has to decide which instances are clickable and write each one in advance.

From these examples the authors drew one generalization: data stories appear most effective when they offer "constrained interaction at various checkpoints within a narrative." A checkpoint looks like the Budget Forecasts slides: halfway through, a time slider appears, the reader is asked to drag it, and then the story continues. That generalization is an impression from the works, not a measurement of readers.

The paper also flagged three things few works did at the time: tacit tutorials, stimulating default views that grab attention on load, and narrative messaging such as repeated key points, introductions, and closing summaries. Slideshows and videos used these more often, which the authors suggest is why they feel more like "stories" and less like data tools.

## What later experiments measured

In the decade and more since, several groups have tested this with actual readers. Each touches only part of the paper, so the sections below take them by structure.

### Does an opening story make readers want to explore?

This is the core assumption of the martini glass: after the stem, readers carry questions into the bowl. [Boy, Détienne, and Fekete, working at Inria and partner labs, tested it directly in a 2015 CHI paper](https://inria.hal.science/hal-01133595/file/paper1717.pdf). They built three exploratory visualization pages and published them on the French news site Mediapart and on visualization gallery sites. New visitors alternated between two versions: one opened with a few slides telling a story before reaching the exploration area; the other went straight to the exploration area.

The results went against the authors' hypotheses. On the first page, about CO2 emissions, visitors to the story version stayed longer on the page overall. But they spent only half as long in the exploration area as visitors to the no-story version, and interacted less. Among visitors who saw every section, only about a third went through them in order into the exploration area. All three pages pointed the same way: an opening story did not make people explore more.

The authors add that they measured clicks and time, not what readers learned. Readers of the story version may already have taken away the key points, just ones the author gave them rather than ones they found.

### Do readers remember more when the author leads?

Sarma and Kay at the University of Michigan filled in the "what did they learn" part. In [a research manuscript](https://abhsarma.github.io/pubs/MTOP2018.pdf), they took four professional works and made four versions of each: with or without the author's explanatory text and fixed order, and with or without free exploratory interaction, in every combination. The version with both is the martini glass, a story first and exploration at the end. A little over three hundred online participants each saw one version, could not go back once finished, and answered ten true/false questions.

The versions with the author's explanations got about one more question right out of ten. Free exploratory interaction added roughly a fifth of a question, and its confidence interval crossed zero. A confidence interval can be read as "the true effect probably lies in this range"; crossing zero means the interaction may not have helped at all, and the top of the interval is only about 0.6 of a question, so even if it helped, it helped little. How many times people interacted had almost no relationship with how many they got right. The manuscript was never formally published, so treat the numbers as a direction.

### Does a chart with explanations make readers faster and more accurate?

The annotated chart genre later got a more direct test. [Shao and colleagues at Monash University, in a 2024 CHI paper](https://arxiv.org/pdf/2402.12634v2), made two versions of climate charts from Our World in Data. One was a plain chart; the other added a conclusion-style title, text annotations, labeled data points, and color emphasis, which the authors call a "data story." Each of 103 participants saw three plain charts and three data-story versions.

The median share of correct answers rose from 0.67 to 0.89 with the data-story versions, with the largest gain on comprehension questions that needed a single takeaway, which were also answered a few seconds faster. It did not win everywhere: looking up a single value was not faster with the data-story version. The authors also found the benefit did not depend on participants' chart-reading skill. For how to write titles and annotations, see "[Should a Chart Title State the Conclusion?](/posts/design/2026-12-10-infographic-conclusion-titles-en)" and "[Where the Words Go](/posts/design/2026-12-10-infographic-annotation-legends-en)."

### Slides, scrolling, or a long vertical page: which is easier to understand?

This is a direct comparison of the paper's "slide show" and "magazine style" genres, and the results disagree.

- [McKenna and colleagues in 2017](https://sci.utah.edu/~vdl/papers/2017_eurovis_narrative-flow.pdf) had 240 online participants read different versions of the same machine learning story. Clicking through steps and scrolling continuously showed no significant difference in self-reported engagement (the gap was small enough to be sampling noise), and no clear difference on comprehension questions. Readers felt more engaged with visuals than with text only, and with animated transitions than with static images.
- [Zhi, Ottley, and Metoyer in 2019](https://visualdata.wustl.edu/files/linking.pdf) turned a New York Times article into two versions: a long vertical page, and slides with text on the left and charts on the right. After 180 participants read them, the authors concluded the slide version was better understood. But this is a single article. The means in the paper's table, read by its own scoring rule, actually favor the long vertical page, the opposite of the written conclusion, possibly because columns were swapped; and the authors themselves warn that readers may be less likely to reach the end of a slideshow.

Choosing between steps and scrolling also involves completion rates, phone interaction, and production cost, which are outside this paper's scope. The takeaway here: the reading mechanism itself is not the main factor in whether readers understand.

### One frame after another: how to order them

Slides and comics both require choosing an order. [Hullman and colleagues in 2013](https://users.eecs.northwestern.edu/~jhullman/story_sequence_infovis_final.pdf) analyzed 42 professional slideshow-style works and proposed the idea of "transition cost": how many things change between two adjacent charts, such as what is compared, which measure, the time span, or the level of detail. In a choice experiment, readers clearly preferred transitions that changed only one thing; among transition types, they liked moving forward in time best.

They also had 73 master's students watch a six-slide presentation. With parallel structure (for example, every group compared in the same order), readers remembered the slide order better, but there was no significant difference in comprehension accuracy. Parallel structure helps memory, not understanding.

Evidence on the comic strip genre is thinner. [Wang and colleagues in 2019](https://www.pure.ed.ac.uk/ws/files/78946952/Data_Comics_Study_CHI_2019_2_.pdf) had 36 people compare the same content as data comics, infographics, and illustrated text. Comics had the highest average accuracy, but the sample was small and there were only three stories.

### Can structure change what readers think?

Many people make data stories to shift attitudes. [Liem, Perin, and Wood (City, University of London and the University of Victoria) in 2020](http://charlesperin.net/publis/2020_CGF_structure_empathy.pdf) made three versions from UK migration data. The first was six fictional migrants telling personal stories in the first person. The second was a structured narrative in several stages, most of which asked a question before revealing the answer. The third was a single interactive map, as the control. Each of two experiments had 300 participants.

The abstract is blunt: the effects on attitudes were "smaller than we expected." In the first experiment, both narratives made readers see migration as slightly less of a threat, by less than 2%. In the second experiment, the structured-narrative group saw migration as more of a threat than the other two groups. A clear structure does not guarantee readers move in the direction the author hoped.

## Which structures have evidence

Mapping these studies back onto the paper gives this table:

| Structure or genre in the paper | Later experiment | Result |
|---|---|---|
| Martini glass (story, then open) | Boy 2015 | The opening story did not increase exploration; time in exploration fell |
| Author-driven text and order | Sarma and Kay | About ten percentage points more facts recalled; free exploration added almost nothing |
| Annotated chart | Shao 2024 | Single-takeaway questions more accurate and faster; value lookups not faster |
| Slides vs scrolling or vertical page | McKenna 2017, Zhi 2019 | Comprehension tied or mixed; animation and linking affect engagement |
| Slide order | Hullman 2013 | Changing one thing at a time and parallel structure help readers remember order, not understand |
| Comic strip | Wang 2019 | More accurate than infographics in a small sample |
| Structured narrative to change attitudes | Liem 2020 | Small effects, possibly backwards |
| Partitioned poster, flow chart, drill-down | Few direct comparisons | Use them as the paper describes |

The overall direction: the author-driven half has evidence; the paper's hope that "tell the story first and readers will naturally explore" does not. This echoes "[Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en)": longer visits and more clicks do not mean readers understood.

## Is the paper still worth reading?

Yes, because it gave the field a shared vocabulary. Most of the follow-up studies above cite its seven genres, its author-driven versus reader-driven axis, and the martini glass, and several built their experimental conditions directly from its categories.

But know its limits. McKenna and colleagues point out that two works both called "slides" or "scrolling" can differ a great deal in progress cues, transitions, and controls. Naming the genre does not describe what readers actually experience. Most of the paper's examples are web pages from 2008 to 2010, when interactive graphics were still new. Newsrooms later moved toward fewer interactives and stopped hiding important content behind clicks; [the New York Times graphics desk](/posts/design/2026-12-10-infographic-nyt-graphics-en) is one example. Sarma and Kay also use their results to explain that shift.

The paper's most far-sighted part is the list of open questions at the end: how to mix author-driven and reader-driven elements depends on the data, the story, and the audience, and someone needs to measure readers. The experiments of the following decade have answered part of that.

## What it adds for people who make graphics

This series keeps asking how to get readers to actually understand a graphic. Segel and Heer pulled that question from a single chart to a sequence of frames: besides what each frame shows, you have to decide which path readers take and who decides it. Later experiments answer fairly consistently: if you want readers to take away a specific message, the author should lead. Free exploration is an extra for readers who want to dig deeper, not the way most people come to understand.

## How to use it

To lay out an explainer carousel or a scrollytelling piece with this paper, decide in this order:

1. **Write down the one sentence readers should take away.** If you can, make the opening author-driven: a fixed order and one line of explanation per frame. If you can't, you are still exploring the data; don't turn it into a story yet.
2. **One key point per frame, with the title stating that point.** Shao's results were clearest on single-takeaway questions; cram three conclusions into one chart and the benefit shrinks.
3. **Change only one thing between adjacent frames.** If you switch what is being compared, don't also switch the measure and the time span; readers liked moving forward in time best.
4. **Put the exploration area last, for readers who want more.** Don't expect an opening story to make readers start interacting; the key conclusions must be finished in the stem.
5. **If you want to change minds, measure once.** A structured narrative may do nothing, or backfire. Before publishing, ask a few target readers what they think after reading.

Something you can do tonight: open the last explainer carousel you made, and write at the top which of the seven genres it belongs to (genres can stack, as in "annotated charts inside a slide show"); then, next to each page, write the one sentence that page should leave readers with. Rewrite the title of any page where you can't write that sentence; split any page where you end up writing two or three.

## References

- [Segel, E., & Heer, J. (2010). Narrative Visualization: Telling Stories with Data. IEEE TVCG, 16(6), 1139–1148.](http://vis.stanford.edu/files/2010-Narrative-InfoVis.pdf) ([DOI](https://doi.org/10.1109/TVCG.2010.179))
- [IEEE VIS Test-of-Time Awards](https://ieeevis.org/year/2026/info/history/test-of-time-awards/)
- [Stanford CS448B Visualization (Fall 2025) course website](https://magrawala.github.io/cs448b-fa25/)
- [Boy, J., Détienne, F., & Fekete, J.-D. (2015). Storytelling in Information Visualizations: Does it Engage Users to Explore Data? CHI 2015.](https://inria.hal.science/hal-01133595/file/paper1717.pdf)
- [Sarma, A., & Kay, M. Tell don't just show: Explanatory narrative may improve recall more than exploratory interactivity in communicative visualization (manuscript)](https://abhsarma.github.io/pubs/MTOP2018.pdf)
- [Shao, H., et al. (2024). Data Storytelling in Data Visualisation: Does it Enhance the Efficiency and Effectiveness of Information Retrieval and Insights Comprehension? CHI 2024.](https://arxiv.org/pdf/2402.12634v2)
- [McKenna, S., Henry Riche, N., Lee, B., Boy, J., & Meyer, M. (2017). Visual Narrative Flow: Exploring Factors Shaping Data Visualization Story Reading Experiences. Computer Graphics Forum, 36(3).](https://sci.utah.edu/~vdl/papers/2017_eurovis_narrative-flow.pdf)
- [Zhi, Q., Ottley, A., & Metoyer, R. (2019). Linking and Layout: Exploring the Integration of Text and Visualization in Storytelling. Computer Graphics Forum, 38(3), 675–685.](https://visualdata.wustl.edu/files/linking.pdf)
- [Hullman, J., Drucker, S., Henry Riche, N., Lee, B., Fisher, D., & Adar, E. (2013). A Deeper Understanding of Sequence in Narrative Visualization. IEEE TVCG.](https://users.eecs.northwestern.edu/~jhullman/story_sequence_infovis_final.pdf)
- [Wang, Z., et al. (2019). Comparing Effectiveness and Engagement of Data Comics and Infographics. CHI 2019.](https://www.pure.ed.ac.uk/ws/files/78946952/Data_Comics_Study_CHI_2019_2_.pdf)
- [Liem, J., Perin, C., & Wood, J. (2020). Structure and Empathy in Visual Data Storytelling: Evaluating their Influence on Attitude. Computer Graphics Forum, 39(3), 277–289.](http://charlesperin.net/publis/2020_CGF_structure_empathy.pdf)
- [Clicked, Remembered, Understood Are Three Different Goals: What Engagement, Recall, Comprehension Tests and Behaviour Each Measure](/posts/design/2026-12-10-infographic-click-remember-understand-en)
- [Should a Chart Title State the Conclusion? Less Effort, Better Recall, and the Risk of Steering Readers](/posts/design/2026-12-10-infographic-conclusion-titles-en)
- [Where the Words Go: Direct Labels, Legends, Leader Lines and How Much to Annotate](/posts/design/2026-12-10-infographic-annotation-legends-en)
- [How The New York Times Graphics Desk Works: Division of Labor, Who Signs Off, and Three Rules for Fewer Interactives](/posts/design/2026-12-10-infographic-nyt-graphics-en)
