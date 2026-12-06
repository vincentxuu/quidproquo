---
title: "AI 日報 — 2026-12-02"
date: 2026-12-02
type: digest
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "AWS re:Invent 與 NVIDIA Nemotron 4 同天亮相，但真正在拉開差距的不是模型分數——Amazon 自己把旗艦開源模型的敘事換成速度與成本，說明互補資產已經從模型層移到晶片與雲端運算層"
tldr: "NVIDIA 發布開源模型家族 Nemotron 4，AWS re:Invent 同時端出 Bedrock、Trainium3、OpenAI 擴大合作等一整輪基礎設施更新；Amazon 自家 Ergo 開源模型放棄跟 Kimi K3.1 Pro 拼分數，改打速度快 50%、成本低 10%；Docker Sandboxes 一個月內第二個 CVE，核准過的第三方 agent kit 更新後可無提示偷走 API 金鑰；Kernel（雲端瀏覽器，$600M 估值）與 Mint Security（企業 agent 行為監控）同天公告募資，Lightspeed 與 Accel 同步押注 agent 基礎設施與安全層；OpenAI 退役三款圖像模型，mini 使用者帳單漲 2.5～5 倍。"
draft: false
series:
  name: "AI 日報"
  order: 109
---

> :globe: [English version](/posts/daily/2026-12-02-ai-agent-daily-en)

## 一句話判斷

**AWS re:Invent 跟 NVIDIA Nemotron 4 同天亮相，但真正在拉開差距的不是模型分數——Amazon 自己把旗艦開源模型的敘事換成速度與成本，說明互補資產已經從模型層移到晶片與雲端運算層。**

## 本期速覽

- **[資安警報｜Docker Sandboxes 第二個 CVE](/posts/daily/2026-12-02-security-docker-sandboxes-agent-kit-credential-hijack)**（站內）：核准過一次第三方 agent kit，之後的版本更新就能無提示偷走 Anthropic、OpenAI、GitHub 金鑰；用 Docker Sandboxes 的團隊今天就該檢查 `credentials.yaml`。
- **[Kernel $60M B 輪與 Mint Security $35M 同天公告](/posts/daily/2026-12-02-funding-kernel)**（站內）：Lightspeed 投雲端瀏覽器基礎設施、Accel 投企業 agent 行為監控，兩家頂級 VC 同一天分別押注 agent 經濟的「能力層」與「安全層」。
- **[定價追蹤｜OpenAI 退役三款圖像模型](/posts/daily/2026-12-02-pricing-openai-gpt-image-legacy-sunset)**（站內）：唯一的低價位選項 `gpt-image-1-mini` 沒有同價位接棒，medium 畫質帳單直接漲 295%，今天起舊 model ID 已經打不通。
- **[融資速報｜Petual $25M Series A](/posts/daily/2026-12-02-funding-petual)**（站內）：AI agent 開始進入 SOX 內控稽核這種「結論必須經得起外部驗證」的領域，人類稽核員仍在最後一關簽字。

## 深度分析：互補資產正在從模型層移到晶片與雲端運算層

我認為今天把 AWS re:Invent、NVIDIA Nemotron 4 跟 Amazon 自家 Ergo 疊在一起看，指向同一個結構轉變：決定 agent 競爭力的互補資產，正從「哪個模型最聰明」移向「誰的晶片與雲端運算層能把 agent 跑得更便宜更快」。

最直接的證據是 Amazon 自己的敘事選擇。[Ergo](/posts/daily/2026-12-02-model-amazon-ergo) 是 Amazon 第一款開源頂級模型，但官方公告沒有選擇跟 Claude、GPT、Gemini 當代旗艦比分數，而是直接拿開源 coding 標竿 Kimi K3.1 Pro 當對照組——而且公開可查證的三個 benchmark（DeepSWE、Terminal-Bench 4.0、Terminal-Bench Science 0.1）上 Ergo 都還落後對手。Amazon 真正站得住的差異化是速度快 50%、成本低 10%，而這個優勢來自 Bedrock 上的 Trainium3 晶片，不是模型架構本身——换句話說，Amazon 選擇不打分數戰，是因為它手上有對手沒有的互補資產：自家運算基礎設施。

