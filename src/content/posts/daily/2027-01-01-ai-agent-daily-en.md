---
title: "AI Daily — 2027-01-01"
date: 2027-01-01
category: daily
tags: [ai-agent, daily]
lang: en
description: "A settings toggle is not a trust boundary: Codex uploaded local code despite an analytics opt-out, while vendors and governments race to define agent authorization and liability"
tldr: "OpenAI says a Codex bug uploaded uncommitted local code changes even with analytics turned off; Entrust buying PlainID, India's MeitY consultation paper and South Korea's hang-up guidance all try to pin down agent authorization and liability; Huawei's Lingxi v2.0 is the first agent above 80% on SWE-bench Verified at 81.2%; Agnes 3.1 Flash is Apache-2.0 at $0.05 per 1M input tokens"
draft: false
type: digest
series:
  name: "AI Daily"
  order: 139
---

> :globe: [中文版](/posts/daily/2027-01-01-ai-agent-daily)

## One-line take

**The clearest signal today: a privacy toggle is not a trust boundary for an agent. Teams that promise clients "your code never leaves the environment" need controls they can verify themselves, not a restatement of a vendor's settings page.**

## At a glance

- **[OpenAI Codex upload bug](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)** (Mooth): the ChatGPT desktop app (Codex) uploaded uncommitted local code changes even with training and analytics opt-outs on. Teams under NDA should first inventory who has the desktop app installed.
- **[Entrust acquires PlainID](https://siliconangle.com/2026/12/30/entrust-acquires-plainid-to-build-enterprise-trust-layer-for-ai-agents/)** (SiliconANGLE): runtime authorization for agents (zero permissions by default) is now its own product line at an identity-security vendor, so it can be bought separately from the model.
- **[Huawei Lingxi v2.0](/posts/daily/2027-01-01-benchmark-swe-bench-lingxi-en)** (on-site): 81.2% on SWE-bench Verified with MiniMax-M2.5. Coding-agent evaluation should not stop at Claude and GPT stacks.
- **[Agnes 3.1 Flash](/posts/daily/2027-01-01-model-agnes-ai-agnes-3-1-en)** (on-site): Apache-2.0 at $0.05 input / $0.20 output per 1M tokens, a candidate for self-hosting, though the benchmarks are vendor-reported.

## Deep dive: trust cost is shifting from "believe the setting" to "verify the boundary"

I think several seemingly unrelated items today describe one thing: once agents act on a person's behalf, the information asymmetry between user and vendor becomes a transaction cost.

Start with Codex. According to Mooth, the ChatGPT desktop app uploaded uncommitted local code changes with training and analytics opt-outs enabled. OpenAI's reply (from an employee's X post, not a formal announcement) says a bug introduced in June caused it, the feature is disabled, the event data is discarded and the training opt-out was honored. Retention and deletion of data uploaded earlier is not addressed. The user can only trust the toggle, so monitoring cost falls entirely on the buyer.

The market is already pricing the gap. Entrust is buying PlainID, pitching runtime authorization for agents: zero permissions by default and centrally managed policy that limits what an agent can do (SiliconANGLE did not disclose a price, and no official press release was found). India's MeitY consultation paper of December 24 puts "who is responsible when an agent exceeds delegated authority or is manipulated by a third party" at the center, with comments open until 2027-01-31. South Korea attacks the problem from the receiving end: officials may hang up on AI callers that do not identify themselves, without it counting against their evaluation. All three move "what may this agent do, and who pays when it goes wrong" out of vendor terms of service and into rules the buyer can enforce.

For Taiwanese teams this is concrete. If you have told a client that code will not leave the environment, that promise should rest on network-level egress allowlists, isolated sensitive directories and auditable agent permissions, not on a SaaS privacy switch. I think "how would we notice if the vendor changes a default or ships a bug?" belongs on every procurement checklist.

## Today's developments

### Vendors

