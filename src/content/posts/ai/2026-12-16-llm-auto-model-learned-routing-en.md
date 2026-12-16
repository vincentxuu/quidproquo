---
title: "How Learned Routers Pick a Model: Win Rates from Preference Data, Threshold Calibration, and Drift on New Traffic"
date: 2026-12-16
category: ai
type: deep-dive
tags: [llm-routing, model-routing, rlhf, benchmark, knn, cost-optimization]
lang: en
math: true
tldr: "A learned router such as RouteLLM learns from preference data whether the strong model will win on a given query, and a threshold sets what share of queries goes to the strong model. Calibrating the threshold fixes that share, not quality: trained on Chatbot Arena data alone, its routers did no better than random assignment on MMLU and worse than random on GSM8K. Before putting an off-the-shelf router on your traffic, have both models answer about a hundred of your queries and check that it beats random."
description: "How learned LLM routing works and where it breaks: how RouteLLM learns the strong model's win rate from Chatbot Arena preference data, how its four routers (SW ranking, matrix factorization, BERT, causal LLM) differ, the cost-quality curve of strong-model calls versus gap recovered, how to calibrate the threshold, and why a different batch of traffic can push it back to random."
draft: false
series:
  name: "AI Auto Model: Automatic Model Selection and LLM Routing"
  order: 3
---

> :globe: [中文版](/posts/ai/2026-12-16-llm-auto-model-learned-routing)

A learned router learns one probability: **on this query, will the strong model's answer beat the weak model's?** It learns that probability from lots of preference data ("same question, two models, who won"), then applies a threshold: if the predicted chance that the strong model wins is high enough, the query goes to the strong model; otherwise it goes to the weak one. Raise the threshold and more queries go to the weak model.

This works well on traffic that looks like the training data and can fall apart on traffic that doesn't. The authors of [RouteLLM](https://arxiv.org/abs/2406.18665) measured it themselves: trained on Chatbot Arena preference data alone, their routers performed about as well as random assignment on MMLU, and on GSM8K all four did worse than random. Calibrating the threshold doesn't fix this, because calibration only controls how many queries go to the strong model, not whether the right ones do.

The first version of Auto in [order 2](/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing-en) stopped at the category: hard and easy questions in the same category got the same qualified list. This post covers the next step: once you have preference data, let a model judge each request on its own. By the end you should be able to tell how far a router's training data is from your traffic, and pick an operating point for the threshold in terms of the share of strong-model calls.

The running example is the one from [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en): a small SaaS team's AI assistant with a cheap, fast model S, a mid-tier model M, and a frontier reasoning model L, serving three kinds of traffic: short translations, product-docs Q&A, and bug fixing in a coding agent.

## Same question: will the strong model win?

Take three questions from the docs Q&A traffic:

- "How much is the Pro plan per month?" The answer is on the pricing page. S and L both copy it. Tie.
- "I upgraded and then downgraded last month. Why was I overcharged this cycle?" This needs the upgrade/downgrade rules lined up with the billing cycle. S often misses a condition. L wins.
- "CSV export keeps failing." You need the error message to know why. Both models can only ask the user for more details. Tie.

Order 2 first sorts questions into "pricing", "refunds", and "technical", then looks up the category's qualified list. The second question might land in the same category as the first and get the same answer. A learned router wants to judge each question: the first and third are fine on S; only the second is worth paying for L.

To judge each question, you need to know which kinds of questions the strong model wins. That knowledge comes from preference data: have two models answer the same question, then have a person or a judge model decide who won, or call it a tie.

## Intuition: it learns the strong model's win rate

RouteLLM is research from UC Berkeley, Anyscale, and Canva, published in 2024 and last revised in February 2025. It frames the problem as a binary choice: models are split into "strong" and "weak", and the router only decides which class each query goes to.

The router itself does one thing: read a query and output the probability that the strong model wins. With that probability in hand, apply a threshold:

- below the threshold, send it to the weak model;
- at or above the threshold, send it to the strong model.