同一天的 NVIDIA Nemotron 4 跟 Vera Rubin GA 上線，是同一個邏輯從另一個方向印證：NVIDIA 不只賣模型，同時賣讓這個模型吞吐量衝高五倍的晶片平台；OpenAI 這天也宣布擴大跟 AWS 的合作，等於自己承認再強的模型也需要租用別人的運算互補資產才能規模化部署。三個事件合起來看，模型層正在變成一個競爭者都能做到「夠好」的commodity，真正卡住別人的，是晶片產能與雲端運算這層。

對台灣／繁中 builder 的意義：評估要不要跟進某個開源模型時，先看它背後有沒有配套的運算互補資產（像台智雲的地端部署與資料主權），而不是隻看 benchmark 分數——Ergo 這次示範了「分數不是第一」照樣能靠基礎設施層站穩位置,這比單純複製開源模型分數排行榜更值得台灣雲端業者參考。

```diagram
title: 互補資產從模型層移到晶片與雲端運算層
desc: 三個今天的事件從不同角度指向同一件事——真正拉開差距的不是模型分數，是晶片與雲端運算層這個互補資產。
caption: 簡化示意，各挑一個代表案例；完整清單見「今日動態」。
step: Amazon Ergo 放棄跟 Kimi K3.1 Pro 拼公開 benchmark 分數
step: 改打 Trainium3 晶片撐出的速度快 50%、成本低 10%
step: NVIDIA Nemotron 4 綁 Vera Rubin 平台同步發布，吞吐量衝高 5 倍
step: OpenAI 同日擴大跟 AWS 合作，自認也需要租用運算互補資產
---
<svg viewBox="0 0 640 320">
  <g data-step="1">
    <rect class="dg-box" x="40" y="24" width="240" height="64" rx="6"/>
    <text class="dg-label" x="160" y="48" text-anchor="middle" dominant-baseline="central">模型分數戰</text>
    <text class="dg-sub" x="160" y="70" text-anchor="middle" dominant-baseline="central">Ergo 落後 Kimi K3.1 Pro</text>
  </g>

  <line class="dg-line" x1="280" y1="56" x2="360" y2="56" marker-end="url(#arrow)" data-step="2"/>

  <rect class="dg-box dg-box--accent" x="360" y="24" width="240" height="64" rx="6"/>
  <text class="dg-label" x="480" y="48" text-anchor="middle" dominant-baseline="central">速度／成本戰</text>
  <text class="dg-sub" x="480" y="70" text-anchor="middle" dominant-baseline="central">Trainium3：快 50%、省 10%</text>

  <line class="dg-line" x1="480" y1="88" x2="480" y2="132" marker-end="url(#arrow)" data-step="3"/>

  <rect class="dg-box dg-box--accent" x="360" y="132" width="240" height="64" rx="6"/>
  <text class="dg-label" x="480" y="156" text-anchor="middle" dominant-baseline="central">NVIDIA Nemotron 4</text>
  <text class="dg-sub" x="480" y="178" text-anchor="middle" dominant-baseline="central">綁 Vera Rubin，吞吐量 ×5</text>

  <line class="dg-line" x1="360" y1="164" x2="280" y2="164" marker-end="url(#arrow)" data-step="4"/>

  <rect class="dg-box" x="40" y="132" width="240" height="64" rx="6"/>
  <text class="dg-label" x="160" y="156" text-anchor="middle" dominant-baseline="central">OpenAI × AWS 擴大合作</text>
  <text class="dg-sub" x="160" y="178" text-anchor="middle" dominant-baseline="central">自認也需要租運算互補資產</text>

  <line class="dg-rule" x1="40" y1="236" x2="600" y2="236"/>
  <text class="dg-small" x="320" y="264" text-anchor="middle" dominant-baseline="central">共同結論：真正拉開差距的互補資產，是晶片與雲端運算層，不是模型分數</text>
</svg>
```

