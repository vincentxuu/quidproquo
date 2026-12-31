---
title: "Region Focus | Latin America"
date: 2027-01-01
category: daily
tags: [ai-agent, region, daily, latin-america]
lang: en
type: deep-dive
description: "Chile's Senate approved its AI bill in general on Dec 23, but the Executive's substitute text drops risk tiers; Brazil pushed its AI law to February 2027; Argentina signed a US tech memorandum with no funding attached; Mexico's Senate filed a 14-title AI framework law. Four countries, four regulatory routes in one month."
tldr: "Chile's Senate approved its AI bill in general on Dec 23 (34 for, 4 abstentions), with amendments due Jan 8, but the Executive's substitute text removes risk tiers, prohibited uses and the high-risk regime. Brazil's lower house delayed the PL 2338 vote to February 2027. Argentina and the US signed a non-binding technology memorandum on Dec 14 with no spending commitment. Mexico's Senate filed a 14-title AI framework law on Dec 10. AWS's Chile region also became generally available."
series:
  name: "AI Region Focus"
  order: 35
---

> :globe: [中文版](/posts/daily/2027-01-01-region-latin-america)

## Region: Latin America

This series last covered Latin America on November 13, seven weeks ago. In that time, AI governance in the region moved from statements to votes. Chile, Brazil and Mexico all took legislative action on AI bills within the same month. Argentina took a different route and traded a diplomatic memorandum for investment pledges.

## This Week's Key Developments

### Chile's Senate approves its AI bill in general, but the Executive's substitute text drops risk tiers

