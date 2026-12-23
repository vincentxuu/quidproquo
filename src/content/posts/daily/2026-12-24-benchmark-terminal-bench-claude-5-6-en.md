---
title: "Benchmark Shift | Terminal-Bench 4.1: Claude 5.6 Takes #2 and #3, Ties for #1 on AA Coding Agent Index"
date: 2026-12-24
category: daily
type: digest
tags: [ai-agent, benchmark, daily, terminal-bench, claude-5-6]
lang: en
description: "Claude Opus 5.6 and Sonnet 5.6 enter the verified Terminal-Bench 4.1 board at #2 and #3, while Opus 5.6 ties for #1 on the AA Coding Agent Index at 60 — but four evaluators disagree on the winner, exposing how default fallbacks skew single-model scores."
tldr: "Claude Opus 5.6 (70.3%) and Sonnet 5.6 (69.4%) debuted at #2 and #3 on the verified Terminal-Bench 4.1 board, and Opus 5.6 tied for #1 on the AA Coding Agent Index at 60. However, Anthropic and AA both ran with default safeguard fallbacks enabled while Vals AI ranked GPT-6.3 Astra #1, so teams should not read a single leaderboard number as standalone model behavior."
series:
  name: "AI Benchmark Watch"
  order: 17
---

> :globe: [中文版](/posts/daily/2026-12-24-benchmark-terminal-bench-claude-5-6)

## Summary

