# 審稿紀錄：Cleveland & McGill 1984 與 Heer & Bostock 2010 導讀（order 5）

檔案：`src/content/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock.md`（＋ `-en.md`）
日期：2026-12-10～11。三關依序跑完，問題直接改進中英兩檔（委派指示授權直接修）。全文讀取紀錄見 `.work/infographic-cleveland-mcgill-heer-bostock/evidence.md`。

## post-verify

來源取得：七篇 PDF 用 curl 下載、pdftotext 抽全文逐段讀（C&M 用 JSTOR 外公開副本 statsclass.com；Heer & Bostock、Kim & Heer 用 idl.cs.washington.edu；Saket、Quadri 用 arXiv；Davis 用 mucollective；Lee 用 hcil.snu.ac.kr 作者版）。候選與 metadata 用 Groundlane `web_search`／`paper_search`／`web_fetch`（Crossref API 核 Davis 卷期）；Groundlane 中途斷線後，D3 年份改走 Keenable keyless API（toolDegradation：Groundlane MCP disconnected → Keenable）。

🔴 Contradicted（已修）
1. 「Lee 等：面積、色相比長度有效」：Lee 2026 的七通道是 position、length、tilt、area、curvature、luminance、saturation，沒有色相；色相建議出自 seg-A 筆記另一句（hue over luminance／saturation），不是對長度。→ 改「面積比長度有效」。
2. 「長度誤差比位置大 40% 到 250%」：照抄原文句（Sec. 4.3），但原文的倍數是 2^.51=1.4 到 2^1.32=2.5，等於多 40% 到 150%；原文「250%」本身算錯。冷讀也抓到與附表不一致。→ 正文與附表統一寫「是位置的 1.4 到 2.5 倍」。

🔵 Misframed（已修）
3. 「1.96 倍」：數字對（.97 log units，95% CI .79–1.15），但容易被讀成答對率或跨實驗比較。→ 正文列出四個條件（任務、圖、量尺、只在同實驗內比），並補一句「比的是誤差大小，不是答對率」與例子；加註 1.96 與信賴區間乘數同值是巧合（論文 Fig.16 區間 = bootstrap SD × 1.96）。
4. 「最早的自動選圖系統 APT」：Kim & Heer 沒說「最早」。→ 改「1986 年的 APT」。
5. Kim & Heer「size 在彙總任務名列前茅」：原文是 Q1:size 在 summary 任務 "perform comparably to other encodings using position channels"；名列前茅的是 Q2:size。→ 改「跟用位置的畫法差不多好」。
6. Heer & Bostock 矩形面積：原句把 treemap 寫成對照組。原文是 1:1 長寬比在矩形與 treemap 兩種條件下都最差。→ 已改寫。

🟢 Confirmed（全文核對）
- C&M：JASA 79(387):531–554；兩人 Bell Labs；Kruskal 1975 原句、ANSI "by general agreement rather than by scientific test"；十種判斷與 "hypothesize an ordering"；Ehrenberg「只要精確，表格較好」；實驗一 55→51、50 張；實驗二 54→51、10 組×2=20 張、80 次判斷；兩群受試者無差異；誤差 log2(|err|+1/8)、midmean、bootstrap；"position judgments were 1.96 times as accurate as angle judgments"；大誤差 5.3 倍（長度）、7.3 倍（角度）；25–50% 低估；距離 0／2.8／5.6 cm 與 "a revision in the theory appears necessary"；四種改圖（點圖、分組點圖、差值線、framed rectangle）；"inescapable conclusion"；"neither graphical form should be used"；"cannot do more than assert…particular types of graphs"、"no proof that our laboratory results are realistic"；兩實驗平均不可互比。
- Heer & Bostock：CHI 2010、Stanford；1A 七種判斷、T6 圓餅、T7 泡泡、同格式；380×380、N=50、$0.05；資格測驗與試跑 >10% 不可用；"rough shape and ranking … preserved"；"angle should perform worse than length, but the results do not support this"；1B 1:1 最差；40 px 較差、80 px 之後 "little benefit"、格線 ≥8 px；$367.77 vs $2,190（6 倍）；中位 42 s；低於基本工資；186 人。
- Bostock 2011 與 Heer 等發表 D3（TVCG 17(12)，Keenable 取 CSDL 頁）。僅 inline，未列參考資料（只讀到書目頁）。
- Saket 2019：180 人、5 圖 × 10 任務、"significantly varies across task"、圓餅在 Retrieve／Extremum／Filter／Cluster 與長條表格相當、Correlation／Distribution 差、長條整體最快最準、5–34 點。
- Kim & Heer 2018：1,920 人、12 種編碼、4 任務、24 資料條件；colored scatterplot 隨類別數在 summary 任務變差；Q2:size 干擾位置讀取；APT 以 C&M 為效果依據。
- Quadri & Rosen 2022：1980 年以來、依低階任務；"no single visualization that is suitable for all situations"；重做稀少；受試者多為大學生或群眾外包。
- Davis 2024：TVCG 30(3):1756–1771（Crossref）；109 人、130,800 次；20–25%；<40%；約 2pp；"can dwarf"。
- Lee 2026：七通道四任務；長度準確度頂尖但偵測中等、面積反之；作者自提 stimulus-level cues。