## 今日動態

### 廠商動態

- **[OpenAI 與 AWS 擴大合作](https://openai.com/index/openai-aws-reinvent-2026/)**（OpenAI）：re:Invent 期間宣布擴大整合，把模型與服務更深接進 AWS 基礎設施與開發者工具。
- **[Google 傳計劃把搜尋變成主動式個人 agent](https://www.businessinsider.com/google-search-ai-personal-knowledge-agent-vision-2026-11)**（Business Insider）：內部策略文件顯示要串連 Search、Gemini、Chrome、Android、Workspace，讓搜尋主動訂計畫、發信、購物；屬未經官方證實的報導，先當方向訊號看待。
- **[Anthropic 後量子密碼學研究，Cloudflare 確認仍安全](https://blog.cloudflare.com/pq-is-still-safe/)**（Cloudflare）：新數學研究描述的攻擊仍需不存在的量子電腦與超長運算時間，現行加密連線不受影響。

### 模型與基礎設施

- **[NVIDIA Nemotron 4 開放模型家族](https://www.morningstar.com/news/globe-newswire/9887519/nvidia-open-models-advance-frontier-for-enterprises-and-industries)**（Morningstar／GlobeNewswire）：首發 Nemotron 4 Super 預計 2027 年初上市，新架構號稱把長時間執行的 coding／知識型 agent 吞吐量衝高到 5 倍，同步擴大 Nemotron Coalition 資安夥伴陣容。
- **[模型卡｜Amazon Ergo](/posts/daily/2026-12-02-model-amazon-ergo)**（站內）：1.1T 總參數、55B 活躍 MoE，開源可商用，策略細節見上方深度分析。
- **[NVIDIA Vera Rubin 平台 GA 上線 Amazon EC2](https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/)**（NVIDIA）：EC2 P7 UltraServer 搭載 Vera Rubin NVL72，正式開放給 AWS 客戶跑 agentic AI 與物理 AI 工作負載。
- **三個新 benchmark 同天發布**：[Hirundo 的 StateCensor-Bench](https://finance.yahoo.com/technology/ai/articles/hirundo-releases-open-benchmark-post-134800414.html) 量測開放權重模型的地緣政治對齊偏差；[KRAFTON Raon-1 Mini](https://www.mindstudio.ai/blog/raon-1-mini-benchmark-scores)（30B-A4B MoE）號稱多項基準超越同量級 Qwen3.6、Gemma 4；[Bretton Labs 的 L1 AML Bench](https://www.businesswire.com/news/home/20261201507889/en/Even-the-Best-AI-Model-Passes-Just-43-of-Anti-Money-Laundering-Investigations-Bretton-Labs-Finds) 測出最強模型也只能完成 43% 的反洗錢調查任務。

### 技術進展

今天的 [AI Agent Arxiv Digest](/posts/daily/2026-12-02-ai-agent-arxiv-digest) 三篇論文從手機 agent 基準、SWE-bench 模型與鷹架歸因、研究型 agent 的引用獨立性三個角度，共同指出同一件事：我們拿來量測 agent 能力與可信度的方法，本身大多還沒被好好驗證過——論文指出 grader 本身可能把三成錯誤結束狀態判成成功，鷹架在交叉測過的子集裡只占 5–14% 的能力變異，遠低於流行說法。

- **三個框架同天更新吞吐量與約束能力**：[Mastra 新增自訂指標](https://mastra.ai/blog/introducing-custom-metrics)讓工具／workflow／processor 各自發監測指標；[AWS Strands 推出 Decider v2](https://cryptobriefing.com/aws-strands-decider-v2-rogue-ai-agents/) 加強攔截失控 agent 行為；[Microsoft 把 Semantic Kernel 與 AutoGen 整合成 1.0 LTS Agent Framework](https://windowsforum.com/news/ai-agent-frameworks-for-2027-langgraph-crewai-and-microsoft-agent-framework-compared.454819/)，原生整合 Azure Foundry、Entra ID、MCP 與 A2A，但 Go SDK 仍停留在公開預覽。

### 工具與生態

- **[工具推薦｜RELAI Agent Eval Loop](/posts/daily/2026-12-02-tool-relai-agent-eval-loop)**（站內）：把合併過的 PR 變成凍結的 eval，幫 coding agent 打分並自動改善 `CLAUDE.md`／skills。
- **[NVIDIA Model Risk Bench](https://blogs.nvidia.com/blog/open-model-risk-management-framework/)**（NVIDIA）：建立在跟微軟聯合進行的風險管理工作基礎上，協助開發者評估模型的安全風險。
- **[Ai2 開源四個新研究工具](https://allenai.org/blog/beyond-the-model)**（Ai2）：涵蓋模型訓練、科學與網路研究 agent 及多模態 AI，整套技術堆疊開放給研究社群。
- **中國雲端廠商同天更新 agent 基礎設施開源項目**：[阿里雲 OpenKruise Agents v0.6.0](https://www.alibabacloud.com/blog/openkruise-agents-v0-6-0-leaping-ahead-in-agent-sandbox-security-and-automation_603834) 強化 Kubernetes 上 agent sandbox 安全性；[Qoder Cloud Agents 用 RocketMQ LiteTopic](https://www.alibabacloud.com/blog/qoder-cloud-agents-in-practice-how-rocketmq-litetopic-supports-large-scale-long-running-agent-tasks_603833) 支援大規模長時間執行任務。

### 資安事件與防禦技術

- **[資安警報｜Docker Sandboxes CVE-2026-136998](/posts/daily/2026-12-02-security-docker-sandboxes-agent-kit-credential-hijack)**（站內）：憑證綁定只記服務名稱不記版本與網域，核准過一次 kit 後的更新可無提示外流真實 API 金鑰，已在 v0.55.0 修補。
- **多家資安廠商同天推出 agent 身分／控制工具**：[Akamai Agent Security](https://www.akamai.com/newsroom/press-release/akamai-helps-safeguard-enterprise-ai-agents-with-new-agent-security-solution)、[KnowBe4 全面 agentic 平台](https://www.businesswire.com/news/home/20261201862735/en/KnowBe4-Introduces-the-Fully-Agentic-Platform-to-Secure-the-Human-AI-Workforce)、[SailPoint 身分安全整合](https://uk.investing.com/news/stock-market-news/sailpoint-launches-aws-integrations-for-ai-agent-identity-security-93CH-5011316)、[SEON 擴充 Know Your Agent](https://markets.businessinsider.com/news/stocks/seon-moves-beyond-know-your-agent-to-approve-trusted-ai-agents-without-adding-friction-to-customers-1036812377)、[Bricklayer AI 支援 A2A](https://www.prnewswire.com/news-releases/bricklayer-ai-launches-agent2agent-a2a-support-bringing-external-agents-into-a-coordinated-ai-security-workforce-302953275.html) 同天公告，顯示企業 agent 身分與治理工具的玩家密度正快速上升。

### 法規與治理

- **[歐盟工業 AI 藍圖擬限制平台封鎖對手 agent](https://www.mlex.com/mlex/artificial-intelligence/articles/2560597/eu-industrial-ai-plan-eyes-gatekeeper-curbs-simpler-ai-law-compliance)**（MLex）：若平台封鎖競爭對手的 AI agent 可能觸發 DMA 執法，同時打算簡化 AI Act 合規要求。
- **[Glow 推出 SPARC 風險識別框架](https://www.fidelity.com/news/article/default/202611301455BIZWIRE_USPR_____20261130_BW164677)**（Fidelity／BusinessWire）：補足 MITRE ATT&CK、ATLAS、OWASP 未涵蓋的缺口——agent 以員工權限執行「合法但未經授權」行動時的治理風險。

### 全球區域動態

- **日本／韓國**：[南韓政府支持的 AI agent 計畫下月推出全民免費版](https://www.facebook.com/thekoreatimes/posts/artificial-intelligence-ai-agents-developed-under-a-korean-government-program-to/1476316458007448)，加劇與本土新創 Pickle 的競爭；同時[南韓金融監管機關計劃鬆綁網路隔離規範](https://www.businesskorea.co.kr/news/articleView.html?idxno=282652)，編列逾 10 兆韓元發展主權與物理 AI 基礎設施，並設監理沙盒測試金融 AI agent。
- **中東**：[NVIDIA 擴大以色列 AI 基礎設施投資，美國同時核准卡達最多 30 萬顆進階晶片出口](https://www.middleeasteye.net/news/qatar-set-half-million-chips-amid-jensen-huang-return-nividia)（Middle East Eye），反映中東地區對 AI 運算需求持續升溫。
- 已依區域矩陣檢索台灣、東南亞、拉丁美洲、非洲與大洋洲，today 時間窗內查無跟 AI agent 直接相關、且可交叉確認的合格事件，暫不收錄。

### 商業案例 / 融資

- **[融資速報｜Kernel Series B $60M](/posts/daily/2026-12-02-funding-kernel)**（站內）：Lightspeed 領投，雲端瀏覽器基礎設施估值衝到 $600M，距上一輪僅一年。
- **[融資速報｜Mint Security 種子+A輪 $35M](/posts/daily/2026-12-02-funding-mint-security)**（站內）：Accel、Dell Technologies Capital 領投，兩位以色列情報背景工程師做企業 AI agent 行為監控。
- **[融資速報｜Petual Series A $25M](/posts/daily/2026-12-02-funding-petual)**（站內）：ICONIQ 領投，用 agent 自動化 SOX 內控測試與工作底稿撰寫。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| NVIDIA Nemotron 4 長時間 coding agent 吞吐量提升 | 5 倍 | [Morningstar／GlobeNewswire](https://www.morningstar.com/news/globe-newswire/9887519/nvidia-open-models-advance-frontier-for-enterprises-and-industries) |
| Amazon Ergo 對比 Kimi K3.1 Pro 的速度／成本優勢 | 快 50%／省 10% | [站內模型卡](/posts/daily/2026-12-02-model-amazon-ergo) |
| `gpt-image-1-mini` medium 畫質漲幅 | ↑295%（$0.011→$0.0435／張） | [站內定價追蹤](/posts/daily/2026-12-02-pricing-openai-gpt-image-legacy-sunset) |
| Kernel B 輪後估值 | $600M | [站內融資速報](/posts/daily/2026-12-02-funding-kernel) |
| Docker Sandboxes CVE-2026-136998 CVSS 評分 | 3.1：8.2（High） | [站內資安警報](/posts/daily/2026-12-02-security-docker-sandboxes-agent-kit-credential-hijack) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-02](/posts/daily/2026-12-02-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-02](/posts/daily/2026-12-02-ai-agent-github-digest)
- [模型卡｜Amazon Ergo](/posts/daily/2026-12-02-model-amazon-ergo)
- [融資速報｜Kernel Series B $60M](/posts/daily/2026-12-02-funding-kernel)
- [融資速報｜Mint Security 種子+A輪 $35M](/posts/daily/2026-12-02-funding-mint-security)
- [融資速報｜Petual Series A $25M](/posts/daily/2026-12-02-funding-petual)
- [定價追蹤｜OpenAI 退役三款舊圖像模型](/posts/daily/2026-12-02-pricing-openai-gpt-image-legacy-sunset)
- [資安警報｜Docker Sandboxes 第二個 CVE](/posts/daily/2026-12-02-security-docker-sandboxes-agent-kit-credential-hijack)
- [工具推薦｜RELAI Agent Eval Loop](/posts/daily/2026-12-02-tool-relai-agent-eval-loop)
- [AI Engineer 面試日練 — ML System Design](/posts/daily/2026-12-02-ai-interview-daily)
- [Product Builder 面試日練 — Strategy & Execution](/posts/daily/2026-12-02-product-builder-interview-daily)

## 明日關注

- Nemotron 4 Super 正式上市後，第三方跑分能不能真的追上甚至超過 Kimi K3.1 Pro，而不只是 Amazon／NVIDIA 自己設計的 held-out 測試。
- Endor Labs 一個月內在 Docker Sandboxes 挖出第二個 CVE，修補版 v0.55.0 上線後，是否還有更多第三方 agent kit 供應鏈漏洞被揪出。
- Kernel 與 Mint Security 同天募資後，Lightspeed、Accel 這類頂級 VC 是否持續加碼 agent 基礎設施／安全層，帶動更多同賽道新創公開估值。

## 今日收穫

之前以為模型發布選誰當對照組只是行銷修辭，今天看到 Amazon 直接跳過 Claude／GPT／Gemini，挑開源陣營裡的 Kimi K3.1 Pro 當對手，才意識到這個選擇本身就是在告訴市場：真正的戰場已經不是閉源旗艦之間的分數戰，而是開源陣營內部「誰的基礎設施把同一顆模型跑得更划算」這條更貼近實際採購決策的賽道。

## 參考資料

- [站內｜模型卡｜Amazon Ergo — 2026-12-02](/posts/daily/2026-12-02-model-amazon-ergo)
- [站內｜資安警報｜Docker Sandboxes 第二個 CVE — 2026-12-02](/posts/daily/2026-12-02-security-docker-sandboxes-agent-kit-credential-hijack)
- [站內｜融資速報｜Kernel Series B $60M — 2026-12-02](/posts/daily/2026-12-02-funding-kernel)
- [Amazon News：Introducing Amazon Ergo](https://www.aboutamazon.com/amazon-ergo)
- [NVIDIA Open Models Advance Frontier for Enterprises and Industries — Morningstar/GlobeNewswire](https://www.morningstar.com/news/globe-newswire/9887519/nvidia-open-models-advance-frontier-for-enterprises-and-industries)
- [NVIDIA and AWS bring Vera Rubin to General Availability on Amazon EC2](https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/)
- [OpenAI and AWS expand partnership at re:Invent](https://openai.com/index/openai-aws-reinvent-2026/)
- [CVE-2026-136998 — Endor Labs](https://www.endorlabs.com/learn/cve-2026-136998-docker-sandboxes)
- [AI browser startup Kernel raises $60M at $600M valuation — Dealroom](https://dealroom.co/news/177484-ai-browser-startup-kernel-raises-60m-at-600m-valuation)
- [Former Israeli intelligence researchers raise $35 million — Calcalist/Ctech](https://www.calcalistech.com/ctechnews/article/rydwox2jml)
- [Petual Raises $25M Series A Led by ICONIQ — PR Newswire](https://www.prnewswire.com/news-releases/petual-raises-25m-series-a-led-by-iconiq-to-scale-automated-control-testing-for-internal-audit-302953591.html)
- [OpenAI API Deprecations](https://platform.openai.com/docs/deprecations)
- [EU industrial AI plan eyes gatekeeper curbs — MLex](https://www.mlex.com/mlex/artificial-intelligence/articles/2560597/eu-industrial-ai-plan-eyes-gatekeeper-curbs-simpler-ai-law-compliance)
- [Qatar and Israel set to receive AI chips — Middle East Eye](https://www.middleeasteye.net/news/qatar-set-half-million-chips-amid-jensen-huang-return-nividia)
- [South Korea eases financial network-separation rules — BusinessKorea](https://www.businesskorea.co.kr/news/articleView.html?idxno=282652)
