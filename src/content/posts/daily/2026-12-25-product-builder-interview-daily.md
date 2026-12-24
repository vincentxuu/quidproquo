---
title: "Product Builder 面試日練 — 2026-12-25：Growth & Experimentation"
date: 2026-12-25
category: daily
type: digest
tags: [product-builder-interview, daily, growth]
lang: zh-TW
description: "Growth & Experimentation 日練：「新使用者註冊後很多人沒有做第二次」該怎麼診斷與設計實驗。用五步骨架加上實驗設計五要素回答；案例是 Duolingo 把目標鎖定在 Current User Retention Rate，再用排行榜帶動成長。"
tldr: "成長題的答法是先找出漏水的地方再提方案：釐清目標、畫漏斗或迴圈、分群診斷、挑一個實驗、講清楚主指標與護欄。實驗要在上線前寫好假設、樣本量和決策規則，並主動說出偷看結果、新奇效應等陷阱。"
series:
  name: "Product Builder 面試日練"
  order: 128
---

> :globe: [English version](/posts/daily/2026-12-25-product-builder-interview-daily-en)

## 今日主題

今天練 Growth & Experimentation。成長 PM 的面試不是在標準 PM 題後面加一個「指標」環節。AllthingsPM 的整理指出，成長面試只測一件事：能不能把「提高註冊」「改善留存」這種模糊目標，說成漏斗、診斷、一個排好優先序的實驗和一個護欄指標。productinterview.com 也提到，只會背 AARRR 和 A/B 測試工具的人，和完全沒聽過成長的人一樣容易被刷掉，因為面試官真正看的是你能不能設計出「這一輪的產出會變成下一輪的輸入」的迴圈。

## 核心框架速記

### 框架一：五步成長骨架

AllthingsPM 建議所有成長題都用同一條主軸，避免一開口就說「我們做推薦獎勵」：

| 步驟 | 要做的事 |
|------|---------|
| 1. 釐清目標與商業模式 | 「成長」是新使用者、留存、付費轉換還是營收？消費型訂閱和企業工具的「好」差很多 |
| 2. 畫漏斗或迴圈 | 用 AARRR 找漏水處，再問產品是不是靠迴圈成長（一輪的產出餵給下一輪） |
| 3. 診斷漏水處 | 先分群再提假設：新舊使用者、平台、管道、世代、地區、方案 |
| 4. 排一個實驗 | 列三四個點子，用 ICE（影響、信心、容易度）排序；信心要看證據，不是看樂觀 |
| 5. 定義成功與護欄 | 主指標、一個領先指標、一個防止「贏錯方向」的護欄 |

### 框架二：實驗設計五要素

Soreno 的整理指出，一個好的實驗回答依序有五部分：

1. **假設**：這個改動會讓這群人的這個指標改變，原因是什麼。
2. **一個主指標**：事先決定，避免事後挑一個有動的。
3. **護欄指標**：不能變差的指標，例如啟用率上升時的 30 天留存。
4. **樣本量與跑多久**：由基準值、最小想偵測的效果、顯著水準和檢定力決定，看結果之前就要算好。
5. **事先寫好的決策規則**：什麼結果上線、什麼結果放棄。

講完五要素後，主動點名陷阱會加分：**偷看**（每天看結果、一顯著就停，會拉高假陽性）、**新奇效應**（提升在使用者習慣後消失，要看幾週的趨勢）、**樣本比例不符**（分流比例和設定不同，通常是程式錯誤）、**使用者互相影響**（市集或社群產品可能要按市場或群集隨機分組）。

## 今日練習題

### 題目

「一款 AI 音樂 app 的新使用者，第一首歌的產生率很高，但只有 18% 的人在 7 天內做出第二首。你會怎麼診斷、選什麼指標、先做什麼實驗？」（改寫自 AllthingsPM 題庫對 Suno 行動版的提問）

### 拆解思路

1. **釐清問題**：目標是養成習慣（每週創作）還是付費轉換？先假設是習慣，因為題目拿「第二首」當留存訊號。
2. **畫漏斗**：安裝、第一首、試聽與分享、回訪、第二首。漏水在第一首到第二首之間。
3. **分群診斷**：這 82% 有沒有分享第一首？有沒有碰到免費額度上限？從朋友的分享連結進來的人，和自己搜尋「AI 音樂產生器」的人，意圖不同。
4. **排一個實驗**：候選有第一首結果頁的「改編」提示、第二天附曲風建議的通知、儲存草稿讓人回來完成。用 ICE 排，改編提示通常最便宜、也最靠近價值發生的時刻。
5. **主指標與護欄**：主指標是 7 天內做出第二首的新使用者比例，領先指標是第一天的改編點擊；護欄是 30 天留存與每位使用者的額度花費，避免買到短期、之後就流失的創作。

