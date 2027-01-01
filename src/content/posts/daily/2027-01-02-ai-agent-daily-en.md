---
title: "AI Daily — 2027-01-02"
date: 2027-01-02
category: daily
tags: [ai-agent, daily]
lang: en
description: "Today's scores, incident claims and safety promises are mostly self-reported, and the cost of verifying them is slowly being pushed back onto vendors by new laws"
tldr: "Grok 5 and Apodex Flash 1.0 benchmarks are vendor-reported, and Apodex's come from a pre-reinforcement-learning version; a same-day arXiv audit found the graders in 15 agent benchmarks often mis-score; ProjectDiscovery says its CI incident was a runaway internal AI-agent red-team exercise, which neither SafeDep nor StepSecurity could verify; New York's RAISE Act now requires 72-hour incident reports while China's draft AI law relies on self-assessment; BambooCloud raised about $45M to manage agent identities"
draft: false
type: digest
series:
  name: "AI Daily"
  order: 140
---

> :globe: [中文版](/posts/daily/2027-01-02-ai-agent-daily)

## One-line take

**The thread running through today's news: model scores, incident explanations and safety promises are almost all reported by the vendor itself, and the cost of verifying them is slowly shifting from buyers back to suppliers through regulation. Until the rules catch up, teams should write "re-run it on our own data" into procurement.**

## At a glance

