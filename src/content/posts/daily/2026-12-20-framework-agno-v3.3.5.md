---
title: "框架更新｜Agno v3.3.5"
date: 2026-12-20
category: daily
type: digest
tags: [ai-agent, framework, daily, agno]
lang: zh-TW
description: "Agno v3.3.5 新增 Decision Models，讓模型直接回答帶機率的 yes/no、選擇與評分問題，AgentOS 的 MCP 伺服器也支援 Tasks 與暫停時詢問使用者"
tldr: "Agno v3.3.5 最重要的是 Decision Models：新的模型類型不產生文字，直接回傳帶機率的 yes/no、選擇與評分答案，Agent 搭配 output_schema 可一次填完所有欄位。另外 AgentOS MCP 伺服器支援 Tasks 與暫停時詢問使用者，release notes 沒有標示 breaking change。"
series:
  name: "AI Framework Changelog"
  order: 92
---

> :globe: [English version](/posts/daily/2026-12-20-framework-agno-v3.3.5-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Agno |
| 版本 | v3.3.5 |
| 前一版 | v3.3.4 |
| 發布日 | 2026-12-18 |
| Release Notes | [v3.3.5](https://github.com/agno-agi/agno/releases/tag/v3.3.5) |
| GitHub | [agno-agi/agno](https://github.com/agno-agi/agno) |
| Stars | 今日未取得 |

## 這個版本為什麼重要

多數框架把模型當成「產生文字」的東西，要拿到結構化答案還得再解析一次。v3.3.5 新增的 Decision Models 反過來：模型直接回答有型別的問題，例如是不是、選哪一個、幾分，並附上機率。對 Agent 開發者來說，分流、分類、判斷「這則訊息要不要回」這類只需要一個決定的步驟，不必再叫大模型寫一段文字、再從文字裡抓答案。

## 重要變更

- **Decision Models**：新的模型類型，用 `decide()` / `adecide()` 回答 yes/no（`Predicate`）、`Choice` 與 `Score` 問題，答案帶機率。提供者有 `Jev`（TypeSafe）、`PerplexityDecisions`、`GeminiDecisions` 與 `OpenAIDecisions` → 分類與判斷步驟可以拿到可設門檻的機率，不用自己解析文字。
- **Agent 搭配 decision model**：`Agent(model=Jev(), output_schema=Ticket)` 一次請求填完 `output_schema` 的每個欄位，`run.content` 是填好的 schema，`run.decisions` 是各欄位的型別化答案與機率。`tools`、`instructions`、`knowledge` 這類 decision model 用不到的設定會直接報錯並指出是哪一項 → 不會悄悄被忽略。
- **OS Manager 的 Slack 過濾**：`OSManager(decision_model=...)` 讓 decision model 先判斷未被標記的 Slack 討論串回覆需不需要回答，再決定要不要啟動 Super Agent，謝謝和旁支閒聊不再觸發一次執行。這是選用功能；decision model 失敗或逾時時，Super Agent 照舊執行，被標記的訊息與私訊一律回答。
- **AgentOS MCP 伺服器 Tasks**：`MCPConfig(enable_tasks=True)` 後，MCP 用戶端可以把 Agent 當成 MCP task 執行。`run_agent` 立刻回傳 task id，`tasks/get`、`tasks/update`、`tasks/cancel` 分別讀取、回覆與取消；搭配 durable queue，task 在重啟後仍在 → 長時間的 Agent 執行不必卡住一次 MCP 呼叫。
- **暫停時詢問使用者**：Agent 因工具確認或需要使用者輸入而暫停時，AgentOS 會詢問 MCP 用戶端的使用者，並在同一次工具呼叫裡繼續執行；不支援 elicitation 的用戶端仍收到 PAUSED 結果。要關掉設 `MCPConfig(elicit_on_pause=False)`。
- **Teams 的 MCP 支援**：`MCPTools` 的 `pause_on_elicitation=True` 在 teams 也能用，涵蓋 team 自己與成員的工具；`continue_run` / `acontinue_run` 會把答案送回發問的工具，巢狀 team 也一樣。`enable_tasks` 與 `elicitation_handler` 同樣涵蓋 teams。
- **其他改進與修正**：Company 的 Goal 計數多了尚未確認的 Findings 數量（`PostgresDb` 與 `SqliteDb` 已實作，既有資料表需依 Company README 手動補一次索引）；失敗的 Routine 或排程執行的錯誤訊息改為一句話，不再是原始回應內容。Slack 的拒絕訊息變得可見，每則私人備註都有 Dismiss。

## Breaking Changes

release notes 沒有標示 breaking change。唯一需要動手的是：用 Company Findings 的既有資料表，要依 Company README 補一次索引，新建的資料表會自動帶索引。

## 遷移指南

直接升級即可：

```bash
pip install --upgrade "agno==3.3.5"
```

要試 Decision Models，Agent 換成 decision model 並指定 schema：

```python
agent = Agent(model=Jev(), output_schema=Ticket)
run = agent.run("...")
print(run.content, run.decisions)
```

要讓 MCP 用戶端以 task 方式執行 Agent，設 `MCPConfig(enable_tasks=True)`；不想要暫停時的詢問，設 `MCPConfig(elicit_on_pause=False)`。

## 與其他框架的對比觀察

Agno 這版往兩個方向各推一步。Decision Models 是把「判斷」從文字生成裡拆出來，和其他框架用 structured output 或 tool call 取得結構化答案的做法不同：它回傳機率，讓呼叫端自己決定門檻。MCP Tasks 則跟上 MCP 協定的長時間任務模型，這條線和 v3.3.3、v3.3.4 的暫停與 elicitation 是同一個脈絡。

## 今日收穫

之前以為結構化輸出就是讓模型照 JSON schema 把文字寫出來。看到 Decision Models 直接回傳帶機率的型別化答案才知道，分類與分流這類步驟其實不需要生成文字，需要的是一個可以設門檻的數字。

## 參考資料

- [Agno v3.3.5 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.5)
- [agno-agi/agno GitHub](https://github.com/agno-agi/agno)
- [Agno v3.3.4 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.4)
