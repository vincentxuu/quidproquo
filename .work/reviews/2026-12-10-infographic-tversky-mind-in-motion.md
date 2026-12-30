# 審稿紀錄：2026-12-10-infographic-tversky-mind-in-motion

檔案：`src/content/posts/design/2026-12-10-infographic-tversky-mind-in-motion.md`／`-en.md`
查證紀錄：`.work/infographic-tversky-mind-in-motion/evidence.md`

## post-verify

二手材料導讀，沒有讀全書；逐句核對的是公開材料能證明的說法。全篇引書中原句都寫明轉引來源（Undark 或 Medium 書摘），沒有「書中第 N 章說」。

| # | 宣告 | 判定 | 依據 |
|---|---|---|---|
| 1 | 作者史丹佛榮譽教授、哥倫比亞師範學院教授、200 多篇論文 | 🟢 Confirmed | Basic Books 作者簡介（Evidence T6） |
| 2 | 《Mind in Motion》2019 年 5 月 Basic Books 出版，第一本給一般讀者的書 | 🟢 Confirmed | Undark 書訊（2019-06 書評寫新書）、Columbia 新聞稿；Kirkus 片段「first book for a general audience」（單一低風險來源） |
| 3 | 目前沒有中文版 | 🟢 Confirmed (single-source) | facet-books「無中譯（未找到）」；搜尋未見繁中／簡中版本 |
| 4 | 書中句 "Spatial thinking enables abstract thinking." | 🟢 Confirmed（轉引） | Undark 書評明引書中句 |
| 5 | Medium 書摘四句（not to scale / mix perspectives / depict as well as map / omit masses of information）與倫敦地鐵圖 1931、Harry Beck、電子電路圖靈感 | 🟢 Confirmed | 作者 Medium 摘文前 3 段（T1，本次讀到原文） |
| 6 | 九條認知定律，第 8、9 條中文意譯 | 🟢 Confirmed（兩份二手對上） | Tiago 書評列九條全文；Times Higher Education 書評列前四條一致（R2、R4） |
| 7 | "spraction"＝actions in space that create abstractions | 🟢 Confirmed (single-source) | Undark 書評明引書末句並加引號（R1） |
| 8 | WSJ 書評摘要「我們的大腦裝在身體裡…」 | 🟢 Confirmed（轉引） | Columbia 新聞稿明寫轉引 WSJ；正文寫明「轉引《華爾街日報》的書評」 |
| 9 | 手勢實驗（把手坐在屁股下、天生失明者比手畫腳）、時間語言、艾馬拉人、中國資料線性 | 🟡 二手轉述 | 全部出自 Undark 書評整理；正文以「Undark 整理」「Undark 提到」交代，未冒充讀過原書 |
| 10 | 「Lines are naturally produced and interpreted as paths connecting entities」「Lines connect, bars contain.」 | 🟢 Confirmed | Tversky 2011 全文（seg-D S31 筆記） |
| 11 | Heiser & Tversky 2006：箭頭→功能性描述較多 | 🟢 Confirmed | seg-D S32 全文筆記；實驗細節連 order 50 導讀，不重複 |
| 12 | Zacks & Tversky 1999：線被讀成趨勢、長條被讀成比較 | 🟢 Confirmed | seg-D／order 7 導讀（已讀原文） |
| 13 | 2026-01《Annual Review of Psychology》77 卷〈Space to Act, Think, and Create〉；摘要列的領域與「慢下來、AI 進場」 | 🟢 Confirmed（只讀摘要） | OpenAlex 摘要、CrossRef 卷期 2026-01-20；正文與參考資料都標「只讀到摘要」 |
| 14 | Heijstek 2011：47 位開發者、圖文無顯著差異、文字組分數較高 | 🟢 Confirmed | seg-D S33（博論第 6 章＋ESEM） |
| 15 | Subramonyam 2024：127 人、0.744 對 0.627、選擇題無差異 | 🟢 Confirmed | seg-D S35 全文 |
| 16 | Schmidt 2024：24 人、12.1 對 9.3、命題總數較少、較耗時 | 🟢 Confirmed | seg-D S36 全文；初稿寫了 d = 0.79 造成單段 4 個數字又未白話解釋，已刪數字 |
| 17 | Schreiber 2024：46 人、拆子流程傷跨流程任務 | 🟢 Confirmed | seg-D S37 全文 |
| 18 | 「框本身沒找到有無的理解實驗」、C4／Ilograph 是經驗規範 | 🟢 Confirmed | seg-D 衝突 #3、order 50 導讀引原文 |
| 19 | 「書評說她以九條展開全書」 | 🟢 Confirmed | Times Higher Education 前四條＋「proceeds by way of articulating her Nine Laws of Cognition」 |
| 20 | 「書的任務是把這套立場說給一般讀者聽」 | 🟢 Confirmed | Columbia 新聞稿寫給 lay reader；已把初稿「書裡沒有新實驗」改成這句，避免超出書評證據 |

