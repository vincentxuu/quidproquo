---
title: "模型卡｜NVIDIA Nemotron-Labs Dory 2.0 4B"
date: 2026-12-24
category: daily
type: digest
tags: [ai-agent, model-release, daily, nvidia, model-family-nemotron]
lang: zh-TW
description: "NVIDIA 的 4B 循環（looped）模型 Dory 2.0：同一組權重可在推理時選 1 到 4 次循環，四次循環下 AIME25 達 94.6、SWE-bench Verified 達 65.5，還新增「深度蒸餾」讓一次循環的版本變強"
tldr: "Dory 2.0 4B 於 2026-12-22 發布：4B 參數、256K context、OpenMDW-1.1 授權，開放 BF16、NVFP4、GGUF 權重。同一 checkpoint 可在推理時選 1 到 4 次循環，NVIDIA 自測 AIME25 從 74.8 升到 94.6，SWE-bench Verified 從 47.1 升到 65.5；官方建議預設 2 次循環。沒有官方 API 定價，vLLM 支援仍在 PR 審查中。"
series:
  name: "AI Model Tracker"
  order: 148
glossary:
  - term: "Looped Language Model"
    def: "循環語言模型：重複套用同一組共享層來增加每個 token 的運算量，不增加參數；循環次數可在推理時調整"
  - term: "Depth Distillation"
    def: "深度蒸餾：讓同一個模型用較多循環次數當老師，教自己用較少循環次數時的輸出，縮小不同循環次數之間的準確率差距"
---

