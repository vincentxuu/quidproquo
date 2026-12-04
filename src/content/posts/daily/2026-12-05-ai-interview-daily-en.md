---
title: "AI Engineer Interview Drill — 2026-12-05: Paper Reading"
date: 2026-12-05
category: daily
type: digest
tags: [ai-engineer-interview, daily, paper-reading]
lang: en
description: "Today's paper is ViBES, which turns \"should I look again\" into a trainable action inside an agentic multimodal RAG loop. The drill is an interviewer asking how you'd turn an existing one-shot RAG system into a budgeted agentic version."
tldr: "Today's paper is ViBES (arXiv:2611.39967, Iowa State University, submitted 2026-11-29). It turns retrieval, evidence inspection, and image cropping in multimodal RAG into actions a policy picks within a fixed tool-call budget, with a reward that scores both final-answer correctness and recall of annotated gold evidence. At the 8B scale it beats a matched one-shot RAG baseline by 13.6 points on accuracy and 20.2 points on gold-evidence recall, and in a specialized domain it even outperforms a 32B general-purpose agent. The practice question is an interviewer asking how to design the reward when converting an existing one-shot customer-support RAG system into a budgeted agentic one."
series:
  name: "AI Engineer 面試日練"
  order: 108
---

> :globe: [中文版](/posts/daily/2026-12-05-ai-interview-daily)

## Today's Focus

Saturday is the fixed slot for Paper Reading: one paper that just landed on arXiv, worked through the way an interviewer actually tests it — they don't care whether you've memorized the paper, they care whether you can turn its core claim into one actionable engineering judgment call.

Today's pick is ViBES (Visual Budgeted Evidence Selection), a paper on how an agentic multimodal RAG system should decide whether and where to look again under a limited tool-call budget. Its position is direct: retrieval, evidence inspection, and image cropping are all actions the model itself chooses, not a pipeline an engineer hard-codes — and which action to pick is shaped by the reward used during training, not by making the context window bigger and stuffing everything in at once. That's exactly the kind of question LLM/agent engineering interviews love to probe: where does your agentic system's decision signal actually come from.

## Core Concepts, Fast

### Agentic RAG isn't one-shot stuffing — it's deciding what to look up, one budgeted step at a time

One-shot multimodal RAG runs a single retrieval pass, drops the top-k results into the prompt, and stops there. ViBES's policy instead picks one of four actions at every step — Retrieve (search the index), Inspect (read the detail of a record or image), Crop (zoom into part of an image), or Answer — all within a fixed tool-call budget (the paper uses 10 calls). The assumption behind this design is that the evidence an answer needs is often missing from the first retrieval pass, and the visual detail that actually matters often occupies only a small patch of an image that won't resolve without cropping in.

### The reward scores both whether the answer is right and whether the agent actually found the annotated gold evidence

ViBES trains in two stages, SFT followed by GRPO, with a reward that sums final-answer correctness and recall of the annotated gold-evidence records — not just whether the final answer happens to be right. The point of this design is to avoid rewarding a lucky guess: a guess that happens to land and an answer backed by evidence the agent actually gathered score identically under an outcome-only reward. Folding evidence recall into the reward is what forces the policy to actually surface the relevant records within its budget, rather than getting there by chance.

### ViBES-Lens: learning where to look in an image without bounding-box labels

A second problem multimodal agents run into is that the relevant visual detail may occupy only a small region of an image — cropping is needed to see it clearly — but training data rarely comes with human-drawn bounding boxes to supervise that. ViBES-Lens combines the agent's own reasoning state (the text it has written so far) with patch-level visual features to localize the region worth cropping, with no box annotation required at all. When an interviewer asks how you'd do visual grounding without labeled data, this is a concrete answer to reach for.

### Answering correctly and answering trustworthily aren't the same thing — the trajectory itself can predict correctness

The paper also measures something else: whether the agent's full trajectory — which actions it took, in what order — can itself predict whether the final answer is correct, scored with AUROC, ECE, and Brier score. ViBES-Lens improves that trajectory-level AUROC by a mean of 0.061 across six dataset/model configurations compared to ViBES without it, without giving up answer accuracy to do so. The lesson for interviews: whether a model "answers accurately" isn't the whole story — whether its own trajectory yields a trustworthy confidence score is a separate thing to validate before shipping.

### A small fine-tuned model beats a larger general one in a specialized domain

On the two general-purpose benchmarks, MC-Search and WebQA, the 8B ViBES beats a matched one-shot RAG baseline by an average of 13.6 points on answer accuracy and 20.2 points on gold-evidence recall. On SAGE, a specialized plant-disease benchmark, the fine-tuned 8B agent outperforms every external agent evaluated in the paper, including a 32B general-purpose model. And the trained behavior isn't locked to the agent harness it was trained in — ported to two different external harnesses without retraining, it keeps most of the gain, which suggests the policy learned a portable habit (when to keep looking, when to answer) rather than a trick overfit to one interface.

