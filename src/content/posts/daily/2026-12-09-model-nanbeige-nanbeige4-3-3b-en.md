---
title: "Model Card | Nanbeige4.3-3B"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, model-release, daily, nanbeige, model-family-nanbeige]
lang: en
description: "Nanbeige used its October 4.3-33B release as a teacher and added an on-policy distillation stage between SFT and RL, pushing a 3B model to 15 on the Artificial Analysis Intelligence Index, the top score among open-weight models under 20B"
tldr: "Nanbeige4.3-3B is an open-weight Looped Transformer with 3B non-embedding parameters (4.17B total), Apache 2.0, 512K context and no official API pricing. Nanbeige's own 41-benchmark suite averages 50.67 versus 39.19 for MiniCPM5-15B-A2.5B; Artificial Analysis scores it 15, the highest for open weights under 20B, though it spends about 44% more tokens per task than its closest rival."
series:
  name: "AI Model Tracker"
  order: 125
glossary:
  - term: "Nanbeige"
    def: "The open model team under Kanzhun, parent of Chinese recruiting platform BOSS Zhipin; its main line is 3B-class Looped Transformer models, plus a 33B flagship released in October to serve as a teacher"
  - term: "On-Policy Distillation"
    def: "Distillation where the student generates its own replies and a teacher model gives token-level alignment signals on them, so the student learns from situations it actually reaches rather than copying the teacher's finished answers"
  - term: "Looped Transformer"
    def: "An architecture that runs the same set of Transformer layers several times to add depth without adding parameters"
---

> :globe: [中文版](/posts/daily/2026-12-09-model-nanbeige-nanbeige4-3-3b)

## Model Info

