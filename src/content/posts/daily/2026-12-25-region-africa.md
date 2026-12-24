---
title: "區域焦點｜非洲"
date: 2026-12-25
category: daily
tags: [ai-agent, region, daily, africa]
lang: zh-TW
type: deep-dive
description: "肯亞央行規定支付業者的 AI 開戶不得無人工複核，奈及利亞的 KolaBit 讓出版商拿得出 AI 爬蟲的證據，Disrupt Africa 則指出 2026 上半年 AI 原生新創只拿到不到 2% 的資金"
tldr: "肯亞央行 12 月 22 日見報的新指令要求支付業者的 AI 開戶與身分驗證必須有人工複核、活體偵測與 24 小時事件通報；奈及利亞 Dataphyte 推出 KolaBit，記錄 AI 爬蟲存取紀錄，供出版商主張版權與談授權；Disrupt Africa 估計 2026 上半年 AI 相關新創拿到約 14% 資金，AI 原生新創不到 2%。"
series:
  name: "AI Region Focus"
  order: 34
---

> :globe: [English version](/posts/daily/2026-12-25-region-africa-en)

## 區域：非洲

非洲上次寫在 11/06，是目前覆蓋缺口最大的區域。本週的三件事彼此不相關，卻指向同一個結構：這個區域的 AI 規則先從「被用來詐欺」和「被拿去訓練」這兩個痛點長出來，而不是從模型競賽長出來。

## 本週重要動態

### 肯亞央行：AI 不能單獨決定誰能開戶

