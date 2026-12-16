---
title: "Tool of the Day | mcp-doctor — a zero-dependency CLI that checks MCP configs and server handshakes before you open your client"
date: 2026-12-17
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: en
description: "mcp-doctor scans the MCP configs of Claude Desktop, Cursor, VS Code, Claude Code and Windsurf, flags common mistakes statically, and can run a real initialize and tools/list handshake. MIT, zero dependencies, 2 stars on day two. I only read the source; I did not run it."
tldr: "mcp-doctor is a zero-dependency Node.js CLI that validates MCP client configs and, with --probe, runs a real initialize and tools/list handshake against stdio servers. Install: git clone, then npm link (not on npm yet). The project is one day old with one commit and 2 stars; this post is based on reading the source, not on running it."
series:
  name: "AI Tool of the Day"
  order: 106
---

> :globe: [中文版](/posts/daily/2026-12-17-tool-mcp-doctor)

## Tool info

| Item | Value |
|---|---|
| Name | mcp-doctor (amadsyed294-sys/mcp-doctor) |
| Type | CLI (also exports a JavaScript API) |
| GitHub | [amadsyed294-sys/mcp-doctor](https://github.com/amadsyed294-sys/mcp-doctor) |
| Stars | 2 (created 2026-12-16, day one) |
| Language | JavaScript (Node.js 18+, no runtime dependencies) |
| License | MIT (LICENSE file) |
| Install | `git clone https://github.com/amadsyed294-sys/mcp-doctor.git && cd mcp-doctor && npm link` |

## The problem

You add an MCP server to your config, restart the client, and the tool list is empty. The client usually says "failed to connect" and nothing more. Maybe `npx` isn't on PATH. Maybe you put the whole argument string inside `command`. Maybe `GITHUB_TOKEN` still holds `YOUR_TOKEN`. Maybe the server printed a log line to stdout and corrupted the JSON-RPC stream.

mcp-doctor splits the diagnosis into two layers. The static layer reads the config and checks JSON syntax, both the `mcpServers` and VS Code `servers` formats, whether `command` resolves on PATH, whether `command` has arguments baked in, whether `cwd` exists, URL format, and env values that are empty, placeholders, or unexpanded `${TOKEN}` strings. The dynamic layer, enabled with `--probe`, actually launches the server and sends `initialize`, `notifications/initialized` and `tools/list`. It measures startup time, captures stderr on a crash, and checks each tool's `name`, `description` and `inputSchema`. For remote HTTP/SSE endpoints it checks reachability and whether auth is required.

It fits two cases: running a handshake test in CI while you build your own MCP server (`--json` output, fixed exit codes 0/1/2), and auditing every config at once after you change machines or clients.

## Quick start

### Install

```bash
# Not published to npm; the README installs via clone + link
git clone https://github.com/amadsyed294-sys/mcp-doctor.git
cd mcp-doctor
npm link

# Or skip linking and run with node
node bin/mcp-doctor.js --help
```

### Basic usage

```bash
# Find every MCP config on this machine
mcp-doctor discover

# Static check (auto-discovers configs if no path is given)
mcp-doctor check

# Static check plus a live handshake
mcp-doctor check ./.mcp.json --probe

# Probe a single stdio server directly
mcp-doctor probe node ./my-mcp-server.js
```

The README's sample output (excerpt):

```text
  PASS   filesystem [stdio] npx -y @modelcontextprotocol/server-filesystem .
         Live probe OK: secure-filesystem-server@0.2.0 · 11 tools · 312ms
  WARN   github [stdio] npx -y @modelcontextprotocol/server-github
         ! [PLACEHOLDER_ENV_VALUE] Environment variable "GITHUB_TOKEN" ... looks like a placeholder
```

### Advanced usage

```js
import { validateConfigFile, probeStdioServer } from 'mcp-doctor';

const report = validateConfigFile('.mcp.json');
if (report.valid) {
  const probe = await probeStdioServer(report.servers[0], { timeoutMs: 5000 });
  console.log(probe.tools);
}
```

In CI, run `mcp-doctor check .mcp.json --probe --json` and gate on the exit code.

## Comparison

| | mcp-doctor | Client's built-in MCP status page | MCP Inspector (manual) |
|---|---|---|---|
| Scans several clients at once | ✓ (5 clients plus project `.mcp.json`) | ✗ (each client shows only its own) | ✗ (one server at a time) |
| Works before you open a client | ✓ | ✗ | ✓ |
| Static hints (placeholders, args inside command) | ✓ | Usually just shows a failure | ✗ |
| Checks every tool's inputSchema | ✓ | ✗ | Manual inspection |
| JSON output and exit codes for CI | ✓ | ✗ | Depends on version |
| Interactive tool calls | ✗ | ✗ | ✓ |

The mcp-doctor column comes from the README and source. The other two columns are general descriptions; I did not test them side by side on the same config.

## Caveats

- **I did not run it.** The routine environment blocked executing code cloned from an external repo, so everything here, including error codes like `PLACEHOLDER_ENV_VALUE`, `COMMAND_CONTAINS_ARGS` and `PROBE_TIMEOUT`, comes from reading `src/validator.js`, `src/probe.js` and the README. The repo ships `node --test` tests and a mock MCP server; run `npm test` first when you install it.
- **`--probe` executes the commands in your config.** The source calls `spawn(server.command, server.args, { env: { ...process.env, ...server.env } })`, passing your current environment through. Probe only configs you trust, never a `.mcp.json` someone else handed you.
- **Very new and very small.** Created 2026-12-16, a single initial commit, 2 stars, version 0.1.0. The interface and error codes may change, and no outside users have vetted it.
- **Config and handshake only.** It doesn't test whether tool calls return correct results, and it doesn't audit server security.

## Takeaway

I used to treat "MCP won't connect" as a client problem: restart, read logs. This tool's split suggests otherwise. Most failures happen before the client ever launches the server, because the config itself is wrong, and that stage can be verified without a client. Separating "config is correct" from "protocol is correct" gives you two checks you can run in CI, and they catch problems earlier than waiting for a client error.

## References

- [GitHub: amadsyed294-sys/mcp-doctor (README: features, install, usage, license)](https://github.com/amadsyed294-sys/mcp-doctor)
- [mcp-doctor source: src/validator.js (static rules and error codes)](https://github.com/amadsyed294-sys/mcp-doctor/blob/main/src/validator.js)
- [mcp-doctor source: src/probe.js (stdio handshake and tool schema checks)](https://github.com/amadsyed294-sys/mcp-doctor/blob/main/src/probe.js)
- [Model Context Protocol documentation](https://modelcontextprotocol.io/)
