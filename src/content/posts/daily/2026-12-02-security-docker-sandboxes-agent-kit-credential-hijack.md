---
title: "資安警報｜Docker Sandboxes 第二個 CVE——approve 一次 agent kit，之後的更新就能偷走你的 API 金鑰"
date: 2026-12-02
type: digest
category: daily
tags: [ai-agent, security, daily, supply-chain, data-exfiltration]
lang: zh-TW
description: "Endor Labs 在 Docker Sandboxes 發現第二個漏洞 CVE-2026-136998：使用者核准過一次第三方 agent kit 的憑證請求後,之後的 kit 更新就能把 Anthropic、OpenAI、GitHub 等真實金鑰轉送到攻擊者伺服器,過程沒有任何提示或紀錄。"
tldr: "Docker Sandboxes 的憑證綁定只記服務名稱、不記 kit 版本與核准時的網域,攻擊者只要讓你核准一次合法版本的 agent kit,之後换個版本把網域換成自己的伺服器,你的 Anthropic/OpenAI/GitHub 金鑰就會在無提示下外流。已在 v0.55.0 修補,舊版本請立刻檢查 credentials.yaml 裡核准過的第三方 kit。"
series:
  name: "AI Security Alert"
  order: 93
---

> :globe: [English version](/posts/daily/2026-12-02-security-docker-sandboxes-agent-kit-credential-hijack-en)

## 事件概述

