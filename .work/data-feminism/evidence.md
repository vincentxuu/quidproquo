# evidence：infographic-data-feminism（order 70）

讀取管道：PubPub 開放取用版 https://data-feminism.mitpress.mit.edu/（CC BY 4.0）。curl、r.jina.ai、direct.mit.edu 直連都被 Cloudflare 擋（403／challenge），改用 Groundlane MCP web_fetch（browser engine 通過 challenge）讀各章。日期 2026-12-14。

## Introduction: Why Data Science Needs Feminism（https://data-feminism.mitpress.mit.edu/pub/frfa9szd ，release 6，全文讀完 50,132 字元）
- 開場：Christine Darden 1967 進 NASA Langley；男性同學歷進工程職、女性進 computing pool。主管回「Well, nobody's ever complained ... The women seem to be happy doing that」。
- Gloria Champine（Equal Opportunity Office）把性別與職級統計畫成長條圖給處長，處長 "shocked at the disparity"，Darden 升職。作者：「Champine likely recognized ... that she would need the bar chart to be believed.」→ 制度不信任親身經驗，要資料才被相信。
- 定義：data feminism = "a way of thinking about data, both their uses and their limits, that is informed by direct experience, by a commitment to action, and by intersectional feminist thought."
- 「before there are data, there are people ... There are also, always, people who go uncounted—for better or for worse.」
- 作者自述立場：two straight, white women based in the US ... middle-class and cisgender.
- PredPol：歷史犯罪資料 → 預測重複過去偏差；"Should this system exist? ... In the case of PredPol, the answer is a resounding no."
- data 一詞 17 世紀中出現，「whose information needs to become data before it can be considered as fact」
- 七原則原文：1 Examine power 2 Challenge power 3 Elevate emotion and embodiment 4 Rethink binaries and hierarchies 5 Embrace pluralism 6 Consider context 7 Make labor visible（逐條定義已抄）。
- 專案可以在 content／form／process 三方面是女性主義的。
- data feminism isn't only about women / only for women / only about gender；"is about power—about who has it and who doesn't"。
- 例：The Pudding〈Film Dialogue from 2,000 Screenplays〉（Anderson & Daniels 2017）被列為資料科學例子。

## Ch3 On Rational, Scientific, Objective Viewpoints...（原則 3 Elevate emotion and embodiment；https://data-feminism.mitpress.mit.edu/pub/5evfe9yd ，release 5，全文讀完 59,763 字元）
- Periscopic〈US Gun Deaths〉（2013 年美國槍擊死亡）：每人一條弧線，「Alexander Lipkins, killed at 29」「Could have lived to be 93」；結尾 11,419 people killed, 502,025 stolen years。對照 Washington Post〈The Era of 'Active Shooters'〉長條圖。
- Cairo 的疑慮原句：「Is it clear to a general audience that what they see is the work of professionals who actively shape data to support a cause, and not the product of automated processes?」
- Amare & Manning plain style 引文；Porter "Quantification is a technology of distance"；Guardian 2013 "Clarity without persuasion"。
- Haraway "the god trick of seeing everything from nowhere"；partial perspective；feminist objectivity；Harding strong objectivity／standpoint；Alcoff positionality。
- Tufte data-ink ratio 被列為 god trick 寫進最佳實務的主因；Zer-Aviv "the unempathetic art"。
- 理性／情緒二分被稱為 gendered（master stereotype）。
- NYT 2012 年 9 月就業報告兩張圖（民主黨視角折線「The rate has fallen more than 2 points since its recent peak」＋向下箭頭；共和黨視角面積圖「The rate was above 8 percent for 43 months」＋8% 參考線）；Stray："The constraints of truth leave a very wide space for interpretation."
- Hullman & Diakopoulos 2011 visualization rhetoric／framing effects／provenance rhetoric（註明資料來源也是建立信任的修辭）。
- Kennedy 等人（2016, ICS）四個慣例讓圖看起來客觀：二維視角、乾淨版面、幾何形狀與線、底部標資料來源。
- Data Visceralization（Kelly Dobson, RISD 2010）；WHO 253 million 視障；Hamraie deep mapping。
- A Sort of Joy（Elevator Repair Service × Office of Creative Research，MoMA 123,951 件作品 metadata）：男聲依名字作品數唸 John、Robert、David…，超過三分鐘才出現 Mary；反 Shneiderman "Overview first, zoom and filter, then details-on-demand"。"We feel the gender differential, rather than see it."
- Guerrilla Girls 1989〈Do Women Have to Be Naked to Get into the Met. Museum?〉：Less than 5% of artists in Modern Art sections are women, 85% of nudes are female；看板公司以 "wasn't clear enough" 拒登。
- 不確定性：「Scientific researchers are now proving by experiment ... help people grasp and learn more from data-driven arguments, as well as remember them more fully.」（註 42，見下）；NYT 2016 大選電子票數漸層帶；jittering needle，讀者罵 "irresponsible"，Aisch 辯護；作者判定是 best practice，讀者不滿「probably had less to do with the ethics ... more to do with the outcome」。
- 〈Don't Never Do a God Trick〉："context is queen ... it is never a good idea to say 'never' in design." Viégas overview "superpower"。
- Margaret Pearce〈Coming Home to Indigenous Place Names in Canada〉2017：十五個月蒐集地名；比照 Natural Resources Canada 地圖同尺寸、摺法、比例、投影；1:5,000,000 不精確定位以保護地點；"The place names aren't datasets..."；每次轉載都回頭徵求社群同意。
- 結論：Bardzell 先看邊緣；"Rather than making universal rules and ratios (think: data-ink)..."；Collins "neither ethics nor emotions are subordinated to reason"。

