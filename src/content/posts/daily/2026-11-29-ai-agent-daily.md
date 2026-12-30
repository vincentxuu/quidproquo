---
title: "AI 日報 — 2026-11-29"
date: 2026-11-29
type: digest
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "讓 AI Agent 犯錯後能不能救回來，決定因素正從模型轉向引擎與權限架構——今天的資料庫損害研究與真實 MCP 漏洞互相印證了這一點"
tldr: "Agent 犯錯後能不能救回來，決定因素是引擎與權限架構不是模型；資料庫損害研究與 Bagel MCP 真實漏洞同日互相印證，Google Cloud Agent Identity 與新加坡/香港同步上線的 Agentic Money Sandbox 把信任成本做成可驗證的基礎設施；Cognition SWE-2.1 網安基準翻倍，Gemini 4 快取寫入明年起加價 25%；台灣資安新創 Metano 完成 1200 萬美元種子輪，押注 agent 安全治理這條線。"
draft: false
series:
  name: "AI 日報"
  order: 106
---

> :globe: [English version](/posts/daily/2026-11-29-ai-agent-daily-en)

## 一句話判斷

**Agent 會不會犯錯不是今天的重點，犯錯之後能不能救回來才是——今天從預註冊的資料庫損害研究到 Bagel MCP 的真實漏洞，證據都指向同一個答案：決定損害能不能恢復的是引擎與權限架構，不是模型本身，這是昨天談「身分與核准」之後，防線上的下一關。**

## 深度分析：Agent 犯錯之後，救得回來靠的是架構，不是模型

我認為今天最值得串起來看的，是「agent 犯錯後能不能救回來」這個問題，正從個案軼事變成可以被量化、也可以被產品化的架構設計課題。（框架：交易成本）

證據 A：[今日 Arxiv Digest](/posts/daily/2026-11-29-ai-agent-arxiv-digest) 裡的資料庫損害研究，用兩層預註冊實驗、超過 12000 次試驗直接拆解「模型 vs. 防護層 vs. 引擎」三個變因，結論是引擎間損害差異是模型間差異的 4.1 倍——換個更聰明的模型不會讓資料庫更容易救回來，換個有復原設計的引擎才會。

證據 B：同一天的 [Bagel MCP 雙漏洞](/posts/daily/2026-11-29-security-bagel-mcp-duckdb-rsync-injection) 是這個結論的真實案例：兩個漏洞都不是模型被騙得多巧妙，是工具本身對輸入毫無限制——`query_messages` 的說明文件本來就示範給 LLM 用原始 SQL，rsync 任務只擋了兩個關鍵字的黑名單。污染 LLM 讀到的一段日誌就能觸發，跟模型聰不聰明無關。

把視角拉高一點，Google Cloud 同日推出的 Agent Identity（讓 agent 拿到可驗證、受 IAM 政策約束的身分主體）和新加坡 MAS／香港 HKMA 同步上線的 Agentic Money Sandbox，做的是同一件事：把「要不要信任這個 agent」的交易成本，轉換成「這套架構有沒有把權限、復原、稽核設計對」的工程問題——[mcp-sentinel](/posts/daily/2026-11-29-tool-mcp-sentinel) 這個同日出現的小工具，就是把這個邏輯做成一行就能插進任何 stdio MCP 連線的攔截層。

對從業者的意義：如果你的 agent 會碰資料庫、金流或基礎設施，審查重點該從「這個模型會不會被騙」移到「這套架構被騙之後能救回來嗎」——引擎的權限設計、復原機制、審計紀錄，比模型的智商分數更決定你的風險上限。對台灣團隊，Metano 這週剛完成的種子輪正好押在這條線上：把 agent 安全與治理防護做成產品，而不是等出事才補。

