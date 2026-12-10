# 審稿紀錄：配色的五個決定（order 23）

檔案：`src/content/posts/design/2026-12-10-infographic-color-decisions.md`（＋ `-en.md`）；例圖 `public/images/posts/2026-12-10-infographic-color-decisions/palette-cvd-3-6-10{,-en}.svg`（虛構資料，腳本在 `.work/infographic-color-decisions/make.py`）。
證據紀錄：`.work/infographic-color-decisions/evidence.md`。三關問題已直接改進中英兩檔。

## post-verify

全部來源下載全文逐句核對（curl＋pdftotext；Reda & Szafir 用 firecrawl PDF；Schoenlein、Kuo 抓 HTML）。Groundlane MCP 斷線，降級 curl → firecrawl → jina。

🔵 Misframed／Unsupported（已修）
1. 初稿表格寫聯想配色適用「水果、品牌、政黨」：Lin 2013 只測水果蔬菜與品牌飲料 → 刪「政黨」。
2. 初稿寫 Reda & Szafir 任務是「判斷是否由同一模型產生」：原文是四張 lineup 找出不同模型的那張 → 改寫。
3. 初稿寫 8% 是「歐洲白人男性估計」並掛 Crameri：Crameri 寫的是全球估計，白人男性的說法出自 Kuo → 改成兩句分開歸屬。
4. 初稿寫 Angerbauer 的問題「出在字太小、線太細、沒有標籤」：原文提可讀性、字級、細線，「沒有標籤」無依據 → 刪。
5. Schoenlein 的深色背景結論是轉述 Schloss 2019 → 正文改「整理先前的實驗指出」。
6. 研究筆記的 ColorBrewer 引句 "approximate evaluations" 在全文找不到 → 改用原文「一位紅綠色覺異常者評估、希望更完整測試」。
7. Mairena 年份與會議只是推定 → 參考資料不寫會議與年份。
8. 初稿 Sim Daltonism「iOS 可以拍印刷品」是推論 → 改「iOS 版用相機即時看」。
9. 「台股紅漲」原無來源 → 補 Yahoo 奇摩股市服務中心頁；不寫美股慣例（沒有一手來源）。
10. 圖說「靠圖例根本對不回去」過強 → 改「更難」。

🟢 Confirmed
- Tseng 2023：96.4%→86.6%、>7 類仍高、主觀變難、Set3／Cat10 建議。Tseng 2024：20 色盤、色相＋亮度。Szafir 2018：461 人、與粗細成反比。
- Economist >4 類重想、灰色「其他」；Datawrapper 全灰、視線順序、降飽和／不透明度；Ajani 聚焦版內容（數字不放，留給 order 19）。
- Liu & Heer：viridis 最準、jet 最差、naive rainbow worst。Reda & Szafir：nameable colors 較準、無假特徵。
- Schloss 2025 dark-is-more；Schoenlein 2026 opaque-is-more 與背景。
- Kuo 2023 全文（研究筆記原為 🟡，本輪讀到全文升級）：3.46%／0.14%、一到七年級。Crameri 8%／0.5%。Angerbauer 60%、"Don't rely..."。Hue-Man 結論兩句。Lin 2013 t(126)、具體類別最大。
- 工具：ColorBrewer 2.0 選項、viridis 0.6.5（2024-01-29）、matplotlib 預設 viridis、DevTools Emulate vision deficiencies（Chrome 83）、Color Oracle 1.3、Sim Daltonism、Coblis 本機計算、WCAG 1.4.1／1.4.11 3:1，皆回官方頁。
- 例圖數字（撞色組數）由腳本計算，Machado 矩陣對作者頁核對。

⚪ 沿用研究筆記未重抓：台灣《網站無障礙規範》生效日與 WCAG 2.2（new-a11y A-10 已 ✅）。

## post-review

- 機械檢查：check:references 本篇無錯無警告；check:tw 0 blocking；check:no-emoji 過；check-process-leak 0。
- frontmatter：type guide、series 23、tags 沿用既有（color、visualization、infographic、accessibility）、中英互連、lang 正確。tldr 寫答案與數字，無自指、無否定式對比。
- 範圍卡逐項：96%→87% 無 7 色斷點 ✓；彩虹讀值差、看型態好 ✓；viridis／ColorBrewer ✓；顏色＋直接標籤＋形狀 ✓；深色＝多 ✓；語意色 ✓；例子「3、6、10 色」→ 例圖（另加兩種色盲模擬，同時示範「跑一次色盲模擬」）✓；自我檢查「五個決定各一錯例」✓（五題附答案）。不講品牌色系統 → 導到站上 Design System 配色文。
- 證據三色標示：開頭總表每個決定標一次。
- 同批篇目（order 19、31）只寫篇名不放連結；已上線的 order 0、1 有連結。
- 主脊：按五個決定排，每節固定「證據→今晚能做的事」，最後一節檢查清單收斂工具。
- 補強：決定三加深色模式會讀反（Schoenlein），是範圍卡沒列但讀者用得到的動作。
- 例圖：cairosvg 轉 PNG 目視；初版 1030px 超出 viewBox → 重排為 792px 寬、加大字級以利手機。infographic-design skill 的「小稿給使用者挑、Codex 互評」流程沒跑（資料示範圖，非重點插畫）。

