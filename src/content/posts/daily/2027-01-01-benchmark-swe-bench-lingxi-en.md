---
title: "Benchmark Shift | SWE-bench Verified: Lingxi v2.0 takes the top spot at 81.2%, first agent to break 80%"
date: 2027-01-01
category: daily
tags: [ai-agent, benchmark, daily, swe-bench, lingxi]
lang: en
description: "Huawei's Lingxi v2.0 with MiniMax-M2.5 tops SWE-bench Verified at 81.2% Pass@1, overtaking Sonar and live-SWE-agent (both 79.2%) as the first agent to break 80%; Tokfinity's InfCode enters at #2 with 79.4%"
tldr: "Huawei's Lingxi v2.0 with MiniMax-M2.5 tops SWE-bench Verified at 81.2%, beating the former champions at 79.2% and becoming the first agent to break 80%; trajectory-to-guidance experience reuse plus a Chinese-model backbone drove the shuffle."
series:
  name: "AI Benchmark Watch"
  order: 20
---

> :globe: [中文版](/posts/daily/2027-01-01-benchmark-swe-bench-lingxi)

## Shift Summary

The official SWE-bench Verified leaderboard (leaderboards.json, re-read byte-identical then re-verified on 2027-01-01) shows a major shuffle after a long plateau: Huawei's Lingxi v2.0 with MiniMax-M2.5 debuts at #1 with 81.2% Pass@1, overtaking the long-time co-champions Sonar Foundation Agent and live-SWE-agent (both 79.2%) and becoming the first autonomous agent to break 80% on this benchmark. Tokfinity/Beihang's InfCode (79.4%, Claude 4.5 Sonnet backbone) enters at #2, pushing Sonar and live-SWE-agent each down a rank.

## Ranking Changes

### SWE-bench Verified — 2027-01-01

| Rank | Model / Agent | Score | Previous | Change |
|---|---|---|---|---|
| 1 | Lingxi v2.0 x Minimax-m2.5 (Huawei) | 81.2% | New entry | NEW |
| 2 | InfCode (Tokfinity, Claude 4.5 Sonnet) | 79.4% | New entry | NEW |
| 3 | Sonar Foundation Agent + Claude 4.5 Opus | 79.2% | 79.2% (1) | ↓2 |
| 4 | live-SWE-agent + Claude 4.5 Opus medium | 79.2% | 79.2% (1) | ↓3 |
| 5 | TRAE + Doubao-Seed-Code (ByteDance) | 78.8% | 78.8% (3) | ↓2 |

Source: [official SWE-bench leaderboards.json](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json) · Snapshot date: 2027-01-01

## Analysis: What This Shuffle Means

### Technical

Lingxi v2.0's edge is not a bigger model but a different way of using experience. v1.5 reverse-engineered historical issue-patch pairs into high-level patterns injected into each agent; v2.0 switches to trajectory-to-guidance: distilling full repair trajectories into a multi-level abstraction tree — lower levels keep concrete diagnostic sub-goals, middle levels capture investigation strategies, the top level holds general problem-solving principles, and each node carries pitfall warnings from the original repair — then retrieving stage-specific plans for each repair phase. The 74.6% → 81.2% jump is a 6.6-point gain from redesigning the knowledge-reuse mechanism alone. A useful contrast is the contemporaneous STAIR work (arXiv:2607.29658): its plans transfer to mini-SWE-agent v2 unchanged and lift it from 75.8% to 81.0%, showing these distilled plans capture transferable repair strategies rather than scaffold-specific heuristics. InfCode takes a third path: adversarial refinement, where a Test Patch Generator and a Code Patch Generator iterate against each other and a Selector picks the most reliable fix in a controlled container — its 79.4% shows that optimizing the tests themselves works.

