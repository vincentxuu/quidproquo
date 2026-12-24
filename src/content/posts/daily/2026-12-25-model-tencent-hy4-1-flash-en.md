---
title: "Model Card: Tencent Hy4.1 flash"
date: 2026-12-25
category: daily
type: digest
tags: [ai-agent, model-release, daily, tencent, model-family-hunyuan]
lang: en
description: "Tencent Hunyuan open-sources Hy4.1 flash — same architecture and price, but post-training lifts OSWorld 2.1 computer-use success from 68.1% to 74.9% and improves document, slide and frontend tasks"
tldr: "Hy4.1 flash (tencent/Hy4.1-flash) was open-sourced on 2026-12-24: 220B total parameters (including 63.5B Engram), about 12B active, 1M context, priced the same as Hy4 flash (API: 0.5 RMB input / 2 RMB output per 1M tokens). Tencent attributes the gains to scaled-up post-training, with OSWorld 2.1 success at 74.9%, 6.8 points above Hy4 flash; the figure is self-reported."
series:
  name: "AI Model Tracker"
  order: 149
glossary:
  - term: "OSWorld"
    def: "A benchmark measuring how often an agent completes tasks in a real desktop environment (browsing, filling forms, organizing files)"
---

> :globe: [中文版](/posts/daily/2026-12-25-model-tencent-hy4-1-flash)

## Model Info

| Item | Value |
|---|---|
| Model ID | `tencent/Hy4.1-flash` (plus the `tencent/Hy4.1-flash-INT4` quantized variant; vLLM served name `hy4.1-flash`) |
| Vendor | Tencent (Hunyuan / Hy team) |
| Parameters | 220B total (including 63.5B Engram lookup parameters), about 12B active per token (11.3B text + 0.43B vision) |
| Context Window | 1,048,576 tokens (1M) |
| Input price | 0.5 RMB / 1M tokens (officially the same as Hy4 flash, which was announced at $0.070 in English) |
| Output price | 2 RMB / 1M tokens (cache hit 0.02 RMB / 1M tokens) |
| Open source | Yes (Tencent Hy License, custom terms) |
| Release date | 2026-12-24 (the HF repo was created on 2026-12-22) |
| Official announcement | [Tencent-Hunyuan/Hy4.1-flash (GitHub)](https://github.com/Tencent-Hunyuan/Hy4.1-flash) |
| HuggingFace | [tencent/Hy4.1-flash](https://huggingface.co/tencent/Hy4.1-flash) |
| Family | Tencent Hunyuan Hy series (a post-training upgrade of Hy4 flash; see the 2026-11-19 Hy4 flash model card) |

Note: no USD price is published for Hy4.1 flash, so only the RMB price is listed and no conversion is made.

## Highlights

- **Same architecture, more post-training**: it keeps Hy4 flash's hybrid attention (sparse and SWA interleaved 1:3), LatentMoE (16 of 512 experts) and Engram; Tencent credits scaled-up post-training and puts the WorkBuddy Harness into the reinforcement-learning loop
- **Computer use**: 74.9% task success on OSWorld 2.1 versus 68.1% for Hy4 flash (+6.8 points); Tencent also admits multi-app coordination and specialized professional workflows still need work
- **Everyday knowledge work and frontend**: Tencent says editing slides, documents and spreadsheets is clearly stronger than Hy4 flash, and some frontend areas (SVG, 2D animation, Code2Img, visual design) beat flagship Hy4; these come only as charts, not number tables
- **Built-in DFly2.1 speculative decoding**: a 5-layer, 0.85B-parameter drafter shares the main model's KV cache and sparse indices, so each draft token attends to at most 2,048 keys and cost does not grow with context

## Benchmarks

| Benchmark | Hy4.1 flash | Hy4 flash | Competitor |
|---|---|---|---|
| OSWorld 2.1 (success rate, instruct) | 74.9% | 68.1% | — |
| MMLU (5-shot, Base) | 88.7 | Hy4 Base 91.6 | DeepSeek-V4-flash-Base 89.7 |
| MMLU-Pro (5-shot, Base) | 71.1 | Hy4 Base 73.9 | DeepSeek-V4-flash-Base 68.6 |
| SuperGPQA (5-shot, Base) | 57.8 | Hy4 Base 62.7 | DeepSeek-V4-flash-Base 52.5 |

:warning: All numbers are Tencent self-reported with no independent reproduction yet. The Base rows compare pretrained models, not the instruct Hy4.1 flash, and Tencent notes that because the base model saw lots of synthetic instruction data in mid-training, it sometimes ignores the expected answer format in few-shot evaluation, which can depress scores. The Hy4 column in those rows is flagship Hy4 Base, not Hy4 flash; the README has no Hy4 flash Base scores.

## Versus Predecessor and Competitors

Against Hy4 flash, the gain is concentrated in practical agent work: OSWorld 2.1 is 6.8 points higher. Self-reported public-beta feedback says it is about 25% faster with over 30% fewer total tokens, and media reports cite roughly 23% less average time and about 83% lower per-task cost than DeepSeek V4.1 Flash (1214 version). The Tencent developer-community article itself notes these comparisons use different baselines and task sets, so they should not be treated as fixed gains.

Against its own flagship Hy4, base knowledge scores trail (MMLU 88.7 vs 91.6, SimpleQA 37.5 vs 57.2), so it remains an "everyday work" model, not an intelligence ceiling. The SimpleQA gap is the largest, suggesting factual recall is the weak spot of this small-model line.

Pricing did not move: Tencent says Hy4.1 flash costs the same as Hy4 flash and flagship Hy4 pricing is unchanged. In other words the upgrade is free, and WorkBuddy is also free to use until 2027-01-31. A licensing note: organizations with over US$50M annual revenue or over 100M monthly active users need separate authorization to offer the model via API or similar services.

## Implications for Agent Development

The point of this card is the same-price upgrade: architecture and price are unchanged, yet post-training alone noticeably lifts computer-use success. Putting the production harness (WorkBuddy) into the RL loop is worth noting: the model is tuned for a specific tool interface, so the gain may shrink with your own tool format.

- If you build computer-use, form or web automation agents: retest Hy4.1 flash on your own tasks; 74.9% on OSWorld 2.1 is a vendor number, not your workload
- If you already run Hy4 flash: the upgrade path is nearly free, but run your regression suite first, since Tencent published success rates and no failure-mode breakdown
- Not a fit: tasks needing strong factual recall (SimpleQA is only 37.5), or environments that must load it from a stable transformers release, since the README says support is not yet merged and a specific PR build is required

## Takeaway

I assumed a new model generation implies an architecture or price change. Here neither moved: only post-training was added, and the name gained just a ".1". Whether an update is worth adopting depends less on whether the spec sheet changed and more on which task types were put into the post-training loop.

## References

- [tencent/Hy4.1-flash · Hugging Face (model card, architecture, base benchmarks, OSWorld 2.1)](https://huggingface.co/tencent/Hy4.1-flash)
- [Tencent-Hunyuan/Hy4.1-flash · GitHub (official notes: same price, post-training upgrade)](https://github.com/Tencent-Hunyuan/Hy4.1-flash)
- [Tencent WorkBuddy launches Hy4.1 flash, free until 2027-01-31 (Tencent Cloud Developer Community: pricing, beta feedback, licensing)](https://cloud.tencent.com/developer/article/2820324)
- [Model Card: Tencent Hy4 flash (previous card, with USD pricing)](/posts/daily/2026-11-19-model-tencent-hy4-flash-en)
