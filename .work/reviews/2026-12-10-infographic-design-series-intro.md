# 審稿紀錄：2026-12-10-infographic-design-series-intro（中英）

日期：2026-12-10。範圍：`src/content/posts/design/2026-12-10-infographic-design-series-intro.md` 與 `-en.md`。依序執行 post-verify → post-review → post-polish，再做冷讀；發現的問題已直接修改兩個檔案（中英同步）。

## post-verify

工具：Groundlane `web_search`（Ajani 出版資訊、Hill 摘要）；Groundlane `web_fetch` 抓 PMC 回 403，改用 firecrawl_scrape 取 PMC 頁面 metadata。論文 PDF 用 curl 下載後以 pdftotext 讀全文比對（Harrison、Borkin、Kong、Ajani、Haroz、IGenBench、Kosara & Haroz）。研究筆記對照 seg-A/B/C/D/E1/E2、gap-closure.md、research-note.md。

| # | 宣告 | 判定 | 依據／處理 |
|---|---|---|---|
| 1 | Harrison 2015：前 500 毫秒形成穩定的美感判斷，主要看色彩與複雜度 | 🟢 Confirmed | PDF：「reliable opinion of the appeal … within the first 500ms」「largely based on colorfulness and visual complexity」；1,278 人 |
| 2 | 同句「跟看不看得懂無關」 | 🔵 Misframed → 已修 | 實驗沒有量理解（只看 500ms、評喜好），而且作者寫的是好感與 engagement、記憶度有關。改成「受試者每張只看半秒，實驗量的是喜不喜歡，沒有量看不看得懂」 |
| 3 | Borkin 2013 作者自述「更好記不一定更好懂」 | 🟢 Confirmed | PDF 原句 "Clearly, a more memorable visualization is not necessarily a more comprehensible one." |
| 4 | Kong 2019：標題與圖不一致時回憶跟著標題走 | 🟢 Confirmed | PDF："recall … more frequently aligned with the titles than the visualization" |
| 5 | Hill 2025：部分占整體時圓餅、甜甜圈、長條一樣準 | 🟢 Confirmed | 摘要（Sage／J-GLOBAL，24(1):3–23）與 seg-A S13 全文引句 |
| 6 | 同處「長條比圓餅準在要排序**或比兩塊**時成立」 | 🔵 Misframed → 已修 | Hill 只說排序（ranking）時長條較準，沒有「比兩塊」。改成「在要排出大小順序時成立」 |
| 7 | Ajani：只去雜訊結論沒變好；加結論標題、強調色、標註後才明顯提高 | 🟢 Confirmed | PDF「2.96 fold (Est = 1.08, p = 0.006)」；去雜訊組不顯著見 gap-closure 更正 |
| 8 | Ajani 出版年「2022，2021 線上刊出」 | 🟢 Confirmed | PubMed：TVCG 2022 Oct;28(10)；NSF PAR：2021-03-24 |
| 9 | Haroz 2015：象形圖表示資料時無害或有益，多餘的圖會分心 | 🟢 Confirmed | PDF："superfluous images can distract … no user costs – and some intriguing benefits – when pictographs are used to represent the data" |
| 10 | 流感疫苗 RCT：資訊圖沒提高接種率，差不到一個百分點；作者 Szilagyi，2025 JAMA Netw Open | 🟢 Confirmed | PMC metadata（作者、2025-08-13、22,233 人）；47.5% vs 46.9%、aRR 1.02 見 gap-closure 全文核對 |
| 11 | IGenBench：最好的模型逐題多半正確、整張全對不到一半；常見資料編碼變形與文字錯誤 | 🟢 Confirmed | PDF：Q-ACC 0.90／I-ACC 0.49；「distorted data encoding (e.g., incorrect bar heights) or textual errors」 |
| 12 | 同項「美感判斷則還是要人來挑」 | 🟡 超出所連來源 → 已改 | IGenBench 沒談美感。改成作者自己的結論「human verification and post-editing remain necessary」，並交給第八段 |
| 13 | 三色證據標示「的依據是 Kosara & Haroz」 | 🔵 Misframed → 已修 | Kosara & Haroz 列的是六種效度威脅，沒有這三類標示。改成「三種標示是本系列自己的分法；判斷能信幾分的問法參考 Kosara & Haroz，濃縮成三題」 |
| 14 | 偏誤段：1984–2016、記憶度無近年重做、只找到 RE:LAB 與日本図解書、AI 段沒有量讀者理解、四輪盲測每輪一人一圖題目不同 | 🟢 Confirmed（研究筆記） | research-note.md「偏誤」節逐條一致 |
| 15 | 系列 113 篇；主題 32／書 45／論文 8／經典 16／組織 12；「只讀主題篇」連同總覽 32 篇 | 🟢 Confirmed | 用 awk 數規劃表篇目總表：主題 31＋主題＋組織 1、書籍 44＋書籍＋組織 1、組織 12、經典 16、論文 8；各段列出的主題篇共 31 篇，加總覽為 32 |
| 16 | 第三段延伸「Tufte 的四本書」 | 🔴 Contradicted → 已修 | 第三段只有 20、21、28 三本（Visual Explanations 是 58，在第五段）。改成「三本」 |

