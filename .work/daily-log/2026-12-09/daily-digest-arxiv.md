# daily-digest-arxiv — 2026-12-09

本機補跑（雲端 routine 因用量上限未執行）。產出 3 篇 arxiv digest（中英雙版）：VerticalExploit（2612.08340）、I Told You Not To（2612.09551）、Remembering Is Not Being Right（2612.11030），主題「放在 Agent 看得到的地方，不等於它會照著做」。

- Layer A：最新批次為 12/9（週三）listing；12/8（週二）批次從未被篩過（12/8 run 用的是週一批次，12/9 雲端 run 沒跑），改用 arXiv API submittedDate 範圍補撈，三篇入選都出自週二批次。
- toolDegradation：Groundlane 正常（web_search 只有 exa 回應、brave/tavily unavailable；結果都早於時間窗，沒有新增候選）；arXiv listing/HTML 全文與 HF API 用 curl 直接讀官方來源；Semantic Scholar 對 curl 與 Groundlane web_fetch 都回 429，引用數未取得。
- 圖解：1 張長條圖（論文二，規則位置 vs 違反率），中英兩版座標相同。
- diagram-preview 已跑（本機有 Playwright chromium），中英兩版全部 ✓。
- check:lang-parity 有 4 筆缺英文版，都是其他 routine 同時在寫的 12-09 檔案（framework ×3、pricing ×1），不是本 routine 產出。
