---
title: "From Request to PM Acceptance: DaoDao’s Skill-Based AI Development Workflow"
date: "2026-12-02"
category: "ai"
type: "deep-dive"
tags: ["ai-agent", "agent-skills", "software-engineering"]
lang: "en"
description: "A real homepage check-in feature shows how skills connect issue creation, implementation, review, deployment, PM handoff and acceptance."
tldr: "Each skill defines what to check, what evidence to produce and how to hand work to the next stage. PM handoff is part of engineering delivery."
draft: false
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

The handoff artifacts provide a practical index:

| Stage | Main skills | What moves forward | Human confirmation |
|---|---|---|---|
| Requirements and issue | [`draft-prd`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/draft-prd/SKILL.md), [`request-feature`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/request-feature/SKILL.md) | Scope, criteria, open decisions and issue | Product intent, tradeoffs and issue authorization |
| Plan and build | [`develop`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/develop/SKILL.md) | Isolated workspace, task.md, code and design rationale | New or changed product rules |
| Verify and commit | [`verify-product`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/verify-product/SKILL.md), [`check-commit`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/check-commit/SKILL.md), [`format-commit`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/format-commit/SKILL.md) | Journey evidence, test results and commit rationale | Review results and authorize the commit |
| Review and PR | [`review-change`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/review-change/SKILL.md), [`collect-pr-feedback`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/collect-pr-feedback/SKILL.md) | Specification audit, code review and CI results | Risks, open decisions and merge authorization |
| Deploy and hand off | [`verify-deploy`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/verify-deploy/SKILL.md) | Deployed revision, smoke results and replayable PM instructions | Remaining limitations and decisions |
| Formal acceptance | [`test-acceptance`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/test-acceptance/SKILL.md) | Results and screenshots for the original criteria | Request acceptance and resolve product judgments |
| State and improvement | [`move-board-card`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/move-board-card/SKILL.md), [`prevent-repeat-failures`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/prevent-repeat-failures/SKILL.md) | State readback, unresolved risks and improvements | Broader changes and additional authorization |

These are the common entry points; skills reference further checks when applicable. Confirmed decisions and existing authorization carry forward rather than requiring approval again at every stage.

## Clarify the request before creating an issue

[`draft-prd`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/draft-prd/SKILL.md) turns an idea, specification or prototype into testable requirements. [`check-product-status`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/check-product-status/SKILL.md) helps establish what the product already does by examining code and available evidence. The agent investigates technical facts before asking people to decide product tradeoffs. Existing confirmed PRDs or FRDs remain valid and can be completed without creating a duplicate document.

For homepage check-in, existing requirements already covered practice dates and the check-in form. The new work added a homepage entry point and different date sources for cohort practices, personal practices and challenges.

[`request-feature`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/request-feature/SKILL.md) then guides duplicate checks, repository identification, acceptance criteria and authorized issue creation. A behavior that violates an existing requirement goes through [`report-bug`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/report-bug/SKILL.md); an approved plan requiring multiple issues goes through [`break-down-plan`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/break-down-plan/SKILL.md). These are alternative entry points, not a mandatory sequence.

The issue specifies that cohort practices follow cohort dates, while personal practices and challenges follow their own dates. The final day remains included. When a cohort has multiple practices, the homepage offers a single clear entry point, and a future practice must not replace the current target. An additional prototype change to the cohort member page remained outside the confirmed scope. Hiding an expired homepage entry also does not establish that the backend rejects out-of-period check-ins; that policy was outside the confirmed scope too.

## Build in an isolated workspace

[`develop`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/develop/SKILL.md) separates starting a task, implementation, verification, PR preparation and cleanup. Each issue has an isolated workspace and a task.md file recording scope, source requirements, progress, evidence and unresolved questions. Other sessions’ changes remain intact.

The prototype used synthetic API data. Formal implementation required the backend to provide cohort identifiers, dates and challenge classification. The frontend then synchronized its types and selected the visible practices using that contract.

Date and selection logic received tests for boundary days, multiple practices and future practices. Browser verification connected the real local frontend, backend and test database. The developer checked the form title and request target, submitted a check-in, reloaded the page and read the stored record back. Rejection testing checked that an error appeared while the entered text remained in the form. Layout checks covered Chinese, English and different screen widths.

[`verify-product`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/verify-product/SKILL.md) is the entry point for dedicated product journeys when needed. Logic tests and browser journeys answer different questions, so their evidence remains separate.

## Check, commit and review

[`check-commit`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/check-commit/SKILL.md) runs applicable formatting, static analysis and behavioral checks. [`format-commit`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/format-commit/SKILL.md) explains why the change is needed and how it addresses the problem, then follows the project’s confirmation rule before committing.

[`review-change`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/review-change/SKILL.md) guides inspection of the changes and review findings. The agent verifies findings, makes authorized corrections and presents the result for human review. The project also asks whether review is wanted before pushing.

Once a PR exists, [`collect-pr-feedback`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/collect-pr-feedback/SKILL.md) gathers CI results and reviewer feedback. Findings are checked against the current code and classified as confirmed defects, product decisions, insufficient evidence or resolved items. A model’s confidence is not a substitute for evidence.

The current `develop` PR preparation stage also requires a clean-context specification audit. A fresh agent checks a fixed set of requirements, decisions, constraints and code changes without inheriting the development conversation. It checks whether the requirements were fulfilled and complements code review.

The homepage feature’s records include multiple review engines, corrections, CI checks and merge-conflict resolution. They also record that the independent specification audit was not performed. That is a gap in the case’s execution record, not evidence that the current workflow was fully followed.

## Deploy and prepare a usable PM handoff

