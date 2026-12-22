---
title: "AI 日報 — 2026-12-23"
date: 2026-12-23
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "Agent 之間的通道開始成形，但通道在誰手上、對誰開放，比協定本身更決定誰能用；台灣團隊把 agent 接進別人的平台前，先問通道會不會被收走"
tldr: "Anthropic 發布 Claude Opus 5.6 與 Sonnet 5.6，價格不變；Meta 推出 Muse Network 讓 agent 互相協調，同一時間 WhatsApp 封鎖第三方 agent 的做法被印度競爭委員會關注；OpenAI Agents SDK 加入 A2A executor；pymilvus 3.0.6 被投毒，Trusted Publishing 照單發布；Pickle 與 Earendil 各拿到 7,300 萬與 2,500 萬美元"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 130
---

> :globe: [English version](/posts/daily/2026-12-23-ai-agent-daily-en)

## 一句話判斷

**Agent 之間的通道今天同時被打開和被收緊：Meta 讓自家的 agent 互相協調，卻被指控擋掉別人的 agent；OpenAI 則把 A2A 做成可選的對外介面。台灣團隊的 agent 要接進別人的平台，先評估「通道會不會被收走」，再談功能。**

## 本期速覽

- **[Claude Opus 5.6 與 Sonnet 5.6](/posts/daily/2026-12-23-model-anthropic-claude-opus-5-6-sonnet-5-6)**（本站模型卡）：價格與前代相同，Opus 5.6 在 FrontierCode 2.0 Main 達 57.6%（Opus 5.5 為 47.3%）；已用 Opus 5.5 的團隊可以先在自己的任務上跑對照，不必等排行榜。
- **[pymilvus 3.0.6 投毒](/posts/daily/2026-12-23-security-pymilvus-pypi-trusted-publishing-stealer)**（本站資安警報）：import 時就會蒐集雲端憑證與 AI coding agent 設定；用 Milvus 的 RAG 後端要確認 12 月 22 日 07:24 UTC 之後有沒有重建映像。
- **[Meta Muse Network](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/)**（Meta）：使用者的 agent 可透過加密通道與信任對象的 agent 比對行事曆、轉達資訊，對話可即時檢視；agent 對 agent 的消費級場景開始有大廠產品。
- **[OpenAI Agents SDK v0.29.0](https://github.com/openai/openai-agents-python/releases/tag/v0.29.0)**（GitHub）：新增選用的 A2A executor，可把 agent 以 Agent2Agent 協定對外服務；自建 agent 想被別的框架呼叫，多了一條官方路徑。

## 深度分析：Meta 與 A2A 之間，通道的價值在連接數，開不開放由持有者決定

我認為今天幾則看似無關的消息，其實在談同一件事：agent 之間的通道正在成形，而通道的價值來自連接數，持有者會依自己的利益決定開放還是封閉。（框架：網路效應）

第一個證據是 Meta。[Muse Network](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/) 讓使用者的 Muse agent 與信任對象的 Muse 透過加密通道比對行事曆、轉達資訊，使用者可即時檢視對話並限制可分享的內容。這是典型的網路效應產品：你的 agent 能找到的對象越多越有用，所以 Meta 有動機讓使用者拉人進來。

第二個證據來自同一家公司的另一面。印度經濟時報引述路透獨家報導，[印度競爭委員會將審查](https://economictimes.indiatimes.com/tech/technology/metas-whatsapp-ai-agent-ban-faces-cci-complaint-as-rivals-seek-interim-relief-in-india/articleshow/136952488.cms) Meta 封鎖 WhatsApp 上第三方通用 AI agent 的指控。非營利組織 12 月 19 日遞狀，CCI 尚未決定是否調查，英國、歐盟與巴西也在關注。把兩件事放在一起：Meta 的自家 agent 在網路內部互通，外來 agent 卻被擋在門外。通道有多大價值，就有多大的動機把它關起來。

第三個證據是反方向的力量。OpenAI Agents SDK 的 [v0.29.0](https://github.com/openai/openai-agents-python/releases/tag/v0.29.0) 加入選用的 A2A executor，Cloudflare Agents SDK 的 [v0.38.0](https://developers.cloudflare.com/changelog/post/2026-12-22-pi-harness-pi-1-11) 把 PiHarness 升到 Pi 1.11；本站今天的 [Earendil 融資速報](/posts/daily/2026-12-23-funding-earendil) 則是在賭開源 harness 可以不綁死單一模型廠商。開放協定與開源 harness，是通道持有者之外的第二條路。但要注意，協定只決定「能不能接」，不決定「對方肯不肯讓你接」：A2A 能讓你的 agent 對外服務，無法讓你的 agent 進得了 WhatsApp。

對台灣團隊的意義：如果你的產品價值依賴某個封閉平台上的 agent 入口，這個入口就是你最大的單點風險，合約或平台政策一改就可能失效。我認為比較穩的做法是兩手準備：核心流程用 A2A、MCP 這類開放介面，別把唯一的使用者入口押在單一平台；同時把平台依賴寫進風險表，並留一條不經該平台也能觸達使用者的路。

## 今日動態

### 廠商動態

- **[Cognition Devin 上架 iOS／iPadOS](https://techcrunch.com/2026/12/22/cognition-brings-its-ai-coding-agent-devin-to-iphone-and-ipad)**（TechCrunch）：可從手機啟動任務、需要決策時推播、審查並合併 PR，支援語音；Pro 與 Max 在 App 內訂閱價為每月 $25.99 與 $259.99。只有 TechCrunch 一個來源。
  - **為什麼重要**：coding agent 的互動點從 IDE 移到手機通知，審查與合併的責任歸屬要先講清楚，手機上快速核准容易變成橡皮圖章。
- **[OpenAI GPT-6.2 Cyber](https://openai.com/index/introducing-gpt-6-2-cyber/)**（OpenAI）：資安專用模型，經 Daybreak Red 提供給選定客戶（含 Amazon Bedrock）。官方稱在 ExploitBench Plus 達 82.7%，Gemini Titanium 為 63.5%、Mythos 5.2 為 36.5%；為廠商自報，本站未見獨立重現，發布日期也待人工確認（頁面時間標記與媒體報導相差一天）。
  - **為什麼重要**：只給選定客戶的攻防模型，防守方現階段拿不到，同一份能力卻可能先被少數組織掌握。

### 模型與基礎設施

- **[Claude Opus 5.6 與 Sonnet 5.6](/posts/daily/2026-12-23-model-anthropic-claude-opus-5-6-sonnet-5-6)**（本站模型卡）：價格不變、1M context，Sonnet 5.6 成為 Free 方案預設；生物、資安等高風險請求會被分類器轉給較舊模型。
- **[Kimi K3.2 Flash](/posts/daily/2026-12-23-model-moonshot-ai-kimi-k3-2-flash)**（本站模型卡）：1M context、輸入 $0.30／輸出 $1.20（每百萬 token），官方建議由 K3.1 Pro 規劃、多個 Flash 並行執行；API 與權重數週後才開。
- **[Benchmark 異動](/posts/daily/2026-12-23-benchmark-multi)**（本站榜單追蹤）：CursorBench 4.1 由 GPT-6.3 Astra（Max）以 67.7% 登頂，Opus 5.6 首度進榜；AA Intelligence Index v5.1 由 Opus 5.6 以 64.8 居首。

### 資安事件

- **[pymilvus 3.0.6 投毒](/posts/daily/2026-12-23-security-pymilvus-pypi-trusted-publishing-stealer)**（本站資安警報）：攻擊者控制 merge bot 帳號直推 master 並發 release，Trusted Publishing 照單發布；payload 因 bug 未送出資料，仍建議回退 3.0.5 並輪換憑證。
- **[CVE-2026-70094 VS Code 偵錯器零點擊 RCE](https://finance.sina.com.cn/tech/roll/2026-12-22/doc-inkeypiy2613831.shtml)**（新浪財經轉述）：Pluto Security 指 Cursor、Google Antigravity 等 VS Code 系 AI IDE 在開啟惡意資料夾時、信任提示前就會執行程式碼；微軟已在 11 月 10 日於 VS Code 1.145.3 修補。本站只讀到中文媒體轉述，未見 Pluto 原始報告。
  - **為什麼重要**：用 VS Code 系 AI IDE 的團隊，先確認內建版本在 1.145.3 以上，再開外部來源的專案資料夾。
- **[F5 AI Guardrails SSRF（CVE-2026-144435）](https://cybersecuritytracker.ai/vulnerabilities/CVE-2026-144435)**（cybersecuritytracker）：CVSS 4.0 為 8.5，已有實際利用並列入 CISA KEV，修補期限 12 月 23 日；需管理員權限且為非預設設定。本站只讀到追蹤站頁面。

### 法規與治理

- **[白宮 AI 工作小組備忘錄](https://www.whitehouse.gov/wp-content/uploads/2026/12/SI_Force_Protecting_America.pdf)**（白宮）：18 頁法律備忘錄，要求各機關用既有法律處理兒童與家庭傷害、金融犯罪、網路攻擊與國安四類 AI 風險；未排除新立法，也未設期限與預算。
- **[Anthropic 速度上限試行結果](https://www.anthropic.com/news/piloting-a-speed-limit)**（Anthropic）：14 天等待期內，新前沿模型只有 0.3% 用量投入能力研究，前一代前 14 天約 12%；Anthropic 希望其他開發者與政策制定者參考。數字為公司自報。

### 區域動態

- **東亞（韓國）**：[Pickle 完成 $73M Series A](/posts/daily/2026-12-23-funding-pickle)（本站融資速報）；另有首爾企業 AI 新創 [Dalpha 完成 $35M A 輪](https://us.acrofan.com/detail.php?number=1030210)，由 K2 Investment Partners、Krafton 等參與，開發預測人類反應的 Social World Models。
- **南亞（印度）**：CCI 審查 Meta 封鎖 WhatsApp 第三方 agent 的指控，詳見上方深度分析。
- **歐洲**：[荷蘭 Desert Ant Labs 完成 €21M 種子輪](https://www.eu-startups.com/2026/12/dutch-ai-startup-desert-ant-labs-raises-e21-million-to-turn-your-cellphone-a-data-centre/)，Plural 與 Relentless 共同領投，做可直接在手機與筆電上執行的高效率模型。單一來源，本站未交叉驗證。
- **中東**：[杜拜 DIFC 施行修訂後的資料保護規則](https://gulfbusiness.com/en/2026/artificial-intelligence/difc-enacts-updated-data-protection-regulations-to-strengthen-ai-governance)，修訂 Regulation 10 並新增 Regulation 11 認證制度，釐清 AI 系統開發者與部署者責任；認證規定 2028 年 1 月 1 日起強制。DIFC 官網當日無法讀取，內容據媒體轉述。
- **非洲**：[肯亞央行收緊支付業者的 AI 規則](https://cioafrica.co/cbk-tightens-ai-rules-for-payment-providers-over-identity-fraud)，AI 開戶與身分驗證不得無人工監督，導入四級身分保證與深偽偵測，重大事件須 24 小時內通報。僅單一媒體來源，未讀到央行原文。
- **拉丁美洲**：[巴西眾議院將 AI 法案 2338/2023 的表決延到 2027 年 2 月初](https://latintimes.com/brazil-ai-bill-vote-delayed-february-2027-603248)；12 月 16 日的草案含最高全球營收 2% 的罰款與未成年人聊天機器人保護，文字仍可能修改。
- 台灣、東南亞、大洋洲：本次檢索未找到 48 小時內合格的 AI 事件，不收。

### 技術進展

今天的 [Arxiv Digest](/posts/daily/2026-12-23-ai-agent-arxiv-digest) 三篇論文共同指出：Agent 的安全網常常接不住東西。論文指出，即使整份快照還原，仍有一部分注入攻擊的傷害留下；規則一直可見，自我演化的 agent 仍可能違反；自我改進若只看單次驗證分數，可能留下的是運氣好的那一次。三篇都是模擬環境或小規模的初步證據，完整限制請看 Digest。框架更新方面，[OpenAI Agents SDK v0.29.0](https://github.com/openai/openai-agents-python/releases/tag/v0.29.0) 新增 A2A executor 與非串流 Runner 任務的協作式取消；[Cloudflare Agents SDK v0.38.0](https://developers.cloudflare.com/changelog/post/2026-12-22-pi-harness-pi-1-11) 的 PiHarness 升到 Pi 1.11，`session.abort()` 會歸還未處理的佇列訊息，Pi 1.10 以下不再支援。

### 商業案例 / 融資

- **[Pickle Series A $73M](/posts/daily/2026-12-23-funding-pickle)**（本站融資速報）：Altos Ventures 與 HongShan 領投；公司自稱韓國月活在兩個月內從約 4 萬增至 100 萬。
- **[Earendil 種子輪 $25M](/posts/daily/2026-12-23-funding-earendil)**（本站融資速報）：USV、Accel、Balderton 領投，同步釋出開源 agentic 作業系統 Pi Roam 公開 alpha。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Opus 5.6 在 FrontierCode 2.0 Main | 57.6%（Opus 5.5 為 47.3%） | [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) |
| Kimi K3.2 Flash 定價（每百萬 token） | 輸入 $0.30／輸出 $1.20 | [Moonshot](https://www.kimi.ai/blog/kimi-k3-2-flash) |
| Pickle A 輪 | 7,300 萬美元 | [Korea Times](https://koreatimes.co.kr/business/companies/20261222/ai-agent-pickle-draws-73-mil-investment) |
| Earendil 種子輪 | 2,500 萬美元 | [Earendil](https://earendil.com/posts/announcing-roam-and-seed/) |
| 新前沿模型等待期內投入能力研究的用量 | 0.3%（前一代約 12%） | [Anthropic](https://www.anthropic.com/news/piloting-a-speed-limit) |
| CursorBench 4.1 第一名 | GPT-6.3 Astra（Max）67.7% | [本站 Benchmark 異動](/posts/daily/2026-12-23-benchmark-multi) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-23](/posts/daily/2026-12-23-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-23](/posts/daily/2026-12-23-ai-agent-github-digest)
- [模型卡｜Claude Opus 5.6 與 Sonnet 5.6](/posts/daily/2026-12-23-model-anthropic-claude-opus-5-6-sonnet-5-6)
- [模型卡｜Kimi K3.2 Flash](/posts/daily/2026-12-23-model-moonshot-ai-kimi-k3-2-flash)
- [Benchmark 異動｜CursorBench 4.1、AA Coding Agent Index、AA Intelligence Index](/posts/daily/2026-12-23-benchmark-multi)
- [資安警報｜pymilvus 3.0.6 被投毒](/posts/daily/2026-12-23-security-pymilvus-pypi-trusted-publishing-stealer)
- [融資速報｜Pickle Series A $73M](/posts/daily/2026-12-23-funding-pickle)
- [融資速報｜Earendil Seed $25M](/posts/daily/2026-12-23-funding-earendil)
- [AI Engineer 面試日練 — 2026-12-23：ML System Design](/posts/daily/2026-12-23-ai-interview-daily)
- [Product Builder 面試日練 — 2026-12-23：Strategy & Execution](/posts/daily/2026-12-23-product-builder-interview-daily)

## 明日關注

- Meta 對印度 CCI 的回應，以及 CCI 是否決定立案：這會是第一個檢驗「封鎖第三方 agent」算不算濫用市場地位的案例。
- Kimi K3.2 Flash 的 API 與開放權重何時上線，上線後社群實測是否追得上官方的 Terminal-Bench 4.1 數字。
- pymilvus 事件的後續：Milvus 團隊的事後報告，以及其他專案是否出現同樣由 bot 帳號被接管的手法。

## 今日收穫

之前我把 A2A、MCP 這類開放協定當成「agent 互通」的答案；今天看到的是，協定只解決技術上能不能接，接不接得進去仍由平台決定。對台灣團隊來說，選接入路線時，要比的不只是協定支援度，還有這條通道的持有者有沒有封鎖第三方的紀錄與動機。

## 參考資料

- [Anthropic：Claude Opus 5.6 與 Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Meta：Muse Network 讓 agent 互相協調，agent 通道與網路效應](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/)
- [Moonshot：Kimi K3.2 Flash](https://www.kimi.ai/blog/kimi-k3-2-flash)
- [Earendil：Roam 與種子輪](https://earendil.com/posts/announcing-roam-and-seed/)
- [Korea Times：Pickle 融資](https://koreatimes.co.kr/business/companies/20261222/ai-agent-pickle-draws-73-mil-investment)
- [TechCrunch：Devin 上架 iPhone 與 iPad](https://techcrunch.com/2026/12/22/cognition-brings-its-ai-coding-agent-devin-to-iphone-and-ipad)
- [OpenAI Agents SDK v0.29.0](https://github.com/openai/openai-agents-python/releases/tag/v0.29.0)
- [Cloudflare Agents SDK：Pi 1.11 支援](https://developers.cloudflare.com/changelog/post/2026-12-22-pi-harness-pi-1-11)
- [新浪財經：CVE-2026-70094](https://finance.sina.com.cn/tech/roll/2026-12-22/doc-inkeypiy2613831.shtml)
- [cybersecuritytracker：CVE-2026-144435](https://cybersecuritytracker.ai/vulnerabilities/CVE-2026-144435)
- [白宮 AI 工作小組備忘錄](https://www.whitehouse.gov/wp-content/uploads/2026/12/SI_Force_Protecting_America.pdf)
- [經濟時報：WhatsApp 封鎖第三方 AI agent 與印度 CCI 審查，通道由持有者決定](https://economictimes.indiatimes.com/tech/technology/metas-whatsapp-ai-agent-ban-faces-cci-complaint-as-rivals-seek-interim-relief-in-india/articleshow/136952488.cms)
- [Gulf Business：DIFC 資料保護規則](https://gulfbusiness.com/en/2026/artificial-intelligence/difc-enacts-updated-data-protection-regulations-to-strengthen-ai-governance)
- [CIO Africa：肯亞央行 AI 規則](https://cioafrica.co/cbk-tightens-ai-rules-for-payment-providers-over-identity-fraud)
- [Latin Times：巴西 AI 法案表決延期](https://latintimes.com/brazil-ai-bill-vote-delayed-february-2027-603248)
- [Acrofan：Dalpha A 輪](https://us.acrofan.com/detail.php?number=1030210)
- [EU-Startups：Desert Ant Labs](https://www.eu-startups.com/2026/12/dutch-ai-startup-desert-ant-labs-raises-e21-million-to-turn-your-cellphone-a-data-centre/)
- [OpenAI：GPT-6.2 Cyber](https://openai.com/index/introducing-gpt-6-2-cyber/)
- [Anthropic：速度上限試行](https://www.anthropic.com/news/piloting-a-speed-limit)
