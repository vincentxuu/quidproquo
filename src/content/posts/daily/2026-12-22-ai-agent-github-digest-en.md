---
title: "AI Agent GitHub Digest — 2026-12-22"
date: 2026-12-22
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-identity, coding-agent]
lang: en
description: "Today's trending list has Orca for running a fleet of coding agents, AI-IAM for per-agent credentials, and Anthropic's research-preview language Rattle."
tldr: "Orca treats several coding agents as a fleet of bots, and v1.4.317 lets you answer a bot right from its card; AI-IAM issues single-audience credentials for agents and MCP gateways; Anthropic's Rattle is a research preview marked unmaintained and not security audited. No major framework release in the last 48 hours."
series:
  name: "AI Agent GitHub Digest"
  order: 129
---

> :globe: [中文版](/posts/daily/2026-12-22-ai-agent-github-digest)

## Highlights

Today's theme is the layer that manages agents: Orca manages the workflow of a fleet of coding agents, AI-IAM manages what permissions an agent gets, and a whole batch of voice-and-screen agent clones appeared at once. Separately, Anthropic's Rattle is not an agent tool but a verification language that bets on LLMs writing most code.

## Trending Repos

### stablyai/orca ★ 201.7k

[GitHub](https://github.com/stablyai/orca)　·　TypeScript　·　MIT

- **What it is**: An agent IDE that lets you run several bots on your own subscriptions (Claude Code, Codex and others), with desktop, mobile and remote runtimes.
- **Why it matters**: The point is not another coding agent but managing the moments when an agent needs you. v1.4.317 (Dec 21) lets you answer a bot directly on its card in the Items panel and adds Bitbucket, Azure DevOps and Gitea pull requests to the Checks tab. The star count is what the GitHub search API returned today; I did not check its growth curve.
- **Tech stack**: TypeScript (I did not verify the rest)
- **Difficulty**: Low — download from the site and reuse subscriptions you already have

---

### huizhi-ai/AI-IAM ★ 918

[GitHub](https://github.com/huizhi-ai/AI-IAM)　·　Java　·　MIT

- **What it is**: An OAuth 2.0 (authorization code + PKCE) auth center designed for AI agents, with multi-tenant isolation.
- **Why it matters**: The README's core claim is audience isolation: tokens issued for human login (`aud=portal`) are rejected by the AI and MCP gateways and must go through token exchange for a scope-limited token. Agents are first-class entities with a `maxScopes` cap; machine credentials are single-audience `sk_live_` keys stored hashed. The built-in MCP gateway filters `tools/list` by scope and audits tool calls. All of this is from the README; I did not deploy it.
- **Tech stack**: Java + APISIX forward-auth + MCP gateway
- **Difficulty**: High — you deploy an auth center and wire in gateways; the project is under a week old, so maturity is unknown

---

### walidboulanouar/freefall ★ 38.2k

[GitHub](https://github.com/walidboulanouar/freefall)　·　Python　·　MIT

- **What it is**: A voice-plus-screen agent for macOS: you say what you want, and it finds the spot on screen and acts.
- **Why it matters**: It bills itself as an open-source alternative to "OpenAI Skydive"; I did not separately verify Skydive itself. That positioning has already drawn clones: divemakeup (Go), localdive and open-skydive appeared within the same week with similar descriptions. The takeaway is that open source can copy the skeleton of a voice-controls-your-computer experience in days, and the differences will be in safe defaults (divemakeup says it is read-only by default) and model choice.
- **Tech stack**: Python; the README says any model works
- **Difficulty**: Medium — macOS 14+ is the main target, Windows and Linux are previews; needs screen-recording and microphone permissions

---

### anthropics/rattle ★ 28.9k

[GitHub](https://github.com/anthropics/rattle)　·　Rust　·　Apache-2.0

- **What it is**: A Rust-like, dependently typed language that aims to verify programs from source down to the bytes of the x86 executable.
- **Why it matters**: The README's motivation is that formal verification becomes critical when LLMs write most code, and it hopes smarter models can help mechanize the proofs. Functions carry `requires` / `ensures` contracts that the compiler lowers into proof obligations. Mind the status: the README opens with "Research preview. Not maintained and not accepting contributions", and says it is not security audited and should not be used to deploy or verify untrusted code.
- **Tech stack**: Rust compiler + AnTT (proof assistant) + formal x86 models in Lean and AnTT
- **Difficulty**: High — a research project, good for reading the design, not for production

## Notable Releases

No major framework release today. I checked the release feeds for LangGraph, Mastra, Claude Code, CrewAI and browser-use; the latest entry in each is older than 48 hours (LangGraph 1.3.5 and Claude Code v2.1.353 were covered in the last two days).

## Takeaway

I used to think the agent ecosystem's hot spots were all about making agents do more. Today's list shifts the weight one layer out: who manages a fleet of agents, how much permission an agent gets, and how generated code is proven correct. Orca, AI-IAM and Rattle all address problems beyond agent capability.

## References

- [GitHub: stablyai/orca (README and positioning)](https://github.com/stablyai/orca)
- [GitHub Release: Orca v1.4.317](https://github.com/stablyai/orca/releases)
- [GitHub: huizhi-ai/AI-IAM (audience isolation, token exchange, MCP gateway)](https://github.com/huizhi-ai/AI-IAM)
- [GitHub: walidboulanouar/freefall (voice and screen agent)](https://github.com/walidboulanouar/freefall)
- [GitHub: anthropics/rattle (research preview and threat model)](https://github.com/anthropics/rattle)
- [GitHub Release feed: LangGraph](https://github.com/langchain-ai/langgraph/releases)
- [GitHub Release feed: Claude Code](https://github.com/anthropics/claude-code/releases)
- [GitHub Trending (captured 2026-12-21)](https://github.com/trending?since=daily)
