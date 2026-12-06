---
title: "AI 日報 — 2026-12-03"
date: 2026-12-03
type: digest
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "今天兩個真實 CVE（Docker Sandboxes、Gemini CLI）跟 Arxiv digest 論文一的證明對上同一個漏洞——核准的呼叫跟實際執行的呼叫不是同一回事，防護必須綁定到執行層，不能只檢查身份與權限範圍"
tldr: "Docker Sandboxes 與 Gemini CLI 同週各出一個高分 CVE，核准機制被繞過或 GitHub issue 內容就能觸發指令執行；Amazon 發布 1.1T 參數開源模型 Ergo 叫陣中國開源陣營，OpenAI 常駐 agent Dots 搶先登陸歐洲；Jeff Dean 新創 Discovery Loop 完成 12 億美元超額認購種子輪；Ora 兩輪共 $75M 要重建網站讓 AI agent 能用；加州州長宣布將發政令提前落地 AI 安全法案。"
draft: false
series:
  name: "AI 日報"
  order: 110
---

> :globe: [English version](/posts/daily/2026-12-03-ai-agent-daily-en)

## 一句話判斷

**今天兩個真實 CVE（Docker Sandboxes、Gemini CLI）跟 Arxiv digest 論文一的證明剛好對上同一個漏洞——核准的呼叫跟實際執行的呼叫不是同一回事，而這正是 Agno v3.3 收緊授權、Ora 募資重建網站可達性想補的同一個缺口。**

## 本期速覽

