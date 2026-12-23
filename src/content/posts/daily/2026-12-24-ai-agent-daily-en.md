---
title: "AI Daily — 2026-12-24"
date: 2026-12-24
category: daily
tags: [ai-agent, daily]
lang: en
description: "The cost of supervising agents showed up today in research, product, security and M&A at once; teams in Taiwan should treat oversight and approval as a procurement question, not an afterthought"
tldr: "METR and Google DeepMind both published assessments of agent oversight on the same day; Irregular raised $200M at a $1.5B valuation and Palo Alto Networks is acquiring Terra Security; Elastic patched a prompt injection in Kibana Agent Builder; Claude Opus 5.6 entered the Terminal-Bench 4.1 top three, though leaderboards disagree on order; Taiwan's digital ministry launched an insurance LLM project"
draft: false
type: digest
series:
  name: "AI Daily"
  order: 131
---

> :globe: [中文版](/posts/daily/2026-12-24-ai-agent-daily)

## One-Line Take

**The biggest signal today is not a stronger model but a price on supervising agents: research groups, large vendors, security companies and investors are all paying for oversight and isolation. Teams in Taiwan should ask about oversight and approval enforcement when buying an agent product, not after launch.**

## Quick Hits

- **[METR assesses Anthropic's agent control systems](https://metr.org/blog/2026-12-22-anthropic-control-assessment/)** (METR): researchers embedded at Anthropic checked whether internal agents could cause serious harm under monitoring without being stopped; the report says isolation between agents in an ensemble is limited. If you build multi-agent flows, include "agents relaying each other's messages" in your threat model.
- **[Google DeepMind's real-time security oversight agent](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/)** (Google): checks actions before they run; in a Gray Swan test on Gemini 3.8 Flash, successful prompt injections fell to about a third, and about 99% of actions in Google's internal workflows were not interrupted. Company-reported numbers.
- **[Terminal-Bench 4.1: Claude 5.6 enters the top three](/posts/daily/2026-12-24-benchmark-terminal-bench-claude-5-6-en)** (our benchmark tracker): Opus 5.6 ranks #2 at 70.3%, but four evaluators order the models differently; compare on your own tasks.
- **[PentestCode hijacks five download sites](/posts/daily/2026-12-24-security-pentestcode-download-sites-hijack-en)** (our security alert): an open-source AI pentest agent was used to automate intrusions; Windows users who downloaded from these sites between December 20 and 22 should delete the files.

## Deep Dive: The Transaction Cost of Supervising Agents Is Becoming a Business

I think today's scattered stories describe one economic problem: the real cost of handing work to an agent is not the model call but confirming it did nothing it should not have. That is the monitoring cost in transaction-cost economics. (Framework: transaction costs)

Start with research. [METR's assessment](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) asks directly whether an agent can still cause serious harm under monitoring and control. The same day, [Google DeepMind's oversight agent](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/) showed a cheap approach: check before the action runs and let most normal actions through. Today's [Arxiv Digest](/posts/daily/2026-12-24-ai-agent-arxiv-digest-en) adds a warning: the paper reports that turning a single Claude Sonnet 4 agent into a chained team raised indirect prompt-injection success from 36% to 73%, because relayed messages were treated as coworker requests. The more complex the team, the higher the monitoring cost.

Now follow the money. According to GovInfoSecurity, [Irregular raised $200M at a $1.5B valuation](https://www.govinfosecurity.com/irregular-gets-200m-at-15b-valuation-to-control-ai-agents-a-33793) to build agent control and isolation infrastructure. [Palo Alto Networks announced it will acquire Terra Security](https://techcrunch.com/2026/12/23/palo-alto-networks-to-acquire-terra-security-to-tackle-ai-security-threats/), at a price Calcalist reported as $550M; the company has not disclosed it. Meanwhile [Elastic patched a prompt injection in Kibana Agent Builder](https://discuss.elastic.co/t/kibana-9-5-9-security-update-esa-2026-v2cv-xwfv/392680) that can fire with zero interaction when Alert analysis is enabled. Attack and defense are both being automated, so oversight is no longer optional.

For teams in Taiwan: I think procurement should include fixed questions on who supervises, where approval is enforced, and whether logs can reconstruct an incident. [Pydantic AI v2.84.0](/posts/daily/2026-12-24-framework-pydantic-ai-v2.84.0-en) lets capabilities be lowered in authority and refuses withdrawn tools, which is one example of putting such controls in code; customers in regulated industries such as finance will likely ask for the same level of evidence.

## Today's News

### Vendors

- **[Anthropic OSS Scanner early results](https://www.anthropic.com/research/oss-scanner-dec-2026)** (Anthropic): from April to October it shared 1,338 human-verified vulnerabilities, at least 496 (about 37%) now patched; Claude-written patches introduced no new problems 85% of the time versus 62% for maintainer-written ones. Company-reported.
  - **Why it matters**: for open-source maintainers the bottleneck is fixing, not finding; patches written by agents still need a human review.
- **[Claude can save logins for cloud browser tasks](https://claude.com/changelog/saved-logins-for-browser-tasks)** (Claude changelog): password fields are hidden from the model, locked by passkey by default with approval on each login; set to Always allow, Anthropic holds the decryption key. Beta, US Pro/Max/Ultra first; we could not independently verify the listed date.
  - **Why it matters**: "Always allow" buys convenience and also key custody, so enterprise accounts should check with security first.
- **[Claude projects can message each other](https://claude.com/changelog/projects-can-message-each-other)** (Claude changelog): beta; the first cross-project message needs authorization, with Allow once or Always allow, and it can be turned off in project settings. Date likewise unverified.
- **[Mistral Discovery](https://mistral.ai/news/mistral-discovery/)** (Mistral): a new science team focused on physics, chemistry and mathematics, promising to release methods, datasets and thinking traces, with partners including CNRS, INRIA and CERN.

### Models and Infrastructure

- **[NVIDIA Nemotron-Labs Dory 2.0 4B](/posts/daily/2026-12-24-model-nvidia-nemotron-labs-dory-2-0-4b-en)** (our model card): one set of weights runs 1 to 4 loops at inference; NVIDIA's own tests show 94.6 on AIME25 and 65.5 on SWE-bench Verified at four loops.
- **[Terminal-Bench 4.1 shift](/posts/daily/2026-12-24-benchmark-terminal-bench-claude-5-6-en)** (our benchmark tracker): see Quick Hits.

### Pricing and API Lifecycle

- **[Fireworks Flex and Spot inference reach GA](https://fireworks.ai/blog/flex-spot-generally-available)** (Fireworks): most supported models cost 50% less than Standard; cached input is free on DeepSeek V4.1 Flash 1214 Flex, suited to background agents and retryable evals.
  - **Why it matters**: agent tasks that do not need instant replies can cut cost by moving to Flex, at the price of retries after interruption.

### Security

- **[PentestCode hijacks five download sites](/posts/daily/2026-12-24-security-pentestcode-download-sites-hijack-en)** (our security alert): Censys rebuilt the full agent log from an open directory the operator forgot to close; see Quick Hits.
- **[Kibana 9.5.9: Agent Builder prompt injection (CVE-2026-156665)](https://discuss.elastic.co/t/kibana-9-5-9-security-update-esa-2026-v2cv-xwfv/392680)** (Elastic): affects 9.5.0 to 9.5.8, CVSS 7.4; an attacker can use retrieved data to make the agent read and write data with the user's permissions. Upgrade to 9.5.9.

### Regions

- **Taiwan**: at the launch of the Taiwan insurance LLM project, [the Ministry of Digital Affairs said](https://news.nextapple.com/aitech/20261223/6E1419F670FA9014BA8AFB5781857C5C) it is working with the Financial Supervisory Commission on sovereign financial models and has put more than 200 global models through evaluation, including financial-licence exam questions; when finance AI opens to the public, and whether it will be paid, is undecided.
  - **Why it matters**: Taiwan's financial sector wants models that know local rules, and the regulator supplies the test set, so later procurement may cite these results directly.
- **China / Hong Kong**: [ModelBest released MiniCPM-o 5.5](https://t.cj.sina.com.cn/articles/view/1750070171/684ff39b02001jgss) (36Kr via Sina): a 35B-parameter MoE with about 3B active, bringing thinking and tool calls into full-duplex interaction; it runs locally in real time on an iPad with an M4 chip, the on-device prototype lacks full tool calling, and open-sourcing is promised. In Hong Kong, the [Department of Justice renamed its inter-departmental group the "AI Law & Governance" working group](https://www.news.gov.hk/eng/2026/12/20261223/20261223_152655_539.html) and set up a task force on minors' use of social media, including their interaction with AI; no legislative timetable.
- **Southeast Asia**: [WIZ.AI launched the voice model Unison](https://www.malaymail.com/news/money/mediaoutreach/2026/12/23/wizai-launches-unison-an-end-to-end-real-time-voice-model-for-regulated-industries/509574), which can run on a customer's own servers or local data centre, piloting first in the Philippines in Filipino, Taglish and English with wider availability in early 2027; the 76.0% τ-Voice 2.0 completion rate is self-reported in a press release.
- **Middle East**: Israel's Terra Security is being acquired (see below); separately, per the FT, [Abu Dhabi's Open Innovation AI is weighing an equity sale at about a $3bn valuation](https://www.ft.com/content/b83667a6-6b94-46cc-86fc-3d5618a74d99), with no official announcement.
- Japan, Korea, India, Africa, Latin America, Oceania: searches found only aggregator summaries or announcements of future events, with no qualifying primary-source event, so none are included.

### Business and Funding

- **[Palo Alto Networks to acquire Terra Security](https://techcrunch.com/2026/12/23/palo-alto-networks-to-acquire-terra-security-to-tackle-ai-security-threats/)** (TechCrunch): an Israeli startup that finds vulnerabilities with AI agents plus human-simulated attacks; no official price, TechCrunch cites Calcalist at $550M.
- **[Irregular raises $200M](https://www.govinfosecurity.com/irregular-gets-200m-at-15b-valuation-to-control-ai-agents-a-33793)** (GovInfoSecurity): $1.5B valuation, to expand work with AI labs and build agent control and isolation infrastructure; no official announcement seen.

### Technical Progress

Today's [Arxiv Digest](/posts/daily/2026-12-24-ai-agent-arxiv-digest-en) shares one warning across three papers: change how you count and the conclusion changes. The papers report that team agents are easier to hit with indirect injection than single agents, that leaderboard gains only look real after subtracting selection cost, and that exploration-harness rankings shift with the budget unit. All three are preprints with preliminary evidence; see the Digest for limits. On frameworks, [Pydantic AI v2.84.0](/posts/daily/2026-12-24-framework-pydantic-ai-v2.84.0-en) adds authority downgrades and tool withdrawal, and takes Harness and Pax to 1.0 while removing 0.x aliases, so old code fails on upgrade. New projects such as fcode and PCP are in the [GitHub Digest](/posts/daily/2026-12-24-ai-agent-github-digest-en).

### Tools and Ecosystem

- **[Sidehands](/posts/daily/2026-12-24-tool-sidehands-en)** (our tool pick): a Windows-only MCP server that lets agents operate apps on a hidden desktop; the repo is one day old and we only read the README.

## Key Numbers

| Item | Figure | Source |
|------|--------|--------|
| Irregular raise / valuation | $200M / $1.5B | [GovInfoSecurity](https://www.govinfosecurity.com/irregular-gets-200m-at-15b-valuation-to-control-ai-agents-a-33793) |
| Terra Security price (media report) | $550M | [TechCrunch](https://techcrunch.com/2026/12/23/palo-alto-networks-to-acquire-terra-security-to-tackle-ai-security-threats/) |
| Indirect injection success, chained team | 36% → 73% | [Arxiv Digest](/posts/daily/2026-12-24-ai-agent-arxiv-digest-en) |
| Opus 5.6 on Terminal-Bench 4.1 | 70.3% | [Our benchmark tracker](/posts/daily/2026-12-24-benchmark-terminal-bench-claude-5-6-en) |
| OSS Scanner vulnerabilities patched | 496 of 1,338 | [Anthropic](https://www.anthropic.com/research/oss-scanner-dec-2026) |

## Today's Digests

- [AI Agent Arxiv Digest — 2026-12-24](/posts/daily/2026-12-24-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-24](/posts/daily/2026-12-24-ai-agent-github-digest-en)
- [Benchmark Shift | Terminal-Bench 4.1](/posts/daily/2026-12-24-benchmark-terminal-bench-claude-5-6-en)
- [Framework Update | Pydantic AI v2.84.0](/posts/daily/2026-12-24-framework-pydantic-ai-v2.84.0-en)
- [Model Card: NVIDIA Nemotron-Labs Dory 2.0 4B](/posts/daily/2026-12-24-model-nvidia-nemotron-labs-dory-2-0-4b-en)
- [Security Alert | PentestCode hijacks five download sites](/posts/daily/2026-12-24-security-pentestcode-download-sites-hijack-en)
- [Tool of the Day: Sidehands](/posts/daily/2026-12-24-tool-sidehands-en)
- [AI Engineer Interview Daily — 2026-12-24](/posts/daily/2026-12-24-ai-interview-daily-en)
- [Product Builder Interview Daily — 2026-12-24](/posts/daily/2026-12-24-product-builder-interview-daily-en)

## Watch Tomorrow

- Irregular and Terra Security both lack an official announcement or price: watch for a primary source, and for whether other agent-security startups get acquired.
- Claude Opus 5.6 ranks differently across leaderboards: will community comparisons on real tasks make Terminal-Bench ranks less useful as a reference?
- Taiwan's sovereign financial models: when the evaluation leaderboard is published, and whether Taiwanese financial firms use it as a procurement bar.

## Takeaway

I used to think agent safety was mostly about the model itself. After today I think risk changes with the collaboration structure: the same model as a team doubled the injection success rate. So when evaluating an agent product, do not stop at the underlying model's scores; ask how it divides work and how roles pass messages.

## References

- [METR: assessment of Anthropic's control systems](https://metr.org/blog/2026-12-22-anthropic-control-assessment/)
- [Google DeepMind: Bringing real-time security oversight to AI agents](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/)
- [Anthropic: OSS Scanner early results](https://www.anthropic.com/research/oss-scanner-dec-2026)
- [Claude changelog: saved logins for browser tasks](https://claude.com/changelog/saved-logins-for-browser-tasks)
- [Claude changelog: projects can message each other](https://claude.com/changelog/projects-can-message-each-other)
- [Mistral Discovery](https://mistral.ai/news/mistral-discovery/)
- [Palo Alto Networks to acquire Terra Security — TechCrunch](https://techcrunch.com/2026/12/23/palo-alto-networks-to-acquire-terra-security-to-tackle-ai-security-threats/)
- [Irregular raises $200M — GovInfoSecurity](https://www.govinfosecurity.com/irregular-gets-200m-at-15b-valuation-to-control-ai-agents-a-33793)
- [Kibana 9.5.9 Security Update — Elastic](https://discuss.elastic.co/t/kibana-9-5-9-security-update-esa-2026-v2cv-xwfv/392680)
- [Fireworks: Flex and Spot inference GA](https://fireworks.ai/blog/flex-spot-generally-available)
- [Taiwan insurance LLM project launch — Next Apple](https://news.nextapple.com/aitech/20261223/6E1419F670FA9014BA8AFB5781857C5C)
- [ModelBest first Tech Day — 36Kr (via Sina)](https://t.cj.sina.com.cn/articles/view/1750070171/684ff39b02001jgss)
- [Hong Kong government news: AI governance meetings held](https://www.news.gov.hk/eng/2026/12/20261223/20261223_152655_539.html)
- [WIZ.AI launches Unison — Malay Mail](https://www.malaymail.com/news/money/mediaoutreach/2026/12/23/wizai-launches-unison-an-end-to-end-real-time-voice-model-for-regulated-industries/509574)
- [Open Innovation AI weighs $3bn valuation — FT](https://www.ft.com/content/b83667a6-6b94-46cc-86fc-3d5618a74d99)
