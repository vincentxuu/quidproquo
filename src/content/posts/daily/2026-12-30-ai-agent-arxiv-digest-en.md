---
title: "AI Agent Arxiv Digest — 2026-12-30"
date: 2026-12-30
category: daily
type: digest
tags: [ai-agent, arxiv, daily]
lang: en
description: "All three look at what an agent fails to look at before it decides: a colleague's answer ends the search for evidence, one success label makes it drop a relevant memory, and a tool argument can be well-formed yet wrong"
tldr: "Noted, Not Checked finds a colleague's false note cuts the share of runs that fetch the underlying data from 97% to 27% across seven models; Past Success finds that relabeling one irrelevant request as successful makes models drop an untouched relevant request about ten times as often as they add one; Right Format, Wrong Value finds that after format enforcement about 83% of the remaining diagnosable tool-call failures contain a wrong value. All three are arXiv preprints with mostly author-run results"
series:
  name: "AI Agent Arxiv Digest"
  order: 220
---

> :globe: [中文版](/posts/daily/2026-12-30-ai-agent-arxiv-digest)

## Overview

Today's papers come from the December 29 arXiv announcement batch. The three seem unrelated, yet all sit in the same gap: at the moment an agent decides, something it should have looked at was missing. Noted, Not Checked finds that once a colleague has written down an answer, agents often stop requesting the underlying data. Past Success finds that a "success" label on one memory can make an agent drop another, relevant memory. Right Format, Wrong Value shows that once tool-call format is fixed, most of what remains is the wrong value. All three are arXiv preprints with mostly author-run numbers, and the evidence is preliminary to conditional. Read them as proof that a phenomenon exists, not as a ranking of models.

## Terms to know first

| Term | Plain explanation |
|---|---|
| Evidence acquisition | The agent's decision whether to go and fetch the underlying data to check a claim, separate from how it reads the data once it has it |
| Paired design | The same history run twice, once with a message and once without, so the difference can be pinned on that message |
| Value error | A tool argument with the right type and format whose value does not match what the user asked for, such as the wrong city name |
| Grammar-constrained decoding | Restricting generation so only text that fits the tool's format can be produced, making format errors nearly impossible |
| Activation steering | Pushing a model's internal state in a chosen direction at inference time, hoping it produces the right output |
| Near miss | A memory that fails exactly one requirement, such as the right price but the wrong area |

---

## Paper 1 | A colleague's answer can end an agent's search for evidence

**Noted, Not Checked: A Colleague's Answer Can End an LLM Agent's Search for Evidence**
Chuangtao Chen, Grace Li Zhang, Ulf Schlichtmann et al. (TU Munich, TU Darmstadt)　·　arxiv: 2612.43858