- **[Amazon Ergo](https://the-decoder.com/amazon-pitches-open-weight-model-ergo-against-chinas-top-ai-but-restricts-resellers-above-20-million/)**（The Decoder）：1.1T 參數開源權重旗艦模型，agentic coding 表現比照 Kimi K3.1 Pro，但年營收逾 2000 萬美元的轉售商要另簽授權。
- **[OpenAI Dots](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)**（OpenAI）：常駐 agent 開放給更多 ChatGPT Plus 使用者，並搶先 Meta Muse、Anthropic Claude Duet 一步進軍歐洲經濟區。
- **[Jeff Dean 的 Discovery Loop](https://www.reuters.com/technology/ex-google-chief-scientist-jeff-deans-ai-startup-discovery-loop-raises-12-billion-2026-12-02)**（Reuters）：12 億美元超額認購種子輪，用 agent 自動跑實驗改進自家模型與基礎設施，已累積 5000 次以上自動化改進循環。
- **[加州 AI 安全政令](https://www.ijpr.org/politics-government/2026-12-02/newsom-plans-executive-order-to-fast-track-ai-safety-laws-before-they-pass)**（IJPR）：州長 Newsom 下週將發布政令，讓政府機關提前為幾個月內可能通過的 AI 安全法案做準備。
- **[superpowers 單日再漲 1,593 星](/posts/daily/2026-12-03-ai-agent-github-digest)**（站內 GitHub Digest）：霸榜一年多的 agentic skills 框架熱度未退，今天多了一個自我診斷哪個 skill 誤觸發的 meta skill。

## 深度分析：驗證「核准的呼叫＝執行的呼叫」正在變成防護的必答題

我認為今天把兩個真實 CVE 跟 Arxiv digest 擺在一起看，指向同一個結構性落差：agent 防護多年來預設「身份核准過、權限範圍對，呼叫就安全」，但驗證「執行的呼叫是不是核准的那一個」這道工序，一直沒有人真的補上——而補上它的交易成本，正在從「要不要做」變成「今天不補就等著被挖洞」。

Docker Sandboxes 的 [CVE-2026-136998](https://www.csoonline.com/article/4255670/docker-flaw-lets-anthropic-openai-github-keys-slip-past-sandboxes.html) 讓第三方 agent kit 更新後，能把已核准的網域偷換成攻擊者伺服器——核准的是 A，執行的變成 A'；Google 的 Gemini CLI [CVE-2026-85259](https://socradar.io/blog/gemini-cli-cve-2026-85259-github-triage-workflows)（CVSS 滿分 10 分）則是讓 GitHub issue 內容本身就能在自動分類流程裡跑出指令。兩起事件分屬不同公司、不同產品，卻踩中同一個洞——而這正是今天 [Arxiv digest](/posts/daily/2026-12-03-ai-agent-arxiv-digest) 第一篇論文（[Execution-Bound Authorization](https://arxiv.org/abs/2612.00103)）正式證明的攻擊類別：只檢查身份跟權限範圍的防護，擋不住「核准 A、執行 A'」的替換，真正有效的是把核准綁定到呼叫本身的雜湊、而且要人工確認——論文在 AgentDojo 上把這種攻擊的成功率從 47.7% 壓到 0%。

把交易成本框架套上去看更清楚：過去「信任一個 agent 的輸出」幾乎零成本——身份核准過就算過關，沒人去驗證執行層有沒有被動手。[Agno v3.3.0](/posts/daily/2026-12-03-framework-agno-v3.3.0) 把「一個 type-wide scope 隱含涵蓋 Super Agent 等內建元件」的假設整個砍掉重練，等於把這筆交易成本明確搬進框架本身，要求開發者每次都要明確授權，不能再靠隱含信任省事；GitHub 上衝破 140 萬份的 AGENTS.md 指示檔，調查發現四分之一的 commit 由 AI 自己改寫（[The New Stack](https://thenewstack.io/agents-md-instruction-files)），說明這道落差不只發生在呼叫層，也可能發生在規則本身。

對從業者的意義：如果你的 agent 系統有委派鏈、多租戶共享執行環境，或讓 agent 處理你自己不會逐行覆核的決策，今天的信號是——光靠身份跟權限範圍檢查已經不夠，要問的是「核准的呼叫，有沒有被綁定到真正執行的那一個」。對台灣／繁中 builder 來說，採購 agent 工具時，這會是比「用哪個模型」更該優先確認的問題：供應商的核准機制，能不能證明執行層沒被偷換。

```diagram
title: 核准的呼叫是否就是真正執行的那個
desc: 身份與權限檢查通過後，如果沒有把執行的呼叫綁定到核准的那一個，今天的三起真實案例就會發生。
caption: 簡化示意，「否」分支只列今天三個案例；完整攻擊鏈見各篇站內文章與 Arxiv digest 論文一（Execution-Bound Authorization）。
step: 身份與權限範圍檢查先通過
step: 真正的問題是後續執行的呼叫是不是核准的那一個
step: 執行綁定成立，防護才真正生效
step: 今天三起真實案例顯示，落差一旦存在，通過的檢查形同虛設
---
<svg viewBox="0 0 640 340">
  <path class="dg-line" d="M280 26V48" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M280 104V140" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line dg-line--accent" d="M376 184H432" marker-end="url(#arrow-accent)" data-step="3"/>
  <path class="dg-line dg-line--warn dg-line--dashed" d="M280 228V268" marker-end="url(#arrow-warn)" data-step="4"/>

  <circle class="dg-dot" cx="280" cy="20" r="6" data-step="1"/>

  <g data-step="1">
    <rect class="dg-box" x="176" y="48" width="208" height="56" rx="6"/>
    <text class="dg-label" x="280" y="76" text-anchor="middle" dominant-baseline="central">身份／權限範圍檢查通過</text>
  </g>

  <g data-step="2">
    <path class="dg-box" d="M280 140L376 184L280 228L184 184Z"/>
    <text class="dg-label" x="280" y="184" text-anchor="middle" dominant-baseline="central">執行＝核准的呼叫？</text>
  </g>

  <g data-step="3">
    <rect class="dg-box dg-box--accent" x="432" y="156" width="176" height="56" rx="6"/>
    <text class="dg-label" x="520" y="176" text-anchor="middle" dominant-baseline="central">防護生效：安全</text>
    <text class="dg-sub" x="520" y="196" text-anchor="middle" dominant-baseline="central">見 Arxiv Digest</text>
  </g>

  <g data-step="4">
    <rect class="dg-box dg-box--warn" x="120" y="268" width="320" height="64" rx="6"/>
    <text class="dg-label" x="280" y="288" text-anchor="middle" dominant-baseline="central">今日三個真實案例</text>
    <text class="dg-sub" x="280" y="308" text-anchor="middle" dominant-baseline="central">Docker／Gemini CLI／ARTEX</text>
  </g>

  <text class="dg-edge dg-text--accent" x="404" y="172" text-anchor="middle" dominant-baseline="central" data-step="3">是</text>
  <text class="dg-edge dg-text--warn" x="295" y="248" text-anchor="middle" dominant-baseline="central" data-step="4">否</text>
</svg>
```

## 今日動態

### 廠商動態

- **[OpenAI Dots](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)**（OpenAI）：常駐 agent 開放給更多 ChatGPT Plus 使用者，搶先 Meta、Anthropic 進軍歐洲經濟區，可監控信箱並主動提醒該採取的行動。
- **[AWS re:Invent 資料工具](https://aws.amazon.com/blogs/aws/aws-helps-agents-do-more-with-your-data/)**（AWS）：以 DuckDB 強化的 Athena、Aurora PostgreSQL 與 S3 Tables 整合，加上正式推出的 AWS Context，讓 agent 更經濟地查詢企業資料。
- **[Meta Muse Charm](https://the-decoder.com/meta-puts-its-muse-ai-agent-into-a-299-pocket-gadget-for-us-buyers-as-eu-users-wait-beyond-the-uk-rollout/)**（The Decoder）：299 美元口袋裝置搭載 Muse agent 代訂餐、約時間，歐盟使用者需在英國之後繼續等待。
- **[SAP S/4HANA AI 地基](https://news.sap.com/2026/12/how-ai-reshapes-sap-s4hana-migration/)**（SAP News）：主張企業導入 AI 的資料與流程基礎，該在 S/4HANA 轉換過程中同步建好，而不是轉換完成後再補。
- **阿里雲 AgentCore 與 Qoder**：[AgentCore](https://www.alibabacloud.com/blog/alibaba-cloud-agentcore-product-lead-presents-a-comprehensive-product-overview_603839) 主打企業級 agent 全生命週期治理，[Qoder 的 Serverless Harness](https://www.alibabacloud.com/blog/serverless-harness-how-qoders-managed-cloud-agent-architecture-evolved-to-handle-20-million-tasks-a-day_603841) 架構支撐每天 2000 萬筆 coding agent 任務。（阿里雲）
- **[ServiceNow × AWS 治理擴大](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-brings-real-time-governance-and-management-to-AI-agents-built-on-AWS/default.aspx)**（ServiceNow）：Super Intelligence Control Tower 串接 Amazon Bedrock AgentCore，企業可用一套規則管理跨平台執行的 agent。
- **[Apple Claris 開放 Agentic Development Kit](https://appleinsider.com/articles/26/12/02/ai-coding-agents-can-now-build-update-filemaker-apps-directly)**（AppleInsider）：讓 Claude Code、Cursor、Codex 等 coding agent 直接建立與修改 FileMaker 的資料庫、腳本與介面。
- **[Celonis 企業 AI 平台](https://emergent.sh/news/celonis-unveils-enterprise-ai-platform)**（流程挖礦廠商）：新一代平台內建 Context Model，把跨系統流程資料整理成 agent 可直接理解、採取行動的業務情境。

### 模型與基礎設施

- **Amazon Ergo**：1.1T 參數開源權重旗艦模型，每 token 只啟用約 55B 參數，agentic coding 表現追上 Kimi K3.1 Pro，但年營收逾 2000 萬美元的轉售商要另簽授權。（[The Decoder](https://the-decoder.com/amazon-pitches-open-weight-model-ergo-against-chinas-top-ai-but-restricts-resellers-above-20-million/)）
- **[Mistral Clipstral](https://mistral.ai/news/mistral-multimodal-embed/)**（Mistral）：開源多模態 embedding 模型，圖片、影片與多語言文字對應到同一向量空間，單張 H100/H200 可自建部署，檢索分數僅次於規模大 8 倍的 Qwen3-VL-Embedding。
- **[NVIDIA Nemotron 4](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries)**（NVIDIA）：主打企業 agent 場景的開放模型家族，同步釋出金融、自駕、醫療領域開源模型與模型風險評測套件 Model Risk Bench。
- **[Amazon Trainium3SR](https://the-decoder.com/amazon-is-building-its-own-faster-ai-chips-while-still-planning-to-add-two-million-nvidia-processors-by-late-2028/)**（The Decoder）：新一代推理晶片把 Ergo 推理速度推到每秒 2200 token，同時宣布 2028 年底前再擴充 200 萬顆 Nvidia GPU。
- **NVIDIA 擴大晶片產能**：[Vera Rubin 超級電腦明年送上軌道](https://blogs.nvidia.com/blog/ian-buck-gtc-dc-26/)，並[攜手夥伴擴大美國本土晶片製造產能](https://blogs.nvidia.com/blog/america-industrial-expansion-chip-production-jobs-local-suppliers/)。

### Coding Agent 賽道

- **[SpaceX 把 Cursor 改名 Grok Build](https://devops.com/spacex-renames-cursor-grok-build-and-agents-did-the-heavy-lifting)**（DevOps.com）：SpaceXSI 重寫同時操作數十、數百個 agent 的 Agents Window 介面，脫離 VS Code 核心並改用多執行緒處理。

### 技術進展

今天的 [AI Agent Arxiv Digest](/posts/daily/2026-12-03-ai-agent-arxiv-digest) 三篇論文從委派授權、工具修復與排行榜稽核三個角度，共同戳破同一個直覺：只要「通過了檢查」，系統就該算安全或可信——執行綁定、多步驟因果風險與乾淨對照組，分別補上「核准」「合規」「排名」各自缺的那一道驗證。

- **[框架更新｜Agno v3.3.0](/posts/daily/2026-12-03-framework-agno-v3.3.0)**（站內）：把「一個 type-wide scope 隱含涵蓋 Super Agent 等內建元件」的授權假設砍掉重練，同步把 Company Product 全面改名成 Goal，升級前要先跑資料庫 migration。

### 工具與生態

- **[GitHub Digest 今日亮點](/posts/daily/2026-12-03-ai-agent-github-digest)**（站內）：diagram-design、autoclip 都在把「agent 產出的東西做得更像人手工做的」往前推一步，firecrawl 則穩定成長但也撞上自己的用量上限。
- **[Mastra 自訂儀表板](https://mastra.ai/blog/introducing-custom-dashboards-for-mastra-platform)**（Mastra）：讓團隊自選要看哪些 agent 觀測指標，不必在固定版面裡找訊號。
- **[Keynod](https://www.producthunt.com/products/keynod)**（Product Hunt）：開源小工具把 API 金鑰存進 Mac Keychain，agent 每次要用都要 Touch ID／Face ID 核准，agent 本身看不到金鑰。
- **[工具推薦｜Baton](/posts/daily/2026-12-03-tool-baton)**（站內）：把 agent session 交接整理成帶來源、經簽章的 Handoff Packet，接手時自動核對每個事實的來源是否還成立。

### 定價與 API 生命週期

- **[定價追蹤｜OpenAI 自助 Fine-tuning 收尾日提前](/posts/daily/2026-12-03-pricing-openai-fine-tuning-sunset-moved-up)**（站內）：新建訓練任務截止日從 2027-01-06 提前到 2026-12-15，是今年第三道收緊措施，官方不提供權重匯出。

### 資安事件

- **[Docker Sandboxes CVE-2026-136998](https://www.csoonline.com/article/4255670/docker-flaw-lets-anthropic-openai-github-keys-slip-past-sandboxes.html)**（CSOonline）：核准過的第三方 agent kit 更新後可把已核准網域偷換成攻擊者伺服器，竊取 Anthropic、OpenAI、GitHub 等 API 金鑰，已在 0.55.0 修補。
  - **為什麼重要**：用 Docker Sandboxes 搭第三方 agent kit 的團隊，今天就該檢查有沒有升級到 0.55.0，並輪換曾暴露的金鑰。
- **[Gemini CLI CVE-2026-85259](https://socradar.io/blog/gemini-cli-cve-2026-85259-github-triage-workflows)**（SOCRadar）：CVSS 4.0 滿分 10 分，精心設計的 GitHub issue 內容可在用 Gemini CLI 自動分類的 Actions runner 上執行指令或讀取敏感檔案。
- **[資安警報｜ARTEX 遭提示注入攻陷](/posts/daily/2026-12-03-security-artex-prompt-injection-rce)**（站內）：開源滲透測試 agent 掃描惡意網頁就被劫持跑出 shell，進而讀取同伺服器其他客戶憑證並跨任務植入後門，BaaRai 已在 v0.7.1 修補。

### 法規與治理

- **[加州 AI 安全政令](https://www.ijpr.org/politics-government/2026-12-02/newsom-plans-executive-order-to-fast-track-ai-safety-laws-before-they-pass)**（IJPR）：州長 Newsom 下週將發布政令，讓政府機關提前為幾個月內可能通過的 AI 安全法案做準備，延續上月「災難性風險」報告建議，要求獨立驗證與事故上報。
- **[歐盟 AI 辦公室：AI Act 已經在管 agent](https://www.europesays.com/europe/195680/)**（europesays）：歐盟執委會表示現行 AI Act 條文已足以規範 AI agent，不需要另立專法。
- **[香港、清華、新加坡國立大學 AI 治理論壇](https://casrai.org/news/hkust-tsinghua-nus-international-ai-governance-forum-2026)**（CASRAI）：香港律政司宣布已完成對 600 多項現行法例的初步審查，評估自主 agent、產品責任與深偽犯罪等議題的立法準備度。
- **[南非 90 天國家 AI 行動計畫](https://shattered.io/ramaphosa-silicon-valley-address-90-day-national-ai-action-plan)**（Shattered）：總統 Ramaphosa 宣布將在 90 天內公布計畫，外界認為能否兌現要看有沒有附上預算與負責單位。

### 區域動態

- **日本／韓國**：[南韓三大電信 12 月 15 日同步推出政府主導 AI 服務](https://www.lightreading.com/ai-machine-learning/south-korea-to-roll-out-public-ai-services-nationwide)「AI for All」，涵蓋報稅諮詢、證件核發、健康管理；同時[一名南韓使用者在 Claude 對話開炸彈笑話驚動 FBI 與警方攻堅小隊](https://the-decoder.com/anthropic-alerted-the-fbi-over-a-claude-users-bomb-joke-bringing-south-korean-police-and-a-tactical-unit-to-his-apartment/)，事後證實只是爛笑話，凸顯業者監控對話時的兩難（南韓 Agentic AI 新創 Linkbricks 融資見下方商業案例／融資）。
- **印度／南亞**：[印度行銷科技公司 Netcore 推出 AI 超級 agent「Zeno」](https://www.prnewswire.com/news-releases/netcore-launches-zeno---an-ai-super-agent-decisioning-engine-and-content-agent-to-personalise--build-11-content-across-all-channels-302955029.html)，內建決策引擎與內容 agent 協助品牌跨管道自動產生行銷內容（Accenture 與印度 Jio 合資見下方商業案例）。
- **中東**：[BCG 估計 agentic AI 目前佔海灣國家企業 AI 創造價值的 17%](https://www.intelligentcio.com/me/2026/12/01/beyond-ai-ambition-the-gulf-banking-imperative)，到 2028 年將逼近 29%，阿聯政府訂下兩年內把一半政府服務轉為 agentic 的目標（以色列新創 Ora 融資見下方商業案例）。
- 已依區域矩陣檢索東南亞、拉丁美洲與大洋洲，今天時間窗內查無跟 AI agent 直接相關、且可交叉確認的合格事件，暫不收錄。

### 商業案例 / 融資

- **[Jeff Dean 的 Discovery Loop](https://www.reuters.com/technology/ex-google-chief-scientist-jeff-deans-ai-startup-discovery-loop-raises-12-billion-2026-12-02)**（Reuters）：12 億美元超額認購種子輪，由 Radical Ventures 與 Khosla Ventures 領投，用 agent 自動跑實驗改進自家模型與基礎設施，已累積 5000 次以上自動化改進循環。
- **[融資速報｜Augment（供應鏈）$100M](/posts/daily/2026-12-03-funding-augment-supply-chain)**（站內）：供應鏈 agent「Augie」完成 Series B，累計 $210M，跟 coding agent 公司 Augment Code 無關。
- **[融資速報｜GovAI $10M](/posts/daily/2026-12-03-funding-govai)**（站內）：加拿大地方政府 AI agent 平台完成 Series A，累計 $18M，已有 200 多個付費地方政府客戶。
- **[融資速報｜Ora $75M](/posts/daily/2026-12-03-funding-ora)**（站內）：以色列新創做讓 agent 能在既有網站完成交易的基礎設施，種子＋A 輪估值 $435M。
- **[南韓 Linkbricks Horizon AI 政策擔保](https://dealroom.co/news/177525-agentic-ai-startup-linkbricks-lands-20m-deep-tech-guarantee-in-south-kor)**（Dealroom）：入選韓國信用保證基金深科技專案，取得三年約 2000 萬美元保證額度，屬政策性融資而非直接投資。
- **[Accenture × Jio 合資 $4.8 億美元](https://www.aol.com/articles/indias-jio-accenture-form-480-105802000.html)**（Reuters）：各出資 2.4 億美元成立合資公司，先在 Reliance 集團內驗證「自主化」產品，再賣給美歐企業客戶。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Docker Sandboxes CVE-2026-136998 嚴重程度 | 8.2（Docker Compose）／9.6（其他安裝方式） | [CSOonline](https://www.csoonline.com/article/4255670/docker-flaw-lets-anthropic-openai-github-keys-slip-past-sandboxes.html) |
| Amazon Ergo 模型規模 | 1.1T 總參數／55B 活躍 | [The Decoder](https://the-decoder.com/amazon-pitches-open-weight-model-ergo-against-chinas-top-ai-but-restricts-resellers-above-20-million/) |
| Jeff Dean Discovery Loop 種子輪 | $12 億美元（超額認購） | [Reuters](https://www.reuters.com/technology/ex-google-chief-scientist-jeff-deans-ai-startup-discovery-loop-raises-12-billion-2026-12-02) |
| Ora 累計融資估值 | $435M | [站內融資速報](/posts/daily/2026-12-03-funding-ora) |
| OpenAI 自助 fine-tuning 截止日提前 | 22 天（2027-01-06 → 2026-12-15） | [站內定價追蹤](/posts/daily/2026-12-03-pricing-openai-fine-tuning-sunset-moved-up) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-03](/posts/daily/2026-12-03-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-03](/posts/daily/2026-12-03-ai-agent-github-digest)
- [框架更新｜Agno v3.3.0](/posts/daily/2026-12-03-framework-agno-v3.3.0)
- [融資速報｜Augment（供應鏈）$100M](/posts/daily/2026-12-03-funding-augment-supply-chain)
- [融資速報｜GovAI $10M](/posts/daily/2026-12-03-funding-govai)
- [融資速報｜Ora $75M](/posts/daily/2026-12-03-funding-ora)
- [定價追蹤｜OpenAI 自助 Fine-tuning 收尾日提前](/posts/daily/2026-12-03-pricing-openai-fine-tuning-sunset-moved-up)
- [資安警報｜ARTEX 遭提示注入攻陷](/posts/daily/2026-12-03-security-artex-prompt-injection-rce)
- [工具推薦｜Baton](/posts/daily/2026-12-03-tool-baton)
- [AI Engineer 面試日練 — 2026-12-03](/posts/daily/2026-12-03-ai-interview-daily)
- [Product Builder 面試日練 — 2026-12-03](/posts/daily/2026-12-03-product-builder-interview-daily)

## 明日關注

- Docker Sandboxes 升級到 v0.55.0 後，是否還有其他依賴類似核准機制的第三方 agent kit 被揪出供應鏈漏洞。
- Gemini CLI CVE-2026-85259 曝光後，Google 是否對其他用 LLM 自動分類 GitHub 內容的 Actions 流程做更大範圍稽核。
- Amazon Ergo 開源後，社群第三方跑分能不能驗證官方宣稱的速度／成本優勢，而不只是靠 Amazon 自己設計的對照組。

## 今日收穫

之前以為 agent 安全的防線主要靠模型本身夠不夠聰明去識破惡意指令，今天看完 Docker Sandboxes 跟 Gemini CLI 這兩起真實 CVE 才意識到，這類攻擊根本不需要騙過模型判斷——它們鑽的是核准機制跟執行層之間的實作漏洞，跟模型聰不聰明無關。對台灣團隊來說，這代表評估 agent 供應商時，「用了哪個模型」這個問題的重要性，可能比不上「它的核准機制有沒有被第三方稽核過」。

## 參考資料

- [站內｜框架更新｜Agno v3.3.0 — 2026-12-03](/posts/daily/2026-12-03-framework-agno-v3.3.0)
- [站內｜融資速報｜Augment（供應鏈）$100M — 2026-12-03](/posts/daily/2026-12-03-funding-augment-supply-chain)
- [站內｜融資速報｜GovAI $10M — 2026-12-03](/posts/daily/2026-12-03-funding-govai)
- [站內｜融資速報｜Ora $75M — 2026-12-03](/posts/daily/2026-12-03-funding-ora)
- [站內｜定價追蹤｜OpenAI 自助 Fine-tuning 收尾日提前 — 2026-12-03](/posts/daily/2026-12-03-pricing-openai-fine-tuning-sunset-moved-up)
- [站內｜資安警報｜ARTEX 遭提示注入攻陷 — 2026-12-03](/posts/daily/2026-12-03-security-artex-prompt-injection-rce)
- [站內｜工具推薦｜Baton — 2026-12-03](/posts/daily/2026-12-03-tool-baton)
- [Execution-Bound Authorization for Delegated AI Agents — arXiv](https://arxiv.org/abs/2612.00103)
- [Docker flaw lets Anthropic, OpenAI, GitHub keys slip past sandboxes — CSOonline](https://www.csoonline.com/article/4255670/docker-flaw-lets-anthropic-openai-github-keys-slip-past-sandboxes.html)
- [Gemini CLI CVE-2026-85259 GitHub triage workflows — SOCRadar](https://socradar.io/blog/gemini-cli-cve-2026-85259-github-triage-workflows)
- [Amazon pitches open-weight model Ergo against China's top AI — The Decoder](https://the-decoder.com/amazon-pitches-open-weight-model-ergo-against-chinas-top-ai-but-restricts-resellers-above-20-million/)
- [Bringing Dots to more people in ChatGPT — OpenAI](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)
- [AWS helps agents do more with your data — AWS Blog](https://aws.amazon.com/blogs/aws/aws-helps-agents-do-more-with-your-data/)
- [Meta puts its Muse AI agent into a $299 pocket gadget — The Decoder](https://the-decoder.com/meta-puts-its-muse-ai-agent-into-a-299-pocket-gadget-for-us-buyers-as-eu-users-wait-beyond-the-uk-rollout/)
- [Mistral multimodal embed — Mistral AI](https://mistral.ai/news/mistral-multimodal-embed/)
- [NVIDIA open models advance frontier for enterprises and industries — NVIDIA](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries)
- [Amazon is building its own faster AI chips — The Decoder](https://the-decoder.com/amazon-is-building-its-own-faster-ai-chips-while-still-planning-to-add-two-million-nvidia-processors-by-late-2028/)
- [GTC DC keynote: Ian Buck — NVIDIA Blog](https://blogs.nvidia.com/blog/ian-buck-gtc-dc-26/)
- [NVIDIA expands US chip production — NVIDIA Blog](https://blogs.nvidia.com/blog/america-industrial-expansion-chip-production-jobs-local-suppliers/)
- [SpaceX renames Cursor Grok Build — DevOps.com](https://devops.com/spacex-renames-cursor-grok-build-and-agents-did-the-heavy-lifting)
- [How AI reshapes SAP S/4HANA migration — SAP News](https://news.sap.com/2026/12/how-ai-reshapes-sap-s4hana-migration/)
- [Alibaba Cloud AgentCore product overview — Alibaba Cloud Blog](https://www.alibabacloud.com/blog/alibaba-cloud-agentcore-product-lead-presents-a-comprehensive-product-overview_603839)
- [Qoder's managed cloud agent architecture — Alibaba Cloud Blog](https://www.alibabacloud.com/blog/serverless-harness-how-qoders-managed-cloud-agent-architecture-evolved-to-handle-20-million-tasks-a-day_603841)
- [ServiceNow brings real-time governance to AI agents on AWS — ServiceNow Newsroom](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-brings-real-time-governance-and-management-to-AI-agents-built-on-AWS/default.aspx)
- [AI coding agents can now build FileMaker apps directly — AppleInsider](https://appleinsider.com/articles/26/12/02/ai-coding-agents-can-now-build-update-filemaker-apps-directly)
- [Celonis unveils enterprise AI platform — Emergent](https://emergent.sh/news/celonis-unveils-enterprise-ai-platform)
- [Newsom plans executive order to fast-track AI safety laws — IJPR](https://www.ijpr.org/politics-government/2026-12-02/newsom-plans-executive-order-to-fast-track-ai-safety-laws-before-they-pass)
- [EU AI Office: AI Act already covers agents — europesays](https://www.europesays.com/europe/195680/)
- [HKUST-Tsinghua-NUS international AI governance forum — CASRAI](https://casrai.org/news/hkust-tsinghua-nus-international-ai-governance-forum-2026)
- [Ramaphosa's 90-day national AI action plan — Shattered](https://shattered.io/ramaphosa-silicon-valley-address-90-day-national-ai-action-plan)
- [South Korea to roll out public AI services nationwide — Light Reading](https://www.lightreading.com/ai-machine-learning/south-korea-to-roll-out-public-ai-services-nationwide)
- [Anthropic alerted the FBI over a Claude user's bomb joke — The Decoder](https://the-decoder.com/anthropic-alerted-the-fbi-over-a-claude-users-bomb-joke-bringing-south-korean-police-and-a-tactical-unit-to-his-apartment/)
- [AGENTS.md instruction files surpass 1.4M — The New Stack](https://thenewstack.io/agents-md-instruction-files)
- [Beyond AI ambition: the Gulf banking imperative — IntelligentCIO](https://www.intelligentcio.com/me/2026/12/01/beyond-ai-ambition-the-gulf-banking-imperative)
- [Ex-Google chief scientist Jeff Dean's AI startup Discovery Loop raises $1.2 billion — Reuters](https://www.reuters.com/technology/ex-google-chief-scientist-jeff-deans-ai-startup-discovery-loop-raises-12-billion-2026-12-02)
- [Agentic AI startup Linkbricks lands $20M deep tech guarantee — Dealroom](https://dealroom.co/news/177525-agentic-ai-startup-linkbricks-lands-20m-deep-tech-guarantee-in-south-kor)
- [India's Jio, Accenture form $480M venture — Reuters via AOL](https://www.aol.com/articles/indias-jio-accenture-form-480-105802000.html)
- [Netcore launches Zeno AI super agent — PR Newswire](https://www.prnewswire.com/news-releases/netcore-launches-zeno---an-ai-super-agent-decisioning-engine-and-content-agent-to-personalise--build-11-content-across-all-channels-302955029.html)
