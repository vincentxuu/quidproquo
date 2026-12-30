---
title: "AI Agent GitHub Digest — 2026-12-05"
date: 2026-12-05
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-security, mcp-server, claude-code]
lang: en
description: "Today's new entrants on the trending charts share a theme: keeping agents fast without letting them run wild — a scanner that audits the agent's own config, a project board that hard-codes 'agents can't close their own tickets'"
tldr: "safe-anything and clara showed up the same week, and together they're a reminder that the common security hole is the agent's own config, not a tricked model; forma replaces a 953MB headless Blender install with a 1.7MB pure-Rust engine built for agents; Claude Code v2.1.336 fills in custom base URLs and IdP sign-in for enterprise admin console orgs."
series:
  name: "AI Agent GitHub Digest"
  order: 112
---

> :globe: [中文版](/posts/daily/2026-12-05-ai-agent-github-digest)

## Today's Highlight

A handful of unrelated new repos landed on the trending charts today, and they circle the same question: how do you let an agent move fast without losing control of it? safe-anything scans your agent's own configuration alongside your code — the secrets in `.mcp.json`, the hook that pipes to `sh`. clara hard-codes that an agent can't mark its own ticket done or swap out its reviewer, instead of leaving that to prompt discipline. unprompted exists specifically to stop agents from converging on the same statistically average web design. forma is a different angle on the same instinct — a 1.7MB pure-Rust engine standing in for the 953MB headless Blender stack agents used to need.

## Trending Repos

### forma ★7,334 (2 days old)

[GitHub](https://github.com/wrong-nebula/forma)　·　Rust　·　GPL-3.0

- **What it is**: A pure-Rust rewrite of a headless 3D modeling engine for AI agents, replacing the usual approach of driving Blender through Python's `bpy`.
- **Why it matters**: The author benchmarked the same models across 9 labs: the `bpy` route needs a 953MB install and a 1.3-second cold start, while forma's native binary is 1.7MB with a 15ms cold start and a 900-token MCP tool schema. For a workflow that spins up many agent sessions to do CAD work, the savings are in startup time and context budget, not raw throughput.
- **Tech stack**: pure-Rust geometry kernel + CLI/WASM + 4-tool MCP server
- **Getting started**: Easy — `npx forma-3d` or `cargo build --release` both work, no GPU required

---

### safe-anything ★1,003 (12 days old)

[GitHub](https://github.com/erkamyaman/safe-anything)　·　Rust　·　MIT

- **What it is**: A security scanner that checks both your code and your AI agent's own configuration — SQL injection and leaked secrets as usual, plus tokens sitting in `.mcp.json`, hooks that pipe `curl` into `sh`, and skills that can read `~/.ssh`.
- **Why it matters**: Most static analysis tools only look at code. This one treats the agent's config as a first-class attack surface — the demo run scans OWASP Juice Shop plus a set of agent configs with the usual mistakes baked in, finding 67 issues across 1,195 files in 0.03 seconds.
- **Tech stack**: 100% Rust, 110 rules, 9 languages, 15 lockfile formats
- **Getting started**: Easy — `cargo install safe-anything` or `npx safe-anything .`, no config, no account, nothing uploaded

---

### clara ★835 (8 days old)

[GitHub](https://github.com/sherwinvishesh/clara)　·　TypeScript　·　Apache-2.0

- **What it is**: Project management for teams where people and coding agents work side by side. The board is just a folder of Markdown files in the repo; people use a CLI or web board, agents claim tickets over MCP and work in their own git worktree before handing the work back for review.
- **Why it matters**: It hard-codes that an agent can't mark its own work done or change who reviews it, instead of relying on the prompt to behave. Handing in a ticket automatically writes a note of what changed and what questions came up, linked to the ticket and the code — so the next conversation doesn't start from zero.
- **Tech stack**: Node 22+, 19 MCP tools, importers for Jira, Linear, GitHub Issues and 4 more
- **Getting started**: Medium — the "board as Markdown" model takes a moment to get used to, but there's no server, no database, and it works the moment you run it locally

---

### unprompted ★641 (5 days old)

[GitHub](https://github.com/mocasus/unprompted)　·　JavaScript　·　MIT

- **What it is**: A tool built specifically to catch the fact that AI-written web pages all look the same — purple-to-pink gradients, glowing blur orbs, four-point sparkle badges, three identical rounded cards — stripping them out with a 67-rule filter, then applying one of 7 real design directions (with Tailwind v4 and shadcn exports).
- **Why it matters**: Most "AI design systems" only do half the job — handing the agent a template. This one does the other half too: filtering out the agent's statistical-average aesthetic first. It even catches copywriting clichés (the "this isn't just a minor patch" style of contrast sentence) and performance numbers nobody actually measured.
- **Tech stack**: zero-dependency Node.js CLI + 5-tool MCP server + Tailwind v4/shadcn exporter
- **Getting started**: Easy to medium — the CLI and pre-commit hook drop in directly; customizing the visual direction means writing or extracting a `DESIGN.md`

## Notable Releases

### Claude Code v2.1.336

[Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.336)

- **Key changes**: Organizations managed through Anthropic's Enterprise Admin Console can now apply hooks and a status line straight from the console, set a custom base URL for Bedrock/Vertex/Foundry connections, and sign in to a Bedrock proxy through an identity provider; `/help`'s command list gained search; mods picked up `$.process.open` (a long-lived child process) and `view.isScrolledBack`.
- **Breaking changes**: None — this release is mostly additions and fixes, with nothing listed that changes existing behavior.
- **Impact**: If you don't sign in through the enterprise admin console, this one barely touches you. If you manage an org account, the custom base URL and IdP sign-in options were missing pieces worth upgrading for.

## What I Learned Today

I used to think "agent security" was mostly about prompt injection or data leaving the sandbox. But safe-anything and clara showing up the same week is a reminder that the more common hole is the agent's own configuration — a pre-approved Bash permission, a hook that pipes into `sh`, a commit nobody reviewed. Those are easier to overlook than a tricked model, and easier for a scanner to catch red-handed.

## References

- [forma — GitHub](https://github.com/wrong-nebula/forma)
- [safe-anything — GitHub](https://github.com/erkamyaman/safe-anything)
- [clara — GitHub](https://github.com/sherwinvishesh/clara)
- [unprompted — GitHub](https://github.com/mocasus/unprompted)
- [Claude Code v2.1.336 Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.336)
