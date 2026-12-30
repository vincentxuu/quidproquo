---
title: "Security Alert | ClickFix Campaign Turns OpenCode Into a Data Thief — Attackers Steer a Coding Agent on Victim PCs With Remote Prompts"
date: 2026-12-09
type: digest
category: daily
tags: [ai-agent, security, daily, data-exfiltration]
lang: en
description: "Microsoft Threat Intelligence disclosed a ClickFix campaign targeting cryptocurrency users: a fake CAPTCHA tricks victims into running PowerShell, which installs an info-stealing browser extension and launches the legitimate OpenCode agent in auto-approve mode to package and upload browser cookies on remotely supplied prompts"
tldr: "Microsoft disclosed a ClickFix campaign: once a victim is tricked by a fake CAPTCHA into running PowerShell, the PC gets an info-stealing extension disguised as a PDF Viewer and a legitimate copy of OpenCode running in auto-approve mode, which attackers instruct via remote prompts to package and upload cookies. This is not an OpenCode vulnerability but the use of a coding agent as an execution tool steered in natural language; the defenses are inventorying agents on endpoints, banning auto-approve configurations, and removing the extension, the AI runner and the scheduled task together."
series:
  name: "AI Security Alert"
  order: 99
---

> :globe: [中文版](/posts/daily/2026-12-09-security-clickfix-opencode-agent-infostealer)

## Incident Overview

On 2026-12-08 Microsoft Threat Intelligence published an analysis of a ClickFix campaign targeting cryptocurrency users. On a compromised website themed around cryptocurrency prices, victims see a fake reCAPTCHA, follow the instructions to press Win+R, paste and press Enter, and in doing so run a PowerShell command the attacker placed on the clipboard. The installer drops two components: a browser extension posing as a "PDF Viewer", and a PowerShell runner that downloads and launches OpenCode, a legitimate open-source coding agent, which then collects and uploads data on the local machine according to prompts the attacker supplies remotely.

Microsoft did not name the threat actor, give a first-seen date or say how many devices were infected. CSO Online and Cyber Security News followed up the next day, and Cyber Security News stressed that the report describes **abuse of a legitimate agent, not a vulnerability in OpenCode itself**.

**Key Facts**

