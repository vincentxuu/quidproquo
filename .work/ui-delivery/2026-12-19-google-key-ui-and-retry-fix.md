# 收斂 GOOGLE/GEMINI 卡片與修正 retrieval/model.ts retryIf — UI 交付紀錄

- Task / source revision: branch `fix/model-retry-and-google-key-ui`（base `origin/main` `5b0c46206`）
- 範圍：
  1. `src/lib/retrieval/model.ts`：修復 ADR-0007 紀錄的 `withRetry({ retryIf })` 失效 bug，改用保留 `Runnable` 與 `bindTools` 的 selective `Proxy` retry（`400/401/403` 等非可重試錯誤立即丟出），並補齊 `model.test.ts` 單測。
  2. `src/components/admin/ProviderManagement.tsx`：移除重複的 `GEMINI_API_KEY` UI 卡片，於 `GOOGLE_API_KEY` 旁標註 `(google / gemini)`（後端 `provider-key-store.ts` 仍完全保留 `GEMINI_API_KEY` 環境變數與 slot 解析相容）。
  3. `src/pages/api/admin/settings/models/sync/[provider].ts`：補 `envFallbacks.GOOGLE_API_KEY ?? envFallbacks.GEMINI_API_KEY` fallback。

## 驗收狀態

| Gate | Status | Evidence / revision | Remaining work |
| --- | --- | --- | --- |
| Source and automated checks | pass | `vitest run src/lib/retrieval/model.test.ts src/lib/retrieval/provider-key-store.test.ts`（18/18 pass）與 pre-commit 完整 `pnpm verify`。 | 無 |
| Interaction | pending | 未於瀏覽器實際查看 ProviderManagement 頁面確認僅顯示單張 `GOOGLE_API_KEY (google / gemini)` 卡片。 | PR preview / 後台頁面目視確認 |
| Visual review | pending | 待 PR CI `Visual regression` / `Screenshot diff` 確認。 | 無 |
| Deployment confirmation | not applicable | 僅開 feature branch PR，由使用者決定 merge。 | 無 |
