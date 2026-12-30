---
title: "Tool of the Day: Blood Browser — a 26 MB headless browser with no Chromium and a built-in MCP server"
date: 2026-12-28
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: en
description: "Blood Browser is a headless browser Context.dev wrote from scratch in the Blood language: MIT-licensed, one 26 MB binary, works with Playwright, Puppeteer, Selenium and MCP. Benchmarks are the vendor's own; I only read the README and did not run it."
tldr: "Blood Browser is a headless browser with no Chromium inside, shipped as one 26 MB file that outputs HTML, Markdown, screenshots and PDFs and doubles as an MCP server for Claude Code. Try it: npx -y @context-dot-dev/blood-browser html example.com. The performance numbers are the vendor's own and the project says it has had no security audit. I only read the README and did not run it."
series:
  name: "AI Tool of the Day"
  order: 112
---

> :globe: [中文版](/posts/daily/2026-12-28-tool-blood-browser)

## Tool Info

| Item | Value |
|---|---|
| Name | Blood Browser (context-dot-dev/blood-browser) |
| Type | CLI / headless browser (with MCP server, CDP and WebDriver servers) |
| GitHub | [context-dot-dev/blood-browser](https://github.com/context-dot-dev/blood-browser) |
| Stars | About 2,100 (the figure explainx saw on 2026-12-27; the GitHub page text I fetched had no star count and I did not confirm it through the API) |
| Language | Blood (which its authors call an early pre-alpha language) |
| License | MIT (per the README and its LICENSE link; fonts and other third-party files carry their own terms) |
| Install | `npx -y @context-dot-dev/blood-browser html example.com` |

## What problem does it solve?

When an agent reads a web page, a headless Chromium usually sits behind it. It has to be downloaded, and it eats memory: crawling a few hundred pages means a process measured in gigabytes. In small containers, in CI, or on a machine running many agents, that cost is easy to feel.

Blood Browser skips Chromium. According to the README and project site, the HTML, CSS, layout, text, painting and JavaScript engines were all written by Context.dev in the Blood language and compiled to one 26 MB native binary. No other browser is linked or launched. It runs the page's JavaScript first, then returns HTML, Markdown, links, screenshots, PDFs, or JSON pulled out with CSS selectors.

It fits large crawls, agents that need a "read this page" tool in a tiny environment, and teams that want to keep their Playwright, Puppeteer or Selenium scripts and swap only the backend. It does not fit video or audio playback, getting past bot blockers, or very heavy web apps.

## Quick start

### Install

```bash
# With Node, nothing to install
npx -y @context-dot-dev/blood-browser html example.com

# Installer for Linux (x64 with AVX2, or Arm64) and Apple-silicon Macs
# Read the script before piping it to a shell
curl -fsSL https://raw.githubusercontent.com/context-dot-dev/blood-browser/main/install.sh | sh
```

The README also lists a Docker image (`ghcr.io/context-dot-dev/blood-browser`) and an experimental Windows x64 build. For the full CLI on Windows it suggests WSL or Docker; Intel Macs use Docker.

### Basic use

```bash
blood-browser markdown example.com                      # clean Markdown, ready for a prompt
blood-browser links example.com                         # list the links
blood-browser extract example.com --spec '{"about":"p"}'  # pull data with CSS selectors
blood-browser screenshot example.com --full-page -o page.png
```

To use it as an MCP server in Claude Code or Codex, the README gives:

```bash
claude mcp add blood-browser -- "$(command -v blood-browser)" mcp
codex mcp add blood-browser -- "$(command -v blood-browser)" mcp
```

### Advanced use

Keep your existing script and change only the connection line:

```js
// Start first: blood-browser serve --cdp
import { chromium } from 'playwright-core';

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const page = await browser.newPage();
await page.goto('https://example.com');
console.log(await page.title());
await browser.close();
```

Puppeteer also uses `serve --cdp`; Selenium uses `serve --webdriver`.

## How it compares

The table follows the README, not my own testing. The performance rows are Context.dev's measurements against `chrome-headless-shell` 151.

| | Blood Browser | headless Chromium |
|---|---|---|
| Size on disk | 26 MB | 273 MB |
| Memory to crawl 933 pages | 29 MB | 1,011 MB |
| Time to crawl 933 pages | 3.8 s | 14.5 s |
| 100 runs of a Puppeteer script | 0.58 s | 4.4 s |
| Playwright / Puppeteer / Selenium | Yes (CDP and WebDriver) | Native |
| Audio and video playback | No | Yes |
| Security audit | None | Heavily scrutinized for years |

The README itself says the gap is widest on light pages, shrinks on heavy sites, and that Chrome wins in some cases.

## Watch out for

- **No security audit.** The README tells you not to open untrusted pages on a machine that holds secrets. The Blood language's own README says its cryptography and TLS are unaudited, and a Show HN commenter asked how TLS is handled; when I read the thread there was no reply. Think hard before pointing it at arbitrary pages.
- **Keep the CDP port private.** `serve` listens on 9222, and the Docker example sets `BLOOD_BROWSER_TOKEN`. The README says to choose your own token and never expose the port to the internet. A CDP port without a token hands the browser to anyone who can reach it.
- **Check compatibility first.** Supporting Playwright does not mean every feature works. The README links "What works and what doesn't" and "How close it gets to Chrome." Tests of layout, fonts or CSS edge cases are the most likely to differ.
- **Bot blockers still block it.** The README says it uses its own name and does not disguise itself.
- **New project, newer language.** The Blood README calls itself pre-alpha with no backward compatibility before 1.0.
- **Not tested.** Everything above comes from the README and explainx's write-up. I did not run the tool or rerun the benchmarks.

## Takeaway

I used to assume "give the agent a browser" meant "launch a Chromium," with a fixed cost. The point of Blood Browser is not just speed; it treats the browser itself as a replaceable part. As long as it speaks CDP and MCP, agents and scripts do not need to know what is behind it. The price is an unaudited engine whose compatibility you must verify yourself.

## References

- [GitHub: context-dot-dev/blood-browser (README: install, commands, integrations, benchmarks, limits, license)](https://github.com/context-dot-dev/blood-browser)
- [explainx: Blood Browser overview (star count, Show HN discussion, security concerns)](https://explainx.ai/blog/blood-browser-context-dev-26mb-headless-browser-no-chromium-december-2026)
- [GitHub: anomalyco/blood (Blood language README, early pre-alpha notice)](https://github.com/anomalyco/blood)
- [This site: Tool of the Day, Sidehands (2026-12-24)](/posts/daily/2026-12-24-tool-sidehands-en)