```diagram
title: Lingxi v1.5 to v2.0: experience goes from high-level patterns to stage-aware guidance
desc: v1.5 compresses historical issue-patches into high-level patterns injected into agents; v2.0 distills full repair trajectories into a multi-level abstraction tree, retrieving stage-specific plans per repair phase.
caption: Based on the Lingxi GitHub repo and submission PR #432; v1.5 74.6% → v2.0 81.2%.
---
<svg viewBox="0 0 720 400">
  <text class="dg-heading" x="20" y="28" dominant-baseline="central">v1.5 (74.6%)</text>
  <text class="dg-heading" x="440" y="28" dominant-baseline="central">v2.0 (81.2%)</text>
  <line class="dg-rule" x1="348" y1="16" x2="348" y2="244"/>

  <path class="dg-line" d="M128 104V128" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M440 152V176" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M440 224V238" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="40" y="56" width="192" height="48" rx="6"/>
  <text class="dg-label" x="128" y="74" text-anchor="middle" dominant-baseline="central">Historical issue-patch</text>
  <text class="dg-sub" x="128" y="95" text-anchor="middle" dominant-baseline="central">Same-repo repair records</text>

  <rect class="dg-box" x="40" y="128" width="192" height="44" rx="6"/>
  <text class="dg-label" x="128" y="150" text-anchor="middle" dominant-baseline="central">High-level patterns</text>

  <rect class="dg-box" x="40" y="200" width="192" height="44" rx="6"/>
  <text class="dg-label" x="128" y="222" text-anchor="middle" dominant-baseline="central">Decoder agents</text>

  <rect class="dg-box" x="344" y="56" width="192" height="48" rx="6"/>
  <text class="dg-label" x="440" y="74" text-anchor="middle" dominant-baseline="central">Repair trajectories</text>
  <text class="dg-sub" x="440" y="95" text-anchor="middle" dominant-baseline="central">Decoder/Solution/Solver</text>

  <rect class="dg-box dg-box--accent" x="344" y="176" width="192" height="48" rx="6"/>
  <text class="dg-label" x="440" y="194" text-anchor="middle" dominant-baseline="central">Abstraction tree</text>
  <text class="dg-sub" x="440" y="215" text-anchor="middle" dominant-baseline="central">Principles/strategies/goals</text>

  <rect class="dg-box" x="344" y="238" width="192" height="44" rx="6"/>
  <text class="dg-label" x="440" y="262" text-anchor="middle" dominant-baseline="central">Stage-specific plan</text>

  <text class="dg-edge" x="136" y="188" text-anchor="middle" dominant-baseline="central">Lossy compression</text>
  <text class="dg-edge dg-text--accent" x="548" y="200" text-anchor="start" dominant-baseline="central">Stage detail kept</text>

  <line class="dg-rule" x1="20" y1="276" x2="700" y2="276"/>
  <text class="dg-tag" x="20" y="300" dominant-baseline="central">Changes</text>
  <g class="dg-badge"><circle cx="32" cy="328" r="10"/><text x="32" y="328" text-anchor="middle" dominant-baseline="central">−</text></g>
  <text class="dg-sub" x="700" y="328" text-anchor="end" dominant-baseline="central">Remove high-level patterns: omit stage detail, mislead when mismatched</text>
  <g class="dg-badge dg-badge--accent"><circle cx="32" cy="356" r="10"/><text x="32" y="356" text-anchor="middle" dominant-baseline="central">+</text></g>
  <text class="dg-sub" x="700" y="356" text-anchor="end" dominant-baseline="central">Add abstraction tree: pitfall warnings per node, plans retrieved per stage</text>
</svg>
```

### Methodological

Two caveats. First, SWE-bench Verified's saturation and contamination problems have been flagged repeatedly: BenchLM removed it from composite scoring citing "tests are contaminated and saturated," and OpenAI's audit estimated ~30% of SWE-bench Pro's public tasks are broken (a cousin board sharing the same dynamic); after 81.2% the leaderboard's discriminating range shrinks to the very top. Second, my audit conditions were limited: the official leaderboard does not publish a full-table snapshot, and the per-repo breakdown behind 81.2% (django 83.98%, pytest 89.47%, scikit-learn 93.75%, but astropy only 59.09%) comes from the submission PR's checklist summary; the checklist self-reports "no web-browsing, pass@1, no test knowledge," merged by the SWE-bench team (87b306a, 2026-12-31) but not necessarily independently reproduced item by item. An audit (arXiv:2612.00693) also found that among the top twenty on SWE-bench Verified, no entry can form a protocol-consistent four-submission comparison within 30 days — meaning "how much better Lingxi is than Sonar" cannot be strictly answered from public records.

### Industry

Two structural signals here. First, the top five now span three strategy camps: experience reuse (Lingxi), adversarial refinement (InfCode), and raw model capability on a general scaffold (Sonar/live-SWE-agent). With models bunched near 79%, the differentiation value of the agent framework grows — Lingxi took #1 with a MiniMax-M2.5 backbone rather than Claude/GPT, showing backbone and scaffold are more loosely coupled than assumed. Second, InfCode reaching 79.4% on a Claude 4.5 Sonnet backbone means "older model + newer framework" can beat "newer model + older framework"; for agent builders, engineering the scaffold and experience layers may offer more leverage than chasing the latest model. For the Chinese-vendor camp, this is the first time a Huawei framework paired with a MiniMax model tops the most-cited coding benchmark, with ByteDance TRAE and Huawei Lingxi holding two of the top five spots.

## Today's Takeaway

I assumed leaderboard-topping agents win by swapping in newer models, but neither of the top two did: one distills past repair trajectories into stage-aware guidance, the other makes tests and patches adversarial. In the 81.2% number, "how the agent uses experience" may already outweigh "how smart the model is."

## References

- [Official SWE-bench leaderboards.json (Verified raw data)](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json)
- [SWE-bench/experiments PR #432: Lingxi v2.0 x Minimax-m2.5 submission (per-repo breakdown and checklist)](https://github.com/SWE-bench/experiments/pull/432)
- [Lingxi official GitHub (v2.0 81.2% Pass@1, trajectory-to-guidance mechanism, SOTA table)](https://github.com/lingxi-agent/Lingxi)
- [InfCode official GitHub (Tokfinity/Beihang, 79.4% Verified SOTA, adversarial dual-agent architecture)](https://github.com/Tokfinity/InfCode)
- [InfCode paper (arXiv:2511.16004)](https://arxiv.org/html/2511.16004v1)
- [STAIR: Reusing Past Repairs Through Hierarchical Trajectory Abstraction (arXiv:2607.29658)](https://arxiv.org/html/2607.29658v1)
- [Can Coding-Agent Leaderboards Tell Whether a Harness Advantage Is Model-Specific? (arXiv:2612.00693)](https://arxiv.org/html/2612.00693)
- [BenchLM: SWE-bench Verified page (saturation/contamination notes, vendor self-report share)](https://benchlm.ai/benchmarks/swe-bench-verified)
