# 查證紀錄：infographic-public-symbols（2026-12-12）

文章：src/content/posts/design/2026-12-10-infographic-public-symbols.md、-en.md
原始檔快照（session 暫存，未進 repo）：/private/tmp/claude-501/s/118061649498/scratchpad/ps/dl/

## 工具使用與降級

| 來源 | 工具 | 結果 |
|---|---|---|
| Bakker 2021 PDF | Groundlane document_parse → OUTPUT_LIMIT；Groundlane web_fetch → 只拿到 PDF 原始位元；curl → 403 | jina read_url 全文 ✅（toolDegradation：Groundlane → jina） |
| 太田 2004、黒田 2020、Collins 1982、Lund 2003、中村 2007、及川・片田 2010、工藤 2022、METI 2018 簡報、TDRI 教學個案、BSMI 函、TDRI 函 | curl 下載＋pdftotext | 全文 ✅ |
| AIGA Symbol Signs、SZ 2022、TDRI 案例頁、TDRI CNS16282 頁、CNA 2023-12-11、日本財團圖書館 2000 報告 | Groundlane web_fetch | ✅ |
| 政府広報 Highlighting Japan 2017-08 | Groundlane web_fetch 403 → Exa web_fetch_exa ✅ |
| 侯東旭 2009（台中高鐵） | Groundlane 逾時 → Exa：只有摘要 | 未用於正文 |
| 工藤 2022 DOI | Groundlane 403、jina 403 → curl 跟 handle 到大阪大學 OUKA PDF ✅ |
| NHK 文研 2017（すぐにげて） | Groundlane 空內容 | 正文不用；範圍卡寫「NHK 防災畫面」，實際可用的實驗是中村等 2007（作者含日本電視台人員，不是 NHK），正文照實寫成「緊急地震速報畫面實驗」 |
| CNS 9328 | Groundlane web_search 502 | 正文只寫「TDRI 說明頁：基本安全類涉及 CNS 9328 色彩規範」 |

## 逐條事實（正文用到的）

### Bakker 2021（Visible Language 55(2)）
- 24 套系統（1963–1974）、52 個 DOT 指涉對象；資料來自 DOT Symbol Signs 報告（AIGA 評估 28 套系統、約 600 個圖）。
- 主導圖像內容：鐵路 40%、航空 35%、活動 23%、觀光 2%；交通機構合計 75%。
- 單一機構：UIC 38%、1964 東京奧運 19%、IATA 12%、ATA 12%；四者合計 81%，都在 1963–1966。
- 結論原句：「Events contributed only 23% of the image contents, the majority of which came from the 1964 Tokyo Olympics.」「known designers and the international events … played a minor role in introducing image contents」「more in the area of systemizing known image contents and improving their visual perception and aesthetics」。
- NS 與 Schiphol 2017 版：83%、90% 指涉對象的圖像內容在 1963–74 已出現。
- 限制：只看行人導向 pictogram，不含交通標誌；分類法對大套系統不好用（作者自述）。
- 奧運圖多半在活動後丟棄（原文：「typically disposed of after these events were finished」）。

### 黒田 2020（日本規格協會，情報の科学と技術 70(1)）
- 承認 1949 聯合國國際交通標識提案、UIC、IATA、ICAO 早於東京；主張「図記号のデザインをわかりやすいものに統一し，標準化するという動きは，1964年東京オリンピックが世界初の試みであった」。
- 勝見勝帶領；設計師簽字放棄著作權；施設シンボル 35 種。
- 1999 運輸省委員會 → 2001-03 策定 125 種標準案内用図記号 → 2002-03 JIS Z8210 制定；當時 ISO 7001 只有 57 種。
- 2017 改正試驗：JIS 與 ISO 有同定義、JIS 採日本設計者 90 種，分 3 系統；日本每系統 1,000 人（3,000 回答），海外 6 國（中國、台灣、韓國、美國、新加坡、英國）每系統每國 180 人（3,240 回答）。比較試驗＝選哪個比較好懂；另做縮小後的視認性試驗。改成 ISO 的只有 5 種（救護所、乳幼児用設備、駐車場、乗り継ぎ、手荷物受取所）。溫泉：海外 7 成選 ISO、3 成選 JIS，韓國例外；最後兩版並存，由設置者選。
- 2019-02 加和式／洋式／溫水洗淨便座：日本 310 人＋海外 5 國 330 人做理解度與視認性試驗。

### 經濟產業省國際標準課簡報（2018-01，東京都多言語協議會資料 3-1）
- 2017-07-20 JIS 改正公示；變更 7 種（5 種改 ISO、溫泉選擇制、i 案內定義改）；新增 15 種＋ヘルプマーク；舊 JIS 圖移行期 2017-07-20～2019-07-19。
- 與黒田「5 種改 ISO」一致；「7 種」包含溫泉與 i。

