---
title: "資安警報｜mcp-atlassian CVE-2026-152979——SSE 模式下的認證檢查整個被略過（CVSS 10）"
date: 2026-12-21
category: daily
type: digest
tags: [ai-agent, security, daily, mcp, privilege-escalation]
lang: zh-TW
description: "連接 Jira 與 Confluence 的開源 MCP server mcp-atlassian，在 SSE 傳輸加上全域憑證後備開啟時，任何連得到的人都能用管理者的 Atlassian 憑證呼叫工具；同批公布 17 個 CVE，升到最新版 0.24.10"
tldr: "mcp-atlassian 0.22.0 至 0.23.0 在 SSE 傳輸下，認證中介層對 /sse 與 /messages 完全不檢查（CVE-2026-152979，CVSS 10），若同時開了 ALLOW_GLOBAL_CRED_FALLBACK，未登入的人就能用營運者的 Atlassian 權限讀寫 Jira 與 Confluence。同批共 17 個 CVE，升到 0.24.10、不要把埠對外開放、輪換 Atlassian token。"
series:
  name: "AI Security Alert"
  order: 180
---

> :globe: [English version](/posts/daily/2026-12-21-security-mcp-atlassian-sse-auth-bypass-en)

## 事件概述

`mcp-atlassian`（sooperset/mcp-atlassian）是讓 AI agent 操作 Jira 與 Confluence 的開源 MCP server。12 月 15 至 16 日，GitHub 安全公告資料庫一次列出它的 17 個 CVE，其中最嚴重的是 CVE-2026-152979（CVSS 10）：0.22.0 至 0.23.0 以 SSE 傳輸執行時，負責檢查認證的中介層對 SSE 的兩條路徑（`/sse`、`/messages`）一律放行。

