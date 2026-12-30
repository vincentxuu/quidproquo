---
title: "Did Zongchai and the Mask Maps Work? Likes, Shares, Panic Buying, and Understanding in Taiwan's 2020 Pandemic Graphics"
date: 2026-12-10
category: design
type: deep-dive
tags: [infographic, visualization, reading-guide, taiwan, communication, health]
lang: en
series:
  name: "Infographic Design"
  order: 68
tldr: "Among 925 COVID posts on Taiwan's health ministry Facebook page, posts with animal images (mostly the shiba inu Zongchai) got significantly more likes than plain-text posts, but no more shares. Areas that used the mask map more saw less panic buying, but only in areas with high college-graduation rates. No study has directly measured whether the cute graphics helped people understand anything. Before making a health graphic or data map, write down whether you want likes, understanding, or behavior, then pick the matching measure."
description: "Three icons of Taiwan's 2020 pandemic communication: the health ministry's shiba inu Zongchai, the mask maps built after name-based mask rationing, and Audrey Tang's 'humor over rumor.' A dated reconstruction of the two weeks in February 2020, then the evidence for each: likes versus shares in Lien & Wu 2021, the panic-buying analysis and education gap in Shibuya et al. 2022, an eye-tracking study of an anime-style Taiwan CDC campaign, a 2022 content analysis of Omicron-era graphics, and how pharmacy queue tickets made the map numbers wrong."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-taiwan-2020-pandemic-graphics)

In February 2020, Taiwan produced two kinds of pandemic communication that the rest of the world later held up as models. One was Zongchai (總柴), a shiba inu on the Ministry of Health and Welfare's Facebook page: photos of a staff member's own dog paired with reminders to wash your hands and keep your distance. The other was the mask map. When masks moved to name-based rationing, the National Health Insurance Administration (NHIA) opened every pharmacy's live stock count, and civic programmers built more than a hundred lookup apps within weeks, most of them with a map.

Audrey Tang has retold this story on international stages many times. In a February 2026 talk on Taiwan's international participation, she said the shiba meme's humor "[pre-bunked the tension and polarization around mask use](https://archive.tw/speech/635015)", defusing the mask dispute before it turned into a fight. She calls the approach "humor over rumor." The mask map, meanwhile, became a showcase for open data plus civic tech.

How much evidence backs these claims, and what does the evidence actually measure? Below, I first lay out what happened during those two weeks, date by date. Then I go through the studies one at a time: did they measure likes, shares, purchases, or whether readers understood? By the end you should be able to tell apart four kinds of outcome (engagement, attitude, understanding, behavior) and what each takes to show. And the next time you make a cute graphic, you'll ask one question first: will this dog pull the reader's eye away from the point?

## Two weeks in February 2020: from a convenience-store map to a pharmacy map

The mask map did not start with the government and get picked up by citizens. It went the other way round.

