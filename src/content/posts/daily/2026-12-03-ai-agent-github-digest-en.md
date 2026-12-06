---
title: "AI Agent GitHub Digest — 2026-12-03"
date: 2026-12-03
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, mcp-server, agno, crewai]
lang: en
description: "superpowers, trending for over a year, gained another 1,600 stars today; diagram-design and autoclip both push agent output closer to something a human would make; on the framework side, agno v3.3 swaps out its whole authorization model and crewAI lets tool calls persist across turns"
tldr: "obra/superpowers (331,264 stars, +1,593 today) keeps leading the gains; cathrynlavery/diagram-design, a diagramming spec for coding agents, picked up 157 stars; zhouxiaoka/autoclip's v1.6 AI Style Cloner extracts a viral clip's style into a reusable template; agno v3.3.0 renames Company Product to Goal and rebuilds its authorization model from scratch — a breaking release; crewAI 1.15.48 lets tool calls and their results persist across conversational turns."
series:
  name: "AI Agent GitHub Digest"
  order: 110
---

> :globe: [中文版](/posts/daily/2026-12-03-ai-agent-github-digest)

## Today's Highlight

Two different kinds of update dominate today's trending list. superpowers, which has been trending for over a year, gained almost 1,600 stars today, proof that "make your agent follow a development methodology" still has momentum. diagram-design and autoclip, meanwhile, are both pushing in the same direction: making what an agent produces look more like something a human made by hand. On the framework side, agno v3.3 swaps out its whole authorization model, and crewAI lets tool calls persist across conversational turns — and that's the same gap the consumer-facing tools are filling, from a different angle.

## Trending Repos

### obra/superpowers ★ 331,264 (+1,593)

