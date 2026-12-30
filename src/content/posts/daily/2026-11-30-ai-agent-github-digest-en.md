---
title: "AI Agent GitHub Digest — 2026-11-30"
date: 2026-11-30
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, mcp-server, agent-security, sandbox]
lang: en
description: "AG2 1.4.0 switches OpenAI's default to the Responses API and patches two security holes, while the agent toolchain starts making follow-through the default — from microVM desktop sandboxes to exploit tests for security findings"
tldr: "AG2 1.4.0 switches OpenAIConfig's default to OpenAI's Responses API and patches two security issues; agent-desktop-fleet spins up microVM-backed computer-use sandboxes in bulk, and cybedefend won't call a security finding real until it's written as a runnable exploit test."
series:
  name: "AI Agent GitHub Digest"
  order: 107
---

> :globe: [中文版](/posts/daily/2026-11-30-ai-agent-github-digest)

## Today's Highlight

On the framework side, the theme is convergence toward official interfaces — AG2 1.4.0 switches `OpenAIConfig`'s default to OpenAI's Responses API and closes two security holes along the way. On the repo side, the agent toolchain is making "follow-through" and "self-proof" the default instead of just handing back something that looks done: agent-desktop-fleet spins up computer-use sandboxes in bulk on microVMs, 100x-engineer-skill adds formal verification to coding agents, and cybedefend won't count a security finding as real until it's written as a runnable exploit test.

## Trending Repos

### CodeGeek04/agent-desktop-fleet ★203 (launched 11/27)

