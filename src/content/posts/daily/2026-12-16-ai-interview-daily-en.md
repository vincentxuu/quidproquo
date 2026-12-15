---
title: "AI Engineer Interview Drill — 2026-12-16: ML System Design"
date: 2026-12-16
category: daily
type: digest
tags: [ai-engineer-interview, daily, system-design]
lang: en
description: "Wednesday's slot is ML System Design: a feature store design question, drilling point-in-time joins, the offline and online read paths, and how to monitor training-serving skew and drift."
tldr: "A feature store serves one feature definition to both training and online inference, and training uses a point-in-time join so it never sees the future. In the interview, separate training-serving skew from drift, and explain how to layer monitoring when labels arrive late."
series:
  name: "AI Engineer 面試日練"
  order: 119
---

> :globe: [中文版](/posts/daily/2026-12-16-ai-interview-daily)

## Today's Topic

Wednesday is ML System Design. Last Wednesday covered the retrieval and ranking funnel. Today moves to the data side: once a model is live, how do you make sure the features it saw in training and the features it sees in production are the same thing?

ML system design rounds often don't test which model you pick. They test whether you expect the data pipeline to break quietly. If you can connect feature stores, point-in-time joins, skew, and drift monitoring into one story, you can hold up the two parts of a 45-minute round that draw the most follow-ups: data and monitoring.

## Core Concepts

### Why a feature store

Without one, training often computes "orders in the last 30 days" in a notebook, and the live service rewrites it in another language. The two versions drift apart, the model sees different numbers in production than it learned from, and accuracy falls with no error message. A feature store defines each feature once in a registry, and both training and inference read from that definition. A second benefit worth mentioning: teams stop rebuilding the same features.

### Point-in-time join: don't peek at the future

Say a label is dated March 10, and you join "support tickets in the last 30 days" using today's value. The feature now includes tickets filed after March 10, some from users who then churned. The model looks great offline and fails live. A point-in-time join takes, for each label row, the latest feature value whose event time is at or before the row's time and within the TTL; anything older counts as missing. For a stronger answer, add that filtering on event time alone still lets later backfills or corrections leak into training, so you also filter on the created timestamp.

### Offline and online read paths

The usual architecture is one definition and two stores. Batch and streaming jobs write features to an offline store (columnar tables) for historical retrieval in training, and push the latest values to an online key-value store (Redis or Cassandra-style) for millisecond lookups. Freshness comes in three tiers: batch features (lifetime spend) recompute daily or hourly; streaming features (clicks in the last 10 minutes) land within seconds; request-time features (distance between user and store) are computed on the request, and the same function must ship to both training and serving.

### Training-serving skew and drift are different things

Google's Rules of Machine Learning gives three causes of skew: training and serving handle data differently, the data changed between training and serving, and a feedback loop between the model and the system. The fix in Rule 29 is to log the features used at serving time and train on that log. Drift is a change after launch: in the input distribution (covariate shift), the outcome rate (label shift), or the input-to-label relationship (concept drift). Mixing up the terms is a common way to lose points: if the same example gets different values in training and serving, that is an engineering bug, not drift.

### Monitoring when labels arrive late

Labels for loan defaults or chargebacks take weeks, so layer monitoring by how fast each signal arrives. Data quality checks (nulls, ranges, feature coverage) fire within minutes. Input and prediction drift fire within hours. Proxy outcomes such as clicks arrive within days. True accuracy and business impact come last. Rule 10 is worth citing: one team had a joined table that went stale for six months, and simply refreshing it lifted install rate by 2%. Silent failures don't throw errors; they just degrade the model slowly.

## Today's Practice Question

### Question

Design a feature store for a recommendation system that handles 20,000 ranking requests per second. The training team says offline metrics look good but online results are poor. How do you make sure training and serving use the same features, and how do you notice when something breaks?

**Source**: self-written, modeled on Natively's "Design a Feature Store" and data drift question guides　**Difficulty**: advanced　**Round**: system design

### How to break it down

1. **Clarify first**: Are features batch, streaming, or request-time? What is the online read budget (for example, about 10 ms p99 for the whole batch)? How long do labels take? Is "good offline, poor online" skew, leakage, or drift?
2. **Build the frame**: four layers (definitions and registry, compute, storage, consumers), with one spine: one definition, two read paths.
3. **Go to the core**: point-in-time joins and TTL, the created-timestamp filter for backfills, online store capacity and key design, and how to detect skew versus drift.
4. **Close**: say what each alert triggers. Check data quality, confirm impact, then roll back or retrain. Don't say "drift means retrain."

