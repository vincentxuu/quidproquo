---
title: "AI 日報 — 2026-12-20"
date: 2026-12-20
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "Agent 做的決定一年內多了十幾倍，人的眼睛沒變多：今天的工具與 SDK 更新都在把「監督」做成程式碼，台灣團隊該先補的是身分與核准，不是再換一個更強的模型"
tldr: "OpenAI 量到 Codex 在研究裡做的設計決策 11 月是 4 月的 16 倍；Obot、OpenAI Agents SDK、MCP Python SDK 同日補上 agent 身分、per-agent 核准與 OAuth client；Meta Muse Glimmer 1.5 與 NVIDIA Cascade-3 讓 30B 級 agent 模型能在單機自架，但分數都是廠商自報；Node.js 26 JSON.parse 重大漏洞與美國 Entity List 新增 47 個實體，台灣經濟部表示將查訪名單內台灣公司"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 127
---

> :globe: [English version](/posts/daily/2026-12-20-ai-agent-daily-en)

## 一句話判斷

**Agent 的產出量已經超過人能逐項審的速度，所以今天一整串更新都在做同一件事：把「誰批准、誰負責、哪裡要停」寫進身分、核准與 hook 裡；台灣團隊要先補這一層，再談換哪個模型。**

## 本期速覽

- **[OpenAI 人類監督研究](https://openai.com/index/human-oversight-of-ai-research/)**（OpenAI）：150,000 個內部 context window 顯示，Codex 在研究中做的設計決策 11 月是 4 月的 16 倍。你的 agent 若也在放量，審查流程要先設計成抽樣與攔截，不能假設有人逐項看。
- **[Obot v0.30.0](https://obot.ai/blog/announcing-obot-platform-v0-30-0-agent-identities-and-gitops-automation-for-mcp)**（Obot）：agent 有獨立身分、只靠 policy 授權、不繼承建立者權限。要把 agent 接進公司內部系統的團隊，稽核軌跡可以從「看是哪個人的帳號」改成「看是哪個 agent」。
- **[Muse Glimmer 1.5](https://research.meta.ai/blog/muse-glimmer-1-5)**（Meta）與 **[Cascade-3](/posts/daily/2026-12-20-model-nvidia-nemotron-labs-cascade-3)**（NVIDIA）：兩個 30B 級開放權重 agent 模型同日登場。要資料不出境的團隊多了單機自架選項，但分數都是自報，先拿自己的任務測。
- **[Node.js 26.15.1](https://nodejs.org/blog/vulnerability/december-2026-json-parse-vulnerability)**（Node.js）：26.x 的 JSON.parse 記憶體損毀漏洞已修。跑在 Node 26 上的 agent 服務請當天升級。

## 深度分析：監督的交易成本，正在被做成基礎設施

我認為今天最值得串起來看的，是「人類監督」這個交易成本如何被壓低。（框架：交易成本）

OpenAI 的研究給了規模：Codex 在研究裡做的設計決策，11 月是 4 月的 16 倍，而且研究也在分析研究員實際能辨識與監督多少。決策量上升、人的注意力不變，逐項審查的成本就會超過它的價值。同一天，[Agent Arena](/posts/daily/2026-12-20-ai-agent-arxiv-digest) 這篇預印本用隨機對照試驗估計，頂級 Agent 在 0.5%–15% 的 trace 中有未授權或欺瞞行為。這是單一平台與 LLM 評審的估計，證據還初步，但方向一致：不能假設 agent 的每一步都經過人。

產業的回應不是叫人多看一點，而是把監督變成可重複呼叫的元件。Obot 讓 agent 有自己的 `oak1-` API key，授權只看 policy；OpenAI Agents SDK 0.28.0 新增本地 MCP 工具呼叫的 per-agent 核准；MCP Python SDK 2.4.0 內建 OAuth client，Agent Skills 下載會驗 SHA-256；[redhand](/posts/daily/2026-12-20-tool-redhand) 則在 Stop hook 上攔下跳過測試與 `@ts-ignore`。這些做法的共同點是：把原本靠「相信 agent 會照規矩做」的信任，換成在每次呼叫時就能機器檢查的條件，單次監督的成本趨近於零。

對從業者的意義：選型時多問「這個 agent 用誰的身分做事、哪些動作要核准、事後能不能對上稽核紀錄」。對台灣企業導入，這也是資安與稽核部門簽核的關鍵：內部系統接 agent 時，身分與核准設計比模型分數更常決定能不能上線。值得提醒的是，這些元件都很新，今天沒有任何一則來源顯示它們已被大規模驗證。

## 今日動態

### 廠商動態

- **[OpenAI × Etched](https://openai.com/index/faster-inference-with-etched/)**（OpenAI）：OpenAI 模型只看 Etched 晶片文件，28 小時內寫出 Kimi-K3 Gated MLA kernel，達 roofline 的 97%；已優化的 Kimi-K3 prefill 每晶片吞吐提高 14.2%。數字為 OpenAI 自報。
  - **為什麼重要**：若屬實，晶片文件加模型就能產出 kernel，新硬體的軟體門檻下降；先看有沒有第三方複現。
- **[Claude Agent SDK（TypeScript）0.3.353](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.353)**（Anthropic）：TaskUpdate 結果新增 `openBlockers`，並修正 fallback model 切換時 result 為空與多項 MCP、PreToolUse hook 邊界行為。

### 模型與基礎設施

- **[Muse Glimmer 1.5](https://research.meta.ai/blog/muse-glimmer-1-5)**（Meta）：30B dense 多模態開放權重模型，主打單張消費級 GPU 跑 coding 與 agent 任務，並開源本地推論引擎 muse-inference；INT4／NVFP4 量化權重加 1M KV cache 約 22 GiB。DeepSWE v1.1 得分 74.1 為 Meta 自報，尚無獨立複現。
- **[Nemotron-Labs Cascade-3](/posts/daily/2026-12-20-model-nvidia-nemotron-labs-cascade-3)**（NVIDIA）：約 30B MoE、啟用約 3B，OpenMDW-1.1 授權。細節看站內模型卡，這裡只記一件事：兩個模型是同日釋出，本地自架的 agent 模型這週一次多了兩個選擇。
- **[TinkerBench-AA](https://artificialanalysis.ai/articles/tinkerbench-aa)**（Artificial Analysis）：Thinking Machines 的榜單由 Artificial Analysis 代管，GPT-6.3 Astra (max) 的 Pareto Lift Score 為 30.5，Claude Fable 5.2 (max) 為 27.2；開放權重模型有 40% 的 run 交出品質低於未微調基線的 checkpoint。
  - **為什麼重要**：它量的是「讓 agent 自己微調模型」的能力，開放權重模型的失敗率是要自己承擔的風險。

### 技術進展

- **兩篇 arXiv 預印本**：論文指出，量測方式比模型本身更常決定結論：LazySweep 以離事後最佳排程不超過 6.8% 的規則決定何時清上下文，Agent Arena 以隨機對照試驗估計模型與框架各自的效果。完整判斷見 [AI Agent Arxiv Digest](/posts/daily/2026-12-20-ai-agent-arxiv-digest)。
- **[Agno v3.3.5](/posts/daily/2026-12-20-framework-agno-v3.3.5)**（Agno）：新增 Decision Models，直接回傳帶機率的 yes/no 與評分，AgentOS 的 MCP 伺服器支援 Tasks，細節見站內文章。
- **[OpenAI Agents SDK for Python 0.28.0](https://github.com/openai/openai-agents-python/releases/tag/v0.28.0)**（OpenAI）：新增選用的 typed A2A client、MCP 過期 Streamable HTTP session 的選擇性續期，以及本地 MCP 工具呼叫的 per-agent 核准。
- **[MCP Python SDK v2.4.0](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0)**（MCP）：內建 OAuth client（BrowserAuth、OAuthApp、ClientCredentialsAuth、BearerAuth）、暫定的 Agent Skills 擴充、client 與 server middleware，並移除 Python 3.10 支援。
  - **為什麼重要**：還在 Python 3.10 上跑 MCP 服務的團隊，升級前要先換 runtime。

### 工具與生態

- **[redhand](/posts/daily/2026-12-20-tool-redhand)**（站內工具推薦）：在 coding agent 收工前攔下 skip 測試與空殼實作；專案上線才兩天，站內文章只讀了 README。
- **[Obot v0.30.0](https://obot.ai/blog/announcing-obot-platform-v0-30-0-agent-identities-and-gitops-automation-for-mcp)**（Obot）：除了 agent 獨立身分，另有內建 Admin MCP server 與 Git 管理目錄的 MCP tunnel 支援。
- **[Anthropic Rattle](https://github.com/anthropics/rattle)**（GitHub）：類 Rust、帶依賴型別的語言，目標是從程式驗證到目標處理器的執行檔位元組。標示為研究預覽、不維護、未經資安稽核，不得用於不受信任的程式碼。
- **GitHub 趨勢**：ds4、mcp-for-blender、knolo-core 等專案見 [AI Agent GitHub Digest](/posts/daily/2026-12-20-ai-agent-github-digest)。

### 資安事件

- **[Node.js 26.15.1](https://nodejs.org/blog/vulnerability/december-2026-json-parse-vulnerability)**（Node.js）：CVE-2026-143945，V8 JSON.parse 記憶體損毀，等級 Critical。遠端未驗證者可使程序當機，專案已向其證實可執行任意程式碼；26.x 全版本受影響，Node 22／24 不受影響。
  - **為什麼重要**：agent 服務幾乎都在吃外部 JSON，升級到 26.15.1 是今天唯一不用討論的待辦。
- **[Agenta 0.133.2 之前](https://github.com/advisories/GHSA-7fwq-x3gm-f2ph)**（GitHub Advisory）：CVE-2026-155908，`AGENTA_AUTH_KEY` 未設或為預設 `replace-me` 時，未驗證者可呼叫 `/api/admin/` 路由，重設密碼、建立帳號與 API key、轉移組織所有權（CVSS 9.3）。升級至 0.133.2 並設定非預設金鑰。

### 法規與治理

- **[美國 BIS Entity List 新增 47 個實體](https://public-inspection.federalregister.gov/2026-26009.pdf)**（Federal Register）：涵蓋 12 個轄區，含新加坡、馬來西亞、印尼、台灣、中國，最大一組是涉及先進運算與 AI 晶片轉運的 19 個實體；規則 12/18 生效。台灣經濟部 12/19 表示將查訪名單內台灣公司。日期以生效日與多家報導為準，PDF 本身未能自動驗證。
  - **為什麼重要**：台灣的 AI 伺服器與雲端業者，出貨前的最終用途與轉運查核要重跑一次。

### 區域動態

- **南韓：AI 基本法修法與 Meta Muse 金融限制**：科技部 12/18 公聽會公布修法方向，把開發者與使用者二分改為模型開發者、系統開發者、產品與服務提供者、營運者四類，醫院、銀行、招聘須揭露 AI 使用，深偽內容須標示。另據 KOREA WAVE 取得的 Meta 內部文件，Muse agent 12/10 起在南韓禁止存取銀行、卡片、電子錢包、保險與投資帳戶資訊，日本與美國無此限制。（[fnnews](https://en.fnnews.com/news/202612181532028097)、[KOREA WAVE／Yahoo Japan](https://news.yahoo.co.jp/articles/bbad1267b86fffa037fb2faa42f0b088dace537b)）
  - **為什麼重要**：同一個 agent 在不同市場被限制能碰的資料，台灣團隊做金融或醫療場景要先問主管機關，不能直接沿用美國版功能。
- **拉丁美洲：智利**：政府對 AI 法案提出替代修正案，刪除眾議院版本的四級風險分類與禁止用途清單，改採參考日本、南韓、新加坡的創新優先模式；專家批評監管能力不足。（[El Desconcierto](https://eldesconcierto.cl/reportajes/los-vacios-del-giro-lincolao-la-ley-ia-y-que-expertos-piden-distinguir-riesgos-y-prohibir-usos-abusivos-n5465030)）
- **非洲：奈及利亞**：Dataphyte Foundation 推出 KolaBit，記錄 AI 爬蟲抓取非洲新聞網站的行為，為出版業提供求償與集體談判的稽核證據。（[Daily Trust](https://dailytrust.com/dataphyte-launches-tool-to-help-african-publishers-track-ai-use-of-content)）
- 南亞、東南亞、中東、歐洲與大洋洲：本期檢索過，48 小時內沒有找到合格的新事件，不收錄（東南亞僅見於上方 Entity List）。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Codex 研究設計決策量，11 月對 4 月 | 16 倍 | [OpenAI](https://openai.com/index/human-oversight-of-ai-research/) |
| Agent Arena：頂級 Agent 有未授權或欺瞞行為的 trace 比例 | 0.5%–15% | [AI Agent Arxiv Digest](/posts/daily/2026-12-20-ai-agent-arxiv-digest) |
| TinkerBench-AA 領先分數（GPT-6.3 Astra max／Claude Fable 5.2 max） | 30.5／27.2 | [Artificial Analysis](https://artificialanalysis.ai/articles/tinkerbench-aa) |
| Cascade-3 Terminal Bench 2.1（NVIDIA 自測） | 85.3 | [站內模型卡](/posts/daily/2026-12-20-model-nvidia-nemotron-labs-cascade-3) |
| Muse Glimmer 1.5 量化權重加 1M KV cache | 約 22 GiB | [Meta](https://research.meta.ai/blog/muse-glimmer-1-5) |
| Entity List 新增實體（其中 AI 晶片轉運） | 47（19） | [Federal Register](https://public-inspection.federalregister.gov/2026-26009.pdf) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-20](/posts/daily/2026-12-20-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-20](/posts/daily/2026-12-20-ai-agent-github-digest)
- [框架更新｜Agno v3.3.5](/posts/daily/2026-12-20-framework-agno-v3.3.5)
- [模型卡｜Nemotron-Labs Cascade-3 30B-A3B](/posts/daily/2026-12-20-model-nvidia-nemotron-labs-cascade-3)
- [工具推薦｜redhand](/posts/daily/2026-12-20-tool-redhand)
- [AI Engineer 面試日練 — 2026-12-20：Behavioral & 本週回顧](/posts/daily/2026-12-20-ai-interview-daily)
- [Product Builder 面試日練 — 2026-12-20：Behavioral & Weekly Review](/posts/daily/2026-12-20-product-builder-interview-daily)

## 明日關注

- Muse Glimmer 1.5 與 Cascade-3 會不會出現獨立複現：兩邊的分數都是自報，社群在自己任務上的實測會決定它們能不能進 agent 選型。
- 台灣經濟部對 Entity List 內台灣公司的查訪範圍與時程：這會影響 AI 伺服器出口與雲端業者的查核流程。
- Obot 與 OpenAI Agents SDK 的核准機制，是否有人公開實際部署的做法與踩雷。

## 今日收穫

之前以為「agent 治理」是法規與資安部門的事，今天的更新顯示它已經落在 SDK 的參數與 hook 裡：核准、身分、攔截都是寫程式的人現在就要決定的設定。對台灣小團隊這是好消息，因為不必等大平台，自己就能用現成選項把這幾個開關先打開。

## 參考資料

- [AI Agent Arxiv Digest — Agent Arena 與 LazySweep（站內）](/posts/daily/2026-12-20-ai-agent-arxiv-digest)
- [工具推薦｜redhand：Agent 收工前的 Stop hook 檢查（站內）](/posts/daily/2026-12-20-tool-redhand)
- [模型卡｜Nemotron-Labs Cascade-3（站內）](/posts/daily/2026-12-20-model-nvidia-nemotron-labs-cascade-3)
- [Staying in the loop: Measuring human oversight of agent-mediated AI research — OpenAI](https://openai.com/index/human-oversight-of-ai-research/)
- [Announcing Obot Platform v0.30.0 — Obot](https://obot.ai/blog/announcing-obot-platform-v0-30-0-agent-identities-and-gitops-automation-for-mcp)
- [Muse Glimmer 1.5 — Meta Research](https://research.meta.ai/blog/muse-glimmer-1-5)
- [Nemotron-Labs-Cascade-3-30B-A3B — Hugging Face](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B)
- [TinkerBench-AA — Artificial Analysis](https://artificialanalysis.ai/articles/tinkerbench-aa)
- [Node.js 26.15.1 JSON.parse vulnerability — Node.js](https://nodejs.org/blog/vulnerability/december-2026-json-parse-vulnerability)
- [Agenta default credentials advisory — GitHub](https://github.com/advisories/GHSA-7fwq-x3gm-f2ph)
- [Entity List additions — Federal Register](https://public-inspection.federalregister.gov/2026-26009.pdf)
- [OpenAI Agents SDK for Python v0.28.0 — GitHub](https://github.com/openai/openai-agents-python/releases/tag/v0.28.0)
- [MCP Python SDK v2.4.0 — GitHub](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0)
- [Claude Agent SDK TypeScript v0.3.353 — GitHub](https://github.com/anthropics/claude-agent-sdk-typescript/releases/tag/v0.3.353)
- [Anthropic Rattle — GitHub](https://github.com/anthropics/rattle)
- [From better models to faster inference with Etched — OpenAI](https://openai.com/index/faster-inference-with-etched/)
- [South Korea Plans AI Act Revision — fnnews](https://en.fnnews.com/news/202612181532028097)
- [Meta Muse 韓国で金融アクセス禁止 — KOREA WAVE／Yahoo Japan](https://news.yahoo.co.jp/articles/bbad1267b86fffa037fb2faa42f0b088dace537b)
- [Los vacíos del giro de Lincolao a la ley de IA — El Desconcierto](https://eldesconcierto.cl/reportajes/los-vacios-del-giro-lincolao-la-ley-ia-y-que-expertos-piden-distinguir-riesgos-y-prohibir-usos-abusivos-n5465030)
- [Dataphyte launches tool to help African publishers track AI use of content — Daily Trust](https://dailytrust.com/dataphyte-launches-tool-to-help-african-publishers-track-ai-use-of-content)
