---
title: "資安警報｜Okta MCP server CVE-2026-135413——System Log 裡的 User-Agent 變成給 LLM 的指令"
date: 2026-12-17
category: daily
type: digest
tags: [ai-agent, security, daily, mcp, prompt-injection]
lang: zh-TW
description: "Okta 開源 MCP server 1.1.8 以前，管理員用 LLM 查 System Log 時，User-Agent 等欄位裡的文字可能被當成指令，且在不支援 elicitation 的用戶端上，會改資料的工具不經確認就執行；1.1.9 已修補"
tldr: "Okta 開源 MCP server 1.1.8 以前（CVE-2026-135413，CVSS 5.9）會把 System Log 欄位的文字原樣交給 LLM，加上不支援 elicitation 的用戶端會略過確認，注入的指令可在 server 的 OAuth 權限內改動 Okta 設定。升級到 1.1.9，並確認用戶端支援 elicitation、把 server 的 OAuth scope 收到最小。"
series:
  name: "AI Security Alert"
  order: 106
---

> :globe: [English version](/posts/daily/2026-12-17-security-okta-mcp-server-system-log-prompt-injection-en)

## 事件概述

Okta 在 2026 年 12 月 15 日公開 CVE-2026-135413，影響它的開源（自行架設）MCP server `okta-mcp-server`，這個 server 讓 LLM 用自然語言呼叫 Okta 管理 API。問題有兩層：第一，System Log 裡的欄位（CVE 紀錄舉的例子是 User-Agent 標頭）被原樣交給連線的 LLM，沒有任何內容邊界；管理員請 LLM 查日誌時，藏在欄位裡的文字可能被當成指令。第二，1.1.9 以前，會修改狀態的工具用的是預設確認機制，若 MCP 用戶端不支援協定層的 elicitation，這些工具可以在沒有明確確認的情況下執行。

