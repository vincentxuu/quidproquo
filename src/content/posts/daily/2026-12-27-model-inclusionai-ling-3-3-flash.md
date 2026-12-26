---
title: "模型卡｜Ling-3.3-flash"
date: 2026-12-27
category: daily
type: digest
tags: [ai-agent, model-release, daily, inclusionai, model-family-ling]
lang: zh-TW
description: "螞蟻集團 inclusionAI 開源 Ling-3.3-flash——參數量不變（560B／25B 活躍），改用 7:1 線性注意力加稀疏注意力，Intelligence Index 從 30 升到 41，Agent 自動化強、寫程式弱"
tldr: "Ling-3.3-flash（inclusionAI/Ling-3.3-flash）：560B 總參數、25B 活躍、原生 1M context、MIT 授權，官方 API 每百萬 token 輸入 2.20 元、輸出 8.80 元人民幣。Artificial Analysis Intelligence Index 從 30 升到 41，AutomationBench-AA 78.7、Terminal-Bench 4.1 61.1，但 FrontierCode-AA 2.0 只有 23.9，在九個比較模型中墊底；適合工作流自動化，不適合當主力寫程式模型。"
series:
  name: "AI Model Tracker"
  order: 151
glossary:
  - term: "Ling"
    def: "螞蟻集團 inclusionAI 團隊開源的大型語言模型家族，Flash 系列為 560B 規模的混合專家（MoE）模型"
  - term: "KDA（Kimi Delta Attention）"
    def: "一種線性注意力層，只維護固定大小的遞迴狀態，不隨序列長度累積 KV cache"
---

