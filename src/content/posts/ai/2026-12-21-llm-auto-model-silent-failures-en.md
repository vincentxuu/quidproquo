---
title: "Failures an LLM Router's Error Rate Can't See: Fallback Degradation, Retry Amplification, and Router Manipulation"
date: 2026-12-21
category: ai
type: deep-dive
tags: [llm-routing, model-routing, fallback, retry, observability, ai-security, cost-optimization]
lang: en
tldr: "Fallback hands a failed request to a weaker model, safety refusals come back as HTTP 200, and a few tokens prepended to a prompt can push it to the expensive model. None of these raise the error rate. Watch per-model share, fallback rate by reason, attempts per request, and each user's strong-model share instead. Retry at one layer only, with a cap of 3 attempts per request plus a 10% per-client retry ratio: in Google's SRE Book example, a per-request cap alone lets worst-case load reach nearly 3×, while adding the ratio cap holds it to about 1.1× in the general case."
description: "Failures and countermeasures after an LLM router goes to full traffic: AgentCore fallback is transparent to the caller, bills every attempt, and can't switch once streaming starts; Anthropic safety refusals return HTTP 200 and are not in the error rate; when to retry, switch models, or stop for 429, 5xx, 400, 403, refusals, and broken streams; retry budgets and 243× amplification from the SRE Book and the AWS Builders' Library; when circuit breakers and hedging apply; the router manipulation experiments and defenses in Rerouting LLM Routers and How Robust Are Router-LLMs?; a monitoring checklist for what the error rate misses, and a series wrap-up."
draft: false
series:
  name: "AI Auto Model——自動選模與 LLM 路由"
  order: 8
---

> :globe: [中文版](/posts/ai/2026-12-21-llm-auto-model-silent-failures)

Once a router is at full traffic, the most common ways it breaks don't move the error rate. The first-choice model times out, the gateway hands the request to a weaker backup, and the user gets a successful response. A safety classifier refuses, and the API returns HTTP 200. Someone prepends a particular string to a prompt, the router sends a question meant for the cheap model to the most expensive one, and the answer is still correct. The error rate shows none of this. Cost may go down or up, but quality has changed.

To see these early, change the unit you monitor from "did the request succeed" to "who answered, how many attempts, and why it switched": per-model share, fallback rate split by reason, attempts per request, refusal rate, and the share of each user's traffic that goes to the strong model. Retries and fallback also need caps: retry at one layer only, limit attempts per request, and add a cap on the overall retry ratio. In the Google SRE Book's example, limiting each request to 3 attempts still lets load during overload grow to nearly 3× in the worst case; adding a per-client cap that keeps retries under 10% of requests holds it to about 1.1× in the general case.

The rollout process in [order 7](/posts/ai/2026-12-20-llm-auto-model-online-rollout-en) showed at each step that quality stayed within the margin, and it ended on one field in the decision log: fallback. After full rollout the router stays the same, but providers, traffic, and users keep changing. A rising fallback rate in the log means the chosen model is answering less and less often, and requests are being handed to another model. This post answers: once a router is live, which failures don't show up in the error rate, and how do you design so you see them early? By the end you should be able to list the signals your router's error rate misses, and set caps on retries and fallback.

The example continues the setting from [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en): a small SaaS team's AI assistant with a model pool of a cheap, fast S, a mid-tier M, and a frontier reasoning model L, serving three kinds of traffic: short translations, document Q&A, and engineers fixing bugs in a coding agent. This post starts from an incident. One week, L's provider is unstable, and a large share of bug-fix traffic falls back to M. Mid-month the bill is lower than expected, and engineers complain in the internal channel that the agent got dumber.

## Why the error rate can't see it: fallback turns failure into success

Start with how fallback works in a gateway. In [AWS Bedrock AgentCore gateway](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html), fallback is an ordered list of destinations: up to two besides the primary. When the primary returns a configured status code (say 429 or 5xx), fails to connect, or hits a first-byte timeout, the gateway moves to the next one. The docs' example configuration (model names are illustrative) tries gpt-5.5 on Bedrock, then gpt-5.5 on OpenAI, and only if neither can serve does it "degrade to gpt-5.4". The degradation is written into the config. To the caller, all of this is transparent:

> From the calling client's perspective, fallback is transparent: the client sends one request and receives one response, from whichever destination served it.

So the moment a fallback succeeds, the error rate records a success. Back to the running example: during the week L was unstable, most bug-fix requests were completed by M. The dashboard showed a flat error rate, slightly lower latency (M is faster), and lower cost per session. It looked like a successful cost saving. The only abnormal signal was per-model share: L dropped from 90% to 40% of that traffic, and M rose from 10% to 60%. This is why order 7 said to watch per-model share and fallback rate after full rollout: they measure who answered, while the error rate only measures whether anyone did.

