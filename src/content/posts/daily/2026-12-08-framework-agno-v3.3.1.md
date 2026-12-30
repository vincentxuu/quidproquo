---
title: "框架更新｜Agno v3.3.1"
date: 2026-12-08
category: daily
type: digest
tags: [ai-agent, framework, daily, agno]
lang: zh-TW
description: "Agno v3.3.1 在 MCP 端一次補上 elicitation 與 Tasks，並讓 MCP 登入預設要求 email，每個人各自擁有身分、記憶與角色"
tldr: "Agno v3.3.1 三個重點：(1) MCPTools 支援 elicitation_handler 與 enable_tasks，工具呼叫中途可向使用者追問、慢工具改走 MCP Tasks；(2) MCP 內建登入頁預設要求 email，同一個客戶端的不同人不再共用身分；(3) 新增 Proactive Super Agent 與 GitHub／Slack Goal Source。沒有標示 breaking change，但登入預設值變了。"
series:
  name: "AI Framework Changelog"
  order: 80
---

> :globe: [English version](/posts/daily/2026-12-08-framework-agno-v3.3.1-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Agno |
| 版本 | v3.3.1 |
| 前一版 | v3.3.0 |
| 發布日 | 2026-12-07 |
| Release Notes | [v3.3.1](https://github.com/agno-agi/agno/releases/tag/v3.3.1) |
| GitHub | [agno-agi/agno](https://github.com/agno-agi/agno) |
| Stars | 今日未取得（v3.3.0 當日為 43.4k） |

## 這個版本為什麼重要

v3.3.0 處理的是授權邊界，v3.3.1 把同一條線往 MCP 推進：Agno 同時當 MCP 客戶端與 MCP 伺服器，這版兩邊都補了。客戶端這側，`MCPTools` 新增 elicitation 與 Tasks 支援，等於讓 agent 能接上「做到一半要問人」和「跑很久的工具」這兩類以前得自己繞的 MCP server。伺服器這側，AgentOS 的 MCP 登入改成預設問 email，讓同一個 MCP 客戶端背後的不同人不再擠在同一個身分底下。對只用 Agno 寫單一 agent 的人影響不大；對把 AgentOS 開給團隊用的人，登入行為變了，值得升級前確認。

## 重要變更

- **MCP elicitation**：`MCPTools(elicitation_handler=...)` 讓 MCP server 在工具呼叫途中要求額外的使用者輸入，同步與非同步 handler 都能接受、拒絕或取消 → 需要「執行前確認參數」的 MCP 工具不用再自己拆成兩次呼叫。
- **MCP Tasks**：`MCPTools(enable_tasks=True, task_timeout_seconds=...)` 讓伺服器把慢工具當 MCP Task 執行；Agno 會等超過一般請求逾時，並在逾時或 run 被取消時送出 `tasks/cancel`，也不會對無關的 MCP 客戶端打開 Tasks → 長時間工具不必再靠拉長整體 timeout 硬撐。
- **每個人各自的 MCP 登入**：內建登入頁預設要求 email，從同一個 MCP 客戶端連進來的人會得到各自的身分、記憶、對話與角色；設 `require_email=False` 可維持共用身分 → 多人共用同一個客戶端設定的團隊，隔離更乾淨。
- **用 Agno 登入 AgentOS MCP**：`AgentOSAuth` 讓 MCP 客戶端透過 Agno 驗證，AgentOS 仍套用本地的使用者、角色、scope 與使用者隔離設定。
- **Proactive Super Agent**：`OSManager(proactive=True)` 會一次只往 Slack 貼一個需要人處理的 Company 決策（提案、要人回答的問題、審查、失敗），並避免重複貼同一件事。
- **Company 擴充**：Task 可以在 `in_review` 狀態下明確向人提問；Company Goal 可讀 GitHub issue／PR 或 Slack 頻道近期討論作為來源；`Goal(sync_on_deploy=True)` 會在部署時同步明確宣告的 Goal、Routine、Source 欄位，並保留操作者的手動修改。
- **Super Agent 記憶分家**：個人記憶用 `OSManager(learning=...)`，規則放 `wiki/rules.md`，共享筆記改用 `OSManager(notes=...)` 傳入的檔案系統，不再放在 Company 檔案樹。

## Breaking Changes

release notes 沒有標示 breaking change，但有三處行為改變，升級時要留意：

- MCP 內建登入頁預設要求 email：
  - 影響範圍：靠同一個 MCP 客戶端、共用單一身分在跑的部署，升級後每個人會各有獨立身分與記憶；要維持舊行為需明確設 `require_email=False`。
- Super Agent 的筆記位置改變：
  - 影響範圍：依賴「筆記存在 Company 檔案樹」的做法；release notes 寫明筆記不再放在那裡。
- 依賴限制：OpenTelemetry 被釘在 1.46 以下，等 FastAPI 支援其變動後的 logging API 才解除。
  - 影響範圍：自己同時鎖更新版 OpenTelemetry 的專案可能出現版本衝突。

## 遷移指南

### 從 v3.3.0 升級到 v3.3.1

```bash
pip install --upgrade agno==3.3.1
```

release notes 沒有要求額外的資料庫 migration。MCP 登入要維持舊的共用身分：

```python
# 預設（v3.3.1）：登入頁要求 email，每個人各自一個身分
# 要維持舊的共用身分，明確關掉
require_email=False
```

新功能是選用的，不開不會影響既有程式：

```python
from agno.tools.mcp import MCPTools

tools = MCPTools(
    url="https://example.com/mcp",   # 範例位址
    enable_tasks=True,               # 慢工具走 MCP Tasks
    task_timeout_seconds=600,
    elicitation_handler=my_handler,  # server 要追問時由你的函式回應
)
```

## 與其他框架的對比觀察

本站上一篇 Pydantic AI v2.79.0 的重點是 `MCPToolset` 與 capability 機制；Agno 這版則把 MCP 協定裡比較新的兩塊（elicitation、Tasks）接到 `MCPTools` 上。兩者都在往「agent 對 MCP 的支援從能呼叫工具，變成能處理工具的互動與長時間行為」走。不過這裡只比較了兩邊 release notes 寫出的功能，沒有實測兩者行為，不能說誰的實作更完整。

## 今日收穫

之前以為 MCP 支援就是「能列出並呼叫工具」。看這版才注意到協定裡還有 elicitation 和 Tasks 兩塊，它們處理的是工具呼叫過程中的人機互動與長時間執行，框架得額外接才有。

## 參考資料

- [Agno v3.3.1 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.1)
- [agno-agi/agno GitHub](https://github.com/agno-agi/agno)
- [框架更新｜Agno v3.3.0](/posts/daily/2026-12-03-framework-agno-v3.3.0)
- [Pydantic AI v2.79.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases)
