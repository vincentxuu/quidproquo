# Skills 開發流程文章重查（2026-12-05）

範圍：中英兩稿，事實、內容完整性、雙語一致、可讀性及格式；本輪只報告，未修改文章、提交或發布。獨立唯讀審稿結果已納入。

## post-verify

結論：尚不能定稿。主流程有依據，但個案已過時，且有一個失效來源連結。

查核基準：daodao 本機 origin/main 27d7c95cf28c5c522869112a283cfb3071a690f1；GitHub connector 即時讀 #569 本文及完整六則留言。pstack correct、reflect、principle-encode-lessons-in-structure 原文由 GitHub connector 讀取；reflect 目錄另由 GitHub API 核對。這是文件與紀錄查核，未重跑產品驗收、未重新證明部署版本、未查當前 board 最終欄位。Issue closed 與 PM PASS 有即時來源，不能額外推論 board 已讀回 Done。

### 必修 1：案例結尾過時
- 位置：中文 134–140；英文 84、102–108。
- 舊稿：PM 尚未開始，dev 缺日期、多實踐、挑戰資料。
- 現況：#569 已於 2026-12-03 01:19:18 UTC 關閉，state_reason=completed。PM 的正式 PASS 報告涵蓋七步驟及六項 Required AC。
- 應改：保留初次交接不足作為過程，接上正式交接、分輪實測與最終驗收。不得把歷史缺項繼續寫成現況。
- 來源：
  - 正式交接 https://github.com/daodaoedu/daodao/issues/569#issuecomment-7348380439
  - 分輪進度 https://github.com/daodaoedu/daodao/issues/569#issuecomment-7349630239
  - 正式 PASS https://github.com/daodaoedu/daodao/issues/569#issuecomment-7364185930
- 建議收尾：初次工程冒煙通過後，PM 指出正式交接與日期資料不足。工程補齊同帳號重播、可重設資料、七個操作步驟及尺寸，日期邊界資料指定在 12/03 驗收。PM 在 12/02 先做不消耗資料的檢查，保留首次成功打卡；12/03 再完成日期邊界與成功送出，六項 AC 全部 PASS，Issue 關閉。這樣才是完整的開卡至驗收案例。

### 必修 2：reflect 引用失效
- 位置：中文 146；英文 112。
- check:links 掃 24 個外部連結，1 個 404：pstack/skills/reflect/references/synthesizer.md。
- GitHub API 列目錄，目前 reflect 只有 SKILL.md；已讀其原文，包含 durable learnings、去重、Accepted／Rejected／Backlog 與核准後編修。
- 可用替代：https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/SKILL.md 。如需描述舊版 synthesizer 的精確歷史方法，應找固定 commit，不直接拿現行文件冒充舊文件。
- pstack 來源關係 Confirmed：daodao lifecycle-gates.md 與 skill-validation.md 明列 correct、結構化教訓、reflect、eval、authoring。不能把整套島島開發流程都歸因 pstack。

### 必修 3：現行規範與案例執行證據要雙語一致
- 位置：中文 21、54–114；英文 48。
- 英文保留「紀錄不能證明每個 Skill 均被呼叫」，中文沒有對應界線。
- 應改：中文補一句「下文以現行 Skills 說明各階段工作；案例只列有紀錄支持的實際成果」。不將規範要求冒充當時執行紀錄。

### 已核對的事實
- request-feature：分類、查重、repo 定位、AC、授權開卡與回讀，符合來源。
- develop：每 Issue 隔離 workspace、task.md、跨 repo 契約，符合來源。
- check-commit／format-commit：適用驗證及提交確認；review-change／collect-pr-feedback：先查證 findings 再交人，符合來源。
- verify-deploy：部署 revision、工程冒煙、指定 PM 帳號重播、資料還原保留及正式交接，符合來源。
- test-acceptance：依有效交接與原始 Required AC 測試；PASS／FAIL／BLOCKED，符合來源。
- prevent-repeat-failures：各階段風險、承接、短回顧與最早有效防線，符合來源。
- 功能日期、同 cohort 選擇、成功回讀、拒絕保留表單，原需求與實測紀錄支持。
- maat：文章、daodao origin/main 的 plugin/skills、plugin/docs、docs 與本機已安裝 skill／plugin cache 未找到對應名稱或引用；本篇未使用 maat。這不證明外部沒有該 skill，尚缺確切識別來源。

## post-review

結論：已涵蓋主要流程，但還需要以下內容修訂。

