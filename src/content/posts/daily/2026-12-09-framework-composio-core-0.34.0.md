---
title: "框架更新｜Composio core 0.34.0 與 Python SDK 0.36.0"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, framework, daily, composio]
lang: zh-TW
description: "Composio 的 TypeScript 與 Python SDK 改用同一份工具輸入 schema 契約，不支援的 schema 在建立工具時就報錯；TypeScript 只剩 Zod 4，Gemini provider 改成手動函式呼叫"
tldr: "Composio core 0.34.0 與 Python SDK 0.36.0 讓兩個 SDK 照同一份成文契約解讀工具的 JSON Schema，不支援的寫法在建立工具時就失敗，參數也在送出前先驗證。代價是幾個 breaking：TypeScript 拿掉 Zod 3、Python 不再做 Pydantic 型別轉換、Gemini provider 改成手動函式呼叫。"
series:
  name: "AI Framework Changelog"
  order: 84
---

> :globe: [English version](/posts/daily/2026-12-09-framework-composio-core-0.34.0-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Composio |
| 版本 | @composio/core 0.34.0／Python `py@0.36.0` |
| 前一版 | @composio/core 0.33.0／Python 0.35.1（皆為同日稍早發佈） |
| 發布日 | 2026-12-08 |
| Release Notes | [@composio/core@0.34.0](https://github.com/ComposioHQ/composio/releases/tag/%40composio%2Fcore%400.34.0)、[py@0.36.0](https://github.com/ComposioHQ/composio/releases/tag/py%400.36.0) |
| GitHub | [ComposioHQ/composio](https://github.com/ComposioHQ/composio) |
| Stars | 約 31.5k |

## 這個版本為什麼重要

Composio 是很多 agent 拿來接外部工具的那一層：工具的參數格式是一份 JSON Schema，SDK 要把它轉成 OpenAI、Anthropic、Gemini、LangChain 各家能吃的格式。以前 TypeScript 與 Python 兩邊各自解讀，遇到不支援的寫法，常常要到 agent 真的呼叫工具才出錯，或是悄悄送出錯的參數。這版把解讀規則寫成一份契約，兩個 SDK 跑同一組回歸測試資料，不支援的 schema 在建立工具時就失敗，錯誤訊息會說要怎麼改。對 agent 開發者來說，工具相關的錯誤從執行期提前到啟動時。

## 重要變更

- **工具輸入 schema 契約 v1**：沒寫 `$schema` 一律當 Draft 7；有寫就必須完全等於 Draft 7 或 Draft 2020-12 的 URI，其他版本（Draft 3、4、6、2019-09）回報 `unsupported-dialect` → 從其他來源搬來的舊 schema，升級後可能在建立工具時就報錯。
- **建立時拒絕的寫法**：無法解析或指向遠端的 `$ref`、沒有進展的循環參照、`$dynamicRef`、無法安全評估或超過 1,024 字元的 pattern → 這些以前會在執行時失敗或行為異常，現在提早擋下。
- **送出前先驗證參數**：兩個 SDK 的 agentic adapter 都會在工具執行前用原始 schema 驗證參數，不合法的參數在客戶端就報錯，不會送到後端 → agent 亂填參數時，錯誤更早、更清楚。
- **execution modifier 包住整個批次**：`session.tools()` 的 `beforeExecute`／`afterExecute` 現在對每次供應商看得到的呼叫各跑一次，含本機工具與整個 `COMPOSIO_MULTI_EXECUTE_TOOL` 批次；混合本機與遠端工具的批次會先送遠端部分 → 需要核准或補輸入的請求，會在任何本機工具動手前先回到呼叫方。
- **Python 加上 `AsyncComposio`**：asyncio 應用可以用 `async with` 開 client，await 建立 session 與執行工具；同步程式照舊用 `Composio`。
- **Composio 代管的 OAuth 改走 Connect Link**：`toolkits.authorize()` 回傳狀態為 `INITIATED` 的請求，要把使用者導到 `redirectUrl`（Python 是 `redirect_url`）完成授權。
- **TypeScript 的 schema 快取**：同一個工具與版本的並行 `tools.execute()` 共用一次 schema 抓取；快取超過 500 筆時改成淘汰最久沒用的那筆。

## Breaking Changes

- `inputParams: z3Schema`（Zod 3）→ Zod 4.1.13 以上，或直接傳 JSON Schema
  - 影響範圍：TypeScript 自訂工具仍用 Zod 3 的專案，會拋出 `Custom tool schemas must use Zod 4`。core、slim 與轉換器的 Zod peer 範圍改成 `>=4.1.13 <5`，`@composio/json-schema-to-zod` 拿掉 Zod 3 後端。
- Python 驗證改照 JSON 型別：布林不算整數、字串不會被轉成數字，不再套用 Pydantic 的型別轉換；RFC 3339 的 `time` 與 `date-time` 必須帶時區。
  - 影響範圍：依賴「傳字串也會自動轉數字」的 Python 程式。
- Python `GeminiProvider` 改回傳原生、不可直接呼叫的 Google GenAI 工具：
  - `automatic function calling` → 手動函式呼叫，並把取得的工具傳給 `handle_response(response, tools=tools)`
  - 影響範圍：靠 Gemini 自動函式呼叫跑 Composio 工具的 Python 專案。release notes 說明舊的自動路徑會在驗證前就丟掉參數。
- `@composio/langchain` 改用 `z.any()` 註冊工具，JSON Schema 宣告放在 metadata：直接讀 `tool.schema` 欄位的程式會看到 `z.any()`。
- OpenAI Responses：同一個 provider 對同名工具抓到不同 schema 時，要在執行選項（TypeScript）或 `tools=`（Python）傳入原始工具宣告。

## 遷移指南

### 從 core 0.33.x／Python 0.35.x 升級

```bash
# TypeScript
npm install @composio/core@0.34.0 zod@^4.1.13

# Python
pip install --upgrade "composio==0.36.0"
```

```python
# Python + Gemini：關掉自動函式呼叫，自己跑迴圈（節錄自 Gemini provider README）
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

用 `composio.tools.get(user_id=...)` 取工具的話，改呼叫 `handle_response(response, user_id=..., tools=tools)`。升級後先在 CI 把每個用到的工具建立一次，讓不支援的 schema 在部署前就現形。

## 與其他框架的對比觀察

本站同一天寫的 Pydantic AI v2.80.0 與 Microsoft Agent Framework python-1.27.0，都在處理 agent 呼叫工具時的權限邊界；Composio 這版處理的是更前面一步：工具的參數到底該長什麼樣。工具整合層把 schema 解讀規則寫成契約，跟 MCP 規格把工具描述標準化，是同一個方向：讓「模型填了什麼參數」在呼叫前就能被機器檢查。

## 今日收穫

之前以為 JSON Schema 只要語法對就能直接拿來當工具定義。這版的契約把 Draft 版本、遠端參照、pattern 長度一一列成要擋的項目，才知道同一份 schema 在不同 SDK、不同模型供應商之間，可能被解讀成不一樣的限制。

## 參考資料

- [@composio/core@0.34.0 Release Notes](https://github.com/ComposioHQ/composio/releases/tag/%40composio%2Fcore%400.34.0)
- [Composio Python SDK py@0.36.0 Release Notes](https://github.com/ComposioHQ/composio/releases/tag/py%400.36.0)
- [ComposioHQ/composio GitHub](https://github.com/ComposioHQ/composio)
- [Composio Gemini provider（Python）](https://github.com/ComposioHQ/composio/tree/next/python/providers/gemini)
- [框架更新｜Composio CLI 0.6.0](/posts/daily/2026-11-03-framework-composio-cli-0.6.0)
- [Pydantic AI v2.80.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0)
- [Microsoft Agent Framework python-1.27.0 Release Notes](https://github.com/microsoft/agent-framework/releases/tag/python-1.27.0)
