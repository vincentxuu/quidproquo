---
title: "Security Alert | ByteDance UI-TARS MCP Servers Allow Unauthenticated Command Execution (CVSS 10.0), Exploited and Still Unpatched on npm"
date: 2026-12-30
category: daily
type: digest
tags: [ai-agent, security, daily, privilege-escalation, supply-chain]
lang: en
description: "The MCP servers bundled with UI-TARS-desktop listen on every network interface in HTTP mode with no authentication, so anyone who can reach the port can call run_command. VulnCheck lists CVE-2026-81735 as exploited; the fix reached GitHub but not npm, and the project is archived."
tldr: "The MCP servers shipped with ByteDance UI-TARS (mcp-http-server, @agent-infra/mcp-server-commands and mcp-server-filesystem) bind to all interfaces without authentication in HTTP mode. CVE-2026-81735 (CVSS 10.0) is on VulnCheck's exploited list; the fix was merged on GitHub but never published to npm, and the project is archived. Switch to stdio, bind to 127.0.0.1 explicitly, and check for exposed instances."
series:
  name: "AI Security Alert"
  order: 185
---

> :globe: [中文版](/posts/daily/2026-12-30-security-ui-tars-mcp-unauth-rce)

## Overview

Pluto Security reported a maximum-severity flaw in the MCP servers bundled with ByteDance's open-source AI agent UI-TARS-desktop. In HTTP mode the servers listen on every network interface and require no authentication. Because an MCP server exposes tools such as `run_command`, anyone who can reach the port can run commands as the user who started it. The flaw is CVE-2026-81735 (CVSS 10.0), and VulnCheck added it to its Known Exploited Vulnerabilities (KEV) list on December 26.

The fix never reached users. ByteDance merged a patch on GitHub in July but published no new npm release, and archived the project in November. According to The Hacker News, the npm packages still ship the vulnerable code, so only people who build from source get the fix.

**Basics**

| Item | Value |
|---|---|
| Type | Missing authentication (CWE-306) leading to remote command execution; plus a DNS rebinding variant |
| Affected | npm `mcp-http-server` 1.2.0–1.2.4, `@agent-infra/mcp-server-commands` and `@agent-infra/mcp-server-filesystem` 1.2.0–1.2.29 (HTTP mode) |
| Severity | Critical (CVSS 10.0) |
| CVE | CVE-2026-81735; also unpatched GHSA-h392-jwjc-v348 (CVSS 9.6, DNS rebinding) |
| Sources | [The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html), [Pluto Security](https://pluto.security/blog/cvss-10-in-bytedance/), [VulnCheck](https://www.vulncheck.com/advisories/ui-tars-desktop-agent-infra-mcp-servers-bind-every-interface-without-authentication-exposing-arbitrary-command-execution) |

## Attack surface

The path is short. Per Pluto Security, the HTTP server actually binds all interfaces although the README and help text say localhost; an authentication hook exists, but the command and filesystem servers never use it. Any client on the same network segment, the same cloud VPC, or the internet can therefore call `run_command` and reach a shell. The filesystem server has the same exposure, limited to the folders its owner allowed. Pluto's timeline says the default bind address was changed in June 2025 in a commit whose message did not mention it.

The second problem is DNS rebinding: the server does not validate `Host` or `Origin` headers, so even a localhost-only server can be reached by a malicious web page through the browser. The MCP SDK's protection is off by default and this server never enables it, so updating the SDK does not help. Pluto notes that current Chrome and Firefox block rebinding from public pages, but not from private-network pages or malicious browser extensions. No exploitation of this one is known.

Read "exploited" precisely: VulnCheck's KEV listing rests on observations from its canary network, THN says who is exploiting it and how is not public, and the advisory page itself describes no observed attacks. This maps to OWASP LLM Top 10 **LLM06 Excessive Agency** (a tool that runs a shell, with no authentication boundary) and has an element of **LLM03 Supply Chain**: the fix and the published package diverged, so "update to latest" does not protect you.

## Defense

**Immediate actions**
- Check whether you installed `mcp-http-server`, `@agent-infra/mcp-server-commands` or `@agent-infra/mcp-server-filesystem`. The GitHub fix did not change the version number, so inspect the default host line in the installed code instead of comparing versions
- Use stdio transport and remove `--port` and `--host`; with nothing listening on a socket, both issues disappear
- If HTTP is required, bind explicitly with `--host 127.0.0.1`. That closes network exposure but not DNS rebinding or malicious extensions
- If a server was ever network-reachable, look for unexpected child processes and listening sockets, and rotate credentials readable by that user (SSH keys, cloud tokens)

**Longer term**
- The project is archived and no npm fix is coming; remove it or replace it with a maintained alternative
- For custom MCP servers, validate `Host`, reject requests carrying `Origin`, and require authentication; Pluto's tests found rejecting `Origin` necessary to stop the extension scenario
- Inventory MCP servers as "services that can run commands": list every one on dev machines and CI, its listen address and its tool permissions
- Tools: Snyk's (formerly Invariant Labs) Agent Scan can scan configured MCP servers; Zenity and Noma Security (watchlist B7) help map which tools and credentials an agent can reach. They shrink exposure but cannot fix an unauthenticated shell endpoint; the real fix is not exposing it to the network

## Impact

Download figures differ by source and are not victim counts. THN cites npm downloads between August 27 and December 26 of about 11,481 for the commands server and 12,721 for the filesystem server; Pluto reports 86,603 for `mcp-http-server` over the same period. No public data shows how many instances were actually exposed. The GitHub project has about 39,600 stars and 4,100 forks.

For your systems: if anyone ran these servers in HTTP mode on a dev machine or CI runner that is not fully isolated, treat it as having been exposed. Get the fix by building from GitHub source, or replace the server.

## Takeaway

Recent alerts were mostly about agents being tricked or platforms being breached. This one is more basic: an MCP server written as a local convenience, open to the whole network by default, whose tool is a shell. A fix that lands in source but not in npm is a reminder to ask, when you read "patched", patched in which artifact you actually installed.

## References

- [The Hacker News: Hackers Exploit CVSS 10.0 ByteDance UI-TARS Flaw Still Unpatched in 3 npm Packages](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html)
- [Pluto Security: CVSS 10 in ByteDance UI-TARS MCP servers](https://pluto.security/blog/cvss-10-in-bytedance/)
- [VulnCheck Advisory: UI-TARS-desktop / agent-infra MCP servers bind every interface without authentication](https://www.vulncheck.com/advisories/ui-tars-desktop-agent-infra-mcp-servers-bind-every-interface-without-authentication-exposing-arbitrary-command-execution)
- [bytedance/UI-TARS-desktop (GitHub)](https://github.com/bytedance/UI-TARS-desktop)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
