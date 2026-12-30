---
title: "框架更新｜Agno v3.3.4"
date: 2026-12-15
category: daily
type: digest
tags: [ai-agent, framework, daily, agno]
lang: zh-TW
description: "Agno v3.3.4 讓 Agent 在 MCP 工具要求開啟登入或付款連結時暫停等人處理，並新增 Company Findings 與 Slack 原生圖表"
tldr: "Agno v3.3.4 最重要的是 MCP 連結請求：MCPTools(pause_on_elicitation=True) 現在連 MCP 工具要使用者開啟登入或付款頁面時也會暫停，用 confirm() 或 reject() 回覆。另有 Company Findings 與 Slack 原生圖表，release notes 沒有標示 breaking change。"
series:
  name: "AI Framework Changelog"
  order: 90
---

> :globe: [English version](/posts/daily/2026-12-15-framework-agno-v3.3.4-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Agno |
| 版本 | v3.3.4 |
| 前一版 | v3.3.3 |
| 發布日 | 2026-12-14 |
| Release Notes | [v3.3.4](https://github.com/agno-agi/agno/releases/tag/v3.3.4) |
| GitHub | [agno-agi/agno](https://github.com/agno-agi/agno) |
| Stars | 今日未取得 |

## 這個版本為什麼重要

v3.3.3 讓 Agent 在 MCP 伺服器反問使用者時暫停。這版把暫停的範圍再擴大一格：MCP 工具如果要使用者去開一個連結，例如登入頁或付款頁，Agent 也會停下來，等人處理完再繼續。要讓 Agent 呼叫需要授權或付款的遠端工具，這是缺的那一塊：Agent 自己不能代替人登入，只能停住等。

## 重要變更

- **MCP 連結請求**：`MCPTools(pause_on_elicitation=True)` 下，MCP 工具要求使用者開啟連結時，執行會暫停。連結出現在 `tool_execution.url_requests`，`needs_url_action` 為 true；用 `confirm()` 或 `reject()` 把答案送回伺服器，伺服器可以再問一次 → 登入、付款這類流程可以放進同一次 Agent 執行，不必另外寫中斷邏輯。
- **Company Findings**：Routine 與 Agent 可用 `report_finding` 與 `report-finding` skill 在 Goal 上回報發現，再用 `list_goal_findings`、`acknowledge_goal_findings` 與 `/company/findings` 路由列出、確認，也會出現在 Attention。Super Agent 的主動檢查會把待處理的 Findings 連同證據連結發到 Slack → 排程跑出來的結果有了一條回到人手上的固定路徑。
- **Slack 原生檢視**：Slack bot 可以用原生 Slack views 回覆，包含指標、長條、折線、面積與圓餅圖、表格，以及提問者可點選的後續選項。預設開啟，要關掉設 `Slack(..., generated_views=False)` → 升級後 Slack 回覆的樣子會變，不想變的團隊要自己關。
- **Company 小改進**：Source 在 `GET /company/sources`、SDK 與 `list_goal_sources` 多了 `last_read_at`；Routine 執行摘要用標題連結每個提議的 Task；`GET /company/tasks` 與 `GET /company/findings` 支援 `routine_id` 篩選。
- **Slack 授權稽核**：`Authorization(audit=True)` 時，Slack 訊息、核准點擊、Stop 與回貼的 Task 結果也記進 `GET /authz/decisions`；權限查不到的寄件者會收到請稍後再試的回覆。

## Breaking Changes

release notes 沒有標示 breaking change。需要留意的行為變更是 Slack 原生檢視預設開啟。

## 遷移指南

直接升級即可：

```bash
pip install --upgrade "agno==3.3.4"
```

要用 MCP 連結請求，在 `MCPTools` 設 `pause_on_elicitation=True`，處理暫停的程式碼裡檢查 `needs_url_action`，把 `tool_execution.url_requests` 的連結交給使用者，再呼叫 `confirm()` 或 `reject()`。不想要 Slack 原生圖表的話：

```python
Slack(..., generated_views=False)
```

## 與其他框架的對比觀察

Agno 連兩版都在補「Agent 做到一半需要人」：v3.3.3 是反問，v3.3.4 是開連結。這和 Pydantic AI 的 deferred tool 走同一個方向，差別在 Agno 直接綁 MCP 協定的互動型請求，而不是另外設計一套工具介面。

## 今日收穫

之前以為 Agent 接上 MCP 之後，授權就是設定好 token 的事。看到 Agno 要為「開啟連結」另做一個暫停狀態才知道，登入與付款這類步驟本質上只有人能完成，框架能做的是讓 Agent 停得住、接得回去。

## 參考資料

- [Agno v3.3.4 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.4)
- [agno-agi/agno GitHub](https://github.com/agno-agi/agno)
- [agno-agi/agno releases Atom feed](https://github.com/agno-agi/agno/releases.atom)
- [框架更新｜Agno v3.3.3](/posts/daily/2026-12-12-framework-agno-v3.3.3)
- [框架更新｜Pydantic AI v2.81.0](/posts/daily/2026-12-12-framework-pydantic-ai-v2.81.0)
