---
title: "Tool of the Day | mcp-contract-ci — block MCP tool changes that break clients at the pull request"
date: 2026-12-08
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: en
description: "A CLI and GitHub Action for contract-testing MCP servers: it snapshots tools/list names and JSON Schemas and fails the PR when a change would break existing clients"
tldr: "mcp-contract-ci is a contract test for MCP servers. It snapshots tool names plus inputSchema and outputSchema from tools/list and fails a PR that removes a tool or adds a required field. Install: pipx install ./mcp-contract-ci. It catches renames and schema changes before connected clients break in production. The project was created on Dec 7 and is at 0.1.0."
series:
  name: "AI Tool of the Day"
  order: 102
---

> :globe: [中文版](/posts/daily/2026-12-08-tool-mcp-contract-ci)

## Tool info

| Item | Value |
|---|---|
| Name | mcp-contract-ci |
| Type | CLI / GitHub Action (MCP server contract testing) |
| GitHub | [Sh0oya/mcp-contract-ci](https://github.com/Sh0oya/mcp-contract-ci) |
| Stars | 2 (created 2026-12-07, per GitHub search) |
| Language | Python (3.11+) |
| License | MIT |
| Install | `pipx install ./mcp-contract-ci` (clone first; no PyPI release confirmed) |

## What problem it solves

You maintain an MCP server and rename the tool `list_projects` to `projects_list`, or add a required `country` argument to `get_weather`. Your unit tests stay green because they only exercise your own code, but every client already connected to the server fails on its next call.

mcp-contract-ci stores the server's public contract as a snapshot: the tool names, `inputSchema` and `outputSchema` returned by `tools/list`. On each PR it connects to the server, fetches `tools/list` again and compares it to the snapshot. Removed or renamed tools, new required fields and narrowed input types fail the check with exit code 1.

It is not a fuzzer. It generates no inputs and calls no tools by default, so it is safe to run against servers with side effects. It suits maintainers of MCP servers that people already use, and teams that want to notice when an upstream MCP server quietly changes.

## Quick start

### Install

```bash
git clone https://github.com/Sh0oya/mcp-contract-ci.git
pipx install ./mcp-contract-ci   # or: uv tool install ./mcp-contract-ci
```

### Basic usage

Add an `mcp-contract.yml` pointing at your server:

```yaml
servers:
  - name: example
    transport: stdio
    command: python
    args: ["-m", "my_mcp_server"]
    snapshot: mcp-contract/example.json
```

```bash
mcp-contract-ci snapshot --write   # write the snapshot locally, then commit it
mcp-contract-ci check              # 0 pass, 1 breaking change, 2 could not run
```

When a change adds a required `country` to `get_weather`, the README shows:

```console
  BREAKING  get_weather  inputSchema.properties.country: new required property `country`

Result: FAIL (1 breaking, 0 warning(s), 0 info)
```

### Advanced: the GitHub Action

```yaml
# .github/workflows/mcp-contract.yml
on: pull_request
jobs:
  contract:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: "3.12"
      - run: pip install -e .
      - uses: Sh0oya/mcp-contract-ci@main   # pin a reviewed commit SHA instead
```

Breaking changes become `::error` annotations, warnings become `::warning`, and a Markdown table lands in the job summary. Remote servers use `transport: http` (Streamable HTTP); headers and env values expand `${VAR}`, so tokens stay out of the YAML.

## Comparison

| | mcp-contract-ci | Fuzzers such as Blofeld | Hand-written integration tests |
|---|---|---|---|
| Generates inputs and calls tools | ✗ | ✓ | Depends on the test |
| Compares tools/list and schema snapshots | ✓ | ✗ | You build it |
| Safe on servers with side effects | ✓ (no tool calls by default) | Higher risk | Depends |
| Direction-aware schema diff | ✓ (narrowed input and widened output both break) | — | You build it |
| Built-in GitHub Action | ✓ | — | You build it |

The README is explicit about scope: it is a contract test, not a replacement for a full MCP test suite or a security audit.

## Caveats

- **Very new project**: created on Dec 7, version 0.1.0, single-digit stars, so the API and rules may change. A PyPI release workflow was only just added and I did not confirm the package is published, so install from a clone.
- **New tools also count as breaking**: `on_new_tool` defaults to `fail`; set it to `warn` to relax. Description or title changes are only warnings unless you pass `--strict`.
- **Limited protocol coverage**: it targets the 2025-06-18 handshake, which servers negotiating 2025-03-26, 2024-11-05 or 2025-11-25 also accept. A server speaking only 2026-07-28 (no `initialize`) stops with a clear exit 2, not a false pass. The older HTTP+SSE transport is unsupported.
- **CI needs a reachable server**: a stub or the real start command both work. `snapshot --write` refuses to run when `CI=true`, so snapshots are updated locally and committed.

## Takeaway

I used to think MCP server compatibility was covered by semver and a changelog. For an agent, though, tool names and JSON Schemas are the API, and nothing like a compiler stops you from renaming a tool or adding a required field. Treating that surface as a diffable snapshot in the PR flow is cheap, and it is one of the few checks that needs no tool calls at all.

## References

- [Sh0oya/mcp-contract-ci — GitHub (README, pyproject.toml, LICENSE)](https://github.com/Sh0oya/mcp-contract-ci)
- [MCP specification: Tools (2025-06-18)](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)
- [MCP specification: Lifecycle (2025-06-18)](https://modelcontextprotocol.io/specification/2025-06-18/basic/lifecycle)
- [MCP specification: Transports (2025-06-18)](https://modelcontextprotocol.io/specification/2025-06-18/basic/transports)
- [economico/blofeld — GitHub (the MCP fuzzer the README compares against)](https://github.com/economico/blofeld)
