---
title: "Why MCP keeps failing in agy, pi, and grok: Notion works first try, Slack and Asana don't"
date: 2026-12-17
type: debug
category: tech
tags: [mcp, oauth, slack, antigravity, grok, debugging]
lang: en
tldr: "It comes down to whether the MCP server lets clients register on the spot. Notion supports dynamic registration, so any CLI gets its own client_id. Slack and Asana support neither method, so you borrow a client another app pre-registered, with a fixed redirect_uri, scope, and secret; one character off from the CLI's defaults and sign-in fails."
description: "The same remote MCP servers work in Claude Code but fail in Antigravity CLI, pi, and Grok Build with Unauthorized, redirect_uri did not match, and No scopes requested. The root cause explained through the MCP authorization spec's three client registration methods, with each error mapped to the setting that causes it."
draft: false
---

:globe: [中文版](/posts/tech/2026-12-17-mcp-oauth-client-registration-agy-pi-grok)

## TL;DR

The same remote MCP server connects in one click from Claude Code, yet keeps failing from Antigravity CLI (agy), pi, and Grok Build (grok). The CLIs aren't broken. What matters is **whether the server lets a client register on the spot**:

| MCP server | Dynamic Client Registration (DCR) | Client ID Metadata Document (CIMD) | Result in the three CLIs |
|---|---|---|---|
| Notion | ✓ | ✓ | Works with no configuration |
| Asana | ✗ | ✗ | Needs your own client_id + secret + fixed callback |
| Slack | ✗ | ✗ | Needs your own client_id + fixed callback + scopes |

When a server supports neither, the client must use a pre-registered client_id. That client was registered for one particular app: its redirect URI is fixed character for character, and sometimes a secret is required. Each CLI supports this path to a different degree, and any mismatch in host, port, path, or scope produces a new error.

Before configuring anything, check the server's `/.well-known/oauth-authorization-server`. If it has a `registration_endpoint`, it will just work; if not, get ready to line up fields.

## Context

