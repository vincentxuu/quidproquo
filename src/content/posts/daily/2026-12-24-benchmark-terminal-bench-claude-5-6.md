---
title: "Benchmark 異動｜Terminal-Bench 4.1：Claude 5.6 雙雙空降前三，AA Coding Agent 並列第一"
date: 2026-12-24
category: daily
type: digest
tags: [ai-agent, benchmark, daily, terminal-bench, claude-5-6]
lang: zh-TW
description: "Claude Opus 5.6 與 Sonnet 5.6 正式進入 Terminal-Bench 4.1 官方驗證榜空降第 2、3 名，Opus 5.6 同時在 AA Coding Agent Index 以 60 分並列第 1，但四套評測來源給出截然不同的排序，揭露預設 fallback 對單一模型評分的干擾。"
tldr: "Claude Opus 5.6（70.3%）與 Sonnet 5.6（69.4%）空降 Terminal-Bench 4.1 官方榜第 2、3 名，Opus 5.6 並以 60 分在 AA Coding Agent Index 並列第 1；但 Anthropic 自測與 AA 評測均啟用預設 fallback，Vals AI 則將 GPT-6.3 Astra 排第 1，選型不能只看單一榜單分數。"
series:
  name: "AI Benchmark Watch"
  order: 17
---

> :globe: [English version](/posts/daily/2026-12-24-benchmark-terminal-bench-claude-5-6-en)

## 異動摘要

