---
title: "Our World in Data: every chart is a JSON config plus a data table, and why the code stopped being open source in 2026"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, open-source, documentation, reading-guide]
lang: en
series:
  name: "Infographic Design"
  order: 49
tldr: "Every interactive chart on Our World in Data is a JSON config that points to a set of data. Map bins, how missing years are filled and which countries show by default all live in the config; moving to a new data release means changing the indicator ID in the config, and reviewers check the diff of the config files. In May 2026 the Grapher code moved from MIT to a custom view-only licence, while the charts and data stay CC BY. Split your own charts into a spec file and a data file, and an agent can generate them while a person reviews them line by line."
description: "A look inside Our World in Data's Grapher: what a chart's config.json, data table and metadata each hold, how data updates are reviewed by diffing configs, what the licence change merged on 2026-05-13 did and the reason OWID gave, and how to turn your own charts into a spec file plus a data file."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-our-world-in-data)

[Our World in Data](https://ourworldindata.org/about) (OWID) is a free, non-profit website that turns global data on poverty, emissions, population, disease and similar topics into charts and articles. Researchers at the University of Oxford provide the content; the site and its tools are owned and maintained by Global Change Data Lab, a UK charity. The site has more than 14,000 interactive charts, all licensed [CC BY](https://creativecommons.org/licenses/by/4.0/): credit the source and you can reuse them.

Every one of those charts is drawn by the same in-house tool, [Grapher](https://github.com/owid/owid-grapher). Its approach is worth studying if you want an AI agent to make charts: each chart is a JSON config file plus a data table stored separately. In May 2026, Grapher's code moved from the MIT open-source licence (anyone may use, modify and sell it) to a custom "look, don't use" licence.

## Why build their own tool

OWID founder Max Roser described the starting point in a 2017 Reddit AMA, later quoted in [Grapher's README](https://github.com/owid/owid-grapher#why-did-we-start-this-project). Each interactive chart used to mean preparing a spreadsheet and then hand-writing HTML and JavaScript:

> That was pretty painful and it took me hours sometimes to built a chart.

With Grapher, all data goes into one database, and making a chart becomes "pick a chart type, pick the variables, customise, publish." He listed four advantages:

- The database and the charts are connected, so updating data updates the charts.
- Automation can change something like the citation style across hundreds of charts at once.
- Nothing depends on an outside service that might shut down.
- When new data arrives (say, a new release from a UN agency), one script updates every chart that uses it.

All four rest on one premise: the chart stores how to draw, not the data.

## Taking one chart apart: config, data, metadata

Take the [life expectancy](https://ourworldindata.org/grapher/life-expectancy) chart. OWID's [Chart API](https://docs.owid.io/projects/etl/api/chart-api/) lets you add an extension to a chart's URL and get the files behind it:

| URL ending | What you get | Who changes it |
|---|---|---|
| `.config.json` | The chart settings: title, chart type, default countries, map binning, which indicator the data comes from | The person making the chart |
| `.csv` | The data on the chart, one row per country per year | The data update pipeline |
| `.metadata.json` | The indicator's name, unit, definition, sources and how to cite it | Researchers |

Here is the [config file](https://ourworldindata.org/grapher/life-expectancy.config.json) as fetched in December 2026, with a few admin fields removed:

```json
{
  "$schema": "https://files.ourworldindata.org/schemas/grapher-schema.012.json",
  "title": "Life expectancy",
  "dimensions": [{ "property": "y", "variableId": 1118466 }],
  "selectedEntityNames": ["World", "Americas", "Europe", "Africa", "Asia", "Oceania"],
  "yAxis": { "min": 0 },
  "hasMapTab": true,
  "map": {
    "colorScale": {
      "baseColorScheme": "YlGnBu",
      "binningStrategy": "manual",
      "customNumericValues": [45, 50, 55, 60, 65, 70, 75, 80, -1]
    },
    "timeTolerance": 10
  }
}
```

There is not a single life expectancy figure in this file. `variableId` points to an indicator in the database, and the data is fetched at render time. What the file does hold are design decisions that would normally be buried in the click history of a charting tool:

- **The map bins were chosen by a person**: `binningStrategy` is `manual`, with breaks every 5 years starting at 45. According to the schema, each number in the array is the upper bound of a bin, so 45 tops the first bin and 50 the second. The schema does not say which bin a value exactly on a bound falls into, or what the trailing `-1` does, and I will not guess. Bin the same data differently and the map's colours change (the series article "[Classification Decides the Conclusion](/posts/design/2026-12-10-infographic-map-classification-breaks-en)" covers this). Here the choice is written down where a reviewer can see it.
- **How missing years are filled is written here too**: `timeTolerance` is 10. According to the [Grapher JSON schema](https://files.ourworldindata.org/schemas/grapher-schema.012.json), when a country has no data for the selected year, the map colours it with the closest value within 10 years. Readers of the map cannot tell that a country's colour comes from a different year; the person making the chart should at least know.
- **The y-axis starts at 0**: `yAxis.min` is 0.
- **Anything left out takes the default**: there is no `chartTypes` field, and the schema default is two views, a line chart and a bar chart.

The schema lists more than sixty fields, each with a type, allowed values and a description; the chart type, for example, must be one of ten. The [Grapher documentation](https://docs.owid.io/projects/grapher/chart-config/) says every chart on the site is stored in this format.

```diagram
title: An OWID chart is made of three files
desc: On the left, three files: config.json holds how to draw and is edited by the chart maker; the data table holds the numbers and is updated by the data pipeline; metadata holds indicator definitions and sources, written by researchers. They combine at render time into the interactive chart on the right.
caption: The config holds an indicator ID, not numbers; moving to a new data release means changing that ID. Schematic, based on OWID's Chart API and Grapher docs.
---
<svg viewBox="0 0 420 250">
  <path class="dg-line" d="M176 50H248" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M176 125H248" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M176 200H248" marker-end="url(#arrow)"/>
  <g>
    <rect class="dg-box dg-box--accent" x="12" y="20" width="164" height="60" rx="6"/>
    <text class="dg-label" x="94" y="42" text-anchor="middle" dominant-baseline="central">config.json</text>
    <text class="dg-sub" x="94" y="62" text-anchor="middle" dominant-baseline="central">How to draw</text>
  </g>
  <g>
    <rect class="dg-box" x="12" y="95" width="164" height="60" rx="6"/>
    <text class="dg-label" x="94" y="117" text-anchor="middle" dominant-baseline="central">Data table</text>
    <text class="dg-sub" x="94" y="137" text-anchor="middle" dominant-baseline="central">Numbers, via pipeline</text>
  </g>
  <g>
    <rect class="dg-box" x="12" y="170" width="164" height="60" rx="6"/>
    <text class="dg-label" x="94" y="192" text-anchor="middle" dominant-baseline="central">metadata</text>
    <text class="dg-sub" x="94" y="212" text-anchor="middle" dominant-baseline="central">Definitions, sources</text>
  </g>
  <g>
    <rect class="dg-box" x="252" y="20" width="156" height="210" rx="6"/>
    <text class="dg-label" x="330" y="115" text-anchor="middle" dominant-baseline="central">Interactive chart</text>
    <text class="dg-sub" x="330" y="137" text-anchor="middle" dominant-baseline="central">Chart, map, table</text>
  </g>
</svg>
```

## When data updates, reviewers read the config diff

Separating the chart from its data pays off most at update time. OWID's [technical documentation](https://docs.owid.io/projects/etl/guides/data-work/update-charts/) uses a new UN population release as its example:

1. The new release enters the database as a new set of indicators.
2. An internal tool, "Indicator Upgrader", maps each old indicator to its new one. It changes the `variableId` and version fields in the config.
3. The affected charts are generated on a staging server and compared with the live site using "Chart diff"; they go live only after approval. The docs say the tool detects changes by comparing the chart config files.

So "what changed in this chart" has an answer you can read line by line. A reviewer does not have to stare at two charts looking for differences; they read which lines of the config changed. Roser's "updating data updates the charts" refers to new numbers within the same indicator; a bulk update like this one arrives as a new set of indicators, so the config's `variableId` has to change before the chart points to it.

OWID has also put an AI agent into this workflow. Its [data pipeline documentation](https://docs.owid.io/projects/etl/guides/data-work/ai-workflow/) describes updating an existing dataset as a typical, well-supported task for Claude Code, and tells staff not to skip the check command. The agent changes data and configs; people still review the diff.

## May 2026: the code becomes view-only

In October 2023, OWID's [article on the Grapher redesign](https://ourworldindata.org/redesigning-our-interactive-data-visualizations) said "Reusability is at the core of our Grapher tool" and that the code was open source under MIT. By 2026 that no longer held. The sequence:

- **2026-04-24**: OWID's head of engineering, Daniel Bachler, opens pull request [PR #6403](https://github.com/owid/owid-grapher/pull/6403), "Switch from MIT to custom transparent license".
- **2026-05-12**: the licence commit is made, with the message "switch to proprietary licence and add contributor agreement".
- **2026-05-13**: the PR is merged. [CONTRIBUTING.md](https://github.com/owid/owid-grapher/blob/master/CONTRIBUTING.md) now reads "As of May 2026, this repository is no longer licensed under the MIT licence".

The new [LICENSE.md](https://github.com/owid/owid-grapher/blob/master/LICENSE.md) lets you "view and study" the code. Copying, modifying, distributing, or using any part of it in your own project, product or service requires prior written permission from Global Change Data Lab. Versions obtained before the change remain under MIT, since the MIT grant cannot be revoked for those versions.

Outside contributors face a new step: before a PR can be merged they must sign a contributor agreement that assigns copyright in the contribution to Global Change Data Lab, which licenses it back to them. As of December 2026, the [agreement file](https://github.com/owid/owid-grapher/blob/master/CONTRIBUTOR_AGREEMENT.md) is still headed "draft pending review". Grapher's JavaScript package now lives in OWID's own registry, and [installing it requires a token](https://docs.owid.io/projects/grapher/getting-started/) that the docs say is not generally available.

What did not change is the charts and data: the charts, articles and data OWID produces remain CC BY, and the Chart API stays open. The [FAQ](https://ourworldindata.org/faqs) treats the two separately: charts can be reused without permission; the code needs a request first.

Why the change? OWID has not published a separate explanation. The reason given in the PR description is:

> We intend to grant rights to projects that are interested in re-using our code, but we want to have better visibility and reserve the right to reject re-use scenarios that are not in line with our mission.

In other words, they want to know who is using the code and keep the right to refuse uses that do not fit their mission. Which uses they have in mind, they have not said, and we will not guess for them.

## What changes for people who make charts

If you only reuse OWID's charts or data, nothing has changed: embed them, download the CSV, drop a PNG into slides, and credit the source as before. To get one country's rows, add `?csvType=filtered&country=~TWN` to the CSV URL; [Taiwan's life expectancy rows](https://ourworldindata.org/grapher/life-expectancy.csv?csvType=filtered&country=~TWN), for example, returns only Taiwan, ready to redraw without cleaning.

If you planned to build your own charting tool on Grapher's code, you now need to write and ask first. If you want the same "config plus data" approach in a tool you are free to use, look at [Vega-Lite](https://github.com/vega/vega-lite): a chart is again a JSON spec, under the BSD-3-Clause licence.

The episode is also a reminder that when you pick a charting tool, the licence matters as much as the output, and licences change. Using Grapher's config format as a reference is fine; tying a whole team's chart pipeline to a library whose licence can change calls for an exit plan first. One of Roser's 2017 reasons for building Grapher was that "an external web service may be shut down or change for reasons we cannot control." That now applies to anyone who depended on Grapher.

## Turn your own charts into spec plus data

You do not need OWID's code to borrow the approach. The core idea is one rule: put "how to draw" and "what to draw" in two files. This matters most when an agent makes the chart. If an agent outputs a PNG, a person can only hunt for errors by eye; if it outputs a spec, a person can read it line by line and a program can check it.

Try it tonight with a chart you made recently:

1. **Pull out the data**: save the numbers as `data.csv`, one observation per row, with short English column names. For example, three products with twelve months of revenue each become 36 rows, one per product per month, with columns `product`, `month` and `revenue`.
2. **Write the spec**: create `chart.json` with the title, chart type, which column maps to x and y, which items show by default, and where the axis starts. For maps or colour scales, write the binning method and the breaks; if values are missing, write how they are filled. Keep every data value out of the spec. To actually render it, you can write the spec in the Vega-Lite format mentioned above and point it at the CSV; if you would rather not learn a new format, a short script that reads both files and draws the chart works too.
3. **Add a check**: write a short script that confirms every column the spec mentions exists in the CSV, the breaks cover the data's minimum and maximum, and the title is not empty.
4. **Have the agent change only the spec**: next time you ask an agent to revise the chart, ask for a new `chart.json`. Review the diff between the two versions, not the two images.

Once you have done this, decisions that used to hide inside a tool (where the bins break, which year fills a gap) become a few visible lines of text. This is the claim the series [overview](/posts/design/2026-12-10-infographic-design-series-intro-en) makes about AI-generated charts: keep the data and text in the code layer so the chart can be checked (the benchmark evidence is in "[Where AI-Made Infographics Go Wrong](/posts/design/2026-12-10-infographic-ai-infographic-errors-en)"). OWID shows with 14,000 charts that the approach works, and its 2026 licence change is a reminder that the tools along the way may not stay open.

## References

- Our World in Data, "[About us](https://ourworldindata.org/about)": organisation, Global Change Data Lab, number of charts
- Our World in Data, "[FAQs and User Guidelines](https://ourworldindata.org/faqs)": CC BY for charts and data; Grapher code requires permission
- owid/owid-grapher, [README](https://github.com/owid/owid-grapher): licence notice and excerpt from Max Roser's 2017 Reddit AMA
- owid/owid-grapher, [LICENSE.md](https://github.com/owid/owid-grapher/blob/master/LICENSE.md), [CONTRIBUTING.md](https://github.com/owid/owid-grapher/blob/master/CONTRIBUTING.md), [CONTRIBUTOR_AGREEMENT.md](https://github.com/owid/owid-grapher/blob/master/CONTRIBUTOR_AGREEMENT.md)
- owid/owid-grapher, [PR #6403 "Switch from MIT to custom transparent license"](https://github.com/owid/owid-grapher/pull/6403) (merged 2026-05-13) and [commit d692b048](https://github.com/owid/owid-grapher/commit/d692b048c2)
- Boukarim, Swinehart, Mersmann (2023), "[Redesigning our interactive data visualizations](https://ourworldindata.org/redesigning-our-interactive-data-visualizations)"
- OWID technical docs: [Grapher Chart API](https://docs.owid.io/projects/etl/api/chart-api/), [The chart config](https://docs.owid.io/projects/grapher/chart-config/), [Getting started](https://docs.owid.io/projects/grapher/getting-started/), [Update charts](https://docs.owid.io/projects/etl/guides/data-work/update-charts/), [AI-powered workflow](https://docs.owid.io/projects/etl/guides/data-work/ai-workflow/)
- [Grapher JSON schema 012](https://files.ourworldindata.org/schemas/grapher-schema.012.json)
- [Life expectancy config file](https://ourworldindata.org/grapher/life-expectancy.config.json) (fetched December 2026)
- [vega/vega-lite](https://github.com/vega/vega-lite) (BSD-3-Clause)
