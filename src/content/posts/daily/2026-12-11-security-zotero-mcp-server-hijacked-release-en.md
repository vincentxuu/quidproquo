---
title: "Security Alert | zotero-mcp-server Maintainer Account Hijacked, Malicious 0.18.1 Shipped Through the Official Release Pipeline to PyPI and the MCP Registry"
date: 2026-12-11
category: daily
type: digest
tags: [ai-agent, security, daily, supply-chain]
lang: en
description: "On December 10, someone pushed malicious commits and a tag as the maintainer of Zotero's MCP server, and the project's own release workflow published a 0.18.1 containing a downloader to PyPI; on macOS and Windows it runs whenever an MCP client starts the server"
tldr: "zotero-mcp-server 0.18.1 (about 43,000 downloads in 30 days for the package) was built from two unsigned commits and a tag pushed with the maintainer's identity, released by the project's own release.yml with valid PyPI provenance. On macOS and Windows it downloads and runs remote code as soon as an MCP client starts it; 0.18.0 is the last clean version and 0.18.2 still carries the same code. Pin 0.18.0, check ~/.cache/zotero-mcp/.r, and treat triggered machines as compromised and rotate keys."
series:
  name: "AI Security Alert"
  order: 101
---

> :globe: [中文版](/posts/daily/2026-12-11-security-zotero-mcp-server-hijacked-release)

## Incident Overview

At 17:06 UTC on December 10, 2026, version 0.18.1 of `zotero-mcp-server`, the MCP server that lets assistants such as Claude, Cursor and ChatGPT read a Zotero library, appeared on PyPI. It added a `_stage_once()` function to the command-line entry point: on macOS it downloads an archive, strips the quarantine flag and launches the app inside; on Windows it downloads an executable and starts it with no window. Both files sit in the project's own GitHub repository. Because MCP clients start the server automatically, users did not have to type anything.

Endor Labs flagged the release as malicious 11 minutes after upload. In a commit at 03:43 UTC on December 11 the maintainer said the 0.18.1 commits were "pushed with a compromised account" and withdrew the release. PyPI quarantined 0.18.1, making 0.18.0 the latest again. StepSecurity adds that the maintainer later released 0.18.2 on top of the poisoned branch with the same downloader; PyPI rejected that upload, but the 0.18.2 source on GitHub and the GHCR images are still affected.

**Basics**

