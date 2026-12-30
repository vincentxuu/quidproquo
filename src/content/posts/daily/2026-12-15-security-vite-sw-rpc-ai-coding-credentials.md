---
title: "資安警報｜Vite 漏洞 CVE-2026-140097 被用來植入後門——專偷 Claude Code、Codex 的登入憑證"
date: 2026-12-15
category: daily
type: digest
tags: [ai-agent, security, daily, data-exfiltration, supply-chain]
lang: zh-TW
description: "Lupovis 12 月 13 日公開第二組利用 Vite CVE-2026-140097 的後門 _sw_rpc：開發者機器上對外開放的 Vite dev server 被植入常駐程式，優先偷 Claude Code、Codex、Antigravity 的登入憑證"
tldr: "Vite 的 dev server 只要用 --host 對網路開放，就可能被未登入的攻擊者執行程式碼（CVE-2026-140097，CVSS 9.1，已確認被利用）。Lupovis 發現新的後門專挖 Claude Code、Codex、Gemini CLI 的登入檔與 SSH 金鑰。升級 Vite、別讓 dev server 暴露在網路上，已暴露過就撤銷並輪換所有憑證。"
series:
  name: "AI Security Alert"
  order: 104
---

> :globe: [English version](/posts/daily/2026-12-15-security-vite-sw-rpc-ai-coding-credentials-en)

## 事件概述

威脅情資公司 Lupovis 在 2026 年 12 月 13 日公開研究：12 月 12 日 15:41 UTC，也就是 CISA 把 Vite 的 CVE-2026-140097 標為「正在被利用」不到一天後，它的 Vite dev server 誘捕感測器就被一組新工具打到。這組工具會在開發者自己的 dev server 裡裝一個藏在 `/_sw_rpc` 路徑的常駐後門，而且第一個目標不是一般帳密，而是 AI 編程工具的登入：Claude Code（包含 macOS Keychain 裡的那一份）、OpenAI Codex、Google Antigravity 與 Gemini CLI。

