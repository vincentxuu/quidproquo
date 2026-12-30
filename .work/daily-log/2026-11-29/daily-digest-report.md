產出 2026-11-29 AI 日報（zh-TW／en 雙版），深度分析主題：Agent 犯錯後能不能救回來，決定因素是引擎與權限架構不是模型（框架：交易成本），串連今日 Arxiv 資料庫損害研究、Bagel MCP 漏洞、Google Cloud Agent Identity、新加坡/香港 Agentic Money Sandbox、mcp-sentinel。

例外：
- diagram-preview 未跑：無瀏覽器（/opt/pw-browsers 缺 chrome-headless-shell），check:diagram-text 已過（7666 篇、649 張圖、0 error）。
- 本機 git `main` 分支與 `origin/main` 嚴重分叉（50 vs 146 commits，疑似容器內舊的本機分支殘留，非本次改動造成），依治理規則禁止 reset --hard／force-push 解決，改為直接基於 `origin/main`（detached HEAD）工作，未動本機 main 分支指標；commit 時會以 push 方式讓這次改動落到 origin/main。
