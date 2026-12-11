# 審稿紀錄：Datawrapper 與 Flourish（infographic-datawrapper-flourish）

檔案：src/content/posts/design/2026-12-10-infographic-datawrapper-flourish.md、-en.md。2026-12-11。查證明細：.work/infographic-datawrapper-flourish/evidence.md。

## post-verify

- 抽出 22 條事實主張（日期、限制、方案條款、數字、引言），逐條回一手頁面全文核對，全部 Confirmed；明細與快照在 evidence.md、snapshots/。
- 工具降級：Groundlane web_fetch／web_search 中途連續逾時 → Keenable keyless 搜尋＋本機 curl；Flourish 說明中心擋 curl，改回 Groundlane web_fetch（browser fallback）成功。
- 修正：
  - 「新聞編輯部最常用」無來源，改「常用」。
  - Lorenz 引言出處為 2016 部落格轉引訪談，訪談年份不明，刪「2016 年」。
  - 「Lorenz 原本是記者」只有搜尋摘要，刪；改寫為 beta 週年文可證的「在 ABZV 教資料新聞」。
  - Kiln「倫敦」未證實，刪地點。
  - 「長條間距」例子來自 2021 第三方比較，刪。
  - Flourish「沒有依圖型區分限制」是從缺席推論，改成「文中沒有提到長條圖例外」。
  - 「沒有 Presenter 的作品可被複製」改成 FAQ 原意「免費版的新作品發佈後任何人都能複製」。
  - Flourish 變化「寫在方案說明裡、沒有理由」不公平（FAQ 有 Why these changes），改寫成兩家改的東西不同。
  - facet-orgs 的「44 人併入」找不到一手來源，未使用。
- 作者判斷（不加但書，寫成主張）：理由綁讀者、兩家往簡報／報告使用者靠近、三種放法分類。

## post-review

- 機械檢查：check:references（本篇無錯；全站 2 個 error 屬其他進行中文章）、check:tw 0 blocking、check:no-emoji 通過、check-process-leak 通過。
- frontmatter：series 名稱中英分別「資訊圖表設計」「Infographic Design」、order 106；tags 全用既有 tag（visualization、infographic、journalism、tools、acquisition、reading-guide）。
- 結構：是什麼（兩套工具從哪裡來）→ Datawrapper 限制（表＋四條逐一講理由）→ 預設開著的規則 → 規則會改（雙軸圖）→ Flourish 路線 → 收購後變化 → 判斷方法（三種放法表＋三問）→ 今晚動作 → 回答系列問題。範圍卡要求的部落格規則與預設值、2025 改版、2022 收購、「用預設值當起點、知道哪些有理由」都有對應段落。
- inline 連結：每個工具、每條規則、每個日期與數字都在該句附一手連結；同系列已上線的三篇（誤導圖表、字放哪裡、替代文字之外）連結並照抄 title；同批的〈設計工具的 AI 功能在做什麼〉只寫篇名。
- 圖解：用兩張比較表（Datawrapper 限制表、三種放法表）承擔結構，不另畫圖。
- 修正：替代文字篇的連結文字原本是縮短的標題，改為完整 title；英文版連到中文篇名的地方改成英文版 title。

## post-polish

- register-scan（zh）：長句 10 → 拆了 6 句（Clark 段、截斷軸替代、雙軸圖原文、原文保留、無障礙頁、Flourish 創辦）；但書密度 5%；數字密度 3 段各 4 個（創辦史、色盲檢查、11/17 方案），都是同一事件的日期＋數量，保留；模板化轉折 0。
- 用語：「用戶」→「使用者」；英文版統一美式拼字（visualization、color、center、license、gray）。
- 冷讀後再改的措辭見下節。

## 冷讀

2026-12-11。去掉 frontmatter 與參考資料，只把中文正文交給 `codex exec`（read-only、空目錄、不給研究筆記與規劃表），請它以「沒有設計背景的台灣工程師／PM」答四題。

- 第 1 題：答得出兩套工具、Datawrapper 硬限制＋自動檢查、Flourish 範本＋建議，以及 2022-02-02、2025-04、2025-11-17 三個時間點與結果。✓
- 第 2 題：答出核心主張（規則放在哪裡決定有沒有被執行、要公開理由）與雙軸圖、發散式長條兩個修正。✓ 它質疑兩點推論：「Business 方案＝受過訓練的讀者」「找不到理由＝改了沒事」→ 兩處都改寫（前者改成只陳述免費使用者做不出來；後者改成具體檢查動作）。
- 第 3 題：列得出今晚四項檢查，並說出「從團隊怎麼做圖下手」的收穫。✓
- 第 4 題（看不懂／翻譯腔／規劃筆記）與處理：
  - 「發散式長條」沒有畫面 → 表格補一句圖長什麼樣。
  - 「Marimekko 圖」沒解釋 → 刪，只留 3D 地球。
  - 「WCAG AA」未解釋、「最後無不無障礙」拗口 → 改寫為「國際網頁無障礙標準 WCAG 的 AA 等級」「做出來的圖能不能讓每個人讀」。
  - 「贊成與反對的總數」與 100% 比例混淆 → 改「各占多少」。
  - 「用方案把讀者分開」主詞不清 → 改寫。
  - 「軸的最小值」→「縱軸只能從零或負數開始」；「預設值當成基準線」與零基線混淆 → 改「起點」（tldr 同步）。
  - 「指出的問題對一般讀者仍然成立」直譯 → 改成具體會誤讀什麼。
  - 「普通圖」→「長條圖、折線圖和地圖」；「方案改綁」→「新方案改由 Canva 訂閱提供」。
  - 誤導圖表篇的連結句像插入 → 補上年報、廣告、選舉文宣的脈絡。
  - 「這個系列一直在問」像中途加入 → 改成直接提問。
  - 〈設計工具的 AI 功能在做什麼〉只有篇名：同批尚未上線，依規則不放連結，保留篇名（使用者同意不補：BRIEF 規定同批不放連結）。
- 中國用語：codex 未列出。英文版同步以上全部修改。
