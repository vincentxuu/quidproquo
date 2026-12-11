---
title: "Tool of the Day | Maiyulao CAD — an MCP server that lets agents read DWG drawings without AutoCAD"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: en
description: "A pure-Rust DWG/DXF engine and MCP server: no AutoCAD or ODA File Converter needed, so an agent can read drawings as structured JSON, measure areas, diff revisions and export PDFs"
tldr: "Maiyulao CAD is a pure-Rust DWG/DXF engine with an MCP server whose default profile exposes 7 tools, so an agent can read text, dimensions, layers and areas from a drawing without AutoCAD or screenshots. Install: download the single binary from GitHub Releases and run maiyulao-cad mcp. The project went public on Dec 9 and shipped a dozen releases that day, so try it on non-confidential drawings first."
series:
  name: "AI Tool of the Day"
  order: 103
---

> :globe: [中文版](/posts/daily/2026-12-09-tool-maiyulao-cad)

## Tool info

| Item | Value |
|---|---|
| Name | Maiyulao CAD (卖鱼佬看图王, `maiyulao-cad`) |
| Type | MCP server + CLI (DWG/DXF reading, quantity takeoff, drawing review) |
| GitHub | [daugf2527/maiyulao-cad](https://github.com/daugf2527/maiyulao-cad) |
| Stars | 26 (created 2026-12-09, GitHub API) |
| Language | Rust (with Python and Node.js wrappers) |
| License | MIT (its DWG parsing dependency acadrust is MPL-2.0) |
| Install | Download the archive for your platform from [GitHub Releases](https://github.com/daugf2527/maiyulao-cad/releases) (latest v8.0.2) |

## What problem it solves

You want an agent to help with engineering drawings: count the valves on a floor plan, compute the net area of a room, find what changed between two revisions. The usual blocker is the `.dwg` file itself. DWG is Autodesk's binary format. The common open-source route is to convert it to DXF with ODA File Converter and then process it with ezdxf, which means installing a separate converter. The other route is to screenshot the drawing for a vision model, but the model misreads small text and guesses areas, and you can't trace its numbers back to anything.

Maiyulao CAD parses DWG (the README claims R12 through R2018 and later) and DXF directly in Rust, and hands the agent text, dimensions, tables, layers and expanded blocks as JSON. It ships a stdio MCP server whose default `core` profile exposes only 7 tools: `cad_inspect`, `cad_query`, `cad_measure`, `cad_render`, `cad_audit`, `cad_diff` and `cad_annotate`. The agent calls `cad_inspect` for a compact summary, then `cad_query` to pull entities by bounding box or layer. The numbers come from the drawing's geometry, not from a guess at a screenshot.

It suits architecture, MEP, civil and mechanical teams that handle DWG files every day, and developers prototyping "AI drawing review" or automated quantity takeoff. The README and examples lean on Chinese drafting conventions (GBK text, TianZheng `TCH_*` objects), so teams with drawings in other locales should test fonts and encodings themselves.

```diagram
title: An agent can get checkable numbers from DWG without touching AutoCAD
desc: A coding agent calls maiyulao-cad over stdio MCP. maiyulao-cad reads the DWG/DXF file directly and returns structured JSON, rendered images and vector files, or saves a new drawing with review markup.
caption: Simplified, based on the daugf2527/maiyulao-cad README and skills/maiyulao-cad/SKILL.md (2026-12-09); the extra aec/mcad profile tools and the Python and Node.js wrappers are omitted.
---
<svg viewBox="0 0 640 288">
  <path class="dg-line" d="M152 132H216" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M310 228V184" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M404 108H420Q428 108 428 100V54Q428 46 436 46H452" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M404 132H452" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M404 156H420Q428 156 428 164V210Q428 218 436 218H452" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="16" y="100" width="136" height="64" rx="6"/>
  <text class="dg-label" x="84" y="122" text-anchor="middle" dominant-baseline="central">Coding agent</text>
  <text class="dg-sub" x="84" y="142" text-anchor="middle" dominant-baseline="central">e.g. Claude Code</text>

  <rect class="dg-box dg-box--accent" x="216" y="80" width="188" height="104" rx="6"/>
  <text class="dg-label" x="310" y="108" text-anchor="middle" dominant-baseline="central">maiyulao-cad mcp</text>
  <text class="dg-sub" x="310" y="132" text-anchor="middle" dominant-baseline="central">core profile: 7 tools</text>
  <text class="dg-sub" x="310" y="154" text-anchor="middle" dominant-baseline="central">single Rust binary</text>

  <rect class="dg-box dg-box--store" x="240" y="228" width="140" height="48" rx="6"/>
  <text class="dg-label" x="310" y="252" text-anchor="middle" dominant-baseline="central">DWG/DXF file</text>

  <rect class="dg-box" x="452" y="16" width="172" height="60" rx="6"/>
  <text class="dg-label" x="538" y="36" text-anchor="middle" dominant-baseline="central">Structured JSON</text>
  <text class="dg-sub" x="538" y="58" text-anchor="middle" dominant-baseline="central">text, dims, layers, areas</text>

  <rect class="dg-box" x="452" y="102" width="172" height="60" rx="6"/>
  <text class="dg-label" x="538" y="122" text-anchor="middle" dominant-baseline="central">Images and vectors</text>
  <text class="dg-sub" x="538" y="144" text-anchor="middle" dominant-baseline="central">JPEG, PDF, SVG</text>

  <rect class="dg-box" x="452" y="188" width="172" height="60" rx="6"/>
  <text class="dg-label" x="538" y="208" text-anchor="middle" dominant-baseline="central">New DXF/DWG</text>
  <text class="dg-sub" x="538" y="230" text-anchor="middle" dominant-baseline="central">review clouds, source kept</text>

  <text class="dg-edge" x="184" y="118" text-anchor="middle" dominant-baseline="central">stdio</text>
  <text class="dg-edge" x="300" y="206" text-anchor="end" dominant-baseline="central">parses directly</text>
</svg>
```

## Quick start

### Install

```bash
# Recommended: download the archive for your platform from Releases, check it against SHA256SUMS.txt on the same page, then extract
# https://github.com/daugf2527/maiyulao-cad/releases
maiyulao-cad doctor        # self-check the engine and system CJK fonts

# The README also offers a one-liner (fetches the latest release and verifies SHA-256; read the script before running it)
curl -fsSL https://raw.githubusercontent.com/daugf2527/maiyulao-cad/main/install.sh | sh
```

### Basic usage

First confirm on the command line that it can read your drawing:

```bash
maiyulao-cad inspect drawing.dwg --preview preview.jpg --grid --json   # structural summary + preview with a coordinate grid
maiyulao-cad search drawing.dwg "C30" --json                           # text search, returns croppable bounding boxes
maiyulao-cad loops drawing.dwg --min-area 1.0 --json                   # closed regions, areas and the text inside them
maiyulao-cad diff v1.dwg v2.dwg --pdf redline.pdf                      # compare two revisions, output a revision-cloud PDF
```

Then register it as an MCP server (any MCP client that supports stdio works):

```json
{
  "mcpServers": {
    "maiyulao-cad": { "command": "maiyulao-cad", "args": ["mcp"] }
  }
}
```

### Advanced: switch domain profiles

```bash
maiyulao-cad mcp --profile aec    # 7 core tools + cad_axes, cad_cross_check, cad_overlay_check (axis grids, door/window schedule reconciliation, multi-discipline clashes)
maiyulao-cad mcp --profile mcad   # 7 core tools + cad_pmi (GD&T, fits, threads, roughness)
```

In Claude Code you can also install it as a plugin, which brings along the repo's `skills/maiyulao-cad` drawing-reading workflow:

```bash
claude plugin marketplace add daugf2527/maiyulao-cad
claude plugin install maiyulao-cad@maiyulao-cad
```

## Compared with existing tools

| | Maiyulao CAD | ODA File Converter + ezdxf | PKU-l/cad-mcp | Screenshots to a vision model |
|---|---|---|---|---|
| No AutoCAD required | ✓ | ✓ | ✗ (needs AutoCAD 2025) | ✓ |
| Reads DWG without a separate converter | ✓ | ✗ (DWG must be converted to DXF first) | ✓ (AutoCAD opens the file) | ✓ |
| Built-in MCP server | ✓ | ✗ | ✓ | ✗ |
| Draws and edits inside AutoCAD | ✗ (only saves a new annotated file) | Can write DXF | ✓ | ✗ |
| Numbers traceable to drawing geometry | ✓ | ✓ | ✓ | ✗ |
| Platforms | Windows/macOS/Linux/Android | Cross-platform | Windows only | Cross-platform |

In short: for reading drawings, takeoff and revision diffs, pick Maiyulao CAD; to let an agent operate AutoCAD and draw, pick cad-mcp; if you already have a Python pipeline and mostly DXF files, ezdxf is still the most mature option.

## Caveats

- **Versions move very fast**: the repo went public early on Dec 9 with v6.3.1 as its first commit and reached v8.0.2 the same day. The CHANGELOG and Cargo.toml on `main` already say 9.0.0, while Releases stops at 8.0.2. The README also mentions "15 MCP tools" in one place, which doesn't match SKILL.md's "7 tools by default in core". Tool names and parameters may still change, so pin a version before wiring it into automation.
- **Performance numbers are self-reported**: the README's "901 of 901 drawings passed" and "8.7× faster than the legacy stack" have not been reproduced by a third party, and I did not run it locally. Run `inspect` on one or two of your own drawings first and check the numbers against the original software.
- **Not on PyPI or npm yet**: the README shows `pip install maiyulao-cad` and `npm install -g maiyulao-cad`, but at the time of writing neither registry has the package. Install from Releases or from GitHub source. Also note that its DWG parsing dependency [acadrust](https://github.com/hakanaktt/acadrust) is MPL-2.0, which matters if you bundle it into a commercial product.

## Takeaway

I used to think an agent could look at engineering drawings in only two ways: screenshots for a vision model, or remote-controlling AutoCAD. Maiyulao CAD takes a third path and parses DWG into queryable geometry, so the agent asks "which entities are inside this box, and what is the area" and gets answers traceable to coordinates in the file. If the format parser is thorough enough, an MCP tool can turn a closed industry file format into a data source the agent can check its own work against.

## References

- [daugf2527/maiyulao-cad — GitHub (README, LICENSE)](https://github.com/daugf2527/maiyulao-cad)
- [maiyulao-cad Releases (v8.0.2 binaries for each platform, SHA256SUMS)](https://github.com/daugf2527/maiyulao-cad/releases/tag/v8.0.2)
- [maiyulao-cad CHANGELOG (changes from v6.3 to 9.0.0)](https://github.com/daugf2527/maiyulao-cad/blob/main/CHANGELOG.md)
- [maiyulao-cad skills/maiyulao-cad/SKILL.md (MCP profiles and tool list)](https://github.com/daugf2527/maiyulao-cad/blob/main/skills/maiyulao-cad/SKILL.md)
- [hakanaktt/acadrust — GitHub (Rust DWG/DXF parsing library, MPL-2.0)](https://github.com/hakanaktt/acadrust)
- [ezdxf docs: ODA File Converter add-on (DWG to DXF)](https://ezdxf.readthedocs.io/en/stable/addons/odafc.html)
- [PKU-l/cad-mcp — GitHub (an MCP server that reads and writes drawings through an AutoCAD 2025 plugin)](https://github.com/PKU-l/cad-mcp)
- [maiyulao-cad — Glama MCP server directory](https://glama.ai/mcp/servers/daugf2527/maiyulao-cad)
- [MCP specification: Tools (2025-06-18)](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)
