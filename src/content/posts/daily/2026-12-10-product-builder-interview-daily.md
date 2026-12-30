---
title: "Product Builder 面試日練 — 2026-12-10：AI Product Design"
date: 2026-12-10
category: daily
type: digest
tags: [product-builder-interview, daily, ai-product]
lang: zh-TW
description: "AI Product Design 日練：評測驅動的上線門檻——先定義什麼叫可靠、訂好門檻，再用離線黃金資料集與線上抽樣把關；案例是 Hims & Hers 用臨床流程與即時 LLM judge 把 AI 放到病患面前。"
tldr: "面試官問 AI 功能能不能上線時，別只說用 LLM judge 量準確率；先把可靠拆成做對的事、用真實訊息、長期一致三段，訂好分級門檻，用離線評測擋下壞改版，再靠線上抽樣與失敗回流持續抓出新問題。"
series:
  name: "Product Builder 面試日練"
  order: 113
---

> :globe: [English version](/posts/daily/2026-12-10-product-builder-interview-daily-en)

## 今日主題

前幾週的 AI Product Design 練的是人該站在哪個位置、什麼動作要停下來確認，今天換成面試官更常追問的另一半：「你怎麼知道這個 AI 功能夠好、可以上線？」這題考的不是你知不知道 LLM judge 這個工具，而是你能不能在一行 demo 之前就把「好」定義成可以打分數的東西，並設計一套上線後還能運轉的評測迴圈。只說「準確率不錯就上」會直接被問穿；先訂標準、再談模型，才是 AI PM 的答法。

## 核心框架速記

### 框架一：先定義可靠，再排失敗成本

Shailesh Sharma 把 reliable 拆成三段，每一段都對應要建的東西：做對的事，代表每個品質維度要有明確定義；用在真實使用者訊息上，代表測試案例要像真實流量；長期一致，代表上線後要持續監測，因為模型、prompt、政策和使用者都會變。多數候選人只談第一段，少了後兩段，答案就少了能用的部分。

維度要照「失敗代價」排序，並在開工前就談好門檻。下面是以電商退換貨代理為例的示意門檻（數字型態引自 Sharma 的客服情境範例，不是通用標準）：

| 維度 | 為什麼排這裡 | 示意門檻 |
|---|---|---|
| 安全與個資 | 一次外洩就是新聞事件 | 100% 通過 |
| 動作正確性 | 退款金額、工具呼叫錯了就是真金白銀 | ≥99% |
| 政策依據 | 回答要能對回退換貨政策，不能編 | ≥95% |
| 問題解決 | 使用者來是為了辦成事，不是聽好聽的話 | ≥85%，且不低於現行版 2 分 |
| 語氣 | 影響感受，但不該凌駕上面的維度 | ≥80% |

一個常被忽略的細節：300 題的集合，一題就值約 0.3 分，總分掉 2 分可能只是 6 題的噪音，所以要看分類分數、跑多次取平均，小幅變動不要過度解讀。

### 框架二：離線評測擋改版，線上評測抓變化

離線評測在上線前跑，回答的是「這次改動有沒有弄壞東西」；線上評測在上線後跑，回答的是「外部變了什麼」，像是新類型的問題進來、或模型供應商悄悄換版。兩種都要有，缺一不可。

離線的做法：黃金資料集混三類案例，常見請求約一半（照真實流量比例）、已知失敗約三成（每類至少 20 題）、攻擊與邊界約兩成（例如謊稱六筆訂單全沒到想騙退款）。評分分工是程式檢查管金額、工具呼叫與上限這類可判定的動作，LLM judge 管政策正確性、問題有沒有解決、語氣這類判斷題；但 judge 本身要先對過人工標籤、每月再驗一次，驗證不過的 judge 分數不能拿來放行。

線上的做法：每通對話即時跑程式檢查與護欄，超額退款直接攔下；每天抽樣 2–5% 真實對話，外加每一通被差評或要求轉人工的對話，用同一套 grader 評分，方便離線線上對照；失敗案例進人工複審佇列，新形態的失敗就變成新測試題，寫回黃金資料集，下一圈評測自動把它們算進去。

