---
title: "After You Click Auto: The Three Decisions Behind Automatic Model Selection"
date: 2026-12-14
category: ai
type: deep-dive
tags: [llm-routing, model-routing, llm, cost-optimization, ai-gateway]
lang: en
tldr: "Auto bundles three decisions behind one button: which model and reasoning effort to use before the call, which provider serves it, and what to switch to after a failure. For any Auto, ask what signals it reads, whether you can restrict its candidates, and whether it tells you what it picked, and remember that most routers fail to beat a single good model in independent evaluations."
description: "Series guide to AI Auto Model: the decision points inside automatic model selection (hard filters, model and reasoning effort, endpoint, failure handling, decision log), how model routing differs from endpoint routing, failover, and cascades, and which of the nine posts answers each part."
draft: false
series:
  name: "AI Auto Model: Automatic Model Selection and LLM Routing"
  order: 0
---

> :globe: [中文版](/posts/ai/2026-12-14-llm-auto-model-routing-overview)

ChatGPT, GitHub Copilot, OpenRouter, and Microsoft Foundry all offer an option called Auto (or router, or smart routing): you don't name a model, and the system picks one per request. Clicking it triggers three decisions: **which model handles this request, and with how much reasoning effort**; **which provider's endpoint serves that model**; and **what to switch to when the call fails or the answer isn't good enough**. The three run on different signals, at different moments, and fail in different ways. Lump them together and you get unanswerable questions like "did Auto make quality worse?"

This series pulls the three decisions apart and gives each part its own post. This one is the map: where each decision happens, a walk through one small team's three kinds of traffic, and what each of the nine posts answers.

## Who this is for, and the series' biases

It's written for engineers and PMs building AI applications or using coding agents daily: you call LLM APIs, you know token pricing and prompt caching, and you've faced "should we turn on Auto" or "should we build our own Auto." No routing papers assumed.

The shape of the evidence matters for how you read the numbers later:

- **Savings figures from products are almost all vendor-reported**: their own data, their own baselines, no third-party replication. They're labeled "vendor-reported" with conditions throughout.
- **Products are mostly from US vendors.** The only non-English product covered is Alibaba Cloud Model Studio (Bailian), because it has readable official documentation; Chinese consumer products have only secondhand accounts and are left out.
- **Independent evaluations mostly use single-turn public benchmarks**, not real traffic. Evidence about multi-turn conversations comes almost entirely from vendors' online experiments.

## The three decisions

| Decision | When | Based on | Examples |
|---|---|---|---|
| Model routing: model and effort | Before the call | Request content, cost policy, candidate list | ChatGPT's GPT-5 router, Copilot Auto, OpenRouter Auto |
| Endpoint routing: provider | Before the call | Price, latency, health, data policy | OpenRouter provider routing |
| Failover: what to switch to | After the call fails | Error codes, timeouts, retry budget | AgentCore gateway `targetFallback` |

**Model routing** is the subject of this series. OpenAI described ChatGPT's router in [Introducing GPT-5](https://openai.com/index/introducing-gpt-5/) (2025-08-07) as:

> a real‑time router that quickly decides which to use based on conversation type, complexity, tool needs, and your explicit intent

