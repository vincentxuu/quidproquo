---
title: "MCP 接到 agy、pi、grok 為什麼一直報錯：Notion 一次就通，Slack 和 Asana 卻不行"
date: 2026-12-17
type: debug
category: tech
tags: [mcp, oauth, slack, antigravity, grok, debugging]
lang: zh-TW
tldr: "差別在 MCP server 讓不讓 client 現場註冊。Notion 支援動態註冊，任何 CLI 都能自己拿到 client_id；Slack 和 Asana 都不支援，只能借別的 app 預先登記的 client，redirect_uri、scope、secret 全是固定值，CLI 預設值差一個字就失敗。"
description: "同一組遠端 MCP server，在 Claude Code 能用，接到 Antigravity CLI、pi、Grok Build 卻反覆出現 Unauthorized、redirect_uri did not match、No scopes requested。從 MCP 授權規格的三種 client 註冊方式解釋根因，並列出每個錯誤對應的設定欄位。"
draft: false
---

:globe: [English version](/posts/tech/2026-12-17-mcp-oauth-client-registration-agy-pi-grok-en)

## TL;DR

同一個遠端 MCP server，Claude Code 一鍵就能用，換到 Antigravity CLI（agy）、pi、Grok Build（grok）卻一直報錯。原因不在 CLI 本身壞掉，而是 **server 讓不讓 client 現場註冊**：

| MCP server | 動態註冊（DCR） | Client ID Metadata Document（CIMD） | 三個 CLI 的結果 |
|---|---|---|---|
| Notion | ✓ | ✓ | 不用設定就通 |
| Asana | ✗ | ✗ | 要自備 client_id＋secret＋固定 callback |
| Slack | ✗ | ✗ | 要自備 client_id＋固定 callback＋scope |

Server 兩種都不支援時，client 只能用預先註冊（pre-registration）的 client_id。那個 client 是替某一個 app 登記的，redirect URI 逐字固定、有時還要 secret。每個 CLI 對這條路的支援程度不同，只要 host、port、path、scope 任何一項和登記值不同，就會出現一種新的錯誤。

開始設定前先查 server 的 `/.well-known/oauth-authorization-server`：有 `registration_endpoint` 就會順利，沒有就準備對欄位。

## 情境

