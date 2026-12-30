---
title: "AI 日報 — 2026-12-29"
date: 2026-12-29
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "Agent 的「能碰什麼」正在被各層重新明文化：平台禁止未授權代理、授權條款點名排除、記憶與沙箱的憑證出事；台灣團隊要先把 agent 的權限收成短效、可撤銷"
tldr: "Google 2027 年 1 月起禁止未授權 AI 代理操作 Ad Manager；Anthropic 關閉被批評過度蒐集裝置資料的 Claude Desktop 模組；螞蟻集團的授權條款點名排除 Anthropic；中國《人工智能法》草案首次審議；Mistral Vibe 沙箱遭入侵的 Stage 1 警報與 Arxiv 的記憶授權論文，都指向同一件事：agent 的權限要明確、短效、可撤銷"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 136
---

> :globe: [English version](/posts/daily/2026-12-29-ai-agent-daily-en)

## 一句話判斷

**今天的新聞指向同一個方向：agent 能碰什麼，正在從「預設放行」變成每一層都要明文授權——平台政策、授權條款、記憶、沙箱憑證都是；台灣團隊該先把自己 agent 的權限收成短效、單一用途、可撤銷。**

## 本期速覽

- **[Google Ad Manager](https://the-decoder.com/google-will-ban-ai-agents-from-accessing-its-ad-platforms-starting-in-january-2027/)**（The Decoder）：2027 年 1 月起，AI 代理與自主瀏覽器未經許可不得操作 Ad Manager 與 DV360；Google Ads 不在其中。用代理點網頁介面做廣告營運的團隊，要改走官方 API。
- **[Mistral Vibe 沙箱遭入侵](/posts/daily/2026-12-29-security-mistral-vibe-sandbox-breach)**（站內資安警報）：11 月 3、4 日建立的沙箱可能外洩 GitHub 程式碼與金鑰，50 天後才通知；曾用過的人先輪換金鑰。
- **[中國《人工智能法》草案](https://www.globaltimes.cn/page/202612/1377019.shtml)**（Global Times）：81 條、採分級分類治理，已提請全國人大常委會首次審議；在中國市場有業務的台灣團隊，要開始追條文而不是只追新聞。
- **[美國晶片出口管制法案](https://www.axios.com/2026/12/27/trump-chip-exports-china-bill)**（Axios）：川普表示不簽但讓它生效；算力與硬體採購的合規風險先抓進預算。

## 深度分析：授權成本從隱含變成明文

我認為今天幾則看似無關的新聞，用交易成本來看是同一件事：agent 把「進門」的成本降到幾乎為零之後，各層守門人開始把這個成本明文化，讓每一次存取都有一個可被追究的授權。

第一層是平台。Google 把 Ad Manager 的「Prohibited Activities」改成：AI 代理與自主瀏覽器未經明確許可，不得讀取或修改帳號、廣告活動與廣告資料，並建議改走 Google Marketing Platform 與 Ad Manager 的官方 API。Google Ads 產品聯絡人事後補充，這不是全面禁止，合規的第三方整合仍受歡迎。意思是：用「代理操作網頁」這條便宜的路被關上，要用 API，並且接受 API 的稽核與額度。

第二層是授權條款。螞蟻集團 inclusionAI 對 RefineICL-2 改採「MIT + NO CLAUDE」，禁止 Anthropic 及其關係企業拿來訓練或評估模型，TechNode 同時報導中國播客平台 WavPub 限制 Claude 爬蟲。這不是技術防護，是用授權條款把特定對象排除在外；開源「可以拿」的預設，現在多了點名條款。

第三層是 agent 自己的權限。Mistral Vibe 的事件顯示，集中放著使用者原始碼與授權的雲端沙箱，一旦平台側憑證被盜，隔離邊界就沒用；同日的 Arxiv Digest 裡，Memory Is Not Permission 的作者主張，記憶經過摘要、合併後會讓「看起來被授權」的動作變多，需要在工具呼叫前另外檢查來源。兩者說的都是：授權不能是隱含的、長效的、可被轉述的。

對台灣的從業者，我的判斷是：如果你的產品靠 agent 去操作別人的網頁介面（廣告、電商後台、報表），這條路的政策風險正在上升，先盤點哪些流程有官方 API 可替代；如果你用雲端 agent 服務，要求它用短效、單 repo 的 token，並把「事件通知時效」列入選型條件。

## 今日動態

### 廠商動態

- **[OpenAI Codex Cloud](https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/)**（9to5Mac）：新增 iPhone／iPad App 即時預覽，在手機上的 ChatGPT 描述 App，雲端環境建置並在對話旁預覽、逐步修改，不需 Mac 與 Xcode。
  - **為什麼重要**：行動 App 原型的門檻從「有 Mac」降到「有手機」，但上架與簽署流程仍要自己處理。
- **[Anthropic Claude Desktop](https://the-decoder.com/anthropic-faces-criticism-over-hidden-data-collection-in-claude-apps/)**（The Decoder）：使用者測試 Windows 版時發現名為「Umber Finch」的裝置檢查模組，跑了 153 項系統查詢、產出 136 個欄位的報告；Anthropic 的 Addy Osmani 表示，那是在部分帳號上用來偵測帳號農場與轉售的測試，不讀對話內容，現已關閉。
  - **為什麼重要**：桌面 agent 能看到的本機資料很多，採購時要把「廠商在端點蒐集什麼」寫進評估，而不是只看模型能力。
- **[Vercel AI Gateway](https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway)**（Vercel）：推出 Auto Routing，由閘道替每個請求挑模型。

### 模型與基礎設施

- **[Sand.ai MAGI-2](/posts/daily/2026-12-29-model-sand-ai-magi-2)**（站內模型卡）：音視訊聯合生成基礎模型權重開源，482B 總參數，商用需另簽授權。
- **[螞蟻 inclusionAI Ling-3.3-flash](https://developer.ant-ling.com/en/blogs/ling-3.3-flash)**（螞蟻官方部落格）：開源多模態模型，約 560B 參數、每 token 啟用 25B、原生 1M context；官方自報 Artificial Analysis 智慧指數由 30 升至 41，這是廠商數字，沒有獨立復現。

### 資安事件

- **[Mistral Vibe 沙箱入侵](/posts/daily/2026-12-29-security-mistral-vibe-sandbox-breach)**（站內資安警報）：見上方速覽與深度分析，細節與防禦清單看警報文章。

### 技術進展

- **Arxiv Digest 摘要**：論文指出，三篇共同的問題是「量到的是不是你以為的東西」：3DGameAgentBench 發現只驗最後一輪，會漏掉早先要求（53 個通過全部最後一輪測試的遊戲裡有 25 個沒過早先要求）；A Good Hunch 指出搜尋 Agent 的答案有一部分在搜尋前就寫進查詢；Memory Is Not Permission 主張記憶內容不該自動變成工具呼叫的授權。三篇都是 arXiv preprint，結果多為作者自測，完整限制看 [今日 Arxiv Digest](/posts/daily/2026-12-29-ai-agent-arxiv-digest)。
- **[Pydantic AI v2.85.0](/posts/daily/2026-12-29-framework-pydantic-ai-v2.85.0)**（站內框架更新）：MCP skills 可延後載入，但 `pydantic_evals` 的布林比對變嚴格，原本綠的測試升級後可能變紅。

### 工具與生態

- **[騰訊 Agent 雲端儲存](https://technode.com/2026/12/28/tencent-begins-testing-cloud-storage-built-for-ai-agents-including-deepseek-and-openclaw/)**（TechNode）：開始內測，讓代理跨應用與裝置共享檔案與脈絡，免費 5GB，支援 DeepSeek Harness、OpenClaw，可透過 MCP 或自訂連接器接入；目前只有單一來源報導。
- **今日 GitHub trending**：多個專案把整段流程包成 agent skill，另有紅隊 agent 把攻擊工具鏈放進 Docker 沙箱，見 [今日 GitHub Digest](/posts/daily/2026-12-29-ai-agent-github-digest)。

### 法規與治理

- **[美國晶片出口管制法案](https://www.axios.com/2026/12/27/trump-chip-exports-china-bill)**（Axios）：Export Controls Modernization Act 國會一致通過，川普表示不簽也不否決，讓法案在未簽署下生效；法案加強國會對商務部許可審查的監督，白宮的顧慮是引發台海衝突。
  - **為什麼重要**：台灣的伺服器與零組件供應鏈會先感受到許可審查變嚴的不確定性，採購與出貨合約要留合規條款。
- **[新加坡起訴 Megaspeed](https://www.businesstimes.com.sg/singapore/megaspeed-charged-conspiring-illegally-transfer-nvidia-chip-servers)**（Business Times）：12 月 28 日以洗錢相關法規起訴，指其串謀轉移 576 台搭載 Nvidia 晶片的伺服器（約 1.62 億美元），下次庭期 2027-02-22。
- **[中國《人工智能法》草案](https://www.globaltimes.cn/page/202612/1377019.shtml)**（Global Times）：六章 81 條，採分級分類治理，設有關鍵 AI 系統專門條款，並明定未履行安全義務的法律責任；目前是首次審議，條文可能再改。
  - **為什麼重要**：在中國有業務的台灣團隊，要把「分級」與「關鍵系統」的認定標準列入合規追蹤清單。
- **[德國消費者中心警告 Meta](https://www.heise.de/news/Verbraucherzentrale-mahnt-Meta-wegen-KI-Agent-Muse-und-fehlendem-Impressum-ab-11572642.html)**（heise）：下薩克森消費者中心就個人 AI 代理 Muse 的使用條款與缺少法定資訊揭露，向 Meta 愛爾蘭歐盟總部發出警告函；Muse 可串接帳號、訊息與通訊錄。

### 區域動態

- **[沙烏地阿拉伯：公部門 AI-First 政策](https://www.middleeastainews.com/p/saudi-arabia-issues-ai-first-policy)**（Middle East AI News）：SDAIA 與數位政府局要求公部門設計服務時優先評估 AI，尚未公布目標、期限或預算。
- **[印度：兩家本土前沿模型](https://www.indiatoday.in/technology/news/who-will-build-indias-first-frontier-ai-model-government-eyes-two-players-3069985-2026-12-28)**（India Today）：政府希望在 IndiaAI Mission 支持下，至少兩家本土業者開發兆級參數模型；已有 9 家新創推出 15 個本土模型。

今日也檢索了東南亞、非洲、拉丁美洲與大洋洲，查無合格的 AI 直接相關事件，因此省略；新加坡的事件已放在法規與治理。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Megaspeed 被指轉移的伺服器 | 576 台、約 1.62 億美元 | [Business Times](https://www.businesstimes.com.sg/singapore/megaspeed-charged-conspiring-illegally-transfer-nvidia-chip-servers) |
| 中國《人工智能法》草案 | 6 章 81 條 | [Global Times](https://www.globaltimes.cn/page/202612/1377019.shtml) |
| Umber Finch 系統查詢／報告欄位 | 153 項／136 個 | [The Decoder](https://the-decoder.com/anthropic-faces-criticism-over-hidden-data-collection-in-claude-apps/) |
| Ling-3.3-flash 參數與啟用量 | 約 560B／25B | [螞蟻官方部落格](https://developer.ant-ling.com/en/blogs/ling-3.3-flash) |
| 印度本土模型 | 9 家新創、15 個模型 | [India Today](https://www.indiatoday.in/technology/news/who-will-build-indias-first-frontier-ai-model-government-eyes-two-players-3069985-2026-12-28) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-29](/posts/daily/2026-12-29-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-29](/posts/daily/2026-12-29-ai-agent-github-digest)
- [框架更新｜Pydantic AI v2.85.0](/posts/daily/2026-12-29-framework-pydantic-ai-v2.85.0)
- [模型卡｜MAGI-2](/posts/daily/2026-12-29-model-sand-ai-magi-2)
- [資安警報｜Mistral Vibe 雲端沙箱 11 月遭入侵](/posts/daily/2026-12-29-security-mistral-vibe-sandbox-breach)

## 明日關注

- Google 對 Ad Manager 政策的後續細則：除了 API，是否會有「經認證的 agent」路徑？
- Mistral 是否發布正式公告，說明入侵方式與受影響人數。
- 美國晶片出口管制法案生效後，商務部的許可審查細則何時公布。

## 今日收穫

之前以為「agent 被擋」主要是技術問題（反爬、驗證碼），今天看到擋人的工具已經換成政策條文與授權條款：Google 改政策、螞蟻改授權、德國消費者團體用警告函。寫完這篇，我對台灣團隊的提醒是：agent 產品的風險清單要多一欄「依賴的第三方介面是否允許自動化存取」，而且那一欄會比技術債更早出問題。

## 參考資料

- [Google will ban AI agents from accessing its ad manager platforms starting in January 2027 — The Decoder](https://the-decoder.com/google-will-ban-ai-agents-from-accessing-its-ad-platforms-starting-in-january-2027/)
- [Anthropic faces criticism over hidden data collection in Claude apps — The Decoder](https://the-decoder.com/anthropic-faces-criticism-over-hidden-data-collection-in-claude-apps/)
- [China's draft AI Law submitted to NPC Standing Committee — Global Times](https://www.globaltimes.cn/page/202612/1377019.shtml)
- [Trump says he'll let chip export bill "move forward" — Axios](https://www.axios.com/2026/12/27/trump-chip-exports-china-bill)
- [Singapore charges Megaspeed — Business Times](https://www.businesstimes.com.sg/singapore/megaspeed-charged-conspiring-illegally-transfer-nvidia-chip-servers)
- [OpenAI adds live iPhone and iPad app previews to Codex Cloud — 9to5Mac](https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/)
- [Ant Group bars Anthropic from using its AI model — TechNode](https://technode.com/2026/12/28/ant-group-bars-anthropic-from-using-its-ai-model-as-chinese-platforms-restrict-claude/)
- [Tencent begins testing cloud storage built for AI agents — TechNode](https://technode.com/2026/12/28/tencent-begins-testing-cloud-storage-built-for-ai-agents-including-deepseek-and-openclaw/)
- [Open-sourcing Ling-3.3-flash — Ant Ling](https://developer.ant-ling.com/en/blogs/ling-3.3-flash)
- [Auto Routing is now available on AI Gateway — Vercel](https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway)
- [Verbraucherzentrale mahnt Meta wegen KI-Agent Muse ab — heise](https://www.heise.de/news/Verbraucherzentrale-mahnt-Meta-wegen-KI-Agent-Muse-und-fehlendem-Impressum-ab-11572642.html)
- [Saudi Arabia issues "AI-First" policy — Middle East AI News](https://www.middleeastainews.com/p/saudi-arabia-issues-ai-first-policy)
- [Who will build India's first frontier AI model? — India Today](https://www.indiatoday.in/technology/news/who-will-build-indias-first-frontier-ai-model-government-eyes-two-players-3069985-2026-12-28)
- [3DGameAgentBench — arXiv](https://arxiv.org/abs/2612.41291)
- [AI Agent Arxiv Digest — 2026-12-29](/posts/daily/2026-12-29-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-29](/posts/daily/2026-12-29-ai-agent-github-digest)
- [資安警報｜Mistral Vibe 雲端沙箱 11 月遭入侵](/posts/daily/2026-12-29-security-mistral-vibe-sandbox-breach)
