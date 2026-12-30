---
title: "Contamination: How Models See the Exam, How Much Scores Inflate, and Why Decontamination Misses"
date: 2026-12-30
category: ai
type: deep-dive
tags: [benchmark, llm-evaluation, evaluation, agent-evaluation]
lang: en
tldr: "Public test items get crawled into training corpora, turning memorization into what looks like better reasoning: 45.8% of C-Eval's validation set appeared near-verbatim online (boosting Yi-6B by 14 points on leaked items), and Scale AI's fresh 1,205-item GSM1k revealed drops of up to 8 points on GSM8K. When a release report claims decontamination, ask what n-gram threshold it used and whether it checked paraphrases and fine-tuning."
description: "Understanding AI Benchmarks, Part 3: the four layers of data contamination (exact, syntactic, semantic, task-level), empirical evidence from GSM1k, C-Eval, and ConStat, and the blind spots of n-gram filtering, canary strings, hidden labels, and dynamic benchmarks."
series:
  name: "Understanding AI Benchmarks"
  order: 3
glossary:
  - term: "data contamination"
    aliases: ["contamination"]
    definition: "When benchmark items, paraphrases, or closely matched task templates enter a model's training or fine-tuning data, letting memorization inflate scores."
    context: "Grouped here into four layers from GEM 2026 (exact, syntactic, semantic, task-level), plus whether only the question or both question and answer leaked."
  - term: "canary string"
    aliases: ["canary"]
    definition: "A unique random string embedded in benchmark files to signal crawlers and training pipelines to filter the dataset out."
    context: "Relies on voluntary filtering by model builders and offers no protection against ignored filters or intentional leakage."
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-30-benchmark-data-contamination)

[Part 2](/posts/ai/2026-12-30-benchmark-score-error-bars-en) focused on statistical noise: add more questions and the error bar shrinks. Yet even a 10,000-item exam with an error bar below one point still misleads you if the model saw the questions before test day.

In February 2026, OpenAI [stopped reporting SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/), partly because frontier models could reproduce problem statements or reference patches from memory. That failure mode is **data contamination**, the hardest structural problem facing public benchmarks.

This post opens the distortions section of the series. It breaks down the four layers of "having seen the exam," walks through three empirical studies that measure score inflation, and examines where standard defenses—n-gram filtering, canary strings, hidden test labels, and dynamic refreshes—each break down.

## "Seeing the exam" is not just verbatim memorization: four layers

Most people picture contamination as an exact test question copied verbatim into pretraining text. In practice, leakage happens at four layers, getting harder to detect as you go deeper.

