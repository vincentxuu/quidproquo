---
title: "AI Daily — 2026-12-17"
date: 2026-12-17
category: daily
tags: [ai-agent, daily]
type: digest
lang: en
description: "The bottleneck for agents is moving from 'can it do it' to 'who checks it': Anthropic runs about 8x more internal agents than employees, Google and OpenAI put agents on consumer desktops, and Taiwan wrote human sign-off into workplace guidance"
tldr: "Anthropic's internal platform runs about 43,000 concurrent agents against roughly 5,300 employees; Google's new Gemini agent and OpenAI's Skydive bring computer and phone operation to ordinary users; Gemini Decision 2 and Nemotron 3.5 Decision 8B make agent checkpoints cheaper; the Okta MCP server flaw shows logs are untrusted input; Taiwan requires a human final decision for hiring, evaluation and dismissal."
draft: false
series:
  name: "AI Daily"
  order: 124
---

> :globe: [中文版](/posts/daily/2026-12-17-ai-agent-daily)

## Verdict

**Agents are multiplying in number and speed, so the scarce resource is now cheap, auditable checkpoints. Teams should first add human confirmation and permission boundaries, not another stronger model.**

## Quick takes

- **[Anthropic's internal agent scale](https://www.anthropic.com/institute/scaling-agents)** (Anthropic): about 43,000 agents ran concurrently on its most-used internal platform in October 2026, versus about 5,300 employees. Checkpoint design has to scale with that.
- **[OpenAI Skydive](https://openai.com/index/meet-skydive)** (OpenAI): real-time computer operation in the ChatGPT macOS app; OpenAI says response time is 17x faster than existing computer use on the Default tier. Pro users in the EEA, UK and Switzerland are not covered yet.
- **[Google's new Gemini agent](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)** (Google): launching in the US, Canada, Australia and South Korea; signs in, monitors prices, checks out and phones businesses on your behalf.
- **[Taiwan workplace AI guidance](https://www.cio.com.tw/124791/)** (CIO Taiwan): a person makes the final call on hiring, evaluation, promotion and dismissal, which affects any HR-type agent bought in Taiwan.

## Deep dive: when agents multiply, checking is the scarce resource

I think today's items form one line: execution got cheap, so "who confirms what" became the new cost center. The framework is transaction cost.

First, scale. Anthropic's report says its most-used internal agent platform ran about 43,000 agents at once, up from about 30,000 in August, against about 5,300 employees. Roughly three-quarters of agents work in teams of 10 or more, and over 99% of public-channel messages in October were to or from an agent. The same report gives a counterexample: one team requested permission 61,435 times in a single day and brought on 11 more agents just to process paperwork. Coordination has its own cost and can inflate itself.

Second, agents reach consumers. Skydive lets ChatGPT operate a Mac by voice or text in real time; OpenAI's own OSWorld 2.1 test shows about 2 minutes per task versus 11 before, with similar accuracy. Google's Gemini agent adds sign-in, checkout and phone calls. Both keep a human in the loop: Skydive can be stopped at any moment, and Gemini asks for a voice or one-tap confirmation before sending messages or buying. Checkpointing moves from a developer's design choice to a small action every user performs daily.

Third, checkpoints themselves are being engineered. Today's two model cards ([Gemini Decision 2](/posts/daily/2026-12-17-model-google-gemini-decision-2-en) and [Nemotron 3.5 Decision 8B](/posts/daily/2026-12-17-model-nvidia-nemotron-3-5-decision-8b-en)) are decision models that return only option probabilities at millisecond latency, cutting the unit cost of "should this action proceed". But the [Okta MCP server incident](/posts/daily/2026-12-17-security-okta-mcp-server-system-log-prompt-injection-en) is a reminder that if confirmation depends on client support (elicitation), a fallback path can mean no checkpoint at all.

For builders: when buying or building an agent, ask where confirmation happens, who signs off, and what happens when the client does not support it. Taiwan's guidance already turns this into a requirement, so HR and customer-service agent vendors will soon be asked.

## Developments

### Vendors

- **[Anthropic](https://www.anthropic.com/institute/scaling-agents)** (Anthropic): the report introduces a "team scaling factor": in AI R&D, engineering, math and science tests, larger agent teams reach a given level many times faster for a little more compute, though smaller teams can eventually match them. In a drug-development simulation, 100 agents matched the antibody design quality of 10 in about half the time.
  - **Why it matters**: these are Anthropic's internal tests without external replication; the usable lesson is to measure speed before assuming a larger team improves quality.
- **[OpenAI Skydive](https://openai.com/index/meet-skydive)** (OpenAI): allowances are about 5 hours/week on Pro 100, 25 hours on Pro 500 Default and 2.7 hours on Fastest, shared with ChatGPT and Codex limits.
  - **Why it matters**: quotas in hours show that real-time computer operation is still cost-limited.
- **[Google Gemini agent](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)** (Google): background web work runs in hardware-isolated virtual machines on Google Cloud's Agent Compute Engine; the new agentic Gemini Live capabilities are free and global across 70+ languages.

### Models

- **[Gemini Decision 2 and Nemotron 3.5 Decision 8B](/posts/daily/2026-12-17-model-google-gemini-decision-2-en)** (model cards): one hosted, one open-weight decision model; see the two cards.

### Security

- **[Okta MCP server CVE-2026-135413](/posts/daily/2026-12-17-security-okta-mcp-server-system-log-prompt-injection-en)** (security alert): System Log fields reach the LLM verbatim; upgrade to 1.1.9 and confirm your client supports elicitation.

### Regulation

- **[Guidelines on employers' use of AI and labor rights](https://www.cio.com.tw/124791/)** (CIO Taiwan): issued December 15 by Taiwan's Ministry of Digital Affairs and Ministry of Labor. Five principles: transparency, privacy, human decision and oversight, labor-management dialogue, employment rights. For hiring, evaluation, promotion and dismissal, a person makes the final call and the employer is responsible. The report says it adds no new legal obligations; the ministry aims to finish a first review of regulations by the end of June 2027.
  - **Why it matters**: it is the first cross-agency domain rule under the AI Basic Act's risk classification framework, and it includes vendor responsibility.

## Key numbers

| Item | Number | Source |
|------|--------|--------|
| Concurrent internal agents at Anthropic | about 43,000 (about 5,300 employees) | [Anthropic](https://www.anthropic.com/institute/scaling-agents) |
| Share of agent output that is week-long work (Mar to Oct) | 4% to about 70% | [Anthropic](https://www.anthropic.com/institute/scaling-agents) |
| Skydive time per task (OSWorld 2.1) | about 2 min vs 11 min before | [OpenAI](https://openai.com/index/meet-skydive) |
| Gemini Decision 2 Decision Index | 79 (previous 66) | [Model card](/posts/daily/2026-12-17-model-google-gemini-decision-2-en) |

## Today's digests

- [AI Agent Arxiv Digest — 2026-12-17](/posts/daily/2026-12-17-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-17](/posts/daily/2026-12-17-ai-agent-github-digest-en)
- [Model card: Gemini Decision 2](/posts/daily/2026-12-17-model-google-gemini-decision-2-en)
- [Model card: Nemotron 3.5 Decision 8B](/posts/daily/2026-12-17-model-nvidia-nemotron-3-5-decision-8b-en)
- [Security alert: Okta MCP server CVE-2026-135413](/posts/daily/2026-12-17-security-okta-mcp-server-system-log-prompt-injection-en)

## Technical progress

Today's [Arxiv Digest](/posts/daily/2026-12-17-ai-agent-arxiv-digest-en) has three papers pointing at the same gap: information in agent systems is flattened by the protocol. Multi-agent discussion repeats shared facts and drowns unique ones, memory forces a single answer when evidence is insufficient, and trace redaction erases debugging clues. All three are self-reported preprints awaiting external replication; they echo Anthropic's coordination-cost observation but are a different level of evidence.

## What to watch

- First user feedback on Skydive and the Gemini agent: misoperations, permission-prompt fatigue, real quota consumption.
- Whether Artificial Analysis independently confirms Gemini Decision 2's 79; community post-training results for Nemotron.
- Whether other priority ministries in Taiwan follow with domain guidance, and the detail of vendor-responsibility clauses.

## Takeaway

I assumed agent risk mostly came from model mistakes. Anthropic's 61,435 permission requests in a day corrected that: over-coordination between agents is itself a failure mode, and too much checking fails just like too little. Teams should measure confirmation frequency, not only whether confirmation exists.

## References

- [Evidence from scaling agents at Anthropic (Anthropic)](https://www.anthropic.com/institute/scaling-agents)
- [Meet Skydive (OpenAI)](https://openai.com/index/meet-skydive)
- [Meet the new Gemini agent (Google)](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)
- [Taiwan MODA and MOL workplace AI guidance (CIO Taiwan)](https://www.cio.com.tw/124791/)
- [Model card: Gemini Decision 2](/posts/daily/2026-12-17-model-google-gemini-decision-2-en)
- [Model card: Nemotron 3.5 Decision 8B](/posts/daily/2026-12-17-model-nvidia-nemotron-3-5-decision-8b-en)
- [Security alert: Okta MCP server CVE-2026-135413](/posts/daily/2026-12-17-security-okta-mcp-server-system-log-prompt-injection-en)
- [AI Agent Arxiv Digest — 2026-12-17](/posts/daily/2026-12-17-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-17](/posts/daily/2026-12-17-ai-agent-github-digest-en)
