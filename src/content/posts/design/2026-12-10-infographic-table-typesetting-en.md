---
title: "Table Typesetting: The Evidence on Alignment, Numeral Styles and Zebra Stripes"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, tables, css, mobile]
lang: en
series:
  name: "Infographic Design"
  order: 13
tldr: "Right-align numeric columns and use tabular figures (CSS font-variant-numeric: tabular-nums); this matters most when digit counts vary. Add single-colour zebra stripes to long, wide tables: readers who move back and forth are faster, and no numeric-table study found them slower. On phones, tighten cell padding and freeze the headers. Schwabish's ten table guidelines are the author's curated conventions; none comes with an experiment."
description: "Which of Schwabish's ten table guidelines have experiments behind them: the single 16-person study on right alignment, the place-value reason for tabular figures, how five zebra-striping studies differ by task, cell padding and frozen headers on phones, and colour scales for finding extremes, with ready-to-use CSS and a before/after markdown table."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-table-typesetting)

The most widely shared table advice online is economist Jonathan Schwabish's 2020 paper "[Ten Guidelines for Better Tables](https://doi.org/10.1017/bca.2020.11)". It covers separating the header from the body, right-aligning numbers, left-aligning text and removing unnecessary gridlines. All ten read as sensible, and many style guides copy them.

The paper contains no experiments, though. A figure caption credits the guidelines to Stephen Few's *Show Me the Numbers* and a blog post. The redesign section is blunt too: there is "no 'right' or 'wrong' approach, just different ways of making improvements." The ten rules are conventions collected by an experienced practitioner, not results from testing.

This post matches each guideline against the experiments that exist. It also adds zebra striping, which the ten rules never mention but which is argued about more than anything else in table design. The short version: right alignment and tabular figures have a clear mechanical rationale, backed by a single small experiment. Zebra stripes have five studies, and the outcome depends on what the reader is doing. On phones, the evidence runs against the instinct to add white space. At the end there is CSS you can paste and a before/after markdown table.

Whether the same numbers should be a chart or a table is covered in "[When to Use a Table Instead of a Chart](/posts/design/2026-12-10-infographic-when-to-use-tables-en)" in this series; what follows assumes you have already decided on a table.

## The ten guidelines against the evidence

The left column lists Schwabish's ten rules; the right column lists the experiments found so far. "None" means no study tested the rule directly. That doesn't make the rule wrong; it means the rule rests on experience.

| # | Schwabish's guideline | Experimental evidence |
|---:|---|---|
| 1 | Offset the header from the body (bold or a rule) | None |
| 2 | Use subtle dividers instead of heavy gridlines | Indirect: on phones, adding row borders made no difference to speed |
| 3 | Right-align numbers and their headers; keep a fixed number of decimals within each column so decimal points and thousands commas line up | One 16-person study: right alignment was faster when digit counts varied |
| 4 | Left-align text and its headers | Same study: for Chinese name columns, the three alignments did not differ |
| 5 | Choose an appropriate level of precision | None |
| 6 | Use row and column spacing to guide reading direction | Indirect: on phones, tighter padding was faster, the opposite direction |
| 7 | Don't repeat units in every cell | None |
| 8 | Highlight outliers | Indirect: colour scales in cells made finding the maximum faster |
| 9 | Group similar data and increase white space | None |
| 10 | Add small visuals where appropriate (bars, heatmaps, [sparklines](/posts/design/2026-12-10-infographic-tufte-beautiful-evidence-en)) | Yes: colour and bars help find extremes, but not complex comparisons |