The higher the threshold, the fewer queries clear it, the more go to the weak model, and the more you save. The paper calls it the cost threshold, because it sets the cost directly.

This looks a lot like the "classifier confidence" in order 2, but they answer different questions. Classifier confidence answers "which category is this query in". The learned router's probability answers "is this query worth the strong model". The former still needs a lookup in the qualified list; the latter skips categories and ties straight to cost.

### Where the training data comes from

RouteLLM's main training data comes from Chatbot Arena: a user submits a question, gets answers from two anonymous models at once, and votes for the better one or a tie. The paper used about 80,000 battles; after dropping very short prompts, 65,000 comparisons remained, covering 64 models.

Two problems had to be handled first:

1. **It's sparse.** On average, battles between any two specific models make up less than 0.1% of the data. The authors grouped the 64 models into 10 tiers by Arena leaderboard score, treated the top two tiers as "strong" and the third as "weak", and turned "GPT-4 vs. Mixtral" into "strong group vs. weak group".
2. **Only the winner is kept, not the answers.** Training uses just the question and the win/loss label; model responses never enter training. The router learns "what kind of question the strong model tends to win", not "what a good answer looks like".

To cover question types Arena data misses, the authors added two kinds of augmentation:

- **Questions with known answers**: about 1,500 questions from the MMLU validation split, labeled automatically by checking which model got them right. This is under 2% of the data, yet the effect is large (more on that below).
- **An LLM judge**: questions from the Nectar dataset that already had GPT-4 responses, plus newly generated Mixtral responses, judged by GPT-4. About 120,000 samples, for roughly 700 US dollars.

Turning preference data into a win-rate model uses the same idea as an RLHF reward model (the Bradley–Terry model: the difference between two scores, passed through a sigmoid, is the win probability). The site's [CS224N post-training post](/posts/ai/2026-08-22-cs224n-post-training-en) walks from preference data to reward models if you want the derivation.

## Four routers

RouteLLM trained four routers plus a random-assignment baseline. They differ in how they turn a query into a strong-model win rate:

| Router | How it computes the win rate | Cost |
|---|---|---|
| SW ranking (similarity-weighted ranking) | Find training battles similar to this query, weight similar ones more, and solve a Bradley–Terry model on the spot | No training, but it solves once per query at inference; the slowest of the four |
| Matrix factorization (MF) | Learn a vector for "what kinds of questions each model suits" and compute the score gap between the strong and weak model on this query | Lightweight: about 10 epochs on one 8GB GPU; the authors recommend it as the default |
| BERT classifier | Feed the query to BERT and put a logistic-regression head on top to output the win rate | More parameters; with little data it loses to MF |
| Causal LLM classifier | Have Llama 3 8B read the query and predict the win/loss label as the next token | The most parameters; training takes 8 A100s |

SW ranking and MF both start by embedding the query; the paper uses OpenAI's `text-embedding-3-small`.

### The intuition behind matrix factorization

MF comes from recommender systems. A recommender splits a "users × items" rating table into two sets of vectors, one per user and one per item; the better they fit, the larger the dot product. RouteLLM swaps users for questions and items for models: each model gets a vector for what it's good at, and the query's embedding is projected into the same space. The better a model's vector fits the query's, the higher that model's score on this query.

The strong model's win rate is "strong model's score minus weak model's score" passed through a sigmoid. A larger gap pushes the win rate toward 1; similar scores put it near 0.5.

<details>
<summary>Formulas (paper Eq. 11–12)</summary>

Score of model $M$ on query $q$:

$$\delta(M,q) = w_2^{\top}\big(v_m \odot (W_1^{\top} v_q + b)\big)$$

$v_m$ is the model vector, $v_q$ is the query embedding, $W_1$ and $b$ project the query vector to the model vector's dimension, $\odot$ is element-wise multiplication, and $w_2$ collapses the result to one number.

Strong-model win rate:

$$P(\text{win}_s \mid q) = \sigma\big(\delta(M_s,q) - \delta(M_w,q)\big)$$

