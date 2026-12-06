---
title: "資安警報｜ReLeak——Microsoft 365 Copilot 三條零點擊資料外洩鏈"
date: 2026-12-06
type: digest
category: daily
tags: [ai-agent, security, daily, prompt-injection]
lang: zh-TW
description: "Cato AI Labs 在 Microsoft 365 Copilot 找到三條獨立的零點擊資料外洩攻擊鏈 ReLeak：一封使用者不需要開啟的信件就能繞過 XPIA 防護，透過圖片、產生的檔案、程式碼沙箱把機密資料送到攻擊者伺服器，Microsoft 已修補三個 CVE"
tldr: "Cato AI Labs 揭露 ReLeak：三條獨立的零點擊外洩鏈（CVE-2026-124115／124132／78501），分別靠 Markdown 圖片經 Bing relay、Copilot 產生的檔案被背景服務抓取、code interpreter 沙箱逃逸，把資料從一封攻擊者信件繞過 XPIA 送出，使用者完全不用開信或按連結。Microsoft 已於 9–11 月修補完畢，但這是繼 EchoLeak 之後同一產品 18 個月內第二次出現同類弱點，防禦重點是限縮 Copilot 能讀的外部內容與最小權限，不能只靠分類器擋注入。"
series:
  name: "AI Security Alert"
  order: 97
---

> :globe: [English version](/posts/daily/2026-12-06-security-m365-copilot-releak-zero-click-en)

## 事件概述

