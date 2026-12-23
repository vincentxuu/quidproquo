---
title: "One Missing 'Write a Script': How Skill Instructions Determine LLM Success or Failure"
date: 2026-09-19
category: ai
type: debug
tags: [agent-skills, llm, claude, debugging, context-engineering, stream-stall]
lang: en
tldr: "Ask an AI for a Word document and it can write a script to a file and run it, or put the whole script in its reply. The first path is far more dependable. The official docx SKILL.md used by claude.ai says 'Write a docx (npm) script', which points the model to that path. Skill instructions should name the path as well as the tools."
description: "Using claude.ai's docx skill as the example: why leaving out one line about execution can push long outputs into a stream timeout, and how to write and check the instruction."
draft: false
---

> :globe: [中文版](/posts/ai/2026-09-19-docx-skill-instructions-stream-stall)

## TL;DR

When asked for a Word document, a model can write a script to a file and run it, or write the whole script in its reply. The second path tends to become one very long output, which can be cut off in a system with a stream timeout. The official SKILL.md used by claude.ai says "Write a `docx` (npm) script," and the model writes the file, runs it, and checks the result.

## The Problem: One Task, Two Paths

Suppose an agent has a shell tool and a docx skill, but the skill only says "create new documents with `docx-js`" and never says how to run it. The model may do either of these:

| Path | What it does | Risk |
|---|---|---|
| A | Writes a `.js` file, runs it with `node`, then checks the result | More steps, but each one is a separate tool call |
| B | Writes the complete JavaScript in the reply text | A very long output, and no file at the end |

Both follow the instruction to use `docx-js`, so it is no surprise when the same prompt works once and fails the next time.

## Why It Ends in a Stream Timeout

Many systems watch the stream and stop it when no new content arrives for too long. It is tempting to blame a slow model or a short timeout. Looking at the step just before the failure is usually more useful:

1. **Compare the order of tool calls.** Do successful runs write a file, run it, and verify it? Do failed runs stop in the middle of a long text output?
2. **Look at the accumulated context.** An agent resends its history at every step, so a one-line request can still become a large input.
3. **Compare skill versions.** Was the instruction shortened before the failures, or did it lose the line about execution?

If you only raise the timeout, the model can still take path B. The problem just shows up later.

## Comparison: How does claude.ai do it?

I used Playwright to ask claude.ai for a Word document. The network requests revealed the key API call:

```
GET /api/organizations/.../conversations/.../wiggle/download-file
    ?path=/mnt/skills/public/docx/SKILL.md
```

Claude.ai reads skill content from `/mnt/skills/public/docx/SKILL.md` in the sandbox. A diff confirmed it's nearly identical to the [official Anthropic GitHub version](https://github.com/anthropics/skills/tree/main/skills/docx) (91 lines).

The official SKILL.md's directive for creating new documents:

> **Create** a new document: Write a `docx` (npm) script — see gotchas below

Reconstructing claude.ai's full execution from the conversation API:

| # | Tool | Action |
|---|---|---|
| 1 | `view` | Read SKILL.md |
| 2 | `bash_tool` | Check `require('docx')` + query Chinese fonts |
| 3 | `create_file` | Write `make_rag_doc.js` (12,340 chars) |
| 4 | `bash_tool` | `node make_rag_doc.js` → produce .docx |
| 5 | `bash_tool` | `soffice` → PDF → `pdftoppm` → images |
| 6-8 | `view` | Inspect page-1/2/3.jpg to verify rendering |
| 9 | `bash_tool` | Found list numbering bug → fix JS → rerun |
| 10 | `present_files` | Deliver |

The model saw "Write a `docx` (npm) script" → naturally wrote `make_rag_doc.js` and executed with `node`. Each step was an independent tool call — the full script never has to fit in one reply.

## Fix: Put the Path in the Instructions

State how the work should be executed. A generic version:

```markdown
## Execution rules
- Read SKILL.md completely before writing any code.
- To create a document, write the script to a `.js` file and run it
  with `node <file>`. Do not put the full script in your reply.
- After generating the file, convert it to images and check each page.
```

Each rule has one job: read the rules first, take the write-and-run path, and check the result before delivery.

## How to Check That It Works

- Run the same prompt several times, not once.
- Record which path the model took as well as whether a file came out. If the path still varies, the instruction is not clear enough.
- Compare before and after on the same prompts, with the model and tool settings fixed.

## Takeaway

Skill instructions do more than tell the model what tools exist. They are **path design**. When several paths are possible, name the one you want.

"Write a script" isn't a suggestion. It's a guardrail.

## References

- [Anthropic Skills — docx SKILL.md](https://github.com/anthropics/skills/tree/main/skills/docx) — The official docx skill used by claude.ai
