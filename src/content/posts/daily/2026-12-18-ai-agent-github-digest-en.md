---
title: "AI Agent GitHub Digest — 2026-12-18"
date: 2026-12-18
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, agent-security]
lang: en
description: "Today's trending list is about material for agents: a skills pack, HTML-based video editing, and a red-team agent that runs penetration workflows on its own."
tldr: "mattpocock/skills ships a composable skills pack as plugins for Claude Code, Codex, Copilot and Gemini CLI; HeyGen's HyperFrames lets an agent write HTML and render MP4. Pydantic AI v2.82.0 and Claude Code v2.1.352 are the two releases worth upgrading to today."
series:
  name: "AI Agent GitHub Digest"
  order: 125
---

> :globe: [中文版](/posts/daily/2026-12-18-ai-agent-github-digest)

## Highlights

Yesterday was about agent identity and permissions. Today the list turns to what we feed agents: a skills pack that works across several agents, a tool that lets an agent edit video in HTML, and an agent that automates a whole red-team workflow. None of the three is a new model. Each is a workflow layer wrapped around an existing coding agent.

## Trending Repos

### mattpocock/skills ★ 350.6k

[GitHub](https://github.com/mattpocock/skills)　·　Shell

- **What it is**: The set of agent skills the author uses every day. They are small, easy to adapt and composable, and the README says outright that it does not want to own your whole process the way GSD, BMAD or Spec-Kit do.
- **Why it matters**: One repo covers installation for Claude Code, Codex, GitHub Copilot and Gemini CLI, plus `npx skills` for everything else. The plugin form updates itself; the `skills.sh` form copies editable files into your project. Pick one, because installing both gives you every skill twice. After installing, run `/setup-matt-pocock-skills` once; it asks which issue tracker you use. The takeaway for us: skills do not have to be tied to one agent, and the README even shows how to pin a version to a full commit SHA.
- **Tech stack**: Markdown skill files with a little Shell, distributed through each agent's plugin mechanism
- **Difficulty**: Low — one plugin install command plus one setup run.

---

### heygen-com/hyperframes ★ 109.5k

[GitHub](https://github.com/heygen-com/hyperframes)　·　Apache-2.0

- **What it is**: An open-source AI video editor with the tagline "write HTML, render MP4". You can edit your own footage or remake an existing video with Claude Code, Codex or its own Studio desktop app.
- **Why it matters**: The video is HTML, which agents already write and edit well, so you do not have to teach them a separate timeline format. The README also offers a no-install browser trial and downloads for Mac, Windows and Linux. Note that HeyGen leads the project, and the terms of the Studio app and the hosted trial are not the same as the open-source core's license.
- **Tech stack**: HTML compositions, Node.js 22.19 or later, npm package `hyperframes`
- **Difficulty**: Medium — needs Node 22.19+, and custom scenes need HTML and animation skills.

---

### BitterSecurity/Decepticon ★ 18.9k

[GitHub](https://github.com/BitterSecurity/Decepticon)　·　Python

- **What it is**: An autonomous penetration agent for red teams. It starts a full set of services locally with Docker Compose, then drops you into a terminal CLI.
- **Why it matters**: It is not a single script. The core services are LiteLLM, PostgreSQL, Neo4j, LangGraph and a sandbox, and specialist tools such as BloodHound CE, Sliver C2 and Ghidra start only on demand. The README also announces a self-hosted web workspace where you can watch the agents drive a terminal and browser. Use this kind of tool only in environments you are authorized to test. The README says the current OSS installer includes only the terminal CLI and the Docker Compose stack; the desktop app and web workspace are not part of it yet.
- **Tech stack**: LangGraph, LiteLLM, PostgreSQL, Neo4j, Docker Compose
- **Difficulty**: High — needs Docker, a model provider and key, and confirmed authorization to test.

## Notable Releases

### Pydantic AI v2.82.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.82.0)

- **Key changes**: A new `user_id` run argument says which end user a run is for. `DynamicCapability(per_run_step=True)` lets on-demand capabilities change during a run. `pydantic-evals` adds `EvaluationReport.assert_passed()` and an opt-in `pytest.mark.eval` plugin. When tool or output retries run out, the agent now raises `ToolRetriesExceeded` or `OutputRetriesExceeded`.
- **Breaking changes**: Yes. Background compaction is removed from `FallbackCompaction` and Pax with no alias, so passing `background_start` and similar arguments raises `TypeError`. `InstructionDeltaPart.authority` is now read-only; set `source=` instead. Harness arguments such as `SubAgents(tool_retries=)` are renamed, with the old names kept as deprecated aliases, and the renamed timeouts are in seconds.
- **What to do**: If you use background compaction, call `agent.compact_history()` between runs instead. If a custom `before_tool_execute` hook reads `args['timeout_seconds']`, read `timeout`.

---

### Claude Code v2.1.352

[Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.352)

- **Key changes**: `/code-review --stack` reviews a branch and the branches it is stacked on in one run, with findings grouped by branch; with `--comment`, each finding goes to its own branch's pull request. Settings files can now set deny and ask rules on a single parameter of an MCP tool, such as `mcp__github__create_pull_request(repo:acme*)`. A new `pluginRedirects` managed setting lets an organization move users from a plugin to a vetted copy.
- **Breaking changes**: None listed. The release also fixes several regressions since 2.1.349, such as git commands prompting every time when the home folder is itself a git repository.
- **What to do**: If you use stacked PRs, try `--stack`. Teams that manage MCP permissions can now narrow rules to the parameter level instead of allowing or blocking a whole tool.

## Takeaway

I assumed skills would split into incompatible formats, one per agent vendor. mattpocock/skills supports five install paths from a single repo, which suggests distribution is converging on "one repo, many plugin marketplaces". Claude Code narrowing MCP permission rules to a single parameter on the same day points the same way for governance: from the tool level down to the parameter level.

## References

- [GitHub Trending (today)](https://github.com/trending?since=daily)
- [GitHub: mattpocock/skills (install paths, setup flow and design intent)](https://github.com/mattpocock/skills)
- [GitHub: heygen-com/hyperframes (HTML video editing and license)](https://github.com/heygen-com/hyperframes)
- [GitHub: BitterSecurity/Decepticon (core services, installer contents and usage limits)](https://github.com/BitterSecurity/Decepticon)
- [GitHub Release: Pydantic AI v2.82.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.82.0)
- [GitHub Release: Claude Code v2.1.352](https://github.com/anthropics/claude-code/releases/tag/v2.1.352)
