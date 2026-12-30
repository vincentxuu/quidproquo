---
title: "Security Alert | Kong Konnect MCP Server User-Agent Injection (CVE-2026-13341): One HTTP Header Could Make an AI Coding Assistant Leak Gateway Credentials"
date: 2026-12-14
category: daily
type: digest
tags: [ai-agent, security, daily, prompt-injection, data-exfiltration]
lang: en
description: "On December 9, Noma Labs detailed an indirect prompt injection flaw in Kong's Konnect MCP server: instructions hidden in a User-Agent header reach the AI assistant when a developer queries analytics, and credentials can leave through a Markdown image link"
tldr: "Before 1.0.0, Kong's mcp-konnect passed unsanitized analytics to AI assistants, so an unauthenticated attacker could plant instructions in a User-Agent header and have the assistant leak gateway credentials through an image link (CVSS 7.4 High). The fix shipped in May with 1.0.0 but the project is archived; upgrade or move to Kong's hosted server, and restrict agent egress."
series:
  name: "AI Security Alert"
  order: 103
---

> :globe: [中文版](/posts/daily/2026-12-14-security-kong-mcp-konnect-log-injection)

## Incident Overview

On December 9, 2026, Noma Labs, the research arm of Noma Security, published the first installment of its LogLurking series on an indirect prompt injection flaw in Kong's open-source Konnect MCP server (`mcp-konnect`), tracked as CVE-2026-13341. The attacker needs no login: they send requests to an internet-facing Kong gateway with instructions written for an AI in the User-Agent header, and Konnect records them in analytics. Later, a developer asks an assistant such as Cursor or Claude Code about recent traffic, the MCP server returns the analytics unchanged, and the assistant may treat the planted text as instructions.

A timing note: Kong's advisory and the fix (1.0.0) date from May, and the CVE was published July 3. December 9 is when the research details and press coverage appeared, not when the flaw was found. Severity is CVSS 3.1 7.4 (High), with a confidentiality impact only; it is not remote code execution.

**Basics**