| Item | Value |
|---|---|
| Model ID | `Nanbeige/Nanbeige4.3-3B` (Hugging Face repo name; no official paid API) |
| Vendor | Nanbeige (a team under Kanzhun, parent of BOSS Zhipin) |
| Parameters | 3B non-embedding, 4.17B total (4,169,800,704 BF16 parameters); a Looped Transformer that runs 22 layers of weights twice |
| Context Window | 524,288 tokens (512K), up from 262,144 tokens in 4.2-3B |
| Input price (USD/1M tokens) | No official API pricing (open weights, self-hosted); not listed on OpenRouter yet |
| Output price (USD/1M tokens) | No official API pricing (same as above) |
| Open source | Yes (Apache-2.0), with official FP8, INT8, INT4, GGUF and Dflash2 variants |
| Release date | 2026-12-09 (Hugging Face repo created 2026-12-08 UTC; Nanbeige and Artificial Analysis announced it on 12-09) |
| Official announcement | [Nanbeige4.3-3B model page (Hugging Face)](https://huggingface.co/Nanbeige/Nanbeige4.3-3B) |
| HuggingFace | [Nanbeige/Nanbeige4.3-3B](https://huggingface.co/Nanbeige/Nanbeige4.3-3B) |
| Family | Nanbeige 4.x (predecessor 4.2-3B, teacher 4.3-33B) |

## Highlights

- Scores 15 on the Artificial Analysis Intelligence Index, the highest among open-weight models under 20B total parameters, ahead of MiniCPM5-15B-A2.5B at 11 (third-party testing)
- Averages 50.67 across Nanbeige's own 41-benchmark suite (YC-Bench is reported in USD and left out of the average); runner-up Spark-X2.6-4B scores 39.25 and MiniCPM5-15B-A2.5B 39.19
- The widest gap is on long-horizon agent tasks: DeepSWE 21.24, Terminal-Bench 4.1 12.15, OfficeQA-Pro v2 25.56, where similar-size rivals mostly sit between 0 and 3.33
- With thinking off (`enable_thinking=False`), it averages 32.96 on 19 office and deep-research benchmarks, still above ≤4B rivals running with thinking on (Spark-X2.6-4B at 31.89)

## Benchmarks

| Benchmark | Score | Predecessor (4.2-3B) | Best competitor |
|---|---|---|---|
| SWE-bench Pro | 67.85 | 46.9 (4.2 used the SWE-agent scaffold; 4.3 does not say, so treat as indicative) | Spark-X2.6-4B 54.30 |
| Toolathlon-verified | 64.80 | Not reported | Ornith 1.5-9B 52.78 |
| AA-LCR (long-context reasoning) | 79.12 | 58.7 | MiniCPM5-15B-A2.5B 72.25 |
| GPQA Diamond | 89.40 | 87.4 | MiniCPM5-15B-A2.5B 86.87 |
| LiveCodeBench v6 | 80.15 | 72.5 | MiniCPM5-15B-A2.5B 88.55 (Nanbeige loses) |
| AA Intelligence Index | 15 | Not found | MiniCPM5-15B-A2.5B 11 (under 20B) |

Apart from the AA Intelligence Index, which Artificial Analysis measured independently, all scores are Nanbeige's own, run in thinking mode with `preserve_thinking=true`. The predecessor column comes from the 4.2-3B model page, and the two releases may not share the same evaluation setup. Terminal-Bench also moved to version 2.1 this time (68.57) while the predecessor only reported 2.0 (44.1), so the two can't be subtracted.

## Versus Predecessor and Competitors

The architecture didn't change: 4.2-3B was already a Looped Transformer. What changed is training. Nanbeige inserted an on-policy distillation (OPD) stage between SFT and RL, with the [Nanbeige4.3-33B](/posts/daily/2026-10-25-model-nanbeige-nanbeige4-3-33b-en) released in October as teacher. To curate data, they cut multi-turn trajectories at every assistant turn, deliberately upweighted turns where the model has to recover from mistakes (tool errors, repetition loops), and kept only those where the teacher does well and the student does poorly. During training the student writes its own reply, the teacher gives token-level reverse-KL signals, and pairwise judging concentrates updates on the student's weakest replies. The clearest gains are on long inputs and long tasks: AA-LCR rose from 58.7 to 79.12, and context doubled from 256K to 512K.

```flow-diagram
{
  "title": "4.3-3B's gains come from one added stage: a 33B teacher guiding it token by token",
  "lang": "en",
  "width": 560,
  "height": 500,
  "nodes": [
    {"id": "base", "label": "Nanbeige4.2-3B\nbase", "x": 180, "y": 50, "w": 170},
    {"id": "sft", "label": "SFT", "x": 180, "y": 150, "w": 170},
    {"id": "opd", "label": "On-Policy\nDistillation", "x": 180, "y": 250, "w": 170, "tone": "accent"},
    {"id": "teacher", "label": "Nanbeige4.3-33B\nteacher", "x": 440, "y": 250, "shape": "chip", "w": 170},
    {"id": "rl", "label": "RL", "x": 180, "y": 350, "w": 170},
    {"id": "out", "label": "Nanbeige4.3-3B", "x": 180, "y": 450, "w": 170}
  ],
  "edges": [
    {"from": "base", "to": "sft", "step": 1},
    {"from": "sft", "to": "opd", "step": 2},
    {"from": "teacher", "to": "opd", "step": 3},
    {"from": "opd", "to": "rl", "step": 4},
    {"from": "rl", "to": "out", "step": 5}
  ],
  "steps": [
    "Start from Nanbeige4.2-3B",
    "Supervised fine-tuning (SFT) first",
    "Nanbeige4.3-33B acts as teacher, giving token-level alignment signals on replies the student generates itself, with data focused on turns where the student tends to get stuck, such as tool errors and repetition loops",
    "The OPD result becomes the starting point for reinforcement learning (RL)",
    "Out comes Nanbeige4.3-3B"
  ]
}
```

Against competitors, Nanbeige4.3-3B wins on agent benchmarks: in the same table it ranks first on Toolathlon, SkillsBench, AutomationBench and BrowseComp, and it ranks first on JobBench, BrowseComp and DRACO under all three harnesses tested (CodeBuddy Code, DeepSeek Harness, Claude Code). It loses on pure reasoning and contest problems: AIME 2026 (95.08 vs 95.20), HMMT, IMO, LiveCodeBench v6 and GDPval all go to MiniCPM5-15B-A2.5B. The larger Qwen4-35B-A3B, which also activates only 3B parameters per token, scores 25 on the AA index and remains clearly ahead.

There's no official API, so cost depends on your hardware. Watch token usage: per Artificial Analysis data summarized by AlexTech, it produces 121,000 tokens per index task on average against 84,000 for MiniCPM5-15B-A2.5B, about 44% more. A small parameter count saves memory, not necessarily time.

## What It Means for Agent Development

The positioning is clear: agents running locally, not chat. Nanbeige recommends temperature 1.0 and up to 65,536 new tokens for agent tasks, `preserve_thinking=True` for multi-turn tool use so earlier reasoning is kept, and XML for tool-call formatting. There are launch commands for vLLM and SGLang, and the official FP8/INT8/INT4/GGUF quantizations and a Dflash2 variant shipped alongside, so laptops and single consumer GPUs both have a path.

- If you're building a local coding agent or personal assistant: this is the first model to try at 4B and under. Nanbeige tested it under CodeBuddy Code, DeepSeek Harness and Claude Code and it ranked first in all three, so switching harnesses is less likely to tank results.
- If you're building latency-sensitive interactive tools (IDE completion, live form helpers): try non-thinking mode first. Its 32.96 average on office and research tasks trails thinking mode's 43.42, but you skip the long reasoning wait.
- Not a fit: workloads that need top scores on contest math or pure coding puzzles (MiniCPM5-15B-A2.5B is stronger), and batch pipelines sensitive to time or tokens per task, where that extra 44% of tokens turns into extra waiting on local hardware. Loading also requires `trust_remote_code=True`, so in controlled deployment environments review `modeling_nanbeige.py` first.

## Today's Takeaway

Long-horizon ability in a small model comes less from adding data and more from choosing which turns to teach: the ones where the student gets stuck and the teacher gets through, such as recovering after a tool error. The October 4.3-33B card described it as a teacher laying groundwork; two months later the payoff shows up, and the distilled 3B is drawing more attention than the 33B itself, taking first place among open-weight models under 20B.

## References

- [Nanbeige/Nanbeige4.3-3B (Hugging Face model page: architecture, OPD, benchmarks, usage)](https://huggingface.co/Nanbeige/Nanbeige4.3-3B)
- [Nanbeige/Nanbeige4.3-3B-GGUF (official quantizations)](https://huggingface.co/Nanbeige/Nanbeige4.3-3B-GGUF)
- [Nanbeige/Nanbeige4.2-3B (predecessor model page and benchmarks)](https://huggingface.co/Nanbeige/Nanbeige4.2-3B)
- [Nanbeige/Nanbeige4.3-33B (teacher model)](https://huggingface.co/Nanbeige/Nanbeige4.3-33B)
- [Artificial Analysis: Nanbeige4.3-3B Intelligence Index page](https://artificialanalysis.ai/models/nanbeige4-3-3b)
- [HuggingNews: Nanbeige4.3-3B Tops AI Intelligence Index for Open-Weight Models Under 20B](https://huggingnews.com/ai/nanbeige43-3b-tops-ai-intelligence-index-for-open-weight-models-under-20-5e31e04a)
- [AlexTech.ai: Nanbeige4.3-3B tops 20B-class open models on AA, but uses more tokens](https://www.alextech.ai/en/news/nanbeige43-3b-tops-20b-class-open-models-on-aa-but-uses-more-tokens)
- [Model Card | Nanbeige4.3-33B (this site, 2026-10-25)](/posts/daily/2026-10-25-model-nanbeige-nanbeige4-3-33b-en)
