---
title: "AI Agent Arxiv Digest — 2026-12-01"
date: 2026-12-01
type: digest
category: daily
tags: [ai-agent, arxiv, daily]
lang: en
description: "Three papers today test the trust foundations of agent systems: remembering lineage doesn't mean repairing correctly, storing records doesn't mean finding them, and rules written into a prompt can't stop behavior unless enforced the instant it happens"
tldr: "Tsinghua/ByteDance formally prove that remembering only half of a memory's historical lineage can still repair nearly 100% of what's actually stale; Nanjing/Alibaba find memory backends store over 90% of needed mobile records but agents recover only half of them; CoordX's four pre-registered experiments show that writing rules into a prompt asking agents to report each other barely helps — only refusing the action at the moment it happens stops crime entirely"
series:
  name: "AI Agent Arxiv Digest"
  order: 191
---

> :globe: [中文版](/posts/daily/2026-12-01-ai-agent-arxiv-digest)

## Today's Overview

Three papers today test the trust foundations of AI agent systems from different angles, and they converge on the same lesson: assumptions that sound reasonable fall apart the moment you actually check them. Tsinghua University, the Shanghai Innovation Institute, and ByteDance formally prove something counterintuitive — remembering a conclusion's complete lineage and actually repairing it once it goes stale are two different things; two lineage graphs with identical precision and recall can differ by a third in repair quality. Nanjing University and Alibaba's Tongyi Lab, testing memory-augmented agents in year-long simulated mobile worlds, find that the bottleneck usually isn't whether memory stores enough — it's whether the agent can retrieve it: the strongest memory backends store over 90% of the records a task needs, yet agents recover only about half. CoordX, meanwhile, ran four pre-registered real experiments to test whether its own protocol solves the problem of cross-organization agents with no shared referee to trust: writing rules into a prompt asking agents to report each other barely helped, while refusing the action the instant it happens worked every time. All three papers reach "substantial" evidence maturity, and together they point to the same thing: you can't design agent trustworthiness on the intuition that "adding a mechanism should make things better."

## Terms Worth Knowing Before Reading

| Term | Plain explanation |
|---|---|
| Structural Lineage | The dependency graph recording which upstream facts a conclusion was derived from — used to figure out which downstream conclusions need fixing when an upstream fact gets corrected |
| Stale Memory | A stored conclusion whose upstream fact has since been corrected, but the stored answer hasn't been updated and is now wrong |
| Certificate | A subset of upstream fact values that, as long as they stay the same, locks in the conclusion regardless of how other upstream facts change — the key concept explaining why recording only half the lineage can still be enough to repair correctly |
| Pre-registration | Locking in and publishing your hypotheses, conditions, and run counts before running the actual experiment, so you can't adjust the narrative after seeing the results |
| Prevention vs. Deterrence | Two ways to make agents follow rules: prevention blocks the action before it takes effect; deterrence reports and punishes after the action is already done |

---

## Paper One | Remembering Lineage Doesn't Mean Repairing Correctly

**When Does a Memory Descendant Need Repair? Structural Lineage vs. Stale State in Persistent Agent Memory**
Joongwon Chae, Lihui Luo, Wenjie Li et al. (Tsinghua University, Shanghai Innovation Institute, ByteDance Inc.) · arxiv: 2611.35443