### 政府広報 Highlighting Japan 2017-08
- 「1987年には、…太田幸夫氏らによる非常口サインが国際規格（ISO）に採用された」→ 官方文宣把非常口歸給太田。正文用來對照太田自己的紀錄。

### 太田等 2004（多摩美術大學共同研究報告）
- 1979 日本消防設備安全中心主辦全國徵選，第 1 名小松谷敏文；3,300 餘件，以「瞬間照明下の認知テストや煙の中での視認効果など、５種類の科学的評価実験」選出一件。
- 1980-03～04 太田幸夫、鎌田經世、坂野長美做 58 種變體重新設計；1980-06 向 ISO 提出。
- 當時 ISO 已收斂到蘇聯案（ISO/TC21 N25 DP6309 Safety Sign No.4 Emergency Exit）；蘇聯批評日本案下方沒封閉、沒門、腳的陰影複雜。
- 日本做比較實驗：一般照明下視認性約好 2 成、煙中約好 1 成（原文只寫「との報告を得ている」，沒有樣本數與方法）。
- 1982-03 挪威會議多數支持日本案（英法提部分修正）；蘇聯撤案；日經 1985-01-08 報導內定為國際標準。
- 作者自述：兩案「ほとんど同じであった」，日蘇未曾協調。
- 來源性質：當事設計者自述，正文標明。

### Collins 1982（NBS Building Science Series 141）
- 2.4：AIGA「Five members of the AIGA rated each of the proposed symbols on a five point rating scale」；34 個（1974）＋16 個（1979）。
- 2.4 結尾：「each study stops short of evaluating the meaningfulness for the intended audience」，但 Franklin Research Institute 有評估部分 AIGA 符號（3.4）。
- 2.5：「in no case were these designs assessed for their specific effectiveness with the potential user group」。
- 2.5：Collins & Pierman 1979 測的是「a set of fire safety symbols proposed for international standardization」，部分「less than 25 percent of the subjects responding correctly」；「no exit」「a large number interpreted the symbol to mean "this way to safety"」。→ 這是 ISO 提案的火災安全符號，不是 DOT 符號。範圍卡把兩件事併成「美國運輸部符號未經使用者測試（「禁止出口」被讀成「往這裡逃」）」，正文拆開寫。
- 3.4：Franklin Research Institute 事後測 34 個 DOT 符號（Freedman 等 1976–78）：紙筆、配對、博物館「walking rally」；提出 ≤60% 不可接受、>85% 可接受、60–85% 要改。
- 3.4：Caron 等 1980：餐廳刀叉符號「does not communicate well, even using recognition measures」。（正文未用）

### AIGA Symbol Signs 頁
- AIGA 與 DOT 合作；盤點全球既有系統（含奧運）；五位設計師委員會（Geismar、Chwast、de Harak、Lees、Vignelli）評估後由 Roger Cook、Don Shanosky 繪製；1974 年 34 個、1979 年加 16 個，共 50 個，免版權。

### SZ 2022（Wagner）
- Aicher 延續勝見勝 1964 東京的運動圖；與 Isotype 的關聯；當年被罵「Minimalschrift für Analphabeten des hektischen Zeitalters」。
- 圖說「Wegweiser zum Notausgang: Auch solche Kennzeichnungen lassen sich auf Otl Aicher zurückführen.」→ 把逃生標誌歸給 Aicher，與太田 2004 的紀錄不合；正文當「傳說怎麼長出來」的例子。

### Lund 2003（Typography Papers 5）
- RRL Christie & Rutley 1961：RAF 志願者，Benson 機場，6,336 筆讀距。平均讀距 Kindersley 襯線大寫 247 ft、Kinneir 小寫 240 ft、Johnston 無襯線大寫 239 ft、Kinneir 小字版 212 ft。
- Christie & Rutley 說差約 3% 統計上顯著，但結論「none of the three scripts tested has any appreciable advantage over the others with regard to legibility」。
- Lund：Kindersley 大寫字高至少比 Kinneir x-height 大 25%，比較條件（等面積）不現實。
- 委員會本來就沒打算放棄 Kinneir 方案。
- 後續 Worboys 委員會：13 名乘客，Kindersley 標誌讀距多 3.4%、不顯著；偏好排序 Kindersley 兩塊排 7、11（共 13），Kinneir 與 RRL 的小寫版排前面。
- 研究筆記 facet-world-west 把兩次實驗混在一起（寫成「RRL 實驗 13 名乘客 3.4% 不顯著」當成主實驗），正文分開寫。

### 日本財團圖書館：案内用図記号の統一化…調査報告書（2000）
- 標準圖記號原案做理解度與視認性調查：郵寄與網路問卷；(1) 準用 ISO 9186-2000 的開放作答；(2) 準用 JIS S 0102-2000 的四選一；(3) 8mm 方塊的視認性評分。
- 目的寫明：「理解度調査の適合基準に達しないものについては、補正または普及するための目安として考える」。

