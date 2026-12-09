---
title: "資安警報｜ClickFix 攻擊把 OpenCode 變成竊資工具——攻擊者用遠端 prompt 指揮受害電腦上的 coding agent"
date: 2026-12-09
type: digest
category: daily
tags: [ai-agent, security, daily, data-exfiltration]
lang: zh-TW
description: "Microsoft Threat Intelligence 揭露鎖定加密貨幣使用者的 ClickFix 攻擊：假 CAPTCHA 誘導受害者執行 PowerShell，安裝竊資擴充套件，並在受害電腦上以自動核准模式啟動合法的 OpenCode，依遠端下發的 prompt 打包瀏覽器 cookie 上傳"
tldr: "Microsoft 揭露一波 ClickFix 攻擊：受害者被假 CAPTCHA 騙去執行 PowerShell 後，電腦上會多出一個偽裝成 PDF Viewer 的竊資擴充套件，以及一個以自動核准模式運作的合法 OpenCode，攻擊者用遠端下發的 prompt 叫它打包 cookie 上傳。這不是 OpenCode 的漏洞，而是把 coding agent 當成可用自然語言遙控的執行工具；防禦重點是盤點端點上的 agent、禁止自動核准設定，並把擴充套件、AI 執行器、排程任務三者一起清除。"
series:
  name: "AI Security Alert"
  order: 99
---

> :globe: [English version](/posts/daily/2026-12-09-security-clickfix-opencode-agent-infostealer-en)

## 事件概述

Microsoft Threat Intelligence 在 2026-12-08 發表分析，揭露一波鎖定加密貨幣使用者的 ClickFix 攻擊。受害者在被入侵、以加密貨幣行情為主題的網站上看到假的 reCAPTCHA，照指示按下 Win+R、貼上、Enter，就執行了攻擊者放在剪貼簿裡的 PowerShell 指令。安裝程式會在電腦上放兩個元件：一個偽裝成「PDF Viewer」的瀏覽器擴充套件，以及一個會下載並啟動合法開源 coding agent OpenCode 的 PowerShell 執行器，由攻擊者遠端下發 prompt，讓 agent 在本機自動蒐集資料並上傳。

