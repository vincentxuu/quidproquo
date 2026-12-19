# Coding CLI watchlist

| CLI | 發行來源 | 官方文件／changelog | 備註 |
|---|---|---|---|
| claude | Anthropic native installer（npm `@anthropic-ai/claude-code`） | https://code.claude.com/docs/en/release-notes · https://code.claude.com/docs/en/overview | Bun AOT binary |
| codex | npm `@openai/codex`（也可 brew） | https://developers.openai.com/codex/changelog · https://github.com/openai/codex/releases | Rust，開源 |
| omp | npm `@oh-my-pi/pi-coding-agent`（bun global） | https://github.com/can1357/oh-my-pi/releases · https://omp.sh/ | Rust + TS，開源 |
| opencode | npm `@opencode/cli` | https://opencode.ai/docs/ · https://github.com/sst/opencode/releases | TS，開源，上游預設分支是 `dev` |
| grok | xAI unified installer（`~/.local/bin/grok` → `~/.grok/bin`） | https://docs.grok.com/build/overview · https://grok.com/product/build/changelog | Grok Build（原 Cursor CLI），Rust |
| muse | Meta installer（`~/.local/bin/muse` launcher） | https://dev.meta.ai/docs/muse-code · https://dev.meta.ai/docs/muse-code/auth | Muse Code，Swift，預設 `muse-spark-1.2` |
| pi | npm `@earendil-works/pi-coding-agent` | https://github.com/earendil-works/pi · https://pi.dev/ | 極簡 TS harness |
| agy | Google Antigravity CLI（`~/.local/bin/agy`） | https://antigravity.google/docs/cli/getting-started · https://antigravity.google/product/antigravity-cli | Gemini CLI 的後繼，Go |
| gemini | brew `gemini-cli` | https://github.com/google-gemini/gemini-cli | 已於 2026-12-19 移除；免費/Pro 已轉 Antigravity CLI |

## 研究原始碼參考（開源四支）

本地 shallow clone：`~/Projects/coding-agent-reference/{codex,oh-my-pi,opencode,pi-mono}`。
更新方式：`git fetch --depth 1 origin <branch> && git reset --hard FETCH_HEAD`（上游會 forced-push 改寫 shallow 歷史）。