歸因標籤：正文「作者……」約 4 處，分屬不同論文的自述限制，未堆疊。
範圍聲明：本次只檢查了文中已提出的約 45 條宣告，未評估覆蓋與可讀性。
下一步（未完成前不能 commit）：post-review、post-polish（已一併完成，見下）。

## post-review

機械檢查：`pnpm check:references` 兩檔 0 error（全站 4 個 error 屬其他同批文章的 -en 尚未寫出）；`pnpm check:tw` 0 blocking 0 to review；`pnpm check:no-emoji` 通過；`check-process-leak` 兩檔通過；`check-post-quality` 只有 tag `paper-reading`／`reading-guide` 的對應詞警告（導讀規定要加，保留）。未跑完整 `pnpm verify`／`astro check`（不 commit，交 pre-commit）。

🔴 必修（已修）
1. tldr／正文的衍生一致性：tldr「1.96 倍」附了任務條件（估小的是大的幾 %）；「換一批讀者排序會變」對應 Davis 段。無放大。
2. 範圍卡「只對讀精確比例成立」：有獨立 H2，且冷讀指出 H2 比證據說得滿 → 內文寫明直接證據只來自估比例，其他任務看後續實驗表。

🟡 建議（已修）
3. 正文順序對照 book-guide-contract：開頭三段（誰、何時、為何、讀哪部分、讀完能做什麼）→ 1a 核心主張（Kruskal／ANSI 背景＋「hypothesize」）→ 2 實驗本身 → 3 作者怎麼寫（結語原句 vs 只量兩組）→ 4 後來修正（Saket、Kim & Heer、Lee、Quadri、Davis，含 2024+ 兩篇）→ 5 今天還值不值得讀 → 6 回答系列問題 → 7 今晚動作＋自我檢查。齊。
4. 範圍卡「前置：4」：order 4 尚未上線 → 以篇名〈先寫讀者要做的判斷，再選形式〉描述，不放連結；連 order 0、1 與 learning 第 2 篇。
5. 圖表：本篇用兩張表（改圖對照、任務 × 後來實驗）承擔比較；未另畫 diagram，理由是內容是對照而非流程或層級，表格即是最合適的形式。
6. 數字：實驗規格集中到文末「附表：兩篇論文的實驗規格」（中英同步），正文每主張一個數字。

🟢 通過
- tags 全為既有 tag；series name／order 5 正確；中英互連（無 /en/ 前綴）。
- inline 連結：七篇論文第一次出現皆超連結；參考資料只列全文讀過的七篇。
- 主題歸屬：Kay & Heer、McColeman 屬「研究顯示能信幾分」那篇，本篇未展開；圓餅「占全部多少」只一句並指向後篇。
- 台灣讀者位置：開頭加「被要求圓餅改長條」的職場情境，今晚動作與三個情境（季報、產品週報、同事要禁用圓餅）。

## post-polish

模式：standard／bounded，授權直接改。

| 指標 | 修前 | 修後 |
|---|---|---|
| 長句 >60 字 | 18 句 | 4 句（約 2%） |
| 但書密度 | 4/75（5%） | 4/76（5%） |
| 單段 ≥4 數字 | 8 段 | 0（樣本數、HIT、費用、CI 等移到附表） |
| 姓名當主詞 | 0 | 0 |
| 模板化轉折 | 1（「不是推翻排序，而是測試」） | 0 |
| 一般英文術語 | 0 | 0 |

