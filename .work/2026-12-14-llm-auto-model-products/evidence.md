# evidence：2026-12-14-llm-auto-model-products

重查日期：2026-12-14。逐家原句、讀取工具與跟研究筆記的差異在同目錄 `recheck-a.md`（ChatGPT、Gemini、Copilot、Grok Build、Claude Code、Codex）與 `recheck-b.md`（OpenRouter、Foundry、Bedrock、AgentCore、Windsurf/Devin、Kiro、百煉、火山方舟、Not Diamond）。本檔只記正文用到但不在那兩份的部分，以及寫作時的判斷。

## 另外讀的來源

- OpenRouter router benchmarks（https://openrouter.ai/benchmarks/routers ）：Exa `web_fetch_exa` 讀到正文，頁面寫最後一次跑在 2026-12-11。Auto Code 品質 9.8、$1.64/task；Claude Opus 5.5 (high) 9.1、$6.43/task（→ 約 74% 便宜，對上公告的 74%）；Auto (Medium) 9.3、$0.58。正文只寫「對照的是 Opus 5.5 high effort，數據在 benchmark 頁」，不複製分數。

## 矩陣判定依據（○ 含「文件沒寫」）

| 產品 | 可限制候選 | 揭露 | 同時選 effort | 不另收路由費 |
|---|---|---|---|---|
| ChatGPT | ○ 無 | ○ 說明頁沒寫自動加思考是否標示 | ● Higher intelligence 自動加思考 | ● 訂閱額度 |
| Gemini | ○ 無 | ● 官方社群公告（Google 員工 2026-10-13） | ● 18648722 原句 | ● |
| Copilot | ● 管理員政策 | ● hover／Fusion 逐步 | ◐ Fusion 有、Auto 文件沒寫 | ● 9 折／7 折 |
| Grok Build | ◐ 只能封鎖模型，不能挑候選 | ◐ 預設隱藏，管理員可 Displayed | ○ 沒提 | ● Token Rate 直接選第三方模型也收，不算路由費 |
| Windsurf | ◐ 受團隊模型限制，不能自選 | ○ 沒寫 | ○ 沒寫 | ● 固定費率 |
| Kiro | ○ 會繞過核准清單 | ○ 只在 fallback 時寫 | ○ 沒寫 | ● 1.0x |
| OpenRouter | ● allowed_models hard | ● model 欄位＋metadata | ● | ● |
| Foundry | ● 模型子集 | ● model 欄位 | ○ 只轉送 | ○ $0.14/1M input（Global） |
| Bedrock | ● 兩個模型由你選 | ● | ○ | ○ $1/1,000 requests |
| 百煉 | ● 備選集 | ● model 欄位 | ○ 只篩候選 | ● 暫不收費 |

## 讀不到／部分讀取（正文處理）

- ChatGPT release notes：頁面長，用 grep 讀相關條目，原句都對到；正文只引條目原句。
- Foundry how-it-works：只讀相關段（`model_selection_details`）；正文沒有用到這頁。
- Kiro reasoning effort 頁前段：讀不到前段，正文寫「文件沒寫 Auto 會選 effort」並在矩陣標空心（○＝沒有或文件未寫）。
- Gemini 兩頁說法不一致：正文寫出兩種說法並說明哪個較新、怎麼自己確認。
- Bedrock 支援表 vs 定價頁不一致：正文寫出並建議建立前在主控台確認。
- 🔎 只當補充、正文未用：Copilot 2026-06-17／09-30／10-14 changelog、第三方「折扣延長」說法。

## 刻意不寫（研究筆記 §8 已推翻）

OpenRouter 現行依 7 日花費（正文明寫那是 8 月版）、Not Diamond 為現役驅動、Claude Code 有用量門檻自動降級、Codex 有 Auto。

## 渲染檢查

`scripts/diagram-preview.ts` 淺色、深色、375px 三張截圖都看過（中英各一張圖）。本機 Playwright 版本要的 chromium_headless_shell-1208 不在快取，暫時建 symlink 指向 1259 跑完後移除。
