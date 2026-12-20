---
title: "Benchmark 異動｜CursorBench 4.1：GPT-6.3 Astra Max 以 67.7% 登頂，推翻 Gemini 4 Neon 衛冕"
date: 2026-12-20
category: daily
type: digest
tags: [ai-agent, benchmark, daily, openai, cursorbench]
lang: zh-TW
description: "Cursor 官方 CursorBench 4.1 排行榜出現第 1 名易主：GPT-6.3 Astra Max 以 67.7% 登頂，擠下原本冠軍 Gemini 4 Neon Extra High（65.4%），同時每任務 token 數只有 Neon 的 42%。"
tldr: "Cursor 官方 CursorBench 4.1 榜單更新為 95 列，OpenAI 的 GPT-6.3 Astra Max 以 67.7% 取代 Gemini 4 Neon Extra High（65.4%）成為第 1 名，平均每任務成本 $11.36、耗用 57,249 tokens，token 數不到 Neon 的一半。Agent Arena Index 前 5 名順序不變，但 12-17 改版工具使用指標，12-18 新加入的 Gemini 4 Helium xHigh 空降第 9 名。"
series:
  name: "AI Benchmark Watch"
  order: 16
---

> :globe: [English version](/posts/daily/2026-12-20-benchmark-cursorbench-gpt-6-3-astra-en)

## 異動摘要

