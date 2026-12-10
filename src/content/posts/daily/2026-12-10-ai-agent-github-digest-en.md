---
title: "AI Agent GitHub Digest — 2026-12-10"
date: 2026-12-10
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, mcp-server, agent-security]
lang: en
description: "Two Blender MCP projects passed a thousand stars within a week (one in Rust, one a Windows extension), GemBridge lets cloud web AIs operate your local repo directly, and mekiki blocks typosquatting fake packages before an agent installs them; HKUDS' Game-Anything hit 5,615 stars in four days, turning learning into agent-driven games"
tldr: "Today's thread is MCP landing on operations, not just data reads: two Blender MCP projects each passed a thousand stars within a week, GemBridge bridges Claude/Gemini Web back to your local repo over remote MCP + OAuth 2.1 with rollback points, and mekiki verifies packages before an agent installs them. On the framework side, Mastra 1.89.0 is the one release that matters (see today's framework post)."
series:
  name: "AI Agent GitHub Digest"
  order: 117
---

> :globe: [中文版](/posts/daily/2026-12-10-ai-agent-github-digest)

## Today's highlights

This week's MCP growth is not about yet another data source — it is about operations: Blender modeling flows, cloud web AIs operating local files, and a gatekeeper in front of agent package installs all shipped usable open-source implementations in the past few days, and the star momentum concentrates in exactly these "let the agent actually do things" projects. Read-only MCP servers are no longer news; the competitive point has moved to permissions, rollback and verification.

## Trending Repos

### HKUDS/Game-Anything ★ 5,615 (4 days old)

