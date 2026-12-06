from pathlib import Path
import json
root=Path('/Users/xiaoxu/Projects/quidproquo'); slug='2026-12-02-daodao-skills-development-workflow'; out=root/'src/content/posts/ai'
base='https://github.com/daodaoedu/daodao/blob/main/plugin/skills/'
names=['draft-prd','check-product-status','request-feature','report-bug','break-down-plan','develop','verify-product','check-commit','format-commit','review-change','collect-pr-feedback','verify-deploy','test-acceptance','move-board-card','prevent-repeat-failures']
def link(s):
 for n in names:s=s.replace('`'+n+'`','[`'+n+'`]('+base+n+'/SKILL.md)')
 return s

def diagram(en=False):
 labels=[('需求與 Issue','需求範圍、驗收條件'),('隔離開發與審查','程式、測試、PR'),('部署與工程交接','dev 實跑、PM 資料'),('正式 PM 驗收','PASS / FAIL / BLOCKED')]
 if en:labels=[('Requirements and issue','Scope and acceptance criteria'),('Build and review','Code, tests and pull requests'),('Deploy and hand off','Dev smoke and PM fixtures'),('Formal PM acceptance','PASS / FAIL / BLOCKED')]
 s='```diagram\ntitle: '+('From request to acceptance' if en else '從需求到正式驗收')+'\ndesc: '+('Each stage hands evidence to the next; PM acceptance can return work for correction.' if en else '每階段交出下一步所需的成果；正式驗收不通過時回到工程修正。')+'\ncaption: '+('Main path only; feedback loops are described in the text.' if en else '只畫主要路徑；修正與復盤回流見正文。')+'\n---\n<svg viewBox="0 0 360 448">\n'
 for y in [88,196,304]:s+=f'<path class="dg-line" d="M 180 {y} V {y+32}" marker-end="url(#arrow)"/>\n'
 for i,(a,b) in enumerate(labels):
  y=16+i*108
  s+=f'<rect class="dg-box" x="20" y="{y}" width="320" height="72" rx="8"/>\n<text class="dg-label" x="180" y="{y+26}" text-anchor="middle" dominant-baseline="central">{a}</text>\n<text class="dg-sub" x="180" y="{y+50}" text-anchor="middle" dominant-baseline="central">{b}</text>\n'
 return s+'</svg>\n```\n'
def fm(en=False):
 d={'title': 'From Request to PM Acceptance: DaoDao’s Skill-Based AI Development Workflow' if en else '從一句需求到 PM 驗收：用 Skills 串起島島的 AI 開發流程','date':'2026-12-02','category':'ai','type':'deep-dive','tags':['ai-agent','agent-skills','software-engineering'],'lang':'en' if en else 'zh-TW','description':'A real homepage check-in feature shows how skills connect issue creation, implementation, review, deployment, PM handoff and acceptance.' if en else '用首頁直接打卡的真實案例，介紹 Skills 如何串起需求開卡、隔離開發、審查、部署、PM 交接、正式驗收與復盤。','tldr':'Each skill defines what to check, what evidence to produce and how to hand work to the next stage. PM handoff is part of engineering delivery.' if en else '每個 Skill 定義這一階段該查什麼、交出什麼，以及如何接到下一階段。工程交付也包含準備好 PM 能重播的驗收情境。','draft':True}
 return '---\n'+'\n'.join(k+': '+(str(v).lower() if isinstance(v,bool) else json.dumps(v,ensure_ascii=False)) for k,v in d.items())+'\n---\n\n'