Cursor 官方 [CursorBench 4.1](https://cursor.com/cursorbench) 排行榜出現第 1 名易主：OpenAI 在 12-11 發布的 **GPT-6.3 Astra Max** 以 **67.7%** 登頂，領先原本冠軍 **Gemini 4 Neon Extra High**（65.4%）2.3 個百分點。同一時間，排行榜規模從 11 月底的 53 列擴增到 95 列，連 12-18 剛發布的 Gemini 4 Helium 也已上榜（Extra High 57.4%，第 17 名）。這讓 GPT-6.3 Astra 在十天內集齊了 Code Arena WebDev 登頂、Agent Arena Index 第二、以及真實 IDE 工作負載 CursorBench 4.1 第一。

## 排名變化

### CursorBench 4.1（官方榜，前 5 列）— 2026-12-20

| 排名 | 模型／推理層級 | 分數 | 平均成本／任務 | Tokens／任務 | Steps／任務 | 前次排名（快照） | 變化 |
|---|---|---|---|---|---|---|---|
| 1 | GPT-6.3 Astra Max | 67.7% | $11.36 | 57,249 | 86 | 未上榜 | NEW |
| 2 | Gemini 4 Neon Extra High | 65.4% | $10.67 | 136,273 | 73 | 1（65.4%） | ↓1 |
| 3 | GPT-6.2 Astra Max | 65.2% | $8.12 | 44,536 | 80 | 2（65.2%） | ↓1 |
| 4 | GPT-6.3 Astra Extra High | 64.4% | $6.49 | 22,159 | 60 | 未上榜 | NEW |
| 5 | Gemini 4 Neon High | 63.7% | $6.54 | 88,596 | 56 | 未列於前五 | — |

來源：[CursorBench 4.1 官方榜](https://cursor.com/cursorbench) · 快照日期：2026-12-20（[AI Bench Index](https://aibenchindex.com/leaderboards) 與 [BenchLeader](https://www.benchleader.com/benchmarks/cursorbench) 亦已同步顯示 67.7% 結果，BenchLeader 註明結果日期 2026-12-11）。若以「每個模型僅取最高推理層級」統計，第 3–5 名分別是 GPT-6.2 Astra Max（65.2%）、Gemini 4 Carbon High（61.5%）與 Gemini 4 Hydrogen Extra High（61.4%）；先前排名第 5 的 Claude Fable 5.2 Max（61.3%）則退居第 11 列（單一模型榜第 6 名），每任務平均成本高達 $48.11、541,003 tokens、295 steps。

```diagram
title: GPT-6.3 Astra 推高了 CursorBench 4.1 的成本效益前緣
desc: CursorBench 4.1 十二組代表模型設定的平均每任務成本與分數散點圖。GPT-6.3 Astra Max 以 $11.36 拿下 67.7% 第一名；同系列 Extra High 用 $6.49 拿到 64.4%，比 Gemini 4 Neon High 更便宜且分數更高。
caption: 來源：cursor.com/cursorbench（2026-12-20 擷取）。縱軸起點為 50%（非 0%）；橫軸 $0–$12。Claude Fable 5.2 Max（61.3%、$48.11）超出橫軸右界未繪出。換算式：x = 80 + (成本 / 12) × 520；y = 320 − ((分數 − 50) / 20) × 280。
---
<svg viewBox="0 0 640 420">
  <line class="dg-grid" x1="80" y1="250" x2="600" y2="250"/>
  <line class="dg-grid" x1="80" y1="180" x2="600" y2="180"/>
  <line class="dg-grid" x1="80" y1="110" x2="600" y2="110"/>
  <line class="dg-grid" x1="80" y1="40" x2="600" y2="40"/>
  <path class="dg-axis" d="M80 40V320H600"/>
  <text class="dg-small" x="70" y="320" text-anchor="end" dominant-baseline="central">50%</text>
  <text class="dg-small" x="70" y="250" text-anchor="end" dominant-baseline="central">55%</text>
  <text class="dg-small" x="70" y="180" text-anchor="end" dominant-baseline="central">60%</text>
  <text class="dg-small" x="70" y="110" text-anchor="end" dominant-baseline="central">65%</text>
  <text class="dg-small" x="70" y="40" text-anchor="end" dominant-baseline="central">70%</text>
  <text class="dg-small" x="80" y="336" text-anchor="middle" dominant-baseline="central">$0</text>
  <text class="dg-small" x="210" y="336" text-anchor="middle" dominant-baseline="central">$3</text>
  <text class="dg-small" x="340" y="336" text-anchor="middle" dominant-baseline="central">$6</text>
  <text class="dg-small" x="470" y="336" text-anchor="middle" dominant-baseline="central">$9</text>
  <text class="dg-small" x="600" y="336" text-anchor="middle" dominant-baseline="central">$12</text>
  <text class="dg-sub" x="80" y="20" dominant-baseline="central">CursorBench 4.1 分數（%）</text>
  <text class="dg-sub" x="600" y="358" text-anchor="end" dominant-baseline="central">平均每任務成本（USD）</text>
  <circle class="dg-point dg-c-muted" cx="542.4" cy="104.4" r="5"/>
  <circle class="dg-point dg-c-muted" cx="431.9" cy="107.2" r="5"/>
  <circle class="dg-point dg-c-muted" cx="363.4" cy="128.2" r="5"/>
  <circle class="dg-point dg-c-muted" cx="449.2" cy="159" r="5"/>
  <circle class="dg-point dg-c-muted" cx="430.6" cy="160.4" r="5"/>
  <circle class="dg-point dg-c-muted" cx="594.8" cy="206.6" r="5"/>
  <circle class="dg-point dg-c-muted" cx="167.1" cy="216.4" r="5"/>
  <circle class="dg-point dg-c-muted" cx="152.4" cy="217.8" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-ink" cx="160.6" cy="229" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-ink" cx="265" cy="150.6" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-ink" cx="361.2" cy="118.4" r="5"/>
  <circle class="dg-point dg-c-accent" cx="572.3" cy="72.2" r="6"/>
  <text class="dg-label dg-text--accent" x="558" y="64" text-anchor="end" dominant-baseline="central">GPT-6.3 Astra Max（67.7%）</text>
  <text class="dg-small" x="530" y="104" text-anchor="end" dominant-baseline="central">Neon xHigh</text>
  <text class="dg-small" x="424" y="92" text-anchor="end" dominant-baseline="central">6.2 Astra Max</text>
  <text class="dg-small" x="348" y="114" text-anchor="end" dominant-baseline="central">6.3 Astra xHigh</text>
  <text class="dg-small" x="582" y="218" text-anchor="end" dominant-baseline="central">Opus 5.5 Max</text>
  <text class="dg-small" x="178" y="212" text-anchor="start" dominant-baseline="central">Helium xHigh</text>
  <line class="dg-rule" x1="20" y1="372" x2="620" y2="372"/>
  <text class="dg-tag" x="20" y="396" dominant-baseline="central">圖例</text>
  <circle class="dg-point dg-c-accent" cx="84" cy="396" r="6"/>
  <text class="dg-small" x="98" y="396" dominant-baseline="central">新冠軍（6.3 Astra Max）</text>
  <circle class="dg-point dg-point--hollow dg-c-ink" cx="260" cy="396" r="5"/>
  <text class="dg-small" x="274" y="396" dominant-baseline="central">6.3 Astra 其他層級</text>
  <circle class="dg-point dg-c-muted" cx="412" cy="396" r="5"/>
  <text class="dg-small" x="426" y="396" dominant-baseline="central">其他模型</text>
</svg>
```

### 其他追蹤榜單現況（無新前 3 易主）

- **Agent Arena Index（12-18 版，經 [BenchLeader](https://www.benchleader.com/benchmarks/lmarena_agent_index)）**：前 5 名維持 Claude Fable 5.2 Max（1,448.4）、GPT-6.3 Astra Max（1,395.8）、Claude Opus 5.5 Max（1,377.6）、Gemini 4 Neon xHigh（1,342.1）、Gemini 4 Carbon High（1,314.3）。值得留意兩個附帶更新：[Arena 更新日誌](https://lmarena.ai/company/leaderboard-changelog)在 12-17 把 Tool Use Index 裡的 Bash Reliability 換成六項操作層級訊號並加入每日難度校正；12-18 新增的 **Gemini 4 Helium（xHigh）** 則以 1,284.9 空降第 9 名（勝過同定位的 Gemini 4 Hydrogen xHigh 第 10 名 1,265.1）。
- **SWE-bench Verified**：官方網站下載超過 2MB 上限仍無法直接擷取完整 JSON；[LLMBenchmark 鏡像](https://llmbenchmark.ai/benchmarks/swe-bench-verified)（12-19）仍以 Claude Opus 4.5（79.2%）領先，無新前 3 異動。

## 分析：這次洗牌代表什麼

### 技術面

GPT-6.3 Astra Max 的贏法不是靠「燒更多 token 換分數」。它的 API 單價維持跟 GPT-6.2 Astra 完全一樣（輸入 $8／輸出 $40 每百萬 tokens，見 [OpenAI 官方公告](https://openai.com/index/introducing-gpt-6-3-astra/)），但在 CursorBench 4.1 上只用了 **57,249 tokens／任務**，不到 Gemini 4 Neon Extra High（**136,273 tokens**）的一半，更不到 Claude Fable 5.2 Max（**541,003 tokens**）的九分之一。

把推理層級攤開看更明顯：
- **6.3 Astra Extra High**（64.4%／$6.49／22,159 tokens／60 steps）跟 **6.3 Astra High**（62.1%／$4.27／15,757 tokens／50 steps）都落在性價比前緣上，用不到 Neon Extra High 四分之一的 token 數就拿到相近分數。
- 從 **High → Extra High → Max**，6.3 Astra 的步數從 50 → 60 → 86，分數穩步拉開到 67.7%，但最後這一級多花 75% 成本（$6.49 → $11.36）換 3.3 個百分點。

這也對照了 [LLM Stats 的發布拆解](https://llm-stats.com/blog/research/gpt-6-3-astra-launch)：OpenAI 自報在 Terminal-Bench 4.1 上同樣是「單價不變、每任務 token 下降」。現在 Cursor 的獨立實測證實這個效率提升不只出現在 OpenAI 自己的簡報裡，也重現在跨多檔案、規格模糊的真實 IDE 任務中。

### 方法論面

:warning: 這次結果屬於**獨立第三方評測**（由 Cursor 在自家的生產 harness 上執行並發布），比 OpenAI 發表日的自測數字更具參考價值，但仍有三個解讀邊界：

1. **統計顯著性未揭露**：CursorBench 4.1 官方頁面明確註記「結果受變異影響，小幅分差未必具有統計顯著性」。GPT-6.3 Astra Max 領先 Neon Extra High 2.3 個百分點（以及 Neon 與 6.2 Astra 之間僅 0.2 個百分點）時，官方沒有公開題數或信賴區間。
2. **版本鎖定與封閉題庫**：CursorBench 4.1（11-18 發布）調整了指令遵循題並拉長 agent 時間上限，與 4.0 分數不可直接比較。雖然 [BenchAudit](https://benchaudit.org/md/benchmarks/cursorbench-4-1.md) 給了 9.6/10（Trusted）的抗污染評分，主因是私有題庫來自真實 Cursor session，但「評分靠 agentic grader（Grading 因子 7.3/10）」加上僅限 Cursor harness，意味著它反映的是「在 Cursor 工具鏈裡的表現」，不保證換到 Claude Code 或其他 CLI harness 會等比平移。
3. **跨榜單分歧依舊存在**：GPT-6.3 Astra 在 CursorBench 4.1（67.7%）與 Code Arena WebDev 都是第 1，但在真實多步工具使用紀錄的 Agent Arena Index（12-18）仍以 1,395.8 落後 Claude Fable 5.2 Max（1,448.4）52.6 分。

### 產業面

對 Agent 開發團隊來說，這張榜最實際的訊號是**「單位價格不再等於任務成本」**：Claude Fable 5.2 Max 跟 GPT-6.3 Astra Max 牌價都是 $8/$40，但在 CursorBench 4.1 的單題實付成本相差超過四倍（$48.11 vs $11.36），且 Astra 分數還高出 6.4 個百分點。

中價位層同樣值得留意：Google 同日上榜的新模型 **Gemini 4 Helium Extra High** 以 57.4%／$2.01 切入低價檔位（定價 $1.50/$7.50，據 [Artificial Analysis](https://artificialanalysis.ai/articles/gemini-helium) 在 Intelligence Index v5.1 拿到 55 分，但同時指出其幻覺率從 Hydrogen 的 8% 升到 18%），直接跟 GPT-6.2 Sol Max（57.3%／$1.67）和 GPT-6.3 Astra Medium（56.5%／$1.86）貼身競爭。實務選型上，如果你的任務是模糊、跨多檔的 IDE 編輯，6.3 Astra 的 High／Extra High 層級已經很適合當主力預設；若牽涉長時、高自主度的通用 agent 工作流，Fable 5.2 在 Agent Arena Index 的領先仍值得保留在 A/B 測試名單裡。

## 今日收穫

過去兩週追蹤 GPT-6.3 Astra，我原本以為它最大的亮點只是「跟 6.2 同價、跑分小贏」；但把 CursorBench 4.1 的分數、成本、tokens 與 steps 四欄並排後才看清，真正的分水嶺是 **token 效率**——同樣 $8/$40 的牌價，不同模型在一個真實編輯任務裡能差到 9.5 倍的 token 消耗。看 coding agent 榜單時，只看通過率而不看 tokens／task，幾乎等於漏掉一半的真相。

## 參考資料

- [CursorBench 4.1 官方排行榜 — Cursor](https://cursor.com/cursorbench)
- [How we compare model quality in Cursor — Cursor Blog](https://cursor.com/blog/cursorbench)
- [CursorBench leaderboard — BenchLeader（交叉核對）](https://www.benchleader.com/benchmarks/cursorbench)
- [LLM Leaderboard & AI Model Rankings — AI Bench Index](https://aibenchindex.com/leaderboards)
- [CursorBench 4.1 Contamination Audit — BenchAudit](https://benchaudit.org/md/benchmarks/cursorbench-4-1.md)
- [Introducing GPT-6.3 Astra — OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)
- [GPT-6.3 Astra Launch Analysis — LLM Stats](https://llm-stats.com/blog/research/gpt-6-3-astra-launch)
- [Leaderboard Changelog — Arena.ai](https://lmarena.ai/company/leaderboard-changelog)
- [LMArena Agent Index — BenchLeader](https://www.benchleader.com/benchmarks/lmarena_agent_index)
- [Google's new Gemini Helium — Artificial Analysis](https://artificialanalysis.ai/articles/gemini-helium)
- [SWE-bench Verified Mirror — LLMBenchmark](https://llmbenchmark.ai/benchmarks/swe-bench-verified)
- [前一篇相關報導：Agent Arena Index：GPT-6.3 Astra 空降第二](/posts/daily/2026-12-14-benchmark-agent-arena-gpt-6-3-astra)
