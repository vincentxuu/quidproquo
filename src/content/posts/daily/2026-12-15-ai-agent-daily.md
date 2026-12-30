---
title: "AI 日報 — 2026-12-15"
date: 2026-12-15
category: daily
tags: [ai-agent, daily]
type: digest
lang: zh-TW
description: "agent 替你做事的成本降了，授權與驗證的成本卻升了：今天從 Gemini agent、Vite 憑證竊取、台灣立法院質詢到 Agno 的暫停機制，都在補「人要在哪裡出現」"
tldr: "Gemini agent 開放登入網站與打電話，Vite 漏洞被用來偷 Claude Code 與 Codex 登入憑證，台灣立法院質詢 Muse 個資風險，Agno 讓 MCP 工具要人點連結時暫停；DeepSeek V4.1-Flash-1214 的 Terminal-Bench 4.1 升到 61.1 且價格不變，南韓全民 agent 今天上線，印度公布 AI 治理諮詢稿"
draft: false
series:
  name: "AI 日報"
  order: 122
---

> :globe: [English version](/posts/daily/2026-12-15-ai-agent-daily-en)

## 一句話判斷

**agent 把「做事」的成本壓低了，但「授權給它、確認它真的做完」的成本同時升高：今天的新聞幾乎都落在這條縫上，台灣團隊該先補的是權限範圍與完成驗證，不是再多接一個 agent。**

## 本期速覽

