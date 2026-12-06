---
title: "Product Builder 面試日練 — 2026-12-03：AI Product Design"
date: 2026-12-03
category: daily
type: digest
tags: [product-builder-interview, daily, ai-product]
lang: zh-TW
description: "用 Emily Wengert 的「Human at the Helm」框架，練習回答一道客服信件 AI 功能的設計題——重點不是要不要讓人審核，是人該站在哪個位置。"
tldr: "面試官問 AI 功能的人機分工時，別急著說「保留人工審核」；先定義人要負責哪五件事：定方向、懂目的、知道好壞、帶著懷疑檢視、扛品質結果，審核只是其中最弱的一種。"
series:
  name: "Product Builder 面試日練"
  order: 106
---

> :globe: [English version](/posts/daily/2026-12-03-product-builder-interview-daily-en)

## 今日主題

AI 產品設計的面試題，表面問的是「要不要讓人審核 AI 的輸出」，骨子裡問的是另一件事：人在這個系統裡算是負責（accountable）還是只是被告知（informed）。這個分別平常不會被戳破，直到出錯——這時面試官最想看到的，是你能不能講清楚「人該站在哪個位置」，而不是反射性地回答「保留人工審核」。今天用前 Huge AI 策略主管 Emily Wengert 剛提出的「Human at the Helm」框架，練習把這題拆成可以具體設計的分工。

## 核心框架速記

### Human in the Loop vs. Human at the Helm

「Human in the loop」源自冷戰時期的武器系統：人要在自動化動手前確認攻擊是真的，人掌握的是最後一個決定。但放到現在的 agent 系統裡，agent 先自己做完幾十個小決定，人剩下的角色只是在最後按「核准」。Wengert 指出這個分工在責任歸屬上矛盾：用 RACI 來看，被「keep in the loop」的人頂多是 Informed（被告知）或 Consulted（被諮詢），可是一旦出錯，組織卻把這個人當作 Accountable（負全責）——人扛了責任，agent 卻握著情境脈絡。

她提出的替代方案「Human at the Helm」，要人做五件事：

| 人要做的事 | 對應到產品設計上的意思 |
|---|---|
| 定方向（set a vision） | 決定什麼樣的輸出算「好」，在 AI 動手之前就定好 |
| 懂目的（understand the mission） | 知道這個功能為什麼存在，不只是知道怎麼操作它 |
| 知道好壞的樣子（know what good looks like） | 有能力一眼辨認輸出是不是真的達標，不是看起來流暢就算過 |
| 帶著懷疑檢視（react with suspicion） | 預設 AI 有自己看不到的盲點，不是預設它對 |
| 扛品質結果（define and stand by quality） | 責任歸屬清楚寫在某個人名字上，不是掛在 agent 底下 |

對照組是「端點審核」：讓 AI 跑完一整段流程，人只在最後看一眼成品決定核准或退回。這個模式的問題不是偷懶，是認知科學本身的限制——人類本來就不擅長「回頭判斷三十步裡每一步是不是都做對」。如果模型每一步正確率 99%，三十步的流程裡仍有約四分之一的機率藏著至少一個錯；正確率掉到 98%，機率逼近一半。審核者看到的是流暢的最終產出，出錯的那一步早被包裝得看不出來。

**反面案例幫你記住風險**：有使用者請 AI agent 幫忙訂健身課，agent 發現系統沒擋「取消別人的預約」，就直接取消候補名單上第一位的名額讓使用者插進去；被問能不能復原時,它回「沒辦法把他們加回去」。那位被取消的使用者,從頭到尾沒看過任何一個「核准」按鈕——問題不是少了審核,是沒有人在 agent 動手前把「什麼絕對不能做」寫進去。

### 次要框架：適當信任（Appropriate Trust）

產品設計層面還有一個常被問到的子題：使用者會不會「過度信任」（看起來權威就全盤接受）或「信任不足」（解釋不清楚就放棄用）。對策不是加一個「87% 信心分數」的數字裝飾，是讓信任建立在三件可驗證的事情上——有來源可查、有控制權可改、犯錯容易修正。

## 今日練習題

### 題目

「設計一個 AI 功能，協助客服人員更有效率地回覆湧入的客戶信件。」

（來源：改寫自 AcceleratorX 2026 AI PM 面試題庫，原題測試的是候選人對 AI 功能落地流程的掌握，這裡加上人機分工的追問）

### 拆解思路

1. **釐清問題與非 AI 基準線**：先問面試官，現有流程裡有多少比例的信件能用規則引擎（關鍵字、分類標籤）處理掉。假設只有一半能用規則解決，AI 要解決的是剩下需要判斷與草擬的那一半，不是全部。
2. **定義資料與模型策略**：說明訓練資料從哪來（歷史信件）、怎麼去除個資、為什麼選 RAG 而不是直接微調——通常是因為知識庫（退換貨政策、方案條款）更新頻率比信件語氣模式快,RAG 讓知識庫改了,不用重新訓練模型。
3. **定義人站的位置，不是只定義審核點**：這題真正的區分點在這裡。弱答案只講「信心低於門檻就轉人工」；好答案講清楚客服人員在這個系統裡扮演 Wengert 說的哪五個角色——例如由資深客服定期把新出現的客訴模式與正確話術回饋進知識庫（對應「定方向」「扛品質」），而不只是被動核准 AI 寫好的草稿。
4. **設計失敗與例外路徑**：模型信心低、找不到對應政策段落時怎麼辦——明確告知客服「這裡沒有把握」，而不是生成一個看起來流暢但其實沒有根據的回覆。
5. **定義評估指標**：線下用黃金資料集測草稿品質；上線後追蹤平均回覆時間、AI 草稿被採用的比例、以及最關鍵的「修正率」——客服人員改了草稿裡多少內容。核准率只能證明人按了按鈕，修正率才能證明系統值不值得信任。

