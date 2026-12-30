---
title: "Region Focus | India & South Asia"
date: 2026-12-10
category: daily
tags: [ai-agent, region, daily, india-south-asia]
lang: en
type: deep-dive
description: "India's IT ministry is preparing an AI consultation paper that reportedly favours graded obligations over blanket model licensing, while an RBI deputy governor says supervision must adapt as AI agents act on behalf of customers."
tldr: "India's MeitY is preparing an AI consultation paper that, per the Indian Express, may ask whether foreign AI firms need a local representative, whether authorities should get real-time access to AI systems and logs, and whether frontier models need pre-deployment safety evaluation, without a blanket licensing regime. RBI Deputy Governor Swaminathan J said on 7 Dec banks must set clear boundaries for AI agents and supervision must adapt. Both lines treat loss of human control over agents as a core risk. All of this is reported content; the paper itself is not yet published."
series:
  name: "AI Region Focus"
  order: 31
---

> :globe: [中文版](/posts/daily/2026-12-10-region-india-south-asia)

## Region: India & South Asia

It has been six weeks since the last India and South Asia focus. This week two regulatory lines touching AI agents appeared in India at once: the IT ministry's broad AI consultation, and the central bank's supervisory thinking for finance. Both are still at the "reports and speeches" stage, not formal rules.

## Key developments this week

### MeitY's consultation paper: the questions matter more than the answers

According to the Indian Express (5 Dec), the Ministry of Electronics and Information Technology (MeitY) is preparing an AI consultation paper to decide whether India needs dedicated AI legislation and, if so, what it should contain. The paper may ask whether overseas AI companies should designate a representative in India (mirroring existing rules for foreign social media firms); whether authorities should have statutory power to seek real-time or near-real-time access to AI systems, technical documentation, operational logs, audit trails and incident data; and whether highly capable frontier models should undergo safety evaluation before deployment. ([Indian Express](https://indianexpress.com/article/business/artificial-intelligence-law-agenda-india-foreign-firms-additional-obligations-10992553/))

The same report says the government is not envisaging blanket licensing of AI models and is open to recognising safety evaluations by qualified overseas institutions, subject to India-specific validation. A Moneycontrol article headlined "graded obligations, no blanket licensing" exists, but that page returned 403 for me, so I only saw the search snippet and treat it as corroboration at most. ([Moneycontrol snippet](https://www.moneycontrol.com/artificial-intelligence/india-likely-to-propose-graded-ai-obligations-reject-blanket-licensing-of-models-article-14099999.html)) Everything here is "reportedly under consideration"; the published paper is the authority.

### AI agents losing human control is a named concern

The report says a key concern behind the exercise is loss of meaningful human control over increasingly autonomous systems, especially agents that can independently execute transactions, interact with external systems and decide for people and organisations. Stakeholders may be asked whether extra obligations on security testing, risk assessment, incident reporting, continuous monitoring and human oversight are needed.

### RBI: supervision must follow "AI acting for customers"

Reserve Bank of India Deputy Governor Swaminathan J said on 7 Dec that banks must set clear boundaries on what autonomous AI agents can do, and that as AI moves from advising to acting on customers' behalf, supervisors need to examine the governance of individual agents and their impact on the wider financial system. ([Business Standard](https://www.business-standard.com/finance/news/institutions-must-set-clear-limits-on-ai-agents-rbi-dg-swaminathan-j-126120700881_1.html) · [ET BFSI](https://bfsi.economictimes.indiatimes.com/articles/financial-institutions-need-to-enforce-boundaries-for-ai-agents-rbi-deputy-governor-swaminathan-j/136545406))

## Analysis

I think the point this week is "two lines, one target." MeitY approaches horizontally (all AI) and the RBI vertically (banking), and both use the behavioural boundary of AI agents as the lever.

Through an MIS governance-and-control lens, regulators want auditability: logs, audit trails, incident data, clear accountability. That points the same way as Australia's Know Your Agent idea; the Indian twist is local representation and access rights with a digital-sovereignty flavour. If adopted, compliance costs would fall mostly on foreign providers.

The uncertainty is large: this is a consultation stage, based on reports. Where graded thresholds land, what counts as a frontier model, and whether the RBI issues formal guidance are all open.

## Implications for Taiwanese founders

- If you plan to sell AI products in India: prepare to supply logs and audit records on request, and check whether your operating model could support a designated local representative.
- If you build agents for finance or payments: the "behavioural boundaries" the RBI and banks discuss are effectively product specs: allowed-action lists, amount and frequency limits, human confirmation points. Building them in early is cheaper than retrofitting.
- If you build compliance or audit tooling: agent logs, incident reporting and permission governance are questions both Indian and Australian regulators are asking, so treat them as one cross-regional product line.

## Takeaway

I assumed India would reach for heavy licensing. The reported direction is graded obligations, access to systems, and after-the-fact audit, with the focus on whether agents stay controllable rather than on gating models up front.

## References

- [Indian Express — On India's AI law agenda: Should foreign firms face additional obligations?](https://indianexpress.com/article/business/artificial-intelligence-law-agenda-india-foreign-firms-additional-obligations-10992553/)
- [Moneycontrol — India likely to propose graded AI obligations, reject blanket licensing of models (search snippet only, page returned 403)](https://www.moneycontrol.com/artificial-intelligence/india-likely-to-propose-graded-ai-obligations-reject-blanket-licensing-of-models-article-14099999.html)
- [Business Standard — Banks must set clear limits on AI agents: RBI Deputy Governor Swaminathan](https://www.business-standard.com/finance/news/institutions-must-set-clear-limits-on-ai-agents-rbi-dg-swaminathan-j-126120700881_1.html)
- [ET BFSI — Financial institutions need to enforce boundaries for AI agents](https://bfsi.economictimes.indiatimes.com/articles/financial-institutions-need-to-enforce-boundaries-for-ai-agents-rbi-deputy-governor-swaminathan-j/136545406)
- [Inside AI — India Weighs Extra Rules for Foreign AI Firms in Landmark Consultation](https://insideai.news/news/ai-policy-and-regulation/india-ai-regulation-foreign-firms/16625/)
