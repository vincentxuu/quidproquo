---
title: "Framework Update | LangGraph 1.3.0"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, framework, daily, langgraph]
lang: en
description: "LangGraph 1.3.0 drops Python 3.10 and cuts the per-node cost of stream_mode=messages on long conversations, from about 321 to about 122 microseconds at 5,000 messages"
tldr: "LangGraph 1.3.0 has one breaking change: requires-python is now 3.11 or later. The rest is streaming performance and fixes: with messages streaming, each node no longer rescans the whole history, and input messages without an id get a stable id derived from the run id."
series:
  name: "AI Framework Changelog"
  order: 81
---

> :globe: [中文版](/posts/daily/2026-12-09-framework-langgraph-1.3.0)

## Version info

| Item | Value |
|---|---|
| Framework | LangGraph |
| Version | 1.3.0 |
| Previous | 1.2.25 |
| Released | 2026-12-08 |
| Release notes | [langgraph==1.3.0](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0) |
| GitHub | [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) |
| Stars | About 46.0k |

## Why this release matters

After 25 patch releases on 1.2.x, LangGraph uses a minor release to drop Python 3.10. There is no new agent primitive. The release fixes two things long-running agents hit: the cost of `stream_mode="messages"` rescanning the whole history at every node once a conversation gets long, and servers needing a stable id to find a run's input messages. Projects still on Python 3.10 have to upgrade their runtime first.

## Key changes

