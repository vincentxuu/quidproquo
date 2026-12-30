---
title: "Tool of the Day | Omega — an always-on multi-agent framework open-sourced today: the process doesn't die, the goal doesn't either"
date: 2026-12-10
category: daily
type: digest
tags: [ai-agent, tool, daily, sdk]
lang: en
description: "Future AGI open-sourced Omega on GitHub today: an always-on multi-agent framework in TypeScript + Python where agents are goal-driven, keep running across crashes, and ship with a memory layer, 400 connectors plus an MCP router, and 33 model providers, under Apache-2.0. Note it launched today with 14 stars, and every performance number is the vendor's own claim, not yet independently verified"
tldr: "Omega is an always-on agent framework open-sourced today by Future AGI: you hand it a goal and a budget, and it decomposes the mission, delegates to specialists and keeps running across crashes, with a built-in Omega Memory and a virtual MCP router. Install the CLI with one command and run omega chat (an echo backend lets you try it with zero API keys). Apache-2.0. Every eye-catching number (-82% prompt tokens, benchmark first places) is the vendor's own claim, not yet independently verified — sandbox it first."
series:
  name: "AI Tool of the Day"
  order: 104
---

> :globe: [中文版](/posts/daily/2026-12-10-tool-omega-agent-framework)

## Tool info

| Item | Value |
|---|---|
| Name | Omega (future-agi/omega) |
| Type | Agent framework (TypeScript + Python SDK) |
| GitHub | [future-agi/omega](https://github.com/future-agi/omega) |
| Stars | 14 (first day after launch, public on 2026-12-10) |
| Language | TypeScript, Python |
| License | Apache-2.0 |
| Install | `curl -fsSL https://raw.githubusercontent.com/future-agi/omega/main/scripts/install-remote.sh \| sh -s -- --github` |

## What problem it solves

You have probably hit this: an agent run gets killed halfway, the session drops, and hours of work vanish — or what you actually wanted was never "one question, one answer" but "here is a goal, keep pushing it for the next few days and come find me only when you need a human." Most current agent frameworks are designed for single-turn chat: you prompt, it answers, the process dies. Long-running, multi-role, interruptible work (an always-on ops crew, a research team that runs across days) sits outside their assumptions.

Omega positions itself the other way around: goal-driven and ever-running. It decomposes a mission into parallel tracks, delegates to specialist roles and adapts around obstacles, surviving crashes via durable workflows and tenant leases. Its wake-up sources are webhooks, Slack/WhatsApp messages, schedules and sleep-time memory dreaming — not your next prompt. Team collaboration builds in shared spend budgets, live steering and structured debate.

Memory is the other headline: Omega Memory claims 30 pluggable stores, a 10M+-token horizon and zero vector DB (with opt-in BAR-Mem reconstructive retrieval). On tools, it claims 400 open-source connectors plus a virtual MCP router (a claimed -82.04% prompt tokens), 33 model providers, and isolated Docker/browser/desktop execution sandboxes.

## Quick start

### Install

```bash
# Official one-line installer (from GitHub Releases, SHA-256 verified, self-updating to ~/.local/bin/omega)
curl -fsSL https://raw.githubusercontent.com/future-agi/omega/main/scripts/install-remote.sh | sh -s -- --github

# Or build from source (needs Node >= 22.18)
git clone https://github.com/future-agi/omega.git && cd omega && pnpm install && pnpm build
```

The npm package (`@future-agi/omega`) is, per the README, publishing next; use one of the routes above today.

### Basic usage

```bash
# Zero-key smoke test: the echo backend calls no model, just proves the CLI works
echo "hello there" | omega chat --backend echo --json

# With a real model connected, the interactive TUI:
omega chat
```

The project's hero demo is an always-on SRE crew: three agents (SRE, Reviewer, Developer) investigate a checkout outage in parallel, dynamically spawn a specialist squad when the first lead proves downstream, and deliver the root cause inside one shared budget — scripted stand-ins play the models, but the multi-agent orchestration, delegation and budget engine are real code.

### Advanced usage (optional)

```bash
# Full Docker stack: server :4100, visual Studio :4110
docker compose up --build -d
docker compose exec omega-studio cat /data/serve-token   # Studio bearer token
```

## Compared with existing tools

| | Omega | LangGraph | CrewAI |
|---|---|---|---|
| Execution model | Always-on, goal-driven, survives crashes | Graph state machine, checkpoint resume | Role-based crews, task flows |
| Memory | Built-in Omega Memory (pluggable stores) | External or self-built store | External or self-built |
| Tool access | 400 connectors + virtual MCP router | MCP/tool functions assembled by hand | Tools assembled by hand |
| Language | TypeScript + Python SDK | Python | Python |

The difference is not whose agent is smarter; it is the assumption. LangGraph's strength is drawing the flow as an auditable graph; Omega bets that "agents will extend their own working hours, so your framework has to outlive them first." For work that runs across days (always-on monitoring, multi-day research), that is the right question; for step-by-step auditable workflows, the graph still wins on practicality.

## Caveats

- **Launched today**: the repo was created on 2026-12-10, with 14 stars and 5 forks; every number in the README (memory horizon, -82.04% prompt tokens, first places across 20 benchmark suites) is the vendor's claim. The README itself discloses that raw benchmark artifacts are not committed to the repo and that the memory first places require an opt-in flag (`reconstructive: true`, off by default). Test it in a sandbox with the echo backend and small tasks before any adoption talk.
- **Bring your own attack-surface discipline**: an always-on agent that executes tools and can be woken by webhooks and messages needs stricter permission design than a normal CLI. Actually enable its sandboxes (Docker, read-only-root sandbox) and do not hand it production keys for a first try.
- **Installer risk**: the one-line `curl | sh` install is the fastest path, but the script went public today — read `scripts/install-remote.sh` before running it, or build from source.

## What I learned today

I used to evaluate agent frameworks by "whose loop is smarter." This one swaps the axis to "whose framework lives longer": does the process die, does state survive a crash, can the task be woken by events. When the time scale of work stretches from minutes to days, framework differences stop being about model capability and become about survivability — a lesson in getting the ordering right that I only learned today.

## References

- [GitHub: future-agi/omega (README, including the 60-second quickstart and architecture notes)](https://github.com/future-agi/omega)
- [GitHub: future-agi/omega releases (installer and versions)](https://github.com/future-agi/omega/releases)
- [GitHub API: future-agi/omega repo metadata (created date, stars, license)](https://api.github.com/repos/future-agi/omega)