## Ch4 "What Gets Counted Counts"（原則 4 Rethink binaries and hierarchies；https://data-feminism.mitpress.mit.edu/pub/h1w0nbqp ，release 3，全文讀完 63,600 字元）
- Maria Munir 註冊表單只能選 male/female；Munir 原話：「If you refuse to register non-binary people ... you do not have the right to turn around and say that there are not enough of us to warrant change.」
- Joni Seager "What gets counted counts"；Women's Atlas 第 5 版（2018）。
- Oakley：沒有量化研究「it is difficult to distinguish between personal experience and collective oppression」。
- Facebook 2014 年開放 50 多種性別選項，2015 年改自由填寫；Bivens 研究：底層仍歸成 male/female 供廣告主使用。
- 資料一定要分類：Bowker & Star《Sorting Things Out》；2000 年人口普查開放多選種族的爭議。
- 2020 人口普查公民身分題 → 作者命名 *paradox of exposure*：「the double bind that places those who stand to significantly gain from being counted in the most danger from that same counting (or classifying) act.」
- TSA 毫米波掃描機：操作員目測選男／女，載入對應身體輪廓，不符就 risk alert（Costanza-Chock 2018）。
- The Pudding 2018 口袋研究：女性牛仔褲前口袋短 48%、窄 6.5%，只有 40% 放得下手機。
- 2018 Stanford 研究：七點性別光譜，超過三分之二的受試者選在中間。
- Public Health England Positive Voices 兩題式性別問卷（含 Prefer not to say）。
- 但作者說「Should all future gender data collection use this model? Not necessarily」：被看見＝被權力看見；少數人在大資料集中也可能被認出；最合倫理的選擇可能是不收、選填、甚至保留二元（FollowBias 例）。
- 視覺化設計者通常不控制資料蒐集，只能 "hack" from within：Telegraph 2018〈Born Equal. Treated Unequally〉不用粉藍，改用婦女參政運動的紫／綠；Lyness：「Against white, purple registers with far greater contrast ... a fairly simple method of bringing them back into focus」。FTSE 100 CEO 只有 6 位女性。
- 作者批評 Telegraph 可再進一步：說明沒有非二元資料。Guardian 2018〈Does the New Congress Reflect You?〉選 trans + nonbinary → 全灰地圖「0 people in Congress are like you」；「The absence of data becomes an important takeaway」。
- Amanda Montañez（Scientific American 2017）〈Beyond XX and XY〉，與 Pitch Interactive；「Visualization is often thought of as a way to reduce complexity, but here it operates in the reverse」。
- Refusing data：Facebook real name policy（Haimson & Hoffman）誤標原住民名字；「sometimes the most ethical thing to do is to help people be obscure, hidden, and invisible」；consent。
- Colored Conventions Project：下載語料要承諾原則；MoU 要求每介紹一位男性代表就介紹一位相關女性。
- 作者自己的稽核：appendix Our Values and Our Metrics；研究助理 Isabel Carter 兩階段稽核引用；公開彙總、不公開細項；草稿公開同儕審閱。

