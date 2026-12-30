---
title: "Security Alert | RPG Stealer: A macOS Stealer Posing as a Chrome Update Also Goes After Claude Code and Codex Credentials"
date: 2026-12-31
category: daily
type: digest
tags: [ai-agent, security, daily, data-exfiltration]
lang: en
description: "Jamf Threat Labs describes RPG Stealer, which uses a ClickFix lure to get users to paste a curl command into Terminal, installs a signed stealer and remote-access tool, and lists credentials for Claude Code, Codex, Gemini, Cursor and GitHub Copilot among its targets."
tldr: "Jamf and The Hacker News report that RPG Stealer poses as a Chrome update, uses curl to sidestep Gatekeeper, and steals browser data, keychains, wallets and AI coding tool credentials, then lets operators drive the victim's logged-in browser. Apple has revoked the signing certificate. Defense: never paste unexplained Terminal commands, hunt for the listed LaunchAgent, and move AI tool keys out of plaintext files and rotate them."
series:
  name: "AI Security Alert"
  order: 186
---

> :globe: [中文版](/posts/daily/2026-12-31-security-rpg-stealer-macos-ai-credentials)

## Incident overview

Jamf Threat Labs published RPG Stealer on December 29. It is a macOS infostealer and remote-access tool disguised as a Google Chrome updater. Victims are told to paste a `curl` command into Terminal (a ClickFix lure). The command downloads a loader signed with an Apple Developer ID and runs it in the background. The targets include browser passwords and cookies, keychains and crypto wallets. Jamf also names credentials for Claude Code, Codex, Gemini, Cursor and GitHub Copilot, plus `.env`, SSH and cloud config files.

For people running AI agents the point is simple: these tools usually keep API keys and login tokens in the developer's home directory. Whoever steals them can spend your quota and read your codebase as you. Neither Jamf nor The Hacker News reports a victim count. Apple has revoked the signing certificate.

**Basics**

| Item | Value |
|---|---|
| Type | Infostealer plus RAT, ClickFix social engineering |
| Scope | macOS users; AI coding tool credentials, `.env`, SSH and cloud configs on developer machines |
| Severity | High |
| CVE | None (malware, not a software flaw) |
| Sources | [Jamf Threat Labs](https://www.jamf.com/blog/rpg-stealer-signed-macos-stealer/), [The Hacker News](https://thehackernews.com/2026/12/new-macos-rpg-stealer-poses-as-chrome.html) |

## Attack surface

The attack has three steps. First, ClickFix: the user pastes the `curl` command, which ignores TLS certificate errors and runs the loader in the background. Files fetched by `curl` get no quarantine attribute, so Gatekeeper never evaluates the loader, and signing and notarization do nothing on this path. The loader is signed as "DRASA STUDIO LTD" with the identifier `Chrome.Updater`. The certificate became valid on December 7, and Apple revoked it after Jamf reported it.

Second, persistence. A LaunchAgent labeled `com.apple.systemservices.launcher` runs a watchdog that looks like an Apple service and restarts the agent if it stops, so killing the agent alone does not end the infection. Third, theft and remote control. The C2 panel can open a shell, transfer files (up to 256 MB per download) and act as a SOCKS5 proxy. It can also run hidden browser sessions (HVNC): it clones the victim's browser profile, injects stolen cookies and operates as the logged-in user with nothing visible on screen. The agent also shows fake "Chrome needs a security update" windows asking for Full Disk Access, and fake prompts for the login password and Ledger or Trezor recovery phrases.

Jamf lists AI tools as targets but does not say which files it reads or how, so the defensive advice below rests on the general assumption that credentials sit on disk. Attribution is unclear: the C2 panel is in Russian, and Jamf draws no conclusion from that. This maps to **LLM02 Sensitive Information Disclosure** in the OWASP LLM Top 10, but the attack happens at the operating system layer, outside the agent, so LLM guardrails do not help.

## Defense

**Immediate actions**
- Read any command before pasting it into Terminal. Treat every "Chrome or system update, paste this line" prompt as an attack; a real Chrome update never needs Terminal
- Check for infection: look for `com.apple.systemservices.launcher` in `~/Library/LaunchAgents/` and the system LaunchAgents, for `~/Library/Application Support/Chrome.Updater/` and `~/Library/Logs/Chrome.Updater.log`, and for connections to `196.251.107[.]17:8443`
- If you find signs: assume every credential is exposed. From a clean device, rotate AI tool API keys and logins, GitHub and cloud tokens and SSH keys, sign out of browser sessions and move wallet funds first. Deleting the files is not enough
- Even without signs: move AI tool API keys out of plaintext `.env` files in your home directory into the keychain or a secrets manager, and check your providers' dashboards for unusual recent usage

**Longer term**
- Endpoint protection must cover the case where the user runs the payload: flag `curl -k` piped into execution, new unfamiliar LaunchAgents, changes to `TCC.db`, and password prompts outside system dialogs. These detections are inferred from Jamf's description of the behavior, not Jamf's own recommendations. Jamf advises its customers to set threat prevention, advanced threat controls and web protection to Block and Report
- Give AI tool keys short lifetimes, minimal scopes and usage caps, so a theft has a ceiling on damage
- Tooling: agent governance products such as Zenity and Noma Security (watchlist B7) can inventory which credentials and permissions agents hold and shrink what is worth stealing. The entry point here is the operating system, though, so endpoint protection and not running unexplained commands remain the real defense

## Impact

Neither source gives a victim count or infection scale. What can be confirmed: the signing certificate became valid on December 7 and Jamf published its analysis on December 29. Those dates only bound the earliest possible signing; they do not show how long the campaign ran. Hashes differ per host because each copy is re-signed, so Jamf suggests hunting by signing identifier, LaunchAgent label and file paths rather than by hash.

For your setup: if your Mac holds logins or keys for Claude Code, Codex, Cursor or similar tools and you ever click through "update" pop-ups, this is a realistic threat. Per Jamf, the keylogger is disabled on macOS 27 and later and the Full Disk Access lure targets macOS 27 and later, so exposure may vary by version, but Jamf does not say the rest of the data theft is version-limited.

## Takeaway

Writing about AI agent security, we tend to focus on prompt injection and MCP. This time the target was the credentials agent tools keep on the local disk, and the way in was the oldest social-engineering trick. An agent's permissions end up in an ordinary home directory, so the first step in protecting an agent is often taken outside the agent.

## References

- [Jamf Threat Labs: RPG Stealer: signed macOS stealer and RAT posing as a Chrome updater](https://www.jamf.com/blog/rpg-stealer-signed-macos-stealer/)
- [The Hacker News: RPG Stealer Poses as Chrome Update to Steal Passwords and Hijack Browser Sessions](https://thehackernews.com/2026/12/new-macos-rpg-stealer-poses-as-chrome.html)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
