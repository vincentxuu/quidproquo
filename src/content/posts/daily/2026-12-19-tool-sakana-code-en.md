---
title: "Tool of the Day | Sakana Code — Sakana AI's open-source Rust coding agent, with middleware you can write in WebAssembly"
date: 2026-12-19
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: en
description: "Sakana Code is the coding agent Sakana AI open-sourced on December 15: a Rust core plus the sakana CLI, Apache-2.0, with the control loop, tools and middleware all swappable as plugins. The CLI is free, model usage is billed separately; I only read the official docs and did not install or run it."
tldr: "Sakana Code is an open-source coding agent from Sakana AI, with a Rust core and a sakana CLI under Apache-2.0. Install: curl -fsSL https://dl.code.sakana.ai/cli/install.sh | sh, then sakana login. The CLI is free and models are pay-as-you-go; Sakana labels it experimental software. This post is based on the official docs, not on running it, and all benchmark numbers are vendor-reported."
series:
  name: "AI Tool of the Day"
  order: 107
---

> :globe: [中文版](/posts/daily/2026-12-19-tool-sakana-code)

## Tool info

| Item | Value |
|---|---|
| Name | Sakana Code (SakanaAI/SakanaCode) |
| Type | CLI (`sakana`) plus a Rust core library `sakanacode-core`; a macOS desktop app also exists |
| GitHub | [SakanaAI/SakanaCode](https://github.com/SakanaAI/SakanaCode) |
| Stars | 288 (from a GitHub search, day four after launch) |
| Language | Rust (core and CLI; plugin SDKs also provided) |
| License | Apache-2.0 (core and CLI; the desktop app is not covered) |
| Install | `curl -fsSL https://dl.code.sakana.ai/cli/install.sh \| sh` |

## What problem it solves

When you try a new coding agent, the sticking point is often not the model but the harness: how the system prompt is written, how tools are presented to the model, how output is handled. All of that sits inside closed code, so changing one behavior means waiting for the vendor. Sakana AI argues that a large share of model performance depends on this layer, so they open-sourced the harness they use every day.

The design goal of Sakana Code is that everything is swappable. The launch post says the control loop, toolset, middleware and user interface can all be replaced as plugins. The system prompt sent to the model is a template inside the bundled middleware, so you can read it and rewrite it from the settings screen. You can even write your own middleware in WebAssembly and run it inside the harness. The CLI has matching commands: `sakana module new` scaffolds a module (the README example is a Go middleware on the `tool.before_execute` hook), `sakana module check` validates it, and `sakana module build` compiles it.

Good fits: people who want rules like "intercept before a tool runs" written as code instead of prompt text; people who want to read what a Rust agent core looks like; and people who already use another coding agent and want to run one alongside it (the official page suggests installing it in parallel). It defaults to Sakana's own Fugu Max model, which is covered under caveats below.

## Quick start

### Install

```bash
# Official installer (macOS, Linux; needs curl, tar, gzip, mktemp, sha256sum or shasum)
curl -fsSL https://dl.code.sakana.ai/cli/install.sh | sh

# Or from crates.io
cargo install sakanacode

# Sign in and start
sakana login          # browser sign-in; on SSH/headless hosts use sakana login --manual to paste an API key
sakana                # open the interactive terminal UI
```

The installer puts `sakana` in `~/.local/bin` and updates PATH. After installing, run `sakana doctor`: it reports the effective config, auth and sandbox state, and exits non-zero when no key is configured, so it works as a preflight check in scripts.

### Basic usage

```bash
# Headless: run one prompt and exit
sakana exec "run cargo test and summarize any failures"

# Pipe a prompt in from stdin
echo "review the current git diff for bugs" | sakana -p

# Emit a JSONL event stream and save the final message
sakana exec "generate release notes" --json -o RELEASE_NOTES.md

# Choose a permission mode and block network for shell commands
sakana exec "fix the tests" --permission-mode read-only --deny-network
```

There are three permission modes: `read-only`, `workspace-write` (the default: file changes stay in the project and shell commands run in a sandbox) and `full-access` (removes the sandbox; `--yolo` is shorthand for it). In the interactive UI, `Shift+Tab` switches between `workspace-write` and `read-only`.

### Advanced usage

```bash
# Scaffold a middleware module that hooks in before tool execution
sakana module new @me/guard --kind middleware --language go --hooks tool.before_execute
sakana module check ./guard
sakana module build guard/manifest.toml
sakana module list    # check whether modules loaded
```

These commands come from the CLI README's examples. What a module does and what data a hook receives is documented in the core library docs; I did not build a module myself, so only the workflow is shown here.

## Comparison with existing tools

I did not run it, so the table lists only what the official documents state, and does not compare feature counts against tools I did not test.

| | Sakana Code | Typical closed-source coding agent |
|---|---|---|
| Source | Core and CLI are open (Apache-2.0) | Usually not published |
| System prompt | A template in the middleware, readable and editable | Usually not editable |
| Extension | Control loop, tools, middleware and UI are plugins; middleware can be written in WebAssembly | Depends on each vendor's hooks and plugins |
| Default model | Sakana Fugu Max (Namazu also available, for Japanese and business tasks) | Depends on the vendor |
| Cost | App and CLI are free; model usage is pay-as-you-go | Depends on the vendor |

Sakana also publishes its own evaluation. In Sakana's own harness comparison, Sakana Code with Fugu Max v2 at xhigh effort reaches an average resolve rate of 75.4% at $0.57 per task, the highest among the harnesses they tested; with the model fixed at GPT-6.2 Sol, it also resolves more than Codex. All of these are Sakana's own runs and I found no third-party reproduction, so treat them as a reference only.

## Caveats

- **I did not run it.** The commands and flags here come from the README, the CLI docs and the launch post. I did not install it or execute a single command. The install method is `curl | sh`, so read the script before you run it.
- **Your data goes to Sakana's API.** The official FAQ says your messages, the conversation, the contents of files the agent reads and tool results are sent to the Sakana AI model API, and depending on the task may be processed by other model providers. Under the API terms, inputs and outputs may be used by default to train and improve models, and human reviewers may inspect them; you opt out in your Sakana account settings under Data training. Deal with that before trying it on company code.
- **It is labeled experimental.** The README's product status says the core and CLI are experimental, features may change without notice, and there is no guaranteed support response time or release schedule. It is four days old, so the interface and plugin API may change.
- **Headless mode has no trust prompt.** `sakana exec` loads repository instructions directly. The README says to run it only on code you trust; for untrusted code, use an isolated CI runner without sensitive credentials and with restricted network access. Also, `--deny-network` limits shell commands inside the sandbox, not Sakana Code's own connection to the model API.
- **On Linux the key is a plain-text file.** The README says Linux builds and default source builds store the key in `$SAKANA_HOME/credentials.json` (owner-only, plain text); only signed macOS release builds use the system Keychain.
- **The sandbox needs kernel support.** On Linux, enforcing the sandbox needs Landlock on kernel 6.2 or newer; `sakana doctor` tells you whether the machine can, and bubblewrap adds extra protection when present.
- **Auto-update is on by default.** The terminal UI installs new releases in the background shortly after launch and every six hours; set `SAKANA_DISABLE_AUTOUPDATE=1` to stop it.
- **The launch credit has conditions.** There is $10 in credits until 2027-01-31, limited to the first 5,000 accounts, with eligibility decided by Sakana; if you don't get it, add credits in the Console.

## Takeaway

I used to think of coding agents as differing by model plus prompt. This project makes "the harness is a layer with swappable parts" concrete: the system prompt is a template, middleware is a plugin, and even WebAssembly can be hooked in. It also reminds me that what is open is the harness, not the whole data path: as long as the default model lives in the cloud, your code still leaves your machine. Open source does not mean local execution.

## References

- [GitHub: SakanaAI/SakanaCode (README: install, docs, license, product status)](https://github.com/SakanaAI/SakanaCode)
- [SakanaCode CLI README (commands, headless flags, auth, updates)](https://github.com/SakanaAI/SakanaCode/blob/main/cli/README.md)
- [Sakana AI: Sakana Code and Fugu Max v2 launch post (2026-12-15; design, extensibility, evaluations)](https://sakana.ai/sakana-code-release/)
- [Sakana Code official page (install steps, permission modes, data and training policy, launch credits)](https://sakana.ai/code/)
