---
title: "Security Alert | Perplexity Stops an Autonomous AI Attacker — Two Weeks, 48,000 Probes, Aimed at Bedrock Credentials"
date: 2026-12-07
type: digest
category: daily
tags: [ai-agent, security, daily, data-exfiltration]
lang: en
description: "Perplexity published an incident report: an attacker used the open-source agent harness Cairn to probe its infrastructure autonomously, hunting for Amazon Bedrock credentials that could call two frontier models. Perplexity blocked everything, but the attacker's exposed server showed two other companies had been breached."
tldr: "From late October to early November, an attacker used the open-source attack harness Cairn to run SSRF, object-storage enumeration and privilege-escalation probes against Perplexity, peaking at 48,000 requests in 13 minutes, aiming for Amazon Bedrock credentials that can call frontier models. Perplexity's connection-time outbound URL validation and authorization checks stopped all of it, but it also found the same attacker had breached two other unnamed companies. The takeaways: harden SSRF defenses, purge secrets from git history, and treat model-access credentials as high-value assets."
series:
  name: "AI Security Alert"
  order: 98
---

> :globe: [中文版](/posts/daily/2026-12-07-security-perplexity-autonomous-ai-attacker-bedrock)

## Incident Overview

On 2026-12-02 Perplexity published an incident report. Between late October and early November 2026, an attacker ran an autonomous LLM-driven agent against its infrastructure to steal Amazon Bedrock credentials that could invoke two latest-generation frontier models. Probing peaked on November 2 at about 48,000 requests in 13 minutes, and Perplexity Computer, the company's own agent platform, flagged the anomaly in application logs the same day. Perplexity says every probe was blocked, and no internal services, private customer data or platform secrets were exposed.

The more surprising finding came during the investigation. The attacker's server exposed 29 directory listings to the public internet, holding more than 10,000 files, including live attack workspaces for two other unnamed companies. According to those records, the agent took over a customer's workspace at one company and deployed a persistent command runner at the other. Neither intrusion produced Bedrock credentials, and Perplexity notified both companies on November 4.

**Basic information**

