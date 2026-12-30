---
title: "AI Engineer Interview Drill — 2026-12-09: ML System Design"
date: 2026-12-09
category: daily
type: digest
tags: [ai-engineer-interview, daily, system-design]
lang: en
description: "Wednesday's slot is ML System Design: an Amazon-style long-tail product search question, drilling how to run BM25 and two-tower vector retrieval side by side, merge candidates with RRF, and explain negatives, the ANN index, and tail-query evaluation."
tldr: "Descriptive long-tail queries often find nothing with keyword matching, but vector retrieval can return products that look relevant and are wrong, so the answer is two parallel paths merged together. The interview turns on how you pick negatives, how you trade ANN recall against latency, and whether you evaluate tail queries as their own slice."
series:
  name: "AI Engineer 面試日練"
  order: 112
---

> :globe: [中文版](/posts/daily/2026-12-09-ai-interview-daily)

## Today's Focus

Wednesday's fixed slot is ML System Design. Earlier Wednesdays covered feature stores, recommenders, fraud detection, A/B testing, and large-scale pipelines; today moves to search. A user types a long, conversational query such as "something to keep my dog from scratching the leather couch", keyword matching returns nothing useful, and you have to design a retrieval system that closes that gap. The question tests the candidate generation layer: where the products the ranker never sees get lost.

## Core Concepts

### Why keyword matching fails on long-tail queries

An inverted index with BM25 is fast and precise, but it only sees surface text. Amazon's semantic product search paper lists three typical weaknesses: it doesn't understand hypernyms and synonyms, it is fragile to morphological variants like singular versus plural, and it is sensitive to spelling errors. In a descriptive query, the thing the user actually wants (a couch protector, an anti-scratch spray) often never appears in the query at all, so no amount of BM25 weight tuning will bring it back.

### The hard part of two-tower is the negatives

A query tower and a product tower each encode their input into a vector, the score is a dot product, and product vectors can be computed offline. Interviewers will push on negatives: with random negatives only, the model never learns to tell apart products that look similar but are wrong. The same paper splits negatives into two kinds, randomly sampled products and products that were shown but not purchased, and sets a different threshold for each in the loss. Going the other way, watch for false negatives: an unclicked product isn't necessarily irrelevant; it may just have been ranked too low.

### An ANN index trades recall for latency

With hundreds of millions of products you can't compute a dot product against every one per query, so you use an approximate nearest neighbor index such as HNSW. A wider search raises recall and also latency. In one small synthetic experiment, HNSW at efSearch=320 reached about 94.4% recall@10, which means roughly 5.6% of the true top ten were missed. Newly listed products need a path into the index, and the index must be versioned together with the embedding model, or query vectors and product vectors stop lining up.

### Merge the two candidate lists with RRF

BM25 scores and cosine similarity live on different scales, so adding them directly is meaningless. Reciprocal Rank Fusion only looks at rank: each list contributes `1 / (k + rank)`, k is commonly set to 60, and you re-sort by the sum. Exact part-number queries still get pushed to the top by the BM25 path, while the semantic path fills in products whose wording didn't match.

### Evaluate the long tail on its own

Aggregate metrics are dominated by head queries, so you can't see the tail getting better or worse. Offline evaluation needs a tail-query slice with its own Recall@K. Measure two kinds of recall separately too: ANN recall compares the index against exact search, while retrieval recall asks whether the candidate set covers what the ranker would pick. The ranker can only order what retrieval kept, so metrics computed inside the candidate set can't see what was dropped.

## Practice Question

### The question

Long-tail Amazon search queries such as "something to keep my dog from scratching the leather couch" often return poor results with lexical matching alone. Design a retrieval system that combines lexical and embedding-based retrieval at catalog scale.

**Source**: Codemia question bank, labeled as an Amazon Machine Learning Engineer system design round (updated 2026-11-29)　**Difficulty**: Advanced　**Round**: system design

### How to break it down

1. **Clarify first**: How big is the catalog? What is the latency budget for the retrieval stage? How many candidates go to the ranker? Is success measured by conversion on tail queries or overall relevance?
2. **Set up a framework**: Explain why BM25 isn't enough, then draw the funnel: two parallel paths (inverted index plus two-tower ANN), a merge step, and the ranker.
3. **Go deep on the core**: What the interviewer is really probing is two-tower negatives, ANN index choice and refresh, and how to merge the two candidate sets without letting the semantic path flood in products that look plausible but are wrong.
4. **Close strong**: End with tail-slice evaluation and an online A/B test, and bring up part-number queries, which should be left to BM25, before you're asked.

