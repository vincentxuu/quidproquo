# 審稿紀錄：2026-12-11-chinese-voice-generation-overview（中文聲音製作 order 0），2026-12-11

系列總覽篇。讀者問題：做中文聲音有哪幾條路、怎麼驗字準、額度怎麼分。主脊是決策（需求三分→九路線表→驗收方法→額度→我會怎麼選），不按工作過程排。

## post-verify

- 關鍵數字均來自本站實測並已對照原始紀錄：聲調測試 8 句（edge 8/8、設計聲音 8/8、VoxCPM2/Qwen3 複製人耳多錯）、CER 2.9–4.4% 的複製音檔、61 分鐘錄音 39× 轉寫速度、Gemini 免費額度 10 次/天/模型（API 429 原文）。
- `pnpm check:references`：0 error（全站既有 warnings 不計）。
- 內部連結目標（CS329Z Lecture 01、OpenClaw TTS 工具篇）路徑存在，已由 check:references 驗證。

## post-review

- 結構對照規劃表 order 0 範圍卡：地圖＋方法＋結論，未展開任一模型細節（各自連回後續篇的牌子在「後面八篇」段落明示，尚未上線的篇目不加假連結）。
- 覆蓋與偏誤：付費雲端 API 明示未測；NotebookLM 只有 lecture-01 一支樣本，結論只及於該樣本的台腔詞彙與形式，不外推所有 NotebookLM 中文輸出。
- 讀者動作具體到：「今晚就要旁白→edge＋發音表」「音色要喜歡→設計聲音」「快速摘要→NotebookLM」三個今晚可執行分支。

## post-polish

- `pnpm check:tw`：2 檔 0 blocking、0 to review。
- `check-process-leak`：中英兩版無輸出（通過）。
- register-scan：長句 0、但書密度 7%、引述 0；數字密度在系列路線段落較高（order 編號列舉），人工判讀為目錄性數字，保留；開頭模板句型「不是…而是…」已改掉。