1. 中文 114–116、英文 90–92：交代 test-acceptance 是 AI 可依使用者要求代 PM 執行實測、記錄與報告的入口，使用指定 PM 身分與正式 Google 測試帳號；不要用「PM then follows」暗示必須人工逐步操作。工程 dev-login 重播與正式 PM 驗收依然分開。
2. 中文 100：記錄本案未做獨立規格審查是誠實的，但須補現行 develop finish 要求 clean-context spec audit；讀者才知道這是既有執行缺口，不是獨立審查無關緊要。
3. 中文 70 或案例收尾：補上英文 108 已有的限制：首頁隱藏不代表後端禁止期外打卡，成員頁及後端期限防護未納入本卡。
4. 建議加小表「階段／Skill／交付成果／人需確認事項」。目前 Skill 有列到，但交接物件與判斷點散在長文，讀者難以回查。也可更明確保留需求／AC 確認與 merge 的人工授權點。
5. 需求整理入口不要讓人理解成每次必須新建 PRD；已確認 PRD／FRD 可沿用。
6. 中英參考資料範圍同步：中文補共用 Skills、pstack attribution、正式交接及 PASS；英文同步案例來源。

機械檢查：
- 完整 pnpm verify 已完成。astro check、lint、references、post-quality、TW、語言配對、圖表幾何／文字等通過。
- 全站仍有兩個失敗：check:no-emoji（四篇既有 product 文章）、check:course-videos（14 個既有過期紀錄），不屬本稿。未弱化檢查或修改其他文章。
- 本稿 check:links 有 1 個失效來源，屬本稿必修，與全站既有失敗分開。
- 中英 diagram-preview 均通過無重疊、裁切、過小文字檢查；本輪未額外做全篇 dev route 視覺驗收。
- frontmatter 齊全、draft=true、分類與 tags 合法。標題與 tldr 主張可由正文支持；案例過時影響實際完整性，不能用格式通過抵銷。

## post-polish

正文掃描：48 段、1 個長句訊號、但書密度 12%、1 個引述區塊、1 處模板轉折；無一般英文術語密度問題與高風險台灣用詞。

建議優先處理敘事：把案例收尾寫成補齊交接到 PASS 的連續歷程；在 PM 階段放具體例子，再刪除重複的交接宣言。現有 1 個長句由連續問句構成，不是高密度論述，非必修。結尾的給 AI 指令示例提供了可執行動作，掃描器的「怎麼做段落數 0」不代表沒有動作。

未修改文章。後續若依本報告修稿，使用 post-update 並同步中英，再重驗受影響項目。

## 2026-12-05 修訂後覆核

使用者已確認修稿範圍，依 post-update 同步修訂兩語。上述必修均已處理：案例寫到正式 PASS／Issue closed；正式交接、分輪測試與 PASS 來源已補；reflect 改為有效 SKILL.md 並依原文縮限描述；中英均區分現行規範與可證執行，補獨立規格審查要求、AI代PM執行及原始功能範圍。新增階段／Skill／交付／人確認表；保留原 frontmatter、路徑與 draft=true。未新增 maat 歸因。

獨立唯讀覆核未發現仍需修訂的實質問題。已全文重讀兩語、反向大綱及一致性核對：需求→實作→審查→部署與交接→正式驗收→回顧；案例現在有完整收尾。日期、成功／拒絕路徑、工程重播與正式驗收、驗收與清理未完成界線一致。提供具體 AI 接手指令，沒有把流程寫成自動取得發布授權。

本輪驗證：
- 外部連結：28 個全部通過。
- 完整 pnpm verify：仍只有既有 no-emoji 與 course-videos 兩個全站失敗；astro check、lint、references、post-quality、TW、lang-parity、diagram geometry/text 等通過。
- 最後微調僅為日期轉述與空白；TW／process-leak 重驗通過，identity 檢查確認 frontmatter 未動。
- 中英 diagram-preview 通過，手機預覽已目視；SVG 與前輪相同，未宣稱本輪已驗完整文章 route。
- 更新差異：.work/daodao-skills-development/update-20261205.diff 與 update-20261205-en.diff。

修訂稿已完成；全站閘門尚未全綠，未 commit／發布。原始審稿保留供追蹤，不把舊 findings 當成仍未修正。

## 2026-12-06 上線

12/02 pull 後確認全站閘門的 emoji 失敗來自本機未推送的無程式碼系列 commit（已移除），course-videos 僅為警告；Node 24 下完整 pnpm verify 全綠。使用者 2026-12-06 同意上線，中英兩稿 draft 改 false，其餘內容未動。