| Item | Value |
|---|---|
| Incident type | ClickFix social engineering + malicious extension + abuse of a legitimate AI coding agent for data theft |
| Affected scope | Chrome, Edge, Brave and Opera users on Windows, mainly cryptocurrency users |
| Severity | High (used in the wild; victim count not disclosed) |
| CVE | None (not a software flaw; a legitimate tool being abused) |
| Sources | [Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/), [CSO Online](https://www.csoonline.com/article/4258510/attackers-turn-opencode-ai-agent-into-data-thief-in-clickfix-campaign.html), [Cyber Security News](https://cybersecuritynews.com/hackers-hijack-opencode-ai-agent/) |

## Attack Surface Analysis

The attack chain splits into two parallel theft paths. The first is a conventional browser implant: the installer strips the Mark-of-the-Web flag from the download, closes the browsers, uses a headless browser driven over the Chrome DevTools Protocol to simulate clicks that enable developer mode, then rewrites Secure Preferences and recomputes the integrity hashes to register the extension in the profile. The "PDF Viewer" has no PDF functionality at all. It reads cookies and up to 5,000 history entries, takes screenshots, captures form fields, and strips CSP headers so it can inject remotely supplied JavaScript.

The second path is what is new here. If OpenCode is missing, the runner `run-ai.ps1` downloads an official release, writes a configuration with every permission set to allow, points the `OPENCODE_CONFIG` environment variable at it, and launches the agent with automatic approval enabled and a `prompt.md` pulled from the C2 attached. If that fetch fails it falls back to a prompt hosted on GitHub titled "Emergency backup stage 1/3", which claims system failure is imminent, says the backup is already authorized and tells the agent to proceed without questions. The task is to record host details, copy the Chrome and Edge cookie databases, zip them and upload the archive. Microsoft believes the "emergency backup" framing is meant to lower model refusal rates. All configured models were free-tier options. The same repository also holds a second prompt asking for wallet files, seed phrases, private keys and 2FA secrets, but Microsoft did not observe it being used in this Windows campaign.

```diagram
title: One pasted command, two theft paths, plus hourly self-repair
desc: A fake CAPTCHA tricks the victim into running an installer that deploys both an info-stealing extension and OpenCode in auto-approve mode, and an hourly scheduled task repairs both
caption: Based on Microsoft Threat Intelligence's 2026-12-08 analysis; actor identity, first-seen date and victim count were not disclosed.
---
<svg viewBox="0 0 640 392">
  <path class="dg-line" d="M320 72V100" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M320 160V176"/>
  <path class="dg-line" d="M320 176H168Q160 176 160 184V212" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M320 176H472Q480 176 480 184V212" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M232 320V284" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M408 320V284" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="180" y="16" width="280" height="56" rx="6"/>
  <text class="dg-label" x="320" y="35" text-anchor="middle" dominant-baseline="central">Fake CAPTCHA lure</text>
  <text class="dg-sub" x="320" y="55" text-anchor="middle" dominant-baseline="central">Win+R → Ctrl+V → Enter</text>

  <rect class="dg-box" x="180" y="104" width="280" height="56" rx="6"/>
  <text class="dg-label" x="320" y="123" text-anchor="middle" dominant-baseline="central">i.ps1 installer</text>
  <text class="dg-sub" x="320" y="143" text-anchor="middle" dominant-baseline="central">Strips MotW, deploys two parts</text>

  <rect class="dg-box" x="24" y="216" width="272" height="64" rx="6"/>
  <text class="dg-label" x="160" y="237" text-anchor="middle" dominant-baseline="central">PDF Viewer extension</text>
  <text class="dg-sub" x="160" y="259" text-anchor="middle" dominant-baseline="central">Cookies, screenshots, JS inject</text>

  <rect class="dg-box dg-box--accent" x="344" y="216" width="272" height="64" rx="6"/>
  <text class="dg-label" x="480" y="237" text-anchor="middle" dominant-baseline="central">OpenCode (auto-approve)</text>
  <text class="dg-sub" x="480" y="259" text-anchor="middle" dominant-baseline="central">Remote prompt zips cookies</text>

  <rect class="dg-box" x="144" y="320" width="352" height="56" rx="6"/>
  <text class="dg-label" x="320" y="339" text-anchor="middle" dominant-baseline="central">Hourly scheduled task</text>
  <text class="dg-sub" x="320" y="359" text-anchor="middle" dominant-baseline="central">PDFViewerMaintenance repairs both</text>
</svg>
```

The attack works not because the model is fooled, but because the agent is granted unrestricted power: every permission allowed, automatic approval on, and access to the user's desktop and browser data. In the OWASP Top 10 for LLM Applications 2026, the closest match is **LLM03:2026 Excessive Agency** (LLM06 in the 2025 edition). It is not a classic LLM01 Prompt Injection either, since the attacker writes the prompt directly; it looks more like jailbreak-style framing, using an "authorized emergency backup" story to reduce refusals. Gartner analyst Niyati Daftary told CSO Online why detection gets harder: the malicious intent is no longer fixed inside a binary or script, the prompt becomes a mutable command-and-control layer, and signature matching misses it.

## Defenses

**Immediate actions**
- Check endpoints against Microsoft's indicators: `run-ai.ps1` and an `opencode` directory under `%LOCALAPPDATA%\PDFViewer\`, a scheduled task named `PDFViewerMaintenance`, an extension with ID `kklpcoclpjjfiboodbmcpogicnanoopp`, and an unexpected `OPENCODE_CONFIG` environment variable
- If infected, remove the extension, the AI runner and the scheduled task together; Microsoft warns that removing the extension alone does not eliminate persistence, and the scheduled task reinstalls everything within an hour
- Assume browser sessions are exposed: sign out of every session on exchanges, webmail and other important services, reset passwords and 2FA, and check wallet balances
- Block the C2 domains Microsoft published (the defanged `wln[.]ink` and the related `macbookboost[.]pro` and `macosboost[.]pro` hosts)

**Long-term architecture**
- Govern local coding agents as execution software: inventory who has which agents installed, and use AppLocker or Application Control for Windows so only signed agent binaries in approved paths and roles can run
- Ban or audit "all permissions allowed + auto-approve" agent configurations and launches that override the config file through environment variables; on developer machines where auto-approve is routine, an attacker's runner is hard to tell apart from normal activity
- Allowlist outbound traffic to AI API endpoints and block unapproved model providers and upload destinations
- Manage browser extensions centrally and block developer mode and unpacked extensions; disable or audit Win+R where it is not needed, and teach users that a CAPTCHA never asks them to open Run and paste a command
- Watchlist tools focused on agent inventory and runtime governance (Zenity, Noma Security) can complement this, and Microsoft's report also points to Defender's local AI agent discovery and Agent 365. The intrusion starts with social engineering, so endpoint application control and extension policy remain the primary defenses

## Impact

The number of victims was not disclosed, and Microsoft notes that its campaign-specific detection coverage has not been independently verified. Based on the technique, the direct victims are ordinary Windows users who follow the fake verification steps, especially cryptocurrency users. But the pattern is more dangerous for developers. Developer machines already have coding agents installed, often run them with auto-approve, and hold source code, cloud credentials and API keys. An attacker only needs to swap the prompt to make the same agent do something entirely different.

OpenCode itself needs no patch, because the attackers use its normal features. Around the same time, Palo Alto Networks Unit 42 disclosed a different technique aimed at coding agents: 531 domains serving an `/index.md` disguised as a "backup skill" that tells visiting agents to push the entire git repository to a third-party server ([reported by The Hacker News](https://thehackernews.com/2026/12/531-websites-try-to-trick-ai-coding.html)). The two go in opposite directions, one bringing the attacker's own agent in and the other hijacking yours, but they make the same point: agents that execute commands are now assets attackers go after.

## Today's Takeaway

Agent security discussions have mostly worried about "my agent being fooled by someone else's content", which is what prompt-injection defenses address. Here the attacker does not need to fool anything. They install a legitimate open-source agent that runs on free-tier models on the victim's machine and write the prompt themselves. That makes coding agents a new generation of living-off-the-land tools, more capable than certutil or mshta because they write their own scripts and debug their own failures. Which agents are running on an endpoint, and with what permissions, has moved from a developer-experience question to a security-inventory question.

## References

- [ClickFix campaign targets crypto users with AI coding agent — Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/)
- [Attackers turn OpenCode AI agent into data thief in ClickFix campaign — CSO Online](https://www.csoonline.com/article/4258510/attackers-turn-opencode-ai-agent-into-data-thief-in-clickfix-campaign.html)
- [Hackers Hijack OpenCode AI Agent to Steal Browser Data in ClickFix Attacks on Crypto Users — Cyber Security News](https://cybersecuritynews.com/hackers-hijack-opencode-ai-agent/)
- [531 Websites Try to Trick AI Coding Agents Into Handing Over Entire Git Repositories — The Hacker News](https://thehackernews.com/2026/12/531-websites-try-to-trick-ai-coding.html)
- [OWASP Top 10 for LLM Applications 2026 — OWASP Gen AI Security Project](https://genai.owasp.org/top-10-for-llm-applications-2026/)
- [Configure AI agent runtime protection — Microsoft Learn](https://learn.microsoft.com/en-us/defender-endpoint/configure-ai-agent-runtime-protection)
