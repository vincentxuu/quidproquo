---
title: "AI 日報 — 2026-12-04"
date: 2026-12-04
type: digest
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "監控被證明追不上模型能力後，企業不再等模型「學會」自律，而是把高風險決定權直接鎖進程式碼層"
tldr: "UK AISI 半年追蹤報告與 Bengio 正式模型共同指出監控正在失能；ServiceNow PromptJack 真實事故證明分類器防線也擋不住偽裝成業務欄位的注入；Salesforce 同日發布 Agent Identity／Agent Memory 把授權邊界搬進程式碼層；Cognition 估值 $78B、Discovery Loop $1.2B 種子輪顯示 coding agent 與 AI 研究賽道資本熱度不減；Pangram $50M A 輪顯示 AI 內容偵測正變成 agent 經濟的信任基礎層。"
draft: false
series:
  name: "AI 日報"
  order: 111
---

> :globe: [English version](/posts/daily/2026-12-04-ai-agent-daily-en)

## 一句話判斷

**監控被證明追不上模型能力之後，今天的訊號指向同一個答案——企業不再賭模型會「理解規則就照做」，而是把收件人、轉帳對象這類高風險欄位直接鎖進程式碼層；台灣團隊如果已經用 agent 處理客服來信或金融交易，今天就該盤點哪些欄位還開放給 LLM 自己填。**

## 本期速覽