Most current Auto features also choose reasoning effort. The [OpenRouter Auto Router docs](https://openrouter.ai/docs/guides/routing/routers/auto-router) say it "picks a model and a reasoning effort for each request." Effort and model are two knobs on the same decision (how much compute this request deserves), so the series treats them together.

**Endpoint routing** keeps the model and switches providers. OpenRouter's [routing guide](https://openrouter.ai/blog/insights/model-routing) separates it from model routing: "Routing in OpenRouter is 2 independent decisions: which model answers the request and which provider serves that model." The site already covers this in the [OpenRouter](/posts/ai/2026-08-22-openrouter-model-routing-en) and [LiteLLM](/posts/ai/2026-08-22-litellm-gateway-en) posts; this series links there when needed.

**Failover** is a decision made only after a call fails. The [AWS Bedrock AgentCore gateway](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html) lets each route name one or two fallback destinations, triggered by status codes or connection errors, and "Once a streaming response has started, the gateway can no longer fall back." Bounded retries are covered in the site's [provider retry policy](/posts/ai/2026-08-30-coding-agent-provider-retry-policy-en) post.

### One word, two meanings: fallback

Fallback is where product docs most often trip readers up. [Bedrock Intelligent Prompt Routing](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html) has a "fallback model," but it isn't failover. It's the anchor for the decision:

> The fallback model acts as an anchor, and the routing criteria determines when to switch to the other model based on the response quality difference.

Bedrock uses the fallback model by default and switches only when it predicts the other model's response quality is higher by more than the margin you set. AgentCore's fallback switches only when the primary destination returns an error. When you see "fallback," ask whether it's decided before the call based on content, or triggered after the call fails.

### How this differs from cascades and MoE

- **A cascade** lets a cheap model answer first and escalates to a stronger model only if the answer fails verification. The decision comes **after** the call, based on answer quality, and escalated requests are paid for twice. The Cascade mode in GitHub [Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion) works this way: a small model drafts, a judge accepts or escalates.
- **MoE (mixture of experts)** is internal to a single model: the model decides which expert layers process each token. You can't see or control it from outside, and it's out of scope here.

One test sorts them: **is the decision made before the call based on content (routing), after the call based on answer quality (cascade), or only when the call fails (failover)?**

## The decision points a request passes through

Put the three decisions back into the timeline of a single request and you get the diagram below. The small tags next to each node show which post in the series covers it. The diagram plays step by step when you scroll to it; the buttons let you stop at any step.

```diagram
title: The decision points a request passes through in Auto
desc: The request first passes hard filters and gets an explicit error if no candidate qualifies; then a model and effort are chosen from content and cost policy, an endpoint is picked, and the model is called; a usable answer is returned with a decision log, while an error or failed check leads to a retry-or-switch decision that ends in an error if nothing qualifies; the next conversational turn goes back to model selection.
caption: Schematic. Tags are post numbers in the series. Order 1 compares how far each product implements this flow; order 5 evaluates whether the whole flow pays off. A retry on the same model is also drawn as going back to "pick model," because it still passes the candidate and budget checks.
step: The request first hits hard filters; with no eligible candidate it gets an explicit error and policy is not relaxed
step: After filtering, a model and reasoning effort are chosen from content signals and cost policy
step: A provider endpoint is chosen for that model, then the model is called
step: A usable answer goes back to the user, with a record of what was chosen and why
step: On an error or a failed check, decide whether to retry or switch candidates; if not, return an error
step: The next turn of the conversation goes back to model selection, now with cache and reasoning state at stake
---
<svg viewBox="0 0 640 664">
  <path class="dg-line" d="M240 30V52" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M240 144V172" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line dg-line--warn" d="M352 100H616Q624 100 624 108V568Q624 576 616 576H596" marker-end="url(#arrow-warn)" data-step="1"/>
  <path class="dg-line" d="M240 236V264" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M240 320V344" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M240 392V420" marker-end="url(#arrow)" data-step="4 5"/>
  <path class="dg-line dg-line--accent" d="M240 512V540" marker-end="url(#arrow-accent)" data-step="4"/>
  <path class="dg-line dg-line--warn" d="M352 468H420" marker-end="url(#arrow-warn)" data-step="5"/>
  <path class="dg-line dg-line--warn" d="M512 512V544" marker-end="url(#arrow-warn)" data-step="5"/>
  <path class="dg-line dg-line--warn dg-line--dashed" d="M512 424V214Q512 206 504 206H348" marker-end="url(#arrow-warn)" data-step="5"/>
  <path class="dg-line dg-line--dashed" d="M136 572H88Q80 572 80 564V214Q80 206 88 206H132" marker-end="url(#arrow)" data-step="6"/>

  <circle class="dg-dot" cx="240" cy="24" r="6" data-step="1"/>
  <text class="dg-sub" x="256" y="24" dominant-baseline="central" data-step="1">a request arrives</text>

  <g data-step="1">
    <path class="dg-box" d="M240 56L352 100L240 144L128 100Z"/>
    <text class="dg-label" x="240" y="90" text-anchor="middle" dominant-baseline="central">Any eligible?</text>
    <text class="dg-sub" x="240" y="112" text-anchor="middle" dominant-baseline="central">policy · context</text>
  </g>

  <g data-step="2 6">
    <rect class="dg-box" x="136" y="176" width="208" height="60" rx="6"/>
    <text class="dg-label" x="240" y="196" text-anchor="middle" dominant-baseline="central">Pick model + effort</text>
    <text class="dg-sub" x="240" y="218" text-anchor="middle" dominant-baseline="central">signals + cost policy</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="152" y="268" width="176" height="52" rx="6"/>
    <text class="dg-label" x="240" y="284" text-anchor="middle" dominant-baseline="central">Pick endpoint</text>
    <text class="dg-sub" x="240" y="306" text-anchor="middle" dominant-baseline="central">which provider</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="168" y="348" width="144" height="44" rx="6"/>
    <text class="dg-label" x="240" y="370" text-anchor="middle" dominant-baseline="central">Call model</text>
  </g>

  <g data-step="4 5">
    <path class="dg-box" d="M240 424L352 468L240 512L128 468Z"/>
    <text class="dg-label" x="240" y="458" text-anchor="middle" dominant-baseline="central">Answer usable?</text>
    <text class="dg-sub" x="240" y="480" text-anchor="middle" dominant-baseline="central">no error, passes</text>
  </g>

  <g data-step="5">
    <path class="dg-box" d="M512 424L600 468L512 512L424 468Z"/>
    <text class="dg-label" x="512" y="458" text-anchor="middle" dominant-baseline="central">Recoverable?</text>
    <text class="dg-sub" x="512" y="480" text-anchor="middle" dominant-baseline="central">error, budget</text>
  </g>

  <g data-step="4">
    <rect class="dg-box dg-box--accent" x="136" y="544" width="208" height="56" rx="6"/>
    <text class="dg-label" x="240" y="562" text-anchor="middle" dominant-baseline="central">Reply + decision log</text>
    <text class="dg-sub" x="240" y="584" text-anchor="middle" dominant-baseline="central">who was picked, and why</text>
  </g>

  <g data-step="1 5">
    <rect class="dg-box dg-box--warn" x="448" y="548" width="144" height="56" rx="6"/>
    <text class="dg-label" x="520" y="566" text-anchor="middle" dominant-baseline="central">Clear error</text>
    <text class="dg-sub" x="520" y="588" text-anchor="middle" dominant-baseline="central">keep policy</text>
  </g>

  <rect class="dg-chip" x="368" y="116" width="64" height="18" rx="2"/>
  <text class="dg-tag" x="400" y="125" text-anchor="middle" dominant-baseline="central">order 2</text>
  <rect class="dg-chip" x="356" y="226" width="80" height="18" rx="2"/>
  <text class="dg-tag" x="396" y="235" text-anchor="middle" dominant-baseline="central">order 1–3</text>
  <rect class="dg-chip" x="340" y="285" width="96" height="18" rx="2"/>
  <text class="dg-tag" x="388" y="294" text-anchor="middle" dominant-baseline="central">prior posts</text>
  <rect class="dg-chip" x="364" y="486" width="64" height="18" rx="2"/>
  <text class="dg-tag" x="396" y="495" text-anchor="middle" dominant-baseline="central">order 4</text>
  <rect class="dg-chip" x="528" y="398" width="64" height="18" rx="2"/>
  <text class="dg-tag" x="560" y="407" text-anchor="middle" dominant-baseline="central">order 8</text>
  <rect class="dg-chip" x="356" y="563" width="64" height="18" rx="2"/>
  <text class="dg-tag" x="388" y="572" text-anchor="middle" dominant-baseline="central">order 7</text>

  <text class="dg-edge" x="250" y="158" text-anchor="start" dominant-baseline="central" data-step="2">yes</text>
  <text class="dg-edge dg-text--warn" x="376" y="88" text-anchor="middle" dominant-baseline="central" data-step="1">no</text>
  <text class="dg-edge" x="250" y="526" text-anchor="start" dominant-baseline="central" data-step="4">yes</text>
  <text class="dg-edge dg-text--warn" x="386" y="456" text-anchor="middle" dominant-baseline="central" data-step="5">no</text>
  <text class="dg-edge dg-text--warn" x="522" y="528" text-anchor="start" dominant-baseline="central" data-step="5">no</text>
  <text class="dg-edge dg-text--warn" x="502" y="320" text-anchor="end" dominant-baseline="central" data-step="5">re-pick / escalate</text>
  <text class="dg-edge" x="70" y="380" text-anchor="end" dominant-baseline="central" data-step="6">next turn</text>
  <rect class="dg-chip" x="12" y="391" width="60" height="18" rx="2"/>
  <text class="dg-tag" x="42" y="400" text-anchor="middle" dominant-baseline="central">order 6</text>

  <line class="dg-rule" x1="20" y1="624" x2="620" y2="624"/>
  <text class="dg-tag" x="20" y="648" dominant-baseline="central">Legend</text>
  <line class="dg-line dg-line--warn" x1="76" y1="648" x2="104" y2="648"/>
  <text class="dg-small" x="112" y="648" dominant-baseline="central">reject / failure</text>
  <line class="dg-line dg-line--dashed" x1="228" y1="648" x2="256" y2="648"/>
  <text class="dg-small" x="264" y="648" dominant-baseline="central">go back, re-pick</text>
  <rect class="dg-chip" x="380" y="639" width="56" height="18" rx="2"/>
  <text class="dg-tag" x="408" y="648" text-anchor="middle" dominant-baseline="central">order N</text>
  <text class="dg-small" x="444" y="648" dominant-baseline="central">post N covers this</text>
</svg>
```

A few nodes deserve a sentence each:

- **Hard filters come before scoring.** Permissions, data region, modality, tool support, context length: anything that fails one of these is out before comparison starts. OpenRouter Auto chooses only among models "your guardrails, zero data retention, provider restrictions, and BYOK keys allow," which is this step. When everything is excluded, the right answer is an explicit error, not a quietly relaxed policy. That's order 2.
- **Picking the model and effort** is where the three method families compete (next section).
- **"Answer usable"** has two layers: no error (order 8 handles error codes and retries) and passing a quality check (only cascades do this, order 4).
- **The decision log** records the candidate list, what was picked, why, and whether a fallback happened. Without it you can't answer "is the quality drop caused by routing?" after launch (order 7).
- **The next turn** is specific to long agent conversations: switching models throws away the previous model's prompt cache and reasoning state (order 6).

## One diagram, three kinds of traffic

The series uses one running scenario: a small SaaS team's AI assistant with a pool of three models, a cheap fast S, a mid-tier M, and a frontier reasoning model L. There are three kinds of traffic:

| Traffic | Hard filters | Model and effort | On failure |
|---|---|---|---|
| Short translation and tone rewrites (single-turn, no tools) | Almost everything passes | S is usually enough; the hard part is spotting the few sentences that need M | Resend to another provider, no side effects |
| Answering customers from product docs (RAG) | When docs contain customer data, data region rules out some endpoints | A pricing lookup and a debugging question differ a lot in difficulty, so splitting pays | Safe to resend, but a wrong answer is harder to notice than an error |
| An engineer fixing a bug in a coding agent (multi-turn, tool calls) | Needs tool calls and long context, leaving only M and L | Whether to re-pick each turn involves cache and reasoning state | If a tool has already edited files, you can't blindly resend |

The same "Auto" saves money on the first kind of traffic and may cost money on the third. Every later post comes back to this table and asks what its decision does to each kind of traffic.

## Three ways to pick the model

- **Rules and semantic routing**: no labeled data needed. Filter hard first, then pick candidates by task category or semantic similarity, falling back to a strong model when classification confidence is low. The classifier can be an embedding match or a small specialized classifier like the [decision models](/posts/tech/2026-10-22-ai-model-family-decision-models-en) covered on this site. Controllable and explainable; the natural first version if you build your own (order 2).
- **Learned routing**: use preference or quality labels to learn "will the strong model beat the weak one on this request," then threshold it. The reference work is [RouteLLM](https://arxiv.org/abs/2406.18665). It can degrade on traffic that doesn't resemble its training data (order 3).
- **Cascades**: answer first, verify, escalate only if needed. The less accurate the verifier, the more it costs you (order 4).

## What Auto tries to solve, and what the evidence says

Auto promises two things: users don't need to know each model's strengths, and operators can send easy requests to cheap models to control cost. The promise is reasonable. The evidence is far more cautious than the marketing:

- **Independent evaluations: most routers don't beat simple baselines.** In [LLMRouterBench](https://arxiv.org/abs/2601.07206) (2026), the best method saved at most 31.7% while matching GPT-5's accuracy, and several routers failed to beat the best single model. [Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762) (2026-10) tested six commercial routers; none beat "pick randomly between two well-chosen models" at matched cost. Conditions: single-turn, English, public benchmark questions.
- **Vendors say so themselves.** OpenRouter's [2026-11-06 announcement of the new Auto](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/) says "no router on the market beats the single best frontier model at every point on the cost and quality curve," and advises "If you know the model that works best for your specific work, keep using it." GitHub's [Copilot Fusion post](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) (2026-12-07) says "On multi-turn conversational tasks, no workflow beat the best single model."
- **The largest consumer product pulled automatic switching back.** Per the [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes), automatic switching to reasoning models was removed for Free and Go users on 2025-12-11, and automatic switching from Instant to Thinking was retired for Plus and Pro users on 2026-09-14, leaving only switching for safety purposes.

None of this means Auto is useless. It means "better than the baseline" has to be measured on your own traffic. That's the spine of the series: **decide whether routing pays off, and if it does, how to do it without losing money.** Every post comes back to the same question: what's the baseline?

## Three questions to ask any Auto

1. **What signals does it read?** Only health and availability, or request content, task type, and conversation history?
2. **Can you restrict its candidates?** Allow lists, deny lists, cost caps? Does it respect administrators' model policies?
3. **Does it tell you what it picked?** Is there a field with the actual model in the response, or a way to see it in the UI? Without disclosure you can't audit or compare.

Order 1 applies these three questions plus "how is it billed" to ten products.

## Series map

| order | Topic | Question it answers |
|---|---|---|
| 0 | After you click Auto (this post) | What decisions does Auto make? Which post covers which part? |
| 1 | [How ten products' Auto modes choose models](/posts/ai/2026-12-14-llm-auto-model-products-en) | What signals, controls, disclosure, and billing does each use? Why did ChatGPT pull it back? |
| 2 | A first version without labeled data | How do you build an Auto that's controllable, explainable, and no worse than always using the strong model? |
| 3 | Learned routing | What does a learned router learn, and why can new traffic push it back to random? |
| 4 | Cascades | When is "answer, then verify" cheaper than predicting up front? How inaccurate can the verifier get before it costs you? |
| 5 | Is the router worth it? | How do you tell whether a router beats one fixed model, or random choice between two? |
| 6 | The cost of switching models mid-conversation | Why is re-picking every turn in a long agent session often more expensive? When should you switch? |
| 7 | From offline to real traffic | After passing offline tests, how do you confirm quality isn't quietly slipping in production? |
| 8 | Failures you can't see after launch | Which failures never show up in the error rate, and how do you spot them early? |

If you only want to decide whether to turn on Auto, read orders 1 and 5. To build one, read orders 2 through 5. Already in production? Skip to orders 6–8.

## Self-check

Which kind of decision is each of these?

- (a) After a call returns 429, the request is sent to a model from another vendor.
- (b) Auto decides the question is easy and uses a mini model.
- (c) The same model is now served by a different provider.
- (d) A small model drafts first; if the judge isn't satisfied, a large model takes over.

Answers: (a) failover, (b) model routing, (c) endpoint routing, (d) cascade. The test is timing: decided before the call based on content is routing (model or endpoint), after the call based on answer quality is a cascade, only on failure is failover. (a) switches models, but it's triggered by failure, so it's failover. Its risk is quietly moving traffic to a weaker model without you noticing, which order 8 covers.

## References

- [OpenAI — Introducing GPT-5](https://openai.com/index/introducing-gpt-5/) (2025-08-07)
- [OpenAI — ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [OpenRouter Docs — Auto Router](https://openrouter.ai/docs/guides/routing/routers/auto-router)
- [OpenRouter — How OpenRouter model routing works](https://openrouter.ai/blog/insights/model-routing)
- [OpenRouter — Introducing the New Auto and Auto Code Routers](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/) (2026-11-06)
- [AWS — Understanding intelligent prompt routing in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html)
- [AWS — Amazon Bedrock AgentCore: Model routing and fallback](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html)
- [GitHub Docs — About GitHub Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion)
- [GitHub Blog — Copilot Fusion: #1 among coding agents, at one-third the cost](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) (2026-12-07)
- [Ong et al. — RouteLLM: Learning to Route LLMs with Preference Data](https://arxiv.org/abs/2406.18665)
- [LLMRouterBench: A Massive Benchmark and Unified Framework for LLM Routing](https://arxiv.org/abs/2601.07206) (2026)
- [Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762) (2026)
- On this site: [OpenRouter: One API Key for Multi-Model, Multi-Provider LLM Routing](/posts/ai/2026-08-22-openrouter-model-routing-en), [LiteLLM: From a Python SDK to a Self-Hosted AI Gateway](/posts/ai/2026-08-22-litellm-gateway-en), [Learning Design from Mature Coding Agents (7): Provider Retry Policy](/posts/ai/2026-08-30-coding-agent-provider-retry-policy-en), [Choosing a Decision Model](/posts/tech/2026-10-22-ai-model-family-decision-models-en)
