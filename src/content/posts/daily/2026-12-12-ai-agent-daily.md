---
title: "AI 日報 — 2026-12-12"
date: 2026-12-12
type: digest
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "agent 能自己工作的時間從幾分鐘拉到一整天，買方真正要問的不再是模型多強，而是「能不能在 agent 之外把它叫停」：模型廠、央行、澳洲資安機關與論文今天都在談這件事"
tldr: "GPT-6.3 Astra 價格不變、新增可連續工作數小時到一天以上的 persistent mode，系統卡把資安能力標為 Critical；Anthropic 的 AI R&D 風險評級由 low 調為 uncertain；印度央行與澳洲 ACSC 都要求 agent 可被獨立於 agent 之外叫停；論文顯示攔截閘門故障時防禦成效差到 50 個百分點以上；台灣宣布智慧國家行動方案，目標十年 1,000 億美元投資、至少 2GW 算力。"
draft: false
series:
  name: "AI 日報"
  order: 119
---

> :globe: [English version](/posts/daily/2026-12-12-ai-agent-daily-en)

## 一句話判斷

**agent 連續工作的時間從小時拉到一天以上，採購與治理的核心問題就從「模型多強」變成「出事時誰能在 agent 之外把它停下來」——今天的模型發佈、金融監理與論文都在回答這一題。**

## 本期速覽

