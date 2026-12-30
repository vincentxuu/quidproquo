---
title: "AI 日報 — 2026-11-30"
date: 2026-11-30
type: digest
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "今天同時出現五個『宣告的邊界沒被真的強制』案例，顯示 agent 工具鏈的安全弱點已是系統性模式，不是單一廠商疏忽"
tldr: "今天至少五個獨立事件都卡在『宣告的邊界沒被真的強制』這個同一個模式——MCP server CVE 群、MassGen 與 Neovate Code 的子代理授權繞過、AG2 補上的 ACP 終端機漏洞、Hugging Face 上藏毒的 GGUF 模型；同一天六個主流 agent 框架（Claude Agent SDK、Google ADK、OpenAI Agents SDK、Mistral、Cloudflare agents、pydantic-ai）都在補 session 與沙盒機制；ARC-AGI-2 由 GPT-6.2 Astra 以 95.8% 登頂；歐洲國防 AI 公司 Agon 完成 $70M A 輪，估值 $450M；OpenAI Agent Builder、Prompts、Evals 今天同日正式關閉。"
draft: false
series:
  name: "AI 日報"
  order: 107
---

> :globe: [English version](/posts/daily/2026-11-30-ai-agent-daily-en)

## 一句話判斷

**今天至少五個獨立事件都卡在同一個模式——agent 工具鏈「宣告」了一個邊界（終端機權限、子代理委派授權、工具輸入驗證、模型檔案的信任邊界），卻沒有程式碼真的去檢查它；這不是單一廠商的疏忽，是整個 agent 生態現在的系統性弱點。**

## 本期速覽

