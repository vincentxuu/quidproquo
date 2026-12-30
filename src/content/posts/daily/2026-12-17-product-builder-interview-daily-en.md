---
title: "Product Builder Interview Daily — 2026-12-17: AI Product Design"
date: 2026-12-17
category: daily
type: digest
tags: [product-builder-interview, daily, ai-product]
lang: en
description: "AI Product Design practice: design an AI reply-drafting feature for a clinic front desk, focusing on risk-based human oversight and avoiding rubber-stamp review."
tldr: "For AI product questions, ask which outputs are risky first, then choose full review, review by exception or sampling by risk, and design review so evidence is visible and rejecting is as easy as approving. Measure how many errors review catches, not how many approvals happen."
series:
  name: "Product Builder Interview Daily"
  order: 120
---

> :globe: [中文版](/posts/daily/2026-12-17-product-builder-interview-daily)

## Today's topic

AI product design questions are not about wiring up a model. They ask how the product lets people use a model safely when it will sometimes be wrong. Interviewers usually look for three things: how you decide when a human steps in, how you show uncertainty, and whether users have a path forward after an error. Answering "add human review" invites follow-ups: what does the reviewer see, do they have time, can they say no?

## Core frameworks

### Framework 1: Human-AI task allocation (who looks, based on risk)

Osama Ali splits human-in-the-loop design into five questions: when a human is needed, who reviews, what they see, how they approve or send back, and how you know oversight works. The first can be answered with this table.

| Model | How it works | Suited for |
|---|---|---|
| Review everything (human in the loop) | A human approves each output before it takes effect | High stakes, low volume |
| Review by exception (human on the loop) | The AI acts; humans review flagged items | Moderate stakes, higher volume, reliable flagging |
| Sampling | Random post-hoc checks | Low stakes, large volume, to measure quality |
| Post-hoc review with undo | The AI acts; users can review the log and reverse | Reversible actions |

Factors that raise the need for review: financial or health impact, irreversibility, external visibility, unusual input, low confidence, sensitive contexts, regulation, and new or recently changed systems.

### Framework 2: Trust calibration

Google PAIR says users should not trust an AI system completely. The goal is calibrated trust: people rely on the system when it is likely right and use their own judgment when it is not. The interview framing summarized by Natively breaks trust into ability (the job gets done), reliability (it does so consistently) and benevolence (users believe it acts in their interest). Whether to show a confidence score depends on whether users can act on it; an unclear number can become alternatives such as "this might be A, B or C."

## Today's practice question

### Question

A clinic's front desk gets hundreds of patient messages a day. Design a feature that drafts replies. (Source: design exercise from Natively's AI product designer interview questions)

### How to break it down

1. **Clarify**: What kinds of messages are there? Rescheduling is routine; a new symptom is clinical, and the risk differs hugely. Who sends the final reply?
2. **Define users**: Front-desk staff are the reviewers; patients are affected indirectly. Staff have no clinical training, which decides what they cannot judge.
3. **Analyze**: Layer by risk. Routine messages go through review by exception; clinical messages get no draft at all, only a flag and a handoff to clinical staff.
4. **Design the review UI**: Show the source (for example, the patient's appointment record) beside the draft. Approve, edit and discard are equally easy, and rejection reasons are captured with quick tags.
5. **Define success and risk**: Track drafts sent unchanged, edited and discarded, split by message type. Risks are volume causing rubber-stamping, and unreliable confidence scores used for auto-approval.

### Sample answer (what you could say in the interview)

> **Classify first**: I would ask about the message mix. Rescheduling or confirming an address carries very different risk from a new symptom or a medication question, so I would not run everything through one flow. I would not let the AI draft clinical messages, because a confident wrong reply is the worst failure for this product. The system flags them, explains why, and routes them to someone qualified.
>
> **Routine messages**: The draft appears in an editable field with the appointment record beside it so staff can compare at a glance. Approve, edit and discard are each one action; approving must not take one step and rejecting five. Each discard gets a quick tag: wrong fact, wrong tone, missing context.
>
> **Measurement**: I would not count approvals, because that only shows someone pressed a button. I would track sent-unchanged, edited and discarded rates by message type, and periodically mix in drafts with known errors to see whether reviewers catch them. If the catch rate is low, the volume is too high or the interface is poor, and I would move to review by exception instead of asking people to be more careful.

### Self-check

| Item | Mentioned? |
|---------|---------|
| Classify messages by risk; no drafts for clinical ones | |
| Explain how to choose a review model (full, exception, sampling) | |
| Review UI shows evidence; rejecting is as easy as approving | |
| Name rubber-stamp risk and countermeasures (volume caps, seeded errors) | |
| Success metrics use catch and edit rates, not approval counts | |
| Bonus: validate confidence scores before routing on them | |

## Today's case

**Microsoft: Guidelines for Human-AI Interaction**

The guidelines come from a 2019 CHI paper in which the team tested 18 guidelines with 49 design practitioners against 20 AI products. Microsoft's HAX Toolkit groups its design library by moment: first use, during interaction, when the system is wrong, and over time. The guidelines include making clear what the system can do and how well, supporting efficient invocation, dismissal and correction, and scoping services when in doubt while making clear why the system did what it did.

**Interview link**: For "evaluate or improve this AI feature" questions, pick a product you use daily, name two guidelines it follows and one it breaks, and say how you would fix it. That is more convincing than reciting the list.

## Further reading

- [Human-in-the-Loop Design: Approvals and Review Flows That Actually Work](https://os3li.com/blog/human-in-the-loop-design-approvals-review/) — when humans are needed, review UI design, preventing rubber-stamping
- [AI Product Designer Interview Questions | Natively](https://heynatively.com/interview-questions/ai-product-designer) — questions and strong-answer points on confidence, error recovery and trust calibration
- [Human-in-the-loop AI needs more than an "Approve" button](https://uxdesign.cc/human-in-the-loop-ai-needs-more-than-an-approve-button-682a1b9e45d3) — the search snippet discusses design's role in human-agent interaction; the full text could not be read this run

## References

- [Human-in-the-Loop Design: Approvals and Review Flows That Actually Work](https://os3li.com/blog/human-in-the-loop-design-approvals-review/) — Framework 1 review models, factors raising review need, rubber-stamp countermeasures
- [AI Product Designer Interview Questions | Natively](https://heynatively.com/interview-questions/ai-product-designer) — Framework 2, the practice question and today's case (including the Microsoft guideline figures)
- [Human-in-the-loop AI needs more than an "Approve" button](https://uxdesign.cc/human-in-the-loop-ai-needs-more-than-an-approve-button-682a1b9e45d3) — further reading; search snippet only
