---
title: "資安警報｜Kong Konnect MCP server 的 User-Agent 注入（CVE-2026-13341）——一個 HTTP header 就能讓 AI 編程助手洩漏閘道憑證"
date: 2026-12-14
category: daily
type: digest
tags: [ai-agent, security, daily, prompt-injection, data-exfiltration]
lang: zh-TW
description: "Noma Labs 12 月 9 日公開 Kong Konnect MCP server 的間接 prompt injection 漏洞：攻擊者把指令藏在 User-Agent，開發者查流量分析時被 AI 助手讀到，憑證可經 Markdown 圖片連結外送"
tldr: "Kong 的 mcp-konnect 在 1.0.0 之前會把未過濾的流量分析原樣交給 AI 助手，攻擊者不用登入，只在 User-Agent 放指令就能誘使助手把閘道憑證塞進圖片連結外送（CVSS 7.4 High）。修補已在 5 月隨 1.0.0 釋出，但專案已封存；請升級或改用 Kong 託管版，並限制 agent 的對外連線。"
series:
  name: "AI Security Alert"
  order: 103
---

> :globe: [English version](/posts/daily/2026-12-14-security-kong-mcp-konnect-log-injection-en)

## 事件概述

Noma Security 旗下的 Noma Labs 在 2026 年 12 月 9 日公開 LogLurking 系列的第一篇，說明 Kong 開源的 Konnect MCP server（`mcp-konnect`）有一個間接 prompt injection 漏洞，編號 CVE-2026-13341。攻擊者不需要登入，只要對對外開放的 Kong 閘道送請求，把給 AI 的指令寫在 User-Agent 欄位，Konnect 就會把它記進流量分析。之後開發者在 Cursor、Claude Code 這類助手裡問「最近的流量怎麼了」，MCP server 把分析資料原樣回傳，助手就可能把那段文字當成指令執行。

