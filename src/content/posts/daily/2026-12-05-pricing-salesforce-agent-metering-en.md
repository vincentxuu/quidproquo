---
title: "Pricing Watch | Salesforce Publishes AI Agent Pricing: Personal Agents Free, Enterprise Agents Metered Per Action"
date: 2026-12-05
category: daily
type: digest
lang: en
tags: [ai-agent, pricing, daily, salesforce]
description: "On Dec 2, Salesforce published official pricing for external AI agents (Claude, ChatGPT, Copilot) accessing its platform: personal agents stay free under existing plans, enterprise agents pay per action — $0.01 standard, $0.10 if the action triggers a Flow or Apex — and metering has not started yet."
tldr: "On Dec 2, Salesforce published pricing for external AI agents accessing its platform. Personal agents (Claude, ChatGPT, Copilot acting as a user) stay free under existing plans. Enterprise agents (acting autonomously for the org) pay in Flex Credits: $0.01 for a standard action, $0.10 for an action that triggers a Flow or Apex. Metering has not started; Salesforce will give 30 days' written notice before it does."
series:
  name: "AI Pricing Watch"
  order: 49
---

> :globe: [中文版](/posts/daily/2026-12-05-pricing-salesforce-agent-metering)

## Summary

On December 2, 2026, Salesforce published official pricing and tiering for external AI agents — Claude, ChatGPT, Microsoft Copilot, and others — accessing its platform. The announcement fills in a rate card that had sat at "TBA" since September: personal agents, which sign in as a specific user and can only do what that user can do, stay free under existing plans. Enterprise agents, which run autonomously on behalf of an org rather than any one person, now pay in Flex Credits — $0.01 for a standard single-object action, $0.10 for an action that triggers a Flow or Apex. Set against the wider enterprise software market, Salesforce is the first major vendor to put a public dollar figure on external agent access: SAP blocks third-party agents outright, ServiceNow already meters but hasn't published a rate, and Salesforce just turned the industry's vaguest line item into a number customers can actually budget against.

## Before / After

| Item | Before (direction set 2026-09-17, rate TBA) | After (actual rate published 2026-12-02) | Change | Effective |
|---|---|---|---|---|
| Personal agents (sign in as a user) | Direction undecided; expected to bill as a Headless Platform Interaction | Free under existing plans; each user gets a monthly allowance (see cost section below), with Flex Credits or a plan upgrade covering overage | From "possibly billed, TBA" to a free allowance | GA 2026-12-08 |
| Enterprise agents (run autonomously, not tied to a user) | Rate TBA | Standard action: 2 Flex Credits ($0.01); advanced action: 20 Flex Credits ($0.10) | From TBA to a published dollar rate | GA targeted February 2027 (not metered yet) |
| Traditional (non-agentic) API integrations | Existing API limits and pricing | Unchanged | No change | Already in effect |
| Discover/Describe exploration calls | (First defined in this announcement) | Always free, within fair-use limits | New clarification | Effective 2026-12-08 |

Monthly free agent-action allowances per user, pooled across the org and reset monthly: 200 for Starter/Pro Suite, 500 for Enterprise/Unlimited, 5,000 for Core/Advanced, 12,500 for Max/Agentforce 1. Salesforce says the typical user among its top 1,000 MCP beta customers takes fewer than 200 agent actions a month — the allowances are built with headroom above real usage.

```diagram
title: Salesforce external agent pricing announcement timeline
desc: On 2026-12-02 Salesforce set personal agents free and enterprise agents metered per action. Personal agents go GA on 12/8; enterprise agents are targeted for GA in February 2027, when metering could start after 30 days' written notice.
caption: Uses 2026-12-02 as x=64, about 7.15px per day (x = 64 + days x 7.15); 2026-12-08 is day 6, mid-February 2027 (estimated) is day 75.
---
<svg viewBox="0 0 680 300">
  <line class="dg-axis" x1="40" y1="124" x2="640" y2="124"/>
  <text class="dg-small" x="644" y="124" dominant-baseline="central">Time</text>

  <rect class="dg-band dg-band--warn" x="107" y="236" width="493" height="24"/>
  <text class="dg-small dg-text--warn" x="353" y="248" text-anchor="middle" dominant-baseline="central">Enterprise agents: not metered yet — 30 days' notice before billing starts</text>

  <g>
    <line class="dg-rule" x1="64" y1="130" x2="64" y2="172"/>
    <circle class="dg-dot" cx="64" cy="124" r="4"/>
    <text class="dg-label" x="64" y="186" text-anchor="middle" dominant-baseline="central">12/2 Pricing set</text>
    <text class="dg-sub" x="64" y="208" text-anchor="middle" dominant-baseline="central">Agent tiers defined</text>
  </g>
  <g>
    <line class="dg-rule" x1="107" y1="76" x2="107" y2="118"/>
    <circle class="dg-dot dg-dot--accent" cx="107" cy="124" r="6"/>
    <text class="dg-label dg-text--accent" x="107" y="40" text-anchor="middle" dominant-baseline="central">12/8 Personal GA</text>
    <text class="dg-sub" x="107" y="62" text-anchor="middle" dominant-baseline="central">Registration opens</text>
  </g>
  <g>
    <line class="dg-rule" x1="600" y1="130" x2="600" y2="172"/>
    <circle class="dg-dot dg-dot--accent" cx="600" cy="124" r="6"/>
    <text class="dg-label dg-text--accent" x="600" y="186" text-anchor="middle" dominant-baseline="central">2027/2 Enterprise GA</text>
    <text class="dg-sub" x="600" y="208" text-anchor="middle" dominant-baseline="central">Metering may start</text>
  </g>
</svg>
```

