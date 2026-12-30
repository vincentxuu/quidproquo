---
title: "工具推薦｜Sakana Code — Sakana AI 開源的 Rust coding agent，連 middleware 都能換成 WebAssembly 外掛"
date: 2026-12-19
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: zh-TW
description: "Sakana Code 是 Sakana AI 12 月 15 日開源的 coding agent：Rust 核心加 sakana CLI，Apache-2.0，控制迴圈、工具、middleware 都能當外掛換掉。CLI 免費、模型用量另計；我只讀了官方文件，沒有實際安裝執行"
tldr: "Sakana Code 是 Sakana AI 開源的 coding agent，核心用 Rust 寫，附 sakana CLI，授權 Apache-2.0。安裝：curl -fsSL https://dl.code.sakana.ai/cli/install.sh | sh，再 sakana login。CLI 免費、模型按量計費，官方標示為實驗性軟體；本篇只讀官方文件，沒有實際執行，基準分數也都是廠商自述。"
series:
  name: "AI Tool of the Day"
  order: 107
---

> :globe: [English version](/posts/daily/2026-12-19-tool-sakana-code-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | Sakana Code（SakanaAI/SakanaCode） |
| 類型 | CLI（`sakana`）加 Rust 核心函式庫 `sakanacode-core`，另有 macOS 桌面 app |
| GitHub | [SakanaAI/SakanaCode](https://github.com/SakanaAI/SakanaCode) |
| Stars | 288（GitHub 搜尋結果，上線第四天） |
| 語言 | Rust（核心與 CLI；另有外掛 SDK） |
| 授權 | Apache-2.0（核心與 CLI；桌面 app 不在此範圍） |
| 安裝 | `curl -fsSL https://dl.code.sakana.ai/cli/install.sh \| sh` |

## 解決什麼問題

你想試一個新的 coding agent，常見的卡關不是模型，而是 harness：系統提示怎麼寫、工具怎麼呈現給模型、輸出怎麼處理，全藏在封閉的程式裡，想改一個行為只能等廠商。Sakana AI 的說法是，模型的表現有一大塊取決於這層，所以他們把自己每天在用的 harness 開源出來。

Sakana Code 的設計重點是「什麼都能換」。官方文章說，控制迴圈、工具集、middleware 和使用介面都可以當外掛換掉；送給模型的系統提示是 middleware 裡的範本，可以在設定畫面直接讀、直接改；甚至可以用 WebAssembly 寫自己的 middleware，跑在 harness 裡面。CLI 也有對應指令：`sakana module new` 建立模組（README 範例是 Go 寫的 middleware，掛在 `tool.before_execute` hook 上）、`sakana module check` 驗證、`sakana module build` 編譯。

適合的場景：想把「工具執行前先攔一下」這類規則寫成程式而不是寫進提示詞的人；想讀一份 Rust 寫的 agent 核心長什麼樣的人；以及已經在用別的 coding agent、想並排試一個的人（官方也建議並行安裝）。它預設搭配 Sakana 自家的 Fugu Max 模型，這點在下面的注意事項會再談。

## 快速上手

### 安裝

```bash
# 官方安裝腳本（macOS、Linux；需要 curl、tar、gzip、mktemp、sha256sum 或 shasum）
curl -fsSL https://dl.code.sakana.ai/cli/install.sh | sh

# 或從 crates.io 安裝
cargo install sakanacode

# 登入並啟動
sakana login          # 瀏覽器登入；SSH／無頭環境用 sakana login --manual 貼 API key
sakana                # 開互動式終端介面
```

安裝腳本會把 `sakana` 放到 `~/.local/bin` 並補 PATH。裝完先跑 `sakana doctor`，它會回報目前生效的設定、認證與沙箱狀態；沒設 key 時它會以非 0 結束，可以直接當腳本裡的前置檢查。

### 基本用法

```bash
# 無頭模式：跑一個 prompt 就結束
sakana exec "run cargo test and summarize any failures"

# 從 stdin 餵 prompt
echo "review the current git diff for bugs" | sakana -p

# 輸出 JSONL 事件串流，並把最後一則回覆存檔
sakana exec "generate release notes" --json -o RELEASE_NOTES.md

# 指定權限模式與網路
sakana exec "fix the tests" --permission-mode read-only --deny-network
```

權限有三種：`read-only`、`workspace-write`（預設，檔案變更限於專案內、shell 指令在沙箱裡跑）、`full-access`（解除沙箱，`--yolo` 是它的簡寫）。互動介面裡按 `Shift+Tab` 可以在 `workspace-write` 與 `read-only` 之間切換。

### 進階用法

```bash
# 自己寫一個 middleware 模組，掛在工具執行前
sakana module new @me/guard --kind middleware --language go --hooks tool.before_execute
sakana module check ./guard
sakana module build guard/manifest.toml
sakana module list    # 看模組有沒有載入成功
```

這段指令來自 CLI README 的範例，模組內容怎麼寫、hook 能拿到什麼資料，要看核心函式庫文件；我沒有實際建過模組，所以這裡只列流程。

## 與現有工具的比較

我沒有跑過它，下表只列官方文件寫明的事實，不拿它和我沒測過的工具比功能多寡。

| | Sakana Code | 一般封閉原始碼的 coding agent |
|---|---|---|
| 原始碼 | 核心與 CLI 開源（Apache-2.0） | 通常不公開 |
| 系統提示 | 在 middleware 範本裡，可讀可改 | 通常無法修改 |
| 擴充方式 | 控制迴圈、工具、middleware、介面皆為外掛；middleware 可用 WebAssembly 寫 | 依各家的 hook、plugin 機制 |
| 預設模型 | Sakana Fugu Max（另可選 Namazu，日文與商務任務） | 依各家 |
| 費用 | app 與 CLI 免費，模型用量按量計費 | 依各家 |

官方也貼出自己的評測：在 Sakana 自己跑的 harness 比較裡，Sakana Code 搭 Fugu Max v2、xhigh 推理強度，平均解題率 75.4%、每題 $0.57，是他們測過的 harness 中最高；模型固定為 GPT-6.2 Sol 時，解題率也高於 Codex。這些數字全部是廠商自己的 run，我沒有找到第三方重現，只能當作參考。

## 注意事項

- **我沒有實際執行它**：本篇的指令與旗標都是讀 README、CLI 文件與官方文章得到的，沒有安裝，也沒有跑過任何一個指令。安裝方式是 `curl | sh`，照做前先讀過腳本內容。
- **資料會送去 Sakana 的 API**：官方 FAQ 寫明，你的訊息、對話、agent 讀到的檔案內容與工具結果都會送到 Sakana AI 的模型 API，視任務也可能由其他模型供應商處理。API 條款預設允許把輸入輸出用於訓練與改進模型、並可能有人工審閱；要關掉得到 Sakana 帳號設定的 Data training 選項自己 opt out。拿公司程式碼來試之前先處理這項。
- **官方標示為實驗性軟體**：README 的 Product status 說核心與 CLI 是 experimental，功能可能不預告就改，也不保證支援回應時間或發布節奏。上線才四天，介面與外掛 API 都可能變。
- **無頭模式沒有信任提示**：`sakana exec` 會直接載入 repo 裡的指示檔。README 要求只在你信任的程式碼上跑；不信任的程式碼要放在沒有敏感憑證、網路受限的隔離 CI 上跑。另外 `--deny-network` 只限制沙箱內的 shell 指令，不會擋 Sakana Code 自己連模型 API。
- **Linux 版憑證是明文檔**：README 說 Linux 與預設的原始碼編譯版把 key 存在 `$SAKANA_HOME/credentials.json`（只有擁有者可讀的純文字檔），macOS 簽署版才用系統 Keychain。
- **沙箱需要核心支援**：Linux 要 kernel 6.2 以上的 Landlock 才能強制沙箱，`sakana doctor` 會告訴你這台機器能不能；有 bubblewrap 時會多一層保護。
- **自動更新預設開著**：終端介面啟動後與每六小時會在背景安裝新版，要關設 `SAKANA_DISABLE_AUTOUPDATE=1`。
- **試用額度有條件**：官方送 $10 試用額度，期限到 2027-01-31、限前 5,000 個帳號、發放資格由 Sakana 判定；沒拿到就自己在 Console 儲值。

## 今日收穫

我之前把 coding agent 的差異想成模型加提示詞，這個專案把「harness 是可以換零件的一層」講得很具體：系統提示是範本、middleware 是外掛、連 WebAssembly 都能掛進去。不過它同時也提醒我，開源的是 harness，不是整條資料路徑：只要預設模型在雲端，你的程式碼就還是會離開你的機器，開源不等於本地執行。

## 參考資料

- [GitHub：SakanaAI/SakanaCode（README：安裝、文件、授權、產品狀態）](https://github.com/SakanaAI/SakanaCode)
- [SakanaCode CLI README（指令、無頭模式旗標、認證、更新）](https://github.com/SakanaAI/SakanaCode/blob/main/cli/README.md)
- [Sakana AI：Sakana Code and Fugu Max v2 發表文章（2026-12-15，設計、擴充性、評測）](https://sakana.ai/sakana-code-release/)
- [Sakana Code 官方頁（安裝步驟、權限模式、資料與訓練政策、試用額度）](https://sakana.ai/code/)
