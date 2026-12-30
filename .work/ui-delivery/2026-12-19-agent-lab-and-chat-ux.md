# Agent Lab 與 Ask AI UX 邊界修復 — UI 交付紀錄

- Task / source revision: branch `feat/agent-runtime-lab`（base `origin/main` `6074b7c61`），包含：
  1. 多框架學習與自建底座：`AGENT_ADAPTER_META` + exhaustive `AGENT_ADAPTER_LOADERS`、`adapters/README.md`、`POST /api/chat` 管理員單次覆寫（`provider` / `model` / `disableFallback`）與 SSE `done.run_meta`。
  2. 管理員框架並排比較頁：`/admin/settings/site/agent-lab`（`AgentLab.tsx` + `agent-lab.astro` + `site/index.astro` 入口）。
  3. Ask AI UX 邊界修復：`ChatFloating` 開啟自動聚焦與點外部關閉、`!terminated && gotText` 串流中斷偵測、每日額度 `localStorage` 快取與 `remaining === 0` 前置停用、複製失敗提示、移除 `MessageList.tsx.bak`。

## 受影響範圍與狀態矩陣

| 路由 / 元件 | 適用狀態 | 檢查說明 |
| --- | --- | --- |
| `/admin/settings/site/agent-lab`（新增） | authenticated / loading / success / error / empty | 使用 `AdminV2Layout` 與既有 Tailwind semantic tokens（`bg-card`, `border-border`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `bg-destructive`）；支援鍵盤聚焦（`focus-visible:outline`）、`aria-live="polite"`、停止執行。 |
| `/admin/settings/site` | authenticated | 新增 `Agent Lab（框架比較）` 連結。 |
| `ChatFloating`（非文章頁） | closed / open / keyboard (`⌘/Ctrl+I`, `Esc`) / click outside | 開啟時聚焦輸入框，點外部關閉，按 `Esc` 或 `×` 焦點回到觸發鈕。 |
| `ChatWidget` / `ChatThread` / `ChatMessageRow` | streaming / interrupted / quota exhausted / copy success & failure | 僅在 `remaining === 0` 時停用輸入與送出；`handleNewChat` 不再誤清當日額度。 |

## 驗收狀態

| Gate | Status | Evidence / revision | Remaining work |
| --- | --- | --- | --- |
| Source and automated checks | pass | `vitest run src/components/Chat/ src/lib/agent-runtime/ src/lib/conversation/engines/agent/ src/pages/api/chat.policy.test.ts`（11 檔 / 87 題全過）與 pre-commit 完整 `pnpm verify`。 | 無 |
| Interaction | pending | 未於瀏覽器實際點測 `/admin/settings/site/agent-lab` 並排執行、`ChatFloating` 自動聚焦／點外部關閉、額度用完與複製失敗狀態。 | PR preview / 本機瀏覽器實測 |
| Visual review | pending | 新建 `/admin/settings/site/agent-lab` 與小幅互動狀態更新，未更動訪客既有 Ask AI 外觀。 | 待 PR CI `visual` / `screenshots` 確認 |
| Deployment confirmation | not applicable | 僅於 feature branch，待 push / PR 與 CI 通過後由使用者決定 merge。 | 無 |
