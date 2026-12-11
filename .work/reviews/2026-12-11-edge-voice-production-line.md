# 審稿紀錄：2026-12-11-edge-voice-production-line（中文聲音製作 order 5），2026-12-11

免費量產線篇。聚焦問題：不用額度怎麼穩定量產中文旁白，發音表與自動檢查如何運作。

## post-verify

- lexicon 條目逐字對照 `tools/lexicon.json` 實際內容（DSPy→D S P Y、RAG→Rag、CS329Z→CS 三二九 Z、教什麼→交什麼、量出來→良出來、重試→蟲試、審核→審合）。
- 對話版 CER 1.1%（7/656）來自本站 2026-12-10 實際生成 cs329z-dialogue-edge.mp3 的 asr sidecar；停頓秒數（0.45/0.3/0.25）對照 tts.py PAUSE 字典。
- 音高變體五支為實際生成並經使用者試聽（不喜歡、維持原音高），正文據實寫為「選原音高」而非宣稱變體較好。
- 字準結論（HsiaoChen 聲調測試 8/8）為使用者人耳驗證，非 CER 推論。

## post-review

- 結構：發音表兩類改寫→產線形狀（指令）→音高/語速邊界→新增詞條驗證流程；每個建議都有可執行步驟。
- 明確切割：ASR 自動檢查定位為迴歸警報，不冒充字準證明（與 order 1/2 的教訓一致）。
- 還原機制的失敗模式（同音字誤換）寫進限制節，不是只講理想路徑。

## post-polish

- check:tw、check-process-leak 通過；台灣用語掃描 0 blocking。
- 指令範例為本機實際跑通版本（edge dialogue 已生成 175.4s 成品）。