兩層疊起來，後果是注入的文字可以在 server 已設定的 OAuth scope 與權限內觸發系統操作。官方評為中度（CVE 紀錄的 CNA 分數 5.9，VulDB 的綜合分數 5.1）。目前沒有公開的利用程式或實際被利用的回報；Okta 在 1.1.9 修補。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 間接 prompt injection（CWE-1427，輸入進 LLM 提示前未妥善中和）+ 缺少確認 |
| 影響範圍 | `okta-mcp-server` 1.1.8 以前（VulDB 列 1.1.0 至 1.1.8）；1.1.9 起不受影響 |
| 嚴重程度 | Medium（CNA CVSS 5.9；VulDB 5.1） |
| CVE | CVE-2026-135413 |
| 來源 | [CVE.org 紀錄](https://www.cve.org/CVERecord?id=CVE-2026-135413)、[VulDB](https://vuldb.com/vuln/458760)、[okta/okta-mcp-server 發行頁](https://github.com/okta/okta-mcp-server/releases) |

**時間線**

| 日期 | 事件 |
|---|---|
| 11 月 23 日 | CVE 編號保留（依 VulDB） |
| 12 月 15 日 | 公告與 CVE 紀錄公開，1.1.9 可用；發現者署名 Eli Ainhorn |

**交叉驗證狀態**：漏洞描述與修補版本，CVE 紀錄（由 Okta 作為 CNA 發布）與 VulDB 一致；GitHub 發行頁確認 1.1.9 存在，但發行說明只列依賴更新與其他修正，沒有單獨點名這個漏洞。Okta 自己的安全公告頁在我們查詢時回 404，所以「沒有已知利用」這點，只有 VulDB 的「No exploit is available」可佐證，未見獨立監測資料。

## 攻擊面分析

攻擊路徑很短。Okta System Log 會記錄驗證與管理事件，其中包含用戶端送來的字串，例如 User-Agent。這些字串不是 Okta 管理員寫的，而是事件發起方可以影響的內容。管理員請 AI 助理「查最近的登入失敗」時，MCP server 把查詢結果整段放進 LLM 的上下文；LLM 無法分辨哪些是資料、哪些是指令，如果某個欄位寫成像指令的句子，模型可能照做。這裡「攻擊者能否讓惡意字串進到日誌」的細節，我們只在 CVE 描述看到 User-Agent 這個例子；一般的登入嘗試都會帶 User-Agent，所以合理推論攻擊面不需要先有 Okta 帳號，但這是推論，沒有找到官方說明。

第二層是讓指令真的生效的關鍵。MCP 的 elicitation 讓 server 在執行危險操作前，請用戶端向人類要明確的同意。Okta 的設計是有 elicitation 就用，沒有就退回「預設確認機制」，而在 1.1.9 以前，這個退回路徑會讓改動狀態的工具直接跑。也就是說，人類原本以為會被問一次的那道關，在部分用戶端上根本不存在。能做什麼，則取決於 server 的 OAuth scope：scope 開得越寬，被注入的指令能碰的東西越多。

對照 OWASP Top 10 for LLM Applications 2025：**LLM01 Prompt Injection**（間接注入，指令來自工具回傳的資料）加上 **LLM06 Excessive Agency**（高權限工具缺少人工確認）。CVE 的弱點類型 CWE-1427 就是這類「輸入進 LLM 提示前沒有中和」的問題。本文不提供可直接利用的字串。

## 防禦做法

**立即動作**
- 把 `okta-mcp-server` 升到 1.1.9 或更新，並確認你實際執行的版本（PyPI、Docker 映像或本機 clone 各自檢查，fork 也要合併修補）
- 檢查你用的 MCP 用戶端是否支援協定層 elicitation；不支援的話，即使升級也要在用戶端層級對會改資料的工具設定逐次人工核准，並先看 1.1.9 實際怎麼處理沒有 elicitation 的情況（我們沒有讀到修補的程式碼差異，細節請以官方說明為準）
- 收斂 server 的 OAuth scope：只讀查詢用只讀 scope，不要讓同一個 server 同時具備改使用者、改政策的權限
- 回頭看 System Log 裡有沒有異常長、像自然語言指令的 User-Agent 或其他欄位，並比對同一時段 MCP server 發出的寫入呼叫

**長期架構**
- 把「讀日誌」與「改設定」拆成兩個 server 或兩組權限，讓處理不可信資料的那個沒有寫入能力
- 對任何會把外部資料帶進上下文的 MCP 工具，輸出前加上明確的資料邊界與長度、字元過濾，並在用戶端設定「讀完不可信內容後，寫入類工具一律重新確認」
- 把管理類 MCP 的每次寫入記進稽核日誌，並設定告警
- 工具方面，watchlist 內的 Zenity、Lakera、Noma Security、Straiker 等做 agent 治理與 runtime 防護，Snyk（前 Invariant Labs）的 Agent Scan 針對 MCP 與 agent 設定檢查；本文沒有實測這些工具對此漏洞的效果

## 影響範圍

只有自行架設並使用這個開源 MCP server 的 Okta 管理團隊受影響；Okta 的託管服務不在這次公告範圍。沒有公開的使用者數，嚴重度評為中度，主因是需要管理員實際用 LLM 去查含惡意字串的日誌（VulDB 也寫需要使用者互動與較高的驗證等級）。但中度分數低估了一件事：一旦中招，動作是在 Okta 管理權限內發生，身分系統的變更影響面通常比分數大。

對你的 agent 系統意味著：凡是讓 LLM 讀日誌、工單、信件這類「別人能寫入」的資料，同時又握有寫入權限的工具，都屬於同一種結構。問的問題是「這個工具回傳的內容，是不是任何外部人都能影響」，而不是「這個工具有沒有被投毒」。

## 今日收穫

我之前把 MCP 的間接 prompt injection 想成「網頁或文件被放了惡意內容」。這次的認知差是：連自家系統的稽核日誌都是不可信輸入，因為日誌欄位常常原封不動記錄外部方送來的字串；而 elicitation 這種人工確認機制，要看用戶端有沒有支援，不是 server 單方面能保證的。

## 參考資料

- [CVE Record: CVE-2026-135413（CVE.org）](https://www.cve.org/CVERecord?id=CVE-2026-135413)
- [CVE-2026-135413 Okta okta-mcp-server code injection（VulDB）](https://vuldb.com/vuln/458760)
- [Releases · okta/okta-mcp-server（GitHub）](https://github.com/okta/okta-mcp-server/releases)
- [Okta Patches Prompt Injection Flaw in Open Source MCP Server（tl;dr daily news，2026-12-15）](https://tldrdailynews.com/news/security/security/okta-patches-prompt-injection-flaw-in-open-source-mcp-server-jdkjkptpxu)
- [OWASP Top 10 for LLM Applications 2025](https://genai.owasp.org/llm-top-10/)
- [Snyk 收購 Invariant Labs（Snyk）](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
