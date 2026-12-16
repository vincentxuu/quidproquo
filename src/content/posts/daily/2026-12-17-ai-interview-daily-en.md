---
title: "AI Engineer Interview Drill — 2026-12-17: LLM & Agent Engineering"
date: 2026-12-17
category: daily
type: digest
tags: [ai-engineer-interview, daily, llm-engineering]
lang: en
description: "Thursday's slot is LLM & Agent Engineering: a refund-issuing support agent drills human approval, checkpoints, idempotency and guardrails into one safe action pipeline, plus the biases of LLM-as-judge."
tldr: "For an agent that moves real money, safety cannot rest on the prompt alone: put high-risk actions behind an interrupt that waits for a human, and persist state with a checkpointer. On resume the whole node reruns, so side effects must come after the interrupt or carry an idempotency key."
series:
  name: "AI Engineer 面試日練"
  order: 120
---

> :globe: [中文版](/posts/daily/2026-12-17-ai-interview-daily)

## Today's Topic

Thursday is LLM & Agent Engineering. Last Thursday covered locating a RAG failure in production layer by layer. Today covers the other classic agent problem: it does not just answer, it acts, by issuing refunds, sending emails or editing orders.

This shows up in "design a support assistant" design rounds. The interviewer is less interested in which framework you pick than in how costly a wrong action is, what stops it, and whether a retry can do the thing twice.

## Core Concepts

### Put high-risk actions behind human approval

In LangGraph-style frameworks you call `interrupt(payload)` inside a node: the run pauses, the payload goes back to the caller, and `Command(resume=value)` continues on the same thread. Add that this needs a checkpointer, because the paused state has to be stored somewhere.

### A checkpointer saves a snapshot at every super-step boundary

Snapshots are grouped by `thread_id`, which is what enables multi-turn memory, human pauses, failure recovery and time travel (forking from a past snapshot). Use `InMemorySaver` for tests and the SQLite or Postgres savers in production.

### On resume, the whole node reruns

This is the follow-up most likely to catch you. If a node sends an email and then calls `interrupt()`, the whole node runs again after approval and the email goes out twice. There are two fixes: put the side effect after the interrupt in its own node, or check an idempotency key first and skip if it was already handled.

### Guardrails sit on both the input and the output side

Items that commonly appear in AI engineer question banks include prompt injection defense, PII masking, toxic content filtering and output schema validation, with tools such as NeMo Guardrails and Guardrails AI. Do not just list names; say which stage each one covers: the input side catches injection and personal data, the output side catches malformed or inappropriate output. For agents, add tool permissions: what a guardrail cannot stop, the tool should simply be unable to do.

### LLM-as-a-judge has biases, so admit them first

Common biases when a model grades are position bias (favoring the answer listed first) and self-preference (favoring answers from the same model). Countermeasures: rerun with the order swapped, use a different model as judge, and keep a human-labeled set as the baseline.

## Today's Practice Question

### Question

Design a customer support agent that can refund customers up to 5,000 (local currency). How do you make sure it cannot be talked into bad refunds, and cannot double-refund through retries or resume? How do you judge it safe enough before launch?

**Source**: self-written, modeled on the common "design a support assistant" round and LangGraph question banks　**Difficulty**: Advanced　**Round**: system design

### How to break it down

1. **Clarify first**: Is a refund reversible? Are there amount tiers? Who may approve? Are customer messages and ticket content untrusted input?
2. **Build a framework**: input guardrail → agent planning → policy check → human approval → execute refund, each layer able to block on its own.
3. **Go deep**: resume semantics after approval and idempotency; least-privilege tools (the agent can only file a refund request, never call the payment API directly).
4. **Close**: evaluate with an offline set plus red-team cases, then describe monitoring and rollback.