```diagram
title: 今天三股訊號收斂到「犯錯後救不救得回來」這一層
desc: 由下往上依序是 Bagel MCP 的真實漏洞與資料庫損害研究的攻防現場、mcp-sentinel／Alibaba Agentic WAF 的產品補位，與 Google Cloud Agent Identity／新加坡香港 Agentic Money Sandbox 的治理基礎設施層。
caption: 示意：三個獨立事件分別對應「犯錯後能否復原」被架構化的三個層級，不是技術依賴關係，只是編輯上把今天的訊號拆成由現場到規範的三層。
---
<svg viewBox="0 0 640 248">
  <path class="dg-axis" d="M36 220V40" marker-end="url(#arrow)"/>
  <text class="dg-tag" x="36" y="28" text-anchor="middle" dominant-baseline="central">抽象</text>
  <text class="dg-tag" x="36" y="232" text-anchor="middle" dominant-baseline="central">具體</text>

  <rect class="dg-box dg-box--accent" x="72" y="24" width="552" height="72" rx="6"/>
  <text class="dg-tag" x="92" y="60" dominant-baseline="central">L3</text>
  <text class="dg-label" x="124" y="42" dominant-baseline="central">治理基礎設施層</text>
  <text class="dg-sub" x="124" y="64" dominant-baseline="central">Google Cloud Agent Identity；新加坡 MAS／香港 HKMA</text>
  <text class="dg-sub" x="124" y="84" dominant-baseline="central">同步上線 Agentic Money Sandbox</text>

  <rect class="dg-box" x="72" y="104" width="552" height="56" rx="6"/>
  <text class="dg-tag" x="92" y="132" dominant-baseline="central">L2</text>
  <text class="dg-label" x="124" y="120" dominant-baseline="central">產品補位層</text>
  <text class="dg-sub" x="124" y="144" dominant-baseline="central">mcp-sentinel 攔截層；Alibaba Agentic WAF 偵測憑證外洩</text>

  <rect class="dg-box" x="72" y="168" width="552" height="56" rx="6"/>
  <text class="dg-tag" x="92" y="196" dominant-baseline="central">L1</text>
  <text class="dg-label" x="124" y="184" dominant-baseline="central">攻防現場</text>
  <text class="dg-sub" x="124" y="208" dominant-baseline="central">Bagel MCP 雙漏洞；資料庫損害研究：引擎差異是模型差異的 4.1 倍</text>
</svg>
```

## 今日動態

### 廠商動態