修正：初稿「身體認知…沒進索引」加了「身體認知」中譯對照；初稿引用 2026 自述回顧時未標只讀摘要，已在正文與參考資料補「摘要」；初稿「書裡沒有新的受試者實驗」屬推測，改為書評支持的寫法。

範圍聲明：本次只檢查了文中已提出的 20 條宣告，未評估文章對書內容的覆蓋是否完整（本來就不以覆蓋全書為目標）。
下一步（未完成前不能 commit）：post-review、post-polish（都已在下方執行）。

## post-review

機械檢查：
- `pnpm check:references`：0 errors；本篇無新增警告。
- `pnpm check:tw`：0 blocking、0 warning。
- `pnpm check:no-emoji`：通過。
- `node scripts/check-process-leak.mjs`：中英兩篇 exit 0；無規劃用語、無固定標籤 H2、無查證流水帳。
- `node scripts/check-series-order.mjs`：order 53 寫入，無阻擋問題；`node scripts/check-lang-parity.mjs` 本篇無異常。
- `pnpm check:post-quality`：本篇只有 tag 對應提示（reading-guide 為書籍導讀必要 tag；visualization 為既有 tag，內文談視覺化與圖解）。
- register-scan：長句 6 句（約 6%）、但書 19%、引述 1、數字密度 0 段超標、研究者姓名主詞 0、模板化轉折 0、一般英文術語 0。第 6 項「怎麼做段落數 0」為掃描器關鍵字限制，人工核對「今晚就能做的事」四步都有具體動作。
- 沒有加 `diagram`：文章是觀念導讀，核心是一張四列形狀語意表＋四步檢查流程；表格式排版已比方框箭頭圖清楚，故未另畫 SVG。

frontmatter 與結構：
- category design、type deep-dive、lang zh-TW／en、series 名稱與 order 53、日期 2026-12-10、tags 含 `reading-guide`，皆符合規劃。
- 中英互連 `> :globe:` 連結到正確路徑，en 版不帶 `/en/`。
- 正文順序照 book-guide-contract：開頭三段交代書與二手材料範圍、核心主張（作者公開摘文＋書評轉引）、論點與例子（手勢／地圖／時間）、書與論文對照、書評批評、後來研究、系列問題、今天值不值得讀、今晚動作。
- tldr 資訊型、兩句、無自指／否定式對比／意義抬高；description 講內容不是評價。
- tags 查過 design 既有用法（infographic、reading-guide、book、cognition、design、visualization），無新造 tag。
- inline 連結：作者、書評、論文、2024 研究第一次出現都有連結；書中引句都標轉引；站內連到已上線的 order 50、52、7，沒有連同批其他書。
- 對象覆蓋：書、作者、核心主張、主要例子、書評正反兩面都有寫，沒有只寫「別人怎麼評這本書」。
- 文體一致性：全部是導讀與論點整理，沒有整節查證流水帳；篇幅佔比最高的三節是論點、框線箭頭語意、2024 研究，符合標題承諾。
- 台灣讀者位置：前三段直接給意圖（做圖的人怎麼檢查概念圖），全文用台灣用語；沒有硬塞台灣案例。
- 規劃用語、order 數字、「主題篇／導讀篇」等內部標籤均未進入正文與 metadata。

