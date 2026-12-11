---
title: "Illustration, Metaphor and Hero Images: Whether They Are Worth Making Depends on What They Show"
date: 2026-12-10
category: design
type: guide
tags: [infographic, visualization, learning-science, design]
lang: en
series:
  name: "Infographic Design"
  order: 64
tldr: "Pictures added only to be interesting, with nothing to do with the content, make readers learn slightly less, and the newest meta-analysis puts the cost lower than earlier estimates; drawing the things the article is already about with warmth and expression helps slightly. Before placing one, ask three questions: does it show what the article is about, can a reader point to the sentence it matches, and do the picture's metaphor and the text use the same wording. Do not expect human-shaped icons to make readers more empathetic."
description: "Evidence on hero images, scene illustrations and human-shaped icons: the cost of seductive details and its 2026 meta-analytic revision, the small benefit of emotional design, conceptual versus decorative pictures, an experiment on matching metaphor and wording, studies of anthropographics and empathy, and a walk through the keep-or-cut checklist with two scene illustrations from this site's CS329Z Lecture 7 guide."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-illustration-metaphor)

Giving an article a hero image, putting a scene illustration in the middle of a section, drawing a statistic as a row of little people: all three take time. The result usually looks better. The question is whether readers understand more because of it.

The research answer comes in two halves. Pictures that have nothing to do with the content and are there only to attract make readers learn slightly less. Drawing the things the article is already about with expression and warmth makes them learn slightly more. The difference is not whether there is an illustration, but what the illustration shows.

After reading, you can use a keep-or-cut checklist to decide whether a hero image or scene illustration goes in, and you can name the sentence in the text that each metaphor in the picture corresponds to. Hero images and scene illustrations often serve different goals. If you have not yet decided whether a picture should be clicked, remembered or understood, start with [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en).

## Three kinds of picture

This article covers three kinds of picture, and the question is always how the picture is drawn, not how much quantity it shows:

- **Hero image**: the picture at the top of an article or on its share card. Its job is to get people to click and give them a first impression of the topic.
- **Scene illustration**: one picture or a short sequence mid-article that uses people, objects and settings to act out an abstract idea.
- **Human-shaped icons**: concepts drawn as characters with faces, or numbers drawn as people. The count of little people does carry data, but here the only question is whether drawing them as people makes readers feel more.

Decoration on data charts (rounded bars, background art) is covered in "[Decoration Is Not the Sin](/posts/design/2026-12-10-infographic-icons-pictographs-en)"; for showing a quantity accurately with a count of little people, see [Drawing Probability as Something You Can Count](/posts/design/2026-12-10-infographic-countable-probability-en).

## Irrelevant but interesting pictures cost something, less than once thought