這個漏洞要成立有一個前提：營運者開了 `ALLOW_GLOBAL_CRED_FALLBACK=true`。這個選項讓沒帶憑證的請求退回使用 server 環境變數裡的 Atlassian 帳號，文件標示僅供單人使用。專案公告指出，SSE 模式下正常用戶端的憑證標頭也會被中介層丟掉，所以想讓 SSE 能用的營運者往往只好開它。兩者湊在一起，連得到這個埠的人不需登入，就能用營運者的權限讀、建、刪 Jira 議題與 Confluence 頁面。公告的預設值（後備關閉）下，只會得到錯誤與資訊洩漏。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 認證繞過（CWE-288，改走替代路徑）→ MCP 工具以營運者權限被呼叫 |
| 影響範圍 | mcp-atlassian 0.22.0 至 0.23.0 + `--transport sse` + `ALLOW_GLOBAL_CRED_FALLBACK=true`；同批其他 CVE 影響更廣的版本範圍 |
| 嚴重程度 | Critical（CVSS 10；有條件）；另有 CVE-2026-152952（9.6） |
| CVE | CVE-2026-152979（同批共 17 個，見下） |
| 來源 | [專案公告 GHSA-5j8j-256g-vvp5](https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-5j8j-256g-vvp5)、[GitHub Advisory Database](https://github.com/advisories/GHSA-3p95-mgrw-c735)、[AI Security Times](https://aisecuritytimes.com/ai/mcp-atlassian-cve-2026-152979-unauthenticated-tool-execution)、[VulnRun](https://vulnrun.com/reports/mcp-atlassian-cve-2026-152979-sse-auth-bypass-ssrf) |

**時間線與來源之間的出入**

| 日期 | 事件 |
|---|---|
| 8 月 19 日 | 專案發布公告（依 AI Security Times；VulnRun 則寫 12 月 16 日才公開） |
| 12 月 15 日 | VulnCheck 指派 CVE 編號 |
| 12 月 15–16 日 | GitHub 資料庫登錄 17 個 mcp-atlassian CVE（2 個 Critical、15 個 High） |

**交叉驗證狀態**：認證繞過的成因與影響，專案公告、GitHub 資料庫與 AI Security Times 一致。修補版本兩家說法不同：AI Security Times 寫 CVE-2026-152979 在 0.23.1 修補；VulnRun 則稱 0.23.1 的修法不完整（CVE-2026-152951），到 0.24.1 才補齊。因此本文建議直接升到最新版，不停在 0.23.1。VulnRun 與 AI Security Times 都說沒有觀察到實際被利用；專案公告附有重現步驟，應假設細節已公開。

## 攻擊面分析

根本原因是「該擋的路徑沒對上」。依專案公告，`UserTokenMiddleware` 判斷要不要檢查認證時，是拿請求路徑跟串流 HTTP 模式的 `/mcp` 比對。SSE 模式的實際路徑是 `/sse` 和 `/messages/`，永遠對不上，所以每個 SSE 請求都被判成「不需要認證」，連合法用戶端帶來的 `Authorization` 標頭也被丟掉。請求直接進到 FastMCP 的 SSE 應用，工具處理常式找不到使用者憑證，在後備開啟時就改用 server 自己的 Atlassian 憑證去呼叫 Jira、Confluence。

這讓 MCP server 變成「替攻擊者轉送營運者憑證」的代理：請求內容由攻擊者決定，送出時卻帶著營運者的身分。公告的重現步驟顯示，打到一個假的上游時，對方收到的就是攻擊者要的查詢加上營運者的憑證標頭。公告另提到，檔案上傳工具可讀取容器工作目錄的檔案，且預設綁定 `0.0.0.0`、Docker 映像與 Helm chart 都對外開 8000 埠，所以實際暴露面不小。本文不提供可直接利用的請求內容。

同批其他 CVE 的類型包括路徑注入與 SSRF（CVE-2026-152952，9.6）、過濾條件繞過、轉址時洩漏憑證、DNS rebinding 與阻斷服務。VulnRun 指出，其中一類是把 LLM 或工具傳進來的識別碼直接拼進 REST 網址，而這正是 agent 工具最容易重複犯的錯。

對照 OWASP Top 10 for LLM Applications 2025：**LLM06 Excessive Agency**（工具握有高權限憑證，卻沒有對呼叫者做授權），加上傳統的 **Broken Authentication** 問題；這次的主因是 MCP server 本身的存取控制，不是 prompt injection。

## 防禦做法

**立即動作**
- 檢查有沒有在跑 mcp-atlassian：確認版本、傳輸模式（`--transport sse` 或 `TRANSPORT=sse`）與有沒有設 `ALLOW_GLOBAL_CRED_FALLBACK=true`
- 升到最新版 0.24.10（AI Security Times 指出 0.24.7 起已修 17 個 CVE，0.24.8、0.24.9 另有安全修正）
- 如果伺服器曾在受影響版本下可被連到，輪換 Jira 與 Confluence 的 API token，並檢視稽核紀錄裡有沒有沒帶認證的 `/sse`、`/messages` 請求
- 暫時無法升級時：關掉 `ALLOW_GLOBAL_CRED_FALLBACK`、改用串流 HTTP 傳輸（公告確認串流 HTTP 不受 CVE-2026-152979 影響），並用防火牆擋掉外部連線

**長期架構**
- MCP server 預設只綁 `127.0.0.1`，要對外開才放在有認證的反向代理或閘道後面，不要依賴 server 自己的中介層當唯一一道門
- 自行寫 ASGI／MCP 認證時採「預設拒絕」：除了明確列出的健康檢查路徑，所有路由都要驗證，且比對框架實際用來分派的路徑
- 把共用的 Atlassian 帳號換成最小權限的服務帳號，或用每個使用者各自的 OAuth，避免全域憑證後備
- 工具方面，watchlist 內的 Zenity、Noma Security、Straiker 等可做 agent 與 MCP 的治理與執行期監控，Snyk（前 Invariant Labs）的 Agent Scan 可檢查 MCP 設定；本文沒有實測這些工具能否偵測此漏洞

## 影響範圍

受影響的是自行架設 mcp-atlassian 並用 SSE 傳輸、又開了全域憑證後備的團隊。沒有公開的下載或部署數，但這個專案是常見的 Atlassian MCP server，Docker 映像與 Helm chart 的預設值又是對外開埠，所以不能假設「沒人會掃到」。串流 HTTP 傳輸或後備關閉的部署，這個 CVE 風險低很多，但同批其他 CVE 仍可能適用，版本還是要升。

對你的 agent 系統意味著：任何把共用憑證放在 MCP server 裡的設計，這個 server 的存取控制就等於那組憑證的存取控制。查一下你的 MCP server 清單，哪些握有共用憑證、哪些綁在 `0.0.0.0`。

## 今日收穫

我過去談 MCP 資安，注意力多放在 LLM 被注入後會做什麼。這次的認知差是：很多事故根本不需要碰到 LLM，工具伺服器自己的網路認證就先破了；而且「CVSS 10」背後有條件，是「SSE 傳輸＋後備憑證」兩個設定湊在一起，風險評估要看自己實際開了哪些選項，不能只看分數。

## 參考資料

- [Unauthenticated tool execution as operator via --transport sse（sooperset/mcp-atlassian 專案公告）](https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-5j8j-256g-vvp5)
- [CVE-2026-152979 - GitHub Advisory Database（GHSA-3p95-mgrw-c735）](https://github.com/advisories/GHSA-3p95-mgrw-c735)
- [CVE Record: CVE-2026-152979（CVE.org）](https://www.cve.org/CVERecord?id=CVE-2026-152979)
- [mcp-atlassian vulnerability CVE-2026-152979 (CVSS 10)（AI Security Times，2026-12-16）](https://aisecuritytimes.com/ai/mcp-atlassian-cve-2026-152979-unauthenticated-tool-execution)
- [mcp-atlassian CVE-2026-152979 (10.0) & SSRF RCA（VulnRun，2026-12-16）](https://vulnrun.com/reports/mcp-atlassian-cve-2026-152979-sse-auth-bypass-ssrf)
- [OWASP Top 10 for LLM Applications 2025](https://genai.owasp.org/llm-top-10/)
