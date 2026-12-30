---
title: "Tool of the Day: mcp-check — turn an MCP server's contract, schemas and token budget into a CI gate"
date: 2026-12-31
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: en
description: "mcp-check is a zero-dependency Go CLI that checks an MCP server's handshake, schemas, metadata and token budget, with optional safe fuzzing and SARIF/JUnit output for CI. The project has 1 star; I only read the README and did not run it."
tldr: "mcp-check is a Go CLI that runs contract tests, schema validation, stdout-pollution detection and token-budget audits on MCP servers, with SARIF or JUnit output for CI. Install: go install github.com/ivaldesb/mcp-check/cmd/mcp-check@latest. It has 1 star and is at v0.6.2; I only read the README and did not run it."
series:
  name: "AI Tool of the Day"
  order: 113
---

> :globe: [中文版](/posts/daily/2026-12-31-tool-mcp-check)

## Tool info

| Item | Value |
|---|---|
| Name | mcp-check (ivaldesb/mcp-check) |
| Type | CLI (plus a GitHub Action) |
| GitHub | [ivaldesb/mcp-check](https://github.com/ivaldesb/mcp-check) |
| Stars | 1 (as read on 2026-12-31; the repo was created 2026-12-30) |
| Language | Go |
| License | MIT (per the README and GitHub page) |
| Install | `go install github.com/ivaldesb/mcp-check/cmd/mcp-check@latest` |

## What problem it solves

You wrote an MCP server and it works fine in your own Claude Code. Then you ship it and it breaks for others: a stray debug line on stdout corrupts JSON-RPC; one tool's `inputSchema` lacks `items` and another client errors out; tool descriptions are so long that loading the tool list eats a big slice of context. These are hard to reproduce by hand, and nobody blocks them in CI.

mcp-check launches the MCP server as a black box (stdio or Streamable HTTP) and runs three stages: handshake and transport checks, schema/metadata/token checks, and optional safe fuzzing. Every finding has a rule ID and a severity, and the exit code tells CI whether to pass. The README calls it a deterministic CI gate: no LLM involved, same input gives the same result.

Good fit: people maintaining their own MCP server who want to block malformed output on pull requests, or who want a number for how many tokens the server's tool definitions cost. It tests servers; it does not help an Agent choose one.

## Quick start

### Install

```bash
# Go toolchain
go install github.com/ivaldesb/mcp-check/cmd/mcp-check@latest

# Or the install script (README says Linux/macOS only; read it before piping to sh)
curl -fsSL https://raw.githubusercontent.com/ivaldesb/mcp-check/main/install.sh | sh
```

### Basic usage

```bash
# stdio server: put the launch command after --
mcp-check -- node dist/index.js
mcp-check --cmd "python3 server.py"

# Remote Streamable HTTP server
mcp-check --url https://mcp.example.com/mcp --header "Authorization: Bearer $TOKEN"
```

Exit codes: 0 pass, 1 findings at or above `--fail-on`, 2 usage or launch error.

### Advanced usage

```bash
# Fuzz and emit SARIF for GitHub code scanning
mcp-check --fuzz --format sarif --output mcp-check.sarif -- node dist/index.js

# Emit JUnit, fail on medium and above
mcp-check --format junit --fail-on medium --output mcp-check.xml -- node dist/index.js
```

A `.mcpcheck.json` in the working directory loads automatically; command-line flags win:

```json
{
  "max_tokens": 4000,
  "tool_max_tokens": 800,
  "tool_description_max_chars": 500,
  "fail_on": "high",
  "ignore_rules": ["MCP012"],
  "fuzz": false
}
```

GitHub Actions:

```yaml
- name: Check MCP server
  uses: ivaldesb/mcp-check@v0.6.2
  with:
    cmd: "node dist/index.js"
    fuzz: "true"
    format: sarif
    output-file: mcp-check.sarif
```

## Rules at a glance (excerpt)

| Rule | Severity | What it detects |
|---|---|---|
| MCP002 | high | Non-JSON output on stdout, which breaks JSON-RPC framing |
| MCP003 | medium | Server does not exit within 2 seconds after stdin closes |
| MCP010 | critical/high | Duplicate tool names, missing `inputSchema`, or `required` keys absent from `properties` |
| MCP016 | high | Array properties without a valid `items` schema |
| MCP017 | critical/high | Invisible or bidi Unicode in metadata, or instruction-override phrasing |
| MCP020 | medium/high | Estimated total tool-schema tokens over budget (high beyond 2x) |
| MCP030 | critical | Server crashes, closes stdout or times out during fuzzing |
| MCP031 | medium | Internal error or leaked stack trace during fuzzing |

Default budgets: 4000 tokens total, 800 per tool, 500 characters per description; all adjustable by flag.

## How it compares

| | mcp-check | Trying it by hand in Claude Code | Writing your own integration tests |
|---|---|---|---|
| No LLM, reproducible | ✓ | ✗ | ✓ |
| Generic rules (schema, stdout, tokens) | ✓ | by eye | you write them |
| SARIF/JUnit output | ✓ | ✗ | you write it |
| Tests your business logic | ✗ | ✓ | ✓ |
| Zero-dependency single binary | ✓ | n/a | depends on language |

It differs from [MCPXray](/posts/daily/2026-12-22-tool-mcpxray-en), covered here on December 22: MCPXray measures how much context the servers you have installed consume, while mcp-check is for server authors checking the contract before release, with a token-budget gate on the side.

## Caveats

- **Very new project**: 1 star, created 2026-12-30, at v0.6.2. Rule IDs and flags may change before 1.0. The README does not document MCP007–009 or MCP019.
- **Not a prompt-injection firewall**: MCP017 is static linting for invisible characters and a few override phrases. It will miss clever malicious descriptions; do not treat it as a security review.
- **Fuzzing has side-effect risk**: by default it only calls tools annotated `readOnlyHint=true`; `--fuzz-unsafe` also hits destructive tools. Do not enable it against a server holding real data.
- **The install script supports Linux/macOS only**; on Windows use `go install` or build from source.
- **Not run for this post**: everything above comes from the README. I did not execute it or check how accurate its token estimates are.

## Takeaway

MCP servers keep multiplying, but whether one is well-formed is usually discovered by users stepping on it. mcp-check's value is not completeness (it is only v0.6) but that stdout pollution, schema gaps and the token cost of tool definitions, all previously judged by eye, become one exit code in CI.

## References

- [GitHub: ivaldesb/mcp-check (README: install, usage, rules, token budget, fuzzing, config, GitHub Action)](https://github.com/ivaldesb/mcp-check)
- [mcp-check README raw file (rule table and config example)](https://raw.githubusercontent.com/ivaldesb/mcp-check/main/README.md)
- [GitHub: MCP server search results (repos created 2026-12-30, used to find candidates)](https://github.com/search?q=MCP+server&type=repositories&s=stars&o=desc)
- [On this site: Tool of the Day MCPXray (2026-12-22)](/posts/daily/2026-12-22-tool-mcpxray-en)
