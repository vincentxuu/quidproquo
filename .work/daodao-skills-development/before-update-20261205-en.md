---
title: "From Request to PM Acceptance: DaoDao’s Skill-Based AI Development Workflow"
date: "2026-12-02"
category: "ai"
type: "deep-dive"
tags: ["ai-agent", "agent-skills", "software-engineering"]
lang: "en"
description: "A real homepage check-in feature shows how skills connect issue creation, implementation, review, deployment, PM handoff and acceptance."
tldr: "Each skill defines what to check, what evidence to produce and how to hand work to the next stage. PM handoff is part of engineering delivery."
draft: true
---

> :globe: [中文版](/posts/ai/2026-12-02-daodao-skills-development-workflow)

“Can people check in directly from the homepage after signing in?”

That request started a recent DaoDao feature. Learners wanted to skip opening a practice detail page, and they wanted expired practices to stop appearing on the homepage. A small button raised questions about dates, practice selection, failed submissions and who would verify the result.

DaoDao uses skills to connect this work. A skill is a set of instructions for a particular stage: what to inspect, what evidence to produce, which decisions require a person and what the next stage needs. This guide is for teams already using coding agents who want more reliable handoffs. An issue records the requirement; a pull request, or PR, presents code changes for review.

## The workflow at a glance

```diagram
title: From request to acceptance
desc: Each stage hands evidence to the next; PM acceptance can return work for correction.
caption: Main path only; feedback loops are described in the text.
---
<svg viewBox="0 0 360 448">
<path class="dg-line" d="M 180 88 V 120" marker-end="url(#arrow)"/>
<path class="dg-line" d="M 180 196 V 228" marker-end="url(#arrow)"/>
<path class="dg-line" d="M 180 304 V 336" marker-end="url(#arrow)"/>
<rect class="dg-box" x="20" y="16" width="320" height="72" rx="8"/>
<text class="dg-label" x="180" y="42" text-anchor="middle" dominant-baseline="central">Requirements and issue</text>
<text class="dg-sub" x="180" y="66" text-anchor="middle" dominant-baseline="central">Scope and acceptance criteria</text>
<rect class="dg-box" x="20" y="124" width="320" height="72" rx="8"/>
<text class="dg-label" x="180" y="150" text-anchor="middle" dominant-baseline="central">Build and review</text>
<text class="dg-sub" x="180" y="174" text-anchor="middle" dominant-baseline="central">Code, tests and pull requests</text>
<rect class="dg-box" x="20" y="232" width="320" height="72" rx="8"/>
<text class="dg-label" x="180" y="258" text-anchor="middle" dominant-baseline="central">Deploy and hand off</text>
<text class="dg-sub" x="180" y="282" text-anchor="middle" dominant-baseline="central">Dev smoke and PM fixtures</text>
<rect class="dg-box" x="20" y="340" width="320" height="72" rx="8"/>
<text class="dg-label" x="180" y="366" text-anchor="middle" dominant-baseline="central">Formal PM acceptance</text>
<text class="dg-sub" x="180" y="390" text-anchor="middle" dominant-baseline="central">PASS / FAIL / BLOCKED</text>
</svg>
```


