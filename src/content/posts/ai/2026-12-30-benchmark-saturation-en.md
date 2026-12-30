---
title: "Saturation: When the Exam Gets Too Easy, Why a 1-Point Lead Stops Meaning Anything, and How Benchmarks Retire"
date: 2026-12-30
category: ai
type: deep-dive
tags: [benchmark, llm-evaluation, evaluation, agent-evaluation]
lang: en
tldr: "A benchmark is saturated once top models approach its reachable ceiling and sit within statistical noise of each other—even with zero contamination, a 1-point lead stops telling you which model is stronger. Across 60 major benchmarks, age and item count are the most consistent predictors of saturation; hiding test sets, adding languages, or switching to open-ended formats show no reliable effect once age is controlled, and ARC-AGI-2 climbed from 3% to 95.8% in a year and a half."
description: "Understanding AI Benchmarks, Part 4: distinguishing saturation from stagnation, which design choices actually delay saturation (and why private test sets and open-ended formats do not), why saturation is not automatically bad, and how BHI, Artificial Analysis, and deprecation frameworks judge when to retire a benchmark."
series:
  name: "Understanding AI Benchmarks"
  order: 4
glossary:
  - term: "saturation"
    aliases: ["benchmark saturation"]
    definition: "The state where top models approach a benchmark's reachable ceiling and their score differences fall inside statistical error, eliminating reliable ranking signal."
    context: "Distinct from stagnation: saturation requires both statistical indistinguishability among top models and proximity to the empirical ceiling."
  - term: "stagnation"
    aliases: ["benchmark stagnation"]
    definition: "When leading models cluster within error of each other well below the ceiling, often due to a shared capability wall or flawed grading."
    context: "Calls for auditing the tasks and tests rather than declaring the underlying capability solved."
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-30-benchmark-saturation)

[Part 3](/posts/ai/2026-12-30-benchmark-data-contamination-en) looked at models seeing the exam before test day. Even with zero leakage, public benchmarks still head toward the same destination: everyone scores so high that the numbers stop separating models.