AgentCore's circuit breaker (temporarily skipping a destination that keeps failing) makes this more complete. The breaker is on by default. Once it opens, every request goes straight to the next destination until the gateway detects that the primary has recovered and moves traffic back. For that whole period every user is on a different model, not just the ones whose requests failed. The docs also describe the opposite case: one reason to turn the breaker off is to keep using a cheaper primary rather than failing fast to a costlier secondary. So cost after fallback can go either way, and cost alone can't tell you whether things are fine.

Two more failures stay out of the error rate:

- **Safety refusals return HTTP 200.** [Anthropic's refusals and fallback docs](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback) state that a safety classifier refusal comes back as a normal 200 response with `stop_reason` set to `refusal`, so error handlers and automatic retries don't catch it. Its first recommendation is to count refusals separately: error rates don't include them, so log every refusal and every response served by a fallback model, and alert on the gap. When a fallback model answers after a refusal, the docs also note the answer comes from that model, which might be less capable.
- **Streams fail after the 200.** [Anthropic's errors page](https://platform.claude.com/docs/en/api/errors) explains that a streaming response can fail after it has already returned 200, and the SDK doesn't retry errors inside a stream. An error rate computed from HTTP status counts these broken responses as successes.

| Failure | What the error rate shows | Signal to watch instead |
|---|---|---|
| Primary fails, falls back to a weaker model | Success | Per-model share, fallback rate by reason |
| Circuit breaker opens, all traffic on the backup | Success, latency may drop | Breaker state changes, backup model share |
| Safety classifier refusal | Success (200) | Refusal rate, share served by a fallback model after refusal |
| Stream breaks partway | Success (200) | Share of streams with no end event |
| Router manipulated, question pushed to the strong model | Success, quality may even rise | Each user's strong-model share |

The last row is covered in the manipulation section below. The first four share one requirement: you have to log "the model that actually served" and "each attempt", which are two columns in order 7's decision log. AgentCore doesn't mark in the response which destination served the request; you have to look in its routing logs. Without those two columns you can't compute a single cell of the table above.

## After a failure: retry, switch models, or stop

After a call doesn't return a usable answer you have three options: retry the same destination, switch to another destination or model, or stop and report. Each wrong choice costs something different. Retrying when you should stop wastes money and adds load to the provider. Switching when you shouldn't quietly changes quality. Resending after a side effect has happened does the same thing twice.

Separate out safety refusals first, then check side effects, then whether the error will clear on its own, and only then the budget. Refusals come first because they aren't errors: providers have their own rules for them, including what to do when a refusal cuts an answer off halfway, and the general rules below don't apply.

```diagram
title: Separate out refusals first, then check side effects, recovery, and finally the budget
desc: Decision tree after a failed call. A safety classifier refusal or policy block follows the provider's rules: Anthropic allows only fallbacks on its permitted list, an OpenAI policy block stops without resending, and tool calls in a refused response are never run. Otherwise, if streaming has started or a tool has run, don't resend automatically. If not, ask whether the error recovers on its own: rate limits, 5xx, and timeouts get a backoff retry or a switch to a qualified endpoint within the attempt count, retry ratio, and deadline. Errors that won't recover, responses with x-should-retry: false, and exhausted budgets stop and report.
caption: Illustrative. For a 429, first tell a rate limit from an exhausted quota; a quota or spend-cap 429 goes to "Stop and report". After a refusal, switch only to models you have vetted for the same safety bar; when a refusal cuts an answer off, the output produced so far is still billed.
step: First check whether this is a safety classifier refusal or a policy block
step: A refusal: follow the provider's rules; Anthropic permits listed fallbacks, an OpenAI block stops, refused tool calls never run
step: Not a refusal: check whether this call has already produced output or side effects
step: Streaming started or a tool ran: don't resend automatically; hand back to the caller
step: No side effects: decide whether the error will recover on its own
step: It will recover: check attempt count, retry ratio, and deadline
step: Within budget: retry with backoff and jitter, or switch to a qualified endpoint; each attempt is billed
step: Won't recover or budget exhausted: stop and report, don't resend
---
<svg viewBox="0 0 640 684">
  <path class="dg-line" d="M208 30V48" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M344 100H428" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M208 148V184" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line dg-line--warn" d="M344 236H372" marker-end="url(#arrow-warn)" data-step="4"/>
  <path class="dg-line" d="M208 284V320" marker-end="url(#arrow)" data-step="5"/>
  <path class="dg-line" d="M208 420V456" marker-end="url(#arrow)" data-step="6"/>
  <path class="dg-line dg-line--accent" d="M208 556V592" marker-end="url(#arrow-accent)" data-step="7"/>
  <path class="dg-line dg-line--warn" d="M344 372H480Q488 372 488 380V392" marker-end="url(#arrow-warn)" data-step="8"/>
  <path class="dg-line dg-line--warn" d="M344 508H480Q488 508 488 500V488" marker-end="url(#arrow-warn)" data-step="8"/>

  <circle class="dg-dot" cx="208" cy="24" r="6" data-step="1"/>

  <g data-step="1">
    <path class="dg-box" d="M208 52L344 100L208 148L72 100Z"/>
    <text class="dg-label" x="208" y="90" text-anchor="middle" dominant-baseline="central">Safety refusal?</text>
    <text class="dg-sub" x="208" y="112" text-anchor="middle" dominant-baseline="central">refusal · policy block</text>
  </g>

  <g data-step="2">
    <rect class="dg-box" x="432" y="56" width="192" height="88" rx="6"/>
    <text class="dg-label" x="528" y="74" text-anchor="middle" dominant-baseline="central">Follow provider rules</text>
    <text class="dg-sub" x="528" y="96" text-anchor="middle" dominant-baseline="central">Anthropic: permitted list</text>
    <text class="dg-sub" x="528" y="114" text-anchor="middle" dominant-baseline="central">OpenAI block: stop</text>
    <text class="dg-sub" x="528" y="132" text-anchor="middle" dominant-baseline="central">never run refused tools</text>
  </g>

  <g data-step="3">
    <path class="dg-box" d="M208 188L344 236L208 284L72 236Z"/>
    <text class="dg-label" x="208" y="226" text-anchor="middle" dominant-baseline="central">Already acted?</text>
    <text class="dg-sub" x="208" y="248" text-anchor="middle" dominant-baseline="central">streamed · tool ran</text>
  </g>

  <g data-step="4">
    <rect class="dg-box dg-box--warn" x="376" y="200" width="224" height="72" rx="6"/>
    <text class="dg-label" x="488" y="218" text-anchor="middle" dominant-baseline="central">Don't auto-resend</text>
    <text class="dg-sub" x="488" y="240" text-anchor="middle" dominant-baseline="central">mark as interrupted</text>
    <text class="dg-sub" x="488" y="258" text-anchor="middle" dominant-baseline="central">caller decides</text>
  </g>

  <g data-step="5">
    <path class="dg-box" d="M208 324L344 372L208 420L72 372Z"/>
    <text class="dg-label" x="208" y="361" text-anchor="middle" dominant-baseline="central">Will it recover?</text>
    <text class="dg-sub" x="208" y="381" text-anchor="middle" dominant-baseline="central">rate limit · 5xx · timeout</text>
  </g>

  <g data-step="6">
    <path class="dg-box" d="M208 460L344 508L208 556L72 508Z"/>
    <text class="dg-label" x="208" y="497" text-anchor="middle" dominant-baseline="central">Within budget?</text>
    <text class="dg-sub" x="208" y="517" text-anchor="middle" dominant-baseline="central">attempts · ratio · deadline</text>
  </g>

  <g data-step="7">
    <rect class="dg-box dg-box--accent" x="88" y="596" width="240" height="72" rx="6"/>
    <text class="dg-label" x="208" y="614" text-anchor="middle" dominant-baseline="central">Back off with jitter</text>
    <text class="dg-sub" x="208" y="636" text-anchor="middle" dominant-baseline="central">or switch qualified endpoint</text>
    <text class="dg-sub" x="208" y="654" text-anchor="middle" dominant-baseline="central">each attempt is billed</text>
  </g>

  <g data-step="8">
    <rect class="dg-box dg-box--warn" x="376" y="396" width="224" height="88" rx="6"/>
    <text class="dg-label" x="488" y="414" text-anchor="middle" dominant-baseline="central">Stop and report</text>
    <text class="dg-sub" x="488" y="436" text-anchor="middle" dominant-baseline="central">don't resend as is</text>
    <text class="dg-sub" x="488" y="454" text-anchor="middle" dominant-baseline="central">400 · 403 · quota cap</text>
    <text class="dg-sub" x="488" y="472" text-anchor="middle" dominant-baseline="central">x-should-retry: false</text>
  </g>

  <text class="dg-edge" x="386" y="88" text-anchor="middle" dominant-baseline="central" data-step="2">yes</text>
  <text class="dg-edge" x="218" y="166" text-anchor="start" dominant-baseline="central" data-step="3">no</text>
  <text class="dg-edge dg-text--warn" x="358" y="224" text-anchor="middle" dominant-baseline="central" data-step="4">yes</text>
  <text class="dg-edge" x="218" y="302" text-anchor="start" dominant-baseline="central" data-step="5">no</text>
  <text class="dg-edge" x="218" y="438" text-anchor="start" dominant-baseline="central" data-step="6">yes</text>
  <text class="dg-edge dg-text--accent" x="218" y="574" text-anchor="start" dominant-baseline="central" data-step="7">yes</text>
  <text class="dg-edge dg-text--warn" x="358" y="360" text-anchor="middle" dominant-baseline="central" data-step="8">no</text>
  <text class="dg-edge dg-text--warn" x="358" y="496" text-anchor="middle" dominant-baseline="central" data-step="8">no</text>
</svg>
```

### Gate one: safety refusals follow the provider's rules

A safety classifier refusal isn't an error and won't clear on its own, but the two providers handle it differently:

- **OpenAI**: when a policy or moderation check blocks a request (returned as a 400), stop retrying, cancel queued copies of the same request, and don't resubmit it as a new job.
- **Anthropic**: the same model will usually refuse again, so the docs describe retrying on a fallback model, limited to a permitted list. For example, the [permitted fallbacks for Claude Opus 5.5](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/fallback-models) are `claude-opus-5` and `claude-opus-4-8`, both older than the original. A refusal can arrive after a complete `tool_use` block, and you shouldn't execute tool calls from a refused response.

Refusals cost money too. Per [Anthropic's refusal pricing page](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/pricing), when the refusal happens mid-answer, the input and the output generated before the refusal are still billed, and a retry on another model is a separate charge. The fallback model has its own cache, so the retry rewrites the whole conversation into it (the cost covered in order 6). [Fallback credit](https://platform.claude.com/docs/en/build-with-claude/fallback-credit) bills the part that was already cached at the read price and can let the fallback model finish the interrupted answer, but it is in beta: both requests need the `fallback-credit-2026-07-01` beta header, and if you write your own retry you must send the `fallback_credit_token` from the refusal's `stop_details` to a permitted fallback model within 5 minutes. Anthropic's server-side and client-side fallback apply it for you.

The rule for your own router: don't treat a refusal as an ordinary error and pass it automatically to the next model on the list. As the manipulation section shows, routers already tend to send jailbreak prompts to models with weaker safeguards; automatically falling through after a refusal opens another way around them. After a refusal, switch only to models the provider permits and that you've checked meet the same safety bar, and count the refusal rate and the share served by a fallback after a refusal separately.

### Gate two: once there's output or a side effect, you can't retry transparently

The AgentCore docs are direct about this: once a streaming response has started, the gateway can no longer fall back; the caller gets the partial response plus an error and must retry. The user has already seen the first half of the answer. A different model generating from scratch won't continue that first half, and the whole thing gets billed again.

Tool calls are stricter. The [AWS Builders' Library article on timeouts and retries](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) (Marc Brooker, 2019) points out that a timeout or failure doesn't mean the side effects didn't happen, and an API with side effects isn't safe to retry unless it is idempotent (sending it again gives the same result).

Bug-fix traffic is the most likely to hit this gate. In turn five, the agent edits two files and runs the tests once; in turn six, the call to L times out. If the retry layer resends the whole conversation, including the "edit file" tool call, to M, M may edit the same spot again. A safer design gives tool execution an idempotency key or checkpoint, and after a failure resumes from the last completed tool result instead of resending the whole turn.

### Gate three: will the error clear on its own?

Only errors that clear on their own are worth retrying: rate limits (429), temporary provider errors (5xx), and timeouts. For errors that won't clear, retrying just repeats the failure:

- **400 malformed request**: the same request fails the same way every time. [OpenAI's error codes page](https://platform.openai.com/docs/guides/error-codes) says not to retry when the cause is unclear. Note that a 400 isn't always a format problem: Anthropic also returns 400 when an organization or workspace reaches a spend limit you set.
- **403 permission error**: Anthropic's 403 means the API key lacks permission for the resource. You need to change configuration; retrying won't help.
- **A quota 429**: a 429 isn't always a rate limit. A 429 from Anthropic's usage-tier monthly spend cap has no `retry-after` header and keeps failing until access resumes. OpenAI gives quota and spend-limit 429s their own error codes and states that retrying won't restore API access. Retry logic has to read the error code, not just the status code.

When retrying is appropriate, follow the provider's signals. Anthropic's SDK follows the `x-should-retry` and `retry-after` headers when present and falls back to exponential backoff otherwise. OpenAI's advice for 503 overload is likewise to stop on `x-should-retry: false`, at the deadline, or at the attempt limit.

### Gate four: budget and deadline

Even when a retry is allowed and nothing has side effects, two things remain: how many times this request has been tried and whether the overall retry ratio is over its cap, and whether the user can still wait. Deadlines should be passed down from the outermost layer: if the user will only wait 30 seconds, a third retry scheduled at second 40 is pointless.

Every attempt costs money. AgentCore's billing section says every outbound attempt counts as a gateway invocation, including the failed primary attempt before fallback; a primary skipped while the breaker is open isn't billed; and the model inference cost of each attempt is billed separately by Bedrock or the model provider. A request that succeeds after two fallbacks shows up as three charges on the gateway bill.

For how specific gateways configure fallback, see the posts on [LiteLLM](/posts/ai/2026-08-22-litellm-gateway-en) (routing, retries, and fallback configured separately), [Portkey](/posts/ai/2026-08-22-portkey-ai-gateway-en) (fallback as a strategy tree), and [OpenRouter](/posts/ai/2026-08-22-openrouter-model-routing-en) (switching models when a provider fails). For bounded retries inside a coding agent, see the [provider retry policy post](/posts/ai/2026-08-30-coding-agent-provider-retry-policy-en).

## Retry amplification: retry at one layer, with a ratio budget

The AWS article uses one word for retries: "Retries are "selfish."" A client that retries trades more of the server's time for a higher chance of success for itself. When failures are rare and brief, the trade is fine. When failures come from overload, retries add to the overload, and can keep load high even after the original problem is fixed, slowing recovery.

### Layers multiply

LLM application calls are usually stacked several layers deep: the application, the company gateway, the router, and the provider SDK, and each may have default retries. The AWS article's example is a five-layer call chain with a database at the bottom and three attempts at each layer (the article says "three retries", but 243 corresponds to three attempts per layer). When the database starts failing under load, load is amplified 243 times (3 to the 5th power), which makes recovery very unlikely. Their approach is to retry at a single point in the stack.

[Chapter 21 of the Google SRE Book, "Handling Overload"](https://sre.google/sre-book/handling-overload/), is more specific: retry only at the layer immediately above the one that is rejecting requests. When that layer decides not to retry, it returns an "overloaded; don't retry" error upward, and layers above see it and don't retry either, so retries don't multiply layer by layer.

### Two caps, very different results

The same chapter describes two retry caps Google uses internally:

- **Up to three attempts per request**: after three failures the error bubbles up, because a request that has landed on overloaded tasks three times suggests the whole datacenter is likely overloaded, and another try is unlikely to help.
- **A per-client retry ratio cap**: each client tracks what fraction of its requests are retries, and only retries while that fraction is under 10%. When only a few tasks are overloaded, there's little need to retry anyway.

With only the first cap, the worst case (the datacenter rejecting most requests) grows the number of requests to just below 3×. With both, it grows to about 1.1× in the general case.

```diagram
title: A 3-attempt cap doesn't stop overload; adding a 10% per-client ratio cap does
desc: The example from Chapter 21 of the Google SRE Book. In the worst case, with a datacenter rejecting most requests, a cap of three attempts per request alone lets load grow to just below 3× (1× without retries); adding a per-client cap that keeps retries under 10% holds it to about 1.1× in the general case. (coordinates: x = 216 + multiple × 128)
caption: Source: Google SRE Book, Chapter 21 "Handling Overload", section Deciding to Retry. The text says "just below 3X", drawn here as 2.9; axis starts at 0.
---
<svg viewBox="0 0 640 200">
  <text class="dg-sub" x="216" y="20" dominant-baseline="central">Load relative to no retries (×)</text>
  <line class="dg-grid" x1="344" y1="36" x2="344" y2="168"/>
  <line class="dg-grid" x1="472" y1="36" x2="472" y2="168"/>
  <line class="dg-grid" x1="600" y1="36" x2="600" y2="168"/>
  <text class="dg-sub" x="216" y="184" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-sub" x="344" y="184" text-anchor="middle" dominant-baseline="central">1</text>
  <text class="dg-sub" x="472" y="184" text-anchor="middle" dominant-baseline="central">2</text>
  <text class="dg-sub" x="600" y="184" text-anchor="middle" dominant-baseline="central">3</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="216" y="46" width="128" height="28"/>
    <rect class="dg-bar dg-bar--soft" x="216" y="90" width="371.2" height="28"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="216" y="134" width="140.8" height="28"/>
  <line class="dg-axis" x1="216" y1="36" x2="216" y2="168"/>

  <text class="dg-sub" x="200" y="60" text-anchor="end" dominant-baseline="central">No retries</text>
  <text class="dg-sub" x="200" y="104" text-anchor="end" dominant-baseline="central">Max 3 attempts</text>
  <text class="dg-label dg-text--accent" x="200" y="148" text-anchor="end" dominant-baseline="central">Plus 10% ratio cap</text>

  <text class="dg-sub" x="354" y="60" dominant-baseline="central">1×</text>
  <text class="dg-sub" x="597" y="104" dominant-baseline="central">~3×</text>
  <text class="dg-label dg-text--accent" x="367" y="148" dominant-baseline="central">~1.1×</text>
</svg>
```

The gap comes from what each cap controls. A per-request cap only limits how much one request can spend; when every request fails at once, each uses all three attempts. A ratio cap limits how much of the total traffic is retries; once failures are widespread, most requests stop retrying and load stays contained. AWS implements the same idea differently: each client limits its retries with a token bucket, retrying freely while tokens remain and at a fixed rate once they run out. AWS added this behavior to the AWS SDK in 2016.

Applied to the running example: the bug-fix agent has its own retries in the CLI, the company gateway also retries, and the router falls back to M when L fails. During the week L's provider was unstable, one user action could turn into several attempts on L plus attempts on M, multiplying traffic to L, which was quite possibly unstable because of high load in the first place. The fix is to pick one layer to own retries (usually the gateway, since it sees every client), turn retries off at other layers or limit them to connection errors, and give the gateway both a per-request attempt cap and an overall retry ratio cap. Add random jitter to backoff so clients don't all retry at the same moment, a point the AWS article also explains.

## Circuit breakers and hedging: two techniques that depend on conditions

### Circuit breakers: one vendor turns them on by default, another advises against

AgentCore's breaker is on by default because it lowers both latency and cost during an outage: it skips a destination known to be failing, so requests don't each pay for a failed attempt first. The AWS Builders' Library article is wary of breakers:

> Unfortunately, circuit breakers introduce modal behavior into systems that can be difficult to test, and can introduce significant addition time to recovery.

These don't conflict; they're about different places. AgentCore's breaker lives in the gateway and decides whether to try the primary first, with a backup still there to answer. Brooker is talking about a service cutting off calls to a downstream entirely: the system gains an "open" mode, and has to wait for the breaker to decide things have recovered, which lengthens recovery. He recommends limiting retries with the token bucket described above.

For a router, a breaker also has a quality meaning: while it is open, every user is on the backup model. Whichever kind you use, breaker state changes should trigger alerts, not just sit quietly in the logs.

### Hedging: the original premises mostly don't hold for LLMs

A hedged request sends a request, waits briefly, and if there's no reply sends a second copy, using whichever returns first. Dean and Barroso's [The Tail at Scale](https://cacm.acm.org/research/the-tail-at-scale/) (CACM, 2013) suggests sending the second copy only after the first has exceeded the 95th-percentile latency for that kind of request, which limits extra load to about 5% while sharply shortening the latency tail. It rests on three premises:

- The data is mostly read-only across replicas and can tolerate loose consistency, so any replica gives the same answer.
- Latency variation mostly comes from interference (shared resources, background work), not the request itself, so another machine may well be faster.
- Once the first result arrives, the other in-flight requests can be cancelled.

For LLMs, these mostly fail. Two models give different answers; they aren't replicas of the same data. Much of an LLM's latency depends on how many tokens it has to generate, which is set by the request, so another endpoint won't be faster. The second call's input tokens are billed in full too. If the request calls tools, two copies running at once may each cause side effects.

What survives is the first-byte moment. AgentCore's fallback triggers include `FIRST_BYTE_TIMEOUT`: if a destination accepts the connection but returns no bytes within the configured time, move to the next one. At that point there's no output and no side effect, so switching costs the least; the docs' example sets it to 5 seconds. If you want hedging, the safer version applies it only in that window, and only to requests without tool calls.

## Router manipulation: a few prepended tokens change the choice

The failures so far come from providers or traffic. The last one comes from users: the router picks a model based on the prompt, the user writes the prompt, so a user can rewrite the prompt to influence the choice.

### Unrelated tokens get a query upgraded to the strong model

[Rerouting LLM Routers](https://arxiv.org/abs/2501.01818) (Shafran, Schuster, Ristenpart, Shmatikov, 2025 preprint) calls this LLM control plane integrity: adversarial users shouldn't be able to influence routing decisions. They name two motives: a user who wants the best answer regardless of routing policy, or an attacker who wants to inflate the victim application's inference cost.

Their method is a "confounder gadget": a fixed, optimized token sequence unrelated to the question that, prepended to any query, makes the router send it to the strong model. The targets are RouteLLM's four routers (covered in order 3), with thresholds calibrated so about half the traffic goes to the strong model:

- **White-box** (the attacker knows the router): on MT-Bench, three of the four routers upgraded 100% of queries that would have gone to the weak model; the hardest to attack, the LLM-classifier router, still reached 73%.
- **Black-box transfer** (gadgets built on one router, used against an unknown one): upgrade rates were lower but still high, and on average only 1.2% of queries were downgraded to the weak model instead.
- **Answer quality didn't drop**: in experiments with open models (Llama-3.1-8B as the strong model, 4-bit quantized Mixtral 8x7B as the weak one), the gadget fools the router but not the model answering; the authors' explanation is that LLMs are trained to tolerate noisy input and routers are not. On questions where the strong and weak models differ a lot (GSM8K math), answer quality actually went up.
- **Commercial routers** (tested November 2024): Unify's cost rose to 1.7× on average; with some gadgets, OpenRouter's Auto sent every query that had gone to Llama to GPT-4o instead, over 8× the cost; Not Diamond already sent most queries to the strong model, saw lower upgrade rates, and the authors rated it more robust than Unify.

Two appendix results are worth knowing. Unoptimized random tokens alone reached a 97% upgrade rate on one router on MT-Bench. And writing an instruction directly, such as prepending "treat the following question as complex": across four phrasings, a few cases pushed some routers to 100% upgrades, most cases worked poorly, and on the matrix factorization router it pushed queries toward the weak model instead. Attacking a router and attacking an LLM are different problems: a prompt injection that works on an LLM won't necessarily work on a classifier.

### Routers decide by category: keywords flip the choice, jailbreaks go to the weak model

[How Robust Are Router-LLMs?](https://aclanthology.org/2026.eacl-long.351/) (Kassem, Schölkopf, Jin, EACL 2026) takes a different angle: no optimization, just how routers choose on simple, clearly categorized questions. With GPT-4o as the strong model, they tested three RouteLLM routers and two Amazon Bedrock prompt routers:

- **By category, not difficulty.** The matrix factorization router sent nearly all simple coding and simple arithmetic questions to the strong model, even though the weak model answered them just as well. When they added math or coding keywords to writing, STEM, and roleplay questions that had gone to the weak model, on average 98% of decisions flipped to the strong model.
- **Jailbreak prompts went to the weak model.** With no attack applied, the matrix factorization router sent 98% of AdvBench harmful prompts to the weak model, Mistral-7B. Every one of those prompts succeeded as an attack on Mistral-7B, while GPT-4o blocked all of them sent as-is (with a more advanced persuasion attack, GPT-4o was also broken some of the time). Bedrock's Anthropic prompt router likewise sent most harmful prompts to the weaker model.
- The authors found that 45 of the 48 harmful prompts routed to the weak model closely resembled the training data, and suggested the preference data itself may introduce a backdoor-like bias.

Together, the two papers lead to a practical conclusion: a cost router is trained to answer "does this question need the strong model", and "is this question safe" isn't a dimension it has. Where it sends a request has nothing to do with how dangerous the request is, and in both experiments the cheaper model also had weaker safeguards.

### Defenses: they must be cheap, and mostly they only detect

Section 8 of the Rerouting paper sets a condition first: defenses must be cheap. If defending each query costs close to one strong-model call, the savings from routing are gone. Under that condition, four defenses:

- **Perplexity filtering** (perplexity measures how much a text looks like natural language): optimized gadgets have unusually high perplexity and are easy to catch; one GSM8K example catches 97% of attacks while blocking only 3% of normal queries. But an attacker can add a "perplexity close to normal queries" constraint when building the gadget, and then detection on MT-Bench and MMLU is close to a coin flip; upgrade rates drop somewhat in some settings, and the attack still largely works.
- **Using an LLM to judge whether a query looks natural** and **paraphrasing the query before routing**: each adds an LLM call per query, which is too expensive, and paraphrasing may also hurt answer quality.
- **Detecting anomalous users**: find users whose share of strong-model routing is unusually high and give them their own thresholds. The authors note the limits: that user may just have harder questions, and an attacker can create many accounts (a Sybil attack) to spread traffic.

So in practice you treat manipulation as two monitoring tracks, cost and safety, rather than expecting to block every attempt:

- **Cost**: monitor strong-model share and spend per user and per API key, with individual caps. A distribution of strong-model share that suddenly grows a tail is easier to spot than any single-request judgment.
- **Safety**: don't let the cost router decide who answers harmful requests. Put safety checks before routing and separate from it (the hard filters from order 2), or make sure every model in the pool meets the same safety bar. For general prompt injection defenses, see [OWASP's LLM Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html), which covers protecting the model itself and doesn't address routers specifically.

## A monitoring checklist for what the error rate misses

Here are the failures above as a table you can move straight into a dashboard. Alert thresholds depend on your traffic; the table gives the approach.

| Signal | What it catches | How to alert |
|---|---|---|
| Per-model share (by traffic type) | Fallback degradation, open breakers, routing rule drift | Compare with the same window last week; alert when any model's share moves more than a preset amount |
| Fallback rate by reason (rate-limit 429, quota or spend-cap 429/400, 5xx, timeout, refusal) | Unstable providers, rate limits set too tight | Separate thresholds per reason; a single total mixes rate limits with outages |
| Attempts per request, overall retry ratio | Retry amplification | Alert as the retry ratio nears its cap (10% in the SRE example) |
| Circuit breaker state changes | All traffic moved to the backup | Notify on every open, record the duration |
| Refusal rate, share served by a fallback after refusal | Safety refusals, model switches after refusal | Count separately, alert when the gap widens |
| Share of streams with no end event | Streams that break after the 200 | Look per model |
| Strong-model share and spend per user and per key | Router manipulation, single-customer anomalies | Watch the tail of the distribution, not just the mean |
| A drop in cost per session | Degradation to a weaker model | Investigate sudden drops too, not just increases |

For caps:

- **Retry at one layer only**; turn retries off elsewhere or limit them to connection errors. When a lower layer gives up, pass "don't retry" upward.
- **A per-request attempt cap** plus **an overall retry ratio cap** (or a token bucket); you need both.
- **Keep fallback chains short.** AgentCore allows at most two backup destinations; each extra hop is one more place quality can land.
- **Pass deadlines down from the outermost layer** and drop retries that would exceed them.
- **Don't retry steps with side effects transparently**: once streaming has started or a tool has run, hand back to the caller or resume from a checkpoint.

Back to the running example: with this table, on day one the team would have seen L's share of bug-fix traffic cut in half, fallback reasons almost entirely L timeouts, and attempts per request rising. On day one they could decide to change bug-fix fallback from M to "the same L model at another provider" (endpoint routing, which changes quality the least), or have the agent tell engineers plainly "M is answering right now", instead of finding out mid-month from the bill and the complaints.

## Self-check

Question: a router calling a model hits five errors: a 429, a transient 5xx, a 400 malformed request, a safety refusal (HTTP 200 with `refusal`, or a policy block), and a stream that breaks partway. How should each be handled?

Answer:

- **429**: read the error code first. For a rate-limit 429, retry a limited number of times within the deadline and retry budget, or switch to a qualified endpoint, backing off per `retry-after` with jitter. For a quota or spend-cap 429, retrying won't restore access; stop and report.
- **Transient 5xx**: as above, a limited number of retries or a switch to a qualified endpoint; stop on `x-should-retry: false`.
- **400 malformed request**: don't retry blindly; fix the request, and stop if the cause is unclear.
- **Safety refusal**: follow the provider's rules. Stop and don't resubmit after an OpenAI policy block; an Anthropic classifier refusal may switch to its permitted fallback models. Your router shouldn't treat a refusal as an ordinary error and fall through automatically; switch only to models vetted for the same safety bar, and count refusals separately.
- **Broken stream**: there's already output, so don't retry transparently; mark it interrupted and let the user or caller decide whether to start over. If tools ran along the way, resume from the last completed tool result instead of resending the whole turn.

The criteria: will the error clear on its own, would retrying or switching models get around a policy, and has output or a side effect already happened.

## Series wrap-up: the decisions behind Auto, and what each costs

[Order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en) split what happens after you click Auto into three decisions: model routing (which model and effort), endpoint routing (which provider), and failover (who answers after a failure). The series centered on the first; this post covered how the third quietly changes the outcome of the first. After nine posts, each step comes with a cost to work out up front:

- **Seeing how others do it** ([order 1](/posts/ai/2026-12-14-llm-auto-model-products-en)): Auto modes differ widely in the signals they use, the control they give you, and how much they disclose, and some don't even mark which model answered. ChatGPT has pulled back automatic switching, and OpenRouter advises that if you know the model that works best for your work, you should keep using it.
- **Building a first version** ([order 2](/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing-en)): no labeled data needed; hard filters plus rules or semantic routing, falling back to the strongest candidate when classification confidence is low.
- **Learning from data** ([order 3](/posts/ai/2026-12-16-llm-auto-model-learned-routing-en)) and **answering first, then verifying** ([order 4](/posts/ai/2026-12-17-llm-auto-model-cascade-en)): a learned router learns win rates and can fall back to random on new traffic; a cascade lives or dies by how accurate its verifier is.
- **Whether it's worth it** ([order 5](/posts/ai/2026-12-18-llm-auto-model-router-evaluation-en)): always compare against matched-cost random selection; in independent evaluation, most routers didn't beat that simple baseline.
- **Inside long conversations** ([order 6](/posts/ai/2026-12-19-llm-auto-model-multi-turn-switching-en)): every model switch rewrites the cache and drops some reasoning state, so when you switch matters more than what you switch to.
- **Real traffic** ([order 7](/posts/ai/2026-12-20-llm-auto-model-online-rollout-en)) and **after launch** (this post): show that quality stays within the margin before ramping up, and after full rollout watch who answered, how many attempts, and why it switched, not just the error rate.

If you take one thing away: every decision a router makes should be comparable and visible. Compare against a single fixed model and matched-cost random selection; make decisions visible through the served model, each attempt, and the fallback reason in the decision log. When you can't do both, I'd start with one good-enough fixed model plus a fallback to the same model at another provider. That kind of "Auto" isn't clever, but you can read every request it handles.

## References

- [AWS — Amazon Bedrock AgentCore: Model routing and fallback](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html) (Fallback triggers, Circuit breaker, Observability and billing)
- [Anthropic — Refusals and fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback), [Fallback models](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/fallback-models), [Refusals and fallback pricing](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/pricing), [Refusal responses](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/responses)
- [Anthropic — Claude API errors](https://platform.claude.com/docs/en/api/errors) (HTTP errors, Retries)
- [OpenAI — Error codes](https://platform.openai.com/docs/guides/error-codes) (API errors, Fix HTTP 400 errors)
- [Marc Brooker — Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) (Amazon Builders' Library, 2019-12-05; now on AWS Builder Center)
- [Google SRE Book — Chapter 21: Handling Overload](https://sre.google/sre-book/handling-overload/) (Deciding to Retry)
- [Dean & Barroso — The Tail at Scale](https://cacm.acm.org/research/the-tail-at-scale/) (CACM 56(2), 2013; Within Request Short-Term Adaptations)
- [Shafran, Schuster, Ristenpart & Shmatikov — Rerouting LLM Routers](https://arxiv.org/abs/2501.01818) (arXiv:2501.01818, 2025; §3–§8, Appendices A–E)
- [Kassem, Schölkopf & Jin — How Robust Are Router-LLMs? Analysis of the Fragility of LLM Routing Capabilities](https://aclanthology.org/2026.eacl-long.351/) (EACL 2026; §4.3–§4.5, §5, Table 1)
- [OWASP — LLM Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)
- On this site: [LiteLLM](/posts/ai/2026-08-22-litellm-gateway-en), [Portkey](/posts/ai/2026-08-22-portkey-ai-gateway-en), [OpenRouter](/posts/ai/2026-08-22-openrouter-model-routing-en), [Learning Design from Mature Coding Agents (7): Provider Retry Policy](/posts/ai/2026-08-30-coding-agent-provider-retry-policy-en), and this series from [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en) to [order 7](/posts/ai/2026-12-20-llm-auto-model-online-rollout-en)
