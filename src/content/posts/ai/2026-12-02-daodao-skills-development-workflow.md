---
title: "從一句需求到 PM 驗收：用 Skills 串起島島的 AI 開發流程"
date: "2026-12-02"
category: "ai"
type: "deep-dive"
tags: ["ai-agent", "agent-skills", "software-engineering"]
lang: "zh-TW"
description: "用首頁直接打卡的真實案例，介紹 Skills 如何串起需求開卡、隔離開發、審查、部署、PM 交接、正式驗收與回顧。"
tldr: "每個 Skill 定義這一階段該查什麼、交出什麼，以及如何接到下一階段。工程交付也包含準備好 PM 能重播的驗收情境。"
draft: false
---

> :globe: [English version](/posts/ai/2026-12-02-daodao-skills-development-workflow-en)

「登入之後，可不可以直接在首頁打卡？」

這是島島近期一項功能的起點。使用者希望少走一次進入實踐詳情頁的步驟，也希望首頁不要繼續出現已經結束的實踐。

看起來只是多放一顆按鈕，背後卻有不少問題要回答。活動與實踐的結束日不同，要看哪個？同一場活動有多個實踐，要替哪個打卡？送出失敗，剛輸入的文字會不會消失？最後，又由誰確認這些行為真的符合需求？

我們目前用一組 Skills 串起這段工作。Skill 可以理解成 AI 在特定階段使用的工作方法：規定先查什麼、要完成哪些檢核、留下什麼成果，以及何時交給人判斷。從需求整理、建立 Issue、開發、審查，到部署與 PM 驗收，都有對應的入口。

這篇適合已經開始用 AI 開發、卻常在交接時漏掉步驟的團隊。你不需要先熟悉 Skill；只要知道 Issue 是需求卡、PR 是程式變更的審查單，便能跟著這個案例看懂整條流程。下文用現行 Skills 說明各階段的工作，案例則只列有紀錄支持的實際成果；有成果紀錄，不代表能證明當時每個 Skill 都曾被呼叫。

## 先看整條流程

```diagram
title: 從需求到正式驗收
desc: 每階段交出下一步所需的成果；正式驗收不通過時回到工程修正。
caption: 只畫主要路徑；修正與回顧回流見正文。
---
<svg viewBox="0 0 360 448">
<path class="dg-line" d="M 180 88 V 120" marker-end="url(#arrow)"/>
<path class="dg-line" d="M 180 196 V 228" marker-end="url(#arrow)"/>
<path class="dg-line" d="M 180 304 V 336" marker-end="url(#arrow)"/>
<rect class="dg-box" x="20" y="16" width="320" height="72" rx="8"/>
<text class="dg-label" x="180" y="42" text-anchor="middle" dominant-baseline="central">需求與 Issue</text>
<text class="dg-sub" x="180" y="66" text-anchor="middle" dominant-baseline="central">需求範圍、驗收條件</text>
<rect class="dg-box" x="20" y="124" width="320" height="72" rx="8"/>
<text class="dg-label" x="180" y="150" text-anchor="middle" dominant-baseline="central">隔離開發與審查</text>
<text class="dg-sub" x="180" y="174" text-anchor="middle" dominant-baseline="central">程式、測試、PR</text>
<rect class="dg-box" x="20" y="232" width="320" height="72" rx="8"/>
<text class="dg-label" x="180" y="258" text-anchor="middle" dominant-baseline="central">部署與工程交接</text>
<text class="dg-sub" x="180" y="282" text-anchor="middle" dominant-baseline="central">dev 實跑、PM 資料</text>
<rect class="dg-box" x="20" y="340" width="320" height="72" rx="8"/>
<text class="dg-label" x="180" y="366" text-anchor="middle" dominant-baseline="central">正式 PM 驗收</text>
<text class="dg-sub" x="180" y="390" text-anchor="middle" dominant-baseline="central">PASS / FAIL / BLOCKED</text>
</svg>
```


流程中的交付成果可以這樣回查：

