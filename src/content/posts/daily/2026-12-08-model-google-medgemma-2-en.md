---
title: "Model Card | Google MedGemma 2"
date: 2026-12-08
category: daily
type: digest
tags: [ai-agent, model-release, daily, google, model-family-gemma]
lang: en
description: "Google moves its open medical model MedGemma onto a Gemma 4 base, in two sizes (26B MoE and E4B), with native tool calling: querying FHIR, writing Python for clinical formulas, and answering with cited sources"
tldr: "MedGemma 2 is built on Gemma 4 and comes in a 26B MoE (4B active per token) and an E4B size, with weights on Hugging Face under the Health AI Developer Foundations terms (terms acceptance required). Google's own tests show AgentEHR F1 up 31% relative for the 26B MoE and over 2.5x for E4B versus Gemma 4, and MedCalc-Bench accuracy up 56% for E4B; Google states it must not be used directly for clinical decisions."
series:
  name: "AI Model Tracker"
  order: 124
glossary:
  - term: "MedGemma"
    def: "Google's open medical model family built on Gemma, offered to health AI developers to fine-tune and deploy on their own infrastructure"
  - term: "FHIR"
    def: "Fast Healthcare Interoperability Resources, a standard format and API for exchanging healthcare data, commonly used to query patient records in electronic health records"
---

> :globe: [中文版](/posts/daily/2026-12-08-model-google-medgemma-2)

## Model Info