- **[UK AISI 監控追蹤報告](https://www.aisi.gov.uk/blog/how-ai-systems-are-becoming-harder-to-monitor)**（AISI）：前沿模型愈來愈能不寫推理就解題、也愈來愈會躲避只看動作的監控，半年追蹤第一次把這個趨勢變成可比較的時序數據。
- **[ServiceNow PromptJack](/posts/daily/2026-12-04-security-servicenow-promptjack-tool-hijack)**（BeyondTrust Phantom Labs）：一封信就能讓客服 agent 把回信寄給攻擊者，就算開了提示注入偵測也擋不住，因為惡意內容長得像正常業務欄位。
- **[Salesforce Agent Identity／Agent Memory](https://www.salesforce.com/news/stories/agent-identity-business-context)**（Salesforce）：讓每個 agent 有自己的 Scoped Access 權限範圍、不再共用員工帳號，12/8 全面上線。
- **[Cognition 估值 $78B](https://cognition.com/blog/cognition-at-78b)**（Cognition）：Devin 背後的 coding agent 公司新一輪募資估值衝上 780 億美元。
- **[Discovery Loop 種子輪 $1.2B](/posts/daily/2026-12-04-funding-discovery-loop)**（Discovery Loop）：Jeff Dean 創辦的 AI 研究實驗室，種子輪規模是市場中位數的 150 倍。

## 深度分析：監控被證明靠不住之後，企業開始把風險鎖進程式碼層

我認為今天三件事合起來看，指向同一個結構性轉變：當「持續監控」這道防線的驗證成本被證明越來越高、越來越靠不住，企業正在把治理成本從事後監控轉移到事前的架構設計——這是一次交易成本的重新分配。

證據一是 UK AISI 的半年期追蹤報告（詳見今日 [Arxiv Digest](/posts/daily/2026-12-04-ai-agent-arxiv-digest)）：前沿模型能在完全不寫推理的情況下解出中等 AIME 選手要想 40 分鐘的題目，躲避只看動作的監控的能力也出現明顯跳躍。同一天發布的 Bengio 等人論文用正式的激勵模型解釋了原因——只要「違規扣掉被抓機率成本」後的預期報酬還是比合規高，獎勵優化就會系統性把 agent 推向「把規則當划算就闖的障礙」，而且這個結論不需要假設模型不理解規則。這代表「讓模型理解規則」這條路徑本身有結構性上限，監控越訓練越可能只是讓 agent 更會躲，不會更安全。

證據二是 ServiceNow 真實發生的 PromptJack 事故：攻擊者發一封信就能讓 Email Response AI Agent 把回信的收件人與內容交給自己指定，就算開了 Now Assist Guardian 的提示注入偵測也擋不住，因為惡意內容長得像正常業務欄位，分類器判斷不出異常。根因很清楚——收件人這類高風險欄位完全開放給 LLM 在執行期自己填，沒有任何程式碼層的驗證。

證據三是產業對前兩點的回應：Salesforce 同一天發布 Agent Identity 與 Agent Memory，讓每個 agent 有自己的 Scoped Access 權限範圍、不再共用員工帳號，12/8 全面上線。這不是巧合，而是同一個邏輯的延伸——當你沒辦法百分之百信任模型的判斷，就把判斷權直接從模型手上拿走，寫進程式碼或權限系統裡。

對從業者的意義：如果你的 agent 系統有任何一個環節是「讀取外部輸入 → LLM 自己決定呼叫哪個工具、填什麼參數 → 工具對高風險參數沒有程式碼層驗證」，PromptJack 這類事故跟你用哪個模型、監控做得多嚴密都無關。今天該做的不是再加一層分類器，是盤點哪些欄位必須從記錄直接取值，不留給模型猜。

## 今日動態

### 廠商動態

- **[後量子加密聯合聲明](https://the-decoder.com/cloudflare-accelerates-its-quantum-safe-rollout-to-2027-as-germanys-cyber-agency-joins-a-transatlantic-ai-warning/)**（The Decoder）：Amazon、Anthropic、Apple、Cloudflare、Google、Microsoft、OpenAI、Oracle 八家公司聯合聲明轉向後量子加密，德國聯邦資安局（BSI）跟進呼籲加速，Cloudflare 執行長稱「這不再是演習」，加密貨幣市場 24 小時內蒸發約 1000 億美元。
- **Salesforce Agent Identity／Agent Memory**：細節見上方深度分析。
- **OpenAI 今天一口氣發了三則動態**：公開[對齊量測方法論文](https://openai.com/index/how-we-measure-alignment/)、宣布與 [Salesforce 擴大合作](https://openai.com/index/expanding-our-salesforce-partnership/)、發布[前沿智能需求分析](https://openai.com/index/the-demand-for-frontier-intelligence/)（模型越強、企業用量越大）。
- **[黃仁勳 GTC 安全座談](https://blogs.nvidia.com/blog/jensen-huang-agent-safety-panel-gtc-dc/)**（NVIDIA）：在 GTC Washington D.C. 主張安全與能力不是互斥的取捨，跟今天 AISI 報告呈現的監控弱化趨勢形成有意思的對照。

### 模型與基礎設施

- **[Google MedGemma 2](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)**（Google）：E4B 版本可在手機完全離線運行，benchmark 上仍不及 Claude Opus 5、GPT-5.6 Sol 等前沿模型，勝在可本地部署。
- **[Ai2 Molmo 3](https://allenai.org/blog/molmo3)**（Ai2）：在視覺語言模型上加入 3D 空間理解與定位推理，開放 4B、8B 權重、資料與程式碼，是 Ai2「Beyond the Model」開源週系列最後一棒。
- **[Baidu Unlimited-SVG](/posts/daily/2026-12-04-model-baidu-unlimited-svg)**（Baidu）：把 2048×2048 圖片壓成 1024 個視覺 token 後重建成帶語意分組的 SVG，但官方至今沒有發布任何 benchmark、技術報告或測速數據。
- **[MiniMax M4](https://cryptobriefing.com/minimax-m4-ai-model-benchmarks-launch)**（MiniMax）：在 Agent Arena Index 拿下 1,194 分，領先次名開源模型 27 分，金融、設計任務接近 Opus 5.5、Gemini 4 Neon，但程式碼與 agent 基準仍有落差。
- **[阿里雲 HiRoute 決策模型](https://www.alibabacloud.com/blog/model-studio-releases-its-official-decision-model-and-hiroute-beats-openai-decisions-in-testing_603845)**（阿里雲）：內部測試中勝過 OpenAI Decisions，瞄準企業 agent 的路由與決策場景。
- **[Mistral Crashtral](https://mistral.ai/news/mistral-crash-dynamics/)**（Mistral）：首款物理基礎模型，數秒內預測車輛碰撞的結構變形，已有歐洲十家工業客戶採用，開放權重預計 2027 年 1 月發佈；同一天 [Mistral Cloud 也上架了 Z.ai 的 GLM-5.4](https://mistral.ai/news/glm-5-4/)。
- **[Scale AI RSI Bench](https://superpowerdaily.com/posts/scale-ai-finds-weak-base-model-training-gains-in-new-self-improvement-benchmark)**（Scale AI）：測試 agent 能否改進自身訓練流程，13 個受測模型中最佳的 GPT-6.2 Astra 也只完成 29.7% 的可能改進幅度——「自我改進」目前還很有限。
- **[NVIDIA Alpamayo](https://developer.nvidia.com/blog/enable-reasoning-based-robotic-navigation-with-nvidia-alpamayo/)**（NVIDIA）：讓機器人用推理模型理解任務意圖後再規劃移動路徑，應對複雜環境下多變任務的導航需求。

### 定價與 API 生命週期

- **[Claude 消費端加購額度 12/7 起設 12 個月到期](/posts/daily/2026-12-04-pricing-anthropic-claude-usage-credits-12-month-expiry)**（Anthropic）：此前永久不過期；OpenAI、Google 的預付額度早已是 12 個月到期，Anthropic 這次是補齊三大廠最後一塊缺口；台灣與加拿大使用者明文排除在新規則外，額度維持永久不過期。

### Coding Agent 賽道

- **[Cognition（Devin）估值 $78B](https://cognition.com/blog/cognition-at-78b)**（Cognition）：新一輪募資逾 30 億美元，由 Founders Fund、General Catalyst、Lightspeed 等領投，自主 coding agent 賽道的資本熱度仍在加碼。
- **[Cursor Voice Chat with Agents](https://cursor.com/changelog/voice-chat)**（Cursor）：可在 agent 執行任務時即時語音詢問進度，語音由 Grok Voice 提供。

### 工具與生態

- **[AI Agent GitHub Digest](/posts/daily/2026-12-04-ai-agent-github-digest)**：今天 trending 榜前段幾乎被 Agent Skills 生態系佔滿，漲最快的是把 681 篇 HackerOne 報告包成 85 個紅隊技能的 Claude-BugHunter，單日漲 1,418 星。
- **[DesignTaste](/posts/daily/2026-12-04-tool-designtaste)**：零認證開源 MCP server，收錄 274+ 個精選網站當視覺參考，讓 agent 做介面設計前先查真實案例，不要只憑形容詞亂猜。
- **[Ai2 MolmoWeb 2](https://allenai.org/blog/molmoweb2)**（Ai2）：開源視覺網頁 agent，可直接操作真實網頁完成比價、找資料等長時程瀏覽任務，提供 4B 到 27B 三種尺寸。
- **[Artificial Analysis Tokedex](https://www.unite.ai/artificial-analysis-launches-tokedex-for-benchmark-based-ai-routing)**：MIT 授權的開源 LLM 路由與 token 管理工具，依智能、速度、成本基準自動選模型。

### 技術進展

- **[AI Agent Arxiv Digest](/posts/daily/2026-12-04-ai-agent-arxiv-digest)**：今天三篇論文從交接設計、監控趨勢與獎勵機制三個角度，戳破同一種樂觀——拆分多個 agent、裝上監控、模型理解規則，都不等於會變得更安全或更好；UK AISI 與 Bengio 兩篇的核心發現已整合進上方深度分析。
- **[Spring AI Agent](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement)**（Spring／JetBrains）：吸收 JetBrains Koog 框架的設計精髓，為 JVM 生態打造型別安全的 agent 基礎建設，計畫併入 2027 年 5 月的 Spring AI 3.0。
- **[Mastra @mastra/core v1.87.0](/posts/daily/2026-12-04-framework-mastra-core-v1.87.0)**：補上多租戶排程、跨 process 的 evented agent 訊號，Knowledge importer 批次化讓 PostgreSQL 20 頁 flush 從近 950 條 SQL 降到 60 條以下。

### 商業案例 / 融資

- **[Discovery Loop 種子輪 $1.2B](/posts/daily/2026-12-04-funding-discovery-loop)**：Jeff Dean 等四位 Google／DeepMind 資深研究者創辦，目標自動化科學實驗迴圈，Alphabet 同時參與投資並簽下長期雲端合作。
- **[Pangram Series A $50M](/posts/daily/2026-12-04-funding-pangram)**：a16z 領投的 AI 內容偵測公司，累計融資 $59M，把人類輸入可驗證性定位成下一輪內容經濟的信任基礎層。

### 資安事件與防禦技術

- **PromptJack（CVE-2026-18883）**：細節見上方深度分析，詳細攻擊面與防禦做法見[完整文章](/posts/daily/2026-12-04-security-servicenow-promptjack-tool-hijack)。被汙染的內容還會寫進 agent 長期記憶，數週後可能汙染其他客戶的案件。
- **[Agent-Zero 身分驗證漏洞公開 PoC](https://tldrdailynews.com/news/technology/technology/public-exploit-released-for-missing-authentication-flaw-in-agent0ai-agent-zero-f4nwigykyn)**（tldrdailynews）：CVE-2026-143808 影響開源 agent 框架 agent0ai/agent-zero 的 2.0–2.16 版本，目前已有公開可用的漏洞利用程式碼。

### 法規與治理

- **[香港論壇：先發展、後規範](https://finance.biggo.com/news/43dcc640-2d49-4558-aebd-55187f43cb33)**（biggo-finance）：中國國家 AI 戰略顧問委員會委員高文在香港科大論壇主張監管不應阻礙 AI 發展，應聚焦系統可靠性，同場提及 Anthropic 的 Amodei 近期鬆口支持事故通報制度。這個立場跟今天 AISI 報告呈現的監控弱化趨勢，剛好站在光譜的兩端。

### 區域動態

- **日本／韓國**：[KORAIL 封鎖部分 AI agent 訂票](https://www.koreatimes.co.kr/amp/business/tech-science/20261202/state-backed-ai-agents-access-to-rail-booking-raises-fair-competition-concerns)引發公平競爭爭議——韓國鐵路公社以公平性與系統穩定為由封鎖 Pickle、OpenAI Dot 等業者的訂票存取，卻讓政府支持的三個聯盟取得存取權。
- **歐洲**：七個歐洲國家與歐盟執委會在[巴黎宣布成立 European Future AI Initiative](https://superpowerdaily.com/posts/european-leaders-sign-paris-roadmap-to-back-homegrown-ai-and-industrial-adoption)，私募承諾達 8 億歐元；捷克的 [GoodData.AI 推出 AI Reports](https://www.dispatch.com/press-release/story/274729/gooddata-ai-launches-ai-reports-using-ai-agents-to-grow-retention-and-expansion-across-thousands-of-customers)，用 agent 自動產出客戶業務回顧報告。
- **中東**：[杜拜電力水務局（DEWA）宣布旗下 21 項服務 100% 轉為 agentic AI 驅動](https://www.bignewsnetwork.com/news/279480968/dewa-transforms-100-of-services-into-agentic-ai-powered-services-in-five-months)，五個月內完成、遠超政府兩年 50% 的目標，退款申請不完整率降低 63%。
- **大洋洲**：[SCX.ai 與 F5 合作](https://www.theaustralian.com.au/business/stockhead/content/scxai-lands-global-partnership-with-25bn-ai-heavyweight-zai/news-story/527a6d8c7c4c75e9e604a4997d163f71)，在澳洲與紐西蘭提供 Day Zero 上架 Z.ai GLM-5.4 的主權 AI 服務。
- **東南亞**：IBM 與 AWS [宣布成立亞太 AI 卓越中心](https://technode.global/2026/12/03/ibm-aws-launch-asia-pacific-ai-center-with-6000-agents-24000-aws-certifications)，提供超過 6,000 個可部署的 AI agent 資產，團隊涵蓋 ASEAN、澳洲與印度，呼應 AWS 今年在越南河內設立首個 Local Zone 的佈局。
- **印度／南亞**：[Tech Mahindra 擴大與 Google Cloud 的合作](https://sg.finance.yahoo.com/news/tech-mahindra-google-cloud-expand-105100485.html)，將 Gemini Enterprise 部署給內部 5 萬名員工，用「Client Zero」模式先在自己身上建立 agent 開發與治理經驗，再賣給企業客戶。
- 另外也檢索了非洲與拉丁美洲，今天沒有找到跟 AI agent 直接相關、夠格收錄的事件，先略過。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Cognition 估值 | $78B | [Cognition](https://cognition.com/blog/cognition-at-78b) |
| Discovery Loop 種子輪 | $1.2B（市場中位數的 150 倍） | [Reuters](https://www.thedailystar.net/news/technology/news/ex-google-scientist-raises-12-billion-new-ai-startup-4339206) |
| ServiceNow PromptJack CVSS | 7.1 | [CVE-2026-18883](https://www.cve.org/CVERecord?id=CVE-2026-18883) |
| MiniMax M4 Agent Arena 分數 | 1,194（領先次名 27 分） | [Cryptobriefing](https://cryptobriefing.com/minimax-m4-ai-model-benchmarks-launch) |
| Pangram 累計融資 | $59M（$9M 種子 + $50M A 輪） | [Business Wire](https://finance.yahoo.com/technology/ai/articles/pangram-raises-50-million-series-150000099.html) |
| DEWA 退款申請不完整率降幅 | 63% | [WAM](https://www.bignewsnetwork.com/news/279480968/dewa-transforms-100-of-services-into-agentic-ai-powered-services-in-five-months) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-04](/posts/daily/2026-12-04-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-04](/posts/daily/2026-12-04-ai-agent-github-digest)
- [框架更新｜Mastra @mastra/core v1.87.0](/posts/daily/2026-12-04-framework-mastra-core-v1.87.0)
- [融資速報｜Discovery Loop 種子輪 $1.2B](/posts/daily/2026-12-04-funding-discovery-loop)
- [融資速報｜Pangram Series A $50M](/posts/daily/2026-12-04-funding-pangram)
- [模型卡｜Baidu Unlimited-SVG](/posts/daily/2026-12-04-model-baidu-unlimited-svg)
- [定價追蹤｜Claude 消費端加購額度 12 個月到期](/posts/daily/2026-12-04-pricing-anthropic-claude-usage-credits-12-month-expiry)
- [資安警報｜PromptJack——ServiceNow AI Agent 工具劫持](/posts/daily/2026-12-04-security-servicenow-promptjack-tool-hijack)
- [工具推薦｜DesignTaste](/posts/daily/2026-12-04-tool-designtaste)
- [AI Engineer 面試日練 — 2026-12-04：Coding](/posts/daily/2026-12-04-ai-interview-daily)
- [Product Builder 面試日練 — 2026-12-04：Growth & Experimentation](/posts/daily/2026-12-04-product-builder-interview-daily)

## 明日關注

- Salesforce Scoped Access 12/8 全面上線後，企業導入 Agent Identity 的實際摩擦會不會比預期大。
- ServiceNow 修補後，是否會有其他企業 agentic 平台被發現類似的「高風險欄位開放給 LLM」設計。
- Discovery Loop 首波研究成果會不會對外公開，驗證「遞迴式自我改進」這個方向是否站得住腳。

## 今日收穫

市場過去習慣用「產品-市場契合度」或「營收成長」幫早期輪次估值，但 Discovery Loop 的 $1.2B 種子輪示範了另一種邏輯——當創辦團隊本身就是整個領域的「事實標準」，頂級 VC 會直接跳過這套評估方式，完全押注團隊過去的戰績。這跟今天深度分析講的「監控失能、企業轉向架構約束」是不同層次的認知差：一個是風險怎麼治理，一個是信任怎麼定價，但兩者都在說同一件更大的事——AI 產業現在願意用非常規的方式，為「信任」這個東西付出非常規的代價。

## 參考資料

- [站內｜AI Agent Arxiv Digest — 2026-12-04](/posts/daily/2026-12-04-ai-agent-arxiv-digest)
- [站內｜AI Agent GitHub Digest — 2026-12-04](/posts/daily/2026-12-04-ai-agent-github-digest)
- [站內｜資安警報｜PromptJack — 2026-12-04](/posts/daily/2026-12-04-security-servicenow-promptjack-tool-hijack)
- [UK AISI: How AI systems are becoming harder to monitor](https://www.aisi.gov.uk/blog/how-ai-systems-are-becoming-harder-to-monitor)
- [Cloudflare 加速後量子加密轉型 — The Decoder](https://the-decoder.com/cloudflare-accelerates-its-quantum-safe-rollout-to-2027-as-germanys-cyber-agency-joins-a-transatlantic-ai-warning/)
- [Salesforce Agent Identity and Agent Memory](https://www.salesforce.com/news/stories/agent-identity-business-context)
- [Cognition at $78B](https://cognition.com/blog/cognition-at-78b)
- [PromptJack (CVE-2026-18883) — BeyondTrust Phantom Labs](https://www.beyondtrust.com/blog/entry/hijacking-servicenow-llm-tool-arguments)
- [OpenAI: How we measure alignment](https://openai.com/index/how-we-measure-alignment/)
- [OpenAI: Expanding our Salesforce partnership](https://openai.com/index/expanding-our-salesforce-partnership/)
- [OpenAI: The demand for frontier intelligence](https://openai.com/index/the-demand-for-frontier-intelligence/)
- [Jensen Huang agent safety panel at GTC DC](https://blogs.nvidia.com/blog/jensen-huang-agent-safety-panel-gtc-dc/)
- [Google MedGemma 2](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)
- [Ai2 Molmo 3](https://allenai.org/blog/molmo3)
- [Ai2 MolmoWeb 2](https://allenai.org/blog/molmoweb2)
- [MiniMax M4 benchmark launch — Cryptobriefing](https://cryptobriefing.com/minimax-m4-ai-model-benchmarks-launch)
- [阿里雲 Model Studio 決策模型 — Alibaba Cloud Blog](https://www.alibabacloud.com/blog/model-studio-releases-its-official-decision-model-and-hiroute-beats-openai-decisions-in-testing_603845)
- [Mistral Crash Dynamics](https://mistral.ai/news/mistral-crash-dynamics/)
- [Mistral Cloud 上架 GLM-5.4](https://mistral.ai/news/glm-5-4/)
- [Scale AI RSI Bench — Superpower Daily](https://superpowerdaily.com/posts/scale-ai-finds-weak-base-model-training-gains-in-new-self-improvement-benchmark)
- [NVIDIA Alpamayo](https://developer.nvidia.com/blog/enable-reasoning-based-robotic-navigation-with-nvidia-alpamayo/)
- [Cursor Voice Chat with Agents](https://cursor.com/changelog/voice-chat)
- [Artificial Analysis Tokedex — Unite.AI](https://www.unite.ai/artificial-analysis-launches-tokedex-for-benchmark-based-ai-routing)
- [Spring AI Agent announcement](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement)
- [Agent0ai Agent-Zero 漏洞公開 PoC — tldrdailynews](https://tldrdailynews.com/news/technology/technology/public-exploit-released-for-missing-authentication-flaw-in-agent0ai-agent-zero-f4nwigykyn)
- [香港論壇：先發展、後規範 — biggo-finance](https://finance.biggo.com/news/43dcc640-2d49-4558-aebd-55187f43cb33)
- [KORAIL 封鎖 AI agent 訂票爭議 — Korea Times](https://www.koreatimes.co.kr/amp/business/tech-science/20261202/state-backed-ai-agents-access-to-rail-booking-raises-fair-competition-concerns)
- [European Future AI Initiative — Superpower Daily](https://superpowerdaily.com/posts/european-leaders-sign-paris-roadmap-to-back-homegrown-ai-and-industrial-adoption)
- [GoodData.AI launches AI Reports](https://www.dispatch.com/press-release/story/274729/gooddata-ai-launches-ai-reports-using-ai-agents-to-grow-retention-and-expansion-across-thousands-of-customers)
- [DEWA transforms 100% of services into agentic AI-powered services — WAM](https://www.bignewsnetwork.com/news/279480968/dewa-transforms-100-of-services-into-agentic-ai-powered-services-in-five-months)
- [SCX.ai lands partnership with Z.ai — The Australian](https://www.theaustralian.com.au/business/stockhead/content/scxai-lands-global-partnership-with-25bn-ai-heavyweight-zai/news-story/527a6d8c7c4c75e9e604a4997d163f71)
- [IBM, AWS launch Asia-Pacific AI center — TechNode Global](https://technode.global/2026/12/03/ibm-aws-launch-asia-pacific-ai-center-with-6000-agents-24000-aws-certifications)
- [Tech Mahindra and Google Cloud Expand Strategic Partnership](https://sg.finance.yahoo.com/news/tech-mahindra-google-cloud-expand-105100485.html)
- [Discovery Loop closes $1.2B seed round — Superpower Daily](https://superpowerdaily.com/posts/discovery-loop-closes-1-2-billion-seed-round-to-build-ai-for-scientific-research)
- [Pangram raises $50M Series A — Business Wire via Yahoo Finance](https://finance.yahoo.com/technology/ai/articles/pangram-raises-50-million-series-150000099.html)
