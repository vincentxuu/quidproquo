---
title: "How Ten Products' Auto Modes Choose Models: Signals, Controls, Transparency, and Rollbacks"
date: 2026-12-14
category: ai
type: deep-dive
tags: [llm-routing, model-routing, openrouter, copilot, coding-agent, cost-optimization]
lang: en
tldr: "As of December 2026, six of ten Auto modes tell you which model actually answered; Grok Build hides it by default, and ChatGPT, Windsurf, and Kiro don't document it. Kiro's Auto can even route to models outside the admin's approved list. If you need audits, pick one that discloses; if you must lock vendors, check that your allow list actually binds Auto."
description: "Compares the Auto model selection in ChatGPT, Gemini, GitHub Copilot, Grok Build Router, Windsurf, Kiro, OpenRouter, Microsoft Foundry, Amazon Bedrock, and Alibaba Cloud Model Studio (Bailian): what signals each reads, what you can control, whether it discloses the chosen model, how it bills, and why ChatGPT pulled automatic switching back."
draft: false
series:
  name: "AI Auto Model: Automatic Model Selection and LLM Routing"
  order: 1
---

> :globe: [中文版](/posts/ai/2026-12-14-llm-auto-model-products)

As of December 2026, among ten products with an Auto mode, only OpenRouter, GitHub Copilot, and Alibaba Cloud Bailian let you restrict the candidates, see what was chosen, and avoid a separate routing fee all at once. Microsoft Foundry and Amazon Bedrock give you control and disclosure but charge a routing fee. Grok Build doesn't tell you which model it picked by default. Kiro's Auto can route to models outside the administrator's approved list. And ChatGPT, the largest consumer product, has pulled automatic switching back to Business plans and safety cases.

[Order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en) left three questions: what signals it reads, whether you can restrict its candidates, and whether it tells you what it picked. This post adds a fourth column, how it bills, and goes through each product. By the end you should be able to take a new product's Auto, work out its behavior from these four columns, and decide whether your team should turn it on and whether to lock its candidates.

## Which ten

Two consumer chat products (ChatGPT, Gemini Apps), four coding agents (GitHub Copilot, Grok Build Router, Windsurf Adaptive, Kiro Auto), and four developer APIs and clouds (OpenRouter, Microsoft Foundry, Amazon Bedrock, Alibaba Cloud Bailian). Every usage setting has a representative, the routing bases cover rules, learned routing, and community signals, and products with a history of rollbacks or rewrites are included.

The list leans toward US vendors. The only non-English product is Bailian, because its official docs answer all four columns; Chinese consumer products like DeepSeek and Doubao have only secondhand accounts that can't fill the columns, so they're out. Claude Code and Codex appear at the end as a contrast: they have no content-based Auto.

Product behavior follows each vendor's official docs as of 2026-12-14. These pages change every few weeks; check the original before you cite anything.

## How to read the four columns

- **Routing signals**: what Auto bases its decision on. Common ones are request content (task type, difficulty, whether tools are needed), system health (which models are available now), cost policy, and conversation history.
- **Control**: what users or admins can do. The most important is **whether you can restrict candidates**, that is, set an allow list so Auto chooses only among approved models. After that come modes (cost-leaning or quality-leaning) and whether you can turn it off.
- **Disclosure**: whether the response or UI shows which model actually answered. Without disclosure you can't audit it or compare it against a fixed model.
- **Billing**: charged by the model actually selected, with or without a routing fee or discount, or at a flat rate.

One more thing is tracked: **whether Auto also picks the reasoning effort**. Reasoning effort is the "how long to think" knob on reasoning models (low, medium, high, and so on). Changing effort is usually cheaper than changing models, but it does not always keep the cache: Anthropic's docs say changing `output_config.effort` can invalidate cached message blocks, and OpenAI lists reasoning effort among the settings that affect cache matching. To keep the cache you need Anthropic's per-message effort (beta) or OpenAI's `configuration_update`. The cost of caches in multi-turn conversations is order 6's topic; here it only comes up where Copilot routes "along natural cache boundaries" and OpenRouter prefers not to switch models.

## All ten in one chart

Each row is a product, with its routing signals under the name. The four columns use filled, half, and hollow. The highlighted column is "shows model," because it splits the ten into two camps.