| 階段 | 主要 Skill | 交給下一步的成果 | 人需要確認什麼 |
|---|---|---|---|
| 需求與開卡 | [`draft-prd`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/draft-prd/SKILL.md)、[`request-feature`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/request-feature/SKILL.md) | 需求範圍、驗收條件、未決事項及 Issue | 原意、產品取捨與開卡授權 |
| 規劃與開發 | [`develop`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/develop/SKILL.md) | 隔離工作區、task.md、實作與設計理由 | 新增或變更的產品規則 |
| 驗證與提交 | [`verify-product`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/verify-product/SKILL.md)、[`check-commit`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/check-commit/SKILL.md)、[`format-commit`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/format-commit/SKILL.md) | 操作證據、測試結果與提交說明 | 檢核成果與提交授權 |
| 審查與 PR | [`review-change`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/review-change/SKILL.md)、[`collect-pr-feedback`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/collect-pr-feedback/SKILL.md) | 規格審查、變更審查與 CI 結果 | 風險、未決項與合併授權 |
| 部署與交驗 | [`verify-deploy`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/verify-deploy/SKILL.md) | 部署版本、冒煙結果、可重播的 PM 交接 | 剩餘限制與需決策事項 |
| 正式驗收 | [`test-acceptance`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/test-acceptance/SKILL.md) | 原始驗收條件逐項結果與截圖 | 啟動驗收及需要人的產品判斷 |
| 狀態與改善 | [`move-board-card`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/move-board-card/SKILL.md)、[`prevent-repeat-failures`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/prevent-repeat-failures/SKILL.md) | 狀態回讀、未解風險與改善紀錄 | 跨範圍改善及額外授權 |

這些是各階段常用的入口；Skill 會按任務引用其他檢核，不是只做表內列出的工作。人已確認的事項與授權會沿用，不需要每個階段重新核准一次。

## 1. 需求還沒變成 Issue，就先查產品現況

收到想法、規格文件或原型時，會先透過 [`draft-prd`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/draft-prd/SKILL.md) 整理需求。已有確認過的 PRD 或 FRD，就沿用並補足缺項，不必重寫一份。需要釐清現有產品行為時，由 [`check-product-status`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/check-product-status/SKILL.md) 查核程式與既有證據。

AI 要先確認現在做得到什麼、缺的是什麼，以及哪些地方仍需產品決策。能從程式與資料查明的技術問題，先自行調查；需要人回答的，集中在真正影響需求的取捨。

