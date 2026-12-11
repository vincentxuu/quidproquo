---
title: "中文做聲音怎麼選：九條路線、聲調測試與免費額度"
date: 2026-12-11
type: deep-dive
category: ai
tags: [tts, text-to-speech, speech-recognition, voice-cloning, gemini, notebooklm]
lang: zh-TW
tldr: "中文語音有九條路線：免費量產走 edge＋發音表，成品音色走 Gemini 設計聲音，快速摘要走 NotebookLM。字準不用 CER，改用八句量詞、重試、審核組成的聲調測試包人耳驗收。"
description: "中文聲音製作系列總覽：九條路線的地圖與性價比結論，先用聲調測試包驗字準，再依需求選免費量產、設計聲音、託管生成器或微調自己聲音。"
series:
  name: "中文聲音製作"
  order: 0
draft: false
---

> :globe: [English version](/posts/ai/2026-12-11-chinese-voice-generation-overview-en)

做中文旁白、課程摘要或雙人對話時，最容易踩的坑是選了「聽起來像」的那條路：拿手機錄音去複製自己的聲音、拿 NotebookLM 的主播聲音去複製，聲紋都像，聲調卻錯一片 —「工程課」唸成「工程咖」、「量出來」唸成「亮出來」。

這個系列把九條路線實際走一遍，全部用同一套標準驗收：八句聲調測試句（量詞、重試、審核、作業、測量、重複……）逐檔人耳聽。結論先放前面：**免費量產用 edge＋發音表，成品音色用 Gemini 設計聲音，快速摘要用 NotebookLM；零樣本複製三種參考音都沒通過人耳驗收。**

## 先把需求分三類

同樣是「做中文聲音」，三種需求的評分標準完全不同：

- **單人旁白**（課程導讀、有聲內容）：第一優先是咬字正確，第二是音色喜歡，第三才是自然度。
- **雙人對話**（podcast 風格摘要）：除了咬字，還要接話的停頓與語氣延續；兩條獨立合成的音軌剪起來，接話處會小小卡頓。
- **快速摘要**（丟文件進去、拿一支音檔出來）：可控性最不重要，速度與零設定最重要。

本站的 [CS329Z 第一堂導讀](/posts/ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems)就是這三種都做過的同一份材料：Kore 單人旁白 11 分鐘、NotebookLM 雙人 podcast 25 分鐘、edge 對話版 3 分鐘 — 同一堂課、同一批事實，三種產品。

## 九條路線地圖

