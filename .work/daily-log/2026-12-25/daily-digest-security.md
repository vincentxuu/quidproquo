# daily-digest-security 2026-12-25

無合格事件，未產出。

候選與排除原因：
- JFrog 揭露 40+ Hugging Face repo 的 AI 基礎設施攻擊測試（THN 12-24）：只有 JFrog 單一來源（第二來源搜尋無結果）、無受害者、性質不明（可能是測試），不符交叉驗證與觸發條件。
- LiteLLM Proxy 五則 advisory（12-18）：已有 2026-12-18-security-litellm-proxy-five-advisories，重複報導。
- ServiceNow AI Platform sandbox escape（12-18 發布、12-22 CISA KEV）：超出時間窗，且報導未涉及 AI agent／Now Assist，屬一般平台漏洞。
- PentestCode 下載站劫持：已於 2026-12-24 報過。

toolDegradation：Groundlane MCP 未掛載（需授權）→ 內建 WebSearch／WebFetch；Exa 402 無額度，Tavily 需授權，未使用。
