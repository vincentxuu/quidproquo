---
title: "Framework Update | Mastra @mastra/core v1.89.0"
date: 2026-12-10
category: daily
type: digest
tags: [ai-agent, framework, daily, mastra]
lang: en
description: "Mastra @mastra/core v1.89.0 fixes a multi-server bug where an evented run could switch models mid-run: values resolved at run start are now pinned, and a model switch applies from the next run. Also adds a Gateway credits API, paged build logs and a configurable tool-approval card, plus six breaking changes"
tldr: "The headline of Mastra @mastra/core v1.89.0 is that a run's execution conditions cannot change mid-run: model route and thinking level are pinned at run start, and later steps or resumes on other servers read the same values back. Also new: Gateway credits awareness (fetchCredits), Factory boards driven by phase definitions, paged build-log APIs; six breaking changes, concentrated in Factory and the playground UI."
series:
  name: "AI Framework Changelog"
  order: 85
---

> :globe: [中文版](/posts/daily/2026-12-10-framework-mastra-core-v1.89.0)

## Version information

| Item | Value |
|---|---|
| Framework | Mastra (`@mastra/core`) |
| Version | @mastra/core@1.89.0 |
| Previous version | [@mastra/core@1.88.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.88.0) |
| Release date | 2026-12-10 |
| Release notes | [Release December 9, 2026](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.89.0) |
| GitHub | [mastra-ai/mastra](https://github.com/mastra-ai/mastra) |
| Stars | 30.1k |

## Why this version matters

This release fixes a bug that only detonates in multi-server deployments: on the evented engine, a run started on Server A with its resolved model — but if the user switched the session's model while the run was in progress, a later step picked up by Server B (or resumed after a tool approval) silently used the newly selected model, so one conversation ran one model in the first half and another in the second. Version 1.89.0 introduces run-level pinning: values resolved while preparing the run (`controller.runPins`) are remembered, later steps and resumes read the same set back, and a model switch applies from the next run — `session.model.switch()` itself behaves as before.

The second thread in this release is making implicit behavior explicit: Factory boards no longer infer roles and flows from phase keys; behavior is fully determined by phase definitions (kind/context/tools/outcomes/next phases), and reviews end through declared outcomes (`factory_report_outcome`) rather than tool self-judgment. Add the Gateway credits API (`MastraGateway.fetchCredits()`), paged build logs and the tool-approval card UI, and 1.89.0 is a rare release that moves execution consistency, developer experience and the billing surface at once.

```diagram
title: Run-level pinning: a run's model is fixed at startup
desc: A run resolves and pins its model and route when it starts on Server A; switching the session model mid-run applies from the next run; Server B picking up later steps or a resume reads the pin back, so the run stays consistent
caption: Summarized from the release notes' runPins and model-switch description; pinned values must be JSON-serializable.
---
<svg viewBox="0 0 640 220">
  <path class="dg-line" d="M200 110H232" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M420 110H452" marker-end="url(#arrow)"/>

  <rect class="dg-box dg-box--accent" x="20" y="70" width="180" height="80" rx="6"/>
  <text class="dg-label" x="110" y="98" text-anchor="middle" dominant-baseline="central">Run start (Server A)</text>
  <text class="dg-sub" x="110" y="120" text-anchor="middle" dominant-baseline="central">Pin model + route</text>

  <rect class="dg-box" x="240" y="70" width="180" height="80" rx="6"/>
  <text class="dg-label" x="330" y="98" text-anchor="middle" dominant-baseline="central">Model switched mid-run</text>
  <text class="dg-sub" x="330" y="120" text-anchor="middle" dominant-baseline="central">Applies from next run</text>

  <rect class="dg-box" x="460" y="70" width="180" height="80" rx="6"/>
  <text class="dg-label" x="550" y="98" text-anchor="middle" dominant-baseline="central">Later steps (Server B)</text>
  <text class="dg-sub" x="550" y="120" text-anchor="middle" dominant-baseline="central">Reads the pin back</text>

  <text class="dg-small" x="320" y="188" text-anchor="middle" dominant-baseline="central">controller.runPins (values must be JSON-serializable)</text>
</svg>
```

## Important changes

- **Run-level pinning (execution consistency)**: values resolved while preparing a run are stored in `controller.runPins`; multi-server evented/durable executions read the same set back at later steps, session switches and resume/approval boundaries, so model route and thinking level never change mid-run. `session.modelId` is the model selected at run start for the whole run and on every server → evented agents in multi-replica deployments no longer switch models halfway through a conversation.
- **Mastra Gateway credits awareness**: new `MastraGateway.fetchCredits()` returns `{ outOfCredits, remainingUsd, byok, topUpUrl }` (`topUpUrl` is undefined when the key cannot be checked), on both client and server; the Playground UI ships shared `GatewayCreditsProvider`/`Notice` components → apps can warn users before a run fails and deep-link to the add-credits page instead of surfacing a raw failure.
- **Factory boards become phase-driven + outcome-based reviews**: boards no longer infer roles/flows; behavior is fully determined by phase definitions (kind/context/tools/outcomes/next phases), so custom boards need not match built-in Work phase keys; reviews end via declared outcomes (`factory_report_outcome`) with a new self-review exit tool → board behavior becomes portable and auditable.
- **Environment build logs: paged + tail-able APIs**: build-status reads support `logsOffset` paging (like E2B's `getBuildStatus`); without it, providers read only status and error, so polling stays cheap; failures can report `failedStep`; the Playground UI adds `EnvironmentBuildLog/History` → no more re-fetching whole logs to find where a sandbox build died.
- **Tool-approval card UI**: `AgentChatFeatures` in the Playground gains `toolApproval` configuration and a `ToolApprovalCard` component, letting hosts present approvals as a configurable card (custom labels, optional "Always allow") instead of inline approve/decline → chat products with approval flows get full control of the approval surface.
- **Channel reply `final` flag**: `reply_in_thread` gains an optional `final` flag; once the model's final reply posts, the run ends and the model is not called again, on every execution engine. → Fixes channel runs (e.g. Slack) posting the same greeting three to six times after answering.

## Breaking changes

- `@mastra/client-js`: `factory.boardCatalog()` no longer adds a `flow` object; the `BoardFlow` type is removed → read `board.phases` instead. Affects every client that consumed `flow` from the catalog.
- `@mastra/factory`: the `sourceClosed` board option is removed; boards declaring it fail to load → replace with intake routes.
- `@mastra/factory`: retired review tools removed (`factory_record_review_verdict`, `factory_review_source`) → reviews must use phase outcomes / `factory_report_outcome`.
- `@mastra/evals`: import `MastraEvalsReporter` from `@mastra/evals/vitest/reporter` (fixes Vitest 3/CJS).
- `@mastra/playground-ui`: `SessionHost.slots.gatewayCreditsAction` removed → use `GatewayCreditsProvider` + `AddGatewayCreditsAction`.
- `@mastra/platform`: `PlatformBrowser` does not support `AgentBrowser`'s new `args` option (passing it is a type error).

## Migration guide

### Upgrading from 1.88.0 to 1.89.0

```bash
# Step 1: Upgrade dependencies (Mastra is a monorepo; bump the packages together)
pnpm up @mastra/core@^1.89.0 @mastra/client-js@^1.65.0

# Step 2: If you call factory.boardCatalog(), read board.phases instead of flow
# Before
const { flow } = await client.factory.boardCatalog();
# After
const catalog = await client.factory.boardCatalog(); // use catalog[i].phases directly

# Step 3: @mastra/factory boards declaring sourceClosed must move to intake routes
# Step 4: playground-ui code using slots.gatewayCreditsAction must mount GatewayCreditsProvider
```

Ordinary business agents (no Factory boards, no custom playground slots) can upgrade directly; the main wins are multi-server consistency and the credits query.

## Observation vs. other frameworks

"Execution conditions of a run must not change mid-run" is an invariant every framework has been filling in lately: LangGraph via thread state and checkpoints, CrewAI via task-context passing. Mastra's approach this time is different — it pins the values a host resolved while preparing the run into explicit portable state, covering host-defined values like a fallback route. For teams deploying multiple replicas, this is the compensation you need once the sticky-session assumption is gone.

## What I learned today

I used to think multi-server agent consistency was mainly about message ordering or state sync. This release points at a more hidden layer: even a resolution result like "which model" can quietly change at a server boundary, with no error anywhere. Pinning a run's resolved values as explicit state is basic state-machine hygiene — agent frameworks just rarely treat it as a first-class concern.

## References

- [GitHub Release: Mastra December 9, 2026 (@mastra/core@1.89.0, including six breaking changes)](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.89.0)
- [Mastra: @mastra/core 1.89.0 CHANGELOG (fetchCredits and runPins details)](https://github.com/mastra-ai/mastra/blob/@mastra/core@1.89.0/packages/core/CHANGELOG.md)
- [Mastra: @mastra/client-js 1.65.0 CHANGELOG (boardCatalog breaking change)](https://github.com/mastra-ai/mastra/blob/@mastra/client-js@1.65.0/client-sdks/client-js/CHANGELOG.md)
