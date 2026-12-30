---
title: "For a Coding Agent, Build a Good IDE First | Stanford CS329Z Lecture 18"
date: 2026-09-10
updated: 2026-12-30
category: ai
type: deep-dive
tags: [cs329z, ai-course, stanford, ai-agent, rag]
lang: en
series:
  name: "Reading Stanford CS329Z"
  order: 19
tldr: "Lecture 18 formalizes a coding agent as a ReAct loop whose environment is a terminal and action space is bash, then traces the co-evolution of evaluations and scaffolds: from 1950s compilers to CodeBLEU, three evaluation shifts (HumanEval, InterCode, SWE-bench), scaffold evolution from SWE-agent/OpenHands/Agentless to 100-line mini-SWE-agent and live-SWE-agent, and six new benchmark directions including Terminal-Bench, ProgramBench, and SWE-sweep. Readings cover SWE-agent, OpenHands, Claude Code, long-running harnesses, and SWE-bench."
description: "A page-linked guide to the 84-page Stanford CS329Z Lecture 18 (Coding & Software Agents) slides, plus digests of SWE-agent's ACI, OpenHands's event-stream sandbox, Claude Code practice, long-running harnesses, and SWE-bench."
draft: false
---

> :globe: [中文版](/posts/ai/2026-09-10-stanford-cs329z-lecture-18-coding-agents)

