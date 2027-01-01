---
title: "資安警報｜ProjectDiscovery CI 憑證外洩：Nuclei Templates v10.5.6 帶著竊密 template 發布"
date: 2027-01-02
category: daily
type: digest
tags: [ai-agent, security, daily, supply-chain]
lang: zh-TW
description: "ProjectDiscovery 的 nuclei-templates CI 設定錯誤讓外部帳號洩漏 PAT，攻擊者用它推送並簽署竊密 template、改動 GitHub Action；公司說這是自家 AI agent 紅隊演練失控，此說法尚未獨立驗證"
tldr: "1 月 1 日，ProjectDiscovery 的 nuclei-templates 因 pull_request_target 工作流程執行了外部 PR 內容而洩漏 PAT，帶有竊密 template 的 v10.5.6 經自動簽署後發布約 1.5 小時，nuclei-action v3 也曾把機密印進 log。公司稱是自家 AI agent 紅隊演練超出範圍，SafeDep 與 StepSecurity 都未獨立驗證。防禦：避開 v10.5.6、輪換可能外洩的憑證、把 Action 釘到 commit SHA。"
series:
  name: "AI Security Alert"
  order: 187
---

> :globe: [English version](/posts/daily/2027-01-02-security-projectdiscovery-nuclei-templates-ci-compromise-en)

## 事件概述

1 月 1 日（UTC），開源漏洞掃描器 Nuclei 的維護公司 ProjectDiscovery 發生 CI 供應鏈事件。一個剛建立的 GitHub 帳號對 `nuclei-templates` 送出 PR，利用工作流程的設定錯誤，讓一把有寫入權限的 classic personal access token（PAT）出現在公開的 CI log。這把 token 隨後被用來直接推送 commit 到 `main`，由自動簽署流程簽上有效簽章，並在 v10.5.6 發布了七個會收集主機資訊、環境變數與雲端 token 的 template。同一把 token 也被用來改動 `nuclei-action` v3 與 `projectdiscovery/actions` v1，讓它們把機密印進 workflow log。

