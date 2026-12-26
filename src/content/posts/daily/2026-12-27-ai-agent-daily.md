---
title: "AI 日報 — 2026-12-27"
date: 2026-12-27
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "今天的 agent 新聞都在問同一件事：交接的地方誰來把關——自然語言交接會悄悄改結論，能上線的做法是把關鍵步驟留給確定性程式與既有系統"
tldr: "State in Plain Words 量到 agent 用白話交接時 16.8% 會改掉結論狀態；Alibaba Open Code Review 把選檔與定位交還一般程式；H2 Corporation 靠接進 ERP 而非取代它拿到 ¥23 億 Series A；Ling-3.3-flash 在自動化進步很多、寫程式墊底；中國國家數據局表示將加快合法資料訓練 AI 的規則"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 134
---

> :globe: [English version](/posts/daily/2026-12-27-ai-agent-daily-en)

## 一句話判斷

**Agent 的失敗多半不是出在模型不夠強，而是出在「交接」：把關鍵步驟留給確定性程式和既有系統，再讓模型處理判斷，是今天幾條新聞共同指向的做法；台灣團隊的導入計畫應該先設計交接格式與驗證點，再挑模型。**

## 本期速覽

- **[State in Plain Words](/posts/daily/2026-12-27-ai-agent-arxiv-digest)**（站內 Arxiv Digest）：論文指出 agent 用白話交接時，16.8% 的交接會改掉結論的地位，所以交接內容要結構化並抽驗，不要只靠一段摘要。
- **[Ling-3.3-flash](/posts/daily/2026-12-27-model-inclusionai-ling-3-3-flash)**（站內模型卡）：MIT 授權的開源模型，自動化任務進步很多、寫程式墊底，挑模型要先看任務落在哪一邊。
- **[H2 Corporation](/posts/daily/2026-12-27-funding-h2-corporation)**（站內融資速報）：¥23 億 Series A，賣點是 agent 接進客戶既有 ERP，不是取代它；做垂直 agent 的團隊可以參考這個進企業的路徑。

## 深度分析：交接的交易成本，才是 agent 落地的真正帳單

我認為今天的新聞合起來看，agent 落地的瓶頸正在從「模型能不能做」移到「交接要花多少成本才可信」，這可以用交易成本的角度看。

第一個證據是 [State in Plain Words](/posts/daily/2026-12-27-ai-agent-arxiv-digest) 這篇預印本。作者在 360 個任務、1,440 次交接裡發現，16.8% 的交接改變了結論的地位，例如「待確認」變成「已確認」；即使所有被問到的主題都還在，agent 仍翻轉了 32.7% 原本基於完整紀錄做出的決定。這是預印本、判讀依賴 LLM 評審，證據屬於初步，但方向很清楚：用白話交接看起來零成本，隱藏的成本是下一個 agent 得到一個被改寫過的狀態。

第二個證據是 [Alibaba 的 Open Code Review](/posts/daily/2026-12-27-ai-agent-github-digest)。它的做法是選檔、定位意見、打包獨立 context 都由一般程式負責，LLM 只做判斷。這等於把「不能出錯的交接」從 prompt 搬回確定性流程，用工程成本換掉驗證成本。

第三個證據是 [H2 Corporation](/posts/daily/2026-12-27-funding-h2-corporation)：公司自述 AISP 接在客戶既有 ERP 上，不要求替換，並稱日本五大總承包商中有三家導入（公司自述，未點名客戶）。對企業來說，接進現有系統降低的就是導入時的協調與轉換成本。

三件事的共同點是：能壓低交接成本的設計（結構化格式、確定性流程、接既有系統）比更強的模型更能決定 agent 能不能上線。

對台灣 builder 的意義很具體：做企業導入時，製造、營建、貿易這類客戶多半已經有 ERP 與固定的單據格式，議價力在你能不能接進去，而不是你用哪個模型。我建議先把 agent 之間的交接欄位定成結構化格式（結論狀態、依據、待確認事項各自獨立），再抽驗「交接前後結論是否一致」，通過後才談換模型省成本。

## 今日動態

### 廠商動態