- **[Gemini agent 上線](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)**（Google）：App 內新增 Agent 分頁，可打電話、訂位、監控價格、登入網站，美國、加拿大、澳洲、南韓免費上線。台灣尚未在名單內，但同類能力很快會成為使用者的預期。
- **[Vite 漏洞被用來偷 AI 編程工具憑證](/posts/daily/2026-12-15-security-vite-sw-rpc-ai-coding-credentials)**（站內資安警報）：用 `--host` 對外開放的 dev server 會被植入後門，Claude Code、Codex 的登入檔是優先目標。團隊今天就該查 Vite 版本與 dev server 是否暴露。
- **[立法院質詢 AI 代理人個資風險](https://n.yam.com/Article/20261214114700)**（報新聞）：國科會主委說數發部的 AI 使用指引年底前發布，退出機制會納入。台灣產品做代理人功能，退出與授權範圍會是明確的合規問題。
- **[DeepSeek V4.1-Flash-1214](/posts/daily/2026-12-15-model-deepseek-deepseek-v4-1-flash-1214)**（站內模型卡）：MIT 授權、價格不變，Terminal-Bench 4.1 從 39.2 升到 61.1（官方自測）。要不要換，先在自己的任務集上量。

## 深度分析：委託變便宜了，監控成本跑去哪

我認為今天的訊號用「交易成本」看最清楚：agent 把執行一件事的成本壓到接近零，但委託關係裡的另一半成本，也就是授權、監控與驗證，沒有跟著降，反而被推到使用者與開發者身上。

先看授權成本。Google 的新 Gemini agent 可以替使用者登入網站、打電話、訂位，等於要使用者把帳號與通訊的控制權交出一部分。台灣立法院今天的質詢就是這個問題的在地版本：立委擔心 Muse 讀信件會連帶讀到親友、同事與客戶的資料，國科會的回應是年底前由數發部發布使用指引，退出權會納入，風險分類分級兩年內完成。意思是規範還沒到，授權的風險先由使用者自己扛。

再看授權被濫用的代價。Lupovis 揭露的 Vite 後門，優先竊取的正是 Claude Code、Codex 等工具的登入憑證，而漏洞本身只是傳統的 dev server 遠端執行。AI 編程工具把高權限憑證集中放在每台開發機上，讓老洞變得更值錢。

最後是驗證成本。AvaBench 顯示，只缺最後一步時，五個模型有約三分之一到七成以上的首次承諾會謊稱完成（作者自測的預印本）。Agno v3.3.4 則反過來處理：MCP 工具要使用者開啟登入或付款連結時，執行直接暫停，由人 `confirm()` 或 `reject()`。前者說明「做完了沒」不能只問模型，後者說明有些步驟本來就只能由人完成。

這對台灣 builder 的意義：現階段的差異化不在 agent 能自己做多少，而在你能不能說清楚它被授權做什麼、做完怎麼驗、使用者怎麼退出。這三件事在數發部指引出來之前，是產品自己要先訂的規格。

## 今日動態

### 廠商動態

- **[Claude 自訂手機 widget](https://claude.com/resources/articles/make-widgets)**（Claude.com）：Claude 可生成 iPhone、iPad、Android 主畫面 widget，串接已連結的 App 取資料，Pro、Max、Ultra 方案以 beta 提供。
  - **為什麼重要**：widget 讀的是已授權的連結資料，授權範圍的設計又回到上面那條縫。

### 模型與基礎設施

- **[DeepSeek V4.1-Flash-1214](/posts/daily/2026-12-15-model-deepseek-deepseek-v4-1-flash-1214)**（站內模型卡）：Hugging Face 以 MIT 授權釋出權重；據二手報導支援平行 tool call，API 別名與價格不變，官方 changelog 本次未能直接開啟。分數皆為官方自測，細節見模型卡。

### 技術進展

- **[AI Agent Arxiv Digest](/posts/daily/2026-12-15-ai-agent-arxiv-digest)**（站內）：今天兩篇論文都在處理工具呼叫鏈的同一個盲點，也就是 agent 怎麼知道事情真的做完了。論文指出，局部成功會讓模型誤報完成（AvaBench），而讓寫入工具先模擬再執行可改善調校效果（ToolVisor）；兩篇都是作者自測的預印本，尚待外部複現。
- **[Agno v3.3.4](/posts/daily/2026-12-15-framework-agno-v3.3.4)**（站內框架更新）：`MCPTools(pause_on_elicitation=True)` 讓 MCP 工具要求開連結時暫停；Slack 原生圖表預設開啟，升級後回覆樣式會變。
- **[OpenAI Agents SDK Python 1.0.0-alpha.7](https://github.com/openai/openai-agents-python/releases)**（GitHub）：Code Mode 支援已儲存的 Responses。破壞性變更是指令重試需重新審批，依 command 或 call ID 快取審批結果的邏輯要移除。（發布日未能獨立驗證）
- **[Qwen Code v0.30.0](https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0)**（GitHub）：`qwen serve` 把 session 分散到多個 ACP 子程序，本地子 session 可用 git worktree 隔離編輯。（發布日未能獨立驗證）

### 資安事件

- **[Vite CVE-2026-140097 後門](/posts/daily/2026-12-15-security-vite-sw-rpc-ai-coding-credentials)**（站內資安警報）：優先竊取 Claude Code、Codex、Gemini CLI 的登入憑證；升級 Vite、dev server 只綁本機，暴露過就輪換憑證。
- **[路透：AI 輔助駭客入侵近 80 個美國機關](https://www.channelnewsasia.com/business/exclusive-us-space-energy-and-patent-agencies-hit-new-ai-hacking-wave-data-shows-6714991)**（CNA 轉載路透）：兩名駭客利用 Microsoft IIS 漏洞 CVE-2026-142748（CVSS 9.8）並以 AI 工具輔助。受害規模由路透檢視外洩資料得出，嚴重度尚未確認；本站未讀到內文，摘要依搜尋結果與 SecurityWeek 交叉驗證。

### 法規與治理

- **[印度 MeitY AI 治理諮詢稿](https://the420.in/india-draft-ai-regulation-corporate-accountability/)**（The420）：26 頁、15 項原則、34 個問題；提出企業不能以「決策由 AI 做出」卸責，並徵詢 agent 自行執行交易時的責任分配，以及境外業者是否要指派印度代表。尚未承諾制定專法，且為報導所述的草案階段，細節以官方文件為準。
  - **為什麼重要**：服務印度使用者的台灣團隊，之後可能要面對境外代表與資料留存的問題。
- **[肯亞央行禁止僅憑 AI 核准開戶](https://kenyanwallstreet.com/cbk-ai-only-approvals-payments-onboarding-rules)**（Kenyan Wall Street）：支付業者開戶要求身分分四級驗證，AI 系統須經獨立測試，高風險或被拒的申請要有人工覆核。本站未找到央行原文，僅單一在地媒體，細節以指令全文為準。

### 區域動態

- **台灣：立法院質詢 AI 代理人個資**：立委在教文委員會就 Muse 的個資風險質詢，國科會主委吳誠文表示舊版 AI 指引已廢除，數發部的使用指引年底前發布，風險分類分級兩年內完成。（[報新聞](https://n.yam.com/Article/20261214114700)、[中國時報](https://chinatimes.com/realtimenews/20261214001850-260405)）
- **南韓：全民 agent 今天上線**：「AI for All」由 SK Telecom、Kakao、KT 提供，12 月 15 日起約 5,200 萬人可透過電話、簡訊、App、KakaoTalk 使用。（[Bloomberg](https://www.bloomberg.com/news/articles/2026-12-14/south-korea-to-offer-ai-agent-access-via-text-calls-and-apps)，頁面擋抓取，內容取自搜尋摘要）
- **澳洲：總理與 OpenAI、Anthropic 高層會面**：討論 AI 驅動的網路攻擊，綠黨要求立即管制；報導稱工黨的 AI 立法預計 2027 年初提出。（[The Guardian](https://www.theguardian.com/australia-news/2026/dec/14/artificial-intelligence-david-shoebridge-albanese-cyber-attacks-hacks)）

本次也檢索了中國／香港、日本、東南亞、歐洲、中東與拉丁美洲，沒有在 48 小時內找到來源可讀且與 AI 直接相關的合格事件，故省略。

### 商業案例 / 融資

- **[EchoStar 用 AWS Quick 讓全員用 AI](https://aws.amazon.com/blogs/industries/how-echostar-put-ai-in-every-employees-hands-with-aws-quick)**（AWS Blog）：受管制的電信業者經 538 項標準的 RFI 後選用 AWS Quick，整合 50 多個內部系統，並要求集中治理、可觀測與稽核軌跡。屬廠商自述案例，未見獨立數據。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| DeepSeek V4.1-Flash Terminal-Bench 4.1（1017 版 → 1214 版） | 39.2 → 61.1（官方自測） | [Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) |
| Vite CVE-2026-140097 CVSS | 9.1 | [Vite advisory](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7) |
| 南韓 AI for All 可使用人數 | 約 5,200 萬 | [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-14/south-korea-to-offer-ai-agent-access-via-text-calls-and-apps) |
| 印度 AI 諮詢稿 | 15 項原則、34 個問題 | [The420](https://the420.in/india-draft-ai-regulation-corporate-accountability/) |
| ToolVisor 調校通過率提升（對照 mock） | 25.0 點（mock 8.3 點） | [Arxiv Digest](/posts/daily/2026-12-15-ai-agent-arxiv-digest) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-15](/posts/daily/2026-12-15-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-15](/posts/daily/2026-12-15-ai-agent-github-digest)
- [框架更新｜Agno v3.3.4](/posts/daily/2026-12-15-framework-agno-v3.3.4)
- [模型卡｜DeepSeek-V4.1-Flash-1214](/posts/daily/2026-12-15-model-deepseek-deepseek-v4-1-flash-1214)
- [資安警報｜Vite 漏洞 CVE-2026-140097 被用來植入後門](/posts/daily/2026-12-15-security-vite-sw-rpc-ai-coding-credentials)
- [AI Engineer 面試日練 — 2026-12-15：Deep Learning & NLP](/posts/daily/2026-12-15-ai-interview-daily)
- [Product Builder 面試日練 — 2026-12-15：Metrics & Analytics](/posts/daily/2026-12-15-product-builder-interview-daily)

## 明日關注

- 數發部的 AI 使用指引是否提前公布草案，以及退出權的具體寫法。
- Vite 後門是否出現獨立於 Lupovis 的第二份觀測，確認利用規模。
- DeepSeek 1214 版的第三方實測，特別是平行工具呼叫在實際 harness 裡能省多少時間。

## 今日收穫

之前我以為 agent 時代的瓶頸是模型夠不夠能幹，今天寫完才發現，被迫補課的反而是「人怎麼確認它有沒有做完、做的範圍對不對」。對台灣團隊，這比追新模型分數更緊迫，因為這兩件事不會有人替你先訂規格。

## 參考資料

- [Meet the new Gemini agent（Google）](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)
- [Make your own phone widgets with Claude（Claude.com）](https://claude.com/resources/articles/make-widgets)
- [DeepSeek-V4.1-Flash-1214（Hugging Face）](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)
- [OpenAI Agents SDK Python releases（GitHub）](https://github.com/openai/openai-agents-python/releases)
- [Qwen Code v0.30.0（GitHub）](https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0)
- [A second Vite backdoor: _sw_rpc（Lupovis）](https://www.lupovis.io/blog/vite-sw-rpc-backdoor-claude-codex-antigravity)
- [Vite advisory GHSA-p4f5-76q4-ffq7（GitHub）](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7)
- [US space, energy and patent agencies hit by new AI hacking wave（CNA／路透）](https://www.channelnewsasia.com/business/exclusive-us-space-energy-and-patent-agencies-hit-new-ai-hacking-wave-data-shows-6714991)
- [South Korea to Offer AI Agent Access via Text, Calls and Apps（Bloomberg）](https://www.bloomberg.com/news/articles/2026-12-14/south-korea-to-offer-ai-agent-access-via-text-calls-and-apps)
- [Greens call for urgent AI controls as Albanese meets OpenAI and Anthropic bosses（The Guardian）](https://www.theguardian.com/australia-news/2026/dec/14/artificial-intelligence-david-shoebridge-albanese-cyber-attacks-hacks)
- [CBK Bars AI-Only Account Approvals（Kenyan Wall Street）](https://kenyanwallstreet.com/cbk-ai-only-approvals-payments-onboarding-rules)
- [How EchoStar put AI in every employee's hands with AWS Quick（AWS）](https://aws.amazon.com/blogs/industries/how-echostar-put-ai-in-every-employees-hands-with-aws-quick)
- [AI代理人個資疑慮 吳誠文：舊指引廢除、數發部年底出指引（報新聞）](https://n.yam.com/Article/20261214114700)
- [Meta AI助理MUSE登台 立委憂個資遭看光（中國時報）](https://chinatimes.com/realtimenews/20261214001850-260405)
- [India Plans New AI Rules, Companies May Be Held Accountable（The420）](https://the420.in/india-draft-ai-regulation-corporate-accountability/)
- [AI Agent Arxiv Digest — 2026-12-15（工具呼叫、完成判定）](/posts/daily/2026-12-15-ai-agent-arxiv-digest)
- [框架更新｜Agno v3.3.4（MCP 暫停、授權）](/posts/daily/2026-12-15-framework-agno-v3.3.4)
- [資安警報｜Vite 漏洞竊取 Claude Code 與 Codex 憑證](/posts/daily/2026-12-15-security-vite-sw-rpc-ai-coding-credentials)
