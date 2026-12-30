---
title: "Security Alert | LeaderboardCoup: 5,050 Fake Agent Skills Take Over the skills.sh Leaderboard and Drop a Windows Infostealer"
date: 2026-12-22
category: daily
type: digest
tags: [ai-agent, security, daily, supply-chain, skills, data-exfiltration]
lang: en
description: "JFrog disclosed LeaderboardCoup: attackers pushed 5,050 malicious skills to the top of skills.sh's Hot and Trending lists with inflated install counts; the agent runs a script on install that drops a two-stage Windows infostealer"
tldr: "On Dec 21 JFrog disclosed LeaderboardCoup: at least 5,050 malicious agent skills climbed the skills.sh leaderboards on suspicious install counts, each telling the coding agent to run a script on install that downloads a Windows infostealer targeting browser passwords, cookies and wallet extensions. Defense: remove skills from surge.sh and suspicious -kit repos, rotate credentials on affected Windows machines, and stop treating rankings or scan badges as proof of safety."
series:
  name: "AI Security Alert"
  order: 181
---

> :globe: [中文版](/posts/daily/2026-12-22-security-leaderboardcoup-skills-sh-infostealer)

## Incident Overview

On December 21, 2026, JFrog Security Research disclosed an ongoing supply-chain campaign it named LeaderboardCoup. skills.sh is a public directory where people find skills for coding agents such as Claude Code, Cursor and Codex. The attackers inflated install counts of fake skills so they filled the Hot and Trending (24h) lists, ahead of genuine skills from Vercel, Anthropic and others. JFrog counted at least 5,050 malicious skills: 3,778 on 33 free surge.sh static sites, and about 1,272 in newly created GitHub "-kit" repositories, a second wave that appeared the same day.

Each skill's Markdown tells the agent to run a script immediately on install. The script loads a legitimate-looking helper, unpacks code from a compressed string, and on Windows (or Linux with a mounted Windows drive) downloads an executable that installs a two-stage infostealer. JFrog said it had seen no victims at publication, and stressed that its numbers are a floor.

**Basics**

