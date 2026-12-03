---
title: "Framework Update: Agno v3.3.0"
date: 2026-12-03
category: daily
type: digest
tags: [ai-agent, framework, daily, agno]
lang: en
description: "Agno v3.3.0 renames Company Product to Goal across the board and closes a gap where type-wide token scopes implicitly covered built-in components like Super Agent — both require a database migration before upgrading"
tldr: "Agno v3.3.0 has two breaking changes: (1) Company Product is renamed Goal everywhere — REST endpoints and fields change, and old fields now return 422; (2) Authorization is tightened so type-wide scopes no longer implicitly cover Super Agent, Platform Builder, or Mini Agent. Both require running MigrationManager(db).up() before upgrading."
series:
  name: "AI Framework Changelog"
  order: 78
---

> :globe: [中文版](/posts/daily/2026-12-03-framework-agno-v3.3.0)

## Release Info

| Item | Value |
|---|---|
| Framework | Agno |
| Version | v3.3.0 |
| Previous version | v3.2.1 |
| Release date | 2026-12-02 |
| Release Notes | [v3.3.0](https://github.com/agno-agi/agno/releases/tag/v3.3.0) |
| GitHub | [agno-agi/agno](https://github.com/agno-agi/agno) |
| Stars | 43.4k |

## Why this release matters

Agno's GitHub description now reads "The self-managing agent platform" — and that's not just marketing copy. v3.3.0 tackles exactly the authorization problem that comes with being a platform, not a new agent capability. As earlier releases piled Company, Task, and Super Agent features onto the framework, the authorization model carried an implicit assumption: a type-wide token scope (like `agents:run`) would automatically cover the framework's own high-privilege built-in components (Super Agent, Platform Builder, Mini Agent). This release removes that implicit grant and requires explicit authorization instead. At the same time, "Company Product" is renamed to "Goal" wholesale — REST endpoints, fields, and tool names all change with it. Projects that only write a single agent and never touch Company/AgentOS are essentially unaffected; but any team running Agno as a multi-tenant platform needs to run a database migration before upgrading, and the old "one scope covers everything" assumption simply stops holding.

```diagram
title: Agno Authorization: does a type-wide scope cover built-in components?
desc: A call carrying the agents:run scope hits Super Agent; v3.2's type-wide scope implicitly allowed it, v3.3 now requires explicit component authorization.
caption: Simplified from the v3.3.0 release notes' Authorization changes; user-created agents/teams are unaffected — this only touches built-in components like Super Agent, Platform Builder, and Mini Agent.
---
<svg viewBox="0 0 640 284">
  <line class="dg-rule" x1="130" y1="72" x2="130" y2="268"/>
  <line class="dg-rule" x1="510" y1="72" x2="510" y2="268"/>

  <path class="dg-line" d="M134 120H506" marker-end="url(#arrow)"/>
  <text class="dg-edge" x="320" y="108" text-anchor="middle" dominant-baseline="central">Call Super Agent (with agents:run scope)</text>

  <rect class="dg-zone" x="40" y="148" width="486" height="108" rx="6"/>
  <text class="dg-tag" x="48" y="164" dominant-baseline="central">ALT</text>

  <path class="dg-line dg-line--warn dg-line--dashed" d="M510 196H134" marker-end="url(#arrow-warn)"/>
  <text class="dg-edge dg-text--warn" x="320" y="184" text-anchor="middle" dominant-baseline="central">v3.2: scope implicitly covers, allowed</text>

  <line class="dg-rule" x1="40" y1="216" x2="526" y2="216"/>

  <path class="dg-line dg-line--accent dg-line--dashed" d="M510 240H134" marker-end="url(#arrow-accent)"/>
  <text class="dg-edge" x="320" y="228" text-anchor="middle" dominant-baseline="central">v3.3: scope no longer covers, 403</text>

  <rect class="dg-box" x="58" y="24" width="144" height="48" rx="6"/>
  <text class="dg-label" x="130" y="48" text-anchor="middle" dominant-baseline="central">Client</text>
  <rect class="dg-box" x="438" y="24" width="144" height="48" rx="6"/>
  <text class="dg-label" x="510" y="48" text-anchor="middle" dominant-baseline="central">Agno AgentOS</text>
</svg>
```

## Key changes

- **Authorization semantics tightened**: token scopes now count alongside the role store; type-wide scopes (`agents:run`, `teams:run`, `teams:*:run`) no longer cover Super Agent, Platform Builder, or Mini Agent → grant these components' explicit scopes, or use `PLATFORM`/`agent_os:admin`, or calls get rejected
- **Company Product renamed to Goal, everywhere**: `/company/products` becomes `/company/goals`, fields become `goal_id`/`objective`, and tools, storage, permissions, and filesystem paths all switch to Goal terminology → old REST fields return 422, and existing data needs a migration
- **Tasks no longer auto-attach all knowledge**: Task executors no longer automatically receive every Company wiki or Goal page → required pages, Tasks, files, or evidence must be attached explicitly, or included in the Task brief
- **A required database migration**: run `MigrationManager(db).up()` before upgrading, or Company routes and files return `migration_required_error`; existing compaction records also need a new `owner_id` column before they can be read or written

## Breaking Changes

- `/company/products` → `/company/goals`:
  - Impact: any code calling the Company Product REST endpoints, or using Product tool names to access data. Python/config aliases like `Product`, `products=`, and `products:*` still work, but the REST layer has already been renamed
- Authorization now defaults to `trust_token_scopes=True`:
  - Impact: deployments relying on a single type-wide scope like `agents:run` to reach Super Agent, Platform Builder, or Mini Agent — grant their explicit component scopes, or use `PLATFORM`/`agent_os:admin`
- Tasks no longer automatically receive all Company knowledge:
  - Impact: existing Task prompts or flows that assumed "the executor automatically sees every wiki/Goal page" now receive less context unless it's explicitly attached
- `DalleTools` deprecated in favor of `OpenAITools`:
  - Impact: code still calling `dall-e-2`, `dall-e-3`, or `gpt-image-1` is rejected, and DALL·E-only image size parameters are removed

## Migration Guide

### Upgrading from v3.2.1 to v3.3.0

```bash
pip install --upgrade agno==3.3.0
```

Run the database migration before anything else. PostgreSQL migrations are transactional; SQLite rebuilds the Project/Task tables (any custom triggers or views on those tables may need to be recreated):

```python
from agno.db.postgres import PostgresDb  # swap for your actual db backend
from agno.migrations import MigrationManager

db = PostgresDb(db_url="postgresql://...")
MigrationManager(db).up()
```

```python
# Old (v3.2.x): Company Product REST
# GET  /company/products
# POST /company/products {"name": "...", "description": "..."}

# New (v3.3.0): renamed to Goal
# GET  /company/goals
# POST /company/goals {"goal_id": "...", "objective": "..."}
```

```python
# Old: a single type-wide scope was enough to run Super Agent
# Authorization(roles=[Role(name="ops", scopes=["agents:run"])])

# New: built-in components like Super Agent need explicit authorization
from agno.os.auth import Authorization, Role

auth = Authorization(
    roles=[Role(name="ops", scopes=["agents:run", "agent_os:admin"])],
)
```

## Comparison with other frameworks

Last month's AG2 fix closed a gap where a terminal-access capability was declared off but the handler never actually checked it — authorization that was too loose. Agno is fixing the opposite problem: its authorization was too broad, letting a type-wide scope quietly cover high-privilege built-in components. Taken together, both point to the same lesson: once a multi-agent framework starts carrying platform features (Company, Task, Super Agent, terminal or ACP access), the authorization boundary can't just be a check bolted on from outside — it has to be designed alongside the Company/Task/built-in-component namespace itself. That's not a problem frameworks still positioned as single-agent execution engines, like LangGraph or Mastra, need to face yet.

## Today's takeaway

I used to think the risk of a type-wide scope (like `agents:run`) was only "granting too much access to ordinary agents." Looking at this change, there's a more subtle layer: if a framework's own high-privilege built-in components (Super Agent, Platform Builder) are implicitly covered by the same scope, a developer could unknowingly upgrade a scope meant for "run any user-created agent" into one that also means "run platform-admin-level components." Separating those two layers signals that the framework's authors recognized built-in privileged components need their own authorization namespace, distinct from agents ordinary users create.

## References

- [Agno v3.3.0 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.0)
- [agno-agi/agno GitHub](https://github.com/agno-agi/agno)
- [Full Changelog: v3.2.1...v3.3.0](https://github.com/agno-agi/agno/compare/v3.2.1...v3.3.0)
- [Framework Update: Agno v3.2.1 (Session Compactions API, Company Files API)](/posts/daily/2026-11-18-framework-agno-v3.2.1-en)
