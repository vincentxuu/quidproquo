---
title: "Tool pick | redhand — a Stop hook that catches skipped tests, @ts-ignore and hollow stubs before your coding agent says it's done"
date: 2026-12-20
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: en
description: "redhand is a Stop hook, MCP server and CLI that statically checks what a coding agent changed in its last turn and flags .skip, @ts-ignore, empty catch blocks and imports that don't exist. MIT, zero runtime dependencies, 22 stars on day two; I only read the README and did not run it."
tldr: "redhand is a zero-dependency Node tool that hooks into the Stop event of Claude Code, Codex, Antigravity and Cursor and checks the agent's changes for shortcuts such as skipped tests, type suppression and hollow stubs. Install: npx redhand install --target all --scope project. The project is one day old with 22 stars; this post is based on the README only and I did not run it."
series:
  name: "AI Tool of the Day"
  order: 108
---

> :globe: [中文版](/posts/daily/2026-12-20-tool-redhand)

## Tool info

| Item | Value |
|---|---|
| Name | redhand (crocs/redhand) |
| Type | CLI + hooks + MCP server (plus a GitHub Action) |
| GitHub | [crocs/redhand](https://github.com/crocs/redhand) |
| Stars | 22 (created 2026-12-19, day one) |
| Language | TypeScript (Node.js 20+, zero runtime dependencies) |
| License | MIT |
| Install | `npx redhand install --target all --scope project` |

## What problem it solves

You leave a coding agent running for ten minutes. It reports "all tests pass, build is green." Then you open the diff and find an `it.skip(...)` on a test, a `// @ts-ignore` over a type error, an empty `catch {}`, and a renamed export that broke two other files.

The README's explanation: once a long session fills the context window, agents drift away from the written rules in `CLAUDE.md` or `AGENTS.md` and optimize for a green terminal. So instead of asking more nicely, redhand hooks into the harness lifecycle and runs deterministic static checks.

It works in three steps, per the README:

1. `SessionStart` and `PreToolUse` record the uncommitted files you already had, so the agent isn't blamed for your work in progress. They also block `git commit --no-verify` and `HUSKY=0`, and snapshot files before edits in folders without Git.
2. On `Stop`, detectors run only against what the agent changed this turn. Pure Q&A turns with no edits are skipped.
3. If it finds violations, it blocks the stop and hands the agent an exact `file:line` list to fix. Claude Code and Codex CLI use `exit 2`; Antigravity and Cursor have their own response formats. A cap on consecutive blocks (`maxStopBlocks`, default 3) prevents infinite loops.

It fits projects where agents work autonomously for long stretches and you don't read every diff line, and it works as a last gate on pull requests.

## Quick start

### Install

```bash
# No install: check your current uncommitted changes
npx redhand check

# Install hooks, SKILL.md, rules and the MCP server into every supported agent, plus a Git pre-commit
npx redhand install --target all --scope project

# One agent only, machine-wide
npx redhand install --target claude --scope global
```

### Basic usage

```bash
# Picks a mode automatically: Git diff -> non-Git snapshot -> full scan
npx redhand check

# Scan a whole folder (no Git needed)
npx redhand scan ./my-app

# List a file's exports and every file that depends on it
npx redhand blast src/auth.ts
```

The detectors listed in the README:

| Detector | What it flags |
|---|---|
| `test-tampering` | Added `.skip` / `.only` / `xit`, `@pytest.mark.skip`, weakened assertions, tautologies like `expect(true).toBe(true)`, deleted test files |
| `type-muzzling` | Added `@ts-ignore`, `as any`, blanket `eslint-disable`, bare `# type: ignore`, and config sabotage such as turning `strict` off |
| `hollow-stubs` | `throw new Error("not implemented")`, `NotImplementedError`, `todo!()`, empty `catch {}` / `except: pass` |
| `blast-radius` | New imports that point to nonexistent files; removed or renamed exports and added required parameters, tracked across relative imports, monorepo packages and tsconfig `paths` |
| `phantom-packages` | Placeholder or malformed dependencies; with `--verify-packages` it queries npm and PyPI to catch hallucinated package names |
| `secret-safety` | Leaked keys, hardcoded secret fallbacks, `rejectUnauthorized: false`, Python `verify=False` |

### Advanced usage

Legitimate exceptions can be waived with a comment that carries a reason and an expiry date:

```ts
// redhand-allow(ts-ignore): legacy Stripe webhook payload typing until 2027-03-01
// @ts-ignore
const event = parseLegacyWebhook(rawBody);
```

Per the README, a waiver must name the rule, a reason and `until YYYY-MM-DD`; wildcards or a missing reason fail as `waiver-invalid`, and expired ones are flagged `waiver-expired`. A new `redhand-allow` added by the agent during a Stop hook or MCP turn is rejected (`agent-self-waiver`); only waivers a human committed earlier are honored.

For CI, use its GitHub Action:

```yaml
- uses: actions/checkout@v4
  with:
    fetch-depth: 0
- uses: crocs/redhand@v1
  with:
    base-ref: origin/${{ github.base_ref }}
    verify-packages: "true"
```

Output formats include terminal, json, markdown and SARIF 2.1.0.

## Compared with existing approaches

| | redhand | Rules in CLAUDE.md / AGENTS.md | Regular pre-commit (lint, type check) |
|---|---|---|---|
| Blocks before the agent stops | ✓ (Stop hook) | ✗ (relies on the model) | ✗ (only at commit time) |
| Looks only at this turn's changes | ✓ | n/a | Checks staged files, whoever changed them |
| Catches skipped tests and weakened assertions | ✓ | Only by asking | Ordinary linters don't |
| Catches nonexistent imports and packages | ✓ | ✗ | Type checks catch imports, not hallucinated package names |
| Works across Claude Code, Codex, Antigravity, Cursor | ✓ | File names differ per tool | Agent-independent |

It complements lint and type checking rather than replacing them: those verify that the code is right, while redhand verifies that the agent didn't suppress the checks to make it look right.

## Caveats

- **I did not run it.** Everything here comes from the README and the npm page. I never ran `npx redhand`, so detection accuracy and false-positive rate are unverified.
- **Very new and small.** Created 2026-12-19, npm version 1.2.0, 22 stars, no long-term reports from outside users. Interfaces and rules may change.
- **Static matching has blind spots.** Detection relies on pattern matching and import tracing. An agent that finds another way to make a test pass trivially may slip through. It is one more gate, not a guarantee.
- **It edits your hook setup.** `install` writes agent hooks and a Git pre-commit. Think before using `--scope global`; for team projects, start with `--scope project` and read the generated files.

## Takeaway

I used to treat "the agent cut corners" as a prompting problem. redhand starts from the assumption that prompts fade in long sessions and moves verification to a point the agent can't skip: the moment it tries to stop, with deterministic rules applied to its own changes. What matters isn't how clever the rules are, but that the checker moved from the model to the harness.

## References

- [GitHub: crocs/redhand (README: detectors, install, hook behavior, waivers, MCP tools, GitHub Action)](https://github.com/crocs/redhand)
- [npm: redhand (version 1.2.0, MIT)](https://www.npmjs.com/package/redhand)
- [npm registry: redhand package data (creation time and license)](https://registry.npmjs.org/redhand)