| Item | Value |
|---|---|
| Model ID | `google/medgemma-2-26B-A4B-it`, `google/medgemma-2-E4B-it` (Hugging Face repo names; Google has not published a paid-API model ID) |
| Vendor | Google (Google Research, Google DeepMind and other teams) |
| Parameters | 26B MoE (4B active per token); E4B (Effective 4B) |
| Context Window | Not stated in the announcement. The base Gemma 4 26B-A4B config says 262,144 tokens; we could not confirm MedGemma 2 matches |
| Input price (USD/1M tokens) | No official API price (open weights, self-hosted; listed in Google Cloud Model Garden, pricing not published) |
| Output price (USD/1M tokens) | Same as above |
| Open source | Yes (open weights under the Health AI Developer Foundations terms, not Apache/MIT; HF requires accepting the terms to download) |
| Release date | 2026-12-03 (HF repos created 2026-12-01) |
| Official announcement | [Introducing MedGemma 2 (Google Research Blog)](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/) |
| HuggingFace | [google/medgemma-2-26B-A4B-it](https://huggingface.co/google/medgemma-2-26B-A4B-it), [google/medgemma-2-E4B-it](https://huggingface.co/google/medgemma-2-E4B-it) |
| Family | Gemma 4 (MedGemma 2 is the medical specialization; predecessors are MedGemma 1 and 1.5) |

## Highlights

- Native tool calling: chain-of-thought reasoning combined with structured function calling, so the model can tell when it lacks information, call the right tool, and process results over several turns. Positioned as the reasoning and orchestration core of clinical agents
- Querying records: on AgentEHR (an SQL-based EHR benchmark), F1 is 31% higher relative to Gemma 4 for the 26B MoE and over 2.5x for E4B; on MedAgentBench (a virtual FHIR EHR), relative accuracy is up 6% (26B MoE) and 9% (E4B)
- Clinical formulas: the model writes Python that a sandbox executes; on the MedCalc-Bench-Verified subset, relative accuracy over Gemma 4 is up 10% (26B MoE) and 56% (E4B)
- Citing sources: trained to anchor answers in supplied guidelines or literature and cite passages; on Google's internal grounded clinical QA benchmark, relative accuracy is up 5% (26B MoE) and 11% (E4B)

## Benchmark Results

| Benchmark | MedGemma 2 gain (relative to Gemma 4) | Previous generation | Best competitor |
|---|---|---|---|
| AgentEHR (SQL EHR, F1) | 26B MoE +31%; E4B over 2.5x | Compared against Gemma 4 | Not listed in the announcement |
| MedAgentBench (FHIR EHR) | 26B MoE +6%; E4B +9% | Compared against Gemma 4 | Not listed in the announcement |
| MedCalc-Bench-Verified | 26B MoE +10%; E4B +56% | Compared against Gemma 4 | Not listed in the announcement |
| Internal grounded clinical QA | 26B MoE +5%; E4B +11% | Compared against Gemma 4 | Not listed in the announcement |

:warning: Everything here is Google's own testing, and only relative gains are given: the text has no absolute scores and no like-for-like comparison against MedGemma 1/1.5 or other vendors' models (the announcement shows only a bar chart against Gemma 4, and we do not quote numbers read off a chart). The last row is an internal benchmark that outsiders cannot reproduce. Some evaluations use a lightweight harness written by Google, so results may differ under another harness.

## Versus the Previous Generation and Competitors

The comparison baseline this time is Gemma 4 itself, not MedGemma 1.5. What is certain: the medical post-training adds gains over the base, and E4B gains far more than the 26B MoE (2.5x versus 31% on AgentEHR, 56% versus 10% on MedCalc-Bench). Small models start from a weak tool-use baseline and so have more room to improve; read that gap that way, not as E4B being stronger than the 26B MoE.

Against its predecessors, the main change is positioning: Google says MedGemma 1 and 1.5 were mostly plain question answering, and version 2 targets tool-enabled workflows. The announcement says nothing about competitors. A third-party summary (cited in our earlier daily) says it trails frontier closed models such as Claude Opus 5 and GPT-5.6 Sol on benchmarks and wins on local deployability; that is secondhand and not in Google's announcement.

There is no API price to compare; the cost is hardware. The 26B MoE at 16-bit needs about 58 GB of inference memory, i.e. a single 80 GB+ GPU (A100, H100). E4B at 16-bit needs about 18 GB and runs on one 24 GB GPU or a MacBook Pro with 24 GB+ of memory; the mixed 4/8-bit `.litertlm` build needs about 4 to 5 GB and runs on phones and desktops.

## What It Means for Agent Development

Most medical AI data cannot leave the hospital or the VPC, so "runs on your own machine and does tool calling" is this model's value. It is not a replacement for general-purpose agent models; it gives locally kept medical data an agent with a usable reasoning core.

- If you are building record-query or clinical-data agents: rerun the AgentEHR and MedAgentBench style of test on your own FHIR/SQL schema first. The announced gains are relative to Gemma 4, not production-ready accuracy
- If you are building clinical calculations (dosing, risk scores): Google's approach is for the model to write Python that a sandbox runs and validates, not to compute in its head. Copy that architecture, and keep human verification
- If you are building offline or mobile apps: the 4-bit `.litertlm` E4B build is the main option, but only Google's own evaluations exist, so measure real-device latency and accuracy yourself
- Not suitable: anything that directly influences diagnosis or treatment. The official disclaimer says outputs should not directly inform clinical diagnosis, patient management or treatment, and require developer validation and adaptation; also read the Health AI Developer Foundations terms and use restrictions first

## Takeaway

Most people assume a specialized model sells on "knowing more medicine." The MedGemma 2 announcement barely discusses knowledge quizzes; its three main benchmarks are all agent work: querying records, computing formulas, citing sources. In a high-risk domain, specialization is shifting toward "does it use tools correctly," not "how much does it remember."

## References

- [Introducing MedGemma 2: Our most capable open model for health AI developers (Google Research Blog)](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)
- [google/medgemma-2-26B-A4B-it · Hugging Face](https://huggingface.co/google/medgemma-2-26B-A4B-it)
- [google/medgemma-2-E4B-it · Hugging Face](https://huggingface.co/google/medgemma-2-E4B-it)
- [google/gemma-4-26B-A4B-it config.json (context setting reference)](https://huggingface.co/google/gemma-4-26B-A4B-it/blob/main/config.json)
- [Health AI Developer Foundations terms of use](https://developers.google.com/health-ai-developer-foundations/terms)
- [2026-12-04 AI Agent Daily (MedGemma 2 mention)](/posts/daily/2026-12-04-ai-agent-daily-en)
