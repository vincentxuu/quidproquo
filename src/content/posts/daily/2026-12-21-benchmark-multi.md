---
title: "Benchmark 異動｜GPT-6.3 Astra 登頂 CursorBench 4.1，Perplexity CLI 並列 AA Coding Agent Index 第一"
date: 2026-12-21
category: daily
type: digest
tags: [ai-agent, benchmark, daily, cursorbench, perplexity-cli, gpt-6-3-astra]
lang: zh-TW
description: "CursorBench 4.1 官方榜由 OpenAI GPT-6.3 Astra（Max）以 67.7% 登頂，超越 Gemini 4 Neon 2.3 個百分點；同週 Perplexity CLI 憑 Gemini 4 Carbon 加 Claude Opus 5.5 評論者架構拿下 AA Coding Agent Index 60.2 分（AA 取整為 60），與 Copilot Fusion 並列第一但每任務成本貴約 2.6 倍。"
tldr: "兩大常態追蹤榜單同時易主：GPT-6.3 Astra（Max）以 67.7% 拿下 CursorBench 4.1 第一，每任務 $11.36；Perplexity CLI 以 Gemini 4 Carbon 搭配 Claude Opus 5.5 評論者拿下 AA Coding Agent Index 60.2 分（AA 取整 60），與 GitHub Copilot Fusion 並列第一，但每任務 $10.92，是 Copilot Fusion（$4.13）的 2.6 倍。"
series:
  name: "AI Benchmark Watch"
  order: 16
---

> :globe: [English version](/posts/daily/2026-12-21-benchmark-multi-en)

## 異動摘要

本週兩個常態追蹤的 coding agent 排行榜同時出現第一名變動。在 CursorBench 4.1 官方榜（`cursor.com/cursorbench`）上，OpenAI 的 GPT-6.3 Astra（Max）以 67.7% 登頂，領先原冠軍 Gemini 4 Neon（Extra High，65.4%）2.3 個百分點，把 Claude Fable 5.2（Max，61.3%）擠出單一模型前五。同時，Artificial Analysis（AA）於 2026-12-17 收錄 Perplexity 新發布的 Perplexity CLI：它以 Gemini 4 Carbon（high）撰寫程式碼、Claude Opus 5.5（max）擔任評論者，在 AA Coding Agent Index v2.1 拿下 60.2 分（AA 官方取整報告為 60），與原冠軍 GitHub Copilot Fusion（60.1 分，AA 取整為 60）並列第一，但每任務成本高達 $10.92，約為 Copilot Fusion（$4.13）的 2.6 倍。SWE-bench Verified、Arena Agent Index 與 Code Arena WebDev 的前幾名順序皆無達到觸發門檻的新變動。

## 排名變化

### CursorBench 4.1 — 2026-12-21

以下依每個獨特模型的最高效力層級整理（對齊本系列快照口徑；Cursor 官方頁面列出完整 95 組模型與效力層級組合）：

| 排名 | 模型（最高效力層級） | 分數 | 每任務成本 | 平均 Token／步數 | 前次快照 | 變化 |
|---|---|---|---|---|---|---|
| 1 | GPT-6.3 Astra（Max） | 67.7% | $11.36 | 57,249／86 | 未上榜 | NEW，登頂 |
| 2 | Gemini 4 Neon（Extra High） | 65.4% | $10.67 | 136,273／73 | 65.4%（第 1） | ↓1 |
| 3 | GPT-6.2 Astra（Max） | 65.2% | $8.12 | 44,536／80 | 65.2%（第 2） | ↓1 |
| 4 | Gemini 4 Carbon（High） | 61.5% | $8.52 | 114,518／97 | 61.5%（第 3） | ↓1 |
| 5 | Gemini 4 Hydrogen（Extra High） | 61.4% | $8.09 | 205,981／113 | 61.4%（第 4） | ↓1 |

跌出前五：Claude Fable 5.2（Max）維持 61.3%（每任務 $48.11、541,003 tokens、295 步），在獨特模型中退居第 6（官方原始表格第 11 列）。

