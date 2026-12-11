---
title: "Who Polices Misleading Charts: Annual Reports, Ad Rulings and Political Leaflets"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, regulation, advertising, misinformation, reading-guide]
lang: en
series:
  name: "Infographic Design"
  order: 32
tldr: "UK research found 30% of financial graphs in annual reports materially distorted, mostly in the company's favour; only commercial ads get penalised, while annual-report graphs go unaudited and political leaflets are largely exempt. Before publishing, compute the distortion index (readers notice above 10%), compare like with like, and let readers verify the source."
description: "A reading guide to Beattie & Jones's 1992 study of graphs in annual reports and their 2002 distortion-threshold experiment, set against UK ASA rulings, Taiwan Fair Trade Commission decisions, UK election bar charts and Taiwan's election law: which venues penalise a skewed chart, which do not, and a pre-publication distortion check."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-misleading-chart-regulation)

In late 2019 a Taipei developer leafleted for a new building in Zhongshan District. The flyer carried a bar chart headed "Rents keep hitting new highs": six bars climbing from NT$60,000 to NT$75,000 a month, next to the claim "rents up as much as 25%". When Taiwan's Fair Trade Commission pulled the leases, the six bars turned out to be six different flats, each rented with between zero and three parking spaces. Comparing any two flats on equal terms, none had risen 25%. [The Commission fined the developer NT$2 million](https://www.ftc.gov.tw/uploadDecision/27e3a664-781e-4d22-aeb0-49de6eb17e95.pdf).

Put the same trick in a company annual report and nobody fines anyone. Put it on an election leaflet and the UK advertising regulator says outright that it will not intervene. Whether a skewed chart gets you into trouble depends less on how skewed it is than on where it appears.