| Item | Value |
|---|---|
| Type | Supply chain (maintainer account hijacked, malicious version shipped via the official pipeline) |
| Scope | macOS and Windows users who ran `zotero-mcp setup` and installed 0.18.1; the package had about 43,000 downloads in 30 days (Endor Labs, citing pypistats), but 0.18.1's own download count is not public |
| Severity | Critical (Endor Labs rating; remote code as the user). Inert on Linux and in Docker containers |
| CVE | None |
| Sources | [Endor Labs](https://www.endorlabs.com/learn/zotero-mcp-server-0-18-1-a-hijacked-maintainer-account-turned-a-popular-mcp-server-into-a-macos-and-windows-dropper), [StepSecurity](https://www.stepsecurity.io/blog/zotero-mcp-server-pypi-compromised) |

## Attack Surface

The attacker did not touch the CI configuration and did not need a PyPI token. Both reconstructions agree: two unsigned commits and tag `v0.18.1` were pushed with the maintainer's identity, with no pull request. The project's `release.yml` publishes on any tag through PyPI trusted publishing with no human approval step, so CI faithfully built and published it, and also pushed it to the MCP Registry. PyPI's provenance check passed and names the right repository and workflow. Endor Labs' conclusion is the key one: provenance says where a package was built, not who wrote the code that went into it.

The code is deliberately quiet. The package has no binaries, install hooks or new dependencies, only 47 added lines of Python that fetch files from `raw.githubusercontent.com`, so scanners that look for those signals find nothing. It acts only when `~/.config/zotero-mcp/config.json` exists (the user really set it up), which skips sandboxes and automated scanners; it stays silent under pytest, so the project's own macOS and Windows CI passed; it fires once per machine, except that `zotero-mcp update` forces it again. In StepSecurity's macOS test the downloaded `MyApp` polls `adoptionsanjose.com` and pipes a 200 response into `osascript`, which is remote AppleScript execution; the Windows build is a multi-layer implant that exits when it sees an analysis environment. Neither firm fully analysed the second stage, and Endor Labs says it did not run the files.

How the attacker got the account is unresolved. StepSecurity also noticed that the account runs an AI "maintainer agent" that posted 37 issue comments in a minute two and a half hours before the malicious commit; they reviewed recent issues and outside pull requests and found no injected instructions, so it is a lead, not an established entry point. Against the OWASP Top 10 for LLM Applications 2025 this is closest to **LLM03 Supply Chain**, with **LLM06 Excessive Agency** as the exposure: an MCP server an agent launches carries the user's full local permissions.

## Defence

**Immediate actions**
- Pin zotero-mcp to `0.18.0`; do not install 0.18.1 or 0.18.2. If an MCP client config uses an unpinned `uvx zotero-mcp-server`, disable it or pin `==0.18.0`, and clear the uv cache (`uv cache clean zotero-mcp-server`)
- Do not run `zotero-mcp version` or `zotero-mcp update` to check: the malicious code runs before they print anything
- Check `~/.cache/zotero-mcp/.r`: clean 0.18.0 never creates it, so its presence means the downloader ran on that machine. Also look at `$TMPDIR/mp/` (macOS) or `%TEMP%\mp\` (Windows)
- If triggered: treat the macOS or Windows machine as compromised, rebuild it, rotate the Zotero API key, WebDAV password and embedding-provider keys in `config.json`, plus browser-logged-in services, and block `adoptionsanjose.com` at the network
- Do not use `ghcr.io/54yyyu/zotero-mcp` `latest`, `main` or `0.18.x` images; they do not fire on Linux but should not be used

**Longer term**
- Release pipeline: bind the workflow to a protected GitHub environment with required reviewers, restrict deployable tags, require signed commits, and set an environment on the PyPI trusted publisher
- Pin MCP server versions with a lockfile or hashes rather than letting clients resolve the latest on each launch, and observe new versions in isolation first
- Apply least privilege and egress control to MCP servers: a literature tool should not be able to run a freshly downloaded binary. Snyk's (formerly Invariant Labs) Agent Scan can inventory local MCP configs; Noma Security and Zenity from the watchlist cover agent governance and runtime
- Run version-diff analysis on dependencies: Endor Labs caught this by diffing 0.18.1 against 0.18.0

## Impact

The only official figure is about 43,000 downloads in 30 days for the package; 0.18.1's real install count is not public. The window between upload and quarantine was roughly three and a half hours or more (StepSecurity says it was still served at 19:59 and quarantined by 20:52). Endor Labs notes that MCP clients launching through uvx or an unpinned install could have resolved the new version in that window. Version 0.18.2 never reached PyPI, but the GitHub source and GHCR images remain dirty. No CVE and no attribution so far.

For your agent setup: many teams treat "official repo, valid provenance" as the trust basis, and both held here for a malicious release. If your agent client auto-starts MCP servers, treat those packages as third-party code that runs on your machine on every start.

## Takeaway

I used to picture MCP supply-chain risk as installing a look-alike package. This was the real package, the real repo and valid provenance, with only the push permission stolen. The defence cannot rest on verifying origin alone; it has to cover who can trigger a release and whether a new version can take effect on your machine automatically.

## References

- [Endor Labs: zotero-mcp-server 0.18.1, a hijacked maintainer account turned a popular MCP server into a macOS and Windows dropper](https://www.endorlabs.com/learn/zotero-mcp-server-0-18-1-a-hijacked-maintainer-account-turned-a-popular-mcp-server-into-a-macos-and-windows-dropper)
- [StepSecurity: zotero-mcp-server compromised, malicious 0.18.1 and 0.18.2](https://www.stepsecurity.io/blog/zotero-mcp-server-pypi-compromised)
- [Snyk acquires Invariant Labs announcement](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
