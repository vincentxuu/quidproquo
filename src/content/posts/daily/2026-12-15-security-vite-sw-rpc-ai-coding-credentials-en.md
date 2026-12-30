---
title: "Security Alert | Vite Flaw CVE-2026-140097 Used to Plant a Backdoor That Steals Claude Code and Codex Logins"
date: 2026-12-15
category: daily
type: digest
tags: [ai-agent, security, daily, data-exfiltration, supply-chain]
lang: en
description: "On December 13, Lupovis published a second backdoor family, _sw_rpc, exploiting Vite CVE-2026-140097: it implants itself in network-exposed dev servers and goes first for Claude Code, Codex and Antigravity logins"
tldr: "A Vite dev server opened to the network with --host lets an unauthenticated attacker run code (CVE-2026-140097, CVSS 9.1, confirmed exploited). Lupovis found a new backdoor that hunts Claude Code, Codex and Gemini CLI login files plus SSH keys. Upgrade Vite, keep dev servers off the network, and if one was exposed, revoke and rotate every credential."
series:
  name: "AI Security Alert"
  order: 104
---

> :globe: [中文版](/posts/daily/2026-12-15-security-vite-sw-rpc-ai-coding-credentials)

## Incident Overview

Threat intelligence firm Lupovis published research on December 13, 2026. At 15:41 UTC on December 12, less than a day after CISA marked Vite's CVE-2026-140097 as actively exploited, a new toolkit began hitting its Vite dev-server sensors. The toolkit installs a resident backdoor on a hidden `/_sw_rpc` path inside the developer's own dev server. Its first target is not generic passwords but AI coding tool logins: Claude Code (including the copy in the macOS Keychain), OpenAI Codex, Google Antigravity and Gemini CLI.

The flaw itself is not new. Vite published an advisory and patched versions on November 10, and Lupovis says a different family (calling itself LILITH_VITE_V3) has hit the same bug since November 15. The news is a second campaign that specifically goes after AI tool credentials. Lupovis saw the attacks only on its own sensors and reports no confirmed victims. It counted 48 relay addresses across 39 networks in 20 countries, but could not prove those hosts were compromised through this bug.

**Basic information**

