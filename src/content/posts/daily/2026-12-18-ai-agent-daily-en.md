---
title: "AI Daily — 2026-12-18"
date: 2026-12-18
category: daily
tags: [ai-agent, daily]
lang: en
description: "Agents now buy, call tools and install skills, so 'who is this agent and what may it do' is a new transaction cost, and money is flowing to the identity and data-security layers that charge for it"
tldr: "Adobe lets brands recognize shopping agents; Palo Alto buys Clutch and Cyera raises $1B, both betting on agent identity and data governance; papers and skill rotsquatting show authorization and provenance checks still have gaps; four state AGs sue AI labs to pause high-risk models; Gemini 4 cache writes cost 25% more from 2027-01-12"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 125
---

> :globe: [中文版](/posts/daily/2026-12-18-ai-agent-daily)

## One-line verdict

**Once an agent can buy things, connect to tools and install skills, "how does the other side confirm who you are and what you may do" becomes a new transaction cost, and today's acquisition, funding and security stories are all pricing it.**

## Quick takes

- **[Gemini 4 cache-write surcharge](/posts/daily/2026-12-18-pricing-google-gemini-4-cache-write-surcharge-en)** (Google pricing page): from 2027-01-12 cache writes cost 1.25x, so single-turn long prompts pay 25% more. Audit which requests never repeat and turn cache writes off for them.
- **[Skill rotsquatting](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references-en)** (Bloom Security): public skills point at 2,692 unregistered names, and a placeholder package was downloaded over 200,000 times in 48 hours. If you publish or adopt skills, run every install command on a clean machine and pin versions.
- **[Hydra 1 Flash](https://www.perplexity.ai/hub/blog/hydra-multi-agent-rl-for-research)** (Perplexity): a 321B MIT-licensed web-research model, a new open option to evaluate for self-hosted research agents.

## Analysis: the cost of trusting agents is growing its own industry

I think several unrelated stories today address one problem: when one side of a transaction is an agent, how much does it cost the other side to verify identity and authorization? It is a classic transaction-cost story. Agents lower the cost of doing work but raise the cost of verifying the counterparty.

The first piece of evidence is on the demand side. Adobe's [CX Enterprise](https://news.adobe.com/news/2026/12/adobe-unveils-new-tools) adds Commerce Business Agent and Personal Agent Optimization, so brands can recognize shopping agents, read their intent and decide which products and prices to expose. Adobe says more than 20,000 brands use CX Enterprise, so merchants are already building interfaces for "the other side is an agent."

The second is on the money side. Palo Alto Networks will [acquire Clutch Security](https://www.prnewswire.com/news-releases/palo-alto-networks-to-acquire-clutch-security-to-discover-and-secure-all-ai-agent-identities-across-the-enterprise-302970246.html) to fold agent and non-human identity discovery and control into its identity platform. [Cyera raised $1B](https://www.cyera.com/press-releases/cyera-raises-1-billion-to-deliver-the-intelligent-platform-needed-to-secure-the-agentic-enterprise) at a $20B valuation, up from $12B, pitching unified data, identity and behavior controls for agents. Buyers and investors are paying to lower verification cost.

The third is that this cost has not fallen yet. In today's [Arxiv Digest](/posts/daily/2026-12-18-ai-agent-arxiv-digest-en), a paper reports that 28.8% of MCP tool-list changes let a name-based old authorization approve new parameters. Skill rotsquatting shows nobody checks who owns what a skill tells the agent to install. The paper is a preprint with author-run tests, but its direction matches the real incident.

For builders in Taiwan and elsewhere: when you sell agents into enterprises, procurement and security review will soon ask three things. Under what identity does the agent sign in, how is authorization re-confirmed when tools change, and how are skill and package sources pinned? I suggest writing these into your security documentation now; it shortens review more than adding another model.

## Today's news

### Vendors

- **[Adobe](https://news.adobe.com/news/2026/12/adobe-unveils-new-tools)** (Adobe Newsroom): CX Enterprise adds Commerce Business Agent; brands can recognize shopping agents and control which products and prices they see.
  - **Why it matters**: storefronts are splitting into views for humans and views for agents, and teams building shopping agents should expect to be routed separately.
- **[Zscaler Z-Agent](https://www.zscaler.com/blogs/product-insights/zscaler-s-z-agent-earns-independent-aiuc-1-certification-ai-security)** (Zscaler): says it earned AIUC-1 certification after 2,000+ independent tests with no major findings; vendor claim.

### Models and infrastructure

- **[Perplexity Hydra 1 Flash](https://www.perplexity.ai/hub/blog/hydra-multi-agent-rl-for-research)** (Perplexity): RL post-trained from GLM-5.3-Flash, first among open models on Vals AI's Legal Research Bench v2 (55.77%, $0.09 per question); third-party leaderboard, no independent replication yet.
- **[Gemini Live 1 and Live Duplex 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)** (Google): 70+ languages; the Duplex model sees, hears and speaks at once, with stronger multi-step tool calling for voice agents.
- **[Meta Muse Video 2 and Image 2](https://research.meta.ai/blog/muse-video2-and-image2)** (Meta): API for creation agents, $0.08 per second of video and $0.01 per image.

### Pricing and API lifecycle

- **[Gemini 4 cache-write surcharge](/posts/daily/2026-12-18-pricing-google-gemini-4-cache-write-surcharge-en)** (on-site): 1.25x for writes from 2027-01-12; reads stay at 0.05x.

### Technical progress

- **[Arxiv Digest](/posts/daily/2026-12-18-ai-agent-arxiv-digest-en)** (on-site): three papers suggest a gap between the signals we trust in agents (a one-line delegation, a tool name, a "fixed" reply) and what is actually behind them. These are authors' claims awaiting independent checks; see the Digest for credibility and limits.
- **[Google ADK for Java 2.0.0](/posts/daily/2026-12-18-framework-adk-java-2.0.0-en)** (on-site): graph Workflow puts step order in code and tightens defaults such as code execution.

### Security

- **[Skill rotsquatting](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references-en)** (on-site): squatting a name a skill points to makes agents install the attacker's package; defense is pinning versions and restricting install sources.
- **[Omnigent CVE-2026-62674](https://github.com/advisories/GHSA-jrrm-9hc7-2v3h)** (GitHub Advisory): an authenticated user can overwrite a shared agent bundle, leading to runner RCE; publication date not independently confirmed, tracking only.

### Regulation and governance

- **[Four state AGs sue AI companies](https://riag.ri.gov/press-releases/attorney-general-neronha-bipartisan-coalition-sue-ai-companies-seeking-independent)** (Rhode Island AG): in federal court they seek independent safety oversight and a pause on training and releasing new high-risk models until safety is shown; pending.
  - **Why it matters**: defendants include US and Chinese labs, so teams using several model APIs should add supplier availability to their fallback plans.
- **[House Democrats' AI Bill of Rights](https://foushee.house.gov/media/press-releases/speaker-designate-jeffries-house-democratic-commission-on-ai-and-the-innovation-economy-release-ai-bill-of-rights)** (House.gov): ten principles, to be voted as a resolution; no bill text yet.

### Regions

- **South Korea**: "AI for All" with SK Telecom, Kakao and KT gives about 52 million citizens free AI agents built on homegrown models. ([Fortune](https://fortune.com/2026/12/16/south-korea-free-ai-agents-homegrown-models/))
- **Brazil**: the Chamber fast-tracks AI bill PL 2338 with risk tiers, copyright pay for training data and larger fines; the Senate must vote again. ([Rio Times](https://www.riotimesonline.com/brazil-chamber-fast-tracks-ai-law-pl-2338))
- **Mexico**: a Senate AI bill requires certification for high-risk systems; regulated financial firms get up to 730 days. ([BNamericas](https://www.bnamericas.com/en/news/mexicos-senate-unveils-ai-bill-with-mandatory-certification-for-high-risk-systems))
- **Europe**: per MLex, a German-led proposal would make AI providers pay creators; paywalled, based on headline and summary only. ([MLex](https://www.mlex.com/mlex/artificial-intelligence/articles/2568522))
- **Australia**: Maincode released Matilda Quokka 1 (40B, Apache 2.0), stitched from two Qwen 27B models; the 71.2% Terminal-Bench 2.1 score is self-reported. ([Hugging Face](https://huggingface.co/Maincode/Matilda-Quokka-1-40B))
- Southeast Asia, South Asia, the Middle East and Africa were searched; no reliable AI-specific event within 48 hours, so none included.

### Business and funding

- **[Cyera](https://www.cyera.com/press-releases/cyera-raises-1-billion-to-deliver-the-intelligent-platform-needed-to-secure-the-agentic-enterprise)** (Cyera): $1B Series H at $20B, led by Cyberstarts.
- **[Palo Alto Networks buys Clutch Security](https://www.prnewswire.com/news-releases/palo-alto-networks-to-acquire-clutch-security-to-discover-and-secure-all-ai-agent-identities-across-the-enterprise-302970246.html)** (PR Newswire): no price disclosed; deal pending.
- **[Anthropic in talks for about $17B chip financing](https://www.reuters.com/legal/transactional/goldman-apollo-talks-anthropics-17-billion-chip-financing-bloomberg-news-reports-2026-12-16/)** (Reuters citing Bloomberg): could be the first deal on Nvidia's financing platform; still talks, no official announcement.
- **[Physical Intelligence](https://www.reuters.com/technology/physical-intelligence-launches-new-model-after-raising-15-billion-new-round-2026-12-16/)** (Reuters): reportedly raised over $1.5B at a $20.6B valuation and launched robot model π1; sourced to people familiar.
- **[Databricks](/posts/daily/2026-12-18-funding-databricks-en)** (on-site): $4B strategic round at a $236B valuation.
- **[Ellipsis Health](/posts/daily/2026-12-18-funding-ellipsis-health-en)** (on-site): healthcare voice agents, $70M Series B.
- **[Vertical](/posts/daily/2026-12-18-funding-vertical-en)** (on-site): engineering agents, $15M Seed.

## Key numbers

| Item | Number | Source |
|------|--------|--------|
| Cyera Series H / valuation | $1B / $20B | [Cyera](https://www.cyera.com/press-releases/cyera-raises-1-billion-to-deliver-the-intelligent-platform-needed-to-secure-the-agentic-enterprise) |
| Databricks round / valuation | $4B / $236B | [On-site funding brief](/posts/daily/2026-12-18-funding-databricks-en) |
| Hydra 1 Flash legal research bench | 55.77%, $0.09 per question | [Perplexity](https://www.perplexity.ai/hub/blog/hydra-multi-agent-rl-for-research) |
| Squattable skill names | 2,692; placeholder package 200,000+ downloads in 48 hours | [On-site security alert](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references-en) |
| Gemini 4 cache writes | 1.25x (from 2027-01-12) | [On-site pricing tracker](/posts/daily/2026-12-18-pricing-google-gemini-4-cache-write-surcharge-en) |

## Today's digests

- [AI Agent Arxiv Digest — 2026-12-18](/posts/daily/2026-12-18-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-18](/posts/daily/2026-12-18-ai-agent-github-digest-en)
- [Framework update: Google ADK for Java 2.0.0](/posts/daily/2026-12-18-framework-adk-java-2.0.0-en)
- [Security alert: skill rotsquatting](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references-en)
- [Pricing tracker: Gemini 4 cache-write surcharge](/posts/daily/2026-12-18-pricing-google-gemini-4-cache-write-surcharge-en)
- [Funding brief: Databricks](/posts/daily/2026-12-18-funding-databricks-en)
- [Funding brief: Ellipsis Health](/posts/daily/2026-12-18-funding-ellipsis-health-en)
- [Funding brief: Vertical](/posts/daily/2026-12-18-funding-vertical-en)
- [AI Engineer interview practice — 2026-12-18: Coding](/posts/daily/2026-12-18-ai-interview-daily-en)
- [Product Builder interview practice — 2026-12-18: Growth & Experimentation](/posts/daily/2026-12-18-product-builder-interview-daily-en)

## Watch tomorrow

- Court activity in the four-state suit: whether defendants respond, whether other states join, and any motion for a pause order.
- The price and closing timeline of Palo Alto and Clutch, and whether other identity and security vendors buy agent-identity startups.
- Whether independent teams replicate Hydra 1 Flash on other benchmarks, and what self-hosting costs in practice.

## Takeaway

I used to think agent security was mostly about defending agents from attack. Today showed the other half: the market is also paying to prove who an agent is. Being able to state an agent's identity, authorization and sources clearly will first be an enterprise-adoption gate, then a selling point.

## References

- [AI Agent Arxiv Digest: agent trust, authorization and identity signals](/posts/daily/2026-12-18-ai-agent-arxiv-digest-en)
- [Security alert: skill rotsquatting and agent authorization sources](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references-en)
- [Adobe CX Enterprise new tools](https://news.adobe.com/news/2026/12/adobe-unveils-new-tools)
- [Palo Alto Networks to acquire Clutch Security — PR Newswire](https://www.prnewswire.com/news-releases/palo-alto-networks-to-acquire-clutch-security-to-discover-and-secure-all-ai-agent-identities-across-the-enterprise-302970246.html)
- [Cyera $1B Series H](https://www.cyera.com/press-releases/cyera-raises-1-billion-to-deliver-the-intelligent-platform-needed-to-secure-the-agentic-enterprise)
- [Perplexity Hydra 1 Flash](https://www.perplexity.ai/hub/blog/hydra-multi-agent-rl-for-research)
- [Gemini Live Duplex 1 — Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)
- [Meta Muse Video 2 and Image 2](https://research.meta.ai/blog/muse-video2-and-image2)
- [Zscaler Z-Agent AIUC-1 certification](https://www.zscaler.com/blogs/product-insights/zscaler-s-z-agent-earns-independent-aiuc-1-certification-ai-security)
- [Omnigent GHSA-jrrm-9hc7-2v3h](https://github.com/advisories/GHSA-jrrm-9hc7-2v3h)
- [Four-state AG lawsuit — Rhode Island AG](https://riag.ri.gov/press-releases/attorney-general-neronha-bipartisan-coalition-sue-ai-companies-seeking-independent)
- [House Democrats AI Bill of Rights](https://foushee.house.gov/media/press-releases/speaker-designate-jeffries-house-democratic-commission-on-ai-and-the-innovation-economy-release-ai-bill-of-rights)
- [Anthropic chip financing talks — Reuters](https://www.reuters.com/legal/transactional/goldman-apollo-talks-anthropics-17-billion-chip-financing-bloomberg-news-reports-2026-12-16/)
- [Physical Intelligence funding — Reuters](https://www.reuters.com/technology/physical-intelligence-launches-new-model-after-raising-15-billion-new-round-2026-12-16/)
- [South Korea AI for All — Fortune](https://fortune.com/2026/12/16/south-korea-free-ai-agents-homegrown-models/)
- [Brazil PL 2338 — Rio Times](https://www.riotimesonline.com/brazil-chamber-fast-tracks-ai-law-pl-2338)
- [Mexico AI bill — BNamericas](https://www.bnamericas.com/en/news/mexicos-senate-unveils-ai-bill-with-mandatory-certification-for-high-risk-systems)
- [EU copyright reform proposal — MLex](https://www.mlex.com/mlex/artificial-intelligence/articles/2568522)
- [Maincode Matilda Quokka 1 — Hugging Face](https://huggingface.co/Maincode/Matilda-Quokka-1-40B)
