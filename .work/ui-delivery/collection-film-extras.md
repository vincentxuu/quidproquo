# UI delivery record — 收藏館新增金句／名場面／電影配樂

## Scope and design

- Task / source revision: `feature/collection` @ `5fff93cf1`（由 origin/main fast-forward）；需求為補三部電影、排球少年與兩版《鋼之鍊金術師》的金句、名場面、最愛場景、配樂，並新增《讓子彈飛》與兩版鋼鍊。每則附上可點來源連結。
- Design source and controls reused: 沿用 `.work-band` / `.collection-section-header` / `.work-scenes` / `.work-spoiler` / `.soundtrack` / `.theme-list` 既有樣式與 `src/styles/tokens.css`；新區塊只用既有設計 token。無新互動控制項。
- Tool restrictions: 本環境未提供瀏覽器工具；視覺與互動驗收標為 pending，不以 build 成功代替。
- 消費者盤點：`src/pages/collection/[slug].astro`（唯一作品頁模板）、`src/lib/collection.ts`（型別與資料存取）、`src/data/media-collection.json`（手填欄位）、`src/data/media-collection.meta.json`（腳本產生，勿手改）、`src/styles/collection.css`；無 `/en/collection`。

| Screen / consumer | Relevant state or flow | Viewport / theme | Expected outcome |
|---|---|---|---|
| `/collection/[slug]`（有金句／名場面／配樂的作品） | 資料齊全；含 spoiler 摺疊 | 桌面 + 窄螢幕、深/淺色 | 三個新區塊依序出現；雷的內容需點開；曲目可收合 |
| `/collection/[slug]`（其他作品） | 新欄位空/undefined | 同上 | 不出現空區塊、不影響既有排版 |
| `/collection` 與 `/collection?type=film` | 新增一部作品 | 同上 | 卡片、類型排序、上下部連結正常 |

## Evidence

| Gate | Status | Evidence / revision | Remaining work |
|---|---|---|---|
| Source and automated checks | pass | `pnpm verify` 全綠（含 astro check / oxlint / check:tw / references / skills-sync）；`pnpm build` 成功；`node -e` 解析 `dist/client/collection/*/index.html`：pacific-rim 與 let-the-bullets-fly 區塊為 角色與演員→最愛場景→名場面→金句→主題曲，quotes 5/6、source 連結 10/11、spoiler details 3/3；haikyu 有名場面 4、金句 5；ace-of-diamond 只出現 主題曲（無空區塊）；兩版鋼鍊各有 5/6 句、2 處 spoiler、10/11 個來源連結、OP/ED 曲目；標籤為 配樂／主題曲／OP／ED | 無 |

因日期前進，`check:course-videos` 的兩篇 CS329Z Lecture 11 查核日期過期；已回官方 Logistics 頁確認錄影仍需 Canvas 登入，更新中英版查核日期與更新紀錄後全站 verify 轉綠（與本 UI 變更無關的既有時間性問題）。
| Interaction | pending | 靜態 HTML 已確認 `<details class="work-spoiler">`、`theme-more` 收合結構存在 | 需實際瀏覽器點開 spoiler 與曲目收合、鍵盤 Tab/Enter |
| Visual review | pending | 本環境無瀏覽器工具，未截圖 | 待 reviewer 以桌面/窄螢幕與深淺色檢查排版、換行與 focus ring |
| Deployment confirmation | not applicable | 本次不 deploy；UI 變更需走 feature branch PR，merge 由使用者決定 | — |

## Review findings

- CSS reachability：新 class `.work-quotes` / `.work-quote` / `.work-quote-text` / `.work-source` / `.work-scenes--famous` 皆有对应规则；窄螢幕 `@media` 已加單欄版；沿用 `:focus-visible` 全域 outline。
- 共用消費者：`getCollection()` 回傳的 8 部作品只讀取新欄位，未填的作品以 `?? []` 處理；build 驗證 ace-of-diamond 未出現空區塊。
- 狀態：主觀內容有 `spoiler` 的 3 處都包在 `<details>`，來源連結也在 details 內，不會提前洩漏；金句／名場面無資料時整段不渲染。
- 資料保存：客觀資料由 `scripts/collection-posters.mjs` 與 `scripts/collection-meta.mjs` 產生（TMDB id 51533，poster/backdrop/cast 8 位）；`media-collection.meta.json` 未手改。既有作品的 scored/排序不受影響。
- CI 阻礙：PR #250 的 required visual job 因無關的 `tests/visual/personal-vocabulary.spec.ts` 失敗——`getByRole('dialog')` 在 CI 抓到兩個 dialog（strict mode violation）。授權後把兩處改為精確定位 `#vocabulary-capture-dialog`；本機 `pnpm exec playwright test tests/visual/personal-vocabulary.spec.ts` 4/4 通過，`pnpm verify` 全綠。
- 例外：無。

## Delivery decision

- Ready stages and supporting evidence: 來源／自動化檢查通過，靜態渲染結構已核對。
- Pending acceptance / owner: 視覺與互動由使用者或指定 reviewer 驗收；未取得前不宣稱 UI 已驗收。
- Published revision, if authorized: 無（feature branch，未合併／未部署）。
