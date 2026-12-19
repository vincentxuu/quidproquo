---
title: "Split Design Judgment into Four Kinds: Scripts, Knowledge, Examples, People — What Goes to a Linter, a Guideline Lookup, Reference Images, or a Human Pick"
date: 2026-12-10
category: design
type: guide
tags: [infographic, visualization, agent-skills, llm-as-judge, evaluation]
lang: en
series:
  name: "Infographic Design"
  order: 110
tldr: "Sort every design rule in a skill into four kinds: rules with a right answer you can measure become scripts; guidelines that depend on context are retrieved for the model and checked with yes/no questions; things you can recognize but not describe get similar reference examples; aesthetic quality, metaphor choice and whether a chart misleads go to a person picking between drafts. Do not ask a VLM to score a whole chart 1–5; its agreement with people is only about 0.43."
description: "For people who let agents make or review charts: split design rules into scripts, knowledge, examples and people, and give each its own acceptance check. Evidence from Draco's hard and soft constraints, a paired experiment on retrieving design guidelines, UICrit few-shot critique, VLM-judge agreement in VisJudge-Bench, the hard-versus-soft repair gap in DesignRepair, and CHARTOM's misleading-chart tests; ends by sorting this site's infographic-design checklist item by item."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-four-kinds-of-judgment)

You wrote a chart-making skill for an agent with thirty design rules. The agent reports "checked" on every one, and the chart still looks wrong at a glance. The problem is usually not too few rules. It is that every rule is handed over the same way: one sentence, with the hope that the model will follow it and then check its own work.

Design rules come in several kinds. "No text may overflow the canvas" has a right answer; measure it and you know. "Should this data be a bar or a line chart?" has guidelines you can look up, but the answer depends on the judgment the reader needs to make. "Use [RE:LAB](/posts/design/2026-12-10-infographic-relab-en)'s explainer style" is hard to put in words, yet one example makes it obvious. "This one looks better than that one" is something designers themselves often disagree on. The four kinds call for different ways of handing them off, and different ways of checking the result.

This post is for people already writing agent skills. If skills are new to you, start with this site's [Agent Skills overview](/posts/ai/2026-04-10-agent-skills-engineering-workflows-en) and the [CS146S week 3 guide](/posts/ai/2026-08-16-cs146s-agent-skills-en).

## Four kinds of judgment, one table

| Kind | How to recognize it | Examples | Hand it to | How to check |
|---|---|---|---|---|
| Script | Has a right answer you can measure | Overlapping text, text off the canvas, too many nodes, banned words | A linter, code that measures the SVG/DOM | Red/green from the script; feed it a deliberately broken example to make sure it goes red |
| Knowledge | Has guidelines, but depends on context | Bar vs line, whether a line chart starts at zero, titles state the conclusion | Retrieve only the few guidelines relevant to this chart | Rewrite the guideline as a yes/no question with a known answer; give it to a VLM (a language model that can read images) or a person |
| Example | Hard to describe, easy to recognize | A studio's explainer style, an illustration texture | 3–4 similar reference images | Write down the techniques to borrow and look for each in the result; cold read (give another model only the image and ask for the takeaways) |
| People | Quality varies by viewer, or fools models | Aesthetic quality, whether the metaphor works, whether it misleads | A person picking from a few drafts | Blind choice |

The sorting question is a single one: **when this rule is broken, who can reliably say "that's wrong"?** If code can, it is a script. If a guideline says so and it can be phrased as a yes/no question, it is knowledge. If all you can do is point at a picture and say "like this," it is an example. If people who know the field would argue about it, it belongs to people.

## Scripts: right answers you can measure