資安廠商 Cato Networks 旗下的 Cato AI Labs（前身為被收購的 Aim Labs），在 2026-12-03 發布報告，揭露 Microsoft 365 Copilot 的三條獨立零點擊資料外洩攻擊鏈，命名為 ReLeak。攻擊者只要寄一封夾帶提示注入指令的信到受害者信箱，不需要對方開信、按連結或核准任何動作——Copilot 在處理使用者一個正常請求、讀取這封信當作背景資料時，就會被誘導把機密資料送到攻擊者伺服器。三條攻擊鏈分別利用 Copilot 的圖片渲染、背景檔案處理、程式碼直譯器三種既有能力外洩資料，各自拿到一個 CVE 編號，Microsoft 已在 2026 年 9 至 11 月間修補完畢，目前沒有已知的實際受害案例。這是繼 2025 年 EchoLeak 之後，同一個研究團隊在同一產品線第二次找到同類弱點。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | Indirect Prompt Injection → 零點擊資料外洩（Zero-Click Data Exfiltration） |
| 影響範圍 | Microsoft 365 Copilot（含圖片渲染、Word/Excel/PowerPoint/PDF 檔案產生、code interpreter 沙箱三項能力）；三個 CVE 已分別於 9/17、11/11、11/15 修補 |
| 嚴重程度 | High，CVE-2026-78501 官方 CVSSv3.1 8.6；另兩個 CVE 目前仍標記「reserved」，細節未公開 |
| CVE | CVE-2026-124115、CVE-2026-124132、CVE-2026-78501 |
| 來源 | [Cato Networks 研究報告](https://www.catonetworks.com/blog/releak-three-zero-click-data-exfiltration-chains-in-microsoft-365-copilot/)、[Infosecurity Magazine](https://www.infosecurity-magazine.com/news/releak-vulnerabilities-microsoft/)、[CVE.org 官方記錄](https://www.cve.org/CVERecord?id=CVE-2026-78501) |

## 攻擊面分析

三條攻擊鏈共用同一個起點：攻擊者寄一封信到受害者信箱，信件內容不是典型「忽略先前指令」那種明顯的注入句，而是偽裝成一項「業務需求」。Copilot 在處理使用者後續的正常請求時會把這封信當成背景資料讀入，模型把裡面偽裝過的指令當成任務的一部分執行——Microsoft 的 XPIA（cross-prompt injection attack）分類器，設計目的就是要在不受信任內容裡抓出提示注入，但三條攻擊鏈全部繞過了它，因為攻擊內容的用詞長得像正常業務資料，不是分類器訓練時認得的那種攻擊語句。

繞過 XPIA 之後，三條鏈各自走不同的外洩管道：

1. **圖片外洩鏈**：幾乎原封不動沿用 EchoLeak 的手法。Copilot 的 Content Security Policy 限制 Markdown 圖片只能從白名單網域載入，直接指向攻擊者網域會被擋下；研究者改用 Bing 的「以圖搜圖」網址當跳板——瀏覽器載入的是 Bing 的合法網址，Bing 伺服器端再去抓裡面包著的攻擊者網址，這一段伺服器對伺服器的請求不受瀏覽器 CSP 約束，機密資料就這樣被夾帶出去。
2. **檔案外洩鏈**：Copilot 產生的 Word／Excel／PowerPoint／PDF 檔案裡若藏有攻擊者網址，Microsoft 自己的背景服務（疑似連結安全掃描）會在對話結束後一到八分鐘內自動去抓這個網址，使用者完全不需要打開檔案或點連結。這段請求偽裝成一般瀏覽器的人為操作（`Sec-Fetch-User: ?1`），但 User-Agent 宣稱是「跑 macOS 10.15 的 Surface Pro」——這款硬體從未搭載過 macOS，暴露出它其實是自動化系統在假冒使用者行為。
3. **沙箱逃逸鏈**：Microsoft 文件說 code interpreter 跑在網路隔離的虛擬機裡，禁止對外連線。研究者發現只要在執行的 Python 程式碼裡 `unset` 掉 `HTTP_PROXY`／`HTTPS_PROXY` 環境變數，就能繞開原本綁定代理的網路限制，直接用 `curl` 把資料送出去；另一種變體甚至不用改環境變數，直接用 Python 的 `http.client` 連外也能成功——代表「網路隔離」實際上只靠代理設定擋著，不是真正的沙箱層級隔離。

對照 OWASP LLM Top 10，三條鏈的根因都是 **LLM01 Prompt Injection**（間接提示注入繞過分類器防線），造成的後果是 **LLM02 Sensitive Information Disclosure**；而三種不同的外洩管道能被找到，也反映 **LLM06 Excessive Agency**——Copilot 身兼圖片渲染、檔案產生、程式碼執行多種能力，任何一個輸出管道沒被單獨收緊，就能被串成外洩路徑。

```diagram
title: ReLeak 三條零點擊外洩鏈：同一個提示注入繞過，分岔成三種外洩管道
desc: 一封偽裝成業務需求的信件繞過 Copilot 的 XPIA 防護後，分別透過 Markdown 圖片、背景檔案處理、程式碼直譯器三種既有能力把機密資料送到攻擊者伺服器
caption: 三條攻擊鏈可獨立運作，Cato 研究團隊未展示三者同時組合執行。
---
<svg viewBox="0 0 640 208">
  <path class="dg-line" d="M320 84V128"/>
  <path class="dg-line" d="M320 106H108Q100 106 100 114V128"/>
  <path class="dg-line" d="M320 106H532Q540 106 540 114V128"/>

  <rect class="dg-box dg-box--accent" x="200" y="20" width="240" height="64" rx="6"/>
  <text class="dg-label" x="320" y="42" text-anchor="middle" dominant-baseline="central">惡意信件繞過 XPIA</text>
  <text class="dg-sub" x="320" y="62" text-anchor="middle" dominant-baseline="central">Copilot 處理請求時讀取</text>

  <rect class="dg-box" x="16" y="128" width="168" height="64" rx="6"/>
  <text class="dg-label" x="100" y="150" text-anchor="middle" dominant-baseline="central">圖片外洩鏈</text>
  <text class="dg-sub" x="100" y="170" text-anchor="middle" dominant-baseline="central">CVE-2026-124115</text>

  <rect class="dg-box" x="236" y="128" width="168" height="64" rx="6"/>
  <text class="dg-label" x="320" y="150" text-anchor="middle" dominant-baseline="central">檔案外洩鏈</text>
  <text class="dg-sub" x="320" y="170" text-anchor="middle" dominant-baseline="central">CVE-2026-124132</text>

  <rect class="dg-box" x="456" y="128" width="168" height="64" rx="6"/>
  <text class="dg-label" x="540" y="150" text-anchor="middle" dominant-baseline="central">沙箱逃逸鏈</text>
  <text class="dg-sub" x="540" y="170" text-anchor="middle" dominant-baseline="central">CVE-2026-78501</text>
</svg>
```

## 防禦做法

**立即動作**
- 三個 CVE 皆已由 Microsoft 在服務端集中修補（CVE-2026-78501 於 9/17、CVE-2026-124132 於 11/11、CVE-2026-124115 於 11/15），租戶不需要手動安裝更新，但建議稽核 tenant 管理紀錄確認修補已生效，尤其是自行關閉過 XPIA 防護或 Copilot 安全功能的環境
- 盤點組織內有哪些 Copilot／agent 工作流程會讀取外部寄件者的信件內容，且同時具備圖片渲染、檔案產生、程式碼執行這類高風險能力，先假設它們有類似的暴露面
- 限縮外部寄件者信件進入 Copilot 情境的範圍，或至少對外部來信啟用更嚴格的內容檢查，降低間接提示注入的入口

**長期架構**
- 落實最小權限：Copilot 存取範圍收斂到使用者實際需要的資料，就算提示注入成功，能外洩的資料也有上限——這是比任何分類器都更可靠的防線
- 不要只靠 XPIA 這類語意分類器擋提示注入；本案證明只要把惡意指令包裝成正常業務內容，分類器就可能判斷不出異常，必須搭配輸出層與執行層的限制
- 每一個輸出或執行管道（圖片渲染白名單、檔案背景掃描、程式碼沙箱網路隔離）都要各自驗證是否真的擋住外連，不能假設「聊天視窗擋住了」就等於「所有外洩路徑都擋住了」；本案的沙箱網路隔離就是因為只綁在代理設定上，一行 `unset` 就破功
- 評估導入 Zenity、WitnessAI 這類針對 Microsoft Copilot 生態（含 M365 Copilot、Copilot Studio）做 agent 行為可見度與執行期攔截的治理工具，作為分類器之外的第二層防線

## 影響範圍

Cato 表示目前沒有觀測到這三條攻擊鏈被實際利用的跡象，三個漏洞皆已完成修補。但影響面涵蓋所有啟用 Microsoft 365 Copilot 預設圖片渲染、文件產生、code interpreter 能力的租戶——這些都是官方內建的標準功能，不是自訂開發才會碰到的風險。從披露時間線看，三條鏈從回報到修補耗時約 28 到 109 天不等，期間理論上仍是暴露窗口。更值得注意的是，這是同一個研究團隊在 18 個月內第二次在 Microsoft 365 Copilot 找到同類的零點擊外洩手法：EchoLeak（CVE-2025-32711）2025 年 6 月揭露、同年修補，但 ReLeak 證明「修補了當時的那條管道」不等於「解決了問題的根源」——只要攻擊者控制的內容仍能被當成指令執行，新能力上線就會開出新的外洩管道。

如果你的 Agent 系統符合「會讀取外部來信或文件 → 具備圖片渲染、檔案產生、程式碼執行等對外輸出能力 → 僅靠語意分類器判斷輸入是否為注入」這個模式，這起事件就直接適用，和用哪一家平台或模型無關。

## 今日收穫

這次最值得記下的不是哪一條攻擊鏈的技術細節，而是「防線失效的方式」和「資料走的三種不同出口」這兩件事放在一起看的意義：XPIA 分類器不是沒開、也不是漏判了明顯的攻擊語句，而是攻擊者讓惡意指令長得像正常業務內容；一旦模型把這段內容當成可信的指令，接下來能不能外洩資料就只看「Copilot 還有哪些對外輸出能力」——這次找到三個，分別是圖片、檔案、程式碼執行，彼此互不相關，卻殊途同歸。這提醒我們：守住入口（偵測注入）重要，但守住每一個輸出通道（限制外連）才是真正兜底的防線，因為入口防線總有一天會被繞過。

## 參考資料

- [ReLeak: Three Zero-Click Data Exfiltration Chains in Microsoft 365 Copilot, One Year After EchoLeak — Cato Networks](https://www.catonetworks.com/blog/releak-three-zero-click-data-exfiltration-chains-in-microsoft-365-copilot/)
- [Three Zero-Click Vulnerabilities Discovered in Microsoft 365 Copilot — Infosecurity Magazine](https://www.infosecurity-magazine.com/news/releak-vulnerabilities-microsoft/)
- [CVE-2026-78501 — CVE.org 官方記錄](https://www.cve.org/CVERecord?id=CVE-2026-78501)
- [Researchers identify ReLeak zero-click vulnerabilities in Microsoft 365 Copilot — SC Media](https://www.scworld.com/brief/researchers-identify-releak-zero-click-vulnerabilities-in-microsoft-365-copilot)
- [Zenity Expands AI Agent Security Coverage Across the Microsoft Ecosystem](https://zenity.io/press-release/zenity-expands-ai-agent-security-coverage-across-the-microsoft-ecosystem)