```diagram
title: How far ten products' Auto modes go on four dimensions
desc: Ten products ordered as consumer chat, coding agents, and developer APIs and clouds. OpenRouter is full on all four columns; Copilot, Foundry, Bedrock, and Bailian disclose the chosen model; ChatGPT, Windsurf, and Kiro don't or don't document it, and Grok Build hides it by default; Foundry and Bedrock charge a routing fee.
caption: Qualitative comparison based on each vendor's official docs as of 2026-12-14. Hollow includes "not documented"; Gemini's disclosure is from Google's official community announcement. Rows are ordered consumer chat, coding agents, then APIs and clouds.
---
<svg viewBox="0 0 640 592">
  <rect class="dg-band dg-band--accent" x="360" y="12" width="80" height="508" rx="6"/>

  <text class="dg-label" x="312" y="30" text-anchor="middle" dominant-baseline="central">Restrict</text>
  <text class="dg-label" x="312" y="56" text-anchor="middle" dominant-baseline="central">pool</text>
  <text class="dg-label dg-text--accent" x="400" y="30" text-anchor="middle" dominant-baseline="central">Shows</text>
  <text class="dg-label dg-text--accent" x="400" y="56" text-anchor="middle" dominant-baseline="central">model</text>
  <text class="dg-label" x="488" y="30" text-anchor="middle" dominant-baseline="central">Picks</text>
  <text class="dg-label" x="488" y="56" text-anchor="middle" dominant-baseline="central">effort</text>
  <text class="dg-label" x="576" y="30" text-anchor="middle" dominant-baseline="central">No routing</text>
  <text class="dg-label" x="576" y="56" text-anchor="middle" dominant-baseline="central">fee</text>
  <line class="dg-rule" x1="20" y1="76" x2="620" y2="76"/>

  <text class="dg-label" x="28" y="91" dominant-baseline="central">ChatGPT</text>
  <text class="dg-sub" x="28" y="111" dominant-baseline="central">auto extra thinking (Business)</text>
  <circle class="dg-dot dg-dot--hollow" cx="312" cy="100" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="400" cy="100" r="9"/>
  <circle class="dg-dot" cx="488" cy="100" r="9"/>
  <circle class="dg-dot" cx="576" cy="100" r="9"/>
  <line class="dg-rule" x1="20" y1="122" x2="620" y2="122"/>

  <text class="dg-label" x="28" y="135" dominant-baseline="central">Gemini Apps</text>
  <text class="dg-sub" x="28" y="155" dominant-baseline="central">prompt difficulty, usage limits</text>
  <circle class="dg-dot dg-dot--hollow" cx="312" cy="144" r="9"/>
  <circle class="dg-dot" cx="400" cy="144" r="9"/>
  <circle class="dg-dot" cx="488" cy="144" r="9"/>
  <circle class="dg-dot" cx="576" cy="144" r="9"/>
  <line class="dg-rule" x1="20" y1="166" x2="620" y2="166"/>

  <text class="dg-label" x="28" y="179" dominant-baseline="central">GitHub Copilot</text>
  <text class="dg-sub" x="28" y="199" dominant-baseline="central">task complexity + live health</text>
  <circle class="dg-dot" cx="312" cy="188" r="9"/>
  <circle class="dg-dot" cx="400" cy="188" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="488" cy="188" r="9"/><path class="dg-dot" d="M488 179A9 9 0 0 0 488 197Z"/>
  <circle class="dg-dot" cx="576" cy="188" r="9"/>
  <line class="dg-rule" x1="20" y1="210" x2="620" y2="210"/>

  <text class="dg-label" x="28" y="223" dominant-baseline="central">Grok Build Router</text>
  <text class="dg-sub" x="28" y="243" dominant-baseline="central">task type &amp; complexity classifier</text>
  <circle class="dg-dot dg-dot--hollow" cx="312" cy="232" r="9"/><path class="dg-dot" d="M312 223A9 9 0 0 0 312 241Z"/>
  <circle class="dg-dot dg-dot--hollow" cx="400" cy="232" r="9"/><path class="dg-dot" d="M400 223A9 9 0 0 0 400 241Z"/>
  <circle class="dg-dot dg-dot--hollow" cx="488" cy="232" r="9"/>
  <circle class="dg-dot" cx="576" cy="232" r="9"/>
  <line class="dg-rule" x1="20" y1="254" x2="620" y2="254"/>

  <text class="dg-label" x="28" y="267" dominant-baseline="central">Windsurf Adaptive</text>
  <text class="dg-sub" x="28" y="287" dominant-baseline="central">simple vs. complex task</text>
  <circle class="dg-dot dg-dot--hollow" cx="312" cy="276" r="9"/><path class="dg-dot" d="M312 267A9 9 0 0 0 312 285Z"/>
  <circle class="dg-dot dg-dot--hollow" cx="400" cy="276" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="488" cy="276" r="9"/>
  <circle class="dg-dot" cx="576" cy="276" r="9"/>
  <line class="dg-rule" x1="20" y1="298" x2="620" y2="298"/>

  <text class="dg-label" x="28" y="311" dominant-baseline="central">Kiro Auto</text>
  <text class="dg-sub" x="28" y="331" dominant-baseline="central">undisclosed; quality bar only</text>
  <circle class="dg-dot dg-dot--hollow" cx="312" cy="320" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="400" cy="320" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="488" cy="320" r="9"/>
  <circle class="dg-dot" cx="576" cy="320" r="9"/>
  <line class="dg-rule" x1="20" y1="342" x2="620" y2="342"/>

  <text class="dg-label" x="28" y="355" dominant-baseline="central">OpenRouter Auto</text>
  <text class="dg-sub" x="28" y="375" dominant-baseline="central">11 aspects + price &amp; cache</text>
  <circle class="dg-dot" cx="312" cy="364" r="9"/>
  <circle class="dg-dot" cx="400" cy="364" r="9"/>
  <circle class="dg-dot" cx="488" cy="364" r="9"/>
  <circle class="dg-dot" cx="576" cy="364" r="9"/>
  <line class="dg-rule" x1="20" y1="386" x2="620" y2="386"/>

  <text class="dg-label" x="28" y="399" dominant-baseline="central">Microsoft Foundry</text>
  <text class="dg-sub" x="28" y="419" dominant-baseline="central">text complexity &amp; task type</text>
  <circle class="dg-dot" cx="312" cy="408" r="9"/>
  <circle class="dg-dot" cx="400" cy="408" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="488" cy="408" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="576" cy="408" r="9"/>
  <line class="dg-rule" x1="20" y1="430" x2="620" y2="430"/>

  <text class="dg-label" x="28" y="443" dominant-baseline="central">Amazon Bedrock</text>
  <text class="dg-sub" x="28" y="463" dominant-baseline="central">predicted quality gap of two</text>
  <circle class="dg-dot" cx="312" cy="452" r="9"/>
  <circle class="dg-dot" cx="400" cy="452" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="488" cy="452" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="576" cy="452" r="9"/>
  <line class="dg-rule" x1="20" y1="474" x2="620" y2="474"/>

  <text class="dg-label" x="28" y="487" dominant-baseline="central">Alibaba Bailian</text>
  <text class="dg-sub" x="28" y="507" dominant-baseline="central">content; quality- or cost-first</text>
  <circle class="dg-dot" cx="312" cy="496" r="9"/>
  <circle class="dg-dot" cx="400" cy="496" r="9"/>
  <circle class="dg-dot dg-dot--hollow" cx="488" cy="496" r="9"/>
  <circle class="dg-dot" cx="576" cy="496" r="9"/>

  <line class="dg-rule" x1="20" y1="544" x2="620" y2="544"/>
  <text class="dg-tag" x="20" y="568" dominant-baseline="central">Legend</text>
  <circle class="dg-dot" cx="100" cy="568" r="7"/>
  <text class="dg-small" x="114" y="568" dominant-baseline="central">yes</text>
  <circle class="dg-dot dg-dot--hollow" cx="152" cy="568" r="7"/><path class="dg-dot" d="M152 561A7 7 0 0 0 152 575Z"/>
  <text class="dg-small" x="166" y="568" dominant-baseline="central">partial / conditional</text>
  <circle class="dg-dot dg-dot--hollow" cx="328" cy="568" r="7"/>
  <text class="dg-small" x="342" y="568" dominant-baseline="central">no / not documented</text>
  <rect class="dg-band dg-band--accent" x="488" y="560" width="16" height="16" rx="3"/>
  <text class="dg-small" x="512" y="568" dominant-baseline="central">splits the ten</text>
</svg>
```

