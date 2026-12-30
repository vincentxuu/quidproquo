---
title: "AI Engineer 面試日練 — 2026-12-17：LLM & Agent Engineering"
date: 2026-12-17
category: daily
type: digest
tags: [ai-engineer-interview, daily, llm-engineering]
lang: zh-TW
description: "星期四主題 LLM & Agent Engineering：用一題「會退款的客服 agent」練習把人工核准、checkpoint、冪等性與 guardrail 接成一條安全的動作管線，並說清楚 LLM-as-judge 的偏誤。"
tldr: "會動到真錢的 agent，安全不能只靠 prompt：高風險動作放在 interrupt 後面等人核准，並用 checkpointer 保存狀態。要注意恢復時整個節點會重跑，所以副作用必須放在 interrupt 之後，或帶冪等鍵。"
series:
  name: "AI Engineer 面試日練"
  order: 120
---

> :globe: [English version](/posts/daily/2026-12-17-ai-interview-daily-en)

## 今日主題

星期四固定練 LLM & Agent Engineering。上週四練的是 RAG 在生產環境答錯怎麼分層定位，今天換成 agent 的另一個老問題：它不只回答，還會動手，例如退款、寄信、改訂單。

這類題目常出現在「設計一個客服助理」的 design round，面試官真正想聽的不是你選哪個框架，而是 agent 出錯時損失有多大、誰能擋住、重試會不會把事情做兩遍。

## 核心概念速記

### 把高風險動作放在人工核准之後

在 LangGraph 這類框架裡，做法是在節點裡呼叫 `interrupt(payload)`：執行暫停，payload 回給呼叫端，之後用 `Command(resume=value)` 在同一個 thread 上繼續。面試時要補一句：這需要 checkpointer，因為暫停期間的狀態得有地方存。

### Checkpointer 存的是每個 super-step 邊界的快照

快照依 `thread_id` 分組，所以才有多輪記憶、人工暫停、故障恢復和 time travel（從歷史快照分叉重跑）。測試用 `InMemorySaver`，生產環境改用 SQLite 或 Postgres 的實作。

### 恢復時整個節點會重跑

這是今天最容易被追問的坑。如果節點先寄出信、再呼叫 `interrupt()`，核准後恢復時整個節點重跑，信就寄了兩次。解法有兩個：把副作用放在 interrupt 之後、獨立成另一個節點；或先檢查冪等鍵（idempotency key），已處理過就跳過。

### Guardrail 要分輸入與輸出兩側

常被列在 AI engineer 題庫裡的項目包括：prompt injection 防禦、PII 遮罩、毒性內容過濾、輸出 schema 驗證，工具則有 NeMo Guardrails、Guardrails AI。回答時別只列名字，要說它們各擋哪一段：輸入側擋注入與個資，輸出側擋格式錯誤與不當內容。對 agent 來說，還要加上「工具權限」：guardrail 擋不住的，就讓工具本身做不到。

### LLM-as-a-judge 有偏誤，要先承認

用模型評分時，常見偏誤包括位置偏誤（偏好排在前面的答案）和自我偏好（偏好同一個模型產生的答案）。對策是交換順序重評、用不同模型當 judge，並保留一組人工標註當基準。

## 今日練習題

### 題目

請設計一個能替客戶退款的客服 agent。退款金額最高到 5,000 元，你怎麼確保它不會被誘導亂退款，也不會因為重試或恢復而重複退款？上線前你怎麼評估它夠不夠安全？

**來源**：自擬，題型參考 AI engineer 面試常見的「設計一個客服助理」與 LangGraph 題庫　**難度**：進階　**環節**：system design

### 拆解思路

1. **先釐清問題**：退款是可逆還是不可逆？金額分級嗎？誰有權核准？客戶訊息和工單內容算不算不可信輸入？
2. **建立框架**：輸入 guardrail → agent 規劃 → 政策檢查 → 人工核准 → 執行退款，每一層各自能擋。
3. **深入核心**：核准後的恢復語意與冪等性；工具最小權限（agent 只能提出退款請求，不能直接打金流 API）。
4. **收尾**：用離線測試集加紅隊案例評估，並說明上線後怎麼監控與回滾。

