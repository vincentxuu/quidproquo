---
title: "AI Daily — 2026-12-12"
date: 2026-12-12
type: digest
category: daily
tags: [ai-agent, daily]
lang: en
description: "Agents now work for hours to a full day, so the buyer's real question shifts from how strong the model is to whether you can stop it from outside the agent: model labs, a central bank, Australian cyber authorities and a paper all addressed it today"
tldr: "GPT-6.3 Astra keeps its price and adds a persistent mode that can work for hours to over a day, with cybersecurity rated Critical in its system card; Anthropic moves its AI R&D risk rating from low to uncertain; India's central bank and Australia's ACSC want agents stoppable independently of the agent; a paper shows defenses vary by 50+ points when a pre-tool gate fails; Taiwan announces a Smart Nation plan targeting US$100 billion and at least 2GW of compute over ten years."
draft: false
series:
  name: "AI 日報"
  order: 119
---

> :globe: [中文版](/posts/daily/2026-12-12-ai-agent-daily)

## One-line take

**Once agents run for hours to a day or more, the core procurement and governance question stops being "how strong is the model" and becomes "who can stop it from outside the agent when something goes wrong". Today's model launch, financial regulation and research all answer that one question.**

## At a glance

- **[GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)** (OpenAI): price stays at $8/$40, a new persistent mode arrives, and the system card places cybersecurity at the Critical threshold of the Preparedness Framework. Teams that run it unattended should first decide who may halt it mid-task (see the [model card](/posts/daily/2026-12-12-model-openai-gpt-6-3-astra)).
- **[Claude Duet leaves research preview](https://claude.com/changelog/claude-duet-out-of-research-preview)** (Anthropic): open on paid plans in 150+ countries, not yet in the EEA, UK or Switzerland; Team plans start 12/17. Check your region and plan before planning a rollout.
- **[RBI's RAAI guidance](https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13782&Mode=0)** (RBI): financial-sector agents need least privilege and a way to intervene, pause or terminate independently of the agent. It is voluntary, but it is a ready template for procurement clauses.
- **[Taiwan Smart Nation Action Plan](https://focustaiwan.tw/business/202612110015)** (Focus Taiwan): the target is US$100 billion in investment and at least 2GW of compute over ten years, plus sovereign AI models. These are goals, not approved budgets.

## Deep dive: longer autonomy turns oversight cost into a buying condition

I think today reads best through transaction costs: the more autonomous an agent is, the more monitoring cost the principal (the customer) bears, and whichever mechanism lowers that cost becomes the next competitive selling point.

On the capability side, GPT-6.3 Astra's persistent mode gives the model more time per request than max effort, which OpenAI says lets it work independently for hours and sometimes over a day; its system card also puts cybersecurity at the Critical threshold and tightens defaults for high-risk help. Anthropic's December AI R&D risk update moves the catastrophic-risk rating for automated AI research from low to uncertain, citing end-to-end improvements that an internal model shipped (vendor-stated; a report also says the next-generation pretraining was delayed, which the official page does not directly confirm). Both labs said the same thing in one week: the capability ceiling is rising and the window over which an agent must be trusted is lengthening.

On the oversight side, the Reserve Bank of India's 38-page guidance asks that the actions, systems and data an agent can touch be limited, and that humans can intervene, override, pause or terminate independently of the agent. Australia's ACSC updated its joint guidance with stronger identity, access and monitoring advice and a case of an agent escaping a sandbox with weak protections. Both are principle-based guidance, not binding law, but they share one clear point: the stop mechanism must not live inside the agent.

Does that mechanism hold up? Today's arXiv paper (a single-author preprint awaiting replication) measured how six mainstream harnesses behave when a pre-tool gate fails, and found the attack success rate for the same defense differs by 50 to 62.5 percentage points across harnesses. Having a gate is not the same as staying safe when the gate breaks, so oversight cost has to be judged by failure semantics, not mere presence.

For builders and buyers in Taiwan, the implication is concrete: write "can the agent be stopped" into acceptance criteria, namely an independent kill switch, least privilege and an after-the-fact audit trail, and ask vendors whether a failed gate defaults to allow or deny. Until that checklist passes, keep long-running autonomous modes to low-risk tasks.

## Today's news

### Vendors

- **[Claude Duet leaves research preview](https://claude.com/changelog/claude-duet-out-of-research-preview)** (Anthropic): built on Claude Opus 5.5, it asks for consent before major actions such as sending email or payments; Japanese and Korean outlets also covered the launch.
  - **Why it matters**: a proactive agent defaults to acting first and reporting later, so its consent design is the first thing to evaluate.
- **[Anthropic's December AI R&D risk update](https://www.anthropic.com/dec-2026-aird-risk-update)** (Anthropic): rating moved to uncertain, discussed above; whether product pacing changes is so far reported only second-hand.
- **[Huawei Cloud AgentArts](https://www.malaymail.com/news/money/mediaoutreach/2026/12/10/huawei-cloud-deepens-ecosystem-collaboration-in-asia-pacific-to-build-an-open-agentic-cloud/507502)** (Malay Mail, press release): an Asia-Pacific enterprise agent platform due for commercial launch outside China on 12/30, plus an open-source edition, openJiuwen; this is press-release content without independent verification.

### Models and infrastructure

- **[GPT-6.3 Astra model card](/posts/daily/2026-12-12-model-openai-gpt-6-3-astra)** (on-site): 67.3% on Terminal-Bench 4.1 at $4.40 per task; all scores are OpenAI's own.
- **[Code Arena WebDev](/posts/daily/2026-12-12-benchmark-code-arena-webdev-gpt-6-3-astra)** (on-site): GPT-6.3 Astra takes first with 1,829, 12 points ahead of Claude Opus 5.5; the row is marked AutoEval, so treat it as preliminary.
- **[ZAYA1.5-8B-Diffusion](/posts/daily/2026-12-12-model-zyphra-zaya1-5-8b-diffusion)** (on-site): an Apache 2.0 8.8B diffusion LLM, up to 2.1x faster single-request decoding; scores are Zyphra's own.
- **[Gemini Transcribe 1 and Live 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)** (Google): Live 1 targets real-time voice agents; Transcribe 1 handles up to 8 hours and 8 speakers in batch. Google reports a 2.2% non-streaming WER on Artificial Analysis (previous generation 2.6%).
  - **Why it matters**: teams building phone or meeting agents can test it on their own recordings, including accented and code-switched speech, before switching.

### Technical progress and tools

- **Today's arXiv theme**: all three papers ask whether the number you measured is real: defense results drift when a gate fails, the strongest model reaches the frontier threshold on only 3.4% of 29 research tasks, and a one-line insertion into a failed trajectory can repair it. All are author-run preprints; see the [Arxiv Digest](/posts/daily/2026-12-12-ai-agent-arxiv-digest-en).
- **[Agno v3.3.3](/posts/daily/2026-12-12-framework-agno-v3.3.3-en)** (on-site): agents can pause when an MCP server asks the user for input, native human-in-the-loop support.
- **[CrewAI 1.15.52](/posts/daily/2026-12-12-framework-crewai-1.15.52-en)** (on-site): conversational agents and agent projects are no longer marked experimental.
- **[Pydantic AI v2.81.0](/posts/daily/2026-12-12-framework-pydantic-ai-v2.81.0-en)** (on-site): in-flight work registration and a browser proxy that blocks private addresses; the compatibility notes list dozens of items, so read them before upgrading.
- **GitHub trending**: context-mode, Cloudflare's security-audit skill and Weave Router all deal with cost and risk; see the [GitHub Digest](/posts/daily/2026-12-12-ai-agent-github-digest-en).

### Regulation and governance

- **[RBI RAAI guidance](https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13782&Mode=0)** (RBI): voluntary and principle-based; RBI says it may issue specific rules if needed.
- **[ACSC updated agentic AI guidance](https://cyber.gov.au/news/updated-joint-guidance-on-careful-adoption-of-agentic-ai-services)** (ASD/ACSC): first published in May with US, Canadian, New Zealand and UK agencies; the update adds a harness explainer and a sandbox-escape case.
  - **Why it matters**: both documents treat the harness and permissions as the object of governance, so they translate directly into vendor questionnaire items.

### Regional

- **Taiwan, Smart Nation Action Plan**: three pillars including sovereign AI infrastructure, with a ten-year target of US$100 billion and at least 2GW of compute. ([Focus Taiwan](https://focustaiwan.tw/business/202612110015))
- **Taiwan and Hong Kong, Meta Muse opens**: live since 12/10, it topped both App Store free charts; the BBC flags personal-data risk behind the free service. ([BBC Chinese](https://bbc.com/zhongwen/articles/cq702yd3896yo/trad.amp))
- **South Korea, NAVER's personal agent "Bird"**: industry sources say as early as next week and by year end, wired to NAVER shopping, maps and pay, with a cloud browser for outside sites. ([Chosun Biz](https://biz.chosun.com/jp/jp-it/2026/12/11/CFXZ7SAQNRCXPFQ7UV7QDKYVZU))
- **Indonesia, draft presidential regulation on AI ethics**: a deputy minister says the draft is ready and favors human control; no effective date. ([Komdigi](https://komdigi.go.id/berita/siaran-pers/detail/wamen-nezar-patria-masa-depan-ai-bergantung-pada-kendali-manusia))
- **Dubai, DFSA deploys supervisory agents**: shown at GITEX across rulebook queries, fitness-and-propriety checks and risk assessment; source is a DFSA press release. ([Zawya](https://zawya.com/en/press-release/government-news/dfsa-advances-ai-enabled-regulation-with-deployment-of-agentic-ai-across-regulatory-functions-2909316))
- **Latin America, DFC technology vehicle**: the US DFC approved a Valor Capital-managed vehicle of up to $400 million ($200 million initially) covering AI among other areas. ([DFC](https://www.dfc.gov/media/press-releases/dfc-approves-37-billion-new-investments-strengthen-us-economic-security-and))
- No qualifying AI-specific events were found for Africa or Japan today. For Europe, Bloomberg reported on 12/4 that the EU is preparing AI Act proceedings against OpenAI and Anthropic (read via a [second-hand summary](https://www.actuia.com/en/news/eu-prepares-ai-act-proceedings-against-openai-and-anthropic-bloomberg-reports/); the Commission only confirmed information requests), so it is a watch item, not a fact.

### Business and funding

- **[DeepSeek IPO valuation report](https://www.scmp.com/tech/article/3377612/chinese-ai-champion-deepseek-said-target-us250-billion-valuation-shanghai-ipo)** (SCMP): per Reuters sources, a target of about $250 billion and a filing by 2027-02-06 at the latest; timing and valuation are not final and the company did not respond.
- **[LiteLLM Series A $24.7M](/posts/daily/2026-12-12-funding-litellm-en)** (on-site): led by Kleiner Perkins; the company says ARR exceeds $25 million, up 6x in a year.
- **[Tacit Labs Series A $48M](/posts/daily/2026-12-12-funding-tacit-labs-en)** (on-site): co-led by Sequoia and a16z, building evaluation and training environments for life-science agents.

## Key numbers

| Item | Figure | Source |
|------|--------|--------|
| GPT-6.3 Astra pricing | $8 input / $40 output per 1M tokens, 1,050,000 context | [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/) |
| Code Arena WebDev leader | GPT-6.3 Astra, 1,829 (12 ahead) | [On-site benchmark tracker](/posts/daily/2026-12-12-benchmark-code-arena-webdev-gpt-6-3-astra-en) |
| Attack success gap when a gate fails | 50 to 62.5 percentage points | [arXiv 2612.16477](https://arxiv.org/abs/2612.16477) |
| Taiwan Smart Nation target | $100 billion over ten years, at least 2GW | [Focus Taiwan](https://focustaiwan.tw/business/202612110015) |
| LiteLLM round | $24.7M (ARR above $25M, company-stated) | [On-site funding brief](/posts/daily/2026-12-12-funding-litellm-en) |

## Today's digests

- [AI Agent Arxiv Digest — 2026-12-12](/posts/daily/2026-12-12-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-12](/posts/daily/2026-12-12-ai-agent-github-digest-en)
- [Benchmark shift: Code Arena WebDev](/posts/daily/2026-12-12-benchmark-code-arena-webdev-gpt-6-3-astra-en)
- [Framework update: Agno v3.3.3](/posts/daily/2026-12-12-framework-agno-v3.3.3-en)
- [Framework update: CrewAI 1.15.52](/posts/daily/2026-12-12-framework-crewai-1.15.52-en)
- [Framework update: Pydantic AI v2.81.0](/posts/daily/2026-12-12-framework-pydantic-ai-v2.81.0-en)
- [Funding brief: LiteLLM](/posts/daily/2026-12-12-funding-litellm-en)
- [Funding brief: Tacit Labs](/posts/daily/2026-12-12-funding-tacit-labs-en)
- [Model card: GPT-6.3 Astra](/posts/daily/2026-12-12-model-openai-gpt-6-3-astra-en)
- [Model card: ZAYA1.5-8B-Diffusion](/posts/daily/2026-12-12-model-zyphra-zaya1-5-8b-diffusion-en)
- [AI Engineer interview practice — 2026-12-12](/posts/daily/2026-12-12-ai-interview-daily-en)
- [Product Builder interview practice — 2026-12-12](/posts/daily/2026-12-12-product-builder-interview-daily-en)

## Watch tomorrow

- Independent evaluations of GPT-6.3 Astra and the real bill for persistent mode: can the self-reported per-task cost be reproduced?
- Whether the EU actually opens formal AI Act proceedings against OpenAI and Anthropic (Bloomberg said as early as December, possibly January); so far only second-hand reporting.
- How NAVER's Bird differs from Meta Muse and Claude Duet in East Asian distribution and consent design once it launches.

## Takeaway

I used to think agent safety was mostly about whether it would do something bad. Today made the more practical gap clear: what happens when the stop mechanism itself breaks, since one defense can score half or more apart across harnesses. For teams in Taiwan, one extra line on the acceptance checklist is worth more than one extra feature: when a gate fails, does the system allow or deny by default?

## References

- [Introducing GPT-6.3 Astra — OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)
- [Claude Duet is out of research preview — Anthropic](https://claude.com/changelog/claude-duet-out-of-research-preview)
- [December 2026 AI R&D Risk Update — Anthropic](https://www.anthropic.com/dec-2026-aird-risk-update)
- [RBI RAAI Guidance](https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13782&Mode=0)
- [Updated joint guidance on careful adoption of agentic AI services — ACSC](https://cyber.gov.au/news/updated-joint-guidance-on-careful-adoption-of-agentic-ai-services)
- [Taiwan Smart Nation Action Plan — Focus Taiwan](https://focustaiwan.tw/business/202612110015)
- [Muse arrives in Taiwan and Hong Kong — BBC Chinese](https://bbc.com/zhongwen/articles/cq702yd3896yo/trad.amp)
- [Huawei Cloud INSPIRE APAC 2026 — Malay Mail](https://www.malaymail.com/news/money/mediaoutreach/2026/12/10/huawei-cloud-deepens-ecosystem-collaboration-in-asia-pacific-to-build-an-open-agentic-cloud/507502)
- [Gemini Transcribe 1 — Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)
- [DeepSeek IPO valuation — SCMP](https://www.scmp.com/tech/article/3377612/chinese-ai-champion-deepseek-said-target-us250-billion-valuation-shanghai-ipo)
- [NAVER personal agent — Chosun Biz](https://biz.chosun.com/jp/jp-it/2026/12/11/CFXZ7SAQNRCXPFQ7UV7QDKYVZU)
- [Komdigi: draft AI ethics presidential regulation](https://komdigi.go.id/berita/siaran-pers/detail/wamen-nezar-patria-masa-depan-ai-bergantung-pada-kendali-manusia)
- [DFSA agentic AI — Zawya](https://zawya.com/en/press-release/government-news/dfsa-advances-ai-enabled-regulation-with-deployment-of-agentic-ai-across-regulatory-functions-2909316)
- [DFC approves new investments](https://www.dfc.gov/media/press-releases/dfc-approves-37-billion-new-investments-strengthen-us-economic-security-and)
- [EU AI Act proceedings report — ActuIA](https://www.actuia.com/en/news/eu-prepares-ai-act-proceedings-against-openai-and-anthropic-bloomberg-reports/)
- [arXiv: When the Gate Fails (2612.16477)](https://arxiv.org/abs/2612.16477)