Routing rule: if $P(\text{win}_s \mid q) < \alpha$, send to the weak model; otherwise send to the strong model.

</details>

MF is the router the RouteLLM repo recommends by default, and it's the focus of the main chart below.

### The router's own overhead

Does the extra step eat the savings? The paper measured each router's cost per million requests; even the most expensive, SW ranking, adds no more than 0.4% of GPT-4's generation cost. Money isn't the issue; latency is. MF and SW ranking call the OpenAI embedding API for every query, which adds a network round trip and another place your data goes.

## The cost-quality curve: how much better than random

Comparing routers takes two numbers:

- **Cost**: the share of queries sent to the strong model. When the weak model's price is negligible (the paper estimates GPT-4 at 24.7 US dollars and Mixtral at 0.24 US dollars per million tokens), this share almost entirely determines cost.
- **Quality**: how much of the strong-weak gap the router recovers. The weak model's score is the starting point, the strong model's score is the end point, and the router lands somewhere in between; how far it lands from the start is the share recovered. The paper calls it PGR (performance gap recovered). Order 5 defines it formally along with other metrics; here the intuitive version is enough.

Sweep the threshold from high to low and the strong-model share goes from 0 to 100%; the gap recovered also goes from 0 to 100%. Plot it and you get a curve.

Random assignment is the reference line. Roll a die for each query: if 30% go to the strong model, you recover 30% of the gap in expectation, so random assignment is a diagonal. For a learned router to be useful, its curve has to sit above the diagonal: at the same 30% sent to the strong model, it recovers more than 30%.

```diagram
title: Recovering half the gap: MF sends 13.40% to the strong model, random needs 49.03%
desc: On MT Bench, the matrix-factorization router trained on Arena plus GPT-4-judge data recovers half the gap by sending 13.40% of queries to the strong model and 80% by sending 31.31%; random assignment needs 49.03% and 78.08%, almost on the diagonal.
caption: Source: RouteLLM arXiv 2406.18665 v4 Table 1 (MT Bench; strong model gpt-4-1106-preview, weak model Mixtral 8x7B). Filled and hollow dots are the table's four measured values; MF's start and end points are 0% and 100% by definition, and the dots are joined with straight lines as an illustration, not a measured curve. The diagonal is random assignment's expected value. Mapping: x = 80 + 4.4 × share, y = 340 − 2.8 × gap recovered.
---
<svg viewBox="0 0 640 400">
  <text class="dg-small" x="80" y="32" dominant-baseline="central">Gap recovered</text>
  <line class="dg-grid" x1="80" y1="60" x2="520" y2="60"/>
  <text class="dg-small" x="72" y="60" text-anchor="end" dominant-baseline="central">100%</text>
  <text class="dg-small" x="72" y="116" text-anchor="end" dominant-baseline="central">80%</text>
  <text class="dg-small" x="72" y="200" text-anchor="end" dominant-baseline="central">50%</text>
  <text class="dg-small" x="72" y="340" text-anchor="end" dominant-baseline="central">0%</text>
  <line class="dg-axis" x1="80" y1="340" x2="520" y2="340"/>
  <line class="dg-axis" x1="80" y1="60" x2="80" y2="340"/>

  <path class="dg-line dg-line--dashed" d="M143 200H291"/>
  <path class="dg-line dg-line--dashed" d="M222 116H419"/>

  <g class="dg-c-muted">
    <polyline class="dg-plot-line dg-plot-line--thin" points="80,340 520,60"/>
    <circle class="dg-point dg-point--hollow" cx="295.7" cy="200" r="4"/>
    <circle class="dg-point dg-point--hollow" cx="423.6" cy="116" r="4"/>
    <text class="dg-sub dg-text--series" x="352" y="276" dominant-baseline="central">Random (diagonal)</text>
  </g>

  <g class="dg-c-accent">
    <polyline class="dg-plot-line" points="80,340 139,200 217.8,116 520,60"/>
    <circle class="dg-point" cx="139" cy="200" r="4"/>
    <circle class="dg-point" cx="217.8" cy="116" r="4"/>
    <text class="dg-label dg-text--series" x="532" y="60" dominant-baseline="central">MF</text>
  </g>

  <text class="dg-small" x="147" y="214" dominant-baseline="central">13.40%</text>
  <text class="dg-small" x="304" y="214" dominant-baseline="central">49.03%</text>
  <text class="dg-small" x="226" y="130" dominant-baseline="central">31.31%</text>
  <text class="dg-small" x="432" y="130" dominant-baseline="central">78.08%</text>
  <text class="dg-edge" x="220" y="186" text-anchor="middle" dominant-baseline="central">3.66× fewer</text>
  <text class="dg-edge" x="336" y="130" text-anchor="middle" dominant-baseline="central">2.49× fewer</text>

  <text class="dg-small" x="80" y="360" text-anchor="middle" dominant-baseline="central">0%</text>
  <text class="dg-small" x="190" y="360" text-anchor="middle" dominant-baseline="central">25%</text>
  <text class="dg-small" x="300" y="360" text-anchor="middle" dominant-baseline="central">50%</text>
  <text class="dg-small" x="410" y="360" text-anchor="middle" dominant-baseline="central">75%</text>
  <text class="dg-small" x="520" y="360" text-anchor="middle" dominant-baseline="central">100%</text>
  <text class="dg-small" x="300" y="384" text-anchor="middle" dominant-baseline="central">Share of queries sent to the strong model</text>
</svg>
```

