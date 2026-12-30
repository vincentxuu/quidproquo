---
title: "AI Agent GitHub Digest — 2026-12-16"
date: 2026-12-16
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, computer-use, mcp]
lang: zh-TW
description: "今天新出現的三個 repo 都在讓 agent 碰到真實的畫面與裝置：macOS 語音加螢幕 agent、全本機的語音操控，以及把閒置 Android 手機變成 MCP server"
tldr: "Freefall 與 localdive 兩個語音加螢幕操控的開源專案在同一天冒出來，DroidPod 則把閒置的 Android 手機變成遠端 MCP server。框架端 Claude Code v2.1.347 新增擋住 rm 家目錄的檢查，並讓 auto mode 擋下的動作可以當場放行。"
series:
  name: "AI Agent GitHub Digest"
  order: 123
---

> :globe: [English version](/posts/daily/2026-12-16-ai-agent-github-digest-en)

## 今日亮點

今天新出現的 repo 有個共同點：agent 不再只讀寫檔案和呼叫 API，而是直接看螢幕、點按鈕、讀手機通知。Freefall 和 localdive 都自稱是同一個閉源產品的開源替代品，同一天冒出來；DroidPod 則走另一條路，讓閒置手機自己變成 MCP server。

## Trending Repos

### walidboulanouar/freefall ★ 4,741（2026-12-15 建立）

[GitHub](https://github.com/walidboulanouar/freefall)　·　Python　·　MIT

- **是什麼**：macOS 上的語音加螢幕 agent，你講一句話，它看著畫面找到對的位置去點。README 說可搭配 OpenAI、Anthropic、Gemini、OpenRouter 或本機模型。
- **為什麼值得看**：設計重點是分工，大模型只負責規劃，快速判斷交給較小的決策模型，所以能在你還在說話時就開始動作。預設先跑 dry run：只規劃並標出會點哪裡，不真的點。要注意的是隱私邊界：執行期間整個螢幕和語音會送給你選的模型供應商，要完全不外傳得選本機模型。
- **Tech stack**：Python 後端加 macOS 原生 app；API key 存在登入 Keychain，也提供 Ollama 與離線的 Demo 模型
- **上手難度**：中——要授權螢幕錄製、輔助使用與輸入監控三項權限，DMG 尚未簽署 Apple Developer ID，首次開啟要手動放行。

---

### EschatiaLabs/localdive ★ 159（2026-12-15 建立）

[GitHub](https://github.com/EschatiaLabs/localdive)　·　Python　·　Apache-2.0

- **是什麼**：跨 Mac、Windows、Linux 的語音電腦操控，全部在本機跑：決策模型選動作、Moonshine 聽、本機語音模型回話。
- **為什麼值得看**：它分成兩種模式：Do 模式實際點擊、打字、拖曳；Show me 模式只指出控制項並說明下一步，絕不點擊。對不放心讓 agent 動手的人，Show me 是比較安全的起點。另外有 MCP 與 Hermes Agent 外掛，其他 agent 也能呼叫它的螢幕、輸入與語音工具。
- **Tech stack**：Python；Moonshine 語音辨識、VoxCPM 或其他本機語音；MCP server
- **上手難度**：中——Linux 的 X11 完整支援，Wayland 要改用 X11 session 或 XWayland；控制以管理員權限執行的 Windows app，localdive 也得以管理員身分執行。

---

### HyunSeob/droidpod ★ 350（2026-12-10 建立）

[GitHub](https://github.com/HyunSeob/droidpod)　·　Java　·　MIT

- **是什麼**：一個 APK，把閒置的 Android 手機變成遠端 MCP server，不需要電腦、不需要 root。
- **為什麼值得看**：傳統做法是用 ADB 從電腦控制手機，電腦得一直開著。DroidPod 把 MCP server 放在手機裡，agent 透過 HTTPS 加 OAuth 連進來，可以讀通知、用通知的行內回覆、切換 app 讀畫面。agent 平時讀精簡的文字樹，需要視覺資訊才要截圖。停權也直接：手機上按 Pause 或 Revoke All。
- **Tech stack**：Android 無障礙服務加內嵌 Go server，內含 Tailscale 處理連線與 TLS
- **上手難度**：中——只需授權無障礙與通知存取，但等於把手機的畫面和通知交給遠端 agent，先用沒有登入敏感帳號的備用機。

## Notable Releases

### Claude Code v2.1.347

[Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.347)

- **重要變更**：auto mode 擋下某個動作後，Claude 停下時會出現提示，可按 `ctrl+x y` 永遠允許或 `ctrl+x o` 允許一次；新增 `/eval-builder`（付費方案 beta），用你過去的 pull request 測試 `/code-review`，看 `REVIEW.md` 的修改有沒有幫助；在 macOS、Linux、WSL 上，連腳本裡的 `rm` 也會拒絕刪除家目錄、整顆磁碟或最上層系統資料夾。
- **Breaking Changes**：release notes 沒有列出。
- **對你的影響**：用 auto mode 的人遇到被擋的動作時，不必再自己重打指令；團隊有維護 `REVIEW.md` 的話，可以拿 `/eval-builder` 驗證改動是否有效。

## 今日收穫

之前以為「agent 操控電腦」會先出一個大家共用的標準，今天看到的是三個實作各選一條路：Freefall 押雲端大模型加原生 app，localdive 押全本機，DroidPod 直接走 MCP。重點因此變成誰能把權限收得住：dry run、Show me 模式、一鍵 Revoke All，都是先解決「怎麼停」，再談「能做多少」。

## 參考資料

- [GitHub Trending（今日榜單）](https://github.com/trending?since=daily)
- [GitHub：walidboulanouar/freefall（功能、隱私與安裝說明）](https://github.com/walidboulanouar/freefall)
- [GitHub：EschatiaLabs/localdive（Do 與 Show me 模式、平台支援）](https://github.com/EschatiaLabs/localdive)
- [GitHub：HyunSeob/droidpod（架構、授權與停權方式）](https://github.com/HyunSeob/droidpod)
- [GitHub Release：Claude Code v2.1.347](https://github.com/anthropics/claude-code/releases/tag/v2.1.347)
