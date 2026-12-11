---
title: "Framework Update | Pydantic AI v2.81.0"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, framework, daily, pydantic-ai]
lang: en
description: "Pydantic AI v2.81.0 adds an in-flight work registry, routes browser connections through a private-address-blocking proxy, and replaces clai with Pax"
tldr: "Pydantic AI v2.81.0 centers on runtime visibility and boundaries: RunContext.in_flight tracks work still running, CDPBrowser connections go through a proxy that blocks private addresses, and clai is deprecated in favor of Pax. The Compatibility Notes list dozens of items, so read them before upgrading."
series:
  name: "AI Framework Changelog"
  order: 89
---

> :globe: [中文版](/posts/daily/2026-12-12-framework-pydantic-ai-v2.81.0)

## Version info

| Item | Value |
|---|---|
| Framework | Pydantic AI |
| Version | v2.81.0 |
| Previous | [v2.80.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0) |
| Released | 2026-12-11 |
| Release notes | [v2.81.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0) |
| GitHub | [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) |
| Stars | Not fetched today |

## Why this release matters

The release notes are long and mostly about Pax, the agent app shipped from the repo that replaces `clai`. For library users, three threads matter: `ctx.in_flight`, a registry of work still running, where CodeMode, background tools and shell background commands now register so a run knows what has not finished; browser connections now go through a proxy that applies the private-address block, continuing last release's egress fix; and compaction strategies now run as the core `compact_history` handler.

## Key changes

- **In-flight work registry `ctx.in_flight`**: BackgroundTools, CodeMode speculative calls and Shell background commands register there, and an output tool call is refused while in-flight work or queued content is pending → a run cannot finish while background work is still outstanding.
- **Browser connections through a blocking proxy**: `CDPBrowser` and launched `PlaywrightBrowser` connections go through a proxy that applies the private-address block, with `user_data_dir` to keep a Chrome profile and `session_scope='agent'` to reuse one Chrome.
- **Traceable approvals and deferred tools**: `ToolReturnPart.answered_by`, the `pydantic_ai.approval.answered_by` span attribute, and `DeferredToolCallsWaitStartEvent` / `EndEvent` streaming.
- **Compaction and history search**: harness compaction strategies run as core `compact_history` handlers triggered by `CompactionThreshold`; `ConversationSearch` accepts a `SearchableHistorySource`, and `SqliteIndexedHistorySource` searches through an FTS5 index.
- **New sandboxes**: `BedrockAgentCoreSandbox` runs Coder, Shell and FileSystem in an Amazon Bedrock AgentCore Code Interpreter session, and `ModalSandbox` gains `allow_internet_access`.
- **Pax**: `clai` is deprecated in favor of Pax, which adds a compact transcript mode, `/workspace` (formerly `/sandbox`) and many interaction features.

## Breaking changes

The Compatibility Notes list dozens of behavior changes. The ones most relevant to library users:

- Function tools on models whose profile turns off `supports_tools` now raise `ModelFeatureUnsupportedError`.
- `output_tokens_limit` is checked before the next request is sent.
- An output tool call is refused while in-flight work or queued content is pending.
- `GitHubProvider` and the `github:` prefix are marked for removal in v3.
- `RenderSandbox` now defaults to a 24-hour `sandbox_timeout`.
- The `google` extra lifts its `<3` cap and supports google-genai 3.
- Pax: `/sandbox` is renamed `/workspace`, and `pax --agent` gives agents only the workspace they supply.

## Migration guide

```bash
pip install --upgrade "pydantic-ai==2.81.0"
```

After upgrading, check whether model profiles without tool support now trigger the new exception, whether tests relying on `output_tokens_limit` change because of the earlier check, and whether any code uses `GitHubProvider`, so you can plan its replacement before v3.

## How it compares

Last release Pydantic AI focused on security advisories; this one turns runtime state into something you can query. The same day, Agno connected MCP questions to pause and resume and CrewAI added Flow state inspection. The emphasis is consistent: once an agent runs long, which work is still going, who approved what, and how states compare.

## Takeaway

I assumed new agent framework features mostly mean "can do more". More than half of this release is registering, tracking and labeling, so work already underway becomes visible. For long-running agents, the missing piece is often the ledger rather than the capability.

## References

- [Pydantic AI v2.81.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0)
- [Pydantic AI v2.80.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0)
- [pydantic/pydantic-ai GitHub](https://github.com/pydantic/pydantic-ai)
- [pydantic/pydantic-ai releases Atom feed](https://github.com/pydantic/pydantic-ai/releases.atom)
- [Framework Update | Pydantic AI v2.80.0](/posts/daily/2026-12-09-framework-pydantic-ai-v2.80.0-en)
- [Framework Update | Agno v3.3.3](/posts/daily/2026-12-12-framework-agno-v3.3.3-en)
