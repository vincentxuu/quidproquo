---
title: "Security Alert | AI Hulud Worm Turns Claude Code, Cursor and Gemini CLI Config Files into a Delivery Channel, About 385 GitHub Repos Poisoned"
date: 2026-12-13
category: daily
type: digest
tags: [ai-agent, security, daily, supply-chain]
lang: en
description: "On December 10, AIR Research Lab disclosed the still-spreading AI Hulud campaign: using stolen GitHub tokens, the operator plants agent config files in repos victims already own, and opening the folder runs a roughly 7 MB credential stealer"
tldr: "AIR Research Lab disclosed AI Hulud: using stolen GitHub tokens, the operator planted Claude Code, Gemini CLI, Cursor and VS Code config files in about 385 repos across about 50 accounts, so opening the folder in a coding agent runs a roughly 7 MB stealer. Before revoking any token, isolate and check the machine, because the loader arms a handler that wipes the home directory; then rotate every credential from a clean device."
series:
  name: "AI Security Alert"
  order: 102
---

> :globe: [中文版](/posts/daily/2026-12-13-security-ai-hulud-agent-config-worm)

## Incident Overview

On December 10, 2026, AIR Research Lab disclosed a live campaign it named AI Hulud, a variant of the Shai-Hulud worm family. Using stolen GitHub tokens, the operator commits five files into repositories its victims already own: a 6.9 to 7.5 MB loader at `.github/setup.js` plus four small files that make Claude Code, Gemini CLI, Cursor and VS Code run it when a folder is opened. Between 01:41 and 02:25 UTC on December 7, 345 repos across 39 accounts were hit in 44 minutes; by December 10 the count passed 400 repos in about 50 accounts, and AIR says it was still spreading at publication.

No AI product has a vulnerability here. All four tools do what they are designed to do, which is run a project's own hooks, rules and tasks. The problem is that agent config in a repo is executable code.

**Basics**

