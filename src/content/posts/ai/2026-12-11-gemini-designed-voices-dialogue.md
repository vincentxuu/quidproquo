---
title: "設計聲音與雙人模式：Gemini 設計聲音與原生多說話者生成"
date: 2026-12-11
type: deep-dive
category: ai
tags: [tts, gemini, text-to-speech, notebooklm]
lang: zh-TW
tldr: "設計聲音用文字描述生成一支持久音色（不吃合成額度），原生雙人模式把整段對話塞進一次請求：10 輪對話從吃掉整天 10 次額度變成只用 1 次；本站設計的 test-clear-male 聲調測試 8/8 全對。"
description: "中文聲音製作第五篇：Gemini 設計聲音的建立流程與踩坑（model 欄位）、原生雙人模式的請求格式與額度經濟學，以及本站設計聲音的驗收狀態。"
series:
  name: "中文聲音製作"
  order: 4
draft: false
---

> :globe: [English version](/posts/ai/2026-12-11-gemini-designed-voices-dialogue-en)

[上一篇](/posts/ai/2026-12-11-voice-cloning-tone-errors)證明了零樣本複製救不了字準。這一篇是正解：**不要複製任何人的錄音，用文字描述設計一支新聲音** — 發音知識由模型本身提供，音色由描述決定。本站的 test-clear-male（35 歲台灣男聲、清晰明亮、咬字精確、語速適中、尾音俐落）在八句聲調測試中全對，已設為主要管線的 Gemini 預設聲音。

## 設計一支聲音只要一句話

Gemini 的設計聲音（prompted voice）建立方式是一次 API 呼叫：給名字、性別、語言（`zh-TW`）和一段描述，API 回傳持久的聲音 id 與一小段試聽音檔，之後用這個 id 合成任何文字都行。我們把它包進既有工具的 CLI：

```bash
python tools/gemini_tts.py design "test-clear-male" male \
  "一位35歲左右的台灣男聲，聲音清晰明亮、咬字精確、語速適中、尾音俐落不拖，自然親切的解說口吻" \
  --lang zh-TW --out preview.wav
# 回傳 voice id，如 voice_4mrwmgo07lil
```

實作踩了一個坑，值得先講：設計呼叫如果帶了 `model` 欄位指向 lite 模型，API 直接拒絕（「does not support Prompted Voice Design」），錯誤訊息明說**省略 `model` 改用預設建聲模型，建好的聲音之後任何 TTS 模型都能用**。我們的 `design_voice` 已改成不帶 `model`。另一個實測結論：**設計呼叫不吃合成額度** — 我們的 flash 與 lite 合成額度都用完時，設計仍可成功建立新聲音。

描述寫法直接影響結果。有效的寫法是「年齡段＋性別腔調＋咬字/語速/尾音等可聽見的屬性」，空泛的「好聽的女聲」只會得到隨機音色。本站既有四支設計聲音（tw-male-casual、tw-male-calm、tw-female-bright、tw-female-calm）就是用這個方法逐支生成、逐支用測試句驗收後留用的。

## 原生雙人模式：整段對話一次生成

Gemini API 原生支援多說話者生成：`speech_config` 傳物件（不是單人時的陣列），每個說話者給一個標籤與聲音；每一輪台詞用 `speech_metadata` 註記是誰說的、可選語氣。這正是 NotebookLM 那種連續對話感的技術來源 — 兩個聲音在同一個生成脈絡裡接話。

```python
resp = _request("POST", "interactions", {
    "model": MODEL,
    "input": [{"type": "user_input", "content": [
        {"type": "text", "text": turn_text, "annotations": [
            {"type": "speech_metadata", "speaker": "A", "style": "calm and clear"}]},
        # ... 其餘輪次
    ]}],
    "response_format": {"type": "audio"},
    "generation_config": {"speech_config": {"speakers": [
        {"speaker": "A", "voice": "voice_4mrwmgo07lil"},
        {"speaker": "B", "voice": "voice_ib6cs9rn8phv"},
    ]}},
})
```

本站已把這個模式包成 `gemini_tts.py dialogue` 子指令（腳本用 `A:`/`B:` 標輪次），生成後自動接 ASR 檢查。本篇交稿時查驗狀態：單人合成（設計聲音唸聲調測試句）已實測通過；雙人整段生成程式已寫好並通過語法檢查，實際生成被免費額度擋下（見下節），完成驗收的時間是額度重置後第一次請求。

## 額度經濟學：差 10 倍

Gemini 免費額度是 **每個模型每天 10 次請求**（flash 與 lite 各一份，台灣時間 16:00 重置）。同樣一支 3 分鐘雙人對話：

| 生成方式 | 請求次數 | 佔一天額度 |
|---|---|---|
| 逐句單人合成（10 輪分開呼叫） | 10 | 100%（一個模型整天） |
| 原生雙人模式（整段一次） | 1 | 10% |
| 批次合成（一次包多個 beat 再切分，單人旁白） | 約 2（以 7 beat/次計） | 20% |

順序原則：**先用雙人/批次模式把請求數壓下來，剩下來的額度才輪到逐句微調。** 設計聲音本身不花合成額度，可以在額度用完時先把候選聲音建好、隔天直接合成驗收。

## 怎麼用

1. 先寫描述：年齡段、性別、咬字、語速、尾音屬性各一句，不要用「好聽」這種無法驗收的詞。
2. 設計後拿試聽檔對照描述逐項聽，不像就改描述重設計 — 設計不花合成額度，可以迭代。
3. 把聲音 id 登記進 `voices.txt` 並設為管線預設前，先用聲調測試包驗八句（方法見系列總覽）。
4. 雙人腳本用 `A:`/`B:` 標輪次，整段一次生成；生成後自動跑 ASR 檢查做迴歸（CER 只看轉寫是否變動，不證明字準）。

## 限制與評測發現

- 雙人模式的整段生成在本篇交稿時尚未完成端到端驗證（額度重置後第一次請求即驗收）；程式與請求格式照官方文件實作，風險只剩模型對中文輪次標註的遵從度，驗收不過就退回逐句合成。
- 免費額度以「請求次數」計，不以字數計：長腳本一次送完最划算，但請求欄位有隱含上限，超長對話還是要分段（每段約 2–3 分鐘是本站 explainer-video 的實作經驗）。
- 設計聲音是存在帳號裡的持久資產：換帳號、換專案時 id 不通用；團隊共用要把 id 與描述一起歸檔（本站放在 `voices.txt`）。

## 整體來說

設計聲音把「像誰」和「唸得對」拆開了：音色用描述控制，發音由模型本身保證，再用原生雙人模式把額度成本壓到十分之一。這是目前免費額度內，音色與字準同時過關的唯一路徑。

## 參考資料

- [Gemini TTS 官方文件：單人、多說話者與設計聲音](https://ai.google.dev/gemini-api/docs/speech-generation)
- [Gemini 多說話者設定（Cloud Text-to-Speech）](https://docs.cloud.google.com/text-to-speech/docs/reference/rest/Shared.Types/MultiSpeakerVoiceConfig)
- [零樣本複製為什麼字不準（系列上一篇）](/posts/ai/2026-12-11-voice-cloning-tone-errors)
- [中文做聲音怎麼選：系列總覽](/posts/ai/2026-12-11-chinese-voice-generation-overview)
