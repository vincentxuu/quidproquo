---
title: "資安警報｜ByteDance UI-TARS 的 MCP server 無認證可遠端執行指令（CVSS 10.0），已被利用但 npm 套件仍沒修"
date: 2026-12-30
category: daily
type: digest
tags: [ai-agent, security, daily, privilege-escalation, supply-chain]
lang: zh-TW
description: "UI-TARS-desktop 附的 MCP server 在 HTTP 模式預設監聽所有網路介面且不要求認證，任何連得到的人都能用 run_command 執行指令；VulnCheck 已將 CVE-2026-81735 列入 KEV，修補只進了 GitHub，npm 套件沒更新，專案已封存"
tldr: "ByteDance UI-TARS 的 MCP server（mcp-http-server 與 @agent-infra/mcp-server-commands、mcp-server-filesystem）在 HTTP 模式預設監聽所有網路介面且免認證，CVE-2026-81735（CVSS 10.0）已被 VulnCheck 列入已被利用清單。修補只合進 GitHub，npm 沒更新，專案已封存。防禦：改用 stdio、明確綁定 127.0.0.1，並檢查是否有曾暴露的實例。"
series:
  name: "AI Security Alert"
  order: 185
---

> :globe: [English version](/posts/daily/2026-12-30-security-ui-tars-mcp-unauth-rce-en)

## 事件概述

Pluto Security 在 6 月通報 ByteDance 開源 AI agent UI-TARS-desktop 所附的 MCP server 有一個最高等級漏洞：HTTP 模式下，server 預設監聽所有網路介面，而且不要求任何認證。MCP server 提供 `run_command` 這類工具，所以任何連得到該連接埠的人，都能以啟動 server 的使用者身分執行指令。這個漏洞編號 CVE-2026-81735（CVSS 10.0），12 月 26 日被 VulnCheck 列入其 Known Exploited Vulnerabilities（KEV）清單。

