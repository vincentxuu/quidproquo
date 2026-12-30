---
title: "Region Focus | United States"
date: 2026-12-18
category: daily
tags: [ai-agent, region, daily, us]
lang: en
type: deep-dive
description: "Ahead of the new Congress, House Democrats put out an AI bill of rights framework and two bills for independent AI regulators, California is preparing by executive order, and a Republican senator is going after data centers."
tldr: "Speaker-designate Jeffries released a 10-point AI bill of rights framework on 16 Dec calling for mandatory pre-deployment review of frontier models. Reps. Landsman and Menendez each introduced bills for an independent AI regulator, but this Congress ends 3 Jan so they must be reintroduced. Gov. Newsom's 11 Dec executive order directs agencies to prepare shutdown guidance and recursive self-improvement (RSI) disclosure metrics. Sen. Hawley proposed a one-year moratorium on AI data centers."
series:
  name: "AI Region Focus"
  order: 33
---

> :globe: [中文版](/posts/daily/2026-12-18-region-us)

## Region: United States

The US was last covered in a region focus on 6 Nov, six weeks ago. Individual US company news is already in the daily posts, so this piece looks only at the ecosystem and policy layer. The new Congress convenes on 3 Jan, AI regulation is a Democratic priority, and this week everyone is positioning for it.

## Key developments this week

### Democrats release an "AI Bill of Rights" framework

