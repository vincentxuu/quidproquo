---
title: "資安警報｜AWS HealthOmics MCP server CVE-2026-142134——多放一個 WDL.py，檢查工作流程就變成執行程式碼"
date: 2026-12-16
category: daily
type: digest
tags: [ai-agent, security, daily, mcp, data-exfiltration]
lang: zh-TW
description: "Elastic Security Labs 12 月 14 日公開 AWS HealthOmics MCP server 的 CVE-2026-142134：工作流程包裡多一個 WDL.py 或 cwltool.py，就能在使用者或 AI agent 要求 lint 時以 MCP server 的身分執行程式碼，取得本機檔案與 AWS 憑證"
tldr: "AWS HealthOmics MCP server 0.0.9 到 0.1.9 在檢查工作流程時，會執行包裡同名的 Python 檔而不是真正的檢查器（CVE-2026-142134，CVSS 7.8），AI agent 讀到惡意內容代為檢查就會中招。升級到 0.1.10，或設 PYTHONSAFEPATH=1，並只檢查可信來源的工作流程。"
series:
  name: "AI Security Alert"
  order: 105
---

> :globe: [English version](/posts/daily/2026-12-16-security-aws-healthomics-mcp-lint-code-execution-en)

## 事件概述

Elastic Security Labs 在 2026 年 12 月 14 日公開了 AWS HealthOmics MCP server 的漏洞 CVE-2026-142134。這個 MCP server 讓 AI agent 建立、檢查（lint）、執行與除錯 AWS HealthOmics 的生物資訊工作流程。問題出在檢查工具：工作流程包的根目錄只要多放一個名叫 `WDL.py` 或 `cwltool.py` 的檔案，檢查時就會執行這個檔案，而不是已安裝的檢查器。程式碼以 MCP server 使用者的身分跑，能碰到那個使用者的本機檔案與 AWS 憑證。

