---
title: "Datawrapper and Flourish: How Chart Rules Become Tool Defaults, and What Changed After an Acquisition"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, journalism, tools, acquisition, reading-guide]
lang: en
series:
  name: "Infographic Design"
  order: 106
tldr: "Datawrapper hard-codes rules such as bar charts starting at zero and documents the reason behind every restriction; Flourish offers templates and freedom and puts its rules in blog posts and an AI assistant. Since Canva bought Flourish in 2022, its plans have moved onto Canva subscriptions. Treat tool defaults as a starting point, and find the reason behind a default before you override it."
description: "How the newsroom charting tool Datawrapper builds zero baselines, no axis titles, no hidden data and color-blindness checks into the product, why it refused dual-axis charts in 2018 and allowed them in 2026, compared with Flourish's template approach and the plan and product changes after Canva acquired it in 2022."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-datawrapper-flourish)

Build a column chart in [Datawrapper](https://www.datawrapper.de/), try to start the y-axis at 50 so the gap looks bigger, and you will find you can't. The y-axis can only start at zero or below. That is not a missing feature; it is deliberate. Co-founder Mirko Lorenz said in an interview that users ask for it from time to time, [and "we never have and we never will"](https://dirkmjk.nl/en/243/datawrappers-policy-on-bad-graphs).

Datawrapper and [Flourish](https://flourish.studio/) are two online charting tools that newsrooms use a lot: paste in data, pick a chart type, and within minutes you have an embed code for your article. Both were founded by people with a data-journalism background, yet they answer "where should the rules live?" differently. Datawrapper builds rules into the tool, so some charts simply cannot be made. Flourish gives you many templates and settings, keeps its rules in blog posts, and lately hands the reminding to an AI assistant.

This piece covers how the two companies handle chart rules, and what changed in Flourish's product and plans after the design platform [Canva](https://www.canva.com/) bought it in 2022. By the end you should be able to use a tool's defaults as a starting point, tell which defaults rest on research and which on editorial judgment, and know what you are overriding when you change one.

## Where the two tools came from

**Datawrapper** started in Germany. Lorenz was then teaching data journalism at ABZV, a German press-training institute. In his [ten-year anniversary post](https://www.datawrapper.de/blog/datawrapper-beta-anniversary) he recalls that in 2012 a simple line or bar chart cost a newsroom graphics desk hours of work. With initial funding from ABZV he had a prototype built and launched a public beta in February 2012. Developer Gregor Aisch is also a co-founder and led product design and development. Today the [team is more than 30 people](https://www.datawrapper.de/about-us), most of them in Berlin, and co-CEO David Kokkelink is another co-founder.

**Flourish** grew out of the data-visualization studio [Kiln](https://kiln.digital/). It was co-founded by [Duncan Clark](https://duncanclark.net/) and Robin Houston, who had spent years making bespoke visualizations. In the [acquisition announcement](https://flourish.studio/blog/flourish-canva/) Clark says they wanted to open up animation, interaction and narrative, things that used to require code, to non-coders. Flourish launched in 2018 around templates: bar chart races, 3D globes, scrolling stories, each a template you fill with your own data.

Their users overlap, but the starting points differ. Datawrapper wants reporters on deadline to produce error-free bar charts, line charts and maps quickly; Flourish wants non-engineers to make charts that used to need code. That difference shapes how each treats rules.

## Datawrapper: rules as things you cannot do

Datawrapper's docs and blog contain a group of articles that explain why the tool won't let you do something. Each covers one restriction built into the product, with the reason and an alternative.

| What you want to do | What Datawrapper does | The reason it gives |
|---|---|---|
| Start a column or bar chart axis above zero | The minimum cannot exceed zero | Cites Pandey et al.'s 2015 experiment: readers shown a truncated axis took away the exaggerated message |
| Add x- or y-axis titles | No option, except in scatter plots | Inside the chart they collide with data, outside they eat width on phones, rotated 90 degrees they make readers tilt their heads; put the explanation in the title or description |
| Hide data behind tabs or drop-downs | Not offered | Quotes Archie Tse of The New York Times: if you make a tooltip or rollover, assume no one will ever see it |
| Show a five-point survey scale (strongly disagree to strongly agree) as diverging stacked bars: each row centered on a midline, agreement to the right, disagreement to the left | Decided against in 2018 | Readers struggle to compare lengths on either side of the center line, and may read half of the neutrals as agreeing and half as disagreeing |

The truncated-axis rule is in [Why our column and bar charts start at zero](https://www.datawrapper.de/docs/why-our-column-and-bar-charts-start-at-zero). The doc doesn't stop at "no"; it offers three alternatives: a dot plot, a line chart, or charting the differences between bars directly. Dot plots have no filled bar, so readers don't expect them to start at zero. Whether anyone polices truncated axes in annual reports, ads and election leaflets is covered in [Who Polices Misleading Charts: Annual Reports, Ad Rulings and Political Leaflets](/posts/design/2026-12-10-infographic-misleading-chart-regulation-en).

The axis-title rule is in [Why many Datawrapper charts don't include axis labels](https://www.datawrapper.de/docs/why-datawrapper-does-not-include-axis-labels-for-many-charts). No experiment is cited; it is a space trade-off, since phones are narrow and the room is better spent on data. The doc also shows workarounds: append the unit to the tick numbers, or add a line as a text annotation.

The no-hidden-data rule is in [Our explanatory approach to visualizing data](https://www.datawrapper.de/academy/our-explanatory-approach). Datawrapper positions itself as a tool for explanatory charts: the author decides what readers see first, and anything important must be visible at first glance, not in a layer readers have to click to reveal.

The diverging-bars rule is a long blog post, [The case against diverging stacked bars](https://www.datawrapper.de/blog/divergingbars), by Lisa Charlotte Muth and Aisch. It opens by stating its premises: readers care most about what share agrees and what share disagrees, and "don't know" is data that must not be dropped. Under those premises, 100% stacked bars read better. The post also grants that for charts where the overall shape is the point, like population pyramids, diverging bars are the right call.

The evidence behind these four differs. The truncated axis has an experiment; axis titles are a layout trade-off; no hidden data is newsroom experience; diverging bars are an argument built on stated premises. What they share is that every reason is written down, so you can judge one by one whether it applies to your situation.

## Rules that are on by default: not blocking you, doing it first

Another kind of rule forbids nothing. It is switched on by default, or checked automatically.

- **Direct labels**: on desktop, line, pie and donut charts [label categories directly by default](https://www.datawrapper.de/blog/text-in-data-visualizations) instead of using a legend; on narrow phone screens the legend moves to the top. Why direct labels read better than legends is covered in [Where the Words Go: Direct Labels, Legends, Leader Lines and How Much to Annotate](/posts/design/2026-12-10-infographic-annotation-legends-en).
- **Color-blindness check**: since February 2018, Datawrapper [compares every pair of colors in a chart](https://www.datawrapper.de/blog/colorblind-check) and shows a warning below the chart when they become indistinguishable under simulations of three types of color-vision deficiency. When Aisch wrote the post he checked about 1,200 recently published charts and found roughly 9% used colors color-blind readers would struggle with.
- **Dark mode and keyboard access**: with "Automatic dark mode" on, an embedded chart follows the reader's system setting, and Datawrapper's own [contrast algorithm](https://www.datawrapper.de/dark-mode) recalculates the colors. In October 2026 it added [full keyboard navigation](https://www.datawrapper.de/blog/keyboard-navigation-dynamic-font-scaling) so screen-reader users can move through the data point by point. In the checks discussed in [Beyond Alt Text: Getting the Point of a Chart to Readers Who Can't See It — Description Order, Data Tables, Color Vision, and Chartability Checks](/posts/design/2026-12-10-infographic-accessibility-beyond-alt-en), these are the parts a tool can do for you.

The color check is worth copying. Aisch notes that color-blindness tools already existed; the problem is that people forget to use them. So instead of writing another color guide, they made the tool check every time.

## Rules change too: dual axes, from refused to allowed

In May 2018 Muth wrote [Why not to use two axes, and what to use instead](https://www.datawrapper.de/blog/dualaxis), explaining why Datawrapper had no dual-axis charts. The scales of the two axes are arbitrary and can be tuned so two lines appear to move together, while readers apply their habits from single-axis line charts.

In July 2026 a correction appeared at the top of that post: they had changed their minds. In some cases a dual-axis chart really is the best way to show the data, and people who have learned to read them, in financial services for example, are not misled and find them very useful. Users on the Business plan can now build them. The original stays up because general readers may still compare the heights of the two lines directly. They also wrote a [guide to dual-axis charts](https://www.datawrapper.de/blog/dual-axis-charts-guide) on when to use them and how to make them less misleading, for instance only when the two series have different units.

The reversal shows that the reason behind a default is tied to who the readers are. The same dual-axis chart can mislead a general news audience and be an efficient tool for a trader who watches price and volume every day. Once Datawrapper's users include fields like finance where people are used to dual axes, the line moves with the readers. The feature is limited to the paid Business plan; free users still cannot make one.

In December 2025 Datawrapper [redesigned its website](https://www.datawrapper.de/blog/new-website-launch) to put dark mode, accessibility support and PowerPoint export front and center. PowerPoint export is not a newsroom need; it is for people making presentations and reports.

## Flourish: templates and freedom, rules elsewhere

Flourish takes nearly the opposite approach. Its [help center](https://helpcenter.flourish.studio/hc/en-us/articles/9970876439695-How-do-adjust-the-minimum-and-maximum-of-your-axes) shows how to set custom minimum and maximum values in the X and Y axis settings, with no exception mentioned for bar charts. Color advice lives on the blog: [5 pitfalls to avoid when working with color](https://flourish.studio/blog/color-in-data-visualization) recommends no more than 6 to 8 colors per chart, with the important items colored and the rest gray. That matches Datawrapper's advice; the difference is that Flourish reminds rather than blocks.

Accessibility works the same way. Flourish's [accessibility page](https://flourish.studio/accessibility) lists screen-reader descriptions, keyboard navigation and auto-contrast labels. But it says plainly that it does not claim blanket conformance with level AA of WCAG, the international web accessibility standard: whether a finished chart works for everyone depends on the user's choices of colors, titles and annotations. The tool supplies the parts; the responsibility sits with whoever makes the chart.

That doesn't mean Flourish ignores rules. Its use cases are broader: marketing decks, election results, scrollytelling. A hard "never truncate a bar chart" rule makes sense for news graphics, but is hard to apply across a template platform that wants to serve everyone.

## What changed after Canva bought Flourish

On 2 February 2022 Flourish [announced it had joined Canva](https://flourish.studio/blog/flourish-canva/). Two changes came that day: every free user could create private projects (previously the main feature of the paid Personal plan, which therefore closed to new subscribers), and a plug-in let Flourish's interactive graphics go into Canva presentations and designs.

The direction over the following years shows in official announcements:

- **April 2025: data first, chart type suggested.** [Start with data](https://flourish.studio/blog/start-with-data/) lets users upload a dataset first, and Flourish uses pattern-matching algorithms to suggest suitable chart types. Previously you picked a template and then added data, which the announcement says felt like guesswork for newcomers. The Flourish app inside Canva was refreshed at the same time, with sign-in through a Canva account.
- **17 November 2025: the new plan comes through Canva subscriptions.** The [Presenter plan FAQ](https://helpcenter.flourish.studio/hc/en-us/articles/14229060854543-Presenter-plan-FAQ) states that the new Presenter plan is available only with Canva Business. For projects created from that date, image downloads require Presenter, and new free projects can be duplicated by anyone once published. On the other side, formerly paid premium templates such as 3D Globe became free.
- **AI assistant.** [Flourish Assistant](https://flourish.studio/product/ai-assistant/) lets users change styling, titles and layout in plain language, or ask for an accessibility check; each change is written straight into the chart settings, visible and undoable. The product page says it is built on Anthropic's Claude. What the AI features of design tools actually change is covered in "[What AI Changes in Design Tools](/posts/design/2026-12-10-infographic-design-tool-ai-en)".

Flourish was not shut down after the acquisition; the free tier actually gained templates. What shifted is the center of gravity: towards Canva's users, who drop an interactive chart into a deck or report, with the paid entry point moved to Canva. For newsrooms, the practical effect is that plans and license terms need a fresh look, for example that new projects are duplicable by default.

The two paths also converge. With dual axes and PowerPoint export, Datawrapper is also reaching towards people who make presentations and reports. The difference is what changes: Datawrapper changes chart rules and writes an article explaining each one; Flourish mostly changes plans and entry points, with the reasons in the plan FAQ.

## How to tell whether a default has a reason

Put the two tools side by side and rules sit in three places:

| Where the rule sits | Datawrapper example | Flourish example | How to use it |
|---|---|---|---|
| A restriction | Zero baseline for bars, no hidden data | Rare; settings such as axis range are adjustable | Follow it; read the reason before you override it |
| On by default | Direct labels, color-blindness check, dark-mode contrast | Screen-reader descriptions, auto-contrast labels | Keep it unless you can say why you're turning it off |
| Written advice | Blog posts on color and tables | The 6–8 color advice, AI assistant suggestions | Treat as reference; check it against your readers |

When you meet a default, ask three things:

1. **Does the tool state a reason?** Datawrapper's "why we don't let you" docs are exactly that. For a default with no reason you can find, check the chart on both phone and desktop after changing it, to make sure nothing now covers data or labels.
2. **Is the reason research, experience or a premise?** Truncated axes have an experiment; axis titles are a layout trade-off; diverging bars are an argument from stated premises. When the premises don't match your case, you have a legitimate reason to change it.
3. **Which readers is the reason tied to?** The dual-axis reversal shows the same rule changes with the audience. Whether your readers are the general public or specialists decides how conservative you should be.

## Something to try tonight

Take a chart you recently made in Excel, Google Sheets or matplotlib and check it against Datawrapper's three restrictions and its one automatic check: does the bar axis start at zero? Could the axis titles move into the chart title or description? Is any important number visible only on hover? Do the colors stay distinguishable in a color-blindness simulation (Datawrapper lets you paste data and try without signing up)?

If you are building chart templates for a team, or writing charting rules for an AI agent, label each rule as a restriction, a default or advice, and give each a one-line reason. When the day comes to change a rule, you will know what you are overriding.

## What these two companies add to the picture

How do you get a chart read correctly? Research and newsroom style guides say what to do; tools decide whether those rules are actually followed. A rule in a style guide depends on people remembering it; a rule built into a tool is followed by every chart made with it. Datawrapper shows something more: when you turn a rule into a restriction, publish the reason too, so readers and users can judge when it has gone stale. The dual-axis reversal shows rules move with readers and with the business; Flourish's changes after the acquisition are a reminder that the direction of a tool you depend on is not necessarily set by your needs.

## References

- Lorenz, M. (2022). [Celebrating ten years since the Datawrapper beta](https://www.datawrapper.de/blog/datawrapper-beta-anniversary). Datawrapper Blog.
- Datawrapper. [About us](https://www.datawrapper.de/about-us).
- dirkmjk (2016). [Datawrapper's policy on bad graphs](https://dirkmjk.nl/en/243/datawrappers-policy-on-bad-graphs) (quoting an interview with Mirko Lorenz).
- Datawrapper Docs. [Why our column and bar charts start at zero (or below)](https://www.datawrapper.de/docs/why-our-column-and-bar-charts-start-at-zero).
- Datawrapper Docs. [Why many Datawrapper charts don't include axis labels](https://www.datawrapper.de/docs/why-datawrapper-does-not-include-axis-labels-for-many-charts).
- Datawrapper Academy. [Our explanatory approach to visualizing data](https://www.datawrapper.de/academy/our-explanatory-approach).
- Muth, L. C., & Aisch, G. (2018). [The case against diverging stacked bars](https://www.datawrapper.de/blog/divergingbars). Datawrapper Blog.
- Muth, L. C. (2022). [What to consider when using text in data visualizations](https://www.datawrapper.de/blog/text-in-data-visualizations). Datawrapper Blog.
- Aisch, G. (2018). [Datawrapper now checks your colors, so you don't have to](https://www.datawrapper.de/blog/colorblind-check). Datawrapper Blog.
- Datawrapper. [Dark mode](https://www.datawrapper.de/dark-mode).
- Levin Schtulberg, E., & Muth, L. C. (2026). [New: Full keyboard navigation and dynamic font scaling](https://www.datawrapper.de/blog/keyboard-navigation-dynamic-font-scaling). Datawrapper Blog.
- Muth, L. C. (2018, edited 2026). [Why not to use two axes, and what to use instead](https://www.datawrapper.de/blog/dualaxis). Datawrapper Blog.
- Muth, L. C. (2026). [What to consider when creating dual-axis charts](https://www.datawrapper.de/blog/dual-axis-charts-guide). Datawrapper Blog.
- Kokkelink, D. (2025). [New: Datawrapper has a new website](https://www.datawrapper.de/blog/new-website-launch). Datawrapper Blog.
- Clark, D. (2022). [Some big news: Flourish is now part of the Canva family](https://flourish.studio/blog/flourish-canva/). Flourish Blog.
- Flourish (2025). [Big news: Two new ways to tell better stories with your data](https://flourish.studio/blog/start-with-data/). Flourish Blog.
- Flourish Help Center. [Presenter plan FAQ](https://helpcenter.flourish.studio/hc/en-us/articles/14229060854543-Presenter-plan-FAQ).
- Flourish Help Center. [How to adjust the minimum and maximum of your axes](https://helpcenter.flourish.studio/hc/en-us/articles/9970876439695-How-do-adjust-the-minimum-and-maximum-of-your-axes).
- Fillis, V., Callejón, M., & Tselova, S. (2023). [5 pitfalls to avoid when working with color in data visualization](https://flourish.studio/blog/color-in-data-visualization). Flourish Blog.
- Flourish. [Accessibility](https://flourish.studio/accessibility).
- Flourish. [Flourish Assistant](https://flourish.studio/product/ai-assistant/).
