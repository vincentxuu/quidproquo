---
title: "Pricing Watch｜gemini-3.5-flash now routes to 3.6 Flash with three breaking changes, and 3.6 Flash doubles in price on Jan 1"
date: 2026-12-30
category: daily
type: digest
tags: [ai-agent, pricing, daily, google]
lang: en
description: "Google's deprecations page says gemini-3.5-flash is deprecated and, effective Dec 15, API requests route to gemini-3.6-flash: prefilled model turns return HTTP 400, temperature/top_p/top_k are silently ignored, and raw XML/YAML before tool calls can trigger MALFORMED_FUNCTION_CALL"
tldr: "Google's Gemini API deprecations page says gemini-3.5-flash is deprecated: the endpoint stays up but routes to gemini-3.6-flash, effective Dec 15, with three breaking changes. Prefilled model turns return HTTP 400, sampling parameters are silently ignored, and raw structured text before tool calls can trigger MALFORMED_FUNCTION_CALL. 3.6 Flash's list price doubles on Jan 1, so code still pinned to 3.5 Flash hits all of this without a single line changed."
series:
  name: "AI Pricing Watch"
  order: 58
---

> :globe: [中文版](/posts/daily/2026-12-30-pricing-google-gemini-3-5-flash-routing-breaking-changes)

## Summary of the change

Google's Gemini API deprecations page is now blunt: `gemini-3.5-flash` is deprecated and can no longer be selected in Google AI Studio. The endpoint is still alive, but API requests automatically route to `gemini-3.6-flash`, effective December 15, 2026. This is more than a model rename. The page lists three breaking changes, and two of them break or quietly change your app without any code edit.

The third-party tracker docswatch flagged the page rewrite on December 29 and rated it high impact. The official page I read does not show when it was edited, so "which day the page changed" rests on the tracker alone. The December 15 effective date comes from the official page itself. For anyone still on the old string, the second deadline is the one that bites: the routing target, 3.6 Flash, goes from $0.75/$3.75 to $1.50/$7.50 per million tokens on January 1.

## Before and after

The table includes only what the official pages state directly.

| Item | Old | New | Change | Effective |
|---|---|---|---|---|
| Requests to `gemini-3.5-flash` | Served by 3.5 Flash | Routed to `gemini-3.6-flash` | Model swapped | 2026-12-15 |
| Requests ending on a model turn (including prefills, or a model turn followed by an empty user turn) | Accepted | HTTP 400 | Hard failure | 2026-12-15 |
| In-range `temperature` and `top_p`, and `top_k` in GenerateContent | Honored | Silently ignored | Output distribution shifts quietly | 2026-12-15 |
| Out-of-range sampling values, `top_k` in the Interactions API | Previous behavior | HTTP 400 | Hard failure | 2026-12-15 |
| Raw structured text (XML, YAML) required before tool calls | Worked | May trigger `MALFORMED_FUNCTION_CALL` | Possible failure | 2026-12-15 |
| 3.6 Flash Standard input | $0.75/1M tokens | $1.50/1M tokens | ↑100% | 2027-01-01 |
| 3.6 Flash Standard output (incl. thinking) | $3.75/1M tokens | $7.50/1M tokens | ↑100% | 2027-01-01 |
| 3.6 Flash cached read | $0.075/1M tokens | $0.15/1M tokens | ↑100% | 2027-01-01 |

One caveat. For `gemini-2.5-flash` and `gemini-2.5-pro`, the deprecations page names the rate card used for billing. For `gemini-3.5-flash` it does not. "Routed calls bill at 3.6 Flash list price" is my inference, not official text. If your bill is sensitive to this, check the model column in your usage report.

## Cost estimate

**Scenario**: an agent handling 10,000 customer conversations a day (1,500 input + 500 output tokens each), 30 days, 300,000 conversations, assuming routed calls bill at 3.6 Flash list price and no caching.

