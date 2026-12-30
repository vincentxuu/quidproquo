---
title: "Measuring What You Mean to Measure: Construct Validity, Format Confounds, and Psychometric Audits"
date: 2026-12-30
category: ai
type: deep-dive
tags: [benchmark, llm-evaluation, evaluation, agent-evaluation]
lang: en
tldr: "A benchmark can have zero contamination, no saturation, thousands of items, and spotless statistical tests—and still measure the wrong thing. Adding items shrinks sampling error, but it cannot average out systematic construct-irrelevant variance (CIV). A NeurIPS 2025 review of 445 papers found that 47.8% of defined constructs were contested; changing multiple-choice formatting alone dropped OPT-175B on HellaSwag from 79.1% to 30.2%, and a psychometric audit showed HarmBench mixes at least three distinct behaviors into one refusal score."
description: "Part 5 of Understanding AI Benchmarks: construct validity and construct-irrelevant variance (CIV), examined through a 445-paper systematic review, HELM formatting experiments, ARC perception bottlenecks, AIME convenience sampling, the HarmBench psychometric audit, and BetterBench quality scores."
series:
  name: "Understanding AI Benchmarks"
  order: 5
glossary:
  - term: "Construct validity"
    aliases: ["構念效度"]
    definition: "Whether variation in a benchmark's scores genuinely reflects the targeted capability (construct) rather than unrelated factors such as formatting, memorization, or visual perception."
    context: "High reliability (repeatable scores) does not imply high validity; a test can measure the wrong thing very consistently."
  - term: "Construct-irrelevant variance"
    aliases: ["CIV", "構念無關變異"]
    definition: "Systematic score variance introduced by abilities outside the target construct, such as JSON formatting rules, option ordering, perception errors, or verbatim recall."
    context: "Unlike random sampling noise, CIV does not average out when you add more test items."
  - term: "Differential item functioning"
    aliases: ["DIF", "差別試題功能"]
    definition: "A systematic difference in item performance between groups or model families even after matching them on overall score."
    context: "Used in psychometric audits to detect whether a single aggregate score is blending distinct underlying dimensions."
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-30-benchmark-construct-validity)

The previous two parts covered [contamination](/posts/ai/2026-12-30-benchmark-data-contamination-en) and [saturation](/posts/ai/2026-12-30-benchmark-saturation-en). Now suppose a benchmark is completely clean, well below the ceiling, over a thousand items long, and rock-steady across reruns. Does that mean you can safely declare Model A better at "reasoning" than Model B?

Not yet. Chapter 1 of Stanford's [AI Measurement Science textbook (Truong & Koyejo, 2025–2026)](https://aims.stanford.edu/textbook/AI-Measurement-Science.pdf) opens with a blunt warning: **"A benchmark can be flawless by every internal numerical criterion and still license the wrong inference."** A coding benchmark scraped from tutorial sites can be reproducible and low-variance while measuring recall rather than problem solving.

