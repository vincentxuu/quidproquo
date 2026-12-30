---
title: "AI Agent GitHub Digest — 2026-12-15"
date: 2026-12-15
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, local-inference]
lang: en
description: "Today's trending repos split three ways: a skill that has agents draw their architecture, an inference engine that fits big models onto ordinary PCs, and a platform that puts agents in chat apps. On the framework side, Agno v3.3.4 lets MCP tools pause a run for a human to open a link."
tldr: "Archify turns an agent's architecture explanation into an interactive HTML diagram, Magnitude spreads models across GPU, RAM and SSD so ordinary PCs can run big ones, and LangBot puts agents into Slack, LINE, Lark and other chat apps. Agno v3.3.4 pauses an agent run when an MCP tool asks the user to open a link."
series:
  name: "AI Agent GitHub Digest"
  order: 122
---

> :globe: [中文版](/posts/daily/2026-12-15-ai-agent-github-digest)

## Today's Highlights

The past few days have been about keeping agents in check. Today extends that in two directions: making it easy for people to see what an agent is doing (Archify's diagrams), and running big models on machines you own (Magnitude). LangBot is a reminder that an agent's front door doesn't have to be an IDE.

## Trending Repos

### tt-a1i/archify ★ 110,133 (+5,253 this week)

[GitHub](https://github.com/tt-a1i/archify)　·　JavaScript　·　Apache-2.0

- **What it is**: An agent skill that turns an idea, plan or codebase into an interactive HTML diagram. It ships 10 diagram types, plus one-page explainers, architecture diagnosis and PR walkthroughs.
- **Why it matters**: Ask an agent to explain an architecture and you usually get Mermaid or a wall of text. Archify has the agent write structured JSON, then renders it locally into a single HTML file. A third-party weekly roundup measured about 0.8 seconds and 920KB for the bundled example. The catch: diagram quality depends on the JSON the agent writes, and complex systems still need a human to check the relationships.
- **Tech stack**: Agent Skills, Node.js render script; works with Claude Code, Codex, Cursor, OpenCode and GitHub Copilot
- **Difficulty**: Low. Install it in your agent and try it on one existing module first.

---

### magnitudedev/magnitude ★ 19,442 (+8,800 this week)

[GitHub](https://github.com/magnitudedev/magnitude)　·　Rust　·　Apache-2.0

- **What it is**: An open-source inference engine that tiers a model across GPU VRAM, system RAM and an NVMe SSD, so machines without enough memory can still run large open models.
- **Why it matters**: It targets today's sparse MoE models, where only about 5% of experts activate per token. The engine predicts which experts come next and prefetches them from SSD to RAM to VRAM. It supports Apple Silicon, NVIDIA, AMD, Intel and CPU-only, and profiles your machine before recommending a model. Speed depends on your SSD, and the README gives no single figure, so measure it yourself.
- **Tech stack**: Rust; desktop app, headless CLI and Docker
- **Difficulty**: Medium. The desktop app is one-click and servers use a `curl` installer for the CLI. The README warns that desktop 0.3.21 and 0.3.22 can't update in-app, so reinstall.

---

### langbot-app/LangBot ★ 24,706 (+4,981 this week)

[GitHub](https://github.com/langbot-app/LangBot)　·　Python　·　Apache-2.0

- **What it is**: A platform that connects agents to chat apps (Slack, Discord, Telegram, LINE, Lark, DingTalk, WeCom and more), with many model providers and workflow tools such as Dify, n8n and Langflow.
- **Why it matters**: Most agent projects assume the user is sitting in a terminal. LangBot puts the agent in the group chat the team already uses, for community Q&A, internal doc search or support.
- **Tech stack**: Python, Docker Compose, a plugin system; also a macOS/Windows desktop app (beta) and a cloud edition
- **Difficulty**: Medium. Docker Compose starts it in one command, but an always-on bot needs a server, and the desktop app only runs while your computer is on.

## Notable Releases

### Agno v3.3.4

[Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.4)

- **Key changes**: `MCPTools(pause_on_elicitation=True)` pauses an agent run when an MCP tool asks the user to open a link (a sign-in or payment page), and you answer with `confirm()` or `reject()`. Company Findings let routines and agents report discoveries on a Goal. The Slack bot can reply with native charts and tables.
- **Breaking changes**: None listed. Slack generated views are on by default; set `Slack(..., generated_views=False)` to turn them off.
- **What it means for you**: If you run Agno in Slack, bot replies will look different after the upgrade, so decide whether to switch views off. If you use MCP tools, consider enabling the pause so any step that needs a human click waits for confirmation.

---

Pydantic AI v2.81.0 and CrewAI 1.15.52 were covered earlier. No other major release landed in the last 48 hours.

## Takeaway

I used to think agent tooling competed on who could do more on its own. Today's three repos and one release share a different thread: they put the human back in the loop. Diagrams help people follow the agent's output, and Agno pauses any step that needs a human click. Capability is no longer the bottleneck. Keeping people able to follow along is.

## References

- [GitHub Trending (today)](https://github.com/trending?since=daily)
- [GitHub: tt-a1i/archify (features, license)](https://github.com/tt-a1i/archify)
- [GitHub: magnitudedev/magnitude (expert tiering, hardware requirements)](https://github.com/magnitudedev/magnitude)
- [GitHub: langbot-app/LangBot (supported platforms, quick start)](https://github.com/langbot-app/LangBot)
- [HIMIAO GitHub Weekly Vol.10 (weekly star counts and test notes)](https://himiao.ai/en/news/2026-12-14-github-weekly-10)
- [GitHub Release: Agno v3.3.4](https://github.com/agno-agi/agno/releases/tag/v3.3.4)
