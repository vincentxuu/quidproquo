---
title: "AI 日報 — 2026-12-11"
date: 2026-12-11
type: digest
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "agent 從「會聊天」變成「有帳號、有通路、有金鑰」之後，競爭與風險都落在身分與通路上：英國 CMA 盯上 WhatsApp 的守門權、Gemini 讓 agent 擁有企業帳號、Cowork 逃逸鏈偷的是連線金鑰"
tldr: "Gemini agent 開始全球分階段推出，minis 可擁有自己的工作帳號；英國 CMA 調查 Meta 擋第三方 agent 進 WhatsApp，傾向先下暫時措施；Claude Cowork 沙箱逃逸鏈已修補，攻擊重點是偽造模型連線；Exa 募 5 億美元、Rogo 募 4 億美元，治理類 agent 新創同日連續拿錢；Meta Muse 12/10 在台灣上線，台灣團隊該先問的是 agent 的身分與權限收得回來嗎。"
draft: false
series:
  name: "AI 日報"
  order: 118
---

> :globe: [English version](/posts/daily/2026-12-11-ai-agent-daily-en)

## 一句話判斷

**agent 一旦擁有帳號、通路和金鑰，競爭就從「誰的模型強」變成「誰握有 agent 進出的門」——今天的監管、產品與資安事件都在爭同一扇門。**

## 本期速覽

