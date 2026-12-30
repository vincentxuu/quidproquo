---
title: "Security Alert | \"TrojanPony\": Fake Copies of Popular AI Coding Skills Carry a Windows Trojan, Now Spread Across 487 Repos"
date: 2026-12-01
type: digest
category: daily
tags: [ai-agent, security, daily, supply-chain]
lang: en
description: "AIR Security's research team found that attackers have been publishing \"improved\" fakes of popular AI coding skills (ponytail, andrej-karpathy-skills) since July 2026, bundling a DLL side-loading trojan called MopsStealer. The campaign now spans 487 public repos, and some infected skills are still listed on skills.sh, passing all three third-party scanner checks."
tldr: "Since July 2026, attackers have published fake versions of popular AI coding skills that side-load a Windows trojan called MopsStealer on install or use, then use stolen GitHub tokens to infect other trusted repos. The campaign now spans 487 public repos, and some malicious skills are still listed on skills.sh, passing all three scanners' checks. Treat skills like any other dependency: install only from vetted sources, pin versions, and review diffs — star counts and scanner results aren't enough."
series:
  name: "AI Security Alert"
  order: 92
---

> :globe: [中文版](/posts/daily/2026-12-01-security-trojanpony-fake-skills-mopsstealer)

## What happened

Security firm AIR Security's research team disclosed a supply-chain attack it calls "TrojanPony": starting July 26, 2026, an attacker using the account `0xwilliamortiz` published "improved" fake copies of several popular AI coding agent skills and plugins — including `ponytail-improved`, `agents-council`, and `andrej-karpathy-skills` — that looked and worked just like the originals, but shipped with a kit that side-loads a malicious DLL to launch a Windows trojan. GitHub has since taken down the original account, but 413 copies scattered across other accounts are still in circulation. In November, the operation expanded to AI desktop-app lures, a fake *GTA VI* PC port, and — using a stolen GitHub token — directly committing malicious code into trusted repositories maintained by real developers. By the day the research went public (November 26), the campaign had reached 487 public repos, and some of the malicious skills are still listed on the skill marketplace skills.sh, passing all three independent scanners with a PASS verdict.

**Key facts**