The evidence for each cell is in the product sections below.

## Consumer chat: ChatGPT and Gemini

### ChatGPT: automatic switching pulled back

- **Signals**: When GPT-5 launched, [OpenAI](https://openai.com/index/introducing-gpt-5/) said the router looks at "conversation type, complexity, tool needs, and your explicit intent," trained on model switches, preferences, and measured correctness. The current help page only says Business's Higher intelligence can "use additional thinking automatically while Instant is selected."
- **Control**: Per [Choosing a model in ChatGPT](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt), only Business can toggle Higher intelligence under Settings > General; Plus and Pro use the thinking-level control in the message box instead. You can't restrict candidate models.
- **Disclosure**: The message box shows the model selected for the conversation; the page doesn't say whether automatically added thinking is labeled.
- **Billing**: Within the subscription allowance, no routing fee; Higher intelligence "can count toward your reasoning allowance."

ChatGPT still switches models on its own in only two cases: safety (release notes, 2026-09-14: "ChatGPT can still switch automatically for safety purposes"), and fallback when you hit a limit. On the Pro 200 plan, for example, hitting the GPT-6 Pro limit "switches to GPT-5.6 Thinking at Medium."

### Why ChatGPT pulled automatic switching back

From the [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) and press coverage:

| Date | Event |
|---|---|
| 2025-08-07 | GPT-5 launches; ChatGPT becomes "a single auto-switching system" |
| 2025-08-08 | Sam Altman says on launch day "the autoswitcher was out of commission for a chunk of the day, and the result was GPT-5 seemed way dumber" (quoted by [TechCrunch](https://techcrunch.com/2025/08/08/sam-altman-addresses-bumpy-gpt-5-rollout-bringing-4o-back-and-the-chart-crime/)) |
| 2025-08-12 | The model picker brings back a choice of Auto, Fast, and Thinking |
| 2025-12-11 | Automatic switching to reasoning removed for Free and Go users; Instant becomes the default |
| 2026-03-17 | Auto moves under Configure in the model picker as an "Auto-switch to Thinking" toggle |
| 2026-09-14 | Automatic switching from Instant to Thinking retired globally for Plus and Pro; Higher intelligence removed on the web |

The only official reason given on 2025-12-11 was "To maximize choice," with no usage data. Two things can be read from the timeline. When the router breaks, users experience it as "the model got dumber," not "routing failed." And even when the router works, users want to decide for themselves whether to wait for a reasoning model. Both come back in orders 7 and 8.

The GPT family's tiers and later naming are covered in the site's [GPT model family](/posts/tech/2026-08-24-ai-model-family-gpt-en) post.

### Gemini Apps: Auto by default on the free plan, picking thinking level too

- **Signals**: Per [About Gemini models](https://support.google.com/gemini/answer/18648722), Auto will "select Hydrogen or a fast, lightweight model, as well as the appropriate thinking level for each prompt, while conserving your usage." It picks model and thinking level together and factors in your usage allowance.
- **Control**: Since 2026-10-09, users without a Google AI plan default to Auto and can't choose models manually ([Changes to Gemini model access and limits](https://support.google.com/gemini/answer/17004136)); paid plans can pick manually. Auto can be turned off with Smart model selection under Settings > Usage limits, after which free users get only the lightest model. No candidate restriction.
- **Disclosure**: The Gemini team's [official community announcement](https://support.google.com/gemini/thread/472706487/understanding-auto-in-the-gemini-model-picker) says the model used appears under Show thinking steps (See response details on mobile) below each response.
- **Billing**: Counts against compute-based usage limits; no routing fee.

The two Google help pages disagree. About Gemini models says Auto only chooses between Hydrogen and a lightweight model, and stronger models must be selected manually; the October change notice says prompts needing deeper reasoning "may go to Flash or Pro." The former uses the newer model names and is more likely current. To be sure, check which model the response says it used.

## Coding agents: Copilot, Grok Build, Windsurf, Kiro

### GitHub Copilot: Auto and Fusion

Copilot now has two entry points: [Auto](https://docs.github.com/en/copilot/concepts/models/auto-model-selection) and [Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion), [generally available](https://blog.github.com/changelog/2026-10-28-route-and-orchestrate-models-with-github-copilot-fusion/) since 2026-10-28. As of 2026-12, the Fusion docs list it as generally available in VS Code, Visual Studio, Copilot CLI, the GitHub Copilot app, JetBrains IDEs, Copilot in the cloud on GitHub.com, and GitHub Mobile, while the Auto docs still list Copilot in the cloud, GitHub Mobile, Visual Studio, Eclipse, and Xcode. The two lists overlap, so go by the Auto docs' rule: if the picker shows Fusion rather than Auto, that surface has switched to Fusion.

- **Signals**: Auto combines two systems: "One system tracks real-time system health and availability, while the other evaluates task complexity." The [2026-05-20 changelog](https://github.blog/changelog/2026-05-20-auto-model-selection-now-routes-based-on-your-task-in-vs-code/) lists the task dimensions as reasoning, code generation complexity, bug diagnosis difficulty, and tool orchestration. Fusion uses similar capability signals and also picks an execution pattern (single model, cascade, critique). Both say "Routing occurs along natural cache boundaries," meaning they switch models when it won't waste the cache (order 6).
- **Control**: Auto "honors all model policies set by admins" and won't pick models outside your plan, excluded by admins, or restricted by data residency. It has Efficiency, Balance, and Intelligence tiers. Fusion lets enterprise admins disable a model for Fusion only and set Fusion as the default. Fusion High and Max are limited to Pro+, Max, Business, and Enterprise.
- **Disclosure**: Hover over an Auto response to see the model used; Fusion shows the model for each step and lists models used when you hover over the effort name below the response.
- **Billing**: Charged per model used at that model's standard rate, with no routing fee. Paid plans get 10% off with Auto; Fusion is 30% off through 2026-12-31.
- **Effort**: The Fusion docs say "Reasoning effort and model choice are set per step"; the Auto docs don't mention effort, so the chart marks it half.

### Grok Build Router (formerly Cursor Auto): hidden by default

Cursor's docs now point to Grok Build, and the old Auto has relaunched as [Grok Build Router](https://docs.grok.com/build/agents-window/cursor-router.md), only on Teams and Enterprise plans. Individual plans get only Cost mode, which keeps the old logic ([Models & pricing](https://docs.grok.com/build/agents-window/models-and-pricing.md)). Cursor's earlier billing is covered in the site's [Cursor CLI analysis](/posts/ai/2026-04-02-agent-cli-cursor-en).

- **Signals**: It "runs a classifier on each agent request and routes it based on task type and complexity," choosing "the most cost-effective model that still produces comparable quality."
- **Control**: Cost, Balance, and Intelligence modes, with Balance the default for new users; admins can disable up to two modes and impose Auto. "You can't hand-pick which model handles a request," and routing is "not configurable per request." What admins can do is block models; if every routable model is blocked, requests fall back to classic Cost-mode routing.
- **Disclosure**: In Balance and Intelligence, admins can choose to display the routed model at the start of each response, but "Hidden is the default and recommended, so results are judged on their own merit rather than by model name."
- **Billing**: Cost mode draws from the weekly pool; Balance and Intelligence bill at the routed model's list price, and on team plans third-party models add a Grok Build Token Rate of $0.25 per million tokens (also charged when you pick a third-party model directly).

Grok Build represents the other camp on transparency: no name, judge the result. The cost is that you can't audit it or compare Auto against a fixed model yourself.

### Windsurf Adaptive: a flat rate

- **Signals**: Per the [Devin docs](https://docs.devin.ai/desktop/adaptive), "Simple tasks get routed to fast, efficient models. Complex tasks get routed to more capable ones." Routing also accounts for staying on the same model within a conversation to keep the cache.
- **Control**: Choose Adaptive in the model picker and it handles all subsequent messages; switch back to a specific model at any time. Disabled by default for enterprises until an admin enables it. The pool is affected by team model restrictions, but the docs don't say whether you can choose candidates.
- **Disclosure**: Not documented.
- **Billing**: On self-serve plans, a flat rate regardless of which model is chosen: per million tokens, $0.50 input, $2.00 output, $0.10 cache read. Enterprise plans are billed by the model the router selects.

A flat rate makes the bill predictable, but it also hides what routing actually chose.

### Kiro Auto: can bypass the allow list

- **Signals**: [Kiro's docs](https://kiro.dev/docs/models/) only say it will "route each task to the optimal model automatically," with "Claude Sonnet-class quality or better" for free users and "Claude Opus-class quality or better" for paid tiers.
- **Control**: The sentence in [Available models](https://kiro.dev/docs/models/available-models/) to pay most attention to in this post:

  > When Auto is enabled, it may route requests to any Active model available to the user's Kiro profile, including models outside the administrator's approved list.

  Auto stays within the profile's geography and doesn't route to experimental models, but it isn't bound by the admin's approved list. To use only approved models, the docs recommend you "block Auto and set an approved model as the default."
- **Disclosure**: The model button just shows "Auto"; the transcript names the answering model only when a fallback happens.
- **Billing**: Auto is the 1.0x baseline for credit multipliers (Claude Opus 5.5 is 2.0x, for example); no routing fee.

## Developer APIs and clouds: OpenRouter, Foundry, Bedrock, Bailian

### OpenRouter Auto: three engines and an admission

OpenRouter's Auto has changed approach three times: in 2025-01 it was [testing Not Diamond's meta model](https://openrouter.ai/blog/announcements/happy-new-year-introducing-a-new-auto-router/); on 2026-08-10 it switched to [ranking by about 30 task types and the last 7 days of community spend](https://openrouter.ai/blog/announcements/introducing-the-new-auto-router/); on 2026-11-06 it was [rebuilt from scratch](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/) around a decision model. Claims online that "OpenRouter picks models by 7-day spend" describe the August version, which is no longer current.

- **Signals**: Per the [Auto Router docs](https://openrouter.ai/docs/guides/routing/routers/auto-router), "A fast decision model rates eleven aspects of the request in one call," including task type, whether the task just changed, difficulty, whether speed matters, and whether it needs vision or codebase knowledge; it then weighs that against live prices, cache status, and benchmark results "to pick both the model and the reasoning effort." Later turns use whether the model is struggling and how much is already cached.
- **Control**: `allowed_models` "is a hard restriction" and supports wildcards; `excluded_models` takes precedence over the allow list; if everything is excluded you get a 404. `cost_tier` is low, medium, or high, defaulting to medium, which costs more than the previous generation; set low to get closer to the old behavior. Account-level defaults can be saved and locked against per-request overrides.
- **Disclosure**: The response's `model` field names the model used; with the `X-OpenRouter-Metadata: enabled` header you also get the candidates with their effort and estimated cost, plus the reason for the pick.
- **Billing**: "You pay the standard rate for whichever model is selected. There is no additional fee."

It's also restrained about switching: "It favors a change in reasoning effort when that's enough, and switches models only when the gain is worth it." Auto Code, the coding variant, starts at a higher tier and weighs speed more. OpenRouter says it scores in line with Claude Opus 5.5 on five self-chosen benchmarks while costing 74% less per task (vendor-reported; the comparison is Opus 5.5 at high effort, with data on the [router benchmarks page](https://openrouter.ai/benchmarks/routers)). The same announcement says "no router on the market beats the single best frontier model at every point on the cost and quality curve." Endpoint selection and fallback beyond routing are in the site's [OpenRouter post](/posts/ai/2026-08-22-openrouter-model-routing-en).

### Microsoft Foundry model router: three modes, plus a routing fee

- **Signals**: Per the [Foundry docs](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router) (updated 2026-11-20), the routing model is "trained by Microsoft on billions of interactions" and ranks models by the text's complexity, reasoning needs, and task type. Routing uses text only: you can send images, but they don't affect the decision.
- **Control**: Balanced (default; the cheapest model within "1–2%" of the best model's quality), Quality (ignores cost), and Cost (widens the band to "5–6%"). Admins can pick a model subset or turn Auto off. Version 2025-11-18 routes across 45 models.
- **Disclosure**: The response's `model` field names the answering model, and the deployment's Monitor tab compares your cost with single-model baselines.
- **Billing**: The selected model at its rate, plus a routing fee per million input tokens; Azure's public price API lists $0.14 for Global deployments.
- **Effort**: Not chosen for you. Your reasoning effort is passed to models that support it and dropped for those that don't.

One easy trap: "The effective context window is the smallest context window among the models in your pool." A single short-context model in the pool lowers the effective length of the whole router (order 2 uses this).

### Amazon Bedrock Intelligent Prompt Routing: two models only

- **Signals**: Per the [Bedrock docs](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html), it "predicts the response quality of each specified model in the chosen family based on the prompt."
- **Control**: You choose "exactly two models within the same family," one of which is the fallback model. As order 0 explained, this fallback is a decision anchor: it switches only when the other model's predicted quality exceeds the margin you set. The current support table lists only Amazon Nova and Meta Llama, while the pricing and product pages still use Claude as the example; check which families the console offers before building. The docs also say it's "only optimized for English prompts" and doesn't adapt to your application's data.
- **Disclosure**: The response includes the model that processed the request.
- **Billing**: Model inference at its rate, and the [Bedrock pricing page](https://aws.amazon.com/bedrock/pricing/) lists Intelligent Prompt Routing at $1 per 1,000 requests. The product page's "up to 30%" savings is vendor-reported with no conditions attached.

### Alibaba Cloud Bailian smart routing: labels the actual model, currently free

- **Signals**: Per the [Bailian docs](https://help.aliyun.com/zh/model-studio/model-routing) (in Chinese), the routing service dynamically analyzes request content and matches the most suitable model from the candidate set.
- **Control**: Choose a strategy at creation: quality-first (the strongest model in the set) or cost-first (lighter models above a quality floor); the candidate set needs at least two models. Routing model versions are published by the platform, currently `model-router-20260908` and `model-router-20261210`, and don't auto-upgrade; you edit the config to move. Text only, in the Beijing and Singapore regions.
- **Disclosure**: The response's `model` field is the model that actually ran; the console shows estimated savings, but monitoring only shows the auto-model layer.
- **Billing**: By the model actually routed to; the docs say the routing service itself is currently free, and on failover only the successful model is billed.
- **Effort**: Not chosen for you. `reasoning_effort` and `enable_thinking` are filters on the candidates: with `reasoning_effort` set, it routes only to models that support it.

Volcano Engine Ark's [smart model routing](https://www.volcengine.com/docs/82379/1828788) (in Chinese) is similar: it picks by task type, complexity, and cost preference, labels the actual model in the response, and doesn't charge for routing during its beta. The newer version has you name a baseline model first, then decide whether to route toward lower cost or higher quality.

## Transparency and governance: the two things to check first

Put the ten side by side and the differences cluster in two places.

**Disclosure splits into two camps.** OpenRouter, Copilot, Foundry, Bedrock, Bailian, and Gemini tell you which model answered. Grok Build hides it by default so results speak for themselves; ChatGPT, Windsurf, and Kiro don't document it. Without disclosure, nothing in the later posts works: you can't compare against a fixed model (order 5) or tell whether a quality drop came from routing (order 7).

**Whether an allow list binds Auto varies.** OpenRouter's `allowed_models` is a hard restriction, Copilot honors admin policy, Foundry lets you pick a model subset, and Bedrock and Bailian only ever choose among candidates you set. Kiro is the exception: Auto can route outside the approved list, and the only way to limit it is to block Auto entirely. For companies with vendor approval processes, this column matters more than savings rates.

Savings rates aren't ranked here: each vendor's figure comes from its own data against a different baseline (the strongest model, random, the previous version), so putting them in one table would mean nothing. Order 5 covers how to measure on your own traffic.

## Contrast: Claude Code and Codex, without Auto

[Claude Code](https://code.claude.com/docs/en/model-config) has no content-based Auto. It switches models automatically in three ways, none based on request content: `opusplan` uses Opus in plan mode and Sonnet for execution, switching by phase; a fallback model chain moves to the next model when the primary is overloaded or unavailable, and "The switch lasts for the current turn only"; and when a safety classifier (cyber, bio) flags a request, it moves to a fallback model, and the session stays there afterward. Codex has no Auto either; [issue #34278](https://github.com/openai/codex/issues/34278), requesting a "Per-thread Auto mode that routes both model and reasoning effort," is still open.

These two represent another choice: let users or config files assign models by role. The site's [model catalog and per-role routing](/posts/ai/2026-08-30-coding-agent-model-catalog-routing-en) post covers that static approach, and [Agent CLI subscription plans compared](/posts/ai/2026-04-02-agent-cli-subscription-multi-model-routing-en) covers subscriptions and manual switching across CLIs.

## One bug-fixing session, three Autos

Back to order 0's scenario: an engineer fixing a bug in a coding agent, multi-turn, calling tools, editing files.

| | Copilot Fusion (VS Code) | Grok Build Router (Teams, Balance) | OpenRouter Auto Code (API) |
|---|---|---|---|
| How each turn is chosen | Model and effort per step, keeping the main conversation on one model where possible | A classifier by task type and complexity; not configurable per request | Scored every turn; prefers changing effort over switching models |
| What you can see | The model for each step | Nothing by default; admins can switch to Displayed | The `model` field; metadata shows candidates and reason |
| The bill | Each model at standard rate, 30% off through end of 2026 | The routed model's list price, plus $0.25 per million tokens for third-party models | The selected model's standard rate, no routing fee |
| Watch out for | When Cascade discards a draft, file edits it made aren't undone | You can't audit the actual model | Default tier costs more than the previous generation; set low if needed |

All three build "don't switch models often" into the design, because switching models in a long agent conversation means rebuilding the cache. Order 6 does that math.

## Deciding whether to turn it on, and whether to lock it

Given a new product's Auto, check the four columns:

1. Do the docs say what signals it reads? An Auto that only watches health won't save you money; it just finds an available model.
2. Does your allow list bind it? If your company has an approved list, getting this wrong means you can't turn it on.
3. Does the response carry the actual model? Without it you can't audit or compare to a baseline.
4. How is it billed? Add any routing fee to per-request cost; for flat rates, compare actual usage against what you'd pay picking a model directly.

The last step is the baseline: on your own traffic, over the same period, compare Auto against always using a cheap model and always using a strong one, on both cost and quality. OpenRouter itself advises, "If you know the model that works best for your specific work, keep using it."

## Self-check

How would you handle each requirement?

- (a) You must be able to audit which model produced every response.
- (b) Your company has approved models from only two vendors.
- (c) The budget is fixed, and some quality loss is acceptable.

Answers:

- (a) Pick one that discloses: Copilot's hover and Fusion's per-step display, OpenRouter's `model` field and metadata, or the `model` field in Foundry and Bailian. With Grok Build, an admin has to set model visibility to Displayed, and that only applies to Balance and Intelligence.
- (b) Use OpenRouter's `allowed_models` (wildcards can lock a vendor, e.g. `anthropic/*`) or admin policies in Copilot and Foundry. Kiro's Auto bypasses the approved list, so block Auto outright.
- (c) Foundry's Cost mode, Copilot's Efficiency tier, or OpenRouter's `cost_tier: low` all lean toward cost, but measure the "always use the cheap model" baseline alongside; Auto's cost mode isn't necessarily cheaper than that.

## If you build your own

Across the ten, most products share one core: first filter out unusable models with hard constraints, then pick the cheapest qualifying model by task category or difficulty. That first version needs no labeled data; rules and semantic matching can do it, and it's easier to explain and audit. Order 2 starts there.

## Update log

- 2026-12-17: Corrected the claim that changing effort keeps the prompt cache. Per the [Anthropic prompt caching docs](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) and the [OpenAI prompt caching docs](https://developers.openai.com/api/docs/guides/prompt-caching), changing effort directly can also invalidate the cache; only per-message effort or `configuration_update` preserves it. The rest of the post was not re-verified.

## References

- [OpenAI — Introducing GPT-5](https://openai.com/index/introducing-gpt-5/) (2025-08-07)
- [OpenAI Help — ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [OpenAI Help — Choosing a model in ChatGPT](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt)
- [TechCrunch — Sam Altman addresses 'bumpy' GPT-5 rollout](https://techcrunch.com/2025/08/08/sam-altman-addresses-bumpy-gpt-5-rollout-bringing-4o-back-and-the-chart-crime/) (2025-08-08)
- [Google — About Gemini models](https://support.google.com/gemini/answer/18648722)
- [Google — Changes to Gemini model access and limits](https://support.google.com/gemini/answer/17004136)
- [Gemini Apps Community — Understanding "Auto" in the Gemini Model Picker](https://support.google.com/gemini/thread/472706487/understanding-auto-in-the-gemini-model-picker) (2026-10-13)
- [GitHub Docs — About GitHub Copilot auto model selection](https://docs.github.com/en/copilot/concepts/models/auto-model-selection)
- [GitHub Docs — About GitHub Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion)
- [GitHub Changelog — Auto model selection now routes based on your task in VS Code](https://github.blog/changelog/2026-05-20-auto-model-selection-now-routes-based-on-your-task-in-vs-code/) (2026-05-20)
- [GitHub Changelog — Route and orchestrate models with GitHub Copilot Fusion](https://blog.github.com/changelog/2026-10-28-route-and-orchestrate-models-with-github-copilot-fusion/) (2026-10-28)
- [Grok Build — Grok Build Router](https://docs.grok.com/build/agents-window/cursor-router.md)
- [Grok Build — Models & pricing](https://docs.grok.com/build/agents-window/models-and-pricing.md)
- [Devin Docs — Adaptive](https://docs.devin.ai/desktop/adaptive)
- [Kiro Docs — Models](https://kiro.dev/docs/models/)
- [Kiro Docs — Available models](https://kiro.dev/docs/models/available-models/)
- [OpenRouter Docs — Auto Router](https://openrouter.ai/docs/guides/routing/routers/auto-router)
- [OpenRouter — Introducing the New Auto and Auto Code Routers](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/) (2026-11-06)
- [OpenRouter — Model Routing Powered by Wisdom of the Market](https://openrouter.ai/blog/announcements/introducing-the-new-auto-router/) (2026-08-10)
- [OpenRouter — Happy New Year! Introducing a new Auto Router](https://openrouter.ai/blog/announcements/happy-new-year-introducing-a-new-auto-router/) (2025-01-01)
- [OpenRouter — Model routing benchmarks](https://openrouter.ai/benchmarks/routers)
- [Microsoft Learn — What is model router in Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router)
- [AWS — Understanding intelligent prompt routing in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html)
- [AWS — Amazon Bedrock pricing](https://aws.amazon.com/bedrock/pricing/)
- [Alibaba Cloud Model Studio — Smart routing](https://help.aliyun.com/zh/model-studio/model-routing) (in Chinese)
- [Volcano Engine Ark — Smart model routing](https://www.volcengine.com/docs/82379/1828788) (in Chinese)
- [Claude Code Docs — Model configuration](https://code.claude.com/docs/en/model-config)
- [openai/codex issue #34278 — Per-thread Auto mode](https://github.com/openai/codex/issues/34278)
- On this site: [GPT model family](/posts/tech/2026-08-24-ai-model-family-gpt-en), [Cursor CLI Complete Analysis](/posts/ai/2026-04-02-agent-cli-cursor-en), [OpenRouter: One API Key for Multi-Model, Multi-Provider LLM Routing](/posts/ai/2026-08-22-openrouter-model-routing-en), [Learning Design from Mature Coding Agents (35): Model Catalogs and Per-Role Routing](/posts/ai/2026-08-30-coding-agent-model-catalog-routing-en), [Agent CLI Subscription Plans Compared](/posts/ai/2026-04-02-agent-cli-subscription-multi-model-routing-en)
