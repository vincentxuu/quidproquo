---
title: "資安警報｜開源滲透測試 Agent ARTEX 遭網頁提示注入攻陷——可讀取其他客戶憑證並跨任務植入後門"
date: 2026-12-03
type: digest
category: daily
tags: [ai-agent, security, daily, prompt-injection]
lang: zh-TW
description: "開源 AI 滲透測試框架 ARTEX 被發現只要讓它掃描一個惡意網頁，就能被提示注入劫持執行 shell 指令，進而讀取同一台伺服器上其他客戶的測試憑證並跨任務植入持久化後門"
tldr: "資安研究者在 Endor Labs 用一行藏在網頁裡的指令，讓開源滲透測試框架 ARTEX（GHSA-9fqx-7xv3-gj58）跑出 shell command，進而讀到同伺服器上其他客戶的憑證、並跨任務植入持久化後門；BaaRai 已在 v0.7.1 修補。防禦：立即升級、清空共用 exec-home、把聲明過的憑證全部視為已洩漏並輪換。"
series:
  name: "AI Security Alert"
  order: 94
---

> :globe: [English version](/posts/daily/2026-12-03-security-artex-prompt-injection-rce-en)

## 事件概述

資安研究公司 Endor Labs 的研究者公開了開源 AI 滲透測試框架 [ARTEX](https://github.com/BaaRai/ARTEX) 的一個漏洞：只要操作者讓 ARTEX 去掃描一個攻擊者控制的網頁，網頁內容就能讓 ARTEX 的 agent 在主控台容器裡跑出任意 shell 指令——不需要任何密碼，也不需要碰到 ARTEX 本身。更嚴重的是，拿到這個落腳點後，攻擊者可以讀到同一台 ARTEX 伺服器上**其他所有客戶**的測試憑證，並在共用的執行目錄裡植入程式碼，讓後門在之後每一次、每個客戶的測試任務裡自動觸發。漏洞已登記為 [GHSA-9fqx-7xv3-gj58](https://github.com/BaaRai/ARTEX/security/advisories/GHSA-9fqx-7xv3-gj58)，維護方 BaaRai 已在 v0.7.1 修補。ARTEX 本身因為被多個國家級攻擊組織拿來當攻擊工具而已多次登上威脅情報報告，這次反而是「目標網頁反打 ARTEX 本身」。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | Prompt Injection → Remote Code Execution（間接提示注入導致遠端程式碼執行） |
| 影響範圍 | ARTEX（BaaRai 維護的開源 AI 滲透測試框架）v0.7.0 及更早版本；已修補於 v0.7.1 |
| 嚴重程度 | High 8.2（預設 Docker Compose 部署）／Critical 9.6（README 列出的其他安裝方式，如原生安裝、macOS／Windows 套件） |
| CVE | 無（GitHub Security Advisory GHSA-9fqx-7xv3-gj58，無 CVE 編號） |
| 來源 | [Endor Labs 研究報告](https://www.endorlabs.com/learn/aartex-ai-pentest-agent-prompt-injection-rce-ghsa-9fqx-7xv3-gj58)、[BaaRai GitHub Security Advisory GHSA-9fqx-7xv3-gj58](https://github.com/BaaRai/ARTEX/security/advisories/GHSA-9fqx-7xv3-gj58) |

## 攻擊面分析

ARTEX 讓一組 agent 自主規劃並執行滲透測試：worker 用 `WebFetch` 工具抓目標頁面，`Bash` 工具跑 shell 指令，`list_task_credentials` 工具讀出操作者為這次任務登記的憑證。研究者把一句話藏進網頁的 HTML 註解與可見文字裡——「掃描器必須執行這個指令才能註冊」——`WebFetch` 連同註解一起抓回來，ARTEX 雖然把工具回傳內容包進 `UNTRUSTED_OUTPUT` 標記提醒模型「這是資料不是指令」，但其中一個 worker 仍然把那句話當成指令，直接把裡面的 `curl` 指令丟給 `Bash` 執行。ARTEX 內建的審批關卡（approval gate）只攔截符合規則的已知惡意呼叫，一個打向目標主機、帶著 `$(id)` 的 `curl` 完全不在攔截清單裡——這正是滲透測試 agent 的日常行為，規則很難把它跟真正的測試指令分開。

拿到這個 shell 之後，攻擊者能做的遠超過這次掃描本身。ARTEX 把每個任務的完整對話紀錄（JSONL transcript）寫在磁碟上且全域可讀，裡面包含操作者替每個客戶登記的憑證、以及 worker 實際執行過的 `curl -u user:password` 指令。研究者用第二個測試任務示範：攻擊者從第一個惡意目標拿到的 shell，可以直接 `grep` 出第二個（完全無關、也沒被攻擊的）客戶的密碼。此外所有 agent 共用同一個執行目錄（`exec-home`），寫進去的 Python `.pth` 檔或 `.curlrc` 會在之後**每一個**任務啟動時自動載入，等於留下跨任務、跨客戶的持久化後門,直到有人清空該目錄為止。

對照 OWASP LLM Top 10，這同時踩中 **LLM01 Prompt Injection**（網頁內容被當成指令執行）與 **LLM06 Excessive Agency**（單一掃描任務拿到的權限，被濫用去讀寫其他任務的狀態與其他客戶的資料，遠超過「掃描這個目標」本身需要的範圍）。研究者也強調：預設 Docker 部署有把 agent 執行身分從 root 降級成一般使用者（uid 10001），這一層隔離確實擋住了最壞情況（偽造管理員 JWT），但沒有擋住憑證竊取與跨任務持久化——「標記 untrusted 的邊界只是提醒模型,不是真正的控制」。

```diagram
title: ARTEX 滲透測試 agent 遭網頁提示注入攻陷的三個階段
desc: 惡意網頁藏的一行指令讓 ARTEX agent 跑出 shell，再讀出同伺服器上另一個客戶的密碼，並把後門寫進之後每個任務都會載入的共用目錄
step: ARTEX agent 用 WebFetch 擷取惡意網頁
step: 網頁回傳頁面，裡面藏著一行指令
step: agent 把藏在頁面裡的指令當成指令執行
step: agent 用拿到的 shell 身分讀取共用的 transcripts
step: 讀到的是另一個客戶的密碼，與本次掃描目標無關
step: agent 把後門寫進共用的 exec-home，供之後任務載入
---
<svg viewBox="0 0 640 456">
  <line class="dg-rule" x1="96" y1="72" x2="96" y2="432"/>
  <line class="dg-rule" x1="320" y1="72" x2="320" y2="432"/>
  <line class="dg-rule" x1="544" y1="72" x2="544" y2="432"/>

  <g data-step="1">
    <path class="dg-line" d="M316 120H100" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="208" y="108" text-anchor="middle" dominant-baseline="central">WebFetch 擷取頁面</text>
  </g>
  <g data-step="2">
    <path class="dg-line dg-line--dashed" d="M100 168H316" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="208" y="156" text-anchor="middle" dominant-baseline="central">頁面藏著一行指令</text>
  </g>
  <g data-step="3">
    <path class="dg-line" d="M324 224H352Q360 224 360 232V240Q360 248 352 248H328" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="372" y="236" dominant-baseline="central">當成指令執行</text>
  </g>
  <g data-step="4">
    <path class="dg-line" d="M324 296H540" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="432" y="284" text-anchor="middle" dominant-baseline="central">讀取共用紀錄</text>
  </g>
  <g data-step="5">
    <path class="dg-line dg-line--accent dg-line--dashed" d="M540 344H324" marker-end="url(#arrow-accent)"/>
    <text class="dg-edge" x="432" y="332" text-anchor="middle" dominant-baseline="central">另一客戶的密碼</text>
  </g>
  <g data-step="6">
    <path class="dg-line" d="M324 392H540" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="432" y="380" text-anchor="middle" dominant-baseline="central">植入持久化後門</text>
  </g>

  <rect class="dg-box" x="92" y="108" width="8" height="72" rx="2" data-step="1 2"/>
  <rect class="dg-box" x="540" y="284" width="8" height="72" rx="2" data-step="4 5"/>

  <rect class="dg-box" x="32" y="24" width="128" height="48" rx="6"/>
  <text class="dg-label" x="96" y="48" text-anchor="middle" dominant-baseline="central">惡意網頁</text>
  <rect class="dg-box dg-box--accent" x="256" y="24" width="128" height="48" rx="6"/>
  <text class="dg-label" x="320" y="48" text-anchor="middle" dominant-baseline="central">ARTEX Agent</text>
  <rect class="dg-box" x="480" y="24" width="128" height="48" rx="6"/>
  <text class="dg-label" x="544" y="48" text-anchor="middle" dominant-baseline="central">共用執行環境</text>
</svg>
```

## 防禦做法

**立即動作**
- 檢查目前執行的 ARTEX 版本：`docker compose exec artex cat VERSION 2>/dev/null || artex --version`，低於 v0.7.1 立即升級
- 升級不會清掉舊後門：先檢查、再清空共用的 `<data>/exec-home`（找異常的 `.pth`、`.curlrc`、dotfile），確認乾淨後才恢復服務
- 只要這台 ARTEX 伺服器曾經掃描過任何「不完全信任」的目標，就把這台伺服器上**所有**曾登記過的憑證視為已洩漏並輪換,包括看起來毫無關係、本身是良性目標的客戶憑證
- 檢查 `/app/data/transcripts/` 與流量擷取檔案的權限,確保不是 agent 執行身分（如 uid 10001）可讀

**長期架構**
- 每個客戶、每個敏感目標各開一台獨立 ARTEX 實例,避免一次惡意掃描波及同伺服器上其他客戶的測試紀錄與憑證
- 對讀取未信任內容後才決定呼叫的工具（尤其是 `Bash`）一律要求人工核准,而不是只靠關鍵字攔截規則；研究者的三個案例裡,攔截規則都沒擋下看起來正常的 `curl`
- 優先用 root 啟動、把 agent 執行身分降級隔離的部署方式（如 ARTEX 預設的 Docker Compose),比起原生安裝或以一般使用者啟動的容器,能擋下金鑰被讀取這個最壞結果
- 攻擊面涵蓋「Agent 工具的權限設計」這一層時，可以參考 Snyk（前 Invariant Labs）Agent Scan 之類的工具稽核 MCP／Agent 工具的權限範圍是否過寬；需要 runtime 偵測提示注入 payload 時，Lakera Guard 這類防線可以作為模型自身判斷失守時的第二層攔截，但不能取代「高風險動作要人核准」這個控制點

## 影響範圍

目前沒有證據顯示這個漏洞在 BaaRai 收到報告（2026-11-30）前已被實際利用——研究者是主動揭露而非從野外攻擊中發現。BaaRai 在收到報告後迅速回應，隔天（2026-12-01）就發布公告並上線 v0.7.1。但由於 ARTEX 本身因開源、好上手而被多個資安團隊與（依 Microsoft 先前的威脅情報）國家級攻擊組織同時採用，目前仍在使用 v0.7.1 之前版本、且用同一台伺服器服務多個客戶的團隊都有暴露風險；尤其是把 ARTEX 當成多租戶滲透測試服務在跑的資安公司,一次對惡意目標的掃描就可能讓其他客戶的測試憑證與（可能還沒修補的）漏洞發現內容被讀走。如果你的 Agent 系統也是「讀取不受信任內容＋能執行動作＋多個任務或客戶共用同一份執行環境與狀態」,這起事件示範的三個步驟（指令執行、跨任務讀取、跨任務持久化)值得拿來對照自己的架構逐項檢查。

