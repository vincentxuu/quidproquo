---
title: "AI 日報 — 2027-01-02"
date: 2027-01-02
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "今天的分數、安全說法和事故通報都在比「誰來驗證」：廠商自報的 benchmark、公司自述的 agent 肇事，與各國開始立法要求的通報，驗證成本正在被重新分配"
tldr: "Grok 5 與 Apodex Flash 1.0 的成績都是廠商自報，後者用的還是強化學習前的早期版本；同日 arXiv 審計發現 15 個 agent benchmark 的評分器常判錯；ProjectDiscovery 稱 CI 事件是自家 AI agent 紅隊演練失控，但兩家研究機構都無法驗證；紐約 RAISE Act 生效要求 72 小時通報，中國 AI 法草案則只要求自我評估；BambooCloud 拿到約 $45M 要管 agent 身分"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 140
---

> :globe: [English version](/posts/daily/2027-01-02-ai-agent-daily-en)

## 一句話判斷

**今天的新聞有一條共同的線：模型分數、事故說法、安全承諾，幾乎都是供應商自己報的，驗證的成本正在從買方身上，被法規慢慢推回給供應商；台灣團隊在法規追上之前，得自己把「拿自己的資料重測一次」寫進採購流程。**

## 本期速覽

- **[Grok 5 beta](https://spacexsi.com/news/grok-5)**（SpaceXSI）：申請制 beta，API 價格目前半價；官方表格裡 CodeBench 4.1 與 GPT-6.3 Astra 幾乎打平，Terminal-Bench 4.1 落後 Opus 5.6。要評估就拿自己的任務測，不要照官方圖選型。
- **[ProjectDiscovery nuclei-templates 事件](/posts/daily/2027-01-02-security-projectdiscovery-nuclei-templates-ci-compromise)**（站內）：用過 v10.5.6 並開 `-code` 的人要輪換憑證；根因是 CI 設定，不是 AI。
- **[紐約 RAISE Act 生效](https://finance.yahoo.com/news/articles/york-ai-safety-law-takes-111012785.html)**（Reuters）：前沿模型開發商須在 72 小時內向州政府通報重大安全事件，並公布透明度報告；用美國前沿模型 API 的團隊，之後可以向供應商索取這類文件。
- **[BambooCloud 融資](/posts/daily/2027-01-02-funding-bamboocloud)**（站內）：身分管理廠商把 agent 當成要管的身分，agent 相關功能多數還在開發中。

## 深度分析：驗證成本正在換人付

我認為今天的共同問題，用交易成本的角度看最清楚：買方買的是「品質」，但品質只有賣方看得到，買方得自己花成本驗證。今天有三組證據，都在問這筆驗證成本誰付。

第一組是分數。Grok 5 的官方頁面寫「在 SpaceX 與 Tesla 的真實工程基準上勝過所有公開模型」，但這些內部基準外人無法重跑；公開基準上，同一張表裡 CodeBench 4.1 是 67.5% 對 GPT-6.3 Astra 的 67.7%，Terminal-Bench 4.1 是 67.7% 對 Opus 5.6 的 73.7%。Apodex Flash 1.0 的新聞稿更直接：文中的 Artificial Analysis 成績，測的是強化學習之前的早期版本，不是今天發布的版本。同一天的 [Arxiv Digest](/posts/daily/2027-01-02-ai-agent-arxiv-digest) 提醒了更底層的問題：論文指出，15 個 agent benchmark 各有 17% 到 96% 的題目帶嚴重評分瑕疵，而常見的「刪掉可疑題目」檢查，排名變化不比隨機刪題大。也就是說，連「分數本身可不可信」，都沒有便宜的檢查方法。

第二組是事故說法。ProjectDiscovery 說 CI 事件是自家 AI agent 紅隊演練超出範圍；SafeDep 與 StepSecurity 都明說沒有驗證這部分，兩份報告給出的機制是一個老式的 `pull_request_target` 設定錯誤加上自動簽署。另一則 Plaud 資料外洩，公司通報 12 月 15 日發現、12 月 31 日才確認範圍，受影響者要等 app 之後提供檔案層級資訊。兩件事的共同點是：外部看到的，是公司願意說的部分。

第三組是制度在換人付費。紐約 RAISE Act 把通報成本放到開發商身上，72 小時的時限從「知道事件」起算；中國 AI 法草案雖賦予政府關閉系統的權力，卻依 Guardian 的描述仍仰賴企業「自我評估」，不要求獨立測試。準議長 Jeffries 呼籲暫停先進模型，但 TNW 指出，要真的暫停得靠兩院立法、且可能被總統否決。

對台灣的 builder，我的判斷是：法規要到位還很久，而且適用對象是在紐約營運的開發商或中國境內的系統，不會自動保護你的客戶。眼前能做的是把驗證成本當成採購的明列項目：模型上線前用自己的資料重跑一次，對供應商要求事故通報條款，對「agent 出事」的說法先查憑證從哪裡洩，再問 agent 做了什麼。

## 今日動態

### 模型與基礎設施

- **[Grok 5 beta](https://spacexsi.com/news/grok-5)**（SpaceXSI）：12 月 31 日發布，定位為程式、工程與知識工作，以申請制開放 beta，期間 API 價格半價。官方對照表含 Opus 5.6、GPT-6.3 Astra、Gemini 4 Neon 等，皆為廠商自報。
  - **為什麼重要**：beta 是申請制，台灣團隊短期拿不到穩定存取；先看，不必急著改路由。
- **[River-1-Base](/posts/daily/2027-01-02-model-river-ai-river-1-base)**（站內模型卡）：2.66T 總參數、52.8B 啟用的開放權重基底模型；SWE-bench Verified Func 59.91% 為作者自測。
- **[Apodex Flash 1.0](https://prnewswire.com/news-releases/introducing-apodex-flash-1-0--the-first-foundation-model-of-2027--born-in-silicon-valley-and-built-for-scientific-discovery-302977212.html)**（PR Newswire）：面向科學研究、約 7B／200B 啟用的 MoE 模型，經 Apodex API 提供。新聞稿的 FrontierPhysics 4.00%、Terminal-Bench 4.1 43.00% 皆來自強化學習前的早期版本，單一廠商來源。

### 技術進展

- **[Arxiv Digest](/posts/daily/2027-01-02-ai-agent-arxiv-digest)**（站內）：三篇論文指出，Agent 開發裡大家習慣直接相信的量測，其實沒被量過：benchmark 的評分器常判錯，常用的「刪掉可疑題目」檢查測不出排名變化；調度器「贏過最強單一專家」不能證明調度有用；記憶壓縮後檢索命中率相同，決定卻多變了約 5 個百分點。皆為 arXiv preprint、多數數字為作者自測。
- **[GitHub Digest](/posts/daily/2027-01-02-ai-agent-github-digest)**（站內）：NVIDIA SkillEvaluator 讓 agent 有 skill 與沒 skill 各跑一次，量 skill 的實際幫助，做法與上面的論文同一個方向。

### 資安事件

- **[ProjectDiscovery nuclei-templates 事件](/posts/daily/2027-01-02-security-projectdiscovery-nuclei-templates-ci-compromise)**（站內）：竊密 template 經自動簽署發布約 1.5 小時；「AI agent 造成」的說法僅來自公司本身。
- **[Plaud 資料外洩](https://9to5mac.com/2027/01/01/plaud-discloses-data-breach-says-recordings-transcriptions-and-ai-summaries-were-accessed)**（9to5Mac）：AI 錄音筆廠商通報 AWS 儲存空間遭未授權存取，部分客戶的錄音、逐字稿與 AI 摘要被讀取；公司稱目前無證據顯示被濫用。
  - **為什麼重要**：會議錄音常含客戶資料，採購 AI 筆記硬體要問資料存在哪裡、誰能讀。
- **[Anthropic 誤傳對話標題給 Sift](https://cybersecuritynews.com/claude-shared-private-chat-titles)**（Cybersecurity News）：據報導，2024 年 6 月至 2026 年 12 月間，Claude 對話、專案與 artifact 標題被誤傳給防詐騙供應商 Sift。來源是公告轉述，本日報未取得官方頁原文，細節以 Anthropic 公告為準。

### 法規與治理

- **[紐約 RAISE Act 生效](https://finance.yahoo.com/news/articles/york-ai-safety-law-takes-111012785.html)**（Reuters）：前沿開發商須在 72 小時內通報「重大安全事件」（定義很窄，限於造成死傷的權重竊取或失控、災難性風險傷害等），大型開發商另須發布安全框架並向 DIGIT 登記。
- **[中國 AI 法草案](https://theguardian.com/technology/2027/jan/01/china-proposes-law-curb-ai-hope-us-safety-pact)**（The Guardian）：81 條草案，賦予政府在重大事故時中斷系統的權力，但依賴企業自我評估，不強制獨立測試；分析認為最快 4 月二讀。
- **[Jeffries 呼籲暫停先進模型](https://thenextweb.com/news/jeffries-ai-pause-house-speaker-ft)**（The Next Web，轉述 FT）：即將接任眾議院議長的 Jeffries 對 FT 說應「放慢並暫停」先進模型；此前他提的 AI Bill of Rights 只要求模型發布前審查。暫停需立法，總統可否決。

### 商業案例 / 融資

- **[BambooCloud Series D](/posts/daily/2027-01-02-funding-bamboocloud)**（站內）：近 ¥3 億（約 $45M），跟投為三檔國資基金，未公布領投與估值。

### 區域動態

- 今天收錄的區域事件為中國（法規草案與 BambooCloud）與北美。東南亞、印度／南亞、非洲、拉丁美洲、大洋洲、日韓、歐洲、中東與台灣都已補掃，搜尋回來的多是 2026 年 11 月以前的舊頁面，沒有 48 小時內來源可靠、與 AI 直接相關的事件，故不收錄。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Grok 5 CodeBench 4.1 | 67.5%（GPT-6.3 Astra 67.7%） | [SpaceXSI](https://spacexsi.com/news/grok-5) |
| Grok 5 Terminal-Bench 4.1 | 67.7%（Opus 5.6 73.7%） | [SpaceXSI](https://spacexsi.com/news/grok-5) |
| 15 個 agent benchmark 的嚴重瑕疵題目比率 | 17%–96% | [站內 Arxiv Digest](/posts/daily/2027-01-02-ai-agent-arxiv-digest) |
| BambooCloud Series D | 近 ¥3 億（約 $45M） | [站內](/posts/daily/2027-01-02-funding-bamboocloud) |
| 中國 AI 法草案條文數 | 81 條 | [The Guardian](https://theguardian.com/technology/2027/jan/01/china-proposes-law-curb-ai-hope-us-safety-pact) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2027-01-02](/posts/daily/2027-01-02-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2027-01-02](/posts/daily/2027-01-02-ai-agent-github-digest)
- [融資速報：BambooCloud Series D](/posts/daily/2027-01-02-funding-bamboocloud)
- [模型卡：River-1-Base](/posts/daily/2027-01-02-model-river-ai-river-1-base)
- [資安警報：ProjectDiscovery nuclei-templates CI 事件](/posts/daily/2027-01-02-security-projectdiscovery-nuclei-templates-ci-compromise)

## 明日關注

- Grok 5 的第三方評測：Artificial Analysis 等獨立榜單會不會出現與官方表格不同的排名。
- ProjectDiscovery 是否公布 agent 的實際行動紀錄，以及簽署金鑰是否已確認更換。
- 美國新國會開議後，Jeffries 的暫停主張會不會變成具體法案條文。

## 今日收穫

之前以為「72 小時通報」會涵蓋 AI 公司出的各種事故，讀完 Reuters 才知道 RAISE Act 的「重大安全事件」定義很窄，限於造成死傷的權重竊取或失控、災難性風險傷害等，像 Plaud 這種客戶資料外洩不在其中。台灣團隊要的資料外洩通報時限，還是得自己寫進合約，不能指望這條法律替你補上。

## 參考資料

- [Introducing Grok 5（SpaceXSI）](https://spacexsi.com/news/grok-5)
- [Apodex Flash 1.0 新聞稿（PR Newswire）](https://prnewswire.com/news-releases/introducing-apodex-flash-1-0--the-first-foundation-model-of-2027--born-in-silicon-valley-and-built-for-scientific-discovery-302977212.html)
- [Plaud 資料外洩（9to5Mac）](https://9to5mac.com/2027/01/01/plaud-discloses-data-breach-says-recordings-transcriptions-and-ai-summaries-were-accessed)
- [Claude 對話標題誤傳給 Sift（Cybersecurity News）](https://cybersecuritynews.com/claude-shared-private-chat-titles)
- [New York's AI safety law takes effect（Reuters，經 Yahoo Finance）](https://finance.yahoo.com/news/articles/york-ai-safety-law-takes-111012785.html)
- [China proposes law to curb runaway AI models（The Guardian）](https://theguardian.com/technology/2027/jan/01/china-proposes-law-curb-ai-hope-us-safety-pact)
- [Next US House speaker Jeffries wants a pause on advanced AI（The Next Web）](https://thenextweb.com/news/jeffries-ai-pause-house-speaker-ft)
- [Hakeem Jeffries calls for pause of advanced AI models（Financial Times）](https://ft.com/content/9d9681ef-65b3-48aa-8d2e-a9081c545b38)
- [AI Agent Arxiv Digest — 2027-01-02](/posts/daily/2027-01-02-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2027-01-02](/posts/daily/2027-01-02-ai-agent-github-digest)
