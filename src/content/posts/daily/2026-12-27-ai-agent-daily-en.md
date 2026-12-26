---
title: "AI Daily — 2026-12-27"
date: 2026-12-27
category: daily
tags: [ai-agent, daily]
lang: en
description: "Today's agent news asks one question: who guards the handoff? Natural-language handoffs quietly rewrite conclusions, and what ships is deterministic code and existing systems around the model"
tldr: "State in Plain Words finds 16.8% of plain-language agent handoffs change the conclusion's status; Alibaba's Open Code Review hands file selection and line placement back to ordinary code; H2 Corporation raised a ¥2.3B Series A by plugging into ERPs rather than replacing them; Ling-3.3-flash improves a lot on automation but ranks last on coding; China's National Data Administration says it will speed up rules for AI training on lawfully obtained data"
draft: false
type: digest
series:
  name: "AI Daily"
  order: 134
---

> :globe: [中文版](/posts/daily/2026-12-27-ai-agent-daily)

## One-line verdict

**Agents mostly fail at the handoff, not because the model is too weak. Leave the critical steps to deterministic code and existing systems and let the model do the judging; that is where today's stories point. Teams planning an agent rollout should design the handoff format and checkpoints first, then pick the model.**

## Quick take

- **[State in Plain Words](/posts/daily/2026-12-27-ai-agent-arxiv-digest-en)** (our Arxiv Digest): the preprint reports that 16.8% of plain-language agent handoffs change the status of a conclusion, so structure the handoff and spot-check it instead of relying on one summary paragraph.
- **[Ling-3.3-flash](/posts/daily/2026-12-27-model-inclusionai-ling-3-3-flash-en)** (our model card): an MIT-licensed open model that gained a lot on automation tasks and ranks last on coding; check which side your task falls on before choosing.
- **[H2 Corporation](/posts/daily/2026-12-27-funding-h2-corporation-en)** (our funding brief): ¥2.3B Series A, with the pitch that the agent plugs into the customer's existing ERP instead of replacing it. A useful route into enterprises for vertical-agent teams.

## Deep dive: the transaction cost of handoffs is the real bill for agents in production

I think today's stories, read together, show the bottleneck moving from "can the model do it" to "how much does it cost to make a handoff trustworthy", which is a transaction-cost view.

First evidence: the preprint [State in Plain Words](/posts/daily/2026-12-27-ai-agent-arxiv-digest-en). Across 360 tasks and 1,440 handoffs, 16.8% of handoffs changed a conclusion's status, for example "to be confirmed" becoming "confirmed". Even when every probed topic survived, agents flipped 32.7% of decisions originally made from the full record. It is a preprint and relies on LLM judges, so the evidence is preliminary, but the direction is clear: plain-language handoff looks free, and the hidden cost is that the next agent receives a rewritten state.

