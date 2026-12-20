---
title: "工具推薦｜box-adb — 用 Rust 重寫的 ADB 客戶端，附 30 個讓 agent 操作 Android 手機的 MCP 工具"
date: 2026-12-21
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: zh-TW
description: "box-adb 是純 Rust 的 ADB 客戶端與裝置自動化工具組，保持常駐連線並提供結構化 UI 樹，內建 30 個 MCP 工具讓 agent 看畫面、點節點、輸入 UTF-8 文字；Apache-2.0，上線第二天 78 顆星，我只讀過 README、沒有實際執行"
tldr: "box-adb 是用 Rust 寫的 ADB 客戶端，連到你本機已在跑的 ADB server，提供函式庫、CLI、MCP server 與螢幕鏡像四種形態。MCP server 有 30 個工具，可讀取結構化 UI 樹並依節點點擊。需自行用 Rust 編譯或下載 release。專案才一天，效能數字是作者自測；本篇只讀了 README，沒有實際執行。"
series:
  name: "AI Tool of the Day"
  order: 109
---

> :globe: [English version](/posts/daily/2026-12-21-tool-box-adb-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | box-adb（bizbox-asia/box-adb） |
| 類型 | ADB 客戶端函式庫 + CLI + MCP server + 螢幕鏡像 |
| GitHub | [bizbox-asia/box-adb](https://github.com/bizbox-asia/box-adb) |
| Stars | 78（2026-12-20 建立，上線第二天） |
| 語言 | Rust（edition 2024；裝置端 agent 為 JNI cdylib） |
| 授權 | Apache-2.0（GitHub API 回報；README 另註明 ADB 與 libusb 沿用主機上另行取得的 Platform Tools 授權） |
| 安裝 | `git clone git@github.com:bizbox-asia/box-adb.git && cd box-adb && ./scripts/build-box-adb-release.sh` |

## 解決什麼問題

你想讓 agent 操作一支真的 Android 手機：打開 App、看畫面、點按鈕、打字。用原生 `adb` 做，每個指令都要重新啟動一個行程，抓一次 UI 階層要等好幾秒，得到的又是一大包原始 XML，agent 只能靠座標猜著點。越南文這類帶變音符號的文字，或 emoji，用鍵盤事件輸入還常常被輸入法弄壞。

box-adb 的做法是改成保持一條常駐的連線，透過你本機已經在跑的 ADB server（`127.0.0.1:5037`）和手機溝通，不取代 daemon。UI 會被解析成結構化的節點樹，agent 可以先找到某個節點，再對那個節點點擊、滑動或長按，不必猜座標；文字則直接以 UTF-8 送進去。同一套核心同時給函式庫、CLI 和 MCP server 用，三種介面行為一致。

適合場景：行動 App 的自動化測試、讓 coding agent 實機驗證自己改的 Android 程式、以及用多支手機做 agent 實驗（可用別名如 `pixel5` 取代冗長的序號）。

## 快速上手

### 安裝

README 的需求是：較新的 Rust toolchain（workspace 用 edition 2024）、一個在跑的 ADB server，以及開了 USB 偵錯的 Android 手機。

```bash
git clone git@github.com:bizbox-asia/box-adb.git
cd box-adb
./scripts/build-box-adb-release.sh
```

README 也提到 release 壓縮檔，每個平台一個 `box-adb` 執行檔，內含 Android ARM64 agent；ADB server 仍由 Platform Tools 提供。

### 基本用法

```bash
# 裝置與別名
./target/release/box-adb device devices
./target/release/box-adb device alias set pixel5 08101FDD4000BP

# 啟動 App、輸入含 emoji 的 UTF-8 文字
./target/release/box-adb device launch com.instagram.barcelona pixel5
./target/release/box-adb device type "Xin chào 👋" pixel5

# 抓結構化 UI、找文字節點
./target/release/box-adb device dump-ui pixel5
./target/release/box-adb device find-text "Threads" pixel5
```

### 進階用法：當 MCP server 給 agent 用

release 版執行檔可以用 `box-adb mcp` 啟動 MCP server。README 列出 30 個工具，分成七組：

- 裝置（5）：`box_device_list`、`box_device_status`、`box_device_pair`、`box_device_connect`、`box_device_disconnect`
- UI（7）：`box_ui_snapshot`、`box_ui_find`、`box_ui_tap`、`box_key`、`box_text`、`box_swipe`、`box_long_press`
- 畫面（2）：`box_screenshot`、`box_screen`
- App（5）：列出、啟動、強制停止、安裝、解除安裝
- 檔案（3）：`box_fs_list`、`box_fs_pull`、`box_fs_push`
- Shell 與系統（5）：`box_shell`、`box_shell_ro`、`box_intent`、`box_clipboard`、`box_logcat`
- 連接埠（3）：reverse 的列出、新增、移除

README 沒有寫通用的 MCP 用戶端設定範例，只提供 OpenCode 的安裝腳本（`install-opencode-mcp.sh`）。用 Claude Code 等其他用戶端時，要自己把 `box-adb mcp` 當作 stdio 指令註冊，這部分我沒有實測。

## 與現有工具的比較

下表整理自 README 的功能比較（作者自己列的，非第三方評測）：

| | box-adb | adb | scrcpy |
|---|---|---|---|
| 結構化 UI 樹 | 有 | 有限（原始 XML） | 無 |
| 依 UI 節點尋找並點擊 | 有 | 無 | 無 |
| Unicode／越南文輸入 | 有（直接 UTF-8） | 有限 | 有（經剪貼簿） |
| 螢幕鏡像加滑鼠鍵盤 | 有（`box-mirror`） | 無 | 有 |
| 裝置別名 | 有 | 無 | 無 |
| Agent API（MCP） | 有 | 無 | 無 |

效能數字同樣是作者在 Pixel 5 上以 USB 自測（2026-12-20）：UI 樹快照 3,035.4 ms 對 9.14 ms、截圖 1,004.8 ms 對 19.07 ms。README 自己也承認這個比較「不公平」，原因是 `adb` 每個指令都付一次行程啟動成本，而 box-adb 用的是常駐連線。

## 注意事項

- **數字前後不一致**：GitHub 的 repo 描述寫「最高快 823 倍」，README 內文與標題寫「最高 483 倍」，而且 483 倍是拿常駐連線對上冷啟動 scrcpy 的重連。引用前先以 README 的表格為準，並理解那是作者自測。
- **專案只有一天**：2026-12-20 才建立，目前沒看到 release 的穩定性紀錄。授權欄位是 Apache-2.0，但 README 的授權段只寫版權屬於 Bizbox Asia 並說明第三方元件，用在商業專案前建議自己看一下 repo 裡的 LICENSE 與 NOTICE。
- **權限很大**：MCP 工具包含 `box_shell`、`box_app_uninstall`、`box_fs_push` 與 `box_fs_pull`，等於讓 agent 在手機上有 shell 與檔案存取。先用測試機、優先使用唯讀的 `box_shell_ro`，不要把裝有個人資料的手機接上去。
- **目前驗證範圍窄**：README 說明它是為 Mac 驅動真實手機而做，列出的測試機是 Pixel 5 與 Galaxy Z Fold 3；其他機型與作業系統版本的行為沒有資料。

## 今日收穫

我原本以為讓 agent 操作手機的瓶頸在模型看不懂畫面，這個專案把瓶頸指向了更底層的地方：每個 `adb` 指令都付一次行程啟動成本，UI 又是一大包原始 XML。把連線留著、把 UI 變成可以直接指到某個節點的結構，agent 的迴圈才跑得動。這代表工具介面的延遲與資料形狀，和模型能力一樣會決定 agent 能不能實際用。

## 參考資料

- [GitHub：bizbox-asia/box-adb（README：功能、效能比較、快速上手、MCP 工具清單、授權段落）](https://github.com/bizbox-asia/box-adb)
- [GitHub API：bizbox-asia/box-adb 的 repo 資料（建立時間、星數、Apache-2.0 授權、描述）](https://api.github.com/repos/bizbox-asia/box-adb)
