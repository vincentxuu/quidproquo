---
title: "Framework Update | Agno v3.3.5"
date: 2026-12-20
category: daily
type: digest
tags: [ai-agent, framework, daily, agno]
lang: en
description: "Agno v3.3.5 adds Decision Models that answer yes/no, choice and score questions with probabilities, and the AgentOS MCP server gains Tasks and ask-on-pause"
tldr: "The key change in Agno v3.3.5 is Decision Models: a new model type that returns typed answers with probabilities instead of text, and an Agent with output_schema can fill every field in one request. The AgentOS MCP server also gains Tasks and ask-on-pause; the release notes list no breaking changes."
series:
  name: "AI Framework Changelog"
  order: 92
---

> :globe: [中文版](/posts/daily/2026-12-20-framework-agno-v3.3.5)

## Version info

| Item | Value |
|---|---|
| Framework | Agno |
| Version | v3.3.5 |
| Previous | v3.3.4 |
| Released | 2026-12-18 |
| Release notes | [v3.3.5](https://github.com/agno-agi/agno/releases/tag/v3.3.5) |
| GitHub | [agno-agi/agno](https://github.com/agno-agi/agno) |
| Stars | not retrieved today |

## Why this release matters

Most frameworks treat a model as something that produces text, so a structured answer needs another parsing step. The new Decision Models in v3.3.5 flip that: the model answers a typed question directly, such as whether something is true, which option to pick or what score to give, and attaches a probability. For Agent developers, steps that need a single decision, like routing, classification or "should this message get a reply", no longer need a large model to write prose that is then parsed.

## Key changes

- **Decision Models**: a new model type. `decide()` / `adecide()` answer yes/no (`Predicate`), `Choice` and `Score` questions with probabilities. Providers are `Jev` (TypeSafe), `PerplexityDecisions`, `GeminiDecisions` and `OpenAIDecisions` → classification and judgment steps get probabilities you can threshold, with no text parsing.
- **Agents on decision models**: `Agent(model=Jev(), output_schema=Ticket)` fills every `output_schema` field in one request. `run.content` is the filled schema and `run.decisions` holds the typed answers with probabilities. Settings a decision model cannot use, such as `tools`, `instructions` and `knowledge`, raise an error naming the setting → nothing is silently ignored.
- **Slack filtering in the OS Manager**: with `OSManager(decision_model=...)`, a decision model first judges whether an untagged Slack thread reply needs an answer, so thanks and side conversations no longer start a Super Agent run. It is opt-in; if the decision model fails or times out, Super Agent runs as before, and tagged messages and DMs are always answered.
- **AgentOS MCP server Tasks**: with `MCPConfig(enable_tasks=True)`, an MCP client can run an agent as an MCP task. `run_agent` returns a task id at once, and `tasks/get`, `tasks/update` and `tasks/cancel` read, answer and cancel the run. With a durable queue the task survives a restart → long agent runs no longer hold one MCP call open.
- **Ask on pause**: when an agent run pauses for a tool confirmation or user input, AgentOS now asks the MCP client's user and continues in the same tool call. Clients without elicitation still get the PAUSED result. Set `MCPConfig(elicit_on_pause=False)` to turn it off.
- **MCP in teams**: `pause_on_elicitation=True` on `MCPTools` now works in teams, for the team's own tools and a member's. `continue_run` / `acontinue_run` send the answer back to the tool that asked, through nested teams too. `enable_tasks` and `elicitation_handler` are covered for teams as well.
- **Other improvements and fixes**: a Company Goal's counts now include unacknowledged Findings (implemented for `PostgresDb` and `SqliteDb`; an existing table needs a one-time index per the Company README). A failed Routine or scheduled run's error is now one sentence instead of a raw response body. Slack refusals are now visible, with Dismiss on every private note.

## Breaking changes

The release notes list no breaking changes. The only manual step: if you already use Company Findings tables, add the index once as described in the Company README; new tables get it automatically.

## Migration guide

Upgrading is enough:

```bash
pip install --upgrade "agno==3.3.5"
```

To try Decision Models, give the Agent a decision model and a schema:

```python
agent = Agent(model=Jev(), output_schema=Ticket)
run = agent.run("...")
print(run.content, run.decisions)
```

To let MCP clients run agents as tasks, set `MCPConfig(enable_tasks=True)`; to turn off the ask-on-pause behavior, set `MCPConfig(elicit_on_pause=False)`.

## How it compares

Agno pushes two directions at once. Decision Models separate "judging" from text generation; other frameworks usually get structured answers through structured output or tool calls, while this returns probabilities and leaves the threshold to the caller. MCP Tasks follows the protocol's long-running task model, the same line as the pause and elicitation work in v3.3.3 and v3.3.4.

## Takeaway

I used to think structured output meant making a model write text that fits a JSON schema. Decision Models, which return typed answers with probabilities, show that classification and routing steps don't need generated text at all; they need a number you can set a threshold on.

## References

- [Agno v3.3.5 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.5)
- [agno-agi/agno GitHub](https://github.com/agno-agi/agno)
- [Agno v3.3.4 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.4)
