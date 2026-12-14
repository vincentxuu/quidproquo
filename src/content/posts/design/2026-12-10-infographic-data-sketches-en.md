---
title: "How Data Sketches Takes a Graphic from Data to Finished Piece: Bremer and Wu's 24 Projects, Exploring Data Before Sketching, and a Log of Every Trade-off"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, workflow]
lang: en
series:
  name: "Infographic Design"
  order: 67
tldr: "Bremer and Wu agreed to spend one year on 12 topics, each making one piece per topic; it took more than three years. Their 24 process write-ups keep returning to one lesson: plot the raw data before you sketch, let the sketch fix only the shape, and settle the details in code with the real data. Bigelow et al.'s 2014 observation of designers found the same trap of sketching from imagined data and redoing the design once real data arrives. For your next graphic, keep a trade-off log: what the data looks like, which assumption real data broke, what you cut, how long it took, and who looked at it."
description: "A reading guide to Data Sketches (Nadieh Bremer and Shirley Wu, 2021): how two visualization designers took 24 experimental projects from 2016 to 2019 from data gathering and sketches to finished code; two full cases, Royal Constellations and Four Years of Vacations; five practices that recur across the book; a comparison with Dear Data; what Bigelow 2014 and Walny 2015 saw in designers' process; and a trade-off log you can copy."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-data-sketches)

