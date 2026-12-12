---
title: "AI Engineer Interview Drill — 2026-12-13: Behavioral & Weekly Review"
date: 2026-12-13
category: daily
type: digest
tags: [ai-engineer-interview, daily, behavioral]
lang: en
description: "Sunday's behavioral drill: an LLM feature whose first version failed and was replaced by a simpler design, told as a STAR story, plus a review of this week's six topics from loss functions to the Context Bookmarking paper."
tldr: "AI engineer behavioral rounds increasingly ask about an LLM feature whose first version failed. A strong answer isn't about showing off agents; it's about what you measured, which complex option you dropped, why a simpler design won, and the reusable rule you left behind."
series:
  name: "AI Engineer 面試日練"
  order: 116
---

> :globe: [中文版](/posts/daily/2026-12-13-ai-interview-daily)

## This Week's Behavioral Drill

Recent interview guides keep naming one question: "Tell me about an LLM feature you shipped that didn't work at first. What did you measure?" One guide suggests preparing four behavioral stories, at least two about an AI feature: one that failed first, one where you chose the simpler option. Today we merge those two into one story.

### Story frame: a ticket-routing agent that was unstable, replaced by "classifier + retrieval"

The scenario below is invented for practice, not a real company case.

**Situation**: Your team is automating support-ticket routing. The first version, championed by your manager, is an agent that calls tools, looks up the customer's history, and then picks a team. The demo is impressive, but after two weeks of internal testing the same ticket routed twice lands in different teams, and per-ticket token cost is several times the estimate.

**Task**: In two weeks you must tell the operations lead whether to launch fully. You're assigned the evaluation, and your manager has already publicly backed the agent approach.

**Action**: You don't argue about which design is better; you quantify. First, take 300 historical tickets with human labels, run the agent on each three times, and measure run-to-run consistency and routing accuracy. Second, run the same set through a baseline of "embedding retrieval over similar past tickets plus a small classifier" and compare on the same metrics. Third, put cost and latency in the same table. When the numbers come back you don't say "the agent is bad"; you propose a compromise: routing goes through the simple path, and only tickets where the classifier's confidence falls below a threshold go to the agent, with that threshold as a tunable parameter.

**Result**: (illustrative numbers; use your own real ones in an interview) The baseline matched the agent's routing accuracy, had near-100% consistency, and cost a fraction as much; the agent is reserved for the small low-confidence slice. You also added "compare against the simplest baseline before choosing an architecture" to the team's design checklist.

### How to tell this story

- Dos: say what you gave up and why. Interviewers want judgment, not familiarity with the newest architecture.
- Dos: put something reusable in the result (baseline-first, a confidence threshold, a design checklist), not just "it eventually shipped."
- Dos: when asked "your manager backed the agent, how did you convince them?", the answer is the same data and the same metrics.
- Don'ts: don't blame the earlier version on someone. Say "we didn't have a baseline then," not "they picked wrong."
- Don'ts: don't stop at "simpler is better." Admit where the agent still adds value, or the follow-up will paint you as biased.

## Weekly Review

| Day | Topic | What we practiced | Self-rating |
|---|---|---|---|
| Mon | ML Fundamentals | Why cross-entropy rather than MSE for classification, and deriving the gradient yourself | To fill in |
| Tue | Deep Learning & NLP | Where normalization goes (Pre-LN vs Post-LN) and why RMSNorm often replaces LayerNorm | To fill in |
| Wed | ML System Design | Conversational long-query search: closing the candidate-generation gap that keyword matching leaves | To fill in |
| Thu | LLM & Agent Engineering | A RAG system with 92% offline eval that is "confidently wrong" in production; debugging by retrieval, ranking, generation | To fill in |
| Fri | Coding | Computing directly on run-length-compressed data without expanding to a billion elements | To fill in |
| Sat | Paper Reading | Context Bookmarking: making agent context compression recoverable by storing removed output externally and loading it on demand | To fill in |

One thread runs through the week: Thursday's "measure by layer before touching anything," Saturday's "compression should be recoverable," and today's "compare with a simple baseline first" are the same habit, proving the simple option isn't enough before choosing the complex one. Interviewers love to probe this.

## Next Week

The rotation stays the same (Mon ML Fundamentals → Sun Behavioral), with new questions and papers. All seven weights in `interview-focus.json` are currently 1, so there is no extra-practice topic. If a topic felt especially shaky, raise its weight to 2-3 in `src/data/interview-focus.json`.

## References

- [AI Engineer Interview: Rounds, Questions and How to Prepare (techinterview.coach)](https://techinterview.coach/blog/ai-engineer-interview) — prepare four behavioral stories, at least two about an AI feature, one that failed first and one where you chose the simpler option
- [What Engineering Managers Actually Ask in Hiring Loops (DataArena)](https://dataarena.dev/blog/what-engineering-managers-ask-in-hiring-loops-star-frameworks) — STAR time allocation, naming rejected options and an accepted trade-off, and common follow-up probes
- [Engineering Behavioral Interview Questions (Educatum)](https://educatum.com/interview-questions/behavioral) — what interviewers are evaluating behind each behavioral prompt, with measurable-impact cues