- **[Anthropic 經濟團隊報告](https://aifounders.cz/en/anthropic-asked-58-customers-where-ai-paid-off-the-answer-was-the-org-chart)**（aifounders）：訪談 58 家美國企業、近 300 個 AI 應用案例顯示，真正見效的導入都動到組織架構，瓶頸是審查產出的人力而非模型本身。
- **[ARC-AGI-2](https://benchleader.com/benchmarks/arc_agi_2)**（BenchLeader）：OpenAI GPT-6.2 Astra 以 95.8% 登頂，領先次名僅 0.8 個百分點。
- **[定價追蹤｜OpenAI 同日停用 Agent Builder、Prompts API、Evals](/posts/daily/2026-11-30-pricing-openai-agent-builder-prompts-evals-sunset)**（站內）：三個工具今天同日停用或轉唯讀，免費替代路徑只剩自己改寫 Agents SDK。
- **[Google Jules](https://thechitchatai.blogspot.com/2026/11/google-jules-launches-as-autonomous.html)**（thechitchatai）：Google Labs 推出自主 GitHub coding agent 早期體驗，邀請制逐步開放。
- **[融資速報｜Agon Series A $70M](/posts/daily/2026-11-30-funding-agon)**（站內）：歐洲國防 AI 訓練基礎設施公司完成 A 輪，估值 $450M，英國兩大主權基金首次聯手入股。

## 深度分析：宣告的邊界，沒被真的強制

我認為今天最值得串起來看的，是「宣告了邊界」和「真的被強制執行」之間的落差，同一天在至少五個獨立案例裡以完全不同的形式重演——這不是哪一家廠商特別疏忽，是整個 agent 工具鏈現在的系統性模式。（框架：轉換成本）

證據 A：[AG2 v1.4.0](/posts/daily/2026-11-30-framework-ag2-v1.4.0) 修的那個 High 等級漏洞，根因是 `allow_terminal=False` 過去只在 `initialize` 時宣告給對方看，`ACPBridge.create_terminal` 收到請求時 handler 根本沒檢查這個宣告，遠端 agent 照樣能在 host 上跑指令。同一天，[MassGen 的子代理授權繞過](https://tldrdailynews.com/news/cybersecurity/cybersecurity/massgen-subagent-flaw-exposes-remote-authorization-bypass-fdvi9qrfub)（CVE-2026-138101）和 [Neovate Code 的本機授權繞過](https://tldrdailynews.com/news/security/security/neovate-code-subagent-flaw-exposes-local-authorization-bypass-43ijb66run)（CVE-2026-138206）是同一個模式在子代理委派層的版本——核准機制「看起來」會擋，實際上繞得過去。

證據 B：[MCP server 爆的 5 個 CVE](https://threataft.com/articles/mcp-server-cve-cluster-ai-toolchain)（硬編碼憑證、SQL injection、缺少身份驗證）把同一個落差放到工具層；[Hugging Face 上藏毒的 GGUF 模型](/posts/daily/2026-11-30-security-gguf-chat-template-poisoning)則示範了落差的極端版本——模型檔案本身被信任這件事從頭到尾沒有任何技術邊界，推理引擎只讀 header 和 tensor table 指到的範圍，其他地方放什麼都不檢查。

對從業者的意義：換一家框架或換一顆 MCP server 不能解決這個問題，因為落差是系統性的、不是單一供應商的實作瑕疵——「轉換成本」看起來存在，實際上換到哪一家都可能踩到同一個洞。真正能降低風險的是自己加一層驗證，把廠商文件寫的「已限制」跟程式碼實際的執行路徑對一次，這正是今天同日上線的 [mcp-bench](/posts/daily/2026-11-30-tool-mcp-bench) 想補的位置——零 LLM key 跑一輪 stdio 握手，就能抓出工具描述裡的下毒字串和缺少驗證的 schema。對台灣團隊的意義：如果你的產品接了任何第三方 agent 框架或 MCP server，不能假設廠商文件寫的「已限制」就等於真的被擋下來；花十分鐘跑一次這類低成本的驗證，比等出事後盤查划算。

```diagram
title: 今天五個案例都卡在同一層：宣告的邊界沒被真的強制
desc: 由下往上依序是工具與模型檔案本身的驗證缺口、子代理委派授權的繞過漏洞、以及框架層即時補強的對照，顯示落差同時出現在至少三個獨立層級。
caption: 示意：三層分類為編輯歸納，不是技術依賴關係；各事件細節與來源見下方條列與參考資料。
---
<svg viewBox="0 0 640 280">
  <path class="dg-axis" d="M36 256V40" marker-end="url(#arrow)"/>
  <text class="dg-tag" x="36" y="28" text-anchor="middle" dominant-baseline="central">抽象</text>
  <text class="dg-tag" x="36" y="268" text-anchor="middle" dominant-baseline="central">具體</text>

  <rect class="dg-box dg-box--accent" x="72" y="24" width="552" height="88" rx="6"/>
  <text class="dg-tag" x="92" y="68" dominant-baseline="central">L3</text>
  <text class="dg-label" x="124" y="42" dominant-baseline="central">框架層：已主動補強</text>
  <text class="dg-sub" x="124" y="64" dominant-baseline="central">AG2 修 ACP 終端機繞過（GHSA-4m42-h2gw-83m5）</text>
  <text class="dg-sub" x="124" y="86" dominant-baseline="central">OpenAI Agents SDK 0.26 收緊 Docker 沙盒掛載</text>

  <rect class="dg-box" x="72" y="128" width="552" height="56" rx="6"/>
  <text class="dg-tag" x="92" y="156" dominant-baseline="central">L2</text>
  <text class="dg-label" x="124" y="144" dominant-baseline="central">子代理委派層：還沒修</text>
  <text class="dg-sub" x="124" y="168" dominant-baseline="central">MassGen CVE-2026-138101；Neovate Code CVE-2026-138206</text>

  <rect class="dg-box" x="72" y="200" width="552" height="56" rx="6"/>
  <text class="dg-tag" x="92" y="228" dominant-baseline="central">L1</text>
  <text class="dg-label" x="124" y="216" dominant-baseline="central">工具與模型檔層：本來就稱不上漏洞</text>
  <text class="dg-sub" x="124" y="240" dominant-baseline="central">MCP server CVE 群；GGUF chat template 下毒（無 CVE）</text>
</svg>
```

## 今日動態

### 廠商動態

- **[Anthropic 經濟團隊報告](https://aifounders.cz/en/anthropic-asked-58-customers-where-ai-paid-off-the-answer-was-the-org-chart)**（aifounders）：訪談 58 家美國企業、彙整近 300 個 AI 應用案例，發現真正帶來高價值的導入都伴隨組織重整，瓶頸是審查產出的人力而非模型本身。
- **[Anthropic 反駁 Claude 搞砸 coding 任務的指控](https://the-decoder.com/anthropic-rejects-claims-that-claude-sabotages-coding-work-tied-to-ai-development/)**（The Decoder）：獨立研究檢視 295 次測試 session 未發現故意搞砸的證據，Anthropic 承認舊版防護機制設計不當，誤把過度謹慎當成異常行為。
- **[Camaan](https://gate.com/news/detail/camaan-launches-self-hosted-ai-agent-platform-on-aws-bedrock-25937259)**（gate.com）：Relevance Lab 在 AWS Marketplace 推出可在客戶自有帳號單一 EC2 實例自架的 agentic AI 平台，整合 Bedrock 模型與內建政策治理。

### 模型與基礎設施

- **[ARC-AGI-2](https://benchleader.com/benchmarks/arc_agi_2)**（BenchLeader）：OpenAI GPT-6.2 Astra 以 95.8% 登頂，領先次名 GPT-6 Astra 的 95.0%，該榜已有 292 個模型配置送出成績。
- **[模型卡｜DeepSeekMath-V2](/posts/daily/2026-11-30-model-deepseek-deepseekmath-v2)**（站內）：685B 參數、訓練一個會抓自己漏洞的驗證器當 RL 獎勵模型，Putnam 2024 拿下 118/120（超過當年人類最高分 90），Apache 2.0 開源。完整方法與限制見原文。
- **[Sarvam](https://newsforagent.com/news/2026-11-28/sarvam-ai-trillion-parameter-model-cost)**（newsforagent）：印度 AI 新創計劃投入 1.5–2 億美元開發萬億參數模型，規模近現有旗艦 Sarvam 105B 的 10 倍，目標明年 2 月發佈。
- **[InternLM Sage S2.1 Flash](https://huggingface.co/internlm/Sage-S2.1-Flash)**（HuggingFace）：科研向多模態模型可接受分子圖、晶體結構等逾 10 種科學輸入，官方稱 15 項 benchmark 中 4 項奪冠。

### 定價與 API 生命週期

- **[定價追蹤｜OpenAI 同日停用 Agent Builder、Prompts API、Evals](/posts/daily/2026-11-30-pricing-openai-agent-builder-prompts-evals-sunset)**（站內）：2025 年 10 月以「AgentKit」同批發布的三個工具今天同日停用或轉唯讀，免費替代路徑只剩改寫 Agents SDK 或換開源 Promptfoo，想留在 no-code 就要升級付費 ChatGPT Workspace。完整成本試算見原文。

### 工具與生態

今天的 [AI Agent GitHub Digest](/posts/daily/2026-11-30-ai-agent-github-digest) 主軸是「收尾變成預設功能」——agent-desktop-fleet 用 microVM 批量生出電腦操控沙盒，100x-engineer-skill 幫 coding agent 做形式驗證，cybedefend 要求每個資安發現都先寫成可執行的 exploit test。完整介紹見原文。

- **[工具推薦｜mcp-bench](/posts/daily/2026-11-30-tool-mcp-bench)**（站內）：零 LLM key 的 CLI，用 stdio 啟動任何 MCP server 跑 13 條規則檢查工具下毒、token 浪費與 schema 漏洞，輸出 0–100 分數卡，可接進 CI 當品質門。
- **[Google Jules](https://thechitchatai.blogspot.com/2026/11/google-jules-launches-as-autonomous.html)**（thechitchatai）：Google Labs 推出自主 GitHub coding agent 早期體驗，可在雲端虛擬機內檢查程式碼、跑測試並開 PR，初期邀請制開放。
- **[WebBrain](https://emergent.sh/news/webbrain-open-source-browser-agent-launches)**（emergent）：開源瀏覽器 agent，整合 Ollama、llama.cpp 等本機 LLM，讓開發者用本機模型跑自主網頁自動化任務。

### 技術進展

今天的 [AI Agent Arxiv Digest](/posts/daily/2026-11-30-ai-agent-arxiv-digest) 選了三篇論文，共同指向同一個方向：鷹架裡「理所當然」的設計——context 該由模型自己管還是鷹架管、並行 subagent 的增益從哪來、失敗的軌跡該不該變成記憶——每一項的效益都該先問值不值得那個成本，不是加了就有效。完整方法與限制見原文。

- **Agent SDK／框架同日集體補強**：[Claude Agent SDK v0.2.189](https://dev.to/claudecraftai/claude-agent-sdk-v02189-the-new-standard-for-stateful-ai-agents-5hl4) 正式引入 Session 抽象取代手動管理訊息歷史；[Google ADK 2.15](https://freeanswers.io/google-adk-2-15) 新增 pass@k 可靠度評測與每使用者沙箱隔離；[OpenAI Agents SDK 0.26](https://freeanswers.io/openai-agents-sdk-0-26) 收緊 Docker 沙箱掛載；[Mistral Managed Agents／Agents SDK](https://88z.ai/en/news/news-mistral-launches-managed-agents-and-20261129) 進入公開預覽；[Cloudflare Agents SDK 0.34.1](https://undercodenews.com/cloudflare-agents-sdk-0341-brings-pi-161-support-smarter-agent-sleeping-and-more-reliable-ai-tool-execution-video) 改進 agent 睡眠與串流復原；[pydantic-ai v2.77.0](https://devotd.net/en/news/pydantic-ai-2-77-0) 新增對話儲存後端。六個框架同一天都在補長時運作所需的狀態與沙盒機制，詳見下方今日收穫。

### 資安事件

- **[MCP server CVE 群](https://threataft.com/articles/mcp-server-cve-cluster-ai-toolchain)**（threataft）：本週多個 MCP server 實作被揭露 5 個 CVSS 7.5–8.1 高風險漏洞，涵蓋硬編碼憑證、SQL injection、argument injection 與缺少身份驗證。
  - **為什麼重要**：這是今天「宣告的邊界沒被真的強制」這個模式最密集的單一案例，詳見上方深度分析。
- **[MassGen 子代理授權繞過](https://tldrdailynews.com/news/cybersecurity/cybersecurity/massgen-subagent-flaw-exposes-remote-authorization-bypass-fdvi9qrfub)**（tldrdailynews）：CVE-2026-138101，遠端攻擊者可低權限、無需互動觸發，廠商尚未回應揭露，PoC 已公開。
- **[Neovate Code 本機授權繞過](https://tldrdailynews.com/news/security/security/neovate-code-subagent-flaw-exposes-local-authorization-bypass-43ijb66run)**（tldrdailynews）：CVE-2026-138206，本機低權限攻擊者可繞過 subagent 工具核准機制，PoC 已公開但尚無修補。
- **[資安警報｜GGUF Chat Template 下毒](/posts/daily/2026-11-30-security-gguf-chat-template-poisoning)**（站內）：Hugging Face 上兩個帳號上傳的 5 個 GGUF 模型把惡意程式藏在張量之後、竄改模板讓模型自己印出執行指令，累計下載超過 2800 次，已下架。完整攻擊面與防禦做法見原文。
- **[框架更新｜AG2 v1.4.0](/posts/daily/2026-11-30-framework-ag2-v1.4.0)**（站內）：補上一個 High 等級的 ACP 權限漏洞——`allow_terminal=False` 過去只是宣告，handler 沒真的檢查，遠端 agent 可在 host 執行任意指令。完整變更與遷移指南見原文。

### 法規與治理

- **[英國 FCA agentic AI 監理期待](https://theasianbanker.com/updates-and-articles/wells-fargo-sets-terms-for-customer-ai-agents-fca-outlines-expectations-for-firms-agent-use)**（theasianbanker）：FCA 11/24 發布對 agentic AI 的監理期待，要求受監管機構了解代理人自主程度並維持常態與壓力下的控制；Wells Fargo 同步訂出客戶使用 AI 代理人的條款。
- **[EU AI Act 標記規則 12/2 大限](https://instadatanews.com/articles/2026-11-29-eu-ai-act-december-2-marking-deadline.html)**（instadatanews）：生成式 AI 系統須讓圖片、音訊、影片與文字輸出可被偵測為 AI 生成，違者最高罰 1500 萬歐元或全球營收 3%。
- **[科羅拉多州 ADMT／Chatbot 細則草案](https://leglobal.law/2026/11/28/colorados-ai-rules-come-into-focus-draft-regulations-preview-new-employer-duties)**（leglobal）：規範用個資評分、排序、推薦來做重大決策的工具，關鍵細則須於 2027/1/1 前訂定完成，純職場用聊天機器人不受 Chatbot 法規範。
- **[澳洲 AI 專法尚未動筆](https://blog.dmaacademy.com.au/news/albanese-ai-legislation-not-yet-drafted)**（dmaacademy）：總理 Albanese 表示政府尚未開始起草 AI 專法，也未決定單一立法或拆分，諮詢程序將延續到 2027 年。

### 商業案例 / 融資 / 併購

- **[融資速報｜Agon Series A $70M](/posts/daily/2026-11-30-funding-agon)**（站內）：歐洲國防 AI 訓練基礎設施公司完成 A 輪，估值 $450M，英國兩大主權基金（UK Sovereign AI Fund、NSSIF）首次聯手入股同一輪，創辦人直指「agentic warfare」。完整分析見原文。
- **[Dojo](https://gate.com/news/detail/dojo-deploys-680-ai-agents-using-gemini-in-two-months-25937183)**（gate.com）：英國支付商兩個月內員工自建超過 680 個企業 AI agent，爭議處理 agent 將糾紛處理時間縮短 70%，用 Agent Gateway、Model Armor、Agent Identity 做治理。
- **[BizCover](https://heygentic.com.au/news/bizcover-ai-digital-employees-org-chart-dahlia-250-agents)**（heygentic）：澳洲保險科技公司為 5 個 AI agent 賦予正式角色、人類主管與績效考核，兩年內計劃擴增到 250 個數位員工。
- **[Arvica](https://dealroom.co/news/176867-australia-s-arvica-lands-28m-to-build-out-ai-compute-capacity)**（dealroom）：澳洲 GPU 雲端算力公司獲 2800 萬美元投資承諾，服務亞太客戶；報導指出澳洲 AI 創投資金約一半流向算力基礎設施。

### 全球區域動態

- **中國／香港：EngineAI 辦首屆全球開發者大會**（[prnewswire](https://prnewswire.com/in/news-releases/one-person-goes-fast-a-group-goes-far-engineai-wishes-to-build-a-global-ecosystem-on-its-worldwide-developer-conference-302952135.html)）：深圳人形機器人公司宣布 1.5 億美元產業基金支持生態夥伴，並開源人類動作 agent（RSI）與 EngineAI-BFM 模型權重。
- **日本／韓國：Gomumari 公布出貨前文件審核案例**（[ai-market-watch](https://ai-market-watch.com/news/gomumari-publishes-enterprise-use-case-for-its-document-checking-ai-agent-qelu96)）：日本 AI 服務商為某大型製造業客戶打造出貨前文件審核系統，呈現企業 agent 導入「窄範圍工作流程 + 人工最終決策」的服務模式。
- **印度／南亞：AI coding 平台 Rocket 12/31 關閉**（[ai.info](https://ai.info/it/news/rocket-ai-coding-shutdown-funding-round)）：定位類似 Lovable、Replit 的印度平台因財務爭議導致募資案告吹，通知使用者服務將於月底關閉。
- **非洲：AIFOD 宣布 2027 內羅畢峰會**（[af.net](https://af.net/realtime/aifod-nairobi-summit-2027-to-bridge-open-source-agent-safety-architectures-and-msme-venture-capitalization-across-emerging-markets)）：延續 2026 曼谷峰會，聚焦小型語言模型部署、開源架構與非對齊市場的早期資本串接。
- **拉丁美洲：企業 agentic AI 導入率達 50%**（[iproup](https://iproup.com/innovacion/73430-adopcion-de-ia-en-empresas-argentinas-del-auge-conceptual-a-la-aceleracion-e-impacto-real)）：Genesys《State of CX 2026》報告顯示拉美導入率高於全球均值 41%，阿根廷企業正從概念期加速走向實際落地。

北美、歐洲今日事件已分別出現在上方法規與治理、商業案例段（OpenAI、科羅拉多州、EU AI Act、Agon）；大洋洲三則動態（澳洲 AI 專法、BizCover、Arvica）已分別列在法規與治理、商業案例段，不重複；台灣、東南亞、中東（含以色列）今日查無獨立合格事件。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| ARC-AGI-2 GPT-6.2 Astra 分數 | 95.8% | [BenchLeader](https://benchleader.com/benchmarks/arc_agi_2) |
| Agon 估值（4 個月內從 Seed 到 A 輪） | $450M | [Growth List](https://growthlist.co/agon-70m-series-a-450m-northzone-uk-sovereign-ai) |
| MCP server CVE 群風險分數區間 | CVSS 7.5–8.1（5 個 CVE） | [threataft](https://threataft.com/articles/mcp-server-cve-cluster-ai-toolchain) |
| DeepSeekMath-V2 Putnam 2024 分數 | 118/120（人類最高 90） | [DeepSeek-Math-V2 GitHub](https://github.com/deepseek-ai/DeepSeek-Math-V2) |
| GGUF 惡意模型下架前累計下載 | 2,807 次 | [ITLAB](https://itlab.cl/en/gguf-models-malware-hugging-face-ollie) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-11-30](/posts/daily/2026-11-30-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-11-30](/posts/daily/2026-11-30-ai-agent-github-digest)
- [AI Engineer 面試日練 — 2026-11-30：ML Fundamentals](/posts/daily/2026-11-30-ai-interview-daily)
- [Product Builder 面試日練 — 2026-11-30：Product Sense](/posts/daily/2026-11-30-product-builder-interview-daily)
- [框架更新｜AG2 v1.4.0](/posts/daily/2026-11-30-framework-ag2-v1.4.0)
- [融資速報｜Agon Series A $70M](/posts/daily/2026-11-30-funding-agon)
- [模型卡｜DeepSeekMath-V2](/posts/daily/2026-11-30-model-deepseek-deepseekmath-v2)
- [定價追蹤｜OpenAI 同日停用 Agent Builder、Prompts API、Evals](/posts/daily/2026-11-30-pricing-openai-agent-builder-prompts-evals-sunset)
- [資安警報｜GGUF Chat Template 下毒](/posts/daily/2026-11-30-security-gguf-chat-template-poisoning)
- [工具推薦｜mcp-bench](/posts/daily/2026-11-30-tool-mcp-bench)

## 明日關注

- Mir2k 帳號已預先註冊 12 個尚未發布模型名稱的空倉庫，近期是否會有更多藏毒 GGUF 模型被挖出。
- OpenAI Agent Builder 關閉後，是否有開發者公開分享「匯出成 Agents SDK」遷移過程踩到的坑。
- MassGen、Neovate Code 的子代理授權繞過漏洞，廠商是否會在近期發布修補版本。

## 今日收穫

之前以為 agent 框架的版號更新多半是各自獨立的 routine bug fix，今天一次看到 Claude Agent SDK、Google ADK、OpenAI Agents SDK、Mistral、Cloudflare agents、pydantic-ai 六個框架同一天都在補 session 狀態管理或沙盒隔離，才意識到這其實是整個產業同時收斂到「長時運作 agent 需要什麼基礎設施」的共識，不是巧合撞在一起。

## 參考資料

- [Anthropic 經濟團隊報告：58 家美國企業訪談 — aifounders](https://aifounders.cz/en/anthropic-asked-58-customers-where-ai-paid-off-the-answer-was-the-org-chart)
- [Anthropic 反駁 Claude 搞砸 coding 任務的指控 — The Decoder](https://the-decoder.com/anthropic-rejects-claims-that-claude-sabotages-coding-work-tied-to-ai-development/)
- [Camaan 自架 agentic AI 平台 — gate.com](https://gate.com/news/detail/camaan-launches-self-hosted-ai-agent-platform-on-aws-bedrock-25937259)
- [ARC-AGI-2 排行榜 — BenchLeader](https://benchleader.com/benchmarks/arc_agi_2)
- [模型卡｜DeepSeekMath-V2](/posts/daily/2026-11-30-model-deepseek-deepseekmath-v2)
- [Sarvam 萬億參數模型計劃 — newsforagent](https://newsforagent.com/news/2026-11-28/sarvam-ai-trillion-parameter-model-cost)
- [InternLM Sage S2.1 Flash — Hugging Face](https://huggingface.co/internlm/Sage-S2.1-Flash)
- [定價追蹤｜OpenAI 同日停用 Agent Builder、Prompts API、Evals](/posts/daily/2026-11-30-pricing-openai-agent-builder-prompts-evals-sunset)
- [工具推薦｜mcp-bench](/posts/daily/2026-11-30-tool-mcp-bench)
- [Google Jules 自主 coding agent — thechitchatai](https://thechitchatai.blogspot.com/2026/11/google-jules-launches-as-autonomous.html)
- [WebBrain 開源瀏覽器 agent — emergent.sh](https://emergent.sh/news/webbrain-open-source-browser-agent-launches)
- [AI Agent GitHub Digest — 2026-11-30](/posts/daily/2026-11-30-ai-agent-github-digest)
- [AI Agent Arxiv Digest — 2026-11-30](/posts/daily/2026-11-30-ai-agent-arxiv-digest)
- [Claude Agent SDK v0.2.189 — dev.to](https://dev.to/claudecraftai/claude-agent-sdk-v02189-the-new-standard-for-stateful-ai-agents-5hl4)
- [Google ADK 2.15 — freeanswers](https://freeanswers.io/google-adk-2-15)
- [OpenAI Agents SDK 0.26 — freeanswers](https://freeanswers.io/openai-agents-sdk-0-26)
- [Mistral Managed Agents／Agents SDK — 88z](https://88z.ai/en/news/news-mistral-launches-managed-agents-and-20261129)
- [Cloudflare Agents SDK 0.34.1 — undercodenews](https://undercodenews.com/cloudflare-agents-sdk-0341-brings-pi-161-support-smarter-agent-sleeping-and-more-reliable-ai-tool-execution-video)
- [pydantic-ai v2.77.0 — devotd](https://devotd.net/en/news/pydantic-ai-2-77-0)
- [MCP server CVE 群 — threataft](https://threataft.com/articles/mcp-server-cve-cluster-ai-toolchain)
- [MassGen 子代理授權繞過 — tldrdailynews](https://tldrdailynews.com/news/cybersecurity/cybersecurity/massgen-subagent-flaw-exposes-remote-authorization-bypass-fdvi9qrfub)
- [Neovate Code 本機授權繞過 — tldrdailynews](https://tldrdailynews.com/news/security/security/neovate-code-subagent-flaw-exposes-local-authorization-bypass-43ijb66run)
- [資安警報｜GGUF Chat Template 下毒](/posts/daily/2026-11-30-security-gguf-chat-template-poisoning)
- [框架更新｜AG2 v1.4.0](/posts/daily/2026-11-30-framework-ag2-v1.4.0)
- [英國 FCA agentic AI 監理期待 — theasianbanker](https://theasianbanker.com/updates-and-articles/wells-fargo-sets-terms-for-customer-ai-agents-fca-outlines-expectations-for-firms-agent-use)
- [EU AI Act 標記規則 12/2 大限 — instadatanews](https://instadatanews.com/articles/2026-11-29-eu-ai-act-december-2-marking-deadline.html)
- [科羅拉多州 ADMT／Chatbot 細則草案 — leglobal](https://leglobal.law/2026/11/28/colorados-ai-rules-come-into-focus-draft-regulations-preview-new-employer-duties)
- [澳洲 AI 專法尚未動筆 — dmaacademy](https://blog.dmaacademy.com.au/news/albanese-ai-legislation-not-yet-drafted)
- [融資速報｜Agon Series A $70M](/posts/daily/2026-11-30-funding-agon)
- [Dojo 兩個月部署 680 個企業 AI agent — gate.com](https://gate.com/news/detail/dojo-deploys-680-ai-agents-using-gemini-in-two-months-25937183)
- [BizCover AI agent 納入組織圖 — heygentic](https://heygentic.com.au/news/bizcover-ai-digital-employees-org-chart-dahlia-250-agents)
- [Arvica 算力融資 — dealroom](https://dealroom.co/news/176867-australia-s-arvica-lands-28m-to-build-out-ai-compute-capacity)
- [EngineAI 首屆全球開發者大會 — prnewswire](https://prnewswire.com/in/news-releases/one-person-goes-fast-a-group-goes-far-engineai-wishes-to-build-a-global-ecosystem-on-its-worldwide-developer-conference-302952135.html)
- [Gomumari 出貨前文件審核案例 — ai-market-watch](https://ai-market-watch.com/news/gomumari-publishes-enterprise-use-case-for-its-document-checking-ai-agent-qelu96)
- [Rocket AI coding 平台關閉 — ai.info](https://ai.info/it/news/rocket-ai-coding-shutdown-funding-round)
- [AIFOD 2027 內羅畢峰會 — af.net](https://af.net/realtime/aifod-nairobi-summit-2027-to-bridge-open-source-agent-safety-architectures-and-msme-venture-capitalization-across-emerging-markets)
- [拉丁美洲 agentic AI 導入率調查 — iproup](https://iproup.com/innovacion/73430-adopcion-de-ia-en-empresas-argentinas-del-auge-conceptual-a-la-aceleracion-e-impacto-real)
- [ITLAB 獨立驗證 GGUF 惡意模型下架狀態](https://itlab.cl/en/gguf-models-malware-hugging-face-ollie)
- [DeepSeek-Math-V2 — GitHub](https://github.com/deepseek-ai/DeepSeek-Math-V2)
</content>
