---
title: "模型卡｜MiniMax M4"
date: 2026-12-11
category: daily
type: digest
tags: [ai-agent, model-release, daily, minimax, model-family-minimax]
lang: zh-TW
description: "MiniMax 發佈 M4——2.74T 總參數／66B 啟用的原生多模態 MoE，1M context、$0.80/$3.10 定價，開源權重陣營多數評測第一，但長程軟體工程仍落後 Claude Opus 5.5 近 30 分"
tldr: "MiniMax M4：2.74T 總參數、66B 啟用（MoE）、1M context window、input $0.80／output $0.05 快取／output $3.10 per 1M tokens；官方技術報告 30 項評測中 27 項拿下開源權重最高分，OSWorld v2.1 80.0 逼近 Claude Opus 5.5 的 81.8，但 SWE-Marathon v1.2 只有 44.0（Opus 5.5 為 72.5）；權重尚未釋出、授權未公開，所有分數都是官方自測"
series:
  name: "AI Model Tracker"
  order: 127
glossary:
  - term: "MiniMax"
    def: "上海的大型語言模型公司，以 M 系列（M1→M4）agentic 模型與 Hailuo 影片生成模型聞名"
---

> :globe: [English version](/posts/daily/2026-12-11-model-minimax-minimax-m4-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `MiniMax-M4` |
| 廠商 | MiniMax |
| 參數量 | 2.74T 總參數、66B 啟用（MoE，原生多模態） |
| Context Window | 1,000,000 tokens |
| Input 定價 (USD/1M tokens) | $0.80（快取輸入 $0.05） |
| Output 定價 (USD/1M tokens) | $3.10 |
| 開源 | 官方稱開源權重，但尚未釋出、授權未公開（官方說安全評測完成後「未來幾週內」釋出） |
| 發布日 | 2026-12-03（API 上線；官方部落格與技術報告 2026-12-04 公開） |
| 官方公告 | [MiniMax Blog：MiniMax M4](https://www.minimax.io/blog/m4) |
| HuggingFace | 不適用（權重尚未釋出） |
| 家族 | MiniMax M4（前代為 M3／M3.1 Flash，428B 總參數／約 23B 啟用） |

## 能力亮點

- 規模是前代的約六倍：2.74T 總參數、66B 啟用，對比 M3.1 Flash 的 428B／約 23B；68 層注意力全部換成新的稀疏注意力 MSA2，官方稱每個 token 的 KV cache 需求降為上一版的 1/4，prefill 吞吐 4.48 倍、decode 吞吐 8 倍
- MFlashKV 把絕大部分 KV cache 放到 SSD、只讓熱區塊與索引留在 HBM，官方宣稱在華為昇騰 950DT 上、每位使用者 100 TPS 時，吞吐是 Kimi K3.1 在 NVIDIA GB300 上的 3 倍（Kimi 的基準數據引自 SemiAnalysis，M4 數字為 MiniMax 自測）
- 強化學習投入約等於預訓練 20% 的算力，訓練 28 個領域的專家模型後合併成單一模型；提供 Low 到 Max 五個推理強度，官方數據是從 low 拉到 max，內部 coding 通過率 +18.3 分，輸出 token 約 1.5 倍
- 官方示範 24 小時、4,000 多次工具呼叫從零寫出 12 萬行 Rust 的桌面瀏覽器（Acid3 100/100），並稱 M4 早期版本已參與自身的 RL 資料建構與基礎設施優化，約占後訓練研發算力 15%

## Benchmark 表現

| Benchmark | M4 | 開源競品 | 閉源最強 |
|---|---|---|---|
| SWE-Marathon v1.2（長程軟體工程） | 44.0 | DeepSeek-V4.1-Flash 39.2、Kimi K3.1 Pro 29.2 | Claude Opus 5.5 72.5 |
| FrontierCode-AA 2.0 | 33.0 | DeepSeek-V4.1-Flash 28.2 | Claude Fable 5.2 48.8（Opus 5.5 46.9） |
| OSWorld v2.1（桌面操作） | 80.0 | Kimi K3.1 Pro 79.6 | Claude Opus 5.5 81.8 |
| Frontier Finance | 64.1 | Kimi K3.1 Pro 56.8 | Gemini 4 Neon 66.6（Opus 5.5 為 57.2） |
| Razavi-Bench（類比電路設計） | 94.3 | Kimi K3.1 Pro 84.8 | Claude Opus 5.5 97.7 |

:warning: 以上全是 MiniMax 技術報告的自測數字（部分評測在內部執行），權重還沒釋出，外部無法複現。官方報告 30 項評測中，M4 在 27 項是對照組內的開源權重最高分。本表為第三方 Stack Futures 整理的報告節錄，非完整榜單。

## 與前代/競品比較

跟前代 M3.1 Flash 比，這次不是同一條路線的升級：M3.1 Flash 是 $0.15/$0.60 的便宜快速款，M4 是旗艦，定價約為前者的五倍，模型也大了約六倍。MiniMax 的賣點從「單價壓到最低」轉成「用硬體與模型協同設計，在國產晶片上把大模型跑便宜」。

跟競品比，輸贏切得很乾淨：有明確邊界的任務（桌面操作、金融、類比電路設計）M4 貼著 Claude Opus 5.5 跑，差距多在幾分內，金融甚至超過；但長程軟體工程是大缺口，SWE-Marathon 落後 Opus 5.5 達 28.5 分，連 MiniMax 自己的部落格也承認與海外最好的模型仍有明顯差距。獨立指標方面，第三方彙整指出 M4 在 Artificial Analysis Intelligence Index 為 47，與 Kimi K3.1 Pro 同級。

定價 $0.80/$3.10 在旗艦級別算低，快取輸入只要 $0.05（約為一般輸入價的 1/16），對重複讀長 context 的 agent 很友善。要留意的是這是 API 價格；權重沒釋出前，沒有人能算自架成本。

## 對 Agent 開發的意義

最值得看的不是分數，是「長程任務」與「有界任務」的落差。M4 的桌面操作與金融 agent 分數接近頂級閉源模型，但 SWE-Marathon 這類要連續幾十小時維持計畫的任務差很多。

- 如果你在做電腦操作（computer use）或金融分析 agent：M4 是值得放進對照組的低價選項，OSWorld v2.1 80.0 與 Opus 5.5 的 81.8 只差 1.8 分，但輸出價格明顯更低；先用自己的任務集驗證，官方分數只是起點
- 如果你在做長時間自主寫程式的 coding agent：目前證據顯示它還追不上 Claude 系列，不建議只因為價格換掉主力模型，最多當便宜的子任務模型
- 如果你想自架：先等權重與授權。2.74T 的規模就算只啟用 66B，也需要多張大容量加速器；MFlashKV 的 SSD offload 思路值得追蹤，但官方是搭配自家訓練出的 MSA2 才成立，不是任何模型都能套用
- 官方坦承已刻意削弱公開通用版的部分資安能力，並另外提供給合規研究機構的 Cyber 版；做資安類 agent 的人不要預設拿到的是報告裡描述的完整能力

## 今日收穫

我以前把開源權重大模型的競爭想成「分數追 Claude 的速度」。M4 的重點其實是另一條軸：先決定要在哪種晶片、多少 HBM 下跑得動，再反推模型架構。結果是有界任務追得很近、長程任務還是差一大截，這提醒我評估 agent 模型時要分開看「單步能力」和「長時間維持計畫的能力」，不能用一個綜合分數代表。

## 參考資料

- [MiniMax Blog：MiniMax M4: The Intelligence Frontier Under Compute Constraints（定價、MSA2／MFlashKV、RL、開源計畫）](https://www.minimax.io/blog/m4)
- [GitHub：MiniMax-AI/MiniMax-M4（技術報告與 Release Status）](https://github.com/minimax-ai/minimax-m4)
- [MiniMax-M4 Technical Report（PDF）](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M4/main/docs/MiniMax_M4_Technical_Report.pdf)
- [Stack Futures：MiniMax M4 Arrives at 2.74T Parameters（benchmark 節錄與權重尚未釋出的說明）](https://stackfutures.com/blog/minimax-m4-2-74t-open-weight-66b-active-0-80-3-10-per-million-swe-marathon-44-vs-opus-72-5-dec-2026/)
- [AI First Look：MiniMax M4（Artificial Analysis Intelligence Index 47、Model ID）](https://aifirstlook.com/minimax-m4/)
- [本站：模型卡｜MiniMax M3.1 Flash（前代對照）](/posts/daily/2026-10-20-model-minimax-m3-1-flash)