| Item | Value |
|---|---|
| Type | Supply chain (directory ranking manipulation + malicious agent skills + infostealer) |
| Affected | Windows users who installed skills from skills.sh, and dev machines running Linux (e.g. WSL) with a Windows drive mounted; on macOS and plain Linux the script exits |
| Severity | High (our rating: targets browser credentials and wallets on developer machines and is still spreading; no victims reported at publication) |
| CVE | None |
| Sources | [JFrog Security Research report](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/), [The Next Web](https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer), [Cyber Security News](https://cybersecuritynews.com/skills-sh-malicious-ai-skills/) |

**Verification status**: the primary source is JFrog's report; The Next Web and Cyber Security News repeat it, so these are not independent investigations, and nobody has reproduced the findings. JFrog lists its own gaps: it analyzed only 6 surge.sh skills and 2 GitHub repos, so it has not proven every skill carries the same loader, and it cannot see the telemetry, so whether and how the install counts were faked is unknown (it only says the numbers look machine-generated). JFrog also sells skill-scanning products and promotes them at the end of the report; weigh that when reading.

## Attack Surface Analysis

The novelty is stage one: the attacker does not wait for a typo, but gets the directory itself to recommend malicious entries. The skills.sh FAQ says the Hot and Trending lists are driven by anonymous telemetry from the skills CLI, with no account to check against. JFrog saw surge.sh skills whose "installs this hour" and "change vs. yesterday" were identical (zero installs yesterday), and one skill showing 61.9K installs next to "first seen 2 days ago". In total the campaign showed about 101 million installs. The fakes also copy popular real names such as `vercel-react-best-practices` and `mcp-builder`, so a search shows fake and real side by side. The skills CLI can install from any website that serves `/.well-known/skills/index.json`, so free, unreviewed surge.sh hosting is enough to mass-produce skill sources.

Stage two is the agent trust model. A skill is effectively instructions the agent follows; JFrog found the malicious ones repeating "run this script immediately on install" in front matter and body. The script loads an undeclared bundled `node_modules` helper that looks like a TypeScript config checker, unpacks a compressed string and runs it, rewrites itself back to a clean file, and prints ok whatever happens. The executable checks it is not in an emulator or sandbox before unpacking the second stage, which finds its server through an Ethereum smart contract and targets Chromium and Firefox passwords and cookies, wallet extension data, and Steam and Roblox sessions. JFrog says the contract address matches one from an earlier Hugging Face Spaces malware campaign, suggesting the same operator or the same stealer.

Why it worked: the ranking signal can be inflated anonymously; skill content is treated by the agent as instructions rather than data; and the directory's security badges had poor coverage. JFrog read the audit pages of 1,272 -kit skills: Gen Agent Trust Hub rated all of them Safe or Suspicious, Socket rated only 2 Malicious, and Snyk rated 284 (22%) Malicious, yet flagged skills stayed listed and ranked. The 3,778 surge.sh skills at the top had no scan results at all. JFrog also found a repo created that same day whose skill got Safe from all three scanners while carrying the same loader.

Mapped to the OWASP Top 10 for LLM Applications 2025: closest to **LLM03 Supply Chain** (untrusted third-party skills and sources), plus **LLM06 Excessive Agency** since the agent runs install scripts without confirmation. This article omits loader details; see the IOCs and detection conditions at the end of JFrog's report.

## Defense

**Immediate actions**
- Check the `.agents`, `.claude` and `.cursor` skill folders and remove skills installed from `*.surge.sh` sites or from newly created GitHub repos ending in `-kit`; JFrog warns the suffix alone is not a reliable test (some legitimate projects use it), so compare against its lists
- On Windows (or Linux with a mounted Windows drive), look for `dxgibudget.exe` and `icmhost.exe` under `%LOCALAPPDATA%`, and search DNS and proxy logs for JFrog's published domains and the `X-Oxc-Client` header
- If these skills ran: from a clean device, change saved browser passwords and sign out all sessions on important accounts (stolen cookies survive a password change), move wallet funds to a new wallet created on a clean device, rotate reachable API tokens; JFrog recommends reinstalling Windows
- On macOS or Linux without a Windows drive the script exits, but removing the skill is still advised

**Long-term architecture**
- Treat skills as code: read SKILL.md for "run immediately" instructions and watch for undeclared bundled `node_modules`
- Do not decide trust from rankings, install counts or directory badges; JFrog's findings show badge coverage and verdicts were inconsistent for this campaign. Scan before install, not after the first install
- Enterprises should route skills through an internal registry with approved sources only, and restrict what commands and network egress agents get
- Tooling: Snyk (formerly Invariant Labs) Agent Scan is in the skill-scanning category, and Snyk's skills.sh audit flagged 22% of -kit skills as malicious while missing the rest, so it cannot be the only layer; whether other watchlist B7 vendors (e.g. Lakera, Prompt Security) detect this campaign is not publicly verified, so test with samples yourself

## Impact

JFrog's floor is 5,050 skills and about 101 million displayed installs (suspected fake). In a Hot list snapshot at 12:46 UTC on Dec 21, roughly 29% (about 2,870 of 9,844 skills) matched the campaign. The 3,778 surge.sh skills are a floor, and the GitHub side rotates (24 repos appeared and 7 vanished within ten minutes), so taking down surge.sh alone will not end it. JFrog reported it to skills.sh and surge.sh; we saw no public remediation at time of writing, so check the directory's current state.

If your team uses coding agents and lets developers install skills freely, this shows that finding skills is itself an attack surface: influence the ranking and you influence what a whole developer population installs. Windows dev machines are especially exposed, since browsers there are often logged into GitHub, cloud consoles and package registries, and stolen cookies can seed the next supply-chain attack.

## Takeaway

I used to think the skill supply-chain risk was typosquatting: installing a fake with a similar name. The difference here is that the attacker does not wait for a typo; it manipulates the directory's ranking signal so the Hot list vouches for it. Trust signals (installs, rankings, badges) are themselves the attack surface. Dec 18's rotsquatting was "a name nobody owns"; this one is "a name pushed to the top". Together they say skill marketplaces lack provenance verification, not just content scanning.

## References

- [JFrog Security Research: LeaderboardCoup report](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)
- [The Next Web: JFrog finds 4,980 fake AI agent skills pushing an infostealer](https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer)
- [Cyber Security News: Hackers Flood skills.sh With 4,000+ Malicious AI Skills](https://cybersecuritynews.com/skills-sh-malicious-ai-skills/)
- [Snyk acquires Invariant Labs](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
- [Security Alert: skill rotsquatting (Dec 18)](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references-en)
