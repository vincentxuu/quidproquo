# daily-digest-signals 2026-12-16

- 數量：10 則（< 10 的門檻邊緣，但這次主因是掃描不完整，不是淡日）。
- **掃描不完整（要修的問題）**：第二層官方 blog 直讀約 75 個列表頁，這次只讀了 13 個（OpenAI、Anthropic、DeepMind、Mistral、HF blog、Cloudflare、Cursor、LangChain、The Decoder、Simon Willison 等）；其餘 HF/GitHub 組織頁、中國大廠、VC/媒體列表頁未抓。原因：單次 session 的 context 成本；沒有降級或來源掛掉。下一次要把第二層分批跑完。
- 第一層 9 查、區域矩陣 8 組、社群 3 查都實際查過。社群的 3 查（HN/Reddit）只回舊文，0 筆。非洲、拉美、歐洲、大洋洲 48 小時內沒找到來源可靠的 AI 事件（Tuner $1.5M、Halter 非 agent、Chile/Argentina 只有 C 級來源，皆未收）。
- toolDegradation：Groundlane `web_search` 多個 provider（tavily/brave/you/serpapi）間歇 unavailable，由其餘 provider 補上；deepmind.google/blog 回傳壓縮亂碼，沒取得內容；anthropic.com/news 只回 stub。
- competitor-feeds：17/17 來源成功；compare 0 則先重查，37 個漏報候選已看過，補了 Claude Auto router、ChatGPT Chat+Work、Nvidia 中國出貨暫停。未補（找不到一手來源或不符範圍）：Perplexity 新融資（TechCrunch 連結 404）、Google Lyria 4／Nano Banana 3、Kling 4.5 Preview、Seed3D 3.0、Nemotron 3.5 Decision、Trump G20 談話。這些下次可補查。
- source-dates 例外：sig-001（Skydive）頁面 metadata 寫 2026-09-03 而被標 stale。頁面內文寫「rolling out today」並引用 GPT-6 模型家族，Inc、Invezz、VentureBeat 都說 12-14（週一）宣布，判斷 metadata 是舊模板日期，保留並把 dateConfidence 設為 unverified。sig-004/sig-009 頁面無日期 metadata；sig-005 抓取 403（日期以自己 fetch 到的 publishedAt 為準）。
- sig-006 日期依頁面 time 改為 2026-12-16（搜尋結果寫 12-14）。
- 未收：Goodfire $200M C 輪（只找到 tokenpost 單一來源）、Oolka $45M B 輪（官方公告 12-10，超過 48 小時）、ADGM AI 治理討論文件（只有 AI 代筆的 Datatech Times，無一手來源）。
- 「官方網域待補」：無。
