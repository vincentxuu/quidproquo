---
title: "Fixing charts for phones and Chinese text: type size by visual angle, cut before you shrink, line-break rules and right-to-left time axes"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, mobile, traditional-chinese, cjk]
lang: en
series:
  name: "Infographic Design"
  order: 89
tldr: "Set type size from viewing distance: at the roughly 32 cm people hold a phone, Chinese characters need to be at least 2.3 mm tall, or reading speed starts to drop. For the phone version, cut annotations and stack side-by-side panels first, and shrink text last. Keep Chinese punctuation off the start of a line, use 「」 for quotes, and leave no more than a quarter-character gap between Chinese and Latin text. Mark the start and end of every time axis so right-to-left readers do not read a rise as a fall."
description: "How to turn a desktop infographic into a phone version: deriving minimum type size from visual angle (Legge 2011, Wang 2019), how authors adapted 378 large/small-screen chart pairs (Kim 2021), clreq line-break rules and Chinese–Latin spacing, Taiwan's Ministry of Education quotation-mark rules, Netflix's Traditional Chinese subtitle limits of 16 characters per line and 9 per second, and an experiment on right-to-left readers and time axes (Gorelik 2025), with a five-point Chinese typesetting checklist."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-mobile-cjk-type)

The same chart usually reaches three kinds of reader. Someone at a desk sits about half a metre from the screen. Someone on a phone holds it around thirty centimetres away. Someone at the back of a meeting room may be eight metres from the projection screen. At those three distances, the same "12-point" text looks very different in size.

Most chart makers only ever see their work on a computer. When readers open it on a phone, the usual result is axis numbers too small to read without zooming, a legend far from the lines it explains, and Chinese labels that wrap so a comma lands at the start of the next line. This article covers two things: how to change a chart for phones, and which typesetting rules you can check when Chinese text goes on a chart. Where to put the words is covered in its own article in this series, "[Where the Words Go: Direct Labels, Legends, Leader Lines and How Much to Annotate](/posts/design/2026-12-10-infographic-annotation-legends-en)"; here I assume you have already decided what to label.

## Type size is measured in visual angle, not points

What the eye receives is the size of the letter on the retina, which depends on both the physical size and the viewing distance. Vision science therefore measures type size in visual angle: how many degrees the character's height spans in front of the eye. The conversion is simple:

> visual angle (degrees) ≈ 57.3 × character height ÷ viewing distance (same units for both)

A [review spanning vision science and typography](https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264/) (Legge and Bigelow 2011) describes a "fluent range" for English: as long as the lowercase x-height is at least 0.2°, readers read at full speed, which is about 1.4 mm at 40 cm. Below that lower limit, reading speed falls quickly.

