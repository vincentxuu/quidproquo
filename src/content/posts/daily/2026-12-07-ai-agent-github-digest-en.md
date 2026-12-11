---
title: "AI Agent GitHub Digest — 2026-12-07"
date: 2026-12-07
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, mcp, skills, generative-ui]
lang: en
description: "Andrew Ng's OpenWorker gained 498 stars in a day, and a skill that teaches agents to treat folders as architecture gained 2,810; no new framework releases in the last 48 hours"
tldr: "Today's trending theme is writing less code: icm-architect replaces orchestration code with folder structure, OpenWorker open-sources a desktop agent together with a Harness SDK, and OpenUI lets models stream interfaces directly. No watchlist framework shipped a release in the last 48 hours."
series:
  name: "AI Agent GitHub Digest"
  order: 114
---

> :globe: [中文版](/posts/daily/2026-12-07-ai-agent-github-digest)

## Highlights

Several of today's trending repos point the same way: replacing what used to need orchestration code with something else. icm-architect swaps multi-agent frameworks for folder structure and markdown, OpenUI lets a model stream an interface through a compact language, and OpenWorker ships a desktop app and a Harness SDK together. Frameworks were quiet: the latest release of every repo on the watchlist predates 12/4, so nothing falls inside the 48-hour window.

## Trending Repos

### RinDig/icm-architect ★ 7,022 (+2,810)

[GitHub](https://github.com/RinDig/icm-architect)　·　Python　·　MIT

- **What it is**: An agent skill that designs any process into an "ICM workspace", or restructures an existing folder into one.
- **Why it matters**: The claim is that numbered folders carry sequencing, directory hierarchy scopes context, and markdown files hold state, so a single agent reading the right files at the right moment replaces the orchestration code of a multi-agent framework. Every step ends at a check, and the result is validated with a "walk test": an agent with no memory must orient, act and report status from the files alone. The method comes from an arXiv paper.
- **Tech stack**: Agent Skills format (`SKILL.md`), plain markdown, optional standard-library Python scripts
- **Difficulty**: Low. Drop the folder into your agent's skills directory and say "ICM this"; Codex, Gemini CLI, Claude Code and Cursor are supported.

---

### andrewyng/openworker ★ 21,259 (+498)

[GitHub](https://github.com/andrewyng/openworker)　·　Python　·　MIT

- **What it is**: Andrew Ng's open-source desktop "AI coworker" app, plus a Harness SDK for building your own agent apps.
- **Why it matters**: Most agent repos give you one side or the other; this one gives both the product and the layer beneath it. The desktop app takes your own model key or local Ollama, can run commands inside an NVIDIA OpenShell sandbox, and lets you choose which actions need approval. The SDK handles the agent loop, tool calls, approvals, streaming and durable sessions. The desktop app is in open beta, with security coworkers shipping first.
- **Tech stack**: TypeScript SDK (npm `@openworkerai/harness-sdk`), Rust engine, MCP, OpenShell sandbox
- **Difficulty**: Low for the desktop app (download and run); medium for the SDK, which you integrate into your own app.

---

### ChromeDevTools/chrome-devtools-mcp ★ 61,267 (+405)

[GitHub](https://github.com/ChromeDevTools/chrome-devtools-mcp)　·　TypeScript　·　Apache-2.0

- **What it is**: An MCP server that lets coding agents drive Chrome DevTools.
- **Why it matters**: It is one of the few MCP servers on the board with a steady release cadence. v1.15.0 (12/2) adds an agents plugin marketplace and a Codex plugin manifest, plus `--idleTimeout`, which closes or disconnects an idle browser and stops the CLI daemon, addressing the long-standing problem of it staying open and eating resources.
- **Tech stack**: MCP SDK, Chrome DevTools Protocol, TypeScript
- **Difficulty**: Low. Most MCP clients need one config entry.

---

### thesysdev/openui ★ 19,043 (+1,055)

[GitHub](https://github.com/thesysdev/openui)　·　TypeScript　·　MIT

- **What it is**: A compact streaming-first language (OpenUI Lang) that models use to output interfaces, which the front end renders as tokens arrive.
- **Why it matters**: You define the allowed component library, it generates the system prompt from that library, and the model can only compose screens from those components instead of free-form HTML. The project says it uses up to 67% fewer tokens than JSON. The core is framework-agnostic, with first-party runtimes for React, Vue, Svelte and Angular.
- **Tech stack**: OpenUI Lang, React/Vue/Svelte/Angular renderers, CLI scaffolder
- **Difficulty**: Low. `npx @openuidev/cli@latest create --name genui-chat-app` produces a working example.

## Notable Releases

No significant framework updates today.

On the watchlist, LangGraph 1.2.25 (12/1), Mastra core (12/2), Agno v3.3.0 (12/2), browser-use 1.0.11 (12/2), Claude Code v2.1.337 (12/4), and CrewAI 1.15.50 and Pydantic AI v2.79.0 (12/4) all fall outside the 48-hour window; the last two were already covered yesterday.

## Takeaway

I used to assume the core of multi-agent architecture was orchestration code. icm-architect gaining nearly 2,800 stars in a day suggests some people are redefining it as "how you lay out files". That is unproven: all I have is the repo's own description and the authors' paper, with no third-party comparison. If it holds, though, an agent's "architecture" becomes something you can review as a folder tree.

## References

- [GitHub Trending — daily](https://github.com/trending?since=daily)
- [RinDig/icm-architect — GitHub](https://github.com/RinDig/icm-architect)
- [Interpretable Context Methodology: Folder Structure as Agent Architecture — arXiv](https://arxiv.org/abs/2603.16021)
- [andrewyng/openworker — GitHub](https://github.com/andrewyng/openworker)
- [ChromeDevTools/chrome-devtools-mcp — GitHub](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- [chrome-devtools-mcp releases](https://github.com/ChromeDevTools/chrome-devtools-mcp/releases)
- [thesysdev/openui — GitHub](https://github.com/thesysdev/openui)
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases)
- [Mastra releases](https://github.com/mastra-ai/mastra/releases)
- [Agno v3.3.0 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.0)
- [browser-use releases](https://github.com/browser-use/browser-use/releases)
- [Claude Code releases](https://github.com/anthropics/claude-code/releases)
