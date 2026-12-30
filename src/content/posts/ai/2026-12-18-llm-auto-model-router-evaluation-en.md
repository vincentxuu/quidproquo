---
title: "Is an LLM Router Worth It? Matched-Cost Random Baselines, Cost–Quality Metrics and Paired Confidence Intervals"
date: 2026-12-18
category: ai
type: deep-dive
tags: [llm-routing, model-routing, benchmark, evaluation, statistics, cost-optimization]
lang: en
math: true
tldr: "To judge whether an LLM router pays off, compare it with a baseline that spends the same money choosing at random between two well-picked models. In a 2026 independent evaluation of 14 settings across six commercial routers, 13 scored significantly below that baseline. When you evaluate your own router, run fixed S, fixed L, matched-cost S/L random and the router on the same questions, use a paired bootstrap for confidence intervals on the differences, and fix the acceptable quality loss before you run anything."
description: "Offline evaluation of LLM routers: what each of four baselines (best single model, matched-cost two-model random, RouterBench's Zero router, hindsight oracle) guards against; how PGR, APGR, AIQ, maximum saving at best-single-model quality and cost per success are computed; what RouterBench, LLMRouterBench and a 2026 evaluation of commercial routers found and under which conditions; rerun noise, paired bootstrap and non-inferiority margins; plus a minimal runnable offline evaluation script."
draft: false
series:
  name: "AI Auto Model——自動選模與 LLM 路由"
  order: 5
---

> :globe: [中文版](/posts/ai/2026-12-18-llm-auto-model-router-evaluation)

To judge whether a router is worth it, compare it with **spending the same money choosing at random between two well-picked models**. This baseline is easy to overlook because random choice also saves money: send part of the traffic to the cheap model and cost goes down while quality drops a little. What a router has to prove is that it chooses better than a coin flip.

That baseline is harder to beat than it sounds. [Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762) (preprint, October 2026) tested 14 settings across six commercial routers. Thirteen scored significantly below matched-cost two-model random, and the remaining one was within noise. Any win also has to exceed the noise: another study ran the same questions with the same settings twice, and 5.37% of the "model × question" outcomes changed.

[Order 4](/posts/ai/2026-12-17-llm-auto-model-cascade-en) ended with an open question. All three approaches so far (rules and semantic routing in [order 2](/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing-en), learned routing in [order 3](/posts/ai/2026-12-16-llm-auto-model-learned-routing-en), cascades in order 4) ran into the same thing: the paper numbers look good, then a different dataset, traffic batch or verifier changes them. This post answers how to tell whether a router really beats using one fixed model, or choosing at random between two well-picked models. By the end you should be able to design an offline evaluation for your own router: pick the baselines, pick the metrics, and decide how large a win counts. The appendix has a minimal evaluation script.

The running example is the one from [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en): a small SaaS team's AI assistant with a cheap, fast S, a mid-tier M and a frontier reasoning model L, serving three kinds of traffic — short translations, product documentation Q&A, and a coding agent fixing bugs.

## One cost–quality chart

Every comparison goes on the same chart: cost on the x-axis (average spend per question, or the share sent to the strong model) and quality on the y-axis (accuracy or a score).

- Each single model is a point.
- A router has a threshold you can tune; each threshold gives a point, and together they form a curve.
- Comparisons ask two things: at the same cost, which is higher; at the same quality, which is further left.

The main figure in order 3 was a special case of this chart: the share sent to the strong model on the x-axis, and how much of the strong–weak gap was recovered on the y-axis. The four baselines below are all reference lines drawn on this chart.

## Four baselines, each guarding against one illusion

| Baseline | How it is computed | The illusion it guards against |
|---|---|---|
| Best single model | The model with the highest average quality on the same evaluation set | "Beating the cheap model counts as a win" |
| Matched-cost two-model random | Send each question to L with probability p, otherwise to S; tune p so the average cost equals the router's | "All the money saved is the router's doing" |
| Zero router | The upper envelope formed by all single models; at any cost, the best mix of two | "I happened to pick a weak pair for the random baseline" |
| Hindsight oracle | After seeing the answers, pick the cheapest model that got each question right | "Routing can beat the strongest model" |