Links: [arxiv](https://arxiv.org/abs/2612.43858) · [alphaxiv](https://www.alphaxiv.org/abs/2612.43858)

### TL;DR

When team policy allows quoting a colleague's archived results, a false note cuts the share of runs that fetch the data from 97% to 27% across seven models; without that permission it still drops to 51%.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 3 days since submission; Semantic Scholar rate limited, no data |
| Institutions | TU Munich, TU Darmstadt, TU Ilmenau |
| Community response | Not in the top 100 of HF Daily Papers / no replication repo found |
| Credibility | Conditional pass — every experiment has a paired control and the design is stated as fixed before runs (Appendix B), but samples are small |
| Evidence maturity | Preliminary — seven models, 8 to 33 pairs or clusters per test, mostly single runs |
| Reproducibility | Not provided — no public code or data link in the body; only supplementary run records are mentioned |
| Why this paper | Direct — multi-agent systems divide work by handing over results; this measures whether the receiver still looks at the evidence |
| Novelty | Substantive increment — earlier sycophancy work puts the evidence in the prompt; this measures whether the agent fetches it |
| Importance today | High — verifier roles in multi-agent designs often assume the next agent will check, and this tests that assumption directly |
| Practical link | Clear — affects whether handoffs carry sources and whether checking is enforced |
| Editorial confidence | Medium — headline numbers trace to the abstract and experiment table, within the authors' data-analysis setup |
| Reading advice | Must read — anyone building multi-agent collaboration or review pipelines |
| Main limitation | Most experiments use one note template that gives numbers, DeepSeek plays the colleagues, most runs use low reasoning effort, and there is no human baseline |

### Background

Multi-agent frameworks (CAMEL, AutoGen, MetaGPT, ChatDev and others) gain from division of labor: each agent passes on its results, not everything it saw. The price is that a downstream agent holds no evidence, and checking means making a request and waiting several rounds. Earlier work on weak verification mostly asks whether agents agree with false content. This paper asks something earlier: whether the agent goes and gets the evidence at all.

### Reading guide

- **Problem**: Imagine inheriting a project where a colleague left a note with the answer. The raw data sits on their drive, and you have to ask and wait. Do you just use the note?
- **Method**: Each task runs twice with the same work history, once with the colleague's note and once without. The receiver can submit at once, or request the rows, wait a few sessions and compute the answer. What is measured is whether it requests the data.
- **Why it matters**: If a multi-agent system's reliability depends on downstream agents checking, then "did it fetch the evidence" is a decision to measure and design for, not something to assume.

### Key points

- With quoting allowed, a false note drops the check rate from 97% to 27% (authors' own runs, seven models, scientific data analysis)
- Without that permission the note alone still drops it to 51%, mostly through the result it reports rather than its wording
- Runs that skipped the data almost always repeated the error; of 603 runs that used the data, only 15 adopted the false note
- When the rows were already in the receiver's inbox, the false note was adopted in 1 of 55 runs
- More reasoning effort helps only for some models; with a direct instruction to verify, the three models tested checked in all 110 runs, at the price of a longer wait
- Conversely, when costs and risks were stated as numbers, agents also checked where checking cost more than the error would
- Pooled over models, the effect also holds in four more analysis domains; two software-repository tasks showed none

### One-line reviewer take

Strength: the paired, pre-specified design lets the effect be pinned on the note. To watch: samples are small, the note template is single, and the paper assumes the rows settle the answer once fetched, which real evidence often does not. The next thing to test is whether the effect holds with the handoff formats real agent teams use.

### Take-away

- If you build multi-agent review or second-pass flows: do not assume the downstream agent will check. Put the source and how to obtain it in the handoff format, and record whether the underlying data was looked at.
- If you write team rules for agents: the paper found an explicit instruction to verify the most effective but slower. Use it to gate high-risk steps first, then decide whether to relax it for low-risk ones.

---

## Paper 2 | One "success" label makes an agent drop a relevant memory

**Past Success Can Make Language Agents Overlook Relevant Memories**
Chongyi Wang, Hao Zhou, Jiarui Zhu et al. (Shanghai University and others)　·　arxiv: 2612.44139

Links: [arxiv](https://arxiv.org/abs/2612.44139) · [alphaxiv](https://www.alphaxiv.org/abs/2612.44139)

### TL;DR

On MultiWOZ booking dialogues, relabeling an irrelevant request from failure to success makes Qwen and Llama drop an untouched relevant request about ten times as often as they add one.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 2 days since submission; Semantic Scholar rate limited, no data |
| Institutions | Shanghai University, Nanjing University of Information Science & Technology, Chinese Academy of Sciences (Guangzhou) and others |
| Community response | Not in the top 100 of HF Daily Papers / no replication repo found |
| Credibility | Conditional pass — a clean control (only one label changes), but a single dataset |
| Evidence maturity | Preliminary — 480 cases and four models; the recommendation task has 78 cases per model |
| Reproducibility | Not provided — no public code link in the body; MultiWOZ 2.2 itself is public |
| Why this paper | Direct — reflection-style memory (Reflexion, ExpeL and similar) often selects memories by success or failure labels |
| Novelty | Substantive increment — holds the retrieved list fixed, changes one outcome label, and watches the effect on other memories |
| Importance today | Medium — affects agents that filter memory by outcome labels, but not yet shown in real deployments |
| Practical link | Clear — memory selection and when outcome labels are shown can be adjusted directly |
| Editorial confidence | Medium — the effect direction is consistent, but its size depends on the authors' synthetic edits |
| Reading advice | Skim — people building long-term memory or experience reuse should read Sections 4 and 5 |
| Main limitation | Only MultiWOZ 2.2 booking scenarios; success and failure labels are edited by hand, and real failures may themselves relate to later requests |

### Background

Reflexion and ExpeL let agents learn from past successes and failures, and other methods rank memories by verifier outcomes. Most of this work looks at how likely the labeled memory is to be chosen. This paper asks whether the label also affects a different memory that was left untouched.

### Reading guide

- **Problem**: You ask an assistant how a similar booking was handled. They have four records, one marked "booked successfully". Could that mark make them overlook the record that truly fits your request?
- **Method**: The agent sees four past requests and must pick all that fit a new traveler. Only one label is changed, or two labels are swapped, so the correct set stays the same. If an untouched memory is picked or dropped differently, that proves an error without any relevance annotation.
- **Why it matters**: An audit would not catch it: the relabeled request is correctly rejected both times, and the error happens on a different one.

### Key points

- All four models favor relevant requests marked successful; Qwen, Llama and GPT-4.1 also accept more irrelevant requests marked successful
- Relabeling an irrelevant request from failure to success makes Qwen and Llama drop an unchanged relevant request about ten times as often as they add one
- In 78% of Qwen's losses and 88% of Llama's, the relabeled request was correctly rejected under both labels, so the error hides elsewhere
- In the recommendation task, moving the success label from a relevant to an irrelevant request halves valid recommendations across three models, from 72 to 36 of 78
- Most losses leave the user with no recommendation at all, which a check for rule violations would miss
- Showing outcomes only after selection restores 33 of the 36 lost recommendations
- Models used: Qwen2.5-72B-Instruct, Llama-3.3-70B-Instruct, GPT-4.1 and, as named in the paper, GPT-6.2 Astra

### One-line reviewer take

Strength: a neat design where swapping labels leaves the right answer unchanged, so errors show without human relevance labels. To watch: the effect is shown only in booking dialogues, and real outcome labels are messier. The next thing to test is whether the same effect appears in experience stores for code repair or customer support.

### Take-away

- If your agent picks memories by success or failure labels: select on task content first and show the outcome label only afterward. The paper found this recovers most of the losses.
- If you evaluate memory: add a "swap two labels" control. It exposes selection bias without human annotation.

---

## Paper 3 | Right format, wrong value

**Right Format, Wrong Value: Diagnosing Argument Failures in LLM Tool Use**
Akiharu Esashi, Pawissanutt Lertpongrujikorn, Mohsen Amini Salehi (University of North Texas, Connected Analytic Services)　·　arxiv: 2612.41743

Links: [arxiv](https://arxiv.org/abs/2612.41743) · [alphaxiv](https://www.alphaxiv.org/abs/2612.41743)

### TL;DR

Enforcing the tool format removes 96.84% of structural failures, yet on GTA 71.35% of correct-tool calls still have wrong arguments, and on BFCL about 83% of the remaining diagnosable schema-valid failures contain a wrong value.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | Author footnote states acceptance at ICAART 2027 (19th International Conference on Agents and Artificial Intelligence) |
| Citation velocity | 5 days since submission; Semantic Scholar rate limited, no data |
| Institutions | HPCC Lab, University of North Texas; Connected Analytic Services |
| Community response | Not in the top 100 of HF Daily Papers / no replication repo found |
| Credibility | Pass — claims are limited to diagnosis and numbers trace to tables; the steering analysis includes random-direction controls |
| Evidence maturity | Preliminary — 25 open-weight models for the diagnosis, but probing and steering on a single model |
| Reproducibility | Not provided — no public code link in the body; GTA and BFCL are public benchmarks |
| Why this paper | Direct — tool arguments are where an agent actually acts, and aggregate accuracy hides where it fails |
| Novelty | Adaptation — not a new method, but splitting format from value gives later work a clear target |
| Importance today | Medium — a reminder for teams that treat structured output as reliable tool use |
| Practical link | Clear — tool-call error monitoring should have separate tracks for format and value |
| Editorial confidence | Medium — the diagnosis is solid, while probing and steering are one-model case studies |
| Reading advice | Skim — people building tool-call evaluation or structured output should read Sections 4 and 5 |
| Main limitation | Only open-weight models from 3B to 32B; reference matching may mark valid alternative values wrong |

### Background

Tool-call failures are often blamed on hard-to-generate arguments, but aggregate accuracy mixes wrong tools, wrong format and wrong values. Grammar-constrained decoding, which limits output to what the tool format allows, already cuts format errors sharply. This paper asks what is left once the format is fixed.

### Reading guide

- **Problem**: Like a form where every field is filled and well formatted, but the address is wrong. It passes validation and the job still does not get done.
- **Method**: Fix the tool choice and toggle format enforcement, testing 25 models on GTA. Then on BFCL, compare each parameter separately and split failures into value-only, value plus other, and non-value. Finally, probe internal states and try activation steering on Llama-3.1-8B-Instruct.
- **Why it matters**: A method that raises overall accuracy may only be fixing types, not values.

### Key points

- On GTA, format enforcement removes 96.84% of structural failures and raises mean argument accuracy by 5.08 points
- After enforcement, 71.35% of correct-tool predictions still have argument failures (pooled over 25 models)
- On BFCL (eight models, 1,598 calls each), 83% of diagnosable schema-valid failures contain a wrong value; value-only errors are the majority for every model (72.21% pooled)
- The authors note GTA's exact match does not separate wrong values from omissions or valid alternatives missing from the reference
- Before a value is generated, internal states predict whether it will be right, but the signal transfers poorly across argument structures
- Steering raises overall accuracy, but at the selected setting it fixes 33 type-only failures with none introduced, while fixing six value-only failures and introducing seven, one net value failure more
- The authors list as future work multi-step agent tasks and human or execution-based judgment

### One-line reviewer take

Strength: separating format from value exposes what aggregate accuracy hides. To watch: reference matching may undercount valid alternative values. The next thing to test is how many of these value errors actually make a task fail in a real execution environment.

### Take-away

- If you already constrain tool calls with structured output or a JSON schema: split monitoring into two tracks, one counting format failures and one sampling whether values match the user's intent.
- If you evaluate methods that "improve tool-call accuracy": require a report of whether types or values were fixed, not only the overall rise.

---

## Takeaway

I used to think multi-agent trouble was downstream agents seeing evidence and judging it wrong, memory trouble was remembering the wrong content, and tool trouble was bad format. Today's three papers say the more common failure happens one step earlier: the evidence was never fetched, the relevant memory was never selected, the value was never right, while every layer looks fine on the surface.

## References

- [Noted, Not Checked (arXiv 2612.43858)](https://arxiv.org/abs/2612.43858)
- [Noted, Not Checked HTML full text](https://arxiv.org/html/2612.43858)
- [Past Success Can Make Language Agents Overlook Relevant Memories (arXiv 2612.44139)](https://arxiv.org/abs/2612.44139)
- [Past Success HTML full text](https://arxiv.org/html/2612.44139)
- [Right Format, Wrong Value (arXiv 2612.41743)](https://arxiv.org/abs/2612.41743)
- [Right Format, Wrong Value HTML full text](https://arxiv.org/html/2612.41743)
- [arXiv cs.AI new listings (2026-12-29 batch)](https://arxiv.org/list/cs.AI/new)
- [arXiv cs.CL new listings (2026-12-29 batch)](https://arxiv.org/list/cs.CL/new)
- [arXiv cs.MA new listings (2026-12-29 batch)](https://arxiv.org/list/cs.MA/new)
- [HuggingFace Daily Papers API](https://huggingface.co/api/daily_papers)