| | Year-end list price | From 2027-01-01 | Monthly difference |
|---|---|---|---|
| Input cost/month (450M tokens) | $337.50 | $675.00 | +$337.50 |
| Output cost/month (150M tokens) | $562.50 | $1,125.00 | +$562.50 |
| **Total** | **$900.00** | **$1,800.00** | **+$900.00 (↑100%)** |

This only reflects the 3.6 Flash doubling. I did not find 3.5 Flash's current list price on the official pages, so there is no honest before/after against it. Thinking tokens are not counted, and real output is usually higher.

## What it means for developers and teams

### Who benefits most

Nobody. Two kinds of code are hit hardest. The first prefills a model turn to steer output, for example seeding `{` to force JSON. The second lowers `temperature` for stability. Prefills now get a 400. Sampling settings are worse: no error, but the output changes, and only an eval will catch it.

### Competitive landscape

After routing, the 3.5 Flash line sits at 3.6 Flash pricing. 3.6 Flash and 3.8 Flash share a list price, and from January 1 that price matches Gemini 4 Hydrogen's $1.50/$7.50 (see our December 19 post). On the same price page, `gemini-3.5-flash-lite` is the cheapest Flash-class option:

| Model | Input | Output | Note |
|---|---|---|---|
| gemini-3.5-flash-lite | $0.30 | $2.50 | Official price page; not on the Jan 1 increase list |
| gemini-3.6-flash (through Dec 31, 2026) | $0.75 | $3.75 | Routing target for 3.5 Flash requests |
| gemini-3.6-flash (from 2027-01-01) | $1.50 | $7.50 | Price doubles |

Units are USD per 1M tokens.

### Action items

- If your code still hard-codes `gemini-3.5-flash`: change the string to `gemini-3.6-flash` now and rerun your tests, rather than letting routing swap the model for you.
- If you prefill model turns: switch to a system instruction or structured output, as both Google's 3.6 migration guide and the deprecations page recommend.
- If you rely on `temperature`, `top_p` or `top_k` for stability: remove them, replace them with explicit rules in a system instruction, and run an eval to confirm quality holds.
- If your agent asks for XML or YAML before a tool call: read Google's "Workarounds for pre-tool text requirements" and watch the rate of `MALFORMED_FUNCTION_CALL`.
- If cost is the main concern: rerun your eval on 3.5 Flash-Lite. Its input price is one fifth of 3.6 Flash's price after January 1.

## Time-sensitive notice

**Effective dates**: 2026-12-15 (routing and the three breaking changes, already in effect); 2027-01-01 (3.6 Flash list price doubles). The official page says the endpoint stays up and routes automatically, and gives no shutdown date for `gemini-3.5-flash`, so there is no final deadline, only behavior that is already changing. Move to `gemini-3.6-flash` and see [API changes and parameter updates](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6#api-changes-and-parameter-updates).

## Takeaway

I used to treat "the endpoint stays up and routes automatically" as a gentle landing. These three changes show it is the hardest kind of migration to debug: nobody notifies you, requests still look successful, and the behavior has quietly become another model's rules. For production, a model that is clearly retired and forces a fix beats one that is swapped silently.

## References

- [Google AI for Developers: Gemini deprecations (gemini-3.5-flash deprecated, routed to gemini-3.6-flash, three breaking changes)](https://ai.google.dev/gemini-api/docs/deprecations)
- [Google AI for Developers: Gemini API pricing (3.6 Flash and 3.5 Flash-Lite prices; 3.6 Flash doubles on Jan 1)](https://ai.google.dev/gemini-api/docs/pricing)
- [Google AI for Developers: What's new in Gemini 3.6 (API changes and parameter updates)](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6)
- [docswatch: Gemini 3.5 Flash routing now brings three breaking changes (2026-12-29, third-party detection of the page rewrite)](https://docswatch.stevetoth.ai/gemini/gemini-api-deprecations/2026-12-29)
- [Pricing Watch: Gemini 3.8 Flash and 3.6 Flash double in price on 2027-01-01](/posts/daily/2026-12-19-pricing-google-gemini-3-flash-price-double-en)
