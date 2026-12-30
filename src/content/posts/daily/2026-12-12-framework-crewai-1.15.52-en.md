---
title: "Framework Update | CrewAI 1.15.52"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, framework, daily, crewai]
lang: en
description: "CrewAI 1.15.52 graduates conversational agents and agent projects from experimental and adds commands to list, inspect and compare persisted Flow states"
tldr: "The headline in CrewAI 1.15.52 is that conversational agents and agent projects are no longer marked experimental, alongside a new crewai flow states command to list, inspect read-only and compare persisted Flow states. The release notes declare no breaking change."
series:
  name: "AI Framework Changelog"
  order: 87
---

> :globe: [中文版](/posts/daily/2026-12-12-framework-crewai-1.15.52)

## Version info

| Item | Value |
|---|---|
| Framework | CrewAI |
| Version | 1.15.52 |
| Previous | 1.15.51 |
| Released | 2026-12-11 |
| Release notes | [1.15.52](https://github.com/crewAIInc/crewAI/releases/tag/1.15.52) |
| GitHub | [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) |
| Stars | Not fetched today |

## Why this release matters

The version number is a patch bump, yet the list has eleven features, and one of them is a policy signal: conversational agents and agent projects "graduate from experimental". For teams already using them, that means the interface is less likely to change without warning. The other thread is persisted Flow state: it can now be listed, inspected read-only and compared deterministically, so a long flow that goes wrong leaves something to diff instead of only logs to guess from.

## Key changes

- **Conversational agents and agent projects graduate**: moved out of experimental → one fewer "the API may change any time" risk for teams putting them in production.
- **Flow state tooling**: `crewai flow states` lists the states a Flow has persisted, a single state can be inspected read-only, and two states can be compared deterministically → debugging a long flow can start from a direct diff of two runs.
- **Decision predicate guardrail and the Jev set**: a decision predicate guardrail, Jev Score questions, a confidence-aware route selector for Jev Choice results, and native async execution for `JevDecisionTool` → flows that score first and then choose a path get ready-made parts. The release notes do not explain what Jev is overall, so read the docs before adopting.
- **Hosted tool search on Responses**: hosted tool search with async tool execution → agents with many tools need not stuff every tool description into the prompt.
- **Base URL from environment for search tools**: serper, brave, serply and tavily read it from the environment → no code change when routing through an internal proxy or gateway.
- **RAG**: notebooks are wired into data type discovery.

Fixes worth noting: each ReAct tool call now counts once toward `max_usage_count`, `read_file` handles Word, Excel and mislabeled text files, `URLReadTool` honors an HTML page's meta charset, and a failed flow memory reset now propagates its error.

## Breaking changes

None declared. One behavior to check yourself: if the same ReAct tool call used to be counted more than once toward `max_usage_count`, the cap now triggers later than before.

## Migration guide

Upgrade directly; no code changes needed:

```bash
pip install --upgrade "crewai==1.15.52"
```

Afterwards, try `crewai flow states` to confirm your project's persisted states can be listed.

## How it compares

This week Pydantic AI and Agno focused on durable execution and MCP interaction, while CrewAI's release makes state left by long flows visible and comparable. All three address the same question: once an agent has run for a long time, how do you look back after something goes wrong.

## Takeaway

I assumed "graduating from experimental" was just a documentation label. Seeing it ship together with Flow state inspection suggests that a stability promise and observability are often the same work: you need to see the state before you dare promise the interface will not change.

## References

- [CrewAI 1.15.52 Release Notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.52)
- [crewAIInc/crewAI GitHub](https://github.com/crewAIInc/crewAI)
- [CrewAI releases list (previous version 1.15.51)](https://github.com/crewAIInc/crewAI/releases)
- [CrewAI releases Atom feed](https://github.com/crewAIInc/crewAI/releases.atom)
- [Framework Update | CrewAI 1.15.29](/posts/daily/2026-10-24-framework-crewai-1.15.29-en)
