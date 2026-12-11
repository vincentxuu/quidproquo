---
title: "Framework Update | Microsoft Agent Framework python-1.27.0"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, framework, daily, microsoft-agent-framework]
lang: en
description: "Microsoft Agent Framework python-1.27.0 marks seven BREAKING changes: shell tools only accept absolute paths, injected clients are no longer taken over by the framework, and hosting endpoint defaults are tightened"
tldr: "Microsoft Agent Framework python-1.27.0 has seven BREAKING changes: shell and Docker executables need full paths, confine_workdir is renamed, injected Cosmos and AI Search clients are opened and closed by the caller, hosting endpoint defaults are tightened, and declarative workflows waiting for external input in an old checkpoint cannot resume. The new feature is that MCP information-flow labels now travel with tool results."
series:
  name: "AI Framework Changelog"
  order: 83
---

> :globe: [中文版](/posts/daily/2026-12-09-framework-microsoft-agent-framework-python-1.27.0)

## Version info

| Item | Value |
|---|---|
| Framework | Microsoft Agent Framework (MAF) |
| Version | python-1.27.0 |
| Previous | python-1.26.0 |
| Released | 2026-12-08 |
| Release notes | [python-1.27.0](https://github.com/microsoft/agent-framework/releases/tag/python-1.27.0) |
| GitHub | [microsoft/agent-framework](https://github.com/microsoft/agent-framework) |
| Stars | Today's API reading looked wrong and was not used (14.6k in November) |

## Why this release matters

When this site covered python-1.25.0 in November, MAF spent a whole release on state isolation across calls. 1.27.0 continues that line, but this time it removes places where the framework assumed too much on your behalf: shell tools no longer look up executables through relative `PATH` entries, the framework no longer closes database clients you pass in, and hosting endpoints no longer return exception details to callers. Each of these makes existing code fail right after upgrading. In return, when an agent runs commands or touches external resources, the developer decides the behavior explicitly.

## Key changes

- **MCP information-flow labels travel with results** ([#9879](https://github.com/microsoft/agent-framework/pull/9879)): `agent-framework-core`, `hyperlight` and `monty` keep an MCP server's information-flow labels on generated tool results, across retries, persistence and replay → deployments that use labels to control where data may flow do not lose those restrictions when something reruns.
- **Monty no longer blocks the event loop** ([#10312](https://github.com/microsoft/agent-framework/pull/10312)): guest code runs in worker processes with a 30-second default limit; calls sharing writable mounts are serialized → an infinite loop in model-generated code no longer stalls the whole service.
- **MCP tool descriptions refresh in place** ([#10572](https://github.com/microsoft/agent-framework/pull/10572)): after a successful reload, retained tools get updated descriptions and schemas while keeping their instances and caller configuration.
- **MCP catalog limits in declarative** ([#10601](https://github.com/microsoft/agent-framework/pull/10601)): the reserved `tools/list` operation also enforces page and item limits, and approved tool arguments are sent unchanged.
- **Approvals in mixed batches are not revoked by a settings change** ([#10481](https://github.com/microsoft/agent-framework/pull/10481)): the release clarifies that recorded approval for a mixed tool batch stays valid even if `approval_mode` changes before resume.
- **Dependency cooldown** ([#10643](https://github.com/microsoft/agent-framework/pull/10643)): when the repo resolves new dependencies, it excludes package versions published to PyPI in the previous seven days → this is supply-chain protection for the project itself. Given that MAF's own packages were backdoored on PyPI in November, it is a practice worth copying.

## Breaking changes

- Shell and Docker executables ([#10318](https://github.com/microsoft/agent-framework/pull/10318), [#10487](https://github.com/microsoft/agent-framework/pull/10487)):
  - `shell="bash"` → `shell="/bin/bash"`; `DockerShellTool()` → `DockerShellTool(docker_binary="/usr/bin/docker")`
  - `confine_workdir=True` → omit it (the default); `confine_workdir=False` → `disable_workdir_reset_on_each_call=True`
  - Why the rename: the old name suggested commands were confined to the working directory, when it only resets the directory before each command
  - Affected: deployments using `LocalShellTool`, `DockerShellTool` or `AGENT_FRAMEWORK_SHELL`; relative `PATH` entries are ignored, so a local executable must be called as `./tool`.
- `FileCheckpointStorage` rejects absolute, rooted and drive-prefixed checkpoint IDs ([#10479](https://github.com/microsoft/agent-framework/pull/10479)):
  - `"/data/Round-A"` → `"./Round-A"`
- Injected Cosmos memory clients belong to the caller ([#10457](https://github.com/microsoft/agent-framework/pull/10457)): the provider no longer initializes or closes them, and ignores `prompts_dir`, `auto_extract` and `processor_config`.
- Injected Azure AI Search clients take precedence over connection settings and are closed by the caller ([#10455](https://github.com/microsoft/agent-framework/pull/10455)): `managed_client=True` no longer transfers ownership and emits a deprecation warning.
- Hosting packages (a2a, mcp, responses, telegram) tighten defaults ([#10492](https://github.com/microsoft/agent-framework/pull/10492)):
  - options outside the default allow-list of `responses_to_run()` must be passed explicitly via `allowed_options`
  - workflow agents use `WorkflowState` instead of `AgentState`
  - MCP failures return an error result with fixed text instead of exposing exception text through a JSON-RPC error; Telegram file resolvers may only return a `data:` URI or a credential-free URL
- Declarative external-loop continuations are stored per request ([#10600](https://github.com/microsoft/agent-framework/pull/10600)): runs checkpointed by an older version while waiting for external input cannot resume and must be restarted.
- Foundry embeddings move to the resource's OpenAI-compatible route ([#10493](https://github.com/microsoft/agent-framework/pull/10493)): image support and legacy serverless inference hosts are removed, along with `text_client`, `image_client` and `image_model`; image or multimodal embeddings move to `CohereEmbeddingClient` in `agent-framework-cohere`.

Two more items are not marked BREAKING but deserve attention: with Redis 8 and an injected client, set `protocol=2`; with OpenTelemetry SDK 1.46 or later, log export needs `opentelemetry-instrumentation-logging`.

## Migration guide

### Upgrading from python-1.26.0 to python-1.27.0

```bash
# Step 1: update the dependency
pip install --upgrade "agent-framework==1.27.0"

# Step 2: deal with declarative workflow runs waiting for external input first (they cannot resume after upgrading)
```

```python
# Step 3: give shell tools full paths
# Old
tool = LocalShellTool(shell="bash", confine_workdir=False)
docker = DockerShellTool()
# New
tool = LocalShellTool(shell="/bin/bash", disable_workdir_reset_on_each_call=True)
docker = DockerShellTool(docker_binary="/usr/bin/docker")
```

Code that injects a Cosmos memory or Azure AI Search client now owns its lifecycle: for Cosmos, initialize the client with `create_memory_store()` or `connect_cosmos()` before handing it to the provider; for AI Search, close the client when the application shuts down, or pass connection settings and let the framework create it.

If Monty needs more than 30 seconds, set `resource_limits={"max_feed_duration_secs": <seconds>}`. Passing `resource_limits=None` keeps the 30-second default; to remove the limit, write `{"max_feed_duration_secs": None}` explicitly.

## Compared with other frameworks

On the same day, LangGraph 1.3.0 had a single breaking change (dropping Python 3.10) and Pydantic AI v2.80.0 was mostly security fixes. MAF marked seven BREAKING changes at once, each with migration notes. Its release style looks like an enterprise SDK: willing to make upgrades painful in exchange for safe defaults, assuming users actually read the release notes.

## Today's takeaway

Seeing the name `confine_workdir`, I would have assumed the agent's shell was locked into its working directory. #10487 states that it only decides which directory each command starts in; a single command can still `cd` elsewhere or use an absolute path. The rename exists because the old name implied a sandbox. Real isolation needs `DockerShellTool`.

## References

- [Microsoft Agent Framework python-1.27.0 release notes](https://github.com/microsoft/agent-framework/releases/tag/python-1.27.0)
- [microsoft/agent-framework on GitHub](https://github.com/microsoft/agent-framework)
- [Full diff python-1.26.0...python-1.27.0](https://github.com/microsoft/agent-framework/compare/python-1.26.0...python-1.27.0)
- [PR #10318: require full paths for shell and Docker executables](https://github.com/microsoft/agent-framework/pull/10318)
- [PR #10492: harden hosting endpoint defaults](https://github.com/microsoft/agent-framework/pull/10492)
- [PR #10487: rename confine_workdir to disable_workdir_reset_on_each_call](https://github.com/microsoft/agent-framework/pull/10487)
- [PR #9879: preserve MCP information-flow labels](https://github.com/microsoft/agent-framework/pull/9879)
- [Framework Update | Microsoft Agent Framework python-1.25.0](/posts/daily/2026-11-09-framework-microsoft-agent-framework-python-1.25.0-en)
- [Security alert: Microsoft Agent Framework packages backdoored with a .pth startup hook](/posts/daily/2026-11-19-security-microsoft-agent-framework-pypi-credential-stealer-en)
- [LangGraph 1.3.0 release notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0)
- [Pydantic AI v2.80.0 release notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0)
