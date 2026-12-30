---
title: "How Big Is the Error on a Benchmark Score? Standard Error, Paired Comparisons, Small Samples, and Best-Run Bias"
date: 2026-12-30
category: ai
type: deep-dive
tags: [benchmark, llm-evaluation, evaluation, agent-evaluation, statistics]
lang: en
tldr: "A 5-point gap on a 50-item benchmark usually sits inside sampling noise; telling two models 3 percentage points apart with 80% power takes roughly 1,000 items. Judging whether a score gap is real comes down to four checks: item count, whether items are clustered, whether both models were compared paired on the same items, and whether the leaderboard posted the best run."
description: "Understanding AI Benchmarks, Part 2: item-sampling intuition from 50 coin flips, standard error quick-reference, clustered SE, paired comparisons, Wilson and Bayesian intervals for small benchmarks, why reruns and training seeds cannot stand in for item-sampling error, and best-run bias on leaderboards."
series:
  name: "Understanding AI Benchmarks"
  order: 2
glossary:
  - term: "standard error"
    aliases: ["SE"]
    definition: "A measure of how much an average score would move if you drew a fresh batch of items of the same difficulty. More items make it smaller."
    context: "Used here to estimate the sampling noise on a benchmark score and check whether a gap between two models exceeds noise."
  - term: "paired comparison"
    aliases: ["paired differences"]
    definition: "Computing the error on item-by-item score differences between two models on the same set of items, canceling shared item difficulty."
    context: "More precise than drawing separate error bars for each model and checking overlap, often cutting the gap interval in half."
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-30-benchmark-score-error-bars)

Take a fair coin with an exact 50% chance of heads. Flip it 50 times and you do not expect exactly 25 heads every time. Most trials land anywhere between 18 and 32 heads—36% to 64%.

A benchmark score works the same way. [Part 1](/posts/ai/2026-11-24-benchmark-anatomy-en) broke a single task into five components, yet even when all five components are spotless and the model does not change, swapping in a fresh batch of equally hard questions still moves the score.