[`verify-deploy`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/verify-deploy/SKILL.md) confirms the merged revision, deployment environment and delivery results, then checks the core journeys in that environment. For this feature, the backend supplying the fields preceded the frontend consuming them.

Engineering smoke testing in dev confirmed a successful check-in, an increased count after reload and a newly stored record. At that first smoke test, some date and practice-selection cases had only local coverage because the dev account lacked fixtures. Engineering supplied the missing fixtures for formal handoff.

The current skill also requires preparation for PM acceptance: the designated account and role, entry points, test data, steps, expected results, cleanup or reset instructions, and a replay using the designated PM test account. Engineering must restore and preserve the starting state for PM. That replay checks whether the handoff is executable; formal PM acceptance remains a separate result.

## Perform formal acceptance with test-acceptance

[`test-acceptance`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/test-acceptance/SKILL.md) first checks that the issue is eligible in the Acceptance column, identifies the latest valid acceptance request and confirms the environment, account, role and required data.

At the user’s request, AI can execute this acceptance workflow on PM’s behalf. It signs in to the product through the designated Google test account and verifies the PM GitHub identity before publishing the report. Engineering dev-login replay cannot substitute for formal acceptance.

AI follows the original required criteria, records observations and screenshots, and returns new product decisions to a person. Existing test and readback results remain in the engineering evidence section.

| Result | Meaning | Next action |
|---|---|---|
| PASS | All required criteria have valid passing results | Complete reporting and closure checks, close the issue and confirm Done |
| FAIL | Observed behavior violates a criterion | Return evidence to engineering and move to Need Fix |
| BLOCKED | A necessary account, fixture, instruction or capability is missing | Keep Acceptance and mark the blocker |

Engineering-only changes that PM cannot meaningfully observe use the acceptance:engineering route. [`move-board-card`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/move-board-card/SKILL.md) defines state semantics and the approved board operations across these paths.

## How the example reached formal acceptance

The first delivery had deployment and smoke evidence but lacked complete PM instructions and fixtures. The [PM response](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7346825288) requested date boundaries, challenges, multiple practices in a cohort, and success and rejection scenarios.

Engineering then published the [formal acceptance request](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7348380439), specifying the account, steps, expected screens and viewport sizes. Fixtures represented before-start, first-day, final-day and expired states relative to the acceptance date. Engineering replayed the steps with the designated account, reset check-in counts and preserved the starting state for PM.

The date fixtures also determined the sequence. They targeted December 3. The [December 2 test round](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7349630239) checked independently assessable entry points, forms, rejection behavior and layout, while reserving the first successful submission for the next day. This preserved the transition from an initial check-in state to the updated progress display.

The [December 3 formal report](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7364185930) records PASS for all required criteria: date boundaries, correct targets, persistence after reload and retained input after rejection. The issue subsequently closed. The successful test record was left for engineering cleanup as instructed; acceptance does not establish that cleanup was completed.

The useful lesson is the path from an incomplete handoff to prepared fixtures and completed acceptance. Requirements, engineering replay and formal PM results each retain their own evidence, allowing the next person to assess the work without reconstructing the entire task.

## How prevent-repeat-failures draws on pstack

DaoDao’s prevention workflow explicitly references [pstack](/posts/ai/2026-10-16-pstack-cursor-agent-skills-guide-en), including its [`correct`](https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md) method, [encoding lessons in structure](https://github.com/cursor/plugins/blob/main/pstack/skills/principle-encode-lessons-in-structure/SKILL.md), and [`reflect` filtering and deduplication of durable lessons](https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/SKILL.md). Skill validation also references its evaluation and authoring methods.

[`prevent-repeat-failures`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/prevent-repeat-failures/SKILL.md) connects those ideas to DaoDao’s requirements and delivery stages. It asks where a problem could first have been prevented, which check can intercept it and how a counterexample demonstrates that the control works. When a rule already exists, the investigation should examine why the actual execution missed it.

Each stage carries unresolved risks forward and includes a short retrospective. Formal acceptance results also feed improvements back into the earliest useful stage. DaoDao retains its own authorization, data protection and PM acceptance rules. A written rule, an implemented checker and an active integration require separate evidence.

## Start with one issue

Choose a recent feature. Write the user’s goal and observable acceptance criteria in its issue. Define the entry point for requirements, development, handoff and formal acceptance, including the artifact and completion conditions each stage needs.

A concrete agent instruction could be:

> Use develop to take over this issue. Check its original acceptance criteria and existing task first, create an isolated workspace, and record unresolved decisions and verification evidence in task.md. Follow the project’s confirmation rules for commits and publication.

This approach is useful when work crosses repositories, roles or sessions. A small one-off edit can use shorter records while still explaining the change, its verification and whether the next person can proceed.

## Update history

- 2026-12-05: Completed the formal handoff-to-PASS case, added a skill handoff index and human/AI responsibilities, synchronized scope limitations and corrected the pstack source link.

## References

- [Feature requirements and acceptance criteria #569](https://github.com/daodaoedu/daodao/issues/569) (in Chinese)
- [Local verification and PR handoff](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7196659536) (in Chinese)
- [Dev deployment and engineering smoke testing](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7313504240) (in Chinese)
- [PM handoff gaps](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7346825288) (in Chinese)
- [DaoDao skills](https://github.com/daodaoedu/daodao/tree/main/plugin/skills) (in Chinese)
- [Prevention methods and attribution](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/prevent-repeat-failures/references/lifecycle-gates.md) (in Chinese)
- [Formal acceptance request](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7348380439) (in Chinese)
- [Staged acceptance progress](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7349630239) (in Chinese)
- [Formal PM acceptance PASS](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7364185930) (in Chinese)
- [AI checks and human review workflow](https://github.com/daodaoedu/daodao/blob/main/plugin/docs/ai-human-review-workflow.md) (in Chinese)
