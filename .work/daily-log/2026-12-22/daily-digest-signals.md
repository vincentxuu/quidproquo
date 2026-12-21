# daily-digest-signals 2026-12-22

- 數量：11 則。這一輪的覆蓋比 SKILL 規定的少，不能算「查過了，今天合格的就這些」。
- toolDegradation：第二層官方 blog 直讀（約 75 個 `web_fetch` 列表頁）沒有逐一跑。這一輪改用 Groundlane `web_search`（9 廣域 + 8 區域 + 社群）加 competitor-feeds 快照找候選，再對候選的一手頁面做 `web_fetch` 驗證。官方 blog 有新文章但搜尋與參考源都沒帶到的，可能漏掉。
- 社群查詢：HN 與 r/LocalLLaMA 的 `site:` 查詢回傳的都是舊文章或不相關結果，沒有產出信號。
- Groundlane 搜尋警告：tavily、brave、exa、linkup 多次回報 unavailable，實際由 you.com、keenable 供應結果。
- 起始環境：`opencc-js` 沒安裝，competitor-feeds 啟動失敗；跑了 `pnpm install --frozen-lockfile` 後恢復，未改動 lockfile。
- competitor-feeds：17/17 來源可連線。africa-ai、latent-ainews 在時間窗內 0 筆。
- source-dates：5 ok、0 mismatch、0 stale。sig-007（Business Insider）與 sig-008（Perplexity）回 HTTP 403，改靠 Groundlane 讀到的頁面確認日期。sig-002、sig-003、sig-004、sig-010 頁面沒有可讀 metadata。其中 sig-002（頁面內文寫明 12/20 首發）與 sig-004（州長新聞稿與多家報導皆為 12/20）已記為 verified，sig-003、sig-010 維持 unverified。
- 未收錄：Gemini agent／Gemini Live agent（官方發佈日 12/14）、Anthropic 擴大 AI 研究安全措施（12/18）、Grok Build Mac VM（12/17）、Emirates NBD 代理購物控制（12/14）、Anthropic 七項防禦專案（12/18），發佈日都超過 48 小時。
- 漏報候選（compare.md）38 條，大多是 newsletter 的連結或非 AI 事件。已處理：參議院晶片出口管制包（補收為 sig-011）、GPT-Ada 遊戲開發頁（併入 sig-003 同一事件，未另立）。未處理：Desert Ant Labs €21M 種子輪（只有 Fortune 單一來源，沒找到一手）、Amazon × Instinct 代理購物（未驗證頁面）。
- 區域覆蓋：8 組區域查詢都跑過。收錄首爾 DALPHA A 輪（東亞）。其他區域沒有 48 小時內來源可靠的合格事件（東南亞、南亞、歐洲、中東、非洲、拉丁美洲、大洋洲多為舊聞、評論或 SEO 轉載）。EU AI Act 12/20 執法的報導只有轉載站，未找到 Commission 官方頁，沒收。
- 官方網域待補：check-sources 無輸出，無待補項目。
