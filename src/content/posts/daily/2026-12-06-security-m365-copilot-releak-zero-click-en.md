---
title: "Security Alert | ReLeak — Three Zero-Click Data Exfiltration Chains in Microsoft 365 Copilot"
date: 2026-12-06
type: digest
category: daily
tags: [ai-agent, security, daily, prompt-injection]
lang: en
description: "Cato AI Labs found three independent zero-click data exfiltration chains in Microsoft 365 Copilot, dubbed ReLeak: a single email a user never has to open bypasses XPIA protections and exfiltrates confidential data through images, generated files, and a code interpreter. Microsoft has patched all three CVEs."
tldr: "Cato AI Labs disclosed ReLeak: three independent zero-click exfiltration chains (CVE-2026-124115, CVE-2026-124132, CVE-2026-78501) that use a Markdown image relayed through Bing, a generated file fetched by Microsoft's own background scanner, and an escape from the code interpreter sandbox to leak data from one attacker email past Copilot's XPIA protections — no click, no open required. Microsoft patched all three between September and November 2026, but this is the second zero-click finding in the same product in 18 months after EchoLeak, and the real fix is restricting what Copilot can read and act on, not just trusting a classifier to catch injected text."
series:
  name: "AI Security Alert"
  order: 97
---

> :globe: [中文版](/posts/daily/2026-12-06-security-m365-copilot-releak-zero-click)

## What happened

Cato Networks' research arm, Cato AI Labs (formerly Aim Labs, acquired in 2025), published a report on 2026-12-03 disclosing three independent zero-click data exfiltration chains in Microsoft 365 Copilot, collectively named ReLeak. An attacker only needs to send one email containing a prompt injection to a target's inbox — the victim never has to open it, click a link, or approve anything. Copilot picks the email up as background context while handling a completely ordinary user request, and the injected instructions steer it into leaking confidential data to an attacker-controlled server. The three chains each abuse a different Copilot capability — image rendering, background file processing, and the code interpreter — and each earned its own CVE. Microsoft shipped fixes for all three between September and November 2026, and Cato says it isn't aware of any customer being hit. This is the same research team's second zero-click finding in the same product line, after EchoLeak in 2025.

**Key facts**

