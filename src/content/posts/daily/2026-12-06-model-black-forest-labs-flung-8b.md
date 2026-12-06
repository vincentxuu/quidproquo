---
title: "模型卡｜FLUNG 8B"
date: 2026-12-06
category: daily
type: digest
tags: [ai-agent, model-release, daily, black-forest-labs, model-family-flung]
lang: zh-TW
description: "FLUX 影像模型團隊 Black Forest Labs 跨出圖像生成，推出首款語言模型 FLUNG 8B——把 flow matching 技術搬進文字生成，一次對 128 個 token 平行去噪、蒸餾後最高加速 13 倍，但僅限非商業研究、訓練序列只到 5,120 tokens"
tldr: "FLUNG 8B：Black Forest Labs 首款語言模型，用 flow matching 一次對 128 個 token 的區塊平行去噪，預設每次前向傳遞可產出 4.8 個 token，蒸餾後最高加速 13 倍；GSM8K、MATH 追平甚至超過訓練資料多 2 到 18 倍的 LLaDA-8B、Dream-7B，但程式碼生成明顯落後、訓練序列只到 5,120 tokens，且僅限 CC BY-NC 4.0 非商業研究使用。"
series:
  name: "AI Model Tracker"
  order: 122
glossary:
  - term: "語言流模型（Language Flow Model）"
    def: "用 flow matching（連續時間的生成模型技術，FLUX 等影像模型的核心方法）訓練的語言模型：生成時不是一個一個 token 寫，而是把一整個區塊的 token 當成帶噪訊號，分多步同時精煉整個區塊"
---

