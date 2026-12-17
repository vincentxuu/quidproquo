---
title: "When LLM Cascades Pay Off: Cheap Model First, Verifier Error Rates, and Escalation Cost"
date: 2026-12-17
category: ai
type: deep-dive
tags: [llm-routing, model-routing, llm-as-a-judge, benchmark, cost-optimization, copilot-fusion]
lang: en
tldr: "A cascade lets a cheap model answer first and escalates to a strong model only when a verifier rejects the answer, so escalated requests pay twice and wait twice. With a 20:1 price ratio, a verifier that costs about one cheap call, and a 30% escalation rate, expected cost is 40% of always using the strong model, but quality depends on the verifier: in RouterBench's simulation, cascades clearly win only with verifier error rates up to 0.1 and degrade quickly past 0.2. Reach for a cascade first on tasks with objective verifiers such as unit tests or a JSON schema."
description: "The cost structure and operating conditions of LLM cascades: FrugalGPT's scorer and thresholds and why its 98% saving comes from one dataset, AutoMix's self-verification with the same small model and its POMDP that declines to escalate unsolvable queries, RouterBench's verifier error thresholds, recent evidence from Cascade Routing and conformal cascades, and how Copilot Fusion's cascade scores drafts and leaves file edits in place when it discards one."
draft: false
series:
  name: "AI Auto Model: Automatic Model Selection and LLM Routing"
  order: 4
---

> :globe: [中文版](/posts/ai/2026-12-17-llm-auto-model-cascade)

A cascade works like this: every request goes to a cheap model first, a verifier checks the answer, and the answer is returned if the verifier accepts it; only rejected requests are escalated to a strong model. Whether this pays off comes down to two numbers. The first is the **escalation rate**: an escalated request pays for both the cheap model and the strong one, and waits for both. The second is the **verifier's error rate**: when the verifier lets a wrong answer through, the user gets a wrong answer and the system never finds out.

