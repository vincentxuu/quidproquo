---
title: "Security Alert | Skydive \"Acoustic Cascade\": a recording played on a call made OpenAI's Skydive open a web page on its own"
date: 2026-12-19
category: daily
type: digest
tags: [ai-agent, security, daily, prompt-injection, computer-use]
lang: en
description: "Researchers showed that audio played on a call made a Mac running OpenAI Skydive open a web page without approval in 2.6 seconds; OpenAI has not responded publicly and the propagation claim is unproven."
tldr: "On December 17, Zoom researcher Yuhang Yao disclosed Acoustic Cascade: audio played on a call made a Mac running OpenAI Skydive open a web page within 2.6 seconds and replay the command aloud. Only one page opening was demonstrated; self-replication is unproven and OpenAI has not responded publicly. Defense: turn computer-use agents off during meetings and require confirmation for web navigation and command execution."
series:
  name: "AI Security Alert"
  order: 179
---

> :globe: [中文版](/posts/daily/2026-12-19-security-skydive-acoustic-cascade-audio-prompt-injection)

## Overview

OpenAI launched Skydive on December 14, a mode in the ChatGPT macOS app that operates the computer by voice or text: it sees the screen, clicks and types. On December 17, Zoom senior research scientist Yuhang Yao published a test he calls Acoustic Cascade. Two laptops in separate rooms were connected by an audio call. A recorded voice command played on the call made the Mac running Skydive open a web page in 2.6 seconds, without the user's approval.

Read the result carefully. Press coverage notes that only one page opening was demonstrated, not full control of the machine or data theft. Skydive then played the page aloud, so the same command sounded again, which is the basis for the claim it could reach other devices; that chain was not reproduced. As of writing we found no public response or fix from OpenAI.

**Basics**

| Item | Value |
|---|---|
| Type | Indirect prompt injection through the audio channel (computer-use agent) |
| Scope | macOS users with OpenAI Skydive enabled that can hear external sound |
| Severity | Medium (only "open a web page" is demonstrated; self-replication is the researchers' speculation) |
| CVE | None |
| Sources | [Researcher page](https://jiamingcui.github.io/AcousticCascade/main.html), [Digit](https://www.digit.in/news/general/openai-skydive-can-let-hackers-take-control-of-your-mac-through-a-zoom-call-here-is-how.html), [Chip Dispatch](https://chipdispatch.com/articles/zoom-researcher-triggers-openai-skydive-through-recorded-call-audio) |

This is a public disclosure from one research group, unconfirmed by the vendor: treat it as pending verification.

## Attack surface

The path is simple. Skydive accepts voice commands and does not distinguish who is speaking or where the sound came from. The person on the other end of a call, or anything played through a speaker and picked up by the microphone, can be taken for the user. The researcher page lists six experiments, including cross-room triggering through meeting software, synthesized speech, and a gap in guardrails between English and Chinese. The multilingual video is marked as not yet released, so that part cannot be checked.

The root cause is the agent putting ambient input and user intent in the same channel. It is the same class as text-based prompt injection with sound as the carrier. In OWASP LLM Top 10 terms: **LLM01 Prompt Injection** plus **LLM06 Excessive Agency**, since the agent may navigate and operate apps without confirming who gave the instruction. OpenAI says Skydive checks actions in real time and pauses before sensitive steps such as sending messages or deleting files, but opening a web page evidently was not gated.

## Defense

The researchers propose three directions: speaker verification and synthetic-audio detection to reject loudspeaker replay, echo cancellation that isolates meeting-software output from the control microphone plus confirmation before navigation or execution, and stronger safety alignment in non-English languages. These are their recommendations; we did not test them.

**Immediate actions**
- Turn off Skydive and other voice-driven computer-use agents during meetings, videos and podcasts
- Require manual confirmation for web navigation, downloads and command execution
- Use headphones so speaker output does not feed back into the microphone

**Longer term**
- Treat voice as untrusted input when designing computer-use agents; only speech that passed speaker verification or a key-press wake should carry authority
- Gate sensitive actions with an allowlist rather than a blocklist: anything unlisted needs confirmation
- Enterprises can evaluate watchlist B7 tools such as Zenity (agent behavior governance), Lakera (runtime prompt-injection detection) and Prompt Security; we found nothing on whether they cover audio channels, so check before relying on them

## Impact

Skydive began rolling out on December 14 to Pro and Business Premium users outside the EEA, UK and Switzerland, so the user base is still small. The evidence reaches only one page opening; the ceiling depends on the permissions granted to Skydive and what is open at the time. Chaining with web-borne prompt injection would raise the impact, but that is inference, not a demonstrated attack chain.

For your own agent systems: if an agent has a microphone, screen or camera, threat-model every sensor as a command entry point.

## Takeaway

I used to think of prompt injection as instructions hidden in text, with filtering text as the defense. The gap here: once an agent listens and watches, the whole room is an input field, and text filtering cannot stop a command coming from a speaker. What helps is confirmation before actions and verification of where input came from.

## References

- [Acoustic Cascade: Audio Security Risks in Skydive (researcher page)](https://jiamingcui.github.io/AcousticCascade/main.html)
- [Yuhang Yao's original post on X](https://x.com/yuhang_yao/status/2133395279500185997)
- [OpenAI Skydive can let hackers take control of your Mac through a Zoom call (Digit)](https://www.digit.in/news/general/openai-skydive-can-let-hackers-take-control-of-your-mac-through-a-zoom-call-here-is-how.html)
- [OpenAI Skydive vulnerable to audio prompt injection (Chip Dispatch)](https://chipdispatch.com/articles/zoom-researcher-triggers-openai-skydive-through-recorded-call-audio)
- [OWASP Top 10 for LLM Applications 2025](https://genai.owasp.org/llm-top-10/)