人工處理：Kruskal 段、Kim & Heer 段、系列連結段斷句；「群眾外包平台上的工作者」→「線上平台的付費受試者」；「視覺通道」「刺激物」改白話；「大致形狀」改「誤差隨比例變化的樣子」。保真：1.96、1.4–2.5、5.6 cm、50 人、六分之一、109 人、2 個百分點等未動；英文版同步。`writing-phrase-ledger` 掃描 0 命中。

## 冷讀

依 brief 不派子 agent；改用 Codex CLI（`codex exec`，read-only）當獨立讀者，只給渲染前去掉 frontmatter、連結網址與參考資料的正文（`body.md`），不給研究筆記與規劃表。

1. 論文是什麼：答得出 1984 Bell Labs 兩人、兩個紙本實驗（各 51 人）、「小的是大的幾 %」、1.96 倍；2010 Stanford 線上重做、每張 50 人、長度 > 角度沒被支持。
2. 作者 vs 後來研究：答得出「排序是假設、只量兩組比較、作者自己修正距離效應」；後來換任務（圓餅在找最大值不輸、面積易跳出）、換人（Davis：兩成到四分之一的人另有最佳圖、長條約多 2 個百分點）。
3. 能做什麼：在圖旁寫「讀者要回答哪一題」，比例題放共同刻度並排、差距直接畫差值線、其他任務先試讀。
4. 卡住的地方（全部已修）：拿掉刻度為何仍叫共同刻度 → 補一句定義；1.96 易讀成答對率 → 補例子；40%–250% 與附表 1.4–2.5 倍不一致 → 統一（見 post-verify 2）；「心理物理學」未解釋 → 補；「視覺通道」「刺激物」「大致形狀」「群眾外包平台上的工作者」直譯 → 改白話；「回到這個系列的問題」像中途讀 → 改「回到開頭的問題」；圓餅後篇一句像排程 → 改成說明分母不同、1984 年的結果不能直接套。中國用語：未發現。

### 獨立冷讀（codex）

2026-12-11。腳本去掉 frontmatter，只把中文正文交給 `codex exec`（read-only sandbox、空目錄、不給研究筆記），請它以「沒有設計背景的台灣工程師／PM」身分答五題。主張（1）與今晚能做的事（2）都答得出來，開頭與結尾不需重寫。

**codex 回答（原文）**

> 1) 選圖要先看讀者要做什麼，因為文章說「換成找最大值、比平均、看相關，或看個別的人，排序就會鬆動」。
>
> 2) 打開最近做的一張週報圖，照原文寫下「讀者看這張圖，要回答的是 ___。」我會填「這週的雲端成本是上週的幾倍？」
>
> 3) 我卡在這幾處：
>
> - 「不對齊刻度上的位置」：是兩條軸的起點不同，還是同一條軸上的長條沒有對齊？
> - 「加常數是為了避免誤差接近零時對數爆掉」：爆掉是算不出來，還是結果會變得很大？
> - 「會干擾讀者讀位置上的主要數值」：我想像不出點變大以後，為什麼會更難看出它落在哪個數值。
>
> 4) 這幾句像文章大綱或系列預告：
>
> - 「這篇把兩篇論文一起讀：排序怎麼來的、實驗量了什麼、常被引用的「1.96 倍」在什麼條件下成立。」
> - 「後面要講的修正研究，幾乎都是用這個方法做的。」
> - 「系列後面談圓餅的那篇會專門談這一題。」
>
> 5) 我會跳過「附表：兩篇論文的實驗規格」。看到「每張 50 人；每次判斷 0.05 美元」，我就會往下滑。手上的週報要怎麼改，正文的例子已經夠我動手了。

**修改（中英同步）**

- 開頭規劃句改成「讀完你會知道…」
- 「不對齊刻度上的位置」補例子
- 「對數爆掉」改為 0 取對數沒有定義
- Kim & Heer「大小干擾位置」補白話
- 「後面要講的修正研究」改「下一節的後續研究」
- 「系列後面談圓餅的那篇」改為篇名〈圓餅、3D 與面積圖示錯在哪〉
- 未改：附表（附錄性質，讀者本來就可跳過）
