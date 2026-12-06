---
title: "Tool of the Day | mcpfs — mount MCP servers as a read-only filesystem and call tools from the shell"
date: 2026-12-07
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: en
description: "An OpenAI open-source Rust tool that mounts one or more MCP servers as a read-only Linux filesystem so agents can explore and call them with familiar Unix commands"
tldr: "mcpfs is an OpenAI open-source Rust tool that mounts MCP servers as a read-only filesystem, turning each tool into an executable shell script. Install: cargo build --workspace --locked --release. It avoids loading a whole MCP tool catalog into context just to explore it. The README calls it a developer demo, not production ready."
series:
  name: "AI Tool of the Day"
  order: 101
---

> :globe: [中文版](/posts/daily/2026-12-07-tool-mcpfs)

## Tool info

| Item | Value |
|---|---|
| Name | mcpfs |
| Type | CLI / FUSE filesystem (MCP client) |
| GitHub | [openai/mcpfs](https://github.com/openai/mcpfs) |
| Stars | 2,432 (at check time; discussed on Hacker News on 2026-12-06) |
| Language | Rust |
| License | Apache-2.0 |
| Install | `cargo build --workspace --locked --release` (Linux, Rust, a C compiler, `pkg-config`, OpenSSL headers) |

## What problem it solves

Ever wired several MCP servers into an agent? Each one adds a block of tool schemas, and to learn which tools exist the agent first has to read those descriptions into context. Reading a resource takes yet another MCP call path.

mcpfs swaps in an interface agents already handle well: a filesystem. After connecting to a server it mounts tools under `tools/`, resources under `resources/` and skills under `skills/`, all read-only. Resources open with ordinary Unix tools. Each tool is an executable Bash script whose header comments hold the name, description and schemas; `--help` prints them, and you call the tool with named options or JSON. A `search` command does a case-insensitive literal match over the catalog snapshot taken at mount time, without another MCP request.

Good fits: agents that already explore with `ls`/`grep`; setups mounting several MCP servers under one path layout; or experiments sharing MCP capability with a Linux guest over virtio-fs in QEMU.

## Quick start

### Install

```bash
# On Linux, from the repo root, build the three binaries
git clone https://github.com/openai/mcpfs && cd mcpfs
cargo build --workspace --locked --release
# Outputs: target/release/mcpfs-fusefs (local mount), mcpfs-virtiofs (VM backend), mcpfs (guest helper)
```

An unprivileged local mount needs access to `/dev/fuse` and the FUSE 3 `fusermount3` helper.

### Basic usage

From the official README, mounting OpenAI's public docs MCP server:

```bash
mkdir -p /tmp/openai-docs
target/release/mcpfs-fusefs mount https://developers.openai.com/mcp /tmp/openai-docs
# The mount runs in the foreground; in another terminal:
ls /tmp/openai-docs/tools
/tmp/openai-docs/tools/search_openai_docs --help
/tmp/openai-docs/tools/search_openai_docs --pretty --query 'Responses API streaming' --limit=1
fusermount3 -u -- /tmp/openai-docs
```

### Advanced: mount several servers

```bash
mkdir -p /tmp/mcp
target/release/mcpfs-fusefs mount /tmp/mcp \
  --server docs https://developers.openai.com/mcp \
  --server local stdio:// --command /path/to/mcp-server

/tmp/mcp/search --tools 'OpenAPI'   # search tool names and descriptions
```

With multiple servers you get merged `tools/`, `resources/` and `skills/` views; if two servers both have a `search` tool, the paths become `tools/docs:search` and `tools/local:search`.

## Comparison

| | mcpfs | Plain MCP client calls | Hand-written shell wrappers |
|---|---|---|---|
| Discovery | Filesystem (`ls`, `cat`, `search`) | Tool list provided by the client | Your own design |
| Invocation | Executable script, named options or JSON | Protocol-level tool call | Your own implementation |
| Multiple servers | ✓ (merged view, prefixed on collision) | Depends on the client | You handle it |
| Resources and skills | Mapped to files; skills verify SHA-256 | Depends on the client | You handle it |
| Platform | Linux only (FUSE / virtio-fs) | Cross-platform | Cross-platform |
| Maturity | Described as a developer demo | More mature | Self-maintained |

## Caveats

- **Officially not for production**: the README opens by calling mcpfs a developer demo, to be used only with MCP servers you trust. Mounting processes the server's catalog immediately, and one slow or faulty server can delay startup for every server on the mount.
- **Whoever can run the scripts acts with your credentials**: with virtio-fs, a process that can execute the mounted tools can act with the backend's MCP credentials. Use `https://` for bearer tokens; `http://` sends them in the clear.
- **Timeouts and scope limits**: requests start cancelling after five seconds without a response, and a timed-out tool may already have changed remote state. Prompts, sampling, interactive elicitation and interactive OAuth have no filesystem mapping, and names and schemas refresh only on remount.

## Takeaway

I used to assume "use MCP" meant feeding the agent every tool schema up front. mcpfs flips that: agents are already good at finding things in a filesystem, so present the MCP catalog that way and read or run things on demand. It doesn't guarantee savings, but it offers a route that avoids stuffing the whole catalog into context, worth watching for community measurements.

## References

- [openai/mcpfs — GitHub](https://github.com/openai/mcpfs)
- [openai/mcpfs LICENSE (Apache-2.0)](https://github.com/openai/mcpfs/blob/main/LICENSE)
- [GitHub REST API: repos/openai/mcpfs (stars, license, creation date)](https://api.github.com/repos/openai/mcpfs)
- [OpenAI Docs MCP](https://developers.openai.com/learn/docs-mcp)
