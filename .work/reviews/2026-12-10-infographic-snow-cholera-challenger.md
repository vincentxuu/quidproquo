# 審稿紀錄：infographic-snow-cholera-challenger（2026-12-12）

檔案：src/content/posts/design/2026-12-10-infographic-snow-cholera-challenger.md、-en.md
證據：.work/infographic-snow-cholera-challenger/evidence.md

## post-verify

逐條對一手來源（快照見 evidence.md）。結論與修正：

- Snow 時間線（9/3 檢查、9/5 取名單、9/7 報告、9/8 拆把手）：Snow 原著＋Brody 2000 兩邊一致。Confirmed。
- 地圖日期：Brody「Snow did not draw a map until December, 1854」、12/4 首展、「nearly 3 months」。Confirmed；冷讀後補進正文。
- Table I 數字 143 → 12：Snow p.49 原表。Confirmed。Snow「impossible to decide」引文逐字對 Gutenberg。Confirmed。
- Tufte 週加總 458→112、「method not reality」：VE 第 2 章原文（St. Lawrence 掃描 OCR）。Confirmed。
- **已修**：「Snow 是麻醉科醫生」無已讀來源支撐 → 改「倫敦的醫生」。
- **已修（Contradicted）**：初稿寫「教區委員會其實沒被說服」，與 Brody（教區委員會支持幫浦說）衝突；Hawe 的 committee 指衛生總署的科學調查委員會 → 改正。
- **已修**：初稿寫 Parkes「拿教區的圓反駁」；Brody 原文是 Parkes 評論的是 Snow 的地圖，教區的圓是「inviting a rebuttal such as Parkes'」→ 改成圓正好送給瘴氣派論點，Parkes 看的是 Snow 的地圖。
- **已修**：「Tufte 與流行病學者都同意它防止了疫情回頭」超出來源；Tufte 說 at a minimum prevented a recurrence、Hill 說 almost certainly some more deaths → 分開歸屬、改「可能還是有用的」。
- **已修**：「各家一致：地圖不是發現工具」——Koch & Denike 2010 只讀摘要，不能替他們表態 → 改成「說法有分歧，時間順序沒有爭議」。
- **已修**：Mason「資深副總 Jerry」、Lund「工程副總」、Dalal「AT&T 貝爾實驗室」都沒有已讀來源 → 刪頭銜，只留報告中的姓名與「負責工程」。
- 挑戰者號：53°F 建議、Hardy appalled、離線討論、engineering hat、Lund 證詞、73 秒、委員會結論，逐條對 Rogers ch5。Confirmed。63°F 以下 4/4、66°F 以上 3/20、Finding 6：ch6。Confirmed。
- Robison 三點、53/64、75/78、資料一項都沒拿到：Robison 2002 全文。Confirmed。
- Dalal 1989：至少 13%、「information available prior to the Challenger launch」。Confirmed。
- 「比 Tufte 早十一年」：1986 報告 vs 1997 書。Confirmed。
- 圖片：Snow 地圖 Commons 公有領域（upload.wikimedia 1280px 回 200）；Rogers 報告圖 nasa.gov 回 200，美國政府出版品。
- 只讀摘要：Koch & Denike 2010（已試：Exa web_fetch_exa 只回摘要與書目、Groundlane web_search 找不到 OA 版）正文已標「只讀到摘要」。

## post-review

