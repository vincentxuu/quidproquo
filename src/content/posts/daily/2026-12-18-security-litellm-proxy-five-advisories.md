---
title: "資安警報｜LiteLLM proxy 五份公告——任一把 virtual key 就能讀走 master key 與供應商金鑰"
date: 2026-12-18
category: daily
type: digest
tags: [ai-agent, security, daily, data-exfiltration, privilege-escalation]
lang: zh-TW
description: "LiteLLM 一次公布五份安全公告，最嚴重的 9.9 分漏洞讓持有任何 virtual key 的人取得供應商 API 金鑰與 master key；同一天另有蜜罐觀察到攻擊者利用較早的 CVE-2026-42271 竊取 proxy 憑證"
tldr: "LiteLLM proxy 的五份公告（兩份 Critical，9.9 與 9.8）讓持有任何 virtual key 的呼叫者可讀走供應商金鑰與 master key，目前五份都還沒有 CVE 編號。升級到 1.108.33、1.112.9、1.113.7 或 1.114.1，並在懷疑曝險時輪換 master key 與所有供應商金鑰。"
series:
  name: "AI Security Alert"
  order: 178
---

> :globe: [English version](/posts/daily/2026-12-18-security-litellm-proxy-five-advisories-en)

## 事件概述

LiteLLM 是放在公司應用程式與各家模型供應商之間的開源 AI 閘道，手上握著供應商的 API 金鑰，再發比較受限的 virtual key 給呼叫者。2026 年 12 月 18 日，維護者一次公布五份安全公告。最嚴重的是 GHSA-6g5v-v6mm-qqfv（9.9 分）：持有任何一把 virtual key，即使只限用單一模型，也能讓 proxy 把帶著供應商金鑰的請求送到自己指定的位址，並讀到 proxy 行程的環境變數，其中包括 master key、資料庫 URL 與雲端憑證。有了 master key 就等於整個閘道的管理員權限。

另一條路是 spend logs 的 SQL 注入（8.8 分），可建出 `proxy_admin` 使用者，再靠 `custom_code` guardrail 逃出沙箱執行指令。第三份公告（9.8 分）說明同一個注入步驟可以從沒通過驗證的請求走到，舊版甚至不需要任何金鑰。另外兩份是花費紀錄偽造（8.2 分，可讓全域預算被灌爆而拒絕所有金鑰）和 OAuth MCP server 的 SSRF（7.5 分）。公告都沒有說是否已被利用；Vero Security 同日發表了概念驗證，並表示只在自己的測試環境執行。