日常用三個 coding agent CLI：Google 的 Antigravity CLI（`agy` 1.5.32）、[pi](https://github.com/badlogic/pi-mono)、xAI 的 [Grok Build](https://github.com/xai-org/grok-build)（`grok` 1.0.112）。想讓它們跟 Claude Code 一樣接上 Notion、Asana、Slack 三個官方遠端 MCP server。

Notion 在三個 CLI 都是加上網址、瀏覽器按一次允許就好。Asana 和 Slack 則一路出錯，錯誤訊息每次都不一樣，看起來像四五個不相干的 bug。

## 問題

實際遇到的錯誤：

```text
# agy，Asana（log 裡同樣的錯誤出現 15 次）
OAuth setup failed for asana: OAuth client ID required:
server supports neither client ID metadata documents nor dynamic client registration

# agy，Slack（/mcp 面板，只有 Restart 可按，不會跳登入）
✗ slack  error: calling "initialize": sending "initialize": Unauthorized

# pi，Slack（Slack 授權頁）
redirect_uri did not match any configured URIs. Passed URI: http://127.0.0.1:3118/callback

# grok，Slack（Slack 授權頁）
Invalid permissions requested
No scopes requested

# agy 改走 mcp-remote，Slack（Slack 授權頁）
redirect_uri did not match any configured URIs. Passed URI: http://localhost:3118/oauth/callback
```

## 為什麼會這樣

### MCP client 拿到 client_id 的三種方式

OAuth 授權一開始，client 必須向授權伺服器報上 client_id。[MCP 授權規格（2025-11-25）](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization)列了三種拿法：

> MCP supports three client registration mechanisms … Client ID Metadata Documents: When client and server have no prior relationship (most common). Pre-registration: When client and server have an existing relationship. Dynamic Client Registration: For backwards compatibility or specific requirements.

- **CIMD**：client 用一個自己控制的 HTTPS 網址當 client_id，server 去抓那份 JSON 就知道 redirect URI。
- **DCR**：client 打 server 的 `registration_endpoint`，現場註冊一個新 client，redirect URI 由 client 自己報。
- **預先註冊**：有人事先在 server 那邊登記好 client_id、redirect URI、secret，client 照抄。

前兩種的共通點是 **redirect URI 由 client 自己決定**，所以 CLI 用 `127.0.0.1` 還是 `localhost`、用哪個 port、哪個路徑都沒關係。第三種剛好相反，**redirect URI 由登記的人決定**，client 必須一字不差地照抄。

### Notion、Asana、Slack 各走哪一種

直接看三家授權伺服器的 metadata（`/.well-known/oauth-authorization-server`）：

- Notion：有 `registration_endpoint`，`client_id_metadata_document_supported: true`
- Asana（授權伺服器在 `app.asana.com`）：兩個欄位都沒有
- Slack：兩個欄位都沒有。[官方文件](https://docs.slack.dev/ai/slack-mcp-server)也寫明「We do not support … Dynamic Client Registration at this time」，要求「MCP clients must be backed by a registered Slack app with a fixed app ID」

Slack 這樣做是為了讓工作區管理員用一般的 app 審核流程管理 MCP client。代價是想接的人只剩一條路：借一個已經登記好的 app。手邊現成的是 Claude Code 官方 Slack 外掛的 client，登記的 redirect URI 是 `http://localhost:3118/callback`。三個 CLI 都拿這組去接，授權頁上顯示的 app 名稱會是「Claude」。

### 每個 CLI 在預先註冊這條路上缺什麼

三個 CLI 的 OAuth 都是照「server 支援 DCR」的主流情況寫的，預先註冊是備援，能調的欄位各缺一塊：

| 能設定的欄位 | pi | grok | agy |
|---|---|---|---|
| client_id／secret | ✓ | ✓ | ✓ |
| callback host | ✓（完整 `callbackUrl`） | ✓（`redirectHost`） | ✗ 固定 `127.0.0.1` |
| callback port | ✓ | ✓ | ✗ |
| callback 路徑 | ✓ | 預設 `/callback` | ✗ |
| 沒設 scope 時自動帶 `scopes_supported` | ✓ | ✗ | 未測到這一步 |

這張表就能解釋上面每一個錯誤。

### 錯誤逐一對回欄位

**agy＋Asana：client ID required。** agy 的設定裡沒有 Asana 的預先註冊 client，只能退回 CIMD 或 DCR，而 Asana 兩個都不支援。錯誤訊息其實已經把根因講完了。

**agy＋Slack：Unauthorized。** `mcp_config.json` 可以填 `oauth.clientId`，但 agy 的 sign-in callback 固定用 `127.0.0.1`（changelog 寫明，沒有 IPv4 loopback 時才退回 `[::1]`），沒有欄位可改。這個組合根本產生不出 Slack 接受的 redirect URI，`/mcp` 只剩 Unauthorized，按 Restart 也不會開始登入。agy 的外掛市集（151 個）也沒有 Slack。

**pi＋Slack：redirect_uri did not match，Passed URI 是 127.0.0.1。** pi 的 loopback callback 預設用 `127.0.0.1`，這是照 [RFC 8252](https://www.rfc-editor.org/rfc/rfc8252) 第 8.3 節的建議：原生應用程式用 loopback IP，不建議用 `localhost`。RFC 8252 第 7.3 節還要求授權伺服器對 loopback redirect 允許任意 port。Slack 對預先註冊的 client 兩條都不照做，只認登記的那一個字串。

**grok＋Slack：No scopes requested。** 授權網址裡是 `scope=&user_scope=`。MCP 規格寫了 401 沒帶 scope 時的處理順序：

> If scope is not available, use all scopes defined in scopes_supported from the Protected Resource Metadata document.

Slack 的 401 只帶 `resource_metadata`，沒帶 scope，所以 client 應該去讀 `scopes_supported`。pi 有做這一步，自動帶了 34 個 scope；grok 沒做，送出空 scope，Slack 拒絕核發沒有任何權限的 token。

**mcp-remote＋Slack：Passed URI 是 /oauth/callback。** 改用 [mcp-remote](https://github.com/geelen/mcp-remote) 轉接後，host 和 port 都對了，但它的預設路徑是 `/oauth/callback`，Slack 登記的是 `/callback`。

五個錯誤看起來不相干，其實是同一件事：預先註冊的 client 把 redirect URI 和 scope 固定住了，CLI 的預設值剛好在不同欄位上沒對齊。

## 解法

原則是照登記值逐欄對齊；CLI 本身改不了的，交給能改的轉接器。下面是三個 CLI 接 Notion、Asana、Slack 的完整設定。

先準備兩組預先註冊的 client：

| | Asana | Slack |
|---|---|---|
| client_id | 自己在 [Asana 開發者主控台](https://app.asana.com/0/my-apps)建立 MCP app 取得 | `1601185624273.8899143856786`（Claude Code 官方 Slack 外掛的 client） |
| client secret | 要，放 macOS 鑰匙圈或環境變數，不寫進設定檔 | 不用 |
| 登記的 redirect URI | 建 app 時自己填，本文用 `http://localhost:8080/callback` | `http://localhost:3118/callback` |
| scope | `default` | 34 個，取自 `https://mcp.slack.com/.well-known/oauth-protected-resource` 的 `scopes_supported` |

文中的 `<ASANA_CLIENT_ID>`、`<keychain-service>`、`<you>` 換成自己的值。Asana secret 存進鑰匙圈：`security add-generic-password -s <keychain-service> -a "$USER" -w`（不帶值會提示輸入，不會留在 shell 歷史）。

### pi（`~/.pi/agent/mcp.json`）

pi 的欄位最完整：`callbackUrl` 直接給完整網址蓋掉預設的 `127.0.0.1`；`clientSecret` 支援 `!command`，從鑰匙圈讀；scope 會自己從 `scopes_supported` 帶，不用列。

```json
{
  "mcpServers": {
    "notion": {
      "url": "https://mcp.notion.com/mcp"
    },
    "asana": {
      "url": "https://mcp.asana.com/v2/mcp",
      "oauth": {
        "clientId": "<ASANA_CLIENT_ID>",
        "clientSecret": "!security find-generic-password -s <keychain-service> -w",
        "callbackUrl": "http://localhost:8080/callback"
      }
    },
    "slack": {
      "url": "https://mcp.slack.com/mcp",
      "oauth": {
        "clientId": "1601185624273.8899143856786",
        "callbackUrl": "http://localhost:3118/callback"
      }
    }
  }
}
```

### grok（`~/.grok/config.toml`）

grok 有 `redirectHost` 和 `callbackPort`，secret 用 `clientSecretEnvVar` 從環境變數讀。它不會自己讀 `scopes_supported`，Slack 的 scope 要整份列出來；Asana 的 `scopes_supported` 只有 `default`，不列 scope 也能登入，grok 接上後載入 52 個工具。

```toml
[mcp_servers.notion]
url = "https://mcp.notion.com/mcp"

[mcp_servers.asana]
url = "https://mcp.asana.com/v2/mcp"
oauth = { clientId = "<ASANA_CLIENT_ID>", clientSecretEnvVar = "ASANA_MCP_CLIENT_SECRET", callbackPort = 8080, redirectHost = "localhost" }

[mcp_servers.slack]
url = "https://mcp.slack.com/mcp"

[mcp_servers.slack.oauth]
clientId = "1601185624273.8899143856786"
callbackPort = 3118
redirectHost = "localhost"
scopes = [
  "canvases:read",
  "canvases:write",
  "channels:history",
  "channels:read",
  "channels:write",
  "chat:write",
  "emoji:read",
  "files:read",
  "files:write",
  "groups:history",
  "groups:read",
  "groups:write",
  "im:history",
  "im:read",
  "im:write",
  "lists:read",
  "lists:write",
  "mpim:history",
  "mpim:read",
  "mpim:write",
  "pins:read",
  "pins:write",
  "reactions:read",
  "reactions:write",
  "search:read.files",
  "search:read.im",
  "search:read.mpim",
  "search:read.private",
  "search:read.public",
  "search:read.users",
  "todos:read",
  "todos:write",
  "users:read",
  "users:read.email",
]
```

### agy（`~/.gemini/config/mcp_config.json`）

agy 的 callback 改不動，Asana 和 Slack 都交給 [mcp-remote](https://github.com/geelen/mcp-remote) 處理 OAuth，agy 只看到 stdio server。Notion 支援動態註冊，維持原生 http 設定就好。

```json
{
  "mcpServers": {
    "notion": {
      "serverUrl": "https://mcp.notion.com/mcp"
    },
    "asana": {
      "command": "/Users/<you>/.local/bin/mcp-remote-asana"
    },
    "slack": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote@0.18.3",
        "https://mcp.slack.com/mcp",
        "3118",
        "--callback-path",
        "/callback",
        "--host",
        "localhost",
        "--static-oauth-client-info",
        "{\"client_id\": \"1601185624273.8899143856786\"}",
        "--static-oauth-client-metadata",
        "{\"scope\": \"canvases:read canvases:write channels:history channels:read channels:write chat:write emoji:read files:read files:write groups:history groups:read groups:write im:history im:read im:write lists:read lists:write mpim:history mpim:read mpim:write pins:read pins:write reactions:read reactions:write search:read.files search:read.im search:read.mpim search:read.private search:read.public search:read.users todos:read todos:write users:read users:read.email\"}"
      ]
    }
  }
}
```

Asana 要 secret，`--static-oauth-client-info` 只能從參數傳，所以多包一層腳本，執行時才從鑰匙圈讀，設定檔裡不留明文。存成 `~/.local/bin/mcp-remote-asana`，`chmod 700`：

```zsh
#!/bin/zsh
secret=$(security find-generic-password -s <keychain-service> -w) || { echo "keychain secret missing" >&2; exit 1; }
info=$(python3 -c 'import json,sys;print(json.dumps({"client_id":"<ASANA_CLIENT_ID>","client_secret":sys.argv[1]}))' "$secret")
exec npx -y mcp-remote@0.18.3 https://mcp.asana.com/v2/mcp 8080 \
  --host localhost --callback-path /callback \
  --static-oauth-client-info "$info" \
  --static-oauth-client-metadata '{"scope":"default"}'
```

mcp-remote 執行期間，secret 會出現在程序參數裡，同一台機器的其他程序用 `ps` 看得到；這是 mcp-remote 只收參數的限制。

### 登入與確認

```bash
# pi
pi mcp login asana
pi mcp login slack
pi mcp list

# grok（ASANA_MCP_CLIENT_SECRET 要先在環境變數裡）
grok mcp login asana
grok mcp login slack
grok mcp doctor

# agy：mcp-remote 第一次啟動時會開瀏覽器，stdin 要保持開著
tail -f /dev/null | ~/.local/bin/mcp-remote-asana
tail -f /dev/null | npx -y mcp-remote@0.18.3 https://mcp.slack.com/mcp 3118 --callback-path /callback --host localhost \
  --static-oauth-client-info '{"client_id": "1601185624273.8899143856786"}' \
  --static-oauth-client-metadata '{"scope": "canvases:read canvases:write channels:history channels:read channels:write chat:write emoji:read files:read files:write groups:history groups:read groups:write im:history im:read im:write lists:read lists:write mpim:history mpim:read mpim:write pins:read pins:write reactions:read reactions:write search:read.files search:read.im search:read.mpim search:read.private search:read.public search:read.users todos:read todos:write users:read users:read.email"}'
agy mcp list
```

設定完，三個 CLI 都能用 Slack 的 36 個工具和 Asana 的工具，agy 實際呼叫 Asana `get_me` 和 Slack 讀使用者資料都有正確回應。

設定過程還有兩個跟 OAuth 無關、但會讓錯誤看起來更混亂的坑：

- 三個 CLI 的 Slack 共用 3118、Asana 共用 8080。前一次 login 的父程序被殺掉後，pi 的子程序變成孤兒還佔著 port，下一次 login 直接 `EADDRINUSE`。用 `lsof -nP -iTCP:3118 -sTCP:LISTEN` 找出來殺掉，登入要一個接一個做。
- mcp-remote 收到 stdin EOF 就會直接 shutdown。手動先跑一次完成登入時不能接 `< /dev/null`，要像上面用 `tail -f /dev/null |` 讓 stdin 保持開著，等瀏覽器顯示 `Authorization successful!` 再 Ctrl+C；token 存在 `~/.mcp-auth/`，之後 agy 啟動時直接沿用。

## 學到的事

遠端 MCP 接不上時，先看 server 的 `/.well-known/oauth-authorization-server` 有沒有 `registration_endpoint` 或 `client_id_metadata_document_supported`。有，CLI 會自己處理；沒有，就是預先註冊，把授權網址裡的 `redirect_uri` 和 `scope` 拿去跟登記值逐字比對，差在哪個欄位就改哪個。

## 參考資料

- [Model Context Protocol：Authorization 規格（2025-11-25）](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization)
- [Slack MCP server 官方文件](https://docs.slack.dev/ai/slack-mcp-server)
- [Asana MCP server 官方文件](https://developers.asana.com/docs/using-asanas-mcp-server)
- [RFC 8252: OAuth 2.0 for Native Apps](https://www.rfc-editor.org/rfc/rfc8252)
- [RFC 9728: OAuth 2.0 Protected Resource Metadata](https://www.rfc-editor.org/rfc/rfc9728)
- [mcp-remote（GitHub）](https://github.com/geelen/mcp-remote)
- [pi coding agent（GitHub）](https://github.com/badlogic/pi-mono)
- [Grok Build（GitHub）](https://github.com/xai-org/grok-build)
