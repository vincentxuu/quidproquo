---
title: "模型卡｜Nanbeige4.3-3B"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, model-release, daily, nanbeige, model-family-nanbeige]
lang: zh-TW
description: "Nanbeige 用 10 月開源的 4.3-33B 當 teacher，在 SFT 和 RL 之間加一段 on-policy distillation，把 3B 小模型推到 Artificial Analysis 智慧指數 15 分，是 20B 以下開放權重模型最高分"
tldr: "Nanbeige4.3-3B 是 3B 非嵌入參數（總參數 4.17B）的 Looped Transformer 開放權重模型，Apache 2.0、512K context，無官方 API 定價。官方自測 41 項基準平均 50.67，高於 MiniCPM5-15B-A2.5B 的 39.19；Artificial Analysis 智慧指數 15 分，是 20B 以下開放權重模型最高，但每題用的 token 比對手多約 44%。"
series:
  name: "AI Model Tracker"
  order: 125
glossary:
  - term: "Nanbeige"
    def: "中國招聘平台 BOSS直聘母公司 Kanzhun 旗下的開源模型團隊，主力是 3B 級 Looped Transformer 小模型，10 月另開源 33B 旗艦當 teacher"
  - term: "On-Policy Distillation"
    def: "讓學生模型自己產生回覆，再由 teacher 模型逐 token 給出對齊訊號的蒸餾方式；和直接模仿 teacher 寫好的答案不同，學的是學生自己會走到的情境"
  - term: "Looped Transformer"
    def: "把同一組 Transformer 層重複跑多次來加深計算、但不增加參數量的架構"
---

