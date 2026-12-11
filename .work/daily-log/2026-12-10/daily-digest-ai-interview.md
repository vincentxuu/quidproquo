本機補跑（雲端 routine 因用量上限未執行，見 Q-058）

產出：2026-12-10 AI Engineer 面試日練（星期四 LLM & Agent Engineering，權重全 1 無加練覆寫，series order 113），中英雙版各一，含 1 張 flow-diagram（三層診斷流程），練習題為 Perplexity 風格的 RAG 生產環境除錯題。

- toolDegradation: Groundlane 本身可用（web_search／web_fetch 皆成功並讀到原文），但其內部 provider 部分不可用（tavily unavailable；第二組查詢 tavily／brave／you 皆失敗，實際由 keenable 回結果）。未降級到 Groundlane 之外的 fallback 工具。
- 圖解：1 張 flow-diagram 放在「拆解思路」，中英兩版同座標只換文字；check:diagram-text 0 error，diagram-preview 中英皆 ✓（已看截圖；手機版右側框裁切與站上 12-09 既有 flow-diagram 同一慣例）。
- check:tw：0 blocking、0 to review。check:references（只跑本支兩檔）：OK 無問題。全站 check:references 的唯一 ERROR 是另一支 routine 進行中的 `2026-12-10-product-builder-interview-daily.md` 指向尚未產出的英文版，依補跑例外忽略。
- check:lang-parity：1 個 parity issue，同為上述 product-builder 英文版缺件（另一支 routine 進行中），本支中英配對完整，依例外忽略。全站另有 215 個既有 WARN，非本支引入。
- check:series-order：no blocking order issues（僅既有系列缺號 WARN）。check:no-emoji：pass。emoji:fix：轉換 0 檔。
- E5（git add／commit／push）依本次補跑指示跳過，未執行；成品留在 worktree 待主控批次 commit。
