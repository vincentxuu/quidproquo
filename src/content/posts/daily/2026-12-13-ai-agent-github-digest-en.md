---
title: "AI Agent GitHub Digest — 2026-12-13"
date: 2026-12-13
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, knowledge-graph]
lang: en
description: "Today's trending theme is where an agent's knowledge comes from: a skills collection, a fully offline framework, and a company-data knowledge graph, while LangGraph and CrewAI both ship new versions"
tldr: "Today's trending agent projects are about knowledge and where agents run: khazix-skills packages seven everyday skills as a cross-agent plugin, PraisonAI is a Python agent framework that runs fully offline, and Helix Foundry builds a source-traceable knowledge graph from company data. LangGraph 1.3.3 deprecates v3 event streaming, and CrewAI 1.15.52 graduates conversational agents from experimental."
series:
  name: "AI Agent GitHub Digest"
  order: 120
---

> :globe: [中文版](/posts/daily/2026-12-13-ai-agent-github-digest)

## Highlights

Each of today's three trending projects covers one layer of an agent: khazix-skills covers which workflows the agent knows, PraisonAI covers where it runs, and Helix Foundry covers what the data it queries looks like. On the framework side, LangGraph and CrewAI both shipped on the same day, one cleaning up an old streaming API and the other promoting experimental features.

## Trending Repos

### KKKKhazix/khazix-skills ★ 23,651 (+321 today)

[GitHub](https://github.com/KKKKhazix/khazix-skills)　·　Python　·　MIT

- **What it is**: Seven Agent Skills open-sourced by a Chinese-language creator, including multi-model collaboration (agent-cast), a leader skill that turns a vague idea into a clear goal, a storage-analyzer that scans a whole disk, and neat-freak, which aligns docs and agent memory after a task.
- **Why it matters**: Every skill follows the open Agent Skills standard. The README says 40+ agents, including Claude Code, Codex and Cursor, can install them, and the whole set can be installed and updated as one plugin through a marketplace. It is one person's daily workflows moved into the open rather than a general framework, so it is most useful as a reference for how to split and write reusable skills. The README warns to install the whole folder, since copying only SKILL.md drops the scripts and references beside it.
- **Tech stack**: Agent Skills standard, bundled scripts and reference files, Claude Code and Codex plugin marketplaces
- **Difficulty**: Low. Tell your agent to install a skill from its folder URL. These skills read and write files and use the web, so read what each one instructs the agent to do before installing.

---

### MervinPraison/PraisonAI ★ 10,129 (+203 today)

[GitHub](https://github.com/MervinPraison/PraisonAI)　·　Python　·　MIT

- **What it is**: An open-source Python agent framework built to run fully offline on your own machine. One repo is split into separately installable packages for agents, bots, code, MCP and training.
- **Why it matters**: Most frameworks assume a cloud model. Its example uses `ollama/llama3.2` with no API key, which is a useful reference for regulated teams whose data cannot leave the network. The README also describes an early-access "Private AI" program that moves each task to your own model only after it passes a test, moves it back if quality slips, and records every step for auditors. That part is marked early access and sales-led, and is not in the open-source package.
- **Tech stack**: Python, local models such as Ollama, MCP, Telegram/Discord/Slack bot gateway
- **Difficulty**: Low to medium. `pip install praisonaiagents` runs a first agent, but there are many packages, so decide which few you need.

---

### HelixDB/helix-foundry ★ 2,531 (+47 today)

[GitHub](https://github.com/HelixDB/helix-foundry)　·　Go　·　Apache-2.0

- **What it is**: Connect company databases, SaaS tools and documents, let an agent draft an ontology over them, then load it into HelixDB as one explorable knowledge graph.
- **Why it matters**: The pitch is that every value traces back to the source row or quote and answers come with citations, which is what in-company agents most often lack. The README calls it an open-source alternative to Palantir Foundry's ontology, and agents query the same graph through the Helix MCP or the built-in Analyst. It can run entirely locally with Docker and Ollama or LM Studio, or hosted.
- **Tech stack**: HelixDB, MCP, Docker, swappable AI providers including local models
- **Difficulty**: Medium. A one-line prompt lets a coding agent set it up, but you still need to decide which sources to connect and who reviews the ontology.

## Notable Releases

### LangGraph 1.3.3

[Release Notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.3)

- **Key changes**: Deprecates v3 event streaming; fixes two runs on one TranscriptChannel thread not both finishing; an async run now stops once one of its saves has failed.
- **Breaking changes**: None. The paired langgraph-sdk 0.4.17 also deprecates `client.threads.stream()`, which is a deprecation, not a removal.
- **What to do**: If you use v3 event streaming or `client.threads.stream()`, list the call sites now and schedule the migration. Everyone else can take the patch release.

---

### CrewAI 1.15.52

[Release Notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.52)

- **Key changes**: Conversational agents and agent projects graduate from experimental; new `crewai flow states` lists and read-only inspects a flow's persisted states, with deterministic comparison of two states; a new decision predicate guardrail.
- **Breaking changes**: None listed in the release notes.
- **What to do**: Flow users get a new command for debugging state. Teams that held off on conversational agents because of the experimental label can re-evaluate them.

## Takeaway

I used to think an agent's edge was the framework. All three repos today say it sits outside it: workflows written as skills travel, a data graph with sources earns trust, and running offline gets you into regulated environments. The frameworks themselves are doing maintenance, with LangGraph retiring an old API and CrewAI promoting experiments.

## References

- [GitHub Trending (daily)](https://github.com/trending?since=daily)
- [CopoHub Trending: 2026-12-12 list and star counts](https://github-trending.top/en)
- [GitHub: KKKKhazix/khazix-skills (skills list and install)](https://github.com/KKKKhazix/khazix-skills)
- [GitHub: MervinPraison/PraisonAI (offline mode and packages)](https://github.com/MervinPraison/PraisonAI)
- [GitHub: HelixDB/helix-foundry (ontology and knowledge graph)](https://github.com/HelixDB/helix-foundry)
- [GitHub Release: LangGraph 1.3.3](https://github.com/langchain-ai/langgraph/releases/tag/1.3.3)
- [GitHub Release: CrewAI 1.15.52](https://github.com/crewAIInc/crewAI/releases/tag/1.15.52)
