---
title: "AI Agent GitHub Digest — 2026-12-20"
date: 2026-12-20
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, mcp, local-inference]
lang: en
description: "Today's trending projects reach an agent into three places: big local models, 3D software, and verifiable shared knowledge, while Claude Code lets MCP servers ship skills."
tldr: "antirez's ds4 runs DeepSeek 4 Flash locally on Macs, DGX Spark and Strix Halo; mcp-for-blender switched to GPL-3.0 from 2.4.0; knolo-core packs knowledge into digest-pinned images; Claude Code v2.1.353 makes skills from MCP servers generally available."
series:
  name: "AI Agent GitHub Digest"
  order: 127
---

> :globe: [中文版](/posts/daily/2026-12-20-ai-agent-github-digest)

## Today's highlight

One thread runs through today's list: an agent's "hands" are reaching in different directions. antirez's ds4 pulls big models back onto your own machine, mcp-for-blender lets an LLM drive 3D software, and knolo-core lets agents share knowledge while verifying which copy was used. Claude Code now lets an MCP server ship skills directly, so tools and skills are starting to share one distribution path.

## Trending Repos

### antirez/ds4 ★ 24.8k (+75)

[GitHub](https://github.com/antirez/ds4)　·　C　·　see the repo's LICENSE (keeps the GGML authors' copyright notice)

- **What it is**: A local inference engine written for DeepSeek 4 Flash/PRO, with a few other models such as GLM and Qwen, and Metal, CUDA and ROCm backends.
- **Why it matters**: It is not a llama.cpp fork and does not link GGML, but it reuses some quantization formats and kernel code and credits them explicitly. Target machines are 128 GB laptops and 256/512 GB workstations; when memory runs short it can stream from SSD, and two Macs can run tensor parallelism over RDMA. The author labels it beta quality and says it changes fast.
- **Tech stack**: C + Metal/CUDA/ROCm kernels
- **Difficulty**: High — you need a large-memory machine and a fast SSD, and should read docs/MODELS.md for downloads and memory needs first

---

### ahujasid/mcp-for-blender ★ 40.1k (+197)

[GitHub](https://github.com/ahujasid/mcp-for-blender)　·　Python　·　GPL-3.0-or-later (from 2.4.0; MIT up to 2.3.4)

- **What it is**: A community project that lets any MCP client (Claude Desktop, Cursor and others) control a Blender scene through an add-on. It is not affiliated with the Blender Foundation.
- **Why it matters**: The package was renamed from `blender-mcp` to `mcp-for-blender`, and old setups keep working. More important, the license moved from MIT to GPL, so re-check before embedding or redistributing it in your own product. Telemetry by default is an anonymous usage record only; prompts and scene data need explicit opt-in, and `DISABLE_TELEMETRY=true` turns it all off.
- **Tech stack**: Python MCP server + Blender add-on, launched with uvx
- **Difficulty**: Low — one install script; if you would rather read the script first, set it up manually with uv

---

### HiveForensics-AI/knolo-core ★ 361 (+12)

[GitHub](https://github.com/HiveForensics-AI/knolo-core)　·　JavaScript　·　see the repo's LICENSE

- **What it is**: A framework for agents to share knowledge: pack it into a portable Knowledge Image, pin it by digest, mount it locally, and get a receipt id and state root back from each query.
- **Why it matters**: The star count is small, so treat it as a design example. It deliberately calls no model and needs no vector database, and its docs say a receipt is an integrity check, not proof that a claim is true. That boundary is more honest than most "verifiable" pitches.
- **Tech stack**: Knowledge Image + content-addressed lockfile + read-only stdio MCP server (`@knolo/mcp`)
- **Difficulty**: Medium — pin the image and write a config file, then register it with `claude mcp add`

---

### openai/plugins ★ 12.2k (+434)

[GitHub](https://github.com/openai/plugins)　·　JavaScript　·　see the repo's LICENSE

- **What it is**: OpenAI's collection of Codex plugin examples. Each plugin has its own folder with a required `.codex-plugin/plugin.json` and optional skills, MCP config, agents and hooks.
- **Why it matters**: It shows the "plugin = skills + MCP + hooks" packaging shape, with examples for Figma, Notion, Expo, Netlify, Remotion and more. It is most useful as a structural comparison with Claude Code plugins.
- **Tech stack**: Plugin manifest + skills + `.mcp.json`
- **Difficulty**: Low — just read it as a reference; installing goes through the Codex plugin marketplace

## Notable Releases

### Claude Code v2.1.353

[Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.353)

- **Key changes**: Skills from MCP servers are generally available; `claude -p --output-format json` gains `earlier_results`, the answers of earlier turns when background work starts another turn; new retirement warnings for Opus 4.1 (Bedrock on 2027-01-08, already retired on Vertex on 2026-09-14).
- **Breaking changes**: None
- **What it means for you**: If you write MCP servers, you can ship usage guidance as a skill alongside them. If you still use Opus 4.1, switch with `/model`.

---

### LangGraph prebuilt 1.2.0 (with langgraph 1.3.5)

[Release Notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.5)

- **Key changes**: `ToolNode` now passes the name of the tool call in the config it runs the tool with.
- **Breaking changes**: None listed in the release notes
- **What it means for you**: Worth upgrading if you route callbacks or traces per tool call; otherwise no rush.

## Takeaway

I used to think running big models locally meant installing llama.cpp. ds4 shows it forking into engines tuned for a single model family, at the cost of fewer supported models and fast churn. The other surprise is mcp-for-blender: a popular MCP project can change license mid-life, so check the license that matches the version you use, not the badge at the top of the README.

## References

- [GitHub Trending daily archive (jastfan/github-trending, 2026-12-19)](https://github.com/jastfan/github-trending/blob/main/archives/2026-12/2026-12-19.md)
- [GitHub: antirez/ds4 (supported hardware, models and status)](https://github.com/antirez/ds4)
- [GitHub: ahujasid/mcp-for-blender (install, telemetry and license)](https://github.com/ahujasid/mcp-for-blender)
- [GitHub: HiveForensics-AI/knolo-core (Knowledge Image and MCP usage)](https://github.com/HiveForensics-AI/knolo-core)
- [GitHub: openai/plugins (Codex plugin structure)](https://github.com/openai/plugins)
- [GitHub Release: Claude Code v2.1.353](https://github.com/anthropics/claude-code/releases/tag/v2.1.353)
- [GitHub Release: LangGraph 1.3.5 and prebuilt 1.2.0](https://github.com/langchain-ai/langgraph/releases/tag/1.3.5)