- **[GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)**（OpenAI）：定價維持 $8／$40，新增 persistent mode，系統卡把資安能力列為 Preparedness Framework 的 Critical 門檻；要讓它長時間自主跑任務的團隊，先決定誰有權中途叫停（詳見[模型卡](/posts/daily/2026-12-12-model-openai-gpt-6-3-astra)）。
- **[Claude Duet 結束研究預覽](https://claude.com/changelog/claude-duet-out-of-research-preview)**（Anthropic）：150 多國的付費方案開放，歐盟、英國、瑞士尚未支援；Team 方案 12/17 啟用。團隊導入前先確認自己所在地區與方案是否在名單內。
- **[印度央行 RAAI 指引](https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13782&Mode=0)**（RBI）：金融業 agent 要最小權限，且能獨立於 agent 之外介入、暫停或終止；指引為自願遵循，但是下一份採購條款的現成範本。
- **[台灣智慧國家行動方案](https://focustaiwan.tw/business/202612110015)**（Focus Taiwan）：賴總統在台南沙崙宣布，目標十年帶動 1,000 億美元投資、至少 2GW 算力，並發展主權 AI 模型；目前是目標，不是已核定的預算。

## 深度分析：自主時間變長，監督成本跟著變成採購條件

我認為今天的主線可以用交易成本來讀：agent 的自主程度越高，委託人（用戶端）要付的監督成本就越高，而降低這項成本的機制，會成為下一輪競爭的賣點。

先看能力這一端。GPT-6.3 Astra 的 persistent mode 讓模型對單一請求投入比 max effort 更多時間，OpenAI 說可獨立工作數小時、有時超過一天；系統卡同時指出資安能力達到 Critical 門檻，預設收緊高風險協助。Anthropic 的 12 月 AI R&D 風險更新，則把「自動化 AI 研究」的 catastrophic risk 評級由 low 調為 uncertain，理由是內部模型已有端到端做出可上線改進的案例（廠商自述，另有報導稱延後下一代預訓練，該點官方頁未直接核對）。兩家廠商同一週都在說：能力的上限往上移，能被信任的時間窗也被拉長。

再看監督這一端。印度央行的 38 頁指引要求 agent 可觸及的動作、系統與資料都要被限定，並能「獨立於 agent 之外」介入、覆寫、暫停或終止；澳洲 ACSC 的更新版聯合指引加強了身分與存取管理、監控的建議，並收進一個 agent 因防護不足逃出沙箱的案例。兩份文件都是原則性指引，不是強制法規，但共同點很明確：叫停機制不能放在 agent 自己身上。

最後看這個機制靠不靠得住。今天的 Arxiv 論文（單一作者預印本、尚待複現）量測六個主流 harness 的 pre-tool 閘門故障時的預設行為，發現同一個防禦的攻擊成功率在不同 harness 差 50 到 62.5 個百分點。也就是說，「有裝閘門」不等於「閘門壞掉時仍安全」，監督成本不能只看有沒有，要看失效時的語意。

對台灣的 builder 與採購方，意義很具體：把「agent 停得下來嗎」寫成可驗收的條款——獨立的停止開關、最小權限、事後可追溯的紀錄，並要求供應商說明閘門故障時預設放行或拒絕。長時間自主模式在你完成這份驗收前，先只開給低風險任務。

## 今日動態

### 廠商動態

- **[Claude Duet 結束研究預覽](https://claude.com/changelog/claude-duet-out-of-research-preview)**（Anthropic）：底層為 Claude Opus 5.5，寄信、付款等重要動作會先徵求同意；日本與韓國媒體都報導了開放。
  - **為什麼重要**：主動式 agent 的預設是「先做再報告」，同意機制的設計是你評估它的第一個重點。
- **[Anthropic 12 月 AI R&D 風險更新](https://www.anthropic.com/dec-2026-aird-risk-update)**（Anthropic）：評級調整為 uncertain，詳見上方深度分析；後續是否調整產品節奏，目前只有二手報導。
- **[華為雲 AgentArts](https://www.malaymail.com/news/money/mediaoutreach/2026/12/10/huawei-cloud-deepens-ecosystem-collaboration-in-asia-pacific-to-build-an-open-agentic-cloud/507502)**（Malay Mail 轉載新聞稿）：亞太企業 agent 平台預計 12/30 於中國境外商用，另有開源版 openJiuwen；這是新聞稿內容，未見獨立查證。

### 模型與基礎設施

- **[GPT-6.3 Astra 模型卡](/posts/daily/2026-12-12-model-openai-gpt-6-3-astra)**（站內）：Terminal-Bench 4.1 為 67.3%，每任務成本 $4.40；分數全為 OpenAI 自報。
- **[Code Arena WebDev 榜](/posts/daily/2026-12-12-benchmark-code-arena-webdev-gpt-6-3-astra)**（站內）：GPT-6.3 Astra 以 1,829 分登頂，領先 Claude Opus 5.5 12 分，榜上標示為 AutoEval，先當初步結果。
- **[ZAYA1.5-8B-Diffusion](/posts/daily/2026-12-12-model-zyphra-zaya1-5-8b-diffusion)**（站內）：Apache 2.0 的 8.8B 擴散式 LLM，單請求解碼最高快 2.1 倍；分數為 Zyphra 自測。
- **[Gemini Transcribe 1 與 Live 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)**（Google）：Live 1 供即時語音 agent 使用，Transcribe 1 支援最長 8 小時、8 位講者批次轉寫；官方稱 Artificial Analysis 上非串流 WER 為 2.2%（前代 2.6%）。
  - **為什麼重要**：做電話或會議 agent 的團隊，可以用自己的錄音（含台灣口音與中英夾雜）實測，再決定要不要換。

### 技術進展與工具

- **今日 Arxiv 方向**：三篇論文共同問「你量到的數字是不是真的」：攔截閘門故障時防禦成效會大幅漂移、最強模型在 29 個研究任務中只有 3.4% 達到前沿門檻、替失敗軌跡插一句話就可能修復；三篇皆為作者自測的預印本，詳見 [Arxiv Digest](/posts/daily/2026-12-12-ai-agent-arxiv-digest)。
- **[Agno v3.3.3](/posts/daily/2026-12-12-framework-agno-v3.3.3)**（站內）：MCP 要向使用者要資料時，Agent 可暫停等人回答，是「人在迴路」的原生支援。
- **[CrewAI 1.15.52](/posts/daily/2026-12-12-framework-crewai-1.15.52)**（站內）：對話式 Agent 與 agent projects 不再標示為實驗功能。
- **[Pydantic AI v2.81.0](/posts/daily/2026-12-12-framework-pydantic-ai-v2.81.0)**（站內）：新增進行中工作的登記與會封鎖私有位址的瀏覽器代理；Compatibility Notes 列了數十項，升級前要看。
- **GitHub 趨勢**：context-mode、Cloudflare 的資安稽核 skill、Weave Router 都在處理成本與風險，詳見 [GitHub Digest](/posts/daily/2026-12-12-ai-agent-github-digest)。

### 法規與治理

- **[印度央行 RAAI 指引](https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13782&Mode=0)**（RBI）：自願遵循、原則性文件，RBI 表示必要時可再發佈具體規範。
- **[澳洲 ACSC 更新版 agentic AI 指引](https://cyber.gov.au/news/updated-joint-guidance-on-careful-adoption-of-agentic-ai-services)**（ASD／ACSC）：5 月首版與美、加、紐、英機構共同撰寫，這次新增 harness 說明與沙箱逃逸案例。
  - **為什麼重要**：兩份指引都把 harness 與權限當成治理對象，可直接拿來當供應商問卷的題目。

### 區域動態

- **台灣：智慧國家行動方案**：三大支柱含主權 AI 基礎建設，目標十年 1,000 億美元投資、至少 2GW 先進算力。（[Focus Taiwan](https://focustaiwan.tw/business/202612110015)）
- **台灣與香港：Meta Muse 開放**：12/10 起開放，上架後衝上兩地 App Store 免費榜首，BBC 提醒免費服務背後的個資風險。（[BBC 中文](https://bbc.com/zhongwen/articles/cq702yd3896yo/trad.amp)）
- **南韓：NAVER 個人 agent「Bird」**：據業界說法最快下週、年內推出，串接自家購物、地圖、支付，並規劃用雲端瀏覽器處理外部網站。（[Chosun Biz](https://biz.chosun.com/jp/jp-it/2026/12/11/CFXZ7SAQNRCXPFQ7UV7QDKYVZU)）
- **印尼：AI 倫理總統規章草案**：副部長表示草案已備妥，主張人類保有控制權，尚未公布生效日。（[Komdigi](https://komdigi.go.id/berita/siaran-pers/detail/wamen-nezar-patria-masa-depan-ai-bergantung-pada-kendali-manusia)）
- **杜拜：DFSA 部署監理 agent**：在 GITEX 展示規則手冊查詢、適任審查與監理風險評估三類 agent，來源為 DFSA 新聞稿。（[Zawya](https://zawya.com/en/press-release/government-news/dfsa-advances-ai-enabled-regulation-with-deployment-of-agentic-ai-across-regulatory-functions-2909316)）
- **拉丁美洲：DFC 科技投資工具**：美國 DFC 核准由 Valor Capital 管理、最高 4 億美元（初期 2 億）的拉美科技投資工具，標的含 AI。（[DFC](https://www.dfc.gov/media/press-releases/dfc-approves-37-billion-new-investments-strengthen-us-economic-security-and)）
- 非洲、日本今日查無合格的 AI 直接相關事件；歐洲有 Bloomberg 12/4 報導歐盟準備對 OpenAI 與 Anthropic 展開 AI Act 程序（經[二手整理](https://www.actuia.com/en/news/eu-prepares-ai-act-proceedings-against-openai-and-anthropic-bloomberg-reports/)讀到，執委會只確認發過資訊請求），未見官方公告，列入明日關注而不當成事實。

### 商業案例與融資

- **[DeepSeek 上市估值報導](https://www.scmp.com/tech/article/3377612/chinese-ai-champion-deepseek-said-target-us250-billion-valuation-shanghai-ipo)**（SCMP）：據 Reuters 引述知情人士，目標約 $2,500 億美元估值、最晚 2027/2/6 前遞件；時程與估值未定案，公司未回應。
- **[LiteLLM Series A $24.7M](/posts/daily/2026-12-12-funding-litellm)**（站內）：Kleiner Perkins 領投，公司稱 ARR 逾 $2,500 萬、一年成長 6 倍。
- **[Tacit Labs Series A $48M](/posts/daily/2026-12-12-funding-tacit-labs)**（站內）：Sequoia 與 a16z 共同領投，做生醫 agent 的評測與訓練環境。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| GPT-6.3 Astra 定價 | 輸入 $8／輸出 $40 每百萬 token，上下文 1,050,000 | [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/) |
| Code Arena WebDev 第一名 | GPT-6.3 Astra 1,829 分（領先 12 分） | [站內基準追蹤](/posts/daily/2026-12-12-benchmark-code-arena-webdev-gpt-6-3-astra) |
| 閘門故障時攻擊成功率差 | 50 至 62.5 個百分點 | [arXiv 2612.16477](https://arxiv.org/abs/2612.16477) |
| 台灣智慧國家方案目標 | 十年 1,000 億美元、至少 2GW | [Focus Taiwan](https://focustaiwan.tw/business/202612110015) |
| LiteLLM 融資 | $24.7M（ARR 逾 $2,500 萬，公司自述） | [站內融資速報](/posts/daily/2026-12-12-funding-litellm) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-12](/posts/daily/2026-12-12-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-12](/posts/daily/2026-12-12-ai-agent-github-digest)
- [Benchmark 異動｜Code Arena WebDev](/posts/daily/2026-12-12-benchmark-code-arena-webdev-gpt-6-3-astra)
- [框架更新｜Agno v3.3.3](/posts/daily/2026-12-12-framework-agno-v3.3.3)
- [框架更新｜CrewAI 1.15.52](/posts/daily/2026-12-12-framework-crewai-1.15.52)
- [框架更新｜Pydantic AI v2.81.0](/posts/daily/2026-12-12-framework-pydantic-ai-v2.81.0)
- [融資速報｜LiteLLM](/posts/daily/2026-12-12-funding-litellm)
- [融資速報｜Tacit Labs](/posts/daily/2026-12-12-funding-tacit-labs)
- [模型卡｜GPT-6.3 Astra](/posts/daily/2026-12-12-model-openai-gpt-6-3-astra)
- [模型卡｜ZAYA1.5-8B-Diffusion](/posts/daily/2026-12-12-model-zyphra-zaya1-5-8b-diffusion)
- [AI Engineer 面試日練 — 2026-12-12](/posts/daily/2026-12-12-ai-interview-daily)
- [Product Builder 面試日練 — 2026-12-12](/posts/daily/2026-12-12-product-builder-interview-daily)

## 明日關注

- GPT-6.3 Astra 的獨立評測與 persistent mode 的實際帳單：自報的每任務成本能否被第三方重現。
- 歐盟是否真的對 OpenAI 與 Anthropic 展開 AI Act 正式程序（Bloomberg 稱最早 12 月、可能延到 1 月）；目前只有二手報導。
- NAVER Bird 上線後，與 Meta Muse、Claude Duet 在東亞的通路與同意機制差異。

## 今日收穫

之前我以為 agent 的安全問題主要在「它會不會做壞事」，今天才看清楚更實際的缺口是「叫停機制自己壞掉時會怎樣」：同一個防禦在不同 harness 的結果可以差一半以上。對台灣團隊，驗收清單上多一條比多一個功能更值錢——閘門失效時，系統預設是放行還是拒絕。

## 參考資料

- [Introducing GPT-6.3 Astra — OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)
- [Claude Duet is out of research preview — Anthropic](https://claude.com/changelog/claude-duet-out-of-research-preview)
- [December 2026 AI R&D Risk Update — Anthropic](https://www.anthropic.com/dec-2026-aird-risk-update)
- [RBI RAAI Guidance](https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13782&Mode=0)
- [Updated joint guidance on careful adoption of agentic AI services — ACSC](https://cyber.gov.au/news/updated-joint-guidance-on-careful-adoption-of-agentic-ai-services)
- [Taiwan Smart Nation Action Plan — Focus Taiwan](https://focustaiwan.tw/business/202612110015)
- [Muse 登陸台灣香港 — BBC 中文](https://bbc.com/zhongwen/articles/cq702yd3896yo/trad.amp)
- [Huawei Cloud INSPIRE APAC 2026 — Malay Mail](https://www.malaymail.com/news/money/mediaoutreach/2026/12/10/huawei-cloud-deepens-ecosystem-collaboration-in-asia-pacific-to-build-an-open-agentic-cloud/507502)
- [Gemini Transcribe 1 — Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)
- [DeepSeek 上市估值 — SCMP](https://www.scmp.com/tech/article/3377612/chinese-ai-champion-deepseek-said-target-us250-billion-valuation-shanghai-ipo)
- [NAVER 個人 agent — Chosun Biz](https://biz.chosun.com/jp/jp-it/2026/12/11/CFXZ7SAQNRCXPFQ7UV7QDKYVZU)
- [Komdigi：AI 倫理總統規章草案](https://komdigi.go.id/berita/siaran-pers/detail/wamen-nezar-patria-masa-depan-ai-bergantung-pada-kendali-manusia)
- [DFSA agentic AI — Zawya](https://zawya.com/en/press-release/government-news/dfsa-advances-ai-enabled-regulation-with-deployment-of-agentic-ai-across-regulatory-functions-2909316)
- [DFC 核准新投資](https://www.dfc.gov/media/press-releases/dfc-approves-37-billion-new-investments-strengthen-us-economic-security-and)
- [EU AI Act 程序報導 — ActuIA](https://www.actuia.com/en/news/eu-prepares-ai-act-proceedings-against-openai-and-anthropic-bloomberg-reports/)
- [arXiv：When the Gate Fails（2612.16477）](https://arxiv.org/abs/2612.16477)
- [AI Agent Arxiv Digest：agent 自主時間、監督成本與閘門失效](/posts/daily/2026-12-12-ai-agent-arxiv-digest)
