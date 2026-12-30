---
title: "Funding Alert | Runlayer Series B $90M at an $850M Valuation: What Enterprises Are Buying Is the Agent Management Layer"
date: 2026-12-11
category: daily
type: digest
tags: [ai-agent, funding, daily, runlayer, agent-security]
lang: en
description: "New York startup Runlayer closed a $90M Series B led by ICONIQ, its third round in 12 months, bringing total funding to $132M; The Information reports an $850M valuation, about triple June's, with annualized revenue past $10M in October"
tldr: "Runlayer raised a $90M Series B led by ICONIQ, taking total funding to $132M, with The Information reporting an $850M valuation about triple June's. Investors are betting that enterprises running thousands of agents need a management and security layer independent of any model or cloud vendor, even though Microsoft sells a similar product."
series:
  name: "AI Agent Funding"
  order: 183
---

> :globe: [中文版](/posts/daily/2026-12-11-funding-runlayer)

## Funding details

| Item | Value |
|---|---|
| Company | Runlayer (United States, New York) |
| Round | Series B |
| Amount | $90M |
| Lead | ICONIQ |
| Participants | Headline, Khosla Ventures, Felicis (the latter two are existing investors); angels Satya Nadella, Mustafa Suleyman, Jeff Weiner, plus angel investors from Anthropic, OpenAI and Datadog |
| Valuation | $850M (reported by The Information, per the CEO; about triple June's; not stated in the press release) |
| Total raised | $132M (third round in 12 months) |
| Founded | 2025 (AlleyWatch) |
| Headcount | Not disclosed in sources |

## What the company does

Runlayer is the control layer for enterprise AI agents. Companies now run many agents, tools and MCP connections side by side; Runlayer sits in the middle so security teams can see every agent, tool call and model call, and block attacks such as prompt injection and data exfiltration before they land.

The press release splits the product into three parts. Control covers visibility and real-time blocking, including the "shadow AI" employees adopt on their own. Context makes company knowledge portable across models and tools; the company says one customer moved from Cursor to Claude to Codex without losing the context it had built, and it offers 18,000+ MCP connectors. Alignment detects when agents drift from their intended goals and tracks cost and ROI. The company says it has governed more than one trillion AI events.

Customers include AppLovin, Klaviyo, Lemonade, PagerDuty, Hertz, Baseten, Gusto, Benchling, Decagon and Betterment. TNW, citing the company, says Klaviyo staff built 750 agents in two months. The three founders met at Zapier, where they built one of the first MCP servers; CEO Andrew Berman is a former Director of AI at Zapier.

## What this round signals

### What it means for the agent ecosystem

The pitch is the management problem that appears once agents outnumber employees. Berman's framing: a company cannot run thousands of agents like independent contractors; they need shared rules, shared context and shared goals. That widens agent security from point protection into a management platform, shifting the selling point from "stop attacks" to "make large-scale deployment safe enough to approve."

The field is getting crowded. TNW lists Formal ($35M Series A) the same week, Bay ($50M) in November and Onyx Security ($113M Series B) in July. Runlayer also had a detour of its own: it sued Rippling in July over alleged copying, both sides dropped their suits in August without a settlement, and Rippling then released its own MCP gateway — a sign that large SaaS vendors find this layer attractive too.

### What investors are betting on

ICONIQ's Murali Joshi said in the release that the control layer for enterprise AI will become one of the most important categories in the modern tech stack, that security can unlock adoption at scale, and that Runlayer is the category leader. In other words, the bet is that governance is a precondition of adoption, not a cost of it.

ICONIQ also led the $100M Series B of enterprise IT platform Conduct on the same day (see the companion funding alert). Read together, the two public deals suggest ICONIQ sees the bottleneck for enterprise agents in control and understanding rather than raw model capability — that is our inference from two announcements, not an ICONIQ statement.

Microsoft's position is interesting: Nadella and Suleyman invested personally, yet Microsoft sells Agent 365, which it calls "the control plane for AI agents." An independent startup's argument is cross-model, cross-vendor neutrality, which a platform vendor's built-in layer can hardly promise.

### Numbers worth watching

- Valuation about 3x: it tripled in under six months, from June to December. The figure comes from press reports, not an official statement.
- Annualized revenue: The Information reports it passed $10M in October. At $850M that is roughly 85x, which prices expected growth rather than current revenue.
- Funding pace: three rounds in 12 months and $132M total, with this round about 68% of it — capital is concentrating in the latest round.

## Watchlist status

Runlayer is not on the watchlist yet. Recommend adding it to section B7 (agent security / governance), tracking: the agent control layer and MCP gateway, head-to-head competition with Microsoft Agent 365, annualized revenue growth, and whether large SaaS vendors building their own gateways substitute for it.

## Takeaway

I used to treat agent security and agent management as two markets. Runlayer's packaging suggests the buyer is the same person: an executive who wants to deploy thousands of agents with confidence. Blocking attacks is the entry ticket; visibility, portable context and measured results are what drive renewal.

## References

- [Runlayer press release: Runlayer, the Control Layer for Enterprise AI, Raises $90 Million Series B (PR Newswire)](https://www.prnewswire.com/news-releases/runlayer-the-control-layer-for-enterprise-ai-raises-90-million-series-b-302963272.html)
- [The Next Web: Runlayer raises $90M at an $850M valuation to keep AI agents in check](https://thenextweb.com/news/runlayer-90m-series-b-iconiq-ai-agent-control-nadella)
- [AlleyWatch: The New York Tech Daily Funding Report 12/10/2026](https://www.alleywatch.com/2026/12/the-new-york-tech-daily-funding-report-12-10-2026/)
