# `/admin/settings/site` 排版重整 — UI 交付紀錄

- Task / source revision: branch `ui/admin-site-hub-layout`（base `origin/main` `8c7e1f0a3`）
- 範圍：
  1. `src/pages/admin/settings/site/index.astro`（複用 `/admin/settings/index.astro` 既有的 `AdminV2Layout` + `Icons.astro` + Tailwind card tokens）。
  2. `src/components/admin/AgentLab.tsx`（Model 欄位改為從 `GET /api/admin/settings/models` 載入的動態下拉選單，支援 `google`/`gemini` 共用與「自訂模型 ID…」輸入框）。
- 變更內容：將原本 8 條全寬單列黑條改為 3 個語意分組（「AI 與檢索」「內容與數據」「系統」）與 RWD 卡片網格（`minmax(260px, 1fr)`），每張卡補圖示、說明文字、hover 箭頭與 `focus-visible` 鍵盤焦點。

## 驗收狀態

| Gate | Status | Evidence / revision | Remaining work |
| --- | --- | --- | --- |
| Source and automated checks | pending | 將於 commit 執行完整 `pnpm verify`（含 `astro check` 驗證 `IconName` 型別與 `oxlint`）。 | 待下方結果更新 |
| Interaction | pending | 未於瀏覽器點測各卡片連結與鍵盤 Tab 焦點。 | 合併部署後於 `/admin/settings/site` 實測 |
| Visual review | pending | 依 PR #277 新規則，純 admin 路徑不會觸發前台截圖套件；待部署後目視確認深淺色與窄螢幕排版。 | 合併部署後目視確認 |
| Deployment confirmation | not applicable | 僅開 feature branch PR，由使用者決定 merge。 | 無 |
