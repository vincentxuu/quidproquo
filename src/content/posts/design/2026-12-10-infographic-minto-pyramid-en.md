---
title: "Who Made 'Conclusion First' the Rule? Minto's The Pyramid Principle, MECE, and the Experiments That Came Late"
date: 2026-12-10
category: design
type: deep-dive
tags: [infographic, communication, reading-guide, book]
lang: en
series:
  name: "Infographic Design"
  order: 25
tldr: "Conclusion-first became a consulting standard through Minto's report-editing work at McKinsey and the courses she taught afterward, not through controlled experiments; her pyramid asks for one conclusion on top and same-kind, non-overlapping groups beneath it. Small studies at Groningen found that readers unfamiliar with the format, people receiving bad news, and readers who do not recognize message titles as conclusions all stumble; a controlled training study was only preregistered in 2026 and has no results yet. Before you write a conclusion as a chart or slide title, check that your reader recognizes the structure and that the evidence below actually supports the sentence."
description: "A secondary-source guide to The Pyramid Principle without having read the full book: Minto's website and McKinsey alumni interview, Cornelis's explainers and Groningen studies, a 2026 preregistration, and the Traditional Chinese edition's reviews, covering the core claims (SCQ, MECE, conclusion first), why consulting adopted them, the criticism and evidence gap, and how to judge a chart title."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-minto-pyramid)

When people edit a chart or a slide deck, a colleague often says, "Put the conclusion at the top." In consulting that sentence is close to common sense, and its source is usually traced to Barbara Minto's *The Pyramid Principle*. Minto graduated from Harvard Business School in 1963 and joined McKinsey the same year as the firm's first female MBA professional hire; she stayed until 1973, and one of her jobs was editing consultants' reports. The Traditional Chinese edition, *[金字塔原理：思考、寫作、解決問題的邏輯方法](https://www.books.com.tw/products/0010369735)* (in Chinese), was published by 經濟新潮社 in 2007, translated by 陳筱黠.

