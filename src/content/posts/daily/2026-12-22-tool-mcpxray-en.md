---
title: "Tool of the Day | MCPXray — a local profiler that shows how much context each MCP server eats"
date: 2026-12-22
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: en
description: "MCPXray scans MCP configs for VS Code, Cursor, Claude Code and others, estimates the tokens each server and tool occupies, and flags plaintext secrets and duplicate tool names; 5 stars on day two, README read only, not run"
tldr: "MCPXray is a local MCP token profiler with a CLI and a VS Code extension. It estimates how much context each MCP server's tool schemas use and flags plaintext secrets and duplicate tool names. Install: npx @k1yr5/mcpxray. The project is one day old with 5 stars; this post is based on the README only and was not run."
series:
  name: "AI Tool of the Day"
  order: 110
---

> :globe: [中文版](/posts/daily/2026-12-22-tool-mcpxray)

## Tool info

| Item | Value |
|---|---|
| Name | MCPXray (VSForce/mcpxray) |
| Type | CLI + VS Code extension |
| GitHub | [VSForce/mcpxray](https://github.com/VSForce/mcpxray) |
| Stars | 5 (created 2026-12-21, day two) |
| Language | TypeScript (the README describes core, cli and vscode packages) |
| License | MIT (per the README badge; I could not confirm it through the GitHub API this run) |
| Install | `npx @k1yr5/mcpxray` |

## What problem it solves

Your coding agent has six or seven MCP servers attached, it feels slower and more forgetful, and you cannot tell which server is to blame. One cause: every enabled server puts its full tool definitions (name, description, input schema) into the prompt on every turn. The README says that with 6 to 10 servers, 15k to 50k tokens are gone before you type anything. That is the author's estimate; I did not verify it.

MCPXray finds the MCP configs of the clients on your machine, computes the tokens used by each server and each tool, and compares them against a 128k, 200k or 1M context window. It also looks for plaintext secrets in configs, tool names duplicated across servers, local paths pointing at missing files, and tool descriptions over 800 tokens.

Good for: trimming a pile of MCP servers, checking for leaked keys before sharing a config, or switching server sets per project.

## Quick start

### Install

```bash
# no install needed, run with npx
npx @k1yr5/mcpxray
```

### Basic usage

```bash
# default: read-only static scan, spawns no external process
npx @k1yr5/mcpxray

# connect to servers over JSON-RPC tools/list for exact schemas
npx @k1yr5/mcpxray --live

# write an SVG budget card with paths and secrets stripped
npx @k1yr5/mcpxray --live --svg mcp-budget.svg

# preview with sample data, no MCP config required
npx @k1yr5/mcpxray --demo
```

### Advanced usage

```bash
# pick the context window, a config file, and machine-readable output
npx @k1yr5/mcpxray --context 1m --config ./.mcp.json --json
```

The VS Code extension (`k1yr5.mcpxray`) adds a "Switchboard": toggle servers one by one or save named profiles (the README gives Minimal, Frontend and Database as examples). Every change first writes a `.mcpxray.bak` backup, and disabled entries move to fields such as `_disabled_mcpServers`, so nothing is lost.

## Comparison

The README has no comparison with other tools. The table below is my own framing, not a test:

| | MCPXray | mcp-doctor (covered 12-17) | counting tokens by hand |
|---|---|---|---|
| Main question | token cost and leaked secrets | config errors and handshake success | none |
| Per-tool token estimate | yes | no (per that post) | you do the math |
| Plaintext secret check | yes | see that post | by eye |
| Server toggles and profiles | yes (VS Code) | no | edit JSON |

They complement each other: mcp-doctor answers "does the config work", MCPXray answers "is it worth it once it works".

## Caveats

- **`--live` starts your MCP servers**: the default static scan spawns nothing, but `--live` and the VS Code Live X-Ray launch each server to get schemas, with a timeout (6000 ms by default). Do not run it on an untrusted config.
- **It edits your config files**: Switchboard writes to them directly. The README says a backup comes first, but save your own copy the first time.
- **One day old**: created 2026-12-21, no track record. Token counts are estimates and tokenizers differ by model; use them to compare sizes, not as a bill.
- **Not run for this post**: everything above comes from the README. I did not execute it or check how complete its secret detection is.

## Takeaway

I used to treat an MCP server as "one more capability once installed", not as a fixed cost paid on every turn. This tool spreads that cost into per-tool numbers, so "should this server stay" becomes something you can argue about instead of a feeling.

## References

- [GitHub: VSForce/mcpxray (README: features, quick start, CLI options, security model, license badge)](https://github.com/VSForce/mcpxray)
- [This site: Tool of the Day, mcp-doctor (2026-12-17)](/posts/daily/2026-12-17-tool-mcp-doctor)
