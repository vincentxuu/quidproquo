產出 2026-11-30 arxiv digest（zh-TW + en），主題「agent 皮下結構：context 誰管、subagent 增益來源、失敗記憶該不該留」，入選 3 篇：2611.34147（NVIDIA, context API）、2611.33893（UIUC, 並行 subagent 實證）、2611.33612（Microsoft, dual-polarity memory）。

例外與備註：

- arXiv 因美國感恩節假期自 2026-11-27 起暫停公告，週五-週日皆無新批次，截稿時仍沿用 Thu 26 Nov 批次；本輪在同一批次中繼續挖掘前幾輪未篩選過的候選，並以 Layer C 撈回 2611.34147（第三天 watch carried forward）。
- 候選池 127 篇中有 23 篇過 topic gate，其中 3 篇入選、1 篇（2611.34147）為 watch 轉 selected、其餘 19 篇標 watch/stronger-competitor 留待後續複評；100 篇 off-topic 用標題關鍵字快速分類，未逐篇讀全文。
- diagram-preview 未跑：無瀏覽器（/opt/pw-browsers 缺 chrome-headless-shell），check:diagram-geometry 與 check:diagram-text 皆已過（zh-TW、en 各 0 錯誤）。
- 未使用 Groundlane MCP（本次工具清單未配置該 connector token），改用直接 HTTP 存取 arXiv API / Semantic Scholar API / HuggingFace API（均為有公開 API 的結構化來源，依 skill 的工具優先順序表屬於可直接呼叫、不經搜尋工具的類別），未降級到 keenable/you.com 等 fallback。
