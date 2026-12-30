# 審稿紀錄：裝飾不是原罪（order 59）

檔案：`src/content/posts/design/2026-12-10-infographic-icons-pictographs.md`（＋ `-en.md`）；例圖 `public/images/posts/2026-12-10-infographic-icons-pictographs/*.svg`（6 張，中英各 3，虛構資料）。
查證全文紀錄：`.work/infographic-icons-pictographs/evidence.md`。三關問題已直接改進中英兩檔。

## post-verify

來源：Skau 2015、Haroz 2015、Bateman 2010、Few 2011、Syeda 2023 皆下載 PDF 以 pdftotext 讀全文；Isotype 維基與 Tufte 書頁以 Groundlane web_fetch 讀。Groundlane 對 PDF 回原始位元組／OUTPUT_LIMIT，降級為 curl（記於 evidence.md）。

🔵 Misframed（已修）
1. 研究筆記寫 Skau「圓頂讓讀值變差」。原文分兩種題目：讀單值時只有面積平方放大顯著較差；比較兩根時除往零線下延伸外全部顯著較差。→ 正文分開寫兩種題目，並補「往零線下延伸的段落要不同顏色」的條件、加寬帽子單值 OK 比較較差。
2. 初稿寫 Haroz 背景圖「跟資料無關」，原文是「same category as the data but irrelevant to the dataset」。→ 改成「同一類主題、只是不表示數值」，並據此把判準二寫成「主題相關不夠，要結論相關」。初稿自加的「寵物資料配寵物圖」例子刪除（原文未明示）。
3. 初稿「記好幾張圖時圖示較準」→ 原文為 1-back，同時記兩張 → 改「兩張圖」。
4. 初稿寫 Holmes 鑽石圖時暗示它在實驗刺激裡 → 改為 Tufte 1990 年批評的例子（經 Few 轉引），與實驗用圖分開。
5. 初稿「讀者要讀精確數值時連相關插畫也拿掉」無直接實驗 → 改寫成作者主張（「我會」），理由寫出：Bateman 請讀者口頭描述、未要求精確數字、無時間限制（原文 "examine for as long as they needed"）。
6. 初稿「一鍵就能做到」超出原文 → 改「一般工具就做得出來」（"can be created using standard tools"）。
7. 證據表原引 Burns 2021，本輪未重讀全文 → 移除，不列參考資料。

🟢 Confirmed：Skau 約 100 人、6 種變形、三根長條、作者建議兩條、頂端水平線解釋；Haroz 45% 誤差、速度較慢、軸標籤圖示較差、疊放只在小數量有效、1-back 圖示較準、縮圖最先被點開、任務短而抽象；Bateman 20 人、Holmes 書中圖、灰階素圖、四題、結果與作者保留句、Tufte p.59 轉引；Few 定義引文、素圖批評、插畫支持訊息；Syeda 四次重做（Zoom 同步 2、4 貼近原結果；Google Forms 的 Study 1 長期回憶不顯著；Study 3 主題描述素圖較好）；Isotype 1925 維也納與第一條規則。外部連結 7 條：6 條 curl 200，Tufte 書頁 curl 403、web_fetch 200。

## post-review

- 機械檢查：check:references 本篇無錯（全站 ERROR 屬同批他篇 -en 未寫完）；check:tw 0；check:no-emoji 過；check-process-leak 過；check-post-quality 警告 tag `user-research` 與內文不符 → 移除，tags 為 visualization、infographic、design。
- frontmatter：type guide、series「資訊圖表設計」／「Infographic Design」order 59、中英互連、lang 正確、無 /en/ 前綴。tldr 直接給三個結論＋兩題判準，無自指、無否定式對比。
- 範圍卡逐項：Tufte→Bateman→Syeda 重做（✓，Bateman 只寫結論、細節導向〈「研究顯示」能信幾分〉）；Skau 動到編碼（✓）；Haroz 資料單位 vs 裝飾（✓）；兩題判準（✓ 獨立一節＋表）；例子素長條／插畫旁置／圓頂長條（✓ 三張 SVG＋對照表）；自我檢查四個裝飾（✓ 附折疊答案）；不講主視覺與隱喻（✓ 只寫「系列另有一篇專談」，同批不放連結）；前置 1、15 皆連結。
- 同批篇目（Bateman 論文導讀 60、圖示辨識 62、插畫與主視覺 64、Isotype 61）皆未放連結、未寫成已發佈。
- 正文無規劃用語（order、範圍卡）。統計詞「不顯著」第一次出現附白話。
- 圖：三張 SVG 以 qlmanage 轉 PNG 目視；修正插畫與 x 軸重疊（調間距）、英文版 `R&D` XML 跳脫錯誤；xmllint 六張皆通過。

