# daily-digest-signals 2026-12-14

- 數量：7 則（< 10）。原因分兩類：
  - 查過了、合格的就這些：多數 12/12–12/13 的候選經查在 48h 外（Runlayer $90M 12/10、Formal $35M 12/8、Zyphra 12/10、Cloudflare Clef 2 12/11、Gemini agent 擴張 12/9、Muse 香港 12/10、Careem 12/9、Molmo 3 12/3、Nanbeige4.3-3B 頁面日期 12/10、GPT-6.3 Astra 12/11）或已在 seen（Trajectory、Anthropic policy、Runlayer）而剔除。
  - 覆蓋不足（要修）：第二層官方 blog 直讀只做約 25 個列表頁（Anthropic、DeepMind、HF blog、AWS、Cloudflare、Mistral、Cursor、The Decoder、Simon Willison、Qwen HF 等），沒有逐一跑完約 75 個。Anthropic /news 與 DeepMind /blog 回傳空內容（JS 渲染，內容被抽取器移除），OpenAI /news 被 browser-challenge 擋，GAO 403。下一次 run 應對這幾個改用 render=always 或 fallback 鏈。
- toolDegradation：Groundlane 搜尋後端多次 `brave/tavily/serpapi/you/linkup unavailable`，由 keenable public endpoint 與 brave 補位，搜尋可用；web_fetch 對 openai.com、gao.gov 失敗（未走完 fallback 鏈）。
- 區域矩陣 8 組都查了：東亞（收 sig-003、sig-004）、中東（sig-002）、大洋洲（sig-006）；東南亞（馬來西亞 AI 行動計畫只見 12/13 評論稿，計畫本身早於窗口）、南亞（RBI RAAI 已在 seen）、歐洲（BayLDA FAQ 11 月、CoE 指引 10 月，日期過舊）、非洲（Africa AI Governance Summit 12/14 才開）、拉美（Cade 12/11、智利法案修正案日期不明）0 筆為查無窗口內合格事件，不是漏搜。
- competitor-feeds：17/17 來源成功（collect 前需 `pnpm install --frozen-lockfile`，環境一開始缺 opencc-js）。compare 的 19 個漏報候選已看過：多為非 agent 生態（Apple 路線圖、ERCOT 等）、日期已過（Gemini agent 12/9），補收 OpenAI 數學手稿（sig-007）；Tracebit「遊戲誘餌」研究（BleepingComputer 12/12）無一手來源、未收。
- check-sources 0 問題；source-dates 無 mismatch/stale；sig-001（ToI 403）與 sig-007（GitHub anchor 無 metadata）為 fetch-failed/not-found，日期以文內明確日期為準。
- 設定變更：`scripts/config/official-domains.json` 的 aleph-alpha 補 `huggingface.co/aleph-alpha`（HF 組織頁為 Aleph Alpha 官方，模型卡自述為 Aleph Alpha 發佈並列出 EU GPAI Code 簽署）。
