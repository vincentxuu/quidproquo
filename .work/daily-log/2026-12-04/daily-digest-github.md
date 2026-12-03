產出 2026-12-04 AI Agent GitHub Digest（中英雙版），order 111：5 個 trending repos（Claude-BugHunter、CLI-Anything、last30days-skill、OpenSRE、stitch-skills）+ 2 個 release（Mastra @mastra/core 1.87.0、pydantic-ai v2.78.0）。

- 圖解：無適合段落（全文是 repo／release 條列，無多步驟流程或比較框架可畫）。
- gh api 對非 attached repo（langchain-ai/langgraph 等）回 403（session 的 GitHub 權限只開 vincentxuu/quidproquo 與 lanefoundry/gatelane），改用 WebFetch 讀各 repo 的 GitHub release 頁面與 README 取得資訊，search/repositories 端點不受此限制可直接用 gh api。
- 查證時發現 agno v3.3.0、crewAI 1.15.48 已在昨天（2026-12-03）的 digest 寫過，今天排除；今天的兩個 release 改選未被寫過的 Mastra 1.87.0 與 pydantic-ai v2.78.0。
