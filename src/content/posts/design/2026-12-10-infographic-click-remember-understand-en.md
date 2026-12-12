---
title: "Clicked, Remembered, Understood Are Three Different Goals: What Engagement, Recall, Comprehension Tests and Behaviour Each Measure"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, learning-science, health, user-research]
lang: en
series:
  name: "Infographic Design"
  order: 1
tldr: "Infographics and explainer cards often collect more likes and better ratings, yet in randomised trials readers' comprehension and behaviour usually match plain text, and what readers remember is often the title rather than the data. Before designing, write down whether the graphic should be clicked, remembered, understood or acted on, then test it with the matching measure: engagement, recall, comprehension questions or behaviour."
description: "Which research measures correspond to the four goals of an infographic (click and share, remember, understand, act), and what the evidence says: memorability studies, titles and recall, randomised trials in health communication, visual abstracts, reader experiments from Taiwan and Japan, and how to write down a goal and an acceptance test before you start."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-click-remember-understand)

Early in the 2020 pandemic, Taiwan's Ministry of Health and Welfare posted many [COVID messages on Facebook with pictures of a Shiba Inu](/posts/design/2026-12-10-infographic-taiwan-2020-pandemic-graphics-en), and the campaign is often cited as proof that cute graphics work. A study of 925 posts from that page did find that [posts with animal images got significantly more likes than text-only posts](https://pmc.ncbi.nlm.nih.gov/articles/PMC8127018/). The same table shows no difference in shares between formats, and the data say nothing about whether readers understood more or washed their hands more.

