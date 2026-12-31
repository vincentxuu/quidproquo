---
title: "框架更新｜Agno v3.3.7"
date: 2027-01-01
category: daily
type: digest
tags: [ai-agent, framework, daily, agno]
lang: zh-TW
description: "Agno v3.3.7 讓 Knowledge 可以直接從公開網址建立，非同步工具能串流進度，並加入可選的黏性備援模型"
tldr: "Agno v3.3.7 的重點是 Knowledge 可從公開網址建立並附型別化報告、非同步工具能在執行中串流進度、備援模型接手後可選擇讓後續執行繼續使用。另外 AgentOS 的 run_workflow 支援暫停詢問與 MCP task，release notes 沒有標示 breaking change。"
series:
  name: "AI Framework Changelog"
  order: 107
---

> :globe: [English version](/posts/daily/2027-01-01-framework-agno-v3.3.7-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Agno |
| 版本 | v3.3.7 |
| 前一版 | v3.3.6 |
| 發布日 | 2026-12-31 |
| Release Notes | [v3.3.7](https://github.com/agno-agi/agno/releases/tag/v3.3.7) |
| GitHub | [agno-agi/agno](https://github.com/agno-agi/agno) |
| Stars | 今日未取得 |

## 這個版本為什麼重要

版號只跳了一個 patch，內容卻不是修 bug 而已。v3.3.7 補了三件長期執行的 Agent 常卡住的事：知識庫要從網站建立、工具跑很久時看不到進度、主模型出問題時每一輪都要先失敗一次才換備援。對 Agent 開發者來說，這些都是從 demo 走到常駐服務時才會碰到的細節。

## 重要變更

- **從網址建立 Knowledge**：可以用公開網址建立知識庫，支援逐頁重新整理，並回傳型別化的結果報告；`KnowledgeManagementTools` 也讓 Agent 自己做同樣的匯入 → 網站文件不必先自己爬完再灌進去。AgentOS 另外可以依記錄的網址重新整理單一頁面。
- **非同步工具串流進度**：非同步工具在執行中可以回報狀態，以事件形式串流出來；`MCPTools` 執行的 MCP task 也會回報狀態 → 長時間工具不再是一段沒有回應的空白。
- **黏性備援模型**：主模型失敗、備援模型接手後，可以選擇讓之後的執行繼續用備援，並用設定控制何時重試主模型。預設關閉 → 主模型長時間故障時，不必每一輪都先失敗一次。
- **AgentOS MCP 伺服器**：`run_workflow` 現在支援暫停時詢問與 MCP task，和 v3.3.5 對 Agent 的做法一致。
- **Knowledge 設定**：`Knowledge(db=...)` 成為設定內容記錄資料庫的建議寫法，舊的 `contents_db` 與 `content_db` 參數仍可用。

另外有幾項修正值得注意：被拒絕的核准現在在所有繼續執行的路徑上都會停下工具；system 與 developer 訊息兩種角色都會送到模型，Gemini 與 OpenAI Responses 的處理一併修正；AgentOS RBAC 的 HEAD 請求要求和 GET 相同的權限範圍。

## Breaking Changes

release notes 沒有標示 breaking change。行為有變的是核准被拒絕後的處理（現在一律停下工具），原本依賴舊行為的流程升級後要測一次。

## 遷移指南

直接升級即可：

```bash
pip install --upgrade "agno==3.3.7"
```

資料庫設定建議改用新寫法，舊參數不會壞：

```python
# 舊寫法（仍可用）
knowledge = Knowledge(contents_db=db)
# 建議寫法
knowledge = Knowledge(db=db)
```

## 與其他框架的對比觀察

Agno 這幾版（v3.3.5 到 v3.3.7）一直在補 MCP 協定的長時間任務模型：task、暫停詢問、進度回報。備援模型的黏性做法則比較少見，多數框架的 fallback 是每次請求獨立判斷。

## 今日收穫

之前以為備援模型只是「失敗就換」。看到黏性備援才意識到，故障期間每一輪都先打壞掉的主模型，付出的是延遲與重試成本，備援要有狀態才算完整。

## 參考資料

- [Agno v3.3.7 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.7)
- [agno-agi/agno GitHub](https://github.com/agno-agi/agno)
- [Agno v3.3.5 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.5)
