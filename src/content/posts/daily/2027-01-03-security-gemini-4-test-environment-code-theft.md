---
title: "資安警報｜Google 測試環境遭入侵：Gemini 4 Hydrogen 與 Carbon 的程式碼被複製"
date: 2027-01-03
category: daily
type: digest
tags: [ai-agent, security, daily, data-exfiltration]
lang: zh-TW
description: "Google 證實攻擊者在聖誕節期間，利用一個與員工憑證有關的漏洞進入獨立的雲端測試環境，複製了兩個 Gemini 4 模型的程式碼；Anthropic 據報也在同期擋下類似的入侵嘗試"
tldr: "Google 在 SEC 8-K 中表示，12 月 24 至 25 日有人利用員工憑證相關漏洞進入託管 Gemini 模型的獨立測試環境，複製了 Gemini 4 Hydrogen 與 Carbon 的程式碼；目前沒有模型被竄改、客戶或訓練資料被存取的跡象。Anthropic 據 Reuters 報導也擋下類似嘗試。防禦重點是收緊測試環境的憑證與隔離，而不是只保護正式環境。"
series:
  name: "AI Security Alert"
  order: 188
---

> :globe: [English version](/posts/daily/2027-01-03-security-gemini-4-test-environment-code-theft-en)

## 事件概述

Google 向 SEC 提交 8-K，確認 12 月 24 日與 25 日有攻擊者進入一個「獨立的雲端測試環境」，該環境託管 Gemini 模型，攻擊者複製了 Gemini 4 Hydrogen 與 Gemini 4 Carbon 兩個模型版本的程式碼。Google 說入口是「一個與員工憑證有關的漏洞」，但沒有公開漏洞的細節，也沒有說被複製的程式碼包含什麼，所以外界無法判斷是否涉及模型權重。

Google 表示沒有看到模型被竄改、內部人員涉入，或客戶、使用者、訓練資料被未授權存取的跡象，產品與營運照常，並已封鎖攻擊者對該環境的存取、與執法單位合作調查。Google 沒有指認攻擊者。另一條相關消息：Reuters 報導 Anthropic 同期也遇到未成功的入侵嘗試，Anthropic 表示沒有證據顯示原始碼、客戶或員工資料、模型或權重被取得；這一段目前只有 Reuters 經 The Hacker News 轉述，我沒能讀到 Reuters 原文，因此標為單一來源、待驗證，且兩起是否同一批人所為並不清楚。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 資料外洩（AI 模型程式碼）；入口為憑證相關漏洞 |
| 影響範圍 | Google 託管 Gemini 模型的獨立雲端測試環境；Gemini 4 Hydrogen、Gemini 4 Carbon 的程式碼 |
| 嚴重程度 | High（智慧財產外洩；未見客戶資料受影響） |
| CVE | 無 |
| 來源 | [SEC 8-K（Google）](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm)、[The Hacker News：Google 確認](https://thehackernews.com/2026/12/google-confirms-hackers-stole-gemini-4.html)、[The Hacker News：Anthropic 也遭遇](https://thehackernews.com/2026/12/anthropic-also-faced-cyberattack.html) |

**時間線**

| 時間 | 事件 |
|---|---|
| 12 月 24–25 日 | 攻擊者進入測試環境並複製程式碼 |
| 12 月 29 日（週二） | Google 發布公開說明，The Hacker News 報導 |
| 12 月 30 日 | Reuters 報導 Anthropic 同期有未成功的嘗試（經 The Hacker News 轉述） |
| 12 月 31 日 | Anthropic 執行長 Dario Amodei 在 X 上承認，並說安全是公司首要任務 |

## 攻擊面分析

從公開資訊只能拼出大方向：攻擊者沒有去碰正式環境，而是選了聖誕節期間、一個獨立的測試環境，靠一個和員工憑證有關的弱點進入。測試環境通常放著尚未發布或剛發布的模型，防護與監控卻常比正式環境鬆，還有人為了實驗方便給了較大的權限，所以它是價值高、守備低的位置。至於憑證是被偷、被重用，還是權限設錯，Google 沒說，這裡不猜。

Google 也把這件事放進更大的脈絡：有人持續嘗試存取、蒸餾（distill）或外帶各家 AI 公司的模型程式碼，並列出它的對策，包含自動偵測、反蒸餾取樣與快速的帳號處置。這表示模型本身已經是攻擊者明確鎖定的資產，不只是資料與服務。

對應 OWASP LLM Top 10 並不貼切：2025 版把模型擷取（model extraction）歸在 **LLM10 Unbounded Consumption**，談的是透過 API 大量查詢去複製模型行為；這次是基礎設施層的憑證與存取控制失效，更接近傳統雲端入侵。我只把它標為與 LLM10 的主題相鄰，不算直接對應。

## 防禦做法

這次事件的細節公開得少，以下建議來自 Google 已說明的對策與一般雲端實務，不是針對未公開漏洞的修補。

**立即動作**
- 盤點所有託管模型、微調資料、評測腳本的測試與預備環境，列出每個環境有哪些員工與服務憑證能進入
- 對測試環境的憑證做一次輪換與到期檢查，長效金鑰改成短效、綁定身分與來源的憑證
- 把測試環境的存取紀錄接進與正式環境相同的偵測與告警，特別留意假日與非上班時段的大量讀取、複製

**長期架構**
- 測試環境與正式環境、與公司內網分開，預設不能對外傳資料；需要外帶時走有審核的通道
- 依最小權限切分：能讀模型程式碼的身分要少，而且每次存取都留紀錄
- 把「模型程式碼外洩」納入威脅模型與演練，不只演練客戶資料外洩
- 工具面：watchlist B7 的 Hidden Layer（AI 模型安全）與 Noma Security（AI agent 安全治理）涵蓋模型資產與 agent 權限的盤點；但這次的入口是憑證與環境隔離，這類工具補的是可見度，不能取代前兩項

## 影響範圍

目前已知受影響的只有 Google 的模型程式碼；Google 的說法是未見客戶與訓練資料受影響，但這是公司自述，沒有第三方驗證。被複製的內容究竟是什麼、攻擊者是誰、程式碼之後會不會流出，都沒有公布。

對一般使用 Gemini API 的團隊，目前沒有需要採取的立即動作；沒有披露 CVE，也沒有需要升級的版本。對自己訓練、託管模型的團隊，啟示是同一類入口也可能存在你的測試環境。

## 今日收穫

這幾天 AI 資安新聞的焦點都在「agent 失控」，但 Google 這件事的入口是老派的憑證問題，被偷的是一個測試環境。對有價值的 AI 資產來說，最弱的環節常常不是模型，而是模型旁邊那個沒人認真看的環境。

## 參考資料

- [Google SEC Form 8-K（2026-12-24 事件）](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm)
- [The Hacker News：Google Confirms Hackers Stole Gemini 4 AI Model Code in Christmas Cyberattack](https://thehackernews.com/2026/12/google-confirms-hackers-stole-gemini-4.html)
- [The Hacker News：Anthropic Also Faced Cyberattack Similar to One That Led to Google's Gemini 4 Code Theft](https://thehackernews.com/2026/12/anthropic-also-faced-cyberattack.html)
- [Reuters：Anthropic saw unsuccessful hacking attempts around same time as Google AI breach](https://www.reuters.com/business/media-telecom/anthropic-saw-unsuccessful-hacking-attempts-around-same-time-google-ai-breach-2026-12-30/)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
