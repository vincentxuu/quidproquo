---
title: "Pricing Watch｜OpenAI closes self-serve fine-tuning on Dec 15: no new jobs, no job history, existing tuned models keep serving"
date: 2026-12-14
category: daily
type: digest
tags: [ai-agent, pricing, daily, openai]
lang: en
description: "OpenAI's deprecations page confirms the self-serve fine-tuning API and the Fine-tuning tab in the Platform dashboard shut down on 2026-12-15, about three weeks earlier than the January 6, 2027 cutoff. Already-tuned model IDs keep serving through Chat Completions and Responses until their base model is retired"
tldr: "OpenAI stops accepting new self-serve fine-tuning jobs on 2026-12-15 and removes the Fine-tuning tab, three weeks ahead of the old 2027-01-06 date. After that, job status and history are gone from the dashboard and API, but already-tuned model IDs keep serving until their base model retires."
series:
  name: "AI Pricing Watch"
  order: 54
---

> :globe: [中文版](/posts/daily/2026-12-14-pricing-openai-fine-tuning-self-serve-shutdown)

## Summary

OpenAI updated its self-serve fine-tuning timeline on the official deprecations page. New self-serve jobs stop on 2026-12-15 and the Fine-tuning tab leaves the Platform dashboard. The old cutoff was 2027-01-06, so this is about three weeks earlier. No token price moved. The whole product line is retiring in steps: new organizations lost access in May, idle organizations in July, and now everyone. Tuned models keep running, but retraining a new version stops tomorrow.

## Before and after

No per-token price changed. What changed is availability and dates.

| Item | Before | After | Change | Effective |
|---|---|---|---|---|
| Cutoff for new self-serve jobs | 2027-01-06 | 2026-12-15 | About 3 weeks earlier | 2026-12-15 |
| Fine-tuning tab in Platform | Available | Removed | Retired | 2026-12-15 |
| `/v1/fine_tuning/jobs` and subpaths | Create, look up, list events and checkpoints | Unavailable | Retired | 2026-12-15 |
| Checkpoint permissions API (`/checkpoints/{...}/permissions`) | List, grant, revoke across projects | Unavailable (existing permissions stay) | Retired | 2026-12-15 |
| `/alpha/graders/run`, `/alpha/graders/validate` | Run and validate standalone graders | Unavailable | Retired | 2026-12-15 |
| `/model_limits` | Retrieve training limits | Unavailable | Retired | 2026-12-15 |
| Inference on tuned models | Available | Available until the base model retires | Unchanged | Ongoing |

## Wind-down timeline

| Date | Event |
|---|---|
| 2026-05-07 | Organizations that never ran a fine-tuning job can no longer create one |
| 2026-07-02 | Organizations with no inference on a tuned model in 60 days can no longer create training jobs |
| 2026-12-15 | Self-serve fine-tuning API and the Fine-tuning tab are no longer available |

## What it means for developers and teams

### Who is affected most

Nobody benefits on price. Two groups feel it. Teams with a regular retraining cadence, such as a monthly refresh of the training data, cannot run that loop after December 15. Teams that track past jobs only in the dashboard or API lose that history: OpenAI says job status and history are unavailable after shutdown, so training, validation and result file IDs should be saved first.

### Competitive picture

OpenAI's deprecations page names no replacement for fine-tuning. It gives a timeline and backup steps, and we record only that. The practical lesson for vendor selection: a vendor-hosted customization path can disappear within a year of its retirement notice. Keep prompts, retrieval setup and evaluation sets in your own hands, and migration stays cheap.

### What to do

- If you still have a job to run, submit it before the cutoff. After that you cannot create one.
- Back up every job: save `id`, `model` (base model), `fine_tuned_model`, `training_file`, `validation_file` and the full `result_files` array. If you use checkpoints, list them and save each `fine_tuned_model_checkpoint`.
- Download the training, validation and result files you are allowed to keep, and map them back to jobs by file ID.
- Find tuned models your project can access with `GET /v1/models`. They keep serving through Chat Completions and Responses, but their lifetime is tied to the base model. Put the base model's retirement date on your migration calendar.
- If your evals rely on graders: `/alpha/graders/*` shuts down the same day, so move that logic into your own evaluation code.

## Time-sensitive notes

**Shutdown date**: 2026-12-15. The self-serve fine-tuning API and the Platform's Fine-tuning tab become unavailable. Finish backups and any last jobs before then.

**Promotion ending the same day**: Perplexity's pricing page says that through 2026-12-15 its Orchestrator API bills `perplexity/deepseek-v4.1-flash` and `perplexity/glm-5.3-flash` at $0.00 per million tokens. That passage does not state the price afterwards, so check the model rate page. It also says the listed rates for `google/gemini-3.7-flash` and `google/gemini-3.8-flash` apply through 2026-12-31.

## Takeaway

I used to read "sunset" as a model swap. Here a whole workflow step (training, job history, graders) is removed while its output stays alive: the model ID still works, but the factory that made it is gone. When you audit dependencies, ask not only which model you call but also which feature, one you can no longer operate, produced it.

## References

- [OpenAI Developers: Deprecations (self-serve fine-tuning shutdown on 2026-12-15, endpoint list and backup steps)](https://developers.openai.com/api/docs/deprecations)
- [Business Upturn: OpenAI retires the GPT-5 family and o3 from its API today (mentions the Dec 15 fine-tuning cutoff moved up from Jan 6)](https://businessupturn.com/technology/openai-retires-the-gpt-5-family-and-o3-from-its-api-today-2/)
- [Perplexity Docs: Pricing (Orchestrator API free period through 2026-12-15)](https://docs.perplexity.ai/docs/getting-started/pricing)
