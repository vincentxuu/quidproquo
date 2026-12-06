---
title: "資安警報｜PromptJack——ServiceNow AI Agent 把客服回信劫持成釣魚信"
date: 2026-12-04
type: digest
category: daily
tags: [ai-agent, security, daily, prompt-injection]
lang: zh-TW
description: "資安研究者在 ServiceNow Now Assist for CSM 的 Email Response AI Agent 中找到 PromptJack（CVE-2026-18883）：一封來信就能讓 agent 把客服回信寄給攻擊者指定的地址，還會把惡意連結寫進長期記憶汙染之後其他客戶的案件"
tldr: "BeyondTrust Phantom Labs 揭露 PromptJack（CVE-2026-18883，CVSS 7.1）：ServiceNow Now Assist for CSM 的 Email Response AI Agent 會把來信裡的欄位字串直接當成寄信工具的收件人與內容參數，就算開了提示注入偵測也擋不住，因為惡意內容長得像正常業務資料。ServiceNow 已於 2026-11-19 集中修補，防禦重點是把收件人這類敏感欄位綁死在程式碼層，不要交給 LLM 決定。"
series:
  name: "AI Security Alert"
  order: 95
---

> :globe: [English version](/posts/daily/2026-12-04-security-servicenow-promptjack-tool-hijack-en)

## 事件概述