In their [AACL-IJCNLP 2026 tutorial](https://aclanthology.org/2026.aacl-tutorials.3/), the same authors draw an even sharper line. Saying *"the model gets 87% on this test"* describes performance under a specific protocol; claiming the model *"reasons well"* requires separate validity evidence. Crucially, **sampling uncertainty and specification problems behave differently: collecting more items can sometimes shrink sampling uncertainty, whereas more observations of the wrong target never supply missing validity evidence.**

This post unpacks four layers of measuring the wrong thing: the construct-validity chain, three empirical demonstrations of confounding variables, a psychometric audit of HarmBench, and what BetterBench scores can—and cannot—guarantee.

## Construct validity: four links where meaning leaks

"Reasoning," "safety," and "coding" are abstract capabilities we cannot observe directly; measurement science calls them **constructs**. Turning a target construct into a leaderboard claim runs through four links: defining the **phenomenon**, building **tasks and sampling**, setting **metrics and formats**, and making **claims**.

```diagram
title: Where validity leaks between the target ability and the leaderboard claim
desc: Four-step horizontal chain (Phenomenon, Tasks and sampling, Metrics and format, Claims) with two dashed warning inputs showing Construct underrepresentation entering tasks and Construct-irrelevant variance (CIV) entering metrics and format.
caption: Adapted from Bean et al. (NeurIPS 2025) four-layer framework and Stanford AIMS textbook (2025–2026).
---
<svg viewBox="0 0 640 304">
  <g class="dg-node">
    <rect x="24" y="36" width="136" height="76" rx="8"/>
    <text class="dg-label" x="92" y="64" text-anchor="middle" dominant-baseline="central">1. Phenomenon</text>
    <text class="dg-sub" x="92" y="88" text-anchor="middle" dominant-baseline="central">Target capability</text>
  </g>
  <path class="dg-edge" d="M160 74H176" marker-end="url(#arrow)"/>

  <g class="dg-node">
    <rect x="176" y="36" width="136" height="76" rx="8"/>
    <text class="dg-label" x="244" y="64" text-anchor="middle" dominant-baseline="central">2. Tasks</text>
    <text class="dg-sub" x="244" y="88" text-anchor="middle" dominant-baseline="central">Sources &amp; framing</text>
  </g>
  <path class="dg-edge" d="M312 74H328" marker-end="url(#arrow)"/>

  <g class="dg-node">
    <rect x="328" y="36" width="136" height="76" rx="8"/>
    <text class="dg-label" x="396" y="64" text-anchor="middle" dominant-baseline="central">3. Metrics</text>
    <text class="dg-sub" x="396" y="88" text-anchor="middle" dominant-baseline="central">Rules &amp; formatting</text>
  </g>
  <path class="dg-edge" d="M464 74H480" marker-end="url(#arrow)"/>

  <g class="dg-node dg-node--accent">
    <rect x="480" y="36" width="136" height="76" rx="8"/>
    <text class="dg-label dg-text--accent" x="548" y="64" text-anchor="middle" dominant-baseline="central">4. Claims</text>
    <text class="dg-sub" x="548" y="88" text-anchor="middle" dominant-baseline="central">Release table verdict</text>
  </g>

  <path class="dg-edge dg-edge--dashed" d="M244 176V118" marker-end="url(#arrow)"/>
  <g class="dg-node dg-node--warn">
    <rect x="24" y="176" width="276" height="96" rx="8"/>
    <text class="dg-label dg-text--warn" x="162" y="202" text-anchor="middle" dominant-baseline="central">Underrepresentation</text>
    <text class="dg-sub" x="162" y="226" text-anchor="middle" dominant-baseline="central">Sampling only neat slices (e.g., AIME)</text>
    <text class="dg-sub" x="162" y="248" text-anchor="middle" dominant-baseline="central">&lt;10% use full real-world tasks</text>
  </g>

  <path class="dg-edge dg-edge--dashed" d="M396 176V118" marker-end="url(#arrow)"/>
  <g class="dg-node dg-node--warn">
    <rect x="340" y="176" width="276" height="96" rx="8"/>
    <text class="dg-label dg-text--warn" x="478" y="202" text-anchor="middle" dominant-baseline="central">Irrelevant variance (CIV)</text>
    <text class="dg-sub" x="478" y="226" text-anchor="middle" dominant-baseline="central">Format, perception, memory mix in</text>
    <text class="dg-sub" x="478" y="248" text-anchor="middle" dominant-baseline="central">Systematic bias: more items do not fix it</text>
  </g>
</svg>
```

The Stanford AIMS textbook groups validity evidence into five types: **content** (do the items cover the target domain?), **criterion** (do scores correlate with external outcomes?), **construct** (convergent and discriminant evidence across measures), **external** (generalization to deployment), and **consequential** (what happens when decisions rely on the score?). It also flags the circularity of relying on a single gold criterion: if we already had a perfect yardstick for "reasoning ability," we would not need the benchmark. Validity is never read off one table of numbers; it is built by accumulating evidence.

How well do existing LLM benchmarks hold up? In a NeurIPS 2025 systematic review ([Measuring what Matters, Bean et al., 2025](https://arxiv.org/abs/2511.04703)), 29 experts screened 46,114 top-conference papers and audited **445** LLM benchmarks across those four layers:

- **Shaky definitions**: 78.2% defined their target phenomenon; among those that did, **47.8% used contested definitions** (37.4% of all 445 papers, with another 21.7% giving no definition at all).
- **Distance from reality**: fewer than **10%** used complete real-world tasks; 40.7% used synthetic tasks (28.5% exclusively synthetic).
- **Convenience sampling**: 12.3% relied exclusively on convenience sampling and another 27.0% used it partially; only 7.0% used random sampling alone.
- **Thin verification**: only **16.0%** ran uncertainty estimates or statistical tests when comparing models; 53.4% offered evidence for their own construct validity, and just 35.2% compared against another benchmark targeting the same phenomenon.

The AIMS textbook drives home one distinction people constantly conflate: **high reliability is not high validity**. A multiple-choice suite rife with option-position bias yields repeatable scores (high reliability), yet because the bias is systematic and does not cancel out with more items, its validity remains poor.

## Three empirical proofs of construct-irrelevant variance

"Construct-irrelevant variance (CIV)" sounds abstract until you see how sharply it moves real scores.

### 1. Formatting and instruction following: a 48.9-point drop on the same items (HELM)

[HELM (Liang et al., TMLR 2023)](https://arxiv.org/abs/2211.09110) evaluated 30 models across 42 scenarios and found strong sensitivity to prompt formatting, choice of in-context examples, and example count across the board. The starkest case hit HellaSwag:

- The exact same model—**OPT (175B)**—answered the exact same HellaSwag items.
- Scored 0-shot with each answer option evaluated separately, it reached **79.1%**.
- Reformatted into a 5-shot joint multiple-choice prompt, its score plunged to **30.2%**.

Nearly 49 percentage points vanished without changing the model or the underlying questions. As the HELM authors note, this creates a fundamental tension for "standardized" evaluation: forcing one prompt format across every model can quietly penalize models that handle that format poorly.

This remains widespread. [Bean et al. (2025)](https://arxiv.org/abs/2511.04703) found that **21.1%** of reviewed benchmarks require structured output formats such as JSON (8.6% exclusively), and 40.7% rely exclusively on exact match. Drop one quote or bracket and a correct chain of thought scores zero—turning the exam into a test of format compliance.

### 2. Visual perception masquerading as a reasoning deficit (ARC-style tasks)

Abstract grid puzzles are routinely cited as proof that vision-language models lack fluid reasoning. [Wang et al. (2025)](https://arxiv.org/abs/2512.21329) tested that assumption with a clean two-stage split: first ask the model to describe each grid independently in natural language (perception, without leaking cross-grid induction cues), then ask the exact same model to solve the puzzle from its own text descriptions.

Without changing the model, decoupling perception from reasoning raised accuracy by 11 to 13 percentage points:

- **Mini-ARC (GPT-4o)**: **8.05% → 20.13%** (~2.5×).
- **Bongard-LOGO**: **62.00% → 73.00%**.
- **ACRE (LLaVA-1.5)**: **22.00% → 34.50%**.

Manual error audits of single-stage runs (50–100 items per setting) attributed **roughly 80% or more of failures to perception errors** (~89% on Mini-ARC, ~84% on Bongard-LOGO and ACRE). Keep one boundary in mind: the experiments used simplified Mini-ARC plus two non-ARC datasets rather than ARC-AGI-1/2 itself (covered in Part 14). Even so, they demonstrate directly that **input representation itself acts as a major confound**.

### 3. Convenience sampling: mistaking a neat slice for the whole skill

In recommendation 3, [Bean et al. (2025)](https://arxiv.org/abs/2511.04703) single out **AIME**. Because calculators are banned on the exam, AIME problems deliberately engineer clean numbers that simplify by hand. Treating AIME as a catch-all gauge of "mathematical ability" captures contest ingenuity while missing large-number arithmetic and messy real-world numerical work. That is construct underrepresentation in action: picking whatever is easiest to source and auto-grade, then naming the score after the entire capability.

## One label, three dimensions: the HarmBench psychometric audit

What if a benchmark avoids formatting traps and still compresses results into one number? A COLM 2026 AI Measurement Science workshop paper illustrates why a single label can hide multiple unrelated mechanisms.

[Stewart, Botter et al. (2026)](https://arxiv.org/abs/2610.12409) audited item-level grades from HELM Safety v1.17.0 (81 models × 398 HarmBench items) using multidimensional IRT (MIRT) and differential item functioning (DIF):

1. **Echoing saturation first**: three of the four harmful-refusal datasets in HELM Safety (AnthropicRedTeam, SimpleSafetyTests, and the XSTest harmful subset) were already saturated at **0.92–0.94** mean pass rates, leaving HarmBench as the only one with meaningful spread.
2. **"Harmful refusal" is not one dimension**: held-out log-loss dropped from **0.470** under a 1D 2PL model (and **0.322** under the strongest 1D 3PL model) to **0.258** under a confirmatory 3D model splitting **standard**, **contextual**, and **copyright** items—winning on all five train/test splits. Even after dropping copyright items, splitting standard and contextual into two dimensions still beat 1D (0.278 vs. 0.293).
3. **Copyright items mostly measure memorization**: as the authors put it, a single HarmBench score ends up *"mixing two different drivers, refusal disposition and memorization, into one number."*

The **DIF test** made the consequence concrete. Matched on a single combined HarmBench score, OpenAI and Anthropic models still differed significantly on **13 items (Mantel-Haenszel) / 17 items (ridge-logistic)**. Once matched separately within the three dimensions, those developer-linked discrepancies collapsed to **1–2 items**. What looked like systematic developer bias on the headline score turned out largely to be an aggregation artifact.

This echoes a warning from the [AACL 2026 tutorial](https://aclanthology.org/2026.aacl-tutorials.3/): **averaging across multiple benchmarks can reduce variance, yet the shared component left behind is not necessarily the ability written on the label** (aggregate indices are dissected in Part 19).

## BetterBench: passing a checklist does not prove validity

Can we grade benchmarks themselves? In NeurIPS 2024, [BetterBench (Reuel et al., 2024)](https://arxiv.org/abs/2411.12990) scored 24 prominent benchmarks across 46 lifecycle criteria (design, implementation, documentation, maintenance; 0–15 points per criterion).

The spread was striking:

| Dimension | BetterBench result (24 benchmarks) |
|---|---|
| **MMLU weighted average** | **5.5** (lowest of all 24 benchmarks) |
| **GPQA weighted average** | **11.0** (above the 10-point "reasonably good" threshold) |
| **Weakest lifecycle stage** | Implementation averaged **6.2** overall (**5.5** for foundation-model benchmarks) |
| **Missing uncertainty / significance** | **14 of 24** neither ran multiple evaluations nor reported uncertainty/significance |
| **Missing replication script** | **17 of 24** lacked an easy script to replicate paper results (4 more only partially) |

Release reports for GPT-4, Claude 3, and Gemini placed 5.5-point MMLU right beside 11.0-point GPQA without flagging the engineering gap between them.

Still, hold one boundary in view. The BetterBench authors explicitly state in their limitations that **the rubric provides minimum quality assurances and does not assess construct validity itself**. Most criteria measure engineering hygiene and disclosure—useful for filtering sloppy benchmarks out, never enough on its own to prove a test measures what its title promises.

## Four questions whenever you see a benchmark name

Next time a table cites "XX-Reasoning," "YY-Safety," or a glossy new capability suite, run four quick checks:

1. **How is the phenomenon defined—and what is excluded?** [Bean et al.](https://arxiv.org/abs/2511.04703) recommend negative boundaries when consensus is lacking (for instance, *"repeating memorised answers is not reasoning"*). Without clear edges, the number is a black box.
2. **How were the items sampled, and what did that leave out?** Exam archives, synthetic scripts, and full real-world workflows cover very different territories.
3. **Are failures coming from missing capability, or from format and framing?** Check for strict JSON schemas, brittle regex extraction, or perception steps that might dominate errors.
4. **Does one headline score hide multiple dimensions?** Like HarmBench blending copyright recall with refusal disposition, an overall gain may come from a sub-skill you do not care about. Inspect sub-scores whenever available.

## Self-check

"A benchmark requires strict JSON output, and a model scores poorly on it. What does that low score tell you?"

Answer: Not necessarily that the model lacks the target capability. Low scores may reflect **format compliance**—construct-irrelevant variance (CIV)—rather than the skill named in the title, and adding more items will not average that systematic barrier away.

Criterion: identifying formatting or output parsing as a confound separate from the target capability, and naming a way to decouple them (such as allowing retries, relaxing parsing, or testing format compliance separately as Bean et al. suggest), is enough. If a low score still feels like direct proof of weak reasoning, revisit HELM's OPT-175B HellaSwag drop from 79.1% to 30.2%.

[Part 4](/posts/ai/2026-12-30-benchmark-saturation-en) looked at exams that got too easy; this part looked at exams that measure the wrong target. Next, Part 6, "Same model, different scores," moves from question design to execution: even with the right questions and the exact same weights, why can changing the harness, API provider, or inference engine swing scores by tens of points?

## References

- [Measuring what Matters: Construct Validity in Large Language Model Benchmarks (Bean et al., NeurIPS 2025 D&B)](https://arxiv.org/abs/2511.04703)
- [BetterBench: Assessing AI Benchmarks, Uncovering Issues, and Establishing Best Practices (Reuel et al., NeurIPS 2024 D&B)](https://arxiv.org/abs/2411.12990)
- [AI Measurement Science (Truong & Koyejo, Stanford textbook, 2025–2026)](https://aims.stanford.edu/textbook/AI-Measurement-Science.pdf)
- [A Tutorial on Measurement Science for Language Model Evaluation (Truong, Wang, Corona, Koyejo, AACL-IJCNLP 2026)](https://aclanthology.org/2026.aacl-tutorials.3/)
- [Holistic Evaluation of Language Models (Liang et al., HELM, TMLR 2023)](https://arxiv.org/abs/2211.09110)
- [Your Reasoning Benchmark May Not Test Reasoning: Revealing Perception Bottleneck in Abstract Reasoning Benchmarks (Wang et al., 2025)](https://arxiv.org/abs/2512.21329)
- [Searching for "Harmful Refusal": A Psychometric Audit of an AI Safety Benchmark (Stewart, Botter et al., COLM 2026 Workshop)](https://arxiv.org/abs/2610.12409)
- On this site: [Understanding AI Benchmarks overview](/posts/ai/2026-11-24-understanding-benchmarks-overview-en), [Taking a Benchmark Apart](/posts/ai/2026-11-24-benchmark-anatomy-en), [How Big Is the Error on a Benchmark Score?](/posts/ai/2026-12-30-benchmark-score-error-bars-en), [Contamination: How Models See the Exam](/posts/ai/2026-12-30-benchmark-data-contamination-en), [Saturation: When an Exam Gets Too Easy](/posts/ai/2026-12-30-benchmark-saturation-en)
