---
title: "AI Daily — 2026-12-31"
date: 2026-12-31
category: daily
tags: [ai-agent, daily]
lang: en
description: "Vendors are pulling back zero-retention defaults while keys pile up in gateways and dev machines; any 'we store nothing' promise to your customers needs checking against what the vendor can change"
tldr: "Anthropic extends its 30-day default retention to Claude Opus 5.6, even for enterprises with zero data retention; attackers have taken 9 upstream keys from LiteLLM gateways and RPG Stealer targets AI tool credentials on dev machines; three arXiv papers ask how you know an agent got better or worse; South Korea will pilot AI agents for financial transactions in a sandbox from Q1 2027"
draft: false
type: digest
series:
  name: "AI Daily"
  order: 138
---

> :globe: [中文版](/posts/daily/2026-12-31-ai-agent-daily)

## The Call

**Today's stories all redistribute who holds whose data and keys: vendors are taking back zero-retention defaults while keys concentrate in gateways and developer machines. If you promised customers "we store nothing", check whether that promise rests on a vendor condition the vendor can change.**

## At a Glance

- **[Anthropic narrows zero data retention for Opus 5.6](https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/)** (The Decoder): enterprises with ZDR still get 30-day retention on Opus 5.6; Opus 5.5 is unaffected. If you promised zero retention, list which workflows run on 5.6.
- **[RPG Stealer](/posts/daily/2026-12-31-security-rpg-stealer-macos-ai-credentials-en)** (our security alert): a macOS stealer posing as a Chrome update, with Claude Code and Codex credentials on its target list. Move plaintext keys off dev machines and rotate them.
- **[South Korea's AI agent finance sandbox](https://mbiz.heraldcorp.com/article/10983713)** (Herald Business): from Q1 2027, agents may move money and pay within limits, with "search" agents separated from "payment" agents. A useful reference for permission design.
- **[Qwen-Audio-4](https://finance.sina.com.cn/roll/2026-12-30/doc-inkfwunk5231302.shtml)** (via Shanghai Securities News): a natively full-duplex speech family, API only. Test accents and code-switching yourself before relying on it.

## Analysis: Monitoring Costs Are Being Pushed Downstream

I think the through-line today is the monitoring cost in transaction-cost theory: who pays to verify the other side is behaving. Several stories shift that bill downstream.

Anthropic says abuse spread across many requests (for example best-of-N jailbreaks) needs classifiers that look back over history, so Opus 5.6 cannot be zero-retention. That lowers the vendor's monitoring cost. The cost lands on customers: some say they can no longer promise zero retention to their own customers. The contract says zero; whether it holds depends on whether the vendor changes the default on each new model.

On the other side, enterprises cut integration cost by concentrating upstream keys in gateways such as LiteLLM, or in config files on developer machines. Those concentration points become blind spots. Lupovis's report (as relayed by iThome) says two groups targeted LiteLLM and confirmed taking and testing 9 Anthropic, OpenAI and Gemini keys. RPG Stealer lists AI coding tool credentials as targets. Mistral's Vibe sandboxes were accessed without authorization, and whether the GitHub tokens inside were taken has not been stated. The easier the integration, the more one breach costs.

For practitioners in Taiwan: finance, healthcare and legal teams that promised customers non-retention should map each promise to a model version, not a vendor name. For keys, the old advice holds: rotatable, rate-limited and not in plaintext files is cheaper than investigating afterwards.

## Today's News

### Vendors

- **[Zero retention narrows at Anthropic](https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/)** (The Decoder): the 30-day default retention extends from Fable and Mythos to Opus 5.6, across the API, Claude Code, Bedrock, Google Cloud and Microsoft Foundry.
  - **Why it matters**: retention is tied to the model version, so upgrading a model can change your compliance terms too.
- **[SpaceX and Claude outputs](https://the-decoder.com/elon-musks-spacexsi-reportedly-trained-grok-on-claudes-answers/)** (The Decoder, citing the New York Times): reportedly SpaceX staff compared Grok against Claude for over a year and used Claude replies as training data, against the terms of service. This is a report, not an official statement, and I did not read the original.
- **[Qwen-Audio-4](https://finance.sina.com.cn/roll/2026-12-30/doc-inkfwunk5231302.shtml)** (via Shanghai Securities News): Live, TTS and ASR; ASR covers 153 languages, Live starts at 0.18 yuan per minute, no open weights seen. I could not find an official page, so rankings and specs follow the report.

### Models and Infrastructure

- **[MOBIUS-1 Flash](/posts/daily/2026-12-31-model-vllm-sr-mobius-1-flash-en)** (our model card): an Apache-2.0 looped-transformer decision model that does not generate long text; the 93.1% on Decision Bench is the team's own measurement.
- **[Qwen-Image-3.5](https://qwen.ai/blog?id=qwen-image-3.5)** (Qwen blog): claims to keep unspecified regions unchanged across hundreds of edit rounds. Release date not confirmed.
- **[SeedWorld 1.0 Preview](https://seed.bytedance.com/zh/seedworld)** (ByteDance Seed): a "programmable world model" where layout, object motion and camera path are specified separately. Release date not confirmed.

### Security

- **[RPG Stealer](/posts/daily/2026-12-31-security-rpg-stealer-macos-ai-credentials-en)** (our security alert): details and defenses are in that article.
- **[LiteLLM targeted](https://www.ithome.com.tw/news/181771)** (iThome, relaying Lupovis): one group moved laterally via React2Shell (CVE-2025-55182); another used SQL injection through CVE-2026-42208 on exposed gateways. I did not read Lupovis's original report.
  - **Why it matters**: keep gateways off the public internet and cap upstream key usage.
- **[Mistral Vibe sandboxes accessed without authorization](https://www.ithome.com.tw/news/181782)** (iThome): Vibe Code and Vibe Work sandboxes created Nov 3–4 are affected; users are told to revoke and replace stored credentials. Method and number of users are unpublished, and this has a single source so far.
- **Google test environment and UI-TARS**: both were covered yesterday in the [12/30 daily](/posts/daily/2026-12-30-ai-agent-daily-en). Google's statement is [here](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/); the UI-TARS flaw CVE-2026-81735 (CVSS 10.0) is exploited, with the fix merged on GitHub but not published to npm ([The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html)).

### Regulation and Governance

- **[US House Energy and Commerce hearing](https://democrats-energycommerce.house.gov/media/press-releases/pallone-announces-february-9-hearing-ai-ceos)** (committee Democrats' site): hearing with frontier AI CEOs on Feb 9, 2027; witnesses include Amodei and Pichai.
- **[Five Democratic governors propose a frontier AI framework](https://statescoop.com/if-washington-wont-lead-states-must-five-governors-offer-framework-for-regulating-frontier-ai-development)** (StateScoop): states should step in if Washington does not.
- **[First harmonised standard for the EU AI Act](https://digital-strategy.ec.europa.eu/en/node/17580/printable/pdf)** (European Commission): EN 18286:2026 (AI quality management system) is in the Official Journal; compliance gives high-risk AI providers a presumption of conformity.
  - **Why it matters**: for Taiwanese suppliers selling into the EU, this is the first standardized path to follow.

### Regions

- **[South Korea: financial agent sandbox](https://mbiz.heraldcorp.com/article/10983713)** (Herald Business): infrastructure checks in January, sandbox from February; phase one covers transfers between a user's own accounts and limited everyday payments, phase two adds transfers to others and deposits.
- **[India: AI regulation consultation](https://dig.watch/updates/india-consultation-regulatory-framework-ai)** (Dig.Watch): 26 questions, including mandatory pre-release safety testing for frontier models, liability when an agent pays without authorization, and an AI Safety Institute.
- **[Japan: sovereign AI model procurement](https://www.ithome.com.tw/news/181773)** (iThome): requires model weights and inference configs deployable in the government cloud. Date not confirmed.
- Other regions: Taiwan, Southeast Asia, Africa, Latin America, Oceania and the Middle East were searched; no reliable, AI-specific new event in the last 48 hours, so they are omitted.

### Business and Funding

- **[Robbyant raises about $840M Series A](https://entrepreneur.economictimes.indiatimes.com/amp/news/funding/ant-group-backed-robbyant-raises-840-mn-series-a-funding/137128790)** (Economic Times): Ant Group-backed embodied AI startup behind the LingBot models; some outlets report nearly $900M.

### Technical Progress

- **[Arxiv Digest](/posts/daily/2026-12-31-ai-agent-arxiv-digest-en)** (our digest): three papers show that shortcuts for judging whether an agent improved (single before/after comparison, counting only zero wrong actions, memory schemas that list only field names) misjudge under the authors' setups. All are preprints, mostly self-measured, in one or two domains.
- **[GitHub Digest](/posts/daily/2026-12-31-ai-agent-github-digest-en)** (our digest): cursor/plugins, RAGFlow, Moltskin Browser and others; no major framework releases today.
- **[mcp-check](/posts/daily/2026-12-31-tool-mcp-check-en)** (our tool pick): contract and token-budget checks for MCP servers in CI. The project is new, and that article only read the README.

## Key Numbers

| Item | Figure | Source |
|------|--------|--------|
| Opus 5.6 default data retention | 30 days | [The Decoder](https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/) |
| LiteLLM keys confirmed taken and tested | 9 | [iThome](https://www.ithome.com.tw/news/181771) |
| UI-TARS CVE-2026-81735 | CVSS 10.0 | [The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html) |
| Qwen-Audio-4 Live starting price | 0.18 yuan per minute | [Shanghai Securities News via Sina](https://finance.sina.com.cn/roll/2026-12-30/doc-inkfwunk5231302.shtml) |
| Robbyant Series A | about $840M | [Economic Times](https://entrepreneur.economictimes.indiatimes.com/amp/news/funding/ant-group-backed-robbyant-raises-840-mn-series-a-funding/137128790) |

## Today's Digests

- [AI Agent Arxiv Digest — 2026-12-31](/posts/daily/2026-12-31-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-31](/posts/daily/2026-12-31-ai-agent-github-digest-en)
- [Model card: MOBIUS-1 Flash](/posts/daily/2026-12-31-model-vllm-sr-mobius-1-flash-en)
- [Security alert: RPG Stealer](/posts/daily/2026-12-31-security-rpg-stealer-macos-ai-credentials-en)
- [Tool pick: mcp-check](/posts/daily/2026-12-31-tool-mcp-check-en)

## What to Watch Tomorrow

- Whether Anthropic or the cloud platforms clarify exceptions to the Opus 5.6 retention policy, and whether Bedrock and others handle it differently.
- Whether the Mistral Vibe incident gets a second source, and whether the GitHub tokens in the sandboxes were taken.
- Gemini 3.6 Flash list-price changes take effect on January 1, as logged in yesterday's pricing tracker; watch actual bills.

## Takeaway

I used to think a zero-data-retention contract was a stable guarantee; today I noticed it follows the model version, and a vendor can rewrite the default with each new model. A non-retention promise to customers needs a compliance list down to the model version, not just the vendor.

## References

- [Anthropic limits Zero Data Retention for businesses using Claude Opus 5.6 — The Decoder](https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/)
- [SpaceX reportedly trained Grok on Claude's answers — The Decoder](https://the-decoder.com/elon-musks-spacexsi-reportedly-trained-grok-on-claudes-answers/)
- [Qwen-Audio-4 series — Shanghai Securities News (Sina Finance)](https://finance.sina.com.cn/roll/2026-12-30/doc-inkfwunk5231302.shtml)
- [Qwen-Image-3.5 — Qwen blog](https://qwen.ai/blog?id=qwen-image-3.5)
- [SeedWorld — ByteDance Seed](https://seed.bytedance.com/zh/seedworld)
- [LiteLLM targeted with React2Shell and SQL injection — iThome](https://www.ithome.com.tw/news/181771)
- [Mistral Vibe cloud sandboxes accessed without authorization — iThome](https://www.ithome.com.tw/news/181782)
- [Japan sovereign AI model procurement — iThome](https://www.ithome.com.tw/news/181773)
- [Unauthorized exfiltration from a testing environment — Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)
- [Hackers exploit CVSS 10.0 ByteDance UI-TARS flaw — The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html)
- [Pallone announces February 9 hearing with AI CEOs — House Energy and Commerce Democrats](https://democrats-energycommerce.house.gov/media/press-releases/pallone-announces-february-9-hearing-ai-ceos)
- [Five governors offer framework for regulating frontier AI — StateScoop](https://statescoop.com/if-washington-wont-lead-states-must-five-governors-offer-framework-for-regulating-frontier-ai-development)
- [First harmonised standard supporting the AI Act — European Commission](https://digital-strategy.ec.europa.eu/en/node/17580/printable/pdf)
- [South Korea financial AI agent sandbox — Herald Business](https://mbiz.heraldcorp.com/article/10983713)
- [India consultation on AI regulatory framework — Dig.Watch](https://dig.watch/updates/india-consultation-regulatory-framework-ai)
- [Robbyant raises $840M Series A — Economic Times](https://entrepreneur.economictimes.indiatimes.com/amp/news/funding/ant-group-backed-robbyant-raises-840-mn-series-a-funding/137128790)