> :globe: [English version](/posts/daily/2026-12-06-model-black-forest-labs-flung-8b-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `black-forest-labs/flung-8b`（Hugging Face，研究用釋出，無商用 API） |
| 廠商 | Black Forest Labs（FLUX 系列影像生成模型團隊，創辦人包含前 Stability AI 核心成員 Robin Rombach） |
| 參數量 | 7.9B（含 embedding 計 9.0B） |
| Context Window | 訓練序列長度上限 5,120 tokens（先以 2,048 tokens 預訓練，中訓練階段拉長到 5,120，未做額外的長度外推） |
| Input 定價 (USD/1M tokens) | 無官方 API；CC BY-NC 4.0 免費釋出，僅限非商業研究 |
| Output 定價 (USD/1M tokens) | 同上，無官方 API、不可商用 |
| 開源 | 是（CC BY-NC 4.0，禁止商用與正式部署） |
| 發布日 | 2026-12-04 |
| 官方公告 | [BFL Research: FLUNG](https://bfl.ai/research/flung)、[論文 arXiv:2612.06003](https://arxiv.org/abs/2612.06003) |
| HuggingFace | [black-forest-labs/flung-8b](https://huggingface.co/black-forest-labs/flung-8b) |
| 家族 | FLUNG（Black Forest Labs 首款語言模型，把 FLUX 影像生成所用的 flow matching 技術帶進文字） |

## 能力亮點

- 不是一個一個產生 token，而是把 128 個 token 當成一個區塊同時去噪：預設 sampler 平均每次前向傳遞可產出 4.8 個 token，設定 32 步加提早停止時可達 6.5 個 token，跟完整 64 步解噪相比每項 benchmark 的分差都在 2 分以內
- 1B 規模的對照實驗（同資料、同 tokenizer、同訓練量）顯示：在高強度平行解碼（步數很少）下，flow matching 比跟 LLaDA 同樣目標的離散擴散（masked diffusion）掉分掉得更少，更能撐住生成品質
- 蒸餾（先做 guidance distillation，再做 flow-map step distillation）後最高可達原始完整模型 13 倍的推理加速
- 只用 1T token 的純開源資料訓練，GSM8K、MATH 分數就追上甚至超過訓練資料量多 2.3 倍與 18 倍的 LLaDA-8B、Dream-7B

## Benchmark 表現

| Benchmark | FLUNG 8B（1T tokens） | LLaDA-8B（2.3T tokens） | Dream-7B（18.6T tokens） |
|---|---|---|---|
| GSM8K（4-shot） | 74.2 | 70.3 | 77.2 |
| MATH（4-shot） | 39.7 | 31.4 | 39.6 |
| HumanEval（0-shot） | 41.5 | 35.4 | 57.9 |
| MBPP（4-shot） | 35.6 | 40.0 | 56.2 |

以上為論文 Table 1 的「純預訓練模型」對照（未做後訓練／對話微調），FLUNG、LLaDA-8B、Dream-7B 皆為離散擴散或流模型；Dream-7B 是從已用 18T token 預訓練過的 Qwen2.5 初始化而來，起跑點本來就比另外兩者高。

## 與前代/競品比較

這是 Black Forest Labs 第一款語言模型，沒有「前代」可比，比較對象是同樣走非自回歸路線的離散擴散模型 LLaDA-8B 與 Dream-7B。FLUNG 用遠少於對手的訓練資料（1T 比 2.3T、18.6T）就在 GSM8K、MATH 追平甚至超越 LLaDA-8B；但在程式碼生成（HumanEval、MBPP）明顯落後 Dream-7B，論文也坦承 Dream 的起點是已經用 18T token 訓練過的 Qwen2.5，不是公平的同起點比較。

論文自己也說清楚：在同資料、同 tokenizer、同訓練量的 1B 規模對照實驗裡，傳統自回歸模型在全部七項任務上都領先所有擴散／流模型。換句話說 FLUNG 的賣點不是「品質更好」，而是「在激進平行解碼下品質掉得比離散擴散少」——這是一個用一定的品質換取推理平行度的技術選擇，不是新的 SOTA 語言模型。定價上它也不是商業產品：CC BY-NC 4.0 僅限非商業研究，沒有官方 API 可比價。

## 對 Agent 開發的意義

如果你在關注推理延遲與平行吞吐量：FLUNG 證明 flow matching 在激進平行解碼下比離散擴散更穩，值得留意 Black Forest Labs 或其他團隊後續會不會把這套技術放大到可商用的規模——但這顆 8B 模型本身是研究用 CC BY-NC 4.0，現在還不能直接拿來做產品。

如果你在做需要長 context 的 agent（RAG、長文件分析、多輪對話記憶）：FLUNG 訓練序列只到 5,120 tokens，連主流開源模型百萬級 context 的零頭都不到，完全不適合這類場景。

不適合：任何需要高精度程式碼生成的場景（HumanEval、MBPP 明顯輸給 Dream-7B）；任何商用或正式部署場景（授權明確禁止）；任何需要長 context 的場景。

## 今日收穫

原本以為「加速 LLM 推理」只有兩條路：量化／蒸餾（不改變生成方式）跟離散擴散（整段同時去噪，但品質常打折不少）。FLUNG 說明還有第三條路——把 FLUX 這類影像生成已經驗證過的 flow matching 直接搬進文字，在同樣追求平行解碼的前提下比離散擴散更能守住品質。這提醒我某個模態驗證過的生成技術不會只留在自己的模態裡，影像／影片領域的方法論正在反向輸入文字生成。

## 參考資料

- [BFL Research: FLUNG — Towards Training Your Language Flow Model from Scratch](https://bfl.ai/research/flung)
- [Hugging Face: black-forest-labs/flung-8b](https://huggingface.co/black-forest-labs/flung-8b)
- [arXiv:2612.06003 — Towards Training Your Language Flow Model from Scratch](https://arxiv.org/abs/2612.06003)
- [Reddit r/StableDiffusion 討論串：Black Forest Labs released their first LLM "FLUNG-8b"](https://www.reddit.com/r/StableDiffusion/comments/1ycvrw2/black_forest_labs_released_there_first_llm_flung8b/)
- [explainx.ai：FLUNG 8B 介紹](https://explainx.ai/blog/black-forest-labs-flung-8b-language-flow-model-december-2026)