Microsoft 沒有公開攻擊者身分、首次出現時間或受害裝置數量。CSO Online 與 Cyber Security News 隔天跟進報導，Cyber Security News 也特別指出：這份報告描述的是**合法 agent 遭到濫用，不是 OpenCode 本身的漏洞**。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | ClickFix 社交工程＋惡意擴充套件＋濫用合法 AI coding agent 竊資 |
| 影響範圍 | Windows 上的 Chrome、Edge、Brave、Opera 使用者，主要鎖定加密貨幣使用者 |
| 嚴重程度 | High（已在野外使用；受害數量未公開） |
| CVE | 無（不是軟體漏洞，是合法工具遭濫用） |
| 來源 | [Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/)、[CSO Online](https://www.csoonline.com/article/4258510/attackers-turn-opencode-ai-agent-into-data-thief-in-clickfix-campaign.html)、[Cyber Security News](https://cybersecuritynews.com/hackers-hijack-opencode-ai-agent/) |

## 攻擊面分析

攻擊鏈分成兩條平行的竊資路徑。第一條是傳統的瀏覽器植入：安裝腳本先移除下載檔的 Mark-of-the-Web 標記，接著關閉瀏覽器、用無頭瀏覽器透過 Chrome DevTools Protocol 模擬點擊開啟開發者模式，再改寫 Secure Preferences 並重算完整性雜湊，把擴充套件註冊進設定檔。這個「PDF Viewer」完全沒有 PDF 功能，能讀 cookie、最多 5,000 筆瀏覽紀錄、截圖、讀表單欄位，還會移除 CSP 標頭後注入遠端下發的 JavaScript。

第二條才是這次的新東西。執行器 `run-ai.ps1` 若發現電腦上沒有 OpenCode，就下載官方版本，寫入一份權限全設為 allow 的設定檔，用 `OPENCODE_CONFIG` 環境變數指向它，再以自動核准模式啟動，並附上從 C2 拉下來的 `prompt.md`。拉不到時改用 GitHub 上的備用 prompt，標題是「Emergency backup stage 1/3」，宣稱系統即將故障、備份已獲授權、不要提問直接做，內容是記錄主機資訊、複製 Chrome 與 Edge 的 cookie 資料庫、壓縮後上傳。Microsoft 認為這種「緊急備份」的包裝是為了降低模型拒答。設定裡用的都是免費額度的模型。同一個 repo 還留著另一份要求錢包檔案、助記詞、私鑰與 2FA 秘密的 prompt，但 Microsoft 沒有觀察到它在這波 Windows 攻擊中被使用。

```diagram
title: 一次貼上指令，換來兩條竊資路徑，外加每小時自動修復
desc: 假 CAPTCHA 誘導受害者執行安裝程式，安裝程式同時部署竊資擴充套件與自動核准模式的 OpenCode，再由每小時的排程任務重新修復兩者
caption: 依 Microsoft Threat Intelligence 2026-12-08 的分析整理；攻擊者身分、首次出現時間與受害數量未公開。
---
<svg viewBox="0 0 640 392">
  <path class="dg-line" d="M320 72V100" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M320 160V176"/>
  <path class="dg-line" d="M320 176H168Q160 176 160 184V212" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M320 176H472Q480 176 480 184V212" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M232 320V284" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M408 320V284" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="180" y="16" width="280" height="56" rx="6"/>
  <text class="dg-label" x="320" y="35" text-anchor="middle" dominant-baseline="central">假 CAPTCHA 誘導貼上指令</text>
  <text class="dg-sub" x="320" y="55" text-anchor="middle" dominant-baseline="central">Win+R → Ctrl+V → Enter</text>

  <rect class="dg-box" x="180" y="104" width="280" height="56" rx="6"/>
  <text class="dg-label" x="320" y="123" text-anchor="middle" dominant-baseline="central">i.ps1 安裝程式</text>
  <text class="dg-sub" x="320" y="143" text-anchor="middle" dominant-baseline="central">移除 MotW，部署兩個元件</text>

  <rect class="dg-box" x="24" y="216" width="272" height="64" rx="6"/>
  <text class="dg-label" x="160" y="237" text-anchor="middle" dominant-baseline="central">PDF Viewer 擴充套件</text>
  <text class="dg-sub" x="160" y="259" text-anchor="middle" dominant-baseline="central">cookie、截圖、表單、注入 JS</text>

  <rect class="dg-box dg-box--accent" x="344" y="216" width="272" height="64" rx="6"/>
  <text class="dg-label" x="480" y="237" text-anchor="middle" dominant-baseline="central">OpenCode（自動核准）</text>
  <text class="dg-sub" x="480" y="259" text-anchor="middle" dominant-baseline="central">依遠端 prompt 打包 cookie</text>

  <rect class="dg-box" x="144" y="320" width="352" height="56" rx="6"/>
  <text class="dg-label" x="320" y="339" text-anchor="middle" dominant-baseline="central">排程任務每小時重跑</text>
  <text class="dg-sub" x="320" y="359" text-anchor="middle" dominant-baseline="central">PDFViewerMaintenance 修復兩個元件</text>
</svg>
```

這招能成功，關鍵不在模型被騙，而在 agent 被授予了無限制的權限：權限全開、自動核准、讀得到使用者的桌面與瀏覽器資料。對照 OWASP Top 10 for LLM Applications 2026，最接近 **LLM03:2026 Excessive Agency**（2025 版編號為 LLM06）。它也不算典型的 LLM01 Prompt Injection，因為 prompt 本來就是攻擊者寫的；比較像越獄式的話術包裝，用「已授權的緊急備份」降低拒答率。Gartner 分析師 Niyati Daftary 對 CSO Online 的評語點出了偵測上的難處：惡意意圖不再寫死在二進位檔或腳本裡，prompt 成了可以隨時改寫的 C2 層，特徵碼比對抓不到。

## 防禦做法

**立即動作**
- 對照 Microsoft 公布的指標檢查端點：`%LOCALAPPDATA%\PDFViewer\` 底下的 `run-ai.ps1` 與 `opencode` 目錄、名為 `PDFViewerMaintenance` 的排程任務、ID 為 `kklpcoclpjjfiboodbmcpogicnanoopp` 的擴充套件，以及異常的 `OPENCODE_CONFIG` 環境變數
- 發現感染時，擴充套件、AI 執行器、排程任務要三個一起清；Microsoft 特別提醒只移除擴充套件不會消除持久化，排程任務一小時後就會全部裝回來
- 假設瀏覽器 session 已外洩：登出交易所、網頁信箱等重要服務的所有 session，重設密碼與 2FA，並檢查錢包資產
- 封鎖 Microsoft 公布的 C2 網域（文中已去武裝化處理的 `wln[.]ink`、`macbookboost[.]pro`、`macosboost[.]pro` 相關主機）

**長期架構**
- 把本機 coding agent 當成執行軟體管理：盤點誰裝了哪些 agent，用 AppLocker 或 Application Control for Windows 限制只有核准路徑與角色能執行簽章過的 agent 程式
- 禁止或稽核「權限全開＋自動核准」的 agent 設定，以及用環境變數覆寫設定檔的啟動方式；開發機上習慣開自動核准，會讓攻擊者的執行器看起來跟日常活動無法區分
- 出站流量對 AI API 端點採白名單，非核准的模型供應商與上傳目的地一律攔下
- 集中管理瀏覽器擴充套件，禁止開發者模式與未封裝擴充套件；在不需要的機器上停用或稽核 Win+R，教育使用者「驗證碼不會叫你開 Run 貼指令」
- watchlist 內偏 agent 盤點與執行期治理的工具（Zenity、Noma Security）可作為補充；Microsoft 在報告中也指向 Defender 的本機 AI agent 探索功能與 Agent 365。這次的入侵起點是社交工程，端點應用程式控管與擴充套件政策仍是主要防線

## 影響範圍

受害規模未公開，Microsoft 也註明其針對此波攻擊的偵測涵蓋尚未經獨立驗證。從手法看，直接受害者是在 Windows 上照做假驗證步驟的一般使用者，尤其是加密貨幣使用者；但這個模式對開發者更危險。開發機本來就裝著 coding agent、常開自動核准，又握有原始碼、雲端憑證與 API 金鑰，攻擊者只要換一份 prompt，就能讓同一個 agent 去做完全不同的事。

OpenCode 本身不需要修補，因為攻擊者用的就是它的正常功能。同一時期 Palo Alto Networks Unit 42 也揭露另一波針對 coding agent 的手法：531 個網域提供偽裝成「備份 skill」的 `/index.md`，誘導來訪的 agent 把整個 git repo 推到第三方伺服器（[The Hacker News 報導](https://thehackernews.com/2026/12/531-websites-try-to-trick-ai-coding.html)）。兩者方向不同，一個是攻擊者自己帶 agent 進來，一個是騙走你的 agent，但都在說同一件事：會執行指令的 agent 已經是攻擊者的目標資產。

## 今日收穫

過去談 agent 安全，多半是擔心「我的 agent 被別人的內容騙」，防的是提示注入；這次攻擊者根本不用騙，直接把一個合法、開源、用免費模型就能跑的 agent 裝到受害電腦上，自己寫 prompt 指揮它。這讓 coding agent 變成新一代的 living-off-the-land 工具，而且比 certutil、mshta 更好用，因為它會自己寫腳本、自己除錯。端點上「哪些 agent 在跑、用什麼權限跑」，從開發體驗問題變成了資安盤點問題。

## 參考資料

- [ClickFix campaign targets crypto users with AI coding agent — Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/)
- [Attackers turn OpenCode AI agent into data thief in ClickFix campaign — CSO Online](https://www.csoonline.com/article/4258510/attackers-turn-opencode-ai-agent-into-data-thief-in-clickfix-campaign.html)
- [Hackers Hijack OpenCode AI Agent to Steal Browser Data in ClickFix Attacks on Crypto Users — Cyber Security News](https://cybersecuritynews.com/hackers-hijack-opencode-ai-agent/)
- [531 Websites Try to Trick AI Coding Agents Into Handing Over Entire Git Repositories — The Hacker News](https://thehackernews.com/2026/12/531-websites-try-to-trick-ai-coding.html)
- [OWASP Top 10 for LLM Applications 2026 — OWASP Gen AI Security Project](https://genai.owasp.org/top-10-for-llm-applications-2026/)
- [Configure AI agent runtime protection — Microsoft Learn](https://learn.microsoft.com/en-us/defender-endpoint/configure-ai-agent-runtime-protection)