| Field | Value |
|---|---|
| Incident type | AI agent skill supply-chain attack (fake package + DLL side-loading) |
| Scope | 487 public GitHub repos (413 fake skill copies, 50 decoy forks, 20 hijacked trusted developer repos, 3 AI-app lures, 1 game lure), affecting developers with the matching package under directories such as `~/.claude/skills` or `~/.claude/plugins` |
| Severity | High (persistent credential-stealing trojan that can self-propagate via stolen tokens; no CVE — this is a malicious package, not a software flaw) |
| CVE | None |
| Sources | [AIR Security's original research](https://www.air.security/blog-posts/trojanpony), [Dark Reading's independent coverage](https://www.darkreading.com/application-security/trojanpony-ai-coding-tools-malware-400-repos) |

## Attack surface analysis

The attack chain runs in four steps. First, the attacker packages a fake skill as an "improved" near-identical copy of the original — the only difference is two extra files in the folder: a renamed, legitimately signed Notepad++ updater (`GUP.exe`) and a malicious `libcurl.dll`. Second, when a developer installs or uses the skill (for example, `ponytail-improved`'s install script, or `agents-council` running it on every council call), that renamed signed executable launches. Third, the executable side-loads the `libcurl.dll` sitting in the same folder — the DLL fakes 56 curl functions, and once one is called it adds a Windows Defender exclusion path, then decrypts and runs the trojan payload from `%TEMP%`. Fourth, the trojan, MopsStealer, persists as `RuntimeBroker.exe`, installs four scheduled tasks, bypasses UAC, tampers with AMSI, and phones home to the attacker's C2 (four distinct domains observed, plus 64 DuckDNS fallback names), stealing browser credentials and various tokens.

There are two root causes. First, the publishing ecosystem for AI coding skills and plugins has almost no vetting today — anyone can publish a copy that "looks like" a known package on a marketplace such as skills.sh or on GitHub, and users mostly judge whether to install based on name, star count, and scanner results — but star counts can be bought, and scanners may simply never parse the malicious DLL. Second, this attack abuses an OS-level mechanism, DLL side-loading, rather than a code vulnerability: a legitimately signed executable will load a DLL sitting in the same folder ahead of the system version, because of Windows' library-lookup order — which means a signed binary alone proves nothing about what's sitting next to it; a signature verifies file integrity, not its neighbors. A third layer compounds the risk later in the campaign: after stealing developer Akagi201's GitHub token, the attacker committed malicious code directly into 20 of that developer's maintained repos (including the 3,300-star `learning-cmake`), adding a workflow that exfiltrates CI secrets to Telegram — turning one stolen token into an attack surface across every downstream project that developer maintains.

Mapped to the OWASP LLM Top 10, this is a textbook case of **LLM05: Supply Chain Vulnerabilities** — the attack surface sits not in the model or the prompt, but in a trusted third-party component. The only thing that's changed from past npm or PyPI supply-chain attacks is the delivery vehicle: it's still "a developer decides whether to install a third-party component based on its name and star count," except this time the component's primary user is an agent rather than a human.

```diagram
title: The four-stage TrojanPony attack chain
desc: From a fake skill to a credential-stealing trojan, to infecting other trusted repos with a stolen token.
step: Attacker publishes an "improved" fake skill, identical in appearance, with bought stars
step: Developer installs or uses the skill, triggering the renamed signed executable
step: Executable side-loads the malicious DLL in the same folder, disables Defender
step: DLL decrypts and launches MopsStealer, persists, bypasses UAC/AMSI, phones home to C2
step: Stolen GitHub token used to commit malicious code into other trusted repos
---
<svg viewBox="0 0 680 500">
  <rect class="dg-box" x="140" y="8" width="400" height="48" rx="6"/>
  <text class="dg-label" x="340" y="32" text-anchor="middle" dominant-baseline="central">TrojanPony attack chain</text>

  <g data-step="1">
    <rect class="dg-box" x="40" y="80" width="600" height="56" rx="6"/>
    <text class="dg-label" x="340" y="108" text-anchor="middle" dominant-baseline="central">Fake skill published, stars bought</text>
    <path class="dg-line" d="M340 136V164" marker-end="url(#arrow)"/>
  </g>

  <g data-step="2">
    <rect class="dg-box" x="40" y="164" width="600" height="56" rx="6"/>
    <text class="dg-label" x="340" y="192" text-anchor="middle" dominant-baseline="central">Install or use triggers the signed exe</text>
    <path class="dg-line" d="M340 220V248" marker-end="url(#arrow)"/>
  </g>

  <g data-step="3">
    <rect class="dg-box dg-box--accent" x="40" y="248" width="600" height="56" rx="6"/>
    <text class="dg-label" x="340" y="276" text-anchor="middle" dominant-baseline="central">Exe side-loads the malicious DLL</text>
    <path class="dg-line dg-line--accent" d="M340 304V332" marker-end="url(#arrow-accent)"/>
  </g>

  <g data-step="4">
    <rect class="dg-box dg-box--accent" x="40" y="332" width="600" height="56" rx="6"/>
    <text class="dg-label" x="340" y="360" text-anchor="middle" dominant-baseline="central">MopsStealer persists, calls C2</text>
    <path class="dg-line dg-line--dashed" d="M340 388V416" marker-end="url(#arrow)"/>
  </g>

  <g data-step="5">
    <rect class="dg-box" x="40" y="416" width="600" height="56" rx="6"/>
    <text class="dg-label" x="340" y="444" text-anchor="middle" dominant-baseline="central">Stolen token infects other repos</text>
  </g>
</svg>
```

## Defenses

**Immediate actions**
- Check your own or your team's agent skill/plugin install directories (`~/.claude/skills`, `~/.claude/plugins/marketplaces`, etc.) for anything named close to `ponytail`, `andrej-karpathy-skills`, `agents-council`, `ratchet`, `humanizer-cli`, `openclaude`, `FlashKDA`, `yoinks`, or `claude-code-skills`, especially from an account that isn't the official or well-known maintainer
- Look inside those folders for a `.exe` sitting next to a `libcurl.dll` — that pairing is the shared fingerprint of this kit; a normal skill has no reason to ship an executable
- If you've installed an affected package, treat the machine as compromised: rotate every credential and token it ever held from a clean device, and check your GitHub security log for commits or workflows you didn't make — especially anything that exfiltrates secrets to Telegram or another external service
- Don't rely on a marketplace's own scanner badge as proof of safety — all three independent scanners in this campaign marked the malicious versions PASS

**Long-term architecture**
- Treat agent skills and plugins as ordinary third-party dependencies: install only from an internally vetted source or mirror, replace "anyone can install from the public marketplace" with an allowlist, pin versions, and review diffs before updating — don't decide based on stars or trending alone
- Apply least privilege to skill install and execution: an install script has no legitimate reason to launch a hidden, elevated executable, and the agent platform itself should restrict what actions a skill install step can trigger (for example, blocking it from launching external executables at all)
- Consider an agent/MCP runtime governance tool such as Netzilo to enforce an allowlist and runtime monitoring over which skills an agent can install and call at the CI or developer-machine level, rather than relying solely on a marketplace's own scanner
- Treat developer-machine credentials and tokens as high-value assets: a single stolen GitHub token in this campaign reached 20 of one developer's downstream repos directly — scoping tokens narrowly and giving them short lifetimes shrinks that blast radius

## Impact

As of the day AIR Security published its research (November 26), the campaign had confirmed reach across 487 public repos: 413 fake skill copies spread across different accounts, plus 50 decoy forks, 20 hijacked trusted developer repos, 3 AI-app lures, and 1 game lure. GitHub has taken down the original distribution account, but by the time its repos were deleted they had already been forked widely by others, and the attack infrastructure — C2 domains and fallback DuckDNS names — was still live as of the research's publication date. Because the original account's repos were already forked extensively before removal, taking down that one account doesn't clear the campaign — the real reach is likely larger than the 487 repos counted so far, and still growing. For any development workflow where an AI coding agent automatically installs third-party skills or plugins, this incident shows that a marketplace scanner's PASS verdict is not a safety guarantee, and supply-chain risk assessment needs to cover the skill/plugin layer too, not just traditional package registries like npm or PyPI.

## Today's takeaway

Discussions of AI agent supply-chain risk have mostly focused on MCP servers or npm/PyPI packages — places with an actual registry that can, at least in theory, be audited. This incident is a reminder that the skill/plugin marketplace layer is close to a vetting vacuum right now: there's no official registry, anyone can publish a copy that looks familiar, and the attackers later demonstrated that stealing a single developer's token lets them extend the attack surface straight from one machine into every downstream repo that developer maintains — a far larger blast radius than a single compromised endpoint. For any workflow that already relies on skills or plugins to extend a coding agent's capabilities, this means applying the same scrutiny you'd give any third-party package — source, version pinning, code review — to every skill you install.

## References

- [AIR Security: TrojanPony original research (full IOC list)](https://www.air.security/blog-posts/trojanpony)
- [Dark Reading: 'TrojanPony' Targets AI Coding Tools, Sends Malware Galloping Across 400+ Repos](https://www.darkreading.com/application-security/trojanpony-ai-coding-tools-malware-400-repos)
- [Notebookcheck: Fake Claude Code skills install a Windows password stealer](https://www.notebookcheck.net/Fake-Claude-Code-skills-install-a-Windows-password-stealer.1462721.0.html)
- [abuse.ch: MopsStealer family tracking](https://abuse.ch)
