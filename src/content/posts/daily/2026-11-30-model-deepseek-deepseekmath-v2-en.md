---
title: "Model Card: DeepSeekMath-V2"
date: 2026-11-30
category: daily
type: digest
tags: [ai-agent, model-release, daily, deepseek, model-family-deepseekmath]
lang: en
description: "DeepSeek replaces answer-only RL rewards with a verifier trained to catch its own reasoning flaws. The resulting 685B DeepSeekMath-V2 scores 118/120 on Putnam 2024 (beating that year's best human score of 90) and reaches gold-medal level on IMO 2025 and CMO 2024, released open-weight under Apache 2.0."
tldr: "DeepSeekMath-V2: a 685B model built on DeepSeek-V3.2-Exp-Base, trained by using an LLM verifier as the RL reward model so the generator catches and fixes its own proof errors. It scored 118/120 on Putnam 2024 (that year's best human score was 90), solved 5/6 problems on IMO 2025, and 4 plus partial credit on a fifth on CMO 2024 — gold-medal level on both — released open-weight under Apache 2.0 with no official API."
series:
  name: "AI Model Tracker"
  order: 117
glossary:
  - term: "DeepSeekMath"
    def: "DeepSeek's sub-family of models focused on mathematical reasoning and theorem proving (V1 targeted general math competitions; V2 shifts to self-verifiable proof generation)"
  - term: "self-verification"
    def: "Training a model to judge the correctness of its own outputs, then using that judgment as the reinforcement-learning reward signal, instead of rewarding only whether the final answer is correct"
---

> :globe: [中文版](/posts/daily/2026-11-30-model-deepseek-deepseekmath-v2)

## Model Information

