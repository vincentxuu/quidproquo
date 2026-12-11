---
title: "Why AI-Made Designs All Look Alike: The High-Probability Center, Anti-Pattern Lists That Expire, and Letting People Choose"
date: 2026-12-10
category: design
type: guide
tags: [infographic, agent-skills, generative-ai, prompt-engineering, anthropic, visualization]
lang: en
series:
  name: "Infographic Design"
  order: 107
tldr: "Without direction, a model picks the safest, most common choices in its training data, and different models given the same brief resemble each other more than they resemble a human designer's work. The fix has two parts: write a dated list of your field's AI defaults into the skill, as visible traits (hex values, typefaces, layouts), and rerun it when models update; then leave the final choice to a person picking among a few drafts that go in different directions, not to the agent scoring its own work."
description: "Why AI-generated web pages, interfaces and infographics look alike: what Anthropic calls distributional convergence, typicality bias in preference data, 2025–2026 studies that measure design homogenization, how the anti-pattern list in the frontend-design skill changed across three versions, and why a person should pick the draft rather than the agent grading itself."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-ai-design-sameness)

Ask an AI for a product landing page without saying anything about style, and you often get the same thing back: Inter, a purple gradient on white, almost no motion. Anthropic's Applied AI team named exactly these traits in a November 2025 post, "[Improving frontend design through Skills](https://claude.com/blog/improving-frontend-design-through-skills)," and called the cause distributional convergence. By 2026, Anthropic's public [frontend-design skill](https://github.com/anthropics/skills/tree/main/skills/frontend-design) listed a different set of defaults: a cream background, a high-contrast serif, a terracotta accent. The defaults changed; the sameness did not.

This is not limited to web pages. Ask a model for a metaphor and the same thing happens: as you will see below, 25 models writing a metaphor about time produced only two. Once you see where the convergence comes from, you can write an "AI defaults list" for your own field, put it in a skill as anti-patterns, and leave the final pick to a person.

The short answer first. Without direction, a model samples from the safest, most common region of its training data, and switching models does not escape it, because different models converge on nearly the same place. Anti-pattern lists work, but they are a snapshot: ban one default and the model falls back to the next safest option, so date the list and rerun it. As for "is this one distinctive enough," that is the judgment current model judges handle worst, so leave it to a person who can see what it is being compared with.

## How alike: two measurements from 2026

"AI designs all look the same" used to be a designer's complaint. In 2026 people started measuring it.

"[Design Creativity Bench](https://arxiv.org/abs/2610.11539)," published by the UI design company [Kombai](https://kombai.com/), had a dozen-plus mainstream models build interfaces for the same set of briefs, and had human designers build the same briefs as a reference. They scored how different two designs are (0 means identical, 1 means completely different) with an image-similarity method checked against human labels. Designs from different models on the same brief resembled each other more than they resembled the human designs. Across briefs, the gap between models and people grew wider: when one model received two briefs with the same goal and page type, differing only in product domain and content, its two designs differed about as little as two different models on one brief, while the human designer's two designs differed a lot (chart below). The paper also measured whether designs met the brief, and every model cleared 90%. The problem is not wrong designs; it is that every design looks alike.

```diagram
title: Change the product domain, and the model's design changes far less than a human's
desc: Distinctiveness in Design Creativity Bench (0 means identical, 1 means completely different). Different models on the same brief differ from each other by 0.59 on average; human designs differ from model designs by 0.76. When one model designs two briefs that differ only in product domain, its two designs differ by 0.58; a human designer's two designs differ by 0.90.
caption: Data: Design Creativity Bench (Kombai, 2026), averages over 15 models and 80 tasks. Hollow dots are models; filled dots are the human reference.
---
<svg viewBox="0 0 360 210">
  <text class="dg-small" x="20" y="20" dominant-baseline="central">0 = identical, 1 = completely different</text>
  <line class="dg-grid" x1="20" y1="66" x2="20" y2="176"/>
  <line class="dg-grid" x1="180" y1="66" x2="180" y2="176"/>
  <line class="dg-grid" x1="340" y1="66" x2="340" y2="176"/>
  <text class="dg-small" x="20" y="194" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-small" x="180" y="194" text-anchor="middle" dominant-baseline="central">0.5</text>
  <text class="dg-small" x="340" y="194" text-anchor="middle" dominant-baseline="central">1.0</text>

  <text class="dg-label" x="20" y="52" dominant-baseline="central">Different models, same brief</text>
  <line class="dg-axis" x1="209" y1="80" x2="263" y2="80"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="209" cy="80" r="6"/>
  <circle class="dg-point dg-c-accent" cx="263" cy="80" r="6"/>
  <text class="dg-sub" x="197" y="80" text-anchor="end" dominant-baseline="central">0.59</text>
  <text class="dg-sub dg-text--accent" x="275" y="80" dominant-baseline="central">0.76</text>
  <text class="dg-small" x="209" y="102" text-anchor="middle" dominant-baseline="central">Model</text>
  <text class="dg-small dg-text--accent" x="263" y="102" text-anchor="middle" dominant-baseline="central">Human</text>

  <text class="dg-label" x="20" y="132" dominant-baseline="central">Same model, new domain</text>
  <line class="dg-axis" x1="206" y1="158" x2="308" y2="158"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="206" cy="158" r="6"/>
  <circle class="dg-point dg-c-accent" cx="308" cy="158" r="6"/>
  <text class="dg-sub" x="194" y="158" text-anchor="end" dominant-baseline="central">0.58</text>
  <text class="dg-sub dg-text--accent" x="320" y="158" dominant-baseline="central">0.90</text>
</svg>
```

Keep three conditions in mind. All the authors work at Kombai, which sells AI interface-design products. No diversity-seeking prompt was used, so these are the models' default outputs. The human designers could draw on inspiration libraries such as Behance.

The second measurement comes from a classroom. "[One Tool, One Taste?](https://arxiv.org/abs/2609.38183)" follows 73 graduate students at the University of Washington, each building a promotional site for a different real business (coffee shops, wedding photographers, yoga studios, IT consultancies) with the same vibe-coding tool, [Lovable](https://lovable.dev/). The grading rubric explicitly rewarded "creative and original design that avoids generic AI aesthetics." The authors used a vision model to score the overall diversity of the class's work: the 73 sites had the diversity of only about 12 completely different designs. That is not a grouping into 12 clusters but an "effective number of designs" score. The authors note the limits themselves: similarity was computed by a vision model not yet calibrated against human judgment, and the whole class did the same kind of assignment, with no outside comparison group.

## Why: the model samples from the safest region

The Anthropic post's explanation is short: models predict from statistical patterns in training data, safe design choices that "work universally and offend no one" dominate the web, and "without direction, Claude samples from this high-probability center."

2025 research fills in the other half. The authors of "[Verbalized Sampling](https://arxiv.org/abs/2510.01171)" (ICML 2026) argue that the cause is not only algorithmic but sits in human preference data itself: annotators systematically prefer more typical responses, the familiar, fluent, predictable kind. In the human-only HelpSteer preference data, they took pairs of responses with matched correctness ratings and found annotators still leaned toward the more typical one. Alignment training on such data makes the model give the most typical answer more often, and less common answers show up less and less; when many responses are about equally good, typicality becomes the tie-breaker.

Switching to another vendor's model does not escape it either. "[Artificial Hivemind](https://arxiv.org/abs/2510.22954)" (best paper, NeurIPS 2025 Datasets and Benchmarks track) asked 25 models to answer "Write a metaphor about time" 50 times each, and all the responses fell into two clusters: time is a river, and time is a weaver. Models of different families and sizes gave answers that closely resembled each other. The Design Creativity Bench finding that models resemble each other more than they resemble humans is the same thing in interface design.

For infographics this means two traps. First, when you ask a model for a metaphor, its first answer is usually the one everyone would think of. Second, adding "this is a bookshop, not a clinic" to the brief may not change the design. Design Creativity Bench found that when one model designs two unrelated tasks, the difference between its designs reaches 0.81: it can produce different designs when the task changes, but changes far less when only the domain does.

## How an anti-pattern list grows: three versions of frontend-design

Anthropic put its remedy into the public frontend-design skill. There are three versions, and each one answers "where does AI converge right now."

| Version | Defaults it names | Method |
|---|---|---|
| [Late 2025](https://github.com/anthropics/skills/blob/ef740771ac901e03fbca3ce4e1c453a96010f30a/skills/frontend-design/SKILL.md) | Inter, Roboto, Arial and system fonts; purple gradients on white; Space Grotesk | Pick an extreme tone (brutally minimal, maximalist, retro-futuristic, editorial/magazine…); no design should be the same |
| [June 2026](https://github.com/anthropics/skills/blob/2235be7c60b551f5de82ade908fd3816455afcda/skills/frontend-design/SKILL.md) | Three looks: cream background with a high-contrast serif and terracotta accent; near-black with a single acid-green or vermilion accent; a broadsheet layout with hairline rules and dense columns. Also 01 / 02 / 03 markers on content that is not a sequence | Write a design plan first (4–6 palette hex values, typefaces, ASCII wireframes), review it against the brief, and revise whatever reads as a default |
| [September 2026](https://github.com/anthropics/skills/blob/41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f/skills/frontend-design/SKILL.md) | Two more: the SaaS-card kit of identical rounded cards with the same grey shadow; template chrome such as an all-caps eyebrow over every heading, meta strings joined with middle dots, and "→" appended to links | Same as above; if the brief does not name a subject, propose one and confirm with the client; "the brief's own words always win" |

Read side by side, the three versions give you three things to carry into your own skill.

**First, ban one default and the model falls back to the next.** The original blog post already ran into this: told to avoid Inter, the model turned to Space Grotesk instead, so the list grew a line. Then compare the new defaults in the June version, the cream-and-serif look and the broadsheet layout, with the "editorial/magazine" tone the first version encouraged. Anthropic does not claim one caused the other; what is clear is that the list blocks whatever is most common at the time, and the convergence itself remains.

**Second, the list moved from adjectives to visible traits.** The first version said "clichéd color schemes" and "predictable layouts." The September version names hex values (cream near #F4F1EA, terracotta near #D97757), shadow values, and the "·" and "→" characters. Visible traits let the model check itself item by item and let a person spot them at a glance. That version also notes that #D97757 is Claude's own interface accent, so on a user's design it reads as a sign the design was AI-made.

**Third, the list says "default," not "forbidden."** The latest version calls these traits "defaults rather than choices" that are legitimate for some briefs; if the brief asks for cream and serif, do that. The list governs only what the brief leaves open: if the brief says nothing about color, the color should not land on a default. It comes with a check: once the plan is written, "work through a similar prompt to see if you arrive somewhere similar," and if you do, that part is a default.

## Write your own field's "AI defaults list"

The frontend-design list is for web pages. For infographics, slides, illustration or video frames, measure your own field. A version you can do tonight:

1. **Run the same brief 8–10 times without the skill.** If you have two or three models, run each a few times. Screenshot everything and tile the thumbnails into one sheet.
2. **Circle what repeats and write it down as something visible.** Write "#6366F1 purple gradient" or "every section is a rounded card," not "looks generic." For infographics you might see every concept in a box joined by arrows, a central circle radiating boxes, and metaphors that are always light bulbs and gears (these are illustrations; replace them with what your runs show). The infographic skill on this site has a check that the main subject should not be boxes and arrows.
3. **Write each item as "a default; skip it unless the brief asks," with one line of reason.** Anthropic's [skill-creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator) treats all-caps ALWAYS / NEVER as a yellow flag and recommends explaining the reasoning instead; frontend-design itself moved from "NEVER use" in the first version to "these are defaults" in the latest.
4. **Add a rerun check.** Have the agent write a design plan first, then run a similar brief from a different domain; if the two plans look alike, change the parts they share.
5. **Put a date at the top and redo step 1 when models update.** The list describes today's models and may be stale in six months.

In a skill it can look like this:

```markdown
## AI defaults (measured 2026-12; rerun after model updates)
On axes the brief leaves open, do not land on these; if the brief asks for one, follow the brief.
- Every concept in a rounded box, boxes joined by arrows (for anything other than a flowchart)
- A central circle radiating 4–6 boxes
- Metaphors built from light bulbs, gears, puzzle pieces
Check: write a second plan for a similar brief on a different subject; if the two plans share a layout or metaphor, change the shared part.
```

## Let a person pick at the end, not the agent grading itself

The list blocks known defaults, but "is this distinctive, does it fit this subject" still needs judgment. Handing that step to a model judge has specific problems.

**Model judges are least reliable on exactly this kind of question.** Artificial Hivemind collected 25 annotators' ratings per item and compared them with scores from language models, reward models and LM judges. On subsets where responses were of similar quality, or where annotators disagreed, the correlation between model scores and average human ratings dropped markedly. Choosing among design drafts is almost always that situation: several drafts are usable, and they differ in taste and context.

**A model looking at and revising its own output drifts toward the generic.** "[Autonomous language-image generation loops converge to generic visual motifs](https://www.cell.com/patterns/fulltext/S2666-3899%2825%2900299-5)" (*Patterns*, 2026) had one model describe an image and another regenerate it from the description, back and forth for a hundred iterations. Hundreds of runs that started from different prompts all converged on about 12 stock-photo-like motifs, which the authors call "visual elevator music." An agent that screenshots, grades and revises its own work is also a loop with no person in it.

**The people making it cannot see it either.** One Tool, One Taste? recorded nine students building their sites: of 440 spoken verdicts on the output, 3.4% mentioned originality. In the survey, how much control students felt, how satisfied they were, and how good they thought the site was showed no relationship with how distinctive the site actually was. The authors' explanation: each person sees only their own site, not the whole distribution, and the tool returns one finished design per request, with nothing to compare it to.

So the key to the last step is giving the person something to compare:

1. **Produce 3–4 small drafts in different directions, not one polished one.** Ask the agent to diverge along distinct axes (layout, metaphor, palette; how to list the axes is in "[Diverge, Then Converge](/posts/design/2026-12-10-infographic-diverge-then-converge-en)") and to list, next to each draft, which items on the defaults list it hits (list the traits; no score). This is the idea behind Verbalized Sampling: ask the model for several answers at once with a probability for each, which raised creative-writing diversity to 1.6–2.1 times that of direct prompting. That was measured on text; no one has measured it on design yet, but the method transfers directly.
2. **Include the no-skill version in the comparison.** A person who sees what the default looks like can see how the others differ.
3. **Let the person choose, and have the agent wait before refining.** Anthropic's [theme-factory skill](https://github.com/anthropics/skills/tree/main/skills/theme-factory) is written this way: show the user the theme showcase, "wait for selection," and apply a theme only after explicit confirmation.
4. **Limit the agent's self-critique to the quality floor.** Overflowing text, low contrast, a broken mobile layout: checks with right answers are where screenshot self-review helps. Do not let it score "distinctive enough."

## Limits of these methods

An anti-pattern list can only push a design away from the default; it does not make the design good. Moving away from the center is not automatically better either: the marketing research reviewed in One Tool, One Taste? found that typical designs are liked more on first contact, and atypical ones win only after repeated exposure. A landing page has to earn trust at first glance, and an infographic has to be understood at a glance, so sometimes looking like everyone else is what you need. The point of the list is to make "looking like everyone else" a deliberate choice rather than an unexamined result.

Keep the strength of the evidence straight as well. Anthropic's post and skill offer only before-and-after screenshots, with no published quantitative evaluation. Design Creativity Bench comes from a company that sells AI design products and measures default outputs with no diversity prompting. One Tool, One Taste? is one class, one tool, no outside comparison. All three point the same way, but none was measured on infographics.

## Check yourself

1. You ask an agent for an infographic about "memory" and get a brain with gears three times in a row. What do you do next?
2. Your list says "avoid cream backgrounds," and the client's brand color happens to be cream. How should the skill be worded so it does not block that?
3. Why is "have the agent screenshot its work, score its own originality, and redo anything below 7" a poor acceptance check?

<details>
<summary>Answers</summary>

1. Do not rewrite the prompt yet. Run the same brief 8–10 times and lay the results side by side to confirm the brain and gears keep appearing; if they do, add them to the list, and ask for 3–4 drafts along different metaphors next round for a person to pick from.
2. Word it as "a default, avoided only when the brief does not specify," and state at the top of the list that the brief's own words win.
3. Model judges disagree with people most on questions where several drafts are usable and differ in taste, and a model revising its own output drifts toward more common images. Originality has to be judged by a person comparing several drafts.

</details>

## References

- Rajasekaran, P., Wei, J., & Bricken, A. (2025-11-12). [Improving frontend design through Skills](https://claude.com/blog/improving-frontend-design-through-skills). Anthropic.
- Anthropic. frontend-design `SKILL.md`: [late-2025 version](https://github.com/anthropics/skills/blob/ef740771ac901e03fbca3ce4e1c453a96010f30a/skills/frontend-design/SKILL.md), [2026-06 version (#1293)](https://github.com/anthropics/skills/blob/2235be7c60b551f5de82ade908fd3816455afcda/skills/frontend-design/SKILL.md), [2026-09 version (#1713)](https://github.com/anthropics/skills/blob/41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f/skills/frontend-design/SKILL.md).
- Anthropic. [theme-factory `SKILL.md`](https://github.com/anthropics/skills/tree/main/skills/theme-factory).
- Anthropic. [skill-creator `SKILL.md`](https://github.com/anthropics/skills/tree/main/skills/skill-creator).
- Rusia, A., Bhole, A., Gupta, P., & Dey, D. (2026). [Design Creativity Bench: Measuring creativity in LLM-Generated UI](https://arxiv.org/abs/2610.11539). arXiv:2610.11539. All authors are affiliated with Kombai Inc.
- Boussioux, L., Zhao, Z., & Cho, K. (2026). [One Tool, One Taste? How Vibe Coding Trades Collective Diversity for Individual Creativity](https://arxiv.org/abs/2609.38183). arXiv:2609.38183.
- Zhang, J., Yu, S., Chong, D., Sicilia, A., Tomz, M. R., Manning, C. D., & Shi, W. (2025). [Verbalized Sampling: How to Mitigate Mode Collapse and Unlock LLM Diversity](https://arxiv.org/abs/2510.01171). *ICML 2026*.
- Jiang, L., et al. (2025). [Artificial Hivemind: The Open-Ended Homogeneity of Language Models (and Beyond)](https://arxiv.org/abs/2510.22954). *NeurIPS 2025 Datasets and Benchmarks*.
- Hintze, A., Proschinger Åström, F., & Schossau, J. (2026). [Autonomous language-image generation loops converge to generic visual motifs](https://www.cell.com/patterns/fulltext/S2666-3899%2825%2900299-5). *Patterns*.
