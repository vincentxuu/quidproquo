---
title: "Framework Update | Pydantic AI v2.80.0"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, framework, daily, pydantic-ai]
lang: en
description: "Pydantic AI v2.80.0 fixes four security advisories, including a high-severity one where browser tools could bypass the egress policy and read the internal network; new features include AdaptiveReasoning, max_tool_concurrency and InContextCompaction"
tldr: "The first thing to read in Pydantic AI v2.80.0 is the four security advisories: browser tools could reach the internal network past the egress policy (high), credentials added server-side to tool arguments were sent to the frontend, and two paths let the model provider read files with the application's credentials. Projects using pydantic-ai-harness browsers, MCP Apps or the UI adapters should move to 2.80.0 and harness 0.80.0 soon."
series:
  name: "AI Framework Changelog"
  order: 82
---

> :globe: [中文版](/posts/daily/2026-12-09-framework-pydantic-ai-v2.80.0)

## Version info

| Item | Value |
|---|---|
| Framework | Pydantic AI |
| Version | v2.80.0 (plus v1.107.12 for the 1.x line) |
| Previous | [v2.79.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.79.0) |
| Released | 2026-12-09 (the release title says 2026-12-08) |
| Release notes | [v2.80.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0) |
| GitHub | [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) |
| Stars | About 21.6k |

## Why this release matters

The feature list is long, but what matters most to agent developers is the Security section at the top. All four advisories are about the same thing: when an agent works for a user, whether it can end up using the application's own permissions to touch things it should not. A browser opening internal addresses, server-side credentials reaching the frontend, a model provider reading a file someone else named with your key: all the same class of problem. On the feature side, the release keeps adding controls for long-running, multi-tool agents: reasoning effort per request, a cap on concurrent tools, and history compaction by the conversation's own model.

## Key changes

### Security fixes

- **[GHSA-7rc6-jpf2-2wcw](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-7rc6-jpf2-2wcw) (CVE-2026-148141, high)**: a page opened by `PlaywrightBrowser` or `CDPBrowser` could reach loopback, private-network and link-local addresses the egress policy refuses, through redirects, worker traffic, speculation rules and similar paths, and in most cases read the responses. Affects `pydantic-ai-harness` 0.24.0–0.79.0 → when an agent opens pages an attacker can influence, internal services may be readable. The advisory also lists paths the fix does not cover, with a network-level mitigation.
- **[GHSA-h696-j8vf-685g](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-h696-j8vf-685g) (CVE-2026-148142, medium)**: a value an application added to an MCP App tool's arguments in a capability hook such as `before_tool_execute`, or in a `WrapperToolset`, was sent to the chat frontend as the tool input → a server-side credential added this way reached every user who triggered the tool through `VercelAIAdapter` or `AGUIAdapter`. Affects 2.57.0–2.79.0.
- **[GHSA-985j-fggj-xw7r](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-985j-fggj-xw7r) (medium)**: `CodeMode` and deferred tool results could rebuild data from a tool result or an external answer as a file, so the next model request downloaded a local-network URL or the model provider read an `s3://` object with the application's credentials.
- **[GHSA-hhg5-78fg-8wp7](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-hhg5-78fg-8wp7) (CVE-2026-148247, medium)**: a client-submitted file URL pointing into the model provider's storage (such as the Gemini Files API or Cloud Storage) passed `sanitize_messages` and the UI adapters, so the provider read that file with the application's credentials. The 1.x line is fixed in v1.107.12.

### New features

- **`AdaptiveReasoning`**: sets thinking effort per model request, high when a turn starts or a tool fails and lower on routine steps → no need to fix one reasoning level for the whole run; one more knob between cost and quality.
- **`Agent(max_tool_concurrency=...)`**: caps how many tools run at once → no more hand-rolled semaphores when tools hit external APIs or heavy resources.
- **`InContextCompaction` (opt-in)**: the conversation's own model compacts history from the cached prefix; `SummarizingCompaction` also gains a summary token budget and `incremental_instruction` → long-conversation compaction can reuse the prompt cache instead of calling a separate summarizer to read everything again.
- **`process_history` capability hook**: `ProcessHistory` now runs on this hook → custom history processing has a formal attachment point.
- **`ModelFallback(passes=N)`**: when the whole fallback chain fails, rerun it N times with backoff.
- **`ToolReturnPart.outcome='skipped'`**: tool calls skipped after a final result are explicitly marked, and the Vercel AI and AG-UI adapters carry that through.
- **Other**: `parse_permission_rule` parses Claude Code-style permission rule strings; a DBOS `ExternalEventWaiter` lets `AskUser` wait durably inside a workflow; `gemini-4-live` support; Pax, the agent app shipped in the repo, gains a `/diffs` review browser and a bubblewrap sandbox option.

