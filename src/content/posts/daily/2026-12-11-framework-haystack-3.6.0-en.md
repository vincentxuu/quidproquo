---
title: "Framework Update | Haystack v3.6.0"
date: 2026-12-11
category: daily
type: digest
tags: [ai-agent, framework, daily, haystack]
lang: en
description: "Haystack 3.6 adds two experimental agent hooks: BackupAnswerHook writes a final answer when an agent hits its step limit, and ToolBudgetHook caps how often each tool can be called per run. The release also changes several behaviors, including OpenAI refusals now reported as content_filter and different RecursiveDocumentSplitter chunks"
tldr: "Haystack v3.6.0 turns 'how does an agent wrap up at its limit' into built-in hooks: BackupAnswerHook makes one extra tool-less model call to write an answer when max_agent_steps runs out, and ToolBudgetHook returns an error result instead of running over-budget tool calls. When upgrading, watch for changed RecursiveDocumentSplitter chunk boundaries (re-split and re-index), OpenAI refusals now reporting finish_reason content_filter, and hook_point becoming a reserved state key."
series:
  name: "AI Framework Changelog"
  order: 86
---

> :globe: [中文版](/posts/daily/2026-12-11-framework-haystack-3.6.0)

## Release Info

| Item | Value |
|---|---|
| Framework | Haystack |
| Version | `v3.6.0` |
| Previous | `v3.5.0` |
| Released | 2026-12-10 |
| Release Notes | [GitHub Release](https://github.com/deepset-ai/haystack/releases/tag/v3.6.0) |
| GitHub | [deepset-ai/haystack](https://github.com/deepset-ai/haystack) |
| Stars | 27.2k |

## Why This Release Matters

When we covered Haystack 3.4, the focus was how long-running agents compress their context. This release tackles a different question: how should an agent wrap up when it hits its limit?

Previously, when an `Agent` hit `max_agent_steps`, the conversation could end on a tool call or tool result, and the caller got no text answer. `BackupAnswerHook` makes the remedy built-in: after the run stops, it calls a tool-less model once more and appends the reply to `messages`. `ToolBudgetHook` prevents the problem earlier by capping how many times each tool can be called in one run. Over-budget calls don't execute; the model gets an error result saying the budget is used up and finishes with what it already has.

Both hooks are marked experimental, but they address common production failures: a search tool called over and over, runaway cost, and no answer at the end. Until now you had to write this protection yourself; now there is an official version to swap in.

## Key Changes

- **`BackupAnswerHook` (experimental)**: registered under `after_run`; when a run ends with `exit_reason="max_agent_steps"`, it makes one extra call to its own chat generator (without tools) to write a final answer, passing the Agent's system prompt so language and formatting carry over → callers no longer get a result that is only tool calls with no text. `exit_reason` is left unchanged; `exit_reasons` extends coverage to exits such as `"token_budget_exceeded"`. If the backup call fails, a warning is logged and `messages` is untouched (unless `raise_on_failure` is set)
- **`ToolBudgetHook` (experimental)**: registered under `before_tool`; sets per-run call limits keyed by tool name or `"*"` → over-budget calls are not executed, and rejected calls are recorded as tags on the hook's tracing span so you can see which tool was throttled
- **`hook_point` written to State**: before running each hook point's hooks, the Agent writes the current hook point (for example `"before_llm"` or `"after_tool"`) to the `hook_point` State key → one hook registered at several points can behave differently at each, for instance avoiding a reminder message becoming the Agent's last message after tools run
- **`FallbackChatGenerator` fallback on filtering and truncation**: new `fallback_on_content_filter` and `fallback_on_incomplete_response` options (both off by default) → a filtered or token-limit-truncated reply can be retried with the next generator in the list
- **Parallel evaluators**: `LLMEvaluator`, `ContextRelevanceEvaluator` and `FaithfulnessEvaluator` gain `max_workers`, for both `run` and `run_async`; the default of 1 stays sequential, and results and metadata keep input order
- **`HTMLToDocument(extract_metadata=True)`**: stores `html_title`, `html_author`, `html_date`, `html_description` and `html_sitename` in `Document.meta` (off by default) → RAG citations can use page titles, and documents can be filtered by date
- **`include_rate_limit_headers`**: OpenAI and Azure OpenAI chat generators can put `x-ratelimit-*` headers into the reply's `meta["rate_limit_headers"]` (off by default; when streaming, only on the final reply)

## Breaking Changes

There is no large API-signature change, but a batch of behavior changes is worth checking one by one before upgrading:

- **`hook_point` is now a reserved Agent state key**
  - Impact: if your `state_schema` defines `hook_point`, the Agent raises `ValueError` at construction; rename it in the schema and in any tool or hook that reads it
- **`RecursiveDocumentSplitter` produces different chunks**
  - For text with runs of blank lines or other whitespace, chunk boundaries and counts change; with `split_unit="char"` or `"token"` and the default `"sentence"` separator, boundaries can also shift where whitespace follows a sentence
  - Impact: indexes that rely on stable chunk boundaries need re-splitting and re-indexing
- **OpenAI refusals now set `finish_reason` to `"content_filter"`**
  - `OpenAIChatGenerator` and `OpenAIResponsesChatGenerator` no longer report `"stop"` when the model refuses, matching `AnthropicChatGenerator`; the refusal text stays in `meta["refusal"]`
  - Impact: an Agent without tools goes from `exit_reason="text"` to `"content_filter"`, so update any routing that depends on `exit_reason`
- **OpenAI Responses generators no longer copy `tools` into reply meta**
  - The API echoes back every tool definition sent, and replies are kept in chat history; the release notes say this was 86% of the size in one measured Agent trace. Nothing is lost: tools are still recorded in the `haystack.agent.tools` and `haystack.agent.step.llm.input` tags
  - Impact: code reading `reply.meta["tools"]` should use the tools it passed to the generator
- **Reasoning summary separator changes from `"\n"` to `"\n\n"`**: code that splits `ChatMessage.reasoning.reasoning_text` on newlines needs adjusting, or can read `reasoning.extra["reasoning_items"]`
- **Evaluator `meta` output format changes**: `LLMEvaluator`, `FaithfulnessEvaluator` and `ContextRelevanceEvaluator` now return one meta dict per input, in the same order as `results`; when no reply has metadata, it is now a list of empty dicts instead of `None`, so check with `any(output["meta"])`
- **`FaithfulnessEvaluator` raises `ValueError` on malformed output**: mismatched counts of `statements` and `statement_scores`, or non-list values, now raise (with the default `raise_on_failure=True`) instead of being scored; set `raise_on_failure=False` to mark such inputs as failed and exclude them from the score
- **Metadata filters no longer treat booleans as numbers**: in `InMemoryDocumentStore`, `MetadataRouter` and `document_matches_filter`, `False` no longer equals `0` and `True` no longer equals `1`; filters that relied on this should use the stored type, or `in` with both values such as `[True, 1]`
- **`TextCleaner` now makes one pass per pattern**: long `remove_regexps` lists get slower, and overlapping patterns can give different results (for example `["bc", "ab"]` on `"abc"` used to return `"c"` and now returns `"a"`); a global inline flag such as `(?s)` at the start of the first pattern now applies only to that pattern, and a pattern referring to a group in another pattern now raises `re.error` at construction
- **`JsonSchemaValidator` applies an array schema to the whole list**: if you validated each inner array with the same array schema, wrap it in an outer array schema: `{"type": "array", "items": old_schema}`

## Migration Guide

### Upgrading from 3.5.x to 3.6.0

```bash
pip install --upgrade "haystack-ai==3.6.0"
```

Search your code for the following usages first, then decide what to change:

```python
# 1. Reserved state key: rename, or Agent construction raises ValueError
state_schema = {"hook_point": {"type": str}}      # old
state_schema = {"my_hook_point": {"type": str}}   # new

# 2. Routing on exit_reason: refusals are now content_filter
if result["exit_reason"] == "text":
    ...
elif result["exit_reason"] == "content_filter":   # newly handled
    ...

# 3. JsonSchemaValidator: wrap the array schema in an outer one
schema = {"type": "array", "items": old_schema}
```

Indexes built with `RecursiveDocumentSplitter` must be re-split and re-written to the document store after upgrading; projects that use none of the above can upgrade directly. To try the new safeguards, the smallest change is attaching the two hooks:

```python
from haystack.components.agents import Agent
from haystack.components.generators.chat import OpenAIResponsesChatGenerator
from haystack.hooks.backup_answer import BackupAnswerHook
from haystack.hooks.budget import ToolBudgetHook

agent = Agent(
    chat_generator=OpenAIResponsesChatGenerator(),
    tools=[search, fetch_page],
    max_agent_steps=10,
    hooks={
        "before_tool": [ToolBudgetHook(budgets={"search": 5, "*": 20})],
        "after_run": [BackupAnswerHook(chat_generator=OpenAIResponsesChatGenerator())],
    },
)
```

## Comparison With Other Frameworks

Frameworks handle "the agent hit its limit" at different layers. Most treat step or cost limits as parameters: hitting one raises an exception or returns a half-finished result, and wrap-up is left to the caller. Haystack makes both the budget and the wrap-up hook-level components that can be combined and swapped. The cost is that the API is still experimental and its interface may change.

## Takeaway

I used to think an agent's step limit was just a safety valve, and hitting it meant failure. `BackupAnswerHook` shows the limit can be designed as a degraded mode: once the budget is spent, finish from the conversation history without tools, so the user at least gets an answer. Whether to adopt it depends on whether you accept one extra model call in exchange for never returning an empty result.

## References

- [Haystack v3.6.0 — GitHub Release](https://github.com/deepset-ai/haystack/releases/tag/v3.6.0)
- [Haystack v3.5.0 — GitHub Release](https://github.com/deepset-ai/haystack/releases/tag/v3.5.0)
- [deepset-ai/haystack — GitHub](https://github.com/deepset-ai/haystack)
- [Haystack v3.4.0 — previous framework update (context compaction)](/posts/daily/2026-10-16-framework-haystack-3.4.0-en)
