---
title: "資安警報｜RPG Stealer：偽裝成 Chrome 更新的 macOS 竊密程式，連 Claude Code、Codex 的憑證都要"
date: 2026-12-31
category: daily
type: digest
tags: [ai-agent, security, daily, data-exfiltration]
lang: zh-TW
description: "Jamf Threat Labs 揭露的 RPG Stealer 用 ClickFix 騙使用者在 Terminal 貼 curl 指令，裝上有 Apple 開發者簽章的竊密與遠端控制程式，目標清單包含 Claude Code、Codex、Gemini、Cursor、GitHub Copilot 的憑證"
tldr: "Jamf 與 The Hacker News 報導，RPG Stealer 假冒 Chrome 更新，靠 curl 繞過 Gatekeeper，竊取瀏覽器、鑰匙圈、錢包與 AI 程式工具的憑證，並能遠端操控受害者已登入的瀏覽器。簽章憑證已被 Apple 撤銷。防禦：不貼來路不明的 Terminal 指令、檢查特定 LaunchAgent、把 AI 工具的金鑰從本機明文檔移走並輪換。"
series:
  name: "AI Security Alert"
  order: 186
---

> :globe: [English version](/posts/daily/2026-12-31-security-rpg-stealer-macos-ai-credentials-en)

## 事件概述

Jamf Threat Labs 在 12 月 29 日公開 RPG Stealer，這是一支 macOS 的竊密與遠端控制程式，偽裝成 Google Chrome 的更新程式。受害者被引導在 Terminal 貼上一行 `curl` 指令（ClickFix 手法），指令下載並在背景執行一個有 Apple 開發者簽章的載入器。竊取目標除了瀏覽器密碼與 cookie、鑰匙圈、加密貨幣錢包，還明列 Claude Code、Codex、Gemini、Cursor 與 GitHub Copilot 這些 AI 程式工具的憑證，以及 `.env`、SSH 與雲端設定檔。

