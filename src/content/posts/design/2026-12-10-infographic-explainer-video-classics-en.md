---
title: "Do Viewers Learn More from Explainer Videos They Enjoy? Powers of Ten, RSA Whiteboard Animation, Khan's Handwriting, and Veritasium's Misconceptions-First Approach"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, learning-science, animation, youtube]
lang: en
series:
  name: "Infographic Design"
  order: 83
tldr: "Viewers liking a video and watching longer does not mean they learn more. Whiteboard animation and Khan-style handwriting make people enjoy videos more and watch longer, but the learning gain is small and may partly be novelty; the only effect study of Powers of Ten had 22 participants and no control group. The strongest evidence is Muller's PhD research: a video that first states viewers' common wrong ideas and then corrects them produced more than twice the gain of a version that only presented the correct answer, even though viewers found it more confusing. Before choosing a video format, write three questions that expose the wrong ideas and test viewers before and after."
description: "A reading guide to four explainer-video classics and their evidence: the Eameses' Powers of Ten (1977) and Jones et al.'s 2007 study of 22 students; RSA Animate whiteboard animation and the experiments by Turkay & Moulton 2016, Schneider 2023, and Brosnan & Hasso 2025; Khan Academy's handwriting style and the viewing-log analyses of Guo 2014 and Lagerstrom 2015; the three rounds of experiments in Derek Muller's 2008 PhD thesis; and Clark's 1983 warning about novelty effects."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-explainer-video-classics)

Anyone who makes explainer videos has probably borrowed from these four works. The first is the Eameses' 1977 short film *Powers of Ten*. The second is RSA Animate, the whiteboard animation series from the UK's RSA. The third is Khan Academy, where Sal Khan talks while writing on a digital drawing tablet. The fourth is Derek Muller's opening move on his Veritasium channel: say the wrong idea first, then explain why it is wrong. Each stands for a widely copied format: zooming across scales, drawing while talking, handwritten derivations, and wrong-then-corrected.

The question here is: when viewers enjoy a video and watch it longer, do they learn more? Each of the four works has been studied, but the studies measure different things. Some measure minutes watched, some measure liking, and only a few use random assignment with before-and-after tests to measure learning. After reading, you should be able to tell whether a piece of evidence measures "enjoyable" or "learned", and know which video formats have experimental support.

Whether to put narration on screen, when to animate, and how to segment are covered in "[Designing Explainer Video Frames: Keywords on Screen, Animation Only for Change, One Idea per Segment](/posts/design/2026-12-10-infographic-explainer-video-frames-en)". What follows looks only at these four classics and their evidence.

## The assumption all four share

