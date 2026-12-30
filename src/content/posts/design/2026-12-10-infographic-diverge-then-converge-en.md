---
title: "Diverge, Then Converge: Why Polishing the One Image an AI Gives You Often Fails, and How to Sketch Along Dimensions"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, design, generative-ai, agent-skills]
lang: en
series:
  name: "Infographic Design"
  order: 111
tldr: "When a request is vague, one chart can only stand for one reading of it: in one benchmark, a single chart from a model covered at most about 37% of the valid readings, and the one a model hands you is usually plausible but often not the one you wanted; revising draft after draft then locks you into that first draft. List three dimensions (chart type, metaphor, takeaway), make one clearly different sketch per option, let a person pick one from the lineup, and only then polish and run checks."
description: "What design-process research and AI generation research say about making several drafts before choosing: Dow et al.'s 2010 parallel prototyping experiment and Murphy et al.'s 2022 engineering design follow-up, the nvBench 2.0 test of ambiguous requests, a CHI 2024 experiment where AI images increased fixation, a 2024 study where ChatGPT made different people's ideas more alike, and Luminate's generate-the-dimensions-first approach, turned into a divergence step you can add to a skill."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-diverge-then-converge)

You ask an agent for a key image for an article, and it returns a neat box-and-arrow flowchart. You ask for bigger text, a different accent color, straight arrows. Five rounds later the image is cleaner, but it is still the same box diagram. The problem is usually not too little polishing. It is that there was only ever one starting point.

