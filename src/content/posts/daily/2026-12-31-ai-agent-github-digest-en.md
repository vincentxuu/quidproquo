---
title: "AI Agent GitHub Digest — 2026-12-31"
date: 2026-12-31
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, rag, browser-automation, mcp]
lang: en
description: "Today's trending agent projects mostly fill in infrastructure: a plugin spec, a RAG context engine, a fingerprint browser for agents, and a general agent that grows its own skills; no major framework release today"
tldr: "cursor/plugins puts Cursor's plugin spec and dozens of third-party connectors in one repo; RAGFlow positions RAG as the context layer for agents; Moltskin Browser is a fingerprint browser with 72 MCP tools; hermes-agent keeps growing. No major framework release today."
series:
  name: "AI Agent GitHub Digest"
  order: 138
---

> :globe: [中文版](/posts/daily/2026-12-31-ai-agent-github-digest)

## Highlights

Yesterday's theme was add-ons for agents. Today goes one layer down: plugins need a spec (cursor/plugins), agents need queryable context (RAGFlow), and they need a browser they can drive (Moltskin Browser). (Agent-Reach, mattpocock/skills, impeccable and agent-wechat were covered yesterday and are not repeated.)

## Trending Repos

### cursor/plugins ★ 32.3k (+2,631)

[GitHub](https://github.com/cursor/plugins)　·　License and main language: see the repo page (not read for this post)

- **What it is**: Cursor's official plugin specification plus a plugin catalog. Each plugin is a standalone folder at the repo root with a `.cursor-plugin/plugin.json` manifest; some also ship a `.claude-plugin/` directory.
- **Why it matters**: I covered it on November 20 at about 17k stars; it is now 32k and gained 2,631 today. Besides Cursor's own plugins (`create-plugin`, `orchestrate`, `cursor-sdk`, and others), a large `third_party/` set offers connectors for Gmail, Google Drive, GitHub, Salesforce, Playwright and many finance and payment services. Third parties are starting to write to the same manifest format.
- **Tech stack**: JSON manifests and schemas, validation scripts, GitHub Actions
- **Difficulty**: Low to medium. Try `create-plugin` to see the scaffold. Third-party descriptions are written by their authors and vary in quality, and some connectors can trade or move money, so check the permissions before installing.

---

### infiniflow/ragflow ★ 97.1k (+626)

[GitHub](https://github.com/infiniflow/ragflow)　·　Go　·　Apache-2.0

- **What it is**: An open-source RAG engine whose README now positions it as a context layer for LLMs and agents, with prebuilt agent templates.
- **Why it matters**: The README news covers Agentic Retrieval (multi-step retrieval with four thinking modes from Low to Ultra) and Knowledge Compilation, which turns documents into wikis, graphs, trees, timelines and even skills. A RAGFlow plugin exposes retrieval tools over MCP. The latest release is v1.1.0 (December 7). I did not test these features; this follows the README.
- **Tech stack**: Go services, Python SDK, React frontend; Docker Compose with MySQL, MinIO, NATS, Kvrocks, and Elasticsearch or Infinity
- **Difficulty**: Medium. It recommends 4 cores, 16 GB RAM and 50 GB disk, says macOS is not currently supported, and the container has no Compose healthcheck, so poll `/api/v1/system/healthz` yourself.

---

### yushui2022/Moltskin-Browser ★ 2.7k (+600)

[GitHub](https://github.com/yushui2022/Moltskin-Browser)　·　Python　·　MIT (the "Moltskin" name and logo excluded)

- **What it is**: A fingerprint browser built on patched Chromium. Each window has its own profile, fingerprint, cookies and proxy, aimed at multi-account work and AI agents.
- **Why it matters**: It ships a `moltskin-mcp` server that the README says has 72 tools covering profiles, proxies, CDP page control, credentials and schedules, with setup examples for Claude Code, Codex and Cursor; it also hooks into Playwright, browser-use and Stagehand. Claims such as "41/41 native probes pass" and "permanently free" are the project's own and I did not verify them. The README says it provides no proxy or VPN and no CAPTCHA bypass, and asks users not to break local laws.
- **Tech stack**: patched Chromium, a local FastAPI daemon on 127.0.0.1, SQLite, Python 3.12 and Node SDKs
- **Difficulty**: Medium. Prebuilt v1.0.21 installers exist; you bring your own proxy. Tools like this tend to collide with sites' terms of service, so check before using it on someone else's platform.

---

### NousResearch/hermes-agent ★ 278k (+779)

[GitHub](https://github.com/NousResearch/hermes-agent)　·　Mostly Python　·　MIT (per the README)

- **What it is**: Nous Research's open-source general agent, with a terminal UI, messaging gateways (Telegram, Discord, Slack and more), and desktop and mobile apps.
- **Why it matters**: I covered it on December 14 at 271k stars; it has gained about 6k since. It creates skills on its own after complex tasks and is compatible with the agentskills.io standard; memory uses FTS5 search over past conversations with LLM summaries. That fits yesterday's point that skills should be portable across agents.
- **Tech stack**: Python plus TypeScript/Node components; run it locally or on Docker, SSH, Modal, Daytona or Vercel Sandbox
- **Difficulty**: Medium. Install is a one-line curl script that pulls in many dependencies; some features need a Nous Portal subscription, or you can bring your own keys. The README warns Windows Defender may flag the bundled `uv.exe`.

## Notable Releases

No major framework update today.

(What I checked: CrewAI 1.15.56 (December 27) and Pydantic AI 2.85.0 (December 28) were covered yesterday. LangGraph only has `langgraph-checkpoint-postgres 3.3.1` from December 29, a minor update. Claude Code is at v2.1.358 (December 24), browser-use at 1.0.12 (December 8) and Mastra's latest is from December 18, all outside the window. I could not check Agno, Composio, smolagents, LlamaIndex, DSPy, Haystack or the MCP specification because of `gh` access limits and exhausted search credits; that does not mean they had no releases.)

## Takeaway

I used to think the popular agent projects were competing on whose agent is smarter. Today all four fill in the surroundings: plugins need a manifest, retrieval needs a context layer, browsers need an MCP entry point. The number of third-party connectors in cursor/plugins is the interesting part; a spec only becomes an ecosystem when others write to it.

## References

- [GitHub Trending (today)](https://github.com/trending?since=daily)——daily and total stars
- [cursor/plugins](https://github.com/cursor/plugins)——plugin spec, layout and third-party connectors
- [infiniflow/ragflow README](https://github.com/infiniflow/ragflow)——Agentic Retrieval, Knowledge Compilation, deployment needs
- [Moltskin-Browser README](https://github.com/yushui2022/Moltskin-Browser)——MCP tools, install and usage statements
- [NousResearch/hermes-agent README](https://github.com/NousResearch/hermes-agent)——auto-created skills, memory and install
- [CrewAI releases](https://github.com/crewAIInc/crewAI/releases)——1.15.56 date
- [Pydantic AI releases](https://github.com/pydantic/pydantic-ai/releases)——v2.85.0 date
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases)——checkpoint-postgres 3.3.1
- [Claude Code releases](https://github.com/anthropics/claude-code/releases)——v2.1.358
- [browser-use releases](https://github.com/browser-use/browser-use/releases)——1.0.12
- [Mastra releases](https://github.com/mastra-ai/mastra/releases)——December 18 release
