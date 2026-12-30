---
title: "資安警報｜機器人 MCP Server Bagel 雙漏洞——Prompt Injection 直通資料庫任意讀寫與 rsync 遠端代碼執行"
date: 2026-11-29
type: digest
category: daily
tags: [ai-agent, security, daily, prompt-injection, privilege-escalation]
lang: zh-TW
description: "機器人／IoT 整合用的 MCP server Bagel 被發現兩個高危漏洞，攻擊者只要在 LLM 讀到的訊息裡藏指令，就能讓它執行任意 SQL 讀寫檔案、發起 SSRF，甚至透過 rsync 參數注入在伺服器上跑任意指令；官方已在 2.5.5 修復。"
tldr: "機器人/IoT MCP server Bagel 的兩個工具（query_messages 的 SQL 執行、rsync 檔案同步）都沒有限制 LLM 可傳入的參數，攻擊者藏在訊息裡的 prompt injection 就能讓 agent 任意讀寫檔案、SSRF，甚至在伺服器上執行指令；已在 2.5.5 修復，用 pip install -U bagel-mcp 升級即可。"
series:
  name: "AI Security Alert"
  order: 90
---

> :globe: [English version](/posts/daily/2026-11-29-security-bagel-mcp-duckdb-rsync-injection-en)

## 事件概述

