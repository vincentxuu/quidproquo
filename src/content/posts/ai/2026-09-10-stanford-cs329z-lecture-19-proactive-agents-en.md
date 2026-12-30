---
title: "From Waiting for Instructions to Acting First: Personal Agents and General User Models | Stanford CS329Z Lecture 19"
date: 2026-09-10
updated: 2026-12-07
category: ai
type: deep-dive
tags: [cs329z, ai-course, stanford, ai-agent]
lang: en
series:
  name: "Reading Stanford CS329Z"
  order: 20
tldr: "Per the schedule, Lecture 19 (Personal Agents) covers the move from reactive to proactive personal agents: General User Models, Next Action Prediction, open-source proactive personal agents, privacy and trust, and when agents should initiate versus wait. The readings are GUM, Next Action Predictors and OpenClaw."
description: "A preview of Stanford CS329Z Lecture 19, Personal Agents, from reactive to proactive: digests of Shaikh et al.'s General User Models, Next Action Predictors and OpenClaw, split into observation, inference and intervention."
draft: false
---

> :globe: [中文版](/posts/ai/2026-09-10-stanford-cs329z-lecture-19-proactive-agents)

**Video status: Videos included.** [Source details](#course-video-sources). Stanford Online published the recording; it runs about 62 minutes (the YouTube title does not count guest sessions, so it numbers this lecture as Lecture 16 rather than this series' Lecture 19, but it is this lecture). This post follows the official schedule and assigned readings; sections have no timestamp links, so use the recording's chapter list if you want to hear how a part was presented.

Picture two assistants. The first always waits for you to ask; if you say nothing, it does nothing. The second watches: when a friend's wedding invitation arrives, it looks up suit rentals and budgets and puts the results in front of you. The first is reactive; the second is a [proactive agent](https://arxiv.org/abs/2505.10831), the subject of the first line of the schedule's description for Lecture 19 (Wed Dec 2, Personal Agents): "From reactive to proactive."

The difference is not model size but who moves first. A reactive agent's loop starts from your instruction; a proactive agent's loop starts from its observations of you. Observation needs eyes, inference needs a user model, and acting needs rules for when to interrupt. The assigned reading is Shaikh et al.'s [General User Models](https://arxiv.org/abs/2505.10831), with Next Action Predictors and OpenClaw as additional readings; this post digests all three. As of 2026-12-01 the course site has not linked slides for this lecture, so this post is a preview built from the official schedule and assigned readings, not a record of what was said in class. This series numbers lectures by the official slide file names; Lecture 19 is inferred from schedule order and will be confirmed once the slides are posted.

| Comparison | Reactive | Proactive |
|---|---|---|
| Starting point | User instruction | Observation of the user |
| Context | Request; may include a user model | User model for candidate suggestions |
| When assistance appears | Response to a request | Usefulness weighed against interruption cost |
| Question in this guide | Can it complete the task? | Are observation, memory and interruption appropriate? |


```youtube
url: https://www.youtube.com/watch?v=qGPH0rxoBwE
title: Proactive AI Agents: When Should AI Act on Its Own? | Stanford CS329Z Lecture 16 with Diyi Yang
```

## Before proactive assistance: observation, inference, and intervention

The [official schedule](https://cs329z.stanford.edu/) places Personal Agents on December 2, covering General User Models, Next Action Prediction, open-source proactive personal agents, privacy and trust, and mixed initiative. It is the last regular lecture; the Final Project Demo Day follows on December 9, 3:30–6:30 p.m. (location TBA). This guide separates GUM, next-action prediction, and open questions without treating future lectures or research demonstrations as validated products.

### Observations do not establish intent

Repeatedly opening an English contract could mean translating, comparing versions, or waiting for a colleague. The [GUM paper](https://arxiv.org/html/2505.10831) turns unstructured observations into revisable natural-language propositions. Such propositions are uncertain user models, rather than explicit authorization. Preserve evidence and correction paths so one mistaken inference does not influence assistance indefinitely.

### Predicting the next action does not decide whether to help

[Next Action Prediction](https://arxiv.org/html/2603.05923) studies subsequent actions in human-computer interaction. Predicting that a user may send an email and deciding to send it are separate layers. The first requires predictive evaluation; the second requires value, interruption, and authorization checks. In this original contract example, start with a dismissible summary suggestion. Sending messages, modifying documents, and making commitments require their own action boundaries.

### Final evaluation must allow non-intervention

Create cases for useful and timely help, useful but excessive help, incorrect inference, and suggestions repeated after rejection. Check quality, trigger timing, and suppression separately. Treat waiting as a legitimate output so “proactive” does not become constant interruption. The [Gumbo research demonstration](https://generalusermodels.github.io/) offers a design example, rather than proof that every deployment is mature.

**Check:** next-action prediction is accurate, yet users disable the assistant. Why? **Answer criteria:** predictive accuracy covers behavior estimation. Interventions may still be excessive, low-value, or based on unacceptable observation and retention. Evaluate those dimensions separately.

## Reading 1 | General User Models

Source: [General User Models](https://arxiv.org/abs/2505.10831)

### TL;DR

GUM uses Propose, Retrieve, Revise, and Audit to maintain natural-language propositions and confidence for assistance such as Gumbo.

### Editorial judgment

| Dimension | Reading judgment |
| --- | --- |
| Central question | How can ongoing observations become revisable, contestable user models? |
| Evidence and scope | The 76.15% and fully correctconfidence10 sample are specific results; a five-person,five-day deployment is small and computer use was disabled in evaluation. |

### Domain background

Personal assistants need history without treating observations as permanent facts; propositions need uncertainty and revision.

### Intermediate guide

**Method.** Propose propositions from observations, retrieve related memory, revise conflicts, audit storage, and let assistance query the resulting model.

[GUM](https://arxiv.org/abs/2505.10831) takes any unstructured observation, such as screenshots, as input. Its output is a set of natural-language propositions, each carrying a confidence score. Seeing a wedding invite, it writes down that the user is invited to a friend's wedding; seeing repeated draft edits followed by related-work reading, it writes down that the user is stuck on collaborator feedback. High confidence for the former, low for the latter, all labeled honestly.

The architecture is four modules. Propose turns observations into propositions, Retrieve pulls related old propositions in as context, Revise updates them as new evidence arrives, and Audit blocks anything the user would not want recorded. Screen understanding runs on [Qwen 2.5 VL](https://github.com/QwenLM/Qwen2.5-VL), proposition reasoning on [Llama 3.3 70B](https://www.llama.com/), both on the open route. The paper deliberately picks open models so data never has to travel to a third-party platform. In the implementation Llama runs on private servers, and only the user can access the propositions.

The examples persuade. The first author's GUM found him a suit-rental spot for a wedding, automatically constrained by his budget. GUM can also complete a prompt's missing context — which section you are writing, which papers you have read — so a bare "help me with this section" just works. That is the same grounding [Lecture 3](/posts/ai/2026-09-10-stanford-cs329z-lecture-03-rag-en)'s RAG chases, only the source changes from a retrieval index to traces of your computer use.

The [GUM paper](https://arxiv.org/html/2505.10831) reports 76.15% mean proposition accuracy in its email-based evaluation. Propositions with confidence 10 were rated completely accurate within the evaluated sample; this does not guarantee future high-confidence propositions. A separate deployment with five participants over five days provides small-scale evidence about calibration and experience, rather than a universal effect.

[Gumbo](https://generalusermodels.github.io/) is the demo application built on GUM. It watches the screen, grows a GUM, and mines it for suggestions. Before interrupting you, it computes an expected utility: the probability the suggestion helps times its benefit, weighed against the cost of a wrong interruption. The math comes from [Horvitz's mixed-initiative framework](https://dl.acm.org/doi/10.1145/302979.303030), and GUM supplies the off-the-shelf cost-benefit estimates it always lacked.

To stop suggestion floods, a rate limiter caps interruptions at one per minute. Suggestions that pass the bar get executed as far as possible — searching, running code, organizing files — before anything is shown. Thumbs up or down feed straight back into the GUM as new observations. The paper is honest about boundaries too: computer use stayed disabled during evaluation because it was too slow and buggy.

Next Action Prediction on the schedule points at something concrete. A follow-up by Shaikh et al. formalizes predicting the next action from multimodal computer-use traces — exactly the capability Gumbo's pipeline points at. See the Course Material box at the end for the full mini-review.

```diagram
title: Proactivity needs an interruption gate
desc: Observations and a user model produce suggestions, whose expected usefulness and interruption cost determine presentation.
caption: Simplified from the Gumbo discussion; GUM internals and rate limiting are omitted.
---
<svg viewBox="0 0 440 544"><path class="dg-line" d="M220 88V128" marker-end="url(#arrow)"/><path class="dg-line" d="M220 192V232" marker-end="url(#arrow)"/><path class="dg-line" d="M220 328V372Q220 380 212 380H120Q112 380 112 388V448" marker-end="url(#arrow)"/><path class="dg-line" d="M380 280H400Q408 280 408 288V404Q408 412 400 412H340Q332 412 332 420V448" marker-end="url(#arrow)"/><rect class="dg-box" x="20" y="16" width="400" height="72" rx="6"/><text class="dg-label" x="220.0" y="52.0" text-anchor="middle" dominant-baseline="central">Observation + user model</text><rect class="dg-box" x="40" y="128" width="360" height="64" rx="6"/><text class="dg-label" x="220.0" y="160.0" text-anchor="middle" dominant-baseline="central">Generate a suggestion</text><path class="dg-box" d="M220 232L380 280L220 328L60 280Z"/><text class="dg-label" x="220" y="280" text-anchor="middle" dominant-baseline="central">Worth interrupting?</text><rect class="dg-box dg-box--accent" x="16" y="452" width="192" height="72" rx="6"/><text class="dg-label" x="112.0" y="488.0" text-anchor="middle" dominant-baseline="central">Present assistance</text><rect class="dg-box" x="240" y="452" width="184" height="72" rx="6"/><text class="dg-label" x="332.0" y="488.0" text-anchor="middle" dominant-baseline="central">Do not interrupt</text><text class="dg-edge" x="164" y="356" text-anchor="middle" dominant-baseline="central">Yes</text><text class="dg-edge" x="376" y="352" text-anchor="middle" dominant-baseline="central">No</text></svg>
```

The Audit module filters observations by [contextual integrity](https://arxiv.org/abs/2505.10831). Plainly put: would recording this information fit the setting it appeared in? The evaluation's verdict is honest: mostly compliant, but violations are bad when they happen. That is why Lecture 19 pairs privacy and trust with proactivity. When a reactive agent errs, you are at least present; when a proactive agent errs, you are often away.

The paper gives the privacy paradox its own section. The same participants wanted an assistant that remembers enough, yet flinched at seeing their habits written out as propositions. There is no technical fix here, only a tradeoff: the more it remembers, the more it helps — and the more it can get wrong.

This also echoes [Lecture 1](/posts/ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems-en)'s systems view. None of GUM's four modules is the model itself; all are engineering around it: observing, auditing, retrieving, revising. Good results are still stacked up by systems — except this time the system is about you.

**Evidence and result.** The study demonstrates calibrated propositions and a proactive prototype while documenting privacy concerns and small-deployment limitations.

### Deeper points

- Audit governs proposition inclusion while Revise updates existing propositions; privacy and consistency are separate responsibilities.
- Gumbo estimates suggestion utility before rate limiting; inferring a need and deciding to interrupt are distinct judgments.

### Reviewer’s one-line verdict

Remembering more and helping better are separate claims to test.

### Your take-away

Expose inferences for correction and deletion and configure intervention separately from retention.

## Reading 2 | Learning Next Action Predictors

Source: [Learning Next Action Predictors](https://arxiv.org/abs/2603.05923)

### TL;DR

LongNAP combines parametric learning and contextual history to predict actions from longitudinal smartphone traces with semantic evaluation.

### Editorial judgment

| Dimension | Reading judgment |
| --- | --- |
| Central question | Can longitudinal interaction history improve next-action prediction? |
| Evidence and scope | The 20-user,360k-plus-action dataset is specific; an LLM-judge similarity score establishes neither authorization nor intervention value. |

### Domain background

Longitudinal traces contain habits and current context; prediction must distinguish enduring preferences from the present screen.

### Intermediate guide

**Method.** Convert traces into action sequences, predict from longitudinal and current context, and compare with observed subsequent actions.

**Evidence and result.** LongNAP outperforms the listed fine-tuning and prompt baselines on semantic next-action prediction, measuring prediction rather than task completion.

### Deeper points

- Vision-language models produce many action labels, so labeling errors can affect training and evaluation.
- Parametric memory and contextual history retain different information; user splits affect generalization claims.

### Reviewer’s one-line verdict

Accurate prediction does not create permission to intervene.

### Your take-away

Evaluate prediction, usefulness, and interruption cost separately instead of replacing all three with similarity.

## Reading 3 | OpenClaw

Source: [OpenClaw](https://github.com/openclaw/openclaw)

### TL;DR

The project uses a local Gateway to connect models and channels; this guide treats it as an implementation comparison.

### Editorial judgment

| Dimension | Reading judgment |
| --- | --- |
| Central question | How can a proactive assistant connect models and everyday communication channels? |
| Evidence and scope | Project functionality is not GUM research evidence, nor proof that every channel and permission default is safe. |

### Domain background

Connecting an assistant to communication channels adds both information and externally consequential actions.

### Intermediate guide

**Method.** A Gateway manages the assistant and enabled channels, connects configured models, and receives or presents assistance through those channels.

**Evidence and result.** Public code illustrates a multi-channel personal-assistant architecture; this guide cites no benchmark or privacy certification for it.

### Deeper points

- A local Gateway and remote models have different data boundaries; local execution does not imply all data stays on-device.
- Channels add external input and outbound actions, requiring source-trust and sending-permission checks separately.

### Reviewer’s one-line verdict

Understand channels and permissions before increasing proactivity.

### Your take-away

List enabled channels, data, and actions and check permissions and disable controls individually.

## Where it sits in the course

Lecture 19 moves the agent's starting point from instructions to observations, and it is the last regular lecture. The course ends with the Final Project Demo Day on Dec 9; the [finale guide](/posts/ai/2026-09-10-stanford-cs329z-demo-day-frontiers-en) covers the Demo Day arrangements and treats open problems in multimodal, web and computer-use agents as extended reading.

## Course material for this lecture

- Official slides: not yet public (as of 2026-12-01)
- Assigned reading: Shaikh et al., "Creating General User Models from Computer Use" (digested here)
- Additional readings: Shaikh et al., "Learning Next Action Predictors from Human-Computer Interaction"; Steinberger, "OpenClaw" (both digested here)
- Schedule: [CS329Z site](https://cs329z.stanford.edu/)

## Course video sources

- Recording: [Proactive AI Agents: When Should AI Act on Its Own? | Stanford CS329Z Lecture 16 with Diyi Yang](https://www.youtube.com/watch?v=qGPH0rxoBwE) (Stanford Online channel, published 2026-12-04, about 62 minutes). The YouTube title does not count guest sessions and numbers this series' Lecture 19 as Lecture 16; the Dec 2 row of the official schedule links to this video.
- [Full course playlist](https://www.youtube.com/playlist?list=PLPRcF5HR02_U), [official course / lecture source](https://cs329z.stanford.edu/)
- This post follows the official schedule and assigned readings; it was not checked against the recording's captions.
- Checked: 2026-12-07.

## Update log

- 2026-12-08: URL renumbered to match the official CS329Z schedule (old: `lecture-18-proactive-agents`). The old address redirects here.
- 2026-12-07: Stanford Online has published this lecture's recording (up on Dec 4; the official schedule now links to it), so the status is now Videos included, the player is embedded, and the video-source section is rewritten. The post still follows the official schedule and assigned readings and was not checked against the recording's captions.


- 2026-12-01: The course site added two guest sessions on Nov 9 and Nov 16, so this lecture moved to Wed Dec 2, is inferred to be Lecture 19, and is now officially titled Personal Agents; Dec 2 no longer has a frontiers lecture and the course ends with the Dec 9 Final Project Demo Day. Updated the dates, lecture numbers and next-post pointer, and removed the peer-review reminder tied to the old date.
- 2026-11-28: Rechecked the video sources live. Stanford Online is publishing this course's recordings, but the lectures in this post are not up yet; the status is unchanged and only the check date was updated.
- 2026-11-09: Rechecked the video sources live; the official pages and public channels are unchanged, so only the check date was updated.
- 2026-10-29: The series moved from one post per week to one post per lecture. This post now holds Lecture 18 (Mon Nov 30), previously part of the "Week 11: from waiting for instructions to acting first" guide; earlier entries below predate the split.
- 2026-10-23: Rebuilt the guide around source status, mechanisms, a worked scenario, and answer criteria; separated detailed assigned readings from lecture preparation.
- 2026-10-23: Added diagrams and comparison tables where useful for the existing explanation; this visual update does not reverify numerical results, schedules or research claims.
- 2026-10-10: Added explicit video status and checked recording sources and access notes.
- 2026-09-12: Made the Week 10 Thanksgiving recess explicit in the series map and course-material checklist so the Week 9-to-11 jump no longer looks like a missing post.
- 2026-10-10: Rechecked video status. The official Logistics page says recordings require logging into the course Canvas, opening the entry confirmed the sign-in wall, and no public recording was found; the status is now sign-in required.

## References

- On this site: [Lecture 18: Coding & Software Agents](/posts/ai/2026-09-10-stanford-cs329z-lecture-18-coding-agents-en), [Finale: Final Project Demo Day and extended frontier topics](/posts/ai/2026-09-10-stanford-cs329z-demo-day-frontiers-en), [Stanford CS329Z course overview](/posts/ai/2026-08-21-stanford-cs329z-engineering-ai-agents-en)
- Course: [CS329Z schedule](https://cs329z.stanford.edu/)
- Sources: [Shaikh et al., Creating General User Models from Computer Use, UIST 2025](https://arxiv.org/abs/2505.10831), [Shaikh et al., Learning Next Action Predictors from Human-Computer Interaction](https://arxiv.org/abs/2603.05923), [GUM project page and open-source package](https://generalusermodels.github.io/), [Horvitz, Principles of Mixed-Initiative User Interfaces, CHI 1999](https://dl.acm.org/doi/10.1145/302979.303030)
