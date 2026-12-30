# ADR 0009：後台 routine 改在 GitHub Actions 執行

日期：2026-12-03。狀態：Accepted（站主已核可方向）；程式已實作，flag `AGENT_ROUTINE_RUNNER_ACTIONS` 預設關閉，開啟前要先設好 secrets（見「上線步驟」）。

（編號跳過 0008：另一個未合併分支已用掉。）

## 修訂（2026-12-22）：成功的 run 自動合併到 main

站主選擇「verify 過就直接上線」，與舊的 Claude 排程相同。這一節與 §6 衝突時以這一節為準。

- **為什麼**：產出只留在 `agent/<sessionId>`，下一次 run 讀不到上次的快照，會把同一則變動當成新的重寫一次。
- **做法**：runner 照舊只推 `agent/<sessionId>`。回報 `done` 時，Worker 用 GitHub App 呼叫 merges API，把這個分支合併進 main（`actions-merge.ts`），再結束 session，所以通知會寫出是否已經上線。GitHub App 的合併會觸發部署；workflow 內建的 `GITHUB_TOKEN` 推送則不會觸發。App 憑證只留在 Worker。
- **條件**：只合併該 session 自己的 `agent/<sessionId>`，而且 run 必須成功（模型完成後 `pnpm verify:staged` 已通過）。`NO_OUTPUT` 沒有分支，所以不會合併。
- **失敗**：合併衝突、App 權限不足（需要 Contents: Read and write）或 API 錯誤時，run 標成 failed，原因寫明產出仍在該分支上；main 已經包含這些變更時照常算成功。
- **flag**：`AGENT_ROUTINE_AUTO_MERGE`，設 `true` 代表全部 routine，也可以填以逗號分隔的 routine id，`false` 代表關閉。
- **風險**：事實錯誤不會被 verify 擋下，會直接上線；deploy 前仍會跑完整 verify。

## 修訂（2026-12-24）：測試用 routine 不退回備援模型

- **為什麼**：2026-12-23 測 OpenCode Go 的 `hy4-flash`／`glm-5.3-flash`，Go 的 5 小時額度已滿（429），第二把金鑰也已過期（401）。結果每一步都退回 `agent-tools` 路由上的 Gemini，run 照樣成功，所以看不出 Go 根本沒被用到，要查 Worker log 才發現。
- **做法**：`AGENT_ROUTINE_STRICT_MODEL` 列出的 routine，代打模型時只用 session 指定的模型（同一 provider 的其他金鑰仍會輪替）。全部失敗就讓 run 失敗，不換 provider（`invokeModelWithTools` 的 `strict`）。
- **flag**：格式與 `AGENT_ROUTINE_AUTO_MERGE` 相同（`true`、`false` 或以逗號分隔的 routine id）。預設只列兩條測試 routine，正式 routine 照舊會退回備援。

## 修訂（2026-12-20）：金鑰只留在 Worker

站主核可。這一節與下文衝突時以這一節為準，受影響的是 §1 的 inputs、§3 的驗證、§4 的 secrets、§5 的 MCP，以及「後果」裡的金鑰風險。