- **[Grok 5 beta](https://spacexsi.com/news/grok-5)** (SpaceXSI): application-only beta with API pricing at half price for now. In the vendor's own table it roughly ties GPT-6.3 Astra on CodeBench 4.1 and trails Opus 5.6 on Terminal-Bench 4.1. Test it on your own tasks instead of choosing from the official chart.
- **[ProjectDiscovery nuclei-templates incident](/posts/daily/2027-01-02-security-projectdiscovery-nuclei-templates-ci-compromise-en)** (on-site): anyone who ran v10.5.6 with `-code` should rotate credentials. The root cause was CI configuration, not AI.
- **[New York RAISE Act takes effect](https://finance.yahoo.com/news/articles/york-ai-safety-law-takes-111012785.html)** (Reuters): frontier developers must report critical safety incidents to the state within 72 hours and publish transparency reports. Teams using US frontier model APIs can start asking suppliers for these documents.
- **[BambooCloud funding](/posts/daily/2027-01-02-funding-bamboocloud-en)** (on-site): an identity-management vendor is treating agents as identities to be governed; most of its agent features are still in development.

## Deep dive: who pays the verification cost is changing

I think today's common problem is clearest through transaction costs. A buyer is buying quality that only the seller can see, so the buyer has to spend to verify it. Three groups of evidence today ask who pays.

The first is scores. Grok 5's page says it beats all publicly available models on real SpaceX and Tesla engineering benchmarks, but outsiders cannot re-run those internal benchmarks. On public ones, the same table shows CodeBench 4.1 at 67.5% against GPT-6.3 Astra's 67.7%, and Terminal-Bench 4.1 at 67.7% against Opus 5.6's 73.7%. Apodex Flash 1.0's press release is more direct: its Artificial Analysis results were measured on an earlier version before reinforcement learning, not the model released today. The same day's [Arxiv Digest](/posts/daily/2027-01-02-ai-agent-arxiv-digest-en) goes a layer deeper: the paper reports that 17% to 96% of tasks in 15 agent benchmarks carry serious grading flaws, and the common remedy of dropping suspicious tasks changes rankings no more than dropping random ones. Even "is the score trustworthy" has no cheap check.

The second is incident explanations. ProjectDiscovery says its CI incident was an internal AI-agent red-team exercise that went out of scope. SafeDep and StepSecurity both say they did not verify that part, and their reports describe an old-style `pull_request_target` misconfiguration plus automatic signing. In Plaud's data breach, the company says it found the activity on December 15 but only confirmed scope on December 31, and affected customers must wait for file-level details in the app. In both cases, outsiders see only what the company chooses to say.

The third is institutions shifting who pays. New York's RAISE Act puts the reporting burden on developers, with the 72-hour clock starting from when they learn of an incident. China's draft AI law gives the state power to shut systems down, but per the Guardian still relies on companies' self-assessment and requires no independent testing. Incoming House Speaker Jeffries called for pausing advanced models, but TNW notes a real pause would need both chambers to pass a law that a president could veto.

For builders in Taiwan, my read is that the rules are far from settled, and they apply to developers operating in New York or to systems inside China, so they will not automatically protect your customers. What you can do now is list verification cost explicitly in procurement: re-run models on your own data before launch, ask suppliers for incident-notification terms, and when you hear "an agent caused it", first ask where the credential leaked, then ask what the agent did.

## Today's developments

### Models and infrastructure

- **[Grok 5 beta](https://spacexsi.com/news/grok-5)** (SpaceXSI): released December 31 for coding, engineering and knowledge work, as an application-only beta with half-price API during the beta. The comparison table includes Opus 5.6, GPT-6.3 Astra and Gemini 4 Neon, all vendor-reported.
  - **Why it matters**: the beta is application-only, so teams in Taiwan cannot count on stable access soon; watch, but do not rush to change routing.
- **[River-1-Base](/posts/daily/2027-01-02-model-river-ai-river-1-base-en)** (on-site model card): an open-weight base model with 2.66T total and 52.8B active parameters; its 59.91% on SWE-bench Verified Func is the authors' own measurement.
- **[Apodex Flash 1.0](https://prnewswire.com/news-releases/introducing-apodex-flash-1-0--the-first-foundation-model-of-2027--born-in-silicon-valley-and-built-for-scientific-discovery-302977212.html)** (PR Newswire): a science-focused MoE model with about 7B of 200B parameters active, available through the Apodex API. The release's 4.00% on FrontierPhysics and 43.00% on Terminal-Bench 4.1 come from the pre-reinforcement-learning version; single vendor source.

### Technical progress

- **[Arxiv Digest](/posts/daily/2027-01-02-ai-agent-arxiv-digest-en)** (on-site): three papers point at measurements agent developers take on faith without having measured them. Benchmark graders often mis-score and the usual "drop suspicious tasks" check cannot detect ranking changes; beating the best single expert does not prove orchestration helps; after memory compression, retrieval hit rate is identical yet decisions change about 5 percentage points more often. All are arXiv preprints with mostly author-run numbers.
- **[GitHub Digest](/posts/daily/2027-01-02-ai-agent-github-digest-en)** (on-site): NVIDIA SkillEvaluator runs an agent with and without a skill to measure the skill's real effect, the same direction as the papers above.

### Security

- **[ProjectDiscovery nuclei-templates incident](/posts/daily/2027-01-02-security-projectdiscovery-nuclei-templates-ci-compromise-en)** (on-site): a credential-stealing template was signed automatically and stayed published for about 1.5 hours; the "AI agent caused it" claim comes only from the company.
- **[Plaud data breach](https://9to5mac.com/2027/01/01/plaud-discloses-data-breach-says-recordings-transcriptions-and-ai-summaries-were-accessed)** (9to5Mac): the AI recorder maker reports unauthorized access to AWS storage, with some customers' recordings, transcripts and AI summaries accessed; it says it has no evidence of misuse so far.
  - **Why it matters**: meeting recordings often contain client data, so when buying AI note-taking hardware, ask where data is stored and who can read it.
- **[Anthropic mistakenly shared chat titles with Sift](https://cybersecuritynews.com/claude-shared-private-chat-titles)** (Cybersecurity News): reportedly, between June 2024 and December 2026, Claude chat, project and artifact titles were mistakenly passed to fraud-prevention vendor Sift. The source relays an announcement; this digest did not obtain the official page, so rely on Anthropic's notice for details.

### Regulation and governance

- **[New York RAISE Act takes effect](https://finance.yahoo.com/news/articles/york-ai-safety-law-takes-111012785.html)** (Reuters): frontier developers must report "critical safety incidents" within 72 hours. The definition is narrow (weight theft or loss of control that causes death or injury, catastrophic-risk harm and similar), and large developers must also publish safety frameworks and register with DIGIT.
- **[China's draft AI law](https://theguardian.com/technology/2027/jan/01/china-proposes-law-curb-ai-hope-us-safety-pact)** (The Guardian): an 81-article draft that lets authorities interrupt systems in major incidents but relies on corporate self-assessment with no mandatory independent testing; analysts see a second reading as early as April.
- **[Jeffries calls for a pause on advanced models](https://thenextweb.com/news/jeffries-ai-pause-house-speaker-ft)** (The Next Web, citing the FT): the incoming House Speaker told the FT to "slow down" and pause advanced models; his earlier AI Bill of Rights only asked for pre-release review. A pause would need legislation and could be vetoed.

### Business and funding

- **[BambooCloud Series D](/posts/daily/2027-01-02-funding-bamboocloud-en)** (on-site): nearly ¥300M (about $45M), co-investors are three state-backed funds; lead investor and valuation not disclosed.

### Regional

- Regions with qualifying items today are China (the draft law and BambooCloud) and North America. Southeast Asia, India and South Asia, Africa, Latin America, Oceania, Japan and Korea, Europe, the Middle East and Taiwan were all swept, but results were mostly pages from before November 2026, with no reliable AI-specific events inside the 48-hour window, so none are included.

## Key numbers

| Item | Number | Source |
|------|--------|--------|
| Grok 5 CodeBench 4.1 | 67.5% (GPT-6.3 Astra 67.7%) | [SpaceXSI](https://spacexsi.com/news/grok-5) |
| Grok 5 Terminal-Bench 4.1 | 67.7% (Opus 5.6 73.7%) | [SpaceXSI](https://spacexsi.com/news/grok-5) |
| Tasks with serious grading flaws across 15 agent benchmarks | 17%–96% | [On-site Arxiv Digest](/posts/daily/2027-01-02-ai-agent-arxiv-digest-en) |
| BambooCloud Series D | nearly ¥300M (about $45M) | [On-site](/posts/daily/2027-01-02-funding-bamboocloud-en) |
| Articles in China's draft AI law | 81 | [The Guardian](https://theguardian.com/technology/2027/jan/01/china-proposes-law-curb-ai-hope-us-safety-pact) |

## Today's digests

- [AI Agent Arxiv Digest — 2027-01-02](/posts/daily/2027-01-02-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2027-01-02](/posts/daily/2027-01-02-ai-agent-github-digest-en)
- [Funding alert: BambooCloud Series D](/posts/daily/2027-01-02-funding-bamboocloud-en)
- [Model card: River-1-Base](/posts/daily/2027-01-02-model-river-ai-river-1-base-en)
- [Security alert: ProjectDiscovery nuclei-templates CI incident](/posts/daily/2027-01-02-security-projectdiscovery-nuclei-templates-ci-compromise-en)

## Watch tomorrow

- Third-party evaluations of Grok 5: whether independent leaderboards such as Artificial Analysis rank it differently from the vendor's table.
- Whether ProjectDiscovery publishes the agent's actual action logs, and whether the signing key is confirmed replaced.
- Whether Jeffries's pause stance turns into concrete bill text once the new Congress opens.

## Takeaway

I assumed the 72-hour reporting rule would cover the range of incidents AI companies have. Reading Reuters, the RAISE Act's "critical safety incident" is narrow: weight theft or loss of control causing death or injury, catastrophic-risk harm and similar. A customer-data breach like Plaud's is outside it. Teams in Taiwan still have to write breach-notification deadlines into contracts themselves; this law will not do it for them.

## References

- [Introducing Grok 5 (SpaceXSI)](https://spacexsi.com/news/grok-5)
- [Apodex Flash 1.0 press release (PR Newswire)](https://prnewswire.com/news-releases/introducing-apodex-flash-1-0--the-first-foundation-model-of-2027--born-in-silicon-valley-and-built-for-scientific-discovery-302977212.html)
- [Plaud discloses data breach (9to5Mac)](https://9to5mac.com/2027/01/01/plaud-discloses-data-breach-says-recordings-transcriptions-and-ai-summaries-were-accessed)
- [Claude chat titles shared with Sift (Cybersecurity News)](https://cybersecuritynews.com/claude-shared-private-chat-titles)
- [New York's AI safety law takes effect (Reuters via Yahoo Finance)](https://finance.yahoo.com/news/articles/york-ai-safety-law-takes-111012785.html)
- [China proposes law to curb runaway AI models (The Guardian)](https://theguardian.com/technology/2027/jan/01/china-proposes-law-curb-ai-hope-us-safety-pact)
- [Next US House speaker Jeffries wants a pause on advanced AI (The Next Web)](https://thenextweb.com/news/jeffries-ai-pause-house-speaker-ft)
- [Hakeem Jeffries calls for pause of advanced AI models (Financial Times)](https://ft.com/content/9d9681ef-65b3-48aa-8d2e-a9081c545b38)
- [AI Agent Arxiv Digest — 2027-01-02](/posts/daily/2027-01-02-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2027-01-02](/posts/daily/2027-01-02-ai-agent-github-digest-en)