## Breaking changes

The Compatibility Notes in the release list several behavior and naming changes to check before upgrading:

- `KeenableSearch(num_results=...)` → `KeenableSearch(max_results=...)`
- `PixeltableToolset.similarity_search(idx=...)` → `similarity_search(index_name=...)`
- Pax's agent name and Logfire instrumentation scope change from `clai2` to `pax`: affects Logfire queries and dashboards that filter by scope name.
- Temporal and DBOS child workflow usage now counts toward the parent run's `RunUsage` and `UsageLimits`: projects running sub-agents as child workflows may hit `UsageLimits` earlier than before.
- `run_stream()` now runs deferred tool call handlers before ending the run on a deferred tool call; `FileUrl` and `BinaryContent.from_path` infer media types from a fixed table.
- On Mistral's own API, the `'OK'` separator after tool messages is no longer sent, controlled by `MistralModelProfile.mistral_supports_user_message_after_tool_message`.

## Migration guide

### Upgrading from v2.79.x to v2.80.0

```bash
# Step 1: update dependencies (upgrade harness too if you use it)
pip install --upgrade "pydantic-ai==2.80.0" "pydantic-ai-harness==0.80.0"

# Projects still on the 1.x line
pip install --upgrade "pydantic-ai==1.107.12"
```

```python
# Step 2: only needed if you use the renamed parameters
# Old
search = KeenableSearch(num_results=5)
results = toolset.similarity_search(query, idx="docs")
# New
search = KeenableSearch(max_results=5)
results = toolset.similarity_search(query, index_name="docs")
```

After upgrading, check two things: whether any capability hook or `WrapperToolset` puts keys into tool arguments (even with the fix, credentials should not travel that way), and, for deployments where browser tools open external pages, block the internal network again at the network layer as the advisory suggests.

## Compared with other frameworks

On the same day, Microsoft Agent Framework python-1.27.0 also turned boundary questions into breaking changes, such as who owns an injected client and shell paths only accepting absolute paths. Both frameworks' recent releases focus on similar ground: features are already plentiful, and the effort now goes into the boundaries of agents holding the application's permissions. The difference is that Pydantic AI fixed reported issues and published advisories this time, while Microsoft tightened defaults on its own initiative.

## Today's takeaway

I used to think agent credential leaks were mostly about prompt injection tricking the model into saying a key. GHSA-h696 in this release is a different kind: no model made a mistake; the framework simply synced server-side tool arguments to the frontend as-is, and the credential landed in every user's browser.

## References

- [Pydantic AI v2.80.0 release notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0)
- [Pydantic AI v1.107.12 release notes](https://github.com/pydantic/pydantic-ai/releases/tag/v1.107.12)
- [pydantic/pydantic-ai on GitHub](https://github.com/pydantic/pydantic-ai)
- [GHSA-7rc6-jpf2-2wcw: browser tools bypass the egress policy](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-7rc6-jpf2-2wcw)
- [GHSA-h696-j8vf-685g: MCP App tool arguments sent to the frontend](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-h696-j8vf-685g)
- [GHSA-985j-fggj-xw7r: CodeMode and deferred tool results rebuilt as files](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-985j-fggj-xw7r)
- [GHSA-hhg5-78fg-8wp7: file URLs into provider storage](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-hhg5-78fg-8wp7)
- [Microsoft Agent Framework python-1.27.0 release notes](https://github.com/microsoft/agent-framework/releases/tag/python-1.27.0)
- [Framework Update | Pydantic AI v2.77.0](/posts/daily/2026-11-29-framework-pydantic-ai-v2.77.0-en)