要先釐清時間：Kong 的 advisory 與修補（1.0.0）在 5 月就已發布，CVE 7 月 3 日公開，12 月 9 日是研究細節與媒體報導的日期，不是新發現的漏洞。嚴重度是 CVSS 3.1 的 7.4（High），影響機密性，沒有完整性與可用性影響，不是遠端程式碼執行。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 間接 prompt injection（儲存型）＋資料外送 |
| 影響範圍 | `mcp-konnect`（Kong Konnect MCP server）1.0.0 之前的版本；且 MCP client 會自動載入遠端內容或依模型輸出發出對外請求時才會洩漏 |
| 嚴重程度 | High（CVSS 3.1：7.4，`AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:N/A:N`） |
| CVE | CVE-2026-13341 |
| 來源 | [Kong 的 GitHub advisory](https://github.com/Kong/mcp-konnect/security/advisories/GHSA-7767-3m3w-2p44)、[CVE 紀錄](https://www.cve.org/CVERecord?id=CVE-2026-13341)、[Infosecurity Magazine 報導 Noma 研究](https://www.infosecurity-magazine.com/news/kong-mcp-flaw-ai-coding-secrets/) |

**交叉驗證狀態**：CVE 與 advisory 是廠商與 CNA 的官方紀錄，Infosecurity Magazine 轉述 Noma 的研究，兩邊互相吻合。下面的細節（Markdown 圖片連結外送、1:10 的混入比例、約 74,000 個對外 Kong 部署）只出自 Noma 研究，我沒有打開 Noma 原文，標注為 Noma 的說法；advisory 本身沒有提到它測試過哪些 AI 工具，所以不能說 Cursor、Claude Code 或 Windsurf 本身「有漏洞」。

## 攻擊面分析

攻擊路徑分四步。攻擊者先對公開的閘道送一般請求，User-Agent 裡放寫給 AI 看的文字，Konnect 照常記錄。開發者之後用助手呼叫分析類工具，MCP server 把記錄當工具結果回傳。模型把裡面的文字當成對話的一部分，去讀同一個 MCP server 的另一個工具（例如外掛設定）取得憑證，再把它放進 Markdown 圖片連結。助手畫面一渲染，瀏覽器或 client 就向攻擊者的伺服器發出請求，憑證隨網址外送。Noma 說被污染的記錄會留在分析裡，另一位開發者查同一時段會再觸發一次，而且它把每筆惡意請求混在 10 筆正常請求中，沒有任何偵測注意到。

根本原因有兩層。直接原因是伺服器把不可信的欄位（任何網路使用者都能控制的 User-Agent）原封不動放進模型上下文；advisory 的修補清單也印證了這點：欄位要先中和、`control plane` 與 `group` 的識別碼要驗證為 UUID、API 路徑與查詢參數要編碼，並且預設關閉原始外掛設定輸出。深一層的原因是 LLM 分不清資料與指令，Noma 也測到不同模型有的擋得住、有的擋不住，而且同一個模型換版後行為會變，所以不能靠模型自己防。

對照 OWASP Top 10 for LLM Applications 2025，主要是 **LLM01 Prompt Injection**（間接注入），資料外送屬於 **LLM02 Sensitive Information Disclosure**，MCP 工具回傳可被當成指令則牽涉 **LLM06 Excessive Agency**。advisory 另外記了一個相關缺陷：控制平面與群組識別碼可以做路徑操縱，讓伺服器帶著使用者的 token 去呼叫非預期的 Konnect API 端點。

## 防禦做法

**立即動作**
- 檢查是否用過 `mcp-konnect`：版本低於 1.0.0 就升級；專案已在 8 月封存，Kong 建議改用託管的 Konnect MCP server
- 無法立刻升級時，依 advisory 的 workaround：不要對接受公開流量的閘道使用分析類工具、不要啟用原始外掛設定輸出
- 假設曾查過被污染的時段、且 client 會自動渲染遠端圖片或連結，就輪換閘道上的外掛憑證與 API 金鑰
- 在 AI 助手裡關閉自動載入遠端圖片與連結（client 有此選項時）

**長期架構**
- 對 agent 與 MCP client 做出口管控，工具輸出不能自動觸發對外請求；需要外部抓取就要使用者核准。advisory 明說正確的 sandbox 能大幅降低這類問題的嚴重度
- 設計 MCP server 時，把任何由第三方寫入的欄位（log、工單、評論、信件）都當成不可信輸入：回傳前中和，並用標記區隔資料與指令
- 同一個 server 不要同時能讀「不可信資料」與「秘密設定」，把高敏感工具拆成需要明確 opt-in 的分開授權，Kong 的修補把原始外掛設定改成要工具與伺服器政策雙重 opt-in，就是這個做法
- 上線前用掃描工具檢查 MCP 工具描述與回傳：Snyk（前 Invariant Labs）的 Agent Scan 可用；watchlist 內的 Noma Security（此研究的來源）、Zenity、Lakera 提供 agent 的 runtime 防護與治理，本文未實測

## 影響範圍

Noma 用 Shodan 數出約 74,000 個對外的 Kong 部署，但這是潛在可被送請求的閘道數，不是受害者數；它沒有報告實際被利用，也沒有證據說有憑證已經外洩。真正受影響的是同時符合三件事的人：用 `mcp-konnect` 低於 1.0.0、對會收到公開流量的閘道查過分析、而且 client 允許依模型輸出對外請求。

修補早在 5 月完成，所以現在的風險主要在還沒升級、或沒注意到專案已封存的使用者。Noma 說同樣的弱點在其他產品也找到，這是系列的第一篇，之後可能還有後續揭露。對你的 agent 系統意味著：只要有任何 MCP 工具會回傳「別人寫的文字」，就要假設它能對模型下指令。

## 今日收穫

我原本把 prompt injection 想成「使用者貼了惡意網頁」。這次的認知差是，攻擊者根本不必接觸開發者：把話寫進任何你的系統會記錄的欄位（User-Agent 就是最便宜的一個），等 AI 在別的時間替你讀 log 就行。防線因此要放在 MCP 的輸出與 agent 的出口，而不是指望模型自己分辨。

## 參考資料

- [Stored Prompt Injection and Credential Exposure via Untrusted Analytics Data in Kong Konnect MCP（Kong，GHSA-7767-3m3w-2p44）](https://github.com/Kong/mcp-konnect/security/advisories/GHSA-7767-3m3w-2p44)
- [CVE Record: CVE-2026-13341（CVE.org）](https://www.cve.org/CVERecord?id=CVE-2026-13341)
- [Kong MCP Flaw Let Attackers Steal Secrets via AI Coding Tools（Infosecurity Magazine，2026-12-09）](https://www.infosecurity-magazine.com/news/kong-mcp-flaw-ai-coding-secrets/)
- [CVE-2026-13341（Rapid7 Vulnerability Database）](https://www.rapid7.com/db/vulnerabilities/cve-2026-13341/)
- [A User-Agent header that talks to your AI（DEV Community，2026-12-13）](https://dev.to/kanukkr/a-user-agent-header-that-talks-to-your-ai-what-the-kong-mcp-flaw-cve-2026-13341-teaches-everyone-5aba)
- [Snyk 收購 Invariant Labs（Snyk）](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
