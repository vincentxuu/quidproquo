---
title: "Beck 地鐵圖：喜歡的圖不等於好用的圖——倫敦 18,894 筆旅次、專家評分實驗，與紐約、首爾、香港、台北的改版"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, user-research, history, taiwan]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 100
tldr: "倫敦地鐵 18,894 筆旅次顯示，乘客選路時受地圖上路線長短的影響約是實際車程的兩倍，天天搭的人也一樣。另一組實驗發現，乘客給地鐵圖的評分跟他們用那張圖規劃路線的快慢對不上，自稱懂設計的人評分也沒比較準。想知道一張圖好不好用，要請人拿它做事，不能只問喜不喜歡。"
description: "導讀 Harry Beck 1933 年的倫敦地鐵圖：他怎麼把路線拉直、放大市中心；Guo 2011 用倫敦地鐵 1998–2005 年的旅次資料量出地圖距離對選路的影響；Roberts 一系列實驗發現評分與使用表現對不上、自稱專家的評分和一般人幾乎一樣；Vignelli 紐約地鐵圖被撤的檔案真相；首爾 2023、港鐵 2026、台北捷運兩次改路線編號的經過，以及改圖前怎麼做一個小型使用測試。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-beck-tube-map-en)

1931 年，倫敦地鐵的工程製圖員 Harry Beck 畫了一張草圖：所有路線只走水平、垂直和 45 度斜線，市中心放大、郊區壓縮，地面上的街道全部拿掉，只留泰晤士河。這張圖 1933 年 1 月以口袋地圖發行。之後近百年，倫敦地鐵圖都沿用他的規則，今天官方路線圖角落還印著「This design is an evolution of the original design conceived in 1931 by Harry Beck」（[TfL 檔案館研究指南](https://tfl.gov.uk/api/document/researchguide24harrybeck.pdf?id=b93d0139-ded9-427b-b45c-74ac12fc04a6&type=document)）。今天[大型地鐵系統的官方圖多半用同一套手法](https://repository.essex.ac.uk/37720/)，台北捷運的路線圖也是。

這張圖幾乎被所有人稱讚。但「大家都說好」和「乘客用它做對選擇」是兩件事。這篇讀兩組研究。第一組是 Zhan Guo 2011 年的論文，他用倫敦地鐵的真實旅次資料，量出地圖上的長短怎麼改變乘客走哪條路。第二組是 Maxwell Roberts 十多年的地鐵圖實驗：人給地圖的評分，跟他們用那張圖的表現對不上，自稱懂行的人也一樣。最後看紐約、首爾、香港、台北後來改圖的經過。

讀完你應該能做兩件事。看到一張不照比例的圖（路線圖、流程圖、時間軸），檢查它的變形會不會把讀者帶去錯的選擇。別人說「這張圖很好看、很清楚」時，知道還差一個測試。

## Beck 改了什麼：只畫連接，不畫地理

在 Beck 之前，倫敦地鐵圖疊在地理位置上。市中心車站擠成一團，郊區路線拉得很長，乘客很難看清楚哪裡轉車。TfL 檔案館這樣描述他的想法：「Unlike his contemporaries, he emphasised the connections on the network rather than its geography」（和同時代的人不同，他強調路網的連接，而不是地理）。

具體做法有四項，後來研究者把它們當成「示意圖」的標準手法（[Roberts 2023](https://repository.essex.ac.uk/37720/) 的整理）：

- **比例不固定**：車站密集的市中心放大，稀疏的郊區壓縮。
- **拿掉地面細節**：沒有街道，只留河。
- **路線拉直**：只用水平、垂直、45 度斜線，研究者叫它「八方向」（octolinear）。
- **局部位置可以挪**：為了把線拉直，車站的相對位置可以改，必要時連東西南北都會對調。

Guo 的論文舉過一個例子：Paddington 到 Notting Hill Gate 這段，圖上是東西向，實際上是南北向。Guo 估計，車站在圖上的相對位置，只能解釋實際地理位置差異的約 4%（[Guo 2011](https://doi.org/10.1016/j.tra.2011.04.001)）。換句話說，從圖上的遠近，幾乎推不出實際的遠近。

Beck 的稿子一開始被宣傳部退件，理由是 45 度和 90 度太激進，乘客會看不懂。將近一年後，宣傳部找不到替代方案，才同意試印；Beck 為整套設計拿到 10 基尼（guinea，當時的英國貨幣單位）的稿費。[倫敦交通博物館](https://www.ltmuseum.co.uk/collections/collections-online/maps/item/1999-321)典藏著 1933 年 1 月的第一版口袋圖。之後他以外包身分繼續更新這張圖，最後一張由他畫的海報版出版於 1959 年。接著合作突然中止，改由其他設計師接手，他再也沒拿回這份工作。

## 這張圖怎麼被傳頌

這張圖在英國的地位接近國家象徵。Guo 在論文裡整理過：2006 年英國電視節目票選「最知名的英國設計象徵」，它排第二；2012 年倫敦申辦奧運時，它出現在城市標誌上。Guo 稱它是「a masterpiece of the map design」。常見的稱讚理由是它只畫乘客需要的東西：人在地底下，不需要知道自己經過哪條街。

這套說法有一半是對的：乘客確實不需要街道。另一半沒有被檢查過：乘客會不會把圖上的長短，當成實際的遠近？

## Guo 2011：地圖距離的影響約是實際車程的兩倍

Guo 當時在紐約大學，研究經費來自 TfL 與 MIT 的合作計畫。他拿到 TfL 在 1998 到 2005 年間做的「滾動起訖調查」（RODS）。這份問卷記錄每趟旅程的進站、轉乘、出站車站，超過 25 萬筆。

### 怎麼量

他先用 TfL 的路網模型算出每段路的實際時間，包括車上時間、進出站步行、等車與轉乘步行。再在 Photoshop 裡一段一段量出同一段路在官方地圖上的長度。接著挑出「有兩條以上合理路線可走」的起訖組合，排除太少人走、轉兩次以上、或占比不到一成的路徑。最後留下 2,240 組起訖、18,894 筆旅次。

然後他建了兩個選路模型（multinomial logit，用路徑的各項屬性預測乘客選哪一條）：一個只放實際時間，另一個再加上地圖距離。加了地圖距離之後，模型的解釋力（越高代表越能預測乘客實際選的路）只從 0.579 小幅升到 0.604。更關鍵的是，原本「車上時間」的影響力掉了七成，表示先前算在車程頭上的效果，有一大塊其實來自地圖。

### 量到什麼

比較兩者用的是「彈性」：某個因素變動 1%，該路徑被選的機率跟著變動多少 %。地圖距離的彈性是 −0.0416，實際旅行時間是 −0.0194。Guo 的結論是：「the tube map was about two times more influential than the actual travel time on a passenger's path choice」（地鐵圖對乘客選路的影響，約是實際旅行時間的兩倍）。

換成例子：圖上路線畫長 10%，這條路被選的機率約少 0.4%，原本 100 位會選它的乘客，大約不到 1 位改道。單看很小，重點在兩個數字的比值：同樣變長 10%，圖上變長的影響約是實際車程變長的兩倍。

最有意思的是熟客。一週搭五天以上的常客，地圖的影響只稍微下降，兩者的比值仍有 1.69，地圖還是比親身經驗重要。第一次搭的人，比值幾乎沒變。

轉乘站的畫法也有影響。同一對路線在兩個車站交會，一個畫成一個點，一個畫成兩個點加一條連接線，乘客會覺得畫成連接線的那站轉乘比較麻煩。Guo 估計，Victoria 站畫成一個點，看起來比實際好轉，平日可能因此多吸引 960 人次在那裡轉乘。Guo 寫作時，Victoria 正是常因月台太擠而暫時關閘的車站。

### 能說到哪裡

這是觀察資料，不是實驗，路徑候選是用規則推出來的，不是乘客自己說的。Guo 也提醒，倫敦很特殊。地圖幾十年幾乎沒變，街道不是方格，圖上只剩一條河，乘客沒有別的線索可以對照，其他城市的效果可能比較小。後來日本有人用東京地鐵圖做了一個小規模的類似研究。筑波大學的[大串與金（2012）](https://www.jstage.jst.go.jp/article/jssd/59/0/59_92/_pdf)請 20 位大學生，在東京官方地鐵圖上替 23 組起訖挑最快的路線。銀座到三田這一組，九成的人選了圖上看起來較短、實際較遠的路。樣本小，但方向跟倫敦一致。

## Roberts：評分和使用表現對不上，專家也一樣

Guo 的資料顯示，乘客選路跟圖上的長短有關，而且影響不小；它是觀察資料，不是實驗，但方向很清楚。下一個問題是：那我們怎麼知道哪張圖比較好？最省事的辦法是問人。Essex 大學心理系的 Maxwell Roberts 花了十幾年測這件事，結論是問人不可靠。

### 前作：好用的那張，評分沒有比較高

Roberts 在 2023 年的論文裡整理自己的前作。他畫了一張曲線版的巴黎地鐵圖，和官方八方向版比較，讓受試者規劃需要轉兩次車的路線；曲線版規劃時間最多快五成。但受試者給兩張圖的評分沒有差別，要他們挑一張時，曲線版被挑中的機率還略低。另一個研究替倫敦 Docklands 輕軌（DLR）測試幾款原型圖，評分最高的那款，路線規劃錯誤最多。

他的結論是：主觀評分與客觀表現之間「persistent failure to find any correlation」（一直找不到相關）。人會偏好對自己比較難用的圖，拒絕對自己比較好用的圖。這不是地鐵圖特有的現象，Hegarty 等人 2009 年在氣象圖上也看到同樣的落差。

### 2023：自稱專家的評分，跟一般人幾乎一樣

一般人的評分靠不住，那請專家看呢？[Roberts 2023](https://doi.org/10.1080/00087041.2023.2246742)（Cartographic Journal）重新分析一份 649 人的線上問卷：9 張他畫的倫敦地鐵圖，三種線條規則（八方向、任意角度直線、曲線）乘上三種取捨（線條最簡單、最貼近地理、刻意繞來繞去），每張評「好用／普通／難用」。

誰算專家？只要回答「讀過 Roberts 的地圖設計書或文章」或「工作涉及平面設計、資訊設計或大眾運輸資訊」任一題為是，就歸為專家組，共 274 人。

結果兩組的排序完全相同。八方向圖被評為好用的比例，專家組 63%，一般組 65%。評分前後一致、看得出一套固定設計偏好（例如凡是八方向的圖都評好用）的人，兩組都不到三成。這些有一致理論的人裡，專家組持「已被實驗推翻的理論」（例如八方向一定最好用）的比例略低，但差距在統計上不顯著（意思是這麼小的差距，換一批人很可能就消失）。Roberts 的原話是：兩組差異「at best, marginal」，證據「insufficient to give special credence en masse to the judgements of people categorized as potential experts」（意思是：被歸為專家的這一組，評分整體上沒有比較值得採信）。

### 能說到哪裡

這篇有三個限制要一起記得：

- **專家是自陳的**，兩題是非題，很粗。它說的是「自稱懂行的人」評分沒比較準，不能直接推到受過訓練的正式評審。
- **樣本從作者自己的地圖電子報招來**，649 人裡 541 位是男性，對地圖有興趣的人偏多。Roberts 引自己另一組實驗室樣本，說結果相近。
- **「評分跟表現無關」的證據來自他的前作**，這篇本身只比較了兩組的評分。被測的地圖，包括表現較好的曲線版，大多是 Roberts 自己畫的。

### 2025：網路上一萬八千個讚，實驗室裡被打敗

Roberts 最新的研究測的是同心圓地鐵圖：路線畫成一圈圈的圓和放射狀直線。他畫的倫敦同心圓版，2024 年 8 月在 X 上拿到約 18,000 個讚。但他用柏林圖做的實驗裡，同心圓版在規劃速度和評分上都輸給八方向版。2025 年的追加實驗改成「兩條既定路線選一條」，兩張圖的選擇速度沒有差別，評分卻仍然偏向八方向版，60 位受試者只有約兩成偏好同心圓版。Roberts 推測，難處在乘客自己想出路線的那一步：同心圓圖上每條路看起來都在繞遠路。他在[綜述](https://tubemapcentral.com/writing/academicfiles/Roberts_circlesoverview_SMW2025_2025.pdf)裡寫：大眾的正面反應「are not valid criteria from the point of view of assessing usability」（不能拿來判斷好不好用）。

讚數量的是第一眼的衝擊。Roberts 的推測是：第一眼覺得漂亮，實際拿去規劃路線之後，評價才轉負。

## 紐約：被撤的經典，原因不是「太不照地理」

最常被拿來當反例的是 Massimo Vignelli 1972 年的紐約地鐵圖：同樣走水平、垂直、45 度，中央公園畫成正方形，1979 年就被換成照地理畫的圖。常見的說法是「紐約人看不懂，所以撤掉」。連 Guo 的論文都引用這個說法：1972 年的紐約地鐵圖因為扭曲太多而被放棄。

肯特大學的 Peter Lloyd 從 2003 年起翻紐約交通局的內部檔案、訪問當事人，[2018 年的論文](https://www.cs.kent.ac.uk/projects/metromap/papers/Diagrams2018-paper104.pdf)講的是另一個故事：

- 1974 年 4 月，支持這張圖的大都會運輸署（MTA）主席換人，新主席是 Macy's 百貨出身的行銷主管。
- 新主席設立行銷部，行銷部 1975 年成立地圖委員會，目標是做一張能吸引更多乘客的圖；Lloyd 的形容是「subway maps had become primarily a marketing tool」（地鐵圖變成主要是行銷工具）。
- 委員會主席 John Tauranac 本來就想做地理圖，1979 年 6 月推出。

Lloyd 的結論：「There is no grand narrative… Each change was made by individuals either to solve pragmatic problems or to express personal preferences」（沒有什麼宏大的演變，每次改版都是個人為了解決實務問題或表達個人偏好），「示意圖不適合紐約」的說法得不到檔案支持。

2011 年，MTA 又做了一張 Vignelli 風格的路線圖，用在週末停駛與改線公告。理由很實際：每條路線分開畫，停駛的那條直接變灰就好；照地理畫的版本把幾條路線併成一條主幹，只能用文字一站一站註明。任務換了，同一種畫法的評價也跟著換。

## 首爾、香港、台北：改圖時測了什麼

近幾年亞洲三個城市改過地鐵圖或路線標示，正好對照「先測再改」做到了沒有。

**首爾 2023：有測，但數字不完整。** 2023 年 12 月，首爾市[宣布 40 年來第一次改版地鐵路線圖](https://mediahub.seoul.go.kr/archives/2009879)，改用八方向、2 號線畫成圓，轉乘站改成並排各線顏色的「紅綠燈式」標示，並加上漢江、機場等地理資訊。市府稱以 20 到 30 歲的本國人與外國人做眼動實驗，找站時間「最多約縮短 55%」（[首爾市設計政策頁](https://news.seoul.go.kr/culture/archives/522224)）。市府沒有公開樣本數、任務與對照方式；「最多」代表這是最好的那一組結果，不是平均，只能當機構自述。官方還把八方向稱為「國際標準」，而 Roberts 的實驗正好顯示八方向不一定最好用。

**香港 2026：沒看到測試就上線，三個月後被拍到改回。** 2026 年 6 月底起，港鐵把部分列車車廂的動態路綫圖改成只顯示所在路線。乘客抱怨看不到其他路線的轉車站、停站時分不清方向，要先用手機查好全圖才敢上車（[unwire.hk 2026-06-30](https://unwire.hk/2026/06/30/mtr-dynamic-route-map-controversy/life-tech/smartcity/)）。9 月，乘客拍到觀塘綫畫面改回顯示整條路線與轉乘分支（[unwire.hk 2026-09-11](https://unwire.hk/2026/09/11/mtr-route-map-restored/life-tech/smartcity/)）。兩篇報導的來源都是乘客在 Threads 上的貼文，我們沒找到港鐵的公開說明。新畫面在乘客最需要的任務「在哪裡轉車」上退步，這是不用評分也看得出來的失敗。

**台北 2014–2017：兩年改兩次，問的是意見，不是使用。** 台北捷運的站碼在規劃階段就有，用路線顏色的英文縮寫加數字，只供工程使用；早期列車會跨不同顏色的路線行駛，所以沒有公開（[捷運工程局《捷運車站規劃與設計實務》](https://ebook.dorts.gov.taipei/ebook/no2/files/basic-html/page109.html)）。

- 2014 年 11 月松山線通車，五條路線依通車順序編為 1 到 5 號，配合更新超過 1 萬 5 千面指標（[北捷新聞稿，交通部轉載](https://168.motc.gov.tw/theme/news/post/1906121101012)）。
- 2016 年 4 月，北捷宣布改成顏色英文字首加站號，例如新店站是 G01。依據是 2015 年 11 月到隔年 1 月在市政論壇上收集的意見，約 54% 贊成加站碼（[臺北市政府英文新聞](https://english.tfam.gov.taipei/News_Content.aspx?n=C70A8C69F16C23CF&s=E5B8868538274E2E&sms=DFFA119D1FD5602C)）。
- 兩年前才花了一筆錢換上數字編號，這次再估約 3,000 萬元，網路上批評「勞民傷財」（[自由時報 2016-04-14](https://news.ltn.com.tw/news/local/paper/979073)）。2017 年 5 月，世大運前完成全線約 2.5 萬面指標更新（[臺北捷運公司施政報告](https://www-ws.gov.taipei/Download.ashx?n=Nzk3MTcxMTI4NzEucGRm&u=LzAwMS9VcGxvYWQvNDA1L3JlbGZpbGUvMjAxODYvNzM1MzkwMC83OTcxNzExMjg3MS5wZGY%3D)）。

兩次改版的公開資料裡，我們沒找到改版前後的使用測試，例如請外國旅客用新舊標示找站、轉車，比較時間與錯誤。意見徵集回答的是「你贊不贊成」，不是「你用了找不找得到」。

台北捷運路線圖本身倒是有學者測過。北科大的 [Zheng 與 Liu（2021）](https://www.mdpi.com/2220-9964/10/8/569)以台北捷運圖重畫三個版本（混合版、傳統八方向、全曲線），30 位受試者每人用一張。三張圖的路線規劃表現差距很小，但含正圓環狀線的混合版主觀評價最高。每張圖只有 10 人，結論只能當方向參考，不過它又一次顯示：最受喜歡的版本，不一定是用起來最好的。

## 喜歡和好用，為什麼會分家

把上面的案例排在一起：

| 案例 | 測了什麼 | 結果 |
|---|---|---|
| 倫敦 Beck 圖（Guo 2011） | 真實旅次的選路 | 地圖長短的影響約是實際車程兩倍 |
| 巴黎、DLR（Roberts 前作） | 規劃時間、錯誤，加評分 | 好用的圖評分沒比較高；評分最高的錯誤最多 |
| 倫敦九張圖（Roberts 2023） | 自稱專家與一般人的評分 | 兩組排序相同 |
| 柏林同心圓（Roberts 2025） | 規劃、選擇時間與評分 | 網路上受歡迎，實驗室裡輸 |
| 紐約 Vignelli | 沒有使用測試 | 被撤是因為主管換人，不是測出問題 |
| 首爾 2023 | 眼動實驗 | 只公布最好的數字 |
| 香港 2026 | 沒有公開測試 | 上線後乘客抱怨，約三個月後被拍到改回 |
| 台北 2016 | 意見徵集 | 沒找到使用測試 |

Roberts 的解釋是：沒有明確的表現回饋時，人會依外觀（顏色、線條整不整齊）和既有期待（「地鐵圖就該是八方向」）評分。圖看起來工整，讓人覺得自己會用，但「覺得會用」和「用了選對路」由不同的東西決定。專家也一樣：Roberts 認為，連設計師之間對基本畫法都意見分歧，示意圖設計還談不上有一套被實驗驗證過、讓人可以據以判斷的共同知識。

這不代表評分沒用。Roberts 也說，乘客不接受的圖再好用也會失敗，所以評分要收，只是不能拿來代替使用測試。

這也回答了系列一直在問的問題：一張資訊圖表做得好不好，要看讀者用它做了什麼。〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉把「被點開」和「被看懂」分開；Beck 的地鐵圖再往前一步，顯示連「看起來很清楚」都可能跟「用了做對」分開。〈[「研究顯示」能信幾分](/posts/design/2026-12-10-infographic-kosara-haroz-replication)〉的第三問「量的是理解還是喜好」，在地鐵圖研究裡有最完整的答案。

同樣的事也發生在 AI 評審上。〈[把設計判斷拆成四種](/posts/design/2026-12-10-infographic-four-kinds-of-judgment)〉提到讓 VLM 替整張圖打 1–5 分，跟人的一致度並不高；就算一致，它對齊的也是人的「評分」，而 Roberts 的研究說評分本身就不代表好用。要驗收一張圖，最後還是得讓讀者拿它做事。

## 改圖前，做一個小型使用測試

改圖前先做兩個檢查：

1. **不照比例的圖，檢查變形會把人帶去哪裡。** 地鐵圖之外，流程圖裡步驟框的大小、時間軸上事件的間距、架構圖裡元件的遠近，讀者也可能當成真的。列出讀者要用這張圖做的決定，逐一檢查圖上的長短、大小、遠近有沒有跟實際相反。Guo 的轉乘站例子也提醒：同一件事畫成一個點或兩個點加一條線，讀者會覺得難易不同。
2. **「大家說好看」只是一種資料，要另外測使用。** 評分、按讚、主管點頭、自稱專家說好，都量不到讀者用了之後做得對不對。

今晚就能做的事：拿你正在改的一張圖，寫三題有標準答案的任務（例如「從 A 到 B 最快要在哪裡轉」「哪個步驟最花時間」）。找六位沒看過這張圖的人，三位用新版、三位用舊版，記下他們花的時間、答對沒有。最後才讓每個人看兩版，問比較喜歡哪一版。如果最受喜歡的那版答錯比較多，就把那兩個結果都寫進改版說明，讓做決定的人看到不只是投票結果。

## 自我檢查

**情境一：** 你設計公司內部系統的服務架構圖。為了版面整齊，把呼叫最頻繁的兩個服務畫在圖的兩端，中間繞了一條長線。同事看了說「很清楚」。

<details>
<summary>參考答案</summary>

「很清楚」是評分，不是使用結果。讀者可能把圖上的遠近當成關係的親疏或呼叫的成本，就像倫敦乘客把地圖距離當成車程。請兩三位不熟這個系統的人回答「哪兩個服務之間的流量最大」，看他們會不會選錯；選錯就把那兩個服務畫近，或在線上標出呼叫量。

</details>

**情境二：** 主管說：「設計部投票，八成的人選 B 版首頁資訊圖，就用 B。」

<details>
<summary>參考答案</summary>

投票量的是偏好，Roberts 的研究顯示偏好跟使用表現常常對不上，自稱懂設計的人也一樣。投票結果可以留著，但另外找幾位目標讀者分成兩組，一組用 A、一組用 B，完成同樣兩三個任務（找到某個數字、說出結論），比較答對率與時間。如果 B 版也比較好用，那就放心用；如果不是，把兩個結果一起交給主管決定。

</details>

**情境三：** 你在簡報裡寫：「紐約地鐵圖 1979 年改回地理圖，證明示意圖不適合方格狀的城市。」

<details>
<summary>參考答案</summary>

這是流傳的說法，Lloyd 翻 MTA 內部檔案的結果是：撤換起因於 MTA 主席換成行銷主管、成立地圖委員會，委員會主席本來就想做地理圖，沒有使用測試證明示意圖不適合紐約。2011 年 MTA 又用 Vignelli 風格做停駛公告圖，因為任務變了。引用「某張圖被撤回」當設計失敗的證據前，先查是誰、為了什麼撤。

</details>

## 參考資料

- Guo, Z. (2011). [Mind the map! The impact of transit maps on path choice in public transit](https://doi.org/10.1016/j.tra.2011.04.001). *Transportation Research Part A*, 45(7), 625–639. [作者預印本](https://wagner.nyu.edu/files/faculty/publications/Mind_the_Map_Guo_Zhan_2010.pdf)
- Roberts, M. J. (2023). [Objective and Subjective Methods for Evaluating the Usability of Schematic Maps: The Case Against Informal Expert Assessments](https://doi.org/10.1080/00087041.2023.2246742). *The Cartographic Journal*. [Essex 典藏全文](https://repository.essex.ac.uk/37720/)
- Roberts, M. J., Ng, D., & Baruela, C. (2025). [Using Forced-Journey Choice Methodology to Investigate the Usability of Octolinear Versus Concentric Circles Transit Maps](https://tubemapcentral.com/writing/academicfiles/Roberts_etal_route-choice_SMW2025_2025.pdf). Schematic Mapping Workshop 2025.
- Roberts, M. J. (2025). [Concentric Circles Maps Twelve Years On](https://tubemapcentral.com/writing/academicfiles/Roberts_circlesoverview_SMW2025_2025.pdf). Schematic Mapping Workshop 2025.
- Lloyd, P. B. (2018). [Diagrammatic Maps of the New York Subway: an Historical Perspective](https://www.cs.kent.ac.uk/projects/metromap/papers/Diagrams2018-paper104.pdf). Diagrams 2018.
- 大串智美、金尚泰（2012）。[路線図形状が経路選択に与える影響について：東京の地下鉄を対象とした研究](https://www.jstage.jst.go.jp/article/jssd/59/0/59_92/_pdf)。日本デザイン学会研究発表大会概要集 59。
- Zheng, M.-C., & Liu, Y.-W. (2021). [Effect of Compositions of MRT System Route Maps on Cognitive Mapping](https://www.mdpi.com/2220-9964/10/8/569). *ISPRS International Journal of Geo-Information*, 10(8), 569.
- TfL Corporate Archives. [Research Guide No 24: Harry Beck](https://tfl.gov.uk/api/document/researchguide24harrybeck.pdf?id=b93d0139-ded9-427b-b45c-74ac12fc04a6&type=document)（2024）。
- TfL. [FOI-2341-1617: List of pocket tube maps](https://tfl.gov.uk/corporate/transparency/freedom-of-information/foi-request-detail?referenceId=FOI-2341-1617)（2017）。
- London Transport Museum. [Pocket Underground map, by Henry C Beck, January 1933](https://www.ltmuseum.co.uk/collections/collections-online/maps/item/1999-321)。
- 首爾特別市。[40년 만에 바뀌는 '서울 지하철 노선도' 최종 발표](https://mediahub.seoul.go.kr/archives/2009879)（2023-12）；[서울 지하철 노선도 디자인 개발](https://news.seoul.go.kr/culture/archives/522224)（2026-10 修訂）。
- unwire.hk。[港鐵車廂新電子路線圖 網民惡評難辨方向](https://unwire.hk/2026/06/30/mtr-dynamic-route-map-controversy/life-tech/smartcity/)（2026-06-30）；[港鐵電子路綫圖靜靜「變返」舊版](https://unwire.hk/2026/09/11/mtr-route-map-restored/life-tech/smartcity/)（2026-09-11）。
- 臺北捷運公司。[北捷營運以來最大規模1萬5千餘面指標更新啟動](https://168.motc.gov.tw/theme/news/post/1906121101012)（2014-11-24，交通部 168 交通安全入口網轉載）。
- Taipei City Government. [TRTC Unveils Adjustments in Labeling of MRT Stations](https://english.tfam.gov.taipei/News_Content.aspx?n=C70A8C69F16C23CF&s=E5B8868538274E2E&sms=DFFA119D1FD5602C)（2016-04-12）。
- 自由時報。[北捷要花3千萬 路線標改英文遭批](https://news.ltn.com.tw/news/local/paper/979073)（2016-04-14）。
- 臺北市政府（臺北捷運公司）。[施政報告（資料截至 2017-08-31）](https://www-ws.gov.taipei/Download.ashx?n=Nzk3MTcxMTI4NzEucGRm&u=LzAwMS9VcGxvYWQvNDA1L3JlbGZpbGUvMjAxODYvNzM1MzkwMC83OTcxNzExMjg3MS5wZGY%3D)。
- 臺北市政府捷運工程局。[捷運工程叢書 2：捷運車站規劃與設計實務，頁 109](https://ebook.dorts.gov.taipei/ebook/no2/files/basic-html/page109.html)。