```diagram
title: How ViBES decides whether to look again or answer, under a fixed budget
desc: At every step the policy first checks whether the current evidence is enough to answer; if not, it picks an action (Retrieve, Inspect, or Crop), spends one unit of budget, and checks again; once the budget runs out it is forced to output its best current answer.
caption: Simplified: Retrieve, Inspect, and Crop are three separate actions in the paper, merged here into one node to foreground the decision that actually matters — whether to answer, and whether the budget is spent.
step: The question and input image enter the agent
step: The policy checks whether the current evidence is enough to answer
step: If it is, the policy outputs an answer directly
step: If not, it picks an action (Retrieve, Inspect, or Crop), spending one unit of tool budget
step: If the budget has run out, it is forced to answer now; otherwise it loops back and re-checks with the new evidence
---
<svg viewBox="0 0 680 540">
  <path class="dg-line" d="M320 34V56" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M320 104V144" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line dg-line--accent" d="M416 188H472" marker-end="url(#arrow-accent)" data-step="3"/>
  <path class="dg-line" d="M320 232V280" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line" d="M320 344V408" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line dg-line--warn" d="M416 452H472" marker-end="url(#arrow-warn)" data-step="5"/>
  <path class="dg-line dg-line--warn dg-line--dashed" d="M224 452H148Q140 452 140 444V196Q140 188 148 188H220" marker-end="url(#arrow-warn)" data-step="5"/>

  <circle class="dg-dot" cx="320" cy="28" r="6" data-step="1"/>

  <g data-step="1">
    <rect class="dg-box" x="236" y="56" width="168" height="48" rx="6"/>
    <text class="dg-label" x="320" y="80" text-anchor="middle" dominant-baseline="central">Question + image</text>
  </g>

  <g data-step="2">
    <path class="dg-box" d="M320 144L416 188L320 232L224 188Z"/>
    <text class="dg-label" x="320" y="179" text-anchor="middle" dominant-baseline="central">Enough to</text>
    <text class="dg-sub" x="320" y="199" text-anchor="middle" dominant-baseline="central">answer?</text>
  </g>

  <g data-step="3">
    <rect class="dg-box dg-box--accent" x="472" y="164" width="144" height="48" rx="6"/>
    <text class="dg-label" x="544" y="188" text-anchor="middle" dominant-baseline="central">Answer</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="188" y="280" width="264" height="64" rx="6"/>
    <text class="dg-label" x="320" y="304" text-anchor="middle" dominant-baseline="central">Pick an action</text>
    <text class="dg-sub" x="320" y="324" text-anchor="middle" dominant-baseline="central">Retrieve / Inspect / Crop</text>
  </g>

  <g data-step="5">
    <path class="dg-box" d="M320 408L416 452L320 496L224 452Z"/>
    <text class="dg-label" x="320" y="443" text-anchor="middle" dominant-baseline="central">Budget</text>
    <text class="dg-sub" x="320" y="463" text-anchor="middle" dominant-baseline="central">spent?</text>
  </g>

  <g data-step="5">
    <rect class="dg-box dg-box--warn" x="472" y="428" width="160" height="48" rx="6"/>
    <text class="dg-label" x="552" y="452" text-anchor="middle" dominant-baseline="central">Force an answer</text>
  </g>

  <text class="dg-edge" x="444" y="176" text-anchor="middle" dominant-baseline="central" data-step="3">yes</text>
  <text class="dg-edge" x="300" y="256" text-anchor="end" dominant-baseline="central" data-step="4">no</text>
  <text class="dg-edge" x="444" y="440" text-anchor="middle" dominant-baseline="central" data-step="5">yes</text>
  <text class="dg-edge dg-text--warn" x="120" y="320" text-anchor="end" dominant-baseline="central" data-step="5">no</text>
</svg>
```

## Today's Practice Question

### The Question

Your team runs a standard one-shot RAG customer-support system: a user question triggers one vector search, top-k document chunks get dropped into the prompt, and the LLM answers. You want to borrow ViBES's approach and turn it into a budgeted agentic retrieval system. The interviewer asks: how would you design the reward so the agent learns, within its budget, when to stop and when to keep looking — instead of burning through the whole budget wandering, or answering too early?

**Source**: Original, adapted from the reward design in arXiv:2611.39967 (ViBES) &nbsp;&nbsp; **Difficulty**: Advanced &nbsp;&nbsp; **Round**: System design / LLM engineering deep-dive

### How to Break It Down

