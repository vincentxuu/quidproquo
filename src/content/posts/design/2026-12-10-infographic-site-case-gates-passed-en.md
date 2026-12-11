---
title: "Every Gate Passed, the Drawing Still Lost: Gates, Drawing Medium and References in Four Blind Rounds of This Site's Infographic Skill"
date: 2026-12-10
category: design
type: project
tags: [agent-skills, infographic, visualization, evaluation, ai-agent]
lang: en
series:
  name: "Infographic Design"
  order: 112
tldr: "A gate that only checked whether fields were filled in lost a blind pick to the version with no gate. Gates that checked judgment (do the references map onto the content, does every visual dimension have data, does a cold reader get it) won, but the output was still a box diagram. Things improved clearly only after switching to illustration, one sketch per reference, and letting a person choose. Four variables changed at once and each round had one judge and one image per group, so nobody yet knows which change mattered. When testing your own skill, set a baseline, change one variable at a time, and pick blind."
description: "The four blind rounds this site ran on its infographic-design skill on 2026-12-08: what changed each round, how it was tested, results and time taken, the limits of the test, and counter-evidence from SkillsBench and Vercel, plus a checklist for writing design skills."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-site-case-gates-passed)

On December 7, 2026, this site wrote an agent skill for its article explainer videos, called [infographic-design](https://github.com/vincentxuu/quidproquo/tree/main/.agents/skills/infographic-design). The reason is in [the commit](https://github.com/vincentxuu/quidproquo/commit/e42b2bcbf): the video frames looked like slides with "text packed into rounded boxes" and were judged ugly and unprofessional. The skill set out five core rules, a seven-step process and a catalog of works, so the agent would ask "what question does this image answer, and what metaphor fits" before drawing.

The next day it was used to redraw the figures for the [CS329Z Lecture 7 memory guide](/posts/ai/2026-09-10-stanford-cs329z-lecture-07-memory-en), and the result was still grey boxes and grey text. The idea at the time was to add a "gate": before handing in a figure, the agent had to fill in its reference works and the moves it would borrow. Rather than argue about whether a gate would help, the decision was to just try it. Four blind rounds ran that evening, and the first one was a surprise: the figure that passed every gate lost.

This is for AI engineers who want agents to draw or review images. If agent skills are new to you, start with [An Agent Skill Is a Folder — the Hard Part Is Two Lines of Description | Stanford CS146S Week 3](/posts/ai/2026-08-16-cs146s-agent-skills-en). You will learn what each round changed, how it came out, and which conclusions this test cannot support. You will also be able to design your own skill experiment along the lines of "baseline first, one variable at a time, blind pick".

## How it was tested

Every round drew a figure for the same article. Each round had two agent groups that started together and handed in one image each. The two images were combined into one `blind.png`, and which side was which was recorded only in a separate file, `blind_key.txt`; in round two the order was swapped. One person judged, picking one image without knowing which group made it. The last line of each group's notes recorded the seconds from start to hand-in.

| Round | Section of the article | How the groups differed | Blind pick | Time (s) |
|---|---|---|---|---|
| 1 | Memory types and where they are stored | One group had no gate; the other had to fill in `plan.json` (question, reference images, what rows and columns mean, moves to borrow) | No-gate group won | no gate 168 / gate 134 |
| 2 | MemGPT's tiered memory | One group had no gate; the other passed four gates that checked judgment | Gated group won | no gate 240 / gate 367 |
| 3 | Maintaining memory after a preference changes | Both had gates; one added two more (the conclusion must be visible without reading, the main subject must not be a box) | The group with two extra gates won | 191 / 309 |
| 4 | Same as round 3 | Switched to illustration; one sketch per reference for 4 references, laid out for a person to choose | "Much better", no control group | not recorded |

## Round 1: the gate that checked "is it filled in" lost

The gated group filled in `plan.json` as required: the question the image answers, paths to two reference images, what the columns and rows stand for, and three moves to borrow from the references. Every field had content, so every gate passed.

The reason it lost shows up in the two groups' notes. Following the skill's existing last step, the no-gate group opened a separate subagent that saw only the image and said what it took away; the annotation turned out to be unclear, so the group rewrote one line before handing in. The gated group's notes end by saying the cold read, the check where a subagent sees only the image and states its points, had not been done yet. It looks as if filling in the form used up the attention, and the check that would actually have changed the figure was skipped. The gated group also finished faster, taking a fifth less time.

[Anthropic's skill authoring guide](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) does recommend "create a plan file, validate it with a script, then execute", but its example is updating 50 PDF form fields, where each answer can be checked field by field. Design judgment has no answer key like that. A filled-in field means the agent wrote something, not that it thought.

## Rounds 2 and 3: checking judgment won, but it was still a box diagram

Round two replaced the gate entirely. Each gate now required a visible judgment:

- **References must map onto the content**: write an object table that matches each main object in the reference image to something in this section. If more than half do not match, change references; borrowing only a layout skeleton like "two layers" is not enough; match concrete objects.
- **Every dimension needs data**: say what each position, color and size on the image stands for, with the article sentence and line number. Anything that cannot be cited cannot be drawn.
- **Pass a cold read**: a subagent sees only the screenshot and states the main points. If it gets them wrong, redraw, up to three times, and record its exact words in the plan file.
- **Say what was borrowed**: list the reference elements that actually appear in the finished figure.

This time the gated group won. The no-gate group also did a cold read this round, following the skill, so the difference between the groups was mainly the object table and the data citations. The cold reads did change figures. In round three, one group's first cold read missed the point that "pasting both into the prompt is wrong"; after "counter-example / recommended" labels were added, the second cold read got all three points. Round three added two more gates: the title's conclusion must be visible without reading any words, and the main subject must be a real object or scene, not boxes and arrows. The group with the two extra gates won again. This gate is separate from the cold read: a cold read may read the words on the figure, so adding labels helped; the new gate rules out any words, so labels cannot help.

But all three rounds produced box diagrams. The round-three gate itself said the figure still had to be drawn within the limits of the site's `diagram` components, which allow no hand-written color codes (only the component's predefined colors), no images and no free curves. The technical-diagram references in the catalog were box diagrams too. The losing group wrote in its self-review that "the layout is still three columns of boxes, visually leaning toward boxes and arrows." [The commit that closed the evening](https://github.com/vincentxuu/quidproquo/commit/e44a1199b) summed it up: the drawing medium was the blocker, and the references could only lend a layout skeleton.

More gates also took more time: in rounds two and three, the group with more gates took 53% and 62% longer. So "spending more time" may itself be part of why it won.

## Round 4: new medium, new references, divergence, a person chooses

Round four added no gates. It changed four things at once:

1. **Medium**: standalone SVG illustrations with no limits on color, curves or rounded corners, plus CC0 hand-drawn icons and people.
2. **References**: four works from design studios and newsrooms with very different techniques, for example Nigel Holmes's illustration that turns a belly into a container, and the explainer for Yahoo Japan's heavy-rain risk levels (キキクル).
3. **Divergence**: one sketch per reference, 5 to 8 minutes each, one version only, with the brief stating that the goal was "you can tell at a glance which work it learned from".
4. **A person chooses**: the four sketches were laid out side by side for a person to pick, instead of the agent judging itself.

The verdict was "much better." Each sketch's notes honestly named its biggest weakness. The risk-level sketch: "black and red don't really have a severity order." The belly sketch: "the water is just decoration." The leaf sketch's line count had "no basis in the data," and the alarm-clock sketch "only uses the metaphor as a container, not as a mechanism": the clock was just a frame, and how a clock works was not used to explain anything. In other words, two gates learned in earlier rounds, a visible conclusion and data for every dimension, could not yet be met at the sketch stage. So the skill changed its process to "diverge first, then refine", moving those two gates to the refinement stage after the user picks a direction. The research behind the divergence step, and how to do it, is in "[Diverge, Then Converge](/posts/design/2026-12-10-infographic-diverge-then-converge-en)".

The next day went one step further: the references switched to inside pages of [RE:LAB](/posts/design/2026-12-10-infographic-relab-en) projects (the old catalog had been judged "all ugly"), and Codex, OpenAI's coding agent, was brought in for two rounds of cross-review. The resulting three-column illustration was rated "excellent" and [now sits in the maintenance section of the L07 article](/posts/ai/2026-09-10-stanford-cs329z-lecture-07-memory-en). This step, too, changed several things at once.

## What this test cannot support

It can only point in a direction: a gate that checks "is it filled in" did not help; gates that check judgment did better; switching the medium and adding divergence plus human choice moved the output up a level. There is more it cannot say:

- **One judge, one image per round**: each group drew once. Run the same setup again and the result could flip. There was only one judge.
- **Different sections**: the first three rounds each used a different section of the article, with no attempt to match difficulty. Within a round both groups drew the same section, so that comparison is unaffected; but the shift from losing in round one to winning in the next two may partly come from the change of section.
- **No control in round 4**: "much better" compares against the first three rounds' output, not against a no-gate version on the same section.
- **Four variables changed together**: medium, reference source, divergence and human choice. Which mattered most has not been separated, and the skill itself says so. My guess is the medium, since the round-three gate, the losing group's plan file and the closing commit all point at its limits, but that is a guess.
- **Time was not controlled**: the groups with more gates took 50 to 60 percent longer, so the win may belong to time, not to gates.

[How Much Should You Trust "Research Shows"? Kosara and Haroz on Why Visualization Studies Are Rarely Replicated](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en) describes a problem that replays here in miniature: one run, nothing registered in advance about what would be compared, so the results are only leads.

## Outside evidence: skills that never load, and self-written skills that do worse

Two 2026 evaluations are useful for comparison, though neither involves design judgment.

**Skills often are not used at all.** Vercel built evals around new Next.js 16 APIs. [The result](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals): in 56% of cases the agent never called the skill, and the pass rate with the skill matched having no docs at all. Only after `AGENTS.md` explicitly told the agent to use the skill did it rise to 79%, and small wording changes swung the results a lot. Vercel did not publish the number of tasks, and the framework under test is its own. For this site, the lesson is to confirm the skill was loaded before testing whether its rules help; otherwise you are testing triggering, not content.

**Skills that agents write for themselves can be worse than none.** [SkillsBench](https://arxiv.org/abs/2602.12670) (arXiv:2602.12670) compared conditions on 87 terminal tasks. Human-curated skills raised the average pass rate by 16.6 percentage points. When the agent first wrote its own skills with Anthropic's official [skill-creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) and then solved the task, all three configurations scored below using no skill. Auditing the trajectories, the authors found three causes: the generated skills were never discovered, writing them crowded out the task work, and when they were used, wrong assumptions were followed as if they were key facts. The benchmark covers only terminal tasks, and the authors note the results may not carry over to GUI and multimodal work.

This site's skill was also written by an agent. The difference is that every version was revised from feedback by a person who had looked at the output. That is closer to human curation than to SkillsBench's "written by the agent, seen by no one", but this site has no comparison data to prove it.

## Designing your own skill experiment

1. **Set a baseline first.** Run three representative tasks without the skill and save the output and the failures. Anthropic's guide lists this first: "Create evaluations BEFORE writing extensive documentation." This site skipped it when writing the skill; round one's no-gate group was in effect a late baseline.
2. **Fix the task.** Pick one section as a fixed test and draw the same section every round, so rounds can be compared.
3. **Change one variable at a time.** To learn whether the medium matters, change only the medium and leave references and process alone. Swap four things together and all you learn is "this bundle helps."
4. **Run each condition at least twice.** One result may be luck. Move to the next variable once two runs agree; if they split one each, treat it as undecided and run a third before deciding.
5. **Pick blind and record time.** Combine the images, randomize the sides, keep the key in another file, and open it only after picking. skill-creator also advises evaluating subjective output like design quality qualitatively rather than forcing assertions, and its blind comparison hands two outputs to a judge that does not know their source. Record each group's time, and weigh the extra time the gated groups take.
6. **Write gates as judgments, not fields.** Replace "fill in reference images" with "match each main object in the reference to something in this section", and replace "did a cold read" with "record the cold reader's exact words and redraw if they got it wrong".

## Appendix: checklist for writing design skills

- [ ] The description says what the skill does and lists trigger words, and other skills that need it name it explicitly
- [ ] The SKILL.md body stays under 500 lines, and reference files link only one level deep from SKILL.md (Anthropic's guide recommends both)
- [ ] Before starting, confirm the drawing medium can produce something like the references; if not, change the medium instead of adding rules
- [ ] Open the reference works first and write down the objects, textures or annotation styles to borrow; borrowing only the layout skeleton is not enough
- [ ] Every gate checks a judgment (does it map, is there data, can you see it), not whether a field is filled
- [ ] Every position, color and size on the image cites the source text; if it cannot be cited, do not draw it
- [ ] Use cold reads only to check "can it be understood", not to rate beauty; leave beauty to a person's pick
- [ ] For key figures, diverge first (one sketch per reference), let a person choose a direction, then refine
- [ ] Every change to the skill keeps the baseline output, the blind-pick record and the timing, and the commit says what changed

## References

- [infographic-design skill source](https://github.com/vincentxuu/quidproquo/tree/main/.agents/skills/infographic-design): this site's skill, including its "evidence from testing" paragraph (in Chinese)
- [Commit e42b2bcbf: add the infographic design skill](https://github.com/vincentxuu/quidproquo/commit/e42b2bcbf) (in Chinese)
- [Commit e44a1199b: key figures switch to diverge-then-refine](https://github.com/vincentxuu/quidproquo/commit/e44a1199b) (in Chinese)
- [Commit 1ccc2dda9: key-figure references switch to RE:LAB inside pages, add Codex cross-review](https://github.com/vincentxuu/quidproquo/commit/1ccc2dda9) (in Chinese)
- [Anthropic: Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
- [Anthropic skills: skill-creator SKILL.md](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md)
- [Vercel: AGENTS.md outperforms skills in our agent evals](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) (2026-01-27)
- [Li et al.: SkillsBench](https://arxiv.org/abs/2602.12670) (arXiv:2602.12670, v4 June 2026)
- [An Agent Skill Is a Folder — the Hard Part Is Two Lines of Description | Stanford CS146S Week 3](/posts/ai/2026-08-16-cs146s-agent-skills-en)
- [How RE:LAB Makes Infographics and Explainer Packs: Five Design Rules, Six Steps, Eight Chart Functions, and a Turn to Interactive Quizzes](/posts/design/2026-12-10-infographic-relab-en)
- [How Much Should You Trust "Research Shows"? Kosara and Haroz on Why Visualization Studies Are Rarely Replicated](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en)
