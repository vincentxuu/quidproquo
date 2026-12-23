---
title: "一句 'Write a script' 的差距：Skill Instructions 如何決定 LLM 成功或失敗"
date: 2026-09-19
category: ai
type: debug
tags: [agent-skills, llm, claude, debugging, context-engineering, stream-stall]
lang: zh-TW
tldr: "同樣是請 AI 產生 Word 文件，把程式寫成檔案再執行，和把整段程式直接寫在回覆裡，穩定度差很多。claude.ai 使用的官方 docx SKILL.md 有一句「Write a docx (npm) script」，把模型帶往前一條路。Skill instructions 除了列出工具，也要寫明走哪條路徑。"
description: "以 claude.ai 的 docx skill 為例，說明 skill instructions 少寫一句執行方式，為什麼可能讓長輸出卡在串流逾時，以及怎麼寫、怎麼檢查。"
draft: false
---

> :globe: [English version](/posts/ai/2026-09-19-docx-skill-instructions-stream-stall-en)

## TL;DR

請 AI 產生 Word 文件時，模型有兩條路：把程式寫成檔案再執行，或把整段程式直接寫在回覆文字裡。後者容易變成一次很長的輸出，遇到有串流逾時的系統就可能中斷。claude.ai 用的官方 SKILL.md 明確寫了 "Write a `docx` (npm) script"，模型就照著寫檔、執行、檢查。

## 問題：同一個任務有兩條路

假設一個 agent 有執行 shell 的工具，也載入了產生 docx 的 skill，但 skill 只寫了「建立新文件用 `docx-js`」，沒有說要怎麼執行。模型可能這樣做：

| 路徑 | 做法 | 風險 |
|---|---|---|
| A | 寫成 `.js` 檔，用 `node` 執行，再檢查結果 | 步驟較多，但每一步都是獨立的工具呼叫 |
| B | 把完整 JavaScript 直接寫在回覆文字裡 | 輸出很長，而且寫完也沒有產生檔案 |

兩條路都符合「用 `docx-js`」這句指示，所以同一個 prompt 這次成功、下次失敗並不奇怪。

## 為什麼會卡在串流逾時

不少系統會監看串流：太久沒有收到新內容，就判定連線卡住並中斷。遇到這種錯誤，直覺是怪模型太慢或逾時太短，但先看失敗前那一步在做什麼，通常更有用：

1. **比對工具呼叫順序**：成功的執行有沒有「寫檔 → 執行 → 驗證」？失敗的是不是停在一段很長的文字輸出？
2. **看累積的 context**：agent 每一步都會重送歷史，使用者只打一句話，實際送出的內容也可能很大。
3. **比對 skill 的版本**：失敗前指令有沒有被改短，或漏掉執行方式？

只調高逾時，模型仍然可能走 B，問題只是晚一點出現。

## 對照：claude.ai 怎麼做的？

用 Playwright 操作 claude.ai，請它產生一份 Word 文件。從 network requests 抓到關鍵 API：

```
GET /api/organizations/.../conversations/.../wiggle/download-file
    ?path=/mnt/skills/public/docx/SKILL.md
```

claude.ai 從 sandbox 的 `/mnt/skills/public/docx/SKILL.md` 讀取 skill 內容。Diff 確認它跟 [Anthropic 官方 GitHub](https://github.com/anthropics/skills/tree/main/skills/docx) 幾乎一致（91 行）。

依 Anthropic 官方 SKILL.md，建立新文件的指引是：

> **Create** a new document: Write a `docx` (npm) script — see gotchas below

從 conversation API 還原 claude.ai 的執行步驟：

| # | Tool | 動作 |
|---|---|---|
| 1 | `view` | 讀 SKILL.md |
| 2 | `bash_tool` | 檢查 `require('docx')` + 查中文字型 |
| 3 | `create_file` | 寫 `make_rag_doc.js`（12,340 chars） |
| 4 | `bash_tool` | `node make_rag_doc.js` → 產出 .docx |
| 5 | `bash_tool` | `soffice` 轉 PDF → `pdftoppm` 轉圖 |
| 6-8 | `view` | 看 page-1/2/3.jpg 驗證渲染 |
| 9 | `bash_tool` | 發現列表編號 bug → 改 JS → 重跑 |
| 10 | `present_files` | 交付 |

模型看到 "Write a `docx` (npm) script" → 自然寫 `make_rag_doc.js` 再用 `node` 執行。每步都是獨立的 tool call，不會把整段程式塞進一次回覆。

## 解法：把路徑寫進指令

在 skill 裡明確寫出執行方式。以下是通用寫法：

```markdown
## Execution rules
- Read SKILL.md completely before writing any code.
- To create a document, write the script to a `.js` file and run it
  with `node <file>`. Do not put the full script in your reply.
- After generating the file, convert it to images and check each page.
```

三條各管一件事：先讀完規則、走寫檔執行這條路、交付前檢查成品。

## 怎麼確認有效

- 同一個 prompt 重複跑多次，不只跑一次。
- 除了最後有沒有檔案，也記錄走了哪條路。路徑仍然不穩定，代表指令還不夠清楚。
- 用同一批題目比較修改前後，並固定模型與工具設定。

## 學到的事

Skill instructions 不只是「告訴模型有什麼工具」，它也是**路徑設計**。有多條可行路徑時，要明確寫出你要的那一條。

"Write a script" 不是建議，是護欄。

## 參考資料

- [Anthropic Skills — docx SKILL.md](https://github.com/anthropics/skills/tree/main/skills/docx) — claude.ai 使用的官方 docx skill