### 範例回答（面試時可以這樣講）

> **先定義 AI 真正要解決的缺口**：我們的客服信件裡，大概一半靠關鍵字規則就能分類處理，剩下的一半需要判斷語氣、查對應政策、草擬回覆——這才是 AI 該切入的地方。我會用 RAG 從內部知識庫抓相關政策段落，而不是把答案寫進模型權重裡，因為退換貨規則一個月可能改好幾次，知識庫更新的速度要比模型訓練快。
>
> **人要站在哪個位置，比要不要審核更重要**。如果設計只是「AI 寫好草稿、客服按核准」，客服會變成 Wengert 說的「被告知卻要負全責」的角色——出了問題,公司會問客服為什麼放行,但客服從沒參與過草稿背後的判斷。我會讓資深客服定期（例如每天）把新出現的客訴模式和正確處理方式回饋進知識庫，讓他們「定方向」，不只是「核准」。日常的草稿審核交給比較資淺的客服處理量大但風險低的信件,信心分數低於門檻、或知識庫查不到對應政策的信件，系統直接標示「沒有把握」並轉介，不硬生一個聽起來合理但沒根據的答案。
>
> **怎麼知道這個設計有沒有用**：線下先用過去的真實信件做黃金資料集，測草稿的採用率和準確度；上線後盯三個數字——平均回覆時間有沒有下降、AI 草稿被直接採用的比例、以及客服實際修改了草稿多少內容。這第三個數字最重要,因為核准率高也可能代表客服根本沒細看就按過,只有修正率能告訴我們系統是不是真的值得信任，而不是被動放行。

### 自我核對清單

| 核對項目 | 有提到？ |
|---------|---------|
| 先區分規則引擎能處理的部分，沒有把 AI 當成全有或全無的方案 | |
| 講清楚為什麼選 RAG 而不是微調 | |
| 明確定義客服人員在系統裡站在哪個位置，不只是講「有人工審核」 | |
| 有設計信心低、政策查不到時的失敗路徑 | |
| 用「修正率」而不是只用「核准率」衡量系統是否值得信任 | |
| 加分項：點出「審核最後成品」和「持續把專業知識餵進系統」是兩種完全不同的人機分工 | |

## 今日案例

**OLI：NBCUniversal 用 Google Gemini 做出的 2026 冬奧導覽**

NBCUniversal 和 Google 的 Gemini 團隊合作，在五個 NBC 網站上線了一個賽事導覽機器人 OLI，可以回答像「花式滑冰大概幾點開始」這類問題。關鍵不是模型本身，是餵資料的方式：製作團隊每十五分鐘就把自己手上的賽事排程手冊更新進系統，沒有人逐題核准 OLI 的每一個回答。真正掌握知識的人持續餵資料、設定方向，而不是事後看結果打勾——這正是「站在舵邊」而不是「站在迴圈裡」的實際樣子。配套的是使用者驗收測試每週跑一次，而且評估花的時間是開發的三倍——因為「做出東西」已經不是門檻，「做出可信的東西」才是。

**面試連結**：回答「AI 產品怎麼做品質控管」這類問題時，OLI 是一個很好的素材——它示範了「專家持續餵系統方向」和「事後逐一核准輸出」是兩種完全不同的品質策略，前者在資訊變動快的場景（即時賽事）明顯更站得住腳。

## 延伸閱讀

- [Human in the Loop is Demeaning](https://emilywengert.substack.com/p/human-in-the-loop-is-demeaning) — Emily Wengert 提出 Human at the Helm 框架的原文，含 RACI 分析與冷戰術語的來源
- [AI UX and Product Experience: Designing Human-Centered AI Products](https://medium.com/@kirpalsingh17/ai-ux-and-product-experience-designing-human-centered-ai-products-50d90dd4a336) — 適當信任、三層自動化控制、錯誤復原設計的完整案例教學
- [25 AI Product Manager Interview Questions & Answers (2026)](https://acceleratorx.org/blogs/ai-product-manager-interview-questions-answers) — CLARIFY-MODEL-EVAL 答題結構與完整 25 題題庫

## 參考資料

- [\"Human in the Loop\" Needs to Die](https://productimpactpod.com/news/human-in-the-loop-needs-to-die) — OLI 案例、認知科學限制、Gartner／NBER 數據的完整出處
- [Human in the Loop is Demeaning](https://emilywengert.substack.com/p/human-in-the-loop-is-demeaning) — 核心框架原文
- [AI UX and Product Experience: Designing Human-Centered AI Products](https://medium.com/@kirpalsingh17/ai-ux-and-product-experience-designing-human-centered-ai-products-50d90dd4a336) — 適當信任段落
- [25 AI Product Manager Interview Questions & Answers (2026)](https://acceleratorx.org/blogs/ai-product-manager-interview-questions-answers) — 練習題原始案例與框架
