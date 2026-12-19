# 品味修煉競品／開源／社群掃描（2026-12-19）

工具：Groundlane web_search 四組查詢。讀取程度：✅ 全文/主體已讀；🟡 僅搜尋片段。

## 同主題內容（競品）

- ✅ Art Kreimer, What Product Taste Actually Is (2026-09-27) https://www.artkreimer.com/product_taste/ — 品味＝在使用者回報前預測候選方案是否有效；壓縮經驗；slop grenade（引 Lütke）。與本站 order 4 先答/判斷觀點接近，但無校準日誌工具面。
- ✅ Steamclock, Building Taste in the AI Era (2026-04-02) https://steamclock.com/blog/2026/04/building-taste — 品味＝辨識力；pattern library + librarian；研究優秀作品拆決策、群體 book club。
- ✅ Jeff Gothelf, Four Ways to Measure Judgment (2026-03-23) https://jeffgothelf.com/blog/you-can-quantify-cost-here-are-four-ways-to-measure-judgment — 4 維 rubric（1–3 分）讓判斷可見可教（Customer Evidence 等）；最接近「量化判斷」的競品框架。
- 🟡 Momoview (2026-05-19) 拆 product taste vs engineering taste + feedback loops。
- 🟡 Falkster, Taste Is the Last Moat (2026-06-02)；Productboard (2026-02-11) Why Product Judgment Matters；Pathmode (2026-06-19) Product Judgment Used to Live in Your Head；designative.info (2026-02-01) Taste Is the New Bottleneck。
- 已在池：Logan Lincoln (2026-01-07)、PostHog (2025-03-06)。

## 開源專案

- ✅ Warlockobama/decision-log https://github.com/Warlockobama/decision-log — 個人校準日誌 app（Next.js/SQLite）：強制機率、outside view、事前理由、Brier + calibration curve + ECE，純函數＋已知答案測試。直接對應本站 order 5 日誌。
- 🟡 edgardcham/huncho calibration docs — `calibrate(records)` 純函數：Brier vs base rate、reliability table。
- ✅ lorenzofamiglini/The-Forge-Protocol-Agent https://github.com/lorenzofamiglini/The-Forge-Protocol-Agent — anti-deskilling 框架（MIT）：Forge/Anvil/Crucible/Executor 四模式，人先做（Hounds）再看 AI；引 Cabitza 系列與 Dell'Acqua 2024。對應 order 4 先答。
- 🟡 fullo/claude-adversarial-thinking — Claude skill：Socratic + cognitive forcing。
- 論文線：Cognitive Forcing for AI writing plans (PACMHCI 2025, arXiv 2601.18033) — Assumptions CFF 降過度依賴不增負荷（片段）。

## 社群分享

- 🟡 HN: Taste in the age of AI and LLMs (2026-04-07, id 47677241) — 反方「effort 仍是 moat」有實作經驗回覆。
- 🟡 HN/dev.to: "Taste Is All That's Left" 410 分置頂（2026-08）+ dev.to 討論整理。
- 🟡 Anthropic TASTE benchmark (alignment.anthropic.com/2026/taste) — 測模型判斷研究提案 vs 人類偏好（92 pairs, 77% human agreement），屬評測競品非內容系列。

## 差異化空間

英文圈多為單篇論述或 rubric，無「框架（31 維度）→ 案例 → 公開校準對帳」的連載閉環；本站 order 4–5 的先答＋日誌與 decision-log/Forge 可互證並連結。中文圈未見同等系列（本次掃描無 zh-TW 競品命中，本站 order 1 為搜尋結果第一名，僅表示本次查詢範圍）。
