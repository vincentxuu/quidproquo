# 審稿紀錄：2026-12-11-asr-tts-first（中文聲音製作 order 1），2026-12-11

ASR/TTS 概念篇。聚焦問題：兩個方向的差異、CER 量什麼、本機怎麼跑 Cohere Transcribe 2。

## post-verify

- 模型事實來自官方 blog 與 HF 模型卡全文核對：2B/450M、Apache 2.0、14 語言含 Mandarin、word timestamps、verbatim/clean 模式、35 秒自動切塊、`audio_chunk_index` 用法、diarization 不支援（官方 Limitations 明列）。
- 本站實測數字：FLEURS 普通話 3 段（105 字）Nano CER 5.7%、2B CER 1.0%；61 分鐘錄音 94 秒（約 39×）；chunk bug 復現（193 字）與修復後完整 19,056 字；安裝指令與最小範例均為實際跑通版本。
- 英文 WER 4.39% 為 Cohere 官方宣稱，正文已標明是英文資料集、中文只有 3 段樣本，不外推。

## post-review

- 範圍遵守規劃卡：只講方向、C​ER 盲點與 ASR 本機使用；TTS 選型留給 order 2 之後，開頭已預告 CER 盲點（量→亮糾偏）作為通往 order 2 的橋。
- 流程圖四步與正文一致，steps 文字可獨立讀懂；圖只畫正文已寫明的資料流（說話→ASR→LLM→TTS→播放），無新增主張。
- 代码範例可直接複製：uv venv、git main 版 transformers、MPS device_map、chunk 修復參數都標明位置（坑在範例正下方說明，不另開章）。

## post-polish

- `check:tw`（中文版）：0 blocking；`check-process-leak` 中英兩版通過。
- flow-diagram 預覽：首版 actor/chip 形狀被判線穿文字，改 box 形狀（標籤入框）後中英兩版皆 ✓ no overlapping/clipped/tiny text，並已看過淺色桌面截圖。
- 英文版標籤加寬（w 170–190）後重跑預覽通過；flow 步驟文字兩版各自完整。
