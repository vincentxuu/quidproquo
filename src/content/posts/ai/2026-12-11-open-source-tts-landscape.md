---
title: "2026 開源模型全景：Fish S2、CosyVoice、IndexTTS 與 OmniVoice 怎麼選"
date: 2026-12-11
type: deep-dive
category: ai
tags: [tts, text-to-speech, voice-cloning, open-source]
lang: zh-TW
tldr: "開源中文 TTS 的能力上限看 Fish Audio S2（SEED 中文 CER 0.54%），但 Mac 本機現實是另一張表：MLX 已跑通的只有 Qwen3、VoxCPM2、Breeze；VoxCPM2 與 CosyVoice 走 Apache 2.0，IndexTTS 中文授權有營收門檻，先查授權再下載。"
description: "中文聲音製作第七篇：2026 開源語音合成模型全景——SEED 基準、授權比較、Apple Silicon 可行性，以及下一個值得在本機實測的候選 OmniVoice。"
series:
  name: "中文聲音製作"
  order: 6
draft: false
---

> :globe: [English version](/posts/ai/2026-12-11-open-source-tts-landscape-en)

上一篇用耳朵否決了兩款本機克隆模型，但排行榜上它們的分數都很好看。這一篇把 2026 年開源模型放回同一張地圖：先看基準上限，再扣掉授權、平台與台灣華語三個現實條件，最後剩下真正值得在 Mac 上動手的候選。

## 先看基準，再打折

SEED-TTS-Eval 中文零樣本榜（2026 年彙整）的前列是：

| 模型 | CER% | 說話者相似度 | 權重 |
|---|---|---|---|
| Fish Audio S2（4B） | 0.54 | — | 開源 |
| MiniMax-Speech（雲端） | 0.83 | 78.3 | 閉源 |
| OmniVoice（0.8B） | 0.84 | 77.7 | 開源 |
| CosyVoice 3.5 | 0.87 | 79.7 | 閉源版 |
| VoxCPM（0.6B） | 0.93 | 77.2 | 開源 |
| VoxCPM2（2B） | 0.97 | 79.5 | 開源 |

注意這張表的量法：CER 是 ASR 聽寫錯誤率。我們實測過 VoxCPM2 — 基準 0.97% ，人耳卻是工程咖、亮出來一堆錯字（order 2）。**榜單是「能力上限」不是「中文成品字準」**，本站一律以聲調測試包的人耳結果為準。

## 六款主力的定位

| 模型 | 強項 | 授權 | Mac 現實 |
|---|---|---|---|
| Fish Audio S2 | 多說話者多輪、自然語言標籤控制情緒（如 `[laugh]`）、基準第一 | 權重開源（授權以 repo 為準） | SGLang GPU 推論引擎，本機不實際；雲端 API 才是它的主戰場 |
| CosyVoice 2/3 | 中文生態最成熟、串流延遲低、方言（粵語/四川話） | Apache 2.0 | CUDA 取向，Mac 未驗證 |
| IndexTTS2 | 情感與時長精細控制、零樣本相似度口碑強 | 中國版授權有營收門檻（年營收 1 億人民幣以下），不是英文頁面的 Apache 2.0 | MLX 權重與 mlx-audio 不相容（實測缺 xvector 參數），要另裝 mlx-indextts2 runtime；上游 PyTorch 為主 |
| VoxCPM2 | 30 語言、48kHz 輸出、複製＋設計 | Apache 2.0（權重與程式） | ✓ MLX 已跑通，但字準人耳不過關 |
| OmniVoice | 0.8B 小模型、多語複製 | 開源 | MLX 權重存在、體積小 — **下一個值得測的候選**（未測） |
| Kokoro-82M | 極輕量 preset（無複製） | Apache 2.0 | ✓ MLX 有支援，中文聲未驗 |

輕量級還有 Spark-TTS（0.5B，複製＋設計）、Piper（CPU preset，中文聲機械感重）、MeloTTS（中文原生 PyTorch）。它們的共同點是「能跑」，不是「唸得準」。

## 授權也是選型的一部分

選型表裡最容易被忽略的一欄是授權。整理過的比較指出三個實際差異：

- **VoxCPM2 與 CosyVoice 走 Apache 2.0 全綠燈**（權重＋程式），商用發布最省事。
- **IndexTTS 的中國授權有營收門檻**，門檻金額比英文版文字低一個數量級；公司年營收接近門檻就不要選它。
- **Fish S2 的權重開源但生態在雲端**：自架要 GPU 伺服器（官方推理引擎走 SGLang），多數人實際會用它的 API，比較對象變成按量付費。

## Mac 現實：MLX 與 CUDA 兩張表

| 路徑 | 已驗證可跑 | 未驗證/不相容 |
|---|---|---|
| mlx-audio（MLX) | Qwen3-TTS、VoxCPM2、Breeze-TTS-2、Kokoro（函式庫內建） | IndexTTS-2-fp16 權重與函式庫不相容（缺 xvector 參數） |
| PyTorch MPS | 理論可跑（F5-TTS、MeloTTS 等） | 無實測紀錄，速度與穩定性未知 |
| CUDA 官方路線 | CosyVoice、Fish Speech、IndexTTS2 上游 | 需要 NVIDIA GPU；Mac 使用者只能租雲 GPU（有實測者用 AutoDL 這類平台，閒置時段約 ¥0.1/小時的省錢技巧） |

本站的立場很簡單：**先在 MLX 上測一個禮拜測不出來的東西，不要先去租 GPU**。OmniVoice 是目前 MLX 路線裡唯一「權重現成、體積小、基準在前列、尚未被我們測過」的候選。

## 下一個該測哪個

依序給你，全部用同一包聲調測試句驗收，CER 只做參考：

1. **OmniVoice（MLX)**：下載後直接跑測試包，人耳不過直接淘汰。
2. **IndexTTS2（mlx-indextts2 runtime)**：裝好後先驗中文聲調，再談情感控制；授權先看中文版，不要看錯語言的頁面。
3. **Kokoro 中文 preset**: 驗「輕量能不能接受」 — 如果只是內部備忘音檔，它夠用且最快。

## 整體來說

2026 年開源 TTS 的上限已經很高（Fish S2、CosyVoice3 都是基準前列），但「上限」和「你這台 Mac 今晚能唸準中文」是兩回事。選型順序：先看授權能不能發布，再看平台跑不跑得動，最後才看基準 — 三關都過的，才值得花一杯咖啡的時間下載實測。

## 參考資料

- [SEED-TTS-Eval 中文複製基準排行榜](https://www.sota2.com/research/sota/voice-cloning-on-seed-tts-eval-zh-test)
- [Fish Audio S2 技術報告](https://arxiv.org/abs/2603.08823)
- [2026 五款開源複製模型實測：IndexTTS-2、CosyVoice、GPT-SoVITS、Fish Speech、VoxCPM](https://liudon.com/en/posts/voice-cloning-solution-comparison/)
- [CosyVoice vs IndexTTS vs VoxCPM：授權與選型比較](https://www.francisokafor.com/tools/compare/cosyvoice-vs-indextts-vs-voxcpm)
- [零樣本複製為什麼字不準（系列上一篇）](/posts/ai/2026-12-11-voice-cloning-tone-errors)