1. **Clarify the problem first**: the clarifying questions worth asking in the room — what tool-call budget are we targeting, do we have human-annotated gold evidence to compute a recall signal against, and does this policy need to generalize to other agent frameworks later (don't train a trick that only works in your own harness).
2. **Build a framework**: following the paper, split the reward into two summed components — final-answer correctness and whether the agent actually recalled the annotated relevant documents. An outcome-only reward can't tell a lucky guess apart from an answer backed by evidence actually gathered; adding evidence recall is what forces the policy to surface the truly relevant documents within its budget.
3. **Go deep on the core trade-off**: the key tension is how strongly to weight the evidence-recall shaping signal — too strong, and the agent learns to spend its whole budget querying a few extra rounds before it's willing to answer, which slows responses without necessarily improving quality; too weak, and it degenerates back into reward based purely on the final answer, never learning when to keep looking. The paper's approach is to use SFT first to teach basic tool-use patterns (how to rewrite a query, how to read a result), then fine-tune on top of that with GRPO using the combined reward, rather than discovering everything from scratch with pure RL.
4. **Close strong**: emphasize that this reward only needs annotated gold evidence to compute — no extra critic or LLM judge to train — which is more stable and cheaper to maintain. It's also worth mentioning that the paper found a fine-tuned 8B model beating an un-tuned 32B general model in a specialized domain, which backs up the broader point: fine-tuning this way on your own data beats simply switching to a bigger model.

### Sample Answer (what to actually say in the room)

> I'd split this into two layers: what the reward is made of, and how to avoid the shaping signal overshooting. **Reward composition**: I wouldn't reward on final-answer correctness alone — following ViBES, I'd also score whether the agent recalled the annotated relevant documents. That separates "got lucky" from "actually found the evidence" — an outcome-only reward scores those identically, and the agent never learns when it should keep looking. I'd train in two stages: SFT on our existing support transcripts first, so the policy learns basic query rewriting and result reading, then RL fine-tuning on top of that using the combined reward — not pure RL from scratch.
>
> **Avoiding over-shaped behavior**: if the evidence-recall signal is weighted too heavily, the agent will learn to spend its whole budget querying a few extra rounds before answering — slower for the user, with no guarantee of a better answer; too light, and it degenerates back toward today's one-shot RAG. I'd run a small A/B to find the sweet spot for that weight, tracking two metrics together — average tool calls spent and answer accuracy — to confirm the change buys either "the same accuracy for fewer calls" or "better accuracy for about the same calls," not just more calls with nothing to show for it. Finally, I'd point out that this reward needs nothing beyond annotated data to compute — no extra judge model scoring every step — which keeps the maintenance cost lower than bolting on a separate scoring model.

### Self-Check

Use this table to check whether your answer covered the key points:

| Checklist Item | Covered? |
|---|---|
| Pointed out that an outcome-only reward can't tell a lucky guess from evidence-backed correctness | |
| Mentioned the reward should score both answer correctness and gold-evidence recall | |
| Noted that too-strong evidence-recall shaping burns the budget, too-weak degenerates to one-shot RAG | |
| Mentioned staged training (SFT for basic tool use, then reward-based fine-tuning) rather than pure RL from scratch | |
| Mentioned not needing an extra critic/judge as a cost advantage | |
| Bonus: proactively named a metric to validate the change (tool calls spent vs. answer accuracy), not just accuracy alone | |

## Further Reading

- [ViBES project page](https://vibes-lens.github.io/) — the authors' overview page with example trajectories, a good starting point before diving into the full paper
- [DeepEyes: Incentivizing "Thinking with Images" via Reinforcement Learning — arXiv:2505.14362](https://arxiv.org/abs/2505.14362) — the prior work ViBES's cropping action builds on, training a VLM with pure RL to decide when to crop into an image
- [MC-Search: Evaluating and Enhancing Multimodal Agentic Search with Structured Long Reasoning Chains — arXiv:2603.00873](https://arxiv.org/abs/2603.00873) — one of the benchmarks ViBES is evaluated on; its Search-Align method tackles the same "how do you teach multi-hop retrieval" problem

## References

- [arXiv:2611.39967 — ViBES: Learning Budgeted Multimodal Evidence Selection for Agentic Reasoning](https://arxiv.org/abs/2611.39967) — today's Paper Reading source, backing all five sections of "Core Concepts, Fast," Iowa State University, submitted 2026-11-29
- [arXiv:2611.39967 — full HTML text](https://arxiv.org/html/2611.39967v1) — backs the method details in the "Agentic RAG" and "reward" sections, and the SAGE benchmark comparison in the "specialized domain" section
- [ViBES project page](https://vibes-lens.github.io/) — backs the "Further Reading" link in today's practice question, example trajectories from the paper's authors
