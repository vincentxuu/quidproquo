---
title: "ASR 與 TTS 差在哪：方向、CER 與 Cohere Transcribe 2 實測"
date: 2026-12-11
type: deep-dive
category: ai
tags: [speech-recognition, tts, text-to-speech, cohere]
lang: zh-TW
tldr: "ASR 把聲音變文字、TTS 把文字變聲音，方向相反所以錯誤率不能互用：CER 只量 ASR 猜對的程度，量不出 TTS 唸錯的聲調；Cohere Transcribe 2 在 Mac 本機 M3 Pro 上 61 分鐘錄音 94 秒轉完，2B 版真人樣本 CER 1.0%。"
description: "中文聲音製作第二篇：ASR 與 TTS 的方向差異、Cohere Transcribe 2 在 Mac 本機的安裝與實測（CER、速度、簡繁輸出），以及 CER 量不到發音錯誤的原因。"
series:
  name: "中文聲音製作"
  order: 1
draft: false
---

> :globe: [English version](/posts/ai/2026-12-11-asr-tts-first-en)

做聲音之前先分清兩件事：**ASR（Automatic Speech Recognition，語音辨識）把聲音變文字，TTS（Text-to-Speech，文字轉語音）把文字變聲音。** 方向相反，錯誤的量法也不同。這一輪實驗裡踩到的第一個坑，就是把 ASR 的分數誤當成 TTS 的字準 — 克隆音檔的 CER 只有 2.9%，人耳一聽全是錯字。

```flow-diagram
{
  "title": "一輪語音對話：聲音進、文字中轉、聲音出",
  "lang": "zh-TW",
  "width": 560,
  "height": 590,
  "nodes": [
    {"id": "speaker", "label": "說話者\n（麥克風）", "x": 280, "y": 55, "shape": "box", "w": 160},
    {"id": "asr", "label": "ASR\n語音辨識", "x": 280, "y": 175, "shape": "box", "w": 160, "tone": "accent"},
    {"id": "llm", "label": "LLM\n理解與回覆", "x": 280, "y": 295, "shape": "box", "w": 160},
    {"id": "tts", "label": "TTS\n文字轉語音", "x": 280, "y": 415, "shape": "box", "w": 160},
    {"id": "listener", "label": "聆聽者\n（播放器）", "x": 280, "y": 535, "shape": "box", "w": 160}
  ],
  "edges": [
    {"from": "speaker", "to": "asr", "step": 1, "label": "說話"},
    {"from": "asr", "to": "llm", "step": 2, "label": "文字"},
    {"from": "llm", "to": "tts", "step": 3, "label": "回覆文字"},
    {"from": "tts", "to": "listener", "step": 4, "label": "播放語音"}
  ],
  "steps": [
    "說話者對著麥克風說話，聲音以波形進來",
    "ASR 把波形轉成文字，這一步可能改動用字",
    "LLM 讀文字、產生回覆文字",
    "TTS 把回覆文字唸成波形，交給聆聽者"
  ]
}
```

## CER 在量什麼、量不到什麼

