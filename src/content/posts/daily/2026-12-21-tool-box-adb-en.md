---
title: "Tool of the Day | box-adb — A Rust rewrite of the ADB client with 30 MCP tools for agents driving Android phones"
date: 2026-12-21
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: en
description: "box-adb is a pure-Rust ADB client and device automation toolkit that keeps a warm session, exposes a structured UI tree, and ships 30 MCP tools so agents can see the screen, tap nodes and type UTF-8 text. Apache-2.0, 78 stars on day two; I read the README but did not run it."
tldr: "box-adb is an ADB client written in Rust that talks to the ADB server already running on your machine and ships as a library, CLI, MCP server and screen mirror. The MCP server has 30 tools, including a structured UI tree and tap-by-node. You build it with Rust or download a release. The project is one day old and the speed numbers are the author's own; this post is based on the README only, nothing was run."
series:
  name: "AI Tool of the Day"
  order: 109
---

> :globe: [中文版](/posts/daily/2026-12-21-tool-box-adb)

## Tool info

| Item | Value |
|---|---|
| Name | box-adb (bizbox-asia/box-adb) |
| Type | ADB client library + CLI + MCP server + screen mirror |
| GitHub | [bizbox-asia/box-adb](https://github.com/bizbox-asia/box-adb) |
| Stars | 78 (created 2026-12-20, day two) |
| Language | Rust (edition 2024; the on-device agent is a JNI cdylib) |
| License | Apache-2.0 (as reported by the GitHub API; the README adds that ADB and libusb fall under the Platform Tools license you obtain separately) |
| Install | `git clone git@github.com:bizbox-asia/box-adb.git && cd box-adb && ./scripts/build-box-adb-release.sh` |

## What problem it solves

You want an agent to drive a real Android phone: open an app, look at the screen, tap a button, type text. With stock `adb`, every command starts a new process, dumping the UI hierarchy takes several seconds, and what comes back is a large blob of raw XML, so the agent ends up guessing coordinates. Text with diacritics, such as Vietnamese, or emoji often gets mangled when typed through key events and an input method.

box-adb keeps one warm connection and talks to the phone through the ADB server already running on your machine (`127.0.0.1:5037`); it does not replace the daemon. The UI is parsed into a structured node tree, so an agent can find a node and then tap, swipe or long-press that node instead of guessing coordinates, and text goes in directly as UTF-8. The library, CLI and MCP server share one core, so the three interfaces behave the same way.

Good fits: mobile app automation tests, letting a coding agent verify its own Android changes on a real device, and agent experiments across several phones (aliases such as `pixel5` replace long serial numbers).

## Quick start

### Install

The README lists a recent Rust toolchain (the workspace uses edition 2024), a running ADB server, and an Android phone with USB debugging enabled.

```bash
git clone git@github.com:bizbox-asia/box-adb.git
cd box-adb
./scripts/build-box-adb-release.sh
```

The README also mentions release archives with one `box-adb` executable per platform, with the Android ARM64 agent embedded; the ADB server still comes from Platform Tools.

### Basic usage

```bash
# devices and aliases
./target/release/box-adb device devices
./target/release/box-adb device alias set pixel5 08101FDD4000BP

# launch an app, type UTF-8 text with emoji
./target/release/box-adb device launch com.instagram.barcelona pixel5
./target/release/box-adb device type "Xin chào 👋" pixel5

# dump the structured UI, find a text node
./target/release/box-adb device dump-ui pixel5
./target/release/box-adb device find-text "Threads" pixel5
```

### Advanced: as an MCP server for agents

The release executable starts the MCP server with `box-adb mcp`. The README lists 30 tools in seven groups:

- Devices (5): `box_device_list`, `box_device_status`, `box_device_pair`, `box_device_connect`, `box_device_disconnect`
- UI (7): `box_ui_snapshot`, `box_ui_find`, `box_ui_tap`, `box_key`, `box_text`, `box_swipe`, `box_long_press`
- Screen (2): `box_screenshot`, `box_screen`
- Apps (5): list, launch, force-stop, install, uninstall
- Files (3): `box_fs_list`, `box_fs_pull`, `box_fs_push`
- Shell and system (5): `box_shell`, `box_shell_ro`, `box_intent`, `box_clipboard`, `box_logcat`
- Ports (3): reverse list, add, remove

The README has no generic MCP client config example, only an install script for OpenCode (`install-opencode-mcp.sh`). For Claude Code or other clients you would register `box-adb mcp` as a stdio command yourself; I did not test that.

## Comparison with existing tools

The table below is condensed from the README's own feature comparison (the author's table, not a third-party review):

| | box-adb | adb | scrcpy |
|---|---|---|---|
| Structured UI tree | Yes | Limited (raw XML) | No |
| Find and tap by UI node | Yes | No | No |
| Unicode / Vietnamese input | Yes (direct UTF-8) | Limited | Yes (via clipboard) |
| Screen mirror with mouse and keyboard | Yes (`box-mirror`) | No | Yes |
| Device aliases | Yes | No | No |
| Agent API (MCP) | Yes | No | No |

The performance numbers are also self-measured, on a Pixel 5 over USB (2026-12-20): UI tree snapshot 3,035.4 ms vs 9.14 ms, screenshot 1,004.8 ms vs 19.07 ms. The README itself calls the comparison "unfair", because `adb` pays process startup on every command while box-adb uses a warm session.

## Caveats

- **Inconsistent headline numbers**: the GitHub repo description says "up to 823× faster", while the README title and body say "up to 483×", and the 483× figure compares a warm session reconnect against a cold `scrcpy` start. Go by the README table when quoting, and remember it is self-measured.
- **One day old**: the repo was created on 2026-12-20 and I saw no release track record. The license field says Apache-2.0, but the README's license section only states Bizbox Asia's copyright and third-party notices, so check LICENSE and NOTICE in the repo before commercial use.
- **Broad permissions**: the MCP tools include `box_shell`, `box_app_uninstall`, `box_fs_push` and `box_fs_pull`, which give an agent a shell and file access on the phone. Use a test device, prefer the read-only `box_shell_ro`, and do not connect a phone that holds personal data.
- **Narrow tested range**: the README says it is built for driving real phones from a Mac and lists a Pixel 5 and a Galaxy Z Fold 3; there is no data for other models or OS versions.

## Takeaway

I assumed the bottleneck in letting agents operate a phone was the model failing to understand the screen. This project points lower down: every `adb` command pays a process-startup cost, and the UI arrives as a large blob of raw XML. Keeping the connection open and turning the UI into a structure an agent can point at node by node is what makes the loop usable. Tool latency and data shape matter as much as model capability for whether an agent works in practice.

## References

- [GitHub: bizbox-asia/box-adb (README: features, performance comparison, quick start, MCP tool list, license section)](https://github.com/bizbox-asia/box-adb)
- [GitHub API: bizbox-asia/box-adb repo data (creation time, stars, Apache-2.0 license, description)](https://api.github.com/repos/bizbox-asia/box-adb)