Claude Opus 5.6 and Sonnet 5.6, released by Anthropic on December 21, have now landed across multiple verified leaderboards and reshuffled the top three. On the [official Terminal-Bench 4.1 board](https://www.benchleader.com/benchmarks/terminal_bench) (tbench.ai, 76 configurations), Opus 5.6 (max) debuted at #2 with **70.3%** and Sonnet 5.6 (max) at #3 with **69.4%**, pushing GPT-6.3 Astra (68.2%) down to #4. On the [AA Coding Agent Index](https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6), Claude Code with Opus 5.6 (max) scored **60**, creating a three-way tie for #1 alongside GitHub Copilot Fusion and Perplexity CLI and bumping Antigravity CLI + Gemini 4 Neon (58.6) out of the top three. Meanwhile, Opus 5.6 (88.5%) and Sonnet 5.6 (88.1%) also claimed #2 and #3 on [LiveBench 2.0 Coding](https://www.benchleader.com/benchmarks/livebench2_coding), while Sonnet 5.6 entered the [Arena Agent Index](https://www.benchleader.com/benchmarks/lmarena_agent_index) at #4 (1,346.2).

## Ranking Changes

### Terminal-Bench 4.1 Official Board (tbench.ai) — 2026-12-24

In yesterday's snapshot, Opus 5.6 only had a vendor-reported 73.0% score outside the verified board. Both Claude 5.6 models are now officially listed (data as of December 23, newest results dated December 21).

| Rank | Model / Agent | Harness | Score | Eval Total Cost | Previous Rank | Change |
|---|---|---|---|---|---|---|
| 1 | GitHub Copilot Fusion (max) | GitHub Copilot | 71.2% | $1,987.33 | 1 | — |
| 2 | Claude Opus 5.6 (max) | Claude Code | 70.3% | $3,719.35 | Unranked | NEW |
| 3 | Claude Sonnet 5.6 (max) | Claude Code | 69.4% | $1,671.00 | Unranked | NEW |
| 4 | GPT-6.3 Astra (max) | Codex | 68.2% | $1,653.02 | 2 | ↓2 |
| 5 | Claude Opus 5.5 (max) | Claude Code | 65.8% | $4,718.65 | 3 | ↓2 |
| 5 | Claude Fable 5.2 (max) | Claude Code | 65.8% | $16,492.76 | — | Tie |

Source: [tbench.ai](https://www.tbench.ai/) (cross-checked via [BenchLeader mirror](https://www.benchleader.com/benchmarks/terminal_bench)) · Snapshot date: 2026-12-24

### AA Coding Agent Index — 2026-12-24

According to [Artificial Analysis's December 21 report](https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6) and [@ArtificialAnlys](https://x.com/ArtificialAnlys/status/2135099275944014044), Claude Code with Opus 5.6 (max) scored 60 (+2 over Opus 5.5 max at 58), tying for #1 on published integer scores (no decimal figure for Opus 5.6 was published in the article).

| Rank | Model / Agent | Score | Cost per Task | Previous (Rank) | Change |
|---|---|---|---|---|---|
| 1 | GitHub Copilot - Copilot Fusion (max) | 60 | — | 60 (1) | — |
| 1 | Perplexity CLI (Gemini 4 Carbon high + Opus 5.5 max critic) | 60 | — | 60 (1) | — |
| 1 | Claude Code + Claude Opus 5.6 (max) | 60 | $10.92 | Unranked | NEW |
| 4 | Antigravity CLI + Gemini 4 Neon (xhigh) | 58.6 | — | 58.6 (3) | ↓1 |

Per [geotoolbox.ai](https://geotoolbox.ai/blog/claude-code-vs-codex), Claude Code with Opus 5.6 (max) averaged roughly 1.1 hours and $10.92 per task, while Codex with GPT-6.3 Astra (max) scored **55** at 23 minutes and $6.20 per task. Claude Code with Sonnet 5.6 (max) scored **57** (+1 over Sonnet 5.5 max).

Source: [Artificial Analysis](https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6) · [OpenRouter model page](https://openrouter.ai/anthropic/claude-opus-5.6) · Snapshot date: 2026-12-24

### LiveBench 2.0 Coding — 2026-12-24

On [LiveBench 2.0 Coding](https://www.benchleader.com/benchmarks/livebench2_coding) (36 configurations; real merged-PR bug fixes on a frozen monorepo), both Claude 5.6 models jumped straight into the top three, trailing GPT-6.3 Astra by just 0.1 and 0.5 percentage points.

| Rank | Model / Agent | Score | Change |
|---|---|---|---|
| 1 | GPT-6.3 Astra (max) | 88.6% | — |
| 2 | Claude Opus 5.6 (max) | 88.5% | NEW |
| 3 | Claude Sonnet 5.6 (max) | 88.1% | NEW |
| 4 | Gemini 4 Carbon (high) | 83.3% | ↓2 |
| 5 | Claude Opus 5.5 (max) | 79.3% | ↓2 |

Source: [LiveBench](https://livebench.ai/) (via [BenchLeader mirror](https://www.benchleader.com/benchmarks/livebench2_coding)) · Snapshot date: 2026-12-24

### Arena Agent Index & Coding Index — 2026-12-24

Arena updated its boards on December 22 ([official X post](https://x.com/arena/status/2135481304460530094)). The top three are unchanged, but **Claude Sonnet 5.6 (Max)** debuted at #4 on the Agent Arena Index (**1,346.2**) across 6.9K real sessions — jumping **+56.2 points** over Sonnet 5.5 Max (#8, 1,290.0) while cutting median task cost from $4.36 to **$2.56 (-41%)** and median time from 21.3 minutes to **8.9 minutes (-58%)**.

| Rank | Agent Arena Index (2026-12-22) | Score | Previous Score | Change |
|---|---|---|---|---|
| 1 | Claude Fable 5.2 (Max) | 1,448.5 | 1,448.1 | — |
| 2 | GPT-6.3 Astra (Max) | 1,394.4 | 1,395.1 | — |
| 3 | Claude Opus 5.5 (Max) | 1,387.7 | 1,387.9 | — |
| 4 | Claude Sonnet 5.6 (Max) | 1,346.2 | Unranked | NEW |
| 5 | Gemini 4 Neon (xHigh) | 1,336.8 | 1,337.0 | ↓1 |

On the **Coding Index** (1,932,740 sessions), the scale shifted slightly with the same top three: Claude Fable 5.2 Max (**1,485**, prev 1,461), GPT-6.3 Astra Max (**1,427**, prev 1,439), Claude Opus 5.5 Max (**1,422**, prev 1,389), and newcomer Claude Sonnet 5.6 Max at **#4 (1,391, $5.15/task, +50 vs predecessor)**. **Claude Opus 5.6 is not yet rated on Arena's Agent, Coding, or WebDev boards.** Note that some search snippets display only Pareto-frontier rows and mislabel Sonnet 5.6 as #3; both the [Arena model page](https://arena.ai/leaderboard/agent/code/models/claude-sonnet-5.6-max-nu6n) and [pulsepoll.pro](https://pulsepoll.pro/best/ai-coding-tool) confirm Opus 5.5 Max remains #3 at 1,422.

Source: [Arena Agent Index (BenchLeader)](https://www.benchleader.com/benchmarks/lmarena_agent_index) · [CryptoBriefing](https://cryptobriefing.com/claude-sonnet-5-6-agent-arena-index) · [pulsepoll.pro](https://pulsepoll.pro/best/ai-coding-tool) · Snapshot date: 2026-12-24

### Other Tracked Boards (No Top-3 Change)

- **SWE-bench Verified**: Direct fetch of official [leaderboards.json](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json) (180 entries) still stops at 2026-02-26; top 5 unchanged at 79.2% / 79.2% / 78.8% / 77.4% / 76.8% (three-way tie).
- **CursorBench 4.1**: Official [cursor.com/cursorbench](https://cursor.com/cursorbench) and [benchlm.ai](https://benchlm.ai/benchmarks/cursorbench) remain unchanged across unique models at 67.7% / 65.4% / 65.2% / 63.9% / 61.5% (Opus 5.6 Max's 63.9% debut was covered yesterday).
- **Code Arena WebDev**: [BenchLeader mirror](https://www.benchleader.com/benchmarks/lmarena_webdev) (Dec 21 board) remains GPT-6.3 Astra 1,940 / Opus 5.5 1,820 / Fable 5.2 1,817 / GPT-6.2 Astra 1,780 / Kimi K3.2 Flash 1,776.
- **AA Intelligence Index v5.1**: Opus 5.6 (max) 64.8 #1 ([BenchLeader](https://www.benchleader.com/benchmarks/aa_intelligence_index_v5)) was covered yesterday with no new change today.
- **MorphLLM Leaderboard**: Deprecated (`null`).

## Analysis: What This Shuffle Means

### Technical View

Claude 5.6's leap did not come from lower token prices — list pricing matches the previous generation ($4/$20 per million tokens for Opus, $2/$10 for Sonnet) — but from **token efficiency and effort tuning**. On tbench.ai's verified board, Opus 5.6 (max) reached 70.3% for $3,719.35, beating Opus 5.5 ($4,718.65, 65.8%) by 4.5 points while spending 21% less, and costing less than a quarter of Fable 5.2 ($16,492.76, 65.8%). Sonnet 5.6 is even more striking: it trails Opus 5.6 by just 0.4 points on LiveBench 2.0 Coding (88.1% vs 88.5%) and 0.9 points on Terminal-Bench 4.1 (69.4% vs 70.3%) at less than half the total evaluation cost ($1,671.00 vs $3,719.35).

That said, both [Artificial Analysis](https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6) and [OneInfer's independent breakdown](https://oneinfer.ai/blogs/claude-opus-5-6-vs-gpt-6-3-astra-gemini-4) caution against **defaulting to `max` effort**. On the Intelligence Index v5.1, Opus 5.6 `max` scores about 3 points above `xhigh` while jumping 3.5x in cost per task ($11.56 vs $3.35). On [FrontierCode 2.0 (AA)](https://www.benchleader.com/benchmarks/aa_frontiercode_20), `low` (54.4%) actually outperformed `max` (50.9%), reflecting how overthinking can introduce unnecessary edits on real repository patches.

### Methodology: Four Evaluators, Four Terminal-Bench 4.1 Verdicts

Today's most telling finding is how sharply four evaluators disagree on the **same benchmark**, Terminal-Bench 4.1:

| Source | Type | Claude Opus 5.6 (max) | Claude Sonnet 5.6 (max) | GPT-6.3 Astra (max) | Fallback Policy |
|---|---|---|---|---|---|
| [Anthropic System Card](https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf) | Vendor self-report | 73.0% | 67.9% | 67.3% | **15.2% requests redirected** (Opus) |
| [Artificial Analysis](https://www.benchleader.com/benchmarks/aa_terminalbench_41) | Independent | 73.2% (#1) | 62.6% | 66.2% (xhigh 66.7%) | **Default Fallback** |
| [tbench.ai](https://www.benchleader.com/benchmarks/terminal_bench) | Official verified | 70.3% (#2) | 69.4% (#3) | 68.2% (#4) | Varies by harness |
| [Vals AI](https://www.techtimes.com/articles/332844/20261222/claude-opus-56-posts-730-coding-score-older-claude-models-answered-152-test-requests.htm) | Independent | 67.17% | 62.63% | **71.72% (#1)** | Not disclosed |

As disclosed in Anthropic's [System Card](https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf) and reported by [Tech Times](https://www.techtimes.com/articles/332844/20261222/claude-opus-56-posts-730-coding-score-older-claude-models-answered-152-test-requests.htm), older Claude models answered **15.2% of requests** (across **13.5%** of the 660 trials) behind Opus 5.6's 73.0% score because safeguard classifiers covering LLM pretraining, biology, cryptography, and cybersecurity routed them to **Opus 5.5 or Opus 5**. For Sonnet 5.6 (67.9%), fallbacks handled 4.8% of requests (6.2% of trials), while 10 trials (1.5%) stopped and counted as failures. In short, **the published Opus 5.6 scores from Anthropic and AA measure a safeguarded multi-model system, not Opus 5.6 alone.**

```diagram
title: Safeguard fallback creates a gap between benchmark runs and default API calls
desc: When an Opus 5.6 request triggers a safety classifier, Anthropic's apps and Artificial Analysis automatically route it to an older model, whereas API calls without opt-in return a refusal.
caption: Based on Anthropic's Dec 21, 2026 System Card and Tech Times reporting; 15.2% of Opus 5.6 TB 4.1 requests triggered fallback.
step: A safety classifier screens the request before inference
step: Unblocked requests are answered directly by Opus 5.6
step: Blocked requests branch depending on whether fallback is enabled
step: Apps and AA route to older models automatically, while default API calls refuse
---
<svg viewBox="0 0 640 432">
  <path class="dg-line" d="M240 34V52" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line dg-line--accent" d="M372 112H428" marker-end="url(#arrow-accent)" data-step="2"/>
  <path class="dg-line" d="M240 168V212" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M368 272H428" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line dg-line--warn" d="M240 328V356" marker-end="url(#arrow-warn)" data-step="4"/>

  <circle class="dg-dot" cx="240" cy="28" r="6" data-step="1"/>

  <g data-step="1">
    <path class="dg-box" d="M240 56L372 112L240 168L108 112Z"/>
    <text class="dg-label" x="240" y="102" text-anchor="middle" dominant-baseline="central">Classifier block?</text>
    <text class="dg-sub" x="240" y="124" text-anchor="middle" dominant-baseline="central">Bio · crypto · LLM</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--accent" x="432" y="84" width="184" height="56" rx="6"/>
    <text class="dg-label" x="524" y="102" text-anchor="middle" dominant-baseline="central">Opus 5.6 answers</text>
    <text class="dg-sub" x="524" y="124" text-anchor="middle" dominant-baseline="central">Single-model output</text>
  </g>

  <g data-step="3">
    <path class="dg-box" d="M240 216L368 272L240 328L112 272Z"/>
    <text class="dg-label" x="240" y="262" text-anchor="middle" dominant-baseline="central">Fallback enabled?</text>
    <text class="dg-sub" x="240" y="284" text-anchor="middle" dominant-baseline="central">Auto on App &amp; AA</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="432" y="244" width="184" height="56" rx="6"/>
    <text class="dg-label" x="524" y="262" text-anchor="middle" dominant-baseline="central">Route to older model</text>
    <text class="dg-sub" x="524" y="284" text-anchor="middle" dominant-baseline="central">Opus 5.5 / 5 (15.2%)</text>
  </g>

  <g data-step="4">
    <rect class="dg-box dg-box--warn" x="148" y="360" width="184" height="56" rx="6"/>
    <text class="dg-label" x="240" y="378" text-anchor="middle" dominant-baseline="central">API refusal</text>
    <text class="dg-sub" x="240" y="400" text-anchor="middle" dominant-baseline="central">Opt-in required</text>
  </g>

  <text class="dg-edge" x="400" y="98" text-anchor="middle" dominant-baseline="central" data-step="2">No</text>
  <text class="dg-edge" x="252" y="190" text-anchor="start" dominant-baseline="central" data-step="3">Yes</text>
  <text class="dg-edge" x="398" y="258" text-anchor="middle" dominant-baseline="central" data-step="4">Yes</text>
  <text class="dg-edge dg-text--warn" x="252" y="342" text-anchor="start" dominant-baseline="central" data-step="4">No</text>
</svg>
```

Moreover, the **harness spread** — Opus 5.6 scoring 73.2% at AA versus 67.17% at Vals AI (a 6.0-point gap) — exceeds the margin between Opus 5.6 and GPT-6.3 Astra on any single board (2.1 to 4.5 points).

### Industry View

Two practical lessons stand out for agent engineering teams. First, **tiered routing — Sonnet 5.6 as the default workhorse, escalating to Opus 5.6 `high`/`xhigh` only on hard tasks — now dominates the price-performance curve**: Sonnet 5.6 cut median completion time by 58% and cost by 41% in live Arena sessions while sitting within one percentage point of Opus 5.6 on both LiveBench 2.0 and Terminal-Bench 4.1. Second, **production telemetry should log the actual responding model ID and `finish_reason: refusal`**. Teams calling Claude 5.6 over the API without opting into fallback will hit hard refusals on sensitive topics, while teams that opt in will silently serve older models — neither matches the assumption of a pure single-model benchmark score.

Competitively, Anthropic leads composite intelligence and terminal coding for now, yet GitHub Copilot Fusion's multi-model router still holds #1 outright on Terminal-Bench 4.1 and shares #1 on the AA Coding Agent Index. Harness design and routing continue to rival raw model generation leaps. Next to watch is Opus 5.6's debut on Arena's live Agent, Coding, and WebDev leaderboards.

## Key Takeaway

It is easy to read "73% on Terminal-Bench 4.1" as the score of one model. Today's four-way split — plus the 15.2% safeguard fallback disclosure — makes it clear that by late 2026, **agent leaderboards are scoring a bundle of model, harness, and routing policy**. Picking a winner without checking fallback behavior and effort settings can leave your API behaving very differently from the headline chart.

## References

- [Terminal-Bench leaderboard (BenchLeader mirror, data as of 2026-12-23)](https://www.benchleader.com/benchmarks/terminal_bench)
- [Terminal-Bench 4.1 (AA) leaderboard (BenchLeader)](https://www.benchleader.com/benchmarks/aa_terminalbench_41)
- [FrontierCode 2.0 (AA) leaderboard (BenchLeader)](https://www.benchleader.com/benchmarks/aa_frontiercode_20)
- [LiveBench 2.0 Coding leaderboard (BenchLeader)](https://www.benchleader.com/benchmarks/livebench2_coding)
- [LMArena Agent Index leaderboard (BenchLeader, Dec 22 board)](https://www.benchleader.com/benchmarks/lmarena_agent_index)
- [LMArena WebDev leaderboard (BenchLeader, Dec 21 board)](https://www.benchleader.com/benchmarks/lmarena_webdev)
- [AA Intelligence Index v5.1 leaderboard (BenchLeader)](https://www.benchleader.com/benchmarks/aa_intelligence_index_v5)
- [Artificial Analysis: Claude Opus 5.6 and Sonnet 5.6 (2026-12-21)](https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6)
- [Anthropic: Introducing Claude Opus 5.6 and Claude Sonnet 5.6 (2026-12-21)](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Anthropic: Claude Opus 5.6 and Sonnet 5.6 System Card (PDF)](https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf)
- [Tech Times: Claude Opus 5.6 Posts 73.0% Coding Score; Older Claude Models Answered 15.2% of Test Requests (2026-12-22)](https://www.techtimes.com/articles/332844/20261222/claude-opus-56-posts-730-coding-score-older-claude-models-answered-152-test-requests.htm)
- [OneInfer: Claude Opus 5.6 vs GPT-6.3 Astra vs Gemini 4 (2026-12-22)](https://oneinfer.ai/blogs/claude-opus-5-6-vs-gpt-6-3-astra-gemini-4)
- [CryptoBriefing: Claude Sonnet 5.6 ranks fourth on Arena’s Agent Arena Index (2026-12-22)](https://cryptobriefing.com/claude-sonnet-5-6-agent-arena-index)
- [geotoolbox.ai: Codex vs Claude Code (2026-12-23)](https://geotoolbox.ai/blog/claude-code-vs-codex)
- [pulsepoll.pro: Arena Coding Index verification (2026-12-23)](https://pulsepoll.pro/best/ai-coding-tool)
- [Arena official X post (Agent Arena Index, Sonnet 5.6)](https://x.com/arena/status/2135481304460530094)
- [SWE-bench Verified official leaderboards.json](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json)
- [CursorBench 4.1 official leaderboard](https://cursor.com/cursorbench)
