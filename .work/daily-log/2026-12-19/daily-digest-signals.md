產出 16 則 signals（2026-12-19，台北日期；排程在 UTC 12-18 19:33 觸發）。

例外：
- 第二層官方 blog 直讀只做了抽樣（Anthropic、OpenAI、DeepMind、Mistral、Meta、HF、LangChain、Cursor、xAI 與幾個一手頁），沒有逐一跑完約 75 個列表頁。Anthropic/DeepMind/HF/Meta 列表頁抽取失敗或內容過舊（DeepMind 回亂碼壓縮內容）。其餘 blog 與 HF/GitHub 動態未掃。
- 第一層 9 組廣域、第三層 8 組區域、3 組社群查詢皆有跑。歐洲、中東、非洲、拉美、大洋洲查過，沒有 48 小時內合格事件（UAE 政府 AI 法令 12/8、DFSA 12/11、澳洲總理 12/14 皆過期；SoftBank/Grab/PETROS 為 11/9 舊聞）。
- 搜尋層級：Groundlane web_search 可用，實際由 keenable / you / serpapi 供應（tavily、brave、linkup 偶爾 unavailable）。部分 web_fetch 因 proxy 中斷失敗一次（GitHub release 重試成功）。無降級到下一層。
- 查證後剔除：Flapping Airplanes $1B（10/21 舊聞）、Rogo $400M（12/10）、Vite CVE-2026-140097 利用（12/13–14）、EU Article 50 指引（7/20 發佈）。
- sig-008、sig-014、sig-015 為 dateConfidence=unverified（頁面無日期 metadata，日期取自參考源當日報導）。
- source-dates：sig-009/010/011/012 抓取 403、sig-006/008 無 metadata；日期以搜尋結果內文日期線（press release / Reuters dateline）確認。
- 沒追的漏報候選（compare.md 35 條）：Anthropic–Arm MHS（12/16，超時窗）、Perplexity for Engineering（頁面逾時未讀到）、Meta Muse realtime voice、Lutnick 晶片 brick 規定、Anthropic UK 財報等；未逐條評估。
