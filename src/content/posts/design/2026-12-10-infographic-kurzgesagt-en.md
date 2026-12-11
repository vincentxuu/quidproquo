---
title: "How Kurzgesagt Fact-Checks a Science Animation: Three Checkpoints on the Visuals, Public Corrections, and a Test of AI Research"
date: 2026-12-10
category: design
type: deep-dive
tags: [infographic, youtube, journalism, hallucination, reading-guide]
lang: en
series:
  name: "Infographic Design"
  order: 87
tldr: "At Kurzgesagt, fact checkers take each script apart sentence by sentence and two experts review it; once the video moves into visuals, a checklist is run again after the sketch phase, after the storyboards are final, and after the first render. The channel has publicly deleted two of its most popular videos and reworked a third, and none of the three were wrong numbers: each oversimplified the argument until it distorted. When it tried AI for research in 2025, roughly a fifth of the information could not be traced to any source. Add one rule to the three checkpoints (every fact must trace back to a source, and check again after cutting) and you have acceptance gates for your own work or an agent's."
description: "A look at the published production and fact-checking process of the German science animation channel Kurzgesagt: research documents, fact checkers who take scripts apart, two experts per video, sentence-by-sentence source sheets, and three QA rounds after sketching, after final storyboards, and after the first render; how it handled the 2019 deletion of Addiction and another video and the 2024 rework of The Workout Paradox; its informal 2025 test of AI research; and how to turn all of this into acceptance gates for yourself or an agent."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-kurzgesagt)

