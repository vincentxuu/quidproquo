# 審稿紀錄：2026-12-11-notebooklm-style-summaries（中文聲音製作 order 7），2026-12-11

NotebookLM 式摘要與替代品篇。聚焦問題：託管生成器的產品形態、同類替代品有哪些、與自建雙人管線差在哪。

## post-verify

- lecture-01 數據來自本站實測：25.3 分鐘、44.1kHz 單聲道 48kbps、轉寫約 8,500 字、語速約 5.6 字/秒；台腔詞彙以程式/軟體/行事曆等實際出現次數核對（程式 11 次），無軟件/視頻/信息。
- 內容弧線來自完整轉寫逐段閱讀（開場研究發現→記憶模組→隱私案例→阿諛奉承），不是只看開頭。
- 替代品功能對照來自 Podcastify/Jellypod 比較文（partial 讀取）與 Open Notebook 官方 docs（podcasts-explained 段落）；Podcastify 文的利益揭露已在正文標明，排名結論已降權。
- 站內口音 A/B 研究的結論（3.8 世代幾乎不理語系設定）來自既有 judge-results 判讀檔，正文標明是站內研究而非 NotebookLM 官方說法。

## post-review

- 結構：lecture-01 拆解→替代品地圖→怎麼選→限制；與 order 4 的分工是「託管代工 vs 自建管線」，開頭已預告，只連回不重複 API 細節。
- 中文缺口誠實標示：託管替代品 zh-TW 未驗證、自架中文取決於 provider，不把英文頁面功能表當中文可用性。
- 讀者動作明確：快速摘要用 NotebookLM、要發布用託管替代品（先驗中文）、要全控用自建。

## post-polish

- check:tw、check-process-leak 通過；「這一啟篇」「Standford」等錯字已在寫後掃描修正。
- lecture-01 證據（轉寫檔）存在 Downloads，本機路徑不進正文。

## 後續修正（2026-12-11）

- 補「自己做一支：NotebookLM 操作步驟」一節（中英同步）：來源→工作室自訂（格式/提示詞/語言）→生成試聽→下載 MP3→台腔詞彙與聲調驗收；步驟來自站內口音測試 README 程序與 lecture-01 實測規格，未驗證的選項細節（如格式清單全稱）未寫入。
