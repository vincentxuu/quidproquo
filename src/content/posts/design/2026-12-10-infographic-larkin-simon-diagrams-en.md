---
title: "When a Diagram Saves Effort: Larkin & Simon's 1987 \"Why a Diagram is (Sometimes) Worth Ten Thousand Words\", the Experiments That Followed, and a Counterexample"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, paper-reading, cognition]
lang: en
series:
  name: "Infographic Design"
  order: 52
tldr: "Given the same information, a diagram beats text when the facts used together sit in one place and the eye can see relations that text makes you compute, provided the reader knows how to read that kind of diagram. Later experiments found pulley problems several times faster with a diagram, but diagrams built on arbitrary symbols did not help, and in software architecture documents diagrams and text produced the same accuracy."
description: "A reading guide to Larkin and Simon's 1987 classic: how it uses computational models rather than human experiments to explain why diagrams save effort, how the pulley and geometry examples work, which parts later experiments by Cheng, Bauer and Johnson-Laird, and Blake et al. supported, what Heijstek's architecture-document experiment contradicted, and how to decide whether a piece of content should be a diagram or text."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-larkin-simon-diagrams)

In 1987, Jill Larkin, who studied physics problem solving at Carnegie-Mellon, and Herbert Simon published "[Why a Diagram is (Sometimes) Worth Ten Thousand Words](https://mechanism.ucsd.edu/bill/teaching/F12/cs200/Readings/larkin.whyadiagramissometimesworth.1987.pdf)" in *Cognitive Science*. The title plays on the old adage, and the first paragraph takes a small swipe at it: Bartlett's Quotations calls it a Chinese proverb, but when the authors asked, the Chinese seemed never to have heard of it.

The word that matters in the title is the one in parentheses, "Sometimes". The paper's question is this: why is the same information easy to work with as a diagram and hard to work with as text, and when does that advantage disappear? Researchers in diagrammatic reasoning have treated it as a starting point for the forty years since.

After reading this you should be able to do one thing: given a piece of content, decide whether it should be a diagram or text, and, if you draw it, know the three things to check so the diagram actually saves the reader effort.

## What the paper sets out to show

The abstract states the claim directly:

> Diagrammatic representations also typically display information that is only implicit in sentential representations and that therefore has to be computed, sometimes at great cost, to make it explicit for use.

In plain terms: what text leaves unsaid, so that readers must work it out, a diagram often simply shows. In text, those things cost effort to compute.

The conclusion then pulls the scope back in:

> None of these points insure that an arbitrary diagram is worth 10,000 of any set of words.

An arbitrary diagram does not automatically beat text. A diagram saves effort only if it is built to use these advantages, and only for people who know how to read it. The whole paper is about the conditions between those two sentences.

## Same information, different computational cost

The paper starts with a distinction (Simon had proposed it in 1978; this paper applies it to diagrams and text):

- **Informational equivalence**: each representation can be inferred from the other.
- **Computational equivalence**: on top of that, anything easy to infer in one is equally easy in the other.

Diagrams and text can be informationally equivalent without being computationally equivalent. The authors deliberately made the information on both sides identical, so any difference has to come from use.

They then split problem solving into three operations:

- **Search**: finding the few facts the next inference needs.
- **Recognition**: seeing that the facts at hand match the conditions of a rule.
- **Inference**: applying the rule to get a new fact.

Text is laid out one statement after another, so finding something means scanning from the top, and the facts you need may be far apart. A diagram indexes information by position on a plane. Look at a location and everything there arrives at once; related things are often right next door.

The authors stress that the advantage depends on whether the reader's head contains matching rules. They give two examples. Spoken Serbian and Croatian are almost identical, but Serbian is written in Cyrillic and Croatian in the Roman alphabet, so each side reads the other's newspapers only with difficulty. Physics professors complain that students "refuse to draw diagrams"; the authors reply that if students lack the rules for making physics inferences from a diagram, the diagram really is of little use to them.

The paper has no human participants. The authors wrote the solution process under each representation as a production system (a set of "if this condition holds, do this" rules, the standard way to simulate human problem solving at the time), then counted how many facts each step had to inspect. The two examples below were computed that way.

