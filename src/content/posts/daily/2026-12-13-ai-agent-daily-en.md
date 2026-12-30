---
title: "AI Daily — 2026-12-13"
date: 2026-12-13
type: digest
category: daily
tags: [ai-agent, daily]
lang: en
description: "Platforms hold the agent's entry point and enterprises hold the ability to undo its mistakes: Meta restricts third-party agents on WhatsApp, and an EY survey finds 41% of firms let agents approve major decisions while only 6% can trace and reverse errors"
tldr: "Meta restricts third-party personal agents on WhatsApp from 12/14, with Europe, Brazil and Turkey exempt after regulators acted, and Brazil's CADE opened formal proceedings on 12/11; an EY survey of 1,754 senior leaders finds 41% let agents approve major decisions and only 6% have a full monitor-and-reverse control chain; GitHub's trending list points to skills, offline frameworks and sourced knowledge graphs."
draft: false
series:
  name: "AI 日報"
  order: 120
---

> :globe: [中文版](/posts/daily/2026-12-13-ai-agent-daily)

> Note: the Arxiv Digest and the signals file were not yet available when this issue was assembled. It uses the GitHub Digest plus same-day sources I read directly, and does not cover paper trends.

## One-line take

**An agent has to clear two gates to make money: the platform must let it in, and the enterprise must trust it to decide. Today's Meta and EY data show that neither gate is in the agent builder's hands.**

## At a glance

