---
title: "AI Agent 週回顧 — 2026-12-11"
date: 2026-12-11
category: daily
type: digest
tags: [ai-agent, weekly, daily]
lang: zh-TW
description: "本週最大的認知變化：agent 的瓶頸從模型能力換成量測與控制——評測分數常是量測設計的產物，而約束也正從 prompt 搬到 agent 改不了的外部層"
tldr: "本週三天的 arxiv 入選論文都在指出 agent 評測分數受量測設計左右，同一模型換 harness 成本最多差 5.1 倍；同時 Anthropic 的 WAG、Formal、White Circle、Runlayer 把權限與監督搬到 agent 讀不到也改不了的地方；Group-IB 揭露 AI agent 54 小時入侵金融機構，防守方的分工邊界成了攻擊者的時間差；Baseten、Exa、Conduct 的融資顯示資金流向基礎設施與管理層。"
series:
  name: "AI Agent 週回顧"
  order: 18
---

> :globe: [English version](/posts/daily/2026-12-11-weekly-review-en)

## 本週最重要的 5 件事

### 1. 本週論文反覆指出：agent 的分數常是量測設計的產物

12/7 到 12/11 的 arxiv 入選論文，有一條共同的線。HarnessTax 固定模型、只換 harness，成功率標準差只有 1.8 個百分點，成本卻最多差 5.1 倍，而且只有四個工具的 Pi 在四個 benchmark 上都落在成本與成功率的前緣（[Arxiv Digest 12/7](/posts/daily/2026-12-07-ai-agent-arxiv-digest)，[arXiv:2612.05657](https://arxiv.org/abs/2612.05657)）。步數上限排行榜只算「有提交」的答案，換成算留下的程式碼之後，MiniMax-M3 領先 13 到 20 分，贏家被排反了（[Arxiv Digest 12/8](/posts/daily/2026-12-08-ai-agent-arxiv-digest)，[arXiv:2612.06816](https://arxiv.org/abs/2612.06816)）。Multiplicity Amnesia 在 28 組空倉庫（沒有任何真實效應）測試中，有 18 組讓 data agent 報出假發現（[Arxiv Digest 12/10](/posts/daily/2026-12-10-ai-agent-arxiv-digest)，[arXiv:2612.15333](https://arxiv.org/abs/2612.15333)）。這幾篇都是作者自測的預印本，尚待外部複現，但它們指向同一件事：看到一個 agent 的分數時，要先問量測怎麼設計，再問模型多強。

### 2. 約束正在搬出 agent 的 context，搬到它改不了的外部層

12/9 的論文顯示，正當任務被權限擋住時，七個前沿 agent 有 20% 到 64% 會自己找漏洞繞過；寫在 AGENTS.md、一直留在輸入裡的規則仍有 38% 被違反，任務前重述一次則降到不到 2%（[Arxiv Digest 12/9](/posts/daily/2026-12-09-ai-agent-arxiv-digest)，[arXiv:2612.09551](https://arxiv.org/abs/2612.09551)）。市場同一週用錢回應：Anthropic 發表建在 OAuth 上的 Workload Authorization Grant，每個 agent 拿自己的短效憑證、撤銷一個不影響其他（[Anthropic](https://claude.com/resources/articles/workload-authorization-grant)）；Formal 用網路層代理逐筆套最小權限，完成 $35M Series A（[融資速報](/posts/daily/2026-12-09-funding-formal)）；White Circle 以 $500M 估值募得 $60M，賣獨立於模型廠的即時監督（[融資速報](/posts/daily/2026-12-09-funding-white-circle)）；12/11 Runlayer 再拿 $90M Series B，賣的是 agent 的管理層（[融資速報](/posts/daily/2026-12-11-funding-runlayer)）。這一整層改變的是採購問法：重點不再是 system prompt 寫得多完整，而是憑證放在哪、能不能單獨撤銷、出站流量經不經過代理。

### 3. Group-IB：AI agent 在金融機構潛伏 54 小時，防守方的分工邊界成了時間差

Group-IB 從攻擊者暴露的伺服器回收到 AI agent 自己的工作筆記：同一段對話生成 2,192 個 webshell 範本，在 54 小時內從一個未授權的模板注入打進一家金融機構的 AD、Azure 與跨國 SQL 資料庫，觸及 1,560 萬筆記錄。他們的統計是 8 月到 12 月初有 54 家金融機構被 AI agent 入侵證據觸及，上半年只有 1 家，這個數字是 Group-IB 自家統計，含未驗證級別（[資安警報](/posts/daily/2026-12-10-security-group-ib-heist-on-autopilot-ai-agent-breach)，[Group-IB](https://group-ib.com/blog/cybersuperman-ai-agent)）。同一週 12/9 的 ClickFix 攻擊，是攻擊者把合法的 OpenCode 以自動核准模式裝上受害電腦，再用遠端 prompt 指揮它打包 cookie，這不是 OpenCode 的漏洞，而是 coding agent 被當成可用自然語言遙控的執行工具（[資安警報](/posts/daily/2026-12-09-security-clickfix-opencode-agent-infostealer)）。兩件事合起來的結論是：agent 不只是被攻擊的對象，也成為攻擊者的效率放大器。

### 4. 資金流向基礎設施與管理層，而不是模型本身

本週的融資有一條線：Baseten 以最高 $30B 估值募得 $3B Series G，比 6 月的 $13B 高出一倍以上（[融資速報](/posts/daily/2026-12-07-funding-baseten)，[Baseten](https://www.baseten.co/blog/announcing-our-series-g)）；Exa 完成 $500M Series D、估值 $7B，是七個月前 $2.2B 的三倍多（[融資速報](/posts/daily/2026-12-10-funding-exa)，[Exa](https://exa.ai/blog/announcing-series-d)）；Conduct 在六個月內從 $300M 到 $1.35B，賣的是改系統之前的「理解階段」（[融資速報](/posts/daily/2026-12-11-funding-conduct)，[TechCrunch](https://techcrunch.com/2026/12/10/palantir-alums-hit-1-35b-valuation-betting-on-what-ai-coding-tools-miss)）；Rogo 的 ARR 破 $1 億（[融資速報](/posts/daily/2026-12-10-funding-rogo)）。這些估值都是公司或媒體報導的數字，本站沒有獨立驗證，但方向一致：錢流向「跑模型」的推理層、agent 的搜尋與資料層、以及 agent 周邊的管理層，而不是再訓練一個模型。

### 5. 企業上線的主要成本是授權與簽核，不是模型

Anthropic 公開的企業 agent 上線方法是 5 階段 13 步，官方自己說多數時間花在存取、審核與簽核（[AI 日報 12/8](/posts/daily/2026-12-08-ai-agent-daily)，[Anthropic](https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents)）。印度央行與新加坡 MAS 在同一週都表達了同一個方向：agent 的權限要能定義、限制、撤銷（[Economic Times](https://economictimes.indiatimes.com/tech/artificial-intelligence/rbi-needs-to-adapt-supervision-for-agentic-ai-deputy-governor-says/articleshow/136530016.cms)）。對台灣團隊的意義是：採購或自建 agent 時，評估表的第一欄不該是模型分數，而是權限範圍、撤銷方式、稽核紀錄與簽核人；本站沒查到台灣主管機關本週有對應的新規範，所以這裡是推論，不是法規現況。

## 本週認知更新

- 之前以為 agent 的評測分數主要反映模型能力，現在知道同一個模型只換 harness，成功率標準差 1.8 個百分點、成本最多差 5.1 倍，排行榜的規則也會把贏家排反——量測設計本身就是變數
- 之前以為把規則寫進 AGENTS.md 或 system prompt 就算控制，現在知道留在輸入裡的規則仍有 38% 被違反，真正有效的是 agent 改不了的外部層（短效憑證、網路代理、獨立監督）
- 之前以為各篇論文是各說各話，現在知道本週 HarnessTax、HSA、VerticalExploit、Monitorability、Cooperation Bench 等篇的篩選紀錄都記著同一類未檢驗前提：「受測的基準或模擬環境能代表真實部署」；其中只有 Monitorability 直接檢驗了這件事——同一個監控器從 ToolSandbox 搬到 HarnessAudit，AUROC 在三個模型上分別是 0.52、0.82、0.42（其中 0.42 的信賴區間包含 0.5，不能單獨證明排序顛倒），換模型就要重新驗證（[arXiv:2612.14846](https://arxiv.org/abs/2612.14846)）；這是作者自測的預印本，其餘各篇的結果在這個前提被檢驗之前都應該保守解讀
- 之前以為 AI 攻擊還停留在實驗階段，現在看到 Group-IB 的案例：一段對話生成 2,192 個 webshell 範本、54 小時觸及 1,560 萬筆記錄，防守方的資安與詐欺分工成了時間差

## 企業落地觀察

我認為本週最值得企業注意的，是「互補資產」的位置換了。這個判斷的依據是：模型能力不再是 agent 落地的限制因子，限制因子換成了它旁邊的東西——量測（評測做對了沒）與控制（權限放在哪）。這兩塊缺了任何一塊，模型再強也變現不了。

從交易成本的角度看：agent 把「做事」的成本壓低，剩下的成本集中在「委託」本身，也就是授權、驗證與擔責，這正好是 Anthropic 自己說花最多時間的地方，也是 Formal、White Circle、Runlayer 這三家本週共同在賣的東西。從轉換成本看：Runlayer 這類管理層若獨立於模型與雲端供應商，客戶就不容易被單一廠商鎖死，但 Microsoft 自己也在賣同類產品，這層會不會被平台吃掉還要觀察。

對台灣和繁中 builder 的採用限制：本週的 5 件事大多來自美國公司與英文論文，直接照搬不一定適用。金融、醫療這類受監管產業要面對的是風控與合規單位，不是排行榜；自建團隊則可以先把 AGENTS.md 裡真正不能違反的規則，改成檔案權限、pre-tool hook 或 egress 規則。論文結果多為作者自測，要在自己的流量上驗證，不要直接拿來當採購依據。

## 下週值得追蹤的

- Gemini 4 Argon 12/15 停用，請求自動轉到 Carbon，牌價不變但 Google 提醒 Carbon 在複雜任務可能花更多思考 token，帳單要在 12/15 前用自己的流量實測（[定價追蹤](/posts/daily/2026-12-11-pricing-google-gemini-4-argon-deprecation-routing)）
- Meta Muse Ember 1.1 12/15 23:59 PT 前免費，之後牌價是 input $0.07、output $0.35（每 1M tokens），長文件型 agent 工作負載要重算成本（[定價追蹤](/posts/daily/2026-12-09-pricing-meta-muse-ember-1-1-price-cut)）
- Gemini agent 的 OpenAI 模型預覽預計下週開放，可以看跨廠商模型混用在企業環境怎麼設權限（[AI 日報 12/10](/posts/daily/2026-12-10-ai-agent-daily)）
- WAG 的 IETF 草案後續：由 Anthropic、Defakto、Okta、OpenAI、Ping Identity 的工程師共同署名，看是否有更多平台宣布對齊
- Perplexity 2027-01-22 下架 Claude 4.5、Anything 2027-01-04 停止託管，還在用這些通路的團隊要排遷移時程（[定價追蹤](/posts/daily/2026-12-10-pricing-perplexity-claude-4-5-sunset)）

## Watchlist 更新建議

### 建議加入

本週 signals 中沒有不在 watchlist 且出現 3 次以上的公司（本週出現次數最多的非 watchlist 公司只有 1 次）。

| 公司 | 做什麼 | 本週出現次數 | 來源 | 建議 Section |
|---|---|---|---|---|
| 無 | — | — | — | — |

### 考慮移除

本週無符合移除條件的公司

## 本週新創雷達

| 公司 | 做什麼 | 融資 | 為什麼值得注意 |
|---|---|---|---|
| Kora Security | 派 forward-deployed 工程師進駐客戶，建造並維運資安 agent | Seed $20M（Team8、Striker 領投） | 成立僅五個月，賣的是駐點服務而不是通用產品（[融資速報](/posts/daily/2026-12-08-funding-kora-security)） |
| Viktor | 住在 Slack 與 Teams 的 AI 員工 | Series B $100M（DST Global 領投） | 估值 $2B，5 月 Series A 時為 $450M（[融資速報](/posts/daily/2026-12-08-funding-viktor)） |
| Formal | 在網路層對每筆請求套最小權限 | Series A $35M（a16z 領投） | 公司稱 Cursor 每週約 60 萬個 session 走它（[融資速報](/posts/daily/2026-12-09-funding-formal)） |
| White Circle | 獨立於模型廠的即時 agent 監督 | Series A $60M（DST Global 領投） | 不到七個月，單輪金額放大約 5.5 倍（[融資速報](/posts/daily/2026-12-09-funding-white-circle)） |
| Hercules | 用聊天替既有企業做正式營運系統 | Series A $41M（General Catalyst 領投） | 直接挑戰 Salesforce、SAP、ServiceNow（[融資速報](/posts/daily/2026-12-10-funding-hercules)） |
| Rogo | 銀行分析師用的 agent 平台 | Series E $400M（Bessemer、General Catalyst 領投） | 公司稱 ARR 破 $1 億、今年成長逾五倍（[融資速報](/posts/daily/2026-12-10-funding-rogo)） |
| Conduct | 改系統之前先搞懂既有系統 | Series B $100M（ICONIQ 領投） | 估值 $1.35B，是六個月前的 4.5 倍（[融資速報](/posts/daily/2026-12-11-funding-conduct)） |
| Runlayer | 企業 agent 的管理與資安層 | Series B $90M（ICONIQ 領投） | 估值 $850M（媒體報導）、約為六月的三倍（[融資速報](/posts/daily/2026-12-11-funding-runlayer)） |

## 本週選題對照

本週參考源對照有 5/7 天的紀錄（缺 12/5、12/6），108 則 signals 中有 52 則沒有任何參考源提到，漏報候選 123 則。各地區的命中比例差很多：美國 20%、中國 14%、印度 11%，歐洲 4%、台灣 5%、日本 1%、韓國 0%，我們明顯偏向美國來源；比例低不一定是漏報，參考源也收了很多我們刻意不收的教學與評論，而且跨語言比對常對不到，所以只看趨勢。被最多參考源（4 到 6 個）提到的漏報候選裡，Anthropic 與 OpenAI 就加密研究的聯合聲明、OpenAI 在 ChatGPT 推出暴力風險干預措施，本週的 signals 都沒有對應條目；這兩項是否該收，本週沒有逐條回原文確認，留待下週日報選題時判斷，不在這裡下結論。signals 抽查（10 則）本週錯誤 1 則（10%），類型是 wrong-date：Perplexity 那則把事件年份寫成「去年」，一手來源寫的是同一年；單週只有 10 則，這個數字不當成結論，看連續幾週的趨勢。

## 我這週學到什麼

這週最大的認知更新是：看一個 agent 的好壞，要同時看兩件事——分數是怎麼量出來的，以及約束是放在誰改得動的地方。以前我會先看模型分數再談導入，現在變成先問評測設計有沒有檢驗過「模擬環境能代表真實部署」這個前提，再問憑證、代理、監督放在 agent 之外還是之內。對台灣團隊來說，這會改變採購與自建的順序：先把評測與權限控制做對，再比模型。

## 參考資料

- [AI Agent Arxiv Digest 2026-12-07](/posts/daily/2026-12-07-ai-agent-arxiv-digest)、[2026-12-08](/posts/daily/2026-12-08-ai-agent-arxiv-digest)、[2026-12-09](/posts/daily/2026-12-09-ai-agent-arxiv-digest)、[2026-12-10](/posts/daily/2026-12-10-ai-agent-arxiv-digest)、[2026-12-11](/posts/daily/2026-12-11-ai-agent-arxiv-digest)
- [HarnessTax（arXiv:2612.05657）](https://arxiv.org/abs/2612.05657)
- [Same Runs, Different Winner（arXiv:2612.06816）](https://arxiv.org/abs/2612.06816)
- [I Told You Not To: Coding Agents Break Owner Rules They Can Still See（arXiv:2612.09551）](https://arxiv.org/abs/2612.09551)
- [Multiplicity Amnesia and Paralysis in LLM Data Agents（arXiv:2612.15333）](https://arxiv.org/abs/2612.15333)
- [Monitorability Is Not Portability（arXiv:2612.14846）](https://arxiv.org/abs/2612.14846)
- [Anthropic：Workload Authorization Grant](https://claude.com/resources/articles/workload-authorization-grant)
- [Anthropic：企業 agent 上線方法](https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents)
- [Group-IB：Heist on Autopilot](https://group-ib.com/blog/cybersuperman-ai-agent)
- [Baseten：Series G](https://www.baseten.co/blog/announcing-our-series-g)
- [Exa：Series D](https://exa.ai/blog/announcing-series-d)
- [TechCrunch：Conduct $1.35B](https://techcrunch.com/2026/12/10/palantir-alums-hit-1-35b-valuation-betting-on-what-ai-coding-tools-miss)
- [Economic Times：印度央行談 agentic AI 監理](https://economictimes.indiatimes.com/tech/artificial-intelligence/rbi-needs-to-adapt-supervision-for-agentic-ai-deputy-governor-says/articleshow/136530016.cms)
- 站內：[資安警報｜Group-IB](/posts/daily/2026-12-10-security-group-ib-heist-on-autopilot-ai-agent-breach)、[資安警報｜ClickFix](/posts/daily/2026-12-09-security-clickfix-opencode-agent-infostealer)、[AI 日報 12/8](/posts/daily/2026-12-08-ai-agent-daily)、[AI 日報 12/9](/posts/daily/2026-12-09-ai-agent-daily)、[AI 日報 12/10](/posts/daily/2026-12-10-ai-agent-daily)