**Video status: Videos included.** [Source details](#course-video-sources). Stanford Online published the recording; it runs about 83 minutes (the YouTube title does not count guest sessions, so it numbers this lecture as Lecture 15 rather than this series' Lecture 18, but it is this lecture). This post follows the public slides (by physical PDF page) and assigned readings; sections have no timestamp links, so use the recording's chapter list if you want to hear how a part was presented.

Give an agent a GitHub issue: can it fix it on its own? That is where Lecture 18 (Mon Nov 30, Coding & Software Agents) begins. The end-to-end flow has five steps: understand the request, find the relevant code, write a reproduction script, change the code, and run the tests. The deliverable is a patch plus a passing test suite.

Think of it as an apprentice engineer who can use a computer: give it a task and tools, and it makes progress by trial and error in a sandbox. The assigned [SWE-agent](https://arxiv.org/abs/2405.15793) answers the interface question, what tools an agent needs to edit code effectively; [OpenHands](https://arxiv.org/abs/2407.16741) answers the platform question, how sandboxes, tool libraries and evaluation combine into a general base. The additional readings are Claude Code best practices, long-running harnesses and SWE-bench, all digested here. The Nov 16 guest lecture was on SWE-bench, given by its authors Carlos Jimenez and Alexander Wettig (Anthropic), and its assigned reading is the same paper listed here as an additional reading; watching that session (see the [Lecture 16 guide](/posts/ai/2026-09-10-stanford-cs329z-lecture-16-swe-bench-guest-en)) before this post's SWE-bench section makes the task construction and grading more concrete. The slide guide below walks through [lecture18.pdf](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf) by physical PDF page number, followed by the reading digests. Examples and self-checks are teaching exercises, not official homework answers; repeated animation frames and section dividers are grouped together.


```youtube
url: https://www.youtube.com/watch?v=kx6314HoVPI
title: How Coding Agents Work: SWE-agent & Claude Code | Stanford CS329Z Lecture 15 with John Yang
```

## Lecture 18 slide guide

<div class="slide-reader" data-slide-reader data-pages="84" data-pdf-src="https://web.stanford.edu/class/cs329z/slides/lecture18.pdf">
<p>Lecture 18: 84 PDF pages. Use the links below to compare the source.</p>
<button type="button" data-slide-open>Open slide comparison</button>
<p><a href="https://web.stanford.edu/class/cs329z/slides/lecture18.pdf" target="_blank" rel="noopener noreferrer">Original PDF</a></p>
</div>

Taught by John Yang, this lecture tracks how coding benchmarks and agent scaffolds co-evolved: formalizing what a coding agent is, tracing automatic programming from compilers to early neural models, walking through three shifts in code evaluation, surveying 2024–2025 scaffold designs, and mapping the next wave of coding benchmarks.

### Pages 1–25: Formalizing coding agents and a brief history of machines that code

<a href="https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=1" data-slide-page="1">Slides 1–25</a>

[Page 7](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=7) defines a coding agent formally as a ReAct loop whose **environment is a terminal and whose action space is bash code**. [Pages 8–11](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=8) anchor evaluation on terminal-executable tasks—fixing a GitHub issue (SWE-bench) or building a codebase from scratch (ProgramBench)—where the agent writes code, reads stdout and environment state changes via CLI, and iterates.

[Pages 12–25](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=12) place AI coding in a seventy-year arc: 1950s compilers ("automatic programming" from Fortran to assembly), 1960s inductive program synthesis from input/output examples, 1980s deductive synthesis deriving correct-by-construction code from formal specifications, 2010s natural language as specification paired with neural induction and synthesis, and early-2020s LM adaptations including code2vec, NL2Bash, CodeBERT, and CodeBLEU.

### Pages 26–50: Evaluation Pt. 1—three shifts from text similarity to real repositories

<a href="https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=26" data-slide-page="26">Slides 26–50</a>

In 2020, generative code models were still judged by text similarity against a reference (CodeBLEU). Three observations reshaped evaluation by 2024:

- **Observation 1: Code similarity does not matter ([pages 28–33](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=28)).** Very different implementations can solve the same problem. HumanEval (164 standalone Python functions with unit tests) shifted evaluation to execution-based verification.
- **Observation 2: Coding is interactive ([pages 34–41](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=34)).** HumanEval, APPS, and MBPP test single-shot completion; InterCode applies ReAct to a terminal with code as actions and execution feedback as observations, boosting every tested model across tasks.
- **Observation 3: Interview puzzles miss real software engineering ([pages 42–49](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=42)).** Real repositories bring large APIs, complex dependency graphs, long contexts, and style conventions; SWE-bench converts open-source issue–PR pairs into hidden unit-test tasks where early models struggled sharply.

**Check your understanding:** why did evaluation pass through HumanEval and InterCode on the way from CodeBLEU to SWE-bench? **Answer criteria:** HumanEval replaced text-similarity scoring with unit-test execution, InterCode replaced one-shot generation with an interactive terminal write–execute–revise loop, and SWE-bench applied both to multi-file real-world repository maintenance (pages 27–50).

### Pages 51–73: Scaffold evolution—from custom ACIs back to 100-line bash

<a href="https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=51" data-slide-page="51">Slides 51–73</a>

SWE-bench's earliest baselines were RAG pipelines (retrieving candidate files and editing them, such as SWE-Llama on [page 53](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=53)). [Pages 54–60](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=54) explain why plugging GPT-4 straight into raw bash failed at the time: models act in discrete steps, break on noisy output, lack GUI cues, and fall into cascading failures. SWE-agent introduced an Agent-Computer Interface ([page 57](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=57) equates ACI, harness, scaffold, and agent as the middleware mediating terminal interaction), curbing cascading errors via bounded file views, custom edit commands, and pruning errant actions from history.

[Pages 64–73](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=64) chart the 2024–2025 scaffold wave: AutoCodeRover constrained RAG search, OpenHands expanded into a general toolkit and broad evaluation suite, Agentless dropped open-ended agent decisions for a fixed localize → repair → validate workflow at a fraction of the cost, and SWE-search traded test-time compute for tree search and backtracking. By mid-2025, coding systems converged on ReAct-style agents with a notable twist: **mini-SWE-agent ([page 70](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=70)) showed that once models are strong enough, roughly 100 lines of bash-only scaffold suffice—circling back to InterCode**—and live-SWE-agent ([page 71](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=71)) lets models synthesize new tools on the fly. [Page 73](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=73) states the takeaway: models trained on scaffold innovations steadily need less babysitting in prompts and custom tools.

**Check your understanding:** if mini-SWE-agent performs well with roughly 100 lines of bash, were custom ACIs like SWE-agent unnecessary? **Answer criteria:** no. Earlier models suffered cascading failures on raw bash, so ACI design unlocked practical trajectories and ablation insights that subsequently fed post-training; that co-evolution is what enables newer models to handle minimal bash scaffolds (pages 58–60, 70, 73).

### Pages 74–84: Evaluation Pt. 2—six frontier benchmark directions

<a href="https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=74" data-slide-page="74">Slides 74–84</a>

[Page 75](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=75) describes a four-step symbiotic loop between evals and models: identify realistic hard tasks → build scalable environments like them → post-train LMs on those tasks → repeat. Six newer evaluation fronts close the deck:

- **SWE-bench follow-ups ([page 77](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=77)):** broader programming languages, repositories, and functionality.
- **Terminal-Bench ([page 78](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=78)):** 70–100 hand-curated general terminal tasks beyond GitHub repo edits.
- **Models training models ([page 79](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=79)):** MLE-bench, PaperBench, and PostTrainBench test ML engineering and post-training workflows.
- **Greenfield codebases ([page 80](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=80)):** Commit0, NL2Repo, and ProgramBench evaluate building whole repositories from scratch.
- **Cybersecurity ([page 81](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=81)):** CyBench and CyberGym focus on capture-the-flag and vulnerability tasks.
- **Proactive bug finding ([page 82](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=82)):** SWE-sweep and SWEeper-bench shift the burden of discovering which bugs to fix onto the model.

## Follow one repair through interface, environment, patch, and verification

For engineers maintaining a real repository, the practical lesson is making repairs traceable rather than merely generating more code. The exercise below connects SWE-agent, OpenHands, and long-running harnesses.

### Interfaces determine what evidence the next decision receives

Imagine a bug that corrupts Traditional Chinese filenames during export. Have the agent search relevant code, inspect bounded excerpts, create a minimal reproduction, and then edit. [SWE-agent's ACI](https://arxiv.org/html/2405.15793) designs viewing, searching, and editing for model use. Truncated or noisy observations alter available evidence. The interface is part of the system, so comparing model names alone misses a major variable.

### Match actions and observations to the same execution

[OpenHands](https://arxiv.org/html/2407.16741) separates agent decisions from runtime execution through actions and observations. Preserve environment identity, commands, exit status, and output; otherwise a passing test may refer to an old artifact or another checkout. The encoding bug is an original exercise, not a claimed paper experiment.

### Reproduction, repair, and acceptance are distinct

Run a failing reproduction that captures the original behavior. After changing code, make it pass and check neighboring behavior instead of hard-coding a single input. Verify the patch in a clean environment. Separate the agent's development checks from independent harness tests. The [long-running harness guide](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) adds durable progress records and resumption across contexts.

**Check:** the agent changed the test until it passed. Is the bug fixed? **Answer criteria:** inspect the original requirement and whether the test was wrong. Acceptance checks observable behavior and protects independent conditions; deleting a failing case does not prove a repair.

## Reading 1 | SWE-agent

Source: [SWE-agent](https://arxiv.org/abs/2405.15793)

### TL;DR

The ACI provides bounded search, viewing, and editing tools and uses ablations to study interface effects.

### Editorial judgment

| Dimension | Reading judgment |
| --- | --- |
| Central question | Is a human shell necessarily the right interface for a model? |
| Evidence and scope | The 12.47% full and 18% Lite results use the paper's GPT-4 Turbo setup, not a current model-only comparison. |

### Domain background

Coding agents act from search, file observations, and execution results; interface information density shapes decisions.

### Intermediate guide

**Method.** Provide bounded file views, summarized search, and checked edits so each action yields usable observations.

The inspiration comes from human-computer interaction: humans got the IDE, so agents deserve an interface of their own. The paper names this layer the ACI, the interface sitting between agent and computer. Humans tune out noise for free, while models pay for every token and lose focus under clutter. So the design brief is concrete: readable state, compact history, reliable actions.

Four principles follow. Actions should be simple: short docs, few options, usable on sight. Actions should be compact: finding, viewing, and editing files each finish in one motion, never assembled across turns. Feedback should be lean: show the fresh content right after an edit, nothing extra. Finally guardrails: block a broken write on the spot and retry before errors snowball.

At the command level, search gets three commands: find a filename, find a string, search a directory. Overflowing results bounce back with a nudge to write a sharper query. The viewer shows one hundred lines at a time with scrolling and jumping. Each edit names a line range plus replacement text, backed by a syntax check: bad edits are discarded on the spot.

The ablations speak plainly. Strip away the file editor, and the Lite resolve rate falls nearly eight points. Remove the syntax check, and it falls three points. Iterative result-by-result search does worst of all: worse than giving the agent no search tools. The interface is not packaging; it is performance.

A typical trajectory splits in two. It opens with reproduction or localization: create a script that triggers the bug, or sweep the search commands to narrow the ground. From the middle onward it is nearly all edit-and-run loops: change code, execute, and localize again on fresh evidence.

```diagram
title: Tests guide the next edit
desc: Reproduce and locate first, then edit and test; failures inform another edit, while passing tests lead to patch submission.
caption: Development feedback from the text; hidden scoring tests run separately, and submission does not establish benchmark success.
---
<svg viewBox="0 0 440 592"><path class="dg-line" d="M220 88V128" marker-end="url(#arrow)"/><path class="dg-line" d="M220 192V248" marker-end="url(#arrow)"/><path class="dg-line" d="M220 344V392Q220 400 212 400H120Q112 400 112 408V496" marker-end="url(#arrow)"/><path class="dg-line" d="M380 296H400Q408 296 408 304V456Q408 464 400 464H340Q332 464 332 472V496" marker-end="url(#arrow)"/><path class="dg-line dg-line--dashed" d="M424 536H428Q432 536 432 532V168Q432 160 424 160H400" marker-end="url(#arrow)"/><rect class="dg-box" x="20" y="16" width="400" height="72" rx="6"/><text class="dg-label" x="220.0" y="52.0" text-anchor="middle" dominant-baseline="central">Reproduce / locate the bug</text><rect class="dg-box" x="40" y="128" width="360" height="64" rx="6"/><text class="dg-label" x="220.0" y="160.0" text-anchor="middle" dominant-baseline="central">Edit the code</text><path class="dg-box" d="M220 248L380 296L220 344L60 296Z"/><text class="dg-label" x="220" y="296" text-anchor="middle" dominant-baseline="central">Local checks pass?</text><rect class="dg-box dg-box--accent" x="16" y="500" width="192" height="72" rx="6"/><text class="dg-label" x="112.0" y="536.0" text-anchor="middle" dominant-baseline="central">Submit the patch</text><rect class="dg-box" x="240" y="500" width="184" height="72" rx="6"/><text class="dg-label" x="332.0" y="536.0" text-anchor="middle" dominant-baseline="central">Read failures</text><text class="dg-edge" x="164" y="372" text-anchor="middle" dominant-baseline="central">Pass</text><text class="dg-edge" x="376" y="392" text-anchor="middle" dominant-baseline="central">Fail</text></svg>
```

Success has a timing signature: early submissions tend to be right. Resolved cases finish in a median of about twelve steps. Stuck cases average twenty-one steps. A solved instance costs roughly a dollar sixty in API spend. Each instance carries a four-dollar budget, and overruns auto-submit whatever exists.

Failure has a portrait too. About half the failures are wrong implementations: plausible patches that simply do not work. Over twenty percent more are cascading bad edits: one slip never recovered, everything after it skewed. More than half of all trajectories swallow at least one failed edit, and recovery odds shrink with each repeat.

**Evidence and result.** ACI ablations show that viewing windows, search, and editing feedback change repair outcomes, making interfaces research variables.

### Deeper points

- Lint feedback constrains invalid edits earlier than a final full test, shortening local repair loops.
- No-demo, shell-only, and full-ACI comparisons need the same model and tasks to isolate interface effects.

### Reviewer’s one-line verdict

The interface is part of capability, beyond the model alone.

### Your take-away

Keep a shell baseline and change observation windows or editing feedback separately, measuring complete repairs.

## Reading 2 | OpenHands

Source: [OpenHands](https://arxiv.org/abs/2407.16741)

### TL;DR

The platform connects agents and sandboxed runtimes through action-observation events with extensible skills and delegation.

### Editorial judgment

| Dimension | Reading judgment |
| --- | --- |
| Central question | How can different software tasks share runtimes, tools, and evaluation? |
| Evidence and scope | The 26% and 22% use particular CodeActAgent/model setups;79.3% zero-shot versus 87.7% SWE-agent one-shot is not a same-system demonstration ablation. |

### Domain background

General software assistants need consistent runtimes and event records to share tools and evaluation across tasks.

### Intermediate guide

**Method.** Record actions and observations in an event stream, execute through isolated runtimes, and extend interfaces with skills or delegation.

OpenHands turns scaffolding into a platform. Formerly OpenDevin, it grew into a community-built open base with code on [GitHub](https://github.com/OpenHands/openhands). Its core is an event stream: actions and observations ordered into history, which the agent reads each step before choosing the next move.

Execution happens in an isolated Docker sandbox holding a shell, a Python interpreter, and a browser. Agent actions go through [CodeAct](https://arxiv.org/abs/2402.01030): whatever code can express needs no per-tool registration. The skill library admits only two kinds of tools: things the model cannot write itself, and things that call an outside model. Multi-agent work runs on delegation: the generalist hands browsing subtasks to a browsing specialist.

One generalist agent, prompt unchanged, runs software, browsing, and QA tasks alike. On the [Claude](https://www.anthropic.com/claude) family it resolves about twenty-six percent of Lite instances, matching specialist bug-fix systems of its generation. Swap in GPT-4o and the figure is about twenty-two percent. On the short bug-fix benchmark [HumanEvalFix](https://arxiv.org/abs/2308.07124), the same agent scores roughly seventy-nine percent with zero demonstrations. A separate SWE-agent system reaches 87.7% under a one-shot setup with a successful trajectory. These are different agents, models, and demonstration conditions; the comparison does not show that adding a demonstration raises the same OpenHands system from 79.3% to 87.7%.

**Evidence and result.** The platform supports repair, browsing, and QA, while each score still needs its model, agent version, and demonstration conditions.

### Deeper points

- Runtimes execute actions and agents choose from history, helping separate debugging responsibilities.
- Delegation adds handoffs and stop conditions; supporting it does not mean every task benefits.

### Reviewer’s one-line verdict

A platform makes experiments composable and version/environment records more necessary.

### Your take-away

Record environment identity, actions, observations, and exit status together to verify artifact provenance.

## Reading 3 | Claude Code Best Practices

Source: [Claude Code Best Practices](https://www.anthropic.com/engineering/claude-code-best-practices)

### TL;DR

The guide emphasizes executable verification, context management, and scoped work so agents can revise from observations.

### Editorial judgment

| Dimension | Reading judgment |
| --- | --- |
| Central question | How can a coding agent know whether its change actually works? |
| Evidence and scope | This is product engineering advice, not a guaranteed success-rate experiment for every model or repository. |

### Domain background

Plausible code needs tests, reproduction, and inspected observations to establish requirement satisfaction.

### Intermediate guide

**Method.** Explore relevant code and define acceptance, implement, run checks, and revise from actual output.

**Evidence and result.** The guide emphasizes verifiable outcomes and context management, offering workflow advice rather than a universal success rate.

### Deeper points

- Reproduction commands and expected outputs expose failure; “fix it” alone lacks comparable feedback.
- Excessive scope crowds out observations; narrow work and preserve recoverable records when necessary.

### Reviewer’s one-line verdict

Useful autonomy starts with the ability to verify.

### Your take-away

Supply reproduction commands and success conditions and inspect their actual results.

## Reading 4 | Effective Harnesses for Long-Running Agents

Source: [Effective Harnesses for Long-Running Agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)

### TL;DR

An initializer prepares environment and feature lists; later sessions make incremental progress and hand off recoverable state through Git and progress records.

### Editorial judgment

| Dimension | Reading judgment |
| --- | --- |
| Central question | How can an agent resume after its context resets? |
| Evidence and scope | Its web-development case is not a universal solution; resumption still requires checking environment and artifacts. |

### Domain background

Work can span sessions beyond a context window; state held only in conversation forces repeated exploration.

### Intermediate guide

**Method.** Initialize the environment and feature list, then let sessions read Git and progress files and advance a verifiable increment.

**Evidence and result.** A cross-context development case illustrates how initialization, progress records, and incremental commits reduce rediscovery.

### Deeper points

- Feature lists should separate pending work from verified completion rather than trust a session's self-report.
- Checking the environment at session start prevents building on a broken state left by the previous run.

### Reviewer’s one-line verdict

A reliable handoff must be replayable by the next session.

### Your take-away

Save completed work, pending work, and verification commands; begin the next session by replaying a minimal check.

## Reading 5 | SWE-bench

Source: [SWE-bench](https://arxiv.org/abs/2310.06770)

### TL;DR

The dataset links issues, base commits, and tests; systems submit patches checked for repair and preserved behavior.

### Editorial judgment

| Dimension | Reading judgment |
| --- | --- |
| Central question | Can real GitHub issues become automatically verifiable repair tasks? |
| Evidence and scope | The original2294 tasks from 12 Python repositories and roughly2% historical model result do not describe current capability. |

### Domain background

A repair must solve a new problem and preserve existing behavior; real issues and tests make both inspectable.

### Intermediate guide

**Method.** Restore the base commit, apply a candidate patch, run target and regression tests in the specified environment, and aggregate resolved status.

The benchmark is a design act of its own. Each exam item is a four-tuple: the issue text, a repository snapshot at one commit, new tests that fail before the fix, and old tests that must pass throughout. The first pair is called `FAIL_TO_PASS`, the second `PASS_TO_PASS`. The agent sees the first two items and never the last two; only passing both suites counts as solved.

The full set mines over two thousand real issues. They come from twelve Python repositories. The [SWE-bench](https://arxiv.org/abs/2310.06770) Lite subset keeps three hundred instances to save money and time. SWE-agent on the [GPT-4](https://arxiv.org/abs/2303.08774) of its day resolves just over twelve percent of the full set. Lite lands near eighteen percent. A retrieval-only [RAG](/posts/ai/2026-09-10-stanford-cs329z-lecture-03-rag-en) baseline that never touches code stays under three percent on Lite.

**Evidence and result.** The dataset exposes models to real issues and repositories; early low results show that context, localization, and edits exceed single-turn generation.

### Deeper points

- Fail-to-pass tests check the repair; pass-to-pass tests check preserved behavior.
- Issue descriptions and tests have coverage limits; benchmark success does not establish every production requirement.

### Reviewer’s one-line verdict

Behavior and tests determine whether a patch works.

### Your take-away

Fix the base commit and clean environment and separately test the repair and behaviors that must not regress.

## What to do: set one exam for your own repo

**What to do**: take an already-fixed issue from your own repo and wrap it as a four-tuple: the issue text, the pinned commit, and the verification tests. The agent may see only the first two items and must redo the fix inside an isolated sandbox. A full green suite or it does not count; on failure, archive the trajectory as next round's lesson.

## Where it sits in the course

Coding agents tie the earlier lectures together: tools (Lecture 4), loops and context (Lecture 6), the evaluation 4-tuple (Lecture 13), and sandboxes and permissions (Lecture 17). On Wednesday of the same week (Dec 2), [Lecture 19](/posts/ai/2026-09-10-stanford-cs329z-lecture-19-proactive-agents-en) asks when a personal agent should act first.

## Course material for this lecture

- Official slides: [lecture18.pdf](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf) (84 PDF pages; walked through by physical page above, confirming Lecture 18)
- Assigned readings: Yang et al., "SWE-agent" (digested here); Wang et al., "OpenHands" (digested here)
- Additional readings: Anthropic, "Claude Code: Best Practices for Agentic Coding"; Young, "Effective Harnesses for Long-Running Agents"; Jimenez et al., "SWE-bench" (all digested here)
- Schedule: [CS329Z site](https://cs329z.stanford.edu/)

## Course video sources

- Recording: [How Coding Agents Work: SWE-agent & Claude Code | Stanford CS329Z Lecture 15 with John Yang](https://www.youtube.com/watch?v=kx6314HoVPI) (Stanford Online channel, published 2026-12-03, about 83 minutes). The YouTube title does not count guest sessions and numbers this series' Lecture 18 as Lecture 15; the Nov 30 row of the official schedule links to this video.
- Official slides: [lecture18.pdf](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf)
- [Full course playlist](https://www.youtube.com/playlist?list=PLPRcF5HR02_U), [official course / lecture source](https://cs329z.stanford.edu/)
- This post follows the public slides (by physical PDF page) and assigned readings; it was not checked against the recording's captions.
- Checked: 2026-12-30.

## Update log

- 2026-12-30: Added a physical-page slide guide from the published `lecture18.pdf` (84 pages: formal definition and history, HumanEval → InterCode → SWE-bench evaluation shifts, scaffold evolution to mini-SWE-agent and live-SWE-agent, and six frontier benchmark directions), and updated the summary and course material status; the five reading digests remain intact.
- 2026-12-08: URL renumbered to match the official CS329Z schedule (old: `lecture-17-coding-agents`). The old address redirects here.
- 2026-12-07: Stanford Online has published this lecture's recording (up on Dec 3; the official schedule now links to it), so the status is now Videos included, the player is embedded, and the video-source section is rewritten. The post still follows the official schedule and assigned readings and was not checked against the recording's captions.


- 2026-12-01: The guide to the Lecture 16 SWE-bench guest lecture is up; the mention of that session in the introduction now links to it.
- 2026-12-01: The course site added two guest sessions on Nov 9 and Nov 16, so this lecture moved to Mon Nov 30 and is inferred to be Lecture 18; added that Nov 16 was the SWE-bench guest lecture tied to this post's readings, and removed the HW2 reminder tied to the old date.
- 2026-11-28: Rechecked the video sources live. Stanford Online is publishing this course's recordings, but the lectures in this post are not up yet; the status is unchanged and only the check date was updated.
- 2026-11-09: Rechecked the video sources live; the official pages and public channels are unchanged, so only the check date was updated.
- 2026-10-29: The series moved from one post per week to one post per lecture. This post now holds Lecture 17 (Wed Nov 18), previously part of the "Week 9: build the coding agent a good IDE first" guide; earlier entries below predate the split.
- 2026-10-23: Rebuilt the guide around source status, mechanisms, a worked scenario, and answer criteria; separated detailed assigned readings from lecture preparation.
- 2026-10-23: Added diagrams and comparison tables where useful for the existing explanation; this visual update does not reverify numerical results, schedules or research claims.
- 2026-10-10: Added explicit video status and checked recording sources and access notes.
- 2026-10-10: Rechecked video status. The official Logistics page says recordings require logging into the course Canvas, opening the entry confirmed the sign-in wall, and no public recording was found; the status is now sign-in required.

## References

- On this site: [Lecture 17: Agent Safety & Guardrails](/posts/ai/2026-09-10-stanford-cs329z-lecture-17-agent-safety-en), [Lecture 19: Personal Agents](/posts/ai/2026-09-10-stanford-cs329z-lecture-19-proactive-agents-en), [Stanford CS329Z course overview](/posts/ai/2026-08-21-stanford-cs329z-engineering-ai-agents-en)
- Course: [CS329Z schedule](https://cs329z.stanford.edu/)
- Sources: [Yang et al., SWE-agent](https://arxiv.org/abs/2405.15793), [Wang et al., OpenHands, ICLR 2025](https://arxiv.org/abs/2407.16741), [Jimenez et al., SWE-bench, ICLR 2024](https://arxiv.org/abs/2310.06770), [Wang et al., CodeAct, ICML 2024](https://arxiv.org/abs/2402.01030), [Muennighoff et al., OctoPack and HumanEvalPack](https://arxiv.org/abs/2308.07124)
- Tools: [OpenHands](https://github.com/OpenHands/openhands)