> :globe: [English version](/posts/daily/2026-12-09-model-nanbeige-nanbeige4-3-3b-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `Nanbeige/Nanbeige4.3-3B`（Hugging Face repo 名稱；官方沒有付費 API） |
| 廠商 | Nanbeige（BOSS直聘母公司 Kanzhun 旗下團隊） |
| 參數量 | 3B 非嵌入參數，總參數 4.17B（BF16 權重 4,169,800,704 個參數）；22 層權重跑兩次的 Looped Transformer |
| Context Window | 524,288 tokens（512K），前代 4.2-3B 是 262,144 tokens |
| Input 定價 (USD/1M tokens) | 無官方 API 定價（開放權重，自行部署）；OpenRouter 目前未上架 |
| Output 定價 (USD/1M tokens) | 無官方 API 定價（同上） |
| 開源 | 是（Apache-2.0），另有官方 FP8、INT8、INT4、GGUF 與 Dflash2 版本 |
| 發布日 | 2026-12-09（Hugging Face repo 於 2026-12-08 UTC 建立，官方與 Artificial Analysis 於 12-09 公告） |
| 官方公告 | [Nanbeige4.3-3B 模型頁（Hugging Face）](https://huggingface.co/Nanbeige/Nanbeige4.3-3B) |
| HuggingFace | [Nanbeige/Nanbeige4.3-3B](https://huggingface.co/Nanbeige/Nanbeige4.3-3B) |
| 家族 | Nanbeige 4.x（前代 4.2-3B，teacher 為 4.3-33B） |

## 能力亮點

- Artificial Analysis 智慧指數 15 分，是 20B 總參數以下開放權重模型的最高分，高於 MiniCPM5-15B-A2.5B 的 11 分（第三方測試）
- 官方自測 41 項基準（YC-Bench 以美元計，不列入平均）平均 50.67，第二名 Spark-X2.6-4B 為 39.25、MiniCPM5-15B-A2.5B 為 39.19
- 長流程 agent 任務是最大差距：DeepSWE 21.24、Terminal-Bench 4.1 12.15、OfficeQA-Pro v2 25.56，同量級對手多半在 0 到 3.33 之間
- 關掉思考（`enable_thinking=False`）時，在 19 項辦公與深度研究基準平均 32.96，仍高於開著思考的 4B 以下對手（Spark-X2.6-4B 31.89）

## Benchmark 表現

| Benchmark | 分數 | 前代 (4.2-3B) | 競品最強 |
|---|---|---|---|
| SWE-bench Pro | 67.85 | 46.9（4.2 用 SWE-agent scaffold，4.3 未註明，僅供參考） | Spark-X2.6-4B 54.30 |
| Toolathlon-verified | 64.80 | 未報 | Ornith 1.5-9B 52.78 |
| AA-LCR（長文推理） | 79.12 | 58.7 | MiniCPM5-15B-A2.5B 72.25 |
| GPQA Diamond | 89.40 | 87.4 | MiniCPM5-15B-A2.5B 86.87 |
| LiveCodeBench v6 | 80.15 | 72.5 | MiniCPM5-15B-A2.5B 88.55（Nanbeige 輸） |
| AA 智慧指數 | 15 | 未查到 | MiniCPM5-15B-A2.5B 11（20B 以下） |

除了 AA 智慧指數由 Artificial Analysis 獨立測量，其他都是 Nanbeige 自測，評測時開思考模式並設 `preserve_thinking=true`。前代欄位取自 4.2-3B 自己的模型頁，兩版的評測設定不一定相同；Terminal-Bench 這次換成 2.1 版（68.57），前代只報 2.0 版（44.1），不能直接相減。

## 與前代/競品比較

架構沒換：4.2-3B 已經是 Looped Transformer，這次的改變在訓練流程。Nanbeige 在 SFT 和 RL 中間插了一段 on-policy distillation（OPD），teacher 是 10 月開源的 [Nanbeige4.3-33B](/posts/daily/2026-10-25-model-nanbeige-nanbeige4-3-33b)。挑資料時，他們把多輪軌跡切到每一個 assistant 回合，刻意加重工具出錯、重複迴圈這類「需要從錯誤中爬回來」的回合，再只留下 teacher 做得好、學生做不好的那些；訓練時學生自己產生回覆，teacher 逐 token 給 reverse-KL 訊號，同時用兩兩比較的評分把力氣集中在學生最弱的回覆上。結果最明顯的進步在長文和長流程：AA-LCR 從 58.7 升到 79.12，context 從 256K 拉到 512K。

```flow-diagram
{
  "title": "4.3-3B 的進步來自訓練中間多出來的一段：33B teacher 逐 token 指導",
  "lang": "zh-TW",
  "width": 560,
  "height": 500,
  "nodes": [
    {"id": "base", "label": "Nanbeige4.2-3B\n底座", "x": 180, "y": 50, "w": 170},
    {"id": "sft", "label": "SFT", "x": 180, "y": 150, "w": 170},
    {"id": "opd", "label": "On-Policy\nDistillation", "x": 180, "y": 250, "w": 170, "tone": "accent"},
    {"id": "teacher", "label": "Nanbeige4.3-33B\nteacher", "x": 440, "y": 250, "shape": "chip", "w": 170},
    {"id": "rl", "label": "RL", "x": 180, "y": 350, "w": 170},
    {"id": "out", "label": "Nanbeige4.3-3B", "x": 180, "y": 450, "w": 170}
  ],
  "edges": [
    {"from": "base", "to": "sft", "step": 1},
    {"from": "sft", "to": "opd", "step": 2},
    {"from": "teacher", "to": "opd", "step": 3},
    {"from": "opd", "to": "rl", "step": 4},
    {"from": "rl", "to": "out", "step": 5}
  ],
  "steps": [
    "從 Nanbeige4.2-3B 出發",
    "先做監督式微調（SFT）",
    "Nanbeige4.3-33B 當 teacher，對學生自己產生的回覆逐 token 給對齊訊號，資料集中在工具出錯、重複迴圈等學生容易卡住的回合",
    "OPD 的結果作為強化學習（RL）的起點",
    "產出 Nanbeige4.3-3B"
  ]
}
```

跟競品比，Nanbeige4.3-3B 贏在 agent 類基準：同一張表裡，Toolathlon、SkillsBench、AutomationBench、BrowseComp 都是第一，而且 JobBench、BrowseComp、DRACO 換到 CodeBuddy Code、DeepSeek Harness、Claude Code 三種 harness 都排第一。輸的是純推理與競賽題：AIME 2026（95.08 對 95.20）、HMMT、IMO、LiveCodeBench v6、GDPval 都輸給 MiniCPM5-15B-A2.5B。總參數更大的 Qwen4-35B-A3B（每 token 也只活躍 3B）在 AA 智慧指數拿 25 分，還是明顯領先。

定價方面沒有官方 API，成本取決於你的硬體。要注意的是 token 用量：根據 AlexTech 整理的 Artificial Analysis 數據，它平均每個指數任務產生 121,000 個 token，MiniCPM5-15B-A2.5B 是 84,000 個，多了約 44%。參數小省的是記憶體，不一定省時間。

## 對 Agent 開發的意義

這顆模型的定位很清楚：本機跑的 agent，不是聊天。官方建議 agent 任務用 temperature 1.0、最多 65,536 個新 token，多輪工具呼叫要開 `preserve_thinking=True` 保留前幾輪的推理，工具呼叫格式建議用 XML。vLLM 和 SGLang 都有啟動指令，官方也一起放出 FP8／INT8／INT4／GGUF 量化版和 Dflash2 版本，筆電和單張消費級 GPU 都有路走。

- 如果你在做本機 coding agent 或個人助理：這是目前 4B 以下最值得先試的選項。官方在 CodeBuddy Code、DeepSeek Harness、Claude Code 三種 harness 都測過而且都排第一，換 harness 時比較不用擔心成績大掉。
- 如果你在做延遲敏感的互動工具（IDE 補全、即時表單助手）：先試 non-thinking 模式。它在辦公與研究任務平均 32.96，雖然比思考模式的 43.42 低一截，但不用等長推理。
- 不適合：需要在競賽數學、純程式解題拿最高分的場景（MiniCPM5-15B-A2.5B 更強）；以及對每次任務耗時或 token 數很敏感的批次流程，它多產生的那 44% token 在本機上就是多出來的等待時間。另外載入要 `trust_remote_code=True`，在受管控的部署環境要先審過 `modeling_nanbeige.py`。

## 今日收穫

小模型的長流程能力，關鍵不在多塞一點資料，而在挑「學生會卡住、老師過得去」的那幾個回合來教，例如工具出錯後怎麼恢復。10 月那張 4.3-33B 的卡片寫過它是鋪路用的 teacher，兩個月後就看到成果：比起 33B 本身，蒸餾出來的 3B 更受注目，拿下 20B 以下開放權重模型第一。

## 參考資料

- [Nanbeige/Nanbeige4.3-3B（Hugging Face 模型頁：架構、OPD、benchmark、使用方式）](https://huggingface.co/Nanbeige/Nanbeige4.3-3B)
- [Nanbeige/Nanbeige4.3-3B-GGUF（官方量化版）](https://huggingface.co/Nanbeige/Nanbeige4.3-3B-GGUF)
- [Nanbeige/Nanbeige4.2-3B（前代模型頁與 benchmark）](https://huggingface.co/Nanbeige/Nanbeige4.2-3B)
- [Nanbeige/Nanbeige4.3-33B（teacher 模型）](https://huggingface.co/Nanbeige/Nanbeige4.3-33B)
- [Artificial Analysis：Nanbeige4.3-3B 智慧指數頁](https://artificialanalysis.ai/models/nanbeige4-3-3b)
- [HuggingNews：Nanbeige4.3-3B Tops AI Intelligence Index for Open-Weight Models Under 20B](https://huggingnews.com/ai/nanbeige43-3b-tops-ai-intelligence-index-for-open-weight-models-under-20-5e31e04a)
- [AlexTech.ai：Nanbeige4.3-3B tops 20B-class open models on AA, but uses more tokens](https://www.alextech.ai/en/news/nanbeige43-3b-tops-20b-class-open-models-on-aa-but-uses-more-tokens)
- [模型卡｜Nanbeige4.3-33B（本站，2026-10-25）](/posts/daily/2026-10-25-model-nanbeige-nanbeige4-3-33b)
