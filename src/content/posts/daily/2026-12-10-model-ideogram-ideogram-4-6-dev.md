---
title: "模型卡｜Ideogram 4.6 Dev"
date: 2026-12-10
category: daily
type: digest
tags: [ai-agent, model-release, daily, ideogram, model-family-ideogram]
lang: zh-TW
description: "Ideogram 4.6 Dev 是 9.3B 的開源權重圖片編輯模型（flow-matching transformer），一句話改一個地方、其餘保原樣，12 步生成不需 classifier-free guidance，量化權重可在單張 24GB GPU 上跑；權重採 Non-Commercial 協議，年營收未滿 $1M 的企業可免費使用，程式碼 Apache-2.0"
tldr: "Ideogram 4.6 Dev 是 Ideogram 12 月 9 日釋出的 9.3B 開源權重圖片編輯模型：prompt 由 Qwen3-VL-8B-Instruct 編碼（取 13 層中間隱藏狀態），12 步 flow-matching 生成，參考圖與文字、輸出共用同一序列，量化版單張 24GB GPU 可跑。Rapidata 多步編輯榜（12/8）第一名是託管版 Precise Edit 模式，官方明說 Dev 版結果會不同。"
series:
  name: "AI Model Tracker"
  order: 126
glossary:
  - term: "Ideogram"
    def: "以文字渲染與圖片編輯見長的圖片生成模型公司，4.x 世代主打多步精準編輯"
---

> :globe: [English version](/posts/daily/2026-12-10-model-ideogram-ideogram-4-6-dev-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `ideogram-ai/Ideogram-4.6-dev`（Hugging Face） |
| 廠商 | Ideogram |
| 參數量 | 9.3B |
| Context Window | 不適用（圖片模型；參考圖上限 20,480 tokens） |
| Input 定價 (USD/1M tokens) | 不適用（開源權重自架；託管版 4.6 API 定價未在官方頁查到） |
| Output 定價 (USD/1M tokens) | 不適用 |
| 開源 | 是（權重採 Ideogram 4.6 Non-Commercial 協議，年營收 <$1M 免費；程式碼 Apache-2.0） |
| 發布日 | 2026-12-09 |
| 官方公告 | [Ideogram：Ideogram 4.6 Dev](https://ideogram.ai/models/4.6-dev) |
| HuggingFace | [ideogram-ai/Ideogram-4.6-dev](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev)（另有官方 ComfyUI 打包版，2026-12-07 上架） |
| 家族 | Ideogram 4.6 |

## 能力亮點

- **一句話改一處、其餘不動**：官方主打的精準編輯——描述一個變更（例如「把外套改成墨綠色，其餘不變」），模型只改那一處，構圖與其餘像素保持原樣。這是多步編輯工作流（同一張圖連續改造型、姿勢、光線）的基礎。
- **文字編碼取中間層**：prompt 由 Qwen3-VL-8B-Instruct 編碼，並把 13 個中間層的隱藏狀態與每個文字 token 接合，讓 token 同時帶詞面與語意；架構為 34 層 single-stream 的 flow-matching transformer。
- **12 步、無 classifier-free guidance**：重複 12 步從噪聲生成到成品，不用 CFG，推理路徑短；解析度最高 4096 × 4096，邊長 256–8,192、16 的倍數，長寬比可到 6:1。
- **參考圖共用序列**：多張參考圖與文字、輸出共用同一個序列（參考圖上限 20,480 tokens），編輯時可同時餵多張參考。
- **單卡可跑**：提供 bf16、fp8、nf4 量化權重，整模型可放在單張 24GB GPU；`run_inference.py` 一條指令完成編輯，圖片與 prompt 都留在本機。內建的 Magic Prompt 會用本機小模型改寫 prompt（不需 API 金鑰），加 `--no-magic-prompt` 則照原始字句送出。

## Benchmark 表現

官方頁引用的榜單是 Rapidata 的 Multi-step Image Edit（2026-12-08）：

| Benchmark | 分數 | 前代模型 | 競品最強 |
|---|---|---|---|
| Rapidata Multi-step Image Edit（relative score） | 1,818 ±29（託管版 4.6 Precise Edit） | Ideogram 4.5：1,799 ±27（託管版） | Seedream 5.5：1,729 ±26 |

**重要但書**：第一名是 Ideogram 4.6 的託管 Precise Edit 模式，官方明說這個模式有額外系統、不在本次開源版本裡，所以 4.6 Dev 的實際分數會不同。這張表能支持的結論只有「4.6 家族在多步編輯榜上居首」，不能讀成「開源權重就是榜首」。

## 與前代/競品比較

比前代（4.5）進步最大的是編輯的精準度定位：4.6 把賣點從「生成」轉向「多步編輯」，榜單上領先幅度不大（1,818 對 1,799，誤差 29 與 27 有重疊），真正的差異化在產品形式——完整權重開放、單卡可跑、可在本地離線推理，這是託管 API 給不了的。

跟競品比：Seedream 5.5、FLUX 3 Image、Nano Banana 3 都在同一張多步編輯榜前五名，但多數是託管服務；4.6 Dev 是前五名裡少數權重全開的（FLUX 3.1 Image 同榜第 6）。授權是現實門檻：權重走 Non-Commercial 協議，年營收超過 $1M 的團隊要另外談授權，程式碼本身才是 Apache-2.0——商用前先看權重協議，不要只看 repo 的程式授權。

## 對 Agent 開發的意義

圖片編輯對 agent 的意義不在「生成一張好看的圖」，在可控性：一句自然語言指令、只改一處、其餘不動，這正是工具呼叫（tool call）的語意——參數明確、結果可預測、可疊代多步。做設計類 agent（行銷素材、海報迭代、電商圖修圖）的團隊，可以把編輯步驟拆成一串可稽核的工具呼叫，而不是每次整圖重生成再祈禱構圖沒跑掉。

如果你在做 agent 產品：把 4.6 Dev 當「本地編輯引擎」接進流水線——24GB 單卡、無 API 金鑰依賴、圖片不出本機，對有客戶素材隱私需求的場景是加分；但 Precise Edit 模式的榜首成績不屬於這份權重，效果要自己用代表性案例驗證一輪再承諾給客戶。純生成任務（從零出圖）它也能做，不過那不是這版的重點。

## 今日收穫

我以前以為開源圖片模型的競爭軸是「誰的圖比較美」，這版把軸拉到「誰的編輯比較可控」：多步編輯榜、只改一處其餘不動、參考圖共用序列。對 agent 來說，可控比重生成重要——工具不需要驚艷，需要可預測。

## 參考資料

- [Ideogram 官方：Ideogram 4.6 Dev（9.3B、架構、授權與 Rapidata 榜單）](https://ideogram.ai/models/4.6-dev)
- [Hugging Face：ideogram-ai/Ideogram-4.6-dev（權重與授權）](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev)
- [Hugging Face：ideogram-ai/Ideogram-4.6-dev-Comfy（官方 ComfyUI 打包版）](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev-Comfy)
- [Rapidata：Multi-step Image Edit Leaderboard](https://www.benchmark.ai/multi-step-image-edit)
