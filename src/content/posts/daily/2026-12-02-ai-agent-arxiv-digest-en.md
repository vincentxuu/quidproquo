---
title: "AI Agent Arxiv Digest — 2026-12-02"
date: 2026-12-02
type: digest
category: daily
tags: [ai-agent, arxiv, daily]
lang: en
description: "Three papers expose grader flaws in phone-agent benchmarks, statistical confounding in SWE-bench model/scaffold attribution, and citation laundering in research agents"
tldr: "Three papers expose grader flaws in phone-agent benchmarks, statistical confounding in SWE-bench model/scaffold attribution, and citation laundering in research agents, all pointing to the same thing: the methods we use to measure agent capability and trustworthiness haven't themselves been properly checked."
series:
  name: "AI Agent Arxiv Digest"
  order: 192
---

> :globe: [中文版](/posts/daily/2026-12-02-ai-agent-arxiv-digest)

## Today's Overview

Today's three papers examine, from three different angles, whether the tools we use to judge "how good an agent really is" are themselves reliable. Sabi AI Lab's PhoneBench demonstrates the most direct kind of flaw: phone agents are near-saturated on AndroidWorld and MobileWorld, yet the best model solves only one in ten everyday multi-app tasks, and an audit finds that over 30% of existing-benchmark end states are graded as success when they're actually wrong. University of Alberta's Model or Scaffold? uses psychometric statistics to decompose SWE-bench Verified and Terminal-Bench 2.0 scores, finding that in the subset of data where this can actually be separated, the model itself accounts for 81–91% of ability variance while the scaffold accounts for only 5–14% — the opposite of this year's popular narrative that "the harness is what really matters." LaunderBench uncovers an even more subtle layer: research agents often mistake a single weak source repeated three times for three independent pieces of corroboration, and handing the model the full citation graph doesn't fix it — only explicitly carrying the verdict downstream does. All three papers reach "substantial" evidence maturity, and the shared lesson is: before trusting any agent's score or attribution claim, ask whether the measurement method itself has been validated.

## Terms to Know Before Reading

| Term | Plain explanation |
|---|---|
| Grader / Checker | The code a benchmark uses to decide whether a task succeeded — not the model itself; in today's papers, even this judging code can be wrong |
| Near-miss end state | A deliberately constructed device state that looks correct but actually violates the task's requirements, used to test whether a grader will misjudge it as success |
| Scaffold | The program framework that drives an agent — tool definitions, retry logic, prompt templates — not the language model itself |
| Cross-classified random-effects model | A statistical method that lets several grouping factors (e.g., model and scaffold) each keep their own variance in one model, instead of blurring together into one factor's apparent credit |
| Citation laundering | Mistaking several retellings that all trace back to one weak source for multiple independent pieces of evidence, resulting in overconfident claims |
| Provenance | The full chain a claim travels through, from its original source to however many retellings before it reaches you; whether that chain is truly independent is what confidence strength should be based on |

---

## Paper One｜Phone Agents Ace Benchmarks, Then Trip on Everyday Tasks

**PhoneBench: Phone Agents Ace Existing Benchmarks but Fail Everyday Tasks**
Owais Aijaz, Nikhil Ranjan, Ahmer Tabassum et al. (Sabi AI Lab)　·　arxiv: 2611.41383

