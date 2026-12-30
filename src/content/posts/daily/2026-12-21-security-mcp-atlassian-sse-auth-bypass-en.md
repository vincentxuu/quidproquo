---
title: "Security Alert | mcp-atlassian CVE-2026-152979: The Auth Check Is Skipped Entirely Under SSE (CVSS 10)"
date: 2026-12-21
category: daily
type: digest
tags: [ai-agent, security, daily, mcp, privilege-escalation]
lang: en
description: "In mcp-atlassian, the open-source MCP server for Jira and Confluence, anyone who can reach an SSE server with the global credential fallback enabled can call its tools with the operator's Atlassian credentials; 17 CVEs were published in one batch, so upgrade to the latest 0.24.10"
tldr: "mcp-atlassian 0.22.0 through 0.23.0 never checks authentication on /sse and /messages under the SSE transport (CVE-2026-152979, CVSS 10); with ALLOW_GLOBAL_CRED_FALLBACK on, unauthenticated callers can read and write Jira and Confluence with the operator's permissions. Seventeen CVEs landed together: upgrade to 0.24.10, keep the port off untrusted networks, and rotate Atlassian tokens."
series:
  name: "AI Security Alert"
  order: 180
---

> :globe: [中文版](/posts/daily/2026-12-21-security-mcp-atlassian-sse-auth-bypass)

## Incident Overview

`mcp-atlassian` (sooperset/mcp-atlassian) is an open-source MCP server that lets AI agents work with Jira and Confluence. On December 15–16, GitHub's advisory database listed 17 CVEs for it at once. The most severe is CVE-2026-152979 (CVSS 10): in versions 0.22.0 through 0.23.0 running the SSE transport, the middleware that checks authentication lets both SSE paths (`/sse` and `/messages`) through without checking anything.

There is a precondition: the operator must have set `ALLOW_GLOBAL_CRED_FALLBACK=true`. That option makes unauthenticated requests fall back to the Atlassian account stored in the server's environment variables, and the documentation marks it for single-user deployments only. The project advisory notes that under SSE the credential headers of legitimate clients are also dropped by the middleware, so operators who want SSE to work often end up enabling it. Together, anyone who can reach the port can read, create and delete Jira issues and Confluence pages with the operator's permissions, without logging in. With the fallback off (the default), the advisory says the result is only an error and information disclosure.

**Basic facts**

