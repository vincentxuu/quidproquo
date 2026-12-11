# 審稿紀錄：2026-12-11-gemini-designed-voices-dialogue（中文聲音製作 order 4），2026-12-11

設計聲音與原生雙人模式篇。聚焦問題：不用複製，怎麼得到一支字準又喜歡的聲音，額度怎麼用最省。

## post-verify

- 設計流程來自本站實測：test-clear-male（voice_4mrwmgo07lil）以省略 model 欄位的設計呼叫建立成功；帶 model=gemini-3.8-flash-lite-tts 時 API 回 400 並明示省略 model 的修法，已對照原文修改 `gemini_tts.design_voice`。
- 聲調 8/8 全對為使用者人耳驗證（2026-12-10）；單人合成路徑已實測生成測試句 8 支。
- 雙人模式請求格式來自官方文件 multi-speaker 章節（speakers 物件＋逐輪 speech_metadata annotation），程式已實作並通過語法/CLI 檢查；端到端生成在交稿時尚未驗收（免費額度 10 次/天，2026-12-11 16:00 台灣時間重置後第一次請求驗收），正文限制節已明示，不冒充已測。
- 額度數字來自 API 429 原文（limit: 10 requests per day）。

## post-review

- 主脊：設計流程→雙人模式→額度經濟學→用法；與 order 2 的文案分工明確（order 2 講複製為何失敗，本篇講替代路徑），開頭一句接回。
- 程式碼片段為本站實際上線的請求形狀簡化版（省略錯誤處理），與 `gemini_tts.synth_dialogue` 一致。
- 待驗證項已在正文標明，沒有把「已實作」寫成「已驗證」。

## post-polish

- check:tw、check-process-leak 通過；register-scan 指標見驗證紀錄。
- 官方文件引述僅轉述格式要點，不整段引文。

## 後續驗證（2026-12-11 晚，額度重置後）

- 原生雙人模式端到端生成成功：10 輪腳本（656 字）以 lite 一次請求生成 `cs329z-dialogue-gemini-multi.wav`（126 秒），自動 ASR CER 1.4% PASS；轉寫一處疑點（71頁投影片→71頁同一篇）已寫入正文。
- 正文兩處「待驗證」表述已同步改為已驗證狀態。
