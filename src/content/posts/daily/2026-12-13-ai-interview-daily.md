---
title: "AI Engineer 面試日練 — 2026-12-13：Behavioral & 本週回顧"
date: 2026-12-13
category: daily
type: digest
tags: [ai-engineer-interview, daily, behavioral]
lang: zh-TW
description: "星期日主題 Behavioral：用「LLM 功能第一版失敗，後來選了更簡單的做法」練 STAR，並回顧這週從 loss function 到 Context Bookmarking 論文的六個主題。"
tldr: "AI Engineer 的行為面試越來越常問「做過第一版失敗的 LLM 功能嗎」。好答案不是展示你多會用 agent，而是講清楚你量了什麼、放棄了哪個複雜方案、為什麼換成更簡單的做法，並留下一個可重用的判斷準則。"
series:
  name: "AI Engineer 面試日練"
  order: 116
---

> :globe: [English version](/posts/daily/2026-12-13-ai-interview-daily-en)

## 本週行為面試練習

這週練的是一個近期面試指南反覆點名的題型：「說一個你做過、第一版沒有成功的 LLM 功能，你量了什麼？」另一份指南建議準備的四個故事裡，至少兩個和 AI 功能有關，一個是先失敗的、一個是你選了更簡單做法的。今天把這兩個合成同一個故事。

### 故事框架：客服工單分類做成 agent 卻不穩，最後改回「分類器 + 檢索」

以下是自擬的情境，不是真實公司案例。

**情境**：你的團隊要替客服系統自動分派工單。第一版由主管主導，做成一個會自己呼叫工具、查客戶紀錄再決定轉給誰的 agent。Demo 很漂亮，但內測兩週後，同一張工單重跑兩次會被派到不同組，平均每張工單的 token 成本也比預估高出數倍。

**任務**：兩週後要對營運主管報告「能不能全面上線」。你被指定負責評估，而主管對 agent 方案已經公開表態支持。

**行動**：你先不爭論方案好壞，而是把問題量化。第一步，拿 300 張已有人工標註的歷史工單，把 agent 每張重跑三次，量「同單三次結果一致率」跟分派正確率；第二步，把同一批工單丟給一個「embedding 檢索相似歷史工單 + 小型分類器」的基準線，用同樣的指標比；第三步，把成本和延遲一起列進同一張表。數字出來後，你沒有說「agent 不好」，而是提出一個折衷：分類走簡單方案，只有分類器信心低於門檻的工單才交給 agent 處理，並把這個門檻當成可以調整的參數。

**結果**：（示意數字，面試時換成你自己的真實數字）基準線的分派正確率不輸 agent、一致率接近 100%、成本只有零頭；agent 只留給低信心的少數工單。你也把「新功能先跟最簡單基準線比過再決定架構」寫進團隊的設計檢查表。

### 怎麼講這個故事

- Dos：明講你放棄的是什麼、為什麼放棄。面試官想看的是你有沒有判斷力，不是你會不會用最新架構。
- Dos：結果裡放一個可重用的做法（基準線先行、信心門檻、設計檢查表），而不只是「後來上線了」。
- Dos：被追問「主管當初支持 agent，你怎麼說服他？」時，答案是拿同一批資料、同一組指標讓數字說話。
- Don'ts：不要把前一版講成別人的錯。講「我們當時沒有基準線」，不要講「他選錯了」。
- Don'ts：不要只說「更簡單所以更好」。要承認 agent 在哪些情況仍然有價值，才不會被追問成偏見。

## 本週回顧

| 星期 | 主題 | 練了什麼 | 自評 |
|---|---|---|---|
| Mon | ML Fundamentals | 為什麼分類用 cross-entropy 不用 MSE，練習自己推一遍梯度 | 待自填 |
| Tue | Deep Learning & NLP | normalization 放前還是放後（Pre-LN／Post-LN），以及 LayerNorm 為什麼常被 RMSNorm 取代 | 待自填 |
| Wed | ML System Design | 口語長句搜尋：關鍵字找不到商品時，候選生成層怎麼補上檢索缺口 | 待自填 |
| Thu | LLM & Agent Engineering | RAG 離線 eval 92% 但上線後「自信地錯」，依檢索、排序、生成分層除錯 | 待自填 |
| Fri | Coding | 在 run-length 壓縮表示上直接做運算，不先展開成十億個元素 | 待自填 |
| Sat | Paper Reading | Context Bookmarking：把 Agent 的 context 壓縮改成可還原，被移除的輸出存外部、需要時再載入 | 待自填 |

這週有個共同的線：Thursday 的「先分層量測再動手」、Saturday 的「壓縮要可還原」、今天的「先跟簡單基準線比」，都是同一個習慣，也就是在選複雜方案之前先證明簡單方案不夠。面試官很喜歡追問這個習慣。

## 下週預告

下週主題輪替不變（Mon ML Fundamentals → Sun Behavioral），內容會換新的面試題與論文。目前 `interview-focus.json` 七個主題權重都是 1，沒有加練項目。如果這週覺得哪個主題特別卡，可以把它在 `src/data/interview-focus.json` 的權重調到 2-3。

## 參考資料

- [AI Engineer Interview: Rounds, Questions and How to Prepare（techinterview.coach）](https://techinterview.coach/blog/ai-engineer-interview) — 準備四個行為故事、其中至少兩個和 AI 功能有關，一個先失敗、一個選了更簡單的做法
- [What Engineering Managers Actually Ask in Hiring Loops（DataArena）](https://dataarena.dev/blog/what-engineering-managers-ask-in-hiring-loops-star-frameworks) — STAR 的時間分配、要說出放棄的選項與一個取捨，以及面試官常用的追問
- [Engineering Behavioral Interview Questions（Educatum）](https://educatum.com/interview-questions/behavioral) — 行為面試各題背後面試官的評估意圖與量化成果提示