[GitHub](https://github.com/CodeGeek04/agent-desktop-fleet)　·　Go　·　Apache-2.0

- **What it is**: `adf` is a CLI that spins up many lightweight, isolated Linux desktops (Xvfb + openbox + Firefox) at once, letting any MCP-capable agent control mouse and keyboard and take screenshots over MCP tools, plus a console to watch every desktop live.
- **Why it matters**: Most computer-use agent demos run one desktop at a time. This project bets on volume instead — each desktop is a copy of the same microVM template, boots in about a second, and shares the template's memory until something actually changes, so you can run dozens of desktops in parallel across multiple agents. It deliberately stays infrastructure-only (desktop lifecycle, control tools, console); you bring your own agent.
- **Tech stack**: Go CLI + smolvm microVMs + MCP tools.
- **Getting started**: Medium — works on Apple Silicon Macs and Linux (needs KVM); run `adf doctor` to check hardware virtualization support before you start.

---

### DeadInternetStudios/100x-engineer-skill ★2,223 (launched 11/23)

[GitHub](https://github.com/DeadInternetStudios/100x-engineer-skill)　·　JavaScript　·　MIT

- **What it is**: An open-source skill for Claude Code, Cursor, Codex and Pi that splits a task into small blocks, requires each block to answer six questions — state, transitions, preconditions, postconditions, invariants, liveness — then builds a small model from those answers and exhaustively checks every reachable state, printing the shortest failing path when something breaks.
- **Why it matters**: Most "let the agent say it's done" workflows rely on a handful of hand-written tests or a second model eyeballing the result. This project makes formal verification the default step, not an opt-in. The author's own numbers: 136B tokens burned in 30 days, over 1,000 PRs shipped, rollback rate under 2% — a rare case of packaging formal methods into an agent's everyday workflow.
- **Tech stack**: Node.js ≥22 runtime for the skill, which generates small state models for exhaustive checking; compatible with Claude Code, Cursor, Codex and Pi's skill mechanisms.
- **Getting started**: Medium — run `/100x-setup` after install, but you need to actually understand how to answer the "six questions" well, or the verification won't mean much.

---

### CybeDefend/cybedefend ★165 (launched 11/23)

[GitHub](https://github.com/CybeDefend/cybedefend)　·　TypeScript　·　AGPL-3.0

- **What it is**: Type `/cybedefend` in your coding agent and it runs open-source scanners plus a proprietary AI scanner to find security flaws, has the agent judge each finding against your actual code, then answers "SHIP" or "NOT YET" with a list of what to fix.
- **Why it matters**: Most AI security scanners just hand you a list of "maybe vulnerable" findings. This project adds one more step — the AI scanner writes each finding as a runnable exploit test inside your own test suite, turning "is this really a vulnerability" into a fact you can run, not a guess from the model. Behind it sits a self-hostable platform with a dashboard, a policy engine, and an MCP server you can wire into existing pipelines.
- **Tech stack**: TypeScript + an open-source scanner pipeline + a proprietary AI scanner + an MCP server; the whole stack is self-hostable.
- **Getting started**: Medium — the command-only `/cybedefend` experience depends on whether your coding agent supports mounting external commands; the dashboard and policy engine require self-hosting the full AppSec platform.

---

### meka-im/google-trends-for-agent ★57 (launched 11/25)

[GitHub](https://github.com/meka-im/google-trends-for-agent)　·　TypeScript　·　MIT

- **What it is**: An open-source Google search-trends tool for AI agents. The CLI is `gtfa`, and it also ships a local MCP server, `gtfa-mcp`, which calibrates daily search-volume figures against 59 Google Ads anchors instead of the 0–100 relative index Google Trends' web UI shows.
- **Why it matters**: Existing tools like `pytrends` mostly scrape the web UI and return relative popularity, not real volume. This project takes a different approach — calibrating against known ad benchmarks to back out something close to an absolute daily search-volume number, which matters more for agents that need numbers to act on rather than just a trend direction. It also supports routing through Apify's cloud egress to get around regional limits.
- **Tech stack**: TypeScript + Node.js ≥20, with an optional cloud egress (residential proxy) through an Apify Actor.
- **Getting started**: Low — `npm install -g` gives you both the CLI and the MCP server, and no API key is needed when running on local egress.

## Notable Releases

### AG2 1.4.0

[Release Notes](https://github.com/ag2ai/ag2/releases/tag/v1.4.0)

- **Key changes**: `OpenAIConfig` now defaults to OpenAI's Responses API (switch to `OpenAICompletionsConfig` to keep using Chat Completions), and the new default also turns on `store=True` response storage. The Anthropic integration now requires `anthropic>=2,<3` and drops `temperature`/`top_p`/`top_k`. The Gemini integration now requires `google-genai>=3.2` and defaults to the `v1` Developer API. The old task-delegation APIs — `Agent(assembly=...)`, `Agent(knowledge=...)`, `Agent(tasks=...)` — are all replaced by assembler middleware, `KnowledgePlugin`, and `Agent.as_tool()`.
- **Breaking changes**: Yes, and a lot of them — every item above is a breaking change, and the team shipped a dedicated 1.4 migration guide with before/after examples.
- **Impact on you**: If you're still on `OpenAIConfig`, `Agent(assembly=...)`, or older Anthropic/Gemini SDKs, read the migration guide before upgrading or your calls will fail outright. This release also fixes an ACP terminal-permission bug (it claimed terminal access was disabled but never actually rejected remote agent terminal requests) and a NUL-byte injection issue in Windows path checks — worth upgrading for the patches even if you're not ready to switch APIs yet.

## Today's Takeaway

I used to think the biggest lever for "AI security-scanning agents" was finding more vulnerabilities. Looking at cybedefend changed that — the real dividing line is proving the finding is real. Turning each finding into a runnable exploit test converts a judgment call into a yes/no test. That's the same design philosophy as 100x-engineer-skill replacing "ran a few tests, good enough" with formal verification: neither one trusts the agent when it says it's done — one just applies that distrust to security, the other to functional correctness.

## References

- [CodeGeek04/agent-desktop-fleet](https://github.com/CodeGeek04/agent-desktop-fleet)
- [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill)
- [CybeDefend/cybedefend](https://github.com/CybeDefend/cybedefend)
- [meka-im/google-trends-for-agent](https://github.com/meka-im/google-trends-for-agent)
- [AG2 1.4.0 Release Notes](https://github.com/ag2ai/ag2/releases/tag/v1.4.0)