Second evidence: [Alibaba's Open Code Review](/posts/daily/2026-12-27-ai-agent-github-digest-en). File selection, comment placement and packaging of isolated contexts are done by ordinary code, and the LLM only judges. The step that must not go wrong moves from the prompt back into a deterministic flow, trading engineering cost for verification cost.

Third evidence: [H2 Corporation](/posts/daily/2026-12-27-funding-h2-corporation-en). The company says its AISP sits on top of the customer's existing ERP with no replacement, and that three of Japan's five largest general contractors use it (company claims, no customers named). For an enterprise, plugging into existing systems cuts coordination and switching costs at adoption.

What the three share: designs that lower handoff cost (structured formats, deterministic flows, plugging into existing systems) decide whether an agent ships more than a stronger model does.

For builders in Taiwan this is concrete. Manufacturing, construction and trading customers usually already have an ERP and fixed document formats, so your leverage is whether you can plug in, not which model you use. I suggest defining the fields passed between agents as structured data (conclusion status, evidence and open questions as separate fields), spot-checking that the conclusion is unchanged across the handoff, and only then talking about swapping models to save money.

## Today's news

### Vendors

- **[DeepSeek Search API](https://api-docs.deepseek.com/updates/)** (DeepSeek API Docs): the change log says the Search API now supports image search: text-to-image, or image-to-image with an optional text description and image region. Image search is billed at the same rate as text search.
  - **Why it matters**: agents that need multimodal retrieval get an official tool. I found no latency or quality data, so test before relying on it.

### Models and infrastructure

- **[Ling-3.3-flash](/posts/daily/2026-12-27-model-inclusionai-ling-3-3-flash-en)** (our model card): inclusionAI open-sourced a 560B (25B active) model with native 1M context under MIT. The Artificial Analysis Intelligence Index rose from 30 to 41. AutomationBench-AA is 78.7, but FrontierCode-AA 2.0 is 23.9, the lowest of nine compared models.
  - **Why it matters**: weights are about 567 GB, so most teams in Taiwan will call the API rather than self-host; run an A/B on your own tasks before adopting.

### Tools and ecosystem

- **[nano-code2video](https://github.com/NVlabs/nanolize)** (NVlabs / The Decoder): an Apache-2.0 agent harness from Nvidia researcher Yukang Chen's team that has an agent write code to build editable 3D scenes in Blender. Per i10x's summary of the team's own records, a 10-second video took 96 to 171 minutes, and the demos were not single unattended runs.
  - **Why it matters**: generating editable artifacts from code is more modifiable than generating video directly, but it is slow today, so treat it as a research reference.
- **[GitHub Digest](/posts/daily/2026-12-27-ai-agent-github-digest-en)** (our digest): Future AGI, Alibaba Open Code Review and OpenUI all reduce reliance on prompts; none of the watchlist frameworks shipped a major release in the past 48 hours.

### Regulation and governance

- **[China's National Data Administration: speeding up rules for lawful data in AI training and inference](https://bloomberg.com/news/articles/2026-12-26/china-to-speed-up-data-rules-to-back-ai-training-cctv-reports)** (Bloomberg citing CCTV; [TNW](https://thenextweb.com/news/china-ai-training-data-rules-draft)): per CCTV, the agency will speed up rules that support training and running AI on lawfully obtained data. TNW says a 26 November draft has 12 measures, including one that lets a company keep its rights in a model if its training data is later found to break the rules. CCTV's report gives no date for the final rules.
  - **Why it matters**: we did not obtain the agency's original notice, so details depend on the formal document. Teams in Taiwan using Chinese open models have nothing to change yet; watch for the final rules.

### Regional

- **Japan**: H2 Corporation's Series A is below; China's data rules are above.
- For the other regions (Southeast Asia, South Asia, Europe, Middle East, Africa, Latin America, Oceania) we swept today and found no agent-related event inside the 48-hour window that could be tied to a primary source. Brazil's lower house delaying its AI bill vote to February 2027 was reported on 22 December, outside the window.

### Funding

- **[H2 Corporation](/posts/daily/2026-12-27-funding-h2-corporation-en)** (our funding brief): the Tokyo construction-AI startup closed a ¥2.3B Series A (about $15M per the company), co-led by Brick & Mortar Ventures and NEA; valuation undisclosed.

## Key numbers

| Item | Number | Source |
|------|------|------|
| Plain-language handoffs that change a conclusion's status | 16.8% (1,440 handoffs) | [Arxiv Digest](/posts/daily/2026-12-27-ai-agent-arxiv-digest-en) |
| Decisions flipped even when all topics survived | 32.7% | [Arxiv Digest](/posts/daily/2026-12-27-ai-agent-arxiv-digest-en) |
| H2 Corporation Series A | ¥2.3B (about $15M per the company) | [H2 press release](https://www.h2corporation.co.jp/post/series-a-announcement) |
| Ling-3.3-flash Intelligence Index | 41 (previous 30) | [Model card](/posts/daily/2026-12-27-model-inclusionai-ling-3-3-flash-en) |
| Ling-3.3-flash FrontierCode-AA 2.0 | 23.9 (lowest of nine compared) | [Model card](/posts/daily/2026-12-27-model-inclusionai-ling-3-3-flash-en) |

## Today's digests

- [AI Agent Arxiv Digest — 2026-12-27](/posts/daily/2026-12-27-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-27](/posts/daily/2026-12-27-ai-agent-github-digest-en)
- [Funding brief: H2 Corporation ¥2.3B Series A](/posts/daily/2026-12-27-funding-h2-corporation-en)
- [Model card: Ling-3.3-flash](/posts/daily/2026-12-27-model-inclusionai-ling-3-3-flash-en)

## What to watch tomorrow

- Whether code or data for State in Plain Words gets released; none was seen in the range read, and reproducibility decides whether the number can anchor a design.
- Community tests of Ling-3.3-flash: the official table leaves out newer models, and independent task tests can fill that gap.
- Whether China's National Data Administration publishes a date for the final rules, and whether an original notice appears to check against.

## Takeaway

I used to think the risk in multi-agent systems was one agent doing something wrong; today's lesson is that the more common case is an agent doing it right and the handoff rewriting it. What to check is whether the conclusion changes across the handoff, not just each agent's standalone accuracy.

## References

- [AI Agent Arxiv Digest — 2026-12-27](/posts/daily/2026-12-27-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-27](/posts/daily/2026-12-27-ai-agent-github-digest-en)
- [Funding brief: H2 Corporation Series A](/posts/daily/2026-12-27-funding-h2-corporation-en)
- [Model card: Ling-3.3-flash](/posts/daily/2026-12-27-model-inclusionai-ling-3-3-flash-en)
- [H2Corporation press release: Series A of ¥2.3 billion](https://www.h2corporation.co.jp/post/series-a-announcement)
- [DeepSeek API Docs Change Log](https://api-docs.deepseek.com/updates/)
- [Nvidia's open-source nano-code2video agent turns code into editable 3D scenes — The Decoder](https://the-decoder.com/nvidias-open-source-nano-code2video-agent-turns-code-into-editable-3d-scenes)
- [NVlabs/nanolize — GitHub](https://github.com/NVlabs/nanolize)
- [China to Speed Up Data Rules to Back AI Training — Bloomberg](https://bloomberg.com/news/articles/2026-12-26/china-to-speed-up-data-rules-to-back-ai-training-cctv-reports)
- [China speeds up AI data rules that could spare models built on flawed data — TNW](https://thenextweb.com/news/china-ai-training-data-rules-draft)
- [Brazil's Chamber of Deputies delays AI regulation bill vote until February 2027](https://msn.com/en-us/news/other/brazils-chamber-of-deputies-delays-ai-regulation-bill-vote-until-february-2027/ar-AA2k9lxw)
