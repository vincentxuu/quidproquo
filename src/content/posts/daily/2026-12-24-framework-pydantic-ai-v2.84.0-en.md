---
title: "Framework Update | Pydantic AI v2.84.0"
date: 2026-12-24
category: daily
type: digest
tags: [ai-agent, framework, daily, pydantic-ai]
lang: en
description: "Pydantic AI v2.84.0 lets capabilities be lowered to a weaker authority level, refuses calls to withdrawn tools, and takes Harness and Pax to 1.0 while removing a batch of 0.x compatibility shims"
tldr: "Pydantic AI v2.84.0 centers on authority and tool visibility: with_authority() lowers a capability, withdrawn tools are recorded in ToolAvailabilityDeltaPart and calls to them are refused. Harness and Pax reach 1.0, 0.x deprecated aliases are removed, and Peers is redesigned, so old code now fails on upgrade."
series:
  name: "AI Framework Changelog"
  order: 105
---

> :globe: [中文版](/posts/daily/2026-12-24-framework-pydantic-ai-v2.84.0)

## Release info

| Item | Value |
|---|---|
| Framework | Pydantic AI |
| Version | v2.84.0 |
| Previous | [v2.83.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.83.0) |
| Released | 2026-12-22 |
| Release notes | [v2.84.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0) |
| GitHub | [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) |
| Stars | Not retrieved today |

## Why this release matters

The release notes are long, and most of the length is Pax, the app shipped from the same repo. Library users should focus on two things. First, the authority model goes deeper: a capability can now be lowered, and lowered content is framed as data instead of treated as instructions. A withdrawn tool is no longer just hidden; a call to it is refused. Second, Pydantic AI Harness and Pax both reach 1.0, and the release removes every 0.x deprecation alias. Projects that ignored deprecation warnings will now hit `ModuleNotFoundError` or `TypeError` instead of a warning.

## Key changes

- **Withdrawn tools are recorded and refused**: tools that leave a run are recorded in `ToolAvailabilityDeltaPart.tools_removed`, every model is told, calls to them are refused, and an unloaded capability's tool stays withdrawn after compaction. If you swap toolsets mid-run, compaction can no longer bring a withdrawn tool back.
- **Capability lowering**: `with_authority()` lowers a capability's tool definitions and offers them through a gate tool. A stored `SystemPromptPart` above `sanitize_messages(max_authority=...)` is lowered to framed data, and `WorkspaceSource.lowered()` lowers a source without asking the workspace again. Third-party capabilities and external content have a harder time influencing the instruction layer.
- **Compaction survival**: `CompactionSurvival(keep_latest_by=...)` keeps the latest part of a capability kind across any compaction, and `lifetime='run'` limits that to the run that recorded it. State-like content no longer needs to be re-injected by hand.
- **Peers redesign**: built around `PeerNetwork`, `PeerEndpoint` and `SqlitePeerNetwork`, with durable execution. Multi-agent messaging code has to be rewritten (see below).
- **MCP and model support**: `MCPToolset` preserves tool result `_meta` and `annotations.audience`; Claude Opus 5.6 and Claude Sonnet 5.6 are supported; Fish Audio realtime and transcription models are added.
- **Harness and Pax 1.0**: both follow Pydantic AI with a fixed minor offset. Pax adds a freehand coding capability, `pax sessions --json` and cross-session search.

## Breaking changes

The Compatibility Notes are long. What library users are most likely to hit comes from Harness 1.0:

- Every `pydantic-ai-harness` 0.x deprecation shim is removed. `pydantic_ai_harness.experimental.*` moves to the graduated top-level modules, and `filesystem`, `subagents` and `spend` become `file_system`, `sub_agents` and `spend_limits`. Old paths now raise `ModuleNotFoundError`, `AttributeError` or `TypeError`.
- Deprecated argument aliases are removed: `CodeModeToolset(tool_selector=)` → `tools`; `PromptInjectionDefender(tool_filter=)` and `ToolOutputLimits(tool_filter=)` → `tools`; `DaytonaSandbox(auto_stop_interval=N)` (minutes) → `idle_timeout=N * 60` (seconds); `ExaAgent(timeout_ms=N)` → `timeout=N / 1000`.
- `DynamicWorkflow.reveal()` is renamed `reveal_permanently()`, with no alias.
- Peers: `PeerConnection`, `PeerInbox` and `LocalPeerInbox` are removed in favor of `PeerNetwork` and `PeerEndpoint`; `Peers(network, handle=)` becomes `Peers(network, address=...)`.
- Warnings about default changes are gone and the new defaults apply. Errors that were promised now raise, for example a guard returning neither `bool` nor `GuardrailResult`, or an invalid `summary_prompt`.
- Pax: the Playwright browser plugin and the `pydantic-ai-pax[playwright]` extra are removed, and `cdp_browser` is renamed `browser`. `/update` fails on Pax 0.78 or older and needs a reinstall.
- Who is affected: projects using `pydantic-ai-harness` that never cleared its deprecation warnings, multi-agent code using Peers, and Pax users. Projects on core `pydantic-ai` alone are less exposed.

## Migration guide

### From v2.83.0 to v2.84.0

```bash
# Step 1: clear HarnessDeprecationWarning on v2.83.x first
python -W error::DeprecationWarning your_app.py

# Step 2: upgrade
pip install --upgrade "pydantic-ai==2.84.0"

# upgrade Harness too if you use it
pip install --upgrade pydantic-ai-harness
```

```python
# Old (Harness 0.x aliases)
CodeModeToolset(tool_selector=my_selector)
DaytonaSandbox(auto_stop_interval=15)  # minutes

# New (Harness 1.0)
CodeModeToolset(tools=my_selector)
DaytonaSandbox(idle_timeout=15 * 60)  # seconds
```

Peers was redesigned, so there is no one-to-one replacement. Follow the mapping in the release notes (`PeerConnection` → `PeerNetwork`, `LocalPeerInbox(path=)` → `SqlitePeerNetwork(path)` or `InMemoryPeerNetwork()`) and rewrite registration and messaging. If `/update` fails in Pax, reinstall with `uv tool install pydantic-ai-pax`.

## How it compares

Recent framework releases are shifting from "do more" to "who may do what". Pydantic AI builds authority levels into capabilities and message history, while Agno's update a few days ago focused on making decisions traceable. The difference is that Pydantic AI puts the trust boundary into types and capability structure, so the framework remembers how trustworthy a piece of content is.

## Takeaway

I used to think prompt injection defense was mostly about filtering input. This release handles it structurally: content carries an authority level, lowered content enters the context only as framed data, and even compaction cannot revive a withdrawn tool. Authority is a property of the context, not a check applied afterward.

## References

- [Pydantic AI v2.84.0 release notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0)
- [Pydantic AI v2.83.0 release notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.83.0)
- [pydantic/pydantic-ai on GitHub](https://github.com/pydantic/pydantic-ai)
- [pydantic/pydantic-ai releases Atom feed](https://github.com/pydantic/pydantic-ai/releases.atom)
- [Framework Update | Pydantic AI v2.81.0](/posts/daily/2026-12-12-framework-pydantic-ai-v2.81.0) (zh-TW only)
- [Framework Update | Agno v3.3.5](/posts/daily/2026-12-20-framework-agno-v3.3.5-en)
