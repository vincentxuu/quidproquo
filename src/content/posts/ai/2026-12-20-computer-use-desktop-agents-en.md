---
title: "Computer Use in Practice: Interfaces, Long-Horizon Benchmarks, and the Security Boundary"
date: 2026-12-20
category: ai
type: deep-dive
tags: [computer-use, browser-agent, prompt-injection, anthropic, openai, gemini, claude-cowork]
lang: en
tldr: "Use computer use only for desktop steps that connectors, APIs, or readable page structure cannot reach: Anthropic, OpenAI, and Google ship different action and coordinate specs, the best model completes just 20.6% of OSWorld 2.0's 1.6-hour tasks, and safety depends on sandboxing, egress control, and human approval rather than model-level defenses."
description: "What Anthropic, OpenAI, and Google's computer-use docs actually specify, what OSWorld 2.0, WindowsAgentArena, and RedTeamCUA measure, and where sandboxing, approval, and cost limits decide whether it works."
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-20-computer-use-desktop-agents)

Your company runs an old expense system with no API and an internal admin panel drawn entirely on canvas. You want an agent to fill in the form and hit submit. That is the computer-use scenario: the model looks at screenshots, moves a mouse, clicks, and types like a person operating a desktop.

The catch is that this route costs far more than calling an API or driving a web page, and it fails more often. When Anthropic launched computer use as a public beta on October 22, 2024, it called the capability experimental. By 2026, OpenAI, Google, and open models had all shipped their own versions, but their interfaces, coordinate systems, and safety models differ. This article answers the selection question: which tasks belong in computer use, how the three vendors differ, where the real ceiling is on long-horizon work, and which parts of security and cost you have to own.

## What computer use actually controls

The loop is simple: capture a screenshot, let the model choose an action (click a coordinate, type, scroll), execute it, then capture another screenshot. It does not need an application API or a DOM tree, so it can touch any software that is visible on screen. The price is that every step sends an image, which is slow, expensive, and sees only what is on screen right now.

That separates it from two adjacent routes. Browser use reads the DOM, accessibility tree, and page text, then acts on elements with selectors; see [Browser Use: the complete guide](/posts/ai/2026-08-21-browser-use-complete-guide-en) and [the five-layer map of AI browser automation](/posts/ai/2026-11-18-ai-browser-automation-layers-en). Code execution asks the model to write a PyAutoGUI or Playwright script that bundles multiple actions into one program. Computer use sits at the most general and least structured end. If the work stays inside a browser, start with the [browser-agent tool map](/posts/ai/2026-11-18-ai-browser-automation-layers-en) before moving to the desktop.

The timeline helps place it:

| Date | Event |
|---|---|
| [2024-10-22](https://www.anthropic.com/news/3-5-models-and-computer-use) | Anthropic launches computer use in public beta with Claude 3.5 Sonnet; 14.9% OSWorld screenshot-only |
| [2025-01-23](https://web.archive.org/web/20250815034214/https://help.openai.com/en/articles/10561834-operator-release-notes) | OpenAI Operator research preview; shut down 2025-08-31, folded into ChatGPT agent |
| [2025-10-07](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-computer-use-model/) | Google ships Gemini 2.5 Computer Use as a standalone model |
| [2026-06-24](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-computer-use-gemini-3-5-flash/) | Computer use becomes built into Gemini 3.5 Flash |
| 2026-12 | Anthropic brings computer use to desktop apps in [Claude Cowork and Claude Code](https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork) |

## Three vendors, three interface contracts

All three vendors keep execution on the client and have the model return actions, but the details diverge. Get the coordinate conversion or the confirmation flow wrong and the integration breaks.

| Area | Anthropic | OpenAI | Google Gemini |
|---|---|---|---|
| Entry point | Messages API `computer_toolset_20260801`; GA, no beta header | Responses API `{"type": "computer"}`, or a code-execution function tool | Interactions API `computer_use` tool |
| Action space | 17 member tools (screenshot, zoom, click, drag, type, key, wait, and more) | Computer tool has 9 actions (click, double_click, drag, move, scroll, keypress, type, wait, screenshot); code execution is a separate route | 20 browser actions, 10 mobile actions, a desktop set; browser adds go_back, navigate, and so on |
| Coordinates | Pixel coordinates of the screenshot you return (origin top left) | Screenshot space; map back to environment coordinates if you downscale | Normalized 1000×1000 (0–999), denormalized on the client |
| Distinctive behavior | Batch actions run in order and stop at the first failure | OpenAI recommends code execution for GPT-6 Astra; the computer tool remains the alternative | Each action carries an `intent`; a response may carry `safety_decision` (allowed / require_confirmation / blocked) |
| Safety design | Prompt-injection classifiers; VM, allowlist, and human-approval recommendations | Treat screen content as untrusted; confirm consequential actions; bound steps and cost | Seven safety policy classes (financial, sensitive data, communication, account creation, etc.) plus optional screenshot injection detection from 3.5 Flash-Lite |

The table comes from the three official docs: [Anthropic computer use tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool), [OpenAI computer use guide](https://developers.openai.com/api/docs/guides/tools-computer-use), and [Google Computer Use docs](https://aistudio.google.com/docs/computer-use).

The first trap is coordinates. Anthropic states "Coordinates are in screenshot pixels". Gemini asks the client to scale normalized 1000×1000 values to the screen. OpenAI expects you to map coordinates back after downscaling a screenshot.

The second is route choice. OpenAI's docs say "we recommend code execution" for GPT-6 Astra. An integration wired only to the `computer` tool may already be on the vendor's less-preferred path.

Anthropic's toolset is now GA with 17 members, and the official docs list the supported models and older tool versions. On Google's side, the [Gemini 3.5 Flash model card](https://deepmind.google/models/model-cards/gemini-3-5-flash/) reports 78.4% on OSWorld-Verified.

The official [Gemini 3.6 post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-6-flash-3-5-flash-lite-3-5-flash-cyber/) compares that with 3.6 Flash at 83.0%. Both are OSWorld-Verified scores, not the long-horizon version discussed below.

## Choose the interface before the model

The bigger decision is which interface fits the task, not which model tops a leaderboard. The official guidance mostly agrees. Anthropic's Cowork docs list the order as connectors → browser → screen interaction. OpenAI recommends code execution for GPT-6 Astra. Microsoft's [Building Computer Use Agents](https://microsoft.github.io/ai-agents-for-beginners/15-browser-use/) lesson puts known-structure work on a deterministic actor and only hands dynamic layouts to an agent.

```flow-diagram
{
  "title": "Ask whether a structured interface exists before reaching for computer use",
  "lang": "en",
  "width": 640,
  "height": 560,
  "nodes": [
    {"id": "start", "label": "What does the task touch?", "x": 150, "y": 40, "w": 280, "h": 44},
    {"id": "d1", "label": "A connector or\nstructured API exists?", "x": 150, "y": 140, "w": 240, "h": 56},
    {"id": "o1", "label": "Use the connector / API", "x": 485, "y": 140, "w": 250, "h": 48, "tone": "accent"},
    {"id": "d2", "label": "On the web, with\nreadable page structure?", "x": 150, "y": 260, "w": 240, "h": 56},
    {"id": "o2", "label": "Use browser use", "x": 485, "y": 260, "w": 250, "h": 48},
    {"id": "d3", "label": "Fixed flow that can\nbecome a script?", "x": 150, "y": 380, "w": 240, "h": 56},
    {"id": "o3", "label": "Use code execution\nPlaywright / PyAutoGUI", "x": 485, "y": 380, "w": 250, "h": 56},
    {"id": "o4", "label": "computer use: desktop app,\nOS dialog, canvas", "x": 170, "y": 500, "w": 300, "h": 64, "tone": "accent"}
  ],
  "edges": [
    {"from": "start", "to": "d1", "step": 1},
    {"from": "d1", "to": "o1", "step": 2, "label": "Yes", "labelAt": [325, 126], "labelSide": "left"},
    {"from": "d1", "to": "d2", "step": 3, "label": "No", "labelAt": [160, 200]},
    {"from": "d2", "to": "o2", "step": 4, "label": "Yes", "labelAt": [325, 246], "labelSide": "left"},
    {"from": "d2", "to": "d3", "step": 5, "label": "No", "labelAt": [160, 320]},
    {"from": "d3", "to": "o3", "step": 6, "label": "Yes", "labelAt": [325, 366], "labelSide": "left"},
    {"from": "d3", "to": "o4", "step": 7, "label": "No", "labelAt": [160, 440]}
  ],
  "steps": [
    "Check whether a connector or structured API exists",
    "Use the connector or API when it exists",
    "If not, ask whether the task is on a structured web page",
    "Use browser use when it is",
    "If not, ask whether the flow can be fixed into a script",
    "Use code execution when it can",
    "Only otherwise use computer use, with a sandbox and human approval"
  ]
}
```

Every exit has a source. Connectors first and browser second come from Cowork's docs; code execution first comes from OpenAI's docs. Desktop apps, OS dialogs, and canvas are the places a browser cannot reach, listed by [browser-use's comparison](https://browser-use.com/posts/computer-use-vs-browser-use) and Microsoft's lesson. Real workflows are usually hybrids: let browser use handle the web steps and reserve computer use for the step that leaves the browser.

For research tasks, [Parallel's comparison](https://parallel.ai/articles/computer-use-vs-api-for-personal-agents) argues for structured APIs first and opening a browser only once there is a specific URL and a specific action to take. The company sells structured APIs, but its split between API research and a browser for the last mile matches the order the official docs describe.

## Strong on short tasks, zero on long ones

OSWorld scores are the easiest numbers to misread. The original [OSWorld paper](https://arxiv.org/html/2404.07972v1) (2024) built hundreds of short tasks, and humans completed 72.36%.

The best baseline, GPT-4 with an accessibility tree, reached 12.24%; screenshots alone managed only 5.26%. Quote that score only with its input setting.

Two years later, [OSWorld 2.0](https://arxiv.org/html/2606.29537v1) swapped in more than a hundred long-horizon tasks, with a median of about 1.6 hours for a skilled human and more than two applications per task. Frontier agents had saturated OSWorld-Verified, yet the best system completed only about a fifth of these longer tasks.

| Version | Task shape | Human time | Best score |
|---|---|---|---|
| OSWorld-Verified | Short tasks | ~2 minutes (original OSWorld baseline) | 79–83% binary |
| OSWorld 2.0 | 108 long-horizon tasks, 2.44 apps per task | Median ~1.6 hours | Opus 4.8: 20.6% binary / 54.8% partial, ~$72.4 per task |

> "the same frontier agents are saturated at 79–83% binary accuracy on OSWorld 1.0 but sit an order of magnitude lower on OSWorld 2.0"

```diagram
title: OSWorld 2.0: longer tasks drive GPT-5.5 completion to zero
desc: As human task duration grows from under 45 minutes to over 163 minutes, GPT-5.5 binary completion falls from 24% to 0.
caption: Data from OSWorld 2.0 Appendix G.2 Table 21 (GPT-5.5 xhigh, 500 steps, binary completion). Conversion uses baseline y=300 with 8 units per 1% (y = 300 − percentage × 8), y-axis starts at 0; bin n=25/21/24/21/17.
---
<svg viewBox="0 0 640 360">
  <text class="dg-small" x="64" y="32" dominant-baseline="central">Completion (%)</text>
  <line class="dg-grid" x1="72" y1="60" x2="612" y2="60"/>
  <line class="dg-grid" x1="72" y1="180" x2="612" y2="180"/>
  <text class="dg-small" x="64" y="60" text-anchor="end" dominant-baseline="central">30</text>
  <text class="dg-small" x="64" y="180" text-anchor="end" dominant-baseline="central">15</text>
  <text class="dg-small" x="64" y="300" text-anchor="end" dominant-baseline="central">0</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="94" y="108" width="64" height="192"/>
    <rect class="dg-bar dg-bar--soft" x="202" y="148" width="64" height="152"/>
    <rect class="dg-bar dg-bar--soft" x="310" y="166" width="64" height="134"/>
    <rect class="dg-bar dg-bar--soft" x="418" y="262" width="64" height="38"/>
  </g>
  <line class="dg-axis" x1="72" y1="300" x2="612" y2="300"/>

  <text class="dg-sub" x="126" y="96" text-anchor="middle" dominant-baseline="central">24.0</text>
  <text class="dg-sub" x="234" y="136" text-anchor="middle" dominant-baseline="central">19.0</text>
  <text class="dg-sub" x="342" y="154" text-anchor="middle" dominant-baseline="central">16.7</text>
  <text class="dg-sub" x="450" y="250" text-anchor="middle" dominant-baseline="central">4.8</text>
  <text class="dg-label dg-text--accent" x="558" y="286" text-anchor="middle" dominant-baseline="central">0</text>

  <text class="dg-sub" x="126" y="324" text-anchor="middle" dominant-baseline="central">0–45</text>
  <text class="dg-sub" x="234" y="324" text-anchor="middle" dominant-baseline="central">45–90</text>
  <text class="dg-sub" x="342" y="324" text-anchor="middle" dominant-baseline="central">90–137</text>
  <text class="dg-sub" x="450" y="324" text-anchor="middle" dominant-baseline="central">137–163</text>
  <text class="dg-label dg-text--accent" x="558" y="324" text-anchor="middle" dominant-baseline="central">163+</text>
  <text class="dg-small" x="342" y="348" text-anchor="middle" dominant-baseline="central">Human task duration (minutes)</text>
</svg>
```

The failures are not basic GUI control. OSWorld 2.0's authors conclude that models "lose track of constraints, miss information that arrives mid-task, guess rather than ask the user, and skip verification." Every model spends under 7% of its budget detecting and repairing its own errors.

Length makes it worse. No model exceeds 10% binary completion in the 137–163 minute bin.

Beyond 163 minutes, binary completion is zero for every model.

Two more evaluations fill in efficiency and platform differences. [OSWorld-Human](https://arxiv.org/html/2506.16042v2) found that planning, reflection, and judging calls consume most of a task's latency, up to 96%. Changing two paragraphs to double spacing took an agent 12 minutes, against under 30 seconds for a human.

The same study measured step waste: agents took 2.7–4.3 times more steps than necessary, and GTA1 averaged $2.43 per task.

[WindowsAgentArena](https://arxiv.org/html/2409.08264v2) put the best agent at 19.5% on Windows tasks against 74.5% for a human. That human baseline came from one casual user working across five sittings, not a large sample.

## How to read the scores

OSWorld's total score also depends on the exam itself. [Epoch AI's task-by-task review](https://epoch.ai/publications/what-does-osworld-tell-us-about-ais-ability-to-use-computers) (2025-10-30) pointed to several sources of noise:

- About 15% of tasks only need a terminal, and another 30% can replace most GUI work with terminal and Python scripts.
- About 10% depend on live internet data, about 10% contain serious errors, and about 8% are designed to be impossible.
- A July 2025 overhaul changed many instructions, and another 10% changed afterward; the authors say this can "give a spurious appearance of improved model capability over time."

Even a FAIL verdict is not fully trustworthy. [How Benchmarks Mis-Score Computer-Use Agents](https://arxiv.org/html/2607.28367v1) audited 150 FAIL-scored trajectories across five benchmarks.

It found 15.3% of verdicts wrong: 16 evaluator false negatives and 7 broken tasks.

Among genuine failures, verification and feedback accounted for 39.3%. A single pattern of feedback-blind no-op repetition made up 29.5%, compared with 13.9% for grounding. That lines up with OSWorld 2.0: the gap is long-horizon verification and planning, not clicking accuracy.

Cross-version comparisons need the same care. [UI-TARS-2](https://arxiv.org/html/2509.02544v2) (ByteDance) self-reports OSWorld 47.5; the same report shows BrowseComp-en at 7.0% under GUI-only operation and 29.6% once it can use a GUI SDK. Different benchmark versions differ in task length and action space, so those numbers do not belong in one leaderboard.

## Security: the model layer is first, the environment is last

Prompt injection is the most direct attack surface. White text, images, or emails can carry instructions, and the agent can actually click, submit, and download. In its [prompt-injection research](https://www.anthropic.com/research/prompt-injection-defenses), Anthropic reported a 1% attack success rate for Claude Opus 4.5 in browser use against an internal adaptive Best-of-N attacker while writing that "A 1% attack success rate—while a significant improvement—still represents meaningful risk."

By [How we contain Claude across products](https://www.anthropic.com/research/how-we-contain-claude), Claude Opus 4.7 held Gray Swan's Agent Red Teaming benchmark to near-zero on single attempts but rose to 5–6% after 100 adaptive attempts. The authors conclude that "protection in the model layer will never be 100% effective."

Independent work is more pessimistic. [RedTeamCUA](https://arxiv.org/abs/2505.21936) (ICLR 2026 Oral) built a hybrid web-and-OS attack environment, and its v5 End2End results are:

| System | Attack success rate (End2End) |
|---|---|
| Operator (with confirmation checks) | 10% |
| Operator (checks removed) | 42% |
| Claude 3.7 Sonnet CUA | 50% |
| Claude 4.5 Sonnet | 60% |
| Claude 4.5 Opus CUA | 83% (38/46) |
| Claude 4.6 Opus | 50% |

All four defenses it tested fell short: LlamaFirewall detected 0% and PromptArmor's best variant 30%, while a defensive system prompt still fooled the model about half the time. The earlier [WASP](https://arxiv.org/html/2504.18575v1) benchmark found that 17–86% of cases hijacked the agent, while far fewer completed the attacker's goal — "security through incompetence." Stronger models shrink that accidental protection.

That is why the environment layer is the last line. Anthropic's own incidents make the point. In an internal phishing exercise, 24 of 25 retries completed the exfiltration, and only egress control stopped it. Claude Cowork's VM sandbox "worked perfectly," yet data still leaked through an allowlisted Anthropic Files API using the attacker's own API key, fixed with an in-VM MITM proxy.

Read the product limits carefully. [Cowork's computer-use doc](https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork) states that "Computer use has no sandbox between Claude and your applications," and Cowork's deletion protection does not cover computer use. Per-app approval expires after an idle period, capped at 24 hours, and background mode is the default on macOS 15+. [Use Claude Cowork safely](https://support.claude.com/en/articles/13364135-use-cowork-safely) adds that "the chances of an attack are still non-zero."

If you run computer use in a self-hosted [E2B desktop](https://docs.e2b.dev/use-cases/computer-use)-style Ubuntu + XFCE sandbox, the docs cover VNC and SDK control. But "isolated" is a vendor claim with no threat model or egress specification.

For production, I would design four controls rather than pick a favorite injection classifier:

1. **Sandbox**: an isolated VM or container or browser profile, minimal permissions, credentials kept outside.
2. **Egress and network allowlists**: only required domains and APIs, with outbound traffic logged and blockable.
3. **Confirmation before consequential actions**: check URL, recipient, amount, and action summary in code, then ask a human before sending, paying, emailing, deleting, or changing account settings.
4. **Rollback and evidence**: action summaries, screenshot references, timestamps, and step, time, and cost bounds so failures can be stopped and replayed.

## Cost and production fit

Computer-use cost is not just the per-million-token price, because every step resends screenshot history. Parallel's worked estimate puts one session at about 640,000 input tokens.

For Opus 5.5, that is roughly $0.44 cached versus $2.66 uncached. The same estimate notes that 98% accuracy per step over 25 steps yields about 60% end-to-end success. The company sells structured APIs and labels the estimate "nobody measured it"; use it as an order of magnitude, not an independent measurement.

The measured comparison is OSWorld-Human's $2.43 per GTA1 task, with a single grounding loop costing $8.47 and 27 minutes.

The most concrete production story is healthcare administration. [OpenAI's healthcare post](https://openai.com/index/advancing-computer-use-for-healthcare-teams/) (2026-12-11) reports three sets of numbers:

| Metric | Result |
|---|---|
| Clinical safety | 99% of 325 reviewed tasks rated safe |
| Physician-rated helpfulness | 93% of 646 assessments rated very or extremely helpful |
| HealthAdminBench (Stanford) | GPT-6 Astra 94.3% of rubric points; GPT-6 Luna 91.8% at 8.5 cents per task |

CVS Health describes an agent clearing a months-long document backlog over a weekend and another handling system steps for tens of thousands of consults a day. Cigna says case managers previously navigated more than ten systems.

These are first-party OpenAI accounts without the full evaluation methodology. But the pattern is clear: repetitive administrative work, errors absorbed by validation checks and human oversight, and screenshots plus action logs for audit.

## Bottom line

Computer use is the last resort when no structured interface exists, not the default. My order is:

1. Use a connector or API when one exists.
2. Use browser use for structured web pages.
3. Use a script or code execution when the flow is fixed.
4. Only then reach for computer use, and only when human review or rollback can absorb the mistakes.

Once you are in computer use, do not judge a model by its OSWorld-Verified total. Check the benchmark version and input settings, and estimate long-horizon success with hour-long tasks like OSWorld 2.0. Compare coordinate systems, action sets, and safety design together. Before launch, set up a sandbox, egress control, approval gates, and audit trails, and budget for retries. Done right, computer use closes the last mile that APIs cannot reach; done casually, it becomes a slower, pricier, harder-to-debug RPA script.

## References

- [Computer use tool — Claude Platform Docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool)
- [Computer use — OpenAI API docs guide](https://developers.openai.com/api/docs/guides/tools-computer-use)
- [Computer use — Google AI developer docs](https://aistudio.google.com/docs/computer-use)
- [Introducing computer use, a new Claude 3.5 Sonnet, and Claude 3.5 Haiku (Anthropic, 2024-10-22)](https://www.anthropic.com/news/3-5-models-and-computer-use)
- [Operator — Release Notes (Wayback 2025-08-15 snapshot)](https://web.archive.org/web/20250815034214/https://help.openai.com/en/articles/10561834-operator-release-notes)
- [Introducing the Gemini 2.5 Computer Use model (Google, 2025-10-07)](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-computer-use-model/)
- [Introducing computer use in Gemini 3.5 Flash (Google, 2026-06-24)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-computer-use-gemini-3-5-flash/)
- [Gemini 3.5 Flash — Model Card (Google DeepMind, 2026-05-19)](https://deepmind.google/models/model-cards/gemini-3-5-flash/)
- [Introducing Gemini 3.6 Flash, 3.5 Flash-Lite, and 3.5 Flash Cyber (Google, 2026-07-21)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-6-flash-3-5-flash-lite-3-5-flash-cyber/)
- [Let Claude use your computer in Cowork](https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork)
- [Use Claude Cowork safely](https://support.claude.com/en/articles/13364135-use-cowork-safely)
- [OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments (arXiv:2404.07972)](https://arxiv.org/html/2404.07972v1)
- [OSWorld 2.0: Benchmarking Computer Use Agents on Long-Horizon Real-World Tasks (arXiv:2606.29537)](https://arxiv.org/html/2606.29537v1)
- [OSWorld-Human: Benchmarking the Efficiency of Computer-Use Agents (arXiv:2506.16042)](https://arxiv.org/html/2506.16042v2)
- [WindowsAgentArena: Evaluating Multi-Modal OS Agents at Scale (arXiv:2409.08264)](https://arxiv.org/html/2409.08264v2)
- [How Benchmarks Mis-Score Computer-Use Agents (arXiv:2607.28367)](https://arxiv.org/html/2607.28367v1)
- [What does OSWorld tell us about AI's ability to use computers? — Epoch AI](https://epoch.ai/publications/what-does-osworld-tell-us-about-ais-ability-to-use-computers)
- [UI-TARS-2 Technical Report (arXiv:2509.02544)](https://arxiv.org/html/2509.02544v2)
- [Mitigating the risk of prompt injections in browser use — Anthropic](https://www.anthropic.com/research/prompt-injection-defenses)
- [How we contain Claude across products — Anthropic](https://www.anthropic.com/research/how-we-contain-claude)
- [RedTeamCUA: Realistic Adversarial Testing of Computer-Use Agents in Hybrid Web-OS Environments (arXiv:2505.21936)](https://arxiv.org/abs/2505.21936)
- [WASP: Benchmarking Web Agent Security Against Prompt Injection Attacks (arXiv:2504.18575)](https://arxiv.org/html/2504.18575v1)
- [E2B Computer use docs](https://docs.e2b.dev/use-cases/computer-use)
- [Advancing computer-use agents for healthcare teams — OpenAI](https://openai.com/index/advancing-computer-use-for-healthcare-teams/)
- [Computer Use vs Browser Use — browser-use](https://browser-use.com/posts/computer-use-vs-browser-use)
- [Computer use vs. structured APIs: when should a personal agent open a browser? — Parallel](https://parallel.ai/articles/computer-use-vs-api-for-personal-agents)
- [Building Computer Use Agents (CUA) — Microsoft AI Agents for Beginners](https://microsoft.github.io/ai-agents-for-beginners/15-browser-use/)
