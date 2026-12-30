---
title: "模型卡｜Nemotron 3.5 Decision 8B"
date: 2026-12-17
category: daily
type: digest
tags: [ai-agent, model-release, daily, nvidia, model-family-nemotron]
lang: zh-TW
description: "NVIDIA 推出首個開放權重決策模型 Nemotron 3.5 Decision 8B：8.49B 參數、約 18ms 中位延遲，Artificial Analysis Decision Index 66 分，可用自己的資料後訓練"
tldr: "Nemotron 3.5 Decision 8B：2026-12-15 公布，8.49B 參數、128K 輸入上限、OpenMDW-1.1 授權。第三方維護者評測的 Artificial Analysis Decision Index 為 66 分（NVFP4、throughput 模式），HF Decision Index 在 RTX PRO 6000 上中位延遲約 18ms。這是 NVIDIA 官方列出的結果，可後訓練是主要賣點。"
series:
  name: "AI Model Tracker"
  order: 133
glossary:
  - term: "Nemotron"
    def: "NVIDIA 的開放權重模型家族，3.5 世代新增只回傳選項機率的決策模型"
---

> :globe: [English version](/posts/daily/2026-12-17-model-nvidia-nemotron-3-5-decision-8b-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4`（建議）／`nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16`；NIM／API Catalog 名稱為 `nemotron-3.5-decision-8b` |
| 廠商 | NVIDIA |
| 參數量 | 8.49B（Ministral 3 dense Transformer，採雙向注意力） |
| Context Window | 131,072 tokens（單次讀取上限，含狀態、指令、候選選項與模板） |
| Input 定價 (USD/1M tokens) | 無官方 API 定價（開放權重，自行部署；OpenRouter 等第三方託管價格我沒有查到） |
| Output 定價 (USD/1M tokens) | 無官方 API 定價（輸出為 JSON 決策、機率與分數，不產生文字） |
| 開源 | 是（OpenMDW License 1.1） |
| 發布日 | 2026-12-15 |
| 官方公告 | [NVIDIA Technical Blog](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/) |
| HuggingFace | [nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16)、[NVFP4](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4) |
| 家族 | Nemotron 3.5（由 Nemotron-Labs-Diffusion-8B 微調而來） |

## 能力亮點

- **只回傳機率，不寫文字**：輸入「狀態、問題、選項」，模型一次讀完並回傳每個選項的機率或分數，程式不必從一段文字裡解析答案
- **兩種模式可切換**：fast（throughput）模式把狀態讀一次、同時回答多題；accurate 模式讓每題各自連同狀態重讀，長輸入時較準，但模型卡提醒 throughput 模式下準確度可能下降
- **速度**：HF Decision Index 上，單張 RTX PRO 6000 的中位延遲約 18ms／題，NVIDIA 稱是 5–10B 參數級別最低
- **可後訓練**：官方提供 NeMo AutoModel 與 PyTorch 的開放微調配方；Docusign 的條款分類 F1 從 66.5 升到 82.2，WRITER 的潛在客戶評分從 55.0 升到 72.0（皆為合作夥伴自有資料與指標，不能跨任務比較）

## Benchmark 表現

| Benchmark | 分數 | 前代模型 | 競品 |
|---|---|---|---|
| Artificial Analysis Decision Index v2.1 | 66 | 無（NVIDIA 首個決策模型） | Gemini Decision 2 79；Liquid d1.3-ultra 76；Perplexity Decider v1.3 70；TypeSafe Jev 1.14 66（皆為 Google 公告表引用） |
| Decision Index 0.4.1（HF）Full score | 56.53 | 無 | 本次未取得同表競品數字 |
| When2Call（AA 子項） | 95%（準確度） | 無 | Liquid d1.3-ultra 92.9%（Google 公告表） |
| AA-Omniscience-Decision v1.1（AA 子項） | 57 分，準確率 11% | 無 | 本次未取得 |

:warning: 兩個指數是 HF Decision Index 維護者與 Artificial Analysis 對 NVFP4、throughput 模式的評測，模型卡明說不代表 BF16 表現，兩個指數的計分方式也不同。When2Call 與競品的對照來自不同表格，比較時要留意評測條件未必一致。

## 與前代/競品比較

NVIDIA 沒有前代決策模型，所以主要比較對象是 Google 的 Gemini Decision 2（79 分）和 Gemini Decision 1、TypeSafe Jev 1.14（66 分）。單看 Decision Index，Nemotron 3.5 Decision 與 Decision 1、Jev 1.14 同分，低於 Decision 2 的 79，輸在準確度的頂端。

它贏的地方在於部署形態：8B 開放權重、可放在自己的 GPU、可用自己的標註後訓練。NVIDIA 的訴求不是拿下第一名，而是「在 5–10B 級別最快，並可客製」。Thoughtworks 的銀行助理測試中，它抓到 66 筆隱藏 prompt injection 裡的 59 筆，敏感資料 72 筆全抓到，整批檢查每則訊息 0.48 秒，對照 Nemotron 3.5 Lightning 推理版的 14.2 秒（NVIDIA 轉述的合作夥伴測試）。

定價面沒有官方 API 價格，成本是 GPU 與自行維運。這跟 Gemini Decision 2 的 $0.10／$0 託管定價是不同的取捨：託管省維運，自架可控資料與客製。

## 對 Agent 開發的意義

這是第一個你可以自己部署、自己改的主流決策模型。agent 迴圈中的安全檢查、路由與分流都有固定選項，適合交給它。

- 如果你在做 agent 安全閘：用它在工具呼叫前判斷「這個動作是否符合政策」，低信心的轉給大模型或人，Thoughtworks 的測試顯示延遲可以壓在不到一秒
- 如果你在做企業內部分流或審核：累積自己的標註資料，用官方配方做後訓練；Docusign 的 LoRA 實驗顯示小量資料就能明顯提升
- 如果你需要資料不出機房：開放權重可以放在自己的 GPU 上跑
- 不適合：需要最高準確度且能接受託管的場景，Gemini Decision 2 分數較高；也不適合需要生成文字、推理鏈的任務

## 今日收穫

決策模型的差異正在從「誰分數高」轉成「誰能放在哪裡」：Google 走託管、零輸出計費，NVIDIA 走開放權重、可後訓練。同一天出現的兩個模型分數差 13 分，但選擇標準會由資料能不能出門、要不要客製決定，而不只是排行榜。

## 參考資料

- [NVIDIA Technical Blog：Nemotron 3.5 Decision Brings Fast, Accurate Decisions to AI Agents（官方公告）](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/)
- [Hugging Face：NVIDIA-Nemotron-3.5-Decision-8B-BF16 模型卡（參數、授權、Benchmark）](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16)
- [Hugging Face：NVIDIA-Nemotron-3.5-Decision-8B-NVFP4](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4)
- [NVIDIA NeMo AutoModel：Nemotron 3.5 Decision 後訓練配方](https://docs.nvidia.com/nemo/automodel/recipes-e2e-examples/nemotron-3-5-decision)
- [MLQ.ai：Gemini Decision 2 發布報導（競品 Decision Index 數字）](https://mlq.ai/news/google-deepmind-releases-gemini-decision-2-at-120-170ms-latency-scoring-79-on-artificial-analysis-index/)
