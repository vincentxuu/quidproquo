---
title: "How The Reporter (Taiwan) Built an Award-Winning Infographic: Four People, a Month, and Most of It Spent on Data"
date: 2026-12-10
category: design
type: deep-dive
tags: [infographic, visualization, journalism, taiwan, open-source, reading-guide]
lang: en
series:
  name: "Infographic Design"
  order: 96
tldr: "The Reporter's 2016 tuna infographic won SOPA's Chinese-language award for information graphics. Four people made it in a little over a month, and the longest stretch was reconciling fisheries data units. From 2020 the newsroom turned one-off interactive pieces into reusable components, opened them as a component library in 2024, and the same year adopted a rule that every AI-generated image must be labelled."
description: "A close reading of the production notes published by Taiwan's nonprofit newsroom The Reporter: the four-person split and three-phase timeline behind its tuna infographic, how it converted units, what the designer handed the engineer, then the 2020 shift to reusable components, the 2024 storytelling component library and AI guidelines, and a 2026 data story, turned into a checklist you can hold against your own project."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-twreporter)

In December 2016, the Taiwanese newsroom The Reporter (《報導者》) published an infographic called [Taiwan's offshore fisheries (台灣遠洋漁業的大「鮪」鱸鰻)](https://www.twreporter.org/i/infographic-far-sea-fishing) (in Chinese; English title as listed by SOPA). As readers scroll, pie charts, fishing fleets and cans of tuna animate one after another, explaining how a place with 0.36% of the world's population became a tuna-catching power. The following year it won the [Group C (Chinese-language) Award for Excellence in Information Graphics](https://2017.sopawards.com/wp-content/uploads/2017/06/SOPA-2017-Awards-Winner-List-v1.pdf) at the Society of Publishers in Asia (SOPA) Awards.

The Reporter is a nonprofit online outlet founded in 2015 by The Reporter Cultural Foundation and funded by donations. Its [about page](https://www.twreporter.org/about-us) (in Chinese) calls it "Taiwan's first online media outlet set up by a public-interest foundation." It has an unusual habit: on its Medium blog, [The Reporter Lab](https://medium.com/twreporter), staff write up how their projects were made, and the code goes on GitHub. So for an award-winning infographic, outsiders can read first-hand who did what, how long it took and where it got stuck.

This piece starts from the tuna infographic's production notes, then follows the 2020 move to reusable components, the 2024 storytelling component library and AI guidelines, and finally a 2026 behind-the-scenes post on a data story. By the end you can hold their roles and timeline against your own chart project: which role you're missing, which phase will take longest, and what should be built once and reused.

## What the tuna infographic is: a chart that moves as you scroll

The piece has three parts: "Taiwan, a ferocious fishing power," "The world's largest distant-water fleet," and "Taiwan under the world's watch." Each chart pairs one claim with one number and names its data source underneath. For example, "5 out of every 10 plates" of tuna sashimi eaten in Japan come from Taiwan, and the tuna cans Taiwan makes in a year would "circle the Earth one and a half times." The last part covers the EU's 2015 yellow card warning to Taiwan over illegal fishing; the piece estimates that an upgrade to a red card would cost the industry more than NT$7.6 billion, which puts a price on all that strength.

What sets it apart from a static chart is scroll-triggered animation: the graphic plays as far as the reader has scrolled. SOPA's official list credits text to Cheng Han-wen (鄭涵文) and Chen Chen-hua (陳貞樺), design to Huang Yu-chen (黃禹禛), and engineering to Li Fa-hsien (李法賢). The judges' comment is two sentences: "Neat and effective info graphic design. Good usage of animated graphic and numeric data display." The same year, The Reporter's investigative series on distant-water fishing, "Fraud, exploitation, bloods and tears of fishing ground," won the Group C award for investigative reporting. The tuna infographic was a data piece alongside that larger project.

## Four roles, three phases, a little over a month

On launch day, Mimi Chen (陳貞樺), then the digital project manager, published "[The production process of a scroll-triggered animated infographic](https://medium.com/twreporter/%E6%BB%91%E5%8B%95%E5%BC%8F%E5%8B%95%E6%85%8B%E8%B3%87%E8%A8%8A%E5%9C%96%E8%A1%A8%E7%9A%84%E8%A3%BD%E4%BD%9C%E6%B5%81%E7%A8%8B-%E5%A4%96%E5%8A%A0%E8%A8%98%E8%80%85-%E8%A8%AD%E8%A8%88%E5%B8%AB-%E5%B7%A5%E7%A8%8B%E5%B8%AB%E7%9A%84%E8%A3%BD%E4%BD%9C%E5%BF%83%E8%81%B2-5f666e14e0fc)" (in Chinese). The team was four people: a feature reporter, a data reporter, a designer and an engineer. No format was fixed at the start, only one goal: "tell readers how powerful Taiwan's distant-water fishing industry is." From brainstorm to launch took "a little over a month," in three phases:

| Phase | What happened | Mainly who |
|---|---|---|
| Early: planning | Pick the topic and angle, inventory the data on hand, ask the engineer what is technically feasible | Feature reporter, engineer |
| Middle: data | Gather and clean data, list findings, confirm the story holds, convert units, keep revising sketches | Feature reporter, data reporter, designer |
| Late: production | Lock the data and the sketches, engineer builds, final fixes | Designer, engineer |

The notes are blunt: "What took the most time was probably the middle phase of finding and converting data." The sketches were redrawn three or four times, because a scroll animation has to be thought through as "before trigger, after trigger," which felt like writing an animation script.

```diagram
title: The longest stretch was the data work in the middle
desc: The feature reporter set the goal and inventoried data while the engineer checked feasibility; the data reporter took over cleaning and unit conversion, the longest phase; the designer sketched from the data findings, redrawing three or four times; the engineer built the scroll animation from separately drawn animation frames.
caption: Based on the 2016 production notes. In practice data and sketches went back and forth; only the main handoffs are shown.
---
<svg viewBox="0 0 640 384">
  <line class="dg-rule" x1="16" y1="56" x2="624" y2="56"/>
  <line class="dg-rule" x1="168" y1="24" x2="168" y2="368"/>
  <line class="dg-rule" x1="320" y1="24" x2="320" y2="368"/>
  <line class="dg-rule" x1="472" y1="24" x2="472" y2="368"/>

  <text class="dg-label" x="92" y="40" text-anchor="middle" dominant-baseline="central">Reporter</text>
  <text class="dg-label" x="244" y="40" text-anchor="middle" dominant-baseline="central">Data reporter</text>
  <text class="dg-label" x="396" y="40" text-anchor="middle" dominant-baseline="central">Designer</text>
  <text class="dg-label" x="548" y="40" text-anchor="middle" dominant-baseline="central">Engineer</text>

  <path class="dg-line" d="M152 100H236Q244 100 244 108V148" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M304 180H388Q396 180 396 188V228" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M456 260H540Q548 260 548 268V308" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="32" y="72" width="120" height="56" rx="6"/>
  <text class="dg-label" x="92" y="91" text-anchor="middle" dominant-baseline="central">Set goal</text>
  <text class="dg-sub" x="92" y="111" text-anchor="middle" dominant-baseline="central">angle, data list</text>

  <rect class="dg-box" x="488" y="72" width="120" height="56" rx="6"/>
  <text class="dg-label" x="548" y="91" text-anchor="middle" dominant-baseline="central">Feasibility</text>
  <text class="dg-sub" x="548" y="111" text-anchor="middle" dominant-baseline="central">can we build it?</text>

  <rect class="dg-box dg-box--accent" x="184" y="152" width="120" height="56" rx="6"/>
  <text class="dg-label" x="244" y="171" text-anchor="middle" dominant-baseline="central">Clean, convert</text>
  <text class="dg-sub" x="244" y="191" text-anchor="middle" dominant-baseline="central">the longest phase</text>

  <rect class="dg-box" x="336" y="232" width="120" height="56" rx="6"/>
  <text class="dg-label" x="396" y="251" text-anchor="middle" dominant-baseline="central">Sketch</text>
  <text class="dg-sub" x="396" y="271" text-anchor="middle" dominant-baseline="central">3–4 drafts</text>

  <rect class="dg-box" x="488" y="312" width="120" height="56" rx="6"/>
  <text class="dg-label" x="548" y="331" text-anchor="middle" dominant-baseline="central">Build scroll</text>
  <text class="dg-sub" x="548" y="351" text-anchor="middle" dominant-baseline="central">after data lock</text>

  <text class="dg-edge" x="204" y="88" text-anchor="middle" dominant-baseline="central">text notes</text>
  <text class="dg-edge" x="356" y="168" text-anchor="middle" dominant-baseline="central">findings</text>
  <text class="dg-edge" x="508" y="248" text-anchor="middle" dominant-baseline="central">frames</text>
</svg>
```

One detail stands out: the data reporter joined only after the feature reporter had been interviewing for a while. Opening the shared folder, the data reporter found that most of the "data" was prose. One example was a sentence from a fisheries yearbook: "average output over the past three years exceeded 206,000 tonnes, about 25.85% of our distant-water catch." What the data reporter wanted was raw tables that could be cross-tabulated. The lesson in the notes: next time insist on "raw data," and "organizing data in Google Sheets really matters! Don't use Word!"

## The hard part was statistical bases and units, not drawing

International fisheries data is messy because every body counts differently. The notes give an example: the UN Food and Agriculture Organization (FAO) reports catch by species, while the Overseas Fisheries Development Council, which compiles Taiwan's tuna catch yearbooks, reports it by fishing method. With different classification bases you can't compare Taiwan directly with other countries, so in the end the team used data on a single consistent basis, or estimated from interviews supported by data.

The second problem was turning numbers into units readers can feel. The team asked themselves: which sounds bigger, "160,000 tonnes of tuna" or "4 million tuna"? "800 million cans," or "enough cans to circle the Earth one and a half times"? They tried shipping containers, Daan Forest Park, Taipei Arena and the distance to the Moon, and picked one comparison for each number.

Counting fish means dealing with different species, ages and weights, so on an expert's advice they worked species by species, dividing total weight by that species' average weight. The infographic's footnote says so plainly: bigeye tuna at 60 kg, Pacific saury at 0.11 kg, and "this table excludes skipjack." The notes also record an aside: the expert asked a colleague how to convert, and the colleague didn't see the point: "just use tonnes." Only then did the expert realize that professional jargon rarely reaches ordinary readers. The feature reporter's view: "conversion has limits and can't be precise, but it's a relative way to understand."

This applies to anyone who makes charts: choosing a unit is an editorial decision that shapes the reader's impression, so put the conversion assumptions on the chart, the way they printed the average weights.

## What passes between designer and engineer

The second half of the notes is each role's reflections. Several are concrete:

- **The designer started out too focused on form.** She admits she first wanted "the design style to outweigh the information itself." After team discussion she solved the information first: "the illustration wrapping came after the information was solved." Next time she will "start from the structure of the data itself."
- **A continuous graphic needs consistency.** A scroll graphic is a chain of frames; objects can't differ too much and the style has to hold. Phone, tablet and desktop all need checking.
- **The engineer needs parts, not a finished picture.** A complete drawing of a moving boat doesn't help, the engineer said, because animation is frames joined together: "the designer has to give me the frames." Folders should be named by section (the opening as "opening," each chart section "area-1," "area-2"), and every animated piece drawn separately.
- **Blue-sky ideas cost engineering time.** In the early phase the engineer often can't tell on the spot whether an idea can be built and has to research it, only for the idea to be dropped. The engineer's advice: do enough projects together that everyone knows what is hard and what is easy, and ideas balance themselves.

The feature reporter's parting line: "Don't be flashy for the sake of flashy, it makes the engineer angry! Simple, clear and informative is what matters most!"

## From 2020: from custom-built pieces to reusable components

After a few years of projects, The Reporter's engineering team wrote a reflection in 2020, "[Don't reinvent the wheel!](https://medium.com/twreporter/orangutan-npm-packages-e48ec08df1a2)" (in Chinese). The old process: a brainstorm meeting decided whether a story deserved a multimedia treatment, then the team planned from scratch which "pieces" it needed (charts, illustrations, interactive blocks). Three problems:

1. **Pieces were used once.** Even near-identical features were rebuilt from zero because requirements differed slightly, and each ended up welded to one story.
2. **No editing interface for reporters.** Changing a single word meant asking an engineer, and the back-and-forth added communication cost.
3. **Reader feedback couldn't improve a piece.** Comments, scroll paths and bounce rates described a whole project, not which piece worked.

The engineering team's 2020 goal shifted from "custom-built, one-off" project pages to "reusable, continuously improved" web components. That year they released five, named in Chinese: a side-by-side layout (左右互搏), a timeline (大事記), a horizontally scrolling long image (橫著滾吧照片), scrollable video (捲動式影片) and a click-to-enlarge image viewer (大圖點我). Four years later, product manager Tseng Wei-ting (曾偉婷) wrote in "[Scrollable Video 2.0](https://medium.com/twreporter/%E6%8D%B2%E5%8B%95%E5%BC%8F%E5%BD%B1%E7%89%872-0-%E6%9C%80%E5%8F%97%E6%AD%A1%E8%BF%8E%E7%9A%84%E6%95%B8%E4%BD%8D%E6%95%98%E4%BA%8B%E6%A8%A1%E5%BC%8F%E5%86%8D%E9%80%B2%E5%8C%96-10aeac90cd4c)" (in Chinese) that reporters used scrollable video and the side-by-side layout the most. "How the PLA is pressing on the First Island Chain," selected for the 2024 Sigma Awards top 10 in data journalism, was built with scrollable video. Its background is a video of a Taiwan Strait map; as readers scroll, captions trace reconnaissance flight paths step by step.

The upgrade itself was an exercise in dividing work. At the first meeting the multimedia project manager, designers and data reporters each made wishes: some wanted images, some wanted to restyle per project, some wanted animated charts. The old version required filling fields in Google Sheets and sharing the sheet with a bot account to generate code; the new one is a what-you-see-is-what-you-get editor, and background video needs only two sizes, desktop and mobile. From wish list to launch took six months.

In September 2024 they gathered these components into the public beta of the [Reporter storytelling component library](https://lab-storytelling.twreporter.org/landing). The plan to build a library had stalled for years after staff changes; it moved again only after a 2023 grant from Google's Taiwan News Digital Co-Prosperity Fund paid for people to build it. The [beta](https://medium.com/twreporter/%E5%A0%B1%E5%B0%8E%E8%80%85%E6%95%B8%E4%BD%8D%E6%95%98%E4%BA%8B%E5%85%83%E4%BB%B6%E5%BA%AB-%E4%B8%80%E7%AB%99%E5%AE%8C%E6%88%90%E5%85%83%E4%BB%B6%E7%9A%84%E7%B7%A8%E8%BC%AF%E8%88%87%E7%94%A2%E5%87%BA-d1931cde3133) (in Chinese) included four previously released components and three built in 2024 (audio, 3D and others). The newsroom used it internally for nine months before opening it; outside users apply through a form and use it free.

## The 2024 AI rules: always label, always post-process

That year The Reporter held an [event on AI](https://medium.com/twreporter/%E6%B4%BB%E5%8B%95%E7%B4%80%E9%8C%84-ai%E6%99%82%E4%BB%A3%E4%B8%8B-%E5%A0%B1%E5%B0%8E%E8%80%85-%E7%9A%84%E6%96%B0%E8%81%9E%E5%AF%A6%E8%B8%90%E8%88%87%E5%8F%8D%E6%80%9D-a90569a5e62b) (in Chinese). One speaker was Huang Yu-chen, the tuna infographic's designer, by then deputy head of the design department. The event write-up shows where the process starts today: before a project begins, the editorial team calls a cross-department meeting where reporters, photojournalists, designers and editors decide how to present it.

For "Child Hunting Storm" (獵童風暴), a series on child sexual exploitation, the subjects could not be photographed, so the designer generated scene images with Midjourney. She found that words related to toilets were blocked, and generated schools often looked like mainland Chinese buildings or run-down campuses rather than today's Taiwanese schools. The AI guidelines that took effect on 2 July 2024 turned several practices into rules:

- Real photographs by photojournalists come first; generated images are considered only when a scene can't be recreated or a real photo raises ethical problems.
- Generated images are never used as-is; they are always post-processed.
- However small a share of the work, generated images must be labelled.

Photo department head Huang Shih-tse (黃世澤) added a limit: even with "AI-generated" printed on the image, readers may still take it as the real victim. So in a video programme they blacked out the generated faces. It's the same problem as unit conversion in an infographic: a label is necessary, but it doesn't guarantee readers understand what you meant.

## A 2026 data story: more roles, method in the open

Fast-forward to the present. In December 2025 The Reporter ran "[A Health Check of Taiwan's Roundabouts](https://www.twreporter.org/a/taiwan-roundabouts-reckoning-1)" (in Chinese), and in February 2026 published a [behind-the-scenes post](https://medium.com/twreporter/%E5%85%A8%E5%8F%B0%E5%9C%93%E7%92%B0%E9%AB%94%E6%AA%A2-%E6%95%B8%E6%93%9A%E5%B9%95%E5%BE%8C-%E5%85%A9%E5%A1%8A%E9%B3%B3%E6%A2%A8%E9%85%A5-%E6%A9%9F%E5%99%A8%E5%AD%B8%E7%BF%92%E6%BC%94%E7%AE%97%E6%B3%95-%E5%A6%82%E4%BD%95%E5%B9%AB%E6%88%91%E5%80%91%E5%BE%9E219%E8%90%AC%E7%AD%86%E4%BA%A4%E9%80%9A%E8%B3%87%E6%96%99%E5%BA%AB%E6%8B%86%E8%A7%A3%E5%9C%93%E7%92%B0%E8%A8%AD%E8%A8%88%E5%95%8F%E9%A1%8C-ff6d726e1843) (in Chinese) by Huang Ching-wei (黃靖緯), an intern on the data team. Set against 2016, three changes stand out:

**More roles.** This was a series, so it was bigger than a single infographic to begin with. The data reporter worked with a text reporter on the data, a photojournalist shot first-person video at the roundabouts, a designer built the interactive pieces, and a social media editor recut the video for Instagram. Production took close to three months.

**Data was still the sticking point.** The police crash database has 2.19 million records, and its road-type field includes a "roundabout" option. But once the crash coordinates were plotted on a map, that option captured only about half of the crashes that actually happened inside roundabouts, because officers at the scene often logged them as "multi-way junction" or "curve." The team first used a clustering algorithm (grouping crash points that sit close together on the map) to locate roundabouts, then drew the boundaries of 119 roundabouts by hand and filtered again by coordinates.

**Method and trade-offs written for readers.** The story ends with its methodology and statistical limits, and publishes the crash-type lookup table. The database ended up with 25 crash-type legend entries; rather than show them all, the embedded interactive lets readers filter the four types the story emphasizes. One illustration in the behind-the-scenes post was AI-generated, and its caption names the tool.

## How far to trust these accounts

Every process and reflection above comes from The Reporter's own writing, so it is the participants' account. "A little over a month" and "close to three months" are recollections, not timesheets.

An award shows that judges liked the work, not how much readers understood. The SOPA comment is two sentences and mentions no reader testing, and we found no study that tested readers' comprehension or recall of these pieces. Clicks, awards, understanding and recall are different measures, as the series piece "[Clicked, Remembered, Understood Are Three Different Goals: What Engagement, Recall, Comprehension Tests and Behaviour Each Measure](/posts/design/2026-12-10-infographic-click-remember-understand-en)" explains.

So what you can borrow here is the process, not a guarantee that readers will understand.

## Hold it against your own project

Compared with the series piece on RE:LAB, the Taiwanese information design consultancy ([How RE:LAB Makes Infographics and Explainer Packs](/posts/design/2026-12-10-infographic-relab-en)), The Reporter shows the newsroom version: the story comes in through a reporter, and the data reporter, designer and engineer take over at different phases. If you're about to make a data graphic, go down this table row by row:

| What The Reporter did | Ask yourself |
|---|---|
| Fixed one sentence of goal, no format | Can I say in one sentence what readers should know afterwards? |
| Asked the engineer about feasibility early | Has anyone checked the tech and time for the interaction I want? |
| Data work in the middle took longest | On my schedule, is data work the shortest slot? |
| Raw data in a spreadsheet, not a text file | Can I sort and cross-tabulate my data directly? |
| Unit conversions printed on the chart | Can readers see the assumptions behind my conversions? |
| Information first, illustration last | Did I pick a style first and then cram the data in? |
| Animated pieces and frames drawn separately, folders named by section | Could someone take over my files without asking me? |
| Common interactions turned into components | Can I reuse what I built last time? |
| AI images always labelled and post-processed | Are my generated images labelled? Could readers take them as real? |

One thing to do tonight: open a spreadsheet. In the first row write the graphic's one-sentence goal; in each row below, log every number's source, original unit, converted unit and conversion assumption. That sheet is where the middle-phase data work starts, and the record you'll check against later.

## References

- Mimi Chen (陳貞樺), "[【數位專題製作手記】滑動式動態資訊圖表的製作流程，外加記者、設計師、工程師的心聲](https://medium.com/twreporter/%E6%BB%91%E5%8B%95%E5%BC%8F%E5%8B%95%E6%85%8B%E8%B3%87%E8%A8%8A%E5%9C%96%E8%A1%A8%E7%9A%84%E8%A3%BD%E4%BD%9C%E6%B5%81%E7%A8%8B-%E5%A4%96%E5%8A%A0%E8%A8%98%E8%80%85-%E8%A8%AD%E8%A8%88%E5%B8%AB-%E5%B7%A5%E7%A8%8B%E5%B8%AB%E7%9A%84%E8%A3%BD%E4%BD%9C%E5%BF%83%E8%81%B2-5f666e14e0fc)" (production notes on the scroll-triggered infographic), The Reporter Lab, 2016-12-20 (in Chinese).
- The Reporter, "[台灣遠洋漁業的大「鮪」鱸鰻](https://www.twreporter.org/i/infographic-far-sea-fishing)" (Taiwan's offshore fisheries), 2016 (in Chinese).
- The Society of Publishers in Asia, [SOPA 2017 Awards for Editorial Excellence: Awards Winners List](https://2017.sopawards.com/wp-content/uploads/2017/06/SOPA-2017-Awards-Winner-List-v1.pdf) (PDF).
- The Society of Publishers in Asia, [SOPA 2019 Awards Rules](https://2019.sopawards.com/wp-content/uploads/2018/12/SOPA-Awards-Rules-2019-English-Dec-10-2018.pdf) (PDF; Group C is for Chinese-language publications).
- The Reporter, [About us](https://www.twreporter.org/about-us) (in Chinese).
- Taylor Fang, "[不重新發明輪子！一個「通用型新聞敘事元件庫」的實踐之路](https://medium.com/twreporter/orangutan-npm-packages-e48ec08df1a2)" (Don't reinvent the wheel: building a general-purpose news storytelling component library), 2020-06-01 (in Chinese).
- Tseng Wei-ting (曾偉婷), "[捲動式影片 2.0：最受歡迎的數位敘事模式再進化](https://medium.com/twreporter/%E6%8D%B2%E5%8B%95%E5%BC%8F%E5%BD%B1%E7%89%872-0-%E6%9C%80%E5%8F%97%E6%AD%A1%E8%BF%8E%E7%9A%84%E6%95%B8%E4%BD%8D%E6%95%98%E4%BA%8B%E6%A8%A1%E5%BC%8F%E5%86%8D%E9%80%B2%E5%8C%96-10aeac90cd4c)" (Scrollable Video 2.0), 2024-09-12 (in Chinese).
- Tseng Wei-ting (曾偉婷), "[報導者數位敘事元件庫：一站完成元件的編輯與產出](https://medium.com/twreporter/%E5%A0%B1%E5%B0%8E%E8%80%85%E6%95%B8%E4%BD%8D%E6%95%98%E4%BA%8B%E5%85%83%E4%BB%B6%E5%BA%AB-%E4%B8%80%E7%AB%99%E5%AE%8C%E6%88%90%E5%85%83%E4%BB%B6%E7%9A%84%E7%B7%A8%E8%BC%AF%E8%88%87%E7%94%A2%E5%87%BA-d1931cde3133)" (The Reporter storytelling component library), 2024-09-16 (in Chinese); [library home page](https://lab-storytelling.twreporter.org/landing).
- The Reporter, "[【開箱報導者／活動紀錄】AI 時代下，《報導者》的新聞實踐與反思](https://medium.com/twreporter/%E6%B4%BB%E5%8B%95%E7%B4%80%E9%8C%84-ai%E6%99%82%E4%BB%A3%E4%B8%8B-%E5%A0%B1%E5%B0%8E%E8%80%85-%E7%9A%84%E6%96%B0%E8%81%9E%E5%AF%A6%E8%B8%90%E8%88%87%E5%8F%8D%E6%80%9D-a90569a5e62b)" (Journalism practice and reflection in the AI era, event write-up), 2024-09-18 (in Chinese).
- Huang Ching-wei (黃靖緯), "[〈全台圓環體檢〉數據幕後](https://medium.com/twreporter/%E5%85%A8%E5%8F%B0%E5%9C%93%E7%92%B0%E9%AB%94%E6%AA%A2-%E6%95%B8%E6%93%9A%E5%B9%95%E5%BE%8C-%E5%85%A9%E5%A1%8A%E9%B3%B3%E6%A2%A8%E9%85%A5-%E6%A9%9F%E5%99%A8%E5%AD%B8%E7%BF%92%E6%BC%94%E7%AE%97%E6%B3%95-%E5%A6%82%E4%BD%95%E5%B9%AB%E6%88%91%E5%80%91%E5%BE%9E219%E8%90%AC%E7%AD%86%E4%BA%A4%E9%80%9A%E8%B3%87%E6%96%99%E5%BA%AB%E6%8B%86%E8%A7%A3%E5%9C%93%E7%92%B0%E8%A8%AD%E8%A8%88%E5%95%8F%E9%A1%8C-ff6d726e1843)" (Behind the data of the roundabout health check), 2026-02-24 (in Chinese).
- Lin Yu-yu (林雨佑), "[全台圓環大體檢（上）](https://www.twreporter.org/a/taiwan-roundabouts-reckoning-1)" (A health check of Taiwan's roundabouts, part 1), The Reporter, 2025-12-23 (in Chinese).
