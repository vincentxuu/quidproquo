---
title: "AI Daily — 2026-12-10"
date: 2026-12-10
type: digest
category: daily
tags: [ai-agent, daily]
lang: en
description: "The agent bottleneck is shifting from model capability to measurement and governance: data agents report noise as findings, long-horizon context evals cannot tell 'not kept' from 'not readable,' office agents fail at asking people — while attackers already run agents end-to-end through infiltration and payout. Taiwan's remaining gap is application-layer evaluation and agent governance"
tldr: "Three arXiv papers show agent-eval holes live in measurement design (statistical multiplicity, context access privilege, the collaboration gap); Group-IB reconstructed an AI agent spending 54 hours inside a financial firm reaching 15.6M records, exposing the time gap between split cyber and fraud defenses; Perplexity's Jan 22 Claude 4.5 sunset shows channels set their own lifecycle clocks; Taiwan was named the 'Machine Room of Global AI' — hardware strength aside, the gap to fill is evaluation and governance."
draft: false
series:
  name: "AI 日報"
  order: 117
---

> :globe: [中文版](/posts/daily/2026-12-10-ai-agent-daily)

## One-line take

**The bottleneck for adopting agents has moved from model capability to measurement and governance: get the evaluations right (statistical correction, late-bound probes, collaboration tasks), govern permissions, keys and channel lifecycles — then talk about switching models. For Taiwan, alongside its hardware position, the gap to fill is exactly this application-layer evaluation and agent-governance capability.**

## At a glance

