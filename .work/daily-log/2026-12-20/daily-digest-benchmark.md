本次產出：CursorBench 4.1 第 1 名易主（GPT-6.3 Astra Max 67.7% 登頂，Gemini 4 Neon 65.4% 退居第二），產出中英雙版 benchmark 異動報導並更新 benchmark-snapshot.json；SWE-bench Verified 與 Arena Agent Index 無異動，未額外報導。

例外：
- toolDegradation：無。Groundlane web_search/web_fetch 正常（ok=true，Cursor 官方頁面與 BenchLM 摘要均已抓取），未降級。
- 圖解：無適合段落。排名變化以表格呈現，其餘為文字分析，無架構／流程／多步驟段落，未畫 diagram。
- check:references：2 檔 0 WARN，已通過。
- check:lang-parity：0 issue，已通過。
- check:tw / check:series-order：僅既有文章 WARN，新檔無 ERROR。
