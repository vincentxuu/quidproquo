---
title: "AI Agent GitHub Digest — 2026-12-08"
date: 2026-12-08
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, inference, security, browser-automation]
lang: en
description: "A local inference engine, a red-team agent and a website-to-CLI tool trend together; Agno 3.3.1 adds MCP Tasks and elicitation"
tldr: "Today's trending theme is agent infrastructure: Magnitude runs large models on ordinary machines using RAM and SSD, OpenCLI turns websites into CLIs agents can call, and Decepticon is an open-source red-team agent. On the framework side, Agno 3.3.1 adds MCP Tasks and elicitation."
series:
  name: "AI Agent GitHub Digest"
  order: 115
---

> :globe: [中文版](/posts/daily/2026-12-08-ai-agent-github-digest)

## Highlights

No new agent framework made today's list; the focus is on what surrounds agents. Magnitude tackles models that don't fit in VRAM, OpenCLI tackles how agents operate websites reliably, and Decepticon hands a whole red-team workflow to an agent. On the framework side, Agno 3.3.1 shipped on 12/7 with MCP Tasks and elicitation, the only feature release on the watchlist inside the 48-hour window.

## Trending Repos

### magnitudedev/magnitude ★ 11,517 (+1,026)

[GitHub](https://github.com/magnitudedev/magnitude)　·　Rust　·　license not individually checked

- **What it is**: An open-source inference engine that spreads a model across GPU, RAM and SSD so ordinary Macs and PCs can run large models.
- **Why it matters**: Most local inference tools stall when the model is bigger than VRAM. Magnitude streams experts from RAM and SSD and compiles kernels for your exact chip, then connects in one click to agents such as Pi, OpenCode, Hermes and Codex. Stars are climbing fast, but so far there is only the README's own claims and no third-party benchmarks, so test speed and quality trade-offs yourself.
- **Tech stack**: Rust engine; Apple Silicon, NVIDIA, AMD, Intel and CPU-only
- **Difficulty**: Low. Installers for each platform, plus a CLI install script for servers.

---

### jackwener/OpenCLI ★ 32,095 (+138)

[GitHub](https://github.com/jackwener/OpenCLI)　·　JavaScript　·　license not individually checked

- **What it is**: Turns any website into a CLI and lets an agent operate pages through your logged-in Chrome.
- **Why it matters**: It gives agents a fixed JSON command surface: success returns `{ ok: true, data }`, failure returns an error with a code and hint, which is steadier than letting an agent rediscover a page each time. Built-in adapters cover Bilibili, Zhihu, Reddit, HackerNews, Twitter/X and more, and sites without one can be driven with `opencli browser` (click, fill, extract). The latest version changed CLI syntax and JSON output, so check old scripts.
- **Tech stack**: Node.js CLI, Chrome extension, the `opencli-browser` and `opencli-adapter-author` skills
- **Difficulty**: Medium. You install an npm package and a Chrome extension, and should weigh what a logged-in session exposes.

---

### BitterSecurity/Decepticon ★ 8,406 (+751)

[GitHub](https://github.com/BitterSecurity/Decepticon)　·　Python　·　license not individually checked

- **What it is**: An open-source autonomous red-team agent that runs its full environment locally with Docker Compose.
- **Why it matters**: It is more than "run nmap and write a report": the default stack starts LiteLLM, PostgreSQL, Neo4j, LangGraph and a sandbox, with BloodHound CE, Sliver C2 and Ghidra started on demand. It also exposes an MCP server for Claude Code or Codex. The README notes a rewrite in Rust and a desktop app in preparation. It is an offensive tool; use it only in authorized environments.
- **Tech stack**: LangGraph, LiteLLM, PostgreSQL, Neo4j, Docker Compose, MCP
- **Difficulty**: Medium. Needs Docker and a model API key; `decepticon onboard` walks through setup.

## Notable Releases

### Agno v3.3.1

[Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.1)

- **Key changes**: `MCPTools(elicitation_handler=...)` lets an MCP server ask the user for extra input mid tool call; `MCPTools(enable_tasks=True)` runs slow tools as MCP Tasks and sends `tasks/cancel` on timeout or cancellation; `AgentOSAuth` lets MCP clients sign in through Agno.
- **Breaking changes**: None listed in the release notes. The built-in MCP sign-in page now asks for an email by default, so different people on the same MCP client get separate identities; set `require_email=False` to keep a shared identity.
- **What to do**: If you expose AgentOS over MCP, check the sign-in flow after upgrading before turning on Tasks.

---

### langgraph-cli 0.5.0

[Release Notes](https://github.com/langchain-ai/langgraph/releases)

- **Key changes**: A CLI minor-version bump on 12/7; the visible change list is mostly dependency updates and a Dockerfile Hadolint warning fix.
- **Breaking changes**: None listed in the change list I read; see the release page for the full notes.
- **What to do**: Only relevant if you build containers with the `langgraph` CLI; LangGraph itself has no new release.

## Takeaway

I assumed competition in agent tooling centered on frameworks, but none of today's three repos is one: one manages inference resources, one manages website interfaces, one manages a whole task environment. Agno's update is also about MCP protocol details. The differences seem to be moving toward protocols and surroundings, though this is one day's list and not a trend conclusion.

## References

- [GitHub Trending — daily](https://github.com/trending?since=daily)
- [magnitudedev/magnitude — GitHub](https://github.com/magnitudedev/magnitude)
- [jackwener/OpenCLI — GitHub](https://github.com/jackwener/OpenCLI)
- [BitterSecurity/Decepticon — GitHub](https://github.com/BitterSecurity/Decepticon)
- [Agno v3.3.1 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.1)
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases)
- [CrewAI releases](https://github.com/crewAIInc/crewAI/releases)
- [Pydantic AI releases](https://github.com/pydantic/pydantic-ai/releases)
- [Mastra releases](https://github.com/mastra-ai/mastra/releases)
- [browser-use releases](https://github.com/browser-use/browser-use/releases)
- [Claude Code releases](https://github.com/anthropics/claude-code/releases)
