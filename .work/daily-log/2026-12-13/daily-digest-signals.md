# daily-digest-signals 2026-12-13

- 數量：13 則（<10 則門檻之上）。原因：查過了，48h 內有一手來源且合格的就這些；非工具降級造成。
- toolDegradation：
  - 環境缺 `opencc-js`，先跑 `pnpm install --frozen-lockfile` 才能執行 competitor-feeds（17/17 來源成功）。
  - Groundlane `web_search` 多次回報 brave/you/tavily unavailable，由 keenable / exa 接手，未走到 fallback 鏈下一層。
  - Groundlane `web_fetch`：openai.com/news 與 politico.com 逾時（60s）；anthropic.com/news、huggingface.co/blog 只回極少內容（JS 渲染）；deepmind.google/blog 回亂碼壓縮內容；midjourney.com/updates 渲染後無文字。
- 覆蓋缺口（誠實記錄）：第二層約 75 個官方 blog 列表頁**沒有逐一抓**，只抓了 anthropic / openai / deepmind / HF blog / Cloudflare / LangChain 及 GitHub release，其餘靠廣域 + 區域搜尋與參考源快照補。下一次若要補，先處理 JS 渲染頁的抓取方式。
- 區域矩陣 8 組皆已查：東亞（Naver Bird 收錄）、東南亞（0，僅市場行情與舊聞）、南亞（MeitY 草案、Oolka 收錄；RBI RAAI 昨日已收）、歐洲（0，EU 項目皆 12/8 以前）、中東（0，UAE decree-law 12/8 已過 48h）、非洲（0，南非銀行保險諮詢、Kairo 僅 C 級來源）、拉美（Cade 收錄）、大洋洲（MYEFO 收錄）。
- 剔除（超過 48h）：Zscaler Cairn（12/9）、UK AISI best practices（12/10）、Google AI Ultra 第三方 coding agents（12/9）、Molmo 3（12/3）、Meta Muse 澳洲（12/10）。
- 剔除（無一手來源）：DeepSeek Harness v0.3.0-alpha.1（僅頭條號）、Agenta CVE-2026-150261（影響小）、F5 BIG-IP AI Guardrails（事件日期 12/8-9）。
- 漏報候選（compare.md 20 條）逐條看過：AlphaFold Kinome、Black Forest Labs 收購 mimic（12/10）、Conduct $100M（12/10）、Chainalysis 收購 Gen Labs（僅 CTech 轉述，無一手）皆未收，原因為日期或來源。
- source-dates：無 mismatch / stale；3 則 fetch-failed（PDF、403）、3 則 GitHub/docs 頁無 metadata，日期由搜尋 metadata 或頁面內文確認；MYEFO 與 Oolka 標 unverified。