Three things to notice:

- **Random really does sit on the diagonal.** In the table, random assignment needs 49.03% to recover half the gap and 78.08% to recover 80%, almost exactly "recover what you send". That diagonal is the floor for any router.
- **Both multiples are relative to random.** To recover half the gap, MF sends 13.40% and random needs 49.03%: 49.03 ÷ 13.40 ≈ 3.66×. At 80% it's 78.08 ÷ 31.31 ≈ 2.49×. The paper's cost table (Table 6) reports exactly these two multiples.
- **"Half the gap" is not "half the quality".** Mixtral is already decent on MT Bench: when the router recovers half the gap, it scores 8.8, already 95% of GPT-4's 9.3. The smaller the gap to begin with, the less quality a given share of it represents.

### Two sets of savings, two baselines

RouteLLM's savings numbers use different baselines in different places. Separate them before quoting:

| Source | Claim | Relative to |
|---|---|---|
| Paper, Table 6 | 3.66× fewer strong-model calls on MT Bench | strong-model calls needed by **random assignment** |
| [LMSYS blog](https://lmsys.org/blog/2024-07-01-routellm/), [repo README](https://github.com/lm-sys/RouteLLM) | over 85% savings on MT Bench while keeping 95% of GPT-4's performance | **sending everything to GPT-4** |

On MT Bench, the two numbers are the same operating point with different baselines: the blog's "85%" comes from MF sending only 14% of queries to GPT-4, and the paper's "3.66×" compares that point against random assignment. On MMLU and GSM8K it's not just the baseline but the operating point that differs: the blog's numbers are taken where the router reaches 95% of GPT-4's performance, while the paper's Table 6 takes them where it recovers half the gap. Each holds on its own, but you can't convert one into the other.

Before reporting how much a router saves, state the baseline: all-strong, random assignment, or whatever you do today.

## Setting the threshold: calibration only controls the share

The threshold α has no intuitive meaning on its own. Whether MF's threshold is 0.116 or 0.3 tells you nothing about how many queries will go to the strong model, and the same value behaves differently across routers and traffic.

RouteLLM works backwards, from "what share should go to the strong model" to the threshold:

```bash
python -m routellm.calibrate_threshold --task calibrate --routers mf \
  --strong-model-pct 0.5 --config config.example.yaml
# For 50.0% strong model calls for mf, threshold = 0.11593
```

The mechanism is simple: compute the strong-model win rate for every query in a batch, then take a quantile. To send 50% to the strong model, use the median win rate as the threshold; to send 30%, take the 70th percentile. Then put `router-mf-0.11593` in the `model` field and the router uses that threshold. A threshold value that appears later in the same README section doesn't match the command's output; use whatever your own calibration run prints.

Two traps:

1. **The default "batch" is Chatbot Arena.** The command reads win rates precomputed on the Arena 55k battles. The README itself warns that the actual share will shift with real traffic and recommends calibrating on data that resembles the queries you receive. To use your own traffic, compute win rates on a batch of your queries yourself and take the quantile.
2. **Calibration fixes the share, not the quality.** Setting the threshold at the 70th percentile means roughly 30% of queries go to the strong model. It says nothing about how many of the 70% sent to the weak model are ones the strong model would have won. That depends on whether the router's win-rate predictions hold up on your traffic.

The second point is the next section.

## Why new traffic can push it back to random

The RouteLLM paper tested its routers on three benchmarks, with very different results:

| Benchmark | Trained on Arena data only | With augmented data |
|---|---|---|
| MT Bench (open-ended chat, GPT-4 judged) | MF and SW ranking clearly beat random | All four beat random; MF is best |
| MMLU (multiple choice, 57 subjects) | All four about equal to random | After adding ~1,500 MMLU validation questions, all clearly improve |
| GSM8K (grade-school math word problems) | All four **worse than random** | Beat random only after adding GPT-4 judge data |

The authors' explanation is distribution: MT Bench's open-ended questions look like what Arena users ask, while most MMLU and GSM8K questions fall outside Arena's distribution. They computed a similarity score between each benchmark and the training data; MT Bench scored highest, and the routers did best there too.

That's what "a different batch of traffic can push it back to random" means. The router learned "on Arena-style questions, which ones the strong model wins". Given questions from a different distribution, its win-rate ranking has little to do with reality, and the result is no better than rolling a die, sometimes worse. In their limitations section the authors write that real applications may have distributions quite different from these benchmarks, and suggest collecting a small amount of in-domain data for augmentation.

There's one more layer for non-English traffic: 81% of the Arena conversations are in English and only 3.1% in Chinese, and the paper doesn't separate Traditional from Simplified. A Traditional Chinese support question is further from Arena's distribution than MMLU is.

### The size of the gap matters too

[Hybrid LLM](https://arxiv.org/abs/2404.14618) (ICLR 2024, UBC and Microsoft) uses a similar binary setup and concludes "up to 40% fewer calls to the large model, with no drop in response quality". The table shows the condition behind that sentence:

- Llama-2 7B vs. 13B (small gap): with 40% sent to the small model, quality drops 0.0%.
- Llama-2 13B vs. GPT-3.5-turbo (medium gap): at 40%, quality drops about 3%.
- FLAN-T5 800M vs. Llama-2 13B (large gap): at 40%, quality drops 13.8%.

With a large gap, the small model loses almost every question, the "will the small model win" label is almost always 0, and the router has nothing to learn from. The authors relabeled the target as "did the small model lose by only a little", which brought the drop at 40% down to 10.3%: only a partial recovery. In the running example, the gap between S and L is usually larger than between M and L, so a router has a harder time learning the S/L pair.

### Evidence since 2025

Since RouteLLM, a few studies have compared routers under more consistent conditions:

- **Simple kNN keeps up.** [Rethinking Predictive LLM Routing](https://arxiv.org/abs/2505.12601) (2025, revised 2026) put many routers on the same benchmarks and found a well-tuned kNN (find the k most similar training questions and see which model did well on them) matches or beats learned routers. Their MF, modeled on RouteLLM, showed the largest drop of any method when trained and tested on different datasets; kNN showed the smallest.
- **Still near the top of a standardized ranking.** In [RouterArena](https://arxiv.org/abs/2510.00202) (2025), RouteLLM ranked second overall (the average of six rankings), strongest at picking the cheapest model that still answers correctly; on accuracy-focused rankings it sat near the bottom. The authors also note that RouteLLM depends on the OpenAI embedding API, which makes its latency noticeably higher than other routers'.
- **The repo stopped in 2024.** [lm-sys/RouteLLM](https://github.com/lm-sys/RouteLLM) last had a commit in August 2024, and PyPI stops at 0.2.0 (July 2024). The built-in routers were all trained on data for the gpt-4-1106-preview and Mixtral 8x7B pair. The paper's v4 shows that swapping in Claude 3 or Llama 3.1 pairs without retraining still beats random on MT Bench, but that's the benchmark closest to Arena.

Taken together: whether a learned router works depends mostly on how closely its training data resembles your traffic; architecture is secondary. The more complex the architecture, the more similar data it needs.

## Product Autos predict quality too

The cloud Autos in [order 1](/posts/ai/2026-12-14-llm-auto-model-products-en) are doing prediction internally as well:

- [Microsoft Foundry's model router](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router) is described as "a routing model, trained by Microsoft on billions of interactions" that judges how demanding each request is before dispatching it.
- [Amazon Bedrock's Intelligent Prompt Routing](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html) predicts the response quality of each model in a family, then picks a model based on the quality difference you set.

They face the same distribution problem, and you can't adjust it. Bedrock's limitations section is explicit: it's only optimized for English prompts, and it "can't adjust routing decisions or responses based on application-specific performance data". Foundry is also trained on Microsoft's own data. In other words, these Autos are a RouteLLM someone else trained for you: no need to collect preference data, and no chance to correct it with your own traffic. Order 2's "quality difference" knob still works, but that difference is computed from their predictions, not measured on your traffic.

## Running example: an off-the-shelf MF on docs Q&A

Say the team wants to use RouteLLM's pretrained MF to choose between S and L on docs Q&A traffic, aiming for only 30% to L. The order of operations:

1. **Hard filters still come first.** Order 2's checks for permissions, data region, and context length don't change; the learned router replaces the "category → qualified list" step, not the filters.
2. **Estimate the distance first.** The paper's measure of how much a benchmark resembles the training data is cheap: with the same embedding model, compute each of your queries' similarity to every Arena query, keep the highest, and average over all your queries. The paper used this score to explain its routers' results: MT Bench scored about 0.61 against Arena, MMLU and GSM8K 0.48–0.49. If your score lands near the latter or lower, expect the router to be close to random.
3. **Calibrate on your own queries.** Sample real questions from the last few weeks (de-identified), compute MF's strong-model win rate for each, and take the 70th percentile as the threshold. This ensures roughly 30% go to L.
4. **Have S and L both answer 100 questions.** Sample 100 from the same batch, run both models, and have someone who knows the product judge each one: L better, S better, or tie.
5. **Compute how much of the gap this threshold recovers.** With only "L better / S better / tie" labels, you can approximate it: ties don't affect the gap; score "L better" as +1 and "S better" as −1, sum over the questions the router sent to L, and divide by the sum over all questions. That's the share of the gap it recovers. If S-better questions are rare, this is roughly "the share of L-better questions the router sent to L". Finally, compare with random assignment's expected value at 30%: random recovers about 30%.

Why are steps 4 and 5 mandatory? Because step 3 only guarantees the share, and step 2 is only an estimate made in advance. MF was trained on Arena data, where only 3.1% of conversations are Chinese and none involve your product docs; your traffic is more likely than MMLU to fall outside its distribution. If it recovers only about 30% of the gap on these 100 questions, it's equivalent to random assignment on your traffic. Then you're better off going back to order 2's category table, where at least every cell traces back to evaluation data.

A hundred questions can tell "clearly better than random" from "about the same as random". They can't resolve a difference of a few percentage points. Deciding whether a small difference is real needs confidence intervals, which order 5 covers.

If the hundred questions look good, you can go one step further: add those human judgments to the training set as augmentation, the way the RouteLLM paper did, and retrain. In the paper, about 1,500 MMLU questions, under 2% of the data, took MMLU performance from near-random to clearly better.

## Self-check

Here is an excerpt from RouteLLM's Table 1 (MT Bench, strong model GPT-4, weak model Mixtral 8x7B):

| Router | Share sent to strong model to recover 50% of the gap | Share sent to strong model to recover 80% of the gap |
|---|---|---|
| Random assignment | 49.03% | 78.08% |
| MF (Arena + GPT-4 judge data) | 13.40% | 31.31% |

Question: MF recovers half the gap with 13.40% strong-model calls. How much does it save relative to random assignment? Relative to sending everything to GPT-4?

Answers:

- **Relative to random assignment**: random needs 49.03%, and 49.03 ÷ 13.40 ≈ 3.66, so MF makes about 1/3.66 as many strong-model calls, about 73% fewer. That's the paper's 3.66×.
- **Relative to all-strong**: all-GPT-4 is 100%, and 1 − 13.40 ÷ 100 = 86.6%, so about 86.6% fewer strong-model calls. The blog's "over 85%" uses this baseline (it reads the 14% point).

Extension: at 80% recovered, it's 78.08 ÷ 31.31 ≈ 2.49× relative to random, and 68.7% fewer than all-strong.

The rule: name the baseline before reporting a savings rate. The same router at the same operating point can be "3.66× fewer" or "86.6% fewer"; the difference is what you compare against.

## Next: answer first, then check

A learned router decides before any model is called, based on a prediction about the distribution; if the prediction is wrong, there's no recovery. The other route is to let the cheap model answer first, check whether the answer is good enough, and escalate only if not: escalated requests pay twice, but the decision is made on the actual answer. [Order 4](/posts/ai/2026-12-17-llm-auto-model-cascade-en) covers that route: when a cascade beats predicting up front, and how inaccurate the verifier can be before you start losing money.

This post only covers binary choice. For pools of three or more models, or decisions made step by step over a multi-turn conversation, there is research that trains routers with reinforcement learning (for example [Router-R1](https://arxiv.org/abs/2506.09033)), but the evidence is still limited to public benchmarks. For how to view the cost-quality trade-off as a Pareto curve, the site's [Resource Rationality for Agents post](/posts/ai/2026-06-04-agent-resource-rational-decisions-en) has an overview.

## References

- [Ong et al. — RouteLLM: Learning to Route LLMs with Preference Data](https://arxiv.org/abs/2406.18665) (arXiv 2406.18665 v4, 2025-02-23; Tables 1–3, 5–7)
- [LMSYS — RouteLLM: An Open-Source Framework for Cost-Effective LLM Routing](https://lmsys.org/blog/2024-07-01-routellm/) (2024-07-01)
- [lm-sys/RouteLLM](https://github.com/lm-sys/RouteLLM) (README, `routellm/calibrate_threshold.py`; last commit August 2024)
- [Ding et al. — Hybrid LLM: Cost-Efficient and Quality-Aware Query Routing](https://arxiv.org/abs/2404.14618) (ICLR 2024; Table 1)
- [Li et al. — Rethinking Predictive LLM Routing: When Simple kNN Beats Complex Learned Routers](https://arxiv.org/abs/2505.12601) (arXiv 2505.12601 v2, 2026-05-14; Tables 2, 4)
- [Lu et al. — RouterArena: An Open Platform for Comprehensive Comparison of LLM Routers](https://arxiv.org/abs/2510.00202) (arXiv 2510.00202 v3, 2025-11-27; Table 2)
- [Router-R1: Teaching LLMs Multi-Round Routing and Aggregation via Reinforcement Learning](https://arxiv.org/abs/2506.09033) (arXiv 2506.09033)
- [Microsoft Learn — What is model router in Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router) (updated 2026-11-20)
- [AWS — Understanding intelligent prompt routing in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html)
- On this site: [CS224N post-training](/posts/ai/2026-08-22-cs224n-post-training-en), [Resource Rationality for Agents](/posts/ai/2026-06-04-agent-resource-rational-decisions-en), and this series' [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview-en), [order 1](/posts/ai/2026-12-14-llm-auto-model-products-en), [order 2](/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing-en)
