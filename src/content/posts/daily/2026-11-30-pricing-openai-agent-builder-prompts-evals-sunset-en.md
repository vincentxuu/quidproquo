---
title: "Pricing Watch | OpenAI Sunsets Agent Builder, Prompts API, and Evals the Same Day"
date: 2026-11-30
category: daily
type: digest
tags: [ai-agent, pricing, daily, openai]
lang: en
description: "OpenAI's Agent Builder, /v1/prompts, and Evals dashboard/API all sunset or go read-only on 2026-11-30 — the entire AgentKit toolchain OpenAI shipped together in October 2025. The free migration path means rewriting to the Agents SDK or switching to open-source Promptfoo; staying on a no-code UI or built-in dashboard means upgrading to a paid ChatGPT Workspace plan."
tldr: "OpenAI's Agent Builder (no-code canvas), /v1/prompts (shared prompt objects), and Evals dashboard/API all sunset or go read-only on the same day, 2026-11-30 — the whole AgentKit toolchain OpenAI launched together in October 2025. The free paths are rewriting to the Agents SDK or moving to open-source Promptfoo; keeping the no-code UI or built-in dashboard means upgrading to a paid ChatGPT Business/Enterprise/Edu Workspace plan."
series:
  name: "AI Pricing Watch"
  order: 44
---

> :globe: [中文版](/posts/daily/2026-11-30-pricing-openai-agent-builder-prompts-evals-sunset)

## Summary of Changes

On 2026-11-30, three OpenAI developer tools retire on the same day. Agent Builder, the no-code workflow canvas, is deprecated — new workflows now require the Agents SDK or ChatGPT Workspace Agents. `/v1/prompts`, the shared reusable-prompt object API, is deprecated — prompt content has to move into your own application code. The Evals dashboard, API, and graders go read-only: you can still see old results, but can't create a new eval. All three share the same notice date, 2026-06-03, giving close to six months' lead time, and all three shipped together in October 2025 under OpenAI's "AgentKit" launch. This isn't a price-table story in the usual sense, but it squarely fits this column's API sunset/deprecation scope — and three tools that used to be free inside the API Console now fork into two replacement paths with very different cost structures: one free, one requiring a paid subscription.

## Before & After

| Item | Old | New | Change | Effective |
|---|---|---|---|---|
| Agent Builder (no-code canvas) | Available, free inside API Console | Deprecated; export to Agents SDK code or convert to a ChatGPT Workspace Agent | Service moved | 2026-11-30 |
| `/v1/prompts` (shared prompt objects) | Available, OpenAI manages versions and content | Deprecated; move content into your own application code | Service moved | 2026-11-30 |
| Evals dashboard/API/graders | Available; create and run new evals | Read-only; can't create new evals, official recommendation is Promptfoo | Feature downgraded | 2026-11-30 |

## Cost Estimate

There's no $/1M-token table to compare here — the real cost difference comes down to which migration path you take.

**Scenario**: A team that both builds workflows in Agent Builder and relies on the Evals dashboard to validate new prompt versions.

| Feature | Old cost structure | New path 1 | New path 2 |
|---|---|---|---|
| Agent Builder | Free, built into API Console (pay only for tokens) | Agents SDK: free and open source, pay only for tokens, but you write and maintain the workflow code yourself | ChatGPT Workspace Agents: requires a ChatGPT Business/Enterprise/Edu plan (an added subscription cost) — you keep a no-code UI but have to buy the ticket |
| Evals | Free, built-in dashboard, create/run on demand | Promptfoo Community: free and open source, self-hosted or wired into CI, includes 10,000 red-team probes/month | Promptfoo Enterprise: custom pricing, cloud deployment and team collaboration |
| `/v1/prompts` | Free, OpenAI manages versioning and the UI | Store it in your own git repo or prompt-management tool: free, but you lose OpenAI's hosted version UI | — |

Staying at zero extra cost means stepping back from a no-code UI and a built-in dashboard to writing and self-hosting your own tools. Keeping the no-code experience and the collaboration UI means you need a ChatGPT Business-tier subscription or higher first.

## Impact on Developers and Enterprises

### Who's hit hardest

Individual developers and small teams using Agent Builder without a ChatGPT Business/Enterprise/Edu workspace take the biggest hit — their only no-extra-cost option is to rewrite the exported workflow into Agents SDK code themselves, which erases the whole point of no-code. Teams that relied solely on the built-in Evals dashboard for prompt regression testing face the same problem: after 11/30 they can't even spin up a new eval to check whether a new prompt version regressed, until they finish migrating to Promptfoo or a homegrown pipeline.

### Competitive landscape impact

Agent Builder's no-code positioning competed with platforms like Microsoft Copilot Studio and Google Agentspace for users who want to build agents without writing code. This sunset effectively hands "free no-code" over to the paid ChatGPT Workspace Agents tier, which in the short term pushes that user base in two directions: those willing to pay stay in OpenAI's ecosystem and upgrade their subscription, while those who aren't may look at other platforms that still offer a free no-code entry point.

### Recommended actions

- If you're using Agent Builder without a Workspace subscription: export your workflow to Agents SDK code today (in the canvas, select Code → Agents SDK → TypeScript or Python). This is the only path that doesn't cost more, and it only gets more rushed the closer you wait to actual shutdown.
- If your eval workflow depends on built-in Evals: switch to Promptfoo Community — open source, 10,000 free red-team probes a month — and follow the official migration cookbook step by step.
- If you're still storing shared prompts via `/v1/prompts`: move the content into your own code or a prompt-management tool now. Don't wait for this deprecated endpoint to actually shut down — deprecated status is not a guarantee of a grace period.

## Timing Alert

:warning: **Sunset date**: 2026-11-30 (today). Agent Builder, `/v1/prompts`, and the Evals dashboard/API all sunset or go read-only simultaneously. Migration guides: [Agent Builder migration guide](https://developers.openai.com/api/docs/guides/agent-builder/migrate-from-agent-builder), [Prompts migration guide](https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object), [Evals → Promptfoo cookbook](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).

## Today's Takeaway

These three endpoints didn't retire independently — they're tied together under the same notice date (2026-06-03), and checking the source turned up why: they're the same product generation. OpenAI launched Agent Builder, the new Evals, and RFT for agents together under "AgentKit" in October 2025. A little over a year later, the whole toolchain exits on the same day. Rather than tracking each deprecation notice as an isolated event, watching how many endpoints share the same notice date is a better signal for predicting what retires next.

## References

- [Deprecations | OpenAI API](https://developers.openai.com/api/docs/deprecations)
- [Agent Builder migration guide | OpenAI API](https://developers.openai.com/api/docs/guides/agent-builder/migrate-from-agent-builder)
- [Moving from OpenAI Evals to Promptfoo | OpenAI Cookbook](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo)
- [Promptfoo Pricing](https://www.promptfoo.dev/pricing)
- [OpenAI Agent Builder shutdown — CamelAI](https://camelai.com/blog/openai-agent-builder-shutdown.md)
- [Model and API Retirement Calendar — Since.dev](https://since.dev/calendar)