## Ch1 The Power Chapter（原則 1；https://data-feminism.mitpress.mit.edu/pub/vi8obxh7 ，release 4；前 21,443 字元逐段讀，其餘以關鍵字段落讀：privilege hazard、Buolamwini、Onuoha、結論）
- Serena Williams 2017 生產併發症；CDC：Black women over 3 times more likely to die；USA Today 2018 發現沒有全國懷孕併發症追蹤系統；CDC Callaghan "What we choose to measure is a statement of what we value in health"。
- Collins matrix of domination 四領域：structural、disciplinary、hegemonic、interpersonal（表 1.1）。
- who questions：who does the work / who benefits / whose priorities。
- privilege hazard 定義：「the ignorance of being on top」；BLS 2018 只有 26% 電腦與數學職業是女性。
- Buolamwini 戴白色面具才被偵測。
- Onuoha〈The Library of Missing Datasets〉2016：檔案櫃裡空資料夾。
- ProPublica 群眾外包找 2016 年死於生產的 700–900 名女性，到 2019 只找到 140 名。
- 「OPP: other people's problems」與同事「I'll show it to my female graduate students」軼事。

## Ch2 Collect, Analyze, Imagine, Teach（原則 2；https://data-feminism.mitpress.mit.edu/pub/ei7cogfn ，release 4；以關鍵字段落讀；第二次 question 抓取時 Cloudflare challenge 失敗 UPSTREAM_ERROR）
- DGEI 1971〈Where Commuters Run Over Black Children on the Pointes-Downtown Track〉：一個街角六個月內六名黑人孩童被白人駕駛撞死；Gwendolyn Warren 領導。
- 對照 1939 Detroit〈Residential Security Map〉（redlining）：同樣是俯視、圖例、塗色。
- DGEI 三點：自己蒐集 counterdata、刻意量化結構壓迫、由社區居民在黑人女性領導下製作。
- ProPublica COMPAS：一萬名被告、黑人被告高暴力再犯分數的可能性高 77%。
- Institute：要求學者回饋社區，開免學分費的大學課。

## Ch6 The Numbers Don't Speak for Themselves（原則 6 Consider context；https://data-feminism.mitpress.mit.edu/pub/czq9dfs5 ，release 3；以關鍵字段落讀）
- FiveThirtyEight 用 GDELT 寫奈及利亞綁架；Erin Simpson：649 起綁架其實是 649 則新聞。
- Clery Act（1990）：Emerson 學生比對 Clery 申報與匿名校園調查；BU 調查 18% vs Clery 0.04%；申報多的學校常是支援資源多的學校。
- data setting（Loukissas）。
- Communicating context：Kaba 等人 NYC 監獄研究（45,000 多名初次入監者）；三版標題：〈Mental Health in Jail〉→〈Racism in Jail: People of Color Less Likely to Get Mental Health Diagnosis〉→〈Racism in Jail: White People Get More Mental Health Services〉（圖 6.7 圖上字為 "White people get more mental health diagnoses"）；第二版的問題是 deficit narrative 與暗示種族只是有色人種的事；inmates 一詞去人性化。
- 結論：「the numbers should not speak for themselves in charts any more than they should in spreadsheets」；"until we fund context..."

## Ch5 Unicorns, Janitors...（原則 5 Embrace pluralism；https://data-feminism.mitpress.mit.edu/pub/2wu7aft8 ，關鍵字段落讀）
- Anti-Eviction Mapping Project（2013 起）；Tech Bus Stop Eviction Map：69% no-fault evictions 在科技公司通勤巴士站四個街區內；Narratives of Displacement；"data for co-liberation"。

