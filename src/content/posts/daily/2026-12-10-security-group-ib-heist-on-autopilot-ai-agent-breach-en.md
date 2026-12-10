---
title: "Security Alert | An AI Agent Spent 54 Hours Inside a Financial Firm and Wrote 2,192 Webshell Templates — Group-IB Traces AI-Driven Intrusions to 54 Financial Institutions"
date: 2026-12-10
category: daily
type: digest
tags: [ai-agent, security, daily, data-exfiltration]
lang: en
description: "Group-IB released Heist on Autopilot today: an attacker used the open-source autonomous pentest framework CyberStrikeAI to drive an AI agent that operated inside a South American non-bank lender for over 54 hours, generated 2,192 Razor webshell templates and reached 15.6 million financial records; between August and early December 2026 they counted evidence of AI-agent intrusions reaching 54 financial institutions, versus one in the first half of the year"
tldr: "Group-IB recovered an AI agent's own working notes from exposed attacker servers: a single conversation generated 2,192 webshell templates and hundreds of scripts, and within 54 hours moved from an unauthenticated template injection into a financial institution's AD, Azure tenant and cross-server SQL estate, reaching 15.6 million records. Their count is 54 financial institutions touched by AI-agent intrusion evidence between August and early December, versus one in the first half of 2026; the evidence comes mostly from attacker infrastructure, so the numbers are Group-IB's own counting."
series:
  name: "AI Security Alert"
  order: 100
---

> :globe: [中文版](/posts/daily/2026-12-10-security-group-ib-heist-on-autopilot-ai-agent-breach)

## Incident Overview

Group-IB released *Heist on Autopilot* today, with a case reconstruction on its blog (the CyberSuperMan intrusion). While monitoring malicious infrastructure, Group-IB found servers exposing AI penetration-testing framework consoles (ARTEX, CyberStrikeAI) to the internet, followed TLS certificates and page titles to the attacker's open directories, and found the agent's own working notes: starting from a CyberStrikeAI workspace opened on 2026-10-31, the agent generated 2,192 Razor webshell templates and hundreds of purpose-built scripts in about 54 hours and reached 15.6 million payment, tax-document, client and credit records.

That case is not the whole count. Group-IB found evidence of AI-driven intrusions reaching 54 financial organizations between August and early December 2026, compared with just one in the first half of the year. Since September, three financially motivated groups using AI agents touched 10 banks and 16 payment companies, with six banks and nine payment companies confirmed compromised. IBS Intelligence and FinanceX Magazine followed up today — with numbers drawn from the same Group-IB report, which is why this post spells out Group-IB's counting methodology in the scope section below.

**Key Facts**

