---
title: "AI Agent Monthly Report, November 2026: Agent Security Moves From Known CVEs to Finding Its Own 0-Days, Protocol-Layer Auth Becomes the New Break-In Point"
date: 2026-12-06
category: daily
type: digest
tags: [ai-agent, monthly, daily]
lang: en
description: "Three threads from November: autonomous attack agents independently confirmed by three separate threat-intel teams, a Cairn agent finding an undisclosed 0-day on its own in 11 minutes, and two MCP protocol-layer auth vulnerabilities breaking in the same month; model pricing keeps converging on paper, but promo expirations and model retirements are quietly widening the gap at the low end; Anthropic completed the largest IPO on record. Includes month-over-month metrics, a review of past claims, one correction, and four things to check in December."
tldr: "In November, Google, Amazon, and Unit 42 each independently confirmed that unattended autonomous attack agents are now showing up in real intrusions, and a Cairn agent found an undisclosed 0-day on its own in 11 minutes — CISA has already added it to the KEV catalog. The MCP protocol layer broke twice in the same month on authentication. Model pricing looks like it keeps converging, but promo expirations and model retirements quietly doubled to quadrupled real spend on mini/nano tiers. Anthropic priced its IPO at $83 a share on 11/18, the largest on record."
series:
  name: "AI Agent Monthly Report"
  order: 2
---

> :globe: [中文版](/posts/daily/2026-12-06-ai-agent-monthly-2026-11)

## The Bottom Line

If you do one thing this month, go audit every MCP server your team talks to and check whether OAuth token audience (or client ID) validation is actually turned on — don't just check whether you're using an official or well-known package. Two protocol-layer vulnerabilities broke in the last two weeks of November, and in both cases the problem wasn't the model being clever or not. It was this one basic identity check not being done. In one case, the gap between when the CVE was publicly disclosed and when it was actually patched was nearly five months — a clean version number doesn't mean no risk.

## Monthly Metrics

| Category | October (30 days of data) | November (29 days of data, missing 11/1) | Daily average |
|---|---|---|---|
| All items collected | 907 | 929 | 30.2 → 32.0 |
| Regulation | 110 | 151 | 3.7 → 5.2 |
| Vendor updates | 142 | 148 | 4.7 → 5.1 |
| Funding | 110 | 118 | 3.7 → 4.1 |
| Security incidents | 103 | 87 | 3.4 → 3.0 |
| Model releases | 57 | 50 | 1.9 → 1.7 |
| Acquisitions | 30 | 19 | 1.0 → 0.7 |
| Pricing changes | 10 | 10 | 0.3 → 0.3 |

This table counts what this site collected, not what actually happened. The regulation category jumped sharply (110 → 151, +37%), but as this report's fact-checking found, neither US nor EU regulators had actually moved to a formal proceeding or penalty by the end of November (see Past Claims in Review below) — so the rise in collected items can't be read directly as "US/EU regulatory action accelerated." It's more likely driven by scattered regulatory news from various countries (including China's proposed export controls and Taiwan's FSC security-chief meeting). Security-incident collections fell (103 → 87), but this month's three biggest security stories — autonomous attack agents, Cairn finding a 0-day, and the MCP protocol-layer vulnerabilities — were all disclosed in the second half of November, while the underlying activity mostly happened in August through October. This table counts "disclosures collected," not "when things happened." On company visibility, OpenAI was still mentioned most often (79 times), followed by Google (53) and Microsoft (40), with Anthropic and Alibaba-Qwen tied for fourth (38 each).

## Thread 1: Agent Security Moves From "Known Vulnerabilities Weaponized Automatically" to "Finding an Undisclosed 0-Day on Its Own," and Protocol-Layer Auth Becomes the New Break-In Point

October's story was threat actors using LLMs to speed up turning already-public CVEs into working exploits. Three independent threat-intel reports in November pushed that story one step further: autonomous agents aren't just accelerating known-vulnerability weaponization — they can find vulnerabilities that were never documented at all.

