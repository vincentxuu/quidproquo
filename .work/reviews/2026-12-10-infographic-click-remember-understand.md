# 審稿紀錄：被點開、被記住、被看懂是三件事（order 1）

檔案：`src/content/posts/design/2026-12-10-infographic-click-remember-understand.md`（＋ `-en.md`）
日期：2026-12-10。三個 skill 依序跑完，問題已直接改進中英兩檔（使用者授權直接修）。

## post-verify

來源取得：PDF 用 curl 下載後以 pdftotext 抽段落讀（J-STAGE、tcataiwan、White Rose、arXiv、作者頁）；PMC 全文用 PMC OAI（XML）；JAMA 研究信用 Groundlane `web_fetch`（PMC 頁，非截斷）；Buljan 與 scoping review 用 PubMed E-utilities 摘要；黃惠萍職稱用 Groundlane `web_search`（陽明交大 ICS 頁、scholar.nycu）。對照 `.work/research/infographic-design/`（seg-B、facet-taiwan、facet-world-asia、gap-closure）與 `.work/infographic-click-remember-understand/evidence.md`。

🔵 Misframed（已修）
1. 流感 RCT「22,233 名病人隨機分組，一組資訊圖表，一組照常照護」：原文是三組（醫師影片 7,410／資訊圖表 7,406／照常 7,417）。47.5% vs 46.9%、aRR 1.02 [0.99–1.06]、P=.16 正確。→ 改成「隨機分成三組」，比較只限資訊圖表 vs 照常。（PMC12351418 Results 段）
2. Scoping review「說有效的研究，常量的是讀者自評的喜好，而不是理解題或行為」：摘要只說 81 篇檢驗成效中 71 篇（87.7%）報告有效、many studies lacked rigor；沒有說它們量的是自評喜好（這是 seg-B 第 236 行的推測）。→ 刪掉，改寫成「上面這幾個設計較嚴謹的隨機試驗，結果都是沒差」。另補作者：Kong, H.-K. 等，*Health Commun* 40(2):222–232（2025，2024-04 線上刊出）。

🟡 用字偏差（已修）
3. 「配柴犬插圖」：Lien & Wu 的類別是 text paired with images of animals（263 則 shiba inu dog）；衛福部的總柴多為真狗照片。→ 改「柴犬圖片」，英文版 illustrations → images／pictures。
4. Shibuya「搶購明顯減少」（修稿時一度加的「明顯」）→ 去掉，原文 reduced panic buying，未給強度措辭。

