---
title: "AI Daily — 2026-12-23"
date: 2026-12-23
category: daily
tags: [ai-agent, daily]
lang: en
description: "Channels between agents are taking shape, but who holds the channel and who gets in matters more than the protocol; before plugging an agent into someone else's platform, ask whether the channel can be taken away"
tldr: "Anthropic released Claude Opus 5.6 and Sonnet 5.6 at unchanged prices; Meta launched Muse Network for agent-to-agent coordination while its WhatsApp block on third-party agents drew India's competition regulator; OpenAI's Agents SDK added an A2A executor; pymilvus 3.0.6 was poisoned and Trusted Publishing shipped it; Pickle and Earendil raised $73M and $25M"
draft: false
type: digest
series:
  name: "AI Daily"
  order: 130
---

> :globe: [中文版](/posts/daily/2026-12-23-ai-agent-daily)

## One-line take

**Channels between agents opened and tightened on the same day: Meta lets its own agents coordinate while being accused of blocking others', and OpenAI made A2A an optional outward interface. If your agent depends on someone else's platform, assess whether the channel can be taken away before you talk features.**

## Quick scan

- **[Claude Opus 5.6 and Sonnet 5.6](/posts/daily/2026-12-23-model-anthropic-claude-opus-5-6-sonnet-5-6)** (our model card): same prices as before; Opus 5.6 scores 57.6% on FrontierCode 2.0 Main (Opus 5.5: 47.3%). Teams on Opus 5.5 can run a side-by-side on their own tasks instead of waiting for leaderboards.
- **[pymilvus 3.0.6 poisoning](/posts/daily/2026-12-23-security-pymilvus-pypi-trusted-publishing-stealer)** (our security alert): on import it collects cloud credentials and AI coding agent settings; if your RAG backend uses Milvus, check whether any image was rebuilt after 07:24 UTC on Dec 22.
- **[Meta Muse Network](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/)** (Meta): a user's agent can compare calendars and relay information with a trusted contact's agent over an encrypted channel, with the conversation viewable live. Agent-to-agent consumer products now come from big vendors.
- **[OpenAI Agents SDK v0.29.0](https://github.com/openai/openai-agents-python/releases/tag/v0.29.0)** (GitHub): adds an optional A2A executor so an agent can be served over the Agent2Agent protocol; self-built agents get an official way to be called by other frameworks.

## Analysis: a channel's value is its connections, and the holder decides whether it stays open

I think today's seemingly unrelated items describe one thing: channels between agents are forming, a channel's value comes from how many parties it connects, and its holder opens or closes it according to its own interest. (Framework: network effects)

First evidence: Meta. [Muse Network](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/) lets a user's Muse agent compare calendars and relay information with a trusted contact's Muse over an encrypted channel; the user can watch the conversation live and limit what is shared. This is a classic network-effects product: the more counterparts your agent can reach, the more useful it is, so Meta has every reason to get users to bring others in.

Second evidence: the other side of the same company. Citing a Reuters exclusive, India's Economic Times reports that [India's Competition Commission will look at](https://economictimes.indiatimes.com/tech/technology/metas-whatsapp-ai-agent-ban-faces-cci-complaint-as-rivals-seek-interim-relief-in-india/articleshow/136952488.cms) allegations that Meta blocks third-party general-purpose AI agents on WhatsApp. A nonprofit filed on Dec 19; the CCI has not decided whether to open an investigation, and the UK, EU and Brazil are also watching. Put the two together: Meta's own agents interoperate inside the network while outside agents stay out. The more a channel is worth, the stronger the incentive to close it.

Third evidence: a force pulling the other way. OpenAI Agents SDK [v0.29.0](https://github.com/openai/openai-agents-python/releases/tag/v0.29.0) adds an optional A2A executor, Cloudflare Agents SDK [v0.38.0](https://developers.cloudflare.com/changelog/post/2026-12-22-pi-harness-pi-1-11) moves PiHarness to Pi 1.11, and our [Earendil funding brief](/posts/daily/2026-12-23-funding-earendil) covers a bet that an open-source harness need not be tied to one model vendor. Open protocols and open harnesses are a second path besides the channel holders. But a protocol only decides whether you can connect, not whether the other side will let you: A2A lets your agent serve others, it does not get your agent into WhatsApp.

What it means for Taiwan teams: if your product's value depends on an agent entry point inside a closed platform, that entry point is your biggest single point of failure, and a policy or contract change can kill it. I think the steadier approach is to hedge: put core flows on open interfaces such as A2A and MCP rather than betting the only user entry on one platform, list the platform dependency in your risk register, and keep at least one route to users that does not go through it.

## Today's news

### Vendors

- **[Cognition brings Devin to iOS and iPadOS](https://techcrunch.com/2026/12/22/cognition-brings-its-ai-coding-agent-devin-to-iphone-and-ipad)** (TechCrunch): start tasks from the phone, get push notifications when a decision is needed, review and merge PRs, with voice support; Pro and Max in-app subscriptions are $25.99 and $259.99 per month. TechCrunch is the only source.
  - **Why it matters**: the coding agent's interaction point moves from the IDE to phone notifications; settle who is accountable for review and merge first, because quick approvals on a phone easily turn into rubber stamps.
- **[OpenAI GPT-6.2 Cyber](https://openai.com/index/introducing-gpt-6-2-cyber/)** (OpenAI): a security-specialized model offered to selected customers through Daybreak Red, including Amazon Bedrock. OpenAI says it reaches 82.7% on ExploitBench Plus versus 63.5% for Gemini Titanium and 36.5% for Mythos 5.2; these are vendor-reported, we found no independent reproduction, and the release date still needs human confirmation (the page timestamp and media reports differ by a day).
  - **Why it matters**: an offense-and-defense model limited to selected customers is out of reach for most defenders today, while the same capability may sit with a few organizations first.

### Models and infrastructure

- **[Claude Opus 5.6 and Sonnet 5.6](/posts/daily/2026-12-23-model-anthropic-claude-opus-5-6-sonnet-5-6)** (our model card): unchanged prices, 1M context, Sonnet 5.6 becomes the Free-plan default; high-risk requests such as biology and cybersecurity are routed by classifiers to an older model.
- **[Kimi K3.2 Flash](/posts/daily/2026-12-23-model-moonshot-ai-kimi-k3-2-flash)** (our model card): 1M context, $0.30 input / $1.20 output per million tokens; Moonshot suggests K3.1 Pro plans while several Flash instances execute in parallel; API and weights arrive in a few weeks.
- **[Benchmark shifts](/posts/daily/2026-12-23-benchmark-multi)** (our leaderboard tracking): GPT-6.3 Astra (Max) tops CursorBench 4.1 at 67.7% with Opus 5.6 entering for the first time; Opus 5.6 leads AA Intelligence Index v5.1 at 64.8.

### Security

- **[pymilvus 3.0.6 poisoning](/posts/daily/2026-12-23-security-pymilvus-pypi-trusted-publishing-stealer)** (our security alert): the attacker controlled a merge-bot account, pushed straight to master and cut a release, and Trusted Publishing shipped it; the payload had a bug and sent no data, but rolling back to 3.0.5 and rotating credentials is still advised.
- **[CVE-2026-70094, zero-click RCE in the VS Code debugger](https://finance.sina.com.cn/tech/roll/2026-12-22/doc-inkeypiy2613831.shtml)** (Sina Finance, relayed): Pluto Security says VS Code-based AI IDEs including Cursor and Google Antigravity can execute code on opening a malicious folder, before the trust prompt; Microsoft patched it on Nov 10 in VS Code 1.145.3. We only read the Chinese media relay, not Pluto's original report.
  - **Why it matters**: teams on VS Code-based AI IDEs should confirm the bundled version is 1.145.3 or later before opening project folders from outside sources.
- **[F5 AI Guardrails SSRF (CVE-2026-144435)](https://cybersecuritytracker.ai/vulnerabilities/CVE-2026-144435)** (cybersecuritytracker): CVSS 4.0 score 8.5, exploited in the wild and added to CISA KEV with a Dec 23 remediation deadline; requires admin privileges and a non-default configuration. We only read the tracker page.

### Regulation and governance

- **[White House AI task force memo](https://www.whitehouse.gov/wp-content/uploads/2026/12/SI_Force_Protecting_America.pdf)** (White House): an 18-page legal memo telling agencies to use existing law against four AI harm areas: child and family harm, financial crime, cyberattacks and national security; it does not rule out new legislation and sets no deadline or budget.
- **[Anthropic speed-limit pilot results](https://www.anthropic.com/news/piloting-a-speed-limit)** (Anthropic): during the 14-day waiting period, only 0.3% of usage on the new frontier model went to capabilities research, versus about 12% in the first 14 days of the prior generation; Anthropic wants other developers and policymakers to look at it. Figures are company-reported.

### Regions

- **East Asia (Korea)**: [Pickle's $73M Series A](/posts/daily/2026-12-23-funding-pickle) (our funding brief); also Seoul enterprise AI startup [Dalpha raised a $35M Series A](https://us.acrofan.com/detail.php?number=1030210) with K2 Investment Partners and Krafton, building Social World Models that predict human reactions.
- **South Asia (India)**: the CCI looks at Meta's block on third-party agents on WhatsApp; see the analysis above.
- **Europe**: [Dutch Desert Ant Labs raised a €21M seed](https://www.eu-startups.com/2026/12/dutch-ai-startup-desert-ant-labs-raises-e21-million-to-turn-your-cellphone-a-data-centre/) co-led by Plural and Relentless, for efficient models that run directly on phones and laptops. Single source; we did not cross-check.
- **Middle East**: [Dubai's DIFC enacted updated data protection regulations](https://gulfbusiness.com/en/2026/artificial-intelligence/difc-enacts-updated-data-protection-regulations-to-strengthen-ai-governance), amending Regulation 10 and adding a Regulation 11 certification scheme that clarifies developer and deployer responsibilities for AI systems; certification becomes mandatory on Jan 1, 2028. The DIFC site could not be read that day, so this relies on media reports.
- **Africa**: [Central Bank of Kenya tightens AI rules for payment providers](https://cioafrica.co/cbk-tightens-ai-rules-for-payment-providers-over-identity-fraud): AI onboarding and identity verification may not run without human oversight, with four assurance levels, deepfake detection and 24-hour incident reporting. One media source; we did not read the bank's original text.
- **Latin America**: [Brazil's Chamber delayed the vote on AI bill 2338/2023 to early February 2027](https://latintimes.com/brazil-ai-bill-vote-delayed-february-2027-603248); the Dec 16 draft includes fines up to 2% of global revenue and chatbot protections for minors, and the text may still change.
- Taiwan, Southeast Asia, Oceania: no qualifying AI event found in the 48-hour window; omitted.

### Technical progress

Today's [Arxiv Digest](/posts/daily/2026-12-23-ai-agent-arxiv-digest-en) shares one thread across its three papers: the safety nets around agents often fail to catch things. The papers report that even a full snapshot restore leaves some injection damage behind, that a self-evolving agent can still violate rules that stay visible, and that self-improvement judged by a single validation score may keep the lucky run rather than real experience. All three are preliminary evidence from simulated or small-scale setups; see the Digest for limits. On frameworks, [OpenAI Agents SDK v0.29.0](https://github.com/openai/openai-agents-python/releases/tag/v0.29.0) adds the A2A executor and cooperative cancellation for non-streaming Runner tasks, and [Cloudflare Agents SDK v0.38.0](https://developers.cloudflare.com/changelog/post/2026-12-22-pi-harness-pi-1-11) upgrades PiHarness to Pi 1.11, where `session.abort()` returns unprocessed queued messages and Pi 1.10 and below are no longer supported.

### Business and funding

- **[Pickle Series A $73M](/posts/daily/2026-12-23-funding-pickle)** (our funding brief): led by Altos Ventures and HongShan; the company says Korean monthly actives grew from about 40,000 to 1 million in two months.
- **[Earendil seed $25M](/posts/daily/2026-12-23-funding-earendil)** (our funding brief): led by USV, Accel and Balderton, alongside the public alpha of Pi Roam, an open-source agentic operating system.

## Key numbers

| Item | Number | Source |
|------|--------|--------|
| Opus 5.6 on FrontierCode 2.0 Main | 57.6% (Opus 5.5: 47.3%) | [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) |
| Kimi K3.2 Flash price (per million tokens) | $0.30 input / $1.20 output | [Moonshot](https://www.kimi.ai/blog/kimi-k3-2-flash) |
| Pickle Series A | $73M | [Korea Times](https://koreatimes.co.kr/business/companies/20261222/ai-agent-pickle-draws-73-mil-investment) |
| Earendil seed round | $25M | [Earendil](https://earendil.com/posts/announcing-roam-and-seed/) |
| Share of usage on capabilities research during the waiting period | 0.3% (prior generation about 12%) | [Anthropic](https://www.anthropic.com/news/piloting-a-speed-limit) |
| CursorBench 4.1 top score | GPT-6.3 Astra (Max) 67.7% | [Our benchmark report](/posts/daily/2026-12-23-benchmark-multi-en) |

## Today's digests

- [AI Agent Arxiv Digest — 2026-12-23](/posts/daily/2026-12-23-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-23](/posts/daily/2026-12-23-ai-agent-github-digest-en)
- [Model card: Claude Opus 5.6 and Sonnet 5.6](/posts/daily/2026-12-23-model-anthropic-claude-opus-5-6-sonnet-5-6-en)
- [Model card: Kimi K3.2 Flash](/posts/daily/2026-12-23-model-moonshot-ai-kimi-k3-2-flash-en)
- [Benchmark shifts: CursorBench 4.1, AA Coding Agent Index, AA Intelligence Index](/posts/daily/2026-12-23-benchmark-multi-en)
- [Security alert: pymilvus 3.0.6 poisoned](/posts/daily/2026-12-23-security-pymilvus-pypi-trusted-publishing-stealer-en)
- [Funding brief: Pickle Series A $73M](/posts/daily/2026-12-23-funding-pickle-en)
- [Funding brief: Earendil Seed $25M](/posts/daily/2026-12-23-funding-earendil-en)
- [AI Engineer interview practice — 2026-12-23: ML System Design](/posts/daily/2026-12-23-ai-interview-daily-en)
- [Product Builder interview practice — 2026-12-23: Strategy & Execution](/posts/daily/2026-12-23-product-builder-interview-daily-en)

## Watch tomorrow

- Meta's response to the India CCI and whether the CCI opens a case: the first test of whether blocking third-party agents counts as abuse of market position.
- When Kimi K3.2 Flash's API and open weights go live, and whether community tests match the official Terminal-Bench 4.1 figure.
- Follow-up on pymilvus: Milvus's post-mortem, and whether other projects see the same hijacked-bot-account technique.

## Takeaway

I used to treat open protocols like A2A and MCP as the answer to agent interoperability; today shows a protocol only settles whether you can technically connect, while the platform still decides whether you get in. For Taiwan teams choosing an integration route, compare more than protocol support: look at whether the channel's holder has a record and an incentive to block third parties.

## References

- [Anthropic: Claude Opus 5.6 and Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Meta: Muse Network](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/)
- [Moonshot: Kimi K3.2 Flash](https://www.kimi.ai/blog/kimi-k3-2-flash)
- [Earendil: Roam and seed round](https://earendil.com/posts/announcing-roam-and-seed/)
- [Korea Times: Pickle funding](https://koreatimes.co.kr/business/companies/20261222/ai-agent-pickle-draws-73-mil-investment)
- [TechCrunch: Devin comes to iPhone and iPad](https://techcrunch.com/2026/12/22/cognition-brings-its-ai-coding-agent-devin-to-iphone-and-ipad)
- [OpenAI Agents SDK v0.29.0](https://github.com/openai/openai-agents-python/releases/tag/v0.29.0)
- [Cloudflare Agents SDK: Pi 1.11 support](https://developers.cloudflare.com/changelog/post/2026-12-22-pi-harness-pi-1-11)
- [Sina Finance: CVE-2026-70094](https://finance.sina.com.cn/tech/roll/2026-12-22/doc-inkeypiy2613831.shtml)
- [cybersecuritytracker: CVE-2026-144435](https://cybersecuritytracker.ai/vulnerabilities/CVE-2026-144435)
- [White House AI task force memo](https://www.whitehouse.gov/wp-content/uploads/2026/12/SI_Force_Protecting_America.pdf)
- [Economic Times: WhatsApp AI agent ban and the CCI](https://economictimes.indiatimes.com/tech/technology/metas-whatsapp-ai-agent-ban-faces-cci-complaint-as-rivals-seek-interim-relief-in-india/articleshow/136952488.cms)
- [Gulf Business: DIFC data protection regulations](https://gulfbusiness.com/en/2026/artificial-intelligence/difc-enacts-updated-data-protection-regulations-to-strengthen-ai-governance)
- [CIO Africa: Kenya central bank AI rules](https://cioafrica.co/cbk-tightens-ai-rules-for-payment-providers-over-identity-fraud)
- [Latin Times: Brazil AI bill vote delayed](https://latintimes.com/brazil-ai-bill-vote-delayed-february-2027-603248)
- [Acrofan: Dalpha Series A](https://us.acrofan.com/detail.php?number=1030210)
- [EU-Startups: Desert Ant Labs](https://www.eu-startups.com/2026/12/dutch-ai-startup-desert-ant-labs-raises-e21-million-to-turn-your-cellphone-a-data-centre/)
- [OpenAI: GPT-6.2 Cyber](https://openai.com/index/introducing-gpt-6-2-cyber/)
- [Anthropic: speed-limit pilot](https://www.anthropic.com/news/piloting-a-speed-limit)
