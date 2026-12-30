---
title: "模型卡｜Amazon Ergo"
date: 2026-12-02
category: daily
type: digest
tags: [ai-agent, model-release, daily, amazon, model-family-ergo]
lang: zh-TW
description: "Amazon 首次推出開源頂級模型 Ergo——1.1T 參數（55B 活躍）、1M context、$1/$3 每百萬 token，不打閉源旗艦戰場，直接對照開源 coding 模型標竿 Kimi K3.1 Pro"
tldr: "Amazon Ergo：1.1T 總參數、55B 活躍的 MoE 模型，1M context、API 定價 input $1／output $3 每百萬 token，開源權重可商用；內部 held-out 測試 FMR-Bench AI SWE 拿 65.4 分超過開源標竿 Kimi K3.1 Pro 的 58.6，但速度比 Kimi K3.1 Pro 快 50%、成本低 10%；公開 DeepSWE 分數 74.2% 仍落後 Kimi K3.1 Pro 的 77.9%，也明顯落後自家閉源旗艦 Opus 5.5（85.3）與 GPT-6 Astra（80.8）。"
series:
  name: "AI Model Tracker"
  order: 119
glossary:
  - term: "Ergo"
    def: "Amazon Frontier Model Research（FMR）推出的開源頂級模型家族，第一款聚焦軟體工程與 agentic 工作流程"
---

