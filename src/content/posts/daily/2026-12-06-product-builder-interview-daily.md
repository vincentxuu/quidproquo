---
title: "Product Builder 面試日練 — 2026-12-06：Behavioral & Weekly Review"
date: 2026-12-06
category: daily
type: digest
tags: [product-builder-interview, daily, behavioral]
lang: zh-TW
description: "行為面試日練：用『Tell me about a time you failed』練習誠實講出自己的判斷錯在哪，而不是把失敗包裝成隱藏版成功；案例是 Ford 坦承 AI 品檢系統接不住、重新找回三百多位資深工程師的故事。"
tldr: "行為面試的失敗題考的不是你有沒有失敗過，是你敢不敢誠實說出自己的判斷錯在哪、具體改了哪個習慣或檢查點，而不是把失敗包裝成成功或甩鍋給團隊。"
series:
  name: "Product Builder 面試日練"
  order: 109
---

> :globe: [English version](/posts/daily/2026-12-06-product-builder-interview-daily-en)

## 今日主題

行為面試（behavioral interview）最容易被誤判的地方，是以為考官想聽一個「過關」的故事——有波折，但結局漂亮。真正在看的是反過來的東西：你敢不敢在面試官面前，誠實講出一次自己判斷錯誤、而且錯在哪一個具體的決策點。今天用「Tell me about a time a project failed」這題，練習怎麼把失敗講成一個有鑑別度的成長故事，而不是變相炫耀或甩鍋。星期日照慣例附本週七個主題的回顧表，收尾這一輪 Product Builder 面試週練。

## 核心框架速記

### STAR：結構要短，判斷要長

STAR（Situation、Task、Action、Result）是行為面試最通用的骨架，但多數人答壞不是結構錯，是比例錯——把一半篇幅花在鋪陳情境，結果留給「我做了什麼判斷」的時間不到十秒。

| 段落 | 建議篇幅占比 | 容易出錯的地方 |
|------|------------|--------------|
| Situation（情境） | 約 20% | 講太多背景，忘記面試官沒時間聽完整公司史 |
| Task（任務） | 約 10% | 跳過自己當時的責任範圍，讓人搞不清你是決策者還是旁觀者 |
| Action（行動） | 約 55% | 篇幅最該放這裡，卻常被前面的鋪陳吃掉 |
| Result（結果） | 約 15% | 只講好結果，迴避失敗的部分，讓整題失焦 |

### Situation-Behavior-Impact：拿來檢查誠實度

SBI（Situation-Behavior-Impact）原本是給回饋用的框架，拿來自我檢查失敗題特別好用，因為它逼你把「Behavior」單獨拆出來問自己一句：那一步,是我的判斷,還是外部環境造成的？很多人在這裡會不自覺把 Behavior 換成 Situation，變成「市場變了、資源不夠」，而不是「我在那個時間點選錯了優先序」。SBI 的用法很簡單：講完 STAR 之後，回頭檢查 Impact 有沒有直接接在 Behavior 後面，中間不要插入任何為自己開脫的句子。

## 今日練習題

### 題目

"Tell me about a time a project failed."

（來源：IGotAnOffer 面試教練訪談——Alan，Uber 前產品總監／Amazon 產品負責人；Jay，Microsoft PM 經理，兩人都把這題列入自己固定會問的題庫）

Alan 說他在聽這題的時候，要看的是候選人「對這個專案和自己的表現有沒有誠實的自我批判，而且這段經歷有沒有變成一個成長的轉折點」；Jay 的說法是，幾乎所有產品都會偏離原計畫，這題在測的是候選人面對偏差和失敗時的適應力、responsibility 歸屬感，以及學習態度。

### 拆解思路

1. **定義失敗的範圍**：先在腦中框一個具體範圍——是整個產品沒人用，還是某一個你親手做的判斷錯了？範圍太大（整個部門的策略失敗）或太安全（一個無關緊要的小失誤）都會讓後面的敘事站不住。
2. **避開兩個陷阱**：一個是「假失敗」——其實是先苦後甘的成功故事，結尾講得太漂亮；另一個是「甩鍋」——把原因歸給市場、資源或其他團隊。兩種都會讓 Alan、Jay 這類面試官立刻聽出來你在迴避。
3. **用 STAR 控制篇幅**：Situation 和 Task 加起來控制在 30 秒內講完，把大部分時間留給 Action——你當時實際做的判斷，以及這個判斷後來被證明是錯的。
4. **講出具體改變了什麼**：Result 講完失敗的事實之後,接一句你後來具體改掉了哪個習慣、流程或檢查點，不要停在「我學到要更小心」這種空話。
5. **證明教訓真的被用上**：如果能補一句「後來那個檢查點我在下一個專案真的用上了，而且擋下了類似的錯誤」，說服力會明顯高過只停在反思層面。

### 範例回答（面試時可以這樣講）

> 我負責過一個企業版通知功能的改版。**當時的判斷**是：既有使用者在使用者訪談裡一直抱怨通知太雜，我就把優先序排給「減少通知量」，上線前只做了量化的點擊率測試，沒有另外找重度依賴通知的客戶做質化訪談，覺得反正已經訪談過一輪、方向夠清楚了。上線兩週後,前 20 大客戶裡有三家提出降級風險,理由是通知少了,但他們真正在意的關鍵事件反而被我歸進「次要通知」裡一起降頻。
>
> **我當時錯在哪**：我把「訪談過」當成「驗證過」，用同一批訪談結論去支撐一個影響範圍更大的改版決策，沒有針對這次改版的具體客群重新驗證一次。這不是市場的問題，是我自己在決策流程上少走了一步。
>
> **後來改的事**：我在團隊的改版檢查清單裡加了一條——任何會動到既有行為的改版，上線前一定要針對受影響最大的前 N 名客戶跑一次針對性的質化驗證，不能用舊訪談結論代替。三個月後我們做另一個計費提醒的改版，就是靠這條檢查點提前抓到一個會影響大客戶的誤判，沒有重複同樣的錯。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 選了一個自己真的判斷失誤的案例，不是甩鍋說法 | |
| 誠實講出具體的負面結果，沒有迴避或淡化 | |
| 清楚指出「我當時錯在哪一個決策點」，不是泛泛而談 | |
| 教訓具體化成一個流程、習慣或檢查點，不是空話 | |
| 有證據證明這個教訓後來真的被用上 | |
| 加分項：能跨維度連到指標判斷或策略取捨的語言 | |

