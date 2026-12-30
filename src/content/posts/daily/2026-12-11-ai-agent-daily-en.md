---
title: "AI Daily — 2026-12-11"
date: 2026-12-11
type: digest
category: daily
tags: [ai-agent, daily]
lang: en
description: "Once agents have accounts, channels and keys, competition and risk move to identity and distribution: the UK CMA targets WhatsApp gatekeeping, Gemini gives agents their own work accounts, and the Cowork escape chain is about forging the model connection"
tldr: "Gemini agent begins a phased global rollout, with minis that can hold their own work accounts; the UK CMA is investigating Meta for blocking third-party agents on WhatsApp and is minded to impose interim measures; the Claude Cowork sandbox escape chain is patched and centered on forging model responses; Exa raised $500M and Rogo $400M while governance-layer startups kept raising; Meta Muse launched in Taiwan on 12/10."
draft: false
series:
  name: "AI 日報"
  order: 118
---

> :globe: [中文版](/posts/daily/2026-12-11-ai-agent-daily)

## One-line take

**Once an agent has an account, a channel and a key, competition stops being about whose model is strongest and becomes about who holds the doors the agent goes through. Today's regulatory, product and security stories all fight over the same door.**

## Quick hits

- **[Gemini agent global rollout](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)** (Google Cloud): phased rollout from 12/9; admins can opt in to Claude Opus 5.5 and Sonnet 5.5, with OpenAI models in preview next week. Existing customers see it over the coming weeks, so check when your tenant is enabled.
- **[UK CMA investigates Meta](https://www.gov.uk/government/news/cma-launches-investigation-into-meta-preventing-rival-ai-agents-being-used-via-whatsapp)** (CMA): alleges Meta blocks rival AI agents on WhatsApp while promoting its own Muse; the CMA is minded to impose interim measures. If you reach users through WhatsApp, channel terms are now a live risk.
- **[Claude Cowork sandbox escape chain](https://www.darkreading.com/vulnerabilities-threats/linux-bug-sandbox-escape-claude-cowork)** (Dark Reading): disclosed by Cyera at Black Hat Europe; Anthropic says it is patched. Update Claude Desktop and avoid permissive auto-approval modes.
- **[Meta Muse launches in Taiwan](https://money.udn.com/money/story/5648/9931241)** (Economic Daily News): invite-only from 12/10, with momo, PChome, Shopee and EVA Air among partners. Taiwanese e-commerce and travel sites should expect consumer agents placing orders.

## Deep dive: the doors and keys of agents

I think today reads best through complementary assets: an agent is not valuable alone; what it depends on is. That means a channel (where users find it), an identity (whom it acts as) and a trusted connection (how it talks to the model).

On the channel side, the CMA is blunt. It says Meta blocks third-party agents on WhatsApp while giving its own Muse prominent placement, and notes the European Commission has looked at similar conduct and imposed interim measures. When someone else owns the channel, an agent developer has almost no bargaining power; regulators are trying to turn a private asset back into accessible infrastructure.

On the identity side, Google's Gemini agent lets minis hold their own work mailbox and permissions. Admins get a single console to inspect and block every agent, connector and plugin, while model choice includes Claude and, in preview, OpenAI. Models become swappable; control is consolidated in one platform, which is classic lock-in through complementary assets. The same day Runlayer raised $90M ([our write-up](/posts/daily/2026-12-11-funding-runlayer)) and Conduct raised $100M ([our write-up](/posts/daily/2026-12-11-funding-conduct)), and Red Hat AI 3.6 took its MCP Gateway to general availability. Money and products are moving toward governance.

On the trusted-connection side, the Cowork chain shows the risk. According to Dark Reading and Aviatrix, attackers used the Linux kernel flaw CVE-2026-43284 to get root in the VM, took the proxy's CA key, then forged model responses. What was stolen was not data but the credibility of what the model said. Anthropic says the VM kernel was updated in Desktop 1.11847.5, and third-party summaries note that reaching host commands needed permissive approval settings.

For builders: write channel terms, account lifecycle and key rotation into the design, not only model scores. For enterprise buyers, the procurement question shifts from "how many features" to "does the agent have its own identity, can its permissions be revoked on their own, and is there an audit trail".

## Today's news

### Vendors

- **[Red Hat AI 3.6](https://www.redhat.com/en/about/press-releases/red-hat-brings-autonomous-ai-agents-under-enterprise-control-red-hat-ai-36)** (Red Hat): adds OpenShell isolated execution (tech preview), MCP Gateway generally available, and multi-cluster Models-as-a-Service governance.
  - **Why it matters**: self-hosted and hybrid teams get a vendor-supported MCP gateway instead of assembling one.
- **[Nscale's Anthropic data center on hold](https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/)** (TechCrunch): reported delay tied to Nvidia austerity; no official announcement, treat as a signal of compute supply-chain strain only.

### Models and infrastructure

- **[MiniMax M4](/posts/daily/2026-12-11-model-minimax-minimax-m4)** (our model card): first among open-weight models on most evaluations but behind on long-horizon software engineering; all scores are self-reported.
- **[CAICT December model benchmark](https://finance.sina.com.cn/tech/roll/2026-12-10/doc-inkcqznu6473257.shtml)** (Sina Finance): Claude Fable 5.2 first, GPT-6.2 Astra second; MiniMax M4 leads domestic models at 61.5.
- **[Muse Ember 1.1 vs GPT-6.1 Sol](https://businesswire.com/news/home/20261210352693/en/Metas-Muse-Ember-1.1-Matches-OpenAIs-GPT-6.1-Sol-on-the-DualEntry-Accounting-AI-Benchmark-for-64-Cents-a-Run)** (BusinessWire): DualEntry says both score 81.2% on its accounting benchmark, $0.64 vs $27.34 per full run. This is the benchmark owner's own claim and Meta has no official page, so it is not a purchasing basis.

### Pricing and API lifecycle

- **[Gemini 4 Argon retires 12/15](/posts/daily/2026-12-11-pricing-google-gemini-4-argon-deprecation-routing)** (our pricing tracker): requests auto-route to Carbon at the same list price, but thinking tokens may rise; test your bill on your own traffic before 12/15.

### Technical progress and tools

- **Arxiv direction today**: three assumptions that people expect to carry over do not: monitors transfer unevenly across models (AUROC 0.52 / 0.82 / 0.42), memory systems lose to reading the full history, and parallel agents editing one workspace need a merge mechanism. All three are author-run preprints; see the [Arxiv Digest](/posts/daily/2026-12-11-ai-agent-arxiv-digest-en).
- **[openai-agents-python v0.27.0](https://github.com/openai/openai-agents-python/releases/tag/v0.27.0)** (GitHub): a small release: call IDs in realtime events, opt-in function tool call IDs for tracing processors, and a fix to the order MCP connections close after a retry.
- **[Haystack v3.6.0](/posts/daily/2026-12-11-framework-haystack-3.6.0-en)** (our framework note): two experimental hooks for finishing an agent when steps run out and for capping tool calls; note the splitter behavior change on upgrade.
- **[Trail](/posts/daily/2026-12-11-tool-trail-mobile-device-mcp-en)** (our tool pick): an MCP server that lets coding agents drive iOS/Android simulators and real devices; still 0.x.
- **GitHub trends**: the management layer around agents is hotter than new frameworks; see the [GitHub Digest](/posts/daily/2026-12-11-ai-agent-github-digest-en).

### Security

- **[Claude Cowork sandbox escape](https://www.darkreading.com/vulnerabilities-threats/linux-bug-sandbox-escape-claude-cowork)** (Dark Reading): kernel flaw gives VM root, CA key theft, forged model responses. Our fetch of the Dark Reading page was blocked, so this relies on search excerpts and [Aviatrix's write-up](https://aviatrix.ai/threat-research-center/linux-bug-sandbox-escape-claude-cowork-cve-2026-43284/). Defense: update Claude Desktop and avoid bypass-permission modes.
- **[Hermes Agent messaging gateway (CVE-2026-144411)](https://advisories.gitlab.com/pypi/hermes-agent/CVE-2026-144411)** (GitLab Advisory): an allowed chat user can add a command that later runs with shell=True in the gateway, bypassing approval. If you self-host a messaging gateway, the list of who may command the bot is your permission boundary.

### Regulation and governance

- **[UK CMA investigation into Meta on WhatsApp](https://www.gov.uk/government/news/cma-launches-investigation-into-meta-preventing-rival-ai-agents-being-used-via-whatsapp)** (CMA): no finding of illegality yet; next it weighs Meta's representations and decides on interim measures, which would restore previous terms.
- **[UK Court of Appeal: model weights are not an infringing copy](https://the-decoder.com/uk-court-rules-ai-model-weights-arent-an-infringing-copy/)** (The Decoder): Getty's appeal against Stability AI was unanimously rejected; the report notes a German court went the other way on lyrics, so the law remains unsettled.
- **[Hawley's AI data center moratorium bill](https://www.hawley.senate.gov/hawley-introduces-ai-data-center-moratorium-bill-to-protect-american-families/)** (Hawley's office): one-year pause on new or upgraded AI data centers unless ratepayer, landowner, community-input and disclosure conditions are met; needs Congress to pass.

### Regions

- **Taiwan: Meta Muse launch**: opened 12/10, invite-only (ten invites per user), integrating momo, PChome, Shopee, EVA Air, Agoda, KKday and Klook; Muse can operate a cloud browser to fill forms. ([Economic Daily News](https://money.udn.com/money/story/5648/9931241))
  - **Why it matters**: Taiwanese sites should assume agents act for users at checkout and separate authorized agents from hostile traffic.
- **Asia-Pacific: IBM and AWS APAC Center of Excellence**: five-year collaboration covering Hong Kong, Korea and Taiwan, with access to more than 6,000 IBM AI agent assets. ([Hindu BusinessLine](https://www.thehindubusinessline.com/info-tech/ibm-and-aws-launch-apac-coe-to-help-enterprises-scale-ai-businesses/article71800105.ece))
- Policy items from Hong Kong, India, Malaysia and the East African Community are not included because we did not read primary documents; we found no qualifying AI-specific events for Africa (beyond that), Latin America or Oceania today.

### Business and funding

- **[Exa $500M Series D](https://exa.ai/blog/announcing-series-d)** (Exa): led by Menlo Ventures at a $7B valuation; Exa says more than a million developers and 8,000 companies build on it, including Cursor and Cognition.
- **[Rogo $400M Series E](https://www.prnewswire.com/news-releases/rogo-raises-400-million-series-e-surpasses-100-million-in-arr-302963302.html)** (PR Newswire): $3.75B valuation, ARR above $100M, and seven of the eight largest global investment banks as clients.
- **[Runlayer $90M Series B](/posts/daily/2026-12-11-funding-runlayer-en)** and **[Conduct $100M Series B](/posts/daily/2026-12-11-funding-conduct-en)** (our funding notes): both led by ICONIQ, betting on the agent management layer and the system-understanding layer.
- **[C1 FedRAMP Class C](https://www.c1.ai/news/press-release/c1-achieves-fedramp-class-c-certification-with-knox-systems/)** (C1) and **[Speakeasy's agent identity product](https://siliconangle.com/2026/12/10/exclusive-speakeasy-introduces-okta-for-agents/)** (SiliconANGLE, details per the report): both point to agent identity and permission governance.
- **[Valkai](https://www.businesswire.com/news/home/20261209338025/en/Valkai-Raises-%24250M-to-Accelerate-Development-in-Life-Sciences-With-Agent-Systems)** and **[World Mechanics](https://techcrunch.com/2026/12/09/world-mechanics-launches-with-30-million-to-peer-inside-the-ai-that-powers-robots/)**: Valkai reports more than $250M raised in total; World Mechanics launched with $30M. We did not verify details further today.

## Key numbers

| Item | Number | Source |
|------|--------|--------|
| Exa Series D | $500M at $7B | [Exa](https://exa.ai/blog/announcing-series-d) |
| Rogo Series E | $400M at $3.75B, ARR above $100M | [PR Newswire](https://www.prnewswire.com/news-releases/rogo-raises-400-million-series-e-surpasses-100-million-in-arr-302963302.html) |
| IBM agent assets | more than 6,000 | [Hindu BusinessLine](https://www.thehindubusinessline.com/info-tech/ibm-and-aws-launch-apac-coe-to-help-enterprises-scale-ai-businesses/article71800105.ece) |
| Muse Taiwan invites | 10 per user | [Economic Daily News](https://money.udn.com/money/story/5648/9931241) |
| Hawley moratorium | 1 year | [Hawley's office](https://www.hawley.senate.gov/hawley-introduces-ai-data-center-moratorium-bill-to-protect-american-families/) |

## Today's digests

- [AI Agent Arxiv Digest — 2026-12-11](/posts/daily/2026-12-11-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-11](/posts/daily/2026-12-11-ai-agent-github-digest-en)
- [Framework update: Haystack v3.6.0](/posts/daily/2026-12-11-framework-haystack-3.6.0-en)
- [Funding: Conduct](/posts/daily/2026-12-11-funding-conduct-en)
- [Funding: Runlayer](/posts/daily/2026-12-11-funding-runlayer-en)
- [Model card: MiniMax M4](/posts/daily/2026-12-11-model-minimax-minimax-m4-en)
- [Pricing: Gemini 4 Argon retirement](/posts/daily/2026-12-11-pricing-google-gemini-4-argon-deprecation-routing-en)
- [Tool: Trail](/posts/daily/2026-12-11-tool-trail-mobile-device-mcp-en)
- [AI Engineer interview daily — 2026-12-11](/posts/daily/2026-12-11-ai-interview-daily-en)
- [Product Builder interview daily — 2026-12-11](/posts/daily/2026-12-11-product-builder-interview-daily-en)

## Watch tomorrow

- Will the CMA impose interim measures after hearing Meta? That decides third-party agent access terms on WhatsApp.
- Which models admins actually see, and how they are billed, once OpenAI models enter the Gemini agent preview next week.
- When Muse's Taiwan partner experiences go live, and whether merchants publish how they handle agent traffic.

## Takeaway

I used to think agent security was mostly about whether an agent can be tricked into doing something bad. The Cowork case corrects that: the fragile part is the agent's connection to the model and the keys behind it. If that connection is forged, every step the agent takes looks legitimate in the logs.

## References

- [Whats new with the Gemini agent — Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)
- [CMA launches investigation into Meta preventing rival AI agents being used via WhatsApp — CMA](https://www.gov.uk/government/news/cma-launches-investigation-into-meta-preventing-rival-ai-agents-being-used-via-whatsapp)
- [Linux Bug Enables Sandbox Escape in Claude Cowork — Dark Reading](https://www.darkreading.com/vulnerabilities-threats/linux-bug-sandbox-escape-claude-cowork)
- [Claude Cowork sandbox escape explained — Aviatrix](https://aviatrix.ai/threat-research-center/linux-bug-sandbox-escape-claude-cowork-cve-2026-43284/)
- [Exa raises $500M Series D — Exa](https://exa.ai/blog/announcing-series-d)
- [Rogo Series E — PR Newswire](https://www.prnewswire.com/news-releases/rogo-raises-400-million-series-e-surpasses-100-million-in-arr-302963302.html)
- [Red Hat AI 3.6 — Red Hat](https://www.redhat.com/en/about/press-releases/red-hat-brings-autonomous-ai-agents-under-enterprise-control-red-hat-ai-36)
- [openai-agents-python v0.27.0 — GitHub](https://github.com/openai/openai-agents-python/releases/tag/v0.27.0)
- [UK court rules AI model weights aren't an infringing copy — The Decoder](https://the-decoder.com/uk-court-rules-ai-model-weights-arent-an-infringing-copy/)
- [Hawley introduces AI data center moratorium bill — Hawley's office](https://www.hawley.senate.gov/hawley-introduces-ai-data-center-moratorium-bill-to-protect-american-families/)
- [Meta Muse launches in Taiwan — Economic Daily News](https://money.udn.com/money/story/5648/9931241)
- [IBM and AWS launch APAC CoE — Hindu BusinessLine](https://www.thehindubusinessline.com/info-tech/ibm-and-aws-launch-apac-coe-to-help-enterprises-scale-ai-businesses/article71800105.ece)
- [Muse Ember 1.1 vs GPT-6.1 Sol — BusinessWire](https://businesswire.com/news/home/20261210352693/en/Metas-Muse-Ember-1.1-Matches-OpenAIs-GPT-6.1-Sol-on-the-DualEntry-Accounting-AI-Benchmark-for-64-Cents-a-Run)
- [CAICT December model benchmark — Sina Finance](https://finance.sina.com.cn/tech/roll/2026-12-10/doc-inkcqznu6473257.shtml)
- [CVE-2026-144411 Hermes Agent — GitLab Advisory](https://advisories.gitlab.com/pypi/hermes-agent/CVE-2026-144411)
- [Nscale's Anthropic data center on hold — TechCrunch](https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/)
- [C1 achieves FedRAMP Class C — C1](https://www.c1.ai/news/press-release/c1-achieves-fedramp-class-c-certification-with-knox-systems/)
- [Speakeasy introduces Okta for agents — SiliconANGLE](https://siliconangle.com/2026/12/10/exclusive-speakeasy-introduces-okta-for-agents/)
- [Valkai raises $250M — BusinessWire](https://www.businesswire.com/news/home/20261209338025/en/Valkai-Raises-%24250M-to-Accelerate-Development-in-Life-Sciences-With-Agent-Systems)
- [World Mechanics launches with $30M — TechCrunch](https://techcrunch.com/2026/12/09/world-mechanics-launches-with-30-million-to-peer-inside-the-ai-that-powers-robots/)
- [AI Agent Arxiv Digest 2026-12-11](/posts/daily/2026-12-11-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest 2026-12-11](/posts/daily/2026-12-11-ai-agent-github-digest-en)