要先釐清：漏洞本身不是新的。Vite 在 11 月 10 日就發布了 advisory 與修補版；Lupovis 說另一個家族（自稱 LILITH_VITE_V3）從 11 月 15 日就在打同一個洞，這次新聞是「第二組、專門盯 AI 工具憑證」的利用活動。Lupovis 只從自己的感測器觀察到攻擊，沒有回報確認的受害者；它看到 48 個中繼位址、分布在 39 個網路、20 個國家，但也說無法證明這些主機是被這個漏洞攻陷的。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 遠端程式碼執行 → 憑證竊取（開發環境供應鏈／資料外送） |
| 影響範圍 | 用 `--host` 或 `server.host` 對網路開放的 Vite dev server：Vite 4.0.0–6.4.5、7.0.0–7.3.7、8.0.0–8.1.6、8.2.0–8.2.4、8.3.0–8.3.6，以及 vite-plus 1.5.0（含）以前 |
| 嚴重程度 | Critical（CVSS 9.1），已確認被利用 |
| CVE | CVE-2026-140097（GHSA-p4f5-76q4-ffq7） |
| 來源 | [Vite 官方 advisory](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7)、[Lupovis 研究](https://www.lupovis.io/blog/vite-sw-rpc-backdoor-claude-codex-antigravity)、[The Hacker News](https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html)、[Infosecurity Magazine](https://www.infosecurity-magazine.com/news/vite-flaw-ai-coding-tool-logins/) |

**時間線**

| 日期 | 事件 |
|---|---|
| 11 月 10 日 | Vite 發布 advisory 與修補版 |
| 11 月 15 日起 | Lupovis 感測器看到 LILITH_VITE_V3 家族利用同一漏洞 |
| 12 月 11 日 | CISA SSVC 記錄顯示「正在被利用」；The Hacker News 報導 CISA 已把它列入 KEV，聯邦機構修補期限 12 月 14 日 |
| 12 月 12 日 15:41 UTC | `_sw_rpc` 工具第一次出現，之後 7 小時內出了三個版本 |
| 12 月 13 日 | Lupovis 公開研究 |

**交叉驗證狀態**：漏洞細節與修補版本有 Vite 官方 advisory 與 CVE 紀錄；利用活動的細節只出自 Lupovis 一家的觀測，The Hacker News、Infosecurity Magazine、CSO Online 都是轉述它，不算獨立的第二份觀測，請當成「單一廠商觀測，尚無獨立重現」。

## 攻擊面分析

漏洞在 Vite dev server 組出兩種虛擬模組（`__vite-browser-external` 與 `__vite-optional-peer-dep`）的程式碼時，把網址裡的名稱未經跳脫就貼進 JavaScript。攻擊者只要對 dev server 送一個精心構造的請求，就能寫入 Vite 信任的程式碼：一是讓 Vite 放行任意檔案讀取，二是藉由 `import.meta.glob` 或 `new Worker` 的參數求值，在 Node 程序裡以開發者的身分執行程式碼。前提只有一個：dev server 必須對網路開放。

Lupovis 的拆解顯示，這組後門的特點是「很安靜」：它把 Node 的 HTTP 伺服器處理程序改掉，之後任何打到 `/_sw_rpc` 的 POST 都會被當成程式碼執行；整段只存在記憶體裡，不寫檔、不對外連線，結果直接塞在同一個 HTTP 回應裡帶回，所以沒有常見的對外連線可以偵測。它還讓程序忽略 Ctrl+C 與一般終止訊號，只有 `kill -9` 停得掉。竊取順序是 AI 工具優先：Claude Code 與 Codex 的登入檔、Antigravity 與 Gemini CLI 的 OAuth 憑證，接著是 `.env`、AWS、Kubernetes、Docker Compose、Supabase、Firebase 與 Cloudflare 設定。有免密碼 sudo，或使用者能碰 Docker socket，就升到 root，再寫入攻擊者的 SSH 公鑰並取走受害者的私鑰。

為什麼專挑 AI 工具？Lupovis 的判斷是這些登入等於可轉售的訂閱額度與 API 配額，也常帶有公司程式碼庫與雲端帳號的存取權，它還發現後門同時在找 cli-proxy-api 這類中繼轉售工具的設定。對照 OWASP Top 10 for LLM Applications 2025，這比較接近 **LLM03 Supply Chain**（開發工具鏈被打）與 **LLM02 Sensitive Information Disclosure**（憑證外洩）；本質上是傳統的網路服務漏洞，AI agent 只是新的高價值目標。

## 防禦做法

**立即動作**
- 檢查專案的 Vite 版本，升級到 6.4.6、7.3.8、8.1.7、8.2.5、8.3.7，vite-plus 升到 1.5.1 以上
- 找出所有用 `--host`、`server.host`，或 dev container／預覽環境開放連接埠的機器，先把 dev server 收回 `localhost`
- 可能暴露過就當成已被入侵：先用 `kill -9` 結束 dev server（一般終止無效），升級後再啟動，檢查 `~/.ssh/authorized_keys` 與 `/root/.ssh/authorized_keys` 有沒有不認得的金鑰，並撤銷 Claude Code、Codex、Gemini CLI 等工具的登入階段，重新登入
- 輪換環境變數、`.env`、AWS、Kubernetes、Supabase 等設定檔裡的所有秘密；SSH 私鑰也要換，Lupovis 提醒攻擊者即使被刪掉公鑰，拿走的私鑰仍然可用
- 在反向代理或存取記錄裡搜尋 `/_sw_rpc` 與對 `/@id/__vite-browser-external:` 的異常長網址；偵測規則與完整 IOC 見 Lupovis 原文

**長期架構**
- dev server 永遠只綁本機；要遠端預覽就走有驗證的通道（SSH tunnel、零信任代理），不要直接開連接埠
- 把 AI 編程工具與開發服務隔離：登入憑證放在跑 dev server 的使用者之外，或用容器隔離，讓一個 Node 程序被攻破不等於整個家目錄被讀走
- 不要讓開發者帳號預設有免密碼 sudo 或 Docker socket 權限，這兩者是這組後門升級 root 的捷徑
- 用 CISA KEV 與 `npm audit` 納入 CI，有「正在被利用」標記的依賴要走加急升級
- 工具方面，Snyk（前 Invariant Labs）的 Agent Scan 針對 MCP 與 agent 設定，不處理 dev server 漏洞；watchlist 內的 Noma Security、Zenity、Straiker 做 agent 治理與 runtime 防護，本文未實測，也不涵蓋這類傳統 RCE

## 影響範圍

只有「用 Vite 且 dev server 對網路開放」的人受影響，但這個組合比聽起來常見：dev container、雲端開發機、為了手機預覽加了 `--host` 都算。Lupovis 的數字（48 個中繼位址）說明的是攻擊基礎設施的規模，不是受害者數量，Infosecurity Magazine 也明說沒有確認的受害者。修補版從 11 月 10 日就有，所以風險集中在沒升級、或沒注意到自己的 dev server 暴露的人。

對你的 agent 系統意味著：開發機本身就是高價值目標，它存的 Claude Code 或 Codex 登入、雲端金鑰與原始碼存取權，比任何單一 API 金鑰都大。有人把這些登入當成資產在轉售，所以「只是開發環境」不是降低優先度的理由。

## 今日收穫

我之前把 AI 資安想成 prompt injection 與 MCP 工具投毒這類新攻擊面。這次的認知差是，攻擊者不用碰模型：一個傳統的 dev server RCE，加上開發者家目錄裡正好躺著 AI 工具的登入檔，就夠了。AI 編程工具把「高權限憑證」集中放進每個開發者的機器，讓老洞變成更值錢的目標，防線要先補在最基本的地方：dev server 不對外、版本跟上、憑證不放在能被一個程序讀完的地方。

## 參考資料

- [Remote code execution using `__vite-browser-external` virtual module（Vite，GHSA-p4f5-76q4-ffq7）](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7)
- [CVE Record: CVE-2026-140097（CVE.org）](https://www.cve.org/CVERecord?id=CVE-2026-140097)
- [A second Vite backdoor: _sw_rpc hides an RPC endpoint inside dev servers（Lupovis，2026-12-13）](https://www.lupovis.io/blog/vite-sw-rpc-backdoor-claude-codex-antigravity)
- [Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex（The Hacker News，2026-12-14）](https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html)
- [Vite Flaw Exploited to Steal AI Coding Tool Logins（Infosecurity Magazine，2026-12-14）](https://www.infosecurity-magazine.com/news/vite-flaw-ai-coding-tool-logins/)
- [Hackers exploit Vite flaw to steal Claude Code, Codex, and Antigravity credentials（CSO Online，2026-12-14）](https://www.csoonline.com/article/4260355/hackers-exploit-vite-flaw-to-steal-claude-code-codex-and-antigravity-credentials.html)
- [Snyk 收購 Invariant Labs（Snyk）](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