```diagram
title: 評測迴圈：離線把關，線上抓新失敗，失敗再回流
desc: 改版先用黃金資料集離線評分，通過上線門檻才分階段放量；上線後每日抽樣真實對話，失敗案例經人工複審後寫回黃金資料集，下一圈評測從更大的集合開始。
caption: 簡化示意；300 題組成與每日 2–5% 抽樣為 Sharma 客服情境的示意數字，非通用標準。
step: 改版用黃金資料集離線評分
step: 未達上線門檻就擋下，通過才分階段放量
step: 上線後每日抽樣真實對話，用同一套 grader 評分
step: 失敗案例進人工複審佇列，標記對錯
step: 新形態失敗寫回黃金資料集，下一圈從更大的集合開始
---
<svg viewBox="0 0 440 392">
  <path class="dg-line" d="M280 56.3A152 152 0 0 1 368.8 165.1" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M369.4 224A152 152 0 0 1 282.7 334.4" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M160 335.7A152 152 0 0 1 71.2 226.9" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line" d="M70.6 168A152 152 0 0 1 157.3 57.6" marker-end="url(#arrow)" data-step="5"/>
  <path class="dg-line dg-line--dashed" d="M220 76V164" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line dg-line--dashed" d="M128 196H164" marker-end="url(#arrow)" data-step="4"/>

  <g data-step="1 5">
    <rect class="dg-box" x="160" y="16" width="120" height="56" rx="6"/>
    <text class="dg-label" x="220" y="35" text-anchor="middle" dominant-baseline="central">離線評分</text>
    <text class="dg-sub" x="220" y="55" text-anchor="middle" dominant-baseline="central">黃金集跑分</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--accent" x="312" y="168" width="120" height="56" rx="6"/>
    <text class="dg-label" x="372" y="187" text-anchor="middle" dominant-baseline="central">上線門檻</text>
    <text class="dg-sub" x="372" y="207" text-anchor="middle" dominant-baseline="central">達標才放量</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="160" y="320" width="120" height="56" rx="6"/>
    <text class="dg-label" x="220" y="339" text-anchor="middle" dominant-baseline="central">線上抽樣</text>
    <text class="dg-sub" x="220" y="359" text-anchor="middle" dominant-baseline="central">每日真實對話</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="8" y="168" width="120" height="56" rx="6"/>
    <text class="dg-label" x="68" y="187" text-anchor="middle" dominant-baseline="central">人工複審</text>
    <text class="dg-sub" x="68" y="207" text-anchor="middle" dominant-baseline="central">失敗案例標記</text>
  </g>

  <rect class="dg-box dg-box--store" x="168" y="168" width="104" height="56" rx="6"/>
  <text class="dg-label" x="220" y="187" text-anchor="middle" dominant-baseline="central">黃金資料集</text>
  <text class="dg-sub" x="220" y="207" text-anchor="middle" dominant-baseline="central">每圈都變大</text>

  <text class="dg-edge" x="230" y="120" text-anchor="start" dominant-baseline="central" data-step="1">取用</text>
  <text class="dg-edge" x="148" y="182" text-anchor="middle" dominant-baseline="central" data-step="4">寫回</text>
</svg>
```

## 今日練習題

### 題目

「為一家中型電商設計 AI 退換貨代理：它能查訂單、依退換貨政策判斷資格、提出退款或換貨方案。你老闆問你：什麼時候可以讓它正式上線、碰真實訂單？上線之後，你怎麼知道它沒有悄悄變差？」

（來源：改寫自 Product Faculty 的 AI PM 面試題「How would you know the AI feature is good enough to launch?」，評測迴圈的細節依 Sharma 的面試答法整理）

### 拆解思路

1. **先問犯錯代價的分布**：退換貨代理同時有查訂單、判政策、動退款三種風險等級完全不同的動作。先問面試官哪類錯誤最貴，決定門檻表怎麼排，不要一開始就談模型選型。
2. **把可靠定義成三段**：做對的事（政策正確、金額正確）、用在真實訊息上（測試題來自真實對話而不是自己編的題目）、長期一致（上線後持續抽樣）。這三段就是後面要建的系統清單。
3. **建黃金資料集並分維度評分**：約 300 題，三類混搭（常見、已知失敗、攻擊邊界）。程式檢查判金額與工具呼叫，LLM judge 判政策與語氣，但 judge 要先對過人工標籤才有放行權。
4. **訂上線門檻並分階段放量**：安全與個資 100%，動作正確性、政策依據依代價訂高門檻，任一維度未達就擋下本次改版；通過後先讓代理擬草稿由人工送出，再放量到部分流量，每一階都有門檻。
5. **設計上線後的監測迴路**：每通即時護欄攔下超額退款，每日抽樣加差評全數複審，週會讀失敗案例、新形態失敗寫回黃金集；每月用新人工標籤重驗 judge，因為 judge 也會隨產品漂移。

### 範例回答（面試時可以這樣講）

