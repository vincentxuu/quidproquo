---
title: "Benchmark shift | ProgramBench Pro launch: Claude Sonnet 5.5 tops at 69.1 while seven of eleven models score below 35"
date: 2026-12-26
category: daily
type: digest
tags: [ai-agent, benchmark, daily, programbench-pro, agent-coding]
lang: en
description: "Einsia AI and 11 universities released the new ProgramBench Pro benchmark on Dec 23, asking coding agents to rebuild 37 mature apps from black-box behavior in 8 hours; Claude Sonnet 5.5 (max) tops at 69.1 while seven models score below 35 at their best"
tldr: "New benchmark ProgramBench Pro (released Dec 23): coding agents get 8 hours to rebuild 37 real apps with no source code; Claude Sonnet 5.5 (max) tops at 69.1, but seven of eleven models score below 35 at their best — autonomous full-software development is still far out of reach"
series:
  name: "AI Benchmark Watch"
  order: 19
---

> :globe: [中文版](/posts/daily/2026-12-26-benchmark-programbench-pro-sonnet-5-5)

## Shift summary

Every leaderboard the AI Benchmark Watch tracks held steady today: SWE-bench Verified's official JSON matched the previous snapshot bit-for-bit, and the top five of the Arena Agent, Coding, and WebDev boards were unchanged. What triggers this post is the "new benchmark launch" condition — Einsia AI's Navers Lab, together with researchers from 11 institutions including Tsinghua, Peking University, Renmin University, CUHK, Shanghai Jiao Tong, UIUC and UCL, released the open-source benchmark ProgramBench Pro on December 23. It hands a coding agent 8 hours plus an interactive reference instance, and asks it to rebuild 37 mature apps (over 670,000 combined GitHub stars) from scratch — no source code, no feature list, no hidden tests. The first full leaderboard: Claude Sonnet 5.5 (max) tops at 69.1, followed by GPT-6 Astra (max) at 67.4 and Claude Opus 5.5 (max) at 67.2 — but the more memorable number is on the other side: seven of the eleven models score below 35 at their best configuration.

## Leaderboard

### ProgramBench Pro — released 2026-12-23 (first release, no prior snapshot)

| Rank | Model/Agent | Score | Previous | Change |
|---|---|---|---|---|
| 1 | Claude Sonnet 5.5 (max) | 69.1 | first release | NEW |
| 2 | GPT-6 Astra (max) | 67.4 | first release | NEW |
| 3 | Claude Opus 5.5 (max) | 67.2 | first release | NEW |
| 4 | GPT-6.1 Sol (max) | 64.6 | first release | NEW |
| 5 | Kimi K3.1 Pro (max) | 34.0 | first release | NEW |

Source: [Official ProgramBench Pro leaderboard](https://lab.einsia.ai/programbench-pro) · [BenchLeader listing](https://www.benchleader.com/benchmarks/coding) (indexed 12-26) · Snapshot date: 2026-12-26

The table falls off a cliff after rank 5: GPT-6 Luna (max) manages only 22.0, and seven models stay under 35 at their best setting. The team ran 777 evaluation runs across 11 models in 21 model-effort configurations, with every configuration running all 37 tasks.

## Analysis: what this reshuffle means

### Technical

69.1 was not an easy win. Each task allows 8 hours and costs an average of $580.1 per task (Sonnet 5.5 max configuration), scored by "scenario pass rate": frontend behavior is judged by an LLM judge, backend state is checked by deterministic scripts, and an episode earns credit only if every checkpoint passes. The split across app categories is telling: full-stack web is the only high ground (84.9 for Sonnet 5.5), while desktop media apps are the lowland (48.3). The gap between models is not about "can it write code" but "can it handle behavior variants that were never written down" — the team's own conclusion: models often build a feature but miss its variants. Another key ablation: turning off subagents drops Sonnet's score from 69.1 to 54.2. That 15-point gap shows multi-agent delegation has become baseline infrastructure for long-horizon tasks, not an optional boost.

### Methodology

This benchmark defends against contamination structurally: it provides only black-box behavior (agents can interact with a running copy of the original app), never source code, so models cannot score by having memorized GitHub — the 37 apps come from real software such as Gitea, Joplin, Zotero, Audacity, MuseScore and lazygit. Two caveats remain: first, the official board is the authors' own runs, with no independent third-party replication yet, so scores should be treated as unverified for now; second, each model ran with different agent software (Sonnet with Claude Code, Astra with Codex), so the numbers measure the model-plus-scaffold pairing rather than raw model capability. The paper is on arXiv (2612.33947) and the benchmark is open source, so replication is cheap — worth watching over the next few weeks.

### Industry

The biggest signal here is the low ceiling, not who wears the crown. Following leaderboards like SWE-bench, scores around 79% can create the illusion that agents are nearly ready to deliver software independently; swap the task to an 8-hour full-app rebuild and the best agent reaches only 69% — at $580 per app. The comparison stings: GPT-6.1 Sol (max) scores 64.6 for $38 — 4.5 points lower at one-fifteenth the cost. For agent developers, this means that in long-horizon, from-zero scenarios, cost efficiency and subagent architecture matter as much as model choice; for the agent-platform vendors on the watchlist, ProgramBench Pro offers a quantitative coordinate that fits "autonomous development" positioning better than SWE-bench does, and is worth tracking going forward.

## What I learned

I used to watch leaderboards for who took the crown; ProgramBench Pro made me realize the champion's score itself is the signal. 69.1 is not an Anthropic victory but a benchmark-wide ceiling for "autonomous full-software development." And on the same day, SWE-bench Verified didn't move an inch in the official JSON — a reminder that a frozen board doesn't mean a stalled field: a new benchmark appearing often marks the frontier better than a few points shifting on an old one.

## References

- [Official ProgramBench Pro leaderboard (lab.einsia.ai)](https://lab.einsia.ai/programbench-pro)
- [Einsia AI open-source announcement (PR Newswire, 2026-12-23)](https://www.prnewswire.com/news-releases/einsia-ai-open-sources-programbench-pro-to-evaluate-coding-agents-ability-to-build-real-world-software-from-scratch-302974304.html)
- [ProgramBench Pro paper (arXiv 2612.33947)](https://arxiv.org/abs/2612.33947)
- [The Decoder: AI agents cloning open-source software without source code](https://the-decoder.com/researchers-test-ai-agents-on-cloning-popular-open-source-software-without-source-code/)
- [mlq.ai: AI agents rebuild apps like Zotero and Audacity from behavior alone](https://mlq.ai/news/ai-agents-rebuild-apps-like-zotero-and-audacity-from-behavior-alone-top-score-69)
- [letsdatascience: ProgramBench Pro tests whether AI agents can rebuild 37 apps](https://letsdatascience.com/news/programbench-pro-tests-whether-ai-agents-can-rebuild-37-apps-0f930a3c)
- [cryptobriefing: Claude Sonnet 5.5 tops ProgramBench Pro](https://cryptobriefing.com/claude-sonnet-5-5-tops-programbench-pro)
- [BenchLeader AI coding benchmark overview (ProgramBench Pro listing)](https://www.benchleader.com/benchmarks/coding)
- [SWE-bench official leaderboards.json (no-change reference)](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json)
- [BenchLeader LMArena Agent Index (no-change reference)](https://www.benchleader.com/benchmarks/lmarena_agent_index)
- [BenchLeader LMArena Coding (no-change reference)](https://www.benchleader.com/benchmarks/lmarena_text_coding)
