---
title: "框架更新｜Agno v3.3.3"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, framework, daily, agno]
lang: zh-TW
description: "Agno v3.3.3 讓 Agent 遇到 MCP elicitation 時能暫停等人回答，並新增 Microsoft Teams 介面與 checkpoint 感知的佇列重試"
tldr: "Agno v3.3.3 最重要的是 MCPTools(pause_on_elicitation=True)：MCP 伺服器向使用者要資料時，Agent 會暫停，答案用 continue_run 送回同一個 MCP 呼叫。另有 Microsoft Teams 介面與依 tool-batch checkpoint 續跑的佇列重試。"
series:
  name: "AI Framework Changelog"
  order: 88
---

> :globe: [English version](/posts/daily/2026-12-12-framework-agno-v3.3.3-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Agno |
| 版本 | v3.3.3 |
| 前一版 | v3.3.2 |
| 發布日 | 2026-12-11 |
| Release Notes | [v3.3.3](https://github.com/agno-agi/agno/releases/tag/v3.3.3) |
| GitHub | [agno-agi/agno](https://github.com/agno-agi/agno) |
| Stars | 今日未取得 |

## 這個版本為什麼重要

v3.3.1 讓 Agno 的 MCP 客戶端學會處理 elicitation（伺服器在工具執行中反問使用者）。這版把它接進 Agent 的暫停與續跑機制：問題變成標準的 user-input requirement，答案透過 `continue_run` 送回同一次 MCP 呼叫，連續多次反問也能處理。對做「需要人在迴路」的 Agent 來說，這是把 MCP 的互動能力從協定層推到可用的流程。

## 重要變更

- **MCP elicitation 的人在迴路**：`MCPTools(pause_on_elicitation=True)` 在 MCP 伺服器要求輸入時暫停 Agent 執行，欄位以標準 user-input requirement 呈現；`continue_run` / `acontinue_run` 把答案送回同一個 MCP 呼叫。elicitation handler 也拿得到 `run_context` → 不用自己寫一套暫停機制。
- **checkpoint 感知的佇列重試**：用 `checkpoint="tool-batch"` 的 Agent 與 Team，持久佇列重試時會從最近完成的 tool-batch checkpoint 續跑，沿用同一個 run ID，不再整個重來 → 長任務遇到逾時或重新排隊，不會重複執行已完成的工具批次。
- **Microsoft Teams 介面**：`MSTeams` 可在個人聊天、群組聊天與頻道討論串提供 Agent、Team 或 Workflow；回覆串流成同一則訊息，每個寄件者以自己的 AgentOS 身分執行。安裝 `pip install "agno[msteams]"`，需要 Python 3.11 以上。
- **Routine 技能與列表 API**：`Routine.skills` 可指定有順序的內建技能（含 `scan-sources`、`propose-task`），`GET /config` 會列出技能名稱供選單使用；`GET /agents`、`/teams`、`/workflows` 新增 `source` 篩選與選用分頁，沒帶分頁參數時回傳格式不變。
- **Slack 與其他修正**：Company Task 結果回到原本的 Slack 討論串；刪除 Goal 會連帶清掉相關排程與執行紀錄；JSON 輸出提示會保留 enum 的 Pydantic 型別。

## Breaking Changes

release notes 沒有標示 breaking change，新增的分頁是選用，既有呼叫維持原本的陣列回傳。

## 遷移指南

直接升級即可：

```bash
pip install --upgrade "agno==3.3.3"
```

要用 elicitation 暫停的話，才需要在 `MCPTools` 加上 `pause_on_elicitation=True`，並在處理暫停的程式碼裡呼叫 `continue_run`。

## 與其他框架的對比觀察

同一天 Pydantic AI 也在補 deferred tool 與核准紀錄，Agno 這邊是把 MCP 反問接進暫停續跑。兩邊都在解同一件事：Agent 做到一半需要人，狀態要能停住、之後原樣接回去。

## 今日收穫

之前以為 MCP 的 elicitation 只是協定規格裡的一個欄位。看到 Agno 要為它另外做暫停、續跑、多次反問與 run_context 傳遞，才知道讓協定功能「能用」的成本，大部分在執行期的狀態管理。

## 參考資料

- [Agno v3.3.3 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.3)
- [agno-agi/agno GitHub](https://github.com/agno-agi/agno)
- [agno-agi/agno releases Atom feed](https://github.com/agno-agi/agno/releases.atom)
- [框架更新｜Agno v3.3.1](/posts/daily/2026-12-08-framework-agno-v3.3.1)
- [框架更新｜Pydantic AI v2.81.0](/posts/daily/2026-12-12-framework-pydantic-ai-v2.81.0)