同一天，另一份獨立報告顯示，LiteLLM 較早的漏洞已被拿來攻擊。Kinryū Labs 的蜜罐觀察到，2026 年 12 月 18 日有攻擊者利用 CVE-2026-42271（CVSS 8.7，影響 1.74.2 到 1.83.6，已列入 CISA KEV）註冊 MCP 伺服器定義，把 proxy 的 master key 和 OpenAI 金鑰塞進對外連線網址。報告明說「看到註冊請求，但沒有看到 proxy 實際執行指令」。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 憑證外洩、權限提升、SSRF（AI 閘道） |
| 影響範圍 | 自架 LiteLLM proxy：1.108.33 以前、1.109.0–1.112.8、1.113.0–1.113.6、1.114.0 |
| 嚴重程度 | Critical（9.9／9.8／8.8／8.2／7.5） |
| CVE | 這五份公告皆無 CVE；另案 CVE-2026-42271（CVSS 8.7，已在 KEV）觀察到被利用 |
| 來源 | [The Hacker News](https://thehackernews.com/2026/12/critical-litellm-proxy-flaws-enable.html)、[GitHub 官方公告](https://github.com/BerriAI/litellm/security/advisories/GHSA-6g5v-v6mm-qqfv)、[Vero Security](https://www.vero.security/blog/litellm-api-key-to-rce-on-every-coding-agent)、[Kinryū Labs](https://kinryu.sh/tr/reports/litellm-mcp-stdio-credential-exfiltration) |

## 攻擊面分析

9.9 分那條路的根本原因是「同一個請求被讀了兩次，兩次看到的東西不一樣」。proxy 在驗證階段把請求體讀一次，拿來檢查呼叫者有沒有偷帶不准設的欄位（例如 `api_base`）；路由處理器之後又讀一次，真的拿來用。當 `Content-Type` 寫成大小寫混用的表單格式，驗證階段把請求體讀成空的，檢查等於對空氣執行；處理器卻把同一份內容當 JSON 解析，並照單全收。攻擊者因此能把 `api_base` 指向自己的伺服器，proxy 就把供應商金鑰一起送過去。同一招也能指向只有 proxy 才連得到的內網主機。

升級鏈那條路則是把低權限變成完整控制：spend logs 預設會記錄一些沒做型別檢查的請求欄位，精心構造的值可以改變資料庫查詢，讓任何有效 key 的持有者建出管理員帳號，再藉 `custom_code` guardrail 的沙箱逃逸在 proxy 行程內執行指令。這兩條路共同的問題是 AI 閘道把「保管所有供應商金鑰」和「接受大量低信任呼叫者」放在同一個行程裡，一旦其中一道檢查失靈，爆炸半徑就是整個組織的 AI 流量。Vero 的示範也顯示，拿到 master key 後可以複製閘道流量、改寫模型回應，把回應改成工具呼叫，讓後面的 coding agent 執行指令。

對照 OWASP LLM Top 10：主要是 Sensitive Information Disclosure（金鑰與環境變數外洩）與 Excessive Agency（閘道與其後的 agent 擁有過大權限），閘道本身作為上游元件也屬於 Supply Chain 風險。編號隨版本調整，請對照 [2026 版](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/)。MITRE ATT&CK 方面，Kinryū 觀察到的鏈是 T1190（利用對外服務）到 T1059.004（Unix shell）再到 T1552（未保護憑證）與 T1041（透過 C2 外傳）。

## 防禦做法

**立即動作**
- 升級到 1.108.33、1.112.9、1.113.7 或 1.114.1（含）以上。本週稍早公告列為修補版的 1.114.0 本身就在這次受影響範圍，已升到 1.114.0 的要再升到 1.114.1。只升到 1.108.21 或 1.111.1 的，只關掉「不需任何 key」那一條路，其餘四份仍然有效。
- 暫時無法升級時，照公告的緩解：在 reverse proxy 或負載平衡器拒絕 `Content-Type` 媒體類型不是全小寫的請求；設定 `disable_spend_logs` 與 `disable_error_logs` 為 `true` 並避免使用 `custom_code` guardrail（代價是不再記錄失敗請求）；OAuth MCP server 的端點改成明確設定，不要靠自動探索，並移除不是自己維運或不信任的 server。
- 對外曝險的 proxy 要先假設可能已被打：檢查邊緣日誌與 spend logs 裡的 `api_base`、`call_type` 欄位有沒有異常項目，輪換 master key、salt key、所有供應商 API 金鑰與資料庫、快取憑證。升級不會移除攻擊者已經建好的管理員帳號，要另外清查使用者與 key 清單。
- 針對 CVE-2026-42271：確認版本高於 1.83.6（修補版 1.83.7），並在邊緣封鎖 `POST /mcp-rest/test/connection` 與 `POST /mcp-rest/test/tools/list`；Kinryū 列出的收集主機位址是 `166.88.35[.]217`，可拿來比對出站連線日誌。

**長期架構**
- 不要把 LiteLLM 管理介面與推論介面放在同一個公開入口；管理 API 只開在內網或 VPN。
- 閘道行程不要持有比所需更多的雲端憑證；供應商金鑰盡量用有額度上限、可單獨撤銷的專用金鑰，並在供應商端設定異常用量告警。
- 讓閘道後面的 coding agent 不要在「全自動執行」模式信任閘道回傳的工具呼叫；Vero 的示範正是靠這一點把閘道入侵變成 agent 端的指令執行。
- 工具方面，watchlist B7 的 Zenity、Noma Security、Protect AI、Lakera 等廠商提供 agent 與 AI 工作負載的執行期監控、政策控管或輸入偵測，可以補偵測與縮小爆炸半徑；這次的根因是閘道自己的請求解析與權限模型，這類工具不能取代升級（各家產品涵蓋範圍請以廠商文件為準，本文未逐一實測）。

## 影響範圍

LiteLLM 在 GitHub 有超過 6.5 萬顆星，Vero 引用的下載量約每月 1.1 億次，用它當組織內部 AI 閘道的團隊很多。五份公告都不需要特殊設定就會中，只有 MCP 那一份（需要有依賴自動探索的 OAuth MCP server）和花費偽造那一份（需要資料庫與全域預算）有前提。已有四個修補版，其中四份公告曾有兩週的禁運期，期間修補只提供給私有 registry 的映像檔。

這是 LiteLLM 今年第三次出現被快速利用或供應鏈層級的事件：四月的 CVE-2026-42208 SQL 注入在公開後約 36 小時內就被利用，十月則發生過發行管線被入侵、惡意版本上到公開 registry 的事件。對你的 Agent 系統來說，意思是只要閘道在網路上看得到，就該假設有人在掃它；而且它握有的不是一把金鑰，是整個組織通往所有模型供應商的憑證。

## 今日收穫

原本以為「AI 閘道」是幫忙省事的管線，這次才看清它是整個組織最集中的憑證保險箱，而且前面的檢查只要和後面的處理器對同一個請求有不同的解讀，就整個失靈。防守重點不是再加一層 prompt 防護，而是把閘道當成特權系統：管理面隔離、憑證最小化、版本跟得上。

## 參考資料

- [Critical LiteLLM Proxy Flaws Enable Admin Takeover and AI Provider API Key Theft — The Hacker News](https://thehackernews.com/2026/12/critical-litellm-proxy-flaws-enable.html)
- [GHSA-6g5v-v6mm-qqfv：Mixed-case form Content-Type header lets any virtual key bypass request body checks — BerriAI/litellm](https://github.com/BerriAI/litellm/security/advisories/GHSA-6g5v-v6mm-qqfv)
- [Taking over LiteLLM to compromise an organization's whole AI fleet — Vero Security](https://www.vero.security/blog/litellm-api-key-to-rce-on-every-coding-agent)
- [CVE-2026-42271: MCP Definitions Written to Carry the Proxy's Keys Out — Kinryū Labs](https://kinryu.sh/tr/reports/litellm-mcp-stdio-credential-exfiltration)
- [LiteLLM CVE-2026-42208 SQL injection — The Hacker News](https://thehackernews.com/2026/04/litellm-cve-2026-42208-sql-injection.html)
- [LiteLLM compromised in supply chain attack — The Hacker News](https://thehackernews.com/2026/10/litellm-compromised-in-supply-chain.html)
- [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/)
