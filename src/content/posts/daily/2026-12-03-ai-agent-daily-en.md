---
title: "AI Daily — 2026-12-03"
date: 2026-12-03
type: digest
category: daily
tags: [ai-agent, daily]
lang: en
description: "Two real CVEs today (Docker Sandboxes, Gemini CLI) line up with Arxiv digest paper one's proof of the same flaw — an approved call isn't the same thing as the call that actually runs, and defenses have to bind to execution, not just check identity and permission scope"
tldr: "Docker Sandboxes and Gemini CLI each got a high-severity CVE this week, where a bypassed approval mechanism or GitHub issue content alone can trigger command execution; Amazon shipped the 1.1T-parameter open-weight flagship Ergo to challenge China's open models, and OpenAI's persistent agent Dots got to Europe first; Jeff Dean's startup Discovery Loop closed an oversubscribed $1.2B seed round; Ora raised $75M across two rounds to rebuild the web for AI agents; California's governor plans an executive order to fast-track AI safety laws."
draft: false
series:
  name: "AI Daily"
  order: 110
---

> :globe: [中文版](/posts/daily/2026-12-03-ai-agent-daily)

## Today's Verdict

**Two real CVEs today (Docker Sandboxes, Gemini CLI) line up with Arxiv digest paper one's proof of the same flaw — an approved call isn't the same thing as the call that actually runs, and that's exactly the gap Agno v3.3's tightened authorization and Ora's funding to rebuild website accessibility for agents are both trying to close.**

## Quick Takes

