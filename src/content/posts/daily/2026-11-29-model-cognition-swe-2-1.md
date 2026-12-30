---
title: "模型卡｜SWE-2.1"
date: 2026-11-29
category: daily
type: digest
tags: [ai-agent, model-release, daily, cognition, model-family-cognition-swe]
lang: zh-TW
description: "Cognition 推出 SWE-2.1——以純強化學習訓練自開源模型 Kimi K3，Terminal-Bench 4.1、ExploitBench 大幅超越前代 SWE-2，首度大舉強化網路安全能力並搭配 Cerebras 10 倍推論速度版 Ultrafast"
tldr: "Cognition 的 SWE-2.1：以純強化學習後訓練 Moonshot AI 的開源模型 Kimi K3，Terminal-Bench 4.1 從前代 24.2% 翻倍到 50.0%，網路安全基準 ExploitBench 從 36.1% 跳到 80.0%，搭配 Cerebras 推出速度 10 倍的 SWE-2.1 Ultrafast（600 tokens/秒）。"
series:
  name: "AI Model Tracker"
  order: 116
glossary:
  - term: "SWE"
    def: "Cognition 用純強化學習訓練、驅動其 Devin 自主軟體工程 agent 的模型家族（SWE-1.6 → SWE-2 → SWE-2.1）"
---

