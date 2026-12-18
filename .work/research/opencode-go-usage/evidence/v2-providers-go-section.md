## Go

[OpenCode Go](/console/go) is an optional subscription for coding models tested by the OpenCode team. Subscribe in the
[console](https://opencode.ai/console), then connect your **OpenCode** account.

```text
/connect
# Select OpenCode, then sign in with your OpenCode account.
/models
```

See the [Go guide](/console/go) for usage limits, endpoints, and privacy details.



## Errors

Provider and model errors usually identify the failed stage. Check the server process environment and the exact model
ID before changing packages.

| Error or symptom | Check |
| --- | --- |
| `No model is available for session ...` | No enabled model is currently selectable. Finish the provider-specific setup, then choose a model in `/models`. |
| `Model unavailable: provider/model` | The provider is inactive, the model ID is absent or disabled, or dynamic discovery no longer returns it. For custom aliases, check the `models` map key rather than `modelID`. |
| `Cannot initialize provider/model: NAME is required to resolve the provider endpoint` | A `${NAME}` placeholder remains in `baseURL`. Set that variable on the OpenCode server or replace the template with a complete endpoint. |
| `Azure resource name is missing` | Set `providers.azure.settings.resourceName`, `AZURE_RESOURCE_NAME`, or a complete `settings.baseURL`. |
| Vertex does not appear | Set a resolvable project in provider settings or a supported project variable. ADC alone does not activate the provider. |
| Bedrock does not appear | Provide a profile or another supported AWS credential-chain input. `AWS_REGION` by itself only selects a region. |
| Ollama has no models | Confirm the server exposes `/api/tags` and `/api/show` at the path derived from `baseURL`, and that `/api/show` reports the `completion` capability. |
| `Your Google account doesn't have an eligible Google AI Ultra plan` | Sign in with the Google Account that has the plan, or check it at [ai.dev/ultra](https://ai.dev/ultra). |
| Copilot has no models | Confirm the active OAuth account has Copilot Chat access. A failed model sync is logged as `failed to sync GitHub Copilot models`. |
| `Claude Code is not installed` | Install Claude Code, or set `OPENCODE_CLAUDE_PATH` to its path. |
| `Claude Code is not logged in` | Run `claude auth login`, then connect Claude Agent again. With `configDir`, run the command the error shows for that folder. |
| `Claude Code ... is too old` | Run `claude update`. |

V2 rejects the retired provider IDs with a direct replacement. Use `azure/<model>` instead of
`azure-cognitive-services/<model>`, and `google-vertex/<model>` instead of `google-vertex-anthropic/<model>`.