| Item | Value |
|---|---|
| Incident type | Autonomous AI attack agent: SSRF, storage enumeration, privilege escalation, credential theft |
| Scope | Perplexity (attack failed); two unnamed companies (breached per the attacker's workspace records; extent not independently verified) |
| Severity | High (no damage at Perplexity; real intrusions at the other two) |
| CVE | None (an operational campaign, not a specific software flaw) |
| Sources | [Perplexity incident report](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker), [BleepingComputer](https://www.bleepingcomputer.com/news/security/autonomous-ai-attack-targeted-perplexity-to-steal-cloud-credentials/), [TechCrunch](https://techcrunch.com/2026/12/02/perplexity-caught-an-autonomous-ai-hacker-trying-to-steal-tokens/) |

## Attack Surface Analysis

The attacker used Cairn, an open-source agent harness. The operator supplies only a goal (here: obtain an AWS key or Bedrock bearer token that can call a named frontier model). The harness turns it into a graph of "facts" and "intents" and dispatches the work to CLI coding agents running in Kali Linux containers. In one recovered workspace, the agent created 276 follow-up tasks on its own over 19.5 hours, with up to 14 running in parallel. When a branch hit a dead end, it recorded that as a new fact, and later tasks cited it to try another route. The bottleneck is no longer human labor: rotating accounts, switching proxies and changing tactics are all handled by the agent.

Against Perplexity the attacker tried six kinds of technique:

- **SSRF** aimed at cloud metadata addresses, using decimal and hex rewrites, malformed URLs, redirect bounces and DNS rebinding to slip past filters.
- **Object-storage enumeration**: 3,681 failed S3 lookups in 14 hours, guessing paths such as `.env.production`, `.aws/credentials` and `state.tfstate`.
- **API route discovery** across 28,000 candidate paths.
- **Privilege escalation** and **cross-tenant access** attempts.
- **Evasion** with more than 40 disposable-email accounts and about 290 proxy IPs to dodge rate limits.

None of these techniques is new. What changed is the scale and how quickly the agent adapts.

Perplexity credits two existing controls. Its outbound URL validator resolves hostnames at connection time and blocks private and link-local destinations, which defeats DNS rebinding (public at check time, internal at fetch time). Its authorization checks stopped storage and cross-tenant access. The other two companies fell to very ordinary mistakes: one had a live customer OAuth credential left in deleted git history, and the other exposed a management API on a demo environment.

```diagram
title: One operator goal, three very different outcomes
desc: An attacker runs the Cairn agent autonomously against three targets, all aiming at Bedrock frontier-model credentials; Perplexity blocked everything, while the other two companies were breached but still did not yield Bedrock access
caption: Details about the other two companies come from the attack agent's own records; Perplexity notes they may contain misreadings or exaggeration, and it did not test recovered credentials against third-party systems.
---
<svg viewBox="0 0 640 208">
  <path class="dg-line" d="M320 84V128"/>
  <path class="dg-line" d="M320 106H108Q100 106 100 114V128"/>
  <path class="dg-line" d="M320 106H532Q540 106 540 114V128"/>

  <rect class="dg-box dg-box--accent" x="200" y="20" width="240" height="64" rx="6"/>
  <text class="dg-label" x="320" y="42" text-anchor="middle" dominant-baseline="central">Cairn autonomous agent</text>
  <text class="dg-sub" x="320" y="62" text-anchor="middle" dominant-baseline="central">Goal: Bedrock credentials</text>

  <rect class="dg-box" x="16" y="128" width="168" height="64" rx="6"/>
  <text class="dg-label" x="100" y="150" text-anchor="middle" dominant-baseline="central">Perplexity</text>
  <text class="dg-sub" x="100" y="170" text-anchor="middle" dominant-baseline="central">All blocked</text>

  <rect class="dg-box" x="236" y="128" width="168" height="64" rx="6"/>
  <text class="dg-label" x="320" y="150" text-anchor="middle" dominant-baseline="central">Company A</text>
  <text class="dg-sub" x="320" y="170" text-anchor="middle" dominant-baseline="central">OAuth key in git history</text>

  <rect class="dg-box" x="456" y="128" width="168" height="64" rx="6"/>
  <text class="dg-label" x="540" y="150" text-anchor="middle" dominant-baseline="central">Company B</text>
  <text class="dg-sub" x="540" y="170" text-anchor="middle" dominant-baseline="central">Demo env admin API</text>
</svg>
```

Against the OWASP LLM Top 10, this is not an attack on a model but an attack that uses an LLM as the attacker. It is the mirror image of **LLM06 Excessive Agency**: the agent was handed shell, network and headless-browser access and expanded its own actions from a single goal. The targets mostly failed on classic web risks (SSRF, authorization, leaked secrets), while the prize was model-access credentials, which falls under the cost-abuse concerns of **LLM10 Unbounded Consumption**.

## Defense

**Immediate actions**
- Audit every feature that fetches a user-supplied URL server-side. Resolve hostnames at connection time, block private, loopback and link-local addresses (including `169.254.169.254`), and handle redirects and decimal or hex address rewrites.
- Scan git history, Gists, container images and published packages for deleted-but-recoverable secrets (a tool like gitleaks works), and rotate anything found. Deleting the file is not enough.
- Inventory Bedrock and other model-API keys and bearer tokens. Confirm least privilege and source binding, and set usage alerts. You can also compare logs against the IPs, disposable-email domains and DNS rebinding patterns in Perplexity's report.

**Long-term architecture**
- Assume attackers automate too. Rate limiting must correlate across accounts (shared source IPs, disposable-email domains, callback hosts) rather than rely on per-account quotas. Perplexity used its agent to group dozens of throwaway accounts into one campaign.
- Keep admin APIs and real credentials out of demo and staging environments. Attack agents generate `-testing` and `-staging` hostname variants on their own.
- Treat model-access credentials as high-value assets: short-lived, scoped to specific models and regions, never broad IAM permissions.
- Run your own agent-driven red-team scans of external surfaces to find exposed secrets and endpoints before an attacker does. From the watchlist, Zenity, Noma Security and Straiker are worth evaluating for runtime agent visibility, but the controls that decided this case were classic network and authorization defenses. Such tools complement them and do not replace them.

## Impact

Perplexity suffered no damage. For the other two companies, the only evidence is the attack agent's own "facts", and Perplexity says plainly that the agent may have misread responses or overstated partial access, and that it did not test recovered credentials against third-party systems. The report also admits the exposed server was "almost certainly only one slice of a larger operation": the attacker's control plane ran elsewhere, and the purpose of obtaining the models is unknown.

For other teams, the lesson is that any service holding cloud model-invocation rights is now a target, and the attacker wants your model quota rather than your data. If you have a URL-fetching feature, a public demo environment, or a history of committing secrets to git, this attack path applies to you directly.

## Takeaway

Discussion of "AI attacks" has centered on prompt injection and other attacks on models. This incident runs the other way: the attacker used an LLM agent against traditional weaknesses, and the defense that held was just as traditional, with connection-time SSRF checks and authorization checks. AI did not create a new attack surface. It cut the labor cost of attacking to nearly zero, so "every public endpoint is probed continuously and adaptively" is now the default assumption. The two companies that fell lost to deleted-but-recoverable git history and an exposed demo admin API, not to anything cutting-edge.

## References

- [How Perplexity defended against an autonomous AI attacker — Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker)
- [Autonomous AI attack targeted Perplexity to steal cloud credentials — BleepingComputer](https://www.bleepingcomputer.com/news/security/autonomous-ai-attack-targeted-perplexity-to-steal-cloud-credentials/)
- [Perplexity caught an autonomous AI hacker trying to steal tokens — TechCrunch](https://techcrunch.com/2026/12/02/perplexity-caught-an-autonomous-ai-hacker-trying-to-steal-tokens/)
- [Cairn — oritera/Cairn (open-source agent harness)](https://github.com/oritera/Cairn)
- [Perplexity Fended Off an Autonomous AI Hacker Using Its Own AI — Decrypt](https://decrypt.co/384444/perplexity-fended-off-autonomous-ai-hacker-using-ai)