例子查核：開頭三張圖與自我檢查的「92.4」「五項裡贏三項」是自製的假設例子，沒有冒充真實模型。全篇歸因標籤 0 處。

範圍聲明：本次只檢查了文中已提出的 16 組宣告，沒有評估文章對主題的覆蓋是否完整。
下一步（未完成前不能 commit）：post-review、post-polish。

## post-review

機械檢查：`pnpm check:references` 0 error（全站 214 個 warning，都不在本篇）；`pnpm check:tw` 0／0；`check:post-quality` 兩檔通過；中英 heading 數、連結數一致（20／25）。`check:series-plan` 原本因為缺這份紀錄而報 🔴，本檔就是要補這個缺。order 1 的審稿紀錄不在本次範圍。

| 層級 | 問題 | 處理 |
|---|---|---|
| 🔴 | 跟已寫好的 order 1 不一致：order 1 談四種目標（加上「讓人照做」），總覽只講三種 | 定目標那步補一句括號，第一段說明也補「第 1 篇也談第四種目標」；開頭三張圖的框架不動（符合範圍卡） |
| 🔴 | tldr 寫「懶人包在隨機試驗裡多半沒贏過文字」，比正文說的範圍大（正文只講健康傳播的試驗） | 改成「健康資訊的懶人包」；英文版同步改成 health infographics |
| 🟡 | tags `design` 跟 category 重複；order 1 用的是 `infographic` | 改成 `[infographic, visualization, series, intro]` |
| 🟡 | 「我該從哪篇開始」只有篇名沒有連結；order 1 已經存在 | 第一段的篇名與「時間少的話」都加上 order 1 的連結；「前四篇」實際列了五篇，改成「前五篇」 |
| 🟡 | 文章開頭直接進例子，沒有說這系列是什麼 | 加一段導言：113 篇、涵蓋哪四種圖、證據標示、前七段與第八段各寫給誰 |
| 🟢 | 範圍卡對照：六步流程、三色標示、八段入口、五種篇目、四條路線、「同一份資料三張圖」開場、三圖自我檢查附折疊答案，都有；「讀完 0–4 可跳讀」符合入口段；「不講任何一條規則的細節」也守住了（「讀完會知道的事」每條只用一句話加連結） | 不用動 |
| 🟢 | 各段列出的篇名逐條對照篇目總表都一致；參考資料 10 條都有 inline 連結；heading 沒有跳級，每個清單前都有引導句 | 不用動 |

## post-polish

掃描（修改前→修改後）：長句 8→6（剩下的都是以問號斷句的步驟項目和「延伸」書單，scanner 只認句號，不算違規）；但書 7%；引述 0；數字密度沒有超標；姓名當主詞 0；模板化轉折 0；一般英文術語 2→1（只剩首次出現的「評測（benchmark）」中英並列）；phrase ledger 0 命中。

修改了：
- 拆長句：「選形式」那步的括號清單改成問句；「讓 agent 出圖」路線拆成三句；流感試驗那句拆開，加上「兩萬多人」；中文排版偏誤那句拆成兩句；Kosara 那句拆成兩句。
- 「Borkin 的記憶度研究作者自己寫明」主詞不清，改成「Borkin 等人在記憶度研究裡自己寫明」。
- 「裝飾有沒有動到資料編碼」對沒有設計背景的人太術語，改成「有沒有改動到表示數字的長度、位置或面積」。
- AI 那一項「資料編碼變形與文字錯誤」改成「長條高度跟數字對不上、字寫錯」。
- 參考資料的說明補上關鍵數字（Harrison 1,278 人／500 毫秒，IGenBench 0.49）。
- 英文版同步做以上修改。

## 冷讀

只讀渲染後的正文（不看 frontmatter），用沒看過研究筆記的讀者角度回答：

- **這系列談什麼？** 修改前要讀到第二節，才從「系列共 113 篇」拼湊出來；修改後導言第一句就答了：怎麼把數字和概念做成看得懂的圖，每條規則都標出證據多寡。✅
- **我該從哪篇開始？** 有三種答法：照自己卡住的步驟找對應段落、時間少就讀前五篇（第 1 篇現在有連結）、或依工作挑四條路線之一。修改前「前四篇」卻列了五個，已經修正。✅
- **讀完能做什麼？** 拿自己的圖說出卡在哪一步（「拿你手上的圖對一次」）；分辨三張圖各自的目標（自我檢查）；知道五條最一致的結論和證據的盲區。✅
- **看不懂的詞或像中國用語？** 「頭圖」偏中國用語，改成「封面圖」；「點圖」補上「每個分數畫成一個點」；「資料編碼」改成白話（見上一節）；「benchmark」改成「評測（benchmark）」。「assertion–evidence」「卡托圖」「Isotype」「APT」是篇名或專有名詞，在總覽裡不展開，讀者點進對應文章會看到解釋。`check:tw` 0 命中。

修改後重跑：`pnpm check:references` 0 error、`pnpm check:tw` 0／0、`register-scan.sh` 如 post-polish 節所列。沒有 commit，也沒改 series.ts。
