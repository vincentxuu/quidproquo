---
title: "What AI Changes in Design Tools: Figma, Canva, Flourish, Datawrapper, and Three Routes for Agents That Make Charts"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, ai-tools, mcp, ai-agent, tools]
lang: en
series:
  name: "Infographic Design"
  order: 104
tldr: "Flourish's AI assistant edits only chart settings, never your data, and every change can be undone; Figma's agent does not make data charts; Canva writes insights about your data automatically; Datawrapper has no built-in AI and offers an API instead. When an agent makes charts, let code or a tool API handle the numbers, use image models only for text-free backgrounds, and set all text in real fonts."
description: "A comparison of the 2025–2026 AI features in Figma, Canva, Flourish, and Datawrapper: which ones let AI edit settings, assemble components, write insights, or nothing at all; how their official MCP servers and APIs connect to agents; and how to choose between code specs, tool APIs, and image-model backgrounds, with three skill rules."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-design-tool-ai)

In the [Flourish](https://flourish.studio/) editor, tell the AI assistant "make the bars blue" and it changes the chart setting directly, highlights the setting it touched, and gives you an undo button. In a [Figma](https://www.figma.com/) design file, ask its agent for a bar chart and the official feature table answers with an X in the "Create diagrams and data visualizations" row, pointing you to FigJam instead.

Both are called "AI features", but what the AI can actually touch differs a lot. Some edit settings, some assemble components, some write conclusions about your data, and one does nothing. That difference decides what goes wrong when the AI makes a mistake: a color, a layout, or a number.

This post compares the AI features of four common design and charting tools over the past two years, as documented by each vendor in December 2026. By the end you can pick a chart-making route for your own agent and write three rules you can paste straight into a skill. How Datawrapper and Flourish turn chart rules into defaults is covered in "[Datawrapper and Flourish: How Chart Rules Become Tool Defaults, and What Changed After an Acquisition](/posts/design/2026-12-10-infographic-datawrapper-flourish-en)"; this post is only about AI.

## Which layer can the AI touch?

MCP in the table is the Model Context Protocol, a standard way for AI tools like Claude and ChatGPT to call external services.

| Tool | Built-in AI | What the AI touches | Interface for outside agents |
|---|---|---|---|
| Flourish | Assistant | Chart settings (colors, titles, layout, sources); not the data | Official MCP: Flourish Connector |
| Canva | Magic Charts, Magic Insights, Magic Formulas | Suggests chart types; writes trends and takeaways | Official MCP: Canva MCP |
| Figma | Figma agent (replacing First Draft) | Assembles components, edits layout; no data charts in design files | Official MCP: Figma MCP server |
| Datawrapper | None | — | Official REST API; third-party MCP |

The table compares tools by which layer the AI can change: settings, components, text, data. The closer it gets to the data, the harder mistakes are to spot. A wrong color is obvious at a glance; a wrong trend only shows up when you go back and check the numbers.

## Flourish: settings only, the data stays out of reach

[Flourish Assistant](https://flourish.studio/product/ai-assistant/) is a chat panel inside the editor. You can ask it to change styling, edit titles and labels, add sources, adjust the layout, run an accessibility check, or suggest how to make the point clearer. The product page says every change is applied directly to the chart settings, so you can see what changed and undo it.

Its [help article](https://helpcenter.flourish.studio/hc/en-us/articles/16681550872719-Flourish-Assistant-an-overview) has three details worth remembering:

- **It does not edit data.** The FAQ says the Assistant reads your data for context but does not edit it.
- **Undo covers only the latest change.** The undo button reverts only the most recent set of Assistant changes. To compare two directions, duplicate the chart first.
- **Company accounts start with it off.** An admin has to read the AI terms and switch it on, or can ask support to lock it off entirely. Custom templates are not supported yet.

The product page states that the model behind it is Anthropic's Claude Haiku, with usage credits that depend on your plan and reset daily.

Flourish also has an interface for outside AI tools: the [Flourish Connector](https://flourish.studio/product/mcp-connector/). It uses MCP so that tools like Claude or ChatGPT can build charts directly in your Flourish account. Here the division of labor changes: the Connector **prepares your data**, picks a template, and configures the chart. The FAQ says it may restructure your data to fit a template, and that you should check the output carefully when data accuracy matters. Publishing still happens in the Flourish editor, so a person sees the chart before it goes live.

Same company, two entry points, two levels of risk. The Assistant works inside the editor and leaves the data alone; the Connector works from outside and the AI has handled your data. After building a chart with the Connector, open the data sheet and check it first.

## Canva: suggests chart types, and writes conclusions too

[Canva](https://www.canva.com/) launched [Canva Sheets](https://www.canva.com/newsroom/news/introducing-canva-sheets/) at its April 2025 Canva Create event, together with three data-related AI features:

- **Magic Charts**: suggests a chart type based on your data when you are unsure.
- **Magic Insights**: scans the whole dataset and surfaces trends, takeaways, and patterns automatically.
- **Magic Formulas**: uses AI to find the spreadsheet formula you need.

Magic Charts only recommends; you still choose. Magic Insights is different: it produces text that reads like a conclusion. The launch announcement does not say how those insights are checked or how often they are wrong. Handing a chart's conclusion title to it means letting the AI decide what readers see first. For why that deserves care, see "[Should a Chart Title State the Conclusion? Less Effort, Better Recall, and the Risk of Steering Readers](/posts/design/2026-12-10-infographic-conclusion-titles-en)".

The interface for agents is [Canva MCP](https://www.canva.dev/blog/developers/canva-mcp-ga/). Since October 2026, developers can enable it themselves in the Developer Portal without waiting for approval. It can generate designs from a brief, search existing designs, edit, comment, and export to PDF, PNG, PPTX, and other formats. Two limits shape how you use it. First, every user signs in with their own Canva account; there is no service-account authentication, so a scheduled bot cannot run on one shared account. Second, design generation takes time, and Canva recommends reporting success only after the tool confirms the job finished.

## Figma: strong at components, data charts belong elsewhere

Figma's [First Draft](https://help.figma.com/hc/en-us/articles/23955143044247-Use-First-Draft-with-Figma-AI) assembles a first draft from Figma-built wireframe and design libraries. The help page is blunt: those libraries excel at common website and mobile app patterns, and things may go awry outside them, with examples like a novel's book layout, a birthday invitation, or a fish-shaped flyer. It also cannot use your own design system.

Since May 20, 2026, the entry point for this has been the [Figma agent](https://help.figma.com/hc/en-us/articles/37998629035799-Work-with-the-Figma-agent-in-design-files). The agent can connect to your team's libraries, let you reference components, variables, and styles with `@`, edit layouts, rewrite text in bulk, and give accessibility feedback; undo reverts the most recent change. Its feature table marks "Create diagrams and data visualizations" with an X and sends bar charts and Sankey diagrams to FigJam. What [FigJam AI](https://help.figma.com/hc/en-us/articles/18706554628119-Make-boards-and-diagrams-with-FigJam-AI) currently makes is flow charts, Gantt charts, and org charts, none of which are statistical charts drawn from a data table. In other words, if you have a spreadsheet and need a bar chart, neither the Figma agent nor FigJam AI can do it today; hand it to a charting tool like Flourish or to code.

The interface for agents is the [Figma MCP server](https://developers.figma.com/docs/figma-mcp-server/). It can read design files so agents can write code, and it can write frames, components, variables, and auto layout straight onto the canvas using your team's design system. So the Figma route suits agents that lay out pages and apply components, for example dropping a finished chart into a report template. The numbers in the chart have to come from somewhere else.

## Datawrapper: no built-in AI, just an API

As of December 2026, [Datawrapper](https://www.datawrapper.de/)'s website, pricing page, and blog show no built-in AI features. That fits its approach: build the rules into the tool so users have a hard time making a misleading chart.

To use Datawrapper from an agent, go through the official [REST API](https://www.datawrapper.de/developer/getting-started). The first 500 chart creations each month are free. The API is meant for server-side scripts or scripts on your own machine and cannot be called from a browser. When you create an API token you can grant only the scopes you need, such as chart read and write without account access, so a leaked token does less damage.

There is also a community MCP. Data journalist Ben Welsh [released](https://palewi.re/posts/2025/11/03/datawrapper-mcp/) [datawrapper-mcp](https://github.com/palewire/datawrapper-mcp) in November 2025. It uses the official API to create charts, change styling, publish, and export PNGs, and its README describes itself as "early and experimental". It is a third-party tool, not a Datawrapper product.

On the API route, the AI only translates your instructions into chart settings, and Datawrapper's own code draws the chart. Chart types and options Datawrapper does not offer are out of reach for the agent too, so the tool's limits become the agent's limits.

## Image models: backgrounds only, text goes to fonts

If you want to skip these tools and have an image model draw the whole infographic, start with what its own documentation says about limits. Google's [Gemini image generation docs](https://ai.google.dev/gemini-api/docs/image-generation) list the languages with the best performance; the only Chinese entry is zh-CN (Simplified Chinese), with no zh-TW. The same section recommends generating the text first and then asking for an image containing it.

So the place for an image model in a chart workflow is the **text-free, number-free** layer: backgrounds, illustrations, texture. Titles, annotations, and numbers go on top as SVG or HTML and are set in real fonts. Where AI-generated infographics typically go wrong is the subject of "[Where AI-Made Infographics Go Wrong](/posts/design/2026-12-10-infographic-ai-infographic-errors-en)".

## Choosing a route for your agent

Putting it together, an agent has three ways to make a chart:

| Route | How | Good for | What to guard |
|---|---|---|---|
| Code spec | The agent writes Vega-Lite, Observable Plot, or matplotlib; code reads the file and maps columns to axes and colors | Charts you rerun, version, or publish on a site | If reading the file fails, report the error; never fill in fake data |
| Tool API / MCP | Build through the Flourish Connector or the Datawrapper API; the agent mostly changes settings, and the Connector also prepares and restructures the data | Teams already on the tool who want its house style | A person reviews before publishing; check any data the Connector touched |
| Image model for backgrounds only | The image model draws a text-free background; text and numbers are layered as SVG/HTML | Covers, social images, anything that needs an illustrated feel | No model-written numbers or small text in the image |

Canva MCP and Figma MCP are not a route of their own; they support the second one. They are good at layout and brand styling and can place charts made by the first two routes into decks or reports, but they should not be where the numbers come from.

When choosing, ask one question: **who finally wrote the numbers into this chart?** If code read them from a file, or the tool drew them from a data table, you are fine. If the answer is "the model", switch routes.

## Three rules to paste into a skill

Write the rules as sentences an agent can follow. The reasons are below, so whoever changes a rule later knows what they are overriding.

```text
1. Never touch raw data values: you only write chart specs and settings; code reads the data from files.
   If reading a file fails, stop and report the error. Never generate, estimate, or fill in numbers yourself.
2. Look at the render before editing again: after every change, output an image and look at the rendered result
   before deciding the next step. Reading the spec or code alone does not count as checking.
3. Set Chinese text in fonts: all Chinese text in the chart (titles, labels, numbers, legends) is set as SVG or HTML text.
   Never let an image model draw text; the image model produces only text-free backgrounds.
```

Each rule has a basis. Rule 1: the [Raiven](https://arxiv.org/abs/2604.10008) study found that when large language models write chart code directly and cannot read the data, they quietly substitute made-up data and produce a plausible-looking chart. Letting the model see only metadata such as column names, and leaving all data handling to deterministic code, makes that fabrication impossible. Rule 2: [VisEditBench](https://aclanthology.org/2026.emnlp-main.1038/) wrapped a model in a generate, execute, view the render, and revise loop, which raised GPT-4o's pass rate on chart edits from 55.75% to 67.99% (we read only the abstract, which does not define a pass, so treat this only as evidence that looking at the render helps). Rule 3: Gemini's language list has no zh-TW, and Google itself recommends having the model write the text first, then asking it for an image containing that text.

## Something to do tonight

Open the chart-making skill or prompt your agent uses now and find the part that says where the numbers come from. If there is no such part, paste in rule 1. Then take the last chart your agent made and ask: who wrote these numbers into it? If it was the model, redo the chart with a code spec or a tool API and compare the two charts' numbers side by side.

If your team uses Flourish, check in company settings whether the Assistant is on or off, decide, and write the decision into your team docs. If you build charts with the Connector, open the data sheet before publishing and compare it row by row with the source file.

## References

Feature status checked: 2026-12-12.

- Flourish. [Flourish Assistant](https://flourish.studio/product/ai-assistant/).
- Flourish Help Center. [Flourish Assistant - an overview](https://helpcenter.flourish.studio/hc/en-us/articles/16681550872719-Flourish-Assistant-an-overview).
- Flourish. [Flourish Connector](https://flourish.studio/product/mcp-connector/).
- Canva Newsroom (2025). [Canva Sheets is here: Visualise, analyse, and create at scale](https://www.canva.com/newsroom/news/introducing-canva-sheets/).
- Hassett, M. (2026). [How to use Canva MCP in your AI application](https://www.canva.dev/blog/developers/canva-mcp-ga/). Canva Developers Blog.
- Figma Help Center. [Use First Draft with Figma AI](https://help.figma.com/hc/en-us/articles/23955143044247-Use-First-Draft-with-Figma-AI).
- Figma Help Center. [Work with the Figma agent in design files](https://help.figma.com/hc/en-us/articles/37998629035799-Work-with-the-Figma-agent-in-design-files).
- Figma Help Center. [Make boards and diagrams with FigJam AI](https://help.figma.com/hc/en-us/articles/18706554628119-Make-boards-and-diagrams-with-FigJam-AI).
- Figma Developer Docs. [Figma MCP server: Introduction](https://developers.figma.com/docs/figma-mcp-server/).
- Datawrapper Developer Docs. [Getting started](https://www.datawrapper.de/developer/getting-started).
- Datawrapper. [Pricing](https://www.datawrapper.de/pricing) (API free tier).
- Welsh, B. (2025). [Chatting charts with the Datawrapper MCP](https://palewi.re/posts/2025/11/03/datawrapper-mcp/).
- palewire. [datawrapper-mcp](https://github.com/palewire/datawrapper-mcp) (GitHub README).
- Google AI for Developers. [Image generation with Gemini](https://ai.google.dev/gemini-api/docs/image-generation) (Limitations section).
- Irger et al. (2026). [Raiven: LLM-Based Visualization Authoring via Domain-Specific Language Mediation](https://arxiv.org/abs/2604.10008). arXiv.
- Rahman et al. (2026). [VisEditBench: Can Vision-Language Models Edit Visualization Code from Multimodal Feedback?](https://aclanthology.org/2026.emnlp-main.1038/). EMNLP 2026.
