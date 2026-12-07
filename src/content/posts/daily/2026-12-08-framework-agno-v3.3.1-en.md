---
title: "Framework Update | Agno v3.3.1"
date: 2026-12-08
category: daily
type: digest
tags: [ai-agent, framework, daily, agno]
lang: en
description: "Agno v3.3.1 adds MCP elicitation and Tasks on the client side and makes the MCP sign-in page ask for an email by default, so each person gets their own identity, memory and roles"
tldr: "Agno v3.3.1 in three points: (1) MCPTools gains elicitation_handler and enable_tasks, so a tool call can ask the user mid-run and slow tools can run as MCP Tasks; (2) the built-in MCP sign-in now asks for an email by default, so people sharing one client no longer share an identity; (3) a Proactive Super Agent and GitHub/Slack Goal Sources. No breaking change is declared, but a sign-in default changed."
series:
  name: "AI Framework Changelog"
  order: 80
---

> :globe: [中文版](/posts/daily/2026-12-08-framework-agno-v3.3.1)

## Version info

| Item | Value |
|---|---|
| Framework | Agno |
| Version | v3.3.1 |
| Previous | v3.3.0 |
| Released | 2026-12-07 |
| Release notes | [v3.3.1](https://github.com/agno-agi/agno/releases/tag/v3.3.1) |
| GitHub | [agno-agi/agno](https://github.com/agno-agi/agno) |
| Stars | Not fetched today (43.4k at v3.3.0) |

## Why this release matters

v3.3.0 was about authorization boundaries; v3.3.1 extends the same thread into MCP. Agno is both an MCP client and an MCP server, and this release touches both sides. On the client, `MCPTools` gains elicitation and Tasks support, so agents can work with MCP servers that need to ask a person something mid-call or that run long tools. On the server side, the AgentOS MCP sign-in now asks for an email by default, so different people behind the same MCP client stop sharing one identity. Single-agent users are barely affected; teams exposing AgentOS to several people should check the sign-in behavior before upgrading.

## Key changes

- **MCP elicitation**: `MCPTools(elicitation_handler=...)` lets an MCP server request extra user input during a tool call; sync and async handlers can accept, decline or cancel. Tools that need confirmation no longer have to be split into two calls.
- **MCP Tasks**: `MCPTools(enable_tasks=True, task_timeout_seconds=...)` lets servers run slow tools as MCP Tasks. Agno waits past the normal request timeout and sends `tasks/cancel` on timeout or run cancellation, without enabling Tasks for unrelated MCP clients.
- **Per-person MCP sign-in**: the built-in page asks for an email by default, so people connecting from one MCP client get separate identities, memories, conversations and roles. Set `require_email=False` to keep the shared identity.
- **Sign in to AgentOS MCP with Agno**: `AgentOSAuth` lets MCP clients authenticate through Agno while AgentOS keeps applying its local users, roles, scopes and user isolation.
- **Proactive Super Agent**: `OSManager(proactive=True)` posts one actionable Company decision at a time to Slack (proposals, questions for a person, reviews, failures) and avoids reposting the same one.
- **Company additions**: Tasks can ask a person a question while staying `in_review`; Goals can read GitHub issues/PRs or recent Slack channel threads as sources; `Goal(sync_on_deploy=True)` reconciles declared Goal, Routine and Source fields on deploy while preserving operator edits.
- **Super Agent memory split**: personal memory uses `OSManager(learning=...)`, rules live in `wiki/rules.md`, and shared notes use a filesystem passed via `OSManager(notes=...)` instead of the Company file tree.

## Breaking changes

The release notes declare no breaking changes, but three behaviors changed:

- The MCP sign-in page asks for an email by default:
  - Impact: deployments that relied on one shared identity behind a single MCP client; set `require_email=False` to keep the old behavior.
- Super Agent notes moved:
  - Impact: anything relying on notes living in the Company file tree; the release notes say they no longer do.
- OpenTelemetry is pinned below 1.46 until FastAPI supports its changed logging API.
  - Impact: projects that separately pin a newer OpenTelemetry may hit a version conflict.

## Migration guide

### From v3.3.0 to v3.3.1

```bash
pip install --upgrade agno==3.3.1
```

The release notes do not call for a database migration. To keep the old shared MCP identity:

```python
# Default (v3.3.1): sign-in asks for an email, one identity per person
# To keep the old shared identity, turn it off explicitly
require_email=False
```

The new features are opt-in:

```python
from agno.tools.mcp import MCPTools

tools = MCPTools(
    url="https://example.com/mcp",   # example URL
    enable_tasks=True,               # slow tools run as MCP Tasks
    task_timeout_seconds=600,
    elicitation_handler=my_handler,  # your function answers server questions
)
```

## How it compares

The previous framework post on this site, Pydantic AI v2.79.0, centered on `MCPToolset` and its capability system; Agno wires two newer MCP protocol pieces (elicitation, Tasks) into `MCPTools`. Both are moving from "can call MCP tools" toward "can handle the interaction and long-running behavior around them". This compares only what each release notes list, not tested behavior, so it says nothing about whose implementation is more complete.

## Takeaway

I used to think MCP support meant "list and call tools". This release is a reminder that the protocol also has elicitation and Tasks, which cover mid-call human interaction and long-running execution, and frameworks have to wire them in separately.

## References

- [Agno v3.3.1 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.1)
- [agno-agi/agno GitHub](https://github.com/agno-agi/agno)
- [Framework Update | Agno v3.3.0](/posts/daily/2026-12-03-framework-agno-v3.3.0-en)
- [Pydantic AI v2.79.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases)
