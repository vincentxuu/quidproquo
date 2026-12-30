---
title: "Funding Alert | White Circle Series A $60M"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, funding, daily, white-circle, agent-security]
lang: en
description: "Paris AI safety lab White Circle raised a $60M Series A led by DST Global at a $500M valuation, less than seven months after an $11M seed, to train models that supervise agent actions in milliseconds"
tldr: "White Circle raised a $60M Series A led by DST Global at a $500M valuation, less than seven months after its $11M seed in May. Investors are betting that agent behavior needs real-time supervision independent of the model labs, fast enough that it takes in-house models to deliver."
series:
  name: "AI Agent Funding"
  order: 179
---

> :globe: [中文版](/posts/daily/2026-12-09-funding-white-circle)

## Funding Details

| Item | Value |
|---|---|
| Company | White Circle (Paris, France; registered as a PBC in Delaware, US) |
| Round | Series A |
| Amount | $60M |
| Lead | DST Global Partners |
| Participants | BOND, QuantumLight; returning investors Abstract, Saga VC, SV Angel, BoxGroup, Hummingbird Ventures (seed lead) and others; FinSMEs also lists individual backers including Olivier Pomel, François Chollet, Durk Kingma and Thomas Wolf |
| Valuation | $500M (seed valuation undisclosed, so no multiple can be computed) |
| Total raised | $71M known ($11M seed in May 2026 plus this $60M) |
| Founded | 2025 (Dealroom) |
| Headcount | About 20 (Fortune, at the May 2026 seed; not updated for this round) |

## What the Company Does

White Circle does real-time AI supervision: an independent control layer between a company's users, models and agents that checks every input, output and agent action against company-defined policies and intervenes on the spot when needed.

Its argument is that guardrails checking a single prompt and response are not enough for agents, because one agent interaction can involve hundreds of linked decisions and actions. So beyond blocking harmful output and prompt injection, the platform has to judge whether an agent took an unauthorized action, and it offers dashboards that show administrators attack trends, such as a sudden spike in malicious prompts sent to a support agent (SiliconANGLE). Two other product lines are open source: RISE, an evolutionary red-teaming framework for text-to-image models, and Halo, a post-training framework that lets companies fine-tune models on their own data and policies; the company says some training tasks run four times faster than Nvidia's Megatron-Bridge.

Customers span fintech, education and software, with Lovable named publicly. At the seed round, Fortune reported the platform had processed more than one billion API requests. CEO Denis Shilov went viral on X in late 2024 after posting a universal jailbreak prompt that worked on every leading model; private model-testing invitations followed, and that convinced him to start the company.

```diagram
title: White Circle's round size grew about 5.5x in under seven months
desc: White Circle raised an $11M seed in May 2026 and a $60M Series A in December at a $500M valuation.
caption: Sources: Fortune (May 2026), Tech.eu, Dealroom (Dec 2026). Scale: baseline y=300, 4 units per $1M, axis starts at 0.
---
<svg viewBox="0 0 640 340">
  <text class="dg-small" x="64" y="32" dominant-baseline="central">Amount ($M)</text>
  <line class="dg-grid" x1="72" y1="60" x2="612" y2="60"/>
  <line class="dg-grid" x1="72" y1="180" x2="612" y2="180"/>
  <text class="dg-small" x="64" y="60" text-anchor="end" dominant-baseline="central">60</text>
  <text class="dg-small" x="64" y="180" text-anchor="end" dominant-baseline="central">30</text>
  <text class="dg-small" x="64" y="300" text-anchor="end" dominant-baseline="central">0</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="180" y="256" width="80" height="44"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="380" y="60" width="80" height="240"/>
  <line class="dg-axis" x1="72" y1="300" x2="612" y2="300"/>

  <text class="dg-sub" x="220" y="244" text-anchor="middle" dominant-baseline="central">11</text>
  <text class="dg-label dg-text--accent" x="420" y="48" text-anchor="middle" dominant-baseline="central">60</text>
  <text class="dg-sub" x="476" y="120" text-anchor="start" dominant-baseline="central">$500M valuation</text>

  <text class="dg-sub" x="220" y="320" text-anchor="middle" dominant-baseline="central">May 2026 seed</text>
  <text class="dg-label dg-text--accent" x="420" y="320" text-anchor="middle" dominant-baseline="central">Dec 2026 Series A</text>
</svg>
```

