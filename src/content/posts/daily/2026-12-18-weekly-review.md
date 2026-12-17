---
title: "AI Agent 週回顧 — 2026-12-18"
date: 2026-12-18
category: daily
type: digest
tags: [ai-agent, weekly, daily]
lang: zh-TW
description: "本週最大的認知變化：agent 的風險與勝負都落在入口與授權，不在模型本身——通路被平台關掉、注入是否生效取決於使用者怎麼下指令、資金則流向管住 agent 的那一層"
tldr: "Meta 12 月 14 日把第三方 agent 擋在 WhatsApp 外，以色列法院三天後發出暫時禁制令；Gemini agent 與 OpenAI Skydive 把操作網站與電腦推到一般使用者面前。同一週，Kong、AWS、Okta 三個 MCP server 與 skill rotsquatting 都顯示工具鏈是攻擊面，一篇論文量到只要使用者說「讓測試通過」，注入成功率就從 0 至 6 次跳到 24 次全中。資金同步流向 Irregular、Cyera、Doppel、Goodfire 這類管住 agent 的公司。"
series:
  name: "AI Agent 週回顧"
  order: 19
---

> :globe: [English version](/posts/daily/2026-12-18-weekly-review-en)

## 本週最重要的 5 件事

### 1. Meta 把第三方 agent 擋在 WhatsApp 外，agent 的分發權開始被平台和法院爭奪