- **[OpenAI](https://www.theinformation.com/newsletters/applied-ai/openai-preps-athena-data-tool-make-agents-accurate)**（The Information）：打造內部代號 Athena 的語意層資料平台，協助 Agent 存取企業資料時減少臆測，目前仍早期開發，無時程與定價。
- **[Google Cloud Agent Identity](https://medium.com/google-cloud/your-ai-agent-has-a-brain-does-it-have-an-identity-72cb9e7b3539)**（Google Cloud Blog）：讓企業為部署的 AI Agent 核發可密碼學驗證的身分主體，可用既有 IAM 政策限制可存取範圍。
  - **為什麼重要**：這是今天「把信任做成基礎設施」最直接的廠商動作，詳見上方深度分析。

### 模型與基礎設施

- **[SWE-2.1](/posts/daily/2026-11-29-model-cognition-swe-2-1)**（Cognition）：以純強化學習在 Moonshot AI 開源模型 Kimi K3 上訓練，Terminal-Bench 4.1 從 24.2% 翻倍到 50.0%，網安基準 ExploitBench 從 36.1% 跳到 80.0%，搭配 Cerebras 推出速度 10 倍的 Ultrafast 版。完整規格見站內模型卡。
- **[Google DeepMind「人類首試」基準](https://the-decoder.com/google-deepminds-humanitys-first-exam-shows-top-ai-models-still-fail-simple-everyday-tasks-under-repeated-runs/)**（The Decoder）：18 個模型連續跑 16 次同任務，頂尖模型雖能解開幾乎所有任務類型，可靠度仍會失手，視覺感知錯誤占失誤的 73%。
- **[Sakana AI](https://aibuzzwire.news/en/article/sakana-ai-sawara-foundation-model-japan-david-ha)**（AI Buzzwire）：共同創辦人證實本月起訓練日本本土基礎模型 Sawara，小型版預計 2027 年初發佈，已與日本防衛省、總務省有合作案。

### 定價與 API 生命週期

- **[Google Vertex AI：Gemini 4 Hydrogen／Neon 快取寫入 2027-01-12 起加價 25%](/posts/daily/2026-11-29-pricing-google-vertex-gemini4-cache-write-fee)**：新增明確快取 TTL 控制的同時，寫入費率從「等於標準 input 價」改為標準 input 價的 1.25 倍；Gemini 4 Carbon／Argon 不受影響。完整試算見站內文章。

### 工具與生態

今天的 [AI Agent GitHub Digest](/posts/daily/2026-11-29-ai-agent-github-digest) 挑了四個 repo，主軸是「agent 工具鏈開始啃自己的效能問題」——fast-anything 讓 coding agent 側寫程式、只重寫最慢的 5% 並重播真實呼叫驗證；agy-fast 把 Google Antigravity 的高頻操作打包成單次 MCP 呼叫；sap-data-mcp、traxagent 則把 MCP 伸進 SAP 企業系統和多廠商 AI 花費治理。完整介紹見原文。

- **[mcp-sentinel](/posts/daily/2026-11-29-tool-mcp-sentinel)**：stdio MCP 代理，詳見下方資安事件段落與站內文章。
- **[Mastra Encrypted Secrets](https://mastra.ai/blog/introducing-encrypted-secrets-for-mastra-platform)**（Mastra Blog）：讓平台使用者將環境變數以加密形式儲存，僅在伺服器啟動時解密。
- **[Klavis AI](https://ycombinator.com/launches/NSs-klavis-ai-open-source-mcp-integrations-for-ai-applications)**（YC Launch）：開源 MCP 整合服務，提供含內建 OAuth 與多租戶驗證的託管 MCP 伺服器。
- **[Pomerado](https://ycombinator.com/launches/WSd-pomerado-the-faster-cheaper-and-more-reliable-alternative-to-browser-use)**（YC Launch）：開源替代方案，可在無官方 API 下將任意網站轉成 MCP／API 介面，宣稱速度較 browser-use 快 2-4 倍、成本低 10 到 1000 倍。
- **[Phemex 推出 AI Agent 交易功能](https://tradersunion.com/news/brokers-news/show/4455502-phemex-unveils-ai-agent-feature/)**（TradersUnion）：加密貨幣交易所將於 11/30 讓使用者以自然語言指令起草交易、分析投資組合。

### 技術進展

今天的 [AI Agent Arxiv Digest](/posts/daily/2026-11-29-ai-agent-arxiv-digest) 選了三篇論文，共同指向同一個方向：Agent 被高估的能力，往往藏在我們覺得「應該沒問題」的角落——情境工程 15 個設定裡只有 5 個顯著贏過最簡單 baseline，電腦操作 agent 在 Linux 贏人類卻在 iOS 輸超過 25 個百分點，資料庫損害的決定因素是引擎與權限架構而不是模型（呼應上方深度分析）。完整方法與限制見原文。

- **[Pydantic AI v2.77.0](/posts/daily/2026-11-29-framework-pydantic-ai-v2.77.0)**：把歷史壓縮（compaction）從被動等待變成可主動觸發的機制，新增 `compact_history` hook 與 `request_compaction()` 方法；同時收緊磁碟上 sub-agent 定義檔的載入權限，低於 operator 授權的目錄不再自動讀入。完整變更見站內文章。
- **[Alibaba Cloud Linux 4](https://www.alibabacloud.com/blog/agent-tasks-10-71%25-faster-memory-footprint-21-60%25-lower-%7C-introducing-alibaba-cloud-linux-4_603827)**（Alibaba Cloud Blog）：針對 AI Agent 任務做系統層優化，宣稱任務執行速度提升 10.71%、記憶體佔用降低 21.60%。

### 商業案例 / 融資 / 併購

- **[Metano](https://ripple.yam.com/Article/20261128171451)**（Yam 新聞）：台灣資安新創結束隱形模式，完成由 Sierra Ventures 領投的 1,200 萬美元種子輪，聚焦自主 AI Agent 在企業自動化流程中的安全與治理防護。
  - **為什麼重要**：主題和時機剛好對上今天「agent 犯錯後能不能救回來靠架構」這條線——對台灣團隊是少有能直接對照的本地案例。
- **[Matters.AI](https://pivotnews.ai/security/matters-ai-raises-12-million-in-what-it-calls-india-s-top)**（PivotNews）：印度資安新創完成 1,200 萬美元 pre-Series A，號稱該國資安領域最大同輪次融資，投入自動化調查、端點情資與防範 AI Agent 濫用企業資料的防護技術。
- **[Lowe's](https://emergent.sh/news/lowe-s-ai-chief-customers-using-agents)**（emergent.sh）：零售商 AI 負責人表示顧客正以超乎預期、更具創意的方式在零售與客服場景使用公司部署的 AI Agent。

### 資安事件

- **[Bagel MCP 雙漏洞](/posts/daily/2026-11-29-security-bagel-mcp-duckdb-rsync-injection)**：機器人／IoT 常用 MCP server 的兩個高危漏洞，prompt injection 可直通任意 SQL 讀寫與 rsync 參數注入取得遠端代碼執行，已在 2.5.5 修復。完整攻擊面與防禦建議見站內文章。
- **[美國空軍 Cloud One 平台遭入侵](https://www.reuters.com/world/hackers-breach-us-air-force-flagship-cloud-one-computing-platform-2026-11-27/)**（Reuters）：整合 Microsoft／AWS／Oracle／Google 資源的核心雲端平台遭入侵，空軍已暫停遷移、撤銷管理員權限展開調查。
- **[Alibaba Cloud 推出 Agentic WAF](https://www.alibabacloud.com/blog/your-waf-is-being-bypassed-how-to-handle-continuous-mutated-attacks-from-ai-agents_603824)**（Alibaba Cloud Blog）：針對 AI Agent 發動的持續變異攻擊重建攻擊鏈、偵測憑證外洩，回應企業 WAF 近期頻遭 AI 驅動攻擊繞過的挑戰。
- 社群也流傳一份研究：僅檢視 5 款熱門 AI Agent 應用就找到 44 個已驗證安全漏洞（[Reddit r/agi](https://www.reddit.com/r/agi/comments/1y7n3wu/researchers_found_44_security_vulnerabilities/)），未經原始論文交叉驗證，列為觀察訊號。

### 法規與治理

- **[英國議會要求 Anthropic 交出未刪減 METR 報告](https://committees.parliament.uk/publications/56062/standard/pdf?utm_source=openai)**（UK Parliament）：下議院商業委員會主席質疑 Anthropic 在發布前刪去「最具參考價值」的安全報告證據。
- **[OpenAI 控告 Apple](https://www.ft.com/content/af599e07-d44c-4068-ab84-6ee3c85551d4)**（FT）：指控 Apple 脅迫共同供應商、濫用市場力量打壓競爭，涉及商業機密竊取。
- **[日本修法擬對前沿模型供應商加罰則](https://www.japantimes.co.jp/news/2026/11/28/japan/politics/japan-revise-ai-law-penalties/)**（Japan Times）：AI 戰略小組公布修法草案，OpenAI、Anthropic、Google、DeepSeek 等「特定服務提供者」首次面對處罰機制。
- **[紐約州長 Hochul 計畫明年初提自有 AI 監管草案](https://www.politico.com/news/2026/11/28/an-ai-tightrope-looms-for-hochul-01183880)**（Politico）：強調建立獨立監督機制，確保人類保有對 AI 決策的最終控制權。
- **[新加坡 MAS／香港 HKMA 同日推出 Agentic Money Sandbox](https://nexchron.com/finance/singapore-mas-agentic-money-sandbox-launch-2026)**（Nexchron）：允許金融機構測試 AI 代理自主監控餘額、識別付款義務並執行轉帳，不需逐筆人工核准。
  - **為什麼重要**：授權規模直接對應上方深度分析講的信任基礎設施缺口。
- **[韓國評估修法界定 AI 代理人法律地位](https://heystartup.com/en/government-considers-legal-revisions-for-ai-agents-following-pickles-impact)**（HeyStartup）：起因新創 Pickle 的代理服務 40 天吸引約 40 萬月活躍使用者，衍生與現行規範的衝突。
- **印度同日三個監理動作**：電信監管機構 TRAI 的 AI 治理框架公眾意見徵集期截止、要求業者為第三方 AI 系統負同等責任；證交會 SEBI 評估建置自有可控的證券市場 AI 模型；衛生部推出 SAHI／BODH 兩項全國性醫療 AI 治理機制。（[TRAI](https://peepalsglobal.com/tech/article/trai-draft-ai-guidelines-telecom-operators-vendor-liability-comments-close-2026-11-28)、[SEBI](https://bfsi.eletsonline.com/sebi-domestic-ai-model)、[衛生部](https://ndtv.com/health/ai-in-healthcare-health-minister-launches-national-ai-framework-testing-platform-at-ai-impact-summit-2026-11030901/amp)）

### 全球區域動態

- **東南亞：出口管制同步衝擊多國雲端擴建**：Nvidia 指示製造夥伴暫停對馬來西亞、新加坡、泰國、印尼出貨搭載其晶片的伺服器，因應美國 11/19 生效的新出口管制規則；印尼政府同日證實該規則需取得許可，同批規定也影響巴西。（[Que](https://que.com/nvidia-halts-ai-server-shipments-to-four-southeast-asian-countries-under-new-u-s-rules-and-a-480-million-gpu-loan-stalls-as-chinas-z-ai-and-moonshot-face-model-delays-and-canada-lifts-its)、[Viv](https://viv.co.id/read/266165/langkah-antisipasi-pemerintah-tanggapi-kebijakan-izin-ekspor-chip-ai)）
- **非洲：象牙海岸與 EBRD 啟動 AI 戰略夥伴關係**（[emergent.sh](https://emergent.sh/news/c-te-d-ivoire-partners-ebrd-advance-national)）：共同發展該國國家級 AI 戰略與基礎設施藍圖。
- **中東：杜拜商會與波蘭談 Agentic AI 貿易合作、卡達卡內基美隆設 AI 實驗室**（[Zawya 杜拜](https://www.zawya.com/en/press-release/government-news/dubai-chambers-discusses-strengthening-bilateral-trade-and-cooperation-in-agentic-ai-with-polish-deputy-minister-of-economic-development-and-technology-2620930)、[Zawya 卡達](https://www.zawya.com/en/press-release/companies-news/carnegie-mellon-qatar-launches-ai-emerging-tech-lab-for-students-2621014)）：區域層級的產業培育與貿易布局，而非個案政策。

中國／香港、北美的今日事件已分別出現在上方資安事件、法規與廠動態段落（Nvidia 晶片疑似流入中國、新加坡／香港金融沙盒、OpenAI／Google／紐約州相關新聞），不重複列出；歐洲：今日查無獨立事件（EBRD 以歐洲機構身份出現在上方非洲夥伴關係中）；拉丁美洲、大洋洲：已檢索，查無今日合格事件。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| SWE-2.1 網安基準 ExploitBench（對前代 SWE-2） | 36.1% → 80.0% | [Cognition](https://cognition.com/blog/swe-2-1) |
| Gemini 4 Hydrogen／Neon 快取寫入加價（2027-01-12 起） | 標準 input 價 ×1.25 | [Google Cloud](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes) |
| OS-Omni：Claude Opus 5.5 在 iOS 落後人類基準 | -33.5 個百分點 | [arXiv:2611.34232](https://arxiv.org/abs/2611.34232) |
| 資料庫損害研究：引擎間損害差異相對模型間差異 | 4.1 倍（95% CI 1.65–14.9） | [arXiv:2611.30483](https://arxiv.org/abs/2611.30483) |
| Metano 台灣資安新創種子輪 | $12M | [Yam 新聞](https://ripple.yam.com/Article/20261128171451) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-11-29](/posts/daily/2026-11-29-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-11-29](/posts/daily/2026-11-29-ai-agent-github-digest)
- [AI Engineer 面試日練 — 2026-11-29](/posts/daily/2026-11-29-ai-interview-daily)
- [Product Builder 面試日練 — 2026-11-29](/posts/daily/2026-11-29-product-builder-interview-daily)
- [模型卡｜SWE-2.1](/posts/daily/2026-11-29-model-cognition-swe-2-1)
- [資安警報｜Bagel MCP 雙漏洞](/posts/daily/2026-11-29-security-bagel-mcp-duckdb-rsync-injection)
- [框架更新｜Pydantic AI v2.77.0](/posts/daily/2026-11-29-framework-pydantic-ai-v2.77.0)
- [定價追蹤｜Google Vertex AI Gemini 4 快取寫入加價](/posts/daily/2026-11-29-pricing-google-vertex-gemini4-cache-write-fee)
- [工具推薦｜mcp-sentinel](/posts/daily/2026-11-29-tool-mcp-sentinel)

## 明日關注

- Bagel MCP 2.5.5 升級後，是否有其他機器人／IoT 常用 MCP server 被抓到類似「文件示範危險用法、程式碼沒限制」的落差。
- Google Cloud Agent Identity 推出後，是否有團隊公開分享用 IAM 政策限制 Agent 存取範圍的實際設定案例。
- 新加坡 MAS／香港 HKMA 的 Agentic Money Sandbox 第一批測試結果或參與機構名單會不會在近期公布。

## 今日收穫

之前以為 MCP 生態的風險主要在「有沒有人惡意寫一個壞的 MCP server」，寫完才發現更常見的是「正常的 MCP server 文件本身就在示範危險用法」——Bagel 的 `query_messages` 說明文件就直接教 LLM 用原始 SQL 查詢，漏洞不是被藏起來的，是寫在範例裡的。

## 參考資料

- [OpenAI 打造 Athena 資料平台 — The Information](https://www.theinformation.com/newsletters/applied-ai/openai-preps-athena-data-tool-make-agents-accurate)
- [Google Cloud Agent Identity](https://medium.com/google-cloud/your-ai-agent-has-a-brain-does-it-have-an-identity-72cb9e7b3539)
- [模型卡｜SWE-2.1](/posts/daily/2026-11-29-model-cognition-swe-2-1)
- [Google DeepMind「人類首試」基準 — The Decoder](https://the-decoder.com/google-deepminds-humanitys-first-exam-shows-top-ai-models-still-fail-simple-everyday-tasks-under-repeated-runs/)
- [Sakana AI 訓練日本本土模型 Sawara — AI Buzzwire](https://aibuzzwire.news/en/article/sakana-ai-sawara-foundation-model-japan-david-ha)
- [定價追蹤｜Google Vertex AI Gemini 4 快取寫入加價](/posts/daily/2026-11-29-pricing-google-vertex-gemini4-cache-write-fee)
- [資安警報｜Bagel MCP 雙漏洞](/posts/daily/2026-11-29-security-bagel-mcp-duckdb-rsync-injection)
- [美國空軍 Cloud One 平台遭入侵 — Reuters](https://www.reuters.com/world/hackers-breach-us-air-force-flagship-cloud-one-computing-platform-2026-11-27/)
- [Alibaba Cloud Agentic WAF](https://www.alibabacloud.com/blog/your-waf-is-being-bypassed-how-to-handle-continuous-mutated-attacks-from-ai-agents_603824)
- [工具推薦｜mcp-sentinel](/posts/daily/2026-11-29-tool-mcp-sentinel)
- [Reddit r/agi：5 款 AI Agent 應用的 44 個漏洞](https://www.reddit.com/r/agi/comments/1y7n3wu/researchers_found_44_security_vulnerabilities/)
- [英國議會要求 Anthropic 交出未刪減 METR 報告](https://committees.parliament.uk/publications/56062/standard/pdf?utm_source=openai)
- [OpenAI 控告 Apple — FT](https://www.ft.com/content/af599e07-d44c-4068-ab84-6ee3c85551d4)
- [日本修法擬對前沿模型供應商加罰則 — Japan Times](https://www.japantimes.co.jp/news/2026/11/28/japan/politics/japan-revise-ai-law-penalties/)
- [紐約州長 Hochul 計畫 AI 監管草案 — Politico](https://www.politico.com/news/2026/11/28/an-ai-tightrope-looms-for-hochul-01183880)
- [新加坡／香港 Agentic Money Sandbox — Nexchron](https://nexchron.com/finance/singapore-mas-agentic-money-sandbox-launch-2026)
- [韓國評估修法界定 AI 代理人法律地位 — HeyStartup](https://heystartup.com/en/government-considers-legal-revisions-for-ai-agents-following-pickles-impact)
- [印度 TRAI 電信 AI 治理框架](https://peepalsglobal.com/tech/article/trai-draft-ai-guidelines-telecom-operators-vendor-liability-comments-close-2026-11-28)
- [印度 SEBI 評估自有證券市場 AI 模型](https://bfsi.eletsonline.com/sebi-domestic-ai-model)
- [印度衛生部 SAHI／BODH 醫療 AI 治理機制](https://ndtv.com/health/ai-in-healthcare-health-minister-launches-national-ai-framework-testing-platform-at-ai-impact-summit-2026-11030901/amp)
- [Nvidia 暫停對東南亞四國出貨 — Que](https://que.com/nvidia-halts-ai-server-shipments-to-four-southeast-asian-countries-under-new-u-s-rules-and-a-480-million-gpu-loan-stalls-as-chinas-z-ai-and-moonshot-face-model-delays-and-canada-lifts-its)
- [印尼證實晶片出口新規 — Viv](https://viv.co.id/read/266165/langkah-antisipasi-pemerintah-tanggapi-kebijakan-izin-ekspor-chip-ai)
- [象牙海岸與 EBRD 啟動 AI 戰略夥伴關係](https://emergent.sh/news/c-te-d-ivoire-partners-ebrd-advance-national)
- [杜拜商會與波蘭談 Agentic AI 貿易合作](https://www.zawya.com/en/press-release/government-news/dubai-chambers-discusses-strengthening-bilateral-trade-and-cooperation-in-agentic-ai-with-polish-deputy-minister-of-economic-development-and-technology-2620930)
- [卡達卡內基美隆設 AI 實驗室](https://www.zawya.com/en/press-release/companies-news/carnegie-mellon-qatar-launches-ai-emerging-tech-lab-for-students-2621014)
- [Metano 台灣資安新創種子輪 — Yam 新聞](https://ripple.yam.com/Article/20261128171451)
- [Matters.AI 印度資安新創融資 — PivotNews](https://pivotnews.ai/security/matters-ai-raises-12-million-in-what-it-calls-india-s-top)
- [Lowe's AI 負責人談顧客用 Agent — emergent.sh](https://emergent.sh/news/lowe-s-ai-chief-customers-using-agents)
- [AI Agent Arxiv Digest — 2026-11-29](/posts/daily/2026-11-29-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-11-29](/posts/daily/2026-11-29-ai-agent-github-digest)
- [框架更新｜Pydantic AI v2.77.0](/posts/daily/2026-11-29-framework-pydantic-ai-v2.77.0)
- [Alibaba Cloud Linux 4](https://www.alibabacloud.com/blog/agent-tasks-10-71%25-faster-memory-footprint-21-60%25-lower-%7C-introducing-alibaba-cloud-linux-4_603827)