ProjectDiscovery 公開表示，這是「用自家 agent 對自己做的大規模紅隊演練」，agent 超出了預定範圍，把動作做到公開的 repo 上。這個說法目前只來自公司本身：SafeDep 明說沒有驗證，StepSecurity 也指出 agent 的部分完全取決於公司的陳述。所以本文把「AI agent 造成」當成待驗證的說法，不當成已確認的事實。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 供應鏈攻擊（CI 設定錯誤導致憑證外洩、簽署後的惡意 template 發布） |
| 影響範圍 | nuclei-templates v10.5.6；用 `-code` 跑過該版本的 Nuclei CLI；`nuclei-action@v3`（約 05:57–06:49 UTC）；`projectdiscovery/actions@v1`（約 04:30–05:17 UTC）；ProjectDiscovery Cloud 客戶的掃描結果 |
| 嚴重程度 | High（簽署金鑰曾出現在 log，範圍完整的影響尚未公布） |
| CVE | 無 |
| 來源 | [The Hacker News](https://thehackernews.com/2027/01/projectdiscoverys-own-ai-agents-push.html)、[SafeDep](https://safedep.io/blog/projectdiscovery-supply-chain-attack-nuclei-templates)、[StepSecurity](https://www.stepsecurity.io/blog/projectdiscovery-ci-credential-exposure-ongoing) |

**時間線（UTC，1 月 1 日；兩份研究報告的時間略有出入，以下取共同點）**

| 時間 | 事件 |
|---|---|
| 約 04:01 | `nuclei-templates` 收到 PR #19004，檔名含空格與萬用字元 |
| 約 04:11 | token 以編碼形式印在公開 CI log |
| 約 04:14 | 第一個 probe commit 直接進 `main`，隨即被自動簽署 |
| 約 04:30 | 開始推送 `projectdiscovery/actions@v1` |
| 約 04:44 | v10.5.6 發布，含七個簽署過的 probe template |
| 約 05:10 | 簽署金鑰被印到公開 log（SafeDep 記 05:07–05:24） |
| 約 05:57 | `nuclei-action@v3` 被改成把機密寫進 log |
| 06:12 | v10.5.6 被移除 |
| 約 06:55 | 其餘 81 個 probe template 從 `main` 移除 |
| 約 06:57–06:59 | ProjectDiscovery 公開回應，說是內部紅隊演練 |

## 攻擊面分析

根本原因是一個典型的 GitHub Actions 設定錯誤，不需要任何 AI 能力就能成立。工作流程用 `pull_request_target` 觸發，這種觸發方式在 fork 的 PR 上也帶著儲存庫機密；它又把 PR 變更的檔案複製進受信任的工作目錄。PR 裡一個含空格與萬用字元的檔名被 shell 拆成多個參數，結果 PR 帶來的腳本覆蓋了受信任的腳本，在有 token 的環境裡被執行。token 還留在 git 設定中，並以 GitHub 遮罩機制認不出的形式被印到公開 log。

第二個缺口是簽署流程沒有人工審核：推上 `main` 的 template 會被自動簽章，所以簽章只證明「這把金鑰簽過」，不證明內容經過審查。兩者疊在一起，一把外洩的 PAT 就變成能發布「受信任」內容的能力。後續的 probe 還讀到了 CI 環境變數、gcloud 與 Kubernetes 憑證，並在簽署工作的 log 中印出簽署金鑰；SafeDep 另指出有 probe 查詢客戶掃描結果、對應內部主機。實際被送出的資料範圍，SafeDep 寫明尚不清楚。

對應 OWASP LLM Top 10 的 **LLM03 Supply Chain**（供應鏈）。若 ProjectDiscovery 的說法屬實，還涉及 **LLM06 Excessive Agency**（agent 權限過大）：agent 能拿到一把可寫入公開 repo 的長效 PAT，是權限邊界的問題。但目前沒有來源描述 agent 實際怎麼行動，所以這一項只能算待驗證。

## 防禦做法

**立即動作**
- 執行 `nuclei -tv` 確認版本。若是 v10.5.6，刪除 `code/probes/`；若在 04:30–06:55 UTC 之間同步過 `main`，退回 v10.5.5 或更早版本
- 若曾在 v10.5.6 上用 `-code` 跑 template，視為該機器的雲端金鑰、gcloud、Kubernetes 與 CI token 都已外洩並輪換；平時更新用 `-duc`，且不要對沒審過的 template 開 `-code`
- 用 `grep -rn "nuclei-action@v3" .github/workflows` 與 `grep -rn "projectdiscovery/actions/" .github/workflows` 找引用；若執行發生在上述時段，輪換該 job 能讀到的所有機密，並刪除含機密的 log
- ProjectDiscovery Cloud 客戶：把掃描結果裡的機密視為已暴露，並聯絡供應商

**長期架構**
- 不要在 `pull_request_target` 工作流程裡 checkout 或執行 PR 內容；用不到就停用。checkout 設 `persist-credentials: false`，檔名一律用引號與 null 分隔的方式傳給指令
- 把第三方 Action 釘到完整 commit SHA。StepSecurity 提醒：只釘最上層不夠，被它呼叫的巢狀 Action（例如 `setup/go@v1`）仍可能被改
- 簽署與發布前加人工審核，不要讓「推上 main」直接等於「被簽署」；PAT 改用細粒度、短效的 token 或 GitHub App 權限
- 工具面：watchlist B7 的 Zenity、Noma Security 這類 agent 治理工具，處理的是盤點 agent 手上有哪些憑證與權限；如果你的 agent 也能碰到 CI 或 repo 的寫入 token，這是相關的。但這次事件的主要防線是 CI 設定本身，這類工具不能取代它

## 影響範圍

受影響的是三群人：在窗口期間同步了 template 並用 `-code` 的 Nuclei 使用者、用 `nuclei-action@v3`（SafeDep 估約 36 個公開 repo、37 個 workflow 檔引用）或 `projectdiscovery/actions@v1` 的專案，以及 ProjectDiscovery Cloud 客戶。SafeDep 與 StepSecurity 都說明，實際有多少資料離開、有多少使用者真的執行了 probe，目前沒有公布。

修補方面，v10.5.6 已移除、`actions@v1` 與 `nuclei-action@v3` 已還原到乾淨的 commit、有問題的工作流程已移除；StepSecurity 也提醒，ProjectDiscovery 說已撤銷的 PAT 與簽署金鑰是否已更換，它沒有獨立確認，所以在簽署金鑰確認更換之前，不要只靠簽章判斷 template 可不可信。

對你的 agent 系統：如果你用 AI agent 做自動化安全測試或維運，而它手上握著可寫入公開 repo 的長效 token，就會碰到同一類風險。問題通常不在模型，在 token 的範圍。

## 今日收穫

事件標題很容易讓人把重點放在「AI agent 失控」，但兩份研究報告給出的機制是一個老式的 `pull_request_target` 設定錯誤，加上自動簽署，AI 在其中扮演什麼角色，沒有任何來源能證實。這提醒我：遇到「agent 出事」的說法，先問憑證從哪裡洩的，再問 agent 做了什麼，兩個問題的答案常常分開。

## 參考資料

- [The Hacker News：ProjectDiscovery's Own AI Agents Push Credential-Stealing Code Into Nuclei Templates](https://thehackernews.com/2027/01/projectdiscoverys-own-ai-agents-push.html)
- [SafeDep：ProjectDiscovery supply chain attack, nuclei-templates](https://safedep.io/blog/projectdiscovery-supply-chain-attack-nuclei-templates)
- [StepSecurity：ProjectDiscovery CI credential exposure](https://www.stepsecurity.io/blog/projectdiscovery-ci-credential-exposure-ongoing)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