中文常用 **CER（字元錯誤率）**：轉寫與原文逐字比，錯越少越低。英文用 WER（詞錯誤率）。以這個標準看，本站用 [Cohere Transcribe 2](https://cohere.com/blog/transcribe-2) 量「同一段中文稿的不同合成音檔」，數字都很漂亮 — 但這只證明 ASR 猜得回來，不證明 TTS 唸得對。兩個原因：

1. **ASR 會糾偏**：它內建語言模型，「量」唸成 liàng，轉寫會寫成同義的「亮」；「重試」唸成「從事」，它就寫「從事」。分數照樣低。
2. **格式會灌水**：稿子寫阿拉伯數字「175 顆」，音檔自然唸「一百七十五顆」，逐字比對會多算一整段錯誤 — 實測中有一個 beat 因此 CER 高到 36%，內容卻完全正確。

結論：CER 適合比較兩個 ASR、或做迴歸測試；驗 TTS 的字準要用耳朵逐詞聽（方法見系列總覽的聲調測試包）。

## Cohere Transcribe 2 本機實測

[Cohere Transcribe 2](https://huggingface.co/CohereLabs/cohere-transcribe-2.0) 是 2026 年 12 月發布的開源權重 ASR：2B 主模型與 450M Nano，Apache 2.0，訓練語言含 Mandarin。我們在 Mac（M3 Pro、36GB）上用官方的 `transformers` 路徑實測（需要 Python 3.11+，且 `transformers` 要裝 git main 版）：

```bash
uv venv --python=3.12 .venv
source .venv/bin/activate
uv pip install "transformers[torch,audio] @ git+https://github.com/huggingface/transformers"
```

```python
from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor

model_id = "CohereLabs/cohere-transcribe-2.0"  # 或 -nano 450M
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForSpeechSeq2Seq.from_pretrained(model_id, device_map="auto")  # Mac 自動走 MPS
inputs = processor.apply_transcription_request("錄音.m4a", language="zh")
outputs = model.generate(**inputs.to(model.device, dtype=model.dtype))
kw = {"audio_chunk_index": inputs["audio_chunk_index"]} if "audio_chunk_index" in inputs else {}
text = processor.decode(outputs, skip_special_tokens=True, **kw)[0]
```

實測結果（FLEURS 普通話 3 段真人朗讀，共 105 字）：Nano CER 5.7%，2B 版 1.0%。一支 61 分鐘的台灣口音口述錄音，2B 版 94 秒轉完（約 39 倍即時速度），但經歷了一個真 bug：長音訊超過 35 秒會自動切塊，decode 若漏傳 `audio_chunk_index` 只會拿到第一塊 — 第一次跑 61 分鐘只輸出 193 字。修這一參數才拿到完整的 19,056 字。

輸出特性也要知道：模型輸出**簡體中文**為主（數字保留阿拉伯數字、英文術語會保留原文如 prompt engineering）。官方文件明列限制：**沒有說話者分離（diarization）**，多人對談只會輸出混在一起的逐字稿；也沒有自訂詞彙熱詞功能。

## 怎麼用

- 短句（4 秒以內）先指定 `language="zh"`，自動偵測在短片段容易誤判。
- 同場錄音要分人說話，Transcribe 2 幫不了 — 先用 diarization 切段，或接受混合逐字稿。
- 拿到逐字稿後，用 CER 只做「轉寫是否穩定」的迴歸檢查，不要拿去證明任何 TTS 的發音正確。

## 限制與評測發現

- 基準數字要打折看：官方稱 Transcribe 2 是目前開源 ASR 在英文 WER 的最佳（4.39%），但那是英文資料集；中文只有 3 段樣本，CER 1.0% 不能外推到台灣口音、會議多人、噪音場景，實測口述錄音裡仍有「第一間面試」聽成「第一間面什麼」這類輕聲誤聽。
- Mac 本機可行性：M3 Pro 36GB 跑 2B 版順暢，Nano 更快；Intel Mac 只能 CPU 跑 Nano，建議改走雲端。MLX 轉換版（`mlx-community/cohere-transcribe-2.0-bf16`）是 Apple Silicon 的另一條路，未在這輪實測。
## 整體來說

ASR 是量尺，不是裁判：它量得出「猜得準不準」，量不出「唸得準不準」。分清方向之後，驗字準的工作自然落回人耳 — 這也是下一篇要處理的：當複製模型交出一支聽起來很像的音檔，怎麼用三分鐘證明它唸錯了字。

## 參考資料

- [Cohere Transcribe 2 官方介紹](https://cohere.com/blog/transcribe-2)
- [Cohere Transcribe 2 模型卡與用法](https://huggingface.co/CohereLabs/cohere-transcribe-2.0)
- [Cohere Transcribe 文件（含 diarization 限制）](https://docs.cohere.com/docs/transcribe)
- [MLX 版 Cohere Transcribe 2](https://huggingface.co/mlx-community/cohere-transcribe-2.0-bf16)
- [Stanford CS329Z Lecture 01 導讀](/posts/ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems)
