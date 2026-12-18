---
title: "Security alert: five LiteLLM proxy advisories let any virtual key read the master key and provider keys"
date: 2026-12-18
category: daily
type: digest
tags: [ai-agent, security, daily, data-exfiltration, privilege-escalation]
lang: en
description: "LiteLLM published five security advisories at once. The worst (9.9) lets anyone holding any virtual key obtain provider API keys and the master key. Separately, a honeypot saw attackers abusing the older CVE-2026-42271 to steal proxy credentials."
tldr: "Five LiteLLM proxy advisories (two Critical, 9.9 and 9.8) let a caller with any virtual key read provider keys and the master key; none has a CVE yet. Upgrade to 1.108.33, 1.112.9, 1.113.7 or 1.114.1, and rotate the master key and all provider keys if exposure is possible."
series:
  name: "AI Security Alert"
  order: 178
---

> :globe: [中文版](/posts/daily/2026-12-18-security-litellm-proxy-five-advisories)

## Overview

LiteLLM is an open-source AI gateway that sits between a company's applications and its model providers. It holds the providers' API keys and hands out more limited virtual keys to callers. On December 18, 2026, the maintainers published five security advisories at once. The worst is GHSA-6g5v-v6mm-qqfv (9.9). A caller with any virtual key, even one limited to a single model, can make the proxy send a provider request, carrying the provider API key, to an address the caller chooses. The same caller can read the proxy process's environment variables, including the master key, the database URL and cloud credentials. The master key is full admin access to the gateway.

A second route is a SQL injection through spend logs (8.8). It lets a caller create a `proxy_admin` user, then use the `custom_code` guardrail to escape its sandbox and run commands. A third advisory (9.8) shows that the same injection step can be reached from a request that failed authentication; on older versions no key is needed at all. The last two are spend forgery (8.2), which can push a global budget over its limit so every key is rejected, and an SSRF through OAuth MCP servers (7.5). The advisories do not say whether any of this has been exploited. Vero Security published a proof of concept the same day and says it ran only in its own test setup.

Separately, an independent report shows an older LiteLLM flaw under active attack. Kinryū Labs' honeypot saw attackers on December 18 use CVE-2026-42271 (CVSS 8.7, affects 1.74.2 through 1.83.6, listed in CISA KEV) to register MCP server definitions that splice the proxy's master key and OpenAI key into an outbound URL. The report is explicit that it saw the registrations but did not see a proxy run the commands.

**Basics**

