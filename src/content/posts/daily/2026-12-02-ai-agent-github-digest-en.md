---
title: "AI Agent GitHub Digest — 2026-12-02"
date: 2026-12-02
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, llm-training, ci-cd-agent, claude-code]
lang: en
description: "A from-scratch model-training tutorial, an app-store-rejection skill, and a CI-fixing agent all trended today — while Claude Code's new release widens the hooks its own plugin ecosystem can grab"
tldr: "MiniMind trains a 64M model from scratch for about three dollars in two hours; app-store-compliance turns App Store and Google Play rejection rules into a Claude Code skill; OpenSRE has grown into a CI-fixing agent that plugs into Datadog, Grafana and Slack; Claude Code v2.1.333 expands the mod/plugin API and lets /code-review follow a project's own REVIEW.md."
series:
  name: "AI Agent GitHub Digest"
  order: 109
---

> :globe: [中文版](/posts/daily/2026-12-02-ai-agent-github-digest)

## Today's Highlight

Today's trending repos span three very different layers of agent work: MiniMind teaches you to train a model from zero and actually see what's being computed; app-store-compliance turns "why your app gets rejected" into a skill an agent can look up; and OpenSRE sends an agent to go fix a broken CI run. On the same day, Claude Code's new release adds more hooks for plugins built around exactly these kinds of workflows.

## Trending Repos

### minimind ★ 74,211

[GitHub](https://github.com/jingyaogong/minimind)　·　Python　·　Apache-2.0

- **What it is**: A complete tutorial project for training a 64M-parameter language model from scratch — about three dollars and two hours for one SFT epoch on a single RTX 3090 — covering pretraining, SFT, LoRA, RLHF (DPO), RLAIF (PPO/GRPO/CISPO), MoE, tool use and agentic RL end to end.
- **Why it matters**: Most "train an LLM" tutorials just have you import a training framework. MiniMind implements every stage's core algorithm in plain PyTorch, with no high-level abstraction in the way. It compresses a model's whole lifecycle into something an ordinary GPU can finish in two hours — useful if you want to see how RLHF and agentic RL are actually written, not just call an API that already does it.
- **Tech stack**: Native PyTorch implementations + the full MoE/LoRA/DPO/PPO/GRPO family + a Hugging Face model collection
- **Getting started**: Medium — needs a reasonably capable GPU (the project uses an RTX 3090); the docs are thorough but running the full pipeline takes time

---

### app-store-compliance ★ 10,118

[GitHub](https://github.com/mjmirza/app-store-compliance)　·　Shell　·　OpenRoots ORA 2.3

- **What it is**: An open playbook for pre-submission app review, covering 128 documented App Store and Google Play rejection patterns with fixes, plus 117 tracked regulatory deadlines (EU AI Act, DSA, COPPA, various age-rating laws) — packaged as a Claude Code skill.
- **Why it matters**: Most pre-submission checklists are documents meant for humans to read. This one turns the rules into something a coding agent can check against while it's actually writing code — change a privacy permission or a data-collection path, and the agent can look up whether that change trips a specific rejection pattern, instead of finding out only after Apple or Google bounces the build. The tracked list of regulatory deadlines is also something most teams never maintain on their own.
- **Tech stack**: Shell scripts for pre-submission scanning + a Markdown rule base + a Claude Code skill definition
- **Getting started**: Low — clone it and read the rules as a website, or drop the skill folder into your agent's skills directory

---

### opensre ★ 17,255

[GitHub](https://github.com/Tracer-Cloud/opensre)　·　Python　·　Apache-2.0

- **What it is**: An open-source CLI agent that reads a failed CI run, traces the cause, and pushes a fix for you to review. It can plug into Datadog, Grafana, GitLab CI and Slack alerts, and is self-hosted with your own models.
- **Why it matters**: The gap between "CI went red" and "why, and how do I fix it" usually means paging through logs by hand. OpenSRE automates that step, but deliberately proposes a fix for review rather than auto-committing it — a human checkpoint on an agent that's allowed to touch CI configuration. The project first showed up in this series three months ago as a scored RCA-benchmark framework; it's since grown real integrations with Datadog, Grafana, GitLab CI and Slack, which is a much more concrete direction.
- **Tech stack**: CLI agent + self-hosted models + Datadog/Grafana/GitLab CI/Slack integrations
- **Getting started**: Medium — still public alpha, and it only becomes useful once it's wired into your own observability and alerting stack

## Notable Releases

### Claude Code v2.1.333

[Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.333)

- **Key changes**: `/code-review` now follows a `REVIEW.md` in the repository's default branch for project-specific review rules; Claude can stop one running agent in a workflow while the others keep going; a large batch of mod (plugin) API additions landed too — `claude_code.plugin_event` sends plugin records to your OpenTelemetry collector, `/plugin` gained a Built-in tab listing built-in plugins and whether an organization has locked them on or off, and state can be marked `lasts: "transcript"` so it survives resume, fork, rewind and compaction.
- **Breaking changes**: None — this batch is additive; the official changelog lists no breaking changes.
- **Impact**: If you're building a Claude Code mod or plugin, this release opens up several new hooks (`session.end` gained an `unload` reason, and `$.ui.render` lets a mod draw a component other mods can wrap or restyle). For most users, the more visible change is that `/code-review` can now follow a project's own `REVIEW.md` instead of having review rules baked into a prompt.

## Today's Takeaway

I used to treat "teach someone to train a model from scratch" and "give an agent one more vertical skill" as unrelated kinds of projects — one educational, one a tool. Looking at MiniMind, app-store-compliance and OpenSRE side by side, they turn out to sit on the same axis: first understand how a model actually gets trained, then feed an agent a domain's rules as a skill, then let the agent actually touch your CI and fix things itself. Knowledge, rules and action — missing any one of those three layers, "the agent actually helps" doesn't hold up.

## References

- [MiniMind — GitHub](https://github.com/jingyaogong/minimind)
- [app-store-compliance — GitHub](https://github.com/mjmirza/app-store-compliance)
- [OpenSRE — GitHub](https://github.com/Tracer-Cloud/opensre)
- [Claude Code v2.1.333 Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.333)
