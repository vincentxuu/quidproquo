---
title: "AI Daily — 2026-12-07"
date: 2026-12-07
type: digest
category: daily
tags: [ai-agent, daily]
lang: en
description: "Agent harnesses are becoming thin, swappable parts: swapping the harness barely moves success rates but changes the bill up to 5x, while inference platforms and model-access credentials are what is hard to replace"
tldr: "UC Berkeley's HarnessTax finds that swapping the harness around a fixed model barely changes success rates but changes cost by up to 5.1x; Microsoft Freehand and OpenAI mcpfs both thin the harness down; Baseten raises $3B at up to a $30B valuation; Perplexity blocks an autonomous AI attacker aiming at Bedrock credentials; Recursive Flint 1.1, an open-weight coding model, self-reports 64.5% on Terminal-Bench 2.1"
draft: false
series:
  name: "AI Daily"
  order: 114
---

> :globe: [中文版](/posts/daily/2026-12-07-ai-agent-daily)

## One-Line Verdict

**The agent harness is turning into a thin, replaceable layer, and the valuable, hard-to-switch parts are sinking down to inference platforms, execution sandboxes and model-access credentials. Teams in Taiwan should pick a harness by cost, and put their effort into protecting credentials rather than chasing the vendor-recommended combination.**

## Quick Take

- **[HarnessTax paper](/posts/daily/2026-12-07-ai-agent-arxiv-digest-en)** (Arxiv Digest): with the model fixed, swapping only the harness moves the success-rate standard deviation by 1.8 points but cost by up to 5.1x. Judge coding agents on cost and success together.
- **[Perplexity](/posts/daily/2026-12-07-security-perplexity-autonomous-ai-attacker-bedrock-en)** (Security Alert): an autonomous attack agent probed for two weeks, peaking at about 48,000 requests in 13 minutes, aiming at Bedrock credentials. A key that can call a flagship model is a high-value asset.
- **[Baseten](/posts/daily/2026-12-07-funding-baseten-en)** (Funding Alert): $3B Series G at $26B and $30B price points. Money is flowing to the layer that runs models and agents.
- **[Recursive Flint 1.1](/posts/daily/2026-12-07-model-recursive-flint-1-1-en)** (Model Card): an Apache 2.0 open-weight coding model with about 2.5B active parameters that you can self-host, worth trialing for teams with data-residency needs.

## Deep Dive: Where Lock-In Lives Once the Harness Gets Thin

I think today's items add up to a redistribution of switching costs: switching cost at the harness layer is approaching zero, and lock-in has moved to the layers beneath it.

Evidence A: harness differences show up in the bill, not in success rates. The HarnessTax paper reports that putting one model into different harnesses moves the success-rate standard deviation by only 1.8 percentage points while cost differs by up to 5.1x, and Pi, with just four tools, sits on the cost-success Pareto frontier across all four benchmarks (an author-run preprint; see the [Arxiv Digest](/posts/daily/2026-12-07-ai-agent-arxiv-digest-en)). Microsoft's [Freehand](https://microsoft.github.io/FreeHand/) goes the same way: give the model one shell, its own memory and a usage meter. The authors self-report beating the official harnesses in all 11 settings, by 5.1 points on average at 49% lower cost, though the official harness is still better on weaker models. OpenAI's [mcpfs](/posts/daily/2026-12-07-tool-mcpfs-en) mounts MCP servers as a read-only filesystem so an agent can explore tools with `ls` and `cat` instead of loading the whole schema into context. All three thin the harness, and thin things are easy to swap.

Evidence B: the valuable parts sink downward. Baseten lists Sandboxes, which prepare execution environments for agents, among its inference-platform products and raised $3B at up to a $30B valuation. Perplexity's incident shows the attacker was after Bedrock credentials that can call flagship models, not code in a harness. Changing a harness is a config edit; replacing stolen credentials and rebuilding a sandbox trust boundary is expensive.

What this means for builders in Taiwan and Chinese-language markets: treat the harness as a consumable, compare cost and success on your own tasks before choosing, and do not get tied to an official bundle. Put budget and people into model-credential management, egress request validation and sandboxing. For teams that want data to stay in-country, an Apache 2.0 open-weight model such as Flint 1.1 is worth evaluating internally (scores are vendor self-reported).

## Today's News

### Vendor Updates

