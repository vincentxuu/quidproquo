---
title: "AI Agent GitHub Digest — 2026-12-09"
date: 2026-12-09
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-memory, coding-agent, security]
lang: en
description: "Hindsight's agent memory adds another 1,563 stars in a day, NVlabs' nanolize has coding agents rewrite a repo at half the size, and Pydantic AI 2.80 fixes four security advisories"
tldr: "Today's theme is agents reading less and remembering more: Hindsight lets agents learn from experience instead of just recalling chats, and nanolize has coding agents rewrite a repo into a leaner version to save tokens. On the framework side, Pydantic AI 2.80.0 fixes four security advisories, so anyone using the harness browsers or MCP Apps should upgrade soon."
series:
  name: "AI Agent GitHub Digest"
  order: 116
---

> :globe: [中文版](/posts/daily/2026-12-09-ai-agent-github-digest)

## Highlights

Two of today's trending agent projects attack the cost of context from opposite ends. Hindsight helps an agent keep what matters and turn experience into reusable judgment; nanolize shrinks the code itself, so every time an agent reads it, it spends fewer tokens. On the framework side, Pydantic AI 2.80.0 is mostly about four security advisories rather than features, and LangGraph 1.3.0 drops Python 3.10.

## Trending Repos

### hindsightai/hindsight ★ 67,015 (+1,563)

[GitHub](https://github.com/hindsightai/hindsight)　·　Python　·　MIT

- **What it is**: A long-term memory system for agents, built so agents learn from experience rather than just recalling conversation history.
- **Why it matters**: We covered it on 9/25, when it lived under `vectorize-io` with about 28k stars. The company has since renamed itself Hindsight AI, the repo moved to `hindsightai`, and the star count has more than doubled. It revolves around three operations: `retain` stores memories, `recall` searches them, and `reflect` answers based on them. Memories are further consolidated into evidence-backed observations and mental models. Every memory bank ships with an MCP endpoint by default, and a dedicated coding-agent package builds a per-repo memory from git history and past sessions. The README claims state-of-the-art results on LongMemEval, reproduced by research collaborators at Virginia Tech and The Washington Post; the other systems' scores are self-reported by their vendors.
- **Tech stack**: Python API server, PostgreSQL, 25+ LLM providers including local ones such as Ollama
- **Difficulty**: Low. A single `docker run` starts the API and UI, and a Python embedded mode needs no separate server.

---

### NVlabs/nanolize ★ 642 (5 days old)

[GitHub](https://github.com/NVlabs/nanolize)　·　Python　·　Apache-2.0

- **What it is**: A tool from an NVIDIA research team that has the coding agent you already use rewrite a repo from scratch into a lean version that keeps only the capabilities you select.
- **Why it matters**: The premise is that agents pay in tokens every time they read, edit or run code, so bloated code costs more. You install a plugin into Claude Code, Codex or Gemini (Antigravity CLI), name a repo, tick the capabilities to keep on a local page, and the agent rewrites it on separate branches under `nanolize-runs/` without touching your checkout. All 23 showcase repos pass 1,318 frozen checks, with token reductions ranging from 19.8% for deepinfer to 94.8% for llama.cpp with a selected subset of features. For now these numbers come only from the team's own README and technical report; we have not seen third-party reproduction.
- **Tech stack**: Python 3.11+ runtime, Claude Code / Codex / Gemini plugins, or `nanolize serve` as an MCP server
- **Difficulty**: Medium. You need a logged-in coding agent, the Claude Code and Gemini runners also need bubblewrap, and the token bill for rewriting a whole repo is worth estimating first.

---

### langbot-app/LangBot ★ 20,364 (+282)

[GitHub](https://github.com/langbot-app/LangBot)　·　Python　·　Apache-2.0

- **What it is**: An open-source platform that connects LLMs and agents to chat apps, with one codebase for Discord, Telegram, Slack, LINE, QQ, WeCom, Lark, DingTalk and more.
- **Why it matters**: Most agent frameworks stop at "it runs"; getting onto LINE or WeCom still means handling each platform's API, permissions and rate limits yourself. LangBot turns that layer into a platform with a web admin panel, connects to agents built in Dify, Coze, n8n or Langflow, and supports MCP and plugins. v4.12.0 on 12/4 added a visual workflow editor and scheduled tasks (both in beta), and v4.12.1 on 12/8 lets the Workspace assistant read uploaded files and images.
- **Tech stack**: Python, web admin panel, plugin system, optional PostgreSQL
- **Difficulty**: Low. There is a one-line install script and Docker Compose; note that the v4.12 releases include database migrations, and the project asks you to back up `data/` first.

## Notable Releases

### Pydantic AI v2.80.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0)

- **Key changes**: Four security advisories are fixed. The most serious is CVE-2026-148141 (high): in `pydantic-ai-harness` 0.24.0 through 0.79.0, a page that `PlaywrightBrowser` or `CDPBrowser` opens under attacker influence could make the browser reach loopback and private-network addresses that the egress policy refuses, and read the responses. Another one sent server-side credentials, added to an MCP App tool's arguments in a capability hook, to the chat frontend. New features include `max_tool_concurrency`, `ModelFallback(passes=N)`, `AdaptiveReasoning` (thinking effort per step) and `InContextCompaction`.
- **Breaking changes**: The Compatibility Notes list several behavior changes, including `KeenableSearch(num_results=)` renamed to `max_results`, `PixeltableToolset.similarity_search(idx=)` renamed to `index_name`, and Pax's agent name and Logfire scope changing from `clai2` to `pax`.
- **What to do**: If you use the harness browsers, MCP Apps or the UI adapters, upgrade now. On 1.x, 1.107.12 carries the fix for the file-URL advisory.

---

### LangGraph 1.3.0

[Release Notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0)

- **Key changes**: Faster `stream_mode=messages`, subgraph and v2 streaming paths (only new input messages are scanned); input messages without an id now get one derived from the run id; fixes for forwarding cancel messages through the v3 run stream and for the sync stream waiter taking a `max_concurrency` worker.
- **Breaking changes**: langgraph, prebuilt, the SDK and the CLI all drop Python 3.10.
- **What to do**: Projects still on Python 3.10 should pin 1.2.x, or use this as the push to move to 3.11+.

## Takeaway

I used to think saving context was mainly an agent-side job: compress the conversation, trim tool output, retrieve memory. nanolize goes the other way and makes the code the agent reads smaller. The two don't conflict, but the second one effectively splits "code for humans" from "code for agents", and it remains to be seen how that trade-off holds up when real projects have to maintain it.

## References

- [GitHub Trending — daily](https://github.com/trending?since=daily)
- [hindsightai/hindsight — GitHub](https://github.com/hindsightai/hindsight)
- [Vectorize is now Hindsight AI](https://hindsight.ai/blog/vectorize-is-now-hindsight-ai)
- [NVlabs/nanolize — GitHub](https://github.com/NVlabs/nanolize)
- [nanolize project page](https://nvlabs.github.io/nanolize/)
- [langbot-app/LangBot — GitHub](https://github.com/langbot-app/LangBot)
- [LangBot v4.12.1 Release Notes](https://github.com/langbot-app/LangBot/releases/tag/v4.12.1)
- [Pydantic AI v2.80.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0)
- [GHSA-7rc6-jpf2-2wcw — Pydantic AI security advisory](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-7rc6-jpf2-2wcw)
- [LangGraph 1.3.0 Release Notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0)