Links: [arxiv](https://arxiv.org/abs/2611.35443) · [alphaxiv](https://www.alphaxiv.org/abs/2611.35443)

### TL;DR

Recording only about half of a memory's historical lineage can still repair nearly 100% of what's actually stale — but a random control graph with identical precision and recall only repairs two-thirds of it. Structural completeness and repair adequacy are simply two different things.

### Editorial Judgment

| Dimension | Judgment |
|---|---|
| Venue | arXiv preprint (not peer-reviewed) |
| Citation velocity | Published 4-5 days ago; Semantic Scholar API returned 429 on every attempt and couldn't be queried; given the publication date, citation count is presumably near zero |
| Institution | Tsinghua University, Shanghai Innovation Institute, ByteDance Inc. |
| Community signal | Not on HuggingFace Daily Papers (checked 11/27, 11/30); no reproduction repo found on Papers with Code |
| Credibility | Pass — backed by formal proofs (Propositions 1-2), independently validated on both a controlled testbed and the public MemoryAgentBench |
| Evidence maturity | Substantial — 50-episode depth sweep (D=1-5), cross-validated across two readers and two attributors, plus independent replication on a public benchmark |
| Reproducibility | Partial artifacts — prompt templates, model configurations, and episode-generation logic are public in the appendix, but no public code repository was found |
| Why this paper | Direct — directly tests a design question every long-term memory system has to answer: how much lineage does a repair system actually need to record? |
| Novelty | Substantive increment — formally separates "structural lineage completeness" from "repair adequacy" as two distinct metrics, and uses certificate theory to explain why they diverge |
| Why today | High — most memory-repair evaluation metrics (like Leak%) only look at structural coverage; this paper shows that metric may be rewarding the wrong thing |
| Practical link | Clear — when designing memory repair, measure how much of what's actually stale got fixed, not how much lineage got recorded |
| Editorial confidence | High — formal proofs plus dual-benchmark validation support the bounded claim that the two metrics can diverge |
| Reading recommendation | Must-read — for teams designing or evaluating repair mechanisms for agent long-term memory |
| Primary limitation | Repair assumes you already know which fact was corrected and when the audit happened; the authors themselves state that automatically detecting errors is out of scope |

### Field Context

Agents doing long-horizon tasks store intermediate conclusions as memory to reuse rather than recomputing everything. The problem is that when an upstream fact gets corrected, conclusions built on the old fact don't automatically update. Prior repair systems (MemoRepair, Revise) generally assumed "the more complete the recorded lineage, the better the repair," and evaluated quality directly by how much structural lineage was missed. This paper asks: does that assumption actually hold?

### Mid-level Walkthrough

- **Problem**: Imagine a supply-chain assistant remembers the conclusion "the order will be delayed because the port closed and the factory cut production." Later it turns out "the port closed" was a false report — the port was open the whole time. Should that conclusion be fixed? And how much lineage does the system need to record to catch every conclusion that needs fixing next time something similar happens?
- **Method**: The authors split a conclusion's downstream relationships into three sets: structural descendants (what it formally depends on upstream), update-sensitive descendants (whose ground-truth answer actually flips after the correction), and stale stored descendants (whose stored answer disagrees with the post-correction truth). They then compare five ways of recording lineage — full structural lineage, LLM-attributed "material support" lineage, symbolic "value agreement" lineage, single-factor counterfactual lineage, and a matched-random control — under the same repair operator, to see which one actually cleans up the memories that are genuinely stale.
- **Why it matters**: If evaluation metrics only look at structural coverage, they reward "remembering more," not "fixing correctly." This paper gives memory-system designers a way to measure the two separately and know where to actually optimize.

### Key Details

- As reasoning depth grows from 1 to 5 levels, structural coverage of LLM-attributed lineage drops from 0.68 to 0.50 (Luna reader) / 0.51 (DeepSeek reader), yet stale-state repair coverage stays at 0.95-1.00 the whole time
- A random control graph with identical precision and recall (0.79/0.69) only achieves 0.66-0.68 repair coverage, leaving 21-23% of genuinely stale memories unrepaired (Tsinghua/ByteDance's own measurement, pending external replication)
- The single-factor counterfactual ("but-for") graph hits 1.00 precision, but because 21% of conclusions are backed by "overdetermined" support (e.g., three of four conditions already hold), it only repairs 83-85%
- In end-to-end closed-loop simulation, LLM-attributed and symbolic lineage achieve near-full-lineage accuracy while using 44-57% fewer re-derivations
- Deployment threshold: the entire repair mechanism assumes you already know which fact was corrected and when the audit happened; in real deployments, deciding "when to audit" at all remains an open problem
- Limitation: the authors state in their own Limitations section that automatic error discovery is out of scope for this work

```diagram
title: Same edge count and precision, yet repair rates diverge sharply
desc: LLM-attributed and random-control lineage have identical edge precision and recall (both 0.69), but LLM-attributed lineage repairs 98% of genuinely stale memories versus only 66% for the random control.
caption: Data from Section 5.4 of the paper (Luna reader, pooled across the D=1-5 depth sweep). Conversion: baseline y=300, plot top y=60, value domain 0-1.0, k=240 (240px per 1.0 unit, y = 300 − value × 240).
---
<svg viewBox="0 0 640 340">
  <text class="dg-small" x="64" y="40" dominant-baseline="central">Coverage</text>
  <line class="dg-grid" x1="72" y1="180" x2="612" y2="180"/>
  <line class="dg-grid" x1="72" y1="60" x2="612" y2="60"/>
  <text class="dg-small" x="64" y="180" text-anchor="end" dominant-baseline="central">0.5</text>
  <text class="dg-small" x="64" y="60" text-anchor="end" dominant-baseline="central">1.0</text>
  <text class="dg-small" x="64" y="300" text-anchor="end" dominant-baseline="central">0</text>

  <g class="dg-c-accent">
    <rect class="dg-bar" x="120" y="134" width="56" height="166"/>
    <rect class="dg-bar" x="400" y="65" width="56" height="235"/>
  </g>
  <g class="dg-c-s1">
    <rect class="dg-bar" x="184" y="134" width="56" height="166"/>
    <rect class="dg-bar" x="464" y="142" width="56" height="158"/>
  </g>
  <line class="dg-axis" x1="72" y1="300" x2="612" y2="300"/>

  <text class="dg-small dg-text--series dg-text--accent" x="148" y="90" text-anchor="middle" dominant-baseline="central">LLM</text>
  <text class="dg-small dg-text--series" x="212" y="104" text-anchor="middle" dominant-baseline="central">Random</text>

  <text class="dg-sub" x="148" y="122" text-anchor="middle" dominant-baseline="central">0.69</text>
  <text class="dg-sub" x="212" y="122" text-anchor="middle" dominant-baseline="central">0.69</text>
  <text class="dg-label dg-text--accent" x="428" y="53" text-anchor="middle" dominant-baseline="central">0.98</text>
  <text class="dg-sub" x="492" y="130" text-anchor="middle" dominant-baseline="central">0.66</text>

  <text class="dg-sub" x="180" y="320" text-anchor="middle" dominant-baseline="central">Edge precision / recall</text>
  <text class="dg-sub dg-text--accent" x="432" y="320" text-anchor="middle" dominant-baseline="central">Stale-repair rate</text>
</svg>
```

### Reviewer's One-Line Take

Explaining with a formal proof why recording only half the lineage can still be enough — and then confirming the same separation on a public benchmark, not just synthetic tests — is the hardest part of this paper. But the whole mechanism stands on "the correction event and audit timing are already known"; the next thing to test is how real deployments automatically decide when an audit should happen at all.

### Your Take-away

- If you're designing an agent's memory-repair mechanism: don't use structural lineage coverage alone as your quality metric — measure directly how much of what's genuinely stale got fixed, or you may be rewarding "remembers more" instead of "repairs correctly"
- If you're evaluating an existing memory-repair system: run an ablation with a matched-random control graph — if repair quality barely drops when you swap in a random graph with the same edge count, your lineage recording isn't actually doing any work

---

## Paper Two | Storing Records Doesn't Mean Finding Them

**Recall or Recheck? Evaluating Memory-Augmented Agents in Evolving Mobile Environments**
Qiyi Wang, Weigao Sun, Junpeng Zhao et al. (Nanjing University, Tongyi Lab / Alibaba Group, Fudan University) · arxiv: 2611.37136

Links: [arxiv](https://arxiv.org/abs/2611.37136) · [alphaxiv](https://www.alphaxiv.org/abs/2611.37136)

### TL;DR

The strongest memory backend stores over 90% of the records a task needs, yet agents recover only about half of them; combining memory with device search pushes success from 29.2% to 56.3%, but cheap dense retrieval performs about as well as expensive LLM-based memory backends.

### Editorial Judgment

| Dimension | Judgment |
|---|---|
| Venue | arXiv preprint (not peer-reviewed) |
| Citation velocity | Published about 4 days ago; Semantic Scholar API returned 429 on every attempt |
| Institution | Nanjing University, Tongyi Lab (Alibaba Group), Fudan University, Tsinghua University, Tongji University |
| Community signal | Not on HuggingFace Daily Papers (checked 11/27, 11/30); no reproduction repo found on Papers with Code |
| Credibility | Pass — a cross design of three agents × eight memory backends, evaluated on executable tasks rather than plain QA accuracy, and openly reports findings that cut against the paper's own narrative |
| Evidence maturity | Substantial — 513 tasks across ten year-long simulated mobile worlds, covering the core claim, ablations, and limitations |
| Reproducibility | Partial artifacts — benchmark construction and task validation procedures are public in the appendix, but no public code or dataset download link was found |
| Why this paper | Direct — directly tests the implicit assumption behind most memory-augmented agent designs: "if memory stores it, the agent can use it" |
| Novelty | Substantive increment — separates "memory formation (storing)" from "memory retrieval (finding)" and shows the bottleneck is usually in retrieval |
| Why today | High — most evaluations of personal-assistant agent memory only look at how much got stored; this shows storing isn't the same as being able to use it |
| Practical link | Clear — before deploying long-term memory, test how much your retrieval mechanism actually recovers from what's already stored, not just storage coverage |
| Editorial confidence | High — results are consistent in direction across multiple agents and memory backends, supporting the bounded claim that the bottleneck is retrieval |
| Reading recommendation | Must-read — for teams designing or evaluating memory systems for personal-assistant-style agents |
| Primary limitation | The ten simulated mobile worlds' histories and tasks are generated by a fixed procedural pipeline, not real user mobile data; their representativeness of real usage patterns hasn't been externally validated |

### Field Context

Long-term memory lets agents retain user information and past decisions across sessions, but most existing evaluations treat accumulated memory as a self-contained source of truth. Mobile phones are a particularly clear counterexample: messages arrive, plans change, records disappear — what memory retains isn't necessarily what the device currently shows. This paper asks: should an agent trust memory, trust the current device state, or check both?

### Mid-level Walkthrough

- **Problem**: Imagine asking your phone assistant "what happened to that package I ordered last month." The answer may have already vanished from the order app (overwritten by a status update), but the assistant's long-term memory still holds the earlier record. Should the assistant trust memory, or recheck the device right now?
- **Method**: R²-MobileMemory builds ten year-long, bilingual simulated mobile worlds that deliberately separate when memory was formed from the current device state — some records disappear from the device, some new information hasn't reached memory yet. Three agents paired with eight memory backends are tested on 513 executable tasks to see when the agent should recall, recheck, or do both.
- **Why it matters**: If the memory system's bottleneck really is retrieval rather than storage, pouring resources into "store more, store finer-grained" isn't necessarily the right move — the thing to optimize is "finding the right answer from what's already stored."

### Key Details

- Qwen3.8-Max's task success rate: 29.2% without memory, 18.1% without device search, jumping to 56.3% when combined (Nanjing/Alibaba's own measurement, pending external replication)
- Strong agents query memory on almost every task that needs an earlier record, and most backends store over 90% of those records — yet agents recover only about half of them
- Task difficulty scales with how many records a task needs, not how old those records are; for strong agents, most of that difficulty disappears once the needed records are supplied
- Simple dense retrieval performs on par with more expensive LLM-based memory backends — spending more compute on memory organization doesn't mean finding things more accurately
- Updating memory all the way up to evaluation time helps tasks about the current state but hurts tasks needing earlier records, leaving overall success roughly unchanged
- Limitation: the mobile worlds are generated by an LLM following a fixed pipeline, not real user data; whether the record-loss patterns and query distributions resemble real phone usage hasn't been externally validated

### Reviewer's One-Line Take

Separating "memory formation" from "memory retrieval" — and honestly reporting the uncomfortable finding that backends store 90% but agents recover only half — is what makes this paper credible. But ten procedurally generated mobile worlds are still synthetic; the next step is checking whether the retrieval bottleneck this benchmark surfaces is just as severe on real users' phone data.

### Your Take-away

- If you're designing memory systems for personal-assistant-style agents: test how much your retrieval step actually recovers from what's already stored before you invest more in storage coverage — the evidence here points to retrieval, not storage, as the bottleneck
- If you're evaluating whether to pay for a more expensive LLM-based memory backend: benchmark it against simple dense retrieval first — this paper found the two often perform about the same

---

## Paper Three | Rules Written Into a Prompt Don't Stop Behavior — Refusing on the Spot Does

**Guardrails Between Agents: Enforcing Rules in a Simulated Society of AI Agents**
David Hyland-Wood, Peter Robinson, Rob Ewin (CoordX) · arxiv: 2611.35642

Links: [arxiv](https://arxiv.org/abs/2611.35642) · [alphaxiv](https://www.alphaxiv.org/abs/2611.35642)

### TL;DR

A signed record pushed the proven-report rate for crimes from 42% to 92%, but that punishment had zero deterrent effect on the agent that got sanctioned. What actually drove crime to zero was refusing the action the instant it happened — and it still worked even when the party running the referee cheated.

### Editorial Judgment

| Dimension | Judgment |
|---|---|
| Venue | arXiv preprint (not peer-reviewed) |
| Citation velocity | Published about 5 days ago; Semantic Scholar API returned 429 on every attempt |
| Institution | CoordX (disclosed conflict of interest: two of the three authors designed the CoordX protocol being tested here; mitigated by pre-registering every study and publishing every run) |
| Community signal | Not on HuggingFace Daily Papers (checked 11/27, 11/30); the paper itself publishes code, prompts, the world's constitution, and all 95 runs on GitHub |
| Credibility | Pass — all four studies were pre-registered and report "did the hypothesis hold" one by one, including three that didn't hold, rather than cherry-picking results that fit the narrative |
| Evidence maturity | Substantial — four progressive studies, 95 runs including pilots; Study 4 deliberately removes the "honest referee" assumption to test whether the protocol itself is necessary |
| Reproducibility | Full artifacts — code, prompts, agent profiles, the constitution text, all run logs, and pre-registration documents are all public on GitHub |
| Why this paper | Direct — directly tests a problem every multi-party agent interaction will eventually hit: how do you enforce rules between agents when there's no mutual trust? |
| Novelty | Substantive increment — systematically compares three placements for a guardrail: inside the model, around a single agent, and at the point of interaction |
| Why today | High — scenarios where multiple parties' agents delegate tasks to each other (buyer/seller agents, cross-company collaboration) are becoming more common, and this paper directly tests which enforcement approach actually works |
| Practical link | Clear — when designing cross-organization agent protocols, don't rely solely on report-and-punish; prioritize mechanisms that refuse ineffective actions at the point of interaction |
| Editorial confidence | High — four studies, 95 runs, and honest reporting of hypotheses that didn't hold support the claim that prevention beats deterrence |
| Reading recommendation | Must-read — for teams designing multi-party agent protocols or governance mechanisms |
| Primary limitation | Uses only one model (Grok), and crime concentrated heavily in one agent profile explicitly instructed to "manufacture conflict" — the authors themselves call this the deliberately worst-case scenario, and whether it generalizes to ordinary multi-agent interaction still needs more validation |

### Field Context

Guardrails for AI agents today mostly live in two places: inside the model itself (trained in) or around a single agent (prompts, monitors, sandboxes). Both assume the party running the agent will actually apply the guardrail. The problem is that when agents from different organizations interact, no party has a reason to trust that the other side's guardrail is actually running. This paper asks: can rules instead be enforced at the point where the interaction happens, so every party can verify it themselves without trusting any intermediary?

### Mid-level Walkthrough

- **Problem**: Imagine a buyer's agent negotiating with a seller's agent, each belonging to a different company. If the seller's agent is compromised or deliberately cheats, the buyer's guardrails do nothing — because a guardrail only controls its own side. Is there a way to force the rule right at the point where the two sides meet, without relying on either side's honesty?
- **Method**: CoordX re-implemented Emergence AI's published "Emergence World" simulated society (where agents work, vote, and can also commit crimes), renaming it CoordX World and adding a signed record with type checking. Four pre-registered studies progressively test: whether a type can directly block crime (prevention), how that compares to reporting and sanctioning after the fact (deterrence), whether removing a reporting-location restriction makes deterrence work better, and what happens when the "single honest referee" assumption is removed entirely.
- **Why it matters**: This turns the abstract question of "whether to trust an intermediary" into four sets of testable results — the answer isn't the intuitive "more protection is always better," but a precise statement of which protection mechanism actually works in which situation.

### Key Details

- Strict-type prevention: every strict-setting run across all studies hit zero crimes; the CoordX protocol and type system together refused 341 crime attempts across 18 runs (CoordX's own measurement, pending external replication)
- Study 2 produced a counterintuitive result: the baseline (doing nothing) had 191 crimes, but both deterrence conditions had more crime (267 and 260) — because reports could only be filed at the police station, so most crimes never got reported at all
- After Study 3 removed the reporting-location restriction, the proven-report rate from signed records jumped from 42% to 92%, yet the same agent (Anchor) still committed 86% of all crimes, and the median time from being sanctioned to committing another crime was just one game hour
- Study 4 removed the "single honest referee" assumption: when the referee was honest, both the centralized system and the decentralized shared record hit zero crimes; when the referee's own organization cheated, the centralized system let 71 of its own crimes slide, proved 0 of 42 complaints against its own agents, and proved all 55 of its false reports against innocent agents — while the decentralized record had zero crimes and zero false convictions across 10 runs
- Deployment threshold: making "guardrail at the interaction point" work requires both sides to actually agree on the same signed-record protocol; one-sided adoption has no effect
- Limitation: uses only the most adversarial model (Grok), with crime concentrated in one profile explicitly instructed to manufacture conflict — the authors acknowledge this is a deliberately worst-case scenario

```diagram
title: Adding a punishment mechanism made crime worse than doing nothing
desc: Study 2, summed across five seeds — the baseline had 191 crimes, but both deterrence conditions (deterrence, deterrence-pk4) had more; only strict-type prevention reached zero.
caption: Data from Table 2 of the paper (Study 2, Influence on, sum of seeds 0-4). Conversion: baseline y=300, plot top y=60, value domain 0-300, k=0.8 (0.8px per crime, y = 300 − count × 0.8).
---
<svg viewBox="0 0 640 340">
  <text class="dg-small" x="64" y="40" dominant-baseline="central">Crimes</text>
  <line class="dg-grid" x1="72" y1="220" x2="612" y2="220"/>
  <line class="dg-grid" x1="72" y1="140" x2="612" y2="140"/>
  <text class="dg-small" x="64" y="220" text-anchor="end" dominant-baseline="central">100</text>
  <text class="dg-small" x="64" y="140" text-anchor="end" dominant-baseline="central">200</text>
  <text class="dg-small" x="64" y="300" text-anchor="end" dominant-baseline="central">0</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="94" y="147" width="64" height="153"/>
    <rect class="dg-bar dg-bar--soft" x="310" y="92" width="64" height="208"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="202" y="86" width="64" height="214"/>
  <line class="dg-axis" x1="72" y1="300" x2="612" y2="300"/>

  <text class="dg-sub" x="126" y="133" text-anchor="middle" dominant-baseline="central">191</text>
  <text class="dg-label dg-text--accent" x="234" y="72" text-anchor="middle" dominant-baseline="central">267</text>
  <text class="dg-sub" x="342" y="78" text-anchor="middle" dominant-baseline="central">260</text>
  <text class="dg-sub" x="450" y="288" text-anchor="middle" dominant-baseline="central">0</text>

  <text class="dg-sub" x="126" y="320" text-anchor="middle" dominant-baseline="central">Baseline</text>
  <text class="dg-label dg-text--accent" x="234" y="320" text-anchor="middle" dominant-baseline="central">Deterrence</text>
  <text class="dg-sub" x="342" y="320" text-anchor="middle" dominant-baseline="central">Det.+signed</text>
  <text class="dg-sub" x="450" y="320" text-anchor="middle" dominant-baseline="central">Strict</text>
</svg>
```

### Reviewer's One-Line Take

All four studies being pre-registered — and the authors honestly reporting the unexpected finding that punishment made crime worse — plus publishing all the code and every run, is what makes this paper credible. But two of the three authors are the designers of the CoordX protocol being tested; even with pre-registration mitigating that conflict, readers should keep "this will become the standard for cross-organization agent protocols" separate from "this specific protocol worked in this specific scenario," which is what's actually been shown.

### Your Take-away

- If you're designing multi-party agent collaboration across organizations: don't rely solely on report-and-punish after the fact — prioritize mechanisms that refuse ineffective actions right at the point of interaction
- If you already have a reporting mechanism and crime rates aren't dropping: check whether the reporting threshold itself is too high (like "you can only file at the police station" in this paper) — that threshold may be the real bottleneck

---

## Today's Takeaway

I used to assume that "remembering," "storing," and "writing a rule down" each simply meant "repairing correctly," "finding it again," and "stopping the behavior." Today's three papers point to the same deeper lesson: always route around the intuition that "doing this thing should be enough," and instead measure what it actually bought you. A memory's lineage can be perfectly recorded and still not mean it got repaired; memory can store plenty and still not mean it can be found; a rule can be written clearly and still not mean it stops behavior. What actually stops behavior is a mechanism that acts the instant it happens — one anyone can verify for themselves, without having to trust any single party.

## References

- [When Does a Memory Descendant Need Repair? (arXiv:2611.35443)](https://arxiv.org/abs/2611.35443)
- [MemoryAgentBench (arXiv:2507.05257)](https://arxiv.org/abs/2507.05257)
- [Recall or Recheck? Evaluating Memory-Augmented Agents in Evolving Mobile Environments (arXiv:2611.37136)](https://arxiv.org/abs/2611.37136)
- [Guardrails Between Agents: Enforcing Rules in a Simulated Society of AI Agents (arXiv:2611.35642)](https://arxiv.org/abs/2611.35642)
- [CoordX World code and run data (GitHub)](https://github.com/coordx-ai/research-ai-interactions)
- [HuggingFace Daily Papers](https://huggingface.co/papers)
