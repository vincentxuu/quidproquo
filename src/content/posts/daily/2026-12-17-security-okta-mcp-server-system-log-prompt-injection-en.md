---
title: "Security Alert | Okta MCP Server CVE-2026-135413: A User-Agent in the System Log Becomes an Instruction to the LLM"
date: 2026-12-17
category: daily
type: digest
tags: [ai-agent, security, daily, mcp, prompt-injection]
lang: en
description: "In Okta's open-source MCP server up to 1.1.8, text in System Log fields such as User-Agent can be treated as instructions when an admin has an LLM query the log, and state-changing tools can run without confirmation on clients that lack elicitation; fixed in 1.1.9"
tldr: "Okta's open-source MCP server up to 1.1.8 (CVE-2026-135413, CVSS 5.9) hands System Log field text to the LLM unmarked, and clients without elicitation skip confirmation, so injected instructions can change Okta settings within the server's OAuth scopes. Upgrade to 1.1.9, confirm your client supports elicitation, and shrink the server's OAuth scopes."
series:
  name: "AI Security Alert"
  order: 106
---

> :globe: [中文版](/posts/daily/2026-12-17-security-okta-mcp-server-system-log-prompt-injection)

## Incident Overview

On December 15, 2026, Okta disclosed CVE-2026-135413 in `okta-mcp-server`, its open-source, self-hosted MCP server that lets an LLM call Okta admin APIs in natural language. There are two layers. First, fields in the System Log (the CVE record names the User-Agent header as an example) are passed to the connected LLM without content boundaries, so when an admin asks the LLM to query logs, text hidden in a field may be treated as instructions. Second, before 1.1.9, state-modifying tools relied on a default confirmation mechanism; if the MCP client did not support protocol-level elicitation, those tools could run without explicit confirmation.

Together, injected text can trigger system actions within the OAuth scopes and permissions the server is configured with. The severity is medium (CNA score 5.9 in the CVE record; VulDB's meta score is 5.1). We found no public exploit and no reports of exploitation; Okta fixed it in 1.1.9.

**Basics**

| Item | Value |
|---|---|
| Type | Indirect prompt injection (CWE-1427, improper neutralization of input used for LLM prompting) plus missing confirmation |
| Scope | `okta-mcp-server` up to 1.1.8 (VulDB lists 1.1.0 to 1.1.8); 1.1.9 and later are not affected |
| Severity | Medium (CNA CVSS 5.9; VulDB 5.1) |
| CVE | CVE-2026-135413 |
| Sources | [CVE.org record](https://www.cve.org/CVERecord?id=CVE-2026-135413), [VulDB](https://vuldb.com/vuln/458760), [okta/okta-mcp-server releases](https://github.com/okta/okta-mcp-server/releases) |

**Timeline**

| Date | Event |
|---|---|
| Nov 23 | CVE ID reserved (per VulDB) |
| Dec 15 | Advisory and CVE record published, 1.1.9 available; credited finder Eli Ainhorn |

**Cross-check status**: The description and fixed version agree between the CVE record (published by Okta as CNA) and VulDB. The GitHub releases page confirms 1.1.9 exists, but its notes list dependency updates and other fixes and do not call out this vulnerability. Okta's own advisory page returned 404 when we queried it, so "no known exploitation" rests only on VulDB's "No exploit is available"; we saw no independent telemetry.

## Attack Surface

The path is short. The Okta System Log records authentication and admin events, including strings sent by clients, such as the User-Agent. Those strings are not written by Okta admins; whoever initiates the event can influence them. When an admin asks an AI assistant to "check recent failed logins", the MCP server puts the query result into the LLM's context wholesale. The model cannot tell data from instructions, so a field written like an instruction may be followed. How an attacker gets a string into the log is something we only saw illustrated by the User-Agent example in the CVE text. Ordinary sign-in attempts carry a User-Agent, so it is reasonable to infer that no Okta account is needed first, but that is our inference, not something we found in an official statement.

The second layer is what lets the instruction take effect. MCP elicitation lets a server ask the client to get explicit human consent before a dangerous operation. Okta's design uses elicitation when available and otherwise falls back to a "default confirmation mechanism", and before 1.1.9 that fallback let state-changing tools run directly. The prompt the human expected simply does not exist on some clients. What an injected instruction can reach then depends on the server's OAuth scopes: the wider the scopes, the more it can touch.

Against the OWASP Top 10 for LLM Applications 2025 this maps to **LLM01 Prompt Injection** (indirect, instructions arriving in tool-returned data) plus **LLM06 Excessive Agency** (a high-privilege tool without human confirmation). The CWE-1427 label is exactly this class. We do not include any working strings.

## Defense

**Immediate actions**
- Upgrade `okta-mcp-server` to 1.1.9 or later and verify the version you actually run (check PyPI installs, Docker images and local clones separately; forks need the fix merged)
- Check whether your MCP client supports protocol-level elicitation. If not, even after upgrading, require per-call human approval for data-changing tools at the client level, and check how 1.1.9 handles clients without elicitation (we did not read the patch diff, so rely on Okta's own notes for details)
- Narrow the server's OAuth scopes: use read-only scopes for query use, and do not give one server both user-modification and policy-modification rights
- Review the System Log for unusually long, instruction-like User-Agent values or other fields, and compare against write calls made by the MCP server in the same window

**Long-term architecture**
- Split "read logs" and "change settings" into separate servers or permission sets, so the one handling untrusted data has no write ability
- For any MCP tool that brings external data into context, add explicit data delimiters and length and character filtering on output, and configure the client to re-confirm write tools after untrusted content has been read
- Write every admin MCP write to an audit log and alert on it
- On tooling, Zenity, Lakera, Noma Security and Straiker on our watchlist do agent governance and runtime protection, and Snyk (formerly Invariant Labs) Agent Scan checks MCP and agent configuration; we did not test any of them against this flaw

## Impact

Only Okta admin teams that self-host and use this open-source MCP server are affected; Okta's hosted service is outside this advisory. There is no public user count. Severity is medium mainly because an admin must actually use an LLM to query logs containing the malicious string (VulDB also notes user interaction and a higher authentication level). But the score understates one thing: when it works, the action happens with Okta admin privileges, and identity-system changes usually have a larger blast radius than the score suggests.

For your agent systems: any LLM that reads logs, tickets, or email, meaning data others can write, while holding write-capable tools has the same structure. The question to ask is "can anyone outside influence what this tool returns", not "has this tool been poisoned".

## Takeaway

I used to picture indirect prompt injection in MCP as "a web page or document with planted content". The gap here: even your own audit log is untrusted input, because log fields often record outside-supplied strings verbatim, and a human-confirmation mechanism like elicitation depends on whether the client supports it, which a server cannot guarantee on its own.

## References

- [CVE Record: CVE-2026-135413 (CVE.org)](https://www.cve.org/CVERecord?id=CVE-2026-135413)
- [CVE-2026-135413 Okta okta-mcp-server code injection (VulDB)](https://vuldb.com/vuln/458760)
- [Releases · okta/okta-mcp-server (GitHub)](https://github.com/okta/okta-mcp-server/releases)
- [Okta Patches Prompt Injection Flaw in Open Source MCP Server (tl;dr daily news, 2026-12-15)](https://tldrdailynews.com/news/security/security/okta-patches-prompt-injection-flaw-in-open-source-mcp-server-jdkjkptpxu)
- [OWASP Top 10 for LLM Applications 2025](https://genai.owasp.org/llm-top-10/)
- [Snyk acquires Invariant Labs (Snyk)](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
