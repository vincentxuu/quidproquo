---
title: "資安警報｜Mistral Vibe 雲端沙箱 11 月遭入侵，使用者的 GitHub 程式碼與金鑰可能外洩，50 天後才通知"
date: 2026-12-29
category: daily
type: digest
tags: [ai-agent, security, daily, data-exfiltration, privilege-escalation]
lang: zh-TW
description: "Mistral 通知部分 Vibe 使用者：11 月 3、4 日建立的雲端沙箱被不明人士用盜來的系統憑證進入，沙箱內的 GitHub 原始碼、上傳檔與工作階段紀錄可能被複製，Mistral 無法確認實際外洩範圍"
tldr: "Mistral AI 通知部分 Vibe 使用者，11 月 3、4 日建立的雲端沙箱被不明人士用盜來的系統憑證入侵，內含的 GitHub 原始碼、上傳檔與工作階段紀錄可能被複製，Mistral 無法確認實際範圍，也沒公布入侵方式。曾在這兩天跑過 Vibe 任務的人應輪換任務可能碰過的所有金鑰，並撤銷 Mistral 的 GitHub 授權。"
series:
  name: "AI Security Alert"
  order: 184
---

> :globe: [English version](/posts/daily/2026-12-29-security-mistral-vibe-sandbox-breach-en)

## 事件概述

Mistral AI 在 12 月 24 日寄信給部分 Vibe 使用者，說明有不明人士在 11 月初進入少數 Vibe 沙箱。Vibe 是 Mistral 的助理與程式碼 agent（前身為 Le Chat），沙箱是它執行 Vibe Code 與 Vibe Work 任務時用的臨時雲端工作區。依任務不同，沙箱裡可能放著從 GitHub clone 下來的原始碼、使用者上傳的檔案，以及工作階段的內容與歷史。Mistral 12 月 27 日向 AFP 確認此事。

Mistral 的說法是：只有 11 月 3 日與 4 日建立、且在攻擊期間仍在運作的沙箱受影響，11 月 4 日之後分享給 Vibe 的內容不受影響；攻擊者用的是被盜的「系統憑證」，存取在數小時內被遏止，憑證已撤銷，受影響沙箱已全部關閉。Mistral 同時表示，每個沙箱當時放了什麼、實際被複製了什麼，它自己也沒有完整答案。入侵方式、受影響人數、是否碰到使用者自己的金鑰或 GitHub token，目前都未公開。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 雲端 agent 沙箱遭未授權存取（憑證遭盜用），資料外洩疑慮 |
| 影響範圍 | 11 月 3、4 日建立並在攻擊期間運作的 Vibe Code／Vibe Work 沙箱；人數未公開 |
| 嚴重程度 | High（使用者程式碼與金鑰可能外洩，但尚無公開的實際濫用證據） |
| CVE | 無 |
| 來源 | [The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)、[GeekRadar（引述 Mistral 12/27 對 AFP 的聲明）](https://geekradar.co/article/mistral-vibe-sandbox-breach-november-credentials)、[Network Security Magazine](https://network-security-magazine.com/network-security/top-network-security-news/mistral-vibe-sandbox-breach) |

## 攻擊面分析

目前能確認的攻擊路徑很短：攻擊者取得 Mistral 的系統憑證，用它進入正在運作的沙箱。Mistral 沒說憑證是怎麼被盜的，所以這裡不能推斷是供應鏈、釘選的憑證外洩或內部帳號被接管，這些都只是猜測。

這類事件的共通結構是：雲端 agent 為了完成任務，沙箱裡會集中放著使用者的原始碼、檔案、對話，常常還有 GitHub 授權與 API key。沙箱本身再隔離，一旦平台側的管理憑證被盜，攻擊者就站在隔離邊界的內側。風險不在 agent 被騙，而在「集中存放使用者秘密的執行環境」本身是高價值目標。對應 OWASP LLM Top 10 的 **LLM02 Sensitive Information Disclosure** 與 **LLM06 Excessive Agency**（沙箱內的 GitHub 授權與秘密，範圍超過單次任務的需要）。

另一個放大因素是時間差：入侵在 11 月初，通知在 12 月 24 日，隔了約 50 天。依 The Hacker News 報導，GitHub 的 Git 事件紀錄只保留 7 天，所以 11 月那段時間有沒有人 clone 過你的 repo，使用者現在已無從回頭核對。

## 防禦做法

先釐清立場：Mistral 沒有公布入侵方式，也沒有說有人實際濫用被複製的資料。因此下面是「假設最壞情況」的止血，不是已確認的受害證據。

**立即動作**
- 列出 11 月 3、4 日跑過的 Vibe Code／Vibe Work 任務，以及每個任務碰過的 repo、檔案與服務
- 輪換這些任務可能用過或存放的所有憑證（API key、雲端金鑰、資料庫密碼、.env 內容），並到簽發方的日誌查 11 月 4 日之後有沒有異常使用
- 檢視並撤銷 Mistral GitHub App 不需要的授權；review 11 月 3 日以來推送到相關 repo 的程式碼，確認沒有被改動
- 趁保留期限未到，把相關服務的稽核日誌匯出保存（依報導，GitHub 組織稽核事件保留 180 天，個人安全日誌 90 天）

**長期架構**
- 不要讓雲端 agent 的任務拿到長效、廣範圍的憑證：用短效、單一 repo、最小權限的 token，任務結束就失效
- 秘密不要放進 agent 能讀到的工作目錄；改用由平台注入、可個別撤銷的 secret manager，並讓外送流量走 allowlist
- 選雲端 agent 服務時，把「事件通知時效」與「是否提供沙箱存取日誌」列入評估
- 工具面：Noma Security（watchlist B7）等 agent 執行階段治理工具可協助盤點 agent 能碰到哪些憑證；這類工具能縮小暴露面，但擋不住平台側憑證被盜

## 影響範圍

受影響的是「11 月 3、4 日用過 Vibe 雲端沙箱」的使用者，Mistral 沒公布人數。是否有實際資料被複製目前未知；Mistral 自己說不能確認，THN 也指出尚無公開證據顯示被盜 token 被使用或 repo 被改動。Mistral 尚未在安全公告頁或 trust center 發布正式公告。

對你的 agent 系統的意思：如果你在用任何託管式 coding agent，假設平台側憑證有一天會被盜，問自己兩件事。一是沙箱裡有什麼秘密、期限多長；二是出事後平台多久會告訴你。這次事件這兩個問題的答案都不理想。

## 今日收穫

我過去談 agent 安全，重心放在 prompt injection：讓 agent 做不該做的事。這個事件完全沒有 agent 被騙，出事的是平台自己的憑證。託管式 agent 把使用者的程式碼與金鑰集中在同一個地方，這個集中本身就是風險，而 50 天的通知落差讓使用者連查證的證據（Git 事件紀錄）都已經過期。

## 參考資料

- [The Hacker News：Intruder Breached Mistral AI's Vibe Sandboxes, Exposure of Customer Code and Secrets Unresolved](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)
- [GeekRadar：Mistral confirms Vibe breach and asks affected users to replace keys](https://geekradar.co/article/mistral-vibe-sandbox-breach-november-credentials)
- [Network Security Magazine：Intruder got into Mistral's Vibe AI sandboxes](https://network-security-magazine.com/network-security/top-network-security-news/mistral-vibe-sandbox-breach)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