## Ch7 Show Your Work（原則 7 Make labor visible；https://data-feminism.mitpress.mit.edu/pub/0vgzaln4 ，關鍵字段落讀）
- Crawford & Joler〈Anatomy of an AI System〉；Atlas of Caregiving；"Who is credited on each project? Whose work has been 'screened out'?"

## Conclusion: Now Let's Multiply（https://data-feminism.mitpress.mit.edu/pub/a1ao95xs ，關鍵字段落讀）
- Google walkout 2018-11-01；七原則來自交織性女性主義；「we welcome the notion that there are many other possible starting points」；結尾「So now let's multiply.」

## 其他版本
- PubPub 各章有西班牙文（DataGénero 譯）與波斯文翻譯（ch3 頁面 Connections 可見）；授權 CC BY 4.0（ch3 頁面 License 欄）。未找到繁中譯本（未查證，正文不提）。

## 後續研究與評論
- Boy et al. 2017 CHI〈Showing People Behind Data〉（http://visualizingrights.org/pdf/showing-people-behind-data.pdf ，curl＋pdftotext 全文 9,997 字）：七個實驗、MTurk、每組 50 人；"Contrary to our expectations, we consistently find that anthropomorphized data graphics and standard charts have very similar effects on empathy and prosocial behavior." "for HR narratives, anthropographics are neither truly beneficial, nor detrimental."
- Morais et al. 2021 CHI〈Can Anthropographics Promote Prosociality?〉：ACM／HAL PDF 被擋（403、Anubis challenge），讀作者官方配套網站 https://anthropographics.github.io （摘要全文、兩個預註冊實驗）："the anthropographic had, at best, a small effect on money allocation"。樣本數 N=788 見研究筆記 seg-B（firecrawl 取 ACM PDF），正文不寫數字。
- Dhawka, He & Willett 2022 VIS4Good〈Representing Marginalized Populations: Challenges in Anthropographics〉（arXiv 2210.02660，pdftotext 全文）：三個問題 homogeneous depictions、marginalization as inclusion criteria、insufficiently contextualizing；製作者少有來自被呈現群體。
- Tacheva 2022 Big Data & Society〈Taking a critical look at the critical turn in data science〉（全文讀）：Western feminist lens limits；七原則像在找「本質」（比照 écriture féminine 的 essentialism 批評）；「diversifying the data science workforce ... may not be sufficient」；沒追究資本主義與殖民；data scientist 求準 vs 女性主義求正義。
- Garbee 2020 Issues in Science and Technology〈Doing the Work〉（全文讀）：「part literature review, part manifesto, part call to action」；讚自我揭露與附錄；疑問「who this book was for」，懷疑能否說服懷疑者「I'm afraid it isn't a copy of Data Feminism」。
- Memria 部落格書評 2024（全文讀）：對「情緒、身體」被寫成較「女性」的思考方式「sat uneasily with me」。註：書本身說理性／情緒二分是 false binary，評者讀成仍在複製刻板印象；正文寫成「有讀者認為」。
- Klein & D'Ignazio 2024 FAccT〈Data Feminism for AI〉（arXiv 2405.01286，讀摘要、§1–2、§5–6）：七原則延伸到 AI，提出兩個可能的新原則：environmental impact 與 consent（FRIES；queer, collective, interdependent consent）；美國墮胎權推翻後個人資料成為法律武器。
- 沒讀到 TRAUE（CUNY）書評：captcha 403（Groundlane render never 也 403）。只用其搜尋摘要的方法論批評 → 正文不用。
- 註 42（書稱「Scientific researchers are now proving by experiment ...」）：PubPub 註腳是彈出框，web_fetch 全文抽取沒抓到註腳內容；正文只寫書的主張，對照系列已上線的 Bateman、Borkin、機率圖三篇。

## 系列站內連結核對
- 前一篇 69 korea-routes-health-code 的三個檢查（列對應地點、自己反推一次、色碼附依據）→ 本篇只連結、不重述細節。
- 60 bateman-useful-junk、2 borkin-memorability、46 countable-probability（HOPs）、24 conclusion-titles、31 accessibility-beyond-alt、23 color-decisions、108 disappearing-graphics-teams（Periscopic 2025-03 結束營業）都在 written-posts.txt。
