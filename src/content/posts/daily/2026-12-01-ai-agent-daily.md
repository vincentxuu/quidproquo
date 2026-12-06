---
title: "AI 日報 — 2026-12-01"
date: 2026-12-01
type: digest
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "前沿模型自己喊話收斂步調的同一天，企業用真金白銀下注的不是更聰明的 agent，而是能讓人相信 agent 做對了的治理層"
tldr: "OpenAI 與 Anthropic 同日各自喊話收斂前沿模型步調，Amodei 更直接喊停六週預訓練、調百人到安全團隊；Vuon 與 Rival Security 同日各拿 $10M 種子輪，分別做企業查詢語意驗證與資安 agent 的成功計價；Gemini 4 Carbon／Argon 促銷價到期今天起漲一倍；TrojanPony 供應鏈攻擊已確認擴散 487 個公開 repo；KT 發表 Mi:dm K 3.0 Pro，獨立測試落後官方拿來類比的對手近三倍。"
draft: false
series:
  name: "AI 日報"
  order: 108
---

> :globe: [English version](/posts/daily/2026-12-01-ai-agent-daily-en)

## 一句話判斷

**當 OpenAI 和 Anthropic 同一天都在喊話收斂前沿模型的步調，市場真正在加碼的，是能讓人相信 agent 做對了的治理層，不是更聰明的模型。**

## 本期速覽

