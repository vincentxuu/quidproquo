---
title: "A First Auto Without Labeled Data: Hard Filters, Rules, and Semantic Routing"
date: 2026-12-15
category: ai
type: deep-dive
tags: [llm-routing, model-routing, embedding, classification, litellm, cost-optimization]
lang: en
tldr: "A first Auto needs no labeled data for training a router: drop models that fail permissions, data region, modality, tools, or context length; pick the cheapest model on the task category's qualified list; fall back to the strongest remaining candidate when the classifier isn't confident; return an explicit error when nothing is left. Calibrate semantic-routing thresholds on labeled samples of your own traffic. semantic-router 1.x ships with no default threshold."
description: "How to build your own first Auto: a hard-filter checklist, a task-category-to-qualified-models table, and a fallback to a strong baseline when confidence is low. Covers LiteLLM's rule-based scorer, semantic-router's semantic routing, and decision models as classifiers, plus how to calibrate semantic thresholds and why similarity is not the probability of a correct answer."
draft: false
series:
  name: "AI Auto Model: Automatic Model Selection and LLM Routing"
  order: 2
---

> :globe: [中文版](/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing)

You can build a controllable, explainable Auto without any labeled data. It takes four steps: drop the models that can't take the request under hard constraints; decide which task category the request belongs to; pick the cheapest model from that category's list of models already confirmed to be good enough; and when the classifier isn't confident, or the list has no overlap with the remaining candidates, fall back to the strongest remaining candidate. If everything is excluded, return an explicit error instead of relaxing the policy. Designed this way, the worst case is "always use the strong model." It never does worse.

