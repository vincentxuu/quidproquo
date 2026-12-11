# 審稿紀錄：2026-12-11-voice-cloning-tone-errors（中文聲音製作 order 2），2026-12-11

零樣本複製失敗實錄篇。聚焦問題：三種參考音的複製為什麼字不準，CER 為何量不到。

## post-verify

- 三組實測數字來自本站原始紀錄：VoxCPM2 自聲參考 CER 3.7%（人耳工程咖/亮出來/從事）、Qwen3 Base 同參考 CER 4.4%（纪念/LearnTrain）、VoxCPM2 NotebookLM 男主播參考 CER 4.4%（工程咖/作又/寫了）；聲調測試包兩組模型皆人耳多錯，edge 與設計聲音 8/8 為使用者親耳驗證。
- SEED-TTS-Eval 數字（VoxCPM2 0.97%）來自 sota2 彙整（snippet），正文已標明是 ASR 轉寫錯誤率、非發音正確率，不冒充一手核實。
- `pnpm check:references` 0 error；站內連結（order 1）目標存在。

## post-review

- 結構：三組對照表→CER 盲點→兩種機制→值得試的條件→可照抄的驗證步驟，主脊單一（判決順序）。
- 範圍邊界明示：結論只及本機 MLX 版兩模型；雲端 GPU 原版未測，指向 order 6；NotebookLM 主播複製已標授權問題。
- 每個建議有具體動作：聲調測試包四步驟（含不要先看轉寫）。

## post-polish

- check:tw、check-process-leak 通過（見驗證鏈紀錄）。
- 開頭「不是…而是…」句型已避開；數字密度集中在對照表，屬判準數字，保留。
