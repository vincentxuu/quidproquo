---
title: "Tool of the Day | Trail — a Mac app, CLI and MCP server that lets agents see and drive iOS and Android devices"
date: 2026-12-11
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: en
description: "Trail wraps reading the screen, tapping, typing and screenshots for iOS simulators, Android emulators and real phones into a CLI and an MCP server, so Claude Code or Codex can walk through app flows on its own. Apache-2.0, 21 stars on day two, still 0.x and subject to breaking changes."
tldr: "Trail is a Mac app that bundles a trail CLI and an MCP server so coding agents can read and operate iOS simulators, Android emulators and real phones. Install with brew install --cask ailtonvivaz/tap/trail, then connect it with trail integrations connect claude-code. It needs Apple silicon and macOS 26.3 or later, and as a 0.x project its commands and MCP tool names may change between releases."
series:
  name: "AI Tool of the Day"
  order: 105
---

> :globe: [中文版](/posts/daily/2026-12-11-tool-trail-mobile-device-mcp)

## Tool info

| Item | Value |
|---|---|
| Name | Trail (ailtonvivaz/trail) |
| Type | Mac app + CLI + MCP server |
| GitHub | [ailtonvivaz/trail](https://github.com/ailtonvivaz/trail) |
| Stars | 21 (created 2026-12-09, day two) |
| Language | Swift (inferred from the README build steps) |
| License | Apache-2.0 |
| Install | `brew install --cask ailtonvivaz/tap/trail` |

## What problem it solves

You ask a coding agent to change the login flow of a mobile app. It edits the code, but it cannot see the result: whether the app launched, whether the button appeared, which screen the tap led to. You open the simulator yourself and paste what you saw back into the chat. On mobile, the "change, then verify" loop is broken on the agent's side.

Trail fills that gap. It puts iOS simulators, Android emulators and real iPhones and Android phones behind one surface: read the screen (`trail snapshot`, one element per line), tap by accessibility ID or visible text (`trail tap "Sign in"`), type, take screenshots, inspect network and logs. These are available both as a CLI and as an MCP server (`trail mcp`, stdio), so an agent can call them directly while you watch the same screen and Elements inspector in the Mac app.

Good fits: letting an agent run through a flow after a mobile change, reproducing a reported UI problem, and accessibility checks (the README covers VoiceOver and TalkBack; full VoiceOver control on physical Apple devices needs iOS 27 or later).

## Quick start

### Install

```bash
# Needs Apple silicon and macOS 26.3+; Xcode for iOS, Android SDK for Android
brew install --cask ailtonvivaz/tap/trail

# Register the MCP server with Claude Code and install the skill that teaches the agent to use Trail
trail integrations connect claude-code
trail integrations install-skill claude-code

# See what is missing (Xcode, Android SDK)
trail doctor
```

Use `codex` instead of `claude-code` for Codex; for other MCP clients register a stdio server whose command is `trail mcp`. On first launch macOS asks for permissions (for example Local Network) that only you can approve.

### Basic usage

```bash
trail devices list                                           # devices Trail can see
trail app launch com.example.app --device <device>           # start an app
trail snapshot --app com.example.app --device <device>       # read the screen, one line per element
trail tap "Sign in" --app com.example.app --device <device>  # tap by accessibility ID or text
trail screen image screen.png --device <device>              # save the current screen
```

Once MCP is connected you can simply tell the agent "open my app on the iPhone 17 Pro simulator, walk through sign-in, and tell me which step fails", and it calls these capabilities itself.

### Advanced usage (optional)

```bash
# For a real iPhone/iPad, install Trail Remote separately (TestFlight, iOS/iPadOS 26+)
# Physical Apple devices need iOS 17+; the README says Wi-Fi after cable pairing is validated on iOS 27
trail doctor
```

## Comparison

| | Trail | Hand-rolled `xcrun simctl` + `adb` scripts | UI automation frameworks such as Appium |
|---|---|---|---|
| One interface for iOS and Android | ✓ | ✗ (two toolchains) | ✓ |
| Agent-native (MCP + skill) | ✓ | ✗ (wrap it yourself) | ✗ (wrap it yourself) |
| Screen as a text list for an LLM | ✓ (`snapshot`) | ✗ | Partial (convert yourself) |
| GUI for humans (element inspector) | ✓ | ✗ | Depends on the tool |
| Maturity | 0.x, fast-moving | Stable | Stable |

The difference is less about capability than about audience: scripts and Appium are tests written for humans to maintain, while Trail's output format and integration were designed for agents from the start. The price is that it is very new.

## Caveats

- **High entry bar**: Apple silicon and macOS 26.3 or later. Homebrew only checks the major version, so it may install on 26.0–26.2 where the app will not run. iOS work needs Xcode, Android needs the SDK, and `.aab` is not supported.
- **0.x, breaking changes expected**: the README says command names, MCP tools, protocol contracts and file formats may change between releases, and asks automation users to pin a version.
- **Broad access**: it can see and drive device screens, network and logs. Before pointing an agent at a physical phone, make sure it holds no production accounts or sensitive data. The README says the app has no in-app analytics and only checks GitHub for updates through Sparkle.
- **Few stars**: 21 stars after two days; maturity and long-term maintenance are unproven.

## Takeaway

I assumed the bottleneck for agents doing mobile work was writing correct code. The earlier bottleneck is that they cannot see the result: without a readable representation of the screen, even a strong model edits blind. Trail turns the screen into one element per line of text, which is like giving the agent eyes. Whether a verification loop can run by itself depends on whether the tool turns the world into a shape the model can read.

## References

- [GitHub: ailtonvivaz/trail (README: install, requirements, usage, project status)](https://github.com/ailtonvivaz/trail)
- [Trail install guide for coding agents (install.md)](https://gettrail.dev/install.md)
- [Trail website](https://gettrail.dev/)
