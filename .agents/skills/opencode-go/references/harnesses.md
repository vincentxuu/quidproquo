# Harness 接入(Go 在 OpenCode 以外)

基准日 2026-12-18,來源:opencode.ai/docs/console/harnesses(含 claude-code、codex 子頁)。

## 通用規則

- Go base URL:`https://opencode.ai/inference/go`;pay-as-you-go 是 `https://opencode.ai/inference`。**兩者不同,用錯會扣餘額或 403**。
- 每種 API 都能服務所有 Go 文字模型(Console 自動翻譯):
  - OpenAI Chat:`/openai/v1/chat/completions`
  - OpenAI Responses:`/openai/v1/responses`
  - Anthropic Messages:`/anthropic/v1/messages`
  - Gemini:`/google/v1beta/models/<model>:generateContent`
- **Session header 是 Go 的要求**:穩定 session ID 走 `x-opencode-session`,或 client 原生 header(Console 認得 Claude Code/Codex/Hermes/Pi 的)。用來路由與 prompt cache;proxy 轉發時要保留。
- 免費 chat 模型**只能在 OpenCode 內用**;其他 harness 一律 403,即使有 Console key。
- Key:Console › API keys 建 personal key(`oc_sk_…`,只顯示一次);CI/共用機器用 service account key。Go/Plus 認訂閱者本人或 service account key;Teams 認任一成員 personal key。
- 一行設定(含 workspace policies/MCP/skills/instructions,需 Node 22+):
  ```bash
  npx @opencode/console setup claude-code --go   # --go 讓所有 alias 留在 Go
  npx @opencode/console setup codex
  ```
  想保留 harness 自己的訂閱(如 Claude 帳號)加 `--keep-provider`。

## Validated clients(官方驗證,不保證未來)

Hermes ≥0.21.6、Claude Code(原生 header)、Codex(部分版本/proxy 會漏 header)、ZCode、Pi、jcode ≥0.81.6、OpenClaw(瀏覽器登入需 ≥2026.11.7)、Kilo Code CLI(僅 CLI,VS Code extension 不含)、MiMo Code ≥0.1.16。
已知問題:DeepSeek Harness(部分路徑漏 session)、GitHub Copilot Chat(未支援)、Kimi Code(官方拒做)。

## Claude Code

```json title="~/.claude/settings.json"
{
  "env": {
    "ANTHROPIC_BASE_URL": "https://opencode.ai/inference/go/anthropic",
    "ANTHROPIC_AUTH_TOKEN": "oc_sk_...",
    "ANTHROPIC_MODEL": "glm-5.3",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "glm-5.3",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "kimi-k3.1-pro",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "hy4-flash"
  }
}
```

- 官方 Go alias 範例即上表(opus→glm-5.3、sonnet→kimi-k3.1-pro、haiku→hy4-flash)。
- **haiku alias 務必給高額度模型**:Claude Code 背景任務(標題、摘要等)走 haiku,給 $15 級會悄悄燒額度。
- 用 `ANTHROPIC_AUTH_TOKEN`,**不是** `ANTHROPIC_API_KEY`;已登入 Claude 帳號先 `/logout`,否則會把該登入送給 Console。
- base URL 不含 `/v1/messages`(Claude Code 自己補);`/status` 確認生效。
- Console MCP:`claude mcp add --transport http --scope user opencode-console https://opencode.ai/console/mcp`,再 `/mcp` 瀏覽器登入。

## Codex

```toml title="~/.codex/config.toml"
model = "kimi-k3"
model_provider = "opencode-go"

[model_providers.opencode-go]
name = "OpenCode Go"
base_url = "https://opencode.ai/inference/go/openai/v1"
env_key = "OPENCODE_API_KEY"
wire_api = "responses"
```

- `export OPENCODE_API_KEY="oc_sk_..."`;Codex 自己補 `/responses`。
- provider 只能寫在 `~/.codex/config.toml`,專案 `.codex/config.toml` 無效。
- 雙軌並存:另建 `~/.codex/go.config.toml`(model + model_provider 兩行),`codex --profile go` 切換。
- Codex 對非自家目錄模型用通用 context/reasoning 預設並印警告,可忽略。
- Console MCP:`codex mcp add opencode-console --url https://opencode.ai/console/mcp`;必要時 `codex mcp login opencode-console`。

## 直接 API(腳本/RAG/記憶庫)

- decision/embedding 請求**不需要** session header,任何 client 可用 Go key 打:
  - System One:`/inference/go/systemone/v1/systemone`(jev-1.14、gemini-decision-1/2、gpt-6-luna-decision)
  - OpenAI Decisions 格式:`/inference/go/openai/v1/decisions`
  - Embeddings:`/inference/go/openai/v1/embeddings`(text-embedding-3-small、qwen3-embedding-8b、gemini-embedding-2)
- 模型清單:`curl https://opencode.ai/inference/go/v1/models`(公開)。
- 用量:`curl https://opencode.ai/inference/go/v1/usage -H "Authorization: Bearer <key>"`。
- 錯誤:401 = key 無效;403 = 該 key 不在 Go 覆蓋範圍(如 workspace 無訂閱);429 帶 Retry-After。
- 流量須為典型 coding agent 型態、自報 user agent(如 `my-agent/1.0`);滥用監控會擋降級他人體驗的流量。