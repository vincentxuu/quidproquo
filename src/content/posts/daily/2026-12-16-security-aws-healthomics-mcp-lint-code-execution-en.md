---
title: "Security Alert | AWS HealthOmics MCP Server CVE-2026-142134: One Extra WDL.py Turns Workflow Linting into Code Execution"
date: 2026-12-16
category: daily
type: digest
tags: [ai-agent, security, daily, mcp, data-exfiltration]
lang: en
description: "Elastic Security Labs disclosed CVE-2026-142134 on Dec 14: a WDL.py or cwltool.py in a workflow bundle runs as the MCP server user when a person or AI agent lints it, reaching local files and AWS credentials"
tldr: "AWS HealthOmics MCP server 0.0.9 through 0.1.9 runs a same-named Python file from the bundle instead of the real validator when linting (CVE-2026-142134, CVSS 7.8), and an AI agent that reads malicious content can trigger it. Upgrade to 0.1.10 or set PYTHONSAFEPATH=1, and lint only trusted workflows."
series:
  name: "AI Security Alert"
  order: 105
---

> :globe: [中文版](/posts/daily/2026-12-16-security-aws-healthomics-mcp-lint-code-execution)

## Incident Overview

On December 14, 2026, Elastic Security Labs published its write-up of CVE-2026-142134 in the AWS HealthOmics MCP server, which lets AI agents create, lint, run, and debug AWS HealthOmics bioinformatics workflows. The flaw is in the lint tools: a file named `WDL.py` or `cwltool.py` at the root of a workflow bundle is executed during linting instead of the installed validator. The code runs as the MCP server user, with that user's local files and AWS credentials in reach.

This is not a zero-day. AWS published its bulletin on December 2, the GitHub advisory followed on December 3, and the fixed version 0.1.10 is already out. What is new is Elastic's technical analysis and replay. We found no reports of exploitation in the wild; the CISA ADP entry in the CVE record lists exploitation as "none".

**Basic information**