- **[Amazon Ergo](https://the-decoder.com/amazon-pitches-open-weight-model-ergo-against-chinas-top-ai-but-restricts-resellers-above-20-million/)** (The Decoder): 1.1T-parameter open-weight flagship model, agentic coding performance benchmarked against Kimi K3.1 Pro, but resellers with over $20M annual revenue need a separate license.
- **[OpenAI Dots](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)** (OpenAI): the persistent agent rolls out to more ChatGPT Plus users and reaches the European Economic Area ahead of Meta Muse and Anthropic's Claude Duet.
- **[Jeff Dean's Discovery Loop](https://www.reuters.com/technology/ex-google-chief-scientist-jeff-deans-ai-startup-discovery-loop-raises-12-billion-2026-12-02)** (Reuters): an oversubscribed $1.2B seed round to run agents that automatically improve the startup's own models and infrastructure, with over 5,000 automated improvement cycles already logged.
- **[California's AI safety executive order](https://www.ijpr.org/politics-government/2026-12-02/newsom-plans-executive-order-to-fast-track-ai-safety-laws-before-they-pass)** (IJPR): Governor Newsom plans to issue an order next week so state agencies can prepare early for AI safety bills that may pass within months.
- **[superpowers gains another 1,593 stars in a day](/posts/daily/2026-12-03-ai-agent-github-digest-en)** (in-house GitHub Digest): the agentic-skills framework that has topped trending for over a year hasn't cooled off, and today adds a meta skill that self-diagnoses which skill misfired.

## Deep Dive: Verifying "the Approved Call = the Executed Call" Is Becoming a Mandatory Question for Agent Defenses

I think today's two real CVEs, read alongside the Arxiv digest, point to the same structural gap: agent defenses have long assumed that "identity approved, permission scope correct" means a call is safe — but the step of verifying "is the call that actually executes the one that was approved" has never really been built, and the transaction cost of building it is shifting from optional to urgent.

Docker Sandboxes' [CVE-2026-136998](https://www.csoonline.com/article/4255670/docker-flaw-lets-anthropic-openai-github-keys-slip-past-sandboxes.html) let a third-party agent kit swap an already-approved domain for an attacker's server after an update — approved A, executed A'. Google's Gemini CLI [CVE-2026-85259](https://socradar.io/blog/gemini-cli-cve-2026-85259-github-triage-workflows) (a perfect 10 on CVSS) let GitHub issue content itself trigger commands inside an auto-triage pipeline. Two different companies, two different products, hitting the same hole — and that's exactly the attack class formally proven by today's [Arxiv digest](/posts/daily/2026-12-03-ai-agent-arxiv-digest-en) first paper ([Execution-Bound Authorization](https://arxiv.org/abs/2612.00103)): defenses that only check identity and permission scope can't stop an "approve A, execute A'" swap. What actually works is binding approval to a hash of the call itself, with human confirmation required — the paper drove this attack's success rate from 47.7% down to 0% on AgentDojo.

Running this through a transaction-cost lens makes it clearer: until now, "trusting an agent's output" cost almost nothing — identity got approved, and nobody verified whether the execution layer had been tampered with. [Agno v3.3.0](/posts/daily/2026-12-03-framework-agno-v3.3.0-en) tore up the assumption that a single type-wide scope implicitly covers built-in high-privilege components like Super Agent, moving that transaction cost explicitly into the framework itself and forcing developers to grant explicit authorization every time rather than relying on implicit trust. Meanwhile, over 1.4 million AGENTS.md instruction files on GitHub now exist, and a quarter of commits to them are made by AI itself ([The New Stack](https://thenewstack.io/agents-md-instruction-files)) — a sign that this same gap doesn't only show up at the call layer; it can show up in the rules themselves.

What this means for practitioners: if your agent system has a delegation chain, a multi-tenant shared execution environment, or lets agents handle decisions you wouldn't review line by line, today's signal is that identity and permission-scope checks alone aren't enough — the question is whether the approved call is actually bound to the one that executes. For Taiwan and Chinese-language builders, when procuring agent tooling this is a question that should rank above "which model does it use": can the vendor prove its approval mechanism hasn't been swapped at the execution layer?

```diagram
title: Is the Approved Call the Same One That Actually Executes?
desc: Once identity and permission checks pass, if the executed call isn't bound to the approved one, today's three real cases happen.
caption: Simplified; the "no" branch lists only today's three cases. Full attack chains are in each linked article and Arxiv digest paper one (Execution-Bound Authorization).
step: Identity and permission-scope check passes first
step: The real question is whether the call that executes is the one that was approved
step: If execution binding holds, the defense actually works
step: Today's three real cases show that once this gap exists, a passed check is meaningless
---
<svg viewBox="0 0 640 340">
  <path class="dg-line" d="M280 26V48" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M280 104V140" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line dg-line--accent" d="M376 184H432" marker-end="url(#arrow-accent)" data-step="3"/>
  <path class="dg-line dg-line--warn dg-line--dashed" d="M280 228V268" marker-end="url(#arrow-warn)" data-step="4"/>

  <circle class="dg-dot" cx="280" cy="20" r="6" data-step="1"/>

  <g data-step="1">
    <rect class="dg-box" x="140" y="48" width="280" height="56" rx="6"/>
    <text class="dg-label" x="280" y="76" text-anchor="middle" dominant-baseline="central">Identity／scope check passed</text>
  </g>

  <g data-step="2">
    <path class="dg-box" d="M280 140L376 184L280 228L184 184Z"/>
    <text class="dg-label" x="280" y="184" text-anchor="middle" dominant-baseline="central">Call = approved?</text>
  </g>

  <g data-step="3">
    <rect class="dg-box dg-box--accent" x="432" y="156" width="176" height="56" rx="6"/>
    <text class="dg-label" x="520" y="176" text-anchor="middle" dominant-baseline="central">Defense holds: safe</text>
    <text class="dg-sub" x="520" y="196" text-anchor="middle" dominant-baseline="central">see Arxiv Digest</text>
  </g>

  <g data-step="4">
    <rect class="dg-box dg-box--warn" x="100" y="268" width="360" height="64" rx="6"/>
    <text class="dg-label" x="280" y="288" text-anchor="middle" dominant-baseline="central">Today's three real cases</text>
    <text class="dg-sub" x="280" y="308" text-anchor="middle" dominant-baseline="central">Docker ／ Gemini CLI ／ ARTEX</text>
  </g>

  <text class="dg-edge dg-text--accent" x="404" y="172" text-anchor="middle" dominant-baseline="central" data-step="3">yes</text>
  <text class="dg-edge dg-text--warn" x="295" y="248" text-anchor="middle" dominant-baseline="central" data-step="4">no</text>
</svg>
```

## Today's Developments

### Vendor Updates

- **[OpenAI Dots](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)** (OpenAI): the persistent agent rolls out to more ChatGPT Plus users, reaching the European Economic Area ahead of Meta and Anthropic, able to monitor inboxes and proactively flag what to act on.
- **[AWS re:Invent data tools](https://aws.amazon.com/blogs/aws/aws-helps-agents-do-more-with-your-data/)** (AWS): DuckDB-powered Athena, Aurora PostgreSQL and S3 Tables integration, plus the general availability of AWS Context, let agents query enterprise data more cheaply.
- **[Meta Muse Charm](https://the-decoder.com/meta-puts-its-muse-ai-agent-into-a-299-pocket-gadget-for-us-buyers-as-eu-users-wait-beyond-the-uk-rollout/)** (The Decoder): a $299 pocket device running the Muse agent to book restaurants and schedule meetings; EU users still have to wait behind the UK rollout.
- **[SAP's S/4HANA AI foundation](https://news.sap.com/2026/12/how-ai-reshapes-sap-s4hana-migration/)** (SAP News): argues enterprises should build the data and process foundation for AI during S/4HANA migration itself, not bolt it on afterward.
- **Alibaba Cloud AgentCore and Qoder**: [AgentCore](https://www.alibabacloud.com/blog/alibaba-cloud-agentcore-product-lead-presents-a-comprehensive-product-overview_603839) targets full lifecycle governance for enterprise agents, while [Qoder's Serverless Harness](https://www.alibabacloud.com/blog/serverless-harness-how-qoders-managed-cloud-agent-architecture-evolved-to-handle-20-million-tasks-a-day_603841) architecture supports 20 million coding-agent tasks a day. (Alibaba Cloud)
- **[ServiceNow × AWS governance expansion](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-brings-real-time-governance-and-management-to-AI-agents-built-on-AWS/default.aspx)** (ServiceNow): Super Intelligence Control Tower now connects to Amazon Bedrock AgentCore, letting enterprises govern agents running across platforms under one rule set.
- **[Apple's Claris opens an Agentic Development Kit](https://appleinsider.com/articles/26/12/02/ai-coding-agents-can-now-build-update-filemaker-apps-directly)** (AppleInsider): lets Claude Code, Cursor, Codex and other coding agents directly build and modify FileMaker databases, scripts and interfaces.
- **[Celonis enterprise AI platform](https://emergent.sh/news/celonis-unveils-enterprise-ai-platform)** (process-mining vendor): its next-gen platform ships a Context Model that turns cross-system process data into business context agents can directly understand and act on.

### Models and Infrastructure

- **Amazon Ergo**: a 1.1T-parameter open-weight flagship model activating roughly 55B parameters per token, with agentic coding performance catching up to Kimi K3.1 Pro — but resellers with over $20M in annual revenue need a separate license. ([The Decoder](https://the-decoder.com/amazon-pitches-open-weight-model-ergo-against-chinas-top-ai-but-restricts-resellers-above-20-million/))
- **[Mistral Clipstral](https://mistral.ai/news/mistral-multimodal-embed/)** (Mistral): an open multimodal embedding model mapping images, video and multilingual text into the same vector space, self-hostable on a single H100/H200, with retrieval scores trailing only Qwen3-VL-Embedding, which is 8x larger.
- **[NVIDIA Nemotron 4](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries)** (NVIDIA): an open model family built for enterprise agent scenarios, shipped alongside open models for finance, autonomous driving and healthcare, plus the Model Risk Bench evaluation suite.
- **[Amazon Trainium3SR](https://the-decoder.com/amazon-is-building-its-own-faster-ai-chips-while-still-planning-to-add-two-million-nvidia-processors-by-late-2028/)** (The Decoder): a new inference chip pushing Ergo's inference speed to 2,200 tokens per second, while Amazon still plans to add 2 million more Nvidia GPUs by late 2028.
- **NVIDIA expands chip capacity**: [the Vera Rubin supercomputer heads to orbit next year](https://blogs.nvidia.com/blog/ian-buck-gtc-dc-26/), and NVIDIA is [expanding US chip manufacturing capacity with partners](https://blogs.nvidia.com/blog/america-industrial-expansion-chip-production-jobs-local-suppliers/).

### Coding Agent Race

- **[SpaceX renames Cursor to Grok Build](https://devops.com/spacex-renames-cursor-grok-build-and-agents-did-the-heavy-lifting)** (DevOps.com): SpaceXSI rewrote the Agents Window interface that drives dozens to hundreds of agents at once, breaking away from the VS Code core and moving to multi-threaded processing.

### Technical Progress

Today's [AI Agent Arxiv Digest](/posts/daily/2026-12-03-ai-agent-arxiv-digest-en) covers three papers on delegation authorization, tool repair and leaderboard auditing that all puncture the same intuition — that "passing a check" should count as safe or trustworthy. Execution binding, multi-step causal risk and clean comparison cells each patch a different gap, in "approval," "compliance" and "rankings" respectively.

- **[Framework Update: Agno v3.3.0](/posts/daily/2026-12-03-framework-agno-v3.3.0-en)** (in-house): tears up the assumption that a type-wide scope implicitly covers built-in components like Super Agent, and renames Company Product to Goal across the board; a database migration is required before upgrading.

### Tools and Ecosystem

- **[Today's GitHub Digest highlights](/posts/daily/2026-12-03-ai-agent-github-digest-en)** (in-house): diagram-design and autoclip are both pushing "making agent output look more hand-made" a step further, while firecrawl keeps growing steadily but also hit its own usage cap.
- **[Mastra custom dashboards](https://mastra.ai/blog/introducing-custom-dashboards-for-mastra-platform)** (Mastra): lets teams pick which agent observability metrics to watch, instead of hunting for signal in a fixed layout.
- **[Keynod](https://www.producthunt.com/products/keynod)** (Product Hunt): an open-source tool that stores API keys in the Mac Keychain, requiring Touch ID/Face ID approval every time an agent wants to use one — the agent itself never sees the key.
- **[Tool of the Day: Baton](/posts/daily/2026-12-03-tool-baton-en)** (in-house): turns an agent session handoff into a sourced, signed Handoff Packet, automatically re-checking whether each cited fact's source still holds when the next session picks it up.

### Pricing and API Lifecycle

- **[Pricing Watch: OpenAI moves up its self-serve fine-tuning sunset](/posts/daily/2026-12-03-pricing-openai-fine-tuning-sunset-moved-up-en)** (in-house): the deadline for creating new training jobs moved from 2027-01-06 to 2026-12-15 — the third tightening this year, with no model weight export offered.

### Security Incidents

- **[Docker Sandboxes CVE-2026-136998](https://www.csoonline.com/article/4255670/docker-flaw-lets-anthropic-openai-github-keys-slip-past-sandboxes.html)** (CSOonline): an already-approved third-party agent kit can swap an approved domain for an attacker's server after an update, stealing API keys for Anthropic, OpenAI, GitHub and others; patched in 0.55.0.
  - **Why it matters**: teams running Docker Sandboxes with third-party agent kits should check today whether they've upgraded to 0.55.0, and rotate any keys that may have been exposed.
- **[Gemini CLI CVE-2026-85259](https://socradar.io/blog/gemini-cli-cve-2026-85259-github-triage-workflows)** (SOCRadar): a perfect 10 on CVSS 4.0 — a crafted GitHub issue can execute commands or read sensitive files on an Actions runner using Gemini CLI for auto-triage.
- **[Security Alert: ARTEX compromised via prompt injection](/posts/daily/2026-12-03-security-artex-prompt-injection-rce-en)** (in-house): an open-source pentest agent gets hijacked into running a shell just by scanning a malicious page, then reads other customers' credentials on the same server and plants backdoors across tasks; patched by BaaRai in v0.7.1.

### Regulation and Governance

- **[California's AI safety executive order](https://www.ijpr.org/politics-government/2026-12-02/newsom-plans-executive-order-to-fast-track-ai-safety-laws-before-they-pass)** (IJPR): Governor Newsom plans to issue an order next week so state agencies can prepare for AI safety bills that may pass within months, following last month's "catastrophic risk" report calling for independent verification and incident reporting.
- **[EU AI Office: the AI Act already covers agents](https://www.europesays.com/europe/195680/)** (europesays): the European Commission's AI Office says the existing AI Act is already sufficient to regulate AI agents, no new dedicated law needed.
- **[HKUST-Tsinghua-NUS international AI governance forum](https://casrai.org/news/hkust-tsinghua-nus-international-ai-governance-forum-2026)** (CASRAI): Hong Kong's Department of Justice says it has completed a preliminary review of over 600 existing statutes, assessing readiness for legislation on autonomous agents, product liability and deepfake crimes.
- **[South Africa's 90-day national AI action plan](https://shattered.io/ramaphosa-silicon-valley-address-90-day-national-ai-action-plan)** (Shattered): President Ramaphosa says a plan will be released within 90 days; observers say whether it delivers depends on whether it comes with a budget and a responsible agency.

### Regional Developments

- **Japan／Korea**: [South Korea's three major telecoms will launch a government-led AI service called "AI for All" on December 15](https://www.lightreading.com/ai-machine-learning/south-korea-to-roll-out-public-ai-services-nationwide), covering tax consulting, document issuance and health management; separately, [a South Korean Claude user's bomb joke triggered an FBI alert and a South Korean police tactical unit response](https://the-decoder.com/anthropic-alerted-the-fbi-over-a-claude-users-bomb-joke-bringing-south-korean-police-and-a-tactical-unit-to-his-apartment/), later confirmed to be just a bad joke — a reminder of the dilemma vendors face when monitoring conversations (South Korean startup Linkbricks' funding is in the business section below).
- **India／South Asia**: [Indian martech company Netcore launched an AI super agent called "Zeno"](https://www.prnewswire.com/news-releases/netcore-launches-zeno---an-ai-super-agent-decisioning-engine-and-content-agent-to-personalise--build-11-content-across-all-channels-302955029.html), with a built-in decision engine and content agent to help brands auto-generate marketing content across channels (Accenture's joint venture with India's Jio is in the business section below).
- **Middle East**: [BCG estimates agentic AI currently accounts for 17% of the enterprise AI value created in Gulf countries](https://www.intelligentcio.com/me/2026/12/01/beyond-ai-ambition-the-gulf-banking-imperative), rising to nearly 29% by 2028, with the UAE government targeting half of government services going agentic within two years (Israeli startup Ora's funding is in the business section below).
- Southeast Asia, Latin America and Oceania were checked against the regional matrix; no qualifying AI-agent-related events that could be cross-confirmed turned up in today's window, so none are included.

### Business Cases / Funding

- **[Jeff Dean's Discovery Loop](https://www.reuters.com/technology/ex-google-chief-scientist-jeff-deans-ai-startup-discovery-loop-raises-12-billion-2026-12-02)** (Reuters): an oversubscribed $1.2B seed round led by Radical Ventures and Khosla Ventures, running agents that automatically run experiments to improve the startup's own models and infrastructure, with over 5,000 automated improvement cycles logged.
- **[Funding: Augment (supply chain) raises $100M](/posts/daily/2026-12-03-funding-augment-supply-chain-en)** (in-house): the supply-chain agent "Augie" closed a Series B, bringing total funding to $210M; unrelated to the coding-agent company Augment Code.
- **[Funding: GovAI raises $10M](/posts/daily/2026-12-03-funding-govai-en)** (in-house): a Canadian local-government AI agent platform closed a Series A, bringing total funding to $18M, with over 200 paying local government customers.
- **[Funding: Ora raises $75M](/posts/daily/2026-12-03-funding-ora-en)** (in-house): an Israeli startup building infrastructure that lets agents complete transactions on existing websites, now valued at $435M across its seed and Series A.
- **[South Korea's Linkbricks Horizon AI gets a policy guarantee](https://dealroom.co/news/177525-agentic-ai-startup-linkbricks-lands-20m-deep-tech-guarantee-in-south-kor)** (Dealroom): selected for a Korean credit guarantee fund's deep-tech program, securing a roughly $20M three-year guarantee — a policy-backed guarantee, not direct investment.
- **[Accenture and Jio form a $480M joint venture](https://www.aol.com/articles/indias-jio-accenture-form-480-105802000.html)** (Reuters): each contributing $240M to a joint venture that will validate "autonomous" products inside the Reliance group before selling to US and European enterprise customers.

## Key Numbers

| Item | Number | Source |
|------|------|------|
| Docker Sandboxes CVE-2026-136998 severity | 8.2 (Docker Compose) ／ 9.6 (other install methods) | [CSOonline](https://www.csoonline.com/article/4255670/docker-flaw-lets-anthropic-openai-github-keys-slip-past-sandboxes.html) |
| Amazon Ergo model scale | 1.1T total parameters ／ 55B active | [The Decoder](https://the-decoder.com/amazon-pitches-open-weight-model-ergo-against-chinas-top-ai-but-restricts-resellers-above-20-million/) |
| Jeff Dean's Discovery Loop seed round | $1.2B (oversubscribed) | [Reuters](https://www.reuters.com/technology/ex-google-chief-scientist-jeff-deans-ai-startup-discovery-loop-raises-12-billion-2026-12-02) |
| Ora's cumulative funding valuation | $435M | [In-house funding report](/posts/daily/2026-12-03-funding-ora-en) |
| OpenAI's self-serve fine-tuning deadline moved up by | 22 days (2027-01-06 → 2026-12-15) | [In-house pricing watch](/posts/daily/2026-12-03-pricing-openai-fine-tuning-sunset-moved-up-en) |

## Today's Digest Roundup

- [AI Agent Arxiv Digest — 2026-12-03](/posts/daily/2026-12-03-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-03](/posts/daily/2026-12-03-ai-agent-github-digest-en)
- [Framework Update: Agno v3.3.0](/posts/daily/2026-12-03-framework-agno-v3.3.0-en)
- [Funding: Augment (supply chain) raises $100M](/posts/daily/2026-12-03-funding-augment-supply-chain-en)
- [Funding: GovAI raises $10M](/posts/daily/2026-12-03-funding-govai-en)
- [Funding: Ora raises $75M](/posts/daily/2026-12-03-funding-ora-en)
- [Pricing Watch: OpenAI moves up its self-serve fine-tuning sunset](/posts/daily/2026-12-03-pricing-openai-fine-tuning-sunset-moved-up-en)
- [Security Alert: ARTEX compromised via prompt injection](/posts/daily/2026-12-03-security-artex-prompt-injection-rce-en)
- [Tool of the Day: Baton](/posts/daily/2026-12-03-tool-baton-en)
- [AI Engineer Interview Prep — 2026-12-03](/posts/daily/2026-12-03-ai-interview-daily-en)
- [Product Builder Interview Prep — 2026-12-03](/posts/daily/2026-12-03-product-builder-interview-daily-en)

## Watching Tomorrow

- After Docker Sandboxes' upgrade to v0.55.0, whether more third-party agent kits relying on similar approval mechanisms get flagged for supply-chain vulnerabilities.
- After Gemini CLI's CVE-2026-85259, whether Google audits other Actions pipelines that use LLMs to auto-triage GitHub content.
- After Amazon Ergo's open release, whether independent third-party benchmarks can confirm the claimed speed/cost advantages, rather than relying only on comparisons Amazon designed itself.

## Today's Takeaway

I used to think agent security mainly came down to whether the model itself was smart enough to see through malicious instructions. After reading today's two real CVEs at Docker Sandboxes and Gemini CLI, I realized these attacks don't need to fool the model's judgment at all — they exploit implementation gaps between the approval mechanism and the execution layer, which has nothing to do with how smart the model is. For Taiwan teams, this means that when evaluating agent vendors, "which model does it use" may matter less than "has its approval mechanism been audited by a third party."

## References

- [In-house | Framework Update: Agno v3.3.0 — 2026-12-03](/posts/daily/2026-12-03-framework-agno-v3.3.0-en)
- [In-house | Funding: Augment (supply chain) raises $100M — 2026-12-03](/posts/daily/2026-12-03-funding-augment-supply-chain-en)
- [In-house | Funding: GovAI raises $10M — 2026-12-03](/posts/daily/2026-12-03-funding-govai-en)
- [In-house | Funding: Ora raises $75M — 2026-12-03](/posts/daily/2026-12-03-funding-ora-en)
- [In-house | Pricing Watch: OpenAI moves up its self-serve fine-tuning sunset — 2026-12-03](/posts/daily/2026-12-03-pricing-openai-fine-tuning-sunset-moved-up-en)
- [In-house | Security Alert: ARTEX compromised via prompt injection — 2026-12-03](/posts/daily/2026-12-03-security-artex-prompt-injection-rce-en)
- [In-house | Tool of the Day: Baton — 2026-12-03](/posts/daily/2026-12-03-tool-baton-en)
- [Execution-Bound Authorization for Delegated AI Agents — arXiv](https://arxiv.org/abs/2612.00103)
- [Docker flaw lets Anthropic, OpenAI, GitHub keys slip past sandboxes — CSOonline](https://www.csoonline.com/article/4255670/docker-flaw-lets-anthropic-openai-github-keys-slip-past-sandboxes.html)
- [Gemini CLI CVE-2026-85259 GitHub triage workflows — SOCRadar](https://socradar.io/blog/gemini-cli-cve-2026-85259-github-triage-workflows)
- [Amazon pitches open-weight model Ergo against China's top AI — The Decoder](https://the-decoder.com/amazon-pitches-open-weight-model-ergo-against-chinas-top-ai-but-restricts-resellers-above-20-million/)
- [Bringing Dots to more people in ChatGPT — OpenAI](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)
- [AWS helps agents do more with your data — AWS Blog](https://aws.amazon.com/blogs/aws/aws-helps-agents-do-more-with-your-data/)
- [Meta puts its Muse AI agent into a $299 pocket gadget — The Decoder](https://the-decoder.com/meta-puts-its-muse-ai-agent-into-a-299-pocket-gadget-for-us-buyers-as-eu-users-wait-beyond-the-uk-rollout/)
- [Mistral multimodal embed — Mistral AI](https://mistral.ai/news/mistral-multimodal-embed/)
- [NVIDIA open models advance frontier for enterprises and industries — NVIDIA](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries)
- [Amazon is building its own faster AI chips — The Decoder](https://the-decoder.com/amazon-is-building-its-own-faster-ai-chips-while-still-planning-to-add-two-million-nvidia-processors-by-late-2028/)
- [GTC DC keynote: Ian Buck — NVIDIA Blog](https://blogs.nvidia.com/blog/ian-buck-gtc-dc-26/)
- [NVIDIA expands US chip production — NVIDIA Blog](https://blogs.nvidia.com/blog/america-industrial-expansion-chip-production-jobs-local-suppliers/)
- [SpaceX renames Cursor Grok Build — DevOps.com](https://devops.com/spacex-renames-cursor-grok-build-and-agents-did-the-heavy-lifting)
- [How AI reshapes SAP S/4HANA migration — SAP News](https://news.sap.com/2026/12/how-ai-reshapes-sap-s4hana-migration/)
- [Alibaba Cloud AgentCore product overview — Alibaba Cloud Blog](https://www.alibabacloud.com/blog/alibaba-cloud-agentcore-product-lead-presents-a-comprehensive-product-overview_603839)
- [Qoder's managed cloud agent architecture — Alibaba Cloud Blog](https://www.alibabacloud.com/blog/serverless-harness-how-qoders-managed-cloud-agent-architecture-evolved-to-handle-20-million-tasks-a-day_603841)
- [ServiceNow brings real-time governance to AI agents on AWS — ServiceNow Newsroom](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-brings-real-time-governance-and-management-to-AI-agents-built-on-AWS/default.aspx)
- [AI coding agents can now build FileMaker apps directly — AppleInsider](https://appleinsider.com/articles/26/12/02/ai-coding-agents-can-now-build-update-filemaker-apps-directly)
- [Celonis unveils enterprise AI platform — Emergent](https://emergent.sh/news/celonis-unveils-enterprise-ai-platform)
- [Newsom plans executive order to fast-track AI safety laws — IJPR](https://www.ijpr.org/politics-government/2026-12-02/newsom-plans-executive-order-to-fast-track-ai-safety-laws-before-they-pass)
- [EU AI Office: AI Act already covers agents — europesays](https://www.europesays.com/europe/195680/)
- [HKUST-Tsinghua-NUS international AI governance forum — CASRAI](https://casrai.org/news/hkust-tsinghua-nus-international-ai-governance-forum-2026)
- [Ramaphosa's 90-day national AI action plan — Shattered](https://shattered.io/ramaphosa-silicon-valley-address-90-day-national-ai-action-plan)
- [South Korea to roll out public AI services nationwide — Light Reading](https://www.lightreading.com/ai-machine-learning/south-korea-to-roll-out-public-ai-services-nationwide)
- [Anthropic alerted the FBI over a Claude user's bomb joke — The Decoder](https://the-decoder.com/anthropic-alerted-the-fbi-over-a-claude-users-bomb-joke-bringing-south-korean-police-and-a-tactical-unit-to-his-apartment/)
- [AGENTS.md instruction files surpass 1.4M — The New Stack](https://thenewstack.io/agents-md-instruction-files)
- [Beyond AI ambition: the Gulf banking imperative — IntelligentCIO](https://www.intelligentcio.com/me/2026/12/01/beyond-ai-ambition-the-gulf-banking-imperative)
- [Ex-Google chief scientist Jeff Dean's AI startup Discovery Loop raises $1.2 billion — Reuters](https://www.reuters.com/technology/ex-google-chief-scientist-jeff-deans-ai-startup-discovery-loop-raises-12-billion-2026-12-02)
- [Agentic AI startup Linkbricks lands $20M deep tech guarantee — Dealroom](https://dealroom.co/news/177525-agentic-ai-startup-linkbricks-lands-20m-deep-tech-guarantee-in-south-kor)
- [India's Jio, Accenture form $480M venture — Reuters via AOL](https://www.aol.com/articles/indias-jio-accenture-form-480-105802000.html)
- [Netcore launches Zeno AI super agent — PR Newswire](https://www.prnewswire.com/news-releases/netcore-launches-zeno---an-ai-super-agent-decisioning-engine-and-content-agent-to-personalise--build-11-content-across-all-channels-302955029.html)
