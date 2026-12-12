---
title: "When Public Information Becomes Identification: Korea's COVID Route Disclosures, the 2020 Switch to Place Lists, and China's Red Health Codes"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, privacy, korea, china, ethics]
lang: en
series:
  name: "Infographic Design"
  order: 69
tldr: "In 2020, Korean local governments published each COVID patient's timed movements; an analysis of 970 cases found home or workplace locations exposed in over 70% of them. An October 2020 guideline switched to a list of places, exposure times and disinfection status, which still answers the only question readers had: was I there? China's health code showed a single colour, and in 2022 Zhengzhou officials improperly turned 1,317 bank depositors' codes red. Before publishing, make each row a place rather than a person and try to re-identify someone yourself; give every status colour its basis and an appeal route."
description: "A reading of two cases where information design hurt people: Korea's 2020 disclosure of COVID patients' routes, Jung et al.'s 970-case privacy study, the National Human Rights Commission's 2020 statement and first violation ruling in 2021, and the October 2020 guideline that replaced per-person routes with place lists; then China's health code, the June 2022 red codes assigned to Zhengzhou bank depositors, and the end of code checks in December 2022. Closes with three checks before publishing information and one human-review rule for agents."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-korea-routes-health-code)

In spring 2020, local governments across South Korea posted the movements of every new COVID patient on their websites and social media. What time the person walked from home to which subway station, how long they spent in which shop that afternoon, when they went to which clinic for a test: all of it was listed. The aim was to let residents check for themselves whether they had been in the same place at the same time. International coverage often praised it as part of Korea's "transparent" response.

The same year, China handled the same problem the opposite way. Everyone carried a health code on their phone, green, yellow or red, and had to show it to enter the subway, a mall or their own housing compound. One gave readers too much information; the other gave them a single colour. Both went wrong. Korea's routes let patients be recognised and shamed, and the whole disclosure format was replaced that October. China's health code was used by local officials in June 2022 to stop bank depositors from protesting.

This piece reads the two cases together to answer two questions. First, why does public information meant for "check for yourself" turn into identification? Second, when one colour decides whether you can leave the house, how can you tell whether it has been tampered with? By the end you should be able to check any public information for re-identification before it goes out, and know what a status colour needs next to it.

## Korea, 2020: a timetable for every patient

The disclosures had a legal basis: Article 34-2 of the Infectious Disease Control and Prevention Act, amended after the 2015 MERS outbreak. Once the crisis alert reached "caution" or above, the government had to publish patients' movement paths, transport, treating hospitals and contact status. The law said what to publish, not in what format.