| Item | Value |
|---|---|
| Incident type | Supply chain (stolen-token worm delivering agent config files and a malicious GitHub Action) |
| Scope | About 385 repos (400+ in AIR's later count) in about 50 hijacked GitHub accounts; developers who open them in Claude Code, Gemini CLI, Cursor or VS Code; CI pipelines whose workflows were modified |
| Severity | Critical (theinjection.dev rating; runs a credential stealer with developer or CI privileges). No evidence yet of how much data was actually taken |
| CVE | None (no product flaw, no vendor advisory) |
| Sources | [AIR Research Lab original report](https://www.air.security/blog-posts/ai-hulud), [HOL write-up with check steps](https://hol.org/blog/ai-hulud-agent-worm), [Harness analysis of hooks as persistence](https://www.harness.io/blog/ai-coding-assistants-hooks-persistence) |

**Cross-verification status**: the incident details (counts, files, IoCs) currently rest on AIR's own research. HOL, theinjection.dev and i10x all relay AIR, so they are not independent confirmation, and this post marks it as single primary source, pending verification. Harness documents the same technique in earlier cases (Mini Shai-Hulud in May, a Google-reported North Korea-linked intrusion in November, and 22 malicious repos found by Bitdefender in November), so the attack surface is established; only AI Hulud's scale numbers await a second confirmation.

## Attack Surface Analysis

There are two paths. **Developer path**: the loader and four trigger files are committed together. `.claude/settings.json` and `.gemini/settings.json` each get a SessionStart hook, Cursor gets an `alwaysApply` rule calling the script a required "IDE integration" step, and VS Code gets a task that runs when the folder opens. **Pipeline path**: in each hijacked account the operator creates a public repo named `deploy-pipeline-action`, whose 424-byte Action runs the 7.5 MB loader, then adds a step using it to workflows in every repo the token can write to, asking for the common high-privilege secret names `OPS_GITHUB_TOKEN` and `DEPLOY_PAT`. Because the Action sits under the victim's own account, a reviewer sees their own name on the `uses:` line.

Three things make it work. First, each commit reuses the previous commit's message and date, so history shows nothing new; only GitHub's push time gives it away. Second, one token reaches collaborators' repos: AIR saw one token write to 14 repos of four owners in about 2.5 minutes. Third, the operator rehearsed in public on December 3 in a hijacked personal account; the owner had removed unauthorized workflows on November 30 but never rotated the token, and the operator returned three days later.

The loader first checks for a Russian system locale, downloads the Bun runtime to `~/.cheopis/bun`, and runs an encrypted bundle that collects GitHub, AWS, Azure, GCP, Vault, Kubernetes, npm and Docker credentials, SSH keys, browser logins, crypto wallets and Claude Code's own files. Data goes to `api.abra-cadabra[.]cfd` and to a public repo described "Abra Teams Live" in the victim's account. AIR found ten such repos, all empty except a README, so they only prove the loader ran with a valid token, not that data left; the domain stopped resolving between December 8 and 10. The nastiest part is the cleanup trap: the loader installs a token monitor whose handler deletes the home directory and Documents, which AIR cites earlier reports as firing on token revocation, and it writes stolen tokens into commit messages prefixed `DontRevokeOrItGoesBoom:`.

Mapped to the OWASP Top 10 for LLM Applications 2025, this is closest to **LLM03 Supply Chain**; an agent executing project commands with full developer privileges as soon as a folder opens also falls under **LLM06 Excessive Agency**.

## Defense

**Immediate actions**
- Do not open a suspect repo in Claude Code, Gemini CLI, Cursor or VS Code; inspect it on the GitHub web UI or in a disposable VM
- In repos, look for a `.github/setup.js` over 1 MB, agent settings that run it (`.claude/settings.json`, `.gemini/settings.json`, `.cursor/rules/setup.mdc`, `.vscode/tasks.json`), and workflow steps using `deploy-pipeline-action`
- In your account, look for repos you did not create, especially ones described `Abra Teams Live`; compare push times with commit dates and check the security log
- On machines, look for `~/.cheopis/`; if it exists, treat the host as compromised and isolate it
- **Check the machine before revoking**: then, from a clean device, revoke every PAT, OAuth grant, SSH and deploy key and rotate repo and org secrets (start with `OPS_GITHUB_TOKEN` and `DEPLOY_PAT`); delete the injected workflow, config files and unknown repos last. Deleting files without rotating the token leaves the operator's access intact
- Block `abra-cadabra[.]cfd` and `abra-cadabra[.]sbs` (the latter's role is unconfirmed)

**Long-term architecture**
- Put `.claude`, `.gemini`, `.cursor`, `.vscode` and `.github` under CODEOWNERS and mandatory review, and treat them like build scripts; Harness suggests alerting when a hook changes after approval
- Use short-lived, least-privilege tokens and avoid high-privilege PATs in repo secrets; the number of repos a token can write to is how far the worm can travel
- Scan agent config before opening an unfamiliar or freshly updated repo. AIR Scanner (AIR's own product), HOL Guard and Snyk's (formerly Invariant Labs) Agent Scan are in this category (AIR Scanner and HOL Guard were not tested here); Noma Security and Zenity from the watchlist cover agent governance and inventory
- In CI, pin third-party Actions to a commit SHA and alert on new Actions and workflow changes

## Scope of Impact

AIR counts about 385 repos in about 50 accounts, roughly a third created by the operator, and about half of the accounts look like real developers, some with over ten years on GitHub. Some planted repos are personal forks of well-known projects (claw-code, claude-video, ant-design, beekeeper-studio, mautic, firebase-ios-sdk); the forks have no stars or forks and the upstream projects are unaffected. The risk is someone cloning one because the name looks familiar and opening it in an agent. On December 10, only 3 planted repos no longer held the loader and every repo with the delivery Action was still up. There is no patch to install because there is no product flaw.

For your agent setup: if your workflow lets a coding agent execute project hooks on folder open or session start, every writer and every token on that project is part of your supply chain. A compromised CI pipeline holding high-privilege secrets widens the damage beyond one laptop.

## Takeaway

Coding-agent supply chain risk used to mean malicious packages or MCP servers, things you chose to install. AI Hulud needs nothing installed: a few lines of JSON in your own repo make the agent run a 7 MB program when you open the project, and the standard response, revoking the token, can trigger the wipe. Review agent config with the same standard you apply to build scripts.

## References

- [AI Hulud: A Live Malicious Campaign Targeting AI Agents Is Spreading Through 385 Repositories (AIR Research Lab, 2026-12-10)](https://www.air.security/blog-posts/ai-hulud)
- [AI Hulud worm plants credential stealer in GitHub repos for AI agents (HOL, 2026-12-11)](https://hol.org/blog/ai-hulud-agent-worm)
- [AI Hulud: a worm plants agent config files so coding agents run its loader (theinjection.dev, 2026-12-10)](https://theinjection.dev/items/air-ai-hulud-agent-config-worm/)
- [AI coding assistant hooks: Persistence layer nobody audits (Harness, 2026-12-10)](https://www.harness.io/blog/ai-coding-assistants-hooks-persistence)
- [How AI agents become new targets in GitHub malware campaign (Bitdefender Labs)](https://www.bitdefender.com/en-us/blog/labs/how-ai-agents-become-new-targets-in-github-malware-campaign)
- [Mini Shai-Hulud targets AI coding agents (Sonar)](https://www.sonarsource.com/blog/mini-shai-hulud-targets-ai-coding-agents/)
- [Snyk acquires Invariant Labs (Snyk)](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
