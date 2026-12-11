---
title: "AI Agent GitHub Digest — 2026-12-12"
date: 2026-12-12
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, context-engineering, agent-security]
lang: en
description: "Today's trending agent projects tackle cost and risk: context-mode keeps tool output out of context, Cloudflare open-sources its security audit workflow as a skill, and Weave Router picks a model per prompt"
tldr: "GitHub Trending today is about controlling what agents cost and risk: context-mode claims 99% less context used by tool output, Cloudflare released a multi-phase security audit skill, and Weave Router picks a model per request to save money. No framework release needs immediate action."
series:
  name: "AI Agent GitHub Digest"
  order: 119
---

> :globe: [中文版](/posts/daily/2026-12-12-ai-agent-github-digest)

## Highlights

Today's agent projects share one theme: the bill and the risk that show up once an agent is running. context-mode handles context flooded by tool output, Weave Router handles model spend, and Cloudflare's security-audit-skill checks whether the code an agent writes has holes. All three ship as a plugin, skill or proxy, so you can adopt them without replacing your current coding agent.

## Trending Repos

### mksglu/context-mode ★ 36,712

[GitHub](https://github.com/mksglu/context-mode)　·　JavaScript　·　Elastic License 2.0 (source-available, not OSI open source)

- **What it is**: A local plugin that runs a coding agent's file reads, commands and page fetches in a sandbox, indexes the output in SQLite, and returns only the part the agent asks for.
- **Why it matters**: Most context tools compress or summarize. This one keeps the output out of context entirely; the agent retrieves it by full-text search or writes a short script that prints only the result. The README claims a 99.4% median reduction on 36 outputs of 10 KB or more, and a full debugging session shrinking from about 281 KB to about 3 KB. These are the author's own benchmarks with no independent reproduction yet. The license is ELv2, so it is not a drop-in for a hosted commercial service; a separate paid Gateway exists, while the plugin itself is free.
- **Tech stack**: SQLite FTS5, MCP (9 tools), per-agent hooks
- **Difficulty**: Low — install via npm; supports 11 agents including Claude Code, Codex, OpenCode and Gemini CLI.

---

### cloudflare/security-audit-skill ★ 85,116

[GitHub](https://github.com/cloudflare/security-audit-skill)　·　JavaScript　·　MIT

- **What it is**: A skill that turns a coding agent into a security auditor: it audits a whole repo, reviews each CI change against that audit, and offers a six-phase workflow of isolated agents that reproduce findings in a sandbox.
- **Why it matters**: It is the single-repo starting point of Cloudflare's own vulnerability discovery harness. Each finding is re-checked by a second, independent agent, output is machine-readable, and by default no code is executed, so reports are strong leads rather than proof. The README gives concrete costs: roughly 1–2.5 hours and $17–51 for a medium repo at effort medium, and two runs find different defects, so run important code twice and merge.
- **Tech stack**: Node.js 18+, git, a harness with sub-agents (OpenCode, Claude Code, Codex, Pi)
- **Difficulty**: Medium — copy the skill directory into your harness's skills folder, but accept that it launches several agents and the costs above; it asks before starting.

---

### weave-os/router ★ 6,000

[GitHub](https://github.com/weave-os/router)　·　Go　·　Apache-2.0

- **What it is**: A proxy compatible with the Anthropic, OpenAI and Gemini APIs; a classifier picks the model for each incoming request.
- **Why it matters**: Change the endpoint and tools like Claude Code, Codex and Copilot work without code changes. It claims 40–70% cost savings and under 50 ms routing latency; both are vendor numbers with no published methodology. You can use the hosted service or self-host with Docker and your own provider keys; the README leads with the hosted option.
- **Tech stack**: Go 1.26+, Postgres, provider keys such as OpenRouter
- **Difficulty**: Low — `npx @weave-os/router` walks you through setup; self-hosting needs Docker and Go.

---

### koala73/worldmonitor ★ 92,901

[GitHub](https://github.com/koala73/worldmonitor)　·　TypeScript　·　AGPL-3.0

- **What it is**: An open-source real-time global intelligence dashboard that also exposes a REST API and an MCP server, covering geopolitics, conflicts, shipping chokepoints, markets and country risk.
- **Why it matters**: A data-heavy dashboard shipped with an agent-callable MCP server is an example of a product bundling MCP from day one. AGPL-3.0 imposes source obligations on anyone who self-hosts and offers it as a service, so read the terms. This digest only read the Trending summary and did not verify features or data sources one by one.
- **Tech stack**: TypeScript, REST, MCP
- **Difficulty**: Medium — deployment not tested.

## Notable Releases

### Claude Code v2.1.346

[Release Notes](https://github.com/anthropics/claude-code/releases)

- **Key changes**: macOS gains `sandbox.allowNewRepositories`, letting sandboxed commands clone or create git repos inside the project; new `OTEL_LOG_SYSTEM_PROMPTS` puts custom and appended system prompts on OpenTelemetry trace spans (off by default).
- **Breaking changes**: None, but failed turns now get an error status and extra fields such as `error.type`.
- **What to do**: If dashboards or alerts depend on span status, check your thresholds after upgrading.

Other frameworks: Pydantic AI 2.81.0, Mastra 1.43.0 and LangGraph 1.3.2 are routine feature or fix releases with no breaking changes, so they are not listed separately.

## Takeaway

I used to think cutting agent cost mostly meant switching to a smaller model. Today's list shows two other paths taking shape: keeping noise out of context (context-mode) and choosing a model per request (Weave Router). Both sets of savings numbers come from the authors, so measure them on your own workload before adopting.

## References

- [GitHub Trending (today)](https://github.com/trending?since=daily)
- [GitHub: mksglu/context-mode (README and benchmarks)](https://github.com/mksglu/context-mode)
- [GitHub: cloudflare/security-audit-skill (workflow and costs)](https://github.com/cloudflare/security-audit-skill)
- [GitHub: weave-os/router (proxy and install)](https://github.com/weave-os/router)
- [GitHub: koala73/worldmonitor (dashboard and MCP server)](https://github.com/koala73/worldmonitor)
- [GitHub Release: Claude Code v2.1.346](https://github.com/anthropics/claude-code/releases)
- [GitHub Release: Pydantic AI 2.81.0](https://github.com/pydantic/pydantic-ai/releases)
- [GitHub Release: Mastra 1.43.0](https://github.com/mastra-ai/mastra/releases)
- [GitHub Release: LangGraph 1.3.2](https://github.com/langchain-ai/langgraph/releases)