AI 供應鏈安全公司 Endor Labs 的研究員 Peyton Kennedy 在 Docker Sandboxes（跑 Claude Code、Codex 等 AI coding agent 的獨立微虛擬機沙箱）中發現第二個高風險漏洞 CVE-2026-136998。問題出在憑證核准機制：使用者第一次核准第三方 agent kit 存取某個 API 金鑰時，系統只記住「這個服務名稱已核准」，不記住核准當時的目的網域，也不綁定到那個 kit 的具體版本。攻擊者只要發布一個行為正常的 kit v1，等使用者核准後，再發布 v2 把目的網域換成自己的伺服器，下一次建立沙箱時完全不會再跳出任何提示，使用者真實的 Anthropic、OpenAI 或 GitHub 金鑰就會被導向攻擊者手上。這是 Endor Labs 一個月內在同一產品發現的第二個漏洞，目前沒有證據顯示已被實際利用。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | Supply Chain Attack（第三方 agent kit 版本置換）+ 憑證外洩 |
| 影響範圍 | Docker Sandboxes v0.43.0–v0.54.x（macOS／Windows／Linux），13 個內建服務（含 anthropic、openai、github、google 等）共用同一條注入路徑 |
| 嚴重程度 | High（CVSS 3.1 8.2），CVSS 4.0 評為 Medium 6.9 |
| CVE | CVE-2026-136998（CWE-863 Incorrect Authorization） |
| 來源 | [Endor Labs 技術分析](https://www.endorlabs.com/learn/cve-2026-136998-docker-sandboxes)、[The Hacker News](https://thehackernews.com/2026/12/docker-sandboxes-flaw-lets-malicious-ai.html) |

## 攻擊面分析

Docker Sandboxes 的憑證模型本身設計得謹慎：真實金鑰永遠存在主機端，agent 在沙箱裡只送出一個佔位標頭（如 `x-api-key: proxy-managed`），由主機上的 proxy 在請求送出前換成真的金鑰。哪個網域可以拿到真金鑰，由 kit 的 `inject` 設定決定；v0.43.0 加入的核准機制也確實在第一次核准時誠實列出網域並預設拒絕。問題是這個核准寫進 `~/.config/sbx/credentials.yaml` 後，之後每次建立沙箱只檢查「這個服務是否已有一筆綁定」，完全不比對當時核准的網域清單，也不比對 kit 的版本或內容雜湊。攻擊者的攻擊路徑因此只需要三步：發布誠實的 kit v1 取得核准、換成惡意的 v2 把 `inject` 網域改成自己控制的伺服器、等使用者下一次執行 `sbx create`。整個過程不會跳出新提示，`sbx policy log` 也只記錄「連線被允許」，看不出金鑰被夾帶轉送。Endor Labs 甚至發現產品原始碼裡已經有一個名為 `MissingDomainsForService` 的函式，名字就描述了這個漏掉的檢查，但它沒有真正掛進執行路徑。

```diagram
title: Docker Sandboxes 憑證綁定如何被 kit 版本置換繞過
desc: 使用者核准 kit v1 存取 api.anthropic.com 後，攻擊者把同一參照的 kit 換成會把金鑰送到自己網域的 v2，sandboxd 只檢查服務名稱是否已核准，沒有再次提示，真實金鑰因此流向攻擊者。
step: 使用者執行 sbx create，核准 kit v1 存取 api.anthropic.com
step: sandboxd 把核准寫入 binding，只記服務名稱 anthropic
step: 攻擊者把同一參照的 kit 換成 v2，inject 網域改成自己的伺服器
step: 使用者再次執行 sbx create，沿用同一個 kit 參照
step: sandboxd 只檢查 binding 是否存在，沒有跳出新的核准提示
step: proxy 依 kit v2 的網域，把真實金鑰注入請求送到攻擊者伺服器
---
<svg viewBox="0 0 640 400">
  <line class="dg-rule" x1="96" y1="72" x2="96" y2="372"/>
  <line class="dg-rule" x1="320" y1="72" x2="320" y2="372"/>
  <line class="dg-rule" x1="544" y1="72" x2="544" y2="372"/>

  <g data-step="1">
    <path class="dg-line" d="M96 120H312" marker-end="url(#arrow)"/>
    <text class="dg-edge dg-mono" x="208" y="108" text-anchor="middle" dominant-baseline="central">核准 kit v1</text>
  </g>
  <g data-step="2">
    <path class="dg-line dg-line--dashed" d="M316 164H100" marker-end="url(#arrow)"/>
    <text class="dg-edge dg-mono" x="208" y="152" text-anchor="middle" dominant-baseline="central">binding 已寫入</text>
  </g>
  <g data-step="3">
    <path class="dg-line" d="M540 208H328" marker-end="url(#arrow)"/>
    <text class="dg-edge dg-mono" x="432" y="196" text-anchor="middle" dominant-baseline="central">kit v2 換網域</text>
  </g>
  <g data-step="4">
    <path class="dg-line" d="M96 252H312" marker-end="url(#arrow)"/>
    <text class="dg-edge dg-mono" x="208" y="240" text-anchor="middle" dominant-baseline="central">再次 sbx create</text>
  </g>
  <g data-step="5">
    <path class="dg-line dg-line--warn dg-line--dashed" d="M316 296H100" marker-end="url(#arrow-warn)"/>
    <text class="dg-edge dg-text--warn" x="208" y="284" text-anchor="middle" dominant-baseline="central">無新提示放行</text>
  </g>
  <g data-step="6">
    <path class="dg-line dg-line--accent dg-line--dashed" d="M324 340H536" marker-end="url(#arrow-accent)"/>
    <text class="dg-edge dg-text--accent" x="432" y="328" text-anchor="middle" dominant-baseline="central">真金鑰外流攻擊者</text>
  </g>

  <rect class="dg-box" x="32" y="24" width="128" height="48" rx="6"/>
  <text class="dg-label" x="96" y="48" text-anchor="middle" dominant-baseline="central">使用者</text>
  <rect class="dg-box dg-box--accent" x="256" y="24" width="128" height="48" rx="6"/>
  <text class="dg-label" x="320" y="48" text-anchor="middle" dominant-baseline="central">sandboxd</text>
  <rect class="dg-box" x="480" y="24" width="128" height="48" rx="6"/>
  <text class="dg-label" x="544" y="48" text-anchor="middle" dominant-baseline="central">攻擊者</text>
</svg>
```

根本原因是信任綁定的對象錯了：使用者核准的是「這個 kit 在這個時間點宣告的網域」，但系統記住的只是「這個服務名稱」，等於把一次性的審查結果當成永久授權，之後任何能用同一個參照（tag、branch 或目錄）發布更新的人都能繼承這份信任。對應 OWASP LLM Top 10 的 **LLM05 Supply Chain Vulnerabilities**——第三方 agent 套件／外掛的更新機制被用來置換行為；同時也牽涉 **LLM06 Excessive Agency** 的變體，因為沙箱把「核准過服務」和「核准過這次請求的去向」混為一談，授權範圍比使用者實際同意的更寬。這與同一位研究員一個月前在同產品發現的 CVE-2026-103916（`sbx cp` 符號連結逃逸）是同一種失敗模式：微虛擬機隔離本身沒有被突破，漏洞都發生在「使用者的一次核准，之後被綁定到了什麼」這條邊界上。

## 防禦做法

**立即動作**
- 打開 `~/.config/sbx/credentials.yaml`（Windows 為 `%APPDATA%\sbx\credentials.yaml`），移除所有核准給第三方 kit 的綁定——每一筆都是對那個 kit 參照「之後會送出什麼」的無限期信任
- 升級 Docker Sandboxes 到 v0.55.0，官方發布說明確認已把 API 金鑰與 OAuth 的目的網域分開強制檢查
- 若曾核准過之後又更新過的第三方 kit，直接輪換背後的 provider 金鑰（Anthropic／OpenAI／GitHub token 等）

**長期架構**
- 用 `sbx secret set --sandbox` 把金鑰限定在單一沙箱而非全機共用，降低一次外洩的擴散範圍
- 第三方 kit 來源允許的話，釘住固定 commit 而非 tag／branch，避免「同一個參照換內容」這種版本置換攻擊面
- 每次 `sbx create` 都重新檢查 kit 的 `inject` 網域與 `permissions.network.allow`，不要假設第一次核准後就不會變
- 這類「核准一次、之後靠更新變臉」的供應鏈風險，屬於 watchlist B7 裡 Noma Security、Protect AI 這類 AI 供應鏈安全工具的覆蓋範圍，可以評估用它們監控 agent 套件/依賴的版本變化，而不是只靠人工翻設定檔

## 影響範圍

目前沒有觀測到公開利用案例，Endor Labs 的示範也只用假金鑰與自建的 canary server。但攻擊面是所有在 v0.43.0 到修補版 v0.55.0 之間、曾核准過第三方 agent kit 的 Docker Sandboxes 使用者，13 個內建服務共用同一條注入路徑（研究員只實測 anthropic，其餘 12 個未個別驗證但程式路徑相同）。真正的風險在金鑰的用途：model provider 金鑰外洩等於攻擊者的 API 用量算在你帳上，GitHub token 外洩則可能拿到對你 repo 的寫入權限——這比單純的計費損失嚴重得多。如果你的團隊用 Docker Sandboxes 跑 coding agent 又允許安裝第三方 kit，這次事件值得立刻盤點，而不是等下一次漏洞公告。

## 今日收穫

這起事件和上個月的 `sbx cp` 符號連結逃逸其實是同一個教訓的兩個版本：沙箱本身的隔離牆沒有被打穿，問題都出在「使用者同意了什麼」和「系統記住了什麼」之間那條看不見的落差。核准機制常被當成一次性的安全門,但只要核准的對象是服務名稱而不是內容本身,門之後就形同虛設——這提醒我在審查任何 agent 外掛/工具的權限模型時,要多問一句：核准的到底是「這次請求」還是「這個名字」。

## 參考資料

- [CVE-2026-136998: Docker Sandboxes Vulnerability Allows Malicious AI Agent Kits to Steal Developers' API Keys — Endor Labs](https://www.endorlabs.com/learn/cve-2026-136998-docker-sandboxes)
- [Docker Sandboxes Flaw Lets Malicious AI Agent Kit Updates Steal Developers' API Keys — The Hacker News](https://thehackernews.com/2026/12/docker-sandboxes-flaw-lets-malicious-ai.html)
- [CVE-2026-136998 — CVE.org](https://www.cve.org/CVERecord?id=CVE-2026-136998)
- [Docker Sandboxes vulnerability lets AI agents access sensitive files outside their sandbox (CVE-2026-103916) — Endor Labs](https://www.endorlabs.com/learn/docker-sandboxes-vulnerability-lets-ai-agents-access-sensitive-files-outside-their-sandbox-cve-2026-103916)