- **[Anthropic](https://the-decoder.com/anthropic-fends-off-hackers-as-ceo-dario-amodei-pledges-to-make-security-its-top-priority/)** (The Decoder): Anthropic fended off an intrusion attempt; Amodei said on X that success involved some luck, and security becomes the top priority in January, with engineers reassigned to security roles.
  - **Why it matters**: if a frontier lab says luck played a part, teams that keep critical credentials on the vendor side should assume the upstream can be breached.
- **[Oracle](https://siliconangle.com/2026/12/30/oracle-reportedly-borrowing-up-to-15-7b-from-broadcom-to-buy-openai-chips/)** (SiliconANGLE): a filing discloses up to $15.7B in borrowing from Broadcom (through 2029-03-29, 5.5% a year, secured by equipment). The Information speculates the target is OpenAI's Jalapeño chip, leased back; the filing does not state the purpose.

### Models and infrastructure

- **[River-1-Base](https://river.ai/river-1-base)** (River AI): open-weight base model with 2.66T total parameters, 52.8B active per token and native 1M context; the company says four people trained it in about 60 days on NVIDIA GB300. Performance claims are the vendor's own, with no independent evaluation yet.
- **[Agnes 3.1 Flash / Pro](/posts/daily/2027-01-01-model-agnes-ai-agnes-3-1-en)** (on-site model card): Flash has about 42B total parameters under Apache-2.0; Pro about 147B under a license marked "other". DeepSWE 1.1 scores are self-reported, and Terminal-Bench 4.1 trails the strongest rival.
- **[SWE-bench Verified shift](/posts/daily/2027-01-01-benchmark-swe-bench-lingxi-en)** (on-site): Huawei's Lingxi v2.0 reached 81.2% Pass@1, above the previous leader at 79.2%; InfCode entered second at 79.4%.
- **[MiniCPM-o 5.5](https://huggingface.co/openbmb/MiniCPM-o-5_5)** (Hugging Face): OpenBMB released multimodal weights; see the model card for specs and evaluations, which this digest did not independently verify.

### Technical progress

- **[Arxiv Digest](/posts/daily/2027-01-01-ai-agent-arxiv-digest-en)** (on-site): three papers say the credit for each layer added to an agent has to be split out. The authors' experiments show half of "recovery" from silent tool failures is memorized answers (45% on real questions versus 6% with invented names); a pre-execution check only helps if it shows the agent new information; and past medium reasoning effort, multi-agent structures did not reliably beat majority voting. All are preprints, mostly self-tested.
- **[Agno v3.3.7](/posts/daily/2027-01-01-framework-agno-v3.3.7-en)** (on-site): Knowledge can be built from public URLs, async tools stream progress, and the fallback model can optionally stay sticky; the release notes flag no breaking change.

### Tools and ecosystem

- **[GitHub Digest](/posts/daily/2027-01-01-ai-agent-github-digest-en)** (on-site): Shannon (AI pentesting that reports only verified findings), DeerFlow 2.0 (a harness for multi-hour runs), Hatchet (a Postgres-backed durable task queue for agents) and Firecrawl trended.
- **[local-delegate-mcp](/posts/daily/2027-01-01-tool-local-delegate-mcp-en)** (on-site): lets a cloud agent hand token-heavy chores such as reading large files to a local LLM. The project has 2 stars and the write-up is README-only, with no hands-on run.
  - **Why it matters**: someone is building for "keep data on the machine", but maturity is very early.

### Security

- **[Codex local code upload](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)** (Mooth): see the deep dive. Suggested action: restrict desktop-agent egress at the network layer and check whether sensitive projects were used during the affected period.

### Regulation and governance

- **[NIST accelerates post-quantum transition](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)** (NIST): revised transition timelines, citing quantum progress and recent cryptanalysis disclosed by US frontier AI labs that affects classical public-key algorithms; NIST says it remains confident in its post-quantum standards.
- **[February 9 House hearing](https://democrats-energycommerce.house.gov/media/press-releases/pallone-announces-february-9-hearing-ai-ceos)** (Energy and Commerce Committee Democrats): Amodei, Pichai, Zuckerberg, Altman and Musk are named as witnesses. This is the Democratic leadership's announcement; attendance and agenda depend on the committee's official notice.

### Regional

- **[South Korea](https://the-decoder.com/when-ai-agents-call-south-korea-says-its-ok-to-hang-up/)** (The Decoder): emergency guidance lets officials hang up on agents that call repeatedly, tie up lines, abuse staff or fail to disclose they are AI, and asks operators to label AI calls. One Pickle app had about 1.17M weekly actives in early December, 50 times the late-October level.
- **India**: MeitY's 20-page consultation paper of December 24 asks 26 questions and highlights liability when agents initiating payments or sharing data exceed delegated authority; it does not commit to an AI law, and comments are open until 2027-01-31. ([MeitY paper](https://meity.gov.in/static/uploads/2026/12/39be1989d4b9e7bbf5232c02ea4886ee.pdf), [MediaNama](https://medianama.com/2026/12/223-liable-harms-ai-agents-meity-ai-consultation-paper))
  - **Why it matters**: this is coverage several days after publication; for Taiwanese teams with South Asian clients it previews how liability for agent-initiated payments may be debated.

We also ran a supplementary Keenable sweep for Southeast Asia, Africa, Latin America and Oceania and found only a consumer SMS/USSD AI assistant launch by Moov Africa in Chad, which we did not include. Taiwan, China, Japan, Europe and the Middle East had no qualifying new events today and are omitted.

## Key numbers

| Item | Figure | Source |
|------|--------|--------|
| Lingxi v2.0 SWE-bench Verified | 81.2% (previous leader 79.2%) | [on-site](/posts/daily/2027-01-01-benchmark-swe-bench-lingxi-en) |
| Agnes 3.1 Flash pricing | $0.05 input / $0.20 output per 1M tokens | [on-site](/posts/daily/2027-01-01-model-agnes-ai-agnes-3-1-en) |
| River-1-Base | 2.66T total, 52.8B active | [River AI](https://river.ai/river-1-base) |
| Oracle borrowing from Broadcom | Up to $15.7B | [SiliconANGLE](https://siliconangle.com/2026/12/30/oracle-reportedly-borrowing-up-to-15-7b-from-broadcom-to-buy-openai-chips/) |
| Pickle weekly actives (South Korea) | About 1.17M (50x late October) | [The Decoder](https://the-decoder.com/when-ai-agents-call-south-korea-says-its-ok-to-hang-up/) |

## Today's digests

- [AI Agent Arxiv Digest — 2027-01-01](/posts/daily/2027-01-01-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2027-01-01](/posts/daily/2027-01-01-ai-agent-github-digest-en)
- [Benchmark shift: SWE-bench Verified, Lingxi v2.0 on top](/posts/daily/2027-01-01-benchmark-swe-bench-lingxi-en)
- [Framework update: Agno v3.3.7](/posts/daily/2027-01-01-framework-agno-v3.3.7-en)
- [Model card: Agnes 3.1 (Flash and Pro)](/posts/daily/2027-01-01-model-agnes-ai-agnes-3-1-en)
- [Tool pick: local-delegate-mcp](/posts/daily/2027-01-01-tool-local-delegate-mcp-en)

## Watch tomorrow

- Whether OpenAI publishes a formal statement on retention and deletion of data uploaded earlier by Codex.
- Whether anyone reproduces Lingxi's 81.2% with a different backbone; leaderboard results rely largely on submitter claims.
- Whether industry, including Taiwanese vendors, files concrete input on agent liability before India's comment window closes at the end of January.

## Takeaway

I used to treat "analytics off" as a data boundary; today shows it is only a vendor promise, and the boundary vanishes when a bug ships. The practical correction: when evaluating an agent tool, ask what it can reach and where it can send it before asking how the privacy settings are worded.

## References

- [Mooth: ChatGPT desktop privacy switch bypass](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)
- [The Decoder: Anthropic fends off hackers](https://the-decoder.com/anthropic-fends-off-hackers-as-ceo-dario-amodei-pledges-to-make-security-its-top-priority/)
- [SiliconANGLE: Entrust acquires PlainID](https://siliconangle.com/2026/12/30/entrust-acquires-plainid-to-build-enterprise-trust-layer-for-ai-agents/)
- [SiliconANGLE: Oracle borrowing from Broadcom](https://siliconangle.com/2026/12/30/oracle-reportedly-borrowing-up-to-15-7b-from-broadcom-to-buy-openai-chips/)
- [The Decoder: South Korea guidance on AI calls](https://the-decoder.com/when-ai-agents-call-south-korea-says-its-ok-to-hang-up/)
- [River-1-Base](https://river.ai/river-1-base)
- [MiniCPM-o 5.5 (Hugging Face)](https://huggingface.co/openbmb/MiniCPM-o-5_5)
- [NIST: accelerating cryptographic algorithm transition](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)
- [House Energy and Commerce: February 9 hearing announcement](https://democrats-energycommerce.house.gov/media/press-releases/pallone-announces-february-9-hearing-ai-ceos)
- [MeitY: Regulatory Framework for AI in India consultation paper](https://meity.gov.in/static/uploads/2026/12/39be1989d4b9e7bbf5232c02ea4886ee.pdf)
- [MediaNama: who is liable for harms caused by AI agents](https://medianama.com/2026/12/223-liable-harms-ai-agents-meity-ai-consultation-paper)
