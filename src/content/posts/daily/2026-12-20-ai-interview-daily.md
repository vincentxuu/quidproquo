---
title: "AI Engineer 面試日練 — 2026-12-20：Behavioral & 本週回顧"
date: 2026-12-20
category: daily
type: digest
tags: [ai-engineer-interview, daily, behavioral]
lang: zh-TW
description: "星期日主題 Behavioral：用「向非技術主管說明模型的限制，並爭取延後上線」練 STAR，並回顧這週從 AdamW 到單一 Agent 對照多 Agent 論文的六個主題。"
tldr: "ML 面試的行為題常問「你怎麼向非技術的人解釋模型的限制」與「你在資料不完整時怎麼做決定」。好答案是把模型指標翻成對方在乎的風險，給出可選的方案與一個明確的判斷準則，而不是只說你堅持了什麼。"
series:
  name: "AI Engineer 面試日練"
  order: 123
---

> :globe: [English version](/posts/daily/2026-12-20-ai-interview-daily-en)

## 本週行為面試練習

近期的 ML 面試指南對行為題的建議很一致：準備六個左右的 STAR 故事，其中包含「向非技術的人解釋 ML」、「在資料不完整時做決定」與「模型在線上出狀況」這幾類（見參考資料）。上週練的是「第一版失敗、改選更簡單做法」，今天換成另一類：你得向非技術主管說明模型的限制，並爭取延後上線。

### 故事框架：離線準確率很高，但你不同意馬上全面上線

以下是自擬的情境，不是真實公司案例。

**情境**：團隊做了一個自動審核評論的模型，離線準確率很好看，產品經理希望下週就全面上線。但你發現驗證集主要是舊資料，最近一個月新出現的灌水手法幾乎沒被涵蓋，而且「違規」本來就是少數類別，單看準確率會高估效果。

**任務**：你要在週會上說服產品經理，但你手上沒有新資料的標註，也不能只說「我覺得不夠穩」。

**行動**：你先把技術語言換成對方在乎的風險：不談 precision、recall，改講「每一千則違規評論，現在大約會漏掉幾則，漏掉的會有什麼後果」。接著用最近一週的少量樣本，人工標了兩百則，補測新手法的表現，並把結果和舊驗證集放在同一張表。最後你提出兩個選項，而不是只說不行：先對一小部分流量上線並開人工複核，或延一週補標資料再全面上線，並寫下「新資料的召回率達到多少、複核量在多少以下」才擴大流量。

**結果**：（示意數字，面試時換成你自己的真實數字）新樣本上的召回率明顯低於舊驗證集，產品經理選了小流量上線；兩週後依你事先寫的準則擴大。你也把「上線前必須有最近一個月的樣本」加進上線檢查表。

### 怎麼講這個故事

- Dos：先講風險與後果，再講指標。面試官看的是你能不能讓非技術的人做出好決定。
- Dos：給選項與判斷準則。「如果 X 達到 Y，就擴大流量」比「我認為還不行」更像資深的做法。
- Dos：承認不確定性，說明你補了哪些資料、還有哪些沒量到。
- Don'ts：不要把對方描述成不懂技術的阻力，要說你怎麼理解他的時程壓力。
- Don'ts：不要只講結果而漏掉自己的貢獻；團隊做的和你做的要分開講。

## 本週回顧

| 星期 | 主題 | 練了什麼 | 自評 |
|---|---|---|---|
| Mon | ML Fundamentals | Adam 加了 weight decay 卻沒效果：L2 正則化與 weight decay 在自適應優化器裡不是同一件事，AdamW 修了什麼 | 待自填 |
| Tue | Deep Learning & NLP | LoRA 為什麼只訓練兩個小矩陣就能微調，rank 與 alpha 怎麼選，和全參數微調的取捨 | 待自填 |
| Wed | ML System Design | 設計 feature store：point-in-time join、離線與線上讀取路徑、skew 與 drift 監控 | 待自填 |
| Thu | LLM & Agent Engineering | 會退款的客服 agent：人工核准、checkpoint、冪等性與 guardrail，以及 LLM-as-judge 的偏誤 | 待自填 |
| Fri | Coding | 用 NumPy 實作 top-k + top-p 取樣，數值穩定的 softmax 與截斷順序 | 待自填 |
| Sat | Paper Reading | What Do Additional Agents Buy?：同樣算力預算下，單一 Agent 對照多 Agent | 待自填 |

這週的共同習慣是「先量再決定」：Mon 要驗證 weight decay 真的有作用，Wed 要監控 skew，Sat 要先對照單一 Agent 再加 Agent，今天則是先補新樣本再決定上線範圍。行為面試裡講出這個習慣，會比任何單一技術名詞更有說服力。

## 下週預告

下週主題輪替不變（Mon ML Fundamentals → Sun Behavioral），內容會換新的面試題與論文。目前 `interview-focus.json` 七個主題權重都是 1，沒有加練項目。如果這週哪個主題特別卡，可以把它在 `src/data/interview-focus.json` 的權重調到 2-3。

## 參考資料

- [How to Prepare for a Machine Learning Interview: A 4-Week Plan（airemotejobs）](https://airemotejobs.org/blog/how-to-prepare-for-a-machine-learning-interview) — 六個 STAR 故事類型（向非技術的人解釋 ML、資料不完整時做決定、模型失敗），以及專案深挖要準備的項目
- [AI Engineer Interview: Rounds, Questions and How to Prepare（techinterview.coach）](https://techinterview.coach/blog/ai-engineer-interview) — 每個 loop 都有行為面試，建議準備四個故事、至少兩個和 AI 功能有關
- [Machine Learning Engineer Interview Questions: 40 With Answer Tips（airemotejobs）](https://airemotejobs.org/blog/machine-learning-engineer-interview-questions) — 行為與專案題範例，如「向非技術的人說明模型限制」與「選簡單模型」