Design research has tested this. In a 2010 experiment, two groups of novices designed web ads with the same time, the same number of drafts, and the same amount of feedback. The only difference was that one group made several drafts before getting feedback, while the other made one, got feedback, and made the next. [The several-drafts-first group's ads got about 1.7 times as many real clicks, and raters judged their drafts to be more different from one another](https://www.cs.cmu.edu/~spdow/files/PrototypingParallel-TOCHI10.pdf). Research since 2024 adds the AI part: asking a model for one image means it picks one reading for you, and using AI-generated images for inspiration makes people more likely to get stuck on a single idea.

After reading this you can add a divergence step to your own skill or prompt: list the dimensions, make one sketch per option, and polish only after a person has picked one.

This step follows "[Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)": the reader's judgment narrows down which forms are candidates, and divergence means drawing those candidates and comparing them instead of drawing only the first one that comes to mind.

## Revising One Draft at a Time Keeps You Close to the First Draft

[Steven Dow and colleagues' 2010 parallel prototyping experiment](https://www.cs.cmu.edu/~spdow/files/PrototypingParallel-TOCHI10.pdf) had 33 novices design web banner ads for a magazine. Everyone made five prototypes and one final ad, got an expert critique on every prototype, and had the same 10 minutes per prototype. The only difference was the order:

- **Serial group**: make one, read the critique, make the next, for five rounds.
- **Parallel group**: make three and get critiques on all three together; make two more and get critiques again; then make the final ad.

The researchers ran all the final ads as a real campaign. Over the first five days both groups got almost the same number of impressions, and the parallel group's ads got about 1.7 times as many clicks; visitors from those ads also stayed longer on the magazine's site. Magazine editors and advertising professionals, rating without knowing the conditions, also scored the parallel ads higher. Separately, online raters compared each participant's six designs pair by pair, and the parallel group's designs were more different from one another.

The authors state the reason in the first sentence of the abstract:

> Iteration can help people improve ideas. It can also give rise to fixation, continuously refining one option without considering others.

Fixation is the design-research term for what happens once you have a first idea or have seen an example: later ideas keep circling around it. The serial group was always revising the previous draft, and every critique was about that one draft, so the work drifted ever closer to the first version. In interviews, nearly half of the serial group reacted negatively to the critiques, and none of the parallel group did: with three drafts on the table, a critique hits one of them, not "my work."

This is not just a graphic design effect. [Murphy and colleagues ran a similar comparison in an engineering design course in 2022](https://edrl.engr.wisc.edu/wp-content/uploads/sites/142/2022/02/Murphy2022_Article_ComparingParallelAndIterativeP.pdf): first-year students in two groups designed devices to launch a ball at a target in a competition, with the parallel group developing two concepts at the same time. The problem was hard and most devices scored nothing; of the people who did score, three quarters were in the parallel group. The parallel group also ended with higher design confidence and lower anxiety.

The finding most worth remembering from Murphy's study is a different one: participants did not notice these benefits. The authors write that participants clearly believed the iterative approach was more effective, which is the opposite of the results. So "revising step by step feels more solid to me" is not a good criterion. Divergence has to be a fixed step in the process, not something you decide on by feel.

## One Request Usually Has More Than One Right Chart

When you hand the work to an AI, there is an extra layer: your request is often underspecified, and the model has to guess.

[nvBench 2.0](https://arxiv.org/abs/2503.12880) is a 2025 benchmark built to test what charts models produce when the request is vague. The researchers started from unambiguous charts and then rewrote the queries to be ambiguous. The paper's example is "Show the gross trend of comedy and action movies by year": gross could mean worldwide or single-market box office, and trend could be a bar or a line chart. Each query thus maps to several valid charts, about three on average.

The result has two sides. The first is how much gets missed: counting every valid chart for each request, a model that gives only one chart covers at most about 37% of them, even the best model. The second is how often it is wrong: for most models, the one chart it gives is one of the valid charts more than 90% of the time. In other words, the model's chart usually makes sense, but it may not be the one you wanted, and the model will not tell you that two others exist.

This is not just the model being weak: one chart can only represent one reading. When models list their top five candidates, coverage rises clearly, up to about 75% for prompt-only models. When the request is vague, the right move is to lay out the readings and let someone who knows what the article is trying to say choose.

nvBench 2.0 tests database-query charts, not infographics or illustrations. But requests for key images are usually vaguer ("draw a memorable image for this article"), so the number of possible readings only goes up.

## Letting AI Produce Examples First Does Not Necessarily Help You Diverge

If several drafts are better, why not have the AI generate ten at once? Research since 2024 shows it is not that simple.

[Wadinambiarachchi and colleagues' CHI 2024 experiment](https://arxiv.org/abs/2403.11164) asked 60 university students to design an avatar for a chatbot, sketching as many ideas on paper as they could. The design brief included an example avatar to induce fixation. The three groups differed in what they could use for inspiration: nothing, Google Images, or images generated with Midjourney.

The Midjourney group stuck closest to the example: their ideas resembled it most, and they produced fewer ideas, less variety, and less originality. The Google Images group was affected too, but less. The prompts show why: about 44% of the prompts copied words straight from the brief, and many more used the example's features as keywords. One participant described their approach like this:

> I just put down what I wanted it to give me, and I would just kind of copy it and then tweak it a little bit for the designs.

The authors conclude that, at least with how people used these tools at the time, in a time-limited ideation phase it is better to spend the time sketching than seeking inspiration from AI.

Another 2024 study looked at the group level. [Anderson, Shah, and Kreminski](https://arxiv.org/abs/2402.01536) had 36 participants do divergent-thinking tasks, one group with ChatGPT and one with a deck of prompt cards (Oblique Strategies). ChatGPT users individually came up with more, and more detailed, ideas, but when everyone's ideas were compared, they were more alike across people; ChatGPT users also felt less responsible for their ideas. Translated to image-making: if everyone asks AI for images, one person's ten images might all differ, but your ten and someone else's ten will drift toward each other. Why the models themselves converge on the same region is covered in "[Why AI-Made Designs All Look Alike](/posts/design/2026-12-10-infographic-ai-design-sameness-en)".

The model's own images also look alike. [A 2025 study of generative AI fixation by Chen and colleagues](https://arxiv.org/abs/2502.05870) compared chairs generated by Midjourney with award-winning chairs from a design competition, and the generated set was more concentrated in shape, color, and texture. It is a small study and the comparison set is award winners, so treat it only as a direction.

Taken together: for multiple drafts to help, the differences have to be arranged on purpose; you cannot count on the model to give you different things at random. And the person should decide what question the image must answer before seeing any AI images.

## Drafts Should Differ by Dimension, Not by Detail

The most common failure of "give me four versions" is four copies of the same box diagram in different colors. That is a variant of polishing, not divergence.

[Luminate](https://arxiv.org/abs/2310.12953) (CHI 2024) proposes one approach: first have the model list the task's "dimensions" (for a poem about the ocean, dimensions might be mood and tone), then generate one version for each option under each dimension, and finally lay them out on a canvas by dimension for comparison. The authors argue that ordinary chat interfaces end up "guiding users towards rapid convergence on a limited set of ideas." All but one of the professional writers who tried it agreed they would use it for exploring ideas. It is a usability study of a system without a standard-interface control group, so it shows the approach is workable, not that it is better.

For infographics, I start with these three dimensions; they cover most key images:

| Dimension | Possible values | What it decides |
|---|---|---|
| Chart type | Line, stacked bar, before/after, table | Which judgment the reader uses to read it (see "[Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)") |
| Metaphor | None, an everyday object, a person doing something | The picture the reader remembers later |
| Takeaway | How big the problem is, where it comes from, whether the fix works | The sentence the reader leaves with |

Each sketch should clearly differ from the others on at least one dimension; changing two at once is fine (sketch B below does). Four drafts with different colors and fonts are not divergence; a line chart, a stacked bar, a metaphor illustration, and a before/after comparison are four different answers being compared.

## Example: One Request, Four Sketches

Request: "Draw a key image for an article about how each turn of an agent conversation gets more expensive as the conversation grows." The request does not say what the reader should take away, so there are at least three readings. The four sketches below are illustrations, not measured numbers:

| Sketch | Choice on the dimensions | What the reader remembers | Risk |
|---|---|---|---|
| A Line | Chart type: tokens sent to the model each turn, one rising line | Cost keeps going up | Says "up" without saying why |
| B Stacked bar | Chart type + takeaway on the cause: each turn's bar split into "what was said this turn" and "old conversation re-sent" | What grows is the old content re-sent every turn | Reader has to read the two colors apart |
| C Metaphor | Metaphor: a mail carrier who, on every trip, carries all the previous letters again | An ever-heavier mailbag | Memorable, but no numbers to check |
| D Before/after | Takeaway on the fix: two lines, before and after compacting the conversation | Compaction works | Topic shifts from "why it costs" to "how to save" |

With the four side by side, which one to pick depends on what the article wants readers to take away. If the argument is "the cost is in re-sending," pick B; if readers should remember "compact your context," pick D; for a social media cover, consider C. Only someone who knows the article's conclusion can make that call; the model cannot read it from the request.

If you ask for only one, the model will most likely give you A: the safest, most plausible, and hardest to remember.

## Adding a Divergence Step to a Skill

Written into an agent's skill or prompt, the approach looks roughly like this:

```text
## Key image: diverge, then converge

1. Write one sentence: what question should the reader be able to answer after seeing this image?
   If you cannot write it, stop and ask the user.
2. List three dimensions (chart type, metaphor, takeaway) with 2-3 values each.
3. Pick the 4 values most likely to answer the question in step 1 and make one sketch each.
   Each sketch must clearly differ from the others on at least one dimension; changing only colors or fonts does not count. Sketches need only
   the composition and main labels, no fine detail.
4. Put the sketches side by side, each with one line on "what the reader remembers" and
   one line on its risk, and hand them to the user to choose. Do not choose for the user.
5. Only after the user picks one (or says which two to merge) start polishing,
   and only after polishing run checks such as text overflow, contrast, and number matching.
```

A few details of the wording, each tied to the research above:

- **Keep sketches cheap.** Dow's experiment gave 10 minutes per draft. If a sketch is half-polished before comparison, people will not want to throw it away.
- **Give critique on all of them together.** The parallel group got critiques after seeing three drafts at once. When the user sees four side by side, they judge direction; shown one at a time, they judge details.
- **Write the question before looking at images.** Wadinambiarachchi's participants started copying as soon as they saw AI images. Step 1 asks the user (or you) to write down the reader's question before seeing any sketch, so the choice has a criterion.
- **Run checks after the pick.** Running contrast and overflow checks on a sketch that has not been chosen is polishing an image that may be thrown away.

## When Not to Diverge

- **The reader's judgment already dictates the form.** If readers need to look up the number in their own row, the answer is a table; four different charts just waste time.
- **You are reusing a fixed template.** For weekly reports or dashboards that look the same every issue, the template is what should stay fixed; diverge when designing the template the first time.
- **Nobody is there to choose.** If no one is watching the process (scheduled tasks, background agents), replace the divergence step with explicit selection rules, or leave the sketches for a person to choose later; do not let the agent pick one on its own and polish it.

Also know the limits of this evidence: Dow's experiment was novices making ads, Murphy's was first-year students building physical devices, Wadinambiarachchi's was students sketching avatars, and nvBench 2.0 covers database-query charts. No study yet directly compares "AI produces one infographic" with "AI produces several along dimensions for a person to choose" in terms of reader understanding. The evidence points the same way across different tasks; that is an inference, not a settled result.

## Things You Can Do Tonight

1. Open the last image you asked an AI to make and write down the request you gave. Count how many readings it could have had. If more than one, ask which one the AI picked and whether it was the one you wanted.
2. Using the same request, ask the AI to first list the three dimensions (chart type, metaphor, takeaway) and their values, then pick at most 4 values and make one sketch each. Do not just say "give me four," or you will likely get the same image in four colors.
3. Print the sketches or put them side by side on screen, and ask someone who was not involved to look at each one for 10 seconds and say what they remember from each. Pick the one whose answer comes closest to the sentence you wanted.

## Self-Check

1. You ask an agent for "four different versions," and it returns four box-and-arrow flowcharts in blue, green, orange, and gray. Is that divergence?
2. You want to "inspire" a designer colleague by sending ten AI-generated images before a meeting. What could go wrong?
3. Readers need to find where their company ranks among 30 competitors. Do you need four sketches first?

<details>
<summary>Answers</summary>

1. No. The four differ only in color; chart type, metaphor, and takeaway are the same, so they are four polishes of one image. Ask it to list dimensions first, with each sketch clearly different on at least one dimension.
2. Your colleague may simply pick one of the ten and tweak it, ending up with fewer ideas than without the images, and ideas closer to those ten. Ask them to write down the question the image must answer and sketch a few directions of their own first, then bring in the AI images for comparison.
3. No. Looking up a rank already dictates the form: a sorted table or bar chart with their own company's row highlighted. Save divergence for when the form is still open.

</details>

If you are not yet sure whether an image needs to be clicked, remembered, or understood, start with "[Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en)". For polishing after the pick, continue with "[Make the Point Pop Out](/posts/design/2026-12-10-infographic-focus-over-declutter-en)".

## References

- [Dow et al., Parallel Prototyping Leads to Better Design Results, More Divergence, and Increased Self-Efficacy (ACM TOCHI, 2010)](https://www.cs.cmu.edu/~spdow/files/PrototypingParallel-TOCHI10.pdf)
- [Murphy, Floresca, Fu & Linsey, Comparing Parallel and Iterative Prototyping Strategies during Engineering Design (Research in Engineering Design, 2022)](https://edrl.engr.wisc.edu/wp-content/uploads/sites/142/2022/02/Murphy2022_Article_ComparingParallelAndIterativeP.pdf)
- [Luo et al., nvBench 2.0: Resolving Ambiguity in Text-to-Visualization through Stepwise Reasoning (2025)](https://arxiv.org/abs/2503.12880)
- [Wadinambiarachchi et al., The Effects of Generative AI on Design Fixation and Divergent Thinking (CHI 2024)](https://arxiv.org/abs/2403.11164)
- [Anderson, Shah & Kreminski, Homogenization Effects of Large Language Models on Human Creative Ideation (Creativity & Cognition 2024)](https://arxiv.org/abs/2402.01536)
- [Chen et al., Understanding Design Fixation in Generative AI (2025)](https://arxiv.org/abs/2502.05870)
- [Suh et al., Luminate: Structured Generation and Exploration of Design Space with Large Language Models for Human-AI Co-Creation (CHI 2024)](https://arxiv.org/abs/2310.12953)
- [Write Down the Reader's Judgment Before Choosing a Form: Charts or Tables for Reading Values, Ranking, Trends and Outliers](/posts/design/2026-12-10-infographic-task-before-form-en)
- [Make the Point Pop Out: Focus Beats Decluttering, with One Point, One Accent Color, Everything Else Gray](/posts/design/2026-12-10-infographic-focus-over-declutter-en)
- [Clicked, Remembered, Understood Are Three Different Goals: What Engagement, Recall, Comprehension Tests and Behaviour Each Measure](/posts/design/2026-12-10-infographic-click-remember-understand-en)