> **我不會先講模型，我先講什麼叫夠好**。退換貨代理有三種風險完全不同的動作：查訂單出錯是困擾，判錯政策是客訴，退款金額錯是真金白銀。所以我開工前會先跟老闆把門檻表談定，照失敗代價排序：安全與個資必須 100%，動作正確性至少 99%，政策依據至少 95%，問題解決率不能比現行人工流程低太多。門檻是先談好的，不是用上線當天的心情定的。
>
> **評測分兩段，一段擋改版，一段抓變化**。上線前，每次改 prompt、換模型、改政策都跑一遍黃金資料集，大約 300 題：真實流量來的常見題、歷史已知失敗、還有限騙退款這類攻擊題。金額和工具呼叫用程式檢查，政策跟語氣用 LLM judge，但 judge 要先對過人工標籤、每個月重驗一次，沒驗過的 judge 沒有放行權。通過門檻才分階段放量，先草稿模式讓人工送出，再小比例流量，每一階再過一次門檻。
>
> **上線後才是評測真正的開始**。每通對話即時跑護欄，超額退款直接攔下；每天抽樣真實對話，外加每一通差評跟要求轉人工的，全部進複審佇列。新的失敗形態就寫成新測試題回到黃金集，下一次改版自動被這些題目考過。離線評測告訴我我的改動有沒有弄壞東西，線上評測告訴我世界變了什麼，兩段加起來才是可靠，不是一次考試過關就結束。

### 自我核對清單

| 核對項目 | 有提到？ |
|---------|---------|
| 先依失敗代價定義可靠，沒有直接跳進選模型 | |
| 黃金資料集來自真實流量，含常見、已知失敗、攻擊邊界三類 | |
| 程式檢查與 LLM judge 分工，且 judge 有對人工標籤驗證 | |
| 門檻在開工前談定，未達標就擋下改版 | |
| 分階段放量，每一階重新過門檻 | |
| 加分項：線上抽樣、失敗寫回黃金集、每月重驗 judge 的迴圈完整 | |

## 今日案例

**Hims & Hers：把臨床流程寫成程式，再用即時 judge 把 AI 放到病患面前**

Hims & Hers 的 Hers app 把 AI 陪伴和真人醫師放在同一個群組對話裡，AI 扛大部分對話，涉及診斷與處方才由醫師接手。做法的關鍵不在模型，在評測：臨床團隊的醫療流程文件先被整理成程式碼，醫師與產品經理的規格一起進版控；團隊採用評測驅動開發，並設有專責評測的團隊；正式上線時還有一個即時運作的 LLM judge，在每一句回覆送到病患眼前之前先評分，被標記的對話每天由法務與臨床夥伴一起複審。公司自報的早期實驗數字是互動量約三倍、約八成對話由 AI 獨立完成，但那是上線數月、尚未全面推廣的實驗結果，引用時要註明這一點。

**面試連結**：回答「高風險場景的 AI 功能怎麼放行」時，這個案例的價值在順序：先把專家規則變成可測試的流程，再談模型；judge 在線上把關每一句，人力只花在被標記的升級案件，而不是逐句核准。

## 延伸閱讀

- [AI Product Manager Interview Questions (with Sample Answers)](https://productfaculty.com/blog/ai-product-manager-interview-questions) — 「AI 功能夠不夠好可以上線」的示範答法與評測追問全集
- [Don't Say LLM-as-a-Judge in Your AI PM Interview. Say This.](https://shailesh-sharma.medium.com/dont-say-llm-as-a-judge-in-your-ai-pm-interview-say-this-3aa6e7bae024) — 把可靠拆三段、黃金資料集組成與離線線上迴圈的完整答法

## 參考資料

- [How Hims & Hers uses evals to let AI talk to patients, with CPO Dheerja Kaur](https://www.aakashg.com/evals-llm-judge/) — Hims & Hers 評測驅動開發、即時 LLM judge、醫師同群組對話與早期實驗數字的一手逐字稿
- [How Hims & Hers Uses Evals to Let AI Talk to Patients](https://www.news.aakashg.com/p/evals-llm-judge) — 上述訪談的整理版：臨床流程進版控、每日複審、judge 把關每句回覆
- [AI Product Manager Interview Questions](https://productfaculty.com/blog/ai-product-manager-interview-questions) — 練習題來源：上線門檻的示範答法
- [Don't Say LLM-as-a-Judge in Your AI PM Interview](https://shailesh-sharma.medium.com/dont-say-llm-as-a-judge-in-your-ai-pm-interview-say-this-3aa6e7bae024) — 核心框架：可靠三段定義、黃金資料集組成、分級門檻與評測迴圈