**Sunday, February 2.** Howard Wu (吳展瑋), a software engineer in Tainan, launched a crowdsourced "convenience store mask status" map. People could report mask stock at more than ten thousand convenience stores: red for sold out, yellow for low, green for plenty. In an [interview with CommonWealth's Future City](https://futurecity.cw.com.tw/article/1239) (in Chinese), he said the trigger was watching family chat groups forward "this store is sold out, that one just got a delivery." Within six hours the map passed 500,000 clicks, and the Google Maps API bill came to about US$20,000 (Google later waived it).

**February 3.** The Central Epidemic Command Center [announced name-based mask rationing](https://www.cdc.gov.tw/Bulletin/Detail/4SQmkbT4pXkirVMKhzySKA?typeid=9) (in Chinese). Convenience stores would stop selling masks the next day; instead, NHIA-contracted pharmacies would sell them, two per National Health Insurance card every seven days, on alternate days by the last digit of your ID number. Howard's map lived less than 60 hours.

**February 4.** Audrey Tang announced in the g0v civic-tech Slack that pharmacies had agreed to release live stock data. That evening, Kiang (江明宗), also in Tainan, opened the GitHub project for the [Pharmacy Mask Map](https://github.com/kiang/pharmacies).

**February 6.** Rationing began. The NHIA's [mask control system](https://covid19.mohw.gov.tw/en/cp-4868-53923-206.html) went live, and each pharmacy's stock was published on the government open data platform. In his [post-launch notes](https://k.olc.tw/2020/02/%e8%97%a5%e5%b1%80%e5%8f%a3%e7%bd%a9%e6%8e%a1%e8%b3%bc%e5%9c%b0%e5%9c%96%e4%b8%8a%e7%b7%9a%e5%be%8c%e8%a8%98/) (in Chinese), Kiang wrote that his map had more than 420,000 visitors that day. The g0v community collected the apps people built in a shared [mask supply information page](https://g0v.hackmd.io/@kiang/mask-info) (in Chinese).

**February 11 and 15.** The NHIA issued two press releases about the same problem: the numbers on the maps didn't match what people found at the pharmacy (more on this below).

```diagram
title: How the mask maps changed over two weeks in February 2020
desc: February 2, a civic convenience-store mask map launches; February 3, rationing is announced and convenience stores stop selling the next day; February 6, rationing starts, pharmacy stock data is opened, and a civic pharmacy map gets over 420,000 visitors that day; February 11, the NHIA lets pharmacies enter selling hours; February 15, the NHIA acknowledges that queue tickets make map numbers differ from reality.
caption: Dates from Central Epidemic Command Center and NHIA press releases, the CommonWealth interview, and Kiang's own notes.
---
<svg viewBox="0 0 780 276">
  <path class="dg-axis" d="M36 124H744"/>
  <path class="dg-axis" d="M60 124V130M160 124V130M260 124V130M360 124V130M460 124V130M560 124V130M660 124V130"/>
  <text class="dg-small" x="60" y="144" text-anchor="middle" dominant-baseline="central">2</text>
  <text class="dg-small" x="160" y="144" text-anchor="middle" dominant-baseline="central">4</text>
  <text class="dg-small" x="260" y="144" text-anchor="middle" dominant-baseline="central">6</text>
  <text class="dg-small" x="360" y="144" text-anchor="middle" dominant-baseline="central">8</text>
  <text class="dg-small" x="460" y="144" text-anchor="middle" dominant-baseline="central">10</text>
  <text class="dg-small" x="560" y="144" text-anchor="middle" dominant-baseline="central">12</text>
  <text class="dg-small" x="660" y="144" text-anchor="middle" dominant-baseline="central">14</text>
  <text class="dg-small" x="752" y="124" dominant-baseline="central">Feb</text>
  <rect class="dg-band" x="60" y="236" width="100" height="24"/>
  <text class="dg-small" x="110" y="248" text-anchor="middle" dominant-baseline="central">Store map</text>
  <rect class="dg-band dg-band--accent" x="260" y="236" width="460" height="24"/>
  <text class="dg-small" x="490" y="248" text-anchor="middle" dominant-baseline="central">Pharmacy rationing + open stock data</text>
  <g>
    <line class="dg-rule" x1="60" y1="76" x2="60" y2="118"/>
    <circle class="dg-dot" cx="60" cy="124" r="4"/>
    <text class="dg-label" x="60" y="40" text-anchor="middle" dominant-baseline="central">Store map</text>
    <text class="dg-sub" x="60" y="62" text-anchor="middle" dominant-baseline="central">crowdsourced</text>
  </g>
  <g>
    <line class="dg-rule" x1="110" y1="130" x2="110" y2="172"/>
    <circle class="dg-dot" cx="110" cy="124" r="4"/>
    <text class="dg-label" x="110" y="186" text-anchor="middle" dominant-baseline="central">Rationing set</text>
    <text class="dg-sub" x="110" y="208" text-anchor="middle" dominant-baseline="central">stores stop next day</text>
  </g>
  <g>
    <line class="dg-rule" x1="260" y1="76" x2="260" y2="118"/>
    <circle class="dg-dot dg-dot--accent" cx="260" cy="124" r="6"/>
    <text class="dg-label" x="260" y="40" text-anchor="middle" dominant-baseline="central">Rationing starts</text>
    <text class="dg-sub" x="260" y="62" text-anchor="middle" dominant-baseline="central">stock data opened</text>
  </g>
  <g>
    <line class="dg-rule" x1="510" y1="130" x2="510" y2="172"/>
    <circle class="dg-dot" cx="510" cy="124" r="4"/>
    <text class="dg-label" x="510" y="186" text-anchor="middle" dominant-baseline="central">Selling hours</text>
    <text class="dg-sub" x="510" y="208" text-anchor="middle" dominant-baseline="central">pharmacies enter</text>
  </g>
  <g>
    <line class="dg-rule" x1="710" y1="76" x2="710" y2="118"/>
    <circle class="dg-dot dg-dot--accent" cx="710" cy="124" r="6"/>
    <text class="dg-label" x="700" y="40" text-anchor="middle" dominant-baseline="central">Mismatch admitted</text>
    <text class="dg-sub" x="700" y="62" text-anchor="middle" dominant-baseline="central">queue tickets</text>
  </g>
</svg>
```

Zongchai appeared at about the same time. In early February the ministry's Facebook page posted a [shiba demonstrating "when to wash your hands"](https://www.cna.com.tw/news/ahel/202002050176.aspx) (in Chinese); when the Central News Agency covered it on February 5, two such shiba posts had drawn 3,000 to 5,000 likes each. In April, SET News [reported](https://www.setn.com/news/725592) (in Chinese) that the dog belonged to the page's social media editor, and that the name is a pun on "CEO" (總裁). A ministry aide told Storm Media the editor used his own pet [because it was "less of a copyright problem"](https://www.storm.mg/article/2496529) (in Chinese). June 7 was the command center's last daily press briefing. Afterward it played a short clip of Health Minister Chen Shih-chung [holding Zongchai](https://www.cna.com.tw/news/ahel/202006070126.aspx) (in Chinese), and viewers learned the dog was real, not a plush toy.

## Likes differed; shares did not

The evidence most often cited for Zongchai is Lien and Wu's 2021 paper in *Global Health Promotion*, ["Affective communication"](https://pmc.ncbi.nlm.nih.gov/articles/PMC8127018/). The authors collected the ministry's Facebook posts from December 2019 to May 2020 and picked out the 925 about COVID-19. They coded each by content and image format, then compared average likes and shares across categories.

The image formats broke down like this: 44% plain-text cards, 28.5% with animal images (263 of those 264 posts featured a shiba inu), and the rest photos, comics, and videos.

The results split in two:

- **Likes**: average likes differed significantly across formats. Photos (for example, of frontline medical staff and officials) did best, and animal posts got significantly more likes than plain text, roughly 11,000 versus 7,000 on average.
- **Shares**: no difference across formats. The p-value in the paper's Table 4 is 0.81, meaning that even if every format's average share count were actually the same, a gap this size would easily turn up by chance. So you can't say any format got shared more.

Yet the same paper's discussion says: "COVID-19 posts containing text paired with images of cute dogs were more likely to be liked and shared." The second half of that sentence isn't supported by the paper's own table.

More important is what was measured. This study has likes and shares, nothing else. The authors' own limitations section notes that likes and shares only estimate how far a message spread; who actually received it needs separate study, and comments weren't analyzed. Whether readers remembered when to wash their hands, or actually did it, this data can't say. It's also observational: shiba posts and plain-text cards differed in topic and timing, so the gap in likes can't all be credited to the dog.

## The mask map reduced panic buying, but only in high-graduation areas

The behavioral evidence for the mask map comes from Shibuya et al.'s 2022 paper in *Scientific Reports*, ["Do open data impact citizens' behavior?"](https://pmc.ncbi.nlm.nih.gov/articles/PMC9584957/). The authors write that until then, the mask map's success had been described only in news coverage, never tested scientifically.

They couldn't go back to the worst of the February rush, so they picked a different moment: **April 9, when the government raised the purchase limit**. From that day, the number of masks sold across Taiwan jumped. The study compared daily masks sold per household at 1,658 pharmacies, from about two weeks before the change to a week after. Google Analytics traffic from the mask map split 55 districts into "high map use" and "low or no map use."

Overall, high-use districts sold about two fewer masks per household per day after the limit was raised. The authors treated the extra buying right after the limit was raised as panic buying; high-use districts bought less extra, so they read this as less panic buying. The study looked at sales, not at why people bought.

Break it down further and the picture changes. The study called districts in the top quarter of its sample by college-graduation rate "higher-education areas" and the rest "lower-education areas":

- In higher-education areas, places with more map use still saw less buying.
- In lower-education areas, the map showed no detectable effect.
- The study used two thresholds to define "high map use". With a different method (matching similar districts first, then comparing), the all-pharmacy effect was no longer significant under one of the two thresholds; only the higher-education effect held.

The authors' own conclusion: "such open-data-based countermeasures did not equally impact every citizen," and the difference was mainly about education. They offer two possible reasons. Better-educated residents could more often work from home and had less reason to rush. Or they were more used to making decisions with digital tools. This data can't tell which.

Two more limits worth knowing. First, it looks at district averages; it doesn't know who used the map or who bought masks. Second, the paper's case description says the pharmacy map it studied was built by Howard Wu and Audrey Tang. The GitHub history and Kiang's own posts show the pharmacy map was Kiang's; Howard built the earlier convenience-store map. The data (traffic logs supplied by Goodideas Studio) isn't affected, but don't repeat that line when citing the paper.

## The numbers on the map, read as something else

The mask map also had an "understanding" problem that gets less attention, and there's a first-hand record of it.

In his [post-launch notes](https://k.olc.tw/2020/02/%e8%97%a5%e5%b1%80%e5%8f%a3%e7%bd%a9%e6%8e%a1%e8%b3%bc%e5%9c%b0%e5%9c%96%e4%b8%8a%e7%b7%9a%e5%be%8c%e8%a8%98/), Kiang recorded what happened on February 6. From noon, people started reporting that the map was wrong: it showed stock, but the pharmacy had a "sold out" sign up. Many pharmacies handed out numbered queue tickets first. Once the tickets were gone, the masks were effectively sold, but nothing had been rung up, so the system's stock count didn't drop. The map faithfully showed the data, and readers read "stock in the system" as "I can still buy one if I go now."

The same morning had another case. Hospitals showed up in the data, and Kiang added them to the map. An hour later a hospital messaged him: those masks were for medical use, not for sale, and the map was sending crowds to the hospital to buy them. He removed the hospitals at once.

The fixes that followed were all about "what does this number mean":

- The g0v shared page asked every app to add notes on screen: some pharmacies use queue tickets and the system can't show how many have been issued; online counts are for reference only.
- On [February 11](https://mohw.gov.tw/cp-16-51480-1.html) (in Chinese), the NHIA let pharmacies enter their selling hours in the system and published them for civic maps.
- On [February 15](https://mohw.gov.tw/fp-16-51535-1.html) (in Chinese), an NHIA press release stated outright that the number of queue tickets "cannot currently be shown," so some counts would differ from reality.

None of this measures an effect, but it shows one thing. However fast and good-looking a data map is, readers bring their own question to it. They wanted to know "can I get one if I go now?" The map answered "how many are left in the system?" Most of the time those answers match. They split exactly when the lines are longest.

Maps weren't the only format either. A Taipei Veterans General Hospital team [surveyed 110 mask lookup apps as of mid-March](https://pmc.ncbi.nlm.nih.gov/articles/PMC7199767/): 43% were map-only, 37% table-only, and most of the rest had both; counting those, about six in ten had a map. There were also two voice interfaces and one AR app. Two-thirds were built by individuals. And when Kiang asked a pharmacist he knew the next day, the pharmacist said most people in the queue were older; some younger customers did say they'd seen stock online.

## Did the cute graphics help people understand? No direct study

Whether Zongchai helped people understand anything about disease prevention has not been measured. The closest evidence comes from a different campaign, and it isn't encouraging.

Amy Catherine Leach's 2022 master's thesis at Taipei Medical University, ["Comparing the effectiveness of written and visual materials for infectious disease education among Taiwanese university students"](http://libir.tmu.edu.tw/handle/987654321/62384), tested a Taiwan CDC campaign that drew infectious diseases as anime magazine cover stars. University students saw either the anime-style images, ordinary CDC images, or plain text. They took a knowledge and attitude questionnaire before and after, while an eye tracker recorded their gaze. According to the abstract:

- Anime-style viewers gained less knowledge, and felt more worried about catching the disease.
- They looked at their images longer, but spent most of that time on the accompanying text, not the picture.
- Most first fixations landed on the faces of the disease characters; this didn't happen with the ordinary images.

The full thesis isn't public, so the sample size and effect sizes aren't available. Nor is it Zongchai: the anime covers turn viruses into characters, while Zongchai is a real dog photo with text. But what it saw points the same way as the series' earlier discussion of irrelevant illustrations: first glances landed on the character's face, and knowledge rose less. The abstract does not say whether the two were analysed together, so all we can say is that they point the same way: whatever grabs the first glance is not necessarily what you want the reader to take away (details in "[Illustration, Metaphor and Hero Images](/posts/design/2026-12-10-infographic-illustration-metaphor-en)").

Two years later is worth a look too. Lee Li-Huan's 2022 master's thesis at National Chengchi University, ["Visual Communication Strategies in Public Health Emergencies"](https://thesis.lib.nccu.edu.tw/detail/7ae38f01139f0fc2ce7e04b993fc8727/), analyzed the graphics government public-health pages posted during the Omicron wave. The abstract reaches three conclusions. Topics "mostly stayed at the initial stage of the epidemic"; formats were mostly text cards, lacking charts that would help the public quickly grasp risk; and red text and bold type often pulled attention toward less important information. The approach praised in 2020 hadn't changed by 2022, when readers needed to understand case trends and risk.

## Four outcomes, and the evidence for each

Mapping the studies onto four outcomes (the framework is in "[Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en)"):

| Outcome | Zongchai and health graphics | Mask maps |
|---|---|---|
| Engagement (likes, shares, clicks) | Significantly more likes; no difference in shares (Lien & Wu 2021) | Hundreds of thousands of visitors on day one (developer's own account) |
| Attitude (reassurance, trust, worry) | Not measured directly; the authors infer from likes that people wanted reassurance. A different anime-style campaign increased worry (Leach 2022) | Not measured |
| Understanding (answering correctly afterward) | No study; the nearest, an anime-style campaign, produced smaller knowledge gains (Leach 2022) | No study; first-hand record of numbers being misread because of queue tickets |
| Behavior (doing it) | No study | Less panic buying, only in higher-education areas (Shibuya et al. 2022) |

The fullest row is engagement; the emptiest is understanding. That's no accident. Likes sit under every post for anyone to see. Understanding needs questions designed in advance and people recruited to answer them, and nobody had time for that in February 2020.

So "humor over rumor got Taiwan through the pandemic" is partly true and partly unmeasured. More people clicked like; that's in the data. Whether humor defused the mask dispute rests, for now, on Audrey Tang's own account; no study measured attitudes or polarization. And Taiwan's case count was very low at the time, 442 cumulative cases by the end of May 2020. When numbers are that low, any pandemic messaging looks like a success, and it's hard to credit any single graphic.

## Why the "success" version is the one that spread

It's an easy story to tell: a shiba, a map, a rhyming slogan. An AFP report from February 17, 2020 ([as run by the Taipei Times](https://www.taipeitimes.com/News/taiwan/archives/2020/02/18/2003731193)) was already calling Zongchai a "spokesdog" whose posts had been shared hundreds of thousands of times. Lien and Wu later found that animal posts averaged about 630 shares each, about the same as plain-text cards. When researchers did catch up, they too used the data that was easiest to get: likes are public, and mask sales were government open data. What was easiest to measure got measured first, and cited first.

That doesn't mean these efforts were useless. Average likes on the ministry's COVID posts in April were about seven times January's. The mask map reduced panic buying in higher-education areas. Civic developers built more than a hundred lookup apps in little over a month. The value is real; the evidence just stops at likes and purchases and doesn't reach "people understood."

What makes an information graphic effective? This case shows that the evidence for one piece of work can vary widely across the four outcomes. And the verdict that spreads furthest often comes from whichever outcome is easiest to measure.

## Before you make a cute graphic or a data map

**Before a cute graphic, ask where the first glance lands.** Show your graphic to three people for 3 seconds and ask them to point at what they saw first. If the answer is the character's face rather than the thing you want them to do, you have two fixes. Make the action line bigger and put it where the character is looking. Or have the character perform the action itself (the shiba washing its paws, not just smiling).

**Pick one outcome as the main goal and write it in the corner of the draft.** "This one should tell older readers they can buy 2 masks every 7 days and must bring their health card" is understanding; "this one should get forwarded" is engagement. They call for different designs and different checks. For engagement, look at the dashboard. For understanding, write two or three questions with clear right answers beforehand and have people who haven't seen the graphic answer them.

**Before a data map, write down what the number is and what it leaves out.** The mask map's number was "stock in the system": it didn't account for queue tickets or for hospitals that weren't selling. Put that sentence on the map next to the number, not on a help page. Something you can do tonight: open any live-data chart or dashboard you own and write one line per number: "the question this number answers." Then find someone who makes decisions with it and ask what they think it means. Wherever the two answers differ is where you need a note.

**Cover the people who don't use maps.** The mask map's effect was concentrated in higher-education areas, and at the pharmacy Kiang asked, the queue was mostly older people. When public information goes on a map, keep a route that doesn't need the internet (phone, printed notices, a sign at the pharmacy door) and say on the map that it exists.

## Self-check

**Scenario 1:** Your manager says: "Our pandemic explainer got 3,000 likes last week, double the previous version. That proves the new design is easier to understand." How do you respond?

<details>
<summary>Suggested answer</summary>

Likes measure engagement, not understanding. In the study of 925 ministry posts, shiba posts got significantly more likes but not even more shares, let alone measured understanding. To claim "easier to understand," test it: write three questions with clear right answers, have a few people answer after seeing each version, and compare accuracy.

</details>

**Scenario 2:** Your report says "research proves Taiwan's mask map reduced panic buying." What needs fixing?

<details>
<summary>Suggested answer</summary>

Two things. First, the effect only showed up in areas with high college-graduation rates; lower-education areas showed none, and that scope needs stating. Second, the study measured district-average sales after the April limit increase, not during the February rush, and not individual behavior. A more accurate version: "in higher-education areas with heavy map use, sales were lower after the purchase limit was raised."

</details>

**Scenario 3:** You're building a community map of "remaining vaccination slots this week," fed by hourly reports from each site. What do you check before launch?

<details>
<summary>Suggested answer</summary>

Ask whether the number and the reader's question are the same thing. The reader wants to know "can I get a shot if I go now?"; the data says "slots remaining as of the last report." Are there walk-in tickets, held appointments, or slots not open to the public in between? If so, like the mask map's queue tickets, the number will go wrong exactly when the most people show up. State the report time and what's excluded next to the number, and add a phone line so people who don't use maps can check too.

</details>

Further reading: how to measure the four outcomes of an information graphic is in "[Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en)"; when to include illustrations is in "[Illustration, Metaphor and Hero Images](/posts/design/2026-12-10-infographic-illustration-metaphor-en)"; experiments on irrelevant anecdotes in teaching articles are in "[Should a Teaching Article Explain Why It Matters or Add Fun Facts?](/posts/learning/2026-10-14-utility-interest-seductive-details-en)".

## References

- [Lien, C. Y., & Wu, Y.-H. (2021). Affective communication: a mixed method investigation into COVID-19 outbreak communication using the Taiwanese government Facebook page. Global Health Promotion, 28(2), 56–66](https://pmc.ncbi.nlm.nih.gov/articles/PMC8127018/)
- [Shibuya, Y., Lai, C.-M., Hamm, A., Takagi, S., & Sekimoto, Y. (2022). Do open data impact citizens' behavior? Assessing face mask panic buying behaviors during the Covid-19 pandemic. Scientific Reports, 12, 17607](https://pmc.ncbi.nlm.nih.gov/articles/PMC9584957/)
- [Yuan, E. J., et al. (2020). Where to buy face masks? Survey of applications using Taiwan's open data in the time of coronavirus disease 2019. Journal of the Chinese Medical Association, 83(6), 557–560](https://pmc.ncbi.nlm.nih.gov/articles/PMC7199767/)
- [Leach, A. C. (2022). Comparing the effectiveness of written and visual materials for infectious disease education among Taiwanese university students. Master's thesis, Taipei Medical University (abstract)](http://libir.tmu.edu.tw/handle/987654321/62384)
- [Lee, L.-H. (2022). Visual Communication Strategies in Public Health Emergencies: the 2022 SARS-CoV-2 Omicron Variant in Taiwan as an Example. Master's thesis, National Chengchi University (abstract and contents)](https://thesis.lib.nccu.edu.tw/detail/7ae38f01139f0fc2ce7e04b993fc8727/)
- [Taiwan CDC (2020-02-03). Name-based mask sales start February 6 (in Chinese)](https://www.cdc.gov.tw/Bulletin/Detail/4SQmkbT4pXkirVMKhzySKA?typeid=9)
- [Ministry of Health and Welfare (2020-02-06). Digital Minister Audrey Tang gathered private sectors to use NHIA open data to develop the face mask inquiry platform](https://covid19.mohw.gov.tw/en/cp-4868-53923-206.html)
- [Ministry of Health and Welfare (2020-02-12). Mask rationing system upgraded for pharmacists (in Chinese)](https://mohw.gov.tw/cp-16-51480-1.html)
- [Ministry of Health and Welfare (2020-02-15). Some NHI pharmacies do not sell masks; please call ahead (in Chinese)](https://mohw.gov.tw/fp-16-51535-1.html)
- [Kiang (2020-02-06). Pharmacy Mask Map launched (in Chinese)](https://k.olc.tw/2020/02/%e8%97%a5%e5%b1%80%e5%8f%a3%e7%bd%a9%e6%8e%a1%e8%b3%bc%e5%9c%b0%e5%9c%96%e4%b8%8a%e7%b7%9a/)
- [Kiang (2020-02-07). Pharmacy Mask Map: post-launch notes (in Chinese)](https://k.olc.tw/2020/02/%e8%97%a5%e5%b1%80%e5%8f%a3%e7%bd%a9%e6%8e%a1%e8%b3%bc%e5%9c%b0%e5%9c%96%e4%b8%8a%e7%b7%9a%e5%be%8c%e8%a8%98/)
- [kiang/pharmacies (GitHub, Pharmacy Mask Map source)](https://github.com/kiang/pharmacies)
- [g0v mask supply information shared page (in Chinese)](https://g0v.hackmd.io/@kiang/mask-info)
- [CommonWealth Future City (2020-02-04). The engineer who built the convenience-store mask map (in Chinese)](https://futurecity.cw.com.tw/article/1239)
- [AFP, Amber Wang (2020-02-17). Virus outbreak: Mascots embraced for virus prevention campaign (Taipei Times)](https://www.taipeitimes.com/News/taiwan/archives/2020/02/18/2003731193)
- [Central News Agency (2020-02-05). Health ministry's shiba demonstrates when to wash hands (in Chinese)](https://www.cna.com.tw/news/ahel/202002050176.aspx)
- [Storm Media / The Journalist (2020-04-09). Government agencies race to hire social media editors (in Chinese)](https://www.storm.mg/article/2496529)
- [SET News (2020-04-14). Health ministry's Zongchai joins the campaign (in Chinese)](https://www.setn.com/news/725592)
- [Central News Agency (2020-06-07). Zongchai is real: video with Chen Shih-chung (in Chinese)](https://www.cna.com.tw/news/ahel/202006070126.aspx)
- [Audrey Tang, SayIt transcript (2026-02-02). Invisible Nation: Why Taiwan must be included in International Organizations, turn 635015](https://archive.tw/speech/635015)
- [Audrey Tang, SayIt transcript (2026-02-25). Interview with Julien Devaureix, turn 636368](https://archive.tw/speech/636368)
- [Clicked, Remembered, Understood Are Three Different Goals (this series)](/posts/design/2026-12-10-infographic-click-remember-understand-en)
- [Illustration, Metaphor and Hero Images (this series)](/posts/design/2026-12-10-infographic-illustration-metaphor-en)
