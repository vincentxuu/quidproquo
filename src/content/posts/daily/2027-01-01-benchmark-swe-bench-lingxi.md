---
title: "Benchmark 異動｜SWE-bench Verified：Lingxi v2.0 以 81.2% 登頂， agent 首度突破 80%"
date: 2027-01-01
category: daily
tags: [ai-agent, benchmark, daily, swe-bench, lingxi]
lang: zh-TW
description: "華為 Lingxi v2.0 搭 MiniMax-M2.5 以 81.2% Pass@1 登頂 SWE-bench Verified，超越 Sonar 與 live-SWE-agent（79.2%），成為首個突破 80% 的 agent；Tokfinity InfCode 以 79.4% 同步進榜第 2"
tldr: "華為 Lingxi v2.0 搭 MiniMax-M2.5 以 81.2% 登頂 SWE-bench Verified，超越前冠軍 79.2% 並成為首個突破 80% 的 agent；知識重用（trajectory-to-guidance）加上中國模型 backbone 是這次洗牌的兩大關鍵。"
series:
  name: "AI Benchmark Watch"
  order: 20
---

> :globe: [English version](/posts/daily/2027-01-01-benchmark-swe-bench-lingxi-en)

## 異動摘要

SWE-bench Verified 官方排行榜（leaderboards.json，2027-01-01 逐位元比對後重讀）出現長期盤整後的重大洗牌：華為 Lingxi v2.0 搭 MiniMax-M2.5 以 81.2% Pass@1 空降第 1，超越長期並列冠軍 Sonar Foundation Agent 與 live-SWE-agent（皆 79.2%），成為這個 benchmark 上首個突破 80% 的 autonomous agent。Tokfinity 與北航的 InfCode（79.4%，Claude 4.5 Sonnet backbone）同步進榜第 2，Sonar 與 live-SWE-agent 各退一名。

## 排名變化

### SWE-bench Verified — 2027-01-01

| 排名 | 模型/Agent | 分數 | 前次分數 | 變化 |
|---|---|---|---|---|
| 1 | Lingxi v2.0 x Minimax-m2.5（Huawei） | 81.2% | 新上榜 | NEW |
| 2 | InfCode（Tokfinity，Claude 4.5 Sonnet） | 79.4% | 新上榜 | NEW |
| 3 | Sonar Foundation Agent + Claude 4.5 Opus | 79.2% | 79.2% (1) | ↓2 |
| 4 | live-SWE-agent + Claude 4.5 Opus medium | 79.2% | 79.2% (1) | ↓3 |
| 5 | TRAE + Doubao-Seed-Code（ByteDance） | 78.8% | 78.8% (3) | ↓2 |

來源：[SWE-bench 官方 leaderboards.json](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json) · 快照日期：2027-01-01

## 分析：這次洗牌代表什麼

### 技術面

Lingxi v2.0 的關鍵不是換更大的模型，而是換了一種「經驗用法」。v1.5 把歷史 issue-patch 對反推成高階 pattern 注入各 agent；v2.0 改用 trajectory-to-guidance：把完整修復軌跡蒸餾成多層抽象樹——底層保留具體診斷子目標、中層是調查策略、頂層是通用原則，每個節點還附上原修復的踩坑警告，再按修復階段檢索生成階段專屬計畫。從 v1.5 的 74.6% 到 v2.0 的 81.2%，同一個框架帶來 6.6 個百分點的提升，全部來自知識重用機制的重設計。值得對照的是同期的 STAIR 研究（arXiv:2607.29658）：把計畫搬到 mini-SWE-agent v2 上不用改一行程式就能從 75.8% 提到 81.0%，說明這類蒸餾出來的計畫抓住的是可轉移的修復策略，不是特定 scaffold 的 heuristic。InfCode 走的是另一條路：雙 agent 對抗式精煉，Test Patch Generator 和 Code Patch Generator 互相對抗迭代，再用 Selector 在受控容器裡挑最可靠的修法——它 79.4% 的分數證明「把測試本身也當成優化對象」是有效的第三條路線。

