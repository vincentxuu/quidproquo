# evidence：infographic-lab-reports-boarding-passes（2026-12-12）

全文快照：scratchpad `lab/`（Europe PMC fullTextXML → 文字，PMC5565988、PMC5891666、PMC6231727、PMC5809992、PMC11347896、PMC13222930），Nightingale PDF（pdftotext＋第 12 頁轉圖看過）。
toolDegradation：Groundlane web_fetch 對 pmc.ncbi.nlm.nih.gov 回 403 → 改用 Europe PMC REST API（curl）取全文 XML。Groundlane 對 trid.trb.org 逾時、連不上 → Exa web_fetch 讀到摘要；本機 curl 也連不上（exit 7），`pnpm check:links` 因此把 TRID 列為壞連結，實為本機網路連不上，Exa 讀得到。Core77 文章 Groundlane extract=article 空白 → extract=full 成功。

## Zikmund-Fisher et al. 2017, JAMIA 24(3):520–528 ✅ 全文
- 引言："To our knowledge, no experimental research has tested whether presenting test results in visual number line graph formats instead of tables alters how people interpret test values." 數線可提升可用性的句子引 ref 17 = Leckart, Wired 2010 "The Blood Test Gets a Makeover"。
- 樣本：SSI 網路 panel，年齡與種族配額，2016 年 5 月一週內；1,822 開始、1,621 完成、剔 1 人（<18）→ 1,620。
- 情境：想像在 EHR portal 看結果；血小板 135→25、ALT 80→360 U/L、肌酸酐 2.2→3.4 mg/dL（先近正常再極端）。
- 四組：Table（"similar to what is typically presented in EHRs such as Epic"）、Simple Line（灰＋綠 standard range）、Block Line（stoplight 色塊＋"very low""borderline high"）、Gradient Line（漸層＋"low""high" 箭頭）。
- 量表：alarming、urgent 兩題 1–6；行為 6 選項，分 wait（前兩項）vs 立即行動；偏好 4 題。主要指標 urgency difference score。
- 結果：極端值各組都高；ALT 表格 56.3% difference=0、肌酸酐 43.7%；Gradient 係數在三項檢驗都顯著大於 Block（all P≤.002）；Block 在血小板 coef −0.00 P=.99。願意等：ALT 表格 26.9% vs simple 44.2 / blocks 42.0 / gradient 51.8；肌酸酐 35.5 vs 43.3/46.5/47.7；血小板無差異。偏好：表格 3.51 最低，只有 table vs blocks 顯著。
- 討論：色塊較複雜，"Further research is needed to determine the optimal tradeoff..."；顯示範圍問題（0–400 vs 0–800 vs 0–100）、"Nor is dynamic scaling of displays a good solution either, as there is clear evidence that people fail to adjust appropriately for scale changes"；限制：hypothetical scenario。資金 AHRQ R01 HS021681。

## Zikmund-Fisher et al. 2018, JMIR 20(3):e98（harm anchors）✅ 全文
- "additional data collected at the same time as the previous study"；四組線（三組前作＋harm anchor）共 1,618 人，19–89 歲。
- 標籤 "many doctors are not concerned until here"，"developed through several iterations of pretesting with patients"；錨點值由多位臨床合作者決定：血小板 100、ALT 160 U/L、肌酸酐 3.0。
- 結果：ALT、肌酸酐近正常值 urgency 低於另三組（all P<.001）；極端值無顯著差；血小板只對 blocks 稍顯著。想立刻聯絡/就醫（近正常）：ALT 34.7%（anchor）vs 55.8 simple / 58.1 blocks / 48.2 gradient；肌酸酐 35.2 vs 56.7/53.5/52.3；血小板 44.2 vs 50.0/53.3/51.6（P=.06）。偏好無差（P=.07）。
- 討論：harm anchors 是臨床判斷、醫師可合理不同意；應依病人狀況（初診 vs 長期管理）而異；限制：假設情境、只測一種圖式。建議用於不熟悉、長期監測的檢驗（如長期服藥監測肝腎功能）。
- 前作設計過程 ref 11：Solomon et al. CHI EA 2016〈Is This Good or Bad?〉（只讀到摘要："iterative, user-centered design process"），正文沒用。

## Scherer et al. 2018, JMIR 20(10):e11027（goal ranges）✅ 全文
- 2015 年 8–10 月，SSI；配額＋oversampled diabetes；8,161 開始、6,781 完成（83.09%），剔 14（<18）＋1（年齡 586）→ 6,766。摘要寫 N=6776，與內文不一致（正文附錄註明）。
- HbA1c 標準範圍 4.5–5.7%；"common recommendation ... aim to have their HbA1c values below 7%"；年長者積極控制（<6.0%）死亡率較高。情境目標 6.5–7.5%。
- 三因子：值 6.2% / 8.2%；goal presentation（standard only / goal added / goal only）；格式（table / simple line / block line）。色盲模擬檢查過。
- 結果：8.2% 不受影響。表格 6.2%：relative location goal only 51.28% vs added 44.16%（P=.05）；future location 46.97 vs 37.39。Block line 加目標時理解較差、較沮喪。糖尿病受試者 future location：no goal 23.24%、added 26.62%、goal only 44.47%（added vs none P=.70）。44.47/26.62=1.67 → 正文「多了六成以上」。
- 討論：多於一個參考範圍造成混淆；難以放下標準範圍；限制：假設情境；誰定目標範圍未有共識（health systems, vendors, expert panels, physicians, patients）。

