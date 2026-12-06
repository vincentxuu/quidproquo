---
title: "模型卡｜DeepSeekMath-V2"
date: 2026-11-30
category: daily
type: digest
tags: [ai-agent, model-release, daily, deepseek, model-family-deepseekmath]
lang: zh-TW
description: "DeepSeek 用「訓練一個會抓自己漏洞的驗證器」取代單純答對獎勵，讓 685B 的 DeepSeekMath-V2 在 Putnam 2024 拿下 118/120（超過當年人類最高分 90），IMO 2025、CMO 2024 均達金牌等級，Apache 2.0 開源"
tldr: "DeepSeekMath-V2：685B 參數、基於 DeepSeek-V3.2-Exp-Base，核心是訓練 LLM 驗證器當 RL 獎勵模型讓生成器自我抓漏洞；Putnam 2024 118/120 分（人類最高 90 分）、IMO 2025 解出 5/6 題、CMO 2024 解出 4 題加 1 題部分給分，均達金牌等級，Apache 2.0 開源權重、無官方 API。"
series:
  name: "AI Model Tracker"
  order: 117
glossary:
  - term: "DeepSeekMath"
    def: "DeepSeek 專注數學推理與定理證明的模型子系列（V1 聚焦一般數學競賽，V2 轉向自我驗證式證明）"
  - term: "self-verification（自我驗證）"
    def: "讓模型訓練出一個驗證器來評估自己生成內容的正確性，再用驗證結果當強化學習獎勵訊號，而非只看最終答案對不對"
---

