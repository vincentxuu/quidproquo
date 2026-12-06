---
title: "AI Agent GitHub Digest — 2026-11-29"
date: 2026-11-29
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, mcp-server, coding-agent, pydantic-ai]
lang: en
description: "A CLI gets a coding agent to rewrite only the slowest 5% of your program and verify it against replayed real calls, while enterprise systems and AI-spend governance grow their own MCP servers"
tldr: "fast-anything profiles your app, has a coding agent port only the slowest functions to Rust, and verifies the port by replaying real calls; sap-data-mcp and traxagent push MCP into SAP's enterprise systems and multi-vendor AI-spend governance. Pydantic AI v2.77.0 renames the Pax session store to SqliteSessionStore, and browser-use 1.0.9 fixes Claude prompt caching that was silently doing nothing over OpenRouter and Bedrock."
series:
  name: "AI Agent GitHub Digest"
  order: 106
---

> :globe: [中文版](/posts/daily/2026-11-29-ai-agent-github-digest)

## Today's Theme

Today's thread is agent tooling turning on its own performance problems: fast-anything has a coding agent find the slowest 5% of a program's functions and rewrite them to Rust itself, verifying each one behaves the same; agy-fast batches high-frequency search, multi-file edits and checks inside Google Antigravity into single MCP calls, cutting the round trips an agent waits on. On the other side, MCP keeps reaching further into enterprise data (SAP) and cost governance (AI spend tracking) — the protocol is moving from wiring up individual tools to wiring into systems companies already run.

## Trending Repos

### fast-anything ★ 4,660

