---
title: "Benchmark 異動｜Code Arena WebDev：Claude Opus 5.6 登上第 2，Ethereum 新榜 EthBench 首發由 GPT-6.3 Astra 拿下第一"
date: 2026-12-25
category: daily
tags: [ai-agent, benchmark, daily, arena-webdev, ethbench]
type: digest
lang: zh-TW
description: "Claude Opus 5.6（High）以 1,853 分登上 Code Arena WebDev 第 2 名、以 1,441 分登上 Agent Arena Coding Index 第 2 名，把前代 Opus 5.5 擠到第 3；同日 Ethereum Foundation 發佈新 benchmark EthBench，首發榜由 GPT-6.3 Astra 以 68.5 拿下第一"
tldr: "Opus 5.6 (High) 在 Code Arena WebDev 以 1,853 分空降第 2（成本僅 $3.51/任務），並在 Agent Arena Coding Index 拿下第 2（1,441 分）；Ethereum Foundation 新發佈的 EthBench 首發榜由 GPT-6.3 Astra 以 68.5 奪冠、Fable 5.2 以 67.1 居次"
series:
  name: "AI Benchmark Watch"
  order: 18
---

> :globe: [English version](/posts/daily/2026-12-25-benchmark-arena-webdev-opus-5-6-en)

## 異動摘要

兩件事同時發生。第一，Arena 12 月 23 日的 board 上，Claude Opus 5.6（High）以 1,853 分空降 Code Arena WebDev 第 2 名，把前代 Opus 5.5（Max，1,820）和 Fable 5.2（xHigh，1,815）各擠下一位；同一份公告也讓它在 Agent Arena Coding Index 以 1,441 分站上第 2。第二，Ethereum Foundation 於 12 月 23 日發佈全新的 EthBench benchmark，首發 17 個模型的榜單由 GPT-6.3 Astra 以 68.5 拿下第一，Claude Fable 5.2 以 67.1 緊隨其後。

## 排名變化

### Code Arena WebDev — 2026-12-23 board

| 排名 | 模型/Agent | 分數 | 前次分數 | 變化 |
|---|---|---|---|---|
| 1 | GPT-6.3 Astra (Max) | 1,938 | 1,940 (1) | — |
| 2 | Claude Opus 5.6 (High) | 1,853 | 新上榜 | NEW |
| 3 | Claude Opus 5.5 (Max) | 1,820 | 1,820 (2) | ↓1 |
| 4 | Claude Fable 5.2 (xHigh) | 1,815 | 1,817 (3) | ↓1 |
| 5 | Kimi K3.2 Flash (Max) | 1,780 | 1,776 (5) | — |