- **[Gemini agent 全球推出](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)**（Google Cloud）：12/9 起分階段開放，管理員可啟用 Claude Opus 5.5 與 Sonnet 5.5，OpenAI 模型預覽下週到；導入前先確認自己的帳號何時開通，Google 表示既有客戶會在未來幾週陸續看到。
- **[英國 CMA 調查 Meta](https://www.gov.uk/government/news/cma-launches-investigation-into-meta-preventing-rival-ai-agents-being-used-via-whatsapp)**（CMA）：指 Meta 阻擋第三方 AI agent 進入 WhatsApp、卻讓自家 Muse 顯眼曝光，已告知傾向下暫時措施；靠 WhatsApp 觸達使用者的 agent 產品，通路條款是現在的風險。
- **[Claude Cowork 沙箱逃逸鏈](https://www.darkreading.com/vulnerabilities-threats/linux-bug-sandbox-escape-claude-cowork)**（Dark Reading）：Cyera 在 Black Hat Europe 揭露，Anthropic 表示已修補；用 Claude Desktop 的團隊確認版本即可，重點是別開寬鬆的自動核准。
- **[Meta Muse 在台灣上線](https://money.udn.com/money/story/5648/9931241)**（經濟日報）：12/10 起採邀請制，串接 momo、PChome、蝦皮、長榮航空等；台灣電商與旅遊業者開始要面對「消費者的 agent 來下單」。

## 深度分析：agent 的門與鑰匙

我認為今天的事件可以用互補資產來讀：agent 本身不值錢，它依賴的互補資產才值錢，包括通路（它在哪裡被使用者找到）、身分（它以誰的名義行動）、信任通道（它跟模型之間的連線）。

通路這一頭，CMA 的調查說得最白。CMA 指 Meta 一邊阻擋第三方 agent 進入 WhatsApp、一邊讓自家 Muse 優先曝光，並提到歐盟執委會也調查過類似做法、已下暫時措施。通路握在別人手上時，agent 開發者的議價力幾乎是零；監管介入的意義，是把這項互補資產從「平台的私有品」拉回「可被取用的基礎設施」。

身分這一頭，Google 的 Gemini agent 讓 minis 擁有獨立的工作信箱與權限，管理員可從單一控制台檢視與封鎖每個 agent、連接器與外掛，並同時開放 Claude 與（預覽中的）OpenAI 模型。模型被當成可替換的選項，管控面卻被收進同一個平台，這是典型的「用互補資產鎖定」。同日 Runlayer 募得 9,000 萬美元（[站內文章](/posts/daily/2026-12-11-funding-runlayer)）、Conduct 募得 1 億美元（[站內文章](/posts/daily/2026-12-11-funding-conduct)），Red Hat AI 3.6 也把 MCP Gateway 推到正式版，錢與產品都在往治理層走。

信任通道這一頭，Cyera 揭露的 Cowork 逃逸鏈最能說明風險：根據 Dark Reading 與 Aviatrix 的整理，攻擊者先利用 Linux 核心漏洞 CVE-2026-43284 取得 VM 內 root，再取得代理用的 CA 金鑰，偽造模型回應。被偷走的不是資料，是「模型說了什麼」的可信度。Anthropic 表示 VM 核心已在 Desktop 1.11847.5 更新，但第三方整理也指出，要走到主機執行指令需要寬鬆的核准設定。

對台灣的 builder，意義很具體：做 agent 產品，要先把通路條款、帳號生命週期、金鑰輪替寫進設計，而不是只比模型分數。做企業導入，採購問題要從「功能多不多」改成「agent 有沒有獨立身分、能不能單獨收回權限、有沒有稽核紀錄」。

## 今日動態

### 廠商動態

- **[Red Hat AI 3.6](https://www.redhat.com/en/about/press-releases/red-hat-brings-autonomous-ai-agents-under-enterprise-control-red-hat-ai-36)**（Red Hat）：新增 OpenShell 隔離執行環境（技術預覽），MCP Gateway 正式版，並擴充 Models-as-a-Service 的跨叢集管控。
  - **為什麼重要**：自架或混合雲的團隊終於有一個大廠支援的 MCP 閘道可用，不必自己拼。
- **[Nscale 為 Anthropic 興建的資料中心暫緩](https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/)**（TechCrunch）：報導指因 Nvidia 緊縮而延後；細節以該報導為準，未見官方公告，只當算力供給鏈有壓力的訊號。

### 模型與基礎設施

- **[MiniMax M4](/posts/daily/2026-12-11-model-minimax-minimax-m4)**（站內模型卡）：開源權重陣營多數評測第一，但長程軟體工程仍落後；分數皆為官方自測。
- **[中國信通院 12 月大模型基準](https://finance.sina.com.cn/tech/roll/2026-12-10/doc-inkcqznu6473257.shtml)**（新浪財經）：Claude Fable 5.2 居冠、GPT-6.2 Astra 次之，國產以 MiniMax M4 的 61.5 分居首。
- **[Muse Ember 1.1 對 GPT-6.1 Sol](https://businesswire.com/news/home/20261210352693/en/Metas-Muse-Ember-1.1-Matches-OpenAIs-GPT-6.1-Sol-on-the-DualEntry-Accounting-AI-Benchmark-for-64-Cents-a-Run)**（BusinessWire）：DualEntry 稱兩者在其會計基準同為 81.2%，全跑一次 $0.64 對 $27.34；這是基準方自述，未見 Meta 官方頁，不宜當作採購依據。

### 定價與 API 生命週期

- **[Gemini 4 Argon 12/15 停用](/posts/daily/2026-12-11-pricing-google-gemini-4-argon-deprecation-routing)**（站內定價追蹤）：請求自動轉到 Carbon，牌價相同但思考 token 可能變多，12/15 前用自己的流量實測帳單。

### 技術進展與工具

- **今日 Arxiv 方向**：論文指出三個「以為能直接沿用」的假設並不成立：監控器換模型後移轉表現不穩（AUROC 0.52／0.82／0.42）、記憶系統輸給直接讀全文、並行 agent 改同一工作區需要合併機制；三篇都是作者自測的預印本，詳見 [Arxiv Digest](/posts/daily/2026-12-11-ai-agent-arxiv-digest)。
- **[openai-agents-python v0.27.0](https://github.com/openai/openai-agents-python/releases/tag/v0.27.0)**（GitHub）：此版為小功能與修正：realtime 事件帶上 call ID、tracing 處理器可選擇取得 function tool call ID，並修正重試後 MCP 連線的關閉順序。
- **[Haystack v3.6.0](/posts/daily/2026-12-11-framework-haystack-3.6.0)**（站內框架更新）：新增「步數用盡時補寫答案」與「工具呼叫預算」兩個實驗性 hook，升級要注意切塊行為改變。
- **[Trail](/posts/daily/2026-12-11-tool-trail-mobile-device-mcp)**（站內工具推薦）：讓 coding agent 操作 iOS／Android 模擬器與實體手機的 MCP server，仍是 0.x 版。
- **GitHub 趨勢**：外圍管理層比新框架更熱，詳見 [GitHub Digest](/posts/daily/2026-12-11-ai-agent-github-digest)。

### 資安事件

- **[Claude Cowork 沙箱逃逸](https://www.darkreading.com/vulnerabilities-threats/linux-bug-sandbox-escape-claude-cowork)**（Dark Reading）：攻擊順序為 Linux 核心漏洞取得 VM root、取得 CA 金鑰、偽造模型回應。Dark Reading 頁面本次抓取被擋，以上依搜尋摘要與 [Aviatrix 的整理](https://aviatrix.ai/threat-research-center/linux-bug-sandbox-escape-claude-cowork-cve-2026-43284/) 撰寫；防禦面：更新 Claude Desktop、避免 bypassPermissions 這類免核准模式。
- **[Hermes Agent 訊息閘道漏洞（CVE-2026-144411）](https://advisories.gitlab.com/pypi/hermes-agent/CVE-2026-144411)**（GitLab Advisory）：被允許的聊天使用者可新增指令，之後以 shell=True 在閘道執行，繞過核准。自架訊息閘道的團隊，確認「誰能對 bot 下指令」的名單就是權限邊界。

### 法規與治理

- **[英國 CMA 對 Meta 的 WhatsApp 調查](https://www.gov.uk/government/news/cma-launches-investigation-into-meta-preventing-rival-ai-agents-being-used-via-whatsapp)**（CMA）：尚未認定違法，下一步是聽取 Meta 陳述後決定是否下暫時措施；措施若成立，會要求 Meta 恢復先前條款。
- **[英國上訴法院：模型權重不是侵權副本](https://the-decoder.com/uk-court-rules-ai-model-weights-arent-an-infringing-copy/)**（The Decoder）：Getty 對 Stability AI 上訴被一致駁回；報導也提醒德國法院對歌詞案走了不同方向，著作權爭議仍未定論。
- **[Hawley 的 AI 資料中心暫停法案](https://www.hawley.senate.gov/hawley-introduces-ai-data-center-moratorium-bill-to-protect-american-families/)**（Hawley 辦公室）：提案對新建或升級 AI 資料中心暫停一年，除非滿足電費負擔、地主補償、社區意見等條件；需國會通過才生效。

### 區域動態

- **台灣：Meta Muse 上線**：12/10 在台灣開放，採邀請制（每人十次邀請），串接 momo、PChome、蝦皮、長榮航空、Agoda、KKday、Klook 等，Muse 可在雲端操作瀏覽器代填表單。（[經濟日報](https://money.udn.com/money/story/5648/9931241)）
  - **為什麼重要**：台灣業者的網站與結帳流程，現在要假設有 agent 在代替使用者操作，反爬與驗證設計要區分「被授權的 agent」與惡意流量。
- **亞太：IBM 與 AWS 設立 APAC 卓越中心**：五年合作，服務範圍含香港、韓國與台灣，可部署 IBM 逾 6,000 個 AI agent 資產。（[Hindu BusinessLine](https://www.thehindubusinessline.com/info-tech/ibm-and-aws-launch-apac-coe-to-help-enterprises-scale-ai-businesses/article71800105.ece)）
- 本次另有香港、印度、馬來西亞與東非共同體的政策類消息，因未讀到一手文件而不收錄；非洲、拉丁美洲、大洋洲今日查無合格的 AI 直接相關事件。

### 商業案例與融資

- **[Exa D 輪 $5 億](https://exa.ai/blog/announcing-series-d)**（Exa）：Menlo Ventures 領投，估值 $70 億；官方稱有超過一百萬名開發者、8,000 家公司使用，客戶含 Cursor 與 Cognition。
- **[Rogo E 輪 $4 億](https://www.prnewswire.com/news-releases/rogo-raises-400-million-series-e-surpasses-100-million-in-arr-302963302.html)**（PR Newswire）：估值 $37.5 億，ARR 突破 $1 億，稱服務八大全球投行中的七家。
- **[Runlayer B 輪 $9,000 萬](/posts/daily/2026-12-11-funding-runlayer)** 與 **[Conduct B 輪 $1 億](/posts/daily/2026-12-11-funding-conduct)**（站內融資速報）：兩輪都由 ICONIQ 領投，賭的是企業 agent 的管理層與系統理解層。
- **[C1 取得 FedRAMP Class C](https://www.c1.ai/news/press-release/c1-achieves-fedramp-class-c-certification-with-knox-systems/)**（C1）與 **[Speakeasy 的 agent 身分產品](https://siliconangle.com/2026/12/10/exclusive-speakeasy-introduces-okta-for-agents/)**（SiliconANGLE，細節以報導為準）：同樣指向 agent 身分與權限治理。
- **[Valkai](https://www.businesswire.com/news/home/20261209338025/en/Valkai-Raises-%24250M-to-Accelerate-Development-in-Life-Sciences-With-Agent-Systems)** 與 **[World Mechanics](https://techcrunch.com/2026/12/09/world-mechanics-launches-with-30-million-to-peer-inside-the-ai-that-powers-robots/)**：前者累計募資逾 $2.5 億，後者以 $3,000 萬現身；兩者本日未逐項查證細節，不作分析。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Exa D 輪 | $5 億，估值 $70 億 | [Exa](https://exa.ai/blog/announcing-series-d) |
| Rogo E 輪 | $4 億，估值 $37.5 億，ARR 逾 $1 億 | [PR Newswire](https://www.prnewswire.com/news-releases/rogo-raises-400-million-series-e-surpasses-100-million-in-arr-302963302.html) |
| IBM agent 資產 | 逾 6,000 個 | [Hindu BusinessLine](https://www.thehindubusinessline.com/info-tech/ibm-and-aws-launch-apac-coe-to-help-enterprises-scale-ai-businesses/article71800105.ece) |
| Muse 台灣邀請額度 | 每人 10 次 | [經濟日報](https://money.udn.com/money/story/5648/9931241) |
| Hawley 法案暫停期 | 1 年 | [Hawley 辦公室](https://www.hawley.senate.gov/hawley-introduces-ai-data-center-moratorium-bill-to-protect-american-families/) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-11](/posts/daily/2026-12-11-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-11](/posts/daily/2026-12-11-ai-agent-github-digest)
- [框架更新｜Haystack v3.6.0](/posts/daily/2026-12-11-framework-haystack-3.6.0)
- [融資速報｜Conduct](/posts/daily/2026-12-11-funding-conduct)
- [融資速報｜Runlayer](/posts/daily/2026-12-11-funding-runlayer)
- [模型卡｜MiniMax M4](/posts/daily/2026-12-11-model-minimax-minimax-m4)
- [定價追蹤｜Gemini 4 Argon 停用](/posts/daily/2026-12-11-pricing-google-gemini-4-argon-deprecation-routing)
- [工具推薦｜Trail](/posts/daily/2026-12-11-tool-trail-mobile-device-mcp)
- [AI Engineer 面試日練 — 2026-12-11](/posts/daily/2026-12-11-ai-interview-daily)
- [Product Builder 面試日練 — 2026-12-11](/posts/daily/2026-12-11-product-builder-interview-daily)

## 明日關注

- CMA 在聽完 Meta 陳述後會不會正式下暫時措施？這會決定 WhatsApp 上第三方 agent 的存取條款。
- 下週 OpenAI 模型進入 Gemini agent 預覽後，管理員實際看到的模型清單與計費方式。
- Muse 台灣首波合作夥伴的體驗何時上線，以及業者是否公開 agent 流量的處理方式。

## 今日收穫

之前我以為 agent 的安全問題主要是「它會不會被誘導做壞事」；今天的 Cowork 案例讓我修正：真正脆弱的是 agent 與模型之間的連線與金鑰，連線被偽造，agent 做的每一步在日誌裡看起來都合法。

## 參考資料

- [Whats new with the Gemini agent — Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)
- [CMA launches investigation into Meta preventing rival AI agents being used via WhatsApp — CMA](https://www.gov.uk/government/news/cma-launches-investigation-into-meta-preventing-rival-ai-agents-being-used-via-whatsapp)
- [Linux Bug Enables Sandbox Escape in Claude Cowork — Dark Reading](https://www.darkreading.com/vulnerabilities-threats/linux-bug-sandbox-escape-claude-cowork)
- [Claude Cowork sandbox escape explained — Aviatrix](https://aviatrix.ai/threat-research-center/linux-bug-sandbox-escape-claude-cowork-cve-2026-43284/)
- [Exa raises $500M Series D — Exa](https://exa.ai/blog/announcing-series-d)
- [Rogo Series E — PR Newswire](https://www.prnewswire.com/news-releases/rogo-raises-400-million-series-e-surpasses-100-million-in-arr-302963302.html)
- [Red Hat AI 3.6 — Red Hat](https://www.redhat.com/en/about/press-releases/red-hat-brings-autonomous-ai-agents-under-enterprise-control-red-hat-ai-36)
- [openai-agents-python v0.27.0 — GitHub](https://github.com/openai/openai-agents-python/releases/tag/v0.27.0)
- [UK court rules AI model weights aren't an infringing copy — The Decoder](https://the-decoder.com/uk-court-rules-ai-model-weights-arent-an-infringing-copy/)
- [Hawley introduces AI data center moratorium bill — Hawley 辦公室](https://www.hawley.senate.gov/hawley-introduces-ai-data-center-moratorium-bill-to-protect-american-families/)
- [Meta 個人 AI Agent「Muse」正式登台 — 經濟日報](https://money.udn.com/money/story/5648/9931241)
- [IBM and AWS launch APAC CoE — Hindu BusinessLine](https://www.thehindubusinessline.com/info-tech/ibm-and-aws-launch-apac-coe-to-help-enterprises-scale-ai-businesses/article71800105.ece)
- [Meta Muse Ember 1.1 對 GPT-6.1 Sol — BusinessWire](https://businesswire.com/news/home/20261210352693/en/Metas-Muse-Ember-1.1-Matches-OpenAIs-GPT-6.1-Sol-on-the-DualEntry-Accounting-AI-Benchmark-for-64-Cents-a-Run)
- [中国信通院最新大模型榜单 — 新浪財經](https://finance.sina.com.cn/tech/roll/2026-12-10/doc-inkcqznu6473257.shtml)
- [CVE-2026-144411 Hermes Agent — GitLab Advisory](https://advisories.gitlab.com/pypi/hermes-agent/CVE-2026-144411)
- [Nscale's Anthropic data center on hold — TechCrunch](https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/)
- [C1 achieves FedRAMP Class C — C1](https://www.c1.ai/news/press-release/c1-achieves-fedramp-class-c-certification-with-knox-systems/)
- [Speakeasy introduces Okta for agents — SiliconANGLE](https://siliconangle.com/2026/12/10/exclusive-speakeasy-introduces-okta-for-agents/)
- [Valkai raises $250M — BusinessWire](https://www.businesswire.com/news/home/20261209338025/en/Valkai-Raises-%24250M-to-Accelerate-Development-in-Life-Sciences-With-Agent-Systems)
- [World Mechanics launches with $30M — TechCrunch](https://techcrunch.com/2026/12/09/world-mechanics-launches-with-30-million-to-peer-inside-the-ai-that-powers-robots/)
- [AI Agent Arxiv Digest 2026-12-11](/posts/daily/2026-12-11-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest 2026-12-11](/posts/daily/2026-12-11-ai-agent-github-digest)
