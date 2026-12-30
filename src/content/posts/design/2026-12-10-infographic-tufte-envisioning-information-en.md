---
title: "Rearranging a Crowded Chart: Tufte's Envisioning Information on Escaping Flatland, Micro/Macro Readings, Layering, and Small Multiples"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, design]
lang: en
series:
  name: "Infographic Design"
  order: 21
tldr: "Tufte's Envisioning Information offers four ways to fit multivariate data onto a flat surface: add dimensions to the plane, show overview and detail in one display, separate layers of data and scaffolding, and repeat one design as small multiples. Evidence on small multiples depends on the task: overlaying or animating helps when readers must find the biggest mover between two series, while accuracy falls as the number of panels grows."
description: "Edward Tufte's 1990 Envisioning Information through its four core ideas—escaping flatland, micro/macro readings, layering and separation, and small multiples—checked against the author's published chapters, two 1991 reviews, and small-multiples experiments from 2019 to 2025, with a practical procedure for rearranging a crowded chart."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-tufte-envisioning-information)

[Edward Tufte](https://www.edwardtufte.com/about/) is a statistician and Professor Emeritus of Political Science, Statistics, and Computer Science at Yale. *[Envisioning Information](https://www.edwardtufte.com/book/envisioning-information/)*, published in 1990 by his own press, Graphics Press, is his second book on presenting data. The official book page calls it "the most design-oriented of Edward Tufte's books." Reviewer Patrick Wilson likewise noted that the earlier *The Visual Display of Quantitative Information* dealt with statistical graphics, while this one widened the scope to maps, timetables, electrocardiograms, computer interfaces, courtroom exhibits—all kinds of multivariate information displayed on paper or screen.

This guide does not read the whole book. It reads Tufte's official book page and notebook, four chapters that are publicly readable online (chapters 1–4), two academic book reviews from 1991, and three experimental studies of small multiples. Chapters 5 and 6, on color and narratives, are known here only through the reviews, so they are left at that; what follows covers the four core claims, the discussion they set off, and a procedure for rearranging a chart.

After reading, you can do two things. Take a chart stuffed with series or numbers, separate data, grid, and annotation, then decide whether it should become small multiples and redraw it once. And when someone says "small multiples are the best design," ask what comparison the reader has to make before choosing side-by-side panels, overlays, or animation.

## What the book sets out to show: the plane is too small for the data

Chapter 1 opens by admitting a basic constraint: the world is three-dimensional, dynamic, and multivariate, while paper and screens are two-dimensional. *Envisioning* means seeing in the mind and also drawing information so others can see it. The book's job is to keep the extra dimensions alive on a flat surface.

> Escaping this flatland is the essential task of envisioning information—for all the interesting worlds (physical, biological, imaginary, human) that we seek to understand are inevitably and happily multivariate in nature. Not flatlands.

This passage comes from the publicly posted chapter 1, "[Escaping Flatland](https://www.labster8.net/wp-content/uploads/2013/11/tufte-Esc-Flatland.pdf)" (p. 13). "Escaping flatland" takes two routes: represent more dimensions on the same plane, and raise data density—how much information fits per unit area. The official book page lists the topics: escaping flatland, color and information, micro/macro designs, layering and separation, small multiples, and narratives. The four moves below all serve those two routes.

Writing in 1991 for the *[Knowledge Engineering Review](https://maxapress.com/data/article/ker/preview/pdf/S0269888900005713.pdf)*, D. Van Laar described the book as a series of demonstrations meant to break out of flatland and explain complex multidimensional information clearly and compellingly. In his *[College & Research Libraries](https://crl.acrl.org/index.php/crl/article/viewFile/14648/16094)* review, Patrick Wilson read the book as standing against the view that words are the primary tool of thought and graphics merely decoration. Both reviewers observed that Tufte persuades by setting good examples against bad ones rather than by quantifying which design performs better.

## Escaping flatland: adding a second and third variable to one plane

The method of chapter 1 is plain: if the data has more variables, give the plane more axes instead of deleting variables. Tufte examines Galileo's hand-drawn sunspot records, a 1937 graphical timetable for a Java railroad, a Japanese newspaper weather cross-section, and a computer-generated smog map of Los Angeles. The smog display arrays three pollutants and four times of day into twelve small maps. Each map has 2,400 cells, for 28,800 readings across the twelve; the maps themselves become entries in another matrix, so one sheet carries space, time, pollutant, and concentration at once.

His term for this is information resolution: the same plane gains extra axes that can be read together, answering more questions at once. A graphical timetable puts time across the top and stations down the side; diagonal lines trace each train's path, so the whole page shows the density of service while one diagonal shows the stops of a single train. The tabular examples work the same way. A law-school admissions table crosses college grades with admissions-test percentiles and puts applicant counts and admitted counts in each cell; repeat the table several times and a third and fourth variable fit on the same page.

The move for a chart maker is to ask how many dimensions the chart currently uses, then name the missing variable. Common ways to add it: repeat one map as a matrix by time or category, put categories into rows and columns, or place a cross-section or second viewpoint on the same figure. The cost is that readers must spend a moment learning how to read the first panel; a well-made design lets them learn it once and read the rest.

## Micro/macro: totals from afar, individual marks up close

Chapter 2, "[Micro/Macro Readings](https://ocw.ui.ac.id/pluginfile.php/1323/mod_folder/content/0/37-65_EDWARD%20TUFTE__Envisioning_Information.pdf)," asks the opposite question: can one display give both an overview and the detail? It opens with a 1989 isometric map of Manhattan carrying 1,686 names of buildings, stores, and parks plus 657 street addresses. Tufte notes the detail is rich enough for readers to find their own office window, while the city still reads as a coherent whole. From this he draws a counterintuitive strategy: "To clarify, add detail." Detail makes a display clearer, provided it is properly arranged.

Other examples: the Vietnam Veterans Memorial, whose 58,000 names on black granite blur from a distance into a single gray mass and resolve up close into individuals, ordered by date of death so visitors can find the panel for their own tour of duty. A Japanese Shinkansen graphical timetable works the same way: each diagonal is one train, the whole page shows the peaks and troughs of service, and one line shows where that train stops. Tukey's stem-and-leaf plot makes every digit a mark that states its value while building the overall distribution. A space-debris image uses 7,000 dots to show the total and the orbital positions at once.

Tufte argues that cleanliness bought by removing detail is often just lost information. He turns the "information overload" question around: confusion comes from bad design, not from having too much data. He wrote the same sentence in both chapters 2 and 3:

> Clutter and confusion are failures of design, not attributes of information.

The test for a micro/macro design is whether readers can see the overall quantity or pattern first, then drop down to the single mark they need. If the overview and the detail sit on separate pages, slides, or figures, readers must remember the previous view while comparing, which adds cognitive load. Tufte's usual solution is not smaller type but making one mark do two jobs: the same line is both one train and part of the timetable's larger rhythm.

## Layering and separation: push grids, boxes, and notes behind the data

Chapter 3, "[Layering and Separation](https://people.cs.rutgers.edu/~mdstone/pointers/tufte-envisioning-information-ch3.pdf)," is the most immediately actionable of the four moves. Tufte starts from Josef Albers's "1 + 1 = 3": put two elements together and they produce boundaries, shadows, or textures that belong to neither element. Grids, frames, bold type, and data lines interact the same way, generating patterns the designer never intended.

His negative example is a New Jersey Transit commuter timetable. A heavy grid fights the type and creates a stripy texture, and the most prominent spot at the top holds the four-digit train number that no passenger uses. In the redesign, New York departure times move to the top, the grid quiets down, and row separators become tiny leader dots. From a distance those dots read as a gray line: enough to separate one row from the next without becoming a wall. A similar example is an electrocardiogram: a thick grid swallows the trace; once the grid is screened down, twelve monitoring leads are readable. His verdict in the chapter is blunt: "Gray grids almost always work well… Dark grid lines are chartjunk." His own bus-schedule route map, described on his website notebook, sets a gray grid at ten-minute intervals so riders can interpolate arrival times by eye.

More examples: in Nolli's 1748 map of Rome, heavy ink on the river makes bridge names and a small boat vibrate, and muting the river brings the names forward. A New York map removes 460 lamp-whiskers, leaving small spots of saturated color only where they carry information. In a computer plot, glowing white dots appear at every grid intersection; those grid lines take up 18% of the drawing. All of these make one move: split the display into a data layer, a scaffolding layer, and an annotation layer. The scaffolding's job is to help readers locate things, not compete with the data.

He writes that layering data is often achieved by subtracting weight: create a hierarchy of visual effects that roughly matches the importance of the content. Type and lines behave the same way. Putting a little box around each word creates a white stripe between the word and the box. Annotation can sit beside the data in a second color or a lighter line, the way red commentary sits alongside black calligraphy. How much decluttering alone improves comprehension is a separate question: a later [review](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf) found mixed evidence for the data-ink prescription. Layering and separation have clear examples and design reasoning; they do not yet have direct reader experiments showing that the exact intervention raises understanding.

## Small multiples: repeat one design so the eyes can compare

Chapter 4, "[Small Multiples](https://blogs.ischool.berkeley.edu/i247s12/files/2012/01/EnvisioningInformationChap4.pdf)," is the most cited chapter. It opens with a short question:

> At the heart of quantitative reasoning is a single question: Compared to what?

Small multiples repeat one design across many small panels, indexed by category or label, sequenced over time, or ordered by a quantitative variable not used in the single image itself. Each panel is postage-stamp size, and the whole set sits within the eyespan so the eyes can jump between panels and compare directly. Tufte stresses constancy of design: every panel uses the same scale, symbols, and colors, so the change is in the data and not in the data frames. Learn to read one panel and you can read them all without re-decoding a legend or layout each time. He declares that for a wide range of data presentation problems, small multiples are the best design solution.

Examples in the chapter include Huygens's 1659 drawing of Saturn, with 32 Saturns arrayed across three-space and two observers, tying Earth's orbit, Saturn's orbit, and telescopic appearances into one figure; four maps of Chinese poets' birthplaces across four dynasties, showing a shift toward the southeast and concentration in a few regions; and a neurometric display arrayed as a matrix, with diagnostic groups as rows and frequency bands as columns. He also includes a counterexample: a map of Matsu temples stranded on the two preceding pages, out of reach of the poets' maps. His conclusion: "Comparisons must be enforced within the scope of the eyespan."

Small multiples work not because the pictures get smaller but because the repeated frame is held constant and change is left to the data. To draw them well, pick the variable that indexes the panels, then mute every repeated element—train outline, base map, panel border—so what actually differs stands out. In the railroad signal-light example, the redrawing fades the repeated train outline and brings forward the changing light colors. Tufte demonstrates the same idea in a note on his own website: one timetable design repeated across small panels lets a viewer see the rhythm of a whole system from afar and one trip up close.

## How the book argues: curated examples carry four claims

Back to Tufte's method. He rarely runs experiments and seldom reports sample sizes; his evidence is a curated set of historical cases plus redrawn before-and-after versions. Chapter 3 puts the New Jersey timetable, the electrocardiogram, and the Nolli map side by side: first the bad version, then the good one, so the reader sees the difference. Both reviewers noticed the style. Van Laar said the book "avoids the trap of being fanatically prescriptive" and only suggests solutions by illustrating good and bad methods, though he also called it "perhaps its academic inferior." Wilson said the new book adds little to the theory of the first and mainly extends its range to all kinds of information and to color.

The book is itself a design demonstration. The [official page](https://www.edwardtufte.com/book/envisioning-information/) cites 400 illustrations printed in six to twelve colors and seventeen awards for design and content; Wilson counted the printing units and said the book was "irresistibly beautiful." In other words, half of Tufte's case is made by the book's own pages: paper, type, white space, and color enact the hierarchy and density he advocates. That is a powerful form of persuasion, but it remains the author's claim rather than experimental evidence. Read the four moves as four good questions, not four settled laws.

## What later studies found: when small multiples are faster, and when they give way

Once small multiples were put into experiments, the findings turned out to be more conditional than the book's assertion. Three studies each qualify it from a different angle.

**To find the biggest mover between two datasets, overlays and animation can do better.** [Ondov, Jardine, Elmqvist, and Franconeri (2019)](https://ondovb.github.io/assets/pub/face2face.pdf) in *IEEE TVCG* recruited 200 crowdworkers and compared five arrangements across two comparison tasks: identifying the maximum change (the "biggest mover") between two series, and judging which pair of series was more correlated. The arrangements were stacked small multiples, adjacent small multiples, mirrored small multiples, overlaid charts, and animated transitions. Part of the result confirmed old experience: overlaid beat adjacent, and adjacent beat stacked. But for bars on the biggest-mover task, animated bars and overlaid bars both beat standard small multiples; for slope charts, overlaid was best and animation had no advantage; for the correlation task with bars, mirrored small multiples were best, and animation did not help. The authors conclude that no arrangement is ideal for every task and that each has strengths; their study compared only two series at a time, so it does not extend directly to many series.

**On phones, small multiples are usually faster for comparing trends.** [Brehmer, Lee, Isenberg, and Choe (2020)](http://petra.isenberg.cc/publications/papers/Brehmer_2020_ACE.pdf) in *IEEE TVCG* asked 96 crowdworkers to perform nine trend-comparison tasks on their own phones, comparing a static small-multiples scatterplot with an animated scatterplot. Small-multiple users finished seven of the nine tasks faster. Accuracy depended on the task: some tasks favored small multiples and others favored animation. Animation users reported slightly higher confidence, so the animation stayed appealing even without a clear accuracy edge. The authors interpret the patterns as tentative hypotheses: small multiples may better support judgments of length and angle, while animation may better support trajectory reversals and direction-of-motion outliers. They also recall Robertson et al. (2008), which found small multiples faster and more accurate in an analysis context, while animation was faster and more fun in a presentation context.

**More panels is not automatically better.** The 2025 *[Examining Limits of Small Multiples](https://ieeevis.org/year/2024/program/paper_v-tvcg-20243372620.html)* reports two online studies (n = 141 and n = 360) plus an eye-tracking follow-up (n = 5), using line-chart small multiples for seven energy-grid tasks, with frame counts in the first experiment ranging from two to seventy. Accuracy declined linearly as frames increased, and the decline was not fully explained by frames becoming smaller; the authors point to visual search demands. Highlighting specific frames mitigated some difficulty but did not eliminate it. Only the official IEEE VIS abstract was read here, so methodological detail is limited, but the direction is clear: the comparison advantage of small multiples has a capacity limit, and the number of panels is itself a design variable to decide.

Put those three results back beside Tufte's claim. Small multiples do well for many series with long-term trends, and for trend comparison on small screens; that part finds support. The sentence that they are "the best design solution" for a wide range of problems becomes task-dependent under experiment. If the task is to pick the biggest change between two series, an overlay or animation may beat small multiples. If there are so many panels that the eyes must search through them, cut panels or highlight the ones that matter. Layering and separation remain a design principle illustrated by cases; their direct experimental evidence is thinner than that for small multiples.

## Is the book still worth reading today

Yes, with a task in mind. Stanford's visualization course [CS448B](https://magrawala.github.io/cs448b-fa25/) in 2025 still lists Tufte's first two books as required texts. The book's value is the vocabulary it gives practitioners: flatland, micro/macro, layering, small multiples. Take a crowded chart today and ask, "compared to what?", "which part is overview and which is detail?", "is the grid as dark as the data?", "are the panels I need to compare outside my eyespan?" These questions remain useful and immediately actionable.

It is not a summary of experimental evidence. The book has no sample sizes or control groups, and its examples are chosen by the author; the "best solution" claim for small multiples has since been qualified into task dependence. If you read it for practice, treat chapters 3 and 4 as a working manual for rearranging a chart: chapter 3 for separating layers, chapter 4 for making small multiples and keeping comparisons inside one eyespan. Chapters 1 and 2 are more like a tour through design history, showing how a plane can be stretched and how detail can coexist with an overview. Chapters 5 and 6, on color and narratives, are not covered here beyond what the reviews summarize.

## Back to the series question: ask "compared to what?" before choosing a form

This series keeps asking how to turn numbers and concepts into charts readers can understand, and how much evidence sits behind each rule. *Envisioning Information* adds a step before form selection: decide what comparison the chart asks the reader to make. Tufte's "Compared to what?" and this site's "[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form-en)" (write the judgment the reader has to make, then choose the form) say the same thing in two ways. First decide whether readers are comparing across time, categories, gaps, or distributions; then choose whether to split into small multiples.

The relation to "[讓重點跳出來：聚焦勝過去雜訊，一個重點、一個強調色、其餘灰](/posts/design/2026-12-10-infographic-focus-over-declutter-en)" is also worth separating. Tufte's layering and separation supplies concrete moves for quieting the scaffolding and bringing the data forward; later [experiments](https://par.nsf.gov/servlets/purl/10350268) remind us that decluttering alone may not improve recall, and that conclusion titles, highlight colors, and annotations are needed to tell readers where to look. Use them together: separate layers to clear the floor, then focus to tell readers where to stand. As for evidence strength, the four moves are author claims backed by design cases; small multiples have follow-up experiments, and the result is task dependence rather than a universal law.

## How to rearrange a crowded chart: separate layers first, then decide whether to split

When a chart feels crowded, first see whether it is crowded with too many layers or too many series. The first is a layering and typesetting problem; only the second calls for small multiples. Use the table below to decide:

| What you have | What to try first | Basis |
|---|---|---|
| Many series, each with the same span of time | Split into small multiples: one series per panel, identical x and y scales and design, panels ordered by time, region, or total | Tufte, ch. 4; Brehmer et al. 2020 |
| Just two datasets, and readers must find the single biggest change | Overlay them, or use an animated transition; do not force two side-by-side panels | Ondov et al. 2019 |
| Readers need the overall correlation or shape of two datasets | For bars, use mirrored small multiples; for other marks, try overlays first, then small multiples | Ondov et al. 2019 |
| Grids, frames, and boxed labels shout as loudly as the data | Separate layers: lighten the grid, remove frames and boxes around words, label directly, keep one accent color | Tufte, ch. 3 |
| Many panels, each getting small | Cut the number of panels first; if all are needed, highlight the panels to read with a background or bold title, and keep the set inside one eyespan | Tufte, ch. 4; Limits of Small Multiples 2025 |

An action you can do tonight: take a chart you recently found crowded—for example, monthly revenue for six products over twenty-four months—and redo it once in four steps.

1. **Write down "compared to what?"** If the main comparison is how one product changes over time, split into six small-multiple panels. If the main comparison is the gap between products at one time, keep them on one chart. If there are only two time points, use a slope chart or an overlay.
2. **Get one panel right, then copy it six times.** On one panel keep the data line, a title, and the minimum scale; turn the grid light gray, drop the frame and any boxes around words, and draw data in dark ink. Lock the x and y limits across all six panels, and fade every repeated element—the "train outline" of axes and background—to the lightest level.
3. **Lay the panels out so one sweep of the eye takes them in.** Order panels by time, region, or total; put each panel's title at its top left instead of a legend; in a slide, keep all six on the same page rather than spilling onto the next. Shrink it to phone size or squint: does the overall pattern pop first? Then zoom into one panel: is the detail still there?
4. **Count the panels and recheck the task.** If there are so many that the eyes must search panel by panel, cut down to the ones needed; if all must stay, highlight the key panels with a background or bold title, but do not assume that fully recovers the loss. If the task is really to find the biggest mover between two datasets, drop small multiples and use an overlay or animation. Finally, place the old and new charts side by side, do not read the text, and say in five seconds what you see; when you can, consider whether decoration is worth adding.

## References

- Tufte, E. R. (1990). [Envisioning Information](https://www.edwardtufte.com/book/envisioning-information/). Graphics Press.(Official book page)
- Tufte, E. R. (1990). [Envisioning Information, Chapter 1: Escaping Flatland](https://www.labster8.net/wp-content/uploads/2013/11/tufte-Esc-Flatland.pdf)(Publicly posted chapter PDF).
- Tufte, E. R. (1990). [Envisioning Information, Chapter 2: Micro/Macro Readings](https://ocw.ui.ac.id/pluginfile.php/1323/mod_folder/content/0/37-65_EDWARD%20TUFTE__Envisioning_Information.pdf)(Publicly posted chapter PDF).
- Tufte, E. R. (1990). [Envisioning Information, Chapter 3: Layering and Separation](https://people.cs.rutgers.edu/~mdstone/pointers/tufte-envisioning-information-ch3.pdf)(Publicly posted chapter PDF).
- Tufte, E. R. (1990). [Envisioning Information, Chapter 4: Small Multiples](https://blogs.ischool.berkeley.edu/i247s12/files/2012/01/EnvisioningInformationChap4.pdf)(Publicly posted chapter PDF).
- Tufte, E. R. [Graphical timetables](https://www.edwardtufte.com/notebook/graphical-timetables/). Edward Tufte's notebook.
- Wilson, P. (1991). [Envisioning Information; The Visual Display of Quantitative Information (Book Review)](https://crl.acrl.org/index.php/crl/article/viewFile/14648/16094). *College & Research Libraries*, 52(4), 382–383.
- Van Laar, D. (1991). [Envisioning information by E. R. Tufte (Book Review)](https://maxapress.com/data/article/ker/preview/pdf/S0269888900005713.pdf). *The Knowledge Engineering Review*, 6, 131–132.
- Ondov, B., Jardine, N., Elmqvist, N., & Franconeri, S. (2019). [Face to Face: Evaluating Visual Comparison](https://ondovb.github.io/assets/pub/face2face.pdf). *IEEE Transactions on Visualization and Computer Graphics*, 25(1), 861–871.
- Brehmer, M., Lee, B., Isenberg, P., & Choe, E. K. (2020). [A Comparative Evaluation of Animation and Small Multiples for Trend Visualization on Mobile Phones](http://petra.isenberg.cc/publications/papers/Brehmer_2020_ACE.pdf). *IEEE Transactions on Visualization and Computer Graphics*, 26(1), 364–374.
- [Examining Limits of Small Multiples: Frame Quantity Impacts Judgments With Line Graphs](https://ieeevis.org/year/2024/program/paper_v-tvcg-20243372620.html). *IEEE Transactions on Visualization and Computer Graphics*, 31(3), 1875–1887 (2025).(Official IEEE VIS 2024 abstract; full text not read)
- Ajani, K., et al. (2021). [Declutter and Focus](https://par.nsf.gov/servlets/purl/10350268). *IEEE Transactions on Visualization and Computer Graphics*.
- Franconeri, S. L., et al. (2021). [The Science of Visual Data Communication: What Works](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf). *Psychological Science in the Public Interest*.
- Agrawala, M. [CS448B: Visualization (Fall 2025) syllabus](https://magrawala.github.io/cs448b-fa25/). Stanford University.