來源：[arena.ai Code Arena WebDev](https://arena.ai/leaderboard/code/webdev) · 快照日期：2026-12-25

### Agent Arena Coding Index — 2026-12-23 公告

| 排名 | 模型/Agent | 分數 | 每任務成本 | 前次 | 變化 |
|---|---|---|---|---|---|
| 1 | Claude Fable 5.2 (Max) | 1,485 | — | 1,485 (1) | — |
| 2 | Claude Opus 5.6 (High) | 1,441 | $5.22 | 新上榜 | NEW |
| 3 | GPT-6.3 Astra (Max) | 1,427 | — | 1,427 (2) | ↓1 |
| 4 | Claude Opus 5.5 (Max) | 1,422 | — | 1,422 (3) | ↓1 |

來源：[Arena 官方公告（經 CryptoBriefing 轉述）](https://cryptobriefing.com/claude-opus-5-6-agent-arena-coding-index/) · 快照日期：2026-12-25

### EthBench 首發榜（新 benchmark）— 2026-12-23

| 排名 | 模型/Agent | 分數 | 前次 | 變化 |
|---|---|---|---|---|
| 1 | GPT-6.3 Astra | 68.5 | 首發 | — |
| 2 | Claude Fable 5.2 | 67.1 | 首發 | — |
| 3 | GPT-6.2 Astra | 62.8 | 首發 | — |
| 4 | Gemini 4 Carbon | 62.6 | 首發 | — |
| 5 | GPT-6.2 Sol | 56.4 | 首發 | — |

來源：[ethbench.ai](https://ethbench.ai/)（官方 `/data/results.json` 數字：68.55 / 67.07 / 62.80 / 62.56 / 56.40） · 快照日期：2026-12-25

其餘榜單今日無前 3 名異動：Arena Agent Index 總榜前三不變（Opus 5.6 High 以 1,365 進第 4，未達觸發門檻）；SWE-bench Verified 官方榜、CursorBench 4.1、AA Coding Agent Index（Perplexity CLI 60.2 / Copilot Fusion 60.1 / Claude Code + Opus 5.6 59.8，鏡像排序）皆與前日快照一致。

## 分析：這次洗牌代表什麼

### 技術面

Opus 5.6 (High) 這次不是靠多一個百分點的 accuracy 贏，而是靠「同一檔排名、明顯較低的價格」重新定義第二名的意義：WebDev 每任務 $3.51，比第 1 名 Astra (Max) 的 $9.49 便宜約 63%，比自家前代 Opus 5.5 (Max) 的 $8.94 便宜約 61%，分數卻高出 33 分。Coding Index 同樣是 1,441 分、$5.22/任務，比 Opus 5.5 (Max) 高 20 分且便宜 65%。這代表 Anthropic 這代把效率放在和峰值能力同等的位置——對 Arena 這種真實使用者 session 投票的榜單，成本差會直接反映在每天被選用的次數上。EthBench 這邊則是 Astra 險勝：Index 只領先 Fable 5.2 約 1.5 分，但 Fable 5.2 在所有模型共享的 63 個 Large 任務中完整解出 40 個，多於 Astra 的 35 個——Astra 的優勢來自 Medium 任務覆蓋率更高，而不是 Large 任務更強。

### 方法論面

兩個榜的可靠性要分開看。Arena 是 live session 投票、board 每天在動，12 月 21 日 Anthropic 才發佈 Opus 5.6，兩天後就站上第 2——樣本量還在快速累積（Coding Index 數字來自官方公告，總榜 13.8K sessions），短期排名可能隨投票分佈再洗。EthBench 反而是個刻認真對抗 contamination 的新榜：任務全是為這個 benchmark 新寫的合成 protocol 變更（官方明講過去 EIP 已在訓練資料裡，考舊 EIP 只是在測記憶），用未部署的協定變更與 hidden tests 驗收，5 個 Ethereum client、195 個 specification。首發只有 17 個模型、所有模型跑 medium effort，且 Foundation 自己聲明結果不代表 AI 寫的程式碼可直接部署——這是好事，新 benchmark 一開始就把「Index 高分」和「可上線」切乾淨。

### 產業面

對 Agent 開發者，這次最實用的訊號是：WebDev／前端這條線，Opus 5.6 (High) 現在是「準 Astra 品質、四分之一價格」的選項，第 2 名的位置從此有兩種打法——多花 2.7 倍錢買 Astra 的那 85 分，或者留在 Anthropic 陣營省成本。對 Anthropic 自己，Opus 5.6 兩天內在 Arena 三個榜（WebDev #2、Coding #2、總榜 #4）都站上前列，等於向市場證明 5.5 → 5.6 不是小改版。對 Ethereum 生態，EthBench 把「AI 能不能改 protocol client」變成可量測的題目，這類垂直領域 benchmark（繼之前的 SWE-bench Pro、Terminal-Bench-Science 之後）正在快速分化——通用榜的第一名（目前是 Fable 5.2）在垂直榜未必守住，Astra 先在 Ethereum 這格插了旗。

## 今日收穫

以前看洗牌只看分數差幾分，這次 Opus 5.6 讓我意識到 cost per task 也在改寫排名的意義——1,853 分配上 $3.51，跟 1,853 分配上 $12 是兩種完全不同的第二。而 EthBench 的做法提醒我，新 benchmark 最有價值的設計不是難，而是「訓練資料裡不可能有答案」。

## 參考資料

- [EthBench 官方網站與榜單](https://ethbench.ai/)
- [EthBench 首發 results.json（本篇表格數字的直接來源）](https://ethbench.ai/data/results.json)
- [CryptoPolitan：GPT-6.3 Astra tops the Ethereum Foundation's new AI coding benchmark](https://cryptopolitan.com/gpt-6-3-astra-tops-ethereum-ai-benchmark)
- [CoinInsider：EthBench Tests 17 AI Models on Ethereum Protocol Coding](https://coininsider.org/news/ethbench-ai-coding-ethereum-benchmark)
- [arena.ai：Code Arena WebDev 排行榜](https://arena.ai/leaderboard/code/webdev)
- [CryptoBriefing：Claude Opus 5.6 ranks second on Arena's Agent Arena Coding Index with 1441 points](https://cryptobriefing.com/claude-opus-5-6-agent-arena-coding-index/)
- [remio：Claude Opus 5.6 Enters WebDev's Pareto Frontier](https://www.remio.ai/articles/claude-opus-5-6-enters-webdevs-pareto-frontier)
- [Minerka：Arena now ranks Claude Opus 5.6 second on its web-app coding board at 1,853](https://minerka.com/stories/arena-opus-5-6-webdev-second)
- [paooo：Claude Opus 5.6 (High) 斩获 Code Arena WebDev 与编程双榜第二（完整前十表）](https://paooo.com/aigc-news/46187)
- [arena.ai：Agent Arena Index](https://arena.ai/leaderboard/agent)
- [artificialanalysis.ai：AA Coding Agent Index](https://artificialanalysis.ai/agents/coding-agents)
- [benchlm.ai：AA Coding Agents 鏡像（12-23 排序）](https://benchlm.ai/benchmarks/aacodingagents)
