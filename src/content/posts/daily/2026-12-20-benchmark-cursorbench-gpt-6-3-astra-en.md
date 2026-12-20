---
title: "Benchmark Shift | CursorBench 4.1: GPT-6.3 Astra Max Takes #1 at 67.7%, Dethroning Gemini 4 Neon"
date: 2026-12-20
category: daily
type: digest
tags: [ai-agent, benchmark, daily, openai, cursorbench]
lang: en
description: "Cursor's official CursorBench 4.1 leaderboard has a new #1: GPT-6.3 Astra Max tops the board at 67.7%, edging past Gemini 4 Neon Extra High (65.4%) while spending 58% fewer tokens per task."
tldr: "Cursor's official CursorBench 4.1 leaderboard expanded to 95 rows, and OpenAI's GPT-6.3 Astra Max took #1 at 67.7%, ahead of Gemini 4 Neon Extra High (65.4%), at $11.36 and 57,249 tokens per task (less than half of Neon's token usage). Agent Arena Index's top 5 order is unchanged, though Arena revised its Tool Use Index on Dec 17 and added Gemini 4 Helium xHigh at #9 on Dec 18."
series:
  name: "AI Benchmark Watch"
  order: 16
---

> :globe: [中文版](/posts/daily/2026-12-20-benchmark-cursorbench-gpt-6-3-astra)

## Summary

Cursor's official [CursorBench 4.1](https://cursor.com/cursorbench) leaderboard has a new leader: OpenAI's **GPT-6.3 Astra Max** (launched December 11) hit **67.7%**, moving 2.3 percentage points ahead of previous leader **Gemini 4 Neon Extra High** (65.4%). The board also expanded from 53 rows in late November to 95 rows, adding Google's newly released Gemini 4 Helium (57.4% at Extra High, #17 overall). Within ten days, GPT-6.3 Astra has topped Code Arena WebDev, debuted at #2 on Agent Arena Index, and now claimed #1 on real-world IDE editing tasks in CursorBench 4.1.

## Ranking Changes

### CursorBench 4.1 (Official Board, Top 5 Rows) — 2026-12-20

| Rank | Model / Effort | Score | Avg Cost / Task | Tokens / Task | Steps / Task | Prior Snapshot | Change |
|---|---|---|---|---|---|---|---|
| 1 | GPT-6.3 Astra Max | 67.7% | $11.36 | 57,249 | 86 | Unlisted | NEW |
| 2 | Gemini 4 Neon Extra High | 65.4% | $10.67 | 136,273 | 73 | 1 (65.4%) | ↓1 |
| 3 | GPT-6.2 Astra Max | 65.2% | $8.12 | 44,536 | 80 | 2 (65.2%) | ↓1 |
| 4 | GPT-6.3 Astra Extra High | 64.4% | $6.49 | 22,159 | 60 | Unlisted | NEW |
| 5 | Gemini 4 Neon High | 63.7% | $6.54 | 88,596 | 56 | Outside top 5 | — |