- 正文先後照 book-guide-contract：開頭三段交代兩個故事、讀哪些一手材料、讀完能做什麼 → Broad Street 事件本身（時間表）→ 流傳版本逐點對照 → 病例下降、三種地圖、史學分歧 → 挑戰者號事件本身 → 委員會與 Tufte 的主張（含 Tufte 本章核心主張原句）→ 工程師反駁與反批評（Dalal）→ 圖在決策裡的角色（回答系列問題：看懂≠被採納）→ 三問與今晚動作。
- 遮掉第三節後，兩個事件的時間、地點、主角、結果都已講完。史料清算段落約正文四成，未過半。
- 範圍卡覆蓋：拆把手 9/8 ✓；地圖 12 月才展示 ✓；死亡數拆前已降 ✓（Snow 原表＋Snow 原話）；Tufte 散佈圖的批評 ✓（Robison/Boisjoly、Kosara）與反批評 ✓（委員會、Dalal）；圖在決策裡的角色 ✓；不講流行病學史 ✓（只留理解事件必要的瘴氣說一句）；讀者動作：引用前查時間順序 ✓。
- 同批篇目（含 Visual Explanations 書籍導讀）未放連結；已上線的 order 1、50 有連結，en 版連 -en，篇名照抄 title 前段。
- frontmatter：order 57、type deep-dive、tags 含 reading-guide、history（既有 tag）。check:post-quality 只有 visualization／statistics tag 對應詞 WARN，與同系列各篇相同，保留。
- check:references 本篇無錯（全站 5 個 ERROR 都在同批他篇缺 -en）；check:tw 0 blocking；check:process-leak 兩檔通過；check:no-emoji 通過；check:links 16 條外連 0 壞（academia、兩個 doi 回 403 屬擋機器人，已人工由 Exa 讀到）。

## post-polish

register-scan 初跑：長句 21 句、數字密度 8 段（挑戰者號背景段 12 個數字）、模板轉折 0、但書 7%。
修了：
- 拆長句：開頭兩段、Snow 背景、訪問反例、神話版引文、Gilbert 段、Brody/Hawe 段、Koch 段（拆成兩段）、Rogers ch5（改成條列）、Tufte 段（拆兩段）、Dalal 段、今晚動作。
- 數字密度：挑戰者號背景段刪掉日期、攝氏換算併為一處，13 張圖改在 Tufte 段只稱「那晚的圖表」；Tufte 散佈圖段刪 24 次與 29 度；Dalal 段刪 23 次與 31°F；Snow 段刪「不到六天」。
- 「反方的論點」主詞不清 → 「Tufte 這一邊的論點」。
最後掃描：長句剩 2（圖片 alt 與英文引文），保留。check:tw「用戶」→「家戶」。

## 冷讀

使用者這批要求「不要派子 agent」，改用 `codex exec`（read-only sandbox、空目錄 scratchpad/snow/cold、只給去掉 frontmatter 與參考資料的中文正文），請它以「沒有設計背景的台灣工程師／PM」答五題。

1. 兩個事件：答得出（1854 Broad Street、Snow 挨家訪問、9/8 拆把手、病例已在下降；1986/1/27 電話會議、管理層改口、73 秒解體、委員會認定決策有缺陷）。
2. 流傳說法與史料差距：答得出（地圖晚三個月、假說早五年；散佈圖用了拿不到的資料、混用氣溫與接縫溫度）。
3. 讀完能做什麼：答得出（列三個日期、看逐日數字、問資料誰拿得到）。對系列問題：「看懂了也不一定被採納」。
4. 看不懂／用語：「逐點對」（改「一項一項對」）、「病理理論撐著」（改成「一套疾病怎麼傳播的理論」）、「燒蝕」（補白話：封住後被燒薄 vs 封不住）、「看得清楚和想得清楚」（改成「資料呈現得清楚，和因果想得清楚」）、「這篇對系列的問題補上的一點是」像規劃句（改成「看懂了，也不一定會被採納」並寫出三種目標）。
5. 缺口／矛盾：地圖畫圖時間（補 Brody「12 月才畫出地圖」）；「拆把手仍然有用」太肯定（改「可能還是有用的」）；管理層改口後誰拍板（補 Kilminster 唸支持理由，委員會結論已寫決策者不知反對）；「拿到圖」歸為設計與前文打架（改：看懂是設計，拿到與照做是組織，並點出資料拿不到本身是組織問題）；結尾「當時已有」vs「拿得到」混淆（改成「做決定的人手上沒有」並明講兩者不同）。
以上全部中英同步改稿。
