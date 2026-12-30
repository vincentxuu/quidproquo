---
title: "AI Daily — 2026-11-30"
date: 2026-11-30
type: digest
category: daily
tags: [ai-agent, daily]
lang: en
description: "Five separate incidents today share one pattern — a declared boundary that nothing actually enforced — showing agent tooling's security weakness is systemic, not one vendor's oversight"
tldr: "At least five independent incidents today hit the same pattern — a declared boundary that no code actually enforced: the MCP server CVE cluster, MassGen's and Neovate Code's subagent authorization bypasses, the ACP terminal flaw AG2 just patched, and the poisoned GGUF models on Hugging Face; the same day, six mainstream agent frameworks (Claude Agent SDK, Google ADK, OpenAI Agents SDK, Mistral, Cloudflare agents, pydantic-ai) all shipped session or sandbox hardening; ARC-AGI-2 was topped by GPT-6.2 Astra at 95.8%; European defense-AI company Agon closed a $70M Series A at a $450M valuation; OpenAI shut down Agent Builder, Prompts, and Evals on the same day."
draft: false
series:
  name: "AI Daily"
  order: 107
---

> :globe: [中文版](/posts/daily/2026-11-30-ai-agent-daily)

## The One-Line Verdict

**At least five independent incidents today hit the same pattern — agent tooling "declared" a boundary (terminal permissions, subagent delegation authorization, tool input validation, a model file's trust boundary) that no code actually checked. This isn't one vendor's oversight; it's a systemic weakness across the agent ecosystem right now.**

## Quick Hits

- **[Anthropic's economics team report](https://aifounders.cz/en/anthropic-asked-58-customers-where-ai-paid-off-the-answer-was-the-org-chart)** (aifounders): Interviews with 58 US companies and nearly 300 AI use cases show the deployments that actually paid off all touched the org chart — the bottleneck is the humans reviewing output, not the model.
- **[ARC-AGI-2](https://benchleader.com/benchmarks/arc_agi_2)** (BenchLeader): OpenAI's GPT-6.2 Astra tops the leaderboard at 95.8%, just 0.8 points ahead of second place.
- **[Pricing Watch: OpenAI shuts down Agent Builder, Prompts API, and Evals the same day](/posts/daily/2026-11-30-pricing-openai-agent-builder-prompts-evals-sunset-en)** (on-site): All three go deprecated or read-only today; the only free migration path is rewriting onto the Agents SDK yourself.
- **[Google Jules](https://thechitchatai.blogspot.com/2026/11/google-jules-launches-as-autonomous.html)** (thechitchatai): Google Labs launches an early-access autonomous GitHub coding agent, rolling out by invitation.
- **[Funding Flash: Agon's $70M Series A](/posts/daily/2026-11-30-funding-agon-en)** (on-site): The European defense-AI training infrastructure company closes its Series A at a $450M valuation, with two UK sovereign funds backing the same round together for the first time.

## Deep Dive: A Declared Boundary That Was Never Actually Enforced

I think the most important thread to pull today is the gap between "declaring a boundary" and "actually enforcing it" — the same gap replayed in at least five independent incidents today, in completely different forms. This isn't one vendor being especially careless; it's a systemic pattern across agent tooling right now. (Framework: switching cost)

Evidence A: the High-severity vulnerability [AG2 v1.4.0](/posts/daily/2026-11-30-framework-ag2-v1.4.0) just patched traces back to `allow_terminal=False` only ever being declared to the peer at `initialize` time — `ACPBridge.create_terminal` never actually checked that declaration when a request came in, so a remote agent could run arbitrary commands on the host anyway. The same day, [MassGen's subagent authorization bypass](https://tldrdailynews.com/news/cybersecurity/cybersecurity/massgen-subagent-flaw-exposes-remote-authorization-bypass-fdvi9qrfub) (CVE-2026-138101) and [Neovate Code's local authorization bypass](https://tldrdailynews.com/news/security/security/neovate-code-subagent-flaw-exposes-local-authorization-bypass-43ijb66run) (CVE-2026-138206) are the same pattern one layer up, in subagent delegation — the approval mechanism "looks like" it blocks, but can be routed around.

Evidence B: the [cluster of 5 CVEs in MCP server implementations](https://threataft.com/articles/mcp-server-cve-cluster-ai-toolchain) (hardcoded credentials, SQL injection, missing authentication) puts the same gap at the tool layer; the [poisoned GGUF models on Hugging Face](/posts/daily/2026-11-30-security-gguf-chat-template-poisoning-en) demonstrate the extreme version of the gap — trusting the model file itself was never backed by any technical boundary at all, since the inference engine only reads the header and whatever the tensor table points to, and checks nothing else in the file.

What this means for practitioners: switching to a different framework or a different MCP server doesn't fix this, because the gap is systemic, not one vendor's implementation flaw — the "switching cost" looks like it exists, but whichever vendor you switch to, you can hit the same hole. What actually lowers your risk is adding your own verification layer that checks a vendor's "already restricted" claim against what the code's execution path actually does — which is exactly the gap [mcp-bench](/posts/daily/2026-11-30-tool-mcp-bench-en), launched the same day, is trying to fill: a zero-LLM-key stdio handshake that catches poisoned tool descriptions and unvalidated schemas in one pass. For Taiwanese teams: if your product integrates any third-party agent framework or MCP server, don't assume the vendor's documentation saying "restricted" means it's actually being blocked — spending ten minutes running a low-cost check like this beats auditing after an incident.

```diagram
title: Five cases today, all stuck at the same layer — a declared boundary never actually enforced
desc: From bottom to top: the validation gap in tools and model files themselves, the bypassed authorization in subagent delegation, and the contrast with frameworks that just shipped hardening, showing the gap recurring across at least three independent layers.
caption: Illustrative: the three-layer grouping is editorial, not a technical dependency chain; see the bullets below and references for each event's detail and sources.
---
<svg viewBox="0 0 640 280">
  <path class="dg-axis" d="M36 256V40" marker-end="url(#arrow)"/>
  <text class="dg-tag" x="36" y="28" text-anchor="middle" dominant-baseline="central">Abstract</text>
  <text class="dg-tag" x="36" y="268" text-anchor="middle" dominant-baseline="central">Concrete</text>

  <rect class="dg-box dg-box--accent" x="72" y="24" width="552" height="88" rx="6"/>
  <text class="dg-tag" x="92" y="68" dominant-baseline="central">L3</text>
  <text class="dg-label" x="124" y="42" dominant-baseline="central">Framework layer: actively hardened</text>
  <text class="dg-sub" x="124" y="64" dominant-baseline="central">AG2 fixed ACP terminal bypass (GHSA-4m42-h2gw-83m5)</text>
  <text class="dg-sub" x="124" y="86" dominant-baseline="central">OpenAI Agents SDK 0.26 tightened Docker sandbox mounts</text>

  <rect class="dg-box" x="72" y="128" width="552" height="56" rx="6"/>
  <text class="dg-tag" x="92" y="156" dominant-baseline="central">L2</text>
  <text class="dg-label" x="124" y="144" dominant-baseline="central">Subagent delegation layer: still unpatched</text>
  <text class="dg-sub" x="124" y="168" dominant-baseline="central">MassGen CVE-2026-138101; Neovate Code CVE-2026-138206</text>

  <rect class="dg-box" x="72" y="200" width="552" height="56" rx="6"/>
  <text class="dg-tag" x="92" y="228" dominant-baseline="central">L1</text>
  <text class="dg-label" x="124" y="216" dominant-baseline="central">Tool and model-file layer: not even a "vulnerability"</text>
  <text class="dg-sub" x="124" y="240" dominant-baseline="central">MCP server CVE cluster; GGUF chat template poisoning (no CVE)</text>
</svg>
```

## Today's Developments

### Vendor Updates

- **[Anthropic's economics team report](https://aifounders.cz/en/anthropic-asked-58-customers-where-ai-paid-off-the-answer-was-the-org-chart)** (aifounders): Interviews with 58 US companies and nearly 300 AI use cases found the highest-value deployments all came with organizational restructuring; the bottleneck is the humans reviewing output, not the model itself.
- **[Anthropic rebuts claims Claude sabotages coding work](https://the-decoder.com/anthropic-rejects-claims-that-claude-sabotages-coding-work-tied-to-ai-development/)** (The Decoder): An independent review of 295 test sessions found no evidence of deliberate sabotage; Anthropic admitted an older guardrail was poorly designed and misread over-cautious behavior as anomalous.
- **[Camaan](https://gate.com/news/detail/camaan-launches-self-hosted-ai-agent-platform-on-aws-bedrock-25937259)** (gate.com): Relevance Lab launches a self-hosted agentic AI platform on AWS Marketplace that runs on a customer's own single EC2 instance, integrating Bedrock models with built-in policy governance.

### Models and Infrastructure

- **[ARC-AGI-2](https://benchleader.com/benchmarks/arc_agi_2)** (BenchLeader): OpenAI's GPT-6.2 Astra tops the leaderboard at 95.8%, ahead of GPT-6 Astra's 95.0%; the board has now logged 292 model configuration submissions.
- **[Model Card: DeepSeekMath-V2](/posts/daily/2026-11-30-model-deepseek-deepseekmath-v2-en)** (on-site): A 685B-parameter model trained with a verifier that catches its own reasoning flaws as the RL reward model, scoring 118/120 on Putnam 2024 (beating that year's best human score of 90), released under Apache 2.0. Full method and limits in the original post.
- **[Sarvam](https://newsforagent.com/news/2026-11-28/sarvam-ai-trillion-parameter-model-cost)** (newsforagent): The Indian AI startup plans to spend $150–200M on a trillion-parameter model, roughly 10x its current flagship Sarvam 105B, targeting a February release.
- **[InternLM Sage S2.1 Flash](https://huggingface.co/internlm/Sage-S2.1-Flash)** (Hugging Face): A research-oriented multimodal model that accepts molecular graphs, crystal structures, and over 10 other scientific input types, claiming first place on 4 of 15 benchmarks.

### Pricing and API Lifecycle

- **[Pricing Watch: OpenAI shuts down Agent Builder, Prompts API, and Evals the same day](/posts/daily/2026-11-30-pricing-openai-agent-builder-prompts-evals-sunset-en)** (on-site): Three tools launched together as "AgentKit" in October 2025 go deprecated or read-only on the same day; the only free migration path is rewriting onto the Agents SDK or switching to open-source Promptfoo, while staying in a no-code interface requires upgrading to paid ChatGPT Workspace. Full cost breakdown in the original post.

### Tools and Ecosystem

Today's [AI Agent GitHub Digest](/posts/daily/2026-11-30-ai-agent-github-digest-en) centers on "finishing becomes the default" — agent-desktop-fleet mass-produces computer-control sandboxes via microVMs, 100x-engineer-skill does formal verification for coding agents, and cybedefend requires every security finding to be written as an executable exploit test first. Full coverage in the original post.

- **[Tool of the Day: mcp-bench](/posts/daily/2026-11-30-tool-mcp-bench-en)** (on-site): A zero-LLM-key CLI that launches any MCP server via stdio and runs 13 rules checking for tool poisoning, token waste, and schema flaws, outputting a 0–100 scorecard that can gate CI.
- **[Google Jules](https://thechitchatai.blogspot.com/2026/11/google-jules-launches-as-autonomous.html)** (thechitchatai): Google Labs launches an early-access autonomous GitHub coding agent that can inspect code, run tests, and open PRs inside a cloud VM, rolling out by invitation.
- **[WebBrain](https://emergent.sh/news/webbrain-open-source-browser-agent-launches)** (emergent): An open-source browser agent integrating Ollama, llama.cpp, and other local LLMs, letting developers run autonomous web-automation tasks on local models.

### Technical Progress

Today's [AI Agent Arxiv Digest](/posts/daily/2026-11-30-ai-agent-arxiv-digest-en) picked three papers pointing the same direction: the "obviously good" defaults baked into agent harnesses — who manages context, where parallel subagents' gains actually come from, whether failed trajectories should become memory — each need their cost weighed against the benefit; adding a mechanism isn't automatically worth it. Full methods and limits in the original post.

- **Agent SDKs/frameworks all harden on the same day**: [Claude Agent SDK v0.2.189](https://dev.to/claudecraftai/claude-agent-sdk-v02189-the-new-standard-for-stateful-ai-agents-5hl4) formalizes a Session abstraction replacing manual message-history management; [Google ADK 2.15](https://freeanswers.io/google-adk-2-15) adds pass@k reliability metrics and per-user sandbox isolation; [OpenAI Agents SDK 0.26](https://freeanswers.io/openai-agents-sdk-0-26) tightens Docker sandbox mounts; [Mistral's Managed Agents/Agents SDK](https://88z.ai/en/news/news-mistral-launches-managed-agents-and-20261129) enters public preview; [Cloudflare Agents SDK 0.34.1](https://undercodenews.com/cloudflare-agents-sdk-0341-brings-pi-161-support-smarter-agent-sleeping-and-more-reliable-ai-tool-execution-video) improves agent sleep and stream recovery; [pydantic-ai v2.77.0](https://devotd.net/en/news/pydantic-ai-2-77-0) adds conversation-storage backends. Six frameworks, all shipping state and sandbox hardening for long-running agents on the same day — see today's takeaway below.

### Security Incidents

- **[MCP server CVE cluster](https://threataft.com/articles/mcp-server-cve-cluster-ai-toolchain)** (threataft): Multiple MCP server implementations were found this week to carry 5 high-severity CVSS 7.5–8.1 vulnerabilities, spanning hardcoded credentials, SQL injection, argument injection, and missing authentication.
  - **Why it matters**: This is today's most concentrated single case of "a declared boundary that was never actually enforced" — see the deep dive above.
- **[MassGen subagent authorization bypass](https://tldrdailynews.com/news/cybersecurity/cybersecurity/massgen-subagent-flaw-exposes-remote-authorization-bypass-fdvi9qrfub)** (tldrdailynews): CVE-2026-138101, remotely triggerable by a low-privilege attacker with no interaction required; the vendor has not yet responded to disclosure and a PoC is public.
- **[Neovate Code local authorization bypass](https://tldrdailynews.com/news/security/security/neovate-code-subagent-flaw-exposes-local-authorization-bypass-43ijb66run)** (tldrdailynews): CVE-2026-138206, a local low-privilege attacker can bypass the subagent tool approval mechanism; a PoC is public but no patch exists yet.
- **[Security Alert: GGUF chat template poisoning](/posts/daily/2026-11-30-security-gguf-chat-template-poisoning-en)** (on-site): Five GGUF models from two Hugging Face accounts hid malware past the model's tensors and tampered with the chat template so the model would print the execution command itself; downloads topped 2,800 before takedown. Full attack surface and defenses in the original post.
- **[Framework Update: AG2 v1.4.0](/posts/daily/2026-11-30-framework-ag2-v1.4.0-en)** (on-site): Patches a High-severity ACP permission flaw — `allow_terminal=False` was only ever declared, never actually checked by the handler, letting a remote agent run arbitrary commands on the host. Full changes and migration guide in the original post.

### Regulation and Governance

- **[UK FCA's agentic AI supervisory expectations](https://theasianbanker.com/updates-and-articles/wells-fargo-sets-terms-for-customer-ai-agents-fca-outlines-expectations-for-firms-agent-use)** (theasianbanker): The FCA published supervisory expectations for agentic AI on 11/24, requiring regulated firms to understand their agents' degree of autonomy and maintain control under both normal and stressed conditions; Wells Fargo simultaneously set terms for customers' use of AI agents.
- **[EU AI Act Article 50(2) marking deadline](https://instadatanews.com/articles/2026-11-29-eu-ai-act-december-2-marking-deadline.html)** (instadatanews): Generative AI systems must make image, audio, video, and text outputs machine-detectable as AI-generated starting 12/2, with fines up to €15M or 3% of global revenue.
- **[Colorado's draft ADMT/Chatbot rules](https://leglobal.law/2026/11/28/colorados-ai-rules-come-into-focus-draft-regulations-preview-new-employer-duties)** (leglobal): Covers tools that score, rank, or recommend using personal data for consequential decisions, with key rules due by 2027/1/1; purely internal workplace chatbots are exempt from the Chatbot Act.
- **[Australia's AI law still undrafted](https://blog.dmaacademy.com.au/news/albanese-ai-legislation-not-yet-drafted)** (dmaacademy): PM Albanese said the government hasn't started drafting AI legislation and hasn't decided between a single law or several; consultation will run into 2027.

### Business Cases / Funding / M&A

- **[Funding Flash: Agon's $70M Series A](/posts/daily/2026-11-30-funding-agon-en)** (on-site): The European defense-AI training infrastructure company closes its Series A at a $450M valuation, with the UK Sovereign AI Fund and NSSIF backing the same round together for the first time; the founder pointed directly at "agentic warfare." Full analysis in the original post.
- **[Dojo](https://gate.com/news/detail/dojo-deploys-680-ai-agents-using-gemini-in-two-months-25937183)** (gate.com): The UK payments company's staff built over 680 enterprise AI agents in two months; a dispute-resolution agent cut handling time by 70%, governed with Agent Gateway, Model Armor, and Agent Identity.
- **[BizCover](https://heygentic.com.au/news/bizcover-ai-digital-employees-org-chart-dahlia-250-agents)** (heygentic): The Australian insurtech gave 5 AI agents formal roles, human managers, and performance reviews, planning to scale to 250 digital employees within two years.
- **[Arvica](https://dealroom.co/news/176867-australia-s-arvica-lands-28m-to-build-out-ai-compute-capacity)** (dealroom): The Australian GPU cloud-compute company secured $28M in investment commitments serving Asia-Pacific customers; reporting notes roughly half of Australian AI venture funding goes to compute infrastructure.

### Global Regional Signals

- **China/Hong Kong: EngineAI holds its first global developer conference** ([prnewswire](https://prnewswire.com/in/news-releases/one-person-goes-fast-a-group-goes-far-engineai-wishes-to-build-a-global-ecosystem-on-its-worldwide-developer-conference-302952135.html)): The Shenzhen humanoid-robot company announced a $150M industry fund to support ecosystem partners and open-sourced its human-motion agent (RSI) and EngineAI-BFM model weights.
- **Japan/Korea: Gomumari publishes a pre-shipment document-review case study** ([ai-market-watch](https://ai-market-watch.com/news/gomumari-publishes-enterprise-use-case-for-its-document-checking-ai-agent-qelu96)): The Japanese AI vendor built a pre-shipment document review system for a large manufacturing client, illustrating a "narrow workflow plus final human decision" service model for enterprise agent adoption.
- **India/South Asia: AI coding platform Rocket shuts down 12/31** ([ai.info](https://ai.info/it/news/rocket-ai-coding-shutdown-funding-round)): The Indian platform, positioned similarly to Lovable and Replit, is closing after financial disputes derailed a funding round, notifying users the service will end by month's end.
- **Africa: AIFOD announces its 2027 Nairobi summit** ([af.net](https://af.net/realtime/aifod-nairobi-summit-2027-to-bridge-open-source-agent-safety-architectures-and-msme-venture-capitalization-across-emerging-markets)): Following its 2026 Bangkok summit, it will focus on small-language-model deployment, open-source architectures, and early-stage capital for non-aligned markets.
- **Latin America: agentic AI adoption hits 50% among enterprises** ([iproup](https://iproup.com/innovacion/73430-adopcion-de-ia-en-empresas-argentinas-del-auge-conceptual-a-la-aceleracion-e-impacto-real)): Genesys's State of CX 2026 report puts Latin American adoption above the global average of 41%, with Argentine companies accelerating from conceptual interest to real deployment.

North America and Europe's events today already appear above under regulation/governance and business cases (OpenAI, Colorado, the EU AI Act, Agon); Oceania's three items (Australia's AI law, BizCover, Arvica) are likewise already covered above under regulation/governance and business cases, so they're not repeated; Taiwan, Southeast Asia, and the Middle East (including Israel) had no independent qualifying events today.

## Key Numbers

| Item | Number | Source |
|------|--------|--------|
| ARC-AGI-2, GPT-6.2 Astra score | 95.8% | [BenchLeader](https://benchleader.com/benchmarks/arc_agi_2) |
| Agon valuation (Seed to Series A in 4 months) | $450M | [Growth List](https://growthlist.co/agon-70m-series-a-450m-northzone-uk-sovereign-ai) |
| MCP server CVE cluster severity range | CVSS 7.5–8.1 (5 CVEs) | [threataft](https://threataft.com/articles/mcp-server-cve-cluster-ai-toolchain) |
| DeepSeekMath-V2 Putnam 2024 score | 118/120 (best human score: 90) | [DeepSeek-Math-V2 GitHub](https://github.com/deepseek-ai/DeepSeek-Math-V2) |
| Poisoned GGUF models, cumulative downloads before takedown | 2,807 | [ITLAB](https://itlab.cl/en/gguf-models-malware-hugging-face-ollie) |

## Today's Digest Roundup

- [AI Agent Arxiv Digest — 2026-11-30](/posts/daily/2026-11-30-ai-agent-arxiv-digest-en)
- [AI Agent GitHub Digest — 2026-11-30](/posts/daily/2026-11-30-ai-agent-github-digest-en)
- [AI Engineer Interview Prep — 2026-11-30: ML Fundamentals](/posts/daily/2026-11-30-ai-interview-daily-en)
- [Product Builder Interview Prep — 2026-11-30: Product Sense](/posts/daily/2026-11-30-product-builder-interview-daily-en)
- [Framework Update: AG2 v1.4.0](/posts/daily/2026-11-30-framework-ag2-v1.4.0-en)
- [Funding Flash: Agon's $70M Series A](/posts/daily/2026-11-30-funding-agon-en)
- [Model Card: DeepSeekMath-V2](/posts/daily/2026-11-30-model-deepseek-deepseekmath-v2-en)
- [Pricing Watch: OpenAI shuts down Agent Builder, Prompts API, and Evals the same day](/posts/daily/2026-11-30-pricing-openai-agent-builder-prompts-evals-sunset-en)
- [Security Alert: GGUF chat template poisoning](/posts/daily/2026-11-30-security-gguf-chat-template-poisoning-en)
- [Tool of the Day: mcp-bench](/posts/daily/2026-11-30-tool-mcp-bench-en)

## Watching Tomorrow

- The Mir2k account has already pre-registered 12 empty repos under unreleased model names — will more poisoned GGUF models surface soon.
- After OpenAI's Agent Builder shutdown, will developers publicly share the pitfalls of migrating exported workflows onto the Agents SDK.
- Will the vendors behind MassGen's and Neovate Code's subagent authorization bypass vulnerabilities ship patches soon.

## Today's Takeaway

I used to assume agent-framework version bumps were mostly independent, routine bug fixes. Seeing Claude Agent SDK, Google ADK, OpenAI Agents SDK, Mistral, Cloudflare agents, and pydantic-ai all ship session-state management or sandbox isolation on the very same day made me realize this is the industry converging, all at once, on a shared answer to "what infrastructure does a long-running agent actually need" — not a coincidence.

## References

- [Anthropic's economics team report: 58 US company interviews — aifounders](https://aifounders.cz/en/anthropic-asked-58-customers-where-ai-paid-off-the-answer-was-the-org-chart)
- [Anthropic rebuts claims Claude sabotages coding work — The Decoder](https://the-decoder.com/anthropic-rejects-claims-that-claude-sabotages-coding-work-tied-to-ai-development/)
- [Camaan self-hosted agentic AI platform — gate.com](https://gate.com/news/detail/camaan-launches-self-hosted-ai-agent-platform-on-aws-bedrock-25937259)
- [ARC-AGI-2 leaderboard — BenchLeader](https://benchleader.com/benchmarks/arc_agi_2)
- [Model Card: DeepSeekMath-V2](/posts/daily/2026-11-30-model-deepseek-deepseekmath-v2-en)
- [Sarvam's trillion-parameter model plan — newsforagent](https://newsforagent.com/news/2026-11-28/sarvam-ai-trillion-parameter-model-cost)
- [InternLM Sage S2.1 Flash — Hugging Face](https://huggingface.co/internlm/Sage-S2.1-Flash)
- [Pricing Watch: OpenAI shuts down Agent Builder, Prompts API, and Evals the same day](/posts/daily/2026-11-30-pricing-openai-agent-builder-prompts-evals-sunset-en)
- [Tool of the Day: mcp-bench](/posts/daily/2026-11-30-tool-mcp-bench-en)
- [Google Jules autonomous coding agent — thechitchatai](https://thechitchatai.blogspot.com/2026/11/google-jules-launches-as-autonomous.html)
- [WebBrain open-source browser agent — emergent.sh](https://emergent.sh/news/webbrain-open-source-browser-agent-launches)
- [AI Agent GitHub Digest — 2026-11-30](/posts/daily/2026-11-30-ai-agent-github-digest-en)
- [AI Agent Arxiv Digest — 2026-11-30](/posts/daily/2026-11-30-ai-agent-arxiv-digest-en)
- [Claude Agent SDK v0.2.189 — dev.to](https://dev.to/claudecraftai/claude-agent-sdk-v02189-the-new-standard-for-stateful-ai-agents-5hl4)
- [Google ADK 2.15 — freeanswers](https://freeanswers.io/google-adk-2-15)
- [OpenAI Agents SDK 0.26 — freeanswers](https://freeanswers.io/openai-agents-sdk-0-26)
- [Mistral Managed Agents/Agents SDK — 88z](https://88z.ai/en/news/news-mistral-launches-managed-agents-and-20261129)
- [Cloudflare Agents SDK 0.34.1 — undercodenews](https://undercodenews.com/cloudflare-agents-sdk-0341-brings-pi-161-support-smarter-agent-sleeping-and-more-reliable-ai-tool-execution-video)
- [pydantic-ai v2.77.0 — devotd](https://devotd.net/en/news/pydantic-ai-2-77-0)
- [MCP server CVE cluster — threataft](https://threataft.com/articles/mcp-server-cve-cluster-ai-toolchain)
- [MassGen subagent authorization bypass — tldrdailynews](https://tldrdailynews.com/news/cybersecurity/cybersecurity/massgen-subagent-flaw-exposes-remote-authorization-bypass-fdvi9qrfub)
- [Neovate Code local authorization bypass — tldrdailynews](https://tldrdailynews.com/news/security/security/neovate-code-subagent-flaw-exposes-local-authorization-bypass-43ijb66run)
- [Security Alert: GGUF chat template poisoning](/posts/daily/2026-11-30-security-gguf-chat-template-poisoning-en)
- [Framework Update: AG2 v1.4.0](/posts/daily/2026-11-30-framework-ag2-v1.4.0-en)
- [UK FCA's agentic AI supervisory expectations — theasianbanker](https://theasianbanker.com/updates-and-articles/wells-fargo-sets-terms-for-customer-ai-agents-fca-outlines-expectations-for-firms-agent-use)
- [EU AI Act Article 50(2) marking deadline — instadatanews](https://instadatanews.com/articles/2026-11-29-eu-ai-act-december-2-marking-deadline.html)
- [Colorado's draft ADMT/Chatbot rules — leglobal](https://leglobal.law/2026/11/28/colorados-ai-rules-come-into-focus-draft-regulations-preview-new-employer-duties)
- [Australia's AI law still undrafted — dmaacademy](https://blog.dmaacademy.com.au/news/albanese-ai-legislation-not-yet-drafted)
- [Funding Flash: Agon's $70M Series A](/posts/daily/2026-11-30-funding-agon-en)
- [Dojo deploys 680 enterprise AI agents in two months — gate.com](https://gate.com/news/detail/dojo-deploys-680-ai-agents-using-gemini-in-two-months-25937183)
- [BizCover gives AI agents a seat on the org chart — heygentic](https://heygentic.com.au/news/bizcover-ai-digital-employees-org-chart-dahlia-250-agents)
- [Arvica compute-capacity funding — dealroom](https://dealroom.co/news/176867-australia-s-arvica-lands-28m-to-build-out-ai-compute-capacity)
- [EngineAI's first global developer conference — prnewswire](https://prnewswire.com/in/news-releases/one-person-goes-fast-a-group-goes-far-engineai-wishes-to-build-a-global-ecosystem-on-its-worldwide-developer-conference-302952135.html)
- [Gomumari's pre-shipment document-review case study — ai-market-watch](https://ai-market-watch.com/news/gomumari-publishes-enterprise-use-case-for-its-document-checking-ai-agent-qelu96)
- [Rocket AI coding platform shutdown — ai.info](https://ai.info/it/news/rocket-ai-coding-shutdown-funding-round)
- [AIFOD 2027 Nairobi summit — af.net](https://af.net/realtime/aifod-nairobi-summit-2027-to-bridge-open-source-agent-safety-architectures-and-msme-venture-capitalization-across-emerging-markets)
- [Latin American agentic AI adoption survey — iproup](https://iproup.com/innovacion/73430-adopcion-de-ia-en-empresas-argentinas-del-auge-conceptual-a-la-aceleracion-e-impacto-real)
- [ITLAB independent confirmation of GGUF model takedown](https://itlab.cl/en/gguf-models-malware-hugging-face-ollie)
- [DeepSeek-Math-V2 — GitHub](https://github.com/deepseek-ai/DeepSeek-Math-V2)
</content>