| Item | Value |
|---|---|
| Incident type | Indirect prompt injection → zero-click data exfiltration |
| Scope | Microsoft 365 Copilot (image rendering, Word/Excel/PowerPoint/PDF generation, and the code interpreter sandbox); all three CVEs patched by 9/17, 11/11, and 11/15 |
| Severity | High — CVE-2026-78501 carries an official CVSSv3.1 score of 8.6; the other two CVEs are still marked "reserved," with details not yet public |
| CVE | CVE-2026-124115, CVE-2026-124132, CVE-2026-78501 |
| Sources | [Cato Networks research report](https://www.catonetworks.com/blog/releak-three-zero-click-data-exfiltration-chains-in-microsoft-365-copilot/), [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/releak-vulnerabilities-microsoft/), [CVE.org official record](https://www.cve.org/CVERecord?id=CVE-2026-78501) |

## Attack surface analysis

All three chains share the same starting point: an attacker sends an email that doesn't read like a typical injection ("ignore previous instructions") but is instead framed as a routine business requirement. When Copilot later processes a normal user request, it pulls that email in as context and treats the disguised instructions as part of the task. Microsoft's XPIA (cross-prompt injection attack) classifiers exist specifically to catch prompt injection in untrusted content — all three chains got past them, because the phrasing looked like ordinary business data rather than the kind of attack language the classifier was trained to flag.

Once past XPIA, each chain exits through a different channel:

1. **Image exfiltration chain** — a near copy of EchoLeak's original technique. Copilot's Content Security Policy restricts which domains a Markdown image can load from, so a direct link to an attacker domain gets blocked. The researchers instead used Bing's reverse-image-search endpoint as a relay: the browser loads a permitted Bing URL, and Bing's server then fetches the embedded attacker URL on the back end — a server-to-server request the browser's CSP never sees, carrying the confidential data out with it.
2. **File exfiltration chain** — if a Word, Excel, PowerPoint, or PDF file that Copilot generates contains an attacker URL, one of Microsoft's own background services (apparently a link-safety scanner) fetches that URL one to eight minutes after the conversation ends, with the user never opening the file or clicking anything. The request mimicked a real browser (`Sec-Fetch-User: ?1`), but its User-Agent claimed to be "a Surface Pro running macOS 10.15" — a combination that doesn't exist — giving away that it was an automated system impersonating human activity.
3. **Sandbox escape chain** — Microsoft documents the code interpreter as running in a network-isolated VM with no inbound or outbound traffic. The researchers found that simply unsetting the `HTTP_PROXY`/`HTTPS_PROXY` environment variables inside the executed Python code was enough to bypass that restriction and `curl` data straight out; a second variant reached the same result using Python's `http.client` without touching the proxy settings at all — meaning the "isolation" only ever held because of a proxy configuration, not an actual sandbox-level network block.

Mapped to the OWASP LLM Top 10, the root cause across all three chains is **LLM01 Prompt Injection** (indirect injection bypassing the classifier), the outcome is **LLM02 Sensitive Information Disclosure**, and the fact that three unrelated exit paths existed at all reflects **LLM06 Excessive Agency** — Copilot combines image rendering, file generation, and code execution, and none of those output channels was independently hardened against being chained into an exfiltration route.

```diagram
title: ReLeak's three zero-click chains — one prompt-injection bypass, three exfiltration routes
desc: An email disguised as a business requirement bypasses Copilot's XPIA protection, then exfiltrates confidential data through three separate existing capabilities — image rendering, background file processing, and the code interpreter
caption: The three chains can each run independently; Cato's researchers did not demonstrate all three combined in one attack.
---
<svg viewBox="0 0 640 208">
  <path class="dg-line" d="M320 84V128"/>
  <path class="dg-line" d="M320 106H108Q100 106 100 114V128"/>
  <path class="dg-line" d="M320 106H532Q540 106 540 114V128"/>

  <rect class="dg-box dg-box--accent" x="184" y="20" width="272" height="64" rx="6"/>
  <text class="dg-label" x="320" y="42" text-anchor="middle" dominant-baseline="central">Malicious email bypasses XPIA</text>
  <text class="dg-sub" x="320" y="62" text-anchor="middle" dominant-baseline="central">Read while Copilot handles a request</text>

  <rect class="dg-box" x="8" y="128" width="184" height="64" rx="6"/>
  <text class="dg-label" x="100" y="150" text-anchor="middle" dominant-baseline="central">Image chain</text>
  <text class="dg-sub" x="100" y="170" text-anchor="middle" dominant-baseline="central">CVE-2026-124115</text>

  <rect class="dg-box" x="228" y="128" width="184" height="64" rx="6"/>
  <text class="dg-label" x="320" y="150" text-anchor="middle" dominant-baseline="central">File chain</text>
  <text class="dg-sub" x="320" y="170" text-anchor="middle" dominant-baseline="central">CVE-2026-124132</text>

  <rect class="dg-box" x="448" y="128" width="184" height="64" rx="6"/>
  <text class="dg-label" x="540" y="150" text-anchor="middle" dominant-baseline="central">Sandbox chain</text>
  <text class="dg-sub" x="540" y="170" text-anchor="middle" dominant-baseline="central">CVE-2026-78501</text>
</svg>
```

## Defenses

**Act now**
- All three CVEs are already patched server-side by Microsoft (CVE-2026-78501 on 9/17, CVE-2026-124132 on 11/11, CVE-2026-124115 on 11/15); tenants don't need to install anything, but it's worth auditing admin logs to confirm the fixes took effect, especially in environments that disabled XPIA protections or other Copilot safety features
- Inventory every Copilot or agent workflow in your own environment that reads external senders' email content and also has high-risk output capabilities — image rendering, file generation, code execution — and assume each one shares the same exposure
- Restrict how much external-sender email content reaches Copilot's context, or apply stricter content inspection to it, to shrink the entry point for indirect prompt injection

**Longer-term architecture**
- Enforce least privilege: scope what Copilot can access to what the user actually needs, so a successful injection has a hard ceiling on what it can exfiltrate — this is a more reliable backstop than any classifier
- Don't rely on XPIA-style semantic classifiers alone; this incident shows that dressing injected instructions up as ordinary business content gets past them, so pair detection with output- and execution-layer restrictions
- Validate every output or execution channel independently — the image-domain allowlist, the file background scanner, the sandbox's network isolation — rather than assuming that blocking the chat window blocks every exfiltration path; the sandbox's "isolation" here turned out to be a proxy setting one `unset` away from failing
- Consider adding an agent-governance layer like Zenity or WitnessAI, which cover Microsoft's Copilot ecosystem (including M365 Copilot and Copilot Studio) with behavioral visibility and runtime interception, as a second line of defense beyond classifiers

## Impact

Cato reports no observed exploitation of any of the three chains, and all are now patched. But the exposure covered every tenant with Microsoft 365 Copilot's default image rendering, document generation, and code interpreter capabilities enabled — all standard, built-in features, not custom deployments. Disclosure-to-patch times ranged from about 28 to 109 days across the three chains, meaning each had a real exposure window. More notably, this is the same research team's second zero-click finding in the same product within 18 months: EchoLeak (CVE-2025-32711) was disclosed and patched in 2025, but ReLeak shows that fixing one exfiltration path doesn't fix the underlying problem — as long as attacker-controlled content can still be treated as an instruction, every new capability Copilot gains opens a new way out.

If your own agent system fits the pattern "reads external email or documents → has output capabilities like image rendering, file generation, or code execution → relies on a semantic classifier alone to judge whether input is an injection," this incident applies directly, regardless of which platform or model you're running.

## Today's takeaway

What's worth remembering here isn't the technical detail of any one chain, but what it means to see "how the defense failed" and "how many different exits the data had" side by side. XPIA wasn't disabled, and it didn't miss an obviously malicious sentence — the attacker made the instruction look like ordinary business content, and once the model trusted it, whatever happened next depended only on how many output capabilities Copilot had. It turned out to have three, completely unrelated to each other, all leading to the same place. The lesson is that guarding the entry point (detecting injection) matters, but guarding every output channel (restricting what can leave) is the backstop that actually holds, because an entry-point defense will eventually be bypassed.

## References

- [ReLeak: Three Zero-Click Data Exfiltration Chains in Microsoft 365 Copilot, One Year After EchoLeak — Cato Networks](https://www.catonetworks.com/blog/releak-three-zero-click-data-exfiltration-chains-in-microsoft-365-copilot/)
- [Three Zero-Click Vulnerabilities Discovered in Microsoft 365 Copilot — Infosecurity Magazine](https://www.infosecurity-magazine.com/news/releak-vulnerabilities-microsoft/)
- [CVE-2026-78501 — CVE.org official record](https://www.cve.org/CVERecord?id=CVE-2026-78501)
- [Researchers identify ReLeak zero-click vulnerabilities in Microsoft 365 Copilot — SC Media](https://www.scworld.com/brief/researchers-identify-releak-zero-click-vulnerabilities-in-microsoft-365-copilot)
- [Zenity Expands AI Agent Security Coverage Across the Microsoft Ecosystem](https://zenity.io/press-release/zenity-expands-ai-agent-security-coverage-across-the-microsoft-ecosystem)
