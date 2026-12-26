---
title: "Benchmark 異動｜ProgramBench Pro 發佈：Claude Sonnet 5.5 以 69.1 登頂，七成模型最佳成績不到 35 分"
date: 2026-12-26
category: daily
type: digest
tags: [ai-agent, benchmark, daily, programbench-pro, agent-coding]
lang: zh-TW
description: "Einsia AI 與清大等 11 校於 12-23 發佈新 benchmark ProgramBench Pro，要求 coding agent 在 8 小時內從黑盒行為重建 37 個成熟應用；Claude Sonnet 5.5 (max) 以 69.1 登頂，其餘 7 個模型最佳成績低於 35"
tldr: "新 benchmark ProgramBench Pro（12-23 發佈）：coding agent 花 8 小時重建 37 個無源碼的真實應用，Claude Sonnet 5.5 (max) 以 69.1 登頂；但 11 個模型裡有 7 個最佳成績不到 35 分，完整軟體開發離現在的 agent 還很遠"
series:
  name: "AI Benchmark Watch"
  order: 19
---

> :globe: [English version](/posts/daily/2026-12-26-benchmark-programbench-pro-sonnet-5-5-en)

## 異動摘要

AI Benchmark Watch 追蹤的既有榜單本日全部平盤：SWE-bench Verified 官方 JSON 逐位元比對無變化，Arena Agent／Coding／WebDev 三榜前五與快照一致。觸發發文的是「新 benchmark 發佈」條件——Einsia AI 的 Navers Lab 聯手清大、北大、人大、中大、上海交大、UIUC、UCL 等 11 校研究者，在 12 月 23 日發佈開源 benchmark ProgramBench Pro，給 coding agent 8 小時和一個可互動的參考實例，要求從零重建 37 個成熟應用（合計超過 67 萬 GitHub stars），不給源碼、功能清單或隱藏測試。首次完整放榜：Claude Sonnet 5.5 (max) 以 69.1 奪冠，GPT-6 Astra (max) 67.4、Claude Opus 5.5 (max) 67.2 隨後——但更值得記住的是反面數字：11 個模型裡有 7 個最佳配置低於 35 分。

## 排名變化

### ProgramBench Pro — 2026-12-23 發佈（首次放榜，無前次快照）

| 排名 | 模型/Agent | 分數 | 前次分數 | 變化 |
|---|---|---|---|---|
| 1 | Claude Sonnet 5.5 (max) | 69.1 | 首發 | NEW |
| 2 | GPT-6 Astra (max) | 67.4 | 首發 | NEW |
| 3 | Claude Opus 5.5 (max) | 67.2 | 首發 | NEW |
| 4 | GPT-6.1 Sol (max) | 64.6 | 首發 | NEW |
| 5 | Kimi K3.1 Pro (max) | 34.0 | 首發 | NEW |

