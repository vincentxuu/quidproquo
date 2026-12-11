---
title: "How the FT's Chart Doctor Fixes a Chart: Visual Vocabulary, the Chart Doctor Column and Open Templates, and Which Rules Have Evidence"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, journalism, reading-guide]
lang: en
series:
  name: "Infographic Design"
  order: 39
tldr: "The FT graphics team has published a chart-selection poster organised by nine data relationships (with a traditional Chinese edition), a 2016–2019 makeover column and GitHub templates; bars from zero and grey with one accent colour have experiments behind them, while the nine-way taxonomy and the title-then-axes reading order do not. To fix a chart, follow the column's seven steps: can it stand alone, pick a meaningful baseline, reorient so labels read, restore context, colour only what matters, annotate the conclusion, move technical detail to the subtitle."
description: "A guide to what the Financial Times (FT) visual and data journalism team has made public: the nine relationship categories of the Visual Vocabulary poster and the one-line warning on each, the UNESCO makeover and the COVID chart revisions from the Chart Doctor column, and what the chart-doctor and template repositories contain. Each rule is checked against the experimental evidence, the 2020 log-scale dispute is laid out, and the post ends with a makeover routine you can apply to your own chart."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-ft-visual-data)

In March 2020 John Burn-Murdoch of the Financial Times (FT) made a chart: one line per country, days since the 100th confirmed case along the bottom, cumulative confirmed cases up the side. He later recalled in an [Eye magazine interview](https://www.eyemagazine.com/feature/article/conversation-with-john-burn-murdoch) that it was meant to sit quietly on a tracker page, but the reaction on social media was so large that the team realised "data visualisation is essentially going to be the language of the pandemic".

Plenty of people know that chart. Fewer know how much of its team's practice is public: a chart-selection poster organised by data relationship, a column that took one bad chart at a time and showed how to fix it, and a few GitHub repositories of templates. The poster and repositories are free, the poster has a traditional Chinese edition and has been rebuilt in Tableau and Power BI for the business-reporting world; the column itself needs an FT registration to read in full.

This post covers what the FT has published, how to use it day to day, which of its rules have experiments behind them and which are newsroom habit, and one design decision that is still argued over. By the end you can take the steps from the FT column and fix a chart of your own.

## Who the team is

Charts and data reporting at the FT belong to the Visual and Data Journalism department, headed by [Alan Smith](https://www.ft.com/alan-smith). Before the FT he ran digital content at the UK Office for National Statistics (ONS) and was made an OBE for services to official statistics; he [joined the FT as data visualisation editor in 2015 and has led the department since 2019](https://linkedin.com/in/alan-smith-obe-37385935).

Smith later wrote the FT's approach up as *How Charts Work* (2022); the traditional Chinese edition is published by Business Weekly in Taiwan.

Burn-Murdoch joined the FT in 2013, became widely known for the pandemic trackers, and is now chief data reporter with a weekly column, Data Points ([GIJN, 2025](https://gijn.org/stories/data-visualization-storytelling-tips-john-burn-murdoch/)).

In the 2021 Eye interview he described the team's shape at the time: about 20 people, half of them developers, designers and statisticians; the rest split between quick-turnaround graphics for print and web, larger interactive and custom map work, and generalists like him who find data, make charts and write ([Eye, 2021](https://www.eyemagazine.com/feature/article/conversation-with-john-burn-murdoch)).

The same interview mentions two things about standards. First, the FT has "a clear style guide for all our charts, which is constantly refined", and nearly every chart is built from D3 templates: decide it is a line or a column chart, then pipe the data in. Second, the team brought the paper's subeditors and headline writers in to work on chart titles. That internal style guide is not public. What outsiders can see is the following three things.

| What is public | When | Contents | Use it for |
|---|---|---|---|
| [Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary) poster | 2016 onward, more languages added over time | Nine relationship categories, several chart types each, a one-line warning per category | Choosing: decide which relationship you are showing, then shortlist chart types |
| [Chart Doctor](https://www.ft.com/chart-doctor) column | 2016–2019 | One topic per piece, often reworking a real chart | Fixing: follow the steps on your own chart |
| [chart-doctor](https://github.com/Financial-Times/chart-doctor) and [visual-vocabulary-templates](https://github.com/ft-interactive/visual-vocabulary-templates) repositories | From 2016 and 2017 | Poster PDFs, reading lists per chart type, D3 templates | Looking up references for a chart type; adapting a template if you need one |

## Visual Vocabulary: decide which relationship you are showing

Visual Vocabulary is a large poster that sorts dozens of chart types into nine columns by the relationship you want the reader to see: Deviation (for example, how far each country sits above or below a reference value), Correlation, Ranking, Distribution, Change over Time, Magnitude, Part-to-whole, Spatial and Flow.

It was inspired by the [Graphic Continuum](https://policyviz.com/2014/09/09/graphic-continuum/) of economist Jon Schwabish and designer Severino Ribecca. Smith explained the motive in a [2016 column](https://www.ft.com/content/304419ec-63a3-11e6-8310-ecf0bddad227): a Pew Research Center survey found that [only 63% of American adults could correctly read a scatter plot](https://www.pewresearch.org/short-reads/2015/09/16/the-art-and-science-of-the-scatterplot/). Should newspapers simply drop scatter plots? No, he argued, because the FT's best-performing tweet that year was a scatter plot about the Brexit referendum. He chose to teach the whole newsroom to recognise more kinds of chart, and the poster is the core of an FT newsroom-wide training session, and the [README](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md) is blunt about the aim: "This is not an attempt to teach everyone how to make charts, but how to recognise the opportunities to use them effectively alongside words."

The most useful part of the poster is not the thumbnails but the sentence at the head of each column. A few worth remembering:

- **Correlation**: unless you tell them otherwise, many readers will assume the relationship you show is causal.
- **Magnitude**: usually shows a counted number (barrels, dollars, people) rather than a calculated rate or percentage. A column chart "must always start at 0 on the axis", because readers compare the lengths of the bars and cutting off part of the length breaks the proportions; a lollipop chart "does not have to start at zero (but preferable)".
- **Part-to-whole**: if the reader only cares about the size of the components, use a magnitude chart instead.
- **Spatial**: aside from locator maps, use maps only when precise locations or geographical patterns matter more than anything else. A choropleth (regions shaded by value) should show rates, such as cases per 100,000 people in each county, not totals.

The poster exists in English, Japanese, traditional and simplified Chinese, French, Spanish and German, plus an edition for schools ([GitHub commit history](https://github.com/Financial-Times/chart-doctor/commits/main/visual-vocabulary)). Its content is licensed CC BY-SA 4.0, so you may adapt it with attribution and share under the same licence. The community has built a [Tableau edition](https://www.tableau.com/blog/what-i-learned-recreating-financial-times-visual-vocabulary-tableau-94516) and a [Power BI edition](https://sqljason.com/2018/12/financial-times-visual-vocabulary-power-bi-edition.html), each with working examples of every chart.

**Using it day to day.** Write down the sentence you want the reader to say after looking, and see which column its verb falls into: "A is bigger than B" is magnitude, "the higher X, the higher Y" is correlation, "dropped to fifth this year" is ranking. Pick two or three candidates in that column, read the column's warning, then decide. The same "write the judgment first, then pick the form" method is laid out in full in [Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en).

## The Chart Doctor column: how to fix a chart

Chart Doctor was written by Smith, sometimes with colleagues. The pieces on the [column page](https://www.ft.com/chart-doctor) run from May 2016 to March 2019.

The topics range widely: election maps, why the FT makes so few clickable graphics, how to use Marimekko charts, turning data into sound. The most practical is the November 2017 piece "[Data visualisation mistakes — and how to avoid them](https://www.ft.com/content/3b59f690-d129-11e7-b781-794ce08b24dc)", which fixes one bad chart step by step and gives the reason for each step. (FT articles require registration or a subscription to read in full.)

### The UNESCO chart: seven steps

In 2014 UNESCO asked Smith to review the charts in a series of reports on education in the Asia-Pacific region. He singled out one: the gender parity index of primary-school intake by country, where 1 means boys and girls have equal access and values below 1 mean fewer girls enrol. The original was a row of bright red columns with slanted country names and an unexplained grey band across the middle. Smith's rework:

1. **Ask whether the chart can stand on its own.** Could a reader who skips the report text understand it? The original could not: nothing explained the grey band, the rotated labels demanded a tilted head, and the saturated red was "the equivalent of UPPER CASE SHOUTING".
2. **Find a meaningful baseline.** The original axis ran from 0.82 to 1.12, and Smith says there was only one reason for that: it was the software default. A value of 1 means boys and girls have equal access, so 1 becomes the reference line, with bars growing one way above it and the other way below.
3. **Reorient so labels read.** Columns become horizontal bars, so country names sit level. A line of plain text above the axis says what each direction means: more boys enrolling to the left, more girls to the right.
4. **Put the hidden context back.** The grey band was UNESCO's target range. Without it, readers cannot tell which countries are doing well.
5. **Use colour only for the point.** Colour only the countries missing the target. They miss it in two directions, girls disadvantaged or boys disadvantaged, so use two colours and leave every other country grey.
6. **Let annotation state the conclusion.** Write the main message on the chart so readers do not have to infer it.
7. **Write the title for a general reader and push technical detail down.** The indicator's formal name and the source matter, but they are not what the reader should see first; they go in the subtitle and footnotes.

After the rework, Pakistan, barely noticeable before, becomes the centre of the chart: no country on the chart disadvantages girls more. Smith adds that many charts cannot be rescued this way, so reports should adopt a "fewer but better" rule. Let the charts answer "what?" and "how much?" so the text can get on with "why?" and "so what?".

### The COVID chart: same data, new words and colours

In a webinar Burn-Murdoch walked back through the revisions of the 2020 tracker chart ([GIJN's 2025 write-up](https://gijn.org/stories/data-visualization-storytelling-tips-john-burn-murdoch/)). It began with a colleague's email: how do other countries compare with Italy?

The first version, made with ggplot2 in R, technically answered the question, but he did not think it would resonate with ordinary readers. The later versions:

- **A title that answers the question**: most countries are on the same trajectory, while a few have slowed the spread.
- **No legend**: readers had been flicking between a colour key and the lines, so he moved the country names onto the lines.
- **Colour groups**: East Asian countries in blue, Italy in black, the UK and US in strong colours of their own, everyone else faded to grey.
- **Annotations**: a reference line for "doubling every two days", plus markers for when several countries locked down.

He stressed that none of the data or the chart's basic geometry changed across these versions; only the text, colour, labels and annotations did. His summary rule: "Minimize distraction. Maximize contrast." A red line in a sea of grey lines jumps out at once; if every line is a different colour, nothing does.

## What is in the open repositories

The most useful thing in [Financial-Times/chart-doctor](https://github.com/Financial-Times/chart-doctor) is the [Visual Vocabulary README](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md): every chart type on the poster comes with further reading, including Cleveland and McGill's perception experiments, related Chart Doctor columns and arguments such as whether an axis must start at zero. Under Change over Time, for instance, it lists three pieces arguing that line charts need not start at zero.

[visual-vocabulary-templates](https://github.com/ft-interactive/visual-vocabulary-templates) holds D3 templates that its README calls mere "starting points for static graphics to be further refined through Illustrator", with only maintenance updates since 2021. So treat these repositories as a reference shelf. If you want charts that follow FT rules, the practical route is to move the rules into the default styles of your own tool (Excel, Datawrapper, matplotlib).

## Which FT rules have experiments behind them

The FT stresses that it takes research seriously. Burn-Murdoch says the team spends a lot of time on "actual academic and scientific research on what makes data visualisation effective" ([FT interview](https://professional.ft.com/en-gb/blog/data-visualisation-ft-what-makes-it-unique/)). Matching the rules they have stated publicly against that research gives this:

| FT rule | Where stated | What the research says | Verdict |
|---|---|---|---|
| Columns start at zero (not required for lollipops or lines) | Visual Vocabulary | [Correll et al. 2020](https://arxiv.org/pdf/1907.02035): truncating the y-axis makes readers overestimate differences, even when a break symbol is drawn | Supported by experiment |
| Grey background with one accent colour | Burn-Murdoch webinar | [Ajani et al. 2021](https://par.nsf.gov/servlets/purl/10350268): highlighting the point in colour plus a conclusion annotation made readers more likely to write down the intended conclusion; decluttering alone did not | Supported; see [Make the Point Pop Out: Focus Beats Decluttering](/posts/design/2026-12-10-infographic-focus-over-declutter-en) |
| Direct labels instead of a legend | Burn-Murdoch webinar, COVID revision | [Franconeri et al. 2021 review](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf): looking back and forth between legend and data slows reading | Supported; see [Where the Words Go](/posts/design/2026-12-10-infographic-annotation-legends-en) |
| A narrative title with several annotations beats a minimal chart | Burn-Murdoch webinar | [Stokes et al. 2022](https://arxiv.org/pdf/2208.01780): readers *preferred* the most heavily annotated version; the study measured preference and takeaways, not answer accuracy | Preference supported; "understood better" not yet shown |
| Readers look at the title, then the axes, then the data (a Z path) | Burn-Murdoch webinar | [Borkin et al. 2016](http://olivalab.mit.edu/Papers/07192646.pdf): the title is among the most-viewed and most-recalled elements; but viewed often is not viewed first, and the paper reports no title-axes-data order | "Titles get the most attention" supported; the order is not |
| Choose charts by nine relationship types | Visual Vocabulary | No experiment has compared choosing by these nine categories against other methods | A teaching taxonomy, not an experimental finding |

Smith concedes the last row himself. Introducing the Graphic Continuum, he wrote that every taxonomy risks presenting an overly simplified and prescriptive view of chart design, but that this misses the point: there is a grammar of charts everyone can learn, just as composers first learn the scales they will later break ([2016 column](https://www.ft.com/content/304419ec-63a3-11e6-8310-ecf0bddad227)).

How to use the table. Bars from zero, grey with one accent and direct labels are safe to follow. Annotate generously, but test with comprehension questions, not just "do you like it". Treat the reading order and the nine-way taxonomy as working habits, not as "research shows" ammunition. If you are deciding whether your weekly report titles should state the conclusion, read [Should a Chart Title State the Conclusion?](/posts/design/2026-12-10-infographic-conclusion-titles-en); the eye-tracking data on how long titles are viewed is in [What Makes a Chart Memorable](/posts/design/2026-12-10-infographic-borkin-memorability-en).

## A chart still argued over: the log scale

The FT tracker's vertical axis was logarithmic: each major tick is ten times the one before, so data growing at a constant rate plots as a straight line. That drew plenty of objections at the time.

In a [March 2020 video](https://www.ft.com/video/9a72a9d4-8db1-4615-8333-4b73ae3ddff8) Burn-Murdoch answered the most common questions. Why a log scale? Viruses spread exponentially; on a log axis that becomes a straight line, so readers can see that "cases doubling every two, three, four days" is the path most countries share, and where their own country might be in a few days. Doesn't that make it look less serious? The aim, he said, was to inform people of the severity without panicking them. Why not adjust for population? Because per-capita figures would leave the slopes unchanged and only shift the lines up or down, making large countries look less alarming and small ones worse, while the numbers people hear in the news are counts of people. He also explained that the axis label was changed from "cumulative cases" to "cumulative confirmed positive tests", since how many cases a country confirms depends heavily on how many people it tests.

The opposing evidence comes from an experiment published the same year in *Health Economics*. [Romano et al. 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7461444/) showed American adults the same COVID death data on a linear or a log scale; those who saw the log version had a less accurate understanding of how the pandemic had developed, made less accurate predictions, and held different policy preferences. The authors recommend linear scales as the media default.

The two sides are answering different questions. Romano tested whether readers can tell how bad things are and where they are heading; the FT chart asked readers to compare growth rates across countries. This is the Visual Vocabulary's first step in action: be clear about the judgment you want from the reader, and let the scale follow it. If your audience is the general public and you must use a log axis, at least spell out how to read it in the title or an annotation (for example, "the steeper the line, the faster cases double"), and offer a linear version for readers who only want to know "how many now".

## Before you copy the FT

- **The internal style guide is not public.** The look you recognise (salmon-pink background, typeface, spacing) comes from internal standards and templates; what is public are the principles for choosing and fixing charts.
- **The column stopped in 2019.** Practice since 2020 is scattered across webinars, interviews and Burn-Murdoch's column, with no systematic write-up.
- **The evidence comes mostly from English-speaking readers.** The experiments in the table above mainly used English-language participants and none tested Chinese readers; whether Chinese readers treat annotations and legends the same way is unknown.
- **FT charts are drawn for financial readers.** The team was already comfortable with log scales from financial data ([Eye, 2021](https://www.eyemagazine.com/feature/article/conversation-with-john-burn-murdoch)). Log scales and deviation charts aimed at a general audience need one more step of explanation.

## Try it: fix one of your own charts the FT way

Pick a chart you made recently (a weekly report, a slide, a dashboard) and run it through the order of the UNESCO piece. Each step comes with a question you can answer on the spot:

| Step | Ask yourself | Common fix |
|---|---|---|
| 1. Can it stand alone | If I sent only this chart to a colleague who has not read the report, would they understand it? | Add the missing explanation, or decide the chart should go |
| 2. Scale | Did I choose where the axis starts, or did the software? | Columns from zero; if there is a meaningful baseline (target, 100%, parity), centre on it |
| 3. Orientation | Are category names slanted or cut off? | Switch columns to horizontal bars, set names level; add a line of text saying what each direction means |
| 4. Context | Does the reader know what counts as good or bad? | Add a target line, an average or last year's figure |
| 5. Colour | How many colours are there, and does each have a reason? | Everything grey, colour only the point |
| 6. Annotation | Does the reader have to work out the conclusion, or is it on the chart? | Write one conclusion sentence next to the data; replace the legend with direct labels |
| 7. Title | Does the title describe the axes, or say what you found? | Title states the finding; definitions and source go in the subtitle or footnote |

When you are done, send the new version on its own to a colleague who has not seen it and ask: "What is this chart saying, and where on the chart do you see that?" The rework succeeded only if the answer matches the sentence you wrote at the start and the reason points to the right place. And if step one tells you the chart cannot stand on its own, Smith's "fewer but better" applies: delete it.

## References

- Financial Times. [Visual Vocabulary README and poster PDFs (including traditional Chinese)](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary). GitHub, 2016–2024.
- Financial Times. [chart-doctor repository](https://github.com/Financial-Times/chart-doctor). GitHub.
- Financial Times. [visual-vocabulary-templates](https://github.com/ft-interactive/visual-vocabulary-templates). GitHub.
- Smith, A. (2016). [Simple techniques for bridging the graphics language gap](https://www.ft.com/content/304419ec-63a3-11e6-8310-ecf0bddad227). *Financial Times*, Chart Doctor.
- Smith, A. (2017). [Data visualisation mistakes — and how to avoid them](https://www.ft.com/content/3b59f690-d129-11e7-b781-794ce08b24dc). *Financial Times*, Chart Doctor.
- Financial Times. [The Chart Doctor column page](https://www.ft.com/chart-doctor).
- Financial Times. [Alan Smith author page](https://www.ft.com/alan-smith).
- Alan Smith OBE. [LinkedIn profile](https://linkedin.com/in/alan-smith-obe-37385935).
- Walters, J. L. (2021). [Conversation with John Burn-Murdoch](https://www.eyemagazine.com/feature/article/conversation-with-john-burn-murdoch). *Eye Magazine*.
- Financial Times (c. 2021). [Data visualisation at the FT: what makes it unique](https://professional.ft.com/en-gb/blog/data-visualisation-ft-what-makes-it-unique/). FT Professional.
- Duggal, H. (2025). [From Data to Storytelling: Concept and Design Tips from the Financial Times' John Burn-Murdoch](https://gijn.org/stories/data-visualization-storytelling-tips-john-burn-murdoch/). GIJN.
- Financial Times (2020). [Coronavirus trajectory tracker explained](https://www.ft.com/video/9a72a9d4-8db1-4615-8333-4b73ae3ddff8) (video and transcript).
- Goo, S. K. (2015). [The art and science of the scatterplot](https://www.pewresearch.org/short-reads/2015/09/16/the-art-and-science-of-the-scatterplot/). Pew Research Center.
- Schwabish, J., & Ribecca, S. (2014). [The Graphic Continuum](https://policyviz.com/2014/09/09/graphic-continuum/). PolicyViz.
- Kriebel, A. (2018). [What I learned from recreating the Financial Times' Visual Vocabulary in Tableau](https://www.tableau.com/blog/what-i-learned-recreating-financial-times-visual-vocabulary-tableau-94516). Tableau Blog.
- Thomas, J. (2018). [Financial Times Visual Vocabulary: Power BI Edition](https://sqljason.com/2018/12/financial-times-visual-vocabulary-power-bi-edition.html).
- Correll, M., Bertini, E., & Franconeri, S. (2020). [Truncating the Y-Axis: Threat or Menace?](https://arxiv.org/pdf/1907.02035) *CHI 2020*.
- Ajani, K., Lee, E., Xiong, C., Knaflic, C. N., Kemper, W., & Franconeri, S. (2021). [Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication](https://par.nsf.gov/servlets/purl/10350268). *IEEE TVCG*.
- Stokes, C., Setlur, V., Cogley, B., Satyanarayan, A., & Hearst, M. A. (2022). [Striking a Balance: Reader Takeaways and Preferences when Integrating Text and Charts](https://arxiv.org/pdf/2208.01780). *IEEE TVCG*.
- Franconeri, S. L., Padilla, L. M., Shah, P., Zacks, J. M., & Hullman, J. (2021). [The Science of Visual Data Communication: What Works](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf). *Psychological Science in the Public Interest*.
- Borkin, M. A., et al. (2016). [Beyond Memorability: Visualization Recognition and Recall](http://olivalab.mit.edu/Papers/07192646.pdf). *IEEE TVCG*.
- Romano, A., Sotis, C., Dominioni, G., & Guidi, S. (2020). [The scale of COVID-19 graphs affects understanding, attitudes, and policy preferences](https://pmc.ncbi.nlm.nih.gov/articles/PMC7461444/). *Health Economics*, 29(11).
