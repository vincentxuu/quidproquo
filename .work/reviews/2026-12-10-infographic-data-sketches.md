# 審稿紀錄：Data Sketches 導讀（order 67）

檔案：`src/content/posts/design/2026-12-10-infographic-data-sketches.md`（＋ `-en.md`）
日期：2026-12-14。三關依序跑完，問題直接改進中英兩檔。逐條來源見 `.work/infographic-data-sketches/evidence.md`。

## post-verify

來源取得（無降級）：datasketch.es 24 篇長文（curl 全部下載）、官方試閱本 PDF（前言、Cairo 序、部分章節）、Routledge／T&F 書目、dear-data.com、MoMA Dear Data 音檔頁、Bigelow 2014 PDF 全文、Walny 2015 PDF 全文；Polygraph／The Pudding 關係用 Groundlane 查 Matt Daniels 個人頁與 Storybench。

🔴 已修
1. 初稿寫 Hamilton「替 Polygraph（後來的 The Pudding）做的稿子」：Polygraph 是 2015 成立的工作室，The Pudding 是 2017 另立的刊物，不是更名 → 改「Polygraph 的委託稿，後來刊在 The Pudding」，並連到 pudding.cool 原文。
2. 初稿寫 Bremer「每件作品都記時數」：DBZ 篇說 2017 年 1 月才開始真正記時（Top 2000 篇還說要開始記）→ 改「2017 年起每件作品都記時數」。
3. 初稿寫 Bigelow「所有人一開始都先畫草圖」：原文限定 observational studies 裡的設計師，訪談對象不在內 → 改「他們觀察到的設計師」。

🟡 已修
4. 「Wu 的旅行那件同時畫了兩個方向，是少數例外」：沒有逐篇統計，「少數例外」無法支撐 → 改「從長文看，兩位作者多半是一個點子做到底；Wu 的旅行那件同時畫了兩個方向，套上真資料後兩個都沒留下」。
5. 「沒有任何一件做過讀者測試」：只能說長文裡沒記錄 → 改「長文裡沒有記錄任何讀者測試」。
6. 「Bremer 和 Wu 也是兩人輪流交件」：兩人是同主題各做一件、一起發布，不是輪流 → 改「同一個主題兩人各做一件」。
7. Cairo「代表一種新的取向」：原文是 might be one of the first exponents → 改「可能是一種新取向最早的代表」。
8. Bremer 的〈Figures in the Sky〉原寫「倒數第二件」：她先完成 Fearless 才完成這件，是她最後完成的 → 改「她最後完成的作品」。

🟢 Confirmed（逐條對原文，詳 evidence）
- 計畫規則原文、2016-09-21 上線、一年變三年、書版與官網版差異、書的段落結構（intro／data／sketch／code／reflections）。
- 書目：2021、428 頁、A K Peters/CRC、Munzner 叢書、Cairo 序。
- Royal Constellations 全部細節（1992 族譜、補 ±150 人、四成無出生年、想放棄、星座設計、轉 90 度、刪 1000 年前、六代 hover、最短路徑、星溫配色與 "experiments for myself foremost"、半個月完成、再多兩週清單）。
- Four Years of Vacations（約 800 張、5 主色、兩草圖、"always explore the data first" 逐字、放射狀、程式一天＋三天）；Obama、HPFF 兩篇回指那次教訓的原句。
- 五個做法表格每格對應原文：Hamilton 素描本、DBZ "abstract shapes on paper"、Olympic 5000+ 與 "I wish that wasn't in the data"、DBZ 75 小時與砍半、Marble 20 小時與 19:45、Jeroen 羽毛尖端、RJ 往下沉、dive fractals 建議原句。
- Cardcaptor 86 小時與四項未用部分（合計約 28 小時）。
- 時間軸：前 10 件 ±10.5 個月、最後 2 件一年；Wu 最後一件 2019-11、Taylor Swift 兩年、ITP 駐村。
- 委託案：Hamilton（Polygraph）、Beautiful in English 與 Explore Adventure（Google News Lab、Cairo 藝術指導）、Send Me Love（SFMOMA、"still sort of cheating"）。
- Dear Data：52 週、明信片、紐約／倫敦、2014-09 起、背面圖例。
- Bigelow 2014：15 人、草圖依想像中的資料行為、T3 重做、兩個 outlier 學生沒發現、非資料元素一直改、I5 引文逐字。
- Walny 2015：22 人、35 張、圖像式與外部概念者觀察較深、作者自陳不可推廣。
- Dow 2010 只引一句結論，連到站內已上線篇〈先發散，再收斂〉。

