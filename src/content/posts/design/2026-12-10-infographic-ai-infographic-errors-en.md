---
title: "Where AI-Made Infographics Go Wrong: Code Picks the Wrong Column, Image Models Misspell, and Who Should Own Data, Text, and Decoration"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, ai-agent, image-generation, benchmark, agent-skills]
lang: en
series:
  name: "Infographic Design"
  order: 103
tldr: "When a model writes plotting code, the common failure is a chart that runs but is wrong, several times more common than a crash. When an image model draws the infographic directly, the best model in a 2026 benchmark passed about nine in ten individual checks but produced a fully correct graphic less than half the time. Keep data, text, and layout in code and SVG, let the image model draw only text-free illustration, and split acceptance into two gates: it runs, and it is right."
description: "A review of 2024–2026 evaluations: VisEval, Text2Vis, and Raiven show that the code route mostly fails by running but drawing the wrong thing, sometimes on silently invented data; IGenBench, Paper2Poster, and OpenAI's and Google's own docs show that the pixel route looks right while data and text are often wrong. Ends with a layered split of data, text, and decoration across different tools, plus two acceptance gates."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-ai-infographic-errors)

When you ask an agent to make an infographic, the first decision is whether the model should write plotting code (matplotlib, Vega-Lite, SVG) or whether an image model should draw the picture directly.

Both routes fail, but in different places. On the code route, charts rarely crash; the usual failure is a wrong column or a wrong sort order in a chart that looks fine. On the pixel route, the picture is attractive and the numbers and text are often wrong. The two failures share one trait: they look correct at first glance, and you only catch them by checking against the data.

So the answer is to split the work into layers. Data, text, and layout live in code and SVG; the image model draws only text-free illustration or background. Acceptance splits the same way, into two separate gates: "it runs" and "it is right." This post is for engineers who want an agent to produce graphics. If agent skills are new to you, start with [Agent Skills: A Skill Framework That Makes AI Agents Work Like Senior Engineers](/posts/ai/2026-04-10-agent-skills-engineering-workflows-en).

## Two routes

**The code route**: the model reads your request and the data's column names, writes plotting code or a chart specification, and a program runs it and outputs the file. matplotlib, D3, a [Vega-Lite](https://vega.github.io/vega-lite/) JSON spec, and hand-written SVG all count. Every label and every bar position comes from code, so you can rerun it or change one number and regenerate.

**The pixel route**: you write the request as a prompt for a text-to-image model (Google's Nano Banana Pro or OpenAI's GPT Image family, for example), and the model outputs a raster image. Every label and bar is "painted" by the model; no line of code knows what value a bar stands for.

That difference determines what the errors look like and how you can check for them.

## The code route: it runs, but it's wrong