An audit of style guides points the same way. Remshard and Queenborough (2023) turned the published guidelines into a checklist, then counted tables actually printed in ecology and evolution journals. [Of 1,068 tables, only about a quarter right-aligned their numeric columns](https://doi.org/10.1002/ece3.10062); most of the rest were left-aligned. They also admit that whether a table used tabular figures was hard to judge objectively from the finished product. The guidelines agree with each other, few tables follow them, and fewer still have been tested.

## Right alignment: the reason is place value, and there is one experiment

The reason for right alignment is mechanical. Digits grow from right to left, so when units sit over units and thousands over thousands, the eye can scan down a column and see which number is larger. Text reads left to right, so it goes left.

Only one direct experiment turned up: an interface study by [Li and colleagues (2020)](https://doi.org/10.1145/3378904.3378924) at China's National University of Defense Technology. The participants were 16 men, and the task was to find values in a given range in a monitoring-system table laid out left-aligned, centred or right-aligned. The results split in two:

- **Every value the same width** (seven-digit IDs, times like `09:10:20`): no difference in accuracy or speed among the three alignments. Participants actually preferred left or centre.
- **Varying integer digits, a fixed number of decimals within each column** (speed always to two places, such as `12.20`; heading always to one, such as `142.0`; with one to three integer digits): accuracy was the same, but right alignment was clearly faster, and participants chose it more often.

That split shows where the benefit comes from. When every number is the same width, place values line up whatever the alignment. Only when digit counts vary does right alignment put the units in one column. The Chinese equipment-name columns showed no difference among alignments either, which doesn't contradict Schwabish's rule 4 but doesn't support it.

With a small sample, all young men, in a military monitoring interface, this study can't settle the question. The practical reading: numeric columns whose digit counts vary (money, head counts, percentages) should always be right-aligned. For fixed-width columns (IDs, dates), alignment matters little, so follow the grid of the rest of the table. Right-align the column header with its numbers; otherwise a gap opens between the header and the figures, a point both Schwabish and Remshard single out.

## Tabular figures: without them, right alignment still misaligns

Right alignment assumes every digit is the same width. In many fonts the default numerals are proportional: `1` is narrower than `0`, so `111.1` and `888.8` won't line up at the decimal point even when both are right-aligned. Tabular figures give every digit the same width.

Schwabish also warns about oldstyle figures, where digits like `3`, `4` and `9` drop below the baseline the way p and g do. He uses Georgia as the example and recommends lining figures for data tables.

On the web, both are one line of CSS:

```css
td.num {
  font-variant-numeric: tabular-nums lining-nums;
}
```

[`font-variant-numeric`](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric) only asks the font to switch to its built-in tabular and lining digits; if the font has no such glyphs, nothing changes. Put `111.1` above `888.8` in a column and check whether the decimal points line up. That tells you whether the font supports it.

Tabular figures have no experiment of their own. They are the mechanical precondition for right alignment: without them, rule 3 is often only half done on the web.

## Zebra stripes: five studies, different conditions, different results

Zebra striping means shading alternate rows lightly. Schwabish's ten rules don't mention it, yet it is the most argued-over and most tested feature of table design. The five studies below differ mainly in the task:

| Study | What readers did | Result |
|---|---|---|
| [Enders 2008, study 1](https://alistapart.com/article/zebrastripingdoesithelp/) | Answered six lookup questions online, no time limit | No difference in accuracy; zebra was clearly faster on only one question; the largest share of participants preferred zebra |
| [Enders 2008, study 2](https://alistapart.com/article/zebrastripingmoredataforthecase/) | 15 seconds per question, a longer table that likely needed scrolling; plain vs lined vs zebra | Zebra was more accurate on three of eight questions; no difference on the rest |
| Enders 2008, study 3 (same article) | About 1,200 Australian adults ranked six styles by readability | Single-colour alternate-row striping was most often ranked first and least often ranked last; two-colour striping split opinion |
| [Tensmeyer et al. 2023](https://doi.org/10.1145/3543507.3583506) | Looked things up in tables on their own phones; plain vs zebra vs row borders vs column borders | No difference in speed or accuracy; satisfaction was lowest for the plain table |
| [Ji, Perin and Nacenta 2024](https://doi.org/10.31219/osf.io/2t3sc) | Lab study with eye tracking, four tasks | Zebra was faster for reading a single cell's value and for comparing proportional differences between two rows, by about 10%; it did not help find the maximum |

Ji and colleagues' literature review mentions one more study, in which the task was to find a target symbol among distractors and the plain table was slightly faster. They note that this is not a typical task for numeric tables.

Read together, the five suggest the following:

- **Zebra helps with going back and forth.** Ji and colleagues' eye-tracking records show that looking up a value and comparing proportional differences both involve jumping between cells and headers. The authors' explanation is that stripes let the eye remember "I was in a dark row", which makes it easier to jump back. Scanning down for a maximum involves no going back, so stripes don't help.
- **Time pressure and table size amplify the effect.** Enders's first study had no time limit and a table that didn't need scrolling, and found almost nothing. With a time limit and a longer table, three questions showed a difference.
- **In numeric-table tasks, no study found zebra stripes made people slower or less accurate.** Readers generally prefer them, and they cost one line of CSS.
- **Single-colour alternate rows are the safest choice.** Of the six styles Enders tested, two-colour striping was loved by some and disliked by others; striping in groups of two or three rows was unpopular.

Enders's own recommendation follows: shade alternate rows with a single colour, and if you can't, draw a thin line between rows. [Datawrapper's table guide](https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables) adds the other half: in tables with only a few columns, zebra shading is likely unnecessary or even confusing.

## Phones: tighter padding, frozen headers

Schwabish's rules 6 and 9 use white space to guide reading. Tensmeyer and colleagues' phone study at Adobe points the other way. Participants used their own phones to look things up in 28 tables, and [the smaller the cell padding, the faster they finished](https://thereadabilityconsortium.org/wp-content/uploads/2023/10/Tensmeyer_etal_2023_Web-Table-Formatting-Affects-Readability-on-Mobile-Devices.pdf); the tightest setting was also the most satisfying. The authors' explanation is that less scrolling outweighed the cost of crowded text.

Interestingly, before the main study they asked a separate group to only look at designers' versions, without using them, and rank them. Versions with near-zero padding never made the top three. Looking comfortable and being fast to use are different things.

Another result from the same study is less contested: when a table is big enough to scroll, **freezing the headers** (keeping column and row labels on screen while scrolling) was clearly faster. The authors even suggest adding it to WCAG (the W3C's web accessibility guidelines).

The two positions don't fully contradict each other. Schwabish was writing about tables printed in a journal and seen at a glance; Tensmeyer tested tables that scroll on a phone. Short desktop tables can have more white space; long tables on phones should tighten the padding first, then freeze the headers.

## Colour scales in the table find extremes fastest

Schwabish's rule 10 suggests adding small visuals. Ji and colleagues compared two: a background colour scale (darker for larger values) and bars inside the cells. For finding the largest value in a column, both beat the plain table; for the largest value in a row, bars didn't help. Overall colour beat bars, which the authors suggest is because colour is visible in peripheral vision.

Two limits:

- **Colour scales only help with simple tasks like finding extremes.** For comparing proportional differences between two rows, neither colour nor bars helped; only zebra stripes did. If the table is mainly for looking up or cross-checking values, a colour scale adds nothing.
- **Say whether the scale runs by column or by row.** Errors were higher when participants used the colour scale to find the maximum in a row, which the authors put down to not making clear that the scale was computed per column. A line in the title or note, such as "colour runs light to dark within each column", avoids this.

## Before and after: a markdown table

Here is some made-up demonstration data. The common way to write it:

| City | 2024 | 2025 | Growth |
|:---:|:---|:---|:---|
| Taipei | 12.345 million loans | 13.02 million loans | 5.47% |
| Hsinchu | 0.982 million loans | 1.2175 million loans | 23.98% |
| Kaohsiung | 8.76 million loans | 9.013 million loans | 2.9% |
| Hualien | 0.451 million loans | 0.52 million loans | 15.3% |

Source:

```markdown
| City | 2024 | 2025 | Growth |
|:---:|:---|:---|:---|
| Taipei | 12.345 million loans | 13.02 million loans | 5.47% |
| Hsinchu | 0.982 million loans | 1.2175 million loans | 23.98% |
| Kaohsiung | 8.76 million loans | 9.013 million loans | 2.9% |
| Hualien | 0.451 million loans | 0.52 million loans | 15.3% |
```

The problems, in order: city names centred, numbers left-aligned, the unit repeated in every cell, precision that varies from cell to cell, and rows sorted by geography rather than by the growth readers want to see.

After:

**Hsinchu's library loans grew fastest** (thousands of loans; demonstration data)

| City | 2024 | 2025 | Growth (%) |
|:---|---:|---:|---:|
| Hsinchu | 982 | 1,218 | 24.0 |
| Hualien | 451 | 520 | 15.3 |
| Taipei | 12,345 | 13,020 | 5.5 |
| Kaohsiung | 8,760 | 9,013 | 2.9 |

Source:

```markdown
**Hsinchu's library loans grew fastest** (thousands of loans; demonstration data)

| City | 2024 | 2025 | Growth (%) |
|:---|---:|---:|---:|
| Hsinchu | 982 | 1,218 | 24.0 |
| Hualien | 451 | 520 | 15.3 |
| Taipei | 12,345 | 13,020 | 5.5 |
| Kaohsiung | 8,760 | 9,013 | 2.9 |
```

Five changes: a title that states the finding, units moved to the title and header, text left and numbers right (`---:`), the same number of decimals within each column, and rows sorted by growth.

Markdown can only set alignment; tabular figures and stripes depend on the site's CSS. One more catch: markdown's `---:` outputs an `align="right"` attribute, and if the site stylesheet sets `th` to `text-align: left`, the header is pushed back to the left while the numbers stay right. The CSS below covers that case.

## CSS you can paste

```css
/* 0. Wrapper: cap the height on phones so the header can freeze */
.table-wrap {
  max-height: 70vh;
  overflow: auto;
}
.data-table {
  border-collapse: separate; /* collapse makes borders vanish on sticky cells */
  border-spacing: 0;
}

/* 1. Text left; numeric columns right, with tabular lining figures */
.data-table th,
.data-table td {
  text-align: left;
}
.data-table .num,
.data-table th[align="right"],
.data-table td[align="right"] {
  text-align: right;
  font-variant-numeric: tabular-nums lining-nums;
}

/* 2. Long, wide tables: single-colour alternate-row stripes */
.data-table tbody tr {
  --row-bg: #ffffff;
}
.data-table tbody tr:nth-child(even) {
  --row-bg: #f3f4f6;
}
.data-table td,
.data-table tbody th {
  background: var(--row-bg);
}

/* 3. Freeze the header row and the first column */
.data-table thead th {
  position: sticky;
  top: 0;
  z-index: 2;
  background: #ffffff;
  border-bottom: 1px solid #d1d5db;
}
.data-table tbody th[scope="row"] {
  position: sticky;
  left: 0;
  z-index: 1;
}

/* 4. Tighter padding on phones */
@media (max-width: 600px) {
  .data-table th,
  .data-table td {
    padding: 0.25rem 0.5rem;
  }
}

/* 5. Colour scale: compute each value as 0–1 and put it in --v */
.data-table td.heat {
  background: color-mix(in srgb, #2563eb calc(var(--v) * 55%), var(--row-bg));
}
```

A colour-scale cell looks like this in HTML, with `--v` computed by whatever generates the table (the column minimum is 0, the maximum is 1):

```html
<td class="num heat" style="--v: 0.82">121.8</td>
```

A few judgement calls when using it:

- Use stripes only on long, wide tables. A table of four or five rows and two or three columns needs nothing more than a header rule.
- Cap the colour scale at around 55% so text in the darkest cells stays readable; dark mode needs its own background and scale colours.
- Mark up the first column as `<th scope="row">`, not `<td>`, so the sticky rule applies and screen readers announce it as a row header. Use a real `<table>`, not a screenshot. Schwabish also notes that readers can't copy data from an image of a table, and screen readers can't read the numbers. The site's article "[Who Can't Read a Teaching Article](/posts/learning/2026-10-14-accessibility-in-teaching-articles-en)" has a fuller checklist.

## Self-check

Take a table you made recently and answer four questions:

1. Is there a column whose digit counts vary (money, head counts, percentages) but which isn't right-aligned?
2. Put two numbers with different numbers of integer digits one above the other. Do the decimal points line up? If not, the font isn't using tabular figures.
3. Will readers mostly look up a single cell, compare two rows, or find the largest value? Add stripes for the first two and a colour scale for the last.
4. Open it on a phone and scroll to the tenth row. Can you still see the column headers?

<details>
<summary>How to read your answers</summary>

Questions 1 and 2 are about right alignment and tabular figures, which are the cheapest fixes with the most consistent evidence: right alignment is faster when digit counts vary, and tabular figures are what make it line up. Question 3 decides between stripes and a colour scale; they help with different tasks, so adding both is not the same as being done. If question 4 fails, freeze the header; in the phone study it was the clearest effect.

</details>

This post is part of the [Infographic Design series](/posts/design/2026-12-10-infographic-design-series-intro-en). For choosing between a table and a chart, see the previous post, "[When to Use a Table Instead of a Chart](/posts/design/2026-12-10-infographic-when-to-use-tables-en)".

## References

- Schwabish, J. A. (2020). [Ten Guidelines for Better Tables](https://doi.org/10.1017/bca.2020.11). *Journal of Benefit-Cost Analysis*, 11(2), 151–178.
- Remshard, M., & Queenborough, S. A. (2023). [Design of tables for the presentation and communication of data in ecological and evolutionary biology](https://doi.org/10.1002/ece3.10062). *Ecology and Evolution*, 13(7), e10062.
- Li, N., Huang, J., Cheng, G., & Du, Z. (2020). [Research on the Influence of Information Alignment on the Performance of Human-Computer Interaction](https://doi.org/10.1145/3378904.3378924). BDET 2020, ACM.
- Enders, J. (2008). [Zebra Striping: Does it Really Help?](https://alistapart.com/article/zebrastripingdoesithelp/) *A List Apart*. (The paper version of the same study appeared at OZCHI 2007.)
- Enders, J. (2008). [Zebra Striping: More Data for the Case](https://alistapart.com/article/zebrastripingmoredataforthecase/). *A List Apart*.
- Tensmeyer, C., Bylinskii, Z., Cai, T., Miller, D., Nenkova, A., Niklaus, A. G., & Wallace, S. (2023). [Web Table Formatting Affects Readability on Mobile Devices](https://doi.org/10.1145/3543507.3583506). The Web Conference (WWW '23). ([Full-text PDF](https://thereadabilityconsortium.org/wp-content/uploads/2023/10/Tensmeyer_etal_2023_Web-Table-Formatting-Affects-Readability-on-Mobile-Devices.pdf))
- Ji, Y., Perin, C., & Nacenta, M. A. (2024). [The Effect of Visual Aids on Reading Numeric Data Tables](https://doi.org/10.31219/osf.io/2t3sc). IEEE VIS 2024 (OSF preprint).
- Muth, L. C. (2019). [What to consider when creating tables](https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables). Datawrapper Blog.
- MDN Web Docs. [font-variant-numeric](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric).