## 今日案例

**Ford：坦承 AI 品檢系統接不住，重新找回三百多位資深工程師**

Ford 曾經押注用 AI 鏡頭和自動化系統取代人工品檢，在產線上部署近千支 AI 鏡頭抓裝配缺陷。結果 AI 系統沒能接住原本靠資深工程師經驗才抓得到的問題，Ford 的硬體工程副總裁 Charles Poon 公開承認，公司「誤以為只靠導入 AI 就能做出高品質的產品」。Ford 隨後重新找回（含回聘與新聘）約三百至三百五十位資深工程師，一邊訓練 AI 模型、一邊重建資料管線，同時把品檢流程從「出廠後抓問題」改成設計階段就由技術專家主持強制設計審查，提前抓出可能的失敗點。這個調整之後，Ford 在 2026 年 J.D. Power 新車品質調查中拿下主流品牌第一，是十六年來首次。

**面試連結**：這個案例可以直接套進「Tell me about a time a project didn't go as planned, and how you adjusted」這類問題——重點不是「我們後來修好了」，而是完整的弧線：看到訊號（AI 接不住既有的人工經驗）、公開承認方向需要調整、具體的補救行動（找回資深工程師、改流程而不只是換工具）、可驗證的成果（J.D. Power 排名）。這也是跨維度整合的範例：同一個故事同時回答了 behavioral 題和 AI Product Design 裡「human-in-the-loop 要怎麼設計」的問題。

## 延伸閱讀

- [5 ways to answer "tell me about a time you failed"](https://igotanoffer.com/blogs/tech/tell-me-about-a-time-you-failed) — IGotAnOffer 整理的五種失敗題答法對照，可以搭配本篇的 STAR + SBI 一起練
- [Behavioral Interview Questions and Answers: 20 STAR Examples](https://www.hinty.eu/blog/behavioral-interview-questions) — 把 teamwork、conflict、failure、leadership 四類常見問題各配一個「面試官在看什麼」的簡表
- [Ford Rehires Veteran Engineers to Improve AI, Vehicle Quality](https://www.assemblymag.com/articles/100186-ford-rehires-veteran-engineers-to-improve-ai-vehicle-quality) — 今日案例的產業媒體版本，補充了 Ford 從「find-and-fix」改為設計階段審查的流程細節

## 本週回顧

| 日 | 主題 | 練習題 | 自評 |
|----|------|--------|------|
| 一（11-30） | Product Sense | Figma 要怎麼在企業客戶與個人設計師的功能需求之間排優先序 | ☐ 完成 ☐ 需複習 |
| 二（12-01） | Metrics & Analytics | 帳務軟體試用註冊頁 A/B 測試，週一能不能上線 | ☐ 完成 ☐ 需複習 |
| 三（12-02） | Strategy & Execution | B2B SaaS AI 客服自動化新創有沒有護城河 | ☐ 完成 ☐ 需複習 |
| 四（12-03） | AI Product Design | 設計一個協助客服人員回覆湧入信件的 AI 功能 | ☐ 完成 ☐ 需複習 |
| 五（12-04） | Growth & Experimentation | Trial-to-paid 轉換率上月掉 15%，怎麼診斷 | ☐ 完成 ☐ 需複習 |
| 六（12-05） | Technical PM | 簡訊通知 API 促銷流量打滿 rate limit，連密碼重設簡訊都被擋 | ☐ 完成 ☐ 需複習 |
| 日（12-06） | Behavioral | Tell me about a time a project failed | ☐ 完成 ☐ 需複習 |

### 下週預告

`src/data/interview-focus.json` 目前七個主題權重都是 1，下週照預設輪替走：

- 一（12-07）Product Sense
- 二（12-08）Metrics & Analytics
- 三（12-09）Strategy & Execution
- 四（12-10）AI Product Design
- 五（12-11）Growth & Experimentation
- 六（12-12）Technical PM
- 日（12-13）Behavioral & Weekly Review

如果這週練下來發現某個主題特別卡，可以把對應權重調到 2-3，routine 會在固定日之外額外加練那個主題。

## 參考資料

- [Behavioral Interview Questions and Answers: 20 STAR Examples](https://www.hinty.eu/blog/behavioral-interview-questions) — Behavioral 面試常見問題分類與面試官評分重點對照
- [The 8 types of PM Interview Questions (+ answers)](https://igotanoffer.com/blogs/product-manager/product-manager-interview-questions) — 本篇練習題與 Alan、Jay 兩位教練評語的出處
- [Ford VP says AI tools lacked training to replace veteran engineers](https://www.foxbusiness.com/technology/ford-rehires-experienced-engineers-after-ai-misses-mark) — 今日案例的事實來源，Ford 承認 AI 品檢不足、重新找回資深工程師的完整報導
- [Ford Rehires Veteran Engineers to Improve AI, Vehicle Quality](https://www.assemblymag.com/articles/100186-ford-rehires-veteran-engineers-to-improve-ai-vehicle-quality) — 補充 Ford 從「出廠後抓問題」改為設計階段強制審查的流程細節
