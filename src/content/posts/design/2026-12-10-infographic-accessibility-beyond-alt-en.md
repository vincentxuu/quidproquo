---
title: "Beyond Alt Text: Getting the Point of a Chart to Readers Who Can't See It — Description Order, Data Tables, Color Vision, and Chartability Checks"
date: 2026-12-10
category: design
type: guide
tags: [accessibility, visualization, infographic, color]
lang: en
series:
  name: "Infographic Design"
  order: 31
tldr: "A data chart should ship with three things: a short alt text that points to the description below, a 3–6 sentence description (chart type and topic, axis ranges, trends with their ranges, where the table is), and a sorted, real data table. Low-vision readers mostly read the chart with their remaining sight, and color-deficient readers need a cue besides color, so they are served by contrast, text size, and direct labels, not by a table alone."
description: "For people who make charts and infographics: what screen reader users, low-vision readers, and color-deficient readers each need; the order and length of a chart description, two-part text alternatives and Taiwan's 2026 Web Accessibility Guidelines, how to lay out the data table, what color-blindness simulators miss, the risks of letting AI write descriptions, and how to run Chartability's critical checks before publishing."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-accessibility-beyond-alt)

The BBC's design guidelines, [GEL's "Complex images"](https://www.bbc.co.uk/gel/features/complex-images), include a before-and-after example. The original alt text:

> Graph showing drug death rates across Europe.

The rewrite:

> A bar chart showing the numbers of drug deaths in some European countries. Scotland is much higher than any other country, with more than 300 deaths per million people. Then countries range from Sweden, at about 80, down to Lithuania at about 30. The whole of the UK is just below Sweden and Norway, at about 75.

The first version only tells the reader that a picture exists. The second gives the chart type, who is highest, the range of values, and where the UK sits: what a sighted reader gets at a glance.

Many charts don't even have the first version. Jung and colleagues [sampled 30 charts from The New York Times, The Washington Post, and FiveThirtyEight in 2021](https://arxiv.org/abs/2108.03657); none had alt text or an SVG `desc`. This post is about how to write the second version, and what else to ship besides a paragraph.

This site's ["Who Can't Read a Teaching Article"](/posts/learning/2026-10-14-accessibility-in-teaching-articles-en) already covers what WCAG asks of each part of an article, how screen reader users read a page, and Lundgard and Satyanarayan's four-level model of chart descriptions. This post is only about charts.

## Three groups of readers, three different needs

"Can't see the chart" covers at least three groups, and they need different things:

| Reader | How they read a chart | What the chart should ship with |
|---|---|---|
| Screen reader users (mostly blind) | By listening, one sentence at a time; tables cell by cell | A short alt text, a long description, and a real table they can navigate with table commands |
| Low-vision readers | Zooming in, leaning close, using remaining sight | High contrast, vector graphics that stay sharp when zoomed, large enough text, a legend where you'd expect it |
| Color-deficient readers | They see the chart but can't tell some colors apart | A second cue besides color: direct labels, shapes, line styles |

```diagram
title: Three groups of readers and what a chart should ship with
desc: Screen reader users need a short alt text, a long description, and a real table; low-vision readers need high contrast, vector graphics, and a legend in the usual place; color-deficient readers need cues besides color, such as direct labels, shapes, and line styles.
caption: These needs don't substitute for each other: low-vision readers rarely use the table, and a new palette does nothing for a screen reader user.
---
<svg viewBox="0 0 420 260">
  <path class="dg-line" d="M168 52H204" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M168 130H204" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M168 208H204" marker-end="url(#arrow)"/>
  <g>
    <rect class="dg-box" x="16" y="20" width="152" height="64" rx="6"/>
    <text class="dg-label" x="92" y="43" text-anchor="middle" dominant-baseline="central">Screen reader</text>
    <text class="dg-sub" x="92" y="64" text-anchor="middle" dominant-baseline="central">listens, reads tables</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="208" y="20" width="196" height="64" rx="6"/>
    <text class="dg-label" x="306" y="43" text-anchor="middle" dominant-baseline="central">Short alt + long desc</text>
    <text class="dg-sub" x="306" y="64" text-anchor="middle" dominant-baseline="central">+ a sorted, real table</text>
  </g>
  <g>
    <rect class="dg-box" x="16" y="98" width="152" height="64" rx="6"/>
    <text class="dg-label" x="92" y="121" text-anchor="middle" dominant-baseline="central">Low vision</text>
    <text class="dg-sub" x="92" y="142" text-anchor="middle" dominant-baseline="central">zooms, residual sight</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="208" y="98" width="196" height="64" rx="6"/>
    <text class="dg-label" x="306" y="121" text-anchor="middle" dominant-baseline="central">Contrast, vector</text>
    <text class="dg-sub" x="306" y="142" text-anchor="middle" dominant-baseline="central">big text, legend in place</text>
  </g>
  <g>
    <rect class="dg-box" x="16" y="176" width="152" height="64" rx="6"/>
    <text class="dg-label" x="92" y="199" text-anchor="middle" dominant-baseline="central">Color deficiency</text>
    <text class="dg-sub" x="92" y="220" text-anchor="middle" dominant-baseline="central">some hues look alike</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="208" y="176" width="196" height="64" rx="6"/>
    <text class="dg-label" x="306" y="199" text-anchor="middle" dominant-baseline="central">Cues besides color</text>
    <text class="dg-sub" x="306" y="220" text-anchor="middle" dominant-baseline="central">labels, shapes, dashes</text>
  </g>
</svg>
```

## Write the description in this order

Jung and colleagues first reviewed four existing guidelines, then had 22 people with visual impairments listen to different styles of chart description on their own screen readers and interviewed them about what they wanted. The resulting guidance, in order:

1. **Chart type and topic in the first sentence.** In the paper's words, the chart type serves as a "template" that gives readers a starting point for building a mental picture; everything after it has somewhere to go.
2. **Then the axes and their ranges.** What the x-axis is, what the y-axis is, what values they span.
3. **Trends with their ranges.** The paper's example: "it shows an increasing trend between Jan 3rd to Feb 3rd" rather than "it shows an increasing trend."
4. **Finally, where the data table is.** Readers who want to check numbers know where to go.

Three writing rules matter as much as the order:

- **Name the data, not the color.** The paper's example: "the English cluster is located below zero," not "the orange cluster is located below zero." A color forces the listener to remember which color stood for what.
- **No adjectives.** The guideline reads: "Avoid decorating data (e.g., only 10%, very large gap)." One participant felt that even "only" was the author passing judgment.
- **Short first, then long.** One or two sentences that cover the whole chart, then the details. A line like "details follow" lets readers who don't want them skip ahead.

On length, most participants suggested 2 to 8 sentences. One said that past six sentences "it gets to be a lot, and it can be overwhelming and confusing," so this post recommends 3 to 6 and leaves the rest to the table.

### Don't stop at the first level

Lundgard and Satyanarayan split chart descriptions into four levels: chart construction and encodings (what kind of chart, which variable is drawn as length or color), statistical relations (numbers such as the maximum or the average), trends and patterns (where things are heading overall), and context and interpretation (why, and what it means) (details in [the article mentioned above](/posts/learning/2026-10-14-accessibility-in-teaching-articles-en)). For someone writing descriptions, [their paper](https://arxiv.org/abs/2110.04406) has two blind readers' points worth keeping.

One is a quote: "All of the descriptions provided in this survey which *only* elaborated on x/y and color-coding are almost useless." Chart type and axes belong in the description, but only as the opening.

The other is about tone: 19 of the 30 blind readers said explicitly that descriptions should not include the author's subjective interpretation. So step 3 says "July is the peak, then the numbers fall," not "an amazing summer effect." If you want to interpret, do it in the body text, separate from the description.

The middle two levels are exactly what real alt text tends to miss. [Chintalapati and colleagues (2022)](https://arxiv.org/abs/2209.13718) analyzed roughly 3,400 alt texts from HCI papers; only 31% mentioned major trends or comparisons.

### An example

Take an illustrative line chart: a website's monthly visitors in 2025. Following the order above:

> This is a line chart of a website's visitors per month from January to December 2025. The x-axis is the month and the y-axis is visitors, from 0 to 50,000. January and February are flat at about 15,000. From March to July the number rises steadily; July is the year's peak at 42,000. From August to December it falls, ending at 28,000 in December, still above the start of the year. The table below lists each month's visitors in calendar order.

Six sentences: type and topic, axes, three trend segments with their ranges, where the table is. No color names, no "skyrocketing."

## Two parts: a short alt that points to a long description

Six sentences will fit in `alt`, but they don't work well there. Jung's participants complained that alt text can only be heard start to finish; you can't step back sentence by sentence. [W3C's Complex Images tutorial](https://www.w3.org/WAI/tutorials/images/complex/) recommends a two-part text alternative: a short description that identifies the image and says where the long description is, and a long description with the essential information the image conveys.

Taiwan's rules do the same. The Ministry of Digital Affairs issued a revised [Web Accessibility Guidelines (網站無障礙規範)](https://law.moda.gov.tw/LawContent.aspx?id=GL000192) on May 29, 2026, effective November 30, with [WCAG 2.2](https://www.w3.org/TR/WCAG22/) as its reference standard. Its definition of "text alternative" uses a chart as the example (translated):

> For an image of a chart that is described in a paragraph after the chart, a short text alternative for the chart that points out that this description follows is one acceptable form of text alternative.

Manual audit code HM1110103E says the same thing: put a long description nearby and reference it from the short description. Note that WCAG 1.1.1 itself only requires "a text alternative that serves the equivalent purpose." The two-part pattern comes from the W3C tutorial and Taiwan's guidelines, not from the wording of 1.1.1.

On a web page:

```html
<figure>
  <img src="visitors-2025.svg"
       alt="Line chart of monthly visitors in 2025; description and data table below.">
  <figcaption>
    This is a line chart of a website's visitors per month from January to December 2025. ...
  </figcaption>
</figure>
```

In a Markdown article, the brackets in `![short description](image)` are the short description; the next paragraph is the long description, followed by a Markdown table. Putting the long description in the body means sighted readers get it too, as an extended caption.

## Tables: screen reader users need a real one

All of Jung's participants wanted access to the underlying data, and they wanted it as an HTML table, not a string of numbers stuffed into alt text. One participant complained that when the numbers aren't in an actual table element, his table navigation commands don't work.

In a real table, a screen reader can move up, down, left, and right, and reads the column name before each value when you change columns. That leads to a few layout rules:

- **Sort it, and say how in the caption.** Participants preferred sorted tables with the sorting criteria stated. Time series go in time order; charts that compare sizes go from largest to smallest.
- **Keep column names short.** The column name is read again at every cell, so "Unique website visitors per month in 2025" will be heard dozens of times. Put units in the header or caption, e.g. "Visitors (thousands)."
- **Sample long tables and say so in the caption.** For example: "one row per week; full data in the download."

The site's earlier article covers [Sharif et al. (2021)](https://doi.org/10.1145/3441852.3471202): when a chart came with a data table, screen reader users answered far more questions correctly, at the cost of more time. So ship both: the description gives the overview, the table gives the details.

[Chartability](https://chartability.github.io/POUR-CAF/)'s "No table" check allows one exception: you can skip the table if the title, summary, context, or annotations already convey all the relevant information in the chart. A chart with three numbers is fully covered by its description.

### Low-vision readers mostly don't use the table

Tables do less for low-vision readers. [Alcaraz-Martínez et al. (2024)](https://link.springer.com/article/10.1007/s10209-024-01111-4) had 12 low-vision participants complete the same chart-reading tasks with two versions: an Excel default export with a text data table, and a chart built with Highcharts' accessibility module. The authors observed that participants mostly preferred to solve tasks with the chart, even when it wasn't accessible, rather than with the data table. They look at the chart with their remaining sight first and turn to the table only when that fails. What they need is a chart they can see clearly:

- **Contrast.** WCAG 1.4.11 requires parts of graphics needed to understand the content to have at least 3:1 against adjacent colors; text needs 4.5:1 under 1.4.3.
- **Sharp when zoomed.** Use SVG, or at least export at 2x resolution.
- **A legend placed where readers expect to look for it, with text and colors as easy to see as the body text.** This is one of the authors' recommendations.
- **Large enough text.** Chartability's threshold: no text smaller than 12px (9pt).

## Color: simulators show the hue shift, not the reading trouble

About 1 in 30 men in Taiwan can't tell red from green ([Kuo et al. 2023](https://www.mdpi.com/1422-0067/24/20/15247)), so on a technical article with a mostly male readership, a red-green chart will almost certainly lose someone. Many people check their palettes with a color-blindness simulator, but simulators capture which way the colors shift, not where real readers get stuck interpreting a chart ([Jiang, Arunkumar, and Bryan 2025](https://chrisbryan.github.io/assets/pdf/jiang2026hueman.pdf)). How the prevalence was measured and how the simulator study worked are covered in Decision 4 of this series' "[Five Colour Decisions for a Chart](/posts/design/2026-12-10-infographic-color-decisions-en)".

They also found that reading breaks down not only in charts with hard-to-separate colors, but whenever redundant encoding or layout scaffolding is missing. So the fix is more than a new palette:

- **Label directly.** Put the series name at the end of each line, so readers don't have to match colors to a legend (placement is covered in this series' "[Where the Words Go: Direct Labels, Legends, Leader Lines and How Much to Annotate](/posts/design/2026-12-10-infographic-annotation-legends-en)").
- **Add a second encoding.** Solid versus dashed lines, different marker shapes in a scatterplot, patterns on bars.
- **Keep color out of the description and the title.** That's WCAG 1.4.1: color must not be the only visual means of conveying information.

Redundant encoding is something you add, not a replacement for color. Among Alcaraz-Martínez's participants, one with achromatopsia found patterns on the bars very useful, while another said, "I prefer colors than textures or patterns." Keep both and let each reader use what works.

## Before you hand descriptions to AI

AI-generated chart descriptions are increasingly common. In [MATCHA (Kahn et al., 2026)](https://aclanthology.org/2026.nlp4pi-1.24.pdf), screen reader users (self-identified as low-vision or neurodivergent, not fully blind) read AI chart summaries and then answered questions. Compared with summaries from a baseline prompt, an optimized prompt plus the ability to ask follow-up questions raised accuracy from 29% to 55%.

The same paper also tested what happens when the chart itself is flawed: they injected a single flaw into each chart before summarizing it, and a missing y-axis label pushed the summary furthest from the original. The authors warn that models may faithfully reproduce a chart's distortions: a chart with a truncated y-axis that makes a gap look large gets a summary that says the gap is large. The study used only one model (Gemini 2.5 Flash).

So when AI writes the description:

1. Fix the chart first: axis labels, title, and units all present.
2. Give the model the raw data along with the chart, and have it compute numbers from the data rather than estimate them from the image.
3. Check the output against the four-step order and three rules above; remove adjectives and color names.

## Who writes it: the person who made the chart, delivered with the chart

BBC GEL has a division-of-labor rule: "Designers creating complex images must also create a suggested text description to go with their data visualisations."

The reason is practical: the person who made the chart knows best what readers should take from it. When someone else fills it in just before publishing, you usually get "Graph showing…" and nothing more. In your own workflow, make "description + table" a required part of delivering a chart, stored in the same folder as the source file.

## Run Chartability's critical checks before publishing

Chartability is an [accessibility audit framework for charts](https://www.frank.computer/papers/2022-eurovis-chartability.pdf) by Elavsky, Bennett, and Moritz. The current workbook has 50 heuristics, 14 of them marked critical, and newcomers are advised to start with just the critical ones. Four of the 14 concern interaction (only one input modality, no interaction cues, chart controls that override the screen reader's own keys, tedious navigation), so static charts can skip them for now. The other 10 you can run on one of your charts tonight:

| Critical heuristic | How to check |
|---|---|
| Low contrast | Use a contrast checker: 4.5:1 for regular text, 3:1 for graphics and large text |
| Content is only visual | Cover the chart and read only the description and table; is the information still there? |
| Small text size | The smallest text, such as axis labels, is at least 12px |
| Visual presents seizure risk | Only relevant if anything flashes or animates |
| No explanation for purpose or for how to read | For an unfamiliar chart type, is there a sentence on how to read it? |
| No title, summary, or caption | Is there a title and a summary? |
| Reading level inappropriate | Could a middle schooler follow the description? (The workbook's threshold is grade 9) |
| No table | Is there a table? Skip it only if the title and summary already cover everything |
| Data density is inappropriate | If elements crowd each other, split the chart or switch to a table |
| User style change not respected | Does the chart break when readers enlarge text or switch to high-contrast mode? |

Contrast fails most often: the workbook says 88% of the authors' audits failed it. The workbook also notes that zero Chartability failures doesn't mean zero accessibility issues; it catches known barriers.

## What these studies can and can't tell you

- **Mostly preferences.** Jung and Lundgard measured what readers want and find useful, not how many questions they answered correctly afterward. The description order above reflects reader preference, not "highest comprehension."
- **Small samples.** The low-vision study had 12 participants; the color study's interviews had 18. The findings point the same way, but discount the strength of each.
- **English screen readers.** All of these studies used English. How Chinese numbers, units, and full-width punctuation are read aloud has no reader research yet; if you write descriptions in Chinese, listen to them once in NVDA or VoiceOver.

## Self-check

Here is an alt text. Which rules does it break?

> This chart shows brand market share. Red brand A leads by an amazing 45%, blue and green are about the same, and the rest are tiny.

<details>
<summary>Answer</summary>

1. **No chart type.** The first sentence should say bar chart, pie chart, or whatever it is.
2. **Color used to refer to data.** Replace "blue and green" with brand names.
3. **Adjectives.** "Amazing" and "leads" are the author's judgment; "Brand A is highest at 45%" is enough.
4. **"About the same" and "tiny" give no numbers or ranges.** Write something like "Brands B and C are both around 20%; the other five brands are each under 5%."
5. **No pointer to the data table.** End with "Figures for each brand are in the table below," and include a table sorted by market share from largest to smallest, with the caption stating the sort order.

</details>

Then take a chart you made recently:

1. Write a 3–6 sentence long description in the four-step order, plus a one-line short alt text that points to it.
2. Add a sorted table whose caption says how it's sorted.
3. Run the 10 critical checks from the table above and note which ones fail.

## References

- Jung, C., Mehta, S., Kulkarni, A., Zhao, Y., & Kim, Y.-S. (2021). [Communicating Visualizations without Visuals: Investigation of Visualization Alternative Text for People with Visual Impairments](https://arxiv.org/abs/2108.03657). IEEE TVCG.
- Lundgard, A., & Satyanarayan, A. (2022). [Accessible Visualization via Natural Language Descriptions: A Four-Level Model of Semantic Content](https://arxiv.org/abs/2110.04406). IEEE TVCG.
- Chintalapati, S. S., Bragg, J., & Wang, L. L. (2022). [A Dataset of Alt Texts from HCI Publications](https://arxiv.org/abs/2209.13718). ASSETS.
- Elavsky, F., Bennett, C., & Moritz, D. (2022). [How Accessible is my Visualization? Evaluating Visualization Accessibility with Chartability](https://www.frank.computer/papers/2022-eurovis-chartability.pdf). EuroVis.
- [Chartability workbook (POUR-CAF)](https://chartability.github.io/POUR-CAF/)
- Alcaraz-Martínez, R., et al. (2024). [Enhancing statistical chart accessibility for people with low vision: insights from a user test](https://link.springer.com/article/10.1007/s10209-024-01111-4). Universal Access in the Information Society.
- Jiang, Y., Arunkumar, A., & Bryan, C. (2025). [The Hue-Man Factor](https://chrisbryan.github.io/assets/pdf/jiang2026hueman.pdf). IEEE TVCG.
- Kuo, Tsao, & Wu (2023). [Prevalence of Congenital Color Vision Deficiency in Southern Taiwan](https://www.mdpi.com/1422-0067/24/20/15247). International Journal of Molecular Sciences.
- Kahn, et al. (2026). [MATCHA: LLM-Based Chart Summarization for Screen Reader Users](https://aclanthology.org/2026.nlp4pi-1.24.pdf). NLP4PI Workshop.
- Sharif, A., et al. (2021). [Understanding Screen-Reader Users' Experiences with Online Data Visualizations](https://doi.org/10.1145/3441852.3471202). ASSETS.
- BBC GEL. [Complex images](https://www.bbc.co.uk/gel/features/complex-images) (2024)
- W3C WAI. [Complex Images (Images Tutorial)](https://www.w3.org/WAI/tutorials/images/complex/)
- W3C. [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/): 1.1.1, 1.4.1, 1.4.3, 1.4.11
- Ministry of Digital Affairs, Taiwan. [Web Accessibility Guidelines (revised May 29, 2026; effective November 30, 2026)](https://law.moda.gov.tw/LawContent.aspx?id=GL000192) (in Chinese); [Executive Yuan Gazette full-text PDF](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032097/ch05/type2/gov87/num11/images/Eg01.pdf) (in Chinese)
- On this site: [Who Can't Read a Teaching Article: What WCAG Requires of Diagrams, Code, Formulas, and Video](/posts/learning/2026-10-14-accessibility-in-teaching-articles-en)
