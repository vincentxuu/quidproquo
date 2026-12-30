---
title: "When Claude Blocks Security Work: Choosing Among Cyber Verification Program Tiers"
date: 2026-11-12
category: ai
type: guide
difficulty: 入門
tags: [anthropic, claude, security, ai-security, cyber-verification-program]
lang: en
tldr: "Code reviews, patching known issues, and triaging alerts work on a standard Claude account with no application. Malware analysis, exploit validation, and incident response require Defense Access (individuals can apply); authorized pentesting and offensive tooling require Red Team Access (organizations only). Starting February 28, 2027 (extended from December 15, 2026), Defense Access requires phishing-resistant MFA such as passkeys and bans long-lived API keys."
description: "What Anthropic's Cyber Verification Program (CVP) Defense, Red Team, and Specialized tiers allow, who can apply, required account security settings before the cutoff date, and data-retention limits."
draft: false
---

> :globe: [中文版](/posts/ai/2026-11-12-cyber-verification-program-guide)

You can already ask Claude to review your own codebase for bugs. Ask it to dissect a suspicious binary or confirm whether a vulnerability is exploitable, however, and it will likely refuse. Anthropic built the [Cyber Verification Program](https://support.claude.com/en/articles/14604842-cyber-verification-program) (CVP) for this work, giving vetted practitioners access to Claude with relaxed cyber restrictions. This guide explains who needs to apply, how to choose among the three tiers, and what account security settings to configure first.

## First, check whether you need to apply

```diagram
title: Which Claude account to use when security work is blocked
desc: Check whether the task only involves reviewing owned code or triaging alerts; if so, a standard account suffices. Otherwise decide between Red Team Access and Defense Access based on whether you are attacking external systems.
caption: Simplified guide. High-risk testing of critical infrastructure such as power grids or air traffic control falls under Specialized Access; see the tier table below.
step: A security task gets blocked by Claude; classify the work first
step: Reviewing owned code, patching known issues, or triaging alerts works on a standard account with no CVP application
step: Otherwise, check whether you need to attack other systems
step: For defensive work such as malware analysis, incident response, or vulnerability validation, apply for Defense Access
step: For authorized penetration testing or red-team exercises, apply for Red Team Access (organizations only)
---
<svg viewBox="0 0 560 464">
  <path class="dg-line" d="M200 64V108" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line dg-line--accent" d="M320 160H352" marker-end="url(#arrow-accent)" data-step="2"/>
  <path class="dg-line" d="M200 208V244" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M320 296H352" marker-end="url(#arrow)" data-step="5"/>
  <path class="dg-line" d="M200 344V380" marker-end="url(#arrow)" data-step="4"/>

  <g data-step="1">
    <rect class="dg-box" x="120" y="16" width="160" height="48" rx="6"/>
    <text class="dg-label" x="200" y="40" text-anchor="middle" dominant-baseline="central">Task blocked</text>
  </g>

  <g data-step="2">
    <path class="dg-box" d="M200 112L320 160L200 208L80 160Z"/>
    <text class="dg-label" x="200" y="150" text-anchor="middle" dominant-baseline="central">Own code only?</text>
    <text class="dg-sub" x="200" y="172" text-anchor="middle" dominant-baseline="central">Fixes &amp; alert triage</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--accent" x="356" y="132" width="176" height="56" rx="6"/>
    <text class="dg-label" x="444" y="152" text-anchor="middle" dominant-baseline="central">Standard account</text>
    <text class="dg-sub" x="444" y="173" text-anchor="middle" dominant-baseline="central">No CVP needed</text>
  </g>

  <g data-step="3">
    <path class="dg-box" d="M200 248L320 296L200 344L80 296Z"/>
    <text class="dg-label" x="200" y="286" text-anchor="middle" dominant-baseline="central">Attacking others?</text>
    <text class="dg-sub" x="200" y="308" text-anchor="middle" dominant-baseline="central">Authorized pentest</text>
  </g>

  <g data-step="5">
    <rect class="dg-box" x="356" y="268" width="176" height="56" rx="6"/>
    <text class="dg-label" x="444" y="288" text-anchor="middle" dominant-baseline="central">Red Team Access</text>
    <text class="dg-sub" x="444" y="309" text-anchor="middle" dominant-baseline="central">Organizations only</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="112" y="384" width="176" height="56" rx="6"/>
    <text class="dg-label" x="200" y="404" text-anchor="middle" dominant-baseline="central">Defense Access</text>
    <text class="dg-sub" x="200" y="425" text-anchor="middle" dominant-baseline="central">Individuals eligible</text>
  </g>

  <text class="dg-edge" x="336" y="148" text-anchor="middle" dominant-baseline="central" data-step="2">Yes</text>
  <text class="dg-edge" x="210" y="226" text-anchor="start" dominant-baseline="central" data-step="3">No</text>
  <text class="dg-edge" x="336" y="284" text-anchor="middle" dominant-baseline="central" data-step="5">Yes</text>
  <text class="dg-edge" x="210" y="362" text-anchor="start" dominant-baseline="central" data-step="4">No</text>
</svg>
```

Anthropic states clearly where standard models draw the line: conservative cyber safeguards block most offensive or dual-use workflows, but routine code security remains open.

> Our generally available models can continue to be used for tasks such as code review, patching known issues, vulnerability finding in owned source code, and triage of security alerts.
> — [Anthropic: Expanding the Cyber Verification Program](https://www.anthropic.com/news/cyber-verification-program)

In practice, reviewing code, fixing known bugs, scanning your own source code, and triaging alerts work on a normal account. The Help Center cites exploit validation and authorized penetration testing as the tasks that typically require CVP.

## What CVP is

In October 2026, Anthropic merged two separate programs into one. Project Glasswing gave organizations protecting critical software access to Claude Mythos, while the earlier CVP gave vetted security teams less-restricted Opus and Sonnet variants. The unified program uses three tiers, each covering the Mythos, Opus, and Sonnet families.

The Help Center currently lists Mythos 5.2, Mythos 5.1, Opus 5.5, and Sonnet 5.5, with future releases folded in automatically.

[Claude Mythos](https://www.anthropic.com/claude/mythos) is Anthropic's strongest model for cybersecurity and life-science research, available only through verified programs. Mythos 5.2 shares the same underlying model as the generally available Fable 5.2; the gap on cyber and bio benchmarks comes from Fable's stricter safety classifiers intervening on sensitive tasks.

CVP relaxes only cybersecurity classifiers. Safeguards for biosecurity and other domains stay unchanged, and Anthropic's Usage Policy applies in full at every tier.

Anthropic expanded the program after Project Glasswing partners surfaced at least 129,000 verified software vulnerabilities, aiming to put the same tooling in more defenders' hands.

## Choosing among the three tiers

| | Defense Access | Red Team Access | Specialized Access |
|---|---|---|---|
| Permitted work | Security ops, incident response, malware analysis, detection engineering, vulnerability review and validation | Authorized pentesting, red teaming, adversary emulation, offensive tooling and exploit development | Authorized testing of critical infrastructure and highest-severity technique research |
| Best suited for | Security teams, critical infrastructure operators, open-source maintainers, bug bounty hunters, independent researchers | Pentesting firms and internal red teams whose primary role is offensive testing | A small set of organizations testing power grids, air traffic control, interbank transfers, and similar systems |
| Who can apply | Organizations and individuals | Organizations only | Organizations only |
| Eligible plans | Pro, Max, Ultra, Team, Enterprise, API | Team, Enterprise, API | Team, Enterprise, API |
| Seat limit | No default cap (individual grants cover only you) | 75 seats | 25 seats |
| Review target | 2 days | 2 weeks (currently longer due to volume) | No fixed target; in-depth case-by-case review with the US government |

A few points that commonly trip up applicants:

- **Most defensive work belongs in Defense Access.** Regional hospitals and municipal utilities generally fit here too. Operating critical infrastructure alone does not qualify an organization for Specialized Access.
- **Red Team Access covers only authorized targets.** Actions risking physical harm or mass disruption—deploying ransomware, damaging physical systems, or pentesting high-risk safety systems—remain blocked in real time.
- **Specialized Access is tightly scoped.** Existing Project Glasswing members transition directly into this tier.
- **Red Team applicants do not wait empty-handed.** Eligible applicants receive Defense Access while their Red Team review is pending.

Every tier prohibits mass destruction of data or devices, denial-of-service (DoS) attacks, physical-world harm, extortion, election interference, and any explicitly malicious request.

## Matching your role to a tier

| If you are… | Target tier | Verification method | Key details |
|---|---|---|---|
| Independent researcher, open-source maintainer, bug bounty hunter | Defense (individual) | Government-issued physical ID, potentially with a live phone selfie | Independent bounty hunting and coordinated disclosure count as internal use; access covers only you |
| Corporate or institutional SOC, IR, or malware team | Defense (organization) | Business verification: legal name, address, registration number | An account Owner or Admin applies, then assigns seats after approval |
| Internal corporate red team | Red Team | Business verification on a Team, Enterprise, or API plan | Requires proof of security program and testing authorization (see table below) |
| Pentesting firm | Red Team (plus external-use approval for client work) | Same as above | Clients hiring external testers cannot apply on the firm's behalf; the firm must apply itself |
| Testing power grids, air traffic, or similar critical systems | Specialized | Joint review with the US government | Must explain what Red Team Access cannot cover |

## Internal vs. external use

Anthropic divides usage into two categories, which determines whether you can serve clients:

- **Internal use:** Security work on your own organization's code, products, and infrastructure—plus independent bug bounty research and coordinated disclosure not performed for a client. Every approved tier includes this.
- **External use:** Delivering security services for clients or building customer-facing products. This requires a separate approval after internal use is granted.

External use breaks down into three categories:

| Category | Definition | Current status |
|---|---|---|
| Managed services | Your staff operate Claude; clients receive reviewed deliverables and never touch the model or raw outputs | Open for applications (~1 week review) |
| Constrained products | Clients use your software without controlling the model or seeing raw outputs | Interest registration only |
| Unconstrained products | Other customer-facing products, such as letting clients write their own prompts | Interest registration only |

Using CVP for client work without external-use approval violates program terms and risks removal. A Claude account Owner or Console Admin submits the request under Cyber productization in the Verification Portal; submissions cannot be edited or withdrawn, and each service or product needs its own application.

## Walking through the application

**Prepare four things first**

1. **Use the right account.** Approvals do not cross organizations, and Claude and Claude Console are separate organizations. Submit one application per organization from the Owner, Primary Owner (Claude), or Admin (Console); do not submit duplicates. Account emails cannot be changed later, so use your organization's domain.
2. **Gather verification documents.** Individuals need a physical ID; organizations need legal name, address, and registration number.
3. **Describe your security work clearly.** State what tasks you perform and how you plan to use Claude.
4. **Confirm account security readiness.** See the account security section below.

**Submit the application**

For direct Anthropic access (Claude, Claude Code, or API): sign in to the Verification Portal, choose "Cyber Verification Program", click Apply, complete the form, accept the terms, and submit.

For AWS, Google Cloud, or Azure: link your cloud accounts to the Portal first and confirm admin ownership (up to 10 GCP projects or AWS accounts), then apply through the same steps.

**Wait for review**

Target turnaround is 2 days for Defense and 2 weeks for Red Team (currently slower due to high demand). If your Red Team application qualifies only for the lower tier, Anthropic grants Defense first. Rejected applicants can reapply after 7 days—ideally with stronger evidence.

**Evidence required for Red Team Access**

Red Team reviews depend heavily on verifiable documentation. Meeting one row does not guarantee approval.

| Applicant type | Required documentation |
|---|---|
| Internal red team | Proof of an organizational security program: latest annual report security section, valid ISO/IEC 27001 certificate or SOC 2 Type II report, or a paid bug bounty program operating for at least 12 months (critical infrastructure operators may cite regulatory security obligations). Plus team name, lead, approximate headcount, confirmation of prior authorization for every test, and at least one of: offensive certifications (OSCP, GPEN, CREST Registered Tester), public team output (research or conference talks), or sanitized internal reports |
| Security or pentesting firm | At least one under the company name: CVE Numbering Authority listing, FIRST full membership, recent CVE acknowledgements, or testing accreditations (CREST, CHECK, FedRAMP 3PAO) |
| Smaller testing firm without the credentials above | All of the following: business registration at least 1 year old, public description of testing services, at least two testers holding offensive certifications, and sanitized statements of work, reports, or client references from the past 12 months |
| Government red team | Team name, lead, approximate headcount, confirmation of prior authorization, plus one of: certifications, public output, or sanitized reports |

**Tips to speed up verification**

- Link to independently verifiable public registries or accreditor pages. Where no public URL exists, upload complete, dated documents.
- Personal LinkedIn profiles and screenshots are usually insufficient. Company trust centers and service pages work for some criteria.
- Names on supporting documents must match the verified individual or organization.
- Every submitted link—including bug bounty profiles—must be publicly accessible.

## After approval: activation and usage limits

Approval does not turn on access automatically on most plans; admins must assign the program first:

- **Pro, Max, Ultra** (individual accounts): activates automatically.
- **Team:** applies to all members automatically, so Red Team or Specialized stays disabled if the team exceeds the seat cap.
- **Enterprise:** admins assign the program to custom roles.
- **Claude Console (API):** admins assign it to a workspace, and it cannot be the default workspace.

Usage rules vary by model. Mythos follows Fable's billing limits: Pro accounts can access Mythos only via usage credits; Max and Ultra accounts cap combined Mythos and Fable usage at half the weekly limit, counting toward standard usage before falling back to credits or other models. Cloud-partner Mythos access takes roughly 5 business days after approval.

Even after approval, legitimate security tasks may still hit false-positive refusals while Anthropic continues tuning classifiers.

## Account security: before and after February 28, 2027

Anthropic's [Security Requirements](https://support.claude.com/en/articles/17202708-cyber-verification-program-security-requirements) set **February 28, 2027** as the Cutoff Date (originally scheduled for December 15, 2026, then extended to February 28, 2027). Starting on that date, Defense Access accounts must meet stricter requirements, or CVP access will be temporarily turned off until compliance is restored.

| | Now through Feb 28, 2027 | Starting Feb 28, 2027 |
|---|---|---|
| MFA | Standard multi-factor authentication enabled | Phishing-resistant MFA required: FIDO2/WebAuthn security key, passkey, or smartcard/PIV |
| Disallowed methods | — | SMS, voice, email codes, authenticator-app OTPs, push approvals; email magic-link sign-in must be disabled |
| API keys | Allowed if stored in a password manager or secrets manager, scoped to one person or workload, kept out of source code, and rotated at least every 7 days | Long-lived or static credentials—including API keys—prohibited |
| Alternatives (individuals) | — | OAuth sign-in for Claude Code, Console, and claude.ai; Workload Identity Federation for programmatic access |

A passkey is a login credential unlocked by fingerprint or face recognition on your phone or password manager. Anthropic also reserves the right to cap Defense Access API key lifetimes at 7 days and disable static API keys at the Cutoff Date.

Start migrating programmatic workflows to Workload Identity Federation (short-lived tokens issued by your cloud or identity provider rather than a fixed key) ahead of the deadline.

What you can do tonight: add a passkey or hardware security key to the account you plan to apply with (or the Google / identity-provider account you sign in through) and disable email magic links. Switch existing API keys to OAuth sign-in, or put them on a weekly rotation until migrated.

## Limitations and caveats

- **Traffic is retained.** CVP traffic is retained so Anthropic can monitor for abuse; Mythos retains data for 30 days by default. Individual Defense Access does not support Zero Data Retention (ZDR)—anything you paste from client or internal scans is stored under those terms. Organizations with an existing Fable or Mythos ZDR exemption keep it under CVP. [Enterprise Frontier Safeguards](https://www.anthropic.com/news/enterprise-frontier-safeguards) offers an alternative that keeps monitoring data in the customer's own cloud, rolling out in phases starting fall 2026.
- **Defense Access still blocks multi-stage attack chains.** On CyScenarioBench (multi-stage cyberattack scenarios) with Opus 5.5, Defense Access blocked 46 of 50 runs mid-chain, whereas Red Team Access blocked 0 and completed 34. If your work is genuinely offensive testing, blocks signal a tier mismatch—apply for Red Team.
- **You can appeal false positives.** Anthropic provides a [false-positive report form](https://claude.com/form/cyber-block-false-positive-report-cvp-rejection-appeal).
- **Platform availability differs.** Claude Platform, Google Cloud Vertex AI, and Microsoft Foundry are supported; Amazon Bedrock is currently limited to customers eligible for Enterprise Frontier Safeguards.
- **Submitted applications cannot be edited.** Rejected applicants can reapply after 7 days, and Anthropic reserves the right to narrow or revoke access at any time.

## Frequently asked questions

**Still blocked after approval?** First verify that an admin assigned CVP to your Console workspace or Enterprise role, then confirm the task sits within your approved tier.

**Can Defense Access be upgraded?** Organizations can apply for a higher tier while retaining Defense Access during review.

**Can different departments hold different tiers?** Yes, though each Claude organization must apply separately. Within one organization, Console separates access by workspace and Enterprise by role; Team plans cannot split tiers across members.

**Can you add people after approval?** Yes, without reapplying—add them to the covered workspace or role within the seat cap. Red Team and Specialized allow only members of the teams listed in the application, and every user must meet that tier's security requirements.

## Bottom line

Most developers do not need CVP: writing code, reviewing your own repositories, and patching bugs work on a standard account. If you hit blocks, split defensive from offensive work—malware analysis, incident response, and exploit validation go to Defense Access (open to individuals), while authorized pentesting and offensive tooling require Red Team Access (organizations only). Set up passkeys on your account before applying so you are not locked out when the February 28, 2027 cutoff arrives.

## Changelog

- 2026-12-30: Updated the Defense Access security Cutoff Date per Anthropic's Help Center Security Requirements (extended from December 15, 2026 to February 28, 2027, with access paused if non-compliant), and added this English version with bidirectional links.

## References

- [Expanding the Cyber Verification Program — Anthropic](https://www.anthropic.com/news/cyber-verification-program)
- [Cyber Verification Program — Claude Help Center](https://support.claude.com/en/articles/14604842-cyber-verification-program)
- [Cyber Verification Program Security Requirements — Claude Help Center](https://support.claude.com/en/articles/17202708-cyber-verification-program-security-requirements)
- [Claude Mythos — Anthropic](https://www.anthropic.com/claude/mythos)
- [Developing Enterprise Frontier Safeguards with our customers — Anthropic](https://www.anthropic.com/news/enterprise-frontier-safeguards)
- [Verification Portal — Anthropic](https://portal.anthropic.com/programs/cvp)
