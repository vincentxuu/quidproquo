---
title: "AI Agent GitHub Digest — 2027-01-02"
date: 2027-01-02
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, voice-agent, mcp]
lang: en
description: "Today's trending trio checks agent skills for quality, moves voice agents onto your own machine, and lets agents operate SSH hosts through MCP; Agno 3.3.7 builds knowledge bases straight from websites"
tldr: "NVIDIA SkillEvaluator checks agent skills with 500+ static rules plus a with-and-without-skill test; Hugging Face speech-to-speech runs a full voice agent locally; Motty is a desktop SSH client agents can drive over MCP; Agno 3.3.7 adds website ingestion."
series:
  name: "AI Agent GitHub Digest"
  order: 140
---

> :globe: [中文版](/posts/daily/2027-01-02-ai-agent-github-digest)

## Today's Highlight

None of today's trending projects is a new agent framework. They fill in the surroundings: how to check a skill, how to run voice locally, and how to open a remote host to an agent safely. Agent capability is good enough; these surroundings are what's holding things back.

## Trending Repos

### NVIDIA/SkillEvaluator ★ 5.7k (+153)

[GitHub](https://github.com/NVIDIA/SkillEvaluator)　·　Python　·　Apache-2.0

- **What it is**: A multi-tier framework for evaluating agent skills and plugins, meaning folders that follow the Agent Skills specification.
- **Why it matters**: Tier 1 is 500+ static rules (quality, PII, license, security, dependencies). Tier 2 finds semantic overlap between skills. Tier 3 runs an agent with and without the skill to measure whether it actually helps. A separate `harness-check` needs no API key and tells you whether agents such as Claude Code or Codex will load the skill (description length, scan paths). The README labels it experimental and community-supported.
- **Tech stack**: Python 3.12–3.14, uv, Docker sandbox, Harbor, scanners such as Gitleaks and Bandit
- **Difficulty**: Low to medium. `pip install skillevaluator` then `skillevaluator quality-check ./my-skill` needs no key; Tier 3 needs model access and a sandbox, and costs money.

---

### huggingface/speech-to-speech ★ 14.6k (+225)

[GitHub](https://github.com/huggingface/speech-to-speech)　·　Python　·　Apache-2.0

- **What it is**: A low-latency voice-agent pipeline built from open models that can run entirely on your own computer.
- **Why it matters**: The default pipeline is Silero VAD, Parakeet TDT, Qwen3.5-4B and Qwen3-TTS, and each stage is swappable. The server speaks the OpenAI Realtime protocol, so an app built for the Realtime API can point at your machine instead. It supports barge-in, echo cancellation and tool calling, and runs offline once models are cached. The README says it is the conversation backend for thousands of Reachy Mini robots.
- **Tech stack**: Python 3.11–3.14; MLX on Apple Silicon (about 16 GB unified memory), Transformers on NVIDIA (about 24 GB VRAM)
- **Difficulty**: Medium. `pip install speech-to-speech` then `speech-to-speech local`, but the first run downloads models, and without a suitable GPU it falls back to a slow CPU path.

---

### t8y2/motty ★ 6.8k (+160)

[GitHub](https://github.com/t8y2/motty)　·　Go　·　Apache-2.0

- **What it is**: A native desktop SSH / SFTP / port-forwarding / VNC / RDP client with a built-in AI assistant and MCP server.
- **Why it matters**: Opening remote hosts to an agent is risky, and its defaults are conservative: the MCP server is off by default, bound to loopback, protected by a bearer token, and split into observe, ask and full-access levels. `motty mcp-serve` runs over stdio and only reaches hosts you explicitly opened to agents. Tools include listing hosts and sessions, opening terminals, managing forwards, and background jobs (start, poll output by offset, stop).
- **Tech stack**: Go, the Viva UI framework (Metal / Direct3D / Vulkan, no Electron)
- **Difficulty**: Low. `brew install --cask motty` on macOS; Windows and Linux installers and a Docker web version exist. Building from source needs Go 1.26 or newer.

## Notable Releases

### Agno v3.3.7

[Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.7)

- **Key changes**: `knowledge.ingest(url=...)` builds a knowledge base from a public website (finding pages via `llms.txt`, sitemaps and navigation, with per-page refresh); async tools can call `report_tool_progress` and stream progress events; `FallbackConfig(sticky=True)` keeps later runs on the fallback model that took over.
- **Breaking changes**: None listed on the page. `Knowledge(db=...)` is now the preferred form; the old `contents_db` and `content_db` still work, but conflicting arguments raise `ValueError`.
- **What it means for you**: If you use Agno knowledge bases, try website ingestion; if you set both old and new arguments, keep only `db`.

(Scope checked: Claude Code's latest is v2.1.358 from Dec 24, CrewAI 1.15.56 from Dec 27, Pydantic AI v2.85.0 from Dec 28, and LangGraph checkpoint-postgres 3.3.1 from Dec 29, none inside the 48-hour window. Other frameworks were not checked because of search-tool credit and key failures, which does not mean they had no updates.)

## Takeaway

I used to think a skill was done once it was written and dropped into a folder. SkillEvaluator's third tier is a reminder that the test is the gap between with and without it, otherwise it is just one more unverified document. Motty says the same thing from the other side: decide the boundary before opening a capability to an agent.

## References

- [GitHub Trending (today)](https://github.com/trending?since=daily): daily and total stars
- [NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator): three tiers, harness-check, license, install
- [huggingface/speech-to-speech](https://github.com/huggingface/speech-to-speech): default pipeline, Realtime protocol, hardware needs
- [t8y2/motty](https://github.com/t8y2/motty): MCP server permission levels and install
- [Agno v3.3.7 release](https://github.com/agno-agi/agno/releases/tag/v3.3.7): website ingestion, tool progress, sticky fallback
- [Claude Code releases](https://github.com/anthropics/claude-code/releases): v2.1.358
- [CrewAI releases](https://github.com/crewAIInc/crewAI/releases): 1.15.56
- [Pydantic AI releases](https://github.com/pydantic/pydantic-ai/releases): v2.85.0
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases): checkpoint-postgres 3.3.1
