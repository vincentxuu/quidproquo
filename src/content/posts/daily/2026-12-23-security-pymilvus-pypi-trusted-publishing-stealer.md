---
title: "資安警報｜pymilvus 3.0.6 被投毒——merge bot 帳號直推 master，Trusted Publishing 照單發布竊密程式"
date: 2026-12-23
category: daily
type: digest
tags: [ai-agent, security, daily, supply-chain, data-exfiltration]
lang: zh-TW
description: "Milvus 官方 Python SDK pymilvus 3.0.6 在 12 月 22 日經專案自己的發布流程上架 PyPI，import 時就會蒐集雲端憑證與 AI coding agent 設定；payload 有 bug，目前未確認有資料外流"
tldr: "12 月 22 日 pymilvus 3.0.6 夾帶 import 時執行的憑證竊取程式，上架約 30 分鐘後下架。攻擊者控制了專案的 merge bot 帳號，直推 master 並發 release，Trusted Publishing 只驗證了流程、沒驗證程式碼。payload 因 bug 沒送出資料，但仍應回退到 3.0.5、清快取並輪換憑證。"
series:
  name: "AI Security Alert"
  order: 182
---

> :globe: [English version](/posts/daily/2026-12-23-security-pymilvus-pypi-trusted-publishing-stealer-en)

## 事件概述

12 月 22 日 07:24 UTC，Milvus 向量資料庫的官方 Python SDK `pymilvus` 發布了 3.0.6。這個版本在 `pymilvus/__init__.py` 最上方多了 163 行程式，只要 Python 執行 `import pymilvus` 就會在背景執行緒蒐集環境變數、雲端與 Git 憑證、shell 歷史，以及 Claude Code、Codex、Gemini CLI、OpenCode、OpenClaw 等 AI coding agent 的設定檔，打算用未加密 HTTP 送到硬編碼的 IP。

惡意版本在 PyPI 上約 30 分鐘後被移除，最後一個乾淨版本是 3.0.5。Socket 與 SafeDep 都指出 payload 在蒐集檔案時就會因格式錯誤丟例外，到不了送出資料的程式碼，目前沒有人確認有資料外流。pymilvus 每月約 330 萬次下載（這是覆蓋面，不是 3.0.6 的實際安裝數）。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | Supply chain：官方套件被投毒（import 時執行的憑證竊取） |
| 影響範圍 | `pymilvus` 3.0.6（PyPI）、3.1.0rc122（TestPyPI）；透過 `langchain-milvus`、`milvus-haystack` 等依賴範圍解析到 3.0.6 的環境 |
| 嚴重程度 | High（payload 因 bug 未外流，降低實際損害，但初始入侵與發布流程弱點仍在） |
| CVE | 未公開（Snyk 編號 SNYK-PYTHON-PYMILVUS-24652750） |
| 來源 | [Socket](https://socket.dev/blog/pymilvus-compromise)、[Snyk](https://snyk.io/blog/pymilvus-pypi-compromise-credential-stealer)、[The Hacker News](https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html) |

## 攻擊面分析

這次攻擊者沒有偷 PyPI token，也沒有做仿冒套件。Snyk 的時間線顯示，名為 `sre-ci-robot` 的 GitHub 帳號（專案的 merge bot）先開了一個 PR 試探，被 DCO 與核准機器人擋下後，07:06 UTC 改為不經 PR、未簽署直接推 commit 到 `master`，07:24 UTC 建立 release，專案自己的發布流程再用 PyPI Trusted Publishing 把它上傳。入侵這個帳號的方法尚未公開。

Trusted Publishing 正確驗證了「上傳來自這個專案的 workflow」，但它無法判斷 workflow 建置的是不是攻擊者的程式碼。Snyk 另指出，當時 PyPI 的 deployment environment 沒有保護規則，建立 release 就等於發布；master 雖然列了 DCO 為必要檢查，直推卻被接受（外部看不出是帳號有繞過權限，還是設定被改過）。這是「有權限的身分」被接管，而不是金鑰外洩。

對照 OWASP LLM Top 10：LLM03（供應鏈）。AI 相關的地方在於目標清單：攻擊者專門挑 coding agent 的設定與認證檔，因為 RAG 後端、embedding 工作與 notebook 常把雲端憑證、模型 API 金鑰與 agent 設定放在同一台機器。SafeDep 在同一篇報導中還提到 Open Interpreter 的 CI 也被推入傾印 22 個 secrets 的 workflow，帳號疑似同樣被接管，不過 SafeDep 自己也說證據不足以把這些事件歸到同一個攻擊者。

## 防禦做法

**立即動作**
- 檢查 lockfile、SBOM 與已安裝套件是否有 `pymilvus==3.0.6`（以及 TestPyPI 的 3.1.0rc122），有的話退回 3.0.5 或其他獨立驗證過的版本。
- 重建受影響環境，清掉內部 mirror、CI 快取與容器映像裡的 3.0.6。Snyk 觀察到下架後清華與騰訊雲鏡像仍短暫列出它，lockfile 若存了完整檔案 URL 也可能裝得到。
- 查 proxy 與網路日誌是否連到 `131.162.125[.]176:8080`；在有跑過 `import pymilvus` 的機器上，把雲端、Git、Vault 與 AI 服務憑證當成可能外洩，優先輪換正式環境的。

**長期架構**
- 對發布流程加保護：PyPI deployment environment 設必要審核者、master 禁止直推（含 bot 帳號）、bot 帳號的權限收到最小。
- 依賴版本設冷卻期與鎖定，不要在 CI 裡每次 `pip install -U`；新版本發布後幾小時內最危險，Socket 在 3 分 30 秒內就偵測到這個版本。
- AI 開發機與 CI runner 不要把 agent 設定、長效 token 放在跑第三方 SDK 的同一個環境；可用 [Snyk（前 Invariant Labs）的 Agent Scan](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/) 檢查 agent 與 MCP 設定，並搭配 Socket 這類套件掃描。

## 影響範圍

惡意版本只上線約 30 分鐘，但 pymilvus 是 `langchain-milvus`、`milvus-haystack` 的依賴，且專案自己的 CI 與至少一個下游測試都跑過它，所以實際接觸面比「手動 pip install」大。因為 payload 有 bug，目前沒有確認的外流；維護者已移除兩個 release、輪換 `sre-ci-robot` 憑證、重設 master，並要求發布前由指定維護者明確核准。

如果你的 RAG 系統或 agent 後端用 Milvus，最該確認的是 12 月 22 日 07:24 UTC 之後有沒有重建過映像或做過無鎖版本的安裝。

## 今日收穫

之前我把 Trusted Publishing 當成「沒有長效 token 就比較安全」；這次顯示它保護的是上傳這一步，不是程式碼本身。攻擊者只要接管一個有 push 與 release 權限的身分，整條自動化發布就會替他背書。供應鏈的防線要往前移到「誰能把程式碼放進發布分支」。

## 參考資料

- [Socket：PyMilvus Supply Chain Attack Targets Cloud and AI Developer Credentials](https://socket.dev/blog/pymilvus-compromise)
- [Snyk：pymilvus 3.0.6 Hijacked sre-ci-robot Account Shipped a Credential Stealer](https://snyk.io/blog/pymilvus-pypi-compromise-credential-stealer)
- [The Hacker News：Hackers Abuse PyMilvus Release Pipeline](https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html)
- [JFrog：pymilvus PyPI compromise](https://research.jfrog.com/post/pymilvus-pypi-compromise)
- [Snyk 收購 Invariant Labs 公告](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
