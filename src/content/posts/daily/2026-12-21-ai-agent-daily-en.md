---
title: "AI Daily — 2026-12-21"
date: 2026-12-21
category: daily
tags: [ai-agent, daily]
lang: en
description: "Meta uses WhatsApp distribution and ad revenue to back its own agent: Israel turns it into an antitrust case, Korea into a free-for-all. Don't fight free general agents; hold verticals where you own the data and permissions."
tldr: "Meta was pushed by Israel's competition authority to restore rival agent Instinct on WhatsApp, is seeding Muse in Korea with invite credits, and released the Apache 2.0 Glimmer 1.5; Korean big-tech agents are all free and Pickle's DAU grew 5.6x in a month; mcp-atlassian has an SSE auth bypass; WAICO held its first plenary and named a secretary-general"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 128
---

> :globe: [中文版](/posts/daily/2026-12-21-ai-agent-daily)

## Verdict

**Agent competition is shifting from "whose model is strongest" to "whose distribution and subsidy last longest": Meta is under a competition authority's eye in Israel while burning ad revenue on free credits in Korea. Builders should not fight free general-purpose agents; hold vertical positions where you own the data and permissions.**

## Quick takes

- **[Meta and Instinct](https://www.ynetnews.com/tech-and-digital/article/hkj8ydh11qx)** (ynetnews): After Israel's competition authority stepped in, Meta agreed to let third-party agent Instinct back on WhatsApp. If your agent depends on someone else's messaging platform, that platform's rules are a single point of failure.
- **[Korea's free agent war](https://en.sedaily.com/business/2026/12/20/ai-agents-enter-chicken-game-as-big-tech-gives-service-away)** (Seoul Economic Daily): Meta, Google, NAVER and telcos are giving agents away. Consumer-agent pricing assumptions must now survive a "competitor is free" scenario.
- **[mcp-atlassian auth bypass](/posts/daily/2026-12-21-security-mcp-atlassian-sse-auth-bypass-en)** (on-site): SSE transport plus a global credential fallback lets anyone who can reach the port call tools with the operator's permissions. Check versions and upgrade to 0.24.10.
- **[Muse Glimmer 1.5](/posts/daily/2026-12-21-model-meta-muse-glimmer-1-5-en)** (on-site): an Apache 2.0, 30B dense local agent model; scores are Meta's own. Worth testing on your tasks if data must stay in-house.

## Analysis: distribution is the complementary asset for agents

I think today's three regional stories say one thing: for agents, the scarce complementary asset is distribution, not the model. (Framework: complementary assets)

Israel is the clearest case. Per ynetnews citing Globes, Meta blocked Instinct, then launched its own Muse there days later. The competition tribunal issued a temporary injunction last Wednesday, but it did not explicitly require lifting existing restrictions, so Instinct stayed blocked until Meta told the authority it would restore it. The report adds that the EU and UK have taken similar action over Meta's limits on third-party AI services. The authority's concern is that Meta is using WhatsApp's dominance to undercut AI competitors.

Korea is the same logic from the other side: not blocking, but subsidizing. Seoul Economic Daily reports Muse launched there on Dec 10, with invited-friend users getting tokens worth 10x the basic weekly free allowance; Google offers its Gemini agent free; SKT, Kakao and KT launched free services on Dec 15 under the government's "AI for All" project. Pickle's DAU went from about 300,000 a month earlier to about 1.68 million on Dec 17 (WiseApp). The cost is real: the paper cites Vals AI estimating over $50 a month per heavy free Muse user, and WSJ saying Meta covers it with core ad revenue.

Together they show that whoever holds distribution can choose to block rivals or subsidize itself, and a small team can do neither. It also explains why Meta can release Glimmer 1.5 under Apache 2.0: open weights don't hurt a company whose moat is distribution.

For Taiwan-based builders: a price war on free general agents is unwinnable without ad revenue or platform reach. Sell what the other side can't get: internal enterprise data, permission integration and audit. And if your agent sits on a single messaging platform, ask whether the platform could ship the same thing and how you would exit if rules change. That is my inference; none of today's sources discuss Taiwanese platforms.

## News

### Models and infrastructure

- **[Muse Glimmer 1.5](/posts/daily/2026-12-21-model-meta-muse-glimmer-1-5-en)** (on-site model card): 29.6B dense, 1M+ context, Apache 2.0; DeepSWE v1.1 74.1 is Meta-reported with no independent replication.

### Technical progress

- **[AI Agent Arxiv Digest](/posts/daily/2026-12-21-ai-agent-arxiv-digest-en)** (on-site): both preprints ask where an agent's score comes from. The papers report that Cirrus-Search lets its own search results set the next round of training questions, taking a 35B model to 85.6% on BrowseComp (self-reported; comparison figures mostly taken from others); FEAL tests whether agents notice broken lab data, and the best model fully solved only 15 of 90 tasks. See the Digest for credibility and limits.
  - **Why it matters**: for agents operating equipment or making decisions, "stop when you should" needs its own pre-launch check.

### Tools and ecosystem

- **[GitHub Digest](/posts/daily/2026-12-21-ai-agent-github-digest-en)** (on-site): AG-UI reached 1.0 with a frozen spec, Pydantic AI v2.83.0 writes guardrail and permission decisions into traces, and OpenHack moved from MIT to AGPL-3.0-only.
- **[box-adb](/posts/daily/2026-12-21-tool-box-adb-en)** (on-site): a Rust ADB client with 30 MCP tools for agents driving Android phones; the project is one day old and the speedups are the author's own.

### Security

- **[mcp-atlassian CVE-2026-152979](/posts/daily/2026-12-21-security-mcp-atlassian-sse-auth-bypass-en)** (on-site): CVSS 10 but conditional (SSE transport plus `ALLOW_GLOBAL_CRED_FALLBACK=true`), 17 CVEs in the batch; upgrade to 0.24.10 and rotate tokens.

### Regulation and governance

- **[WAICO first council plenary](https://global.chinadaily.com.cn/a/202612/20/WS6b27c3dce4b03ebf851a3664.html)** (China Daily editorial): the China-led, Shanghai-based World Artificial Intelligence Cooperation Organization adopted internal rules and named its first secretary-general on Dec 19; Wang Yi made four proposals. The editorial gives no funding amounts or contribution terms, so real impact depends on membership and budget.

### Regions

- **[Israel: Meta lets Instinct back on WhatsApp](https://www.ynetnews.com/tech-and-digital/article/hkj8ydh11qx)** (ynetnews/Globes): the parties are expected to file a joint notice with the Competition Tribunal and extend the injunction a year; Meta still disputes the authority's reading. Instinct is expected back within days.
- **[Korea: big tech gives agents away](https://en.sedaily.com/business/2026/12/20/ai-agents-enter-chicken-game-as-big-tech-gives-service-away)** (Seoul Economic Daily): citing OpenRouter, average paid-token prices fell 84% from January to November while total spend rose 8.4x; citing Gartner's analysis of nearly 1,000 cases, under 10% of agentic AI deployments delivered sufficient ROI.
  - **Why it matters**: falling unit prices don't mean falling costs; an agent request uses over 24x the tokens of a direct human one (OpenRouter, October), so free tiers eat capital.

Southeast Asia, India, Europe, Africa, Latin America and Oceania were searched; no AI-relevant event with a primary source inside 48 hours was found, so they are omitted.

## Key numbers

| Item | Number | Source |
|------|--------|--------|
| Pickle Korea DAU (Dec 17) | 1,685,680 (301,545 a month earlier) | [Seoul Economic Daily](https://en.sedaily.com/business/2026/12/20/ai-agents-enter-chicken-game-as-big-tech-gives-service-away) |
| Tokens per agent request (Oct) | 86,200 (3,500 for a direct human request) | Same (citing OpenRouter) |
| Paid-token avg price, Jan–Nov | −84%, total spend 8.4x | Same (citing OpenRouter) |
| mcp-atlassian CVE-2026-152979 | CVSS 10 (conditional), 17 CVEs in batch | [Project advisory](https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-5j8j-256g-vvp5) |
| Glimmer 1.5 DeepSWE v1.1 | 74.1 (Meta-reported) | [Meta Research](https://research.meta.ai/blog/muse-glimmer-1-5) |

## Today's digests

- [AI Agent Arxiv Digest — 2026-12-21](/posts/daily/2026-12-21-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-21](/posts/daily/2026-12-21-ai-agent-github-digest-en)
- [Model Card: Muse Glimmer 1.5](/posts/daily/2026-12-21-model-meta-muse-glimmer-1-5-en)
- [Security Alert: mcp-atlassian CVE-2026-152979](/posts/daily/2026-12-21-security-mcp-atlassian-sse-auth-bypass-en)
- [Tool: box-adb](/posts/daily/2026-12-21-tool-box-adb-en)
- [AI Interview Daily 2026-12-21](/posts/daily/2026-12-21-ai-interview-daily-en)
- [Product Builder Interview Daily 2026-12-21](/posts/daily/2026-12-21-product-builder-interview-daily-en)

## Watch tomorrow

- Whether the joint notice reaches Israel's competition tribunal and Instinct actually resumes on WhatsApp.
- How long Korea's free period lasts: when Meta moves from credits to transaction commissions, and whether Pickle-style startups' DAU holds.
- Whether other MCP servers turn out to have the same path-matching-vs-auth-middleware mismatch as mcp-atlassian.

## Takeaway

I had treated open weights and free agents as unrelated strategies; today they look like one calculation: open the model because the money is in later transaction commissions and distribution. Asking who pays the compute bill and where they plan to recoup it predicts how long an agent stays free better than comparing scores does.

## References

- [Meta backs down, allows rival AI agent back on WhatsApp in Israel — ynetnews](https://www.ynetnews.com/tech-and-digital/article/hkj8ydh11qx)
- [AI Agents Enter 'Chicken Game' as Big Tech Gives Service Away Free — Seoul Economic Daily](https://en.sedaily.com/business/2026/12/20/ai-agents-enter-chicken-game-as-big-tech-gives-service-away)
- [AI should serve interests of all humanity: China Daily editorial](https://global.chinadaily.com.cn/a/202612/20/WS6b27c3dce4b03ebf851a3664.html)
- [Meta Research: Muse Glimmer 1.5](https://research.meta.ai/blog/muse-glimmer-1-5)
- [mcp-atlassian advisory GHSA-5j8j-256g-vvp5](https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-5j8j-256g-vvp5)
- [GitHub: ag-ui-protocol/ag-ui](https://github.com/ag-ui-protocol/ag-ui)
- [GitHub: bizbox-asia/box-adb](https://github.com/bizbox-asia/box-adb)
