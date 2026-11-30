今日無 Benchmark 異動，未產出文章。SWE-bench Verified／LMSYS Agent Arena Index／CursorBench 4.1／Artificial Analysis Coding Agent Index 皆與 2026-11-29 快照一致（SWE-bench Verified 經直連 JSON 逐筆核對完全相同）；已更新 `src/data/daily-signals/benchmark-snapshot.json` 的 date 與 notes。

- toolDegradation：Groundlane `web_fetch` 直連 swebench.com 本次遇 `OUTPUT_LIMIT`（上游頁面過大），改用 Bash curl 直連 raw.githubusercontent.com 的 leaderboards.json + python3 -I 解析；LMSYS／CursorBench／AA Index 改用 `web_search` 交叉比對二次引用來源確認排名順序未變。
- morphllm.com/leaderboard 本次重新嘗試仍 404，維持既有 Q-023 阻塞，無新進展。
- 發現但判定不觸發：Cognition SWE-2.1（2026-11-24 發布，自測 Terminal-Bench 大幅提升，但 Cognition 屬 watchlist B1 非 A1/A2，且非 qaskills.sh 官方榜異動）、Sber GigaChat 4（自測 80.89%，非官方榜、非 watchlist，與前日同一則新聞）、ornith-ai/Ornith-1.5-397B（HF 社群自報 86 分，非官方榜、非 watchlist，與前日相同）、JetBrains Mellum2.1 Instruct（自測 SWE-bench 40.4%／47.0%，小型模型、非 watchlist、非官方榜前 10）。
