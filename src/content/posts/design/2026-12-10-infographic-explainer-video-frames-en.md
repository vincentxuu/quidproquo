---
title: "Designing Explainer Video Frames: Keywords on Screen, Animation Only for Change, One Idea per Segment"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, learning-science, animation]
lang: en
series:
  name: "Infographic Design"
  order: 81
tldr: "Put three to five keywords on screen instead of the full narration; light up whichever element the narration is talking about; animate only when the thing itself moves or changes, not for entrance effects; cover one idea per segment and pause before the next. In independent meta-analyses, signaling, segmenting and animation land around 0.2 to 0.4 in effect size, smaller than what Mayer's own lab reports."
description: "Four decisions for explainer video frames and the evidence behind them: narration with verbatim on-screen text (redundancy), signaling, animation versus static pictures, and segmenting. Compares Mayer's 2024 review with independent work by Noetel, Rey, Berney & Bétrancourt and Trypke, and takes apart two frames from one of this site's CS329Z explainer videos."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-explainer-video-frames)

Every frame in an explainer video has to answer three questions: should the narration also appear as text on screen? Should this frame move? Where does one segment end and the next begin?

Start with a real example. This is a trial video this site made for its [Stanford CS329Z Lecture 1 guide](/posts/ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems-en): about 11 minutes, cut into 36 segments. The second half of this segment's narration (in Chinese) says:

> "Slide 62 splits reliability three ways: run the same task again, is the result stable; rephrase the question, does the conclusion go off the rails; when a tool times out, can it say 'unknown' instead of making up a result that doesn't exist."

![Video frame titled "Reliability, three ways". Below it, a three-row table: consistency / is a rerun stable?; robustness / does a small change break it?; predictable failure / can failures be recognized and recovered? A burned-in subtitle at the bottom reads "when a tool times out, can it say unknown instead of making up a result that doesn't exist"](/images/posts/2026-12-10-infographic-explainer-video-frames/reliability-table.jpg)

*One frame from this site's trial explainer for CS329Z Lecture 1 (around 5:25; on-screen text is in Chinese).*

Viewers get three streams of words at once: the narration in their ears, a table that paraphrases the narration, and a subtitle that transcribes it word for word. Nothing on screen says anything the narration doesn't. This post is about how to fix frames like this, and how strong the evidence is for each fix.

## Where the evidence comes from

