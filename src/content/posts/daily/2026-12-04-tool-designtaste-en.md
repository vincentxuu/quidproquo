---
title: "Tool Pick｜DesignTaste — give your agent real websites to look at before it designs anything"
date: 2026-12-04
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: en
description: "DesignTaste is an open-source, zero-auth MCP server with 274+ curated websites as visual references, so agents like Cursor or Claude Code can check real examples before generating a UI instead of guessing from adjectives in the prompt"
tldr: "DesignTaste is an open-source, zero-auth MCP server with 274+ curated websites as visual references. Install: add https://designtaste.wtf/api/mcp/ to your MCP config, no account or API key needed. It fixes the problem of agents designing UIs from vague adjectives like 'clean' or 'modern' and defaulting to the same generic SaaS template."
series:
  name: "AI Tool of the Day"
  order: 98
---

> :globe: [中文版](/posts/daily/2026-12-04-tool-designtaste)

## Tool Info

| Field | Value |
|---|---|
| Name | DesignTaste |
| Type | MCP server |
| GitHub | [ethanplusai/designtaste](https://github.com/ethanplusai/designtaste) |
| Stars | 23 (about a day old) |
| Language | JavaScript |
| License | MIT |
| Install | Point at the remote MCP: `https://designtaste.wtf/api/mcp/` (no account, no API key) |

## What problem it solves

Have you asked an agent for "a clean, modern landing page" and gotten the same template back nine times out of ten — centered headline, gradient button, a three-column feature grid? The model isn't bad at writing CSS. The problem is that words like "clean" and "modern" carry almost no information; without a concrete visual reference to anchor to, the agent falls back to whatever is most common in its training data.

DesignTaste reframes this: show the agent real websites instead of handing it adjectives. It maintains a hand-curated database of 274+ websites across 8 categories, each with editorial notes on what the site does well and when it's a good reference. That database sits behind a Streamable HTTP MCP server that needs no account and no API key. An agent can search for "dark developer-tool landing pages with clean typography," pull up a site's thumbnail and notes, find other sites with a similar visual style, or receive the thumbnail directly as an MCP image block instead of just a text description.

Good fit: pulling a handful of real references before an agent generates or redesigns a UI; or curating a short list of 3–6 sites into a shareable moodboard (a short `dt_xxxxxxxx` ID) to hand to a designer or the next agent session as visual direction.

## Quick start

### Install

No cloning needed — just point at the remote MCP:

```bash
# Claude Code CLI
claude mcp add --transport http designtaste https://designtaste.wtf/api/mcp/

# Codex CLI
codex mcp add designtaste --url https://designtaste.wtf/api/mcp/
```

Cursor / Claude Desktop / Windsurf use a JSON config:

```json
{
  "mcpServers": {
    "designtaste": {
      "url": "https://designtaste.wtf/api/mcp/"
    }
  }
}
```

You only need to clone the repo if you want to run it locally (to modify the code or test offline):

```bash
git clone https://github.com/ethanplusai/designtaste.git
cd designtaste
npm ci --ignore-scripts
npm run dev   # open http://127.0.0.1:4382
```

### Basic usage

Once connected, just ask the agent to query it in your prompt:

```
Search DesignTaste for dark, clean-layout developer-tool landing pages.
Pick 3, explain what they get right about spacing and hierarchy,
then write this page's CSS in that direction.
```

Behind the scenes the agent calls `search_sites` (filter by keyword, category or tag) and `get_site` (pull a site's editorial notes, optionally with its thumbnail).

### Advanced usage: turn your picks into a shareable moodboard

On [designtaste.wtf](https://designtaste.wtf), heart 3–6 sites and click "Create share ID" to get a short ID any agent session can reference later:

```
Use my DesignTaste saved list dt_k8x4m2p9 as the visual
direction for this homepage.
```

The agent calls `get_saved_list` to pull the whole list back in, thumbnails included. It can also go the other way and call `create_saved_list` itself, assembling a shortlist from search results for you to review in the browser.

## How it compares

| | DesignTaste MCP | Adjectives in the prompt | Pasting screenshots manually | Mobbin / Figma Community (no MCP) |
|---|---|---|---|---|
| Agent queries it directly, no manual copy-paste | ✓ | — | ✗ | ✗ |
| Comes with editorial notes on why a site is worth referencing | ✓ | ✗ | ✗ | Rare |
| No account, no API key | ✓ | ✓ | ✓ | ✗ (mostly requires login) |
| Shareable list / moodboard | ✓ (`dt_...` short ID) | ✗ | Manual file sharing | Partial |
| Open source, self-hostable | ✓ | — | — | ✗ |

## Things to watch for

- **Still very new**: about a day old with 23 stars. The database (274+ sites) and category coverage are still growing, so don't expect it to cover every design style or industry yet.
- **The catalog content belongs to someone else**: the README is explicit that "website designs, screenshots, names, logos and trademarks remain the property of their respective creators" — DesignTaste only indexes and annotates them, so check the copyright boundaries yourself before any commercial use.
- **Watch the `submit_site` write tool's permissions**: anyone, including an agent, can push a URL into the review queue. The maintainers say it's rate-limited and validates URLs (blocking private-network targets and redirects), but it's still worth confirming intent before letting an agent call it on its own.
- Self-hosting for a shared, multi-instance saved-list or global popularity ranking needs an Upstash Redis instance; personal use through the remote MCP needs none of that.

## Takeaway

I used to think the only way to get agents to produce well-designed UIs was to stack more and more precise adjectives into the prompt — but adjectives are ultimately an approximation of an average over the model's training data. DesignTaste flips that: instead of describing what good design looks like, it hands the agent real examples plus notes on why they work, so the agent anchors to a concrete reference instead of to the vagueness of language itself.

## References

- [ethanplusai/designtaste — GitHub](https://github.com/ethanplusai/designtaste)
- [DesignTaste Open MCP docs](https://designtaste.wtf/mcp/)
- [DesignTaste homepage](https://designtaste.wtf/)
