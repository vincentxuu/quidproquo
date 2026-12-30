---
title: "Rolling Out an LLM Router Without Losing Quality: Decision Logs, Shadow, Canary, Crossover Trials, and Bandits"
date: 2026-12-20
category: ai
type: deep-dive
tags: [llm-routing, model-routing, ab-testing, multi-armed-bandit, observability, llm-evaluation, cost-optimization]
lang: en
math: true
tldr: "After a router passes offline evaluation, log every decision first (policy version, candidates, selection probability, the model that actually served, fallback, cost per attempt), run it in shadow to see how it would choose, then turn it on for a stable slice of users and run a non-inferiority comparison on online signals such as follow-up rate. Shadow shows only the decision distribution, never the chosen model's answers; bandit papers mostly use simulated feedback, and the one public production case I found (Ramp) learns latency and failures."
description: "The rollout path for an LLM router from offline evaluation to full traffic: which fields a decision log needs (OpenRouter router metadata, AgentCore not telling the caller which destination served), what shadow can and cannot show, canaries with stable per-user assignment, Databricks' crossover trial with nearly 800 engineers, how Cursor and GitHub define online signals and the traps they hit, comparing the same cohort with reweighting, and where bandit online learning stands (MixLLM, ParetoBandit, Ramp); with a rollout plan and sample-size calculation for document Q&A traffic."
draft: false
series:
  name: "AI Auto Model——自動選模與 LLM 路由"
  order: 7
---

> :globe: [中文版](/posts/ai/2026-12-20-llm-auto-model-online-rollout)

Once a router passes offline evaluation, three stages remain before full traffic. The prerequisite is recording every routing decision in a log; every later stage depends on it, and this post calls it step 0. Then run shadow, where the new router computes "who it would pick" without affecting users. Next, turn it on for a small, stable slice of users (a canary) and watch guardrails such as error rate, fallback (sending a request to a backup model when the first choice fails), and cost. Then use an A/B test or a crossover trial to show, on online signals defined in advance, that quality stayed within the allowed margin, and only then go to full traffic. Counting the offline evaluation already done and the final full rollout, the main figure has five steps; every step needs its rollback condition written down before it starts.

Each stage answers only part of the question. Decision-only shadow shows the router's decision distribution, but not how well the chosen model actually answers, because that answer is never produced. A small rollout catches obvious breakage, but the sample is too small to show quality held steady. Answering "did quality drop" requires observing the chosen model's actual output: paid double runs on a sample show the answers themselves, but only letting some users actually use the new router shows how users react. As for bandit methods, which let a router keep learning online, the papers mostly experiment with simulated feedback; the public production case I could find (Ramp) learns latency and failure rates, not answer quality.

[Order 6](/posts/ai/2026-12-19-llm-auto-model-multi-turn-switching-en) was about money: how much extra cache a model switch writes. Cost can be computed offline; quality only shows up on real traffic. This post answers: after offline evaluation passes, how do you confirm on real traffic that the router isn't quietly lowering quality? By the end you should be able to write a rollout plan for your own router: which metrics each stage watches and what triggers a rollback.

The example continues the scenario from [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en): a small SaaS team's AI assistant with three models, a cheap and fast S, a mid-tier M, and a frontier reasoning model L. In the running example of [order 5](/posts/ai/2026-12-18-llm-auto-model-router-evaluation-en), the team built a two-tier S/L rule router for document Q&A traffic, and offline evaluation put it inside the non-inferiority margin; today, all document Q&A goes to L. This post takes it live: shadow for a week, then turn it on for 10% of users, with "follow-up rate" and "escalation-to-human rate" as the online signals.

## Why passing offline isn't enough

Order 5's offline evaluation answered one question: on a frozen set of questions, does the router pick better than a coin flip? Three things show up after launch that the frozen set doesn't have.

- **Traffic shifts.** The evaluation set was sampled from one week; after launch the question mix changes with the product, the season, and who the users are.
- **Some costs can't be computed offline.** Cursor writes in [its post on how its router works](https://cursor.com/blog/how-cursor-router-works) (2026-08-06) that live testing captures effects that are hard to model offline, including token usage, caching, and the cost of switching models. Even with cross-validation and a held-out test set, "offline analysis still cannot fully capture how a policy will behave in production."
- **Users react.** GitHub gives an example in its [Copilot Fusion post](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) (2026-12-07): a learned router that looked strong offline lost engagement online because its reward ignored quota effects (more on this in the online-signals section). Since then, every candidate policy has to hold up on real traffic.

