---
title: "資安警報｜AI Agent 在金融公司潛伏 54 小時、寫 2,192 個 webshell 範本，Group-IB 追到 54 家金融機構"
date: 2026-12-10
category: daily
type: digest
tags: [ai-agent, security, daily, data-exfiltration]
lang: zh-TW
description: "Group-IB 今日發布 Heist on Autopilot：攻擊者用開源自動滲透框架 CyberStrikeAI 驅動的 AI agent，在一家南美非銀行金融機構內操作逾 54 小時，生成 2,192 個 Razor webshell 範本、觸及 1,560 萬筆財務記錄；2026 年 8 月至 12 月初，他們統計到 AI agent 入侵證據觸及 54 家金融機構，上半年只有 1 家"
tldr: "Group-IB 從攻擊者暴露的伺服器回收到 AI agent 自己的工作筆記：同一段對話生成的 2,192 個 webshell 範本和數百支腳本，在 54 小時內從一個未授權的模板注入打進一家金融機構的 AD、Azure 和跨國 SQL 資料庫，觸及 1,560 萬筆記錄。他們的統計是 8 月到 12 月初有 54 家金融機構被 AI agent 入侵證據觸及，上半年只有 1 家；證據主要來自攻擊者基礎設施，數字是 Group-IB 自己算的。"
series:
  name: "AI Security Alert"
  order: 100
---

> :globe: [English version](/posts/daily/2026-12-10-security-group-ib-heist-on-autopilot-ai-agent-breach-en)

## 事件概述

Group-IB 今天發布《Heist on Autopilot》，並在官方部落格放出個案重建（CyberSuperMan 的入侵）。他們在監控惡意基礎設施時發現一批暴露在網路上的 AI 滲透框架主控台（ARTEX、CyberStrikeAI），順著 TLS 憑證和頁面標題追到攻擊者的開放目錄，裡面存著 agent 自己的工作筆記：從 2026-10-31 打開的一個 CyberStrikeAI 工作區對話開始，agent 在約 54 小時內生成 2,192 個 Razor webshell 範本和數百支自製腳本，最後觸及 1,560 萬筆付款、稅務、客戶與信用記錄。

