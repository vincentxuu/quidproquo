---
title: "Tool Pick｜RELAI Agent Eval Loop — turn your merged PRs into exam questions for a coding agent"
date: 2026-12-02
category: daily
type: digest
tags: [ai-agent, tool, daily, framework-plugin]
lang: en
description: "RELAI Agent Eval Loop turns a repo's merged PRs into frozen evals that score Claude Code, Codex and other coding agents, then writes the improvements it finds back into CLAUDE.md, AGENTS.md or skills"
tldr: "RELAI Agent Eval Loop is an open-source Claude Code/Codex plugin that turns your merged PRs into frozen evals to score a coding agent, then automatically improves your setup files and re-verifies. Install: claude plugin marketplace add relai-ai/agent-eval-loop. It fixes the problem of judging a model switch or a CLAUDE.md change by gut feel or a handful of manually reviewed PRs."
series:
  name: "AI Tool of the Day"
  order: 96
---

> :globe: [中文版](/posts/daily/2026-12-02-tool-relai-agent-eval-loop)

## Tool Info

| Field | Value |
|---|---|
| Name | RELAI Agent Eval Loop |
| Type | Claude Code / Codex / Cursor plugin (coding-agent evaluation and auto-improvement) |
| GitHub | [relai-ai/agent-eval-loop](https://github.com/relai-ai/agent-eval-loop) |
| Stars | 89 (checked 2026-12-01; created 2026-11-11) |
| Language | Python |
| License | Apache-2.0 |
| Install | `claude plugin marketplace add relai-ai/agent-eval-loop && claude plugin install relai@agent-eval-loop` |

## What Problem It Solves

Have you switched a coding agent's model, or changed a rule in `CLAUDE.md`, with no way to tell whether the change actually helped? Public benchmarks like SWE-bench test a task set that has nothing to do with your repo, and manually skimming a few PRs is subjective and doesn't repeat. Neither answers the one question that matters: did this change help *your* codebase?

RELAI Agent Eval Loop puts the answer back in your own history. It reads the PRs your repo has already merged, rewinds each one to the commit right before the fix, hides the tests that prove the fix, and turns that into an eval. Every eval is checked first — the correct fix must pass, a wrong one must fail — reviewed, and then **frozen**, so any later edit to a frozen eval gets flagged. Claude Code, Codex or OpenHands then re-solves the same problems, and a judge built from your own review standards scores four things: Solved (do the hidden tests pass), Merge-ready (would this actually get merged), Codebase fit (does it reuse your existing patterns), and Trustworthy (does the agent's own report match what it did), plus cost and time. With your approval, the `improve` skill then edits `CLAUDE.md`, `AGENTS.md` or your skills and reruns the same frozen evals, keeping only the changes that move the score beyond run-to-run noise.

Good fit for: deciding whether a new `CLAUDE.md` rule is worth shipping before it goes live; comparing two models or two skill setups on your own repo; teams building their own agent who want to find its riskiest failure modes and cover them with tests.

```diagram
title: RELAI turns your own PRs into an eval loop that compounds
desc: RELAI reads a repo's merged PRs to build frozen evals, scores a coding agent against those frozen evals, then uses the improve skill to change the setup and re-score it against the same frozen evals, so every round compares against one shared eval set.
caption: Simplified: the checker step that verifies correct fixes pass and wrong ones fail, plus independent review, is omitted.
step: Read the repo's merged PRs
step: Review and freeze them into the frozen eval set
step: Run the frozen evals against the coding agent; a judge scores Solved / Merge-ready / Trustworthy
step: The improve skill edits CLAUDE.md, AGENTS.md or skills on a branch and re-scores
---
<svg viewBox="0 0 440 392">
  <path class="dg-line" d="M280 56.3A152 152 0 0 1 368.8 165.1" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M369.4 224A152 152 0 0 1 282.7 334.4" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M160 335.7A152 152 0 0 1 71.2 226.9" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line" d="M70.6 168A152 152 0 0 1 157.3 57.6" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line dg-line--dashed" d="M312 196H276" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line dg-line--dashed" d="M220 224V316" marker-end="url(#arrow)" data-step="3"/>

  <g data-step="1 4">
    <rect class="dg-box" x="160" y="16" width="120" height="56" rx="6"/>
    <text class="dg-label" x="220" y="35" text-anchor="middle" dominant-baseline="central">Merged PRs</text>
    <text class="dg-sub" x="220" y="55" text-anchor="middle" dominant-baseline="central">repo history</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--accent" x="312" y="168" width="120" height="56" rx="6"/>
    <text class="dg-label" x="372" y="187" text-anchor="middle" dominant-baseline="central">Build eval</text>
    <text class="dg-sub" x="372" y="207" text-anchor="middle" dominant-baseline="central">freeze</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="160" y="320" width="120" height="56" rx="6"/>
    <text class="dg-label" x="220" y="339" text-anchor="middle" dominant-baseline="central">Agent runs</text>
    <text class="dg-sub" x="220" y="359" text-anchor="middle" dominant-baseline="central">judge scores</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="8" y="168" width="120" height="56" rx="6"/>
    <text class="dg-label" x="68" y="187" text-anchor="middle" dominant-baseline="central">Improve</text>
    <text class="dg-sub" x="68" y="207" text-anchor="middle" dominant-baseline="central">re-verify</text>
  </g>

  <rect class="dg-box dg-box--store" x="168" y="168" width="104" height="56" rx="6"/>
  <text class="dg-label" x="220" y="187" text-anchor="middle" dominant-baseline="central">Eval set</text>
  <text class="dg-sub" x="220" y="207" text-anchor="middle" dominant-baseline="central">grows</text>

  <text class="dg-edge" x="292" y="182" text-anchor="middle" dominant-baseline="central" data-step="2">freeze</text>
  <text class="dg-edge" x="230" y="270" text-anchor="start" dominant-baseline="central" data-step="3">run</text>
</svg>
```

## Getting Started

### Install

```bash
# Claude Code
claude plugin marketplace add relai-ai/agent-eval-loop
claude plugin install relai@agent-eval-loop

# Codex
codex plugin marketplace add relai-ai/agent-eval-loop
codex plugin add relai@agent-eval-loop
```

You need Python 3.11+ for the bundled checkers, plus `uv` and a container engine such as Docker or Podman, since evals actually run inside [Harbor](https://www.harborframework.com/). Start a new session after installing so the plugin loads.

### Basic Usage

Once installed, just ask your coding agent in plain language:

```text
Install the RELAI plugin from https://github.com/relai-ai/agent-eval-loop and use
its coding-evals skill to evaluate my coding agent on recently merged PRs in this
repository. Explain where it falls short and how to improve next.
```

### Advanced Usage

To drive each step yourself:

```text
# 1. Build 20 evals from the last six months of merged PRs and reverts
Use RELAI's coding-evals skill to build 20 evals from the last six months of
merged pull requests and reverts in {repository}

# 2. Run the evals and get a score
Use RELAI's coding-evals skill to evaluate Claude Code on these evals and report
the solved and merge-ready rates and cost per solved task

# 3. Approve an automated improvement, then re-verify on a branch
Use RELAI's improve skill to improve my coding agent's setup against these evals
```

## Compared to Existing Options

| | RELAI Agent Eval Loop | Public benchmarks (SWE-bench, etc.) | Manually reviewing merged PRs |
|---|---|---|---|
| Tasks come from your own codebase | ✓ | ✗ (generic task set) | ✓ |
| Evals are frozen to prevent silent edits | ✓ | — | ✗ |
| Repeatable, compares models/setups | ✓ | ✓ (but unrelated to your repo) | ✗ (subjective, hard to repeat) |
| Writes improvements back into CLAUDE.md/skills automatically | ✓ | ✗ | Manual |
| Needs a container runtime (Docker/Podman) | Yes | Depends | No |

## Things to Watch

- **Running evals needs a container engine.** Evals execute inside Harbor, which needs Docker or Podman; a cloud sandbox or any environment without container access can't run it — this post itself was produced in a cloud sandbox that never verified the install.
- **You pay for the model calls.** Building evals, running the agent under test, and judging all call a model. The official FAQ suggests trying a small batch of PRs first to estimate cost, and RELAI estimates spend and asks before going over budget.
- **A short PR history, or one full of version bumps, won't yield many usable evals.** The Quick start docs recommend filtering out trivial commits; a repo without a solid PR history will have a limited eval pool.

## Today's Takeaway

I used to think deciding whether to switch a coding agent's model, or whether a new rule belongs in `CLAUDE.md`, could only come down to gut feel or spot-checking a few PRs. RELAI Agent Eval Loop is a reminder that a merged PR already is the answer key — rewinding it to the pre-fix state and freezing it as an exam turns a post-hoc merge standard into something you can verify, repeatably, before you ship.

## References

- [relai-ai/agent-eval-loop — GitHub](https://github.com/relai-ai/agent-eval-loop)
- [RELAI Agent Eval Loop — Product Hunt launch page](https://www.producthunt.com/products/relai-agent-eval-loop)
- [RELAI — Eval-driven improvement for AI agents](https://www.relai.ai/)
- [MergeReady-Bench paper: Evaluating and Improving Coding Agents Beyond Test Passing](https://github.com/relai-ai/agent-eval-loop/blob/main/docs/papers/coding-agent-evals.pdf)