The first number is usually easy to clear. With a 20:1 price ratio between strong and weak, and a verifier that costs about one cheap-model call, the escalation rate has to reach 90% before the cascade costs more than always using the strong model. The second number is the hard one. [RouterBench](https://arxiv.org/abs/2403.12031) measured it with a simulated verifier: at error rates up to 0.1, a cascade clearly beats every single model; past 0.2, performance degrades quickly. So cascades fit best where there is an objective verifier, such as unit tests for code or a JSON schema for structured output. If the only check you have is another LLM grading the answer, measure how accurate that judge is first.

The learned routers in [order 3](/posts/ai/2026-12-16-llm-auto-model-learned-routing-en) decide before any model is called, based on whether a query looks like the training queries where the strong model won; when that prediction is wrong, nothing catches it. A cascade moves the decision: it looks at what the cheap model actually wrote. This post answers two questions. When does "generate, then verify" beat "predict up front"? And how inaccurate can the verifier be before you start losing? By the end you should be able to estimate your own task's escalation rate and verifier error rate, and tell whether a cascade will be cheaper than predictive routing or a fixed strong model.

The running example is the same as in [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en): a small SaaS team's AI assistant with three models (cheap and fast S, mid-tier M, frontier reasoning L) and three kinds of traffic (short translations, product documentation Q&A, and bug fixing in a coding agent).

## The three parts of a cascade

A cascade has three components:

1. **A model chain**, ordered from cheap to expensive, such as S → L or S → M → L.
2. **A verifier** that reads the query and the answer and says how reliable the answer is. It can be a small trained classifier, the model checking itself, another LLM acting as judge, or a programmatic check (tests, schema, rules).
3. **An escalation rule**: accept if the verifier's score clears a threshold, otherwise send the request to the next model in the chain.

Compared with the routing in orders 2 and 3, the only difference is when the decision is made. A router looks at the query before calling anything and guesses which model will do well; a cascade looks at the answer after the call and judges whether it is good enough. [Cascade Routing](https://arxiv.org/abs/2410.10347) (ICML 2025) calls these ex-ante and post-hoc quality estimation. Its conclusion: routing depends on accurate ex-ante estimates and cascading on accurate post-hoc ones; when the post-hoc estimate doesn't carry clearly more information than the ex-ante one, the extra call a cascade pays for buys no better decision.

That the post-hoc estimate is more accurate sounds obvious: seeing the answer gives you more information than seeing only the question. The real question is whether that extra information is worth the extra call.

## The bill: escalated requests pay twice

The expected cost per request in a cascade has three parts:

> expected cost = one cheap call + one verification + escalation rate × one strong call

This is how the [AutoMix](https://arxiv.org/abs/2310.12963) paper accounts for cost; its verifier is the same small model, so it sets verification cost equal to one small-model call.

Run the numbers on the running example. Count one call to S as 1 unit, L as 20 units, verification as 1 unit, and an escalation rate of 30%:

- **Cascade**: 1 + 1 + 0.3 × 20 = 8 units, or 40% of always using L (20 units).
- **A predictive router that also sends 30% to L**: 0.7 × 1 + 0.3 × 20 = 6.7 units, or 33.5% of always using L.

The 1.3-unit gap is the price of deciding after seeing the answer: the 30% that got escalated paid for an extra S call, and every request paid for verification. To judge whether it's worth it, compare at equal cost: given the same 8-unit budget, a router could send (8 − 1) ÷ 19 ≈ 37% of requests to L. So the real question is whether the 30% the verifier picks is more accurate than the 37% the router would pick. Only if it is does the cascade pay off.

Latency is even simpler. Accepted requests wait for S plus verification; escalated requests wait for S, verification, and L in sequence. In a chat interface, that 30% of users will notice. [Copilot Fusion's documentation](https://docs.github.com/en/copilot/concepts/models/copilot-fusion) says it directly: the cascade and critique patterns "take longer because they include model calls for review."

One cost that is easy to miss: every request pays for S up front. If S almost never passes verification on some category of requests, the cascade is more expensive than calling L directly for that category. The conformal cascade study below runs into exactly this.

## FrugalGPT: the 98% comes from one dataset

[FrugalGPT](https://arxiv.org/abs/2305.05176) (Stanford, 2023) is the most cited starting point for LLM cascades. Its verifier is a DistilBERT regression model that reads the query and answer and outputs a reliability score between 0 and 1. The scorer is trained on labeled data: you need the correct answer for each query to teach it which answers are right. The model chain and per-step thresholds are also learned, to maximize overall accuracy under a budget.

The paper's HEADLINES example shows what gets learned. With a budget set to one fifth of GPT-4's cost, the learned chain is GPT-J → J1-L → GPT-4. GPT-J's answer is accepted if its score exceeds 0.96; otherwise J1-L is asked, and its answer is accepted above 0.37; only then is GPT-4 called.

The most quoted line from the abstract is "up to 98% cost reduction while matching GPT-4." The 98% is real, but it shows up on only one dataset:

```diagram
title: FrugalGPT's savings when matching the best single model: 98.3% on just one dataset
desc: HEADLINES gold-news classification saves 98.3%; OVERRULING legal classification saves 73.3%; COQA reading-comprehension QA saves 59.2%, and COQA's best single model is GPT-3, not GPT-4.
caption: Source: FrugalGPT arXiv 2305.05176 Table 3. Cost savings = 1 − FrugalGPT's cost to reach the same accuracy ÷ the best single model's cost, at March 2023 API prices. Scale: bars start at x = 24, 3.4 units per percentage point (bar end x = 24 + 3.4 × savings%).
---
<svg viewBox="0 0 440 300">
  <text class="dg-sub" x="32" y="28" dominant-baseline="central">Cost savings (%)</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="24" y="148" width="249.2" height="28"/>
    <rect class="dg-bar dg-bar--soft" x="24" y="220" width="201.3" height="28"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="24" y="76" width="334.2" height="28"/>
  <line class="dg-axis" x1="24" y1="72" x2="24" y2="252"/>
  <line class="dg-axis" x1="24" y1="252" x2="364" y2="252"/>

  <text class="dg-label dg-text--accent" x="366.2" y="90" dominant-baseline="central">98.3%</text>
  <text class="dg-sub" x="281.2" y="162" dominant-baseline="central">73.3%</text>
  <text class="dg-sub" x="233.3" y="234" dominant-baseline="central">59.2%</text>

  <text class="dg-label dg-text--accent" x="32" y="64" dominant-baseline="central">HEADLINES</text>
  <text class="dg-sub" x="136" y="64" dominant-baseline="central">Gold-news labels · vs GPT-4</text>
  <text class="dg-label" x="32" y="136" dominant-baseline="central">OVERRULING</text>
  <text class="dg-sub" x="136" y="136" dominant-baseline="central">Legal overruling · vs GPT-4</text>
  <text class="dg-label" x="32" y="208" dominant-baseline="central">COQA</text>
  <text class="dg-sub" x="136" y="208" dominant-baseline="central">Reading QA · vs GPT-3</text>

  <text class="dg-sub" x="24" y="272" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-sub" x="194" y="272" text-anchor="middle" dominant-baseline="central">50%</text>
  <text class="dg-sub" x="364" y="272" text-anchor="middle" dominant-baseline="central">100%</text>
</svg>
```

Three things to notice:

- **The tallest bar is the easiest task.** HEADLINES asks whether a financial news headline means gold prices go up, down, stay flat, or none of these: a four-way classification. Cheap models already do well on it, the scorer readily gives high scores, and nearly every query stops at the first step.
- **The baselines differ.** COQA's best single model is GPT-3, so its 59.2% is savings relative to GPT-3; it can't be compared directly with the other two bars, which are relative to GPT-4.
- **The prices are from March 2023.** Most of the models in the table have been retired, and today's price gaps are different. What carries over is the spread between datasets: HEADLINES and OVERRULING are both classification tasks, both compared against GPT-4, and they still differ by 25 percentage points.

The authors list two limitations. First, the scorer must be trained on labeled data from the same distribution as real traffic, so order 3's "new traffic, broken predictions" problem applies here too. Second, they observed a failure mode: every model in the chain gives the same answer, but the scorer isn't confident in the earlier ones, so the whole chain runs. You pay for every model and the answer never changes. The authors call avoiding this an open problem.

## AutoMix: let the small model check itself

FrugalGPT's scorer has to be trained separately. AutoMix (NeurIPS 2024, from IIT Delhi, CMU, Google, and others) takes a different route: **the verifier is the small model itself.**

Its self-verification recasts the question as "is this answer supported by the context?" The original document or dialogue and the small model's answer go back into the small model with a fixed few-shot prompt asking whether the answer is correct. It samples eight times and uses the fraction of "correct" votes as its confidence. No training is needed, but there is a precondition: the task has to come with context to check against. The paper only tests reading comprehension and dialogue reasoning, and its limitations section says explicitly that the design does not cover factual QA or commonsense reasoning. Without context to check against, the small model can only check itself against its own knowledge, and self-verification stops being reliable.

Self-verification confidence is noisy, so AutoMix adds a POMDP router (a partially observable Markov decision process) on top. Intuitively, it treats confidence as a noisy observation of question difficulty and learns three kinds of questions from training data:

- **Questions the small model handles well**: accept the small model's answer.
- **Questions only the large model handles well**: escalate.
- **Questions no model handles well**: don't escalate; return the small model's answer and save the large-model call.

The third category is something a threshold cascade can't do. A threshold only says "low confidence, escalate," but sometimes confidence is low because the question can't be answered at all, for example when the answer isn't in the context. Escalating then just pays twice. The paper's example is the qasper dataset: for the group of questions with the lowest confidence, the POMDP chooses not to escalate. The policy can be precomputed offline into a lookup table, taking under 1 ms per query at inference.

AutoMix's cost assumption is worth a look too. Verification samples eight times, but the authors count it as one call, because in these tasks the context is long and the answers are short, so most of the cost is reading the context. If your answers are long, verification costs more than one unit.

## How inaccurate can the verifier be?

Both papers above assume a reasonably accurate verifier. RouterBench (2024) asks the reverse: how accurate does the verifier have to be for a cascade to help?

It answers by simulation. The verifier is first given perfect knowledge of each answer's true score; then an error rate ε is added, so with probability ε the verifier flips its decision, rejecting answers it should accept and accepting ones it should reject. Results on MMLU, MBPP, and GSM8K:

- ε up to 0.1: the cascade clearly beats every single model, and also the Zero router (a baseline that mixes single models probabilistically; order 5 introduces it properly).
- ε above 0.2: performance degrades quickly.

The authors also note that this is a simulated upper bound, and that on some real tasks getting the error rate low enough may be hard. One more thing the simulation leaves out: real verifier errors are usually not symmetric and do depend on difficulty, with harder questions misjudged more often.

The two kinds of error cost different things, so look at them separately. Take the running example: suppose 70% of S's answers are good, and a perfect verifier would escalate exactly the other 30%. Now add ε = 0.2, the way RouterBench does:

- **False rejections** (good answers rejected): 70% × 0.2 = 14% of requests escalate for nothing. Of the 30% that should have been escalated, 6% get let through (next point), so the escalation rate is 30 − 6 + 14 = 38%, and cost goes from 40% to 48% of always using L. You can see this on the bill.
- **False acceptances** (bad answers accepted): 30% × 0.2 = 6% of requests deliver S's wrong answer to the user while the system logs "verification passed." You can't see this anywhere.

Cost rises by a few points, but the quality loss shows up on no bill and in no error rate. Order 8 comes back to failures like this, the ones error rates don't show.

When the verifier is another LLM, it brings its own biases: a preference for longer answers and for answers written by models from its own family. These biases concentrate errors on particular kinds of questions, unlike the uniform errors in RouterBench's simulation. The site's [Self-Reflection and LLM-as-Judge post](/posts/ai/2026-03-12-self-reflection-llm-as-judge-en) covers the blind spots of judge models.

## Recent evidence: check the verifier before choosing a cascade

Two studies from 2025 onward make "the verifier decides everything" more precise.

**Cascade Routing (ICML 2025, ETH Zurich)** derives the optimal strategies for routing and for cascading, then combines them into "cascade routing": at each step the system can choose which model to run next instead of following a fixed order. The experiments split into two situations:

- **Tasks with accurate post-hoc estimates**: SWE-Bench (fixing GitHub issues), where the ground-truth test cases tell you whether a patch is right. Plain routing can't beat the simplest baseline here, because it's hard to guess from the issue alone which model will fix it; methods that decide after seeing the result win clearly, with cascade routing beating the baselines by up to 14%.
- **Tasks with inaccurate post-hoc estimates**: multiple-choice and math reasoning, with quality estimated from the model's log probabilities. Cascade routing still matches or beats every baseline, but its lead shrinks to at most 1.2%.

The authors conclude that how accurate the quality estimator is matters more than which selection strategy you use. Note that the SWE-Bench experiment assumes you have the benchmark's ground-truth tests; when your own project's tests have gaps, post-hoc estimates are less accurate.

**Conformal Cascade (July 2026 preprint)** addresses how to set the threshold. In a typical cascade, the threshold ("accept if confidence > 0.8") has no fixed relationship to the error rate, so it has to be re-swept for every new model pair or task. This paper uses conformal prediction instead: given a labeled calibration set, it converts "the most errors I'm willing to accept" directly into a threshold. The small model samples 16 times; if only one candidate answer survives calibration, the answer is accepted, and if two or more do, the query is escalated. Across 18 multiple-choice benchmarks, it beat the best-tuned heuristic threshold on 49 of 72 model–benchmark pairs, tied on 6, and lost on 17. Both methods were tuned on the test set in this comparison, so 49/72 compares each method at its best, not deployment win rates.

Its conditions are spelled out clearly, and they are exactly where you'd get stuck building your own cascade:

- Answers must come from a finite set (multiple choice, or short answers that can be extracted); open-ended generation needs extra work.
- Calibration data must match the distribution of real traffic; the authors suggest at least 200 examples, and recalibration when traffic shifts.
- The guarantee is on the average error rate overall, not for each type of question or each group of users.
- **The small model's acceptance rate has to exceed the inverse of the cost ratio.** Their strong-to-weak cost ratio is 2.7, so the small model has to accept at least about 37% of queries on its own. On one exam benchmark, the small Phi model accepted none, the cascade escalated every query, and every small-model call was wasted. The authors recommend switching to the strong model outright when calibration acceptance falls below that line.

This paper has not been peer reviewed; its numbers are used here to illustrate conditions, not as a promise of results.

## Copilot Fusion's cascade: what a product does

[Order 1](/posts/ai/2026-12-14-llm-auto-model-products-en) mentioned GitHub's Copilot Fusion. It has three execution patterns: Single (one model does the work), Cascade, and Critique (one model drafts, other models critique it in parallel, and the original model revises; outside this series' scope). According to [GitHub's December 7, 2026 blog post](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) and the official docs, its cascade works like this:

- An efficient model attempts the step first.
- A **read-only judge** scores the result from 1 to 5; a score of 3 or more accepts the draft.
- Below 3, the work goes to a stronger model to repair.
- Billing charges each model used at its standard rate, with no separate Fusion fee; an escalated cascade therefore pays for two models.
- Not every effort level runs a cascade: the docs say Fusion Standard selects one model for each task, while Fusion High and Fusion Max can use more than one model for a task.

One line in the docs' limitations matters especially for coding agents: "If Copilot Fusion discards a draft, changes that the draft already made in your workspace, such as file edits, aren't undone automatically." The draft is thrown away, but its file edits stay in the workspace, and the next model picks up a project that has already been modified.

The same blog post also says when Fusion doesn't use a cascade. On long, multi-step, verifiable terminal tasks, every cost-quality-optimal configuration GitHub measured was a multi-model workflow; on multi-turn conversational tasks, no workflow beat the best single model. So Fusion runs most turns as Single and saves cascade and critique for work where a check changes the outcome. These are the vendor's own internal experiments, but they point the same way as the research above: whether the verifier has something concrete to check against decides whether a cascade is worth it.

## Running example: should each traffic type use a cascade?

**Short translations and tone rewrites**: no objective verifier. Whether a translation is correct and the tone right can only be judged by another model. Before using a cascade, measure the judge's error rate:

1. Sample 100 of S's translations and have a bilingual person label each "usable" or "not usable."
2. Have the judge score the same 100, and count how often it disagrees with the human labels, keeping false rejections and false acceptances separate.
3. The false-acceptance rate is measured over the translations the human marked "not usable" (if 70% of S's output is usable, that's only about 30 of the 100); the false-rejection rate is measured over the "usable" ones. The share of bad translations users actually receive is the unusable share × the false-acceptance rate; the false-rejection rate sets how much extra you pay for escalation. With only about 30 examples behind it, the false-acceptance estimate is much noisier than the overall disagreement rate, so sample more if you need it precise.

If disagreement can't be brought down to around 0.1, translation traffic is better served by order 2's rules (send everything to S) or by sending the whole category to M. A hundred samples can separate 0.05 from 0.3, but not 0.1 from 0.15; small differences need the confidence intervals in order 5.

**Product documentation Q&A**: this is AutoMix's home turf. The answer should be supported by the retrieved documents, so verification can be "give S the passages and its answer, and ask whether the answer is supported." Keep in mind this only checks that the answer matches what was retrieved, not whether retrieval found the right documents. Questions like order 3's "CSV export keeps failing," where the documents don't contain the answer at all, leave both S and L asking the user for more information. That is AutoMix's "no model can solve it" case: hand off to a person or ask the user for the error message, rather than escalating to L.

**Bug fixing in a coding agent**: unit tests are a ready-made objective verifier, and Cascade Routing's SWE-Bench results show this is where cascades fit best. Two things need handling first:

- **Drafts modify files.** When S's patch fails, the workspace has already been changed. If you build your own cascade, let S work in a separate git worktree or sandbox, apply its changes to the main workspace only after the tests pass, and throw the whole thing away if they fail, so L starts from a clean state. With Copilot Fusion, review the diff yourself before committing.
- **The tests must actually cover the bug.** A patch the tests don't cover can pass them without fixing anything: a false acceptance. Before fixing a bug, write a failing test that reproduces it, so the verifier is really checking this problem.

## Self-check

Question: a traffic stream has a 30% escalation rate, a 20:1 price ratio between strong and weak models, and a verification cost about equal to one small-model call. What fraction of the always-strong cost does the cascade cost? And what guarantees quality?

Answer:

- **Cost**: count one small-model call as 1 unit. Each request pays 1 for the small model and 1 for verification, plus a 30% chance of paying 20 for the strong model: 1 + 1 + 0.3 × 20 = 8 units. Always using the strong model costs 20 units, so 8 ÷ 20 = 40%.
- **Quality**: the verifier's error rate. The cost formula assumes the verifier picks exactly the 30% that should be escalated; bad answers it lets through go straight to users, and good answers it rejects push the escalation rate up. In RouterBench's simulation, cascades degrade quickly once the error rate exceeds 0.2.

Extension: under the same conditions, how high does the escalation rate have to get before the cascade costs more than always using the strong model? 2 + 20r = 20, so r = 90%. The cost break-even is very loose; the real threshold is the verifier.

Criterion: the cost formula has to include the first generation and the verification on every request, not just the escalation. Counting only "30% × 20" gives 30%, understating the cost by a quarter.

## Next: what's the baseline?

All three approaches are now covered: rule and semantic routing without data in order 2, learning win rates from preference data in order 3, and answer-then-verify here. Each post ran into the same pattern: the paper's numbers look great, and they change with a different dataset, a different batch of traffic, or a different verifier.

[Order 5](/posts/ai/2026-12-18-llm-auto-model-router-evaluation-en) deals with that: how do you tell whether a router or a cascade actually beats using one fixed model, or picking randomly between two well-chosen models? RouterBench's Zero router, cost-matched random baselines, and confidence intervals all get proper treatment there. For an overview of how cascades and routers compare on a single cost-quality chart, see the site's [post on resource-rational agents](/posts/ai/2026-06-04-agent-resource-rational-decisions-en).

## References

- [Chen, Zaharia & Zou — FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance](https://arxiv.org/abs/2305.05176) (arXiv 2305.05176 v1, 2023-05-09; §3, §4, Tables 1–3)
- [Aggarwal et al. — AutoMix: Automatically Mixing Language Models](https://arxiv.org/abs/2310.12963) (NeurIPS 2024; arXiv v5, 2025-01-19; §4–§5, Appendices A–B)
- [Hu et al. — RouterBench: A Benchmark for Multi-LLM Routing System](https://arxiv.org/abs/2403.12031) (arXiv 2403.12031 v2, 2024-03-28; §5.2–§5.3)
- [Dekoninck, Baader & Vechev — A Unified Approach to Routing and Cascading for LLMs](https://arxiv.org/abs/2410.10347) (ICML 2025; arXiv v6, 2026-11-26; §3, §5)
- [Dou, Lian & Li — Conformal Cascade: Distribution-Free Accuracy Guarantees for Multi-Tier LLM Inference](https://arxiv.org/abs/2607.25018) (arXiv 2607.25018 v3, 2026-07-31; preprint; §3, §5–§6)
- [GitHub Docs — About GitHub Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion)
- [GitHub Blog — Copilot Fusion: #1 among coding agents, at one-third the cost](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) (2026-12-07; vendor-reported)
- On this site: [Self-Reflection and LLM-as-Judge](/posts/ai/2026-03-12-self-reflection-llm-as-judge-en), [Resource-rational agents](/posts/ai/2026-06-04-agent-resource-rational-decisions-en), and this series' [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en), [order 1](/posts/ai/2026-12-14-llm-auto-model-products-en), [order 2](/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing-en), [order 3](/posts/ai/2026-12-16-llm-auto-model-learned-routing-en)
