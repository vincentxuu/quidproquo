---
title: "框架更新｜CrewAI 1.15.52"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, framework, daily, crewai]
lang: zh-TW
description: "CrewAI 1.15.52 把對話式 Agent 與 agent projects 從實驗功能畢業，並補上 Flow 持久化狀態的列出、檢視與比較指令"
tldr: "CrewAI 1.15.52 最值得看的是對話式 Agent 和 agent projects 不再標示為實驗功能，同時 Flow 多了 crewai flow states 指令，可以列出、唯讀檢視並比較持久化狀態。release notes 沒有標示 breaking change。"
series:
  name: "AI Framework Changelog"
  order: 87
---

> :globe: [English version](/posts/daily/2026-12-12-framework-crewai-1.15.52-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | CrewAI |
| 版本 | 1.15.52 |
| 前一版 | 1.15.51 |
| 發布日 | 2026-12-11 |
| Release Notes | [1.15.52](https://github.com/crewAIInc/crewAI/releases/tag/1.15.52) |
| GitHub | [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) |
| Stars | 今日未取得 |

## 這個版本為什麼重要

版號只是 patch 位，但功能清單有十一項，其中一項是政策層級的訊號：對話式 Agent 與 agent projects 「Graduate from experimental」，也就是官方不再把它們當實驗功能。對已經在用的團隊來說，這代表介面比較不會在下一版無預警改掉。另一條主線是 Flow 的持久化狀態：現在能列出、唯讀檢視、做確定性比較，讓長流程出問題時有東西可以對照，不必只靠 log 猜。

## 重要變更

- **對話式 Agent 與 agent projects 畢業**：從 experimental 移出 → 想把對話式 Agent 放進正式產品的團隊，風險評估可以少一項「API 隨時會變」。
- **Flow 持久化狀態工具**：新增 `crewai flow states` 列出某個 Flow 保存的狀態、唯讀檢視單一狀態，以及確定性比較兩份狀態 → 除錯長流程時，可以直接比對兩次執行的差異。
- **Decision predicate guardrail 與 Jev 系列**：新增決策謂詞護欄、Jev Score 問題、以信心值挑路由的 Jev Choice 選擇器，`JevDecisionTool` 也支援原生非同步執行 → 需要「先打分、再決定走哪條路」的流程有現成元件。release notes 沒有說明 Jev 的完整定位，採用前請讀文件。
- **Responses 的託管工具搜尋**：新增 hosted tool search 與非同步工具執行 → 工具很多的 Agent 不必把全部工具描述塞進提示。
- **搜尋工具的 base URL 可由環境變數設定**：serper、brave、serply、tavily 都能讀環境變數 → 走內部代理或閘道時不用改程式。
- **RAG 資料類型**：notebooks 納入 rag 的資料類型探索。

修正面值得留意的有：ReAct 每次工具呼叫只計一次 `max_usage_count`、`read_file` 能讀 Word、Excel 與副檔名標錯的文字檔、`URLReadTool` 會依 HTML 的 meta charset 解碼、flow 記憶重設失敗時會把錯誤往上傳而不是吞掉。

## Breaking Changes

release notes 沒有標示 breaking change。唯一要自己確認的行為變化是：`max_usage_count` 以前若把同一次 ReAct 工具呼叫重複計算，修正後上限會比以前晚觸發。

## 遷移指南

直接升級即可，無需修改程式碼：

```bash
pip install --upgrade "crewai==1.15.52"
```

升級後可以順手試 `crewai flow states`，確認自己專案的持久化狀態能被列出。

## 與其他框架的對比觀察

同一週 Pydantic AI 與 Agno 的重心是 durable 執行與 MCP 互動，CrewAI 這版補的則是「長流程留下的狀態能不能被看、被比」。三者都在處理同一個問題：Agent 跑得久了，出事之後要怎麼回頭查。

## 今日收穫

之前以為「實驗功能畢業」只是文件上的標籤變更。這次看到它跟 Flow 狀態檢視一起出現才意識到，穩定承諾和可觀測性常常是同一批工作：要先能看見狀態，才敢承諾介面不變。

## 參考資料

- [CrewAI 1.15.52 Release Notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.52)
- [crewAIInc/crewAI GitHub](https://github.com/crewAIInc/crewAI)
- [CrewAI Releases 列表（確認前一版 1.15.51）](https://github.com/crewAIInc/crewAI/releases)
- [CrewAI releases Atom feed](https://github.com/crewAIInc/crewAI/releases.atom)
- [框架更新｜CrewAI 1.15.29](/posts/daily/2026-10-24-framework-crewai-1.15.29)
