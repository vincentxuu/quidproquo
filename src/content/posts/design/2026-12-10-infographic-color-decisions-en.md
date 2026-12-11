---
title: "Five Colour Decisions for a Chart: Number of Colours, Highlight, Value Scales, Colour Blindness and Associations"
date: 2026-12-10
category: design
type: guide
tags: [color, visualization, infographic, accessibility]
lang: en
series:
  name: "Infographic Design"
  order: 23
tldr: "Going from 2 to 10 categorical colours, reader accuracy only slides from about 96% to 87%; there is no cliff at seven, but merge extra categories into a grey 'other' anyway. Highlight with grey plus one colour; use a monotonic-lightness scale such as viridis for values, with dark meaning more on a light background; handle colour blindness with colour plus direct labels plus shapes, since simulators catch only part of the problem; use associated colours only for concrete categories such as fruit or brands."
description: "The five decisions behind a chart's colours: how many categorical colours, which one to highlight, which scale for values, what colour-blind readers see, and whether to follow colour associations. Each comes with research evidence, an evidence-strength marker, and checking steps with ColorBrewer, viridis, Chrome DevTools and Color Oracle."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-color-decisions)

You make a line chart of sales for ten departments. The tool assigns ten colours and puts a legend on the right. It looks lively, but it has three problems. Readers have to match lines to the legend and back. The line you want them to notice is as loud as the other nine. And in Taiwan roughly 1 man in 30 has red-green colour vision deficiency; for him, several of those lines are the same colour.

Colour is often treated as a matter of taste. It can be split into five decisions, each with research behind it:

| Decision | Default | Evidence |
|---|---|---|
| How many colours | As few categories as possible; past 4, consider merging into a grey "other" | :green-circle: Experiment (accuracy falls slowly with more categories) + :yellow-circle: Newsroom consensus (4 categories) |
| Which one to highlight | Make everything grey first, then colour only what matters | :yellow-circle: Newsroom consensus, partly tested |
| Which scale for values | Monotonic-lightness scales (running steadily from light to dark, never brightening and darkening again along the way; viridis, ColorBrewer single-hue); dark means more on a light background | :green-circle: Experiment |
| What about colour blindness | Colour + direct labels + shape or line style, not just a different palette | :green-circle: Experiment |
| Follow colour associations? | For concrete categories (fruit, brands), yes; abstract categories don't need it | :green-circle: Experiment, mostly American participants |

The three markers are explained in the [series overview](/posts/design/2026-12-10-infographic-design-series-intro-en). Brand colour systems and interface palettes are covered in the site's [guide to design system colour palettes](/posts/design/2026-06-05-design-system-color-palettes-en).

## Decision 1: How many colours

The rule you often hear is "no more than seven categorical colours." Experiments don't support seven as a breaking point. In [Tseng et al.'s 2023 experiment](https://arxiv.org/pdf/2303.15583), participants found the category with the highest mean in colour-coded scatterplots with 2 to 10 categories. Accuracy fell as categories were added, but gradually, from 96.4% to 86.6%. The authors write:

> Contrary to past heuristics, we found that performance remained relatively high even for more than seven categories.

The authors also note that the task felt much harder to participants as categories increased. Reading accurately and reading comfortably are different things, and ordinary readers don't look at a chart as carefully as paid participants. So the experiment says "more than seven is still readable", not "add as many as you like". Newsroom rules are more conservative. [The Economist's chart style guide](https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf) says "any more than 4 categories is probably too many and you should have a rethink", and uses grey for "other" and "don't know".

Two conditions mean you need larger colour differences:

- **The palette**: in the same experiment, ColorBrewer Set3 did well below seven categories and D3 Category10 did better with more. A [2024 follow-up](https://arxiv.org/pdf/2404.03787) compared 20 palettes: palettes that separate categories by hue (kinds of colour such as red, blue, green) worked best, and readers did even better when the colours also differed in lightness.
- **Mark thickness**: thin lines and small dots are harder to tell apart by colour than large patches. [Szafir 2018](https://danielleszafir.com/colordiff_vis2017.pdf), with 461 participants, found the just-noticeable colour difference varies roughly inversely with mark thickness. For thin lines on a phone, spread colours further apart than they look on a swatch.

**What to do tonight**: count the colours on your chart. If there are more than four, ask whether readers really need to tell every category apart. Merge the ones they don't into a grey "other". If every category matters, switch to small multiples (one panel per category) or label each line at its end.

## Decision 2: Which one to highlight

When everything is coloured, nothing stands out. The shared newsroom practice is grey first, colour second. Rule two of Datawrapper's [Emphasize what you want readers to see with color](https://www.datawrapper.de/blog/emphasize-with-color-in-data-visualizations) is "Make everything gray except what's important". The post describes the reading order: readers look first at the highest-contrast, most saturated colour, then at less saturated colours, and at greys last. For less important categories, don't add new hues; reduce the saturation or opacity of the same hue.

The rule is partly backed by an experiment. [Ajani et al. 2021](https://par.nsf.gov/servlets/purl/10350268) compared cluttered, decluttered, and decluttered-plus-focused versions. The focused version highlighted a subset of data with a unique colour and added one annotation stating the conclusion. Readers who saw it more often wrote a story-relevant conclusion afterwards; decluttering alone had no such effect. Colour was tested together with that annotation, so its separate effect isn't known. The details are in the series post "[Make the Point Pop Out: Focus Beats Decluttering](/posts/design/2026-12-10-infographic-focus-over-declutter-en)".

Colour isn't the strongest form of emphasis either. [Mairena et al.](https://hci.usask.ca/wp-content/cache/mendeley-file-cache/668cb985-b192-30ca-84de-31114a9bce59.pdf) compared blur/focus, size and colour: blur was most prominent and colour least, and every effect grew with the size of the difference. The gap between your highlight and the grey has to be large; light grey against pale blue is no highlight at all.

**What to do tonight**: set every series to the same light grey, colour only the line or bar you want readers to see, and write a short label next to it saying what it is.

## Decision 3: Which scale for values

When colour encodes values (heatmaps, choropleth maps), the scale changes what readers read. [Liu and Heer 2018](https://idl.cs.washington.edu/files/2018-QuantitativeColor-CHI.pdf) asked participants to compare three colours on a scale and judge which was closer in value to a reference. Viridis produced the fewest errors and the old jet rainbow the most; the authors confirm that "a naïve rainbow colormap performs the worst".

Rainbows aren't useless, though. [Reda and Szafir 2021](https://scholarworks.indianapolis.iu.edu/bitstream/1805/28432/1/Reda2020Rainbows.pdf) tested a different task: four heatmaps were shown side by side, three generated by one pattern and one by a different pattern, and participants had to pick the odd one out. Here, scales that cross more nameable colours made participants more accurate, rainbows had an advantage, and they did not lead people to see data features that weren't there. The difference is the task. To read the value of a cell, use a monotonic-lightness scale; to let readers see regions and overall shape, a multi-hue scale is worth considering. Rainbows remain a problem for red-green colour-blind readers, which is Decision 4.

Scales also have a direction. Readers expect dark to mean more: in experiments collected in [Schloss's 2025 review](https://par.nsf.gov/servlets/purl/10648638), people answered faster when the legend said darker meant greater. [Schoenlein et al. 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12929228/) summarise earlier work showing a second expectation, "opaque is more", and the background decides which end looks more opaque. On a light background, dark colours look more solid. On a dark background, when the dark end of the scale is almost as black as the background and the light end is brightest, the scale seems to rise out of the background, and readers tend to read the light end as more. If your site has a dark mode, the same heatmap can be read backwards in the two modes.

**What to do tonight**:
- In matplotlib you don't need to set anything: the default colormap has been viridis since 2.0 ([documentation](https://matplotlib.org/stable/release/prev_whats_new/dflt_style_changes.html)). If you see `cmap="jet"` or `cmap="rainbow"`, change it back. In R, use `scale_fill_viridis_c()` from the [viridis package](https://cran.r-project.org/package=viridis) (currently 0.6.5).
- In [ColorBrewer 2.0](https://colorbrewer2.org/), pick the nature of your data first: sequential (low to high), diverging (has a midpoint, such as above or below average), or qualitative (categories).
- On a light background, let dark mean more and write the legend in that direction. If your site has a dark mode, look at the chart in both modes and make sure it can't be read backwards.

## Decision 4: What colour-blind readers see

Taiwan's prevalence is lower than the often-quoted "8% of men". [Kuo et al. 2023](https://www.mdpi.com/1422-0067/24/20/15247) analysed colour-vision screening of first- to seventh-grade students in Kaohsiung: 3.46% of boys and 0.14% of girls had red-green deficiency. For your readers, that is about 1 man in 30. The familiar 8% is the worldwide estimate cited in papers such as [Crameri et al. 2020](https://www.nature.com/articles/s41467-020-19160-7.pdf); Kuo et al. note it is close to the rate in White men.

Colour-blind friendliness is more than swapping in a "colour-blind safe" palette. [Angerbauer et al. 2022](https://visvar.github.io/assets/pdf/angerbauer2022accessibility.pdf) simulated four colour vision deficiencies on more than a thousand figures from visualization papers and had crowd workers rate them; about 60% were rated readable. The problems were often about readability, such as small text or thin lines, not only colour. Their advice: "Don't rely on accessible color choices only".

Simulators catch only part of the problem. [Jiang et al.'s 2025 Hue-Man study](https://chrisbryan.github.io/assets/pdf/jiang2026hueman.pdf) showed simulated charts to people with normal colour vision, original charts to people diagnosed with colour vision deficiency, and interviewed 18 people. Simulation showed which way colours shift but missed the interpretive breakdowns real readers described; those breakdowns were most common in charts lacking redundant encoding (labels, shapes) and layout structure. ColorBrewer itself says its colour-blind flags were based on theory plus one red-green impaired person's evaluation, and its authors wanted more thorough testing ([Harrower and Brewer 2003](https://www.cs.rpi.edu/~cutler/classes/visualization/S18/papers/colorbrewer.pdf)).

The figure below draws the same data with 3, 6 and 10 categories, then simulates two kinds of red-green colour blindness. With three categories, the deuteranopia simulation still separates them, but under protanopia orange and green already clash. At ten, more pairs clash, and matching those lines back to a legend gets even harder.

![The same line chart with 3, 6 and 10 colours; the two lower rows simulate deuteranopia and protanopia. 3 categories have 1 clashing pair under protanopia; 6 categories have 2 under each simulation; 10 categories have 4 under deuteranopia and 3 under protanopia](/images/posts/2026-12-10-infographic-color-decisions/palette-cvd-3-6-10-en.svg)

Web accessibility rules point the same way. WCAG [Success Criterion 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) says colour must not be the only way information is conveyed, and [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) requires the graphical parts needed to understand a chart to have at least 3:1 contrast against adjacent colours. Taiwan's revised Website Accessibility Guidelines, issued by the Ministry of Digital Affairs and in force from 30 November 2026, now reference WCAG 2.2. The full accessibility checklist for an article is in the site's [accessibility in teaching articles](/posts/learning/2026-10-14-accessibility-in-teaching-articles-en). What to give screen-reader and low-vision readers is covered in this series' "[Beyond Alt Text: Getting the Point of a Chart to Readers Who Can't See It](/posts/design/2026-12-10-infographic-accessibility-beyond-alt-en)".

**What to do tonight**:
- Write each line's name at its end and drop the legend; add shapes to scatterplot categories and solid/dashed styles to lines.
- Look at the chart in greyscale. Two categories you can't tell apart in grey are probably hard for colour-blind readers too.
- Run a simulation (tools in the checklist below), but treat it as a minimum bar. If you can, ask a colleague with colour vision deficiency, "Which line is A?"

## Decision 5: Follow colour associations?

If categories have natural colours, using them makes the chart easier to read. [Lin et al. 2013](https://idl.cs.washington.edu/files/2013-SemanticColor-EuroVis.pdf) had participants compare values in bar charts of fruit and vegetables, or brands and drinks. With associated colours (yellow banana, red apple), participants were faster than with a default palette, and the effect was largest for concrete categories such as fruit.

The limits of associated colours:

- **Abstract categories gain little.** "Plan A" and "Plan B" have no natural colours; forcing them adds one more rule to remember.
- **Associated colours can collide.** Apples are red, and so are strawberries. Schloss's review calls this semantic discriminability: colours must match their concepts and also be distinguishable from each other.
- **Associations vary by culture.** Most participants in these studies were American, and no comparable research on Taiwanese readers turned up. For example, Taiwanese stock quotes use red for a rise and green for a fall ([Yahoo Taiwan help page](https://tw.help.yahoo.com/kb/SLN35897.html), in Chinese), so a chart that colours gains green may be read backwards by Taiwanese readers. Conventions like this follow where your readers are.

**What to do tonight**: list every category on the chart and ask, "Does this word bring a colour to mind?" If yes, use that colour. When two associated colours are too similar, demote the less important one to grey or give it a shape instead. For categories with no association, go back to a ColorBrewer qualitative palette.

## Colour checklist before you ship

1. **Choose the palette type**: qualitative for categories, sequential for ordered values, diverging for values with a midpoint. Pick by number of classes in [ColorBrewer 2.0](https://colorbrewer2.org/); ticking "colorblind safe" is only a first filter.
2. **Count colours**: past four categories, merge into a grey "other" or switch to small multiples.
3. **Set the highlight**: make everything grey, colour only the point, and label it directly.
4. **Check the scale**: viridis or a ColorBrewer sequential scale for values; dark means more on a light background; check both modes if you have dark mode.
5. **Run a colour-blindness simulation**, any one of:
   - Chrome DevTools: open the Rendering tab and choose Protanopia, Deuteranopia or Tritanopia under "Emulate vision deficiencies" ([documentation](https://developer.chrome.com/docs/devtools/rendering/apply-effects); built in since Chrome 83). Good for charts on web pages.
   - [Color Oracle](https://colororacle.org/): free for Windows, macOS and Linux; a full-screen filter that works with any software; current version 1.3.
   - [Sim Daltonism](https://michelf.ca/projects/sim-daltonism/): macOS and iOS; the Mac app filters a region of the screen, the iOS app works live through the camera.
   - [Coblis](https://www.color-blindness.com/coblis-color-blindness-simulator/): upload an image; the calculation runs in your own browser.
6. **Check greyscale and contrast**: view it in greyscale once; lines and points need at least 3:1 against the background.
7. **Readable without colour**: every category has a direct label, plus shapes or line styles where needed.

## Self-check

Each of these five charts gets one decision wrong. Which one? Think before opening the answer.

**1.** A population line chart of 12 counties, one colour per county, legend on the right.

<details>
<summary>Answer</summary>

"How many colours". Readers can't match 12 colours to a legend. Colour only the two or three counties you discuss and grey the rest, or switch to small multiples with one panel per county and names at the line ends.

</details>

**2.** A slide comparing latency of five cloud services, each bar a different bright colour, and your point is that your own service is slowest.

<details>
<summary>Answer</summary>

"Which one to highlight". Five bright bars means no highlight. Grey four of them, colour yours, and label it "our service".

</details>

**3.** A temperature map of Taiwan in a rainbow scale, and readers need to answer "how much warmer is Taichung than Taipei?"

<details>
<summary>Answer</summary>

"Which scale for values". Reading values off a rainbow scale produces the most errors, and colour-blind readers can't separate its red and green ends. Use viridis or a single-hue sequential scale and write the temperatures of key cities directly.

</details>

**4.** A system status chart with red dots for failures and green dots for healthy, nothing else.

<details>
<summary>Answer</summary>

"What about colour blindness". Red and green is the hardest pair for red-green colour-blind readers, and it fails WCAG 1.4.1. Give failures a different shape (such as a cross) or write "failed", with colour as a secondary cue.

</details>

**5.** A fruit sales bar chart where bananas are purple and grapes are yellow.

<details>
<summary>Answer</summary>

"Follow colour associations?". Fruit is a concrete category with natural colours; matching them speeds reading. Reversing them sends readers back to the legend every time.

</details>

This post follows the split in [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en): colour choices here serve understanding, and how attractive a chart looks needs to be measured separately.

## References

- Tseng, C., Quadri, G. J., Wang, Z., & Szafir, D. A. (2023). [Measuring Categorical Perception in Color-Coded Scatterplots](https://arxiv.org/pdf/2303.15583). CHI.
- Tseng, C., Wang, A. Z., Quadri, G. J., & Szafir, D. A. (2024). [Revisiting Categorical Color Perception in Scatterplots: Sequential, Diverging, and Categorical Palettes](https://arxiv.org/pdf/2404.03787). EuroVis (short).
- Szafir, D. A. (2018). [Modeling Color Difference for Visualization Design](https://danielleszafir.com/colordiff_vis2017.pdf). *IEEE TVCG*.
- The Economist. (2017). [Chart style guide](https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf).
- Muth, L. C. [Emphasize what you want readers to see with color](https://www.datawrapper.de/blog/emphasize-with-color-in-data-visualizations). Datawrapper Blog.
- Ajani, K., Lee, E., Xiong, C., Knaflic, C. N., Kemper, W., & Franconeri, S. (2021). [Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication](https://par.nsf.gov/servlets/purl/10350268). *IEEE TVCG*.
- Mairena, A., Dechant, M., Gutwin, C., & Cockburn, A. [A Baseline Study of Emphasis Effects in Information Visualization](https://hci.usask.ca/wp-content/cache/mendeley-file-cache/668cb985-b192-30ca-84de-31114a9bce59.pdf).
- Liu, Y., & Heer, J. (2018). [Somewhere Over the Rainbow: An Empirical Assessment of Quantitative Colormaps](https://idl.cs.washington.edu/files/2018-QuantitativeColor-CHI.pdf). CHI.
- Reda, K., & Szafir, D. A. (2021). [Rainbows Revisited: Modeling Effective Colormap Design for Graphical Inference](https://scholarworks.indianapolis.iu.edu/bitstream/1805/28432/1/Reda2020Rainbows.pdf). *IEEE TVCG*.
- Schloss, K. B. (2025). [Perceptual and Cognitive Foundations of Information Visualization](https://par.nsf.gov/servlets/purl/10648638). *Annual Review of Vision Science*, 11.
- Schoenlein, M. A., Sidibe, A., & Schloss, K. B. (2026). [Opaque-is-more and saturated-is-more biases in colormap data visualizations](https://pmc.ncbi.nlm.nih.gov/articles/PMC12929228/). *Attention, Perception, & Psychophysics*.
- Kuo, H.-K., Tsao, S.-T., & Wu, P.-C. (2023). [Prevalence of Congenital Color Vision Deficiency in Southern Taiwan and Detection of Female Carriers by Visual Pigment Gene Analysis](https://www.mdpi.com/1422-0067/24/20/15247). *International Journal of Molecular Sciences*, 24(20).
- Crameri, F., Shephard, G. E., & Heron, P. J. (2020). [The misuse of colour in science communication](https://www.nature.com/articles/s41467-020-19160-7.pdf). *Nature Communications*, 11, 5444.
- Angerbauer, K., et al. (2022). [Accessibility for Color Vision Deficiencies: Challenges and Findings of a Large Scale Study on Paper Figures](https://visvar.github.io/assets/pdf/angerbauer2022accessibility.pdf). CHI.
- Jiang, Z., Arunkumar, A., & Bryan, C. (2025). [The Hue-Man Factor: An Empirical Evaluation of Visualization Perception and Accessibility Across Color Vision Profiles](https://chrisbryan.github.io/assets/pdf/jiang2026hueman.pdf). *IEEE TVCG* (2026 volume).
- Yahoo Taiwan Help. [How to tell rising and falling streak colours](https://tw.help.yahoo.com/kb/SLN35897.html) (in Chinese).
- Harrower, M., & Brewer, C. A. (2003). [ColorBrewer.org: An Online Tool for Selecting Colour Schemes for Maps](https://www.cs.rpi.edu/~cutler/classes/visualization/S18/papers/colorbrewer.pdf). *The Cartographic Journal*, 40(1).
- Lin, S., Fortuna, J., Kulkarni, C., Stone, M., & Heer, J. (2013). [Selecting Semantically-Resonant Colors for Data Visualization](https://idl.cs.washington.edu/files/2013-SemanticColor-EuroVis.pdf). EuroVis.
- Machado, G. M., Oliveira, M. M., & Fernandes, L. A. F. (2009). [A Physiologically-based Model for Simulation of Color Vision Deficiency](https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html). *IEEE TVCG* (simulation matrices used in this post's figure).
- W3C. [Understanding SC 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html); [Understanding SC 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- Ministry of Digital Affairs, Taiwan (2026). [Amendment to the Website Accessibility Guidelines](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032097/ch05/type2/gov87/num11/images/Eg01.pdf), Executive Yuan Gazette (in Chinese).
- Tools: [ColorBrewer 2.0](https://colorbrewer2.org/), [viridis (CRAN)](https://cran.r-project.org/package=viridis), [matplotlib default style changes](https://matplotlib.org/stable/release/prev_whats_new/dflt_style_changes.html), [Chrome DevTools rendering effects](https://developer.chrome.com/docs/devtools/rendering/apply-effects), [Color Oracle](https://colororacle.org/), [Sim Daltonism](https://michelf.ca/projects/sim-daltonism/), [Coblis](https://www.color-blindness.com/coblis-color-blindness-simulator/).
