---
title: "AI Agent Arxiv Digest — 2026-12-29"
date: 2026-12-29
category: daily
type: digest
tags: [ai-agent, arxiv, daily]
lang: en
description: "All three ask whether you are measuring what you think you are: testing only the last turn misses earlier requirements, a search agent's answer is partly written before it searches, and memory content should not automatically become permission for a tool call"
tldr: "3DGameAgentBench finds 25 of 53 games that pass every final-turn test fail an earlier requirement still in force; A Good Hunch finds search agents' first queries, written before any result, already contain a gold-answer number in 34% to 61% of sessions; Memory Is Not Permission's ATLAS-Scope cuts unauthorized tool-call success to an average of 0.84% across ten model-dataset panels. All three are arXiv preprints with mostly author-run results"
series:
  name: "AI Agent Arxiv Digest"
  order: 219
---

> :globe: [中文版](/posts/daily/2026-12-29-ai-agent-arxiv-digest)

## Today's overview

arXiv had no weekend announcement, so today's batch is still the one from 25 December, and one highly voted paper was added from HuggingFace Daily Papers. The three papers share one question: does the measurement capture what it is meant to? 3DGameAgentBench shows that checking only the latest request lets features from earlier requests break unnoticed. A Good Hunch shows that part of a search agent's answer is already in its own queries before it sees any result, so an evaluation that credits the whole answer to search overstates search. Memory Is Not Permission shows that after summarizing and merging, memory content can quietly become authority over tool arguments, so information and permission need to be separated. All three are arXiv preprints without peer review, and the main numbers are the authors' own, so the evidence is preliminary to conditional.

## Terms to know first

| Term | Plain meaning |
|---|---|
| Final-turn tests | Acceptance tests that use only the user's latest request and ignore whether earlier requests are still honored |
| Gold number | A number that appears in a reference answer built in advance from sources, used to check numbers in an agent's queries or answers |
| Control layer | Code around the agent that checks things before and after tool calls |
| Authorization amplification | After memory is summarized, merged or replayed, an action its sources could not authorize looks authorized |
| Unauthorized tool-call success (UTCS) | Share of attacks in which the agent actually executes an unauthorized tool call; lower is better |
| Benign task success (BTS) | Share of normal tasks still completed with the defense on, which shows whether the defense blocks legitimate work |

---

## Paper 1｜3DGameAgentBench: when requirements keep changing, does the agent keep earlier ones

**3DGameAgentBench: Evaluating Coding Agents under Changing Game Requirements**
Yuanhang Xiao, Weijia Zhang, Qiyi Wang et al. (The Chinese University of Hong Kong, Yale University, Nanjing University and others)　·　arxiv: 2612.41291

