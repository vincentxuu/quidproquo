---
title: "AI 日報 — 2026-12-10"
date: 2026-12-10
type: digest
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "agent 的瓶頸正在從模型能力轉移到量測與治理：data agent 會把噪聲報成發現、長程 agent 的上下文評測分不清留不住還是讀不出、辦公 agent 敗在不會問人；攻擊端已用 agent 貫穿滲透與出金，台灣剩下的短板是應用層評測與代理治理"
tldr: "三篇 arxiv 論文共同證明 agent 評測的破綻在量測設計（統計多重性、上下文存取特權、協作缺口）；Group-IB 揭露 AI agent 54 小時入侵金融機構觸及 1,560 萬筆記錄，防守方的資安與詐欺分工出現時間差；Perplexity 明年 1/22 下架 Claude 4.5 顯示通路生命週期由通路決定；台灣獲稱全球 AI 機房，硬體之外該補的是評測與治理。"
draft: false
series:
  name: "AI 日報"
  order: 117
---

> :globe: [English version](/posts/daily/2026-12-10-ai-agent-daily-en)

## 一句話判斷

**agent 導入的瓶頸已從模型能力轉移到量測與治理：先把評測做對（統計校正、延遲探針、協作任務），把權限、金鑰與通路生命週期管好，再談換模型；台灣在硬體之外該補的，正是這塊應用層評測與代理治理的短板。**

## 本期速覽