> :globe: [English version](/posts/daily/2026-11-30-model-deepseek-deepseekmath-v2-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `deepseek-ai/DeepSeek-Math-V2`（研究用開源權重，非商用 API model ID） |
| 廠商 | DeepSeek |
| 參數量 | 685B（MoE，基於 DeepSeek-V3.2-Exp-Base 繼續訓練） |
| Context Window | 128K tokens（繼承自 DeepSeek-V3.2-Exp-Base；處理 IMO／CMO 等高難度題目時靠多輪 proof refinement 累積推理，不是單次更長 context） |
| Input 定價 (USD/1M tokens) | 無官方 API（僅開源權重，透過 HuggingFace／GitHub 下載自行部署） |
| Output 定價 (USD/1M tokens) | 同上 |
| 開源 | 是（Apache 2.0） |
| 發布日 | 2026-11-27 |
| 官方公告 | [DeepSeek-Math-V2（GitHub）](https://github.com/deepseek-ai/DeepSeek-Math-V2) |
| HuggingFace | [deepseek-ai/DeepSeek-Math-V2](https://huggingface.co/deepseek-ai/DeepSeek-Math-V2) |
| 家族 | DeepSeekMath（V1 → V2） |

## 能力亮點

- Putnam 2024（大學數學競賽）拿下 118/120 分，超過該年人類最高分 90 分，120 題中 11 題完全解出、1 題僅有小瑕疵
- IMO 2025 六題解出五題，CMO 2024（中國數學奧林匹克）六題解出四題再加一題部分給分，兩項比賽均達金牌等級成績
- 核心方法不是「答案對就給獎勵」，而是先訓練一個 LLM 驗證器當 RL 的 reward model，再讓證明生成器在定稿前自己找出並修正邏輯漏洞
- 驗證器本身會隨生成器變強而持續升級：用「對驗證結果做meta驗證」的方式自動標註過去難以判定的證明，不完全依賴人工標註

## Benchmark 表現

| Benchmark | 分數 | 對照基準 | 競品最強 |
|---|---|---|---|
| Putnam 2024 | 118/120（98.3%） | 2024 年人類最高分 90/120 | 未見其他 LLM 公開挑戰同等分數 |
| IMO 2025 | 5/6 題（金牌等級） | DeepSeekMath V1 未挑戰此賽事 | Google Gemini Deep Think 同為 5/6 題、35/42 分，2025 年由 IMO 官方認證金牌 |
| CMO 2024 | 4 題 + 1 題部分給分（金牌等級） | 同上 | 未見其他 LLM 公開成績 |

以上均為 DeepSeek 官方自行依評分準則評估，**未經 IMO／CMO／Putnam 官方賽事裁判認證**；Gemini Deep Think 的 5/6 題、35/42 分是 2025 年由 IMO 官方裁判在 4.5 小時競賽時限內實際認證的金牌成績，兩者不是同一套評測條件。此外論文另外指出，在內部 CNML 等級題目的一次性生成評測中，DeepSeekMath-V2 全面超越 GPT-5-Thinking-High 與 Gemini 2.5 Pro，但該部分僅以圖表呈現相對高低，未附精確分數。

## 與前代/競品比較

跟 Google DeepMind 的 Gemini Deep Think 比，兩者在 IMO 2025 都解出 5/6 題、達金牌等級，但做法和認證方式不同：Gemini Deep Think 是在官方 4.5 小時競賽時限內、以單次推理產生解答，並由 IMO 裁判依學生評分標準正式認證；DeepSeekMath-V2 用的是不受時限、可重複搜尋的高算力流程（每題先生成 64 份候選證明、各配 64 次驗證分析，最多迭代 16 輪，挑出通過全部驗證的證明），由 DeepSeek 自己的專家按官方評分準則複核，不是正式賽事認證。換句話說，兩者都拿到「金牌等級分數」，但背後的算力預算和認證嚴謹度完全不同。

跟字節跳動的 Seed-Prover 比，兩者同樣在 IMO 2025 解出 5/6 題，論文作者認為差異在於 Seed-Prover 針對定理證明做了額外的推理元件優化，而 DeepSeekMath-V2 的強項是沒有特別為證明任務調整自然語言推理能力本身，純粹靠「驗證器引導生成」這個訓練方法取勝。

這次釋出延續 DeepSeek 一貫策略：用 Apache 2.0 完整開源 685B 權重，沒有對應的商用 API 或定價頁——跟 Gemini Deep Think 目前只對受信測試者和 Google AI Ultra 訂閱戶開放形成對比，等於把一個金牌等級的數學推理方法直接交給社群重現與檢驗。

## 對 Agent 開發的意義

這篇論文真正可遷移的不是「數學分數」，而是「驗證器當獎勵模型」這個訓練模式：多數推理模型現在的強化學習獎勵只看最終答案對不對，但很多 agent 任務（像多步驟的程式修改、金融試算、合約條款比對）根本沒有單一「正確答案」可以比對，只能靠「這一步的推理或輸出站不站得住腳」來判斷。DeepSeekMath-V2 的做法是先練出一個能抓出自己推理漏洞的驗證器，再用這個驗證器的打分當 RL 訊號訓練生成器——而且驗證器會隨生成器變強持續用「meta 驗證」自動標註更難判定的案例，避免人工標註跟不上模型進度。

- 如果你在做需要嚴謹多步驟正確性檢查的 agent（像自動生成並檢驗形式化證明、財務試算邏輯、法規條款比對）：可以參考這套「生成器＋驗證器，規模化驗證運算，再把驗證結果餵回去練更強驗證器」的流程，權重與方法都是 Apache 2.0 公開的
- 如果你在做長時間跑、中途不回報的 agent：這裡示範了「不受時間限制、重複搜尋到驗證全過關才停」的策略（64 份候選 × 最多 16 輪迭代），跟一般 agent 要求「一次推理就要對」的限制很不一樣，值得想清楚你的場景是否也能用算力換正確率
- 不適合：這不是聊天或工具呼叫用的通用模型，沒有展示 function calling／tool use 能力；高算力搜尋流程又貴又慢，不適合即時互動或低延遲的生產環境；也沒有官方 API，要用就得自己部署 685B 權重

## 今日收穫

DeepSeekMath-V2 最有意思的地方，不是模型解出了幾題奧賽題，而是它處理了一個容易被忽略的問題：當生成器變強，驗證器會不會跟不上？多數「LLM 當裁判」的設計都假設裁判品質固定，但如果生成器進步了，裁判也要跟著進步，否則裁判會變成天花板。DeepSeek 的解法是讓驗證器自己標註「過去難以判定」的案例去訓練更強的驗證器——這提醒我任何把 LLM 當驗證器／裁判用在 agent pipeline 裡的設計，都該問一句：這個裁判會不會跟著被評審的模型一起變強，還是會被拋在後面？

## 參考資料

- [DeepSeek-Math-V2（GitHub 官方倉庫）](https://github.com/deepseek-ai/DeepSeek-Math-V2)
- [deepseek-ai/DeepSeek-Math-V2（Hugging Face 模型卡）](https://huggingface.co/deepseek-ai/DeepSeek-Math-V2)
- [DeepSeekMath-V2: Towards Self-Verifiable Mathematical Reasoning（arXiv 論文）](https://arxiv.org/html/2511.22570)
- [DeepseekMath-V2 is Deepseek's latest attempt to pop the US AI bubble（The Decoder）](https://the-decoder.com/deepseekmath-v2-is-deepseeks-latest-attempt-to-pop-the-us-ai-bubble)
- [Advanced version of Gemini with Deep Think officially achieves gold-medal standard at the International Mathematical Olympiad（Google DeepMind 官方部落格）](https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad)
