---
title: "Region Focus | Japan & Korea"
date: 2026-12-04
category: daily
tags: [ai-agent, region, daily, japan-korea]
lang: en
type: deep-dive
description: "A six-person startup, Pickle, touched off a shopping-agent war in Korea — Naver, Coupang, and Korail all moved to block it — while the government-led 'AI for All' agent services from the three telecoms launch December 15"
tldr: "Korean startup Pickle's AI shopping agent, built by a six-person team, climbed to the fourth-most-downloaded free app in Korea within 40 days, prompting Naver, Coupang, Korail, and Musinsa to block it. The same week, the government-led 'AI for All' program will launch agentic services from SKT, KT, and Kakao on December 15 — and Korail let those three state-backed consortia through while blocking Pickle, drawing fair-competition criticism. Consumer agents and the national-team agent collided in Korea in the same week."
series:
  name: "AI Region Focus"
  order: 29
---

> :globe: [中文版](/posts/daily/2026-12-04-region-japan-korea)

## Region: Japan & Korea

This series last covered Japan & Korea on October 23 — a six-week gap, the second-largest coverage gap globally this week after Europe. In that window, Korea's consumer AI agent ecosystem exploded: a six-person startup climbed to fourth place in the national free app chart within forty days, forcing several of Korea's largest platforms to block it simultaneously — just as the government's own "national team" agent program announced its launch date.

## Key Developments This Week

### Six-person startup Pickle touches off Korea's "AI agent shopping" war; Naver, Coupang, and Korail move to block it