- **[Group-IB: an AI agent inside a financial firm](/posts/daily/2026-12-10-security-group-ib-heist-on-autopilot-ai-agent-breach-en)** (Security alert): an agent operated inside a financial institution for 54 hours, wrote 2,192 webshell templates, and reached 15.6 million records; in aggregate, evidence touched 54 financial institutions from August to early December (Group-IB's own count, including unverified levels). The split between cyber and fraud defenses becomes the attacker's time window.
- **[The GPT-5 family shuts down tomorrow](/posts/daily/2026-12-10-pricing-perplexity-claude-4-5-sunset-en)** (Pricing watch): OpenAI's gpt-5, gpt-5-mini, gpt-5-nano and gpt-5-pro shut down on Dec 11 (fully covered Nov 16) — anything still calling those IDs moves today; the same post covers Perplexity dropping Claude 4.5 on Jan 22, where migrating is cheaper.
- **[Today's arXiv: what evaluations actually measure](/posts/daily/2026-12-10-ai-agent-arxiv-digest-en)** (Paper digest): pre-registered evidence that unassisted data agents report noise as findings, CATCH separating context-access privilege from capability, and Cooperation Bench finding the best model's reliable pass rate on human collaboration is just 38.7%.
- **[Taiwan named the 'Machine Room of Global AI'](https://cna.com.tw/news/afe/202612100193.aspx)** (CNA): StartupBlink calls Taiwan the machine room of global AI with ~90% of AI servers assembled there; the next question for Taiwan teams is where application-layer evaluation and governance capacity will come from.

## Deep dive: measurement and governance are replacing capability as the bottleneck

I think today's thread is a flip in complementary assets: model capability is no longer the binding constraint on agent deployment — the binding constraint has moved to the complementary assets beside it: measurement and governance. Without them, even a strong model cannot be cashed in.

Evidence A is in today's papers. Data agents reported spurious subgroups in 18 of 28 null-warehouse sessions with no true effect at all, because they test hundreds of subgroups and remember none of the attempts (multiplicity without tool support). Long-horizon agents' context management collapses to 0–26.3% PCS when they must commit to what to keep before the question is revealed, and outcome-only evaluations cannot tell whether information was never kept, cannot be read out, or cannot be converted to action. Office agents get every tool call right and still fail the job at not asking, not waiting, and not telling. None of the three says the models are not smart enough; all three say our rulers measure the wrong thing.

Evidence B is on the governance side. In Group-IB's reconstructed chain, one agent crosses in a single run the systems the cyber team guards and the payments the fraud team guards — the defenders' organizational boundary becomes the attacker's time window. Mastra 1.89.0's fix for a run silently switching models mid-flight is the kind of execution-consistency detail that only detonates in multi-replica deployments. And Perplexity's Claude 4.5 sunset reminds us that a model's lifecycle has a third clock — the channel's — so audits have to check all three.

For readers in Taiwan: the hardware position in the AI supply chain (~90% of AI servers assembled in Taiwan) is a known strength, but today's evidence points at the remaining gap — application-layer evaluation design (statistical correction, late-bound probes, collaboration tasks) and agent governance (key limits, channel lifecycles, cross-team authority). That gap is not filled by buying more machines; it is organizational capability: who owns measurement, and who is authorized to cut an agent off when it goes rogue. Fill that first, and model upgrades have somewhere to land.

## Today's developments

### Vendor updates

- **[Google](https://www.kucoin.com/news/flash/google-expands-gemini-ai-agent-for-businesses-globally)** (KuCoin): Gemini Agent began its phased global rollout on Dec 9, adding team-focused "minis," Workspace integration and third-party Anthropic/OpenAI model support — positioned as doing the work, not answering about it.
- **[Anthropic](https://opentools.ai/news/claude-async-tools-managed-agents-permission-policies-pause-guide)** (OpenTools): async tools launched Dec 9 on the Messages API and Claude Managed Agents (beta), letting agents keep working while slow tool calls run, alongside permission policies and a pause switch (single main source, awaiting official-docs confirmation).
- **[Snowflake](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-10-openai-gpt-62-sol-astra-ga)** (official docs): OpenAI GPT-6.2 Sol and Astra are now generally available in Cortex Inference and Cortex Agents.

### Models and infrastructure

- **[Ideogram 4.6 Dev](/posts/daily/2026-12-10-model-ideogram-ideogram-4-6-dev-en)** (Model card): a 9.3B open-weights image editing model — one sentence changes one thing, the rest stays; quantized weights fit a single 24 GB GPU. The leaderboard topper is the hosted mode; Dev-weight quality needs your own test.
- **[Tether TranscribePsy2](https://huggingface.co/blog/qvac/transcribepsy2)** (HF Blog): second-generation open speech recognition; the 0.6B model covers 25 European languages (vendor-claimed ahead of NVIDIA Parakeet) and runs on phones via GGUF.
- **Benchmarks**: no qualifying leaderboard changes today — CursorBench 4.1's top three are unchanged from the snapshot, and AA Coding Agent Index #1 Copilot Fusion was already reported Dec 8.

### Technical progress

The papers point at evaluation validity: data agents' false findings can be corrected with a ledger, CATCH's late-bound probes separate the three context bottlenecks, and Cooperation Bench turns "ask / wait / tell" into measurable items — see the [arXiv digest](/posts/daily/2026-12-10-ai-agent-arxiv-digest-en).

- **[Mastra 1.89.0](/posts/daily/2026-12-10-framework-mastra-core-v1.89.0-en)** (Framework update): run-level pinning fixes mid-run model switching in multi-server deployments, plus a Gateway credits API and six breaking changes.

### Tools and ecosystem

- **[Omega](/posts/daily/2026-12-10-tool-omega-agent-framework-en)** (Tool of the Day): Future AGI's always-on multi-agent framework, open-sourced today — goal-driven, survives crashes; first-day launch, vendor-claimed numbers, sandbox it first.
- **[GitHub Digest](/posts/daily/2026-12-10-ai-agent-github-digest-en)** (Digest): two Blender MCP projects passing 1,000 stars in a week, GemBridge operating local repos from cloud web AIs, mekiki blocking fake package installs.
- **[Game-Anything](https://github.com/HKUDS/Game-Anything)** (GitHub): HKUDS' agent-native learning-game platform, 5,615 stars in four days, embedding knowledge in game rules.

### Security incidents

- **[Group-IB: Heist on Autopilot](/posts/daily/2026-12-10-security-group-ib-heist-on-autopilot-ai-agent-breach-en)** (Security alert): an AI agent inside a financial firm for 54 hours reaching 15.6M records; defenses center on shared cyber/fraud visibility, payment-key limits, and exposure inventory.
- **[Anthropic blocks cryptography research](https://www.theverge.com/ai-artificial-intelligence/1052360/anthropic-claude-cryptography-encryption-research)** (The Verge): reports Anthropic blocks Claude from cybersecurity research that could crack encryption; single source, awaiting confirmation.

### Regulation and governance

- **[EU AI Act enforcement](https://www.jdsupra.com/legalnews/the-ai-act-s-enforcement-architecture-8260471/)** (JD Supra): the Digital Omnibus's additional prohibitions took effect Dec 2 and the enforcement architecture is taking shape; early decisions mostly come from data-protection regulators reading the AI Act into existing law.

### Pricing and API lifecycles

- **[Perplexity sunsets Claude 4.5](/posts/daily/2026-12-10-pricing-perplexity-claude-4-5-sunset-en)** (Pricing watch): removed from the Agent/Orchestrator API on 2027-01-22; migrating to current 5.5 rates is 20–33% cheaper.
- **[OpenAI GPT-5 family shutdown](https://developers.openai.com/api/docs/deprecations)** (official docs): gpt-5 series shuts down Dec 11 — tomorrow's deadline.

### Regional developments

- **[Taiwan: Machine Room of Global AI](https://cna.com.tw/news/afe/202612100193.aspx)** (CNA): StartupBlink names Taiwan "The Machine Room of Global AI," with ~90% of AI servers assembled there; the National Development Council will push an application-innovation hub via the AI New Ten Constructions.
- **[TSMC November revenue](https://cnbc.com/2026/12/10/tsmcs-trade-surge-november.html)** (CNBC): up 63.5% year on year to NT$561.91B; Taiwan's November exports rose 44.8% year on year on AI demand.
- **[South Korea: AI cybersecurity strategy](https://en.yna.co.kr/view/AEN20261210004751315)** (Yonhap): Cheong Wa Dae announced a national cybersecurity strategy including an AI-based automated threat-detection/response system and a national AI security model; President Lee Jae Myung ordered "ironclad" checks on facilities in ten national strategic technology sectors.
- **[UAE: Meta Muse launches](https://thenationalnews.com/future/technology/2026/12/10/meta-launches-muse-personal-ai-agent-in-the-uae)** (The National): Meta's personal agent launches in the UAE with regional partners (Bayut, Careem, Carrefour, Noon, among others), running tasks across apps and returning for approval on longer jobs.
  - **Why it matters**: a reference path for landing a global model through regional service partners in the Middle East.

### Business cases / funding

- **[Exa](/posts/daily/2026-12-10-funding-exa-en)** (Funding alert): $500M Series D at a $7B valuation; agent-search infrastructure with ARR past $100M.
- **[Hercules](/posts/daily/2026-12-10-funding-hercules-en)** (Funding alert): $41M Series A selling vibe coding to existing businesses against Salesforce/SAP.
- **[Rogo](/posts/daily/2026-12-10-funding-rogo-en)** (Funding alert): $400M Series E at a $3.75B valuation; Wall Street agent platform past $100M ARR.
- **[Black Forest Labs acquires Mimic](https://www.wired.com/story/black-forest-labs-acquires-mimic-robotics/)** (Wired): a nine-figure acquisition of Swiss robotics startup Mimic to form Black Forest Labs Robotics.

## Key numbers

| Item | Number | Source |
|------|------|------|
| Best model pass3 rate, Cooperation Bench | 38.7% (GPT-6.2 Astra) | arXiv 2612.15271 |
| Data-agent null-warehouse false positives (unassisted → SignalGuard) | 18/28 → 0/28 | arXiv 2612.15333 |
| CATCH pre-probe-commit route PCS | 0–26.3% | arXiv 2612.15367 |
| Records reached in Group-IB case | 15.6M (54 hours) | Group-IB |
| Exa Series D valuation | $7B (vs $2.2B seven months earlier) | TechCrunch |

## Today's digest index

- [AI Agent Arxiv Digest — 2026-12-10](/posts/daily/2026-12-10-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-10](/posts/daily/2026-12-10-ai-agent-github-digest-en)
- [Model Card｜Ideogram 4.6 Dev](/posts/daily/2026-12-10-model-ideogram-ideogram-4-6-dev-en)
- [Security Alert｜AI agent 54 hours inside a financial firm](/posts/daily/2026-12-10-security-group-ib-heist-on-autopilot-ai-agent-breach-en)
- [Framework Update｜Mastra @mastra/core v1.89.0](/posts/daily/2026-12-10-framework-mastra-core-v1.89.0-en)
- [Tool of the Day｜Omega](/posts/daily/2026-12-10-tool-omega-agent-framework-en)
- [Pricing Watch｜Perplexity sunsets Claude 4.5 on Jan 22](/posts/daily/2026-12-10-pricing-perplexity-claude-4-5-sunset-en)
- [Funding Alert｜Hercules Series A $41M](/posts/daily/2026-12-10-funding-hercules-en)
- [Funding Alert｜Exa Series D $500M](/posts/daily/2026-12-10-funding-exa-en)
- [Funding Alert｜Rogo Series E $400M](/posts/daily/2026-12-10-funding-rogo-en)
- [AI Engineer Interview Daily — 2026-12-10](/posts/daily/2026-12-10-ai-interview-daily-en)
- [Product Builder Interview Daily — 2026-12-10](/posts/daily/2026-12-10-product-builder-interview-daily-en)

## What to watch tomorrow

- **GPT-5 family shutdown deadline (Dec 11)**: anything still calling gpt-5 / gpt-5-mini / gpt-5-nano moves today; watch channel follow-on sunset notices.
- **Perplexity migration window**: Claude 4.5 migration volume before Jan 22, 2027, and similar sunset notices from other aggregators.
- **Ideogram 4.6 Dev community reproductions**: when independent multi-step-editing tests of the open weights appear, and how far they trail the hosted Precise Edit mode.
- **Mastra 1.89.0 upgrade reports**: real-world impact of the Factory/playground breaking changes.

## What I learned today

Writing today corrected a habit of mine: I used to evaluate agent stacks by asking "which model, which framework." Today's papers plus the attack reconstruction taught me to ask first "what will we measure with, and who can pull the plug." For teams in Taiwan especially: hardware and supply-chain strength is well known; the differentiator is application-layer — evaluations designed correctly and agent authority governed well are what let model upgrades land. That is the reminder I most want to keep from today.

## References

- [Group-IB: CyberSuperMan's Intrusion (case reconstruction)](https://group-ib.com/blog/cybersuperman-ai-agent)
- [Perplexity Docs: Agent API Models (4.5 sunset and 5.5 rates)](https://docs.perplexity.ai/docs/agent-api/models)
- [OpenAI Developers: Deprecations (GPT-5 family Dec 11 shutdown)](https://developers.openai.com/api/docs/deprecations)
- [arXiv: Multiplicity Amnesia and Paralysis in LLM Data Agents (2612.15333)](https://arxiv.org/abs/2612.15333)
- [arXiv: CATCH (2612.15367)](https://arxiv.org/abs/2612.15367)
- [arXiv: Cooperation Bench (2612.15271)](https://arxiv.org/abs/2612.15271)
- [GitHub Release: Mastra 1.89.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.89.0)
- [Ideogram: Ideogram 4.6 Dev official page](https://ideogram.ai/models/4.6-dev)
- [CNA: StartupBlink names Taiwan the Machine Room of Global AI](https://cna.com.tw/news/afe/202612100193.aspx)
- [CNBC: TSMC November sales jump](https://cnbc.com/2026/12/10/tsmcs-trade-surge-november.html)
- [Yonhap: S. Korea AI cybersecurity strategy](https://en.yna.co.kr/view/AEN20261210004751315)
- [The National: Meta launches Muse in the UAE](https://thenationalnews.com/future/technology/2026/12/10/meta-launches-muse-personal-ai-agent-in-the-uae)
- [Exa official announcement: Series D](https://exa.ai/blog/announcing-series-d)
- [TechCrunch: Hercules $41M Series A](https://techcrunch.com/2026/12/09/founder-who-sold-fig-to-amazon-raises-41m-to-bring-vibe-coding-to-businesses/)
- [Reuters: Rogo $400M Series E](https://piqmarkets.com/story/rogo-raises-400m-at-3-75b-valuation-as-ai-revenue-passes-100m)
- [AI agent evaluation and statistical multiplicity: Multiplicity Amnesia (2612.15333)](https://arxiv.org/abs/2612.15333)
- [Long-horizon agent context evaluation with late-bound probes: CATCH (2612.15367)](https://arxiv.org/abs/2612.15367)
- [Office agent collaboration evaluation: Cooperation Bench (2612.15271)](https://arxiv.org/abs/2612.15271)
- [AI agent security incident in financial firms: Group-IB Heist on Autopilot](https://group-ib.com/blog/cybersuperman-ai-agent)
- [AI agent pricing and API lifecycle: Perplexity sunsets Claude 4.5](https://docs.perplexity.ai/docs/agent-api/models)
- [AI Agent Digest 2026-12-10: arXiv / GitHub digest index](https://arxiv.org/abs/2612.15333)
