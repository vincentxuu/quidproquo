---
title: "Security Alert | Mistral Vibe Cloud Sandboxes Breached in November, Customer GitHub Code and Keys May Be Exposed, Disclosed 50 Days Later"
date: 2026-12-29
category: daily
type: digest
tags: [ai-agent, security, daily, data-exfiltration, privilege-escalation]
lang: en
description: "Mistral told some Vibe users that sandboxes created on November 3 and 4 were accessed by an unidentified party using stolen system credentials; GitHub source code, uploaded files and session history may have been copied, and Mistral cannot confirm what was taken."
tldr: "Mistral AI told some Vibe users that sandboxes created on November 3 and 4 were accessed with stolen system credentials, so GitHub source code, uploaded files and session history may have been copied. Mistral cannot confirm the scope and has not said how the intruder got in. Anyone who ran Vibe tasks on those days should rotate every key those tasks could reach and revoke Mistral's GitHub authorization."
series:
  name: "AI Security Alert"
  order: 184
---

> :globe: [中文版](/posts/daily/2026-12-29-security-mistral-vibe-sandbox-breach)

## Incident Overview

On December 24, Mistral AI emailed some Vibe users to say an unidentified party had accessed a limited number of Vibe sandboxes in early November. Vibe is Mistral's assistant and coding agent (formerly Le Chat); sandboxes are the temporary cloud workspaces it uses for Vibe Code and Vibe Work tasks. Depending on the task, a sandbox may have held source code cloned from GitHub, files the user uploaded, and the content and history of the session. Mistral confirmed the incident to AFP on December 27.

Mistral says only sandboxes created on November 3 and 4 that were active during the attack were reachable, and nothing shared with Vibe after November 4 is affected. The intruder used stolen "system credentials"; access was contained within hours, the credentials were revoked, and every affected sandbox was shut down. Mistral also says it cannot confirm what each sandbox held or what was actually copied. How the intruder got in, how many customers are affected, and whether any customer secret or GitHub token was reachable have not been disclosed.

**Basics**

| Item | Value |
|---|---|
| Type | Unauthorized access to cloud agent sandboxes (credential misuse), possible data exposure |
| Scope | Vibe Code / Vibe Work sandboxes created on Nov 3-4 and active during the attack; number of users undisclosed |
| Severity | High (code and keys may be exposed; no public evidence of misuse yet) |
| CVE | None |
| Sources | [The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html), [GeekRadar (quoting Mistral's Dec 27 statement to AFP)](https://geekradar.co/article/mistral-vibe-sandbox-breach-november-credentials), [Network Security Magazine](https://network-security-magazine.com/network-security/top-network-security-news/mistral-vibe-sandbox-breach) |

## Attack Surface Analysis

The confirmed attack path is short: the intruder obtained Mistral system credentials and used them to enter running sandboxes. Mistral has not said how the credentials were stolen, so supply chain, leaked pinned credentials and account takeover are all speculation and are not asserted here.

The shared structure of this kind of incident is that a cloud agent concentrates a user's source code, files, conversations and often GitHub authorization and API keys in one place to finish its task. However well the sandbox is isolated, once the platform-side management credential is stolen the attacker stands inside the isolation boundary. The risk is not that the agent was tricked; it is that an execution environment that holds many users' secrets is itself a high-value target. This maps to OWASP LLM Top 10 **LLM02 Sensitive Information Disclosure** and **LLM06 Excessive Agency** (GitHub authorization and secrets in the sandbox exceeding what a single task needs).

The timing gap amplifies it: the intrusion was in early November and the notice went out December 24, about 50 days later. Per The Hacker News, GitHub keeps Git events for only seven days, so whether anyone cloned your repos in November can no longer be checked.

## Defense

Mistral has not published the intrusion method and has not said the copied data was misused, so the steps below assume the worst case; they are not evidence of confirmed harm.

**Immediate actions**
- List the Vibe Code / Vibe Work tasks run on November 3-4 and the repos, files and services each touched
- Rotate every credential those tasks could have used or stored (API keys, cloud keys, database passwords, .env contents) and check the issuer's logs for unusual use after November 4
- Review and remove unneeded access for the Mistral GitHub App; review code pushed to related repos since November 3 for unexpected changes
- Export audit logs before retention windows close (per reports, GitHub organization audit events are kept 180 days, personal security log entries 90 days)

**Longer-term**
- Don't hand cloud agents long-lived, broad credentials: use short-lived, single-repo, least-privilege tokens that expire when the task ends
- Keep secrets out of the agent's working directory; use platform-injected, individually revocable secrets and an egress allowlist
- When choosing a hosted agent service, evaluate breach-notification speed and whether it provides sandbox access logs
- Tooling: agent runtime governance tools such as Noma Security (watchlist B7) can help inventory which credentials an agent can reach; they shrink exposure but cannot stop a platform-side credential theft

## Impact

Affected are users who ran Vibe cloud sandboxes on November 3-4; Mistral has not given a number. Whether data was actually copied is unknown: Mistral says it cannot confirm, and THN notes no public evidence yet of a stolen token being used or a repo changed. Mistral had not posted a formal advisory on its security advisories page or trust center as of the reports.

For your own agent systems: if you use any hosted coding agent, assume the platform's credentials will be stolen one day, and ask two questions: what secrets sit in the sandbox and for how long, and how soon would the platform tell you. For this incident, neither answer looks good.

## Takeaway

I have mostly framed agent security around prompt injection: getting an agent to do what it shouldn't. Nothing in this incident involved tricking an agent; the platform's own credential was the failure. Hosted agents concentrate users' code and keys in one place, and that concentration is itself the risk. The 50-day notification gap also meant users' evidence (Git event logs) had already expired.

## References

- [The Hacker News: Intruder Breached Mistral AI's Vibe Sandboxes, Exposure of Customer Code and Secrets Unresolved](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)
- [GeekRadar: Mistral confirms Vibe breach and asks affected users to replace keys](https://geekradar.co/article/mistral-vibe-sandbox-breach-november-credentials)
- [Network Security Magazine: Intruder got into Mistral's Vibe AI sandboxes](https://network-security-magazine.com/network-security/top-network-security-news/mistral-vibe-sandbox-breach)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
