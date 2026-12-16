---
title: "How to Draw a Lab Report or a Boarding Pass: The Award-Winning Redesigns Were Never Tested, Three Experiments on Number Lines and Reference Points Were"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, user-research, health, ux]
lang: en
series:
  name: "Infographic Design"
  order: 72
tldr: "In 2013 the US government ran a contest to redesign the patient health record; more than 230 entries came in and the winners were never user-tested. A University of Michigan team ran online experiments with thousands of US adults in 2015 and 2016. Putting the same lab value on a number line helped readers tell 'slightly out of range' from 'actually dangerous'; adding a line labelled 'Many doctors are not concerned until here' cut the share who wanted to call a doctor or go to hospital right away; and for chronic patients, replacing the standard range with a personal goal range worked best, while showing both made things worse. Boarding-pass redesigns went viral among designers in 2010 and were not tested either, until a 38-person comparison in 2025. Give report-style information the right reference point, and before publishing ask at least a few people, 'If this were yours, what would you do next?'"
description: "A reading guide to two famous groups of redesigns, lab reports and boarding passes: Wired's 2010 blood-test makeover, the 2013 Health Design Challenge winners and Tyler Thompson's boarding pass, and which of them were tested. Then the three Zikmund-Fisher team experiments (number lines instead of tables, harm anchors, goal ranges): how they were run, what they measured and the limits the authors admit, followed by later eye-tracking work and systematic reviews, and how Taiwan's My Health Bank lab-results page compares."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-lab-reports-boarding-passes)