Two classic papers on this come from UK accounting researchers Vivien Beattie and Michael John Jones. [The 1992 paper](https://eprints.gla.ac.uk/796/1/Beattieaccbusres1992.pdf) was the first systematic measurement of how far graphs in UK annual reports were drawn out of proportion; [the 2002 paper](https://eprints.gla.ac.uk/772/1/Acc_AudAcc_Jo_15%284%29546-564.pdf) used an experiment to find how much distortion readers can actually see. Charts in ads have been penalised by the UK Advertising Standards Authority (ASA) and Taiwan's Fair Trade Commission; political material is barely policed at all. By the end you should be able to run a distortion check before you publish, and know which kind of venue your chart sits in.

## Graphs in annual reports: what the 1992 study counted

The financial statements in an annual report are audited; the charts, photos and chairman's letter around them are not. Around 1990, large UK companies' annual reports were turning into PR documents, the number of graphs was growing, and the accounting press had begun citing examples of exaggerated ones. One retailer's [profit rose 136% over four years while the bar representing it grew 330%](https://eprints.gla.ac.uk/796/1/Beattieaccbusres1992.pdf). These were anecdotes; nobody knew how common the problem was.

The authors took every second company from the 500 largest UK listed firms, requested their 1989 annual reports and ended up with 240. They first counted who used graphs, then measured how far the graphs departed from the numbers.

**Who draws graphs.** About four in five companies used graphs. The split came over whether to graph key financial variables, meaning turnover, profit, earnings per share and dividends. Of companies whose earnings per share rose that year, 73% graphed at least one; of those whose earnings fell, only 41% did. The authors call this selectivity: you draw the graph in good years.

**How accurate the graphs are.** They used a measure called the graph discrepancy index (GDI), adapted from Tufte's [lie factor](https://archive.org/details/tufte_visual_display_of_quantitative_information_low-res):

> GDI = (percentage change shown by the bars ÷ percentage change in the data − 1) × 100%

Take the worked example from the 2002 paper. Sales rise from £5m to £10m, so the data rise 100%. The first bar is drawn 5 cm tall and the last 10.5 cm, so the graph shows a 110% rise. The GDI is +10%: the graph exaggerates growth by a tenth. A GDI of zero means the graph is drawn to scale; a negative value means it understates the trend.

Following Tufte, the authors treated anything beyond 5% as substantial distortion rather than drawing error. Of 465 key financial graphs, [30% crossed that line](https://eprints.gla.ac.uk/796/1/Beattieaccbusres1992.pdf). Leaving aside cases where the direction was ambiguous, three quarters of the distorted graphs flattered the company, almost all by making a rising trend look steeper.

The most common cause was not the familiar truncated vertical axis, which accounted for only 17 graphs. In 118 the graph was simply not drawn to scale. Annual-report bar charts often have no vertical axis and no gridlines, the bars are stretched to whatever height looks good, and readers have no scale to check against. Not one distorted graph explained itself in a footnote.

The authors concluded that companies were actively manipulating the graphs in their annual reports, that nobody was responsible for checking them, and that the responsibilities of auditors and directors for graphs should be made explicit.

## How much distortion can readers see: the 2002 experiment

After 1992, researchers in Australia, the US, Hong Kong and continental Europe applied the same method to their own annual reports. The 2002 paper summarised nine such studies: using the 5% cut-off, [the share of distorted graphs ranged from 24% to 68%](https://eprints.gla.ac.uk/772/1/Acc_AudAcc_Jo_15%284%29546-564.pdf). But the 5% line came from Tufte and accounting convention. Nobody had tested whether 5% actually fools readers.

So Beattie and Jones ran an experiment. The subjects were 52 second-year business students who had taken a year of accounting. They saw the five-year column graphs typical of annual reports, with no scale values, mimicking what appears in real reports. Each trial projected two graphs for 3 seconds: a baseline showing earnings doubling over five years, and a version whose trend was made steeper by one of six amounts from 5% to 50%. Subjects answered which company had performed better, or whether they were the same.

Results:

- At 5%, almost everyone said "no difference".
- At 10%, most people still said no difference, but answers had started to lean towards the distorted graph.
- At 20%, between half and three quarters saw a difference; at 30% and above, more than 85% did.

The authors wrote down the cautious version: if graphs are not to distort readers' perception of performance, no measurement distortion above 10% should be allowed. Subjects who rated their own financial understanding lower were the most likely to be misled.

That 10% needs to travel with its conditions. It measures whether people can tell which of two side-by-side graphs looks better after 3 seconds. The experiment used one graph form and one growth rate, and did not measure what investment decisions anyone made; the authors say so themselves. What it does is give the 1992 numbers meaning: at a 10% cut-off, [a fifth of the key financial graphs](https://eprints.gla.ac.uk/796/1/Beattieaccbusres1992.pdf) in those UK reports still exceeded the line, a level of distortion readers can detect.

### What later research changed

The GDI has flaws of its own. Beattie and Jones's [2008 literature review](https://eprints.gla.ac.uk/5954/1/5954.pdf) collects the criticisms. When the data barely move, a tiny drawing error makes the index explode; when the data do not change at all, the denominator is zero and the index cannot be computed. In 2005 Mather and colleagues proposed a relative graph discrepancy index (RGD), which simply compares the height of the last bar as drawn with the height it should have, given the data and the chart's scale.

Change the ruler and the conclusion can change a lot. [A 2026 South African study](https://doi.org/10.3390/ijfs14100283) measured graphs in 200 integrated reports (annual reports that combine financial and sustainability information) from the 40 largest companies on the Johannesburg Stock Exchange. By the GDI, more than half the key financial graphs were materially distorted; by the RGD, fewer than one in five. Under neither measure did distortion favour management more often than it worked against it. The authors' reading is that today, choosing which numbers to graph is a stronger impression-management tactic than drawing them out of proportion.

That brings back the distinction the 1992 paper drew: selectivity and measurement distortion are two different kinds of manipulation. The second is easier to measure; the first is harder to catch.

## Annual reports: graphs were never inside the audit

The 1992 paper called for guidance. In a 2000 discussion paper the UK Accounting Standards Board [made five recommendations on graphs](https://eprints.gla.ac.uk/772/1/Acc_AudAcc_Jo_15%284%29546-564.pdf): avoid selectivity in the variables and in the length of time series shown, avoid measurement distortion, use simple two-dimensional formats, and put related commentary next to the graph. They were recommendations, nothing more.

The 2008 review put it plainly: [graphs in annual reports are unaudited and unregulated in most Western countries](https://eprints.gla.ac.uk/5954/1/5954.pdf). The main exception is a graph the law requires: both the UK and the US make quoted companies show total shareholder return against a market index. The law requires one particular chart to appear but says nothing about whether the voluntary ones are drawn accurately. The 2026 South African study likewise notes that content outside the financial statements in integrated reports is not audited.

So graphs in annual reports are mainly being counted by researchers.

## Commercial ads: how the UK ASA rules

In the UK, ads are judged against the advertising codes by the [ASA (Advertising Standards Authority)](https://www.asa.org.uk/). It is an industry-funded self-regulatory body and cannot fine anyone. When a complaint is upheld, the ad must not appear again in that form. [Advertisers who refuse can be named on the ASA website, have their paid search ads removed and be refused space by media owners](https://www.asa.org.uk/codes-and-rulings/sanctions.html); only as a last resort are they referred to Trading Standards, which has statutory powers.

Four rulings involving charts each show a common mistake:

| Ruling | Chart | What the ASA decided |
|---|---|---|
| [Direct Bullion (2017)](https://www.asa.org.uk/rulings/db-london-ltd-a17-395980.html) | A gold dealer's TV ad: "29.7% Rise (2016)", with a line climbing steadily | The 29.7% was substantiated; the line was not. The gold price peaked in July and fell back, yet the line kept rising. Right number, wrong shape, still exaggeration |
| [BitMEX (2019)](https://www.asa.org.uk/rulings/hdr-global-trading-ltd.html) | A two-page national newspaper ad: ten years of bitcoin prices on a logarithmic vertical axis (each step up multiplies by 10 rather than adding a fixed amount, which flattens big swings at high prices) | Log scales are a valid way to show data, but general newspaper readers lack the specialist knowledge and the ad gave no explanation. They would read a swing from about $1,000 in early 2017 to $14,000 that November and back to $4,000 by early 2019 as a gentle decline after a peak |
| [Prosperi Academy (2025)](https://www.asa.org.uk/rulings/zimran-ltd-a24-1265945-zimran-ltd.html) | An investing-course app ad: account balances and a chart ticking ever upwards | The advertiser said the figures were simulated, but the ad did not make clear they were fictional; it showed only profitable transactions, never a loss |
| [Mamedica (2026)](https://www.asa.org.uk/rulings/mamedica-ltd-a25-1312203-mamedica-ltd.html) | A medical cannabis clinic's website: a bar chart of "Average Year 2 Clinic Fees", £0 for the clinic, hundreds of pounds for rivals | One £0 plan was open only to students, veterans or people on benefits; first-year fees and included services differed but went unmentioned; the chart gave no sources or method, so consumers could not verify it |

Taken together, none of the four rulings rests on a drawing rule such as "start the axis at zero". Each time the ASA asks the same question: does the impression an ordinary reader takes away match the facts? A technically valid method (a log scale) can still fail, because who the audience is counts in the judgement.

## Commercial ads: how Taiwan's Fair Trade Commission fines

In Taiwan, false advertising falls under Article 21 of the [Fair Trade Act](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0150002), enforced by the Fair Trade Commission (FTC). The big difference from the ASA is that it can fine directly, up to NT$25 million.

The FTC has no rules specifically about charts. The closest are its [guidelines on comparative advertising](https://law.ftc.gov.tw/law/LawContent.aspx?id=GL000217). Point 5 lists eight kinds of unlawful comparison, and several read like a chart checklist: comparing products of different grades, applying different bases to the same comparison, giving an "inappropriate summary or interpretation" of the data cited, and showing only the items you win on.

Three decisions each match one of them:

- **Stitching different things into one trend.** The developer's chart from the opening drew six different flats with different numbers of parking spaces [as if one flat's rent were rising](https://www.ftc.gov.tw/uploadDecision/27e3a664-781e-4d22-aeb0-49de6eb17e95.pdf), and was fined NT$2 million. This is the annual-report researchers' selectivity taken to its extreme: every data point is real, and the trend they make together is false.
- **Mixing totals with per-unit figures.** In 2017 a nappy maker's video had mothers pour 600 cc of water into its nappy and a rival's. Reviewing the test reports the company supplied, Taiwan's standards bureau pointed out that the two nappies weighed different amounts to begin with, and that [per gram of nappy, the two absorbed the same](https://www.ftc.gov.tw/uploadDecision/4c624a1a-da02-4e0b-b78b-bc39fe4b06c0.pdf). The FTC called this an inappropriate interpretation and, together with a claim that "over 90% of mothers would switch" based on asking 21 people, fined the company NT$800,000.
- **Comparing different points in time.** In 2023 a children's monthly put a comparison table on its website setting its own March 2022 issue against a rival's February 2021 issue. The two issues were 13 months apart; [the fine was NT$100,000](https://www.ftc.gov.tw/internet/enterprise/doc/docDetail.aspx?uid=126&docid=17678) (in Chinese).

In all three, the problem lay in how the data were chosen, joined and compared, not in an axis drawn a few millimetres off. That points the same way as the 2026 South African study.

## Political ads: barely policed

The ASA's 2024 explainer is blunt: [political ads do not have to follow the advertising rules that prohibit them from being likely to mislead](https://www.asa.org.uk/news/why-the-asa-doesn-t-regulate-political-ads.html). Political ads are already banned from UK TV and radio; non-broadcast ads whose main purpose is to influence voters are exempt from the code the ASA administers. The ASA withdrew from this area in the late 1990s, because the parties had not agreed to be regulated and a non-statutory, industry-funded body should not restrict speech around elections without that mandate.

The result is the UK's leaflet "bar chart wars". During the 2019 general election, [BBC Reality Check](https://www.bbc.co.uk/news/uk-politics-50375532) examined several Liberal Democrat charts. One used European Parliament election results with a scale that stopped at 10,000 votes, making the party look far ahead; in fact the Brexit Party won almost 18,000 votes and Labour also beat the Lib Dems. Another rested on a poll of just 405 people asked a hypothetical question: if only the Conservatives and Lib Dems were competitive here, how would you vote? In 2024, [one leaflet simply left out the bar for the sitting Conservatives](https://www.bbc.com/news/articles/c722gl8rzdro).

During the 2024 campaign the UK Office for Statistics Regulation (OSR) issued a [statement](https://osr.statisticsauthority.gov.uk/guidance/statement-on-the-presentation-of-political-support-statistics/) with two recommendations. First, state the definition, source and date of the figures. Second, draw the bars in proportion, with the vertical axis starting at zero. It also explained that polls and past election results are not official statistics and fall outside its remit; people with concerns should contact the party that published the leaflet.

Taiwan is different in one respect. Article 21 of the Fair Trade Act covers what businesses say about products, so campaign material is outside it. But [Article 53 of the Civil Servants Election and Recall Act](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=53) (in Chinese) requires anyone publishing a poll during an election period to state the polling organisation, lead researcher, dates, sampling method, population, sample size, margin of error and funding source. From ten days before polling day, publishing polls is banned altogether, and [parties and candidates who break the rule can be fined NT$200,000 to NT$2 million](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=110) (in Chinese). The rule is about attaching a source to poll figures, not about whether the bars are drawn to scale; and figures that parties and candidates present as their own estimates do not need those details.

TV news falls to Taiwan's National Communications Commission (NCC). Satellite broadcasting law requires news to follow a [fact-checking principle](https://api.ncc.gov.tw/chncc/app/artwebsite?id=353&module=artwebsite&serno=null) (in Chinese), backed by fines. During the 2022 local elections, two news channels swapped candidates' vote counts on screen or let tallies stall. The NCC's response the following year was to [send letters requiring improvement](https://www.ncc.gov.tw/chncc/app/data/view?module=news&id=50&serno=48991_8_news) (in Chinese), asking the channels to explain to viewers where their vote counts came from and how they were calculated. The NCC checks whether the numbers have a basis, not whether the graphics are drawn to scale.

## Summary: which box is your chart in

| Venue | Who polices it | Consequence of a skewed chart |
|---|---|---|
| Company annual and sustainability reports | Graphs fall outside the audit; mainly counted by researchers | No penalty |
| UK commercial ads | ASA | Ad withdrawn, advertiser named; referral to enforcement only if they refuse |
| Taiwan commercial ads | Fair Trade Commission | Fines; comparative ads are the usual trouble spot |
| UK political material | Not the ASA; the OSR can only advise | Fact-check coverage and voters' reaction |
| Taiwan election polls | Election commissions, under the election law | Fines for missing source details; chart drawing is not covered |
| Taiwan TV news | NCC | Fines for factual errors; vote-count errors have so far drawn only improvement letters |

## Are these two papers still worth reading

Yes, for two reasons.

First, they remain among the few studies that put a number on how much distortion is too much. The experiment is narrow, but the 10% figure rests on data rather than on a style guide's instinct. When a designer has to argue with a manager about "making the bar a little taller", this is one of the few pieces of evidence available.

Second, the 1992 paper already split manipulation into "what you choose to graph" and "how you draw it". Thirty years on, both research and rulings are moving towards the first. The South African study finds selection the stronger tactic; what the ASA and the FTC penalise is mostly mismatched comparison bases, showing only the good side, and charts readers cannot verify.

Who steps in when readers are misled? The answer is that rules exist only where money changes hands, and they mostly target how the data were chosen, not how the lines were drawn. Everywhere else, including your slides, reports and social media graphics, it is up to whoever makes the chart. Elsewhere in the series, "[What Goes Wrong with Pie Charts, 3D and Area Icons](/posts/design/2026-12-10-infographic-pie-3d-area-en)" covers why areas and angles get misread; the checks below work alongside it.

## A distortion check before you publish

Take a trend or comparison chart you are about to publish and spend ten minutes on these four steps:

1. **Compute the GDI once.** Measure the pixel heights of the first and last bars, work out the percentage change on the chart, and compare it with the percentage change in the data. If it is off by more than ±5%, go back and fix it. 5% is the threshold the 1992 paper used for "material" distortion, stricter than the 10% at which readers start to be swayed, so it leaves a margin. Charts drawn automatically by charting tools are usually fine; design files where someone has dragged the bars by hand are where this goes wrong.
2. **Check that every point compares like with like.** The same product, the same unit (total or per unit), the same time period. As the developer's chart shows, joining six different flats into one line gives a wrong chart even when every number is right.
3. **Let readers verify it.** Put the source, date and method on or under the chart. Conditions on an offer (only some people qualify, only year two counts) belong next to the chart, not in a footnote.
4. **Show the whole period.** Do not stop at the peak or show only the winning trades. If you use a log scale, label it as logarithmic on the chart, or switch to a form a general reader can read.

If the chart is an ad, compares you with a competitor, or uses numbers to suggest that buying will pay off, in Taiwan it is already within the FTC's reach, and these four steps are the minimum.

## References

- [Beattie, V. & Jones, M. J. (1992). The Use and Abuse of Graphs in Annual Reports: Theoretical Framework and Empirical Study. Accounting and Business Research, 22(88), 291–303.](https://eprints.gla.ac.uk/796/1/Beattieaccbusres1992.pdf)
- [Beattie, V. & Jones, M. J. (2002). Measurement distortion of graphs in corporate reports: an experimental study. Accounting, Auditing & Accountability Journal, 15(4), 546–564.](https://eprints.gla.ac.uk/772/1/Acc_AudAcc_Jo_15%284%29546-564.pdf)
- [Beattie, V. & Jones, M. J. (2008). Corporate reporting using graphs: a review and synthesis. Journal of Accounting Literature, 27, 71–110.](https://eprints.gla.ac.uk/5954/1/5954.pdf)
- [Maleka, R. M., Gregory, V. M. & Phesa, M. (2026). Graphs as an Impression Management Tactic: Evidence from JSE Top 40 Integrated Reports Before, During and After a Crisis. International Journal of Financial Studies, 14(10), 283.](https://doi.org/10.3390/ijfs14100283)
- [Tufte, E. R. (1983). The Visual Display of Quantitative Information (archive.org scan)](https://archive.org/details/tufte_visual_display_of_quantitative_information_low-res)
- [ASA Ruling on DB London Ltd t/a Direct Bullion (2017-12-20)](https://www.asa.org.uk/rulings/db-london-ltd-a17-395980.html)
- [ASA Ruling on HDR Global Trading Ltd (2019-08-14)](https://www.asa.org.uk/rulings/hdr-global-trading-ltd.html)
- [ASA Ruling on Zimran Ltd t/a Prosperi Academy (2025-01-15)](https://www.asa.org.uk/rulings/zimran-ltd-a24-1265945-zimran-ltd.html)
- [ASA Ruling on Mamedica Ltd (2026-01-28)](https://www.asa.org.uk/rulings/mamedica-ltd-a25-1312203-mamedica-ltd.html)
- [ASA: Sanctions](https://www.asa.org.uk/codes-and-rulings/sanctions.html)
- [ASA: Why the ASA doesn't regulate political ads (2024-05-02)](https://www.asa.org.uk/news/why-the-asa-doesn-t-regulate-political-ads.html)
- [Office for Statistics Regulation: Statement on the presentation of political support statistics (2024-06-19)](https://osr.statisticsauthority.gov.uk/guidance/statement-on-the-presentation-of-political-support-statistics/)
- [BBC Reality Check: Are Lib Dem bar charts and posts on tactical voting misleading people? (2019-11-14)](https://www.bbc.co.uk/news/uk-politics-50375532)
- [BBC More or Less: Tactical voting: What to watch out for on leaflets telling you who can win your seat (2024-07-02)](https://www.bbc.com/news/articles/c722gl8rzdro)
- [Fair Trade Commission Decision No. 110016 (Boyuan Construction, 2021)](https://www.ftc.gov.tw/uploadDecision/27e3a664-781e-4d22-aeb0-49de6eb17e95.pdf) (in Chinese)
- [Fair Trade Commission Decision No. 106025 (Kimberly-Clark, 2017)](https://www.ftc.gov.tw/uploadDecision/4c624a1a-da02-4e0b-b78b-bc39fe4b06c0.pdf) (in Chinese)
- [Fair Trade Commission press release on a children's monthly comparison table (2023-12-29)](https://www.ftc.gov.tw/internet/enterprise/doc/docDetail.aspx?uid=126&docid=17678) (in Chinese)
- [Fair Trade Commission guidelines on comparative advertising cases](https://law.ftc.gov.tw/law/LawContent.aspx?id=GL000217) (in Chinese)
- [Fair Trade Act (Laws & Regulations Database of the ROC)](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0150002) (in Chinese)
- [Civil Servants Election and Recall Act, Article 53](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=53) (in Chinese)
- [Civil Servants Election and Recall Act, Article 110](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=110) (in Chinese)
- [NCC FAQ on news broadcast without fact-checking](https://api.ncc.gov.tw/chncc/app/artwebsite?id=353&module=artwebsite&serno=null) (in Chinese)
- [NCC press release on rulings against programmes, including 2022 election-night vote counts (2023-05-24)](https://www.ncc.gov.tw/chncc/app/data/view?module=news&id=50&serno=48991_8_news) (in Chinese)
