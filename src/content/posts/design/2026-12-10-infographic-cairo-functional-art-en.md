---
title: "What \"Form Follows Function\" Means for Charts: Cairo's The Functional Art, Functions Constrain Forms, the Visualization Wheel, and Why He Later Put Truth First"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, journalism]
lang: en
series:
  name: "Infographic Design"
  order: 17
tldr: "Cairo turns \"form follows function\" into \"function constrains form\": write down what the reader needs to do with the chart, and that task rules out a set of unsuitable chart types without choosing a single right answer for you. The remaining choices depend on who the readers are, weighed along the six axes of his visualization wheel. He admits these rules of thumb have no scientific validation, and four years later he put truth ahead of function: first make sure the data and the inference hold up, then worry about usefulness and looks."
description: "A reading guide to Alberto Cairo's 2012 The Functional Art, based on the officially released introduction, Chapter 1, most of Chapter 4 and the John Grimwade profile: graphics as tools, functions constrain forms, the six axes of the visualization wheel and three rules of thumb, Grimwade's counterpoint inside the same book, which claims later experiments support or qualify, and how Cairo revised himself in The Truthful Art and drafts of The Art of Insight."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-cairo-functional-art)

People who make charts keep getting stuck in the same place: the boss wants it to look nicer, readers want to get it at a glance, and it is unclear whose side to take. [Alberto Cairo](https://www.albertocairo.com/)'s first English book, *[The Functional Art](https://www.peachpit.com/store/functional-art-an-introduction-to-information-graphics-9780321834737)* (2012), offers an order of operations. First decide what readers need to do with the chart; that task rules out a set of charts that won't work. Then, among what is left, let the readers decide how much decoration and how much data.

Cairo came up through news graphics: he set up the interactive graphics department at the Spanish daily *El Mundo*, made graphics at the Brazilian weekly *Época*, and later moved to teaching; he wrote this book for his courses. This guide reads the officially released introduction, Chapter 1, most of Chapter 4 and the first profile (the publisher's [sample PDF](https://ptgmedia.pearsoncmg.com/images/9780321834737/samplepages/0321834739.pdf) and [Chapter 4 on Peachpit](https://www.peachpit.com/articles/article.aspx?p=1945331)), roughly a fifth to a quarter of the book. Chapters 2 and 3 are not public, so "function constrains form" and the "visualization wheel" are covered through the author's public remarks and reviews. There is no Traditional Chinese edition; the Simplified Chinese edition is titled *[不只是美](https://book.douban.com/subject/26289656/)*.

After reading you will be able to do one thing: write one sentence saying what the reader will do with your chart, use it to rule out chart types that can't do the job, then decide how much decoration and how much density.

## What Cairo sets out to show: understandable first, beautiful after

One sentence in the introduction is close to the thesis of the whole book:

> The first goal of an infographic is not to be beautiful just for the sake of eye appeal, but, above all, to be understandable first, and beautiful after that; or to be beautiful thanks to its exquisite functionality.

A graphic has to be understood first, and beauty comes after; at best, its beauty comes from working well. He had a concrete reason to say this. In Brazilian newsrooms, journalists and designers call graphics "arte" and often say "Vamos fazer uma arte!" ("Let's make a piece of art!"). In his view, the label leads people to put bells and whistles ahead of substance and to confuse infographics with illustration, and it lets traditional journalists treat graphics as ornaments that make a page look lighter.

The title is his answer. A journalist can borrow techniques from fiction without letting the story become fiction; graphics can borrow from art, but first of all they have to be useful: "a functional art".

The introduction makes one more claim that comes back later. Some people treat infographics and data visualization as two different things: the first tells a story the designer has shaped, the second gives readers tools to find stories themselves. Cairo puts both on one continuum from "presentation" to "exploration". Any chart both presents and lets readers explore; only the balance differs.

## A graphic is a tool: one chart in a bestseller

Chapter 1 uses one example to show what "tool" means. Cairo read Matt Ridley's bestseller *The Rational Optimist*. One chapter argues that fertility in rich countries has been edging up, fertility in poor countries keeps falling, and the world will eventually converge on about 2.1 children per woman. That argument badly needs charts, yet the chapter has just one line chart of world population growth. Cairo's verdict: it is "simple and clear, but also insufficient to support the claims Ridley makes." A single global average line cannot show where rich and poor countries are each heading.

So he downloaded country-level fertility data from the UN website and charted it in a free spreadsheet program. With only Spain and Sweden plotted, the steep fall in Spain after 1970 is obvious at a glance. With more than a hundred countries plotted, the chart turns into what he calls "this colorful spaghetti dish", and nothing is visible. His fix was to turn most countries light gray and leave them in the background, highlighting only a few rich and poor countries: "what you show can be as important as what you hide." The gray lines stay because together they still show the overall decline.

He then drew two scatter plots to check the causes Ridley proposed. Each dot is a country; the horizontal axis is fertility, and the vertical axis is average income in one chart and the share of girls among middle-school students in the other. The dots run roughly from upper left to lower right: the further right (more children), the lower the dot (lower income, fewer girls in school). That shows the two move together, not which causes which, and Cairo's conclusion is modest: Ridley's hypotheses "seem to have some basis after all." The whole exercise took "three or four hours of work". His point to opinion writers: if you don't let readers see your data and check it, why would they trust you?

So "function", in his usage, is what readers need to accomplish with a chart. Ridley's chart is neither ugly nor wrong; it simply cannot do what readers need, which is to check the author's claim. The end of Chapter 1 spells this out: each information graphic is a tool, a device "whose aim is to help an audience complete certain tasks." Its beauty therefore comes from "the careful and restrained tinkering of the engineer," not from the painter's free self-expression.

## "Form follows function" becomes "function constrains form"

"Form follows function" is an old slogan from architecture and industrial design, and Chapter 2 devotes a whole chapter to it. The chapter is not public, but Cairo summarized the point in the [publisher's podcast interview](https://www.peachpit.com/articles/article.aspx?p=1951176):

> I don't usually say that function determines the form a graphic should adopt … but I usually say that function constrains the variety of forms that the data can adopt.

His example: to let readers compare unemployment rates across US states accurately, a bar chart beats a bubble chart, because people compare lengths more accurately than areas. The weight is on "constrains". Function does not pick the one correct chart; it only removes the charts that cannot do the job. Among what is left, such as bars, dot plots or a sorted table, you choose according to the readers and the setting.

In his 2012 review, [Robert Kosara](https://eagereyes.org/blog/2012/review-alberto-cairo-functional-art) wrote that if you take only one thing away from the book, it should be the idea that function constrains form.

## The visualization wheel: the same data at either end

Once function has ruled out some charts, how do you choose among the rest? Cairo's tool is the "visualization wheel": six axes, each running between two opposite tendencies, on which you place your chart. The diagram below uses the fertility example from Chapter 1 to show what the same data looks like at either end of the wheel.

```diagram
title: The same fertility data at the two ends of the visualization wheel
desc: Left, the decoration end: one declining global-average line, a big word and an illustration slot, saying only that fertility is falling. Right, the function end: one line per country, most in gray as background, with Spain and Sweden highlighted so readers can compare the two and still see the overall trend.
caption: Schematic, not real data. The right-hand treatment follows the fertility example in Chapter 1 of the book.
---
<svg viewBox="0 0 640 336">
  <line class="dg-rule" x1="320" y1="16" x2="320" y2="320"/>

  <text class="dg-heading" x="164" y="30" text-anchor="middle" dominant-baseline="central">Decoration end</text>
  <text class="dg-sub" x="164" y="54" text-anchor="middle" dominant-baseline="central">One average, big type, artwork</text>
  <rect class="dg-box dg-box--ghost" x="36" y="76" width="104" height="60" rx="6"/>
  <text class="dg-sub" x="88" y="106" text-anchor="middle" dominant-baseline="central">Illustration</text>
  <text class="dg-big" x="232" y="106" text-anchor="middle" dominant-baseline="central">Falling!</text>
  <line class="dg-axis" x1="36" y1="290" x2="296" y2="290"/>
  <g class="dg-c-s1">
    <polyline class="dg-plot-line" points="40,160 90,172 140,190 190,210 240,228 290,242"/>
    <text class="dg-sub dg-text--series" x="290" y="266" text-anchor="end" dominant-baseline="central">World average</text>
  </g>
  <text class="dg-small" x="164" y="314" text-anchor="middle" dominant-baseline="central">One dimension, light, decorated</text>

  <text class="dg-heading" x="476" y="30" text-anchor="middle" dominant-baseline="central">Function end</text>
  <text class="dg-sub" x="476" y="54" text-anchor="middle" dominant-baseline="central">A line per country, two in color</text>
  <line class="dg-axis" x1="344" y1="290" x2="560" y2="290"/>
  <g class="dg-c-muted">
    <polyline class="dg-plot-line dg-plot-line--thin" points="344,110 386,130 428,170 470,210 512,240 554,260"/>
    <polyline class="dg-plot-line dg-plot-line--thin" points="344,90 386,100 428,140 470,190 512,230 554,255"/>
    <polyline class="dg-plot-line dg-plot-line--thin" points="344,150 386,160 428,180 470,215 512,245 554,262"/>
    <polyline class="dg-plot-line dg-plot-line--thin" points="344,130 386,150 428,200 470,230 512,250 554,258"/>
    <polyline class="dg-plot-line dg-plot-line--thin" points="344,170 386,175 428,190 470,220 512,238 554,250"/>
    <polyline class="dg-plot-line dg-plot-line--thin" points="344,100 386,125 428,160 470,200 512,235 554,265"/>
  </g>
  <g class="dg-c-s1">
    <polyline class="dg-plot-line" points="344,230 386,240 428,245 470,250 512,248 554,244"/>
    <text class="dg-sub dg-text--series" x="566" y="240" dominant-baseline="central">Sweden</text>
  </g>
  <g class="dg-c-accent">
    <polyline class="dg-plot-line" points="344,205 386,200 428,198 470,240 512,275 554,272"/>
    <text class="dg-sub dg-text--series" x="566" y="274" dominant-baseline="central">Spain</text>
  </g>
  <text class="dg-small" x="452" y="314" text-anchor="middle" dominant-baseline="central">Many dimensions, dense, abstract</text>
</svg>
```

The six axis names come from the table of contents; what each means is explained from how Chapter 4 uses them:

| Axis | The question | One end | Other end |
|---|---|---|---|
| Abstraction–Figuration | What you draw with | Symbols such as bars, dots and lines | Illustrations, human figures |
| Functionality–Decoration | Who gets the space | Data and explanation | Effects and artwork |
| Density–Lightness | How much data | Many countries, many years | One or two numbers |
| Multidimensionality–Unidimensionality | How many relationships readers can see | Compare countries, see the trend, spot exceptions | One thing only |
| Originality–Familiarity | Is the chart type itself new | Rare forms such as radar charts | Familiar bars and lines |
| Novelty–Redundancy | Is everything on the chart new information | Every element carries new data | Some elements repeat or explain, such as a how-to-read note or a legend |

The last two are easy to confuse. Originality–Familiarity is about the form: has the reader seen this kind of chart before? Novelty–Redundancy is about the content: how much of what's on the chart is new data, and how much helps readers read it. Chapter 4 ties the two together: the more original the form, the more redundancy and explanation it needs.

The first two figures in Chapter 4 also sit at opposite ends. One is a revenue chart for a fictional toy company: a single revenue line wrapped in bright special effects, a crowded picture that says only one thing, how revenue changed. The other is a set of scatter plots using data from *The Spirit Level*, showing how income inequality across countries relates to indicators such as teenage pregnancy and homicide; spartan, highly abstract and data-rich. He prefers the scatter plots, and not because of style. The revenue chart "wastes too much real estate (and the designer's time) on things that don't help readers understand the figures"; that space could have compared the company with competitors, or explained why revenue swung so much. He is also candid that for the revenue chart he assumed readers don't care about information without bells and whistles, while for the scatter plots he assumed they already cared about inequality. Where a chart belongs on the wheel depends on how you see your readers.

## His three rules of thumb

The second half of Chapter 4 demonstrates how Cairo uses the wheel. He says up front that these are personal rules based on intuition and experience, so "don't expect them to have any scientific validity."

**Rule one: put in a bit more data than your instinct says, then layer it.** His wording is to move the chart "at least 10 percent toward the multidimensionality and density end". The book gives no way to compute that; in practice it means adding one more layer that readers can use. For the revenue chart, that could be a line for competitors or for the whole market, so readers can see whether the company followed the market or had problems of its own. His reason is that newsrooms routinely underestimate readers; he has heard "Our readers don't read complex graphics" far too often. The extra data goes in layers. The outer layer is a summary, such as an intro, averages or the headline figures, telling readers how to read what follows; inner layers hold more data; then you set the reading order. His example is *Época*'s interactive graphic on Brazilian representatives' telephone spending. The headline, the total and the top ten spenders sit in the outer layer; readers who want their own state or a particular representative click further in.

**Rule two: structure first, decoration later.** He criticizes a *GOOD* magazine map, "Driving Is Why You Are Fat". Each state gets a little figure of a different girth, fun and nice-looking; but to find the states with the highest obesity rates you have to memorize them one by one. He calls it "all about presentation", no help for exploring the data, and suggests a bar chart for comparisons or a scatter plot for the link between driving and obesity. He does not oppose human-figure icons, and calls [Neurath](/posts/design/2026-12-10-infographic-neurath-isotype-en)-style pictograms "more than acceptable" depending on audience and publication. His warning is that the figurative road can infantilize the data and patronize readers as though they aren't very bright.

**Rule three: the less common the form, the more explanation.** He supports trying new chart types now and then, because it teaches readers to recognize more kinds of charts. When he wrote the book, he noted that scatter plots and slopegraphs had been rare in the media a decade earlier and were now almost as common as bar charts. The condition is that you explain how to read them. After Brazil's 2010 presidential election, *Época* ran a radar chart that someone in the newsroom nicknamed the "horoscope chart": each radius is a state, arranged by its position on the map, and three colored lines show the three candidates' vote shares. Because the form was unusual, it came with a full paragraph on how to read it.

All three rules share one floor, which Chapter 4 puts this way: "graphics should not simplify messages. They should clarify them." His counterexample is a huge 3D chart that could shrink to a third of its size without losing anything relevant; once it has grabbed attention, its message would fit in one line of text.

Beauty's place in this order is clear. Luiz Iria, infographics director at a Brazilian magazine group, wants readers to turn the page and have the graphic hit them like an explosion. Cairo agrees every chart maker wants that effect, but what makes readers sit up differs from audience to audience: a popular-science magazine's style would be wrong for *The Economist*. He also names another benefit of beauty: meaningful beauty puts people in a better mood, makes them more patient while learning to read a graphic, and helps memory.

## The counterpoint inside the book: readers are not data analysts

The ten profiles at the end take up about a third of the book. The first is John Grimwade, graphics director of *Condé Nast Traveler*, whose view contrasts with "add more data and let readers explore":

> Many visualization designers try to transform the user into an editor. … Not all readers are data analysts!

He sees many interactive graphics packed with bubbles, filters and sliders that expect readers to find the story themselves. He prefers to lay out the basic facts in order first, then let those who want more explore, as in [Hans Rosling's talks](/posts/design/2026-12-10-infographic-rosling-bubbles-en) and [*The New York Times*' interactives](/posts/design/2026-12-10-infographic-nyt-graphics-en). The *Times* puts a layer of explanation in front of its interactive graphics, which its designers call the "annotation layer". Without it, however beautiful the graphic, readers are left asking what it has really told them.

The two are not really opposed. Cairo's layering also starts with a summary; he just cares more about the layers behind it. Grimwade's point is that most readers stop at the first layer, so it has to stand on its own. He also offers a habit: sketch the structure in pencil first, rather than drawing a box in a graphics program, dropping a big illustration in the middle and arranging everything else around it.

## What later experiments support and qualify

Several of these claims have since been tested:

- **Bars are more accurate than bubbles.** Supported, with conditions. [The Cleveland & McGill ranking experiments](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock-en) and later replications show that when readers estimate exact proportions, position and length beat area; change the task to finding the maximum or judging correlation and the ranking shifts. Cairo's state-unemployment example falls within the range where it holds.
- **Beauty helps memory.** Half right. [Bateman's 2010 experiment with illustrated charts](/posts/design/2026-12-10-infographic-bateman-useful-junk-en) found people remembered more of the embellished versions later; in four replications by another team in 2023, the long-term advantage disappeared in the online-form version. [Borkin's memorability studies](/posts/design/2026-12-10-infographic-borkin-memorability-en) show that memorable is not the same as understood. Putting beauty after function still stands; "beauty helps memory" needs a discount.
- **Let readers explore deeper.** Most readers don't click. [The comparison of scrolling, clicking and static charts](/posts/design/2026-12-10-infographic-scroll-click-static-en) collects the experiments and click data, and Gregor Aisch, profiled in the book, later warned against hiding important content behind clicks. That is closer to Grimwade: the outer layer has to stand on its own.
- **Figuration infantilizes data.** Cairo himself co-authored a 2021 experiment on human-figure pictographs. [Burns and colleagues](/posts/design/2026-12-10-infographic-neurath-isotype-en) compared pictograph and geometric-shape versions of infographics and found no difference in how accurately readers read values or drew conclusions. The study measured accuracy, not whether readers felt talked down to; but at least for reading accuracy, pictographs did not make data harder to read.

"Add 10 percent" and the three-layer structure lack scientific validity by the author's own account, and no experiment has tested them directly.

## Cairo later put truth first

In [*The Truthful Art*](/posts/design/2026-12-10-infographic-cairo-truthful-art-en), published four years later, Cairo lists five qualities of great visualizations: truthful, functional, beautiful, insightful and enlightening (see his 2014 [blog post](http://thefunctionalart.blogspot.com/2014/09/a-truthful-art.html)). [Interviewed in 2016](https://infogram.com/blog/interview-alberto-cairo-and-the-truthful-art/), he said the book about truth should have come first: "striving to be truthful is paramount." Reasoning mistakes show up in the media every day, "and that, by the way, I've made myself. Every single one of them." In a 2022 [draft](http://thefunctionalart.blogspot.com/2022/11/idealism-and-pragmatism-in-visualization.html) from his next book he went further: being clear or efficient is not a property of the chart itself; what matters is "whether actual people can make sense of it, learn from it, or enjoy it."

For chart makers, the two points add up to this: before function there is one more gate, whether the data and inference hold up; after function, choices are judged by whether real readers understand.

## Is the book still worth reading?

Yes, and you can start with the free parts. The introduction, Chapter 1 and most of Chapter 4 are public, and the argument and working method are all there; to see what "function" means, the Ridley example in Chapter 1 is enough.

It also shows its age. Kosara's review notes that most examples are print graphics, and the interactive cases stop around 2010. The ten profiles are the part Kosara especially recommends: Grimwade, *National Geographic*, *The New York Times* and others include sketches and process, and he says process is really underappreciated in visualization. Only the Grimwade profile is public; for the rest you need the book.

The visualization wheel works best as shared vocabulary. When a designer and an editor argue that a chart is "too busy" or "too dry", they can say "too much decoration" or "too little data" instead. Cairo said these rules have no scientific validity, so a position on the wheel is the designer's judgment, not a measured number.

## Write the function first, then decide how beautiful

Before making a chart, decide whether it needs to be clicked, remembered or understood (see the [series overview](/posts/design/2026-12-10-infographic-design-series-intro-en) and "[Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en)"). After that decision, Cairo's approach comes down to five steps:

1. **Write one sentence of function.** Use a verb for what the reader will do with the chart: "compare unemployment rates across states", "check whether fertility is converging", "find my own state's representative". If you can't write the verb, you are not ready to pick a chart.
2. **Use the function to rule out chart types.** Drop what can't do the job. To compare magnitudes, drop charts that encode size as area or angle, such as pie charts, donut charts and bubble charts (see "[What Goes Wrong with Pie Charts, 3D and Area Icons](/posts/design/2026-12-10-infographic-pie-3d-area-en)"); to see how two numbers relate, drop maps with one little icon per state. More than one option will remain, and that is normal.
3. **Let the readers set the decoration and the amount of data.** Who reads it, and where, decides how much decoration, how much data and whether to use an unusual form. Write down your assumptions about readers, the way Cairo admitted different assumptions behind the revenue chart and the scatter plots.
4. **Make the first layer stand on its own.** However many layers follow, the outer layer's title, numbers and annotations must answer the sentence from step 1 by themselves.
5. **Add beauty last.** For each decorative element, ask whether its space could carry one more point; the rarer the form, the more explanation you write.

Before all of this sits the gate Cairo added later: do the data and the inference hold up? Seen from that angle, Ridley's chart failed it too: one global average line cannot carry the claim the author was making.

## Something to do tonight

Open a chart you made recently and write next to it: "The reader uses this to ___", filling the blank with a sentence that starts with a verb, such as "find the month with the highest churn". Then ask two questions: can this chart actually do that? Which part of the chart isn't helping the reader do it? If the chart can't do the job, change the chart type; if some part isn't helping, shrink or remove it and use the freed space for one sentence of annotation.

## References

- Cairo, A. (2012). *The Functional Art: An Introduction to Information Graphics and Visualization*. New Riders. [Official sample PDF](https://ptgmedia.pearsoncmg.com/images/9780321834737/samplepages/0321834739.pdf) (table of contents, introduction, Chapter 1, Profile 1 John Grimwade)
- Cairo, A. (2012-10-03). [The Infographics Complexity Challenge: Presentation and Exploration](https://www.peachpit.com/articles/article.aspx?p=1945331) (most of Chapter 4, published by Peachpit)
- Cairo, A., & Aldrich-Ruenzel, N. (2012-10-16). [Author Talk: Alberto Cairo on the Functional Art of Infographics (Podcast Transcript)](https://www.peachpit.com/articles/article.aspx?p=1951176)
- Cairo, A. (2012-10-26). [Read more pages of "The Functional Art" for free](http://thefunctionalart.blogspot.com/2012/10/read-more-pages-of-functional-art-for.html)
- Cairo, A. (2014-09). [A Truthful Art](http://thefunctionalart.blogspot.com/2014/09/a-truthful-art.html)
- Veloso, T. (2016). [Interview: Alberto Cairo and The Truthful Art](https://infogram.com/blog/interview-alberto-cairo-and-the-truthful-art/) (Visualoop interview republished by Infogram)
- Cairo, A. (2022-11-28). [Idealism and pragmatism in visualization](http://thefunctionalart.blogspot.com/2022/11/idealism-and-pragmatism-in-visualization.html) (early draft from *The Art of Insight*)
- Kosara, R. (2012-10-09). [Review: Alberto Cairo, The Functional Art](https://eagereyes.org/blog/2012/review-alberto-cairo-functional-art). eagereyes.
- Few, S. (2012-09-27). [Here at Last, "The Functional Art"](https://www.perceptualedge.com/blog/?p=1356). Perceptual Edge.
- [Catalog entry for 不只是美](https://book.douban.com/subject/26289656/) (Simplified Chinese edition, translated by Luo Hui and Li Lihua, Posts & Telecom Press 2014; in Chinese)
- Related posts on this site: [Infographic Design: Series Overview](/posts/design/2026-12-10-infographic-design-series-intro-en), [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en), [How "Position Beats Angle" Was Measured](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock-en), [Are Embellished Charts More Memorable?](/posts/design/2026-12-10-infographic-bateman-useful-junk-en), [What Makes a Chart Memorable](/posts/design/2026-12-10-infographic-borkin-memorability-en), [Scroll, Click, or One Static Chart](/posts/design/2026-12-10-infographic-scroll-click-static-en), [Why Pictographs Come in Rows of Little People](/posts/design/2026-12-10-infographic-neurath-isotype-en)
