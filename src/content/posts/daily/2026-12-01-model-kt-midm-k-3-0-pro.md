---
title: "模型卡｜Mi:dm K 3.0 Pro"
date: 2026-12-01
category: daily
type: digest
tags: [ai-agent, model-release, daily, kt, model-family-midm]
lang: zh-TW
description: "KT 發表 Mi:dm K 3.0 Pro——120B 參數僅 12B 活躍、單張 B200 可跑、定價 $0.20/$0.80 每百萬 token，但獨立測出的綜合指數仍遠落後官方拿來類比的 DeepSeek V4.1 Flash"
tldr: "Mi:dm K 3.0 Pro（KT）：120B 總參數僅 12B 活躍的 MoE 模型，號稱單張 Nvidia B200 可跑、比同級對手省最多 80% 運算資源，定價 input $0.20／output $0.80 每百萬 token、262,144 tokens context；但 Artificial Analysis 獨立測出的 AA Intelligence Index v5.0.1 只有 10.6，遠低於官方拿來對照的 DeepSeek V4.1 Flash（32.6）。"
series:
  name: "AI Model Tracker"
  order: 118
glossary:
  - term: "Mi:dm"
    def: "KT（韓國電信）自主研發的韓語大型語言模型家族，名稱取自韓文「믿음」（信任）"
---

