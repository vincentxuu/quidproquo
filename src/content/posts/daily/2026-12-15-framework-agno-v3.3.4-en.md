---
title: "Framework Update | Agno v3.3.4"
date: 2026-12-15
category: daily
type: digest
tags: [ai-agent, framework, daily, agno]
lang: en
description: "Agno v3.3.4 pauses an Agent when an MCP tool asks the user to open a sign-in or payment link, and adds Company Findings and native Slack charts"
tldr: "The key change in Agno v3.3.4 is MCP link requests: with MCPTools(pause_on_elicitation=True), a run now also pauses when an MCP tool asks the user to open a sign-in or payment page, and confirm() or reject() answers it. It also adds Company Findings and native Slack charts; the release notes list no breaking changes."
series:
  name: "AI Framework Changelog"
  order: 90
---

> :globe: [中文版](/posts/daily/2026-12-15-framework-agno-v3.3.4)

## Version info

| Item | Value |
|---|---|
| Framework | Agno |
| Version | v3.3.4 |
| Previous | v3.3.3 |
| Released | 2026-12-14 |
| Release notes | [v3.3.4](https://github.com/agno-agi/agno/releases/tag/v3.3.4) |
| GitHub | [agno-agi/agno](https://github.com/agno-agi/agno) |
| Stars | Not retrieved today |

## Why this release matters

v3.3.3 made an Agent pause when an MCP server asks the user a question. This release widens that pause by one step: if an MCP tool asks the user to open a link, such as a sign-in or payment page, the Agent also stops and waits until a person has handled it. For Agents that call remote tools needing authorization or payment, this was the missing piece: the Agent cannot sign in for the person, it can only stop and wait.

## Key changes

- **MCP link requests**: with `MCPTools(pause_on_elicitation=True)`, a run pauses when an MCP tool asks the user to open a link. The links appear in `tool_execution.url_requests` and `needs_url_action` is true; `confirm()` or `reject()` sends the answer back to the server, which may ask again → sign-in and payment flows can live inside one Agent run without custom interruption code.
- **Company Findings**: Routines and Agents can report discoveries on a Goal with `report_finding` and the `report-finding` skill, then list and acknowledge them with `list_goal_findings`, `acknowledge_goal_findings` and the `/company/findings` routes; they also show in Attention. The Super Agent's proactive check shares pending Findings in Slack with evidence links → results from scheduled runs get a fixed path back to a person.
- **Slack native views**: the Slack bot can reply with native Slack views: metrics, bar, line, area and pie charts, tables, and follow-up choices the asker can click. On by default; set `Slack(..., generated_views=False)` to turn it off → Slack replies will look different after upgrading, so teams that don't want that must opt out.
- **Smaller Company changes**: Sources show `last_read_at` in `GET /company/sources`, the SDK and `list_goal_sources`; a Routine run summary links each proposed Task by title; `GET /company/tasks` and `GET /company/findings` accept `routine_id`.
- **Slack authorization audit**: with `Authorization(audit=True)`, Slack messages, approval clicks, Stops and posted-back Task results are also recorded in `GET /authz/decisions`; a sender whose permissions cannot be checked gets a reply asking them to try again later.

## Breaking changes

The release notes flag no breaking changes. The behavior change to watch is that Slack native views are on by default.

## Migration guide

Upgrading is enough:

```bash
pip install --upgrade "agno==3.3.4"
```

To use MCP link requests, set `pause_on_elicitation=True` on `MCPTools`, check `needs_url_action` in the code that handles the pause, show the links in `tool_execution.url_requests` to the user, then call `confirm()` or `reject()`. To keep Slack replies as they were:

```python
Slack(..., generated_views=False)
```

## How it compares

Agno has spent two releases on "the Agent needs a person halfway through": v3.3.3 added questions, v3.3.4 adds links. It points the same way as Pydantic AI's deferred tools; the difference is that Agno binds directly to the MCP protocol's interactive requests instead of designing a separate tool interface.

## Today's takeaway

I used to think that once an Agent is connected over MCP, authorization is a matter of configuring a token. Seeing Agno build a separate pause state for "open a link" shows that steps like sign-in and payment can only be completed by a person; what a framework can do is let the Agent stop and pick up again.

## References

- [Agno v3.3.4 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.4)
- [agno-agi/agno GitHub](https://github.com/agno-agi/agno)
- [agno-agi/agno releases Atom feed](https://github.com/agno-agi/agno/releases.atom)
- [Framework Update | Agno v3.3.3](/posts/daily/2026-12-12-framework-agno-v3.3.3-en)
- [Framework Update | Pydantic AI v2.81.0](/posts/daily/2026-12-12-framework-pydantic-ai-v2.81.0-en)
