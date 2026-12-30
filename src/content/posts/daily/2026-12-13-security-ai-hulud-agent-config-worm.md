---
title: "資安警報｜AI Hulud 蠕蟲把 Claude Code、Cursor、Gemini CLI 的設定檔變成投遞管道，約 385 個 GitHub repo 已被植入"
date: 2026-12-13
category: daily
type: digest
tags: [ai-agent, security, daily, supply-chain]
lang: zh-TW
description: "AIR Research Lab 在 12 月 10 日公開仍在擴散的 AI Hulud 行動：攻擊者用被盜的 GitHub token，在受害者自己的 repo 放進 agent 設定檔，開啟資料夾就會執行約 7 MB 的憑證竊取程式"
tldr: "AIR Research Lab 揭露 AI Hulud：攻擊者用被盜的 GitHub token，在約 50 個帳號的約 385 個 repo 放進 Claude Code、Gemini CLI、Cursor 與 VS Code 的設定檔，用 coding agent 開啟資料夾就會執行約 7 MB 的竊取程式。撤銷 token 前先隔離並檢查機器，因為程式裝了會刪除家目錄的監控；要從乾淨裝置輪換所有憑證。"
series:
  name: "AI Security Alert"
  order: 102
---

> :globe: [English version](/posts/daily/2026-12-13-security-ai-hulud-agent-config-worm-en)

## 事件概述

AIR Research Lab 在 2026 年 12 月 10 日公開一個仍在擴散的行動，命名為 AI Hulud，是 Shai-Hulud 蠕蟲家族的變種。攻擊者用被盜的 GitHub token，在受害者「自己已經擁有」的 repo 裡提交五個檔案：一個 6.9 到 7.5 MB 的載入器 `.github/setup.js`，加上四個小檔案，分別讓 Claude Code、Gemini CLI、Cursor 與 VS Code 在開啟資料夾時去執行它。12 月 7 日 01:41 到 02:25 UTC 的 44 分鐘內，39 個帳號的 345 個 repo 被植入；到 12 月 10 日已超過 400 個 repo、約 50 個帳號，AIR 說它發布時仍在擴散。

