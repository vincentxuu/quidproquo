---
title: "框架更新｜Pydantic AI v2.81.0"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, framework, daily, pydantic-ai]
lang: zh-TW
description: "Pydantic AI v2.81.0 把 in-flight 工作登記、瀏覽器代理封鎖與 Pax 取代 clai 一次推進，功能與修正合計上百項"
tldr: "Pydantic AI v2.81.0 的主線是執行期可見性與邊界：RunContext.in_flight 追蹤進行中的工作、CDPBrowser 連線改走會封鎖私有位址的代理，clai 被標示棄用、由 Pax 取代。release notes 的 Compatibility Notes 列了數十項，升級前要看。"
series:
  name: "AI Framework Changelog"
  order: 89
---

> :globe: [English version](/posts/daily/2026-12-12-framework-pydantic-ai-v2.81.0-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Pydantic AI |
| 版本 | v2.81.0 |
| 前一版 | [v2.80.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0) |
| 發布日 | 2026-12-11 |
| Release Notes | [v2.81.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0) |
| GitHub | [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) |
| Stars | 今日未取得 |

## 這個版本為什麼重要

這版的 release notes 很長，大半是 Pax（隨 repo 發佈的 agent 應用，取代 `clai`）的功能。對只用函式庫的開發者，真正要看的有三條：一是 `ctx.in_flight` 這個「進行中工作登記」，CodeMode、背景工具、shell 背景指令都改掛上去，讓 run 知道還有什麼沒做完；二是瀏覽器連線改走會套用私有位址封鎖的代理，延續上一版修補的 egress 問題；三是 compaction（對話壓縮）策略改成核心的 `compact_history` handler。

## 重要變更

- **進行中工作登記 `ctx.in_flight`**：BackgroundTools、CodeMode 的投機呼叫、Shell 背景指令都登記在 run 的 in-flight 註冊表；輸出工具呼叫在還有進行中工作或排隊內容時會被拒絕 → 避免 run 在背景工作還沒回來時就結束。
- **瀏覽器連線走封鎖私有位址的代理**：`CDPBrowser` 與啟動的 `PlaywrightBrowser` 連線都經過套用 private-address block 的代理，並新增 `user_data_dir` 保留 Chrome profile、`session_scope='agent'` 沿用同一個 Chrome。
- **核准與延遲工具的可追溯性**：新增 `ToolReturnPart.answered_by`、`pydantic_ai.approval.answered_by` span 屬性，並串流 `DeferredToolCallsWaitStartEvent` / `EndEvent`。
- **Compaction 與歷史搜尋**：harness 的壓縮策略改以核心 `compact_history` handler 執行，由 `CompactionThreshold` 觸發；`ConversationSearch` 可接 `SearchableHistorySource`，並新增以 FTS5 索引搜尋的 `SqliteIndexedHistorySource`。
- **新沙箱**：`BedrockAgentCoreSandbox` 讓 Coder、Shell、FileSystem 跑在 Amazon Bedrock AgentCore Code Interpreter 工作階段；`ModalSandbox` 新增 `allow_internet_access`。
- **Pax**：`clai` 被棄用並由 Pax 取代，Pax 加入 compact 逐字稿、`/workspace`（原 `/sandbox`）等許多互動功能。

## Breaking Changes

release notes 的 Compatibility Notes 列出數十項行為變更，與函式庫使用者較相關的有：

- 對 `supports_tools` 關閉的模型使用 function tool，現在會丟 `ModelFeatureUnsupportedError`。
- 在 `output_tokens_limit` 之下，下一次請求送出前就會檢查上限。
- 在還有進行中工作或排隊內容時，輸出工具呼叫會被拒絕。
- `GitHubProvider` 與 `github:` 前綴標示將在 v3 移除。
- `RenderSandbox` 預設 `sandbox_timeout` 改為 24 小時。
- `google` extra 取消 `<3` 版本上限，支援 google-genai 3。
- Pax：`/sandbox` 改名 `/workspace`，`pax --agent` 只給 agent 自己提供的 workspace。

## 遷移指南

```bash
pip install --upgrade "pydantic-ai==2.81.0"
```

升級後檢查：用到不支援工具的模型 profile 是否會觸發新例外；依賴 `output_tokens_limit` 的測試是否因提前檢查而改變結果；程式裡有沒有使用 `GitHubProvider`，先規劃 v3 前的替換。

## 與其他框架的對比觀察

上一版 Pydantic AI 集中在安全公告，這版是把執行期狀態做成可查的結構。同一天 Agno 把 MCP 反問接進暫停續跑、CrewAI 補 Flow 狀態檢視，三者的重心很一致：Agent 跑久之後，哪些事還在進行、誰核准過、狀態怎麼比對。

## 今日收穫

之前以為 agent 框架的新功能多半是「能做更多事」。這版一半以上的項目是登記、追蹤與標記，讓已經在做的事能被看見，才體會到長時間 agent 要補的往往是帳本而不是能力。

## 參考資料

- [Pydantic AI v2.81.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0)
- [Pydantic AI v2.80.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0)
- [pydantic/pydantic-ai GitHub](https://github.com/pydantic/pydantic-ai)
- [pydantic/pydantic-ai releases Atom feed](https://github.com/pydantic/pydantic-ai/releases.atom)
- [框架更新｜Pydantic AI v2.80.0](/posts/daily/2026-12-09-framework-pydantic-ai-v2.80.0)
- [框架更新｜Agno v3.3.3](/posts/daily/2026-12-12-framework-agno-v3.3.3)
