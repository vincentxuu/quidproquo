---
title: "AI Agent GitHub Digest — 2026-12-01"
date: 2026-12-01
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-ui-protocol, mcp-server, human-in-the-loop]
lang: en
description: "AG-UI freezes at 1.0 while Plannotator and n8n's Nod both turn 'wait for human approval' into a server-side rule — agent tooling is catching up on being watched"
tldr: "AG-UI Protocol froze at 1.0 and most major agent frameworks already support it; Plannotator (15.8k stars) and n8n's Nod (5.6k stars) each catch a different risk from autonomous agents — plan review and a pre-task confirmation; a new MCP server, DPOLens, lets coding agents check compliance clauses before writing code."
series:
  name: "AI Agent GitHub Digest"
  order: 108
---

> :globe: [中文版](/posts/daily/2026-12-01-ai-agent-github-digest)

## Today's Highlight

Today's thread is "keeping a human in the loop" — AG-UI froze the protocol that wires agents to frontends at 1.0, while Plannotator and n8n's Nod each catch the part of autonomous agent action that goes wrong the most: reviewing the plan, and asking before acting.

## Trending Repos

### plannotator ★15.8k (+1.6k this week)

[GitHub](https://github.com/backnotprop/plannotator)　·　TypeScript　·　Apache-2.0 / MIT

- **What it is**: A local, browser-based review layer that sits between an agent's plan mode or code review (Claude Code, Codex, and others) and you — it lays out the agent's plan, diff, or HTML artifact for you to annotate and comment on, then sends your feedback back to the agent with one click.
- **Why it matters**: Most agent tools make "wait for approval" a blocking dialog. Plannotator instead works like an inbox — the agent can end its current turn, and your decision gets sent back whenever you get to it. It also embeds in VS Code, saves to Obsidian/Notion, and can split a large diff into chapters for a guided review.
- **Tech stack**: Bun + each agent's own hook/plugin system (Claude Code hooks, Codex's Stop hook, OpenCode plugins) + a local HTTP server.
- **Getting started**: Low — a one-line curl install auto-detects installed agents and configures their hooks for you.

---

### stitch-skills ★14.8k

[GitHub](https://github.com/google-labs-code/stitch-skills)　·　TypeScript　·　Apache-2.0

- **What it is**: A library of Agent Skills maintained by Google Labs (not an officially supported product), paired with the Stitch MCP server, letting a coding agent drive Stitch directly — turning code into a design, and turning a design back into React, React Native, or shadcn-ui components.
- **Why it matters**: It follows the open Agent Skills standard, so Antigravity, Gemini CLI, Claude Code, and Cursor can all load it. Repackaging a tool you'd normally open in a browser into a set of skills an agent can call directly is a concrete example of a big company agentifying an existing product.
- **Tech stack**: Agent Skills standard + Stitch MCP server + React / React Native / shadcn-ui build skills.
- **Getting started**: Medium — you need the Stitch MCP server and account set up first, then install the matching plugin.

---

### nod ★5.6k

[GitHub](https://github.com/n8n-io/nod)　·　TypeScript　·　Apache-2.0

- **What it is**: A desktop agent from the n8n team with its own sandboxed computer and browser, built for errands that only get finished by actually logging into real websites — chasing an invoice, prepping a call brief, cancelling a trial.
- **Why it matters**: Unlike most chat-style agents, Nod's trust logic lives server-side, not in the prompt — every step that changes state on a website has to pass a policy check, and provider keys never enter the sandbox. The team's own benchmark reports a 98% task-completion rate and zero unsafe actions across 678 runs (226 errands, 3 runs each).
- **Tech stack**: TypeScript + Node.js 24 + Fastify + the Pi agent runtime + agent-browser + Composio + Electron.
- **Getting started**: Medium — it runs in Docker containers; currently macOS 14+, Windows 11 preview, and Linux x64 preview.

---

### dpolens (new MCP server)

[GitHub](https://github.com/alkhatibdev/dpolens)　·　TypeScript / Python　·　Apache-2.0

- **What it is**: A self-hosted MCP server that turns laws like the GDPR and the UAE PDPL, plus your own organization's privacy policies, into versioned clauses that never change — so a coding agent can look up exactly what a rule says, with the quoted source, before it writes code that touches personal data.
- **Why it matters**: Instead of handing a PDF to a model and hoping it judges correctly, DPOLens runs semantic search on the CPU, with no LLM and no API key. The team's own test found that Claude Code with the plugin checked a clause before writing code in all 36 runs that touched personal data, and in none of the 45 runs that didn't.
- **Tech stack**: Local semantic search (CPU, no LLM) + an MCP server with four tools + self-hosted via Docker Compose.
- **Getting started**: Medium — the community version lets you try it against public law with no sign-up; the full version needs your own Docker Compose setup and your policy documents.

## Notable Releases

### AG-UI Protocol 1.0

[Release Notes](https://docs.ag-ui.com/spec/1.0/changelog)

- **Key changes**: The spec is now frozen at 1.0, backed by a JSON Schema, with the TypeScript, Python, and .NET SDKs generated directly from it. It defines 31 event types covering run lifecycle, text messages, tool calls, shared state, reasoning, and subagent delegation. LangChain, CrewAI, Mastra, Pydantic AI, Agno, LlamaIndex, AG2, and the Claude Agent SDK all already support it natively.
- **Breaking changes**: None — 1.0 is designed to be backwards and forwards compatible, so a 0.x agent works with a 1.0 client and vice versa. A migration guide exists, but most people won't need it.
- **Impact on you**: If you're wiring an agent to a frontend through CopilotKit or any of the frameworks above, there's now a frozen spec to depend on instead of a moving target. If you haven't wired one up yet, this is the first framework-agnostic standard answer to "should the agent show up in the user interface at all."

---

### crewAI 1.15.46

[Release Notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.46)

- **Key changes**: `crewai login` now keeps you signed in with a refresh token instead of expiring constantly; a new `Flow.install_persistence` lets a flow's state plug into a custom backend instead of being locked to the built-in store; conversational agents now get a typed state, and callers can set the listed state fields directly.
- **Breaking changes**: None.
- **Impact on you**: If your CrewAI deployment keeps forcing re-logins from expired sessions, this fixes it outright; teams running their own state backend no longer need to work around `Flow`'s built-in storage.

## Today's Takeaway

I used to think "agent frameworks" and "the interface agents show to humans" were two separate tracks — frameworks competing on how smart the agent is, interface tools worrying about how you keep an eye on it. AG-UI freezing at 1.0, while Plannotator and Nod both turn "wait for human approval" into a server-side rule instead of a polite request baked into a prompt, made me realize the two tracks are converging on the same problem: the more autonomous an agent gets, the more "when should it stop and let a human look" has to become a formal part of the protocol and the server logic — not something left to the prompt to improvise.

## References

- [AG-UI Protocol — GitHub](https://github.com/ag-ui-protocol/ag-ui)
- [AG-UI 1.0 Changelog](https://docs.ag-ui.com/spec/1.0/changelog)
- [Plannotator — GitHub](https://github.com/backnotprop/plannotator)
- [Google Stitch Design Skills — GitHub](https://github.com/google-labs-code/stitch-skills)
- [n8n Nod — GitHub](https://github.com/n8n-io/nod)
- [DPOLens — GitHub](https://github.com/alkhatibdev/dpolens)
- [crewAI 1.15.46 Release Notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.46)