- **Python 3.10 dropped** ([#9977](https://github.com/langchain-ai/langgraph/pull/9977)): `langgraph`, `prebuilt`, `sdk-py` and `cli` all move to `requires-python >=3.11` → installers keep 3.10 environments on the last compatible release instead of upgrading to 1.3.0. The PR gives two reasons: 3.10 is end of life, and `langchain-core` has required 3.11 since 1.8.0.
- **messages streaming reads only new messages** ([#10070](https://github.com/langchain-ai/langgraph/pull/10070)): `StreamMessagesHandler` used to record the id of every input message at the start of each node. It now remembers how far it read last time and reads only what was added. If the list was edited in place, replaced with `Overwrite` or shortened by `RemoveMessage`, it rereads the whole list as before → what gets streamed does not change, and long-conversation agents lose a linear scan on the event loop.
- **Other streaming-path optimizations** ([#10072](https://github.com/langchain-ai/langgraph/pull/10072)): history is skipped even when a node returns the whole state, strings and bytes are no longer scanned character by character, and interleaved subgraphs keep separate caches → in the PR's benchmark, with 5,000 messages and nodes that echo the state back, handler cost drops from about 1,906 to about 180 microseconds per node.
- **Id-less input messages get ids derived from the run id** ([#9991](https://github.com/langchain-ai/langgraph/pull/9991)): when `configurable["run_id"]` is a UUID, a root graph's input message without an id gets `uuid5(run_id, "input:{channel}:{index}")`; without a run id it still gets a random uuid4. `langgraph.graph.message.input_message_id()` is exported → servers can find a run's input messages without reading checkpoints or stamping ids themselves.
- **Sync streaming hung with `max_concurrency=1`** ([#10018](https://github.com/langchain-ai/langgraph/pull/10018)): with messages, custom or tools streaming, or `subgraphs=True`, the waiter that collects output took one slot in the thread pool. With a single slot the run waited forever. It is now a future that holds no slot → sync streaming with a concurrency limit no longer hangs, and N slots really run N tasks at once.
- **v3 run stream forwards cancel messages** ([#9727](https://github.com/langchain-ai/langgraph/pull/9727)).

### messages streaming cost on long conversations

The chart shows the end-to-end benchmark from #10070: a 10-node `MessagesState` graph, measuring how much extra each node costs with `"messages"` compared with `"updates"` only. The longer the history, the bigger the gap.

```diagram
title: The longer the history, the more messages streaming saves
desc: 10-node MessagesState graph; extra cost per node drops from 62 to 53 microseconds at 100 messages, 110 to 65 at 1,000, and 321 to 122 at 5,000.
caption: Data: end-to-end benchmark in LangGraph PR #10070 (extra cost per node of messages over updates, in microseconds). Hollow is before the change, filled is after. Scale x = 200 + microseconds × 1.2, axis starts at 0.
---
<svg viewBox="0 0 640 220">
  <text class="dg-small" x="200" y="24" dominant-baseline="central">Extra cost per node (µs)</text>
  <line class="dg-grid" x1="320" y1="48" x2="320" y2="180"/>
  <line class="dg-grid" x1="440" y1="48" x2="440" y2="180"/>
  <line class="dg-grid" x1="560" y1="48" x2="560" y2="180"/>
  <line class="dg-axis" x1="200" y1="48" x2="200" y2="180"/>
  <text class="dg-small" x="200" y="200" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-small" x="320" y="200" text-anchor="middle" dominant-baseline="central">100</text>
  <text class="dg-small" x="440" y="200" text-anchor="middle" dominant-baseline="central">200</text>
  <text class="dg-small" x="560" y="200" text-anchor="middle" dominant-baseline="central">300</text>

  <line class="dg-axis" x1="264" y1="72" x2="274" y2="72"/>
  <line class="dg-axis" x1="278" y1="112" x2="332" y2="112"/>
  <line class="dg-axis" x1="346" y1="160" x2="585" y2="160"/>

  <circle class="dg-point dg-point--hollow dg-c-muted" cx="274" cy="72" r="6"/>
  <circle class="dg-point dg-c-accent" cx="264" cy="72" r="6"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="332" cy="112" r="6"/>
  <circle class="dg-point dg-c-accent" cx="278" cy="112" r="6"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="585" cy="160" r="6"/>
  <circle class="dg-point dg-c-accent" cx="346" cy="160" r="6"/>

  <text class="dg-sub dg-text--accent" x="252" y="72" text-anchor="end" dominant-baseline="central">53</text>
  <text class="dg-sub" x="286" y="72" dominant-baseline="central">62</text>
  <text class="dg-sub dg-text--accent" x="266" y="112" text-anchor="end" dominant-baseline="central">65</text>
  <text class="dg-sub" x="344" y="112" dominant-baseline="central">110</text>
  <text class="dg-sub dg-text--accent" x="334" y="160" text-anchor="end" dominant-baseline="central">122</text>
  <text class="dg-sub" x="597" y="160" dominant-baseline="central">321</text>

  <text class="dg-small dg-text--series" x="585" y="138" text-anchor="middle" dominant-baseline="central">Before</text>
  <text class="dg-small dg-text--series" x="346" y="138" text-anchor="middle" dominant-baseline="central">After</text>

  <text class="dg-label" x="184" y="72" text-anchor="end" dominant-baseline="central">100 msgs</text>
  <text class="dg-label" x="184" y="112" text-anchor="end" dominant-baseline="central">1,000 msgs</text>
  <text class="dg-label" x="184" y="160" text-anchor="end" dominant-baseline="central">5,000 msgs</text>
</svg>
```

## Breaking changes

- `requires-python >=3.10` → `requires-python >=3.11`
- Affected: projects still running Python 3.10. `langgraph`, `langgraph-prebuilt`, `langgraph-sdk` and `langgraph-cli` all change together.

Nothing else changes the public API. Id derivation only applies to input messages that have no id when the config carries a UUID run id. The PR states that a reused run id logs a warning and falls back to a random id, so earlier messages are not replaced.

## Migration guide

### Upgrading from 1.2.x to 1.3.0

```bash
# Step 1: make sure the runtime is Python 3.11 or later
python --version

# Step 2: update the dependency
pip install --upgrade "langgraph==1.3.0"
```

No code changes are needed. If your server stamps ids on input messages itself, you can switch to the exported function so both sides compute the same id:

```python
from langgraph.graph.message import input_message_id

# run_id must be a UUID; key is the state channel name, index is the message's position in the input list
msg_id = input_message_id(run_id, "messages", 0)
```

## Compared with other frameworks

In November this site covered Microsoft Agent Framework python-1.25.0 dropping Python 3.10. With LangGraph now doing the same, the main Python agent frameworks are moving their floor to 3.11. On performance, this release deals with framework overhead once conversations get long, the same kind of problem as Pydantic AI's recent fix for streaming with a token limit getting slower as the response grows: as agent conversations get longer, linear scans inside the framework become a visible cost.

## Today's takeaway

I used to think slow streaming was mostly about model output speed. The numbers in #10070 show that, to avoid sending the same message twice, the framework rescanned the whole history at every node; at 5,000 messages that bookkeeping alone cost about 200 microseconds per node. The problem was not the model but how the framework remembered what it had already seen.

## References

- [LangGraph 1.3.0 release notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0)
- [langchain-ai/langgraph on GitHub](https://github.com/langchain-ai/langgraph)
- [PR #9977: drop Python 3.10 support in langgraph](https://github.com/langchain-ai/langgraph/pull/9977)
- [PR #10070: scan only new input messages in stream_mode=messages](https://github.com/langchain-ai/langgraph/pull/10070)
- [PR #10072: optimize StreamMessagesHandler output, subgraph and v2 streaming paths](https://github.com/langchain-ai/langgraph/pull/10072)
- [PR #9991: derive id-less input message ids from the run id](https://github.com/langchain-ai/langgraph/pull/9991)
- [PR #10018: stop the sync stream waiter from taking a max_concurrency worker](https://github.com/langchain-ai/langgraph/pull/10018)
- [Framework Update | Microsoft Agent Framework python-1.25.0](/posts/daily/2026-11-09-framework-microsoft-agent-framework-python-1.25.0-en)
- [Pydantic AI v2.80.0 release notes (includes the token-limit streaming fix)](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0)
