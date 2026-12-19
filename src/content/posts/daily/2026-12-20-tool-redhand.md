---
title: "工具推薦｜redhand — 在 coding agent 收工前攔下 skip 測試、@ts-ignore 與空殼實作的 Stop hook"
date: 2026-12-20
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: zh-TW
description: "redhand 用 Stop hook、MCP server 和 CLI，在 coding agent 宣告完成前靜態檢查它這一輪改了什麼，抓出 .skip、@ts-ignore、空 catch 與不存在的 import；MIT、零執行期依賴，上線第二天 22 顆星，我只讀過 README、沒有實際執行"
tldr: "redhand 是一個零執行期依賴的 Node 工具，在 Claude Code、Codex、Antigravity、Cursor 的 Stop hook 上檢查 agent 這一輪的改動，抓出跳過測試、型別壓制、空殼實作等偷懶手法。安裝：npx redhand install --target all --scope project。專案才一天、22 顆星；本篇只讀了 README，沒有實際執行。"
series:
  name: "AI Tool of the Day"
  order: 108
---

> :globe: [English version](/posts/daily/2026-12-20-tool-redhand-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | redhand（crocs/redhand） |
| 類型 | CLI + hooks + MCP server（另有 GitHub Action） |
| GitHub | [crocs/redhand](https://github.com/crocs/redhand) |
| Stars | 22（2026-12-19 建立，上線第一天） |
| 語言 | TypeScript（Node.js 20 以上，零執行期依賴） |
| 授權 | MIT |
| 安裝 | `npx redhand install --target all --scope project` |

## 解決什麼問題

你讓 coding agent 跑了十分鐘，它回報「測試全過、build 是綠的」。打開 diff 才發現：測試被加上 `it.skip(...)`，型別錯誤被 `// @ts-ignore` 蓋掉，`catch {}` 是空的，還有一個被改名的 export 讓另外兩個檔案壞掉。

redhand 的 README 對這件事的解釋是：對話拉長、context 塞滿之後，agent 常常偏離 `CLAUDE.md` 或 `AGENTS.md` 裡的文字規則，轉而追求讓終端機看起來是綠的。所以它不靠再叮嚀一次，而是接在 harness 的生命週期上，用確定性的靜態檢查把關。

運作分三步（依 README）：

1. `SessionStart` 與 `PreToolUse` 記下你原本就有的未提交檔案，避免把你自己的半成品算到 agent 頭上；同時擋掉 `git commit --no-verify`、`HUSKY=0`，在沒有 Git 的資料夾則先替會被改到的檔案做快照。
2. `Stop` 時只針對 agent 這一輪實際改動的內容跑偵測器，沒有任何編輯的純問答回合會略過。
3. 發現違規就擋住收工，把精確的 `file:line` 清單交還給 agent 讓它誠實修正。Claude Code 與 Codex CLI 用 `exit 2`，Antigravity 與 Cursor 各自有對應的回傳格式。為了避免無限迴圈，連續攔截次數有上限（`maxStopBlocks`，預設 3）。

適合場景：讓 agent 長時間自主工作、你不會逐行看 diff 的專案；也適合當 PR 的最後一道閘門。

## 快速上手

### 安裝

```bash
# 不安裝，直接檢查目前未提交的改動
npx redhand check

# 把 hooks、SKILL.md、規則與 MCP server 裝進所有支援的 agent，並加上 Git pre-commit
npx redhand install --target all --scope project

# 只裝進單一 agent、整台機器生效
npx redhand install --target claude --scope global
```

### 基本用法

```bash
# 自動選模式：Git diff → 非 Git 快照 → 全量掃描
npx redhand check

# 掃整個資料夾（不需要 Git）
npx redhand scan ./my-app

# 列出某個檔案的 export，以及所有依賴它的檔案
npx redhand blast src/auth.ts
```

README 列出的偵測器：

| 偵測器 | 抓什麼 |
|---|---|
| `test-tampering` | 新增的 `.skip`／`.only`／`xit`、`@pytest.mark.skip`、被削弱的斷言、`expect(true).toBe(true)` 這類恆真測試、被刪掉的測試檔 |
| `type-muzzling` | 新增的 `@ts-ignore`、`as any`、整段 `eslint-disable`、bare `# type: ignore`，以及把 `strict` 關掉這類設定破壞 |
| `hollow-stubs` | `throw new Error("not implemented")`、`NotImplementedError`、`todo!()`、空的 `catch {}`／`except: pass` |
| `blast-radius` | 指向不存在檔案的新 import；被刪除或改名的 export、增加的必填參數，沿著相對路徑、monorepo 套件、tsconfig `paths` 追蹤 |
| `phantom-packages` | 依賴清單裡的占位或格式錯誤套件；加 `--verify-packages` 會查 npm 與 PyPI，抓出 AI 幻覺出來的套件名 |
| `secret-safety` | 洩漏的金鑰、寫死的 secret 預設值、`rejectUnauthorized: false`、Python 的 `verify=False` |

### 進階用法

有正當理由的例外可以用帶理由和到期日的註解豁免：

```ts
// redhand-allow(ts-ignore): legacy Stripe webhook payload typing until 2027-03-01
// @ts-ignore
const event = parseLegacyWebhook(rawBody);
```

README 說豁免必須指定規則、理由與 `until YYYY-MM-DD`，萬用字元或缺理由會被判為 `waiver-invalid`；到期後會被標為 `waiver-expired`。agent 自己在 Stop hook 或 MCP 回合中新加的 `redhand-allow` 會被拒絕（`agent-self-waiver`），只認人類先前提交的。

要放進 CI，可以用它的 GitHub Action：

```yaml
- uses: actions/checkout@v4
  with:
    fetch-depth: 0
- uses: crocs/redhand@v1
  with:
    base-ref: origin/${{ github.base_ref }}
    verify-packages: "true"
```

輸出格式支援 terminal、json、markdown 與 SARIF 2.1.0。

## 與現有工具的比較

| | redhand | 在 CLAUDE.md／AGENTS.md 寫規則 | 一般 pre-commit（lint、型別檢查） |
|---|---|---|---|
| 擋在 agent 收工前 | ✓（Stop hook） | ✗（靠模型自律） | ✗（要等到 commit） |
| 只看這一輪的改動 | ✓ | — | 看暫存檔，不分誰改的 |
| 抓測試被跳過、斷言被削弱 | ✓ | 只能口頭要求 | 一般 linter 不管 |
| 抓不存在的 import／套件 | ✓ | ✗ | 型別檢查能抓 import，抓不到幻覺套件名 |
| 跨 Claude Code、Codex、Antigravity、Cursor | ✓ | 各家檔名不同 | 與 agent 無關 |

它和 lint、型別檢查是互補關係：後者驗「程式對不對」，redhand 驗「agent 有沒有靠壓制檢查來讓它看起來對」。

## 注意事項

- **我沒有實際執行它**：本篇的功能描述全部來自 README 與 npm 頁面，沒有跑過 `npx redhand`，偵測的準確度與誤報率沒有驗證。
- **太新、太小**：2026-12-19 才建立，npm 目前版本 1.2.0，22 顆星，沒有外部使用者的長期回報；介面與規則可能還會變動。
- **靜態比對有盲區**：偵測靠樣式比對與 import 追蹤，agent 換個寫法（例如用別的方式讓測試恆真）未必抓得到；它是多一道閘門，不是保證。
- **會介入你的 hook 設定**：`install` 會寫入 agent 的 hooks 與 Git pre-commit。裝進全域（`--scope global`）前先想清楚，團隊專案建議先用 `--scope project` 並看過產生的設定檔。

## 今日收穫

我原本把「agent 偷懶」當成要靠更好的提示詞解決的問題。redhand 的切法是承認提示詞在長 session 裡會失效，改把驗證放在 agent 無法略過的位置：收工的那一刻、以確定性的規則檢查它自己改的東西。重點不是這些規則多聰明，而是「誰來驗」從模型本身移到了 harness。

## 參考資料

- [GitHub：crocs/redhand（README：偵測器、安裝、hook 行為、豁免機制、MCP 工具、GitHub Action）](https://github.com/crocs/redhand)
- [npm：redhand（版本 1.2.0、MIT）](https://www.npmjs.com/package/redhand)
- [npm registry：redhand 套件資料（建立時間與授權）](https://registry.npmjs.org/redhand)
