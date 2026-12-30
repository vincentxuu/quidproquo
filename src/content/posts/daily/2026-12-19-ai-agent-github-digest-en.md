---
title: "AI Agent GitHub Digest — 2026-12-19"
date: 2026-12-19
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, local-first]
lang: en
description: "Today's trending projects solve one problem two ways: packaging agent abilities as installable skills, or keeping your data on your own machine."
tldr: "Cinetic v3 is a motion-design skill for coding agents with Claude Code and Codex plugins; Google's gemini-skills packages current Gemini API practice as skills; anarlog is an open-source meeting notepad that sends no bot into the call and stores data in local SQLite. No framework release today is worth a special upgrade."
series:
  name: "AI Agent GitHub Digest"
  order: 126
---

> :globe: [中文版](/posts/daily/2026-12-19-ai-agent-github-digest)

## Highlights

Yesterday was a skills pack and video editing. Today's list continues the thread: skills are no longer a few prompts but finished packages with examples, tools and install commands. On the other side, anarlog goes the opposite way and keeps AI note data on your machine, reaching for the cloud only when you choose.

## Trending Repos

### Leonxlnx/cinetic ★ 3.7k

[GitHub](https://github.com/Leonxlnx/cinetic)　·　TypeScript　·　MIT

- **What it is**: A motion-design skill for coding agents. You hand the agent a brief; it helps write the script, animate the artwork, cut to music and check the export, then gives you the film and the code behind it.
- **Why it matters**: It ships as a standalone skill (`npx skills add`), a Codex plugin and a Claude Code plugin; pick one. The examples are editable too: the README has you change `ink = "Cobalt"` to `"Coral"` in the Jump example and render a single frame to check the palette. The trending page showed about 768 stars gained today.
- **Tech stack**: Remotion kit, Python 3.10+ and FFmpeg for the local render tools
- **Difficulty**: Medium. You need FFmpeg and several Python imaging packages, and swapping in your own renderer means reading the references.

---

### google-gemini/gemini-skills ★ 6.5k

[GitHub](https://github.com/google-gemini/gemini-skills)　·　Python　·　Apache-2.0

- **What it is**: A set of skills maintained by Google covering current use of the Gemini API, the SDK and model interactions.
- **Why it matters**: It targets the "models don't know themselves" gap: a model's knowledge is frozen at training time, so new SDKs and best practices are written into skills for the agent. Google says adding the skills raised correct, best-practice API code to 87% with Gemini 3 Flash and 96% with Gemini 3.1 Pro (Google's own evaluation, not independently verified). Skills cover API development, the CLI, embeddings and RAG, and the Live API.
- **Tech stack**: Follows the agentskills.io skill format; covers the Python and TypeScript SDKs
- **Difficulty**: Low. The skills are text and examples you drop into an agent's skills directory, but the content is tied to Gemini models and APIs.

---

### fastrepl/anarlog ★ 10.4k

[GitHub](https://github.com/fastrepl/anarlog)　·　Rust　·　MIT

- **What it is**: An open-source, local-first AI meeting notepad, positioned as an open alternative to Granola.
- **Why it matters**: No bot joins the call; it captures device audio, so nothing shows in the participant list. Notes and transcripts live in local SQLite and export to Markdown at any time. On Apple Silicon it transcribes live on-device, and Ollama or LM Studio can keep summaries and chat local too. Note the boundary: hosted AI, encrypted sync and sharing are Pro features, and a signed-in chat that uses web search sends the query to its hosted service, so "fully offline" takes configuration.
- **Tech stack**: Rust (GPUI), local SQLite, built-in transcription models such as Whisper
- **Difficulty**: Low. On macOS 15+ run `brew install --cask anarlog`; Windows and Linux builds are beta.

## Notable Releases

No major framework update today. LangGraph 1.3.5 and langgraph-prebuilt 1.2.0 shipped on December 18, but the 1.3.5 notes are only a version bump, and prebuilt 1.2.0's new feature is that `ToolNode` passes the tool call's name in the config it runs a tool with. Claude Code v2.1.352 was covered yesterday.

## Takeaway

I used to think a "skill" was a prompt pack for one agent. Today Cinetic and gemini-skills show it becoming a release unit with versions, examples and cross-agent install. anarlog adds a second gap: "local-first" does not mean "never online", and the README's boundary notes, not the slogan, tell you what leaves your machine.

## References

- [GitHub Trending (today's list)](https://github.com/trending?since=daily)
- [GitHub: Leonxlnx/cinetic (install, plugins and examples)](https://github.com/Leonxlnx/cinetic)
- [GitHub: google-gemini/gemini-skills (skill list and Google's evaluation figures)](https://github.com/google-gemini/gemini-skills)
- [GitHub: fastrepl/anarlog (local storage, transcription and cloud boundary)](https://github.com/fastrepl/anarlog)
- [GitHub Release: LangGraph 1.3.5](https://github.com/langchain-ai/langgraph/releases/tag/1.3.5)
- [GitHub Release: Claude Code v2.1.352](https://github.com/anthropics/claude-code/releases/tag/v2.1.352)
