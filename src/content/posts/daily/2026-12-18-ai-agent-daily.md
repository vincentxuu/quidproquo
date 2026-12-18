---
title: "AI 日報 — 2026-12-18"
date: 2026-12-18
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "Agent 開始替人下單、呼叫工具、安裝 skill，「這個 agent 是誰、被授權做什麼」變成新的交易成本，錢正流向收這筆成本的身分與資料安全層"
tldr: "Adobe 讓品牌辨識代購 agent；Palo Alto 收購 Clutch、Cyera 募資 $10 億，都押 agent 身分與資料治理；論文與 skill rotsquatting 顯示授權和來源檢查仍有縫；四州檢察長起訴 AI 公司要求暫停高風險模型；Gemini 4 快取寫入 2027-01-12 起加收 25%"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 125
---

> :globe: [English version](/posts/daily/2026-12-18-ai-agent-daily-en)

## 一句話判斷

**Agent 一旦能代人買東西、連工具、裝 skill，「對方怎麼確認你是誰、被授權做什麼」就成了新的交易成本，今天的收購、融資與資安事件，都在替這筆成本定價。**

## 本期速覽

- **[Gemini 4 快取寫入加價](/posts/daily/2026-12-18-pricing-google-gemini-4-cache-write-surcharge)**（Google 官方定價頁）：2027-01-12 起寫入快取收 1.25 倍，單輪長 prompt 多付 25%；有在用 Gemini 4 的團隊先盤點哪些請求其實不會重複，並關掉那些請求的快取寫入。
- **[Skill rotsquatting](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references)**（Bloom Security）：公開 skill 指向 2,692 個沒人註冊的名稱，佔位套件 48 小時被下載超過 20 萬次；自己發布或內部採用 skill 的團隊，先在乾淨機器跑過每條安裝指令並固定版本。
- **[Hydra 1 Flash](https://www.perplexity.ai/hub/blog/hydra-multi-agent-rl-for-research)**（Perplexity）：MIT 授權、321B 的網頁研究模型，要做自架研究 agent 的團隊多了一個可評估的開源選項。

## 深度分析：Agent 的信任成本，正在長出自己的產業

我認為今天幾件互不相干的事，其實都在處理同一個問題：當交易的一方變成 agent，對方得花多少成本確認它的身分與授權。這是典型的交易成本問題，agent 降低了做事的成本，卻把「驗證對方」的成本推高了。

第一個證據在需求端。Adobe 在 [CX Enterprise](https://news.adobe.com/news/2026/12/adobe-unveils-new-tools) 推出 Commerce Business Agent 與 Personal Agent Optimization，讓品牌辨識代購的個人 agent、讀出意圖、決定開放哪些商品與價格。Adobe 稱超過 2 萬個品牌使用 CX Enterprise，商家端已經開始為「對面是 agent」做專門的介面。

第二個證據在資金端。Palo Alto Networks 宣布[收購 Clutch Security](https://www.prnewswire.com/news-releases/palo-alto-networks-to-acquire-clutch-security-to-discover-and-secure-all-ai-agent-identities-across-the-enterprise-302970246.html)，把 agent 與非人類身分的探索與管控併進身分平台；[Cyera 募得 $10 億 H 輪](https://www.cyera.com/press-releases/cyera-raises-1-billion-to-deliver-the-intelligent-platform-needed-to-secure-the-agentic-enterprise)，估值從 $120 億升到 $200 億，賣點是整合資料、身分與行為來管控 agent。兩邊的買方與投資人，都願意為「降低驗證成本」付錢。

第三個證據是這層成本確實還沒降下來。同日的 [Arxiv Digest](/posts/daily/2026-12-18-ai-agent-arxiv-digest) 中，論文指出 MCP 有 28.8% 的工具列表變更，會讓以名稱記住的舊授權放行新參數；Skill rotsquatting 則顯示，連「這個 skill 要我裝的東西是誰的」都沒人檢查。論文是預印本、作者自測，但方向與實際事件一致。

對台灣 builder 的意義很具體：把 agent 賣進企業時，採購與資安審查很快會問三件事，agent 以什麼身分登入、授權範圍怎麼隨工具變更重新確認、skill 與套件來源怎麼固定。我建議現在就把這三項寫進產品的資安說明；這比多接一個模型更能縮短導入審查。

## 今日動態

### 廠商動態

- **[Adobe](https://news.adobe.com/news/2026/12/adobe-unveils-new-tools)**（Adobe Newsroom）：CX Enterprise 新增 Commerce Business Agent，品牌可辨識代購 agent 並控制它看得到的商品與價格。
  - **為什麼重要**：電商介面開始分「給人看」與「給 agent 看」，做 agent 購物的團隊要準備被商家分流。
- **[Zscaler Z-Agent](https://www.zscaler.com/blogs/product-insights/zscaler-s-z-agent-earns-independent-aiuc-1-certification-ai-security)**（Zscaler）：稱取得 AIUC-1 認證、通過 2,000 多項獨立測試且無重大發現；屬廠商自述。

### 模型與基礎設施

- **[Perplexity Hydra 1 Flash](https://www.perplexity.ai/hub/blog/hydra-multi-agent-rl-for-research)**（Perplexity）：以 GLM-5.3-Flash 純 RL 後訓練，在 Vals AI Legal Research Bench v2 上為開源第一（55.77%、每題 $0.09）；成績來自第三方榜單，尚未見獨立複現。
- **[Gemini Live 1 與 Live Duplex 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)**（Google）：支援 70 多種語言，Duplex 版可同時看、聽、說，強化多步工具呼叫，適合語音 agent。
- **[Meta Muse Video 2 與 Image 2](https://research.meta.ai/blog/muse-video2-and-image2)**（Meta）：開放 API 給創作 agent，影片每秒 $0.08、圖片每張 $0.01。

### 定價與 API 生命週期

- **[Gemini 4 快取寫入加價](/posts/daily/2026-12-18-pricing-google-gemini-4-cache-write-surcharge)**（站內）：2027-01-12 起寫入 1.25 倍，讀取維持 0.05 倍。

### 技術進展

- **[Arxiv Digest](/posts/daily/2026-12-18-ai-agent-arxiv-digest)**（站內）：三篇論文指出，Agent 信任的訊號（一句委派、一個工具名稱、一則「已修復」）和實際內容之間有縫；作者主張的結論仍待獨立驗證，完整可信度與限制見 Digest。
- **[Google ADK for Java 2.0.0](/posts/daily/2026-12-18-framework-adk-java-2.0.0)**（站內）：圖狀 Workflow 把步驟順序寫進程式碼，同時收緊程式碼執行等預設限制。

### 資安事件

- **[Skill rotsquatting](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references)**（站內）：搶註 skill 指向的空名稱即可讓 agent 安裝攻擊者的東西；防禦重點是固定版本與限制可安裝來源。
- **[Omnigent CVE-2026-62674](https://github.com/advisories/GHSA-jrrm-9hc7-2v3h)**（GitHub Advisory）：已驗證使用者可覆蓋共用 agent bundle，造成 runner 遠端執行；公告日期未能獨立確認，僅供追蹤。

### 法規與治理

- **[四州檢察長起訴多家 AI 公司](https://riag.ri.gov/press-releases/attorney-general-neronha-bipartisan-coalition-sue-ai-companies-seeking-independent)**（Rhode Island 檢察長辦公室）：在聯邦法院要求獨立安全監督，並在公司證明安全前暫停訓練與發佈新的高風險模型；訴狀尚待審理。
  - **為什麼重要**：被告同時含美中公司，使用多家模型 API 的台灣團隊，要把供應商可用性風險寫進備援計畫。
- **[眾議院民主黨 AI Bill of Rights](https://foushee.house.gov/media/press-releases/speaker-designate-jeffries-house-democratic-commission-on-ai-and-the-innovation-economy-release-ai-bill-of-rights)**（House.gov）：10 點原則，將以決議案表決，尚無具體條文。

### 區域動態

- **南韓**：「AI for All」與 SK Telecom、Kakao、KT 合作，讓約 5,200 萬國民免費使用以國產模型打造的 AI agent。（[Fortune](https://fortune.com/2026/12/16/south-korea-free-ai-agents-homegrown-models/)）
- **巴西**：眾議院加速審議 AI 法案 PL 2338，含風險分級、訓練資料版權付費與更高罰款，仍須參議院再投票。（[Rio Times](https://www.riotimesonline.com/brazil-chamber-fast-tracks-ai-law-pl-2338)）
- **墨西哥**：參議院提出 AI 法案，高風險系統須強制認證，受監管金融業者最多 730 天完成既有系統認證。（[BNamericas](https://www.bnamericas.com/en/news/mexicos-senate-unveils-ai-bill-with-mandatory-certification-for-high-risk-systems)）
- **歐洲**：據 MLex 報導，德國牽頭提案要求 AI 供應商向創作者付費；全文需訂閱，僅依標題與摘要。（[MLex](https://www.mlex.com/mlex/artificial-intelligence/articles/2568522)）
- **澳洲**：Maincode 以 Apache 2.0 釋出 40B 的 Matilda Quokka 1，由兩個 Qwen 27B 模型的層接合而成；Terminal-Bench 2.1 的 71.2% 為自家測試。（[Hugging Face](https://huggingface.co/Maincode/Matilda-Quokka-1-40B)）
- 東南亞、南亞、中東、非洲已檢索，48 小時內未找到來源可靠且與 AI 直接相關的事件，不收錄。

### 商業案例 / 融資

- **[Cyera](https://www.cyera.com/press-releases/cyera-raises-1-billion-to-deliver-the-intelligent-platform-needed-to-secure-the-agentic-enterprise)**（Cyera）：$10 億 H 輪、估值 $200 億，Cyberstarts 領投。
- **[Palo Alto Networks 收購 Clutch Security](https://www.prnewswire.com/news-releases/palo-alto-networks-to-acquire-clutch-security-to-discover-and-secure-all-ai-agent-identities-across-the-enterprise-302970246.html)**（PR Newswire）：新聞稿未見金額，交易尚待完成。
- **[Anthropic 洽談約 $170 億晶片融資](https://www.reuters.com/legal/transactional/goldman-apollo-talks-anthropics-17-billion-chip-financing-bloomberg-news-reports-2026-12-16/)**（Reuters 引述 Bloomberg）：可能成為 Nvidia 融資平台首筆交易；仍在洽談，無官方公告。
- **[Physical Intelligence](https://www.reuters.com/technology/physical-intelligence-launches-new-model-after-raising-15-billion-new-round-2026-12-16/)**（Reuters）：據報導募資逾 $15 億、估值 $206 億，並發表機器人模型 π1；來源為知情人士。
- **[Databricks](/posts/daily/2026-12-18-funding-databricks)**（站內）：$40 億策略融資、估值 $2,360 億。
- **[Ellipsis Health](/posts/daily/2026-12-18-funding-ellipsis-health)**（站內）：醫療語音 agent，$70M Series B。
- **[Vertical](/posts/daily/2026-12-18-funding-vertical)**（站內）：工程 agent，$15M Seed。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Cyera H 輪 / 估值 | $10 億 / $200 億 | [Cyera](https://www.cyera.com/press-releases/cyera-raises-1-billion-to-deliver-the-intelligent-platform-needed-to-secure-the-agentic-enterprise) |
| Databricks 策略融資 / 估值 | $40 億 / $2,360 億 | [站內融資速報](/posts/daily/2026-12-18-funding-databricks) |
| Hydra 1 Flash 法律研究榜 | 55.77%，每題 $0.09 | [Perplexity](https://www.perplexity.ai/hub/blog/hydra-multi-agent-rl-for-research) |
| 可被搶註的 skill 名稱 | 2,692 個，佔位套件 48 小時下載逾 20 萬次 | [站內資安警報](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references) |
| Gemini 4 快取寫入 | 1.25 倍（2027-01-12 起） | [站內定價追蹤](/posts/daily/2026-12-18-pricing-google-gemini-4-cache-write-surcharge) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-18](/posts/daily/2026-12-18-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-18](/posts/daily/2026-12-18-ai-agent-github-digest)
- [框架更新｜Google ADK for Java 2.0.0](/posts/daily/2026-12-18-framework-adk-java-2.0.0)
- [資安警報｜skill rotsquatting](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references)
- [定價追蹤｜Gemini 4 快取寫入加價](/posts/daily/2026-12-18-pricing-google-gemini-4-cache-write-surcharge)
- [融資速報｜Databricks](/posts/daily/2026-12-18-funding-databricks)
- [融資速報｜Ellipsis Health](/posts/daily/2026-12-18-funding-ellipsis-health)
- [融資速報｜Vertical](/posts/daily/2026-12-18-funding-vertical)
- [AI Engineer 面試日練 — 2026-12-18：Coding](/posts/daily/2026-12-18-ai-interview-daily)
- [Product Builder 面試日練 — 2026-12-18：Growth & Experimentation](/posts/daily/2026-12-18-product-builder-interview-daily)

## 明日關注

- 四州訴訟的法院動向：被告是否回應、是否有其他州加入，以及是否有任何暫停令的聲請。
- Palo Alto 與 Clutch 的交易金額與完成時程；其他身分與資安廠商會不會跟進併購 agent 身分新創。
- Hydra 1 Flash 是否有獨立團隊在其他基準上複現，以及社群自架的實測成本。

## 今日收穫

之前以為 agent 的資安主要是防它被攻擊，今天才看清楚另一半：市場也在為「證明這個 agent 是誰」付錢。對台灣團隊來說，能清楚交代 agent 的身分、授權與來源，會先變成導入企業的門檻，再變成賣點。

## 參考資料

- [AI Agent Arxiv Digest：Agent 信任、授權與身分的訊號](/posts/daily/2026-12-18-ai-agent-arxiv-digest)
- [資安警報：skill rotsquatting 與 agent 授權來源](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references)
- [Adobe CX Enterprise 新工具](https://news.adobe.com/news/2026/12/adobe-unveils-new-tools)
- [Palo Alto Networks 收購 Clutch Security — PR Newswire](https://www.prnewswire.com/news-releases/palo-alto-networks-to-acquire-clutch-security-to-discover-and-secure-all-ai-agent-identities-across-the-enterprise-302970246.html)
- [Cyera $10 億 H 輪](https://www.cyera.com/press-releases/cyera-raises-1-billion-to-deliver-the-intelligent-platform-needed-to-secure-the-agentic-enterprise)
- [Perplexity Hydra 1 Flash](https://www.perplexity.ai/hub/blog/hydra-multi-agent-rl-for-research)
- [Gemini Live Duplex 1 — Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)
- [Meta Muse Video 2 與 Image 2](https://research.meta.ai/blog/muse-video2-and-image2)
- [Zscaler Z-Agent AIUC-1 認證](https://www.zscaler.com/blogs/product-insights/zscaler-s-z-agent-earns-independent-aiuc-1-certification-ai-security)
- [Omnigent GHSA-jrrm-9hc7-2v3h](https://github.com/advisories/GHSA-jrrm-9hc7-2v3h)
- [四州檢察長聯合訴訟 — Rhode Island 檢察長辦公室](https://riag.ri.gov/press-releases/attorney-general-neronha-bipartisan-coalition-sue-ai-companies-seeking-independent)
- [House Democrats AI Bill of Rights](https://foushee.house.gov/media/press-releases/speaker-designate-jeffries-house-democratic-commission-on-ai-and-the-innovation-economy-release-ai-bill-of-rights)
- [Anthropic 晶片融資洽談 — Reuters](https://www.reuters.com/legal/transactional/goldman-apollo-talks-anthropics-17-billion-chip-financing-bloomberg-news-reports-2026-12-16/)
- [Physical Intelligence 融資 — Reuters](https://www.reuters.com/technology/physical-intelligence-launches-new-model-after-raising-15-billion-new-round-2026-12-16/)
- [南韓 AI for All — Fortune](https://fortune.com/2026/12/16/south-korea-free-ai-agents-homegrown-models/)
- [巴西 PL 2338 — Rio Times](https://www.riotimesonline.com/brazil-chamber-fast-tracks-ai-law-pl-2338)
- [墨西哥 AI 法案 — BNamericas](https://www.bnamericas.com/en/news/mexicos-senate-unveils-ai-bill-with-mandatory-certification-for-high-risk-systems)
- [歐盟著作權改革提案 — MLex](https://www.mlex.com/mlex/artificial-intelligence/articles/2568522)
- [Maincode Matilda Quokka 1 — Hugging Face](https://huggingface.co/Maincode/Matilda-Quokka-1-40B)