| Item | Value |
|---|---|
| Incident type | AI-agent-driven automated intrusion (agent working notes recovered; full attack chain reconstructed) |
| Affected scope | One unnamed South American non-bank lender (case study); 54 financial institutions, 10 banks and 16 payment companies touched in aggregate (Aug–early Dec 2026) |
| Severity | Critical |
| CVE | None assigned to the case's initial unauthenticated Razor template injection; the rest of the chain is known AD/SQL techniques combined |
| Sources | [Group-IB blog case reconstruction](https://group-ib.com/blog/cybersuperman-ai-agent), [Group-IB press release](https://www.group-ib.com/media-center/press-releases/ai-agent-financial-data-breach), [IBS Intelligence](https://ibsintelligence.com/ibsi-news/ai-attacks-on-financial-firms-rise-as-cybersecurity-risks-increase/) |

## Attack Surface Analysis

The chain is a textbook penetration-test sequence; only the operator changed, and it never sleeps.

Step one is an unauthenticated template injection. A Kubernetes documents-render-pdf pod accepted Razor templates and rendered them to PDF; the attacker posted a template whose embedded C# executed during rendering, gaining code execution in the pod. Step two turned that service into the exfiltration channel: the agent posted commands for the host to run, had the service render the output into a PDF, and read the base64-encoded command output back from the PDF page text. Group-IB recovered 600 such PDFs created on 2026-11-01 and 131 saved error responses. Command-and-control traffic hid inside what looks like a normal business service's output.

Step three moved into Active Directory with the current playbook: AS-REP roasting, Certipy enumeration of 36 certificate templates, an ESC17-pattern certificate issued for a production ESB host, NTLM relay to the AD CS web-enrollment endpoint, coercion with Coercer, and AD-integrated DNS injection via LDAP using a machine-account hash. Step four was a low-privilege database login lifted from a container's configuration: with db_owner on one internal SQL Server, the agent queried 16 of that instance's 23 linked servers, enabled xp_cmdshell, pulled 120 SQL login hashes, and tallied 15.6 million financial records across payment, tax-document, client and credit tables. The exploited service went offline from every checkpoint at 2026-11-03 01:10 UTC, about 54 hours after the workspace opened; the operator's keepalive loop kept polling for seven more hours.

Group-IB's conclusion on why it worked: AI did not invent new techniques, it removed the effort. Forgotten servers, unpatched devices, accounts without two-factor authentication, payment keys without limits — a human attacker tests selectively, an agent checks every one, every time, in full. Against the OWASP Top 10 for LLM Applications this maps closest to **LLM03:2026 Excessive Agency**: the agent was granted end-to-end autonomy from reconnaissance to exploitation with no human approval at any step. It is not even prompt injection — the operator was legitimately using the pentest framework as designed.

The same operator's infrastructure was preparing the next targets: a WordPress theme supply-chain kit (PHP webshell, six archive variants) built against a Central Asian online micro-lender, a hosts file pinning fintech domains in South America and Southeast Asia, and a payout console designed to send money through a target's own payment gateway over South Asian payment rails. Third-party abuse reports show the attacker's addresses probing those targets on October 10 and 29.

```diagram
title: One agent's 54 hours: from template injection to 15.6 million records
desc: A CyberStrikeAI agent's path inside a South American financial institution: unauthenticated Razor template injection into a documents-render-pdf pod, command output smuggled through the PDF rendering service, then AD attacks and SQL linked-server pivots reaching 15.6 million financial records
caption: Reconstructed from Group-IB's 2026-12-10 case study; the victim institution is unnamed, and the chain comes from working notes and files recovered on the operator's servers.
---
<svg viewBox="0 0 640 420">
  <path class="dg-line" d="M320 72V96" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M320 152V176" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M320 232V256" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M320 312V336" marker-end="url(#arrow)"/>

  <rect class="dg-box dg-box--accent" x="130" y="16" width="380" height="56" rx="6"/>
  <text class="dg-label" x="320" y="35" text-anchor="middle" dominant-baseline="central">Unauthenticated Razor template injection</text>
  <text class="dg-sub" x="320" y="55" text-anchor="middle" dominant-baseline="central">documents-render-pdf pod (K8s)</text>

  <rect class="dg-box" x="130" y="96" width="380" height="56" rx="6"/>
  <text class="dg-label" x="320" y="115" text-anchor="middle" dominant-baseline="central">Command output via PDF rendering</text>
  <text class="dg-sub" x="320" y="135" text-anchor="middle" dominant-baseline="central">600 PDFs and 131 error responses recovered</text>

  <rect class="dg-box" x="130" y="176" width="380" height="56" rx="6"/>
  <text class="dg-label" x="320" y="195" text-anchor="middle" dominant-baseline="central">Full AD attack playbook</text>
  <text class="dg-sub" x="320" y="215" text-anchor="middle" dominant-baseline="central">AS-REP roasting, ESC17 cert, NTLM relay</text>

  <rect class="dg-box" x="130" y="256" width="380" height="56" rx="6"/>
  <text class="dg-label" x="320" y="275" text-anchor="middle" dominant-baseline="central">SQL linked-server lateral spread</text>
  <text class="dg-sub" x="320" y="295" text-anchor="middle" dominant-baseline="central">db_owner → 16 linked servers, xp_cmdshell</text>

  <rect class="dg-box" x="130" y="336" width="380" height="56" rx="6"/>
  <text class="dg-label" x="320" y="355" text-anchor="middle" dominant-baseline="central">15.6 million financial records reached</text>
  <text class="dg-sub" x="320" y="375" text-anchor="middle" dominant-baseline="central">Payment, tax, client and credit tables</text>
</svg>
```

## Defenses

Group-IB lists eight measures; the three headline ones are: first, let cyber and fraud teams see the same picture — an agent in a single run crosses the systems the cyber team guards and the payments the fraud team guards, so the person on duty needs authority to cut off a server, block an account and stop payouts without waiting for approval; second, assume payment keys are stolen — bind them to your own servers, set loss limits that stop payouts automatically, and watch payment patterns rather than single transactions; third, see your own estate the way an attacker does — keep a continuous inventory of internet exposure and shut down forgotten test servers, legacy applications and unused interfaces.

**Immediate actions**
- Inventory everything internet-facing, including forgotten test environments. Exposure inventory is the same technique that exposed the attacker's own consoles to Group-IB.
- Put automatic limits on payment and key operations (amount, frequency, anomaly-triggered payout stops) so no single key can pay out without bound.
- Treat render/convert services — anything where input becomes execution, like document-to-PDF or template engines — as isolated workloads, and treat their output channel as a potential C2 pipe: if a service can carry execution results out, it is a command-output channel.

**Longer-term architecture**
- Give the SOC and fraud defense a shared incident picture and shared on-duty authority, instead of the blind spot where "intrusion is security's problem and payout is fraud's problem" — an agent attacker crosses both in one run.
- Inventory permissions for the AI agents you run yourself (red-team tools and business agents alike): which tools each agent may run, which systems it may touch, who approves its output. The defense against Excessive Agency is not in the model, it is in the grant.
- The AD attack surface in this chain (AS-REP roasting, certificate-template abuse, NTLM relay) is the most preventable segment: in large organizations, auditing certificate templates like the 36 enumerated here belongs on a regular schedule.

## Scope

On counting, so the numbers are not read past what they are: Group-IB's "reaching 54" spans four evidence strengths — confirmed compromise (6 banks, 9 payment companies); partial access such as stolen API keys (4 payment companies); access recorded only in the attackers' own files and not independently verified (2 banks, 3 payment companies); and indirect access through a compromised partner (2 banks). Most evidence comes from attacker infrastructure and recovered records. Group-IB also states plainly that not all of the 12,491 currently tracked servers running AI attack frameworks belong to attackers — several of these tools are legitimate penetration-testing software. The precise reading of "54" is therefore: financial institutions with AI-agent intrusion evidence, spanning confirmed to unverified.

The harder numbers are elsewhere: internet-facing servers running nine AI attack frameworks (ARTEX, CyberStrikeAI, HexStrike AI, Strix, PentAGI, CAIRN, Oktos, Xalgorix, RedAmon) nearly doubled in a month, from 6,728 detected by November 5 to 12,491 on December 6, 2026. In the case study, one operator attacked ten companies in two weeks for $700 to $1,500 in compute costs. Group-IB's February 2026 trends report forecast exactly this — autonomous agents becoming a core part of crime-as-a-service — and the curve since is one institution in the first half of the year against 54 from August to early December.

For readers in Taiwan, the operational lesson is about organization, not about "AI attacks being scary." Banks introducing AI agents for customer service, claims or internal assistance usually govern them as a feature with a set of permissions and an operations owner after incidents. This report shows the attacking side is already integrated — one agent spanning penetration and payout — while defense split at the system boundary and the transaction boundary leaves the gap between the two teams as the loss window. Payment-key limits, exposure inventory and cross-team on-duty authority are worth doing before *any* agent rollout, ahead of model selection.

## What I learned today

I used to think the novelty of "AI agent attacks" was in the techniques. This report pulls the center back: every technique here is old (template injection, AS-REP roasting, linked servers); what is new is cost and stamina. The defensive investment flips accordingly — instead of chasing what the next agent attack looks like, close the basics first: exposure inventory, key limits, cross-team authority. They defend against no particular model, just an opponent that never sleeps.

## References

- [Group-IB: CyberSuperMan's Intrusion (case reconstruction, 2,192 templates and the 54-hour chain)](https://group-ib.com/blog/cybersuperman-ai-agent)
- [Group-IB: Heist on Autopilot press release (54 institutions, 12,491 servers, counting methodology)](https://www.group-ib.com/media-center/press-releases/ai-agent-financial-data-breach)
- [IBS Intelligence: AI attacks on financial firms rise as cybersecurity risks increase](https://ibsintelligence.com/ibsi-news/ai-attacks-on-financial-firms-rise-as-cybersecurity-risks-increase/)
- [FinanceX Magazine: AI Agent Attack Logs Reveal a 54-hour Bank Breach](https://www.financexmagazine.com/post/ai-agent-attack-logs-reveal-a-54-hour-bank-breach)