這個漏洞不是新發現的零時差：AWS 在 12 月 2 日就發布公告，GitHub advisory 在 12 月 3 日，修補版 0.1.10 也已經出來。這次的新聞是 Elastic 的技術拆解與重現。目前沒有看到實際被利用的回報；CVE 紀錄中 CISA ADP 的利用狀態是「none」。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 不受控的搜尋路徑（CWE-427）→ 任意程式碼執行 |
| 影響範圍 | `awslabs.aws-healthomics-mcp-server` 0.0.9 至 0.1.9（託管的 HealthOmics 服務本身不在範圍內） |
| 嚴重程度 | High（CVSS 3.1 為 7.8，向量 AV:L/AC:L/PR:N/UI:R） |
| CVE | CVE-2026-142134（GHSA-4h8f-6284-fpxp） |
| 來源 | [AWS 安全公告 2026-208-AWS](https://aws.amazon.com/security/security-bulletins/2026-208-aws/)、[Elastic Security Labs](https://www.elastic.co/security-labs/threat-command/aws-healthomics-mcp-code-execution-cve-2026-142134)、[AI Security Times](https://aisecuritytimes.com/ai/aws-healthomics-mcp-server-cve-2026-142134-code-execution) |

**時間線**

| 日期 | 事件 |
|---|---|
| 12 月 2 日 | AWS 發布安全公告、CVE 紀錄公開 |
| 12 月 3 日 | GitHub advisory 發布，修補版 0.1.10 可用 |
| 12 月 14 日 | Elastic Security Labs 公開技術細節與重現 |

**交叉驗證狀態**：漏洞細節、影響版本與修補方式，AWS 公告（廠商）與 Elastic（發現者）互相吻合，另有 AI Security Times 整理 CVE 紀錄。「沒有已知的實際利用」只出自 CVE 紀錄與 AI Security Times，未見獨立監測資料。

## 攻擊面分析

檢查工具之所以收多個檔案，是因為真實的工作流程會匯入其他檔案。伺服器把這些檔案解到暫存目錄，並確認每個路徑都不會跑出這個目錄，`main.wdl` 與 `WDL.py` 都通過這道檢查。接著它用 `python -m WDL check`（CWL 則是 `python -m cwltool --validate`）啟動檢查器，而且工作目錄就是這個暫存目錄。Python 以模組名稱找程式時，在受影響的啟動方式下會先看工作目錄，才看已安裝的套件，於是執行了攻擊者放的 `WDL.py` 最上層程式碼。Elastic 強調這個行為是確定性的，不靠競態條件或路徑穿越，而且工作流程本身根本沒被執行。

換句話說，路徑限制只管了「檔案寫到哪裡」，沒管「這個不可信目錄被放進了 Python 的模組搜尋路徑」。攻擊還有一個 agent 時代的特點：AWS 公告寫明，攻擊需要使用者直接檢查惡意的包，或是 agent 依照它讀到的內容裡的指示去檢查，也可以是從含有惡意檔案的目錄啟動 server。在 0.1.1 到 0.1.8 版，這些檢查工具還能透過網路傳輸使用。實際能碰到什麼，取決於執行 server 的使用者權限與附在該程序上的 IAM 政策。

對照 OWASP Top 10 for LLM Applications 2025，這最接近 **LLM06 Excessive Agency**（MCP server 以過寬的本機與雲端權限替 agent 做事），若惡意包是 agent 從外部內容讀來的，也帶有間接 prompt injection（LLM01）的入口；漏洞本身是傳統的程式缺陷。

## 防禦做法

**立即動作**
- 把 `awslabs.aws-healthomics-mcp-server` 升到 0.1.10 或更新；先用 `pip show awslabs.aws-healthomics-mcp-server` 或 `uvx` 快取檢查現在跑的版本，別忘了 fork 或衍生程式碼也要套用修補
- 暫時不能升級時，在 server 的環境設 `PYTHONSAFEPATH=1`（需 Python 3.11 以上），讓 Python 不再從工作目錄匯入模組
- 只檢查來源可信的工作流程；檢查前先找包的根目錄有沒有 `WDL.py`、`cwltool.py`，或名為 `WDL`、`cwltool` 的資料夾
- 在支援逐工具設定的 MCP 用戶端，停用 `LintAHOWorkflowDefinition` 與 `LintAHOWorkflowBundle`，或改成每次要人工核准
- 懷疑有人用過惡意包，就輪換跑 server 那個環境的 AWS 憑證，並看 CloudTrail 有沒有不認得的呼叫。Elastic 也提供 ES|QL 偵測查詢，但它提醒惡意模組程式碼可以不開子程序，所以偵測只能輔助，升級才是可靠的修補

**長期架構**
- MCP server 用最小權限的 IAM 角色與專用使用者執行，最好放進容器或沙箱，讓一個被攻破的 lint 工具拿不到整個家目錄與長期憑證
- 啟動子程序時不要讓不可信目錄成為工作目錄；用絕對路徑呼叫直譯器與檢查器，或加 `-P`／`PYTHONSAFEPATH` 這類隔離旗標
- 對「會處理外部檔案」的 MCP 工具，在用戶端設定逐工具核准，並限制 agent 能讀進來的檔案來源
- 工具方面，Snyk（前 Invariant Labs）的 Agent Scan 針對 MCP 與 agent 設定檢查，不處理 server 內部的程式缺陷；watchlist 內的 Zenity、Noma Security、Straiker 做 agent 治理與 runtime 防護，本文未實測這些工具對此漏洞的效果

## 影響範圍

只有自己安裝並執行這個開源 MCP server 的人受影響，也就是用 AI agent 管理 HealthOmics 工作流程的生物資訊與研發團隊；託管服務不受影響。修補版從 12 月 2 日起就能用，所以風險集中在沒升級、或把 server 放在有廣泛 AWS 權限環境裡的人。由於沒有公開的使用者數與利用紀錄，影響範圍無法量化，請當成「已知漏洞、無已知利用」。

對你的 agent 系統意味著：只要有 MCP 工具會「處理不可信的檔案」，包括 lint、解壓縮、轉檔、預覽，就要把它當成會執行對方內容的東西來審視。這類工具的信任邊界常被誤放在「檔案路徑沒跑出目錄」，而不是「檔案內容能不能影響程式怎麼啟動」。

## 今日收穫

我之前把 MCP 的風險想成工具描述被投毒、或套件被掉包。這次的認知差是：一個看起來最無害的「檢查」動作，只因為工作目錄放了不可信檔案就變成執行程式碼，而且 agent 可以代使用者觸發它。檢查一份檔案不等於不執行它，審 MCP 工具時要問的是「它啟動了哪些程式，這些程式從哪裡找東西」。

## 參考資料

- [CVE-2026-142134 - Uncontrolled search path element in the workflow linting tools in AWS HealthOmics MCP Server（AWS 安全公告 2026-208-AWS）](https://aws.amazon.com/security/security-bulletins/2026-208-aws/)
- [One extra file turns AWS HealthOmics MCP linting into code execution（Elastic Security Labs，2026-12-14）](https://www.elastic.co/security-labs/threat-command/aws-healthomics-mcp-code-execution-cve-2026-142134)
- [GHSA-4h8f-6284-fpxp：Arbitrary code execution in AWS HealthOmics MCP workflow bundle linting（GitHub advisory）](https://github.com/awslabs/mcp/security/advisories/GHSA-4h8f-6284-fpxp)
- [CVE Record: CVE-2026-142134（CVE.org）](https://www.cve.org/CVERecord?id=CVE-2026-142134)
- [AWS HealthOmics MCP server vulnerability CVE-2026-142134 lets a workflow bundle run code, fixed in 0.1.10（AI Security Times）](https://aisecuritytimes.com/ai/aws-healthomics-mcp-server-cve-2026-142134-code-execution)
- [Snyk 收購 Invariant Labs（Snyk）](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