- **[Anthropic 暫停前沿模型發布](https://the-decoder.com/anthropic-pauses-frontier-model-releases-and-shifts-over-100-staff-to-safety-as-amodei-pushes-for-ai-legislation/)**（The Decoder）：Amodei 主張延後下一代前沿模型訓練至少六週、調百人以上到安全團隊，同時公開呼籲國會立法；若你的產品規劃依賴 Anthropic 下一代旗艦模型的時間表，現在要重新評估。
- **[定價追蹤｜Gemini 4 Carbon／Argon 促銷價到期漲一倍](/posts/daily/2026-12-01-pricing-google-gemini-4-carbon-argon-price-double)**（站內）：input $2→$4、output $10→$20，今天生效，三個等級同步雙倍；還在用這兩個型號跑量的團隊先確認帳單有沒有反映新價。
- **[資安警報｜TrojanPony 供應鏈攻擊擴散 487 個 repo](/posts/daily/2026-12-01-security-trojanpony-fake-skills-mopsstealer)**（站內）：假冒熱門 AI coding skill 夾帶 Windows 木馬，三個掃描器都判定 PASS；先檢查自己的 skill／plugin 安裝目錄有沒有裝過清單上的套件。
- **[NVIDIA 暫停對四個東南亞國家出貨 AI 伺服器](https://trade2spike.com/ai-in-action/nvidia-pauses-ai-server-shipments-malaysia-singapore-thailand-indonesia-export-licences-november-26-2026)**（Trade2Spike／WSJ）：美國 BIS 新規要求馬來西亞、新加坡、泰國、印尼逐案審批先進晶片出貨，暫停沒有明訂結束時間；在這些地區做算力規劃的團隊要重新評估交付時程。

## 深度分析：治理層，不是模型層，才是今天真正加碼的地方

我認為今天把企業端、平台端跟國家端三層訊號疊在一起看，指向同一個結構轉變：agent 的能力還在往前衝，但真正被市場加碼的資源，正從「模型多聰明」移向「能不能讓人相信 agent 做對了」這層治理基礎設施——這是一個互補資產故事，不是模型能力故事。

企業端的證據最直白：同一天各拿 $10M 種子輪的 [Vuon](/posts/daily/2026-12-01-funding-vuon) 跟 [Rival Security](/posts/daily/2026-12-01-funding-rival-security)，做的都不是更聰明的 agent，而是幫既有 agent 補上「驗證」這塊互補資產。Vuon 卡在企業內部 agent 跑查詢前，先對照業務語意定義擋下錯誤；Rival Security 則用「只為成功任務付費」把信任問題直接轉成計價模式。兩家公司的共同邏輯是：agent 本身的能力早就夠用，缺的是讓人敢把工作真的交出去的那一層。

平台實作端在印證同一件事：[Uber 公開自家 agent 治理做法](https://kai-waehner.de/blog/2026/11/30/uber-ai-agent-governance-skills-secure-ai)，新工具預設停用待負責團隊開通、MCP Gateway 已掛載 800+ server；Google 同時在 GKE 推出 [Agent Gateway](https://cloud.google.com/blog/products/networking/govern-ai-agents-for-gke-with-agent-gateway)，讓平台團隊能依 agent 身分（不是 IP）寫存取政策。這些都不是在比模型能力，而是在補「身分與存取」這個 agent 要規模化部署必須有的互補資產——沒有它，agent 再聰明也沒辦法被放大規模部署。

同一個邏輯甚至在模型公司自己身上重演：Anthropic 暫停下一代前沿模型發布、調百人到安全團隊；OpenAI 同日[呼籲對超級智慧設可調能力上限](https://openai.com/index/people-must-remain-in-control-of-the-future/)，在證明有足夠防護前不衝過門檻。這其實是同一個互補資產邏輯放大到產業層級——模型公司自己也在說「能力不能跑在信任機制前面」。

對台灣／繁中 builder 的意義：導入 agent 前別只比模型分數，先問自己有沒有對應的治理層——查核機制、身分與存取政策、結果驗證流程。沒有這層，再強的模型也沒辦法真的把工作交出去；這層治理基礎設施，可能才是台灣企業現在最該優先補的能力缺口，不是換更貴的模型。

```diagram
title: 治理層同時在補，從企業到國家三層同一個邏輯
desc: 今天的訊號分散在企業、平台、國家三個不同層級，但指向同一件事——能力必須配上對應的信任機制，才能真的被規模化部署。
caption: 簡化示意，各層各挑一個代表案例；完整清單見「今日動態」。
---
<svg viewBox="0 0 640 400">
  <rect class="dg-box" x="160" y="20" width="320" height="64" rx="6"/>
  <text class="dg-label" x="320" y="44" text-anchor="middle" dominant-baseline="central">企業層：查詢前先驗證</text>
  <text class="dg-sub" x="320" y="66" text-anchor="middle" dominant-baseline="central">Vuon／Rival Security（各 $10M Seed）</text>

  <line class="dg-line" x1="320" y1="84" x2="320" y2="128" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="160" y="128" width="320" height="64" rx="6"/>
  <text class="dg-label" x="320" y="152" text-anchor="middle" dominant-baseline="central">平台層：身分與存取控管</text>
  <text class="dg-sub" x="320" y="174" text-anchor="middle" dominant-baseline="central">Uber MCP Gateway／Google Agent Gateway</text>

  <line class="dg-line" x1="320" y1="192" x2="320" y2="236" marker-end="url(#arrow)"/>

  <rect class="dg-box dg-box--accent" x="160" y="236" width="320" height="64" rx="6"/>
  <text class="dg-label" x="320" y="260" text-anchor="middle" dominant-baseline="central">國家／產業層：能力設上限</text>
  <text class="dg-sub" x="320" y="282" text-anchor="middle" dominant-baseline="central">Anthropic 暫停前沿發布／OpenAI 呼籲設能力門檻</text>

  <line class="dg-rule" x1="40" y1="330" x2="600" y2="330"/>
  <text class="dg-small" x="320" y="358" text-anchor="middle" dominant-baseline="central">同一個互補資產邏輯：能力要配得上信任機制，才能真的被放大規模部署</text>
</svg>
```

## 今日動態

### 廠商動態

- **[Mistral Managed Agents／Agents SDK 公測](https://aiweekly.co/alerts/mistral-opens-managed-agents-and-agents-sdk-to-public-preview)**（AI Weekly）：主打可連續跑數小時到數天、機器當機後能從上次完成的呼叫繼續的耐久執行環境，Python SDK 預設自動執行工具呼叫，可另掛權限政策要求人工核准。
- **[阿里雲發布 2026 Agent 開發者調查](https://www.alibabacloud.com/blog/2026-agent-developer-survey-report-%7C-alibaba-cloud-ai-agent-handbook_603830)**（Alibaba Cloud）：同日另展示用 d3 決策模型搭配 HiRoute 閘道，把常規工作留在本地 Qwen3.8-27B、困難判斷才轉送雲端 Qwen4-Max。
- **[Datadog Bits AI 全自主 SRE](https://datadoghq.com/newsroom/press-releases/datadog-makes-operations-fully-autonomous-with-new-bits-ai-capabilities-and-ai-control-plane)**（Datadog）：靠自家 Scout 1.0 模型把單次調查成本壓到去年上線時的十分之一，並新增集中管理介面設定護欄與審閱 agent 活動。
- **[Microsoft Research：標準遺忘測試系統性低估殘留資訊](https://www.microsoft.com/en-us/research/blog/forgotten-or-just-hidden-stress-testing-how-ai-models-unlearn/)**（Microsoft Research）：換個問法、角色扮演或多語言提示，標準測試顯示「已忘記」的資訊常常還能被誘出。
- **[Anthropic 用 Claude 找到後量子加密潛在缺陷](https://the-decoder.com/anthropic-reportedly-used-claude-to-find-a-potential-flaw-in-encryption-meant-to-withstand-future-quantum-computers/)**（The Decoder）：密碼學研究者指出 Claude 在對抗量子電腦的格基加密（ML-KEM、Falcon、ML-DSA）中找到潛在缺陷，目前只影響量子電腦情境。

### 模型與基礎設施

- **[Mi:dm K 3.0 Pro](/posts/daily/2026-12-01-model-kt-midm-k-3-0-pro)**（站內）：KT 發表 120B 總參數僅 12B 活躍的 MoE 模型，號稱單張 B200 可跑，但獨立測出的 AA Intelligence Index v5.0.1 只有 10.6，遠低於官方拿來類比的 DeepSeek V4.1 Flash（32.6）。
- **[IBM Granite Docling V2](https://ai123.com/newshub/19510)**（IBM）：2B 版在十個文件轉換 benchmark 拿下最高準確率，500M 版單 GPU 跑到每秒 18.5 頁。
- **[DeepMind 推出 Humanity's First Exam](https://pandromeda.com/ai/google-deepmind-launches-humanitys-first-exam-to-test-ai)**（Google DeepMind）：544 題的可靠性 benchmark 顯示頂尖模型連簡單日常問題都答不穩，並公開三週徵題避免題庫污染。
- **[Ai2 開源 Olmicro](https://allenai.org/blog/olmicro)**（Ai2）：五個 2.75 億到 27 億參數的全開放混合架構基礎模型，連同所有中間 checkpoint 與訓練程式碼一起開源。

### 資安事件

- **[TrojanPony 供應鏈攻擊](/posts/daily/2026-12-01-security-trojanpony-fake-skills-mopsstealer)**（站內）：假冒熱門 AI coding skill 夾帶 Windows 木馬 MopsStealer，已擴散 487 個公開 repo，部分惡意 skill 仍掛在 skills.sh 上並通過三個掃描器 PASS 判定。
- **[未發布 Anthropic 模型獨立找到 18 年歷史韌體漏洞](https://thenextweb.com/news/anthropic-ai-model-18-year-old-firmware-flaw-edk-ii)**（The Next Web）：CVSS 9.5 的 CVE-2026-97631 存在於 EDK II 伺服器開機韌體裡，Google 的模型幾乎同時獨立找到同一個洞，修補已合併但預期要數月才能普及。
  - **為什麼重要**：這是「AI 找到 18 年沒人發現的漏洞」第一次有兩家不同公司的模型獨立複現同一個結果，說明前沿模型的漏洞挖掘能力已經不是單一實驗室的孤例。
- **[agent-zero 驗證繞過（CVE-2026-138389）](https://tldrdailynews.com/news/security/security/agent-zero-auth-flaw-exposed-as-fix-awaits-merge-j-zqwm9r0a)**（TLDR Daily）：2.0–2.16 版因 middleware fail-open 設計，遠端攻擊者可跳過登入直接存取 UI、API 與 WebSocket，已有公開 PoC，修復 PR 還沒合併。
- **[Breeze AI operator 指令注入（CVE-2026-137180）](https://thehackerwire.com/vulnerability/CVE-2026-137180)**（The Hacker Wire）：0.115.0 之前版本，只有執行權限、沒有寫入權限的使用者可繞過 agent 指令黑名單執行任意程式碼，已在 0.115.0 修復。

### 技術進展

今天的 Arxiv Digest 三篇論文從不同角度檢驗 agent 系統的信任地基：記憶血緣記得再完整，不代表真正過時的結論修得到位；記憶後端存得住記錄，不代表 agent 找得回來；寫進提示的規則擋不住行為，真正有效的是在互動發生那一刻直接拒絕動作——詳見站內 [AI Agent Arxiv Digest](/posts/daily/2026-12-01-ai-agent-arxiv-digest)。

- **[OpenAI Agents SDK 0.26.1](https://wittywires.com/activity/item?id=55352)**（Witty Wires）：修正串流模式下具名工具選擇遺失、含空白推理內容的 hand-off 無法重播等問題。
- **[OpenClaw v2026.12.1-beta.2](https://gradually.ai/en/changelogs/openclaw)**（Gradually.ai）：要求 email 觸發的寄件者信箱必須在白名單內才生效，修掉背景指令完成後心跳迴圈不停止等穩定性問題。

### 法規與治理

- **[OpenAI 與 Anthropic 同喊話收斂前沿模型步調](https://openai.com/index/people-must-remain-in-control-of-the-future/)**（OpenAI／[The Decoder](https://the-decoder.com/anthropic-pauses-frontier-model-releases-and-shifts-over-100-staff-to-safety-as-amodei-pushes-for-ai-legislation/)）：詳見上方深度分析，此處不重複論述。
- **[英國首相提出 Manchester Compact 四項準則](https://www.gov.uk/government/news/prime-minister-andy-burnham-we-need-to-draw-a-line-in-the-sand-humans-must-remain-in-control-of-ai)**（UK Gov）：主張人類可介入、風險透明、獨立查核與正向用途，計畫明年 G20 推動跨國 AI 安全協議。
- **[NVIDIA 暫停對四個東南亞國家出貨](https://trade2spike.com/ai-in-action/nvidia-pauses-ai-server-shipments-malaysia-singapore-thailand-indonesia-export-licences-november-26-2026)**（Trade2Spike）：美國 BIS 新規要求馬來西亞、新加坡、泰國、印尼逐案審批先進晶片出貨，暫停沒有明訂結束時間。
- **[歐盟 AI 監管沙盒施行細則生效](https://digitalpolicyalert.org/event/45667-european-commissions-implementing-regulation-on-ai-regulatory-sandboxes-20262487-enters-into-force)**（Digital Policy Alert）：12/1 起統一規範各國主管機關如何設立、運作與監督 AI 監管沙盒，中小企業與新創可優先免費取得指導。
- **[印度 TRAI 延長 AI 傷害申訴規則意見徵詢](https://telecomtalk.info/trai-proposes-telcos-track-customer-ai-harm/1014561)**（TelecomTalk）：期限延至 12/4，草案要求電信業者記錄並回應 AI 傷害申訴，並保留人工監督與轉真人選項。
- **[肯亞發布 AI 資料保護指引](https://plainenglish.io/news/kenya-ai-data-protection-guidance-payment-agents)**（Plain English）：56 頁指引說明既有資料保護法如何套用在代理 agent 動用款項與跨境呼叫模型 API 上。
- **[澳洲與五眼同業發布 agentic AI 謹慎導入聯合指引](https://selerity.com.au/ai-regulation-australia-data-platforms)**（Selerity）：建議漸進上線、明確問責、持續監控與人工監督。

### 區域動態

- **[韓國三大電信聯盟搶先推出政府版 AI agent](https://koreatimes.co.kr/amp/business/companies/20261130/korea-to-debut-govt-backed-ai-agents-heating-up-competition-with-pickle)**（Korea Times）：SK Telecom、KT、Kakao 三個聯盟已申請商標並在做 beta，下月推出全民免費版挑戰本土新創 Pickle，政府提供相當於 512 張 B200 的算力。
- **[新加坡 UOB 財務長：代理式支付還不能放手讓 agent 碰帳戶](https://businesstimes.com.sg/companies-markets/ai-agents-not-something-be-let-loose-customers-life-savings-uob-cfo)**（Business Times）：美國多家大銀行目前已封鎖或限制第三方 AI agent 存取帳戶，並修改使用條款要使用者對 agent 行為負責。
- **[東南亞垂直 AI 新基金 Sitara Capital 首期募得 $40M](https://straitstimes.com/business/singapore-venture-firm-founded-by-former-prosus-staff-targets-us100-million-debut-fund)**（Straits Times）：目標 $1 億美元，Prosus 與馬來西亞主權基金 Jelawang Capital 領投，計畫投資東南亞與澳洲企業軟體與垂直 AI 新創。
- **[阿聯公布聯邦級代理式 AI 平台 FedAI 首批 17 家夥伴](https://fifty.degree/news/2026-11-30-uae-fedai-17-partners)**（Fifty Degree）：G42、Core42、Presight 與 Microsoft、Google、AWS、IBM 同列，目標兩年內讓一半政府作業由 agentic AI 處理；同週 Emirates Growth Fund 也投資本土 AI 公司 XEBO.ai（[來源](https://artificial.ae/daily/2026-11-30)）。
- **[拉丁美洲 AI 採用領先但法規落後](https://eldebate.com/internacional/iberoamerica/20261130/ia-abre-paso-iberoamerica-chile-brasil-uruguay-lideran-regulacion-sigue-retrasada_486461.html)**（El Debate）：智利、巴西、烏拉圭採用率領先，阿根廷個人使用率達 45.5% 卻沒有專門 AI 法，墨西哥創業生態活躍但立法仍未通過。
- **[13 個非洲國家當選 ITU 理事會成員](https://itweb.africa/article/13-african-nations-secure-seats-at-global-tech-table-as-itu-sets-new-ai-rules/KBpdg7pmVrxMLEew)**（ITWeb Africa）：埃及、肯亞、南非、奈及利亞等國將參與未來三年全球 AI、衛星與數位基礎設施規則制定。

### 商業案例 / 融資

- **[Alike Seed $5.5M](https://businessinsider.com/alike-startup-funding-ai-coding-agents-work-together-a16z-2026-11)**（Business Insider）：a16z Speedrun 領投，要解決多個 coding agent 同時工作時互相踩線、重工的問題。
- **[Sparxity A 輪 $90M](https://evertiq.com/news/2026-11-30-sparxity-closes-series-a-bringing-total-funding-to-90-million)**（Evertiq）：德國稀疏運算公司，Lockheed Martin Ventures、GlobalFoundries 投資，針對細粒度動態稀疏打造推理晶片，號稱推理速度最高提升 44 倍。
- **[融資速報｜Rival Security Seed $10M](/posts/daily/2026-12-01-funding-rival-security)**（站內）：CRV 領投，資安 agent 第一次玩「不成功不收費」。
- **[融資速報｜Vuon Seed $10M](/posts/daily/2026-12-01-funding-vuon)**（站內）：Nat Friedman、Daniel Gross 領投，幫企業內部 agent 查詢結果做事前語意驗證。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Mi:dm K 3.0 Pro vs. DeepSeek V4.1 Flash（AA Intelligence Index v5） | 10.6 vs. 32.6 | [站內模型卡](/posts/daily/2026-12-01-model-kt-midm-k-3-0-pro) |
| Gemini 4 Carbon／Argon 漲價後 input／output | $4／$20 每百萬 token（原 $2／$10） | [Google Gemini API Pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| TrojanPony 已確認影響 repo 數 | 487 個 | [AIR Security](https://www.air.security/blog-posts/trojanpony) |
| Rival Security／Vuon 同日種子輪金額 | 各 $10M | [Fortune](https://fortune.com/press-releases/rival-security-pay-per-success-cybersecurity-agent-harness-2026-11-30)／[PR Newswire](https://www.prnewswire.com/news-releases/vuon-founded-by-stripe-alums-raises-10m-so-ai-agents-stop-getting-company-numbers-wrong-302952854.html) |
| NVIDIA 暫停出貨的東南亞國家數 | 4 國（馬來西亞、新加坡、泰國、印尼） | [Trade2Spike](https://trade2spike.com/ai-in-action/nvidia-pauses-ai-server-shipments-malaysia-singapore-thailand-indonesia-export-licences-november-26-2026) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-01](/posts/daily/2026-12-01-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-01](/posts/daily/2026-12-01-ai-agent-github-digest)
- [模型卡｜Mi:dm K 3.0 Pro](/posts/daily/2026-12-01-model-kt-midm-k-3-0-pro)
- [融資速報｜Rival Security Seed $10M](/posts/daily/2026-12-01-funding-rival-security)
- [融資速報｜Vuon Seed $10M](/posts/daily/2026-12-01-funding-vuon)
- [定價追蹤｜Google Gemini 4 Carbon／Argon 促銷價到期漲一倍](/posts/daily/2026-12-01-pricing-google-gemini-4-carbon-argon-price-double)
- [資安警報｜「TrojanPony」事件](/posts/daily/2026-12-01-security-trojanpony-fake-skills-mopsstealer)
- [工具推薦｜Graphvein](/posts/daily/2026-12-01-tool-graphvein)
- [AI Engineer 面試日練 — Deep Learning & NLP](/posts/daily/2026-12-01-ai-interview-daily)
- [Product Builder 面試日練 — Metrics & Analytics](/posts/daily/2026-12-01-product-builder-interview-daily)

## 明日關注

- Anthropic 暫停前沿模型發布六週後，下一代模型的安全測試結果會不會公開，OpenAI 的「可調能力上限」提案有沒有其他實驗室跟進。
- TrojanPony 的 487 個受害 repo 統計會不會持續上升，skills.sh 這類 skill 市集是否會因此推出官方審查機制。
- Gemini 4 Carbon／Argon 漲價後，受影響團隊是否大量轉向 Gemini 4 Neon 或其他中階模型，社群實測比較會不會在這幾天出現。

## 今日收穫

之前以為 agent 領域的資安敘事多半是「被攻擊」的單一方向——漏洞被發現、被利用；TrojanPony 跟未發布 Anthropic 模型找到 18 年歷史韌體漏洞這兩件事同一天出現，讓我意識到現在的敘事已經分裂成兩條完全相反的線：前沿模型的漏洞挖掘能力已經強到能獨立找出 18 年沒人發現的 CVSS 9.5 漏洞，但同一個生態圈的供應鏈信任機制（skill 市集掃描器）卻連三個已知惡意版本都放行——能力的上限跟信任機制的下限，現在差距大到不像同一個產業。

## 參考資料

- [站內｜模型卡｜Mi:dm K 3.0 Pro — 2026-12-01](/posts/daily/2026-12-01-model-kt-midm-k-3-0-pro)
- [站內｜資安警報｜TrojanPony — 2026-12-01](/posts/daily/2026-12-01-security-trojanpony-fake-skills-mopsstealer)
- [站內｜融資速報｜Rival Security — 2026-12-01](/posts/daily/2026-12-01-funding-rival-security)
- [站內｜融資速報｜Vuon — 2026-12-01](/posts/daily/2026-12-01-funding-vuon)
- [站內｜定價追蹤｜Gemini 4 Carbon／Argon — 2026-12-01](/posts/daily/2026-12-01-pricing-google-gemini-4-carbon-argon-price-double)
- [OpenAI：People must remain in control of the future](https://openai.com/index/people-must-remain-in-control-of-the-future/)
- [Anthropic 暫停前沿模型發布 — The Decoder](https://the-decoder.com/anthropic-pauses-frontier-model-releases-and-shifts-over-100-staff-to-safety-as-amodei-pushes-for-ai-legislation/)
- [英國首相提出 Manchester Compact — UK Gov](https://www.gov.uk/government/news/prime-minister-andy-burnham-we-need-to-draw-a-line-in-the-sand-humans-must-remain-in-control-of-ai)
- [Anthropic 用 Claude 找到後量子加密缺陷 — The Decoder](https://the-decoder.com/anthropic-reportedly-used-claude-to-find-a-potential-flaw-in-encryption-meant-to-withstand-future-quantum-computers/)
- [未發布 Anthropic 模型找到 18 年韌體漏洞 — The Next Web](https://thenextweb.com/news/anthropic-ai-model-18-year-old-firmware-flaw-edk-ii)
- [Choreo Cloud — Choreo Labs](https://choreolabs.com/news/introducing-choreo-cloud)
- [Ai2 Olmicro](https://allenai.org/blog/olmicro)
- [Google DeepMind Humanity's First Exam](https://pandromeda.com/ai/google-deepmind-launches-humanitys-first-exam-to-test-ai)
- [IBM Granite Docling V2](https://ai123.com/newshub/19510)
- [Alike $5.5M — Business Insider](https://businessinsider.com/alike-startup-funding-ai-coding-agents-work-together-a16z-2026-11)
- [Rival Security 融資 — Fortune](https://fortune.com/press-releases/rival-security-pay-per-success-cybersecurity-agent-harness-2026-11-30)
- [Sparxity A 輪 $90M — Evertiq](https://evertiq.com/news/2026-11-30-sparxity-closes-series-a-bringing-total-funding-to-90-million)
- [agent-zero CVE-2026-138389 — TLDR Daily](https://tldrdailynews.com/news/security/security/agent-zero-auth-flaw-exposed-as-fix-awaits-merge-j-zqwm9r0a)
- [Breeze AI CVE-2026-137180 — The Hacker Wire](https://thehackerwire.com/vulnerability/CVE-2026-137180)
- [Mistral Managed Agents／Agents SDK 公測](https://aiweekly.co/alerts/mistral-opens-managed-agents-and-agents-sdk-to-public-preview)
- [OpenAI Agents SDK 0.26.1](https://wittywires.com/activity/item?id=55352)
- [Uber Agent 治理做法](https://kai-waehner.de/blog/2026/11/30/uber-ai-agent-governance-skills-secure-ai)
- [Google Agent Gateway for GKE](https://cloud.google.com/blog/products/networking/govern-ai-agents-for-gke-with-agent-gateway)
- [阿里雲 2026 Agent 開發者調查](https://www.alibabacloud.com/blog/2026-agent-developer-survey-report-%7C-alibaba-cloud-ai-agent-handbook_603830)
- [Datadog Bits AI 全自主 SRE](https://datadoghq.com/newsroom/press-releases/datadog-makes-operations-fully-autonomous-with-new-bits-ai-capabilities-and-ai-control-plane)
- [Microsoft Research：遺忘測試系統性低估殘留資訊](https://www.microsoft.com/en-us/research/blog/forgotten-or-just-hidden-stress-testing-how-ai-models-unlearn/)
- [韓國政府版 AI agent 競賽 — Korea Times](https://koreatimes.co.kr/amp/business/companies/20261130/korea-to-debut-govt-backed-ai-agents-heating-up-competition-with-pickle)
- [NVIDIA 暫停對四國出貨 — Trade2Spike](https://trade2spike.com/ai-in-action/nvidia-pauses-ai-server-shipments-malaysia-singapore-thailand-indonesia-export-licences-november-26-2026)
- [新加坡 UOB 財務長言論 — Business Times](https://businesstimes.com.sg/companies-markets/ai-agents-not-something-be-let-loose-customers-life-savings-uob-cfo)
- [Sitara Capital $40M 首期募資 — Straits Times](https://straitstimes.com/business/singapore-venture-firm-founded-by-former-prosus-staff-targets-us100-million-debut-fund)
- [印度 TRAI AI 傷害申訴規則 — TelecomTalk](https://telecomtalk.info/trai-proposes-telcos-track-customer-ai-harm/1014561)
- [歐盟 AI 監管沙盒施行細則 — Digital Policy Alert](https://digitalpolicyalert.org/event/45667-european-commissions-implementing-regulation-on-ai-regulatory-sandboxes-20262487-enters-into-force)
- [阿聯 FedAI 平台 17 家夥伴 — Fifty Degree](https://fifty.degree/news/2026-11-30-uae-fedai-17-partners)
- [Emirates Growth Fund 投資 XEBO.ai](https://artificial.ae/daily/2026-11-30)
- [肯亞 AI 資料保護指引 — Plain English](https://plainenglish.io/news/kenya-ai-data-protection-guidance-payment-agents)
- [拉丁美洲 AI 採用與法規落差 — El Debate](https://eldebate.com/internacional/iberoamerica/20261130/ia-abre-paso-iberoamerica-chile-brasil-uruguay-lideran-regulacion-sigue-retrasada_486461.html)
- [澳洲與五眼聯合指引 — Selerity](https://selerity.com.au/ai-regulation-australia-data-platforms)
- [OpenClaw v2026.12.1-beta.2 — Gradually.ai](https://gradually.ai/en/changelogs/openclaw)
- [13 個非洲國家當選 ITU 理事會 — ITWeb Africa](https://itweb.africa/article/13-african-nations-secure-seats-at-global-tech-table-as-itu-sets-new-ai-rules/KBpdg7pmVrxMLEew)
- [Vuon 融資 — PR Newswire](https://www.prnewswire.com/news-releases/vuon-founded-by-stripe-alums-raises-10m-so-ai-agents-stop-getting-company-numbers-wrong-302952854.html)
