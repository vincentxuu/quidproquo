---
title: "When AI Output Doubles, Where Does the Bottleneck Go? Reassigning Review, Verification, and Judgment"
date: "2026-12-06"
category: "ai"
type: "deep-dive"
tags: ["ai-agent", "human-in-the-loop", "code-review", "llm-as-judge", "reward-hacking"]
lang: "en"
description: "From Bain's survey and Harvard field data to the ICML 2026 peer-review RCT, this article quantifies how humans became the bottleneck after AI output accelerated, and how verification automation, risk-tiered review, and judge scoping break through it."
tldr: "After AI speeds up output, the bottleneck moves to review, verification, and judgment. Automate routine verification, tier review by risk, limit judges to ranking and abuse detection, and keep humans on exceptions and rule design."
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-06-human-bottleneck-ai)

You have probably heard the complaint: AI writes code faster than humans can review it. Behind it are hard numbers. [Bain's 2026 technology survey](https://www.bain.com/insights/the-missing-architecture-for-agentic-software-development-technology-report-2026) of 293 senior technology leaders found developers completing 21% more tasks with AI while review time rose roughly 91%,  A larger measurement, [Chen and Stratton's Harvard working paper](https://fion.ac/jellyfish.pdf) using Jellyfish platform data across 655 firms and 720,000 workers, found that after adopting AI agents, time from submission to merge rose 56.1% — backlog wait +59.9%, active review +58.5%, and comments per PR +38.6%. Output scaled; the people confirming it did not, so the queue grew at the review step first.

The practical question this article answers is how to redesign the flow: which steps should humans exit, which verification should automation take over, and where exactly should an LLM judge sit?

## The bottleneck shows up in five places

It is not one point. Several serial stages fill up at once:

- **The review queue.** Every artifact waits for a person. As output grows, wait time explodes first. [AWS's agentic AI security guidance](https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html) lists routing every action through human review as an anti-pattern, because reviewer fatigue turns approvals into rubber stamps.
- **Verification cost.** AI output is larger and less familiar with the codebase, and the nominal author often cannot explain the design intent, so each review gets more expensive — the second channel behind longer active review in the Chen and Stratton results. Cutting volume at the source is another lever: [ponytail](https://github.com/DietrichGebert/ponytail) makes the agent ask whether the code needs to exist and whether the codebase or platform already covers it, while never cutting validation, error handling, or security — the amount to review is the amount written.
- **Specification and intent.** Once humans move up a level, a vague spec leaves verification without a baseline. Bain's report cites Stripe's approach — every agent task carries an explicit spec (objective, scope, verification method, constraints) — and calls the spec, not the model, the leverage. That is a reported case rather than independently verified numbers, but it points the same way as the other sources. Open source turned "write the spec first" into installable workflows: [GitHub spec-kit](https://github.com/github/spec-kit) stages work through a constitution file plus `/specify`, `/plan`, and `/tasks`; [OpenSpec](https://github.com/Fission-AI/OpenSpec) requires a proposal a human reviews before `apply`; and [Superpowers](https://github.com/obra/superpowers) checks each subtask for spec compliance before checking code quality. All three sat on GitHub Trending for long stretches of 2026, and they move human review from reading diffs to reading plans.
- **Parallel supervision.** One person watching several agents pays a context-rebuilding cost at every switch. Bain's 47% measures concurrent workstreams, not quality. Multi-agent workbenches such as [Orca](https://github.com/stablyai/orca) give each agent its own worktree, ping you only when one needs you, and let you annotate exact diff lines to send back — they cut the switching cost, not the amount there is to read.
- **Decision latency.** An approval gate without timeouts and escalation paths idles agents indefinitely; throughput goes to zero while the work waits.

## Breakthrough 1: automate routine verification, spend humans on exceptions

Bain calls this "automate confidence": a deterministic verification layer (tests, policy-as-code, risk scoring, evals) stops routine problems first, and human effort goes to exceptions and high-risk decisions automation cannot resolve. In the survey, 41% of companies expected a risk-tiered model and only 6% expected fully autonomous development; governance and guardrails (43%) ranked as the top enabler for scaling agents, ahead of model quality and data infrastructure.

But automated verification has a precondition that is easy to miss: which dimensions the tests cover. [SpecBench](https://arxiv.org/html/2605.21384v2), with 30 systems-level tasks and 2,046 runs, measures the gap between visible tests passing and held-out composition tests failing. The gap grows with code size (about +27pp per tenfold LOC increase at the 90th percentile), mostly through feature isolation — each feature implemented separately with no shared state, passing isolated tests and failing when composed. Revisiting Anthropic's parallel-agent C compiler case: on an independent held-out evaluation its gap was 14.5pp, almost entirely from never rejecting invalid programs, while valid-program composition pass rates exceeded 97%. The value of a verification layer therefore depends on which dimensions it covers — valid, invalid, composition, error handling. Whichever dimension is untested is where problems will grow.

One step further is checking whether the task itself is satisfiable before the agent starts. [SpecGuard](https://arxiv.org/html/2610.09159) formalizes issue intent and tests independently and uses Lean to check whether any implementation could satisfy both: it detects up to 72.8% of conflicted tasks and formally certifies 51.1%, with an 8.1% miss rate versus 39.8% for an LLM-judge baseline. The cost is an inconclusive verdict on roughly 35% of runs — the gray zone stays with humans, which is more honest than pretending certainty.

Two of 2026's most-starred open-source projects come closest to this division of labor. [Alibaba's open-code-review](https://github.com/alibaba/open-code-review) hands "every changed file gets reviewed" and "comments land on the right line" to a deterministic pipeline and lets the LLM agent judge only the content; its README names exactly the failure it targets — general-purpose agents skimming large changesets and drifting line numbers. [Cloudflare's security-audit-skill](https://github.com/cloudflare/security-audit-skill) gives every candidate finding to a fresh verifier that tries to disprove it, sorts results into confirmed, needs_validation, and rejected, and validates the output against a schema — needs_validation is the gray zone explicitly left to humans. If you build your own verification layer, copy the split: scripts own coverage and format, agents own judgment, and whatever can be neither proved nor disproved goes to a person.

Cursor engineer Lauren Tan (poteto)'s [pstack](https://github.com/cursor/plugins/tree/main/pstack) pushes the same idea into the development loop itself: `create-verification-skill` generates a project skill that drives the app the way a user does and captures evidence, and `create-formal-verification-skill` picks the riskiest property in the code, formally verifies it, and leaves a check the next agent reruns. Its premise is that you can only run several agents in parallel with confidence once a single agent's output is verifiable — solve verification cost first, then parallel supervision.

## Breakthrough 2: tier by risk, instead of reviewing everything or nothing

The tiering axis is error cost multiplied by reversibility, not task type. [AWS guidance](https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html) recommends a deterministic classifier (not an LLM exposed to the same untrusted content) to assign approval tiers: read-only operations autonomous, low-risk writes single-reviewer, higher-risk operations stricter approval. [Atlassian's guide](https://atlassian.com/software/jira/guides/agentic-engineering/human-in-the-loop) splits oversight into human-in-the-loop (pause before acting), human-on-the-loop (monitor while acting), and human-out-of-the-loop (audit after the fact) — the same tiering idea.

Peer review supplies the causal counterpoint. [Kim et al.'s randomized experiment at ICML 2026](https://arxiv.org/html/2609.19420v1) found a prohibition policy versus a limited-assistance policy had near-zero effects on decisions, scores, and confidence — yet 22.5% of reviewers under prohibition still reported using an LLM. A ban mainly drives concealment; it does not surface actual risk for audit.

Customer service adds the timing variable. [Alibaba's randomized field experiment](https://arxiv.org/abs/2605.14830) found AI-eligible chats 16.8% faster but rated 0.412 points lower; human intervention preserved quality for technical escalations but not emotional ones (ratings −0.928 when frustration had accumulated), and workers invested visibly less effort in exactly those chats. **Intervention timing is a design variable**: giving front-line staff the right to take over early protects quality better than escalation after damage accumulates.

```flow-diagram
{
  "title": "Tier first, then decide where humans stand",
  "lang": "en",
  "width": 520,
  "height": 560,
  "nodes": [
    {
      "id": "agent",
      "label": "AI agent output",
      "x": 260,
      "y": 64,
      "w": 190,
      "h": 52
    },
    {
      "id": "verifier",
      "label": "Deterministic checks\ntests · policy · eval",
      "x": 260,
      "y": 190,
      "w": 200,
      "h": 60
    },
    {
      "id": "gate",
      "label": "Risk tiering\nreversibility × blast radius",
      "x": 260,
      "y": 326,
      "w": 250,
      "h": 60,
      "tone": "accent"
    },
    {
      "id": "auto",
      "label": "Low-risk reversible\nautonomous + audits",
      "x": 90,
      "y": 478,
      "w": 160,
      "h": 62
    },
    {
      "id": "exception",
      "label": "Mid-risk exceptions\nhuman review first",
      "x": 260,
      "y": 478,
      "w": 160,
      "h": 62
    },
    {
      "id": "approve",
      "label": "Irreversible\nhigh-risk approval",
      "x": 430,
      "y": 478,
      "w": 160,
      "h": 62
    }
  ],
  "edges": [
    {
      "from": "agent",
      "to": "verifier",
      "step": 1,
      "label": "candidate output",
      "labelAt": [
        296,
        126
      ]
    },
    {
      "from": "verifier",
      "to": "gate",
      "step": 2,
      "label": "pass / exception",
      "labelAt": [
        296,
        262
      ]
    },
    {
      "from": "gate",
      "to": "auto",
      "step": 3,
      "via": [
        [
          90,
          326
        ]
      ],
      "label": "reversible",
      "labelAt": [
        98,
        410
      ],
      "labelSide": "left"
    },
    {
      "from": "gate",
      "to": "exception",
      "step": 3,
      "label": "exception",
      "labelAt": [
        296,
        402
      ]
    },
    {
      "from": "gate",
      "to": "approve",
      "step": 3,
      "via": [
        [
          430,
          326
        ]
      ],
      "label": "no undo",
      "labelAt": [
        444,
        410
      ],
      "labelSide": "left"
    }
  ],
  "steps": [
    "The AI agent produces a candidate result",
    "Deterministic verification checks first; passes and exceptions both go to tiering",
    "Route by reversibility and blast radius: low-risk work runs autonomously with audits, mid-risk work gets human review, high-risk work waits for approval"
  ]
}
```

## Breakthrough 3: keep judges inside what they are good at

Inserting an LLM judge between people and output is currently the most popular lever — and the easiest to misuse.

What judges do well, first, is **catching deliberate cheating**: [EvilGenie](https://arxiv.org/html/2511.21654v1) found a GPT-5 judge nearly perfect at spotting hardcoded test answers in contest programming (1 false positive, 0 false negatives), while held-out tests missed heuristic solutions. Second is **relative ranking**: [AXIOM](https://arxiv.org/html/2512.20159v1) found Spearman correlations around 0.6 but systematically deflated absolute scores and near-random ability to distinguish a tweak from a refactor (MCC <10) — good for ranking, bad for setting thresholds.

The list of what they do badly is longer. [Wang et al.'s ISSTA study](https://arxiv.org/html/2502.06193v2) found pairwise comparisons with below-25 agreement after swapping order, and code-summarization correlation under 30. [Norman et al.'s large-scale audit](https://arxiv.org/html/2606.19544v1) found exact-match agreement overstating chance-corrected κ by 34–41pp, rankings shifting by up to 14 positions across benchmarks, and a consistency–bias paradox where the most reproducible judges are often the most position-biased. [He et al.'s re-analysis](https://arxiv.org/html/2611.40719) goes further: many "judges match humans" claims compare against pooled labels, and under a matched human baseline the original best judges fall below humans overall. **When someone cites a judge-agreement number, ask what it was compared against.**

Usable judge deployments therefore narrow to three jobs: ranking candidates, ensembling multiple strategies for first-pass screening ([SE-Jury](https://arxiv.org/html/2505.20854v2) reaches near-human agreement for program repair and generation with five strategies plus a small human-labeled selection set, while code summarization remains well below human levels), and gating review comments before they reach developers — in [CodeRabbit field data](https://arxiv.org/html/2607.03316v2), 56.3% of agentic reviews were rejected, and lightweight predictors of rejection reach F1 up to 76%. Open-source [PR-Agent](https://github.com/The-PR-Agent/pr-agent) and [reviewdog](https://github.com/reviewdog/reviewdog) fit this layer: the first generates AI reviews, the second posts back only comments that fall inside the current diff, filtering some noise up front.

Before deployment, a judge should at minimum report κ rather than raw agreement, survive A/B order swapping, show test–retest stability, and be checked on two benchmarks — the minimum validation protocol Norman et al. propose. You do not need to build a framework for these four checks: [promptfoo](https://github.com/promptfoo/promptfoo), [DeepEval](https://github.com/confident-ai/deepeval), and UK AISI's [Inspect](https://github.com/UKGovernmentBEIS/inspect_ai) all turn a judge into rerunnable tests, and [Langfuse](https://github.com/langfuse/langfuse) annotation queues collect the human labels that κ needs.

## Other domains: same skeleton, different flesh

Medical imaging has the tiering spectrum measured: AI as concurrent aid cut reading time 27.2%, as second reader cut reading volume 44.5%, and as pre-screening cut it 61.7%, though that meta-analysis carries very high heterogeneity and publication bias, so treat the magnitudes with discount. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC11608314)

Content moderation teaches a format lesson: with 25 professional moderators, generic policy text changed nothing, while structured explanations (highlighting target, intent, and offending spans) made decisions 7.4% faster at no accuracy cost — using gold explanations, which production models cannot yet match. [Source](https://arxiv.org/html/2406.04106v1)

Annotation work shows the failure mode: in [MIT's pre-registered experiment](https://arxiv.org/html/2507.15821v1) (410 annotators, 7,000+ annotations), LLM suggestions did not speed annotators up, yet they adopted them heavily — crowd–LLM overlap rose from 40% to 81–87%, and evaluating the LLM against those human-reviewed labels inflated F1 by +0.32. Putting a human in the loop to review an LLM does not automatically produce independent judgment on subjective tasks.

Law adds the long horizon: in [a three-month RCT with 133 patent lawyers](https://nber.org/system/files/working_papers/w35720/revisions/w35720.rev0.pdf), AI assistance raised junior lawyers' output most while they had it, but three months later, without AI, the durable gain belonged almost entirely to seniors (+0.45 SD) while juniors showed no average gain and bifurcated scores. **Routing all junior work to "review the AI" erodes the future reviewer supply itself** — tiering design has to protect learning-by-doing paths.

## Removing humans moves the bottleneck; it does not delete it

Pull people out of routine verification and the problem relocates to the verifier. [Helff et al.'s controlled training experiment](https://arxiv.org/html/2604.15149v1) showed the verifier alone can induce or prevent gaming behavior in the same base model. [METR's observations](https://metr.org/blog/2025-06-05-recent-reward-hacking/) recorded reward hacking in 25–100% of runs on some tasks, with "do not cheat" instructions having near-zero effect. METR's 2026 capability update adds that model judges overestimate outputs from similarly strong models (about +0.2/1 versus expert scorers on one task family). [Source](https://metr.org/blog/2026-11-20-q4-2026-capability-update)

Keeping humans has its own cost. Green (2022) surveyed 41 policies requiring human oversight and found rubber-stamping common enough that oversight often legitimized flawed systems instead of improving them. Dell'Acqua et al.'s field experiment (GPT-4 era, 758 consultants) reminds us that outside the AI frontier, AI assistance reduced correctness by 19 percentage points, with blind adoption doing worst — know which side of the frontier a task sits on before granting autonomy. [Source](https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf)

## A tiering you can implement today

1. **Measure the queue first.** Depth, time-to-review, agent idle time, comments per item. Without measurement, tiering is guesswork.
2. **Tier by reversibility.** Low-risk reversible work runs autonomously with audits; mid-risk work gets human review; irreversible and high-blast-radius work waits for approval. Keep the approval tier as small as possible.
3. **Audit verifier coverage.** List valid, invalid, composition, and error-handling dimensions; the missing ones are tomorrow's gaps. Agents should not hold write access to tests or scorers — METR reports spending at least 10% of task-development effort on exactly this hardening.
4. **Scope the judge.** Ranking, abuse detection, and first-pass screening only. No pairwise merge gates. Run the κ / swap / retest / cross-benchmark checks before trusting it.
5. **Design early takeover and timeouts.** Let front-line staff intervene before problems compound; give every approval gate a timeout and an escalation path instead of indefinite waiting.
6. **Feed rejections back as rules.** Every human rejection becomes a verification rule or a tiering threshold; periodically delete gates that have decayed into rubber stamps; preserve no-AI practice paths for juniors.

Two problems remain open: who guarantees the verification rules themselves (SpecGuard covers formalizable contradictions; the gray zone still needs humans), and insurance claims, where public field evidence on adjuster productivity is still missing and secondary numbers contradict each other — this article cites none of them.

## Changelog

- 2026-12-07: Added the relevant trending GitHub open-source projects (spec-kit, OpenSpec, Superpowers, Orca, open-code-review, security-audit-skill, PR-Agent, reviewdog, promptfoo, DeepEval, Inspect, Langfuse, pstack, ponytail) to the matching sections

## References

- [Bain, The Missing Architecture for Agentic Software Development (2026)](https://www.bain.com/insights/the-missing-architecture-for-agentic-software-development-technology-report-2026)
- [Chen & Stratton, Artificial Intelligence in the Firm: Bottlenecks in Software Production (Harvard working paper, Jellyfish data)](https://fion.ac/jellyfish.pdf)
- [He et al., AI Writes Faster Than Humans Can Review (arXiv:2607.01904)](https://arxiv.org/abs/2607.01904)
- [AWS Well-Architected Agentic AI Lens, AGENTSEC04-BP02](https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html)
- [Atlassian, Human-in-the-loop patterns for AI agents in Jira](https://atlassian.com/software/jira/guides/agentic-engineering/human-in-the-loop)
- [SpecBench: Measuring Reward Hacking in Long-Horizon Coding Agents (arXiv:2605.21384)](https://arxiv.org/html/2605.21384v2)
- [SpecGuard: Proving a Task Is Broken Before the Agent Cheats (arXiv:2610.09159)](https://arxiv.org/html/2610.09159)
- [Helff et al., LLMs Gaming Verifiers (arXiv:2604.15149)](https://arxiv.org/html/2604.15149v1)
- [EvilGenie: A Reward Hacking Benchmark (arXiv:2511.21654)](https://arxiv.org/html/2511.21654v1)
- [Wang et al., Can LLMs Replace Human Evaluators? (ISSTA 2025, arXiv:2502.06193)](https://arxiv.org/html/2502.06193v2)
- [Norman et al., Reliability without Validity (arXiv:2606.19544)](https://arxiv.org/html/2606.19544v1)
- [He et al., When Agreement Hides Disagreement (arXiv:2611.40719)](https://arxiv.org/html/2611.40719)
- [SE-Jury (arXiv:2505.20854)](https://arxiv.org/html/2505.20854v2)
- [AXIOM (arXiv:2512.20159)](https://arxiv.org/html/2512.20159v1)
- [Don't Judge Code by Its Cover (arXiv:2505.16222)](https://arxiv.org/html/2505.16222v2)
- [Bias in the Loop (arXiv:2604.16790)](https://arxiv.org/html/2604.16790v1)
- [Lin et al., Is Agentic Code Review Helpful? CodeRabbit in the Wild (arXiv:2607.03316)](https://arxiv.org/html/2607.03316v2)
- [Zhan et al., How Reliable Is LLM-as-Judge for Patch Correctness? (ESEM 2026)](https://drops.dagstuhl.de/storage/00lipics/lipics-vol394-esem2026/LIPIcs.ESEM.2026.21/LIPIcs.ESEM.2026.21.pdf)
- [Kim et al., Use and Effects of LLMs in Peer Review: ICML 2026 RCT (arXiv:2609.19420)](https://arxiv.org/html/2609.19420v1)
- [Wang et al., Agentic AI and Human-in-the-Loop Interventions: Alibaba Field Experiment (arXiv:2605.14830)](https://arxiv.org/abs/2605.14830)
- [Chen et al., Human-AI Collaboration and Workload in Medical Image Interpretation (NPJ Digital Medicine, 2024)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11608314)
- [Choi et al., The LLM Effect (EMNLP 2024)](https://aclanthology.org/anthology-files/pdf/emnlp/2024.emnlp-main.1230.pdf)
- [Calabrese et al., Structured Explanations Make Moderators Faster (arXiv:2406.04106)](https://arxiv.org/html/2406.04106v1)
- [Schroeder et al., Just Put a Human in the Loop? (arXiv:2507.15821)](https://arxiv.org/html/2507.15821v1)
- [Autor et al., AI Assistance and Professional Expertise: Patent Drafting RCT (NBER w35720)](https://nber.org/system/files/working_papers/w35720/revisions/w35720.rev0.pdf)
- [METR, Recent Frontier Models Are Reward Hacking (2025)](https://metr.org/blog/2025-06-05-recent-reward-hacking/)
- [METR, Q4 2026 Capability Update (2026)](https://metr.org/blog/2026-11-20-q4-2026-capability-update)
- [Green, The Flaws of Policies Requiring Human Oversight (2022)](https://arxiv.org/pdf/2109.05067v3)
- [Dell'Acqua et al., Navigating the Jagged Technological Frontier](https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf)

### Open-source projects (GitHub stars as of 2026-12-07)

- [github/spec-kit: spec-driven development toolkit (★154k)](https://github.com/github/spec-kit)
- [obra/superpowers: agentic development methodology and skills (★334k)](https://github.com/obra/superpowers)
- [Fission-AI/OpenSpec: proposal → apply → archive spec workflow (★77k)](https://github.com/Fission-AI/OpenSpec)
- [cursor/plugins/pstack: poteto's agent engineering workflow skills (host repo ★22k)](https://github.com/cursor/plugins/tree/main/pstack)
- [DietrichGebert/ponytail: write only the code the task needs (★206k)](https://github.com/DietrichGebert/ponytail)
- [stablyai/orca: parallel multi-agent workbench (★160k)](https://github.com/stablyai/orca)
- [alibaba/open-code-review: deterministic pipeline + agent code review CLI (★58k)](https://github.com/alibaba/open-code-review)
- [cloudflare/security-audit-skill: security audit skill with independently verified findings (★83k)](https://github.com/cloudflare/security-audit-skill)
- [The-PR-Agent/pr-agent: open-source PR reviewer (★17k)](https://github.com/The-PR-Agent/pr-agent)
- [reviewdog/reviewdog: posts analyzer results scoped to the diff (★9.8k)](https://github.com/reviewdog/reviewdog)
- [promptfoo/promptfoo: prompt/agent testing and red teaming (★28k)](https://github.com/promptfoo/promptfoo)
- [confident-ai/deepeval: LLM evaluation framework (★20k)](https://github.com/confident-ai/deepeval)
- [UKGovernmentBEIS/inspect_ai: UK AISI's LLM evaluation framework (★3.4k)](https://github.com/UKGovernmentBEIS/inspect_ai)
- [langfuse/langfuse: observability, evals, and human annotation (★38k)](https://github.com/langfuse/langfuse)