> :globe: [English version](/posts/daily/2026-11-29-model-cognition-swe-2-1-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `SWE-2.1`（另有 Ultrafast 版；支援 Low／Medium／High／XHigh／Max 五檔推理強度） |
| 廠商 | Cognition（Devin 開發商） |
| 參數量 | 未公開（以純強化學習訓練自 Moonshot AI 開源模型 Kimi K3；Kimi K3 本身為 2.8T 參數 MoE 架構） |
| Context Window | 未公開（官方 ProgramBench／FrontierCode 測試用 250K context、最多 3 次 compaction，合計可達 1M tokens；基礎模型 Kimi K3 原生支援 1M tokens context） |
| Input 定價 (USD/1M tokens) | $2.00（牌價；2026-11-24–12-08 免費，12-09–2027-01-30 促銷價 $0.50） |
| Output 定價 (USD/1M tokens) | $10.00（牌價；同期促銷價 $2.50；cache read 牌價 $0.20、促銷價 $0.05） |
| 開源 | 否（僅透過 Devin Desktop／CLI／Cloud 與 API 存取，微調後權重未釋出；基礎模型 Kimi K3 依 Kimi K3 License 開放權重） |
| 發布日 | 2026-11-24 |
| 官方公告 | [Introducing SWE-2.1（Cognition Blog）](https://cognition.com/blog/swe-2-1) |
| 家族 | Cognition SWE 系列（SWE-1.6 → SWE-1.7 → SWE-2 → SWE-2 Flash → SWE-2.1） |

## 能力亮點

- FrontierCode 2.0 從前代 SWE-2 的 24.1% 提升到 41.3%，進步 17.2 個百分點
- Terminal-Bench 4.1 從 24.2% 翻倍以上到 50.0%
- 首次針對網路安全大舉強化：ExploitBench 從 36.1% 跳到 80.0%，869 題 ExploitGym 的 pass@1 成功率從 12.1% 提升到 27.3%，flag capture 從 18.1% 提升到 44.8%
- 搭配 Cerebras 推出 SWE-2.1 Ultrafast，推論速度從 60 tokens/秒提升到 600 tokens/秒（10 倍）

## Benchmark 表現

| Benchmark | SWE-2.1 | SWE-2（前代） | 競品最強 |
|---|---|---|---|
| FrontierCode 2.0 | 41.3% | 24.1% | Claude Opus 5.5 47.3% |
| Terminal-Bench 4.1 | 50.0% | 24.2% | Claude Opus 5.5 65.8% |
| ExploitBench | 80.0% | 36.1% | GPT-6.2 Sol 100% |
| ExploitGym（pass@1 成功率） | 27.3% | 12.1% | Claude Opus 5.5 34.5% |

除 GPT-6.2 Sol／Claude Opus 5.5 為各自官方揭露的分數外，其餘均為 Cognition 官方自測（closed 模型採原廠偏好 harness，SWE 系與開源模型採 Devin CLI harness），尚無第三方獨立複現。ExploitBench／ExploitGym 涉及真實漏洞利用情境，Cognition 說明訓練期間另建置了 canary eval 等安全監控機制。

```diagram
title: SWE-2.1 對前代 SWE-2 的四項關鍵指標對照
desc: SWE-2.1 在四項官方自測指標上全面超越前代 SWE-2，進步幅度最大的是網路安全基準 ExploitBench，最小的是 ExploitGym pass@1 成功率。
caption: 數值來自 Cognition 官方部落格 Introducing SWE-2.1（2026-11-24）；x 座標 = 200 + 分數(%) × 4，0% 對應 x=200、100% 對應 x=600。列按 SWE-2.1 相對 SWE-2 的進步幅度（百分點）由大到小排序。
---
<svg viewBox="0 0 680 410">
  <text class="dg-small" x="200" y="36" text-anchor="middle" dominant-baseline="central">0%</text>
  <text class="dg-small" x="400" y="36" text-anchor="middle" dominant-baseline="central">50%</text>
  <text class="dg-small" x="600" y="36" text-anchor="middle" dominant-baseline="central">100%</text>
  <line class="dg-grid" x1="400" y1="50" x2="400" y2="356"/>

  <text class="dg-label" x="160" y="90" text-anchor="end" dominant-baseline="central">ExploitBench</text>
  <line class="dg-axis" x1="344.4" y1="90" x2="520" y2="90"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="344.4" cy="90" r="6"/>
  <circle class="dg-point dg-c-accent" cx="520" cy="90" r="6"/>
  <text class="dg-sub" x="332.4" y="90" text-anchor="end" dominant-baseline="central">36.1%</text>
  <text class="dg-label dg-text--accent" x="532" y="90" text-anchor="start" dominant-baseline="central">80.0%</text>

  <text class="dg-label" x="160" y="170" text-anchor="end" dominant-baseline="central">Terminal-Bench 4.1</text>
  <line class="dg-axis" x1="296.8" y1="170" x2="400" y2="170"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="296.8" cy="170" r="6"/>
  <circle class="dg-point dg-c-accent" cx="400" cy="170" r="6"/>
  <text class="dg-sub" x="284.8" y="170" text-anchor="end" dominant-baseline="central">24.2%</text>
  <text class="dg-label dg-text--accent" x="412" y="170" text-anchor="start" dominant-baseline="central">50.0%</text>

  <text class="dg-label" x="160" y="250" text-anchor="end" dominant-baseline="central">FrontierCode 2.0</text>
  <line class="dg-axis" x1="296.4" y1="250" x2="365.2" y2="250"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="296.4" cy="250" r="6"/>
  <circle class="dg-point dg-c-accent" cx="365.2" cy="250" r="6"/>
  <text class="dg-sub" x="284.4" y="250" text-anchor="end" dominant-baseline="central">24.1%</text>
  <text class="dg-label dg-text--accent" x="377.2" y="250" text-anchor="start" dominant-baseline="central">41.3%</text>

  <text class="dg-label" x="160" y="330" text-anchor="end" dominant-baseline="central">ExploitGym</text>
  <line class="dg-axis" x1="248.4" y1="330" x2="309.2" y2="330"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="248.4" cy="330" r="6"/>
  <circle class="dg-point dg-c-accent" cx="309.2" cy="330" r="6"/>
  <text class="dg-sub" x="236.4" y="330" text-anchor="end" dominant-baseline="central">12.1%</text>
  <text class="dg-label dg-text--accent" x="321.2" y="330" text-anchor="start" dominant-baseline="central">27.3%</text>

  <line class="dg-rule" x1="20" y1="356" x2="660" y2="356"/>
  <text class="dg-tag" x="20" y="382" dominant-baseline="central">圖例</text>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="130" cy="382" r="6"/>
  <text class="dg-small" x="146" y="382" dominant-baseline="central">SWE-2（前代）</text>
  <circle class="dg-point dg-c-accent" cx="330" cy="382" r="6"/>
  <text class="dg-small" x="346" y="382" dominant-baseline="central">SWE-2.1</text>
</svg>
```

## 與前代/競品比較

跟前代 SWE-2 比，最大進步出現在網路安全：ExploitBench 從 36.1% 跳到 80.0%，等於多抓到 44 個百分點的漏洞情境；coding 類基準 Terminal-Bench 4.1 也從 24.2% 翻倍到 50.0%。Cognition 表示這些進步主要來自把訓練任務範圍擴大到科學、效能工程與網路安全，並改善了訓練時控制 rollout 長度的方法，讓模型能穩定訓練更長時間——進步來源不是單純加大參數或資料量，而是訓練流程本身的調整。

跟通用 frontier 模型比，SWE-2.1 在 coding 基準仍落後 Claude Opus 5.5（FrontierCode 2.0 41.3% 對 47.3%、Terminal-Bench 4.1 50.0% 對 65.8%），網路安全的 ExploitBench 更是明顯落後 GPT-6.2 Sol 的 100% 與 Claude Opus 5.5 的 91%。SWE-2.1 的差異化不是分數最高，而是價格與速度：搭配 Cerebras 的 Ultrafast 版本把輸出速度從 60 tokens/秒拉到 600 tokens/秒，10 倍速度對「限時找到並修完一個 bug」這類任務比單純分數更有感。

定價走階梯式推廣：2026-11-24 到 12-08 完全免費，12-09 到 2027-01-30 促銷價 input $0.50／output $2.50（每百萬 token），之後回到牌價 $2.00／$10.00；Ultrafast 版另計 $5.00／$25.00，沒有免費期。對照同期通用模型如 Claude Fable 5.2 的 $8／$40，SWE-2.1 牌價仍便宜數倍，這也解釋了 Cognition 為何敢把一個網路安全能力明顯提升的模型直接免費放出去搶量。

## 對 Agent 開發的意義

SWE-2.1 是直接針對「長時間自主工作」訓練的模型——Cognition 把 ExploitGym 的成功率畫成一條隨時間拉長的曲線，顯示模型工作 6 小時能解開的題目比工作 15 分鐘多得多，而且曲線斜率比前代更陡。這對任何要做「長時間跑、中途不回報」的 Agent 是個訊號：模型本身要能在拉長推理時間時持續產出，不是前面幾步分數好看就打平。

- 如果你在做自主 coding agent（像 Devin 這種）：SWE-2.1 Ultrafast 的 600 tokens/秒在「生產事故限時修復」這類場景比分數更實用，免費期到 12/8 可以先拿來做效能測試
- 如果你在做資安 agent 或滲透測試自動化：ExploitGym 的 pass@1 27.3%、flag capture 44.8%，加上訓練期內建的 canary eval（偵測模型試圖逃離 sandbox）值得參考，Cognition 也公開說明了怎麼把「網路安全能力」和「濫用風險」分開處理（一般版本限制高風險行為，SWE-2.1 Cyber 只開放給 Devin Security 的防禦場景）
- 不適合：需要通用推理最高分的場景（FrontierCode、Terminal-Bench 都還落後 Claude Opus 5.5），以及想要開放權重自行部署的場景——SWE-2.1 微調後的權重沒有釋出，只能透過 Devin 產品或 API 使用

## 今日收穫

Cognition 沒有重新訓練一個新的基礎模型，而是在 Moonshot AI 已經開源的 Kimi K3 上用強化學習疊加長時程任務與網路安全能力——這提醒我「新模型」不一定要從頭訓練，用 RL 在別人開源的基座上疊加特定能力，一樣能做出一個訓練方法本身就值得寫技術文章的「新模型」。更值得注意的是，當這種疊加的能力是雙重用途（網路安全既能攻也能防）時，Cognition 選擇在訓練期就做安全監控（canary eval），而不是等模型做完才補規範——這是把安全工程往訓練流程前移的具體案例。

## 參考資料

- [Introducing SWE-2.1（Cognition 官方 Blog）](https://cognition.com/blog/swe-2-1)
- [AI Models（Devin 官方文件，定價與 reasoning 檔位）](https://docs.devin.ai/desktop/models)
- [moonshotai/Kimi-K3（Hugging Face 模型卡，基礎模型資訊）](https://huggingface.co/moonshotai/Kimi-K3)
- [SWE-2.1 Pricing, Benchmarks and Ultrafast in Devin](https://mcsaguru.com/cognition-swe-2-1-devin-desktop-cli-pricing)
- [Same coding model, 10x the token speed. How did Cognition and Cerebras do it?（The New Stack）](https://thenewstack.io/cognition-swe21-coding-model/)
