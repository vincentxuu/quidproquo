---
title: "AI Agent GitHub Digest — 2026-12-04"
date: 2026-12-04
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, mcp-server, mastra, pydantic-ai]
lang: en
description: "The Agent Skills ecosystem keeps expanding: Claude-BugHunter packages red-team knowledge into skills and gained 1,418 stars in a day; CLI-Anything lets agents drive Blender and LibreOffice directly; Mastra and pydantic-ai both shipped breaking releases closing cross-process persistence gaps"
tldr: "Claude-BugHunter packages 681 public HackerOne reports into 85 red-team skills and topped today's gainers with +1,418 stars; CLI-Anything lets agents call Blender, LibreOffice and other desktop software natively; OpenSRE is the first CI/CD detective agent to cross 17k stars; Mastra 1.87.0 adds cross-process agent signals and multi-tenant scheduling, and pydantic-ai v2.78.0 adds DeepSeek and Cloudflare Workers AI support — both ship breaking changes."
series:
  name: "AI Agent GitHub Digest"
  order: 111
---

> :globe: [中文版](/posts/daily/2026-12-04-ai-agent-github-digest)

## Today's Highlight

The top of GitHub Trending was almost entirely Agent Skills today: BugHunter packages red-team knowledge into skills, CLI-Anything generates skill-wrapped CLIs for large desktop apps, last30days-skill turns social-signal research into a skill, and stitch-skills breaks a design tool into 16 skills. SKILL.md looks like it's moving from "a single workflow methodology" to a general interface for packaging any piece of software as something an agent can use. DevOps got its own entry too — OpenSRE, the first CI/CD detective agent to pick up real star traction. On the framework side, Mastra and pydantic-ai both shipped releases the same day closing gaps in cross-process, cross-runtime persistent state.

## Trending Repos

### elementalsouls/Claude-BugHunter ★ 34,224 (+1,418)

