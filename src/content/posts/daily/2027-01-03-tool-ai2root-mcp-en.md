---
title: "Tool of the Day | ai2root-mcp — Let Your Agent Look Up CVE, KEV and EPSS Data for AI Components"
date: 2027-01-03
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: en
description: "ai2root-mcp is a read-only MCP server that lets an agent look up CVEs, CISA KEV status, EPSS scores and patch state for AI components such as Ollama, vLLM and LangChain. The project is two days old with 67 stars; this post is based on the README and package.json only, with no hands-on run."
tldr: "ai2root-mcp is a read-only MCP server that maps CISA KEV, EPSS and CVE data onto AI components, so an agent can answer whether the Ollama or vLLM you run has vulnerabilities that are already being exploited. Install: claude mcp add ai2root -- npx -y github:AI2ROOT/ai2root-mcp. It matches at the component level and does not check the version you actually installed. The project is brand new and this post did not run it."
series:
  name: "AI Tool of the Day"
  order: 115
---

> :globe: [中文版](/posts/daily/2027-01-03-tool-ai2root-mcp)

## Tool info

| Item | Value |
|---|---|
| Name | ai2root-mcp (AI2ROOT/ai2root-mcp) |
| Type | MCP server (stdio, all tools read-only) |
| GitHub | [AI2ROOT/ai2root-mcp](https://github.com/AI2ROOT/ai2root-mcp) |
| Stars | 67 (from search results on 2027-01-03; the repo was created 2027-01-01) |
| Language | JavaScript (ES module, Node.js 18+; inferred from package.json because the GitHub page shows no language breakdown) |
| License | MIT (server code only; the README says the catalog data, the AI2ROOT name and the mapping and scoring logic are not covered) |
| Version | 0.2.1 in package.json; GitHub Releases is empty |
| Install | `claude mcp add ai2root -- npx -y github:AI2ROOT/ai2root-mcp` |

## What problem does it solve?

You run Ollama, vLLM or n8n on your own machines, and you have built a few agents with LangChain. One day the news says an AI inference framework has a remote-code-execution bug. You want three answers: is it being exploited, how likely is exploitation, and is there a patched version of my component? To get them you bounce between NVD, CISA KEV and FIRST EPSS and cross-reference by hand.

ai2root-mcp turns that chore into a tool call. It sits on a catalog maintained by AI2ROOT. According to the README, the sources are NVD and CVE.org (vulnerability records), CISA KEV (vulnerabilities known to be exploited), FIRST EPSS (exploitation probability) and OSV (open-source advisories). AI2ROOT then maps each CVE to a "component" such as ollama, vllm or langchain. Ask the agent "Which vulnerabilities affect Ollama?" and it calls the tools and returns CVEs, severity, KEV status, EPSS and patch state.

It fits people who maintain self-hosted AI services and want a quick inventory before a weekly review or a deployment: which of my components have vulnerabilities that attackers are already using? It tells you which notable CVEs a component has had. It does not tell you whether your machine is affected today.

## Quick start

### Install

```bash
# Claude Code
claude mcp add ai2root -- npx -y github:AI2ROOT/ai2root-mcp
```

For Claude Desktop and Cursor, add the same npx command under `mcpServers` in the config file:

```json
{
  "mcpServers": {
    "ai2root": {
      "command": "npx",
      "args": ["-y", "github:AI2ROOT/ai2root-mcp"]
    }
  }
}
```

The README says VS Code (`.vscode/mcp.json`, type `stdio`) and other stdio clients such as Windsurf, Continue and Cline work with the same command. Claude Desktop also has a `.mcpb` bundle that needs no separate Node install.

### Basic usage

The agent gets six read-only tools:

- `ai2root_catalog_stats`: catalog totals, severity and year distribution, most common AI components
- `ai2root_search_cves`: search by keyword, severity, KEV status, AI relevance, year or component
- `ai2root_get_cve`: details for one CVE, including KEV, EPSS, CVSS, patch state and mapped components
- `ai2root_recent_kev`: the newest CISA KEV entries, optionally limited to the AI stack
- `ai2root_component_cves`: CVEs mapped to one component key
- `ai2root_scan_components`: CVE and KEV counts for up to five components at once (the README lists three free scans, then Pro)

Example prompts from the README:

```text
Which vulnerabilities affect Ollama?
Compare the KEV exposure for vllm, langchain and n8n.
```

### Advanced usage

To point at a self-hosted instance instead of the public API, set the `AI2ROOT_API_BASE` environment variable. The README also says it treats CVE text as untrusted data and does not fetch reference URLs. That is reassuring when an agent reads vulnerability descriptions, but no third party has verified it. Treat the output as a lead, not a conclusion.

## How it compares

| | ai2root-mcp | Manual NVD / KEV / EPSS lookup | Dependency scanners (e.g. OSV-Scanner) |
|---|---|---|---|
| Callable by an agent | ✓ | ✗ | Needs a wrapper |
| Combines KEV and EPSS | ✓ | You cross-reference by hand | Depends on the tool |
| Works per AI component | ✓ (AI2ROOT's own mapping) | ✗ | ✗ (per package) |
| Checks the version you installed | ✗ | ✗ | ✓ |
| Data independently verifiable | Check back against NVD / KEV | ✓ | ✓ |

The difference is granularity. A dependency scanner tells you whether the version in your project has a vulnerability. ai2root-mcp tells you which notable vulnerabilities a component has had overall. The first belongs in CI; the second is closer to an intelligence lookup for an agent.

## Caveats

- **Component-level matching only.** The README says it does not check installed versions, configuration or reachability. A CVE hit does not mean you are affected, and no hit does not mean you are safe.
- **Mappings can be wrong.** The README says CPE and OSV matches are stronger than matches based only on summary text. For anything important, confirm against NVD or the vendor advisory.
- **New project, no SLA.** The GitHub page shows 2 commits and no releases, and the public API may rate-limit or change. The README also states it is not affiliated with MITRE, NIST, CISA, FIRST or OSV.
- **Some features have a quota.** `ai2root_scan_components` is marked Pro after three free scans. Check the README for details.
- **This post did not run the tool.** The tool list and behavior come from the README and package.json; output quality is unverified.

## Takeaway

I assumed checking whether an AI component has exploited vulnerabilities meant comparing three websites by hand. This project collapses that into one agent tool call. What it answers is component-level intelligence, not the state of your machine, and the two need to be kept apart.

## References

- [AI2ROOT/ai2root-mcp (GitHub README)](https://github.com/AI2ROOT/ai2root-mcp): tool list, install steps, data sources, limits and license notes
- [ai2root-mcp package.json](https://raw.githubusercontent.com/AI2ROOT/ai2root-mcp/main/package.json): version 0.2.1, MIT, Node.js 18+, dependencies
- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog): the KEV list itself
- [FIRST EPSS](https://www.first.org/epss/): exploitation probability scores
- [OSV](https://osv.dev/): open-source vulnerability database
- [NVD](https://nvd.nist.gov/): CVE records and CVSS