Most explainer-video design rules trace back to Richard Mayer's cognitive theory of multimedia learning. [Mayer's 2024 review](https://link.springer.com/article/10.1007/s10648-023-09842-1) lists a set of principles, each with the median effect size from experiments by him and his collaborators. An effect size (d or g) is how many standard deviations apart the two groups' average scores are; by convention 0.2 is small, 0.5 medium, 0.8 large.

The catch is that those numbers count only Mayer's own lab. Meta-analyses that include everyone else's studies usually come out lower. In [the overview of reviews by Noetel and colleagues](https://doi.org/10.3102/00346543211052329) (I read the [preprint](https://osf.io/pynzr/download)), signaling and segmenting both sit between 0.3 and 0.45; Mayer's own figures are around 0.7. Same direction, smaller size. Per-study numbers are in the appendix.

The advice below follows the independent studies; treat Mayer's numbers as an optimistic estimate.

## On-screen text: keywords only, don't read the narration back

**Decision:** keep three to five keywords on screen (nouns, numbers, the two ends of a contrast) and leave full sentences to the narration.

When a frame has a picture and narration and then repeats the narration as printed text, Mayer calls it redundancy. In his lab, removing that text helps only a little, [an effect size of 0.10](https://link.springer.com/article/10.1007/s10648-023-09842-1/tables/6), and only for fast-paced lessons. In other words, verbatim on-screen text does little harm, but no visible good either.

Keywords are different. Mayer and Johnson found in 2008 that embedding keywords from the narration into the picture improved scores on a memory test. Mayer then rewrote the definition of the redundancy principle; [Trypke and colleagues' 2023 literature review](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2023.1148035/full) traces that shift. The usual explanation is that keywords also work as signals, telling viewers where to look in the picture.

When there is no picture, the picture flips. [Adesope and Nesbit's 2012 meta-analysis](https://doi.org/10.1037/a0026147) (I only read the abstract and Noetel's summary) found that adding text to narration helps on average. Noetel's reading: when you have images, speak; only when you have no images, put the words on screen.

[A 2024 experiment by Trypke and colleagues](https://www.mdpi.com/2227-7102/14/8/872) tested two kinds of repetition separately. A picture and text carrying the same information helped; hearing and reading the identical words hurt learning and raised cognitive load. The task was abstract logic puzzles, not an explainer video, but the direction matches everything above.

**What about subtitles?** Burned-in verbatim subtitles are exactly "picture + narration + the same words in print." Viewers who can't hear, or who watch with the sound off, need them, so don't drop them: ship them as a caption track viewers can turn on and off (for how many Chinese characters per line and per second, see "[Fixing charts for phones and Chinese text](/posts/design/2026-12-10-infographic-mobile-cjk-type-en)"). When designing the frame, assume captions are off; the picture has to carry itself.

Something to do tonight: paste each segment's narration in a left column, and allow at most five words in the right column. If five words won't do, the segment needs a picture, or needs to be split in two.

## Signaling: light up whatever the narration is talking about

**Decision:** one accent color per segment. When the narration reaches an element, recolor it, frame it or point an arrow at it; when the narration moves on, return it to gray.

Signaling has the most evidence of any principle. Noetel cites [Schneider and colleagues' 2018 meta-analysis](https://doi.org/10.1016/j.edurev.2017.11.001) (I only read the abstract) at an effect size of 0.43 (between small and medium), with more experimental comparisons than any other principle in the overview. Eye-tracking studies also show signals draw more looks to the parts that matter for learning.

The two meta-analyses disagree about prior knowledge. [Richter and colleagues (2016)](https://doi.org/10.1016/j.edurev.2015.12.003) say novices benefit more; Schneider (2018) says prior knowledge is not an important moderator (abstracts only for both). In practice, you don't need two sets of signals for two audiences.

Time the signal to the narration: light the third gate when the narration says "the third gate." Mayer calls this temporal contiguity: matching words and pictures should appear together, not one after the other. It's the same old rule for static charts, [one focus, one accent color, everything else gray](/posts/design/2026-12-10-infographic-focus-over-declutter-en); video just turns "the focus" into "the thing being talked about right now."

Something to do tonight: in your script, mark the second each keyword is spoken. Align the color changes to those marks.

## Animation: only for things that change

**Decision:** animate only when the thing being shown actually moves or changes (a value over time, how parts turn, an answer revised round by round). Boxes sliding in and fades don't count. Highlighting each element as the narration reaches it, from the previous section, is signaling, not animation in this sense; decide the two separately.

On average, animation beats static pictures only slightly. [Berney and Bétrancourt's 2016 meta-analysis](https://tecfa.unige.ch/perso/sandra/pdf/Earli2016_berney_betrancourt_FINAL.pdf) found an overall effect size of 0.23, with large differences between studies. One source of those differences: Noetel cites [Höffler and Leutner (2007)](https://doi.org/10.1016/j.learninstruc.2007.09.013), where animations that show how the content itself changes helped and decorative animations had an effect of about zero.

[A 2021 experiment by Ploetzner and colleagues](https://link.springer.com/article/10.1007/s11251-021-09541-w) makes "shows how the content changes" concrete. 88 university students studied a gear mechanism as one picture, four pictures, or an animation. For identifying how the parts move, the animation group did best; for identifying where the parts sit, the picture groups did best. Animation wins on change; static pictures win on structure.

[Tversky and colleagues' 2002 review](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf) adds a warning: in many studies where animation looked better, the animated version actually carried more information or allowed interaction, so the two conditions weren't equivalent. She makes two more points: animations are often too fast or too complex to perceive clearly, and people tend to think of continuous processes as a series of discrete steps. So for most processes, a step-by-step static diagram with step-by-step signals is enough.

In the trial video, one segment shows a participant's answers across three rounds, revised until they reach the correct value. That segment suits animation, because what viewers need to see is how the answer changes round by round. The reliability table is three rows of text; animating it adds nothing.

Something to do tonight: list every animation in your video and ask of each one, "what change in the data or process does this motion stand for?" If you can't answer, make the element simply appear.

## Segmenting: one idea per segment, with a pause between

**Decision:** each segment covers one point; when the topic changes, leave a short gap, or add chapter markers on the video platform.

[Rey and colleagues' 2019 meta-analysis](https://maria-wirzberger.de/wp-content/uploads/2019/01/Rey2019_Article_AMeta-analysisOfTheSegmentingE.pdf) found small-to-medium effects of segmenting on both retention and transfer, and lower perceived load. Most useful for video is the subgroup where the designer cuts the segments and playback continues automatically: retention effect size 0.42, with all four outcomes (retention, transfer, load and learning time) significant. One of the included studies paused for 3 seconds at the end of each segment and then carried on. When learners had to pause the material themselves, only transfer was significant.

This doesn't quite match Mayer's definition, which is about segments the viewer paces. For a general audience, cutting the segments in advance and leaving gaps between them is more reliable than hoping viewers press pause.

Segmenting has a cost: segmented material takes longer to study. The pauses will make the video a bit longer, and that's expected.

In the trial video, segments are only 0.7 seconds apart, even when moving between parts (from the slide walkthrough to the first assigned reading, for example). And the reliability segment opens with "one wrong step propagates through a long loop" before getting to the three dimensions: two ideas in one segment.

Something to do tonight: start each segment of your script with "This segment is only about: ___." If you write two things, split it. Where the topic changes, add a pause and list chapter timestamps in the video description.

## Two frames from the same video, side by side

Another segment of the same video covers the four gates of a tool call:

![Video frame titled "Four gates of a tool call". Four chevron blocks left to right read Select / choose a tool, Arguments / fill in parameters, Validate / check the structure, Execute / actually run it. The subtitle at the bottom reads "picking the right name doesn't mean the parameters are right"](/images/posts/2026-12-10-infographic-explainer-video-frames/tool-call-gates.jpg)

*Another frame from the same video (around 4:47).*

This frame is closer to the advice above: only four pairs of keywords on screen, order expressed by the arrow direction, and the narration carries the file-reading example. One thing could still change: the example in the narration (reading a file, a path) never appears on screen, so viewers have to hold it by ear. A small label "path parameter" under the second gate would connect the abstract gate to the concrete example.

The reliability segment could be redone like this:

| | Before | After |
|---|---|---|
| Segmenting | One segment covers "errors propagate" and "three dimensions of reliability" | Two segments, with a gap |
| On-screen text | Three-row table, each row paraphrasing the narration | Just three words: consistency, robustness, predictable failure |
| Picture | None, only text | A small example under each word: three answers from running the same question three times; two phrasings of the same question; after a tool timeout, "unknown" on the left and an invented result on the right, side by side |
| Signaling | None | Whichever example the narration is on turns green, the rest gray |
| Animation | Table rows slide in one by one | No entrance animation; only the signal color changes |
| Subtitles | Burned into the frame | A caption track viewers can toggle |

## Self-check

**Question 1:** Fix a frame that reads the narration back. Pick a segment from your video or slides where the on-screen text nearly matches the narration. Rework it with the four steps below, then watch it again.

<details>
<summary>Suggested approach</summary>

1. Write out the narration and circle three to five nouns or numbers; keep only those on screen.
2. Ask whether the segment is about structure or change: structure gets a static picture, change gets animation.
3. Mark when each keyword is spoken and recolor it at that moment, with everything else gray.
4. Write "This segment is only about: ___." If you write two things, split it into two segments with a gap.

To check the result: watch once with the sound off; the frame should show what the segment is about. Listen once without looking; the narration should make sense on its own. If both pass, the picture and narration are dividing the work instead of repeating each other.

</details>

**Question 2:** A colleague says: "Subtitles are the full narration, and research says redundancy hurts, so we shouldn't add subtitles." How do you respond?

<details>
<summary>Suggested answer</summary>

The harm the research found is small, and even in Mayer's own experiments it holds only for fast-paced lessons. Viewers who can't hear the audio get nothing at all without subtitles. Ship subtitles as a toggleable caption track, and make sure the frame doesn't depend on them: the picture and keywords should stand on their own.

</details>

**Question 3:** A frame explains "database query time dropped from 2 seconds to 0.3 seconds." Should it be animated?

<details>
<summary>Suggested answer</summary>

Yes, but only the bar: shrink it from 2 seconds to 0.3 so viewers see the size of the change. Title, axes and labels just appear, no entrance effects. If the point is instead "which components the query passes through," that's structure; a static diagram with step-by-step signals is enough.

</details>

## Limits of this evidence

- **Materials and participants.** Most of the pooled studies have university students learning science process diagrams in a lab (how gears turn, for example). There is no direct research on explainer videos over ten minutes long or watched on a phone.
- **Chinese-language viewers.** No study has tested the redundancy effect for Chinese on-screen text or Chinese subtitles.
- **Mayer's numbers run high.** They count only his own experiments, and independent studies generally come out lower. Noetel also notes that the reviews it pooled rarely assessed the quality of the original studies, so the whole field's numbers may be inflated.
- **Secondhand figures.** The numbers for signaling, decorative animation and adding text to narration come from Noetel and colleagues' summary of other studies; for the original meta-analyses only the abstracts were read, so their figures were not checked against the full text.

## Appendix: the numbers by study

| Principle | Mayer lab median (2024) | Independent studies |
|---|---|---|
| Signaling | d = 0.69 (16 experiments) | g = 0.43 (Schneider 2018, via Noetel) |
| Segmenting | d = 0.67 (7 experiments, viewer-paced) | retention d = 0.32, transfer d = 0.36; designer-paced: retention d = 0.42, transfer d = 0.35 (Rey 2019) |
| Redundancy (picture + narration + same text) | d = 0.10 (12 experiments, fast-paced lessons only) | adding text to narration g = 0.29 (Adesope & Nesbit 2012, via Noetel; Noetel recommends adding text only when there are no images) |
| Animation vs static | Not listed as a principle | overall g = 0.23 (Berney & Bétrancourt 2016, 61 studies); meaningful animation 0.40, decorative −0.05 (Höffler & Leutner 2007, via Noetel) |

Rey 2019 also found that learners with high prior knowledge gained more from segmenting on retention, the opposite of the intuition that novices need more support; but only 7 comparisons involved high prior knowledge.

## References

- Mayer, R. E. (2024). [The Past, Present, and Future of the Cognitive Theory of Multimedia Learning](https://link.springer.com/article/10.1007/s10648-023-09842-1). *Educational Psychology Review*, 36.
- Noetel, M., Griffith, S., Delaney, O., Harris, N. R., Sanders, T., Parker, P., del Pozo Cruz, B., & Lonsdale, C. (2022). [Multimedia Design for Learning: An Overview of Reviews With Meta-Meta-Analysis](https://doi.org/10.3102/00346543211052329). *Review of Educational Research*, 92(3). (Read as the [OSF preprint](https://osf.io/pynzr/download))
- Rey, G. D., Beege, M., Nebel, S., Wirzberger, M., Schmitt, T. H., & Schneider, S. (2019). [A Meta-analysis of the Segmenting Effect](https://maria-wirzberger.de/wp-content/uploads/2019/01/Rey2019_Article_AMeta-analysisOfTheSegmentingE.pdf). *Educational Psychology Review*, 31.
- Trypke, M., Stebner, F., & Wirth, J. (2023). [Two types of redundancy in multimedia learning: a literature review](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2023.1148035/full). *Frontiers in Psychology*, 14.
- Trypke, M., Stebner, F., & Wirth, J. (2024). [The More, the Better? Exploring the Effects of Modal and Codal Redundancy on Learning and Cognitive Load](https://www.mdpi.com/2227-7102/14/8/872). *Education Sciences*, 14(8).
- Berney, S., & Bétrancourt, M. (2016). [Does animation enhance learning? A meta-analysis](https://tecfa.unige.ch/perso/sandra/pdf/Earli2016_berney_betrancourt_FINAL.pdf). Author's conference version; journal version in *Computers & Education*, 101.
- Ploetzner, R., Berney, S., & Bétrancourt, M. (2021). [When learning from animations is more successful than learning from static pictures](https://link.springer.com/article/10.1007/s11251-021-09541-w). *Instructional Science*, 49.
- Tversky, B., Morrison, J. B., & Bétrancourt, M. (2002). [Animation: can it facilitate?](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf) *International Journal of Human-Computer Studies*, 57.
- Schneider, S., Beege, M., Nebel, S., & Rey, G. D. (2018). [A meta-analysis of how signaling affects learning with media](https://doi.org/10.1016/j.edurev.2017.11.001). *Educational Research Review*, 23. (Abstract only)
- Richter, J., Scheiter, K., & Eitel, A. (2016). [Signaling text-picture relations in multimedia learning: A comprehensive meta-analysis](https://doi.org/10.1016/j.edurev.2015.12.003). *Educational Research Review*, 17. (Abstract only)
- Adesope, O. O., & Nesbit, J. C. (2012). [Verbal redundancy in multimedia learning environments: A meta-analysis](https://doi.org/10.1037/a0026147). *Journal of Educational Psychology*, 104(1). (Abstract and secondary summary only)
- Höffler, T. N., & Leutner, D. (2007). [Instructional animation versus static pictures: A meta-analysis](https://doi.org/10.1016/j.learninstruc.2007.09.013). *Learning and Instruction*, 17(6). (Abstract and secondary summary only)
- Related on this site: [Make the Point Pop Out: Focus Beats Decluttering, with One Point, One Accent Color, Everything Else Gray](/posts/design/2026-12-10-infographic-focus-over-declutter-en); [Pairing a Teaching Article with Video: Placement, Timestamp Links, Length, and Self-Checks](/posts/learning/2026-10-13-instructional-video-in-articles-en)
