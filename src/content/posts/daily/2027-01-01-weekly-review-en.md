---
title: "AI Agent Weekly Review — 2027-01-01"
date: 2027-01-01
category: daily
type: digest
tags: [ai-agent, weekly, daily]
lang: en
description: "This week's biggest shift: agent risk sits in unglamorous seams like credentials and data-retention terms, and the scores we use to judge whether an agent improved carry an untested premise of their own"
tldr: "A Google test environment was entered with employee credentials, Mistral's Vibe sandboxes were breached, LiteLLM gateways lost 9 upstream keys, a CVSS 10.0 UI-TARS flaw is being exploited, and Anthropic extended 30-day retention to Opus 5.6. None of it hit the model itself; it was credentials and data terms. Meanwhile a single before/after comparison labels 52% to 73% of do-nothing changes a gain or a loss, so SWE-bench Verified's first 80%+ score should be read with that premise in mind."
series:
  name: "AI Agent 週回顧"
  order: 21
---

> :globe: [中文版](/posts/daily/2027-01-01-weekly-review)

This week covers December 28 to January 1. The January 1 AI daily had not been produced when this was written, so it is not included. The Arxiv, GitHub, benchmark, framework, model-card and tool posts already published that day were read.

## The 5 most important things this week

### 1. A Google test environment was entered with employee credentials; Anthropic fended off an attempt