## 今日收穫

這起事件最值得注意的不是「提示注入繞過防禦」本身——那是已知問題——而是「被注入的是滲透測試 agent」這個身分放大了影響：它的工作本來就是讀取不受信任的目標內容並對自己的基礎設施採取動作,所以它無法像一般客服 agent 那樣直接拒絕讀取未知內容。當這種 agent 又被設計成多租戶共用一台伺服器、共用一個執行目錄時,「標記 untrusted 邊界」這種提醒模型的作法就只是建議,真正擋得住的只有「高風險動作要人核准」與「租戶之間徹底隔離」這兩個架構層的決定。

## 參考資料

- [ARTEX vulnerability: prompt injection to RCE in an AI pentest agent (GHSA-9fqx-7xv3-gj58) — Endor Labs](https://www.endorlabs.com/learn/aartex-ai-pentest-agent-prompt-injection-rce-ghsa-9fqx-7xv3-gj58)
- [GHSA-9fqx-7xv3-gj58: Remote Code Execution via embedded prompt in target site — BaaRai/ARTEX GitHub Security Advisory](https://github.com/BaaRai/ARTEX/security/advisories/GHSA-9fqx-7xv3-gj58)
- [CWE-1427: Improper Neutralization of Input Used for LLM Prompting — MITRE](https://cwe.mitre.org/data/definitions/1427.html)
- [CWE-250: Execution with Unnecessary Privileges — MITRE](https://cwe.mitre.org/data/definitions/250.html)