## Fraccaro et al. 2018, BMC Med Inform Decis Mak 18:11 ✅ 全文
- 20 位腎移植病人；曼徹斯特大學眼動實驗室；3×3 within-subjects；每情境 28 項檢驗（creatinine、eGFR、potassium＋25 項）；Baseline 仿 PatientView、Contextualised（色條）、Grouped。
- 準確率 0.55/0.52/0.45，pairwise P>.350；65% 至少低估一次；中風險最難。作者說與 Zikmund-Fisher 的近正常值情境目的不同，難直接比。

## van der Mee et al. 2024, JMIR 26:e53993 ✅ 全文
- Maastricht University；18 篇；16 篇 mock、1 篇 real results；色塊橫條滿意度最高；加參考範圍或目標範圍提升 cognitive perception；橫條降低聯絡醫生傾向（vs 數值）；action 1 篇、memory 3 篇。

## Lustria et al. 2026, JMIR 28:e88259 ✅ 全文
- Florida State University；39 篇；Cures Act 要求立即釋出，常在醫師審閱前；"Visual and textual cues can improve clarity but may also overemphasize minor deviations"；病人傳訊息、打電話確認醫師看過（第 223 行）。

## Wired 2010-11-29 ✅（Groundlane web_fetch 200）
- Schwartz & Woloshin（Dartmouth）把關；三組設計師：Mucca Design（basic workup）、David McCandless（heart disease / CRP）、Jung + Wenig（PSA）；"Consider these a proof of concept"；搬參考範圍到旁邊加圖、綠黃紅、PSA 依年齡（50–59）分範圍。無測試描述。

## Health Design Challenge ✅
- healthdesignchallenge.com（Groundlane 200）：作者欄 "ONC and VA"；"Over 230 responded"；"It looks and feels like a receipt"；得獎名單（Nightingale/gravitytank 首獎；M. Jackson Wilkinson 檢驗摘要第二名；HealthEd 第一名）。
- HealthIT.gov 部落格 2013-01-17（Groundlane 200）："record number of submissions ... (more than 230)"；"Our reviewers and curators were inspired"；將挑選元素 "built and open-sourced on ... GitHub"。
- Devpost（Groundlane 200）："$50,000 in prizes"；四類獎項；"It is not the responsibility of the entrant to build or code a working version of the design. However, the design must be ultimately implementable using HTML, CSS, and JavaScript"；資料欄位依 CCD。正文改寫成「比賽頁」，未寫總獎金數字。
- VitalLaw 2013-01-16（Groundlane 搜尋摘錄）：Nightingale 獎金 $16,000。
- The Verge 2013-01-28：比賽 11 月由 Ben Blumenfeld 發起（只當「2012 年底」佐證）。
- Nightingale PDF 13 頁：第 12 頁 "DIGESTIBLE RESULTS Results are displayed on a spectrum of 'doing well' to 'concerning' statuses rather than specific numbers that patients don't understand"；有 sparkline、plain English、actionable recommendations。全文 grep "test|research|interview|user|feedback|prototype" 無使用者研究或測試段落。
- bbClear（Groundlane 200＋gh api）：Copyright 2013 M. Jackson Wilkinson；repo 建立 2013-01-22；最後 commit 2013-06-21（pushed_at 2015-11-06 可能是其他 branch）。
- 未找到任何得獎作品／bbClear 的使用者測試或採用紀錄。已試：Groundlane web_search（"Health Design Challenge" usability evaluation…，exa＋brave）、paper_search、Center for Plain Language 2013 文章、iMedicalApps 2013 兩篇（只講將開源）。

## 登機證
- passfail.squarespace.com（Groundlane web_fetch 200；Exa 也讀過）：Delta 登機證、"puking numbers and letters onto the boarding pass at random"、JFK、flight→gate→seat→zone、AM/PM 黑白反轉；2010-01-04 起更新：thermal printer（Samuel 提醒）、Timoni Grone "A practical boarding pass redesign"、其他人版本。Exa 顯示頁面日期 2008-07-17（應是 Squarespace 範本日期）；但文中 Moleskine 句連到 tweet status 6718566580（ID 範圍約 2009 年 12 月），圖片 cache version 1262218182754＝2009-12-31，Core77（2010-04-21）也寫 "late last year"，故正文寫「2009 年底」。
- Core77（Groundlane extract=full 200）：Squarespace Creative Director、"pile-on"；留言談耗墨／熱感列印。
- Abareshi 2025 IJHFE 12(3):183–205：只讀到 TRID 摘要（Exa）。38 人、九種（4 現用＋5 重設計）、RT 與 ER、學生樣本、"results apply to the tested population and tasks"。全文付費未讀（已試：Groundlane paper_lookup 無摘要、Inderscience 頁無摘要、TRID 經 Exa）。正文標明只讀到摘要。

## 台灣
- 成大醫院病理部 黃冠菁醫檢師文（Exa 經 Groundlane web_search 摘錄）：健康存摺「其它檢驗資料」有表格式與卡片式，依院所上傳的註記，不在參考值範圍者以紅色顯示檢驗結果值。頁面未見日期。
- 衛福部 2022-07 新聞：健康存摺檢驗檢查結果新增衛教內容（研究時讀過，正文未用）。