範圍聲明：只檢查了文中提出的宣告。

## post-review

- 機械檢查：check:references 本篇兩檔無錯（全站唯一 error 是別篇 ntu-htlin…08 指向同批尚未寫完的 dear-data-en，非本篇）；check:tw 0 blocking；check:no-emoji 過；check-process-leak 兩檔 0；check-post-quality：無 error，tag `reading-guide`／`workflow` 在中文版出 warn（檢查器只比對英文字串），英文版 `workflow` 已有對應詞。tags 全用既有 tag。
- frontmatter：category design、type deep-dive、series 中英各自名稱、order 67、lang、date 2026-12-10。
- tldr：資訊型，第一句是事實（一年變三年），第二句是書的核心教訓，第三句給研究對照，第四句是動作；無自指、無「不是…而是」。description 描述內容。
- 結構（book-guide-contract）：開頭三段＝誰、何時、為何寫＋讀哪些版本（官網長文與試閱本，註明與紙本不同）＋讀完能做什麼 ✓；1a 核心主張引前言原文＋Cairo 序 ✓；2 兩個完整案例＋五個做法（先講內容）✓；3 書怎麼說 vs 長文記錄（一年變三年、委託案）✓；4 後來研究（Bigelow、Walny、Dow；沒人量過讀者）✓；5 今天值不值得讀 ✓；6 回答系列問題（規則之間的空隙可以被記錄；做出來≠讀者看懂）✓；7 判斷方法（取捨紀錄五欄）＋今晚動作 ✓。
- 後續研究段約占正文五分之一，未過半。遮掉第 3 節以後，讀者說得出兩人做了什麼、怎麼做、反覆出現哪些做法 ✓。
- 範圍卡：創作過程全公開（兩案例＋五做法）✓；從草圖到程式 ✓；與 Dear Data 對照（表格）✓；讀者能把一個視覺化從草圖做到成品並記下每步取捨（今晚五步）✓。範圍卡聚焦問題寫「一年做 12 個」，正文依長文更正為三年多。
- 站內連結：系列總覽、〈先發散，再收斂〉皆為已上線篇（written-posts.txt），篇名照抄 title；同批《Dear Data》只寫書名、連作者官網，未連站內。
- 圖表：沒有 diagram fence；兩張表（五個做法、Dear Data 對照）。內容是並列比較，表格最直接。

## post-polish

- register-scan（zh）初跑：長句 19 句、開頭段 11 個數字、「不是…而是」1 處、引述 4。
- 已改：開頭段拆成兩段並刪去月份等次要數字（4 月、9 月、11 月、428 頁移出正文段落）；Royal、旅行、Cardcaptor、委託案、Bigelow 等長句拆短；委託案三項改成條列；「不是靈感一閃，而是…」改成直述；刪「這句話後面會用到」（規劃句）。
- 複跑：長句降到個位數（剩 60–70 字句，可接受）；數字密度 0 段 ≥4；模板化轉折 0；但書 15%。
- 引述 4 個：計畫規則（作者原話定義計畫，比轉述有力）、"always explore the data first"（作者自承錯誤）各一，其餘兩個是中英版對應的出處行。
- writing-phrase-ledger 掃描：0 命中。
- 冷讀後補白話：canvas（畫得比較快的繪圖方式）、ITP（結合藝術與科技的碩士學程）、WebGL 改為「網頁 3D 繪圖函式庫」。
- 英文版同步所有改動；英文版不跑 zh 掃描指標。

## 冷讀

限制：任務指示「不要派子 agent」，冷讀由寫稿者本人在三關後只讀正文作答，不看 evidence。獨立冷讀由主 session 另以 Codex 補做。

