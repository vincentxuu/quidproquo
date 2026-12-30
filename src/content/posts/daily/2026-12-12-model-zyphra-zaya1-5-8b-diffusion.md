---
title: "模型卡｜ZAYA1.5-8B-Diffusion"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, model-release, daily, zyphra, model-family-zaya]
lang: zh-TW
description: "Zyphra 開源 ZAYA1.5-8B-Diffusion——8.8B 總參數、1.3B 啟用的自我推測式擴散 LLM，SWE-bench Verified 61.1%，單請求解碼最高快 2.1 倍且輸出分布不變"
tldr: "ZAYA1.5-8B-Diffusion：8.8B 總參數／1.3B 啟用的 MoE，131,072 tokens context，Apache 2.0 開源；SWE-bench Verified 61.1%、16 項評測平均 49.5%（與 32B 的 Nemotron 3.5 Lightning 持平）；單張 B200 單請求約 1,200 tokens/s、最高比自身自回歸模式快 2.1 倍，128 並發降到 1.4 倍；需 vLLM zaya 映像才有加速，Transformers 只能自回歸解碼。分數為 Zyphra 自測。"
series:
  name: "AI Model Tracker"
  order: 129
glossary:
  - term: "ZAYA"
    def: "Zyphra 的開源 MoE 語言模型家族，ZAYA1.5 在 ZAYA1-8B 的基礎上加入擴散草稿頭與 agent 導向後訓練"
  - term: "Self-speculative decoding"
    def: "同一組權重既負責起草多個 token 又負責驗證，不需要額外的草稿模型，輸出分布與一般自回歸解碼相同"
---

