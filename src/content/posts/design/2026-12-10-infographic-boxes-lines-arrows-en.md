---
title: "Boxes, Lines and Arrows Are Not Decoration: Arrows Read as How It Works, Boxes Read as Belonging Together, Label Every Line, and When to Split into Two Diagrams"
date: 2026-12-10
category: design
type: guide
tags: [infographic, visualization, architecture, cognition]
lang: en
series:
  name: "Infographic Design"
  order: 50
tldr: "Add arrows and readers describe a diagram as how something works; remove them and they describe what it is made of. Arrows in one architecture diagram often mean calls, data flow and sequence at the same time, so write a verb on every line and give arrows with different meanings different line styles. To show both composition and operation, draw two diagrams, but readers answer worse when they have to piece an answer together across diagrams, so list the readers' questions before you split."
description: "What boxes, lines and arrows mean in a concept diagram: Larkin and Simon on why diagrams save effort, Tversky's review of what lines and boxes convey, Heiser and Tversky's arrow experiments, the line rules in C4 and Ilograph, the cost of splitting a diagram into parts, and the counter-evidence that diagrams did not beat text in architecture documents; with a composition version and an operation version of one agent architecture diagram."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-boxes-lines-arrows)

You need an agent architecture diagram for a technical article. You open a drawing tool, drag out four boxes for the model, the tools, the conversation history and the user, and connect them with a few arrows. It looks like an architecture diagram. Readers, though, come away thinking the model calls the tools by itself, that the conversation history is a separate service, and that every arrow points in the direction of a request. All of these misreadings come from lines that were added without much thought.

The conclusion first. Boxes, lines and arrows carry meaning of their own, and readers will read it: **arrows make readers read a diagram as "how it works," no arrows as "what it is made of," and boxes as "these belong together" or "this runs inside that."** Ideally every arrow in a diagram means one thing; when that is not possible, write the meaning on the line.

A word on the weight of the evidence: compared with data charts such as bar and line charts, concept diagrams (diagrams with no numbers, only boxes, lines and arrows) have far fewer experiments behind them. What follows rests on two experiments, one theoretical paper, one review, two practitioner guides from software architecture, and one result that points the other way.

## Why a diagram can take less effort than a paragraph