## The pulley problem: savings in search

The first problem comes from introductory mechanics: three pulleys, two weights, several ropes. Given one weight, find how many times heavier the other is. The problem is three paragraphs of text describing which rope runs over which pulley and what hangs from what. The authors note that everyone they had observed reached for pencil and paper and drew it.

Four rules suffice, for example "if a weight hangs from only one rope, that rope's tension equals the weight" and "a rope running over a pulley has the same tension on both sides". Working up from the known weight takes seven steps.

The hard part is not the inference but finding the data. The authors encoded the problem as an ordered list of statements, assumed the program's attention can only scan the list one statement at a time from the top, and counted [138 statement checks](https://mechanism.ucsd.edu/bill/teaching/F12/cs200/Readings/larkin.whyadiagramissometimesworth.1987.pdf) across the seven steps. The first and last steps cost the most, because their rules require that "no other rope supports it", and establishing "no other" means reading the whole list.

```diagram
title: In the text version, the costliest steps are the two that check "no other rope"
desc: Statements inspected at each of the seven steps when the pulley problem is a text list: step 1, 25; step 2, 7; step 3, 20; step 4, 19; step 5, 14; step 6, 22; step 7, 31; total 138. Steps 1 and 7 must confirm that the weight hangs from no other rope, so they scan the entire list.
caption: Source: Larkin & Simon 1987, Table 2 (the computational model of the text version, not human measurements). The paper gives no matching count for the diagram version, only that each step looks at no more than two adjacent locations.
---
<svg viewBox="0 0 440 340">
  <text class="dg-sub" x="40" y="32" dominant-baseline="central">Statements inspected</text>
  <line class="dg-grid" x1="48" y1="60" x2="428" y2="60"/>
  <line class="dg-grid" x1="48" y1="140" x2="428" y2="140"/>
  <line class="dg-grid" x1="48" y1="220" x2="428" y2="220"/>
  <text class="dg-sub" x="40" y="60" text-anchor="end" dominant-baseline="central">30</text>
  <text class="dg-sub" x="40" y="140" text-anchor="end" dominant-baseline="central">20</text>
  <text class="dg-sub" x="40" y="220" text-anchor="end" dominant-baseline="central">10</text>
  <text class="dg-sub" x="40" y="300" text-anchor="end" dominant-baseline="central">0</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="114" y="244" width="36" height="56"/>
    <rect class="dg-bar dg-bar--soft" x="166" y="140" width="36" height="160"/>
    <rect class="dg-bar dg-bar--soft" x="218" y="148" width="36" height="152"/>
    <rect class="dg-bar dg-bar--soft" x="270" y="188" width="36" height="112"/>
    <rect class="dg-bar dg-bar--soft" x="322" y="124" width="36" height="176"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="62" y="100" width="36" height="200"/>
  <rect class="dg-bar dg-c-accent" x="374" y="52" width="36" height="248"/>
  <line class="dg-axis" x1="48" y1="300" x2="428" y2="300"/>

  <text class="dg-label dg-text--accent" x="80" y="86" text-anchor="middle" dominant-baseline="central">25</text>
  <text class="dg-sub" x="132" y="230" text-anchor="middle" dominant-baseline="central">7</text>
  <text class="dg-sub" x="184" y="126" text-anchor="middle" dominant-baseline="central">20</text>
  <text class="dg-sub" x="236" y="134" text-anchor="middle" dominant-baseline="central">19</text>
  <text class="dg-sub" x="288" y="174" text-anchor="middle" dominant-baseline="central">14</text>
  <text class="dg-sub" x="340" y="110" text-anchor="middle" dominant-baseline="central">22</text>
  <text class="dg-label dg-text--accent" x="392" y="38" text-anchor="middle" dominant-baseline="central">31</text>

  <text class="dg-sub" x="40" y="320" text-anchor="end" dominant-baseline="central">Step</text>
  <text class="dg-label dg-text--accent" x="80" y="320" text-anchor="middle" dominant-baseline="central">1</text>
  <text class="dg-sub" x="132" y="320" text-anchor="middle" dominant-baseline="central">2</text>
  <text class="dg-sub" x="184" y="320" text-anchor="middle" dominant-baseline="central">3</text>
  <text class="dg-sub" x="236" y="320" text-anchor="middle" dominant-baseline="central">4</text>
  <text class="dg-sub" x="288" y="320" text-anchor="middle" dominant-baseline="central">5</text>
  <text class="dg-sub" x="340" y="320" text-anchor="middle" dominant-baseline="central">6</text>
  <text class="dg-label dg-text--accent" x="392" y="320" text-anchor="middle" dominant-baseline="central">7</text>
</svg>
```

