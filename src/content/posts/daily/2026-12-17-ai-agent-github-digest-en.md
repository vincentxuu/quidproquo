---
title: "AI Agent GitHub Digest — 2026-12-17"
date: 2026-12-17
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, mcp, agent-security]
lang: en
description: "Open-source voice desktop agents keep multiplying, while others start fixing agent identity and permissions, or let agents read X without an API key."
tldr: "Opensky brings a voice desktop agent to macOS, Windows and Linux with an offline mode; AI-IAM treats agents as first-class identities with scope caps and audits MCP tool calls. Claude Code v2.1.349 adds a beta for subscribing to MCP server events."
series:
  name: "AI Agent GitHub Digest"
  order: 124
---

> :globe: [中文版](/posts/daily/2026-12-17-ai-agent-github-digest)

## Today's Highlight

Yesterday's theme was agents touching the screen, and that line keeps growing. Two less common directions appear too: giving agents an identity and permission boundary, and letting them read a social platform without its official API. On the MCP side, Claude Code now lets MCP servers push events to the agent instead of waiting to be asked.

## Trending Repos

### saadkamal/opensky ★ 2,297 (created 2026-12-14)

[GitHub](https://github.com/saadkamal/opensky)　·　JavaScript　·　MIT

- **What it is**: A desktop AI agent for macOS, Windows and Linux. Give it voice or text instructions and it opens apps, points at buttons, clicks, scrolls and types.
- **Why it matters**: Yesterday's Freefall was macOS-only; Opensky targets all three platforms from the start, and its README positions it as an open-source alternative to the same closed product. Models include ChatGPT (via Codex), Gemini Live, or fully offline with Ollama and Whisper. It is at version 0.8.0 and only three days old, so stability remains to be seen.
- **Tech stack**: Desktop app (JavaScript), swappable voice and vision models
- **Difficulty**: Low to medium. Installers exist for each platform; offline mode needs your own Ollama and Whisper.

---

### huizhi-ai/AI-IAM ★ 162 (created 2026-12-16)

[GitHub](https://github.com/huizhi-ai/AI-IAM)　·　Java　·　MIT

- **What it is**: A self-hosted, multi-tenant identity and permission platform that manages both humans and AI agents as principals.
- **Why it matters**: It tackles an often-ignored problem: a token from a human login should not be reused to call AI or MCP services. Per its README, tokens issued for the portal are rejected at AI and MCP gateways and must be swapped through token exchange for narrower ones; agents are first-class entities with a `maxScopes` cap; machine keys are single-purpose and stored as SHA-256 hashes. The built-in MCP Gateway filters `tools/list` by scope and audits tool calls.
- **Tech stack**: Java 17, Spring Boot 3.5, PostgreSQL, Vue 3, Apache APISIX
- **Difficulty**: High. It is a full enterprise service with its own database and gateway; reading its design as a checklist is the easier start.

---

### Jonnyhlkw/muse-xkit ★ 396 (created 2026-12-10)

[GitHub](https://github.com/Jonnyhlkw/muse-xkit)　·　Python　·　MIT

- **What it is**: Free, read-only access to X for AI agents with no API key and no account cookies: posts, comments, timelines, search and trends.
- **Why it matters**: Each capability sits on a fallback chain of public channels (FxEmbed, public Nitter instances, local SearXNG, Exa, RSSHub); when one dies the next takes over, and `status` probes every channel at once. Python standard library only, with an MCP form. Note that it depends on third-party public channels, so reliability and terms of use are outside your control.
- **Tech stack**: Python standard library, MCP
- **Difficulty**: Low. A single script with one command per entry point.

## Notable Releases

### Claude Code v2.1.349

[Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.349)

- **Key changes**: Subscribing to MCP server events (opt-in beta on Pro, Max and Ultra); a built-in Claude Platform plugin that searches the Claude API docs while you build; a sign-in prompt when an MCP server or claude.ai connector asks for authentication mid-call; `CLAUDE_CODE_WEB_SEARCH_MODEL` to choose the web-search model.
- **Breaking changes**: None listed. It also fixes regressions from 2.1.347 and 2.1.348, such as Bash commands over 10,000 characters with quoted heredocs being wrongly blocked.
- **What it means for you**: If commands were being blocked oddly on 2.1.347 or 2.1.348, or `$PWD` looked wrong inside the sandbox, upgrade. To try MCP event pushes, turn on the beta first.

### LangGraph 1.3.4

[Release Notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.4)

- **Key changes**: `step_timeout` on `invoke()` and `stream()` is deprecated; the checkpoint package moves to 4.4.1.
- **Breaking changes**: None (deprecation only).
- **What it means for you**: If you pass `step_timeout`, plan to switch to another timeout approach; the release notes give no replacement, so read PR #10205 before upgrading.

## Takeaway

I used to think agent risk was mostly about what the agent can do. AI-IAM points at the other half: a human session token being used to call agent tools is itself the problem. The permission boundary extends from agent behavior to what the token looks like.

## References

- [GitHub Trending (today)](https://github.com/trending?since=daily)
- [GitHub: saadkamal/opensky (platforms, model options, offline mode)](https://github.com/saadkamal/opensky)
- [GitHub: huizhi-ai/AI-IAM (audience isolation, token exchange, MCP Gateway)](https://github.com/huizhi-ai/AI-IAM)
- [GitHub: Jonnyhlkw/muse-xkit (fallback chains and commands)](https://github.com/Jonnyhlkw/muse-xkit)
- [GitHub Release: Claude Code v2.1.349](https://github.com/anthropics/claude-code/releases/tag/v2.1.349)
- [GitHub Release: LangGraph 1.3.4](https://github.com/langchain-ai/langgraph/releases/tag/1.3.4)