```flow-diagram
{
  "title": "Four gates for a refund agent",
  "lang": "en",
  "width": 600,
  "height": 470,
  "nodes": [
    {"id": "in", "label": "Input check\ninjection, PII", "x": 300, "y": 50, "w": 170, "h": 60},
    {"id": "plan", "label": "Agent plans\nfiles refund request", "x": 300, "y": 160, "w": 170, "h": 60},
    {"id": "human", "label": "interrupt\nwait for human", "x": 300, "y": 270, "w": 170, "h": 60, "tone": "accent"},
    {"id": "pay", "label": "Execute refund\nidempotency key", "x": 300, "y": 380, "w": 170, "h": 60}
  ],
  "edges": [
    {"from": "in", "to": "plan", "step": 1},
    {"from": "plan", "to": "human", "step": 2},
    {"from": "human", "to": "pay", "step": 3}
  ],
  "steps": [
    "Input check blocks injection and personal data; the agent can only file a refund request.",
    "High-risk requests pause at interrupt, with state saved in the checkpointer.",
    "After approval the refund runs in its own node with an idempotency key, so a rerun on resume cannot charge twice."
  ],
  "caption": "Simplified: policy check, rejection branch and audit log omitted."
}
```

### Sample answer (how you could say it in the interview)

> **Limit capability first**: The agent gets only a "file a refund request" tool and cannot call the payment API. Customer messages and ticket content are untrusted input, so the input side runs prompt injection and PII checks before the model sees them. Even if the model is talked into something, the worst case is one extra pending request.
>
> **Then approval and resume**: Small, policy-compliant refunds under 5,000 can auto-approve; the rest pause at `interrupt` for a human, with state in a Postgres checkpointer keyed by thread_id per ticket. Because the whole node reruns on resume, the refund lives in its own node after approval, and I build an idempotency key from the ticket ID plus amount so the payment side returns the earlier result for a repeated key.
>
> **Finally evaluation**: Before launch I prepare an offline set with normal refunds, over-limit requests, duplicates and injection attempts, and check whether the agent files requests it should not. When an LLM judges, I rerun with the order swapped and sample for human review. After launch I watch the rejection rate and idempotency-key hits, and if anything looks off I switch auto-approval off so everything goes to a human.

### Self-check

Use this table to see whether your answer missed key points:

| Item | Mentioned? |
|---------|---------|
| Least-privilege tools: the agent files requests, never moves money directly | |
| Interrupt plus checkpointer for human approval of high-risk actions | |
| The whole node reruns on resume; side effects after interrupt or with an idempotency key | |
| Guardrails on both sides (injection, PII, schema validation) | |
| Evaluation: offline set plus red-team cases, and LLM-as-judge bias handling | |
| Bonus: rejection-rate monitoring, one-switch kill for auto-approval | |

## Further Reading

- [LangGraph Interview Questions (2026) (CoPilot Interview)](https://copilotinterview.com/blog/langgraph-interview-questions) — source for interrupt, checkpointers and the "email sent twice after approval" question.
- [Accenture AI Engineer Interview Questions & Guide 2026 (Dataford)](https://dataford.io/interview-guides/accenture/ai-engineer) — lists the LLM-as-judge biases and guardrail tools the interview covers.
- [AI System Design (amitshekhariitbhu)](https://github.com/amitshekhariitbhu/ai-system-design) — a study map covering agents, guardrails, prompt injection and agent evaluation.

## References

- [LangGraph Interview Questions (2026): 28 Questions on State, Reducers, Send and Command](https://copilotinterview.com/blog/langgraph-interview-questions) — interrupt and Command(resume), what a checkpointer saves, node rerun on resume and idempotency keys.
- [Accenture AI Engineer Interview Questions & Guide 2026 | Dataford](https://dataford.io/interview-guides/accenture/ai-engineer) — LLM-as-a-judge position and self-preference bias, guardrail items and tools (from the search summary; the page itself returned 429).
- [GitHub - amitshekhariitbhu/ai-system-design](https://github.com/amitshekhariitbhu/ai-system-design) — chapter scope for agents, guardrails, prompt injection and agent evaluation (only the table of contents and search summary were read).
- [AI Engineer: 2026's Fastest-Growing Job Title | Natively](https://heynatively.com/blog/ai-engineer-fastest-growing-job) — the "design a support assistant" design round in AI engineer loops.
