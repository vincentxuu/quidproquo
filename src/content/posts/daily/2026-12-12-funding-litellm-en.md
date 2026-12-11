---
title: "Funding Alert | LiteLLM Series A $24.7M: The Open-Source AI Gateway Becomes the Enterprise Spend-Control Layer"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, funding, daily, litellm, agent-platform]
lang: en
description: "Open-source AI gateway LiteLLM closed a $24.7M Series A led by Kleiner Perkins; the company says ARR passed $25M, up 6x in 12 months, and it plans to move from tracking AI spend to actively cutting it"
tldr: "LiteLLM raised a $24.7M Series A led by Kleiner Perkins; valuation was not disclosed. The company says annualized revenue has passed $25M, up 6x in a year. Investors are betting that once AI spend becomes a top enterprise line item, a routing, budget and permission layer above the models becomes a must-have."
series:
  name: "AI Agent Funding"
  order: 185
---

> :globe: [中文版](/posts/daily/2026-12-12-funding-litellm)

The announcement was on December 8, a few days outside the daily 48-hour window. LiteLLM is a watchlist company (section A4) with no earlier funding alert, so this post fills the gap.

## Funding Details

| Item | Value |
|---|---|
| Company | LiteLLM (US, San Francisco) |
| Round | Series A (Dealroom, citing Axios, describes it as combined seed and Series A) |
| Amount | $24.7M |
| Lead | Kleiner Perkins |
| Other investors | First Harmonic, Y Combinator, Gravity Fund, Pioneer Fund; angels include Calvin French-Owen and Shay Banon |
| Valuation | Not disclosed |
| Total raised | Not disclosed (Kleiner Perkins partner Aditya Naganath says the team had raised under $3M before this round) |
| Founded | 2023 (the company blog says it started "three years ago" with a 100-line Python file) |
| Headcount | Not disclosed in sources |

## What the Company Does

LiteLLM is an open-source AI gateway. It sits between a company's applications and the model providers, gives developers one API to more than 140 providers, and gives the company one place to control who can use which model and how much it spends.

It is self-hosted: in the company's own cloud, on its own servers, or fully offline. Each request is routed by rules the company sets, such as lowest cost or fastest response, and fails over to a backup provider when one goes down. The same controls extend to AI agents and the tools they call. Spend can be broken down by team, user, application and model, across per-token APIs, custom contracts, cloud marketplaces such as AWS Bedrock, and the company's own GPUs.

The press release names Okta, NASA, NVIDIA, AT&T and Pfizer as users, and claims ARR above $25M, up 6x over the past 12 months, more than 60,000 GitHub stars and more than 500 million Docker installs. The blog adds that over half of the Fortune 500 use it. Mark Austin of AT&T's Data Office is quoted saying costs for some advanced tasks, such as coding, fell by as much as 56%. All of these figures are company claims and have not been independently audited.

## What the Round Signals

### What it means for the agent ecosystem

The money goes to engineering and leadership hiring and to scaling infrastructure. The product direction shifts from tracking spend to reducing it, through observability, auto-routing and model evals. CEO Krrish Dholakia argues the best model for a task changes every few weeks, and companies will run dozens of models across thousands of agents, so they need one place to manage models, agents and money.

The blog goes wider: platform teams now provide LLMs, MCP servers, skills and memory, while also managing guardrails, agent tracing and spend. LiteLLM wants to be the single point of access to every AI resource inside a company. That puts it next to Runlayer, the agent control layer that raised the same week.

### What investors are betting on

Kleiner's Naganath says the founders built a tool developers download tens of millions of times a month before hiring a salesperson or raising more than $3M, and that AI spend is becoming one of the largest enterprise line items, with LiteLLM as the layer that makes it governable. This is the usual open-source playbook: spread first, sell the enterprise version later, and the investors are paying for distribution already running in production.

There is a market comparable, with a caveat. Dealroom's write-up, citing Axios, says investor interest in model-switching companies surged after Stripe acquired OpenRouter for more than $8 billion. That is secondhand, and I found no primary announcement from Stripe or OpenRouter, so treat it as market mood, not as a fact.

### Numbers worth watching

- ARR above $25M, up 6x in a year: the round is roughly one year of revenue, a fairly light dilution.
- Under $3M raised before this round, yet hundreds of millions of installs and Fortune 500 reach: capital efficiency is the main selling point.
- No valuation was published, so no revenue multiple can be computed. That is the biggest gap in this alert.

## Watchlist Status

LiteLLM is already in watchlist section A4 (multi-model proxy / gateway), with tracking focus on the open-source proxy and download counts. Suggested update: Series A $24.7M (Kleiner Perkins lead), ARR above $25M, expansion into spend optimization and agent / MCP control, and a positioning comparison with Portkey, OpenRouter and Runlayer.

## Takeaway

I used to see LiteLLM as a handy open-source proxy. This round shows the business is really being the control point for spend and permissions: the more often models change and the more agents there are, the more the person who pays the bill wants a place that belongs to no model vendor. The ARR and adoption numbers all come from the company, so they are worth rechecking when third-party data appears.

## References

- [LiteLLM press release: LiteLLM Raises $24.7M Led by Kleiner Perkins to Become the Control Layer for Enterprise AI (PR Newswire)](https://www.prnewswire.com/news-releases/litellm-raises-24-7m-led-by-kleiner-perkins-to-become-the-control-layer-for-enterprise-ai-302960566.html)
- [SiliconANGLE: LiteLLM raises $24.7M to help companies control AI access and spending](https://siliconangle.com/2026/12/09/litellm-raises-24-7m-to-help-companies-control-ai-access-and-spending/)
- [LiteLLM blog: Series A and Platform Teams](https://docs.litellm.ai/blog/series-a-and-platform-teams)
- [Kleiner Perkins: LiteLLM: The World's Most Popular AI Gateway](https://www.kleinerperkins.com/perspectives/litellm-the-worlds-most-popular-ai-gateway/)
- [Dealroom: LiteLLM raises $24.7M to build open-source AI model routing as investors chase the sector](https://app.dealroom.co/news/feed/litellm-raises-24-7m-to-build-open-source-ai-model-routing-as-investors-chase-the-sector)
