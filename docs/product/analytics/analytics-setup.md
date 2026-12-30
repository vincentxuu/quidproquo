# 讀者分析設定手冊

全站公開頁用四個工具收讀者數據，後台 `/admin/settings/site/analytics` 顯示摘要與每篇文章的數字。程式預設全部關閉，每個工具各自開。

隱私：GA4、Clarity、PostHog 會在讀者瀏覽器設第三方或第一方追蹤 cookie 並把行為資料送到該服務；站主決定直接載入、不放 cookie 同意橫幅。Cloudflare Web Analytics 不設 cookie。

## 運作方式

- **前台腳本**：flag 為 `"true"` 且公開 ID 非空才會輸出（`src/lib/analytics/config.ts` 的 `clientAnalyticsConfig`）。公開頁在 build 時預先產生，flag 與 ID 從 `wrangler.jsonc` 的 `vars` 在 build 時讀：**改完要重新部署才生效**，只在 Cloudflare 後台改 vars 不會反映到前台。
- **不載入的情況**：dev server、正式網域（`quidproquo.cc`、`www.quidproquo.cc`）以外的主機（preview、本機、CI）、`/admin`、`/login`、`/auth`、`/account`、`/vocabulary`、`/shared`（網址含分享 token）、`/dev`。
- **後台拉數字**：要公開 ID 加上 secret 都在才會呼叫該工具 API；缺什麼後台會列出名稱。結果存在 `RATE` KV（key 前綴 `analytics:`）快取 1 小時。
- **Clarity**：Data Export API 一天只給 10 次、資料列沒有日期，所以由每日 cron `0 3 * * *`（UTC）拉一次前 24 小時的資料存成當日快照（保留 400 天），後台只讀快照，不直接呼叫 Clarity。設定後隔天才有第一筆。
- **CSP**：站上目前沒有設 Content-Security-Policy。日後若加 CSP，要放行 `www.googletagmanager.com`、`*.google-analytics.com`、`www.clarity.ms`、`*.clarity.ms`、PostHog 的 ingest 與 assets 網域。

secret 一律用 `wrangler secret put <名稱>`，不寫進任何檔案；本機開發放 `.dev.vars`（不 commit）。

## 1. Cloudflare Web Analytics（已在收，只差後台）

1. 取得 site tag：用 API `GET /accounts/{account_id}/rum/site_info/list` 找 quidproquo.cc 那筆的 `site_tag`（Cloudflare 後台 Web Analytics 點進網站時，網址通常也帶著它）。
2. My Profile → API Tokens → Create Token，權限只給 **Account Analytics: Read**，範圍限這個帳號。
3. `wrangler.jsonc` vars：`ANALYTICS_CF_ACCOUNT_ID`（帳號 ID，與檔頭 `account_id` 相同）、`ANALYTICS_CF_SITE_TAG`。
4. `wrangler secret put CF_ANALYTICS_API_TOKEN`。

## 2. Google Analytics 4

1. analytics.google.com 建立帳戶與資源（property），新增「網站」資料串流 `https://quidproquo.cc`。
2. 資料串流詳細資料的評估 ID（`G-` 開頭）→ `ANALYTICS_GA_MEASUREMENT_ID`；管理 → 資源設定的資源 ID（純數字）→ `ANALYTICS_GA_PROPERTY_ID`。
3. 後台拉數字：Google Cloud Console 建專案 → 啟用 **Google Analytics Data API** → 建 service account → 新增 JSON 金鑰。GA 管理 → 資源存取權管理，把 service account 的 email 加成「檢視者」。
4. `wrangler secret put GA_SERVICE_ACCOUNT_JSON < key.json`，存完刪掉本機 key.json。
5. `ANALYTICS_GA_ENABLED` 改 `"true"`，部署。

## 3. Microsoft Clarity

1. clarity.microsoft.com 新增專案，網址填 `https://quidproquo.cc`。
2. Settings → Overview 的 Project ID → `ANALYTICS_CLARITY_PROJECT_ID`。
3. 後台快照：Settings → Data Export → Generate new API token（只有專案管理員能產）→ `wrangler secret put CLARITY_API_TOKEN`。
4. `ANALYTICS_CLARITY_ENABLED` 改 `"true"`，部署。熱圖與錄影在 Clarity 自己的後台看。

## 4. PostHog

1. 註冊 PostHog（選 US 或 EU 區），建立專案。
2. Project settings 的 Project API key（`phc_` 開頭，公開值）→ `ANALYTICS_POSTHOG_PROJECT_KEY`；ingest 網域 → `ANALYTICS_POSTHOG_INGEST_HOST`（US `https://us.i.posthog.com`，EU `https://eu.i.posthog.com`）。
3. 後台拉數字：Project ID（數字）→ `ANALYTICS_POSTHOG_PROJECT_ID`；App 網域 → `ANALYTICS_POSTHOG_API_HOST`（US `https://us.posthog.com`，EU `https://eu.posthog.com`，跟 ingest 網域不同）。個人設定 → Personal API keys 建一把只給 **Query: Read** 的 key → `wrangler secret put POSTHOG_PERSONAL_API_KEY`。
4. `ANALYTICS_POSTHOG_ENABLED` 改 `"true"`，部署。錄影預設關（Clarity 已有錄影）；要開把 `ANALYTICS_POSTHOG_SESSION_RECORDING` 改 `"true"`，並在 PostHog 專案設定開 session replay。

## 變數總表

| 名稱 | 種類 | 用途 |
|---|---|---|
| `ANALYTICS_GA_ENABLED` | var（flag） | GA4 前台腳本 |
| `ANALYTICS_GA_MEASUREMENT_ID` | var | gtag.js 評估 ID |
| `ANALYTICS_GA_PROPERTY_ID` | var | Data API 資源 ID |
| `GA_SERVICE_ACCOUNT_JSON` | secret | Data API 憑證 |
| `ANALYTICS_CLARITY_ENABLED` | var（flag） | Clarity 前台腳本 |
| `ANALYTICS_CLARITY_PROJECT_ID` | var | Clarity 專案 |
| `CLARITY_API_TOKEN` | secret | 每日快照 |
| `ANALYTICS_POSTHOG_ENABLED` | var（flag） | PostHog 前台腳本 |
| `ANALYTICS_POSTHOG_SESSION_RECORDING` | var（flag） | PostHog 錄影，預設關 |
| `ANALYTICS_POSTHOG_PROJECT_KEY` | var | 前台 project key |
| `ANALYTICS_POSTHOG_INGEST_HOST` | var | 前台送資料的網域 |
| `ANALYTICS_POSTHOG_PROJECT_ID` | var | Query API 專案 |
| `ANALYTICS_POSTHOG_API_HOST` | var | Query API 網域 |
| `POSTHOG_PERSONAL_API_KEY` | secret | Query API 憑證 |
| `ANALYTICS_CF_ACCOUNT_ID` | var | GraphQL 帳號 |
| `ANALYTICS_CF_SITE_TAG` | var | Web Analytics 網站 |
| `CF_ANALYTICS_API_TOKEN` | secret | GraphQL 憑證 |