來源：[ProgramBench Pro 官方榜](https://lab.einsia.ai/programbench-pro) · [BenchLeader 收錄頁](https://www.benchleader.com/benchmarks/coding)（12-26 收錄） · 快照日期：2026-12-26

第 5 名之後斷崖式下落：GPT-6 Luna (max) 只有 22.0，7 個模型的最佳配置不到 35 分。研究團隊共跑 777 個 evaluation run，涵蓋 11 個模型 × 21 種 model-effort 配置，每個配置都跑完全部 37 個任務。

## 分析：這次洗牌代表什麼

### 技術面

69.1 這個第一名不是輕鬆拿的。每個任務給 8 小時、平均成本 580.1 美元（Sonnet 5.5 max 配置），評分採用「情境通過率」：前端行為由評審模型判斷、後端狀態用確定性腳本檢查，一個 episode 只有全部 checkpoint 都通過才得分。榜單的分化模式很清楚：full-stack web 是唯一高地（Sonnet 5.5 達 84.9），desktop 媒體類是洼地（48.3）。也就是說，模型差距不在「能不能寫程式」，而在「能不能處理沒寫在規格裡的行為變體」——官方結論直白指出「models often build a feature but miss its variants」。另一個關鍵 ablation：關掉 subagent 後，Sonnet 的分數從 69.1 跌到 54.2。15 分的落差說明在長時程任務裡，多 agent 分工已經不是加分項而是基礎設施。

### 方法論面

這個 benchmark 對 contamination 的防禦是結構性的：它只給黑盒行為（可以操作一個正在執行的原版 app），不給源碼，所以模型無法靠「背過 GitHub」拿分——37 個 app 來自 Gitea、Joplin、Zotero、Audacity、MuseScore、lazygit 這類真實軟體。但要留意兩個限制：一，官方榜是作者自測結果，尚未見第三方獨立複現，分數暫時以「未驗證」看待；二，各模型搭的是不同 agent 軟體（Sonnet 配 Claude Code、Astra 配 Codex），量測的是「模型＋scaffold」配對而不是純模型能力，這在解讀排名時要記在心上。論文已上 arXiv（2612.33947），benchmark 本身開源，獨立複現的成本門檻不高，後續幾週值得追蹤是否有人重跑。

### 產業面

我認為這份榜單最大的訊息是「第一名很低」而不是「誰是第一名」。長期看 SWE-bench 這類榜單，79% 上下會讓人產生「agent 快能獨立交付軟體了」的錯覺；ProgramBench Pro 把任務換成 8 小時的完整應用重建，最好的 agent 也只做到 69%，而且要 580 美元。對照組很刺眼：GPT-6.1 Sol (max) 以 38 美元拿到 64.6——只差 4.5 分，成本是 15 倍。對 Agent 開發者來說，這意味著在「長時程、從零開始」的場景裡，模型選擇之外，成本效益和 subagent 架構設計才是分數的主要變數；對 watchlist 裡的 agent 平台廠商，這個新榜單提供了一個比 SWE-bench 更貼近「自主開發」定位的量化座標，值得納入追蹤。

## 今日收穫

之前追 benchmark 總盯著誰登頂，ProgramBench Pro 讓我意識到第一名分數本身才是訊號：69.1 不是 Anthropic 的勝利，而是整個行業在「完整軟體自主開發」上的天花板刻度。同一天官方 JSON 裡 SWE-bench Verified 紋風不動，也提醒我：榜單不動不等於領域沒進展——新 benchmark 的出現，往往比舊榜單挪動幾分更能標記邊界。

## 參考資料

- [ProgramBench Pro 官方榜單頁（lab.einsia.ai）](https://lab.einsia.ai/programbench-pro)
- [Einsia AI 開源公告（PR Newswire，2026-12-23）](https://www.prnewswire.com/news-releases/einsia-ai-open-sources-programbench-pro-to-evaluate-coding-agents-ability-to-build-real-world-software-from-scratch-302974304.html)
- [ProgramBench Pro 論文（arXiv 2612.33947）](https://arxiv.org/abs/2612.33947)
- [The Decoder：AI agents cloning open-source software without source code](https://the-decoder.com/researchers-test-ai-agents-on-cloning-popular-open-source-software-without-source-code/)
- [mlq.ai：AI agents rebuild apps like Zotero and Audacity from behavior alone](https://mlq.ai/news/ai-agents-rebuild-apps-like-zotero-and-audacity-from-behavior-alone-top-score-69)
- [letsdatascience：ProgramBench Pro tests whether AI agents can rebuild 37 apps](https://letsdatascience.com/news/programbench-pro-tests-whether-ai-agents-can-rebuild-37-apps-0f930a3c)
- [cryptobriefing：Claude Sonnet 5.5 tops ProgramBench Pro](https://cryptobriefing.com/claude-sonnet-5-5-tops-programbench-pro)
- [BenchLeader AI coding benchmark 總覽（ProgramBench Pro 收錄）](https://www.benchleader.com/benchmarks/coding)
- [SWE-bench 官方 leaderboards.json（本日無變動對照）](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json)
- [BenchLeader LMArena Agent Index（本日無變動對照）](https://www.benchleader.com/benchmarks/lmarena_agent_index)
- [BenchLeader LMArena Coding（本日無變動對照）](https://www.benchleader.com/benchmarks/lmarena_text_coding)
