---
title: "AI Agent GitHub Digest — 2026-12-14"
date: 2026-12-14
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, security]
lang: en
description: "Today's trending agent projects are about keeping agents in check: automated pentesting, hardware-aware model picking, an always-on agent that grows its own skills, and a skill that makes agents write less code"
tldr: "Today's trending agent projects lean toward control: Shannon reads source code and then launches real attacks to prove vulnerabilities, llmfit detects your hardware before recommending models, Hermes Agent turns experience into skills, and ponytail uses a checklist ladder to make agents write less code. On the framework side, Pydantic AI v2.81.0 adds google-genai 3 support."
series:
  name: "AI Agent GitHub Digest"
  order: 121
---

> :globe: [中文版](/posts/daily/2026-12-14-ai-agent-github-digest)

## Today's Highlights

None of today's trending projects competes on how smart an agent is. They answer a different question: how do you make an agent's output verifiable and controllable? Shannon proves vulnerabilities with real attacks, llmfit works out whether a model fits before you download it, and ponytail tries to make the agent write less code in the first place.

## Trending Repos

### KeygraphHQ/shannon ★ 53,272

[GitHub](https://github.com/KeygraphHQ/shannon)　·　TypeScript　·　AGPL-3.0

- **What it is**: An AI pentester for web apps and APIs. It reads the source code to find likely attack paths, then attacks the running target and reports only what it can reproduce.
- **Why it matters**: Most AI security scanners give a list of "possible issues". Shannon requires a working exploit as proof, which should cut false positives. Output is SARIF, which can be uploaded to GitHub code scanning, and there is a ready-made GitHub Actions example. Know the limits first: it launches real attacks, so use it only on staging or dev environments you are authorized to test; the Action requires a private repo; and AGPL-3.0 affects commercial integration.
- **Tech stack**: TypeScript, Docker Compose, model APIs (local models via Ollama or vLLM work too, but the README warns weaker models produce weaker results)
- **Difficulty**: Medium — needs Docker and a running test environment, plus model costs.

---

### AlexsJones/llmfit ★ 40,101

[GitHub](https://github.com/AlexsJones/llmfit)　·　Rust　·　MIT

- **What it is**: Detects your CPU, RAM, GPU and VRAM, then picks models from its catalog that your machine can run.
- **Why it matters**: A common waste when running models locally is downloading one that does not fit. It estimates memory and speed from parameter count, context length and quantization format (GGUF, AWQ, GPTQ, EXL2), and `llmfit info` shows the assumptions behind each number so you can check them. A REST API lets you plug it into deployment pipelines.
- **Tech stack**: Rust, terminal TUI and web dashboard, REST API
- **Difficulty**: Low — one command gives a result; the numbers are still estimates, so measure real speed yourself.

---

### NousResearch/hermes-agent ★ 271,534

[GitHub](https://github.com/NousResearch/hermes-agent)　·　Python　·　license listed as NOASSERTION; read the LICENSE before use

- **What it is**: An always-on agent from Nous Research that you can talk to from Telegram, Discord or Slack, and that can run on a cheap VPS.
- **Why it matters**: It builds a learning loop into the product: it creates skills after complex tasks, improves them during use, and searches past conversations with FTS5. Skills follow the agentskills.io open standard, and there is a command to migrate settings from OpenClaw. Switching models is `hermes model`, with no code changes.
- **Tech stack**: Python, FTS5 full-text search, Honcho user modeling, built-in cron scheduler
- **Difficulty**: Low to medium — a one-line installer gets you chatting; an always-on agent across several channels has a larger permission surface, so decide what it may touch first.

---

### DietrichGebert/ponytail ★ 211,655

[GitHub](https://github.com/DietrichGebert/ponytail)　·　JavaScript　·　MIT

- **What it is**: A skill set that makes a coding agent think like "the laziest senior dev in the room". Before writing code it climbs a ladder: does this need to exist, is it already in the codebase, does the standard library do it, can it be one line, and only then the minimum that works.
- **Why it matters**: Most agent tooling teaches agents to do more; this teaches them to do less. It stresses being lazy about the solution, never about reading, so the agent reads the relevant code first. Trust-boundary validation, data-loss handling, security and accessibility are never skipped. It adds `/ponytail-audit` (whole-repo check) and `/ponytail-debt` (a ledger of deferred shortcuts). The README lists about 20 supported agents, including Claude Code, Codex and OpenCode.
- **Tech stack**: Agent Skills, per-agent plugin and hook adapters
- **Difficulty**: Low — install it into your agent; the impact figures come from the author's own benchmark, so try it on your project before trusting them.

## Notable Releases

### Pydantic AI v2.81.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0)

- **Key changes**: Support for google-genai 3 and removal of the `<3` cap on the `google` extra; DBOS `StepConfig` gains `should_retry`, `preemptible` and `timeout_seconds`; a placeholder deferred tool on Anthropic runs with a deferred capability, so loading a tool keeps the prompt cache.
- **Breaking changes**: The release notes list behavior changes under "Compatibility Notes", including that using function tools on a model whose profile turns off `supports_tools` now raises `ModelFeatureUnsupportedError`.
- **What to do**: If you use Google models, check your google-genai version before upgrading; if you attach function tools to a model that does not support them, the upgrade will make that fail loudly, so check your model profiles.

LangGraph 1.3.3 and CrewAI 1.15.52 were covered yesterday; there is no new major release today.

## Takeaway

I assumed agent tooling got popular by doing more. Today's board shows the opposite: the constraining tools are the hot ones — prove vulnerabilities with real attacks, compute hardware fit before choosing a model, think before writing code. Once agents are capable enough, what is missing is the checkpoint that lets people let go.

## References

- [GitHub Trending (today)](https://github.com/trending?since=daily)
- [GitHub: KeygraphHQ/shannon (verification, GitHub Actions, license)](https://github.com/KeygraphHQ/shannon)
- [GitHub: AlexsJones/llmfit (hardware detection and model estimates)](https://github.com/AlexsJones/llmfit)
- [GitHub: NousResearch/hermes-agent (learning loop and gateway)](https://github.com/NousResearch/hermes-agent)
- [GitHub: DietrichGebert/ponytail (ladder and commands)](https://github.com/DietrichGebert/ponytail)
- [GitHub Release: Pydantic AI v2.81.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0)
