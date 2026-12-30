---
title: "AI 日報 — 2026-12-07"
date: 2026-12-07
type: digest
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "Agent harness 正在變薄、變成可換的零件：換 harness 成功率不變、帳單差 5 倍，真正難替換的是推論平台與模型存取憑證"
tldr: "UC Berkeley 的 HarnessTax 顯示同一模型換 harness 成功率幾乎不變、成本最多差 5.1 倍；Microsoft Freehand 與 OpenAI mcpfs 都在把 harness 做薄；Baseten 以最高 $30B 估值募得 $3B；Perplexity 擋下自主 AI 攻擊代理，目標是 Bedrock 憑證；Recursive Flint 1.1 開放權重 coding 模型自測 Terminal-Bench 2.1 達 64.5%"
draft: false
series:
  name: "AI 日報"
  order: 114
---

> :globe: [English version](/posts/daily/2026-12-07-ai-agent-daily-en)

## 一句話判斷

**Agent 的 harness 正在變成可替換的薄層，值錢也難換的東西往下沉到推論平台、執行沙箱和模型存取憑證；台灣團隊選 harness 該看成本，守好憑證，而不是追官方推薦組合。**

## 本期速覽

- **[HarnessTax 論文](/posts/daily/2026-12-07-ai-agent-arxiv-digest)**（Arxiv Digest）：固定模型只換 harness，成功率標準差僅 1.8 個百分點，成本最多差 5.1 倍。評估 coding agent 時，成本要和成功率一起看。
- **[Perplexity](/posts/daily/2026-12-07-security-perplexity-autonomous-ai-attacker-bedrock)**（資安警報）：自主攻擊代理兩週探測、單次高峰 13 分鐘 48,000 次請求，目標是 Bedrock 憑證。能呼叫旗艦模型的金鑰，等同高價值資產。
- **[Baseten](/posts/daily/2026-12-07-funding-baseten)**（融資速報）：Series G $3B，估值 $26B 與 $30B 兩個價位。資金流向「跑模型與 agent」的基礎設施層。
- **[Recursive Flint 1.1](/posts/daily/2026-12-07-model-recursive-flint-1-1)**（模型卡）：Apache 2.0 開放權重 coding 模型，約 2.5B 活躍參數，可自行部署，適合有資料不出境需求的團隊試用。

## 深度分析：harness 變薄之後，鎖定效應在哪裡

我認為今天幾件事合起來，是一次「轉換成本」的重新分配：harness 這層的轉換成本正在趨近於零，鎖定效應移到了下面幾層。

