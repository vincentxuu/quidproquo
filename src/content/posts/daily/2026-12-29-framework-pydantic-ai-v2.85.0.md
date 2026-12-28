---
title: "框架更新｜Pydantic AI v2.85.0"
date: 2026-12-29
category: daily
type: digest
tags: [ai-agent, framework, daily, pydantic-ai]
lang: zh-TW
description: "Pydantic AI v2.85.0 把 MCP 的 skills 變成可延後載入的 capability、讓 on_deactivate 知道 run 怎麼結束，同時改了 MCP return_schema、GraphBuilder 與 pydantic_evals 的判斷行為"
tldr: "Pydantic AI v2.85.0 新增 MCP(include_skills=True)、RunContext.run_error 與 LogfireHistorySource；沒有大改名，但 MCP return_schema 不再包 result、GraphBuilder 會拆開 End 與 StepNode、pydantic_evals 的布林比對變嚴格，原本會過的評測可能轉紅。"
series:
  name: "AI Framework Changelog"
  order: 106
---

> :globe: [English version](/posts/daily/2026-12-29-framework-pydantic-ai-v2.85.0-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Pydantic AI |
| 版本 | v2.85.0 |
| 前一版 | [v2.84.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0) |
| 發布日 | 2026-12-28 |
| Release Notes | [v2.85.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0) |
| GitHub | [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) |
| Stars | 今日未取得 |

## 這個版本為什麼重要

這版的 release notes 同樣很長，有數十項功能與上百項修正，其中多數屬於隨 repo 發佈的 Pax 應用與 `voice-authority` 權限修補。對只用函式庫的開發者，值得看的是兩類。一類是 capability 的生命週期更完整：run 結束的原因能被讀到，MCP server 提供的 skills 能延後載入。另一類是「判斷變嚴格」：評測與圖形建構有幾處過去寬鬆的行為被收緊，沒有改名，也不會報錯，但原本綠的測試可能變紅。這種變更最容易在升級後才被發現。

## 重要變更

- **MCP skills 可延後載入**：`MCP(include_skills=True)` 會把 MCP server 提供的 skills 當成 deferred capability → 不必一開始就把所有 skill 塞進上下文，需要時才載入。
- **`RunContext.run_error`**：`on_deactivate` 可以讀到 run 是怎麼結束的 → 清理資源的 hook 能區分正常結束與失敗，不用自己另外記狀態。
- **Compaction 後保留 run 範圍內容**：`DynamicWorkflow` 與 `RepoContext` 的 run-scoped 部分可用 `lifetime='run'` 在壓縮後保留；`SubAgents` 在 run 中途以 `defer_loading=True` 載入時也能用 task control → 長 run 裡動態載入的 capability 比較不會在壓縮後掉狀態。
- **`LogfireHistorySource`**：`ConversationSearch` 可以搜尋 agent 過去 run 在 Logfire trace 裡的紀錄 → 歷史搜尋不必另外建索引，前提是已經在用 Logfire。
- **Memory 與狀態改成可讀的 State**：Memory 快照改以 `MemoryState` 從 `get_state` 回傳，`ReportStaleFiles` 移到 `StatePart` → 讀狀態的程式要跟著改（見下節）。
- **模型支援**：`BedrockConverseModel` 新增 OpenAI GPT-6.3 Astra；Harness 的 `Advisor` 新增 `model_settings`，供本地諮詢使用。
- **Pax**：新增 `/copy`、`/rename`、`when_idle` 訊息投遞與 agent37 workspace provider 等。這些只影響使用 Pax 的人。

## Breaking Changes

release notes 的 Compatibility Notes 很長，函式庫使用者最可能撞到的是下面幾項：

- **MCP tool 的 `return_schema`**：不再描述 `{"result": ...}` 外層，改直接描述裡面的值。讀 schema 要從 `return_schema` 本身讀，不是 `properties.result`；`include_return_schema=True` 與 `CodeMode` 現在會讓模型看到內層 schema，空 schema（例如 FastMCP 的 `-> object`）會出現警告。
- **`GraphBuilder` 拆開節點**：用型別提示推斷出的邊上，只標註回傳 `End` 的 function step，現在會直接以 `x` 結束 graph，而不是 `End(x)`；唯一被 `as_node()` 標註的 step 或 join 會收到綁定的輸入。接收端要拿掉 `.data` 或 `.inputs`。自己加的邊不變。
- **`pydantic_evals` 比對變嚴格**：evaluator 回傳 `numpy.bool_` 現在會記成 assertion 而不是 1.0／0.0 分數，原本通過的 report 可能失敗；`has_attributes` 與 `ArgumentCorrectness` 不再讓布林值和數字互相匹配（`True` 不再等於 `1`）；重複名稱的編號與 `SpanNode.descendants` 的順序也變了。
- **`SqlitePeerNetwork`**：目錄由另一個非 root 使用者擁有、或路徑不是一般檔案時，改丟 `UserError`。
- **`CDPBrowser` 預設更封閉**：在強制 egress 政策（預設）下沒有 `RTCPeerConnection`、WebTransport 失敗，也拒絕 `mailto:` 與 `file://` 頁面；要保留 WebRTC 需傳 `block_private_addresses=False` 且不設網域規則。
- **Graph 與 durable 的細節**：離開 `graph.iter()` 時，run 因錯誤結束後還在跑的 task 會被取消；用 Hatchet、Temporal、Prefect 等 durable 引擎的服務，release notes 要求飛行中的 run 先跑完再升級，否則重播可能出現 `NonDeterminismError`（Hatchet）或重複的模型請求（已棄用的 PrefectAgent）。
- 影響範圍：用 MCP return schema 或 CodeMode 的專案、用 `GraphBuilder` 的專案、用 `pydantic_evals` 的測試套件、跑 durable execution 的服務。只用基本 `Agent` 與工具的專案影響較小。

## 遷移指南

### 從 v2.84.0 升級到 v2.85.0

```bash
# Step 1: 用 durable 引擎的話，先讓飛行中的 run 跑完
# Step 2: 升級
pip install --upgrade "pydantic-ai==2.85.0"

# Step 3: 先跑一次評測，確認沒有因為比對變嚴格而轉紅
pytest -m eval
```

```python
# 舊寫法：從外層 result 讀 MCP 回傳 schema
value_schema = return_schema["properties"]["result"]

# 新寫法：return_schema 本身就是裡面的值
value_schema = return_schema
```

```python
# evaluator 想保留 1.0 / 0.0 分數，不要直接回傳 numpy.bool_
return float(value)
```

`has_attributes` 的查詢要用 span 實際記錄的型別，例如 `{'flag': 1}`，不要再靠 `True` 比對 `1`。`GraphBuilder` 的接收端若讀過 `.data` 或 `.inputs`，拿掉即可。

## 與其他框架的對比觀察

Pydantic AI 這幾版持續把 agent 的「狀態」做成有型別、可查詢的東西（`MemoryState`、`StatePart`、`run_error`），和 LangGraph 把狀態放進 checkpoint 的路線不同：前者靠 capability 的生命週期管理，後者靠圖與持久化。這版另一個訊號是評測也在補嚴謹度，布林與數字不再混用，這類修正會讓既有的評測結果變得不能直接跟舊版比較。

## 今日收穫

之前以為升級風險主要來自改名與移除。這版沒有大改名，風險卻藏在「原本寬鬆、現在嚴格」的判斷裡：同一份測試，升級後從綠變紅，卻沒有任何錯誤訊息指出是框架改了。升級後第一件事該是重跑評測，而不是只看有沒有報錯。

## 參考資料

- [Pydantic AI v2.85.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0)
- [Pydantic AI v2.84.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0)
- [pydantic/pydantic-ai GitHub](https://github.com/pydantic/pydantic-ai)
- [pydantic/pydantic-ai releases Atom feed](https://github.com/pydantic/pydantic-ai/releases.atom)
- [框架更新｜Pydantic AI v2.84.0](/posts/daily/2026-12-24-framework-pydantic-ai-v2.84.0)
- [框架更新｜Pydantic AI v2.81.0](/posts/daily/2026-12-12-framework-pydantic-ai-v2.81.0)