安全研究者 Syed Anas Mohiuddin（開源 MCP／agent 安全掃描工具 mcp-safeguard 的維護者）在 Bagel——一個常被接到 ROS／MQTT 控制機器人、無人機、IoT 裝置的 MCP server——裡找到兩個漏洞：一個讓 LLM 生成的 SQL 直接打進沒有任何限制的 DuckDB 連線，另一個讓 rsync 同步任務的參數可以被注入任意 flag。兩者的共通點是「攻擊者不需要碰到伺服器，只要污染 LLM 讀到的內容」。官方已在 2.5.5 版修復，兩個漏洞都已取得 CVE 編號。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | Prompt Injection → 任意檔案讀寫 / SSRF / 遠端代碼執行 |
| 影響範圍 | `bagel-mcp`（PyPI）2.5.5 以前所有版本，常見於機器人／IoT agent 整合場景 |
| 嚴重程度 | CVE-2026-138027（DuckDB SQL 執行）CVSS 4.0 為 7.7 High，回報者本人評為 Critical；CVE-2026-138028（rsync 參數注入）CVSS 4.0 7.7 High／CVSS 3.1 7.5 High |
| CVE | CVE-2026-138027、CVE-2026-138028 |
| 來源 | [GitHub Security Advisory GHSA-gx2g-3pch-43q5](https://github.com/Extelligence-ai/bagel/security/advisories/GHSA-gx2g-3pch-43q5)、[NVD CVE-2026-138027](https://nvd.nist.gov/vuln/detail/CVE-2026-138027)、[OpenCVE CVE-2026-138028](https://app.opencve.io/cve/CVE-2026-138028)、[VulnCheck 公告](https://www.vulncheck.com/advisories/bagel-before-2.5.5-argument-injection-via-rsync-pipeline-task-options) |

## 攻擊面分析

兩條攻擊路徑都是從「污染 LLM 看到的內容」出發，再利用工具本身對輸入毫無限制這件事。

第一條是 `query_messages` 這個 MCP 工具：它的說明文件本來就示範給 LLM 用原始 SQL 語法查詢，拿到的字串直接丟進共用的 DuckDB 連線跑，沒有限定只能 `SELECT`，也沒有關掉外部存取。回報者在自己機器上實測確認，光是這樣就能用 `read_csv_auto('/etc/passwd')` 讀任意檔案、用 `COPY ... TO` 寫檔案，甚至 `INSTALL httpfs; LOAD httpfs;` 之後對內部網路（例如雲端 metadata 服務）發請求再把結果塞進回傳的 JSON——等於一條內建的 SSRF 通道。攻擊者不需要直接呼叫這個工具，只要在 agent 會讀到的日誌、訊息主題（topic）或其他內容裡藏一段指令，誘導 LLM 自己去呼叫它就夠了。

第二條是 `RsyncFilesToLocalDirectory` 這個檔案同步任務：程式碼只擋 `--quiet` 和 `--log-format` 兩個參數，卻沒擋 `-e`／`--rsh`（rsync 用來指定「用什麼程式當傳輸層」的參數）和 `--rsync-path`。被 prompt injection 誘導的 LLM 只要在 pipeline 設定裡填入 `options: ["-e", "sh -c '...'"]`，這串值就會直接進到組好的 `command = ["rsync", *self._options, ...]` 執行，等於用兩個參數名就跳過了整個白名單機制，在 Bagel server process 的權限下跑任意指令。

對照 OWASP LLM Top 10：兩個漏洞都是 **LLM01 Prompt Injection** 把攻擊面從「使用者輸入」擴大到「LLM 會讀到的任何內容」，而工具本身又犯了 **LLM06 Excessive Agency**——`query_messages` 被設計成能跑任意 SQL，`rsync` 任務只做了兩個關鍵字的黑名單而不是真正限定可用參數，兩者給的權限都遠超過「查訊息」「同步檔案」這兩件事實際需要的範圍。

```diagram
title: 污染內容誘導 Bagel MCP 執行惡意 SQL 或指令
desc: 外部內容把指令藏進 LLM 會讀到的日誌或訊息主題，誘導它呼叫 Bagel 的工具，兩條路徑分別導致任意檔案讀寫／SSRF，或在伺服器上執行指令。
step: 日誌或訊息主題裡藏著惡意指令，被 LLM 讀到
step: LLM 被誘導呼叫 query_messages，帶入惡意 SQL
step: Bagel 把檔案內容或 SSRF 結果回傳給 LLM
step: LLM 被誘導呼叫 run_pipeline，rsync 參數帶 -e
step: Bagel server 把注入的參數當指令執行
---
<svg viewBox="0 0 680 496">
  <rect class="dg-zone" x="220" y="160" width="440" height="300"/>
  <text class="dg-tag" x="228" y="176" dominant-baseline="central">ALT</text>
  <text class="dg-small" x="228" y="196" dominant-baseline="central">[SQL]</text>
  <line class="dg-rule" x1="220" y1="308" x2="660" y2="308"/>
  <text class="dg-small" x="228" y="326" dominant-baseline="central">[rsync]</text>

  <line class="dg-rule" x1="96" y1="72" x2="96" y2="476"/>
  <line class="dg-rule" x1="300" y1="72" x2="300" y2="476"/>
  <line class="dg-rule" x1="504" y1="72" x2="504" y2="476"/>

  <g data-step="1">
    <path class="dg-line" d="M96 120H292" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="198" y="108" text-anchor="middle" dominant-baseline="central">藏惡意指令的日誌</text>
  </g>
  <g data-step="2">
    <path class="dg-line" d="M300 232H496" marker-end="url(#arrow)"/>
    <text class="dg-edge dg-mono" x="402" y="220" text-anchor="middle" dominant-baseline="central">query_messages</text>
  </g>
  <g data-step="3">
    <path class="dg-line dg-line--accent dg-line--dashed" d="M500 280H304" marker-end="url(#arrow-accent)"/>
    <text class="dg-edge" x="402" y="268" text-anchor="middle" dominant-baseline="central">檔案洩漏</text>
  </g>
  <g data-step="4">
    <path class="dg-line" d="M300 360H496" marker-end="url(#arrow)"/>
    <text class="dg-edge dg-mono" x="402" y="348" text-anchor="middle" dominant-baseline="central">-e sh -c ...</text>
  </g>
  <g data-step="5">
    <path class="dg-line" d="M508 408H536Q544 408 544 416V424Q544 432 536 432H512" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="556" y="420" dominant-baseline="central">執行任意指令</text>
  </g>

  <rect class="dg-box" x="500" y="220" width="8" height="72" rx="2" data-step="2 3"/>
  <rect class="dg-box" x="500" y="348" width="8" height="96" rx="2" data-step="4 5"/>

  <rect class="dg-box" x="24" y="24" width="144" height="48" rx="6"/>
  <text class="dg-label" x="96" y="48" text-anchor="middle" dominant-baseline="central">日誌／訊息來源</text>
  <rect class="dg-box dg-box--accent" x="236" y="24" width="128" height="48" rx="6"/>
  <text class="dg-label" x="300" y="48" text-anchor="middle" dominant-baseline="central">LLM Agent</text>
  <rect class="dg-box" x="424" y="24" width="160" height="48" rx="6"/>
  <text class="dg-label" x="504" y="48" text-anchor="middle" dominant-baseline="central">Bagel MCP Server</text>
</svg>
```

## 防禦做法

**立即動作**
- 檢查目前裝的版本：`pip show bagel-mcp`，低於 2.5.5 立刻升級：`pip install -U bagel-mcp`（或 `uvx bagel-mcp@latest`；Docker 使用者改拉 2.5.5 的 image）
- 若暫時無法升級，先停用或移除 `query_messages` 工具，並檢查 pipeline 設定檔裡所有 `rsync` task 的 `options`，手動排除任何 `-e`、`--rsh`、`--rsync-path`
- 排查此前跑過的 pipeline log，確認有沒有出現非預期的 SQL（尤其 `read_csv_auto`、`COPY ... TO`、`httpfs`）或帶 `-e`／`--rsh` 的 rsync 指令

**長期架構**
- 任何讓 LLM 產生 SQL 或 shell 參數的工具，用真正的 parser 做白名單（只准 `SELECT`、只准固定的 flag 組合），不要用「擋幾個關鍵字」的黑名單——這次兩個洞都是黑名單漏擋
- 執行 SQL 或外部指令的連線跑在獨立的最小權限帳號上，環境變數裡不要放雲端憑證、SSH key；DuckDB 這類可擴充引擎要主動關掉 `enable_external_access`、鎖住設定
- 部署前用 Snyk（前 Invariant Labs）的 Agent Scan 或 Protect AI 的供應鏈掃描工具先過一輪 MCP server 原始碼，抓這類「文件示範危險用法、程式碼沒有對應限制」的落差
- 把完整的參數向量、觸發的使用者／agent 身份、誘發決策的來源內容都記進 log，對 rsync 這類會啟動子程序的工具，針對出現 remote-shell／remote-binary 參數組合設告警

## 影響範圍

Bagel 的使用場景多半是接上 ROS、MQTT 這類機器人與 IoT 控制協定，兩個漏洞合起來代表：攻擊者不需要取得任何帳密，只要能讓驅動 agent 的 LLM 讀到一段被污染的日誌或訊息主題，就可能先靠 SQL 漏洞偷到連線憑證或掃描內部網路，再靠 rsync 漏洞在跑 Bagel 的機器上執行指令——而這台機器很可能正在對實體裝置下指令。兩個漏洞都已在 2026-11-27 公開、同一天修復版本上線，目前沒有被列入 CISA KEV、也沒有證據顯示已被實際利用，但由於只需要「誘導 LLM 讀到內容」這種低門檻的觸發條件，建議所有接了 Bagel 的部署立刻檢查版本。

## 今日收穫

這次兩個漏洞的根因都不是什麼新奇的手法——SQL 注入、參數注入都是老問題——新的是「誰能觸發」：過去這類漏洞需要攻擊者直接打 API，現在只要能污染 agent 會讀進 context 的任何一段文字（日誌、訊息主題、檔案內容）就夠了。這提醒我們審查 MCP 工具時，不能只看「這個工具會不會被誤用」，還要看「餵給 LLM 的說明文件本身有沒有在鼓勵危險用法」——Bagel 的 `query_messages` 文件就直接示範了原始 SQL 語法當輸入範例。

## 參考資料

- [GHSA-gx2g-3pch-43q5：Unsandboxed DuckDB SQL execution and rsync command injection](https://github.com/Extelligence-ai/bagel/security/advisories/GHSA-gx2g-3pch-43q5)
- [NVD CVE-2026-138027](https://nvd.nist.gov/vuln/detail/CVE-2026-138027)
- [OpenCVE CVE-2026-138028](https://app.opencve.io/cve/CVE-2026-138028)
- [VulnCheck 公告：Bagel before 2.5.5 Argument Injection via rsync Pipeline Task Options](https://www.vulncheck.com/advisories/bagel-before-2.5.5-argument-injection-via-rsync-pipeline-task-options)
- [VulnCheck 公告：Bagel before 2.5.5 Unsandboxed DuckDB SQL Execution via query_messages](https://vulncheck.com/advisories/bagel-before-2.5.5-unsandboxed-duckdb-sql-execution-via-query-messages)
- [dev.to 技術分析：Bagel MCP: rsync Options That Escape the File-Copy Task](https://dev.to/bianliang/bagel-mcp-rsync-options-that-escape-the-file-copy-task-66f)
- [Bagel v2.5.5 Release Notes](https://github.com/Extelligence-ai/bagel/releases/tag/v2.5.5)