Links: [arxiv](https://arxiv.org/abs/2611.41383) · [alphaxiv](https://www.alphaxiv.org/abs/2611.41383)

### TL;DR

Phone agents hit 98% on AndroidWorld and 82% on MobileWorld, yet the best model solves only 10.5% of everyday multi-step tasks like "find the right value hidden in another app and carry it over"; an audit further finds that 32% of MobileWorld and 14% of AndroidWorld tasks have graders that accept clearly wrong end states as success.

### Editorial Judgment

| Dimension | Assessment |
|---|---|
| Venue | arXiv preprint (technical report, not peer-reviewed) |
| Citation velocity | Published 2 days ago, no citation data yet on Semantic Scholar |
| Institution | Sabi AI Lab |
| Community signal | Not on HF Daily Papers; no public code/data repo found |
| Credibility | Pass — audits 409 deliberately-wrong end states against graders; the paper's own checker misjudges only 3, all edge cases dropping a trailing word |
| Evidence maturity | Substantial — covers method, benchmark comparison, grader validation, decontamination, and a fine-tuning ablation; lacks a human baseline |
| Reproducibility | Not provided — no public code/data link found in the paper |
| Why selected | Direct — attacks the question of whether agent capability scores themselves can be trusted |
| Novelty | Substantive — brings executed near-miss grader auditing to phone benchmarks, doubling as both an audit tool and the paper's own release gate |
| Today's importance | High — relevant to anyone citing AndroidWorld/MobileWorld scores to make decisions |
| Practical link | Clear — the task generator itself can directly produce fine-tuning data for smaller models |
| Editorial confidence | High — both the audit numbers and the gap numbers are traceable to concrete evidence |
| Reading recommendation | Must-read — for anyone evaluating or selecting phone/GUI agents |
| Primary limitation | Author-acknowledged lack of a human baseline; consistency between the self-hosted mock apps and real apps is unverified |

### Field Context

Phone-agent scores have climbed fast over the past two years — AndroidWorld and MobileWorld both grade by reading device state via code, which in theory is more objective than human or model judges. But as scores approach saturation, few ask whether those scores reflect "can complete everyday tasks" or merely "is good at the specific task shape the benchmark was designed around."

### Mid-level Walkthrough

- **The problem**: Imagine asking an assistant to "save Manager Wang's new phone number to contacts" — but the number appears in three places: an old business card, an email signature from a week ago, and a person with the same name. A human would first figure out which is current and which name is a mix-up before acting. PhoneBench builds exactly this kind of task.
- **The method**: The researchers built 13 apps (including self-hosted stand-ins for Slack, X, Reddit, Instagram, Spotify, and Google Drive) and designed 178 hard tasks (PhoneBench-Hard) that require finding a value across apps, telling old from new, and asking the user when necessary — while also deliberately constructing "looks right but is actually wrong" device end states to check how strict their own and others' graders really are.
- **Why it matters**: If you're citing AndroidWorld or MobileWorld scores as evidence that "our agent is already quite capable," this paper says: check whether that score itself can be trusted before extrapolating to real tasks.

### Deep Dive

- The best model solves only 10.5% of PhoneBench-Hard (averaged over three tries), and no model solves more than 2.8% of tasks on all three tries
- The best models complete up to 89% of ordinary steps in multi-app requests, but at most 18% of the steps that carry the value that matters
- Auditing existing benchmarks' graders: 32% of MobileWorld GUI tasks and 14% of audited AndroidWorld tasks accept clearly wrong end states as success (Sabi AI Lab's own testing, pending external replication)
- Fine-tuning Qwen3.5-9B on about 3,300 trajectories from their own task generator raises AndroidWorld from 36.3% to 64.1% and MobileWorld from 8.0% to 44.0%, but PhoneBench-Hard only from 0% to 7.9% — training data can patch general ability but not this task's real difficulty
- Deployment bar: building a trustworthy grader requires actively constructing "looks-right-but-wrong" end states to test the judging code itself, as this paper does, rather than assuming code-based grading is automatically correct
- Limitation: the authors acknowledge no human baseline — nobody has measured how long real humans take or how often they succeed on these tasks

### Reviewer's One-liner

The grader-auditing contribution is methodologically solid — it genuinely catches real flaws in existing benchmarks — but "the new benchmark is harder" is not itself novel in the phone-agent space. What's worth remembering is: next time an agent benchmark approaches saturation, ask whether its grader has ever been stress-tested against deliberately wrong answers.

### Your Take-away