[Larkin and Simon's 1987 paper](https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/j.1551-6708.1987.tb00863.x) asks why a diagram is sometimes worth ten thousand words. They used computer simulation, not a participant experiment; how the simulation worked and which parts later experiments supported are covered in the paper guide "[When a Diagram Saves Effort](/posts/design/2026-12-10-infographic-larkin-simon-diagrams-en)".

Their argument is that a diagram and a text can hold exactly the same information and still differ in **how much work it takes to use them**. A diagram puts information that is used together in neighbouring places, so the reader does not have to search back and forth through a list of sentences. Relationships that a text leaves implicit, and that the reader has to infer, a diagram can show directly, to be recognised at a glance.

The benefit has conditions. The paper concludes that diagrams help only people who know how to use them, and that a diagram *can* group related information without guaranteeing that a particular diagram does. For anyone making diagrams, this means a diagram saves effort only when readers know which convention your boxes, lines and arrows follow. Mix the conventions and the time saved on searching turns into time spent guessing.

## Lines read as "connected," boxes as "belonging together"

The cognitive psychologist [Barbara Tversky's 2011 review, "Visualizing Thought"](https://www.tc.columbia.edu/faculty/bt2158/faculty-profile/files/2011_Tversky_VisualizingThoughts.pdf), sums up what people read into simple shapes in diagrams:

- **Lines mean connection or relation.** Draw a line between two things and readers assume they are related.
- **Boxes are containers.** Things inside a box are read as one category, different from things outside; what the category is based on is left for the reader to guess.
- **Arrows are asymmetric lines**, signalling a directed relation: sequence, cause, a path of motion, the direction of a force.

When the meaning of the shape matches what you want to say, the diagram is easy to read. When they conflict, readers follow the shape, not your intent. Tversky cites an example from network diagrams. Every device on a local area network (LAN) can talk directly to every other one, but to keep the drawing clean a LAN is usually drawn as a single horizontal line with devices hanging from it, like a clothesline. When information design students were asked for the shortest path between two devices, many answered that it had to pass through every device in between, as if walking down a street. The line's natural meaning, a route you travel along, overrode how the network actually connects.

So boxes and lines are not layout tools. Put a box around a few items and readers ask why they belong together; connect two boxes and readers ask what the relationship is. If you only want the page to look tidy, use alignment and white space rather than a box. For the experiments on grouping by enclosure versus position, see "[Make the Point Pop Out: Focus Beats Decluttering, with One Point, One Accent Color, Everything Else Gray](/posts/design/2026-12-10-infographic-focus-over-declutter-en)."

## Add arrows and readers describe how it works

For arrows there is a direct experiment. [Heiser and Tversky (2006)](https://doi.org/10.1207/s15516709cog0000_70) showed Stanford introductory psychology students a diagram of one of three mechanical systems (a car brake, a bicycle pump, a pulley system) and asked them to write down what it showed. Half saw a version with only the parts; the other half saw the same diagram with arrows added.

- **Reading:** Without arrows, participants mostly described what the parts looked like and where they were, in sentences like "the bicycle pump is a tall cylinder." With arrows, they mostly described the steps of operation, like "brake fluid travels down the tube and pushes the pistons." The paper counted how many operating steps each description mentioned; the arrow group mentioned about 80% more.
- **Drawing:** A second experiment reversed the task: students read a description and then drew a diagram. About two-thirds of those who read a description of how the system works drew arrows on their own; fewer than one in six of those who read a description of its structure did, and all of those were people who rated their own mechanical ability as high.

Describing a diagram and drawing one from text gave the same answer: to readers, an arrow means "what happens next." That is what makes arrows useful, since one arrow stands in for several verbs (push, turn, flow). The flip side is that if you only mean "A belongs to B" or "A relates to B" and draw an arrow, readers will fill in a process you never stated.

Keep the scope in mind: the participants were undergraduates, the diagrams were mechanical devices, and the measure was what they wrote, not how accurately they answered questions. Applying this to software architecture diagrams is our inference, not something the study tested; the two architecture guides below ask for the same thing.

## One arrow, many meanings

The trouble with arrows is how much they can mean. Tversky's review lists common uses: pointing out where to look, showing sequence, temporal or causal relations, showing motion or force, and more. She cites a survey of introductory science and engineering textbooks that found many diagrams using arrows with different meanings in the same diagram, with no visual way to tell them apart.

Software architecture diagrams are no different. Arrows in one diagram might mean "A calls B," "data flows from A to B," "A depends on B," or "A finishes before B starts." These can even point in opposite directions: A calls B to fetch data, and the data flows from B back to A.

Two widely used architecture guides both ask you to spell the meaning out:

- [The C4 model's notation recommendations](https://c4model.com/diagrams/notation): every line should represent a unidirectional relationship. Every line should be labelled, consistent with the direction and intent of the relationship (for example a dependency or data flow), as specifically as possible, avoiding single words like "Uses." Lines between containers should also name the technology or protocol.
- [Ilograph's "7 Common Mistakes in Architecture Diagrams"](https://www.ilograph.com/blog/posts/diagram-mistakes/): unlabeled arrows are "almost always wrong," because they tell the viewer that two resources are related somehow but not how. The exception is a set of arrows with the same meaning sitting close together, where repeating the label only adds noise.

The same Ilograph post also covers a misuse of boxes: a box inside a box is read as "runs inside" or "is part of." Its AWS example draws two availability zones inside a VPC, which leads newcomers to believe availability zones are resources of the VPC. They are not. This is Tversky's "boxes are containers" in practice.

Both guides are their authors' rules of thumb rather than experimental results, but they point the same way as the research above.

## Example: one agent, drawn as a composition view and an operation view

Back to the agent diagram from the opening. Its four boxes were missing one: the harness, the layer of code that wraps the model, runs the loop and actually calls the tools. What the model receives each time is called the context. Readers may be asking two kinds of question: "what is this agent made of?" and "when a question comes in, how does the system run?" The two questions need different lines, so draw two diagrams.

The composition view uses only boxes and position, with no lines at all:

```diagram
title: Composition view: no arrows, so readers see what it is made of
desc: Your service contains the harness, the tools and the context; the model API sits outside the service boundary and is run by the provider.
caption: Illustrative. A box inside a box reads as "runs inside," so the model API, which the provider runs, sits outside the boundary.
---
<svg viewBox="0 0 400 328">
  <rect class="dg-zone dg-zone--solid" x="16" y="16" width="368" height="208" rx="8"/>
  <text class="dg-sub" x="32" y="38" dominant-baseline="central">Your service</text>

  <rect class="dg-box dg-box--accent" x="40" y="60" width="320" height="56" rx="6"/>
  <text class="dg-label" x="200" y="80" text-anchor="middle" dominant-baseline="central">Harness</text>
  <text class="dg-sub" x="200" y="100" text-anchor="middle" dominant-baseline="central">Execution loop, permissions</text>

  <rect class="dg-box" x="40" y="140" width="148" height="60" rx="6"/>
  <text class="dg-label" x="114" y="161" text-anchor="middle" dominant-baseline="central">Tools</text>
  <text class="dg-sub" x="114" y="182" text-anchor="middle" dominant-baseline="central">Search, file I/O</text>

  <rect class="dg-box dg-box--store" x="212" y="140" width="148" height="60" rx="6"/>
  <text class="dg-label" x="286" y="161" text-anchor="middle" dominant-baseline="central">Context</text>
  <text class="dg-sub" x="286" y="182" text-anchor="middle" dominant-baseline="central">Chat history</text>

  <rect class="dg-box dg-box--link" x="112" y="256" width="176" height="56" rx="6"/>
  <text class="dg-label" x="200" y="276" text-anchor="middle" dominant-baseline="central">Model API</text>
  <text class="dg-sub" x="200" y="296" text-anchor="middle" dominant-baseline="central">Run by the provider</text>
</svg>
```

The operation view keeps only the four parties involved in one question. Every arrow carries a verb, and every arrow means the same thing: "this step hands something to whom."

```diagram
title: Operation view: a verb on every arrow, so readers see how it works
desc: The user asks a question; the harness sends the context to the model; the model returns the tool it wants called; the harness runs the tool and sends back the result; finally the harness gives the answer to the user.
caption: Illustrative. When a tool result comes back to the harness, the harness adds it to the context and sends it to the model again. The four middle steps repeat until the model stops asking for tools; only then does the harness hand the answer to the user. Every arrow means "hands something to."
step: The user asks a question, which goes to the harness
step: The harness sends the context to the model
step: The model returns the tool and arguments it wants called
step: The harness actually runs that tool
step: The tool returns its result to the harness for the next round
step: When the model stops asking for tools, the harness gives the answer to the user
---
<svg viewBox="0 0 400 432">
  <path class="dg-line" d="M120 208H172" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M228 184V92" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M276 88V180" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M228 256V348" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line" d="M276 352V260" marker-end="url(#arrow)" data-step="5"/>
  <path class="dg-line" d="M176 232H124" marker-end="url(#arrow)" data-step="6"/>

  <rect class="dg-box" x="16" y="188" width="104" height="64" rx="6"/>
  <text class="dg-label" x="68" y="220" text-anchor="middle" dominant-baseline="central">User</text>

  <rect class="dg-box dg-box--link" x="180" y="24" width="144" height="64" rx="6"/>
  <text class="dg-label" x="252" y="46" text-anchor="middle" dominant-baseline="central">Model</text>
  <text class="dg-sub" x="252" y="68" text-anchor="middle" dominant-baseline="central">Decides next step</text>

  <rect class="dg-box dg-box--accent" x="176" y="184" width="152" height="72" rx="6"/>
  <text class="dg-label" x="252" y="210" text-anchor="middle" dominant-baseline="central">Harness</text>
  <text class="dg-sub" x="252" y="232" text-anchor="middle" dominant-baseline="central">Execution loop</text>

  <rect class="dg-box" x="180" y="352" width="144" height="64" rx="6"/>
  <text class="dg-label" x="252" y="374" text-anchor="middle" dominant-baseline="central">Tools</text>
  <text class="dg-sub" x="252" y="396" text-anchor="middle" dominant-baseline="central">Search, file I/O</text>

  <text class="dg-edge" x="146" y="194" text-anchor="middle" dominant-baseline="central">Ask</text>
  <text class="dg-edge" x="218" y="136" text-anchor="end" dominant-baseline="central">Send context</text>
  <text class="dg-edge" x="286" y="136" text-anchor="start" dominant-baseline="central">Tool request</text>
  <text class="dg-edge" x="218" y="304" text-anchor="end" dominant-baseline="central">Run</text>
  <text class="dg-edge" x="286" y="304" text-anchor="start" dominant-baseline="central">Return result</text>
  <text class="dg-edge" x="148" y="246" text-anchor="middle" dominant-baseline="central">Answer</text>
</svg>
```

Each diagram fixes one of the misreadings from the opening. The operation view draws "tool request" and "run" as two separate arrows, so readers can see that the model only asks and the harness is what actually runs the tool. The composition view puts the context inside the service with nothing connected to it, so readers will not mistake it for a separate service. Merge the two and the operation arrows cut across the composition boxes, leaving readers to work out which lines mean "belongs to" and which mean "hands to."

## Should you split it into two?

Ilograph gives two reasons to split. One is mixing levels of abstraction in one diagram, such as connecting individual functions directly to a whole database service. The other is showing too many overlapping concerns, with resources, networking, availability zones and auto-scaling groups all stacked together. In both cases it recommends several diagrams, each covering one or two concerns.

Splitting has a cost. In [an eye-tracking study by Schreiber and colleagues (2024)](https://doi.org/10.1016/j.is.2024.102424), 46 participants read a business process model divided into several subprocesses and answered two kinds of question: ones whose answer sat within a single subprocess, and ones that needed several subprocesses. On the questions spanning subprocesses, accuracy dropped from nearly perfect to about three-quarters, and time taken, self-rated difficulty and how much their gaze jumped around while searching were all clearly higher. The authors' explanation is that splitting hides what is irrelevant, which helps local questions, but when the information a reader needs is spread across fragments, they have to stitch it back together themselves.

The study compared two kinds of question on the same already-split diagram, not split against unsplit, and the diagrams were business process models, not architecture diagrams. The judgment to take away: before splitting, list the questions readers will ask and see which diagram each answer lands in.

- **Every question lands in one diagram:** split. The composition view answers "what is there," the operation view "how it runs."
- **Many questions need both diagrams:** do not split. Instead, remove the components those questions do not need and keep one diagram.
- **Only a few questions span both:** split, but give each shared component the same name, position and colour in both diagrams so readers can match them up.

## Counter-evidence: in architecture documents, diagrams did not beat text

After all this advice on drawing, it is worth knowing that diagrams are not always better than text. In [an experiment published in 2011 by Heijstek, Kühne and Chaudron](https://scholarlypublications.universiteitleiden.nl/handle/1887/20225), 47 developers from academia and industry read software architecture documents and answered questions. Each architecture came in two versions, one mainly diagrams and one mainly text. There was no significant difference between the versions in correct answers or answering time; neither came out ahead. Most participants were not native English speakers, and the diagrams did not help them more either.

The study appears as chapter 6 of Heijstek's doctoral thesis, which also analyses how participants used the two kinds of material. Those who relied mostly on diagrams answered faster and rated diagrams as more effective, yet scored lower than those who relied mostly on text. The author describes this as diagrams giving some developers a false sense of confidence: they preferred inferring from the diagram over reading the text carefully. More experienced participants turned to the text more often. On the other hand, for most questions participants looked at the diagram first, using it as an overview.

This fits Larkin and Simon's condition: a diagram saves effort for readers who can use it, and only when it really places related information together. Diagrams are good at "what is there and how it connects," not at "why it was designed this way." Ilograph's seventh mistake is exactly a diagram with no accompanying text. An architecture diagram needs a paragraph alongside it that states the design reasons and the exceptions.

## Legends: C4 wants one, newsrooms drop them

C4 says every diagram should have a key or legend explaining shapes, colours, line styles and arrowheads. Newsroom chart guides say the opposite: drop the legend and label the data directly. "[Which Newsroom Chart Rules Have Evidence](/posts/design/2026-12-10-infographic-newsroom-rules-evidence-en)" covers that conflict and how to reconcile it: label directly for charts read once, and keep the legend for technical diagrams that are consulted repeatedly and use many symbols.

For boxes, lines and arrows you can satisfy both: write the verb on each line, and keep the legend only for what the words cannot show, such as "solid lines are synchronous calls, dashed lines are asynchronous messages." If a diagram has only one kind of arrow and every arrow is labelled, you can skip the legend.

## What you can do tonight

1. **Open the last architecture diagram you drew and write a verb next to every arrow.** If you cannot write one, you are not sure what that arrow means either. If the verb is "uses," replace it with something specific (calls, reads, writes, subscribes).
2. **Sort the verbs into kinds of relationship.** Use the four listed above: call, data flow, dependency, order. Count relationships, not distinct words. If there is more than one, decide whether to switch to different line styles or split into two diagrams.
3. **Where you only mean "belongs to" or "is related to," replace the arrow with a box or a line without an arrowhead.** Use a box inside a box only when something really runs inside or belongs to something else, such as the conversation history stored in your service.
4. **Before splitting a diagram, write down three questions readers will ask** and check that each answer sits in a single diagram.
5. **Add a paragraph under the diagram** with the design reasons the diagram cannot show.

For which content in a teaching article suits boxes and arrows, "[When a Teaching Article Should Use a Diagram](/posts/learning/2026-10-13-diagrams-in-teaching-articles-en)" has a comparison table; for choosing label words your readers understand, see "[Handling Terms, Symbols, and Formulas in a Teaching Article](/posts/learning/2026-10-14-notation-jargon-terminology-en)." All of this assumes you have first decided what judgment the reader needs to make; see "[Write Down the Reader's Judgment Before Choosing a Form](/posts/design/2026-12-10-infographic-task-before-form-en)."

## Self-check

**1.** Below are five arrows from a RAG system architecture diagram. Find at least three different meanings, then say what label each arrow should carry.

- User → API server
- API server → vector database
- Vector database → API server
- Document folder → embedding model (runs once every night)
- API server → monitoring service

<details>
<summary>Suggested answer</summary>

At least three meanings.

- **Call:** user → API server (label "HTTPS question"), API server → vector database (label "query similar passages").
- **Data flow:** vector database → API server (label "return passages"), the opposite direction from the call; API server → monitoring service (label "send logs").
- **Batch sequence:** document folder → embedding model (label "embed nightly"), which is not on the same timeline as live questions.

With all three mixed in one diagram, every line needs a label; make the batch arrow dashed, or move it to a separate "data preparation" diagram.

</details>

**2.** A colleague's diagram puts "Redis cache" inside the "API server" box because the API server uses it. How will readers read it?

<details>
<summary>Suggested answer</summary>

A box inside a box reads as "runs inside," so readers will think Redis runs on the API server's machine or in its process. If it is really a separate, independent service, draw it outside the box and connect the two with a line labelled "read/write cache."

</details>

**3.** An onboarding document needs to answer "what components make up this service" and "what steps does an order go through from checkout to shipping." The question newcomers ask most is "when an order gets stuck at a step, which component is at fault?" One diagram or two?

<details>
<summary>Suggested answer</summary>

The most common question needs both views, so by the rule above it should be answerable from one diagram: draw the operation view and write the responsible component next to each step. The composition view can still sit alongside, answering only "which components exist," with component names identical to those in the operation view.

</details>

## References

- [Larkin & Simon, Why a Diagram is (Sometimes) Worth Ten Thousand Words (Cognitive Science, 1987)](https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/j.1551-6708.1987.tb00863.x)
- [Tversky, Visualizing Thought (Topics in Cognitive Science, 2011)](https://www.tc.columbia.edu/faculty/bt2158/faculty-profile/files/2011_Tversky_VisualizingThoughts.pdf)
- [Heiser & Tversky, Arrows in Comprehending and Producing Mechanical Diagrams (Cognitive Science, 2006)](https://doi.org/10.1207/s15516709cog0000_70)
- [C4 model, Notation](https://c4model.com/diagrams/notation)
- [Ilograph, 7 Common Mistakes in Architecture Diagrams](https://www.ilograph.com/blog/posts/diagram-mistakes/)
- [Schreiber, Abbad-Andaloussi & Weber, On the cognitive and behavioral effects of abstraction and fragmentation in modularized process models (Information Systems, 2024)](https://doi.org/10.1016/j.is.2024.102424)
- [Heijstek, Kühne & Chaudron, Experimental Analysis of Textual and Graphical Representations for Software Architecture Design (ESEM, 2011)](https://doi.org/10.1109/esem.2011.25)
- [Heijstek, Architecture Design in Global and Model-Centric Software Development (Leiden University doctoral thesis; chapter 6 is an extended version of the paper above)](https://scholarlypublications.universiteitleiden.nl/handle/1887/20225)
- [Which Newsroom Chart Rules Have Evidence: Direct Labels, Gray-Plus-One-Accent and Zero-Based Bars Are Safe; Legends and Boxes Depend on Context](/posts/design/2026-12-10-infographic-newsroom-rules-evidence-en)
- [Make the Point Pop Out: Focus Beats Decluttering, with One Point, One Accent Color, Everything Else Gray](/posts/design/2026-12-10-infographic-focus-over-declutter-en)
- [Write Down the Reader's Judgment Before Choosing a Form: Charts or Tables for Reading Values, Ranking, Trends and Outliers](/posts/design/2026-12-10-infographic-task-before-form-en)
- [When a Teaching Article Should Use a Diagram: Flows, Trees, Step-by-Step Traces, and Comparisons](/posts/learning/2026-10-13-diagrams-in-teaching-articles-en)
- [Handling Terms, Symbols, and Formulas in a Teaching Article: Evidence on Jargon, Where Definitions Go, English Terms, and Notation](/posts/learning/2026-10-14-notation-jargon-terminology-en)