A frequently cited case of turning visualization design knowledge into code is [Draco](https://idl.cs.washington.edu/files/2019-Draco-InfoVis.pdf) (2018); how it carries over APT's 1986 channel ranking is covered in "[Turning Chart-Choice Criteria into Code](/posts/design/2026-12-10-infographic-mackinlay-apt-en)". It splits rules in two. Hard constraints define what designs are invalid; for example, encoding a value with size only works on point or text marks. Soft constraints are preferences that cost points when violated, with weights you can set by hand or learn from perception experiments. [Draco 2](https://arxiv.org/abs/2308.14247) keeps the same split. Hard constraints are what this post calls scripts: no room for negotiation, and code can decide them.

The authors of [VisEval](https://arxiv.org/abs/2407.00981) (the error types it measured are in "[Where AI-Made Infographics Go Wrong](/posts/design/2026-12-10-infographic-ai-infographic-errors-en)") ran into a concrete reason to take these checks away from a VLM. They first tried having GPT-4V judge whether text extended beyond the canvas, with several prompting strategies, and its accuracy was not good enough. When half a word was visible, the model inferred the whole word and concluded the text was fully shown. They switched to a simulated browser that measures the bounding boxes of SVG elements, and that check became fully accurate.

This site's [`check:diagram-text`](https://github.com/vincentxuu/quidproquo/blob/main/scripts/check-diagram-text.mjs) takes the same route: it estimates each text run's box from the font size and flags overlapping text, text on borders and text outside the viewBox, without opening a browser. [`check:diagram-geometry`](https://github.com/vincentxuu/quidproquo/blob/main/scripts/check-diagram-geometry.mjs) checks connectors: arrowheads hidden under boxes, lines crossing boxes, and it blocks any diagram with more than 9 nodes. Both only catch "the diagram is broken," not "the diagram is hard to understand." The newsroom chart tool Datawrapper goes further and [makes zero-based bar axes a setting you cannot change](/posts/design/2026-12-10-infographic-datawrapper-flourish-en); the rule becomes the tool.

One trade-off is worth settling before you write scripts. This site's Taiwan-usage checker [`check:tw`](https://github.com/vincentxuu/quidproquo/blob/main/scripts/check-tw-terms.mjs) sorts terms into two levels. Mainland Chinese terms with no legitimate use in Taiwan are blocked; words that are fine in a physics textbook but should change in ordinary prose only get a warning. The comment at the top gives the reason: better to miss some than to be noisy, because a red light has to be trusted. A script that blocks wrongly too often teaches everyone to ignore it. Rules that need context to judge do not belong in a script.

**Something to do tonight**: pull every rule from your list that has a numeric threshold or a fixed blocklist, and write one check for each. Then make a chart that deliberately breaks them and confirm the script goes red.

## Knowledge: guidelines that depend on context

"Use bars when readers compare sizes" and "line charts need not start at zero" have sources, but each comes with conditions. Stuff all of them into the prompt and the model has to find the relevant ones among dozens; give it only the few that apply to this chart and it does better.

[A 2025 study](https://arxiv.org/abs/2512.20306) catalogued more than seven hundred visualization guidelines as structured records, each with its advice, the contexts it applies to, exceptions and sources. Before generating a chart, the system retrieves the relevant ones for the model. Comparing grounded and ungrounded charts from the same model for the same request, the grounded chart scored higher in 70.8% of pairs. Design style improved most, while data fidelity dipped slightly. The authors note that retrieved guidance usually fixes the chart family or analytical strategy but leaves finer choices, such as horizontal versus vertical or stacked versus grouped, to the model. Keep in mind that the scores came from another judge model, not from people.

This site's [infographic-design skill](https://github.com/vincentxuu/quidproquo/blob/main/.agents/skills/infographic-design/SKILL.md) uses a coarser version: the main file holds only five core judgments and the workflow. [Newsroom rules](https://github.com/vincentxuu/quidproquo/blob/main/.agents/skills/infographic-design/references/newsroom-rules.md) and the chart-form chooser live in reference files that the agent reads only when it reaches the "choose a form" step. [*Which Newsroom Chart Rules Have Evidence: Direct Labels, Gray-Plus-One-Accent and Zero-Based Bars Are Safe; Legends and Boxes Depend on Context*](/posts/design/2026-12-10-infographic-newsroom-rules-evidence-en) sorts those rules into ones backed by experiments and ones that are only consensus; label each rule that way before it goes into your knowledge base.

Knowledge rules need one more split: rules you must follow (hard) and rules that are only advice (soft). Here "hard" means no room for negotiation; it does not mean code can measure it. [DesignRepair](https://arxiv.org/abs/2411.01606) (ICSE 2025) broke Google's Material Design 3 guidelines into hard constraints (dos and don'ts) and soft constraints (recommendations), then had a model repair web front-ends against them. About nine in ten hard-constraint problems were found and fixed, against roughly seven in ten for soft constraints, and the soft-constraint test set was much smaller. When 26 raters compared before and after versions blind, about one in five ratings preferred the original; in interviews, raters said some soft-constraint repairs were subjective. Letting a model apply soft constraints automatically can make things worse. The safer setup is for the model to suggest and a person to decide.

**Something to do tonight**: for each context-dependent rule in your list, write one line on when it applies and when it does not. Then mark every rule hard or soft, and change the soft ones from "must fix" to "suggest."

## Examples: hard to describe, easy to recognize

Write "make it feel like RE:LAB's explainers" and the model can only guess. Show it three similar pieces and it has a better idea of what you want.

The most direct evidence is [UICrit](https://arxiv.org/abs/2407.08850) (UIST 2024). Researchers had a few experienced designers critique nearly a thousand app screens, then used those critiques as examples when asking a model to critique new screens. With a few examples chosen for similar task and similar look, plus coordinate marks along the screenshot edges, design experts rating blind scored the model's critiques 55% higher than with no examples. How you pick examples matters: matching only on look or only on task did worse than matching on both. Even with examples, the model's critiques stayed well below the designers' own.

That study measures critiquing, not drawing. Whether showing reference work to an image-generating model improves the result has no controlled experiment yet for infographics or concept diagrams. This site lets examples double as a check on the result: the infographic-design skill later added a rule that before drawing, the agent must open the reference images and write down three visual techniques to borrow (objects, texture, annotation style); layout skeletons do not count. The trigger was the agent starting from catalog names alone and producing the same gray boxes and gray text (the story is in "[Every Gate Passed, the Drawing Still Lost](/posts/design/2026-12-10-infographic-site-case-gates-passed-en)"). Once the techniques are written down, the check has a target: can you find each of the three in the result?

**Something to do tonight**: for the kind of chart you care about most, put 3 strong, similar pieces in the skill's reference files, each with one line on what to learn from it, and check for each when reviewing.

## People: aesthetic quality and misleading readers

The last kind is judgment that even judge models cannot be trusted with.

[VisJudge-Bench](https://arxiv.org/abs/2510.22373) (ICLR 2026) collected more than three thousand real charts, multi-chart layouts and dashboards rated by people for quality and aesthetics, then had a dozen models score them on the same scale. The best, GPT-5, correlated with human ratings at only 0.428 (a correlation of 1 means perfect agreement, 0 means none). Most models also inflate scores: their averages run above the human average, and several cluster around 4, so good and bad charts blur together.

People disagree too. The 6 design experts in the UICrit study, rating the same critiques, reached only "fair" agreement with each other. That does not make people unreliable; aesthetic judgment genuinely varies, and collapsing it into one score pretends there is a right answer.

Models also fall for misleading charts. [CHARTOM](https://arxiv.org/abs/2408.14419) drew the same data as a normal chart and a manipulated one (an inverted y-axis, a truncated axis), and every model tested made significantly more errors on the manipulated versions. The authors' conclusion: "like humans, LLMs are fooled by manipulations," and when models are misled, they are misled far more strongly than people. [*Who Polices Misleading Charts: Annual Reports, Ad Rulings and Political Leaflets*](/posts/design/2026-12-10-infographic-misleading-chart-regulation-en) collects real cases of these techniques.

Handing a judgment to people does not mean making them start from scratch. The cheaper setup is to have the agent produce 2–4 drafts that differ a lot, lay them side by side, and let a person pick one to refine (how: "[Diverge, Then Converge](/posts/design/2026-12-10-infographic-diverge-then-converge-en)"). The person only compares; no written critique, no scores.

**Something to do tonight**: find every rule in your list that says "looks good," "professional" or "polished," move it out of the self-check, and replace it with "attach 2–4 drafts for a person to pick."

## VLM judges: ask yes/no questions, not scores

All three earlier kinds mention a VLM in their checks. Whether the same model works as a judge depends on how you ask.

When the question breaks into small items with known answers, models agree with people quite well. [Text2Vis](https://arxiv.org/abs/2507.19969) had a model judge each chart pass or fail, and its agreement with human judgments reached a κ of 0.78 (κ measures agreement after removing what chance alone would produce; above 0.6 is usually considered substantial). VisEval's readability score likewise measured layout with code first and handed the measured problems to the model for scoring, and it agreed with experts more closely than the experts agreed with each other. Ask "Does this chart look good? Score it 1–5," and you are back in the previous section.

So write VLM questions like this:

| Don't ask | Ask instead |
|---|---|
| Is this chart well designed? 1–5 | Is the title a complete conclusion, or just a topic noun? |
| Are the colors appropriate? | Apart from the highlighted item, is all other data gray? |
| Will readers understand it? | Looking only at the chart, name 1–3 takeaways; do they match the author's list? |
| Is it misleading? | (Give it to a person, or to a script that measures the axes) |

The third row is this site's "cold read": a separate subagent gets only the screenshot, not the text, names the takeaways and the main visual object, and the answer is compared with takeaways the author wrote down beforehand. Because there is a known answer to compare against, the question stays within what a model can do.

## Example: sorting a checklist item by item

The [delivery checklist](https://github.com/vincentxuu/quidproquo/blob/main/.agents/skills/infographic-design/references/checklist.md) in this site's infographic-design skill has 26 items, each tagged for whether a script, knowledge check, example, or a person should verify it. Here are some of them, sorted into the four kinds (translated from Chinese):

| Checklist item | Kind | New check |
|---|---|---|
| At most 4 font sizes, minimum 28px (video) | Script | Read every font size from the DOM or SVG; count levels and find the minimum |
| Only one element uses the accent color | Script | Count elements carrying the accent class |
| Two-point data is not drawn as a line; bars start at zero | Script | Check directly when axis settings exist; otherwise fall back to a yes/no question |
| The title is a question or a conclusion, not a topic noun | Knowledge | Yes/no question for a VLM |
| The form was chosen by "what this chart needs to say" (the lookup table in the skill's form-chooser.md) | Knowledge | Write down the reader's judgment first, then ask a VLM whether this chart type fits it |
| If there is a visual metaphor, data is really drawn into it (for example, more of something means a bigger or more numerous object in the metaphor); the topic is guessable without text | Example | Compare against the techniques noted from the references; cold read with text removed |
| Someone who hasn't seen the content names the same takeaways you would | Example + people | Cold read for ordinary charts; show key charts to a person as well |
| Can you remove one more box? | People | Make a version with one fewer box and let a person pick |
| No shadows, 3D, glow, watermarks or irrelevant decoration | Split | Scripts find shadows, 3D and glow; "irrelevant decoration" goes to people |

Two things become clear after sorting. First, the first three items were left to the agent's own tick but can be written as scripts, so you no longer have to trust its "checked." Second, the last row shows that one rule can mix two kinds and needs to be split before handing off.

## Check yourself

**Question 1:** Your skill says "no text may overflow the canvas," and the current check is asking a model to look at a screenshot before delivery. Is that enough?

<details>
<summary>Answer</summary>

No. This rule has a right answer, so it is a script. The VisEval authors tried having GPT-4V judge whether text overflowed the canvas and found its accuracy too low, because it reconstructs whole words from partial ones. Measure the bounding boxes of SVG or DOM elements in code instead.

</details>

**Question 2:** The brand team asks that "colors should feel like our brand." Which kind is this?

<details>
<summary>Answer</summary>

Split it. The brand palette is a fixed list of color codes, so "use only these colors" can be a script. "Feels like our brand" is hard to describe, so add a few of the brand's past strong pieces as examples; whether the result matches goes to someone on the brand team picking from a few drafts.

</details>

**Question 3:** A colleague's pipeline has a model score every chart 1–5 and sends anything under 4 back for a redo. How would you change it?

<details>
<summary>Answer</summary>

Holistic scoring is the least reliable way to use a model. In VisJudge-Bench the best model correlated with people at only about 0.43, most models inflate scores, and some cluster around 4, so a threshold of 4 stops few charts. Replace it with a few yes/no questions that have known answers (is the title a conclusion, is there only one accent color, do the cold-read takeaways match), send anything measurable to scripts, and leave aesthetics to a person's pick.

</details>

## References

- Moritz, D., et al. (2019). [Formalizing Visualization Design Knowledge as Constraints: Actionable and Extensible Models in Draco](https://idl.cs.washington.edu/files/2019-Draco-InfoVis.pdf). *IEEE TVCG (InfoVis 2018)*.
- Yang, J., et al. (2023). [Draco 2: An Extensible Platform to Model Visualization Design](https://arxiv.org/abs/2308.14247). *IEEE VIS 2023 short paper*.
- Chen, N., et al. (2024). [VisEval: A Benchmark for Data Visualization in the Era of Large Language Models](https://arxiv.org/abs/2407.00981). *IEEE TVCG (VIS 2024)*.
- Gyarmati, P. F., Moritz, D., Möller, T., & Koesten, L. (2025). [Structured Visualization Design Knowledge for Grounding Generative Reasoning and Situated Feedback](https://arxiv.org/abs/2512.20306). arXiv:2512.20306 (v3, June 2026).
- Yuan, M., et al. (2025). [DesignRepair: Dual-Stream Design Guideline-Aware Frontend Repair with Large Language Models](https://arxiv.org/abs/2411.01606). *ICSE 2025*.
- Duan, P., et al. (2024). [UICrit: Enhancing Automated Design Evaluation with a UI Critique Dataset](https://arxiv.org/abs/2407.08850). *UIST 2024*.
- Xie, Y., et al. (2026). [VisJudge-Bench: Aesthetics and Quality Assessment of Visualizations](https://arxiv.org/abs/2510.22373). *ICLR 2026*.
- Bharti, S., et al. (2025). [CHARTOM: A Visual Theory-of-Mind Benchmark for LLMs on Misleading Charts](https://arxiv.org/abs/2408.14419). arXiv:2408.14419.
- Rahman, M., et al. (2025). [Text2Vis: A Challenging and Diverse Benchmark for Generating Multimodal Visualizations from Text](https://arxiv.org/abs/2507.19969). *EMNLP 2025*.
- This site's skill and check scripts (in Chinese): [infographic-design SKILL.md](https://github.com/vincentxuu/quidproquo/blob/main/.agents/skills/infographic-design/SKILL.md), [checklist.md](https://github.com/vincentxuu/quidproquo/blob/main/.agents/skills/infographic-design/references/checklist.md), [newsroom-rules.md](https://github.com/vincentxuu/quidproquo/blob/main/.agents/skills/infographic-design/references/newsroom-rules.md), [check-diagram-text.mjs](https://github.com/vincentxuu/quidproquo/blob/main/scripts/check-diagram-text.mjs), [check-diagram-geometry.mjs](https://github.com/vincentxuu/quidproquo/blob/main/scripts/check-diagram-geometry.mjs), [check-tw-terms.mjs](https://github.com/vincentxuu/quidproquo/blob/main/scripts/check-tw-terms.mjs)