On December 23 the Chilean Senate voted to approve in general the bill regulating AI systems, robotics and related technologies (second legislative stage): 34 in favor, 4 abstentions. Amendments (*indicaciones*) are due January 8, after which the Future Challenges, Science, Technology and Innovation Committee has about a month to draft a consensus text. ([Chilean Senate release, in Spanish](https://senado.cl/comunicaciones/noticias/regulacion-de-la-ia-aprueban-idea-de-legislar-anticipando-el-debate-en))

The detail that matters: the Science Ministry's substitute text would delete the risk tiers, the prohibited uses and the high-risk regime. It would also not require authorization, registration, prior assessment or mandatory certification merely for using or developing AI. In short, the lower house sent over an EU AI Act-style risk framework, and the Executive wants a lighter framework law. This differs from what our November 13 piece expected. That piece described the bill as under review with December 4 as the amendment deadline. In fact, that date slipped: the general vote only came on December 23, and the amendment deadline moved to January 8.

The same week, AWS's South America (Chile) Region, `sa-west-1`, became generally available with three Availability Zones. It is Chile's first AWS region and Latin America's third. AWS plans to invest more than $4 billion, which it estimates will add more than $7.5 billion to Chile's GDP and support about 4,100 full-time jobs a year. ([AWS announcement](https://aws.amazon.com/blogs/infrastructure-sustainability/now-open-aws-south-america-chile-region) · [Amazon press release](https://aboutamazon.com/news/aws/aws-south-america-chile-region-launch)) The December 14 launch date comes from a single [AWS Builder Center community post](https://builder.aws.com/content/3NWsk06JVDpLT6bipc5IzuugGpF/welcome-sa-west-1-what-the-new-aws-chile-region-offers); the official announcement page shows no date.

### Brazil pushes its AI law to February 2027

On December 21, Chamber of Deputies speaker Hugo Motta announced that the vote on the General AI Law (LGIA, PL 2338/23) moves to the next legislature, expected in the first week of February 2027. The vote had been set for December 18, but that session was cancelled because lawmakers were being certified in several states that day. It was rescheduled to a December 21 leaders' meeting, where business-sector representatives asked for more time. Rapporteur Agnaldo Ribeiro (PP-PB) will use the delay to keep consulting industry. The bill covers rules for AI development and use, innovation incentives, user rights and copyright protection. ([Agência Brasil, in Portuguese](http://agenciabrasil.ebc.com.br/politica/noticia/2026-12/regulamentacao-da-inteligencia-artificial-fica-para-fevereiro))

On the infrastructure side, Brazil already passed a data-center tax regime in September. [Law 15.504/2026](https://planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15504.htm), signed by Lula, creates the Redata special regime. It suspends taxes on equipment and components bought by qualifying data centers, covering cloud, high-performance computing, and AI training and inference. ([Agência Câmara](https://camara.leg.br/noticias/1304932-nova-lei-cria-incentivo-fiscal-para-instalacao-de-datacenters-no-brasil)) Brazil's sequence is incentives for infrastructure first, regulation later.

### Argentina signs a US technology memorandum with no money attached

On December 14, Argentine Foreign Minister Pablo Quirno and Michael Kratsios, director of the White House Office of Science and Technology Policy, signed the Technology Prosperity Deal memorandum in Doral, Florida, on the sidelines of the G20 leaders' summit. It covers nuclear energy, critical minerals, AI, space and telecommunications. The document is not legally binding and states that neither government commits to spend any funds. ([Buenos Aires Times](https://batimes.com.ar/news/economy/argentina-and-us-sign-technology-cooperation-deal-at-g20-summit.phtml) · [White House text](https://whitehouse.gov/releases/2026/12/memorandum-of-understanding-between-the-government-of-the-united-states-of-america-and-the-government-of-the-argentine-republic-regarding-the-technology-prosperity-deal))

Separately, the US announced "potential financing" of $3.5 billion through the Export-Import Bank for phase one of a "superintelligence computing campus" in Neuquén province. Pampa Energía supplies the land, and US company Firebird would design, build and operate it. The campus is expected to start operating in 2027 with a 35 MW data center, and total investment is estimated above $10 billion. ([Wired](https://wired.com/story/argentina-and-the-us-sign-a-technology-prosperity-deal-focused-on-ai-critical-minerals-and-space)) The $3.5 billion is potential financing, not an approved loan.

### Mexico's Senate files a 14-title AI framework law

On December 10, senators from five parliamentary groups filed the General Law to Regulate and Promote the Use of Artificial Intelligence in Mexico. It has 14 titles and would create a national AI authority, classify systems by risk, prohibit eight kinds of applications, and set fines that can exceed 36 million pesos. It has been referred to joint committees and has no legal effect until both chambers pass it. ([Análisis Político, in Spanish](https://analisispolitico.com.mx/columnas/ley-inteligencia-artificial-mexico-que-propone-que-prohibiria))

Alonso Tamez, technical secretary of the Senate AI Commission, said the draft judges risk case by case and scales requirements to each company's capacity. The authority must justify why a system is classed as high-risk before demanding certification. He presented the law and the National AI Strategy as complementary instruments. ([El Economista, in Spanish](https://eleconomista.com.mx/tecnologia/quiere-vigilar-mexico-ia-empresas-20261215-849089.html))

## Analysis

I think this week reads best through **transaction cost economics**. Investors don't need the loosest or strictest rules. They need to know when the rules will be settled, and uncertainty is itself a cost.

- **Chile:** the bill is moving, but its substance, meaning whether risk tiers survive, waits on the committee text after January 8. Certainty has not arrived. Still, the AWS region is live, so the sunk hardware cost is already paid.
- **Brazil:** regulation is delayed, but Redata is already law. Companies can compute after-tax data-center costs today, and that certainty partly offsets the LGIA uncertainty.
- **Argentina:** the memorandum carries zero commitment, the $3.5 billion is potential, and the campus starts in 2027. Our November piece cited about 40 MW of existing data-center capacity in Argentina. If this 35 MW campus opens on schedule, one project would nearly match that (my own arithmetic). It is the biggest potential shift, and the softest commitment.
- **Mexico:** it moved from strategy to a draft. The 14-title text combines risk tiers with promotion clauses. Certainty advanced one step, but both chambers still have to pass it.

Overall, there is no single "Latin American model." The region forks into settling taxes first and law later (Brazil), building hardware first and talking law later (Chile), and signing diplomatic paper and waiting for money (Argentina). For global AI vendors, that means assessing each country separately, not using one regional compliance checklist.

## Implications for Taiwanese Founders

- If you build AI compliance or regtech tooling: Chile's January 8 amendment deadline is the key date this month. The committee text will decide whether risk tiers stay. The two versions need different tools: tiers mean classification and assessment, while a framework law leans toward transparency and data governance. Wait for the text before building. Brazil's February vote is the second checkpoint.
- If you sell data-center hardware or cooling: Brazil's Redata incentives are already law, a more reliable demand signal than the Argentine memorandum. Put the 35 MW Argentine campus in forecasts only after the financing is actually approved.
- If you are taking an AI product into Latin America: pick the market where rules are most settled for a first test (Brazil has the tax regime, Chile has a cloud region). Don't build full compliance for Mexico before its draft passes. Spanish and Portuguese localization is a prerequisite for any of them.
- If your product automates decisions (credit scoring, hiring screens, identity verification): Mexico's high-risk categories target exactly these. Building explainability and human review in now is cheaper than retrofitting.

## Takeaway

I assumed Chile's AI bill was following the EU AI Act with only a slow timetable. Reading the Senate's own text showed that the Executive's substitute would remove risk tiers, so the direction is not settled. Meanwhile Brazil moved first on tax and Argentina first on diplomacy, so each country's certainty sits at a different layer. When judging Latin America's AI environment, first tell whether the news is a law, a draft, a memorandum or a financing intent. Their binding force differs a lot.

## References

- [Chilean Senate: AI regulation approved in general, article-by-article debate ahead](https://senado.cl/comunicaciones/noticias/regulacion-de-la-ia-aprueban-idea-de-legislar-anticipando-el-debate-en) (in Spanish)
- [AWS: Now Open, AWS South America (Chile) Region](https://aws.amazon.com/blogs/infrastructure-sustainability/now-open-aws-south-america-chile-region)
- [Amazon: AWS launches South America (Chile) Region, investing more than $4 billion](https://aboutamazon.com/news/aws/aws-south-america-chile-region-launch)
- [AWS Builder Center: Welcome, sa-west-1, what the new AWS Chile Region offers](https://builder.aws.com/content/3NWsk06JVDpLT6bipc5IzuugGpF/welcome-sa-west-1-what-the-new-aws-chile-region-offers)
- [Agência Brasil: AI regulation left for February](http://agenciabrasil.ebc.com.br/politica/noticia/2026-12/regulamentacao-da-inteligencia-artificial-fica-para-fevereiro) (in Portuguese)
- [Planalto: Lei 15.504/2026 (Redata)](https://planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15504.htm) (in Portuguese)
- [Agência Câmara: New law creates tax incentive for data centers in Brazil](https://camara.leg.br/noticias/1304932-nova-lei-cria-incentivo-fiscal-para-instalacao-de-datacenters-no-brasil) (in Portuguese)
- [White House: MOU on the Technology Prosperity Deal, US and Argentina](https://whitehouse.gov/releases/2026/12/memorandum-of-understanding-between-the-government-of-the-united-states-of-america-and-the-government-of-the-argentine-republic-regarding-the-technology-prosperity-deal)
- [Buenos Aires Times: Argentina and US sign technology cooperation deal at G20 summit](https://batimes.com.ar/news/economy/argentina-and-us-sign-technology-cooperation-deal-at-g20-summit.phtml)
- [Wired: Argentina signs Technology Prosperity Deal with US](https://wired.com/story/argentina-and-the-us-sign-a-technology-prosperity-deal-focused-on-ai-critical-minerals-and-space)
- [Análisis Político: Ley de inteligencia artificial, qué propone y qué prohibiría](https://analisispolitico.com.mx/columnas/ley-inteligencia-artificial-mexico-que-propone-que-prohibiria) (in Spanish)
- [El Economista: How does Mexico want to oversee the AI companies use?](https://eleconomista.com.mx/tecnologia/quiere-vigilar-mexico-ia-empresas-20261215-849089.html) (in Spanish)