[GitHub](https://github.com/HKUDS/Game-Anything)　·　JavaScript / Python　·　MIT

- **What it is**: a learning platform that turns anything you want to learn into an interactive game, built on AGX, billed as an "agent-native gaming platform," open-sourced by the HKU data-science community team (HKUDS). The pitch is decisions and scenarios instead of memorized quizzes.
- **Why it matters**: the strongest star momentum on today's board (created Dec 6, 517 forks), and it is not another game-sample repo — its core design embeds knowledge in the rules of the game: every choice gets immediate feedback, replay adjusts strategy, and the agent's job is turning a topic into playable levels automatically. It bets on "agents generate and judge the learning content," a different cut from education tools that use LLMs as chat assistants. Feature claims are from the repo README; no independent usage reports yet.
- **Tech stack**: Node.js 20.10+, Python 3.10+, CI and a GameHub where players publish their own games
- **Getting started**: low — the README has a Quick Start, but generation quality still depends on the model you connect; confirm the loop with the built-in examples first.

---

### EL4CTEO/rust-blender-mcp ★ 1,190 (7 days old)

[GitHub](https://github.com/EL4CTEO/rust-blender-mcp)　·　Rust　·　Apache-2.0

- **What it is**: a Blender MCP server written in Rust, letting a model operate Blender 4.2+ modeling, materials, UVs, baking, animation, rendering and export through typed tool calls instead of writing Python scripts against the Blender API.
- **Why it matters**: the design point is transactional semantics — 21 typed tools, `batch` runs up to 200 operations per round trip all-or-nothing, every change is one undo step, replies carry a scene diff, failures roll back, and renders are checked before they count. The same week, another Blender MCP (Meshmuse, 1,424 stars) took the embedded-extension route: an AI assistant living inside the Blender window, checkpointing before every change, Windows-only, local or cloud models. Two routes both passing a thousand stars in a week says the demand for "agents operating professional software" is real; the difference is a server for external clients versus an assistant embedded in the software itself.
- **Tech stack**: Rust, Blender 4.2+, published to both crates.io and npm
- **Getting started**: medium — needs Blender 4.2+ and a connected MCP client; the all-or-nothing `batch` semantics suit long operation chains.

---

### mingzi206-gh/GemBridge ★ 313 (4 days old, updated today)

[GitHub](https://github.com/mingzi206-gh/GemBridge)　·　Python　·　MIT

- **What it is**: a remote MCP bridge that lets cloud web AIs (Gemini Web, Claude Web, Meta Muse) work directly on your local repositories over HTTPS: native `/mcp` (OAuth 2.1 + Bearer) plus an async task gateway, with automatic pre-mutation snapshots and one-click rollback.
- **Why it matters**: cloud web AIs run in isolated VMs that cannot reach your `localhost` by default, so bridges like this solve reachability and the permission boundary together. GemBridge needs only two Python dependencies (starlette, uvicorn), no custom domain, ships a loopback-only desktop console for workspaces, permissions, checkpoints and pairing codes, and can proxy your existing local stdio MCP servers. For anyone coding in a browser-hosted Claude Web while files stay local, it is one of the few designs that builds rollback points into the interface.
- **Tech stack**: Python 3.11+, starlette + uvicorn, PyPI package `gembridge`, one-line `uvx` launch
- **Getting started**: medium-low — two dependencies and `uvx gembridge up`, but understand the OAuth pairing and workspace permission model before exposing it anywhere.

---

### sahenjp/mekiki ★ 129 (6 days old)

[GitHub](https://github.com/sahenjp/mekiki)　·　Rust　·　MIT

- **What it is**: a gatekeeper that stops AI agents from installing typosquatted fake packages — MCP server, CLI and Agent Skill in one, with `mekiki hook` sitting in front of an agent's install commands and blocking names like `lodahs` with exit code 2.
- **Why it matters**: coding agents installing packages automatically is the smoothest path for supply-chain attacks — a model can read a malicious README and install on cue. mekiki moves verification to before execution: package existence and safety checks, real-data comparison of candidate repos (`mekiki compare`), whole-lockfile audits (`mekiki audit`), without sending your code or secrets anywhere. The install flow is designed for agents too (paste one prompt into Claude Code/Codex/Cursor and it self-configures the hook). Star count is modest, but the problem choice is precise: the more agents act on their own, the more necessary an install gatekeeper becomes.
- **Tech stack**: Rust, published on crates.io (`mekiki`), supports Claude Code/Codex/Cursor
- **Getting started**: low — `cargo binstall mekiki`, then `mekiki setup --client claude-code` and `--hook`.

## Notable Releases

### Mastra @mastra/core 1.89.0

[Release Notes](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.89.0)

- **Key changes**: run-level pinning for multi-server evented runs (the model is fixed at run start instead of switching mid-run), the Gateway credits API `fetchCredits()`, Factory boards driven by phase definitions, paged build-log APIs, and a configurable tool-approval card.
- **Breaking changes**: six, concentrated in `@mastra/client-js`'s `boardCatalog()` return shape, `@mastra/factory`'s `sourceClosed` option and retired review tools, the `@mastra/evals` import path, and the playground-UI credits slot (details in today's [framework post](/posts/daily/2026-12-10-framework-mastra-core-v1.89.0)).
- **What it means for you**: if you run Mastra on multiple replicas, this is worth the upgrade (it fixes silent mid-run model switching); single-server use can upgrade directly, handling only the Factory/UI compatibility points above.

## What I learned today

I used to assume MCP servers compete on tool count. The three MCP projects on today's board (Blender's transactional semantics, GemBridge's snapshots and rollback, mekiki's install gate) are competing on different faces of the same thing: once agents can act, rollback, permissions and verification are the product. Tool count is no longer the bar — the design that dares to hand over operational authority is.

## References

- [GitHub: HKUDS/Game-Anything (README and the AGX platform description)](https://github.com/HKUDS/Game-Anything)
- [GitHub: EL4CTEO/rust-blender-mcp (21 typed tools and batched transactions)](https://github.com/EL4CTEO/rust-blender-mcp)
- [GitHub: liebridunin1973/meshmuse (MCP assistant embedded in Blender)](https://github.com/liebridunin1973/meshmuse)
- [GitHub: mingzi206-gh/GemBridge (remote MCP bridge and rollback design)](https://github.com/mingzi206-gh/GemBridge)
- [GitHub: sahenjp/mekiki (install-gate hook and lockfile audit)](https://github.com/sahenjp/mekiki)
- [GitHub Release: Mastra December 9, 2026 (@mastra/core@1.89.0)](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.89.0)