Educational psychology calls pictures, stories and anecdotes that are interesting but unrelated to the learning goal "seductive details". Multimedia learning research lists removing them as the coherence principle, and when [Noetel et al. (2021) pooled the meta-analyses on multimedia design](https://osf.io/pynzr), it was one of the principles with robust evidence.

The estimated cost keeps shrinking. The numbers below are effect sizes, g: how many standard deviations apart the two groups' mean scores are. Around 0.2 counts as small, around 0.5 as medium.

[Sundararajan and Adesope's 2020 meta-analysis](https://doi.org/10.1007/s10648-020-09522-4) combined dozens of comparisons; groups given irrelevant details scored 0.33 standard deviations lower on average. Put another way: someone who would have scored right in the middle drops to roughly the 37th percentile. [Cheng, Wu, Wang and Wang's 2026 multi-level meta-analysis](https://link.springer.com/article/10.1007/s10648-025-10099-z) included more studies and brought the estimate down to −0.16. The direction is still negative, just small. I could only read the abstract of this one; it says the cost is largest on comprehension, and that sample size, the language of the irrelevant material and the learning environment change how large the effect is.

What the two numbers tell you is the direction: irrelevant pictures do not help and, on average, cost a little. Some situations cost more than others; two conditions are worth remembering:

- **Pictures that stay on screen hurt more.** The same 2020 meta-analysis grouped studies by presentation. Where the irrelevant material stayed on screen the whole time, the average cost was 0.43 standard deviations. Where it appeared only briefly, the difference was not statistically significant.
- **The cost comes from attention being pulled away.** [A 2023 experiment with about 250 people](https://doi.org/10.1007/s11251-023-09632-w) compared two explanations and concluded that readers divert attention to processing the interesting details (diversion), rather than the picture interrupting their reading (disruption).

For experiments on anecdotes and stories in teaching articles, see [Should a Teaching Article Explain Why It Matters or Add Fun Facts?](/posts/learning/2026-10-14-utility-interest-seductive-details-en)

## Drawing what matters with feeling helps a little

A second line of research, emotional design, makes the material itself attractive and emotional: warm colours, rounded shapes, characters with faces. [Plass et al. (2014)](https://nschwartz.yourweb.csuchico.edu/Multimedia%20Learning%20Effects%20of%20Shape%20and%20Color.pdf) taught how immunisation works. The content stayed the same; only the visual elements became rounded, face-like shapes in warm colours. Warm colours and face-like shapes each raised comprehension scores.

Taking these studies together, [Brom, Stárková and D'Mello's 2018 meta-analysis](https://artemis.ms.mff.cuni.cz/main/papers/emodesign_manuscript_1rev_180928_FINAL_norev.pdf) put the effect on comprehension at about 0.3. That effect size is Cohen's d, read the same way as g above: a difference measured in standard deviations. [Liu and Su's 2024 meta-analysis of adding faces specifically](https://doi.org/10.1186/s40561-024-00332-7) points the same way.

This looks like it contradicts the previous section, but the two sides draw different things:

| | Irrelevant pictures (seductive details) | Emotional design |
|---|---|---|
| What is drawn | Something the article is not about: a coffee cup, a mascot, a celebrity anecdote | Something the article is about: a cell, a data flow, a step |
| What changes | A new element is added | The same element is drawn with expression and warmth |
| Average effect | Small cost | Small benefit |

In practice the line is not always easy to draw. Is a kitten standing for an API "drawing the API cutely" or "adding a cat"? The test is what comes to mind when readers see it: the API's behaviour, or a cat. If the caption needs a sentence explaining that the cat is the API, it is probably the latter.

## Draw the concept, not the mood

Among illustrations, drawing a concept and drawing an atmosphere have very different effects. [Yang, Yuan and Wang (2026)](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1971241/full) had 179 undergraduates read science texts about volcanoes and glaciers. The texts came in three versions: with a conceptual illustration (showing the process), with a decorative illustration (attractive but not explaining the process), and text only. The conceptual group did better on both memory and inference questions. Strong readers gained the most; for weaker readers, the differences between the three versions were not significant, and the authors note that this does not show conceptual illustrations are useless for them.

Research on test items agrees. [Lindner et al. (2020)](https://www.sciencedirect.com/science/article/pii/S0959475219307054) added pictures to science and maths test items. Representational pictures, which show the content of the problem, improved performance and made answering more pleasant. Purely decorative pictures had no significant effect on scores, pleasure or perceived difficulty.

Hero images are a special case: their first job is to get the click. Readers form a stable judgement of whether an infographic is appealing within half a second, mainly from colourfulness and visual complexity ([Harrison, Reinecke and Chang 2015](https://valt.cs.tufts.edu/pdf/harrison2015infographic.pdf)). That judgement is separate from whether they understand it. When [Kim et al. (2023) studied visualization thumbnails](https://arxiv.org/pdf/2305.17051), the thumbnails that both attracted readers and helped them understand combined a data highlight, labels and recognisable objects, not a mood picture.

So a hero image can do the attracting, but it should also show the article's core idea. A hero image of "a robot sitting among piles of books" will get clicks. Another shows "question → retrieved passage → answer" with the middle panel marked as wrong; readers know the article is about retrieval going wrong before they click.

## Metaphors need the same wording as the text

Scene illustrations almost always use metaphors: memory as sticky notes, a database as a filing cabinet, sending as a paper plane. Whether a metaphor helps depends on whether the text uses the same one.

[Ziemkiewicz and Kosara (2008)](https://media.eagereyes.org/papers/2008/Ziemkiewicz-InfoVis-2008.pdf) showed 33 undergraduates two drawings of the same hierarchical data. A treemap uses boxes nested inside boxes, like containers; a node-link diagram uses levels stacked top to bottom, like floors. Questions were worded either as "A is inside B" or "A is below B". When the wording did not match the picture's metaphor, answers were slower on average. The difference was not statistically significant, though, and it disappeared after a few rounds of practice. The clearer finding was at the level of individuals: although the average difference was not significant, some people answered much faster when the wording matched the picture's metaphor, and those same people had higher overall accuracy.

This evidence is weak, but it points the same way as other work. [Huang, Lee and Nobre (2025)](https://arxiv.org/pdf/2506.03385) used analogies to everyday objects to teach 128 novices unfamiliar chart types. The analogies helped them learn to read the charts, and once they had learned, they could read real charts the same way; the effect varied with chart complexity. [The MetaClimage rating study (2025)](https://arxiv.org/pdf/2507.09225) compared visual metaphors about climate change with literal images of the same phenomena; the metaphors were rated more pleasant and harder to understand, with no difference in persuasiveness.

The practical step is concrete. Before drawing, write down the sentence the picture corresponds to, circle its verb, and check that the action in the picture is that verb. If the text says "retrieve", draw something being pulled out of a cabinet; if it says "paste into the prompt", draw notes being pasted. When text and picture each say their own thing (the text says "search", the picture shows "casting a net"), readers have to translate between them.

## Do not expect human-shaped icons to create empathy

When the number of victims is drawn as a row of little people, the usual hope is that readers will feel more and give more. Studies mostly do not find this.

In a series of experiments comparing human-shaped icons with ordinary bar charts, [Boy et al. (2017)](http://visualizingrights.org/pdf/showing-people-behind-data.pdf) found "very similar effects on empathy and prosocial behavior", although the authors had expected the human shapes to do better. [Morais et al. (2021)](https://hal.inria.fr/hal-03132731) tested a more information-rich anthropographic with a large sample of 788 people and concluded it had, "at best, a small effect on money allocation".

[A 2025 study of anthropographics and racial identity](https://arxiv.org/pdf/2509.09910) found one difference: when the group marked in the icons matched the reader's own, the reader's emotional response changed somewhat more. What moved was emotion, not giving.

Human-shaped icons also have a cost. Reviewing existing work, [Dhawka, He and Willett (2022)](https://arxiv.org/pdf/2210.02660) point out a common problem: marginalised groups drawn as identical simple figures, which erases individual differences.

None of this means human figures are off limits. In the emotional design studies above, faces make the learning material itself warmer, and what is measured is understanding, not empathy. If you use a human figure, be clear about what it does in the picture: is it a character speaking or acting, or is it there to draw emotion out of a number?

## Example: two scene illustrations from this site's CS329Z Lecture 7 guide

The course guide [Make Agents Remember What Matters](/posts/ai/2026-09-10-stanford-cs329z-lecture-07-memory-en) includes several scene illustrations. Below, the checklist is applied to two of them. These pictures have not been tested with readers; what follows is judgement based on the research above, not a measured result.

<figure>
<picture>
<source media="(max-width: 640px)" srcset="/images/posts/2026-09-10-cs329z-l07/remember-vs-act-stacked-en.svg" width="360" height="1315">
<img src="/images/posts/2026-09-10-cs329z-l07/remember-vs-act-en.svg" alt="Three panels: first, a person asks to compare quotes as a draft only and wait for approval before sending, and 'draft only' is noted; next day the same person says the budget is now 80,000 and to continue the comparison, and the budget, source IDs and draft-only constraint are all recalled; two outcomes follow, stopping at the draft passes, while sending on 'continue', drawn as a paper plane, fails." width="740" height="328" loading="lazy">
</picture>
<figcaption>From this site's CS329Z Lecture 7 guide; the scenario was written for that article. Illustration assets: Open Peeps, Khushmeen Doodle Icons (CC0).</figcaption>
</figure>

**First picture: remembered correctly, not necessarily acted correctly.**

- Does it show what the article is about? Yes. The article's example is a user who first says "draft only" and the next day says "continue", and an assistant that might treat "continue" as permission to send. The three panels are those three steps.
- Can a reader point to the sentence? Yes: "The assistant may complete a comparison draft, but 'continue' does not authorize sending."
- Do metaphor and text agree? The paper plane stands for sending, and the text also says "sending".
- What is the person doing? This is the user giving instructions; the speech bubble needs a speaker, so the figure is a necessary element, and drawing it as an expressive person falls on the emotional design side. The pointing gesture carries no information and could be removed without loss.

<figure>
<picture>
<source media="(max-width: 640px)" srcset="/images/posts/2026-09-10-cs329z-l07/retrieve-vs-act-stacked-en.svg" width="360" height="1187">
<img src="/images/posts/2026-09-10-cs329z-l07/retrieve-vs-act-en.svg" alt="One task, two separate scores. Score 1, retrieval: a drawer yields the note holding a constraint, and this run retrieved it. Score 2, action: the retrieved note is passed to the final action, but the matching line is marked with a red cross, so this run's final action violated the constraint. Below: when a multi-step task fails, also check memory, tools and planning; also test whether a new preference overrides the old one at the next action." width="720" height="695" loading="lazy">
</picture>
<figcaption>From this site's CS329Z Lecture 7 guide; the scenario was written for that article.</figcaption>
</figure>

**Second picture: score retrieval and action separately.**

- The matching sentence is "Score retrieval correctness separately from whether the final action respects constraints."
- "Retrieval" is drawn as pulling a note out of a filing drawer, so text and picture use the same action.
- The same article's maintenance section shows a small mismatch in the English version. Its figure has a column labelled "Paste both", while the text says to avoid "inserting both without qualification". Readers can work it out, but using the same verb in both places, either "paste" or "insert", would save them that step. (The Chinese version uses "paste" in both the text and the figure's column heading.)

The two pictures also leave one thing incomplete. Scene illustrations often have to add details the text does not give: what people look like, objects, settings. These details do not come from the course. In the original article, the maintenance figure's caption says "Original example", the first picture above says "This article's example", and the second says neither. Marking all three as invented scenarios would be more consistent.

Adding invented detail has a Taiwanese precedent. Apple Daily's animated news service, Dong Xinwen, reconstructed crime stories in 3D animation. [Chin-Chih Chiang's 2012 analysis](https://doi.org/10.6123/jcrp.2012.007) argues that turning text into animation requires "filling in large amounts of visual and auditory detail", which affects reporters' fact-checking (I read only the abstract; in Chinese). A self-made scene illustration is far smaller in scale, but the logic is the same: readers take every detail in the picture as part of the facts.

## Keep-or-cut checklist

```diagram
title: Keep or cut a hero image or scene illustration
desc: Three questions in order. First: does the picture show what the article is about? No: cut it; if it must stay, show it only at the top and do not keep it on screen. Yes: second question: can a reader point to the sentence it matches? No: redraw it to show that sentence's concept, steps or comparison. Yes: third question: do the picture's metaphors and characters' actions use the same wording as the text? No: change the text or the picture so both use the same verb. Yes: keep it; necessary elements can be drawn with expression and warmth.
caption: The order of judgements summarised in this article, based on the research in the sections above; no study has tested this checklist directly.
---
<svg viewBox="0 0 440 456">
  <path class="dg-line" d="M220 100V132" marker-end="url(#arrow)"/>
  <text class="dg-sub" x="230" y="118" dominant-baseline="central">Yes</text>
  <path class="dg-line" d="M220 220V252" marker-end="url(#arrow)"/>
  <text class="dg-sub" x="230" y="238" dominant-baseline="central">Yes</text>
  <path class="dg-line" d="M220 340V372" marker-end="url(#arrow)"/>
  <text class="dg-sub" x="230" y="358" dominant-baseline="central">Yes</text>
  <rect class="dg-box" x="16" y="16" width="408" height="84" rx="6"/>
  <text class="dg-label" x="220" y="38" text-anchor="middle" dominant-baseline="central">Shows what the article is about?</text>
  <text class="dg-sub" x="220" y="60" text-anchor="middle" dominant-baseline="central">Not a mood, not a mascot</text>
  <text class="dg-sub dg-text--warn" x="220" y="82" text-anchor="middle" dominant-baseline="central">No → cut it; if it must stay, top only</text>
  <rect class="dg-box" x="16" y="136" width="408" height="84" rx="6"/>
  <text class="dg-label" x="220" y="158" text-anchor="middle" dominant-baseline="central">Can readers name its sentence?</text>
  <text class="dg-sub" x="220" y="180" text-anchor="middle" dominant-baseline="central">Only if you can write it down</text>
  <text class="dg-sub dg-text--warn" x="220" y="202" text-anchor="middle" dominant-baseline="central">No → draw that sentence's concept or steps</text>
  <rect class="dg-box" x="16" y="256" width="408" height="84" rx="6"/>
  <text class="dg-label" x="220" y="278" text-anchor="middle" dominant-baseline="central">Same wording as the text?</text>
  <text class="dg-sub" x="220" y="300" text-anchor="middle" dominant-baseline="central">Action in picture = verb in text</text>
  <text class="dg-sub dg-text--warn" x="220" y="322" text-anchor="middle" dominant-baseline="central">No → change text or picture to one verb</text>
  <rect class="dg-box dg-box--accent" x="16" y="376" width="408" height="64" rx="6"/>
  <text class="dg-label" x="220" y="398" text-anchor="middle" dominant-baseline="central">Keep</text>
  <text class="dg-sub" x="220" y="420" text-anchor="middle" dominant-baseline="central">Necessary elements can have warmth</text>
</svg>
```

Two additions beyond the three questions:

- **If there is a human figure**, write down what it does in the picture (speaks, acts, is affected). If the answer is "makes readers feel something", the research does not support that hope.
- **For invented details**, write "illustrative" or "invented example" in the caption, so readers know which parts did not come from the source.

## What you can do tonight

1. Open the hero image of your most recent article and write one sentence next to it: "this picture is about ___". If what you write is the article's conclusion, keep it; if it is "a techy feel" or "AI vibes", redraw it to show one concept or comparison from the article.
2. Pick a scene illustration, find the sentence it corresponds to, circle that sentence's verb, and compare it with the action in the picture. Where they differ, change one side.
3. Find a decoration that stays on screen (a sidebar mascot, a small icon on every section). If it is unrelated to the content, remove it.

## Self-check

A technical article titled "Three reasons RAG gets it wrong: nothing found, wrong passage found, right passage found but not used" has three hero image proposals. Keep or cut each, and how would you change it?

**1.** An AI-generated illustration: a robot sitting in a library leafing through a book, warm tones, nicely composed.

<details>
<summary>Suggested answer</summary>

It fails the first question. The picture contains nothing the article is about (nothing found, wrong passage, not used), only an atmosphere of "AI reading". It may get clicks but does not help understanding. If you want to keep the character, have it do what the article describes: three panels with the robot empty-handed, holding the wrong book, and holding the right book but still answering wrongly.

</details>

**2.** Three panels, "question → retrieved passage → answer", with the passage in the second panel marked red and labelled "wrong passage".

<details>
<summary>Suggested answer</summary>

Keep it. It shows one of the article's three reasons, maps to the "wrong passage" section, and picture and text describe the same action: finding a passage. You could go further: make it three small flows side by side, each showing one way of failing. In the "nothing found" flow the middle panel is empty; in the "wrong passage" flow the passage is marked red; in the "found but not used" flow the passage is right and the answer is still wrong. The hero image then becomes a map of the article.

</details>

**3.** A fishing-net metaphor: a net brings up some fish while others slip through the mesh. The article's text says "search", "ranking" and "top-k" throughout.

<details>
<summary>Suggested answer</summary>

It fails the third question. The picture's actions are "catching" and "slipping through"; the text's verbs are "search" and "rank", so readers must map one vocabulary onto the other. Pick one fix: use the same wording in the text (for example, "chunks that are too large are like a mesh that is too wide: the small fish slip through"), or redraw the picture to show the ranked search results directly.

</details>

## References

- [Sundararajan & Adesope, Keep it Coherent: A Meta-Analysis of the Seductive Details Effect (Educational Psychology Review, 2020)](https://doi.org/10.1007/s10648-020-09522-4)
- [Cheng, Wu, Wang & Wang, Seductive Details, Cognitive Load, and Learning Outcomes: A Multi-level Meta-analysis and MASEM (Educational Psychology Review, 2026; abstract only)](https://link.springer.com/article/10.1007/s10648-025-10099-z)
- [Noetel et al., Multimedia Design for Learning: An Overview of Reviews With Meta-Meta-Analysis (Review of Educational Research, 2021; OSF preprint)](https://osf.io/pynzr)
- [Seductive details hamper learning even when they do not disrupt (Instructional Science, 2023)](https://doi.org/10.1007/s11251-023-09632-w)
- [Plass, Heidig, Hayward, Homer & Um, Emotional design in multimedia learning: Effects of shape and color on affect and learning (Learning and Instruction, 2014)](https://nschwartz.yourweb.csuchico.edu/Multimedia%20Learning%20Effects%20of%20Shape%20and%20Color.pdf)
- [Brom, Stárková & D'Mello, How effective is emotional design? A meta-analysis (Educational Research Review, 2018; author manuscript)](https://artemis.ms.mff.cuni.cz/main/papers/emodesign_manuscript_1rev_180928_FINAL_norev.pdf)
- [Liu & Su, Effectiveness of facial anthropomorphism design for improving multimedia learning outcomes: systematic review and meta-analysis (Smart Learning Environments, 2024)](https://doi.org/10.1186/s40561-024-00332-7)
- [Yang, Yuan & Wang, Who needs illustrations more? The simple view of learning from illustrated texts (Frontiers in Psychology, 2026)](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1971241/full)
- [Lindner et al., Representational and decorative pictures in science and mathematics tests: Do they make a difference? (Learning and Instruction, 2020)](https://www.sciencedirect.com/science/article/pii/S0959475219307054)
- [Harrison, Reinecke & Chang, Infographic Aesthetics: Designing for the First Impression (CHI 2015)](https://valt.cs.tufts.edu/pdf/harrison2015infographic.pdf)
- [Kim et al., Towards Visualization Thumbnail Designs that Entice Reading Data-driven Articles (IEEE TVCG, 2023)](https://arxiv.org/pdf/2305.17051)
- [Ziemkiewicz & Kosara, The Shaping of Information by Visual Metaphors (IEEE InfoVis 2008)](https://media.eagereyes.org/papers/2008/Ziemkiewicz-InfoVis-2008.pdf)
- [Huang, Lee & Nobre, From Reality to Recognition: Evaluating Visualization Analogies for Novice Chart Comprehension (EuroVis 2025 Education Paper)](https://arxiv.org/pdf/2506.03385)
- [Scalingi et al., MetaClimage: A novel database of visual metaphors related to Climate Change, with costs and benefits analysis (2025)](https://arxiv.org/pdf/2507.09225)
- [Boy, Pandey, Emerson, Satterthwaite, Nov & Bertini, Showing People Behind Data: Does Anthropomorphizing Visualizations Elicit More Empathy for Human Rights Data? (CHI 2017)](http://visualizingrights.org/pdf/showing-people-behind-data.pdf)
- [Morais, Jansen, Andrade & Dragicevic, Can Anthropographics Promote Prosociality? A Review and Large-Sample Study (CHI 2021)](https://hal.inria.fr/hal-03132731)
- [Seeing Identity in Data: Can Anthropographics Uncover Racial Homophily in Emotional Responses? (EuroVis 2025 short paper)](https://arxiv.org/pdf/2509.09910)
- [Dhawka, He & Willett, Representing Marginalized Populations: Challenges in Anthropographics (IEEE VIS 2022 VIS4Good Workshop)](https://arxiv.org/pdf/2210.02660)
- [Chin-Chih Chiang, A Mode Transformation Approach to the Effect of Animated News on News Production and Standards: A Pilot Study of News-In-Motion (2012; in Chinese, abstract only)](https://doi.org/10.6123/jcrp.2012.007)
- [Make Agents Remember What Matters: MemGPT, Letta, Mem0, and Generative Agents | Stanford CS329Z Lecture 7](/posts/ai/2026-09-10-stanford-cs329z-lecture-07-memory-en)
- [Should a Teaching Article Explain Why It Matters or Add Fun Facts?](/posts/learning/2026-10-14-utility-interest-seductive-details-en)
- [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en)
- [Drawing Probability as Something You Can Count](/posts/design/2026-12-10-infographic-countable-probability-en)