| Item | Value |
|---|---|
| Incident type | Authentication bypass (CWE-288, alternate path) → MCP tools run with the operator's identity |
| Scope | mcp-atlassian 0.22.0–0.23.0 + `--transport sse` + `ALLOW_GLOBAL_CRED_FALLBACK=true`; other CVEs in the batch cover wider version ranges |
| Severity | Critical (CVSS 10, conditional); also CVE-2026-152952 (9.6) |
| CVE | CVE-2026-152979 (17 in the batch, see below) |
| Sources | [Project advisory GHSA-5j8j-256g-vvp5](https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-5j8j-256g-vvp5), [GitHub Advisory Database](https://github.com/advisories/GHSA-3p95-mgrw-c735), [AI Security Times](https://aisecuritytimes.com/ai/mcp-atlassian-cve-2026-152979-unauthenticated-tool-execution), [VulnRun](https://vulnrun.com/reports/mcp-atlassian-cve-2026-152979-sse-auth-bypass-ssrf) |

**Timeline, and where sources disagree**

| Date | Event |
|---|---|
| Aug 19 | Project advisory published (per AI Security Times; VulnRun says public disclosure was Dec 16) |
| Dec 15 | VulnCheck assigned the CVE ID |
| Dec 15–16 | GitHub database listed 17 mcp-atlassian CVEs (2 Critical, 15 High) |

**Cross-check status**: the root cause and impact of the bypass agree across the project advisory, the GitHub database and AI Security Times. The fixed version is where they differ: AI Security Times says CVE-2026-152979 was fixed in 0.23.1, while VulnRun says the 0.23.1 fix was incomplete (CVE-2026-152951) and only 0.24.1 closed it. This article therefore recommends going straight to the latest release rather than stopping at 0.23.1. VulnRun and AI Security Times both report no observed exploitation, but the project advisory includes reproduction steps, so assume the details are public.

## Attack Surface Analysis

The root cause is a path that should be guarded but does not match. Per the project advisory, when `UserTokenMiddleware` decides whether to check authentication, it compares the request path against `/mcp`, the streamable-HTTP path. The real SSE paths are `/sse` and `/messages/`, which never match, so every SSE request is classified as "no auth needed", and the `Authorization` headers that legitimate clients send are discarded. The request goes straight to the FastMCP SSE app; the tool handler finds no user credentials and, when the fallback is on, uses the server's own Atlassian credentials to call Jira and Confluence.

This turns the MCP server into a proxy that forwards the operator's credentials for the attacker: the attacker decides the request content, but it leaves carrying the operator's identity. The advisory's reproduction shows that, against a fake upstream, what arrives is the attacker's query plus the operator's credential header. The advisory also notes that the attachment-upload tool can read files in the container's working directory, and that the default binding is `0.0.0.0` with the Docker image and Helm chart exposing port 8000, so real-world exposure is not small. This article does not include request content that could be used directly.

Other CVEs in the batch include path injection and SSRF (CVE-2026-152952, 9.6), filter bypasses, credential leaks on redirects, DNS rebinding and denial of service. VulnRun points out that one class is splicing identifiers supplied by an LLM or tool straight into REST URLs, a mistake agent tooling repeats easily.

Mapped to the OWASP Top 10 for LLM Applications 2025: **LLM06 Excessive Agency** (a tool holds high-privilege credentials but does not authorize the caller), plus a classic **Broken Authentication** problem; the main cause here is the MCP server's own access control, not prompt injection.

## Defense

**Immediate actions**
- Check whether you run mcp-atlassian: confirm the version, the transport (`--transport sse` or `TRANSPORT=sse`) and whether `ALLOW_GLOBAL_CRED_FALLBACK=true` is set
- Upgrade to the latest 0.24.10 (AI Security Times says 0.24.7 fixes all 17 CVEs; 0.24.8 and 0.24.9 carry further security fixes)
- If the server was reachable while on an affected version, rotate the Jira and Confluence API tokens and check audit logs for unauthenticated requests to `/sse` and `/messages`
- If you cannot upgrade yet: turn off `ALLOW_GLOBAL_CRED_FALLBACK`, switch to the streamable-HTTP transport (the advisory confirms it is not affected by CVE-2026-152979), and block outside connections with a firewall

**Long-term architecture**
- Bind MCP servers to `127.0.0.1` by default; when they must be exposed, put them behind an authenticating reverse proxy or gateway rather than relying on the server's own middleware as the only door
- When writing ASGI or MCP authentication yourself, default to deny: every route except an explicit health-check list must authenticate, and matching must use the path the framework actually dispatches on
- Replace the shared Atlassian account with a least-privilege service account, or per-user OAuth, and avoid a global credential fallback
- On tooling, the watchlist's Zenity, Noma Security and Straiker offer agent and MCP governance and runtime monitoring, and Snyk's (formerly Invariant Labs) Agent Scan can check MCP configuration; we did not test whether any of them detect this flaw

## Scope of Impact

Affected are teams that self-host mcp-atlassian with the SSE transport and the global credential fallback enabled. There are no public download or deployment counts, but this is a common Atlassian MCP server and the default Docker and Helm settings expose the port, so do not assume nobody will scan for it. Deployments on streamable HTTP, or with the fallback off, face far lower risk from this CVE, though other CVEs in the batch may still apply, so upgrade anyway.

For your agent systems: whenever a shared credential lives inside an MCP server, that server's access control is the access control of the credential. Inventory your MCP servers for which hold shared credentials and which bind to `0.0.0.0`.

## Takeaway

I used to think about MCP security mostly as what happens after the LLM is injected. The gap this time: many incidents never reach the LLM, because the tool server's own network authentication breaks first. And "CVSS 10" hides a condition, namely SSE transport plus the fallback credential together; risk assessment depends on which options you actually enabled, not on the score alone.

## References

- [Unauthenticated tool execution as operator via --transport sse (sooperset/mcp-atlassian project advisory)](https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-5j8j-256g-vvp5)
- [CVE-2026-152979 - GitHub Advisory Database (GHSA-3p95-mgrw-c735)](https://github.com/advisories/GHSA-3p95-mgrw-c735)
- [CVE Record: CVE-2026-152979 (CVE.org)](https://www.cve.org/CVERecord?id=CVE-2026-152979)
- [mcp-atlassian vulnerability CVE-2026-152979 (CVSS 10) (AI Security Times, 2026-12-16)](https://aisecuritytimes.com/ai/mcp-atlassian-cve-2026-152979-unauthenticated-tool-execution)
- [mcp-atlassian CVE-2026-152979 (10.0) & SSRF RCA (VulnRun, 2026-12-16)](https://vulnrun.com/reports/mcp-atlassian-cve-2026-152979-sse-auth-bypass-ssrf)
- [OWASP Top 10 for LLM Applications 2025](https://genai.owasp.org/llm-top-10/)
