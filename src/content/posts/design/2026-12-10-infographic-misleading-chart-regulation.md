---
title: "誰在管誤導圖表：年報、廣告裁罰與政治廣告"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, regulation, advertising, misinformation, reading-guide]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 32
tldr: "英國年報研究發現三成財務圖量測失真、多半往對公司有利的方向歪；會被罰的只有商業廣告，年報圖表沒人審，政治文宣幾乎不受管。發圖前算一次失真指數（超過 10% 讀者就看得出來），確認比較基準相同、讀者能自己查核。"
description: "導讀 Beattie & Jones 1992 年報圖表研究與 2002 失真門檻實驗，對照英國 ASA 裁決、台灣公平會處分、英國政治傳單長條圖與台灣選罷法，整理哪些場合畫歪的圖會被罰、誰不受管，以及發圖前的失真檢查。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-misleading-chart-regulation-en)

2019 年底，台北一家建設公司為中山區的建案發傳單。上面有一張直條圖，標題是「租金屢創新高」，六根長條從每月 6 萬元一路長到 7.5 萬元，旁邊寫「租金漲幅高達 25%」。公平會調出租約才發現，這六根長條來自六戶不同的房子，各自含 0 到 3 個車位的租金。拿同樣條件的兩戶比，沒有一組漲到 25%。[公平會罰了 200 萬元](https://www.ftc.gov.tw/uploadDecision/27e3a664-781e-4d22-aeb0-49de6eb17e95.pdf)。

同一種手法放在公司年報裡，不會有人開罰；放在選舉傳單上，英國的廣告主管機關明講不管。畫歪的圖會不會出事，看的不是歪多少，是它出現在哪裡。

這件事有兩篇經典論文，出自英國會計學者 Vivien Beattie 與 Michael John Jones。[1992 年那篇](https://eprints.gla.ac.uk/796/1/Beattieaccbusres1992.pdf)第一次系統地量了英國公司年報裡的圖畫歪多少，[2002 年那篇](https://eprints.gla.ac.uk/772/1/Acc_AudAcc_Jo_15%284%29546-564.pdf)用實驗找出歪到多少讀者才看得出來。廣告裡的圖，英國廣告標準局（ASA）、台灣公平會都罰過；政治文宣則幾乎沒人管。讀完你能在發圖前跑一次失真檢查，也知道自己的圖落在哪一種場合。

## 年報裡的圖：1992 年數了什麼

年報裡的財務報表要經會計師查核，報表以外的圖表、照片、董事長的話不必。1990 年前後，英國大公司的年報愈做愈像公關刊物，圖愈放愈多，會計界雜誌陸續有人舉例說某些圖畫得誇張。例如[一家零售集團四年利潤漲了 136%，年報裡的長條卻長了 330%](https://eprints.gla.ac.uk/796/1/Beattieaccbusres1992.pdf)。這些都是零星的例子，沒人知道普不普遍。

兩位作者從英國市值前 500 大公司裡每隔一家抽一家，蒐集 1989 年的年報，最後拿到 240 份。他們先數誰畫了圖，再量畫出來的圖跟數字差多少。

**誰畫圖。** 約八成公司用了圖。分歧出現在「要不要畫關鍵財務數字」，也就是營收、獲利、每股盈餘、股利的趨勢圖。當年每股盈餘上升的公司，73% 畫了這類圖；每股盈餘下降的公司只有 41%。作者把這叫「選擇性」：好年才畫圖。

**畫得準不準。** 他們用一個叫「圖表失真指數」（graph discrepancy index，GDI）的量尺，概念來自 Tufte 的 [lie factor](https://archive.org/details/tufte_visual_display_of_quantitative_information_low-res)：

> GDI ＝（圖上長條變化的百分比 ÷ 資料變化的百分比 − 1）× 100%

以 2002 年論文的例子來算：營收從 500 萬英鎊漲到 1,000 萬，資料漲了 100%；第一根長條畫 5 公分、最後一根畫 10.5 公分，圖上漲了 110%。GDI 是 +10%，代表圖把成長誇大了一成。GDI 是 0 就是畫得剛好，負值是低估。

作者照 Tufte 的說法，把超過 5% 當成「不只是手繪誤差」的實質失真。結果 465 張關鍵財務圖裡，[有 30% 超過這條線](https://eprints.gla.ac.uk/796/1/Beattieaccbusres1992.pdf)。扣掉方向無法判斷的，失真圖有四分之三讓公司看起來比較好，絕大多數是把上升趨勢畫得更陡。

最常見的原因不是大家熟悉的「縱軸不從零開始」，那只占 17 張。118 張是圖根本沒有照比例畫。年報的長條圖常常沒有縱軸、沒有格線，長條被拉到看起來順眼的高度，讀者也沒有刻度可以對。沒有任何一張失真圖在註腳說明過。

作者的結論是：公司在主動操弄年報裡的圖，而這件事沒有人負責查核，會計師與董事對圖表的責任應該寫清楚。

## 歪多少讀者才看得出來：2002 年的實驗

1992 年之後，澳洲、美國、香港、歐陸都有人照同一套方法數年報。2002 年論文整理了九份研究，以 5% 為門檻，[失真圖的比例從 24% 到 68% 都有](https://eprints.gla.ac.uk/772/1/Acc_AudAcc_Jo_15%284%29546-564.pdf)。但 5% 這條線是 Tufte 和會計慣例給的，沒有人驗證讀者真的會被 5% 騙到。

Beattie 與 Jones 於是設計了一個實驗。受試者是 52 位修過一年會計的商科大二學生，看的是年報最常見的五年直條圖，沒有刻度數字，模仿年報的樣子。每次投影兩張圖 3 秒：一張是基準，五年漲一倍；另一張把趨勢加陡，從 5% 到 50% 分六級。受試者要回答：哪家公司表現比較好，還是一樣？

結果：

- 加陡 5%，幾乎所有人都說「一樣」。
- 加陡 10%，多數人仍然說一樣，但答案已經開始偏向失真那張。
- 加陡 20%，一半到四分之三的人看出差別；30% 以上，八成五以上的人都看得出來。

作者寫下的結論是保守版本：要避免扭曲讀者對績效的印象，失真就不該超過 10%。自評財務知識較低的受試者，最容易被歪掉的圖影響。

這個 10% 要連著條件一起記。它量的是「兩張圖並排、看 3 秒，能不能分辨哪張比較好」。實驗只用了一種圖形和一種成長幅度，也沒有量讀者因此做了什麼投資決定，作者自己也這樣寫。它讓 1992 年的數字有了意義：改用 10% 這條線，英國那批年報仍有[兩成的關鍵財務圖](https://eprints.gla.ac.uk/796/1/Beattieaccbusres1992.pdf)超過，歪的程度是讀者看得出差別的。

### 後來的研究修正了什麼

GDI 本身有毛病。2008 年 [Beattie 與 Jones 的文獻回顧](https://eprints.gla.ac.uk/5954/1/5954.pdf)整理了批評。資料只微幅變動時，畫圖的一點誤差就會讓指數爆表；資料完全沒變時，分母是零，算不出來。Mather 等人在 2005 年因此提出「相對失真指數」（RGD），只比較最後一根長條畫的高度，和照資料數值與圖上刻度它應該畫多高。

換一把尺，結論可以差很多。[2026 年一份南非研究](https://doi.org/10.3390/ijfs14100283)量了約翰尼斯堡證交所前 40 大公司的 200 份整合報告（把財務和永續資訊合在一起的年度報告）。用 GDI 算，過半的關鍵財務圖算失真；用 RGD 算，不到兩成。而且兩把尺都沒有發現失真偏向對公司有利。作者的判斷是，到了今天，「挑哪些數字畫」是比「畫歪」更有力的操弄手法。

這把 1992 年論文分出的兩件事又拉回來：選擇性和量測失真是兩種操弄，後者比較容易量，前者比較難抓。

## 年報：圖表一直不在查核範圍內

1992 年的論文建議訂規範。英國會計準則委員會在 2000 年的討論文件裡也[提了五條圖表建議](https://eprints.gla.ac.uk/772/1/Acc_AudAcc_Jo_15%284%29546-564.pdf)。內容包括：不要只挑好看的數字和年份、不要量測失真、用簡單的平面圖、說明文字放在圖旁邊。這些都只是建議。

2008 年的回顧寫得很直接：[在多數西方國家，年報裡的圖不經查核，也沒有規範](https://eprints.gla.ac.uk/5954/1/5954.pdf)。少數例外是法律指定要畫的圖：英國與美國都要求上市公司畫出股東總報酬對比大盤指數的績效圖。法律規定了某一張圖必須出現，卻沒有規定其他自願放的圖要畫準。2026 年的南非研究也寫，整合報告裡財報以外的內容不經查核。

所以年報裡的圖，主要是研究者在數。

## 商業廣告：英國 ASA 怎麼判

英國的廣告由 [ASA（Advertising Standards Authority）](https://www.asa.org.uk/)依廣告守則審理。它是業界出資的自律機構，不能罰錢。裁決成立時，廣告不得再以原樣刊登。[不配合的業者會被公開點名、請搜尋引擎撤下付費廣告、請媒體拒刊](https://www.asa.org.uk/codes-and-rulings/sanctions.html)，最後才移送有法定權力的地方消保單位（Trading Standards）。

下面四件裁決涉及圖表，各自點出一種常見錯誤：

| 裁決 | 圖 | ASA 怎麼判 |
|---|---|---|
| [Direct Bullion（2017）](https://www.asa.org.uk/rulings/db-london-ltd-a17-395980.html) | 黃金商電視廣告：「2016 年漲 29.7%」，配一條一路向上的折線 | 29.7% 有資料支持，成立的是那條線：金價 7 月就見頂回落，線卻一直往上。數字對、形狀錯，一樣算誇大 |
| [BitMEX（2019）](https://www.asa.org.uk/rulings/hdr-global-trading-ltd.html) | 全國性報紙跨頁廣告：比特幣十年價格，縱軸用對數刻度（每往上一格是乘 10 倍，不是加固定的量，高價位的大起大落會被壓平） | 對數刻度本身是正當的畫法，但一般報紙讀者沒有專業知識、圖旁也沒解釋，會把 2017 年初約 1,000 美元衝到 14,000、到 2019 年初又跌回 4,000 的劇烈波動，讀成高點之後的溫和下滑 |
| [Prosperi Academy（2025）](https://www.asa.org.uk/rulings/zimran-ltd-a24-1265945-zimran-ltd.html) | 投資教學 app 廣告：帳戶餘額不斷往上跳的畫面與圖 | 業者說那是模擬資料，但廣告沒說清楚是虛構的；畫面裡只有賺錢的交易，沒有賠錢的 |
| [Mamedica（2026）](https://www.asa.org.uk/rulings/mamedica-ltd-a25-1312203-mamedica-ltd.html) | 醫療大麻診所官網：「第二年平均診所費」長條圖，自家 £0、對手數百英鎊 | 其中一個 £0 方案只限學生、退伍軍人或領補助的人申請；第一年費用和附加服務不同卻沒說；圖沒有寫資料來源與算法，消費者無法自己查核 |

把四件放在一起看，裁決理由都沒有引用「縱軸要從零開始」之類的作圖規則。ASA 每次問的是同一件事：一般讀者看完這張圖，留下的印象和事實一不一致？畫法技術上正確（對數刻度）也可能不過關，因為讀者是誰也算在判斷裡。

## 商業廣告：台灣公平會怎麼罰

台灣的不實廣告由公平會依[公平交易法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0150002)第 21 條處理。跟 ASA 最大的不同是可以直接罰錢，上限 2,500 萬元。

公平會沒有專門管圖表的規定，最接近的是[比較廣告案件處理原則](https://law.ftc.gov.tw/law/LawContent.aspx?id=GL000217)。第五點列了八種違法的比較，有幾條讀起來就是作圖檢查表。例如拿不同等級的商品比、同一件事用不同基準比、引用的資料「為不妥適之簡述或詮釋」、只列自己贏的項目。

三件處分各對應一條：

- **把不同東西接成一條趨勢。** 開頭的建案直條圖，六根長條是六戶不同的房子、車位數也不同，[卻畫成同一間房子的租金在漲](https://www.ftc.gov.tw/uploadDecision/27e3a664-781e-4d22-aeb0-49de6eb17e95.pdf)，罰 200 萬元。這是年報研究說的「選擇性」走到極端：資料點全是真的，組合起來的趨勢是假的。
- **總量和單位量混著比。** 2017 年一家紙尿褲廠商的影片，讓媽媽們把 600cc 的水倒進自家和對手的尿布。標準檢驗局看了業者送的檢驗報告後指出，兩款尿布本身重量不同，[換算成每克能吸多少，兩款一樣](https://www.ftc.gov.tw/uploadDecision/4c624a1a-da02-4e0b-b78b-bc39fe4b06c0.pdf)。公平會認定這是「不妥適之詮釋」，連同只問了 21 人就說「超過 9 成媽媽願意改用」一起罰 80 萬元。
- **比較的時間點不一樣。** 2023 年一家兒童月刊在官網放比較表，拿自家 2022 年 3 月號和對手 2021 年 2 月號比。兩期相差 13 個月，[罰 10 萬元](https://www.ftc.gov.tw/internet/enterprise/doc/docDetail.aspx?uid=126&docid=17678)。

這三件被罰的圖，問題都出在資料怎麼挑、怎麼接、跟誰比，不是軸畫歪了幾公釐，跟 2026 年南非研究的結論方向一致。

## 政治廣告：幾乎沒人管

英國 ASA 在 2024 年的說明寫得很白：[政治廣告不必遵守禁止誤導的廣告規則](https://www.asa.org.uk/news/why-the-asa-doesn-t-regulate-political-ads.html)。電視和廣播本來就禁播政治廣告；網路、海報、報紙上以影響選票為主要目的的廣告，則不在 ASA 管轄內。ASA 在 1990 年代後期就退出這塊，理由是政黨不同意被管，一個業界出資的機構也不該在選舉期間替言論設限。

結果就是英國選舉傳單上的「長條圖大戰」。2019 年大選，[BBC 查核](https://www.bbc.co.uk/news/uk-politics-50375532)了幾張自由民主黨的圖。一張用歐洲議會選舉的結果，刻度只畫到 10,000 票，讓自家看起來大幅領先；實際上脫歐黨拿了將近 1.8 萬票，工黨也贏過他們。另一張的資料是一份只問 405 人的民調，題目還是「假設只有保守黨和自民黨有機會，你投誰」。2024 年大選，[一張傳單乾脆沒有畫出當地現任的保守黨](https://www.bbc.com/news/articles/c722gl8rzdro)。

英國統計監理單位 OSR 在 2024 年選戰中發了一份[聲明](https://osr.statisticsauthority.gov.uk/guidance/statement-on-the-presentation-of-political-support-statistics/)，給了兩條建議。一是寫清楚數字的定義、來源和日期；二是長條要照實際比例，縱軸從零開始。但它也說明，民調和過去的選舉結果不是官方統計，不在它的管轄內；有意見的人請直接找發傳單的政黨。

台灣的情況不完全一樣。公平交易法第 21 條管的是事業對商品的表示，競選文宣不在這條路上。但[公職人員選舉罷免法第 53 條](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=53)要求選舉期間發布民調時，寫明調查單位、主持人、時間、抽樣方式、母體數、樣本數、誤差和經費來源。投票前 10 天起則完全禁止發布，[政黨與候選人違反可罰 20 萬到 200 萬元](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=110)。這條管的是民調要附上出處，不管長條畫得準不準；而且政黨和候選人「自行推估」的數字，不必附上這些項目。

電視新聞則歸 NCC。衛星廣播電視法要求新聞遵守[事實查證原則](https://api.ncc.gov.tw/chncc/app/artwebsite?id=353&module=artwebsite&serno=null)，違者可罰款。2022 年九合一選舉，兩家新聞台開票時把候選人票數對調、數字停滯。NCC 隔年的處理是[發函要求改進](https://www.ncc.gov.tw/chncc/app/data/view?module=news&id=50&serno=48991_8_news)，請業者以後開票前向觀眾說明票數來源和計算方式。NCC 查的是數字有沒有根據，不是圖畫得準不準。

## 整理：你的圖落在哪一格

| 場合 | 誰管 | 畫歪的後果 |
|---|---|---|
| 公司年報、永續報告 | 圖表不在查核範圍；主要是研究者在數 | 沒有罰則 |
| 英國商業廣告 | ASA | 廣告撤下、公開點名，不配合才移送執法單位 |
| 台灣商業廣告 | 公平會 | 罰鍰，比較廣告最常出事 |
| 英國政治文宣 | ASA 不管；OSR 只能呼籲 | 只有查核報導和選民的反應 |
| 台灣選舉民調 | 選舉委員會依選罷法 | 沒附出處可罰，圖怎麼畫不管 |
| 台灣電視新聞 | NCC | 事實錯誤可罰，開票數字錯誤目前只發函改進 |

## 這兩篇論文今天還值不值得讀

值得，原因有兩個。

第一，它們仍是少數把「失真多少算多」量化的研究。實驗設計很窄，但 10% 這個數字有實驗做底，不只是設計書上的手感。設計師要跟主管爭「長條可不可以拉高一點」時，這是少數拿得出來的證據。

第二，1992 年那篇早就把操弄分成「挑什麼畫」和「怎麼畫」。三十年後，研究和裁決都在往前者靠。南非研究認為挑選比畫歪更有力；ASA 與公平會罰的，也多半是比較基準不同、只秀好的一面、讀者無法查核。

讀者讀錯的時候，誰會出面？答案是只有錢經手的地方有人管，而且管的多半是資料怎麼挑，不是線怎麼畫。其餘場合，包括你的簡報、報告、社群圖卡，只能靠做圖的人自己。系列裡〈[圓餅、3D 與面積圖示錯在哪](/posts/design/2026-12-10-infographic-pie-3d-area)〉講面積和角度為什麼會被讀錯，這篇的檢查可以和那篇一起用。

## 發圖前的失真檢查

挑一張你最近要發的趨勢圖或比較圖，花十分鐘做這四件事：

1. **算一次 GDI。** 量第一根和最後一根長條的像素高度，算出圖上的變化百分比，再和資料的變化百分比比。超過 ±5% 就回去調。5% 是 1992 年那篇判定「重大失真」的門檻，比讀者開始受影響的 10% 嚴，留了餘裕；圖表工具自動畫的通常沒問題，手動拉過的設計稿最常出事。
2. **檢查每個比較點是不是同一種東西。** 同一個商品、同一種計算單位（總量還是每單位）、同一段時間。像建案那張圖，把六戶不同的房子接成一條線，每個數字都對，圖還是錯的。
3. **讓讀者能自己查核。** 圖上或圖下寫資料來源、日期、算法；有限定條件的方案（只限某些人申請、只算第二年）要寫在圖旁邊，不要放進註腳。
4. **畫完整的時段。** 不要停在高點，也不要只畫賺錢的那幾筆；要用對數刻度時，在圖上寫明刻度是對數，或改成一般讀者看得懂的畫法。

如果這張圖是廣告、比較了對手，或拿數字暗示「買了會賺」，它在台灣已經在公平會的射程內，上面四條是最低標準。

## 參考資料

- [Beattie, V. & Jones, M. J. (1992). The Use and Abuse of Graphs in Annual Reports: Theoretical Framework and Empirical Study. Accounting and Business Research, 22(88), 291–303.](https://eprints.gla.ac.uk/796/1/Beattieaccbusres1992.pdf)
- [Beattie, V. & Jones, M. J. (2002). Measurement distortion of graphs in corporate reports: an experimental study. Accounting, Auditing & Accountability Journal, 15(4), 546–564.](https://eprints.gla.ac.uk/772/1/Acc_AudAcc_Jo_15%284%29546-564.pdf)
- [Beattie, V. & Jones, M. J. (2008). Corporate reporting using graphs: a review and synthesis. Journal of Accounting Literature, 27, 71–110.](https://eprints.gla.ac.uk/5954/1/5954.pdf)
- [Maleka, R. M., Gregory, V. M. & Phesa, M. (2026). Graphs as an Impression Management Tactic: Evidence from JSE Top 40 Integrated Reports Before, During and After a Crisis. International Journal of Financial Studies, 14(10), 283.](https://doi.org/10.3390/ijfs14100283)
- [Tufte, E. R. (1983). The Visual Display of Quantitative Information（archive.org 掃描本）](https://archive.org/details/tufte_visual_display_of_quantitative_information_low-res)
- [ASA Ruling on DB London Ltd t/a Direct Bullion（2017-12-20）](https://www.asa.org.uk/rulings/db-london-ltd-a17-395980.html)
- [ASA Ruling on HDR Global Trading Ltd（2019-08-14）](https://www.asa.org.uk/rulings/hdr-global-trading-ltd.html)
- [ASA Ruling on Zimran Ltd t/a Prosperi Academy（2025-01-15）](https://www.asa.org.uk/rulings/zimran-ltd-a24-1265945-zimran-ltd.html)
- [ASA Ruling on Mamedica Ltd（2026-01-28）](https://www.asa.org.uk/rulings/mamedica-ltd-a25-1312203-mamedica-ltd.html)
- [ASA: Sanctions](https://www.asa.org.uk/codes-and-rulings/sanctions.html)
- [ASA: Why the ASA doesn't regulate political ads（2024-05-02）](https://www.asa.org.uk/news/why-the-asa-doesn-t-regulate-political-ads.html)
- [Office for Statistics Regulation: Statement on the presentation of political support statistics（2024-06-19）](https://osr.statisticsauthority.gov.uk/guidance/statement-on-the-presentation-of-political-support-statistics/)
- [BBC Reality Check: Are Lib Dem bar charts and posts on tactical voting misleading people?（2019-11-14）](https://www.bbc.co.uk/news/uk-politics-50375532)
- [BBC More or Less: Tactical voting: What to watch out for on leaflets telling you who can win your seat（2024-07-02）](https://www.bbc.com/news/articles/c722gl8rzdro)
- [公平交易委員會處分書 公處字第 110016 號（博元建設，2021）](https://www.ftc.gov.tw/uploadDecision/27e3a664-781e-4d22-aeb0-49de6eb17e95.pdf)
- [公平交易委員會處分書 公處字第 106025 號（金百利克拉克，2017）](https://www.ftc.gov.tw/uploadDecision/4c624a1a-da02-4e0b-b78b-bc39fe4b06c0.pdf)
- [公平會新聞稿：月刊以不同基礎刊登比較廣告引人錯誤認知而違法遭罰（2023-12-29）](https://www.ftc.gov.tw/internet/enterprise/doc/docDetail.aspx?uid=126&docid=17678)
- [公平交易委員會對於比較廣告案件之處理原則](https://law.ftc.gov.tw/law/LawContent.aspx?id=GL000217)
- [公平交易法（全國法規資料庫）](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0150002)
- [公職人員選舉罷免法第 53 條（全國法規資料庫）](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=53)
- [公職人員選舉罷免法第 110 條（全國法規資料庫）](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=110)
- [NCC 常見問答：媒體未經事實查證的處理](https://api.ncc.gov.tw/chncc/app/artwebsite?id=353&module=artwebsite&serno=null)
- [NCC 新聞稿：NCC裁處違法節目，呼籲媒體落實專業自律（2023-05-24）](https://www.ncc.gov.tw/chncc/app/data/view?module=news&id=50&serno=48991_8_news)
