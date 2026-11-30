---
title: "Framework Update: AG2 v1.4.0"
date: 2026-11-30
category: daily
type: digest
tags: [ai-agent, framework, daily, ag2]
lang: en
description: "AG2 v1.4.0 removes the deprecated APIs from the 1.3 line and fixes a High-severity ACP permission flaw — allow_terminal=False used to be a declaration only, and never actually stopped a remote agent from running terminal commands"
tldr: "Two things in AG2 v1.4.0: (1) Security fix: ACP's allow_terminal=False was only declared at initialize and never checked by the handler, so a remote agent could run arbitrary commands on the host and read API keys out of its environment — 1.4.0 adds the check; (2) Breaking: OpenAIConfig now defaults to the Responses API, the 1.3 deprecated APIs (assembly/knowledge/TaskConfig) are gone, and the Anthropic and Gemini SDK version floors go up."
series:
  name: "AI Framework Changelog"
  order: 77
---

> :globe: [中文版](/posts/daily/2026-11-30-framework-ag2-v1.4.0)

## Release Info

| Item | Value |
|---|---|
| Framework | AG2 (formerly AutoGen) |
| Version | v1.4.0 |
| Previous version | v1.3.4 |
| Release date | 2026-11-29 |
| Release Notes | [v1.4.0](https://github.com/ag2ai/ag2/releases/tag/v1.4.0) |
| GitHub | [ag2ai/ag2](https://github.com/ag2ai/ag2) |
| Stars | 5.1k |

## Why this release matters

AG2 1.4 does two unrelated things at the same time. First, it pulls out every API that the 1.3 line had marked deprecated — `assembly`, `knowledge`, `TaskConfig`, `Agent.task()` — forcing a move to the 1.4 interfaces. Second, it patches a High-severity ACP permission flaw: `allow_terminal=False` used to mean "I'm telling the other side I won't allow a terminal," without actually enforcing it — a remote agent could still run commands on the host and read API keys out of its environment variables. For a project that's just bumping a version number, the impact is mostly deprecation cleanup. For anything wired up to a remote ACP agent, this release closes a gap where the config claimed protection it never delivered, and that should move the upgrade higher up the queue.

```diagram
title: AG2 ACP: declaring terminal=false without enforcing it
desc: A remote ACP agent ignores AG2's declared terminal capability and sends terminal/create anyway. Before 1.3.4 the handler executed it with no check; 1.4.0 adds the check and refuses.
caption: Simplified from the GHSA-4m42-h2gw-83m5 proof of concept; fs/* directory confinement worked correctly on both versions — only the terminal path went unchecked.
---
<svg viewBox="0 0 640 388">
  <line class="dg-rule" x1="130" y1="72" x2="130" y2="368"/>
  <line class="dg-rule" x1="510" y1="72" x2="510" y2="368"/>

  <path class="dg-line" d="M510 120H134" marker-end="url(#arrow)"/>
  <text class="dg-edge" x="320" y="108" text-anchor="middle" dominant-baseline="central">declares terminal off</text>

  <path class="dg-line dg-line--dashed" d="M130 168H506" marker-end="url(#arrow)"/>
  <text class="dg-edge" x="320" y="156" text-anchor="middle" dominant-baseline="central">ack</text>

  <path class="dg-line" d="M130 216H506" marker-end="url(#arrow)"/>
  <text class="dg-edge" x="320" y="204" text-anchor="middle" dominant-baseline="central">terminal/create</text>

  <rect class="dg-zone" x="40" y="236" width="486" height="108" rx="6"/>
  <text class="dg-tag" x="48" y="252" dominant-baseline="central">ALT</text>

  <path class="dg-line dg-line--warn dg-line--dashed" d="M510 284H134" marker-end="url(#arrow-warn)"/>
  <text class="dg-edge dg-text--warn" x="320" y="272" text-anchor="middle" dominant-baseline="central">1.3.4: runs it</text>

  <line class="dg-rule" x1="40" y1="304" x2="526" y2="304"/>

  <path class="dg-line dg-line--accent dg-line--dashed" d="M510 328H134" marker-end="url(#arrow-accent)"/>
  <text class="dg-edge" x="320" y="316" text-anchor="middle" dominant-baseline="central">1.4.0: refused</text>

  <rect class="dg-box" x="40" y="24" width="180" height="48" rx="6"/>
  <text class="dg-label" x="130" y="48" text-anchor="middle" dominant-baseline="central">Remote ACP Agent</text>
  <rect class="dg-box" x="420" y="24" width="180" height="48" rx="6"/>
  <text class="dg-label" x="510" y="48" text-anchor="middle" dominant-baseline="central">AG2 Host</text>
</svg>
```

## Key changes

- **The ACP terminal permission is now actually checked (security fix)**: `allow_terminal=False` used to only affect the client capability declared during `initialize`; `ACPBridge.create_terminal` ran a `terminal/create` request regardless. 1.4.0 adds a check in the handler that returns `method_not_found` when the flag is off → any project talking to a remote ACP agent with `allow_terminal=False` set should assume that protection never actually applied before this upgrade
- **OpenAIConfig now defaults to the Responses API**: the old Chat Completions behavior moves to a new `OpenAICompletionsConfig`; `OpenAIConfig` is now an alias for `OpenAIResponsesConfig`, and defaults to `store=True` → anything talking to a compatible server that only serves `/chat/completions` needs the new class, or requests will be shaped wrong
- **All the deprecated 1.3 assembly/knowledge/task APIs are gone**: `Agent(assembly=...)` becomes middleware, `Agent(knowledge=...)` becomes `KnowledgePlugin`, `TaskConfig`/`Agent(tasks=...)` becomes an explicit worker agent exposed through `Agent.as_tool()`, and `Agent.task()` becomes `Task(...)` → these only warned in 1.3; 1.4 removes them outright, so code that never addressed the deprecation warnings will fail with a `TypeError` or `AttributeError`
- **Higher version floors for the Anthropic and Gemini SDKs**: `anthropic` now requires `>=2,<3` (and drops `temperature`/`top_p`/`top_k`), `google-genai` requires `>=3.2,<4` (the Developer API now defaults to `v1`; `-preview` models need `api_version="v1beta"` set explicitly) → 1.3 never warned about either SDK version, so check what's installed before upgrading

## Breaking Changes

- `OpenAIConfig` is now the same as `OpenAIResponsesConfig`:
  - Affected: code using `OpenAIConfig` against a Chat-Completions-only server, or calling it positionally; switch to `OpenAICompletionsConfig` or name the arguments
- `AnthropicConfig` drops `temperature`, `top_p`, and `top_k`, and requires `anthropic>=2,<3`:
  - Affected: code still passing those three arguments will be rejected by the Messages API; remove the arguments before upgrading the SDK
- `Agent(assembly=...)`, `Agent(knowledge=...)`, `TaskConfig`/`Agent(tasks=...)`, and `Agent.task()` are all removed:
  - Affected: code using any of these names breaks outright — follow the mapping table in the 1.4 migration guide
- `google-genai` now requires `>=3.2,<4`, and the Developer API defaults to `v1`:
  - Affected: workflows on `-preview` or `-latest` alias models won't be able to reach the model without setting `api_version="v1beta"`

## Migration Guide

### Upgrading from v1.3.4 to v1.4.0

```bash
pip install --upgrade ag2==1.4.0 "anthropic>=2,<3" "google-genai>=3.2,<4"
```

Before upgrading, run `pytest -W error::DeprecationWarning` on 1.3 to surface every warning — AG2's own migration notes point out that warnings alone miss a few usages (`Agent(..., tasks=False)`, `agent.tasks`, `TaskConfig`, and `OpenAIConfig(...)` calls made without named arguments), which need a type checker or a manual code search instead.

```python
# Before (1.3): delegating a subtask
coordinator = Agent("coordinator", config=config, tools=[search], tasks=TaskConfig())

# After (1.4): build the worker explicitly, expose it through as_tool()
worker = Agent("worker", prompt="Complete the assigned task concisely. Return only the result.", config=config, tools=[search])
coordinator = Agent(
    "coordinator",
    prompt="Delegate independent work to task_worker, then combine the results.",
    config=config,
    tools=[search, worker.as_tool(description="Complete a focused sub-task.")],
)
```

If your project talks to a remote ACP agent, upgrading doesn't erase whatever exposure already happened — if an agent you connected to before 1.3.4 actually sent a `terminal/create` request, the host's environment variables and anything outside `fs_root` may already have leaked. That's something to go back and check in logs, not something the code change fixes retroactively.

## Compared to other frameworks

The root cause here is worth remembering: AG2's ACP client treated "declare a capability at `initialize`" and "decide whether to act on the matching request" as two separate things — the declaration only affected the handshake, with no wiring back into whether the handler would actually run. That's how "telling the other side no" and "actually stopping it" drifted apart. Frameworks like LangGraph and Mastra, when handling MCP or tool calls, typically make "was this capability declared" the gate that dispatch checks directly — an undeclared method never reaches its handler. AG2's fix here (a single check added at the top of `create_terminal`) reconnects the same two things, but the same pattern was already correct on the `elicitation_policy` side of the same client. Which means the same library can have inconsistent guardrails across different capabilities — anyone integrating a third-party protocol should check each capability individually for this exact gap, rather than assuming one protection mechanism covers all of them.

## Today's takeaway

I used to assume that for a "capability declaration" protocol like ACP or MCP, setting `allow_terminal=False` on the client side meant that capability was off, full stop. Reading through this vulnerability writeup made it clear that isn't guaranteed: declaring a capability (the client capabilities sent at `initialize`) and enforcing it (whether the handler actually refuses) are two separate steps in the protocol spec, and the SDK doesn't automatically wire them together. When they aren't wired together, nothing throws an error — the setting simply never does anything. For any protocol that lets a third-party agent reach into your system, "the config says it's off" and "it's actually blocked" are worth writing a test to confirm directly, rather than trusting what the docs say.

## References

- [AG2 v1.4.0 Release Notes](https://github.com/ag2ai/ag2/releases/tag/v1.4.0)
- [ag2ai/ag2 on GitHub](https://github.com/ag2ai/ag2)
- [Full Changelog: v1.3.4...v1.4.0](https://github.com/ag2ai/ag2/compare/v1.3.4...v1.4.0)
- [AG2 1.4 Migration Guide](https://github.com/ag2ai/ag2/blob/v1.4.0/website/docs/user-guide/migrating_to_1_4.mdx)
- [GHSA-4m42-h2gw-83m5: ACP terminal permission bypass](https://github.com/ag2ai/ag2/security/advisories/GHSA-4m42-h2gw-83m5)
- [Framework Update: AG2 v1.3.2](/posts/daily/2026-11-16-framework-ag2-v1.3.2-en)
