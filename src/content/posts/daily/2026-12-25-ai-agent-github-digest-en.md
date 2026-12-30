---
title: "AI Agent GitHub Digest — 2026-12-25"
date: 2026-12-25
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, mcp, agent-security, voice-agent]
lang: en
description: "New repos today lean toward making agents safer and easier to query: agentaudit scans a repo before you open it, pretrain-index is an MCP knowledge base on pre-training, and Dardo drives a Mac by voice."
tldr: "agentaudit flags auto-run settings and risky MCP servers before you open an unfamiliar repo; pretrain-index turns pre-training techniques into a knowledge base queryable over MCP; Dardo operates a Mac by voice and screen. No framework update today requires code changes."
series:
  name: "AI Agent GitHub Digest"
  order: 132
---

> :globe: [中文版](/posts/daily/2026-12-25-ai-agent-github-digest)

## Highlights

Each of today's three repos fills one gap in the agent workflow: a risk check before opening an unfamiliar repo, structured knowledge for agents to query, and desktop control without an API. All three treat MCP or agent configuration as a first-class concern.

## Trending Repos

### Sudhendra/pretrain-index ★ 1.8k

[GitHub](https://github.com/Sudhendra/pretrain-index)　·　TypeScript　·　CC0 1.0

- **What it is**: A Markdown-first knowledge base on pre-training: technique specs, milestone recipes, diagnostic playbooks, and frontier-lab hardware and training dossiers, with an evidence tier on every claim.
- **Why it matters**: It is built for agents to query, not for people to skim. It offers 15 read-only MCP tools (local stdio or remote Streamable HTTP), a REST API and an `AGENTS.md` guide. To answer "has this training trick been replicated?", you can plug it in instead of scraping papers yourself.
- **Tech stack**: Node.js 22 built-in `node:sqlite` + SQLite FTS5 + Hono + Cloudflare Pages/Workers
- **Difficulty**: Low — connect the remote MCP endpoint to query; self-hosting needs Node 22.12+. Spot-check the content yourself; the README only says each claim carries an evidence tier.

---

### abdelrahmanwesamgad/agentaudit ★ 244

[GitHub](https://github.com/abdelrahmanwesamgad/agentaudit)　·　Rust　·　MIT + Commons Clause

- **What it is**: A read-only CLI that scans a cloned repo's config files before you open it in VS Code, Cursor or an AI coding agent.
- **Why it matters**: Agent tooling config (hooks, MCP servers, permissions, `.vscode/tasks.json`) can itself run things automatically, a new risk surface when opening an unfamiliar repo. It covers Claude Code, Codex, Cursor, Windsurf, Gemini and Copilot settings, reports HIGH/MEDIUM/LOW, executes nothing, makes no network connection, never prints a secret's value, and exits with code 1 on any HIGH finding, so it fits in CI.
- **Tech stack**: Rust, no third-party dependencies
- **Difficulty**: Low — `brew install` or a prebuilt binary. Note the license is MIT plus Commons Clause (no selling); versions up to v0.1.26 were plain MIT.

---

### manurueda/dardo ★ 158

[GitHub](https://github.com/manurueda/dardo)　·　Rust　·　MIT

- **What it is**: A voice-and-screen agent for macOS: you speak, it looks at the screen, clicks, types, and checks the action worked.
- **Why it matters**: Speech recognition runs locally, and the "brain" is swappable (a Claude plan, a ChatGPT plan, a local model, or an API key). Risky actions such as sending, deleting or closing ask for spoken confirmation, and other agents can call it over MCP.
- **Tech stack**: Rust + ONNX speech models + Claude Code / Codex CLI backends
- **Difficulty**: Medium — needs Apple silicon, macOS 14+ and a paid Claude plan; the README says it has so far run on one Mac only, and the Windows and Linux builds have not been tried on a real desktop.

## Notable Releases

No significant framework update today. I checked the release feeds for Pydantic AI, Claude Code, LangGraph, Mastra and CrewAI: Pydantic AI v2.84.0 (Dec 22) was covered yesterday; LangGraph 1.3.6 (Dec 22) adds TranscriptChannel search text and fixes lost messages; Claude Code v2.1.358 (Dec 24) only changes the Git Bash `rm` check on Windows; the latest Mastra and CrewAI releases are older than 48 hours.

## Takeaway

I used to think agent security was mostly about runtime sandboxes. agentaudit is a reminder that the risk starts the moment you open a repo: config files are instructions the agent will read and run. The check belongs after clone and before open.

## References

- [Sudhendra/pretrain-index](https://github.com/Sudhendra/pretrain-index): MCP tool count, license and stack (self-reported in the README)
- [abdelrahmanwesamgad/agentaudit](https://github.com/abdelrahmanwesamgad/agentaudit): scan scope, output and license notes
- [manurueda/dardo](https://github.com/manurueda/dardo): how it works, requirements and validation scope (self-reported in the README)
- [Pydantic AI releases](https://github.com/pydantic/pydantic-ai/releases): v2.84.0 release date
- [Claude Code releases](https://github.com/anthropics/claude-code/releases): v2.1.358 changes
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases): 1.3.6 changes
- [GitHub search API: repos created after 2026-12-18 with topic:ai-agent / topic:mcp](https://docs.github.com/en/rest/search/search#search-repositories): source for star counts and license fields