Source: [CursorBench 4.1 official leaderboard](https://cursor.com/cursorbench) · Snapshot date: 2026-12-20 (cross-checked against [AI Bench Index](https://aibenchindex.com/leaderboards) and [BenchLeader](https://www.benchleader.com/benchmarks/cursorbench), which dates the result to 2026-12-11). Deduplicated to one best configuration per model, ranks #3–5 are GPT-6.2 Astra Max (65.2%), Gemini 4 Carbon High (61.5%), and Gemini 4 Hydrogen Extra High (61.4%). Claude Fable 5.2 Max (61.3%) drops to row #11 overall (#6 per model), at an average $48.11, 541,003 tokens, and 295 steps per task.

```diagram
title: GPT-6.3 Astra pushes out the CursorBench 4.1 cost-accuracy frontier
desc: Scatter plot of average cost per task versus score across twelve representative CursorBench 4.1 configurations. GPT-6.3 Astra Max leads at 67.7% for $11.36, while Extra High reaches 64.4% for $6.49.
caption: Source: cursor.com/cursorbench (fetched 2026-12-20). Y-axis starts at 50% (not 0%); X-axis spans $0–$12. Claude Fable 5.2 Max (61.3%, $48.11) sits far off the right edge. Mapping: x = 80 + (cost / 12) × 520; y = 320 − ((score − 50) / 20) × 280.
---
<svg viewBox="0 0 640 420">
  <line class="dg-grid" x1="80" y1="250" x2="600" y2="250"/>
  <line class="dg-grid" x1="80" y1="180" x2="600" y2="180"/>
  <line class="dg-grid" x1="80" y1="110" x2="600" y2="110"/>
  <line class="dg-grid" x1="80" y1="40" x2="600" y2="40"/>
  <path class="dg-axis" d="M80 40V320H600"/>
  <text class="dg-small" x="70" y="320" text-anchor="end" dominant-baseline="central">50%</text>
  <text class="dg-small" x="70" y="250" text-anchor="end" dominant-baseline="central">55%</text>
  <text class="dg-small" x="70" y="180" text-anchor="end" dominant-baseline="central">60%</text>
  <text class="dg-small" x="70" y="110" text-anchor="end" dominant-baseline="central">65%</text>
  <text class="dg-small" x="70" y="40" text-anchor="end" dominant-baseline="central">70%</text>
  <text class="dg-small" x="80" y="336" text-anchor="middle" dominant-baseline="central">$0</text>
  <text class="dg-small" x="210" y="336" text-anchor="middle" dominant-baseline="central">$3</text>
  <text class="dg-small" x="340" y="336" text-anchor="middle" dominant-baseline="central">$6</text>
  <text class="dg-small" x="470" y="336" text-anchor="middle" dominant-baseline="central">$9</text>
  <text class="dg-small" x="600" y="336" text-anchor="middle" dominant-baseline="central">$12</text>
  <text class="dg-sub" x="80" y="20" dominant-baseline="central">CursorBench 4.1 Score (%)</text>
  <text class="dg-sub" x="600" y="358" text-anchor="end" dominant-baseline="central">Avg Cost per Task (USD)</text>
  <circle class="dg-point dg-c-muted" cx="542.4" cy="104.4" r="5"/>
  <circle class="dg-point dg-c-muted" cx="431.9" cy="107.2" r="5"/>
  <circle class="dg-point dg-c-muted" cx="363.4" cy="128.2" r="5"/>
  <circle class="dg-point dg-c-muted" cx="449.2" cy="159" r="5"/>
  <circle class="dg-point dg-c-muted" cx="430.6" cy="160.4" r="5"/>
  <circle class="dg-point dg-c-muted" cx="594.8" cy="206.6" r="5"/>
  <circle class="dg-point dg-c-muted" cx="167.1" cy="216.4" r="5"/>
  <circle class="dg-point dg-c-muted" cx="152.4" cy="217.8" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-ink" cx="160.6" cy="229" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-ink" cx="265" cy="150.6" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-ink" cx="361.2" cy="118.4" r="5"/>
  <circle class="dg-point dg-c-accent" cx="572.3" cy="72.2" r="6"/>
  <text class="dg-label dg-text--accent" x="558" y="64" text-anchor="end" dominant-baseline="central">GPT-6.3 Astra Max (67.7%)</text>
  <text class="dg-small" x="530" y="104" text-anchor="end" dominant-baseline="central">Neon xHigh</text>
  <text class="dg-small" x="424" y="92" text-anchor="end" dominant-baseline="central">6.2 Astra Max</text>
  <text class="dg-small" x="348" y="114" text-anchor="end" dominant-baseline="central">6.3 Astra xHigh</text>
  <text class="dg-small" x="582" y="218" text-anchor="end" dominant-baseline="central">Opus 5.5 Max</text>
  <text class="dg-small" x="178" y="212" text-anchor="start" dominant-baseline="central">Helium xHigh</text>
  <line class="dg-rule" x1="20" y1="372" x2="620" y2="372"/>
  <text class="dg-tag" x="20" y="396" dominant-baseline="central">LEGEND</text>
  <circle class="dg-point dg-c-accent" cx="92" cy="396" r="6"/>
  <text class="dg-small" x="106" y="396" dominant-baseline="central">New #1 (6.3 Astra Max)</text>
  <circle class="dg-point dg-point--hollow dg-c-ink" cx="272" cy="396" r="5"/>
  <text class="dg-small" x="286" y="396" dominant-baseline="central">Other 6.3 Astra tiers</text>
  <circle class="dg-point dg-c-muted" cx="442" cy="396" r="5"/>
  <text class="dg-small" x="456" y="396" dominant-baseline="central">Other models</text>
</svg>
```

### Other Tracked Leaderboards (No Top-3 Turnover)

- **Agent Arena Index (Dec 18 board, via [BenchLeader](https://www.benchleader.com/benchmarks/lmarena_agent_index)):** Top 5 order holds at Claude Fable 5.2 Max (1,448.4), GPT-6.3 Astra Max (1,395.8), Claude Opus 5.5 Max (1,377.6), Gemini 4 Neon xHigh (1,342.1), and Gemini 4 Carbon High (1,314.3). Two secondary updates stand out in the [Arena changelog](https://lmarena.ai/company/leaderboard-changelog): on Dec 17, Arena replaced Bash Reliability in the Tool Use Index with six operation-level signals and added day-to-day difficulty adjustment; on Dec 18, **Gemini 4 Helium (xHigh)** debuted at #9 (1,284.9), edging past Gemini 4 Hydrogen xHigh (#10, 1,265.1).
- **SWE-bench Verified:** The official site still exceeds our 2 MB fetch limit for full JSON retrieval; the [LLMBenchmark mirror](https://llmbenchmark.ai/benchmarks/swe-bench-verified) (Dec 19) continues to show Claude Opus 4.5 leading at 79.2%, with no new top-3 change.

## Analysis: What This Shuffle Means

### Technical View

GPT-6.3 Astra Max did not win by spending more tokens. It keeps the same token rate card as GPT-6.2 Astra ($8 input / $40 output per million tokens, per [OpenAI's announcement](https://openai.com/index/introducing-gpt-6-3-astra/)), yet finishes CursorBench 4.1 tasks in **57,249 tokens** on average — 58% fewer than Gemini 4 Neon Extra High (**136,273 tokens**) and less than one-ninth of Claude Fable 5.2 Max (**541,003 tokens**).

Across effort tiers, the same pattern holds:
- **6.3 Astra Extra High** (64.4% / $6.49 / 22,159 tokens / 60 steps) and **6.3 Astra High** (62.1% / $4.27 / 15,757 tokens / 50 steps) sit squarely on the efficiency frontier, matching near-top accuracy with under a quarter of Neon Extra High's token count.
- Stepping from **High → Extra High → Max** expands average steps from 50 → 60 → 86 and lifts accuracy to 67.7%, though the final tier adds 75% more cost ($6.49 → $11.36) for 3.3 percentage points.

This independently echoes [LLM Stats' launch breakdown](https://llm-stats.com/blog/research/gpt-6-3-astra-launch), which noted that OpenAI's self-reported Terminal-Bench 4.1 gains came from lower tokens per task rather than lower token prices. Cursor's evaluation now shows that efficiency gain transferring to ambiguous, multi-file IDE sessions.

### Methodology View

:warning: These numbers come from an **independent third-party evaluation** run inside Cursor's production harness, making them stronger evidence than launch-day vendor tables — yet three caveats apply:

1. **Unreported statistical uncertainty:** CursorBench 4.1 explicitly warns that results are subject to variance and small gaps may not be statistically meaningful. Neither item counts nor confidence intervals are published for the 2.3-point gap between 6.3 Astra Max and Neon Extra High (or the 0.2-point gap between Neon and 6.2 Astra Max).
2. **Version lock and harness coupling:** CursorBench 4.1 (released November 18) modified instruction-following tasks and raised the agent time limit, so scores cannot be compared directly against 4.0. [BenchAudit](https://benchaudit.org/md/benchmarks/cursorbench-4-1.md) scores it 9.6/10 (Trusted) for contamination resistance thanks to private real-session tasks, though its Grading factor sits at 7.3/10 because grading relies on agentic judges. Results also reflect Cursor's harness specifically, not necessarily Claude Code or other CLI scaffolds.
3. **Cross-board divergence persists:** GPT-6.3 Astra now leads both CursorBench 4.1 (67.7%) and Code Arena WebDev, yet still trails Claude Fable 5.2 Max by 52.6 points on the real-world Agent Arena Index (1,395.8 vs 1,448.4 on Dec 18).

### Industry View

The practical takeaway for agent teams is that **token rate cards no longer predict task cost**. Claude Fable 5.2 Max and GPT-6.3 Astra Max share the same $8/$40 list price, yet Fable costs over four times as much per task on CursorBench 4.1 ($48.11 vs $11.36) while scoring 6.4 points lower.

The mid-tier race tightened in parallel. Google's new **Gemini 4 Helium Extra High** entered CursorBench 4.1 at 57.4% / $2.01 (priced at $1.50/$7.50 per million tokens; [Artificial Analysis](https://artificialanalysis.ai/articles/gemini-helium) reports 55 on Intelligence Index v5.1, alongside a hallucination jump from Hydrogen's 8% to 18%), landing directly alongside GPT-6.2 Sol Max (57.3% / $1.67) and GPT-6.3 Astra Medium (56.5% / $1.86). For ambiguous multi-file IDE work, GPT-6.3 Astra High or Extra High is now a strong default candidate; for long-horizon general agent workflows, keep Fable 5.2 in your A/B set given its continued lead on Agent Arena Index.

## Key Takeaway

Tracking GPT-6.3 Astra over the past two weeks, I initially framed it as "same price as 6.2, slightly better scores." Putting CursorBench 4.1's score, cost, tokens, and steps side by side makes the real gap obvious: **token efficiency**. Two models with identical $8/$40 list prices can differ by 9.5× in token consumption on the same editing task — reading accuracy without tokens per task hides half the story.

## References

- [CursorBench 4.1 Official Leaderboard — Cursor](https://cursor.com/cursorbench)
- [How we compare model quality in Cursor — Cursor Blog](https://cursor.com/blog/cursorbench)
- [CursorBench Leaderboard — BenchLeader (Cross-check)](https://www.benchleader.com/benchmarks/cursorbench)
- [LLM Leaderboard & AI Model Rankings — AI Bench Index](https://aibenchindex.com/leaderboards)
- [CursorBench 4.1 Contamination Audit — BenchAudit](https://benchaudit.org/md/benchmarks/cursorbench-4-1.md)
- [Introducing GPT-6.3 Astra — OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)
- [GPT-6.3 Astra Launch Analysis — LLM Stats](https://llm-stats.com/blog/research/gpt-6-3-astra-launch)
- [Leaderboard Changelog — Arena.ai](https://lmarena.ai/company/leaderboard-changelog)
- [LMArena Agent Index — BenchLeader](https://www.benchleader.com/benchmarks/lmarena_agent_index)
- [Google's new Gemini Helium — Artificial Analysis](https://artificialanalysis.ai/articles/gemini-helium)
- [SWE-bench Verified Mirror — LLMBenchmark](https://llmbenchmark.ai/benchmarks/swe-bench-verified)
- [Previous related post: Agent Arena Index: GPT-6.3 Astra Debuts at #2](/posts/daily/2026-12-14-benchmark-agent-arena-gpt-6-3-astra-en)