An Oxford-led review of 445 top-venue benchmark papers found that only 16.0% used statistical testing or uncertainty estimates when comparing models ([Bean et al., 2025](https://arxiv.org/abs/2511.04703)). A 3-point lead on a leaderboard looks crisp, yet nobody may have checked whether 3 points is larger or smaller than random fluctuation.

This post starts from intuition and walks through the four checks that tell you whether a gap holds up: item sampling, clustered items, paired comparisons, and small-sample intervals. It closes with three traps that routinely fool readers—reruns, training seeds, and best-run selection on leaderboards. All formulas sit in collapsible sections so the main text stays focused on decisions.

## Treat the exam as a sample

The questions inside a benchmark are one batch drawn from all the questions you could have asked to test that ability. What you observe is the score on this batch; what you actually care about is the model's underlying capability on this class of tasks.

The gap between the two is item-sampling error. Fewer items mean wider swings from batch to batch, just as 50 coin flips drift farther from 50% than 1,000 flips do.

Statistics measures that swing with the **standard error (SE)**, and a 95% confidence interval sits roughly two standard errors above and below the score (precisely 1.96 × SE). For the full background on sampling distributions and the central limit theorem, see the site's guide [Why Can a Sample Say Something About a Population or Model?](/posts/learning/2026-08-29-im-stat-sampling-clt-en).

Here is a quick-reference table for binary pass/fail items around 50% accuracy (where variance is largest), so you can sanity-check a score the moment you know the item count:

| Items N | Typical scale | Single-model SE (p = 0.5) | 95% CI half-width (±1.96 SE) |
|---|---|---|---|
| 50 | SWE-bench Verified Mini | 7.1 pts | ±13.9 pts |
| 100 | COPA | 5.0 pts | ±9.8 pts |
| 164 | HumanEval | 3.9 pts | ±7.7 pts |
| 500 | [SWE-bench Verified](https://openai.com/index/introducing-swe-bench-verified/) | 2.2 pts | ±4.4 pts |
| 1,000 | Mid-to-large knowledge/reasoning set | 1.6 pts | ±3.1 pts |
| 5,000 | MATH | 0.7 pts | ±1.4 pts |

*Theoretical binomial sampling standard errors in percentage points; swings shrink modestly as accuracy moves toward 0% or 100%.*

The first row makes the problem obvious: on a 50-item exam, a single model's 95% interval is nearly ±14 points wide. In [Adding Error Bars to Evals](https://arxiv.org/abs/2411.00640), Anthropic's Evan Miller worked through a power calculation with illustrative parameters he considers reasonable: telling two models 3 percentage points apart with 80% power at α = 0.05 takes roughly 969 items. His practical takeaway is explicit:

> "suggest that new evals should contain at least 1,000 questions in order to have good signaling ability."

That is why a 3-point lead is a clear signal on a 5,000-item math benchmark, and nowhere near enough on the 89-task [Terminal-Bench 2.0](https://arxiv.org/abs/2601.11868).

<details>
<summary>Formulas: standard error, 95% CI, and sample-size power</summary>

When items are independent with scores $s_1, \dots, s_n$, the central limit theorem (CLT) standard error of the mean is:

$$\text{SE}_{\text{CLT}} = \sqrt{\frac{\text{Var}(s)}{n}}$$

For binary 0/1 scoring with accuracy $p$, this simplifies to:

$$\text{SE} = \sqrt{\frac{p(1 - p)}{n}}$$

In large samples, the 95% confidence interval is approximately $p \pm 1.96 \times \text{SE}$. Miller (2024) notes that applying the binary formula $\sqrt{p(1-p)/n}$ to continuous metrics such as F1 produces overly wide intervals.

To detect a difference $\delta$ at significance level $\alpha$ and power $1-\beta$, Miller (2024, §5) gives:

$$n = \frac{(z_{\alpha/2} + z_\beta)^2 \left(\omega^2 + \frac{\sigma_A^2}{K_A} + \frac{\sigma_B^2}{K_B}\right)}{\delta^2}$$

where $\omega^2$ is the item-level variance of the true difference between models, $\sigma_A^2$ and $\sigma_B^2$ are within-item response variances, and $K_A, K_B$ are the number of resamples per item. Plugging in $\sigma_A^2 = \sigma_B^2 = 0$, $\omega^2 = 1/9$, $\delta = 0.03$, 80% power, and $\alpha = 0.05$ yields about 969 questions.

</details>

## When the error is larger than it looks: clustered items

The table above assumes every question is independent. Many benchmarks break that assumption.

Reading-comprehension sets ask five to ten questions about the same passage. Multilingual benchmarks like MGSM translate the same base problems into several languages. Coding suites sometimes draw multiple issues from the same repository. If a model misreads the passage or lacks one domain concept, the whole group fails together.

When questions move together, the effective sample size is much smaller than the raw question count. You need a **clustered standard error**, which treats each group as the unit of sampling and widens the error bar accordingly.

Miller (2024, Table 3 and Table 4) lists the cluster counts for three benchmarks and compares naive against clustered standard errors on real Anthropic evaluation data:

| Benchmark | Items / clusters | Naive SE | Clustered SE | Multiplier |
|---|---|---|---|---|
| DROP | 9,622 items / 588 passages | 0.44 | 1.34 | 3.05× |
| MGSM | 2,500 items / 250 base problems | 0.86% | 1.62% | 1.88× |
| RACE-H | 3,498 items / 1,045 passages | 0.46% | 0.51% | 1.10× |

*Source: [Miller (2024), Table 3 & Table 4](https://arxiv.org/abs/2411.00640).*

On DROP, the standard error triples. Miller points out that confidence intervals reported for reading-comprehension tasks in the Llama 3 technical report are likely too narrow for this exact reason. When a reading or multilingual benchmark advertises thousands of questions, ask how many distinct passages or base problems sit underneath them before dividing by the total item count.

<details>
<summary>Formula: clustered standard error</summary>

With $n$ items grouped into $C$ clusters, Miller (2024, §2.2 & Appendix A) adds the within-cluster residual covariance to the naive variance:

$$\text{SE}_{\text{clustered}} = \sqrt{\text{SE}_{\text{CLT}}^2 + \frac{1}{n^2}\sum_{c=1}^{C}\sum_{i \neq j \in c}(s_i - \bar{s})(s_j - \bar{s})}$$

When errors within a cluster are positively correlated, the second term is positive and inflates the standard error. In the extreme case where every item in a cluster always passes or fails together, precision is governed by the number of clusters $C$, not the total items $n$.

</details>

## When the error is smaller than it looks: paired comparisons

Now flip the direction: two overlapping error bars on a leaderboard do not automatically mean two models are tied.

The reason is straightforward. Model A and Model B took the **same exam**. If that batch of questions happens to be hard, both drop together; if it happens to be easy, both rise together. Comparing two separate error bars double-counts that shared item difficulty.

The right move is a **paired comparison**: subtract the two models' outcomes question by question (+1 when A passes and B fails, −1 when B passes and A fails, 0 when both match), then compute the standard error of those differences. Questions where both models get the same result cancel out. For the general statistical framing of paired vs. unpaired designs, see [Which Test Fits a Two-Group Mean or Proportion Difference?](/posts/learning/2026-08-29-im-stat-two-sample-comparisons-en).

Miller (2024) calls this a free upgrade ("paired differences represent a 'free' reduction in estimator variance"): when two models' item-level scores have a correlation of 0.5, pairing cuts the variance by a third.

[Epoch AI's November 2026 Bayesian ECI report](https://epoch.ai/publications/eci-bayesian-methodology) illustrates how much sharper this gets in practice. GPT-6 Astra's 90% credible interval is 166.2–172.7 and Claude Opus 5.5's is 165.8–172.0—almost total overlap. Yet the 90% interval for the difference between them is only −0.9 to +2.1, roughly half the width of their individual intervals, giving GPT-6 Astra a 72% probability of being ahead (and 99% against Claude Fable 5.1). As the report puts it:

> "We are often much more certain about the gap between two nearby models than their separate intervals suggest."

In [Measuring all the noises of LLM Evals](https://arxiv.org/abs/2512.21326), Meta FAIR's Sida I. Wang tested all-pairs comparisons across millions of item-level predictions and found a handy rule of thumb: across most accuracy benchmarks, the total paired standard error `SE[A − B]` is close to the single-model Bernoulli standard error $\sqrt{p(1-p)/N}$.

On HumanEval (164 items, around 50% accuracy), he compared the gap required for p < 0.05 across four setups: 11 percentage points unpaired, 8 points unpaired with repeated averaging, 8 points paired, and 2–4 points when pairing is combined with averaging multiple samples. That extra resolution comes entirely from using the item-level overlap.

## Small samples (dozens of items) break ±1.96 SE

Using ±1.96 SE relies on the large-sample approximation of the central limit theorem. The trouble is that many prominent modern benchmarks are small: AIME has 15 problems, SWE-bench Verified Mini has 50, MLE-Bench has 75 competitions, LiveBench averages about 55 items per category, and [Terminal-Bench 2.0](https://arxiv.org/abs/2601.11868) has 89 tasks. Even large benchmarks shrink to dozens of items once you slice them by category.

[Bowyer, Aitchison, and Ivanova (ICML 2025)](https://arxiv.org/abs/2503.01747) ran 80,000 simulated evaluations across true accuracies drawn uniformly from `[0, 1]` to test what happens when you apply CLT intervals to small benchmarks. Three failures stand out:

- **Undercoverage**: even at N = 100 items, nominal 95% CLT intervals only covered the true accuracy 92.5% of the time in their simulations, and got worse at smaller N.
- **Boundary collapse**: if a model gets 20 out of 20 (100%) or 0 out of 20 (0%), $\sqrt{p(1-p)/n}$ gives an SE of 0—a zero-width interval pretending there is no uncertainty. Near 0% or 100%, ±1.96 SE also spills outside `[0, 1]`. The authors observed both failures on 15–20 item LangChain tool-use benchmarks.
- **Clustered CLT also fails at small N**: testing Miller's clustered SE directly, they found that neither simple CLT nor clustered CLT achieves nominal coverage in the small-data regime.

The fix is short. For binary benchmarks with dozens of items, Bowyer et al. recommend **Wilson score intervals** or **Beta-Bernoulli Bayesian intervals**. On 20/20 (100%), CLT prints `[100%, 100%]`, whereas a 95% Wilson interval gives `[83.9%, 100.0%]`, making the remaining uncertainty immediately visible. Both take a single line in SciPy (`binomtest(...).proportion_ci("wilson")` or `beta(1 + S, 1 + N - S).interval(0.95)`). For the prior-to-posterior intuition, see [How Does Bayesian Inference Connect Prior, Data, and Posterior?](/posts/learning/2026-08-29-im-stat-bayesian-inference-en).

Researchers do not fully agree on the exact cutoff: Bowyer et al. warn against CLT below "a few hundred datapoints," though their simulations stop at N = 100; Wang (2025–2026) considers CLT serviceable above N = 100 because the worst errors sit in the tails near 0% and 100%. The working rule is simple: **above a few hundred items with scores between 20% and 80%, CLT is fine for quick estimates; below 100 items or near 0%/100%, switch to Wilson or Bayesian intervals.**

<details>
<summary>Formulas: Wilson score interval and Beta-Bernoulli Bayesian interval</summary>

With $k$ passes out of $n$ items, $\hat{p} = k/n$, and $z = 1.96$ (for 95%), the **Wilson score interval** is:

$$\frac{\hat{p} + \frac{z^2}{2n} \pm z\sqrt{\frac{\hat{p}(1-\hat{p})}{n} + \frac{z^2}{4n^2}}}{1 + \frac{z^2}{n}}$$

It nudges the center slightly toward 0.5, always stays inside $[0, 1]$, and never collapses to zero width when $\hat{p} = 1$.

For a **Beta-Bernoulli Bayesian interval** with a uniform $\text{Beta}(1, 1)$ prior, the posterior is $\text{Beta}(1 + k,\; 1 + n - k)$; taking its 2.5th and 97.5th percentiles yields the 95% credible interval. For small clustered benchmarks, Bowyer et al. (2025) recommend a hierarchical Beta-Binomial model instead.

</details>

## Three kinds of noise people mix up: reruns, temperature, and training seeds

When a report prints a `±` number, ask one more question: which kind of variance did it actually measure?

Evaluation noise comes from at least three distinct sources, and substituting one for another leads to bad calls.

### 1. Rerunning shrinks response randomness, never item-sampling error

Run the same model on the same question twice and sampling randomness can make it pass once and fail once. Both Miller (2024) and Wang (2025–2026) split total variance into two pieces: **prediction noise** (randomness in the model's answer to a fixed item) and **data noise** (which items landed in the test set).

Resampling each question K times and averaging genuinely cuts prediction noise. [Epoch AI's benchmarking hub](https://epoch.ai/benchmarks/about) runs most models 16 times on GPQA Diamond and Mock AIME and 8 times on MATH Level 5 before computing standard errors; Wang (2025–2026) likewise found on MATH500 and SWE-bench Verified training curves that prediction noise is often larger than data noise, so averaging repeated samples sharpens detectable differences substantially.

Two hard boundaries still apply. First, no number of reruns shrinks item-sampling error—only adding questions does. Second, running 100 questions 10 times produces 1,000 attempts, not 1,000 independent questions; dividing by 1,000 artificially shrinks the standard error by more than 3×.

### 2. Setting temperature to 0 does not remove error

A common habit is setting temperature to 0 (greedy decoding) so every rerun produces the exact same number, and treating that repeatability as zero error.

Miller (2024, §3.3) shows that lowering temperature can simply push within-item response variance into between-item variance and even shift the expected score. His recommendation is categorical:

> "In neither case should the sampling temperature be adjusted for the sake of reducing variance in the scores."

Wang (2025–2026) observed the same pattern empirically on CRUXEval: at temperature 0.2 most noise is data noise, at 0.8 most is prediction noise, and the total noise stays similar. Greedy decoding hides variance by giving you the same number every run; it does not eliminate it.

### 3. Training-seed variance is not item-sampling error

Another frequent mistake is treating the standard deviation across a few training seeds of the same architecture as the significance bar for comparing public models.

[Madaan et al. (2024)](https://arxiv.org/abs/2406.10229) trained 10 Llama-2-7B models differing only in initialization seed and compared their seed standard deviation against each benchmark's single-model bootstrap 95% confidence interval width:

| Benchmark | Items | 7B training-seed std | Single-model 95% CI width |
|---|---|---|---|
| COPA | 100 | 2.15 | 8.30 |
| HumanEval | 164 | 1.11 | 3.98 |
| Hellaswag | 10,042 | 0.21 | 0.93 |
| MMLU | 14,042 | 0.57 | 0.72 |

*Source: [Madaan et al. (2024), Table 1](https://arxiv.org/abs/2406.10229) (seed std averaged across 21 checkpoints).*

Seed standard deviation sits well below the item-sampling interval across the board. Wang (2025–2026, Example 5) goes further: measuring variance across reruns or training seeds on a fixed eval omits item-sampling noise altogether and does not correspond to a valid statistical threshold for leaderboard comparisons. Seed variance answers whether a pretraining recipe tweak beats training luck; it does not tell you whether Model A beats Model B on a public benchmark.

The same paper also tested a tempting cost shortcut: shrinking benchmarks to 100 IRT-selected items (tinyBenchmarks). That amplified seed standard deviation by more than 2×—nearly 10× on Hellaswag—and flipped roughly 12% of pairwise rankings across 70 models on ARC-C, a warning against cutting item counts too aggressively to save compute (Part 19 unpacks IRT in detail).

## Leaderboards push noise in one direction: reporting the best run

Everything above is symmetric noise that can push a score up or down. Leaderboard reporting conventions often turn that noise into a **one-sided upward bias**.

Whenever you run a model multiple times—or try several settings—and publish only the highest score, the expected value of the maximum is higher than a single run. That pattern shows up across major leaderboards:

- **[HAL (Kapoor et al., 2025)](https://arxiv.org/abs/2510.11977)**: agent evaluations are expensive enough that the authors note "we were forced to rely on single runs without statistical validation for most evaluations," and for combinations that were run more than once, the appendix leaderboard tables report the best run.
- **[Epoch's ECI](https://epoch.ai/data/eci-documentation/data)**: its preprocessing explicitly aggregates across reasoning-effort levels and inference providers for the same model release by taking the highest score on each benchmark.
- **Private multi-variant testing**: developers can test many checkpoints or configurations privately and publish only the top scorer (Part 9 covers this governance issue on Chatbot Arena).

There is a structural catch too. Wang (2025–2026, Example 4) points out that drawing one independent error bar per model on a table cannot in general represent all pairwise comparisons accurately, because paired variance depends on the specific pair being compared.

Read a leaderboard number as closer to "the best score this model hit under its strongest reported run or setting" than an average day-to-day result. How much the settings themselves can swing one model's score is the topic of Part 6.

## A three-minute check when you see two scores

Next time a release table claims Model A leads Model B by 3 points, walk through this decision flow before taking the lead at face value.

```diagram
title: Two models differ by a few points—does the gap hold up?
desc: Given two benchmark scores and the item count, check in order whether there are fewer than 100 items, whether items are clustered, and whether per-item outcomes are available for a paired comparison.
caption: Always finish by checking whether the reported score is the best of multiple runs.
step: Check item count first: below 100 items, switch from ±1.96 SE to Wilson or Bayesian intervals
step: If item count is larger, check whether items are clustered and use clustered SE if so
step: Check whether per-item scores are available to run a paired comparison
step: With only two aggregate scores, estimate SE ≈ √(p(1−p)/N) and check for best-run bias
---
<svg viewBox="0 0 640 492">
  <path class="dg-line" d="M224 30V52" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line dg-line--warn" d="M348 100H408" marker-end="url(#arrow-warn)" data-step="1"/>
  <path class="dg-line" d="M224 144V176" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M348 224H408" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M224 268V300" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line dg-line--accent" d="M348 348H408" marker-end="url(#arrow-accent)" data-step="3"/>
  <path class="dg-line" d="M224 392V420" marker-end="url(#arrow)" data-step="4"/>

  <circle class="dg-dot" cx="224" cy="24" r="6" data-step="1"/>

  <g data-step="1">
    <path class="dg-box" d="M224 56L348 100L224 144L100 100Z"/>
    <text class="dg-label" x="224" y="90" text-anchor="middle" dominant-baseline="central">Under 100 items?</text>
    <text class="dg-sub" x="224" y="112" text-anchor="middle" dominant-baseline="central">e.g. 50-task agent eval</text>
  </g>

  <g data-step="1">
    <rect class="dg-box dg-box--warn" x="412" y="72" width="212" height="56" rx="6"/>
    <text class="dg-label" x="518" y="90" text-anchor="middle" dominant-baseline="central">Use Wilson / Bayesian</text>
    <text class="dg-sub" x="518" y="112" text-anchor="middle" dominant-baseline="central">5 pts on 50 items is noise</text>
  </g>

  <g data-step="2">
    <path class="dg-box" d="M224 180L348 224L224 268L100 224Z"/>
    <text class="dg-label" x="224" y="214" text-anchor="middle" dominant-baseline="central">Clustered items?</text>
    <text class="dg-sub" x="224" y="236" text-anchor="middle" dominant-baseline="central">Shared passage or text</text>
  </g>

  <g data-step="2">
    <rect class="dg-box" x="412" y="196" width="212" height="56" rx="6"/>
    <text class="dg-label" x="518" y="214" text-anchor="middle" dominant-baseline="central">Use clustered SE</text>
    <text class="dg-sub" x="518" y="236" text-anchor="middle" dominant-baseline="central">Error can grow up to 3×</text>
  </g>

  <g data-step="3">
    <path class="dg-box" d="M224 304L348 348L224 392L100 348Z"/>
    <text class="dg-label" x="224" y="338" text-anchor="middle" dominant-baseline="central">Per-item scores?</text>
    <text class="dg-sub" x="224" y="360" text-anchor="middle" dominant-baseline="central">Same items, 2 models</text>
  </g>

  <g data-step="3">
    <rect class="dg-box dg-box--accent" x="412" y="320" width="212" height="56" rx="6"/>
    <text class="dg-label" x="518" y="338" text-anchor="middle" dominant-baseline="central">Run paired comparison</text>
    <text class="dg-sub" x="518" y="360" text-anchor="middle" dominant-baseline="central">Cancels shared difficulty</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="100" y="424" width="248" height="52" rx="6"/>
    <text class="dg-label" x="224" y="440" text-anchor="middle" dominant-baseline="central">Estimate SE ≈ √(p(1−p)/N)</text>
    <text class="dg-sub" x="224" y="460" text-anchor="middle" dominant-baseline="central">Check for best-run bias too</text>
  </g>

  <text class="dg-edge dg-text--warn" x="378" y="88" text-anchor="middle" dominant-baseline="central" data-step="1">Yes</text>
  <text class="dg-edge" x="234" y="160" text-anchor="start" dominant-baseline="central" data-step="2">No</text>
  <text class="dg-edge" x="378" y="212" text-anchor="middle" dominant-baseline="central" data-step="2">Yes</text>
  <text class="dg-edge" x="234" y="284" text-anchor="start" dominant-baseline="central" data-step="3">No</text>
  <text class="dg-edge" x="378" y="336" text-anchor="middle" dominant-baseline="central" data-step="3">Yes</text>
  <text class="dg-edge" x="234" y="406" text-anchor="start" dominant-baseline="central" data-step="4">No</text>
</svg>
```

You can run three checks tonight on any model release table in front of you:

1. **Find the item count N.** If the table omits it, look up the benchmark page. On a 50-task agent benchmark, treat a 5-point lead as inconclusive on sight.
2. **Rough-estimate the SE.** Plug the approximate score $p$ into $\sqrt{p(1-p)/N}$ (or eyeball the 50 / 100 / 500 / 1,000 table above). If the gap is under 2 × SE and no paired test is given, treat the two models as tied.
3. **Ask about structure and selection.** Check whether questions are grouped by passage or language, whether item-level logs exist for paired comparison, and whether the number is a single run, a multi-run average, or the highest run selected out of several.

If you are turning your own internal eval results into a decision document, see [How Do You Write an ML/AI Evaluation Report That Is More Than a Leaderboard Score?](/posts/learning/2026-08-29-im-stat-ml-ai-evaluation-report-en) for how to pair sample sizes, intervals, and paired comparisons with a ship/no-ship call.

## Self-check

On a 100-item binary benchmark, Model A scores 70% and Model B scores 75%. Is the difference statistically significant?

Answer: No—the 5-point gap sits inside the error bar. At 100 items around 70%–75%, each model's standard error is roughly 4.3 to 4.6 percentage points (about 4.5 points). An unpaired 95% interval half-width exceeds 12 points; even with item-level paired results, Wang's total-noise approximation gives `SE[A − B] ≈ 4.5` points, putting the 95% bar near 9 points—still well above 5.

Criterion: recognizing that the standard error is roughly 4.5 points and that a 5-point gap sits within the noise is enough. If 75% vs. 70% initially felt like a clear win, look back at the N = 50 / 100 / 1,000 table—and note that on a 50-item benchmark, the SE climbs past 6.5 points, making a 5-point gap even less informative.

Next, Part 3, [Contamination: How Models See the Exam](/posts/ai/2026-12-30-benchmark-data-contamination-en), opens the distortions section: even with 10,000 items shrinking statistical error below 1 point, what happens when the model saw the test questions before the exam?

## References

- [Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations (Miller, 2024)](https://arxiv.org/abs/2411.00640)
- [Position: Don't Use the CLT in LLM Evals With Fewer Than a Few Hundred Datapoints (Bowyer, Aitchison, Ivanova, ICML 2025)](https://arxiv.org/abs/2503.01747)
- [Measuring all the noises of LLM Evals (Wang, 2025–2026)](https://arxiv.org/abs/2512.21326)
- [Quantifying Variance in Evaluation Benchmarks (Madaan et al., 2024)](https://arxiv.org/abs/2406.10229)
- [Updating the ECI methodology to use a Bayesian model (Epoch AI, 2026-11)](https://epoch.ai/publications/eci-bayesian-methodology)
- [Epoch AI Benchmarking Hub: About & FAQ](https://epoch.ai/benchmarks/about)
- [Epoch Capabilities Index: data and preprocessing documentation (Epoch AI)](https://epoch.ai/data/eci-documentation/data)
- [Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation (Kapoor et al., 2025)](https://arxiv.org/abs/2510.11977)
- [Measuring what Matters: Construct Validity in Large Language Model Benchmarks (Bean et al., 2025)](https://arxiv.org/abs/2511.04703)
- [Introducing SWE-bench Verified (OpenAI, 2024)](https://openai.com/index/introducing-swe-bench-verified/)
- [Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces (2026)](https://arxiv.org/abs/2601.11868)
- On this site: [Taking a benchmark apart](/posts/ai/2026-11-24-benchmark-anatomy-en), [Contamination: How Models See the Exam](/posts/ai/2026-12-30-benchmark-data-contamination-en), [Why Can a Sample Say Something About a Population or Model?](/posts/learning/2026-08-29-im-stat-sampling-clt-en), [Which Test Fits a Two-Group Mean or Proportion Difference?](/posts/learning/2026-08-29-im-stat-two-sample-comparisons-en), [How Does Bayesian Inference Connect Prior, Data, and Posterior?](/posts/learning/2026-08-29-im-stat-bayesian-inference-en), [How Do You Write an ML/AI Evaluation Report That Is More Than a Leaderboard Score?](/posts/learning/2026-08-29-im-stat-ml-ai-evaluation-report-en)

## Changelog

- 2026-12-30: Added link to Part 3, "Contamination: How Models See the Exam".
