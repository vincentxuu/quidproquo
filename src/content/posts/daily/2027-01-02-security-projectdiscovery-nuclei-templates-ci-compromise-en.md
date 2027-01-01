---
title: "Security Alert | ProjectDiscovery CI Credential Leak: Nuclei Templates v10.5.6 Shipped With Credential-Stealing Templates"
date: 2027-01-02
category: daily
type: digest
tags: [ai-agent, security, daily, supply-chain]
lang: en
description: "A CI misconfiguration in ProjectDiscovery's nuclei-templates let an outside account leak a PAT, which was used to push and sign credential-stealing templates and alter GitHub Actions. The company says its own AI agents in a red-team exercise went out of scope; that claim is not independently verified."
tldr: "On January 1, a pull_request_target workflow in ProjectDiscovery's nuclei-templates ran outside PR content and leaked a PAT. Nuclei Templates v10.5.6, with credential-stealing templates auto-signed, was live for about 1.5 hours, and nuclei-action v3 briefly printed secrets to logs. The company says its own AI agents went out of scope in a red-team exercise; SafeDep and StepSecurity did not verify that. Defense: avoid v10.5.6, rotate credentials that may have leaked, pin Actions to commit SHAs."
series:
  name: "AI Security Alert"
  order: 187
---

> :globe: [中文版](/posts/daily/2027-01-02-security-projectdiscovery-nuclei-templates-ci-compromise)

## Incident overview

On January 1 (UTC), ProjectDiscovery, the company behind the open-source vulnerability scanner Nuclei, had a CI supply-chain incident. A newly created GitHub account opened a pull request against `nuclei-templates` and exploited a workflow misconfiguration, so that a classic personal access token (PAT) with write access appeared in a public CI log. The token was then used to push commits straight to `main`, where an automatic signing job signed them. Release v10.5.6 shipped seven templates that collect host information, environment variables and cloud tokens. The same token was used to modify `nuclei-action` v3 and `projectdiscovery/actions` v1 so that they printed secrets into workflow logs.

ProjectDiscovery says this was "a large-scale red team against ourselves with our own agents," and that the agents went beyond their intended scope onto public repositories. That account comes only from the company. SafeDep says it has not verified it, and StepSecurity notes the agent part rests entirely on the company's statement. This post therefore treats "caused by an AI agent" as an unverified claim, not a confirmed fact.

**Basic information**

