---
title: "Framework Update: Mastra @mastra/core v1.87.0"
date: 2026-12-04
category: daily
type: digest
tags: [ai-agent, framework, daily, mastra]
lang: en
description: "Mastra @mastra/core v1.87.0 adds multi-tenant scheduling and turns Knowledge importer writes from one SQL call per page into batched calls, dropping a 20-page flush from nearly a thousand statements to under 60"
tldr: "Three things stand out in Mastra @mastra/core v1.87.0: (1) Tenant-aware Schedules let a schedule's tick be driven from outside the process and scope storage per tenant; (2) Knowledge importer writes move to batch APIs, cutting a 20-page PostgreSQL flush from around 950 statements to under 60; (3) signals for evented agents now persist in the Memory store, so a run in another process can still receive them. The four breaking changes are all narrow in scope (a promise return, a field rename, playground UI props)."
series:
  name: "AI Framework Changelog"
  order: 79
---

> :globe: [中文版](/posts/daily/2026-12-04-framework-mastra-core-v1.87.0)

## Release Info

| Item | Value |
|---|---|
| Framework | Mastra (`@mastra/core`) |
| Version | @mastra/core@1.87.0 |
| Previous version | [@mastra/core@1.86.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.86.0) |
| Release date | 2026-12-03 |
| Release Notes | [Release December 2, 2026](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.87.0) |
| GitHub | [mastra-ai/mastra](https://github.com/mastra-ai/mastra) |
| Stars | 30.0k |

## Why this release matters

This release fills in two pieces of infrastructure that only show up once "single-tenant works fine" stops being good enough. Scheduling used to assume one process drives its own ticks and reads/writes its own storage; v1.87.0 lets a tick be triggered from outside the process (`runScheduleTick`), and storage operations can now be scoped to one tenant with `SchedulesStorage.forTenant(tenantId)` (Postgres, LibSQL and in-memory all support it). That's not a new feature so much as moving "scheduling" from a single-user assumption to something that fits inside a multi-tenant host. The other piece is performance: Knowledge importer writes used to hit SQL once per page; v1.87.0 lets adapters optionally implement batch APIs (`getPageChains`, `getPagesByPaths`, `applyPageWrites`, `importers.writeNodes`), and on PostgreSQL a 20-page flush drops from around 950 statements to under 60, with identical results. A gap that size tells you the old implementation wasn't slow because of an algorithm — it was slow because the interface itself said "one SQL call per page." Swap the interface and the performance jumps a whole order of magnitude. The third piece is reliability: signals for evented agents (steer/interrupt and the like) used to simply disappear if they were sent while the relevant step was running in a different process. v1.87.0 persists these signals in the Memory store (Postgres, LibSQL, in-memory); as long as the processes share the same storage, the signal waits there until that run's next model call picks it up. Taken together, all three are the kind of multi-process, multi-tenant problems that only surface after a framework already runs well on a single machine — not new agent capabilities.

```diagram
title: Mastra v1.87.0: SQL statement count for a Knowledge importer flush
desc: For the same 20-page importer flush, moving from per-page reads/writes to batch APIs drops the PostgreSQL statement count from around 950 to under 60.
caption: Figures are from the release notes' PostgreSQL 20-page flush example; actual numbers vary by inter-page link count and storage backend.
---
<svg viewBox="0 0 640 280">
  <text class="dg-sub" x="320" y="24" text-anchor="middle" dominant-baseline="central">PostgreSQL, SQL statements for a 20-page flush</text>
  <line class="dg-rule" x1="40" y1="240" x2="600" y2="240"/>

  <rect class="dg-box" x="80" y="80" width="180" height="160" rx="4"/>
  <text class="dg-big" x="170" y="60" text-anchor="middle" dominant-baseline="central">~950</text>
  <text class="dg-sub" x="170" y="262" text-anchor="middle" dominant-baseline="central">Before 1.86.0: one SQL call per page</text>

  <rect class="dg-box dg-box--accent" x="380" y="224" width="180" height="16" rx="4"/>
  <text class="dg-big dg-text--accent" x="470" y="204" text-anchor="middle" dominant-baseline="central">&lt;60</text>
  <text class="dg-sub" x="470" y="262" text-anchor="middle" dominant-baseline="central">1.87.0: batched read/lock/save</text>
</svg>
```

## Key changes

- **Tenant-aware Schedules + external tick runner**: `runScheduleTick` can drive a schedule's tick from outside the process, and `SchedulesStorage.forTenant(tenantId)` scopes storage operations to a single tenant (Postgres, LibSQL and in-memory all supported) → a host serving many tenants from one database no longer needs a separate process per tenant just for scheduling
- **Batched Knowledge reads/writes + importer batching (a major performance win)**: Knowledge adapters can optionally implement `getPageChains`, `getPagesByPaths`, `applyPageWrites` and `importers.writeNodes`, letting importer flushes read, lock and save in batches → on PostgreSQL a 20-page flush drops from roughly 950 statements to under 60, with results identical to writing page by page
- **Cross-process signals for evented agents**: pending and queued signals (steer/interrupt) now persist in the Memory store (Postgres, LibSQL, in-memory) under reserved queue thread IDs → a signal sent while a step is running in another process no longer vanishes; it's picked up the next time that run calls the model
- **"Reply mode" tooling for channels + thread linking**: channel adapters gain `replyMode: 'tool'` (reply through a `reply_in_thread` tool, with optional streaming and reminders) and `threadLink` (attach a web UI link to the first reply without storing it in memory), plus `createChannelAttachFileTool()` for uploading sandbox files into the thread → a Slack-style agent no longer needs separate reply and attachment logic per channel
- **TimeSignalProvider: the current time in context, no tool call needed**: `TimeSignalProvider` injects a `<current-time>` snapshot into context on every step (no timers or idle wakes), and can also reflect each user's own time zone via `attributes.timeZone` on messages → an agent that needs to know "what time is it" no longer needs a dedicated time tool

## Breaking Changes

Four, all narrow in scope:

- `Agent.cancelQueuedMessages()` now returns a promise instead of running synchronously
  - Affected: call sites that don't `await` this method
- `@mastra/connect`: `ConnectEvent.integrationId` is renamed to `provider` (related types renamed too); `ConnectEvents` now drops unverified events unless `includeUnverified` is set, and typed providers drop unknown event types unless they're listed in `events`
  - Affected: `@mastra/connect` integrations that read the `integrationId` field directly, or rely on unverified or unlisted event types passing through
- `createSkill()` now validates `references`/`scripts`/`assets` keys strictly, throwing on invalid or unsafe paths and overlapping folder keys
  - Affected: code that defined a skill with an invalid path or overlapping keys (this now fails at construction instead of silently being ignored)
- `@mastra/playground-ui`'s `TracesExplorer.Panel` now requires a `spans` prop
  - Affected: projects that customized the playground trace panel directly without passing `TracesExplorer.Spans` or a custom view

## Migration Guide

### Upgrading from 1.86.x to 1.87.0

```bash
npm install @mastra/core@1.87.0
```

```ts
// Old: cancelQueuedMessages used as a synchronous call
agent.cancelQueuedMessages();

// New: it needs to be awaited
await agent.cancelQueuedMessages();
```

```ts
// Old: @mastra/connect read integrationId
if (event.integrationId === 'slack') { /* ... */ }

// New: the field is renamed to provider
if (event.provider === 'slack') { /* ... */ }
```

```tsx
// Old: TracesExplorer.Panel without spans
<TracesExplorer.Panel trace={trace} />

// New: explicitly supply the standard span view, or your own
<TracesExplorer.Panel trace={trace} spans={<TracesExplorer.Spans />} />
```

Tenant-aware Schedules, the Knowledge batch APIs, channel reply mode and TimeSignalProvider are all purely additive and don't affect existing code unless you opt in; only projects that call `cancelQueuedMessages()` without `await`, read `@mastra/connect` event fields, customized `createSkill()` paths, or customized the playground trace panel need to change anything.

## Compared to other frameworks

The same week, [Agno v3.3.0](/posts/daily/2026-12-03-framework-agno-v3.3.0-en) renamed Company Product to Goal and tightened the implicit authorization that type-wide scopes used to grant to built-in components, while Mastra here uses `forTenant(tenantId)` to scope scheduling to a tenant — both frameworks, without coordinating, are filling in infrastructure for "one deployment serving multiple tenants or customers," just from different angles: Agno at the authorization boundary, Mastra at storage and scheduling isolation. Mastra also extends crash/cross-process reliability from agent conversations to signal delivery here, continuing the same line it started last month (1.86.0) when it applied durable execution to dataset experiments — "state surviving across processes and tenants" is turning into a shared problem several frameworks are filling in at the same time.

## Today's takeaway

I used to think a batch-write performance problem like this one in the Knowledge importer was something for the database or ORM layer to solve, not something the framework's own design had much to do with. Seeing "a 20-page flush drops from 950 SQL statements to under 60" made something click: the gap wasn't caused by one slow query — it came from the interface itself assuming "one SQL call per page." The interface design was the ceiling on performance, no matter how well-tuned the underlying database was; the call count itself was the bottleneck. Making the batch API something an adapter can optionally implement, rather than rewriting the entire storage layer, is what actually produced this order-of-magnitude jump.

## References

- [Mastra @mastra/core@1.87.0 Release Notes](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.87.0)
- [mastra-ai/mastra on GitHub](https://github.com/mastra-ai/mastra)
- [@mastra/core CHANGELOG.md](https://github.com/mastra-ai/mastra/blob/@mastra/core@1.87.0/packages/core/CHANGELOG.md)
- [PR #31911: Tenant-aware Schedules (LibSQL/Postgres tenant views)](https://github.com/mastra-ai/mastra/pull/31911)
- [PR #31852: batched Knowledge reads/writes + importer batching](https://github.com/mastra-ai/mastra/pull/31852)
- [PR #31481: persisting cross-process signals for evented agents](https://github.com/mastra-ai/mastra/pull/31481)
- [PR #31573: channel reply mode + thread link](https://github.com/mastra-ai/mastra/pull/31573)
- [PR #31302: TimeSignalProvider](https://github.com/mastra-ai/mastra/pull/31302)
- [PR #31915: TracesExplorer.Panel's spans prop breaking change](https://github.com/mastra-ai/mastra/pull/31915)
- [Framework Update: Agno v3.3.0 (shipped the same week, also filling in multi-tenant infrastructure)](/posts/daily/2026-12-03-framework-agno-v3.3.0-en)
- [Framework Update: Mastra @mastra/core v1.86.0](/posts/daily/2026-11-26-framework-mastra-core-v1.86.0-en)
