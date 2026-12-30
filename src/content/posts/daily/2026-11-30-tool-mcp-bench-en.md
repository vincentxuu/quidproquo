---
title: "Tool Pick｜mcp-bench — a CI-ready scorecard for MCP servers that catches tool poisoning and token bloat"
date: 2026-11-30
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: en
description: "mcp-bench is a zero-LLM-key CLI that spawns any MCP server over stdio and checks its tool descriptions for prompt injection, token-budget overruns, and schema bugs, producing a 0-100 A-F scorecard you can wire into CI"
tldr: "mcp-bench is a CLI that spawns any MCP server over stdio and runs 13 rule checks (tool poisoning, token bloat, schema bugs), producing a 0-100 scorecard. Install: git clone, then npm install && npm run build. It fixes the problem that installing a new MCP server has no automated way to check whether it's clean before you trust it."
series:
  name: "AI Tool of the Day"
  order: 94
---

> :globe: [中文版](/posts/daily/2026-11-30-tool-mcp-bench)

## Tool Info

| Field | Value |
|---|---|
| Name | mcp-bench |
| Type | CLI (conformance / security / token-usage benchmark runner for MCP servers) |
| GitHub | [Adjureee/mcp-bench](https://github.com/Adjureee/mcp-bench) |
| Stars | 28 (checked 2026-11-29; published the day before, 0 forks) |
| Language | TypeScript |
| License | MIT |
| Install | `git clone`, then `npm install && npm run build` (the same-named npm package is an unrelated project — see "Things to Watch") |

## What Problem It Solves

Every MCP server you connect injects its tool definitions into every single turn, and it runs with your own permissions — yet most MCP servers ship with no automated check for whether a tool description hides a poisoning string, how many tokens its schema is quietly burning, or whether it leaks a stack trace or local file path the moment it receives malformed input. Yesterday's pick, [mcp-sentinel](/posts/daily/2026-11-29-tool-mcp-sentinel-en), solves the "after you've already connected it" half of this — a firewall that sits in front of a server you're already running. Nobody tells you whether the server itself is clean before you wire it in.

mcp-bench turns that check into one command. It spawns the MCP server you want to test over stdio, with zero LLM API keys required: first a round of `initialize`/`tools/list` to check every tool's name, description, and schema for poisoning strings (`<IMPORTANT>` tags, "ignore previous instructions", zero-width Unicode steganography) or obvious structural bugs; then, with `--fuzz`, it deliberately omits required arguments on every tool to see whether the server returns a well-behaved validation error or leaks a local username path or stack trace instead. In parallel, it converts every tool description into an estimated token count and docks points once it crosses budget. Running all 13 rules (2 security, 4 schema, 2 token, 3 conformance, 1 startup-latency) takes the score down from 100 and produces a 0-100, A-F scorecard — typically finished in under a second locally.

```diagram
title: mcp-bench probes a target MCP server over one stdio handshake to produce a score
desc: The CLI spawns the target MCP server, sends both normal calls and deliberately malformed ones, then scores the responses against its rule table into a 0-100, A-F scorecard.
caption: Simplified from the official README's rule table and sample output; the full rule set has 13 entries — this diagram only shows the initialize/tools-list/fuzz round trips and the final scoring step.
step: mcp-bench CLI spawns the target MCP server and sends initialize
step: The server responds with capabilities, completing the handshake
step: The CLI sends tools/list
step: The server responds with tool definitions and schemas
step: The CLI sends a --fuzz call omitting a required argument
step: The server responds with an error, possibly leaking a stack trace or path
step: The CLI scores the run against its rule table and produces a 0-100, A-F scorecard
---
<svg viewBox="0 0 640 472">
  <line class="dg-rule" x1="160" y1="72" x2="160" y2="456"/>
  <line class="dg-rule" x1="480" y1="72" x2="480" y2="456"/>

  <g data-step="1">
    <path class="dg-line" d="M160 120H476" marker-end="url(#arrow)"/>
    <text class="dg-edge dg-mono" x="320" y="108" text-anchor="middle" dominant-baseline="central">initialize</text>
  </g>
  <g data-step="2">
    <path class="dg-line dg-line--dashed" d="M476 168H164" marker-end="url(#arrow)"/>
    <text class="dg-edge dg-mono" x="320" y="156" text-anchor="middle" dominant-baseline="central">capabilities</text>
  </g>
  <g data-step="3">
    <path class="dg-line" d="M160 216H476" marker-end="url(#arrow)"/>
    <text class="dg-edge dg-mono" x="320" y="204" text-anchor="middle" dominant-baseline="central">tools/list</text>
  </g>
  <g data-step="4">
    <path class="dg-line dg-line--dashed" d="M476 264H164" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="320" y="252" text-anchor="middle" dominant-baseline="central">tool schemas</text>
  </g>
  <g data-step="5">
    <path class="dg-line" d="M160 312H476" marker-end="url(#arrow)"/>
    <text class="dg-edge dg-mono" x="320" y="300" text-anchor="middle" dominant-baseline="central">--fuzz call</text>
  </g>
  <g data-step="6">
    <path class="dg-line dg-line--dashed" d="M476 360H164" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="320" y="348" text-anchor="middle" dominant-baseline="central">error / possible leak</text>
  </g>
  <g data-step="7">
    <path class="dg-line dg-line--accent" d="M164 408H192Q200 408 200 416V424Q200 432 192 432H168" marker-end="url(#arrow-accent)"/>
    <text class="dg-edge dg-text--accent" x="212" y="420" dominant-baseline="central">score → A–F</text>
  </g>

  <rect class="dg-box" x="476" y="108" width="8" height="264" rx="2" data-step="1 2 3 4 5 6"/>

  <rect class="dg-box dg-box--accent" x="96" y="24" width="128" height="48" rx="6"/>
  <text class="dg-label" x="160" y="48" text-anchor="middle" dominant-baseline="central">mcp-bench CLI</text>
  <rect class="dg-box" x="392" y="24" width="176" height="48" rx="6"/>
  <text class="dg-label" x="480" y="48" text-anchor="middle" dominant-baseline="central">Target MCP Server</text>
</svg>
```

It's a fit for gating your own MCP server in CI (`--fail-on high` turns the PR red directly), or for running a once-over on an unvetted community MCP server before you decide whether it's safe to wire into Claude Desktop or Cursor.

## Getting Started

### Install

```bash
git clone https://github.com/Adjureee/mcp-bench.git
cd mcp-bench
npm install
npm run build
```

### Basic usage

```bash
# Test your own Node/TypeScript MCP server
node ./dist/cli/index.js -- node /path/to/server/dist/index.js

# Test a Python (FastMCP) server or a compiled Go/Rust binary, with --fuzz for error-handling checks
node ./dist/cli/index.js --fuzz -- python /path/to/server.py

# Test an MCP server published to npm (npx launches the SERVER, not mcp-bench itself)
node ./dist/cli/index.js --json -- npx -y @modelcontextprotocol/server-everything
```

### Advanced usage (optional)

The programmatic API needs mcp-bench installed as a dependency first — `npm install github:Adjureee/mcp-bench` (not `npm install mcp-bench`; see "Things to Watch" for why) — before this import resolves:

```ts
import { benchmarkStdioServer, formatBenchReport } from 'mcp-bench';

const report = await benchmarkStdioServer('node', ['./dist/index.js'], {
  fuzz: true,
  maxTotalTokens: 1500,
  timeoutMs: 10000,
});

console.log(formatBenchReport(report));
if (report.summary.counts.critical > 0 || report.summary.counts.high > 0) {
  process.exit(1);
}
```

Wiring it into GitHub Actions as a quality gate means building it first, then calling the CLI:

```yaml
- name: Build mcp-bench
  run: |
    git clone --depth 1 https://github.com/Adjureee/mcp-bench.git mcp-bench
    cd mcp-bench && npm install && npm run build
- name: Benchmark MCP server
  run: |
    node mcp-bench/dist/cli/index.js --fuzz --fail-on high --max-total-tokens 2000 -- node ./dist/index.js
```

## How It Compares

| | mcp-bench | MCP Inspector (official) | mcp-scan (Invariant Labs) |
|---|---|---|---|
| Target | CI quality gate for one MCP server | Interactive debugging of one server | Scans every server **already installed** in a client (Cursor, Claude Desktop, etc.) |
| Output | 0-100 score + A-F grade; `--fail-on` maps straight to an exit code | No score — manual inspection in a web/CLI/TUI client | Lists findings (tool poisoning, rug pulls, cross-origin escalation), not a continuous score |
| Checks token usage | ✓ (per-tool and total budgets) | ✗ | ✗ |
| Needs an LLM API key | ✗ | ✗ | ✗ (rule-based and static matching, not LLM judgment) |
| Continuous monitoring | ✗ (one run, then it exits) | ✗ | ✓ (`mcp-scan proxy` can run persistently) |
| Install | Node ≥ 20, `git clone` | `npx @modelcontextprotocol/inspector` | `uvx mcp-scan@latest` (Python/uv) |

## Things to Watch

- **npm already has an unrelated package with the same name**: `mcp-bench` on the npm registry (published by karankraina, currently 0.0.3, ISC license) is a different tool — a local web UI for connecting to and debugging an MCP server — with nothing to do with this benchmark CLI. The GitHub README's own CI example runs `npx mcp-bench`, which will actually pull that unrelated package; copying it as-is installs the wrong thing. The only reliable paths right now are `git clone` plus `node ./dist/cli/index.js`, or `npm install github:Adjureee/mcp-bench` to pull it straight from GitHub as a dependency.
- **This is a brand-new, single-maintainer project** published 2026-11-28 — 28 stars, 0 forks, no external review yet. The 13 rules only cover common poisoning strings and obvious schema problems; the `--fuzz` stack-trace detector only recognizes a handful of common Node/Python/Go/Rust error formats. This isn't a comprehensive MCP security audit.
- **The score only reflects the tool-definition and handshake layer** — it never actually calls your business logic to check permission scoping or data-access boundaries. An A grade means the server didn't trip any of these 13 known issues, not that the server is safe in your specific environment.

## Today's Takeaway

What the MCP ecosystem is filling in right now isn't just "how do we block it after we've connected it" — it's also "how do we check it before we connect it." Yesterday's mcp-sentinel is the firewall for after you've wired a server in; mcp-bench is the checkup for before you do. One covers whether the server itself has a problem, the other covers whether running it can be abused — and neither closes the gap on its own.

## References

- [Adjureee/mcp-bench — GitHub](https://github.com/Adjureee/mcp-bench)
- [mcp-bench README (rule table, CLI reference, programmatic API)](https://raw.githubusercontent.com/Adjureee/mcp-bench/main/README.md)
- [The unrelated same-named mcp-bench package on npm](https://www.npmjs.com/package/mcp-bench)
- [Model Context Protocol Inspector — GitHub](https://github.com/modelcontextprotocol/inspector)
- [Invariant Labs — Introducing MCP-Scan](https://invariantlabs.ai/blog/introducing-mcp-scan)