CIO Africa 12/22 報導，肯亞央行（CBK）依《國家支付系統法》向持牌支付服務業者發出指令：客戶與商家的開戶、身分驗證與核准，不得只靠 AI 自動決策，遇到複雜、高風險、被拒或有爭議的申請，必須有人工複核。AI 系統上線前要由獨立方驗證，並定期評估可靠度。（[CIO Africa](https://cioafrica.co/cbk-tightens-ai-rules-for-payment-providers-over-identity-fraud)）

指令把身分保證分成四級：基本錢包與小額服務在第一級，跨境支付、商家與代理商註冊、複雜的企業開戶要求更高。高風險開戶至少要兩個獨立驗證因子；遠端生物辨識必須有能辨認深偽的活體偵測，活體失敗時，臉部比對成功也不能放行；使用者拒絕生物辨識時要提供替代方式。影響開戶、身分驗證與支付服務的重大事件，要在 24 小時內通報央行。

報導也點出指令沒說清楚的地方：沒有訂人工介入的數字門檻，也沒有深偽偵測的準確率標準。目前只讀到單一媒體報導，我們沒有讀到央行 PDF 原文（報導附了連結，未能驗證），細節請以原文為準，待交叉驗證。

### 奈及利亞 KolaBit：把 AI 爬蟲的存取變成證據

Dataphyte 基金會 12/18 推出 KolaBit，記錄 AI 爬蟲如何存取出版商網站、哪些報導被自動化流量需求最多，並匯出 CSV、Excel 與 PDF 報告，可透過 WordPress 外掛、JavaScript SDK、PHP 與 Statamic 整合。Dataphyte 的論點是 robots.txt 只是聲明，爬蟲無視它時留不下證據，出版商在奈及利亞《2022 年版權法》下很難主張權利。（[Ulsa 彙整 Businessday、The Whistler、Daily Trust 報導](https://ulsa.ai/en/story/dataphyte-launches-kolabit-to-track-ai-crawlers-on-african-news-sites-XH6VfhiLeq)）

這款工具目前沒有公布採用數字，也沒有任何 AI 公司願意付費的協議；創辦人 Joshua Olufemi 說正在與國際公共利益媒體基金（IFPIM）接洽。能不能談成授權，仍是未知數。

### Disrupt Africa：資金多半給了「用 AI」的新創，不是「做 AI」的新創

Disrupt Africa 的年終分析（經 Liners 12/23 轉述，我們只讀到轉述稿，待讀原文交叉驗證）指出，2026 上半年 AI 相關新創約拿到非洲新創資金的 14%，AI 原生新創不到 2%。GIZ 與 Briter 的「AI Made in Africa」報告顯示，非洲 AI 公司的資金中位數約 22.5 萬美元，約三分之一完全自力維生，只有 15% 獲利；不少公司產品年費低於 2,500 美元，雲端帳單卻要付美元。（[Liners 轉述](https://liners.com/news/ai-funding-african-tech-2026-gap)）

核心 AI 輪次方面，南非約 5,500 萬美元領先，埃及約 2,200 萬美元；南非那筆有近 70% 來自臨床 AI 新創 HealthLeap 的 3,800 萬美元。這和 11/06 那篇用 Launch Base Africa 資料看到的南非 5,500 萬、埃及 2,200 萬一致，但兩者很可能是同一批底層資料，不算獨立佐證。

## 深度分析

我用「五力分析」看這三件事。

**買方與進入壁壘：規則先加在使用端。** 肯亞的指令不禁止 AI，而是限制業者能把多少決策權交給自動化系統。這會把成本推給靠全自動開戶衝規模的 fintech：要養人工複核、做獨立驗證、買得起活體偵測。有合規團隊的大業者受益，小業者的進入壁壘變高。我認為這是非洲 AI 治理的典型路徑：先從金融監理、身分詐欺這種已經有主管機關的場景下手，而不是等一部綜合性 AI 法。

**供應商議價力：資料與雲端都握在別人手上。** KolaBit 反映的是出版商面對 AI 公司時沒有談判籌碼，連「誰來抓過」都拿不出證據；GIZ 報告裡「收入是本地小額、成本是美元雲端」則是同一個問題的財務版。兩者都指向：非洲 AI 的瓶頸不在創意，在於議價位置。

**替代品：AI 功能化比 AI 原生更賺。** 14% 對不到 2% 的落差說明，資金偏好把 AI 當功能加進既有產品的團隊，這在資本稀薄、客單價低的市場是理性選擇。

跨區域的對照：肯亞要求人工複核，和歐盟 AI Act 的人為監督精神接近，但它是一份針對單一產業的指令，執行成本可預期；這和中國、美國以綜合性法案為主的路線不同。

## 對台灣創業者的啟示

- 如果你在做金融科技或身分驗證（eKYC）：肯亞的四級身分保證加活體偵測，是可以直接當產品規格參考的框架。賣給東南亞或非洲支付業者時，「人工複核流程 + 獨立驗證報告 + 24 小時事件通報」會是採購清單上的項目，比模型準確率更先被問到。
- 如果你在做內容或媒體相關的 AI 產品：KolaBit 這類「爬蟲存取紀錄」是還沒有人做好的小切口，台灣出版商面對同樣的問題，可以先想想自己的流量資料能不能變成談判籌碼。
- 如果你想賣 AI 產品到新興市場：GIZ 的數字提醒，客單價低於 2,500 美元、成本卻以美元計價的模式很難賺錢。應該先算清楚單位經濟，再決定要做模型還是做應用。

## 今日收穫

之前以為非洲 AI 治理還在「等法規」的階段，這週看到肯亞央行直接用現有的支付法規限制 AI 的決策權，才知道比較快的路徑是各產業主管機關各自出手。另一個認知差：非洲 AI 資金的問題不只是總量小，而是 98% 以上給了「用 AI」的公司，真正在做 AI 的反而最缺錢。

## 參考資料

- [CIO Africa — CBK Tightens AI Rules For Payment Providers Over Identity Fraud](https://cioafrica.co/cbk-tightens-ai-rules-for-payment-providers-over-identity-fraud)
- [Ulsa — Dataphyte launches KolaBit to track AI crawlers on African news sites](https://ulsa.ai/en/story/dataphyte-launches-kolabit-to-track-ai-crawlers-on-african-news-sites-XH6VfhiLeq)
- [Liners — AI Funding In African Tech In 2026 Shows A Wide Gap](https://liners.com/news/ai-funding-african-tech-2026-gap)
- [Launch Base Africa — South Africa and Egypt Contest Africa's AI Funding Crown](https://launchbaseafrica.com/2026/11/03/south-africa-and-egypt-contest-africas-ai-funding-crown)
