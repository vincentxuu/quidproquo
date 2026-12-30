---
title: "Funding Alert | ClickHouse Series E $500M: Valuation Goes From $15B to $25B in a Year on the Bet That Agents Multiply Database Queries"
date: 2026-12-16
category: daily
type: digest
tags: [ai-agent, funding, daily, clickhouse, agent-platform]
lang: en
description: "ClickHouse closed a $500M Series E led by Goldman Sachs Alternatives' growth equity team at a $25B valuation; the company says agents trigger hundreds of queries per task and it now has 5,000+ customers"
tldr: "ClickHouse raised a $500M Series E led by Growth Equity at Goldman Sachs Alternatives at a $25B valuation, up from $15B at its January Series D. The company argues agents trigger hundreds of queries per task, making the data layer the bottleneck for enterprise AI; the money goes to product breadth and enterprise sales."
series:
  name: "AI Agent Funding"
  order: 189
---

> :globe: [中文版](/posts/daily/2026-12-16-funding-clickhouse)

The announcement came on December 14 (US Pacific), so the Taipei-time daily had not covered it yet.

## Funding Details

| Item | Value |
|---|---|
| Company | ClickHouse (US, San Francisco) |
| Round | Series E |
| Amount | $500M |
| Lead | Growth Equity at Goldman Sachs Alternatives |
| Participants | New: Qube Research & Technologies, Archerman Capital. Existing: BDT & MSD Partners, Benchmark Capital Advisors, Bessemer Venture Partners, Coatue Management, Hanabi Capital, Index Ventures, J.P. Morgan Private Capital, Lightspeed Venture Partners, 20VC, T. Rowe Price Associates |
| Valuation | $25B ($15B at the $400M Series D in January 2026, about 1.7x) |
| Total raised | Not disclosed |
| Founded | Not disclosed in sources |
| Employees | Not disclosed in sources |

Also announced: Palo Alto Networks Chairman and CEO Nikesh Arora joined ClickHouse's board.

## What the Company Does

ClickHouse makes a real-time analytics database and data platform, and now positions itself as the data platform for AI.

Its lineup has grown from the analytics database to managed Postgres, observability and security, plus Langfuse, the open-source LLM observability platform (tracing, monitoring and evaluating agents) it acquired after the January Series D. The company says everything runs on one real-time engine that ingests billions of rows per second, stores petabytes, answers queries in milliseconds under heavy concurrency, and works with open formats such as Apache Iceberg.

On revenue and customers: in May the company told TechCrunch its annualized run rate was $250M with 4,000 customers; the December release says more than 5,000, including Tesla, Meta, Visa, Cisco, Ramp, Lovable and Sierra. All of these figures are company-reported.

## What the Round Signals

### What it means for the agent ecosystem

CEO Aaron Katz argues that one agent task can trigger hundreds of queries, and multiplied across millions of agents the cost gets out of hand, so the data layer must be cheaper and faster. The money goes to R&D and enterprise go-to-market, and to Managed Postgres, Observability, Langfuse and Security. That puts ClickHouse in two places at once: the database agents read and write, and the observability layer that watches the agents.

### What the investors are betting on

Goldman Sachs Alternatives' Mike Reilly says the data layer is becoming one of the biggest constraints on what enterprises can deploy, and customers keep consolidating workloads onto the platform. It is a late-stage growth thesis: an already-scaled infrastructure company becoming core data infrastructure for the agent era, and a step toward an IPO (TechCrunch's May story already framed an IPO path). New investor QRT is itself a heavy data user.

### Numbers worth watching

- Valuation $15B to $25B in under a year, about 1.7x, with the round size up from $400M to $500M.
- Annualized revenue was $250M in May; $25B is roughly 100x that figure (May number only, the latest revenue is undisclosed, so treat the multiple as indicative).
- Customers rose from 4,000 (May) to 5,000+ (December), about 1,000 added in roughly half a year.

## Watchlist Status

ClickHouse is not listed on its own, but its Langfuse unit is in section B6 (Agent observability / evaluation). Suggest adding ClickHouse to section D7 (Data analytics / BI), or C3 (vector databases) if tracking the agent data layer. Tracking focus: $500M Series E, $25B valuation, Langfuse integration.

## Takeaway

I used to file ClickHouse as an analytics database company. The pitch in this round is agent-driven query volume, which fits with buying Langfuse and building Managed Postgres: sell the database and also sell the view into what agents are doing. The surge in agent queries is still the company's argument, though; the release gives no verifiable share of agent workloads.

## References

- [ClickHouse announcement: ClickHouse raises $500 million Series E led by Goldman Sachs](https://clickhouse.com/blog/clickhouse-raises-500-million-series-e)
- [TechCrunch: ClickHouse raises $500M at $25B valuation from Goldman Sachs](https://techcrunch.com/2026/12/14/clickhouse-raises-500m-at-25b-valuation-from-goldman-sachs)
- [TechCrunch: ClickHouse triples annualized revenue to $250M, charting a path toward an IPO](https://techcrunch.com/2026/05/27/clickhouse-triples-annualized-revenue-to-250m-charting-a-path-toward-an-ipo/)
