---
title: "模型卡｜Relic-Y2K-20B-Chat"
date: 2026-12-22
category: daily
type: digest
tags: [ai-agent, model-release, daily, general-reasoning, model-family-relic]
lang: zh-TW
description: "General Reasoning 開放權重的 20B point-in-time 模型：只用 2000 年以前的文字從零訓練，Apache 2.0、131K context，API 每百萬 token $0.10／$0.30"
tldr: "Relic-Y2K-20B-Chat 於 2026-12-17 發布：20B dense 參數、131,072 context、Apache 2.0，API 每百萬 token 輸入 $0.10、輸出 $0.30。預訓練語料只到 1999-12-31，目的是讓預測與科學推估能對照歷史驗證；GSM8K 79.2 但 IFEval 57.5，通用能力落後現代 9B 模型，所有分數為官方自測。"
series:
  name: "AI Model Tracker"
  order: 145
glossary:
  - term: "point-in-time model"
    def: "只用某個固定日期以前的文字訓練的語言模型，讓它對該日期之後的事件做預測後，可以對照歷史紀錄驗證"
---

> :globe: [English version](/posts/daily/2026-12-22-model-general-reasoning-relic-y2k-20b-chat-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | HF：`GeneralReasoning/Relic-Y2K-20B-Chat`（GR API 的 model ID 官方頁未列出） |
| 廠商 | General Reasoning（GR） |
| 參數量 | 20B，dense decoder-only（50 層，每第五層為全域注意力，其餘四層用 1,024 token 滑動視窗） |
| Context Window | 131,072 tokens |
| Input 定價 (USD/1M tokens) | $0.10（GR API） |
| Output 定價 (USD/1M tokens) | $0.30（GR API） |
| 開源 | 是（Apache 2.0） |
| 發布日 | 2026-12-17 |
| 官方公告 | [Introducing Relic](https://www.gr.inc/releases/relic) |
| HuggingFace | [GeneralReasoning/Relic-Y2K-20B-Chat](https://huggingface.co/GeneralReasoning/Relic-Y2K-20B-Chat) |
| 家族 | Relic（point-in-time 系列，Y2K 為第一個、也是最小的型號） |

## 能力亮點

- 知識截止日是 1999-12-31：預訓練只用 1 兆 token 的 2000 年前文字（公版書、早期網頁、政府文件、科學文獻、原始碼），從零訓練，不是拿現代模型微調。
- 中訓練用 282 億 token，其中 62 億是現代模型在 1999 年環境（Perl 5.005、C、Pascal 沙箱）解題的 agent 軌跡，並過濾掉時代錯置的內容；後訓練在 74 個環境做強化學習。
- 後訓練版 GSM8K 達 79.2%，同一套測試框架下 Llama 3.1 8B Instruct 為 17.2%；官方 1999 年對話 rubric（Y2KChatRubrics）0.549，Qwen3.5 9B 為 0.294。
- 模型會先在 `<think>` 標籤內推理再回答，並可搭配官方的 BackSearch 搜尋 1999 年網頁存檔。

## Benchmark 表現

| Benchmark | Relic-Y2K-20B-Chat | Llama 3.1 8B Instruct | Qwen3.5 9B |
|---|---|---|---|
| GSM8K | 79.2 | 17.2 | 94.8 |
| MATH | 48.2 | 17.5 | 94.2 |
| MMLU | 57.6 | 59.2 | 85.4 |
| IFEval | 57.5 | 78.6 | 91.3 |
| HumanEvalY2K | 20.6 | 31.3 | 66.9 |
| EventForecastY2K（長期，2000–2026） | −0.321 | −1.086 | −0.475 |

以上全部是 GR 自測，使用他們自己的 agent 測試框架、prompt 和評分器，官方明說不能和其他地方公布的分數直接比。預訓練底模（Relic-Y2K-Base）另有一組：MMLU 54.5、GSM8K 57.1、HumanEval 6.7，MMLU 與 Llama 2 13B（55.3）接近。預測類分數 0 代表「和不猜一樣」，負值代表比不猜更差，三個模型都是負的。官方也提醒，現代模型讀過 2000 年後的事，它們在預測環境的分數只是參考點，不是公平對照。

## 與前代/競品比較

這是 Relic 系列的第一個模型，沒有前代。比較對象是現代小模型：數學（GSM8K、MATH）贏過 Llama 3.1 8B Instruct，MMLU 大致持平，指令遵循（IFEval 57.5 對 78.6）、寫程式（HumanEvalY2K 20.6 對 31.3）反而輸；對上 Qwen3.5 9B 則全面落後。官方自己的說法是「接近舊版 Llama 的水準，而且沒有用任何 21 世紀資料」，這個定位比較準確。

它真正的賣點不在分數，而在可驗證性。官方做了幾個實驗：問 Higgs 粒子質量，帶搜尋時 45% 的答案落在 1999 年證據支持的 106–230 GeV 範圍，11% 落在真實值 5 GeV 內；但另一個太陽微中子的測試，5,000 次對話只有 1 次選到目標解釋，而且該解釋也可能是搜尋存檔帶出來的。第三方報導也指出，中訓練用現代模型生成軌跡，所以「截止日」只管預訓練，不是整個流程都密封；官方的一項探針顯示，過濾後對 2000 年後事件的回憶率從 7.9% 降到 2.8%，不是零。

定價方面，$0.10／$0.30 是低價小模型的區間；權重是 Apache 2.0，可以自己部署。技術報告預計新年才釋出，目前沒有訓練細節可獨立檢查。

## 對 Agent 開發的意義

Relic 不是拿來替換你現有 agent 底模的。它的價值在評測設計：

- 如果你在做預測或決策類 agent，想知道模型是「推理」還是「背答案」：point-in-time 模型提供沒看過結果的對照組，可以拿同一套 prompt 和工具跑現代模型與 Relic，比較差異。
- 如果你在做研究型 agent 的評測：Relic 搭配 1999 年網頁存檔（BackSearch）給了一個可重現、答案可事後驗證的搜尋任務，不必等現實結果。
- 如果你要的是一般 coding 或 tool-calling agent：不適合。IFEval、HumanEvalY2K 都明顯落後現代 9B 模型，程式能力停在 1999 年的語言與工具。
- 部署上要注意：權重是 Qwen3 風格但注意力排程不同，標準 Qwen3 程式碼載入不會報錯卻會輸出錯誤結果，必須用附帶的 `modeling_relic.py`（`trust_remote_code=True`）或官方提供的 SGLang／vLLM 套件。

## 今日收穫

我原本把「知識截止日」當成模型的缺點，要越新越好。Relic 反過來把截止日當成功能：模型沒看過答案，預測才有辦法被事後驗證。但中訓練用了現代模型的軌跡，說明「乾淨的截止日」本身也需要被驗證，不能只信宣稱。

## 參考資料

- [General Reasoning：Introducing Relic（官方公告，2026-12-17）](https://www.gr.inc/releases/relic)
- [Hugging Face：Relic-Y2K-20B-Chat 模型卡（規格、訓練、Benchmark）](https://huggingface.co/GeneralReasoning/Relic-Y2K-20B-Chat)
- [AI Tech Journal：Relic-Y2K puts an AI model's historical cutoff to the test](https://aitechjournal.org/news/general-reasoning-relic-y2k-ai-historical-forecasting)
- [Emergent：GR releases Relic-Y2K-20B（API 價格與 context）](https://emergent.sh/news/gr-releases-relic-y2k-20b-open-weights-model)