## post-polish

- register-scan（zh）：初稿長句 12 句、數字密集段 6 段 → 拆導言、Tseng、經濟學人、Datawrapper、Ajani、Schoenlein、Angerbauer 等句；Tseng 段刪樣本數與色盤數、Kuo 段刪「三年」、Angerbauer 改「上千張」。複掃長句 5 句（含圖 alt、工具清單項，保留），數字密集段剩 3 段（Tseng 2→10 類與百分比、色盤名稱中的數字、Kuo 盛行率與 1/30），都是讀者做判斷要的數字。但書 9%、引述區塊 1（作者反直覺判斷，保留）、姓名當主詞 0、模板化轉折 0、英文術語 0。
- writing-phrase-ledger：0 命中。
- en 版 register-scan 以字元計，不適用；人工讀過句長，同步所有修正。

## 冷讀

只給正文、假設沒讀過系列的讀者讀一次：
- 開頭場景（十條線＋圖例＋色盲同事）三句就把五個決定的動機帶出來，總表讓人知道全篇地圖。
- 「沒有 7 色斷點」之後立刻接「但編輯部說 4」，讀者可能疑惑該聽誰 → 已有「讀得準和讀得輕鬆是兩回事」一句過渡，今晚動作給出明確門檻（4）。可接受。
- 決定三的「opaque-is-more」較抽象 → 已收斂成一句可做的事（深色模式兩種都看）。
- 決定四先給台灣盛行率再談模擬器不足，順序合理；圖說結論與圖上數字一致（中英對過）。
- 自我檢查五題對應五個決定，答案都指回對應節的動作。
- 沒有規劃用語（order、範圍卡）出現在正文。

### 獨立冷讀（codex）

2026-12-11。腳本去掉 frontmatter，只把中文正文交給 `codex exec`（read-only sandbox、空目錄、不給研究筆記），請它以「沒有設計背景的台灣工程師／PM」身分答五題。主張（1）與今晚能做的事（2）都答得出來，開頭與結尾不需重寫。

**codex 回答（原文）**

> 1. 文章主張「配色要服務的是『看懂』」，所以用幾種顏色、怎麼凸顯重點、數值用什麼色階、怎麼讓色盲讀者分辨，以及要不要照聯想配色，都要看讀者需要從圖上讀出什麼。
>
> 2. 拿手上的折線圖試一次：「每條線在尾端直接寫名字，拿掉圖例」。
>
> 3. 我卡在這幾處：
>
>    - 「亮度單調的色階」：是指顏色只能一路變亮或變暗嗎？換色相也可以嗎？
>    - 「靠色相拉開的類別色盤最好，但亮度差也有貢獻。」我不知道怎麼看出兩個顏色主要差在色相還是亮度。
>    - 「如果色階看起來是從背景淡出來的」：我想像不出這在深色背景上長什麼樣。
>
> 4. 「小多圖」像直譯術語，後面的「每類一小格」我一看就懂。以下幾句比較像在交代編排：
>
>    - 「這篇只談資料圖和資訊圖表裡的顏色」
>    - 「細節留給系列裡〈讓重點跳出來：聚焦勝過去雜訊〉一篇。」
>    - 「要給螢幕閱讀器、低視能讀者什麼，系列後面〈替代文字之外：讓看不到圖的人也讀到重點〉一篇會談。」
>
> 5. 我會跳過決定三裡「四張色彩圖裡有一張來自不同的資料模型，請受試者把它找出來」那段。光看文字，我想像不出受試者在比什麼。我只想先知道手上的熱圖該用哪種色階，會直接往下看「今晚能做的事」。

**修改（中英同步）**

- 表格第一次出現「亮度單調」補白話
- 「亮度差也有貢獻」改寫
- 深色背景「淡出來」改寫成具體樣子
- Reda & Szafir 找不同的任務改寫成可想像的描述
- 「小多圖」統一為「小倍數圖」（3 處）
- 刪「這篇只談資料圖…」範圍句；兩處「系列後面…會談／細節留給」改成「見〈篇名〉」
- en 同步；另順手修正 focus-over-declutter-en 引用本篇的舊英文篇名
