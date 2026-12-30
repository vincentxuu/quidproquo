---
title: "AI Agent GitHub Digest — 2026-12-29"
date: 2026-12-29
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, security, reverse-engineering]
lang: en
description: "Three of today's trending repos package a whole workflow as an agent skill, one moves a red-team attack chain into a Docker sandbox, and Pydantic AI 2.85.0 fills in sub-agent and MCP skills details"
tldr: "Agent Sprite Forge lets Claude Code, Codex and Grok split the work of making 2D game art; reverse-api-engineer turns a site's traffic into an API client; Horizon is an AI news radar with custom scoring rules; Decepticon is a red-team agent inside Docker. Pydantic AI 2.85.0 is the day's minor release."
series:
  name: "AI Agent GitHub Digest"
  order: 136
---

> :globe: [中文版](/posts/daily/2026-12-29-ai-agent-github-digest)

## Today's Highlights

Few of today's trending projects are "yet another agent framework". Most package a whole workflow as a skill or CLI and hand it to the coding agent you already use. Agent Sprite Forge has several agents split the work of making game art, and reverse-api-engineer has an agent write an API client from a page's traffic. Decepticon is the other signal worth noting: a red-team agent that puts its whole toolchain inside a Docker sandbox.

## Trending Repos

### 0x0funky/agent-sprite-forge ★ 10.5k (+1,490)

[GitHub](https://github.com/0x0funky/agent-sprite-forge)　·　Python　·　MIT

- **What it is**: A set of agent skills that turn a request into 2D game art: characters, moves, maps, and in the latest version small games you can play in the browser.
- **Why it matters**: It faces the fact that Claude Code can direct but cannot paint. The README says Claude Code cannot generate images and needs Codex or Grok beside it, while Codex, Grok and Antigravity can each do the job alone. The author also lists timings for one flying-kick animation across set-ups (for example about 13 minutes with Codex alone, about 65 minutes with all three), and notes that each set-up was run once, so it is not a ranking. The README also warns you to check hands and faces yourself, and that the playable pages were only tried in Chrome and Edge on one Windows PC.
- **Tech stack**: Python (numpy, Pillow, scipy), installed as a Claude Code plugin or skill; images come from a signed-in Codex, Grok or Antigravity CLI
- **Difficulty**: Medium. No API key is needed, but you must sign in to at least one CLI that can paint, and the generated output follows each model provider's terms.

---

### kalil0321/reverse-api-engineer ★ 14.6k (+845)

[GitHub](https://github.com/kalil0321/reverse-api-engineer)　·　Python　·　MIT

- **What it is**: Called rae. You say what you want from a site that has no API; it reads the requests behind the pages, writes a client in the language you choose and checks that it runs.
- **Why it matters**: Most web automation has an agent click through screens. This works the other way: it finds the real requests in the traffic and generates code from them. It runs locally with Claude Code, Codex, Cursor, OpenCode and others. The README says it hides recognized credentials from the model by default and has a `purge` command that removes saved recordings and conversations. Whether you may use a tool like this depends on the target site's terms of service, which the project does not decide for you.
- **Tech stack**: Python, `uv`; agent mode captures traffic through external MCP servers (such as chrome-devtools-mcp), and Playwright is an optional extra
- **Difficulty**: Low. Run `uv tool install reverse-api-engineer` and start it; how well it works depends on the site's anti-bot measures.

---

### Thysrael/Horizon ★ 22.4k (+1,851)

[GitHub](https://github.com/Thysrael/Horizon)　·　Python　·　MIT

- **What it is**: A personal AI news radar. It collects from RSS, Hacker News, Reddit, GitHub and more, scores and deduplicates the items, and writes a briefing in English and Chinese.
- **Why it matters**: The point is "Processing Profiles". Each kind of content (tech news, engineering blogs, finance, science) has its own 0 to 10 scoring rubric and output format, and you customize it by editing Markdown, with no Python changes. v2.1.0 added Bluesky, GitHub Trending and WeCom delivery. Briefings can go to GitHub Pages, email, WeChat or webhooks.
- **Tech stack**: Python 3.11.5+, `uv`, trafilatura for full-text extraction; Docker is optional, and there is a skill for Claude Code, Codex and others
- **Difficulty**: Medium. `uv run horizon-wizard` walks you through the config, but you bring your own LLM key, and X sources need Apify or Playwright.

---

### BitterSecurity/Decepticon ★ 27.6k (+1,547)

[GitHub](https://github.com/BitterSecurity/Decepticon)　·　Python　·　Apache-2.0

- **What it is**: An open-source autonomous red-team agent with a terminal CLI. Commands run inside a Kali Linux sandbox.
- **Why it matters**: It separates the management plane (LiteLLM, PostgreSQL, LangGraph) from the attack sandbox network, and specialist tools such as BloodHound and Sliver C2 start only when needed. It supports Anthropic, OpenAI, Gemini, DeepSeek, Ollama and more. The README's roadmap says what you can install today is still the Python CLI plus Docker Compose; the Rust port and desktop app are not released. The README requires explicit written authorization for any target. This is an offensive tool, so read it as material for defenders to understand adversary capability, not something to point at a live system.
- **Tech stack**: Deep Agents, LangGraph, Docker Compose, Kali sandbox, Playwright
- **Difficulty**: High. It needs Docker Compose v2 and a model key, and above all a legal scope and authorization.

## Notable Releases

### Pydantic AI v2.85.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0)

- **Key changes**: New `RunContext.run_error` so `on_deactivate` can tell how a run ended; `MCP(include_skills=True)` offers an MCP server's skills as deferred capabilities; new `LogfireHistorySource` lets `ConversationSearch` search an agent's past runs in its Logfire traces.
- **Breaking Changes**: None flagged in the release notes I read. One warning: reading or changing `CapabilityState` in `for_run` now warns, and becomes an error in the next major version.
- **What it means for you**: If a capability of yours touches `CapabilityState` inside `for_run`, change it now, or it breaks at the next major version.

## Takeaway

I used to think what an agent can do depends mostly on the model and the framework. Today's trending list made me look at the division of labor instead: Agent Sprite Forge says which agent directs and which paints, and Decepticon splits management and execution into two networks. More of the value now sits in who does which part and where the boundary is drawn, not in how strong a single agent is.

## References

- [GitHub Trending (today)](https://github.com/trending?since=daily): stars gained today
- [0x0funky/agent-sprite-forge README](https://github.com/0x0funky/agent-sprite-forge): supported AIs, timings, license and limitations
- [kalil0321/reverse-api-engineer README](https://github.com/kalil0321/reverse-api-engineer): install, credential handling and purge
- [Thysrael/Horizon README](https://github.com/Thysrael/Horizon): profiles, sources and the v2.1.0 update
- [BitterSecurity/Decepticon README](https://github.com/BitterSecurity/Decepticon): sandbox architecture, roadmap, license and use notice
- [Pydantic AI v2.85.0 release](https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0): the release content
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases): 1.3.6 release date (December 22, outside the 48-hour window)