1. 這本書講什麼？Bremer（荷蘭、天文→資料科學→視覺化）與 Wu（舊金山前端工程師）2016 年約好 12 個主題各做一件視覺化、自己找資料、程式從頭寫、全程記錄；2016 上線，2019 年底做完，2021 出書。✓
2. 作者怎麼說，和後來的研究／紀錄差在哪？前言說 12 個月，長文顯示拖成三年多，好幾件是委託案；書的核心教訓「先探資料再畫草圖」和 Bigelow 2014 觀察到的設計師坑一致，Walny 2015 只是探索性；作品沒做讀者測試。✓
3. 讀完能做什麼？對系列問題多了什麼？照五步寫取捨紀錄（畫原始資料、紙上兩三個方向、真資料第一版、記砍掉的東西、給一人看）；系列問題多了「規則之間的空隙可以被記錄、被檢查」，以及「做出來不等於讀者看懂，要補驗收」。✓
4. 看不懂或像中國用語的詞：初讀卡在 canvas、ITP、WebGL → 已補白話。「力導向佈局」「GEDCOM」「Vega-Lite」當段有解釋。無規劃用語（order、範圍卡、弧線）。

### Codex 獨立冷讀（2026-12-14）

冷讀者：Codex，只讀中文正文（全文 scratchpad/cold/ans/data-sketches.md）。主張與今晚動作都答得出。以下中英同步改。

| 回饋 | 處理 |
|---|---|
| 「以拍照時間當角度的放射狀排法」想像不出來 | 改：每趟旅行一圈，顏色依拍攝時間沿圓周排，像時鐘指針從頂端繞一圈 |
| 「資料的形狀」指什麼 | 改：寫成清點有幾筆、哪些欄位、哪裡缺，並補 Obama 篇實例（上節目 44 次、只有 29 支影片有截圖，這個落差成了作品要交代的一段） |
| 「圖像式表現／連到資料以外概念」不懂 | 改：補 Walny 的資料（行為在不同場合的恰當程度評分）與兩個例子：火柴人演出場合的小故事、把行為分成耗不耗體力兩組再比 |
| 「把每個欄位都畫一次」姓名、日期、編號怎麼辦 | 改：數值欄畫直方圖、日期欄依日期數筆數、類別欄數每類筆數、姓名與編號只查重複和空白 |
| 「給一個人看」問什麼、怎樣算看懂 | 改：請對方用一句話說出圖在講什麼，和你想講的結論意思一樣才算看懂 |
| 不自然句：「替這本書找了另一個位置」「找出洞見或支援決策」「程式對一個物件成立就對五千多面獎牌都成立」「有好月份也有壞月份」 | 改：「把這本書放進資料視覺化的歷史來看」「分析資料、找出重點，或幫人做決定」「一片羽毛畫對了，五千多面獎牌就會一次全部畫出來」「有些月份做得好，有些做得差，都沒關係」 |
| 像規劃筆記：「這篇讀的是…」「對這個系列多說了什麼」「它也提醒了這個系列的另一半」「哪些判斷能交給規則或 agent」 | 改：開頭改成「長文都免費放在官網…下面引的原文以官網版本為準」；H2 改成〈規則管不到的決定，可以寫下來〉，刪掉系列後設句，保留「決定可被記錄」「做出來不等於看懂、要補驗收」兩段內容；「本系列多數篇目」改「講資訊圖表的文章多半」 |
| 會跳過「書裡說的，和長文裡記下的」的委託案清單，想看卡住時怎麼解決 | 改：H2 改〈一年變三年：卡住的時候她們怎麼做〉；委託案壓成一句（只留 Hamilton 例）；新增五種脫困做法：換場合加時限（Figures in the Sky 火車三小時、Stellarium）、模糊問題換現成名單（Legends 女性諾貝爾獎得主）、接有截止日的邀約（Christmas Experiments）、先放下（Send Me Love 櫻花→樹枝碎形）、承認做不出來就換題（Taylor Swift 兩年→ITP 裝置）。逐句回長文核對，見 evidence |

改後重跑：check:tw 0 blocking；register-scan 數字密度 0 段、長句 13 句（60–68 字）；check:no-emoji 過；check-process-leak 兩檔 0；check:references 本篇無錯（全站剩 1 個 error，是別篇連到還沒寫好的 data-feminism-en）。
