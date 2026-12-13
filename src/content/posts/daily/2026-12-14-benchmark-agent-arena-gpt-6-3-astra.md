---
title: "Benchmark 異動｜Agent Arena Index：GPT-6.3 Astra 空降第二，與第一名差距從 200 分縮到 46 分"
date: 2026-12-14
category: daily
type: digest
tags: [ai-agent, benchmark, daily, arena, agent-arena]
lang: zh-TW
description: "Arena 在 12-12 公布 GPT-6.3 Astra（Max）以 1,385 分首度登上 Agent Arena Index 第二，Coding Index 也是第二；Claude Fable 5.2 仍居首，Claude Opus 5.5 退到第三。"
tldr: "Arena 公布 GPT-6.3 Astra（Max）在 Agent Arena Index 以 1,385 分空降第二，比前一代 GPT-6.2 Astra 多 154 分，與第一名 Claude Fable 5.2（1,431）的差距從 200 分縮到 46 分；Coding Index 同樣第二（1,439 對 1,461）。樣本只有約 3.4K 場 session，數字是 Arena 自己公布的，先當作初步排名。"
series:
  name: "AI Benchmark Watch"
  order: 15
---

> :globe: [English version](/posts/daily/2026-12-14-benchmark-agent-arena-gpt-6-3-astra-en)

## 異動摘要

Arena 在 2026-12-12 把 OpenAI 的 GPT-6.3 Astra（Max）放進 Agent Arena Index：1,385 分，直接排第二，Claude Opus 5.5（1,361）被擠到第三。第一名仍是 Claude Fable 5.2（Max）1,431 分，沒有易主。昨天的文章寫的是 Code Arena WebDev 登頂，當時 Agent Arena 還沒收錄 6.3；這次是另一個榜、另一種工作負載，前三名的組成才真的變了。

## 排名變化

### Agent Arena Index — 2026-12-12

| 排名 | 模型 | 分數 | 前次分數（名次） | 變化 |
|---|---|---|---|---|
| 1 | Claude Fable 5.2（Max） | 1,431 | 1,432（1） | — |
| 2 | GPT-6.3 Astra（Max） | 1,385 | 新上榜 | NEW |
| 3 | Claude Opus 5.5（Max） | 1,361 | 1,359（2） | ↓1 |
| 4 | Gemini 4 Neon（xHigh） | 1,318 | 1,315（3） | ↓1 |
| 5 | Gemini 4 Carbon（High） | 1,309 | 1,307（4） | ↓1 |

來源：[Arena Agent 排行榜](https://arena.ai/leaderboard/agent) · 快照日期：2026-12-14 · 前次分數取自本站 12-06 的榜單快照（經 benchlm 鏡像）

### Coding Index — 2026-12-12

| 排名 | 模型 | 分數 |
|---|---|---|
| 1 | Claude Fable 5.2（Max） | 1,461 |
| 2 | GPT-6.3 Astra（Max） | 1,439 |
| 3 | Claude Opus 5.5（Max） | 1,389 |
| 4 | Gemini 4 Neon（xHigh） | 1,318 |
| 5 | Claude Opus 5.5（High） | 1,310 |

來源：[Arena Coding Index](https://arena.ai/leaderboard/agent/code) · 12-11 我們看到的第三方摘要是前二名 1,459／1,394，沒有 GPT-6.3 Astra，所以這張表的第二名也是新的。

## 分析：這次洗牌代表什麼

### 技術面

跳幅很大：Arena 的說法是 GPT-6.3 Astra 比 GPT-6.2 Astra 多 154 分，名次從第 13 升到第 2。同一版本在 Arena 的其他指數也都排第二（Work、Multimodal），Chat Index 則是第五。這個形狀看起來是 agent 能力（工具使用、長任務）的進步，不是單純聊天偏好變好。至於是模型本身還是 OpenAI 搭配的 agent 流程帶來的，Arena 的指數同時計入任務完成、使用者讚賞與抱怨、可操控性與 Bash 可靠度，沒辦法從公開資料拆開。

### 方法論面

:warning: 6.3 這列只有約 3.4K 場 session，相比第一名所在的榜單（Agent Arena 全榜 3.1M 場、Coding Index 1.15M 場）樣本很薄，而且數字是 Arena 自己在 X 上公布的，我沒有找到獨立複現。新模型剛上榜時分數常會隨 session 累積而移動，46 分的差距現在還不能當成穩定結論。另外 Arena 的 session 來自社群使用者，任務分布和企業內部流程不同。

### 產業面

Arena 同時標出 GPT-6.3 Astra 的每任務成本中位數是 $4.00，落在價格與表現的 Pareto 前緣上（Arena 的說法）。如果之後樣本變多、分數仍在 1,380 附近，Agent 開發者把 OpenAI 模型放進比較名單的理由就變多了；目前最穩的做法是兩邊都量你自己的任務，不要只看這個榜。對競爭格局來說，Anthropic 在這個榜的前三名從包辦兩席變成一席，Google 的 Gemini 4 Neon 被擠到第四。

## 今日收穫

我之前讀排行榜，習慣只看第一名有沒有換人。這次第一名完全沒動，變的是第二名到第四名，而且變動跨了兩個榜（Agent 與 Coding）同時發生；只盯第一名會漏掉這種「差距在縮小」的訊號。

## 參考資料

- [Arena Agent 排行榜（Agent Arena Index）](https://arena.ai/leaderboard/agent)
- [Arena Coding Index](https://arena.ai/leaderboard/agent/code)
- [Arena.ai 在 X 的公告：GPT-6.3 Astra debuts at #2 on the Agent Arena Index](https://x.com/arena/status/2131844160198148415)
- [Agent Arena Index — LLMLearner 鏡像](https://llmlearner.com/rankings/agent-arena-index)
- [Agent Arena Index — Benchmark Almanac](https://www.benchmarkalmanac.com/benchmarks/agent-arena-index/)
- [Benchmark 異動｜Code Arena WebDev：GPT-6.3 Astra 從第三直升第一](/posts/daily/2026-12-12-benchmark-code-arena-webdev-gpt-6-3-astra)