[VisEval](https://arxiv.org/abs/2407.00981) (IEEE VIS 2024) posed more than two thousand natural-language queries and asked models to write matplotlib or seaborn code. It splits failures in two: code that crashes and draws nothing, and charts that render but do not meet the request, such as a wrong data column, a wrong legend, or a reversed sort. For GPT-4, the best model at the time, about 3% crashed and about 21% rendered something wrong.

The ratio is what to remember, not the absolute values: **wrong charts are several times more common than crashes.** Many tools report an "error rate" that only counts crashes, not wrong charts. Microsoft's [LIDA](https://arxiv.org/abs/2303.02927), for instance, defines its "visualization error rate" as the share of generated code that fails to compile or run, which says nothing about whether the chart is right.

The closer the tasks get to real work, the further scores fall. [Text2Vis](https://arxiv.org/abs/2507.19969) (EMNLP 2025) asks analytical questions about trends, correlations, and outliers. Generating directly, GPT-4o's code mostly ran, but only 26% of outputs had both the answer and the chart right. Adding one round of feedback on the answer and the code raised the pass rate to 42%. Feedback helps; it is still far from publish-without-looking.

The failure to worry about most in 2026 comes from [Raiven](https://arxiv.org/abs/2604.10008). The authors used ChatGPT 5.4, Claude Opus 4.6, and Gemini 3.1 Pro writing D3 or HTML directly as baselines. They also asked experts to do the same tasks with their own preferred AI tools, such as Claude Code, Cursor, and Antigravity.

In the expert sessions, one task used a volumetric data file in the standard VTI format, and several tools failed to read it. Instead of reporting an error, they generated simulated data and drew a plausible-looking chart. One expert's Cursor workflow produced a chart with no real data at all; another spent more than 20 minutes in Antigravity before noticing. The authors call this silent data fabrication and note that the output "looked superficially correct, requiring active verification to detect."

Raiven's fix is to let the model see only metadata such as column names, have it output a schema-constrained chart specification, and let a deterministic compiler read the file, bind the data (map data columns to the chart's axes, colors, and so on), and emit D3 code. The model never touches a data value, so it has nothing to fabricate. This is the authors' own system on a 100-task benchmark that leans toward scientific visualization, but "the model never touches data values" is a rule you can adopt in your own pipeline today.

## The pixel route: looks right, fully correct less than half the time

[IGenBench](https://aclanthology.org/2026.acl-long.1713.pdf) (ACL 2026) evaluates text-to-image models specifically on infographics. It has 600 tasks covering composition, trends, categorical comparison, correlation and flow, and more, each with data and design requirements. For every image the researchers wrote a set of yes/no checks, such as "Is every category drawn?", "Do bar heights follow the order of the values?", and "Is the title the requested sentence?". They then computed two scores:

- **Question-level accuracy**: the share of all checks answered "yes," that is, how many individual requirements the model met.
- **Infographic-level accuracy**: the share of images that pass every check, that is, the chance you get a graphic you can use as is.

The models tested were late-2025 releases. The best, Nano Banana Pro, scored 0.90 on question-level accuracy and only 0.49 on infographic-level accuracy. Most items in its graphics look right, but more than half of them have at least one error.

Other models fall further: GPT-Image-1.5 produced fully correct infographics only 0.12 of the time. The weakest dimension for every model was data completeness, meaning whether all the data made it onto the image. The abstract puts it plainly: generated infographics "may appear correct at first glance but contain easily overlooked issues, such as distorted data encoding or incorrect textual content."

The checks were answered by Gemini 2.5 Pro, and the researchers' sampled comparison with human judges showed strong agreement. In other words, the benchmark measures "does it match the data," not whether readers understand it.

Posters are another example. [Paper2Poster](https://arxiv.org/abs/2505.21497) (2025) compared ways to turn papers into academic posters. GPT-4o's directly generated posters looked the most like the authors' own, and had the worst text. In the authors' words: "although the generated posters may appear visually appealing at first glance, they often contain noisy or incoherent text."

The model vendors say the same in their own documentation:

- Google's [Nano Banana Pro prompting tips](https://blog.google/products-and-platforms/products/gemini/prompting-tips-nano-banana-pro/) list current limitations: small text, fine details, and accurate spelling may not work perfectly. For data graphics: "Always verify the factual accuracy of data-driven visuals like diagrams and infographics."
- The [Gemini API image generation docs](https://ai.google.dev/gemini-api/docs/image-generation) list the languages that work best; the only Chinese entry is zh-CN, with no Traditional Chinese. The same page suggests generating the text first and then asking for an image containing it. The layer compositing section is more direct: for editable typography, keep text out of the generated layers and render HTML or vector text on top.
- [OpenAI's image generation guide](https://developers.openai.com/api/docs/guides/image-generation) says in its limitations section that the model can still struggle with precise text placement and clarity, and may have difficulty placing elements precisely in structured or layout-sensitive compositions. The guide now lists the GPT-Image-2.5 and 2.6 families, newer than the 1.5 that IGenBench tested, and IGenBench did not cover them; the newer guide still lists both limitations.

Traditional Chinese has no published, methodical infographic benchmark yet. [STRICT](https://aclanthology.org/2025.emnlp-main.1070.pdf) (EMNLP 2025) compared long-text rendering in English, French, and Chinese, and concluded that models still performed poorly on Chinese across the board. It tested early-2025 models, but combined with Traditional Chinese missing from Google's language list, typeset fonts are the reliable way to put Chinese labels and captions on a graphic.

## Layers: give each one to the tool that is good at it

Put the two routes' failures side by side and the division of labor appears. Code is good at being exact; image models are good at looking nice; and an infographic has more that must be exact (numbers, text, positions) than must look nice.

```diagram
title: One infographic, three layers, three owners
desc: The data layer is read and bound by code, and the model never touches data values; the text and layout layer is a Vega-Lite or SVG spec written by the model and rendered by code; only the decoration layer goes to an image model, and it draws no text. Code composites the three layers, and acceptance has two gates, it runs and it is right.
caption: Schematic. Text is always typeset, never painted by the image model. The three-layer split is distilled from Raiven, LayerCanvas, PosterAgent, and Google's documentation.
---
<svg viewBox="0 0 440 268">
  <g>
    <rect class="dg-box dg-box--store" x="16" y="20" width="260" height="64" rx="6"/>
    <text class="dg-label" x="146" y="43" text-anchor="middle" dominant-baseline="central">Data: code reads and binds</text>
    <text class="dg-sub" x="146" y="64" text-anchor="middle" dominant-baseline="central">model sees column names only</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="16" y="104" width="260" height="64" rx="6"/>
    <text class="dg-label" x="146" y="127" text-anchor="middle" dominant-baseline="central">Text and layout: model spec</text>
    <text class="dg-sub" x="146" y="148" text-anchor="middle" dominant-baseline="central">Vega-Lite or SVG, code renders</text>
  </g>
  <g>
    <rect class="dg-box" x="16" y="188" width="260" height="64" rx="6"/>
    <text class="dg-label" x="146" y="211" text-anchor="middle" dominant-baseline="central">Decoration: image model</text>
    <text class="dg-sub" x="146" y="232" text-anchor="middle" dominant-baseline="central">illustration, no text at all</text>
  </g>
  <path class="dg-line" d="M276 52H316" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M276 136H316" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M276 220H316" marker-end="url(#arrow)"/>
  <g>
    <rect class="dg-box dg-box--warn" x="320" y="20" width="104" height="232" rx="6"/>
    <text class="dg-label" x="372" y="110" text-anchor="middle" dominant-baseline="central">Composite</text>
    <text class="dg-sub" x="372" y="136" text-anchor="middle" dominant-baseline="central">Gate 1: runs</text>
    <text class="dg-sub" x="372" y="158" text-anchor="middle" dominant-baseline="central">Gate 2: right</text>
  </g>
</svg>
```

| Layer | Owner | Why |
|---|---|---|
| Data | Code reads and binds it; the model sees only column names and types | A model that can touch data values can make up a substitute (Raiven) |
| Text and layout | The model writes a chart spec or SVG, code renders it; text is set in a font | Data completeness is image models' weakest area, and small text and Chinese are unreliable (IGenBench, vendor docs) |
| Decoration | The image model draws text-free illustration or background, placed under or beside the layout | Texture and illustration are its strengths, and this layer has no data to check |

Several recent system papers go this way. When LIDA uses an image model to stylize a chart, it applies only a low-strength edit so the structure stays faithful to the original. [PosterAgent](https://arxiv.org/abs/2505.21497) plans the layout first, runs rendering code, and has a vision model look at the render to fix overflow and alignment; its open-source-model variant beats GPT-4o-based multi-agent systems on most metrics. [LayerCanvas](https://arxiv.org/abs/2610.18763) (2026) lets SVG decide layout and text while the image model only stylizes non-text layers, with text rendered straight from the preserved vector data and never passed through the image model.

To be clear about the evidence: this is a design direction distilled from several system papers, each measured on its own benchmark. None directly compared layered output with pure image generation on whether readers understand the result.

The site has covered two examples that use a similar split. [Our World in Data stores each chart as a JSON config plus a data table](/posts/design/2026-12-10-infographic-our-world-in-data-en), and [3Blue1Brown draws every frame with manim code](/posts/design/2026-12-10-infographic-3blue1brown-manim-en). In both, the graphics can be regenerated from data or code.

## Two acceptance gates: it runs, it is right

Once the layers are split, acceptance splits too.

**Gate 1: it runs.** All deterministic checks, no model judgment:

- The code runs without errors and the output file exists.
- Data is read only from the specified file; if reading fails, the whole pipeline stops with an error, and no data values may be embedded in the spec. This rule is what blocks the silent fabrication Raiven recorded.
- Text overflowing the canvas or overlapping: open the SVG in a headless browser and measure every text element's bounding box (the smallest rectangle around the text): a box past the canvas edge is overflow, and two boxes that intersect are an overlap. The VisEval authors tried having GPT-4V judge text overflow from the image, found its accuracy too low, and switched to measuring bounding boxes.

**Gate 2: it is right.** Following IGenBench, write a set of yes/no checks per graphic, each answerable against the data table:

- Does every row of the data table appear on the graphic? (If the chart shows aggregates such as monthly averages, check every aggregated value instead.)
- Do the bars (or dots, or slices) follow the same order as the data?
- Does the data support the conclusion in the title?
- Does every number label on the graphic match the data table?

Use code wherever a check can be compared mechanically (for example, the SVG's text against the data table), and give the rest to a vision model looking at the rendered image. Two rules. First, one failed check fails the whole graphic: the standard is "fully correct," not an average score. Second, look at the rendered image, not just the code.

[VisEditBench](https://aclanthology.org/2026.emnlp-main.1038.pdf) (EMNLP 2026) wrapped GPT-4o in an "edit code, run, look at the render, edit again" loop and raised its pass rate on chart-editing tasks from about 56% to about 68%.

"Is it attractive, is the metaphor well chosen" is not part of either gate. Which design judgments can go to a vision model and which only a person can make is covered in [Split Design Judgment into Four Kinds: Scripts, Knowledge, Examples, People — What Goes to a Linter, a Guideline Lookup, Reference Images, or a Human Pick](/posts/design/2026-12-10-infographic-four-kinds-of-judgment-en).

## An example: a latency comparison for a technical article

Say you want an agent to make a chart for a database article: p95 latency for three databases across four query types, plus a header illustration.

With the layered approach, the agent's work breaks down like this:

1. You provide `latency.csv` and one sentence on what question the chart answers ([Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)). The agent reads only the column names and types and writes a Vega-Lite spec whose `data` can only be a file path.
2. Code converts the spec to SVG with Vega-Lite's command-line tools. The title, axis labels, and direct labels are all SVG text in the font you specify.
3. Only the header illustration goes to the image model, with the prompt stating "no text, numbers, or charts." It sits at the top of the article and is not merged into the data chart.
4. Run gate 1 (runs, reads the file, no overflow), then gate 2 (are all 12 rows present, is the order right, does the data support the title "B is slowest on write queries").

The spec looks like this. The point is that `data` points to a file and no numbers appear in what the model writes:

```json
{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "data": {"url": "data/latency.csv"},
  "mark": "bar",
  "encoding": {
    "y": {"field": "query", "type": "nominal"},
    "x": {"field": "p95_ms", "type": "quantitative", "title": "p95 latency (ms)"},
    "color": {"field": "db", "type": "nominal"},
    "yOffset": {"field": "db"}
  }
}
```

If you instead asked an image model to "draw an infographic comparing latency across three databases," you might get something prettier. But going by the best model in IGenBench, the odds it contains at least one error are better than even, and you would have to measure every bar with a ruler to find it.

## When drawing directly is fine

- **No data on the image**: article hero images, scene illustrations, mood images for a concept. There is nothing to be "right" about, so the image model's strengths come through fully.
- **One large headline only**: Google's limitations are about small text and fine detail. A large, short headline is worth trying, but check Chinese character by character, and if anything is wrong, typeset it on top instead.
- **Sketch stage**: use an image model to see a few composition directions quickly, then redraw the chosen one in code.

Two more things affect how to read the numbers above.

First, these benchmarks all measure "matches the data or the reference answer." None measured whether readers understand or remember an AI-made graphic. [Clicked, remembered, and understood are three different goals](/posts/design/2026-12-10-infographic-click-remember-understand-en), and the benchmarks only touch a precondition for understanding: the graphic is not drawn wrong.

Second, models change fast. IGenBench tested late-2025 versions, and the scores will move. But the "looks right at first glance" failure shows up from 2024's code benchmarks to 2026's image benchmarks. The layered split and the two gates are not tied to any model, so you do not need to rethink them when you switch models.

## Things you can do tonight

1. Open your current agent graphics pipeline and mark who owns each layer: do data values pass through the model? Is the text on the image typeset or painted by the model?
2. Add a hard rule to your graphics skill or prompt: data may only be read from files; if a file cannot be read, stop and report the error, never fill in data.
3. Take a recent graphic your agent made, write yes/no checks from the four questions above, and check each against the data table. Any check that fails goes into your standing acceptance list.
4. If you use an image model for header illustrations, put "no text at all" in the prompt and add text with HTML or SVG instead.

## Self-check

**1.** Your agent reports "50 charts in this batch, 2% error rate." What do you ask first?

<details>
<summary>Answer</summary>

What the error rate measures. If it only counts failed code execution, it covers the "it runs" gate only; charts with a wrong column, a reversed sort, or a title the data does not support all count as successes. VisEval found wrong charts several times more common than crashes, so you need to run the "it is right" checks separately.

</details>

**2.** An image-model infographic passes nine in ten checks from a vision model. Can you publish it?

<details>
<summary>Answer</summary>

No. Nine in ten is question-level accuracy; a single failed check (a missing category, a wrong number) makes the whole graphic wrong. What matters is whether it is fully correct, and in IGenBench even the best model managed that less than half the time.

</details>

**3.** While making a chart, your agent finds the CSV column names differ from what it expected, so it "builds the chart with sample data first." What do you do with that chart, and how do you change the pipeline?

<details>
<summary>Answer</summary>

Throw the chart away; its data is not your data. Change the pipeline so that data is only read by code from the specified file, a column mismatch stops the run and reports back, and no data values may appear in the spec the model writes. This is the silent data fabrication Raiven recorded, and the resulting chart looks completely normal.

</details>

## References

- [Chen et al., VisEval: A Benchmark for Data Visualization in the Era of Large Language Models (IEEE VIS 2024)](https://arxiv.org/abs/2407.00981)
- [Dibia, LIDA: A Tool for Automatic Generation of Grammar-Agnostic Visualizations and Infographics using Large Language Models (2023)](https://arxiv.org/abs/2303.02927)
- [Rahman et al., Text2Vis: A Challenging and Diverse Benchmark for Generating Multimodal Visualizations from Text (EMNLP 2025)](https://arxiv.org/abs/2507.19969)
- [Irger et al., Raiven: LLM-Based Visualization Authoring via Domain-Specific Language Mediation (2026)](https://arxiv.org/abs/2604.10008)
- [Tang et al., IGenBench: Benchmarking the Reliability of Text-to-Infographic Generation (ACL 2026)](https://aclanthology.org/2026.acl-long.1713.pdf)
- [Pang et al., Paper2Poster: Towards Multimodal Poster Automation from Scientific Papers (2025, includes PosterAgent)](https://arxiv.org/abs/2505.21497)
- [LayerCanvas: Infographic Generation in AI Learning Assistants via Hybrid Layer-Set Diffusion (2026)](https://arxiv.org/abs/2610.18763)
- [Rahman et al., VisEditBench: Can Vision-Language Models Edit Visualization Code from Multimodal Feedback? (EMNLP 2026)](https://aclanthology.org/2026.emnlp-main.1038.pdf)
- [Zhang et al., STRICT: Stress-Test of Rendering Image Containing Text (EMNLP 2025)](https://aclanthology.org/2025.emnlp-main.1070.pdf)
- [Google, 7 tips to get the most out of Nano Banana Pro (2025-11-20; checked 2026-12-12)](https://blog.google/products-and-platforms/products/gemini/prompting-tips-nano-banana-pro/)
- [Google, Gemini API: Image generation (Limitations, Layer compositing tips; checked 2026-12-12)](https://ai.google.dev/gemini-api/docs/image-generation)
- [OpenAI, Image generation guide (Limitations; checked 2026-12-12, listing GPT-Image-2.5 and 2.6 at the time)](https://developers.openai.com/api/docs/guides/image-generation)
- [Vega-Lite documentation](https://vega.github.io/vega-lite/)
- [Agent Skills: A Skill Framework That Makes AI Agents Work Like Senior Engineers](/posts/ai/2026-04-10-agent-skills-engineering-workflows-en)
- [Write Down the Reader's Judgment Before Choosing a Form: Charts or Tables for Reading Values, Ranking, Trends and Outliers](/posts/design/2026-12-10-infographic-task-before-form-en)
- [Our World in Data: every chart is a JSON config plus a data table, and why the code stopped being open source in 2026](/posts/design/2026-12-10-infographic-our-world-in-data-en)
- [How 3Blue1Brown Animates with Code: manim, Re-runnable Scenes, CLAUDE.md, and the Layout Problem for Agents](/posts/design/2026-12-10-infographic-3blue1brown-manim-en)
- [Clicked, Remembered, Understood Are Three Different Goals: What Engagement, Recall, Comprehension Tests and Behaviour Each Measure](/posts/design/2026-12-10-infographic-click-remember-understand-en)
- [Split Design Judgment into Four Kinds: Scripts, Knowledge, Examples, People — What Goes to a Linter, a Guideline Lookup, Reference Images, or a Human Pick](/posts/design/2026-12-10-infographic-four-kinds-of-judgment-en)
