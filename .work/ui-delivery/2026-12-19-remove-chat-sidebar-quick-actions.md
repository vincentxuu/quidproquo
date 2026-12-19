# UI delivery record

## Scope and design

- Task / source revision: 移除文章頁右下角 `ChatSidebar` 快捷提問浮動按鈕後，進一步完成浮動角落整體優化：`scroll-top` 圓形進度環、`1024px → 1140px` 斷點對齊、單一 `#floating-corner` flex 容器（`createPortal`）、統一 `ChatFloating` 與 `ChatSidebar` 觸發鈕樣式與 `title` 提示、移除 `aria-label` 裡的 `✦`、修正 `sessionStorage` 還原閃爍、`⌘/Ctrl + I` 快捷鍵切換，以及文章反白選取浮出「問 AI」膠囊（branch `ui/remove-chat-sidebar-quick-actions`，接續 `0489e1fff`）。
- Design source and controls reused: 沿用 [chat.css](../../src/styles/chat.css) 與 `src/styles/tokens.css` 的既有 `--bg-card`、`--bg-subtle`、`--border`、`--brand-500`、`--shadow-floating`、`--shadow-raised`；共用元件抽至 [floatingCorner.tsx](../../src/components/Chat/floatingCorner.tsx)。
- Tool restrictions: 本次未執行瀏覽器視覺測試（`pnpm test:visual` 需另起瀏覽器／dev server，待 PR CI 或使用者本機驗證）。

| Screen / consumer | Relevant state or flow | Viewport / theme | Expected outcome |
| --- | --- | --- | --- |
| 文章頁（zh-TW / en，`PostLayout.astro` + `ChatSidebar.tsx`） | 側欄關閉 | `< 1140px`、`>= 1140px`；深淺色 | `#floating-corner` 內 `.scroll-top`（`40px` 圓形進度環）位於 `Ask AI` 膠囊上方 `0.75rem`，右緣對齊；無 `✦` 念讀雜訊；`⌘/Ctrl+I` 可切換開啟 |
| 文章頁（zh-TW / en，`PostLayout.astro` + `ChatSidebar.tsx`） | 側欄開啟 / 同頁重整 | `< 1140px`、`>= 1140px`；深淺色 | `sessionStorage` 存 `page.slug`，同頁重整於首繪前套用 `has-chat-sidebar` 無閃爍；切到別篇文章保持關閉；桌面 `.floating-corner` 移至側欄左側、窄螢幕隱藏 `.scroll-top` |
| 文章頁本文區（`.post-main .content`） | 反白選取 `>= 8` 字元 | 桌面 / 窄螢幕；深淺色 | 選取區上方（頂端空間不足時翻至下方）浮出 `.chat-selection-ask`；點擊後帶入引用文字並開啟側欄送出；捲動 / resize / `Esc` 收合 |
| 非文章頁（`ChatFloating.tsx`） | 關閉 / 開啟 / 展開 / 手機輸入框聚焦 | 桌面 / `<= 640px`；深淺色 | 與文章頁共用相同膠囊 trigger 樣式、置於 `#floating-corner`；支援 `⌘/Ctrl+I` 與 `Esc`；保留 `.chat-float-button` / `.is-open` 相容 `EnglishSpeaking.css`；`<= 640px` 聚焦輸入框時隱藏 `.chat-float-button` |
| 影片＋投影片並排模式（`videoChapters.css`） | `html.has-docked-slides`（`>= 1000px`） | 桌面；深淺色 | 維持隱藏 `.scroll-top`；`Ask AI` 保留在右下角 |

## Evidence

Use pass / fail / pending / not applicable. Attach commands, artifacts, or observations; explain pending and inapplicable items. Never include secrets or private session tokens.

