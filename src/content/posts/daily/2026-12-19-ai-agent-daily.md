---
title: "AI 日報 — 2026-12-19"
date: 2026-12-19
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "中階價位正在兩頭被夾：Google 把 Flash 拉到跟新機型同價，開放權重的 Mistral 5 Flash 卻只要它的七分之一左右，台灣團隊該重算的是 12 月 31 日前的選型，不是等 1 月帳單"
tldr: "Google 發佈 Gemini Helium，定價 $1.50/$7.50，與 1 月起翻倍的 Gemini 3.8 Flash 同價；Mistral 5 Flash 開放權重、API 輸出 $0.60；摩根士丹利與 JPMorgan 把 agent 推進對帳與財富顧問流程；ServiceNow 修補 CVSS 9.3 沙箱逃逸；巴西、澳洲、阿聯酋、台灣同週推出 AI 治理動作"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 126
---

> :globe: [English version](/posts/daily/2026-12-19-ai-agent-daily-en)

## 一句話判斷

**中階價位正在被兩頭夾擊：閉源廠商把 Flash 級拉高到跟新機型同價，開放權重模型同時把同級價格壓到七分之一左右，台灣團隊要在 12 月 31 日前重做選型，而不是等 1 月帳單。**

## 本期速覽

- **[Gemini Helium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)**（Google）：輸入 $1.50、輸出 $7.50（每百萬 token），context 1M，性能數字為 Google 自報。正在用 Gemini 3.8 Flash 的團隊，現在就能拿 Helium 跑同一批 eval。
- **[Gemini 3.8 Flash 與 3.6 Flash 價格翻倍](/posts/daily/2026-12-19-pricing-google-gemini-3-flash-price-double)**（本站定價追蹤）：2027-01-01 起由 $0.75/$3.75 變 $1.50/$7.50，剩 13 天。
- **[Mistral 5 Nano 與 Flash](/posts/daily/2026-12-19-model-mistral-mistral-5)**（本站模型卡）：開放權重，Flash API 價格輸入 $0.21、輸出 $0.60；授權有營收與託管限制，採用前要讀。
- **[ServiceNow CVE-2026-138442](https://www.cve.org/CVERecord?id=CVE-2026-138442)**（CVE.org）：CVSS 9.3 的未驗證沙箱逃逸，自管實例要自己更新。

## 深度分析：中階價位被兩頭夾擊

我認為今天最值得串起來看的，是 agent 工作負載最常落腳的「中階價位」正在失去穩定性。用五力分析的角度，這是供應商議價力與替代品威脅同時變化。

第一股力量來自供應端。Google 官方定價頁顯示，Gemini 3.8 Flash 與 3.6 Flash 從 2027-01-01 起全部價格欄位翻倍，標準價變成 $1.50/$7.50（[本站定價追蹤](/posts/daily/2026-12-19-pricing-google-gemini-3-flash-price-double)）。同一天發佈的 [Gemini Helium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) 牌價也是 $1.50/$7.50，Google 自稱預設思考設定下與 Gemini Hydrogen 同分、輸出 token 少 40% 以上。兩件事擺在一起，我的推測是 Google 在把 Flash 使用者推向新機型：舊型號沒下架，但價格不再是理由。這是我從價格和時間點推出的判斷，Google 沒有這樣說。

第二股力量來自替代品。[Mistral 5 Flash](/posts/daily/2026-12-19-model-mistral-mistral-5) 是開放權重，Mistral 官方稱它與 Nano 占 Artificial Analysis 開放權重榜前五中的兩席；API 價格輸入 $0.21、輸出 $0.60，約為 Gemini 新 Flash 價的七分之一（輸入）到十二分之一（輸出）。但兩邊用的評測版本不同（Helium 是 v5.1、Mistral 是 v5.0.2），不能把分數直接相減，只能說「便宜很多，能力是否夠用要自己跑」。授權也不是純 MIT：年營收超過 10 億美元或經營模型託管服務者要另簽商業授權。

第三個證據來自需求端。[今天的 Arxiv Digest](/posts/daily/2026-12-19-ai-agent-arxiv-digest) 提到一篇 preprint，在 Sonnet 5 與 Gemini 3.8 Flash 上，調好的單一 Agent 追平或勝過多 Agent 系統，成本最多低三倍（作者自測，尚未外部復現）。如果結論成立，架構越簡單，每筆任務用的 token 越少，對單價上漲的敏感度也越低。

對台灣團隊的意義：我認為選型不該只看牌價，而要看「單價 × 每任務 token 數 × 換掉的成本」。具體做法是 12 月 31 日前用自己的 eval 跑 Helium、Mistral 5 Flash 與現有模型，再決定要不要搬。資料不能出境的企業客戶，開放權重加自管是可行路徑，但要先確認授權條款與 H100 級硬體的成本。

## 今日動態

### 模型與基礎設施

- **[GPT-Live-1.2](https://openai.com/index/introducing-gpt-live-1-2/)**（OpenAI）：全雙工影片語音模型，ChatGPT 能同時聽、說、看（鏡頭或螢幕分享），並同步進 API；5 項影片 benchmark 中 4 項高於或持平其他模型為 OpenAI 自報。
- **[Inkling Interaction](https://thinkingmachines.ai/news/inkling-interaction/)**（Thinking Machines Lab）：約 410B 總參數、11.6B 活躍的全雙工即時語音／影片／螢幕模型，對話同時可分出平行串流跑 agent 任務。Playground 目前僅限美國 18 歲以上，頁面未標日期。
  - **為什麼重要**：全雙工互動兩家同日出現，語音 agent 的競爭點從「聽得懂」移到「看得到螢幕還能同時做事」；繁中表現目前沒有公開數據，要自己測。
- **[Mistral 5 Nano 與 Flash](/posts/daily/2026-12-19-model-mistral-mistral-5)**：細節見本站模型卡。

### 廠商動態

- **[Anthropic Claude Conjectures](https://www.anthropic.com/conjectures)**（Anthropic）：公開 Claude 找出的生物學假說目錄，並提供最高 $1 億美元補助給科學家驗證，開源蛋白質結構比對演算法 VIA-align。這些假說尚未經獨立驗證，頁面未標日期。
- **[Box 與 Anthropic 擴大合作](https://blog.box.com/box-and-anthropic-expand-partnership-power-secure-agentic-work-across-enterprise-content)**（Box）：Box plugin for Claude 採用 MCP File Uploads，在既有 Box 權限下讀取與存回複雜檔案，新增金融服務與生命科學 skills。
- **[Google 廣告平台限制 AI agent](https://the-decoder.com/google-will-ban-ai-agents-from-accessing-its-ad-platforms-starting-in-january-2027)**（The Decoder）：2027 年 1 月起，AI agent 與自動化瀏覽器未經許可不得存取 Google Ad Manager 相關平台，改走官方 API。目前只有單一媒體來源，尚未在 Google 公開說明頁確認。
  - **為什麼重要**：做廣告投放自動化的 agent 團隊，要在 1 月前確認自己是走 API 還是瀏覽器操作。

### 企業導入

- **[摩根士丹利](https://claude.com/resources/articles/morgan-stanley-works-with-claude)**（Anthropic 客戶案例）：以 Claude Sonnet 4.6 為底的對帳 agent，不到五個月上線，首月處理 18,000 筆差異，計畫換成 Opus 5.5。屬廠商自述。
- **[JPMorgan](https://cnbc.com/2026/12/17/jpmorgan-wealth-management-ai-agents.html)**（CNBC）：向 10,893 位財富顧問上線 25 個以上專責 agent，由協調器依任務挑 agent 與模型。JPMorgan 官方稿未見，以 CNBC 訪談為準。

### 技術進展

- **[Arxiv Digest](/posts/daily/2026-12-19-ai-agent-arxiv-digest)**：今天三篇 preprint 都在檢查「多出來的那一層」：單一 Agent 對照多 Agent、隱藏狀態通訊通道、記憶合併後撤銷來源的殘留。論文指出多一層不一定換到更好的結果，但三篇都是作者自測，證據成熟度不同，細節留在 Digest。
- **[Microsoft Agent Framework python-1.29.0](https://github.com/microsoft/agent-framework/releases/tag/python-1.29.0)**（GitHub）：為 AgentLoopMiddleware 加上 token、成本與時間預算；ag-ui 與 Claude 套件有破壞性變更。release 頁面沒標日期，日期取自彙整站。
- **[GitHub Digest](/posts/daily/2026-12-19-ai-agent-github-digest)**與 **[Sakana Code](/posts/daily/2026-12-19-tool-sakana-code)**：技能包、本機優先的會議筆記，以及 middleware 可換成 WebAssembly 的 Rust coding agent，細節見各篇。

### 資安事件

- **[ServiceNow AI Platform 沙箱逃逸](https://www.cve.org/CVERecord?id=CVE-2026-138442)**（CVE.org）：CVE-2026-138442（CVSS v4 9.3），未登入者可繞過腳本沙箱執行任意程式碼。CVE 紀錄稱修補前偵測到「有限度利用」，ServiceNow 公告 KB3241765 則稱未發現惡意利用，兩份說法不一致。託管實例已修，自管客戶需更新。

### 法規與治理

- **[南韓 AI agent 代購代付實證](https://yna.co.kr/view/AKR20261218058500017)**（Yonhap）：2027 年與金融、電商業者驗證 agent 身分、使用者授權委託、意圖驗證與交易追蹤，並設「AI Agent Open Lab」。
- **[印度傳喚 Meta](https://hindustantimes.com/business/govt-to-summon-meta-over-whatsapp-restrictions-on-rival-ai-assistants-amid-muse-launch-101797610359409.html)**（Hindustan Times）：WhatsApp Business API 禁止第三方通用 AI 助理，Meta 自家 Muse 兩天前剛在印度上線。各報導皆源自 PTI，未算獨立交叉驗證。
- **[Schumer：AI 護欄是新國會首要議程](https://channelnewsasia.com/business/schumer-says-putting-guardrails-ai-will-top-democrats-agenda-in-new-congress-6726146)**（CNA 轉載路透）：1 月起的立法重心預期從發展轉向管制，目前沒有具體法案。

### 區域動態

- **台灣：勞動部發布 AI 勞動權益指引**：12 月 15 日與數位發展部公布，五項原則含透明、隱私、人類監督；明載雇主不得以「用 AI 取代勞工」為目的，也不得僅因導入 AI 就直接終止勞動契約。（[焦點台灣](https://japan.focustaiwan.tw/politics/202612170001)）
  - **為什麼重要**：台灣團隊賣 agent 給企業時，客戶 HR 與法務很可能追問導入前風險評估與勞資溝通，產品文件要備好。
- **巴西：AI 法案進入表決倒數**：眾議院 12 月 16 日通過 PL 2.338/2023 的急迫程序，預計 12 月 21 日再試著在兩院表決，國會 12 月 23 日休會；若沒共識可能拖到 2027 年。新版設 CBIA 協調機關，ANPD 擔任秘書處。（[CNN Brasil](https://cnnbrasil.com.br/politica/apos-orcamento-congresso-deve-buscar-consenso-sobre-regulamentacao-da-ia)）
- **澳洲：2027 年立法要求前沿模型開發者承擔六項義務**：總理 Albanese 在邁阿密表示，義務包含安全控管、獨立評測、事故即時通報、公開安全框架；尚無法案、罰則或「前沿」門檻。（[PPC Land 引總理辦公室逐字稿](https://ppc.land/australia-to-legislate-6-ai-safety-duties-in-2027-albanese-tells-ai-chiefs)）
- **阿聯酋：聯邦法令規範政府使用 AI**：12 月 8 日公布，政府機關須事前分級風險、保持人類監督，AI 不得取代主管機關的裁量權；私部門與自由區不在範圍內。另一項法令把資料中心納入聯邦發照。（[MEO](https://meobserver.news/technology-innovation/2026/12/18/uae-regulates-government-ai-use-and-brings-data-centres-under-federal-licensing)）
- **泰國：LINE 泰國預告 2027 年中推出聊天室 AI agent 服務**，並考慮 1 至 2 筆新創投資或併購；LINE 泰國使用者逾 5,600 萬。（[Bangkok Post](https://bangkokpost.com/business/general/3374375/line-to-introduce-ai-agents-revive-startup-investment)）

本期已檢索東南亞、非洲、拉丁美洲、大洋洲、中東與台灣；中國與日本沒有找到當日合格的 AI 直接相關事件，非洲只查到小額早期融資與尚無協議的會談，未收錄。

### 融資

- **[Kira](/posts/daily/2026-12-19-funding-kira)**：教育 AI 平台 Series B $35M，NEA 與 Solari Capital 共同領投。
- **[SuperDial](/posts/daily/2026-12-19-funding-superdial)**：醫療帳務語音 agent Series B $38.5M（含債務額度），N47 領投。
- **[Ellipsis Health](https://www.businesswire.com/news/home/20261217064709/en/Ellipsis-Health-Raises-%2470-Million-Series-B-to-Build-the-AI-Clinical-Operating-System-for-Continuous-Care)**（BusinessWire）：醫療語音 AI，$70M B 輪，CVS Health Ventures 與 Salesforce 共同領投，公司稱過去 12 個月成長八倍，估值未公開。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Gemini Helium 定價 | $1.50 輸入／$7.50 輸出（每百萬 token） | [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) |
| Gemini 3.8 Flash 2027-01-01 新價 | $1.50／$7.50，舊價 $0.75／$3.75 | [本站定價追蹤](/posts/daily/2026-12-19-pricing-google-gemini-3-flash-price-double) |
| Mistral 5 Flash API 價格 | $0.21 輸入／$0.60 輸出 | [本站模型卡](/posts/daily/2026-12-19-model-mistral-mistral-5) |
| JPMorgan agent 平台涵蓋顧問數 | 10,893 人，管理 $5.01 兆客戶資產 | [CNBC](https://cnbc.com/2026/12/17/jpmorgan-wealth-management-ai-agents.html) |
| 摩根士丹利對帳 agent 首月處理差異 | 18,000 筆 | [Anthropic](https://claude.com/resources/articles/morgan-stanley-works-with-claude) |
| ServiceNow 漏洞 CVSS v4 | 9.3 | [CVE.org](https://www.cve.org/CVERecord?id=CVE-2026-138442) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-19](/posts/daily/2026-12-19-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-19](/posts/daily/2026-12-19-ai-agent-github-digest)
- [模型卡｜Mistral 5 Nano 與 Flash](/posts/daily/2026-12-19-model-mistral-mistral-5)
- [定價追蹤｜Gemini 3.8 Flash 與 3.6 Flash 價格翻倍](/posts/daily/2026-12-19-pricing-google-gemini-3-flash-price-double)
- [融資速報｜Kira Series B $35M](/posts/daily/2026-12-19-funding-kira)
- [融資速報｜SuperDial Series B $38.5M](/posts/daily/2026-12-19-funding-superdial)
- [工具推薦｜Sakana Code](/posts/daily/2026-12-19-tool-sakana-code)
- [AI Engineer 面試日練 2026-12-19](/posts/daily/2026-12-19-ai-interview-daily)
- [Product Builder 面試日練 2026-12-19](/posts/daily/2026-12-19-product-builder-interview-daily)

## 明日關注

- 巴西國會 12 月 21 日是否真的表決 AI 法案；沒過就拖到 2027 年，跨國 agent 產品的合規時程跟著延後。
- Gemini Helium 的第三方獨立評測與繁中實測，能不能支撐 Google 自報的「輸出 token 少 40%」。
- ServiceNow 自管客戶的更新進度，以及 CVE 與廠商公告對「是否已遭利用」的說法會不會被統一。

## 今日收穫

我之前以為「便宜的 Flash 級」是個會一直留在原價的位置，今天才看清楚它其實是廠商的選擇：Google 可以不下架、只改價，就把你導向它想賣的型號。對台灣團隊來說，更實際的認知是：價格表上要多一個欄位，叫「這個價格什麼時候到期」。

## 參考資料

- [定價追蹤｜Gemini 3.8 Flash 與 3.6 Flash 價格翻倍（中階價位分析依據）](/posts/daily/2026-12-19-pricing-google-gemini-3-flash-price-double)
- [Introducing Gemini Helium — Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)
- [Introducing GPT-Live-1.2 — OpenAI](https://openai.com/index/introducing-gpt-live-1-2/)
- [Mistral 5. Nano and Flash — Mistral](https://mistral.ai/news/mistral-5/)
- [Morgan Stanley works with Claude — Anthropic](https://claude.com/resources/articles/morgan-stanley-works-with-claude)
- [JPMorgan 財富顧問 AI agent — CNBC](https://cnbc.com/2026/12/17/jpmorgan-wealth-management-ai-agents.html)
- [CVE-2026-138442 — CVE.org](https://www.cve.org/CVERecord?id=CVE-2026-138442)
- [Box 與 Anthropic 擴大合作 — Box](https://blog.box.com/box-and-anthropic-expand-partnership-power-secure-agentic-work-across-enterprise-content)
- [Microsoft Agent Framework python-1.29.0 — GitHub](https://github.com/microsoft/agent-framework/releases/tag/python-1.29.0)
- [Ellipsis Health $70M Series B — BusinessWire](https://www.businesswire.com/news/home/20261217064709/en/Ellipsis-Health-Raises-%2470-Million-Series-B-to-Build-the-AI-Clinical-Operating-System-for-Continuous-Care)
- [南韓 AI agent 代購代付實證 — Yonhap](https://yna.co.kr/view/AKR20261218058500017)
- [印度傳喚 Meta — Hindustan Times](https://hindustantimes.com/business/govt-to-summon-meta-over-whatsapp-restrictions-on-rival-ai-assistants-amid-muse-launch-101797610359409.html)
- [Schumer AI 護欄 — CNA](https://channelnewsasia.com/business/schumer-says-putting-guardrails-ai-will-top-democrats-agenda-in-new-congress-6726146)
- [LINE 泰國 AI agent — Bangkok Post](https://bangkokpost.com/business/general/3374375/line-to-introduce-ai-agents-revive-startup-investment)
- [AI 日報 — 2026-12-18（前一日 Gemini 4 與 Flash 價格脈絡）](/posts/daily/2026-12-18-ai-agent-daily)
- [AI Agent Arxiv Digest — 2026-12-19](/posts/daily/2026-12-19-ai-agent-arxiv-digest)
- [Claude Conjectures — Anthropic](https://www.anthropic.com/conjectures)
- [Inkling Interaction — Thinking Machines Lab](https://thinkingmachines.ai/news/inkling-interaction/)
- [Google 廣告平台限制 AI agent — The Decoder](https://the-decoder.com/google-will-ban-ai-agents-from-accessing-its-ad-platforms-starting-in-january-2027)
- [勞動部 AI 勞動權益指引 — 焦點台灣](https://japan.focustaiwan.tw/politics/202612170001)
- [巴西 AI 法案 — CNN Brasil](https://cnnbrasil.com.br/politica/apos-orcamento-congresso-deve-buscar-consenso-sobre-regulamentacao-da-ia)
- [澳洲 AI 安全義務 — PPC Land](https://ppc.land/australia-to-legislate-6-ai-safety-duties-in-2027-albanese-tells-ai-chiefs)
- [阿聯酋政府 AI 法令 — MEO](https://meobserver.news/technology-innovation/2026/12/18/uae-regulates-government-ai-use-and-brings-data-centres-under-federal-licensing)
