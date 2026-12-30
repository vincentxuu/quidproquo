---
title: "Framework Update | Google ADK for Java 2.0.0"
date: 2026-12-18
category: daily
type: digest
tags: [ai-agent, framework, daily, adk-java]
lang: en
description: "ADK for Java 2.0 adds graph workflows: the order of steps lives in code, the model only handles nodes that need judgment, and security defaults such as code execution get stricter"
tldr: "Google ADK for Java 2.0.0 is a new major version built around Workflow: agents, Java functions, tools and nested flows become nodes, and routing, parallel branches, retries and human approval are decided by code. Most 1.x apps keep working, but defaults for the code-execution sandbox, file URIs and YAML config paths are stricter."
series:
  name: "AI Framework Changelog"
  order: 91
---

> :globe: [中文版](/posts/daily/2026-12-18-framework-adk-java-2.0.0)

## Version Info

| Item | Value |
|---|---|
| Framework | Google Agent Development Kit (ADK) for Java |
| Version | v2.0.0 |
| Previous | v1.16.0 |
| Released | 2026-12-14 (GitHub release; announced on the Google Developers Blog 2026-12-16) |
| Release Notes | [v2.0.0](https://github.com/google/adk-java/releases/tag/v2.0.0) |
| GitHub | [google/adk-java](https://github.com/google/adk-java) |
| Stars | Not retrieved today |

## Why This Release Matters

ADK 1.x leaned on hierarchy: sequential, parallel and loop agents plus dynamic delegation let a model coordinate open-ended work. 2.0 adds another route: fix the order of steps in code and bring the model in only where judgment is needed. Google's reasoning is that enterprise Java backends often require policy checks a model cannot skip, fan-out/fan-in synchronization, bounded retries and durable human-approval checkpoints.

Under the hood, `BaseAgent` now extends `BaseNode`, and `Workflow` is itself a Node. LLM agents, plain Java functions, tools and nested workflows can all be wired together as nodes, and a Workflow runs through the same `App` and `Runner` as an agent, so hosting code does not change. ADK Python and Kotlin already use the same graph model; Java now catches up.

## Key Changes

- **Graph workflows**: connect `LlmAgent`, `FunctionNodes.of(...)`, `ToolNodes.asNode(tool)` and nested Workflows with `Workflow.builder().edges(g -> g.fromStart().chain(...))`. Graph structure and the types passed between nodes are validated when the graph is built, so a mis-wired step fails at construction, not in production.
- **Routing, parallel branches and loops**: a node can call `ctx.routes(...)`, and `route(r -> r.on("billing").then(billing))` maps each route to an edge. `ClassifierNode` lets a classifier such as an LLM choose the route; parallel branches merge at a `JoinNode`; edges can loop back. The official triage sample uses a 0.7 probability threshold for urgency.
- **Agent execution modes**: `AgentMode` offers `SINGLE_TURN` (answer once), `TASK` (handle a delegated task until it calls `finish_task`) and `CHAT` (converse with the user). With no mode set, an agent node runs as `SINGLE_TURN`, or as `CHAT` when it has a parent or sub-agents. A `SINGLE_TURN` sub-agent is exposed to its parent as a typed tool.
- **Retries, timeouts and user input**: `NodeConfig` sets a timeout and an exponential-backoff `RetryConfig` on any node, including `LlmAgent`. `FunctionNodes.requestInput(...)` pauses a node until a human approves, rejects or gives feedback, then resumes from that node by rebuilding progress from session events.
- **Observability**: the Dev UI renders workflow graphs; OpenTelemetry traces workflows as `invoke_workflow` spans, nodes as `invoke_node` and each model call as `generate_content`.
- **Surrounding integrations**: updated Anthropic Claude support (including extended thinking blocks), two-way Spring AI and Spring Boot integration, Gemini context caching (`ContextCacheConfig`), an opt-in `CallToolResultMapper` for MCP tool output, and A2A tasks resumable across turns.

## Breaking Changes

The release notes limit breaking changes to tightened security defaults and say they expect 1.x users to upgrade:

- `ContainerCodeExecutor` now runs each execution in a fresh hardened container by default: no network, read-only rootfs, 64 MiB `/tmp`, 512 MiB memory, 128 PIDs, 60 s timeout, all Linux capabilities dropped. Use `setNetworkEnabled(true)` for network access or `setStrictSandbox(false)` to restore the old shared, unrestricted container.
- YAML `config_path` now rejects absolute paths, relative paths escaping the parent directory, and symlinks resolving outside it.
- The dev server's `adk.agents.confine-to-source-dir` now defaults to `true`, and HTTP clients can no longer set `app:` or `user:` state; set it from agent, tool or callback code instead.
- File URIs from callers and remote agents no longer reach the model by default; they become text placeholders, except for the session's own artifacts. Allow trusted locations with `FileUriPolicy.allowPrefixes(...)`, or restore the old handling of `gs`, `http`, `https` and Gemini Files API names with `FileUriPolicy.allowStandardUris()`.
- Scope: apps that use a root agent rather than a workflow need no changes unless they rely on these defaults. Teams storing sessions in their own database are advised to store each event as JSON, since workflows add fields such as `Event.output()`, `Event.nodeInfo()`, `Event.isolationScope()` and `EventActions.route()`.
- The 1.x branch only receives fixes for specific bugs on request.

## Migration Guide

### Upgrading from 1.x to 2.0.0

```xml
<!-- Step 1: update the dependency (Java 17+ required) -->
<dependency>
  <groupId>com.google.adk</groupId>
  <artifactId>google-adk</artifactId>
  <version>2.0.0</version>
</dependency>
```

```java
// Step 2: if you relied on the old permissive defaults, restore them explicitly
// allow network in code execution
codeExecutor.setNetworkEnabled(true);
// or go back to the shared, unrestricted container (not recommended)
codeExecutor.setStrictSandbox(false);

// allow file URIs from a trusted location to reach the model
FileUriPolicy.allowPrefixes("gs://my-bucket/");

// Step 3 (optional): replace the root agent with a Workflow
App app = App.builder().name("my_app").rootNode(workflow).build();
```

To load compiled agents from outside the source directory in the dev server, set `adk.agents.confine-to-source-dir` to `false`. Class and method names come from the release notes and Google's blog post; `codeExecutor` is an illustrative variable name.

## Comparison With Other Frameworks

Google has now converged ADK's Python, Kotlin (2.0 on 2026-12-09) and Java editions on one graph model. For companies already running on the JVM, deterministic flows no longer require switching to a Python framework, and that is the main difference.

## Takeaway

I assumed major versions of agent frameworks mostly add more autonomy. ADK for Java 2.0 goes the other way: it takes ordering, retries and human approval back from the model into code, and tightens the default sandbox at the same time. For teams shipping to production, predictability is becoming the selling point.

## References

- [ADK for Java v2.0.0 Release Notes](https://github.com/google/adk-java/releases/tag/v2.0.0)
- [google/adk-java GitHub](https://github.com/google/adk-java)
- [Announcing ADK for Java 2.0: Graph-Based Workflows for Production JVM Agents (Google Developers Blog)](https://developers.googleblog.com/announcing-adk-for-java-20-graph-based-workflows-for-production-jvm-agents/)
- [Google's ADK for Java 2.0 gives AI agents a flowchart to follow (PPC Land)](https://ppc.land/googles-adk-for-java-2-0-gives-ai-agents-a-flowchart-to-follow/)
- [google/adk-java releases Atom feed](https://github.com/google/adk-java/releases.atom)
- [Framework Update | Agno v3.3.4](/posts/daily/2026-12-15-framework-agno-v3.3.4-en)
