---
title: "Model Card: Mi:dm K 3.0 Pro"
date: 2026-12-01
category: daily
type: digest
tags: [ai-agent, model-release, daily, kt, model-family-midm]
lang: en
description: "KT's Mi:dm K 3.0 Pro runs 120B parameters with only 12B active on a single B200 at $0.20/$0.80 per 1M tokens, but independent testing puts its composite score far behind the DeepSeek V4.1 Flash it's benchmarked against"
tldr: "Mi:dm K 3.0 Pro (KT): a 120B-total/12B-active MoE model KT says runs on one Nvidia B200 GPU and cuts compute by up to 80% versus comparable models, priced at $0.20 input / $0.80 output per 1M tokens with a 262,144-token context window — but Artificial Analysis's independent AA Intelligence Index v5.0.1 score is only 10.6, far below the 32.6 scored by the DeepSeek V4.1 Flash that KT cites as a comparison point."
series:
  name: "AI Model Tracker"
  order: 118
glossary:
  - term: "Mi:dm"
    def: "KT's (Korea Telecom) in-house Korean large language model family, named after the Korean word 믿음 (\"trust\")"
---

> :globe: [中文版](/posts/daily/2026-12-01-model-kt-midm-k-3-0-pro)

## Model Details

| Field | Value |
|---|---|
| Model ID | `kt/midm-k-3.0-pro` |
| Vendor | KT (Korea Telecom) |
| Parameters | 120B total, 12B active (MoE) |
| Context Window | 262,144 tokens |
| Input Price (USD/1M tokens) | $0.20 |
| Output Price (USD/1M tokens) | $0.80 |
| Open Source | No (preview API only, via Token Factory and OpenRouter; KT says a full release and technical report are coming before the end of 2026) |
| Release Date | 2026-11-30 |
| Official Announcement | [KT's statement, reported by Seoul Economic Daily](https://en.sedaily.com/business/2026/11/30/kt-unveils-midm-k-30-pro-cutting-compute-use-by-up-to-80) |
| Family | Mi:dm (믿:음) K series |

## Capability Highlights

- 120B total parameters with only 12B active (MoE); KT says it runs on a single Nvidia B200 and cuts compute use by up to 80% versus comparable models
- Trained with what KT calls "MOPD" (multi-teacher on-policy distillation), which folds the strengths of several teacher models into one, replacing the plain supervised fine-tuning used for the prior generation
- KT claims the model beats an unnamed "comparable" Nvidia model on three categories of Artificial Analysis's AAII v5 index — HLE-Diamond, Terminal-Bench 4.0, and AutomationBench-AA — without naming that model or publishing any scores
- Priced at $0.20/$0.80 per 1M tokens, cheaper than DeepSeek V4.1 Flash's $0.30/$1.20 — roughly two-thirds the blended price

## Benchmark Results

| Benchmark | Mi:dm K 3.0 Pro (independent) | Prior gen: Mi:dm K 2.5 Pro | Competitor reference |
|---|---|---|---|
| AA Intelligence Index v5.0.1 (composite) | 10.6 | 16.4 (older AAII version; difficulty differs, reference only) | DeepSeek V4.1 Flash: 32.6 |
| HLE-Diamond (AA) | 10.6% | 7.7% (Humanity's Last Exam Text-Only, a different sub-benchmark) | — |
| FrontierCode 2.0 (AA, coding) | 2.2% | — | DeepSeek V4.1 Flash (non-reasoning): 28.2% |
| AutomationBench-AA (multi-step tool automation) | 20.3% | — | — |
| GPQA-Diamond (KT claims parity with DeepSeek 4.1 Flash) | No independent score yet | 70.1% | — |

All independent scores above come from Artificial Analysis, aggregated via BenchLeader. KT's own announcement published no concrete scores, only the claim that it "matches or beats comparable models." The AA Intelligence Index used to score Mi:dm K 2.5 Pro was an older, less demanding version, so the two generations' numbers can't be subtracted to read progress or regression.

## Versus the Prior Generation and Competitors

KT's core pitch is parameter efficiency: a 120B-total, 12B-active MoE design small enough to fit on one B200, which KT says matches or beats rivals using one-half to one-sixth of their parameter count. The catch is that this "comparable competitor" is never named and no score is ever published — the one part of the announcement that stays vague throughout.

The gap in independent testing matters more than the narrative. Artificial Analysis's AA Intelligence Index v5.0.1 gives Mi:dm K 3.0 Pro a composite score of just 10.6, while DeepSeek V4.1 Flash — the model KT itself cites as performing "similarly" — scores 32.6 on the same index, nearly three times higher. The coding gap is starker still: 2.2% on FrontierCode 2.0 versus DeepSeek V4.1 Flash's (non-reasoning) 28.2%. The three benchmarks KT highlights as matching DeepSeek 4.1 Flash — HMMT 26, GPQA-Diamond, and IFBench — have no independent scores to check against yet.

Pricing is a genuine advantage: $0.20/$0.80 (blended $0.35) undercuts DeepSeek V4.1 Flash's $0.30/$1.20. Looking back, the prior-generation Mi:dm K 2.5 Pro wasn't weak for a mid-size model — 70.1% on GPQA-Diamond, 76.7% on AIME 2025. Without a matching independent benchmark suite for K 3.0 Pro, there's no clean way to tell whether this generation actually improved — and that gap is the biggest open question in this launch.

## What This Means for Agent Development

If you're building an enterprise agent that needs to comply with Korean data-sovereignty requirements and run inference off a single GPU: the 120B/12B MoE design, paired with KT's Token Factory and Agentic On platforms, is one of the few options that pairs local control with cost control, and it's priced below comparable open models.

If you're building a demanding agentic coding workflow (one that needs Terminal-Bench- or FrontierCode-level performance): the single-digit independent scores say this model can't carry heavy coding-agent work yet. Lean on DeepSeek V4.1 Flash or another model with independently verified high scores in the meantime, and revisit once KT's technical report and more third-party numbers land.

Not a fit: deployments that span languages and regions and that depend on transparent, publicly checkable evaluation — KT's current announcement strategy leans on "matches" rather than published scores, so it's worth waiting for the year-end technical report and more independent results before committing.

## Takeaway

Vendor announcements that claim to "match" or "beat" a rival often cherry-pick a handful of sub-benchmarks, sometimes against an unnamed opponent. Here KT benchmarks against an unnamed "comparable Nvidia model" without publishing a single score, while the one number that is independently checkable — Artificial Analysis's composite index — puts it nearly three times behind the DeepSeek model KT itself invokes for comparison. The word "matches" in a launch announcement isn't evidence on its own; check whether an independent source has actually verified the underlying number before taking it at face value.

## References

- [KT Unveils Mi:dm K 3.0 Pro, Cutting Compute Use by Up to 80% (Seoul Economic Daily)](https://en.sedaily.com/business/2026/11/30/kt-unveils-midm-k-30-pro-cutting-compute-use-by-up-to-80)
- [KT Unveils AI Model 'Mi:dm K 3.0 Pro' ... 'Top-Tier in South Korea' (Financial News)](https://en.fnnews.com/news/202611300908460812)
- [KT Releases Full Version of AI Model Mi:dm K 3.0 Pro (The Elec)](https://www.thelec.net/news/articleView.html?idxno=16006)
- [KT unveils Mi:dm K 3.0 Pro, a 120B-parameter model that runs on one Nvidia B200 (MLQ.ai)](https://mlq.ai/news/kt-unveils-midm-k-30-pro-a-120b-parameter-model-that-runs-on-one-nvidia-b200/)
- [Mi:dm K 3.0 Pro — API Pricing & Providers (OpenRouter)](https://openrouter.ai/kt/midm-k-3.0-pro)
- [Mi:dm K 3.0 Pro benchmarks & pricing (BenchLeader)](https://www.benchleader.com/models/midm-k-3-0-pro)
- [DeepSeek V4.1 Flash 1017 benchmarks (BenchLeader)](https://benchleader.com/models/deepseek-v4-1-flash-1017)
- [Mi:dm K 2.5 Pro Benchmarks, Price & Specs (TrustTheBench)](https://trustthebench.com/models/korea-telecom-mi-dm-k-2-5-pro)
