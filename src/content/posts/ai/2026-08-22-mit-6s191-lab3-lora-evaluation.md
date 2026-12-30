---
title: "LoRA 微調與 LLM-as-a-Judge 評估｜MIT 6.S191 實驗 3"
date: 2026-08-22
category: ai
type: guide
tags: [mit, ai-course, deep-learning, 6s191]
lang: zh-TW
series:
  name: "MIT 6.S191 導讀"
  order: 13
tldr: "2026 以 LFM2-1.2B 建立 chat template 與生成流程，用 LoRA 做風格調適，再透過 OpenRouter 與 Opik 組合 judge workflow。"
description: "MIT 6.S191 2026 Lab 3 雙語實作指南：執行順序、完成成果、帳號與服務限制。"
draft: false
---

> :globe: [English version](/posts/ai/2026-08-22-mit-6s191-lab3-lora-evaluation-en)

**影片狀態：已查核：官方公開頁未列對應錄影。** [影片來源與說明](#課程影片來源)

[MIT 6.S191 官方 2026 repo](https://github.com/MITDeepLearning/introtodeeplearning/tree/2026/lab3) 的 Lab 3 是 **Lab 3：LoRA 微調與 LLM-as-a-Judge 評估**。以 LFM2-1.2B 建立 chat template 與生成流程，用 LoRA 做風格調適，再透過 OpenRouter 與 Opik 組合 judge workflow。本文固定使用 2026 branch，避免 master 後續更新造成內容漂移。

## 開始前

[官方 2026 README](https://github.com/MITDeepLearning/introtodeeplearning/blob/2026/README.md)指定 Google Colab、Python 3 與 GPU runtime。先複製 notebook 到自己的 Drive，再從頭執行；API key 放在 notebook 的秘密管理介面，不要寫進可分享的 cell 或提交到 Git。

## 建議完成順序

1. 先固定三個 prompts，比較 base model 的輸出
2. 完成 LoRA 設定與訓練，只改 notebook 指定的 TODO
3. 先寫人工 rubric，再決定是否花費 API 額度跑 judge

每次只解一個 TODO。先寫下預期輸入／輸出 shape，再執行 cell；出錯時保存錯誤訊息與修正理由。公開 solution 適合最後核對，不適合一開始照抄。


預期輸出是固定 prompts 的 base／LoRA 模型對照、訓練紀錄，以及依同一 rubric 產生的人工或 judge 分數。常見失敗包括 chat template 與 tokenizer 格式不一致，以及在 rubric 尚未固定前就讓 judge 評分，導致結果無法比較。

## 完成標準

至少留下 notebook 副本、一次可重現的完整執行，以及一段短結論：模型做對了什麼、失敗在哪裡、下一次要改哪個變因。服務儀表板截圖不能取代模型輸出與實驗記錄。

## 限制

這是依賴最多的一份 lab：要 Colab GPU、Comet／Opik 與 OpenRouter key。[官方 Lab 3 notebook](https://github.com/MITDeepLearning/introtodeeplearning/blob/2026/lab3/LLM_Finetuning.ipynb)提醒強 judge 可能付費，免費模型可能受 rate limit；先查當日條款。

## 課程影片來源
2026-11-09 已即時回官方課程頁核對：公開頁只列講次錄影，沒有列出本篇對應的專屬錄影（lab 由官方 GitHub notebook提供）。

課程與錄影入口：

- [mit-6s191 — official course materials and recording index](https://introtodeeplearning.com/2026/index.html)

查核日期：{{course-check}}。

## 更新紀錄

- 2026-10-10：標註影片狀態，核對錄影來源與取得方式。
- 2026-10-10：重查影片狀態。即時核對官方公開頁，仍只列講次錄影，沒有本篇對應的專屬錄影；狀態改為「已查核：官方公開頁未列對應錄影」。
- 2026-11-09：即時重查影片來源，官方頁面與公開頻道的狀態不變，只更新查核日期。
- 2026-12-06：即時重查影片來源。課程首頁已換成 2027 年版，2026 版的連結改指向 2026 封存頁（仍列九講公開錄影）；狀態不變。

## 參考資料

- [MIT 6.S191 2026 課程官網](https://introtodeeplearning.com/2026/index.html)
- [官方 2026 Lab 3 程式與 notebooks](https://github.com/MITDeepLearning/introtodeeplearning/tree/2026/lab3)
- [官方 repository README](https://github.com/MITDeepLearning/introtodeeplearning/blob/2026/README.md)
- 站內：[MIT 6.S191 完整導讀](/posts/ai/2026-08-21-mit-6s191-introduction-to-deep-learning)