> :globe: [English version](/posts/daily/2026-12-12-model-zyphra-zaya1-5-8b-diffusion-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `Zyphra/ZAYA1.5-8B-Diffusion` |
| 廠商 | Zyphra |
| 參數量 | 8.8B 總參數、1.3B 啟用（含 embedding；不含為 0.75B）；擴散草稿頭另計 0.67B，checkpoint 共 9.5B |
| Context Window | 131,072 tokens |
| Input 定價 (USD/1M tokens) | 無官方 API 定價（自架） |
| Output 定價 (USD/1M tokens) | 無官方 API 定價（自架） |
| 開源 | 是（Apache 2.0） |
| 發布日 | 2026-12-10 |
| 官方公告 | [Zyphra Blog](https://www.zyphra.com/our-work/zaya1.5-8b-diffusion) |
| HuggingFace | [Zyphra/ZAYA1.5-8B-Diffusion](https://huggingface.co/Zyphra/ZAYA1.5-8B-Diffusion) |
| 家族 | ZAYA（基礎 checkpoint 為 ZAYA1-8B） |

## 能力亮點

- SWE-bench Verified 61.1%（Hermes harness），高於 32B 的 Nemotron 3.5 Lightning 的 54.9% 與 4.2B 的 Qwen3.5-4B 的 51.1%，16 項評測平均 49.5%，與 Nemotron 3.5 Lightning 持平，但總參數不到其三分之一
- 自我推測式擴散解碼：每次 forward 驗證 7 個草稿 token 並同時起草下 7 個，平均每次提交 3.2 個 token；不需要另一個草稿模型，且在任何 temperature 下輸出分布與自回歸相同
- 單張 NVIDIA B200 單請求約 1,215 tokens/s，128 並發超過 25,000 tokens/s；比同一組權重用自回歸解碼快 2.1 倍（單請求）到 1.4 倍（128 並發）
- Apache 2.0，訓練資料宣稱全為開源資料、自家過濾增強資料與自產合成資料，沒有使用資料供應商的任務

## Benchmark 表現

| Benchmark | ZAYA1.5-8B-Diffusion | 同級小模型 | 較大競品最強 |
|---|---|---|---|
| SWE-bench Verified | 61.1% | Qwen3.5-4B　51.1% | Laguna XS 2.1（33B）60.2% |
| Terminal-Bench 2.1 | 27.7% | Ling-3.0-Tiny　27.7% | Laguna XS 2.1　29.0% |
| HMMT Feb 2026 | 77.5% | Qwen3.5-4B　65.7% | Nemotron 3.5 Lightning　75.3% |
| LiveCodeBench v6（100 題子集） | 77.3% | Ling-3.0-Tiny　60.8% | Nemotron 3.5 Lightning　78.2% |
| AA-LCR（長 context 推理） | 57.7% | Qwen3.5-4B　64.0% | Nemotron 3.5 Lightning　59.8% |

:warning: 全部是 Zyphra 在自己的 harness 下對各模型同條件重跑的結果，ZAYA 開啟 thinking；尚無獨立複現，技術報告也還沒釋出。表中最後一列是它最弱的項目，連更小的 Qwen3.5-4B 都超過它。

## 與前代/競品比較

和基礎的 ZAYA1-8B 相比，架構與預訓練 checkpoint 不變，改的是後面的訓練：先用 TiDAR 的做法持續預訓練（下一個 token 預測加上整塊遮罩的 cross-entropy），再做 agent 導向的 midtraining，最後在自回歸模式下做強化學習，涵蓋數小時的 SWE 與終端任務、企業 agent 工作與 STEM 推理。卡片沒有給出 ZAYA1-8B 的同款 benchmark，因此無法量化進步幅度。

跟競品比，它贏在「小」：1.3B 啟用參數就追平啟用 2.5B 到 3.6B 的 24B 到 33B 模型的平均分數（49.5 對 Nemotron 3.5 Lightning 的 49.5，高於 LFM2.5-24B-A2B 的 40.9）。輸在長 context 推理，以及部分測驗（如 SWE-bench Pro v2：58.3% 對 Laguna XS 2.1 的 77.4%）仍有明顯差距。沒有 API 定價，成本取決於你自己的 GPU。

## 對 Agent 開發的意義

這張卡真正的看點是解碼速度，不是分數。Agent session 裡常有大量重複的識別字、參數和工具輸出，Zyphra 說這類文字每次 forward 能提交約 5 到 7 個 token，新文字只有約 2.6 個，所以越像 agent 工作流，加速越明顯。

- 如果你在做自架的 coding agent 且延遲敏感：單請求 2.1 倍的加速可以直接降低每輪等待時間，值得在自己的 trace 上量一次實際 token 提交率
- 如果你的服務是高並發：加速會降到 1.4 倍（128 並發），收益有限，先算 GPU 成本再決定
- 如果你只用 Hugging Face Transformers：它能載入模型但會跳過草稿頭、只做自回歸，沒有任何加速；要用 vLLM 的 `zaya` 映像與 `--speculative-config`，目前官方支援 NVIDIA Blackwell、H200、DGX Spark 與 AMD MI355X
- 不適合：需要多模態（只有文字）或長文件推理（AA-LCR 偏弱）的場景。多輪工具呼叫還要把每則 assistant 訊息的 `reasoning_content` 原樣送回

## 今日收穫

我以前把擴散語言模型當成取代自回歸的另一條路線；ZAYA1.5 把它當成自回歸模型的加速器：同一組權重起草、同一次 forward 驗證，輸出分布不變。加速發生在解碼層，所以要不要採用，取決於你的推論堆疊，而不是模型品質。

## 參考資料

- [Zyphra：ZAYA1.5-8B-Diffusion（官方公告）](https://www.zyphra.com/our-work/zaya1.5-8b-diffusion)
- [Hugging Face：Zyphra/ZAYA1.5-8B-Diffusion（模型卡、評測表、吞吐量、限制）](https://huggingface.co/Zyphra/ZAYA1.5-8B-Diffusion)
- [MarkTechPost：Zyphra Releases ZAYA1.5-8B-Diffusion](https://www.marktechpost.com/2026/12/11/zyphra-zaya1-5-8b-diffusion-release/)
- [MLQ.ai：Zyphra releases ZAYA1.5-8B-Diffusion with 61.1% on SWE-bench（發布日 12 月 10 日）](https://mlq.ai/news/zyphra-releases-zaya15-8b-diffusion-with-611-swe-bench-and-21x-speed/)
