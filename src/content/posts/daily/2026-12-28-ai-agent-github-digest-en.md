---
title: "AI Agent GitHub Digest — 2026-12-28"
date: 2026-12-28
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, document-parsing, mobile-agent, agent-skills]
lang: en
description: "Today's three repos each give agents a new sense: reading social platforms, reading complex documents, and operating real phones, all shipped as a CLI or agent skill"
tldr: "Agent-Reach gives agents one CLI to read Bilibili, GitHub, YouTube and more; MinerU 4.x turns PDFs and Office files into LLM-ready Markdown/JSON; Lusor lets agents operate real iPhones and Android phones. All three ship a CLI or agent skill entry point."
series:
  name: "AI Agent GitHub Digest"
  order: 135
---

> :globe: [中文版](/posts/daily/2026-12-28-ai-agent-github-digest)

## Today's Highlights

Today's three repos each add a sense for agents: Agent-Reach reads content from many platforms, MinerU understands complex documents, and Lusor reaches real phones. They also ship the same way, as a CLI plus an agent skill rather than an integration you have to code.

## Trending Repos

### Panniantong/Agent-Reach ★ 126.4k (+1,925)

[GitHub](https://github.com/Panniantong/Agent-Reach)　·　Python　·　MIT

- **What it is**: A CLI that lets AI agents read and search platforms such as Bilibili, V2EX, GitHub and YouTube, with optional ones like XiaoHongShu, LinkedIn and Reddit.
- **Why it matters**: It is not yet another MCP server. It wraps "how to fetch each platform" into local commands that agents like Claude Code, Codex and Cursor call directly. The README says it is read-only and login state stays on your machine. Two cautions: Twitter, Facebook and Instagram are marked experimental, and the same-named PyPI package is unrelated, so install from the GitHub release. A paid hosted version (remote MCP) also exists.
- **Tech stack**: Python 3.10+, `uv`, building on yt-dlp, Jina Reader, Exa and others
- **Difficulty**: Low. Hand the install doc link to your agent. YouTube speech-to-text and Xiaoyuzhou transcripts need a Groq or OpenAI key.

---

### opendatalab/MinerU ★ 87k (+962)

[GitHub](https://github.com/opendatalab/MinerU)　·　Python　·　MinerU Open Source License (Apache 2.0 based, with extra conditions)

- **What it is**: A document parser that converts PDFs, images and Office files into Markdown or structured JSON, explicitly aimed at agent workflows.
- **Why it matters**: Version 4.x has four parsing tiers (flash, basic, standard, advanced) so you can trade speed for accuracy, and the base package runs on CPU via ONNX Runtime and llama.cpp. It also ships an agent skill and `mineru parse`, `mineru read` and `mineru search` commands, and can cite page or block locations. The README claims 95.71 on OmniDocBench 1.6 for the standard tier; that is the maintainers' figure and I did not verify it. The license is not plain Apache 2.0, so read the extra conditions in LICENSE.md before commercial use.
- **Tech stack**: ONNX Runtime, llama.cpp, PaddleOCR, pypdfium2; vLLM for high-throughput NVIDIA deployments
- **Difficulty**: Low. `uv pip install -U "mineru>=4.0,<5"`, then `mineru-kit parse`. Models download on first use.

---

### lusor-ai/lusor ★ 1.6k (+238)

[GitHub](https://github.com/lusor-ai/lusor)　·　TypeScript / Python / Rust　·　MIT (Android engine and app are AGPL-3.0-only; iOS WDA is BSD-3-Clause)

- **What it is**: A toolkit for agents to operate real iPhone and Android apps, with a CLI plus TypeScript and Python SDKs.
- **Why it matters**: Most computer-use projects stop at desktop and browser; this one targets phones. Local mode needs no account: bring your own model key and phone. Android uses adb; iPhone needs a Mac with Xcode. Cloud phones, the hosted API and the MCP server are not in this repo and need a paid account. The README's 116/116 AndroidWorld result is for the production build; the open-source CLI and local runner have not been benchmarked.
- **Tech stack**: Node 22.19+ or Bun, adb, WebDriverAgent; the agent runtime is built on the Pi coding agent, with DeepSeek as default and Anthropic models supported
- **Difficulty**: Medium. Android starts with `npx lusor-ai devices`; iPhone needs Xcode and WebDriverAgent set up first.

## Notable Releases

No important framework release today. I read the release pages for LangGraph (1.3.6, Dec 22, a patch), Claude Code (v2.1.358, Dec 24) and Mastra (`@mastra/core` 1.91.0, Dec 18); all fall outside the 48-hour window. The other watchlist frameworks were not individually checked: `gh api` returned 403 because of the session repo scope, so I used web reads for these three only.

## Takeaway

I assumed agent capabilities were being extended mainly through MCP servers, but all three projects today enter through a CLI plus an agent skill. For agents, a one-line command seems easier to adopt than a protocol, and MCP only shows up in the hosted versions.

## References

- [Panniantong/Agent-Reach README](https://github.com/Panniantong/Agent-Reach): supported platforms, install and hosted version
- [opendatalab/MinerU README](https://github.com/opendatalab/MinerU): parsing tiers, install and license
- [lusor-ai/lusor README](https://github.com/lusor-ai/lusor): local vs cloud, licenses and SDKs
- [GitHub Trending (today)](https://github.com/trending?since=daily): star counts and stars today
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases): 1.3.6 date
- [Claude Code releases](https://github.com/anthropics/claude-code/releases): v2.1.358 date
- [Mastra releases](https://github.com/mastra-ai/mastra/releases): `@mastra/core` 1.91.0 date
