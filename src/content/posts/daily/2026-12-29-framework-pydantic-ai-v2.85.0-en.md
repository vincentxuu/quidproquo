---
title: "Framework Update | Pydantic AI v2.85.0"
date: 2026-12-29
category: daily
type: digest
tags: [ai-agent, framework, daily, pydantic-ai]
lang: en
description: "Pydantic AI v2.85.0 makes MCP skills loadable on demand and lets on_deactivate see how a run ended, while tightening MCP return_schema, GraphBuilder and pydantic_evals matching"
tldr: "Pydantic AI v2.85.0 adds MCP(include_skills=True), RunContext.run_error and LogfireHistorySource. There are no big renames, but MCP return_schema no longer wraps result, GraphBuilder unwraps End and StepNode, and pydantic_evals compares booleans more strictly, so evals that used to pass may now fail."
series:
  name: "AI Framework Changelog"
  order: 106
---

> :globe: [中文版](/posts/daily/2026-12-29-framework-pydantic-ai-v2.85.0)

## Release info

| Item | Value |
|---|---|
| Framework | Pydantic AI |
| Version | v2.85.0 |
| Previous | [v2.84.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0) |
| Released | 2026-12-28 |
| Release notes | [v2.85.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0) |
| GitHub | [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) |
| Stars | Not retrieved today |

## Why this release matters

The release notes are long again: dozens of features and over a hundred fixes, most of them for the Pax app that ships in the repo and for `voice-authority` permission patches. Library users should look at two things. First, the capability lifecycle is more complete: a hook can read why a run ended, and skills offered by an MCP server can be loaded later. Second, several checks that used to be lenient are now strict. Nothing is renamed and nothing raises an error, but tests that were green may turn red. That kind of change tends to surface only after the upgrade.

## Key changes

- **Deferred MCP skills**: `MCP(include_skills=True)` offers an MCP server's skills as deferred capabilities → you no longer put every skill into context up front; they load when needed.
- **`RunContext.run_error`**: `on_deactivate` can read how the run ended → cleanup hooks can tell success from failure without tracking state themselves.
- **Run-scoped content survives compaction**: the run-scoped parts of `DynamicWorkflow` and `RepoContext` are kept after compaction with `lifetime='run'`, and a `SubAgents` loaded mid-run with `defer_loading=True` can use task control → dynamically loaded capabilities lose less state in long runs.
- **`LogfireHistorySource`**: `ConversationSearch` can search an agent's past runs in its Logfire traces → no separate history index, provided you already use Logfire.
- **State becomes readable**: the Memory snapshot is returned from `get_state` as `MemoryState`, and `ReportStaleFiles` moves onto `StatePart` → code that reads state needs updating (see below).
- **Model support**: `BedrockConverseModel` now serves OpenAI GPT-6.3 Astra, and the Harness `Advisor` gains `model_settings` for local consultations.
- **Pax**: adds `/copy`, `/rename`, `when_idle` delivery and an agent37 workspace provider, among others. These affect Pax users only.

## Breaking changes

The Compatibility Notes are long. Library users are most likely to hit these:

- **MCP tool `return_schema`**: it no longer describes the `{"result": ...}` wrapper and describes the inner value directly. Read the schema from `return_schema` itself, not `properties.result`. With `include_return_schema=True` and `CodeMode`, the model now sees the inner schema, and an empty one (such as FastMCP's `-> object`) logs a warning.
- **`GraphBuilder` unwraps nodes**: on edges inferred from the return hint, a function step hinted to return only `End` now ends the graph with `x` instead of `End(x)`. A step or join that is the only one hinted through `as_node()` receives the bound inputs. Drop `.data` or `.inputs` on the receiving side. Edges you add yourself are unchanged.
- **`pydantic_evals` matching is stricter**: an evaluator returning `numpy.bool_` now records an assertion, not a 1.0/0.0 score, so a passing report can fail. `has_attributes` and `ArgumentCorrectness` no longer match booleans against numbers (`True` no longer equals `1`). Duplicate-name numbering and the order of `SpanNode.descendants` also changed.
- **`SqlitePeerNetwork`**: raises `UserError` when another non-root user owns the database directory or the path is not a regular file.
- **`CDPBrowser` is more closed by default**: under an enforced egress policy (the default), pages have no `RTCPeerConnection`, WebTransport fails, and `mailto:` and `file://` pages are refused. To keep WebRTC, pass `block_private_addresses=False` with no domain rules.
- **Graph and durable details**: tasks still running when an error ends the run are cancelled as you leave `graph.iter()`. For services on Hatchet, Temporal, Prefect and similar engines, the release notes ask you to let in-flight runs finish before upgrading, or replay can raise `NonDeterminismError` (Hatchet) or repeat model requests (the deprecated PrefectAgent).
- Affected: projects using MCP return schemas or CodeMode, `GraphBuilder`, `pydantic_evals` suites, and durable-execution services. Projects using only a basic `Agent` with tools are less affected.

## Migration guide

### Upgrading from v2.84.0 to v2.85.0

```bash
# Step 1: with a durable engine, let in-flight runs finish first
# Step 2: upgrade
pip install --upgrade "pydantic-ai==2.85.0"

# Step 3: run your evals once to catch stricter matching
pytest -m eval
```

```python
# Old: read the MCP return schema from the outer result wrapper
value_schema = return_schema["properties"]["result"]

# New: return_schema is the inner value itself
value_schema = return_schema
```

```python
# To keep a 1.0 / 0.0 score, don't return numpy.bool_ directly
return float(value)
```

Write `has_attributes` queries with the type the span actually records, such as `{'flag': 1}`, rather than relying on `True` matching `1`. If a `GraphBuilder` receiver read `.data` or `.inputs`, remove that access.

## How it compares

Pydantic AI keeps turning agent state into typed, queryable objects (`MemoryState`, `StatePart`, `run_error`). That differs from LangGraph, which keeps state in checkpoints: one relies on capability lifecycles, the other on graphs and persistence. A second signal in this release is that evals are getting stricter, with booleans and numbers no longer mixed. Results from the new version may not be directly comparable with old ones.

## Takeaway

I used to think upgrade risk came mainly from renames and removals. This release has no big renames, yet the risk sits in checks that went from lenient to strict: the same test goes from green to red with no error saying the framework changed. After upgrading, rerun your evals first instead of only watching for errors.

## References

- [Pydantic AI v2.85.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0)
- [Pydantic AI v2.84.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0)
- [pydantic/pydantic-ai GitHub](https://github.com/pydantic/pydantic-ai)
- [pydantic/pydantic-ai releases Atom feed](https://github.com/pydantic/pydantic-ai/releases.atom)
- [Framework Update | Pydantic AI v2.84.0](/posts/daily/2026-12-24-framework-pydantic-ai-v2.84.0-en)
- [Framework Update | Pydantic AI v2.81.0](/posts/daily/2026-12-12-framework-pydantic-ai-v2.81.0-en)