證據 A：harness 的差異主要是帳單，不是成功率。HarnessTax 論文指出，同一個模型放進不同 harness，成功率標準差只有 1.8 個百分點，成本卻最多差 5.1 倍，只有四個工具的 Pi 在四個 benchmark 上都落在成本與成功率的帕雷托前緣（作者自測的 preprint，見 [Arxiv Digest](/posts/daily/2026-12-07-ai-agent-arxiv-digest)）。Microsoft 研究團隊的 [Freehand](https://microsoft.github.io/FreeHand/) 走同一個方向：只給模型一個 shell、自己的記憶與用量計。作者自報在 11 組設定都勝過官方 harness，平均高 5.1 分、成本低 49%，但較弱的模型上官方 harness 仍較好。OpenAI 的 [mcpfs](/posts/daily/2026-12-07-tool-mcpfs) 則把 MCP server 掛成唯讀檔案系統，讓 agent 用 `ls`、`cat` 探索工具，不必先把整份 schema 塞進 context。三者都在把 harness 做薄，薄的東西很容易換。

證據 B：值錢的地方往下沉。Baseten 把 Sandboxes（替 agent 備好執行環境）放進推論平台的主打清單，並以最高 $30B 估值募得 $3B；Perplexity 的事件則顯示，攻擊者要偷的不是 harness 裡的程式碼，而是能呼叫旗艦模型的 Bedrock 憑證。換 harness 只要改設定，換掉被竊的憑證、重建沙箱信任邊界卻很貴。

對台灣和繁中 builder 的意義：採購與選型時，把 harness 當耗材，用自己的任務跑成本與成功率對照再選，不要被官方組合綁住；預算與人力則該投在模型存取憑證管理、出站請求驗證和沙箱。想把資料留在境內的團隊，Flint 1.1 這類 Apache 2.0 開放權重模型是可以先在內部評測的選項（成績為廠商自測）。

## 今日動態

### 廠商動態

- **[Apple](https://www.bloomberg.com/news/newsletters/2026-12-06/apple-discusses-ai-agent-app-store-exploring-leather-like-techwoven-replacement)**（Bloomberg）：據 Mark Gurman 報導，Apple 內部討論過為 AI agent 開 App Store，構想是下載 iPhone App 時一併安裝其隨附 agent。這只是內部選項，沒有上線日期或分潤條件。
  - **為什麼重要**：若成真，agent 的分發權會落到平台手上；台灣 App 開發者要先想清楚自己的 agent 要不要跟著 App 走。
- **[Claude on Apple Watch](https://claude.com/changelog/claude-comes-to-apple-watch)**（Claude changelog）：可從手腕開語音對話或核准已連接工具的動作；Enterprise 預設關閉，啟用 HIPAA 的組織不可用。

### 模型與基礎設施

- **[Recursive Flint 1.1](/posts/daily/2026-12-07-model-recursive-flint-1-1)**（站內模型卡）：沿用 10 月 Flint 的預訓練底座、只重做後訓練，自測 Terminal-Bench 2.1 達 64.5%（前代 54.9%）。
- **[Amazon Chronos-3](https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language)**（Amazon Science）：時間序列基礎模型，可用自然語言補充假日、政策等脈絡來引導預測；Amazon 自報 Large 版在 fev-bench、GIFT-Eval、TIME 三項基準排名第一。
- **[MiniMax Finance Last Exam](https://www.minimax.io/blog/finance-last-exam)**（MiniMax）：28 個長時程金融工作流、89 道紅線閘門，8 個前沿模型加上閘門後平均從 49.8 掉到 27.6，無一達到 40 分。廠商自建基準，結果為自報。
- **[Make Me a Million-Bench](https://andonlabs.com/evals/mmm-bench)**（Andon Labs）：三個模型各開 5 間真實事業、77 小時內 15 間全數虧損；GPT-6.2 Astra 因幾乎不行動虧最少（-$89），Claude Fable 5.2 是唯一穩定成交者（11 筆）。

### 資安事件

- **[Perplexity 擋下自主 AI 攻擊代理](/posts/daily/2026-12-07-security-perplexity-autonomous-ai-attacker-bedrock)**（站內資安警報）：Perplexity 靠連線時檢查的出站 URL 驗證與授權檢查全數擋下，但攻擊者外露的伺服器顯示另外兩家公司已被入侵。

### 法規與治理

- **[英國商業大臣拒絕為 AI 另立專法](https://www.theguardian.com/technology/2026/dec/06/business-secretary-jonathan-reynolds-rejects-calls-new-uk-law-regulate-ai)**（Guardian）：Jonathan Reynolds 在 BBC 節目上稱另立專法恐讓英國失去海外前沿模型的取用權，短期內不會比照歐盟 AI Act。
- **[UK Finance 要求平台分攤 AI agent 詐騙責任](https://ca.finance.yahoo.com/news/meta-muse-puts-britain-banks-121500921.html)**（Bloomberg via Yahoo Finance）：英國銀行業遊說團體要求平台分攤 agent 協助下的詐騙成本；FCA 官員先前向 Wired 說 Meta 拒絕在監管沙盒測試 Muse，FCA 表示尚未明確指出科技公司須負責。單一來源。

### 工具與生態

- **[mcpfs](/posts/daily/2026-12-07-tool-mcpfs)**（站內工具推薦）：官方標明是開發者 demo，尚不適合 production，只應連信任的 server。GitHub 趨勢見 [GitHub Digest](/posts/daily/2026-12-07-ai-agent-github-digest)。

### 技術進展

- **[Arxiv Digest](/posts/daily/2026-12-07-ai-agent-arxiv-digest)**：論文指出，成功率不是全部。HarnessTax 看成本，RLVR 論文看分數上升時推理痕跡是否同步變可靠（作者主張幾乎沒有），第三篇顯示小模型能指出工具結果被竄改，卻在 11 個測試組合中的 11 個仍照用。三篇都是 preprint，證據成熟度各異，細節請看 Digest。
- **[Freehand](https://microsoft.github.io/FreeHand/)**（Microsoft）：見上方深度分析，結果為作者自報。

### 區域動態

- **南韓**：據 [Maeil Business（MK）](https://www.mk.co.kr/en/it/12227058)，OpenAI 自 12 月 2 日起向 ChatGPT Plus 以上使用者提供 Dots，並與 OLIVE YOUNG、MUSINSA、Gmarket、Kurly 等八家南韓平台合作購物；Naver、Kakao 計畫年底前推出 agent，Meta Muse 可能本月登陸。另據 [MLQ.ai 引述 Korea Herald](https://mlq.ai/news/south-korea-will-pay-for-university-students-ai-subscriptions-from-march/)，教育部將自 2027 年 3 月起為參與大學的學生出資 AI 訂閱，預算約 200 億韓元。
  - **為什麼重要**：南韓的做法是先綁定本地消費平台再擴張，對想做繁中 agent 購物的台灣團隊，是「與本地平台談接入」而非「硬爬」的參考樣本。
- **非洲（埃及）**：[Cubic 與 Link Datacenter](https://www.zawya.com/en/press-release/companies-news/cubic-information-systems-and-link-datacenter-introduce-egypts-first-end-to-end-sovereign-ai-powered-bfsi-ecosystem-2825557) 推出面向銀行、金融與保險的主權 AI 方案 WORX AI 720，稱每個回答都記錄所用模型、提示版本與資料並由人類做最終決定。廠商新聞稿，「埃及首個」為其自稱。

本日也檢索了東南亞、拉丁美洲、大洋洲與台灣，沒有找到可靠且與 AI 直接相關的合格事件，未收錄。

### 商業案例 / 融資

- **[Baseten](/posts/daily/2026-12-07-funding-baseten)**（站內融資速報）：Series G $3B，Sands Capital 與 Altimeter Capital 領投，估值 $26B 與 $30B 兩個價位，6 月 Series F 為 $11B 與 $13B。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| 固定模型換 harness 的成本差距 | 最多 5.1 倍（成功率標準差 1.8 個百分點） | [Arxiv Digest](/posts/daily/2026-12-07-ai-agent-arxiv-digest) |
| Baseten Series G | $3B，估值 $26B／$30B | [融資速報](/posts/daily/2026-12-07-funding-baseten) |
| Perplexity 事件高峰請求量 | 約 48,000 次／13 分鐘 | [資安警報](/posts/daily/2026-12-07-security-perplexity-autonomous-ai-attacker-bedrock) |
| Flint 1.1 Terminal-Bench 2.1（自測） | 64.5%（前代 54.9%） | [模型卡](/posts/daily/2026-12-07-model-recursive-flint-1-1) |
| MiniMax FLE 加閘門後平均分（自報） | 49.8 降至 27.6 | [MiniMax](https://www.minimax.io/blog/finance-last-exam) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-07](/posts/daily/2026-12-07-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-07](/posts/daily/2026-12-07-ai-agent-github-digest)
- [融資速報｜Baseten Series G $3B](/posts/daily/2026-12-07-funding-baseten)
- [模型卡｜Recursive Flint 1.1](/posts/daily/2026-12-07-model-recursive-flint-1-1)
- [資安警報｜Perplexity 擋下自主 AI 攻擊代理](/posts/daily/2026-12-07-security-perplexity-autonomous-ai-attacker-bedrock)
- [工具推薦｜mcpfs](/posts/daily/2026-12-07-tool-mcpfs)
- [AI Engineer 面試日練 — 2026-12-07](/posts/daily/2026-12-07-ai-interview-daily)
- [Product Builder 面試日練 — 2026-12-07](/posts/daily/2026-12-07-product-builder-interview-daily)

## 明日關注

- Naver、Kakao 與 Meta Muse 在南韓的 agent 發布時程，以及 12 月 15 日南韓政府「AI for All」免費服務上線後的反應。
- Apple 的 agent App Store 構想會不會有第二個獨立來源，或出現正式分潤條件。
- Freehand 的「極簡 harness」結果有沒有第三方復現，尤其是在較弱模型上。

## 今日收穫

之前以為挑 agent 要先挑「最強的 harness」，今天才看到在固定模型下 harness 對成功率幾乎沒差，差的是帳單。台灣團隊該先問自己的任務每次要花多少錢，再問誰最強。

## 參考資料

- [HarnessTax 與同日論文 — AI Agent Arxiv Digest](/posts/daily/2026-12-07-ai-agent-arxiv-digest)
- [Freehand: The Bitter Lesson Comes to Agent Harnesses](https://microsoft.github.io/FreeHand/)
- [openai/mcpfs](https://github.com/openai/mcpfs)
- [Perplexity 事件報告](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker)
- [Apple 討論 AI agent App Store — Bloomberg](https://www.bloomberg.com/news/newsletters/2026-12-06/apple-discusses-ai-agent-app-store-exploring-leather-like-techwoven-replacement)
- [Claude is now available on Apple Watch](https://claude.com/changelog/claude-comes-to-apple-watch)
- [Amazon Chronos-3](https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language)
- [MiniMax Finance Last Exam](https://www.minimax.io/blog/finance-last-exam)
- [Make Me a Million-Bench — Andon Labs](https://andonlabs.com/evals/mmm-bench)
- [英國商業大臣拒絕 AI 專法 — Guardian](https://www.theguardian.com/technology/2026/dec/06/business-secretary-jonathan-reynolds-rejects-calls-new-uk-law-regulate-ai)
- [Meta Muse 與英國銀行 — Bloomberg via Yahoo Finance](https://ca.finance.yahoo.com/news/meta-muse-puts-britain-banks-121500921.html)
- [South Korea's December AI Agent Battle — MK](https://www.mk.co.kr/en/it/12227058)
- [South Korea AI subscriptions for students — MLQ.ai](https://mlq.ai/news/south-korea-will-pay-for-university-students-ai-subscriptions-from-march/)
- [WORX AI 720 — Zawya](https://www.zawya.com/en/press-release/companies-news/cubic-information-systems-and-link-datacenter-introduce-egypts-first-end-to-end-sovereign-ai-powered-bfsi-ecosystem-2825557)
