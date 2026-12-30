---
title: "工具推薦｜Trail — 讓 agent 看得到、點得到 iOS 與 Android 裝置的 Mac app、CLI 與 MCP server"
date: 2026-12-11
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: zh-TW
description: "Trail 把 iOS 模擬器、Android 模擬器和實體手機的「讀畫面、點擊、輸入、截圖」包成 CLI 與 MCP server，讓 Claude Code 或 Codex 能自己跑 App 流程；Apache-2.0，上線第二天 21 顆星，目前是 0.x 版、介面可能改"
tldr: "Trail 是一個 Mac app，內含 trail CLI 與 MCP server，讓 coding agent 讀取並操作 iOS 模擬器、Android 模擬器與實體手機的畫面。安裝：brew install --cask ailtonvivaz/tap/trail，再用 trail integrations connect claude-code 接上。需要 Apple silicon 與 macOS 26.3 以上；專案是 0.x，指令與 MCP 工具名稱可能在版本間改變。"
series:
  name: "AI Tool of the Day"
  order: 105
---

> :globe: [English version](/posts/daily/2026-12-11-tool-trail-mobile-device-mcp-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | Trail（ailtonvivaz/trail） |
| 類型 | Mac app + CLI + MCP server |
| GitHub | [ailtonvivaz/trail](https://github.com/ailtonvivaz/trail) |
| Stars | 21（2026-12-09 建立，上線第二天） |
| 語言 | Swift（依 README 的建置流程判斷） |
| 授權 | Apache-2.0 |
| 安裝 | `brew install --cask ailtonvivaz/tap/trail` |

## 解決什麼問題

你請 coding agent 改了一個手機 App 的登入流程，然後呢？它改完程式碼，卻看不到畫面：App 有沒有真的跑起來、按鈕有沒有出現、點下去之後跳到哪一頁，全靠你自己打開模擬器確認，再把結果貼回對話。行動端的「改了就驗證」迴圈，在 agent 這一側是斷的。

Trail 補的就是這一段。它把 iOS 模擬器、Android 模擬器和實體 iPhone／Android 手機都納進同一個操作面：讀畫面（`trail snapshot` 一個元素一行）、依無障礙 ID 或可見文字點擊（`trail tap "Sign in"`）、輸入、截圖、看網路與日誌。這些能力同時以 CLI 和 MCP server（`trail mcp`，stdio）提供，所以 agent 可以直接呼叫，你也可以在 Mac app 裡看同一個畫面和 Elements 檢視器。

適合的場景：行動 App 開發時讓 agent 自己跑一遍流程確認改動、重現使用者回報的畫面問題、做無障礙檢查（README 說明支援 VoiceOver 與 TalkBack，實體 Apple 裝置的完整 VoiceOver 控制要 iOS 27 以上）。

## 快速上手

### 安裝

```bash
# 需要 Apple silicon、macOS 26.3 以上；iOS 要 Xcode，Android 要 Android SDK
brew install --cask ailtonvivaz/tap/trail

# 把 MCP server 註冊給 Claude Code，並安裝教 agent 怎麼用 Trail 的 skill
trail integrations connect claude-code
trail integrations install-skill claude-code

# 檢查缺什麼（Xcode、Android SDK）
trail doctor
```

換成 Codex 就把 `claude-code` 改成 `codex`；其他 MCP client 則註冊一個 command 為 `trail mcp` 的 stdio server。第一次開 Trail app 時 macOS 會跳出權限（例如 Local Network），只能你自己按。

### 基本用法

```bash
trail devices list                                           # 看得到哪些裝置
trail app launch com.example.app --device <device>           # 啟動 App
trail snapshot --app com.example.app --device <device>       # 讀畫面，一個元素一行
trail tap "Sign in" --app com.example.app --device <device>  # 依無障礙 ID 或文字點擊
trail screen image screen.png --device <device>              # 存下目前畫面
```

接上 MCP 之後，你可以直接對 agent 說「在 iPhone 17 Pro 模擬器開我的 App，走一遍登入流程，告訴我哪一步失敗」，它會自己呼叫上面這些能力。

### 進階用法（選填）

```bash
# 實體 iPhone／iPad 另外裝 Trail Remote（TestFlight，需要 iOS／iPadOS 26 以上）
# 實體 Apple 裝置本身需 iOS 17 以上；README 說用線配對後改走 Wi-Fi，已在 iOS 27 驗證
trail doctor
```

## 與現有工具的比較

| | Trail | 自己組 `xcrun simctl` + `adb` 腳本 | Appium 之類的 UI 自動化框架 |
|---|---|---|---|
| iOS 與 Android 同一個介面 | ✓ | ✗（兩套指令） | ✓ |
| agent 原生（MCP + skill） | ✓ | ✗（要自己包） | ✗（要自己包） |
| 讀畫面成文字清單給 LLM | ✓（`snapshot`） | ✗ | 部分（要自己轉） |
| 附人看的 GUI（元素檢視器） | ✓ | ✗ | 視工具而定 |
| 成熟度 | 0.x、變動快 | 穩定 | 穩定 |

差異不在能力多寡，而在「給誰用」：腳本與 Appium 是寫給人維護的測試；Trail 的賣點是輸出格式與整合方式一開始就為 agent 設計。代價是它還很新。

## 注意事項

- **門檻高**：需要 Apple silicon 加 macOS 26.3 以上，Homebrew 只檢查主版號，26.0–26.2 會裝得上去但 app 跑不起來；iOS 工作要 Xcode，Android 要 SDK，`.aab` 不支援。
- **0.x，會破壞相容**：README 明講指令名稱、MCP 工具、協定與檔案格式都可能在版本間改變，並要求自動化的人釘版本。不要把它直接寫進 CI 而不鎖版。
- **權限很大**：它能看到並操作裝置畫面、網路與日誌。把 agent 接上實體手機之前，先確認手機上沒有正式帳號與敏感資料；README 說 app 內沒有分析追蹤，只透過 Sparkle 從 GitHub 檢查更新。
- **星數少**：21 顆星、才兩天，成熟度與維護延續性都還沒被驗證。

## 今日收穫

我原本以為 agent 做行動端開發的瓶頸是它寫不出對的程式碼，其實更前面的瓶頸是它「看不到結果」：沒有可讀的畫面表示，再強的模型也只能盲改。Trail 把畫面轉成一行一個元素的文字，等於替 agent 補上一雙眼睛——驗證迴圈能不能自己轉，取決於工具有沒有把世界變成模型讀得懂的形狀。

## 參考資料

- [GitHub：ailtonvivaz/trail（README：安裝、需求、用法、專案狀態）](https://github.com/ailtonvivaz/trail)
- [Trail 官方安裝指引（給 coding agent 的 install.md）](https://gettrail.dev/install.md)
- [Trail 官網](https://gettrail.dev/)
