# 審稿紀錄：2026-12-14-llm-auto-model-products（zh-TW＋en）

系列：llm-auto-model-routing，order 1。審稿日期 2026-12-14。

## post-verify

- 十家產品的訊號、控制、揭露、計價、effort 都在 2026-12-14 重查官方頁正文：原句與工具紀錄見 `.work/2026-12-14-llm-auto-model-products/recheck-a.md`、`recheck-b.md`，矩陣判定依據見同目錄 `evidence.md`。
- 交稿前逐條對照 recheck 原句，修了：
  - Claude Code 安全 fallback：原寫「改用 fallback 模型重跑」，文件是「After a fallback, the session continues on the fallback model」→ 改成之後整個工作階段留在 fallback 模型。
  - ChatGPT 2026-03-17：原寫「Auto 從預設退成開關」，原文只說移到 Configure、上一段對話是 Auto 時預設開啟 → 改成「移進 Configure，變成開關」。
  - 開頭結論原只列 OpenRouter、Copilot 三欄全有，漏了百煉（限制＋揭露＋暫不收費）→ 補上。
- 74%（OpenRouter Auto Code）標「廠商自述」並寫明對照 Opus 5.5 high effort、五個自選基準；Bedrock「up to 30%」標廠商自述、無條件；Grok Build Intelligence「20–30%」未寫進正文。
- 研究筆記 §8 已推翻的說法未出現：OpenRouter 依 7 日花費只寫成 8 月版；Not Diamond 只寫成 2025-01 測試；Claude Code 無用量門檻降級；Codex 無 Auto（issue 仍 open）。
- 不一致的官方說法照實寫出：Gemini 兩頁、Bedrock 支援表 vs 定價頁。
- 部分讀取：Kiro reasoning effort 頁前段 → 正文寫「文件沒寫」，矩陣空心；Foundry how-it-works 只讀相關段，正文未引用。

## post-review

- 機械檢查：`check:diagram-geometry`、`check:diagram-text` 中英 0 錯誤；`diagram-preview` 淺色、深色、375px 三張截圖都看過。`check-process-leak`、`check:tw` 無 blocking（「智能」三處都是百煉、火山方舟的產品名，保留）。
- frontmatter：series name 用登錄名、order 1；tags 6 個沿用既有 `llm-routing`、`model-routing`、`openrouter`、`coding-agent`、`cost-optimization`；tldr 有具體數字（六家揭露）與行動建議，無自指、否定式對比。
- 結構：結論先行 → 選案與偏誤 → 四欄定義（斷崖 0→1：每欄一句定義，快取只預告並指向 order 6）→ 矩陣 → 逐家 → 撤回時間線 → 透明度／治理 → 對照組 → 修 bug 情境表 → 檢查清單 → 自我檢查附答案 → 接 order 2 段（斷崖 1→2：第一版不需要資料）。
- 主圖：能力矩陣，三級符號、正向命名、焦點欄 accent band、底部圖例與圖內符號雙向一致；caption 說明空心包含「文件沒寫」，不把未記載畫成「沒有」。
- 既有文章只連結：OpenRouter、Cursor CLI、Agent CLI 訂閱比較、coding agent model catalog、GPT 家族；未重寫內容。
- 修了：原「order 2」連結指向 order 0（order 2 尚未存在）→ 改為不連結文字。EN 圖例「Legend」與第一個圓點太近 → 右移圖例項目。

## post-polish

- register-scan：長句 30 句（多數是英文原句引用撐長，保留）；開頭 125 字長句與 ChatGPT 現況段 98 字長句拆開。模板化轉折 0。數字密度高的段落是時間線與 OpenRouter 三代說明，數字是內容本身，保留。
- phrase ledger：模板化轉折、台灣用語、標題分類語氣都 0 命中。
- 英文術語密度 14 次，多為產品官方 UI 標籤與原句引用（Smart model selection、Settings > Usage limits、Grok Build Router），依規則保留。
