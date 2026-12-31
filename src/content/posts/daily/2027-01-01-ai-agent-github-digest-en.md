---
title: "AI Agent GitHub Digest — 2027-01-01"
date: 2027-01-01
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, security, orchestration, web-scraping]
lang: en
description: "New Year's Day trending: agents are being sent to pentest apps and run multi-hour tasks, and one project treats the agent task queue as its own infrastructure; no major framework release today"
tldr: "Shannon is an AI pentester that only reports verified exploits; DeerFlow 2.0 packages sub-agents, memory and sandboxes into a harness for multi-hour tasks; Hatchet gives agents a durable Postgres-backed task queue; Firecrawl connects agents to web data and a provider catalog. No major framework release today."
series:
  name: "AI Agent GitHub Digest"
  order: 139
---

> :globe: [中文版](/posts/daily/2027-01-01-ai-agent-github-digest)

## Highlights

Today's trending projects answer one question: what has to sit underneath an agent for it to run long and run safely. Shannon points agents at your own web app, while DeerFlow and Hatchet tackle "runs for hours" from the harness side and the task-queue side.

## Trending Repos

### KeygraphHQ/shannon ★ 55.9k (+178)

[GitHub](https://github.com/KeygraphHQ/shannon)　·　TypeScript (inferred from project files)　·　AGPL-3.0

- **What it is**: An AI pentester. It reads source code to find likely attack paths, then uses browser and CLI tools to exploit the running app.
- **Why it matters**: Its rule is "no exploit, no report", so only verified issues are reported, which filters out false positives up front. Reports come as PDF, Markdown, JSON and SARIF 2.1.0, so it fits into CI. The README is blunt about limits: test only apps you own or have written authorization for, never production, exploits can create users and change state, and findings still need human review.
- **Tech stack**: Ephemeral Docker worker container, Node.js 22+, pnpm/Turbo; bring your own Anthropic, OpenAI, AWS Bedrock or other keys (xAI is not supported yet)
- **Difficulty**: Medium. `npx @keygraph/shannon@latest setup` configures it, but a full run takes about 1 to 1.5 hours and costs LLM fees. Don't scan untrusted codebases (prompt-injection risk).

---

### bytedance/deer-flow ★ 88.2k (+403)

[GitHub](https://github.com/bytedance/deer-flow)　·　Python　·　MIT

- **What it is**: ByteDance's open-source "super agent harness": a lead agent plans and delegates to sub-agents, with memory, sandboxes and skills, for research, coding and content work that runs from minutes to hours.
- **Why it matters**: 2.0 is a ground-up rewrite that shares no code with the 1.x Deep Research framework (which stays on the `1.x` branch). The focus moved from "do research" to "give the agent a runtime that can finish the job": sandboxes provide isolated shell and file tools, long-term memory has an optional OpenViking backend, and sub-agents can have restricted tools.
- **Tech stack**: Python 3.12+, Node.js 22+ with pnpm, LangGraph / LangChain, Docker, nginx
- **Difficulty**: Medium. Run `make setup`, then start with Docker or locally; the web UI is at localhost:2026. Note that runtime tool approval is off by default and a Gateway admin account is effectively code execution on the host, so read the security notice before exposing it.

---

### hatchet-dev/hatchet ★ 8.7k (+22)

[GitHub](https://github.com/hatchet-dev/hatchet)　·　Go　·　MIT

- **What it is**: An orchestration engine for background tasks and durable workflows; the README lists AI agents as a use case.
- **Why it matters**: It has the smallest star gain today, but it covers a layer others skip: what happens when an agent runs for hours and the process dies, needs to wait for an external event, or needs rate limiting. Postgres is the durability layer, with retries, durable sleep, event waits, cron, priority scheduling and multi-tenancy. The README describes no agent-specific features; this is a general task queue.
- **Tech stack**: Go service, Postgres, OpenTelemetry and Prometheus; SDKs for Python, TypeScript, Go and Ruby
- **Difficulty**: Low to medium. Install the CLI and run `hatchet server start` (needs Docker); the real cost is rewriting existing agent logic as tasks.

---

### firecrawl/firecrawl ★ 227.2k (+1,192)

[GitHub](https://github.com/firecrawl/firecrawl)　·　Mostly TypeScript (not stated on the page)　·　AGPL-3.0 (SDKs and some UI components MIT)

- **What it is**: A web-data toolkit for agents: Search, Scrape, Crawl, Map, Batch Scrape, Interact and Agent, plus a CLI and an MCP server.
- **Why it matters**: The README now positions it as "knowledge infrastructure" connecting agents to the web and to Alexandria, a catalog of data providers, rather than just a scraper. The new Firecrawl Local is a single binary that scrapes, crawls and maps on your machine with no database or queue, though Search and Alexandria still go through the cloud and the self-hosted server does not include Alexandria.
- **Tech stack**: Self-hosted version runs Redis, PostgreSQL and a browser service via Docker Compose; Local installs via Rust/Cargo
- **Difficulty**: Low to medium. The cloud needs only an API key or MCP; self-hosting means operating several components.

## Notable Releases

No major framework update today.

(Checked: the latest LangGraph is `langgraph-checkpoint-postgres 3.3.1` from December 29, a minor update; the latest stable MCP spec is 2026-07-28, outside the window. Other frameworks were not checked this time because `gh` can only reach this project's repos and the Firecrawl and Exa search tools were unavailable (invalid key, no credits). That does not mean they had no updates.)

## Takeaway

I used to think "agents that run for a long time" was mainly a model problem. Today's three projects treat it as an engineering problem: Shannon controls false positives with "no exploit, no report", DeerFlow separates risk with sandboxes and sub-agents, and Hatchet hands interruption and retry to Postgres. Also worth noting: all three READMEs put the safety boundaries up front. The more an agent can do, the less you can skip that section.

## References

- [GitHub Trending (today)](https://github.com/trending?since=daily)——daily and total stars
- [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon)——license, usage limits, output formats and how to run
- [bytedance/deer-flow](https://github.com/bytedance/deer-flow)——2.0 rewrite, sandboxes, memory and security notice
- [hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet)——Postgres durability layer and task features
- [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)——features, license, Firecrawl Local and self-hosting
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases)——checkpoint-postgres 3.3.1
- [MCP releases](https://github.com/modelcontextprotocol/modelcontextprotocol/releases)——2026-07-28 spec version