[Kurzgesagt – In a Nutshell](https://www.youtube.com/@kurzgesagt) is a YouTube channel that explains science with flat vector illustration, run by a German company. It started in 2013 as a [university project](https://kurzgesagt.org/who-we-are); today the main channel has more than twenty million subscribers, and there are channels in nine languages in total. A typical video runs about ten minutes and is full of cells and planets with faces. By the team's [own account in 2020](https://www.youtube.com/watch?v=uFk0mgljtns), a single video takes at least 1,200 hours.

People who make graphics can learn from it where to look for errors, because it spells this out. In 2023, head of research Lizzy Steib published the whole process in a [long Medium post](https://medium.com/@Kurzgesagt/how-research-and-factchecking-work-at-kurzgesagt-f5b239188255). A finished script goes through fact checkers and experts; after it moves into illustration and animation, the editorial team comes back three more times to check the visuals. The channel has also admitted mistakes in public: in 2019 it deleted two of its most popular videos, and in 2024 it reworked and re-released another. In 2025 it published what happened when it let AI help with research.

By the end you will be able to turn those three checkpoints, plus one rule ("every fact must trace back to a source"), into acceptance gates for your own explainer videos, explainer graphics, or agent-generated images. You will also know which kind of error this process does not catch.

## How a video gets made

On its [website](https://kurzgesagt.org/what-we-do?visit=videos) the team splits the process into five phases: research, script, illustration, voiceover and animation, and music and sound.

In the research phase, a researcher reads deep into a topic and writes it up as a research document, usually about 10 pages. That document decides whether the topic becomes a video; if no fresh enough angle turns up, the topic is dropped. The script goes through many drafts and ends at about 1,300 words. Illustration starts with sketches, where the team discusses which visual metaphor each scene should use, and then two or three illustrators draw an average of about 200 panels. Once the narration is recorded, its pacing sets the animation timing, and animators move everything by hand, scene by scene.

Fact-checking belongs to the editorial team. In 2023 that team had six full-time people: the head of research, two fact checkers, two researchers who also write scripts, and a social media editor. By 2025 the whole company had [almost 70 full-time employees](https://www.youtube.com/watch?v=_zfN9wnPvU0).

## The script stage: fact checkers look for what does not hold up

A finished script goes to the fact checkers. Steib describes their goal as "basically to dismantle it": to find, statement by statement, what does not hold up. They get the plain script, with no annotations, and read it as outsiders, doing four things:

- comparing several sources to make sure each number or fact is the most recent or most widely accepted version
- recalculating numbers that entered the script as back-of-the-envelope estimates
- judging whether a concept has been simplified or condensed so far that it misleads
- suggesting edits: changing numbers, adjusting wording, or adding context where it is needed

Then outside experts review the script, usually two per video; for contested topics such as nutrition, the team deliberately seeks experts with different views. The principle is that short videos have to simplify, but every simplification should be a deliberate choice made after discussion.

The results go into a source sheet linked in each video's description. It follows the order of the video, listing the papers and quotes used for each statement, showing the calculations, or explaining why one of several numbers floating around online was chosen. A source sheet usually runs from the teens to about thirty pages. In the [source sheet](https://sites.google.com/view/sources-aislop) for the 2025 "AI Slop" video, for example, every line of narration is followed by a reference, a quoted passage from it, and a plain-language note from the team.

## The visual stage: after sketching, after final storyboards, after the first render

A final script does not end the checking. While illustration and animation are under way, the editorial team returns at three points and runs a round of quality assurance (QA) each time. The three points are: after the sketch phase, after the storyboards are finalized, and after the first render with final timing. Each round involves at least two people and takes at least two hours; anything unclear is discussed inside the editorial team before comments go to the illustration and animation teams.

```diagram
title: Where Kurzgesagt's checkpoints sit in production
desc: At the script stage, fact checkers take the script apart sentence by sentence and two experts review it; QA rounds follow the sketch phase, the final storyboards, and the first render; at release, a sentence-by-sentence source sheet is linked in the description.
caption: The three QA rounds use different versions of the same checklist. Source: Steib (2023).
---
<svg viewBox="0 0 420 330">
  <path class="dg-line" d="M86 64V80" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M86 124V140" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M86 184V200" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M86 244V260" marker-end="url(#arrow)"/>
  <g>
    <rect class="dg-box" x="16" y="20" width="388" height="44" rx="6"/>
    <text class="dg-label" x="86" y="42" text-anchor="middle" dominant-baseline="central">Script</text>
    <text class="dg-label" x="300" y="34" text-anchor="middle" dominant-baseline="central">Line-by-line fact check</text>
    <text class="dg-sub" x="300" y="53" text-anchor="middle" dominant-baseline="central">then two expert reviews</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="16" y="80" width="388" height="44" rx="6"/>
    <text class="dg-label" x="86" y="102" text-anchor="middle" dominant-baseline="central">Sketches</text>
    <text class="dg-label" x="300" y="94" text-anchor="middle" dominant-baseline="central">QA round 1</text>
    <text class="dg-sub" x="300" y="113" text-anchor="middle" dominant-baseline="central">2+ people, 2+ hours</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="16" y="140" width="388" height="44" rx="6"/>
    <text class="dg-label" x="86" y="162" text-anchor="middle" dominant-baseline="central">Final storyboards</text>
    <text class="dg-label" x="300" y="154" text-anchor="middle" dominant-baseline="central">QA round 2</text>
    <text class="dg-sub" x="300" y="173" text-anchor="middle" dominant-baseline="central">2+ people, 2+ hours</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="16" y="200" width="388" height="44" rx="6"/>
    <text class="dg-label" x="86" y="222" text-anchor="middle" dominant-baseline="central">First render</text>
    <text class="dg-label" x="300" y="214" text-anchor="middle" dominant-baseline="central">QA round 3</text>
    <text class="dg-sub" x="300" y="233" text-anchor="middle" dominant-baseline="central">checked at final timing</text>
  </g>
  <g>
    <rect class="dg-box" x="16" y="260" width="388" height="44" rx="6"/>
    <text class="dg-label" x="86" y="282" text-anchor="middle" dominant-baseline="central">Release</text>
    <text class="dg-label" x="300" y="274" text-anchor="middle" dominant-baseline="central">Source sheet linked</text>
    <text class="dg-sub" x="300" y="293" text-anchor="middle" dominant-baseline="central">each line, source and quote</text>
  </g>
</svg>
```

The QA rounds began with a typo: in 2016 the team spotted a misspelled word in a video's final render. Today's checklist covers visual, typographical, and content items. Steib's examples include:

- whether planets spin the right way
- whether infographics are labeled correctly
- whether numbers stay consistent throughout the video and match the source sheet

The three rounds use different versions of the same list. Steib does not say which items belong to which round.

She gives one example of why the visuals need checking beyond the numbers. Cells and planets with faces and personalities are understood as creative license. But if an amoeba moves in a way it physically cannot, viewers may take it at face value, so the editorial team asks the animators to change it. The script only said the amoeba moves; the error appeared in the picture, and checking the script alone would never have caught it.

## Fixing mistakes: two videos deleted in 2019, one reworked in 2024

In March 2019 the channel released "[Can You Trust Kurzgesagt Videos?](https://www.youtube.com/watch?v=JtUAAXe_0VI)". It first walks through the research process, then announces the deletion of two older videos from 2015: one on refugees and one on addiction. Both were among the channel's most successful videos; the addiction video had [about 19 million views when it was taken down](https://archive.org/details/Addiction_Kurzgesagt).

```youtube
url: https://www.youtube.com/watch?v=JtUAAXe_0VI
title: Kurzgesagt, "Can You Trust Kurzgesagt Videos?" (2019-03-03)
start: 156
```

The team explained what went wrong with each. The refugee script "was written on one Sunday afternoon," illustrated and animated within a week, and picked a side and ran with it. The addiction video was adapted from Johann Hari's book *Chasing the Scream*, relied on only one source, and was never shown to scientists. As a result it presented "addiction is purely psychological and based on the life circumstances of the individual" as the one answer. The video puts it most directly:

> We simplified an idea so much, that it made a great story, but became distorting.

The same video promised to go back and add sources and further reading to older videos.

On 16 July 2024 the channel released "The Workout Paradox," arguing that exercise does little for weight loss. Viewers pushed back in the comments, and fitness coach Ben Carpenter made a response video: he thought the video was excellent overall but some wording was too strong. He later [said on TikTok](https://www.tiktok.com/@bdccarpenter/video/7401228974287818017) that the channel messaged him and asked him to help amend it. The channel then added an update to the top of its [LinkedIn post](https://www.linkedin.com/posts/in-a-nutshell-kurzgesagt-gmbh_update-after-reading-your-feedback-and-looking-activity-7218978667278864384-7OIK), admitting the video "was too simplified and didn't explain things clearly enough," and explaining why:

> Scripts start out more detailed and then get shortened, and this time we obviously overdid it.

On 12 September the [updated version went live](https://www.linkedin.com/posts/in-a-nutshell-kurzgesagt-gmbh_the-updated-version-of-the-workout-paradox-activity-7240006365253898240-_Ke5), with special thanks to Carpenter for helping on the rework. The original was not deleted but made unlisted, with its link kept; the [source sheet](https://sites.google.com/view/sources-workoutparadox) now opens with a change log by timestamp, blue for added or changed content and red for removed content. For example, the line a minute and a half in that called exercise "a bad way to burn fat" now says "focusing on exercising is not a reliable way to lose weight." Right after it, a new section explains that fat-loss studies compare very different populations and measurements, and that individuals vary.

Put the three mistakes side by side and none of them is a wrong number or a mislabeled chart. In each, the overall argument went wrong: the video picked one angle and simplified until it distorted. The addiction video skipped expert review; the 2024 video went through the full process, and the cutting still removed caveats it needed. Fact checkers at the script stage are supposed to judge whether a simplification misleads, and this time they missed it; going by Steib's examples, the QA checklist at the visual stage looks at numbers, labels, and whether the visuals match the sources, with no mention of rereading the overall argument. The team's own explanation points at the same step: the script started out more detailed, and the trouble came when it was shortened.

## Using AI for research: most of it traced back, the rest did not

In October 2025 the channel released "[AI Slop Is Destroying The Internet](https://www.youtube.com/watch?v=_zfN9wnPvU0)." Early on it describes its own baseline: two or three people fact-check each script in depth, one to three experts weigh in, and fact-checking and compiling sources alone take about 100 hours per video.

```youtube
url: https://www.youtube.com/watch?v=_zfN9wnPvU0
title: Kurzgesagt, "AI Slop Is Destroying The Internet" (2025-10-07)
start: 106
```

Then the team describes how it tried AI. To keep the story simple, it condensed months of experience across several projects into one fictional topic: a video about brown dwarfs. Deep research tools from several AI providers produced dozens of pages of outlines that looked rich and came with source links. Checking item by item, more than 80% of the information could be traced to Wikipedia, papers, or legitimate articles. The rest, such as the speed of superstorms on brown dwarfs, could not be traced anywhere. When the team showed the material to experts, the experts flagged exactly those items.

The traceable part had problems too. One seemingly human-written news article read like lightly edited AI text, and an AI-writing detector rated it a 72% match for AI text. A few weeks later the team saw a brown dwarf video from a new channel with hundreds of thousands of views, and it contained every claim they had flagged as unreliable or made up. Their conclusion: the next AI doing the same research will find that video's transcript, and the error now has a "source."

This was an informal test reported by the team itself, with no sample size and no comparison group; the "80%" is their estimate. What it does show is that errors in AI research output are mixed into a lot of correct information, and only tracing each item to its source finds them. The team's position is to use AI like the "align" button in Illustrator, for example to write animation code or as a faster search, while people do the creative work and the checking. The video ends: "We would rather quit than make AI slop."

## Turning this into acceptance gates for yourself or an agent

Three things in Kurzgesagt's process carry over directly. The checker gets the plain script and reads it as an outsider. Every statement maps to a source. Once the visuals exist, the same checklist is run again. Steib does not list what each round checks; the table below sets out checks based on what each stage produces, and the last two rows cover gaps that the three corrections above exposed:

| Gate | When | What to check | Agent version |
|---|---|---|---|
| Source per statement | Script or copy is final | Every fact has a source and a quoted passage; rough estimates are recalculated | Every fact carries a URL and a quote; anything untraceable goes to a list at the end, not into the main text |
| After sketches | Visual metaphors chosen | Could a metaphor be taken as fact (the amoeba case)? | Before generating images, list each metaphor and the fact it stands for |
| After final storyboards | Pictures and text paired | Labels, units, and numbers match the source sheet | Extract every piece of text on the image and check each against the source sheet |
| After the first render | Finished output, final timing | Numbers consistent, typos, text on screen long enough to read | Screenshot the final output and run the same checklist again |
| After cutting | Every major cut | Has the argument shrunk to one side? | Give the before and after versions to another model and list the caveats that were cut |
| After an error | A correction comes in after release | Keep the original, list every change | Output a version number and change log instead of overwriting |

There is also what this process cannot show. Every detail comes from Kurzgesagt's own account, with no outside audit, and the checklist itself is not public beyond a screenshot and a few examples in the Medium post. It shows where a large team spends its checking time; it does not prove that videos made this way are easier to understand. Measuring that is a separate job, covered in "[Clicked, Remembered, Understood Are Three Different Goals: What Engagement, Recall, Comprehension Tests and Behaviour Each Measure](/posts/design/2026-12-10-infographic-click-remember-understand-en)."

## What you can do tonight

1. Open your latest explainer graphic or video script and make a two-column table: copy each fact into the left column, and paste the source URL and one quoted sentence in the right. If you cannot fill the right column, cut the fact or mark it "no reliable source yet."
2. If you use an agent for research or graphics, add one line to its instructions: "Attach a URL and a quoted passage to every fact; list anything without a source in a final section and keep it out of the main text." Then pick five items and open the URLs yourself.
3. Next time you cut a draft by more than half, save the deleted sentences separately. Look for the "but" and "only in some cases" that got cut, and ask: without them, is the conclusion now stronger than the evidence?

## References

- Steib, L. (2023). [How research and factchecking work at Kurzgesagt](https://medium.com/@Kurzgesagt/how-research-and-factchecking-work-at-kurzgesagt-f5b239188255). Medium.
- Kurzgesagt. (2020). [How to Make a Kurzgesagt Video in 1200 Hours](https://www.youtube.com/watch?v=uFk0mgljtns). YouTube.
- Kurzgesagt. (2019). [Can You Trust Kurzgesagt Videos?](https://www.youtube.com/watch?v=JtUAAXe_0VI). YouTube.
- Kurzgesagt. (2025). [AI Slop Is Destroying The Internet](https://www.youtube.com/watch?v=_zfN9wnPvU0). YouTube; [source sheet](https://sites.google.com/view/sources-aislop).
- Kurzgesagt. (2024-07-16). [Workout Paradox update post](https://www.linkedin.com/posts/in-a-nutshell-kurzgesagt-gmbh_update-after-reading-your-feedback-and-looking-activity-7218978667278864384-7OIK). LinkedIn.
- Kurzgesagt. (2024-09-12). [The updated version of The Workout Paradox video is now live](https://www.linkedin.com/posts/in-a-nutshell-kurzgesagt-gmbh_the-updated-version-of-the-workout-paradox-activity-7240006365253898240-_Ke5). LinkedIn.
- Kurzgesagt. (2024). [Sources – Workout Paradox](https://sites.google.com/view/sources-workoutparadox) (includes the change log).
- Carpenter, B. (2024-08-09). [Response to Kurzgesagt correction](https://www.tiktok.com/@bdccarpenter/video/7401228974287818017). TikTok.
- Kurzgesagt. [What we do](https://kurzgesagt.org/what-we-do?visit=videos); [Who we are](https://kurzgesagt.org/who-we-are).
- Internet Archive. [Addiction (Kurzgesagt, 2015)](https://archive.org/details/Addiction_Kurzgesagt).