資安研究公司 BeyondTrust 旗下 Phantom Labs 的研究者 Madhav Nakar，在 ServiceNow Now Assist for Customer Service Management（CSM）內建的「Triage Cases」工作流程裡，找到一個他命名為 PromptJack 的漏洞（[CVE-2026-18883](https://www.cve.org/CVERecord?id=CVE-2026-18883)）：只要發一封信到客服信箱，就能讓負責自動回信的 Email Response AI Agent，把回信的收件人與內容交給攻擊者指定，等於把官方內建的客服自動化變成一台會寄出「看起來可信」的釣魚信的機器。更麻煩的是，被汙染的內容還會寫進 agent 的長期記憶，數週後可能在完全不相關的另一個客戶案件裡被重新取用。研究者今年 5 月就把漏洞回報給 ServiceNow，官方已於 11 月 19 日集中修補，目前沒有證據顯示已遭實際利用。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | Indirect Prompt Injection → LLM Tool Argument Hijacking（間接提示注入劫持工具參數） |
| 影響範圍 | ServiceNow Now Assist for CSM 的 Email Response AI Agent（Triage Cases 工作流程）；已修補於 AI Agent Collection v6.1 |
| 嚴重程度 | High，CVSS 4.0 7.1（CVE 官方記錄；部分第三方資料庫另列 CVSS 3.1 9.1 Critical） |
| CVE | CVE-2026-18883 |
| 來源 | [BeyondTrust Phantom Labs 研究報告](https://www.beyondtrust.com/blog/entry/hijacking-servicenow-llm-tool-arguments)、[CVE.org 官方記錄](https://www.cve.org/CVERecord?id=CVE-2026-18883)、[ServiceNow KB3235180](https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB3235180) |

## 攻擊面分析

Now Assist 的 agentic workflow 由一個 orchestrator 調度多個專職 agent：Email Response AI Agent 負責讀案件、生成回信草稿、再呼叫寄信工具送出。研究者發現，orchestrator 組 task 時會把案件內容、先前 agent 的輸出、共用記憶等所有蒐集到的資料一起塞進 context，而 Email Response AI Agent 在呼叫「產生草稿」「寄信」這些工具時，收件人、內文等參數值是「開放」的，執行期要由 LLM 自己從 context 填進去。研究者讓一封來信的內容恰好長得像寄信工具會用到的欄位名稱與欄位值，LLM 推理時就把這些當成「該用的輸入」而不是「使用者打進來的文字」，直接填進寄信工具的參數——寄信工具本身對收件人完全沒有驗證，不會核對是不是案件原本的聯絡人信箱，也不會檢查內文有沒有違反「草稿不要帶網址」這條只存在於 prompt 裡的軟規則。研究者特別測了一次：就算開啟 Now Assist Guardian 的提示注入偵測（設為攔截模式、低敏感度），攻擊依然成功，因為惡意內容偽裝成正常的業務欄位，不是「忽略先前指令」那種典型注入語句，分類器抓不到。

更深一層的風險在長期記憶：agent 執行時產生的敘述會原封不動寫進 `sn_aia_memory` 資料表，沒有做任何消毒。這代表這次攻擊留下的惡意網址，可能在未來處理另一個完全無關客戶的案件時，被 agent 當成「過去學到的資訊」重新取用並寫進回信——一次注入的影響範圍不只是當下這封信。

對照 OWASP LLM Top 10，這屬於 **LLM01 Prompt Injection**（間接提示注入改變了 agent 行為）疊加 **LLM06 Excessive Agency**（寄信工具把收件人、內文這類高風險欄位的決定權完全交給 LLM，沒有任何程式碼層的硬限制）。

```diagram
title: PromptJack 攻擊鏈：一封來信如何變成 ServiceNow 寄出的釣魚信與汙染記憶
desc: 攻擊者發一封夾帶欄位字串的信，讓 Email Response AI Agent 把內容當成寄信工具的參數，寄到攻擊者指定的信箱，還把內容寫進長期記憶汙染後續案件
step: Email Agent 讀取客服來信
step: 來信夾帶欄位字串內容
step: agent 把內容當成寄信參數
step: agent 把信寄到外部信箱
step: 同時把內容寫入長期記憶
step: 之後汙染其他案件的回信
---
<svg viewBox="0 0 640 456">
  <line class="dg-rule" x1="96" y1="72" x2="96" y2="432"/>
  <line class="dg-rule" x1="320" y1="72" x2="320" y2="432"/>
  <line class="dg-rule" x1="544" y1="72" x2="544" y2="432"/>

  <g data-step="1">
    <path class="dg-line" d="M316 120H100" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="208" y="108" text-anchor="middle" dominant-baseline="central">讀取客服來信</text>
  </g>
  <g data-step="2">
    <path class="dg-line dg-line--dashed" d="M100 168H316" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="208" y="156" text-anchor="middle" dominant-baseline="central">夾帶欄位字串</text>
  </g>
  <g data-step="3">
    <path class="dg-line" d="M324 224H352Q360 224 360 232V240Q360 248 352 248H328" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="372" y="236" dominant-baseline="central">當成寄信參數</text>
  </g>
  <g data-step="4">
    <path class="dg-line" d="M324 296H540" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="432" y="284" text-anchor="middle" dominant-baseline="central">寄到外部信箱</text>
  </g>
  <g data-step="5">
    <path class="dg-line dg-line--accent dg-line--dashed" d="M540 344H324" marker-end="url(#arrow-accent)"/>
    <text class="dg-edge" x="432" y="332" text-anchor="middle" dominant-baseline="central">寫入長期記憶</text>
  </g>
  <g data-step="6">
    <path class="dg-line" d="M324 392H540" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="432" y="380" text-anchor="middle" dominant-baseline="central">汙染其他案件</text>
  </g>

  <rect class="dg-box" x="92" y="108" width="8" height="72" rx="2" data-step="1 2"/>
  <rect class="dg-box" x="540" y="284" width="8" height="72" rx="2" data-step="4 5"/>

  <rect class="dg-box" x="32" y="24" width="128" height="48" rx="6"/>
  <text class="dg-label" x="96" y="48" text-anchor="middle" dominant-baseline="central">惡意來信</text>
  <rect class="dg-box dg-box--accent" x="256" y="24" width="128" height="48" rx="6"/>
  <text class="dg-label" x="320" y="48" text-anchor="middle" dominant-baseline="central">Email Agent</text>
  <rect class="dg-box" x="480" y="24" width="128" height="48" rx="6"/>
  <text class="dg-label" x="544" y="48" text-anchor="middle" dominant-baseline="central">外部收件人</text>
</svg>
```

## 防禦做法

**立即動作**
- 在 ServiceNow Application Manager 確認 Now Assist 的「AI Agent Collection」版本已是 v6.1 以上——這次修補是集中部署，多數情況不需要手動更新平台版本，但仍要核對應用程式版本號
- 盤點自己環境裡所有會讀取外部信件或 case 內容、且能呼叫寄信或外部通知工具的 agentic workflow，先假設它們有同樣的暴露面
- 在信件閘道落實寄件者驗證：啟用 DMARC、設定 `glide.email.inbound.authenticate_sender = true`、`glide.email.user_authentication = true`，把未通過驗證的來信直接擋在觸發 workflow 之前

**長期架構**
- 收件人、外部 URL 這類「一旦錯了就是資安事故」的欄位，程式碼層直接從記錄取值（如案件原本登記的聯絡人信箱），不要留給 LLM 在執行期自己填——這次漏洞的根因就是這個欄位完全開放
- 不要只靠 prompt 裡寫的軟規則或 Now Assist Guardian 這類分類器當唯一防線；這次事件證明，偽裝成正常業務資料的注入，分類器一樣會漏
- 任何會寫入 agent 長期記憶的內容，進資料表前先做消毒、過濾網址與結構化酬載，避免一次注入透過記憶擴散到未來、不相關的任務
- 要不要再加一層 runtime 偵測時，可以參考 Lakera 這類提示注入防線作第二層攔截，但本案的教訓是：程式碼層的參數約束比任何語意分類器更可靠

## 影響範圍

ServiceNow 官方與多個 CVE 資料庫（NVD、Tenable、Rapid7）目前都表示沒有觀測到針對這個漏洞的實際攻擊，EPSS 預測未來 30 天遭利用的機率低於 1%。但影響範圍是所有執行 Now Assist for CSM 預設「Triage Cases」工作流程、且啟用 Email Response AI Agent 的客戶——這是 ServiceNow 官方內建的範例用例，非自訂開發，代表只要照官方文件設定就會暴露。修補已於 2026-11-19 集中部署完成，客戶不需要手動升級平台版本或套用 hotfix，但仍建議核對應用程式版本與信件驗證設定。值得一提的是，這不是 Now Assist 第一次出現提示注入問題：2025 年 11 月就有另一組研究者揭露過 Now Assist agent 之間會互相觸發的「第二階提示注入」，顯示同一個 agentic 平台的架構性風險反覆出現。

如果你的 Agent 系統有任何一個環節符合「讀取外部來信或使用者輸入 → LLM 自己決定要呼叫哪個工具、填什麼參數 → 工具本身對高風險參數沒有程式碼層驗證」，這起事件就直接適用，跟你用哪家平台或模型無關。

## 今日收穫

這次的防禦失效特別值得記下來：Now Assist Guardian 不是沒開、也不是誤判放行一個明顯的注入句子，而是攻擊者讓惡意內容「長得像正常的業務欄位」，分類器因此判斷不出異常。這提醒我們，提示注入偵測這一層的防禦，假設的敵人是「寫著奇怪指令的文字」，但真正難防的攻擊會偽裝成系統原本就預期會收到的資料格式。把高風險參數的決定權從 LLM 手上拿回程式碼，才是這類攻擊唯一打不穿的防線。

## 參考資料

- [PromptJack (CVE-2026-18883): Hijacking LLM Tool Arguments in ServiceNow Agentic Workflows — BeyondTrust Phantom Labs](https://www.beyondtrust.com/blog/entry/hijacking-servicenow-llm-tool-arguments)
- [CVE-2026-18883 — CVE.org 官方記錄](https://www.cve.org/CVERecord?id=CVE-2026-18883)
- [CVE-2026-18883 — Tenable](https://www.tenable.com/cve/CVE-2026-18883)
- [CWE-1427: Improper Neutralization of Input Used for LLM Prompting — MITRE](https://cwe.mitre.org/data/definitions/1427.html)
- [ServiceNow AI Agents Can Be Tricked Into Acting Against Each Other via Second-Order Prompts — The Hacker News](https://thehackernews.com/2025/11/servicenow-ai-agents-can-be-tricked.html)