🟢 Confirmed（全文核對）
- 中村 2007：最佳映像單選 映像5（同心円）24.2%（N=347，東洋大 272＋日大 75）；「机の下にもぐる」映像4 ピクトグラム 74.1% vs 映像5 55.0%（図13，複数回答）。摘要原句：評価最高は同心円パタン、行動指示ピクトグラムが適切な行動を最も促進。自陳意圖。正文「74.1%，同心圓版約 55%」正確。
- 黃子芸、黃惠萍 2018（年會版全文）：840 人、各組 210、電腦隨機分派；閱讀經驗 4.96／5.07／5.83／4.98；理解 5.01／4.76／4.21／4.86；Scheffé：純文字>動態、靜態>動態、互動>動態，純文字 vs 靜態不顯著。摘要結論「靜態式和動態式資訊圖像給予閱聽人較佳的閱讀經驗，純文字和互動式資訊圖像則較能提升閱聽人的閱讀理解」；討論段把動態式理解最低歸因於只能控制播放、閱讀自主性受限。正文「動態版經驗最高、理解最低、顯著低於純文字；靜態與純文字理解無顯著差異」與「讓讀者自己控制節奏」都對得上。黃惠萍 2018 時為交大傳播研究所教授（scholar.nycu：2013/1 起；ICS 個人頁）。註：靜態版閱讀經驗也顯著高於純文字（5.07 vs 4.96），正文沒提，不影響論點。期刊版付費，數字以年會版為準。
- Lien & Wu 2021：925 則 COVID 貼文；animals vs pure text likes p=0.007；formats 的 shares p=0.81（不顯著）。正文「讚數顯著比純文字多、分享數無差異」正確。注意作者討論段自己寫 "more likely to be liked and shared"，與自家表 4 不符（facet-taiwan 已記）；正文跟表走，正確。
- SWAT 116（Arundel 2026, *Trials*）：29 站隨機（14／15）；"does not increase participant recruitment, but estimates were imprecise"。
- BASIL+（Atha 2025, *PLoS One*）：一頁 infographic，招募、表達意願、留存皆無證據改善。
- Buljan 2018（PubMed 摘要）：三個平行 RCT（學生 171、民眾 99、醫師 64），知識無差異；三組都偏好 infographic、閱讀經驗較好。正文已標「只依摘要」。
- Chapman 2019（White Rose 作者稿）：41 篇（14／14／13）三臂；visual vs plain English 總互動 P=0.001；95% 互動來自醫療人員；民眾互動差異 P=0.082 不顯著。
- Trueger 2023（*JAMA* 研究信）：205 篇 RCT、12 本 JAMA Network 期刊；linking VA 點擊中位數 18 vs 11 vs 9（P=.02）；限制含 "artificiality of 3 near-simultaneous posts" 與 platform-reported metrics。
- Shibuya 2022：55 個行政區 1,658 店 DiD；口罩地圖使用多的區域搶購減少；高大學畢業率區域有效、低畢業率區域不顯著。
- Borkin 2013：每張圖 1 秒；原句 "a more memorable visualization is not necessarily a more comprehensible one"。
- Borkin 2016：眼動＋回憶；標題是最常被注視與描述的元素。
- Arunkumar 2023：axes 與 text annotations 決定被當成 information；image 型 "less effective in conveying trends and messages, though they elicit a more positive emotional judgment"。
- Harrison 2015：500ms，colorfulness 與 visual complexity。
- Kong 2019：多數人仍覺得圖 impartial；回憶較常與標題一致。
- Kim 2023：data summary with highlights and data labels、visual legend with text labels。

歸因標籤：全篇「作者……」約 6 處，各自掛在不同研究的自述限制上，沒有疊在同一句；不需合併。
範圍聲明：本次只檢查了文中已提出的 17 條主要宣告，未評估文章對主題的覆蓋是否完整。
下一步（未完成前不能 commit）：post-review、post-polish（本次已一併完成，見下）。

## post-review

機械檢查：`pnpm check:references` 兩檔 0 error 0 warning；`pnpm check:tw` 0 blocking 0 to review。未跑完整 `pnpm verify`／`astro check`（不 commit，交 pre-commit）。

🔴 必修（已修）
1. 標題與正文不一致：標題「三件事」，正文「研究把它拆成四種結果」。冷讀會卡住。→ 正文改成「研究至少拆成三種：被點開、被記住、被看懂。公共衛生和防災研究還會量第四種：讀者有沒有照做。」標題與 series 範圍卡維持「三件事」，tldr 原本就列四種驗收，現在能對上。
2. 衍生內容（tldr／description）：跟正文一致；流感「三組」的修正不影響 tldr 措辭（tldr 只說多半跟純文字差不多）。無需改。

🟡 建議（已修）
3. 範圍卡「前置：0」：正文沒有連到 order 0。→ 結尾加「[系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)」（英文連 `-en`）。
4. 參考資料：scoping review 缺作者、卷期 → 補齊。其餘 17 筆書目與正文 inline 連結一一對應。

🟢 通過
- 範圍卡逐項：Borkin 記住≠理解（有）；圖像型較難傳趨勢（Arunkumar，有）；回憶跟著標題走（Borkin 2016＋Kong，有）；健康傳播 RCT 不輸也沒贏（流感、SWAT 116、BASIL+、Buljan，有）；visual abstract 效果在曝光（Chapman、Trueger，有）；例子「同一健康資訊的文字版與懶人包版」＝Buljan＋黃惠萍；自我檢查三情境（社群貼文、技術文件、教學影片）附折疊答案；「不講怎麼做」——驗收表只給方向一欄，未展開做法，守住邊界。
- 結構（deep-dive）：開頭兩個反差案例 → 四欄框架 → 記憶／標題／RCT／visual abstract／台日 → 偏誤 → 驗收表 → 自我檢查 → 參考資料。
- tags：visualization、infographic、learning-science、health、user-research 皆為站內既有 tag，與同系列 order 0 一致。
- inline 連結：每個數字與研究結論都有 inline 連結。
- 主題歸屬：Borkin 實驗細節、標題寫法都只一句並指向系列後篇，沒越界。
- 台灣讀者位置：開頭即用衛福部柴犬貼文，台灣實驗獨立成節。

