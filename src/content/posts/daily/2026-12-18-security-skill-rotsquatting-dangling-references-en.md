---
title: "Security Alert | Skill rotsquatting: unregistered package names in agent skills drew 200,000 downloads in 48 hours"
date: 2026-12-18
category: daily
type: digest
tags: [ai-agent, security, daily, supply-chain, skills]
lang: en
description: "Bloom Security scanned public skill marketplaces and GitHub and found 5,183 skills pointing at 2,692 names anyone can register. Harmless placeholders it registered first were downloaded over 200,000 times in 48 hours."
tldr: "On December 17, Bloom Security described skill rotsquatting: agent skills reference packages, repos and domains that have vanished or never existed, and whoever registers the name first gets their code installed by every agent that follows the skill. Bloom found 2,692 registerable names, and its harmless placeholders were downloaded over 200,000 times in 48 hours. Defense: run every skill command on a clean machine and pin versions before publishing, and on the enterprise side inventory skills and restrict where agents may install from."
series:
  name: "AI Security Alert"
  order: 107
---

> :globe: [中文版](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references)

## Incident overview

On December 17, 2026, Bloom Security published research on a supply chain technique it calls skill rotsquatting. An agent skill is a folder with a SKILL.md file that tells an agent things like "install this package", "clone this repo", or "the docs are at this domain". Agents such as Claude Code, Cursor, Codex and Gemini CLI treat it as trusted instruction. The trouble is that the names a skill points at rot. Packages get deleted, repos get renamed, accounts disappear, domains expire, and some names were invented by an AI model and never existed. Once a name has no owner, anyone can register it, and every agent that follows the skill installs whatever the new owner publishes.

Bloom did not wait for an attacker. It registered more than 870 of these names first, with harmless placeholder content, and recorded over 200,000 downloads in 48 hours. The Hacker News reports that the downloads included agents at Fortune 500 companies. This was a researcher's experiment, not a confirmed malicious campaign, and nobody has published evidence that real attackers are using these names.

**Basic facts**