- **[Apple](https://www.bloomberg.com/news/newsletters/2026-12-06/apple-discusses-ai-agent-app-store-exploring-leather-like-techwoven-replacement)** (Bloomberg): per Mark Gurman, Apple has internally discussed an App Store for AI agents, where downloading an iPhone app would also install its companion agent. This is an internal option only, with no launch date or revenue-share terms.
  - **Why it matters**: if it happens, agent distribution would sit with the platform; app developers in Taiwan should decide whether their agent travels with the app.
- **[Claude on Apple Watch](https://claude.com/changelog/claude-comes-to-apple-watch)** (Claude changelog): start voice conversations or approve actions for connected tools from the wrist; off by default on Enterprise and unavailable for HIPAA-enabled organizations.

### Models and Infrastructure

- **[Recursive Flint 1.1](/posts/daily/2026-12-07-model-recursive-flint-1-1-en)** (on-site model card): reuses October's Flint pretraining base with only post-training redone; self-reports 64.5% on Terminal-Bench 2.1 (previous 54.9%).
- **[Amazon Chronos-3](https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language)** (Amazon Science): a time-series foundation model that takes natural-language context such as holidays or policy to steer forecasts; Amazon self-reports the Large model ranks first on fev-bench, GIFT-Eval and TIME.
- **[MiniMax Finance Last Exam](https://www.minimax.io/blog/finance-last-exam)** (MiniMax): 28 long-horizon finance workflows with 89 red-line gates; eight frontier models fall from 49.8 to 27.6 on average once gates apply, none reaching 40. A vendor-built benchmark with self-reported results.
- **[Make Me a Million-Bench](https://andonlabs.com/evals/mmm-bench)** (Andon Labs): three models each ran 5 real businesses for 77 hours and all 15 lost money; GPT-6.2 Astra lost least (-$89) by barely acting, while Claude Fable 5.2 was the only steady closer (11 sales).

### Security

- **[Perplexity stops an autonomous AI attacker](/posts/daily/2026-12-07-security-perplexity-autonomous-ai-attacker-bedrock-en)** (on-site security alert): connection-time egress URL validation and authorization checks blocked everything, but the attacker's exposed server showed two other companies had been compromised.

### Regulation and Governance

- **[UK business secretary rejects a dedicated AI law](https://www.theguardian.com/technology/2026/dec/06/business-secretary-jonathan-reynolds-rejects-calls-new-uk-law-regulate-ai)** (Guardian): Jonathan Reynolds said on the BBC that a standalone law could cost the UK access to overseas frontier models and that the UK will not follow the EU AI Act in the short term.
- **[UK Finance wants platforms to share AI-agent fraud liability](https://ca.finance.yahoo.com/news/meta-muse-puts-britain-banks-121500921.html)** (Bloomberg via Yahoo Finance): the UK banking lobby wants platforms to share the cost of agent-assisted fraud; an FCA official earlier told Wired that Meta declined to test Muse in the regulatory sandbox, and the FCA says it has not clearly said tech firms must be responsible. Single source.

### Tools and Ecosystem

- **[mcpfs](/posts/daily/2026-12-07-tool-mcpfs-en)** (on-site tool pick): the README calls it a developer demo, not yet suitable for production, to be pointed only at trusted servers. For GitHub trends see the [GitHub Digest](/posts/daily/2026-12-07-ai-agent-github-digest-en).

### Technical Progress

- **[Arxiv Digest](/posts/daily/2026-12-07-ai-agent-arxiv-digest-en)**: the papers suggest success rate is not everything. HarnessTax looks at cost, the RLVR paper at whether reasoning traces get more reliable as scores rise (the authors report they barely do), and the third shows small models can flag a tampered tool result yet still use it in 11 of 11 test combinations. All three are preprints with varying maturity; see the Digest for details.
- **[Freehand](https://microsoft.github.io/FreeHand/)** (Microsoft): see the deep dive above; results are self-reported.

### Regional News

- **South Korea**: per [Maeil Business (MK)](https://www.mk.co.kr/en/it/12227058), OpenAI has offered Dots to ChatGPT Plus and above since Dec. 2, partnering with eight Korean platforms including OLIVE YOUNG, MUSINSA, Gmarket and Kurly for shopping; Naver and Kakao plan agents by year-end and Meta Muse may arrive this month. Separately, per [MLQ.ai citing the Korea Herald](https://mlq.ai/news/south-korea-will-pay-for-university-students-ai-subscriptions-from-march/), the education ministry will fund AI subscriptions for students at participating universities from March 2027, with a budget of about 20 billion won.
  - **Why it matters**: Korea's playbook is to tie up local consumer platforms first, a useful model for Taiwan teams building Chinese-language shopping agents: negotiate access with local platforms rather than scrape.
- **Africa (Egypt)**: [Cubic and Link Datacenter](https://www.zawya.com/en/press-release/companies-news/cubic-information-systems-and-link-datacenter-introduce-egypts-first-end-to-end-sovereign-ai-powered-bfsi-ecosystem-2825557) launched WORX AI 720, a sovereign AI offering for banking, financial services and insurance, saying every answer logs the model, prompt version and data used with a human making the final call. A vendor press release; "Egypt's first" is their own claim.

We also searched Southeast Asia, Latin America, Oceania and Taiwan and found no qualifying, directly AI-related event, so none are included.

### Business and Funding

- **[Baseten](/posts/daily/2026-12-07-funding-baseten-en)** (on-site funding alert): $3B Series G led by Sands Capital and Altimeter Capital at $26B and $30B price points, versus $11B and $13B for the June Series F.

## Key Numbers

| Item | Figure | Source |
|------|--------|--------|
| Cost gap from swapping harness, fixed model | up to 5.1x (success-rate SD 1.8 points) | [Arxiv Digest](/posts/daily/2026-12-07-ai-agent-arxiv-digest-en) |
| Baseten Series G | $3B, valued at $26B / $30B | [Funding Alert](/posts/daily/2026-12-07-funding-baseten-en) |
| Perplexity incident peak load | about 48,000 requests in 13 minutes | [Security Alert](/posts/daily/2026-12-07-security-perplexity-autonomous-ai-attacker-bedrock-en) |
| Flint 1.1 Terminal-Bench 2.1 (self-reported) | 64.5% (previous 54.9%) | [Model Card](/posts/daily/2026-12-07-model-recursive-flint-1-1-en) |
| MiniMax FLE average with gates (self-reported) | 49.8 down to 27.6 | [MiniMax](https://www.minimax.io/blog/finance-last-exam) |

## Today's Digests

- [AI Agent Arxiv Digest — 2026-12-07](/posts/daily/2026-12-07-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-07](/posts/daily/2026-12-07-ai-agent-github-digest-en)
- [Funding Alert｜Baseten Raises $3B Series G](/posts/daily/2026-12-07-funding-baseten-en)
- [Model Card | Recursive Flint 1.1](/posts/daily/2026-12-07-model-recursive-flint-1-1-en)
- [Security Alert | Perplexity Stops an Autonomous AI Attacker](/posts/daily/2026-12-07-security-perplexity-autonomous-ai-attacker-bedrock-en)
- [Tool of the Day | mcpfs](/posts/daily/2026-12-07-tool-mcpfs-en)
- [AI Engineer Interview Drill — 2026-12-07](/posts/daily/2026-12-07-ai-interview-daily-en)
- [Product Builder Interview Daily — 2026-12-07](/posts/daily/2026-12-07-product-builder-interview-daily-en)

## Watch Tomorrow

- Launch timing for Naver, Kakao and Meta Muse in Korea, and reaction after the government's free "AI for All" services go live on Dec. 15.
- Whether Apple's agent App Store idea gets a second independent source or concrete revenue-share terms.
- Whether Freehand's minimal-harness result gets third-party replication, especially on weaker models.

## Takeaway

I used to assume picking an agent meant picking the strongest harness. With the model fixed, harness choice barely moves success, and mostly moves the bill. Teams in Taiwan should first ask what each task costs, then ask who is strongest.

## References

- [HarnessTax and same-day papers — AI Agent Arxiv Digest](/posts/daily/2026-12-07-ai-agent-arxiv-digest-en)
- [Freehand: The Bitter Lesson Comes to Agent Harnesses](https://microsoft.github.io/FreeHand/)
- [openai/mcpfs](https://github.com/openai/mcpfs)
- [Perplexity incident report](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker)
- [Apple discusses an App Store for AI agents — Bloomberg](https://www.bloomberg.com/news/newsletters/2026-12-06/apple-discusses-ai-agent-app-store-exploring-leather-like-techwoven-replacement)
- [Claude is now available on Apple Watch](https://claude.com/changelog/claude-comes-to-apple-watch)
- [Amazon Chronos-3](https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language)
- [MiniMax Finance Last Exam](https://www.minimax.io/blog/finance-last-exam)
- [Make Me a Million-Bench — Andon Labs](https://andonlabs.com/evals/mmm-bench)
- [UK business secretary rejects AI law — Guardian](https://www.theguardian.com/technology/2026/dec/06/business-secretary-jonathan-reynolds-rejects-calls-new-uk-law-regulate-ai)
- [Meta Muse and UK banks — Bloomberg via Yahoo Finance](https://ca.finance.yahoo.com/news/meta-muse-puts-britain-banks-121500921.html)
- [South Korea's December AI Agent Battle — MK](https://www.mk.co.kr/en/it/12227058)
- [South Korea AI subscriptions for students — MLQ.ai](https://mlq.ai/news/south-korea-will-pay-for-university-students-ai-subscriptions-from-march/)
- [WORX AI 720 — Zawya](https://www.zawya.com/en/press-release/companies-news/cubic-information-systems-and-link-datacenter-introduce-egypts-first-end-to-end-sovereign-ai-powered-bfsi-ecosystem-2825557)
