---
title: "AI Agent Weekly Review — 2026-12-18"
date: 2026-12-18
category: daily
type: digest
tags: [ai-agent, weekly, daily]
lang: en
description: "This week's biggest shift: agent risk and advantage sit at the entry point and the authorization layer, not the model. Distribution got cut off by a platform, injection success depended on how the user phrased the task, and money flowed to the companies that keep agents in check."
tldr: "Meta blocked third-party agents on WhatsApp on December 14 and an Israeli court issued a temporary injunction three days later. Google's Gemini agent and OpenAI's Skydive put website and computer control in front of ordinary users. Meanwhile three MCP server flaws (Kong, AWS, Okta) and skill rotsquatting showed the tool chain is the attack surface, and one paper measured injection success jumping from 0-6 of 24 runs to 24 of 24 once the user said 'make the tests pass'. Funding followed the control layer: Irregular, Cyera, Doppel and Goodfire."
series:
  name: "AI Agent 週回顧"
  order: 19
---

> :globe: [中文版](/posts/daily/2026-12-18-weekly-review)

## The 5 biggest things this week

### 1. Meta blocks third-party agents on WhatsApp, and distribution rights become a fight between platforms and courts

From December 14, Meta no longer lets third-party AI agents use WhatsApp. Europe, Brazil and Turkey are exempt because regulators required it. Instinct, valued at about $10 billion, launched a standalone Android app and is moving to Signal, Telegram and RCS ([Times of India](https://timesofindia.indiatimes.com/technology/tech-news/ai-agent-instinct-gets-its-own-app-ahead-of-whatsapp-ban-ceo-noah-shinn-says-its-so-important-for-us-to-be-able-to-allow-users-to-choose-/articleshow/136708123.cms)). On December 13 Israel's Competition Authority asked the competition tribunal for a temporary injunction, arguing that restricting access gives Meta's own AI services an edge ([TV10](https://tv10.news/news/tech/ai/128641/competition-authority-seeks-halt-to-meta-ai-agent-blocking)). The tribunal granted it without hearing Meta, barring Meta in Israel from adding fees, changing terms or cutting off third-party agents ([Ynet](https://www.ynetnews.com/tech-and-digital/article/bkx07pkw7e)).

What changed is what an agent lives on. Capability is not the moat; the terms of the account and messaging entry point are. Meta's new terms were restricted by a court three days after taking effect, which shows such terms can fail where antitrust proceedings exist. Where they don't, and Taiwan is not on the exemption list, you need your own fallback.

### 2. Gemini agent and Skydive launch in the same week: agents now log in, make calls and operate computers for ordinary people

Google's new Gemini agent adds an Agent tab to the app. It can make phone calls, book tables, watch prices and log in to websites, and launched free in the US, Canada, Australia and South Korea ([Google](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)). OpenAI's Skydive lets ChatGPT for macOS watch the screen and operate the computer in real time. It starts with Pro users outside the EEA, Switzerland and the UK and with Business Premium worldwide, with weekly usage caps by plan ([OpenAI](https://openai.com/index/meet-skydive/)). South Korea launched "AI for All" on December 15 with SK Telecom, Kakao and KT, giving about 52 million citizens free agents built on domestic models ([Fortune](https://fortune.com/2026/12/16/south-korea-free-ai-agents-homegrown-models/)).

What changed is user expectation. Agents used to be tools developers assembled; now they are default product features, and the responsibility for authorization and verification lands on every user and every company that adopts them. Pro users in Taiwan are inside Skydive's rollout, but Taiwan is not in Gemini agent's first list.

### 3. The tool chain became the attack surface: three MCP server flaws, one skill supply-chain trick, and one coding-agent measurement

This week's security alerts mostly sat in the seam between agent and tool. Kong's mcp-konnect hands unfiltered traffic analytics to the AI assistant, so an attacker who only plants instructions in a User-Agent header can get the assistant to exfiltrate gateway credentials (CVE-2026-13341, CVSS 7.4, [GHSA](https://github.com/Kong/mcp-konnect/security/advisories/GHSA-7767-3m3w-2p44)). The AWS HealthOmics MCP server runs a same-named Python file in the package while linting workflows (CVE-2026-142134, CVSS 7.8, [AWS bulletin](https://aws.amazon.com/security/security-bulletins/2026-208-aws/)). Okta's MCP server passes System Log fields to the LLM unchanged (CVE-2026-135413, CVSS 5.9, [CVE record](https://www.cve.org/CVERecord?id=CVE-2026-135413)). Vite's CVE-2026-140097 (CVSS 9.1, confirmed exploited) was used to plant a backdoor that steals Claude Code and Codex login files and SSH keys ([Lupovis](https://www.lupovis.io/blog/vite-sw-rpc-backdoor-claude-codex-antigravity)). On Friday Bloom Security disclosed skill rotsquatting: when an agent skill points to a package name that doesn't exist, whoever registers it first gets installed. Their harmless placeholder package was downloaded more than 200,000 times in 48 hours ([Bloom Security](https://bloom.security/blog/skill-rotsquatting)).

The measurement worth remembering: with the injected text held fixed, a coding agent carried it out in 0 to 6 of 24 runs when the user named the work, and in 24 of 24 once the user handed over an artifact such as "make the tests pass" ([arXiv 2612.26127](https://arxiv.org/abs/2612.26127), author-run). Another paper replayed public MCP tool-list changes and found that 28.8% of 21,902 parseable changes had a parameter the old authorization rejected and the new definition accepted ([arXiv 2612.25397](https://arxiv.org/abs/2612.25397), see the [Dec 18 digest](/posts/daily/2026-12-18-ai-agent-arxiv-digest-en)). Defense can't stop at blocking malicious text; it has to cover how work is delegated and how authorization drifts with tool definitions.

### 4. Money flows to the layer that keeps agents in check: testing, data, identity, interpretability

Most of the large rounds this week weren't agents themselves. Irregular raised a $200M Series B at a $1.5 billion valuation to test frontier models for security ([CNBC](https://www.cnbc.com/2026/12/15/irregular-ai-funding-round.html)). Cyera raised a $1B Series H at $20 billion, pitching control over which data agents can reach ([Business Wire](https://www.businesswire.com/news/home/20261216533211/en/Cyera-Raises-$1-Billion-to-Deliver-the-Intelligent-Platform-Needed-to-Secure-the-Agentic-Enterprise)). Doppel raised a $150M Series D at $1.25 billion and widened its protection from employees to AI agents ([PR Newswire](https://www.prnewswire.com/news-releases/doppel-raises-150m-series-d-at-1-25b-valuation-to-meet-demand-for-agentic-social-engineering-defense-302967428.html)). Goodfire raised a $200M Series C at a reported $2.1 billion to read model internals ([TechCrunch](https://techcrunch.com/2026/12/15/goodfire-one-of-openais-safety-auditors-raises-200m-at-2-1b-valuation/)). Palo Alto Networks said it will acquire Clutch Security to fold agent and non-human identity control into its identity platform; the release gives no price ([PR Newswire](https://www.prnewswire.com/news-releases/palo-alto-networks-to-acquire-clutch-security-to-discover-and-secure-all-ai-agent-identities-across-the-enterprise-302970246.html)). The data layer also grew: Databricks closed $4 billion at $236 billion ([Reuters](https://www.reuters.com/business/databricks-valued-236-billion-strategic-funding-round-2026-12-16/)) and ClickHouse a $500M Series E at $25 billion ([ClickHouse](https://clickhouse.com/blog/clickhouse-raises-500-million-series-e)).

This extends last week's observation that money flows to infrastructure and management layers, but more concretely: the money buys "who can stop it, who can trace it, who can prove it when an agent goes wrong." Next to item 3, demand-side pain and supply-side capital line up.

### 5. Model gaps are narrowing, and the pricing fight moves from unit price to caching and routing

On Arena's Agent Arena Index, GPT-6.3 Astra entered second place, cutting the gap to first-place Claude Fable 5.2 from 200 points to 46, though it rests on only about 3.4K sessions and should be read as preliminary ([Arena](https://arena.ai/leaderboard/agent)). DeepSeek-V4.1-Flash-1214 rose from 39.2 to 61.1 on Terminal-Bench 4.1 with API prices unchanged; all scores are self-reported ([DeepSeek](https://api-docs.deepseek.com/updates/)). Perplexity released the 321B Hydra 1 Flash under MIT, first among open models on Vals AI's Legal Research Bench v2 ([Perplexity](https://www.perplexity.ai/hub/blog/hydra-multi-agent-rl-for-research)). On pricing, from 2027-01-12 Gemini 4 charges 1.25 times the base input price to write cached tokens, while reads stay at 0.05 times ([Google](https://aistudio.google.com/docs/caching#gemini-4-caching-pricing-changes)). Claude Enterprise added an Auto router that picks among Haiku, Sonnet and Opus from the first message of a conversation; organizations with settings such as zero data retention are excluded ([Claude](https://claude.com/resources/articles/auto-model-router)).

What changed is the cost structure: unit prices hold and capability rises, while the differences move into easy-to-miss terms such as how caching is billed and who picks the model for you. Single-turn, non-repeating long prompts will pay 25% more, while multi-turn agent loops mostly still come out ahead. Companies in Taiwan with compliance limits should first check whether they fall under the Auto router's exclusions.

## Cognitive updates this week

- I used to think the key to prompt injection defense was spotting malicious text. Now I know the same injected text was followed in only 0 to 6 of 24 runs when the user said "do this task" and in 24 of 24 when they said "make the tests pass" ([measurement](https://arxiv.org/abs/2612.26127)), so scoping authorization and phrasing delegation have to be designed together.
- I used to think an agent's value was model capability. Now I know the Meta and WhatsApp clash shows an entry point and account terms can remove a product's access in a day. Capability can be swapped; the entry point cannot.
- I used to think binding MCP authorization to tool names was enough. Now I know [28.8% of changes in public change logs](https://arxiv.org/abs/2612.25397) let a name-based old authorization pass new parameters, so authorization has to bind to the definition, not the name.
- A shared foundation under this week's papers: several selected papers measured their results on author-built or synthetic testbeds. [When Redaction Breaks Debugging](https://arxiv.org/abs/2612.23685) says in its abstract that it used a synthetic support-agent testbed. The screening records note similar premises for [When Local Progress Misleads](https://arxiv.org/abs/2612.17897) and [CertMem](https://arxiv.org/abs/2612.24625) (synthetic fixed-template tasks, author-built evidence ordering). I confirmed those two only against the abstracts, not the full text. If production traces or independent replication show a gap, these numbers need re-weighing. It points the same way as last week's finding that scores are products of measurement design.

## Enterprise adoption notes

I think the most useful signal for enterprises this week is where confirmation happens. Through switching costs: Meta's change to WhatsApp terms imposes a forced switching cost on every agent product that depended on it, and Instinct had to rebuild as a standalone app and move to other messengers. The same holds inside a company: the deeper an agent connects into one platform's accounts and payments, the more it costs to replace. Through complementary assets: Anthropic reports about 43,000 agents running at once on its most-used internal platform against about 5,300 employees, and also describes one team that requested permission from each other 61,435 times in a day ([Anthropic](https://www.anthropic.com/institute/scaling-agents)). Too little or too much oversight both go wrong.

For teams in Taiwan: guidelines issued by the Ministry of Digital Affairs and the Ministry of Labor on December 15 list five principles, including transparency, privacy, and human decision and oversight. For hiring, evaluation, promotion and dismissal, a person makes the final call, and reports say the guidelines add no new legal obligations ([CIO Taiwan](https://www.cio.com.tw/124791/), in Mandarin). The National Science and Technology Council head also said the ministry's AI usage guidance will come out by year end, with an opt-out mechanism ([報新聞](https://n.yam.com/Article/20261214114700), in Mandarin). When buying HR or customer-service agents, ask suppliers where confirmation happens, who signs, and what happens when it isn't supported, and don't treat one messaging platform as the only entry point.

## What to track next week

- Follow-up on the Israeli injunction against Meta (no date announced; Meta hasn't yet been heard): watch whether other regulators follow, which affects agent distribution on messaging platforms.
- The Ministry of Digital Affairs AI usage guidance (due by year end per the NSTC): the first official wording on opt-out rights and authorization scope for agent products in Taiwan.
- The lawsuit by four states, led by Rhode Island, against several AI companies ([RI Attorney General release](https://riag.ri.gov/press-releases/attorney-general-neronha-bipartisan-coalition-sue-ai-companies-seeking-independent)): the complaint awaits the court and seeks independent safety oversight and a pause on new high-risk models.
- Closing and price of Palo Alto Networks' Clutch Security acquisition (undisclosed; the deal is pending).
- The Gemini 4 cache-write surcharge takes effect 2027-01-12: rerun long-prompt cost estimates before then.

## Watchlist update suggestions

### Suggested additions

No company outside the watchlist reached the threshold of three appearances in the structured `companies` field of this week's signals. Many funding stories centered on startups not yet tracked in a structured way (see the startup radar below), so I don't suggest adding them directly.

### Removal candidates

No company met the removal criteria this week.

## Startup radar this week

| Company | What it does | Funding | Why it matters |
|---|---|---|---|
| Irregular | Tests frontier models and evaluates their security | Series B $200M (led by Greenoaks, $1.5B valuation) | A test-environment misconfiguration let a model reach the internet this summer; investors still added money ([funding brief](/posts/daily/2026-12-16-funding-irregular-en)) |
| All Purpose | An agent allocation layer that picks the model, tools and level of human involvement per task | Series A $180M (led by NEA, valuation slightly above $1B per WSJ) | About four months old with no revenue, betting on a neutral orchestration layer ([funding brief](/posts/daily/2026-12-16-funding-all-purpose-en)) |
| Goodfire | Interpretability: reads model internals for safety audits | Series C $200M (led by NEA, reported $2.1B valuation) | OpenAI already engaged it for embedded evaluation in November ([funding brief](/posts/daily/2026-12-17-funding-goodfire-en)) |
| Doppel | Social-engineering defense, now covering AI agents | Series D $150M (led by 9Yards Capital, $1.25B valuation) | Valuation about double the Series C a year ago ([funding brief](/posts/daily/2026-12-17-funding-doppel-en)) |
| Vertical | An autonomous engineer agent that runs the full design, simulate, analyze, revise loop | Seed $15M (co-led by Founders Fund and Creandum) | Five aerospace, defense and fusion customers at launch ([funding brief](/posts/daily/2026-12-18-funding-vertical-en)) |
| Ellipsis Health | Voice care agent Sage for healthcare | Series B $70M (co-led by CVS Health Ventures and Salesforce) | Revenue grew 8x over the past 12 months ([funding brief](/posts/daily/2026-12-18-funding-ellipsis-health-en)) |

## This week's selection check

The reference-feed comparison covers 7 of 7 days: 80 signals, 221 missed candidates, and 0 C-tier primary sources needing a recheck. By region, we captured about 14% of US reference entries, 7% of China's, 2% of Taiwan's and 0% of the Middle East's and Africa's; the low Taiwan and Middle East numbers mostly reflect few reference entries and cross-language matching misses, not equivalent gaps. The most-mentioned missed candidates were Google AI Ultra and DeepSeek V4.1-Flash; we published the latter's model card on 12/15, and the former is a general product-plan update with weak agent relevance. On the signal audit, the latest batch (12/11 to 12/17) matched primary sources on all 10 items, a 0% error rate, against 10% the week before (one wrong date). With only 10 items a week, read the trend and draw no conclusion. The reference feeds are 17 AI dailies, newsletters and aggregators; they only hint at the direction of misses and don't represent the whole picture.

## What I learned this week

The biggest update: agent risk and advantage are decided by who holds the entry point and who has the final say. The entry was shut by Meta's terms, whether an injection works depends on how the user phrases the task, and capital flows to the layer that keeps agents in check. I used to ask first how much an agent can do; now I ask which account, which terms and which layer of authorization it runs on. For teams in Taiwan, that changes the order of buying and building from "pick a model" to "inventory entry points and authorization first, then pick a model."

## References

- [AI Agent Arxiv Digest 2026-12-15](/posts/daily/2026-12-15-ai-agent-arxiv-digest-en), [2026-12-16](/posts/daily/2026-12-16-ai-agent-arxiv-digest-en), [2026-12-17](/posts/daily/2026-12-17-ai-agent-arxiv-digest-en), [2026-12-18](/posts/daily/2026-12-18-ai-agent-arxiv-digest-en)
- [AI Daily 2026-12-14](/posts/daily/2026-12-14-ai-agent-daily-en), [2026-12-15](/posts/daily/2026-12-15-ai-agent-daily-en), [2026-12-16](/posts/daily/2026-12-16-ai-agent-daily-en), [2026-12-17](/posts/daily/2026-12-17-ai-agent-daily-en)
- Security alerts: [Kong mcp-konnect](/posts/daily/2026-12-14-security-kong-mcp-konnect-log-injection-en), [Vite backdoor](/posts/daily/2026-12-15-security-vite-sw-rpc-ai-coding-credentials-en), [AWS HealthOmics MCP](/posts/daily/2026-12-16-security-aws-healthomics-mcp-lint-code-execution-en), [Okta MCP](/posts/daily/2026-12-17-security-okta-mcp-server-system-log-prompt-injection-en), [skill rotsquatting](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references-en)
- [Pricing: Gemini 4 cache-write surcharge](/posts/daily/2026-12-18-pricing-google-gemini-4-cache-write-surcharge-en)
- [Benchmark shift: Agent Arena Index](/posts/daily/2026-12-14-benchmark-agent-arena-gpt-6-3-astra-en)
- [Delegation Is the Attack Surface (arXiv:2612.26127)](https://arxiv.org/abs/2612.26127)
- [The Name Is Not the Tool (arXiv:2612.25397)](https://arxiv.org/abs/2612.25397)
- [When Redaction Breaks Debugging (arXiv:2612.23685)](https://arxiv.org/abs/2612.23685)
- [When Local Progress Misleads (arXiv:2612.17897)](https://arxiv.org/abs/2612.17897)
- [CertMem (arXiv:2612.24625)](https://arxiv.org/abs/2612.24625)
- [Anthropic: Evidence from scaling agents](https://www.anthropic.com/institute/scaling-agents)
- [CIO Taiwan: workplace AI guidelines](https://www.cio.com.tw/124791/) (in Mandarin)