- **[Meta restricts third-party agents on WhatsApp](https://techcrunch.com/2026/12/10/ai-agent-instinct-rolls-out-its-own-app-ahead-of-whatsapp-removal/)** (TechCrunch): Instinct's agent leaves WhatsApp on 12/14, except in Europe, Brazil and Turkey. Teams that rely on one messaging platform as their entry point need a second channel now.
- **[Brazil's CADE opens a case against Meta](https://www.migalhas.com.br/quentes/470424/cade-abre-processo-contra-meta-por-restringir-acesso-de-ias-ao-whatsapp)** (Migalhas): formal proceedings began 12/11, with CADE saying Meta's new fees for AI providers may exclude rivals as the original ban did. Competition law is what keeps the door open for agents here.
- **[EY survey: agent authority outruns oversight](https://fortune.com/2026/12/11/ai-agents-ey-survey-near-misses-controls/)** (Fortune): 41% let agents approve major decisions and only 6% can monitor and reverse errors; firms with a full control chain report savings 64% of the time versus 39% (EY notes correlation, not causation).
- **[GitHub trending](/posts/daily/2026-12-13-ai-agent-github-digest-en)** (on-site): khazix-skills, PraisonAI and Helix Foundry, plus LangGraph 1.3.3 and CrewAI 1.15.52 on the same day.

## Deep dive: entry points and the power to undo are two complementary assets agents do not own

I think two seemingly unrelated stories connect through complementary assets: an agent creates value only through two things it does not control, the channel where users are and the mechanism for reversing its mistakes.

On the channel: TechCrunch reports that WhatsApp restricts personal agents from 12/14, with Instinct and Twin both told to leave (Twin's CEO says Meta gave it 30 days across most of the world; this is self-reported). Meanwhile Meta's own Muse is live in the EU, Brazil, Australia, South Korea, Taiwan and several Gulf states, and Sensor Tower estimates more than 35 million downloads and 6.9 million daily users. Brazil's CADE spells out the mechanism: WhatsApp's reach makes it a strategic channel, restrictions raise rivals' acquisition costs, and after Meta was ordered to suspend its restrictions it introduced fees aimed at AI providers that CADE considers equivalent in effect, so it issued an infringement notice. The platform owns the channel and also builds its own agent, which is textbook vertical integration of a complementary asset.

On the power to undo: EY and Oxford Economics surveyed 1,754 senior leaders at organizations with at least $250 million in revenue or budget. 99% had at least one agent issue or near miss requiring intervention in the past 12 months, and 53% reported issues with potential data, privacy or IP consequences. 41% let agents approve material decisions, yet only 6% have a chain of control that can monitor, detect runaway behavior and recover. The survey did not measure severity, and the 99% includes errors caught before any effect.

Together: an agent's value is not set by the model alone. It reaches users through a channel and is authorized through a control chain, and today both belong to someone else. For builders in Taiwan, Taiwan is on Muse's launch list but not among the WhatsApp exemptions Instinct names (Europe, Brazil, Turkey). Per the article, that suggests no visible regulatory protection there, so assume platform terms will change and support at least an app plus one other messaging channel. If you sell to enterprises, make "how do we undo a bad action" a product feature rather than something the customer bolts on.

## Today's news

### Vendors

- **[Meta Muse](https://techcrunch.com/2026/12/10/ai-agent-instinct-rolls-out-its-own-app-ahead-of-whatsapp-removal/)** (TechCrunch): live in the EU, Brazil, Australia, South Korea, Taiwan and six Gulf states; Sensor Tower puts it above 35 million downloads and 6.9 million daily users, with growth slowing in mature markets such as North America.
  - **Why it matters**: the platform's own agent competes with third parties for the same entry point; the figures are third-party estimates, not Meta's.
- **Instinct and Twin**: Instinct is adding an Android app, an iOS beta and US RCS while staying on Telegram and Signal; Twin has raised over $9 million. ([TechCrunch](https://techcrunch.com/2026/12/10/ai-agent-instinct-rolls-out-its-own-app-ahead-of-whatsapp-removal/))

### Tools and ecosystem

- **GitHub trending**: khazix-skills packages seven skills as a cross-agent plugin, PraisonAI is a fully offline framework, and Helix Foundry builds a source-traceable knowledge graph from company data; see the [GitHub Digest](/posts/daily/2026-12-13-ai-agent-github-digest-en).
- **LangGraph 1.3.3**: deprecates v3 event streaming (deprecation, not removal); list your call sites first. Details in the GitHub Digest.
- **CrewAI 1.15.52**: conversational agents leave experimental status; see [yesterday's framework note](/posts/daily/2026-12-12-framework-crewai-1.15.52-en).

### Regulation and governance

- **[Brazil's CADE opens a case against Meta](https://www.migalhas.com.br/quentes/470424/cade-abre-processo-contra-meta-por-restringir-acesso-de-ias-ao-whatsapp)** (Migalhas): the probe stems from December 2025 complaints by Luzia and Zapia; Meta has 30 days to respond and must keep restrictions suspended meanwhile. The report adds that authorities in the EU, Italy, Turkey and the UK are also reviewing Meta, and the European Commission adopted interim measures in June 2026.
  - **Why it matters**: where agents keep their entry point today, it is thanks to national competition authorities, not agent-specific law.

### Regional

- **Brazil: CADE case against Meta**: see above.
- Other regions: today's single-day sweep covered Taiwan, South Asia, Brazil and Europe only. India's RBI RAAI guidance was already in yesterday's issue; for Japan, South Korea, Southeast Asia, the Middle East, Africa and Oceania I found no new event with a checkable primary source. That reflects a limited search, not an absence of events.

### Business and surveys

- **[EY survey](https://fortune.com/2026/12/11/ai-agents-ey-survey-near-misses-controls/)** (Fortune): see the deep dive; respondents are organizations with at least $250 million in revenue or budget, so it does not represent small and mid-sized firms in Taiwan.
  - **Why it matters**: a procurement questionnaire can add one question: can agent errors be traced and reversed?

## Key numbers

| Item | Figure | Source |
|------|--------|--------|
| Firms letting agents approve major decisions | 41% (only 6% have a full control chain) | [Fortune/EY](https://fortune.com/2026/12/11/ai-agents-ey-survey-near-misses-controls/) |
| Reported savings, with vs. without control chain | 64% vs. 39% (correlation, not causation) | [Fortune/EY](https://fortune.com/2026/12/11/ai-agents-ey-survey-near-misses-controls/) |
| Meta Muse downloads and daily users | 35M+ and 6.9M (Sensor Tower estimate) | [TechCrunch](https://techcrunch.com/2026/12/10/ai-agent-instinct-rolls-out-its-own-app-ahead-of-whatsapp-removal/) |
| khazix-skills stars | 23,651 (+321 in a day) | [On-site GitHub Digest](/posts/daily/2026-12-13-ai-agent-github-digest-en) |

## Today's digests

- [AI Agent GitHub Digest — 2026-12-13](/posts/daily/2026-12-13-ai-agent-github-digest-en)

## Watch tomorrow

- Which agents actually leave WhatsApp after the 12/14 restriction takes effect, and whether the exemption list grows.
- Meta's response to CADE and any change to its fee policy; the next step in the UK CMA investigation.
- If the Arxiv Digest and signals arrive later, this issue will be reassembled.

## Takeaway

I used to think agent competition was about models and frameworks. Today shows that most teams are stuck outside the model: the platform decides the entry point and the control chain decides the authorization. For teams in Taiwan, the next thing to build is not a stronger model but a second user channel and an undo process you can explain to customers.

## References

- [AI agent Instinct rolls out its own app ahead of WhatsApp removal — TechCrunch](https://techcrunch.com/2026/12/10/ai-agent-instinct-rolls-out-its-own-app-ahead-of-whatsapp-removal/)
- [Cade abre processo contra Meta por restringir acesso de IA ao WhatsApp — Migalhas](https://www.migalhas.com.br/quentes/470424/cade-abre-processo-contra-meta-por-restringir-acesso-de-ias-ao-whatsapp)
- [41% of companies let AI agents approve major decisions — Fortune](https://fortune.com/2026/12/11/ai-agents-ey-survey-near-misses-controls/)
- [AI Agent GitHub Digest 2026-12-13](/posts/daily/2026-12-13-ai-agent-github-digest-en)
- [GitHub Release: LangGraph 1.3.3](https://github.com/langchain-ai/langgraph/releases/tag/1.3.3)
- [GitHub Release: CrewAI 1.15.52](https://github.com/crewAIInc/crewAI/releases/tag/1.15.52)