| Item | Value |
|---|---|
| Type | Credential disclosure, privilege escalation, SSRF (AI gateway) |
| Affected | Self-hosted LiteLLM proxy: below 1.108.33, 1.109.0–1.112.8, 1.113.0–1.113.6, 1.114.0 |
| Severity | Critical (9.9 / 9.8 / 8.8 / 8.2 / 7.5) |
| CVE | None for the five advisories; the separate CVE-2026-42271 (CVSS 8.7, in KEV) is seen exploited |
| Sources | [The Hacker News](https://thehackernews.com/2026/12/critical-litellm-proxy-flaws-enable.html), [GitHub advisory](https://github.com/BerriAI/litellm/security/advisories/GHSA-6g5v-v6mm-qqfv), [Vero Security](https://www.vero.security/blog/litellm-api-key-to-rce-on-every-coding-agent), [Kinryū Labs](https://kinryu.sh/tr/reports/litellm-mcp-stdio-credential-exfiltration) |

## Attack surface

The root cause of the 9.9 flaw is that one request is read twice and the two reads disagree. At authentication the proxy reads the body once to reject fields the caller may not set, such as `api_base`. The route handler then reads it again and actually uses it. When the `Content-Type` is a form type written in mixed case, the authentication step reads an empty body, so the check runs against nothing. The handler parses the same body as JSON and honors every field. The attacker points `api_base` at their own server, and the proxy ships the provider key there. The same request can target internal hosts only the proxy can reach.

The escalation route turns low privilege into full control. By default, spend logs record request fields without type checks. A crafted value changes the database query, so any valid key holder can create an admin user and then run commands through the `custom_code` sandbox escape. Both routes share one design problem: the gateway keeps every provider key and also accepts many low-trust callers in the same process. When one check fails, the blast radius is the organization's whole AI traffic. Vero also showed that, with the master key, an attacker can copy gateway traffic and rewrite model responses into tool calls, which a coding agent behind the gateway may then execute.

Against the OWASP LLM Top 10, this is mainly Sensitive Information Disclosure (leaked keys and environment variables) and Excessive Agency (the gateway and the agents behind it hold too much power). The gateway as an upstream component is also a supply-chain risk. Numbering changes between editions, so check the [2026 edition](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/). In MITRE ATT&CK terms, Kinryū's observed chain is T1190 (exploit public-facing application), T1059.004 (Unix shell), T1552 (unsecured credentials) and T1041 (exfiltration over C2).

## Defense

**Immediate actions**
- Upgrade to 1.108.33, 1.112.9, 1.113.7 or 1.114.1 or later. 1.114.0 was listed as a fixed version in an advisory earlier this week but sits inside this affected range, so upgrade it to 1.114.1. Releases 1.108.21 and 1.111.1 close only the no-key route; the other four advisories still apply.
- If you cannot upgrade yet, use the advisories' stopgaps. At a reverse proxy or load balancer, reject requests whose `Content-Type` media type is not lowercase. Set `disable_spend_logs` and `disable_error_logs` to `true` and avoid the `custom_code` guardrail; the cost is that failed requests are no longer recorded. For OAuth MCP servers, set endpoints explicitly instead of relying on discovery, and remove servers you do not run or trust.
- Treat any internet-exposed proxy as possibly hit. Check edge logs and spend logs for unexpected `api_base` and `call_type` values. Rotate the master key, salt key, all provider API keys, and the database and cache credentials. Upgrading does not remove an admin account an attacker already created, so audit users and keys.
- For CVE-2026-42271: confirm you are above 1.83.6 (fixed in 1.83.7) and block `POST /mcp-rest/test/connection` and `POST /mcp-rest/test/tools/list` at the edge. Kinryū names `166.88.35[.]217` as the collection host; check egress logs for it.

**Longer-term architecture**
- Do not expose the LiteLLM admin interface at the same public entry point as inference. Keep the admin API on an internal network or VPN.
- Give the gateway process no more cloud credentials than it needs. Use dedicated provider keys with spend caps that can be revoked individually, and alert on abnormal usage at the provider.
- Do not let coding agents behind the gateway run its tool calls in fully automatic mode. Vero's demo turned a gateway compromise into command execution on the agent side exactly this way.
- Among the watchlist's B7 vendors, Zenity, Noma Security, Protect AI and Lakera offer runtime monitoring, policy control or input detection for agents and AI workloads. They can help with detection and limiting blast radius. The root cause here is the gateway's own request parsing and permission model, so they do not replace upgrading. Check each vendor's documentation for coverage; this post did not test them.

## Scope

LiteLLM has more than 65,000 GitHub stars, and Vero cites roughly 110 million downloads a month, so many teams run it as an internal AI gateway. The five advisories need no special configuration to apply, except the MCP one (an OAuth MCP server that relies on discovery) and the spend-forgery one (a database plus a global budget). Four fixed versions exist. Four of the advisories had a two-week embargo during which the fix shipped only in images from the project's private registry.

This is not LiteLLM's first fast-moving incident this year. In April, the CVE-2026-42208 SQL injection was exploited within about 36 hours of becoming public, and in October a compromised release pipeline pushed a malicious version to public registries. If your gateway is reachable from the internet, assume someone is scanning it. It holds more than one key; it holds the organization's credentials to every model provider.

## Takeaway

I used to think of an AI gateway as plumbing. It is actually the most concentrated credential vault in the organization, and it fails completely when an early check and the later handler read the same request differently. The defense is not another prompt guard. Treat the gateway as a privileged system: isolate the admin plane, minimize its credentials, and keep its version current.

## References

- [Critical LiteLLM Proxy Flaws Enable Admin Takeover and AI Provider API Key Theft — The Hacker News](https://thehackernews.com/2026/12/critical-litellm-proxy-flaws-enable.html)
- [GHSA-6g5v-v6mm-qqfv: Mixed-case form Content-Type header lets any virtual key bypass request body checks — BerriAI/litellm](https://github.com/BerriAI/litellm/security/advisories/GHSA-6g5v-v6mm-qqfv)
- [Taking over LiteLLM to compromise an organization's whole AI fleet — Vero Security](https://www.vero.security/blog/litellm-api-key-to-rce-on-every-coding-agent)
- [CVE-2026-42271: MCP Definitions Written to Carry the Proxy's Keys Out — Kinryū Labs](https://kinryu.sh/tr/reports/litellm-mcp-stdio-credential-exfiltration)
- [LiteLLM CVE-2026-42208 SQL injection — The Hacker News](https://thehackernews.com/2026/04/litellm-cve-2026-42208-sql-injection.html)
- [LiteLLM compromised in supply chain attack — The Hacker News](https://thehackernews.com/2026/10/litellm-compromised-in-supply-chain.html)
- [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/)