來源：[Cursor 官方 CursorBench 4.1 頁面](https://cursor.com/cursorbench) · [BenchLM 鏡像](https://benchlm.ai/benchmarks/cursorbench) · [BenchLeader 鏡像（結果日期 2026-12-11）](https://www.benchleader.com/benchmarks/cursorbench) · 快照日期：2026-12-21

```diagram
title: CursorBench 4.1 前五名：GPT-6.3 Astra 拉開分數與成本效率差距
desc: 以每任務平均成本為橫軸、CursorBench 4.1 分數為縱軸，GPT-6.3 Astra 五個效力層級連成上升曲線，Max 以 67.7% 與 $11.36 居首；Claude Fable 5.2 Max（61.3%，$48.11）因成本過高落在圖右界之外。
caption: 資料來源：cursor.com/cursorbench（2026-12-21）。縱軸從 40% 起算（非 0%）；橫軸 x = 80 + 美元 × 38，縱軸 y = 312 − (分數 − 40) × 8.4。Claude Fable 5.2 Max（61.3%，$48.11）超出圖右界未繪出。
---
<svg viewBox="0 0 640 376">
  <line class="dg-grid" x1="80" y1="228" x2="574" y2="228"/>
  <line class="dg-grid" x1="80" y1="144" x2="574" y2="144"/>
  <line class="dg-grid" x1="80" y1="60" x2="574" y2="60"/>
  <path class="dg-axis" d="M80 60V312H574"/>
  <text class="dg-small" x="70" y="312" text-anchor="end" dominant-baseline="central">40%</text>
  <text class="dg-small" x="70" y="228" text-anchor="end" dominant-baseline="central">50%</text>
  <text class="dg-small" x="70" y="144" text-anchor="end" dominant-baseline="central">60%</text>
  <text class="dg-small" x="70" y="60" text-anchor="end" dominant-baseline="central">70%</text>
  <text class="dg-small" x="80" y="328" text-anchor="middle" dominant-baseline="central">$0</text>
  <text class="dg-small" x="194" y="328" text-anchor="middle" dominant-baseline="central">$3</text>
  <text class="dg-small" x="308" y="328" text-anchor="middle" dominant-baseline="central">$6</text>
  <text class="dg-small" x="422" y="328" text-anchor="middle" dominant-baseline="central">$9</text>
  <text class="dg-small" x="536" y="328" text-anchor="middle" dominant-baseline="central">$12</text>
  <text class="dg-sub" x="80" y="34" dominant-baseline="central">分數（%）</text>
  <text class="dg-sub" x="574" y="352" text-anchor="end" dominant-baseline="central">每任務平均成本（美元）</text>

  <polyline class="dg-plot-line dg-plot-line--thin dg-c-accent" points="107,274 151,173 242,126 327,107 512,79"/>

  <circle class="dg-point dg-point--hollow dg-c-accent" cx="107" cy="274" r="4"/>
  <circle class="dg-point dg-point--hollow dg-c-accent" cx="151" cy="173" r="4"/>
  <circle class="dg-point dg-point--hollow dg-c-accent" cx="242" cy="126" r="4"/>
  <circle class="dg-point dg-point--hollow dg-c-accent" cx="327" cy="107" r="4"/>
  <circle class="dg-point dg-c-accent" cx="512" cy="79" r="6"/>

  <circle class="dg-point dg-c-muted" cx="486" cy="99" r="5"/>
  <circle class="dg-point dg-c-muted" cx="389" cy="100" r="5"/>
  <circle class="dg-point dg-c-muted" cx="404" cy="131" r="5"/>
  <circle class="dg-point dg-c-muted" cx="387" cy="132" r="5"/>

  <text class="dg-label dg-text--accent" x="512" y="54" text-anchor="middle" dominant-baseline="central">GPT-6.3 Astra Max 67.7%</text>
  <text class="dg-small" x="116" y="274" dominant-baseline="central">Low 44.5%</text>
  <text class="dg-small" x="160" y="173" dominant-baseline="central">Med 56.5%</text>
  <text class="dg-small" x="234" y="114" text-anchor="end" dominant-baseline="central">High 62.1%</text>
  <text class="dg-small" x="318" y="92" text-anchor="end" dominant-baseline="central">xHigh 64.4%</text>

  <text class="dg-small" x="378" y="102" text-anchor="end" dominant-baseline="central">6.2 Astra</text>
  <text class="dg-small" x="496" y="102" dominant-baseline="central">Neon xH</text>
  <text class="dg-small" x="396" y="152" text-anchor="middle" dominant-baseline="central">Carbon / Hydrogen</text>
</svg>
```

### Artificial Analysis Coding Agent Index v2.1 — 2026-12-17 收錄

| 排名 | Agent + 模型設定 | 指數分數 | 前次快照 | 變化 |
|---|---|---|---|---|
| 1 | Perplexity CLI · Gemini 4 Carbon（high）+ Claude Opus 5.5 評論者（max） | 60.2（AA 取整 60） | 未上榜 | NEW，並列第一 |
| 2 | GitHub Copilot · Copilot Fusion（max） | 60.1（AA 取整 60） | 60.1（第 1） | ↓1（取整後並列） |
| 3 | Antigravity CLI · Gemini 4 Neon（xhigh） | 58.6 | 58.6（第 2） | ↓1 |
| 4 | Claude Code · Claude Fable 5.2（xhigh） | 58.5 | 58.5（第 3） | ↓1 |
| 5 | Devin Fusion CLI · Claude Opus 5.5（max）+ GPT-6 Luna（high） | 58.4 | 58.4（第 4） | ↓1 |

來源：[Artificial Analysis 官方報導（2026-12-17）](https://artificialanalysis.ai/articles/perplexity-cli-ties-github-copilot-fusion-to-lead-the-coding-agent-index) · [Artificial Analysis Coding Agents 總榜](https://artificialanalysis.ai/agents/coding-agents?routers=true) · [i10x 拆解報導](https://i10x.ai/news/perplexity-for-engineering-coding-agent-index-cost-per-task-plans) · [Sulat 實測與分數表](https://news.sulat.com/2026/12/18/perplexity-for-engineering/) · 快照日期：2026-12-21

```diagram
title: 同樣 60 分，Perplexity CLI 每任務貴了 2.6 倍
desc: Artificial Analysis Coding Agent Index 四組有公開每任務成本的配置：GitHub Copilot Fusion Max 以 $4.13 拿下 60 分，Perplexity CLI 同樣 60 分卻需 $10.92，其中 Claude Opus 5.5 評論者佔 $2.79。
caption: 資料來源：Artificial Analysis（2026-12-17）。換算：橫軸 x = 224 + 美元 × 24，從 $0 起算。左欄括號為 AA 官方取整後指數分。
---
<svg viewBox="0 0 640 328">
  <text class="dg-small" x="224" y="28" dominant-baseline="central">每任務平均成本（美元），左欄括號為 AA 指數分</text>
  <line class="dg-grid" x1="344" y1="48" x2="344" y2="256"/>
  <line class="dg-grid" x1="464" y1="48" x2="464" y2="256"/>
  <line class="dg-axis" x1="224" y1="48" x2="224" y2="256"/>
  <line class="dg-axis" x1="224" y1="256" x2="560" y2="256"/>
  <text class="dg-small" x="224" y="274" text-anchor="middle" dominant-baseline="central">$0</text>
  <text class="dg-small" x="344" y="274" text-anchor="middle" dominant-baseline="central">$5</text>
  <text class="dg-small" x="464" y="274" text-anchor="middle" dominant-baseline="central">$10</text>

  <text class="dg-sub" x="212" y="72" text-anchor="end" dominant-baseline="central">Copilot Fusion (60)</text>
  <rect class="dg-bar dg-bar--soft dg-c-muted" x="224" y="60" width="99" height="24"/>
  <text class="dg-sub" x="332" y="72" dominant-baseline="central">$4.13</text>

  <text class="dg-label dg-text--accent" x="212" y="120" text-anchor="end" dominant-baseline="central">Perplexity CLI (60)</text>
  <rect class="dg-bar dg-c-s1" x="224" y="108" width="195" height="24"/>
  <rect class="dg-bar dg-c-accent" x="419" y="108" width="67" height="24"/>
  <text class="dg-label dg-text--accent" x="494" y="120" dominant-baseline="central">$10.92</text>
  <text class="dg-small dg-text--accent" x="452" y="148" text-anchor="middle" dominant-baseline="central">評論者 $2.79</text>

  <text class="dg-sub" x="212" y="180" text-anchor="end" dominant-baseline="central">Antigravity · Carbon (55)</text>
  <rect class="dg-bar dg-bar--soft dg-c-muted" x="224" y="168" width="234" height="24"/>
  <text class="dg-sub" x="466" y="180" dominant-baseline="central">$9.75</text>

  <text class="dg-sub" x="212" y="228" text-anchor="end" dominant-baseline="central">Claude Code · Opus 5.5 (58)</text>
  <rect class="dg-bar dg-bar--soft dg-c-muted" x="224" y="216" width="303" height="24"/>
  <text class="dg-sub" x="535" y="228" dominant-baseline="central">$12.61</text>

  <line class="dg-rule" x1="20" y1="288" x2="620" y2="288"/>
  <text class="dg-tag" x="20" y="310" dominant-baseline="central">圖例</text>
  <rect class="dg-swatch dg-c-s1" x="72" y="303" width="14" height="14" rx="2"/>
  <text class="dg-small" x="94" y="310" dominant-baseline="central">主寫手成本（$8.13）</text>
  <rect class="dg-swatch dg-c-accent" x="240" y="303" width="14" height="14" rx="2"/>
  <text class="dg-small" x="262" y="310" dominant-baseline="central">Opus 5.5 評論者（$2.79）</text>
  <rect class="dg-bar dg-bar--soft dg-c-muted" x="444" y="303" width="14" height="14" rx="2"/>
  <text class="dg-small" x="466" y="310" dominant-baseline="central">其他對照組</text>
</svg>
```

其他常態監控榜單（未達觸發門檻）：

- **SWE-bench Verified**：直接解析官方 [`leaderboards.json`](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json)，前五名維持 79.2%／79.2%／78.8%／77.4%／76.8%（三方並列），無異動。
- **Arena Agent Index**（12-18 board，經 [BenchLeader](https://www.benchleader.com/benchmarks/lmarena_agent_index) 核對）：前五名順序不變，分別為 Claude Fable 5.2（max）1,448.4、GPT-6.3 Astra（max）1,395.8、Claude Opus 5.5（max）1,377.6、Gemini 4 Neon（xhigh）1,342.1、Gemini 4 Carbon（high）1,314.3。
- **Code Arena WebDev**（12-18 board，經 [BenchLeader](https://www.benchleader.com/benchmarks/lmarena_webdev) 核對）：GPT-6.3 Astra（max）以 1,942 續居第一（本週 -8.9，已在 series order 14 報導），其後為 Claude Opus 5.5（max）1,819、Claude Fable 5.2（xhigh）1,818。

## 分析：這次洗牌代表什麼

### 技術面

兩個榜首的贏法剛好代表當下 coding agent 進步的兩條主線。

**第一條是單一模型的「Token 效率與指令遵循」躍進。** CursorBench 4.1 測的是真實 Cursor session 中的多檔案模糊任務。GPT-6.3 Astra Max 拿 67.7% 不只比 Gemini 4 Neon Extra High 多 2.3 個百分點，token 用量還少了超過一半（57,249 vs 136,273），跟 Claude Fable 5.2 Max（61.3%，541,003 tokens、295 步、$48.11）相比更是少用約 9.5 倍 token、便宜約 4.2 倍。依 OpenAI 的[官方發布公告](https://openai.com/index/introducing-gpt-6-3-astra/)，`gpt-6.3-astra` API 單價與 GPT-6.2 Astra 完全相同（每百萬 token 輸入 $8／快取輸入 $0.40／輸出 $40），因此多出來的 2.5 個百分點（67.7% vs 65.2%）完全來自推理品質與工具步驟改善，而非加價買算力。此外，Astra 在 Medium（56.5%，$1.86）到 Max（67.7%，$11.36）的五階梯度平滑，開發者能照任務難度直接換檔。

**第二條是異質模型的「編寫加審查（Writer + Critic）」編排。** Perplexity CLI 並沒有訓練新模型，而是讓 Gemini 4 Carbon（high）負責寫程式、Claude Opus 5.5（max）當評論者審查。依 AA 公布的細項，這個組合拿下 FrontierCode-AA 2.0 46%（比單獨跑 Carbon 的 38% 高出 8 個百分點，僅次於 Claude Code 裡的 Fable 5.2 的 49%）、Terminal-Bench 4.1 68%（+3 pp）與 SWE-Atlas-QnA-AA 67%（+3 pp）。換言之，評論者幾乎扛起了全部的增幅——多花 12% 成本（$9.75 → $10.92，其中評論者佔 $2.79）就換到總分 +5 分，還贏過任一單模型在各自原生 harness 的成績（Claude Code + Opus 5.5 為 58、Antigravity + Carbon 為 55）。

### 方法論面

:warning: 兩邊的排名都需要把口徑拆開看，不能直接拿標題數字當結論。

1. **AA Coding Agent Index 的「第一名」有兩種算法。** Perplexity 在[官方部落格](https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering)寫 60.2 分領先 Copilot Fusion 0.1 分；但出題與評測的 Artificial Analysis 在正式公告中取整數，明言兩者並列 60 分。0.1 分在 322 題、每題跑 3 次的指數裡遠在統計誤差內，說「並列第一」比說「奪冠」更準確。另外，Perplexity 同時宣稱自己在 Terminal-Bench 4.1 比 Codex 便宜 21%、比 Claude Code 便宜 28%，這組數字比較的是「單一模型放在自家 harness」與原廠工具的對照，跟拿到 60.2 分的雙模型評論者組態不是同一件事，容易被混為一談。
2. **Perplexity CLI 仍受限於雲端架構與遷移缺口。** 根據 [Sulat 實測](https://news.sulat.com/2026/12/18/perplexity-for-engineering/)，agent 迴圈固定跑在 Perplexity 雲端，只有指令與檔案編輯可以切到本機或遠端主機；在純雲端模式下，`AGENTS.md`、`CLAUDE.md` 與 repo skills 不會載入，也不支援本機 stdio MCP、hooks 與子 agent 定義。從 Claude Code 匯入 skill 時，`allowed-tools` 權限限制不會被轉換，團隊移轉時必須重驗安全邊界。
3. **鏡像站收錄差異仍需回官網核對。** 本次查核發現 [BenchLeader](https://www.benchleader.com/benchmarks/cursorbench)（共 58 組設定）未列出 GPT-6.2 Astra，導致前五出現不同名單；而 Cursor 官方頁面（95 組設定）與 [BenchLM](https://benchlm.ai/benchmarks/cursorbench) 皆有收錄 GPT-6.2 Astra Max 65.2%（第 3）。撰寫本報告時已以官方頁面為準。

### 產業面

這兩起異動放在一起看，coding agent 市場的競爭軸線已經非常清楚：**「頂尖分數」正在商品化，「每任務成本與執行環境」才是真正的分水嶺。**

- 在 AA 榜上，同樣拿到 60 分，**Copilot Fusion（$4.13）比 Perplexity CLI（$10.92）便宜 2.6 倍**。Copilot Fusion 用動態路由在多輪對話間決定叫哪個模型；Perplexity CLI 用固定雙模型寫審流程，並把跨機續跑與雲端 Teammates 當賣點。兩者都在削弱單一模型商的 harness 鎖定，但付費模式與單位經濟完全不同。
- 在 CursorBench 4.1 上，OpenAI 用相同的 API 單價推出 GPT-6.3 Astra，同時把 ChatGPT Plus／Pro／Business 的使用額度拉高到 GPT-6.2 Astra 的 3 倍、API 服務速度提升 25%。對開發者而言，高分端（67.7% / $11.36）壓過 Google Gemini 4 Neon（65.4% / $10.67），中低檔（High 62.1% / $4.27）也直接進到前八列，Anthropic 目前在單一模型成本效率上面臨不小壓力。

## 今日收穫

過去看到雙模型 harness 打敗單模型，容易直覺認為「多叫一個模型審查一定划算」；但把 AA 榜與 CursorBench 攤在一起看，才發現真正的對比不是單模型對雙模型，而是「固定雙模型審查（$10.92）」、「動態路由（$4.13）」與「單模型本身變省 token（GPT-6.3 Astra Max 每任務只用 57K tokens）」這三條成本曲線的競賽。以後評估新榜首，除了問「誰第一」，還該同時問「花了幾倍 token、多加了哪層架構」。

## 參考資料

- [CursorBench 4.1 官方排行榜 — Cursor](https://cursor.com/cursorbench)
- [CursorBench 鏡像 — BenchLM](https://benchlm.ai/benchmarks/cursorbench)
- [CursorBench 鏡像 — BenchLeader](https://www.benchleader.com/benchmarks/cursorbench)
- [Introducing GPT-6.3 Astra — OpenAI 官方公告](https://openai.com/index/introducing-gpt-6-3-astra/)
- [Perplexity CLI ties GitHub Copilot Fusion to lead the Artificial Analysis Coding Agent Index — Artificial Analysis](https://artificialanalysis.ai/articles/perplexity-cli-ties-github-copilot-fusion-to-lead-the-coding-agent-index)
- [AI Coding Agent Benchmarks & Leaderboard — Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents?routers=true)
- [Introducing Perplexity for Engineering — Perplexity 官方部落格](https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering)
- [Perplexity's coding agent ties for the top score at 2.6 times the cost — i10x](https://i10x.ai/news/perplexity-for-engineering-coding-agent-index-cost-per-task-plans)
- [Perplexity launches a coding agent in its Mac app and CLI — Sulat](https://news.sulat.com/2026/12/18/perplexity-for-engineering/)
- [SWE-bench leaderboards data — GitHub](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json)
- [LMArena Agent Index — BenchLeader](https://www.benchleader.com/benchmarks/lmarena_agent_index)
- [LMArena WebDev — BenchLeader](https://www.benchleader.com/benchmarks/lmarena_webdev)