In the diagram version, the same data is indexed by location instead: every statement is attached to a place, and attention may move only to an adjacent place, meaning one mentioned in the same statement. At each step there are at most two adjacent places to look at, so the solver checks only the statements attached to those two places instead of reading the whole list; the occasional false start fails immediately. The paper gives no check count for the diagram version, so the two cannot be compared number for number; what changes is the search range, from the whole list down to two places. Same seven steps, same four rules, and search nearly vanishes.

The authors point out a second saving: labels. The text version needs codes like W1 and Rp to know that "the second weight" in paragraph three is the same object as in paragraph one. On a diagram, the same place is the same thing; there are no codes to match.

## The geometry problem: savings in recognition

The second problem is a geometry proof: two transversals cut two parallel lines and cross each other between them; one transversal bisects the segment of the other that lies between the parallels; prove that the two triangles formed are congruent.

The difficulty lies elsewhere here. The problem mentions no angles and never says where the triangles are, yet every theorem you need talks about alternate interior angles, vertical angles, and angle-side-angle. Reading only the text, the rules have nothing to match.

The authors' move was to write out, statement by statement, everything a person sees at a glance in the figure: intersection points, segments, angles, which side of a line a point lies on, the two triangles. Written out, these "perceptually obvious" elements came to [40 statements](https://mechanism.ucsd.edu/bill/teaching/F12/cs200/Readings/larkin.whyadiagramissometimesworth.1987.pdf); the actual geometric inferences added just 5 (including the final conclusion that the triangles are congruent). When the authors ran it as a program, the picture was the same: most of the steps went into adding these perceptual elements.

So most of the work in the text version goes into computing what the figure would show. Drawing the figure produces those elements, and looking at them costs almost nothing. The authors conclude that the biggest difference a diagram makes is in recognition. As for inference, both versions need the same four geometric inferences, and those four are what add the 5 statements above.

## It holds for things that are not spatial

Pulleys and geometry are spatial to begin with. The authors then asked whether these advantages survive when a diagram does not depict real space. They examined three "artificial" diagrams: the supply-and-demand graph from economics, free-body diagrams from physics, and an energy-level diagram of the hydrogen atom.

Supply and demand is the easiest to follow. Quantity runs along the horizontal axis, price up the vertical; demand slopes down, supply slopes up, and their intersection gives the equilibrium price and quantity. Add a tax of k dollars per unit and the supply curve shifts up by k, moving the intersection. Reading the graph you can see that the price rises, but by less than the tax (the new intersection sits higher than the old one by less than the k the supply curve moved up); the quantity traded falls; and the flatter the demand curve, the smaller the price rise and the larger the drop in quantity. The authors invite readers to try reaching the same conclusions with words or algebra alone.

All three diagrams share the same three properties: information used together sits together, labels are barely needed, and important information is carried by features the eye picks up at once, such as slopes and intersections. That moves the paper's claim from "spatial problems suit diagrams" to "laying relations out as positions saves effort".

## What the usual summary leaves out

The paper is often condensed to "diagrams beat text because related information is grouped together". That is half of it. The original adds three conditions that summaries tend to drop:

- **The information has to actually be grouped.** That a diagram can place things together does not mean this one does; that it lets you see something at a glance does not mean what you see helps solve the problem. The authors suggest this may be part of why some diagrams help and others do not.
- **The reader needs rules for reading that kind of diagram.** The final paragraph is blunt: diagrams are useful only to those who know how to exploit them, and problem solvers often also need to know how to draw a good one.
- **This is a computational model, not an experiment.** On mental imagery, the authors say they "have no new evidence to offer"; the numbers in the paper are counts of checks inside a program, not human response times. How much faster real people are with a diagram was left for others to measure.

