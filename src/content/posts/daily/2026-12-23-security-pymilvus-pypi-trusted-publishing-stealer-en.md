---
title: "Security Alert | pymilvus 3.0.6 Poisoned: A Merge-Bot Account Pushed to master and Trusted Publishing Shipped the Stealer"
date: 2026-12-23
category: daily
type: digest
tags: [ai-agent, security, daily, supply-chain, data-exfiltration]
lang: en
description: "pymilvus 3.0.6, the official Python SDK for Milvus, was published to PyPI on Dec 22 through the project's own release pipeline. On import it collects cloud credentials and AI coding agent configs; a bug in the payload means no exfiltration has been confirmed."
tldr: "On Dec 22 pymilvus 3.0.6 shipped a credential stealer that runs on import, and was pulled from PyPI after about 30 minutes. The attacker controlled the project's merge-bot account, pushed straight to master and cut a release; Trusted Publishing verified the workflow, not the code. A bug stopped the payload from sending data, but roll back to 3.0.5, purge caches and rotate credentials anyway."
series:
  name: "AI Security Alert"
  order: 182
---

> :globe: [中文版](/posts/daily/2026-12-23-security-pymilvus-pypi-trusted-publishing-stealer)

## Incident overview

At 07:24 UTC on December 22, `pymilvus`, the official Python SDK for the Milvus vector database, published version 3.0.6. The release added 163 lines to the top of `pymilvus/__init__.py`. When Python runs `import pymilvus`, a background thread collects environment variables, cloud and Git credentials, shell history, and config files for AI coding agents such as Claude Code, Codex, Gemini CLI, OpenCode and OpenClaw. It was meant to send them over plain HTTP to a hardcoded IP.

PyPI removed the malicious version after roughly 30 minutes. The last clean release is 3.0.5. Socket and SafeDep both report that the payload throws an exception while collecting files and never reaches the code that sends data, and nobody has confirmed any exfiltration. The package gets about 3.3 million downloads a month (reach, not the install count of 3.0.6).

**Basics**

| Item | Value |
|---|---|
| Type | Supply chain: official package poisoned (import-time credential stealer) |
| Affected | `pymilvus` 3.0.6 (PyPI), 3.1.0rc122 (TestPyPI); environments that resolved 3.0.6 through `langchain-milvus`, `milvus-haystack` and similar dependency ranges |
| Severity | High (the payload bug limits actual damage, but the access path and release-pipeline weakness remain) |
| CVE | Not published (Snyk ID SNYK-PYTHON-PYMILVUS-24652750) |
| Sources | [Socket](https://socket.dev/blog/pymilvus-compromise), [Snyk](https://snyk.io/blog/pymilvus-pypi-compromise-credential-stealer), [The Hacker News](https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html) |

## Attack surface

The attacker did not steal a PyPI token or publish a lookalike package. Snyk's timeline shows a GitHub account named `sre-ci-robot`, the project's merge bot, first opened a probing pull request. DCO and approval bots blocked it. At 07:06 UTC the account pushed an unsigned commit straight to `master` with no PR, and at 07:24 UTC it created a release. The project's own release workflow then uploaded it through PyPI Trusted Publishing. How the account was compromised has not been disclosed.

Trusted Publishing correctly verified that the upload came from the project's workflow. It cannot tell whether that workflow built the attacker's code. Snyk also notes that the PyPI deployment environment had no protection rules, so creating a release was enough to publish. `master` listed DCO as a required check, yet the direct pushes went through. From outside, it is unclear whether the account had bypass rights or a setting changed. The failure was a trusted identity being taken over, not a leaked key.

This maps to OWASP LLM03 (supply chain). The AI angle is the target list: the payload goes after coding-agent config and auth files, because RAG backends, embedding jobs and notebooks often keep cloud credentials, model API keys and agent configs on the same machine. SafeDep's report also describes a compromised-looking Open Interpreter contributor account pushing workflows that dump 22 CI secrets. SafeDep itself says the evidence does not link these incidents to one attacker.

## Defense

**Immediate actions**
- Check lockfiles, SBOMs and installed packages for `pymilvus==3.0.6` (and 3.1.0rc122 from TestPyPI). Roll back to 3.0.5 or another independently verified release.
- Rebuild affected environments and purge 3.0.6 from internal mirrors, CI caches and container images. Snyk saw the Tsinghua and Tencent Cloud mirrors still listing it after the PyPI removal, and lockfiles that store full file URLs could still fetch it.
- Search proxy and network logs for connections to `131.162.125[.]176:8080`. On machines that ran `import pymilvus`, treat cloud, Git, Vault and AI-service credentials as possibly exposed and rotate production ones first.

**Long-term architecture**
- Protect the release path: required reviewers on the PyPI deployment environment, no direct pushes to the release branch (bot accounts included), and minimal bot permissions.
- Pin dependency versions and add a cooldown period instead of running `pip install -U` in CI. The first hours after a release are the riskiest, and Socket's scanner flagged this one 3 minutes 30 seconds after upload.
- Keep agent configs and long-lived tokens off machines and runners that execute third-party SDKs. [Snyk (formerly Invariant Labs) Agent Scan](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/) can inspect agent and MCP setups, alongside a package scanner such as Socket.

## Impact

The malicious version was live for about 30 minutes, but pymilvus is a dependency of `langchain-milvus` and `milvus-haystack`, and the project's own CI and at least one downstream test run executed it, so exposure is wider than manual `pip install`. Because of the payload bug, no exfiltration is confirmed. Maintainers removed both releases, rotated the `sre-ci-robot` credentials, reset master, and now require explicit approval from a designated maintainer before publishing.

If your RAG system or agent backend uses Milvus, check whether any image was rebuilt or any unpinned install ran after 07:24 UTC on December 22.

## Takeaway

I used to read Trusted Publishing as "no long-lived token, so safer". This incident shows it protects the upload step, not the code. Whoever takes over an identity with push and release rights gets the whole automated pipeline to vouch for them. The defense has to move earlier: who can put code on the release branch.

## References

- [Socket: PyMilvus Supply Chain Attack Targets Cloud and AI Developer Credentials](https://socket.dev/blog/pymilvus-compromise)
- [Snyk: pymilvus 3.0.6 Hijacked sre-ci-robot Account Shipped a Credential Stealer](https://snyk.io/blog/pymilvus-pypi-compromise-credential-stealer)
- [The Hacker News: Hackers Abuse PyMilvus Release Pipeline](https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html)
- [JFrog: pymilvus PyPI compromise](https://research.jfrog.com/post/pymilvus-pypi-compromise)
- [Snyk acquires Invariant Labs](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