```flow-diagram
{
  "title": "退款 agent 的四道關卡",
  "lang": "zh-TW",
  "width": 600,
  "height": 470,
  "nodes": [
    {"id": "in", "label": "輸入檢查\n注入與個資", "x": 300, "y": 50, "w": 170, "h": 60},
    {"id": "plan", "label": "Agent 規劃\n提出退款請求", "x": 300, "y": 160, "w": 170, "h": 60},
    {"id": "human", "label": "interrupt\n等人工核准", "x": 300, "y": 270, "w": 170, "h": 60, "tone": "accent"},
    {"id": "pay", "label": "執行退款\n帶冪等鍵", "x": 300, "y": 380, "w": 170, "h": 60}
  ],
  "edges": [
    {"from": "in", "to": "plan", "step": 1},
    {"from": "plan", "to": "human", "step": 2},
    {"from": "human", "to": "pay", "step": 3}
  ],
  "steps": [
    "先過輸入檢查，擋掉注入與個資；agent 只能提出退款請求。",
    "高風險請求在 interrupt 暫停，狀態存進 checkpointer。",
    "人工核准後在獨立節點執行退款，並帶冪等鍵，恢復重跑也不會扣兩次。"
  ],
  "caption": "簡化示意：省略政策檢查、拒絕分支與稽核紀錄。"
}
```

### 範例回答（面試時可以這樣講）

> **先限制能力**：我會讓 agent 只有「提出退款請求」這個工具，不能直接呼叫金流。客戶訊息和工單內容一律當不可信輸入，輸入側先做 prompt injection 與 PII 檢查，再交給模型。這樣即使模型被誘導，最糟也只是多一張待核准的請求。
>
> **再講核准與恢復**：5,000 元以下、符合政策的小額可以自動核准，其餘在 `interrupt` 暫停等人工，狀態存在 Postgres checkpointer，用 thread_id 對應工單。恢復時整個節點會重跑，所以我把退款放在獨立節點，放在核准之後，並用工單編號加金額組成冪等鍵，金流端遇到相同的鍵就回傳上次結果。
>
> **最後講評估**：上線前我準備一組離線案例，包含正常退款、超額、重複申請和注入攻擊，檢查 agent 有沒有提出不該提的請求；LLM 當 judge 時交換順序重評，並抽樣人工複核。上線後監控核准駁回率與重複鍵命中次數，出現異常就把自動核准關掉，全部改走人工。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 工具最小權限：agent 只能提出請求，不能直接動錢 | |
| 高風險動作用 interrupt 加 checkpointer 等人工核准 | |
| 恢復時整個節點重跑，副作用放 interrupt 之後或帶冪等鍵 | |
| 輸入與輸出兩側的 guardrail（注入、PII、schema 驗證） | |
| 評估：離線測試集加紅隊案例，LLM-as-judge 的偏誤處理 | |
| 加分：核准駁回率監控、一鍵關閉自動核准 | |

## 延伸閱讀

- [LangGraph Interview Questions (2026)（CoPilot Interview）](https://copilotinterview.com/blog/langgraph-interview-questions) — interrupt、checkpointer 與「核准後信寄兩次」這題的出處。
- [Accenture AI Engineer Interview Questions & Guide 2026（Dataford）](https://dataford.io/interview-guides/accenture/ai-engineer) — 列出 LLM-as-judge 偏誤與 guardrail 工具的考察範圍。
- [AI System Design（amitshekhariitbhu）](https://github.com/amitshekhariitbhu/ai-system-design) — 涵蓋 agent、guardrail、prompt injection 與 agent 評估的完整學習地圖。

## 參考資料

- [LangGraph Interview Questions (2026): 28 Questions on State, Reducers, Send and Command](https://copilotinterview.com/blog/langgraph-interview-questions) — interrupt 與 Command(resume)、checkpointer 的作用、恢復時節點重跑與冪等鍵。
- [Accenture AI Engineer Interview Questions & Guide 2026 | Dataford](https://dataford.io/interview-guides/accenture/ai-engineer) — LLM-as-a-judge 的位置偏誤與自我偏好，以及 guardrail 項目與工具（來自搜尋摘要，原頁當時回 429）。
- [GitHub - amitshekhariitbhu/ai-system-design](https://github.com/amitshekhariitbhu/ai-system-design) — AI agent、guardrails、prompt injection 與 agent 評估的章節範圍（僅讀到目錄與搜尋摘要）。
- [AI Engineer: 2026's Fastest-Growing Job Title | Natively](https://heynatively.com/blog/ai-engineer-fastest-growing-job) — AI engineer 面試常見的「設計客服助理」design round。