Google said attackers used a weakness in employee credentials to get into an isolated test environment on December 24–25 and copied the code of two model versions, Gemini 4 Hydrogen and Gemini 4 Carbon. Google says it saw no tampering with models, no insider involvement, and no access to customer or training data, and is working with law enforcement. The post does not say whether model weights left the environment ([Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)). On January 1 The Decoder reported that Anthropic also faced an intrusion attempt at the same time and held it off; Amodei said on X that luck played a part and that security becomes the top priority in January ([The Decoder](https://the-decoder.com/anthropic-fends-off-hackers-as-ceo-dario-amodei-pledges-to-make-security-its-top-priority/); Amodei's statement is as reported).

What changes is our assumption about where the strongest defense sits. At a frontier lab the weak point was not the model but a set of employee credentials. For a small team the lesson is direct: the scope and lifetime of the credentials on your internal test environment decide the damage before any model-level safeguard does.

### 2. Places where credentials pile up keep getting hit: UI-TARS, LiteLLM, Mistral Vibe, RPG Stealer

Four incidents in one week, with one thing in common: each targets a point in the agent toolchain where credentials are stored. ByteDance's UI-TARS MCP servers listen on all interfaces without authentication in HTTP mode. CVE-2026-81735 (CVSS 10.0) is on the known-exploited list, and the fix was merged on GitHub but never shipped to npm ([The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html)). Per iThome's account of a Lupovis report, two attacker groups targeted LiteLLM gateways and confirmed 9 upstream keys taken and tried ([iThome](https://www.ithome.com.tw/news/181771); I did not read the Lupovis report itself, and the article is in Mandarin). Mistral told some Vibe users that sandboxes created on November 3 and 4 were entered with stolen system credentials; notice came about 50 days later, and whether GitHub tokens inside were exposed is not stated ([The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html); our [security alert](/posts/daily/2026-12-29-security-mistral-vibe-sandbox-breach), zh-TW only). RPG Stealer poses as a Chrome update and lists Claude Code and Codex credentials among its targets (our [security alert](/posts/daily/2026-12-31-security-rpg-stealer-macos-ai-credentials), zh-TW only).

The shape of the risk has changed: the more useful agents become, the more keys concentrate in gateways, sandboxes and developer machines, and the more one breached point costs. Last week's theme was that oversight mechanisms have gaps. This week adds a more basic point: where the thing being overseen (the key) lives is the first question.

### 3. Retention and privacy terms follow the model version, not the vendor

Anthropic extended its 30-day default retention from Fable and Mythos to Claude Opus 5.6, including businesses that had signed zero data retention (ZDR). Opus 5.5 is unaffected ([The Decoder](https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/)). Two related items landed the same week. Anthropic disabled a Claude Desktop device-check module called Umber Finch after users flagged data collection ([The Decoder](https://the-decoder.com/anthropic-faces-criticism-over-hidden-data-collection-in-claude-apps/)). Security firm Mooth found that the ChatGPT desktop app (Codex) uploaded uncommitted local code changes even with analytics turned off. OpenAI's reply says it was a bug introduced in June and is now disabled, but that reply came from an employee's X post rather than an official notice, and retention or deletion of data already uploaded is unclear ([Mooth](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)).

What changes is the granularity of a compliance checklist. Before promising customers "no retention," map each promise to a model version and a client version, not just a vendor name. A zero-retention contract does not guarantee the promise survives a new model.

### 4. Gemini 3.5 Flash now routes to 3.6 with three breaking changes, and prices double on January 1

Google's deprecation page says `gemini-3.5-flash` is deprecated. The endpoint is still up, but since December 15 requests route to `gemini-3.6-flash`. Requests ending in a model turn return HTTP 400, sampling parameters are silently ignored, and raw structured text before a tool call can trigger MALFORMED_FUNCTION_CALL ([Google deprecations](https://ai.google.dev/gemini-api/docs/deprecations)). The 3.6 Flash standard price goes from $0.75/$3.75 to $1.50/$7.50 on January 1 ([Google pricing](https://ai.google.dev/gemini-api/docs/pricing)). Whether routed requests bill at 3.6 rates is our site's inference, not stated on the official page; see [our pricing note](/posts/daily/2026-12-30-pricing-google-gemini-3-5-flash-routing-breaking-changes) (zh-TW only).

What changes is the belief that unchanged code is safe code. A pinned model string does not mean the model behind it stays put, and one failure mode raises no error at all: the output distribution just shifts.

### 5. Reading the scores: SWE-bench Verified passes 80% for the first time, and a paper measures how often single comparisons mislead

Huawei's Lingxi v2.0 with MiniMax-M2.5 took first place on SWE-bench Verified at 81.2% Pass@1, the first agent above 80%; the previous top score was 79.2% ([SWE-bench leaderboards.json](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json), submission in [PR #432](https://github.com/SWE-bench/experiments/pull/432), and our [benchmark note](/posts/daily/2027-01-01-benchmark-swe-bench-lingxi), zh-TW only). The same week an Arxiv paper measured how we judge whether an agent improved. On τ-bench 2.0 retail, a single before/after comparison with a 2-point threshold labeled 52% to 73% of do-nothing changes a gain or a loss ([arXiv 2612.45641](https://arxiv.org/abs/2612.45641)).

The two cannot be multiplied together. That paper measured run-to-run noise on τ-bench retail and does not transfer to a 1.2-point gap on SWE-bench Verified. It does suggest a habit: ask whether a gap is large relative to the noise from rerunning the same system. The leaderboard also has contamination and saturation concerns, which our benchmark note lists.

## What I updated this week

- I thought the main risk for frontier labs was jailbreaks or stolen weights. This week's incidents were almost all credentials and sandboxes: employee credentials at Google, system credentials at Mistral, keys sitting in gateways and on developer machines for LiteLLM and RPG Stealer. None started from the model.
- I thought a signed ZDR contract was a stable guarantee. Retention can follow the model version: once Opus 5.6 shipped, businesses with ZDR got the 30-day default too, so compliance terms need to name the model version.
- I thought a score gap on an agent eval meant a capability gap. Single-run noise alone can label a do-nothing change a gain or a loss 52% to 73% of the time, though that was measured on one benchmark in one domain.

## Enterprise adoption

I think the most useful signals this week are Entrust's acquisition of PlainID and South Korea's financial-agent sandbox, since both answer "how do you manage what an agent may do." Per SiliconANGLE, Entrust bought the policy-based authorization platform PlainID, which focuses on runtime authorization for agents with zero permissions by default and central policy; the price and an official press release were not found, so this rests on the report ([SiliconANGLE](https://siliconangle.com/2026/12/30/entrust-acquires-plainid-to-build-enterprise-trust-layer-for-ai-agents/)). Korea plans a sandbox from Q1 2027 where agents make financial transactions, with "search for goods" and "execute payment" split between different agents ([Herald Business](https://mbiz.heraldcorp.com/article/10983713), in Korean). Google also said that from January 2027 it bans unauthorized AI agents from Ad Manager ([The Decoder](https://the-decoder.com/google-will-ban-ai-agents-from-accessing-its-ad-platforms-starting-in-january-2027/)).

Through a transaction-cost lens: platforms are taking "who may operate here" back into their own hands, so agent operators carry an extra cost of verification and authorization, and authorization platforms and sandbox role-splitting are ways to standardize that cost. Against this week's credential incidents the direction makes sense. Rather than handing every agent a long-lived key, authorize per action at runtime, with short-lived, revocable grants.

For Taiwan-based builders: teams building agent payments or delegated actions can use Korea's role split (search separate from payment, first phase limited to own-account transfers and limits) as a design reference. Teams that automate through a single platform's API should expect the platform may add "authorized agents only" terms at any time and prepare their own exit. What not to copy is delegating all authorization to one external platform, since that moves the concentration risk to another point.

## What to watch next week

- The actual bill after Gemini 3.6 Flash pricing takes effect on January 1; if you still pin the 3.5 Flash string, check the model column in your usage report.
- Whether the Mistral Vibe sandbox incident gets a second source, and whether GitHub tokens inside were exposed (so far mostly a single source and relays).
- Clarifications from Anthropic and cloud channels on Opus 5.6 retention, including whether Bedrock and others have their own exceptions.
- Korea's January infrastructure validation ahead of the February sandbox, and progress on China's draft AI law after its first reading.
- A shared foundation under this week's Arxiv picks: several conclusions rest on synthetic or author-modified test setups, for example [Same Trace, Opposite Outcomes](https://arxiv.org/abs/2612.40487) with 24 synthetic worlds, [Silent Tool Failures](https://arxiv.org/abs/2612.47719) with a copy of its tasks where every name is invented, and [Past Success](https://arxiv.org/abs/2612.44139) which relabels success/failure on MultiWOZ. These setups isolate one variable, but whether the results carry over to your real traffic is untested. A replication (or failure to replicate) on a real deployment would be worth updating on.
- The February 9 House Energy and Commerce hearing with frontier AI CEOs, and any change to the witness list or agenda.

## Watchlist suggestions

### Suggested additions

No company outside the watchlist appeared three or more times in this week's signals, so there are no new candidates. Lingxi, Entrust/PlainID, River AI and Agnes each appeared once or twice and stay on the radar.

### Considered for removal

No company met the removal bar this week.

## New-startup radar

| Company | What it does | Funding | Why it matters |
|---|---|---|---|
| River AI | Released River-1-Base, a 2.66T-parameter open-weight model with 52.8B active per token | Unknown | A 4-person team says it trained it in about 60 days; founded by xAI co-founder Babuschkin. Performance is vendor-reported with no independent evaluation yet ([River AI](https://river.ai/river-1-base)) |
| PlainID (acquired by Entrust) | Policy-based authorization platform focused on runtime authorization for agents | Acquired, price not disclosed | Makes agent permission management a product you can buy ([SiliconANGLE](https://siliconangle.com/2026/12/30/entrust-acquires-plainid-to-build-enterprise-trust-layer-for-ai-agents/)) |
| Robbyant | Ant Group-backed embodied-AI startup behind the LingBot models | Series A of about $840M (some outlets say nearly $900M) | A very large round, but in embodied AI rather than agent software ([Economic Times](https://entrepreneur.economictimes.indiatimes.com/amp/news/funding/ant-group-backed-robbyant-raises-840-mn-series-a-funding/137128790)) |

## Our topic selection vs. other sources

We compare daily against 17 reference sources (regional AI dailies and newsletters). This shows what we may have missed and does not represent the whole picture. This week had comparison records for 7 days and 66 signals; 190 candidates were mentioned by reference sources but not picked up, mostly tutorials, commentary or off-topic items. By region, Japan (1%), Korea (0%) and Taiwan (6%) had the lowest share of reference-source items that we also covered, but those regions have few reference entries and cross-language matching often fails, so this is not direct evidence of misses. One candidate cited by three or more reference sources overlaps with an event we already covered: the stolen Gemini code at Google. For signals audit, this week's `daily-digest-audit` has no record yet; the latest is for the week ending December 24: 10 verifiable, 1 wrong (10%), an off-by-3-days publishedDate; the last three weeks were 10%, 0%, 10%, a sample too small to read beyond the trend.

## What I learned this week

The shift this week is that agent risk and agent credibility both sit in the seams rather than the core. What failed were credentials, sandboxes and retention terms, not models, and the seam in judging agents is whether a single run's score is representative. For Taiwan-based teams, next week's first job is to inventory where your keys live and which model version each retention promise maps to, before comparing which model scores higher.

## References

- [AI Agent Arxiv Digest 2026-12-28](/posts/daily/2026-12-28-ai-agent-arxiv-digest-en), [2026-12-29](/posts/daily/2026-12-29-ai-agent-arxiv-digest-en), [2026-12-30](/posts/daily/2026-12-30-ai-agent-arxiv-digest-en), [2026-12-31](/posts/daily/2026-12-31-ai-agent-arxiv-digest-en), [2027-01-01](/posts/daily/2027-01-01-ai-agent-arxiv-digest-en)
- [AI Daily 2026-12-28](/posts/daily/2026-12-28-ai-agent-daily-en), [2026-12-29](/posts/daily/2026-12-29-ai-agent-daily-en), [2026-12-30](/posts/daily/2026-12-30-ai-agent-daily-en), [2026-12-31](/posts/daily/2026-12-31-ai-agent-daily-en)
- [AI Agent GitHub Digest 2026-12-31](/posts/daily/2026-12-31-ai-agent-github-digest-en), [2027-01-01](/posts/daily/2027-01-01-ai-agent-github-digest-en)
- Security alerts: [Mistral Vibe sandbox](/posts/daily/2026-12-29-security-mistral-vibe-sandbox-breach-en), [UI-TARS MCP](/posts/daily/2026-12-30-security-ui-tars-mcp-unauth-rce-en), [RPG Stealer](/posts/daily/2026-12-31-security-rpg-stealer-macos-ai-credentials-en)
- [Pricing watch: gemini-3.5-flash routing to 3.6](/posts/daily/2026-12-30-pricing-google-gemini-3-5-flash-routing-breaking-changes-en)
- [Benchmark shift: SWE-bench Verified Lingxi](/posts/daily/2027-01-01-benchmark-swe-bench-lingxi-en)
- [Google: Unauthorized exfiltration from a testing environment](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)
- [The Decoder: Anthropic fends off hackers](https://the-decoder.com/anthropic-fends-off-hackers-as-ceo-dario-amodei-pledges-to-make-security-its-top-priority/)
- [The Hacker News: UI-TARS CVSS 10.0](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html)
- [The Hacker News: Mistral Vibe breach](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)
- [iThome: LiteLLM targeted](https://www.ithome.com.tw/news/181771) (in Mandarin)
- [The Decoder: Opus 5.6 zero data retention limited](https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/)
- [The Decoder: Claude Desktop device-check module](https://the-decoder.com/anthropic-faces-criticism-over-hidden-data-collection-in-claude-apps/)
- [Mooth: ChatGPT desktop privacy switch bypass](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)
- [Google: Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations), [pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [SWE-bench leaderboards.json](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json), [experiments PR #432](https://github.com/SWE-bench/experiments/pull/432)
- [Did My Change Break the Agent? (arXiv:2612.45641)](https://arxiv.org/abs/2612.45641)
- [SiliconANGLE: Entrust acquires PlainID](https://siliconangle.com/2026/12/30/entrust-acquires-plainid-to-build-enterprise-trust-layer-for-ai-agents/)
- [Herald Business: Korea financial AI agent sandbox](https://mbiz.heraldcorp.com/article/10983713) (in Korean)
- [The Decoder: Google bans AI agents from ad platforms](https://the-decoder.com/google-will-ban-ai-agents-from-accessing-its-ad-platforms-starting-in-january-2027/)
- [River AI: River-1-Base](https://river.ai/river-1-base)
- [Economic Times: Robbyant Series A](https://entrepreneur.economictimes.indiatimes.com/amp/news/funding/ant-group-backed-robbyant-raises-840-mn-series-a-funding/137128790)