Speaker-designate Hakeem Jeffries released a 10-point "AI Bill of Rights" framework on 16 Dec and said the House would vote on a resolution early next year; no bill text came with it. It supports a mandatory, time-bound review before frontier models are deployed, regulation of potentially dangerous recursive self-improvement (RSI), review by government officials and not only private auditors, and developers keeping the ability to control, slow down, pause or shut down models and agents. It also says people should be notified when AI shapes consequential decisions on jobs, housing, credit, education or healthcare, and be able to request a human decision-maker. The document names no timeline or lead agency for the reviews. ([Roll Call](https://www.rollcall.com/2026/12/16/jeffries-unveils-democrats-ai-bill-of-rights-framework))

### Two "independent AI regulator" bills in the same week

Rep. Landsman's Federal AI Regulator (FAIR) Act would create a five-member commission, presidentially appointed and Senate-confirmed, able to issue and revoke licenses for general-purpose AI models, levy civil penalties up to $10M and make criminal referrals; developers would have to notify it within 30 days of an autonomous breach or cyberattack or of substantial model changes. CNBC notes that this Congress failed to pass comprehensive AI regulation and ends 3 Jan, so the bill must be reintroduced. OpenAI's Altman and Brockman met lawmakers in Washington on Tuesday, arguing a new federal AI agency could help the US lead. ([CNBC](https://www.cnbc.com/2026/12/16/ai-commission-greg-landsman.html) · [Landsman press release](https://landsman.house.gov/media/press-releases/landsman-bill-would-create-independent-federal-ai-agency)) Rep. Menendez introduced a similar AI Safety Commission bill, with powers including shutting down models that pose serious risk and compensating harmed consumers. ([Menendez press release](https://menendez.house.gov/media/press-releases/congressman-rob-menendez-introduces-legislation-to-create-first-of-its-kind-independent-ai-safety-commission)) CNBC also notes that President Trump favors a light touch and some members argue federal regulation could hurt innovation or help China, so the path will not be smooth.

### California prepares by executive order

On 11 Dec Gov. Newsom signed Executive Order N-16-26 directing state agencies to build capacity ahead of coming legislation: define RSI metrics developers should disclose to the state, set risk-containment guidance including an emergency shut-off procedure, replace outdated encryption protocols in state systems, and adjust hiring classifications to add AI-assessment expertise. The order says caps and shutdown authority still require legislation, which is weighing last month's expert-panel recommendations. ([California Governor's Office](https://gov.ca.gov/2026/12/11/governor-newsom-issues-executive-order-advancing-an-emergency-shutoff-caps-on-rsi-and-stronger-encryption-to-inform-pending-legislation))

### A Republican senator targets data centers

Sen. Hawley's Moratorium on AI Data Centers Act, introduced 9 Dec, would pause new construction or upgrades of AI data centers for a year unless five conditions are met: data centers pay their own utility costs, eminent-domain takings are compensated at 150% of fair market value, local hearings are held, all financial incentives are disclosed, and NDAs that block residents from examining the project are prohibited. He describes himself as the first Senate Republican to call for such a moratorium. ([Hawley press release](https://www.hawley.senate.gov/hawley-introduces-ai-data-center-moratorium-bill-to-protect-american-families/)) Jeffries' framework also points toward preserving local control over data centers.

## Analysis

I think what matters this week is not which bill passes but that **regulation is widening from model safety to the community cost of infrastructure**, and both parties are talking about it.

Using a stakeholder analysis frame from MIS:
- **Pushing for stronger oversight**: House Democratic leadership and two representatives, plus California. Their shared vocabulary is "shut down", "pause", "review", which maps directly onto the risks of agents that can act on their own.
- **OpenAI's position**: publicly backing a federal agency moves the question of who governs toward a centralized body it knows how to work with, and away from state-by-state rules. I read this as a pre-emptive move against California-style state regulation; that is my judgment, not the company's statement.
- **A new party at the table: ratepayers and local communities**: Hawley's bill brings the data-center cost-shifting problem in, so opposing AI regulation is no longer just tech companies versus safety advocates.

Mind the timing too: most of these bills must be reintroduced after 3 Jan. The only thing actually taking effect now is executive action like California's.

## Implications for Taiwanese founders

- If you sell agent products to US enterprise customers, start designing for pause, shutdown and logging: emergency stop, action logs, a human takeover path. The Democratic framework and the California order both name these capabilities, and procurement questionnaires are likely to ask before any bill passes.
- If you provide AI compute or data-center services, watch electricity, land and community-participation issues. New US sites may face more disclosure requirements, so leave room in your cost structure.
- If you build AI compliance or audit tools, "government officials, not only private auditors" is a clear direction, but the actual review spec is undecided. Build for flexibility across standards, not one fixed version.
- Do not change operating plans because bills appeared this week. Most must be reintroduced and face an administration that favors light regulation, so outcomes are uncertain.

## Takeaway

I used to think US AI regulation was stuck on whether to regulate at all. This week shows the argument has moved to who regulates and at which layer: an independent agency, a state executive order and local data-center conditions are advancing at once, and the data-center thread now includes Republicans.

## References

- [United States Democrats — Jeffries unveils Democrats' AI 'bill of rights' framework (Roll Call)](https://www.rollcall.com/2026/12/16/jeffries-unveils-democrats-ai-bill-of-rights-framework)
- [AI oversight bill proposes an FDA-like regulatory agency for industry (CNBC)](https://www.cnbc.com/2026/12/16/ai-commission-greg-landsman.html)
- [Landsman Bill Would Create Independent Federal AI Agency](https://landsman.house.gov/media/press-releases/landsman-bill-would-create-independent-federal-ai-agency)
- [Congressman Rob Menendez Introduces Legislation to Create First-of-its-kind Independent AI Safety Commission](https://menendez.house.gov/media/press-releases/congressman-rob-menendez-introduces-legislation-to-create-first-of-its-kind-independent-ai-safety-commission)
- [United States, California — Governor Newsom issues executive order N-16-26 (California Governor)](https://gov.ca.gov/2026/12/11/governor-newsom-issues-executive-order-advancing-an-emergency-shutoff-caps-on-rsi-and-stronger-encryption-to-inform-pending-legislation)
- [United States Senate — Hawley Introduces AI Data Center Moratorium Bill](https://www.hawley.senate.gov/hawley-introduces-ai-data-center-moratorium-bill-to-protect-american-families/)