> :globe: [English version](/posts/daily/2026-12-24-model-nvidia-nemotron-labs-dory-2-0-4b-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16`（另有 `-NVFP4`、`-GGUF` 版本） |
| 廠商 | NVIDIA（Nemotron Labs） |
| 參數量 | 4B（密集；52 層，分成 14 層輸入區塊、24 層共享循環區塊、14 層輸出區塊） |
| Context Window | 最長 256K tokens（模型卡標示的驗證長度） |
| Input 定價 (USD/1M tokens) | 無官方 API 定價（開放權重，自行部署；第三方託管價格我沒有查到） |
| Output 定價 (USD/1M tokens) | 無官方 API 定價（同上） |
| 開源 | 是（OpenMDW License 1.1） |
| 發布日 | 2026-12-22 |
| 官方公告 | [NVIDIA Nemotron：Dory2.0 4B 部落格](https://research.nvidia.com/labs/nemotron/dory2.0/) |
| HuggingFace | [nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16) |
| 家族 | Nemotron（Nemotron Labs 的 Dory 系列；前代為 Dory 1.0） |

語言只支援英文。每多一次循環，一個 token 多經過 24 層但不增加參數：有效深度是 28 加 24k 層（k 為循環次數），一次循環 52 層、四次循環 124 層。

## 能力亮點

- **推理時可調的運算量**：同一個 checkpoint 每個請求自己選 1 到 4 次循環。AIME25 從 74.8（1 次）升到 94.6（4 次），SWE-bench Verified 從 47.1 升到 65.5
- **循環反而讓輸出變短**：與 1 次循環相比，2、3、4 次循環平均少產生 34%、42%、44% 的輸出 token，數學與 agent 任務約少一半。NVIDIA 估算 2 次循環時，13 個 benchmark 中有 10 個的「每解出一題的成本」比 1 次循環低
- **深度蒸餾**：訓練完 RL 後，讓高循環次數的自己當老師教低循環次數的自己。13 項 benchmark 平均分，1 次循環的版本從 38.5 提升到 43.3，1 次與 4 次的差距從 19.6 分縮到 15.3 分
- **省記憶體與加速**：last-loop KV caching 讓注意力 KV 記憶體維持 1 次循環的大小（預設逐循環快取在 4 次循環時是 2.5 倍），4 次循環下平均約損失 1.4 分；self-speculative decoding 用同一個 checkpoint 以 1 次循環起草、4 次循環驗證，batch size 1 時解碼速度是不用推測解碼的 1.73 倍到 1.78 倍，batch 64 時降到 1.29 倍到 1.45 倍

## Benchmark 表現

| Benchmark | Dory 2.0（K=1／2／4） | 前代 Dory 1.0 | 同表最強競品 |
|---|---|---|---|
| AIME25 | 74.8／91.4／94.6 | 未列入 | Qwen3.6 35B-A3B 92.0 |
| SWE-bench Verified | 47.1／61.5／65.5 | 50.3／59.5／61.8（K=1／2／4，舊卡數字） | Qwen3.6 35B-A3B 69.9 |
| Terminal-Bench 2.1 | 14.5／25.8／30.1 | 未列入 | Qwen3.6 35B-A3B 43.4 |
| τ³-Banking | 10.7／18.4／19.7（K=3 為 20.0） | 未列入 | Gemma4 26B-A4B 13.7 |
| GPQA | 65.7／72.5／75.6 | 未列入 | Qwen3.6 35B-A3B 85.4 |
| AA-LCR（長 context） | 57.0／69.2／73.0 | 未列入 | Qwen3.6 35B-A3B 68.5 |

全部是 NVIDIA 自測：用同一套評測框架（NeMo Gym／NeMo Evaluator SDK）跑所有模型，每個設定只跑一次。模型卡沒有 Dory 1.0 的同表數字，上表「前代」只有 SWE-bench 是我從先前的 Dory 1.0 模型卡引用，評測設定不一定相同，K=1 的 50.3 與 47.1 不能直接當作退步。比較對象是 Qwen3.5 4B／9B、Gemma4 12B／26B-A4B、Qwen3.6 35B-A3B。

## 與前代/競品比較

跟 Dory 1.0 相比，這次的改動集中在四處：注意力層改成 Gated DeltaProduct（GDP）加注意力的混合架構（1.0 是滑動視窗加全注意力）、每個 token 學習「要把隱藏狀態往這次循環的結果推多遠」（adaptive-delta）、讓每一層知道自己在循環預算裡的位置（loop conditioning）、再加上深度蒸餾。訓練使用 7T tokens 預訓練，再用 50B tokens 延伸到 256K context，之後做 SFT 和 200 步 RLVR。

跟競品比，贏面集中在數學與長 context：4 次循環的 AIME25 94.6、AIME26 93.4、IMO-AnswerBench 82.8、AA-LCR 73.0，都高於同表 35B 總參數的 Qwen3.6 35B-A3B。輸的地方也很清楚：GPQA（75.6 對 85.4）、HLE（15.8 對 19.2）、Terminal-Bench 2.1（30.1 對 43.4）、SWE-bench Verified（65.5 對 69.9）。官方 13 項平均 4 次循環為 58.6，是同表最高；但 1 次循環只有 43.3，優勢要付出循環運算才換得到。

定價上沒有 API 價格，成本是自己的 GPU。循環次數讓成本變成可調旋鈕：每個 token 的運算量隨循環次數上升，但輸出變短，所以總成本不一定更高。NVIDIA 的估算是 2 次循環在 13 項中的 10 項更便宜，4 次循環只剩 6 項更便宜，所以官方建議從 2 次循環開始。

## 對 Agent 開發的意義

這張卡最值得看的是「同一個模型、不同請求用不同深度」。以前要在小模型（快、便宜）和大模型（準）之間路由，現在可以用同一組權重，簡單請求用 1 次循環，困難請求用 4 次循環，部署上只有一個模型要載入，不需要兩套服務。

- 如果你在做自架 agent 且 GPU 記憶體有限：4B 加 last-loop KV caching 可以把 KV 記憶體壓在 1 次循環的大小，先用 2 次循環試跑你自己的任務，再決定要不要拉到 4 次
- 如果你的工作負載是數學、推理或長文件問答：4 次循環的分數是同表最高，值得拿來和你目前用的 9B 到 35B 模型比成本與延遲
- 如果你在做終端機或程式 agent：Terminal-Bench 2.1 只有 30.1，低於同表 Qwen3.6 35B-A3B 的 43.4，這個模型不是為此最佳化的，官方建議 agent 任務可以考慮 4 次循環
- 不適合：需要多語言的場景（只支援英文）；需要現成託管 API 的團隊；現在要上線的人，因為 vLLM 的 Dory2.0 支援還在 PR 審查，要從指定分支安裝，llama.cpp 也要用指定分支編譯

## 今日收穫

我原本把「推理時多花運算」等同於產生更長的思考鏈。這張卡的做法不同：讓模型在每個 token 內部多跑幾次共享層，結果輸出反而變短，成本不一定上升。另外，同一組權重可以被自己蒸餾，意味著小模型的「穩定低延遲版」和「高準確版」不必是兩個模型。但這些全是 NVIDIA 自測，單次執行，也沒有第三方複現，數字先當作官方主張。

## 參考資料

- [NVIDIA Nemotron：Dory2.0 4B 部落格（官方公告，2026-12-22）](https://research.nvidia.com/labs/nemotron/dory2.0/)
- [Hugging Face：NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16 模型卡（架構、Benchmark、授權、vLLM 與 llama.cpp 設定）](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16)
- [arXiv：One Model to Loop Them All: Elastic Latent Recurrence for Language Models](https://arxiv.org/abs/2610.12582)
- [Hugging Face：NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF)
- [OpenMDW License Agreement 1.1](https://openmdw.ai/license/1-1/)
- [本站：模型卡 NVIDIA Nemotron Labs Dory 1.0](/posts/daily/2026-10-19-model-nvidia-nemotron-dory-1-0)