## The Signal in This Round

### What it means for the agent ecosystem

Most of the money buys compute: dedicated GPUs to train faster in-house supervisory models that can judge whether an agent action is risky within milliseconds. The rest extends Halo to more model families and grows the research and engineering teams. Agent supervision is moving from "put a rules layer in front of the agent" to "have another specialized model review the agent in real time," and latency has become the main technical bar, which is why White Circle is training its own small, fast models.

At the seed round, Shilov told Fortune why he started here: model labs' safety tuning is generic and cannot know what a bank's or a legal app's agent should be allowed to do, and labs still charge for tokens when a model refuses, which weakens the financial incentive to block abuse. That is his view, but it names the reason a third-party supervision layer exists.

### What investors are betting on

DST Global made two European AI bets this week: the day before, it led Polish startup Viktor's $100M Series B (see [Funding Alert | Viktor Series B $100M](/posts/daily/2026-12-08-funding-viktor-en)), and Dealroom notes this is its second large European AI deal of the week. One bets on agents taking over whole jobs, the other on supervising what agents do, two sides of the same trend. I found no public DST thesis specific to White Circle, so I will not speak for it.

The seed investor list is itself a signal: OpenAI's Romain Huet, OpenAI co-founder Durk Kingma (now at Anthropic), Mistral co-founder Guillaume Lample and Hugging Face co-founder Thomas Wolf all invested personally. People from model labs backing a company that fills the labs' safety gaps suggests they also think this layer will not be finished by the labs themselves.

### Numbers worth watching

- Round size: $11M → $60M in under seven months, about 5.5x; valuation now $500M, but the seed valuation was not disclosed, so there is no valuation multiple
- About 20 people at the seed, almost all engineers; at a $500M valuation that is roughly $25M of valuation per employee (based on the old headcount, which will fall as the team grows)
- More than one billion API requests processed (company claim, May 2026); this round gives no revenue or customer count, so the valuation rests mainly on research ability and growth pace
- On the same day Formal raised $35M (see [Funding Alert | Formal Series A $35M](/posts/daily/2026-12-09-funding-formal-en)), and both list Lovable as a customer: one governs what an agent can reach, the other what an agent decides to do

## Watchlist Status

White Circle is not yet on the watchlist. Suggested section: B7 (Agent security / governance). Tracking focus: real latency figures for its millisecond supervisory models, open-source adoption of Halo, named customers beyond Lovable, and whether it discloses revenue.

## Takeaway

I used to think agent supervision was a rules engine plus an LLM judge. White Circle is putting most of its $60M into GPUs, which says that to keep pace with agents in production, the supervisor itself has to be a purpose-trained model. On the same day Formal raised at the network layer and White Circle at the behavior layer: agent security is splitting into several layers, and each one has a business.

## References

- [White Circle raises $60M at a $500M valuation to build a control layer for AI | Tech.eu](https://tech.eu/2026/12/08/white-circle-raises-60m-at-a-500m-valuation-to-build-a-control-layer-for-ai/)
- [AI agent safety startup White Circle closes $60M investment | SiliconANGLE](https://siliconangle.com/2026/12/08/ai-agent-safety-startup-white-circle-closes-60m-investment/)
- [Paris AI safety lab White Circle raises $60M at $500M, led by DST Global, seven months after its seed | Dealroom News](https://dealroom.co/news/180150-paris-ai-safety-lab-white-circle-raises-60m-at-500m-led-by-dst-global-se/)
- [White Circle Raises $60M in Series A Funding | FinSMEs](https://www.finsmes.com/2026/12/white-circle-raises-60m-in-series-a-funding.html)
- [White Circle Raises $60 Million to Build Real-Time Supervision for AI Agents | Business Wire (company press release)](https://www.businesswire.com/news/home/20261208520276/en/White-Circle-Raises-%2460-Million-to-Build-Real-Time-Supervision-for-AI-Agents)
- [Exclusive: White Circle raises $11 million to stop AI models from going rogue | Fortune](https://fortune.com/2026/05/12/exclusive-white-circle-raises-11-million-to-stop-ai-models-from-going-rogue-in-the-workplace/)