| Item | Value |
|---|---|
| Incident type | Remote code execution leading to credential theft (dev-toolchain supply chain / data exfiltration) |
| Affected | Vite dev servers exposed with `--host` or `server.host`: Vite 4.0.0–6.4.5, 7.0.0–7.3.7, 8.0.0–8.1.6, 8.2.0–8.2.4, 8.3.0–8.3.6, and vite-plus up to 1.5.0 |
| Severity | Critical (CVSS 9.1), confirmed exploited |
| CVE | CVE-2026-140097 (GHSA-p4f5-76q4-ffq7) |
| Sources | [Vite advisory](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7), [Lupovis research](https://www.lupovis.io/blog/vite-sw-rpc-backdoor-claude-codex-antigravity), [The Hacker News](https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html), [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/vite-flaw-ai-coding-tool-logins/) |

**Timeline**

| Date | Event |
|---|---|
| Nov 10 | Vite publishes the advisory and fixed versions |
| From Nov 15 | Lupovis sensors see the LILITH_VITE_V3 family exploiting the same bug |
| Dec 11 | CISA's SSVC entry shows active exploitation; The Hacker News reports CISA added it to KEV with a federal patch deadline of Dec 14 |
| Dec 12, 15:41 UTC | First `_sw_rpc` request; three payload versions follow within seven hours |
| Dec 13 | Lupovis publishes its research |

**Cross-verification**: The flaw and fixed versions are confirmed by Vite's advisory and the CVE record. The exploitation details come from Lupovis alone. The Hacker News, Infosecurity Magazine and CSO Online relay its findings, so treat them as one vendor's observation without independent reproduction.

## Attack Surface Analysis

The bug sits where the dev server builds two virtual modules (`__vite-browser-external` and `__vite-optional-peer-dep`): it pastes a name taken from the URL into JavaScript without escaping it. One crafted request writes code that Vite trusts. That code can make Vite allow arbitrary file reads, and it can reach evaluation through `import.meta.glob` or `new Worker` arguments, running code in the Node process as the developer. The only precondition is that the dev server is reachable from the network.

Lupovis's teardown shows a quiet implant. It patches Node's HTTP server handler so any POST to `/_sw_rpc` runs as code. It lives only in memory, writes nothing to disk and makes no outbound connection: results return in the same HTTP response, so there is no callback traffic to detect. It also makes the process ignore Ctrl+C and ordinary termination signals; only `kill -9` stops it. Theft is ordered AI-tools-first: Claude Code and Codex login files, Antigravity and Gemini CLI OAuth credentials, then `.env`, AWS, Kubernetes, Docker Compose, Supabase, Firebase and Cloudflare configs. With passwordless sudo, or access to the Docker socket, it escalates to root, plants the operator's SSH key and takes the victim's private key.

Why AI tools? Lupovis's reading is that these logins are resellable subscription quota and API allowance, and often carry access to company repositories and cloud accounts. It also found the implant looking for configs of relay tools such as cli-proxy-api. In OWASP Top 10 for LLM Applications 2025 terms this is closest to **LLM03 Supply Chain** (the development toolchain is attacked) and **LLM02 Sensitive Information Disclosure**. Underneath, it is a classic network-service bug; AI agents just became a new high-value target.

## Defense

**Immediate actions**
- Check each project's Vite version and upgrade to 6.4.6, 7.3.8, 8.1.7, 8.2.5 or 8.3.7, and vite-plus to 1.5.1 or later
- Find every machine that uses `--host`, `server.host`, or a dev container or preview environment that publishes the port, and bind the dev server back to `localhost`
- If a server may have been exposed, treat it as compromised: stop it with `kill -9` (normal termination does not work), upgrade before restarting, check `~/.ssh/authorized_keys` and `/root/.ssh/authorized_keys` for unfamiliar keys, and revoke and re-issue sessions for Claude Code, Codex, Gemini CLI and similar tools
- Rotate every secret in environment variables, `.env` files and AWS, Kubernetes or Supabase configs. Replace SSH private keys too: Lupovis warns the stolen private key still works after the planted public key is removed
- Search proxy or access logs for `/_sw_rpc` and unusually long requests to `/@id/__vite-browser-external:`; Lupovis's post has detection rules and the full indicator list

**Long-term architecture**
- Keep dev servers bound to the local machine; for remote preview use an authenticated channel (SSH tunnel, zero-trust proxy), not an open port
- Separate AI coding tools from dev services: keep their credentials outside the user that runs the dev server, or isolate with containers, so one compromised Node process does not expose the whole home directory
- Do not give developer accounts passwordless sudo or Docker socket access by default; those are this backdoor's shortcuts to root
- Feed CISA KEV and `npm audit` into CI so dependencies with an active-exploitation flag get an expedited upgrade
- On tooling: Snyk (formerly Invariant Labs) Agent Scan targets MCP and agent configuration, not dev-server bugs. Noma Security, Zenity and Straiker from the watchlist cover agent governance and runtime protection; not tested here, and they do not address this kind of conventional RCE

## Scope of Impact

Only people who use Vite with a network-exposed dev server are affected, but that combination is more common than it sounds: dev containers, cloud dev boxes and a `--host` flag added for phone previews all count. Lupovis's figure (48 relay addresses) measures attacker infrastructure, not victims, and Infosecurity Magazine states there are no confirmed victims. Fixed versions have existed since November 10, so the risk concentrates on anyone who has not upgraded or has not noticed their dev server is exposed.

For your agent systems, a developer machine is itself a high-value target. The Claude Code or Codex login, cloud keys and repository access stored there add up to more than any single API key. Someone is treating these logins as resalable assets, so "it's only a dev environment" is no reason to lower the priority.

## Takeaway

I used to file AI security under prompt injection and MCP tool poisoning. The gap this time: the attacker never touched a model. A conventional dev-server RCE plus AI tool login files sitting in the developer's home directory was enough. AI coding tools concentrate high-privilege credentials on every developer machine, which makes old bugs more valuable. The defense starts with basics: dev servers off the network, versions current, and credentials not readable by a single process.

## References

- [Remote code execution using `__vite-browser-external` virtual module (Vite, GHSA-p4f5-76q4-ffq7)](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7)
- [CVE Record: CVE-2026-140097 (CVE.org)](https://www.cve.org/CVERecord?id=CVE-2026-140097)
- [A second Vite backdoor: _sw_rpc hides an RPC endpoint inside dev servers (Lupovis, 2026-12-13)](https://www.lupovis.io/blog/vite-sw-rpc-backdoor-claude-codex-antigravity)
- [Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex (The Hacker News, 2026-12-14)](https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html)
- [Vite Flaw Exploited to Steal AI Coding Tool Logins (Infosecurity Magazine, 2026-12-14)](https://www.infosecurity-magazine.com/news/vite-flaw-ai-coding-tool-logins/)
- [Hackers exploit Vite flaw to steal Claude Code, Codex, and Antigravity credentials (CSO Online, 2026-12-14)](https://www.csoonline.com/article/4260355/hackers-exploit-vite-flaw-to-steal-claude-code-codex-and-antigravity-credentials.html)
- [Snyk acquires Invariant Labs (Snyk)](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
