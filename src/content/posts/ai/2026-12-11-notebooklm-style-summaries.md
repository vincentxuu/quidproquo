---
title: "NotebookLM 式摘要：託管生成器、替代品與自建雙人管線"
date: 2026-12-11
type: deep-dive
category: ai
tags: [notebooklm, tts, text-to-speech, gemini]
lang: zh-TW
tldr: "NotebookLM 式摘要的核心是文件進、雙人 podcast 出：lecture-01 實測 25 分鐘台腔雙人對話（程式、軟體、行事曆）；同類託管產品（Podcastify、Jellypod 等）補上改稿、選聲與發布權，開源 Open Notebook 則讓整條管線自架。"
description: "中文聲音製作第八篇：拆解 NotebookLM 匯出的 CS329Z 中文摘要音訊（雙人形態、台腔詞彙、內容結構），盤點同類託管替代品與開源自建方案，及各自的中文支援缺口。"
series:
  name: "中文聲音製作"
  order: 7
draft: false
---

> :globe: [English version](/posts/ai/2026-12-11-notebooklm-style-summaries-en)

這一篇的對象是一支 25 分鐘的 mp3：把 Stanford CS329Z 的課程資料丟進 [NotebookLM](https://notebooklm.google.com)（Google 的來源導向摘要工具），選繁體中文（台灣），生成後下載的雙人 podcast。它和系列前面幾篇的差別不在音色，在產品形態：**你不寫稿、不選聲音、不碰合成參數，系統自己把文件寫成對話台詞、自己演完。**

## lecture-01 拆解：它做了什麼

- **規格**：25.3 分鐘、44.1kHz 單聲道 mp3（48kbps），全檔約 8,500 字，語速約 5.6 字/秒。
- **形態**：男女雙主播一問一答，會互相接話（「對吼」「我靠，這 Agent 完全沒有職場生存法則啊」），不是兩段獨白剪接。
- **語言**：台腔詞彙齊全 — 程式、軟體專案、行事曆、人資、週報，沒有大陸慣用詞彙。
- **內容弧線**：研究發現開場（AI 作業滿分 vs 期末考崩盤）→ 記憶模組為什麼需要（成本、loss in the middle）→ 隱私案例（行事曆被寫進週報）→ 對齊副作用（阿諛奉承）。和本站的 [CS329Z Lecture 01 導讀](/posts/ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems)是同一堂課，但敘事順序完全不同：Kore 版照投影片直線講，這支從故事鉤子切入。

這種「先寫台詞、再演雙人」的生成方式，正是上一篇 Gemini 原生雙人模式的來源：同一個生成脈絡裡兩個聲音輪流，停頓與反應才連得起來。

## 同類替代品地圖

| 類別 | 產品 | 比 NotebookLM 多什麼 | 中文狀態 |
|---|---|---|---|
| 託管 | Podcastify | 文件→episode 的發布流程、腳本編輯 | 英文優先，未驗 |
| 託管 | Jellypod | 逐行改腳本、控制發音與停頓、自訂/複製聲音、發布到自己的 RSS；可匯入 Audio Overview 用自己的聲音重製 | 英文優先，未驗 |
| 託管 | Wondercraft | 品牌節目、時間軸剪輯 | 英文優先，未驗 |
| 託管 | ElevenLabs Studio | 以聲音品質取勝的文件→節目控制 | 英文優先，未驗 |
| 託管 | AudioPod / 1Bit AI | 選聲音、腳本預覽先改再生成、附 show notes | 英文優先，未驗 |
| 自架 | Open Notebook | 開源（MIT）：來源/筆記→1–4 位說話者腳本對話→TTS；18+ AI provider、可接本地模型 | 可接 Gemini 等 provider，中文屬組裝驗證範圍 |
| 自架 | Podcastfy | Python 函式庫：文字/URL/PDF→台詞 JSON→TTS | 需自己串 TTS 端點 |

NotebookLM 的短板也寫在同類比較裡：主播固定、腳本不可改、不能選聲音、免費版無商用授權。替代品的價值主張幾乎全是補這四個洞。

## 自己做一支：NotebookLM 操作步驟（約五分鐘）

1. **新增筆記本，加來源**：上傳 PDF、貼上網頁連結或直接貼文字。生成內容只根據這些來源，來源品質決定摘要品質。
2. **工作室 → 語音摘要 → 自訂**：格式選「摘要（The Brief）」是約兩分鐘的單人短版，先用它試聽整體口音；要 lecture-01 那種完整雙人深掘，選預設的深掘格式（長度約十分鐘以上，依來源量而定）。
3. **自訂提示詞寫聚焦問題**（選填）：例如「重點放在模型能力與系統可靠性的落差，並用課程裡的工具呼叫例子說明」。不填就由系統自由發揮。
4. **語言選「繁體中文（台灣）」**：這是本站 lecture-01 驗證過台腔詞彙（程式、軟體、行事曆）的設定；選其他語言設定，產出就跟著那個語言的慣用詞彙走。
5. **生成並試聽**：面板上直接播放，不滿意就改提示詞重生（舊的版本會留在面板上，可比較）。
6. **下載 MP3**：音訊卡片旁的選單選下載，檔案是單聲道 mp3（lecture-01 為 44.1kHz、48kbps）。拿到檔案後先做兩件事才算完成：轉寫全文掃一次台腔詞彙（程式、軟體、行事曆這類指標詞）、用聲調測試包逐詞人耳驗收——順序和方法見系列總覽。

## 怎麼選

1. **只要快速聽懂一份文件**：NotebookLM 直接用。繁中（台灣）設定下台腔已驗證，零設定。
2. **要能改稿、選聲音、對外發布**：託管替代品（Jellypod/Podcastify），但中文要先用聲調測試包驗一輪 — 這些產品的官方頁面以英文為主，zh-TW 支援沒有公開承諾。
3. **要完全自控（自己的聲音、自己的管線）**：Open Notebook 或本站自建路線（LLM 寫雙人腳本 → Gemini 原生雙人模式生成 → ASR 檢查），代價是額度與維護。

## 限制與評測發現

- lecture-01 只有一支樣本：它的台腔結論只對這次生成成立（提示詞選了繁體中文台灣）。NotebookLM 換提示詞語言是否全線切換口音，站內口音 A/B 研究的結論是：Gemini 3.8 世代幾乎不理語系設定，差異主要由聲音本身決定。
- 託管替代品的比較資訊多來自廠商自己的比較文（Podcastify 的比較文有公開利益揭露），功能對照可信、排名結論要打折。
- 自架路線（Open Notebook）的中文效果取決於你接的 LLM 與 TTS provider，框架本身不保證台腔 — 這也是它和 NotebookLM 的差別：NotebookLM 是成品，Open Notebook 是毛胚。

## 整體來說

NotebookLM 式摘要的本質是「代工」：你付出的代價是控制權（選不了聲音、改不了稿），換到的是零設定與雙人語氣。需要「丟資料就出貨」時它無可替代；需要字字把關時，自建雙人管線才是正解 — 代工幫手分工不能混在一起用。

## 參考資料

- [NotebookLM 官方站](https://notebooklm.google.com)
- [NotebookLM 替代品比較（Podcastify，含利益揭露）](https://podcastify.io/blog/notebooklm-alternatives)
- [Jellypod：NotebookLM 替代方案說明](https://www.jellypod.com/blog/best-notebooklm-alternatives)
- [Open Notebook（開源自架，docs）](https://github.com/lfnovo/open-notebook/blob/main/docs/2-CORE-CONCEPTS/podcasts-explained.md)
- [Stanford CS329Z Lecture 01 導讀](/posts/ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems)
- [設計聲音與雙人模式（系列上一篇）](/posts/ai/2026-12-11-gemini-designed-voices-dialogue)