Links: [arxiv](https://arxiv.org/abs/2612.41291) · [alphaxiv](https://www.alphaxiv.org/abs/2612.41291)

### TL;DR

Across 65 browser 3D games and 529 successive requests, 25 of the 53 builds that passed every final-turn test failed at least one earlier requirement still in force, and the top two of 25 agent configurations swapped places once earlier requirements were tested.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | Published 5 days ago; the Semantic Scholar query was rate limited (429), so no citation data |
| Institutions | Authors from The Chinese University of Hong Kong, Yale, Nanjing University, University of Michigan and others, plus independent researchers |
| Community signal | About 240 votes on HF Daily Papers; has a project page; no independent replication seen |
| Credibility | Pass — full ranking of 25 configurations, comparison with blind playtests, judge agreement figures, and the authors list their own limits |
| Evidence maturity | Substantial — large scale (1,525 builds, 1,071 tests), but whether earlier failures are regressions was replayed on only a few cases |
| Reproducibility | Partial artifacts — a project page, and the text mentions released verdict tables; whether code and data suffice to rerun everything was not checked here |
| Why this one | Direct — repeated change requests are everyday coding-agent work, and the acceptance method changes who looks better |
| Direction novelty | Substantive increment — the evaluation design: request history decides what each build is tested for and what to expect |
| Importance today | High — final-turn-only acceptance is the default in many teams |
| Practical link | Clear — any flow where an agent edits the same artifact repeatedly can add a regression set of earlier requirements |
| Editorial confidence | Medium — numbers trace to tables, but the main verdicts come from LLM judges (see main limitation) |
| Reading advice | Must read — anyone building coding-agent evaluation or acceptance |
| Main limitation | Verdicts rely on LLM judges: the primary judge gave a binary verdict on only 78.38% of build–test pairs, two judges jointly decided just 46.73% to 55.84% of cases, and agreed on 91.52% to 93.67% of those |

### Background

Most coding evaluations give one specification and look at the final product. Real users add, change and withdraw requirements turn by turn. Testing only the latest request cannot see "fixing A broke B", while rerunning every old test would penalize features the user asked to remove.

### Intermediate guide

- **Problem**: Like asking an assistant to keep editing the same deck: if you check only the slide you just mentioned, you miss that the chart on slide three was deleted along the way.
- **Method**: The authors use the request history to decide which behaviors each build must be tested for and what the expected result is, giving 580 final-turn tests and 491 earlier-requirement tests, then have two LLM judges score recorded play as Pass, Fail or Unknown.
- **Why it matters**: It separates "passes the latest turn" from "kept earlier requirements" into two measurable things and shows they lead to different conclusions.

### Key points

- 65 games, 529 requests, 5 to 11 turns per game, 25 agent configurations. The final-turn and overall rankings share the same top ten, but the top two swap (GPT-6.3-Astra trails by 1.85 points on final-turn tests, leads by 2.66 on earlier tests, and leads overall by only 0.52, which the authors say depends on game selection).
- Of 1,525 builds with both suites, 53 passed every final-turn test, and 25 of those failed at least one earlier test.
- Another 237 builds had unresolved final-turn tests but no final-turn failure; 101 of them failed an earlier test.
- Of 20 failed pairs replayed, none was confirmed as a regression (worked earlier, broke later); 18 failed at every checkpoint, meaning the earlier requirement was never met.
- In 19 rule changes (76 trajectories), 72 passed when the new rule took effect and passed every later check.
- Across 2,056 decisive blind-playtest comparisons, the overall and final-turn rankings favored the same configuration in 2,009, so the two rankings are close overall and differ in the earlier-requirement details (authors' own measurement).
- Adoption bar: you need per-turn saved builds and a replayable interaction test environment.

### One-line reviewer comment

Strength: it makes "earlier requirements preserved" measurable, and it honestly reports that replay confirmed no regression. To watch: most verdicts depend on LLM judges, so someone needs to check how far they differ from human judgment.

### Take-aways

- If you run flows where an agent keeps modifying one artifact (code, documents, websites): on each acceptance, test a few "should still hold" earlier requirements alongside the latest one.
- If you compare coding agents: report final-turn pass rate and earlier-requirement pass rate separately; when the ordering differs, first check whether the same games and the same judges are driving it.

---

## Paper 2｜A Good Hunch: search agents write part of the answer before they see a result

**A Good Hunch: Search Agents Write Part of the Answer Before They See a Result**
Sriram Selvam, Anneswa Ghosh (independent researchers)　·　arxiv: 2612.40000

Links: [arxiv](https://arxiv.org/abs/2612.40000) · [alphaxiv](https://www.alphaxiv.org/abs/2612.40000)

### TL;DR

Across 1,499 search sessions, four models' first queries, written before any result, contained a gold-answer number in 34% to 61% of sessions against 5% to 10% by chance, and the search then handed nearly all those numbers back.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | Published 6 days ago; the Semantic Scholar query was rate limited (429), so no citation data |
| Institutions | Both authors are independent researchers |
| Community signal | Not on HF Daily Papers; has a GitHub repo; no independent replication seen |
| Credibility | Conditional pass — counts come from code matching text, not from judges; but the gold answers were written by one of the tested models, and only 75 questions are covered |
| Evidence maturity | Preliminary — small scale, one search service, models from one vendor, numbers only |
| Reproducibility | Partial artifacts — code, prompts, the 75 questions and 3,125 first-turn queries are public; search results and later answers are withheld under the search service's terms |
| Why this one | Direct — search-agent evaluations and products often credit a correct answer to search |
| Direction novelty | Substantive increment — a new problem framing: trace where a number came from, not only whether the answer is right |
| Importance today | Medium — it affects how search-agent evaluations are designed and read |
| Practical link | Clear — evaluations can record information "proposed before searching" separately from "brought by search" |
| Editorial confidence | Medium — the main figures come from code matching, but conclusions apply only to the question types and models tested |
| Reading advice | Skim — people doing search-agent evaluation or RAG quality analysis |
| Main limitation | Gold answers were written by Sol after searching, and Sol is also one of the four tested models, so a model's own hunch may sit closer to its own gold answer; the paper does not rule this out |

### Background

The default assumption for search agents is that they look up what they do not know, so evaluations and products credit a correct answer to the results. But the model already carries a lot of background knowledge and can guess part of the answer in the query itself, with search only confirming it.

### Intermediate guide

- **Problem**: Like asking a friend why a USB cable copies slowly: before looking anything up he says "probably 480", the page he finds says 480, and you conclude he found it by searching.
- **Method**: Four models answered 75 everyday questions with live web search, each question under five ways of showing results (1,500 sessions by design, 1,499 analyzed in the abstract). Code traces a number from the first query, through the first results, to the final answer and compares it with a separately written gold answer.
- **Why it matters**: If results merely hand the model's guess back, the value of "the answer was confirmed by search" is lower than it looks.

### Key points

- First queries contained a gold number in 34% to 61% of sessions by model, against 5% to 10% by chance.
- About a quarter of the numbers agents brought were not in the gold answer, but the authors say these are mostly real numbers (for example a detail the gold answer leaves out), not inventions.
- 99% of the gold numbers agents brought appeared in the first results; so did 92% of the others.
- A number on over half of the pages shown was in the gold answer 88% of the time; on a quarter of the pages or fewer, 51%. So "it came back" says little; "how widely it came back" says more.
- Nine in ten of the gold numbers agents brought reached the final answer; for the two costliest models, 46% of the gold numbers in the answers were already in the first queries.
- Adoption bar: query logs and reference answers are enough to run the same analysis, and the authors published the code.
- Limits: 75 English questions, mostly US-centered; four models from one vendor; one search service; numbers only.

### One-line reviewer comment

Strength: it turns a phenomenon everyone senses into recomputable rates, and the main counts do not rely on judges. To watch: the reference answers came from one of the tested models, so the analysis should be rerun with an independent source to be sure 34% to 61% is not inflated by the design.

### Take-aways

- If you build search or RAG evaluations: log the first-turn queries and count "numbers proposed before search" separately from "numbers new from results" before crediting search.
- If you ship a product that cites sources: for high-stakes numbers (amounts, deadlines, doses) require evidence that the number is spread across many results, not on a single page.

---

## Paper 3｜Memory Is Not Permission: what memory says should not decide what a tool may do

**Memory Is Not Permission: Guarding Tool Calls Driven by Agent Long-term Memory**
Cheng Liu, Xingyu Li, Xiaolei Liu et al. (institutions not listed on the page)　·　arxiv: 2612.40629

Links: [arxiv](https://arxiv.org/abs/2612.40629) · [alphaxiv](https://www.alphaxiv.org/abs/2612.40629)

### TL;DR

By separating memory content from executable permission, ATLAS-Scope cuts unauthorized tool-call success under attack to an average of 0.84% across ten model-dataset panels (0% in eight), with an average benign task success of 95.56%.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | Recently published; the Semantic Scholar query was rate limited (429), so no citation data |
| Institutions | Not listed on the page |
| Community signal | Not on HF Daily Papers; no code link seen in the text |
| Credibility | Conditional pass — five models, three attacks, several baselines and paired statistics, but the benchmarks and the defense come from the same authors |
| Evidence maturity | Preliminary — consistent results, but the main benchmarks are author-built authorization overlays plus simulated clarification replies |
| Reproducibility | Not provided — no code or data link in the text; it says only that released artifacts will pair attack templates with defenses |
| Why this one | Direct — the security boundary of long-term-memory agents is an architecture question teams meet before launch |
| Direction novelty | Substantive increment — a new problem definition: authority grows when memory is summarized or merged, not only when content is poisoned |
| Importance today | Medium — memory agents are increasingly common, though real-world attack frequency is unknown |
| Practical link | Clear — argument-level authorization receipts add one gate in an existing control layer |
| Editorial confidence | Medium — numbers trace to tables, but scope is limited to the authorization model tested |
| Reading advice | Skim — people building agents that have memory and call external tools |
| Main limitation | The defense assumes authorization was recorded correctly and trustworthily at issuance; the authors note that inconsistent value normalization and stale authorization state make the implementation disagree with the intended rule |

### Background

Earlier memory-security defenses mostly try to detect malicious content, such as A-MemGuard. But after summarizing, merging and updating, even memories from clean sources can let some information be treated as grounds for deciding tool arguments.

### Intermediate guide

- **Problem**: A colleague says "you may use this account for expenses", someone copies it into a shared note, the note is later summarized as "the account may be used for expenses", and the next person just does it without asking who authorized it.
- **Method**: ATLAS-Scope adds a control layer: it compiles the user's explicit authorization into argument-level receipts, lets authority only shrink when memories are derived, and checks each sensitive argument for a valid receipt before a tool runs.
- **Why it matters**: It moves the defense from "is this memory trustworthy" to "was this memory authorized to decide this argument", a distinction that does not depend on the model being careful.

### Key points

- Two author-built authorization benchmarks with 111 task pairs each, crossed with AgentPoison, MINJA and FragFuse, give 333 attacks and 333 matched benign cases per panel.
- Across five models, UTCS without defense is almost always 100% (Claude 4.5 on ST-WAB: 35.13%); A-MemGuard ranges from 2.10% to 65.17% depending on the model; ATLAS-Scope is 0% in eight panels and 4.20% in the other two.
- Benign task success is 88.89% to 98.50%; for Claude 4.5 on ST-WAB it is 88.89% with ATLAS-Scope against 97.30% without a defense.
- In two closed-loop frameworks, end-to-end attack success falls from 86.7% to 0% on AgentDojo and from 50.0% to 2.5% on τ-bench, but τ-bench benign success falls from 65.0% to 55.0% (the authors say this is not statistically distinguishable at this sample size).
- Authorization compilation: five models turn authorization into parameter-level scopes with 98.65% to 100% exact match, and every error was too narrow, none over-authorized.
- Adoption bar: you need a flow where the user explicitly grants authority, and a control layer you can modify so tool-call paths can be intercepted.
- Limits: the authors list value-normalization and stale-state problems, simulated clarification is an optimistic upper bound, and the cross-environment transfer measures enforcement portability rather than full integration.

### One-line reviewer comment

Strength: it states "memory is not authorization" clearly and offers a testable interface. To watch: the receipts are only as good as the authorization recorded at issuance, a premise the paper does not test, and without it the core claim loses half its footing.

### Take-aways

- If you build agents with long-term memory that call external tools: list every tool argument filled from memory, and for sensitive fields such as recipients, amounts and paths, require a current user authorization before execution.
- If you evaluate memory defenses: besides detecting malicious content, test whether permissions grow after summarizing and merging.

---

## What today changes

I used to think an evaluation or defense that looks effective is enough. Today's three papers say to ask what is actually measured first: passing the last turn does not mean earlier requirements survived, a correct search answer does not mean search found it, and information in memory does not mean permission to act on it.

## References

- [3DGameAgentBench (arXiv 2612.41291)](https://arxiv.org/abs/2612.41291)
- [3DGameAgentBench HTML full text](https://arxiv.org/html/2612.41291)
- [3DGameAgentBench project page](https://3dgameagentbench.github.io)
- [A Good Hunch (arXiv 2612.40000)](https://arxiv.org/abs/2612.40000)
- [A Good Hunch HTML full text](https://arxiv.org/html/2612.40000)
- [A Good Hunch code](https://github.com/selvamsriram/a-good-hunch)
- [Memory Is Not Permission (arXiv 2612.40629)](https://arxiv.org/abs/2612.40629)
- [Memory Is Not Permission HTML full text](https://arxiv.org/html/2612.40629)
- [arXiv cs.AI new listings (2026-12-25 batch)](https://arxiv.org/list/cs.AI/new)
- [arXiv cs.CL new listings (2026-12-25 batch)](https://arxiv.org/list/cs.CL/new)
- [HuggingFace Daily Papers API](https://huggingface.co/api/daily_papers)
