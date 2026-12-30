---
title: "框架更新｜Haystack v3.6.0"
date: 2026-12-11
category: daily
type: digest
tags: [ai-agent, framework, daily, haystack]
lang: zh-TW
description: "Haystack 3.6 新增兩個實驗性 agent hook：BackupAnswerHook 在 agent 撞到步數上限時補寫最終答案，ToolBudgetHook 限制每個工具單次 run 的呼叫次數；同版有多項行為變更，包含 OpenAI 拒答改回報 content_filter、RecursiveDocumentSplitter 切塊結果改變"
tldr: "Haystack v3.6.0 把「agent 跑到上限怎麼收尾」做成內建 hook：BackupAnswerHook 在 max_agent_steps 用盡時多呼叫一次不帶工具的模型補寫答案，ToolBudgetHook 讓超額的工具呼叫回傳錯誤結果而不執行。升級要注意 RecursiveDocumentSplitter 的切塊邊界改變（需重新切分與索引）、OpenAI 拒答的 finish_reason 變成 content_filter，以及 hook_point 成為保留的 state key。"
series:
  name: "AI Framework Changelog"
  order: 86
---

> :globe: [English version](/posts/daily/2026-12-11-framework-haystack-3.6.0-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Haystack |
| 版本 | `v3.6.0` |
| 前一版 | `v3.5.0` |
| 發布日 | 2026-12-10 |
| Release Notes | [GitHub Release](https://github.com/deepset-ai/haystack/releases/tag/v3.6.0) |
| GitHub | [deepset-ai/haystack](https://github.com/deepset-ai/haystack) |
| Stars | 27.2k |

## 這個版本為什麼重要

上一篇寫 Haystack 3.4 時，焦點是長程 agent 的 context 怎麼壓縮。這版往另一個問題走：agent 跑到上限時，該怎麼收尾？

過去 `Agent` 撞到 `max_agent_steps`，對話可能停在一個工具呼叫或工具結果上，呼叫端拿不到任何文字答案。`BackupAnswerHook` 把補救動作做成內建：停下來之後，用不帶工具的模型再呼叫一次，把答案附加到 `messages`。`ToolBudgetHook` 則從前面擋住問題，讓每個工具在一次 run 裡只能呼叫固定次數，超額的呼叫不執行，模型收到「額度用完」的錯誤結果，改用手上已有的資料作答。

兩個 hook 都標示為實驗性，但它們處理的是正式環境常見的失控情境：搜尋工具被反覆呼叫、成本失控、最後沒有答案。以前這類保護得自己寫 hook，現在有官方版本可以直接換上去。

## 重要變更

- **`BackupAnswerHook`（實驗性）**：註冊在 `after_run`，當 run 以 `exit_reason="max_agent_steps"` 結束時，多呼叫一次自己的 chat generator（不帶工具）補寫最終答案，並沿用 Agent 的 system prompt 以保留語言與格式 → 呼叫端不會再拿到只有工具呼叫、沒有文字的結果。`exit_reason` 保持不變，可用 `exit_reasons` 擴充到 `"token_budget_exceeded"` 等其他離場原因；補寫失敗時只記警告，`messages` 不動（除非設 `raise_on_failure`）
- **`ToolBudgetHook`（實驗性）**：註冊在 `before_tool`，以工具名稱或 `"*"` 設定每次 run 的呼叫上限 → 超額呼叫不會真的執行，被拒絕的呼叫會記在 hook 的 tracing span 標籤上，方便事後查哪個工具被限流
- **`hook_point` 寫入 State**：Agent 在執行每個 hook point 的 hook 之前，先把目前的 hook point（如 `"before_llm"`、`"after_tool"`）寫進 State 的 `hook_point` 鍵 → 同一個 hook 註冊在多個位置時，可以依位置切換行為，例如避免提醒訊息在 `after_tool` 之後變成 Agent 的最後一則訊息
- **`FallbackChatGenerator` 支援內容過濾與截斷降級**：新增 `fallback_on_content_filter` 與 `fallback_on_incomplete_response`（預設都關閉）→ 回覆被過濾或被 token 上限截斷時，可以把同一個請求交給清單裡的下一個 generator
- **評估器並行**：`LLMEvaluator`、`ContextRelevanceEvaluator`、`FaithfulnessEvaluator` 新增 `max_workers`，`run` 與 `run_async` 都能並行評估多筆輸入，預設 1（維持循序），結果與 metadata 仍依輸入順序
- **`HTMLToDocument(extract_metadata=True)`**：把 `html_title`、`html_author`、`html_date`、`html_description`、`html_sitename` 存進 `Document.meta`（預設關閉）→ 做 RAG 引用時可直接用頁面標題，也能依日期過濾
- **`include_rate_limit_headers`**：OpenAI 與 Azure OpenAI 的 chat generator 可把 `x-ratelimit-*` 標頭放進回覆的 `meta["rate_limit_headers"]`（預設關閉，串流時只附在最後一則）

## Breaking Changes

這版沒有改 API 簽名的大改動，但有一批「行為改變」，升級前建議逐項對照：

- **`hook_point` 成為 Agent state 的保留鍵**
  - 影響範圍：`state_schema` 裡自己定義了 `hook_point` 的專案，Agent 建構時會直接丟 `ValueError`，需在 schema 與讀取它的工具、hook 裡改名
- **`RecursiveDocumentSplitter` 的切塊結果改變**
  - 含連續空行或其他空白的文字，切塊邊界與數量都會不同；`split_unit="char"` 或 `"token"` 搭配預設的 `"sentence"` 分隔符時，句子後面接空白的位置也可能不同
  - 影響範圍：依賴穩定切塊邊界的索引，需要重新切分並重新索引
- **OpenAI 拒答的 `finish_reason` 改為 `"content_filter"`**
  - `OpenAIChatGenerator`、`OpenAIResponsesChatGenerator` 在模型拒答時不再回報 `"stop"`，與 `AnthropicChatGenerator` 的行為一致；拒答文字仍在 `meta["refusal"]`
  - 影響範圍：沒有工具的 Agent 會從 `exit_reason="text"` 變成 `"content_filter"`，依 `exit_reason` 做路由的程式碼要更新
- **OpenAI Responses 系列不再把 `tools` 複製進回覆 meta**
  - API 會把送出的每個工具定義回傳，而回覆會保留在對話歷史裡；官方說明在一份實測的 Agent trace 中，這部分佔了 86% 的大小。資訊沒有遺失，工具仍記錄在 `haystack.agent.tools` 與 `haystack.agent.step.llm.input` 標籤
  - 影響範圍：讀 `reply.meta["tools"]` 的程式碼，改用自己傳給 generator 的工具清單
- **Responses 的推理摘要分隔符從 `"\n"` 改為 `"\n\n"`**：`ChatMessage.reasoning.reasoning_text` 用換行切分的程式碼要調整，或改讀 `reasoning.extra["reasoning_items"]`
- **評估器的 `meta` 輸出格式改變**：`LLMEvaluator`、`FaithfulnessEvaluator`、`ContextRelevanceEvaluator` 現在每筆輸入各回一個 meta 字典，順序與 `results` 一致；全部沒有 metadata 時由 `None` 變成空字典清單，檢查請用 `any(output["meta"])`
- **`FaithfulnessEvaluator` 對異常輸出改為丟 `ValueError`**：`statements` 與 `statement_scores` 數量不一致，或不是 list 時（`raise_on_failure=True` 為預設）會報錯，不再計分；設 `raise_on_failure=False` 可把這些輸入標為失敗並排除在分數外
- **metadata 過濾器不再把布林當數字**：`InMemoryDocumentStore`、`MetadataRouter`、`document_matches_filter` 中 `False` 不再等於 `0`、`True` 不再等於 `1`；原本依賴這個行為的過濾條件，要改用實際儲存的型別，或用 `in` 同時列出 `[True, 1]`
- **`TextCleaner` 改為每個 pattern 各掃一次**：`remove_regexps` 很長時會變慢，重疊的 pattern 結果也可能不同（例如 `["bc", "ab"]` 處理 `"abc"` 由 `"c"` 變成 `"a"`）；第一個 pattern 開頭的全域 inline flag（如 `(?s)`）現在只作用於該 pattern，引用其他 pattern 群組的寫法會在建構時丟 `re.error`
- **`JsonSchemaValidator` 的陣列 schema 改套用到整個 list**：原本用同一個陣列 schema 逐一驗證內層陣列的寫法，要包一層外層陣列 schema：`{"type": "array", "items": old_schema}`

## 遷移指南

### 從 3.5.x 升級到 3.6.0

```bash
pip install --upgrade "haystack-ai==3.6.0"
```

先搜尋自己的程式碼有沒有下列用法，再決定要不要改：

```python
# 1. state_schema 裡的保留鍵：改名，否則 Agent 建構時 ValueError
state_schema = {"hook_point": {"type": str}}      # 舊
state_schema = {"my_hook_point": {"type": str}}   # 新

# 2. 用 exit_reason 路由：拒答現在是 content_filter
if result["exit_reason"] == "text":
    ...
elif result["exit_reason"] == "content_filter":   # 新增處理
    ...

# 3. JsonSchemaValidator：陣列 schema 外面再包一層
schema = {"type": "array", "items": old_schema}
```

用到 `RecursiveDocumentSplitter` 的索引，升級後要重新切分、重新寫入文件庫；其餘不涉及上述用法的專案可以直接升級。要試新的保護機制，最小改動是掛上兩個 hook：

```python
from haystack.components.agents import Agent
from haystack.components.generators.chat import OpenAIResponsesChatGenerator
from haystack.hooks.backup_answer import BackupAnswerHook
from haystack.hooks.budget import ToolBudgetHook

agent = Agent(
    chat_generator=OpenAIResponsesChatGenerator(),
    tools=[search, fetch_page],
    max_agent_steps=10,
    hooks={
        "before_tool": [ToolBudgetHook(budgets={"search": 5, "*": 20})],
        "after_run": [BackupAnswerHook(chat_generator=OpenAIResponsesChatGenerator())],
    },
)
```

## 與其他框架的對比觀察

「agent 跑到上限」這件事，各框架的處理層次不同：多數框架把步數或成本上限當作參數，撞到就丟例外或直接回傳半成品，收尾留給呼叫端。Haystack 這版把「額度」與「收尾」都做成 hook 這一層的元件，可以組合、可以抽換，代價是目前仍是實驗性 API，之後介面可能調整。

## 今日收穫

之前以為 agent 的步數上限只是安全閥，撞到就是失敗。看到 `BackupAnswerHook` 才發現，上限可以被設計成「降級模式」：用掉預算之後，改成不帶工具、只憑對話歷史收尾，使用者至少拿到一個答案。要不要採用，取決於你能不能接受一次額外的模型呼叫成本，換取不留空白結果。

## 參考資料

- [Haystack v3.6.0 — GitHub Release](https://github.com/deepset-ai/haystack/releases/tag/v3.6.0)
- [Haystack v3.5.0 — GitHub Release](https://github.com/deepset-ai/haystack/releases/tag/v3.5.0)
- [deepset-ai/haystack — GitHub](https://github.com/deepset-ai/haystack)
- [Haystack v3.4.0 — 上一篇框架更新（context compaction）](/posts/daily/2026-10-16-framework-haystack-3.4.0)