- If you're using AndroidWorld/MobileWorld scores for model selection or external claims: read the grader-auditing method in Appendix C, and replay a few deliberately-wrong cases against whatever score you rely on
- If you're building task generators or training data: PhoneBench's decontamination pipeline (13-word overlap matching plus planted near-copy tests) is a directly reusable method for checking that training data hasn't leaked into your test set

---

## Paper Two｜Whose Score Is It? Decomposing "Model" and "Scaffold" in AI Coding Agents

**Model or Scaffold? Decomposing the Ability of AI Coding Agents with Explanatory Item Response Theory**
Okan Bulut (University of Alberta)　·　arxiv: 2611.41619

Links: [arxiv](https://arxiv.org/abs/2611.41619) · [alphaxiv](https://www.alphaxiv.org/abs/2611.41619)

### TL;DR

Using a cross-classified random-effects statistical model to decompose SWE-bench Verified and Terminal-Bench 2.0 scores, in the subset where model and scaffold are genuinely crossed, the model itself accounts for 81–91% of ability variance while the scaffold accounts for only 5–14% — the opposite of the popular claim that "the scaffold is what really decides the score."

### Editorial Judgment

| Dimension | Assessment |
|---|---|
| Venue | arXiv preprint |
| Citation velocity | Published 2 days ago, no citation data yet |
| Institution | University of Alberta, Centre for Research in Applied Measurement and Evaluation |
| Community signal | Not on HF Daily Papers; public R package mirtverse with scripts that reproduce every number and figure |
| Credibility | Pass — 160 simulated-leaderboard studies validate the estimation method, and two independent benchmarks replicate the same conclusion |
| Evidence maturity | Substantial — the author explicitly flags the data as observational, non-causal, and states which numbers (the uncrossed scaffold share) are not trustworthy |
| Reproducibility | Full artifacts — github.com/okanbulut/mirtverse publishes every reproduction script; the reused source data are public under MIT licenses |
| Why selected | Direct — directly answers how much of a leaderboard score belongs to the model versus engineering |
| Novelty | Substantive — brings two-decade-old psychometric cross-classified models into agent evaluation, delivering a variance partition, an additivity test, and uncertainty intervals |
| Today's importance | High — directly contradicts this year's popular narrative that "the harness decides everything" |
| Practical link | Clear — gives leaderboard maintainers concrete design advice on crossing models and scaffolds |
| Editorial confidence | High — two different benchmarks independently replicate the same conclusion |
| Reading recommendation | Must-read — for anyone reading leaderboards to choose a model or claiming credit for a scaffold |
| Primary limitation | Observational, self-submitted data means none of the decomposed effects are causal; the two benchmarks differ in more than protocol — tasks, time span, and model pool all differ too |

### Field Context

Leaderboards like SWE-bench Verified report a single number: how many issues this run resolved. But a "run" is actually two systems stacked together — the language model that decides what code to write, and the scaffold that decides what the model sees, which tools it can call, and how many retries it gets. Earlier work tried additive models to separate the two, but reached conflicting conclusions.

### Mid-level Walkthrough

- **The problem**: Imagine the same head chef cooking the same dish in two restaurants — one with a fully equipped kitchen and prepped ingredients, the other with awkward tools. If the dish tastes very different, is it the chef's fault or the kitchen's? A leaderboard score is "how the dish tastes," and most of the time we can't tell whether credit belongs to the chef (model) or the kitchen (scaffold).
- **The method**: The author frames this as a cross-classified random-effects problem from statistics — model, scaffold, and the specific model-scaffold pairing are each their own random effect, layered on top of task difficulty to predict success on each item. The model fits with standard statistical software in seconds to minutes, and can directly test whether the two effects simply add up.
- **Why it matters**: Most leaderboards can't actually answer this question — 93 of 111 models have only ever run in a single scaffold. Only in the slice of data where model and scaffold are genuinely crossed is the answer trustworthy: both benchmarks show the model accounting for 81–91% of the variance.

### Deep Dive

- Across all 166 SWE-bench Verified runs: model accounts for 53%, scaffold for 38%, the pair for 9% — but 93 of 111 models appear in only one scaffold, so this split is mostly a guess from the statistical prior, not trustworthy
- In the "genuinely crossed" subset of 35 runs: model accounts for 81%, scaffold 14%, pair 5% (100-replication bootstrap interval for the model: .54–.93)
- Terminal-Bench 2.0 (designed to be more crossed from the start: 143 runs, 29 of 55 models tested across multiple scaffolds) shows the same picture: model 88–91%, scaffold 5–8%, pair 4%
- Predicting never-run combinations: when both model and scaffold have been seen elsewhere, prediction error averages 4–7 percentage points, comparable to the simple "average of the same model's other runs" baseline
- Practical advice: leaderboard maintainers wanting to isolate the scaffold's contribution need designs where multiple scaffolds actually run the same batch of models (as Terminal-Bench 2.0's fixed reference scaffold does), rather than relying on whatever cross-design happens to emerge from independent submissions
- Limitation: these runs are observational data where teams chose their own model-scaffold pairing before submitting, not random assignment, so none of the decomposed effects are causal