[GitHub](https://github.com/elementalsouls/Claude-BugHunter)　·　Python　·　MIT + CC BY 4.0

- **What it is**: A red-team/bug-bounty skill bundle for Claude Code, built from 681 public HackerOne reports into 85 skills and 16 slash commands that auto-load by vulnerability class instead of being invoked by name.
- **Why it matters**: Most AI-assisted bug hunting still amounts to feeding a model a generic prompt. This bundle breaks the methodology into a six-phase workflow — recon, mapping, hunting, validation, reporting — and bundles MCP integrations for Burp Suite and HackerOne. It even writes "authorized targets only, no C2 or post-exploitation" into SECURITY.md as a design boundary. It gained 1,418 stars today, the fastest of anything on the board.
- **Tech stack**: SKILL.md (Markdown) + a Python `cbh` CLI + Burp MCP/HackerOne MCP + ProjectDiscovery tooling
- **Getting started**: Easy — `/plugin install` is one line, but you'll want to read through the six-phase workflow to know how to work with it

---

### HKUDS/CLI-Anything ★ 70,418 (+588)

[GitHub](https://github.com/HKUDS/CLI-Anything)　·　Python　·　Apache-2.0

- **What it is**: Auto-generates agent-ready CLIs and SKILL.md files for large desktop applications like Blender, LibreOffice, GIMP and Audacity, so an agent can call the software's native capabilities directly instead of clicking through screenshots or working against a stripped-down reimplementation.
- **Why it matters**: Existing approaches to letting agents drive software are either fragile UI automation or feature-poor simplified APIs. This project takes a third path — a seven-phase generator pipeline that analyzes the source, designs command groups, and emits a Click-based CLI, then packages it for CLI-Hub. The README shows agents using it to produce CAD models and rendered scenes.
- **Tech stack**: Python + Click + each app's native API (Blender's `bpy`, LibreOffice headless, sox) + Node.js for some harnesses
- **Getting started**: Medium — install is `pip install`, but each software harness has its own command-group design you need to learn first

---

### mvanhorn/last30days-skill ★ 80,122 (+687)

[GitHub](https://github.com/mvanhorn/last30days-skill)　·　Python　·　MIT

- **What it is**: An agent skill that takes a topic and searches Reddit, X, YouTube, TikTok, Polymarket and a dozen other sources in parallel, ranks results by engagement (upvotes, views, money wagered), and writes a cited brief.
- **Why it matters**: Search engines mostly surface editorial content. This skill compares what people are actually engaging with instead of what outlets wrote. Reddit, Hacker News, Polymarket and GitHub work with zero configuration; other sources unlock with your own API keys. It installs through half a dozen paths — a Claude Code plugin, `npx skills`, a Claude Desktop MCP bundle, and more.
- **Tech stack**: Python 3.12+ + yt-dlp + Node.js (a vendored X client) + optional SQLite persistence
- **Getting started**: Easy — Reddit/HN/Polymarket/GitHub work out of the box; other platforms need your own keys

---

### Tracer-Cloud/opensre ★ 17,953 (+366)

[GitHub](https://github.com/Tracer-Cloud/opensre)　·　Python　·　Apache-2.0

- **What it is**: An open-source agent that investigates CI/CD failures automatically — gathering failing checks, logs, recent commits and deploys, testing hypotheses through a tool-calling loop to tell CI-caused failures from code-caused ones, then pushing a fix to the PR or suggesting next steps.
- **Why it matters**: Most teams respond to a red CI run by re-running it and moving on, so flaky tests pile up and `main` stays red more and more often. OpenSRE automates the detective work a human would otherwise do, wiring in 60+ tools (Grafana, Datadog, PagerDuty, Kubernetes...) and posting findings straight to Slack or PagerDuty. It's still in public alpha, so APIs may change.
- **Tech stack**: Python + a tool-calling loop (swappable to Ollama or other providers) + 60+ integrations across observability, cloud platforms and incident management
- **Getting started**: Medium — the interactive shell works out of the box, but you need your own CI/observability tools wired in to get full value

---

### google-labs-code/stitch-skills ★ 16,054 (+493)

[GitHub](https://github.com/google-labs-code/stitch-skills)　·　TypeScript　·　Apache-2.0

- **What it is**: An Agent Skills bundle from Google Labs that lets coding agents operate Google's Stitch design tool through its MCP server — generating screens, extracting a design system from code, and converting designs into React, React Native or shadcn code.
- **Why it matters**: 16 skills split across three interdependent plugins for design, code generation and utilities — probably the largest, most finely divided single-tool skill bundle out there right now. It's not an officially endorsed Google product, but it lives under google-labs-code with a full SECURITY.md and contributing guide, which suggests it's meant to be maintained long-term.
- **Tech stack**: SKILL.md (following the open Agent Skills standard) + the Stitch MCP server + plugin formats for several coding agents (Claude Code/Codex/Cursor/Copilot/OpenCode)
- **Getting started**: Easy — install via `npx skills` or `npx plugins`, but you'll need a Stitch API key before the MCP server will connect

## Notable Releases

### Mastra @mastra/core 1.87.0

[Release Notes](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.87.0)

- **Key changes**: Multi-tenant scheduling (schedule ticks can be driven externally, with storage scoped per tenant); cross-process agent signals, so evented agents can receive signals while their steps run in other processes; knowledge batching, which drops a 20-page Postgres import from nearly 950 statements to under 60; a new `TimeSignalProvider` that injects the current time and time zone into agent context.
- **Breaking changes**: `Agent.cancelQueuedMessages()` now returns a Promise, so callers must add `await`; `@mastra/connect`'s `ConnectEvent.integrationId` is renamed to `provider`, with related types renamed too, and unknown event types are now dropped by default; `createSkill()` strictly validates `references`/`scripts`/`assets` paths and throws on unsafe or overlapping ones; `@mastra/playground-ui`'s `TracesExplorer.Panel` now requires a `spans` prop.
- **What it means for you**: After upgrading, search for `cancelQueuedMessages()` call sites and add `await`; if you use `@mastra/connect`, rename every `integrationId` to `provider`; and if your own skills use unusual path naming, the new strict validation may now reject them.

---

### pydantic-ai v2.78.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.78.0)

- **Key changes**: New `DeepSeekResponsesModel`/`DeepSeekChatModel`; Cloudflare Workers AI support, plus Amazon Ergo 1.0 on Bedrock; a new `HatchetDurability` durable-execution backend; streaming and observability gain `ModelResponseRejectedEvent` and `request_timestamp`/`duration`, with `Permissions` decisions now recorded as span attributes.
- **Breaking changes**: `WrapUpAtLimits` now wraps up at `cost_limit` and before `timeout` instead of raising directly (`LimitName` gains two values, so exhaustive matches need updating); `CurrentTime` is renamed to `AnnounceCurrentTime` (the old name still works but warns); output-tool parts now carry `tool_kind='output'`, which affects equality checks and snapshot tests; a new `ModelFeatureUnsupportedError` means a plain `except UserError` no longer catches the resulting fallback group.
- **What it means for you**: If you do exhaustive matching on `LimitName`, rely on snapshot tests of output-part structure, or catch fallback errors with `except UserError`, check those after upgrading. If you still use `CurrentTime`, switch to the new name now — it'll break once the deprecation period ends.

## Today's Takeaway

I used to think Agent Skills were just "a workflow wrapped up for reuse." Seeing stitch-skills split a single design tool into 16 interdependent skills, and CLI-Anything package entire professional applications like Blender and LibreOffice into skills an agent can drive, made it clear SKILL.md is growing into a general interface for packaging any piece of software for agents — not just a vehicle for process methodology.

## References

- [Claude-BugHunter — GitHub](https://github.com/elementalsouls/Claude-BugHunter)
- [CLI-Anything — GitHub](https://github.com/HKUDS/CLI-Anything)
- [last30days-skill — GitHub](https://github.com/mvanhorn/last30days-skill)
- [OpenSRE — GitHub](https://github.com/Tracer-Cloud/opensre)
- [stitch-skills — GitHub](https://github.com/google-labs-code/stitch-skills)
- [Mastra @mastra/core 1.87.0 Release Notes](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.87.0)
- [pydantic-ai v2.78.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.78.0)
- [GitHub Trending (daily, 2026-12-04)](https://github.com/trending?since=daily)