Now a different scene. A US health system randomised 22,233 patients into three groups: a video recorded by their physician, a flu vaccine infographic, or usual care. Between the infographic and usual-care groups, [vaccination rates were 47.5% versus 46.9%](https://pmc.ncbi.nlm.nih.gov/articles/PMC12351418/), no statistically significant difference.

Both stories answer "do infographics work?", and they answer it in opposite ways because they measure different things. A graphic can be liked by many and remembered by many while nobody understands it better or does anything differently. Decide which of these a graphic is for before you make it; only then do later choices (illustration or not, how to write the title, how much text) have a criterion.

## Four goals, and what research measures for each

People who make graphics tend to treat "effective" as one thing. Research splits it into at least three: clicked, remembered, understood. Public health and disaster research adds a fourth: whether readers act. Each outcome is measured differently:

| Goal | What the reader does | How studies measure it | Typical setting |
|---|---|---|---|
| Clicked, shared | Stops scrolling, clicks through, reposts | Likes, shares, clicks, impressions; or participants rating how appealing it is | Social posts, article thumbnails |
| Remembered | Still recognises it later, can say what it was about | Recognition tests (seen it before?), free recall (write down what you remember) | Brands, campaigns, lecture openers |
| Understood | Reads the numbers, trend or cause correctly | Accuracy on comprehension questions answered after viewing | Technical docs, reports, instructions |
| Acted on | Gets vaccinated, signs up, ducks under a desk | Actual behaviour (vaccination, enrolment) or self-reported intention | Public health, disaster warnings, onboarding |

When you read a study, check which column it measured first. "Research shows infographics work" may only mean participants said it was easier to read, which is a different thing from answering questions correctly.

## Remembering is not understanding

The most cited work on chart memory is [Borkin et al.'s 2013 memorability study](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Borkin-WhatMakesAVisualizationMemorable.pdf). Participants saw each visualisation for one second; charts with colour and recognisable objects (faces, animals, things) were more memorable, while common bar and line charts were easier to forget. The finding is often retold as "add illustrations to make charts more effective".

The authors themselves said plainly that a more memorable visualisation is not necessarily a more comprehensible one, and that the study did not measure understanding. The experimental details, along with the 2016 follow-up, are in the paper guide "[What Makes a Chart Memorable](/posts/design/2026-12-10-infographic-borkin-memorability-en)".

Later work started separating "remembered" from "understood". Readers file a chart either as an "image" or as "information" ([Arunkumar et al. 2023](https://arxiv.org/pdf/2307.10571)). Charts remembered as images drew more positive reactions but conveyed trends and messages less well. What made readers treat a chart as information was mainly the presence of axes and text annotations, not illustration.

Liking also happens much faster than understanding. When people rate the appeal of infographics, a stable judgement forms within 500 milliseconds, driven mostly by colourfulness and visual complexity ([Harrison et al. 2015](https://valt.cs.tufts.edu/pdf/harrison2015infographic.pdf)). At that point the reader has not read a single number.

## What readers remember is often the title

When readers recall a chart, the title is what they most often describe. An eye-tracking follow-up found that when a chart had a title, the title was the element most likely to be described ([Borkin et al. 2016](http://olivalab.mit.edu/Papers/07192646.pdf)). The authors therefore recommend that titles and supporting text carry the message.

That also means a title can override the data. One experiment deliberately paired charts with titles that said something different ([Kong, Liu and Karahalios 2019](https://hidykong.com/papers/Kong-CHI19-titles.pdf)). Most participants still judged the chart impartial, and the message they recalled aligned more often with the title than with the chart. You may think readers took away your data; they may have taken away your sentence.

For designers this cuts both ways. If you want a conclusion remembered, putting it in the title works best; if the title is slanted, an accurate chart will not rescue it. Whether titles should state a conclusion, and what that costs, is covered in "[Should a Chart Title State the Conclusion?](/posts/design/2026-12-10-infographic-conclusion-titles-en)".

## Randomised trials of infographics: rarely worse, rarely better

Health communication is one of the few fields that tests infographics in randomised trials, because hospitals genuinely need patients to understand and act. The better-quality trials agree fairly well: infographics do no worse than text, and no better.

- **Behaviour**: in the flu vaccine trial above, vaccination did not differ between the infographic and usual-care groups. [SWAT 116](https://pmc.ncbi.nlm.nih.gov/articles/PMC13621630/), a study of trial recruitment, randomised 29 sites and added an infographic to the participant information sheet; it did not raise recruitment, and the authors note the estimate is imprecise. The UK [BASIL+ study](https://pmc.ncbi.nlm.nih.gov/articles/PMC12407392/) used a one-page infographic and likewise saw no improvement in recruitment or retention.
- **Comprehension**: a Croatian team ran three parallel trials comparing an infographic with a plain-language text summary ([Buljan et al. 2018](https://doi.org/10.1016/j.jclinepi.2017.12.003)). The full text is paywalled, so this rests on the abstract only: knowledge scores did not differ in any of the three groups (students, consumers, doctors), yet all three preferred the infographic and found it easier to read.
- **Why "most studies say it works"**: a 2024 [scoping review of health infographics](https://doi.org/10.1080/10410236.2024.2342595), again read only as an abstract, found that most studies evaluating effectiveness reported positive effects, and that many lacked rigour in design or reporting. The more rigorous randomised trials above all found no difference.

Readers liking a graphic does not turn automatically into readers understanding or acting. If you want either of those, the graphic has to be designed for it, and you have to measure it.

## Visual abstracts work on reach

Medical journals now routinely turn paper abstracts into a single graphic, the visual abstract. Its evidence falls squarely in the first column.

A surgical journal randomised its new papers across three ways of tweeting them ([Chapman et al. 2019](https://eprints.whiterose.ac.uk/id/eprint/150748/3/Manuscript_File_R1.pdf)). Visual abstracts drew clearly more engagement than plain-English summaries, but almost all of it came from healthcare professionals; the public barely engaged. The JAMA Network later ran a [similar randomised study](https://pmc.ncbi.nlm.nih.gov/articles/PMC10599120/), where a clickable visual abstract drove more clicks. The authors list their own limitations: the three posts for each paper went out almost simultaneously, and the numbers came from platform reports.

All of these trials measured reach and clicks, not what readers understood afterwards. If your goal is getting peers to see your paper, visual abstracts have evidence behind them; if it is helping patients understand treatment options, that has not been shown.

## Reader experiments from Taiwan and Japan

Almost all the studies above used English-speaking readers. There are a few experiments with Chinese and Japanese readers, and they point the same way.

**The most liked version was understood least.** An experiment at National Chiao Tung University's Institute of Communication Studies used genetically modified crops as its topic. The same content came in four versions: plain text, a static infographic, an animated infographic with narration, and an interactive infographic. A computer randomly assigned 840 university and graduate students to one of them ([Huang & Huang 2018, full conference paper, in Chinese](http://www.tcataiwan.org/word/HISTORY_PAPER_FILES/2027272018.pdf); journal version in the [*Chinese Journal of Science Education*](https://doi.org/10.6173/CJSE.201809_26(3).0001)). The animated version got the highest reading-experience ratings but the lowest comprehension scores, significantly below plain text; the static infographic and plain text did not differ significantly on comprehension. The authors' reading: audio and animation are good for catching attention, but understanding still depends on text and on interaction that lets readers set their own pace.

**The most liked version was not the one that got people to act.** A 2007 Japanese experiment produced several TV screens for the Earthquake Early Warning and had university students rate them ([Nakamura et al.](https://www.jstage.jst.go.jp/article/jasdis/5/0/5_40/_article/-char/ja)). The version most often chosen as "best" was a map with concentric circles spreading out, which made intensity and arrival time feel real. But when asked "what would you do after seeing this?", the version that showed the action as a pictogram (get under a desk) led the most people to choose that action (74.1%, against about 55% for the concentric-circle map). This is stated intention rather than observed behaviour; even so, liking and acting have already come apart.

**Likes and behaviour come apart too.** Back to the Shiba Inu posts: likes differed, shares did not, and understanding and behaviour were never measured. The face mask map from the same period does have behavioural data. A comparison of areas across Taiwan found less panic buying where the mask map was used more ([Shibuya et al. 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9584957/)). The effect, though, was concentrated in areas with high university graduation rates. A public graphic can change behaviour, and it may only change the behaviour of people who were already going to read a map.

## Biases in this research

Keep in mind how narrow the study populations are:

- **Mostly English-speaking readers.** Experiments with Chinese readers are few, and there is almost no direct research on how Chinese titles and annotations affect understanding.
- **Mostly online participants.** University students and paid participants on MTurk or Prolific, looking attentively at a screen for seconds to minutes. Real readers glance at a graphic while scrolling.
- **Randomised trials cluster in health communication.** Recruitment, vaccines and research summaries; reader motivation there differs from a tech article or a product explainer.
- **No rigorous recent replication of memorability.** Since Borkin's experiments, no study from 2024 onward has redone them with comparable rigour.

So these results are best used as a warning not to mistake one outcome for another, not as a conversion rate for "adding an illustration makes readers remember X% more".

## Before you start: write down the goal and the test

Before each graphic, write one line next to the file name or in a corner of the draft: "This graphic should let ___ , in the situation ___ , ___ ." For example: "let an engineer reading this post for the first time see within 30 seconds which model is cheapest". If you can write it, you know which column you are in; if you cannot, the graphic is usually trying to do all four things at once.

Then pick the acceptance test from the table below. It does not need to be a research-grade experiment; three to five people who have not seen the graphic are enough:

| Goal | Design direction | How to test it (tonight) | Common mistake |
|---|---|---|---|
| Clicked, shared | Colour, people or animals, a main visual readable at a glance; a data highlight and labels on the thumbnail | Post two thumbnails for the same content in turn and compare clicks or shares; or show five people the image for one second and ask "would you click?" | Treating likes as understanding |
| Remembered | Put the conclusion in the title; make the chart and text say the same thing; repeat the key message | Show it for ten seconds, ask the next day what they remember, compare with the one sentence you meant to convey | Readers remember the illustration and forget the number |
| Understood | Axes, direct labels, fewer irrelevant decorations; let readers control the pace | Write three questions with right answers ("Which year was highest?") and score answers after viewing | Asking "do you get it?" and hearing "yes" |
| Acted on | Show the action itself (icon plus short phrase) where the action happens | Ask "what would you do next?" and check whether the answer is the action you want; track real behaviour if you can | Assuming the best-rated version moves people most |

When two goals conflict, give them to different objects. Take a social post that should be both clicked and understood: the thumbnail's job is the click, the graphic after the click is there to be understood, and each gets its own test.

## Check yourself

For each scenario below, choose the main goal for the graphic, then think about how you would test it.

**Scenario 1:** You post on Threads about a newly released open-source tool, with one image attached.

<details>
<summary>Suggested answer</summary>

The main goal is **clicked**: readers scroll past in a feed, and the image has to make them stop and open the post. Test with clicks and shares, or show a few people the image for one second and ask whether they would click. Still put one readable point on the image (say, "3× faster than before" with a label): thumbnails with a data highlight, data labels and a text legend do better at drawing readers in ([Kim et al. 2023](https://arxiv.org/pdf/2305.17051)). Just don't mistake likes for readers understanding the tool.

</details>

**Scenario 2:** You add an architecture diagram to an internal technical doc showing how a request flows from the API gateway to backend services. New engineers will use it to debug.

<details>
<summary>Suggested answer</summary>

The main goal is **understood**: readers must be able to read the correct flow from the diagram and use it while debugging. Test with three questions that have right answers ("When a request fails, which component does it pass through first?") and have a new colleague answer them from the diagram. Eye-catching colour or illustration is not needed; consistent labels, arrow direction and component names matter more than looks (what arrows and boxes are read to mean is covered in "[Boxes, Lines and Arrows Are Not Decoration](/posts/design/2026-12-10-infographic-boxes-lines-arrows-en)").

</details>

**Scenario 3:** You make a three-minute tutorial video on turning on two-factor authentication, with a few illustrated frames.

<details>
<summary>Suggested answer</summary>

The main goal is **acted on**, with **understood** second: viewers should actually turn on two-factor authentication. Key frames should show the exact buttons and the order of steps (like the "get under a desk" pictogram in the earthquake warning) rather than a nice concept illustration. Test by asking viewers "where would you tap next?", or track completion on the settings page after the video. The opening can have an eye-catching frame, but measure its effect separately; it does not stand in for the tutorial working.

</details>

If you haven't read the [series overview](/posts/design/2026-12-10-infographic-design-series-intro-en), start there. For the experimental details of Borkin's 2013 and 2016 memorability papers, read "[What Makes a Chart Memorable](/posts/design/2026-12-10-infographic-borkin-memorability-en)"; for how far "research shows" can be trusted, see "[How Much Should You Trust "Research Shows"?](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en)"; for choosing a chart, start with "[Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)". The site's article [When a Teaching Article Should Use a Diagram](/posts/learning/2026-10-13-diagrams-in-teaching-articles-en) covers whether and which kind of diagram to use in teaching material, and pairs well with this one.

## References

- Lien, C. Y., & Wu, Y. H. (2021). [Affective communication: a mixed method investigation into COVID-19 outbreak communication using the Taiwanese government Facebook page](https://pmc.ncbi.nlm.nih.gov/articles/PMC8127018/). *Global Health Promotion*, 28(2).
- Szilagyi, P. G., et al. (2025). [Video and Infographic Messages From Primary Care Physicians and Influenza Vaccination Rates: A Randomized Clinical Trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC12351418/). *JAMA Network Open*.
- Borkin, M. A., et al. (2013). [What Makes a Visualization Memorable?](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Borkin-WhatMakesAVisualizationMemorable.pdf) *IEEE TVCG*.
- Borkin, M. A., Bylinskii, Z., et al. (2016). [Beyond Memorability: Visualization Recognition and Recall](http://olivalab.mit.edu/Papers/07192646.pdf). *IEEE TVCG*.
- Arunkumar, A., Padilla, L., Bae, G.-Y., & Bryan, C. (2023). [Image or Information? Examining the Nature and Impact of Visualization Perceptual Classification](https://arxiv.org/pdf/2307.10571). IEEE VIS.
- Harrison, L., Reinecke, K., & Chang, R. (2015). [Infographic Aesthetics: Designing for the First Impression](https://valt.cs.tufts.edu/pdf/harrison2015infographic.pdf). CHI.
- Kong, H.-K., Liu, Z., & Karahalios, K. (2019). [Trust and Recall of Information across Varying Degrees of Title-Visualization Misalignment](https://hidykong.com/papers/Kong-CHI19-titles.pdf). CHI.
- Arundel, C. E., et al. (2026). [SWAT 116: the effectiveness of an infographic to improve trial recruitment](https://pmc.ncbi.nlm.nih.gov/articles/PMC13621630/). *Trials*.
- Atha, L., et al. (2025). [Investigating the use of a one-page infographic to improve recruitment and retention to the BASIL+ randomised controlled trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC12407392/). *PLoS One*.
- Buljan, I., et al. (2018). [No difference in knowledge obtained from infographic or plain language summary of a Cochrane systematic review: three randomized controlled trials](https://doi.org/10.1016/j.jclinepi.2017.12.003). *Journal of Clinical Epidemiology*. (abstract only)
- Kong, H.-K., Zainab, F., Turner, A. M., Bekemeier, B., & Backonja, U. (2025). [Trends in and Effectiveness of Infographics for Health Communication: A Scoping Review](https://doi.org/10.1080/10410236.2024.2342595). *Health Communication*, 40(2), 222–232 (published online 2024). (abstract only)
- Chapman, S. J., et al. (2019). [Randomized controlled trial of plain English and visual abstracts for disseminating surgical research via social media](https://eprints.whiterose.ac.uk/id/eprint/150748/3/Manuscript_File_R1.pdf). *British Journal of Surgery*.
- Trueger, N. S., et al. (2023). [Randomized Clinical Trial Visual Abstract Display and Social Media-Driven Website Traffic](https://pmc.ncbi.nlm.nih.gov/articles/PMC10599120/). *JAMA*.
- Kim, H., et al. (2023). [Towards Visualization Thumbnail Designs That Entice Reading Data-Driven Articles](https://arxiv.org/pdf/2305.17051). *IEEE TVCG*.
- 黃子芸 & Huang, H.-P. (2018). [The Impact of Science Issue Infographics on the Audience](http://www.tcataiwan.org/word/HISTORY_PAPER_FILES/2027272018.pdf). Taiwan Communication Association annual conference (in Chinese); journal version: Huang, H.-P. (2018). [科學議題資訊圖像呈現對閱聽人閱讀經驗與閱讀理解之影響](https://doi.org/10.6173/CJSE.201809_26(3).0001). *Chinese Journal of Science Education*, 26(3), 197–218 (in Chinese).
- Nakamura, I., et al. (2007). [緊急地震速報の各種伝達パタンに対する一般利用者の評価 (Evaluation of Earthquake Early Warning delivery patterns by general users)](https://www.jstage.jst.go.jp/article/jasdis/5/0/5_40/_article/-char/ja). *Saigai Jōhō* (Disaster Information), 5 (in Japanese).
- Shibuya, Y., et al. (2022). [Do open data impact citizens' behavior? Assessing face mask panic buying behaviors during the Covid-19 pandemic](https://pmc.ncbi.nlm.nih.gov/articles/PMC9584957/). *Scientific Reports*, 12, 17607.