The [homepage check-in feature, issue #569](https://github.com/daodaoedu/daodao/issues/569), provides a concrete example. Its records show completed work and remaining gaps. They do not establish that every skill was invoked during its development.

## Clarify the request before creating an issue

[`draft-prd`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/draft-prd/SKILL.md) turns an idea, specification or prototype into testable requirements. [`check-product-status`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/check-product-status/SKILL.md) helps establish what the product already does by examining code and available evidence. The agent investigates technical facts before asking people to decide product tradeoffs.

For homepage check-in, existing requirements already covered practice dates and the check-in form. The new work added a homepage entry point and different date sources for cohort practices, personal practices and challenges.

[`request-feature`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/request-feature/SKILL.md) then guides duplicate checks, repository identification, acceptance criteria and authorized issue creation. A behavior that violates an existing requirement goes through [`report-bug`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/report-bug/SKILL.md); an approved plan requiring multiple issues goes through [`break-down-plan`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/break-down-plan/SKILL.md). These are alternative entry points, not a mandatory sequence.

The issue specifies that cohort practices follow cohort dates, while personal practices and challenges follow their own dates. The final day remains included. When a cohort has multiple practices, the homepage offers a single clear entry point, and a future practice must not replace the current target. An additional prototype change to the cohort member page remained outside the confirmed scope.

## Build in an isolated workspace

[`develop`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/develop/SKILL.md) separates starting a task, implementation, verification, PR preparation and cleanup. Each issue has an isolated workspace and a task.md file recording scope, source requirements, progress, evidence and unresolved questions. Other sessions’ changes remain intact.

The prototype used synthetic API data. Formal implementation required the backend to provide cohort identifiers, dates and challenge classification. The frontend then synchronized its types and selected the visible practices using that contract.

Date and selection logic received tests for boundary days, multiple practices and future practices. Browser verification connected the real local frontend, backend and test database. The developer checked the form title and request target, submitted a check-in, reloaded the page and read the stored record back. Rejection testing checked that an error appeared while the entered text remained in the form. Layout checks covered Chinese, English and different screen widths.

[`verify-product`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/verify-product/SKILL.md) is the entry point for dedicated product journeys when needed. Logic tests and browser journeys answer different questions, so their evidence remains separate.

## Check, commit and review

[`check-commit`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/check-commit/SKILL.md) runs applicable formatting, static analysis and behavioral checks. [`format-commit`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/format-commit/SKILL.md) explains why the change is needed and how it addresses the problem, then follows the project’s confirmation rule before committing.

[`review-change`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/review-change/SKILL.md) guides inspection of the changes and review findings. The agent verifies findings, makes authorized corrections and presents the result for human review. The project also asks whether review is wanted before pushing.

Once a PR exists, [`collect-pr-feedback`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/collect-pr-feedback/SKILL.md) gathers CI results and reviewer feedback. Findings are checked against the current code and classified as confirmed defects, product decisions, insufficient evidence or resolved items. A model’s confidence is not a substitute for evidence.

The homepage feature’s records include multiple review engines, corrections, CI checks and merge-conflict resolution. They also record that an independent specification audit was not performed.

## Deploy and prepare a usable PM handoff

[`verify-deploy`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/verify-deploy/SKILL.md) confirms the merged revision, deployment environment and delivery results, then checks the core journeys in that environment. For this feature, the backend supplying the fields preceded the frontend consuming them.

Engineering smoke testing in dev confirmed a successful check-in, an increased count after reload and a newly stored record. Some date and practice-selection cases remained covered only by local tests because the dev account lacked the necessary fixtures.

The current skill also requires preparation for PM acceptance: the designated account and role, entry points, test data, steps, expected results, cleanup or reset instructions, and a replay using the designated PM test account. Engineering must restore and preserve the starting state for PM. That replay checks whether the handoff is executable; formal PM acceptance remains a separate result.

## Perform formal acceptance with test-acceptance

[`test-acceptance`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/test-acceptance/SKILL.md) first checks that the issue is eligible in the Acceptance column, identifies the latest valid acceptance request and confirms the environment, account, role and required data.

PM then follows the handoff against the original required acceptance criteria, recording current observations and screenshots. Existing engineering tests support the assessment but do not replace the required PM interactions.

| Result | Meaning | Next action |
|---|---|---|
| PASS | All required criteria have valid passing results | Complete reporting and closure checks, close the issue and confirm Done |
| FAIL | Observed behavior violates a criterion | Return evidence to engineering and move to Need Fix |
| BLOCKED | A necessary account, fixture, instruction or capability is missing | Keep Acceptance and mark the blocker |

Engineering-only changes that PM cannot meaningfully observe use the acceptance:engineering route. [`move-board-card`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/move-board-card/SKILL.md) defines state semantics and the approved board operations across these paths.

## What the example still needs

The feature has records of merging, dev deployment and engineering smoke testing. Formal PM testing had not begun in the documented handoff.

The [PM response](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7346825288) requests a formal acceptance handoff, designated account, per-criterion instructions, viewport sizes and dev fixtures for date boundaries, challenges and multiple practices in one cohort. Local coverage does not supply those dev fixtures.

Under the current verify-deploy requirements, these are engineering handoff tasks. They illustrate a gap between the documented workflow and its execution. Hiding an expired homepage entry also does not establish that the backend rejects out-of-period check-ins; that policy was outside this issue’s confirmed scope.

## How prevent-repeat-failures draws on pstack

DaoDao’s prevention workflow explicitly references [pstack](/posts/ai/2026-10-16-pstack-cursor-agent-skills-guide-en), including its [`correct`](https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md) method, [encoding lessons in structure](https://github.com/cursor/plugins/blob/main/pstack/skills/principle-encode-lessons-in-structure/SKILL.md), and [`reflect` classification and deduplication](https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/references/synthesizer.md). Skill validation also references its evaluation and authoring methods.

[`prevent-repeat-failures`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/prevent-repeat-failures/SKILL.md) connects those ideas to DaoDao’s requirements and delivery stages. It asks where a problem could first have been prevented, which check can intercept it and how a counterexample demonstrates that the control works. When a rule already exists, the investigation should examine why the actual execution missed it.

Each stage carries unresolved risks forward and includes a short retrospective. Formal acceptance results also feed improvements back into the earliest useful stage. DaoDao retains its own authorization, data protection and PM acceptance rules. A written rule, an implemented checker and an active integration require separate evidence.

## Start with one issue

Choose a recent feature. Write the user’s goal and observable acceptance criteria in its issue. Define the entry point for requirements, development, handoff and formal acceptance, including the artifact and completion conditions each stage needs.

A concrete agent instruction could be:

> Use develop to take over this issue. Check its original acceptance criteria and existing task first, create an isolated workspace, and record unresolved decisions and verification evidence in task.md. Follow the project’s confirmation rules for commits and publication.

This approach is useful when work crosses repositories, roles or sessions. A small one-off edit can use shorter records while still explaining the change, its verification and whether the next person can proceed.

## References

- [Feature requirements and acceptance criteria #569](https://github.com/daodaoedu/daodao/issues/569) (in Chinese)
- [Local verification and PR handoff](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7196659536) (in Chinese)
- [Dev deployment and engineering smoke testing](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7313504240) (in Chinese)
- [PM handoff gaps](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7346825288) (in Chinese)
- [DaoDao skills](https://github.com/daodaoedu/daodao/tree/main/plugin/skills) (in Chinese)
- [Prevention methods and attribution](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/prevent-repeat-failures/references/lifecycle-gates.md) (in Chinese)
