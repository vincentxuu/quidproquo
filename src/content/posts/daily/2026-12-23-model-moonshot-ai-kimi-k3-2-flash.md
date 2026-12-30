---
title: "模型卡｜Kimi K3.2 Flash"
date: 2026-12-23
category: daily
type: digest
tags: [ai-agent, model-release, daily, moonshot-ai, model-family-kimi]
lang: zh-TW
description: "Moonshot AI 發布首個 Flash 級模型 Kimi K3.2 Flash——1M context、input $0.30／output $1.20，主打子 agent 平行執行，API 與權重尚未開放"
tldr: "Kimi K3.2 Flash：2026-12-22 發布，1M context、原生圖片與影片輸入、input $0.30／output $1.20（USD/1M tokens）、快取 input $0.006；Terminal-Bench 4.1 為 60.6，比 Opus 5.5 低 5.8 分；官方建議由 K3.1 Pro 規劃、多個 Flash 並行執行，API 與權重還要等幾週"
series:
  name: "AI Model Tracker"
  order: 146
glossary:
  - term: "Kimi"
    def: "Moonshot AI 推出的對話與 agent 模型家族，K3.2 Flash 是其第一個速度與成本導向的 Flash 級模型"
---

> :globe: [English version](/posts/daily/2026-12-23-model-moonshot-ai-kimi-k3-2-flash-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | 尚未公布（API 尚未開放；Kimi Code 內用 `/model` 選 Kimi K3.2 Flash）|
| 廠商 | Moonshot AI |
| 參數量 | 未公開 |
| Context Window | 1M tokens（原生支援圖片與影片輸入）|
| Input 定價 (USD/1M tokens) | $0.30（快取命中 $0.006；5 分鐘快取寫入 $0.30，1 小時快取寫入 $0.60）|
| Output 定價 (USD/1M tokens) | $1.20 |
| 開源 | 預告開源（官方寫「coming weeks」，權重與授權條款都還沒公布）|
| 發布日 | 2026-12-22 |
| 官方公告 | [Kimi Blog：Meet Kimi K3.2 Flash](https://www.kimi.ai/blog/kimi-k3-2-flash) |
| HuggingFace | 尚未上架 |
| 家族 | Kimi K3.x（K3.2 系列首作，也是 Kimi 第一個 Flash 級）|

價格是官方部落格公布的 Kimi API 定價，但 API 本身還沒開放，目前只能在 Kimi.ai、Kimi app、Kimi Work 與 Kimi Code 使用，推送最久 12 小時才會到所有人。

## 能力亮點

- 1M context 加原生圖片與影片輸入，放在 Flash 級價位：input $0.30、output $1.20，快取命中的 input 只要 $0.006，比一般 input 便宜 98%
- 在 Moonshot 公布的 33 列對照表中，K3.2 Flash 贏過 DeepSeek V4.1 Flash 1214 的列數是 29 列（CellCog 整理）；其中 GDP.pdf v1.1 為 49.0，比表中的 Opus 5.5（39.4）高約 10 分
- 官方明確把它定位成 K3.1 Pro 的子 agent：Pro 負責規劃與 code review，多個 Flash 並行探索程式碼、改檔案、跑測試
- 針對華為 Ascend 950DT 與 T-Head Zhenwu M890 做過最佳化，Moonshot 稱推論時品質沒有損失

## Benchmark 表現

| Benchmark | K3.2 Flash | DeepSeek V4.1 Flash 1214 | 表中最強 |
|---|---|---|---|
| Terminal-Bench 4.1 | 60.6 | 61.1 | Claude Opus 5.5 66.4 |
| SWE-marathon v1.2 | 48.3 | 46.7 | Claude Opus 5.5 72.5 |
| APEX-Agents | 76.2 | 74.0 | K3.2 Flash 76.2（最高）|
| GDP.pdf v1.1 | 49.0 | 38.8 | K3.2 Flash 49.0（最高）|
| HLE-Diamond | 39.0 | 33.1 | Claude Opus 5.5 67.9 |

:warning: 以上是 Moonshot 官方自測，用最高（Max）推論強度，表內七列標為內部測試，尚無第三方複現；數字轉引自 CellCog 對官方圖表的整理。官方表沒有放 K3.1 Pro，所以看不出從 Pro 降到 Flash 少了什麼。Artificial Analysis 的獨立測試（2026-12-22）給 K3.2 Flash 的 Intelligence Index 是 43，與 K3.1 Pro 持平，比 DeepSeek V4.1 Flash 高 5 分，但每題輸出 token 是 K3.1 Pro 的 3.4 倍。

## 與前代/競品比較

跟 K3.1 Pro 比，最大的差別是價格而不是分數：output 從 $10.00 降到 $1.20，input 從 $2.00 降到 $0.30。不過 Artificial Analysis 量到 K3.2 Flash 寫得比 Pro 多（每題 277,000 輸出 token，約 3.4 倍），所以實際每題的輸出成本大約是 Pro 的 40%，不是帳面的 12%。Moonshot 自己也承認，更難的任務 K3.1 Pro 仍然比較強。

跟同級對手比，它在辦公室型 agent 任務（APEX-Agents、AutomationBench-AA、GDP.pdf）領先，在長程寫程式和知識題輸得很明顯：SWE-marathon 比 Opus 5.5 低 24.2 分，HLE-Diamond 低 28.9 分。對 DeepSeek V4.1 Flash，價格是同一檔：CellCog 記錄 DeepSeek 尖峰價與它相同，離峰價只有一半，所以選擇理由要看品質，不是價格。

## 對 Agent 開發的意義

最值得看的是官方給的架構：一個強模型當 orchestrator，多個便宜模型當 executor。這讓「子 agent 該用哪個模型」有了廠商背書的配方，而快取 input 每 1M 只要 $0.006，對每一步都重送長歷史的 agent 特別有感。

- 如果你在做大量文件抽取、分類或瀏覽器自動化：API 開放後值得先測，延遲與單價都對這類工作有利
- 如果你在做 coding agent 的子 agent：可以照官方配方讓 K3.1 Pro 規劃、Flash 平行執行，但長程任務仍要留給更強的模型做 review
- 如果你要自己部署：先等權重與授權，K3.1 Pro 的授權就有針對大型企業的條件

官方列的三個已知問題都跟 agent 安全有關：過度解釋、Max 強度下想太久、偶爾會去讀任務範圍外的檔案。第三點要靠 `AGENTS.md` 邊界加沙箱、目錄權限或核准機制，不要只靠提示詞。不適合的場景：需要最高難度推理或長程工程的主力模型。

## 今日收穫

我原本以為 Flash 級模型的賣點是「便宜一個量級」。K3.2 Flash 的價格確實低，但獨立測試顯示它用更多 token 去換分數，帳面折扣縮水到約六成。看小模型的成本，要看「每題花多少」，不是「每 token 多少」。

## 參考資料

- [Kimi Blog：Meet Kimi K3.2 Flash（官方公告，2026-12-22）](https://www.kimi.ai/blog/kimi-k3-2-flash)
- [CellCog：Kimi K3.2 Flash 價格、Benchmark 與限制（整理官方表與 Artificial Analysis 結果）](https://cellcog.ai/blog/kimi-k3-2-flash/)
- [TechNode：Moonshot AI launches Kimi K3.2 Flash（晶片支援、上線範圍）](https://technode.com/2026/12/22/moonshot-ai-launches-kimi-k3-2-flash-with-support-for-huawei-and-alibaba-chips/)
- [Artificial Analysis：K3.2 Flash 獨立測試（X 貼文）](https://x.com/ArtificialAnlys/status/2135204301094150176)
- [Kimi API Platform](https://platform.kimi.ai/)