## Which parts later experiments supported

### Cheng 2004: several times faster on pulleys, but not only because of search

Seventeen years later, Peter Cheng of the University of Sussex noted that apparently no one had directly tested whether people actually find the paper's pulley diagrams easier than text. He reported the first direct test at the [Diagrams 2004 conference](https://adrenaline.ucsd.edu/kirsh/fileupload/Diagrams/whay_diagrams_are_worth.pdf).

Thirty-six non-engineering undergraduates learned the same four pulley rules, then worked in one of three groups: diagram, table, or text. The table was deliberately included as a form between diagram and text. Its rows and columns line up related information, so it indexes by position, but it does not place related things side by side as a diagram does. Each person solved a simple, a medium, and a complex problem; solution time was measured. Accuracy was near perfect everywhere, so it was not compared.

Result: the text group took roughly [four to six times as long](https://adrenaline.ucsd.edu/kirsh/fileupload/Diagrams/whay_diagrams_are_worth.pdf) as the diagram group. The paper's basic claim held.

Two predictions failed. First, the table has positional indexing, so it should have come close to the diagram. In fact it beat text only on the most complex problem and overall behaved more like text. Cheng looked at the answer sheets: in 34 of 36, every cell of the table was filled in, including cells off the solution path. The table made facts easy to find but hid the structure of the whole system, so participants computed everything. People with the diagram could see how ropes and pulleys connected and follow the shortest path.

Second, positional indexing predicts that the diagram's advantage should grow with complexity. Instead it was largest on the simplest problem. That problem was symmetric, with a single rope joining the two weights, so, Cheng suggests, diagram users may have seen at a glance that the weights were equal. Text and tables do not reveal shortcuts like that.

Cheng's conclusion: positional indexing explains part of the effect, and the rest comes from the diagram showing the overall structure, which lets people plan before they compute. Larkin and Simon's model does not account for that.

### Bauer and Johnson-Laird 1993: diagrams can help inference, if they draw the possibilities

Larkin and Simon held that diagrams mainly help search and recognition, and that inference itself is largely independent of representation. Malcolm Bauer and Philip Johnson-Laird at Princeton quoted that passage in "[How diagrams can improve reasoning](http://modeltheory.org/papers/1993diags&reasoning.pdf)" and set out to challenge it.

The task was reasoning with double disjunctions, such as "Raphael is in Tacoma or Julia is in Atlanta, or both. Julia is in Atlanta or Paul is in Philadelphia, or both. What follows?" These are hard because you have to keep several possible situations in mind at once.

In a preliminary study, ovals stood for cities, a small square marked an inclusive "or", and a circle with a cross marked an exclusive one. The diagram group got 28% correct and the text group 32%: no help at all. The authors' diagnosis afterwards: the symbols were arbitrary, and the diagrams did not show which possibilities existed.

The main experiment used a different kind of diagram: an electrical circuit where parallel switches meant "or" and yoked switches meant that two things could not both hold; another version had people-shaped pieces fitting into matching city-shaped slots to complete a path. The participants were 48 Princeton undergraduates. Those who saw diagrams got [74% correct versus 46%](http://modeltheory.org/papers/1993diags&reasoning.pdf) for those who saw text, and they also answered faster.

The study cuts two ways. It supports Larkin and Simon's "show what is implicit": the diagram puts each possible situation in front of the reader, who no longer has to hold them in memory. It also corrects the original: when a diagram draws the possibilities an inference needs, the inference itself gets easier. The preliminary diagram, built on arbitrary symbols, shows the flip side: if the notation has to be learned and the structure is not drawn, the diagram is just text in another shape.

### Blake et al. 2021: what the eye picks up has to be the right fact

A concept close to Larkin and Simon's "perceptual inference" later came to be called a free ride: when you translate text into a diagram, the diagram makes explicit facts that the text would make you infer. [Blake, Stapleton, Rodgers, and Touloumis (2021)](https://link.springer.com/content/pdf/10.1007/s10849-021-09331-0.pdf) were the first to test it with participants, using set diagrams.

The material was relations among five sets ("everyone who visited A visited B", "no one visited both A and B"), and the questions asked for facts that required inference. Their first study had 404 online participants, who saw either text alone or text plus an Euler, linear, or Venn diagram. Adding an Euler or linear diagram clearly improved performance; adding a Venn diagram sometimes made it significantly worse, and one participant commented that the Venn diagrams "made things much more difficult, had to focus on descriptions."

Drawing the same relations in different ways changes whether what the reader sees at a glance is the thing they need. That matches the caution in Larkin and Simon's conclusion: every diagram makes some things easy to see, but nothing guarantees those things help.

## Counterexample: in software architecture documents, the diagram did not win

The experiments above are all problem solving, with a single right answer and rules taught in advance. What about real documentation?

[Heijstek, Kühne, and Chaudron (2011)](https://scholarlypublications.universiteitleiden.nl/download/1887/20225/8), presented at the software engineering symposium ESEM, tested exactly the setting where people assume a diagram is obviously right: software architecture documents. There were 47 participants, students from universities in New Zealand and the Netherlands plus a group of industry developers. Each architecture came with one page of text and one page of UML diagrams; some put most of the detail in the text (text-dominant), others in the diagrams (diagram-dominant), and the two were rotated. Participants answered 13 questions (for example, "Can component X directly authenticate users?") while being filmed and thinking aloud.

The results ran against intuition:

- Whether text or diagram dominated made no statistically significant difference to correct answers or to time (significant meaning the gap is too large to be plausibly chance). That does not prove the two are equally good; it only means this experiment could not tell them apart.
- Even for topology questions, "what connects to what", diagrams were not more effective.
- People who mainly used the text scored higher; people who preferred diagrams significantly overrated how effective diagrams were.
- 77% of participants were not native English speakers, and diagrams did not help them bridge the language gap. The farther a participant's native language was from English, the fewer correct answers.

Diagrams still had a role: on 10 of the 13 questions, participants looked at the diagram first, and they were more likely to be looking at it at the moment they answered a topology question. The authors recommend using both, and adding a text description even for topological information.

This does not contradict Larkin and Simon; it is a case where their conditions were not met. The boxes and arrows of an architecture diagram use a notation that has to be learned (UML; for what boxes and arrows are generally read to mean, see "[Boxes, Lines and Arrows Are Not Decoration](/posts/design/2026-12-10-infographic-boxes-lines-arrows-en)"), and the information a question needs is often spread across several diagrams or exists only in the text, such as what a component is responsible for. A diagram lets you see structure at a glance, but the questions often were not about structure.

## Is the paper still worth reading?

Yes, mainly for its distinction between informational and computational equivalence. It turns "should this be a diagram?" from a matter of taste into a question you can ask: how much effort does the reader's next inference cost on this diagram?

Keep its limits in mind while reading: it analyzes two worked problems and three kinds of diagram, assumes a solver who already knows the rules, and has no human participants. Later experiments broadly support its direction and fill in what it did not count: diagrams reveal overall structure (Cheng), and diagrams can help inference too (Bauer and Johnson-Laird). The correction that matters most for infographics comes from Heijstek: when the reader's task shifts from solving a problem to looking up a fact, the diagram does not necessarily win.

The paper runs 35 pages. Section 2, on the pulley problem, is the easiest to read and covers the whole argument in about ten pages. The geometry tables are hard going, and the authors themselves say the table is hard to understand "for good reason", which neatly demonstrates the cost of the text version.

## What this adds for people who make infographics

Designers usually start choosing a form from the judgment the reader needs to make (see "[Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)"). This paper explains the mechanism behind why a diagram helps: it saves the reader three kinds of effort, finding facts, seeing relations, and matching labels. Three things follow:

- The facts the reader needs should sit together on the diagram. Anything placed far apart, or that needs a legend or code to match up, just moves the search cost of text onto the diagram.
- What the diagram lets the reader see at a glance should be what the reader needs. Euler and Venn diagrams draw the same relations and make different things visible.
- The reader should be able to read the diagram. A diagram with notation that must be learned (UML, home-made symbols) is, for anyone who has not learned it, just text written another way.

Conversely, when none of the three holds, text or a table may be better. For looking up a single value or listing many attributes, a table is usually less effort (see "[When to Use a Table Instead of a Chart](/posts/design/2026-12-10-infographic-when-to-use-tables-en)"); for information that is not structural, such as what a component is responsible for, write a sentence. To judge how much weight a "research shows diagrams are better" claim can bear, apply the three questions from "[How Much Should You Trust \"Research Shows\"?](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en)": most of this paper's claims come from a computational model, and the direct human experiments number only a handful.

For which kinds of content in teaching articles suit which kinds of diagram, see "[When Teaching Articles Should Use Diagrams](/posts/learning/2026-10-13-diagrams-in-teaching-articles-en)".

## How to decide: diagram or text

Write down the one inference the reader needs to make, then ask three questions:

| Question | If yes | If no |
|---|---|---|
| Can the facts that inference needs sit together on the diagram? | Draw it, with those facts adjacent | Use text or a table, ordered the way the reader will look things up |
| Is the relation the eye picks up first (connection, symmetry, higher/lower, intersection) the one the reader needs? | Draw it, and make that relation the most prominent thing | Change the drawing, or just write it as a sentence |
| Can the reader understand the diagram without learning a notation? | The diagram can stand alone | Add a paragraph next to it that states the key relation |

Three yeses: the diagram will save the reader effort. One or two noes: first apply the "no" column of the table and change the drawing where you can; if it still cannot answer those questions, keep the diagram and write out those answers in text. Three noes: write text.

Something to do tonight: open an architecture or flow diagram you drew recently, write down the question readers most often ask about it, and circle every piece of information on the diagram that the answer needs. If the circles end up at opposite ends of the diagram, need a legend or codes to interpret, or the answer is not on the diagram at all, add a short paragraph under it that answers the question directly.

## References

- Larkin, J. H., & Simon, H. A. (1987). [Why a Diagram is (Sometimes) Worth Ten Thousand Words](https://mechanism.ucsd.edu/bill/teaching/F12/cs200/Readings/larkin.whyadiagramissometimesworth.1987.pdf). *Cognitive Science*, 11, 65–99. [DOI: 10.1111/j.1551-6708.1987.tb00863.x](https://doi.org/10.1111/j.1551-6708.1987.tb00863.x)
- Cheng, P. C.-H. (2004). [Why Diagrams Are (Sometimes) Six Times Easier than Words: Benefits beyond Locational Indexing](https://adrenaline.ucsd.edu/kirsh/fileupload/Diagrams/whay_diagrams_are_worth.pdf). In *Diagrams 2004*, LNAI 2980, 242–260. Springer.
- Bauer, M. I., & Johnson-Laird, P. N. (1993). [How diagrams can improve reasoning](http://modeltheory.org/papers/1993diags&reasoning.pdf). *Psychological Science*, 4(6), 372–378.
- Blake, A., Stapleton, G., Rodgers, P., & Touloumis, A. (2021). [Evaluating Free Rides and Observational Advantages in Set Visualizations](https://link.springer.com/content/pdf/10.1007/s10849-021-09331-0.pdf). *Journal of Logic, Language and Information*, 30, 557–600.
- Heijstek, W., Kühne, T., & Chaudron, M. R. V. (2011). Experimental Analysis of Textual and Graphical Representations for Software Architecture Design. *ESEM 2011*, 167–176. [DOI: 10.1109/ESEM.2011.25](https://doi.org/10.1109/ESEM.2011.25); full text as chapter 6 of Heijstek's PhD thesis ([Leiden University repository](https://scholarlypublications.universiteitleiden.nl/download/1887/20225/8))
- [Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)
- [When to Use a Table Instead of a Chart](/posts/design/2026-12-10-infographic-when-to-use-tables-en)
- [How Much Should You Trust "Research Shows"?](/posts/design/2026-12-10-infographic-kosara-haroz-replication-en)
- [When Teaching Articles Should Use Diagrams](/posts/learning/2026-10-13-diagrams-in-teaching-articles-en)
