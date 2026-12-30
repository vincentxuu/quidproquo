---
title: "模型卡｜Tencent Hy4.1 flash"
date: 2026-12-25
category: daily
type: digest
tags: [ai-agent, model-release, daily, tencent, model-family-hunyuan]
lang: zh-TW
description: "騰訊混元開源 Hy4.1 flash——架構與定價不變，靠後訓練把 OSWorld 2.1 電腦操作成功率從 68.1% 推到 74.9%，並加強文件、簡報、前端任務"
tldr: "Hy4.1 flash（tencent/Hy4.1-flash）於 2026-12-24 開源：220B 總參數（含 63.5B Engram）、約 12B 活躍參數、1M context，定價與 Hy4 flash 相同（API 每百萬 token 輸入 0.5 元、輸出 2 元人民幣）；官方說這次靠擴大後訓練，OSWorld 2.1 成功率 74.9%，比 Hy4 flash 高 6.8 個百分點，目前只有 Tencent 自報。"
series:
  name: "AI Model Tracker"
  order: 149
glossary:
  - term: "OSWorld"
    def: "評測 Agent 在真實桌面環境操作電腦（開網頁、填表單、整理檔案）成功率的 benchmark"
---

> :globe: [English version](/posts/daily/2026-12-25-model-tencent-hy4-1-flash-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `tencent/Hy4.1-flash`（另有 `tencent/Hy4.1-flash-INT4` 量化版；vLLM 服務名 `hy4.1-flash`） |
| 廠商 | Tencent（騰訊混元 / Hy 團隊） |
| 參數量 | 220B 總參數（含 63.5B Engram 查表參數）、每 token 活躍約 12B（文字 11.3B + 視覺 0.43B） |
| Context Window | 1,048,576 tokens（1M） |
| Input 定價 | 0.5 元人民幣 / 1M tokens（官方稱與 Hy4 flash 同價；Hy4 flash 英文公告標 $0.070） |
| Output 定價 | 2 元人民幣 / 1M tokens（cache hit 0.02 元 / 1M tokens） |
| 開源 | 是（Tencent Hy License，自訂條款） |
| 發布日 | 2026-12-24（HF 倉庫 2026-12-22 先建立） |
| 官方公告 | [Tencent-Hunyuan/Hy4.1-flash（GitHub）](https://github.com/Tencent-Hunyuan/Hy4.1-flash) |
| HuggingFace | [tencent/Hy4.1-flash](https://huggingface.co/tencent/Hy4.1-flash) |
| 家族 | Tencent Hunyuan Hy 系列（Hy4 flash 的後訓練升級版，前代見 2026-11-19 的 Hy4 flash 模型卡） |

註：Hy4.1 flash 沒有另標 USD 價，這裡只列人民幣報價，不自行換算。

## 能力亮點

- **架構沒變、後訓練變多**：沿用 Hy4 flash 的 hybrid attention（sparse 與 SWA 1:3 交錯）、LatentMoE（512 選 16）、Engram，官方把進步歸因於放大後訓練，而且把 WorkBuddy Harness 放進強化學習迴圈
- **電腦操作**：OSWorld 2.1 任務成功率 74.9%，比 Hy4 flash 的 68.1% 高 6.8 個百分點；官方也承認跨應用協作與專業工作流程仍待加強
- **日常知識工作與前端**：官方稱編輯簡報、處理文件與試算表明顯強於 Hy4 flash，前端（SVG、2D 動畫、Code2Img、視覺設計）部分項目勝過旗艦 Hy4；這些沒有附數字表，只有圖
- **內建 DFly2.1 投機解碼**：5 層、0.85B 參數的草稿模型共用主模型的 KV cache 與 sparse 索引，每個草稿 token 最多只看 2,048 個 key，成本不隨 context 增長

## Benchmark 表現

| Benchmark | Hy4.1 flash | Hy4 flash | 競品 |
|---|---|---|---|
| OSWorld 2.1（成功率，instruct） | 74.9% | 68.1% | — |
| MMLU（5-shot，Base） | 88.7 | Hy4 Base 91.6 | DeepSeek-V4-flash-Base 89.7 |
| MMLU-Pro（5-shot，Base） | 71.1 | Hy4 Base 73.9 | DeepSeek-V4-flash-Base 68.6 |
| SuperGPQA（5-shot，Base） | 57.8 | Hy4 Base 62.7 | DeepSeek-V4-flash-Base 52.5 |

:warning: 全部為 Tencent 自測，尚未看到獨立重現。Base 列比的是預訓練模型，不是 Hy4.1 flash instruct，且官方註明 base 模型因為中期訓練混入大量合成指令資料，few-shot 可能不照格式作答而壓低分數。Base 欄的 Hy4 是旗艦 Hy4 Base，不是 Hy4 flash，README 沒有 Hy4 flash Base 的分數。

## 與前代/競品比較

跟 Hy4 flash 比，這次進步集中在 Agent 實務：OSWorld 2.1 多 6.8 個百分點。公測回饋（自報）顯示速度快約 25%、總 token 用量少 30% 以上，另有媒體引述對 DeepSeek V4.1 Flash（1214 版）平均少約 23% 時間、每任務成本低約 83%。騰訊開發者社群文章自己註明這些比較的基準與任務集不同，不要當成固定增益。

跟自家旗艦 Hy4 比，base 知識類分數普遍落後（MMLU 88.7 對 91.6、SimpleQA 37.5 對 57.2），所以它依然是「日常工作」定位，不是能力上限。SimpleQA 落差最大，代表事實記憶是這條小模型線的弱項。

定價完全沒動：官方說 Hy4.1 flash 與 Hy4 flash 同價、Hy4 旗艦價格不變。換句話說，升級是免費的，WorkBuddy 另外限免到 2027-01-31。授權注意：年營收超過 5,000 萬美元或月活超過 1 億的組織，若要以 API 等形式對外提供服務，需另外取得授權。

## 對 Agent 開發的意義

這張卡的重點是「同價升級」：架構、價格都沒變，只靠後訓練就讓電腦操作成功率明顯提高。後訓練時把實際使用的 harness（WorkBuddy）放進強化學習，是值得注意的做法，模型是針對特定工具介面調過的，換成你自己的工具格式，增益可能打折。

- 如果你在做 computer-use 或表單、網頁自動化 Agent：Hy4.1 flash 值得拿你自己的任務重測，OSWorld 2.1 的 74.9% 是官方數字，不等於你的場景
- 如果你已經在用 Hy4 flash：升級路徑幾乎零成本，但先跑自己的回歸測試，官方只給了成功率，沒給失敗型態分布
- 不適合：需要強事實記憶的任務（SimpleQA 只有 37.5），以及要在 transformers 正式版直接載入的環境，README 說支援尚未合併，要裝指定 PR 版本

## 今日收穫

以為模型換代就一定伴隨架構或價格變動，這次是兩者都不動，只加後訓練，而且連模型名稱都只多一個 .1。判斷新版值不值得換，不能看規格表有沒有變，要看後訓練把哪個任務型態放進了訓練迴圈。

## 參考資料

- [tencent/Hy4.1-flash · Hugging Face（模型卡、架構規格、base benchmark、OSWorld 2.1 數字）](https://huggingface.co/tencent/Hy4.1-flash)
- [Tencent-Hunyuan/Hy4.1-flash · GitHub（官方說明：同價、後訓練升級）](https://github.com/Tencent-Hunyuan/Hy4.1-flash)
- [腾讯 WorkBuddy 首发接入 Hy4.1 flash：限免至 2027 年 1 月 31 日（腾讯云开发者社区，定價、公測回饋、授權條件）](https://cloud.tencent.com/developer/article/2820324)
- [模型卡｜Tencent Hy4 flash（前代模型卡，含 USD 定價）](/posts/daily/2026-11-19-model-tencent-hy4-flash)