Anthropic 12 月 21 日發佈的 Claude Opus 5.6 與 Sonnet 5.6 正式進入多個獨立驗證榜單，引發前三名洗牌。在 [Terminal-Bench 4.1 官方驗證榜](https://www.benchleader.com/benchmarks/terminal_bench)（tbench.ai，76 組設定）上，Opus 5.6（max）以 **70.3%** 空降第 2、Sonnet 5.6（max）以 **69.4%** 空降第 3，將 GPT-6.3 Astra（68.2%）擠至第 4；在 [AA Coding Agent Index](https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6) 上，Claude Code 搭 Opus 5.6（max）拿到 **60 分**，與 GitHub Copilot Fusion、Perplexity CLI 形成三方並列第 1，擠出原第 3 名 Antigravity CLI + Gemini 4 Neon（58.6）。同時，[LiveBench 2.0 Coding](https://www.benchleader.com/benchmarks/livebench2_coding) 也由 Opus 5.6（88.5%）與 Sonnet 5.6（88.1%）包辦第 2、3 名；Sonnet 5.6 則在 [Arena Agent Index](https://www.benchleader.com/benchmarks/lmarena_agent_index) 首登第 4（1,346.2）。

## 排名變化

### Terminal-Bench 4.1 官方驗證榜（tbench.ai） — 2026-12-24

昨日快照中 Opus 5.6 僅有廠商自報 73.0% 尚未入榜，本日兩款 Claude 5.6 均已進入官方驗證榜（資料截至 2026-12-23，最新結果日期 2026-12-21）。

| 排名 | 模型／Agent | Harness | 分數 | 評測總成本 | 前次排名 | 變化 |
|---|---|---|---|---|---|---|
| 1 | GitHub Copilot Fusion (max) | GitHub Copilot | 71.2% | $1,987.33 | 1 | — |
| 2 | Claude Opus 5.6 (max) | Claude Code | 70.3% | $3,719.35 | 未上榜 | NEW |
| 3 | Claude Sonnet 5.6 (max) | Claude Code | 69.4% | $1,671.00 | 未上榜 | NEW |
| 4 | GPT-6.3 Astra (max) | Codex | 68.2% | $1,653.02 | 2 | ↓2 |
| 5 | Claude Opus 5.5 (max) | Claude Code | 65.8% | $4,718.65 | 3 | ↓2 |
| 5 | Claude Fable 5.2 (max) | Claude Code | 65.8% | $16,492.76 | — | 並列 |

來源：[tbench.ai](https://www.tbench.ai/)（經 [BenchLeader 鏡像](https://www.benchleader.com/benchmarks/terminal_bench) 交叉查核） · 快照日期：2026-12-24

### AA Coding Agent Index — 2026-12-24

根據 [Artificial Analysis 2026-12-21 官方文章](https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6) 與 [@ArtificialAnlys](https://x.com/ArtificialAnlys/status/2135099275944014044) 公告，Claude Code 搭 Opus 5.6（max）取得 60 分（較 Opus 5.5 max 的 58 分提升 2 分），依公開整數分與前兩名並列第 1（官方文章未公佈 Opus 5.6 小數點後一位）。

| 排名 | 模型／Agent | 分數 | 單任務成本 | 前次分數（排名） | 變化 |
|---|---|---|---|---|---|
| 1 | GitHub Copilot - Copilot Fusion (max) | 60 | — | 60 (1) | — |
| 1 | Perplexity CLI（Gemini 4 Carbon high + Opus 5.5 max critic） | 60 | — | 60 (1) | — |
| 1 | Claude Code + Claude Opus 5.6 (max) | 60 | $10.92 | 未上榜 | NEW |
| 4 | Antigravity CLI + Gemini 4 Neon (xhigh) | 58.6 | — | 58.6 (3) | ↓1 |

同場 [geotoolbox.ai](https://geotoolbox.ai/blog/claude-code-vs-codex) 引述的實測對照顯示，Claude Code + Opus 5.6（max）平均每題耗時約 1.1 小時、成本 $10.92；Codex + GPT-6.3 Astra（max）得分 **55 分**，平均耗時 23 分鐘、成本 $6.20；Claude Code + Sonnet 5.6（max）得分 **57 分**（較 Sonnet 5.5 max +1 分）。

來源：[Artificial Analysis](https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6) · [OpenRouter 模型頁](https://openrouter.ai/anthropic/claude-opus-5.6) · 快照日期：2026-12-24

### LiveBench 2.0 Coding — 2026-12-24

在 [LiveBench 2.0 Coding](https://www.benchleader.com/benchmarks/livebench2_coding)（36 組設定，真實 monorepo merged-PR 修 bug 任務）上，Claude 5.6 雙雙空降前三，與第 1 名 GPT-6.3 Astra 只差 0.1 與 0.5 個百分點。

| 排名 | 模型／Agent | 分數 | 變化 |
|---|---|---|---|
| 1 | GPT-6.3 Astra (max) | 88.6% | — |
| 2 | Claude Opus 5.6 (max) | 88.5% | NEW |
| 3 | Claude Sonnet 5.6 (max) | 88.1% | NEW |
| 4 | Gemini 4 Carbon (high) | 83.3% | ↓2 |
| 5 | Claude Opus 5.5 (max) | 79.3% | ↓2 |

來源：[LiveBench](https://livebench.ai/)（經 [BenchLeader 鏡像](https://www.benchleader.com/benchmarks/livebench2_coding)） · 快照日期：2026-12-24

### Arena Agent Index 與 Coding Index — 2026-12-24

Arena 於 12 月 22 日更新榜單（[官方 X 公告](https://x.com/arena/status/2135481304460530094)）。前三名維持不變，但 **Claude Sonnet 5.6 (Max)** 以 6.9K 筆真實 session 首登 Agent Index 第 4 名（**1,346.2**），較前代 Sonnet 5.5 Max（第 8 名、1,290.0）暴增 **+56.2 分**，中位數單任務成本從 $4.36 降至 **$2.56（-41%）**、中位數耗時從 21.3 分鐘降至 **8.9 分鐘（-58%）**。

| 排名 | Agent Arena Index（2026-12-22） | 分數 | 前次分數 | 變化 |
|---|---|---|---|---|
| 1 | Claude Fable 5.2 (Max) | 1,448.5 | 1,448.1 | — |
| 2 | GPT-6.3 Astra (Max) | 1,394.4 | 1,395.1 | — |
| 3 | Claude Opus 5.5 (Max) | 1,387.7 | 1,387.9 | — |
| 4 | Claude Sonnet 5.6 (Max) | 1,346.2 | 未上榜 | NEW |
| 5 | Gemini 4 Neon (xHigh) | 1,336.8 | 1,337.0 | ↓1 |

**Coding Index**（1,932,740 sessions）同步小幅重錨，前四名為 Claude Fable 5.2 Max（**1,485**，前次 1,461）、GPT-6.3 Astra Max（**1,427**，前次 1,439）、Claude Opus 5.5 Max（**1,422**，前次 1,389）、Claude Sonnet 5.6 Max（**1,391**，NEW，單任務 $5.15，較前代 +50 分）。**Claude Opus 5.6 目前尚未在 Arena Agent／Coding／WebDev 取得評分**。部分搜尋摘要因只顯示 Pareto 前緣列，曾將 Sonnet 5.6 誤列為第 3 名；經 [Arena 模型專頁](https://arena.ai/leaderboard/agent/code/models/claude-sonnet-5.6-max-nu6n) 與 [pulsepoll.pro](https://pulsepoll.pro/best/ai-coding-tool) 雙重核對，確認 #3 仍為 Opus 5.5 Max（1,422）。

來源：[Arena Agent Index（BenchLeader）](https://www.benchleader.com/benchmarks/lmarena_agent_index) · [CryptoBriefing](https://cryptobriefing.com/claude-sonnet-5-6-agent-arena-index) · [pulsepoll.pro](https://pulsepoll.pro/best/ai-coding-tool) · 快照日期：2026-12-24

### 其餘追蹤榜單（無前三異動）

- **SWE-bench Verified**：直連官方 [leaderboards.json](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json)（180 筆），最新紀錄仍停在 2026-02-26，前五名 79.2% / 79.2% / 78.8% / 77.4% / 76.8%（三方並列）不變。
- **CursorBench 4.1**：官方 [cursor.com/cursorbench](https://cursor.com/cursorbench) 與 [benchlm.ai](https://benchlm.ai/benchmarks/cursorbench) 前五名（依不重複模型）維持 67.7% / 65.4% / 65.2% / 63.9% / 61.5%（昨日已報導 Opus 5.6 Max 首登 63.9%）。
- **Code Arena WebDev**：[BenchLeader 鏡像](https://www.benchleader.com/benchmarks/lmarena_webdev)（12-21 board）維持 GPT-6.3 Astra 1,940 / Opus 5.5 1,820 / Fable 5.2 1,817 / GPT-6.2 Astra 1,780 / Kimi K3.2 Flash 1,776。
- **AA Intelligence Index v5.1**：昨日已報導 Opus 5.6 (max) 64.8 登頂（[BenchLeader](https://www.benchleader.com/benchmarks/aa_intelligence_index_v5)），今日無新變化。
- **MorphLLM Leaderboard**：已停用（`null`）。

## 分析：這次洗牌代表什麼

### 技術面

Claude 5.6 這波跳升的關鍵不在於「單價變便宜」——API 牌價與前代完全相同（Opus $4/$20、Sonnet $2/$10 每百萬 tokens），而在於 **token 效率與思考深度配置**。在 `tbench.ai` 官方榜上，Opus 5.6（max）以 $3,719.35 跑出 70.3%，硬生生比上一代 Opus 5.5（$4,718.65、65.8%）省下 21% 總成本又高出 4.5 個百分點，更不到 Fable 5.2（$16,492.76、65.8%）的四分之一。Sonnet 5.6 的進步幅度更具顛覆性：在 LiveBench 2.0 Coding 上僅落後 Opus 5.6 0.4 個百分點（88.1% vs 88.5%），在 Terminal-Bench 4.1 僅落後 0.9 個百分點（69.4% vs 70.3%），總成本卻不到 Opus 5.6 的一半（$1,671.00 vs $3,719.35）。

不過，AA 的 [Intelligence Index v5.1](https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6) 與 [OneInfer 實測分析](https://oneinfer.ai/blogs/claude-opus-5-6-vs-gpt-6-3-astra-gemini-4) 也提醒：**不要預設把 effort 開到 max**。Opus 5.6 在 `max` 設定下比 `xhigh` 多拿約 3 分，單任務成本卻從 $3.35 暴漲到 $11.56（3.5 倍）；在 [FrontierCode 2.0 (AA)](https://www.benchleader.com/benchmarks/aa_frontiercode_20) 上，`low`（54.4%）甚至反超 `max`（50.9%），主因是過度推理容易在真實 repo 修改任務上產生冗長改動或踩到邊界問題。

### 方法論面：同一個 Terminal-Bench 4.1，四套來源四個答案

這是今天最值得記錄的評測警訊。同樣名為 **Terminal-Bench 4.1**，四套主流來源給出的分數與冠軍完全不同：

| 來源 | 評測性質 | Claude Opus 5.6 (max) | Claude Sonnet 5.6 (max) | GPT-6.3 Astra (max) | Fallback 狀態 |
|---|---|---|---|---|---|
| [Anthropic System Card](https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf) | 廠商自測 | 73.0% | 67.9% | 67.3% | **15.2% 請求轉導**（Opus） |
| [Artificial Analysis](https://www.benchleader.com/benchmarks/aa_terminalbench_41) | 獨立評測 | 73.2%（#1） | 62.6% | 66.2%（xhigh 66.7%） | **Default Fallback** |
| [tbench.ai](https://www.benchleader.com/benchmarks/terminal_bench) | 官方驗證榜 | 70.3%（#2） | 69.4%（#3） | 68.2%（#4） | 依提交 harness |
| [Vals AI](https://www.techtimes.com/articles/332844/20261222/claude-opus-56-posts-730-coding-score-older-claude-models-answered-152-test-requests.htm) | 獨立評測 | 67.17% | 62.63% | **71.72%（#1）** | 未揭露 |

根據 Anthropic [System Card](https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf) 與 [Tech Times](https://www.techtimes.com/articles/332844/20261222/claude-opus-56-posts-730-coding-score-older-claude-models-answered-152-test-requests.htm) 揭露，Anthropic 自測 73.0% 背後，有 **15.2% 的請求**（佔 660 次 trial 的 **13.5%**）因觸發安全分類器（LLM 預訓練研究、生物、密碼學、資安），被自動 **fallback 轉導給 Opus 5.5 或 Opus 5** 回答；Sonnet 5.6 也有 4.8% 請求（6.2% trial）落入 fallback，另有 10 次 trial（1.5%）遭攔截計為失敗。換句話說，**Anthropic 與 AA 公開的「Opus 5.6 分數」，測到的其實是「Opus 5.6＋舊模型自動補位」的混合系統，而不是單一模型。**

```diagram
title: 安全分類器與 fallback 差異：評測結果不等於 API 預設行為
desc: 同一個 Opus 5.6 請求碰到安全分類器時，Anthropic 網頁版與 AA 評測會自動轉導舊模型回答，而未 opt-in 的 API 預設會直接拒絕。
caption: 依據 Anthropic 2026-12-21 System Card 與 Tech Times 報導繪製；TB 4.1 中 Opus 5.6 有 15.2% 請求觸發轉導。
step: 請求送進模型前先經過安全分類器檢查
step: 未觸發攔截時由 Opus 5.6 直接回答
step: 觸發攔截後視呼叫路徑決定是否啟用 fallback
step: 網頁版與 AA 評測自動轉導舊模型，API 預設直接拒絕
---
<svg viewBox="0 0 640 432">
  <path class="dg-line" d="M240 34V52" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line dg-line--accent" d="M372 112H428" marker-end="url(#arrow-accent)" data-step="2"/>
  <path class="dg-line" d="M240 168V212" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M368 272H428" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line dg-line--warn" d="M240 328V356" marker-end="url(#arrow-warn)" data-step="4"/>

  <circle class="dg-dot" cx="240" cy="28" r="6" data-step="1"/>

  <g data-step="1">
    <path class="dg-box" d="M240 56L372 112L240 168L108 112Z"/>
    <text class="dg-label" x="240" y="102" text-anchor="middle" dominant-baseline="central">安全分類器攔截？</text>
    <text class="dg-sub" x="240" y="124" text-anchor="middle" dominant-baseline="central">預訓練・生物・密碼・資安</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--accent" x="432" y="84" width="184" height="56" rx="6"/>
    <text class="dg-label" x="524" y="102" text-anchor="middle" dominant-baseline="central">Opus 5.6 回答</text>
    <text class="dg-sub" x="524" y="124" text-anchor="middle" dominant-baseline="central">單一模型推論</text>
  </g>

  <g data-step="3">
    <path class="dg-box" d="M240 216L368 272L240 328L112 272Z"/>
    <text class="dg-label" x="240" y="262" text-anchor="middle" dominant-baseline="central">啟用 fallback？</text>
    <text class="dg-sub" x="240" y="284" text-anchor="middle" dominant-baseline="central">App 與 AA 預設開啟</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="432" y="244" width="184" height="56" rx="6"/>
    <text class="dg-label" x="524" y="262" text-anchor="middle" dominant-baseline="central">轉導舊模型</text>
    <text class="dg-sub" x="524" y="284" text-anchor="middle" dominant-baseline="central">Opus 5.5／5（15.2%）</text>
  </g>

  <g data-step="4">
    <rect class="dg-box dg-box--warn" x="148" y="360" width="184" height="56" rx="6"/>
    <text class="dg-label" x="240" y="378" text-anchor="middle" dominant-baseline="central">API 直接拒絕</text>
    <text class="dg-sub" x="240" y="400" text-anchor="middle" dominant-baseline="central">預設未 opt-in</text>
  </g>

  <text class="dg-edge" x="400" y="98" text-anchor="middle" dominant-baseline="central" data-step="2">否</text>
  <text class="dg-edge" x="252" y="190" text-anchor="start" dominant-baseline="central" data-step="3">是</text>
  <text class="dg-edge" x="398" y="258" text-anchor="middle" dominant-baseline="central" data-step="4">是</text>
  <text class="dg-edge dg-text--warn" x="252" y="342" text-anchor="start" dominant-baseline="central" data-step="4">否</text>
</svg>
```

此外，**Anthropic 自測與 AA 數字均標註含 fallback**，但 `Vals AI` 並未揭露設定，且不同評測的 harness 差距（Opus 在 AA 73.2% vs Vals 67.17%，落差 6.0 個百分點）已經大於 Opus 5.6 與 GPT-6.3 Astra 在任一單一榜單上的分差（2.1 至 4.5 個百分點）。

### 產業面

對 Agent 開發團隊來說，這次洗牌釋出兩個務實訊號。第一，**「主力跑 Sonnet 5.6、高難度任務再切 Opus 5.6 high/xhigh」的階層化路由**已具備極高經濟誘因：Sonnet 5.6 在真實 Arena session 裡把時間壓縮了 58%、成本砍掉 41%，在 LiveBench 2.0 與 Terminal-Bench 4.1 又緊咬旗艦不到 1 個百分點。第二，**模型選型必須同時記錄「實際回應模型 ID」與 `finish_reason: refusal`**。若團隊透過 API 呼叫 Claude 5.6 且涉及資安、密碼學或研究型工程工作，未開啟 fallback 會直接碰到拒答，開啟則會讓舊模型悄悄接手——兩種狀況都跟公開排行榜上的分數前提不同。

從競爭格局看，Anthropic 暫時憑 Opus 5.6 在複合指標與終端 agent 任務取得領先，但 GitHub Copilot Fusion（多模型路由 harness）依然穩守 Terminal-Bench 4.1 單獨第 1 與 AA Coding Agent Index 並列第 1，證明 **harness 與模型路由器本身的護城河正在超越單一模型世代差距**。接下來值得關注的是 Opus 5.6 正式登上 Arena Agent／Coding／WebDev 榜單後的真實使用者盲測結果。

## 今日收穫

過去看到「模型 X 在基準測試拿到 73%」，直覺會當成「單一模型的能力分數」。這次 Claude 5.6 的四套榜單分歧和 15.2% fallback 揭露讓我重新理解：在 2026 年底，**排行榜分數測的其實是「模型 × harness × 安全轉導政策」三者的打包產品**。只看榜單第一名而不檢查 fallback 開關與 effort 檔位，很可能在 API 上線第一天就遇到跟預期完全不同的行為與帳單。

## 參考資料

- [Terminal-Bench leaderboard（BenchLeader 鏡像，資料截至 2026-12-23）](https://www.benchleader.com/benchmarks/terminal_bench)
- [Terminal-Bench 4.1 (AA) leaderboard（BenchLeader）](https://www.benchleader.com/benchmarks/aa_terminalbench_41)
- [FrontierCode 2.0 (AA) leaderboard（BenchLeader）](https://www.benchleader.com/benchmarks/aa_frontiercode_20)
- [LiveBench 2.0 Coding leaderboard（BenchLeader）](https://www.benchleader.com/benchmarks/livebench2_coding)
- [LMArena Agent Index leaderboard（BenchLeader，12-22 board）](https://www.benchleader.com/benchmarks/lmarena_agent_index)
- [LMArena WebDev leaderboard（BenchLeader，12-21 board）](https://www.benchleader.com/benchmarks/lmarena_webdev)
- [AA Intelligence Index v5.1 leaderboard（BenchLeader）](https://www.benchleader.com/benchmarks/aa_intelligence_index_v5)
- [Artificial Analysis：Claude Opus 5.6 and Sonnet 5.6（2026-12-21）](https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6)
- [Anthropic：Introducing Claude Opus 5.6 and Claude Sonnet 5.6（2026-12-21）](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Anthropic：Claude Opus 5.6 and Sonnet 5.6 System Card（PDF）](https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf)
- [Tech Times：Claude Opus 5.6 Posts 73.0% Coding Score; Older Claude Models Answered 15.2% of Test Requests（2026-12-22）](https://www.techtimes.com/articles/332844/20261222/claude-opus-56-posts-730-coding-score-older-claude-models-answered-152-test-requests.htm)
- [OneInfer：Claude Opus 5.6 vs GPT-6.3 Astra vs Gemini 4（2026-12-22）](https://oneinfer.ai/blogs/claude-opus-5-6-vs-gpt-6-3-astra-gemini-4)
- [CryptoBriefing：Claude Sonnet 5.6 ranks fourth on Arena’s Agent Arena Index（2026-12-22）](https://cryptobriefing.com/claude-sonnet-5-6-agent-arena-index)
- [geotoolbox.ai：Codex vs Claude Code（2026-12-23）](https://geotoolbox.ai/blog/claude-code-vs-codex)
- [pulsepoll.pro：Arena Coding Index 查核（2026-12-23）](https://pulsepoll.pro/best/ai-coding-tool)
- [Arena 官方 X 公告（Agent Arena Index，Sonnet 5.6）](https://x.com/arena/status/2135481304460530094)
- [SWE-bench Verified 官方資料集 leaderboards.json](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json)
- [CursorBench 4.1 官方榜單](https://cursor.com/cursorbench)