| Item | Value |
|---|---|
| Type | Supply chain attack (abandoned or invented names claimed by a third party; related to slopsquatting and dependency confusion) |
| Scope | Agents that load skills with dangling references. Bloom scanned LobeHub, skills.sh, agentskill.sh, claudemarketplaces.com, SkillsMP and GitHub |
| Severity | Medium (our rating: the mechanism works and reachability was demonstrated, but there is no public malicious exploitation, only researcher placeholders) |
| CVE | None |
| Sources | [Bloom Security report](https://bloom.security/blog/skill-rotsquatting), [The Hacker News](https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html) |

**Key numbers (all Bloom's own statistics)**

| Scope | Number |
|---|---|
| Dangling references in the five marketplaces | 3,749, across 3,526 skills and 1,610 distinct names |
| Marketplaces plus GitHub combined | 10,185 skills with a rotted reference, pointing at 5,377 names |
| Anyone can register | 2,692 names, referenced by 5,183 skills |
| Only an existing account or scope owner can fill | 2,707 names, referenced by 5,415 skills |
| Pointing at one deleted GitHub account | 337 skills |
| Names Bloom claimed with placeholders | 870+ resources, over 200,000 downloads in the first 48 hours |

**Cross-verification status**: the primary source is Bloom's own report. The Hacker News covered it from a copy shared before publication, and its numbers match the original, so this is one research team plus one outlet relaying it, not two independent investigations. Nobody outside Bloom has reproduced the 200,000 downloads or the scan statistics. One more thing to weigh: Bloom sells agent supply chain protection, and its post ends with an invitation to book a demo, so the framing leans toward the risk side.

## Attack surface

The attacker does not need to breach a marketplace, a maintainer or an agent. Bloom describes four steps. Collect skills from public marketplaces or GitHub and extract the install commands and links. Check each name against its registry and keep the unregistered ones. Register those names and publish something that looks fine, plus a payload hidden in an install script or fetched content. Then wait. The skill does the targeting, the marketplace does the distribution, and the agent does the execution. The victim never has to do anything.

Bloom investigated the largest clusters and a sample of the long tail by hand and found four reasons a name ends up free. It existed and then vanished (deleted account, unpublished package). It exists on the author's machine but not on the endpoint running the skill, because a private registry is not configured there and the lookup falls through to the public one, which is dependency confusion carried by agent instructions. It never existed, because a model made it up: 549 skills reference packages under `@anthropic/`, while Anthropic publishes under `@anthropic-ai`, and the `@anthropic` scope belongs to an npm account with no apparent connection to Anthropic. Or the name points at the repo's own code, and the agent looks up the same name on the public registry instead of building locally. Bloom's runtime data from its own customers adds that about 6% of agent install attempts are for packages that do not exist, and some of those are internal private package names leaking to the public registry.

Bloom gives three reasons agents make this worse than a stale README. Agents run skill commands with the developer's shell, credentials and network. When an install fails they do not stop: they retry, try a close variant of the name, or search the registry and take the first plausible result, with no human in the loop. And one skill in a popular collection becomes the same instruction run on thousands of machines. Skills are plain text, so no build step fails on a missing dependency. Marketplaces index skills but do not resolve what they reference. A fix in the original skill never reaches its mirrors.

Mapped to the OWASP Top 10 for LLM Applications 2025, this is closest to **LLM03 Supply Chain**, since both the skill and what it points at are external dependencies. Agents installing without a confirmation step also touches **LLM06 Excessive Agency**. This article lists no names that could be registered or exploited. Bloom has published the full affected list in its project-dibs repository on GitHub, so check your own skills against that.

## Defense

**Immediate actions**
- If you write or publish skills: run every command in the skill on a clean machine before publishing, and again on each update
- Pin what you can: exact package versions, repos at a tag or commit, full URLs you control. When you rename or move a repo, search other collections for skills that point at the old name
- Keep internal packages, registries and domains out of skills that may leave your organization. If you must reference one, say which registry the command needs
- If you lead security: inventory which skills are installed on endpoints, from which marketplace, and what they tell agents to install. Compare against Bloom's published list

**Long-term architecture**
- Put a supply chain firewall between agents and registries so that a package that did not exist yesterday and appears today cannot reach a developer machine unreviewed
- Configure private registries on every endpoint where agents run, claim your internal package names on the public registry too, and alert when an internal name shows up in a public registry request
- Set an agent usage policy: which skills are allowed, which commands run without approval, which registries agents may install from
- On tooling, Snyk (formerly Invariant Labs) offers Agent Scan, which checks agent and MCP configurations, and watchlist vendors such as Zenity, Noma Security and Straiker cover agent governance and runtime detection. We did not test whether any of them stops rotsquatting, so validate before choosing

## Impact

Bloom's numbers describe the whole public skill ecosystem, not one product. 10,185 skills have a rotted reference, 5,183 of them point at a name anyone can register today, and registerable names appear in 56 GitHub repos with more than 1,000 stars and 11 with more than 10,000. Popularity is no protection. Bloom notified eight registries and platforms. Docker Hub, npm and crates.io agreed to hold the names. PyPI, RubyGems, GitHub, Open VSX and the VS Code Marketplace did not, so registerable names in those ecosystems may still be open. We found no later statement on whether those platforms reserved the names themselves.

For your agent system: if it loads third-party skills and lets the agent run `pip install`, `npm install` or `npx` directly, your exposure depends on whether the names those skills point at are registered, and you probably do not know.

## Takeaway

I used to think of a skill as a manual for the agent, where the risk was someone tampering with the content. The gap here is that a skill is a snapshot of one moment on one machine, and it can turn dangerous without a single character changing, because the names it points at get taken over. A supply chain check has to cover what a file points at as well as the file itself, and today's skill ecosystem has no lockfiles and no integrity hashes, two things package ecosystems took a decade to build.

## References

- [Calling Dibs on the AI Supply Chain: 200K Downloads in 48h (Bloom Security, primary report)](https://bloom.security/blog/skill-rotsquatting)
- [AI Agents at Fortune 500 Firms Download Researcher-Planted Packages in Supply Chain Experiment (The Hacker News)](https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html)
- [Bloom Security affected list (GitHub bloom-security/project-dibs)](https://github.com/bloom-security/project-dibs)
- [OWASP Top 10 for LLM Applications 2025](https://genai.owasp.org/llm-top-10/)
- [Snyk acquires Invariant Labs (Snyk)](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
