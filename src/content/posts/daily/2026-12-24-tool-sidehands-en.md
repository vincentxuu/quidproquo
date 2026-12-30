---
title: "Tool of the Day: Sidehands — Let Agents Drive Windows Apps in the Background Without Taking Your Mouse"
date: 2026-12-24
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: en
description: "Sidehands is an MIT-licensed Windows MCP server that lets agents click and type on a hidden desktop or behind your windows, without moving your mouse or stealing focus. The repo is one day old with 3 stars; I read the README but did not run it."
tldr: "Sidehands is a Windows-only MCP server that lets agents use apps on a hidden desktop without touching your mouse, keyboard or focus. Install: pip install https://github.com/vanhbakaa/sidehands/archive/refs/heads/main.zip, then run sidehands install. The repo is one day old with 3 stars; this post is based on the README only, not on running it."
series:
  name: "AI Tool of the Day"
  order: 111
---

> :globe: [中文版](/posts/daily/2026-12-24-tool-sidehands)

## Tool Info

| Item | Value |
|---|---|
| Name | Sidehands (vanhbakaa/sidehands) |
| Type | MCP server (with a local viewer and CLI) |
| GitHub | [vanhbakaa/sidehands](https://github.com/vanhbakaa/sidehands) |
| Stars | 3 (created 2026-12-23, day two) |
| Language | Python 3.10+ (per the README badge and requirements) |
| License | MIT (per the README and LICENSE page; I could not confirm it through the GitHub API this run) |
| Platform | Windows 10 / 11 |
| Install | `pip install https://github.com/vanhbakaa/sidehands/archive/refs/heads/main.zip`, then `sidehands install` |

## What Problem Does It Solve?

You ask an agent to operate a desktop app. The moment it starts, your mouse is hijacked and a window jumps to the front. You sit and wait, because working on the same PC at the same time is nearly impossible.

Sidehands keeps the agent away from your input devices. According to its README, it reads windows through Windows UI Automation and sends clicks and keys straight to the target window. It says the code never calls `SendInput`, `SetCursorPos` or `SetForegroundWindow`, and that a test enforces this. By default apps run on a separate hidden desktop (a "room"). They can also open on your own desktop behind your windows, or in a new window of your own Chrome, Edge or Brave with your accounts already signed in.

It fits apps that have no API, tasks that need a logged-in browser, and anyone who wants an agent working in the background while they keep working.

## Quick Start

### Install

```bash
# Needs Windows 10/11 and Python 3.10+
pip install https://github.com/vanhbakaa/sidehands/archive/refs/heads/main.zip

# Adds the MCP server and slash commands to every client it finds
# (Claude Code, Codex, Claude Desktop, Cursor, VS Code)
sidehands install
```

To set up one client only, add its name, for example `sidehands install cursor`. Restart the client afterwards. For Claude Code you can also add it by hand:

```bash
claude mcp add --scope user sidehands -- sidehands mcp
```

### Basic Usage

Once installed, ask your agent:

> Use Sidehands to open Character Map and find the code of the « symbol.

The agent gets five tools: `look` (list or read windows), `open` (open an app or page), `act` (up to 40 steps per call), `close`, and `team` (coordinate with other agents or ask you for permission). Buttons are addressed by name, so a whole job often fits in one call. The README example presses 5 + 3 in Calculator:

```json
{
  "app": "Calculator",
  "steps": [
    { "do": "click", "name": "Five" },
    { "do": "click", "name": "Plus" },
    { "do": "click", "name": "Three" },
    { "do": "click", "name": "Equals" }
  ]
}
```

### Advanced Usage

```bash
# Open the viewer: watch agents live, pause them, take over, answer permission requests
sidehands watch

# Call a tool without an MCP client
sidehands call look "{}"
```

The `where` argument of `open` picks where the app runs: `room` (default, hidden desktop), `desktop` (your desktop, behind your windows) or `chrome` (a new window of your own browser). To watch from your phone, `sidehands remote` turns on remote access. By default it uses a Cloudflare quick tunnel and needs `cloudflared`.

## How It Compares

This table is based on how each approach is positioned, not on testing. The Sidehands column comes from its README:

| | Sidehands | Typical computer-use MCP (screenshot plus coordinates) | Browser automation (Playwright etc.) |
|---|---|---|---|
| Takes your mouse and focus | No (per the README) | Usually uses real input | No, but browser only |
| What it can drive | Any Windows app exposing UI Automation | Anything visible on screen | Web pages |
| How it reads the screen | UI elements plus a picture, with a change report after each step | Mostly screenshots | DOM |
| Uses your signed-in accounts | Yes, in your Chrome/Edge/Brave | Depends on the tool | Needs separate profile handling |
| Platform | Windows only | Often cross-platform | Cross-platform |

## Caveats

- **A hidden desktop is not a sandbox.** The README says so directly: apps on it run under your Windows account and can reach your files. Only give agents tasks you would trust them with.
- **Remote access hands over the controls.** A phone signed in through remote access can do anything your agents can do, so treat the sign-in code like a password. The quick tunnel runs through Cloudflare, which the README admits could technically read the traffic. Remote access is off until you turn it on at the PC.
- **Your own browser means your own accounts.** An agent in your Chrome can open any site while signed in as you. You are asked once, and a yes applies from then on. To revoke it, delete `%USERPROFILE%\.sidehands\own-browser`.
- **Documented limits.** Microsoft Store apps cannot run on a hidden desktop. Windows blocks input to apps running as administrator. Some apps only listen to the real mouse, so dragging in the Store version of Paint fails. A click with no visible effect, such as saving a file, can be reported as "nothing changed".
- **Anti-cheat.** The README warns that systems such as Vanguard and ACE may treat Sidehands as cheating and ban your account. The author has not tested it and does nothing to hide from them.
- **The project is one day old.** It was created on 2026-12-23 and has no track record. The README's performance numbers (median click about 200 ms) are the author's own and I did not verify them.
- **Not tested here.** Everything above comes from the README. I did not run it on Windows.

## Takeaway

I used to think of "agents using a computer" as two options: the agent takes over the whole machine, or it only uses services with an API. Sidehands points to a third: the agent works on its own desktop without touching your input devices, and you watch like a security monitor and step in when needed. The question stops being "can the agent use this app" and becomes "how much are you willing to authorize".

## References

- [GitHub: vanhbakaa/sidehands (README: features, install, tools, security, limitations, license)](https://github.com/vanhbakaa/sidehands)
- [GitHub: LICENSE file of sidehands (MIT)](https://github.com/vanhbakaa/sidehands/blob/main/LICENSE)
- [On this site: Tool of the Day, MCPXray (2026-12-22)](/posts/daily/2026-12-22-tool-mcpxray-en)
