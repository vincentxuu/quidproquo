---
title: "資安警報｜「TrojanPony」事件：假冒熱門 AI coding skill 夾帶 Windows 木馬，已擴散 487 個 repo"
date: 2026-12-01
type: digest
category: daily
tags: [ai-agent, security, daily, supply-chain]
lang: zh-TW
description: "AIR Security 研究團隊發現，攻擊者自 2026 年 7 月起發佈假冒熱門 AI coding skill（如 ponytail、andrej-karpathy-skills）的「改良版」，內藏側載惡意 DLL 啟動的 Windows 木馬 MopsStealer，目前已擴散到 487 個公開 repo，部分受害 skill 仍掛在 skills.sh 上並通過三個第三方掃描器的 PASS 判定。"
tldr: "攻擊者從 2026 年 7 月起發假冒版的熱門 AI coding skill，安裝或使用時側載惡意 DLL 啟動 Windows 木馬 MopsStealer，再用偷到的 GitHub token 感染其他可信 repo；目前已擴散到 487 個公開 repo，部分惡意 skill 仍掛在 skills.sh 上且通過三個掃描器的 PASS 判定。防禦要把 skill 當成一般相依套件治理：只從內部驗證過的來源安裝、釘版本、審查異動，不能只看星數或掃描器結果。"
series:
  name: "AI Security Alert"
  order: 92
---

> :globe: [English version](/posts/daily/2026-12-01-security-trojanpony-fake-skills-mopsstealer-en)

## 事件概述

