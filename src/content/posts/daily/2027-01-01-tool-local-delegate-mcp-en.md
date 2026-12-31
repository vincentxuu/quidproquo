---
title: "Tool of the Day: local-delegate-mcp — hand token-heavy chores to a local LLM, keep the cloud agent on summaries"
date: 2027-01-01
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: en
description: "local-delegate-mcp is an MCP server that lets cloud agents such as Claude Code and Codex offload big-file reads, test writing and batch transforms to a local OpenAI-compatible LLM. The project has 2 stars and is a day old; I only read the README and did not run it."
tldr: "local-delegate-mcp is an MCP server that lets a cloud coding agent offload token-heavy work such as reading large files, generating code and reviewing diffs to a local LLM (Ollama, llama.cpp, vLLM and others), so the cloud only receives short results. Install: npx -y github:hwsy162122/local-delegate-mcp. It has 2 stars, the savings figures are the author's own estimates, and I only read the README without running it."
series:
  name: "AI Tool of the Day"
  order: 114
---

> :globe: [中文版](/posts/daily/2027-01-01-tool-local-delegate-mcp)

## Tool facts

| Item | Value |
|---|---|
| Name | local-delegate-mcp (hwsy162122/local-delegate-mcp) |
| Type | MCP server (plus CLI subcommands) |
| GitHub | [hwsy162122/local-delegate-mcp](https://github.com/hwsy162122/local-delegate-mcp) |
| Stars | 2 (as read on 2026-12-31; the project was created on 2026-12-31) |
| Language | The page shows no language stats; it runs through npx, so probably Node.js |
| License | MIT (per the README and GitHub page) |
| Install | `npx -y github:hwsy162122/local-delegate-mcp` |

## What problem it solves

You ask Claude Code or Codex to work on a large project: "add unit tests for every module" or "read these three logs and find the cause." What costs tokens is not the reasoning but the big files going in and the boilerplate coming out. All of it is billed by the cloud and fills your context.

local-delegate-mcp puts an MCP server next to the cloud agent, backed by a local LLM you run yourself (any OpenAI-compatible endpoint). The cloud agent only issues an instruction such as "write tests for this file." The local model reads the files, generates the code and writes it straight to disk. The cloud agent gets back a short note like "written, syntax check passed." The README claims 70–95% fewer cloud tokens; that is the author's own estimate.

It fits if you already run Ollama, llama.cpp, LM Studio or vLLM and often do mechanical batch work: adding tests, batch-translating docs, locating code, summarizing logs. Decisions that need deep reasoning should stay with the cloud model.

## Quick start

### Install

Make sure your local LLM server is running, then add the server to your MCP client config. There is no separate `npm install`; npx pulls it from GitHub.

```json
{
  "mcpServers": {
    "local-delegate": {
      "command": "npx",
      "args": ["-y", "github:hwsy162122/local-delegate-mcp"],
      "env": {
        "LOCAL_LLM_BASE_URL": "http://127.0.0.1:28888",
        "LOCAL_LLM_MODEL": "qwen4",
        "LOCAL_LLM_EFFORT": "low",
        "LOCAL_LLM_MAX_TOKENS": "16384"
      }
    }
  }
}
```

The README also offers `LOCAL_LLM_PRESET=basalt|ollama|llamacpp|lmstudio|vllm` to skip most manual setup.

### Basic usage

After restarting the client, describe the task in plain language; the README says you don't need to name tools. It exposes 8 tools:

- `local_draft_file`: write code, tests or docs straight to disk, with syntax checks and an optional test retry loop
- `local_summarize_files`: triage large files into compact summaries
- `local_batch_transform`: process multiple files
- `local_locate_code`: return `path:Lstart-Lend` locations and key symbols
- `local_review_diff`: review a local `git diff`
- `local_route_advice`: suggest whether a task should run local, cloud or hybrid
- `local_ask`: general questions, with file and image attachments
- `local_status`: health, savings, and optional VRAM unload

Check connectivity with the built-in health check first:

```bash
npx -y github:hwsy162122/local-delegate-mcp doctor
```

### Advanced usage

`local_draft_file` accepts `verifyCmd` and `maxRetries`: it runs your tests locally and feeds failures back to the local model until they pass or retries run out. Use `LOCAL_LLM_ALLOWED_ROOTS` to restrict where it may write:

```json
"env": {
  "LOCAL_LLM_PRESET": "ollama",
  "LOCAL_LLM_ALLOWED_ROOTS": "/home/me/projects/myapp"
}
```

## Comparison with existing approaches

| | local-delegate-mcp | Cloud agent does everything | Replace the whole agent with a local model |
|---|---|---|---|
| Cloud tokens for big reads and boilerplate | Absorbed locally | All billed | No cloud use |
| Keeps cloud planning and reasoning | ✓ | ✓ | ✗ |
| Requires running a local LLM | ✓ | ✗ | ✓ |
| Output quality | Depends on the local model | Depends on the cloud model | Depends on the local model |
| Write-path restriction | Optional (`ALLOWED_ROOTS`) | Per client permissions | Per client permissions |

## Caveats

- **Writes are not sandboxed by default.** The directory allowlist is optional. Without `LOCAL_LLM_ALLOWED_ROOTS`, the local model can write anywhere it can reach, so set it from day one.
- **`verifyCmd` runs commands on your machine.** It feeds failure output back to the model for retries, so use it only with test commands you trust.
- **The numbers are the author's.** About 330.7 tok/s and about 92% cost savings come from the author's setup and assumed cloud prices. The author reports 15/17 first-pass syntax success on one project and 17/17 after retry. Your models and projects will differ.
- **The project is brand new.** 2 stars, 0 forks and 13 commits; the API and behavior may change quickly.

## Takeaway

I used to think of "saving tokens" as prompt trimming or caching. This project turns it into a routing question: which work needs the cloud model's judgment, and which is just hauling and boilerplate that a cheaper local model can take. MCP lets that split happen without changing the agent itself; you just mount one more server.

## References

- [hwsy162122/local-delegate-mcp: GitHub README (install, tool list, configuration, license, limits)](https://github.com/hwsy162122/local-delegate-mcp)
- [GitHub search: MCP server repos created on 2026-12-31 (to confirm creation date and stars)](https://github.com/hwsy162122/local-delegate-mcp)
- [Model Context Protocol official site (protocol background)](https://modelcontextprotocol.io)
