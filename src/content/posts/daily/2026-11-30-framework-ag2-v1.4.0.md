---
title: "框架更新｜AG2 v1.4.0"
date: 2026-11-30
category: daily
type: digest
tags: [ai-agent, framework, daily, ag2]
lang: zh-TW
description: "AG2 v1.4.0 移除 1.3 系列的 deprecated API，同時修補一個 High 等級的 ACP 權限漏洞——allow_terminal=False 過去只是宣告，沒有真的擋下遠端 agent 執行終端機指令"
tldr: "AG2 v1.4.0 兩個重點：(1) 安全修補：ACP 的 allow_terminal=False 過去只在 initialize 宣告、handler 沒真的檢查，遠端 agent 可在 host 上執行任意指令並讀到環境變數裡的 API key，1.4.0 補上了檢查；(2) Breaking：OpenAIConfig 預設改用 Responses API，assembly／knowledge／TaskConfig 等 1.3 deprecated API 全部移除，Anthropic 與 Gemini SDK 版本下限也提高。"
series:
  name: "AI Framework Changelog"
  order: 77
---

> :globe: [English version](/posts/daily/2026-11-30-framework-ag2-v1.4.0-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | AG2（前身為 AutoGen） |
| 版本 | v1.4.0 |
| 前一版 | v1.3.4 |
| 發布日 | 2026-11-29 |
| Release Notes | [v1.4.0](https://github.com/ag2ai/ag2/releases/tag/v1.4.0) |
| GitHub | [ag2ai/ag2](https://github.com/ag2ai/ag2) |
| Stars | 5.1k |

## 這個版本為什麼重要

AG2 1.4 做了兩件不相關但同時發生的事：一是把 1.3 系列標記為 deprecated 的幾條 API 全部拔掉（`assembly`、`knowledge`、`TaskConfig`、`Agent.task()`），逼使用者遷到 1.4 的新介面；二是補上一個被標為 High 等級的 ACP 權限漏洞——`allow_terminal=False` 過去只是「跟對方講我不給終端機」，沒有真的擋下來，遠端 agent 照樣能在 host 上跑指令、讀 host 環境變數裡的 API key。只是升版號的專案，1.4 的衝擊主要是 deprecation 清理；但接了 remote ACP agent 的專案，這版修的是一個「設定說有保護、實際上沒有」的洞，升級的優先度要拉高。

```diagram
title: AG2 ACP：宣告 terminal=false 但沒被強制
desc: 遠端 ACP agent 忽略 AG2 宣告的終端機能力關閉，送出 terminal/create；1.3.4 之前 handler 沒檢查就執行，1.4.0 加了檢查改回拒絕。
caption: 簡化自 GHSA-4m42-h2gw-83m5 的攻擊重現；fs/* 的目錄隔離在兩個版本都正常擋下跨目錄存取，只有終端機這條路沒被攔。
---
<svg viewBox="0 0 640 388">
  <line class="dg-rule" x1="130" y1="72" x2="130" y2="368"/>
  <line class="dg-rule" x1="510" y1="72" x2="510" y2="368"/>

  <path class="dg-line" d="M510 120H134" marker-end="url(#arrow)"/>
  <text class="dg-edge" x="320" y="108" text-anchor="middle" dominant-baseline="central">宣告不給終端</text>

  <path class="dg-line dg-line--dashed" d="M130 168H506" marker-end="url(#arrow)"/>
  <text class="dg-edge" x="320" y="156" text-anchor="middle" dominant-baseline="central">確認</text>

  <path class="dg-line" d="M130 216H506" marker-end="url(#arrow)"/>
  <text class="dg-edge" x="320" y="204" text-anchor="middle" dominant-baseline="central">要開終端機</text>

  <rect class="dg-zone" x="40" y="236" width="486" height="108" rx="6"/>
  <text class="dg-tag" x="48" y="252" dominant-baseline="central">ALT</text>

  <path class="dg-line dg-line--warn dg-line--dashed" d="M510 284H134" marker-end="url(#arrow-warn)"/>
  <text class="dg-edge dg-text--warn" x="320" y="272" text-anchor="middle" dominant-baseline="central">1.3.4 仍執行</text>

  <line class="dg-rule" x1="40" y1="304" x2="526" y2="304"/>

  <path class="dg-line dg-line--accent dg-line--dashed" d="M510 328H134" marker-end="url(#arrow-accent)"/>
  <text class="dg-edge" x="320" y="316" text-anchor="middle" dominant-baseline="central">1.4.0 已拒絕</text>

  <rect class="dg-box" x="58" y="24" width="144" height="48" rx="6"/>
  <text class="dg-label" x="130" y="48" text-anchor="middle" dominant-baseline="central">遠端 ACP Agent</text>
  <rect class="dg-box" x="438" y="24" width="144" height="48" rx="6"/>
  <text class="dg-label" x="510" y="48" text-anchor="middle" dominant-baseline="central">AG2 Host</text>
</svg>
```

## 重要變更

- **ACP 終端機權限真的被檢查了（安全修補）**：`allow_terminal=False` 以前只影響 `initialize` 時宣告的 client capability，`ACPBridge.create_terminal` 收到 `terminal/create` 一樣會執行；1.4.0 在 handler 裡加了檢查，沒開就回 `method_not_found` → 接了 remote ACP agent 且設定 `allow_terminal=False` 的專案，升級前都該假設這個保護過去沒生效
- **OpenAIConfig 預設改用 Responses API**：原本的 Chat Completions 行為搬到新的 `OpenAICompletionsConfig`；`OpenAIConfig` 現在是 `OpenAIResponsesConfig` 的別名，預設 `store=True` → 只接 `/chat/completions` 的相容伺服器要改用新類別，否則請求格式會對不上
- **assembly／knowledge／task 相關的 1.3 deprecated API 全部移除**：`Agent(assembly=...)` 改成 middleware，`Agent(knowledge=...)` 改成 `KnowledgePlugin`，`TaskConfig`／`Agent(tasks=...)` 改成明確建立 worker agent 搭配 `Agent.as_tool()`，`Agent.task()` 改成 `Task(...)` → 這些名稱在 1.3 只是警告，1.4 直接拿掉，沒照 deprecation warning 改完的程式碼會直接噴 `TypeError` 或 `AttributeError`
- **Anthropic／Gemini SDK 版本下限提高**：`anthropic` 要求 `>=2,<3`（拿掉 `temperature`／`top_p`／`top_k`），`google-genai` 要求 `>=3.2,<4`（Developer API 預設走 `v1`，`-preview` 模型要手動指定 `api_version="v1beta"`) → 1.3 沒針對這兩個 SDK 版本發警告，升級前要自己查目前裝的版本

## Breaking Changes

- `OpenAIConfig` 現在等於 `OpenAIResponsesConfig`：
  - 影響範圍：用 `OpenAIConfig` 接只支援 Chat Completions 的伺服器，或靠 positional 參數呼叫的程式碼；改用 `OpenAICompletionsConfig` 或補上具名參數
- `AnthropicConfig` 拿掉 `temperature`、`top_p`、`top_k`，且要求 `anthropic>=2,<3`：
  - 影響範圍：還在傳這三個參數的程式碼會被 Messages API 拒絕；先移除參數再升級 SDK
- `Agent(assembly=...)`、`Agent(knowledge=...)`、`TaskConfig`／`Agent(tasks=...)`、`Agent.task()` 全部移除：
  - 影響範圍：還在用這些名稱的程式碼直接壞掉，照 1.4 migration guide 的對照表逐一改寫
- `google-genai` 要求 `>=3.2,<4`，Developer API 預設改走 `v1`：
  - 影響範圍：用 `-preview` 或 `-latest` 別名模型的流程，沒補 `api_version="v1beta"` 會連不到模型

## 遷移指南

### 從 v1.3.4 升級到 v1.4.0

```bash
pip install --upgrade ag2==1.4.0 "anthropic>=2,<3" "google-genai>=3.2,<4"
```

升級前先在 1.3 跑一次 `pytest -W error::DeprecationWarning`，把所有警告炸出來——AG2 自己提醒，光看警告訊息會漏掉幾種用法（`Agent(..., tasks=False)`、`agent.tasks`、`TaskConfig`，以及沒具名參數的 `OpenAIConfig(...)` 呼叫），這些要額外用型別檢查或手動搜尋程式碼。

```python
# 舊寫法（1.3）：委派子任務
coordinator = Agent("coordinator", config=config, tools=[search], tasks=TaskConfig())

# 新寫法（1.4）：明確建立 worker，用 as_tool() 暴露給 coordinator
worker = Agent("worker", prompt="完成分配到的任務，只回結果。", config=config, tools=[search])
coordinator = Agent(
    "coordinator",
    prompt="把獨立的工作交給 task_worker，再整合結果。",
    config=config,
    tools=[search, worker.as_tool(description="完成一個聚焦的子任務。")],
)
```

接了 remote ACP agent 的專案，升級後不代表之前的曝險就消失——1.3.4 以前跑過的流程，如果 agent 端真的送過 `terminal/create`，host 的環境變數和 `fs_root` 外的檔案可能已經外流過，這屬於要回頭排查日誌的事，不是改完程式碼就結束。

## 與其他框架的對比觀察

這個漏洞的根因值得記一下：AG2 的 ACP client 把「`initialize` 時宣告 capability」和「收到對應請求時要不要處理」當成兩件分開的事，宣告只影響握手，沒有連動到 handler 的執行路徑，所以「跟對方講不給」和「真的擋下來」出現落差。LangGraph、Mastra 這類框架處理 MCP／工具呼叫時，通常把「有沒有宣告這個能力」直接當成 dispatch 的守門條件，沒宣告的方法不會路由到 handler；AG2 這次的修法（在 `create_terminal` 開頭補一行檢查）也是把兩者重新接上，但同一個模式在 `elicitation_policy` 那邊本來就做對了——這代表同一個程式庫裡，不同功能可以有不一致的防線，框架整合第三方協定時，這類「宣告不等於強制」的落差值得逐條覆核，不能假設同一套防護邏輯在所有 capability 上都生效。

## 今日收穫

之前以為 ACP、MCP 這類「宣告能力」的協定，client 端設 `allow_terminal=False` 就等於「這個能力從頭到尾都關著」。看了這次的漏洞重現才意識到，宣告（`initialize` 的 client capabilities）和強制執行（handler 要不要擋）是協定規格裡兩個獨立的步驟，SDK 不會自動幫你把兩者接起來——沒接起來，不會報錯，只是這個選項從頭到尾沒生效。接任何支援第三方 agent 的協定時，「設定說關掉了」和「真的被擋下來」之間，值得直接寫一個測試去驗證，而不是看文件說了什麼就相信。

## 參考資料

- [AG2 v1.4.0 Release Notes](https://github.com/ag2ai/ag2/releases/tag/v1.4.0)
- [ag2ai/ag2 GitHub](https://github.com/ag2ai/ag2)
- [Full Changelog: v1.3.4...v1.4.0](https://github.com/ag2ai/ag2/compare/v1.3.4...v1.4.0)
- [AG2 1.4 Migration Guide](https://github.com/ag2ai/ag2/blob/v1.4.0/website/docs/user-guide/migrating_to_1_4.mdx)
- [GHSA-4m42-h2gw-83m5：ACP terminal permission bypass](https://github.com/ag2ai/ag2/security/advisories/GHSA-4m42-h2gw-83m5)
- [框架更新｜AG2 v1.3.2](/posts/daily/2026-11-16-framework-ag2-v1.3.2)