- **11/12**: Palo Alto Networks' Unit 42 [disclosed](https://unit42.paloaltonetworks.com/cairn-framework-ai-autonomous-attacks/) that a cluster it tracks as CL-STA-1238 used a customized fork of the open-source pentesting framework Cairn (wired to Zhipu GLM and DeepSeek models) to run 25 operations against at least 19 organizations across semiconductors, US defense policy, and civil society between August and September, with individual operations lasting 20 minutes to more than 50 hours. Ten organizations had confirmed unauthorized access or data exfiltration. Unit 42 assessed China-nexus intelligence motives with moderate confidence; the exploited weaknesses were mostly old auth bypasses, weak passwords, and exposed cloud APIs — its conclusion: "autonomous AI raises the volume and coverage of exploitation, but not its complexity."
- **11/16**: Google's threat intelligence team (GTIG) [published a report](https://cloud.google.com/blog/topics/threat-intelligence/agentic-threat-activity-crosses-a-significant-threshold/) describing the first case it observed of threat actors using a fully automated framework, `exploit_agent`, to run the entire "diff patched vs. unpatched code → find the flaw → write an exploit → execute it automatically" pipeline with no human in the loop, targeting French media and education sites.
- **11/20**: Amazon's threat intelligence team [disclosed](https://aws.amazon.com/blogs/security/chinese-nexus-actors-cairn-ai-agents-found-a-zero-day-on-their-own/) that between 9/8 and 9/10, a publicly exposed, unauthenticated Cairn server left its entire operational log visible. The operator gave agents only minimal goals like "obtain shell access." In one operation, an agent went from mapping the API of the medical-imaging annotation server MONAI Label to arbitrary file writes in about 11 minutes, then gained root — a path-traversal flaw with no prior corresponding patch record anywhere, which Amazon assessed with high confidence to be a genuine zero-day. After being notified, the MONAI Label team published a [security advisory](https://github.com/Project-MONAI/MONAILabel/security/advisories/GHSA-qc22-rmgc-vg94). The same report also describes a 16-hour, 148-step attack against one university's Redis server and a 6-plus-hour attempt with more than 30,000 credential combinations against another university's GPU server — the agent kept adjusting tactics around the clock without sleeping or clocking off, but neither attack succeeded.
- **11/23**: CISA added the related vulnerability to its Known Exploited Vulnerabilities (KEV) catalog.