| Gate | Status | Evidence / revision | Remaining work |
| --- | --- | --- | --- |
| Source and automated checks | pass | `pnpm lint`（0 errors / 0 warnings）、`pnpm check:chat-style`（0 blocking）、`vitest run src/components/Chat/`（52/52 pass，含新增 `floatingCorner.test.ts` 6 題）、`astro check`（1179 files: 0 errors, 0 warnings；已同步移除 `navigator.platform` deprecated hint）。 | 無（變更位於 `wt-corner-polish`，尚未 commit / push） |
| Interaction | pending | 尚未於瀏覽器實測 `⌘/Ctrl+I`、反白選取「問 AI」帶入引用、同頁重整無閃爍、`ChatFloating` 展開/收合。已補 `chat.spec.ts` 與 `three-column.spec.ts` 邊界斷言確保 `.chat-floating-panel` 不覆蓋關閉鈕、`Ask AI` 貼齊右下角。 | 需於瀏覽器或 PR CI `visual` job 驗證 |
| Visual review | fail → fixing | CI `Screenshot diff`（run `50494383387`）檢視 `visual-diff` artifact 時抓到真實版面 bug：`#floating-corner` 用了 `flex-direction: column-reverse`，但 `#scroll-top` 是 DOM 第一個子元素，頁面頂部隱藏時仍佔用底部 52px，導致 `Ask AI` 被往上推 52px，且開啟 `ChatFloating` 時 `×` 按鈕被 `.chat-floating-panel` 整個蓋住。已改為 `flex-direction: column`、`.scroll-top` 隱藏時加 `visibility: hidden`、`.chat-floating-panel` 底部改 `4.5rem`（`<= 1139px` 為 `4.25rem`）。 | 推上 PR #274 等新 CI 截圖 diff 確認後，再決定是否更新 `-linux` 視覺基線 |
| Deployment confirmation | not applicable | 修正將推送至 `ui/remove-chat-sidebar-quick-actions`（PR #274）。 | 依 PR CI `visual` / `screenshots` 確認後由使用者決定 merge |

## Review findings

- **CSS stacking context**：`#floating-corner` 為 `z-index: 100`，僅透過 `createPortal` 放入 `.scroll-top` 與 trigger 按鈕；`.chat-sidebar-panel`（`z-index: 200`）與 `.chat-floating-panel`（`z-index: 1000`）保留在 portal 外，避免被困在較低 stacking context。
- **`#floating-corner` 排布方向（CI 截圖實測抓到）**：原用 `flex-direction: column-reverse` 會把 DOM 第一個子元素 `#scroll-top` 排在最底部，導致位於頁面頂部時 `Ask AI` 浮在空中 52px、`ChatFloating` 開啟時 `×` 按鈕被 `.chat-floating-panel` 遮住。改回 `flex-direction: column`，讓視覺與 DOM／鍵盤順序一致（上 `#scroll-top`、下 `Ask AI`／`×`），並在隱藏狀態加 `visibility: hidden`。
- **Sibling selector 相容性**：`ChatFloating` 觸發鈕移入 `#floating-corner` 後，原本的 `.chat-floating-panel:has(textarea:focus) ~ .chat-float-button` 不再成立，已改為 `body:has(.chat-floating-panel textarea:focus) .chat-float-button`。
- **External consumer 相容性**：保留 `.chat-float-button` 與 `.is-open` 類別，確保 `EnglishSpeaking.css` 在手機練習頁隱藏按鈕的規則繼續生效。
- **Aria 名稱區隔**：`chat.sidebar.open` 移除了 `✦`（改為 `'Ask AI'`）；`.chat-selection-ask` 使用獨立的 `aria-label`（`問 AI 解釋選取內容` / `Ask AI about selection`），避免英文頁選取文字時與主觸發鈕撞名，也避免破壞 `exact: true` 的既有視覺測試。

## Delivery decision

- Ready stages and supporting evidence: 所有程式與靜態檢查通過（`oxlint`、`check:chat-style`、`vitest`、`astro check`）。
- Pending acceptance / owner: 瀏覽器互動與視覺驗收待使用者或 PR CI 執行。
- Published revision, if authorized: 隨本筆 commit 推送至 `ui/remove-chat-sidebar-quick-actions`（接續 `0489e1fff`）。
