---
title: "Funding Alert｜Kernel Raises $60M Series B, Cloud Browsers for AI Agents Hit $600M Valuation"
date: 2026-12-02
category: daily
type: digest
tags: [ai-agent, funding, daily, kernel, agent-browser]
lang: en
description: "Cloud browser infrastructure startup Kernel closes a $60M Series B led by Lightspeed at a $600M valuation, just a year after its seed and Series A"
tldr: "Kernel raised a $60M Series B led by Lightspeed Venture Partners, pushing its valuation to $600M just a year after its last round. It sells cloud browsers purpose-built for AI agents — keeping them logged in and slipping past bot detection. The signal: VCs are now treating 'how agents use the browser' as its own infrastructure layer worth backing on its own."
series:
  name: "AI Agent Funding"
  order: 161
---

> :globe: [中文版](/posts/daily/2026-12-02-funding-kernel)

## Funding Details

| Item | Value |
|---|---|
| Company | Kernel (San Francisco, US) |
| Round | Series B |
| Amount | $60M |
| Lead | Lightspeed Venture Partners |
| Participants | Accel, Y Combinator, relational capital |
| Valuation | $600M (undisclosed in prior seed + Series A round) |
| Total raised | $82M (including the combined $22M seed + Series A from October 2025) |
| Founded | 2025 |
| Headcount | ~24 (Tracxn, October 2026) |

## What the company does

Kernel builds cloud browsers for AI agents — it doesn't sell a browser to humans, it sells a real Chromium instance in the cloud that an agent can drive, while handling everything a developer would otherwise have to maintain themselves.

The core product is browser infrastructure as a service: a developer calls the API, Kernel spins up a cloud browser instance (the company claims sub-150ms cold starts), and the browser stays logged in, remembers cookies and sessions, and routes through residential proxies and anti-detection tooling so agents don't get flagged as bots. Kernel also offers credential management features like Managed Auth and Vaults so agents can sign in with 2FA and SSO, and has partnered with Cloudflare on Web Bot Auth and with Stripe on agentic payments.

Co-founder and CEO Catherine Jue, a former Cash App engineering lead, said in her own announcement that Kernel has now powered more than 200 million browser sessions for 4,000 companies, including Cash App, Rye, and several YC-backed startups. Kernel has also partnered with Anthropic to give Claude's Managed Agents browser access.

## What this funding signals

### What it means for the agent ecosystem

This is the second pricing round for the "agent browser" niche inside a single year — the prior combined seed + Series A of $22M closed in October 2025, and this Series B now values the company at $600M. That suggests investors see "letting agents reliably use the existing web" as its own infrastructure layer worth backing, not just a feature bolted onto an agent framework. Lightspeed partner Anoushka Vaswani's public line is that the agentic commerce market is still in its "early innings," and the funds will go toward continuing to build out browser technology, including payment integrations with Visa and Stripe.

### What investors are betting on

Lightspeed is backing multiple agent infrastructure plays at once — the same day's announcement also had Lightspeed's involvement show up alongside agent security startup Mint Security's raise, pointing to several top-tier VCs positioning almost simultaneously across the agent infrastructure and security layers. Kernel competes directly with Browserbase, a company already tracked on the quidproquo watchlist that previously hit a $300M valuation, but differentiates on an open-source approach and faster cold-start times.

### Numbers worth watching

- The $600M valuation can't be precisely multiplied against the prior round's undisclosed valuation, but total funding jumped from $22M to $82M, signaling accelerating risk appetite for this space
- The company self-reports "200 million browser sessions, 4,000 customers," but this figure is unverified by any third party
- Against Browserbase's $300M valuation from June 2025, Kernel reaching — and possibly exceeding — that figure at $600M in barely more than a year shows how fast valuations are inflating in this niche

## Watchlist status

Kernel is not yet on the watchlist. Recommend adding it to section C4 (Browser / Computer-Use Agents), tracked alongside Browserbase, Skyvern, Multion, and Steel, with a tracking focus on: cloud browser infrastructure, $60M Series B, led by Lightspeed, $600M valuation.

## Today's takeaway

Kernel and Browserbase have both pushed their valuations into the same ballpark within less than two years — which suggests "how do agents connect to the existing web" isn't a problem large cloud vendors will casually absorb. Every website's anti-bot mechanism is different, and the scenarios where agents need to stay logged in are highly fragmented, which is exactly what gives a dedicated infrastructure company room to position itself apart from being just another headless-browser vendor.

## References

- [AI browser startup Kernel raises $60M at $600M valuation - Dealroom News](https://dealroom.co/news/177484-ai-browser-startup-kernel-raises-60m-at-600m-valuation)
- [Kernel and Mint Security Raise $95 Million to Bolster AI Agent Infrastructure - The Front Page](https://frnt.com/story/95690/kernel-and-mint-security-raise-95-million-to-bolster-ai-agent-infrastructure)
- [Kernel is Scaling its Browser Infrastructure Platform for AI Agents - Menlo Times](https://www.menlotimes.com/post/kernel-is-scaling-its-browser-infrastructure-platform-for-ai-agents)
