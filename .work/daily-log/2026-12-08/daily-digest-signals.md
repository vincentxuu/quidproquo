# daily-digest-signals 2026-12-08

- 數量：7 則（< 10）。原因混合：(a) 搜尋工具降級——Groundlane 的 brave/tavily 常不可用，多半走 you.com keyless / exa；(b) 本次 run 只直讀了約 8 個官方 blog 列表頁（anthropic、openai、deepmind、HF、cloudflare、the-decoder 等），沒有跑完 official-blog-urls.md 的約 75 個，屬覆蓋不足，不是「查過了合格的只有這些」。anthropic.com/news、deepmind.google/blog 抓回空內容或亂碼。
- toolDegradation: node_modules 一開始沒裝，competitor-feeds 失敗；已 `pnpm install --frozen-lockfile` 後正常（17/17 feeds）。
- 8 組區域查詢都有跑；區域 signals 只收 RBI（南亞）、新加坡（東南亞）。其他區域候選（Brazil 2.3B reais 算力、Qatar 晶片、韓國採購、南非金融監管諮詢）沒追到一手來源，未收。
- source-dates：sig-001/005/006 為 HTTP 403（fetch-failed），日期以 Groundlane 抓到的頁面 metadata 為準。
- 排除：Google A2UI 1.0、Cognition Devin Red Teaming 只找到 C 級來源；MedGemma 2（12-03）、AWS Greenlight（12-01）、AG2 CVE（11-22/12-02）超過 48 小時。
- sig-003 Viktor 未找到官方公告，summary 已註明據報導。