Pickle, an AI agent built by a six-person Silicon Valley team, opened its Korean beta on October 14, letting users delegate phone calls, price comparisons, and purchases to AI. CEO Park Chae-geun said the user base reached 700,000, with daily active users surging almost 39-fold — from Mobile Index data — between October 26 and November 28 to 221,000; by early December it topped Korea's free iPhone app chart and ranked fourth on Google Play. Park's long-term vision is for AI assistants to replace shopping apps entirely, reducing platforms to "databases and backend providers." ([Korea Herald](https://www.koreaherald.com/article/10958329))

But the growth triggered sharp pushback: Naver fully blocked new Pickle logins starting December 2 (it had previously only blocked customer-service queries through AI assistants); Coupang banned all unapproved automated-tool access starting December 4; Korail (Korea Railroad Corporation) restricted Pickle's automated ticket booking, citing scalping prevention and system stability, and fashion platform Musinsa blocked it too, saying abnormal event entries via AI reduce other users' chances. All three mobile carriers said they would not respond to customer-service inquiries made through AI agents. ([Seoul Economic Daily](https://en.sedaily.com/business/2026/12/03/shopping-without-opening-the-app-arrives-coupang-blocks-ai) · [Seoul Economic Daily — Pickle ticket-booking case](https://en.sedaily.com/business/2026/12/03/ai-assistant-pickle-built-by-korean-in-his-20s-sparks))

### Government-led "AI for All" launches December 15 — but Korail lets the state-backed agents through, raising fair-competition questions

South Korea's Ministry of Science and ICT announced on December 2 that "AI for All" (모두의 AI) — built on domestic models by three consortia led by SK Telecom, KT, and Kakao — will launch simultaneously on December 15: SKT's A.Dot All (phone/text-based), KT's Eeum Cube, and Kakao's Doctor TalkTalk, covering tax consultation, official document issuance, location-based recommendations, and personal health management, all connected to government systems. The project opened for public recruitment in July, selected three of six competing consortia in August, and officials say it was accelerated after a presidential personal-data leak incident, framed as a measure to protect data sovereignty and prevent sensitive national information from flowing abroad. ([Korea Herald](https://www.koreaherald.com/article/10956696) · [Yonhap](https://en.yna.co.kr/view/AEN20261202004200320))

The Korea Times reported that Korail — having blocked Pickle and other private agents last month — agreed to let the three government-program consortia's agents access its booking system, raising questions about whether that constitutes preferential treatment. Korail responded that it wasn't discriminating against specific providers but restricting agents that "automatically control the Korail website or app" — without explaining why the state-backed consortia's agents are exempt. ([Korea Times](https://www.koreatimes.co.kr/amp/business/tech-science/20261202/state-backed-ai-agents-access-to-rail-booking-raises-fair-competition-concerns))

### SoftBank and Samsung advance AI agent collaboration at the telecom infrastructure layer

SoftBank and Samsung Electronics announced progress on December 2 in AI-RAN (AI-driven radio access network) collaboration: agents operated independently by each company exchange network conditions, requirements, and evaluation results to jointly solve network configuration problems, built around SoftBank's telecom-specific large language model, LTM (Large Telecom Model). The two companies have been collaborating on 6G and AI-for-RAN since October 2025, and this progress will be showcased at MWC27 Barcelona next year. Unlike Korea's consumer agent war, this is a different front entirely — enterprise-to-enterprise agent collaboration at the telecom infrastructure layer. ([SoftBank press release](https://www.softbank.jp/en/sbnews/entry/20261202_01))

## Deep Dive

I think a Porter's Five Forces analysis fits this week's Korean consumer-agent war best, because Pickle's rise simultaneously shifted power among buyers, suppliers, new entrants, and substitutes — this isn't just one company's success story.

**Buyer power is rising**: Pickle lets consumers hand purchase decisions to AI, bypassing the placement-fee mechanism platforms use to charge merchants for ranking. Park says he wants to charge platforms a transaction commission, but admits "getting Coupang to pay Pickle would be hard today" — buyer power has shifted, but hasn't yet converted into bargaining leverage.

**The barrier to entry is lower than it looks**: a six-person team reaching fourth place in the national free app chart within forty days shows the technical bar (automating existing websites through a browser) isn't high. But Naver, Coupang, Korail, Musinsa, and all three carriers blocking it almost simultaneously shows the real barrier is sustaining access across platforms that actively fight back — not the initial build.

**Suppliers (platforms) are rebuilding collective bargaining power**: multiple platforms took blocking action in the same week, each citing a different reason (data protection, fairness, system stability) — but the combined effect is a coordinated response, more effective than any single platform acting alone, and it squeezes the room third-party agents like Pickle have to operate in.

**The substitute threat comes from the government itself**: "AI for All" designates three consortia, locks in telecom-channel distribution, uses domestic models, and is framed around data sovereignty — essentially a state-subsidized "insider" alternative. Korail's decision to let it through suggests this substitute may win platform trust faster, not because it's technically better, but because of who it is.

## Takeaways for Taiwanese Entrepreneurs

- If you're building consumer AI agent products (shopping assistants, booking agents): Korea shows platforms will block third-party agents for several different reasons at once — data protection, fairness, system stability. Design a platform-authorization or official-API partnership path from the start; don't assume platforms will tolerate an agent bypassing their placement and pricing mechanisms indefinitely — faster growth may draw faster pushback.
- If you're working on government or telecom-related AI projects: Korea's "AI for All" model (government-selected consortia, telecom-channel distribution, domestic models) is worth studying for Taiwan's NCC or telecom operators — but the Korail controversy is also a warning. If Taiwan pursues a similar "national team" agent program, define access rules up front to avoid accusations of favoring specific players.
- If you're in telecom equipment or network infrastructure (MediaTek, Chunghwa Telecom's ecosystem): the SoftBank-Samsung AI-RAN collaboration suggests the next competitive front may shift to the telecom infrastructure layer rather than the consumer app layer. This kind of B2B agent-to-agent collaboration (agents exchanging network state) is worth studying early, rather than focusing only on the consumer market.

## Key Insight

I used to think AI agent commercialization's main battleground was internal enterprise workflow automation. Korea's Pickle case this week made clear that consumer-facing personal agents are already approaching a scale that threatens existing platform business models — a six-person team reached fourth place in the national free app chart within forty days, forcing platforms worth far more than it to block it collectively in the same week. The other twist I didn't expect: the government then stepped in with its own "national team" agent, and Korail's decision to let state-backed consortia through while blocking private startups shifted this from a "business model fight" toward a "who gets to act on your behalf" data-sovereignty question — a front that opened faster than I expected.

## References

- [Korea Herald — Why Koreans love viral AI agent Pickle as Naver and Coupang push back](https://www.koreaherald.com/article/10958329)
- [Seoul Economic Daily — 'AI Assistant Shopping' Works on Gmarket, Not on Coupang](https://en.sedaily.com/business/2026/12/03/shopping-without-opening-the-app-arrives-coupang-blocks-ai)
- [Seoul Economic Daily — AI Assistant 'Pickle' Built by Korean in His 20s Sparks Debate Over Prize Entries](https://en.sedaily.com/business/2026/12/03/ai-assistant-pickle-built-by-korean-in-his-20s-sparks)
- [Korea Herald — AI services developed under govt.-led project to launch Dec. 15](https://www.koreaherald.com/article/10956696)
- [Yonhap — AI services developed under gov't-led project to be launched on Dec. 15](https://en.yna.co.kr/view/AEN20261202004200320)
- [Korea Times — State-backed AI agents' access to rail booking raises fair competition concerns](https://www.koreatimes.co.kr/amp/business/tech-science/20261202/state-backed-ai-agents-access-to-rail-booking-raises-fair-competition-concerns)
- [SoftBank News — How SoftBank Corp. and Samsung Electronics Are Collaborating to Advance Network Operations Through AI Agents](https://www.softbank.jp/en/sbnews/entry/20261202_01)