> :globe: [English version](/posts/daily/2026-12-02-model-amazon-ergo-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `Amazon-FMR/Ergo` |
| 廠商 | Amazon（Amazon Frontier Model Research，FMR） |
| 參數量 | 1.1T 總參數、55B 活躍（MoE，256 個路由專家＋1 個共享專家，每 token 啟用 8 個路由專家） |
| Context Window | 1,000,000 tokens（最大輸出 128,000 tokens） |
| Input 定價 (USD/1M tokens) | $1.00（快取 input $0.03） |
| Output 定價 (USD/1M tokens) | $3.00 |
| 開源 | 是（Amazon Ergo Open-Weights License，免費、可商用，須遵守使用政策） |
| 發布日 | 2026-12-01 |
| 官方公告 | [Amazon News：Introducing Amazon Ergo](https://www.aboutamazon.com/amazon-ergo) |
| HuggingFace | [Amazon-FMR/Ergo](https://huggingface.co/Amazon-FMR/Ergo)（MXFP4；另有 MXFP8、BF16 版本） |
| 家族 | Amazon Ergo 1.0（Amazon 第一款開源頂級模型） |

## 能力亮點

- Amazon 自家 held-out 測試 FMR-Bench「AI SWE」pass@1 拿 65.4 分，是目前開源模型中最高分，超過開源標竿 Kimi K3.1 Pro 的 58.6 分
- 推理吞吐在 Amazon Bedrock（Trainium3 晶片）上達每秒 400+ tokens，官方稱比同級模型快兩倍以上；搭配新發布的 Trainium3SR 晶片開啟 Turbo 模式可達每秒 2,200 tokens（目前僅限預覽，定價未公布）
- 基礎模型（base model）訓練運算效率號稱比 Kimi K2 Base 高 19.6 倍（程式碼任務）、5.9 倍（文件任務），用遠少於對手的訓練運算量拿到更低的 loss
- 開源權重可自行用 vLLM、SGLang 部署，也已直接整合進 Claude Code、Codex、OpenCode、Kiro 等第三方 coding agent 工具當後端模型

## Benchmark 表現

| Benchmark | Ergo | 開源標竿 Kimi K3.1 Pro | 自家閉源旗艦（當代） |
|---|---|---|---|
| FMR-Bench AI SWE（held-out，內部） | 65.4 | 58.6 | Opus 5.5 85.3／GPT-6 Astra 80.8 |
| DeepSWE pass@1（公開） | 74.2% | 77.9%（開源第一） | Opus 5.5 71.3%／GPT-6 Astra 71.2% |
| FrontierSWE v2（公開） | 31.5%（美國開源模型第一） | 29.3% | — |
| Terminal-Bench 4.0 pass@1（公開） | 46.2% | 63.3%（開源第一） | GPT-6 Astra 58.3％ |
| Terminal-Bench Science 0.1 pass@1（公開） | 21.3% | 35.7%（開源第一） | GPT-6 Astra 67.9%／Opus 5.5 61.2% |

FMR-Bench AI SWE 為 Amazon 自測的內部 held-out 評測（資料不進訓練集），其餘為第三方可查的公開榜；Terminal-Bench 4.0、Terminal-Bench Science 0.1、DeepSWE 上 Ergo 都不是開源模型最高分（Kimi K3.1 Pro 領先），FrontierSWE v2 是 Ergo 唯一拿到開源第一的公開榜。所有分數來自官方公告 2026-12-01 發佈的比較表。

## 與前代/競品比較

Amazon 這次的敘事選擇很清楚：不跟 Claude、GPT、Gemini 當代旗艦正面比較，而是直接拿開源 coding 模型目前的標竿 Kimi K3.1 Pro 當對照組。公開可查證的 DeepSWE、Terminal-Bench 4.0、Terminal-Bench Science 0.1 三項，Ergo 都還落後 Kimi K3.1 Pro；唯一贏過的公開榜是 FrontierSWE v2（31.5% 對 29.3%），以及自家設計、資料未公開的內部 held-out 測試 FMR-Bench AI SWE（65.4 對 58.6）。這代表「開源模型中最強的 coding 表現」這個說法目前只在 Amazon 自己設計的題目上成立，第三方可重現的公開榜還沒有讓 Ergo 坐上第一。

速度與成本才是 Ergo 真正站得住的差異化：同一組 AI SWE 任務，Ergo 平均每題 14.3 分鐘、$1.41，比 Kimi K3.1 Pro 的 21.7 分鐘、$1.58 快 50%、省 10%。跟自家閉源模型比，Ergo 明顯還落後當代旗艦 Opus 5.5（FMR-Bench 85.3 分）與 GPT-6 Astra（80.8 分）至少 15～20 分，但已經追上甚至超過上一代閉源模型 GPT-5.5（55.3）與 Opus 4.8（40.8）。Amazon 官方公告也直接寫明「這只是通往安全前沿智慧的第一步」，定位是起點而非終點。

## 對 Agent 開發的意義

如果你在做需要大量平行呼叫、對延遲和成本敏感的 coding agent：Ergo 在 Bedrock 上每秒 400+ tokens 的輸出速度搭配 $1/$3 的定價，加上可以直接插進 Claude Code、Codex、Kiro 當後端模型，是目前少數「開源＋低延遲＋低成本」三者都兼顧的選擇，適合拿來跑高頻率、多輪工具呼叫的自動化流程，或是當作重度閉源模型的成本備援層。

如果你在做企業內部的長流程自動化（而非純程式碼）：官方公告展示的三方發票核對、客服信件分流等案例顯示模型能自己探索、驗證、收尾整個任務再交卷，這種「交辦一個模糊目標、讓它跑完自己驗證」的模式，比單純問答更貼近實際 agent 工作流程需要的能力。

不適合：需要讀圖片、截圖或任何視覺輸入的任務——這一版 Ergo 純文字輸入輸出；也不適合要求單次回應就要頂尖品質的場景，因為它「永遠會思考」，簡單任務也會多耗 token、拉長回應時間，而且第一次嘗試的準確度仍落後最強的閉源模型，長流程 agentic 工作建議讓它自己測試驗證後再收尾，不要省略驗證步驟。

## 今日收穫

Amazon 這次沒有選擇正面挑戰 Claude、GPT、Gemini 的旗艦戰場，而是把對照組換成開源模型裡的標竿 Kimi K3.1 Pro，再用「速度快 50%、成本低 10%」而不是「分數最高」當核心賣點——這跟多數廠商發新模型必稱「登頂」的敘事不同。值得注意的是官方自己也坦承公開榜上大多數指標仍落後 Kimi K3.1 Pro，只在自家設計的內部測試和一項公開榜上拿到第一；讀這類「開源模型第一」的宣稱時，要先分清楚是哪個榜、誰的資料、對照的是公開可重現的分數，還是廠商自己閉門跑出來的 held-out 結果。

## 參考資料

- [Amazon News：Introducing Amazon Ergo](https://www.aboutamazon.com/amazon-ergo)
- [Amazon-FMR/Ergo-bf16 模型卡（Hugging Face）](https://huggingface.co/Amazon-FMR/Ergo-bf16)
- [Amazon Bedrock：Ergo 使用文件](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html)
- [AWS re:Invent 2026：AI innovations, AWS news and launches](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates)