Users also won't tell you "the routing is wrong." [Order 1](/posts/ai/2026-12-14-llm-auto-model-products-en) covered ChatGPT: on GPT-5's launch day the autoswitcher was down for a chunk of the day, and Sam Altman said afterwards that "the result was GPT-5 seemed way dumber" (quoted by [TechCrunch](https://techcrunch.com/2025/08/08/sam-altman-addresses-bumpy-gpt-5-rollout-bringing-4o-back-and-the-chart-crime/)); in the same statement he promised to make it clearer which model is answering a given query. When routing fails, users experience a worse model. To tell whether routing caused it, you need records first.

## Step 0: the decision log

A decision log holds one record per routing decision. It isn't a stage but the prerequisite for all of them: shadow compares the old and new routers' decisions, the small-traffic experiment joins online signals back to "which model served this," and order 8 reads the fallback rate from it.

| Field | Why record it |
|---|---|
| Request, session, and user IDs (pseudonymized) | Join signals that arrive later (follow-ups, escalations) back to this decision; compare by user group |
| Routing policy version, model catalog version | Change a rule or the candidate list and the same question gets a different decision; without versions, two weeks of numbers aren't comparable |
| Candidate list with scores or estimated costs | Know what the router chose among, so you can study the questions where another model almost won |
| Chosen model and the reason | Check against rules or scores for systematic bias, such as the "route by question source" pattern from order 5 |
| Selection probability | When the router has a random component, record the probability it picked this model; you need it to evaluate a new policy from the log (explained in the bandit section) |
| Model that actually served, fallback or not | The chosen model isn't always the one that answered; after a fallback, log the one that produced the answer |
| Tokens, cache reads and writes, latency, and cost per attempt | One request can take several attempts, each billed; logging only the last one understates cost |
| Removed reasoning | The `input_transformations` from order 6: reasoning dropped on a model switch, invisible in error rates |

Two of these fields need attention because products don't always give them to you.

- **Reason and candidates.** [OpenRouter's Auto Router](https://openrouter.ai/docs/guides/routing/routers/auto-router) returns the router stage's details when the request carries the `X-OpenRouter-Metadata: enabled` header: `resolved_models` (the selected models in fallback order), `candidates` (each candidate's model, effort, capability tier, and estimated cost), and `reason` (why the policy selected or retained the route). The [field reference](https://openrouter.ai/docs/guides/routing/routers/jev-router) notes that the estimates are not final billed costs.
- **The model that actually served.** [AWS Bedrock AgentCore gateway](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html) fallback is transparent to the caller: you send one request and get one response, and the gateway adds no caller-facing indicator of which destination was used. Which destination served the request, and which ones the circuit breaker (which temporarily skips a destination that keeps failing) skipped, is in the routing logs the gateway vends.

So the log can't rely on the response alone. With a product that discloses its choice, store the metadata from the response; with one that doesn't, join the gateway's logs to your request records by request ID. For one example of setting up gateway logging, see the site's [Cloudflare AI Gateway post](/posts/ai/2026-08-30-cloudflare-ai-gateway-model-control-en); for connecting logs to evaluation and dashboards, see the [Arize Phoenix](/posts/ai/2026-08-22-arize-phoenix-observability-evaluation-en), [LangSmith](/posts/ai/2026-08-22-langsmith-observability-evaluation-en), and [Braintrust](/posts/ai/2026-08-22-braintrust-llm-evaluation-en) posts.

The log will contain users' questions. The routing decision itself only needs IDs, versions, scores, and usage; whether to keep full questions and answers, and for how long, follows your existing data-retention rules. Cursor's post also says that when it built its dataset from live traffic, it respected users' privacy mode and data-retention settings.

## Shadow: decision-only shows who it would pick; seeing answers takes a double run

Shadow means letting a new version receive real traffic without its output affecting users. Netflix, in its [post on routing in model serving](https://netflixtechblog.com/state-of-routing-in-model-serving-16e22fe18741) (2026-05-01), defines it as routing production traffic to a new model version without affecting the user experience, so performance can be compared. Those are traditional ML models like recommendation and fraud detection, and the new version actually runs, producing output to compare. For an LLM router, "actually runs" means calling the chosen model a second time and paying a second inference bill per request, so the common setup is decision-only shadow: every request is served by the current path as before, and the same request is also handed to the new router, which only records "which model it would pick" without calling that model. This section covers that first, and ends with how to add the version that actually runs on a sample.

A week of decision-only shadow can answer:

- **Decision distribution.** What share would the new router send to S and to L? What is it per traffic type, language, and high-risk category? How far is it from the share in offline evaluation? A large gap means traffic no longer looks like the evaluation set.
- **Where it disagrees with the current setup.** If everything goes to L today, which requests would the new router send to S? Hand-reviewing a few dozen often reveals categories the rules missed.
- **Estimated cost.** Input token counts are known, so input cost is exact; how many output tokens an uncalled model would produce is unknown, so you estimate from historical averages. Shadow cost is a range, not a bill.
- **The router's own overhead.** How much latency and failure rate the extra classification call or embedding adds.

It can't answer only one question, and it's the most important one: **how well does the chosen model answer?** For requests where the new router says S, L actually answered, and S's answers to those questions were never produced. Decision-only shadow collects decisions, not outcomes.

There are two ways to get outcomes:

- **Pay to run a sample twice**, which is Netflix-style shadow that actually runs, done on a sample. Sample shadow requests, actually call the model the new router picked, keep the answer from the user, and compare it with the current answer using human or LLM judges. The price is a second inference bill, and it only works for requests without side effects: document Q&A, yes; agent tool calls that edit files, send email, or write to a database, no. Running twice also means sending users' questions to one more model, so check first that this is within your data-processing commitments.
- **A small-traffic experiment.** Let some users actually use the new router and watch their behavior. That's the next two sections.

## Canary: small traffic, stable per-user assignment

A canary turns the new version on for a small share of traffic first, to confirm nothing is obviously broken before expanding. Netflix's routing layer offers dynamic traffic splitting for exactly this: roll a new model version out to a small, controlled percentage of users before a full launch, and switch traffic back to the stable version instantly when something goes wrong.

The unit of assignment should be the **user**, not the request, and each user should stay in the same group (for example, hash the user ID and take the remainder). Netflix asks its experimentation platform which cell a user is allocated to, then picks the model by cell. For an LLM router there are three extra reasons to assign by user:

- **Multi-turn conversations don't switch routers midway.** If the first half of a session uses the old rules and the second half the new ones, order 6's cache and reasoning-state problems leak into the results.
- **Signals are user-level.** Follow-ups, escalations, and abandoning a session midway are one person's behavior in one conversation, and user churn (not coming back) is per person by definition; if the same person flips between treatment and control, you can't tell which arm caused the signal.
- **Consistent experience.** Getting good and bad answers to similar questions is more confusing than being consistently a bit worse.

The canary's job is to catch breakage, so it watches **guardrail metrics**. A guardrail is not a goal you're trying to improve; it just must not get clearly worse. Guardrails come in two kinds, handled differently:

- **System guardrails**: error rate, latency (p95), fallback rate, cost per session. Every request has them and they react fast, so set alert thresholds in advance, for example roll back if the fallback rate exceeds twice control's.
- **Low-frequency behavior guardrails**: escalation rate. It's rare; 10% of users for three days gives the treatment group only about 600 sessions, enough to catch a multiple-fold spike but not a small rise. Small changes are left to the A/B test.

Watching several metrics and checking daily, rolling back as soon as any one is "significant," makes a false rollback far more likely than a single test would. Either set a stricter threshold for each metric, or use sequential testing, which is designed for repeated looks.

The canary doesn't prove quality held steady: the sample usually can't separate a small quality drop from noise, as the next section shows.

## A/B tests and crossover trials: showing quality stays within the margin

### A/B: two groups of users and a margin set in advance

An A/B test randomly splits users into two groups, one on the new router and one unchanged, and compares online signals over the same period. The judgment works as in order 5: set a **non-inferiority margin** before running, for example "follow-up rate at most 2 percentage points higher than control," The difference is treatment minus control; after running, check whether the upper end of its confidence interval crosses that line (lower follow-up is better, so the upper end is what matters). Why not run an ordinary test and see whether the groups differ significantly? Because "no significant difference" only means the evidence is insufficient: with a small enough sample, even a large quality drop won't be significant. A non-inferiority test flips this and requires the data to show that the difference is inside the margin.

One question often gets skipped: how many samples. Using the running scenario's numbers:

- Document Q&A has about 2,000 sessions a day, and the current follow-up rate is 20%. Follow-up rate is defined as "sessions with at least one same-topic follow-up ÷ sessions."
- Margin of 2 percentage points, one-sided significance level 2.5%, 80% power, assuming both groups truly have the same follow-up rate. The critical value for one-sided 2.5% is 1.96, the same as for a two-sided 95% interval: two-sided 95% leaves 2.5% in each tail, and a non-inferiority test looks at only one of them.
- With equal groups, each group needs about 6,272 sessions.

With unequal groups, what matters is that the two together are large enough: the condition is that 1/n_treatment + 1/n_control stays below a fixed value (computation in the fold below). With the "turn it on for 10% of users" plan from the start and the other 90% as control, treatment needs about 3,485 sessions; at about 200 a day, that's about 18 days. To finish within two weeks, treatment needs about 13% of traffic; a straight 50/50 split needs about 7 days.

So 10% is a good starting point for a canary, because a failure hurts few users. To show quality held steady within two weeks, raise the share somewhat once the guardrails look fine. When you do, restart the count from the day of the change, or compute the periods before and after separately and then combine them; don't pool the canary period's data in directly. Traffic and user mix can differ between the two periods, and pooling them biases the difference.

The calculation above also assumes sessions are independent, but the unit of assignment is the user, and the same user usually has several correlated sessions. The real requirement is larger; more importantly, the analysis can't compute the confidence interval with a formula that treats sessions as independent. That interval comes out too narrow and lets a router pass that shouldn't. Either aggregate the metric to one value per user before comparing, or use a variance estimate that accounts for clustering by user (cluster-robust standard errors or the delta method). For the full testing and sample-size method, see the site's [post on rigorously comparing agent changes](/posts/ai/2026-06-04-agent-change-rigorous-evaluation-en).

<details>
<summary>How the sample size is computed</summary>

For a non-inferiority test on two proportions, the sample sizes need to satisfy:

$$\frac{1}{n_T} + \frac{1}{n_C} \le \frac{\delta^2}{(z_{1-\alpha} + z_{1-\beta})^2 \, p(1-p)}$$

$n_T$ and $n_C$ are the treatment and control session counts, $p$ is the baseline proportion 0.2, $\delta$ is the margin 0.02, $z_{1-\alpha} = 1.96$ (one-sided 2.5%), $z_{1-\beta} = 0.84$ (80% power). The right side equals $0.0004 \div (2.80^2 \times 0.16) = 1/3{,}136$.

- Equal groups: $2/n \le 1/3{,}136$, so $n = 6{,}272$ per group.
- Treatment 10%, control 90% ($n_C = 9n_T$): $n_T = 3{,}136 \times 10/9 \approx 3{,}484.4$, rounded up to 3,485; at 200 a day that's 17.4 days, rounded up to 18.
- Two weeks, 28,000 sessions in total, treatment share $r$: need $r(1-r) \ge 3{,}136 \div 28{,}000 = 0.112$, so $r \ge 12.85\%$, rounded up to 13%.
- 50/50: $4 \times 3{,}136 = 12{,}544$ sessions in total; at 2,000 a day that's 6.3 days, rounded up to 7.

</details>

### Crossover trials: everyone is their own control

When there aren't many users but each one keeps using the product over time, you can have **the same person use both settings in turn**. This is a crossover trial. Databricks writes in its [Unity Gateway Smart Router post](https://www.databricks.com/blog/how-we-cut-our-coding-agent-costs-50-production-unity-gateway-smart-router) (2026-12-09) that it ran a two-week randomized crossover study with nearly 800 engineers: each person spent one week with routing on and one week without, so every engineer served as their own control.

Their self-reported results: the longest sessions cost nearly half as much, typical interactive sessions cost more than a third less; neither developer feedback nor workflow metrics showed a measurable drop in code quality or productivity; and engineers opted out of fewer than 2% of sessions. The post doesn't explain how quality was measured, and these are vendor-reported numbers.

The logic is the same as order 5's paired comparison: some people use the tool heavily on hard problems, others lightly; comparing each person's two weeks cancels out the differences between people, so the same headcount can detect smaller gaps. It has its own limits:

- **Randomize the order.** If everyone has routing off in week one and on in week two, and week two happens to hit a project deadline or a model release, you can't tell whether routing or timing caused the difference. Databricks calls its study a randomized crossover, a term that usually means each person's order (on first or off first) is randomized.
- **One period affects the next.** Users who learn to work around the router in week one no longer behave like newcomers in week two.
- **You need to recognize the same person.** Services for outside customers, where users come and go, often can only run A/B tests.

### Compare the same cohort

In any experiment, avoid having "people with routing on" differ from everyone else to begin with. Databricks recorded an example in another post, on [how it rolls out new models](https://www.databricks.com/blog/how-databricks-rolls-out-frontier-models-12000-employees-day-1) (2026-09-28). Comparing cost per session for new models, they found early adopters were mostly power users, so they compared the same group with its own usage a week earlier. That was still biased, because this group was trying harder problems with the new models than in an average session. They ended up stratifying sessions by single- versus multi-turn and whether any files were edited, then reweighting by stratum so both periods have the same session mix (for example, weighting both by the previous week's stratum shares) to get comparable numbers.

That example is about new models, not routers, but the lesson carries over: let users choose whether to turn routing on, and those who do will be a different group asking different questions. You should assign routing at random; when you can't, at least compare the same cohort before and after and reweight by traffic type.

## Online signals: defining "quality didn't drop"

Offline evaluation has reference answers; online doesn't. Online you can only use user behavior as a proxy, and if the signal is defined wrong, a rigorous experiment just measures the wrong thing precisely.

### How two companies define it

- **Cursor: what the user does next.** Its router dataset comes from live traffic, and performance is inferred from the user's next action: moving on to the next task is a strong positive signal, correcting the agent a strong negative one.
- **GitHub: user churn, in one experiment.** Order 6 cited the online routing experiment in Copilot CLI: re-checking the task during a session with the user's recent messages reduced user churn by 10.5% compared with routing once per session, at 7% higher cost. The post doesn't define the period over which churn was measured.

Document Q&A has no "next task," so two signals work instead:

- **Follow-up rate (primary metric):** the share of sessions in which the user asks about the same topic again shortly afterwards. If the answer didn't solve the problem, the user rephrases and asks again.
- **Escalation rate (guardrail):** the share of users asking for a human agent. Rarer than follow-ups, but more serious.

### Three traps in signals

**One: a per-turn reward misses costs that span turns.** GitHub's learned router that was strong offline and lost online had a reward that ignored quota effects. The post doesn't go into detail; what follows is my interpretation: when users have a usage allowance, picking an expensive model this turn spends allowance from later turns, which can make users run out sooner or use the product less because it drains fast; a router scored only on per-turn outcomes can't see that cost. Your online signal needs to cover a long enough span, at least the session or the user.

**Two: the same number can mean two things.** A lower follow-up rate can mean better answers, or users giving up by closing the window or going to a human. So pair the primary metric with guardrails: while follow-up rate falls, escalation rate and the share of sessions abandoned midway must not rise.

**Three: signals arrive late.** A follow-up may come minutes later, an escalation the next day, and user churn (not coming back) takes weeks to show. Fix the observation window in advance (for example, "follow-ups within 30 minutes of an answer") and compute the latest batch only after its window closes.

Finally, show that an online signal tracks quality before using it to decide. Sample a set of conversations and have people who know the product label whether the answer solved the problem, then check whether conversations with follow-ups really are labeled unsolved more often. Order 4 used the same method to measure agreement between an LLM judge and human labels.

## Bandits: routers that learn while running, and where they stand

Everything so far follows "fix a router, then evaluate it." The alternative is to let the router learn online: for each request, pick a model, see whether the result was good, and update the next choice. These methods are called bandits (multi-armed bandits), after slot machines: each model is a machine, you don't know which has the highest expected payout, and you learn by pulling.

### Intuition

A bandit has to handle two things at once:

- **You only see the arm you picked.** Pick S and you only learn S's outcome; whether L would have done better stays unknown. It's the same problem shadow runs into.
- **Exploration versus exploitation.** Always picking the model that looks best so far can miss one that's actually better but got unlucky early; exploring all the time wastes traffic on models that are clearly worse.

Thompson sampling is a common answer: keep a distribution of "where this model's performance might be" for each model, draw one value from each, and pick the highest draw. A model with little data has a wide distribution and occasionally draws a high value and gets picked, which is exploration; as data accumulates, the distribution narrows and choices settle down.

<details>
<summary>Evaluating a new policy from logs: why record selection probability</summary>

Shadow's problem can be approached another way: if the old policy chose models with some randomness, you can evaluate a new policy from the old logs. The [replay method](https://arxiv.org/abs/1003.5956) of Li et al. (WSDM 2011, 2010 preprint) is the most direct version. Assuming each option was logged as chosen uniformly at random, walk through the log; when the new policy happens to pick the same option as the log, keep the record and add its outcome, otherwise skip it. Because logging was random, the kept records have the same distribution the new policy would face live, so the estimate is unbiased. The price is throwing away most of the data: with K options only about 1/K is kept.

When logging isn't uniform, replay doesn't apply; use inverse propensity scoring (IPS) instead: divide each record's outcome by its probability of being chosen at the time, then average, so records that were unlikely to be chosen get more weight to make up for being sampled less often. It has three conditions:

- **Anything the new policy might choose, the old policy must have had some chance of choosing** (positivity). A fully deterministic rule router always has probability 1 or 0, so its log can't evaluate any new policy that would choose differently. That's why the log table above includes "selection probability," and why some traffic should keep random choices.
- **Tiny probabilities make the estimate unstable.** If random exploration runs on only a small share of traffic, rarely chosen models have very low probabilities; dividing by them produces huge weights, a few records can swing the result, and the variance blows up.
- **Single-step decisions only.** These methods assume the feedback for each decision is independent; session-level outcomes such as follow-ups, escalations, and churn come from a chain of decisions, and single-step replay or IPS can't evaluate them directly.

</details>

### Papers: mostly simulated feedback

In LLM routing bandit papers, feedback is mostly simulated from existing benchmark answers:

- [PILOT](https://arxiv.org/abs/2508.21141) (EMNLP 2025 Findings) treats routing as a contextual bandit (choosing a model based on each request's own features, rather than one fixed distribution per model), and the authors state that they simulate online learning using the RouterBench dataset.
- [MixLLM](https://arxiv.org/abs/2502.18482) (NAACL 2025) assumes user feedback: the user counts as satisfied if response quality exceeds 0.7 and waiting time is under 15 seconds. The gain from online training ranges from about 0.4 to 1.6 percentage points depending on the data split and feedback type; the authors note that online feedback is only available for the selected model, which limits it compared with offline training.
- [ParetoBandit](https://arxiv.org/abs/2604.00136) (2026 preprint) uses LLM-judge rewards, simulated on public benchmark prompts. It points out a production risk: in an experiment where one model's quality silently degrades, bandit baselines without closed-loop budget control (feeding realized spend back to the router and tightening choices when over budget) overshoot the cost target by up to 6.9×. The router notices the cheap model got worse and moves traffic to expensive ones, with nothing applying the brakes. The author lists validation on real traffic as the next step.

### Production cases: learning latency and failures

The public production case I found is Ramp, and it doesn't learn answer quality either. [Ramp](https://builders.ramp.com/post/thompson-sampling-model-routing) (2026-07-20) dynamically reorders the candidate list a caller sends to its internal LLM gateway (the same models across service tiers such as flex, standard, and priority):

- Failure rate is an exponentially weighted moving average, counting only provider-side failures; a caller sending an invalid request isn't held against the model.
- The latency distribution is learned with Thompson sampling.
- The probability of "failing, or not failing but missing the deadline" is combined with the model's relative cost into a score; options are sorted by it and tried in order, falling back on failure. The post doesn't say how the two are combined.

They launched it on a reranker use case with a 6-second deadline and report, from an experiment on a larger set of traffic, 26.3% lower cost and an error-rate difference of −0.09 percentage points (negative means the new strategy's error rate was lower; the post gives no baseline error rate, so the relative size can't be read off).

The choice makes sense: latency and failure feedback is immediate, objective, and available for every request, with no guessing whether the user was satisfied. Quality feedback is delayed, noisy, and only available for some requests. Until your online signal has been validated, letting a bandit shift traffic on a quality signal means optimizing a number whose meaning you aren't sure of yet. A safer order: launch a fixed router with the process above while logging selection probabilities; once the online signal is shown to track quality, consider handing over to a bandit, and always add a budget cap.

## A rollout plan

Put the steps into one flow, with what each one watches and when to stop. The offline holdout is the evaluation set order 5 sampled from real traffic and froze, where it compared four groups: fixed S, fixed L, cost-matched S/L random, and the router. The decision log is a prerequisite shared by all five steps and isn't drawn as one.

```diagram
title: Five steps from offline to full traffic, each with a stop condition set in advance
desc: Offline holdout, a week of shadow, a canary on 10% of users, an A/B test to full sample size, then full traffic with ongoing monitoring, in order. Each step lists its main metrics and stop condition; failing any step means stopping, rolling back to the current version, and reading the decision log. Only the A/B or crossover step answers, from real users' behavior, whether quality dropped; the decision log is a prerequisite shared by all five steps.
caption: Illustrative; metrics and numbers are this post's running scenario: about 2,000 document Q&A sessions a day, a 2-percentage-point non-inferiority margin on follow-up rate; with treatment at 10%, about 3,485 treatment sessions (about 18 days), and at 13% it finishes in two weeks. Shadow only records which model the new router would pick, without calling it; the canary only watches guardrails.
step: Offline holdout: four-group comparison and a non-inferiority margin
step: A week of shadow: decision distribution and estimated cost only
step: Canary: 10% of users, watch the guardrails
step: A/B or crossover: non-inferiority on follow-up and escalation rates
step: After full rollout, monitor per-model share and fallback rate
step: Fail any step, stop and roll back to the current version
---
<svg viewBox="0 0 440 512">
  <path class="dg-line" d="M138 88V112" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M138 188V212" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M138 288V312" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line" d="M138 388V412" marker-end="url(#arrow)" data-step="5"/>
  <path class="dg-line dg-line--warn" d="M260 52H320" marker-end="url(#arrow-warn)" data-step="6"/>
  <path class="dg-line dg-line--warn" d="M260 152H320" marker-end="url(#arrow-warn)" data-step="6"/>
  <path class="dg-line dg-line--warn" d="M260 252H320" marker-end="url(#arrow-warn)" data-step="6"/>
  <path class="dg-line dg-line--warn" d="M260 352H320" marker-end="url(#arrow-warn)" data-step="6"/>
  <path class="dg-line dg-line--warn" d="M260 452H320" marker-end="url(#arrow-warn)" data-step="6"/>

  <g data-step="1">
    <rect class="dg-box" x="16" y="16" width="244" height="72" rx="6"/>
    <text class="dg-label" x="138" y="34" text-anchor="middle" dominant-baseline="central">Offline holdout</text>
    <text class="dg-sub" x="138" y="56" text-anchor="middle" dominant-baseline="central">Watch: cost-matched random</text>
    <text class="dg-sub" x="138" y="74" text-anchor="middle" dominant-baseline="central">Stop: CI crosses margin</text>
  </g>
  <g data-step="2">
    <rect class="dg-box" x="16" y="116" width="244" height="72" rx="6"/>
    <text class="dg-label" x="138" y="134" text-anchor="middle" dominant-baseline="central">Shadow, one week</text>
    <text class="dg-sub" x="138" y="156" text-anchor="middle" dominant-baseline="central">Watch: decisions, est. cost</text>
    <text class="dg-sub" x="138" y="174" text-anchor="middle" dominant-baseline="central">Stop: mix drifts from eval</text>
  </g>
  <g data-step="3">
    <rect class="dg-box" x="16" y="216" width="244" height="72" rx="6"/>
    <text class="dg-label" x="138" y="234" text-anchor="middle" dominant-baseline="central">Canary, 10% of users</text>
    <text class="dg-sub" x="138" y="256" text-anchor="middle" dominant-baseline="central">Watch: errors, latency, cost</text>
    <text class="dg-sub" x="138" y="274" text-anchor="middle" dominant-baseline="central">Stop: alert threshold hit</text>
  </g>
  <g data-step="4">
    <rect class="dg-box dg-box--accent" x="16" y="316" width="244" height="72" rx="6"/>
    <text class="dg-label" x="138" y="334" text-anchor="middle" dominant-baseline="central">A/B or crossover</text>
    <text class="dg-sub" x="138" y="356" text-anchor="middle" dominant-baseline="central">Watch: follow-ups, escalation</text>
    <text class="dg-sub" x="138" y="374" text-anchor="middle" dominant-baseline="central">Stop: CI crosses margin</text>
  </g>
  <g data-step="5">
    <rect class="dg-box" x="16" y="416" width="244" height="72" rx="6"/>
    <text class="dg-label" x="138" y="434" text-anchor="middle" dominant-baseline="central">Full + monitoring</text>
    <text class="dg-sub" x="138" y="456" text-anchor="middle" dominant-baseline="central">Watch: model share, fallback</text>
    <text class="dg-sub" x="138" y="474" text-anchor="middle" dominant-baseline="central">Stop: share or guardrail off</text>
  </g>
  <g data-step="6">
    <rect class="dg-box dg-box--warn" x="324" y="32" width="100" height="440" rx="6"/>
    <text class="dg-label" x="374" y="232" text-anchor="middle" dominant-baseline="central">Stop</text>
    <text class="dg-sub" x="374" y="256" text-anchor="middle" dominant-baseline="central">Roll back</text>
    <text class="dg-sub" x="374" y="274" text-anchor="middle" dominant-baseline="central">Read logs</text>
  </g>

  <text class="dg-edge dg-text--warn" x="290" y="40" text-anchor="middle" dominant-baseline="central" data-step="6">fail</text>
  <text class="dg-edge dg-text--warn" x="290" y="140" text-anchor="middle" dominant-baseline="central" data-step="6">fail</text>
  <text class="dg-edge dg-text--warn" x="290" y="240" text-anchor="middle" dominant-baseline="central" data-step="6">fail</text>
  <text class="dg-edge dg-text--warn" x="290" y="340" text-anchor="middle" dominant-baseline="central" data-step="6">fail</text>
  <text class="dg-edge dg-text--warn" x="290" y="440" text-anchor="middle" dominant-baseline="central" data-step="6">alarm</text>
</svg>
```

Applied to the running scenario, the plan can look like this:

| Stage | Duration and scope | Main metrics | Stop condition |
|---|---|---|---|
| Offline holdout | Done (order 5) | Four groups (fixed S, fixed L, cost-matched S/L random, router) | Lower end of the interval for the difference from fixed L below −2 percentage points |
| Shadow | One week, all traffic, decisions only | Share sent to S (by category), estimated cost range, router latency | Share to S differs from offline evaluation by more than a pre-set amount; router errors or slows responses |
| Canary | 10% of users, first three days | System guardrails: error rate, p95 latency, fallback rate, cost per session; behavior guardrail: escalation rate | A system guardrail crosses its alert threshold; escalation rate clearly spikes |
| A/B | Raised to 13% once guardrails are fine, counting restarted from that day, run a full 14 days | Follow-up rate (primary); escalation and midway-abandonment rates (guardrails) | Upper end of the interval for the follow-up difference (treatment − control) above +2 percentage points; a guardrail significantly worse |
| Full | Ongoing | Per-model share of traffic served, fallback rate, cost per session, follow-up trend | Sudden shifts in model share or fallback rate; follow-up rate keeps rising |

Two things need to be ready on day one: complete log fields (every later step depends on them), and rollback as a switch (moving traffic back to the current version without a redeploy). Order 8 explains why the per-model share and fallback rate you monitor after full rollout reveal problems earlier than error rates do.

## Self-check

Question: after a week of decision-only shadow, the log shows the new router "would send 60% of document Q&A requests to S." Can you estimate post-launch quality from that?

Answer: no. Decision-only shadow only observed the decision distribution; there are no actual answers from S on that 60% of questions, because during shadow the current path answered all of them. The 60% figure can estimate cost (input cost exact, output cost a range) and check whether traffic drifted from the evaluation set, but quality has to come from one of two routes:

- **Paid double runs on a sample**: sample shadow requests, actually call S, keep the answer from the user, and compare it with the current answer. Watch privacy (questions go to one more model) and side effects (tool calls that write or send email can't be rerun).
- **A small-traffic experiment**: let some users actually use the new router, and run a non-inferiority comparison of follow-up and escalation rates against control.

Test: did you observe the chosen model's actual output?

## Next: from ramp-up validation to silent failures after full rollout

This post's process checks quality before and during the ramp-up: each time traffic expands, first show quality stayed inside the margin. After full rollout the problem changes form: the router itself hasn't changed, but providers, traffic, and users keep changing, and some failures never show up in error rates. The fallback field in the decision log is the first sign: a rising fallback rate means the chosen model answers less and less often and requests are handed to another model; cost may fall and error rates stay flat while quality shifts. [Order 8](/posts/ai/2026-12-21-llm-auto-model-silent-failures-en) covers these failures next: quality loss from fallback, retry amplification, and deliberate manipulation of the router.

## References

- [Cursor — How Cursor Router chooses the right model for the task](https://cursor.com/blog/how-cursor-router-works) (2026-08-06; vendor-reported; Building a dataset, Evaluating performance in production)
- [GitHub Blog — Copilot Fusion: #1 among coding agents, at one-third the cost](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) (2026-12-07; vendor-reported, includes online experiments; What we learned building Copilot Fusion)
- [TechCrunch — Sam Altman addresses 'bumpy' GPT-5 rollout](https://techcrunch.com/2025/08/08/sam-altman-addresses-bumpy-gpt-5-rollout-bringing-4o-back-and-the-chart-crime/) (2025-08-08)
- [OpenRouter — Auto Router](https://openrouter.ai/docs/guides/routing/routers/auto-router), [Jev Router: Seeing what the router did](https://openrouter.ai/docs/guides/routing/routers/jev-router)
- [AWS — Amazon Bedrock AgentCore: Model routing and fallback](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html) (Observability and billing)
- [Netflix Technology Blog — State of Routing in Model Serving](https://netflixtechblog.com/state-of-routing-in-model-serving-16e22fe18741) (2026-05-01; Key Capabilities of Switchboard)
- [Databricks — How we cut our coding agent costs by 50% in production with Unity Gateway Smart Router](https://www.databricks.com/blog/how-we-cut-our-coding-agent-costs-50-production-unity-gateway-smart-router) (2026-12-09; vendor-reported)
- [Databricks — How Databricks rolls out frontier models to 12,000 employees on Day 1](https://www.databricks.com/blog/how-databricks-rolls-out-frontier-models-12000-employees-day-1) (2026-09-28; vendor-reported; Cost tracking)
- [Li et al. — Unbiased Offline Evaluation of Contextual-bandit-based News Article Recommendation Algorithms](https://arxiv.org/abs/1003.5956) (WSDM 2011; §3, replay method)
- [Panda et al. — Adaptive LLM Routing under Budget Constraints (PILOT)](https://arxiv.org/abs/2508.21141) (EMNLP 2025 Findings)
- [Wang et al. — MixLLM: Dynamic Routing in Mixed Large Language Models](https://arxiv.org/abs/2502.18482) (NAACL 2025; §4.3, Table 1)
- [Taberner-Miller — ParetoBandit: Budget-Paced Adaptive Routing for Non-Stationary LLM Serving](https://arxiv.org/abs/2604.00136) (2026-03-31; preprint)
- [Ramp Builders — Online Learning for Cost-Efficient LLM Routing](https://builders.ramp.com/post/thompson-sampling-model-routing) (2026-07-20; vendor-reported)
- On this site: [Rigorously comparing agent changes](/posts/ai/2026-06-04-agent-change-rigorous-evaluation-en), [Cloudflare AI Gateway](/posts/ai/2026-08-30-cloudflare-ai-gateway-model-control-en), [Arize Phoenix](/posts/ai/2026-08-22-arize-phoenix-observability-evaluation-en), [LangSmith](/posts/ai/2026-08-22-langsmith-observability-evaluation-en), [Braintrust](/posts/ai/2026-08-22-braintrust-llm-evaluation-en); this series: [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en), [order 1](/posts/ai/2026-12-14-llm-auto-model-products-en), [order 5](/posts/ai/2026-12-18-llm-auto-model-router-evaluation-en), [order 6](/posts/ai/2026-12-19-llm-auto-model-multi-turn-switching-en)