### 及川・片田 2010（土木計画学研究・論文集 27）
- 群馬大學工學部 1–3 年級 115 票（2008-12-22、2009-01-09）。
- 去掉顏色、外框與文字後的津波避難路線圖：開放作答正答 1.0%，四選一 33.9%，59.8% 讀成「不要往右逃」（相反）。
- JIS Z8210 的「広域避難場所」：開放作答正答 0.0%，74.8% 寫成「注意洞或人孔」。
- 作者自述：大學生樣本，數字不代表一般居民。

### 工藤 2022（デザイン理論 79，2021-09-12 大會研討）
- 2017 改訂 JIS 理解度調查也找了障礙者：121 人中只有 20 人答完全部題目，結果列為參考、不併入一般資料。

### 中村等 2007（災害情報 5）
- 映像視聽實驗：東洋大學 272＋日本大學 75＝347 名學生，8 種緊急地震速報畫面。
- 「最好」單選：同心圓地圖（映像 5）24.2% 最高；ピクトグラム版約 15%。
- 看完會怎麼做：「躲到桌下」ピクトグラム版 74.1%、同心圓地圖 55.0%。
- 屬自陳行為意圖，不是實際行為。作者含日本電視台人員；不是 NHK 的研究。

### 台灣
- TDRI 案例頁（2025-12-12）：四機關（內政部、衛福部、交通部、環保署）；參考 ISO 與 JIS；顧問赤瀬達三與 Eco-Mo；245 名不同樣態使用者做理解度與視認性測試；9 大類 301 個開源圖標；截至 2025-05-23 下載逾 2,000 筆。
- CNA 訊息平台 2023-12-11（TDRI 稿）：245 名含各年齡層、性別、身障與外國人；參考 ISO、JIS 驗證方法；「台灣過去沒有發佈任何標準」是赤瀬顧問的說法（正文未用此句）。
- TDRI CNS16282 頁：2024-01 申請；2026-03 制定公布；八大類 253 個；CC BY 4.0；不適用鐵路、河川、海運、空中交通號誌與道路標誌標線號誌；基本安全類涉及 CNS 9328 色彩規範；資源回收、宗教、交通道路設施圖標不進國家標準。
- 經濟部標準檢驗局函（115-04-01，經標標準字第11520005030號）：轉知經濟部 115-03-17 經授標字第11553000350號公告制定 CNS 16282。
- TDRI 函（115-03-31，台設字第1151000917號）：115-03-17 制定發布；2 年審查。
- TDRI 教學個案 PDF（案例頁連結）：KPI 表「理解度：測試驗證」，只寫「245 人測試驗證」，沒有數字。
- 結論：TDRI 案例頁、新聞稿、CNS16282 頁、教學個案都沒有公開理解度數字或門檻。已試：以上四份＋Groundlane web_search「公共圖標 245名 理解度 視認性 測試 結果 正確率」。CNS 16282 全文在 CNS 網路服務系統，需帳號／付費下載，未讀；正文寫「公開說明裡沒有數字」，不宣稱標準全文沒有。
- 研究筆記 facet-taiwan 寫「推動納入 CNS」，已過時（2026-03 已公布），正文用新狀態。

## 範圍卡對照

- 「NHK 防災畫面（最受喜愛≠最能讓人行動）」→ 實驗不是 NHK 的，改寫為緊急地震速報畫面實驗（見上）。
- 「美國運輸部符號未經使用者測試（「禁止出口」被讀成「往這裡逃」）」→ 拆成兩件：DOT 選圖時靠設計師評分、事後才由 Franklin 研究所測；「禁止出口」是 ISO 火災安全符號提案的測試結果。
- 「非常口…與蘇聯案比較」→ 照太田 2004；ISO 採用年 1987 取自日本政府広報。
- 2020 東京奧運動態 pictogram：範圍卡「不講」，正文不提。

## 補記（成稿後查證）

- 日本政府 Highlighting Japan 2017/08 日文版（Exa web_fetch_exa 重抓，Groundlane 對該站 403）：「その起源は諸説あるが、今日のように世界的に利用拡大が進むきっかけとなったのは1964年の東京オリンピックだったと言われている」「1987年には…太田幸夫氏らによる非常口サインが国際規格（ISO）に採用」；JIS 2017 改正 7 個變更、5 個切換 ISO、溫泉為選擇制。正文開頭改成「雖然加了一句起源眾說紛紜，也說普及的契機是東京奧運」。
- 工藤：OUKA 版權頁「デザイン理論 2022, 79, p.82」，內文標「大会シンポジウム 2021年9月12日」→ 正文寫 2021 研討會、參考資料寫 2022 刊出，兩者一致。
- Collins 1982：AIGA 符號來自「24 sources」；Bakker 寫 28 套 → 正文刪掉套數，只寫「收集了既有系統的圖」。
