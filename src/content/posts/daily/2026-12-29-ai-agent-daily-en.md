---
title: "AI Daily — 2026-12-29"
date: 2026-12-29
category: daily
tags: [ai-agent, daily]
lang: en
description: "What an agent may touch is being written down at every layer: platform bans on unauthorized agents, license terms that name who is excluded, and credential failures in memory and sandboxes. Treat agent permissions as short-lived, single-purpose and revocable."
tldr: "Google bars unauthorized AI agents from Ad Manager from January 2027; Anthropic disabled a Claude Desktop device-check module after criticism; Ant Group's license names Anthropic as excluded; China's draft AI Law got its first reading; the Mistral Vibe sandbox breach and an arXiv paper on memory and permission both point to the same rule: agent permissions should be explicit, short-lived and revocable."
draft: false
type: digest
series:
  name: "AI Daily"
  order: 136
---

> :globe: [中文版](/posts/daily/2026-12-29-ai-agent-daily)

## One-line verdict

**Today's news points one way: what an agent may touch is moving from "allowed by default" to "authorized in writing" at every layer: platform policy, licensing, memory and sandbox credentials. Teams should make their agents' permissions short-lived, single-purpose and revocable before someone else does it for them.**

## Quick takes

- **[Google Ad Manager](https://the-decoder.com/google-will-ban-ai-agents-from-accessing-its-ad-platforms-starting-in-january-2027/)** (The Decoder): from January 2027, AI agents and autonomous browsers need Google's permission to operate Ad Manager and DV360; Google Ads is not covered. If your agent clicks through the web UI, plan a move to the official APIs.
- **[Mistral Vibe sandbox breach](/posts/daily/2026-12-29-security-mistral-vibe-sandbox-breach)** (our security alert): sandboxes created on Nov 3 and 4 may have exposed GitHub code and keys, and users were told about 50 days later. Rotate any key those tasks could reach.
- **[China's draft AI Law](https://www.globaltimes.cn/page/202612/1377019.shtml)** (Global Times): 81 articles with tiered, category-based governance, sent to the NPC Standing Committee for a first reading. Track the text, not just the headlines, if you sell into China.
- **[US chip export control bill](https://www.axios.com/2026/12/27/trump-chip-exports-china-bill)** (Axios): the president says he will not sign it but will let it take effect. Budget for compliance risk on compute and hardware purchases.

## Analysis: the cost of authorization is moving from implicit to explicit

I think today's stories look unrelated but make one point in transaction-cost terms: agents pushed the cost of "getting through the door" close to zero, and the gatekeepers at each layer are now making that cost explicit, so every access has an authorization someone can be held to.

The first layer is the platform. Google changed the "Prohibited Activities" section for Ad Manager so that AI agents and autonomous browsers may not read or modify accounts, campaigns or ad data without explicit permission, and it recommends the Google Marketing Platform and Ad Manager APIs instead. Google's Ads liaison later clarified that this is not a blanket ban and that compliant third-party integrations remain welcome. The cheap route of an agent driving a web UI is closing; the replacement is an API with its own auditing and quotas.

The second layer is licensing. Ant Group's inclusionAI moved RefineICL-2 to "MIT + NO CLAUDE", which bars Anthropic and its affiliates from using it for training or evaluation, and TechNode also reports a Chinese podcast platform, WavPub, restricting Claude's crawler. This is not a technical safeguard. It uses license terms to exclude a named party, so "open means anyone can take it" now has named exceptions.

The third layer is the agent's own permissions. The Mistral Vibe incident shows that a cloud sandbox holding users' code and authorizations loses its isolation once a platform-side credential is stolen. In today's Arxiv Digest, the Memory Is Not Permission authors argue that once memory is summarized and merged, more actions look authorized than the sources justify, so provenance must be checked before tool calls. Both say the same thing: authorization should not be implicit, long-lived or paraphrasable.

For practitioners: if your product depends on agents operating someone else's web interface (ads, e-commerce back offices, reporting), the policy risk on that path is rising, so list which flows have an official API alternative. If you use a cloud agent service, ask for short-lived, single-repo tokens and add incident-notification time to your selection criteria.

## Today's news

### Vendors

- **[OpenAI Codex Cloud](https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/)** (9to5Mac): adds live iPhone and iPad app previews. Describe an app in ChatGPT on your phone, a cloud environment builds it, and you preview and iterate beside the chat without a Mac or Xcode.
  - **Why it matters**: the bar for a mobile prototype drops from "owns a Mac" to "owns a phone", but signing and App Store submission are still yours.
- **[Anthropic Claude Desktop](https://the-decoder.com/anthropic-faces-criticism-over-hidden-data-collection-in-claude-apps/)** (The Decoder): a user testing the Windows app found a device-check module called "Umber Finch" that ran 153 system queries and produced a 136-field report. Anthropic's Addy Osmani said it was a test on select accounts to detect account farms and resale, that it did not read chats, and that it is now disabled.
  - **Why it matters**: desktop agents can see a lot of local data, so procurement should ask what the vendor collects on the endpoint, not just how good the model is.
- **[Vercel AI Gateway](https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway)** (Vercel): launches Auto Routing, where the gateway picks the model for each request.

### Models and infrastructure

- **[Sand.ai MAGI-2](/posts/daily/2026-12-29-model-sand-ai-magi-2)** (our model card): base weights of the joint audio-video generation model are now open, 482B total parameters, with commercial use under a separate license.
- **[Ant inclusionAI Ling-3.3-flash](https://developer.ant-ling.com/en/blogs/ling-3.3-flash)** (Ant Ling blog): an open multimodal model with about 560B parameters, 25B active per token and native 1M context. The vendor says its Artificial Analysis intelligence index rose from 30 to 41; that figure is self-reported and not independently reproduced.

### Security

- **[Mistral Vibe sandbox breach](/posts/daily/2026-12-29-security-mistral-vibe-sandbox-breach)** (our security alert): see the quick takes and analysis above; the alert has the full defensive checklist.

### Technical progress

- **Arxiv Digest summary**: the papers share one question: is what you measured what you think you measured? 3DGameAgentBench finds that checking only the final turn misses earlier requirements (25 of 53 games that passed every final-turn test failed an earlier requirement). A Good Hunch finds that part of a search agent's answer is already in its query before searching. Memory Is Not Permission argues that remembered content should not automatically authorize tool calls. All three are arXiv preprints with mostly author-run results; limits are in the [Arxiv Digest](/posts/daily/2026-12-29-ai-agent-arxiv-digest-en).
- **[Pydantic AI v2.85.0](/posts/daily/2026-12-29-framework-pydantic-ai-v2.85.0-en)** (our framework update): MCP skills can be loaded lazily, but `pydantic_evals` boolean matching is stricter, so previously green tests may turn red after upgrading.

### Tools and ecosystem

- **[Tencent cloud storage for agents](https://technode.com/2026/12/28/tencent-begins-testing-cloud-storage-built-for-ai-agents-including-deepseek-and-openclaw/)** (TechNode): internal testing has begun for storage that lets agents share files and context across apps and devices. It offers 5GB free, supports DeepSeek Harness and OpenClaw, and connects via MCP or custom connectors. This is a single-source report.
- **Today's GitHub trending**: several projects package a whole workflow as an agent skill, and one red-team agent runs its toolchain inside a Docker sandbox. See the [GitHub Digest](/posts/daily/2026-12-29-ai-agent-github-digest-en).

### Regulation and governance

- **[US chip export control bill](https://www.axios.com/2026/12/27/trump-chip-exports-china-bill)** (Axios): the Export Controls Modernization Act passed Congress unanimously, and the president says he will neither sign nor veto it, letting it take effect unsigned. It strengthens congressional oversight of Commerce Department license reviews, and the White House is reported to worry about provoking a Taiwan Strait conflict.
  - **Why it matters**: Taiwan's server and component supply chain will feel license-review uncertainty first, so keep compliance clauses in procurement and shipping contracts.
- **[Singapore charges Megaspeed](https://www.businesstimes.com.sg/singapore/megaspeed-charged-conspiring-illegally-transfer-nvidia-chip-servers)** (Business Times): charged on Dec 28 under money-laundering-related rules for allegedly conspiring to transfer 576 servers with Nvidia chips (about US$162 million). The next hearing is on 2027-02-22.
- **[China's draft AI Law](https://www.globaltimes.cn/page/202612/1377019.shtml)** (Global Times): six chapters and 81 articles, with tiered and category-based governance, provisions for critical AI systems, and legal liability for failing security obligations. It is only at first reading, so the text may change.
  - **Why it matters**: teams with business in China should add the tier and critical-system criteria to their compliance tracking.
- **[German consumer group warns Meta](https://www.heise.de/news/Verbraucherzentrale-mahnt-Meta-wegen-KI-Agent-Muse-und-fehlendem-Impressum-ab-11572642.html)** (heise): the Lower Saxony consumer center sent a warning letter to Meta's Irish EU headquarters over the terms of its personal AI agent Muse and missing legal disclosures. Muse can connect to accounts, messages and contacts.

### Regional

- **[Saudi Arabia: AI-First policy for public bodies](https://www.middleeastainews.com/p/saudi-arabia-issues-ai-first-policy)** (Middle East AI News): SDAIA and the Digital Government Authority ask public bodies to evaluate AI first when designing services; no targets, deadlines or budget yet.
- **[India: two homegrown frontier models](https://www.indiatoday.in/technology/news/who-will-build-indias-first-frontier-ai-model-government-eyes-two-players-3069985-2026-12-28)** (India Today): the government wants at least two domestic builders to develop trillion-parameter models under the IndiaAI Mission; nine startups have released 15 homegrown models so far.

We also searched Southeast Asia, Africa, Latin America and Oceania and found no qualifying AI-specific events, so they are omitted. Singapore's case is covered under regulation.

## Key numbers

| Item | Number | Source |
|------|--------|--------|
| Servers allegedly transferred (Megaspeed) | 576 units, about $162M | [Business Times](https://www.businesstimes.com.sg/singapore/megaspeed-charged-conspiring-illegally-transfer-nvidia-chip-servers) |
| China draft AI Law | 6 chapters, 81 articles | [Global Times](https://www.globaltimes.cn/page/202612/1377019.shtml) |
| Umber Finch system queries / report fields | 153 / 136 | [The Decoder](https://the-decoder.com/anthropic-faces-criticism-over-hidden-data-collection-in-claude-apps/) |
| Ling-3.3-flash parameters / active | about 560B / 25B | [Ant Ling blog](https://developer.ant-ling.com/en/blogs/ling-3.3-flash) |
| India homegrown models | 9 startups, 15 models | [India Today](https://www.indiatoday.in/technology/news/who-will-build-indias-first-frontier-ai-model-government-eyes-two-players-3069985-2026-12-28) |

## Today's digests

- [AI Agent Arxiv Digest — 2026-12-29](/posts/daily/2026-12-29-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-29](/posts/daily/2026-12-29-ai-agent-github-digest-en)
- [Framework update: Pydantic AI v2.85.0](/posts/daily/2026-12-29-framework-pydantic-ai-v2.85.0-en)
- [Model card: MAGI-2](/posts/daily/2026-12-29-model-sand-ai-magi-2-en)
- [Security alert: Mistral Vibe cloud sandbox breached in November](/posts/daily/2026-12-29-security-mistral-vibe-sandbox-breach-en)

## What to watch tomorrow

- Follow-up details on Google's Ad Manager policy: beyond APIs, will there be a path for certified agents?
- Whether Mistral publishes a formal notice with the intrusion method and number of affected users.
- When Commerce publishes license-review details once the US chip export bill takes effect.

## Takeaway

I used to think "agents getting blocked" was mainly a technical problem (anti-bot checks, CAPTCHAs). Today the blockers are policy text and license terms: Google changed a policy, Ant changed a license, and a German consumer group sent a warning letter. For teams in Taiwan, the lesson is to add one column to the agent risk list: does the third-party interface you depend on allow automated access? That column is likely to bite before technical debt does.

## References

- [Google will ban AI agents from accessing its ad manager platforms starting in January 2027 — The Decoder](https://the-decoder.com/google-will-ban-ai-agents-from-accessing-its-ad-platforms-starting-in-january-2027/)
- [Anthropic faces criticism over hidden data collection in Claude apps — The Decoder](https://the-decoder.com/anthropic-faces-criticism-over-hidden-data-collection-in-claude-apps/)
- [China's draft AI Law submitted to NPC Standing Committee — Global Times](https://www.globaltimes.cn/page/202612/1377019.shtml)
- [Trump says he'll let chip export bill "move forward" — Axios](https://www.axios.com/2026/12/27/trump-chip-exports-china-bill)
- [Singapore charges Megaspeed — Business Times](https://www.businesstimes.com.sg/singapore/megaspeed-charged-conspiring-illegally-transfer-nvidia-chip-servers)
- [OpenAI adds live iPhone and iPad app previews to Codex Cloud — 9to5Mac](https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/)
- [Ant Group bars Anthropic from using its AI model — TechNode](https://technode.com/2026/12/28/ant-group-bars-anthropic-from-using-its-ai-model-as-chinese-platforms-restrict-claude/)
- [Tencent begins testing cloud storage built for AI agents — TechNode](https://technode.com/2026/12/28/tencent-begins-testing-cloud-storage-built-for-ai-agents-including-deepseek-and-openclaw/)
- [Open-sourcing Ling-3.3-flash — Ant Ling](https://developer.ant-ling.com/en/blogs/ling-3.3-flash)
- [Auto Routing is now available on AI Gateway — Vercel](https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway)
- [Verbraucherzentrale mahnt Meta wegen KI-Agent Muse ab — heise](https://www.heise.de/news/Verbraucherzentrale-mahnt-Meta-wegen-KI-Agent-Muse-und-fehlendem-Impressum-ab-11572642.html)
- [Saudi Arabia issues "AI-First" policy — Middle East AI News](https://www.middleeastainews.com/p/saudi-arabia-issues-ai-first-policy)
- [Who will build India's first frontier AI model? — India Today](https://www.indiatoday.in/technology/news/who-will-build-indias-first-frontier-ai-model-government-eyes-two-players-3069985-2026-12-28)
- [3DGameAgentBench — arXiv](https://arxiv.org/abs/2612.41291)
- [AI Agent Arxiv Digest — 2026-12-29](/posts/daily/2026-12-29-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-29](/posts/daily/2026-12-29-ai-agent-github-digest-en)
- [Security alert: Mistral Vibe cloud sandbox breached](/posts/daily/2026-12-29-security-mistral-vibe-sandbox-breach-en)