修正：初稿開頭第二段一次塞太多來源名稱，拆成「作者材料／其他來源」兩組句子；初稿「書裡沒有新的受試者實驗」改為書評支持的說法；初稿 Schmidt 研究的 d = 0.79 拿掉，避免數字堆疊與未解釋統計詞。

## post-polish

掃描：
- 改稿前 register-scan 長句 17 句、數字密度 1 段超標；改稿後長句 6 句、數字密度 0 段超標。
- `scan-ledger.sh`：模板化轉折、台灣中文高風險用詞、標題壓縮分類語氣皆 0 命中。
- 但書密度 19%（綠），引述區塊 1 個。

逐項處理：
- 長句：把開頭方法段、九條定律、時間語言、視覺化反思、期刊論文分工、LAN 反例、Heijstek 段落拆成短句；保留資訊量，沒有刪內容。
- 數字：Schmidt 段拿掉 d 值與樣本外的統計細節，正文每段不再有 4 個以上數字。
- 模板化轉折：沒有「不是 A 而是 B」「可以 A 但不能 B」連發；「不是空照圖」是受訪書評說法本身。
- 一般英文術語：學術名詞只在需要回查處保留（embodied cognition、enactivism、extended mind、spraction、mental spatial framework／modelling），並給中文語境；沒有堆英文摘要。
- 語氣回讀：開頭與結論直接對讀者說話；章節標題都是內容句（「她說：把思想放進空間…」「今晚就能做的事…」），不是「限制」「台灣回扣」這類固定標籤。
- 英文版同步拆句、刪 d 值、改「no new experiments」一句，專有名詞與數字與中文版一致。
- 保護片段（引文、書名、年份、數字、連結、立場強度）改稿前後核對未變。

## 冷讀

由本 subagent 先做自我冷讀：只看渲染後的正文（不看研究筆記、規劃表與審稿紀錄），回答 four 題。

1. **這篇講的論點是什麼？** 是 Barbara Tversky 2019 年《Mind in Motion》的核心主張：空間思考是抽象思考的地基，手勢、地圖、草圖與圖解都是把思考放進空間；所以概念圖裡的框被讀成容器或同一組、線被讀成連接或路徑、箭頭被讀成有方向關係，位置遠近也在傳意思。文中也交代這本書沒有中文版、作者是誰、何時出版。
2. **作者怎麼說，和後來的書評與研究差在哪？** Tversky 從她的研究與九條認知定律出發，主張空間思考是全部思考的基礎。書評（Undark、Tiago）認為這本書把很多現象收進一個框架，但術語多、重複、九條定律還不是學界共識；後來的研究只支持比較窄的一層：箭頭、線與長條有實驗，2024 年概念圖研究則顯示好處要看任務（解釋品質、局部或跨流程問題）。
3. **讀完我能做什麼？** 拿到一張四列檢查表（框、線、箭頭、位置讀到什麼、要檢查什麼），以及今晚就能做的四步：在每個形狀旁寫下讀者會讀到什麼，對照本意做最小修正，再找一個人只看圖問他意思。
4. **哪些詞或句子看不懂？哪些像中國用語或翻譯腔？** 詞都看得懂；「spraction」與九條定律有解釋含意；「地圖是意義的地圖，不是空照圖」是白話。沒有規劃用語。疑似卡點：第九條「我們組織世界的方式，跟組織腦中事物的方式一樣」稍抽象，但前後文有地圖與概念圖例子；已確認讀者能從上下文抓到大意。

獨立冷讀由主 session 另以 Codex 補做（本 subagent 不派子 agent，沒有代替它宣稱通過）。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/tversky-mind-in-motion.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。把「後來的研究」改為「其他研究（有些早於本書出版）」，統一口徑為「所有抽象思考的基礎」，處理「作者這邊有」「第三欄是作者脈絡」等筆記式說法。中英同步修改後已重跑本篇檢查。