"No labeled data" here means no large batch of preference or quality labels for training a router (that's the order 3 route). You still need two small datasets: an evaluation set of a few dozen questions per task category, to decide which models qualify, and a few dozen real requests labeled by category, to calibrate the classifier's confidence.

[Order 1](/posts/ai/2026-12-14-llm-auto-model-products-en) ended by noting that most of the ten products' Auto modes do the same thing underneath: filter, classify, then pick something cheap. This post breaks that down into a version you can build yourself. By the end you should be able to write a hard-filter checklist and a "task category → candidate models" table for your own model pool, and say what data you need to calibrate a semantic-routing threshold.

The running example is the one from [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en): a small SaaS team's AI assistant with three models (a cheap, fast S; a mid-tier M; a frontier reasoning L) and three kinds of traffic: short translations, product-docs Q&A, and engineers fixing bugs in a coding agent.

## What the first version looks like

The diagram below is the full path from an incoming request to the model that serves it. Each of the three checks has a "no" exit, and every exit reaches an end: either the strong baseline or an explicit rejection.

```diagram
title: How a request gets narrowed down to one model
desc: The request first goes through hard filters, and gets an explicit error if no candidate is left. Otherwise it is classified; if confidence is low, or the category's qualified list has no overlap with the candidates, it falls back to the strongest remaining candidate. Only when both checks pass does it get the cheapest model on the qualified list.
caption: The strong baseline is "the strongest candidate that passed the filters," so it always exists whenever any candidate does. That is why there is only one failure end.
step: The request arrives and goes through hard filters: permissions, data region, modality, tools, context length
step: If no candidate is left, return an explicit error; never relax the policy
step: Otherwise classify it; if calibrated confidence is below the threshold, fall back to the strong baseline
step: If confident, look up the category's qualified list; if it shares no model with the candidates, fall back to the strong baseline too
step: If they overlap, pick the cheapest model in the overlap
---
<svg viewBox="0 0 640 624">
  <path class="dg-line" d="M240 30V48" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M240 108V132" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line dg-line--warn" d="M344 180H428" marker-end="url(#arrow-warn)" data-step="2"/>
  <path class="dg-line" d="M240 224V252" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line dg-line--dashed" d="M344 300H504Q512 300 512 308V328" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M240 344V372" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line dg-line--dashed" d="M344 420H504Q512 420 512 412V392" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line" d="M240 464V492" marker-end="url(#arrow)" data-step="5"/>

  <circle class="dg-dot" cx="240" cy="24" r="6" data-step="1"/>

  <g data-step="1">
    <rect class="dg-box" x="144" y="52" width="192" height="56" rx="6"/>
    <text class="dg-label" x="240" y="70" text-anchor="middle" dominant-baseline="central">Hard filters</text>
    <text class="dg-sub" x="240" y="92" text-anchor="middle" dominant-baseline="central">access, region, tools, length</text>
  </g>

  <g data-step="2">
    <path class="dg-box" d="M240 136L344 180L240 224L136 180Z"/>
    <text class="dg-label" x="240" y="170" text-anchor="middle" dominant-baseline="central">Any left?</text>
    <text class="dg-sub" x="240" y="192" text-anchor="middle" dominant-baseline="central">≥ 1 passed</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--warn" x="432" y="152" width="176" height="56" rx="6"/>
    <text class="dg-label" x="520" y="170" text-anchor="middle" dominant-baseline="central">Explicit error</text>
    <text class="dg-sub" x="520" y="192" text-anchor="middle" dominant-baseline="central">never relax policy</text>
  </g>

  <g data-step="3">
    <path class="dg-box" d="M240 256L344 300L240 344L136 300Z"/>
    <text class="dg-label" x="240" y="290" text-anchor="middle" dominant-baseline="central">Confident?</text>
    <text class="dg-sub" x="240" y="312" text-anchor="middle" dominant-baseline="central">calibrated ≥ bar</text>
  </g>

  <g data-step="3 4">
    <rect class="dg-box" x="424" y="332" width="176" height="56" rx="6"/>
    <text class="dg-label" x="512" y="350" text-anchor="middle" dominant-baseline="central">Strong baseline</text>
    <text class="dg-sub" x="512" y="372" text-anchor="middle" dominant-baseline="central">strongest candidate</text>
  </g>

  <g data-step="4">
    <path class="dg-box" d="M240 376L344 420L240 464L136 420Z"/>
    <text class="dg-label" x="240" y="410" text-anchor="middle" dominant-baseline="central">On the list?</text>
    <text class="dg-sub" x="240" y="432" text-anchor="middle" dominant-baseline="central">qualified ∩ left</text>
  </g>

  <g data-step="5">
    <rect class="dg-box dg-box--accent" x="144" y="496" width="192" height="56" rx="6"/>
    <text class="dg-label" x="240" y="514" text-anchor="middle" dominant-baseline="central">Pick the cheapest</text>
    <text class="dg-sub" x="240" y="536" text-anchor="middle" dominant-baseline="central">lowest price in overlap</text>
  </g>

  <text class="dg-edge dg-text--warn" x="386" y="168" text-anchor="middle" dominant-baseline="central" data-step="2">No</text>
  <text class="dg-edge" x="250" y="238" text-anchor="start" dominant-baseline="central" data-step="3">Yes</text>
  <text class="dg-edge" x="386" y="288" text-anchor="middle" dominant-baseline="central" data-step="3">No</text>
  <text class="dg-edge" x="250" y="358" text-anchor="start" dominant-baseline="central" data-step="4">Yes</text>
  <text class="dg-edge" x="386" y="408" text-anchor="middle" dominant-baseline="central" data-step="4">No</text>
  <text class="dg-edge" x="250" y="478" text-anchor="start" dominant-baseline="central" data-step="5">Yes</text>

  <line class="dg-rule" x1="20" y1="576" x2="620" y2="576"/>
  <text class="dg-tag" x="20" y="600" dominant-baseline="central">Legend</text>
  <rect class="dg-box dg-box--accent" x="76" y="592" width="16" height="16" rx="3"/>
  <text class="dg-small" x="100" y="600" dominant-baseline="central">Category pass</text>
  <path class="dg-line dg-line--dashed" d="M204 600H236"/>
  <text class="dg-small" x="244" y="600" dominant-baseline="central">Fall back</text>
  <rect class="dg-box dg-box--warn" x="348" y="592" width="16" height="16" rx="3"/>
  <text class="dg-small" x="372" y="600" dominant-baseline="central">Rejected</text>
</svg>
```

Two orderings in this diagram are deliberate:

- **"Any left?" comes before classification.** If no model survives the hard filters, there's no reason to call the classifier. When the classifier is an LLM or an external API, this saves a call and one round of data leaving your system.
- **The strong baseline is "the strongest remaining candidate," not one fixed model.** If you hard-code L as the baseline and this request's data region has already excluded L, falling back to L breaks the policy. Defining it as "the first candidate in your predefined strength order" means a baseline exists whenever any candidate does.

## Step one: hard filters drop what can't be used

Hard filters answer "can this model take this request," not "is it good." Fail any one and the model is out; excluded models never enter the comparison. At minimum, list these six:

| Condition | What it excludes | Where the data comes from |
|---|---|---|
| Permissions | Models this user, team, or API key isn't approved to use | Admin allow list |
| Data region | Endpoints outside the region the request's data must stay in | Endpoint locations, contracts |
| Modality | Text-only models when the request has images or audio | Model capability table |
| Tool calling | Models without tool calling when the request carries tool definitions | Model capability table |
| Structured output | Models that can't follow a required JSON schema | Model capability table |
| Context length | Models whose limit is below input + reserved output + protocol overhead | Capability table, token counts |

Context length is the easiest to get wrong. You need to count more than the user's message: the system prompt, the tool definitions (which often make up a large share of a coding agent's request), and the tokens you reserve for output. [LiteLLM's Auto Routing](https://docs.litellm.ai/docs/proxy/auto_routing) has a "move up a tier if it doesn't fit" check. Its estimate covers the system block, instructions, and serialized tool definitions, and by default it only uses 95% of the window to leave some headroom.

Off-the-shelf products don't always do this step for you. The [Microsoft Foundry model router](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router) docs say: "The effective context window is the smallest context window among the models in your pool." One short-context model in the pool lowers the length the whole router can guarantee; a long request only succeeds if it happens to be routed to a long-context model. Foundry's advice is to build a separate subset of long-context models. On the LiteLLM side, the Auto Router entry doesn't declare a context window of its own; real enforcement needs pre-call checks turned on, and the escalation check above is off by default. The common lesson: **length filtering doesn't happen automatically. You have to put it in step one yourself.**

When nothing is left, return an explicit error. Two kinds of failure need to be kept apart:

- **Policy failure**: no model satisfies permissions, region, capabilities, and length at the same time. Quietly relaxing the rule (say, sending EU data to a US endpoint) turns Auto into a back door around your policy. [Order 1](/posts/ai/2026-12-14-llm-auto-model-products-en) noted that Kiro's Auto can route to models outside the allow list, which is exactly this kind of problem. Return an error that names the condition no model could satisfy.
- **Availability failure**: the classifier times out or breaks. Falling back to a conservative route is right here. LiteLLM falls back to its rule-based scorer when a classifier fails; in its words, "A plugin that is down degrades routing; it never fails the request."

The difference: in an availability failure the candidates are still legitimate, you've only lost the basis for choosing among them; in a policy failure the candidate set is empty.

## Step two: task category → qualified list → cheapest

Every candidate that survives the hard filters *can* take the request. Now you decide which ones are *good enough*. The first version doesn't predict quality per request. It splits traffic into a few task categories, confirms a list of models that clear the quality bar for each category ahead of time, and at runtime picks the cheapest model in the overlap between that list and the candidates.

For the running example, the table looks roughly like this:

| Task category | Qualified list (cheapest first) | Basis |
|---|---|---|
| Short translation, tone rewrites | S, M | Spot checks show S's error rate is acceptable |
| Docs Q&A: pricing | S, M | The answer sits in one passage of the docs |
| Docs Q&A: refunds | M, L | Refund conditions must be applied correctly; wrong answers cost money |
| Docs Q&A: technical issues | M, L | Needs reasoning across passages; S often misses conditions |
| Bug fixing (coding agent) | M, L | Needs multi-step tool calls and long context |

The "Basis" column is what makes the table worth anything. The qualified lists aren't ranked by gut feeling: for each category, take a few dozen to a hundred real requests, have each candidate answer them, and judge who passes by hand or with a scoring rubric. This small evaluation set is also what you'll use against the baselines in order 5. Without it, the table is just intuition written into a config file.

### The quality bar is a knob you can explain

"Qualified" can be made precise as an allowed quality gap. Two cloud products are designed this way, and both spell out what the knob means:

- [Amazon Bedrock Intelligent Prompt Routing](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html) has you choose a fallback model as an anchor and set a "response quality difference." The docs' example: set 10% with Nova Lite as the anchor, and the router switches to Nova Pro only if its predicted response quality is more than 10% better.
- The [Foundry model router](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router)'s three modes are three quality bands: Balanced picks the cheapest model within "1–2%" of the best model's quality, Cost widens that to "5–6%," and Quality ignores cost entirely.

What makes these knobs useful is that you can say them out loud: "we accept quality up to 2% below the strongest candidate in exchange for cost," and managers and auditors will understand. The difference is that Bedrock and Foundry use a model to predict quality per request, while the first version replaces that prediction with each category's offline evaluation. It's coarser, but every cell traces back to evaluation data.

## Classifiers: rules, semantic matching, decision models

Deciding which category a request belongs to needs a classifier. All three approaches below can start without labeled data; they differ in cost, latency, and explainability.

### Rules: LiteLLM's seven-dimension weighted scorer

The cheapest classifier is a set of rules. The default classifier in LiteLLM Auto Routing is a heuristic scorer: no API calls, under a millisecond. It scores each request on seven dimensions and maps the score to one of four tiers, SIMPLE, MEDIUM, COMPLEX, and REASONING:

| Dimension | What it detects | Default weight |
|---|---|---|
| codePresence | "function", "class", "api", "database", etc. | 0.30 |
| reasoningMarkers | "step by step", "think through", "analyze" | 0.25 |
| technicalTerms | "architecture", "distributed", "encryption" | 0.25 |
| tokenCount | Very short (under 15) or very long (over 400) | 0.10 |
| simpleIndicators | "what is", "define", greetings | 0.05 |
| multiStepPatterns | "first...then", numbered steps | 0.03 |
| questionComplexity | Multiple question marks | 0.02 |

There's also a hard rule: two or more reasoning markers in the ask send it straight to REASONING, whatever the weighted score.

The table is worth copying less for the weights than for two design decisions:

- **Score only the human's ask.** LiteLLM walks the message list newest-first to find the last turn a human actually wrote, strips blocks injected by the harness (the execution framework wrapped around a coding agent) such as `<system-reminder>`, and never counts tool output. In the docs' words, that's how "fix this typo" and "refactor the auth subsystem" each get scored on their own instead of being forced onto the same tier by the 40k-token system prefix they share.
- **The system prompt can't trigger the reasoning tier.** Reasoning markers only read the human's ask, so a system prompt that says "Always think step by step" doesn't pin every request in the session to REASONING.

The weakness is just as clear: the keyword lists are generic. LiteLLM's own docs point out that the built-in list has "tcp" but not "udp," "api" but not "kafka," and you extend it with `custom_technical_keywords`. Rules only see surface words; the same meaning phrased differently slips past. This site's [Multi-Model Routing open-source tools post](/posts/ai/2026-04-02-multi-model-routing-opensource-tools-en) takes apart another 14-dimension scorer and a budget ladder (start on a cheap model, move up when verification fails) if you want a comparison; gateway routing, retry, and fallback settings are covered in the [LiteLLM post](/posts/ai/2026-08-22-litellm-gateway-en), and metadata-only conditional routing in the [Portkey post](/posts/ai/2026-08-22-portkey-ai-gateway-en).

### Semantic routing: compare against example utterances

Semantic routing addresses the "phrased differently" problem. You write a few example utterances per category; the system embeds them and stores the vectors. An incoming request is embedded too, and the system checks which category's utterances it's closest to. [aurelio-labs/semantic-router](https://github.com/aurelio-labs/semantic-router) is a common open-source implementation, and [LiteLLM's older semantic auto router](https://docs.litellm.ai/docs/proxy/auto_routing_semantic) is built on that package (it's now marked deprecated; the new version folds semantic matching into keyword rules).

semantic-router's docs advise writing utterances the way your users actually talk, covering different ways of asking for the same thing, starting with 5 to 20 per category, and adding more when a category is broad or close to its neighbors.

The same matching shows up elsewhere: choosing a handful of tools out of hundreds to show the model (this site's [tool selection post](/posts/ai/2026-06-04-tool-selection-at-scale-en)), or having a RAG system decide the question type before retrieving ([Query Classification post](/posts/ai/2026-03-12-query-classification-adaptive-routing-en)). The mechanisms in both carry straight over to choosing models.

### Decision models as classifiers

The third option is a small model that reads the request and answers "which category." It can be an ordinary small LLM with structured output, or a model built for classification decisions, such as Jev and the other [decision models](/posts/tech/2026-10-22-ai-model-family-decision-models-en). LiteLLM's LLM and JEV classifiers and semantic-router 1.x's `DecisionRouter` all work this way.

It understands context better than embedding matching. LiteLLM's docs give an example: the assistant says "here is the plan, it is complex, should I execute?" and the user replies "yes." Looking only at the user's turn, the router puts "yes" on the cheapest tier. Turning on the option that also shows the classifier the assistant's previous reply lets it tell that "yes" approves a complex piece of work. The cost is one more model call per request, and earlier turns get sent to the classifier's provider; that change in what data leaves your system is one reason the option is off by default.

The three aren't exclusive. A common combination: keyword rules catch the clear-cut cases first (LiteLLM's `keyword_tier_rules` run before the scorer), and semantic matching or a decision model handles the rest.

## Calibrate the threshold on your own data

The most common misuse of semantic routing is the threshold. A classifier always has a "closest category"; the threshold decides how close is close enough. Below it, treat the request as belonging to no category and send it to the strong baseline.

What that threshold means changed between semantic-router's two major versions:

| | 0.x | 1.x (as of 1.4.0) |
|---|---|---|
| Parameter | `score_threshold` | `confidence_threshold` |
| Default | Each encoder had one, e.g. 0.3 for OpenAI `text-embedding-3-small`, 0.5 for FastEmbed | **None**: without one, the closest category always wins, however weak |
| What it's compared to | Raw similarity | A calibrated probability after `fit()` |

The `from semantic_router import RouteLayer` you'll see in older tutorials only exists in 0.0.x; 0.1 renamed it `SemanticRouter`, and 1.x renamed it again to `IndexedRouter`. When you upgrade from an old tutorial to 1.x, the dangerous part isn't the failed import, it's the vanished threshold. The [migration guide](https://docs.aurelio.ai/docs/semantic-router/v1/user-guide/guides/migration-to-v1) says that in 0.x an off-topic query usually came back as `name=None`; in 1.x without a threshold, everything gets a category. If your "not confident, use the strong baseline" path depends on `None`, the upgrade quietly removes it.

### Why raw similarity can't be the threshold

[semantic-router's calibration docs](https://github.com/aurelio-labs/semantic-router/blob/main/docs/user-guide/features/calibration.md) open with the reason: "A raw similarity of 0.8 means something different for every encoder, every set of routes and every kind of query." Swap the embedding model or add a category, and the same 0.8 means something else.

1.x fixes this with `fit()`: give it labeled queries and it learns a curve from raw score to the probability that the top category is right. The default is Platt scaling (an S-shaped curve, workable with tens of labeled queries); with hundreds or more you can switch to isotonic regression (a staircase curve that assumes only that a higher score is never less trustworthy). `fit()` returns a report with `accuracy` and `ece` (expected calibration error: the average gap between stated confidence and actual accuracy; 0 is perfect). After calibration, a confidence of 0.85 actually means "this category is right about 85% of the time," and the threshold becomes a policy you can reason about.

The calibration data has three rules, all from the official docs:

1. **Never fit on the utterances themselves.** An utterance always finds itself in the index at a similarity near 1, which real queries never reach. Fit on those and the calibrator learns that only near-perfect scores are trustworthy; real queries all come out unsure and pile onto the strong baseline. `fit()` warns when it spots this.
2. **Include queries that belong to no category, labeled `None`.** Without them, the calibrator never learns what off-topic looks like.
3. **Keep the test set separate from the calibration set.** Measure accuracy with `evaluate()` on data you didn't fit on, and choose the threshold there. The docs' advice: try a few values and pick the one whose mistakes you can live with.

Where does this data come from? Sample your own traffic and have someone label the categories. Like the evaluation set for the qualified lists, it's small: Platt scaling can start with tens of queries. But it has to be your traffic, and you refit whenever you change the encoder or the categories.

### Which category gets the strict threshold

semantic-router 1.x lets you set thresholds in three places, with precedence call > route > router. The docs' example sets 0.95 on a category that's costly to get wrong and 0.6 on one that's cheap to get wrong.

For model selection, the costly-to-get-wrong category is usually **the one that sends requests to a cheaper model**. In docs Q&A, misclassifying a refund question as "pricing" sends it to S, and a wrong answer there costs money. Misclassifying a pricing question as a refund just spends a little more on M. So the strict threshold belongs on "pricing," not "refund."

### Similarity is not the probability of a correct answer

Even a calibrated confidence answers only one thing: **the probability that this request was put in the right category.** It doesn't tell you whether the chosen model will answer correctly once it's there. That depends on whether the qualified list is right, which is a separate source of error.

LiteLLM's docs say it plainly in the JEV classifier section: the recorded `classifier_probabilities` (TypeSafe is the company behind Jev) "describe TypeSafe's choice, not independently measured correctness." This site's [semantic similarity ≠ retrieval relevance post](/posts/ai/2026-06-04-semantic-similarity-retrieval-relevance-gap-en) covers the retrieval version of the same trap: two passages being similar doesn't mean one answers the other.

### An example you can adapt

The code below follows the API in the semantic-router 1.4.0 docs; no execution output is included. The utterances are in English because the example encoder, `BAAI/bge-small-en-v1.5`, is an English model. For other languages, switch to a multilingual encoder, and refit after switching.

```python
# pip install "semantic-router[fastembed]==1.4.0"
from semantic_router import IndexedRouter, Route
from semantic_router.encoders import FastEmbedEncoder

routes = [
    # misclassifying into this route sends the request to a cheap model, so the bar is strict
    Route(name="pricing", confidence_threshold=0.9, utterances=[
        "how much is the pro plan", "do you offer annual discounts",
        "what does the team tier include", "is there a free trial"]),
    Route(name="refund", utterances=[
        "I want my money back", "I was charged twice",
        "how do I cancel and get a refund", "you billed me after I cancelled"]),
    Route(name="technical", utterances=[
        "the export keeps failing", "webhook returns 401",
        "sync stopped after the update", "SSO login loops forever"]),
]
router = IndexedRouter(
    encoder=FastEmbedEncoder(name="BAAI/bge-small-en-v1.5"),
    routes=routes,
    confidence_threshold=0.7,   # used by routes without their own bar
)

# X_calib / y_calib: sampled from real traffic and labeled, excluding the utterances above; off-topic queries labeled None
report = router.fit(X=X_calib, y=y_calib)   # FitReport(method, n, accuracy, ece)
print(report, router.evaluate(X=X_test, y=y_test))  # the test set must not overlap the calibration set

QUALIFIED = {                     # category -> qualified list (cheapest first), from offline evaluation
    "pricing":   ["S", "M"],
    "refund":    ["M", "L"],
    "technical": ["M", "L"],
}
STRENGTH = ["L", "M", "S"]        # strength order; the strong baseline is the first one still a candidate

class NoEligibleModel(Exception):
    """Policy failure: no model satisfies permissions, region, modality, tools, and length at once."""

def pick(query: str, candidates: set[str]) -> tuple[str, str]:
    """candidates are the models left after hard filters; returns (model, reason for the decision log)."""
    if not candidates:
        raise NoEligibleModel("no model satisfies permissions / region / modality / tools / context")
    fallback = next(m for m in STRENGTH if m in candidates)
    try:
        choice = router(query)    # below the threshold, choice.name and choice.confidence are None
    except Exception as exc:      # availability failure: classifier broke, fall back, don't fail the request
        return fallback, f"cause=classifier_error error={type(exc).__name__}"
    allowed = [m for m in QUALIFIED.get(choice.name, []) if m in candidates]
    if allowed:
        return allowed[0], f"cause=category category={choice.name} confidence={choice.confidence:.2f}"
    return fallback, f"cause=fallback category={choice.name} confidence={choice.confidence}"
```

When the classifier errors out, `pick` takes the diagram's "not confident" path: fall back to the strong baseline and let the request complete. The second value `pick` returns is the reason for the decision log. As [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en) put it, without that log you can't answer "did routing cause the quality drop" after launch. LiteLLM likewise writes one line per decision with a `cause=` field (rule score, keyword hit, semantic hit, LLM classifier), so you can group decisions by cause later.

## Semantic routing's blind spot: routing by source, not difficulty

Semantic routing sorts requests by what they're about, not by how hard they are. The two are often related, but they're not the same.

[Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762) (October 2026) tested six commercial routers and named one common pattern **semantic matching**: queries from the same data source vary in difficulty, yet most routers send nearly all of a source to one model, which suggests they're routing by where the question came from rather than how hard it is. [vLLM Semantic Router](https://github.com/vllm-project/semantic-router), which routes by category, showed it most strongly. The authors' example: if the math questions in the training set happen to be hard, the router learns to send every math question to the strong model, even trivial ones.

That study used single-turn, English, public benchmark questions, not real traffic, but the mechanism it points to exists in the first version too. A "technical issues" category holds both "how do I reset my password" and "why does cross-region sync occasionally drop data." The qualified list has to be set by the hardest end, and the easy questions get overpaid.

Three things the first version can do about it:

1. **Cut categories where difficulty splits.** If "technical issues" spans too wide a range, splitting it into "setup and how-to" and "debugging and reasoning" helps more than adding more topic categories.
2. **Check the difficulty spread within each category in your evaluation set.** If S passes some questions in a category and fails others, the category mixes difficulties, and its qualified list will be set by the hardest batch.
3. **Keep the roster small.** The same study found that on its model set, three well-chosen models (two, in most cases) came close to the best achievable result; extra models just add ways to pick wrong. S, M, and L are enough.

## Walking the three kinds of traffic through

| Traffic | After hard filters | Classification | Result |
|---|---|---|---|
| Short translation, tone rewrites | S, M, L all pass | No semantic routing needed: requests arrive through the translation feature's own entry point, so a rule labels them "translation" | Qualified list S, M; picks S |
| Docs Q&A | When documents contain customer data, region limits exclude some endpoints | Semantic routing into pricing, refunds, technical issues; pricing bar 0.9 | Pricing with confidence ≥ 0.9 → S; refunds and technical → M; not confident → strongest remaining candidate |
| Coding agent bug fixing | Needs tool calls and inputs of tens of thousands of tokens, so S is excluded; M and L remain | Category is always "bug fixing" | Qualified list M, L; picks M. If the context exceeds M's limit, M is excluded too and only L remains |

The translation traffic shows something that's often overlooked: **if a rule can do it, don't use semantics.** Which feature a request came in through and what metadata it carries are the most accurate classification signals you have, no embeddings required. LiteLLM's custom classifier follows the same idea; its docs' example picks the tier by team or tenant plan without looking at the ask at all.

The bug-fixing traffic shows something else: the hard filters often decide most of the outcome. With only M and L left, there's not much for routing to save in the first place, and re-choosing every turn in a long agent conversation throws away the prompt cache. Order 6 works out that cost.

## How to confirm the first version isn't worse than the strong baseline

The design's guarantee is "the worst case equals always using the strong model." That guarantee holds on three conditions:

1. The hard filters don't miss anything (otherwise requests go to models that can't take them).
2. The qualified lists come from evaluation data, not impressions.
3. The confidence thresholds are calibrated on your own traffic.

Before launch, compare at least three setups on the same batch of requests: everything on the strong baseline, everything on the cheapest qualified model, and the first-version Auto, on both quality and cost. Count the classifier's own spend on the cost side. When LiteLLM reports how much its Auto Router saved, the baseline is the most expensive model in the hardest tier, net of the classifier calls; the docs also warn that the number can go negative, because switching models leaves the new one's cache cold. The full comparison method (paired comparisons, confidence intervals, comparing against random choice between two models) is in order 5.

## Self-check

Model capability table (a made-up scenario; k = 1,000 tokens):

| Model | Modality | Context limit | Tool calling | Data regions |
|---|---|---|---|---|
| S | Text | 32k | No | US, EU |
| M | Text, images | 128k | Yes | US, EU |
| L | Text, images | 200k | Yes | US |

For each of these five requests, which models should be excluded before any scoring?

- (a) Translate a paragraph from Chinese to English: about 1k tokens of input, 1k reserved for output.
- (b) A customer uploads a screenshot of an invoice and asks whether it's refundable.
- (c) Coding agent bug fix: 100k tokens of input, 16k reserved for output, about 6k of tool definitions, about 2k of protocol overhead (system prompt, message formatting), tool calling required.
- (d) Docs Q&A for an EU customer whose data must stay in the EU; about 40k tokens of input including retrieved documents.
- (e) A coding agent session for an EU customer whose data must stay in the EU; 150k tokens of input, tool calling required.

Answers:

- (a) None excluded; all three go on to classification.
- (b) Exclude S (no images).
- (c) Exclude S (no tools, and not enough length). For M, add it up: 100k + 16k + 6k + 2k = 124k, within 128k, so it stays, with only 4k to spare; L stays. If you follow LiteLLM's default of using only 95% of the window, M's usable length is about 121.6k and it should be excluded, leaving only L.
- (d) Exclude S (40k plus output exceeds 32k) and L (not in the EU); only M remains.
- (e) S has no tools, M is too short, L isn't in the EU; all three are excluded. Return an explicit error saying "no model satisfies both the EU data region and a 150k context," and don't send the data to the US just to make the request succeed.

The rule: unsupported modality, insufficient context (input + reserved output + protocol overhead), wrong data region, or no tool support. Any one of them excludes the model; if everything is excluded, return an explicit error and don't relax the policy.

## Next: once you have data

In the first version, the qualified lists and thresholds are set by people, and the granularity stops at the category: hard and easy questions in the same category get the same list. If you've accumulated preference data ("on this question, did the strong or the weak model answer better"), you can have a model learn "will the strong model win on this one" directly, pushing the decision down to each request. [Order 3](/posts/ai/2026-12-16-llm-auto-model-learned-routing-en) covers that route: what RouteLLM learns, how its threshold is set, and why a different batch of traffic can push it back to random.

## References

- [LiteLLM Docs — [Beta] Auto Routing](https://docs.litellm.ai/docs/proxy/auto_routing) (updated 2026-12-14)
- [LiteLLM Docs — Semantic Auto Router (deprecated)](https://docs.litellm.ai/docs/proxy/auto_routing_semantic)
- [aurelio-labs/semantic-router](https://github.com/aurelio-labs/semantic-router) (v1.4.0, 2026-12-08)
- [semantic-router — Calibration and thresholds](https://github.com/aurelio-labs/semantic-router/blob/main/docs/user-guide/features/calibration.md)
- [semantic-router — Migrating to v1](https://docs.aurelio.ai/docs/semantic-router/v1/user-guide/guides/migration-to-v1)
- [semantic-router — Routes](https://github.com/aurelio-labs/semantic-router/blob/main/docs/user-guide/components/routes.md)
- [Microsoft Learn — What is model router in Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router) (updated 2026-11-20)
- [AWS — Understanding intelligent prompt routing in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html)
- [Wang et al. — Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762) (arXiv 2610.02762, 2026-10-02)
- [vLLM Semantic Router](https://github.com/vllm-project/semantic-router)
- On this site: [Multi-Model Routing open-source tools](/posts/ai/2026-04-02-multi-model-routing-opensource-tools-en), [Semantic similarity ≠ retrieval relevance](/posts/ai/2026-06-04-semantic-similarity-retrieval-relevance-gap-en), [Picking the right tool from hundreds](/posts/ai/2026-06-04-tool-selection-at-scale-en), [Query Classification](/posts/ai/2026-03-12-query-classification-adaptive-routing-en), [Choosing a decision model](/posts/tech/2026-10-22-ai-model-family-decision-models-en), [LiteLLM gateway](/posts/ai/2026-08-22-litellm-gateway-en), [Portkey](/posts/ai/2026-08-22-portkey-ai-gateway-en)