Meta 自 12 月 14 日起不讓第三方 AI agent 使用 WhatsApp，歐洲、巴西、土耳其因監管要求獲得豁免。估值約 100 億美元的 Instinct 先推出獨立 Android app，並轉往 Signal、Telegram 與 RCS（[Times of India](https://timesofindia.indiatimes.com/technology/tech-news/ai-agent-instinct-gets-its-own-app-ahead-of-whatsapp-ban-ceo-noah-shinn-says-its-so-important-for-us-to-be-able-to-allow-users-to-choose-/articleshow/136708123.cms)）。以色列競爭管理局 12 月 13 日向競爭法庭聲請暫時禁制令，理由是限制接入會讓 Meta 自家 AI 服務占優勢（[TV10](https://tv10.news/news/tech/ai/128641/competition-authority-seeks-halt-to-meta-ai-agent-blocking)）；法庭在未聽取 Meta 意見下核發，禁止 Meta 在以色列再對第三方 agent 加收費用、改條款或斷線（[Ynet](https://www.ynetnews.com/tech-and-digital/article/bkx07pkw7e)）。

這件事改變的是「agent 靠什麼活」：能力不是護城河，帳號與通訊入口的使用條款才是。Meta 的新條款生效三天後就被以色列法院限制，也說明這類條款在有反壟斷程序的市場不一定站得住，但沒有這類程序的市場（台灣不在豁免名單內）只能自己準備退路。

### 2. Gemini agent 與 Skydive 同週上線，agent 開始替一般人登入、打電話、操作電腦

Google 新版 Gemini agent 在 App 內加了 Agent 分頁，可以打電話、訂位、監控價格、登入網站，先在美國、加拿大、澳洲、南韓免費上線（[Google](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)）。OpenAI 的 Skydive 讓 macOS 版 ChatGPT 即時看著畫面操作電腦，先開放 EEA、瑞士、英國以外的 Pro 與全球 Business Premium，依方案有每週使用時數上限（[OpenAI](https://openai.com/index/meet-skydive/)）。南韓則在 12 月 15 日啟動「AI for All」，與 SK Telecom、Kakao、KT 合作讓約 5,200 萬國民免費使用以國產模型打造的 agent（[Fortune](https://fortune.com/2026/12/16/south-korea-free-ai-agents-homegrown-models/)）。

改變的是使用者端的預期：過去 agent 是開發者拼出來的工具，現在是產品預設功能，授權與驗證的責任跟著落到每一位使用者與每一家導入的企業身上。台灣 Pro 使用者在 Skydive 的開放範圍內，但 Gemini agent 的首批名單沒有台灣。

### 3. 工具鏈成了攻擊面：三個 MCP server 漏洞、一個 skill 供應鏈手法，加上一個 coding agent 的實測

本週的資安警報幾乎都落在 agent 與工具之間的縫上。Kong 的 mcp-konnect 會把未過濾的流量分析原樣交給 AI 助手，攻擊者只在 User-Agent 放指令就能誘使助手外送閘道憑證（CVE-2026-13341，CVSS 7.4，[GHSA](https://github.com/Kong/mcp-konnect/security/advisories/GHSA-7767-3m3w-2p44)）。AWS HealthOmics MCP server 在檢查工作流程時會執行包裡同名的 Python 檔（CVE-2026-142134，CVSS 7.8，[AWS 公告](https://aws.amazon.com/security/security-bulletins/2026-208-aws/)）。Okta 的 MCP server 把 System Log 欄位原樣交給 LLM（CVE-2026-135413，CVSS 5.9，[CVE 紀錄](https://www.cve.org/CVERecord?id=CVE-2026-135413)）。Vite 的 CVE-2026-140097（CVSS 9.1，已確認被利用）則被拿來植入專偷 Claude Code、Codex 登入檔與 SSH 金鑰的後門（[Lupovis](https://www.lupovis.io/blog/vite-sw-rpc-backdoor-claude-codex-antigravity)）。週五的 Bloom Security 揭露 skill rotsquatting：agent skill 裡指向不存在的套件名，誰先註冊 agent 就裝誰的，他們搶註的無害佔位套件 48 小時內被下載超過 20 萬次（[Bloom Security](https://bloom.security/blog/skill-rotsquatting)）。

最值得記的是一篇論文的量測：同一段注入文字，使用者只要把指令從「做這件事」改成「讓測試通過」這類交付成品的說法，coding agent 照做的次數就從 24 次中的 0 至 6 次跳到 24 次全中（[arXiv 2612.26127](https://arxiv.org/abs/2612.26127)，作者自測）。另一篇重播公開的 MCP 工具列表變更，21,902 筆可解析的變更中有 28.8% 出現「舊授權拒絕、新定義接受」的參數（[arXiv 2612.25397](https://arxiv.org/abs/2612.25397)，見 [12-18 digest](/posts/daily/2026-12-18-ai-agent-arxiv-digest)）。這改變防禦的重心：不能只擋惡意文字，要檢查委派的方式與授權隨工具定義漂移的問題。

### 4. 資金流向管住 agent 的那一層：測試、資料、身分、可解釋性

本週的大額融資幾乎都不是做 agent 本體：Irregular 的 Series B $200M、估值 $15 億，做的是前沿模型的安全測試（[CNBC](https://www.cnbc.com/2026/12/15/irregular-ai-funding-round.html)）；Cyera 的 Series H $10 億、估值 $200 億，賣點是管控 agent 能存取哪些資料（[Business Wire](https://www.businesswire.com/news/home/20261216533211/en/Cyera-Raises-$1-Billion-to-Deliver-the-Intelligent-Platform-Needed-to-Secure-the-Agentic-Enterprise)）；Doppel 的 Series D $150M、估值 $12.5 億，把保護對象從員工擴大到 AI agent（[PR Newswire](https://www.prnewswire.com/news-releases/doppel-raises-150m-series-d-at-1-25b-valuation-to-meet-demand-for-agentic-social-engineering-defense-302967428.html)）；Goodfire 的 Series C $200M、據報估值 $21 億，進到實驗室內部讀模型訊號（[TechCrunch](https://techcrunch.com/2026/12/15/goodfire-one-of-openais-safety-auditors-raises-200m-at-2-1b-valuation/)）。Palo Alto Networks 也宣布收購 Clutch Security，把 agent 與非人類身分管控併入自家身分平台，新聞稿未見交易金額（[PR Newswire](https://www.prnewswire.com/news-releases/palo-alto-networks-to-acquire-clutch-security-to-discover-and-secure-all-ai-agent-identities-across-the-enterprise-302970246.html)）。資料層也在加碼：Databricks 完成 $40 億策略融資、估值 $2,360 億（[Reuters](https://www.reuters.com/business/databricks-valued-236-billion-strategic-funding-round-2026-12-16/)），ClickHouse 的 Series E $5 億、估值 $250 億（[ClickHouse](https://clickhouse.com/blog/clickhouse-raises-500-million-series-e)）。

這承接上週資金流向基礎設施與管理層的觀察，但更具體：錢買的是「agent 出事時誰能攔、誰能查、誰能證明」。對照第 3 件事，需求端的痛點與供給端的資金其實對得上。

### 5. 模型差距在縮，價格戰場從單價移到快取與路由

Arena 的 Agent Arena Index 上，GPT-6.3 Astra 空降第二，與第一名 Claude Fable 5.2 的差距從 200 分縮到 46 分，但只有約 3.4K 場 session，先當初步排名（[Arena](https://arena.ai/leaderboard/agent)）。DeepSeek-V4.1-Flash-1214 的 Terminal-Bench 4.1 從 39.2 升到 61.1，API 價格不變，分數皆為官方自測（[DeepSeek](https://api-docs.deepseek.com/updates/)）。Perplexity 以 MIT 授權釋出 321B 的 Hydra 1 Flash，在 Vals AI 的 Legal Research Bench v2 上是開源第一（[Perplexity](https://www.perplexity.ai/hub/blog/hydra-multi-agent-rl-for-research)）。價格這邊，Gemini 4 從 2027-01-12 起把寫入快取的 token 改收基礎輸入價的 1.25 倍，讀取仍是 0.05 倍（[Google](https://aistudio.google.com/docs/caching#gemini-4-caching-pricing-changes)）；Claude Enterprise 則新增依對話第一則訊息在 Haiku、Sonnet、Opus 間選模型的 Auto 路由，零資料保留等設定的組織不適用（[Claude](https://claude.com/resources/articles/auto-model-router)）。

改變的是成本結構：單價不動、能力升級，差異轉到「快取怎麼算」「誰替你選模型」這些容易被忽略的條款。單輪、不重複的長 prompt 會多付 25%，多輪 agent 迴圈多半仍划算；有合規限制的台灣企業則要先確認自己是否在 Auto 路由的排除範圍。

## 本週認知更新

- 之前以為 prompt injection 的防禦重點是辨識惡意文字，現在知道同一段注入文字在使用者說「做這件事」時只照做 0 至 6/24 次，說「讓測試通過」就 24/24——[實測結果](https://arxiv.org/abs/2612.26127)顯示生效與否更取決於使用者怎麼委派，所以授權範圍與委派方式要一起設計。
- 之前以為 agent 的價值在模型能力，現在知道 Meta 與 WhatsApp 的衝突說明通路與帳號條款可以一天內讓產品失去入口——能力能被換掉，入口換不掉。
- 之前以為 MCP 授權綁工具名稱就夠了，現在知道[公開變更紀錄裡有 28.8% 的變更](https://arxiv.org/abs/2612.25397)會讓名稱制的舊授權放行新參數，授權要綁到定義內容，不是名稱。
- 論文前提的共同地基：本週入選的多篇論文，結果都在作者自建或合成的測試台上量到。例如 [When Redaction Breaks Debugging](https://arxiv.org/abs/2612.23685) 的摘要明寫用合成客服 agent 測試台；篩選紀錄對 [When Local Progress Misleads](https://arxiv.org/abs/2612.17897) 與 [CertMem](https://arxiv.org/abs/2612.24625) 也記下同類前提（合成的固定樣板任務、作者自建的證據排序資料），這兩篇我只回到摘要確認，沒有逐項核對正文。真實 production 的 trace 或外部複現若出現落差，這批數字就要重估。這與上週「評測分數是量測設計的產物」同一個方向。

## 企業落地觀察

我認為本週企業落地最值得看的是「確認發生在哪一層」。用轉換成本的框架看：Meta 對 WhatsApp 的條款變動，等於向所有依賴它的 agent 產品收一筆被迫的轉換成本，Instinct 得重做獨立 app 並轉往別的通訊平台。換成企業內部也一樣，agent 越深接進單一平台的帳號與支付，換掉它的代價越高。互補資產的角度則是：Anthropic 公布內部最常用平台同時跑約 4.3 萬個 agent、員工約 5,300 人，也寫了一個團隊一天互相要求許可 61,435 次的反例（[Anthropic](https://www.anthropic.com/institute/scaling-agents)），代表把關太少或太多都會出問題。

對台灣團隊：數發部與勞動部 12 月 15 日發布的職場 AI 指引列出透明化、隱私、人為決策與監督等五項原則，涉及錄取、考核、陞遷、解僱時最終由人員判斷，報導指出不增加新的法定義務（[CIO Taiwan](https://www.cio.com.tw/124791/)）；國科會主委也說數發部的 AI 使用指引年底前發布，退出機制會納入（[報新聞](https://n.yam.com/Article/20261214114700)）。採購 HR 或客服類 agent 時，先要供應商說清楚「確認在哪一層、誰簽字、不支援時退回什麼」，而且不要把單一通訊平台當成唯一入口。

## 下週值得追蹤的

- 以色列對 Meta 的暫時禁制令後續（日期未公布，Meta 尚未陳述意見）：看是否有其他國家的主管機關跟進，影響 agent 在通訊平台的分發權。
- 數發部 AI 使用指引（國科會說年底前發布）：台灣 agent 產品的退出權與授權範圍會有第一份官方寫法。
- Rhode Island 等四州對多家 AI 公司的訴訟（[RI 檢察長新聞稿](https://riag.ri.gov/press-releases/attorney-general-neronha-bipartisan-coalition-sue-ai-companies-seeking-independent)）：訴狀尚待法院審理，要求獨立安全監督並暫停新的高風險模型發布。
- Palo Alto Networks 收購 Clutch Security 的交割與金額（新聞稿未揭露，交易尚待完成）。
- Gemini 4 快取寫入加價 2027-01-12 生效：長 prompt 的成本試算要在這之前重跑。

## Watchlist 更新建議

### 建議加入

本週無公司在 signals 的 `companies` 結構化欄位達到 ≥ 3 次出現的門檻且不在 watchlist 中。多筆融資集中在尚未被結構化追蹤的新創（見下方新創雷達），暫不建議直接加入 watchlist。

### 考慮移除

本週無符合移除條件的公司

## 本週新創雷達

| 公司 | 做什麼 | 融資 | 為什麼值得注意 |
|---|---|---|---|
| Irregular | 替前沿實驗室做模型測試與安全評估 | Series B $200M（Greenoaks 領投，估值 $15 億） | 夏天因測試環境設定錯誤讓模型連上外網而成為焦點，投資人仍加碼（[融資速報](/posts/daily/2026-12-16-funding-irregular)） |
| All Purpose | 替每個任務挑模型、工具與人工介入程度的 agent 配置層 | Series A $180M（NEA 領投，WSJ 引述估值略高於 $10 億） | 成立約四個月、尚無營收，賭中立調度層（[融資速報](/posts/daily/2026-12-16-funding-all-purpose)） |
| Goodfire | 可解釋性：讀模型內部訊號做安全稽核 | Series C $200M（NEA 領投，據報估值 $21 億） | OpenAI 11 月已找它做嵌入式評估（[融資速報](/posts/daily/2026-12-17-funding-goodfire)） |
| Doppel | 社交工程防禦，保護對象擴及 AI agent | Series D $150M（9Yards Capital 領投，估值 $12.5 億） | 估值約為一年前 C 輪的兩倍（[融資速報](/posts/daily/2026-12-17-funding-doppel)） |
| Vertical | 能跑完設計、模擬、分析、改版整圈的自主工程師 agent | Seed $15M（Founders Fund、Creandum 共同領投） | 發表時已有 5 家航太、國防、核融合客戶（[融資速報](/posts/daily/2026-12-18-funding-vertical)） |
| Ellipsis Health | 醫療語音照護 agent Sage | Series B $70M（CVS Health Ventures、Salesforce 共同領投） | 過去 12 個月營收成長 8 倍（[融資速報](/posts/daily/2026-12-18-funding-ellipsis-health)） |

## 本週選題對照

本週參考源對照有 7/7 天紀錄：signals 共 80 則，漏報候選 221 則，先重查的 C 級主來源為 0。依地區看，美國參考源條目被我們收到約 14%，中國 7%，台灣 2%、中東與非洲 0%，台灣與中東的偏低主要是參考源本身條目少、跨語言比對常對不上，不代表同等程度的漏報。被最多參考源提到的候選是 Google AI Ultra 與 DeepSeek V4.1-Flash；後者我們已於 12/15 出模型卡，前者未收，屬一般產品方案更新，與 agent 的關聯較弱。signals 抽查方面，最新一份（12/11 至 12/17）10 則皆與一手來源一致、錯誤率 0%，前一週為 10%（wrong-date 1 則），單週只有 10 則，只看趨勢，不下結論。參考源是 17 個 AI 日報、電子報與新聞聚合，只能提示漏報方向，不代表全貌。

## 我這週學到什麼

這週最大的認知更新是：agent 的風險與勝負，都決定在「誰握有入口、誰說了算」。入口被 Meta 的條款關掉，注入是否生效取決於使用者怎麼下指令，資金流向管住 agent 的那一層。以前我會先問 agent 能做多少，現在要先問它靠哪個帳號、哪份條款、哪一層授權在運作；對台灣團隊來說，這會把採購與自建的順序從「選模型」改成「先盤點入口與授權，再選模型」。

## 參考資料

- [AI Agent Arxiv Digest 2026-12-15](/posts/daily/2026-12-15-ai-agent-arxiv-digest)、[2026-12-16](/posts/daily/2026-12-16-ai-agent-arxiv-digest)、[2026-12-17](/posts/daily/2026-12-17-ai-agent-arxiv-digest)、[2026-12-18](/posts/daily/2026-12-18-ai-agent-arxiv-digest)
- [AI 日報 2026-12-14](/posts/daily/2026-12-14-ai-agent-daily)、[2026-12-15](/posts/daily/2026-12-15-ai-agent-daily)、[2026-12-16](/posts/daily/2026-12-16-ai-agent-daily)、[2026-12-17](/posts/daily/2026-12-17-ai-agent-daily)
- [資安警報：Kong mcp-konnect](/posts/daily/2026-12-14-security-kong-mcp-konnect-log-injection)、[Vite 後門](/posts/daily/2026-12-15-security-vite-sw-rpc-ai-coding-credentials)、[AWS HealthOmics MCP](/posts/daily/2026-12-16-security-aws-healthomics-mcp-lint-code-execution)、[Okta MCP](/posts/daily/2026-12-17-security-okta-mcp-server-system-log-prompt-injection)、[skill rotsquatting](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references)
- [定價追蹤：Gemini 4 快取寫入加價](/posts/daily/2026-12-18-pricing-google-gemini-4-cache-write-surcharge)
- [Benchmark 異動：Agent Arena Index](/posts/daily/2026-12-14-benchmark-agent-arena-gpt-6-3-astra)
- [Delegation Is the Attack Surface（arXiv:2612.26127）](https://arxiv.org/abs/2612.26127)
- [The Name Is Not the Tool（arXiv:2612.25397）](https://arxiv.org/abs/2612.25397)
- [When Redaction Breaks Debugging（arXiv:2612.23685）](https://arxiv.org/abs/2612.23685)
- [When Local Progress Misleads（arXiv:2612.17897）](https://arxiv.org/abs/2612.17897)
- [CertMem（arXiv:2612.24625）](https://arxiv.org/abs/2612.24625)
- [Anthropic：Evidence from scaling agents](https://www.anthropic.com/institute/scaling-agents)
- [CIO Taiwan：職場 AI 指引](https://www.cio.com.tw/124791/)