## Cost Math

There's no existing $/token rate to compare here. The real number to run is the 10x gap between whether the same batch of automated work triggers an existing process or not.

**Scenario**: an enterprise agent autonomously updates 1 million support-case statuses a month. In Scenario A, each update touches a single field and triggers no automation. In Scenario B, the same updates fire an existing record-triggered Flow — common on core objects like Case or Opportunity at any org that has run Salesforce for years.

| | Scenario A: standard action (no Flow/Apex) | Scenario B: advanced action (triggers Flow/Apex) | Difference |
|---|---|---|---|
| Price per action | $0.01 | $0.10 | 10x |
| 1M actions/month | $10,000 | $100,000 | $90,000 more |

The point isn't that Salesforce started charging — enterprise agents aren't metered yet. What's worth doing now is auditing which Flows or Apex triggers sit on the objects this agent will touch, because the 10x swing in the bill comes down to whether that object has automation attached, not which LLM powers the agent.

## Impact on Developers and Enterprises

### Who benefits most

Personal-agent users benefit the most clearly: anyone using Claude, ChatGPT, or Copilot to look up records or update a handful of Cases and Opportunities gets official confirmation that this costs nothing extra. The allowances are also built with real headroom — beta data shows typical users take under 200 actions a month, and even the Starter/Pro Suite tier includes exactly that. Building and testing in sandboxes, scratch orgs, and Developer Edition stays free too, so testing an agent workflow repeatedly won't rack up charges.

### Competitive landscape

Major enterprise software platforms currently split into three positions on external AI agent access, checked as of 2026-12-04:

| Vendor | Position | Rate published? |
|---|---|---|
| Salesforce | Personal agents free, enterprise agents metered per action | Yes: $0.01 standard / $0.10 advanced per action |
| ServiceNow | Action Fabric metering layer already live, bills per operation | No (only confirms "per operation" as the model) |
| Workday | Moving toward Flex Credits metering; CEO has said billing has commercial upside | Reports disagree on the unit economics; unconfirmed |
| SAP | Blocks third-party agents technically, requires SAP's own Agent Gateway/A2A | N/A (doesn't offer paid third-party access at all) |

Salesforce is currently the only vendor with a published dollar rate teams can actually run numbers against. For anyone evaluating whether to let an agent run production workflows autonomously, that's a real advantage — at least on the Salesforce side, the cost is knowable in advance instead of showing up on an invoice.

### Action items

- Light personal-agent users (looking up records, updating a few Cases with Claude): this announcement doesn't affect you. Your allowance sits well above typical usage.
- Teams planning an enterprise agent — one that runs autonomously and isn't tied to a user — for after the February 2027 GA: audit which objects the agent will touch now, and check for record-triggered Flows or Apex triggers on them. Whether an action fires automation decides your bill before your choice of LLM does.
- Long-time Salesforce customers with years of automation on core objects: right now, before February 2027 GA, is a free planning window. Run that audit before the bill arrives, not after.

## Timing Notes

:warning: Enterprise agent metering has not started. Salesforce has committed to at least 30 days' written notice before billing begins. Confirmed dates so far: **2026-12-08** — personal agents and agent registration go GA (existing personal agents must register by 2027-03-08); **2026-12-14** — Salesforce in Claude targeted for GA; **2027-01-21** — Premium Agentic Security targeted for GA; **February 2027** — enterprise and partner agents targeted for GA, when metering could begin (still subject to a separate 30-day notice).

## Today's Takeaway

The interesting part of this announcement isn't the price itself — it's that Salesforce deliberately split "agent action" and "traditional API call" into two separate billing models. The same read or write on the same org's data can cost differently depending on whether a person calls the API directly or an agent does it on their behalf, and the deciding factor isn't who's calling — it's whether the call triggers automation. Set against ServiceNow's wait-and-meter approach and SAP's outright technical block on third-party agents, a few enterprise software giants are giving three different answers to one question: is agent access a new billable line item at all? That split says more about how undecided the "agent economy's" pricing logic still is than any single vendor's rate card does — each one is betting on a different business model.

## References

- [How Agents Will Work with Salesforce, and What It Will Cost | Salesforce (official announcement, 12/2)](https://www.salesforce.com/news/stories/agents-pricing-packaging-update/)
- [Salesforce Agent Pricing Meters Outside AI | Futurum Group (analyst take, 12/4)](https://futurumgroup.com/insights/salesforce-agent-pricing-meters-outside-ai/)
- [Salesforce Finally Confirms New Agent and MCP Pricing | Salesforce Ben (cross-check source)](https://www.salesforceben.com/salesforce-finally-confirms-new-agent-and-mcp-pricing)
- [ServiceNow, SAP, and Workday Are Making Three Different Bets on Whether to Charge AI Agents | AI SaaS Radar (competitive landscape)](https://aisaasradar.com/article/servicenow-sap-workday-agent-fees)
