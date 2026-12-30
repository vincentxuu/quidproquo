---
title: "AI Daily — 2026-12-01"
date: 2026-12-01
type: digest
category: daily
tags: [ai-agent, daily]
lang: en
description: "On the same day frontier labs talked about slowing down, the money moved into trust infrastructure, not smarter agents"
tldr: "OpenAI and Anthropic each called for slower frontier-model pacing the same day — Amodei paused pretraining for six weeks and moved 100+ staff to safety; Vuon and Rival Security each raised a $10M seed the same day, for enterprise query validation and pay-per-success security agents respectively; Gemini 4 Carbon/Argon's intro pricing expired today, doubling; the TrojanPony supply-chain attack has confirmed 487 affected public repos; KT's Mi:dm K 3.0 Pro scored nearly 3x behind the competitor it compared itself to in independent tests."
draft: false
series:
  name: "AI Daily"
  order: 108
---

> :globe: [中文版](/posts/daily/2026-12-01-ai-agent-daily)

## The One-Line Verdict

**When OpenAI and Anthropic both call for slowing down frontier-model pacing on the same day, what the market is actually paying for is the layer that lets people trust what an agent did — not a smarter model.**

## Quick Hits

- **[Anthropic pauses frontier model releases](https://the-decoder.com/anthropic-pauses-frontier-model-releases-and-shifts-over-100-staff-to-safety-as-amodei-pushes-for-ai-legislation/)** (The Decoder): Amodei argues for delaying next-gen frontier pretraining by at least six weeks and moving 100+ staff to safety, while publicly pushing Congress for legislation. If your roadmap depends on Anthropic's next flagship timeline, re-check it now.
- **[Pricing Watch: Gemini 4 Carbon/Argon intro price doubles](/posts/daily/2026-12-01-pricing-google-gemini-4-carbon-argon-price-double-en)** (site): Input $2→$4, output $10→$20, effective today across all tiers. If you're running volume on either model, confirm your billing already reflects the new price.
- **[Security Alert: TrojanPony supply-chain attack hits 487 repos](/posts/daily/2026-12-01-security-trojanpony-fake-skills-mopsstealer-en)** (site): Fake copies of popular AI coding skills ship a Windows trojan, and all three scanners that checked them marked them PASS. Check your skill/plugin install directories against the known-bad list.
- **[NVIDIA pauses AI server shipments to four Southeast Asian countries](https://trade2spike.com/ai-in-action/nvidia-pauses-ai-server-shipments-malaysia-singapore-thailand-indonesia-export-licences-november-26-2026)** (Trade2Spike/WSJ): New US BIS rules require case-by-case licensing for advanced chips to Malaysia, Singapore, Thailand and Indonesia, with no stated end date. Teams planning compute in these markets should revisit delivery timelines now.

## Deep Dive: Governance, Not Models, Is Where the Money Actually Went Today

I think stacking today's enterprise, platform and national-level signals together points to the same structural shift: agent capability keeps racing ahead, but the resources the market is actually funding are moving from "how smart is the model" to "can anyone trust what the agent did." This is a complementary-asset story, not a capability story.

The enterprise evidence is the most direct: [Vuon](/posts/daily/2026-12-01-funding-vuon-en) and [Rival Security](/posts/daily/2026-12-01-funding-rival-security-en) each closed a $10M seed the same day, and neither is selling a smarter agent — both are selling the "verification" layer that existing agents are missing. Vuon intercepts enterprise agent queries before they run, checking them against the data team's own metric definitions; Rival Security turns trust into a pricing model by charging only for successful, high-confidence tasks. The shared logic: agent capability is already good enough — what's missing is the layer that lets someone actually hand the work over.

Platform teams are proving the same point in practice: [Uber disclosed its own agent governance approach](https://kai-waehner.de/blog/2026/11/30/uber-ai-agent-governance-skills-secure-ai) — new tools disabled by default until the owning team turns them on, an MCP Gateway already fronting 800+ servers — while Google shipped [Agent Gateway for GKE](https://cloud.google.com/blog/products/networking/govern-ai-agents-for-gke-with-agent-gateway) the same week, letting platform teams write access policy by agent identity rather than IP. None of this is about model capability; it's about the "identity and access" complementary asset that agents need before they can be deployed at scale at all.

The same logic is replaying inside the model labs themselves: Anthropic pausing its next frontier release and reassigning 100+ staff to safety; OpenAI [calling the same day for an adjustable capability cap on superintelligence](https://openai.com/index/people-must-remain-in-control-of-the-future/) until adequate safeguards are proven. It's the same complementary-asset logic, just playing out at industry scale — the model companies themselves are saying capability can't outrun trust infrastructure.

For builders in Taiwan and the broader Chinese-speaking market: before adopting agents, don't just compare model scores — ask whether you have the matching governance layer: audit mechanisms, identity and access policy, and output verification. Without it, even the strongest model can't actually be handed real work — and that governance layer may be the capability gap Taiwanese enterprises most need to close right now, not a pricier model.

```diagram
title: Governance is being built at every level, from enterprise to nation, same logic
desc: Today's signals span three different levels, but point to the same thing — capability needs matching trust infrastructure before it can actually be deployed at scale.
caption: Simplified; one representative case per level. Full list in Today's Developments.
---
<svg viewBox="0 0 640 400">
  <rect class="dg-box" x="160" y="20" width="320" height="64" rx="6"/>
  <text class="dg-label" x="320" y="44" text-anchor="middle" dominant-baseline="central">Enterprise: verify before query</text>
  <text class="dg-sub" x="320" y="66" text-anchor="middle" dominant-baseline="central">Vuon / Rival Security ($10M Seed each)</text>

  <line class="dg-line" x1="320" y1="84" x2="320" y2="128" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="160" y="128" width="320" height="64" rx="6"/>
  <text class="dg-label" x="320" y="152" text-anchor="middle" dominant-baseline="central">Platform: identity and access control</text>
  <text class="dg-sub" x="320" y="174" text-anchor="middle" dominant-baseline="central">Uber MCP Gateway / Google Agent Gateway</text>

  <line class="dg-line" x1="320" y1="192" x2="320" y2="236" marker-end="url(#arrow)"/>

  <rect class="dg-box dg-box--accent" x="160" y="236" width="320" height="64" rx="6"/>
  <text class="dg-label" x="320" y="260" text-anchor="middle" dominant-baseline="central">National/industry: cap capability</text>
  <text class="dg-sub" x="320" y="282" text-anchor="middle" dominant-baseline="central">Anthropic release pause / OpenAI's proposed cap</text>

  <line class="dg-rule" x1="40" y1="330" x2="600" y2="330"/>
  <text class="dg-small" x="320" y="358" text-anchor="middle" dominant-baseline="central">Same complementary-asset logic: capability only scales once trust infrastructure matches it</text>
</svg>
```

## Today's Developments

### Vendor Updates

- **[Mistral opens Managed Agents/Agents SDK to public preview](https://aiweekly.co/alerts/mistral-opens-managed-agents-and-agents-sdk-to-public-preview)** (AI Weekly): A durable runtime for agents that run for hours to days and resume from the last completed call after a crash; the Python SDK auto-executes tool calls by default, with an optional approval policy.
- **[Alibaba Cloud releases 2026 Agent Developer Survey](https://www.alibabacloud.com/blog/2026-agent-developer-survey-report-%7C-alibaba-cloud-ai-agent-handbook_603830)** (Alibaba Cloud): Same day, a separate post shows a d3 decision model paired with an HiRoute gateway routing routine work to local Qwen3.8-27B and hard calls to cloud Qwen4-Max.
- **[Datadog makes SRE fully autonomous with new Bits AI capabilities](https://datadoghq.com/newsroom/press-releases/datadog-makes-operations-fully-autonomous-with-new-bits-ai-capabilities-and-ai-control-plane)** (Datadog): Its own Scout 1.0 model cuts per-investigation cost to a tenth of what it was at launch last year, plus a new control plane for guardrails and reviewing agent activity.
- **[Microsoft Research: standard unlearning tests overstate forgetting](https://www.microsoft.com/en-us/research/blog/forgotten-or-just-hidden-stress-testing-how-ai-models-unlearn/)** (Microsoft Research): Adversarial testing shows "forgotten" information can often still be surfaced by rephrasing, role-play, or multilingual prompts.
- **[Anthropic reportedly used Claude to find a flaw in post-quantum lattice encryption](https://the-decoder.com/anthropic-reportedly-used-claude-to-find-a-potential-flaw-in-encryption-meant-to-withstand-future-quantum-computers/)** (The Decoder): A cryptography researcher says Claude found a potential flaw in ML-KEM, Falcon and ML-DSA, relevant only in a quantum-computing scenario for now.

### Models and Infrastructure

- **[Mi:dm K 3.0 Pro](/posts/daily/2026-12-01-model-kt-midm-k-3-0-pro-en)** (site): KT's 120B-total/12B-active MoE model claims to run on a single B200, but independently scored only 10.6 on AA Intelligence Index v5.0.1, far behind the DeepSeek V4.1 Flash (32.6) it was compared to.
- **[IBM releases Granite Docling V2](https://ai123.com/newshub/19510)** (IBM): The 2B version tops ten document-conversion benchmarks; the 500M version runs 18.5 pages/second on a single GPU.
- **[DeepMind launches Humanity's First Exam](https://pandromeda.com/ai/google-deepmind-launches-humanitys-first-exam-to-test-ai)** (Google DeepMind): A 544-question reliability benchmark shows top models answer even simple everyday questions inconsistently, with a three-week public call for new questions to avoid contamination.
- **[Ai2 open-sources Olmicro](https://allenai.org/blog/olmicro)** (Ai2): Five fully open hybrid base models from 275M to 2.7B parameters, released with all intermediate checkpoints and training code.

### Security Incidents

- **[TrojanPony supply-chain attack](/posts/daily/2026-12-01-security-trojanpony-fake-skills-mopsstealer-en)** (site): Fake copies of popular AI coding skills ship the MopsStealer Windows trojan, now confirmed across 487 public repos; some malicious skills remain listed on skills.sh and passed three independent scanners.
- **[Unreleased Anthropic model independently finds an 18-year-old firmware flaw](https://thenextweb.com/news/anthropic-ai-model-18-year-old-firmware-flaw-edk-ii)** (The Next Web): CVE-2026-97631, CVSS 9.5, sits in EDK II server boot firmware; a Google model found the same flaw almost simultaneously, and a fix has merged but will take months to propagate.
  - **Why it matters**: This is the first time two different companies' models independently reproduced the same "AI finds an 18-year-old flaw" result, suggesting frontier vulnerability-hunting capability is no longer a single lab's fluke.
- **[agent-zero authorization bypass (CVE-2026-138389)](https://tldrdailynews.com/news/security/security/agent-zero-auth-flaw-exposed-as-fix-awaits-merge-j-zqwm9r0a)** (TLDR Daily): Versions 2.0–2.16's fail-open middleware lets remote attackers skip login entirely to reach the UI, API and WebSocket; a public PoC exists and the fix PR hasn't merged.
- **[Breeze AI operator OS command injection (CVE-2026-137180)](https://thehackerwire.com/vulnerability/CVE-2026-137180)** (The Hacker Wire): Before 0.115.0, users with only execute permission could bypass the agent's command blocklist to run arbitrary code; fixed in 0.115.0.

### Technical Progress

Today's Arxiv Digest covers three papers that each test a different foundation of agent trustworthiness: remembering complete memory lineage doesn't mean truly stale conclusions get fixed; a memory backend storing records doesn't mean an agent can retrieve them; and rules written into a prompt don't stop behavior — what works is rejecting the action at the moment of interaction. See the full [AI Agent Arxiv Digest](/posts/daily/2026-12-01-ai-agent-arxiv-digest-en).

- **[OpenAI Agents SDK 0.26.1](https://wittywires.com/activity/item?id=55352)** (Witty Wires): Fixes lost named tool-choice under streaming and hand-offs with whitespace-only reasoning content that couldn't replay.
- **[OpenClaw v2026.12.1-beta.2](https://gradually.ai/en/changelogs/openclaw)** (Gradually.ai): Now requires email-triggered sender addresses to be allowlisted, and fixes a heartbeat loop that didn't stop after background commands finished.

### Regulation and Governance

- **[OpenAI and Anthropic both call for slower frontier pacing](https://openai.com/index/people-must-remain-in-control-of-the-future/)** (OpenAI/[The Decoder](https://the-decoder.com/anthropic-pauses-frontier-model-releases-and-shifts-over-100-staff-to-safety-as-amodei-pushes-for-ai-legislation/)): See the Deep Dive above; not repeated here.
- **[UK PM proposes a four-point "Manchester Compact"](https://www.gov.uk/government/news/prime-minister-andy-burnham-we-need-to-draw-a-line-in-the-sand-humans-must-remain-in-control-of-ai)** (UK Gov): Human override, risk transparency, independent audit and positive-use purpose, aimed at next year's G20.
- **[NVIDIA pauses shipments to four Southeast Asian countries](https://trade2spike.com/ai-in-action/nvidia-pauses-ai-server-shipments-malaysia-singapore-thailand-indonesia-export-licences-november-26-2026)** (Trade2Spike): New US BIS rules require case-by-case licensing for advanced chips to Malaysia, Singapore, Thailand and Indonesia, with no stated end date.
- **[EU's AI regulatory sandbox implementing regulation takes effect](https://digitalpolicyalert.org/event/45667-european-commissions-implementing-regulation-on-ai-regulatory-sandboxes-20262487-enters-into-force)** (Digital Policy Alert): As of Dec 1, standardizes how member-state authorities set up and oversee AI regulatory sandboxes, with priority free guidance for SMEs and startups.
- **[India's TRAI extends comment period on AI-harm reporting rules](https://telecomtalk.info/trai-proposes-telcos-track-customer-ai-harm/1014561)** (TelecomTalk): Deadline pushed to Dec 4; the draft requires telcos to log and respond to AI-harm complaints and keep human oversight and callback options.
- **[Kenya issues AI data-protection guidance](https://plainenglish.io/news/kenya-ai-data-protection-guidance-payment-agents)** (Plain English): A 56-page guide on applying existing data-protection law to agents that move money and to cross-border model API calls.
- **[Australia and Five Eyes peers issue joint guidance on "careful adoption" of agentic AI](https://selerity.com.au/ai-regulation-australia-data-platforms)** (Selerity): Recommends phased rollout, clear accountability, continuous monitoring and human oversight.

### Regional Developments

- **[Korea's three telecom consortia race to launch government-backed AI agents](https://koreatimes.co.kr/amp/business/companies/20261130/korea-to-debut-govt-backed-ai-agents-heating-up-competition-with-pickle)** (Korea Times): SK Telecom, KT and Kakao have filed trademarks and are running betas; a free national rollout launches next month to challenge local incumbent Pickle, backed by government compute equal to 512 NVIDIA B200s.
- **[Singapore's UOB CFO: agentic payments shouldn't be "let loose" on accounts yet](https://businesstimes.com.sg/companies-markets/ai-agents-not-something-be-let-loose-customers-life-savings-uob-cfo)** (Business Times): Several major US banks already block or restrict third-party AI agent access to accounts and have revised terms to hold users responsible for their agents' actions.
- **[Southeast Asia vertical-AI fund Sitara Capital raises $40M toward its first close](https://straitstimes.com/business/singapore-venture-firm-founded-by-former-prosus-staff-targets-us100-million-debut-fund)** (Straits Times): Targeting $100M total, led by Prosus and Malaysia's Jelawang Capital, to invest in enterprise software and vertical AI across Southeast Asia and Australia.
- **[UAE names 17 partners to its federal agentic AI platform FedAI](https://fifty.degree/news/2026-11-30-uae-fedai-17-partners)** (Fifty Degree): G42, Core42 and Presight alongside Microsoft, Google, AWS and IBM, targeting agentic AI for half of government work within two years; the same week, Emirates Growth Fund also invested in local firm XEBO.ai ([source](https://artificial.ae/daily/2026-11-30)).
- **[Latin America leads AI adoption but regulation lags](https://eldebate.com/internacional/iberoamerica/20261130/ia-abre-paso-iberoamerica-chile-brasil-uruguay-lideran-regulacion-sigue-retrasada_486461.html)** (El Debate): Chile, Brazil and Uruguay lead adoption; Argentina's personal-use rate hits 45.5% with no dedicated AI law yet, while Mexico's active startup scene still awaits legislation.
- **[13 African nations elected to the ITU Council](https://itweb.africa/article/13-african-nations-secure-seats-at-global-tech-table-as-itu-sets-new-ai-rules/KBpdg7pmVrxMLEew)** (ITWeb Africa): Egypt, Kenya, South Africa, Nigeria and others will help shape global AI, satellite and digital-infrastructure rules over the next three years.

### Business Cases / Funding

- **[Alike raises $5.5M seed](https://businessinsider.com/alike-startup-funding-ai-coding-agents-work-together-a16z-2026-11)** (Business Insider): Led by a16z Speedrun, to solve conflicts and rework when multiple coding agents work at once.
- **[Sparxity closes $90M Series A](https://evertiq.com/news/2026-11-30-sparxity-closes-series-a-bringing-total-funding-to-90-million)** (Evertiq): German sparse-compute firm backed by Lockheed Martin Ventures and GlobalFoundries, building inference chips for fine-grained dynamic sparsity, claiming up to 44x faster inference.
- **[Funding Brief: Rival Security Seed $10M](/posts/daily/2026-12-01-funding-rival-security-en)** (site): Led by CRV, the first pay-per-success agent harness for cybersecurity.
- **[Funding Brief: Vuon Seed $10M](/posts/daily/2026-12-01-funding-vuon-en)** (site): Led by Nat Friedman and Daniel Gross, verifying enterprise agent query results before they run.

## Key Numbers

| Item | Number | Source |
|------|------|------|
| Mi:dm K 3.0 Pro vs. DeepSeek V4.1 Flash (AA Intelligence Index v5) | 10.6 vs. 32.6 | [Site model card](/posts/daily/2026-12-01-model-kt-midm-k-3-0-pro-en) |
| Gemini 4 Carbon/Argon post-increase input/output | $4/$20 per 1M tokens (was $2/$10) | [Google Gemini API Pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| TrojanPony confirmed affected repos | 487 | [AIR Security](https://www.air.security/blog-posts/trojanpony) |
| Rival Security / Vuon same-day seed amounts | $10M each | [Fortune](https://fortune.com/press-releases/rival-security-pay-per-success-cybersecurity-agent-harness-2026-11-30) / [PR Newswire](https://www.prnewswire.com/news-releases/vuon-founded-by-stripe-alums-raises-10m-so-ai-agents-stop-getting-company-numbers-wrong-302952854.html) |
| Southeast Asian countries NVIDIA paused shipments to | 4 (Malaysia, Singapore, Thailand, Indonesia) | [Trade2Spike](https://trade2spike.com/ai-in-action/nvidia-pauses-ai-server-shipments-malaysia-singapore-thailand-indonesia-export-licences-november-26-2026) |

## Today's Digests

- [AI Agent Arxiv Digest — 2026-12-01](/posts/daily/2026-12-01-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-12-01](/posts/daily/2026-12-01-ai-agent-github-digest-en)
- [Model Card: Mi:dm K 3.0 Pro](/posts/daily/2026-12-01-model-kt-midm-k-3-0-pro-en)
- [Funding Brief: Rival Security Seed $10M](/posts/daily/2026-12-01-funding-rival-security-en)
- [Funding Brief: Vuon Seed $10M](/posts/daily/2026-12-01-funding-vuon-en)
- [Pricing Watch: Google Gemini 4 Carbon/Argon Price Doubles](/posts/daily/2026-12-01-pricing-google-gemini-4-carbon-argon-price-double-en)
- [Security Alert: "TrojanPony"](/posts/daily/2026-12-01-security-trojanpony-fake-skills-mopsstealer-en)
- [Tool Pick: Graphvein](/posts/daily/2026-12-01-tool-graphvein-en)
- [AI Engineer Interview Prep — Deep Learning & NLP](/posts/daily/2026-12-01-ai-interview-daily-en)
- [Product Builder Interview Prep — Metrics & Analytics](/posts/daily/2026-12-01-product-builder-interview-daily-en)

## Watch Tomorrow

- Whether Anthropic's six-week pause produces public safety test results, and whether other labs follow OpenAI's proposed adjustable capability cap.
- Whether TrojanPony's confirmed repo count keeps climbing, and whether skill marketplaces like skills.sh respond with an official review process.
- Whether affected teams shift heavily to Gemini 4 Neon or other mid-tier models after the Carbon/Argon price doubling, and whether community benchmarks appear within days.

## Today's Takeaway

I used to think agent-security narratives mostly ran one direction — a vulnerability gets found, then exploited. TrojanPony and the unreleased Anthropic model finding an 18-year-old firmware flaw landing on the same day made me realize the narrative has split into two opposite lines: frontier vulnerability-hunting capability is now strong enough to independently surface an 18-year-old CVSS 9.5 flaw, yet the supply-chain trust mechanism in the same ecosystem (skill-marketplace scanners) let three known-malicious versions through. The ceiling on capability and the floor on trust mechanisms are now so far apart they barely look like the same industry.

## References

- [Site: Model Card: Mi:dm K 3.0 Pro — 2026-12-01](/posts/daily/2026-12-01-model-kt-midm-k-3-0-pro-en)
- [Site: Security Alert: TrojanPony — 2026-12-01](/posts/daily/2026-12-01-security-trojanpony-fake-skills-mopsstealer-en)
- [Site: Funding Brief: Rival Security — 2026-12-01](/posts/daily/2026-12-01-funding-rival-security-en)
- [Site: Funding Brief: Vuon — 2026-12-01](/posts/daily/2026-12-01-funding-vuon-en)
- [Site: Pricing Watch: Gemini 4 Carbon/Argon — 2026-12-01](/posts/daily/2026-12-01-pricing-google-gemini-4-carbon-argon-price-double-en)
- [OpenAI: People must remain in control of the future](https://openai.com/index/people-must-remain-in-control-of-the-future/)
- [Anthropic pauses frontier model releases — The Decoder](https://the-decoder.com/anthropic-pauses-frontier-model-releases-and-shifts-over-100-staff-to-safety-as-amodei-pushes-for-ai-legislation/)
- [UK PM proposes Manchester Compact — UK Gov](https://www.gov.uk/government/news/prime-minister-andy-burnham-we-need-to-draw-a-line-in-the-sand-humans-must-remain-in-control-of-ai)
- [Anthropic reportedly used Claude to find a post-quantum encryption flaw — The Decoder](https://the-decoder.com/anthropic-reportedly-used-claude-to-find-a-potential-flaw-in-encryption-meant-to-withstand-future-quantum-computers/)
- [Unreleased Anthropic model finds 18-year-old firmware flaw — The Next Web](https://thenextweb.com/news/anthropic-ai-model-18-year-old-firmware-flaw-edk-ii)
- [Choreo Cloud — Choreo Labs](https://choreolabs.com/news/introducing-choreo-cloud)
- [Ai2 Olmicro](https://allenai.org/blog/olmicro)
- [Google DeepMind Humanity's First Exam](https://pandromeda.com/ai/google-deepmind-launches-humanitys-first-exam-to-test-ai)
- [IBM Granite Docling V2](https://ai123.com/newshub/19510)
- [Alike $5.5M — Business Insider](https://businessinsider.com/alike-startup-funding-ai-coding-agents-work-together-a16z-2026-11)
- [Rival Security funding — Fortune](https://fortune.com/press-releases/rival-security-pay-per-success-cybersecurity-agent-harness-2026-11-30)
- [Sparxity $90M Series A — Evertiq](https://evertiq.com/news/2026-11-30-sparxity-closes-series-a-bringing-total-funding-to-90-million)
- [agent-zero CVE-2026-138389 — TLDR Daily](https://tldrdailynews.com/news/security/security/agent-zero-auth-flaw-exposed-as-fix-awaits-merge-j-zqwm9r0a)
- [Breeze AI CVE-2026-137180 — The Hacker Wire](https://thehackerwire.com/vulnerability/CVE-2026-137180)
- [Mistral Managed Agents/Agents SDK public preview](https://aiweekly.co/alerts/mistral-opens-managed-agents-and-agents-sdk-to-public-preview)
- [OpenAI Agents SDK 0.26.1](https://wittywires.com/activity/item?id=55352)
- [Uber's agent governance approach](https://kai-waehner.de/blog/2026/11/30/uber-ai-agent-governance-skills-secure-ai)
- [Google Agent Gateway for GKE](https://cloud.google.com/blog/products/networking/govern-ai-agents-for-gke-with-agent-gateway)
- [Alibaba Cloud 2026 Agent Developer Survey](https://www.alibabacloud.com/blog/2026-agent-developer-survey-report-%7C-alibaba-cloud-ai-agent-handbook_603830)
- [Datadog Bits AI fully autonomous SRE](https://datadoghq.com/newsroom/press-releases/datadog-makes-operations-fully-autonomous-with-new-bits-ai-capabilities-and-ai-control-plane)
- [Microsoft Research: standard unlearning tests overstate forgetting](https://www.microsoft.com/en-us/research/blog/forgotten-or-just-hidden-stress-testing-how-ai-models-unlearn/)
- [Korea's government-backed AI agent race — Korea Times](https://koreatimes.co.kr/amp/business/companies/20261130/korea-to-debut-govt-backed-ai-agents-heating-up-competition-with-pickle)
- [NVIDIA pauses shipments to four countries — Trade2Spike](https://trade2spike.com/ai-in-action/nvidia-pauses-ai-server-shipments-malaysia-singapore-thailand-indonesia-export-licences-november-26-2026)
- [Singapore's UOB CFO remarks — Business Times](https://businesstimes.com.sg/companies-markets/ai-agents-not-something-be-let-loose-customers-life-savings-uob-cfo)
- [Sitara Capital $40M first close — Straits Times](https://straitstimes.com/business/singapore-venture-firm-founded-by-former-prosus-staff-targets-us100-million-debut-fund)
- [India's TRAI AI-harm reporting rules — TelecomTalk](https://telecomtalk.info/trai-proposes-telcos-track-customer-ai-harm/1014561)
- [EU AI regulatory sandbox implementing regulation — Digital Policy Alert](https://digitalpolicyalert.org/event/45667-european-commissions-implementing-regulation-on-ai-regulatory-sandboxes-20262487-enters-into-force)
- [UAE FedAI platform 17 partners — Fifty Degree](https://fifty.degree/news/2026-11-30-uae-fedai-17-partners)
- [Emirates Growth Fund invests in XEBO.ai](https://artificial.ae/daily/2026-11-30)
- [Kenya AI data-protection guidance — Plain English](https://plainenglish.io/news/kenya-ai-data-protection-guidance-payment-agents)
- [Latin America AI adoption vs. regulation gap — El Debate](https://eldebate.com/internacional/iberoamerica/20261130/ia-abre-paso-iberoamerica-chile-brasil-uruguay-lideran-regulacion-sigue-retrasada_486461.html)
- [Australia and Five Eyes joint guidance — Selerity](https://selerity.com.au/ai-regulation-australia-data-platforms)
- [OpenClaw v2026.12.1-beta.2 — Gradually.ai](https://gradually.ai/en/changelogs/openclaw)
- [13 African nations elected to ITU Council — ITWeb Africa](https://itweb.africa/article/13-african-nations-secure-seats-at-global-tech-table-as-itu-sets-new-ai-rules/KBpdg7pmVrxMLEew)
- [Vuon funding — PR Newswire](https://www.prnewswire.com/news-releases/vuon-founded-by-stripe-alums-raises-10m-so-ai-agents-stop-getting-company-numbers-wrong-302952854.html)
