---
title: "What Switching Models Mid-Conversation Costs an Agent: Cache Rewrites, Reasoning State, and When to Switch"
date: 2026-12-19
category: ai
type: deep-dive
tags: [llm-routing, model-routing, prompt-caching, kv-cache, coding-agent, cost-optimization, copilot-fusion]
lang: en
tldr: "When an agent switches models mid-conversation, the new model has to reprocess the whole history at the cache-write price. Cache reads cost about 0.1x the input price and writes 1.25x, so one switch between two equally priced models makes that turn's history input 12.5 times as expensive as staying. The API may also silently drop the earlier turns' reasoning. Stay on one model by default, and switch only on the first turn, after compaction, or when the task clearly changes or a hard requirement forces it."
description: "The cost of re-picking a model on every turn of a multi-turn agent conversation: why switching models forces a prompt-cache rewrite, how switching away differs from switching back (online numbers from GitHub Copilot Fusion and LiteLLM), how Anthropic and OpenAI handle reasoning state across a switch, why rewriting history returns 400, why not to switch inside a tool loop, and how OpenRouter, Copilot, Requesty, LiteLLM, and Microsoft Foundry keep a conversation on one model. Includes a worked bill for a six-turn bug-fix session under three strategies."
draft: false
series:
  name: "AI Auto Model——自動選模與 LLM 路由"
  order: 6
---

> :globe: [中文版](/posts/ai/2026-12-19-llm-auto-model-multi-turn-switching)

In a long agent conversation, re-picking the model on every turn costs more than staying on one model when the candidates are similarly priced; when the price gap is large, the cache rewrites caused by switching eat most of the savings. In this post's worked example, per-turn routing hands half the turns to the cheaper model yet cuts the input bill by only 3% against pinning the expensive one, while a boundary strategy with the same three expensive and three cheap turns cuts it by 38%. The reason is the cache. The current model has already processed the earlier turns and cached them, so every later turn reuses that context at about a tenth of the input price. Switch to another model mid-conversation and the new model cannot read that cache: the whole history is processed again at the write price. When the two models cost the same, the history part of the input on the switching turn costs 12.5 times what it would have cost without the switch.

A switch has a second cost that never shows up on the bill. The earlier model's reasoning (thinking blocks, reasoning items) may be unreadable to the new model, and the API simply drops it without an error. The practical rule: stay on one model by default and switch only at points where no cache is wasted, namely the first turn and after compaction (summarizing older turns to shorten the context). Mid-conversation, switch only when the task clearly changes, the model is unhealthy, or you need a new hard capability.

All of the evidence in [order 5](/posts/ai/2026-12-18-llm-auto-model-router-evaluation) came from single-turn traffic: one question in, one model answers. The authors of Misguided, the study of commercial routers, say so in their limitations section: they only evaluate single-turn routing, and applying it per turn "can hurt performance since with KV caching, switching models is not free." This post takes up that problem: when an agent re-picks a model on every turn of a long conversation, what happens to the cache, the reasoning state, and the tool calls, and when is a switch actually worth it? By the end you should be able to write switching rules for your own agent and estimate how much a switch costs in cache rewrites.

The running example is the one from [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview): a small SaaS team's AI assistant with a pool of three models, a cheap and fast S, a mid-tier M, and a frontier reasoning model L. Earlier posts mostly used the two single-turn traffic types, translation and docs Q&A. This post turns to the third: engineers fixing bugs in a coding agent, a multi-turn session.

## The cache is state computed by this model