以 [首頁打卡需求 #569](https://github.com/daodaoedu/daodao/issues/569) 為例，原本已有實踐日期的顯示規則，也有打卡表單的背景規格。新需求增加的是「首頁直接打卡」，以及燈塔場次與個人實踐、挑戰採用不同日期來源。這些差異需要明確寫出來，避免把既有功能與新工作混在一起。

## 2. 用 request-feature 把需求變成能驗收的 Issue

建立需求卡使用 [`request-feature`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/request-feature/SKILL.md)。如果是違反既有規格的異常，則走 [`report-bug`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/report-bug/SKILL.md)；已確認的大計畫需要批次拆卡，才走 [`break-down-plan`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/break-down-plan/SKILL.md)。它們依問題類型分流，並非每個功能都要依序執行。

[`request-feature`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/request-feature/SKILL.md) 會引導 AI 查重、確認涉及的專案與程式位置、整理範圍與驗收條件，並依授權建立 Issue、掛上 Planning board，再讀回確認結果。

這次的 #569 有六項驗收條件，涵蓋直接開啟表單、日期來源、同場次多個實踐、成功與失敗，以及手機與桌面的操作。

例如，同一場次有多個實踐時，只提供一個明確入口；未來才開始的實踐不能搶走目前的打卡目標。這就把「方便打卡」轉成可以實際檢查的行為。

原型另外改到了場次成員頁，但這部分尚未確認，因此沒有直接納入本次必驗範圍。首頁隱藏過期入口，也不代表後端已禁止期外打卡；後端期限防護同樣不在這張卡的確認範圍。Issue 記下這些界線，成為後續開發和驗收的共同依據。

## 3. 用 develop 接手任務，在隔離工作區開發

開始開發時，使用 [`develop`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/develop/SKILL.md)。它依任務狀態區分開工、實作、驗證、發 PR 與收尾，讓接手者知道目前該從哪裡繼續。

每張 Issue 有獨立工作區與 `task.md`，保存需求基準、涉及專案、實作範圍、進度、驗證結果及未解事項。跨前後端的工作分別在對應專案處理，保留其他任務的修改。

首頁打卡的原型使用合成資料。正式開發查核後發現，首頁 API 還缺少場次關聯、起訖日與挑戰識別。因此，後端先補欄位，前端再同步型別，根據正式資料決定顯示項目與打卡目標。

這個例子也說明，原型能幫助確認互動，但接上真實資料的方案仍需工程查核。

## 4. 驗證既包含邏輯測試，也包含實際產品操作

[`develop`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/develop/SKILL.md) 的驗證階段要求依需求檢查行為。需要完整操作產品旅程時，可由 [`verify-product`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/verify-product/SKILL.md) 承接。

這次把日期與實踐選擇規則抽成可測試的邏輯，涵蓋開始前、首日、末日、結束後，以及同場次多筆實踐與未來實踐的選擇。

接著在本機連接真正的前端、後端與測試資料庫，從首頁打開表單，確認表單與送出請求指向同一個實踐。成功後重新整理，並回讀資料，確認紀錄真的新增。拒絕案例則檢查錯誤訊息與表單內容保留。

版面也檢查繁中、英文及不同寬度。這些證據一起留下，供審查與之後的部署驗證使用。

## 5. 提交與審查各有 Skill，也各有確認點

準備提交程式時，先用 [`check-commit`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/check-commit/SKILL.md) 跑適用的格式、靜態分析與行為驗證，再用 [`format-commit`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/format-commit/SKILL.md) 根據實際變更整理 Why／How，經使用者確認後提交。

變更審查由 [`review-change`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/review-change/SKILL.md) 引導。AI 查核變更與審查發現，完成授權範圍內的修訂，再交人審核成果。推送前是否執行 review，依專案的確認流程處理。

PR 建立後，[`collect-pr-feedback`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/collect-pr-feedback/SKILL.md) 收集 CI、reviewer 與其他檢查結果，對照當前程式判斷哪些是缺陷、哪些需要產品決策、哪些證據不足。模型或工具提出問題後，仍要查證，不能只因為它提出了就修改。

現行 `develop` 在發 PR 前還要求獨立規格審查：讓不帶開發對話的新 agent，依固定版本的需求、決策、限制與 diff 逐項核對。它檢查「需求有沒有真的做到」，與找程式缺陷的變更審查互相補足。

#569 的紀錄包含多引擎審查、修正、CI 檢查，以及後續合併衝突的處理；也明列當時未做獨立規格審查。這是案例執行紀錄的缺口，不能當作現行流程已完整執行。

## 6. 合併後用 verify-deploy 確認部署，也準備交驗

PR 合併後，進入 [`verify-deploy`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/verify-deploy/SKILL.md)。它要確認合併版本、目標環境與部署結果，再在部署後的環境重跑核心旅程。

首頁打卡涉及前後端相依，先部署提供欄位的後端，再部署使用欄位的前端。工程在 dev 測試環境實際打卡，確認請求成功、重新整理後天數增加，並回讀新增紀錄。初次冒煙時，帳號還沒有涵蓋所有日期與多實踐情境；這些資料在正式交接時補齊。

但這個 Skill 的工作還包含 PM 交接。依目前規範，工程要準備指定帳號與角色、資料、入口、逐項步驟及預期結果，也要寫明清理或重跑方式。接著用指定 PM 測試帳號重播，還原並保留驗收起點，再檢查交接內容。

這裡的工程重播，是確認交接真的能執行；正式 PM 驗收仍是下一階段的獨立結果。

## 7. 用 test-acceptance 執行正式 PM 驗收

進入 Planning board 的 Acceptance 後，使用者可以要求 AI 透過 [`test-acceptance`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/test-acceptance/SKILL.md) 代 PM 執行驗收。AI 先確認卡片資格、最新有效的請驗收留言、環境、指定帳號與角色，以及必要資料是否就緒。

正式驗收使用指定 Google 測試帳號登入產品，發布報告時核對 PM 的 GitHub 身分；不能用工程的 dev-login 重播結果代替。AI 依原始驗收條件操作、記錄截圖與結果，涉及新增需求或產品取捨時再交人決定。工程已有的測試與回讀證據，則放在工程證據區。

結果分成三種：

- PASS：必要驗收條件完整通過，完成報告與關卡檢查後關閉 Issue，確認 board 到 Done。
- FAIL：實際行為違反驗收條件，附證據交回工程，卡片移到 Need Fix。
- BLOCKED：缺帳號、資料、步驟或必要工具能力，保留 Acceptance 並標示受阻，說明恢復驗收需要什麼。

這讓「產品有問題」與「目前無法完成測試」可以分開處理。PM 在 dev 看不出差別的工程卡，則依 `acceptance:engineering` 規則走工程驗收，不硬套 PM 路徑。

## 8. move-board-card 管狀態，回顧把經驗帶回前面

各階段透過 [`move-board-card`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/move-board-card/SKILL.md) 的規則管理 Planning 狀態。狀態需要對應真實交付證據，合併之後仍要確認部署與驗收。

每次階段交接也要承接前一步的未解風險，記錄檢查與短回顧。需要跨階段改善時，由 [`prevent-repeat-failures`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/prevent-repeat-failures/SKILL.md) 查原因、確認已有防線，選擇最早能預防或攔截問題的位置，再驗證改善是否有效。

例如，若驗收缺測試資料，就要查資料準備與交接檢查在哪裡漏掉；若已有規則卻沒有執行，就應查實際入口與接入方式。寫進 Skill、工具已實作、客戶端已啟用，以及這次真的執行過，必須分別確認。

## 案例如何走到正式驗收通過

首次交付時，工程已完成部署與冒煙，卻還沒有準備好完整的 PM 操作步驟與資料。[PM 回覆](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7346825288)要求補齊日期邊界、挑戰、同場次多個實踐，以及成功與拒絕案例。

接著，工程發布[正式請驗收交接](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7348380439)，附上指定帳號、操作步驟、預期畫面與尺寸。資料以驗收日為基準，做出開始前、首日、末日與結束後的對照，並準備重設方式。工程先用指定帳號重播，還原打卡數，再保留起點給正式驗收。

日期資料也決定了操作順序。這組邊界資料指定在 12 月 3 日驗收；[前一天的實測](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7349630239)先確認能獨立判定的入口、表單、拒絕與版面，將首次成功打卡留到隔天。這樣才能看到「進行第一次打卡」變成新增紀錄後的進度，而不會先消耗起點。

[12 月 3 日的正式報告](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7364185930)記錄所有必要驗收條件 PASS，包含日期邊界、正確打卡目標、成功後重新整理仍可見，以及拒絕時保留輸入。Issue 隨後關閉。測試留下的成功打卡依交接保留給工程清理；驗收通過不代表資料清理也已完成。

這個案例的重點，在於初次交接不足時保留缺項，補齊資料後再讓正式驗收完成。需求、工程重播與 PM 結果各有證據，下一個人才能接著判斷，而不用從頭猜測。

## prevent-repeat-failures 與 pstack 的關係

這段流程參考了 [pstack](/posts/ai/2026-10-16-pstack-cursor-agent-skills-guide) 的方法。島島的防錯文件明列來源，包括 [`correct`](https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md)、[把教訓編進結構](https://github.com/cursor/plugins/blob/main/pstack/skills/principle-encode-lessons-in-structure/SKILL.md)，以及 [`reflect` 的持久教訓篩選與去重](https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/SKILL.md)。Skill 行為驗證也參考其 eval 與 authoring 方法。

實際採用的重點是：發現問題後，找出最早能處理它的位置，把教訓轉成可檢查的結構，並用反例確認防線有效。例如缺少 PM 日期資料，可以檢查交驗前是否已準備並重播必要情境；如果規則早就存在，就查執行入口為什麼漏掉。

島島將這些方法接到自己的需求與交付流程，保留原本的發布授權、資料保護與 PM 驗收規則。Skill 測試則要求在適用情況下，用隔離情境與獨立評審核對行為。文件有寫、工具有做、實際已接入，仍要分別確認。

## 想採用時，先從一張需求卡開始

挑一個近期功能，在 Issue 寫清楚使用者要完成什麼，以及可觀察的驗收條件。接著為需求、開發、交驗、正式驗收各定一個入口，寫下這一步必須留下的成果與下一步的接手條件。

例如可以給 AI 一段明確的任務：

> 請依 develop 接手這張 Issue，先核對原始驗收條件與既有任務，建立隔離工作區，把未決事項與驗證證據記進 task.md。尚未取得的提交與發布授權，依專案流程確認。

當任務跨角色、跨專案，或常常需要另一個人接手，這種做法尤其有用。小型的一次性修改可以縮短紀錄，但仍需交代改了什麼、如何確認，以及下一步是否具備執行條件。

## 更新紀錄

- 2026-12-05：補齊正式交接至 PM PASS 的案例、Skills 交付對照與人／AI 分工，同步功能範圍限制並修正 pstack 來源連結。

## 參考資料

- [需求與驗收契約 #569](https://github.com/daodaoedu/daodao/issues/569)
- [本機驗證與 PR 交付](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7196659536)
- [dev 部署與工程冒煙](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7313504240)
- [PM 指出的交接缺項](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7346825288)

- [正式請驗收交接](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7348380439)
- [分輪驗收進度](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7349630239)
- [正式 PM 驗收 PASS](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7364185930)
- [AI 檢核與人工審核共用流程](https://github.com/daodaoedu/daodao/blob/main/plugin/docs/ai-human-review-workflow.md)
- [需求到驗收的防錯方法與來源](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/prevent-repeat-failures/references/lifecycle-gates.md)