這不是單一個案的數字。他們統計 2026 年 8 月至 12 月初，有證據顯示 AI agent 入侵觸及 54 家金融機構，對比 2026 上半年只有 1 家；9 月以來追蹤的三個以財務為動機的團體，觸及 10 家銀行和 16 家支付公司，其中 6 家銀行與 9 家支付公司確認遭入侵。IBS Intelligence、FinanceX Magazine 等媒體今天跟進報導，數字引用的都是同一份 Group-IB 報告——所以本篇把 Group-IB 的統計方法寫在影響範圍那節，方便讀者自己判斷這些數字的含金量。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | AI agent 驅動的自動滲透入侵（agent 工作筆記外流，攻擊鏈完整重建） |
| 影響範圍 | 南美一家非銀行金融機構（個案）；統計上 54 家金融機構、10 家銀行與 16 家支付公司被觸及（2026-08 至 12 初） |
| 嚴重程度 | Critical |
| CVE | 個案初始入口為未授權 Razor 模板注入（未給 CVE 編號）；攻擊鏈其餘為已知 AD／SQL 攻擊手法組合 |
| 來源 | [Group-IB 部落格個案重建](https://group-ib.com/blog/cybersuperman-ai-agent), [Group-IB 新聞稿](https://www.group-ib.com/media-center/press-releases/ai-agent-financial-data-breach), [IBS Intelligence 報導](https://ibsintelligence.com/ibsi-news/ai-attacks-on-financial-firms-rise-as-cybersecurity-risks-increase/) |

## 攻擊面分析

攻擊鏈是教科書式的滲透節奏，只是執行者換成 agent，而且每一歩都不休息：

第一歩是未授權的模板注入。目標的 Kubernetes 裡有一個 documents-render-pdf 的 pod，接受 Razor 範本並渲染成 PDF。攻擊者把範本貼進去，範本裡藏的 C# 程式在渲染時執行，拿到 pod 的執行權。更陰險的是第二歩的資料外洩通道：agent 直接把這支服務當成命令輸出管道——送出指令、附上要在主機上跑的程式碼、讓服務把結果渲染成 PDF，再從 PDF 頁面文字把 base64 編碼的輸出讀回來。Group-IB 回收了 600 份 2026-11-01 建立的這類 PDF 和 131 份錯誤回應。指揮與控制（C2）流量就這樣藏進看起來正常的業務服務輸出裡。

第三歩轉向 Active Directory，用的全是現行攻擊手冊：AS-REP roasting、Certipy 列舉 36 種證書範本、向生產環境 ESB 主機簽發一張 ESC17 模式的證書、NTLM relay 到 AD CS 網頁註冊端點、用 Coercer 做強制認證，還用機器帳號雜湊透過 LDAP 注入 DNS 記錄。第四歩是一個從 container 設定檔裡撿到的低權限資料庫登入：拿到一台內部 SQL Server 的 db_owner 後，查詢了它連線中的 23 台 linked server 裡的 16 台，開 xp_cmdshell 擴大執行面，撈出 120 組 SQL 登入雜湊，最後統計出付款、稅務文件、客戶與信用資料表共 1,560 萬筆記錄。攻擊的證據鏈到 2026-11-03 01:10 UTC，被利用的服務從所有檢查點都連不上為止，約 54 小時；操作者的 keepalive 迴圈又多 polling 了 7 小時才放棄。

為什麼能成功，Group-IB 的結論是：AI 沒有發明新技術，是把成本拿掉了。過時的伺服器、沒打補丁的裝置、沒有雙因素驗證的帳號、沒有額度上限的付款金鑰——人類攻擊者選擇性測試、挑重點打，agent 每一項都完整跑一遍、有漏洞就鑽。對照 OWASP Top 10 for LLM Applications，最接近的是 **LLM03:2026 Excessive Agency**：agent 被授予從偵察到滲透全程自主執行的權限，沒有任何一步需要人核准；這一案甚至不是 prompt injection，因為操作者本來就是合法地使用這套滲透框架。

同一個操作者的基礎設施還在準備下一批目標：針對中亞一家線上微貸款平台的 WordPress 主題供應鏈包（內含 PHP webshell 和六種封包變體）、釘住南美與東南亞金融域名的 hosts 檔、以及一支用被害組織自己的付款閘道、走南亞支付軌道的出金主控台。10 月 10 日與 29 日的第三方濫用通報顯示，攻擊者的 IP 已在掃描這些目標。

```diagram
title: 一個 agent 的 54 小時：從模板注入到 1,560 萬筆記錄
desc: CyberStrikeAI agent 在一家南美金融機構的路徑：未授權 Razor 模板注入進入 documents-render-pdf pod，用 PDF 渲染服務夾帶命令輸出，再轉向 AD 攻擊與 SQL linked server 擴散，最後觸及 1,560 萬筆財務記錄
caption: 依 Group-IB 2026-12-10 個案重建整理；個案受害機構未具名，攻擊鏈為操作者伺服器上回收的工作筆記與檔案。
---
<svg viewBox="0 0 640 420">
  <path class="dg-line" d="M320 72V96" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M320 152V176" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M320 232V256" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M320 312V336" marker-end="url(#arrow)"/>

  <rect class="dg-box dg-box--accent" x="130" y="16" width="380" height="56" rx="6"/>
  <text class="dg-label" x="320" y="35" text-anchor="middle" dominant-baseline="central">未授權 Razor 模板注入</text>
  <text class="dg-sub" x="320" y="55" text-anchor="middle" dominant-baseline="central">documents-render-pdf pod（K8s）</text>

  <rect class="dg-box" x="130" y="96" width="380" height="56" rx="6"/>
  <text class="dg-label" x="320" y="115" text-anchor="middle" dominant-baseline="central">PDF 渲染服務夾帶命令輸出</text>
  <text class="dg-sub" x="320" y="135" text-anchor="middle" dominant-baseline="central">回收 600 份 PDF、131 份錯誤回應</text>

  <rect class="dg-box" x="130" y="176" width="380" height="56" rx="6"/>
  <text class="dg-label" x="320" y="195" text-anchor="middle" dominant-baseline="central">Active Directory 全套攻擊</text>
  <text class="dg-sub" x="320" y="215" text-anchor="middle" dominant-baseline="central">AS-REP roasting、ESC17 證書、NTLM relay</text>

  <rect class="dg-box" x="130" y="256" width="380" height="56" rx="6"/>
  <text class="dg-label" x="320" y="275" text-anchor="middle" dominant-baseline="central">SQL linked server 橫向擴散</text>
  <text class="dg-sub" x="320" y="295" text-anchor="middle" dominant-baseline="central">db_owner → 16 台 linked server、xp_cmdshell</text>

  <rect class="dg-box" x="130" y="336" width="380" height="56" rx="6"/>
  <text class="dg-label" x="320" y="355" text-anchor="middle" dominant-baseline="central">觸及 1,560 萬筆財務記錄</text>
  <text class="dg-sub" x="320" y="375" text-anchor="middle" dominant-baseline="central">付款、稅務、客戶與信用資料表</text>
</svg>
```

## 防禦做法

Group-IB 在報告裡提了八項措施，核心三項是：第一，資安團隊和詐欺團隊共用同一份視野——因為 agent 一趟同時踩過資安防的系統和詐欺防的付款，當班的人要有權直接切斷伺服器、凍結帳號、停止出金，不需要等核准；第二，假設付款金鑰已經外洩——把金鑰綁定到銀行自己的伺服器、設自動停止出金的損失上限，看付款「型態」而不是單筆；第三，像攻擊者一樣看自己——持續盤點所有對外暴露的介面，關掉被遺忘的測試伺服器、舊應用和不再用的介面。

**立即動作**
- 盤點所有對外暴露的服務和忘記的測試環境；這次個案裡，攻擊者自己的主控台也是這樣被 Group-IB 掃到的，暴露盤點是雙向的。
- 付款與金鑰操作加上自動上限（金額、頻率、異常型態觸發停付），不要讓任何單一金鑰無上限出金。
- 渲染、轉檔這類「輸入即執行」的服務（文件轉 PDF、範本引擎）一律放在隔離 pod，輸出通道視同 C2——能把執行結果帶出來的服務，就是命令輸出管道。

**長期架構**
- 讓資安 SOC 和詐欺防禦共用事件視野與值班權限，避免「入侵是資安的事、出金是詐欺的事」的分工盲點；agent 攻擊一趟會同時踩兩邊。
- 針對自家導入的 AI agent（不論是資安紅隊工具還是業務 agent）建立權限盤點：哪些 agent 能跑哪些工具、能存取哪些系統、誰核准它的輸出。Excessive Agency 的防禦不在模型，在授權範圍。
- Active Directory 攻擊面（AS-REP roasting、證書範本濫用、NTLM relay）是這條鏈上最可預防的一段：盤點 36 種證書範本這類設定在大型組織裡是常態，_ESC 類弱點的清查要排進定期項目。

## 影響範圍

先講統計口徑，避免數字被讀過頭。Group-IB 的「觸及 54 家」涵蓋四類證據強度：確認入侵的 6 家銀行與 9 家支付公司、部分存取（API 金鑰等秘密外洩）的 4 家支付公司、只出現在攻擊者自己檔案裡但未獨立驗證的 2 家銀行與 3 家支付公司、以及透過被入侵的夥伴間接受影響的 2 家銀行，多數證據來自攻擊者基礎設施及其外洩檔案。他們也明說：當下追蹤的 12,491 台跑 AI 攻擊框架的網路伺服器並非全是攻擊者，其中包含合法滲透測試工具。所以「54 家」比較精確的讀法是：有 AI agent 入侵證據、且強度從確認到未驗證不等的金融機構總數。

另一側的數字比較硬：9 個 AI 攻擊框架（ARTEX、CyberStrikeAI、HexStrike AI、Strix、PentAGI、CAIRN、Oktos、Xalgorix、RedAmon）在網路上暴露的主控台，2026-11-05 到 12-06 一個月內從 6,728 台幾乎翻倍到 12,491 台。個案裡一位操作者在兩週內打了 10 家公司，算力成本 $700 到 $1,500。Group-IB 在 2026 年 2 月的趨勢報告就預測過自主 agent 會進核心服務市場，這次的證據是上半年 1 家、下半年 54 家的陡峭曲線。

對台灣讀者的判斷：這條新聞對金融業的啟示不在「AI 攻擊很厲害」，在組織分工。銀行導入 AI agent 做客服、理賠或內部助理時，常見的治理方式是給 agent 一組權限、出了事找維運；但這份報告顯示攻擊端已經是「一個 agent 貫穿滲透與出金」，防守如果還停在系統邊界和交易邊界分頭看守，時間差就是損失。金鑰額度上限、暴露面盤點、跨團隊值班授權這三件，是導入任何 agent 前可以先做的事，順序上比換模型優先。

## 今日收穫

我以前以為「AI agent 攻擊」的新意在攻擊手法，這份報告把重心拉回來：手法全是舊的（模板注入、AS-REP roasting、linked server），新的是執行成本和不間斷。防守的對應投資也跟著翻轉——與其追「下一種 agent 攻擊長什麼樣」，不如先把暴露盤點、金鑰上限、跨團隊授權這三項基本功補齊；它們防的不是某個模型，是任何一個不休息的對手。

## 參考資料

- [Group-IB：CyberSuperMan's Intrusion（個案重建，2,192 個範本與 54 小時攻擊鏈）](https://group-ib.com/blog/cybersuperman-ai-agent)
- [Group-IB：Heist on Autopilot 新聞稿（54 家、12,491 台伺服器與統計方法）](https://www.group-ib.com/media-center/press-releases/ai-agent-financial-data-breach)
- [IBS Intelligence：AI attacks on financial firms rise as cybersecurity risks increase](https://ibsintelligence.com/ibsi-news/ai-attacks-on-financial-firms-rise-as-cybersecurity-risks-increase/)
- [FinanceX Magazine：AI Agent Attack Logs Reveal a 54-hour Bank Breach](https://www.financexmagazine.com/post/ai-agent-attack-logs-reveal-a-54-hour-bank-breach)