When a model reads its input, it computes intermediate states for every token (keys and values, together called KV), and later tokens use them to refer back to earlier text. [OpenAI's prompt caching docs](https://developers.openai.com/api/docs/guides/prompt-caching) define caching in those terms: it stores the KV state of a reusable prefix, and when a later request starts with exactly the same prefix and finds a matching cache entry, that state is reused instead of recomputed. How KV state is computed and why it eats memory is covered in this site's [NTU ML2026 KV cache post](/posts/ai/2026-09-30-ntu-ml2026-kv-cache-en) and the [CMU 11-868 serving post](/posts/ai/2026-09-30-cmu11868-serving-at-scale-kv-cache-en).

Three things follow directly from that definition:

- **The cache belongs to one model.** KV state comes from one set of weights; a different set of weights cannot use it. In OpenAI's table of settings that affect the cached prefix, the first row is `model`. GitHub's [guide to optimizing Copilot usage](https://docs.github.com/en/copilot/tutorials/optimize-ai-usage) puts it more bluntly: "A different model can't reuse another model's cache, so the next request rebuilds it from scratch."
- **The prefix has to match exactly.** [Anthropic's docs](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) say a cache hit requires "100 percent identical prompt segments." Change one character in the middle of the prefix and everything after it is recomputed.
- **The cache expires.** Anthropic's default is 5 minutes, refreshed on every hit, with a 1-hour option. OpenAI's default for GPT-5.6 and later is at least 30 minutes, with a 12-hour option.

The pricing works like this: a write costs 1.25 times the normal input price, for both Anthropic's 5-minute cache and OpenAI's default 30-minute cache, and a cache hit costs about 0.1 times. Some newer Anthropic models read even more cheaply; Claude Opus 5.5 is 0.05 times. For how prompt caching saves money in practice in Claude Code, see this site's [Claude Code plan analysis](/posts/ai/2026-04-02-agent-cli-claude-code-en).

## How much one switch costs

Say the history is H tokens, the old model's input price is p_old, and the new model's is p_new. Looking only at the history part of this turn's input:

> Stay: 0.1 × p_old × H (cache read)
> Switch: 1.25 × p_new × H (the new model writes it from scratch)

When the two models cost the same, the switching turn's history costs 1.25 ÷ 0.1 = 12.5 times as much as staying. This assumes the new model writes the whole history to the cache. On the Claude API with explicit breakpoints you can leave out `cache_control`, so that turn's history is billed at the plain input price (1.0x) and the ratio becomes 10 times; the conclusion is the same, and later turns then have no cache to read. When prices differ, **the direction of the switch** decides everything:

- **Switching down.** The switching turn is cheaper than staying only if the new model costs less than 1/12.5 of the old one. At 1/20, for example, the switching turn costs 1.25 × 1/20 = 0.0625, below the 0.1 of staying and reading the old cache, so it pays for itself on the same turn. With a smaller gap the switching turn still costs more, and the extra write has to be earned back by later cache reads on the cheaper model and by the gap in output prices.
- **Switching up.** Going from S to an L that costs 20 times as much gives 1.25 × 20 = 25, against 0.1 for staying on S: that turn's history costs 250 times as much.

The larger H is, the larger the gap. GitHub's [Copilot Fusion post](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) turns this into a design principle: "The cost of a switch grows with the length of the history and the warmth of the current model's cache." The later in an agent session, the longer the context, and the more a switch up costs.

## Switching away and switching back: two sets of online numbers

### GitHub: with several models sharing the work, the cache barely survives

GitHub's Fusion post of 2026-12-07 published an early telemetry number. When several models shared the work, only about one in ten same-model turns for one model family started with a full cache hit, against nearly nine in ten when that model ran on its own. The cause the post gives: as work moved between roles, the conversation prefix changed. Between two turns of the same model, other roles' work altered the prefix that model saw, so even without a model switch the prefix no longer matched and the cache missed. The post does not say which parts of the prefix changed.

Their response was to treat cache stability as a design constraint:

- **One root model owns the conversation.** Judges and critics read what they need and return feedback; they don't take over the main context.
- **Keep by default.** For a follow-up turn, prefer the plan that keeps the current root model and workflow shape. In an online experiment, this cut root-model changes from 52% to 37% of turns.
- **Switch only when it pays.** Re-route only when the task has genuinely changed, for example from a quick fix to a cross-cutting refactor, and otherwise stay put.

GitHub also measured the value of re-checking the task itself. In an online experiment in Copilot CLI, re-checking the task mid-session with the user's recent messages reduced user churn by 10.5% compared with routing once per session, at 7% higher cost. Re-checking is not the same as switching every turn: it is a check on whether the task has changed.

Copilot's Auto model selection follows the same principle. GitHub's [post of 2026-06-17](https://blog.github.com/ai-and-ml/github-copilot/getting-more-from-each-token-how-copilot-improves-context-handling-and-model-routing/) says it switches only at natural cache boundaries: on the first turn, when there is no cache to lose, and after compaction, when Copilot summarizes older turns and the prefix resets anyway. Between those points, the selected model stays in place so the cache keeps building.

### LiteLLM: when you switch back, the cache is usually still there

LiteLLM's [Auto Router caching docs](https://docs.litellm.ai/docs/auto_router/prompt_caching) make the opposite observation: "A switch is not an eviction." On real traffic through their gateway, they measured 4,684 switches back to a model the session had used before, and at a 5-minute TTL 97.4% found the cache still warm.

In the same measurement, routing plus caching was 37% to 69% cheaper than sending everything to one frontier model with caching on; a router with caching switched off cost about 4 times as much as caching one fixed model. These are vendor-reported numbers, the router's three tiers are all Claude models (Claude Haiku 4.5, Claude Sonnet 5, Claude Opus 5), and the baseline sends everything to Opus. On Anthropic's price list their input prices are $1, $2, and $5 per million tokens, a gap of at most 5 times.

### The two sets of numbers don't conflict

Lay out the conditions and it becomes clear they measure different things:

- **The first switch to a model always writes.** LiteLLM measured switching *back*. Switching to a model this conversation hasn't used yet still writes the whole history on that turn.
- **Switching back only saves up to where you left.** The old model's cache stops at the turn you left it; turns added while you were away still have to be written when you come back.
- **The price gap and the turns that follow decide whether switching down pays.** LiteLLM's tiers differ by at most 5 times, no pair beyond 12.5 times, so every switching turn costs more than staying; the savings come from later turns reading the cache on a cheaper tier, from the gap in output prices, and from the cache usually still being there on a switch back. GitHub's multi-family role changes altered the prefix, and moved between similarly priced models, so the lost cache went straight to cost.

So the unit of decision is not "switch or not" but **how often, in which direction, at what price gap, and with what cache TTL**. The next section puts all four into one session.

## Running example: a six-turn bug-fix session under three strategies

An engineer uses a coding agent to fix a bug where "CSV export sometimes drops a row." The session has six turns:

1. Describe the symptom and paste the error log.
2. The agent reads the relevant files.
3. Find the root cause (the pagination boundary is off by one).
4. After compaction, write the fix.
5. Run the tests and fix lint.
6. Write the commit message and a description of the fix.

Three strategies:

- **Per turn**: the router looks only at the current message, giving L to reasoning-heavy turns and M to execution turns, so L and M alternate.
- **Pinned L**: pick L at the start of the session and never change.
- **Boundary**: pick L for turn 1; compaction after turn 3 forces a rewrite of the prefix anyway, so switch to M then for the execution half.

```diagram
title: Re-picking every turn rewrote the cache four times in six turns because of switches; switching at boundaries never did
desc: Three lanes are three strategies and six columns are six turns, with one compaction between turns 3 and 4. Per-turn routing fully or partly rewrites the cache on turns 2, 3, 5, and 6 because of switches; pinned L and boundary switching write only on turn 1 and after compaction, and boundary switching moves to M on the compaction turn at no extra cost.
caption: Illustrative numbers from this post's worked example. The context sent each turn is about 30k, 45k, 60k tokens, compacted to 25k after turn 3, then 40k and 55k. Input only; writes cost 1.25x and hits 0.1x; L and M input prices are in a 20:4 ratio, counted as 1 unit per thousand L tokens; every turn moves the cache breakpoint to the newest content (as Anthropic's automatic caching does), so new, uncached tokens on each turn are billed at the write price; every turn is within the cache TTL. part = partial hit (the prefix from before the model was last used still hits); miss = the whole history is rewritten. For real-world numbers, see the early telemetry in GitHub's Copilot Fusion post (2026-12-07): with several models sharing the work, only about 1 in 10 same-model turns for one model family started with a full cache hit, against nearly 9 in 10 when that model ran alone.
---
<svg viewBox="0 0 440 336">
  <text class="dg-sub" x="12" y="20" dominant-baseline="central">Turn</text>
  <text class="dg-sub" x="134" y="20" text-anchor="middle" dominant-baseline="central">1</text>
  <text class="dg-sub" x="186" y="20" text-anchor="middle" dominant-baseline="central">2</text>
  <text class="dg-sub" x="238" y="20" text-anchor="middle" dominant-baseline="central">3</text>
  <text class="dg-sub" x="290" y="20" text-anchor="middle" dominant-baseline="central">4</text>
  <text class="dg-sub" x="342" y="20" text-anchor="middle" dominant-baseline="central">5</text>
  <text class="dg-sub" x="394" y="20" text-anchor="middle" dominant-baseline="central">6</text>
  <line class="dg-rule" x1="8" y1="36" x2="432" y2="36"/>
  <line class="dg-rule" x1="8" y1="108" x2="432" y2="108"/>
  <line class="dg-rule" x1="8" y1="180" x2="432" y2="180"/>
  <line class="dg-rule" x1="8" y1="252" x2="432" y2="252"/>
  <line class="dg-line dg-line--dashed" x1="264" y1="36" x2="264" y2="252"/>
  <text class="dg-label" x="12" y="62" dominant-baseline="central">Per turn</text>
  <text class="dg-sub" x="12" y="84" dominant-baseline="central">input 153.50</text>
  <text class="dg-label" x="12" y="134" dominant-baseline="central">Pinned L</text>
  <text class="dg-sub" x="12" y="156" dominant-baseline="central">input 157.75</text>
  <text class="dg-label" x="12" y="206" dominant-baseline="central">Boundary</text>
  <text class="dg-sub" x="12" y="228" dominant-baseline="central">input 97.55</text>
  <rect class="dg-chip" x="112" y="50" width="44" height="44" rx="6"/>
  <text class="dg-label" x="134" y="63" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="134" y="82" text-anchor="middle" dominant-baseline="central">write</text>
  <rect class="dg-chip dg-chip--warn" x="164" y="50" width="44" height="44" rx="6"/>
  <text class="dg-label" x="186" y="63" text-anchor="middle" dominant-baseline="central">M</text>
  <text class="dg-sub" x="186" y="82" text-anchor="middle" dominant-baseline="central">miss</text>
  <rect class="dg-chip dg-chip--warn" x="216" y="50" width="44" height="44" rx="6"/>
  <text class="dg-label" x="238" y="63" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="238" y="82" text-anchor="middle" dominant-baseline="central">part</text>
  <rect class="dg-chip" x="268" y="50" width="44" height="44" rx="6"/>
  <text class="dg-label" x="290" y="63" text-anchor="middle" dominant-baseline="central">M</text>
  <text class="dg-sub" x="290" y="82" text-anchor="middle" dominant-baseline="central">write</text>
  <rect class="dg-chip dg-chip--warn" x="320" y="50" width="44" height="44" rx="6"/>
  <text class="dg-label" x="342" y="63" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="342" y="82" text-anchor="middle" dominant-baseline="central">miss</text>
  <rect class="dg-chip dg-chip--warn" x="372" y="50" width="44" height="44" rx="6"/>
  <text class="dg-label" x="394" y="63" text-anchor="middle" dominant-baseline="central">M</text>
  <text class="dg-sub" x="394" y="82" text-anchor="middle" dominant-baseline="central">part</text>
  <rect class="dg-chip" x="112" y="122" width="44" height="44" rx="6"/>
  <text class="dg-label" x="134" y="135" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="134" y="154" text-anchor="middle" dominant-baseline="central">write</text>
  <rect class="dg-chip" x="164" y="122" width="44" height="44" rx="6"/>
  <text class="dg-label" x="186" y="135" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="186" y="154" text-anchor="middle" dominant-baseline="central">hit</text>
  <rect class="dg-chip" x="216" y="122" width="44" height="44" rx="6"/>
  <text class="dg-label" x="238" y="135" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="238" y="154" text-anchor="middle" dominant-baseline="central">hit</text>
  <rect class="dg-chip" x="268" y="122" width="44" height="44" rx="6"/>
  <text class="dg-label" x="290" y="135" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="290" y="154" text-anchor="middle" dominant-baseline="central">write</text>
  <rect class="dg-chip" x="320" y="122" width="44" height="44" rx="6"/>
  <text class="dg-label" x="342" y="135" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="342" y="154" text-anchor="middle" dominant-baseline="central">hit</text>
  <rect class="dg-chip" x="372" y="122" width="44" height="44" rx="6"/>
  <text class="dg-label" x="394" y="135" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="394" y="154" text-anchor="middle" dominant-baseline="central">hit</text>
  <rect class="dg-chip" x="112" y="194" width="44" height="44" rx="6"/>
  <text class="dg-label" x="134" y="207" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="134" y="226" text-anchor="middle" dominant-baseline="central">write</text>
  <rect class="dg-chip" x="164" y="194" width="44" height="44" rx="6"/>
  <text class="dg-label" x="186" y="207" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="186" y="226" text-anchor="middle" dominant-baseline="central">hit</text>
  <rect class="dg-chip" x="216" y="194" width="44" height="44" rx="6"/>
  <text class="dg-label" x="238" y="207" text-anchor="middle" dominant-baseline="central">L</text>
  <text class="dg-sub" x="238" y="226" text-anchor="middle" dominant-baseline="central">hit</text>
  <rect class="dg-chip dg-chip--accent" x="268" y="194" width="44" height="44" rx="6"/>
  <text class="dg-label" x="290" y="207" text-anchor="middle" dominant-baseline="central">M</text>
  <text class="dg-sub" x="290" y="226" text-anchor="middle" dominant-baseline="central">write</text>
  <rect class="dg-chip" x="320" y="194" width="44" height="44" rx="6"/>
  <text class="dg-label" x="342" y="207" text-anchor="middle" dominant-baseline="central">M</text>
  <text class="dg-sub" x="342" y="226" text-anchor="middle" dominant-baseline="central">hit</text>
  <rect class="dg-chip" x="372" y="194" width="44" height="44" rx="6"/>
  <text class="dg-label" x="394" y="207" text-anchor="middle" dominant-baseline="central">M</text>
  <text class="dg-sub" x="394" y="226" text-anchor="middle" dominant-baseline="central">hit</text>
  <text class="dg-sub" x="264" y="270" text-anchor="middle" dominant-baseline="central">Dashed: compaction resets the prefix</text>
  <line class="dg-rule" x1="8" y1="290" x2="432" y2="290"/>
  <text class="dg-sub" x="12" y="312" dominant-baseline="central">Legend</text>
  <rect class="dg-chip dg-chip--warn" x="72" y="304" width="16" height="16" rx="2"/>
  <text class="dg-sub" x="96" y="312" dominant-baseline="central">Rewrite from a switch</text>
  <rect class="dg-chip dg-chip--accent" x="264" y="304" width="16" height="16" rx="2"/>
  <text class="dg-sub" x="288" y="312" dominant-baseline="central">Free switch</text>
</svg>
```

The bill (input only, units as in the caption):

| Strategy | Model per turn | Rewrites caused by switches | Input cost | Relative to pinned L |
|---|---|---|---|---|
| Per turn | L M L M L M | 4 turns | 153.50 | 97% |
| Pinned L | L L L L L L | 0 | 157.75 | 100% |
| Boundary | L L L M M M | 0 | 97.55 | 62% |

Three things to notice:

- **Per-turn and boundary use exactly the same models**: three turns of L, three of M. Assuming each turn produces a similar amount of output, output cost is about the same and the whole difference is the cache (the two strategies give L and M different turns, so the assumption breaks if output volume varies a lot between turns). Per-turn routing hands half the turns to M, yet its input bill is only 3% lower than pinning L.
- **Switching back helps, but not across compaction.** When per-turn routing returns to L on turn 3, the 30k L cached on turn 1 is still there, so only turns 2 and 3 need writing: LiteLLM's "the cache is still there when you come back." On turn 5 it returns to L again, but compaction has reset the prefix, L's old cache no longer matches, and the whole 40k sent that turn is rewritten: that turn alone costs 50 units.
- **The boundary strategy's switch is free.** After compaction the whole prefix has to be rewritten anyway; switching to M there just pays for that write at M's price.

The example also shows the boundary strategy's risk. Suppose that on turn 6 the engineer suddenly asks the agent to refactor the whole export module as well, so the task clearly gets harder. If the boundary strategy switches back to L at that point, L's cache holds the turn-3 prefix from before compaction, which compaction has replaced with a summary, so it no longer matches and all 55k must be rewritten at L's write price, paying 68.75 units for that turn and bringing the total to 161.75, more than pinning L. This is GitHub's "switch only when it pays": a changed task is a reason to switch, but know the price of the switch first. Sometimes the better move is a new session that carries over only a summary.

## Reasoning state: what gets dropped silently on a switch

Losing the cache costs money. Losing reasoning state costs quality, and it never shows up in the error rate.

The thinking a reasoning model does before answering comes back from the API in encrypted blocks (Anthropic calls them thinking blocks, OpenAI calls them reasoning items). Send them back unchanged on the next turn and the model can continue its earlier reasoning. On a switch, both vendors remove whatever the new model cannot read:

- **Anthropic.** The [thinking docs](https://platform.claude.com/docs/en/build-with-claude/thinking) say a thinking block is readable only by the model that produced it and certain other models. On a switch, the API ignores or drops blocks the target model can't read, without billing them and without an error, and Claude answers without that reasoning. The docs list which models read which, and direction matters: on the Claude API, switching from Claude Opus 5.5 up to Claude Fable 5.1 keeps the reasoning, while the reverse drops it.
- **OpenAI.** The [reasoning docs](https://developers.openai.com/api/docs/guides/reasoning) say persisted reasoning can be reused only within the same model family. Switching families, or moving to a less capable model within the same family, makes the API remove reasoning items, as a safeguard against distillation. Moving to a more capable model within the same family keeps them.

The two rules share one consequence: **switching to a cheaper model is exactly the direction in which reasoning is most likely to be dropped.** The pricing analysis above said switching down saves the most money; this is its other side. The bill goes down while the new model takes over without the earlier reasoning. Both vendors give you a place to look: `input_transformations` in the response lists the blocks removed and why (OpenAI's reason code is `model_mismatch`). Log it, or this kind of silent degradation stays invisible; order 8 returns to failures that "don't show up in the error rate."

Anthropic's [preserved thinking docs](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking) add an implementation point: when you switch back to the original model, the dropped blocks are read again, because the API never changes the `messages` you send. Reasoning is lost permanently only if your own code deletes it. Hence the docs' advice: don't remove thinking yourself, and don't keep a separate history for each model.

## Rewriting history and tool calls: sometimes an error, sometimes silent

Rewriting history or switching models inside a tool loop does not reliably produce an error. The same action can return a 400 on one API or setting and silently strip reasoning on another, so error rates will not reveal these problems.

- **Editing earlier content returns 400.** On models with preserved thinking, Anthropic runs a prefix check: if your code changes `system`, `tools`, or any earlier message, every thinking block after the change fails the check and the request can get a 400 (`prefix_mismatch_behavior` can switch this to dropping the failing blocks). Modifying a thinking block itself is always a 400. From GPT-6.2 on, OpenAI removes the reasoning items after a modified prefix, without an error.
- **This is the rule routers trip over most.** When switching to another vendor's model, the usual moves are converting the history to that vendor's format, trimming old messages to fit its context window, and swapping the system prompt. Each one rewrites history. LiteLLM's docs list this as one of the few cases where session pinning should be on: history produced by one model can fail on another, for example an Anthropic `thinking` block or `cache_control` marker replayed to a non-Anthropic tier, or tool-call formats that differ between providers.
- **Don't switch inside a tool loop.** A "turn" here is everything from the user sending a request to the model giving its final answer; the tool loop in between, where the model emits `tool_use`, you return `tool_result`, and the model decides the next step, belongs to the same turn. Anthropic's thinking docs define it the same way ("A tool-use loop is one assistant turn"). Now take the two rules. The tool docs require each `tool_result` to immediately follow its `tool_use`, with nothing in between, so a switch mid-loop has nowhere to put a handoff message: the new model inherits a turn another model started and has not finished. The thinking docs require one thinking configuration per turn; toggling it mid-turn doesn't error but silently disables thinking for that request, and the API may strip thinking blocks that would make the turn structure invalid. Add that the old model's thinking blocks may already be dropped because of the switch, and a mid-loop switch hands a half-finished tool loop to a model that is missing this turn's reasoning. Once the turn ends and the model returns to the user, the next turn can choose its model and thinking settings afresh; that is the switch point free of these conflicts.

## How each product keeps a conversation on one model

As of 2026-12, the products that offer automatic model selection have all added stickiness for multi-turn conversations, with very different defaults:

| Product | Default | How it sticks | When it still switches |
|---|---|---|---|
| [OpenRouter Auto](https://openrouter.ai/docs/guides/routing/routers/auto-router) | Evaluates every turn but is restrained about switching | Recognizes the conversation by `session_id` or a message fingerprint; also sticks to the provider | When the task changes, or signals such as repeated errors or failing tests point at the model; if adjusting reasoning effort is enough, it does that first |
| GitHub Copilot Auto, Fusion | Switches only at cache boundaries | Auto switches only on the first turn and after compaction; in Fusion one root model owns the conversation and helper models get only the context they need | Fusion: when the task has genuinely changed |
| [Requesty](https://docs.requesty.ai/features/auto-routing) | Classifies once per conversation | Pins the chosen model for 60 minutes, recognizing the conversation by `trace_id` or by its content | Never; a new `trace_id` gets a new decision |
| [LiteLLM Auto Router](https://docs.litellm.ai/docs/proxy/auto_routing) | Reclassifies every turn | `session_affinity` is off by default (earlier versions had it on); since v1.97.0 `deployment_affinity` is on by default, keeping a session on one deployment within a model group | With `session_affinity` on it doesn't switch, though an escalation request can move the pin up a tier |
| [Microsoft Foundry model router](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router-how-it-works) | Routes each request independently; when continuing with `previous_response_id`, ranking considers the earlier turns | Preview session affinity: `adaptive` (default) keeps the previous model if the earlier conversation is unchanged and its quality is within the mode's range; `sticky` tries the previous model first every turn and expires after 30 minutes without a successful request | Policy, safety, capability, quota, availability, and failover all take precedence over affinity |

Two things stand out in this table.

First, **stickiness has two layers**: sticking to a model, and sticking to a deployment or provider. When the same model is load-balanced across two regions or two clouds, each deployment's cache sees only some of the turns; the model never changed, and the cache still breaks. LiteLLM's `deployment_affinity` and OpenRouter's provider stickiness deal with that layer.

Second, **sticky doesn't mean never switching**. Foundry states that policy, capability, availability, and failover all override affinity, which is best-effort and never fails a request. OpenRouter switches on repeated errors. These are the reasons to switch that have nothing to do with the cache, and they are part of the rules below.

## Is changing effort cheaper?

Effort and model are two knobs on the same decision: how much compute this turn gets ([order 1](/posts/ai/2026-12-14-llm-auto-model-products-en) noted that OpenRouter and Fusion choose them together). OpenRouter's docs say it prefers to change reasoning effort when that's enough rather than switch models. Intuitively that's cheaper: the model hasn't changed, so the cache should still be there.

In practice it depends on how you change it. Anthropic's docs say the thinking configuration and effort level are rendered into the prompt itself, so "treat any thinking or top-level effort change as invalidating the whole cache." OpenAI's caching docs also list `reasoning.effort`, because it can rewrite the hidden system instructions. GitHub's guide lists "changing reasoning mid-session" among the actions that invalidate the cache. Change the effort parameter on the request directly, and you lose about as much cache as a model switch.

Both vendors offer a way to change effort without breaking the cache, and it works the same way: **append the change to the conversation instead of editing what came before.**

- **Anthropic**: [per-message effort](https://platform.claude.com/docs/en/build-with-claude/effort-per-message) (beta). Add a `role: "system"` message inside `messages` that sets the new effort and leave the top-level parameter alone; the cached prefix still matches. The message has to go after everything already sent and must not be moved or removed later.
- **OpenAI**: append a `configuration_update` item to the input to change effort, keeping the request-level `reasoning.effort` at its original value (supported on GPT-6 and later).

Changed this way, effort keeps the cache, and since the model hasn't changed, no reasoning state is removed for a model mismatch. So order 1's "changing effort is cheaper than switching models" needs one condition: it holds when you change effort through an in-conversation configuration update.

## When a switch is worth it: rules you can copy

Collecting the evidence above into rules you can put straight into an agent's routing configuration:

1. **Pick on the first turn, then stay by default.** The first turn has no cache to lose; it is the only free choice point.
2. **Re-evaluate at natural boundaries.** After compaction, or when the user starts a new task or session, the prefix has to be rewritten anyway, so a switch costs nothing extra.
3. **Mid-session, switch for only three reasons.** A hard requirement changes (it needs vision, the context exceeds the current model's window, a policy restriction applies); the model is unhealthy (timeouts, rate limits; handling is in order 8); or the task clearly changes (a quick fix becomes a cross-cutting refactor, or the same error keeps recurring and tests keep failing).
4. **Price the switch first.** The extra input cost is about H × (1.25 × p_new − 0.1 × p_old). When switching up with a long history, consider a new session that carries only a summary.
5. **Switch after the tool loop finishes.** Never between a `tool_use` and its `tool_result`.
6. **Adjust effort first, using an in-conversation configuration update.** Don't change the top-level parameter.
7. **Send the full history; don't rewrite it per model.** Don't delete thinking, and don't keep a separate history per model; when crossing providers would require format conversion, use session pinning instead.
8. **Hand side tasks to a subagent instead of switching the main model.** GitHub's guide recommends cheaper models for subagents: a subagent runs in its own session without the main conversation's history, so it doesn't touch the main agent's cache.
9. **Log the signals you can see.** For every turn, record which model served it, the cache read and write token counts, and any reasoning removed in `input_transformations`.

Back to the running example, the bug-fix traffic could be configured like this: pick L or M on the first turn based on the task; re-evaluate after compaction; never switch inside a tool loop; switch up only after tests fail twice in a row, and log how much extra write cost that switch incurred. The other two traffic types, translation and docs Q&A, are mostly single-turn or short follow-ups, so the per-request routing from orders 2 through 5 applies as is.

## Self-check

Question: an agent conversation has 100k tokens of context. Cache reads cost 0.1 times the input price and writes 1.25 times. On turn 4 you switch to another model at the same price. How much extra does the history input cost on that turn? What if you switch back to the original model on turn 5?

Answer:

- **Turn 4**: staying would bill the 100k at the read price, equal to 10k tokens of normal input; after the switch, the new model processes the whole history at the write price, equal to 125k tokens of normal input. That input costs 12.5 times as much as staying, an extra 115k tokens' worth of normal input.
- **Switching back on turn 5**: if the original model's cache is still within its TTL (5 minutes by default on Anthropic, 30 minutes by default on newer OpenAI models), the first 100k hits and only the part added on turn 4 has to be written. Past the TTL, the whole history is rewritten again.
- **Extension**: Claude Opus 5.5 reads the cache at 0.05 times, so the same switch costs 25 times as much. Back with a model that reads at 0.1 times: switching to a model that costs 1/20 as much, the write is only 1.25 × 1/20 = 0.0625, cheaper than the 0.1 of staying and reading the cache (if the old model is Opus 5.5 reading at 0.05, 0.0625 is more than 0.05 and the switch no longer pays off that turn); switching the other way, up, is 250 times.

The test: count the number of switches, their direction, and the TTL together, not just the unit price.

## Next: the bill can be computed offline, quality only shows up in production

This post was about money: how much extra cache a switch writes, and at which points a switch costs nothing extra. The other half is invisible here. When reasoning is dropped after a switch and a new model takes over a history someone else wrote, whether quality gets worse is not something an offline bill can tell you. [Order 7](/posts/ai/2026-12-20-llm-auto-model-online-rollout-en) picks this up: what a decision log should record, how to run shadow and small-traffic experiments, and how to confirm on real traffic that a router isn't quietly lowering quality.

## References

- [Wang et al. — Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762) (arXiv 2610.02762 v1, 2026-10-02; preprint; Limitations, "Single-turn routing")
- [GitHub Blog — Copilot Fusion: #1 among coding agents, at one-third the cost](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) (2026-12-07; vendor-reported, includes online experiments)
- [GitHub Blog — Getting more from each token: How Copilot improves context handling and model routing](https://blog.github.com/ai-and-ml/github-copilot/getting-more-from-each-token-how-copilot-improves-context-handling-and-model-routing/) (2026-06-17; vendor-reported)
- [GitHub Docs — Optimizing your AI usage](https://docs.github.com/en/copilot/tutorials/optimize-ai-usage) ("Preserve the cache", "Use cheaper models for subagents")
- [OpenAI — Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching) ("Which settings affect the cached prefix?", cache lifetime)
- [OpenAI — Reasoning models](https://developers.openai.com/api/docs/guides/reasoning) (reasoning item removal across requests, configuration_update)
- [Anthropic — Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) (pricing, cache storage and sharing)
- [Anthropic — Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) (switching models mid-conversation, thinking and prompt caching, thinking with tool use)
- [Anthropic — Preserved thinking](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking) (switch models and back, prefix check)
- [Anthropic — Per-message effort](https://platform.claude.com/docs/en/build-with-claude/effort-per-message) (beta)
- [Anthropic — Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)
- [LiteLLM — Auto Router: Prompt Caching](https://docs.litellm.ai/docs/auto_router/prompt_caching), [Prompt Caching Works with Auto Router](https://docs.litellm.ai/blog/auto-router-prompt-caching-benchmark) (2026-07-31; vendor-reported)
- [LiteLLM — Auto Routing (session affinity, deployment affinity)](https://docs.litellm.ai/docs/proxy/auto_routing), [v1.97.0 release notes](https://docs.litellm.ai/release_notes/v1.97.0/v1-97-0) (2026-08-16)
- [OpenRouter — Auto Router (session stickiness)](https://openrouter.ai/docs/guides/routing/routers/auto-router)
- [Requesty — Auto Routing](https://docs.requesty.ai/features/auto-routing)
- [Microsoft Learn — How model router works](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router-how-it-works) (2026-11-18; session affinity and prompt caching)
- On this site: [Faster generation, part 2: KV cache (NTU ML2026)](/posts/ai/2026-09-30-ntu-ml2026-kv-cache-en), [Prefill/decode disaggregation, KV cache, and heterogeneous hardware (CMU 11-868)](/posts/ai/2026-09-30-cmu11868-serving-at-scale-kv-cache-en), [Claude Code plan analysis](/posts/ai/2026-04-02-agent-cli-claude-code-en), and in this series [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en), [order 1](/posts/ai/2026-12-14-llm-auto-model-products-en), [order 5](/posts/ai/2026-12-18-llm-auto-model-router-evaluation-en)