| 路線 | 代表方案 | 成本 | 字準證據 | 適合 |
|---|---|---|---|---|
| 免費量產 | [edge-tts](https://github.com/rany2/edge-tts) HsiaoChen＋發音表 | 免費、不限量 | 聲調測試 8/8 人耳全對 | 日常旁白、量大 |
| 設計聲音 | [Gemini TTS](https://ai.google.dev/gemini-api/docs/speech-generation) 設計聲音 | 免費額度 10 次/天/模型 | 8/8 全對＋音色可客製 | 成品旁白、雙人對話 |
| 原生雙人 | Gemini multi-speaker | 整段對話 1 次請求 | 同上（設計聲音驗證） | podcast 風格對話 |
| 預設聲音 | Gemini prebuilt（Kore 等） | 同上額度 | 影片旁白人耳喜歡，未做聲調測試包 | 快速指定音色 |
| 託管生成器 | [NotebookLM](https://notebooklm.google.com) Audio Overview | 免費帳號有生成上限 | 台腔詞彙驗證（程式、軟體、行事曆） | 快速摘要、零設定 |
| 本機 preset | Qwen3 CustomVoice、Breeze、Kokoro | 免費、離線 | 大陸腔或聲調錯（人耳驗證） | 不建議中文成品 |
| 本機複製 | VoxCPM2、Qwen3 Base | 免費、離線（MLX） | 三種參考音人耳全不過關 | 不建議 |
| 微調自己 | GPT-SoVITS 等訓練路線 | 訓練成本高（GPU） | 未驗證，需近距離重錄 | 非自己聲音不可時 |
| 雲端付費 API | Fish Audio、MiniMax、Azure、ElevenLabs | 按字元付費 | 基準強、本站未測 | 額度不夠用時再評估 |

讀這張表的方法：由上而下，第一個滿足你需求的就停。免費量產能解決的，不用花額度；額度留給音色真正重要的成品。

## 怎麼驗字準：聲調測試包

不要用 ASR 的錯誤率（CER）驗發音。ASR 內建語言模型會把聽到的音糾偏成合理文字 —「量」唸成 liàng 它寫「亮」，唸錯的聲調在轉寫裡看不見。本站實測中，CER 只有 2.9–4.4% 的複製音檔，人耳一聽全是錯字。

有效的驗收是八句固定測試句，逐檔人耳標錯字：

```text
請把這個量詞重試一次。      ← 量 liàng、重試 chóng
請審核這份作業。            ← 審核 shěn hé、作業 zuò yè
測量結果不符合預期。        ← 測量 liàng、結果 guǒ
重複的錯誤會造成問題。      ← 重複 chóng 非 zhòng
```

執行方式：同一批句子餵給每個候選聲音，逐詞聽、逐詞記錯。8/8 全對才算通過；錯一兩個詞看是「模型本身唸法」還是「個別詞的運氣」 — 複製模型通常是前者整批錯，設計聲音與 edge 是零或個位數錯。

## 額度怎麼分

Gemini 的免費額度是 **10 次請求/天/模型**（flash 與 lite 各一份，台灣時間 16:00 重置）。用法差很多：

- 逐句合成一段 3 分鐘對話 = 10 次請求，吃掉一整天額度。
- 原生雙人模式整段一次請求 = 1 次，同一份額度生成十段。
- 批次合成（一次請求包多個段落、再依靜音切分）= 額度效率最高的做法，本站 explainer-video 管線就是這樣跑 36 個 beat 的。

edge 與本機模型不吃額度，代價是音色與字準的天花板。NotebookLM 的生成上限依帳號方案，公開頁面沒有固定數字，實際能生成幾支以帳號為準。

## 我會怎麼選

1. **今晚就要一支能用的中文旁白**：edge HsiaoChen＋發音表，逐句合成、自動 ASR 檢查，最快跑通。（有字不準的詞就加進發音表，不要換模型。）
2. **音色要喜歡、要做雙人對話**：先設計一支聲音（文字描述即可，設計不花合成額度），再用原生雙人模式整段生成；驗收用聲調測試包。
3. **只想快速聽懂一份文件**：丟 NotebookLM，選繁體中文（台灣），拿匯出的 mp3 直接聽。
4. **想複製自己的聲音**：先近距離重錄 1–2 分鐘乾淨稿，再談微調。拿手機舊錄音做零樣本複製，聲調救不回來，別花那個時間。

後面八篇照這個順序展開：先分清 ASR 與 TTS（order 1），複製為什麼失敗（order 2），錄音品質的天花板（order 3），設計聲音與雙人模式（order 4），免費量產線（order 5），2026 開源模型全景（order 6），NotebookLM 與替代品（order 7），最後是微調自己的聲音（order 8）。

## 限制與評測發現

- CER 數字格式會假性拉高：稿子寫「175 顆」，音檔唸「一百七十五顆」，內容完全正確但 CER 會多算一整段錯誤。比較 ASR 或驗證 TTS 前，先把數字寫成口語形式再比。
- 手機錄音的頻寬天花板：實測 4–8kHz 能量只有錄音室合成音的約六十分之一，EQ 與降噪能把明亮度補回原錄音水準，但造不出不存在的高頻諧波。
- 授權差異：IndexTTS 的中國版授權有營收門檻（年營收 1 億人民幣），不是印在英文頁面上的 Apache 2.0。選商用模型前先看中文授權全文。
- 雲端付費 API（Fish Audio、MiniMax、Azure、ElevenLabs）本站未實測，表格只作地圖，需要時再逐家用聲調測試包驗證。

## 整體來說

做聲音的成本不在錢，在驗收。免費的路有三條是真的能通的（edge、Gemini 額度、NotebookLM），貴的路（付費 API、微調訓練）留到它們解決的問題出現再走。字準這關不要委託給 CER — 你自己的耳朵在三分鐘內就能給出比任何基準表更準確的答案。

## 參考資料

- [Cohere Transcribe 2：開源權重語音辨識模型](https://cohere.com/blog/transcribe-2)
- [Gemini TTS 官方文件（單人與雙人生成）](https://ai.google.dev/gemini-api/docs/speech-generation)
- [Fish Audio S2 技術報告](https://arxiv.org/abs/2603.08823)
- [SEED-TTS-Eval 中文基準排行榜](https://www.sota2.com/research/sota/voice-cloning-on-seed-tts-eval-zh-test)
- [2026 五款開源複製模型實測：IndexTTS-2、CosyVoice、GPT-SoVITS、Fish Speech、VoxCPM](https://liudon.com/en/posts/voice-cloning-solution-comparison/)
- [Stanford CS329Z Lecture 01 導讀](/posts/ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems)
- [OpenClaw 工具篇：TTS 與媒體工具](/posts/ai/2026-03-28-openclaw-tools-tts-pdf-lobster)
