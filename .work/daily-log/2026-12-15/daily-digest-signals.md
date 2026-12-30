# daily-digest-signals 2026-12-15

- 收錄 11 則（< 10 的門檻邊緣）。原因：查過了，48 小時內合格的就這些，非工具降級；多數候選（Dify 1.21、OpenHands 1.54、LangSmith Tool Gateway、IBM agent identity、UK Agentic Security Unit、Search Live、GPT-6.3 Astra、Muse EU）發佈日超過 48 小時或已收錄，剔除。
- toolDegradation：Groundlane `web_search` 的 provider 多數回 unavailable，僅 keenable／brave／you 可用；第二層約 75 個官方 blog 列表頁未逐一直讀（只直讀 openai/google/anthropic/deepseek/HF/GitHub release 等驗證用頁面），Anthropic newsroom 頁抽不到內容。這是覆蓋缺口，下次要補跑第二層。
- Bloomberg、Guardian、Reuters/CNA、Kenyan Wall Street 對 source-dates 回 403（fetch-failed），日期取自搜尋結果與直讀 metadata。sig-007 的 Bloomberg 內文讀不到，摘要取自搜尋摘要。
- sig-002 DeepSeek 1214：官方 API changelog 未能開啟，平行 tool call 與價格不變取自二手報導，已在 summary 標註；crossValidated=false。
- sig-009 肯亞央行：未找到央行原文，僅單一在地媒體。
- 競品快照 17/17 成功。compare 的漏報候選逐條看過：Search Live（12-10 舊）、Nano Banana 3（已收錄）、其餘為消費性產品或非 AI 直接相關；Claude widgets 已補收。
- 環境：node_modules 原本不存在，跑了 `pnpm install --frozen-lockfile` 才能執行 competitor-feeds。
