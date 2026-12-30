# 審稿紀錄：2026-12-10-infographic-rosling-factfulness（zh＋en）

範圍卡：Order 86（聚焦問題「同一份資料寫成『世界變好』，靠的是哪幾個指標？」）。查證細節見 `.work/infographic-rosling-factfulness/evidence.md`。二手材料導讀：沒有讀全書，開頭第二段明列材料來源，未寫「書中第 N 章說」或未經公開來源引用的書中原句。

## post-verify

逐條對 Gapminder 書頁、Detailed Notes（2018-10-04 v3）、Mistakes found 勘誤頁、Gapminder Misconception Study 2017、TIME Gates 訪談、Goerwitz 2019、Berggren 2018、Cardini 2022、UN WPP 2024 新聞稿。修正與判定：
- 初稿寫「2018 年 4 月出版」與「2017 年 2 月寫下引語」造成開頭數字密度過高；改為「2018 年春天」「2017 年」，時間與出處仍一致（Gapminder book page 註 Hans February 2017；TIME April 2018 書已出）。✓
- 初稿把 Gates 評語寫成「讀過最重要、最有教育意義的書」；TIME 原文是 “one of the most important books I've ever read” 與 “one of the most educational books I've ever read”，已補「之一」。✓
- 初稿寫難民數「達到二戰後新高」；Berggren 原文是「according to the UN, the number of refugees is higher than ever before」，改成「聯合國說比以往都多的難民人數」。✓
- 初稿寫「2022 年之後網路書單幾乎都會看到它」；無來源，刪除，改成「在台灣也以《真確》的名字流通，譯本由先覺出版」（博客來書目）。✓
- Cardini 段落初稿把黑犀牛「1990 年代初兩千多頭」與 1970 年代、兩百年前並列，數字密度過高；刪去 1990 年代數字與兩百年前，保留 current ~5,000／1970s ~65,000／更早数十萬（Cardini PDF 都有）。✓
- UN WPP 2024 初稿寫「比十年前少約七億人」；數字密度高且非核心，刪除，保留「2080 年代中期約 103 億、本世紀末略低於峰值、九國未來三十年翻倍」（新聞稿原文 mid-2080s 10.3B、9 countries doubling 2024–2054）。✓
- 核對十個本能中文譯名依博客來書目目錄（二分化、負面型、直線型、恐懼型、失真型、概括型、宿命型、單一觀點、怪罪型、急迫型）；Detailed Notes p13「our hypothesis」與正文引述相符。✓
- 確認 Gapminder errata 的 p.40 修正、p.37 $64→$32、民主圖換成奧運隊伍數圖皆在 Mistakes found 頁原文；正文照原文寫，感謝 Berggren 那句也保留。✓
- 確認書頁「This book is my last battle…」引語為官方書頁版本；正文用節錄（第一句＋末兩句，中間以省略號標記），中英同步。✓
- 確認 2017 調查數字（14 國、約 12,000 人、12 題平均 2.2、亂猜 4、10% 高於隨機、氣候題排除）皆見 Gapminder study 頁與 Detailed Notes。✓
範圍聲明：本次檢查正文提出的約 40 條事實與歸因宣告；未評估章節細節覆蓋（二手材料導讀本來就不重述章節）。下一步（未完成前不能 commit）：post-review、post-polish。

## post-review

- 機械檢查：`pnpm check:references` 全站 0 error（唯一 1 error 為並行第九批 ware-information-visualization 站內連結，非本篇）；本篇無 error/warn。`pnpm check:tw` 0 blocking / 0 review。`pnpm check:no-emoji` 通過。`check-process-leak` 兩檔 exit 0。`node scripts/check-post-quality.mjs` 只有 visualization／reading-guide／statistics 三個 tag 對應詞 WARN（同系列既有慣例，非阻擋）。`pnpm check:links` 本篇 14 個外部連結 0 broken，1 個 books.com.tw 403 需人工確認（正常書店擋機器人）。
- 手動檢查：`check:post-quality` 無自指 tldr、無否定式對比；`tldr` 已壓成 2 句，第一句即結論；description 不重複 tldr。
- 結構對照 book-guide-contract：開頭三段內交代書、作者、時間、未讀全書與使用材料（第 2 段），及讀者收穫（第 3 段）✓；1a 作者主張（Gapminder 頁與 Hans 引語）✓；2 論點本身（13 題、十本能、四級收入表）✓；3 寫法與圖表選擇（故事、軸向反轉、存活率、註記與勘誤透明度）✓；4 後來批評（Berggren、Cardini、UN 2024、作者回應）✓；5 為何紅／值不值得讀（Gates、讀法、三方對照）✓；6 系列問題（形式之前還有選指標，連 rosling-bubbles、data-feminism、our-world-in-data、click-remember-understand）✓；7 判斷方法（五問）＋今晚動作（改一張圖的基線與尺度）✓。
- 規劃用語／固定標籤：無 order N、範圍卡、弧線、L1、台灣回扣等字樣；H2 皆內容型，無「限制」「台灣回扣」等固定標籤。references 僅連 written-posts.txt 已收錄篇目；同批並行篇（minto 等）未連結。
- 文章連結：zh 全內連 `/posts/design/<slug>`，en 全內連 `-en`；均為已存在檔（rosling-bubbles、data-feminism、our-world-in-data、click-remember-understand 的 zh/en 檢查存在）。
- 統計詞：未用效果量、信賴區間、p 值；「平均 2.2 題」有白話對照（亂猜期望值四題），不需再補術語。
- 文體一致性：導讀＝對象描述＋論點＋批評＋讀法；論點與批評約各半，查證過程沒有進正文；參考資料 9 條主要來源，覆蓋書頁、註記、勘誤、調查、訪談、三份評論、UN、中文書目。