All four rest on the same assumption: if you explain clearly enough and draw attractively enough, viewers will understand. In his [2011 TED talk](https://www.ted.com/talks/sal_khan_let_s_use_video_to_reinvent_education/transcript), Khan said his cousins "preferred me on YouTube than in person", because they could pause and replay without feeling they were wasting his time. That is a real advantage, but it is about the viewing experience, not about learning outcomes.

Muller is the only one of the four who tested this assumption experimentally. In his 2011 video "[Khan Academy and the Effectiveness of Science Videos](https://www.youtube.com/watch?v=eVtCO84MDj8)", he boiled his PhD research down to one passage:

> "If you just present the correct information, five things happen. Number one, students think they know it. Two, they don't pay their utmost attention. Three, they don't recognize that what is presented is different to what they're already thinking. And four, they don't learn a thing. And finally five, perhaps most troublingly, they get more confident in the ideas they were thinking before."
## Powers of Ten: a towering classic, evidence from 22 people

*[Powers of Ten](https://www.eamesoffice.com/the-work/powers-of-ten/)* is a 9-minute short by designers Charles and Ray Eames. It opens on a couple picnicking by the lake in Chicago, in a frame one meter wide. Every ten seconds, the camera pulls back to a point ten times farther away, until the Milky Way is a single speck of light. Then it rushes back to Earth and dives into the man's hand, his cells, his DNA, ending at a proton inside a carbon atom. A rough sketch came first in 1968; the finished version followed in 1977. The US Library of Congress selected it for the National Film Registry.

```youtube
url: https://www.youtube.com/watch?v=0fKBhvDjuy0
title: Eames Office, Powers of Ten (1977)
```

The film has been shown in science classes for decades, yet almost nobody has measured what it teaches. [Jones et al.'s 2007 study](https://doi.org/10.1007/s10956-006-9034-2) opens by saying "its effectiveness is largely unknown", and it is the only effect study we could find.

The participants were 22 girls in grades 7 to 9 attending a two-day cell-biology summer program at a university. Before and after the film, each did an interview and a "scale card sort": put 12 cards, such as a proton, a virus, a human hair, and the diameter of the Earth, in order of size, then label each with its power of ten. Everyone watched the film; there was no control group that did not.

Three results are worth noting:

- **Sorting improved, but only slightly.** The mean score went from 60.09 to 62.59, a gain of about 2.5 points. A statistical test says this small gap is unlikely to be chance (statistically significant), but "significant" only means "not luck", not "a big improvement".
- **What the film mentioned improved; what it didn't, didn't.** The proton label improved the most. The International Space Station, which does not appear in the film, dropped from 32% to 27% correct.
- **Teachers loved it.** A separate group of 6 teachers who regularly use the film all called it highly effective.

The authors are explicit: "One key question remains unanswered, 'What makes this film a useful learning tool?'" They add that for a fuller understanding of scale, "additional instruction would be needed". The sample was entirely girls interested in math and science who chose to attend a summer camp, and the authors say the results should wait for replication with other groups.

So what the study shows is that, after watching, students held on better to things the film explicitly named. It cannot show that the film beats a teacher explaining scale for the same ten minutes, because nobody has made that comparison. The teachers' "highly effective" rating measures the teachers' impressions.

## RSA whiteboard animation: viewers enjoy it more, learn slightly more

The [RSA](https://www.thersa.org/) (Royal Society for the encouragement of Arts, Manufactures and Commerce) is a long-established London charity that hosts public lectures. RSA Animate takes a lecture recording, edits it to around ten minutes, and hands it to Andrew Park's team at Cognitive Media. The video plays the speaker's voice while a hand draws the content on a whiteboard. The best known is Ken Robinson's "[Changing Education Paradigms](https://www.youtube.com/watch?v=zDZFcDGpL4U)" (October 2010). Whiteboard animation later came into wide use in teaching and online courses.

Whiteboard animation has more research than Powers of Ten, and it uses random assignment.

**An experiment using actual RSA Animate videos.** [Turkay and Moulton (2016)](https://redi.anii.org.uy/jspui/bitstream/20.500.12381/417/1/LINC-Proceedings-2016.pdf) picked three from the RSA channel: Dan Ariely on dishonesty, Roman Krznaric on empathy, and Steven Pinker on language. Each lecture was made into five versions: whiteboard animation, slides with narration, a recording of the live lecture, audio only, and transcript only. Participants were adults recruited online; each was randomly assigned one version and then answered questions about liking and ten multiple-choice questions.

Whiteboard animation clearly won on liking, scoring highest of the five groups on enjoyment. The gap on the multiple-choice test was much smaller. The researchers compared the whiteboard group with the average of the other four groups combined, and that gap was significant. But looked at on its own, the transcript-only group got 60% right, just 2 percentage points below the whiteboard group's 62%. The reading group also spent about a third less time. The same content printed as a page of text was read faster, with nearly the same score.

The authors offer two explanations in their conclusion. One is that watching someone draw gives viewers a sense of involvement. The other is novelty: "the whiteboard animation group may have paid attention to lessons because this format is still fairly new". They say further research is needed to tell whether this is a lasting benefit or "a short-lived novelty effect".

**Which element does the work.** [Schneider et al. (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9898452/) worked with 133 students at a German secondary school and split whiteboard animation into two switches. The first: is the picture drawn stroke by stroke, or does it appear all at once? The second: is it told as a story or not? They ran it twice with two topics and got consistent results: the stroke-by-stroke version did better on both recall and application questions. But when the picture appeared all at once, adding a story actually made recall worse. What helps is drawing in sync with the explanation, not the whiteboard or hand-drawn look.

**What is left a week later.** [Brosnan and Hasso (2025)](https://doi.org/10.1186/s40561-025-00420-2) repeated the comparison with introductory accounting concepts: 521 people in five groups, one of which received no lesson at all as a baseline. The whiteboard group scored highest immediately, and 379 people came back a week later. Every group that had a lesson dropped by about the same amount. The authors conclude: "once information is encoded into memory, the initial encoding mechanism appears irrelevant". The whiteboard advantage was in how much viewers remembered right after watching, not in remembering longer. They also noticed that by the third whiteboard video, mean enjoyment and engagement scores were dropping, though not significantly.

How much animation helps over static pictures overall, with pooled numbers, is in "[Designing Explainer Video Frames: Keywords on Screen, Animation Only for Change, One Idea per Segment](/posts/design/2026-12-10-infographic-explainer-video-frames-en)"; it is not repeated here.

## Khan's handwriting: watched longer, but that is a viewing log, not learning

Sal Khan was a hedge fund analyst in Boston tutoring his cousins in New Orleans remotely when, around 2006, he started putting his explanations on YouTube. The videos look the same: no face, the full screen is the digital tablet, and you hear his voice while watching his handwriting as he works. They became the core of the nonprofit [Khan Academy](https://www.khanacademy.org/); in his 2011 TED talk, Khan said the site had about 2,200 videos.

The most cited evidence comes from [Guo, Kim, and Rubin (2014)](https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf). They analyzed about 6.9 million video-watching sessions across four edX courses and compared watching time across production styles. Among problem-solving tutorials, Khan-style handwriting was watched 1.5 to 2 times as long as slides or code screencasts, and viewers were more likely to attempt the next exercise. This paper is also the source of "keep videos under six minutes": regardless of video length, median watching time was at most about six minutes.

But the authors are blunt in their limitations section: this is "a retrospective study, not a controlled experiment". They measured watching time in server logs, which includes a video left playing while someone browses Facebook. They state: "it is important not to draw any conclusions about student learning solely from our findings about video engagement." In their framing, engagement is necessary for learning but not sufficient. Long watching time only means learning had a chance to happen.

"Six minutes" later hardened into a rule. At Stanford, [Lagerstrom et al. (2015)](https://peer.asee.org/the-myth-of-the-six-minute-rule-student-engagement-with-online-videos.pdf) looked at long videos from two courses, each 50 to 75 minutes. The median single viewing session for enrolled students was 12 to 13 minutes, but most students finished the whole video over several sessions. They called their paper "The Myth of the Six-Minute Rule". Guo's observation was not wrong; the mistake was applying the behavior of MOOC self-learners to every audience.

## Veritasium and Muller's PhD research: say the wrong idea first; viewers find it confusing but learn more

Derek Muller did his PhD in physics at the University of Sydney, finishing his thesis *[Designing Effective Multimedia for Physics Education](https://web.archive.org/web/20210828155640/https://www.sydney.edu.au/science/physics/pdfs/research/super/PhD%28Muller%29.pdf)* in 2008, and later started the [Veritasium](https://www.youtube.com/@veritasium) channel in 2011. The thesis asks a practical question: for the same physics content, what kind of video makes students learn the most?

He ran three rounds of experiments, each with random assignment and tests comparing how much each group learned.

**Round 1: quantum tunneling (2005).** Second-year physics students were randomly split into two groups. One watched an "Exposition", like a well-prepared lecturer presenting the correct content. The other watched a "Dialogue": a student actor voices common wrong ideas, and a tutor asks questions until she discovers the contradictions herself. The Dialogue was longer, because it included the wrong ideas.

On the post-test, scored out of 14, the Dialogue group averaged 9.1 and the Exposition group 6.8, about two more questions right. As an effect size that is d = 0.71, meaning the group means differed by about 0.7 standard deviations, medium to large by education-research standards. On a retest two months later, the Dialogue group was still ahead.

**Round 2: Newton's first and second laws (2006).** First-year physics students watched one of four versions, randomly assigned on a website, and took a standard physics concept test before and after; 364 were analyzed. The tested physics content was identical across all four versions:

| Version | Length | Addresses wrong ideas? | Mean gain (out of 26) |
|---|---|---|---|
| Exposition | 7:02 | No | 1.77 |
| Extended Exposition (interesting but untested material added to match the Dialogue's length) | 11:22 | No | 2.41 |
| Refutation (one speaker states the wrong ideas and refutes them) | 9:33 | Yes | 4.41 |
| Dialogue | 11:22 | Yes | 4.77 |

The Extended Exposition is the key control: it is as long as the Dialogue, yet its gain is close to the Exposition's. So the Dialogue won not because it was longer but because it addressed wrong ideas. The Refutation, with a single speaker, did about as well as the Dialogue. You do not need two actors; one person saying "many people think..." and then explaining why that is wrong is enough.

The same round asked students how confident they were in their answers. **Confidence rose in all four groups, by about the same amount.** Students who saw only the correct explanation gained less than two points, yet felt as much more knowledgeable as the group that learned the most. Muller's explanation in the discussion chapter: students could not judge whether their answers matched what the video said, so their gain in confidence "resulted simply from the experience of seeing some instruction".

**Round 3 (2007): how viewers described the two kinds of video.** This round added a self-rating of mental effort while watching. Students who watched the Dialogue reported more effort and scored higher on the post-test. In interviews, "simple" and "clear" each came up seven times, all from groups whose video did not address wrong ideas; "confused" came up five times, all from groups whose video did. One student who watched a version without wrong ideas said: "It wasn't that hard to pay attention to… because I knew already what she was talking about. So I was listening, but I wasn't really paying utmost attention."

The whiteboard studies also measured both liking and test scores, but there the two moved together. Muller's research is the only one here where they moved in opposite directions: the group that found it clear learned less, and the group that found it confusing learned more.

Muller also lists limitations: the experiments ran as online assignments in real courses, not in a lab; the tests were mostly multiple choice; the students came from one university. He argues the online setting may actually underestimate the effect, since some participants may have answered without really watching.

The numbers in the 2011 video are more dramatic than the thesis. The video says Exposition students scored 6.0 before and only 6.3 after, while the Dialogue group "nearly doubled to 11". Those figures do not appear in the thesis tables, which report a mean gain of 1.77 for the Exposition. The direction is the same, but if you cite it, cite the thesis.

## Novelty: the advantage of a new format usually shrinks over time

The whiteboard researchers raised novelty themselves, and the concern has an older source. In [a 1983 review of media-comparison studies](https://www.uky.edu/~gmswan3/609/Clark_1983.pdf), educational psychologist Richard Clark offered a famous analogy: media are "mere vehicles that deliver instruction but do not influence student achievement any more than the truck that delivers our groceries causes changes in our nutrition."

One piece of his evidence: the effect of computer-assisted instruction in secondary schools shrank with study duration, from an effect size of about 0.56 in studies of four weeks or less to around 0.2 in studies longer than eight weeks. His explanation is that students put in more effort with a new medium, and the extra effort fades as it becomes familiar. A review of computer use in college did not show this shrinkage, which he attributes to computers being less novel to college students. Clark also points to a second confound: new media often arrive with new teaching methods or rewritten content, and the effect actually comes from the method.

Put these two points back into the studies above:

- In the whiteboard experiments, each person watched only one to three videos, and enjoyment was already slipping by the third.
- Muller's Dialogue won because the content added wrong ideas, which is what Clark calls "method"; the production style of the four versions was nearly identical.

## Why these classics spread

All four were huge successes with audiences. Powers of Ten has been shown in classrooms for decades; RSA Animate turned a lecture into ten minutes people wanted to share; Khan Academy grew from tutoring cousins into a global nonprofit. They spread as proof that teaching works because audience reactions are the easiest thing to see: view counts, shares, teachers saying it works, students saying it's clear.

Measuring learning takes before-and-after tests and control groups. Few people do it, and the numbers are not impressive. The Powers of Ten study concluded that students learned what the film mentioned; whiteboard animation beat reading the transcript by two percentage points; Muller's thesis was finished in 2008, yet what spread was the 8-minute video version.

They are still worth watching. Powers of Ten shows how a fixed rhythm (ten times larger every ten seconds) makes abstract scale something you can follow; RSA Animate shows drawing in sync with the explanation; Khan shows that low-cost videos can still make people want to watch. What is worth learning is these specific techniques, not the idea that "using this format will teach well".

## Measure enjoyment and learning separately

This series keeps separating three things: getting clicked, getting remembered, and getting understood (see "[Clicked, Remembered, Understood Are Three Different Goals: What Engagement, Recall, Comprehension Tests and Behaviour Each Measure](/posts/design/2026-12-10-infographic-click-remember-understand-en)"). The four explainer-video classics separate them unusually cleanly:

| The claim you see | What it actually measures | Example |
|---|---|---|
| Viewers love it, high ratings | Subjective impression | RSA Animate enjoyment, teachers' rating of Powers of Ten |
| Viewers watch longer | Viewing logs | Khan-style handwriting in Guo 2014 |
| More correct answers after watching | How much is remembered after viewing (mostly multiple-choice) | Turkay & Moulton 2016, Brosnan & Hasso 2025 |
| Random assignment, pre/post tests, an equal-length control | Learning, with "watched longer" ruled out | Muller 2008, round 2 |

Muller's research adds one more warning: when viewers say "very clear" and feel more confident, it may mean the video never touched their existing wrong ideas. The same goes for infographics: a reader saying "I got it at a glance" is not necessarily good news.

This points the same way as "[Are Embellished Charts More Memorable? Bateman 2010 "Useful Junk?", Its 20-Person Experiment, Few's Critique, and Four Replications](/posts/design/2026-12-10-infographic-bateman-useful-junk-en)": design that people like tends to help liking and memory, and understanding does not necessarily follow.

## What to do before choosing a video format

1. **List your audience's two or three most common wrong ideas.** Look in comments, classroom questions, and search suggestions. Open the script with "Many people think..." and then explain why that is wrong. Among these four classics, this is the technique with the strongest evidence, and it needs no animation budget.
2. **Write three multiple-choice questions that expose those wrong ideas.** Use the wrong ideas as the distractors. Have five people answer them before and after watching, and also ask "Was this video clear?" If everyone says it was clear but the scores did not move, go back and revise the script.
3. **If you use whiteboard or handwriting, keep the drawing in sync with the narration.** Draw what you are talking about as you talk about it; do not draw the whole picture first and then explain. What helps is the sync, not the whiteboard look.
4. **Treat "watch time" and "completion rate" as signs that people watched.** To know whether they learned, you still have to test them.

Tonight you can do step 1: open the script for your next video and, in the first few lines, before the explanation proper begins, add one line of the form "Many people think..., but actually...".

For how a channel of the same kind fact-checks and corrects its videos, see "[How Kurzgesagt Fact-Checks a Science Animation: Three Checkpoints on the Visuals, Public Corrections, and a Test of AI Research](/posts/design/2026-12-10-infographic-kurzgesagt-en)"; for drawing re-runnable explainer animation in code, see "[How 3Blue1Brown Animates with Code: manim, Re-runnable Scenes, CLAUDE.md, and the Layout Problem for Agents](/posts/design/2026-12-10-infographic-3blue1brown-manim-en)".

## References

- Eames Office. [Powers of Ten and the Relative Size of Things in the Universe](https://www.eamesoffice.com/the-work/powers-of-ten/) (work page); [official YouTube video](https://www.youtube.com/watch?v=0fKBhvDjuy0).
- Jones, M. G., Taylor, A., Minogue, J., Broadwell, B., Wiebe, E., & Carter, G. (2007). [Understanding scale: Powers of Ten](https://doi.org/10.1007/s10956-006-9034-2). *Journal of Science Education and Technology*, 16(2), 191–202.
- RSA. [RSA ANIMATE: Changing Education Paradigms](https://www.youtube.com/watch?v=zDZFcDGpL4U) (2010); Ken Robinson, [RSA Animate – Changing Education Paradigms](https://www.sirkenrobinson.com/rsa-animate-changing-education-paradigms/).
- Turkay, S., & Moulton, S. T. (2016). [The educational impact of whiteboard animations: An experiment using popular social science lessons](https://redi.anii.org.uy/jspui/bitstream/20.500.12381/417/1/LINC-Proceedings-2016.pdf). *Proceedings of the MIT Learning International Networks Consortium (LINC) 2016*, 283–289.
- Schneider, S., Krieglstein, F., Beege, M., & Rey, G. D. (2023). [Successful learning with whiteboard animations – A question of their procedural character or narrative embedding?](https://pmc.ncbi.nlm.nih.gov/articles/PMC9898452/) *Heliyon*, 9(2), e13229.
- Brosnan, M., & Hasso, T. (2025). [The effect of using whiteboard animation in teaching introductory accounting concepts](https://doi.org/10.1186/s40561-025-00420-2). *Smart Learning Environments*.
- Khan, S. (2011). [Let's use video to reinvent education](https://www.ted.com/talks/sal_khan_let_s_use_video_to_reinvent_education/transcript). TED.
- Guo, P. J., Kim, J., & Rubin, R. (2014). [How video production affects student engagement: An empirical study of MOOC videos](https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf). *Proceedings of L@S 2014*. [DOI](https://doi.org/10.1145/2556325.2566239)
- Lagerstrom, L., Johanes, P., & Ponsukcharoen, U. (2015). [The myth of the six minute rule: Student engagement with online videos](https://peer.asee.org/the-myth-of-the-six-minute-rule-student-engagement-with-online-videos.pdf). *ASEE Annual Conference*.
- Muller, D. A. (2008). [Designing Effective Multimedia for Physics Education](https://web.archive.org/web/20210828155640/https://www.sydney.edu.au/science/physics/pdfs/research/super/PhD%28Muller%29.pdf). PhD thesis, University of Sydney.
- Veritasium (2011). [Khan Academy and the Effectiveness of Science Videos](https://www.youtube.com/watch?v=eVtCO84MDj8). YouTube.
- Clark, R. E. (1983). [Reconsidering research on learning from media](https://www.uky.edu/~gmswan3/609/Clark_1983.pdf). *Review of Educational Research*, 53(4), 445–459. [DOI](https://doi.org/10.3102/00346543053004445)