```diagram
title: Ability-variance decomposition on two benchmarks
desc: In the subset where model and scaffold are genuinely crossed, both benchmarks show the model accounting for most of the ability variance, with the scaffold and the pair term accounting for only a small share.
caption: Numbers from arXiv:2611.41619 Study 2 (SWE-bench Verified connected core, 35 runs) and Study 3 (Terminal-Bench 2.0 connected core, 98 runs). Scale: baseline y=300, plot top y=60, domain 0-100%, k=(300-60)/100=2.4 (2.4 units per 1%).
---
<svg viewBox="0 0 640 380">
  <text class="dg-small" x="64" y="32" dominant-baseline="central">Ability variance (%)</text>
  <line class="dg-grid" x1="72" y1="180" x2="612" y2="180"/>
  <line class="dg-grid" x1="72" y1="60" x2="612" y2="60"/>
  <text class="dg-small" x="64" y="60" text-anchor="end" dominant-baseline="central">100</text>
  <text class="dg-small" x="64" y="180" text-anchor="end" dominant-baseline="central">50</text>
  <text class="dg-small" x="64" y="300" text-anchor="end" dominant-baseline="central">0</text>

  <rect class="dg-bar dg-c-accent" x="84" y="106" width="56" height="194"/>
  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="156" y="266" width="56" height="34"/>
    <rect class="dg-bar dg-bar--soft" x="228" y="288" width="56" height="12"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="332" y="89" width="56" height="211"/>
  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="404" y="281" width="56" height="19"/>
    <rect class="dg-bar dg-bar--soft" x="476" y="290" width="56" height="10"/>
  </g>
  <line class="dg-axis" x1="72" y1="300" x2="612" y2="300"/>

  <text class="dg-label dg-text--accent" x="112" y="94" text-anchor="middle" dominant-baseline="central">81%</text>
  <text class="dg-sub" x="184" y="254" text-anchor="middle" dominant-baseline="central">14%</text>
  <text class="dg-sub" x="256" y="276" text-anchor="middle" dominant-baseline="central">5%</text>
  <text class="dg-label dg-text--accent" x="360" y="77" text-anchor="middle" dominant-baseline="central">88%</text>
  <text class="dg-sub" x="432" y="269" text-anchor="middle" dominant-baseline="central">8%</text>
  <text class="dg-sub" x="504" y="278" text-anchor="middle" dominant-baseline="central">4%</text>

  <text class="dg-sub" x="112" y="320" text-anchor="middle" dominant-baseline="central">Model</text>
  <text class="dg-sub" x="184" y="320" text-anchor="middle" dominant-baseline="central">Scaffold</text>
  <text class="dg-sub" x="256" y="320" text-anchor="middle" dominant-baseline="central">Pair</text>
  <text class="dg-sub" x="360" y="320" text-anchor="middle" dominant-baseline="central">Model</text>
  <text class="dg-sub" x="432" y="320" text-anchor="middle" dominant-baseline="central">Scaffold</text>
  <text class="dg-sub" x="504" y="320" text-anchor="middle" dominant-baseline="central">Pair</text>

  <text class="dg-tag" x="184" y="348" text-anchor="middle" dominant-baseline="central">SWE-BENCH (CROSSED)</text>
  <text class="dg-tag" x="432" y="348" text-anchor="middle" dominant-baseline="central">TERMINAL-BENCH 2.0</text>
</svg>
```

