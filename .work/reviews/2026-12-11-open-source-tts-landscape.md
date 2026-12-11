# 審稿紀錄：2026-12-11-open-source-tts-landscape（中文聲音製作 order 6），2026-12-11

2026 開源模型全景篇。聚焦問題：基準、授權、Mac 可行性三關過後，本機還剩哪幾個候選值得測。

## post-verify

- SEED-ZH 榜數字（Fish S2 0.54、MiniMax 0.83、OmniVoice 0.84/77.7、CosyVoice3.5 0.87/79.7、VoxCPM 0.93、VoxCPM2 0.97/79.5）來自 sota2 彙整 snippet，正文已標明是 ASR 聽寫錯誤率，並用本站 VoxCPM2 人耳結果對照（基準好、人耳錯）。
- 授權主張來自二手比較文（VoxCPM2/CosyVoice Apache 2.0、IndexTTS 中國版營收門檻），正文寫法為「以 repo/中文授權全文為準」的選型提醒，不冒充一手核實。
- Mac 現況為本站實測：Qwen3/VoxCPM2/Breeze MLX 已跑通；IndexTTS-2-fp16 與 mlx-audio 不相容為實際報錯（缺 xvector 參數）。
- OmniVoice/Kokoro 標「未測」，只列候選與理由（權重存在、體積小、基準在前列）。

## post-review

- 主脊是選型順序（授權→平台→基準），與 order 0 總覽表互補：總覽給結論，本篇給證據細節，不重複 order 2 的失敗實錄（只連回）。
- 數字密度集中在兩張表，正文敘述段每主張只留決定性數字，符合長文規則。
- 下一步動作具體：OmniVoice→IndexTTS2→Kokoro 的測試順序與驗收方式（聲調測試包）。

## post-polish

- check:tw、check-process-leak 通過（見驗證紀錄）。
- 來源分級寫進研究筆記（snippet/partial 分明），正文引用數字均帶對照條件（SEED 零樣本、2026 彙整）。