| Field | Value |
|---|---|
| Model ID | `deepseek-ai/DeepSeek-Math-V2` (open research weights, not a commercial API model ID) |
| Vendor | DeepSeek |
| Parameters | 685B (MoE, continued training on top of DeepSeek-V3.2-Exp-Base) |
| Context Window | 128K tokens (inherited from DeepSeek-V3.2-Exp-Base; on IMO/CMO-level problems the model accumulates reasoning across multiple rounds of proof refinement rather than using a single longer context) |
| Input price (USD/1M tokens) | No official API (open-weight only, download from HuggingFace/GitHub and self-host) |
| Output price (USD/1M tokens) | Same as above |
| Open source | Yes (Apache 2.0) |
| Release date | 2026-11-27 |
| Official announcement | [DeepSeek-Math-V2 (GitHub)](https://github.com/deepseek-ai/DeepSeek-Math-V2) |
| HuggingFace | [deepseek-ai/DeepSeek-Math-V2](https://huggingface.co/deepseek-ai/DeepSeek-Math-V2) |
| Family | DeepSeekMath (V1 → V2) |

## Highlights

- Scored 118/120 on Putnam 2024 (a university-level math competition), beating that year's best human score of 90; it fully solved 11 of 12 problems and had only a minor error on the twelfth
- Solved 5 of 6 problems on IMO 2025, and 4 problems plus partial credit on a fifth on CMO 2024 (the Chinese Mathematical Olympiad) — gold-medal level on both
- The core method isn't "reward if the final answer is correct": DeepSeek first trains an LLM-based verifier as the RL reward model, then trains the proof generator to find and fix its own logical flaws before finalizing a proof
- The verifier itself keeps improving as the generator gets stronger, using meta-verification (checking the verifier's own flagged issues) to automatically label proofs that were previously too hard to judge, reducing reliance on human annotation

## Benchmark Results

| Benchmark | Score | Baseline | Best competitor |
|---|---|---|---|
| Putnam 2024 | 118/120 (98.3%) | 2024's best human score: 90/120 | No other LLM has publicly reported a comparable score |
| IMO 2025 | 5/6 problems (gold-medal level) | DeepSeekMath V1 never attempted this competition | Google's Gemini Deep Think also solved 5/6 (35/42 points), officially certified gold by IMO judges in 2025 |
| CMO 2024 | 4 problems + partial credit on a fifth (gold-medal level) | Same as above | No other LLM has publicly reported a score |

All figures above are DeepSeek's own self-evaluation against the official grading guidelines — **none of these results were certified by actual IMO, CMO, or Putnam competition judges.** Gemini Deep Think's 5/6, 35/42-point score, by contrast, was graded and certified by real IMO judges within the official 4.5-hour competition time limit in 2025; the two aren't evaluated under the same conditions. The paper also reports that on an internal set of CNML-level problems, DeepSeekMath-V2 outperformed GPT-5-Thinking-High and Gemini 2.5 Pro in one-shot generation, but that comparison is presented only as a chart without exact scores.

## Vs. the Previous Generation and Competitors

Against Google DeepMind's Gemini Deep Think, both solved 5/6 problems on IMO 2025 for gold-medal level, but the method and certification differ: Gemini Deep Think produced its answer in a single pass within the official 4.5-hour competition window, and IMO judges formally certified the result using the same criteria applied to student solutions. DeepSeekMath-V2 instead used an untimed, repeatable high-compute search — generating 64 candidate proofs per problem, pairing each with 64 verification passes, and iterating up to 16 rounds until a proof clears every verification attempt — then had DeepSeek's own experts review the results against the official grading guidelines, not an official competition certification. Both reached a "gold-medal-level score," but the compute budget and certification rigor behind them are very different.

Against ByteDance's Seed-Prover, which also solved 5/6 on IMO 2025, the paper's authors argue the difference is that Seed-Prover added extra components specifically optimized for theorem proving, while DeepSeekMath-V2's strength is that it achieved comparable results without specializing its natural-language reasoning for proof tasks — the gain comes purely from the "verifier-guided generation" training method.

This release continues DeepSeek's usual playbook: fully open-sourcing the 685B weights under Apache 2.0, with no corresponding commercial API or pricing page — a contrast to Gemini Deep Think, which is currently limited to trusted testers and Google AI Ultra subscribers. In effect, DeepSeek is handing a gold-medal-level mathematical reasoning method directly to the community to reproduce and scrutinize.

## What This Means for Agent Development

The transferable idea here isn't the math score — it's "verifier as reward model." Most reasoning models today still shape RL rewards around whether the final answer matches, but many agent tasks (multi-step code changes, financial calculations, contract-clause comparisons) have no single "correct answer" to check against — the only thing you can judge is whether a given step of reasoning or output actually holds up. DeepSeekMath-V2 first trains a verifier that can catch flaws in its own reasoning, then uses that verifier's score as the RL signal for training the generator — and keeps the verifier improving alongside the generator by using meta-verification to automatically label harder cases, instead of letting human annotation fall behind the model's progress.

- If you're building an agent that needs rigorous, multi-step correctness checking (generating and checking formal proofs, financial calculation logic, regulatory clause comparison): this "generator + verifier, scale up verification compute, then feed the results back to train a stronger verifier" pipeline is worth studying — both the weights and the method are open under Apache 2.0
- If you're building a long-running agent that doesn't check in along the way: this is a concrete example of an untimed, repeat-until-verified search strategy (64 candidates × up to 16 refinement rounds), quite different from the usual constraint that an agent "get it right in one pass" — worth considering whether your own use case can trade compute for accuracy the same way
- Not a fit if: this isn't a chat or tool-calling model — it shows no function-calling or tool-use capability; the high-compute search pipeline is expensive and slow, unsuited to real-time or low-latency production use; and there's no official API, so using it means self-hosting 685B parameters yourself

## Today's Takeaway

What's most interesting about DeepSeekMath-V2 isn't how many olympiad problems it solved — it's that the paper tackles a problem that's easy to overlook: as the generator gets stronger, does the verifier keep up? Most "LLM-as-judge" designs assume the judge's quality is fixed, but if the generator improves and the judge doesn't, the judge becomes a ceiling. DeepSeek's fix is to have the verifier label its own previously-hard-to-judge cases to train an even stronger verifier. That's a reminder for anyone using an LLM as a verifier or judge inside an agent pipeline: is your judge improving alongside the model it's evaluating, or is it being left behind?

## References

- [DeepSeek-Math-V2 (official GitHub repository)](https://github.com/deepseek-ai/DeepSeek-Math-V2)
- [deepseek-ai/DeepSeek-Math-V2 (Hugging Face model card)](https://huggingface.co/deepseek-ai/DeepSeek-Math-V2)
- [DeepSeekMath-V2: Towards Self-Verifiable Mathematical Reasoning (arXiv paper)](https://arxiv.org/html/2511.22570)
- [DeepseekMath-V2 is Deepseek's latest attempt to pop the US AI bubble (The Decoder)](https://the-decoder.com/deepseekmath-v2-is-deepseeks-latest-attempt-to-pop-the-us-ai-bubble)
- [Advanced version of Gemini with Deep Think officially achieves gold-medal standard at the International Mathematical Olympiad (Google DeepMind's official blog)](https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad)
