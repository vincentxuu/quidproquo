from pathlib import Path
import hashlib
r=Path('/Users/xiaoxu/Projects/quidproquo'); d=r/'src/content/posts/ai'; stem='2026-12-02-daodao-skills-development-workflow'; work=r/'.work/daodao-skills-development'
for suffix in ['', '-en']:
 p=d/(stem+suffix+'.md'); old=p.read_text(); (work/('before-update-20261205'+suffix+'.md')).write_text(old)
z=(d/(stem+'.md')).read_text()
z=z.replace('這篇適合已經開始用 AI 開發、卻常在交接時漏掉步驟的團隊。你不需要先熟悉 Skill；只要知道 Issue 是需求卡、PR 是程式變更的審查單，便能跟著這個案例看懂整條流程。','這篇適合已經開始用 AI 開發、卻常在交接時漏掉步驟的團隊。你不需要先熟悉 Skill；只要知道 Issue 是需求卡、PR 是程式變更的審查單，便能跟著這個案例看懂整條流程。下文用現行 Skills 說明各階段的工作，案例則只列有紀錄支持的實際成果；有成果紀錄，不代表能證明當時每個 Skill 都曾被呼叫。')
z=z.replace('## 1. 需求還沒變成 Issue，就先查產品現況','''流程中的交付成果可以這樣回查：

| 階段 | 主要 Skill | 交給下一步的成果 | 人需要確認什麼 |
|---|---|---|---|
| 需求與開卡 | `draft-prd`、`request-feature` | 需求範圍、驗收條件、未決事項及 Issue | 原意、產品取捨與開卡授權 |
| 規劃與開發 | `develop` | 隔離工作區、task.md、實作與設計理由 | 新增或變更的產品規則 |
| 驗證與提交 | `verify-product`、`check-commit`、`format-commit` | 操作證據、測試結果與提交說明 | 檢核成果與提交授權 |
| 審查與 PR | `review-change`、`collect-pr-feedback` | 規格審查、變更審查與 CI 結果 | 風險、未決項與合併授權 |
| 部署與交驗 | `verify-deploy` | 部署版本、冒煙結果、可重播的 PM 交接 | 剩餘限制與需決策事項 |
| 正式驗收 | `test-acceptance` | 原始驗收條件逐項結果與截圖 | 啟動驗收及需要人的產品判斷 |
| 狀態與改善 | `move-board-card`、`prevent-repeat-failures` | 狀態回讀、未解風險與改善紀錄 | 跨範圍改善及額外授權 |

這些是各階段常用的入口；Skill 會按任務引用其他檢核，不是只做表內列出的工作。人已確認的事項與授權會沿用，不需要每個階段重新核准一次。

## 1. 需求還沒變成 Issue，就先查產品現況''')
z=z.replace('整理需求；需要釐清現有產品行為時','整理需求。已有確認過的 PRD 或 FRD，就沿用並補足缺項，不必重寫一份。需要釐清現有產品行為時')
z=z.replace('原型另外改到了場次成員頁，但這部分尚未確認，因此沒有直接納入本次必驗範圍。Issue 同時記錄要做的事與未決事項，成為後續開發和驗收的共同依據。','原型另外改到了場次成員頁，但這部分尚未確認，因此沒有直接納入本次必驗範圍。首頁隱藏過期入口，也不代表後端已禁止期外打卡；後端期限防護同樣不在這張卡的確認範圍。Issue 記下這些界線，成為後續開發和驗收的共同依據。')
z=z.replace('#569 的紀錄包含多引擎審查、修正、CI 檢查，以及後續合併衝突的處理；也明列未做獨立規格審查。報告需要保留這些界線，讓人知道實際審到了哪裡。','''現行 `develop` 在發 PR 前還要求獨立規格審查：讓不帶開發對話的新 agent，依固定版本的需求、決策、限制與 diff 逐項核對。它檢查「需求有沒有真的做到」，與找程式缺陷的變更審查互相補足。

#569 的紀錄包含多引擎審查、修正、CI 檢查，以及後續合併衝突的處理；也明列當時未做獨立規格審查。這是案例執行紀錄的缺口，不能當作現行流程已完整執行。''')
z=z.replace('工程在 dev 測試環境實際打卡，確認請求成功、重新整理後天數增加，並回讀新增紀錄。','工程在 dev 測試環境實際打卡，確認請求成功、重新整理後天數增加，並回讀新增紀錄。初次冒煙時，帳號還沒有涵蓋所有日期與多實踐情境；這些資料在正式交接時補齊。')
z=z.replace('進入 Planning board 的 Acceptance 後，由 [`test-acceptance`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/test-acceptance/SKILL.md) 引導 PM 驗收。它先確認卡片資格、最新有效的請驗收留言、環境、指定帳號與角色，以及必要資料是否就緒。\n\n接著對照原始驗收條件，依交接步驟實際操作，留下本輪截圖與逐項結果。工程已有的測試與回讀證據可以作為依據，但不能代替 PM 本輪應完成的畫面操作。','''進入 Planning board 的 Acceptance 後，使用者可以要求 AI 透過 [`test-acceptance`](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/test-acceptance/SKILL.md) 代 PM 執行驗收。AI 先確認卡片資格、最新有效的請驗收留言、環境、指定帳號與角色，以及必要資料是否就緒。

正式驗收使用指定 Google 測試帳號登入產品，發布報告時核對 PM 的 GitHub 身分；不能用工程的 dev-login 重播結果代替。AI 依原始驗收條件操作、記錄截圖與結果，涉及新增需求或產品取捨時再交人決定。工程已有的測試與回讀證據，則放在工程證據區。''')
a=z.index('## 案例的缺口：'); b=z.index('## prevent-repeat-failures',a)
z=z[:a]+'''## 案例如何走到正式驗收通過

首次交付時，工程已完成部署與冒煙，卻還沒有準備好完整的 PM 操作步驟與資料。[PM 回覆](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7346825288)要求補齊日期邊界、挑戰、同場次多個實踐，以及成功與拒絕案例。

接著，工程發布[正式請驗收交接](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7348380439)，附上指定帳號、操作步驟、預期畫面與尺寸。資料以驗收日為基準，做出開始前、首日、末日與結束後的對照，並準備重設方式。工程先用指定帳號重播，還原打卡數，再保留起點給正式驗收。

日期資料也決定了操作順序。這組邊界資料指定在 12 月 3 日驗收；[12 月 2 日的實測](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7349630239)先確認能獨立判定的入口、表單、拒絕與版面，將首次成功打卡留到隔天。這樣才能看到「進行第一次打卡」變成新增紀錄後的進度，而不會先消耗起點。

[12 月 3 日的正式報告](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7364185930)記錄所有必要驗收條件 PASS，包含日期邊界、正確打卡目標、成功後重新整理仍可見，以及拒絕時保留輸入。Issue 隨後關閉。測試留下的成功打卡依交接保留給工程清理；驗收通過不代表資料清理也已完成。

這個案例的重點，在於初次交接不足時保留缺項，補齊資料後再讓正式驗收完成。需求、工程重播與 PM 結果各有證據，下一個人才能接著判斷，而不用從頭猜測。

'''+z[b:]
z=z.replace('https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/references/synthesizer.md','https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/SKILL.md')
z=z.replace('以及 [`reflect` 的分類與去重]','以及 [`reflect` 的持久教訓篩選與去重]')
z=z.replace('## 參考資料','''## 更新紀錄

- 2026-12-05：補齊正式交接至 PM PASS 的案例、Skills 交付對照與人／AI 分工，同步功能範圍限制並修正 pstack 來源連結。

## 參考資料''')
z+='''- [正式請驗收交接](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7348380439)
- [分輪驗收進度](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7349630239)
- [正式 PM 驗收 PASS](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7364185930)
- [AI 檢核與人工審核共用流程](https://github.com/daodaoedu/daodao/blob/main/plugin/docs/ai-human-review-workflow.md)
- [需求到驗收的防錯方法與來源](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/prevent-repeat-failures/references/lifecycle-gates.md)
'''
# Link the first table occurrences of names; existing prose links remain useful.
base='https://github.com/daodaoedu/daodao/blob/main/plugin/skills/'
for n in ['draft-prd','request-feature','develop','verify-product','check-commit','format-commit','review-change','collect-pr-feedback','verify-deploy','test-acceptance','move-board-card','prevent-repeat-failures']:
 z=z.replace('`'+n+'`','[`'+n+'`]('+base+n+'/SKILL.md)',1)
