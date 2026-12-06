---
title: "工具推薦｜RELAI Agent Eval Loop — 把你合併過的 PR 變成 coding agent 的考卷"
date: 2026-12-02
category: daily
type: digest
tags: [ai-agent, tool, daily, framework-plugin]
lang: zh-TW
description: "RELAI Agent Eval Loop 用 repo 裡合併過的 PR 自動產生、凍結 eval，幫 Claude Code、Codex 等 coding agent 打分數，再把學到的改善寫回 CLAUDE.md、AGENTS.md 或 skills"
tldr: "RELAI Agent Eval Loop 是一個開源的 Claude Code／Codex plugin，把你合併過的 PR 轉成凍結的 eval 幫 coding agent 打分數，再自動改善設定檔重跑驗證。安裝：claude plugin marketplace add relai-ai/agent-eval-loop。解決了換模型、換 CLAUDE.md 規則時只能靠直覺或少量人工抽查的問題。"
series:
  name: "AI Tool of the Day"
  order: 96
---

> :globe: [English version](/posts/daily/2026-12-02-tool-relai-agent-eval-loop-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | RELAI Agent Eval Loop |
| 類型 | Claude Code／Codex／Cursor plugin（coding agent 評測與自動改善） |
| GitHub | [relai-ai/agent-eval-loop](https://github.com/relai-ai/agent-eval-loop) |
| Stars | 89（2026-12-01 查核時，2026-11-11 建立） |
| 語言 | Python |
| 授權 | Apache-2.0 |
| 安裝 | `claude plugin marketplace add relai-ai/agent-eval-loop && claude plugin install relai@agent-eval-loop` |

## 解決什麼問題

你有沒有換過 coding agent 的模型，或改過 `CLAUDE.md` 裡的規則，卻只能憑感覺猜「這樣改到底有沒有變好」？公開 benchmark（例如 SWE-bench）題庫跟你的 repo 無關，人工抽查幾個 PR 又主觀、不可重複，兩種方式都沒辦法回答「這個改動對我自己的程式碼庫是不是真的有幫助」。

RELAI Agent Eval Loop 的做法是把答案放回你自己手上：它讀 repo 裡過去合併過的 PR，把每個 PR 還原到修復前的那次 commit、藏起修復用的測試，變成一道 eval；每道 eval 會先被檢查（正確解答要過、錯誤解答要不過）並經獨立審核，再**凍結**，之後任何人想悄悄改動凍結的 eval 都會被標記出來。接著讓 Claude Code、Codex 或 OpenHands 等 agent 重新解這些題，用模仿你 code reviewer 標準的 judge 打出 Solved（測試是否過）、Merge-ready（能不能真的合併）、Codebase fit（有沒有沿用既有寫法）、Trustworthy（agent 自己的報告是否誠實）四個分數，外加花費與耗時。拿到分數後，`improve` skill 可以在你核准下修改 `CLAUDE.md`、`AGENTS.md` 或 skills，再用同一批凍結的 eval 重跑一次，只留下真的讓分數變好、且超過跑跑間雜訊範圍的改動。

適合場景：決定要不要把新的 `CLAUDE.md` 規則上線前先驗證效果；比較兩個模型或兩套 skill 設定在你自己 repo 上哪個更可靠；team 自建的 AI agent 想找出高風險場景並補測試。

```diagram
title: RELAI 用你自己的 PR 跑一個會變強的評測迴圈
desc: RELAI 讀 repo 裡合併過的 PR 建成凍結的 eval，拿凍結的 eval 考 coding agent 打分，再用 improve skill 修改設定後重新用同一批凍結的 eval 驗證，每一輪都在同一份凍結的 eval 集上比較。
caption: 簡化示意：checker 先驗證正確解答會過、錯誤解答會不過，以及獨立審核的步驟省略。
step: 讀 repo 裡合併過的 PR
step: 審核後凍結成 eval，寫進凍結的 eval 集
step: 用凍結的 eval 考 coding agent，judge 打出 Solved／Merge-ready／Trustworthy 分數
step: improve skill 修改 CLAUDE.md、AGENTS.md 或 skills，在分支上重新打分
---
<svg viewBox="0 0 440 392">
  <path class="dg-line" d="M280 56.3A152 152 0 0 1 368.8 165.1" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M369.4 224A152 152 0 0 1 282.7 334.4" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M160 335.7A152 152 0 0 1 71.2 226.9" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line" d="M70.6 168A152 152 0 0 1 157.3 57.6" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line dg-line--dashed" d="M312 196H276" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line dg-line--dashed" d="M220 224V316" marker-end="url(#arrow)" data-step="3"/>

  <g data-step="1 4">
    <rect class="dg-box" x="160" y="16" width="120" height="56" rx="6"/>
    <text class="dg-label" x="220" y="35" text-anchor="middle" dominant-baseline="central">合併過的 PR</text>
    <text class="dg-sub" x="220" y="55" text-anchor="middle" dominant-baseline="central">repo 歷史</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--accent" x="312" y="168" width="120" height="56" rx="6"/>
    <text class="dg-label" x="372" y="187" text-anchor="middle" dominant-baseline="central">建 eval、審核</text>
    <text class="dg-sub" x="372" y="207" text-anchor="middle" dominant-baseline="central">凍結</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="160" y="320" width="120" height="56" rx="6"/>
    <text class="dg-label" x="220" y="339" text-anchor="middle" dominant-baseline="central">agent 解題</text>
    <text class="dg-sub" x="220" y="359" text-anchor="middle" dominant-baseline="central">judge 打分</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="8" y="168" width="120" height="56" rx="6"/>
    <text class="dg-label" x="68" y="187" text-anchor="middle" dominant-baseline="central">improve 改善</text>
    <text class="dg-sub" x="68" y="207" text-anchor="middle" dominant-baseline="central">分支上重跑</text>
  </g>

  <rect class="dg-box dg-box--store" x="168" y="168" width="104" height="56" rx="6"/>
  <text class="dg-label" x="220" y="187" text-anchor="middle" dominant-baseline="central">凍結的 eval 集</text>
  <text class="dg-sub" x="220" y="207" text-anchor="middle" dominant-baseline="central">每批 PR 可擴充</text>

  <text class="dg-edge" x="292" y="182" text-anchor="middle" dominant-baseline="central" data-step="2">凍結</text>
  <text class="dg-edge" x="230" y="270" text-anchor="start" dominant-baseline="central" data-step="3">出題</text>
</svg>
```

## 快速上手

### 安裝

```bash
# Claude Code
claude plugin marketplace add relai-ai/agent-eval-loop
claude plugin install relai@agent-eval-loop

# Codex
codex plugin marketplace add relai-ai/agent-eval-loop
codex plugin add relai@agent-eval-loop
```

需要 Python 3.11+ 跑內建的 checker，以及 `uv` 加上 Docker 或 Podman 之類的容器引擎，因為 eval 實際執行在 [Harbor](https://www.harborframework.com/) 裡。裝完要開一個新 session 才會載入 plugin。

### 基本用法

安裝後直接用自然語言請 coding agent執行：

```text
Install the RELAI plugin from https://github.com/relai-ai/agent-eval-loop and use
its coding-evals skill to evaluate my coding agent on recently merged PRs in this
repository. Explain where it falls short and how to improve next.
```

### 進階用法

想一步步控制流程，可以分開下指令：

```text
# 1. 從過去六個月合併過的 PR 和 revert 建 20 道 eval
Use RELAI's coding-evals skill to build 20 evals from the last six months of
merged pull requests and reverts in {repository}

# 2. 跑這批 eval，拿到分數
Use RELAI's coding-evals skill to evaluate Claude Code on these evals and report
the solved and merge-ready rates and cost per solved task

# 3. 核准後讓它自動改善設定，在分支上重跑驗證
Use RELAI's improve skill to improve my coding agent's setup against these evals
```

## 與現有工具的比較

| | RELAI Agent Eval Loop | 公開 benchmark（SWE-bench 等） | 人工抽查合併後的 PR |
|---|---|---|---|
| 題目來自你自己的 codebase | ✓ | ✗（通用題庫） | ✓ |
| eval 會凍結，防止之後被悄悄改掉 | ✓ | — | ✗ |
| 可重跑、可比較不同模型／設定 | ✓ | ✓（但題目跟你的 repo 無關） | ✗（主觀、難重複） |
| 能自動把學到的改善寫回 CLAUDE.md／skills | ✓ | ✗ | 需自己動手 |
| 需要容器環境（Docker／Podman）才能跑 | 需要 | 視實作 | 不需要 |

## 注意事項

- **跑 eval 需要容器引擎**：執行環境是 Harbor，需要 Docker 或 Podman；雲端沙箱或沒有容器權限的環境裝不起來，這篇文章產出所在的雲端沙箱本身也沒有驗證安裝過程。
- **花費是你自己的 model 額度**：建 eval、跑 agent 解題、judge 打分都要呼叫模型，官方 FAQ 建議先用少量 PR 試跑估成本，RELAI 會先估算並在超出預算前詢問。
- **PR 歷史太短或太多 version bump 會抽不出好 eval**：README 的 Quick start 建議過濾掉 trivial commit（例如純版本號更新），repo 的 PR 歷史不夠紮實時能用的 eval 數量有限。

## 今日收穫

以前以為「要不要換 coding agent 的模型」或「這條新規則該不該寫進 CLAUDE.md」只能憑直覺或抽查幾個 PR 來判斷，RELAI Agent Eval Loop 提醒了一件事：合併過的 PR 本來就是「正確答案」的紀錄，把它還原成修復前的狀態、凍結成考卷，就能把事後合併審查的標準直接變成事前可重複驗證的門檻。

## 參考資料

- [relai-ai/agent-eval-loop — GitHub](https://github.com/relai-ai/agent-eval-loop)
- [RELAI Agent Eval Loop — Product Hunt 發布頁](https://www.producthunt.com/products/relai-agent-eval-loop)
- [RELAI 官網：Eval-driven improvement for AI agents](https://www.relai.ai/)
- [MergeReady-Bench 論文：Evaluating and Improving Coding Agents Beyond Test Passing](https://github.com/relai-ai/agent-eval-loop/blob/main/docs/papers/coding-agent-evals.pdf)