[GitHub](https://github.com/EL4CTEO/fast-anything)　·　Rust　·　MIT

- **What it is**: A CLI that wraps however you already run your app (`python app.py`, `node app.ts`, etc.), profiles it to find the slowest functions, hands them one at a time to a coding agent (`--agent claude` or `codex`) to port to Rust, then replays real recorded calls to verify the output matches exactly before swapping it in.
- **Why it matters**: Most "let AI rewrite this to Rust" tools rewrite the whole thing and are hard to verify. fast-anything instead touches only the slow part, keeps a toggle to switch each port back off, and verifies not with a handful of hand-written tests but by replaying up to 500 real calls (including edge cases like NaN and ±infinity) — and deliberately holds back one in five calls from the agent so it can't game the answer. Created on 11/21, it's already topped Trendshift's daily Rust ranking in under two weeks.
- **Tech stack**: Rust (the ported output) + a Node/Cargo CLI, works with any agent that reads a prompt on stdin, including Claude Code and Codex.
- **How hard to adopt**: Medium — `npm i -g @el4cteo/fast-anything` once Rust's toolchain is installed, but you need to know your app's actual entry-point command before `scan` works.

---

### agy-fast ★ 2,384

[GitHub](https://github.com/INK-Q/agy-fast)　·　TypeScript　·　MIT

- **What it is**: A local MCP plugin for Google Antigravity (Google's agentic coding tool, CLI name `agy`) that batches high-frequency searches, multi-file edits and build/test checks into single MCP calls, without touching Antigravity's native UI, diff viewer or safety checks.
- **Why it matters**: The author published the actual methodology — after analyzing 55 real sessions and 8,446 LLM turns, they found most wall-clock time wasn't lost to generation speed but to structural waste like the fixed per-turn wait and the same file being split across several edits, so the plugin batches an average of 4.89 actions per MCP call. Quantifying the bottleneck before cutting is more convincing than just claiming "faster."
- **Tech stack**: TypeScript (zero dependencies, pre-built ESM), with optional ripgrep for faster local search.
- **How hard to adopt**: Low — a one-line install script or `npx -y agy-fast install`, effective from the next session; it also runs as a standard MCP stdio server for any other host.

---

### sap-data-mcp ★ 191

[GitHub](https://github.com/w1ccc/sap-data-mcp)　·　Python　·　MIT

- **What it is**: A read-only MCP server that lets AI assistants (Claude, Cursor, etc.) query SAP S/4HANA directly — orders, invoices, stock, open vendor items — across RFC/BAPI, private-cloud OData and public-cloud Released API access paths, with 412 read-only tools registered in total.
- **Why it matters**: The two things people fear most about plugging an agent into an enterprise system are "it changes the wrong data" and "credentials pass through the AI." This project narrows the scope deliberately: a strict read-only allowlist (98 whitelisted RFC functions), credentials kept only in a local config file, every call written to an audit log, and even "not found" split into not_found/partial/error states so the AI can't guess. Compared to the toy APIs most MCP server demos use, this one actually digs into the real boundary problem of an existing enterprise system.
- **Tech stack**: Python + PyRFC/SAP NW RFC SDK for the RFC service, OData V2/V4 over HTTPS for the other two.
- **How hard to adopt**: Medium — needs Python 3.12 and connection details for the target SAP system (the RFC service also needs the SAP NW RFC SDK installed separately), but the config files and examples are complete.

---

### traxagent-claude-plugin ★ 171

[GitHub](https://github.com/ccarter01011/traxagent-claude-plugin)　·　Python　·　MIT

- **What it is**: A Claude Code plugin plus a read-only MCP server that pulls AI spend from Anthropic, OpenAI and Gemini APIs plus Claude Code/Cursor into one place, so you can ask in plain language "which team spent the most last week" or "which API key is burning the most Opus," and get a ranked list of cost fixes back.
- **Why it matters**: The more AI tools a team uses, the more spend scatters across half a dozen vendor dashboards, each blind to the rest. This plugin turns "observability" into something the agent itself can be asked about and act on — it can even have Claude open a PR with the recommended config change, turning observability from a dashboard you read into something the agent fixes.
- **Tech stack**: Claude Code Plugin + MCP (`https://www.traxagent.io/mcp`); the same read-only server also works from ChatGPT, Cursor and VS Code.
- **How hard to adopt**: Low — the built-in command shows your own local Claude Code usage with no account needed; only cross-team rollups require connecting a TraxAgent account.

## Notable Releases

### Pydantic AI v2.77.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.77.0)

- **What changed**: Added SQLite, Postgres and MongoDB backends for `ConversationStore`; the former Pax session store is formally renamed `SqliteSessionStore` (`ConversationConflict` → `SessionConflict`); skill-catalog loading now skips unreadable or broken skills by default, with a new `SkillCatalog.advice` reporting what got skipped.
- **Breaking changes**: Yes, but cushioned — the old names `SqliteConversationStore`/`ConversationConflict` still import, just with a `HarnessDeprecationWarning`; the real removal comes in a later release.
- **What it means for you**: If you use the Pax session store, there's no rush, but switch the imports to the new names and clear the deprecation warning while you're at it. If you wrote your own skill-catalog loading logic and relied on "unreadable means it errors" to catch config problems, note that the new default skips silently — check `SkillCatalog.advice` instead.

---

### browser-use 1.0.9

[Release Notes](https://github.com/browser-use/browser-use/releases/tag/1.0.9)

- **What changed**: Added `rotate_proxy(country=None)` — the same cloud browser gets a new exit IP while keeping its tabs, cookies and logins, with the agent switching at most once per site when it detects an IP block; across 11 sites known to block cloud browsers, the official test pass rate went from 48% to 62%. Also fixed Claude prompt caching doing nothing over the OpenRouter and Bedrock routes (every step was re-billing the whole prompt before this).
- **Breaking changes**: None.
- **What it means for you**: If you reach Claude through OpenRouter or Bedrock, upgrading means prompt caching actually works, and your bill should drop immediately. If a target site keeps blocking your agent's IP, you can call `rotate_proxy` directly instead of managing your own proxy pool.

## Today's Takeaway

I used to think the bottleneck in "let AI rewrite slow code to Rust" tools was generation quality — whether it writes it correctly. Looking at fast-anything's verification mechanism changed that: the real bottleneck is proving the new and old behavior match. Its answer is replaying real recorded calls instead of letting the agent write its own tests, and deliberately holding back some calls so the agent can't game them. That same suspicious-by-design approach to agent workflows shows up in agy-fast too, just from the other direction — publish the real performance numbers first, then cut.

## References

- [EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything)
- [INK-Q/agy-fast](https://github.com/INK-Q/agy-fast)
- [w1ccc/sap-data-mcp](https://github.com/w1ccc/sap-data-mcp)
- [ccarter01011/traxagent-claude-plugin](https://github.com/ccarter01011/traxagent-claude-plugin)
- [Pydantic AI v2.77.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.77.0)
- [browser-use 1.0.9 Release Notes](https://github.com/browser-use/browser-use/releases/tag/1.0.9)
