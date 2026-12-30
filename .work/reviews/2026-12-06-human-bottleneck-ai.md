# Review: 2026-12-06-human-bottleneck-ai

## post-verify
- 事實／數字全數對照研究筆記 `.research/2026-12-06-human-bottleneck-ai.md`（五輪、42 來源）與 `.work/human-bottleneck-ai/evidence.md` 的 claim map；
- 已修：Bain 數字（+21/+91）與 Jellyfish（+56.1%）改寫規格後重核；Stripe 案例在文中明標「轉述、未獨立驗證」；
- 限制保留在正文：Chen & Stratton 為 working paper、Dell'Acqua 為 GPT-4 世代、Calabrese 用 gold explanations、Schroeder 為 crowdworkers、Autor 為 working paper、Keeling vendor 合作（未引其成本數字）、InsClaimBench/Geneva 未引入正文數字（保險田野 ⚪ 一句帶過）；
- He et al. CSJE 已併入 judge 段落，舊「接近人類」結論改為「引用時先問對比對象」。

## post-review
- 讀者問題：AI 產出變快後人為何成為瓶頸；看完能決定審核分級、judge/verifier 位置與不可放權的任務。結構依此排：證據 → 五位置 → 三種突破 → 他域同構 → 新瓶頸 → 操作階梯；
- 雙語 parity：zh/en 同結構、圖同座標只換文字；frontmatter type=deep-dive、tags 沿用既有（ai-agent/human-in-the-loop/code-review/llm-as-judge + reward-hacking）；
- 圖：flow-diagram 分級路由，中英 preview 均 ✓（desktop/dark/phone 截圖已目視；手機橫向捲動為站方 CSS min-width 500px 預期行為，同既有 RAG 文章）；
- check-process-leak 兩版 exit 0；check:references 0 errors；check:tw 0 blocking。

## post-polish
- register-scan：模板化轉折 2 處已改寫（「不是 X 而是 Y」）；長句 >90 字拆句 3 處；數字密度剩餘段落為證據本體（每段數字皆為讀者判斷所需並已刪去樣本數等次要數字），保留並在此說明；
- 英文術語密度集中在 judge 段（pairwise/benchmark/κ 為領域術語），已將 lightweight、部分 benchmark 中文化；
- 「怎麼做」段人工核對：最後一節 6 項皆為可執行動作（量佇列、分三層、審覆蓋、限縮 judge、早介入/逾時、拒絕回寫）。