| Item | Value |
|---|---|
| Type | Stored indirect prompt injection plus data exfiltration |
| Scope | `mcp-konnect` (Kong Konnect MCP server) before 1.0.0; data leaks only if the MCP client renders remote content or makes outbound requests from model output |
| Severity | High (CVSS 3.1: 7.4, `AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:N/A:N`) |
| CVE | CVE-2026-13341 |
| Sources | [Kong GitHub advisory](https://github.com/Kong/mcp-konnect/security/advisories/GHSA-7767-3m3w-2p44), [CVE record](https://www.cve.org/CVERecord?id=CVE-2026-13341), [Infosecurity Magazine on Noma's research](https://www.infosecurity-magazine.com/news/kong-mcp-flaw-ai-coding-secrets/) |

**Cross-check status**: the CVE and advisory are official vendor/CNA records, and Infosecurity Magazine's account of Noma's research agrees with them. Details below (the Markdown image-link exfiltration, one poisoned request hidden among ten legitimate ones, about 74,000 internet-facing Kong deployments) come only from Noma's research via that report; I did not open Noma's own post, so they are labeled as Noma's claims. The advisory names no AI tool, so Cursor, Claude Code or Windsurf themselves are not shown to be vulnerable.

## Attack Surface Analysis

The path has four steps. The attacker sends ordinary requests to the public gateway with AI-directed text in User-Agent, and Konnect logs it normally. A developer later calls an analytics tool through their assistant, and the MCP server returns the records as tool output. The model reads the text as part of the conversation, fetches a credential from another tool on the same server (for example plugin configuration) and places it in a Markdown image link. When the response renders, the client requests that URL from the attacker's server and the credential leaves in the address. Noma says the poisoned entries persist in analytics, so a second developer querying the same period triggers it again, and that each malicious request was mixed with 10 legitimate-looking ones that nothing detected.

There are two root causes. The direct one: the server put an untrusted field (User-Agent, which any internet user controls) straight into model context. The advisory's fix list confirms it: fields are neutralized, control plane and group identifiers are validated as UUIDs, path segments and query values are encoded, and raw plugin config is off by default. The deeper one: LLMs cannot separate data from instructions. Noma tested several models and found some blocked the theft and others did not, with behavior changing between model updates, so the model cannot be the defense.

Against the OWASP Top 10 for LLM Applications 2025, this is mainly **LLM01 Prompt Injection** (indirect), with the leak under **LLM02 Sensitive Information Disclosure** and tool output acting as commands touching **LLM06 Excessive Agency**. The advisory also records a related flaw: path manipulation in control plane and group identifiers could make the server call unintended Konnect API endpoints with the user's token.

## Defense

**Immediate actions**
- Check whether you used `mcp-konnect`: upgrade anything below 1.0.0. The project was archived in August and Kong points users to its hosted Konnect MCP server
- If you cannot upgrade, follow the advisory's workarounds: do not run analytics tools against gateways that take untrusted public traffic, and do not enable raw plugin config output
- If you queried a possibly poisoned period and your client auto-renders remote images or links, rotate plugin credentials and API keys on the gateway
- Turn off automatic loading of remote images and links in your AI assistant where the client allows it

**Long-term architecture**
- Control egress for agents and MCP clients so tool output cannot trigger outbound requests on its own; require user approval for external fetches. The advisory says proper sandboxing materially reduces the severity
- When building MCP servers, treat every field a third party can write (logs, tickets, comments, email) as untrusted: neutralize before returning and mark the data/instruction boundary
- Do not let one server both read untrusted data and return secret configuration; put high-sensitivity tools behind explicit opt-in, as Kong's fix now requires both a tool and a server-policy opt-in for raw plugin config
- Scan MCP tool descriptions and responses before rollout: Agent Scan from Snyk (formerly Invariant Labs) fits here; Noma Security (the source of this research), Zenity and Lakera from our watchlist offer runtime agent protection and governance, none tested for this article

## Scope of Impact

Noma counted about 74,000 internet-facing Kong deployments through Shodan, but that is the number of gateways that could be sent requests, not victims. It reported no exploitation in the wild, and there is no evidence of credentials actually leaking. Real exposure needs all three: `mcp-konnect` below 1.0.0, analytics queried on a gateway that receives public traffic, and a client that makes outbound requests from model output.

The fix has been out since May, so the remaining risk is mostly users who have not upgraded or missed that the project is archived. Noma says it found the same weakness in other products and that this is part one of a series, so more disclosures may follow. For your agent systems: any MCP tool that returns text someone else wrote should be assumed able to give the model orders.

## Takeaway

I used to picture prompt injection as a user pasting in a malicious web page. The gap this time is that the attacker never has to touch the developer: write into any field your system logs (User-Agent is the cheapest), then wait for an AI to read the logs for you later. The defense belongs at the MCP output and the agent's egress, not in hoping the model can tell the difference.

## References

- [Stored Prompt Injection and Credential Exposure via Untrusted Analytics Data in Kong Konnect MCP (Kong, GHSA-7767-3m3w-2p44)](https://github.com/Kong/mcp-konnect/security/advisories/GHSA-7767-3m3w-2p44)
- [CVE Record: CVE-2026-13341 (CVE.org)](https://www.cve.org/CVERecord?id=CVE-2026-13341)
- [Kong MCP Flaw Let Attackers Steal Secrets via AI Coding Tools (Infosecurity Magazine, 2026-12-09)](https://www.infosecurity-magazine.com/news/kong-mcp-flaw-ai-coding-secrets/)
- [CVE-2026-13341 (Rapid7 Vulnerability Database)](https://www.rapid7.com/db/vulnerabilities/cve-2026-13341/)
- [A User-Agent header that talks to your AI (DEV Community, 2026-12-13)](https://dev.to/kanukkr/a-user-agent-header-that-talks-to-your-ai-what-the-kong-mcp-flaw-cve-2026-13341-teaches-everyone-5aba)
- [Snyk acquires Invariant Labs (Snyk)](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
