---
title: "Does PowerPoint Make Us Stupid? Tufte's The Cognitive Style of PowerPoint, the Columbia Slide, and Its Critics"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, communication, documentation, safety, reading-guide]
lang: en
series:
  name: "Infographic Design"
  order: 27
tldr: "The Columbia accident board criticized NASA for using slides in place of technical reports; Tufte stretched that into a claim that PowerPoint lowers the analytical quality of presentations. His critics point out that he closely read only the worst slide and never compared it with well-made ones, and a meta-analysis of teaching studies finds no learning difference with or without PowerPoint. Anything that will be forwarded or kept as a decision record should be written as a document in full sentences; for slides you present, check that the title and the last line say the same thing."
description: "A reading guide to Edward Tufte's 2003 booklet The Cognitive Style of PowerPoint: how the Columbia slide \"Review of Test Data Indicates Conservatism for Tile Penetration\" buried its warning in the last line, which sentence the Columbia Accident Investigation Board (CAIB) actually adopted, the rebuttals by Doumont, Farkas, and Kaplan, and when to send a document instead."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia)

On February 1, 2003, the space shuttle Columbia broke apart during re-entry, killing all seven astronauts on board. Six months later the [Columbia Accident Investigation Board](https://s3.amazonaws.com/akamai.netstorage/anon.nasa-global/CAIB/CAIB_lowres_full.pdf) (CAIB) published its report. Page 191 reproduces a slide made by Boeing engineers, annotated line by line by Yale professor Edward Tufte. On the same page the Board wrote that NASA's habit of using slides in place of technical reports illustrated what was wrong with its technical communication.

Tufte wrote *The Visual Display of Quantitative Information*; the terms "data-ink ratio" (the share of a graphic's ink that actually draws data) and "chartjunk" come from him. His analysis of the slide comes from *[The Cognitive Style of PowerPoint](https://www.edwardtufte.com/book/the-cognitive-style-of-powerpoint-pitching-out-corrupts-within-ebook/)*, a booklet he self-published in 2003; the same year *Wired* ran an excerpt as "[PowerPoint Is Evil](https://www.wired.com/2003/09/ppt2/)." The 2006 second edition adds the views of another NASA review group from 2005 and is sold as an ebook on his site; the Columbia section is also available as a [free excerpt](https://www.edwardtufte.com/notebook/powerpoint-does-rocket-science-and-better-techniques-for-technical-reports/). This guide follows the second edition.

By the end you should be able to separate two claims that usually get blended together: "slides replaced written reports" is backed by first-hand evidence from the investigation, while "PowerPoint itself makes us stupid" rests on much thinner evidence. You will also know which material should go out as a document, and which line of a slide to check before you present it.

## Tufte's claim: PowerPoint lowers the analytical quality of serious presentations

The booklet states its thesis in the second paragraph:

> The evidence indicates that PowerPoint, compared to other common presentation tools, reduces the analytical quality of serious presentations of evidence.

By "serious presentations" he means occasions where the audience has to understand something and judge whether the presenter is credible: engineering reviews, medical data, business decisions. There, he argues, PowerPoint's defaults cause a chain of problems. Each slide holds too little, so content gets chopped across many slides. Nested bullets replace sentences. One slide after another makes side-by-side comparison impossible. The built-in chart templates are heavy on decoration and light on data, and the whole deck takes on the tone of a sales pitch.

His evidence comes from three kinds of comparison: 10 case studies, a collection of slides, and control samples from presentations made without PowerPoint. The most quoted figure is that text-only slides in presentations posted online had a [median of 40 words per slide](https://www.edwardtufte.com/book/the-cognitive-style-of-powerpoint-pitching-out-corrupts-within-ebook/), about 8 seconds of reading.

Tufte does not say PowerPoint harms everyone. He guesses it helps the bottom tenth of presenters by forcing them to have some points, barely affects the top tenth who have their own style, and causes trouble for the 80 percent in between.

His prescription is blunt: for serious presentations, write a report in a word processor instead. At the meeting, hand out a sheet of A3 folded into four pages, have everyone read it in silence, then let the presenter lead a discussion. His reasoning is that people read about three times faster than presenters talk.

## Columbia: where the slide sits in the accident

To judge Tufte's argument, first lay out the accident in order. The times and details below come from the CAIB report.

1. **Launch**: Columbia lifted off on January 16, 2003. About 82 seconds in, a piece of insulating foam of about 760 grams broke off the external tank and struck the leading edge of the left wing. The leading edge is made of reinforced carbon-carbon (RCC), which is more fragile than the tiles on the wing's underside.
2. **Assessment**: Only one ground camera caught a few frames of the strike, not enough to tell where it hit or at what angle. Engineers formed a Debris Assessment Team and, with Boeing analysts, used a model called Crater to estimate the damage.
3. **Imagery requests stopped**: On Flight Day Seven (January 22), three requests to obtain on-orbit images of the wing were all called off by the Mission Management Team.
4. **The briefing**: On Flight Day Nine (January 24), the team briefed the manager of the Mission Evaluation Room. The room was so crowded that people stood in the hallway. The team listed many uncertainties: no one knew where the foam hit, and Crater was being applied to a piece of debris 400 times larger than the test samples in its database (at the time they thought 640 times). Their conclusion was still that the analysis did not show a safety-of-flight issue.
5. **Passed upward**: At a Mission Management Team meeting, the Mission Evaluation Room manager condensed that formal briefing into a short informal verbal report. The CAIB says this is where the uncertainties and assumptions that signaled danger dropped out of the information chain.
6. **Breakup**: On re-entry on February 1, superheated air entered through the breach in the left wing and the wing structure failed.

The CAIB also assessed a rescue: had the damage been confirmed before Flight Day Seven, sending Atlantis up to retrieve the crew was "[challenging but feasible](https://s3.amazonaws.com/akamai.netstorage/anon.nasa-global/CAIB/CAIB_lowres_full.pdf)." So "could understanding the risk earlier have saved them?" is not idle speculation in this case, which is why the slide drew so much scrutiny.

Note the order: the imagery requests were stopped two days before the briefing, and the final hand-off was spoken. The slide is one link in the chain, not the only one.

## How Tufte read the slide

Boeing prepared 3 reports on the strike, 28 slides in total. Tufte singled out one, titled:

**Review Of Test Data Indicates Conservatism for Tile Penetration**

In engineering, "conservative" means erring toward overestimating damage, so it reads like "the models overestimate tile damage, so don't worry." Below the title sit six levels of indentation holding eleven short phrases. The last line says:

**Volume of ramp is 1920cu in vs 3 cu in for test**

The foam was 1,920 cubic inches; the test pieces used to calibrate the model were 3 cubic inches. In other words, the model had never been tested anywhere near this size, and the earlier "conservatism" findings did not apply. Tufte's suggested title is "Review of Test Data Indicates Irrelevance of Two Models." The most important warning sat on the lowest level, in the smallest type.

He points out a few more details:

- "Significant" appears 5 times on the slide. Its meanings range from "detectable in a largely irrelevant calibration case study" to "an amount of damage so that everyone dies," and none of them is statistical significance.
- The same unit, cubic inches, is written three different ways: 3cu. In, 1920cu in, 3 cu in.
- The whole analysis is about tiles, while the foam actually hit the RCC on the leading edge. The scope of the analysis did not match the real problem.

The most useful thing to take from this close reading is the pair of questions Tufte gives the audience. What exactly is the presenter's story? Can you believe it? When reading a slide, read the bottom line first, then check whether the title says the same thing.

From there he generalizes from the slide to the tool. He notes that during the same period, lower-level NASA engineers wrote several hundred emails about possible dangers, and about 90 percent of them used sentences in paragraphs. He takes this as proof that engineers can reason through a problem without bullet outlines. He also quotes their name for the reports, the "Boeing PowerPoint Pitch," as a sign that pitch culture had reached even the most serious engineering analysis.

## What the investigation report actually said

The sidebar on CAIB page 191 is titled "Engineering by Viewgraphs." It adopts Tufte's analysis and reproduces his annotations. The Board's own conclusion is this sentence:

> The Board views the endemic use of PowerPoint briefing slides instead of technical papers as an illustration of the problematic methods of technical communication at NASA.

The key words are "instead of technical papers." During the investigation the Board kept receiving slides where it expected technical reports; what it criticized was slides being used as reports. Page 182, comparing NASA with the Navy's submarine programs, makes the same point: in the Navy, briefings and seminar papers are not substitutes for completed staff work.

Page 201, on organizational structure, puts the slide back into the whole chain: "Information was lost as it traveled up the hierarchy." A demoralized Debris Assessment Team left out a slide about the need for better imagery. They reported the analysis as incomplete and uncertain, yet the manager perceived it as rigorous and quantitative. The headings, arrangement, and bullet sizes highlighted what management already believed. The organizational causes listed in the report's summary run from budget and schedule pressure to treating the shuttle as operational rather than developmental; the slides are one illustration among them.

In 2005 the Return to Flight Task Group, which monitored the shuttle's return to service, also went through hundreds of NASA decks. Tufte quotes their report in the second edition. PowerPoint, they wrote, as a way to show talking points and limited data to a group, "has its place in the engineering community." But it should never replace, or even supplement, formal documentation.

The three documents side by side:

| Document | What it criticizes | What it recommends |
|---|---|---|
| CAIB 2003 | Slides used instead of technical reports; information lost up the hierarchy | Decisions backed by written technical reports |
| Return to Flight Task Group 2005 (quoted by Tufte) | Decision rationale kept only in slides and emails | Slides are fine for briefings; formal documentation is written separately |
| Tufte 2006 | PowerPoint as a tool and its cognitive style | Move nearly all engineering and scientific communication to word processors |

Tufte summarizes both review groups as concluding that PowerPoint is inappropriate for engineering reports, presentations, and documentation. Neither original text says slides are unfit for presenting; the Return to Flight group even says they have their place. What both object to is slides replacing documents. That is the distinction this guide is about.

## The rebuttals: only the worst slide, no control, no speaker

After the booklet appeared, several formal responses came from the technical communication field.

**[Doumont 2005](https://web.mit.edu/5.95/readings/doumont-responds-to-tufte.pdf)** (*Technical Communication*). Jean-Luc Doumont, an engineer by training who teaches presentation skills, was responding to the 2003 first edition. He says his views come from more than 150 in-depth discussions of slides with engineers and scientists in his workshops. He raises three problems:

- **Oral and written are treated as one**: slides are seen while a presenter speaks, not read in silence like a document. Tufte treats the slides as if they were the whole presentation, with no speaker beside them.
- **Product, tool, and projector are confused**: over-nested bullets and busy templates are problems of slide-making and happen with any software. Line-by-line reveals are not a PowerPoint invention either; presenters with overhead transparencies used to slide a sheet of paper down one line at a time.
- **The evidence is biased**: in his words, "Out of the three much criticized Boeing reports, only three slides are shown… and only one is analyzed—the worst one." Comparing a page of a drug reference book with a slide is not an appropriate comparison either.

Doumont also agrees with part of Tufte: slides should help the audience understand, not serve as the speaker's notes, and most slides carry too much noise. He sees the Boeing slide's main faults as faulty reasoning, lack of emphasis, and ambiguous language, all equally common in engineering writing.

**[Farkas 2006](https://faculty.washington.edu/farkas/dfpubs/Farkas-Toward%20A%20Better%20Understanding%20of%20PowerPoint.pdf)** (*Information Design Journal*). David Farkas of the University of Washington argues that Tufte's biggest problem is treating slides as free-standing graphics, cut off from the speaker's performance. He also notes that while Tufte is trying to blame PowerPoint, he is largely blaming NASA's organizational culture. Farkas agrees on one point: large tables and data-dense graphics belong in handouts or another application.

**[Kaplan 2011](https://utoronto.scholaris.ca/server/api/core/bitstreams/3e7b0b5f-dcd2-400d-a36a-db01af5bdad9/content)** (*Organization Science*). Sarah Kaplan of the University of Toronto spent eight months inside the advanced technology group of a large telecommunications equipment maker, conducting more than 80 interviews and watching how managers made strategy with PowerPoint. She found that slides let people in different locations work on the same file and take ideas apart and recombine them; they were also used to decide which ideas counted and who was included. She concludes that PowerPoint "should not be characterized simply as effective or ineffective." She also acknowledges that simplification and politicization did happen. What she studied is how an organization makes decisions, not how much an audience understands.

On whether PowerPoint makes people learn less, [a meta-analysis of 48 studies](https://doi.org/10.1016/j.compedu.2018.08.003) comparing teaching with PowerPoint against traditional teaching found no average difference in student learning. The experimental details are in this series' "[Write the Slide Title as a Conclusion: The Assertion–Evidence Experiments, the Counter-Evidence, and How to Revise a Deck](/posts/design/2026-12-10-infographic-assertion-evidence-slides-en)".

Tufte anticipated some of this in the second edition. He says some of his comparisons hold users and content constant, such as NASA engineers writing technical reports versus making slides, so the blame cannot simply go to users. He also concedes that presentation quality has many interacting causes, "Sorting all this out is not possible," but argues that however the blame is divided, the advice is the same: use better tools.

## Which pages are still worth reading

The booklet has lasted because of an unusual combination: one concrete slide, seven lives, and the backing of an official investigation. A headline like "PowerPoint Is Evil" also helped it travel much further than Doumont's or Farkas's journal articles.

The part worth reading is the Columbia close reading on pages 8 to 15. It shows how to take a slide apart: does the title's conclusion match the numbers at the bottom, what do the vague words ("significant," "it") refer to, and does the scope of the analysis line up with the actual problem. That method works on any report, PowerPoint or not.

The "send a document and read it at the start of the meeting" advice is also still alive. In its [2017 letter to shareholders](https://www.aboutamazon.com/news/company-news/2017-letter-to-shareholders), Amazon wrote that it does not use slides in meetings; instead people write narratively structured six-page memos and read one in silence at the start of each meeting. The same letter admits that memo quality varies widely. A document does not guarantee clear thinking; it just makes unclear thinking harder to hide.

You can skim the Stalin parade photo, the PowerPoint parody of Lincoln's Gettysburg Address, and the table comparing words per page in best-selling books with slides. They make the argument memorable, but as evidence they cannot carry a conclusion as strong as "the tool makes people stupid."

## What chart and slide makers can take from it

How does a chart or a slide lead readers to the right conclusion? The Columbia slide teaches two lessons.

First, the title is the conclusion readers take away. This slide's title says "conservatism" while its last line says the model does not apply; a busy manager who reads only the title leaves with the wrong sentence. When a title states a conclusion, that conclusion has to agree with the weakest piece of evidence on the page (the line most likely to overturn it). This is the risk discussed in "[Should a Chart Title State the Conclusion?](/posts/design/2026-12-10-infographic-conclusion-titles-en)", as it played out in a real accident.

Second, the same graphic is a different thing in a different medium. With a presenter beside it, a slide only has to hold up the key points. Once it is forwarded, filed, or used as the basis for a decision, it becomes a document and has to make its case without a presenter. On this point Tufte, the CAIB, and the critics are not far apart; they disagree about whether the software deserves all the blame.

## What you can do tonight

Take the next deck you are about to send and run three checks:

1. **Will it be forwarded?** If people who were not in the room will open this file, or it will be kept as a record of a decision, write a separate one-page note in full sentences. Cover the conclusion, the numbers it rests on, what is still uncertain, and who should do what. Use the slides for the talk as usual, and put this page in the body of the email.
2. **Read the last line first.** Read each slide from the bottom up. Ask whether the title says the same thing as that last line, and whether the most important number or warning is sitting in the smallest type. If they disagree, rewrite the title or move that line up into it.
3. **Print it six to a page.** Following Doumont's suggestion, print the deck at six slides per page. Anything you cannot read on paper will be just as hard to read on the meeting-room screen.

## References

- Tufte, E. R. (2006). [The Cognitive Style of PowerPoint: Pitching Out Corrupts Within](https://www.edwardtufte.com/book/the-cognitive-style-of-powerpoint-pitching-out-corrupts-within-ebook/) (2nd ed.). Graphics Press. (First edition 2003.)
- Tufte, E. R. (2003). [PowerPoint Is Evil](https://www.wired.com/2003/09/ppt2/). *Wired*.
- Tufte, E. R. (2005). [PowerPoint Does Rocket Science—and Better Techniques for Technical Reports](https://www.edwardtufte.com/notebook/powerpoint-does-rocket-science-and-better-techniques-for-technical-reports/). edwardtufte.com.
- Columbia Accident Investigation Board. (2003). [Report, Volume I](https://s3.amazonaws.com/akamai.netstorage/anon.nasa-global/CAIB/CAIB_lowres_full.pdf). NASA. (Pages 160, 182, 191, 201; rescue assessment in section 6.4.)
- Doumont, J.-L. (2005). [The Cognitive Style of PowerPoint: Slides Are Not All Evil](https://web.mit.edu/5.95/readings/doumont-responds-to-tufte.pdf). *Technical Communication*, 52(1).
- Farkas, D. K. (2006). [Toward a better understanding of PowerPoint deck design](https://faculty.washington.edu/farkas/dfpubs/Farkas-Toward%20A%20Better%20Understanding%20of%20PowerPoint.pdf). *Information Design Journal + Document Design*, 14(2), 162–171.
- Kaplan, S. (2011). [Strategy and PowerPoint: An Inquiry into the Epistemic Culture and Machinery of Strategy Making](https://utoronto.scholaris.ca/server/api/core/bitstreams/3e7b0b5f-dcd2-400d-a36a-db01af5bdad9/content). *Organization Science*, 22(2), 320–346.
- Baker, J. P., Goodboy, A. K., Bowman, N. D., & Wright, A. A. (2018). [Does teaching with PowerPoint increase students' learning? A meta-analysis](https://doi.org/10.1016/j.compedu.2018.08.003). *Computers & Education*, 126, 376–387.
- Bezos, J. (2018). [2017 Letter to Shareholders](https://www.aboutamazon.com/news/company-news/2017-letter-to-shareholders). Amazon.