> :globe: [English version](/posts/daily/2026-12-27-model-inclusionai-ling-3-3-flash-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `inclusionAI/Ling-3.3-flash`（Hugging Face）；另有投機解碼草稿模型 `inclusionAI/Ling-3.3-flash-dspark` |
| 廠商 | inclusionAI（螞蟻集團 Ant Group） |
| 參數量 | 560B 總參數、每 token 活躍 25B（safetensors 實際 564.5B，Block-FP8 權重約 567 GB） |
| Context Window | 1,000,000 tokens（原生 1M；上一代是 262,144 靠 YaRN 外推） |
| Input 定價 | 官方 API ¥2.20 人民幣 / 1M tokens；OpenRouter 與 ZenMux 為 $0.35 / 1M tokens |
| Output 定價 | 官方 API ¥8.80 人民幣 / 1M tokens；OpenRouter 與 ZenMux 為 $1.40 / 1M tokens |
| Cache Read 定價 | 官方 ¥0.22 / 1M tokens；OpenRouter 與 ZenMux $0.035 / 1M tokens |
| 開源 | 是（MIT） |
| 發布日 | 2026-12-24（Hugging Face 權重上線）；官方 blog 日期 2026-12-26 |
| 官方公告 | [Open-sourcing Ling-3.3-flash for more efficient AI agents](https://developer.ant-ling.com/en/blogs/ling-3.3-flash) |
| HuggingFace | [inclusionAI/Ling-3.3-flash](https://huggingface.co/inclusionAI/Ling-3.3-flash) |
| 家族 | Ling（Flash 系列：3.1 → 3.2 → 3.3） |

輸入模態是文字、圖片、影片，輸出是文字。官方 README 建議取樣參數 `temperature=1.0`、`top_p=0.95`、`top_k=20`；思考模式預設開啟，可用 `chat_template_kwargs: {"enable_thinking": false}` 逐請求關掉。

## 能力亮點

- **參數量沒變，分數大漲**：和 Ling-3.2-flash 同為 560B／25B 活躍，Artificial Analysis Intelligence Index v5.1.1 從 30 升到 41（+11）。
- **工作流自動化**：AutomationBench-AA v1.5 從 54.5% 升到 78.7%（+24.2 個百分點）；Terminal-Bench 4.1 從 35.4% 升到 61.1%。
- **幻覺率下降**：AA-Omniscience 幻覺率從 34.7% 降到 20.8%（相對降 40%），準確率從 31.8% 微升到 34.0%。
- **用更少 token 做完事**：官方說平均每任務輸出從 267,000 降到 195,000 tokens（-27%）；長輸入（128K 到 256K）程式碼生成的尖峰吞吐是上一代的 2.75 倍（同硬體、同延遲限制）。

## Benchmark 表現

| Benchmark | Ling-3.3-flash | Ling-3.2-flash | 競品參考 |
|---|---|---|---|
| AutomationBench-AA v1.5 | 78.7 | 54.5 | Gemini 4 Neon 89.3、DeepSeek-V4.1-Flash-1214 75.8 |
| Terminal-Bench 4.1 | 61.1 | 35.4 | Kimi K3.1 Pro 69.2、Gemini 4 Neon 65.2 |
| AA-Omniscience 幻覺率（越低越好） | 20.8% | 34.7% | GLM-5.4 11.9%、Gemini 4 Neon 14.4% |
| FrontierCode-AA 2.0 | 23.9 | 17.4 | Claude Opus 5.5 46.9、GPT 6.2 Sol 44.4 |
| HLE Diamond | 37.1 | 18.5 | 無 |

來源與可信度：35 項指標的比較表由 inclusionAI 自己發布，其中九項（含 AutomationBench-AA、Terminal-Bench 4.1、AA-Omniscience）由 Artificial Analysis 獨立量測；上表的競品數字取自 Artificial Analysis 資料（經 Neurohive 彙整），其餘如 HLE Diamond 屬官方自報。官方比較表沒有納入更新的模型：Neurohive 引述 Artificial Analysis 榜單，Claude Opus 5.6 在 AutomationBench-AA 是 91.8、GPT-6.3 Astra 是 82.4。

數字有出入的地方：Ling-3.2-flash 的 AutomationBench-AA，官方 README 寫 64.4、官方 blog 與 Artificial Analysis 寫 54.5，本表採 blog 與 AA 的 54.5（同為 v1.5）；Terminal-Bench-Science 0.1 的前代分數 README 寫 19.1%、blog 寫 19.5%，本文不用這項當重點。

## 與前代/競品比較

**比前代進步最大的是 Agent 類任務**。Terminal-Bench 4.1 從 35.4% 到 61.1%、AutomationBench-AA 加 24 個百分點，都是近乎翻倍的幅度，而且模型大小不變。官方把功勞分給三件事：mid-training 擴充（把訓練 context 一路拉到 1M）、大規模強化學習（讓模型用更短的輸出完成任務）、以及架構改成 7:1 混合注意力，但沒有拆解各自貢獻多少。

**跟競品比，贏在自動化和幻覺率，輸在寫程式和知識量**。AutomationBench-AA 上它贏過 DeepSeek-V4.1-Flash-1214（75.8）、Qwen4-Max、GPT 6.2 Sol、Claude Opus 5.5，只輸 Gemini 4 Neon。FrontierCode-AA 2.0 的 23.9 則是官方比較表九個模型裡最低，Claude Opus 5.5 是 46.9。知識準確率 34.0% 也低於多數對手（Gemini 4 Neon 60.5%）；它的特色是「不知道時比較少亂答」，不是「知道得多」。

**定價**：官方 API 比 Ling-3.2-flash 貴一些（輸入 ¥2.00 → ¥2.20、輸出 ¥6.00 → ¥8.80），但 cache read 從 ¥0.40 降到 ¥0.22。第三方平台（OpenRouter、ZenMux）是 $0.35／$1.40。比起官方說它輸出變短 27%，實際成本還要看你的任務：Artificial Analysis 的測量顯示它每任務輸出仍比中位數長，輸出單價又是輸入的 4 倍。

## 對 Agent 開發的意義

這張卡最值得看的是「架構」而不是分數。63 層 KDA 線性注意力加 9 層壓縮稀疏注意力（CSA），七層 KDA 才搭一層 CSA，只有那九層需要累積 KV cache。1M context 不再只是規格表上的數字，長任務的記憶體壓力明顯下降。但權重約 567 GB，官方建議 8 張 141GB 等級 GPU（H200／B200）或 4 張 GB300，所以多數團隊的實際用法是呼叫 API，不是自架。

- 如果你在做工作流自動化 Agent（跨郵件、表格、聊天工具的多步驟任務）：AutomationBench-AA 78.7 加上較低的幻覺率，在開源模型裡排第二（僅次於 Mistral 5 Flash 的 79.3，依 Neurohive 引述的 Artificial Analysis 資料），值得放進候選清單做 A/B。
- 如果你在做需要長 context 又要自架的場景：MIT 授權加原生 1M，是少數可以商用且不用外推的選擇，但先確認你有 8 卡等級的機器。
- 如果你在做 coding Agent：先別當主力。FrontierCode-AA 2.0 墊底、SWE-Marathon v1.2 只有 36.7（官方自測，只贏 Qwen4-Max），寫程式仍應交給更強的模型。
- 如果你要拿它回答事實問題：搭配檢索。知識準確率只有 34.0%，少亂答不等於答得對。

## 今日收穫

之前的直覺是「模型變強要靠變大」。Ling 這一代是同樣的 560B／25B，換注意力架構、擴 mid-training、加強化學習，Intelligence Index 就從 30 跳到 41，而且輸出 token 還少了 27%。同一個參數規模內的進步空間，比我們以為的大；反過來，分數的進步集中在 Agent 自動化，寫程式幾乎沒跟上，挑模型時要看你的任務落在哪一邊。

## 參考資料

- [Open-sourcing Ling-3.3-flash for more efficient AI agents（inclusionAI 官方 blog）](https://developer.ant-ling.com/en/blogs/ling-3.3-flash)
- [inclusionAI/Ling-3.3-flash 模型頁與 README（Hugging Face）](https://huggingface.co/inclusionAI/Ling-3.3-flash)
- [inclusionAI/Ling-3.3-flash-dspark 投機解碼草稿模型（Hugging Face）](https://huggingface.co/inclusionAI/Ling-3.3-flash-dspark)
- [Ling 官方定價頁（含 OpenRouter、ZenMux 第三方價格）](https://developer.ant-ling.com/en/docs/models/price/)
- [Ling-3.3-flash: Ant Group's Open Multimodal Agent Model（Neurohive，彙整 Artificial Analysis 數據）](https://neurohive.io/en/news/ling-3-3-flash-inclusionai-open-agent-model/)
- [Ling 3.3 Flash API Pricing 與規格整理（APIVALE）](https://apivale.com/blog/ling-3-3-flash-api-pricing-benchmarks-guide/)
- [Ling 3.3 Flash（Artificial Analysis）](https://artificialanalysis.ai/models/ling-3-3-flash)
- [SGLang Ling-3.3-flash Cookbook](https://docs.sglang.io/cookbook/autoregressive/InclusionAI/Ling-3.3-flash)