Open Taiwan's national health insurance app, My Health Bank, to check a blood test, and any value outside the reference range turns red ([instructions from National Cheng Kung University Hospital's pathology department](https://pathology.hosp.ncku.edu.tw/p/404-1062-271754.php?Lang=zh-tw), in Chinese). Red tells you "abnormal". It does not tell you how abnormal, or whether to book an appointment tomorrow. That question has been argued over in the US for more than a decade. In 2010 *Wired* asked three design teams to redraw blood-test reports, and in 2013 the US health IT office ran a contest to redesign the patient record, receiving more than 230 entries. In the same years designers had another hobby: re-laying out airline boarding passes and posting them online.

These redesigns looked good and were widely shared, but almost none were tested to see whether readers made better decisions with them. The people who did test were Brian Zikmund-Fisher's research team at the University of Michigan. In 2015 and 2016 they ran two rounds of online experiments with thousands of US adults. They compared tables, number lines and number lines with extra reference points, and asked whether readers changed their minds about contacting a doctor right away.

By the end you should be able to do two things. First, add the reference point readers need to report-style information (lab values, bills, report cards, dashboards). Second, run a cheap test before publishing instead of only asking colleagues whether it looks good.

## What decision a lab report has to support

A lab report is not there to be admired. A patient reading it has a handful of choices: nothing to do, ask at the next visit, book an appointment this week, go to the emergency room now. A good design is one that lets readers tell these cases apart.

A traditional report gives one reference point: the standard range, where most healthy people fall. Inside the range is normal; outside it gets a red mark or an H. The trouble is that "outside" covers everything from trivial to serious. A liver enzyme (ALT) slightly above the range and one far above it are both just a red number in a table. [Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en) argues that the same data calls for different forms depending on the judgment the reader has to make. For a lab report the judgment is "how urgent is this?", which is exactly what the three experiments below measure.

## Designers went first: Wired in 2010 and the 2013 contest

### Wired's blood-test makeover

In November 2010 *Wired* published "[The Blood Test Gets a Makeover](https://www.wired.com/2010/11/ff-bloodwork/)". The editors had Lisa Schwartz and Steven Woloshin of Dartmouth Medical School check the content. They then gave three design teams one report each: Mucca Design took the basic blood workup, [David McCandless](https://informationisbeautiful.net/) the heart-disease test, and Jung + Wenig the prostate-specific antigen (PSA) test.

The redesigns shared several moves. Reference ranges moved from the far right of the page to sit beside each number, drawn as bars that show where you fall. Out-of-range results got a note on whether they were a little or a lot low, plus a green-yellow-red palette to flag what needed attention. The PSA report also gave an age-specific range. The magazine was clear about what these were: a "proof of concept", a rebuttal to the idea that ordinary people cannot handle their own health data. The article does not mention any reader testing.

### Health Design Challenge: more than 230 entries, none tested

In late 2012 the Office of the National Coordinator for Health Information Technology (ONC) and the Department of Veterans Affairs launched the [Health Design Challenge](http://healthdesignchallenge.com/). The task was to redesign the health record veterans download through VA's "Blue Button". The original was a plain-text file that the organisers themselves said "looks and feels like a receipt".

There were prizes for overall design, medications, medical history and lab summaries ([contest page](https://healthdesign.devpost.com/)). Entrants only had to submit images or a web page; the rules said "It is not the responsibility of the entrant to build or code a working version", as long as the design was implementable and used the fields of the standard clinical summary format. In January 2013 ONC announced the results on its [blog](https://healthit.gov/blog/consumer/winners-patient-health-record-graphic-design-contest-announced/), calling the number of entries a record. First place went to "Nightingale" by a team at the Chicago design firm gravitytank, with a [$16,000 prize](https://www.vitallaw.com/news/agency-news-winner-of-the-ehr-contest-announced/hld01860c96507bba1000acabd8d385ad169407b).

In [the Nightingale proposal](http://healthdesignchallenge.com/showcase/nightingale/nightingale.pdf), the lab-results page explains that results are "displayed on a spectrum of 'doing well' to 'concerning' statuses rather than specific numbers that patients don't understand". Each item also has a [sparkline](/posts/design/2026-12-10-infographic-tufte-beautiful-evidence-en) of past results, a plain-language explanation and suggestions. That spectrum is close to the gradient number line that later did best in the experiments. But nothing in the proposal describes user interviews or testing, and ONC's announcement only says the reviewers and curators were "inspired".

At the time ONC said curators would pick elements from the winners and build an open-source framework on GitHub that health-record vendors could adopt. The result was [bbClear](https://github.com/blue-button/bbClear), written by M. Jackson Wilkinson, the second-place winner for lab summaries. Its last code commit is from June 2013. We found no record of user testing, deployment evaluation or vendor adoption for any winning entry or for bbClear.

## Experiment 1: the same number, moved from a table to a number line

The Michigan team published "[Graphics help patients distinguish between urgent and non-urgent deviations in laboratory test results](https://pmc.ncbi.nlm.nih.gov/articles/PMC5565988/)" in the *Journal of the American Medical Informatics Association* (JAMIA) in 2017. The introduction states that, to the authors' knowledge, no experiment had tested whether showing test results on number lines instead of tables changes how people interpret them. When they proposed that number lines might be more usable, the source they cited was the *Wired* makeover.

### How it was run

In May 2016 the team recruited US adults from a market-research internet panel, with quotas on age and race, and analysed 1,620 people. Participants imagined they had just had blood drawn and were viewing results on a patient portal. Everyone saw three tests in turn: platelet count, ALT (liver) and serum creatinine (kidney). Each test was shown first slightly out of range and then at a more extreme value; for ALT, first 80 and then 360 (U/L).

Participants were randomly assigned to one of four formats:

- **Table**: value, unit and standard range, similar to what patient portals typically show
- **Simple line**: a grey bar with only the standard range coloured green
- **Block line**: the area outside the standard range split into red, yellow and green blocks, labelled with categories such as "borderline high" and "very low"
- **Gradient line**: the blocks smoothed into a continuous gradient, with only "low" and "high" labels at the ends

For each value participants answered two questions on a 1-to-6 scale: "How alarming does this result feel to you?" and "How urgent of an issue is this result?" They then chose what they would do, from "Nothing" to "Go to a hospital immediately". The main outcome was the urgency score for the extreme value minus the score for the near-normal value: the bigger the gap, the better readers could tell the two apart.

### What it found

Extreme values felt urgent in every format. The differences were in the near-normal values. More than half of the people who saw tables gave ALT 80 and ALT 360 exactly the same urgency rating. With any of the number lines, most people rated the extreme value as more urgent. Intentions moved too: with the gradient line, almost twice as many people were willing to wait until their next appointment about ALT 80 as with the table (figures in the appendix).

The lines differed among themselves. The gradient line separated mild from serious better than the block line (a wider gap between the urgency ratings for the two values) on all three tests, and for platelets the block line was no better than the table. The authors' reading is that the block categories made the display more complex and cancelled out the benefit; how to trade extra context against simplicity needs more research. Effects were smallest for platelets, where small deviations from the standard range can already mean real risk, so reassurance was never the right response.

The authors name two limits. First, the scenario was hypothetical: participants were not looking at their own results and lacked the anxiety of real patients. Second, there is no right answer for how wide the line should be. A narrow range makes small changes look big; a wide one squeezes most results into a short stretch. Rescaling the line for each value is no fix either: there is clear evidence that when the scale changes, readers fail to adjust and keep judging by the old sense of length.

## Experiment 2: adding "Many doctors are not concerned until here"

Among the people recruited in the same round, one more group was randomly assigned to a fifth display. Their results appeared separately in 2018 in the *Journal of Medical Internet Research* (JMIR) as "[Effect of Harm Anchors in Visual Displays of Test Results](https://pmc.ncbi.nlm.nih.gov/articles/PMC5891666/)". This group saw the simple line plus one extra line labelled "Many doctors are not concerned until here". The wording went through several rounds of pretesting with patients. The clinicians on the team chose where to place it; for ALT it sat at 160 U/L.

The authors call this a harm anchor. The standard range tells readers what is normal; the harm anchor tells them what is dangerous; the space between the two is "abnormal but not urgent".

```diagram
title: The same ALT of 80, with different reference points
desc: The first row is a table with only the value and the standard range, so the reader only learns that the result is high. The second row is a number line, so the reader sees where 80 sits among all possible values and that it is not far from the standard range. The third row adds a line labelled "Many doctors are not concerned until here", placed at 160 by the research team's clinicians, not a universal standard; 80 falls between the standard range and that line, so the reader can see "abnormal but not urgent".
caption: Schematic redrawn from the formats described in Zikmund-Fisher et al. 2017 and 2018. Scale and colours are not those of the original study displays.
---
<svg viewBox="0 0 640 330">
  <text class="dg-tag" x="24" y="34">TABLE</text>
  <rect class="dg-box" x="24" y="46" width="592" height="52" rx="6"/>
  <text class="dg-label" x="48" y="72" dominant-baseline="central">ALT</text>
  <text class="dg-label dg-text--warn" x="200" y="72" dominant-baseline="central">80 U/L  H</text>
  <text class="dg-sub" x="400" y="72" dominant-baseline="central">Outside standard range</text>
  <text class="dg-tag" x="24" y="122">NUMBER LINE</text>
  <rect class="dg-box dg-box--accent" x="24" y="152" width="90" height="16" rx="2"/>
  <rect class="dg-box" x="114" y="152" width="502" height="16" rx="2"/>
  <circle class="dg-point" cx="138" cy="160" r="7"/>
  <text class="dg-small" x="138" y="186" text-anchor="middle">Your result: 80</text>
  <text class="dg-small dg-text--accent" x="69" y="144" text-anchor="middle">Standard range</text>
  <text class="dg-small" x="24" y="206">0</text>
  <text class="dg-small" x="616" y="206" text-anchor="end">400</text>
  <text class="dg-tag" x="24" y="242">NUMBER LINE + HARM ANCHOR</text>
  <rect class="dg-box dg-box--accent" x="24" y="258" width="90" height="16" rx="2"/>
  <rect class="dg-box" x="114" y="258" width="502" height="16" rx="2"/>
  <path class="dg-line dg-line--warn" d="M261 248V284"/>
  <circle class="dg-point" cx="138" cy="266" r="7"/>
  <text class="dg-small" x="138" y="300" text-anchor="middle">Your result: 80</text>
  <text class="dg-small dg-text--warn" x="269" y="300">Many doctors are not concerned until here (160)</text>
  <text class="dg-small" x="24" y="320">0</text>
  <text class="dg-small" x="616" y="320" text-anchor="end">400</text>
</svg>
```

The results matched the hypothesis. The harm anchor made near-normal ALT and creatinine results feel less urgent than any of the other three lines did, without lowering the urgency of the extreme values. The clearest change was in intentions: among people shown ALT 80, the share who wanted to contact a doctor urgently or go to hospital fell from 56% with the simple line to 35% with the anchor. Platelets showed almost no effect.

In the discussion the authors list two obstacles to putting this into practice. A harm anchor is a clinical judgment, and different clinicians may reasonably set it in different places. Whether a value should worry a patient also depends on the patient, for example a first diagnosis versus long-term monitoring. They suggest starting with unfamiliar tests used for monitoring, such as liver and kidney checks during long-term medication.

## Experiment 3: for chronic patients, swap the reference point

The third paper, also in JMIR in 2018 with Aaron Scherer as first author, is "[Improving the Understanding of Test Results by Substituting (Not Adding) Goal Ranges](https://pmc.ncbi.nlm.nih.gov/articles/PMC6231727/)". Data were collected in autumn 2015, again from an online panel, with people with diabetes deliberately oversampled; more than six thousand were analysed (details in the appendix).

The question here: what if the standard range is the wrong target for you? The standard range for glycated haemoglobin (HbA1c) is the healthy population's 4.5% to 5.7%. People with type 2 diabetes are usually advised to aim higher than that, and pushing older patients too low can be harmful. Participants imagined having type 2 diabetes, with a doctor setting a goal of 6.5% to 7.5%, and three months later saw a result on a patient portal.

The experiment changed three things at once. First, the value: 6.2% sits between the standard range and the goal, 8.2% is above both. Second, the reference points shown: standard range only, both ranges, or goal range only. Third, the format: table, simple line or block line.

An 8.2% result looked too high however it was drawn. Once again the differences were in the middle value. People who saw 6.2% with a goal range on screen were more likely to say they were below their goal, and felt less discouraged. Showing the goal range alone beat showing both ranges. The gap was largest among participants who actually had diabetes: asked whether their next result should be higher or lower, those who saw both ranges did no better than those given no goal at all, while those shown only the goal range got it right more than 60% more often (figures in the appendix).

The block line did badly again. It already has several coloured bands and category labels; adding a goal range made it harder to find the one comparison that mattered. The authors' explanation is that with more than one reference range on screen, readers cannot tell which comparison is relevant, and they find it hard to set the standard range aside even when a more appropriate goal is right there. The limits again include the hypothetical scenario, and the authors note there is no agreement on who should set goal ranges: health systems, portal vendors, expert panels, individual doctors or patients.

## Beyond the experiments: real patients and later research

All three experiments used hypothetical scenarios and online samples. Later work filled in some gaps.

**Real patients with realistic portals: less tidy results.** A [study](https://pmc.ncbi.nlm.nih.gov/articles/PMC5809992/) by Fraccaro and colleagues at the University of Manchester, published in *BMC Medical Informatics and Decision Making* in 2018, brought 20 kidney-transplant patients into an eye-tracking lab. Patients viewed low-, medium- and high-risk scenarios made up of a full panel of lab results, in three interfaces: a baseline modelled on the hospital's existing portal, and two versions with coloured bars or grouping. Accuracy did not differ significantly between interfaces; 65% of patients underestimated the need for action at least once, and medium risk was hardest. The authors note that they were testing failure to act when action was needed, the opposite of the "alarmed when it isn't urgent" problem Zikmund-Fisher targeted, so the two are not directly comparable.

**Systematic review: most studies use mock data.** A 2024 JMIR [review](https://pmc.ncbi.nlm.nih.gov/articles/PMC11347896/) by van der Mee and colleagues at Maastricht University covered 18 studies. Horizontal bars with coloured blocks scored highest on satisfaction, and adding reference ranges or personal goal ranges improved understanding and reduced the urge to contact a doctor. But 16 of the 18 studies used mock results, and only one used participants' own real results; behaviour and memory were barely measured.

**When patients see results before their doctor.** Under the US 21st Century Cures Act, lab results must be released to patients as soon as they are available, often before a clinician has reviewed them. A 2026 JMIR [review](https://pmc.ncbi.nlm.nih.gov/articles/PMC13222930/) by Lustria and colleagues covers 39 studies. It warns that colours, flags and words like "abnormal" can make results clearer but can also turn minor deviations into alarms. Patients then send repeated messages and phone calls to check whether a clinician has looked. A well-drawn reference point is only one part of the process.

## Boarding passes: another untested redesign everyone shared

The boarding pass is the everyday version of the same problem. In late 2009 Tyler Thompson, creative director at Squarespace, posted a Delta boarding pass on his blog "[Boarding Pass / Fail](http://passfail.squarespace.com/)" and said it looked as if someone had started "puking numbers and letters onto the boarding pass at random". He recalled when he actually needed the pass at JFK and ordered flight, gate, seat and boarding zone in that sequence, marking a.m. and p.m. times with black-on-white versus white-on-black.

From January 2010 other designers sent in their own versions, which he added to the post one update at a time; when [Core77](https://www.core77.com/posts/16434/Tyler-Thompsons-boarding-pass-re-design-pile-on) covered it in April the headline called it a "pile-on". Commenters quickly raised practical limits: airport boarding passes are mostly thermal-printed, so colour versions would not print, and big black areas waste supplies. Thompson added that point to his post and linked Timoni Grone's "practical" redesign that worked within the system's limits.

The wave produced many handsome layouts, but as with the Health Design Challenge, nobody measured whether travellers found their gate faster. Only in 2025 did Abareshi and colleagues in Iran publish [a comparison](https://doi.org/10.1504/ijhfe.2025.151134) in the *International Journal of Human Factors and Ergonomics*: 38 participants used nine paper boarding passes, four in use by Iranian airlines and five redesigned on human-factors principles, with response time and error rate as measures. The [abstract](https://trid.trb.org/View/2655698) says the redesigns performed better, but the participants were young, educated students, and the authors themselves say the results apply only to that group and those tasks. We could read only the abstract, so we cannot say which designs were used or by how much they differed.

## What the redesigns and the experiments each answered

Design contests and designers' self-initiated redesigns share some traits: before-and-after images, changes you can see at a glance, and something easy to share. An experimental paper offers urgency scores and percentages, with no makeover image to pass around. And because the contest rules only asked for designs, designs were what the judges looked at.

This is not a story of designers wrong and researchers right. The *Wired* makeover's idea became the JAMIA paper's hypothesis, and Nightingale's spectrum looks a lot like the best-performing gradient line. The designers' instincts pointed roughly the right way. What the experiments added were the details instinct could not settle: blocks or gradients, adding a reference point or replacing one, and which tests it does not help. That last one matters most. Number lines helped least for platelets, and the harm anchor did almost nothing for them; nobody looking only at the designs would have known.

It also echoes [How Much Should You Trust "Research Shows"?](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en): the three experiments come from one team and two rounds of data collection, and the three number-line groups the harm-anchor paper compares against are the same participants as in the number-line paper. The results point the same way, but independent replications are still scarce, and the Fraccaro study with real patients did not repeat the same question.

## What this says about "understanding"

[Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en) splits "understanding" into comprehension questions and behaviour. The lab-report experiments are a good example. They measured what readers said they would do (behavioural intention), not what they actually did, and preferences barely separated the formats (in the two papers that measured preference, differences among the lines were small). By that yardstick, the table's biggest problem is that half its readers could not tell 80 from 360; whether it looks good comes second.

The other lesson is that adding information does not always add understanding. Blocks added category labels compared with the gradient, and two ranges added a goal compared with one, and both did worse. [When to Use a Table Instead of a Chart](/posts/design/2026-12-10-infographic-when-to-use-tables-en) says tables suit looking up exact numbers; what a lab-report reader really needs is how worried to be.

## Putting it to work

### The test: what decision does the reader make with this number?

Before making any report-style graphic, write down the decision the reader makes after reading it, then ask three questions:

1. **What responses should the reader be choosing between?** For a lab report: nothing / ask next time / book soon / seek care now. For an electricity bill, perhaps: normal / check which appliance / call the utility.
2. **Where are the boundaries between those responses, and who set them?** Each boundary is a reference point to draw. The standard range is only one; a danger threshold, a personal goal or the same month last year may be more useful. Say who set the boundary, because it is a judgment, not data.
3. **Is more than one reference point competing on screen?** If so, first ask whether the one readers need most can replace the others, rather than stacking them all.

### Three things you can do tonight

1. Take a report-style chart you made recently (a report card, KPI dashboard, monthly report) and add a reference point beside each key number, with one sentence saying what it means, such as "only act if it falls below this line".
2. If the display already has two or more reference lines or three or more colour bands, cut back to the one readers need for their decision, and compare before and after.
3. Run a minimal test before publishing: find five people who are not your colleagues, show each one a single version. Within that version, show a mild value and then a serious one, ask "If this were your result, what would you do next?" for each, and write down the answers. A version where the two answers come out about the same is the one to fix.

## Appendix: setup of the three experiments

| | Number lines vs table (JAMIA 2017) | Harm anchor (JMIR 2018) | Goal range (JMIR 2018) |
|---|---|---|---|
| Data collection | May 2016 | Same collection, one extra group | August–October 2015 |
| Analysed | 1,620 | 1,618 (four line conditions) | 6,766 (abstract says 6,776, inconsistent with the text) |
| Tests | Platelets, ALT, creatinine, each near-normal then extreme | Same | HbA1c 6.2% or 8.2%, diabetes scenario |
| Comparison | Table, simple line, block line, gradient line | Simple line + harm anchor vs the three earlier lines | Standard range only / goal added / goal only × table / simple line / block line |
| Main result | Lines lowered urgency for near-normal values, extreme values unchanged; gradient best | Lower urgency and fewer wanting immediate care for near-normal ALT and creatinine; almost no effect for platelets | At 6.2%, goal-only gave best comprehension and least discouragement; block line with goal added did worst |
| Key figures | 56% of table viewers rated ALT 80 and 360 equally urgent; willing to wait on ALT 80: table 27%, gradient 52% | Wanting to contact a doctor urgently or go to hospital for ALT 80: simple line 56%, with anchor 35% | Table viewers correctly saying "below goal": goal only 51%, both ranges 44%; participants with diabetes correctly saying "next should be higher": goal only 44%, both 27%, no goal 23% |
| Limits the authors admit | Hypothetical scenario; hard to choose the displayed range | Hypothetical scenario; harm thresholds are clinical judgments that vary by patient | Hypothetical scenario; no agreement on who sets goal ranges |

## References

- Zikmund-Fisher, B. J., Scherer, A. M., Witteman, H. O., et al. (2017). [Graphics help patients distinguish between urgent and non-urgent deviations in laboratory test results](https://pmc.ncbi.nlm.nih.gov/articles/PMC5565988/). *JAMIA*, 24(3), 520–528.
- Zikmund-Fisher, B. J., Scherer, A. M., Witteman, H. O., et al. (2018). [Effect of harm anchors in visual displays of test results on patient perceptions of urgency about near-normal values: Experimental study](https://pmc.ncbi.nlm.nih.gov/articles/PMC5891666/). *Journal of Medical Internet Research*, 20(3), e98.
- Scherer, A. M., Witteman, H. O., Solomon, J., et al. (2018). [Improving the understanding of test results by substituting (not adding) goal ranges: Web-based between-subjects experiment](https://pmc.ncbi.nlm.nih.gov/articles/PMC6231727/). *Journal of Medical Internet Research*, 20(10), e11027.
- Fraccaro, P., Vigo, M., Balatsoukas, P., et al. (2018). [Presentation of laboratory test results in patient portals: Influence of interface design on risk interpretation and visual search behaviour](https://pmc.ncbi.nlm.nih.gov/articles/PMC5809992/). *BMC Medical Informatics and Decision Making*, 18, 11.
- van der Mee, F. A. M., Schaper, F., Jansen, J., et al. (2024). [Enhancing patient understanding of laboratory test results: Systematic review of presentation formats](https://pmc.ncbi.nlm.nih.gov/articles/PMC11347896/). *Journal of Medical Internet Research*, 26, e53993.
- Lustria, M. L. A., Atrinawati, L., Aliche, O., et al. (2026). [Patient experiences with online laboratory test presentations from access to activation: Systematic review](https://pmc.ncbi.nlm.nih.gov/articles/PMC13222930/). *Journal of Medical Internet Research*, 28, e88259.
- Wired (2010-11-29). [The Blood Test Gets a Makeover](https://www.wired.com/2010/11/ff-bloodwork/).
- Health Design Challenge (2013). [d+collab // The Patient Record: winners showcase](http://healthdesignchallenge.com/); [rules and prizes (Devpost)](https://healthdesign.devpost.com/).
- Panchadsaram, R. (2013-01-17). [Winners of Patient Health Record Graphic Design Contest Announced](https://healthit.gov/blog/consumer/winners-patient-health-record-graphic-design-contest-announced/). HealthIT.gov.
- Legaspi, T. (2013-01-16). [Winner of the EHR contest announced](https://www.vitallaw.com/news/agency-news-winner-of-the-ehr-contest-announced/hld01860c96507bba1000acabd8d385ad169407b). VitalLaw.
- gravitytank (2012). [Nightingale proposal (PDF)](http://healthdesignchallenge.com/showcase/nightingale/nightingale.pdf).
- [blue-button/bbClear](https://github.com/blue-button/bbClear) (GitHub).
- Thompson, T. [Boarding Pass / Fail](http://passfail.squarespace.com/) (blog, posted late 2009, updated from January 2010).
- Noe, R. (2010-04-21). [Tyler Thompson's boarding pass re-design pile-on](https://www.core77.com/posts/16434/Tyler-Thompsons-boarding-pass-re-design-pile-on). Core77.
- Abareshi, F., Ershadipour, M., Mokarami, H., & Choobineh, A. (2025). [Usability comparison of boarding pass designs: A human performance analysis among Iranian air travellers](https://doi.org/10.1504/ijhfe.2025.151134). *International Journal of Human Factors and Ergonomics*, 12(3), 183–205. ([TRID abstract](https://trid.trb.org/View/2655698))
- Huang, K.-C. (NCKU Hospital Department of Pathology). [Checking lab results with the NHI mobile app](https://pathology.hosp.ncku.edu.tw/p/404-1062-271754.php?Lang=zh-tw) (in Chinese).