[GitHub](https://github.com/obra/superpowers)　·　Shell　·　MIT

- **What it is**: An agentic skills framework for a dozen-plus coding agents — Claude Code, Cursor, Codex and more. It packages a software development methodology (ask what you actually want, write a plan, TDD, code review, wrap up) into skills that trigger automatically, so the agent just follows the process without you repeating it in every prompt.
- **Why it's worth watching**: Most "agent development methodologies" are still blog posts or a single skill. Superpowers chains the whole flow — brainstorming → open a git worktree → break work into tasks → dispatch subagents → TDD → code review → wrap up — into skills that trigger each other. It launched last October and is still GitHub's top daily gainer; it recently added a meta-skill that diagnoses Superpowers itself, reading a session transcript to report which skill misfired or should have fired and didn't.
- **Tech Stack**: Shell scripts + each coding agent's own plugin interface (Claude Code plugin, Antigravity, Cursor, Codex, Gemini CLI, and more)
- **Difficulty**: Low — `/plugin install superpowers@claude-plugins-official` installs it in one line, but getting the most out of it means reading how the whole skill chain actually works.

---

### cathrynlavery/diagram-design ★ 77,745 (+157)

[GitHub](https://github.com/cathrynlavery/diagram-design)　·　HTML　·　MIT

- **What it is**: A diagramming spec for coding agents like Claude Code, Codex and Cursor. It defines 54 diagram types, rendered as plain HTML plus inline SVG, deliberately skipping Mermaid's default look.
- **Why it's worth watching**: "Agent-drawn diagrams are ugly and all look the same" is a common complaint. This project tackles it as a layout-design problem — no shadows, no Mermaid defaults, 54 diagram types covering architecture diagrams, timelines, comparison matrices and more, so an agent's output looks like a human designed it. We use a similar diagram skill ourselves when illustrating posts — two different answers to the same problem.
- **Tech Stack**: HTML + inline SVG, a spec document for coding agents to read (not a runtime library)
- **Difficulty**: Low — drop it into an agent's skill directory and it works, no extra dependencies.

---

### firecrawl/firecrawl ★ 215,174 (+232)

[GitHub](https://github.com/firecrawl/firecrawl)　·　TypeScript　·　AGPL-3.0

- **What it is**: Knowledge infrastructure for agents — web search, page scraping and 550+ structured data sources (Alexandria) packaged behind one API. Self-host it (Firecrawl Local), use the cloud version, or just run it as an MCP server for any agent runtime.
- **Why it's worth watching**: Today's gain is well below the 910/day it posted ten days ago, but this two-year-old repo is still growing steadily. Coincidentally, while fact-checking framework releases for this very post, we pulled a dozen frameworks' latest versions in one shot through its Alexandria GitHub provider — until we hit our daily credit limit and had to fall back to a backup search tool. Which is its own small proof that "knowledge infrastructure" has usage limits too.
- **Tech Stack**: TypeScript service + MCP server interface + multi-language SDKs (Python/Node/Go/Rust)
- **Difficulty**: Low — `firecrawl-local` starts a local service in one command; the cloud version just needs an API key.

---

### zhouxiaoka/autoclip ★ 20,874 (+771)

[GitHub](https://github.com/zhouxiaoka/autoclip)　·　Desktop app　·　MIT

- **What it is**: An open-source OpusClip alternative. Drop in a link, a video file or a livestream replay, and it finds the best moments locally, burns in captions and covers, and exports clips sized for TikTok, Xiaohongshu, Reels and YouTube Shorts. It ships with an MCP server so agents can call it too.
- **Why it's worth watching**: v1.6's new "AI Style Cloner" takes it a step further — feed it a viral clip, and it extracts the typography, color palette and motion into a reusable template you can apply to your own footage. It automates something that used to be a manual teardown: copying what makes a clip go viral.
- **Tech Stack**: FastAPI + React + the Tauri desktop framework + FFmpeg/yt-dlp + Whisper/FunASR for transcription, with a built-in MCP server
- **Difficulty**: Medium — the desktop app works out of the box, but you need your own LLM/ASR provider, or a local Ollama/Whisper setup, to use it fully.

## Notable Releases

### Agno v3.3.0

[Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.0)

- **Key changes**: A full user-role and permission system (Role objects, scope bundles, Authorization); Super Agent can now start work in the background and run long tasks, and pause or cancel schedules; coding agents can start without being bound to a specific repository and clone what the work needs on the spot.
- **Breaking changes**: "Company Product" is renamed to "Goal" across REST fields, tool names and filesystem paths; old type-wide scopes (like `agents:run`) no longer automatically cover Super Agent or Platform Builder — they need explicit grants. A database migration is required before upgrading, or Company-related routes return `migration_required_error`.
- **What it means for you**: If you use agno's Company or multi-agent features, read the migration guide and run `MigrationManager(db).up()` before upgrading, and re-check your permission setup against the new scope boundaries.

---

### crewAI 1.15.48

[Release Notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.48)

- **Key changes**: Tool calls and their results now persist across conversational turns; a new mechanism pauses for human approval before running listed tools; `load_skill` can now read a skill's own reference files.
- **Breaking changes**: None listed in the official changelog — though it does patch a known vulnerability in a dependency (semver).
- **What it means for you**: If your crewAI agent needs to remember tool-call results across multiple turns, or you want a human approval gate before it runs sensitive tools, this version supports it out of the box — no need to wire up your own state.

## What We Learned Today

We assumed "framework updates" and "consumer-tool updates" were two unrelated threads, but laid side by side today they turn out to be filling the same gap: crewAI lets tool-call results persist across turns, agno gives Super Agent the ability to run long background tasks, and autoclip's Style Cloner brings "remember a style, apply it again" to consumer users. Even firecrawl, infrastructure we rely on, ran into its own usage limit on us today. How much an agent should remember, and how much it should be able to look up — that looks like the same question every layer is working on right now.

## References

- [superpowers — GitHub](https://github.com/obra/superpowers)
- [diagram-design — GitHub](https://github.com/cathrynlavery/diagram-design)
- [Firecrawl — GitHub](https://github.com/firecrawl/firecrawl)
- [AutoClip — GitHub](https://github.com/zhouxiaoka/autoclip)
- [Agno v3.3.0 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.0)
- [crewAI 1.15.48 Release Notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.48)
