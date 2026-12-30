# 審稿紀錄：2026-12-11-finetune-your-own-voice（中文聲音製作 order 8），2026-12-11

微調自己聲音篇（系列收尾）。聚焦問題：零樣本失敗後，訓練自己聲音的完整路徑、資料與平台成本、驗收方法。

## post-verify

- 官方主張逐項對照 repo 原文：few-shot「just 1 minute of training data」、zero-shot 5 秒範例、WebUI 六步流程（切片→降噪選配→ASR→校稿→訓練）、`.list` 格式 `vocal_path|speaker|language|text`。
- macOS 警告為官方原文轉述：Mac GPU 訓練品質顯著低於其他裝置、目前以 CPU 為主（M4 CPU 推理 RTF 0.526 為官方數據）；安裝參數 MPS|CPU 亦照官方頁面。
- 授權句未驗證部分已移除（初稿寫主 repo 為 MIT，查證後無憑據，改為「各自獨立文件」）。
- 本站未實作在正文開頭與限制節雙重明示；5–10 分鐘建議為本站從 order 3 量測外推，正文標明非廠商數字。

## post-review

- 主脊接 order 2 的失敗結論（微調補的是聲調映射缺口）與 order 3 的錄音規格（加嚴三點），收尾回扣 order 0 總覽的驗證原則。
- 驗收設計與前面各篇一致：held-out 聲調測試句、不進訓練集、先字準後音色。
- 授權邊界段落明確否決拿他人聲音微調，與 order 2 的授權提醒一致。

## post-polish

- check:tw、check-process-leak 通過（見驗證紀錄）。
- 官方 repo 連結為一手來源；站內連結（order 0/2/3）路徑均已存在。
