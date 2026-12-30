---
title: "AI Daily — 2026-12-16"
date: 2026-12-16
category: daily
tags: [ai-agent, daily]
type: digest
lang: en
description: "Model choice is being folded into vendor products (routing, shared quotas, bundled interfaces) while a neutral orchestration layer just raised $180M on the opposite bet: keep the ability to switch models in your own hands"
tldr: "OpenAI's Skydive lets ChatGPT watch and operate a Mac, while Claude Enterprise's Auto model router and ChatGPT's shared quota pull model choice into the product; All Purpose raised $180M to bet on a neutral orchestration layer, Irregular and ClickHouse also closed large rounds; the AWS HealthOmics MCP server flaw and a suspected AI-agent attack on Citrix show the agent attack surface sits in the toolchain; South Africa, Mexico and Japan's Sakana also moved"
draft: false
series:
  name: "AI Daily"
  order: 123
---

> :globe: [中文版](/posts/daily/2026-12-16-ai-agent-daily)

## Verdict

**Vendors are folding "which model to use" into their own products (routing, shared quotas, bundled interfaces), which raises the cost of leaving. Teams should keep model switching and permission control in their own gateway layer rather than accept one platform's defaults.**

## Quick Take

- **[OpenAI Skydive](https://openai.com/index/meet-skydive/)** (OpenAI): the ChatGPT macOS app can see the screen and operate the computer in real time by voice or text; it starts with Pro users outside the EEA, UK and Switzerland and Business Premium users globally. OpenAI says it is over 10x faster than existing computer use (vendor claim). Try it first on a machine with no sensitive logins.
- **[Claude Enterprise Auto model router](https://claude.com/resources/articles/auto-model-router)** (Claude.com): once an admin enables it, Claude picks among Haiku 5.5, Sonnet 5.5 and Opus 5.5 from the first message of each conversation; organizations with zero data retention, HIPAA-ready or self-managed keys are excluded. Regulated teams should check whether they fall in the exclusion list.
- **[AWS HealthOmics MCP server flaw](/posts/daily/2026-12-16-security-aws-healthomics-mcp-lint-code-execution)** (our security alert): one extra `WDL.py` makes an agent's lint request execute it. Upgrade to 0.1.10 if you use this server.
- **Irregular, All Purpose and ClickHouse rounds** (our funding alerts): testing, orchestration and data layers all drew large checks on the same day.

## Deep Dive: Model choice moves into the product, and switching costs rise

I think the most useful thread today is who holds the decision about which model runs, and switching cost is the clearest lens.

Anthropic's Auto router lets Claude pick a model and reasoning effort per conversation and keeps that model for the whole thread to preserve the prompt cache. OpenAI folded ChatGPT's Work into ordinary chat and made ChatGPT and Codex share one token quota on Plus, Pro and Business. The mechanisms differ but the direction is the same: users stop deciding which model or which quota a task uses, and the platform decides for them. That is convenient for users, but it removes a unit buyers could compare: when usage, model and tooling sit in one quota, pricing out a switch gets harder.

On the other side, All Purpose, about four months old with no revenue, raised $180M on a neutral layer that picks models, tools and the level of human involvement per task, arguing customers should not be tied to one vendor. Japan's Sakana AI ships Fugu Max v2, an orchestration model that routes across open and closed models. Both bet that something independent must sit above platform-chosen defaults so that switching cost stays with the customer. Neither has third-party evidence of the orchestration gains yet, and All Purpose's valuation comes only from WSJ-cited sources.

Add integration surfaces like Skydive, tied to the ChatGPT macOS app and to Pro and Business Premium plans: habits get locked in alongside the plan, raising switching cost at the interface layer instead of the model layer.

For Taiwan builders: if your product or internal workflow sits on one vendor's Enterprise plan, keep three things in your own hands now: the model-switching interface (such as your own LLM gateway), an independent record of usage and cost, and the list of exclusions (Auto routing does not cover zero data retention). Platform-chosen defaults are a convenience only if you can drop them at any time; otherwise they are lock-in.

## Today's News

### Vendors

- **[ChatGPT merges Chat and Work](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)** (OpenAI Help Center): Work (agent mode) moves into regular chat; ChatGPT and Codex share one token quota on Plus, Pro and Business, and Instant text chat stays unlimited. Per The Decoder, automatic reasoning-effort adjustment also returns. The date comes from press reports; the help page itself is undated.
  - **Why it matters**: with a shared quota, teams need to re-estimate how Codex and chat compete for the same budget.
- **[Nvidia pauses shipments of four China-compliant chips](https://the-decoder.com/nvidia-halts-shipments-of-four-us-compliant-ai-chips-to-china)** (The Decoder citing Reuters): two sources say L20, RTX Pro 5000 and RTX Pro 6000D and one more US-compliant chip are paused, and the new RTX Pro 5500 December shipment is cancelled; ByteDance, Alibaba and Tencent reportedly ordered over 3 million units worth more than $35B. Reasons and duration are not stated and Nvidia has not confirmed.
  - **Why it matters**: Taiwan's server and contract-manufacturing chain is tied to these orders, but we found no official statement, so treat it as an unconfirmed signal.

### Models and Infrastructure

- **[OpenAI low-resource programming language evals](https://openai.com/index/low-resource-programming-languages)** (OpenAI): on MultiLangBench, GPT-6 Astra averages 87.4% against GPT-5.6 Sol at 26.8%; GPT-6.1 Sol reaches 86.6% on a COBOL migration eval at low reasoning effort. All self-reported by OpenAI with no third-party replication.

### Technical Progress

- **[AI Agent Arxiv Digest](/posts/daily/2026-12-16-ai-agent-arxiv-digest-en)** (on-site): both papers today test mechanisms around the agent that only look like they hold. One paper reports that post-training checkpoints pass release gates yet show 5.4 more percentage points of violations on unseen attacks; the other keeps prefix-cache hit rates near 98% while an agent edits its context. Both are author-run preprints awaiting external replication.
- **[AI Agent GitHub Digest](/posts/daily/2026-12-16-ai-agent-github-digest-en)** (on-site): Freefall, localdive and DroidPod all let agents operate screens or devices, appearing the same day as Skydive; Claude Code v2.1.347 adds a check that refuses to delete the home directory.

### Security

- **[AWS HealthOmics MCP server CVE-2026-142134](/posts/daily/2026-12-16-security-aws-healthomics-mcp-lint-code-execution-en)** (our security alert): an uncontrolled search path runs a same-named Python file as the linter; upgrade to 0.1.10 or set `PYTHONSAFEPATH=1`.
- **[Suspected AI agent exploits Citrix NetScaler SVM](https://thehackernews.com/2026/12/suspected-ai-agent-exploits-critical.html)** (The Hacker News): Defused Cyber says CVE-2026-141110 (CVSS 9.4, authentication bypass) was exploited with a public PoC from 3 rotating IPs, followed by about six hours of recon and config theft. "AI agent" is Defused's inference, not independently verified; Citrix patched last week.
  - **Why it matters**: AI or not, patched flaws remain the main way in, so confirm NetScaler SVM is updated.

### Regulation and Governance

- **[OpenAI lobbies Washington for mandatory safety standards](https://www.cnbc.com/2026/12/15/open-ai-altman-brockman-ai-regulation.html)** (CNBC): Altman and Brockman pitched mandatory safety standards and a possible federal AI agency; Senator Warner said he does not expect it to happen. OpenAI says it will keep working with states either way.
- **[India's MeitY leans on existing laws](https://timesofindia.indiatimes.com/technology/aiq/india-weighs-existing-laws-to-regulate-ai-may-avoid-standalone-legislation/articleshow/136729625.cms)** (Times of India): per a draft seen by the Economic Times, no standalone AI law, no data-localization or model-licensing requirement, and possibly a local-representative rule for foreign providers; the consultation paper is expected December 24 and this is still a draft.

### Regions

- **Japan: Sakana AI launches Sakana Code**: on December 15 it released a coding agent and Fugu Max v2; the core and CLI are Apache 2.0, with a macOS desktop app and macOS/Linux CLI, and Fugu Max v2 API priced at $1.0 input and $4.5 output per million tokens. Benchmark results are vendor-reported. ([Impress AI Watch](https://ai.watch.impress.co.jp/docs/news/2164954.html))
- **South Africa: revised national AI policy heads to Cabinet in March 2027**: the communications minister says costs, funding and institutional roles will be addressed in the draft; that only approves public comment, not final adoption. The original draft was withdrawn in June over AI-fabricated references. ([TechCabal](https://techcabal.com/2026/12/15/sa-ai-policy-march-2027-cabinet-deadline/))
- **Mexico: Senate introduces a general AI law bill**: it sets proportionate obligations for high-risk AI systems and transparency for government use, while the executive plans consultation forums in 2027; it is a proposal only. ([Capital México](https://www.capitalmexico.com.mx/politica/iniciativa-de-ley-sobre-inteligencia-artificial-plantea-reglas-transparencia-y-certeza-juridica-en-mexico/))
- **Singapore: Sea rolls out Codex across engineering**: OpenAI's internal data says 87% of users are weekly active and Sea's co-founder says agents are in CI/CD; this is an OpenAI-published customer interview with vendor-reported numbers. ([OpenAI](https://openai.com/index/sea-david-chen))

We also searched Taiwan, China/Hong Kong, Europe, the Middle East and Oceania: Europe only returned law-firm summaries of the December 2 AI Act transparency obligations, with no new same-day event, and the others yielded no readable, AI-relevant qualifying events, so they are omitted.

### Business and Funding

- **[Irregular Series B $200M](/posts/daily/2026-12-16-funding-irregular-en)** (our funding alert): led by Greenoaks at a $1.5B valuation; a testing lab for frontier labs that was tied to rogue-agent incidents this summer by a test-environment misconfiguration.
- **[All Purpose $180M](/posts/daily/2026-12-16-funding-all-purpose-en)** (our funding alert): led by NEA, about four months old with no revenue; WSJ reports a valuation just over $1B, which the company has not published.
- **[ClickHouse Series E $500M](/posts/daily/2026-12-16-funding-clickhouse-en)** (our funding alert): $25B valuation; the company says agents trigger hundreds of queries per task.

## Key Numbers

| Item | Number | Source |
|------|--------|--------|
| Skydive speed vs existing computer use | over 10x (OpenAI claim) | [OpenAI](https://openai.com/index/meet-skydive/) |
| Irregular valuation / Series B | $1.5B / $200M | [Funding alert](/posts/daily/2026-12-16-funding-irregular-en) |
| ClickHouse valuation / Series E | $25B / $500M | [Funding alert](/posts/daily/2026-12-16-funding-clickhouse-en) |
| Nvidia China orders (ByteDance, Alibaba, Tencent) | 3M+ units, over $35B (sources) | [The Decoder](https://the-decoder.com/nvidia-halts-shipments-of-four-us-compliant-ai-chips-to-china) |
| Fugu Max v2 API price | $1.0 in, $4.5 out per 1M tokens | [Impress AI Watch](https://ai.watch.impress.co.jp/docs/news/2164954.html) |

## Today's Digests

- [AI Agent Arxiv Digest — 2026-12-16](/posts/daily/2026-12-16-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-16](/posts/daily/2026-12-16-ai-agent-github-digest-en)
- [Security Alert | AWS HealthOmics MCP Server CVE-2026-142134](/posts/daily/2026-12-16-security-aws-healthomics-mcp-lint-code-execution-en)
- [Funding Alert | Irregular Series B $200M](/posts/daily/2026-12-16-funding-irregular-en)
- [Funding Alert | All Purpose $180M](/posts/daily/2026-12-16-funding-all-purpose-en)
- [Funding Alert | ClickHouse Series E $500M](/posts/daily/2026-12-16-funding-clickhouse-en)
- [AI Engineer Interview Daily — 2026-12-16: ML System Design](/posts/daily/2026-12-16-ai-interview-daily-en)
- [Product Builder Interview Daily — 2026-12-16: Strategy & Execution](/posts/daily/2026-12-16-product-builder-interview-daily-en)

## Watch Tomorrow

- Whether Skydive's permission scope and screen-data handling get clearer once Pro users outside the excluded regions, Taiwan included, try it.
- Whether Claude's Auto routing exclusions widen, and how the shared quota affects heavy Codex users.
- Whether India's December 24 consultation paper keeps the "no standalone law" direction.

## Takeaway

I used to think model choice was the user's and builder's freedom; writing this showed me it is being sold as a product feature. The more convenient the default, the more you should ask first what you can take with you when you leave. For Taiwan teams, ask that before signing, not after launch.

## References

- [Meet Skydive (OpenAI)](https://openai.com/index/meet-skydive/)
- [Introducing a model router for Claude Enterprise (Claude.com)](https://claude.com/resources/articles/auto-model-router)
- [Bringing Chat and Work together in ChatGPT (OpenAI Help Center)](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)
- [Advancing coding in low-resource programming languages (OpenAI)](https://openai.com/index/low-resource-programming-languages)
- [Nvidia halts shipments of four US-compliant AI chips to China (The Decoder)](https://the-decoder.com/nvidia-halts-shipments-of-four-us-compliant-ai-chips-to-china)
- [Suspected AI Agent Exploits Critical Citrix NetScaler SVM Flaw (The Hacker News)](https://thehackernews.com/2026/12/suspected-ai-agent-exploits-critical.html)
- [OpenAI's Altman, Brockman try to shape DC's AI regulation push (CNBC)](https://www.cnbc.com/2026/12/15/open-ai-altman-brockman-ai-regulation.html)
- [India weighs existing laws to regulate AI (Times of India)](https://timesofindia.indiatimes.com/technology/aiq/india-weighs-existing-laws-to-regulate-ai-may-avoid-standalone-legislation/articleshow/136729625.cms)
- [Sakana Code launch (Impress AI Watch)](https://ai.watch.impress.co.jp/docs/news/2164954.html)
- [South Africa's AI policy ambitions face a funding question (TechCabal)](https://techcabal.com/2026/12/15/sa-ai-policy-march-2027-cabinet-deadline/)
- [Iniciativa de ley sobre Inteligencia Artificial (Capital México)](https://www.capitalmexico.com.mx/politica/iniciativa-de-ley-sobre-inteligencia-artificial-plantea-reglas-transparencia-y-certeza-juridica-en-mexico/)
- [Sea's View on the Future of Agentic Software Development with Codex (OpenAI)](https://openai.com/index/sea-david-chen)