```diagram
title: Lingxi v1.5 到 v2.0：經驗從高階 pattern 變成階段化指導
desc: v1.5 把歷史 issue-patch 壓縮成高階 pattern 注入 agent，v2.0 把完整修復軌跡蒸餾成多層抽象樹，按修復階段檢索生成階段專屬計畫。
caption: 依據 Lingxi 官方 GitHub 與提交 PR #432 繪製；v1.5 74.6% → v2.0 81.2%。
---
<svg viewBox="0 0 720 400">
  <text class="dg-heading" x="20" y="28" dominant-baseline="central">v1.5（74.6%）</text>
  <text class="dg-heading" x="420" y="28" dominant-baseline="central">v2.0（81.2%）</text>
  <line class="dg-rule" x1="348" y1="16" x2="348" y2="244"/>

  <path class="dg-line" d="M116 104V128" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M420 152V176" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M420 224V238" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="40" y="56" width="192" height="48" rx="6"/>
  <text class="dg-label" x="116" y="74" text-anchor="middle" dominant-baseline="central">歷史 issue-patch</text>
  <text class="dg-sub" x="116" y="95" text-anchor="middle" dominant-baseline="central">同 repo 修復紀錄</text>

  <rect class="dg-box" x="40" y="128" width="192" height="44" rx="6"/>
  <text class="dg-label" x="116" y="150" text-anchor="middle" dominant-baseline="central">高階 pattern</text>

  <rect class="dg-box" x="40" y="200" width="192" height="44" rx="6"/>
  <text class="dg-label" x="116" y="222" text-anchor="middle" dominant-baseline="central">多個 Decoder agent</text>

  <rect class="dg-box" x="344" y="56" width="192" height="48" rx="6"/>
  <text class="dg-label" x="420" y="74" text-anchor="middle" dominant-baseline="central">修復軌跡（含踩坑）</text>
  <text class="dg-sub" x="420" y="95" text-anchor="middle" dominant-baseline="central">Decoder 三段輸出</text>

  <rect class="dg-box dg-box--accent" x="344" y="176" width="192" height="48" rx="6"/>
  <text class="dg-label" x="420" y="194" text-anchor="middle" dominant-baseline="central">多層抽象樹</text>
  <text class="dg-sub" x="420" y="215" text-anchor="middle" dominant-baseline="central">原則／策略／子目標</text>

  <rect class="dg-box" x="344" y="238" width="192" height="44" rx="6"/>
  <text class="dg-label" x="420" y="262" text-anchor="middle" dominant-baseline="central">階段專屬計畫</text>

  <text class="dg-edge" x="136" y="188" text-anchor="middle" dominant-baseline="central">壓縮失真</text>
  <text class="dg-edge dg-text--accent" x="340" y="200" text-anchor="end" dominant-baseline="central">保留階段細節</text>

  <line class="dg-rule" x1="20" y1="276" x2="700" y2="276"/>
  <text class="dg-tag" x="20" y="300" dominant-baseline="central">變更清單</text>
  <g class="dg-badge"><circle cx="32" cy="328" r="10"/><text x="32" y="328" text-anchor="middle" dominant-baseline="central">−</text></g>
  <text class="dg-sub" x="700" y="328" text-anchor="end"移除 高階 pattern：省略階段細節、檢索不合會誤導</text>
  <g class="dg-badge dg-badge--accent"><circle cx="32" cy="356" r="10"/><text x="32" y="356" text-anchor="middle" dominant-baseline="central">+</text></g>
  <text class="dg-sub" x="700" y="356" text-anchor="end" dominant-baseline="central">新增 多層抽象樹：各層帶踩坑警告，按階段檢索生成計畫</text>
</svg>
```

### 方法論面

有兩點需要謹慎解讀。第一，SWE-bench Verified 的飽和與污染問題已被多方指出：BenchLM 直接以「tests are contaminated and saturated」為由把它移出綜合排名計分，OpenAI 也曾估算 SWE-bench Pro 約 30% 公開任務有問題（同一家人氣榜的通病）；81.2% 之後這個榜的可分辨區間只剩最頂端。第二，本次 audit 條件受限：官方 leaderboard 沒有公開整表快照，81.2% 的逐項分佈（django 83.98%、pytest 89.47%、scikit-learn 93.75%，但 astropy 僅 59.09%）取自提交 PR 的 checklist 摘要；清單自述「不含 web-browsing、pass@1、不使用測試知識」，屬提交方勾選、官方已合併（87b306a，2026-12-31）但未必逐項獨立複現。另外 arXiv:2612.00693 的審計指出 SWE-bench Verified 前二十名中沒有任何一筆能在 30 天內湊出協議一致的四元組比較——也就是說「Lingxi 比 Sonar 強多少」在公開紀錄上其實無法嚴格回答。

### 產業面

這次洗牌有兩個結構性訊號。其一，前五名現在由三個不同策略陣營組成：知識重用（Lingxi）、對抗精煉（InfCode）、純模型能力搭通用 scaffold（Sonar／live-SWE-agent）。當模型本身在 79% 附近擠在一起，agent 框架的差異化價值反而放大——Lingxi 用 MiniMax-M2.5 而非 Claude/GPT backbone 拿下第一，說明 backbone 與 scaffold 的耦合度比想像中鬆。其二，InfCode 的 Claude 4.5 Sonnet backbone 排到 79.4%，意味著「舊模型＋新框架」可以打贏「新模型＋舊框架」；對 agent 開發者來說，與其追逐最新模型，投入 scaffold／經驗管理層的工程可能槓桿更高。對中國廠商陣營而言，這是華為框架搭 MiniMax 模型首次在這個最受引用的 coding benchmark 上登頂，前五名裡 ByteDance TRAE、Huawei Lingxi 已佔兩席。

## 今日收穫

之前以為 agent 榜登頂靠的是換上更新的模型，但 Lingxi v2.0 和 InfCode 前二名都不是靠新模型：一個靠把過往修復軌跡蒸餾成階段化指導，一個靠讓測試和補丁互相對抗。81.2% 這個數字裡，「agent 怎麼用經驗」的權重可能已經超過「model 有多聰明」。

## 參考資料

- [SWE-bench 官方 leaderboards.json（Verified 榜單原始資料）](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json)
- [SWE-bench/experiments PR #432：Lingxi v2.0 x Minimax-m2.5 提交（含逐 repo 分佈與 checklist）](https://github.com/SWE-bench/experiments/pull/432)
- [Lingxi 官方 GitHub（v2.0 81.2% Pass@1、trajectory-to-guidance 機制、SOTA 對照表）](https://github.com/lingxi-agent/Lingxi)
- [InfCode 官方 GitHub（Tokfinity／北航，79.4% Verified SOTA、對抗式雙 agent 架構）](https://github.com/Tokfinity/InfCode)
- [InfCode 論文（arXiv:2511.16004）](https://arxiv.org/html/2511.16004v1)
- [STAIR：Reusing Past Repairs Through Hierarchical Trajectory Abstraction（arXiv:2607.29658）](https://arxiv.org/html/2607.29658v1)
- [Can Coding-Agent Leaderboards Tell Whether a Harness Advantage Is Model-Specific?（arXiv:2612.00693）](https://arxiv.org/html/2612.00693)
- [BenchLM：SWE-bench Verified 頁（飽和與污染說明、供應商自報比例）](https://benchlm.ai/benchmarks/swe-bench-verified)