麻煩在修補沒有送到使用者手上。ByteDance 在 7 月把修補合進 GitHub，但沒有發布新的 npm 版本，專案 11 月又被封存。依 The Hacker News 報導，npm 上的套件仍是有問題的版本，只有從原始碼自行建置的人才拿得到修補。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 缺少認證（CWE-306）導致遠端指令執行；另有 DNS rebinding 變體 |
| 影響範圍 | npm 套件 `mcp-http-server` 1.2.0–1.2.4，`@agent-infra/mcp-server-commands` 與 `@agent-infra/mcp-server-filesystem` 1.2.0–1.2.29（HTTP 模式） |
| 嚴重程度 | Critical（CVSS 10.0） |
| CVE | CVE-2026-81735；另有未修補的 GHSA-h392-jwjc-v348（CVSS 9.6，DNS rebinding） |
| 來源 | [The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html)、[Pluto Security](https://pluto.security/blog/cvss-10-in-bytedance/)、[VulnCheck](https://www.vulncheck.com/advisories/ui-tars-desktop-agent-infra-mcp-servers-bind-every-interface-without-authentication-exposing-arbitrary-command-execution) |

## 攻擊面分析

攻擊路徑很短。依 Pluto Security 的分析，HTTP server 實際上綁定所有介面，但 README 與說明文字寫的卻是 localhost；認證的 hook 存在，指令與檔案系統兩個 server 卻都沒有使用。結果是同一網段、同一個雲端 VPC，甚至對外開放的主機上，任何客戶端都能呼叫 `run_command`，直接進到 shell。檔案系統 server 有相同的暴露，只是範圍限於擁有者允許的資料夾。依 Pluto 的時間線，預設綁定位址是 2025 年 6 月在一個沒有提到此事的 commit 中改掉的。

第二個問題是 DNS rebinding：server 不檢查 `Host` 與 `Origin` 標頭，所以就算只監聽 localhost，惡意網頁也有機會讓瀏覽器代為連到本機的 MCP server。MCP SDK 的防護預設是關的，這個 server 也沒開，單純更新 SDK 無法解決。Pluto 指出新版 Chrome 與 Firefox 會擋來自公開網頁的 rebinding，但擋不住來自私有網路網頁或惡意瀏覽器擴充套件的請求。這一項目前沒有已知的利用報告。

「已被利用」要讀精準：VulnCheck 的 KEV 是依其誘捕網路（canary network）的觀測，THN 表示利用者與細節未公開，advisory 頁面本身也沒描述實際攻擊。對應 OWASP LLM Top 10 的 **LLM06 Excessive Agency**（工具能直接執行 shell，且沒有任何認證邊界），也有 **LLM03 Supply Chain** 的成分：修補與已發布套件脫節，使用者以為更新就安全。

## 防禦做法

**立即動作**
- 找出是否裝過這三個套件：`mcp-http-server`、`@agent-infra/mcp-server-commands`、`@agent-infra/mcp-server-filesystem`。Pluto 提醒，GitHub 修補沒有改版本號，所以不能靠版本比對判斷，要直接看安裝的程式碼中預設 host 那一行
- 改用 stdio 傳輸，移除 `--port` 與 `--host` 參數；沒有監聽網路連接埠，兩個問題就同時消失
- 非得用 HTTP 時，明確綁定 `127.0.0.1`（`--host 127.0.0.1`）。這能關掉網路暴露，但擋不住 DNS rebinding 與惡意擴充套件
- 若 server 曾經能從網路連到：檢查是否有不尋常的子程序、監聽中的連接埠，並輪換該使用者帳號讀得到的憑證（SSH 金鑰、雲端 token）

**長期架構**
- 專案已封存、不會再有 npm 修補，直接移除或換成有維護的替代品
- 自建 MCP server 時，一律驗證 `Host`、拒絕帶 `Origin` 的請求、強制認證；Pluto 的測試顯示，要擋住擴充套件情境，拒絕 `Origin` 是必要的
- 把 MCP server 當成「可執行指令的服務」盤點：列出本機與 CI 上所有 MCP server、它們的監聽位址與工具權限
- 工具面：Snyk（前 Invariant Labs）的 Agent Scan 可掃描機器上設定的 MCP server；Zenity、Noma Security（watchlist B7）等 agent 治理工具可協助盤點 agent 能碰到哪些工具與憑證。這些工具能縮小暴露面，但修不了一個免認證的 shell 端點，根本做法仍是不要讓它對網路開放

## 影響範圍

下載量要分開看，因為兩份來源給的數字範圍不同：THN 引用 npm 在 8 月 27 日到 12 月 26 日間，commands server 約 11,481 次、filesystem server 約 12,721 次；Pluto 則指 `mcp-http-server` 同期有 86,603 次下載。這些是下載，不是遭入侵數，沒有公開資料說明有多少實例真的暴露在網路上。GitHub 專案有約 3.96 萬星標、4,100 個 fork。

對你的系統：只要有人在開發機或 CI 上用 HTTP 模式跑過這些 MCP server，且機器所在網路不是完全封閉，就該當成曾經暴露過。修補要自己從 GitHub 原始碼建置，或乾脆換掉。

## 今日收穫

前幾天談的資安警報多半是「agent 被騙」或「平台被入侵」，這次是更基本的一層：MCP server 被當成本機小工具寫，預設卻對全網開放，而且工具的能力就是 shell。修補只進原始碼不進 npm 的狀況也提醒我，看到「已修補」要再問一句：修在哪個你實際裝到的東西裡。

## 參考資料

- [The Hacker News：Hackers Exploit CVSS 10.0 ByteDance UI-TARS Flaw Still Unpatched in 3 npm Packages](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html)
- [Pluto Security：CVSS 10 in ByteDance UI-TARS MCP servers](https://pluto.security/blog/cvss-10-in-bytedance/)
- [VulnCheck Advisory：UI-TARS-desktop / agent-infra MCP servers bind every interface without authentication](https://www.vulncheck.com/advisories/ui-tars-desktop-agent-infra-mcp-servers-bind-every-interface-without-authentication-exposing-arbitrary-command-execution)
- [bytedance/UI-TARS-desktop（GitHub）](https://github.com/bytedance/UI-TARS-desktop)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