When the [ARC-AGI-2 paper](https://arxiv.org/abs/2505.11831) published semi-private baselines in May 2025, both o3-mini and o3 scored **3.0%**. By November 2026, the top leaderboard score had reached **95.8%**. A benchmark designed to resist frontier models was nearly topped out in under eighteen months.

That failure mode is **saturation**. Once leading models crowd between 95% and 99%, a 0.8-point edge at the top looks like a win on a release table while sitting squarely inside the sampling noise from [Part 2](/posts/ai/2026-12-30-benchmark-score-error-bars-en).

This post covers four questions: how saturation differs from stagnation, which benchmark designs actually delay it, why saturation itself is not always a flaw, and how health indices and deprecation frameworks decide when to retire an exam.

## Saturation is not "above 90%": separate saturation from stagnation

Treating 90% as a universal saturation cutoff fails in both directions. Some benchmarks have 6%–15% label or test errors (Part 7), so their true ceiling sits well below 90%. Conversely, a 5,000-item exam can still separate models cleanly at 92% versus 95%.

A systematic ICML 2026 study ([When AI Benchmarks Plateau, 2026](https://arxiv.org/abs/2602.16763)) defines saturation with two joint conditions: **top models can no longer be reliably distinguished under statistical uncertainty**, and **their scores sit near the benchmark's empirical ceiling**.

When only the first condition holds—top models bunch together, yet well below the ceiling—the authors call it **stagnation**, not saturation. Separating the two matters because the diagnosis points in opposite directions:

```diagram
title: When top scores cluster, check two axes: separation and distance to the ceiling
desc: Four quadrants by top-model separation and proximity to the ceiling: high separation far from ceiling (keep using), high separation near ceiling (prepare to revise), low separation far from ceiling (stagnation, audit items), and low separation near ceiling (saturated, retire).
caption: Illustrative positions based on the ICML 2026 saturation study, BHI v3 (2026-11), and OpenAI (2026-02).
---
<svg viewBox="0 0 640 456">
  <line class="dg-rule" x1="364" y1="40" x2="364" y2="420"/>
  <line class="dg-rule" x1="112" y1="230" x2="616" y2="230"/>

  <path class="dg-axis" d="M112 420V36" marker-end="url(#arrow)"/>
  <path class="dg-axis" d="M112 420H620" marker-end="url(#arrow)"/>

  <text class="dg-small" x="100" y="48" text-anchor="end" dominant-baseline="central">High gap</text>
  <text class="dg-small" x="100" y="408" text-anchor="end" dominant-baseline="central">Low gap</text>
  <text class="dg-small" x="120" y="440" dominant-baseline="central">Far from ceiling</text>
  <text class="dg-small" x="616" y="440" text-anchor="end" dominant-baseline="central">Near ceiling</text>

  <text class="dg-tag dg-text--accent" x="128" y="56" dominant-baseline="central">Prime: keep using</text>
  <text class="dg-tag" x="600" y="56" text-anchor="end" dominant-baseline="central">Near cap: revise</text>
  <text class="dg-tag" x="128" y="404" dominant-baseline="central">Stagnation: audit items</text>
  <text class="dg-tag dg-text--warn" x="600" y="404" text-anchor="end" dominant-baseline="central">Saturated: retire</text>

  <circle class="dg-dot dg-dot--accent" cx="152" cy="112" r="7"/>
  <text class="dg-label dg-text--accent" x="168" y="112" dominant-baseline="central">Humanity's Last Exam</text>
  <circle class="dg-dot" cx="176" cy="172" r="5"/>
  <text class="dg-sub" x="188" y="172" dominant-baseline="central">SimpleQA / BrowseComp</text>

  <circle class="dg-dot" cx="400" cy="112" r="5"/>
  <text class="dg-sub" x="412" y="112" dominant-baseline="central">τ²-bench Telecom</text>
  <circle class="dg-dot" cx="428" cy="172" r="5"/>
  <text class="dg-sub" x="440" y="172" dominant-baseline="central">GPQA Diamond</text>

  <circle class="dg-dot" cx="152" cy="288" r="5"/>
  <text class="dg-sub" x="164" y="288" dominant-baseline="central">LiveBench (~79%)</text>
  <circle class="dg-dot" cx="152" cy="344" r="5"/>
  <text class="dg-sub" x="164" y="344" dominant-baseline="central">SWE-bench Verified</text>

  <circle class="dg-dot" cx="400" cy="288" r="5"/>
  <text class="dg-sub" x="412" y="288" dominant-baseline="central">Math-500 (98–99%)</text>
  <circle class="dg-dot" cx="400" cy="344" r="5"/>
  <text class="dg-sub" x="412" y="344" dominant-baseline="central">MMLU / GSM8K</text>
</svg>
```

Two real examples illustrate the bottom-left quadrant.

The first is **LiveBench** (1,000 items): in the saturation study's case table, the top five models clustered around 79% within a 1.09-point spread, producing a saturation index of 0.99. Rather than calling the underlying tasks solved, the authors read this as model-level stagnation.

The second is **[SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)**: OpenAI reported in February 2026 that the top score rose only from 74.9% to 80.9% over six months. Auditing the 138 tasks that o3 could not reliably solve across 64 runs revealed that at least **59.4%** had overly narrow tests, overly broad tests, or flawed problem statements that rejected functionally correct patches. What looked like a capability plateau was largely a broken ceiling.

## Which designs actually delay saturation?

[When AI Benchmarks Plateau (ICML 2026)](https://arxiv.org/abs/2602.16763) analyzed 60 widely used text benchmarks drawn from 61 model cards and technical reports, testing six common intuitions about saturation resistance with both group comparisons and a joint Bayesian regression.

One caveat must travel with the paper's headline: the abstract notes that 29 of 60 benchmarks—nearly half—reached high or very high saturation ($S_{\text{index}} \ge 0.7$). However, its formula sets effective sample size to $n^{0.5}$, which widens the error bar considerably; in the paper's own sensitivity table, switching back to standard binomial variance ($n^1$) keeps only 18.3% of benchmarks in the same tier. The **relative ordering and predictor comparisons are informative, while the "nearly half" proportion depends heavily on that parameter choice**.

The design comparisons overturn several popular assumptions:

| Common assumption | Empirical result across 60 benchmarks |
|---|---|
| **Larger item counts saturate later** | **Supported.** Alongside age, the most consistent predictor in joint regression; more items shrink error bars and keep small gains resolvable. |
| **Older benchmarks saturate more** | **Supported.** 42.9% saturated under 24 months old vs. 54.5% past 60 months (modest univariately, consistent in joint regression). |
| **Hiding test sets prevents saturation** | **Not supported.** Private and public test sets show no significant difference ("Hiding test data does not appear to prevent saturation once benchmarks are widely adopted"). |
| **Multilingual exams resist saturation** | **Not supported.** Lower raw saturation reflects younger average age (32.9 months vs. 48.9 for English). |
| **Open-ended beats multiple choice** | **Not supported.** Closed (28) and open-ended (31) benchmarks have similar ages and no clear difference in saturation. |
| **Templated generation delays saturation** | **Not supported.** Templated (14) vs. non-templated (46) shows no significant difference (p = 0.10). |
| **Expert curation lasts longer than crowdsourcing** | **Directional, with confounding.** Expert-curated sets (such as ARC-AGI and BIG-Bench Hard) saturate less at comparable ages, though age differs strongly across groups and remains a confounder. |

Why do private test sets and open-ended formats still saturate? Once a benchmark draws industry focus, labs train heavily on the same underlying capability, task structure, and domain data even without touching the held-out items (T4 task-level expansion from Part 3). By contrast, **increasing item count** directly narrows the error bar so real 1–2 point gains remain distinguishable longer.

## Saturation is not automatically bad

It is easy to treat saturation as proof that a benchmark failed. Section 5.4 of the saturation study pushes back: **saturation itself is neutral**.

If a benchmark is valid and measures a clear, useful skill—such as grade-school arithmetic or basic coding syntax—frontier models hitting 98% means the field actually mastered that skill, much as computer vision moved past MNIST once accuracy passed 99%.

The real mistake is confusing two different causes of convergence:

- **The skill is genuinely solved**: the benchmark has done its job as a frontier separator and can stay on as a regression floor, not a race for first place.
- **Measurement resolution is too coarse**: with only dozens of items or coarse binary scoring, models still differ meaningfully, but the exam cannot resolve them.

As the paper writes: "the former signals progress, while the latter calls for revision or expansion."

## Judging whether a benchmark still has signal: health and retirement

Because every public exam has a lifecycle, researchers and independent evaluators now track benchmark health systematically. Three sources cover the quantitative, operational, and governance angles.

### 1. Benchmark Health Index (BHI): a three-axis checkup

Alibaba DAMO Academy's [Benchmark Health Index (BHI v3, November 2026)](https://arxiv.org/abs/2602.11674) extracts 158 benchmarks from 117 model technical reports and scores each along three complementary axes:

- **Discrimination**: whether top models still spread out cleanly.
- **Anti-Saturation**: remaining headroom below the ceiling and recent climb rate.
- **Impact**: capability-weighted adoption across published model reports.

Splitting those three axes exposes benchmarks that everyone still quotes even as their signal fades:

| Benchmark (BHI v3, out of 158) | BHI rank | Diagnosis |
|---|---|---|
| Humanity's Last Exam (HLE) | #1 (0.6846) | Healthy frontier: strong discrimination and headroom |
| SimpleQA / BrowseComp / ARC-AGI-2 | #3–#5 (0.5787–0.5857) | Active frontier (note: ARC-AGI-2 also neared ceiling by Nov 2026) |
| GPQA Diamond | #13 (0.5124) | **High adoption, low headroom**: highest impact (0.8175), anti-saturation only 0.1638 |
| HumanEval | #113 | Some local spread left, very low anti-saturation |
| MMLU | #126 (0.2502) | Still cited, deeply saturated (MMLU-Pro rebounds to 0.3919) |
| GSM8K / HellaSwag / C-Eval | #140 / #142 / #143 | Bottom tier, ready to retire (GSM8K anti-saturation 0.0865) |

*Source: [BHI v3 (2026-11-07), Table 14 & Appendix J](https://arxiv.org/abs/2602.11674). BHI is a relative ecosystem signal without a hard retirement cutoff; a June 2026 snapshot extends coverage to 185 benchmarks.*

GPQA Diamond is the sharpest warning: 74 models report it, giving it the top adoption score in the study, yet its anti-saturation score is down to 0.1638. On the flip side, revising MMLU into MMLU-Pro lifted both discrimination and overall BHI, showing that pruning easy items can buy an aging suite extra life.

### 2. Artificial Analysis: how a live index retires benchmarks

[Artificial Analysis Intelligence Index](https://artificialanalysis.ai/methodology/intelligence-benchmarking) publishes a **Legacy Evaluations** roster showing how benchmarks rotate out in practice:

- **v4.0**: removed MMLU-Pro and LiveCodeBench.
- **v4.2**: removed GPQA Diamond from the composite index (still tracked standalone).
- **v4.3**: removed τ³-Banking.
- **v5.0 (October 2026)**: retired or replaced SciCode, full HLE, older CritPt, and GDPval-AA v2.1, while actively pruning easy items in remaining suites—CritPt v2 Hard Subset dropped the 30 of 70 problems solved on all five attempts by seven frontier models, and AA-Omniscience v1.1 removed both saturated and previously published items.

As the [Progress Index methodology page](https://artificialanalysis.ai/methodology/progress-index) states directly, rotating out saturated benchmarks means **composite scores across index versions cannot be compared directly**, which is why the platform built a separate cross-version IRT scale (Part 19).

### 3. Why nobody retires old benchmarks voluntarily

If everyone knows MMLU and GSM8K are saturated, why do they keep appearing in model announcements?

[Deprecating Benchmarks: Criteria and Framework (2025)](https://arxiv.org/abs/2507.06434) points to incentives: AI labs have little reason to retire exams that make their models look strong, and without external norms the market runs on inertia. The authors outline seven soft retirement criteria—quantitative signals (saturation, contamination, statistical bias) and qualitative failures (high label error, obsolete tasks, broken assumptions, semantic drift)—and argue that every deprecation notice must state clearly **how historical scores should be interpreted after retirement** (how to plan retirement for your own eval is covered in Part 24).

## Three quick checks when top models differ by 1 point

Next time a release table highlights 94.2% versus 93.1%, run these three checks before treating that 1.1-point edge as meaningful:

1. **Check the top-five spread and ceiling**: are the top five models packed within 3 points and within 10 points of 100% (or the known error ceiling)? If so, a 1.1-point lead rarely informs model selection.
2. **Cross-check item count against error**: using [Part 2](/posts/ai/2026-12-30-benchmark-score-error-bars-en), even at 500 items near 94%, a single model's SE is roughly 1.1 points—putting a 1.1-point gap well below a 95% threshold.
3. **See if third-party indices already rotated it out**: check whether the benchmark sits in Artificial Analysis's Legacy list or near the bottom of BHI; if it does, treat it as a sanity floor against regressions and compare models on fresher suites.

## Self-check

"Humanity's Last Exam (HLE) scores have passed 50%—is it saturated?"

Answer: Not yet. Passing 50% does not mean saturation. Check both conditions: whether top models are still statistically distinguishable and where the true ceiling (or noise cap) sits. In the saturation study's case table, HLE has 2,500 items with an 11.4-point spread across the top five models, giving a low saturation index of 0.22, and it ranks #1 out of 158 benchmarks in BHI v3.

Criterion: naming both statistical separation among top models and proximity to the ceiling (or error floor), rather than judging by the 50% number alone, is enough. If passing 50% still sounded close to saturated, revisit the four-quadrant diagram separating prime benchmarks, stagnation, and saturation.

Next, Part 5, [Measuring What You Mean to Measure](/posts/ai/2026-12-30-benchmark-construct-validity-en), examines construct validity: even with no contamination, no saturation, and plenty of items, how do you know a benchmark named "reasoning" is not mostly grading answer formatting?

## References

- [When AI Benchmarks Plateau: A Systematic Study of Benchmark Saturation (ICML 2026)](https://arxiv.org/abs/2602.16763)
- [Benchmark Health Index: A Systematic Framework for Benchmarking the Benchmarks of LLMs (Zhu et al., 2026-11 v3)](https://arxiv.org/abs/2602.11674)
- [Deprecating Benchmarks: Criteria and Framework (San Joaquin et al., 2025)](https://arxiv.org/abs/2507.06434)
- [Artificial Analysis Intelligence Benchmarking Methodology (including Legacy Evaluations)](https://artificialanalysis.ai/methodology/intelligence-benchmarking) and [Progress Index Methodology](https://artificialanalysis.ai/methodology/progress-index)
- [ARC-AGI-2: A New Challenge for Frontier AI Reasoning Systems (Chollet et al., 2025)](https://arxiv.org/abs/2505.11831)
- [Why SWE-bench Verified no longer measures frontier coding capabilities (OpenAI, 2026-02)](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)
- On this site: [Contamination: How Models See the Exam](/posts/ai/2026-12-30-benchmark-data-contamination-en), [How Big Is the Error on a Benchmark Score?](/posts/ai/2026-12-30-benchmark-score-error-bars-en), [Understanding AI Benchmarks overview](/posts/ai/2026-11-24-understanding-benchmarks-overview-en)

## Update Log

- 2026-12-30: Part 5 (Measuring What You Mean to Measure) is published; added link at the end.
