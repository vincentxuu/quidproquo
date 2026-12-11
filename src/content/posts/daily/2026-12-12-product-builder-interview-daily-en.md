---
title: "Product Builder Interview Daily — 2026-12-12: Technical PM"
date: 2026-12-12
category: daily
type: digest
tags: [product-builder-interview, daily, technical-pm]
lang: en
description: "Technical PM drill: a client's network drops and they retry your API. Does the customer get charged twice? A framework for deciding which operations are safe to retry, applied to a payments API question, with Stripe's idempotency keys as the case."
tldr: "When an interviewer asks whether a retried payment API call double-charges, first separate operations that are naturally safe to retry from those that need an idempotency key. Then cover key retention, parameter matching and concurrency, and measure duplicate-charge rate and retry success rate."
series:
  name: "Product Builder 面試日練"
  order: 115
---

> :globe: [中文版](/posts/daily/2026-12-12-product-builder-interview-daily)

## Today's Topic

Technical PM interviews rarely ask you to write code, but they often ask: "The client's network dropped and they sent the request again. What happens?" The question tests whether you treat failure as normal. Retries will happen. What matters is whether the retry does the work once or twice. Today you practice that judgment and how to present it as a decision a PM owns, not something you hand off to engineers.

## Framework Cheat Sheet

### Framework 1: Can this operation be retried safely?

Sort API actions into two groups, then decide whether to add protection:

| Type | Examples | Effect of a retry | What to do |
|---|---|---|---|
| Naturally safe | GET reads, PUT of an absolute state, DELETE | Same result | Nothing extra |
| Side effects, unsafe | POST to create an order, charge a card, send a notification | May run twice | Require an idempotency key |

One line for the interview: "I first ask whether sending this call again would create a second record. If it would, it needs an idempotency key."

### Framework 2: Four design decisions for an idempotency key

1. **Who generates the key**: the client, for example a random UUID. The server uses it to recognize a retry of the same request.
2. **How long to keep it**: too short, and a late retry runs again. Too long, and storage cost grows.
3. **What if the parameters differ**: the same key with a different request body should return a clear error, so clients notice the misuse.
4. **How to handle concurrency**: if two identical requests arrive together, claim the key atomically first, then do the work. "Check, act, then save the key" leaves a gap where both requests pass.

## Today's Practice Question

### Question

"You are the PM of a payments API. Customers report that when mobile networks are flaky, their checkout sometimes charges the same order twice. What do you do?"

(Source: original question based on common technical PM interview scenarios, such as the API design and retry questions collected by Mettlespark and PracHub.)

### How to Break It Down

1. **Clarify the problem**: Is the duplicate caused by client retries or by our server resending? Which endpoint? How often?
2. **Define the users**: Shoppers are overcharged, and merchants handle refunds and complaints. Who loses the most?
3. **Analyze with a framework**: A charge is a POST with side effects, so it needs an idempotency key. Then settle the four design decisions from Framework 2.
4. **Propose a solution**: Require or strongly recommend a key on the charge endpoint, and document how to generate one. Do not force existing customers at once, to avoid breaking integrations, but have the new SDK send a key by default.
5. **Define success**: Duplicate-charge rate, success rate after retry, and share of requests that carry a key. Add guardrails such as API latency and requests wrongly flagged as duplicates.

### Sample Answer (what you could say in the interview)

> **First I confirm where the problem is.** Duplicate charges usually come from a client retrying after a timeout, when the server cannot tell it is the same request. I would check whether the cases follow timeouts, which endpoint they hit, and how often they happen.
>
> **Then I decide whether this calls for an idempotency key.** A charge is a POST with side effects, and sending it twice creates a second charge, so yes. The client sends a unique key with each charge. The server stores the result of the first attempt, and any retry with the same key returns that result without charging again. I would settle three things with engineering: how long keys are kept (Stripe keeps them at least 24 hours), what happens when the same key arrives with different parameters, and how to claim a key atomically when two identical requests arrive at once.
>
> **Finally, rollout and metrics.** I would not force existing customers at once, to avoid breaking integrations. The new SDK would send a key by default, and the docs would put it up front. I would track three numbers: duplicate-charge rate should drop to near zero, success after retry should rise, and the share of requests with a key should keep growing. I would also watch latency and false-duplicate rate, to confirm we did not trade away normal requests for safety.

### Self-Check

| Item | Covered? |
|---------|---------|
| Clarified whether duplicates come from client retries or server resends | |
| Separated naturally safe operations from those needing a key | |
| Key retention, parameter matching, concurrency | |
| Compatibility for existing customers and rollout plan | |
| Success metrics and guardrail metrics | |
| Bonus: explained why "check, act, then save" fails | |

## Today's Case

**Stripe: idempotency keys make payments safe to retry**

Stripe's API docs explain that when creating or updating an object you can send an `Idempotency-Key`, so after a connection error you can repeat the request without creating a second object or applying the update twice. The client generates the key. Stripe suggests a V4 UUID, allows up to 255 characters, and warns against using sensitive data such as email addresses as keys. In API v1, Stripe saves the status code and body of the first request, and retries with the same key return it, including 500 errors. Keys are removed once they are at least 24 hours old. The system also compares the retry's parameters with the original and returns an error if they differ, which prevents misuse. All POST requests accept keys. GET and DELETE do not need them because they are idempotent by definition.

**Interview link**: For any "what happens on retry" question, borrow this design: client-generated key, stored result, parameter comparison, and a retention window.

## Further Reading

- [API Design for System Design Interviews: REST vs GraphQL vs gRPC, Pagination, Idempotency and Versioning](https://layoffready.in/system-design/api-design.html): atomic key claiming and a five-minute interview checklist
- [Technical Product Manager interview questions in 2026, and what employers test](https://mettlespark.com/interviews/technical-product-manager): common technical PM questions and why interviewers ask them

## References

- [Idempotent requests - Stripe API Reference](https://docs.stripe.com/api/idempotent_requests): today's case, covering key generation, retention, parameter comparison and applicable HTTP methods
- [API Design for System Design Interviews](https://layoffready.in/system-design/api-design.html): Framework 2, claiming the key atomically before doing the work
- [Technical Product Manager interview questions in 2026](https://mettlespark.com/interviews/technical-product-manager): the practice question's scenario and interviewer intent