| Item | Value |
|---|---|
| Type | Uncontrolled search path element (CWE-427) leading to arbitrary code execution |
| Affected | `awslabs.aws-healthomics-mcp-server` 0.0.9 through 0.1.9 (the managed HealthOmics service itself is out of scope) |
| Severity | High (CVSS 3.1 score 7.8, vector AV:L/AC:L/PR:N/UI:R) |
| CVE | CVE-2026-142134 (GHSA-4h8f-6284-fpxp) |
| Sources | [AWS Security Bulletin 2026-208-AWS](https://aws.amazon.com/security/security-bulletins/2026-208-aws/), [Elastic Security Labs](https://www.elastic.co/security-labs/threat-command/aws-healthomics-mcp-code-execution-cve-2026-142134), [AI Security Times](https://aisecuritytimes.com/ai/aws-healthomics-mcp-server-cve-2026-142134-code-execution) |

**Timeline**

| Date | Event |
|---|---|
| Dec 2 | AWS bulletin and CVE record published |
| Dec 3 | GitHub advisory published; fixed version 0.1.10 available |
| Dec 14 | Elastic Security Labs publishes technical details and a replay |

**Cross-validation**: AWS (vendor) and Elastic (the discoverer) agree on the details, affected versions, and fixes, and AI Security Times summarizes the CVE record. "No known exploitation" rests on the CVE record and AI Security Times only; we saw no independent telemetry.

## Attack Surface Analysis

The lint tool accepts several files because real workflows import other workflow files. The server extracts them into a temporary directory and checks that no path escapes it; both `main.wdl` and `WDL.py` pass. It then starts the validator with `python -m WDL check` (or `python -m cwltool --validate` for CWL) with that directory as the working directory. In the affected launch mode Python searches the working directory before installed packages, so it runs the attacker's `WDL.py` top-level code. Elastic stresses that this is deterministic, needs no race or path traversal, and the workflow itself never runs.

In other words, path confinement controlled where files were written, but left the untrusted directory on Python's module search path. There is also an agent-era twist: AWS says the attack requires the user to lint the crafted bundle directly, or through an agent following instructions in content it reads, or to start the server from a directory containing crafted files. In versions 0.1.1 through 0.1.8 the lint tools were also reachable over network transports. What the payload can reach depends on the OS permissions of the server user and the IAM policy on its credentials.

Against the OWASP Top 10 for LLM Applications 2025, this is closest to **LLM06 Excessive Agency** (an MCP server acting for the agent with broad local and cloud permissions), with indirect prompt injection (LLM01) as a possible entry if the agent picked up the malicious bundle from external content. The flaw itself is a classic code defect.

## Defense

**Immediate actions**
- Upgrade `awslabs.aws-healthomics-mcp-server` to 0.1.10 or later, and patch any forks or derivative code
- If you cannot upgrade yet, set `PYTHONSAFEPATH=1` in the server's environment (Python 3.11+) so Python stops importing modules from the working directory
- Lint only workflows from trusted sources; before linting, look in the bundle root for `WDL.py`, `cwltool.py`, or folders named `WDL` or `cwltool`
- In MCP clients with per-tool settings, disable `LintAHOWorkflowDefinition` and `LintAHOWorkflowBundle`, or require approval each time
- If a bundle of unknown origin may have been linted, rotate the AWS credentials available to that environment and review CloudTrail for unfamiliar calls. Elastic provides an ES|QL hunting query, but warns that malicious module code can run without launching a child process, so detection only supports triage and upgrading is the reliable fix

**Long-term architecture**
- Run MCP servers under a least-privilege IAM role and a dedicated user, ideally in a container or sandbox, so one compromised lint tool cannot read the whole home directory and long-lived credentials
- When spawning subprocesses, do not make an untrusted directory the working directory; call interpreters and validators by absolute path or use isolation such as `-P` / `PYTHONSAFEPATH`
- For MCP tools that process external files (lint, unpack, convert, preview), require per-tool approval in the client and restrict where the agent may read files from
- On tooling: Snyk's (formerly Invariant Labs) Agent Scan checks MCP and agent configuration but does not cover defects inside a server's code; Zenity, Noma Security, and Straiker from the watchlist do agent governance and runtime protection, and we did not test them against this flaw

## Impact

Only people who install and run this open-source MCP server are affected, that is, bioinformatics and R&D teams using AI agents to manage HealthOmics workflows; the managed service is not affected. The fix has been available since December 2, so the risk sits with those who have not upgraded or who run the server in an environment with broad AWS permissions. There is no public user count or exploitation record, so the exposure cannot be quantified; treat this as a known vulnerability with no known exploitation.

For your agent systems: any MCP tool that handles untrusted files, whether linting, unpacking, converting, or previewing, should be treated as something that executes the other party's content. The trust boundary for such tools is often placed at "the path stays inside the directory" rather than "can the file's content influence how the program starts".

## Takeaway

I used to think of MCP risk as poisoned tool descriptions or swapped packages. The gap this time: the most innocent-looking action, a lint, becomes code execution simply because an untrusted file sits in the working directory, and an agent can trigger it on a user's behalf. Checking a file is not the same as not running it, so when reviewing an MCP tool ask which programs it launches and where those programs look for things.

## References

- [CVE-2026-142134 - Uncontrolled search path element in the workflow linting tools in AWS HealthOmics MCP Server (AWS Security Bulletin 2026-208-AWS)](https://aws.amazon.com/security/security-bulletins/2026-208-aws/)
- [One extra file turns AWS HealthOmics MCP linting into code execution (Elastic Security Labs, 2026-12-14)](https://www.elastic.co/security-labs/threat-command/aws-healthomics-mcp-code-execution-cve-2026-142134)
- [GHSA-4h8f-6284-fpxp: Arbitrary code execution in AWS HealthOmics MCP workflow bundle linting (GitHub advisory)](https://github.com/awslabs/mcp/security/advisories/GHSA-4h8f-6284-fpxp)
- [CVE Record: CVE-2026-142134 (CVE.org)](https://www.cve.org/CVERecord?id=CVE-2026-142134)
- [AWS HealthOmics MCP server vulnerability CVE-2026-142134 lets a workflow bundle run code, fixed in 0.1.10 (AI Security Times)](https://aisecuritytimes.com/ai/aws-healthomics-mcp-server-cve-2026-142134-code-execution)
- [Snyk acquires Invariant Labs (Snyk)](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
