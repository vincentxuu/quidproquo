# evidence：infographic-our-world-in-data（2026-12-11 查）

## 授權變更（一手：GitHub）
- `gh api repos/owid/owid-grapher/commits?path=LICENSE.md`：
  - e97237b112 2016-04-21 Jaiden Mispy「Add MIT license」
  - 01e011974e 2022-10-24 ikesau「update license to MIT」
  - 52e8bf83b2 2024-06-18 Ike Saunders「update LICENSE.md copyright date from 2022 to 2024」
  - **d692b048c2 2026-05-12T20:47:44Z Daniel Bachler「switch to proprietary licence and add contributor agreement」**（作者檔 company=@owid）
  - 77451b6738 2026-05-13 「fix link target」
- PR #6403「Switch from MIT to custom transparent license」：開 2026-04-24，**merged 2026-05-13T17:29:29Z**，18 檔。PR body 原文：「This PR switches our license to a bespoke license that leaves the code open for transparency reasons but does not allow arbitrary re-use. We intend to grant rights to projects that are interested in re-using our code, but we want to have better visibility and reserve the right to reject re-use scenarios that are not in line with our mission.」→ 唯一找得到的官方理由。
- commit 訊息：view-only proprietary licence、requires prior written permission for any use beyond viewing/studying；Contributor Assignment Agreement 依 Harmony HA-CAA-I 1.0 改英國法，「still pending final legal review」；LICENSE.md 保留 MIT 歷史說明（MIT irrevocable for prior versions）。
- 現行 LICENSE.md：Copyright 2026 Global Change Data Lab（charity no. 1186433）；「made publicly available for transparency and educational reference. You may view and study…you may not copy, modify, distribute, sublicense, adapt, or otherwise use any part of this codebase…」；聯絡 licensing@ourworldindata.org；舊版 MIT 對先前版本不可撤回。
- CONTRIBUTOR_AGREEMENT.md 現行仍標「Status: draft pending review」；2.1 把貢獻著作權轉讓給 GCDL。
- CONTRIBUTING.md：「As of May 2026, this repository is no longer licensed under the MIT licence.」CLA bot 未簽不能合併。
- README 刪掉「You are still very welcome to reuse and adapt any of our code」，新增「It is no longer available under the MIT licence.」
- SiteFooter：「Tools and software we develop are open source under the MIT license」→「publicly available for transparency and educational reference under a custom license. Re-use requires permission.」圖、文、資料仍 CC BY。
- FAQ（ourworldindata.org/faqs，curl 2026-12-11）：「The Grapher's source code is available on GitHub for transparency and educational reference… not freely licensed for reuse without permission」；圖表可免許可重用（CC BY，需引用）；有 Chart Data API。
- docs.owid.io/projects/grapher/：`@ourworldindata/grapher` 發在 OWID 私有 registry（packages.owid.io），proprietary license，需 auth token「not generally available at the moment」。npm 公開 registry 查無此套件。
- 對照：2023-10-18〈Redesigning our interactive data visualizations〉（Boukarim、Swinehart、Mersmann）：「Reusability is at the core of our Grapher tool… the Grapher is open-source… published under the MIT license.」（Groundlane web_fetch 全文）
- 外部報導或討論：firecrawl search、Groundlane search 都只找到 repo 本身；HN Algolia 查詢失敗（回非 JSON）。正文不寫「社群反應」。

## Grapher 規格（一手）
- life-expectancy.config.json（本資料夾快照，curl 2026-12-11）：$schema grapher-schema.012、dimensions [{property:y, variableId:1118466}]、map.colorScale binningStrategy manual、customNumericValues [45..80,-1]、map.timeTolerance 10、selectedEntityNames 6 個、yAxis.min 0、version 66、無 chartTypes（schema default ['LineChart','DiscreteBar']）。
- schema 012：頂層 64 個屬性；chartTypes enum 10 種；map.timeTolerance 說明「If data points are missing for a time point, a match is accepted if it lies within the specified time period」；binningStrategy enum 含 manual/auto/log-*/equalSizeBins-*。
- docs chart-config：config 是 GrapherInterface，「the same format OWID stores for every chart on the site」；persisted config 需 $schema 與 dimensions。
- docs 首頁：「A chart is a JSON config (title, chart type, selected entities, …) plus the tabular data it renders」
- Chart API（docs.owid.io/projects/etl/api/chart-api/）：.csv、.metadata.json、.zip、.config.json；License CC BY 4.0。
- api.ourworldindata.org/v1/indicators/1118466.data.json：keys values/years/entities，21,565 筆；metadata：Period life expectancy at birth，unit years，timespan 1543-2023。
- life-expectancy.csv 台灣列：1950 56.59 → 2010 79.04（只作示範，正文未用數字）。

## 流程（一手：ETL docs）
- Update charts guide：Indicator Upgrader 把舊資料集指標對到新資料集，「changes the variableId and the version fields from the chart config」；Chart diff 比較 staging 與正式站，「To detect these changes, we compare the chart config JSON files.」
- AI workflow guide：用 Claude Code 做 ETL；「A typical, and well supported, task includes updating an existing dataset」；不要跳過 make check。

## 組織
- about：OWID＝牛津大學研究者（Oxford Martin Programme on Global Development）＋非營利 Global Change Data Lab（擁有、出版、維護網站與工具）；120+ 主題；over 14,000 interactive charts；圖可 CC BY 重用。
- README 引 Max Roser 2017-10-17 Reddit AMA：手刻 HTML/JS「it took me hours sometimes to built a chart」；四點優點（資料庫整合、自動化一次改全站、風險控管避免外部服務關閉、保持更新）。

## 對照工具
- vega/vega-lite：BSD-3-Clause（gh api）。

## 工具降級
- Groundlane web_fetch：redesign 頁成功；docs.owid.io 與 faqs 兩次 300s 逾時 → 改 curl 直接抓（公開頁）。
