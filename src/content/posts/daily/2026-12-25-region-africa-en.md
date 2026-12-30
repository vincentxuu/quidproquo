---
title: "Region Focus | Africa"
date: 2026-12-25
category: daily
tags: [ai-agent, region, daily, africa]
lang: en
type: deep-dive
description: "Kenya's central bank bars fully automated AI onboarding at payment providers, Nigeria's KolaBit gives publishers evidence of AI crawler access, and Disrupt Africa finds AI-native startups got under 2% of H1 2026 funding"
tldr: "A Kenyan central bank directive reported on 22 Dec requires human review, liveness detection and 24-hour incident reporting for AI onboarding at payment providers. Nigeria's Dataphyte launched KolaBit to log AI crawler access for publishers' copyright and licensing claims. Disrupt Africa estimates AI-related startups took about 14% of H1 2026 funding, and AI-native ones under 2%."
series:
  name: "AI Region Focus"
  order: 34
---

> :globe: [中文版](/posts/daily/2026-12-25-region-africa)

## Region: Africa

Africa was last covered on 6 Nov, the longest gap of any region. This week's three stories are unrelated, but they share a pattern: African AI rules are growing out of two pain points, AI-enabled fraud and AI training on local content, rather than out of a model race.

## This Week's Developments

### Kenya's central bank: AI cannot be the sole decider of who gets an account

CIO Africa reported on 22 Dec that the Central Bank of Kenya (CBK) issued a directive under the National Payment System Act to licensed payment service providers. Customer and merchant onboarding, identity verification and approval cannot rest on automated AI decisions alone. Complex, high-risk, rejected or disputed applications need human review. AI systems must be independently validated before deployment and assessed periodically. ([CIO Africa](https://cioafrica.co/cbk-tightens-ai-rules-for-payment-providers-over-identity-fraud))

The directive sets four identity-assurance levels. Basic wallets and low-value services sit at level one; cross-border payments, merchant and agent registration and complex corporate onboarding sit higher. High-risk onboarding needs at least two independent factors. Remote biometric checks need liveness detection that can spot deepfakes, and a face match cannot approve an application if liveness fails. Customers who decline biometrics must get an alternative. Material incidents affecting onboarding, identity verification or payments must be reported within 24 hours.

The report notes what the directive leaves open: no numeric threshold for when humans must step in, and no accuracy benchmark for deepfake detection. We have only this one news report; we did not read the CBK PDF it links to, so details are pending cross-verification against the original.

### Nigeria's KolaBit: turning AI crawler visits into evidence

Dataphyte Foundation launched KolaBit on 18 Dec. It logs how AI crawlers access publisher sites, shows which stories draw the most automated demand, and exports CSV, Excel and PDF reports. It integrates through a WordPress plugin, a JavaScript SDK, PHP and Statamic. Dataphyte's argument is that robots.txt is only a statement of intent: when crawlers ignore it there is no record, so publishers struggle to enforce rights under Nigeria's Copyright Act 2022. ([Ulsa, summarizing Businessday, The Whistler and Daily Trust](https://ulsa.ai/en/story/dataphyte-launches-kolabit-to-track-ai-crawlers-on-african-news-sites-XH6VfhiLeq))

No adoption figures and no licensing deals have been announced. Founder Joshua Olufemi says Dataphyte is talking to the International Fund for Public Interest Media (IFPIM). Whether AI companies will pay is unknown.

### Disrupt Africa: money goes to startups that use AI, not startups that build it

Disrupt Africa's year-end analysis, as relayed by Liners on 23 Dec (we read only the relay; the original is pending cross-check), says AI-related startups took about 14% of African startup funding in H1 2026, and AI-native startups under 2%. The GIZ and Briter "AI Made in Africa" report puts the median ticket for African AI businesses at about US$225,000. Roughly a third are fully bootstrapped and only 15% are profitable. Many sell products for under US$2,500 a year while paying cloud bills in US dollars. ([Liners](https://liners.com/news/ai-funding-african-tech-2026-gap))

On disclosed core AI rounds, South Africa led with about US$55 million and Egypt followed with about US$22 million. Nearly 70% of South Africa's total is one US$38 million round for clinical AI startup HealthLeap. These figures match what our 6 Nov post took from Launch Base Africa, but they probably come from the same underlying data, so they are not independent confirmation.

## Analysis

I use Porter's Five Forces here.

**Buyers and entry barriers: rules land on the user side first.** Kenya's directive does not ban AI. It caps how much decision authority providers can hand to automation. That shifts cost onto fintechs that scaled on fully automated onboarding: they now need human reviewers, independent validation and liveness detection. Large players with compliance teams benefit; small ones face a higher entry barrier. I think this is the typical African path to AI governance: start with sectors that already have a regulator and a fraud problem, rather than wait for a comprehensive AI law.

**Supplier power: data and cloud sit with outsiders.** KolaBit exists because publishers cannot even prove who crawled them, let alone negotiate. The GIZ finding, local small-ticket revenue against dollar cloud costs, is the financial version of the same weakness. Both point to bargaining position, not creativity, as the bottleneck.

**Substitutes: AI as a feature beats AI as the product.** The 14%-versus-2% gap says capital prefers teams that add AI to existing products. In a thin-capital, low-ticket market that is a rational choice.

Cross-region: Kenya's human-review requirement echoes the human-oversight spirit of the EU AI Act, but as a single-sector directive with predictable compliance cost, unlike the omnibus-law approach in the US or China.

## What This Means for Taiwanese Founders

- If you build fintech or identity verification (eKYC): Kenya's four assurance levels plus liveness detection are usable as a product spec. When selling to payment providers in Southeast Asia or Africa, expect a procurement checklist asking for human-review workflows, independent validation reports and 24-hour incident reporting before it asks about model accuracy.
- If you build AI for media or content: AI crawler access logs are a small, unclaimed niche. Taiwanese publishers face the same problem and could ask whether their traffic data can become negotiating leverage.
- If you plan to sell AI products into emerging markets: the GIZ numbers warn that sub-US$2,500 annual tickets with dollar-denominated costs rarely work. Work out unit economics first, then decide between building models and building applications.

## Takeaway

I assumed African AI governance was still waiting for legislation. Kenya's central bank is instead using an existing payments law to cap AI's decision authority, so sector regulators may move faster than any omnibus bill. The funding story has its own twist: the problem is not just small totals, but that over 98% went to companies that use AI while the ones building it are the most starved.

## References

- [CIO Africa — CBK Tightens AI Rules For Payment Providers Over Identity Fraud](https://cioafrica.co/cbk-tightens-ai-rules-for-payment-providers-over-identity-fraud)
- [Ulsa — Dataphyte launches KolaBit to track AI crawlers on African news sites](https://ulsa.ai/en/story/dataphyte-launches-kolabit-to-track-ai-crawlers-on-african-news-sites-XH6VfhiLeq)
- [Liners — AI Funding In African Tech In 2026 Shows A Wide Gap](https://liners.com/news/ai-funding-african-tech-2026-gap)
- [Launch Base Africa — South Africa and Egypt Contest Africa's AI Funding Crown](https://launchbaseafrica.com/2026/11/03/south-africa-and-egypt-contest-africas-ai-funding-crown)