```flow-diagram
{
  "title": "Two retrieval paths in parallel, merged by rank before the ranker",
  "lang": "en",
  "width": 600,
  "height": 470,
  "nodes": [
    {"id": "query", "label": "User query", "x": 300, "y": 50, "w": 150},
    {"id": "bm25", "label": "BM25\ninverted index", "x": 140, "y": 180, "w": 150, "h": 64},
    {"id": "ann", "label": "Two-tower\nANN index", "x": 460, "y": 180, "w": 150, "h": 64},
    {"id": "merge", "label": "RRF merge\n+ dedupe", "x": 300, "y": 300, "w": 150, "h": 64, "tone": "accent"},
    {"id": "ranker", "label": "Ranker", "x": 300, "y": 420, "w": 150}
  ],
  "edges": [
    {"from": "query", "to": "bm25", "step": 1, "via": [[140, 50]]},
    {"from": "query", "to": "ann", "step": 1, "via": [[460, 50]]},
    {"from": "bm25", "to": "merge", "step": 2, "via": [[140, 300]]},
    {"from": "ann", "to": "merge", "step": 2, "via": [[460, 300]]},
    {"from": "merge", "to": "ranker", "step": 3}
  ],
  "steps": [
    "The same query goes to both paths at once: the BM25 inverted index finds products that match the text, and the query tower encodes the query into a vector to find semantically close products in the ANN index.",
    "Each path returns its own ranked candidate list; RRF sums scores by rank and removes duplicate products, without comparing BM25 scores to similarity scores directly.",
    "About a thousand merged candidates go to the ranker, which uses a heavier model and more features to produce the final order."
  ],
  "caption": "Simplified: filters, personalization features, and the re-ranking layer are left out; the point is parallel paths merged by rank."
}
```

### Sample answer (how you might say it in the room)

> **Scope and problem first**: I'll assume a catalog of hundreds of millions of products, and the retrieval stage has to return about a thousand candidates per query within 30 ms at p99. BM25 is great for exact terms like part numbers and brands, but in a descriptive query the thing the user wants often isn't in the text, and synonyms, word forms, and typos all make it miss. So I wouldn't replace BM25 with embeddings; I'd run both paths in parallel.
>
> **Then the semantic path**: I'd use a two-tower model. The product tower takes title, brand, category and similar fields, vectors are computed offline into an HNSW index sharded by category or ID, and the query tower runs per request. Beyond random negatives, I'd add shown-but-not-purchased products as harder negatives, while handling false negatives, for example by excluding products bought in other sessions for the same query. New listings go in through incremental writes, and the index ships together with the model version. I'd merge the two lists with RRF, starting at k=60, and hand them to the ranker; the ranker gets features like the BM25 score and whether the category matches, to suppress semantic drift such as ranking a leather dog collar above a couch scratch guard.
>
> **Finally, evaluation**: offline, I'd look at Recall@1000 on the tail-query slice and measure ANN recall and retrieval recall separately; online, an A/B test on tail-query conversion and query reformulation rate, while making sure head queries don't regress.

### Self-check

Use this table to check whether your answer covered the key points:

| Check | Covered? |
|---------|---------|
| Named concrete reasons BM25 fails on tail queries, and kept it instead of replacing it | |
| Tiered two-tower negatives, plus handling of false negatives | |
| ANN recall versus latency, sharding, and refresh for new products | |
| Merged candidate lists by rank, not by raw scores | |
| Tail-slice evaluation, with ANN recall and retrieval recall measured separately | |
| Bonus: part-number queries, guarding against semantic drift, index and model versioned together | |

## Further Reading

- [Design Hybrid Semantic Retrieval for Long-Tail Product Search Queries (Codemia)](https://codemia.io/practice/design-hybrid-semantic-retrieval-for-long-tail-product-search-queries) — the original question, with interviewer expectations and follow-ups.
- [Semantic Product Search (Nigam et al., KDD 2019)](https://arxiv.org/abs/1907.00937) — Amazon's original paper on semantic matching for product search; the tiered negatives come from here.
- [How recommendation systems work: retrieve, rank, cache](https://dev.to/systemdesignsimple/how-recommendation-systems-work-retrieve-rank-cache-1ic1) — a clear explanation of measuring ANN recall and retrieval recall separately.

## References

- [Design Hybrid Semantic Retrieval for Long-Tail Product Search Queries](https://codemia.io/practice/design-hybrid-semantic-retrieval-for-long-tail-product-search-queries) — the practice question, interviewer expectations, follow-ups (hard negatives, index freshness, part-number queries), and scale assumptions.
- [Semantic Product Search](https://arxiv.org/abs/1907.00937) — the three weaknesses of lexical matching and the tiered loss over random and shown-but-not-purchased negatives.
- [How recommendation systems work: retrieve, rank, cache](https://dev.to/systemdesignsimple/how-recommendation-systems-work-retrieve-rank-cache-1ic1) — two-tower and ANN indexes, the HNSW efSearch=320 recall@10 experiment, and the difference between the two recalls.
- [Hybrid BM25 + Dense Retrieval Engine with Reciprocal Rank Fusion in Pure Python](https://martinuke0.github.io/posts/2026-11-25-hybrid-bm25-dense-retrieval-engine-with-reciprocal-rank-fusion-in-pure-python/) — the RRF formula and the common k=60 setting.
- [Design a Semantic Search System (AlgoMaster)](https://algomaster.io/learn/ml-system-design/design-semantic-search-system) — a multi-stage architecture that keeps BM25 as a baseline alongside semantic retrieval, and records the embedding model version with the data.
- [Design a search ranking system: the system design interview walkthrough](https://dev.to/gowthampotureddi/design-a-search-ranking-system-the-system-design-interview-walkthrough-14ph) — the funnel where retrieval owns recall and the ranker owns precision.
