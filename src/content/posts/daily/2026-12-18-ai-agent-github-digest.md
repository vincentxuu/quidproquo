---
title: "AI Agent GitHub Digest — 2026-12-18"
date: 2026-12-18
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-skills, agent-security]
lang: zh-TW
description: "今天榜上的主角是「給 agent 用的材料」：技能包、HTML 影片剪輯，以及會自己跑滲透流程的紅隊 agent"
tldr: "mattpocock/skills 把一套可組合的 agent 技能包做成跨 Claude Code、Codex、Copilot、Gemini CLI 的外掛；HeyGen 的 HyperFrames 讓 agent 寫 HTML 就能渲染 MP4。Pydantic AI v2.82.0 與 Claude Code v2.1.352 是今天值得升級的兩個版本。"
series:
  name: "AI Agent GitHub Digest"
  order: 125
---

> :globe: [English version](/posts/daily/2026-12-18-ai-agent-github-digest-en)

## 今日亮點

昨天看的是 agent 的身分與權限，今天榜單轉向「餵給 agent 的東西」：一份跨多個 agent 通用的技能包、一個讓 agent 用 HTML 剪影片的工具，還有一個把紅隊流程整套自動化的 agent。三個專案的共同點是，產品形態都不是新模型，而是包在現有 coding agent 外面的一層工作流。

## Trending Repos

### mattpocock/skills ★ 350.6k

[GitHub](https://github.com/mattpocock/skills)　·　Shell

- **是什麼**：作者自己每天在用的一組 agent 技能，主打小、好改、能組合，並且明講不想像 GSD、BMAD、Spec-Kit 那樣接管整個開發流程。
- **為什麼值得看**：它一次把安裝路徑鋪到 Claude Code、Codex、GitHub Copilot、Gemini CLI，其他 agent 走 `npx skills`；外掛形式會自動更新，`skills.sh` 形式則是把可編輯檔案複製進專案，兩種擇一，裝兩種會讓每個技能出現兩次。安裝後要跑一次 `/setup-matt-pocock-skills`，它會先問你用哪種 issue tracker。對我們的啟發是：技能不綁單一 agent 是可行的，而且 README 還教你用完整 commit SHA 釘住版本。
- **Tech stack**：Markdown 技能檔加少量 Shell，靠各 agent 的外掛機制散布
- **上手難度**：低——一行外掛安裝指令加一次設定。

---

### heygen-com/hyperframes ★ 109.5k

[GitHub](https://github.com/heygen-com/hyperframes)　·　Apache-2.0

- **是什麼**：開源的 AI 影片編輯工具，口號是「寫 HTML，渲染 MP4」，可以用 Claude Code、Codex 或它自己的 Studio 桌面 app 來剪自己的素材，或重製既有影片。
- **為什麼值得看**：影片的內容是 HTML，agent 本來就擅長產出和修改它，所以不需要另外教 agent 一套影片時間軸格式。README 也提供瀏覽器免安裝試用與 Mac、Windows、Linux 的下載。要留意的是由 HeyGen 主導，Studio app 與雲端試用的條款不等於開源核心的授權。
- **Tech stack**：HTML 組合畫面、Node.js 22.19 以上，npm 套件 `hyperframes`
- **上手難度**：中——要有 Node 22.19 以上，想自己做場景要熟 HTML 與動畫。

---

### BitterSecurity/Decepticon ★ 18.9k

[GitHub](https://github.com/BitterSecurity/Decepticon)　·　Python

- **是什麼**：給紅隊使用的自主滲透 agent，用 Docker Compose 在本機起整套服務，再進到終端機 CLI 操作。
- **為什麼值得看**：它不是單一腳本，而是把 LiteLLM、PostgreSQL、Neo4j、LangGraph 與沙箱組成一套核心服務，BloodHound CE、Sliver C2、Ghidra 等專項工具要用時才啟動。README 也預告會釋出可自架的網頁工作區，讓你在瀏覽器裡看 agent 操作終端機與瀏覽器。這類工具只適合在取得授權的環境測試，且 README 說明目前的 OSS 安裝器只含終端機 CLI 與 Docker Compose，桌面版與網頁版尚未包含。
- **Tech stack**：LangGraph、LiteLLM、PostgreSQL、Neo4j、Docker Compose
- **上手難度**：高——要有 Docker、設定模型供應商與金鑰，並先確定自己有測試授權。

## Notable Releases

### Pydantic AI v2.82.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.82.0)

- **重要變更**：新增 `user_id` 執行參數，標明這次 run 是為哪位終端使用者跑的；新增 `DynamicCapability(per_run_step=True)`，讓隨需載入的 capability 能在 run 途中改變；`pydantic-evals` 新增 `EvaluationReport.assert_passed()` 與選用的 `pytest.mark.eval` 外掛；工具或輸出重試用完時，改丟 `ToolRetriesExceeded`、`OutputRetriesExceeded`。
- **Breaking Changes**：有。`FallbackCompaction` 與 Pax 的背景壓縮被移除且沒有舊名稱別名，傳入 `background_start` 等參數會 `TypeError`；`InstructionDeltaPart.authority` 改成唯讀，要改用 `source=`；harness 的 `SubAgents(tool_retries=)` 等參數改名，舊名稱以棄用別名保留，改名後的 timeout 單位為秒。
- **對你的影響**：用到背景壓縮的要改成在兩次 run 之間呼叫 `agent.compact_history()`；有自訂 `before_tool_execute` hook 讀 `args['timeout_seconds']` 的，要改讀 `timeout`。

---

### Claude Code v2.1.352

[Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.352)

- **重要變更**：新增 `/code-review --stack`，一次審一條分支與它所堆疊的上游分支，結果依分支分組，搭配 `--comment` 時每則發現會貼回各自分支的 PR；設定檔可以對 MCP 工具的單一參數設 deny 與 ask 規則，例如 `mcp__github__create_pull_request(repo:acme*)`；新增 `pluginRedirects` 受管設定，讓組織把使用者從某個外掛導向自己審過的版本。
- **Breaking Changes**：release notes 沒有列出；另修了 2.1.349 起的幾個 regression，例如 git 指令在家目錄本身是 git repo 時每次都詢問。
- **對你的影響**：用 stacked PR 流程的人可以試 `--stack`；管 MCP 權限的團隊現在能把規則收窄到參數層級，而不必整個工具一起放行或封鎖。

## 今日收穫

之前以為「技能」會隨著各家 agent 各自長成互不相通的格式，今天 mattpocock/skills 同時支援五種安裝方式，讓我意識到技能的散布其實正在收斂到「一個倉庫、多個外掛市集」的模式。Claude Code 同日把 MCP 權限規則細到單一參數，也顯示治理的粒度正從工具層往參數層走。

## 參考資料

- [GitHub Trending（今日榜單）](https://github.com/trending?since=daily)
- [GitHub：mattpocock/skills（安裝方式、設定流程與設計理念）](https://github.com/mattpocock/skills)
- [GitHub：heygen-com/hyperframes（HTML 影片編輯與授權）](https://github.com/heygen-com/hyperframes)
- [GitHub：BitterSecurity/Decepticon（核心服務、安裝內容與使用限制）](https://github.com/BitterSecurity/Decepticon)
- [GitHub Release：Pydantic AI v2.82.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.82.0)
- [GitHub Release：Claude Code v2.1.352](https://github.com/anthropics/claude-code/releases/tag/v2.1.352)
