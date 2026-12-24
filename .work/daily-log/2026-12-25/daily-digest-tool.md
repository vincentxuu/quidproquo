# daily-digest-tool 2026-12-25

無合格事件，未產出。

- 候選：agentaudit（245 stars、0 forks、Commons Clause 非標準開源授權，且與 11-22 之後已推的 MCP/agent 安全掃描類工具重疊；stars 比例可疑）、port-checkout（0 stars、授權 MITNC-1.0 排除特定使用者、僅能從原始碼 checkout 安裝）、其餘 mcp-inspector／mcp-cli／make-mcp 等為 1 天大的 repo、星數異常（約 170–180）且無法查證。
- toolDegradation：`gh api repos/<非 session 範圍 repo>` 被拒（GitHub access not enabled），改用 WebFetch 讀 github.com 公開頁；因此 stars、授權、建立日期無法由 API 確認，不符合「授權從 GitHub API 確認」的品質要求。
- Groundlane 未載入（需授權），未做 web_search 補查。