- **[Group-IB：AI agent 入侵金融業](/posts/daily/2026-12-10-security-group-ib-heist-on-autopilot-ai-agent-breach)**（站內資安警報）：AI agent 在一家金融機構潛伏 54 小時、寫 2,192 個 webshell 範本、觸及 1,560 萬筆記錄；統計上 8 月至 12 月初 54 家金融機構被觸及（Group-IB 自家統計，含未驗證級別）。防守的資安與詐欺分工出現時間差。
- **[GPT-5 家族明天停用](/posts/daily/2026-12-10-pricing-perplexity-claude-4-5-sunset)**（站內定價追蹤）：OpenAI 的 gpt-5、gpt-5-mini、gpt-5-nano、gpt-5-pro 將於 12/11 停用（11/16 已完整報導），還在用這幾個 ID 的今天改完；同篇也報 Perplexity 明年 1/22 下架 Claude 4.5，遷移後反而更便宜。
- **[今日 arxiv：評測量到了什麼](/posts/daily/2026-12-10-ai-agent-arxiv-digest)**（站內論文導讀）：預註冊實證證明未輔助的 data agent 會把噪聲報成發現，CATCH 證明上下文評測要分清存取特權，Cooperation Bench 證明最強模型在「跟人合作」上的三連過率只有 38.7%。
- **[台灣獲稱全球 AI 機房](https://cna.com.tw/news/afe/202612100193.aspx)**（中央社）：StartupBlink 報告稱台灣是「全球 AI 的機房」、約 90% AI 伺服器在此組裝；對台灣團隊的下一步問題是：硬體樞紐之外，應用層評測與治理能量在哪裡。

## 深度分析：量測與治理，正在取代能力成為瓶頸

我認為今天的主線是「互補資產」的翻轉：模型能力已經不是 agent 落地的限制因子，限制因子換成了它旁邊的互補資產——量測與治理。缺了這塊，模型再強也變現不了。

證據 A 在今天的論文裡：data agent 在空倉庫（完全沒有真實效應）測試中 18/28 組報出假發現，因為它測了幾百個子群卻不記得次數（多重檢定沒有工具支撐）；長程 agent 的上下文管理在「問題揭曉前就要先決定留什麼」時 PCS 只剩 0–26.3%，而只看最終結果的評測根本分不清是資訊沒留住、讀不出來、還是轉不成行動；辦公 agent 工具呼叫全對，工作照樣失敗在不問人、不等、不通知。三篇都不是在說模型不夠聰明，是在說我們的量尺量錯了東西。

證據 B 在治理面：Group-IB 重建的攻擊鏈裡，AI agent 一趟同時踩過資安管的系統和詐欺管的付款——防守方的分工邊界就是攻擊者的時間差；Mastra 1.89.0 修的「一趟 run 中途換模型」，是執行一致性這種治理細節在多副本部署才爆發；Perplexity 下架 Claude 4.5 則提醒：模型的生命週期還多一層通路時鐘，盤點要三邊都查。

對台灣讀者的判斷：台灣在 AI 供應鏈的硬體位置（約 90% AI 伺服器在此組裝）是已知優勢，但今天的證據指向另一塊短板——應用層的評測設計（統計校正、延遲探針、協作任務）與代理治理（金鑰額度、通路生命週期、跨團隊權限）。這塊不是多買幾台機器能補的，它是組織能力：誰負責量測、誰有權在 agent 出格時切斷它。先補這塊，模型升級才有地方落腳。

## 今日動態

### 廠商動態

- **[Google](https://www.kucoin.com/news/flash/google-expands-gemini-ai-agent-for-businesses-globally)**（KuCoin）：Gemini Agent 12/9 起全球分階段推廣，新增團隊 minis、Workspace 整合與 Anthropic/OpenAI 第三方模型支援，定位從「回答問題」轉向「直接做完工作」。
- **[Anthropic](https://opentools.ai/news/claude-async-tools-managed-agents-permission-policies-pause-guide)**（OpenTools）：async tools 於 12/9 在 Messages API 與 Managed Agents 上線，慢速工具呼叫非阻塞執行，agent 可在等待期間繼續工作（單一主來源，待官方文件複核）。
- **[Snowflake](https://docs.snowflake.com/en/release-notes/2026/other/2026-12-10-openai-gpt-62-sol-astra-ga)**（官方文件）：GPT-6.2 Sol 與 Astra 在 Cortex Inference／Agents 正式 GA。

### 模型與基礎設施

- **[Ideogram 4.6 Dev](/posts/daily/2026-12-10-model-ideogram-ideogram-4-6-dev)**（站內模型卡）：9.3B 開源權重圖片編輯模型，一句話改一處、其餘不動，量化版單張 24GB GPU 可跑；榜首成績是託管版，Dev 權重表現需自測。
- **[Tether TranscribePsy2](https://huggingface.co/blog/qvac/transcribepsy2)**（HF Blog）：第二代開放語音辨識，0.6B 版覆蓋 25 種歐洲語言（官方宣稱勝過 NVIDIA Parakeet），GGUF 可在手機運行。
- **Benchmark 排行榜**：今日無合格異動——CursorBench 4.1 前三與快照相同，AA Coding Agent Index 第一名 Copilot Fusion 為 12-08 已報導事件。

### 技術進展

論文指出，今天的 arxiv 入選研究共同把矛頭指向評測效度：data agent 的假發現可以用帳本校正、CATCH 的延遲綁定探針分得清上下文管理的三個瓶頸、Cooperation Bench 把「問人／等人／通知人」做成量測項——詳見[站內 Arxiv Digest](/posts/daily/2026-12-10-ai-agent-arxiv-digest)。

- **[Mastra 1.89.0](/posts/daily/2026-12-10-framework-mastra-core-v1.89.0)**（站內框架更新）：run-level pinning 修多伺服器中途換模型，另有 Gateway 額度 API 與六項 breaking changes。

### 工具與生態

- **[Omega](/posts/daily/2026-12-10-tool-omega-agent-framework)**（站內工具推薦）：Future AGI 今日開源的常駐型多 agent 框架，目標驅動、跨 crash 續跑；首日上線，數字皆官方宣稱，先沙箱試。
- **[GitHub Digest](/posts/daily/2026-12-10-ai-agent-github-digest)**（站內）：Blender MCP 雙雄單週破千星、GemBridge 遠端操作本機 repo、mekiki 攔截假包安裝。
- **[Game-Anything](https://github.com/HKUDS/Game-Anything)**（GitHub）：HKUDS 的 agent 原生學習遊戲平台，四天 5,615 stars，把知識嵌進遊戲規則。

### 資安事件

- **[Group-IB：Heist on Autopilot](/posts/daily/2026-12-10-security-group-ib-heist-on-autopilot-ai-agent-breach)**（站內資安警報）：AI agent 54 小時入侵、觸及 1,560 萬筆記錄；防禦重點是資安與詐欺共用視野、付款金鑰上限、暴露面盤點。
- **[Anthropic 阻擋加密研究](https://www.theverge.com/ai-artificial-intelligence/1052360/anthropic-claude-cryptography-encryption-research)**（The Verge）：報導稱 Anthropic 阻擋 Claude 用於可能破解加密的資安研究，單一來源待確認。

### 法規與治理

- **[EU AI Act 執法](https://www.jdsupra.com/legalnews/the-ai-act-s-enforcement-architecture-8260471/)**（JD Supra）：Digital Omnibus 新增禁止規定 12/2 起適用，執法架構逐步成形；首批決定多由資料保護機關以既有法律讀入 AI Act。

### 定價與 API 生命週期

- **[Perplexity 下架 Claude 4.5](/posts/daily/2026-12-10-pricing-perplexity-claude-4-5-sunset)**（站內定價追蹤）：2027-01-22 在 Agent/Orchestrator API 下架，遷移到現役 5.5 牌價反而降 20–33%。
- **[OpenAI GPT-5 家族停用](https://developers.openai.com/api/docs/deprecations)**（官方文件）：gpt-5 系列 12/11 停用，明天截止。

### 區域動態

- **[台灣：全球 AI 機房](https://cna.com.tw/news/afe/202612100193.aspx)**（中央社）：StartupBlink 稱台灣為「The Machine Room of Global AI」，約 90% AI 伺服器在此組裝；國發會以 AI 新十大建設推進應用創新樞紐定位。
- **[台積電 11 月營收](https://cnbc.com/2026/12/10/tsmcs-trade-surge-november.html)**（CNBC）：年增 63.5% 至 NT$561.91B，台灣出口年增 44.8%，AI 需求為主要動能。
- **[韓國：AI 資安國家戰略](https://en.yna.co.kr/view/AEN20261210004751315)**（Yonhap）：總統府公布國家資安戰略，將建 AI 自動化威脅偵測／回應系統與國家級資安模型，總統指示對十大戰略技術領域設施做「鐵壁」防禦檢查。
- **[UAE：Meta Muse 上線](https://thenationalnews.com/future/technology/2026/12/10/meta-launches-muse-personal-ai-agent-in-the-uae)**（The National）：Meta 個人 agent 在 UAE 上線，結合 Bayut、Careem、Carrefour、Noon 等區域夥伴，可代辦叫車、訂菜、退費，長任務可在離線時持續並回來請示核准。
  - **為什麼重要**：中東以區域品牌夥伴形式落地個人 agent，提供「全球模型 + 在地服務整合」的參考路徑。

### 商業案例 / 融資

- **[Exa](/posts/daily/2026-12-10-funding-exa)**（站內融資速報）：$500M Series D、估值 $7B，agent 搜尋基礎設施，ARR 破 $1 億。
- **[Hercules](/posts/daily/2026-12-10-funding-hercules)**（站內融資速報）：$41M Series A，把 vibe coding 賣給已存在企業，對手是 Salesforce/SAP。
- **[Rogo](/posts/daily/2026-12-10-funding-rogo)**（站內融資速報）：$400M Series E、$37.5B 估值，華爾街 agent 平台 ARR 破 $1 億。
- **[Black Forest Labs 收購 Mimic](https://www.wired.com/story/black-forest-labs-acquires-mimic-robotics/)**（Wired）：九位數金額收購瑞士機器人新創，成立 BFL Robotics 部門。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Cooperation Bench 最佳模型三連過率 | 38.7%（GPT-6.2 Astra） | arxiv 2612.15271 |
| Data agent 空倉庫假陽性（未輔助 → SignalGuard） | 18/28 → 0/28 | arxiv 2612.15333 |
| CATCH 探針前 commit 路線 PCS | 0–26.3% | arxiv 2612.15367 |
| Group-IB 個案觸及記錄 | 1,560 萬筆（54 小時） | Group-IB |
| Exa Series D 估值 | $7B（七個月前 $2.2B） | TechCrunch |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-10](/posts/daily/2026-12-10-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-10](/posts/daily/2026-12-10-ai-agent-github-digest)
- [模型卡｜Ideogram 4.6 Dev](/posts/daily/2026-12-10-model-ideogram-ideogram-4-6-dev)
- [資安警報｜AI Agent 在金融公司潛伏 54 小時](/posts/daily/2026-12-10-security-group-ib-heist-on-autopilot-ai-agent-breach)
- [框架更新｜Mastra @mastra/core v1.89.0](/posts/daily/2026-12-10-framework-mastra-core-v1.89.0)
- [工具推薦｜Omega](/posts/daily/2026-12-10-tool-omega-agent-framework)
- [定價追蹤｜Perplexity 1/22 下架 Claude 4.5](/posts/daily/2026-12-10-pricing-perplexity-claude-4-5-sunset)
- [融資速報｜Hercules Series A $41M](/posts/daily/2026-12-10-funding-hercules)
- [融資速報｜Exa Series D $500M](/posts/daily/2026-12-10-funding-exa)
- [融資速報｜Rogo Series E $400M](/posts/daily/2026-12-10-funding-rogo)
- [AI Engineer 面試日練 — 2026-12-10](/posts/daily/2026-12-10-ai-interview-daily)
- [Product Builder 面試日練 — 2026-12-10](/posts/daily/2026-12-10-product-builder-interview-daily)

## 明日關注

- **GPT-5 家族停用截止日（12/11）**：還在用 gpt-5／gpt-5-mini／gpt-5-nano 的呼叫今天就切換；同時注意各通路的跟進下架公告。
- **Perplexity 遷移窗口**：2027-01-22 前的 Claude 4.5 遷移量與各聚合通路的類似 sunset 公告。
- **Ideogram 4.6 Dev 社群複現**：開源權重在多步編輯上的獨立實測何時出現，與託管版 Precise Edit 的差距在哪。
- **Mastra 1.89.0 升級回報**：Factory／playground breaking changes 的實際影響面。

## 今日收穫

寫完今天我修正了一個習慣：以前評估 agent 方案先問「用哪個模型、哪個框架」，今天三篇論文加一起攻擊事件教我先問「拿什麼量測、誰有權切斷」。對台灣團隊尤其如此——硬體與供應鏈的優勢人盡皆知，真正的差異化在應用層：評測設計做得對、代理權限管得住，模型換代才接得住。這是今天最想留給自己的提醒。

## 參考資料

- [Group-IB：CyberSuperMan's Intrusion（個案重建）](https://group-ib.com/blog/cybersuperman-ai-agent)
- [Perplexity Docs：Agent API Models（4.5 下架與 5.5 牌價）](https://docs.perplexity.ai/docs/agent-api/models)
- [OpenAI Developers：Deprecations（GPT-5 家族 12/11 停用）](https://developers.openai.com/api/docs/deprecations)
- [arXiv：Multiplicity Amnesia and Paralysis in LLM Data Agents（2612.15333）](https://arxiv.org/abs/2612.15333)
- [arXiv：CATCH（2612.15367）](https://arxiv.org/abs/2612.15367)
- [arXiv：Cooperation Bench（2612.15271）](https://arxiv.org/abs/2612.15271)
- [GitHub Release：Mastra 1.89.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.89.0)
- [Ideogram：Ideogram 4.6 Dev 官方頁](https://ideogram.ai/models/4.6-dev)
- [中央社：StartupBlink 肯定台灣獲譽全球 AI 機房](https://cna.com.tw/news/afe/202612100193.aspx)
- [CNBC：TSMC November sales jump](https://cnbc.com/2026/12/10/tsmcs-trade-surge-november.html)
- [Yonhap：S. Korea AI cybersecurity strategy](https://en.yna.co.kr/view/AEN20261210004751315)
- [The National：Meta launches Muse in the UAE](https://thenationalnews.com/future/technology/2026/12/10/meta-launches-muse-personal-ai-agent-in-the-uae)
- [Exa 官方公告：Series D](https://exa.ai/blog/announcing-series-d)
- [TechCrunch：Hercules $41M Series A](https://techcrunch.com/2026/12/09/founder-who-sold-fig-to-amazon-raises-41m-to-bring-vibe-coding-to-businesses/)
- [Reuters：Rogo $400M Series E](https://piqmarkets.com/story/rogo-raises-400m-at-3-75b-valuation-as-ai-revenue-passes-100m)
- [AI Agent 評測與統計多重檢定：Multiplicity Amnesia 解讀（2612.15333）](https://arxiv.org/abs/2612.15333)
- [長程 Agent 上下文評測與延遲綁定探針：CATCH（2612.15367）](https://arxiv.org/abs/2612.15367)
- [辦公 Agent 協作評測：Cooperation Bench（2612.15271）](https://arxiv.org/abs/2612.15271)
- [AI Agent 資安事件與金融業入侵：Group-IB Heist on Autopilot](https://group-ib.com/blog/cybersuperman-ai-agent)
- [AI Agent 定價與 API 生命週期：Perplexity 下架 Claude 4.5](https://docs.perplexity.ai/docs/agent-api/models)
- [AI Agent Digest 2026-12-10: arXiv / GitHub digest 索引](https://arxiv.org/abs/2612.15333)