對 AI agent 使用者的意義很直接：這些工具的 API 金鑰與登入 token 通常就放在開發者的家目錄裡，而一旦被偷，攻擊者拿到的是可以花你的額度、讀你的程式碼庫的身分。Jamf 與 The Hacker News 都沒有公布受害人數，簽章憑證已被 Apple 撤銷。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 資訊竊取與遠端控制（infostealer + RAT），ClickFix 社交工程 |
| 影響範圍 | macOS 使用者；開發者機器上的 AI 程式工具憑證、`.env`、SSH 與雲端設定 |
| 嚴重程度 | High |
| CVE | 無（惡意程式，不是軟體漏洞） |
| 來源 | [Jamf Threat Labs](https://www.jamf.com/blog/rpg-stealer-signed-macos-stealer/)、[The Hacker News](https://thehackernews.com/2026/12/new-macos-rpg-stealer-poses-as-chrome.html) |

## 攻擊面分析

攻擊路徑分成三步。第一步是 ClickFix：使用者自己把 `curl` 指令貼進 Terminal，指令忽略 TLS 憑證錯誤並在背景執行載入器。因為 `curl` 下載的檔案不會被加上隔離屬性（quarantine），Gatekeeper 根本不會檢查它，所以簽章和公證在這條路徑上形同虛設。載入器以「DRASA STUDIO LTD」簽名、識別碼為 `Chrome.Updater`，簽章憑證 12 月 7 日才生效，Jamf 通報後 Apple 已撤銷。

第二步是常駐。程式安裝名為 `com.apple.systemservices.launcher` 的 LaunchAgent，由一個看似 Apple 服務的 watchdog 負責在主程式被結束時重新拉起，所以只殺掉 agent 並不會讓感染結束。第三步是竊取與遠端操作：除了上述資料，C2 面板能開 shell、傳檔（單次下載最多 256 MB）、當 SOCKS5 代理，並用隱藏瀏覽器工作階段（HVNC）複製受害者的瀏覽器設定檔、注入偷到的 cookie，直接以受害者已登入的身分操作，畫面上不會出現任何東西。程式還會彈出假的「Chrome 需要安全性更新」視窗要求完整磁碟存取權，以及假的登入密碼與 Ledger、Trezor 助記詞輸入框。

Jamf 列出 AI 工具是目標，但沒有說明具體讀哪些檔案、怎麼讀，所以下面的防禦建議是依「憑證存放在本機」這個一般性前提推論。歸因不明：C2 面板介面是俄文，Jamf 沒有據此下結論。對應 OWASP LLM Top 10 的 **LLM02 Sensitive Information Disclosure**（敏感資料外洩），但攻擊本身發生在 agent 之外的作業系統層，LLM 護欄完全幫不上忙。

## 防禦做法

**立即動作**
- 在 Terminal 貼任何指令前先讀懂它；任何「Chrome／系統需要更新，請貼這行指令」的畫面一律當成攻擊。真正的 Chrome 更新不需要你開 Terminal
- 檢查是否中招：看 `~/Library/LaunchAgents/` 與系統的 LaunchAgents 有沒有 `com.apple.systemservices.launcher`；檢查 `~/Library/Application Support/Chrome.Updater/`、`~/Library/Logs/Chrome.Updater.log`；網路端找連往 `196.251.107[.]17:8443` 的連線
- 若有跡象：視為所有憑證已外洩。從乾淨的裝置輪換 AI 工具的 API 金鑰與登入、GitHub／雲端 token、SSH 金鑰，登出所有瀏覽器工作階段，錢包資產先轉移；不要只刪檔案了事
- 沒有跡象也值得做：把 AI 工具的 API 金鑰從家目錄的明文 `.env` 移到鑰匙圈或機密管理工具，並在供應商後台確認近期的異常用量

**長期架構**
- 開發者機器的端點防護要涵蓋「使用者自己執行」的情境：偵測 `curl -k` 後直接執行、不明 LaunchAgent 新增、`TCC.db` 異動、使用者在非系統視窗被要求輸入密碼（這幾項是依 Jamf 描述的行為所做的偵測推論，不是它的官方建議）。Jamf 建議其客戶把威脅防護、進階威脅控制與網頁防護設為 Block and Report
- AI 工具的金鑰用短效、低權限、有用量上限的設定，被偷時損失才有上限
- 工具面：Zenity、Noma Security（watchlist B7）這類 agent 治理工具能盤點 agent 手上有哪些憑證與權限，縮小被偷的價值；但這次的入口是作業系統，根本防線仍是端點防護與使用者不執行來路不明的指令

## 影響範圍

兩份來源都沒有公布受害人數或感染規模。目前可確認的只有：簽章憑證 12 月 7 日生效、Jamf 12 月 29 日公開分析。這兩個日期只框出最早可能的簽署時間，不等於實際活動期間。雜湊值每台主機都不同（每份複本重新簽章），所以 Jamf 建議用簽署識別碼、LaunchAgent 標籤與檔案路徑來獵捕，不要只比對雜湊。

對你的系統：如果你的 macOS 開發機上存有 Claude Code、Codex、Cursor 等工具的登入或金鑰，而你也會點開「更新」類的彈窗，這就是現實的威脅。Jamf 說明 keylogger 在 macOS 27 以上被停用、完整磁碟存取的假視窗也只針對 macOS 27 以上，所以版本不同，受影響的程度可能不同，但竊取其餘資料的部分沒有說明受版本限制。

## 今日收穫

談 AI agent 資安時，我們常盯著 prompt injection 和 MCP，但這次的竊取目標是 agent 工具「放在本機的憑證」，入口是最老的社交工程。agent 的權限最後都落在一個普通的家目錄上，所以保護 agent 的第一步常常不是在 agent 裡面做的。

## 參考資料

- [Jamf Threat Labs：RPG Stealer: signed macOS stealer and RAT posing as a Chrome updater](https://www.jamf.com/blog/rpg-stealer-signed-macos-stealer/)
- [The Hacker News：RPG Stealer Poses as Chrome Update to Steal Passwords and Hijack Browser Sessions](https://thehackernews.com/2026/12/new-macos-rpg-stealer-poses-as-chrome.html)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