The protocol layer itself broke on authentication twice in the same month. Security firm Noma Security had reported, back on 6/30, a zero-authentication flaw in the MCP Bridge of the open-source agent orchestration platform Ruflo (formerly Claude Flow, with 80,000+ GitHub stars); Ruflo patched it that same day, but [CVE-2026-59726's number and advisory weren't publicly disclosed until 11/24](https://github.com/ruvnet/ruflo/security/advisories/GHSA-c4hm-4h84-2cf3) — nearly five months during which no scanning tool had anything to match against. The flaw let attackers get a container shell with a single unauthenticated request, steal every LLM provider key, and write forged "compliance rules" into the agent's learning store, AgentDB; upgrading alone doesn't clear data already poisoned that way. AWS officially disclosed on 10/27 that its open-source [API MCP Server (CVE-2026-115413)](https://aws.amazon.com/security/security-bulletins/2026-152-aws/) only validated a token's signature, issuer, and expiry in OAuth mode — not its audience — so a token issued to a different application in the same tenant would still be accepted. [Newsweek reported on 11/25](https://www.newsweek.com/anthropic-ethical-hackers-exposed-security-flaws-12768208) that security firm Alt Security used an AI tool to find dozens of MCP-related vulnerabilities in three days, of which only five have so far completed disclosure and received a CVE.

```diagram
title: Disclosure timeline for three threat-intel reports and two MCP protocol-layer vulnerabilities in November
desc: The underlying activity behind the three reports mostly happened August through October — November was the "disclosure month," not the "happened month." The actual patch dates for both MCP protocol vulnerabilities also predate their public disclosure.
caption: Dates are when each report, advisory, or news story was publicly disclosed; see References below.
---
<svg viewBox="0 0 760 260">
  <path class="dg-axis" d="M48 134H700"/>
  <path class="dg-axis" d="M90 134V140M220 134V140M350 134V140M460 134V140M560 134V140M660 134V140"/>
  <text class="dg-small" x="90" y="156" text-anchor="middle" dominant-baseline="central">11/12</text>
  <text class="dg-small" x="220" y="156" text-anchor="middle" dominant-baseline="central">11/16</text>
  <text class="dg-small" x="350" y="156" text-anchor="middle" dominant-baseline="central">11/20</text>
  <text class="dg-small" x="460" y="156" text-anchor="middle" dominant-baseline="central">11/23</text>
  <text class="dg-small" x="560" y="156" text-anchor="middle" dominant-baseline="central">11/24</text>
  <text class="dg-small" x="660" y="156" text-anchor="middle" dominant-baseline="central">11/25</text>

  <g>
    <line class="dg-rule" x1="90" y1="78" x2="90" y2="128"/>
    <circle class="dg-dot" cx="90" cy="134" r="4"/>
    <text class="dg-label" x="90" y="44" text-anchor="middle" dominant-baseline="central">Unit 42: Cairn</text>
    <text class="dg-sub" x="90" y="64" text-anchor="middle" dominant-baseline="central">CL-STA-1238, 25 operations</text>
  </g>
  <g>
    <line class="dg-rule" x1="220" y1="166" x2="220" y2="186"/>
    <circle class="dg-dot" cx="220" cy="134" r="4"/>
    <text class="dg-label" x="220" y="200" text-anchor="middle" dominant-baseline="central">Google: exploit_agent</text>
    <text class="dg-sub" x="220" y="220" text-anchor="middle" dominant-baseline="central">Fully automated, no human in the loop</text>
  </g>
  <g>
    <line class="dg-rule" x1="350" y1="78" x2="350" y2="128"/>
    <circle class="dg-dot dg-dot--accent" cx="350" cy="134" r="6"/>
    <text class="dg-label" x="350" y="44" text-anchor="middle" dominant-baseline="central">Amazon: Cairn 0-day</text>
    <text class="dg-sub" x="350" y="64" text-anchor="middle" dominant-baseline="central">MONAI Label, root in 11 minutes</text>
  </g>
  <g>
    <line class="dg-rule" x1="460" y1="166" x2="460" y2="186"/>
    <circle class="dg-dot" cx="460" cy="134" r="4"/>
    <text class="dg-label" x="460" y="200" text-anchor="middle" dominant-baseline="central">CISA adds to KEV</text>
  </g>
  <g>
    <line class="dg-rule" x1="560" y1="78" x2="560" y2="128"/>
    <circle class="dg-dot" cx="560" cy="134" r="4"/>
    <text class="dg-label" x="560" y="44" text-anchor="middle" dominant-baseline="central">Ruflo CVE publicly disclosed</text>
    <text class="dg-sub" x="560" y="64" text-anchor="middle" dominant-baseline="central">Actually patched 6/30-7/1</text>
  </g>
  <g>
    <line class="dg-rule" x1="660" y1="166" x2="660" y2="186"/>
    <circle class="dg-dot" cx="660" cy="134" r="4"/>
    <text class="dg-label" x="660" y="200" text-anchor="middle" dominant-baseline="central">Newsweek: MCP vuln report</text>
    <text class="dg-sub" x="660" y="220" text-anchor="middle" dominant-baseline="central">AWS actually patched 10/27</text>
  </g>
</svg>
```

**The discount**: all three threat-intel reports were disclosed in November, but the underlying attack activity mostly happened August through October — November was the "disclosure month," not the "happened month." Amazon's and Unit 42's attributions are both only moderate-to-high confidence assessments, not confirmations; in Amazon's case, only the MONAI Label operation actually succeeded — the other two attacks, running 16 and 6-plus hours, both failed. AWS's MCP vulnerability has "no evidence it was actually exploited" — it came from a coordinated disclosure by researchers.

**What you can do**: inventory every externally exposed MCP server, especially ones using OAuth, and check whether audience or client ID validation is actually configured — don't just check the version number. Teams that have used Ruflo or claude-flow should, beyond upgrading, also audit AgentDB or other memory stores for "rules" that weren't written by anyone on the team. Taiwan's financial sector can look to two recent FSC documents: the 11/12 security-chief liaison meeting, which brought together 76 financial institutions and put agentic-AI security management and AI-driven attack risk on the agenda for discussion, and the FSC's 11/30 written report to the Legislative Yuan's Finance Committee, which explicitly required all financial institutions to complete a self-assessment against 14 enhancement measures by year-end, covering exposure reduction and identity/key and third-party component controls. That's something with a concrete deadline you can schedule now.

## Thread 2: Model Pricing Keeps Converging on Paper, but Promo Expirations and Model Retirements Are Quietly Widening the Gap at the Low End

October's story was that some big customers started switching models, with price as a major reason. November's twist: flagship-tier pricing really is converging, but behind the headlines, actual spend at the low end is going up.

- **11/10**: Google made Gemini 4 Carbon generally available to paying developers and businesses (on 10/28 it had only gone to invited security defenders and trusted partners). The $2/$10 (per million input/output tokens) intro price only held through 11/30; as of 12/1 it's standard pricing at $4/$20 — confirmed directly against Google's live pricing page at the time of this fact-check, matching Claude Opus 5.5's price.
- GPT-6.1 Sol and Claude Sonnet 5.5 are both $2/$10 (cross-checked against four independent pricing trackers, all consistent; see References), making the switching cost between these two companies' mid-tier models technically zero.
- Gemini 4 Argon's (launched 10/13) intro price was likewise $2/$10, and it **doubled to $4/$20 right on schedule on 12/1** — also confirmed directly on Google's live pricing page.
- **12/11**: Per OpenAI's official [deprecations page](https://developers.openai.com/api/docs/deprecations), the entire GPT-5 and o3 family will be shut down. The size of the price cut varies wildly by tier: `gpt-5-pro` ($15/$120) and `o3-pro` ($20/$80) both move to `gpt-6.2-sol`'s pro mode at a flat $2/$10 — down 87% to 92% — but `gpt-5-mini` ($0.25/$2) moving to `gpt-6.1-terra` ($1/$5) means input goes up 4x and output 2.5x; `gpt-5-nano` ($0.05/$0.40) moving to `gpt-6-luna` ($0.10/$0.50) is also up 2x/1.25x. Easiest to miss: plain `gpt-5` ($1.25/$10) moving to `gpt-6.2-sol` ($2/$10) actually raises input by 60%.

**The discount**: headlines about "generation upgrades" usually only talk about the cuts at the flagship and Pro tiers, but the mini/nano tiers commonly used for high-volume, low-cost tasks like customer-service classification and content moderation actually went up 2x to 4x in real spend during this transition. Promo expirations follow the same logic: once Carbon's and Argon's intro periods ended, the bill simply doubled — but unless you manually compare old and new prices, all you see is a headline about "now available" or "price cut."

**What you can do**: list out the model IDs you're actually billed under, and test replacement models before 12/11, especially for high-volume mini/nano calls — don't wait for an auto-redirect notice to discover your costs quietly went up 2 to 4x. When evaluating middleware layers like LiteLLM or OpenRouter, remember that Thread 1 above showed this kind of middleware is itself an attack target — abstracting away model choice doesn't substitute for basic security hygiene like key rotation and authentication.

## Thread 3: Anthropic Completes the Largest IPO on Record, Priced at $83/Share on 11/18, Above Its Marketed Range, Closing Up 17% Against a Falling Market

On 10/26, Anthropic publicly filed its S-1, applying to list on Nasdaq under ticker ANT. On 11/10 the roadshow launched, marketing a range of $70 to $78 a share for 825 million shares. On 11/18, the same day the SEC declared the registration effective, [Anthropic's official announcement](https://www.anthropic.com/news/anthropic-prices-initial-public-offering) set the price at $83 a share — above the marketed range — and upsized the offering to 980 million shares (956,351,354 sold by the company itself, 23,648,646 by existing stockholders), raising $81.3 billion. On 11/19, trading began on the Nasdaq Global Select Market under ANT, opening at $111.50 (up 34% from the offer price), touching an intraday high of $115.10 — briefly pushing the fully diluted market cap above $2 trillion — before closing at $97.17, up 17.1%. More than 846 million shares changed hands that day, surpassing SpaceX's 522 million on its own debut day this June, making ANT the most actively traded stock on Nasdaq that session.

**The discount**: the stock's gain narrowing from a 34% opening pop to a 17.1% close suggests demand above $83 wasn't unlimited; the Nasdaq composite fell more than 2% that same day, so this was a rally against the broader market — but that doesn't mean the pattern repeats going forward. More fundamentally, Anthropic's own amended S-1, filed 11/2, shows the company is still unprofitable: third-quarter revenue was about $17 billion, up 47% sequentially, a clear slowdown from 144% sequential growth in the second quarter, and the company disclosed nearly $900 billion in compute spending commitments. The $1.5 trillion valuation rests on the assumption that growth doesn't decelerate any further.

**Disclosure**: the Claude model that drafted this report was made by Anthropic, which is the subject of Thread 3 and party to some of the security disclosures referenced in Thread 1 — weigh accordingly.

**What you can do**: this IPO won't immediately change the Claude API's terms of service or pricing commitments, but it does mean Anthropic will now have to regularly disclose, in public 10-Qs and 10-Ks, the kind of compute-commitment and capacity detail that used to be visible only to private investors. Teams in Taiwan already using or planning to adopt Claude can treat tracking these public filings as a new, earlier way to anticipate future price increases or supply constraints — rather than relying only on official announcements after the fact.

## Past Claims in Review

Four things were flagged for verification by the end of November in October's report. Filling them in one by one:

| Last month's question | Status at end of November | Basis |
|---|---|---|
| Did Gemini 4 Carbon get a public API by 11/30? | **Confirmed true** | Google made it generally available to paying developers and businesses starting 11/10; at the time of this fact-check, Google's live pricing page already showed the standard $4/$20 price |
| Did Argon's promo pricing double from $2/$10 to $4/$20 on schedule on 12/1? | **Confirmed true** | Checked directly against Google's live pricing page: Argon's standard price is now $4/$20, intro period over |
| Did the EU AI Office move from information requests to a formal procedure against OpenAI/Anthropic by 11/30? Did the FTC publicly bring charges or reach a settlement? | **Not confirmed** | EU: as of the European Commission's 11/25 briefing, OpenAI and Anthropic had each replied to two rounds of information requests, and the AI Office was still assessing the replies; Bloomberg's 12/4 report that the EU "plans" to open formal proceedings came after this report's verification window, and remains only a plan, not an opening. FTC: civil investigative demands and executive-testimony demands were issued in October, and the US House Oversight Committee held a hearing on this on 11/25, but there was no public charge or settlement as of 11/30 |
| Did a summary of comments or draft guidance get published after Taiwan's FSC agentic-AI security consultation closed for comment on 11/12, by 11/30? | **Not confirmed** | The comment period closed 11/12, but what was published on 11/12-13 was a security-chief liaison meeting summary (exchanging views, requiring a year-end self-assessment against 14 enhancement measures) — not a summary of consultation comments or draft guidance; as of this fact-check (12/6), no formal summary document or draft guidance has been found |

## What We Got Wrong

While fact-checking Thread 3, we found that the [11/20 weekly review](/posts/daily/2026-11-20-weekly-review-en) reported the roadshow's marketed range for Anthropic's IPO as if it were the final price. The original has been corrected, with a correction note added at the end. This fact-check's scope was limited to the numbers cited in the three threads and the corresponding primary sources referenced in this month's four weekly reviews — it is not a re-check of every daily post from November.

| Location | Originally said | Should be |
|---|---|---|
| [11/20 weekly review](/posts/daily/2026-11-20-weekly-review-en) | "priced 825 million Class A shares at $70–78 each... began trading on Nasdaq on 11/18" | $70–78 and 825 million shares were the marketed range from the 11/10 roadshow; the final pricing was $83/share on 11/18, with the offering upsized to 980 million shares. Source: [Anthropic's official announcement](https://www.anthropic.com/news/anthropic-prices-initial-public-offering) |

## Four Things to Check in December

1. **OpenAI's 12/11 shutdown deadline**: after the entire GPT-5/o3 family is retired on schedule, does a concrete case emerge of a business getting hit by the mini/nano price increase without noticing, or does OpenAI announce a mitigation (an extended deadline or a discount) before the deadline?
2. **Ruflo/claude-flow poisoning audits**: after CVE-2026-59726's disclosure, is any instance that was previously exposed under the default config confirmed to still have poisoned data in AgentDB — or, conversely, does any vendor publicly report "audited and confirmed clean"?
3. **Cairn/MONAI Label follow-up**: after CISA's KEV listing, does a second real intrusion exploiting the same vulnerability get disclosed by the end of December, or does the MONAI Label project publish an upgrade rate for the patch?
4. **The EU AI Office's formal proceeding**: does Bloomberg's 12/4-reported "plan to open formal proceedings" actually open by the end of December, or does it slip to January as the report suggested it might?

## Methods and Limitations

- **Period covered**: 2026-11-01 to 11-30, Taipei time. Published on the 6th day after month-end; fact-checking and some supporting evidence drew on early-December data.
- **Data scope**: 956 raw signals from `src/data/daily-signals/` for November, deduplicated to 929; the file for 11/1 is missing.
- **Deduplication**: merged to 929 by URL and title similarity; 17 were cross-day duplicates of the same event. The same event covered in a different language or under a different headline doesn't get merged, so the table says "collected," not "events."
- **What we couldn't read**: paywalled sources like The Information and the FT weren't cited directly this month; Bloomberg's 12/4 report on the EU's formal proceeding was only accessed through public secondhand coverage, which is flagged as such in Past Claims in Review and falls outside this report's verification window.
- **Bias**: sources skew toward English-language media, major US labs, and threat-intel vendors' own blogs; Chinese-language sources are concentrated around Taiwan's FSC and media coverage of it. Thread selection reflects this site's focus on agents, not the whole AI industry.
- **AI involvement**: this report was drafted by Claude from this site's data and public sources, then revised after independent fact-checking and structural review passes. Claude's maker, Anthropic, is the subject of Thread 3 and party to some of the security disclosures referenced in Thread 1 — weigh accordingly.

## References

- [Unit 42: Attackers Use Autonomous AI to Target Semiconductor, Defense and Civil Society Sectors](https://unit42.paloaltonetworks.com/cairn-framework-ai-autonomous-attacks/)
- [Google Cloud Blog: GTIG AI Threat Tracker — exploit_agent](https://cloud.google.com/blog/topics/threat-intelligence/agentic-threat-activity-crosses-a-significant-threshold/)
- [Amazon Security Blog: Chinese-nexus actor's Cairn AI agents found a zero-day on their own](https://aws.amazon.com/blogs/security/chinese-nexus-actors-cairn-ai-agents-found-a-zero-day-on-their-own/)
- [MONAI Label security advisory GHSA-qc22-rmgc-vg94](https://github.com/Project-MONAI/MONAILabel/security/advisories/GHSA-qc22-rmgc-vg94)
- [Noma Security: RufRoot — The MCP Bridge Vulnerability (CVE-2026-59726)](https://noma.security/noma-labs/rufroot-the-mcp-bridge-vulnerability-that-turns-agents-into-rogue-admins-cve-2026-59726)
- [GitHub Security Advisory GHSA-c4hm-4h84-2cf3 — Ruflo MCP Bridge](https://github.com/ruvnet/ruflo/security/advisories/GHSA-c4hm-4h84-2cf3)
- [AWS Security Bulletin 2026-152-AWS — CVE-2026-115413](https://aws.amazon.com/security/security-bulletins/2026-152-aws/)
- [Newsweek: Ethical Hackers Uncover Security Flaws in AI Tools Using Anthropic-Pioneered Protocol](https://www.newsweek.com/anthropic-ethical-hackers-exposed-security-flaws-12768208)
- [Security Alert: Ruflo MCP Bridge unauthenticated remote code execution](/posts/daily/2026-11-26-security-ruflo-mcp-bridge-rce-en)
- [Security Alert: AWS API MCP Server OAuth token audience validation bypass](/posts/daily/2026-11-27-security-aws-api-mcp-oauth-audience-bypass-en)
- [OpenAI: API deprecations official page](https://developers.openai.com/api/docs/deprecations)
- [Google: Gemini API pricing official page](https://ai.google.dev/gemini-api/docs/pricing)
- [GPT-6.1 Sol vs Claude Sonnet 5.5: Same $2/$10 — Synthor AI pricing tracker](https://synthorai.io/blog/gpt-6-1-sol-vs-sonnet-5-5)
- [Anthropic prices initial public offering — official announcement](https://www.anthropic.com/news/anthropic-prices-initial-public-offering)
- [Anthropic launches roadshow for proposed initial public offering — official announcement](https://www.anthropic.com/news/roadshow-launch)
- [CNBC: Anthropic IPO live updates](https://www.cnbc.com/2026/11/19/anthropic-ipo-ant-live-updates.html)
- [Reuters (via Investing.com): Anthropic revenue growth slows ahead of IPO](https://www.investing.com/news/stock-market-news/anthropics-quarterly-loss-shrinks-revenue-jumps-ahead-of-blockbuster-ipo-4992139)
- [The Motley Fool: Anthropic's Q3 revenue growth slowed sharply](https://www.fool.com/investing/2026/11/02/anthropic-just-released-updated-numbers-ahead-of-its-nov-ipo-its-operating-profit-vanished/)
- [CISA: Adds Two Known Exploited Vulnerabilities to Catalog (2026-11-23)](https://www.cisa.gov/news-events/alerts/2026/11/23/cisa-adds-two-known-exploited-vulnerabilities-catalog)
- [Taiwan FSC: press release on the Agentic AI Security Consultation Document for the Financial Industry (in Mandarin)](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202610130003&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0%2C2)
- [Taiwan FSC security-chief meeting press release, via UDN (in Mandarin)](https://money.udn.com/money/amp/story/5613/9877540)
- [FSC steps up AI-attack defenses, via UDN, 11/30 Legislative Yuan report (in Mandarin)](https://udn.com/news/story/7239/9906522)
- [AI Agent Monthly Report, October 2026](/posts/daily/2026-11-07-ai-agent-monthly-2026-10-en)
- [AI Agent Weekly Review — 2026-11-06](/posts/daily/2026-11-06-weekly-review-en)
- [AI Agent Weekly Review — 2026-11-13](/posts/daily/2026-11-13-weekly-review-en)
- [AI Agent Weekly Review — 2026-11-20](/posts/daily/2026-11-20-weekly-review-en)
- [AI Agent Weekly Review — 2026-11-27](/posts/daily/2026-11-27-weekly-review-en)
