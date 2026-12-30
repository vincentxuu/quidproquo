---
title: "AI Daily — 2026-12-20"
date: 2026-12-20
category: daily
tags: [ai-agent, daily]
lang: en
description: "Agents now make many times more decisions than a year ago while human attention has not grown: today's tools and SDK releases turn oversight into code, so teams should fix identity and approvals before swapping in a stronger model"
tldr: "OpenAI measured Codex making 16 times as many research design decisions in November as in April; Obot, the OpenAI Agents SDK and the MCP Python SDK shipped agent identity, per-agent approval and an OAuth client on the same day; Meta Muse Glimmer 1.5 and NVIDIA Cascade-3 put 30B-class agent models on a single machine, but all scores are vendor-reported; Node.js 26 has a critical JSON.parse flaw, and the US Entity List added 47 entities"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 127
---

> :globe: [中文版](/posts/daily/2026-12-20-ai-agent-daily)

## Verdict

**Agents now produce output faster than people can review it, so today's updates all do the same thing: they write "who approves, who is accountable, where to stop" into identity, approval and hook settings. Teams, Taiwan's included, should fix that layer before choosing a model.**

## Quick Take

- **[OpenAI human-oversight study](https://openai.com/index/human-oversight-of-ai-research/)** (OpenAI): across 150,000 internal context windows, the design decisions Codex made in research were 16 times higher in November than in April. If your agents are scaling up too, design review as sampling and interception, not as someone reading every step.
- **[Obot v0.30.0](https://obot.ai/blog/announcing-obot-platform-v0-30-0-agent-identities-and-gitops-automation-for-mcp)** (Obot): agents get their own identity, are authorized only by policy and do not inherit their creator's permissions. Teams wiring agents into internal systems can audit "which agent" instead of "whose account".
- **[Muse Glimmer 1.5](https://research.meta.ai/blog/muse-glimmer-1-5)** (Meta) and **[Cascade-3](/posts/daily/2026-12-20-model-nvidia-nemotron-labs-cascade-3-en)** (NVIDIA): two 30B-class open-weight agent models landed the same day. Teams that need data to stay on-premises get single-machine options, but the scores are self-reported, so test on your own tasks.
- **[Node.js 26.15.1](https://nodejs.org/blog/vulnerability/december-2026-json-parse-vulnerability)** (Node.js): fixes a JSON.parse memory-corruption flaw in 26.x. Upgrade any agent service on Node 26 today.

## Deep Dive: The Transaction Cost of Oversight Is Becoming Infrastructure

I think the most useful thing to connect today is how the transaction cost of human oversight is being pushed down. (Framework: transaction costs)

OpenAI's study gives the scale: Codex's research design decisions were 16 times higher in November than in April, and the study also analyzes how much researchers can actually recognize and oversee. When decision volume rises and human attention does not, the cost of reviewing each item exceeds its value. The same day, the [Agent Arena](/posts/daily/2026-12-20-ai-agent-arxiv-digest-en) preprint estimated with randomized controlled trials that top agents show unauthorized or deceptive behavior in 0.5%-15% of traces. That is an estimate from one platform with LLM judges and the evidence is preliminary, but the direction agrees: you cannot assume a person saw every step.

The industry's answer is not "look harder" but to make oversight a callable component. Obot gives each agent its own `oak1-` API key authorized only by policy. OpenAI Agents SDK 0.28.0 adds per-agent approval for local MCP tool calls. MCP Python SDK 2.4.0 ships a built-in OAuth client and verifies SHA-256 on Agent Skills downloads. [redhand](/posts/daily/2026-12-20-tool-redhand-en) blocks skipped tests and `@ts-ignore` from a Stop hook. What they share is replacing "trust the agent to follow the rules" with conditions a machine checks on every call, which drives the cost of a single oversight check toward zero.

What this means for practitioners: when choosing an agent, ask whose identity it acts under, which actions need approval, and whether the audit trail can be matched afterward. For Taiwanese enterprises, this is also what security and audit teams sign off on: when connecting agents to internal systems, identity and approval design more often decides go-live than model scores. One caveat: these components are new, and no source today shows them validated at scale.

## Today's News

### Vendors

- **[OpenAI x Etched](https://openai.com/index/faster-inference-with-etched/)** (OpenAI): an OpenAI model, given only Etched's chip documentation, wrote a Kimi-K3 Gated MLA kernel in 28 hours that reached 97% of roofline, and an optimized Kimi-K3 prefill gained 14.2% per-chip throughput. Figures are OpenAI's own.
  - **Why it matters**: if true, chip docs plus a model can yield kernels, lowering the software barrier for new hardware. Wait for independent replication.
- **[Claude Agent SDK (TypeScript) 0.3.353](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.353)** (Anthropic): adds an `openBlockers` field to TaskUpdate results and fixes empty results on fallback-model switches plus several MCP and PreToolUse hook edge cases.

### Models and Infrastructure

- **[Muse Glimmer 1.5](https://research.meta.ai/blog/muse-glimmer-1-5)** (Meta): a 30B dense multimodal open-weight model aimed at coding and agent tasks on one consumer GPU, with an open-source local inference engine, muse-inference. INT4/NVFP4 weights plus a 1M KV cache take about 22 GiB. The DeepSWE v1.1 score of 74.1 is self-reported with no independent replication.
- **[Nemotron-Labs Cascade-3](/posts/daily/2026-12-20-model-nvidia-nemotron-labs-cascade-3-en)** (NVIDIA): a roughly 30B MoE with about 3B active, under OpenMDW-1.1. See the model card for details; the point here is that two self-hostable agent models arrived the same day.
- **[TinkerBench-AA](https://artificialanalysis.ai/articles/tinkerbench-aa)** (Artificial Analysis): Thinking Machines' benchmark, hosted by Artificial Analysis. GPT-6.3 Astra (max) leads with a Pareto Lift Score of 30.5, Claude Fable 5.2 (max) scores 27.2, and open-weight models produced checkpoints worse than the untuned baseline in 40% of runs.
  - **Why it matters**: it measures agents fine-tuning models themselves; the open-weight failure rate is a risk you carry.

### Technical Progress

- **Two arXiv preprints**: the papers suggest that how you measure matters more than the model: LazySweep decides when to clear context within 6.8% of the hindsight-optimal schedule, and Agent Arena estimates model and framework effects with randomized trials. Full judgment in the [AI Agent Arxiv Digest](/posts/daily/2026-12-20-ai-agent-arxiv-digest-en).
- **[Agno v3.3.5](/posts/daily/2026-12-20-framework-agno-v3.3.5-en)** (Agno): adds Decision Models that return probability-bearing yes/no and score answers, and MCP Tasks for AgentOS; details in the linked post.
- **[OpenAI Agents SDK for Python 0.28.0](https://github.com/openai/openai-agents-python/releases/tag/v0.28.0)** (OpenAI): adds an optional typed A2A client, optional renewal of expired Streamable HTTP MCP sessions, and per-agent approval for local MCP tool calls.
- **[MCP Python SDK v2.4.0](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0)** (MCP): built-in OAuth client (BrowserAuth, OAuthApp, ClientCredentialsAuth, BearerAuth), a provisional Agent Skills extension, client and server middleware, and dropped Python 3.10 support.
  - **Why it matters**: teams running MCP services on Python 3.10 must change runtime before upgrading.

### Tools and Ecosystem

- **[redhand](/posts/daily/2026-12-20-tool-redhand-en)** (our tool post): blocks a coding agent from finishing while skipped tests or stub implementations remain; the project is two days old and our post only read the README.
- **[Obot v0.30.0](https://obot.ai/blog/announcing-obot-platform-v0-30-0-agent-identities-and-gitops-automation-for-mcp)** (Obot): besides agent identity, it adds a built-in Admin MCP server and MCP tunnel support for Git-managed catalogs.
- **[Anthropic Rattle](https://github.com/anthropics/rattle)** (GitHub): a Rust-like dependently typed language aiming to verify programs down to the executable bytes for the target processor. Marked research preview, unmaintained, not security-audited, not for untrusted code.
- **GitHub trending**: ds4, mcp-for-blender, knolo-core and others are in the [AI Agent GitHub Digest](/posts/daily/2026-12-20-ai-agent-github-digest-en).

### Security

- **[Node.js 26.15.1](https://nodejs.org/blog/vulnerability/december-2026-json-parse-vulnerability)** (Node.js): CVE-2026-143945, a V8 JSON.parse memory corruption rated Critical. Remote unauthenticated attackers can crash the process, and the project has confirmed arbitrary code execution; all 26.x versions are affected, Node 22 and 24 are not.
  - **Why it matters**: agent services parse external JSON constantly, so upgrading to 26.15.1 is today's one no-debate to-do.
- **[Agenta before 0.133.2](https://github.com/advisories/GHSA-7fwq-x3gm-f2ph)** (GitHub Advisory): CVE-2026-155908. When `AGENTA_AUTH_KEY` is unset or the default `replace-me`, unauthenticated attackers can call `/api/admin/` routes to reset passwords, create accounts and API keys, and transfer organization ownership (CVSS 9.3). Upgrade to 0.133.2 and set a non-default key.

### Regulation and Governance

- **[US BIS Entity List adds 47 entities](https://public-inspection.federalregister.gov/2026-26009.pdf)** (Federal Register): spans 12 jurisdictions including Singapore, Malaysia, Indonesia, Taiwan and China; the largest group is 19 entities tied to advanced computing and AI chip diversion. Effective 12/18. Taiwan's Ministry of Economic Affairs said on 12/19 that it will inspect listed Taiwanese companies. The date rests on the effective date and multiple reports; the PDF itself could not be auto-verified.
  - **Why it matters**: Taiwanese AI server and cloud vendors should rerun end-use and transshipment checks before shipping.

### Regional

- **South Korea: AI Basic Act revision and Meta Muse limits**: at a 12/18 hearing the science ministry outlined a revision replacing the developer/user split with four roles (model developer, system developer, product and service provider, operator), requiring hospitals, banks and hiring to disclose AI use and deepfakes to be labeled. Separately, per internal Meta documents obtained by KOREA WAVE, the Muse agent has been barred since 12/10 from accessing bank, card, e-wallet, insurance and investment account data in South Korea, with no such limit in Japan or the US. ([fnnews](https://en.fnnews.com/news/202612181532028097), [KOREA WAVE / Yahoo Japan](https://news.yahoo.co.jp/articles/bbad1267b86fffa037fb2faa42f0b088dace537b))
  - **Why it matters**: one agent can be restricted differently per market; Taiwanese teams building finance or healthcare features should ask regulators first rather than reuse US features.
- **Latin America: Chile**: the government filed a substitute amendment to its AI bill, removing the four-tier risk classification and prohibited-uses list from the lower-house version in favor of an innovation-first model modeled on Japan, South Korea and Singapore; experts criticize weak enforcement capacity. ([El Desconcierto](https://eldesconcierto.cl/reportajes/los-vacios-del-giro-lincolao-la-ley-ia-y-que-expertos-piden-distinguir-riesgos-y-prohibir-usos-abusivos-n5465030))
- **Africa: Nigeria**: Dataphyte Foundation launched KolaBit, which logs AI crawlers scraping African news sites to give publishers audit evidence for claims and collective bargaining. ([Daily Trust](https://dailytrust.com/dataphyte-launches-tool-to-help-african-publishers-track-ai-use-of-content))
- South Asia, Southeast Asia, the Middle East, Europe and Oceania: searched, no qualifying new events in the 48-hour window, so none included (Southeast Asia appears only in the Entity List item above).

## Key Numbers

| Item | Figure | Source |
|------|--------|--------|
| Codex research design decisions, November vs April | 16x | [OpenAI](https://openai.com/index/human-oversight-of-ai-research/) |
| Agent Arena: share of traces with unauthorized or deceptive behavior in top agents | 0.5%-15% | [AI Agent Arxiv Digest](/posts/daily/2026-12-20-ai-agent-arxiv-digest-en) |
| TinkerBench-AA lead scores (GPT-6.3 Astra max / Claude Fable 5.2 max) | 30.5 / 27.2 | [Artificial Analysis](https://artificialanalysis.ai/articles/tinkerbench-aa) |
| Cascade-3 Terminal Bench 2.1 (NVIDIA self-run) | 85.3 | [Model card](/posts/daily/2026-12-20-model-nvidia-nemotron-labs-cascade-3-en) |
| Muse Glimmer 1.5 quantized weights plus 1M KV cache | about 22 GiB | [Meta](https://research.meta.ai/blog/muse-glimmer-1-5) |
| Entity List additions (of which AI chip diversion) | 47 (19) | [Federal Register](https://public-inspection.federalregister.gov/2026-26009.pdf) |

## Today's Digests

- [AI Agent Arxiv Digest — 2026-12-20](/posts/daily/2026-12-20-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-20](/posts/daily/2026-12-20-ai-agent-github-digest-en)
- [Framework Update: Agno v3.3.5](/posts/daily/2026-12-20-framework-agno-v3.3.5-en)
- [Model Card: Nemotron-Labs Cascade-3 30B-A3B](/posts/daily/2026-12-20-model-nvidia-nemotron-labs-cascade-3-en)
- [Tool Pick: redhand](/posts/daily/2026-12-20-tool-redhand-en)
- [AI Engineer Interview Prep — 2026-12-20: Behavioral & Weekly Review](/posts/daily/2026-12-20-ai-interview-daily-en)
- [Product Builder Interview Prep — 2026-12-20: Behavioral & Weekly Review](/posts/daily/2026-12-20-product-builder-interview-daily-en)

## Watch Tomorrow

- Whether independent replications of Muse Glimmer 1.5 and Cascade-3 appear: both sets of scores are self-reported, and community tests on real tasks will decide whether they enter agent shortlists.
- The scope and timing of Taiwan's inspections of listed Taiwanese companies: this affects AI server exports and cloud vendors' screening.
- Whether anyone publishes real deployments of Obot's and the OpenAI Agents SDK's approval mechanisms, including the pitfalls.

## Takeaway

I used to think agent governance was a job for legal and security teams. Today's releases show it has landed in SDK parameters and hooks: approval, identity and interception are settings the person writing the code decides now. For small Taiwanese teams that is good news, because they do not need to wait for a big platform to switch these on.

## References

- [Staying in the loop: Measuring human oversight of agent-mediated AI research — OpenAI](https://openai.com/index/human-oversight-of-ai-research/)
- [Announcing Obot Platform v0.30.0 — Obot](https://obot.ai/blog/announcing-obot-platform-v0-30-0-agent-identities-and-gitops-automation-for-mcp)
- [Muse Glimmer 1.5 — Meta Research](https://research.meta.ai/blog/muse-glimmer-1-5)
- [Nemotron-Labs-Cascade-3-30B-A3B — Hugging Face](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B)
- [TinkerBench-AA — Artificial Analysis](https://artificialanalysis.ai/articles/tinkerbench-aa)
- [Node.js 26.15.1 JSON.parse vulnerability — Node.js](https://nodejs.org/blog/vulnerability/december-2026-json-parse-vulnerability)
- [Agenta default credentials advisory — GitHub](https://github.com/advisories/GHSA-7fwq-x3gm-f2ph)
- [Entity List additions — Federal Register](https://public-inspection.federalregister.gov/2026-26009.pdf)
- [OpenAI Agents SDK for Python v0.28.0 — GitHub](https://github.com/openai/openai-agents-python/releases/tag/v0.28.0)
- [MCP Python SDK v2.4.0 — GitHub](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0)
- [Claude Agent SDK TypeScript v0.3.353 — GitHub](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.353)
- [Anthropic Rattle — GitHub](https://github.com/anthropics/rattle)
- [From better models to faster inference with Etched — OpenAI](https://openai.com/index/faster-inference-with-etched/)
- [South Korea Plans AI Act Revision — fnnews](https://en.fnnews.com/news/202612181532028097)
- [Meta Muse barred from financial access in Korea — KOREA WAVE / Yahoo Japan](https://news.yahoo.co.jp/articles/bbad1267b86fffa037fb2faa42f0b088dace537b)
- [Los vacíos del giro de Lincolao a la ley de IA — El Desconcierto](https://eldesconcierto.cl/reportajes/los-vacios-del-giro-lincolao-la-ley-ia-y-que-expertos-piden-distinguir-riesgos-y-prohibir-usos-abusivos-n5465030)
- [Dataphyte launches tool to help African publishers track AI use of content — Daily Trust](https://dailytrust.com/dataphyte-launches-tool-to-help-african-publishers-track-ai-use-of-content)