## post-polish

- 初稿 register-scan：長句 8 句（>15%）、引述區塊 6 行、數字密度 6 段 ≥4 個數字、模板化轉折 5 處。已改：
  - 長句逐句拆開（尤其材料清單、十題答案、批評段、系列段、五問清單），最終長句 3 句（落後門檻）；保留引號中的英文原句與長連結。
  - 三處 blockquote 減為：Hans 引語改單行 blockquote、Berggren 引語改行內轉述、軸向引語保留 blockquote，共 3 行（≤3 綠）。
  - 刪減段內數字：開頭不放十四國／12,000（移到第二節），Cardini 段拆三段並刪重複基線年份，UN 段刪七億，Q3 刪 1800 年，今晚動作刪欄位編號與年份；最終 ≥4 數字段落 0 段。
  - 模板化轉折（不是…而是、不只是…而是）全數改寫，最終 0 處。
  - 修正簡體誤字「看见」→「看見」、句中衍字「惡意」→刪除。
- 但書密度 3/46 段（6%），綠。研究者姓名未當段落主詞（0），綠。一般英文術語密度 0，綠（保留品牌名、IPCC、IUCN、CC、PPPs 等必要名詞，首次出現多有中文說明或名稱本身即專名）。
- 人工回讀四問：開頭不再像查證備忘；建議段與結論回到直接對讀者說話；H2 單獨讀像文章小節而非研究分類標籤；「四個等級」「十個本能」「五個提問」皆先給對象再給名詞。
- 中英同步：數字、引語、段落功能與連結一一對應；英文版保留 natural English（非逐句直譯），長句與段落排版依英文節奏整理。

## 冷讀

這批規定不派子 agent；冷讀先由本篇作者自己做（只讀渲染後中文正文，不帶研究筆記與規劃表），2026-12-19。獨立冷讀由主 session 另以 Codex 補做。

1. 這篇講的論點是什麼：答得出（2018 年 Rosling 父子與媳婦合寫的《Factfulness》；2017 年 14 國調查平均答對 2.2 題；作者認為過度戲劇化的直覺讓人把世界看成越來越糟；十個本能；四級收入取代已開發／開發中國家；用小學畢業率、疫苗、壽命、赤貧等正向指標說世界變好）。
2. 作者怎麼說、批評差在哪：答得出（作者說十個本能是假設、書有註記與勘誤、也承認其他危機；Berggren 批沒畫上升趨勢與人口家庭計畫；Cardini 批人類中心主義與基線；UN 2024 人口預測修正；作者認錯並改圖但替對數軸辯護）。
3. 讀完能做什麼、對系列問題多說什麼：答得出（五個提問＋今晚改一張圖的基線與尺度；系列前面在問形式與理解，這篇多說一層「形式之前的指標選擇」）。冷讀時發現原本開頭只放「Gapminder」出處而未明說書名與作者兩位合著者，已在第 1、2 段補；原本「惡意」是錯字已刪。
4. 看不懂的詞或句子、像中國用語或翻譯腔：自查列出並修正：「失真型本能」在括號加英文 size、「可能性主義者」加 possibilist、「十個本能」各附英文名；「關注」「格局」等未出現；「一線」未用；「一個有趣的遠足」改為直接引用英文 a fun romp；「數千萬」等量詞依台灣習慣。長句已拆，blockquote 中譯保留引號；未發現規劃用語。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/rosling-factfulness.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。移除正文殘留的「〔table：五問〕」標記；冷讀指出的指標與基線敘述與原文一致。中英同步修改後已重跑本篇檢查。