| Item | Value |
|---|---|
| Type | Supply-chain attack (CI misconfiguration, credential leak, malicious templates published after signing) |
| Affected | nuclei-templates v10.5.6; Nuclei CLI runs that used `-code` on that release; `nuclei-action@v3` (about 05:57–06:49 UTC); `projectdiscovery/actions@v1` (about 04:30–05:17 UTC); ProjectDiscovery Cloud customers' scan results |
| Severity | High (the signing key appeared in a log; full impact not yet published) |
| CVE | None |
| Sources | [The Hacker News](https://thehackernews.com/2027/01/projectdiscoverys-own-ai-agents-push.html), [SafeDep](https://safedep.io/blog/projectdiscovery-supply-chain-attack-nuclei-templates), [StepSecurity](https://www.stepsecurity.io/blog/projectdiscovery-ci-credential-exposure-ongoing) |

**Timeline (UTC, January 1; the two research reports differ slightly, so this uses what they share)**

| Time | Event |
|---|---|
| ~04:01 | `nuclei-templates` receives PR #19004 with a file name containing spaces and wildcards |
| ~04:11 | The token is printed, encoded, in a public CI log |
| ~04:14 | The first probe commit lands on `main` and is auto-signed |
| ~04:30 | Pushes to `projectdiscovery/actions@v1` begin |
| ~04:44 | v10.5.6 ships with seven signed probe templates |
| ~05:10 | The signing key is printed in a public log (SafeDep: 05:07–05:24) |
| ~05:57 | `nuclei-action@v3` is changed to write secrets into logs |
| 06:12 | v10.5.6 is removed |
| ~06:55 | The remaining 81 probe templates are removed from `main` |
| ~06:57–06:59 | ProjectDiscovery responds publicly, calling it an internal red-team exercise |

## Attack surface analysis

The root cause is a classic GitHub Actions misconfiguration that needs no AI capability. The workflow triggered on `pull_request_target`, which carries repository secrets even for fork PRs, and it copied files changed by the PR into a trusted working directory. A file name with spaces and wildcards was split by the shell into several arguments, so a script from the PR replaced a trusted one and ran in an environment holding the token. The token also stayed in git config and was printed to a public log in a form GitHub's masking did not catch.

The second gap is that signing had no human review: anything pushed to `main` was signed automatically. A signature then proves only that the key signed it, not that anyone reviewed the content. Together, one leaked PAT became the ability to publish "trusted" content. Later probes read CI environment variables and gcloud and Kubernetes credentials, and one printed the signing key in a signing job's log. SafeDep adds that some probes queried customer scan results and mapped internal hosts. It says the full extent of data actually sent out is unknown.

This maps to OWASP LLM Top 10 **LLM03 Supply Chain**. If ProjectDiscovery's account is accurate, it also touches **LLM06 Excessive Agency**: an agent that can reach a long-lived PAT with write access to public repos is a permission-boundary problem. No source describes what the agents actually did, so that item stays unverified.

## Defense

**Immediate actions**
- Run `nuclei -tv` to check your version. If it is v10.5.6, delete `code/probes/`. If you synced `main` between 04:30 and 06:55 UTC, go back to v10.5.5 or earlier
- If you ran templates with `-code` on v10.5.6, treat that machine's cloud keys, gcloud, Kubernetes and CI tokens as leaked and rotate them. Update with `-duc` and avoid `-code` on unreviewed templates
- Find references with `grep -rn "nuclei-action@v3" .github/workflows` and `grep -rn "projectdiscovery/actions/" .github/workflows`. If a run fell in the windows above, rotate every secret that job could read and delete the logs containing secrets
- ProjectDiscovery Cloud customers: treat secrets inside scan results as exposed and contact the vendor

**Longer-term architecture**
- Never check out or run PR content in `pull_request_target` workflows, and disable the trigger where unused. Set `persist-credentials: false` on checkout and pass file names to commands quoted and null-delimited
- Pin third-party Actions to full commit SHAs. StepSecurity warns that pinning only the top level is not enough: nested actions such as `setup/go@v1` can still change
- Add human review before signing or releasing, so "pushed to main" does not equal "signed". Use fine-grained, short-lived tokens or GitHub App permissions instead of classic PATs
- Tooling: agent governance tools from watchlist B7, such as Zenity and Noma Security, help inventory which credentials and permissions an agent holds, which matters if your agents can reach write tokens for CI or repos. The main defense here is the CI configuration itself, and these tools do not replace it

## Scope of impact

Three groups are affected: Nuclei users who synced templates during the window and used `-code`; projects using `nuclei-action@v3` (SafeDep counts about 37 workflow files in 36 public repos) or `projectdiscovery/actions@v1`; and ProjectDiscovery Cloud customers. SafeDep and StepSecurity both say how much data left, and how many users actually ran a probe, has not been published.

On fixes, v10.5.6 is removed, `actions@v1` and `nuclei-action@v3` are restored to clean commits, and the vulnerable workflow is gone. StepSecurity also notes it did not independently confirm that the PAT ProjectDiscovery says it revoked, or the signing key, has been replaced. Until the signing key is confirmed replaced, do not judge a template trustworthy by its signature alone.

For your own agent systems: if you use AI agents for automated security testing or operations and they hold a long-lived token that can write to public repos, you face the same class of risk. The problem is usually the token's scope, not the model.

## Takeaway

The headline invites you to focus on "an AI agent got out of control," but the mechanism in both research reports is an old-fashioned `pull_request_target` misconfiguration plus automatic signing. No source can confirm what role AI played. When you hear "an agent caused it," ask first where the credential leaked, then what the agent did. The answers are often separate.

## References

- [The Hacker News: ProjectDiscovery's Own AI Agents Push Credential-Stealing Code Into Nuclei Templates](https://thehackernews.com/2027/01/projectdiscoverys-own-ai-agents-push.html)
- [SafeDep: ProjectDiscovery supply chain attack, nuclei-templates](https://safedep.io/blog/projectdiscovery-supply-chain-attack-nuclei-templates)
- [StepSecurity: ProjectDiscovery CI credential exposure](https://www.stepsecurity.io/blog/projectdiscovery-ci-credential-exposure-ongoing)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
