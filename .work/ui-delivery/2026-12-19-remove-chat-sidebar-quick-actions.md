# UI delivery record

## Scope and design

- Task / source revision: 移除文章頁右下角 `ChatSidebar` 快捷提問浮動按鈕（`重點摘要` / `相關文章`），並將 `scroll-top` 對齊至 `Ask AI` 膠囊上方（base revision `943390a20` / `origin/main`，branch `ui/remove-chat-sidebar-quick-actions`）。
- Design source and controls reused: 沿用 [chat.css](../../src/styles/chat.css) 既有 `.chat-sidebar-trigger` 與 [PostLayout.astro](../../src/layouts/PostLayout.astro) 既有 `.scroll-top` 元件與 tokens；打開側欄後的預設建議問題仍由 [ChatWidget.tsx](../../src/components/Chat/ChatWidget.tsx) 提供。
- Tool restrictions: 本次未執行瀏覽器視覺測試（`pnpm test:visual` 需另起瀏覽器／dev server，待使用者確認是否執行或於 PR CI 執行）。

| Screen / consumer | Relevant state or flow | Viewport / theme | Expected outcome |
| --- | --- | --- | --- |
| 文章頁（zh-TW / en，`PostLayout.astro` + `ChatSidebar.tsx`） | 側欄關閉 | `< 1140px`、`>= 1140px`；深淺色 | 不再顯示 `重點摘要` / `相關文章`；`Ask AI` 與上方 `scroll-top` 右緣對齊（桌面 `1.25rem` / `bottom: 4rem`、窄螢幕 `1rem` / `bottom: 3.75rem`），無重疊 |
| 文章頁（zh-TW / en，`PostLayout.astro` + `ChatSidebar.tsx`） | 側欄開啟 | `< 1140px`、`>= 1140px`；深淺色 | 桌面 `scroll-top` 讓位至側欄左側（`right: calc(var(--ask-ai-sidebar-width) + var(--page-gutter, 1.5rem))`）；窄螢幕隱藏 `scroll-top`；側欄內仍保留文章建議問題 |
| 影片＋投影片並排模式（`videoChapters.css`） | `html.has-docked-slides`（`>= 1000px`） | 桌面；深淺色 | 移除不存在的 `.chat-sidebar-quick-actions` selector，維持隱藏 `.scroll-top` |
| 非文章頁（`ChatFloating.tsx`） | 未掛載 `.chat-sidebar-trigger` | 桌面 / 窄螢幕；深淺色 | `scroll-top` 維持 `PostLayout.astro` 原座標（`bottom: 5.5rem; right: 1.5rem`），不受影響 |

## Evidence

Use pass / fail / pending / not applicable. Attach commands, artifacts, or observations; explain pending and inapplicable items. Never include secrets or private session tokens.

| Gate | Status | Evidence / revision | Remaining work |
| --- | --- | --- | --- |
| Source and automated checks | pass | `pnpm lint`（0 errors/warnings）、`pnpm check:chat-style`（0 blocking）、`vitest run src/components/Chat/`（46/46 pass）、`node --test scripts/ui-change-scope.test.mjs`（3/3 pass）、`pnpm exec astro check`（1209 files: 0 errors, 0 warnings, 82 pre-existing hints）；`rg` 確認無殘留 `.chat-sidebar-quick-actions` / `chat.sidebar.q.*` 引用。 | 無（本機未執行全站 `pnpm verify`，因工作區另有其他未提交變更） |
| Interaction | pending | 尚未以瀏覽器實測點擊 `Ask AI` 開關、焦點回復與側欄內建議問題。 | 需於瀏覽器或 PR CI `visual` job 驗證 |
| Visual review | pending | 未執行 `pnpm test:visual` / `pnpm test:visual:screenshots`。 | 需確認深淺色與 `<1140px` / `>=1140px` 畫面（`scroll-top` 與 `Ask AI` 實際間距與對齊） |
| Deployment confirmation | not applicable | 未 commit / push / deploy；工作區另有其他未提交變更，已保持原狀。 | 依專案規則，UI 變更建議開 feature branch 發 PR 跑 CI 後再 merge |

## Review findings

- **重複入口確認**：`ChatWidget.tsx`（L410–414）在開啟側欄且尚無對話時已提供文章建議問題（`chat.page.q.summary`、`chat.page.q.term` / `chat.page.q.audience`、`chat.page.q.related`），移除外部按鈕不影響功能。
- **CSS reachability 與殘留清理**：移除 `ChatSidebar.tsx` 的 `pendingMessage` state、`sendQuick`、`SummaryIcon`、`RelatedIcon` 與 DOM（`ChatWidget` 的 `pendingMessage` prop 仍由 `InlineAsk.tsx` 使用，予以保留）；移除 `chat.css` 兩處重複的 `.chat-sidebar-quick-actions` 規則與 `body:has(.chat-sidebar-quick-actions) .scroll-top`；移除 `videoChapters.css` 的 `.chat-sidebar-quick-actions` selector；移除 `src/i18n/chat.ts` 中中英文已無引用的 `chat.sidebar.q.summary` / `terms` / `related`。
- **對齊與間距**：`chat-sidebar-trigger` 高約 `32px`（`padding: 0.5rem 0.9rem` + `14px` icon + `2px` border），調整後桌面 `.scroll-top` 設 `right: 1.25rem; bottom: 4rem`（間距約 `12px`），窄螢幕設 `right: 1rem; bottom: 3.75rem`（間距約 `12px`）。
- **既有視覺測試相容性**：保留 `chat.sidebar.open` 為 `'✦ Ask AI'`，避免破壞 `tests/visual/three-column.spec.ts` 以 `name: '✦ Ask AI'` 查詢觸發鈕的斷言。

## Delivery decision

- Ready stages and supporting evidence: 程式與樣式靜態檢查全數通過（`lint`、`check:chat-style`、`vitest`、`ui-change-scope`、`astro check`）。
- Pending acceptance / owner: 瀏覽器互動與視覺驗收（桌面／窄螢幕、深淺色、`scroll-top` 與 `Ask AI` 間距、影片並排模式）待使用者或 PR CI 執行。
- Published revision, if authorized: 未發佈。