Chinese has its own number. A [2019 Chinese reading experiment](https://pmc.ncbi.nlm.nih.gov/articles/PMC6456801/) (Wang and colleagues) had graduate students read Chinese and English shown one unit at a time in rapid succession, shrinking the text step by step to find the "critical print size" where reading speed starts to drop. For Chinese the average critical size was 24.2 arcminutes, about 0.4° (one degree is 60 arcminutes).

The same participants had a somewhat smaller critical size for English. But the two were measured differently: for Chinese, the height of the whole character's bounding box; for English, only the lowercase x-height. Chinese characters fill the whole em square, so at the same font size Chinese is not necessarily at a disadvantage. The number you can use directly is the Chinese one.

Convert 24.2 arcminutes to different distances and you get a floor for Chinese character height. For the phone, take the average distance measured by [Bababekova and colleagues in 2011](https://doi.org/10.1097/OPX.0b013e3182198792): when viewing a web page, participants held the phone 32.2 cm away on average (we read only the abstract of this paper).

| Where the reader looks | Viewing distance | Floor for Chinese character height (from 24.2 arcmin) |
|---|---|---|
| Phone | about 32 cm | about 2.3 mm |
| Computer screen | about 50 cm | about 3.5 mm |
| Meeting-room projection | 8 m | about 5.6 cm |

The table marks where reading speed starts to drop, not a comfortable size. The participants were young people with normal vision reading continuous text. With axis labels and numbers, the reader's job is to find a label and recognise it, which is a different task. I could not find any study that tests how large Chinese chart labels need to be. Treat the table as a floor, leave a margin above it, and go larger for charts with many older readers.

**Something you can do tonight:** send a chart you made recently to your phone, open it at the size readers will see, and measure the smallest Chinese character with a ruler, taking the height of the whole character's outer box, the way the experiment above measured Chinese. If it is under 2.3 mm, reading speed is already dropping and the chart should get a phone version; being just above it is no reason to relax, since the table gives only a floor. Slides work the same way: ask how far the back row is from the screen, then use the formula above.

## For the phone version, cut first, rearrange second, shrink last

When text is too small, the instinctive fix is to scale the whole chart down or squeeze smaller text in. Research and practice point to a different order.

A [2021 study](https://arxiv.org/abs/2104.07724) (Kim and colleagues) compared 378 pairs of large-screen and small-screen versions of the same chart, mostly from The New York Times and The Wall Street Journal. The authors identified 76 ways of adapting a chart; common ones included dropping some data and annotations, moving annotations outside the chart and linking them by number, swapping the axes, and stacking side-by-side panels. They called the core trade-off "density versus message": a smaller canvas means more information per pixel. Cutting keeps the chart readable, but it can also cut the comparison readers were meant to see. The chart authors they surveyed ranked "maintaining the main takeaways" as most important.

Layout shape has also been tested. In an [experiment where online participants did everything on their own phones](https://inria.hal.science/hal-01857469) (Brehmer and colleagues 2019), participants read range charts of temperatures and sleep times. They answered faster with linear layouts than with radial ones, with similar error rates, and generally preferred the linear version.

The last reason comes from readers who must zoom in to see anything. [Interviews with low-vision users](https://www.cs.odu.edu/~sampath/publications/conferences/2024/vis_2024_yash.pdf) (Prakash and colleagues 2024) found that once they magnified a chart on a phone, they could only see a small piece of it. Data points and axis values got separated, and they had to pan back and forth to match them. The farther a label sits from its data, the harder it is to match after zooming.

```diagram
title: Three changes for the phone version: drop the legend, stack panels, keep one annotation
desc: The desktop version has two small charts side by side, a legend on the right, and three annotations below. The phone version stacks the two charts, writes series names at the line ends instead of a legend, keeps only the most important annotation, and moves the other two into the caption.
caption: Schematic.
---
<svg viewBox="0 0 440 700">
  <text class="dg-heading" x="20" y="24" dominant-baseline="central">Desktop</text>
  <rect class="dg-zone dg-zone--solid" x="20" y="44" width="400" height="152" rx="8"/>
  <text class="dg-label" x="32" y="66" dominant-baseline="central">Takeaway title</text>
  <rect class="dg-box" x="32" y="84" width="124" height="64" rx="6"/>
  <text class="dg-label" x="94" y="116" text-anchor="middle" dominant-baseline="central">Chart A</text>
  <rect class="dg-box" x="164" y="84" width="124" height="64" rx="6"/>
  <text class="dg-label" x="226" y="116" text-anchor="middle" dominant-baseline="central">Chart B</text>
  <rect class="dg-box dg-box--ghost" x="296" y="84" width="112" height="64" rx="6"/>
  <text class="dg-label" x="352" y="116" text-anchor="middle" dominant-baseline="central">Key</text>
  <rect class="dg-box" x="32" y="160" width="120" height="28" rx="4"/>
  <text class="dg-sub" x="92" y="174" text-anchor="middle" dominant-baseline="central">Note 1</text>
  <rect class="dg-box dg-box--ghost" x="160" y="160" width="120" height="28" rx="4"/>
  <text class="dg-sub" x="220" y="174" text-anchor="middle" dominant-baseline="central">Note 2</text>
  <rect class="dg-box dg-box--ghost" x="288" y="160" width="120" height="28" rx="4"/>
  <text class="dg-sub" x="348" y="174" text-anchor="middle" dominant-baseline="central">Note 3</text>

  <line class="dg-rule" x1="20" y1="216" x2="420" y2="216"/>
  <text class="dg-heading" x="20" y="240" dominant-baseline="central">Phone</text>
  <rect class="dg-zone dg-zone--solid" x="136" y="256" width="168" height="288" rx="12"/>
  <text class="dg-label" x="148" y="280" dominant-baseline="central">Takeaway title</text>
  <rect class="dg-box" x="148" y="300" width="144" height="72" rx="6"/>
  <text class="dg-label" x="220" y="324" text-anchor="middle" dominant-baseline="central">Chart A</text>
  <text class="dg-sub" x="220" y="348" text-anchor="middle" dominant-baseline="central">Name at line end</text>
  <rect class="dg-box" x="148" y="384" width="144" height="72" rx="6"/>
  <text class="dg-label" x="220" y="408" text-anchor="middle" dominant-baseline="central">Chart B</text>
  <text class="dg-sub" x="220" y="432" text-anchor="middle" dominant-baseline="central">Name at line end</text>
  <rect class="dg-box dg-box--accent" x="148" y="468" width="144" height="32" rx="4"/>
  <text class="dg-sub" x="220" y="484" text-anchor="middle" dominant-baseline="central">Note 1 only</text>
  <text class="dg-sub" x="148" y="524" dominant-baseline="central">Notes 2–3: caption</text>

  <line class="dg-rule" x1="20" y1="568" x2="420" y2="568"/>
  <text class="dg-label" x="20" y="592" dominant-baseline="central">Changes</text>
  <g class="dg-badge"><circle cx="32" cy="620" r="10"/><text x="32" y="620" text-anchor="middle" dominant-baseline="central">−</text></g>
  <text class="dg-sub" x="52" y="620" dominant-baseline="central">Removed legend: names written at line ends</text>
  <g class="dg-badge"><circle cx="32" cy="648" r="10"/><text x="32" y="648" text-anchor="middle" dominant-baseline="central">↓</text></g>
  <text class="dg-sub" x="52" y="648" dominant-baseline="central">Moved Chart B from the right to below Chart A</text>
  <g class="dg-badge dg-badge--accent"><circle cx="32" cy="676" r="10"/><text x="32" y="676" text-anchor="middle" dominant-baseline="central">−</text></g>
  <text class="dg-sub" x="52" y="676" dominant-baseline="central">Cut notes: one stays, two move to the caption</text>
</svg>
```

Work in this order:

1. **Cut first.** Write down the one-sentence takeaway the chart should leave, then remove series, gridlines and minor annotations that do not serve it. If there is more than one annotation, keep the one that supports the takeaway.
2. **Then rearrange.** Stack side-by-side panels vertically. For a very wide time axis, consider showing only the most recent stretch; for a column chart with many categories, turn the vertical bars into horizontal ones so category names have room.
3. **Put the words back on the data.** Replace the legend with names at the line ends. Rewrite the cut annotations as a sentence or two below the chart instead of cramming them in as tiny text.
4. **Adjust type size last.** After the first three steps the text usually fits. If it still does not, shrink against the floor from the previous section, never below it.

## Chinese punctuation: what must not start a line

Phone versions are narrow, so titles and annotations often wrap. Automatic wrapping does not know the Chinese line-break rules, and the most common result is a comma, full stop or closing quote at the start of the second line.

The W3C's [Requirements for Chinese Text Layout](https://www.w3.org/TR/clreq/) (clreq) defines four levels of line-start and line-end prohibition rules. The recommended "basic" level reads:

> Pause or stop punctuation marks (secondary commas, commas, semicolons, colons, periods, exclamation marks, and question marks), closing quotation marks, closing parentheses, closing angle brackets, connector marks, interpuncts, and solidi should not appear at the line start. Opening quotation marks, opening parentheses, and opening angle brackets should not appear at the line end.

The same document records what happens in Taiwan in practice: many newspapers in Taiwan and Hong Kong ignore the line-break rules entirely, and many printed materials do not compress punctuation, so each mark takes a full character width. Charts are different: there is little text, and one comma at the start of a line stands out. Chart titles and annotations are usually one or two lines, so a manual line break solves it: break between words and leave the punctuation at the end of the previous line.

Punctuation position also differs by region. clreq notes that in Taiwan and Hong Kong, pause and stop marks sit in the centre of the character box, while in mainland China they sit in the lower left. The position comes from the font, so choose the Traditional Chinese (Taiwan) version of a font for Chinese text on charts if you want centred punctuation.

For quotation marks, Taiwan's Ministry of Education *[Revised Handbook of Punctuation](https://language.moe.gov.tw/001/upload/files/site_content/m0001/hau/h6.htm)* (in Chinese) says each opening and closing mark "occupies one character position". Single corner brackets 「」 come first, with double corner brackets 『』 inside them for nested quotes. When quoting English, follow English punctuation. In Chinese text on a chart, do not use English curly quotes “ ” for Chinese quotations.

## Mixing Chinese and Latin text: no more than a quarter-character gap

Chart labels often mix Chinese with Latin letters and numerals, as in "GDP 成長率" (GDP growth) or "2026 年" (the year 2026). The clreq rule is:

> In principle, there is tracking or spacing between an adjacent Han character and a Western character or a European numerals of up to 1/4 em, except at the line start or end.

Two more details: no extra space is added next to Chinese pause or stop punctuation, or on the inner side of brackets. An ordinary space character also works, but its width varies with the font, and in some fonts it is wider than a quarter character. When unsure, zoom in and compare it with a neighbouring Chinese character: split the character's width into four, and if the gap is wider than one of those parts, it is too wide.

In practice, settle on one kind of space between Chinese and Latin text in your design tool, for example a single space bar press. After changing fonts, zoom in and check the width once. On the web, CSS has [`text-autospace`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-autospace) to let the browser add the gap automatically, but check on each phone browser that it actually takes effect.

There is also an experiment on the typeface itself. A [Simplified Chinese typeface experiment](https://jdobr.es/pdf/Dobres-etal-2016-Displays.pdf) (Dobres and colleagues 2016) tested how legible five typefaces were at a glance. The typefaces differed noticeably, and the most legible was a sans-serif (hei) face. Within one family, bold was more legible than medium, and black on white beat white on black. Glancing at a chart while scrolling on a phone is close to that situation, so sans-serif and a slightly heavier weight are a reasonable default for phone labels. The experiment used Simplified characters; whether bold Traditional characters stay clear is something to check on your own screen.

## Text in video frames: 16 characters per line, 9 per second

Charts also end up in explainer videos and short clips, where readers cannot pause and study them (how much text belongs on screen is covered in "[Designing Explainer Video Frames](/posts/design/2026-12-10-infographic-explainer-video-frames-en)"). Netflix's [Chinese (Traditional) Timed Text Style Guide](https://partnerhelp.netflixstudios.com/hc/en-us/articles/215994807-Chinese-Traditional-Timed-Text-Style-Guide) gives numbers you can borrow directly:

- At most 16 characters per line, at most two lines.
- Adult programmes: up to 9 characters per second; children's programmes: up to 7.
- Full-width punctuation only; no enumeration comma, comma or period at the end of a line, and no periods at all.
- Quotes use 「」 with no spaces; numerals are half-width.

Applied to on-screen text: a 16-character line needs about 2 seconds on screen, and two lines of 32 characters need at least 3.6 seconds. When a chart and text share the frame, readers also have to look at the chart, so the text should stay up longer still.

## Right-to-left text: mark the start and end of the time axis

Horizontal Chinese runs left to right, so a time axis running left to right rarely confuses anyone. Arabic and Hebrew run right to left, and there is no consensus on whether the time axis should flip with them.

An [analysis of Arabic news charts](https://rakotondravony.com/assets/pdf/alebri2024design.pdf) (Alebri and colleagues 2024) looked at 128 charts from 7 outlets. For categorical data, most followed the text direction and put the y-axis on the right. Time series split into two camps: mainstream outlets mostly kept left to right, independent outlets mostly mirrored the whole chart, and sometimes a single article was inconsistent.

That inconsistency has a cost. [Gorelik and Sulieman's 2025 experiment](https://dl.acm.org/doi/10.1145/3759155) recruited 142 volunteers, deliberately removed every marking from the horizontal axis, and asked them whether a slanted line was rising or falling (scored against the left-to-right reading). On direction-free questions, such as comparing circle sizes or heights, all groups made similar numbers of errors. On the slanted lines, the Hebrew and Arabic groups made clearly more errors; the authors estimate their odds of error (wrong answers relative to right ones) at roughly four times the English group's. The sample was volunteers recruited through social networks, the Arabic group had only 11 people, and removing the axis labels is the worst case. The fix the authors propose is simple: add an arrow at the end of the horizontal axis, or label the start and end.

The rule helps more than right-to-left readers: on a small chart with one line and no years on the axis, anyone has to guess which side time starts from.

**Something you can do tonight:** open the line-chart template you use most, label the first and last year at the two ends of the time axis, or add a small arrow at the right end. When translating into a right-to-left language, decide once whether the whole article is mirrored, and apply that decision to every chart in it.

## Chinese chart labels have not been tested directly

The type-size numbers here come from experiments on continuous reading, and the punctuation and spacing rules come from typesetting standards. Neither is an experiment on Chinese readers reading labels on a chart. Participants in chart research also read English almost without exception. There is no direct evidence on how large or heavy Chinese labels should be, or how many characters readers can take in without missing something.

So once the phone version is done, ask two or three people to look at it for five seconds on their own phones, then tell you the chart's takeaway. If they cannot, or they say "the text is too small", go back to the first step.

## Self-check: five Chinese typesetting checks

Put a chart that is about to go live on a phone and tick each item:

1. **Character height:** at the reader's viewing distance, is the smallest Chinese character above 24.2 arcminutes (about 2.3 mm on a phone)?
2. **Line-break rules:** does any line start with a comma, full stop, enumeration comma, closing quote or closing bracket? Does any line end with an opening quote or opening bracket?
3. **Quotes:** are 「」 on the outside and 『』 inside, all full-width?
4. **Chinese–Latin spacing:** is any gap between Chinese and Latin letters or numerals wider than a quarter character? Is there a stray space next to Chinese punctuation?
5. **Direction and timing:** does the time axis have start and end labels or an arrow? In video, is every line at most 16 characters and the pace at most 9 characters per second?

**Question 1:** A desktop chart with two lines is 900 pixels wide, with a legend on the right and three annotations below. On a phone, the axis numbers are only 1.5 mm tall. What do you do first?

<details>
<summary>Suggested answer</summary>

Cut first; do not start by shrinking text. Write down the takeaway, keep only the annotation that supports it, and rewrite the other two as text under the chart. Remove the legend and write the two series names at the ends of the lines. Keep only the first, last and one or two middle values on the axis. Then measure character height again, and only enlarge the type if it is still under 2.3 mm.

</details>

**Question 2:** On the phone, a title wraps into "營收連續三季成長" and "，主要來自海外" (revenue grew three quarters in a row / , mainly from overseas). What is wrong and how do you fix it?

<details>
<summary>Suggested answer</summary>

The comma starts the second line, which breaks the line-start rule. Chart titles are short, so break the line by hand: "營收連續三季成長，" and "主要來自海外", leaving the comma at the end of the first line. Or rewrite the title so it fits on one line.

</details>

**Question 3:** A colleague says: "Chinese characters are harder to recognise than English, so Chinese text should be one size larger." How do you respond?

<details>
<summary>Suggested answer</summary>

Wang and colleagues (2019) did find a larger critical size for Chinese than for English (24.2 versus 20.7 arcminutes), but Chinese was measured as the whole character height and English as the lowercase x-height. At the same font size, Chinese characters are already taller than English lowercase letters, so "one size larger" does not follow. Better to convert the Chinese number to a character height at your viewing distance, then measure.

</details>

## References

- Legge, G. E., & Bigelow, C. A. (2011). [Does Print Size Matter for Reading? A Review of Findings from Vision Science and Typography](https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264/). *Journal of Vision*, 11(5).
- Wang, C.-X., Lin, N., & Guo, Y.-X. (2019). [Visual requirement for Chinese reading with normal vision](https://pmc.ncbi.nlm.nih.gov/articles/PMC6456801/). *Brain and Behavior*, 9(4), e01216.
- Bababekova, Y., Rosenfield, M., Hue, J. E., & Huang, R. R. (2011). [Font size and viewing distance of handheld smart phones](https://doi.org/10.1097/OPX.0b013e3182198792). *Optometry and Vision Science*, 88(7), 795–797. (abstract only)
- Kim, H., Moritz, D., & Hullman, J. (2021). [Design Patterns and Trade-Offs in Responsive Visualization for Communication](https://arxiv.org/abs/2104.07724). *Computer Graphics Forum* (EuroVis 2021).
- Brehmer, M., Lee, B., Isenberg, P., & Choe, E. K. (2019). [Visualizing Ranges over Time on Mobile Phones: A Task-Based Crowdsourced Evaluation](https://inria.hal.science/hal-01857469). *IEEE TVCG*, 25(1).
- Prakash, Y., Khan, P. A., Nayak, A. K., Jayarathna, S., Lee, H.-N., & Ashok, V. (2024). [Towards Enhancing Low Vision Usability of Data Charts on Smartphones](https://www.cs.odu.edu/~sampath/publications/conferences/2024/vis_2024_yash.pdf). *IEEE TVCG*, 31(1) (January 2025 issue).
- W3C. [Requirements for Chinese Text Layout](https://www.w3.org/TR/clreq/) (clreq). W3C Group Note Draft.
- Ministry of Education, Taiwan. [Revised Handbook of Punctuation: quotation marks](https://language.moe.gov.tw/001/upload/files/site_content/m0001/hau/h6.htm) (in Chinese).
- Dobres, J., Chahine, N., Reimer, B., Gould, D., & Zhao, N. (2016). [The effects of Chinese typeface design, stroke weight, and contrast polarity on glance based legibility](https://jdobr.es/pdf/Dobres-etal-2016-Displays.pdf). *Displays*, 41, 42–49.
- MDN Web Docs. [text-autospace](https://developer.mozilla.org/en-US/docs/Web/CSS/text-autospace).
- Netflix Partner Help Center. [Chinese (Traditional) Timed Text Style Guide](https://partnerhelp.netflixstudios.com/hc/en-us/articles/215994807-Chinese-Traditional-Timed-Text-Style-Guide).
- Alebri, M., Rakotondravony, N., & Harrison, L. (2024). [Design Patterns in Right-to-Left Visualizations: The Case of Arabic Content](https://rakotondravony.com/assets/pdf/alebri2024design.pdf). IEEE VIS 2024 (short paper).
- Gorelik, B., & Sulieman, N. (2025). [Reading Direction Shapes Data Visualization Perception: Insights from Right-to-Left and Left-to-Right User Studies](https://dl.acm.org/doi/10.1145/3759155). *ACM Transactions on Applied Perception*.