z=Path('/tmp/daodao-development-article-20261202/article.zh-TW.md').read_text().split('\n',1)[1].strip()
z=z.replace('以下用「Your Day 首頁直接打卡」這個真實案例，介紹這條流程。案例紀錄與流程規範分開敘述：現有紀錄能證明某項工作完成，不代表能證明當時每個 Skill 都曾被呼叫。','這篇適合已經開始用 AI 開發、卻常在交接時漏掉步驟的團隊。你不需要先熟悉 Skill；只要知道 Issue 是需求卡、PR 是程式變更的審查單，便能跟著這個案例看懂整條流程。\n\n## 先看整條流程\n\n'+diagram())
z=z.replace('## 這個案例目前走到哪裡？','## 案例的缺口：冒煙通過，PM 還不能開始驗收')
z=z.replace('參考紀錄：','## 參考資料')
z=z[:z.index('\n本文介紹的流程依')]
pstack='''## prevent-repeat-failures 與 pstack 的關係

這段流程參考了 [pstack](/posts/ai/2026-10-16-pstack-cursor-agent-skills-guide) 的方法。島島的防錯文件明列來源，包括 [`correct`](https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md)、[把教訓編進結構](https://github.com/cursor/plugins/blob/main/pstack/skills/principle-encode-lessons-in-structure/SKILL.md)，以及 [`reflect` 的分類與去重](https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/references/synthesizer.md)。Skill 行為驗證也參考其 eval 與 authoring 方法。

實際採用的重點是：發現問題後，找出最早能處理它的位置，把教訓轉成可檢查的結構，並用反例確認防線有效。例如缺少 PM 日期資料，可以檢查交驗前是否已準備並重播必要情境；如果規則早就存在，就查執行入口為什麼漏掉。

島島將這些方法接到自己的需求與交付流程，保留原本的發布授權、資料保護與 PM 驗收規則。Skill 測試則要求在適用情況下，用隔離情境與獨立評審核對行為。文件有寫、工具有做、實際已接入，仍要分別確認。

## 想採用時，先從一張需求卡開始

挑一個近期功能，在 Issue 寫清楚使用者要完成什麼，以及可觀察的驗收條件。接著為需求、開發、交驗、正式驗收各定一個入口，寫下這一步必須留下的成果與下一步的接手條件。

例如可以給 AI 一段明確的任務：

> 請依 develop 接手這張 Issue，先核對原始驗收條件與既有任務，建立隔離工作區，把未決事項與驗證證據記進 task.md。尚未取得的提交與發布授權，依專案流程確認。

當任務跨角色、跨專案，或常常需要另一個人接手，這種做法尤其有用。小型的一次性修改可以縮短紀錄，但仍需交代改了什麼、如何確認，以及下一步是否具備執行條件。

'''
z=z.replace('## 參考資料',pstack+'## 參考資料')
z=z.replace('首頁打卡為例','[首頁打卡需求 #569](https://github.com/daodaoedu/daodao/issues/569)為例',1)
z=z.replace('截至 2026 年 12 月 2 日讀取的紀錄，','這個案例的工程交接仍有缺口：')
z=z.replace('最新 PM 回覆要求','[PM 回覆](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7346825288)要求')
(out/(slug+'.md')).write_text(fm()+'> :globe: [English version](/posts/ai/'+slug+'-en)\n\n'+link(z)+'\n')
e='''“Can people check in directly from the homepage after signing in?”

That request started a recent DaoDao feature. Learners wanted to skip opening a practice detail page, and they wanted expired practices to stop appearing on the homepage. A small button raised questions about dates, practice selection, failed submissions and who would verify the result.

DaoDao uses skills to connect this work. A skill is a set of instructions for a particular stage: what to inspect, what evidence to produce, which decisions require a person and what the next stage needs. This guide is for teams already using coding agents who want more reliable handoffs. An issue records the requirement; a pull request, or PR, presents code changes for review.

## The workflow at a glance

DIAGRAM

The [homepage check-in feature, issue #569](https://github.com/daodaoedu/daodao/issues/569), provides a concrete example. Its records show completed work and remaining gaps. They do not establish that every skill was invoked during its development.

## Clarify the request before creating an issue

`draft-prd` turns an idea, specification or prototype into testable requirements. `check-product-status` helps establish what the product already does by examining code and available evidence. The agent investigates technical facts before asking people to decide product tradeoffs.

For homepage check-in, existing requirements already covered practice dates and the check-in form. The new work added a homepage entry point and different date sources for cohort practices, personal practices and challenges.

`request-feature` then guides duplicate checks, repository identification, acceptance criteria and authorized issue creation. A behavior that violates an existing requirement goes through `report-bug`; an approved plan requiring multiple issues goes through `break-down-plan`. These are alternative entry points, not a mandatory sequence.

The issue specifies that cohort practices follow cohort dates, while personal practices and challenges follow their own dates. The final day remains included. When a cohort has multiple practices, the homepage offers a single clear entry point, and a future practice must not replace the current target. An additional prototype change to the cohort member page remained outside the confirmed scope.

## Build in an isolated workspace

`develop` separates starting a task, implementation, verification, PR preparation and cleanup. Each issue has an isolated workspace and a task.md file recording scope, source requirements, progress, evidence and unresolved questions. Other sessions’ changes remain intact.

The prototype used synthetic API data. Formal implementation required the backend to provide cohort identifiers, dates and challenge classification. The frontend then synchronized its types and selected the visible practices using that contract.

Date and selection logic received tests for boundary days, multiple practices and future practices. Browser verification connected the real local frontend, backend and test database. The developer checked the form title and request target, submitted a check-in, reloaded the page and read the stored record back. Rejection testing checked that an error appeared while the entered text remained in the form. Layout checks covered Chinese, English and different screen widths.

`verify-product` is the entry point for dedicated product journeys when needed. Logic tests and browser journeys answer different questions, so their evidence remains separate.

## Check, commit and review

`check-commit` runs applicable formatting, static analysis and behavioral checks. `format-commit` explains why the change is needed and how it addresses the problem, then follows the project’s confirmation rule before committing.

`review-change` guides inspection of the changes and review findings. The agent verifies findings, makes authorized corrections and presents the result for human review. The project also asks whether review is wanted before pushing.

Once a PR exists, `collect-pr-feedback` gathers CI results and reviewer feedback. Findings are checked against the current code and classified as confirmed defects, product decisions, insufficient evidence or resolved items. A model’s confidence is not a substitute for evidence.

The homepage feature’s records include multiple review engines, corrections, CI checks and merge-conflict resolution. They also record that an independent specification audit was not performed.

## Deploy and prepare a usable PM handoff

`verify-deploy` confirms the merged revision, deployment environment and delivery results, then checks the core journeys in that environment. For this feature, the backend supplying the fields preceded the frontend consuming them.

Engineering smoke testing in dev confirmed a successful check-in, an increased count after reload and a newly stored record. Some date and practice-selection cases remained covered only by local tests because the dev account lacked the necessary fixtures.

The current skill also requires preparation for PM acceptance: the designated account and role, entry points, test data, steps, expected results, cleanup or reset instructions, and a replay using the designated PM test account. Engineering must restore and preserve the starting state for PM. That replay checks whether the handoff is executable; formal PM acceptance remains a separate result.

## Perform formal acceptance with test-acceptance

`test-acceptance` first checks that the issue is eligible in the Acceptance column, identifies the latest valid acceptance request and confirms the environment, account, role and required data.

PM then follows the handoff against the original required acceptance criteria, recording current observations and screenshots. Existing engineering tests support the assessment but do not replace the required PM interactions.

| Result | Meaning | Next action |
|---|---|---|
| PASS | All required criteria have valid passing results | Complete reporting and closure checks, close the issue and confirm Done |
| FAIL | Observed behavior violates a criterion | Return evidence to engineering and move to Need Fix |
| BLOCKED | A necessary account, fixture, instruction or capability is missing | Keep Acceptance and mark the blocker |

Engineering-only changes that PM cannot meaningfully observe use the acceptance:engineering route. `move-board-card` defines state semantics and the approved board operations across these paths.

## What the example still needs

The feature has records of merging, dev deployment and engineering smoke testing. Formal PM testing had not begun in the documented handoff.

The [PM response](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7346825288) requests a formal acceptance handoff, designated account, per-criterion instructions, viewport sizes and dev fixtures for date boundaries, challenges and multiple practices in one cohort. Local coverage does not supply those dev fixtures.

Under the current verify-deploy requirements, these are engineering handoff tasks. They illustrate a gap between the documented workflow and its execution. Hiding an expired homepage entry also does not establish that the backend rejects out-of-period check-ins; that policy was outside this issue’s confirmed scope.

## How prevent-repeat-failures draws on pstack

DaoDao’s prevention workflow explicitly references [pstack](/posts/ai/2026-10-16-pstack-cursor-agent-skills-guide-en), including its [`correct`](https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md) method, [encoding lessons in structure](https://github.com/cursor/plugins/blob/main/pstack/skills/principle-encode-lessons-in-structure/SKILL.md), and [`reflect` classification and deduplication](https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/references/synthesizer.md). Skill validation also references its evaluation and authoring methods.

`prevent-repeat-failures` connects those ideas to DaoDao’s requirements and delivery stages. It asks where a problem could first have been prevented, which check can intercept it and how a counterexample demonstrates that the control works. When a rule already exists, the investigation should examine why the actual execution missed it.

Each stage carries unresolved risks forward and includes a short retrospective. Formal acceptance results also feed improvements back into the earliest useful stage. DaoDao retains its own authorization, data protection and PM acceptance rules. A written rule, an implemented checker and an active integration require separate evidence.

## Start with one issue

Choose a recent feature. Write the user’s goal and observable acceptance criteria in its issue. Define the entry point for requirements, development, handoff and formal acceptance, including the artifact and completion conditions each stage needs.

A concrete agent instruction could be:

> Use develop to take over this issue. Check its original acceptance criteria and existing task first, create an isolated workspace, and record unresolved decisions and verification evidence in task.md. Follow the project’s confirmation rules for commits and publication.

This approach is useful when work crosses repositories, roles or sessions. A small one-off edit can use shorter records while still explaining the change, its verification and whether the next person can proceed.

## References

- [Feature requirements and acceptance criteria #569](https://github.com/daodaoedu/daodao/issues/569) (in Chinese)
- [Local verification and PR handoff](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7196659536) (in Chinese)
- [Dev deployment and engineering smoke testing](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7313504240) (in Chinese)
- [PM handoff gaps](https://github.com/daodaoedu/daodao/issues/569#issuecomment-7346825288) (in Chinese)
- [DaoDao skills](https://github.com/daodaoedu/daodao/tree/main/plugin/skills) (in Chinese)
- [Prevention methods and attribution](https://github.com/daodaoedu/daodao/blob/main/plugin/skills/prevent-repeat-failures/references/lifecycle-gates.md) (in Chinese)
'''.replace('DIAGRAM',diagram(True))
(out/(slug+'-en.md')).write_text(fm(True)+'> :globe: [中文版](/posts/ai/'+slug+')\n\n'+link(e))
(root/'.work/daodao-skills-development/evidence.md').write_text('Reader question: How do skills connect a feature request to formal PM acceptance? Decision: adopt stage-specific handoffs for one feature.\nCategory ai; type deep-dive; chronological spine; existing ai-agent/agent-skills tags; no series. Diagram: vertical process, 360px wide, four grouped stages; feedback loops remain in prose. Glossary: explain Skill, issue, PR and smoke inline; existing site glossary covers CI/CD and PR.\nSources: #569 and three comments read through GitHub connector during this conversation; local task.md; origin/main skill sources read via git show. Current status is a dated snapshot, not a fresh product execution. No external pstack pages were fetched; attribution comes from DaoDao lifecycle-gates.md and skill-validation.md.\nChinese and English drafts; no commit or publication authorized.\n')
p=root/'progress.txt';s=p.read_text();s=s.replace('Last updated: 2026-11-20','Last updated: 2026-12-02',1);lines=s.splitlines();lines.insert(2,'- **島島 Skills 開發流程介紹 2026-12-02**：ai/2026-12-02-daodao-skills-development-workflow 中英草稿，案例 #569；含開卡至 PM 驗收、pstack 方法來源與交接缺口。未 commit／發布，驗證紀錄 .work/daodao-skills-development/。');p.write_text('\n'.join(lines)+'\n')