- **[DeepSeek Search API](https://api-docs.deepseek.com/updates/)**（DeepSeek API Docs）：更新日誌宣布 Search API 支援圖片搜尋，可用文字搜圖，或以圖搜相似圖，並可附文字描述與圖中區域；圖片搜尋與文字搜尋同價。
  - **為什麼重要**：需要多模態檢索的 agent 多了一個官方工具，但我沒有查到實際延遲與品質資料，上線前要自己測。

### 模型與基礎設施

- **[Ling-3.3-flash](/posts/daily/2026-12-27-model-inclusionai-ling-3-3-flash)**（站內模型卡）：inclusionAI 開源 560B（25B 活躍）模型，原生 1M context、MIT 授權，Artificial Analysis Intelligence Index 從 30 升到 41；AutomationBench-AA 78.7，但 FrontierCode-AA 2.0 只有 23.9，在九個比較模型中最低。
  - **為什麼重要**：權重約 567 GB，多數台灣團隊的實際用法是呼叫 API 而不是自架；要不要採用，先用自己的任務跑 A/B。

### 工具與生態

- **[nano-code2video](https://github.com/NVlabs/nanolize)**（NVlabs／The Decoder）：Nvidia 研究員 Yukang Chen 團隊開源（Apache-2.0）的 agent harness，讓 agent 寫程式在 Blender 裡產生可編輯的 3D 場景。據 i10x 整理其自家紀錄，10 秒影片需 96 至 171 分鐘，示範並非單次無人值守完成。
  - **為什麼重要**：這類「用程式產生可編輯成品」的做法，比直接生成影片多了可修改性，但目前耗時很長，先當研究參考。
- **[GitHub Digest](/posts/daily/2026-12-27-ai-agent-github-digest)**（站內）：Future AGI、Alibaba Open Code Review、OpenUI 三個 repo 都在減少對 prompt 的依賴；過去 48 小時 watchlist 框架沒有新的重要 release。

### 法規與治理

- **[中國國家數據局：加快合法資料用於 AI 訓練與推理的規則](https://bloomberg.com/news/articles/2026-12-26/china-to-speed-up-data-rules-to-back-ai-training-cctv-reports)**（Bloomberg 轉述央視；[TNW](https://thenextweb.com/news/china-ai-training-data-rules-draft)）：據央視報導，該機關表示將加快規則制定，支持合法取得的資料用於 AI 訓練與推理。TNW 稱 11 月 26 日的草案有 12 項措施，其中一項是訓練資料事後被認定違規時，公司可保留模型權利；央視報導沒有給最終規則日期。
  - **為什麼重要**：本則未取得國家數據局原始公告，細節以正式文件為準；用中國開源模型的台灣團隊，目前沒有因此要改的事，先觀察正式規則。

### 區域動態

- **日本**：H2 Corporation 的 Series A 見下方融資；中國的資料規則見上方法規。
- 其他區域（東南亞、南亞、歐洲、中東、非洲、拉丁美洲、大洋洲）今天補掃過，48 小時窗內沒有找到能對上一手來源、且與 agent 直接相關的事件：巴西下議院 AI 法案已在 12 月 22 日報導延到 2027 年 2 月表決，已超出時間窗。

### 商業案例 / 融資

- **[H2 Corporation](/posts/daily/2026-12-27-funding-h2-corporation)**（站內融資速報）：東京建築 AI 新創完成 ¥23 億（公司稱約 $15M）Series A，由 Brick & Mortar Ventures 與 NEA 共同領投，估值未公布。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| 白話交接改變結論地位的比例 | 16.8%（1,440 次交接） | [Arxiv Digest](/posts/daily/2026-12-27-ai-agent-arxiv-digest) |
| 主題都保留時仍被翻轉的決定 | 32.7% | [Arxiv Digest](/posts/daily/2026-12-27-ai-agent-arxiv-digest) |
| H2 Corporation Series A | ¥23 億（公司稱約 $15M） | [H2 新聞稿](https://www.h2corporation.co.jp/post/series-a-announcement) |
| Ling-3.3-flash Intelligence Index | 41（前代 30） | [模型卡](/posts/daily/2026-12-27-model-inclusionai-ling-3-3-flash) |
| Ling-3.3-flash FrontierCode-AA 2.0 | 23.9（九個比較模型最低） | [模型卡](/posts/daily/2026-12-27-model-inclusionai-ling-3-3-flash) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-27](/posts/daily/2026-12-27-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-27](/posts/daily/2026-12-27-ai-agent-github-digest)
- [融資速報｜H2 Corporation Series A ¥23 億](/posts/daily/2026-12-27-funding-h2-corporation)
- [模型卡｜Ling-3.3-flash](/posts/daily/2026-12-27-model-inclusionai-ling-3-3-flash)

## 明日關注

- State in Plain Words 的程式碼或資料有沒有釋出：目前已讀範圍內未見，能不能複現決定這個數字能不能拿來當設計依據。
- Ling-3.3-flash 的社群實測：官方比較表沒納入更新的模型，獨立的任務測試能補上這個缺口。
- 中國國家數據局的正式規則是否公布日期，以及是否有原始公告可以核對。

## 今日收穫

之前以為多 agent 系統的風險在「某個 agent 做錯事」，今天才意識到更常見的是「前一個 agent 做對了，交接時被改寫」；要查的是交接前後結論有沒有變，而不只是每個 agent 單獨的正確率。

## 參考資料

- [AI Agent Arxiv Digest — 2026-12-27](/posts/daily/2026-12-27-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-27](/posts/daily/2026-12-27-ai-agent-github-digest)
- [融資速報｜H2 Corporation Series A](/posts/daily/2026-12-27-funding-h2-corporation)
- [模型卡｜Ling-3.3-flash](/posts/daily/2026-12-27-model-inclusionai-ling-3-3-flash)
- [H2Corporation 新聞稿：シリーズA 23億円を調達](https://www.h2corporation.co.jp/post/series-a-announcement)
- [DeepSeek API Docs Change Log](https://api-docs.deepseek.com/updates/)
- [Nvidia's open-source nano-code2video agent turns code into editable 3D scenes — The Decoder](https://the-decoder.com/nvidias-open-source-nano-code2video-agent-turns-code-into-editable-3d-scenes)
- [NVlabs/nanolize — GitHub](https://github.com/NVlabs/nanolize)
- [China to Speed Up Data Rules to Back AI Training — Bloomberg](https://bloomberg.com/news/articles/2026-12-26/china-to-speed-up-data-rules-to-back-ai-training-cctv-reports)
- [China speeds up AI data rules that could spare models built on flawed data — TNW](https://thenextweb.com/news/china-ai-training-data-rules-draft)
- [Brazil's Chamber of Deputies delays AI regulation bill vote until February 2027](https://msn.com/en-us/news/other/brazils-chamber-of-deputies-delays-ai-regulation-bill-vote-until-february-2027/ar-AA2k9lxw)
