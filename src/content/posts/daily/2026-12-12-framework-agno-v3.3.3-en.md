---
title: "Framework Update | Agno v3.3.3"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, framework, daily, agno]
lang: en
description: "Agno v3.3.3 lets an Agent pause on MCP elicitation and wait for a person, and adds a Microsoft Teams interface and checkpoint-aware queue retries"
tldr: "The key change in Agno v3.3.3 is MCPTools(pause_on_elicitation=True): when an MCP server asks the user for input, the Agent run pauses and the answer goes back to the same MCP call through continue_run. It also adds a Microsoft Teams interface and queue retries that resume from the latest tool-batch checkpoint."
series:
  name: "AI Framework Changelog"
  order: 88
---

> :globe: [中文版](/posts/daily/2026-12-12-framework-agno-v3.3.3)

## Version info

| Item | Value |
|---|---|
| Framework | Agno |
| Version | v3.3.3 |
| Previous | v3.3.2 |
| Released | 2026-12-11 |
| Release notes | [v3.3.3](https://github.com/agno-agi/agno/releases/tag/v3.3.3) |
| GitHub | [agno-agi/agno](https://github.com/agno-agi/agno) |
| Stars | Not fetched today |

## Why this release matters

v3.3.1 taught Agno's MCP client to handle elicitation, where a server asks the user a question mid-tool-call. This release wires it into the Agent's pause and resume machinery: the question becomes a standard user-input requirement, and the answer goes back to the same MCP call through `continue_run`, including repeated questions. For agents that need a human in the loop, it moves MCP interaction from the protocol layer into a usable flow.

## Key changes

- **Human-in-the-loop MCP elicitation**: `MCPTools(pause_on_elicitation=True)` pauses the run when an MCP server asks for input, shows the fields as a standard user-input requirement, and `continue_run` / `acontinue_run` sends the answers back to the same MCP call. Elicitation handlers also receive `run_context` → no custom pause mechanism needed.
- **Checkpoint-aware queue retries**: for Agents and Teams using `checkpoint="tool-batch"`, durable-queue retries resume from the latest completed tool-batch checkpoint under the same run ID instead of restarting → a long task that times out or is requeued does not repeat finished tool batches.
- **Microsoft Teams interface**: `MSTeams` serves an Agent, Team or Workflow in personal chats, group chats and channel threads; replies stream into one message and each sender runs as their own AgentOS user. Install with `pip install "agno[msteams]"`, Python 3.11 or newer.
- **Routine skills and list APIs**: `Routine.skills` selects ordered built-in skills (including `scan-sources` and `propose-task`), `GET /config` lists skill names for a picker, and `GET /agents`, `/teams`, `/workflows` gain a `source` filter and opt-in pagination; without pagination parameters the response format is unchanged.
- **Slack and other fixes**: Company Task results return to the originating Slack thread, deleting a Goal removes its schedules and run history, and JSON output prompts keep each enum's Pydantic type.

## Breaking changes

None declared. Pagination is opt-in and existing calls keep the bare-array response.

## Migration guide

Upgrade directly:

```bash
pip install --upgrade "agno==3.3.3"
```

Only add `pause_on_elicitation=True` to `MCPTools` if you want the pause behavior, and call `continue_run` in the code that handles the pause.

## How it compares

On the same day Pydantic AI added approval records and events for deferred tool calls, while Agno connects MCP questions to pause and resume. Both solve the same problem: an agent needs a person halfway through, and its state must stop cleanly and pick up exactly where it left off.

## Takeaway

I thought MCP elicitation was just a field in the protocol spec. Seeing Agno build pause, resume, repeated questions and run_context passing around it shows that most of the cost of making a protocol feature usable sits in runtime state management.

## References

- [Agno v3.3.3 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.3)
- [agno-agi/agno GitHub](https://github.com/agno-agi/agno)
- [agno-agi/agno releases Atom feed](https://github.com/agno-agi/agno/releases.atom)
- [Framework Update | Agno v3.3.1](/posts/daily/2026-12-08-framework-agno-v3.3.1-en)
- [Framework Update | Pydantic AI v2.81.0](/posts/daily/2026-12-12-framework-pydantic-ai-v2.81.0-en)