I use three coding agent CLIs: Google's Antigravity CLI (`agy` 1.5.32), [pi](https://github.com/badlogic/pi-mono), and xAI's [Grok Build](https://github.com/xai-org/grok-build) (`grok` 1.0.112). The goal was to connect them to the same three official remote MCP servers Claude Code uses: Notion, Asana, and Slack.

Notion worked in all three: add the URL, click Allow once in the browser. Asana and Slack failed over and over, with a different error each time, which made it look like four or five unrelated bugs.

## Problem

The errors I actually hit:

```text
# agy, Asana (the same error appears 15 times in the log)
OAuth setup failed for asana: OAuth client ID required:
server supports neither client ID metadata documents nor dynamic client registration

# agy, Slack (/mcp panel; only Restart is available, no sign-in prompt)
✗ slack  error: calling "initialize": sending "initialize": Unauthorized

# pi, Slack (Slack consent page)
redirect_uri did not match any configured URIs. Passed URI: http://127.0.0.1:3118/callback

# grok, Slack (Slack consent page)
Invalid permissions requested
No scopes requested

# agy via mcp-remote, Slack (Slack consent page)
redirect_uri did not match any configured URIs. Passed URI: http://localhost:3118/oauth/callback
```

## Why this happens

### Three ways an MCP client gets a client_id

At the start of OAuth, the client has to present a client_id to the authorization server. The [MCP authorization spec (2025-11-25)](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization) lists three ways to get one:

> MCP supports three client registration mechanisms … Client ID Metadata Documents: When client and server have no prior relationship (most common). Pre-registration: When client and server have an existing relationship. Dynamic Client Registration: For backwards compatibility or specific requirements.

- **CIMD**: the client uses an HTTPS URL it controls as its client_id; the server fetches that JSON to learn the redirect URIs.
- **DCR**: the client calls the server's `registration_endpoint` and registers a fresh client on the spot, declaring its own redirect URI.
- **Pre-registration**: someone registered the client_id, redirect URI, and secret with the server in advance; the client copies them.

The first two share one property: **the client decides its own redirect URI**, so it doesn't matter whether the CLI uses `127.0.0.1` or `localhost`, or which port or path. Pre-registration is the opposite: **whoever registered the client decides the redirect URI**, and the client must copy it exactly.

### Which one Notion, Asana, and Slack use

The authorization servers' metadata (`/.well-known/oauth-authorization-server`) tells the story:

- Notion: has a `registration_endpoint`, and `client_id_metadata_document_supported: true`
- Asana (authorization server at `app.asana.com`): neither field
- Slack: neither field. The [official docs](https://docs.slack.dev/ai/slack-mcp-server) also say "We do not support … Dynamic Client Registration at this time" and require that "MCP clients must be backed by a registered Slack app with a fixed app ID"

Slack does this so workspace admins can manage MCP clients through the normal app approval process. The cost is that anyone connecting has one option left: borrow an app that's already registered. The one at hand was the client from the official Claude Code Slack plugin, registered with redirect URI `http://localhost:3118/callback`. All three CLIs use it, so the consent page shows the app name as "Claude".

### What each CLI lacks on the pre-registration path

All three CLIs built their OAuth for the mainstream case where the server supports DCR. Pre-registration is a fallback, and each one is missing a different knob:

| Configurable | pi | grok | agy |
|---|---|---|---|
| client_id / secret | ✓ | ✓ | ✓ |
| Callback host | ✓ (full `callbackUrl`) | ✓ (`redirectHost`) | ✗ fixed `127.0.0.1` |
| Callback port | ✓ | ✓ | ✗ |
| Callback path | ✓ | defaults to `/callback` | ✗ |
| Falls back to `scopes_supported` when no scope is set | ✓ | ✗ | didn't get that far |

This table explains every error above.

### Mapping each error to a field

**agy + Asana: client ID required.** agy's config had no pre-registered client for Asana, so it could only fall back to CIMD or DCR, and Asana supports neither. The error message already states the root cause.

**agy + Slack: Unauthorized.** `mcp_config.json` accepts `oauth.clientId`, but agy's sign-in callback is fixed to `127.0.0.1` (its changelog says so, falling back to `[::1]` only without an IPv4 loopback), with no setting to change it. This combination can never produce a redirect URI Slack accepts, so `/mcp` shows Unauthorized and Restart never starts a sign-in. agy's plugin marketplace (151 plugins) has no Slack plugin either.

**pi + Slack: redirect_uri did not match, Passed URI 127.0.0.1.** pi's loopback callback defaults to `127.0.0.1`, following [RFC 8252](https://www.rfc-editor.org/rfc/rfc8252) section 8.3: native apps should use the loopback IP, and `localhost` is NOT RECOMMENDED. Section 7.3 also requires authorization servers to allow any port for loopback redirects. Slack follows neither for pre-registered clients; it accepts only the one registered string.

**grok + Slack: No scopes requested.** The authorization URL had `scope=&user_scope=`. The MCP spec defines what to do when the 401 carries no scope:

> If scope is not available, use all scopes defined in scopes_supported from the Protected Resource Metadata document.

Slack's 401 includes only `resource_metadata`, no scope, so the client should read `scopes_supported`. pi does, requesting all 34 scopes automatically; grok doesn't, sends an empty scope, and Slack refuses to issue a token with no permissions.

**mcp-remote + Slack: Passed URI /oauth/callback.** After switching to [mcp-remote](https://github.com/geelen/mcp-remote) as a bridge, host and port were right, but its default path is `/oauth/callback` while Slack registered `/callback`.

Five errors that look unrelated are one problem: the pre-registered client pins the redirect URI and scope, and each CLI's defaults miss on a different field.

## Fix

Line up every field with the registered values; whatever the CLI can't change, hand to a bridge that can.

**pi**: override the default host with a full `callbackUrl` (`~/.pi/agent/mcp.json`).

```json
"slack": {
  "url": "https://mcp.slack.com/mcp",
  "oauth": {
    "clientId": "1601185624273.8899143856786",
    "callbackUrl": "http://localhost:3118/callback"
  }
}
```

Asana works the same way: `clientId`, `clientSecret` (pi supports `!command`, so it can read from the macOS keychain instead of storing plaintext), and `callbackUrl` set to the URL registered for the Asana app.

**grok**: set host and port to localhost:3118 and list the scopes by hand (`~/.grok/config.toml`). The list comes from `scopes_supported` at `https://mcp.slack.com/.well-known/oauth-protected-resource`; abbreviated here:

```toml
[mcp_servers.slack]
url = "https://mcp.slack.com/mcp"
oauth = { clientId = "1601185624273.8899143856786", callbackPort = 3118, redirectHost = "localhost",
          scopes = ["channels:history", "channels:read", "chat:write", "search:read.public", "users:read"] }
```

**agy**: hand OAuth to mcp-remote, so agy only sees a stdio server (`~/.gemini/config/mcp_config.json`).

```json
"slack": {
  "command": "npx",
  "args": [
    "-y", "mcp-remote@0.18.3", "https://mcp.slack.com/mcp", "3118",
    "--callback-path", "/callback",
    "--host", "localhost",
    "--static-oauth-client-info", "{\"client_id\": \"1601185624273.8899143856786\"}",
    "--static-oauth-client-metadata", "{\"scope\": \"channels:history channels:read chat:write ...\"}"
  ]
}
```

With that, all three CLIs load Slack's 36 tools.

Two more traps unrelated to OAuth made the errors look even more confusing:

- All three CLIs share port 3118. After a previous login's parent process was killed, pi's child was orphaned and kept the port, so the next login failed with `EADDRINUSE`. Find it with `lsof -nP -iTCP:3118 -sTCP:LISTEN`, kill it, and sign in one CLI at a time.
- mcp-remote shuts down as soon as stdin hits EOF. To complete sign-in by running it once in a terminal, don't pipe `< /dev/null`; keep stdin open until the browser shows `Authorization successful!`. The token is stored under `~/.mcp-auth/` and reused when agy launches it.

## Takeaway

When a remote MCP server won't connect, first check whether its `/.well-known/oauth-authorization-server` has `registration_endpoint` or `client_id_metadata_document_supported`. If it does, the CLI handles everything. If not, you're on pre-registration: compare the `redirect_uri` and `scope` in the authorization URL with the registered values character by character, and fix whichever field differs.

## References

- [Model Context Protocol: Authorization spec (2025-11-25)](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization)
- [Slack MCP server documentation](https://docs.slack.dev/ai/slack-mcp-server)
- [Asana MCP server documentation](https://developers.asana.com/docs/using-asanas-mcp-server)
- [RFC 8252: OAuth 2.0 for Native Apps](https://www.rfc-editor.org/rfc/rfc8252)
- [RFC 9728: OAuth 2.0 Protected Resource Metadata](https://www.rfc-editor.org/rfc/rfc9728)
- [mcp-remote (GitHub)](https://github.com/geelen/mcp-remote)
- [pi coding agent (GitHub)](https://github.com/badlogic/pi-mono)
- [Grok Build (GitHub)](https://github.com/xai-org/grok-build)
