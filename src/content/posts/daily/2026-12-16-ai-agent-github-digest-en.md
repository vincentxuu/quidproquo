---
title: "AI Agent GitHub Digest — 2026-12-16"
date: 2026-12-16
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, computer-use, mcp]
lang: en
description: "Three new repos today put agents in front of real screens and devices: a macOS voice-and-screen agent, a fully local voice controller, and a spare Android phone turned into an MCP server."
tldr: "Freefall and localdive, two open-source voice-and-screen agents, appeared on the same day, and DroidPod turns a spare Android phone into a remote MCP server. On the framework side, Claude Code v2.1.347 blocks rm on your home folder and lets you allow an action that auto mode blocked."
series:
  name: "AI Agent GitHub Digest"
  order: 123
---

> :globe: [中文版](/posts/daily/2026-12-16-ai-agent-github-digest)

## Today's Highlight

The new repos today share one trait: the agent no longer just reads files and calls APIs. It looks at the screen, clicks buttons and reads phone notifications. Freefall and localdive both present themselves as open-source alternatives to the same closed product and showed up on the same day. DroidPod takes a different route and turns an idle phone into an MCP server.

## Trending Repos

### walidboulanouar/freefall ★ 4,741 (created 2026-12-15)

[GitHub](https://github.com/walidboulanouar/freefall)　·　Python　·　MIT

- **What it is**: A voice-and-screen agent for macOS. You say what you want, and it finds the right spot on screen and clicks. The README says it works with OpenAI, Anthropic, Gemini, OpenRouter or a local model.
- **Why it matters**: The design splits the work. The big model only plans, and a smaller, faster decision model handles quick judgments, so it can start acting while you are still talking. It begins with a dry run that plans and marks where it would click without clicking. One boundary to know: while it runs, your whole screen and voice go to the provider you picked. Only a local model keeps everything on the machine.
- **Tech stack**: Python backend plus a native macOS app; keys live in the login Keychain; Ollama and an offline Demo model are supported
- **Difficulty**: Medium. It needs three permissions (Screen Recording, Accessibility, Input Monitoring), and the DMG is not yet signed with an Apple Developer ID, so you must allow it manually on first open.

---

### EschatiaLabs/localdive ★ 159 (created 2026-12-15)

[GitHub](https://github.com/EschatiaLabs/localdive)　·　Python　·　Apache-2.0

- **What it is**: Voice computer control for Mac, Windows and Linux, running entirely on your machine. A decision model picks each action, Moonshine listens, and a local voice model talks back.
- **Why it matters**: It has two modes. Do mode clicks, types and drags. Show me mode points at the control and explains the next step, and never clicks. If you are not ready to let an agent act, Show me is the safer starting point. An MCP server and a Hermes Agent plugin let other agents call its screen, input and voice tools.
- **Tech stack**: Python; Moonshine speech recognition; VoxCPM or another local voice; MCP server
- **Difficulty**: Medium. Linux is fully supported on X11, while Wayland needs an X11 session or XWayland. To control an elevated Windows app, localdive must also run elevated.

---

### HyunSeob/droidpod ★ 350 (created 2026-12-10)

[GitHub](https://github.com/HyunSeob/droidpod)　·　Java　·　MIT

- **What it is**: One APK that turns a spare Android phone into a remote MCP server, with no computer and no root.
- **Why it matters**: The usual approach drives a phone over ADB from a computer that must stay on. DroidPod runs the MCP server on the phone itself. An agent connects over HTTPS with OAuth, reads notifications, uses a notification's inline reply and switches apps to read the screen. It normally reads a compact text tree and takes a screenshot only when it needs visual context. Revoking access is direct: tap Pause or Revoke All on the phone.
- **Tech stack**: Android Accessibility service plus an embedded Go server that includes Tailscale for connectivity and TLS
- **Difficulty**: Medium. It only needs Accessibility and notification access, but that hands your screen and notifications to a remote agent, so start with a spare phone that has no sensitive accounts signed in.

## Notable Releases

### Claude Code v2.1.347

[Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.347)

- **Key changes**: When auto mode blocks an action, Claude shows a prompt as it stops, and you can press `ctrl+x y` to always allow it or `ctrl+x o` to allow it once. A new `/eval-builder` (beta on paid plans) tests `/code-review` on your past pull requests to see whether a `REVIEW.md` change helps. On macOS, Linux and WSL, even a script's `rm` is refused if it targets your home folder, the whole disk or a top-level system folder.
- **Breaking changes**: None listed in the release notes.
- **What it means for you**: If you use auto mode, you no longer need to retype a blocked command. If your team maintains a `REVIEW.md`, `/eval-builder` can check whether your edits help.

## Takeaway

I assumed agents that operate computers would first converge on one shared standard. Today shows three implementations each taking a different path: Freefall bets on a cloud model plus a native app, localdive on staying fully local, and DroidPod on MCP. What separates them is how well they keep permissions contained. The dry run, Show me mode and one-tap Revoke All all answer "how do I stop it" before "how much can it do."

## References

- [GitHub Trending (today's list)](https://github.com/trending?since=daily)
- [GitHub: walidboulanouar/freefall (features, privacy and install notes)](https://github.com/walidboulanouar/freefall)
- [GitHub: EschatiaLabs/localdive (Do and Show me modes, platform support)](https://github.com/EschatiaLabs/localdive)
- [GitHub: HyunSeob/droidpod (architecture, license, how to revoke access)](https://github.com/HyunSeob/droidpod)
- [GitHub Release: Claude Code v2.1.347](https://github.com/anthropics/claude-code/releases/tag/v2.1.347)