> :globe: [English version](/posts/daily/2026-12-01-model-kt-midm-k-3-0-pro-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `kt/midm-k-3.0-pro` |
| 廠商 | KT（Korea Telecom，韓國電信） |
| 參數量 | 120B 總參數、12B 活躍（MoE） |
| Context Window | 262,144 tokens |
| Input 定價 (USD/1M tokens) | $0.20 |
| Output 定價 (USD/1M tokens) | $0.80 |
| 開源 | 否（僅 Token Factory／OpenRouter 提供 preview API；KT 表示正式版與技術報告將於 2026 年底前發布） |
| 發布日 | 2026-11-30 |
| 官方公告 | [KT 公告轉述（Seoul Economic Daily）](https://en.sedaily.com/business/2026/11/30/kt-unveils-midm-k-30-pro-cutting-compute-use-by-up-to-80) |
| 家族 | Mi:dm（믿:음）K 系列 |

## 能力亮點

- 120B 總參數僅啟用 12B（MoE 架構），KT 宣稱可在單張 Nvidia B200 運作，比同級對手省最多 80% 運算資源
- 採用自稱「MOPD」（multi-teacher on-policy distillation）的訓練法，把多個教師模型的強項蒸餾進同一個模型，取代上一代單純的監督式微調流程
- 官方宣稱在 Artificial Analysis 的 AAII v5 索引中，HLE-Diamond、Terminal-Bench 4.0、AutomationBench-AA 三項贏過「同等級」Nvidia 模型——但對照對象未具名，也沒有附上分數
- 定價 $0.20／$0.80 每百萬 token，比 DeepSeek V4.1 Flash 的 $0.30／$1.20 便宜，blended 價格只要對手約三分之二

## Benchmark 表現

| Benchmark | Mi:dm K 3.0 Pro（獨立測試） | 前代 Mi:dm K 2.5 Pro | 競品參考 |
|---|---|---|---|
| AA Intelligence Index v5.0.1（綜合） | 10.6 | 16.4（舊版 AAII，難度不同僅供參考） | DeepSeek V4.1 Flash 32.6 |
| HLE-Diamond (AA) | 10.6% | 7.7%（Humanity's Last Exam Text-Only，非同一子測驗） | — |
| FrontierCode 2.0 (AA，程式碼) | 2.2% | — | DeepSeek V4.1 Flash（non-reasoning）28.2% |
| AutomationBench-AA（多步驟工具自動化） | 20.3% | — | — |
| GPQA-Diamond（KT 官方宣稱打平 DeepSeek 4.1 Flash） | 未附獨立分數 | 70.1% | — |

以上獨立分數均來自 Artificial Analysis（經 BenchLeader 彙整）；KT 自家公告沒有附上任何具體分數，只說「打平或贏過同等級模型」。AA Intelligence Index 在 K 2.5 Pro 測試時用的是較舊版本，難度基準不同，兩代分數不能直接相減看進退步。

## 與前代/競品比較

KT 這次公告的核心敘事是「參數效率」：120B 總參數、12B 活躍的 MoE 設計讓模型能塞進一張 B200，KT 的說法是只用對手一半到六分之一的參數量，就能打平或贏過對手。問題是，這個「同等級競品」從頭到尾沒有具名，公告裡也沒有附上任何分數，是整份公告裡唯一說不清楚的地方。

獨立測試的落差比敘事更值得注意。Artificial Analysis 測出的 AA Intelligence Index v5.0.1 綜合分數只有 10.6，而 KT 自己拿來類比「表現相近」的 DeepSeek V4.1 Flash，在同一個指數上拿 32.6，差了整整三倍；程式碼能力的落差更明顯，Mi:dm K 3.0 Pro 在 FrontierCode 2.0 只拿 2.2%，DeepSeek V4.1 Flash（non-reasoning 版）則是 28.2%。KT 公告裡強調打平 DeepSeek 4.1 Flash 的三項（HMMT 26、GPQA-Diamond、IFBench），目前都還沒有獨立分數可以核對。

定價上 Mi:dm K 3.0 Pro 確實有優勢：$0.20／$0.80（blended $0.35）比 DeepSeek V4.1 Flash 的 $0.30／$1.20 便宜。往前比，上一代 Mi:dm K 2.5 Pro 在 GPQA-Diamond 拿到 70.1%、AIME 2025 拿到 76.7%，這類「中型模型」指標其實不差；K 3.0 Pro 目前還沒有同一套獨立測驗可以直接比對進退步幅度，這是它最大的驗證缺口，也是本次公告最該被打上問號的地方。

## 對 Agent 開發的意義

如果你在做需要符合韓國資料主權規範、而且想用單張 GPU 部署推理服務的企業 Agent：Mi:dm K 3.0 Pro 的 120B/12B MoE 設計搭配 KT Token Factory 與 Agentic On 平台的整合，是目前少數能同時滿足「本地可控」與「成本可控」的選項，定價也比同類開源模型便宜。

如果你在做高難度 agentic coding（需要 Terminal-Bench、FrontierCode 等級的表現）：目前獨立測出的個位數百分比分數，代表它還扛不起重度 coding agent 的工作，應該先用 DeepSeek V4.1 Flash 或其他已有獨立高分驗證的模型頂著，等 KT 的技術報告和更多第三方分數出來再評估要不要換。

不適合：需要跨語言、跨地區大規模部署，而且重視第三方公開評測透明度的場景——KT 目前的公告策略是強調「打平」而非公布具體分數，選型前最好等年底技術報告與更多獨立評測結果出來再做決定。

## 今日收穫

官方公告強調的「打平」或「贏過」常常只挑了幾個子項，甚至不具名對照對象；這次 KT 用「同等級 Nvidia 模型」當基準卻不給分數，真正可查證的獨立測試（Artificial Analysis）顯示綜合指數落後它自己拿來類比的 DeepSeek V4.1 Flash 將近三倍。讀模型公告時，「打平」這個詞本身不構成證據，要先查有沒有獨立來源能核對原始分數，再決定要不要採信。

## 參考資料

- [KT Unveils Mi:dm K 3.0 Pro, Cutting Compute Use by Up to 80%（Seoul Economic Daily）](https://en.sedaily.com/business/2026/11/30/kt-unveils-midm-k-30-pro-cutting-compute-use-by-up-to-80)
- [KT Unveils AI Model 'Mi:dm K 3.0 Pro' ... 'Top-Tier in South Korea'（Financial News）](https://en.fnnews.com/news/202611300908460812)
- [KT Releases Full Version of AI Model Mi:dm K 3.0 Pro（The Elec）](https://www.thelec.net/news/articleView.html?idxno=16006)
- [KT unveils Mi:dm K 3.0 Pro, a 120B-parameter model that runs on one Nvidia B200（MLQ.ai）](https://mlq.ai/news/kt-unveils-midm-k-30-pro-a-120b-parameter-model-that-runs-on-one-nvidia-b200/)
- [Mi:dm K 3.0 Pro — API Pricing & Providers（OpenRouter）](https://openrouter.ai/kt/midm-k-3.0-pro)
- [Mi:dm K 3.0 Pro benchmarks & pricing（BenchLeader）](https://www.benchleader.com/models/midm-k-3-0-pro)
- [DeepSeek V4.1 Flash 1017 benchmarks（BenchLeader）](https://benchleader.com/models/deepseek-v4-1-flash-1017)
- [Mi:dm K 2.5 Pro Benchmarks, Price & Specs（TrustTheBench）](https://trustthebench.com/models/korea-telecom-mi-dm-k-2-5-pro)