(d/(stem+'.md')).write_text(z)
e=(d/(stem+'-en.md')).read_text()
e=e.replace('## Clarify the request before creating an issue','''The handoff artifacts provide a practical index:

| Stage | Main skills | What moves forward | Human confirmation |
|---|---|---|---|
| Requirements and issue | `draft-prd`, `request-feature` | Scope, criteria, open decisions and issue | Product intent, tradeoffs and issue authorization |
| Plan and build | `develop` | Isolated workspace, task.md, code and design rationale | New or changed product rules |
| Verify and commit | `verify-product`, `check-commit`, `format-commit` | Journey evidence, test results and commit rationale | Review results and authorize the commit |
| Review and PR | `review-change`, `collect-pr-feedback` | Specification audit, code review and CI results | Risks, open decisions and merge authorization |
| Deploy and hand off | `verify-deploy` | Deployed revision, smoke results and replayable PM instructions | Remaining limitations and decisions |
| Formal acceptance | `test-acceptance` | Results and screenshots for the original criteria | Request acceptance and resolve product judgments |
| State and improvement | `move-board-card`, `prevent-repeat-failures` | State readback, unresolved risks and improvements | Broader changes and additional authorization |

These are the common entry points; skills reference further checks when applicable. Confirmed decisions and existing authorization carry forward rather than requiring approval again at every stage.

## Clarify the request before creating an issue''')
e=e.replace('The agent investigates technical facts before asking people to decide product tradeoffs.','The agent investigates technical facts before asking people to decide product tradeoffs. Existing confirmed PRDs or FRDs remain valid and can be completed without creating a duplicate document.')
e=e.replace('An additional prototype change to the cohort member page remained outside the confirmed scope.','An additional prototype change to the cohort member page remained outside the confirmed scope. Hiding an expired homepage entry also does not establish that the backend rejects out-of-period check-ins; that policy was outside the confirmed scope too.')
e=e.replace('The homepage feature’s records include multiple review engines, corrections, CI checks and merge-conflict resolution. They also record that an independent specification audit was not performed.','''The current `develop` PR preparation stage also requires a clean-context specification audit. A fresh agent checks a fixed set of requirements, decisions, constraints and code changes without inheriting the development conversation. It checks whether the requirements were fulfilled and complements code review.

The homepage feature’s records include multiple review engines, corrections, CI checks and merge-conflict resolution. They also record that the independent specification audit was not performed. That is a gap in the case’s execution record, not evidence that the current workflow was fully followed.''')
e=e.replace('Some date and practice-selection cases remained covered only by local tests because the dev account lacked the necessary fixtures.','At that first smoke test, some date and practice-selection cases had only local coverage because the dev account lacked fixtures. Engineering supplied the missing fixtures for formal handoff.')
e=e.replace('PM then follows the handoff against the original required acceptance criteria, recording current observations and screenshots. Existing engineering tests support the assessment but do not replace the required PM interactions.','''At the user’s request, AI can execute this acceptance workflow on PM’s behalf. It signs in to the product through the designated Google test account and verifies the PM GitHub identity before publishing the report. Engineering dev-login replay cannot substitute for formal acceptance.

AI follows the original required criteria, records observations and screenshots, and returns new product decisions to a person. Existing test and readback results remain in the engineering evidence section.''')
a=e.index('## What the example still needs');b=e.index('## How prevent-repeat-failures',a)
e=e[:a]+'''## How the example reached formal acceptance

The first delivery had deployment and smoke evidence but lacked complete PM instructions and fixtures. The [PM response](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7346825288) requested date boundaries, challenges, multiple practices in a cohort, and success and rejection scenarios.

Engineering then published the [formal acceptance request](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7348380439), specifying the account, steps, expected screens and viewport sizes. Fixtures represented before-start, first-day, final-day and expired states relative to the acceptance date. Engineering replayed the steps with the designated account, reset check-in counts and preserved the starting state for PM.

The date fixtures also determined the sequence. They targeted December 3. The [December 2 test round](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7349630239) checked independently assessable entry points, forms, rejection behavior and layout, while reserving the first successful submission for the next day. This preserved the transition from an initial check-in state to the updated progress display.

The [December 3 formal report](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7364185930) records PASS for all required criteria: date boundaries, correct targets, persistence after reload and retained input after rejection. The issue subsequently closed. The successful test record was left for engineering cleanup as instructed; acceptance does not establish that cleanup was completed.

The useful lesson is the path from an incomplete handoff to prepared fixtures and completed acceptance. Requirements, engineering replay and formal PM results each retain their own evidence, allowing the next person to assess the work without reconstructing the entire task.

'''+e[b:]
e=e.replace('https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/references/synthesizer.md','https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/SKILL.md').replace('`reflect` classification and deduplication','`reflect` filtering and deduplication of durable lessons')
e=e.replace('## References','''## Update history

- 2026-12-05: Completed the formal handoff-to-PASS case, added a skill handoff index and human/AI responsibilities, synchronized scope limitations and corrected the pstack source link.

## References''')
e+='''- [Formal acceptance request](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7348380439) (in Chinese)
- [Staged acceptance progress](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7349630239) (in Chinese)
- [Formal PM acceptance PASS](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7364185930) (in Chinese)
- [AI checks and human review workflow](https://github.com/daodaoedu/daodao/blob/main/plugin/docs/ai-human-review-workflow.md) (in Chinese)
'''
for n in ['draft-prd','request-feature','develop','verify-product','check-commit','format-commit','review-change','collect-pr-feedback','verify-deploy','test-acceptance','move-board-card','prevent-repeat-failures']:
 e=e.replace('`'+n+'`','[`'+n+'`]('+base+n+'/SKILL.md)',1)
(d/(stem+'-en.md')).write_text(e)