- **修掉的問題**：原本的 ingest API 在 `/api/admin/sessions/{id}/runner`，Cloudflare Access 會把 `/api/admin/*` 的請求 302 轉到登入頁（2026-12-20 實測），runner 回報不了。改放 `/api/runner/sessions/{id}`，由 runner token 驗證。
- **身分**：workflow 用 GitHub OIDC ID token（audience 是 `quidproquo-routine-runner/<sessionId>`）向 `POST …/token` 換 session 的 HMAC runner token。Worker 驗簽章、`repository`、`ref`、`event_name`、`workflow_ref` 與 audience（`github-oidc.ts`）。audience 帶 session id，所以不用另存 run id。`ROUTINE_RUNNER_SECRET` 只剩 Worker 自己用。
- **模型與 MCP**：runner 把對話送到 `…/model`、工具呼叫送到 `…/mcp`，由 Worker 加上金鑰代打（`actions-broker.ts`）。模型取自 session，runner 不能指定；MCP 只提供白名單內且不需核准的工具。等待時 Worker 持續送空白字元，避免連線閒置被切斷。
- **觸發**：預設用 GitHub App 的 installation token，App 需要本 repo 的 Actions: Read and write。設了 `ROUTINE_RUNNER_GITHUB_TOKEN` 就優先用它。
- **GitHub repo secrets**：一把都不用設。
- **flag**：`AGENT_ROUTINE_RUNNER_ACTIONS` 於 2026-12-20 改為 `true`。要退回 sandbox 就改回 `false` 再部署。
- **完成判定**：模型停下不等於做完。要有檔案變更並回覆 `ROUTINE_DONE`，或以 `NO_OUTPUT: <原因>` 說明沒有產出；否則 runner 最多提醒 4 次，仍未完成就標成失敗（`actions-completion.ts`）。每輪記錄實際回答的模型、token 用量與估算費用（OpenCode Go 公開價目，不含尖峰加成）。模型說完成後，runner 會對這次的全部改動（含模型自己 commit 的）跑 `pnpm verify:staged`，沒過就把錯誤退回去修，最多 4 次。這只擋格式、引用等可檢查的錯誤，擋不住事實錯誤。
- **輸出截斷**：單次輸出上限 32K。被截斷的回覆，工具呼叫整批不執行，請模型重發；連續 3 次截斷就失敗。
- **剩下的風險**：agent 的 shell 仍與 runner 同一台 VM，被誘導時可能取得這次執行的 runner token，或替同時在跑的其他 session 換 token，在期限內消耗模型額度、寫入執行紀錄；拿不到供應商金鑰。

## 背景

後台 routine 由 `AgentSessionDO`（`src/server/agents/session-do.ts`）驅動，工具在 Cloudflare Sandbox 容器執行（`src/lib/agent/runner/sandbox.ts`，規格 `basic`：1 GiB RAM、4 GB 磁碟，設定在 `scripts/create-cron-entry.mjs`）。daily-digest 在容器裡跑 `pnpm install` 會把磁碟塞滿而失敗；加大規格後 13 支日報估計每月 $15–23。