This guide has not read the whole book. No authorized full text is available online, so it draws on Minto's [official website](https://barbaraminto.com/), a [2018 interview in McKinsey's alumni publication](https://web.archive.org/web/20180722213536/https://alumni.mckinsey.com/public_content/500186253), a [long explainer](https://lhcornelis.nl/piramideprincipe) and a [research summary](https://lhcornelis.nl/piramideprincipe-onderzoek/nuancing-the-pyramid-principle) by Louise Cornelis, who was once a communications specialist at McKinsey and later ran studies with master's students at Groningen, the [2026 preregistered study plan](https://www.psycharchives.org/en/item/b4f4cb7e-a812-47e2-aa6d-79580eecdfaa) by Marx and Hau, and the Traditional Chinese edition's retail page and [reader reviews](https://www.books.com.tw/booksComment/getCommemt/0010369735). It covers the book's core claims, why consulting adopted them, and the later discussion and tests, without going into chapter details.

After reading, you will be able to judge one thing: whether a chart or document title should state the conclusion, when to lead with situation and complication instead, and how to check that the evidence under the title actually supports that sentence.

## What Minto herself said: the pyramid is a tool for finding out what you think

In the 2018 McKinsey alumni interview, Minto described the method as a thinking tool: "The pyramid is a tool to help you find out what you think." Her point was that the pyramid forces you to pull information out of your head that you did not know was there, then develop it until the thinking is clear. Until you do that, she said, you cannot make good decisions about slides or video.

Her diagnosis of bad writing was equally direct: "The problem was the thinking, not the language. People were starting to write without working out their thinking in advance." In her view, a tangled report comes from thinking that was never worked out, not from clumsy prose. She reached that diagnosis while editing reports: after moving to London in 1966, she visited the Paris and Düsseldorf offices and saw the same problem everywhere, with findings, conclusions, and recommendations mixed together and no clear path leading to a recommendation.

Her rules come down to three. In the interview she said the point on top must be a summary of the points below, because it is derived from them; and you cannot derive a point from a group unless the ideas in the group are logically the same kind and in logical order. The group has to be MECE: mutually exclusive and with nothing left out (collectively exhaustive). She said she invented the abbreviation, then immediately amended the claim: the idea came from Aristotle, and she was the first to abbreviate it and apply it to checking groups of ideas.

The [official Concept page](https://barbaraminto.com/concept) puts the same claim in one sentence: your thinking becomes easy for a reader to grasp if you present your ideas as a pyramid under a single point. Communicating it then means guiding the reader down the pyramid.

As for editions, Minto first wrote the method as an internal McKinsey manual, *Skillful Writing through Structured Thinking*, and published it as a book later. The website's [textbook page](https://barbaraminto.com/textbook) says *The Pyramid Principle: Logic in Writing and Thinking* (1987) is the old version, reissued unchanged in 2002, while *The Minto Pyramid Principle: Logic in Writing, Thinking and Problem Solving* (1996) is the complete version she later stood behind, with twelve chapters and three appendices. Buyers of the English book need to know which one they are getting.

## What a pyramid looks like: one conclusion, same-kind reasons and evidence, situation–complication–question

```diagram
title: Pyramid: one answer on top, grouped support and facts below
desc: A single sentence answering the reader's question sits at the top, two to five same-kind supporting points beneath it, and facts and details at the bottom; the pyramid becomes more abstract upward and more concrete downward.
caption: Drawn from Minto's website and Cornelis's 1998 explainer; layer widths are illustrative, not to scale.
---
<svg viewBox="0 0 640 380">
  <polygon class="dg-box dg-box--accent" points="320,24 400,124 240,124"/>
  <polygon class="dg-box" points="240,132 400,132 480,232 160,232"/>
  <polygon class="dg-box" points="152,240 488,240 568,344 72,344"/>

  <text class="dg-label dg-text--accent" x="320" y="82" text-anchor="middle" dominant-baseline="central">Answer</text>
  <text class="dg-sub" x="320" y="104" text-anchor="middle" dominant-baseline="central">One sentence</text>

  <text class="dg-label" x="320" y="172" text-anchor="middle" dominant-baseline="central">2–5 support points</text>
  <text class="dg-sub" x="320" y="194" text-anchor="middle" dominant-baseline="central">Same kind, no overlap, complete</text>

  <text class="dg-label" x="320" y="282" text-anchor="middle" dominant-baseline="central">Facts and details</text>
  <text class="dg-sub" x="320" y="304" text-anchor="middle" dominant-baseline="central">Answer the level above</text>

  <text class="dg-small" x="397" y="100" dominant-baseline="central">More abstract</text>
  <text class="dg-small" x="458" y="184" dominant-baseline="central">Answers one level up</text>
  <text class="dg-small" x="546" y="300" dominant-baseline="central">More concrete</text>
</svg>
```

The pyramid has rules in two directions.

**Vertically**, the top is the one sentence that answers the reader's question, and each level below answers the question that the sentence above naturally raises, such as "Why?" or "How?" Cornelis's [1998 explainer](https://lhcornelis.nl/piramideprincipe) says every box should hold a complete sentence and every lower level should answer the level above; she reports that Minto asks for two to five supporting points per level, since one means you have not broken the idea down and more than five usually means you can group them first.

**Horizontally**, the points on one level should be the same kind, sit at the same level of abstraction, cover the whole without overlapping, and appear in a logical order. Three reasons can sit side by side; two reasons plus a follow-up action mix categories. That is what MECE means in practice.

There is also something placed before the pyramid: situation, complication, question. The website calls this the SCQ framework (Situation, Complication, Question); its job is to identify the question in the reader's mind, and the answer to that question is the main point at the top of the pyramid. Many Chinese readers know the sequence as SCQA, where the added A is the Answer, the sentence on top.

Cornelis uses a fictional example to show how it works. Peter has to write to Karin to say he cannot come to her Saturday party. The top of the pyramid is "I can't come to your party on Saturday." Beneath it are two reasons: he has to prepare for a family party next week with his sisters, and he has no ride home at night. The opening says "I was looking forward to coming" (situation), then "but two problems landed on Saturday" (complication); the reader naturally asks "So what?" (question), and the answer is the top line.

The example also exposes the method's weak spot. Reading "no ride home," Karin can ask why Peter cannot take a taxi, share a ride, or stay over. If she does not know that money is tight and none of his friends passes her way, the two reasons may read as excuses from someone who simply does not want to come. A pyramid helps a writer spot which level is still missing support; filling that gap still depends on understanding the reader.

## How it became a consulting standard

Its spread had nothing to do with experiments. Minto turned the pyramid shape she kept seeing while editing reports into a course taught in McKinsey offices around the world, and wrote the first manual. The interview quotes a former manager in the Cleveland office recalling that she became so successful that every office eventually used her part-time to improve associates' report writing. The manual was adopted from office to office, and colleagues began teaching newcomers themselves.

After the 1973 oil crisis and a major round of layoffs in the London office, Minto left McKinsey and started her own business. It grew by word of mouth; the interview says that in the 1980s and 1990s she sometimes taught four courses in a month, and that clients included Accenture, Bain, and every other major consulting firm. The same interview notes that McKinsey's Embark program for new hires still teaches the method.

The official website describes it as the de facto standard at major consulting firms and professional organizations; that is the author's side of the story. The mechanism of diffusion, though, is visible: it became a course and a manual inside McKinsey, then traveled through departing consultants, external courses, corporate training, and clients. The method offered three useful things: a handout on which a trainer could mark up a participant's actual report, a short list of rules to memorize and check (MECE, conclusion first, SCQ), and an easy justification for a boss or client: executives are short on time, so give them the point first.

There is also a period detail. Minto told the alumni magazine that consulting in those years was busy inventing analytical frameworks and writing manuals for them; she was one of the people who turned "how to write" into a framework too. The method's survival is tied to how well it fit consulting's daily work: a report owes the client a clear recommendation, and consultants often have two or three days to squeeze their thinking into a memo or a deck.

Cornelis noted in 1998 that putting the conclusion first works much like a news lead: both assume a reader who may only look at the beginning, and both try to deliver the news up front.

In Taiwan, after the Traditional Chinese edition appeared in 2007, *[Manager Today](https://managertoday.com.tw/articles/view/1332)* (in Chinese) recommended it in 2008 and said the book had "become very popular in the past two years," also describing it as the root of Kenichi Ohmae's topic-tree technique. That shows how the rule traveled in Taiwan's business world: through translations of consulting practice, business-media recommendations, and workplace training, until it came to feel like the obvious way to write.

## What later research and criticism found: small experiments, bad news, and reader habits

The method has been around for more than four decades, but controlled academic tests are scarce. The authors of the 2026 preregistration state plainly in their abstract: "its effectiveness has not been examined in controlled empirical studies." The closest evidence comes from a master's class at Groningen that Cornelis taught, where she and her students studied the method. She had worked at McKinsey and later in academia, knew the method from the inside, and published the limitations of the work. These were classroom studies, not large randomized controlled experiments, so she and other authors still describe the method as lacking controlled tests.

Her [2011 research summary](https://lhcornelis.nl/piramideprincipe-onderzoek/nuancing-the-pyramid-principle) blends seven small projects and concludes that the principle has "room for nuancing," or perhaps even a need for it. Several findings speak directly to anyone who makes charts:

- **Bad news turns conclusion-first into coercion.** In one experiment, readers saw two versions of an advisory letter about changing a university cafeteria's opening hours: one with good news (longer hours) and one with bad news (shorter hours). Readers called the bad-news version forced, compulsory, and imposed, and many could not identify the main message.
- **Readers vary widely in how much directness they accept.** Some liked a pyramidal text as direct, personal, short, and to the point; others found it too direct and too self-confident, even less professional. What readers were used to in a genre shaped their reaction.
- **Putting the main message first was not itself confusing; the title system was.** Hardly any reader started a report from the end. What confused them was a table of contents without familiar words such as "conclusion" and "recommendations": most did not recognize the message-style headings as the conclusions. Cornelis's formulation is that readers do not read a report's table of contents the way they read newspaper headlines, and she called this an important weakness: a structure should explain itself.
- **It is unclear whether applying the whole method is worth the effort.** Writers found it hard to apply; readers valued clear structure and concise style, which have more than one route. The experiments could not separate "good writing in general" from "the pyramid." The main gain for writers may be preparation, being forced to think before writing, which is not exclusive to the pyramid either.
- **It leans heavily on rational logic.** Seen through later work on creativity, metaphor, association, and narrative, the pyramid looks one-sided.

Cornelis's 1998 essay raises earlier criticisms as well. She separates the pyramid from a linear document: a pyramid is a hierarchy while a document is read line by line, so tipping the pyramid on its side to put the conclusion first is a choice; for sensitive or bad news, putting the conclusion last can make sense, and she argued that Minto never cleanly separated structure from presentation order. Groupings are not given in the world either: a tomato is a fruit to a biologist and a vegetable to a cook, and categorizing is the writer's interpretation. On logical arguments, she judged Minto's treatment too thin and some examples short of a necessary conclusion; situation–complication–solution is not the same as premise–premise–conclusion. Finally, she questioned the genre claim: the method suits advisory reports with one recommendation, while a detective novel built this way would lose its suspense, and academic papers and some policy documents conventionally leave the conclusion until the end.

Later master's theses continued the familiarity thread. A [2013 article](https://lhcornelis.nl/verschenen/verschenen-je-gaat-het-pas-zien-als-je-het-doorhebt/) (in Dutch) captured the phenomenon as "you only see it once you get it": readers unfamiliar with the pyramid looked for words such as "conclusions" and "recommendations" in a report, got lost when they were absent, and recognized the structure only once they knew it. A [small 2014 study](https://lhcornelis.nl/schrijftips/voor-kenners-leest-piramidale-tekst-beter/) (in Dutch) gave a report in two versions to eleven readers who knew the method; they read the pyramidal version more selectively, spent less time on it, and asked themselves more knowledge-building questions as they read. Another [2014 study](https://lhcornelis.nl/schrijftips/tijdens-het-schrijven-denken-aan-de-lezer/) (in Dutch) interviewed writers and found that those using the pyramid thought more about what the reader needed to hear, though mostly while writing rather than while planning. Cornelis also observed that the pyramidal advisory letters were noticeably shorter, but the thesis did not treat length or quality as a study variable. These are unpublished master's theses with very small samples, some relying on retrospective interviews; they are not strong evidence. The direction, though, is consistent: the method may serve readers who already know it, while readers outside that world need to be taught how to read it.

## The 2026 preregistration: someone will finally test it, but not whether readers understand better

In March 2026, PsychArchives posted a preregistration by Lisa Marx and Robin Hau titled "Bridging the Theory–Practice Gap in Structured Communication: Evaluating the Minto Pyramid Principle Under Massed and Spaced Training." Someone is finally planning a controlled test of the Minto method, but note what it tests: training.

In a cluster-randomized field design, student trainer teams are randomized to massed or spaced training and each team delivers a 360-minute Minto-based intervention to six adult participants. Outcomes are measured before training, after training, and one week later, using multiple-choice knowledge items, rewrite tasks, and storyline sketches; three peer raters blind to the measurement occasion rate competence. The planned sample is 60 to 72 adults. As of December 2026, only the plan is public; there are no results.

Even when results appear, they will not answer a different question: whether a text or graphic structured as a pyramid is clearer or more persuasive to readers than a conventional structure. The study tests whether people who learned the method can organize arguments better, which is a training effect; it does not compare two versions of a document read by an audience. In other words, the writing rule consulting has used for more than four decades still lacks a controlled study of its direct effect on readers as of 2026.

As for writing the conclusion into a title itself, two other pieces in this series cover the experiments: conclusion titles made chart readers feel the task took less effort and look better, without improving answer accuracy, and titles framed in opposite ways could steer readers toward opposite conclusions (see [Should a chart title state the conclusion?](/posts/design/2026-12-10-infographic-conclusion-titles-en)); in the assertion–evidence slide experiments, the advantage of a sentence title disappeared when the comparison group also had equally good visuals (see [Writing a slide title as a full sentence](/posts/design/2026-12-10-infographic-assertion-evidence-slides-en)). Those studies test title and slide design, not Minto's full pyramid; don't lump them together.

## Is it still worth reading, and how to use it in charts

If you want a method for organizing your thinking and checking a structure for holes, the book is still worth reading. Its value is forcing you to answer "What is the reader's question?" first, put the answer on top, and then check whether each level below is the same kind of idea and covers everything. The same move works for charts: write the one-sentence conclusion first, then find the data point or visual that supports it. If you are looking for proof that conclusion-first works in controlled experiments, this book does not provide it; it is a practical rule reproduced through consulting training, not a law of perception established by experiments.

Two things to know before you read. First, Minto's website treats the 1996 *The Minto Pyramid Principle* as the authoritative edition, while the 1987 edition has only nine chapters; the Traditional Chinese edition is 經濟新潮社's 2007 translation. Second, some readers on the books.com.tw review page complained that the translation was stiff, one saying it read as if the original had been dropped into translation software; others found it useful. When the Chinese gets hard to follow, the free Concept page on Minto's website and the McKinsey interview can help recover the original sense.

Put back into the question of whether a rule has experimental evidence, is only a consensus, or is the author's claim: Minto's conclusion-first is mainly an author's claim plus an industry consensus, with the experiments still catching up. That does not make it useless; it may well help many writers clarify their thinking. It only means the direction, conditions, and size of that benefit cannot be established by saying "every consulting firm writes this way."

For infographics and slides, split the rule into three judgments:

1. **A conclusion title is the top of a pyramid, not decoration.** If the title says "Plan B closed the gap to 200 people in eight months," the chart below has to let readers see that relationship. When the chart and the title say different things, readers often believe the title and miss the other side of the chart; for contested topics where readers must weigh two sides, a topic or question title may be more honest.
2. **Ask whether your reader recognizes the format.** With internal decision makers and clients used to consulting reports, conclusion titles and MECE groups work well. With general readers, external clients, or a first-time audience, a message title can read like a news headline; readers may not treat it as the outline of the whole document. This is exactly where Cornelis's studies got stuck: readers did not fail to understand the conclusion; they failed to recognize that a heading already was the conclusion.
3. **For bad news and contested topics, reverse the order.** A pyramid's hierarchy can be presented in different orders; Cornelis wrote in 1998 that for sensitive messages, laying out the situation and facts first and ending with the conclusion can fit better. In her small experiment, bad news delivered conclusion-first felt like an order. In a chart, that can look like a title saying "We are cutting service" without first saying why, and readers put up their guard before they read the evidence.

## Three checks you can run tonight

Take your next chart, slide, or memo and spend ten minutes on these three checks:

1. **Write the top sentence, then cover it.** Turn the title into a full conclusion, such as "Plan A draws fewer complaints because returns take one step." Cover the chart and read only that sentence; then uncover the chart and point to the data point or visual that supports the reason after "because." If you cannot point to it, revert to a topic title or add the missing evidence to the chart.
2. **Lay out one level of support.** Write two to five reasons or pieces of evidence under the title and check that they are the same kind, do not overlap, and cover the ground without gaps. If one layer mixes a cause with a recommendation, split them into different levels; if there are more than five, group them and write a summary sentence above.
3. **Give a stranger a ten-second test.** Show someone unfamiliar with the topic only the title and the first paragraph, and ask: "What is the main answer this chart or document is giving?" If they cannot say it, or name a different point, the structure is not plain enough for them; add a situation–complication–question opening or a plain sentence next to the title saying "The point of this chart is…." If the message is bad news, ask one more question: "Does this make you feel pushed into accepting something?" If it does, move the conclusion later and lead with context and evidence.

## References

- [The Minto Pyramid Principle official website](https://barbaraminto.com/)
- [The Minto Pyramid Principle: Concept](https://barbaraminto.com/concept)
- [The Minto Pyramid Principle: Textbook](https://barbaraminto.com/textbook)
- [Barbara Minto: "MECE: I invented it, so I get to say how to pronounce it"](https://web.archive.org/web/20180722213536/https://alumni.mckinsey.com/public_content/500186253) (McKinsey alumni publication, May 3, 2018; 2018 Wayback snapshot)
- [Louise Cornelis, "Structureren volgens het piramideprincipe"](https://lhcornelis.nl/piramideprincipe) (originally published in Tekst[blad], 1998; in Dutch)
- [Louise Cornelis, "Nuancing the pyramid principle"](https://lhcornelis.nl/piramideprincipe-onderzoek/nuancing-the-pyramid-principle) (January 18, 2011)
- [Louise Cornelis, "Verschenen: 'Je gaat het pas zien als je het doorhebt'"](https://lhcornelis.nl/verschenen/verschenen-je-gaat-het-pas-zien-als-je-het-doorhebt/) (October 1, 2013; on an article in Studies in Taalbeheersing 4; in Dutch)
- [Louise Cornelis, "Voor kenners leest piramidale tekst beter"](https://lhcornelis.nl/schrijftips/voor-kenners-leest-piramidale-tekst-beter/) (January 22, 2014; on Born's 2014 master's thesis; in Dutch)
- [Louise Cornelis, "Tijdens het schrijven denken aan de lezer"](https://lhcornelis.nl/schrijftips/tijdens-het-schrijven-denken-aan-de-lezer/) (December 29, 2014; on Werkman's 2014 master's thesis; in Dutch)
- [Lisa Marx & Robin Hau, Bridging the Theory–Practice Gap in Structured Communication](https://www.psycharchives.org/en/item/b4f4cb7e-a812-47e2-aa6d-79580eecdfaa) (PsychArchives preregistration, March 30, 2026)
- [金字塔原理：思考、寫作、解決問題的邏輯方法 (經濟新潮社, 2007)](https://www.books.com.tw/products/0010369735) (in Chinese)
- [books.com.tw reader reviews](https://www.books.com.tw/booksComment/getCommemt/0010369735) (in Chinese)
- [Manager Today, "【邏輯力】你是下一個邏輯達人？"](https://managertoday.com.tw/articles/view/1332) (July 21, 2008; in Chinese)