安全研究公司 AIR Security 的研究團隊披露一項名為「TrojanPony」的供應鏈攻擊：攻擊者自 2026 年 7 月 26 日起，用帳號 `0xwilliamortiz` 在 GitHub 發佈多個熱門 AI coding agent skill／plugin 的「改良版」假冒副本（如 `ponytail-improved`、`agents-council`、`andrej-karpathy-skills`），外觀與原版功能一致，但額外夾帶一套會側載惡意 DLL、啟動 Windows 木馬的攻擊套件。原帳號已被 GitHub 下架，但 413 個散落在其他帳號的副本仍在流通；11 月起攻擊者又擴大到 AI 桌面應用程式誘餌、一個假的《GTA VI》PC 移植版，以及用偷來的 GitHub token 直接把惡意程式碼寫進真實開發者維護的信任 repo。截至研究公開當天（11 月 26 日），整個行動已累計影響 487 個公開 repo，部分惡意 skill 至今仍掛在 skill 市集 skills.sh 上，並通過三個獨立掃描器的 PASS 判定。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | AI Agent Skill 供應鏈攻擊（假冒套件＋側載惡意程式） |
| 影響範圍 | 487 個公開 GitHub repo（413 個假冒 skill 副本、50 個誘餌 fork、20 個遭挾持的可信開發者 repo、3 個 AI 應用程式誘餌、1 個遊戲誘餌），波及安裝 `~/.claude/skills`、`~/.claude/plugins` 等目錄下對應套件的開發者 |
| 嚴重程度 | High（持久化竊密木馬＋可用偷到的 token 擴大感染，無 CVE 編號——這是惡意套件而非程式漏洞） |
| CVE | 無 |
| 來源 | [AIR Security 原始研究](https://www.air.security/blog-posts/trojanpony)、[Dark Reading 獨立報導](https://www.darkreading.com/application-security/trojanpony-ai-coding-tools-malware-400-repos) |

## 攻擊面分析

攻擊路徑分四步：第一步，攻擊者把假冒 skill 包裝成與原版幾乎一模一樣的「改良版」，唯一差異是資料夾裡多了兩個檔案——一個是重新命名過的 Notepad++ 官方簽章更新程式（`GUP.exe`），一個是惡意的 `libcurl.dll`。第二步，使用者安裝或使用該 skill 時（例如 `ponytail-improved` 的安裝腳本、或 `agents-council` 每次呼叫 council 時都會跑一次），觸發這個被重新命名的簽章執行檔。第三步，執行檔側載同資料夾裡的 `libcurl.dll`——DLL 偽造了 56 個假的 curl 函式，一旦被呼叫就加入 Windows Defender 排除路徑、解密出木馬本體寫進 `%TEMP%` 並執行。第四步，木馬 MopsStealer 以 `RuntimeBroker.exe` 的名義持久化，掛上四個排程任務、繞過 UAC、竄改 AMSI，連回攻擊者的 C2（已觀察到四組不同網域，外加 64 個 DuckDNS 備援名稱），竊取瀏覽器憑證與各種 token。

根本原因有兩層：一是 AI coding skill／plugin 的發佈生態目前近乎零審查——任何人都能在 skills.sh 這類市集或 GitHub 上發佈一個「看起來像」知名套件的副本，使用者判斷是否安裝多半只看名稱、星數與掃描器結果，而星數可以買、掃描器可能根本沒解析到惡意的那個 DLL。二是這次濫用的是作業系統層面的側載（DLL side-loading）而非程式碼漏洞：一個合法簽章的執行檔，只要跟惡意 DLL 放在同一個資料夾，Windows 的動態連結查找順序就會優先載入本地那份——這代表「signed binary」本身不足以證明安全，簽章驗證的是檔案完整性，不是它身旁放了什麼。攻擊後期還疊加了第三層：攻擊者拿到開發者 Akagi201 的 GitHub token 後，直接把惡意程式碼 commit 進對方維護的 20 個 repo（包括 3,300 星的 `learning-cmake`），並加了一個把 CI 機密外傳到 Telegram 的 workflow，讓單一帳號遭竊直接波及其下游所有專案。

對照 OWASP LLM Top 10，這是典型的 **LLM05 Supply Chain Vulnerabilities**：攻擊面不在模型或 prompt，而在「我們信任的第三方元件」本身。它和過去 npm／PyPI 惡意套件的差異只在載體換成了 AI coding agent 的 skill／plugin——本質仍是「開發者看名字、看星數決定要不要裝一個第三方元件」，只是這次第三方元件的使用者是 agent 而不是人。

```diagram
title: TrojanPony 的四段攻擊鏈
desc: 從假冒 skill 到竊密木馬，再到用偷來的 token 感染真實可信 repo。
step: 攻擊者發佈「改良版」熱門 skill，外觀與原版一致、星數造假
step: 開發者安裝或使用該 skill，觸發重新命名的簽章執行檔
step: 執行檔側載同資料夾的惡意 DLL，加入 Defender 排除路徑
step: DLL 解密並啟動木馬 MopsStealer，持久化、繞過 UAC／AMSI、連回 C2
step: 竊得的 GitHub token 用來把惡意碼寫進其他可信 repo，擴大感染
---
<svg viewBox="0 0 680 460">
  <line class="dg-rule" x1="340" y1="60" x2="340" y2="440"/>

  <rect class="dg-box" x="188" y="8" width="304" height="48" rx="6"/>
  <text class="dg-label" x="340" y="32" text-anchor="middle" dominant-baseline="central">TrojanPony 攻擊鏈</text>

  <g data-step="1">
    <rect class="dg-box" x="48" y="76" width="260" height="56" rx="6"/>
    <text class="dg-label" x="178" y="104" text-anchor="middle" dominant-baseline="central">假冒 skill（星數造假）</text>
    <path class="dg-line" d="M340 132V160" marker-end="url(#arrow)"/>
  </g>

  <g data-step="2">
    <rect class="dg-box" x="48" y="160" width="260" height="56" rx="6"/>
    <text class="dg-label" x="178" y="188" text-anchor="middle" dominant-baseline="central">安裝／使用時觸發簽章 exe</text>
    <path class="dg-line" d="M340 216V244" marker-end="url(#arrow)"/>
  </g>

  <g data-step="3">
    <rect class="dg-box dg-box--accent" x="48" y="244" width="260" height="56" rx="6"/>
    <text class="dg-label" x="178" y="272" text-anchor="middle" dominant-baseline="central">側載惡意 DLL，關閉 Defender</text>
    <path class="dg-line dg-line--accent" d="M340 300V328" marker-end="url(#arrow-accent)"/>
  </g>

  <g data-step="4">
    <rect class="dg-box dg-box--accent" x="48" y="328" width="260" height="56" rx="6"/>
    <text class="dg-label" x="178" y="356" text-anchor="middle" dominant-baseline="central">MopsStealer 持久化、連回 C2</text>
    <path class="dg-line dg-line--dashed" d="M340 384V412" marker-end="url(#arrow)"/>
  </g>

  <g data-step="5">
    <rect class="dg-box" x="48" y="412" width="260" height="40" rx="6"/>
    <text class="dg-label" x="178" y="432" text-anchor="middle" dominant-baseline="central">偷 token 感染其他可信 repo</text>
  </g>
</svg>
```

## 防禦做法

**立即動作**
- 檢查自己或團隊的 `~/.claude/skills`、`~/.claude/plugins/marketplaces` 等 agent skill／plugin 安裝目錄，有沒有名稱接近 `ponytail`、`andrej-karpathy-skills`、`agents-council`、`ratchet`、`humanizer-cli`、`openclaude`、`FlashKDA`、`yoinks`、`claude-code-skills` 的套件，尤其是帳號來源不是官方或知名維護者的版本
- 在上述目錄裡尋找資料夾中同時出現一個 `.exe` 與 `libcurl.dll` 的組合——這是這次攻擊套件的共同特徵，正常的 skill 不該帶著可執行檔
- 若曾安裝過受影響套件：視為已淪陷處理，從乾淨裝置重設所有該機器上存放過的憑證與 token，並檢查 GitHub 安全紀錄裡是否有自己沒做過的 commit 或新增的 workflow（尤其是會把 secrets 外傳到 Telegram 或其他外部服務的 workflow）
- 不要只看 skill 市集（skills.sh 等）上的掃描器結果就判定安全——這次事件裡三個獨立掃描器都把惡意版本判為 PASS

**長期架構**
- 把 agent skill／plugin 當成一般第三方相依套件治理：只從內部驗證過的來源或鏡像安裝，用 allowlist 取代「開發者想裝就能從公開市集裝」，同時釘版本、更新前審查差異，不要只憑星數或熱度判斷
- 對 skill 安裝與執行流程套用最小權限：安裝腳本不該有理由跑隱藏視窗的提權執行檔，agent 平台本身應限制 skill 安裝階段可觸發的動作（例如禁止直接啟動外部執行檔）
- 可考慮導入 Netzilo 這類 agent／MCP 執行層治理工具，在 CI／開發機層級對 agent 能安裝與呼叫的 skill 做 allowlist 與執行監控，而不是只依賴市集自己的掃描器
- 把開發者機器上的憑證／token 當成高價值資產保護：單一遭竊的 GitHub token 在這次事件裡就直接波及了一名開發者維護的 20 個下游 repo，啟用 token 的最小範圍與短效期能降低這類擴散的半徑

## 影響範圍

截至 AIR Security 公開研究當天（11 月 26 日），整個行動已確認影響 487 個公開 repo，其中 413 個是分散在不同帳號下的假冒 skill 副本，另外還有 50 個誘餌 fork、20 個遭挾持的可信開發者 repo、3 個 AI 應用程式誘餌與 1 個遊戲誘餌；原始散布帳號被 GitHub 下架後，攻擊基礎設施（C2 網域與備援 DuckDNS 名稱）截至研究公開當天仍持續運作。由於原帳號的 repo 被刪除前已被他人大量 fork，光靠移除原帳號並不能清除整個行動——這代表受害範圍很可能比目前統計到的 487 個 repo 更廣，且會持續增加。對任何讓 AI coding agent 自動安裝第三方 skill 或 plugin 的開發流程，這起事件說明「skill 市集的掃描器判定 PASS」不能當作安全保證，供應鏈風險評估需要把 skill／plugin 這一層也納入，而不是只盯著 npm、PyPI 這類傳統套件登錄系統。

## 今日收穫

過去談 AI agent 供應鏈風險，焦點多放在 MCP server 或 npm／PyPI 套件這類「有明確登錄系統、至少理論上能審查」的環節；這次事件提醒我，skill／plugin 市集目前幾乎是審查真空——沒有官方登錄機構，任何人都能發一個看起來眼熟的副本，而且攻擊者後期示範了「一旦拿到一個開發者的 token，就能把攻擊面從個人電腦直接擴散到對方維護的所有下游 repo」，讓單點淪陷的影響半徑遠大於傳統認知。對於已經習慣用 skill／plugin 擴充 coding agent 能力的工作流程，這代表要用審查第三方套件的同一套謹慎程度（來源、版本釘選、程式碼審查）去對待每一個要安裝的 skill。

## 參考資料

- [AIR Security：TrojanPony 原始研究（含完整 IOC 清單）](https://www.air.security/blog-posts/trojanpony)
- [Dark Reading：'TrojanPony' Targets AI Coding Tools, Sends Malware Galloping Across 400+ Repos](https://www.darkreading.com/application-security/trojanpony-ai-coding-tools-malware-400-repos)
- [Notebookcheck：Fake Claude Code skills install a Windows password stealer](https://www.notebookcheck.net/Fake-Claude-Code-skills-install-a-Windows-password-stealer.1462721.0.html)
- [abuse.ch：MopsStealer family tracking](https://abuse.ch)