A GEM 2026 systematic review of 55 contamination-detection studies organizes contamination into four tiers, T1 through T4 ([Nourbakhsh et al., 2026](https://aclanthology.org/2026.gem-main.50.pdf)), alongside a second axis distinguishing input-only exposure (question only) from input-label exposure (question and answer):

```diagram
title: Four layers of data contamination: harder to separate from real skill at the bottom
desc: Top to bottom: T1 exact verbatim overlap, T2 syntactic rewrites, T3 semantic equivalents such as translations, and T4 task-level training on matching formats; n-gram checks target only T1, while T4 cannot be distinguished in theory from generalization.
caption: Taxonomy from GEM 2026 (Nourbakhsh et al.); also varies by input-only vs. input-label exposure.
---
<svg viewBox="0 0 640 316">
  <path class="dg-axis" d="M40 52V264" marker-end="url(#arrow)"/>
  <text class="dg-tag" x="40" y="32" text-anchor="middle" dominant-baseline="central">Easier</text>
  <text class="dg-tag" x="40" y="284" text-anchor="middle" dominant-baseline="central">Harder</text>

  <rect class="dg-box" x="84" y="24" width="532" height="56" rx="6"/>
  <text class="dg-tag" x="104" y="52" dominant-baseline="central">T1</text>
  <text class="dg-label" x="140" y="40" dominant-baseline="central">Exact (verbatim)</text>
  <text class="dg-sub" x="140" y="64" dominant-baseline="central">Verbatim or near-verbatim text in corpus; high detectability, n-gram target</text>

  <rect class="dg-box" x="84" y="88" width="532" height="56" rx="6"/>
  <text class="dg-tag" x="104" y="116" dominant-baseline="central">T2</text>
  <text class="dg-label" x="140" y="104" dominant-baseline="central">Syntactic (rephrased)</text>
  <text class="dg-sub" x="140" y="128" dominant-baseline="central">Paraphrases, shuffled options, synonyms; bypasses string matching</text>

  <rect class="dg-box" x="84" y="152" width="532" height="56" rx="6"/>
  <text class="dg-tag" x="104" y="180" dominant-baseline="central">T3</text>
  <text class="dg-label" x="140" y="168" dominant-baseline="central">Semantic (equivalent meaning)</text>
  <text class="dg-sub" x="140" y="192" dominant-baseline="central">No lexical overlap, e.g. cross-lingual translations; low detectability</text>

  <rect class="dg-box dg-box--accent" x="84" y="216" width="532" height="72" rx="6"/>
  <text class="dg-tag" x="104" y="252" dominant-baseline="central">T4</text>
  <text class="dg-label" x="140" y="234" dominant-baseline="central">Task-level</text>
  <text class="dg-sub" x="140" y="256" dominant-baseline="central">Never saw the exact items, but trained heavily on matching formats</text>
  <text class="dg-sub" x="140" y="276" dominant-baseline="central">Theoretically indistinguishable from legitimate generalization</text>
</svg>
```

In practice, T2 and T4 cause the biggest headaches. Paraphrasing items or shuffling answer choices slips right past string filters. And at T4, a team never has to touch a single test item—it can synthesize huge sets of practice items in the exact style and format of a public benchmark. GEM 2026 (§3.5) puts it plainly:

> "T4 contamination is theoretically indistinguishable from legitimate generalization."

That is why "is this model contaminated?" rarely has a binary answer. A model can genuinely strip T1 verbatim copies and still collect a large boost from T2 or T4.

## How much do scores inflate? Three primary studies

There is no single universal inflation number. Three studies using different measurement strategies paint a much sharper picture than hearsay.

### 1. C-Eval validation set: 45.8% near-verbatim online, +14 points on leaked items

C-Eval's creators deliberately sourced Chinese exam questions from PDFs and mock exams to reduce web-crawl exposure. Yet [Li et al. (EMNLP Findings 2024)](https://aclanthology.org/2024.findings-emnlp.30.pdf) searched Bing for pages indexed in Common Crawl and found **45.8% (616 of 1,346)** of C-Eval's validation set appearing near-verbatim online, including 40.6% with answers attached. The same check flagged 29.1% of the English MMLU test set.

Splitting the benchmark into clean items versus items leaked with answers revealed large gaps on the very same models:

| Model | C-Eval clean subset | Leaked question + answer subset | Gap |
|---|---|---|---|
| Yi-6B | 67.2% | 81.2% | +14.0 pts |
| Qwen-7B | 56.2% | 62.9% | +6.7 pts |
| Baichuan2-7B | 55.1% | 58.9% | +3.8 pts |

*Source: [Li et al. (2024), Table 3](https://aclanthology.org/2024.findings-emnlp.30.pdf) (reported as proportions, rounded to one decimal place). English-centric models in the same table (Llama-2-7B and Mistral-7B) showed no clear gap.*

Yi-6B jumped 14 percentage points on leaked items. Parsing exam PDFs slowed crawling briefly; within a year, web copies had caught up.

### 2. GSM1k: writing a fresh exam from scratch catches drops up to 8 points

The most direct test skips corpus inspection altogether and writes a brand-new, private exam matched in style and difficulty.

In the [GSM1k paper (NeurIPS 2024)](https://arxiv.org/abs/2405.00332), Scale AI paid human writers—using no LLMs—to author **1,205** grade-school math problems matching GSM8K's reasoning steps and answer distribution, at a cost of roughly $180,000. Three checks verified comparability: 19 annotators spotted the new item in a 4-old-plus-1-new lineup only 21.8% of the time (versus 20% chance), humans solved both sets at similar speed, and pre-GSM8K models (GPT-2, GPT-NeoX-20B) scored similarly on both.

In the current NeurIPS 2024 version, several models **dropped by up to 8 percentage points** on GSM1k (the widely quoted 13% came from the earlier v1 preprint and was revised down):

- Drops clustered in specific models and families: Yi-6B-Chat fell from 43.7% to 35.7% (−8.0 points), math-shepherd-mistral-7b-rl from 82.6% to 75.4% (−7.2 points), phi-2 by 6.3 points, and Meta-Llama-3-8B-Instruct by 6.2 points.
- Frontier models showed near-zero drop under the standard prompt: GPT-4o differed by 0.2 points, Claude 3 Opus scored 2.2 points higher on GSM1k, and Mistral Large was essentially flat. The authors suggest that strong enough models generalize even if they have seen GSM8K.
- The Spearman rank correlation between a model's per-character log-likelihood of generating GSM8K test questions and its GSM8K-to-GSM1k drop was **0.36 (p = 0.03)**.

The study also surfaced an important twist: **a score drop is not purely verbatim memorization**. Math-Shepherd-Mistral-7B-RL had one of the largest drops despite low log-likelihood on GSM8K text, likely from synthetic reasoning chains shaped closely around GSM8K; conversely, Llemma contained small amounts of GSM8K in its training data without overfitting. Selecting checkpoints against a public leaderboard or collecting closely matched training data can create the exact same gap as direct leakage.

Note too that GSM1k was later released publicly on Hugging Face ([`ScaleAI/gsm1k`](https://huggingface.co/datasets/ScaleAI/gsm1k), 1,205 rows), so models trained after release no longer come with an uncontaminated guarantee.

### 3. The ConStat case: watch for format confounds behind big numbers

When you compare one public benchmark against another as a reference, format differences can masquerade as memorization.

ETH Zürich's [ConStat (NeurIPS 2024)](https://arxiv.org/abs/2405.16281) calibrates difficulty across 20 reference models to test whether a model overperforms on a benchmark relative to a reference set. In its full results table, InternLM-2-Math-7B on GSM8K versus MathQA shows a point estimate of **39.40% (95% lower bound 27.15%)**.

Quoted out of context, that looks like nearly 40 points of memorized questions. Reading Appendix A.1 and §4.3 changes the picture completely: first, the same model showed **no statistically significant effect** against paraphrased GSM8K items (syntax-specific, p = 71.92%) or fresh synthetic items (sample-specific, p = 64.34%); second, the authors attribute the 39.40% gap mainly to **answer format**—GSM8K allows free-form chain-of-thought steps, whereas MathQA is multiple choice requiring an immediate answer, which penalizes a 7B model tuned for step-by-step math.

Whenever a report announces an eye-catching inflation percentage, check what reference it compared against and which layer of contamination the test actually targets.

## Why "we ran decontamination" is rarely enough

Model cards routinely state that pretraining data underwent n-gram decontamination. Empirical work points to three large gaps in that assurance.

### 1. Common n-gram thresholds miss even verbatim contamination

String matching already misses T2 paraphrases and T3 translations. Meta's [ConTAM study (Singh et al., 2024)](https://arxiv.org/abs/2411.03923) showed that **even for T1 verbatim overlap, standard 8-to-13-gram thresholds are too loose**.

With full access to the Llama 1 and Pile pretraining corpora, they evaluated decontamination metrics by Estimated Performance Gain (EPG: full-benchmark score minus the clean subset score). On PIQA, `n = 8` flagged **67.9%** of items with non-zero contamination, whereas `n = 10` flagged only **33.8%**. Their §6.1 takeaway is blunt:

> "For virtually all benchmarks we considered, smaller n is better and even one occurrence in the pre-training data matters: both using values of n larger than 8 and setting a minimal count higher than one for occurrence in the pre-training corpus leads to false negatives"

On Llama 1 65B, EPG reached roughly 18 points on HumanEval and 25 points on Big Bench Hard, with more than half of items flagged on 8 of 13 benchmarks. Saying "we filtered with 13-grams" can leave more leaked items in than it removes.

### 2. Post-hoc detection is noisy, and fine-tuning is a blind spot

Without access to training corpora, outsiders rely on black-box or gray-box detectors. GEM 2026's review of five detector families highlights three structural limits:

- **Membership inference attacks (MIA)**: at the single-item level, MIA performs near random guessing (ROC-AUC < 0.6), largely because LLMs typically see pretraining text for a single epoch; [Fu et al. (NAACL Findings 2025)](https://aclanthology.org/2025.findings-naacl.291/) reached the same conclusion across 50 papers.
- **Detectors disagree with each other**: [Samuel et al. (COLING 2025)](https://aclanthology.org/2025.coling-main.338/) evaluated five leading detectors across four models and eight datasets and found limited consistency among them.
- **Instruction fine-tuning (IFT) blind spot**: post-training datasets are tiny yet move weights strongly, and across the methods evaluated in GEM 2026, IFT-stage contamination remained largely undetectable without a clean reference benchmark.

As GEM 2026 (§7) puts it: "absence of contamination evidence is not evidence of absence."

### 3. Rewriting old benchmarks rarely fixes the problem

If an exam leaked, why not paraphrase the wording, shuffle the options, or have an LLM rewrite the items?

[Sun et al. (2025)](https://arxiv.org/abs/2503.16402) selected 10 uncontaminated models, injected controlled contamination across five benchmarks, and tested 20 update strategies. They measured two item-level properties: **fidelity** (whether clean models pass and fail the same items before and after rewriting) and **contamination resistance** (whether contaminated models stay unaffected on rewritten items).

The verdict:

> "no existing strategy significantly improves resistance over the vanilla case (i.e., no benchmark update) across all benchmarks, and none effectively balances fidelity and contamination resistance."

Light edits (synonyms, syntax tweaks, prefixes) keep fidelity high but do nothing against contamination. Heavy rewrites (such as MPA or LLM-generated extensions) raise resistance at the cost of fidelity—MPA dropped to 0.686 fidelity on MMLU and sometimes broke the reference answer itself. When scores drop on a rewritten exam, you cannot tell whether you removed contamination or altered what the exam measures.

## What canary strings and hidden labels fail to stop

Alongside post-hoc filtering, benchmark authors often rely on two preventive defenses: embedding a **canary string** or **hiding test labels**. [Chen et al. (EMNLP 2025)](https://aclanthology.org/2025.emnlp-main.511.pdf) lay out the limits of both.

**Canary strings** (popularized by BIG-bench) work strictly on the honor system. If a scraping pipeline omits the filter, or someone copies a problem onto a blog without the string, the safeguard vanishes. And as the survey notes, if a developer wants leaked data to boost scores, a canary string does nothing.

**Hiding test labels** (used by GLUE, SuperGLUE, and C-Eval) keeps official answers out of public files, at three practical costs:

1. **Questions still leak**: input-only contamination or community-written answer keys posted online still expose the exam.
2. **Independent verification suffers**: researchers cannot inspect errors or verify grading locally without going through a central server.
3. **Evaluators fall back to the public validation split**: [Li et al. (2024)](https://aclanthology.org/2024.findings-emnlp.30.pdf) documented this exact side effect on C-Eval—locking test labels pushed third-party harnesses like OpenCompass onto the smaller, public validation split, where 45.8% of items were already online.

## Dynamic benchmarks help, with their own limits

Because static public exams eventually enter training corpora, the strongest preventive direction is **dynamic or rolling benchmarks**, exemplified by [LiveBench (White et al., ICLR 2025)](https://arxiv.org/abs/2406.19314).

LiveBench draws questions from recent competitions, news, and papers, restricts itself to objectively gradable answers to avoid LLM-judge bias, aims to rotate roughly 1/6 of questions per refresh (a full cycle every ~6 months), keeps new questions private for a month, and updates generator scripts each release.

Even with that engineering, real-world maintenance hit three walls:

- **Contamination still crept in**: LiveBench's v2 paper (April 2025) renamed itself from *Contamination-Free* to *Contamination-Limited*. Its official [changelog](https://github.com/LiveBench/LiveBench/blob/main/changelog.md) noted on 2025-04-02 that older coding questions "were likely heavily contaminated for newer models," and a November 2025 overhaul again cited both saturation and contamination.
- **Monthly cadence is hard to sustain**: math-competition sources refresh only once a year, and the actual gap between the 2024-11-25 and 2025-04-02 releases stretched past four months.
- **Complexity drift and opacity**: [Chen et al. (EMNLP 2025)](https://aclanthology.org/2025.emnlp-main.511.pdf) highlight *Stability of Complexity*—if new versions are harder, a lower score confuses difficulty with removed contamination. Meanwhile, [LiveBench 2.0](https://livebench.ai/) (launched October 2026 for long-horizon agent tasks) does not publish its items, refresh schedule, or who grades its open-ended research rubrics, trading away external reproducibility for secrecy.

Dynamic benchmarks do not eliminate contamination; they turn it from a one-time design task into ongoing operations. How to plan rotation, private holdouts, and retirement for your own eval is covered in Part 24.

## Four questions to ask when a report claims "decontaminated"

Drawing on GEM 2026's Contamination Transparency Card, run these four checks tonight on any model release report:

1. **What n-gram length and minimum count were used?** Claiming "n-gram decontamination" without reporting parameters—or using `n > 8` or ignoring single occurrences—leaves wide false negatives.
2. **Did it cover paraphrases (T2) and fine-tuning (IFT)?** Most disclosures check only verbatim overlap in pretraining corpora and say nothing about post-training or synthetic data.
3. **Which split was actually evaluated?** When test labels are private, verify the leaderboard number is not coming from a public validation split.
4. **Is there a fresh or post-cutoff comparison?** Compare scores on older public benchmarks against tasks released after the model's training cutoff; a wide drop is a warning sign before assuming general capability.

## Self-check

"If a benchmark keeps its test labels private, is it safe from contamination?"

Answer: No. First, the test questions themselves can still leak into training corpora (or get solved and posted online by others). Second, hiding test labels often drives third-party platforms and practitioners to evaluate on the public validation split instead—as happened with C-Eval, where 45.8% of validation items appeared near-verbatim online.

Criterion: answering "no" and naming either question leakage or fallback to the public validation split is enough. If hiding answers initially sounded foolproof, revisit the C-Eval and hidden-labels section above.

Next, Part 4, [Saturation: When the Exam Gets Too Easy](/posts/ai/2026-12-30-benchmark-saturation-en), examines a second way scores stop working: even with zero contamination and tiny error bars, why does a benchmark lose its signal once frontier models all clear 90%?

## References

- [Are LLM Benchmarks Already Contaminated? A Systematic Review of Contamination Detection Methods (Nourbakhsh et al., GEM 2026)](https://aclanthology.org/2026.gem-main.50.pdf)
- [Benchmarking Large Language Models Under Data Contamination: A Survey from Static to Dynamic Evaluation (Chen et al., EMNLP 2025)](https://aclanthology.org/2025.emnlp-main.511.pdf)
- [A Careful Examination of Large Language Model Performance on Grade School Arithmetic (GSM1k, NeurIPS 2024)](https://arxiv.org/abs/2405.00332) and dataset [`ScaleAI/gsm1k`](https://huggingface.co/datasets/ScaleAI/gsm1k)
- [An Open-Source Data Contamination Report for Large Language Models (Li et al., EMNLP Findings 2024)](https://aclanthology.org/2024.findings-emnlp.30.pdf)
- [ConStat: Performance-Based Contamination Detection in Large Language Models (Dekoninck, Müller, Vechev, NeurIPS 2024)](https://arxiv.org/abs/2405.16281)
- [Evaluation data contamination in LLMs: how do we measure it and (when) does it matter? (ConTAM, Singh et al., 2024)](https://arxiv.org/abs/2411.03923)
- [The Emperor's New Clothes in Benchmarking? A Rigorous Examination of Mitigation Strategies for LLM Benchmark Data Contamination (Sun et al., 2025)](https://arxiv.org/abs/2503.16402)
- [LiveBench: A Challenging, Contamination-Limited LLM Benchmark (White et al., ICLR 2025)](https://arxiv.org/abs/2406.19314), [LiveBench official changelog](https://github.com/LiveBench/LiveBench/blob/main/changelog.md), and [LiveBench 2.0 site](https://livebench.ai/)
- [Why SWE-bench Verified no longer measures frontier coding capabilities (OpenAI, 2026-02)](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)
- [Towards Detecting Data Contamination in LLMs (Samuel et al., COLING 2025)](https://aclanthology.org/2025.coling-main.338/) and [Membership Inference Attacks on LLMs (Fu et al., NAACL Findings 2025)](https://aclanthology.org/2025.findings-naacl.291/)
- On this site: [How Big Is the Error on a Benchmark Score?](/posts/ai/2026-12-30-benchmark-score-error-bars-en), [Saturation: When the Exam Gets Too Easy](/posts/ai/2026-12-30-benchmark-saturation-en), [Taking a benchmark apart](/posts/ai/2026-11-24-benchmark-anatomy-en), [Understanding AI Benchmarks overview](/posts/ai/2026-11-24-understanding-benchmarks-overview-en)

## Changelog

- 2026-12-30: Added link to Part 4, "Saturation: When the Exam Gets Too Easy".
