---
title: "AI Engineer Interview Daily — 2026-12-15: Deep Learning & NLP"
date: 2026-12-15
category: daily
type: digest
tags: [ai-engineer-interview, daily, deep-learning]
lang: en
description: "Tuesday's topic is Deep Learning & NLP: practice explaining why LoRA fine-tunes a large model by training only two small matrices, how to pick rank and alpha, and the trade-off between learning more and forgetting less compared with full fine-tuning."
tldr: "LoRA freezes the original weights and trains only a low-rank update BA. B starts at zero, so training begins from the original model, and merged weights add no inference latency. In an interview, explain the alpha/r scaling and the finding that LoRA learns less and forgets less: at low rank it clearly trails full fine-tuning on continued pretraining."
series:
  name: "AI Engineer 面試日練"
  order: 118
---

> :globe: [中文版](/posts/daily/2026-12-15-ai-interview-daily)

## Today's Topic

Tuesday is Deep Learning & NLP. The last few weeks covered RoPE, KV cache, MoE routers and pre-norm, all about model internals. Today we switch to how you adapt an existing model to your own needs: LoRA fine-tuning.

Fine-tuning questions show up in almost every NLP and LLM interview, and interviewers rarely stop at "LoRA is a low-rank decomposition." They follow up. Why is B initialized to zero? What does alpha do? When should you not use LoRA? If you can chain those answers together, it works from phone screen to onsite.

## Core Concepts

### Low-rank update: learn only ΔW = BA

Full fine-tuning stores gradients and Adam state for every weight. LoRA freezes the original weight W0 and learns a low-rank update instead, so the forward pass becomes h = W0x + BAx, where B is d×r, A is r×k, and r is much smaller than d. With d = 4096 and r = 16, one matrix goes from about 16.78 million parameters to about 131 thousand, under 1%. The LoRA paper reports up to 10,000× fewer trainable parameters and about 3× less GPU memory on GPT-3 175B.

### Initialization and alpha/r scaling

In the paper, A gets a random Gaussian initialization and B starts at zero. So ΔW is zero at the start, and the model behaves exactly like the original instead of being knocked off by random noise. The update is then scaled by alpha/r. The paper's reasoning: this reduces the need to retune hyperparameters when you change r, and with Adam, tuning alpha is roughly the same as tuning the learning rate.

### Merge the weights, zero extra inference latency

At deployment you can add BA straight back into W0. The inference graph is identical to the original model. This is the main advantage over adapter layers, which the paper measured at over 30% extra latency in short-sequence, small-batch online settings. The cost: once merged, you can't easily mix different LoRA modules in one batch. To mix them you keep the weights unmerged and select modules dynamically, which gives up some latency.

### Learns less, forgets less

"LoRA Learns Less and Forgets Less," from Databricks and Columbia, compares LoRA with full fine-tuning on code and math. At standard low ranks, LoRA clearly underperforms on the target domain, especially in continued pretraining. But it keeps more of the base model's performance outside that domain, and it limits forgetting better than weight decay or dropout. The authors also found that full fine-tuning learns perturbations with a rank 10 to 100 times higher than common LoRA settings.

### Hyperparameters are sensitive

The same paper's advice: target all transformer modules, not just attention (most of the gain came from the MLP blocks). Set LoRA's best learning rate about one order of magnitude above full fine-tuning's; in their runs it fell between 5e-5 and 5e-4. At high ranks, alpha = 2r was more stable than the default. These results come from specific models and datasets, so present them as a starting point, not a law.

## Today's Practice Question

### Question

You have a 7B open-source model to adapt to your company's support tone and ticket format. You have about 30,000 instruction examples and a single 80GB GPU. Do you use full fine-tuning or LoRA? If LoRA, how do you set rank, alpha, target modules and learning rate? After launch, how do you confirm you didn't damage general capability?