**Best single model.** [LLMRouterBench](https://arxiv.org/abs/2601.07206) (2026) calls it Best Single: the model with the highest average accuracy across all datasets. A router should at least be cheaper at the same quality, or better at the same cost. Reporting only "how much more accurate than always using the cheap model" means nothing, because always using the strong model does that too.

**Matched-cost two-model random.** Pick two models, S and L. Send each question to L with probability p and the rest to S. Expected cost and expected quality are both p-weighted averages of the two models, so as p goes from 0 to 1 it traces a straight line from S to L on the chart. Set p so the spend equals the router's, and you have the matched-cost random baseline. The diagonal in order 3 is this line: send 30% to the strong model and you recover 30% of the gap in expectation. Only a router point above this line shows that it chooses better than a coin flip.

The two models need to be chosen well: a cheap model that is cost-effective and close to the frontier in quality, plus the highest-quality model. Misguided chose Gemini 3.7 Flash and Opus 5 (high). Among their 26 models, Flash was only 1.6 percentage points less accurate than Opus 5 at a 96% lower price. When the cheap model is that strong, there is little room left for a router to choose.

**Zero router.** [RouterBench](https://arxiv.org/abs/2403.12031) (2024, Martian, UC Berkeley and others) generalizes the previous baseline to many models: plot every single model as a point, then take the upper-left envelope they form. Any model inside the envelope can be replaced by a mix of two envelope models, so at any cost the Zero router mixes the two adjacent envelope models probabilistically. The paper's definition is blunt: a router is meaningful only if it beats the Zero router. When S and L are both on the envelope and adjacent, two-model random is one segment of it; otherwise the Zero router is the stricter baseline, ensuring you did not pick an unusually weak pair to make the router look good.

**Hindsight oracle.** For each question, look at every model's answer and pick the cheapest one that got it right. It uses information you only have afterwards, so it is an upper bound, not something to beat; its use is to tell you how much is left to gain at most. When you see a claim that "routing can beat the strongest single model", first ask whether it is an oracle number. [RouterEval](https://arxiv.org/abs/2503.10657) (2025) found that "more candidates, better performance" using simulated routers that match the oracle with probability p and choose at random otherwise. The routers the same paper actually measured mostly fell short of the best single model in the candidate pool.

## Metrics: turning "how much better" into one number

### PGR, APGR and CPT: for two models

What order 3 described intuitively as "the share of the gap recovered" is formally called PGR (performance gap recovered), from [RouteLLM](https://arxiv.org/abs/2406.18665):

$$\text{PGR} = \frac{r_{\text{router}} - r_{\text{weak}}}{r_{\text{strong}} - r_{\text{weak}}}$$

$r$ is average quality. The weak model alone scores 0, the strong model alone scores 1, and a router lands in between. PGR looks only at quality, and sending everything to the strong model earns 1, so it must always be read together with cost. RouteLLM's cost axis is the share of calls sent to the strong model, which assumes the weak model's cost is negligible; when S and L are closer in price, use actual spend on the cost axis.

The "cost vs PGR" curve can be condensed further into two numbers:

- **CPT(x%)**: the minimum share of calls that must go to the strong model to recover x% of the gap. The 13.40% and 31.31% in order 3 are the MF router's CPT(50%) and CPT(80%).
- **APGR**: split the strong-model share from 0 to 100% into 10 steps and average the PGR at each, i.e. the area under the curve. Random assignment has an expected APGR of 0.5; RouteLLM's Table 1 measured 0.500 (±0.02), and MF with judge-augmented data reached 0.802.

### AIQ: for many models

With more than two models, PGR's "weak to strong" is no longer defined. RouterBench's AIQ (average improvement in quality) works like this instead: take the upper-left envelope of the router's points across its thresholds, integrate quality over a cost range and divide by the width of the range, giving "average quality over this cost range". Over the same range, the router's AIQ has to exceed the Zero router's AIQ to count as a win.

### Maximum saving at best-single-model quality

LLMRouterBench uses two numbers closer to the actual decision:

- **Maximum saving** (CostSave): among the settings whose accuracy is no lower than the best single model, take the cheapest and compute how much it saves relative to the best single model.
- **Maximum quality gain** (PerfGain): how much the most accurate setting beats the best single model. Note that it is a relative ratio, not percentage points: 60% accuracy against 80% is recorded as −25%.

It answers exactly the question "can we switch from always using L to the router": how much can we save at most without losing quality.

### Cost per success: by traffic type

[Cost-of-Pass](https://arxiv.org/abs/2504.13359) (2025) folds cost and accuracy into one number: expected cost per call ÷ probability of a correct answer, i.e. "how much you spend on average to get one correct answer". It assumes a wrong answer can be retried independently and that you know which attempt was right; without a verifier, treat it as a summary of "cost ÷ accuracy".

This number is useful when split by traffic type. Table 1 of [Do NOT Think That Much for 2+3=?](https://arxiv.org/abs/2412.21187) (2024, Tencent AI Lab) lists each model's accuracy and average output tokens. Using tokens in place of money:

| Dataset | Model | Accuracy | Avg. output tokens | Tokens per correct answer |
|---|---|---|---|---|
| ASDIV (grade-school math) | Llama-3.3-70B-Instruct | 95.6% | 166.4 | about 174 |
| ASDIV | QwQ-32B-Preview (reasoning model) | 96.9% | 741.8 | about 766 |
| MATH500 (competition math) | Llama-3.3-70B-Instruct | 75.4% | 553.4 | about 734 |
| MATH500 | QwQ-32B-Preview | 93.0% | 2,407.9 | about 2,589 |

Per correct answer, on easy questions the reasoning model spends about 4.4× the tokens for 1.3 percentage points; on hard ones, about 3.5× for 17.6 points. A real comparison multiplies by each model's per-token price and also counts input, caching and tool-call costs (for how to break costs down, see [CS2680 lecture 8](/posts/ai/2026-10-21-cs2680-lecture-08-cost-latency-harness-en)). The same "expensive model" pays off on one kind of traffic and not on another, which is exactly the difference routing tries to exploit; an overall average hides it.

### Which one to use

- Choosing between two models only: PGR/APGR, compared with the random-assignment diagonal.
- Three or more models: AIQ, compared with the Zero router.
- Deciding whether to replace "always L": maximum saving at best-single-model quality.
- Deciding which traffic is worth the expensive model: cost per success, computed per traffic type.

## What independent evaluations say

The three evaluations and one rerun study below differ in their conditions, but their conclusions point the same way.

### RouterBench (2024): learned routers did not significantly beat the Zero router

[RouterBench](https://arxiv.org/abs/2403.12031) used 11 models, 7 datasets plus one RAG dataset, about 405,000 inference results in total. It trained two kinds of router, KNN and MLP (70% train, 30% test). Both matched the best single model at lower or similar cost, but neither significantly beat the Zero router: AIQ was higher on MMLU and Winogrande, about the same on HellaSwag and GSM8K, and lower on ARC-Challenge and MBPP.

The exception was the RAG dataset. There the candidates included models with web access, and the routers learned to send time-sensitive questions (for example ones mentioning "2024") to those models; every router significantly beat the Zero router. Routing has something to choose when models differ in capability (whether they can look up live data); when the candidates only line up along one "strong–weak" axis, a router has a hard time beating a simple mix.

Most of RouterBench's authors come from Martian, a routing company, yet their conclusion is that learned routers did not beat a simple mix, so the result is unlikely to be talking up their own product.

### LLMRouterBench (2026): up to 31.7% saved, but not by everyone

In its cost–performance setting, [LLMRouterBench](https://arxiv.org/abs/2601.07206) used 13 flagship models and 10 datasets, and the best single model was GPT-5. Its findings:

- The best method saved up to 31.7% of cost while matching GPT-5's accuracy, and raised average accuracy by up to 4%.
- Several routers could not match GPT-5. Binary routers (HybridLLM and FrugalGPT, restricted to Qwen3-235B and GPT-5) struggled to save money without losing accuracy.
- The OpenRouter Auto of the time had a quality gain of −24.7% (relative); its candidate pool was much larger than the other methods', and it still fell short of GPT-5.
- The method that nearly dominated the whole cost–quality frontier was Avengers-Pro: embedding-based clustering with no neural network training.

In another setting (20 small models of about 7B), the leading methods scored close to one another and close to "always pick the best model per dataset" (the Dataset Oracle). The authors suggest that a large share of routing's gain may come from telling coarse domains apart (math, code), not from fine per-question judgment. It points the same way as the [kNN study](https://arxiv.org/abs/2505.12601) mentioned in order 3: a tuned kNN scores about the same on average as linear models, MLPs and graph neural networks.

### The 2026 evaluation of commercial routers: 14 settings, 13 significantly worse than random

[Misguided](https://arxiv.org/abs/2610.02762) (Fastino Labs, preprint, October 2026) evaluated routers you can buy and use directly: OpenRouter, Microsoft Azure, vLLM Semantic Router, Not Diamond, Nadir and Orca, 14 settings in all. The method:

- An evaluation set of 800 questions from 17 public benchmarks across 8 task categories (code, instruction following, knowledge, math, question answering, office tasks, tool use, Humanity's Last Exam), 100 per category with equal weight, all English and single turn.
- On 2026-08-25 and 26 they called each router and recorded only which model it chose; the authors then generated and graded the answers themselves with OpenRouter's default settings, so cost and accuracy were measured the same way for everyone.
- For OpenRouter they tested the version that ranked models by community usage over the previous 7 days (the August 2026 version covered in [order 1](/posts/ai/2026-12-14-llm-auto-model-products-en)) and auto-beta, the early-access track for new behavior. The current version, which switched to a decision model in November 2026, was not evaluated.
- The baseline was matched-cost random choice between Gemini 3.7 Flash and Opus 5 (high).

```diagram
title: Of 14 commercial router settings, 13 score significantly below matched-cost two-model random
desc: Each row is a router setting. The dot is its accuracy minus matched-cost random choice between Gemini 3.7 Flash and Opus 5, and the bar is the 95% confidence interval. Only vLLM Semantic Router's interval crosses 0; the other 13 lie entirely left of 0, and Orca trails by 10.5 percentage points.
caption: Source: Dynamic LLM Routers are Often Misguided (arXiv 2610.02762 v1), Table 1; 800 English single-turn public-benchmark questions, routers called on 2026-08-25–26. Intervals are the authors' 95% paired Wald intervals: vLLM SR at −1.0 ± 1.8 is the only one crossing 0, and Orca at −10.5 ± 2.8 trails the most. OR = OpenRouter (the version ranking by 7-day community usage at the time), ND = Not Diamond; the authors configured vLLM SR's categories with their own training data. Mapping: x = 150 + 18.4 × (Δ + 14), with 0 at x = 407.6.
---
<svg viewBox="0 0 440 440">
  <text class="dg-sub" x="142" y="28" text-anchor="end" dominant-baseline="central">Router setting</text>
  <line class="dg-grid" x1="186.8" y1="40" x2="186.8" y2="384"/>
  <line class="dg-grid" x1="260.4" y1="40" x2="260.4" y2="384"/>
  <line class="dg-grid" x1="334.0" y1="40" x2="334.0" y2="384"/>
  <line class="dg-axis" x1="407.6" y1="40" x2="407.6" y2="384"/>
  <line class="dg-axis" x1="150" y1="384" x2="426" y2="384"/>
  <g class="dg-c-accent">
    <line class="dg-plot-line" x1="356.1" y1="56" x2="422.3" y2="56"/>
    <line class="dg-plot-line" x1="356.1" y1="52" x2="356.1" y2="60"/>
    <line class="dg-plot-line" x1="422.3" y1="52" x2="422.3" y2="60"/>
    <circle class="dg-point" cx="389.2" cy="56" r="4"/>
  </g>
  <text class="dg-sub dg-text--accent" x="142" y="56" text-anchor="end" dominant-baseline="central">vLLM SR</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="361.6" y1="80" x2="402.1" y2="80"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="361.6" y1="76" x2="361.6" y2="84"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="402.1" y1="76" x2="402.1" y2="84"/>
    <circle class="dg-point" cx="381.8" cy="80" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="80" text-anchor="end" dominant-baseline="central">Nadir (2-tier)</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="352.4" y1="104" x2="396.6" y2="104"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="352.4" y1="100" x2="352.4" y2="108"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="396.6" y1="100" x2="396.6" y2="108"/>
    <circle class="dg-point" cx="374.5" cy="104" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="104" text-anchor="end" dominant-baseline="central">Nadir (3-tier)</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="335.8" y1="128" x2="405.8" y2="128"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="335.8" y1="124" x2="335.8" y2="132"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="405.8" y1="124" x2="405.8" y2="132"/>
    <circle class="dg-point" cx="370.8" cy="128" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="128" text-anchor="end" dominant-baseline="central">OR auto-β (xhigh)</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="332.2" y1="152" x2="402.1" y2="152"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="332.2" y1="148" x2="332.2" y2="156"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="402.1" y1="148" x2="402.1" y2="156"/>
    <circle class="dg-point" cx="367.1" cy="152" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="152" text-anchor="end" dominant-baseline="central">Azure (quality)</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="310.1" y1="176" x2="383.7" y2="176"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="310.1" y1="172" x2="310.1" y2="180"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="383.7" y1="172" x2="383.7" y2="180"/>
    <circle class="dg-point" cx="346.9" cy="176" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="176" text-anchor="end" dominant-baseline="central">OR auto (xhigh)</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="297.2" y1="200" x2="370.8" y2="200"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="297.2" y1="196" x2="297.2" y2="204"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="370.8" y1="196" x2="370.8" y2="204"/>
    <circle class="dg-point" cx="334.0" cy="200" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="200" text-anchor="end" dominant-baseline="central">OR auto (high)</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="291.7" y1="224" x2="372.6" y2="224"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="291.7" y1="220" x2="291.7" y2="228"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="372.6" y1="220" x2="372.6" y2="228"/>
    <circle class="dg-point" cx="332.2" cy="224" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="224" text-anchor="end" dominant-baseline="central">ND (quality)</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="267.8" y1="248" x2="345.0" y2="248"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="267.8" y1="244" x2="267.8" y2="252"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="345.0" y1="244" x2="345.0" y2="252"/>
    <circle class="dg-point" cx="306.4" cy="248" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="248" text-anchor="end" dominant-baseline="central">OR auto (med)</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="219.9" y1="272" x2="311.9" y2="272"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="219.9" y1="268" x2="219.9" y2="276"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="311.9" y1="268" x2="311.9" y2="276"/>
    <circle class="dg-point" cx="265.9" cy="272" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="272" text-anchor="end" dominant-baseline="central">OR auto-β (med)</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="205.2" y1="296" x2="300.9" y2="296"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="205.2" y1="292" x2="205.2" y2="300"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="300.9" y1="292" x2="300.9" y2="300"/>
    <circle class="dg-point" cx="253.0" cy="296" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="296" text-anchor="end" dominant-baseline="central">Azure (balanced)</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="199.7" y1="320" x2="291.7" y2="320"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="199.7" y1="316" x2="199.7" y2="324"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="291.7" y1="316" x2="291.7" y2="324"/>
    <circle class="dg-point" cx="245.7" cy="320" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="320" text-anchor="end" dominant-baseline="central">OR auto-β (high)</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="196.0" y1="344" x2="295.4" y2="344"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="196.0" y1="340" x2="196.0" y2="348"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="295.4" y1="340" x2="295.4" y2="348"/>
    <circle class="dg-point" cx="245.7" cy="344" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="344" text-anchor="end" dominant-baseline="central">ND (cost)</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="162.9" y1="368" x2="265.9" y2="368"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="162.9" y1="364" x2="162.9" y2="372"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="265.9" y1="364" x2="265.9" y2="372"/>
    <circle class="dg-point" cx="214.4" cy="368" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="368" text-anchor="end" dominant-baseline="central">Orca (adaptive)</text>
  <text class="dg-sub" x="186.8" y="400" text-anchor="middle" dominant-baseline="central">−12</text>
  <text class="dg-sub" x="260.4" y="400" text-anchor="middle" dominant-baseline="central">−8</text>
  <text class="dg-sub" x="334.0" y="400" text-anchor="middle" dominant-baseline="central">−4</text>
  <text class="dg-sub" x="407.6" y="400" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-sub" x="288" y="424" text-anchor="middle" dominant-baseline="central">Accuracy vs. matched-cost random (pp)</text>
</svg>
```

Three things to note when reading this chart:

- **Thirteen lie entirely left of 0.** The right end of each interval is below 0, so even allowing for sampling error they are worse than a coin flip. The one closest to 0, vLLM Semantic Router, was configured by the authors with the evaluation set's 8 categories and training data from the same distribution, picking the most accurate model per category on that data. Even with conditions more favorable than the other routers had, it only reached "indistinguishable from random".
- **The baseline is strong because the two models were chosen well.** As noted earlier, Flash and Opus 5 differ little in accuracy and a lot in price, so matched-cost random choice already sits close to the frontier. The authors also reran the comparison using the models each router had access to at the time (for example, a router without Flash was compared with random choice between GPT 5.6 Luna and Sol). The gaps narrowed and five fell within noise, but still none was significantly better.
- **The authors' own router did not win either.** It predicts question difficulty from Qwen3.5-27B's internal representations and only chooses between Flash and Opus 5. At all three price points it was indistinguishable from random (−0.2 to −0.7 points). The authors' conclusion: once the two models are chosen well, little is left for routing to choose, and accuracy is determined almost entirely by the roster, not the router.

The authors sort the commercial routers' shortfall into four patterns:

- **Difficulty blindness**: model choice correlates only weakly with question difficulty.
- **Length reversal**: questions with short answers, usually the easier ones, are the ones sent to the strong model.
- **Semantic matching**: questions from the same source almost all go to the same model regardless of individual difficulty. Order 2 discussed this.
- **Roster suboptimality**: many models off the cost–quality frontier are included, which only adds chances to choose wrong.

The authors argue the first three are rewarded by the standard evaluation itself. When cost is the actual spend, escalating short-answer questions is cheapest; on the hardest questions both models fail, so escalating earns no points. Looking only at the cost–accuracy frontier therefore encourages a router to skip the hardest questions and escalate short-answer ones. One of their proposed fixes is to charge each model's average per-query cost instead of each question's actual spend.

Keep this evaluation's conditions in mind too: all public benchmarks (public benchmarks go stale and may be contaminated by training data; see [CS224N lecture 11](/posts/ai/2026-08-22-cs224n-benchmark-evaluation-en)), English, single turn, each model generated once per question, and not yet peer-reviewed. What it shows is "these routers did not beat a good random baseline on this kind of traffic", not "routing is never useful".

### Run the same questions twice and the results change

[Most of the LLM Routing Gap Is Task Type](https://arxiv.org/abs/2608.23023) (preprint, August 2026) had 14 models answer 294 questions (7 task types × Korean, English and Hindi), and ran the whole matrix twice unchanged at temperature 0 with a fixed seed. Of the 4,116 "model × question" pairs, 5.37% were scored differently between the two runs.

The same study found that, counting only cases correct in both runs, just 29 questions were missed by the best single model but answered correctly by some other model; assigning one fixed model per task type in advance recovered 21 of them. The author acknowledges that every number was fit and scored on the same 294 questions with no held-out test set, so 21/29 is an optimistic upper bound. Taken together, the two numbers mean that a router's claimed small win may be smaller than the noise of a single rerun.

### The vendors say so themselves

OpenRouter's [announcement](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/) of the new Auto on 2026-11-06 says "no router on the market beats the single best frontier model at every point on the cost and quality curve", and the same post advises "If you know the model that works best for your specific work, keep using it". [GitHub](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/), writing about Copilot Fusion, says that on multi-turn conversational tasks no multi-model workflow beat the best single model.

## How large a win counts

The evaluations above all use confidence intervals to decide what is "significant". Your own evaluation has to answer the same question: is the gap between router and baseline real, or would it vanish with another batch of questions or another run? This section covers only why it matters plus one worked example; the full method is in the site's post on [rigorously comparing an agent before and after a change](/posts/ai/2026-06-04-agent-change-rigorous-evaluation-en).

### Why pair

All four arms run on the same questions, so the unit of comparison is "the same question, the difference between two arms". Some questions everyone gets right and some everyone gets wrong; they contribute nothing to the difference. A paired comparison looks only at questions where the two arms disagree, which cancels out the variation caused by how hard each question is.

**Paired bootstrap** is the most direct way to compute it: draw the same number of questions from the evaluation set with replacement (some questions get drawn twice, some not at all), recompute "router − baseline" on that sample, repeat a few thousand times, and take the 2.5th and 97.5th percentiles as the 95% confidence interval. Every resample uses the same questions for all four arms; that is what makes it paired.

### A worked example

Sample 500 questions from the documentation Q&A traffic and run both L and the router:

- Both correct on 410, both wrong on 55.
- Router right and L wrong on 15; L right and router wrong on 20.
- So L gets 430 right (86%), the router 425 (85%), a difference of −1.0 percentage point.

The paired 95% confidence interval is about −3.3 to +1.3 points (normal approximation, i.e. the paired Wald interval Misguided uses; a 10,000-resample paired bootstrap on this data gives −3.4 to +1.4). Treat the two arms as independent samples instead, without pairing, and the interval widens to about ±4.4 points, nearly twice as wide.

### Non-inferiority margin: decide before you run how much you will give up

The interval tells you where the gap probably lies, but "is losing 1 point acceptable" is a separate question. Decide it before running the evaluation and write it down as a number, the **non-inferiority margin**. For example, the team decides: if the router saves 30% or more of the cost, its accuracy may be at most 2 percentage points below L's.

The decision rule looks at the lower end of the interval:

- Lower end above −2: you can claim "no more than 2 points worse than L".
- Lower end below −2: you cannot claim that yet, even though the point estimate is only 1 point down.

The example's lower end is −3.3, so 500 questions are not enough. At the same discordance rate (7% of questions where the two arms disagree), a rough estimate says about 2,700 questions would be needed to narrow the interval until its lower end sits right at −2. That assumes the true difference is exactly −1 point and puts the expected lower end right at −2, so the chance of actually passing is only about half; for 80% confidence you need about 5,500 questions. Setting the margin first and looking at the data second avoids searching, after seeing the results, for a margin that happens to pass.

### Measure the noise first

The 5.37% rerun variation is a reminder that the same model run twice already gives different outcomes on some questions. Before the real comparison, run the "always L" arm twice unchanged (an A/A check) and see how large the difference and its interval are. If the router beats L by about as much as the A/A difference, that is not a win.

## Running example: one week of traffic, four arms, one chart

In order 2 the team built a rules-plus-semantic router, and now has to decide whether to roll it out fully. To keep all four arms on two models, simplify it here to two tiers, S and L: translation goes to S; within documentation Q&A, refund and billing questions go to L and the rest to S. To bring M in as well, have S, M and L all answer every question, use the three-model Zero router as the baseline, and switch the metric to AIQ.

1. **Sample.** Draw questions from the same week of real traffic, a few hundred each for translation and documentation Q&A, de-identify them and freeze them as the evaluation set. Same week, same batch, so that all four arms face the same distribution.
2. **Run all four arms on the same questions.** Have S and L each answer every question once. That gives the fixed-S and fixed-L arms; the router arm takes the result of whichever model it picked, and the S/L random arm is the p-weighted average of the S and L results at matched cost (Misguided's random baseline is also computed in expectation, so there is no need to actually flip coins).
3. **Use one definition of success.** Every answer is judged by the same standard: bilingual reviewers mark translations usable or not, people who know the product mark documentation answers right or wrong, and graders do not know which arm an answer came from. If you use an LLM judge, first measure its agreement with human labels as in order 4.
4. **Look at subgroups.** Besides the overall number, compute everything again by traffic type, by language (Traditional Chinese and English) and by high-risk category (refunds, billing). Non-inferior overall but 5 points down on refunds may well be unacceptable for customer support. Subgroups are small and their intervals wide, so read them for direction and do not decide on a subgroup point estimate.
5. **Write down the decision rule in advance.** For example: the router must be both "no more than 2 points worse than fixed L" and "with an interval lower end above matched-cost random".
6. **Put it all on one chart.** S and L as two points joined by the random baseline, and the router as one point, with confidence intervals on its quality difference from each baseline.

There are three possible outcomes:

- **Router above the random line and within the margin**: it can move on to the online validation covered in order 7.
- **Router indistinguishable from random**: rather than maintaining a set of rules, just split traffic at random in the same proportion, or add M to the evaluation and see whether always using M pays off better. One fewer set of rules is one fewer place to go wrong.
- **Router significantly below random**: it chooses wrong more systematically than a coin flip. Check whether it routes by question source, or escalates short-answer questions.

Coding-agent bug-fix traffic does not belong in this evaluation as is. It is a multi-turn task that edits files; offline replay has to run whole sessions in a sandbox and judge success by tests, and switching models mid-session also costs cache and reasoning state, which is the topic of the next post.

## Self-check

Question: a router's result is "1 point less accurate than always using L, 40% cheaper, and 5% of paired scores change between two reruns". Can you claim it pays off?

Answer: not directly. At least three things are missing:

- **Baseline**: compare with matched-cost two-model random. At 40% savings, compare with S/L random at 60% of L's cost; random choice also saves money, and the router has to sit above that line to show it chooses well.
- **Variability**: 5% of paired scores change between reruns, so a 1-point gap may be within the noise. Compute the paired confidence interval of "router − baseline", and run an A/A rerun first to see how large the noise is.
- **A threshold set in advance**: whether 1 point is acceptable depends on the non-inferiority margin fixed before running. With a 2-point margin, the interval's lower end must be above −2 to make the claim; with a 0.5-point margin, the 1-point point estimate already exceeds it.

Rule: a baseline, the variability, and a threshold set in advance; all three are required.

## Next: moving to multi-turn

All the evidence in this post comes from single-turn settings: one question in, one model answers. Misguided's authors also state in their limitations that they evaluated only single turn, and that applying this kind of routing turn by turn in a multi-turn conversation would be penalized by KV caching, because switching models is not free. [Order 6](/posts/ai/2026-12-19-llm-auto-model-multi-turn-switching-en) takes this up: when an agent re-chooses its model at every turn of a long conversation, what happens to the cache, the reasoning state and tool calls, and when a switch is actually worth it.

## Appendix: a minimal offline evaluation script

The script below turns the four-arm comparison into one command: it reads the questions and both models' results, computes cost and quality for fixed S, fixed L, matched-cost S/L random and a rule router, uses a paired bootstrap for 95% confidence intervals on the differences, and gives a verdict against the non-inferiority margin. It uses only the Python standard library. The script has not been executed; try it on a small file first and check a number or two by hand before relying on it.

**Input format** (JSON Lines, one record per line):

- `queries.jsonl`: `{"qid": "q001", "segment": "docs_qa", "lang": "en", "risk": "high", "text": "I upgraded and then downgraded last month. Why was I charged extra on my invoice?"}`
- `outcomes.jsonl`: `{"qid": "q001", "model": "S", "score": 1, "cost": 0.00042}`

`risk` marks high-risk categories (for example `high` for refunds and billing) and can be omitted. Every question needs exactly one result from S and one from L: `score` is 0/1 or a score between 0 and 1, and `cost` is the actual spend of that call (USD). The routing rule lives in `route()`; replace it with your own.

```python
#!/usr/bin/env python3
"""Minimal offline router evaluation: fixed S, fixed L, matched-cost S/L random, rule router.

Usage: python3 eval_router.py --queries queries.jsonl --outcomes outcomes.jsonl --margin 2
"""
import argparse
import json
import random
from collections import defaultdict


def load_jsonl(path):
    with open(path, encoding="utf-8") as f:
        return [json.loads(line) for line in f if line.strip()]


def route(q):
    """Rule router: return "S" or "L". Replace with your own rules."""
    if q.get("segment") == "translate":
        return "S"
    if any(k in q.get("text", "") for k in ("退款", "帳單", "refund", "invoice")):
        return "L"
    return "S"


def point(items, idx):
    """Average quality and cost of the four arms over question set idx."""
    n = len(idx)

    def avg(arm, k):
        return sum(items[i][arm][k] for i in idx) / n

    q_s, c_s = avg("S", 0), avg("S", 1)
    q_l, c_l = avg("L", 0), avg("L", 1)
    q_r, c_r = avg("R", 0), avg("R", 1)
    # Matched-cost random: choose p so (1-p)*c_s + p*c_l equals the router's mean cost; quality in expectation
    p = (c_r - c_s) / (c_l - c_s) if abs(c_l - c_s) > 1e-12 else 0.0
    p_used = min(max(p, 0.0), 1.0)
    q_rand = (1 - p_used) * q_s + p_used * q_l
    c_rand = (1 - p_used) * c_s + p_used * c_l
    return {"S": (q_s, c_s), "L": (q_l, c_l), "Random": (q_rand, c_rand),
            "Router": (q_r, c_r), "p": p}


def diffs(pt):
    q_r = pt["Router"][0]
    return {"Router − Random": q_r - pt["Random"][0],
            "Router − L": q_r - pt["L"][0],
            "Router − S": q_r - pt["S"][0]}


def paired_bootstrap(items, idx, n_boot, rng):
    """Resample questions with replacement; all four arms share each resample (paired). Returns 95% percentile intervals."""
    samples = defaultdict(list)
    n = len(idx)
    for _ in range(n_boot):
        resample = [idx[rng.randrange(n)] for _ in range(n)]
        for k, v in diffs(point(items, resample)).items():
            samples[k].append(v)
    ci = {}
    for k, v in samples.items():
        v.sort()
        ci[k] = (v[int(0.025 * n_boot)], v[int(0.975 * n_boot) - 1])
    return ci


def report(title, items, idx, n_boot, rng, margin):
    print(f"\n## {title} (n = {len(idx)})")
    if len(idx) < 100:
        print("  Fewer than 100 questions: intervals will be wide, read for direction only")
    pt = point(items, idx)
    p_ok = 0 <= pt["p"] <= 1
    if not p_ok:
        print(f"  Router cost is not between S and L (p = {pt['p']:.2f}); the matched-cost random baseline does not apply")
    for arm in ("S", "L", "Random", "Router"):
        q, c = pt[arm]
        print(f"  {arm:<7} quality {q * 100:5.1f}%   cost ${c * 1000:8.2f} per 1k questions")
    ci = paired_bootstrap(items, idx, n_boot, rng)
    for k, est in diffs(pt).items():
        lo, hi = ci[k]
        print(f"  {k:<16} {est * 100:+5.1f} pts  95% CI [{lo * 100:+5.1f}, {hi * 100:+5.1f}]")
    lo_l = ci["Router − L"][0]
    lo_rand = ci["Router − Random"][0]
    print(f"  No more than {margin} pts worse than L: {'yes' if lo_l > -margin / 100 else 'cannot claim yet'}")
    if p_ok:
        print(f"  Beats matched-cost random: {'yes' if lo_rand > 0 else 'cannot claim yet'}")


def main():
    ap = argparse.ArgumentParser(description="Minimal offline router evaluation")
    ap.add_argument("--queries", required=True)
    ap.add_argument("--outcomes", required=True)
    ap.add_argument("--margin", type=float, default=2.0, help="non-inferiority margin (points), set before running")
    ap.add_argument("--bootstrap", type=int, default=2000)
    ap.add_argument("--seed", type=int, default=0)
    args = ap.parse_args()
    if args.bootstrap < 1:
        ap.error("--bootstrap must be at least 1")

    results = defaultdict(dict)
    for o in load_jsonl(args.outcomes):
        if o["model"] in results[o["qid"]]:
            raise SystemExit(f"{o['qid']} has two {o['model']} results; for an A/A rerun, use two files and run each once")
        results[o["qid"]][o["model"]] = (float(o["score"]), float(o["cost"]))

    items, skipped = [], 0
    for q in load_jsonl(args.queries):
        r = results.get(q["qid"], {})
        if "S" not in r or "L" not in r:
            skipped += 1
            continue
        items.append({"q": q, "S": r["S"], "L": r["L"], "R": r[route(q)]})
    if skipped:
        print(f"Skipped {skipped} questions missing an S or L result (if they skew hard or long, results are biased)")
    if not items:
        raise SystemExit("No questions to evaluate")

    rng = random.Random(args.seed)
    report("All", items, list(range(len(items))), args.bootstrap, rng, args.margin)
    for key in ("segment", "lang", "risk"):
        groups = defaultdict(list)
        for i, it in enumerate(items):
            groups[it["q"].get(key, "?")].append(i)
        for g, idx in sorted(groups.items()):
            report(f"{key} = {g}", items, idx, args.bootstrap, rng, args.margin)


if __name__ == "__main__":
    main()
```

A few design choices:

- **The random arm uses expected values instead of flipping coins.** Each question's random-arm quality is the p-weighted average of the S and L results, which avoids extra sampling noise.
- **p is recomputed on every resample.** Matching cost happens separately on each resampled batch, so the interval includes the uncertainty of the cost matching itself.
- **Each subgroup matches cost on its own.** When computing by traffic type, language or risk category, the random baseline uses that subgroup's own p.
- **Both models must answer every question.** That is what the random baseline and the router's counterfactual results rest on; the cost is a one-time offline expense. With many questions, sample down to a few hundred first and expand later.

## References

- [Wang et al. — Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762) (arXiv 2610.02762 v1, 2026-10-02; preprint; §3–§8, Table 1, Tables 4–6, Appendix A)
- [Lee — Most of the LLM Routing Gap Is Task Type](https://arxiv.org/abs/2608.23023) (arXiv 2608.23023 v2, 2026-08-25; preprint; abstract, §1, §7)
- [Hu et al. — RouterBench: A Benchmark for Multi-LLM Routing System](https://arxiv.org/abs/2403.12031) (arXiv 2403.12031 v2, 2024-03-28; §3, §5)
- [Li et al. — LLMRouterBench: A Massive Benchmark and Unified Framework for LLM Routing](https://arxiv.org/abs/2601.07206) (arXiv 2601.07206 v1, 2026-01-12; §3.4, §4, Appendix B)
- [Ong et al. — RouteLLM: Learning to Route LLMs with Preference Data](https://arxiv.org/abs/2406.18665) (arXiv 2406.18665 v4; §4, Table 1)
- [Huang et al. — RouterEval: A Comprehensive Benchmark for Routing LLMs to Explore Model-level Scaling Up in LLMs](https://arxiv.org/abs/2503.10657) (arXiv 2503.10657 v2; §3, §5)
- [Li — Rethinking Predictive Modeling for LLM Routing: When Simple kNN Beats Complex Learned Routers](https://arxiv.org/abs/2505.12601) (arXiv 2505.12601 v2, 2026-05-14; Table 2)
- [Erol et al. — Cost-of-Pass: An Economic Framework for Evaluating Language Models](https://arxiv.org/abs/2504.13359) (arXiv 2504.13359 v2; §2)
- [Chen et al. — Do NOT Think That Much for 2+3=? On the Overthinking of o1-Like LLMs](https://arxiv.org/abs/2412.21187) (arXiv 2412.21187 v2, 2025-02-01; §2, Table 1)
- [OpenRouter — Introducing the New Auto and Auto Code Routers](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/) (2026-11-06)
- [GitHub Blog — Copilot Fusion: #1 among coding agents, at one-third the cost](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) (2026-12-07; vendor's own account)
- [Python docs — random](https://docs.python.org/3/library/random.html), [argparse](https://docs.python.org/3/library/argparse.html)
- On this site: [Rigorously comparing an agent before and after a change](/posts/ai/2026-06-04-agent-change-rigorous-evaluation-en), [Why benchmarks and LLM evaluation go stale (CS224N lecture 11)](/posts/ai/2026-08-22-cs224n-benchmark-evaluation-en), [Making agents cheap and fast (CS2680 lecture 8)](/posts/ai/2026-10-21-cs2680-lecture-08-cost-latency-harness-en), [Resource-rational agents](/posts/ai/2026-06-04-agent-resource-rational-decisions-en), and this series' [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en), [order 1](/posts/ai/2026-12-14-llm-auto-model-products-en), [order 2](/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing-en), [order 3](/posts/ai/2026-12-16-llm-auto-model-learned-routing-en), [order 4](/posts/ai/2026-12-17-llm-auto-model-cascade-en)
