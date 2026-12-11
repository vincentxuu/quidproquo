---
title: "Framework Update | Composio core 0.34.0 and Python SDK 0.36.0"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, framework, daily, composio]
lang: en
description: "Composio's TypeScript and Python SDKs now read tool input schemas under one shared contract, so unsupported schemas fail when a tool is built; TypeScript is Zod 4 only, and the Gemini provider moves to manual function calling"
tldr: "Composio core 0.34.0 and Python SDK 0.36.0 make both SDKs interpret tool JSON Schemas under one written contract: unsupported patterns fail when the tool is built, and arguments are validated before they are sent. The cost is several breaking changes: TypeScript drops Zod 3, Python stops applying Pydantic coercions, and the Gemini provider moves to manual function calling."
series:
  name: "AI Framework Changelog"
  order: 84
---

> :globe: [中文版](/posts/daily/2026-12-09-framework-composio-core-0.34.0)

## Version info

| Item | Value |
|---|---|
| Framework | Composio |
| Version | @composio/core 0.34.0 / Python `py@0.36.0` |
| Previous | @composio/core 0.33.0 / Python 0.35.1 (both released earlier the same day) |
| Released | 2026-12-08 |
| Release notes | [@composio/core@0.34.0](https://github.com/ComposioHQ/composio/releases/tag/%40composio%2Fcore%400.34.0), [py@0.36.0](https://github.com/ComposioHQ/composio/releases/tag/py%400.36.0) |
| GitHub | [ComposioHQ/composio](https://github.com/ComposioHQ/composio) |
| Stars | About 31.5k |

## Why this release matters

Composio is the layer many agents use to reach external tools. Each tool's arguments are described by a JSON Schema, and the SDK has to translate it into whatever OpenAI, Anthropic, Gemini or LangChain accepts. Until now the TypeScript and Python SDKs each interpreted schemas their own way, and an unsupported pattern often surfaced only when the agent actually called the tool, or quietly sent the wrong arguments. This release writes the rules down as a contract that both SDKs test against the same regression data. Unsupported schemas fail when the tool is built, with an error that names the fix. For agent developers, tool errors move from runtime to startup.

## Key changes

- **Tool input schema contract v1**: a schema without `$schema` is treated as Draft 7; a declared `$schema` must exactly match the Draft 7 or Draft 2020-12 URI, and anything else (Draft 3, 4, 6, 2019-09) fails with `unsupported-dialect` → old schemas copied from elsewhere may fail at tool construction after upgrading.
- **Patterns rejected at construction**: unresolved or remote `$ref`s, reference cycles that make no progress, `$dynamicRef`, and patterns that cannot be evaluated safely or are longer than 1,024 characters → these used to fail or misbehave at runtime and are now caught early.
- **Arguments validated before sending**: agentic adapters in both SDKs validate arguments against the source schema before the tool runs, so invalid arguments raise an error on the client instead of reaching the backend → when an agent fills in bad arguments, the error comes sooner and reads clearer.
- **Execution modifiers wrap the whole batch**: `session.tools()` `beforeExecute`/`afterExecute` now run once around each provider-visible call, including local tools and the full `COMPOSIO_MULTI_EXECUTE_TOOL` batch; a batch mixing local and remote tools sends its remote part first → an approval or input request reaches the caller before any local tool acts.
- **`AsyncComposio` for Python**: asyncio apps can open the client with `async with` and await session creation and tool execution; synchronous code keeps using `Composio`.
- **Composio-managed OAuth goes through Connect Link**: `toolkits.authorize()` returns a request in `INITIATED` state; send the user to its `redirectUrl` (`redirect_url` in Python) to finish authorization.
- **TypeScript schema cache**: concurrent `tools.execute()` calls for the same tool and version share one schema fetch; past 500 entries the cache now evicts the least recently used schema.

## Breaking changes

- `inputParams: z3Schema` (Zod 3) → Zod 4.1.13 or later, or a plain JSON Schema
  - Affected: TypeScript custom tools still on Zod 3, which now throw `Custom tool schemas must use Zod 4`. The Zod peer range for core, slim and the converter becomes `>=4.1.13 <5`, and `@composio/json-schema-to-zod` drops its Zod 3 backend.
- Python validation follows JSON types: booleans are not integers, strings are not coerced into numbers, and Pydantic coercions no longer apply; RFC 3339 `time` and `date-time` values require a zone.
  - Affected: Python code relying on strings being converted to numbers automatically.
- Python `GeminiProvider` returns native, non-callable Google GenAI tools:
  - `automatic function calling` → manual function calling, passing the fetched tools to `handle_response(response, tools=tools)`
  - Affected: Python projects relying on Gemini's automatic function calling to run Composio tools. The release notes say the old automatic path discarded arguments before validation.
- `@composio/langchain` registers tools with a `z.any()` schema and carries the JSON Schema declaration as metadata: code reading fields from `tool.schema` sees `z.any()`.
- OpenAI Responses: when the same provider fetches different schemas for one tool name, pass the original tool declarations in the execution options (TypeScript) or as `tools=` (Python).

## Migration guide

### Upgrading from core 0.33.x / Python 0.35.x

```bash
# TypeScript
npm install @composio/core@0.34.0 zod@^4.1.13

# Python
pip install --upgrade "composio==0.36.0"
```

```python
# Python + Gemini: turn off automatic function calling and run the loop yourself (excerpt from the Gemini provider README)
session = composio.create(user_id="user_123")
tools = session.tools()
chat = client.chats.create(
    model="YOUR_GEMINI_MODEL",
    config=types.GenerateContentConfig(
        tools=tools,
        automatic_function_calling=types.AutomaticFunctionCallingConfig(disable=True),
    ),
)
response = chat.send_message("Find my unread emails.")
for _ in range(10):
    parts, executed = provider.handle_response(response, session=session, tools=tools)
    if not executed:
        break
    response = chat.send_message(parts)
```

If you fetch tools with `composio.tools.get(user_id=...)`, call `handle_response(response, user_id=..., tools=tools)` instead. After upgrading, build every tool you use once in CI so unsupported schemas show up before deployment.

## Compared with other frameworks

Pydantic AI v2.80.0 and Microsoft Agent Framework python-1.27.0, both covered here the same day, deal with permission boundaries when agents call tools. This Composio release works one step earlier: what a tool's arguments should look like in the first place. A tool integration layer writing its schema rules down as a contract points the same way as MCP standardizing tool descriptions: what the model filled in can be checked by a machine before the call goes out.

## Today's takeaway

I used to think a JSON Schema that parsed correctly could be used as a tool definition as-is. This contract lists Draft versions, remote references and pattern length as things to reject, which shows that the same schema can mean different constraints across SDKs and model providers.

## References

- [@composio/core@0.34.0 release notes](https://github.com/ComposioHQ/composio/releases/tag/%40composio%2Fcore%400.34.0)
- [Composio Python SDK py@0.36.0 release notes](https://github.com/ComposioHQ/composio/releases/tag/py%400.36.0)
- [ComposioHQ/composio on GitHub](https://github.com/ComposioHQ/composio)
- [Composio Gemini provider (Python)](https://github.com/ComposioHQ/composio/tree/next/python/providers/gemini)
- [Framework Update | Composio CLI 0.6.0](/posts/daily/2026-11-03-framework-composio-cli-0.6.0-en)
- [Pydantic AI v2.80.0 release notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0)
- [Microsoft Agent Framework python-1.27.0 release notes](https://github.com/microsoft/agent-framework/releases/tag/python-1.27.0)