## post-polish

- register-scan（zh）：初稿長句 12 句、模板化「不是…而是」2 處 → 拆 Few 批評、Skau 變形清單、Haroz 版本清單、Isotype 段；兩處「不是…而是」改寫。複掃長句約 9 句（總句數約 170，< 10%）、但書段落 7%、引述區塊 1（Tufte 原話，措辭本身是爭議點，保留）、單段 4 數字 0、姓名當主詞 0、模板化 0、英文術語 0。
- writing-phrase-ledger：0 命中。
- en 版 register-scan 以字元計長句，不適用；人工讀過句長。
- 保真回讀：改寫後的條件（比較兩根 vs 讀單值、同主題背景、口頭描述無時限）與原文一致。

## 冷讀

只讀正文通讀中文版：
- 前三段能回答「為何點進來、讀完能做什麼」：有（兩題判準在第三段）。
- 「第二題門檻再拉高」一段讀者會問「根據是什麼」→ 改寫為作者主張並寫出理由。
- 「例如寵物資料配寵物圖」讀起來像原文細節 → 刪。
- 例子段「12 是 5 的幾倍」與第 5 步「最大那根是最小那根的幾倍」呼應，可照做。
- 自我檢查四題都能只用正文兩題判準作答。
- 英文版同步上述修改。
- 未另做外部 agent 冷讀（本次任務要求不派子 agent）。

## Codex 獨立冷讀（2026-12-12）

冷讀者：Codex 扮演沒有設計背景的台灣工程師，只讀中文正文。逐點處理（中英版同步）：

1. 卡住「圖形面積隨數值平方放大」：兩倍是變兩倍還是四倍大？→ 改。寫成「長條同時變高變寬（數值變兩倍，面積變四倍）」；Skau 的 quadratic 條件依定義如此（evidence 第 20 行）。
2. 卡住「不顯著（差距小到可能只是巧合）」分不出是真的差很少還是看不出差 → 改。原註解不精確；改成「這次實驗看不出兩組有差別，不代表確定沒差」，與 Syeda Study 1 原句 "no significant differences" 相符。
3. 卡住「不會讓讀者讀錯」與後文「實驗沒要求讀出精確數字」：讀錯指什麼？→ 改。結論句改成「讀者描述主題、數值和趨勢一樣準，只是實驗沒有要求讀出精確數字」，對應 Bateman 的 subject／categories／trend 無差（evidence 第 37 行）。
4. 卡住影印紙例子：一疊紙怎麼幫我理解「兩倍多」？→ 改。冷讀者抓到真的不一致：依本文自己的判準（要「結論相關」），那疊紙只講到「用很多」那一半。例子改成第一題過、第二題誠實寫「只幫忙講了一半，倍數還是靠長條和標題」，比較表那格改「標題講倍數，插畫強調用量大」。沒有加「把紙放在業務旁就能講倍數」這類未經實驗的建議；插圖 SVG 未動。
5. 「數量很小」翻譯腔 → 改「數量只有幾個」。
6. 「圖示跟資料脫鉤」像簡報術語 → 改「圖示不表示任何數值時，會分心」。
7. 「插畫旁置」像圖稿標籤 → 全文（小標、圖片替代文字、比較表、description）改「插畫放旁邊」；en 版原本就是 Illustration beside，未改。
8. 「文章主視覺……系列另有一篇專談，這裡只處理圖表本身」像交代系列分工 → 改。整句刪除（該篇不在 written-posts.txt，不加連結）。
9. 會跳過「Tufte 反對的是什麼」→ 不改。這節界定 Tufte 原話反對的是「扭曲代表數值的筆墨」，是後面兩題判準第一題的來源；只有兩段，且冷讀者跳讀後仍能用兩題判準。
