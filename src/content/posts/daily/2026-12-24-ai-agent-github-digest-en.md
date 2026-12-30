---
title: "AI Agent GitHub Digest — 2026-12-24"
date: 2026-12-24
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, coding-agent, mcp, agent-protocol]
lang: en
description: "New repos today: the Rust coding-agent harness fcode, PCP (agents operate apps through a single link), and Bob, a 3D engine built for agents; Pydantic AI 2.84.0 removes a batch of old arguments."
tldr: "fcode syncs its CLI, TUI and desktop app through one Rust daemon and event journal; PCP lets an agent read and write an app through a single HTTPS link; Pydantic AI v2.84.0 ships with Harness 1.0 and removes several old argument aliases, so callers need updating before upgrading."
series:
  name: "AI Agent GitHub Digest"
  order: 131
---

> :globe: [中文版](/posts/daily/2026-12-24-ai-agent-github-digest)

## Highlights

The common thread today is "less for the agent to install." fcode shrinks a coding agent into one native Rust program, PCP needs no SDK or plugin (just a link), and Bob is a 3D engine in a single 1.16 MB file. Separately, Pydantic AI follows Harness 1.0 by clearing out old arguments, the only update today that requires you to change code.

## Trending Repos

### ftooling/fcode ★ 349

[GitHub](https://github.com/ftooling/fcode)　·　Rust　·　AGPL-3.0-or-later

- **What it is**: A native Rust coding-agent harness. The CLI, terminal TUI, Tauri desktop app, MCP and ACP all sit on one engine.
- **Why it matters**: Most coding agents are a Node.js or Python loop wrapped around shell calls. In fcode a single daemon owns an append-only SQLite journal, and every interface syncs against it. File writes use line-number-plus-hash anchors and are refused if the file changed since it was read, with an automatic checkpoint before each edit. The built-in `/swarm` combines an orchestrator, a planner, a critic from a different model family and git-worktree workers. Startup time, memory and edits-per-second are the README's own numbers; I did not rerun them. The license is AGPL, so read it before adopting at work.
- **Tech stack**: Rust, Ratatui, Tauri v2, SQLite
- **Difficulty**: Medium. It picks up keys from env vars or a local Ollama, but swarm and the desktop app take time to learn.

---

### thom-heinrich/piratecontextprotocol ★ 452

[GitHub](https://github.com/thom-heinrich/piratecontextprotocol)　·　Python　·　MIT

- **What it is**: Pirate Context Protocol (PCP), which lets an AI agent read and write your app through plain HTTPS links, with no plugin or SDK.
- **Why it matters**: MCP needs client support; PCP bets that almost every agent can open a link. You set each link to read-only or read/write, and the first page lists the available data and actions. The README itself admits it writes over GET, which is bad practice by normal web-security standards, so it fits test data and controlled setups only. It also offers a 60-minute no-signup temporary workspace and can map an MCP server's read results onto links.
- **Tech stack**: Python 3.11+, an HTTPS/GET protocol, optional Docker
- **Difficulty**: Low. `pcp cockpit` gives you a dashboard, but think through what happens if a link leaks.

---

### Bndrwe/bob ★ 3,405

[GitHub](https://github.com/Bndrwe/bob)　·　Python (per repo language tag)　·　MIT

- **What it is**: A 3D modeling, lighting and rendering engine for AI agents, in one file with no dependencies.
- **Why it matters**: The design centers on feedback: every part returns compact checks (closed solid, holes, volume, size, parts that almost touch) so the agent can find and fix its own mistakes, and the language spec (`bob spec`) is about 1,000 tokens. The README claims large speedups over Blender, but that is on its own 31-part benchmark set, not a general result. It also runs as an MCP server.
- **Tech stack**: Single static binary, CPU path tracing, MCP
- **Difficulty**: Low. Paste the README's install prompt to your coding agent; macOS and Windows go through Docker or WSL.

---

### web-casa/divemakeup ★ 1,386

[GitHub](https://github.com/web-casa/divemakeup)　·　Go　·　Apache-2.0

- **What it is**: A roughly 30 MB cross-platform desktop assistant in Go with real-time voice and on-screen annotation, positioned as an open-source alternative to OpenAI Skydive.
- **Why it matters**: It is read-only by default; actually controlling the computer has to be enabled separately. You bring your own model keys (Qwen, Gemini Live, OpenAI, Ollama) and it supports MCP. Open-source copies of Skydive-style computer-use assistants have multiplied this week; this one's difference is writing "read-only by default" into its design docs. The project is new and I did not assess its maturity.
- **Tech stack**: Go, built with CGO=0
- **Difficulty**: Medium. You supply model keys and grant screen-recording and accessibility permissions on each OS.

## Notable Releases

### Pydantic AI v2.84.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0)

- **Key changes**: Pydantic AI Harness and Pax 1.0 ship with this version; Claude Opus 5.6 and Sonnet 5.6 are supported; tools that leave a run are recorded and later calls refused, and stay withdrawn after compaction; capabilities can use `CompactionSurvival` to choose which records survive compaction.
- **Breaking changes**: Yes. Harness 1.0 removes old argument aliases, and passing an old name now raises `TypeError`. Examples: `BoxdSandbox(auto_suspend_timeout=)` becomes `idle_timeout`, `ExaAgent(timeout_ms=)` becomes `timeout` in seconds, `Researcher(subagents=)` becomes `sub_agents`. `DynamicWorkflow.reveal()` is renamed `reveal_permanently()` with no alias. The Peers API is rebuilt around `PeerNetwork`; the old `PeerConnection` and `PeerInbox` raise `ImportError`.
- **Impact on you**: If you use Harness, search for these old argument names before upgrading and change them. A few switch units (milliseconds to seconds, minutes to seconds) and won't error, so convert the numbers yourself.

## Takeaway

I assumed MCP would be the single route for connecting agents to things. Today PCP bets on the lowest common denominator, a link, and fcode bets on one native program. Both reduce what the agent side must install; the costs are a cruder security model for one and a stricter license (AGPL) for the other.

## References

- [ftooling/fcode](https://github.com/ftooling/fcode): source for the architecture, /swarm and performance numbers (all README claims)
- [thom-heinrich/piratecontextprotocol](https://github.com/thom-heinrich/piratecontextprotocol): PCP links and GET-write description
- [Bndrwe/bob](https://github.com/Bndrwe/bob): Bob features and benchmark description
- [web-casa/divemakeup](https://github.com/web-casa/divemakeup): read-only default and BYOK model description
- [Pydantic AI v2.84.0 release notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0): feature and breaking-change list
- [GitHub search API: repos created after 2026-12-16 with topic:ai-agent / topic:mcp](https://docs.github.com/en/rest/search/search#search-repositories): source for star and license fields