公開 repo 的 GitHub-hosted 標準 runner 免費且不限量，`ubuntu-latest` 是 4 vCPU、16 GB RAM、14 GB SSD（[GitHub-hosted runners reference](https://docs.github.com/en/actions/reference/runners/github-hosted-runners)），`deploy.yml` 本來就在上面跑 `pnpm install --frozen-lockfile` 與完整 verify。目標：routine 執行環境每月 $0，且保留這兩天修好的模型路由、failover、工具名稱轉換、結果上限、舊結果修剪、輪數上限與 MCP 白名單。

## 決定

### 1. 觸發流程

1. cron tick、「立即執行」、`fire` API、GitHub webhook 都走 `startRoutineRun`（`src/lib/agent/routine-run.ts`）。
2. flag 開、且 routine 的 repo 是本 repo（`shouldRunOnActions`）時：建立 session（`runner_provider = 'actions'`），先把 instruction 寫進 `agent_messages`／`agent_events`，再用 `workflow_dispatch`（[REST API](https://docs.github.com/en/rest/actions/workflows#create-a-workflow-dispatch-event)）觸發 `.github/workflows/routine-run.yml`，inputs 只帶 `session_id`、`routine_id`、`expires_at`。
3. 其他 repo 的 routine、或 flag 關閉時，照舊走 AgentSessionDO＋Sandbox。

instruction 不放 inputs：公開 repo 的 run 頁面與 log 任何人都看得到。

### 2. runner 腳本重用同一份 TypeScript

`scripts/routine-runner/main.ts` 用 `node --import tsx --import ./scripts/routine-runner/register.mjs` 執行，直接 import `src/lib`：

- loop：`durable-agent.ts` 的 `runLoop`（輪數上限 150、跑滿算失敗、`limitToolResult`）。
- 模型呼叫：從 session-do 抽出的 `src/lib/agent/model-request.ts`（`invokeModelWithTools`／`invokeRoute`、route failover、Gemini schema 轉換、工具名稱 codec、`pruneOldToolResults` 與 `AGENT_INPUT_TOKEN_BUDGET`）。DO 與 runner 呼叫同一份。
- MCP：`mcp-proxy/registry.ts` 的 `discoverTools`（白名單）、`client.ts` 的 `callTool`。
- repo 概覽：抽出的 `src/lib/agent/repo-context.ts`。

`src/lib` 有幾個模組 import `cloudflare:workers`。`register.mjs` 註冊 Node resolve hook，把它換成 `cloudflare-workers-shim.mjs`（`env = process.env`），所以 provider key 直接讀 job 的環境變數，`resolveProviderKeySets(null)` 不需要 D1。

`runLoop` 原本直接寫 D1；改成沒有 `db` 時把事件交給 `emitSessionEvent`。DO、loop 與 ingest API 的 D1 寫入統一走 `src/lib/agent/session-log.ts`。

### 3. 執行紀錄寫回：ingest API＋每個 session 的 HMAC token

runner 透過 `GET/POST /api/admin/sessions/{id}/runner` 讀 session、寫回訊息與事件、回報結束，不持有 Cloudflare D1 token。

驗證：`token = <expiresAt>.HMAC-SHA256(ROUTINE_RUNNER_SECRET, "routine-runner/v1:<sessionId>:<expiresAt>")`（`actions-protocol.ts`）。Worker 驗：簽章、未過期、session 存在且 `runner_provider = 'actions'`、`expiresAt` 不超過 session 建立時間＋135 分鐘；寫入只接受 `running` 的 session，結束後 token 等於失效。

為什麼不沿用 routine 的 `api_token`：它是「觸發這支 routine」的權限，外流可被拿來開新 run；要放進 GitHub 就得每支 routine 各設一個 secret，還不會過期。HMAC token 綁單一 session、有到期時間、不必存進 DB（不需要 migration），兩邊只共用一個 secret。

考慮過 GitHub OIDC（[About security hardening with OpenID Connect](https://docs.github.com/en/actions/security-for-github-actions/security-hardening-your-deployments/about-security-hardening-with-openid-connect)）：完全不用共用 secret，是官方推薦做法；但 ID token 不含 workflow inputs，要把 run 對回 session 得多存 run id，Worker 也要驗 JWKS。目前先用 HMAC，若要拿掉共用 secret 再換。

### 4. secrets

| 放哪 | 名稱 | 用途 |
|---|---|---|
| GitHub repo secrets | `ROUTINE_RUNNER_SECRET` | 簽 runner token（與 Worker 同值） |
| GitHub repo secrets | `GEMINI_API_KEY`（或 `GOOGLE_API_KEY`）、`OPENROUTER_API_KEY`、`NVIDIA_API_KEY`、`RUNCRATE_API_KEY`、`ZAI_API_KEY`，選用 `OPENCODE_API_KEY`、`OPENAI_API_KEY`、`ANTHROPIC_API_KEY` | `agent-tools` 路由的模型；沒設的 provider 會被 failover 跳過，但 routine 指定的主模型一定要有 key |
| GitHub repo secrets | `GROUNDLANE_AUTH_TOKEN` | Groundlane MCP（依 `mcp_servers.env.authKey` 取用） |
| Worker secret | `ROUTINE_RUNNER_SECRET` | 驗 runner token |
| Worker secret | `ROUTINE_RUNNER_GITHUB_TOKEN` | 觸發 workflow：fine-grained PAT，只選本 repo，權限只給 Actions: Read and write |
| Worker var | `AGENT_ROUTINE_RUNNER_ACTIONS` | flag，`wrangler.jsonc` 預設 `"false"` |

push 用 job 內建的 `GITHUB_TOKEN`（`permissions: contents: write`），不另設。後台「設定」頁存在 D1 的多把 provider key 不會帶到 Actions：runner 只看 GitHub secrets。

### 5. 工具集

runner 上是一台完整 VM，`Bash`、`Read`、`Write`、`Glob`、`Grep` 在本機真的執行（`scripts/routine-runner/local-runner.ts`），另外補 `Edit`（精確字串取代，`applyEdit`）。repo 以 symlink 掛在 `/workspace`，為 sandbox 寫的 instruction 不用改。

站內 syscall（`search.posts`、`skill.read`、`model.invoke` 等）依賴 D1／Vectorize／AI binding，Actions 上不提供：repo 已 checkout，文章與 skill 直接讀檔即可，外部搜尋走 Groundlane MCP。system prompt 有說明。後台 enablement 的 `tool_snapshot` 工具也先不帶（工具延遲載入另案處理）。之後真的需要再加「經 ingest API 代呼叫 syscall」。

### 6. 成果處理

run 一開始切到 `agent/<sessionId>`。結束時由獨立的 save step commit 剩下的改動並 push：push 當下 checkout 的分支（與 sandbox 一致），但預設分支或 detached HEAD 一律改推 `agent/<sessionId>`，不推 main（`resolvePushTarget`）。checkout 用 `persist-credentials: false`，agent 的 shell 沒有 push 憑證。

### 7. 失敗與逾時

- job `timeout-minutes: 120`；loop step 105 分鐘；save step `if: always()`，loop 失敗或逾時也會存檔並回報。
- loop step 沒寫出結果檔（被砍、crash）時，save step 回報 failed。
- 後台按「停止」把 session 設為 cancelled 後，ingest API 回 409，runner 停止 loop。
- VM 整台死掉、job 沒開始、網路斷：每 15 分鐘的 cron tick 跑 `failExpiredActionsRuns`，建立超過 135 分鐘仍未結束的 actions session 標 failed 並更新 routine 狀態。
- 結束只會成功一次（`finishActionsRun` 只改 pending／running），runner 遲到的回報不會蓋掉取消或逾時判定。

### 8. Feature flag

`AGENT_ROUTINE_RUNNER_ACTIONS`，預設 `false`。開啟後只影響「routine 的 repo 是本 repo」的新 run；關閉即回到 sandbox，進行中的 Actions run 照常跑完。

## 理由（第一性原理）

失敗原因是 sandbox 容器的磁碟與記憶體太小，不是 loop 邏輯；把同一份 loop 搬到資源大一個量級、對公開 repo 免費的 VM，是成本最低的解法。資料仍只進 D1 一個地方，後台頁面不必改。Worker 只多兩個動作（dispatch、ingest），不必把 Cloudflare 憑證交給外部。

## 後果

- 每支 run 會在公開 repo 的 Actions 頁出現一筆（只有 id）。transcript 只進 D1。
- **安全邊界變了**：model key、Groundlane token、runner secret 跟 agent 的 shell 在同一台 VM。agent 指令的環境變數會去掉憑證（`scrubEnv`），但同一使用者可讀 `/proc/<pid>/environ`，runner 也有 passwordless sudo，所以這不是隔離。被 prompt injection 的 agent 可能外洩這些 key。緩解：key 都是免費額度、可隨時輪替；push token 只在另一個 step 出現；ingest token 只能寫自己的 session。sandbox 時期 clone URL 裡也帶 GitHub App token，風險同級。
- 依賴 GitHub Actions 的排隊時間與可用性；排隊超過期限的 run 會被標 failed。
- runner 不吃後台存的多把 provider key，要在 GitHub secrets 另外維護一份。

## 怎麼驗證

1. 設好 secrets 後，在 dev／preview 環境開 flag，對一支 routine 按「立即執行」：Actions 出現 `Routine run` 的 run；後台 session 頁看得到 init、assistant、tool_use 與 result 事件；routine 詳情頁狀態變成 done／failed。
2. 跑一支 daily-digest：確認 `pnpm install` 與 verify 在 runner 上完成、`agent/<sessionId>` 分支有 commit、main 沒被推。
3. 對執行中的 run 按停止：下一次寫入回 409，save step 照樣推分支。
4. 指標：13 支日報連續一週成功率不低於 sandbox 時期、Cloudflare 帳單的 Containers 用量歸零。
