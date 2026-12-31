---
title: "Framework Update | Agno v3.3.7"
date: 2027-01-01
category: daily
type: digest
tags: [ai-agent, framework, daily, agno]
lang: en
description: "Agno v3.3.7 builds Knowledge from public URLs, lets async tools stream progress, and adds an optional sticky fallback model"
tldr: "Agno v3.3.7 can build Knowledge from a public URL with a typed report, lets async tools stream progress while running, and can optionally keep later runs on a fallback model that took over. AgentOS run_workflow also gains elicitation on pause and MCP tasks. The release notes list no breaking changes."
series:
  name: "AI Framework Changelog"
  order: 107
---

> :globe: [中文版](/posts/daily/2027-01-01-framework-agno-v3.3.7)

## Release info

| Item | Value |
|---|---|
| Framework | Agno |
| Version | v3.3.7 |
| Previous | v3.3.6 |
| Released | 2026-12-31 |
| Release Notes | [v3.3.7](https://github.com/agno-agi/agno/releases/tag/v3.3.7) |
| GitHub | [agno-agi/agno](https://github.com/agno-agi/agno) |
| Stars | Not retrieved today |

## Why this release matters

It is only a patch bump, but it is more than bug fixes. v3.3.7 addresses three things long-running agents trip over: building a knowledge base from a website, not seeing progress while a tool runs, and failing on a broken primary model on every run before reaching the fallback. These are details you meet when moving from a demo to a service that stays up.

## Key changes

- **Knowledge from a URL**: build a knowledge base from a public URL, with per-page refresh and a typed result report; `KnowledgeManagementTools` gives agents the same ingestion → no need to crawl site docs yourself first. AgentOS can also refresh a single page from its recorded URL.
- **Progress from async tools**: async tools can report status while running, streamed as events; MCP tasks run through `MCPTools` also report status → long tools are no longer a silent gap.
- **Sticky fallback models**: after the primary model fails and a fallback takes over, later runs can stay on the fallback, with a setting for when to retry the primary. Off by default → a long primary outage no longer costs a failed call on every run.
- **AgentOS MCP server**: `run_workflow` now supports elicitation on pause and MCP tasks, matching what v3.3.5 did for agents.
- **Knowledge config**: `Knowledge(db=...)` is the preferred way to set the content-records database; the older `contents_db` and `content_db` arguments still work.

Fixes worth noting: rejected approvals now stop the tool on every continue path; system and developer messages both reach the model, with fixes for Gemini and OpenAI Responses; AgentOS RBAC now requires the same scopes for HEAD as for GET.

## Breaking changes

The release notes list no breaking changes. One behavior change: rejected approvals now always stop the tool, so test flows that relied on the old behavior after upgrading.

## Migration guide

Upgrading is enough:

```bash
pip install --upgrade "agno==3.3.7"
```

The new database argument is preferred; the old ones keep working:

```python
# Old (still works)
knowledge = Knowledge(contents_db=db)
# Preferred
knowledge = Knowledge(db=db)
```

## How it compares

Across v3.3.5 to v3.3.7 Agno keeps filling in MCP's long-running task model: tasks, elicitation on pause, progress reporting. Sticky fallback is less common; most frameworks decide fallback per request.

## Takeaway

I assumed a fallback model just means "switch on failure". Sticky fallback shows it needs state: without it, every run during an outage pays latency and retry cost on the broken primary first.

## References

- [Agno v3.3.7 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.7)
- [agno-agi/agno GitHub](https://github.com/agno-agi/agno)
- [Agno v3.3.5 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.5)