*[Data Sketches](https://www.routledge.com/Data-Sketches-A-journey-of-imagination-exploration-and-beautiful-data-visualizations/Bremer-Wu/p/book/9780367000080)* is the record of a collaboration between two data visualization designers. Nadieh Bremer is Dutch, trained as an astronomer, worked as a data scientist, and then moved into visualization design. Shirley Wu was a front-end engineer in San Francisco who met D3.js (a JavaScript library for drawing with data in the browser) at work and fell for the field. They met at the OpenVis Conf visualization conference in Boston and, in the summer of 2016, agreed on a side project. The rules: pick 12 topics, and each person makes one visualization per topic. Find your own data, do your own design, write the code from scratch, and write up the whole process.

The project went live at [datasketch.es](https://www.datasketch.es/), and the last piece was finished at the end of 2019. In 2021 it became a book from A K Peters/CRC Press, part of the visualization series edited by Tamara Munzner, with a foreword by Alberto Cairo.

The authors' write-ups for all 24 projects are free on the website, which also offers a sample of the book (the introduction, Cairo's foreword, and parts of chapters). Every write-up opens with a note that it is not exactly the version in the book: the book tightens the wording, adds explanations and images, and separates out the lessons. Quotations below follow the website versions; statements about the book's structure follow the sample.

The reason to read it is practical. Most writing about infographics is about rules: which chart, which colors, how to write the title. Rules set defaults, but between a spreadsheet and a finished piece there are dozens of decisions no rule covers. This book writes those decisions down one by one, including the failed versions and the hours spent. After reading it, you can follow its order to take a visualization from data to finished piece, and record each trade-off so someone else can see it.

## What the book sets out to show

In the introduction, the authors state the rules of the project:

> 12 months, 12 topics, 12 projects each. We would gather our own data, create our own design, and code our visualizations from scratch, while also documenting the whole process.
> — *Data Sketches*, introduction, "Data Sketches, or 'Shirley & Nadieh's Awesome Collaboration Marathon'"

They say the response they heard most after launch was about the process: people liked the behind-the-scenes look and found the write-ups educational. That shaped the book. The authors describe it as "just as much about the 24 individual data visualizations we created as it is a celebration of the technical and personal growth we've gone through." What the book wants readers to see is that a distinctive visualization is a chain of steps that can be written down and learned, many of them taken in the wrong direction and then reversed.

In his foreword, "Orthodoxy & Eccentricity," Cairo places the book in the history of data visualization. He says that since the 1970s data visualization has been ruled by a consensus that favors clarity over playfulness, simplicity over adornment, and objectivity over individual expression. He calls the authors "wondrous eccentrics" and says the project might be one of the first exponents of a new orthodoxy in which uniqueness comes first and templates and conventions are viewed with skepticism. He also writes that when a chart is meant for analyzing data, finding what matters, or helping people decide, prioritizing clarity and sticking to standard forms "is still good advice."

## How the 24 projects were made: two full cases

The 12 topics, in order: movies, Olympics, travel, presidents and royals, books, music, nostalgia, nature, culture, community, myths and legends, and fearless. Each write-up follows the same three parts, data, sketch, and code; the book adds a reflections section. The two authors work very differently. Bremer prefers R for data preparation and from 2017 on tracked her hours for every piece. Wu mostly handles data in JavaScript, makes highly interactive pieces, and often uses a project as a chance to learn a new technology.

Two cases from start to finish come first, then the practices they share.

### Royal Constellations: the network she almost gave up on

The October 2016 topic was "presidents and royals." Wu chose the Obamas. Bremer did not care much about American presidents and turned to European royalty instead. With so much intermarriage, she wanted to know how closely related the current monarchs really are. Her process is in "[Royal Constellations](https://www.datasketch.es/project/royal-constellations)."

**Data.** She found a royal genealogy file from 1992 in GEDCOM, a format made for family trees. It was missing recent family members, and several people she wanted to highlight (the last king of Italy, for one) had lines that stopped a few generations earlier, so she added about 150 people by hand. She then used R to turn the genealogy into nodes and links that D3's force layout could read. That layout treats every person as a point pulling on its neighbors, so related people drift together.

**Sketch.** This time she did not sketch on paper, because she had no idea what shape the network would take, so she tried things in code. The first version blew far past the canvas; stronger gravity collapsed it into a hairball. She wanted to color points by birth year and found that about 40% of the people had none, so she wrote a small script that estimated it from spouses, children, and parents. By this point she was so discouraged she stopped taking screenshots and considered dropping the network for other data.

The turn came from design, not data. She made the 12 current monarchs large and spread them evenly along the vertical axis. The connected points reminded her of constellations, so she switched to a dark background with glowing yellow points. Then she set each person's opacity by their distance to the nearest monarch, fading the farther ones. Suddenly the picture had structure. She then rotated it 90 degrees for vertical scrolling and removed everyone with an estimated birth year before 1000.

**Code.** The interaction does two things: hover over a person to see which monarchs they connect to within six generations up or down; click two people to see the shortest family path between them. Her habit is to write the dumbest version first to check whether the effect is worth it, then optimize. The hover colors run from blue through white to red. She admits most people will find that unintuitive, but it was deliberate: the hottest stars are blue and the coolest are red, she is an astronomer, and "I build these projects as experiments for myself foremost."

She finished in half the allotted time because a three-week vacation was coming. The write-up ends with what she would do "if I had had 2 more weeks": switch to the faster canvas drawing method, add search, and squeeze the network flatter.

### Four Years of Vacations: the sketch came first, and the data did not cooperate

For the travel topic, Wu wanted to turn the photos from four years of her trips into a picture. Her process is in "[Four Years of Vacations in 20,000 Colors](https://www.datasketch.es/project/four-years-of-vacations-in-20-000-colors)." She resized about 800 photos, pulled five primary colors from each, and drew two sketches: one arranging the colors inside ice cream icons, one like a string of lights at night.

The sketches were complete. With the real data, the result looked nothing like them. She wrote:

> This is essentially what happens when I sketch before actually exploring the data. [...] Important lesson learned: always explore the data first.
> — "Four Years of Vacations in 20,000 Colors," code section

She ended up with a radial layout: each trip forms a ring, and each photo's colors sit around the ring according to when the photo was taken, like a clock hand sweeping from the top, so time sets the angle where a color lands. The write-up also records how the time split: the code up to that point took a day. Gathering background on each trip (where she stayed, who she traveled with, what she enjoyed), designing how to show it, and building the explanatory interactions took three more days.

Her later write-ups keep coming back to that lesson. In the Obama piece, "[Putting Emojis on the President's Face](https://www.datasketch.es/project/putting-emojis-on-the-presidents-face)," she writes that she "learned my lesson from the last month," and before sketching she took stock of every kind of data she had: how many records, which fields, what was missing. That is how she found that the Obamas had 44 talk-show appearances but she had screenshots for only 29 videos, a gap the finished piece then had to explain. In the Harry Potter fan fiction piece, "[The Most Popular of Them All](https://www.datasketch.es/project/the-most-popular-of-them-all)," she says that since "the disastrous lesson of September" she starts each month by writing down all the data she has gathered, then listing the questions she wants to ask it.

## Five practices that recur across the book

The 24 write-ups cover very different topics, but these five things come up again and again. Each row notes where it appears so you can go back to the original.

| Practice | How it happened in the write-ups |
|---|---|
| Explore the data before you sketch | Wu's travel-photo sketches did not fit the data ("Four Years of Vacations"); for Hamilton, she marked every recurring phrase in her sketchbook before building the dataset ("[Every Line in Hamilton](https://www.datasketch.es/project/an-interactive-visualization-of-every-line-in-hamilton)") |
| Let the sketch fix the shape; settle details in code with real data | Bremer says her Dragon Ball Z sketches were "really about getting the abstract shapes on paper," with all design done later while programming with the actual data ("[All Fights from Dragon Ball Z](https://www.datasketch.es/project/dragon-ball-z)"); in the Olympics piece she notes the advantage of drawing with code: get one feather right and all 5,000-plus medals appear at once. That is when the "I wish that wasn't in the data" problems surface, which a paper sketch or static mock could never show ("[Olympic Feathers](https://www.datasketch.es/project/olympic-feathers)") |
| Track hours and set a cap | The Dragon Ball Z piece took about 75 hours, and she decided to halve that next time; the next piece, "[Marble Butterflies](https://www.datasketch.es/project/marble-butterflies)," had a 20-hour cap, and she wrapped up when her timer hit 19:45 |
| Show someone, and be willing to cut | A colleague looked at a screenshot of the Olympics piece and gently made clear the feather tips weren't working; she commented out that code even though the project was named for feathers. For the community-survey piece, a friend suggested that respondents with frustrations should drip down and those without should rise, so the picture itself conveys being weighed down ("[655 Frustrations](https://www.datasketch.es/project/655-frustrations-doing-data-visualization)") |
| Finishing matters more than perfecting | Unhappy with her diving piece, Wu quotes Bremer's advice: the important thing isn't perfection but to produce something; some months go well and some don't, and that's fine ("[dive fractals](https://www.datasketch.es/project/dive-fractals)") |

What got cut is recorded too. Bremer's "[Cardcaptor Sakura](https://www.datasketch.es/project/cardcaptor-sakura)" took 86 hours in total. She itemizes what never made it in: swirling connecting lines, a print-style halftone dot effect, a page layout that is barely visible, and a workaround for a browser bug. Together they come to about a third of the total. As she puts it: "that's how (dataviz) design sometimes works, hours of work on something that never makes it to the end."

## Compared with Dear Data

It is hard to read this book without thinking of *[Dear Data](http://www.dear-data.com/theproject)* (this series' guide: "[What Dear Data Was Against](/posts/design/2026-12-10-infographic-dear-data-en)"). Giorgia Lupi in New York and Stefanie Posavec in London spent 2014 to 2015 collecting one kind of data about their lives each week, hand-drawing it on a postcard and mailing it to each other, for 52 weeks. Bremer and Wu were also split across an ocean, Amsterdam and San Francisco; they also each made one piece on a shared topic; and they also started from subjects they cared about personally.

The differences are in the medium and in what gets published:

| | *Dear Data* | *Data Sketches* |
|---|---|---|
| Medium | Pen and paper, postcard-sized | Code, mostly interactive web pages |
| Data | A week of one's own life | Mostly public or scraped data, a few personal datasets (photos, travel history) |
| Pace | One card a week | Planned as one piece a month; stretched to more than three years |
| What is published | The finished piece, plus the legend on the back | The finished piece, plus the full process from data and sketches to code and reflections |
| What it wants you to see | Data can be personal and slow | How a distinctive piece is built step by step |

Both projects use data as a way to know oneself and a friend. *Dear Data* hands over the finished pieces; *Data Sketches* hands over the process. The first shows you that data can be drawn like this; the second shows you what happened between the data and the picture.

## One year became three: what they did when they got stuck

The introduction says "12 months"; it took more than three years, and the introduction admits "our original one-year project has since turned into three years." Bremer opens her last completed piece, "[Figures in the Sky](https://www.datasketch.es/project/figures-in-the-sky)," by noting that the first 10 projects took about ten and a half months and the final two took a full year. The rule of own data and code from scratch also bent: several pieces were also commissions. The Hamilton piece, for example, began as a contract for the data visualization studio Polygraph and was published on [The Pudding](https://pudding.cool/2017/03/hamilton/) (on how that publication picks stories, see "[How The Pudding Picks Stories](/posts/design/2026-12-10-infographic-the-pudding-en)").

The pieces that dragged on longest were stuck on the topic, not the technique. The write-ups record how they got unstuck:

- **Change the setting and give yourself a time limit.** Bremer's ideas about versions of Cinderella and about Disney went nowhere. After the talks at a conference in Paris, she gave herself the three-hour train ride back to Amsterdam to look for data, and found constellation data from about 25 cultures in the open-source planetarium software Stellarium. That settled the topic.
- **Swap a vague question for an existing list.** Wu wanted to make something about legendary women she had never heard of, but could not define the "top" women: page views, page length? She switched to a definitive list, the women who have won a Nobel Prize. With a spreadsheet, the data took a few hours ("[Legends](https://www.datasketch.es/project/legends)").
- **Take on a deadline.** For the same piece, she accepted an invitation to Christmas Experiments, an annual WebGL advent calendar, knowing the deadline would make her finish.
- **Set it aside and let life supply the answer.** The flower layout in "[Send Me Love](https://www.datasketch.es/project/send-me-love)" stalled for weeks while she worked on other projects. Then, watching cherry blossoms in Tokyo, she realized flowers grow on branches, and branches are fractals, a problem computers solved long ago. Putting the flowers on branches unlocked the layout.
- **Admit it isn't working and switch.** Before her last piece, "[One Amongst Many](https://www.datasketch.es/project/one-amongst-many)," Wu spent two years trying to make something from Taylor Swift's work. She made plenty of visuals but could not figure out what story to tell. She switched to something already in progress: a physical installation she built with two collaborators during her residency at NYU's Interactive Telecommunications Program (ITP), a master's program that mixes art and technology.

## What research has seen in the design process

The book is the authors' experience, not research. But two studies have watched designers make graphics from data, and what they saw is close to the write-ups.

[Bigelow et al. (2014)](https://sci.utah.edu/~vdl/papers/2014_avi_reflections.pdf) observed and interviewed 15 designers, some making infographics in the lab from datasets the researchers prepared, some working in hackathon teams. Every designer they observed started by sketching, and the data points in those sketches were drawn from an idea of what the data would probably look like. Those ideas were often wrong. One designer misread a single record and later had to redo the whole design. The researchers planted two outliers in a dataset; the two students who did not explore the data never found them. Designers kept refining non-data elements like color and type, while the mapping from data to graphics barely moved until real data broke an assumption. One design educator said students want to jump to solutions, and "it is very hard to explain that most of your time spent creating a visualization is with data."

That is almost exactly Wu's travel-photo month. The difference is in the remedy. Bigelow's study aimed to improve design tools and concluded that tools should show designers real data earlier. The Data Sketches authors can code, so their remedy was to sketch in code.

[Walny et al. (2015)](http://sheelaghcarpendale.ca/innovis/uploads/Publications/Publications/Walny2015_DataSketches.pdf) asked 22 participants, from novices to experts, to hand-draw the same small dataset with colored pencils: average ratings of how appropriate various behaviors are in different situations (such as on a date or in a restroom). Then they wrote down what they learned from the data. Analyzing 35 sketches, the researchers found two kinds of people tended to report deeper observations and questions. One drew the data as small stories, with stick figures acting out the situations. The other added categories not in the table, for example grouping behaviors into more and less physically active and comparing the groups. The authors stress that the study is exploratory, small, and not generalizable, and that it cannot tell whether drawing made people think more deeply or deeper thinkers drew that way.

As for whether making several drafts before choosing helps, design research has an experiment: [Dow et al.'s 2010 parallel prototyping study](https://www.cs.cmu.edu/~spdow/files/PrototypingParallel-TOCHI10.pdf) found that the group who made several drafts before getting feedback ended up with better results than the group who made one and revised it; see "[Diverge, Then Converge](/posts/design/2026-12-10-infographic-diverge-then-converge-en)." In the write-ups, the authors mostly carry one idea through; Wu's travel month sketched two directions, and neither survived contact with the real data.

One thing nobody measured: how much readers of these 24 pieces understood. The write-ups occasionally mention someone looking, such as Wu showing Hamilton's opening animation to a few people at d3.unconf, or Cairo advising her against a bubble-and-pie hybrid that might confuse readers. But the write-ups record no reader testing. That fits what the pieces are for; Bremer herself says she makes things for a small group of fellow enthusiasts. It also means the book teaches how to make the piece, not how to confirm readers understood it.

## Is the book still worth reading?

The technical details age. The D3 v4, Vue, and web 3D graphics libraries used in the write-ups all have newer versions or replacements, so copying code is not the point. The introduction itself says one reason for the book was that everything on the internet eventually bit-rots and needed an archive.

What lasts is the process. Most visualization books give you finished pieces and rules. Few write out a piece from topic choice, data gathering, failed sketches, stubborn bugs, and cut versions to the final hour count, and this one does it 24 times across two people. The website write-ups are free; read two and you will know whether you want the book. The book adds organized lessons and many images, and suits people who want to make custom, personal, or artistic pieces. If you mostly make news charts or dashboards, Cairo's reminder in the foreword still holds: when the goal is to help people decide, start from standard forms.

## The decisions rules don't cover can be written down

Choosing a chart, colors, and a title all have rules to look up: bars for this comparison, an accent color for this point. Data Sketches shows the gaps between rules: explore the data or sketch first, which idea to cut, how much time is enough, who should look at it. No rule answers these, but they can be recorded. The authors' write-ups are trade-off logs. With a log, someone else can check your judgment, and the next project can reuse it.

Making something is also not the same as readers understanding it. Most Data Sketches pieces are made for enthusiasts to explore, with no acceptance test. If your graphic is meant to make readers understand one thing, add a reader test after the trade-off log, using the checks in "[Infographic Design: Series Overview](/posts/design/2026-12-10-infographic-design-series-intro-en)."

## What you can do tonight

Take the next graphic you need to make through the Data Sketches workflow, and open a text file as your trade-off log:

1. **Plot the raw data first.** No design: use the fastest tool you have (your spreadsheet's default charts, or a charting library like Vega-Lite, which Wu recommends). Give each numeric column (amounts, counts, scores) a histogram to see the distribution and outliers; count records per date to spot gaps; count records per category (region, product). Columns like names or order numbers need no chart; just check for duplicates and blanks. Write one line in the log: what differed from what you expected.
2. **Then sketch.** On paper, draw two or three different directions, shapes only, no details. Write down the question each direction is trying to answer.
3. **Build a first version with the real data.** Write down which sketch assumption the real data broke.
4. **Log what you cut.** What, why, and how long it took.
5. **Show one person.** Don't ask whether they like it; ask them to say in one sentence what the graphic is telling them. If their sentence means the same as the conclusion you meant to convey, they understood it. Log what they said, what you changed, and what you didn't.

When you are done, look back at the log. The step that took the most time is usually the one to start earlier on your next graphic.

## References

- Bremer, N., & Wu, S. (2021). [Data Sketches: A journey of imagination, exploration, and beautiful data visualizations](https://www.routledge.com/Data-Sketches-A-journey-of-imagination-exploration-and-beautiful-data-visualizations/Bremer-Wu/p/book/9780367000080). A K Peters/CRC Press.
- Bremer, N., & Wu, S. [Data Sketches website](https://www.datasketch.es/) (the authors' write-ups for all 24 projects); [book page and sample](https://www.datasketch.es/book) (introduction, Cairo's foreword "Orthodoxy & Eccentricity," and parts of chapters).
- Write-ups cited: [Royal Constellations](https://www.datasketch.es/project/royal-constellations), [Four Years of Vacations in 20,000 Colors](https://www.datasketch.es/project/four-years-of-vacations-in-20-000-colors), [An Interactive Visualization of Every Line in Hamilton](https://www.datasketch.es/project/an-interactive-visualization-of-every-line-in-hamilton), [All Fights from Dragon Ball Z](https://www.datasketch.es/project/dragon-ball-z), [Olympic Feathers](https://www.datasketch.es/project/olympic-feathers), [Marble Butterflies](https://www.datasketch.es/project/marble-butterflies), [655 Frustrations Doing Data Visualization](https://www.datasketch.es/project/655-frustrations-doing-data-visualization), [dive fractals](https://www.datasketch.es/project/dive-fractals), [Cardcaptor Sakura](https://www.datasketch.es/project/cardcaptor-sakura), [Figures in the Sky](https://www.datasketch.es/project/figures-in-the-sky), [One Amongst Many](https://www.datasketch.es/project/one-amongst-many), [Beautiful in English](https://www.datasketch.es/project/beautiful-in-english), [Explore Adventure](https://www.datasketch.es/project/explore-adventure), [Send Me Love](https://www.datasketch.es/project/send-me-love), [Putting Emojis on the President's Face](https://www.datasketch.es/project/putting-emojis-on-the-presidents-face), [The Most Popular of Them All](https://www.datasketch.es/project/the-most-popular-of-them-all).
- Lupi, G., & Posavec, S. [Dear Data: The Project](http://www.dear-data.com/theproject).
- Bigelow, A., Drucker, S., Fisher, D., & Meyer, M. (2014). [Reflections on How Designers Design with Data](https://sci.utah.edu/~vdl/papers/2014_avi_reflections.pdf). *AVI 2014*. [doi:10.1145/2598153.2598175](https://doi.org/10.1145/2598153.2598175)
- Walny, J., Huron, S., & Carpendale, S. (2015). [An Exploratory Study of Data Sketching for Visual Representation](http://sheelaghcarpendale.ca/innovis/uploads/Publications/Publications/Walny2015_DataSketches.pdf). *Computer Graphics Forum*, 34(3). [doi:10.1111/cgf.12635](https://doi.org/10.1111/cgf.12635)
- Dow, S. P., et al. (2010). [Parallel Prototyping Leads to Better Design Results, More Divergence, and Increased Self-Efficacy](https://www.cs.cmu.edu/~spdow/files/PrototypingParallel-TOCHI10.pdf). *ACM TOCHI*.