**Source**: self-written, based on this week's NLP and fine-tuning interview-question searches　**Difficulty**: Medium　**Round**: onsite

### How to Break It Down

1. **Clarify first**: Is the goal to change style and format, or to inject new knowledge? How much data, and how clean? How many tasks or customers must be served at once? What are the latency and memory budgets?
2. **Build a framework**: Weigh how much the target domain must be learned against how much of the original ability must be kept. Style and format are shallow adaptations, where LoRA is usually enough. Injecting a lot of new domain knowledge is where low-rank LoRA tends to fall short.
3. **Go to the core**: On memory, full fine-tuning stores weights, gradients and two Adam moments, which is tight for a 7B model on one 80GB card. LoRA only keeps optimizer state for the small matrices. On quality, sweep rank, target modules and learning rate; don't reuse the full fine-tuning learning rate.
4. **Close**: Explain validation. Besides target-task metrics, keep a general-capability regression set, and name the trigger for raising rank or falling back to full fine-tuning.

### Sample Answer (what you could say in the interview)

> **First, what kind of task is it.** Support tone and ticket format are a style and format adaptation, not a large injection of new knowledge, and 30,000 examples is not much data. So I'd start with LoRA. Resources point the same way: full fine-tuning a 7B model needs gradients and Adam moments, which is tight on one 80GB card, while LoRA trains only small matrices. It also lets me store a small file per customer later.
>
> **Then I'd sweep from a conservative starting point.** Target all linear layers, not just attention. Try rank 16 and 64. Start alpha at 2r. Start the learning rate around 1e-4 and sweep an order of magnitude each way, because LoRA is more sensitive to it than full fine-tuning and its best value is usually higher. I'd keep B initialized to zero so training starts from the original model.
>
> **Validation and a way out.** Besides ticket-format accuracy and human ratings, I'd hold out a general-capability regression set to check nothing regressed. If the target metric stalls and a higher rank doesn't help, the update the task needs isn't low-rank, and I'd consider full fine-tuning. At launch I'd merge LoRA into the weights, so latency matches the original model.

### Self-Check Table

Use this table to see whether your answer missed anything important:

| Checkpoint | Mentioned? |
|---------|---------|
| Decide whether the task is style adaptation or knowledge injection, then choose LoRA or full fine-tuning | |
| Memory argument: gradients and optimizer state live only in the small matrices | |
| Why B starts at zero and what alpha/r scaling is for | |
| Target all modules, sweep the learning rate separately | |
| General-capability regression set and forgetting checks | |
| Bonus: zero latency after merging, and the limit on mixing tasks in one batch | |

## Further Reading

- [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) — the original paper; initialization, alpha/r scaling and merged inference are in section 4.
- [LoRA Learns Less and Forgets Less](https://arxiv.org/abs/2405.09673) — the most thorough LoRA vs full fine-tuning comparison so far, with hyperparameter advice.
- [94 Fine-Tuning Interview Questions and Answers (2026)](https://techprep.app/blog/fine-tuning-interview-questions) — a list of fine-tuning interview questions for self-testing.

## References

- [LoRA: Low-Rank Adaptation of Large Language Models (arXiv 2106.09685)](https://arxiv.org/abs/2106.09685) — low-rank update, B initialized to zero, alpha/r scaling, no extra latency after merging, the 10,000× parameter and 3× memory figures.
- [LoRA Learns Less and Forgets Less (arXiv 2405.09673)](https://arxiv.org/abs/2405.09673) — learns less and forgets less, the 10 to 100× rank gap, target module and learning rate advice.
- [NLP Interview Questions and Answers (2026) — OctoHires](https://octohires.com/blog/nlp-interview-questions) — the "fine-tune a small model or use an LLM API" scenario framing.
- [94 Fine-Tuning Interview Questions and Answers (2026) — TechPrep](https://techprep.app/blog/fine-tuning-interview-questions) — fine-tuning interview topics found in this week's search (search snippet only; full page not read).