```flow-diagram
{
  "title": "One feature definition, two read paths",
  "lang": "en",
  "width": 600,
  "height": 470,
  "nodes": [
    {"id": "def", "label": "Feature definition\nRegistry", "x": 300, "y": 50, "w": 170, "h": 64, "tone": "accent"},
    {"id": "off", "label": "Offline store\nColumnar tables", "x": 140, "y": 200, "w": 160, "h": 64},
    {"id": "on", "label": "Online store\nKey-value", "x": 460, "y": 200, "w": 150, "h": 64},
    {"id": "train", "label": "Training\nPoint-in-time join", "x": 140, "y": 360, "w": 180, "h": 64},
    {"id": "serve", "label": "Online inference\nms lookups", "x": 460, "y": 360, "w": 160, "h": 64}
  ],
  "edges": [
    {"from": "def", "to": "off", "step": 1, "via": [[140, 50]]},
    {"from": "def", "to": "on", "step": 1, "via": [[460, 50]]},
    {"from": "off", "to": "train", "step": 2},
    {"from": "on", "to": "serve", "step": 2}
  ],
  "steps": [
    "A feature is defined once in the registry. Batch and streaming jobs follow that definition and write to both the offline and the online store.",
    "Training does a point-in-time join against the offline store; online inference reads the latest value from the key-value store. Both sides come from the same definition."
  ],
  "caption": "Simplified: streaming compute, request-time features, and monitoring are omitted. The point is that there is only one definition."
}
```

### Sample answer (what you could say in the interview)

> **Scope and diagnosis first**: I'd ask when "good offline, poor online" started. If it was bad from day one, I suspect training-serving skew or label leakage; if it degraded gradually, it's drift. Then I'd log the features actually used at serving time for a sample of live requests, recompute the same examples with the training pipeline, and treat any mismatch as an engineering bug.
>
> **Then the architecture**: I'd build a feature store. Engineers define features in code and register them; training and serving both read that one definition. Batch features are computed in the warehouse daily or hourly and materialized into the online key-value store. Streaming features come from windowed aggregates on the event stream, written online within seconds and appended offline. Request-time features use one function shared by training and serving. Training data uses a point-in-time join: each label row gets the latest value at or before its timestamp and within the TTL, plus a created-timestamp filter so later backfills don't leak in. For capacity, assume 100 million users with 50 numeric features each: about 40 GB raw, roughly three times that with keys and indexes, replicated three ways. That fits in a modest in-memory cluster. I'd store one entity's features together so a single multi-get returns them.
>
> **Finally monitoring**: data quality (nulls, feature coverage) alerts within minutes. For input and prediction drift I'd use PSI or JS divergence weighted by feature importance. Proxy metrics like clicks come next, and real labels validate later. An alert triggers a sequence: check whether a pipeline broke, confirm it moves a metric, then roll back or retrain. I wouldn't retrain just because drift appeared.

### Self-check list

Use this table to see whether your answer missed a key point:

| Check item | Mentioned? |
|---------|---------|
| Define features once, shared by training and serving (avoid two diverging implementations) | |
| Point-in-time join, TTL, and the created-timestamp issue with backfills | |
| Offline and online stores, and batch, streaming, and request-time freshness | |
| Skew (engineering bug) versus drift (the world changed), and logging serving-time features | |
| Layered monitoring when labels arrive late, and what each alert triggers | |
| Bonus: capacity estimate, weighting drift alerts by feature importance | |

## Further Reading

- [Design a Feature Store (Natively)](https://heynatively.com/system-design/feature-store) — main source for today's architecture, point-in-time join example, and sizing.
- [Data Drift Interview Questions: Model Monitoring (Natively)](https://heynatively.com/interview-questions/data-drift) — vocabulary for each kind of shift and when to use KS, PSI, or JS.
- [Rules of Machine Learning (Google)](https://developers.google.com/machine-learning/guides/rules-of-ml) — Rules 10, 29, and 37 are the standard citations for skew and silent-failure questions.

## References

- [Design a Feature Store](https://heynatively.com/system-design/feature-store) — registry, offline and online stores, point-in-time join and TTL, created-timestamp filtering, three freshness tiers, and sizing.
- [Data Drift Interview Questions: Model Monitoring](https://heynatively.com/interview-questions/data-drift) — covariate, label, and concept drift versus skew; layered monitoring and steps when labels arrive late.
- [Rules of Machine Learning](https://developers.google.com/machine-learning/guides/rules-of-ml) — three causes of skew, Rule 10 silent failures, Rule 29 logging serving-time features, Rule 37 measuring skew.
- [Machine Learning System Design Interview: Complete Guide (2026)](https://dev.to/gowthampotureddi/machine-learning-system-design-interview-complete-guide-2026-gmk) — the standard framework for an ML system design round, plus A/B testing and guardrail metrics.
- [ML System Design Interview Questions (Updated 2026)](https://prachub.com/categories/ml-system-design) — the scope of pipeline, feature store, and drift-detection questions these rounds ask.