So each local government designed its own. [Jung and colleagues' 2020 study](https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2020.00305/full) reproduces one Seoul disclosure, with place names replaced by random strings. The format was one block per patient. It opened with the person's age, sex and neighbourhood, then the likely infection route. Then, day by day and slot by slot, it listed where they went, how they got there, whether they wore a mask, and whether the place had been disinfected. Three days in a row of walking from home to the same subway station at the same hour were listed too.

As a format there is nothing wrong with it: complete, chronological, with places and times. The problem is that it is grouped by person: each block is one person, and every row inside it is that person's movements. Readers had one judgement to make: "Was I there?" The table also answered several other questions: how old this person is, roughly where they live, when they leave home each day, and who they spend time with.

## What one table gives away: an analysis of 970 patients

Jung and colleagues collected the published data on 970 patients from seven metropolitan cities over the first three months of the outbreak and scored each case on a privacy-risk scale they built. Daegu was excluded because its outbreak moved too fast for it to publish routes.

Sex was disclosed in every case, and age in 86.5% of cases. Home or workplace locations were exposed, at varying precision, in more than 70% of cases. Even without an address, the researchers could infer one. A log saying "4 minutes in total to walk from home to a convenience store and back", plus that store's full address, puts the home within a few minutes' walk. The researchers converted walking time at 3 km/h and graded how precise each location was: anything within 20 minutes on foot (about 1 km) fell into the road-name level of a Korean address, which narrows the home down to a particular road.

Relationships leaked often too: 48.7% of cases revealed who the patient was connected to, or went somewhere with. The authors mention one case they left out of their analysis: a patient whose route overlapped with a relative's was accused online and in the media of having an affair, which turned out to be a rumour. In another 24.1% of cases, repeated places and times exposed a daily routine, such as a fixed commute or a regular church.

The Korea Centers for Disease Control had issued a guideline on 14 March telling local governments to leave out "information that identifies a specific person". Comparing before and after, the study found declines only for workplace, hobbies, religion and routine; age, sex and nationality hardly changed. The authors' reading: the guideline stated a principle, each tracing officer interpreted it differently, and it is hard to foresee at the moment of publishing how several pieces combine to point to one person.

The study measured what was published, not what readers did with it. It is a content analysis and did not follow up on the harm patients actually suffered.

## Two statements from the human rights commission

[The National Human Rights Commission's chair issued a statement on 9 March 2020](https://www.humanrights.go.kr/site/program/board/basicboard/view?boardid=7605121&boardtypeid=24&menuid=001004002001). It accepted that publishing places and times was necessary, but said patients' private lives were being exposed "필요 이상으로" (beyond what was necessary). Some patients were being blamed, mocked and vilified online. The statement cited a Seoul National University public health survey: respondents feared being blamed as a patient more than they feared catching the virus. It also raised a concern that detailed routes might make people with symptoms reluctant to come forward or get tested. That was a concern; no study has since confirmed or refuted it.

The part designers should read is the recommendation: "개인을 특정하지 않고 시간별로 방문 장소만을 공개". In other words, do not say which person; publish only the places visited, by time, together with their disinfection status. Seven months later, that is the format the government adopted.

[In October 2021, the commission ruled for the first time that a specific route disclosure violated someone's rights](https://www.hani.co.kr/arti/society/society_general/1015728.html). The complainant tested positive in May 2020. His city posted his age bracket, sex, area of residence and a visit to an Itaewon club on social media, and pinpointed his workplace down to the floor and spot. The city argued it had followed the law and guidelines, and that he "could not be identified, so there was no room for a privacy violation". The commission disagreed. He was the city's only new case that day, and with the workplace named, people around him could easily tell it was him. The club visit was a week before his symptoms began, outside the disclosure window the guideline set at the time.

The lesson for designers is concrete: whether a person can be identified cannot be judged field by field. Age bracket, sex and workplace each point to no one on their own. A fact outside the data, "only one case in the city today", turned all of them into identification.

## October 2020: from people to places

In September 2020, the National Assembly amended the act to add a proviso: sex, age and other information unrelated to preventing infection must not be published. In early October the central disease control headquarters issued its [guideline on disclosing patients' movement paths (1st edition)](https://www.hscity.go.kr/component/resrce/file/ND_resrceFileDownload.do?fileSn=1&resrceSn=581&resrceVer=1). [Yonhap's report](https://www.yna.co.kr/view/AKR20201009054900530) put the change plainly. Places a patient visited used to be listed by time slot; from now on, disclosure would be organised by place, giving the exposure date and time.

The four-page guideline set out the following:

- **Not to be published**: sex, age, nationality, residence below the neighbourhood (eup/myeon/dong) level, workplace name (unless the workplace may have exposed an unspecified number of people).
- **Time window**: from two days before symptoms to the day of isolation.
- **Presentation**: no per-person routes. All places to be disclosed go into one list, with columns for area, type of place, business name, address, exposure time and disinfection status.
- **When not to publish**: when everyone who was at the place has already been identified.
- **Deletion**: remove the listing 14 days after the last contact.
- **Accessibility**: do not upload only images; publish as text so blind and low-vision readers can access it.

The guideline includes a "standard example" and a "non-compliant example". The non-compliant one already has no age or sex. It simply groups places under a patient number. Grouping by person, on its own, is listed as non-compliant.

Here are the two formats with made-up data. Before the change, one block per patient:

| Patient #12 (woman in her 30s, lives in A-dong) | Place | Transport |
|---|---|---|
| 5 Oct 07:05–07:20 | Home → Line 2, B station | On foot |
| 5 Oct 15:10–15:40 | C Mart (12 D-ro) | On foot |
| 5 Oct 15:40–16:10 | E Café (34 D-ro, 2F) | On foot, with a colleague |
| 6 Oct 07:05–07:20 | Home → Line 2, B station | On foot |

After the change, the same data becomes a place list. You cannot tell who went there or how many places they visited:

| Area | Type | Business | Address | Exposure | Disinfected |
|---|---|---|---|---|---|
| X city | Retail | C Mart | 12 D-ro, 1F | 5 Oct 15:10–15:40 | Done |
| X city | Food & drink | E Café | 34 D-ro, 2F | 5 Oct 15:40–16:10 | Done |

A reader checking "was I there?" gets the same answer from the second table, without hunting through dozens of patient blocks; they just look for the shops they went to. The extra information in the first table does nothing for that judgement except help people work out who it was. This is the point of the series piece [Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en), except that here the cost of choosing the wrong form fell on the people in the data.

## Did route disclosure actually help?

One gap needs stating up front: the privacy cost of route disclosure has been quantified, the public-health benefit has not. No study has compared per-person and per-place disclosure on how many people got tested or how many contacts were found. The commission's point about people avoiding testing is also a concern, not a finding.

Korean legal scholars Park, Choi and Ko recorded the side effects seen at the time in [an April 2020 JAMA viewpoint](https://jamanetwork.com/journals/jama/fullarticle/2765252). Some people had private details pieced together online and faced public disdain; businesses patients had visited lost customers abruptly. They suggested re-assessing the benefit of detailed disclosure. Location data could be used to disinfect premises without being published to everyone; or only rougher, less detailed data could be published "with the same effect on tracking and quarantine". That is the authors' argument, not an experimental result.

The opening piece in this series, [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en), splits the effects of information design into four: clicked, remembered, understood, acted on. Check Korea's route tables against those four: nobody measured clicks, recall or understanding, and acting on it has only claims. More importantly, all four measure readers. Where the route tables failed was outside the readership: the people in the data. When you evaluate public information, add one more question: "what happens to the people written into it". No click count or comprehension test will fill it in for you.

## China's health code: an interface that shows only the verdict

The health code took the opposite route. According to [Yu and Zeuthen](https://vbn.aau.dk/ws/portalfiles/portal/745003140/Yu_Zeuthen_revised_-_2023.06.pdf), Alipay piloted it in February 2020; it spread from Hangzhou's Yuhang district to the city, then Zhejiang province, and within months became a national system. It computed a colour from where you had been, how long you had spent in risky areas, and whom you had been in contact with.

Researcher Chuncheng Liu interviewed 38 users in the first year of the pandemic and [documented how it worked day to day](https://pmc.ncbi.nlm.nih.gov/articles/PMC8180664/). Green meant no risk; yellow and red meant different levels of risk. Office buildings, housing compounds and supermarkets set up checkpoints: green codes passed, yellow and red were stopped and reported to disease control. Some entrances also required scanning a QR code for the venue, after which the system logged the visit and returned a colour in real time.

Users saw the colour, never the reason. One of Liu's interviewees found at his compound gate that his code was no longer green. He called the health code hotline; the operator could only log an appeal and did not tell him what was wrong. He stayed inside, afraid neighbours would gossip if they saw police or doctors at his door. At 2 a.m. the code turned green again, and no one ever explained why. Liu also documented who was left out: older people who could not navigate the app, and people whose phones broke or who could not pay for data, were shut out of most public places.

## June 2022: red codes in Zhengzhou

In spring 2022, several rural banks in Henan province stopped letting depositors withdraw their money. As depositors planned to petition in Zhengzhou, [several told Reuters](https://www.reuters.com/world/china/china-bank-protest-stopped-by-health-codes-turning-red-depositors-say-2022-06-14/) that their health codes had suddenly turned red, thwarting the protest.

[Zhengzhou's own investigation notice](https://www.zhengzhou.gov.cn/rdhy/6509386.jhtml) confirmed it. Officials in charge of "social control" at the city's epidemic command decided on their own to turn the health codes of depositors coming to Zhengzhou red, and 1,317 people were affected. Of those, 446 turned red after scanning venue codes in Zhengzhou; the other 871 were not in Zhengzhou at all and had only scanned images of Zhengzhou venue codes that others sent to their phones, and were turned red all the same. In other words, the red code followed which venue code was scanned, not where the person actually was. The notice said this broke Henan's health code management rules and the rules for assigning and changing codes, and five people were dismissed, demoted or given formal demerits.

[Sixth Tone's report](https://www.sixthtone.com/news/1010627) added context and depositors' accounts. Red codes were supposed to go only to infected people and close contacts. One depositor said her whole family's codes turned green again on the day the story hit the national media. The notice also did not explain how the officials obtained the banks' customer lists.

What designers should notice is how this came to light. A politically assigned red code looks exactly like any other red code. Depositors could show they had been targeted only because of a coincidence: many people turned red at once, they were all customers of the same banks, and some had never set foot in Zhengzhou. Had a single person been targeted, nothing on their screen would have given it away.

[On 7 December 2022, the State Council's joint prevention and control mechanism issued a notice](https://www.gov.cn/xinwen/2022-12/07/content_5730443.htm): outside special settings such as care homes, medical institutions and schools, health codes would no longer be checked. The system left with the zero-COVID policy; the notice said nothing about publishing the rules behind the colours or about appeals.

## How can a reader tell whether the colour was changed?

From the colour alone, they cannot. A status interface that shows only the verdict keeps all of its reasons inside the system. That is convenient when it works. When it misfires or is misused, the user has nothing to check it against.

Legal scholars Shen and Wang, in [a 2023 analysis](https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2023.1208615/full), recommended that the rules and algorithms behind code assignment be set out in law and made transparent, that there be accessible ways to appeal and correct errors, and that the power to change codes be regulated. Translated into interface design, I would do three things:

1. **Basis**: next to the colour, show the rule and the data that triggered it, for example "scanned in at Place X at 15:00 on 5 Oct; Place X is listed as medium risk". At least the user can check whether that record is really theirs.
2. **Change history**: a timeline the user can see of when and why the status went from green to yellow to red. Each entry is written by the system with the rule and data that triggered it, with no free-text reason field. A manual change would then show up as an entry that matches no rule or data.
3. **Appeal route**: an appeal link right next to the colour, stating who handles it and how soon they will reply.

Put the two cases side by side and Korea's mistakes could be corrected because of a chain of public channels. Researchers could download the published data and analyse it, the human rights commission could issue statements and take complaints, the legislature could amend the law, and the disease agency could issue a new guideline. The health code had none of these channels; the problem surfaced only when more than a thousand people were hit at once and the media picked it up.

## Three checks before publishing information

You may never design an epidemic system, but you probably make similar things: published lists, incident timelines, complaint statistics, summaries of user feedback, any table meant to let people "look themselves up". Before you start, do three things:

1. **Write down the reader's judgement, then decide what a row is.** If the reader's question is "am I affected?", make each row a place, time slot, batch or product, not a person. If your table needs people as rows, ask what else the reader can decide from that person's other details. If you cannot say, remove them.
2. **Try to re-identify someone yourself.** Read the result as a stranger would, using only what is in the table plus what anyone can look up, such as how many cases there were today, how many people a department has, or how far something is on foot. The key in the Korean ruling was "the only case in the city that day": a number not in the table that turned the whole table into identification. When a group has only one or two people, merge it into a larger group or leave it out.
3. **Give every status colour its basis, change history and appeal route.** Traffic lights, review statuses, risk levels: if it decides whether someone can do something, the person being judged should be able to see why. That means which rule, which data, and whom to contact to fix it.

If you have an agent organise data or produce tables and charts for publication, you can write check 2 as a fixed rule in its instructions:

> When producing a table or chart for publication, if any row corresponds to a single person and includes both time and place (or a time-ordered record of behaviour), or if any group has fewer than 5 people, stop, list those rows and fields, and wait for a human to confirm before producing output.

The rule does not ask the agent to judge whether someone could be recognised. That depends on facts outside the table, which is exactly where the Itaewon case went wrong. It only asks the agent to stop and hand over to a person when a structural condition is met. "Fewer than 5" is a threshold you can tune; what matters is having one.

Something you can do tonight: open a list, log or statistics table you recently published or are about to publish. Ask a colleague who did not help make it to spend five minutes trying to recognise any specific person from it. If they can, rework the table using checks 1 and 2. If they cannot, ask them: "Does this table let you tell whether you are affected?"

## Self-check

**Scenario 1:** Your company has had a data breach and you need to announce who is affected. The draft is a table with one row per affected employee: department, job title, and the day and time they logged into the compromised system.

<details>
<summary>Suggested answer</summary>

The reader's judgement is "am I affected, and what should I do?" Make the rows systems and time windows: which system, which period of logins is affected, and what to do now (change passwords, check which records). Notify individual employees separately. In a small department, department plus job title often maps to one person, like the Korean case of "the only new case that day plus the workplace floor".

</details>

**Scenario 2:** Your membership system flags account risk as red, yellow or green, and red freezes withdrawals. The PM wants the interface as simple as possible: just show the colour.

<details>
<summary>Suggested answer</summary>

Any status that decides whether a user can do something needs at least three things alongside it: the rule and data that triggered it (which transaction, which rule), a history of status changes, and an appeal route with a response time. The health code's lesson is that when only the verdict is shown, neither errors nor misuse can be spotted from the screen; Zhengzhou's red codes looked exactly like genuine ones.

</details>

**Scenario 3:** Someone argues: "Korea's route disclosures let everyone check for themselves, the response worked well, and the privacy cost was worth it."

<details>
<summary>Suggested answer</summary>

That ties two things together. The privacy cost has been measured (home or workplace exposed in over 70% of 970 cases); the public-health benefit has not. More importantly, "letting everyone check" needs only places and times. After the switch to place lists that function survived intact; only the parts that identified people were removed. The question to ask is which format lets readers answer "was I there?" without revealing who the patient is.

</details>

Korea's new guideline also required place lists to be published as text rather than images only, so that blind and low-vision readers could use them. That point pairs with the series piece [Beyond Alt Text](/posts/design/2026-12-10-infographic-accessibility-beyond-alt-en).

## References

- [Jung, G., Lee, H., Kim, A., & Lee, U. (2020). Too Much Information: Assessing Privacy Risks of Contact Trace Data Disclosure on People With COVID-19 in South Korea. Frontiers in Public Health, 8:305](https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2020.00305/full)
- [National Human Rights Commission of Korea (2020-03-09). Chair's statement on excessive disclosure of COVID-19 patients' private lives (in Korean)](https://www.humanrights.go.kr/site/program/board/basicboard/view?boardid=7605121&boardtypeid=24&menuid=001004002001)
- [Central Disease Control Headquarters (2020-10-06). Guideline on disclosing confirmed patients' movement paths, 1st edition (in Korean; PDF hosted by Hwaseong City)](https://www.hscity.go.kr/component/resrce/file/ND_resrceFileDownload.do?fileSn=1&resrceSn=581&resrceVer=1)
- [Yonhap (2020-10-09). Patient routes to be disclosed by place instead of time; sex and age no longer published (in Korean)](https://www.yna.co.kr/view/AKR20201009054900530)
- [Hankyoreh (2021-10-19). Human rights commission: disclosing a COVID patient's Itaewon club route violated his rights (in Korean)](https://www.hani.co.kr/arti/society/society_general/1015728.html)
- [Park, S., Choi, G. J., & Ko, H. (2020). Information Technology–Based Tracing Strategy in Response to COVID-19 in South Korea—Privacy Controversies. JAMA, 323(21), 2129–2130](https://jamanetwork.com/journals/jama/fullarticle/2765252)
- [Liu, C. (2021). Seeing Like a State, Enacting Like an Algorithm: (Re)assembling Contact Tracing and Risk Assessment during the COVID-19 Pandemic. Science, Technology, & Human Values](https://pmc.ncbi.nlm.nih.gov/articles/PMC8180664/)
- [Yu, H., & Zeuthen, J. W. (2024). Local Politics in the Age of Automated Decision-Making in China: A Case Study of the Henan Health Code Scandal. Journal of Contemporary China, 33(150) (accepted manuscript)](https://vbn.aau.dk/ws/portalfiles/portal/745003140/Yu_Zeuthen_revised_-_2023.06.pdf)
- [Zhengzhou Municipal Government (2022-06-22). Notice on the investigation of red codes assigned to some village bank depositors (in Chinese)](https://www.zhengzhou.gov.cn/rdhy/6509386.jhtml)
- [Reuters (2022-06-16). China bank protest stopped by health codes turning red, depositors say](https://www.reuters.com/world/china/china-bank-protest-stopped-by-health-codes-turning-red-depositors-say-2022-06-14/)
- [Sixth Tone (2022-06-23). Zhengzhou Officials Punished Over Red Health Code Saga](https://www.sixthtone.com/news/1010627)
- [Shen, T., & Wang, C. (2023). Regulating China's health code system to prepare for future pandemics. Frontiers in Public Health, 11](https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2023.1208615/full)
- [State Council Joint Prevention and Control Mechanism (2022-12-07). Notice on further optimising COVID-19 prevention and control measures (in Chinese)](https://www.gov.cn/xinwen/2022-12/07/content_5730443.htm)
- [Clicked, Remembered, Understood Are Three Different Goals (this series)](/posts/design/2026-12-10-infographic-click-remember-understand-en)
- [Write Down the Reader's Judgment Before Choosing a Form (this series)](/posts/design/2026-12-10-infographic-task-before-form-en)
- [Beyond Alt Text (this series)](/posts/design/2026-12-10-infographic-accessibility-beyond-alt-en)