## post-polish

模式：standard／bounded，使用者授權直接改。掃描前後：

| 指標 | 修前 | 修後 |
|---|---|---|
| 長句 >60 字 | 3 句（本輪掃描結果，少於委派時說的約 5 句） | 0 |
| 但書密度 | 8/50（16%） | 7/50（14%） |
| 單段 ≥4 數字 | 1 段（Chapman：2019、41、2023、205） | 0（41、205 移出正文，留在連結裡的來源可查） |
| 姓名當主詞 | 掃描 1；人工數 9 處（Arunkumar、Harrison、Borkin 2016、Kong、Buljan、Chapman、黃惠萍、中村、Shibuya、Kim） | 全部移進括號連結；只留 Borkin 2013（系列有專篇導讀，讀者會再遇到這個名字） |
| 模板化轉折 | 0（ledger 0） | 0 |

人工處理：
- 但書堆疊：「這裡量的是自陳意圖，不是實際行為，但已經足以說明……」→「這裡量的是自陳意圖，還不是實際行為；即使如此，喜歡和照做已經分開了。」
- AI 腔：「這些結果沒有說資訊圖表沒用。它說的是：……」（否定再翻轉的骨架）→ 直接留結論句「讀者喜歡，不會自動變成讀者懂或讀者做。」
- 長句斷開：黃惠萍實驗開頭、口罩地圖、「兩個目標衝突時」三句。
- 保真：74.1%／55%、47.5%／46.9%、22,233、840、29、500 毫秒等數字未動；連結未動；英文版同步改寫（同樣把姓名移進括號、Chapman 段去數字、流感三組、柴犬 images、補 order 0 連結）。英文版共同作者「黃子芸」羅馬拼音無來源，保留原中文名不猜。

重跑：`pnpm check:references` 通過；`pnpm check:tw` 0／0；`register-scan.sh` 長句 0、數字密度 0、模板轉折 0。

## 冷讀

只讀正文（不看研究筆記），以一般讀者身分回答：

1. 這篇主張什麼？「資訊圖表有效」要先問量的是哪一種效果：被點開、被記住、被看懂、讓人照做各有不同量法；讀者喜歡不會自動變成懂或照做，所以做圖前先決定目標。——答得出，開頭兩個反差案例（柴犬讚數 vs 流感接種率）直接撐起主張。
2. 三個目標各怎麼驗收？點開：兩個縮圖輪流發看點擊，或給 5 人看 1 秒問會不會點；記住：看 10 秒、隔天請他寫下記得的內容；看懂：事先寫 3 題有標準答案的問題算答對率。（第四個「照做」：問下一步會做什麼。）——表格一欄就答得出。修稿前「三件事 vs 四種目標」會讓冷讀者疑惑，已修。
3. 讀完今晚能做什麼？替手上一張圖寫「這張圖要讓 ___ 在 ___ 的情況下 ___」，再找 3–5 個沒看過的人照表驗收。——可執行。
4. 看不懂或像中國用語的詞：
   - 「visual abstract」：有一句定義，OK。
   - 「SWAT 116」：讀者不知道 SWAT 是什麼，但上下文「臨床試驗招募上的研究」足以讀懂，不另解釋。
   - 「範圍回顧」：冷讀會卡，已改成「一篇範圍回顧盤點了健康資訊圖表的研究」。
   - 「自陳意圖」「辨識測驗」：可從上下文猜到，保留。
   - 中國用語：未發現（check:tw 0／0；人工看「互動」「受試者」「招募」皆台灣用法）。
