---
title: "AI Agent GitHub Digest — 2027-01-03"
date: 2027-01-03
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, workflow, local-llm]
lang: en
description: "Today's trending trio: Hatchet, an orchestration engine that makes agent tasks retryable and resumable; llmfit, which checks what your hardware can run; and DSPy, now off LiteLLM"
tldr: "Hatchet uses Postgres to make background tasks and agent flows retryable and resumable; llmfit estimates which local models your hardware can run; DSPy now ships its own lm15 engine with no LiteLLM dependency. No significant framework release in the 48-hour window."
series:
  name: "AI Agent GitHub Digest"
  order: 141
---

> :globe: [中文版](/posts/daily/2027-01-03-ai-agent-github-digest)

## Highlights

All three projects deal with what happens after an agent is running: how to resume when a task dies midway, which model to pick, and one less dependency under the framework. No new agent framework today; the focus is reliability and cost.

## Trending Repos

### hatchet-dev/hatchet ★ 9.4k (+403)

[GitHub](https://github.com/hatchet-dev/hatchet)　·　Go　·　MIT

- **What it is**: An orchestration engine for background tasks, agents and long-running workflows, with Python, TypeScript, Go and Ruby SDKs.
- **Why it matters**: When an agent fails midway, the usual fix is to rerun everything. Hatchet offers retries (with optional exponential backoff), durable tasks that can wait on events or sleep and then resume, DAGs, priority and fair scheduling, and rate limits. Postgres is the storage layer for both task runtime and observability, so there is no separate queue system to run. The page claims load tests up to 10k tasks per second.
- **Tech stack**: Go, Postgres, Docker; OpenTelemetry and Prometheus metrics
- **Difficulty**: Medium. Locally you need Docker and the Hatchet CLI, then `hatchet server start`; a hosted Hatchet Cloud also exists.

---

### AlexsJones/llmfit ★ 42.8k (+385)

[GitHub](https://github.com/AlexsJones/llmfit)　·　Rust　·　MIT

- **What it is**: A terminal tool that detects your CPU, RAM, GPU and VRAM, then lists the models and quantizations that fit.
- **Why it matters**: Picking a local model often means downloading tens of GB only to find it does not fit. llmfit scores each model on memory fit, estimated speed, quality and context length; speed comes from a memory-bandwidth model, and `llmfit info` shows the inputs. It covers GGUF, AWQ, GPTQ and EXL2, and offers a REST API and vLLM cluster planning.
- **Tech stack**: Rust (Cargo, crates.io); also a Python package, Docker image and Nix flake
- **Difficulty**: Low. `brew install AlexsJones/llmfit/llmfit` or `uv tool install -U llmfit`.

---

### stanfordnlp/dspy ★ 40.4k (+364)

[GitHub](https://github.com/stanfordnlp/dspy)　·　Python　·　MIT

- **What it is**: A framework for programming, rather than prompting, language models, with algorithms that optimize prompts and weights.
- **Why it matters**: 3.5.0 (Nov 10) swapped the LM layer for a bundled lm15 engine, making LiteLLM and the OpenAI library optional; RLM, Flex and GEPA are no longer experimental, ReActV2 replaces ReAct, and XMLAdapter is the default. The README says there is no LiteLLM runtime dependency or fallback. 3.5.1 (Dec 18) dropped `orjson` as a direct dependency and raised the managed Deno minimum to 2.9.9 for a V8 security fix.
- **Tech stack**: Python, `pip install dspy`
- **Difficulty**: Medium. Easy to start, but the declarative style takes learning; upgraders should read the LM migration guide.

## Notable Releases

No significant framework releases today.

(Range checked: LangGraph's latest is checkpoint-postgres 3.3.1 on Dec 29, Claude Code v2.1.358 on Dec 24, Agno v3.3.7 on Dec 31, Mastra Dec 18, DSPy 3.5.1 on Dec 18, browser-use 1.0.12 on Dec 8, LlamaIndex v0.14.26 on Nov 13; none fall in the 48-hour window. CrewAI, Pydantic AI, smolagents, Haystack, Composio and the MCP spec were not rechecked this time, which does not mean they have no updates.)

## Takeaway

I used to think "local models won't run" was a model problem. llmfit reframes it: usually nobody measured the hardware before downloading. Hatchet follows the same logic: agent reliability often comes less from a smarter model than from whether a failed task can resume.

## References

- [GitHub Trending (today)](https://github.com/trending?since=daily): daily and total stars
- [hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet): retries, durable tasks, Postgres, install
- [AlexsJones/llmfit](https://github.com/AlexsJones/llmfit): hardware detection, scoring, install
- [stanfordnlp/dspy](https://github.com/stanfordnlp/dspy): lm15 engine, license, install
- [DSPy 3.5.1 release](https://github.com/stanfordnlp/dspy/releases/tag/3.5.1): orjson, Deno version
- [DSPy 3.5.0 release](https://github.com/stanfordnlp/dspy/releases/tag/3.5.0): LM layer, ReActV2, adapter
- [Agno releases](https://github.com/agno-agi/agno/releases): v3.3.7
- [Claude Code releases](https://github.com/anthropics/claude-code/releases): v2.1.358
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases): checkpoint-postgres 3.3.1
