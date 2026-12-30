---
title: "AI Agent GitHub Digest — 2026-12-23"
date: 2026-12-23
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, computer-use, coding-agent, agent-security]
lang: en
description: "Today's trending list has NVIDIA's computer-use research toolkit NOCA, the AI security scanner OpenHack, and the Rust multi-agent coding harness jcode; Claude Code also updated for Opus 5.6 and Sonnet 5.6."
tldr: "NVIDIA open-sourced NOCA, which runs a computer-use agent in a sandbox and keeps an inspectable record; OpenHack does AI source scans and pentests, gained about 1,088 stars in a day, but is now AGPL; Claude Code v2.1.354 adds Opus 5.6 and Sonnet 5.6 and changes several default model behaviors."
series:
  name: "AI Agent GitHub Digest"
  order: 130
---

> :globe: [中文版](/posts/daily/2026-12-23-ai-agent-github-digest)

## Highlights

Today's theme is putting agents in an inspectable environment: NOCA runs a computer-use agent on an isolated machine and records what it does, OpenHack points AI at vulnerability hunting, and jcode lets several coding agents in one repo notify each other. Meanwhile Claude Code shipped with Opus 5.6 and Sonnet 5.6 and changed a number of defaults.

## Trending Repos

### NVIDIA/NOCA

[GitHub](https://github.com/NVIDIA/NOCA)　·　Python (agent)　·　Apache-2.0

- **What it is**: NVIDIA's open-source computer-use agent and CLI that operates desktops, browsers and terminals on isolated target machines.
- **Why it matters**: The README positions it as a toolkit for studying secure computer use, not a finished product. The agent runs inside an NVIDIA OpenShell sandbox, the target machine is separate, and you can inspect tool approvals, recorded actions and outcomes. Listed results (with Claude Opus 5.5): OSWorld 1.0 full success 88.1% (90.8% with partial credit) and WebArena-Verified 76.4%. The same table shows OSWorld 2.1 full success at only 44.4%, a gap worth noting. These are the README's own numbers; I did not rerun them.
- **Tech stack**: Python agent, NVIDIA OpenShell sandbox
- **Difficulty**: Medium — you need a target machine (VM) and a sandbox; there is an official quickstart

---

### openhackai/OpenHack ★ 4,779 (+1,088)

[GitHub](https://github.com/openhackai/OpenHack)　·　TypeScript　·　AGPL-3.0-only

- **What it is**: A locally run AI security scanner that reviews source code and pentests running web apps you are authorized to test.
- **Why it matters**: Candidate findings are challenged by a separate step and then judged on evidence; in pentests a separate agent reproduces each finding and writes a proof of concept. The README is explicit that source-scan results are AI reviews, not proven runtime exploits, and that source excerpts are sent to your chosen AI provider. Mind the license: the current version is AGPL-3.0-only, while v2.0.0 and earlier MIT revisions keep their original terms. Read it before adopting inside a company.
- **Tech stack**: TypeScript; Docker sandbox for pentests; API key or a Codex / Claude Code subscription
- **Difficulty**: Low — a `curl` install script, no account needed (per the README)

---

### 1jehuang/jcode

[GitHub](https://github.com/1jehuang/jcode)　·　Rust　·　license not checked

- **What it is**: A coding-agent harness written in Rust, built so several agents share one background process.
- **Why it matters**: The "Swarm" feature is the point: agents in the same repo are managed by one server, and when agent A edits a file agent B has read, the server notifies B, which can inspect the diff. Agents can also spawn sub-agents, turning the main agent into a coordinator. A "self-dev" mode lets it modify and reload its own source. It supports Claude OAuth, OpenAI Codex OAuth and other providers. I did not test it; performance claims are the README's.
- **Tech stack**: Rust
- **Difficulty**: Low — one-line install script on macOS/Linux

## Notable Releases

### Claude Code v2.1.354

[Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.354)

- **Key changes**: Adds Claude Opus 5.6 (`claude-opus-5-6`) and Sonnet 5.6 (`claude-sonnet-5-6`), both 1M context, priced in the notes at $4/$20 and $2/$10 per million tokens; adds `sandbox.filesystem.ask` so sandboxed commands prompt before opening paths not yet allowed; adds sending local files to connectors and saving files connectors offer (Team/Enterprise owners must enable it).
- **Breaking changes**: None labeled, but many default behaviors change: saved Opus 5.5 / Sonnet 5.5 picks move to 5.6, effort resets to medium on 5.6, and the default Opus requires data retention unless your organization is confirmed for zero data retention; Enterprise has 5.6 off until an admin enables it.
- **What to do**: On Bedrock, Vertex or Foundry, confirm you have 5.6 quota first, otherwise requests fail or hang; pin models with `ANTHROPIC_DEFAULT_OPUS_MODEL` and `ANTHROPIC_DEFAULT_SONNET_MODEL`. To stay on 5.5, use `/model claude-opus-5-5`.

---

The latest releases of the other frameworks (LangGraph 1.3.5, Mastra, CrewAI 1.15.54, Pydantic AI v2.83.0) are older than 48 hours, so they are not listed today.

## Takeaway

I assumed the contest for computer-use agents was about whose score is highest. NOCA's README shows 88.1% and 44.4% side by side, a reminder that one agent can score very differently across benchmark versions; the real selling point is the sandbox and the auditable record.

## References

- [GitHub: NVIDIA/NOCA (README, benchmarks, license)](https://github.com/NVIDIA/NOCA)
- [GitHub: openhackai/OpenHack (scan flow, data handling, license)](https://github.com/openhackai/OpenHack)
- [GitHub: 1jehuang/jcode (Swarm and providers)](https://github.com/1jehuang/jcode)
- [GitHub Release: Claude Code v2.1.354](https://github.com/anthropics/claude-code/releases/tag/v2.1.354)
- [GitHub release feed: LangGraph](https://github.com/langchain-ai/langgraph/releases)
- [GitHub release feed: CrewAI](https://github.com/crewAIInc/crewAI/releases)
- [GitHub release feed: Pydantic AI](https://github.com/pydantic/pydantic-ai/releases)
- [GitHub Trending (captured 2026-12-22)](https://github.com/trending?since=daily)