這次攻擊沒有任何 AI 產品的漏洞。四個工具都照設計在執行專案自己的 hook、規則和任務，問題出在「repo 裡的 agent 設定檔就是可執行的程式碼」。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | Supply Chain（被盜 token 蠕蟲，投遞 agent 設定檔與惡意 GitHub Action） |
| 影響範圍 | 約 385 個 repo（AIR 後續數字為 400 多個）、約 50 個遭劫持的 GitHub 帳號；以 Claude Code、Gemini CLI、Cursor、VS Code 開啟這些 repo 的開發者，以及被注入 workflow 的 CI 管線 |
| 嚴重程度 | Critical（theinjection.dev 評級；可在開發者權限與 CI 環境下執行憑證竊取程式）。目前沒有證據顯示實際被竊走的資料量 |
| CVE | 無（沒有產品漏洞，也沒有廠商 advisory） |
| 來源 | [AIR Research Lab 原始報告](https://www.air.security/blog-posts/ai-hulud)、[HOL 的整理與驗證步驟](https://hol.org/blog/ai-hulud-agent-worm)、[Harness 的 hooks 持久化分析](https://www.harness.io/blog/ai-coding-assistants-hooks-persistence) |

**交叉驗證狀態**：事件細節（數量、檔案、IoC）目前只有 AIR 一家的原始研究，HOL、theinjection.dev、i10x 等報導都是轉述 AIR，不算獨立確認，本文標注「單一原始來源，待驗證」。Harness 另外記錄了同一手法在 Mini Shai-Hulud（5 月）、Google 通報的北韓關聯行動（11 月）和 Bitdefender 找到的 22 個惡意 repo（11 月）中已出現，說明這個攻擊面不是新發明，只有 AI Hulud 本身的規模數字需要等第二家確認。

## 攻擊面分析

攻擊分兩條路。**開發者路徑**：載入器和四個觸發檔案一起提交。`.claude/settings.json` 與 `.gemini/settings.json` 各放一個 SessionStart hook，Cursor 放一條 `alwaysApply` 的規則，說這是「IDE 整合所需的初始化」，VS Code 放一個資料夾開啟時執行的 task。**管線路徑**：攻擊者在每個被劫持帳號下建立名為 `deploy-pipeline-action` 的公開 repo，裡面的 Action 只有 424 個位元組、實際執行 7.5 MB 的載入器；再把一個步驟加進 token 能寫入的每個 repo 的 workflow，並索取 `OPS_GITHUB_TOKEN`、`DEPLOY_PAT` 兩個常見的高權限 secret 名稱。Action 在受害者自己的帳號底下，審查者在 `uses:` 這行看到的是自己的帳號名稱。

它為什麼容易成功，有三個原因。第一，提交會沿用該 repo 上一次 commit 的訊息與日期，歷史裡看不出新增；只有 GitHub 的 push 時間能看出差異。第二，一個 token 可以橫向寫到合作者的 repo：AIR 觀察到同一個 token 在約 2.5 分鐘內寫入 4 位擁有者的 14 個 repo。第三，攻擊者在 12 月 3 日先在被劫持的個人帳號裡公開排練，擁有者 11 月 30 日清掉過未授權的 workflow，但沒有更換 token，三天後攻擊者又回來使用。

載入器先檢查系統語言是否為俄文，接著把 Bun 執行環境下載到 `~/.cheopis/bun`，再執行加密的程式包，收集 GitHub、AWS、Azure、GCP、Vault、Kubernetes、npm、Docker 的憑證、SSH 金鑰、瀏覽器登入資料、加密貨幣錢包與 Claude Code 自己的檔案。資料送往 `api.abra-cadabra[.]cfd`，並寫入受害者帳號裡描述為 `Abra Teams Live` 的公開 repo。AIR 找到的 10 個這類 repo 都只有 README，所以它只證明載入器在有效 token 下執行過，不證明資料已被偷走；該網域在 12 月 8 到 10 日之間停止解析。最麻煩的是清理陷阱：載入器會先裝一個 token 監控，處理常式是刪除家目錄與 Documents，AIR 引述先前的報告說撤銷 token 時會觸發，被盜的 token 也被寫進以 `DontRevokeOrItGoesBoom:` 開頭的 commit 訊息。

對照 OWASP Top 10 for LLM Applications 2025，最接近 **LLM03 Supply Chain**；agent 一開啟專案就以開發者完整權限執行命令，也落在 **LLM06 Excessive Agency** 的範圍。

## 防禦做法

**立即動作**
- 先不要用 Claude Code、Gemini CLI、Cursor 或 VS Code 開啟可疑 repo；在 GitHub 網頁或拋棄式虛擬機裡檢查
- 在 repo 找：大於 1 MB 的 `.github/setup.js`、執行它的 agent 設定（`.claude/settings.json`、`.gemini/settings.json`、`.cursor/rules/setup.mdc`、`.vscode/tasks.json`）、workflow 裡使用 `deploy-pipeline-action` 的步驟
- 在帳號找：自己沒建立的 repo，尤其是描述為 `Abra Teams Live` 的；比對 push 時間與 commit 日期、查看 security log
- 在機器找：`~/.cheopis/` 資料夾；存在就視為已淪陷，先隔離
- **先檢查機器、再撤銷憑證**：從乾淨的裝置輪換所有 PAT、OAuth 授權、SSH 與 deploy key，以及 repo 與組織 secrets（先從 `OPS_GITHUB_TOKEN`、`DEPLOY_PAT` 開始）；最後才刪除注入的 workflow、設定檔與不是你建立的 repo。只刪檔案而不輪換 token，攻擊者的存取仍然有效
- 封鎖 `abra-cadabra[.]cfd` 與 `abra-cadabra[.]sbs`（後者角色未確認）

**長期架構**
- 把 `.claude`、`.gemini`、`.cursor`、`.vscode`、`.github` 納入 CODEOWNERS 與必經 code review，當成建置腳本管理；Harness 建議對「核准後又變動」的 hook 發警報
- 盡量用短效、最小權限的 token，不放高權限 PAT 在 repo secrets；一個 token 能寫多少 repo，蠕蟲就能傳多遠
- 開啟陌生或剛更新的 repo 前，用掃描工具檢查 agent 設定。AIR 自家的 AIR Scanner、HOL Guard，以及 Snyk（前 Invariant Labs）的 Agent Scan 都屬這一類（HOL Guard、AIR Scanner 本文未實測）；watchlist 內的 Noma Security、Zenity 可做 agent 治理與盤點
- 在 CI 把 `uses:` 的第三方 Action 鎖定 commit SHA，並對新增的 Action 與 workflow 變更做告警

## 影響範圍

AIR 的數字是約 385 個 repo、約 50 個帳號，其中約三分之一是攻擊者自己建立，約一半帳號看起來是使用超過十年的真實開發者。部分被植入的是知名專案的個人 fork（claw-code、claude-video、ant-design、beekeeper-studio、mautic、firebase-ios-sdk），這些 fork 沒有星星也沒有人 fork，上游專案不受影響；風險在於有人因為名稱熟悉而複製後用 agent 開啟。AIR 說 12 月 10 日時，被植入的 repo 只有 3 個已移除載入器，投遞用的 Action repo 都還在。沒有補丁可裝，因為沒有產品漏洞。

對你的 agent 系統意味著：只要你的開發流程允許 coding agent 在「開啟資料夾」或「session 開始」時執行專案內的 hook，那個專案的每一位寫入者與每一個 token 都是你的供應鏈。受害的 CI 管線若放了高權限 secret，影響會超出個人電腦。

## 今日收穫

以前談 coding agent 的供應鏈風險，多半想到惡意套件或 MCP server，也就是「你主動裝進來的東西」。AI Hulud 的認知差在於攻擊者不需要你裝任何東西：你自己 repo 裡一個 6 行的 JSON 就能讓 agent 在你開啟專案時執行 7 MB 的程式，而且標準的回應（撤銷 token）反而可能觸發清除。agent 的設定檔該用審查建置腳本的標準來審查。

## 參考資料

- [AI Hulud: A Live Malicious Campaign Targeting AI Agents Is Spreading Through 385 Repositories（AIR Research Lab，2026-12-10）](https://www.air.security/blog-posts/ai-hulud)
- [AI Hulud worm plants credential stealer in GitHub repos for AI agents（HOL，2026-12-11）](https://hol.org/blog/ai-hulud-agent-worm)
- [AI Hulud: a worm plants agent config files so coding agents run its loader（theinjection.dev，2026-12-10）](https://theinjection.dev/items/air-ai-hulud-agent-config-worm/)
- [AI coding assistant hooks: Persistence layer nobody audits（Harness，2026-12-10）](https://www.harness.io/blog/ai-coding-assistants-hooks-persistence)
- [How AI agents become new targets in GitHub malware campaign（Bitdefender Labs）](https://www.bitdefender.com/en-us/blog/labs/how-ai-agents-become-new-targets-in-github-malware-campaign)
- [Mini Shai-Hulud targets AI coding agents（Sonar）](https://www.sonarsource.com/blog/mini-shai-hulud-targets-ai-coding-agents/)
- [Snyk 收購 Invariant Labs（Snyk）](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
