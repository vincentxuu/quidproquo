# daily-digest-signals — 2026-12-10

本機補跑（雲端 routine 因用量上限未執行）。產出 `src/data/daily-signals/2026-12-10.json`：27 則 signals（全部 dateConfidence verified、relevance ≥ 0.55、未交叉驗證 9 則占比 33%），已追加 seen-signal-urls.txt。

- 競品快照：`node scripts/competitor-feeds.mjs collect --date 2026-12-10 --hours 48` 抓到 17/17 feeds 共 526 則；compare 產出 `.work/competitor-feeds/2026-12-10.compare.{md,json}`。compare 列出的漏報候選中補入 Black Forest Labs 收購 Mimic Robotics 與 Anthropic 加密研究阻擋兩則，其餘（如 Tacit Labs 融資）已在 funding routine 記錄為淘汰／留待隔天。
- check-sources：✅ 無問題（官方網域待補：ideogram，不擋）。修正前兩處：pricing-change 主來源改 Perplexity 官方文件頁、Exa 主來源改官方公告（原 TechCrunch 為 C 級）。
- 本次補跑的掃描範圍較常規縮小：以今日已查證的 Stage 1 事件 + 5 組 Groundlane 廣域查詢（enterprise/regulation/model/Taiwan/MCP）組成，未逐一官方 blog 直讀（第二層），相關缺口已在 compare 漏報清單留痕。