### 範例回答（面試時可以這樣講）

> **先定義目標並找漏水處。** 我會先確認這個題目想要的是習慣而不是付費，所以用「七天內第二首」當主指標。漏斗是第一首、試聽或分享、回訪、第二首，我會先看這 82% 沒回來的人裡，有沒有人分享過第一首、有沒有用完免費額度、是從朋友分享還是自己搜尋進來的，因為這幾群人的意圖不同，解法也不同。
>
> **再選一個實驗。** 我想到三個點子：結果頁的改編提示、第二天的曲風建議通知、儲存草稿。我用 ICE 排序，選改編提示，因為它出現在使用者剛聽到自己作品、最有感的那一刻，成本也最低。假設是「在結果頁提供一鍵改編，會讓新使用者更願意做第二首」；主指標是七天內第二首的比例，隨機分配，樣本量先算好，跑滿兩週再看，不提前停。
>
> **最後講護欄和決策。** 護欄是 30 天留存和每位使用者的額度花費，避免短期多做幾首，之後卻流失。如果主指標上升、護欄沒變差，就全面上線，並問能不能把它做成迴圈：改編出來的歌能不能分享，把下一位使用者帶進來。如果只有第一週有效，就懷疑是新奇效應，先不要慶祝。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 先釐清目標（習慣或付費），並選定主指標 | |
| 先分群診斷再提解法，而不是直接說要做通知 | |
| 用優先序方法選一個實驗並說明理由 | |
| 有假設、樣本量、跑多久和事先寫好的決策規則 | |
| 有護欄指標，並說明為什麼需要 | |
| 加分：點名偷看、新奇效應，或把贏的實驗接成迴圈 | |

## 今日案例

**Duolingo：把目標鎖在「現有使用者的留存」，再用排行榜帶動成長**

Duolingo 的 DAU 成長一度停滯。團隊拆解 DAU 的組成，把每日活躍使用者分成新使用者、現有使用者、回流使用者與長期不活躍後復活的使用者，並回頭看資料，結果很清楚：把現有使用者留存率（CURR）每月提高 2%，對 DAU 的影響最大。前 CPO Jorge Mazal 在 Lenny's Newsletter 上寫道，團隊回頭翻了數年的 A/B 測試，發現 CURR 多年來沒有動過，只好從第一原則找槓桿，賭排行榜。他們刻意把排行榜做得輕量、自動加入，使用者只要正常學習就能往上升級。結果整體學習時間增加 17%，高度投入的學習者（每週五天、每天至少一小時）變成三倍，且 D1、D7 等傳統留存指標有統計顯著的改善。四年內 CURR 提高 21%，最佳使用者的每日流失下降超過 40%，加上其他的賭注，DAU 成長到 4.5 倍。

**面試連結**：被問「怎麼讓成長重新啟動」時，可以用這個案例示範兩件事：一是先用資料找出「最能推動北極星的可移動指標」，而不是平均地優化所有東西；二是一個賭注贏了之後，把它變成可以持續優化的槓桿（排行榜後來成為團隊持續調整的功能）。注意這些數字來自 Duolingo 前主管的事後敘述，且 4.5 倍是多項工作的合計，不是排行榜單獨的效果。

## 延伸閱讀

- [Growth PM Interview Questions and Framework | AllthingsPM](https://www.allthingspm.app/blog/growth-pm-interview-questions) — 五步成長骨架、五種題型與 Suno、Claude 的範例回答
- [Growth Product Manager Interview Questions and Answers | Soreno](https://soreno.ai/articles/growth-product-manager-interview-questions) — 實驗設計五要素與常見陷阱，附兩週準備計畫
- [Growth product manager interview: what actually clears the bar | productinterview.com](https://productinterview.com/roles/growth-pm/) — 漏斗與迴圈的差別、實驗速度、護欄指標

## 參考資料

- [Growth PM Interview Questions and Framework | AllthingsPM](https://www.allthingspm.app/blog/growth-pm-interview-questions) — 框架一五步骨架、練習題（Suno 題）的原始提問與範例思路
- [Growth Product Manager Interview Questions and Answers | Soreno](https://soreno.ai/articles/growth-product-manager-interview-questions) — 框架二實驗設計五要素與陷阱
- [Growth product manager interview: what actually clears the bar | productinterview.com](https://productinterview.com/roles/growth-pm/) — 今日主題的面試官關注點、迴圈與護欄
- [How Duolingo reignited user growth | Lenny's Newsletter](https://www.lennysnewsletter.com/p/how-duolingo-reignited-user-growth) — 今日案例的排行榜成果與四年數字
- [Meaningful metrics: How data sharpened the focus of product teams | Duolingo Blog](https://blog.duolingo.com/growth-model-duolingo/) — 今日案例的 DAU 分群與 CURR 影響