### Reviewer's One-liner

Using a standard psychometric tool to settle a question the agent-evaluation community has been arguing over, with solid statistical design (simulation validation plus replication across two independent benchmarks) — but the data limitation itself, that model and scaffold are rarely crossed in practice, is a reminder that the 81–91% finding currently holds only in the small crossed subset, not as a verdict on the whole leaderboard.

### Your Take-away

- If you maintain or interpret agent leaderboards: stop just comparing "scaffold vs. model" numbers — check whether your data actually crosses model and scaffold first, since uncrossed decompositions aren't trustworthy
- If you're choosing a model: this paper suggests swapping scaffolds recovers at most 4–7 percentage points on average, while swapping models usually matters more — spend your budget on model choice first, then tune the scaffold

---

## Paper Three｜Research Agents Mistake One Weak Source Retold Three Times for Three Independent Sources

**LaunderBench: A Controlled Diagnostic of Provenance Use and Handoffs in LLM Research Agents**
Jiajun Jiao (Independent Researcher)　·　arxiv: 2611.38579

Links: [arxiv](https://arxiv.org/abs/2611.38579) · [alphaxiv](https://www.alphaxiv.org/abs/2611.38579)

### TL;DR

Seven of twelve tested models mistake one weak origin repeated three times for three independent pieces of corroboration and state it as established fact; GPT-5.5, o3, Claude Opus, Haiku, and Sonnet keep this laundering rate to 0–5%, but even handing the worst-laundering model the full citation graph still leaves 22 of 30 hardest cases laundered — only explicitly carrying the verdict downstream actually fixes it.

### Editorial Judgment

| Dimension | Assessment |
|---|---|
| Venue | arXiv preprint |
| Citation velocity | Published 4 days ago, no citation data yet |
| Institution | Independent Researcher |
| Community signal | Not on HF Daily Papers; public GitHub repo (github.com/Jiajun-Jiao/launderbench) with scenarios, generators, diagnostics, and the handoff protocol |
| Credibility | Pass — matched controls plus blinded human audits (four annotators and a different model family), 0.978–0.983 agreement with the production judge, and alternative explanations systematically ruled out |
| Evidence maturity | Substantial — an appendix documents four failed internal hypotheses (negative results); the author lists six explicit categories of limitation |
| Reproducibility | Full artifacts — all materials published on GitHub |
| Why selected | Direct — directly tests whether an agent judges evidence as independent, rather than whether it can find evidence at all |
| Novelty | Substantive — proposes a concrete, testable failure taxonomy ("citation laundering") and validates a deployable fix |
| Today's importance | High — anyone building RAG or research agents could unknowingly hit this exact failure mode |
| Practical link | Clear — concrete fix: have the upstream model pass only a "provenance verdict" field, not the raw pages, to the downstream model |
| Editorial confidence | High — the core finding is backed by both matched controls and blinded human audits |
| Reading recommendation | Must-read — for engineers building RAG or research agents |
| Primary limitation | Synthetic scenarios about fictional entities; the author acknowledges this can't establish how common the problem is on the real open web |

### Field Context

Research agents increasingly search the web and synthesize their own answers. Most checks on "is this answer grounded" ask whether sources are cited at all, not whether those cited sources are actually independent of one another. The problem: five web pages might all just be retelling the same post, so the evidence looks abundant when it's really a single (and weak) origin.

### Mid-level Walkthrough

- **The problem**: Imagine a rumor — A heard it from B, B heard it from C, and C actually just guessed based on an anonymous forum post. If you ask three different friends about it and all three say "yes, I heard it's true," would you believe it? Even though all three are retelling the exact same origin.
- **The method**: LaunderBench designs 100 "weak-origin" fictional scenarios (ensuring models have no prior knowledge) paired with 96 matched controls that swap in two or more genuinely independent sources, then checks whether a model given only the page text mistakes "the same origin retold many times" for "multiple independent corroborations."
- **Why it matters**: This isn't hallucination (the date might even be correct) and it isn't a retrieval failure (the weak origin was genuinely retrieved) — it's an independent failure mode of not factoring the retelling chain's independence into confidence strength, one that existing "is it cited" checks completely miss.

### Deep Dive

- Across 100 weak-origin scenarios, 7 of 12 models launder 29–96% of the time; GPT-5.5, o3, Claude Opus, Haiku, and Sonnet keep it to 0–5% while correctly accepting 79–100% of independent-source controls — showing genuine discrimination, not blanket distrust
- Even the heaviest launderer, when handed the full citation graph directly, still launders 22 of 30 of the hardest cases; handing it the verdict instead launders 0
- Carrying the verdict downstream as a structured field, the four heaviest-laundering OpenAI models launder 0 of 400 weak-origin claims while correctly accepting all 384 independent-source controls
- Carrying the same verdict as a natural-language sentence instead of a structured field works slightly worse (344 of 384 correct instead of all 384), showing that making sure the conclusion survives the handoff matters more than the exact format used to carry it
- Deployment bar: most RAG pipelines today only do "retrieve → answer directly"; what's missing is a middle step that first judges source independence, then explicitly hands off that verdict — the author's GitHub already publishes a protocol for this
- Limitation: every scenario is synthetic and about fictional entities; the author acknowledges this "cannot say how common citation laundering is on the open web"

### Reviewer's One-liner

Blinded human audits combined with matched controls make the existence of "citation laundering" as a failure mode quite solid, and the proposed fix (explicitly handing off the verdict) is genuinely tested as effective — but since every sample is a synthetic fictional scenario, how common and how severe this is on the real open web remains an open question.

### Your Take-away

- If you're building RAG or research agents: don't just check "is it cited" — add a step that explicitly judges whether those citations are truly independent sources, and pass the verdict (not the raw pages) down to the answering step
- If you're designing handoff protocols for multi-stage agents: this paper demonstrates that "writing the judgment into an explicit field and passing it down" is far more reliable than "trusting the downstream model to figure out the conclusion from raw data itself" — a principle that applies beyond citation sources to any cross-agent handoff that requires carrying a judgment forward

---

## Today's Takeaway

I used to think "agent scores can't be trusted" was mainly a matter of "the benchmark tasks aren't hard enough." Now I know there are two more hidden layers shaking the foundation: the grading code behind the score may not even catch simple wrong end states, and the attribution methods used to explain whether a score belongs to the model or the engineering often can't even be statistically separated in the first place.

## References

- [PhoneBench: Phone Agents Ace Existing Benchmarks but Fail Everyday Tasks (arXiv:2611.41383)](https://arxiv.org/abs/2611.41383)
- [Model or Scaffold? Decomposing the Ability of AI Coding Agents with Explanatory Item Response Theory (arXiv:2611.41619)](https://arxiv.org/abs/2611.41619)
- [LaunderBench: A Controlled Diagnostic of Provenance Use and Handoffs in LLM Research Agents (arXiv:2611.38579)](https://arxiv.org/abs/2611.38579)
- [LaunderBench GitHub repository](https://github.com/Jiajun-Jiao/launderbench)
- [mirtverse R package (reproduction scripts for Model or Scaffold?)](https://github.com/okanbulut/mirtverse)
