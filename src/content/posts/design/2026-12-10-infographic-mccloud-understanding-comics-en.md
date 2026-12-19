---
title: "How One Panel Jumps to the Next: Scott McCloud's Understanding Comics, the Six Panel Transitions, the Infinite Canvas, and Data Comics"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, cognition]
lang: en
series:
  name: "Infographic Design"
  order: 76
tldr: "McCloud describes six kinds of transitions between adjacent panels — a small step in time, a full action, another subject or angle in the same scene, a new scene, or no relation — and argues that readers fill the gap between panels themselves. The taxonomy comes from the author's direct observation, not from experiments. Use it to audit the jumps in a multi-panel infographic; data-comics experiments support panels in some tasks, but too much repetition between panels hides what changed."
description: "A reading guide to Scott McCloud's Understanding Comics based on the author's website, TED talk and interviews, contemporary reviews, critiques by Horrocks and Cohn, and later data-comics and event-model research: the definition of comics, closure, the six panel transitions, the Big Triangle, the infinite canvas, and how to use the six transitions to check a sequence of infographic panels."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-mccloud-understanding-comics)

In 1993 the American cartoonist [Scott McCloud](https://scottmccloud.com/) wrote a book about comics in comics form: *Understanding Comics: The Invisible Art* (published in Traditional Chinese as 《漫畫原來要這樣看》 by 愛米粒 in 2017; [bookseller listing](https://www.sanmin.com.tw/product/index/007061981)). At the time, English-language criticism rarely treated comics as an art form with a grammar of its own. McCloud wanted to clear away the assumption that comics meant cheap superhero books for kids and then answer a basic question: why does putting one picture next to another let us show time, tell a story, and convey an idea? The book has since been translated into 16 languages and shows up on reading lists for data visualization, game design, and interface design ([publisher page on McCloud's site](https://scottmccloud.com/2-print/1-uc/)).

I have not read the whole book. This guide draws on McCloud's own public material — the book page on his website, his interactive Big Triangle walkthrough, his [TED talk](https://www.ted.com/talks/scott_mccloud_the_visual_magic_of_comics), his [99% Invisible interview](https://99percentinvisible.org/episode/speech-bubbles-understanding-comics-scott-mccloud/transcript), [Gunnar Swanson's long interview](http://www.gunnarswanson.com/writing/McCloudInterview.pdf), and his [writing on the infinite canvas](https://scottmccloud.com/4-inventions/canvas/) — plus contemporary [reviews](https://www.publishersweekly.com/978-1-56862-019-0), critiques by comics scholars Dylan Horrocks and Neil Cohn, a 2024 event-model experiment by Brich and colleagues, and research papers on data comics. What follows covers the book's core claims, the discussion they started, and later research; it does not go chapter by chapter.

After reading, you can do one thing: use the six panel transitions as a checklist and ask of every adjacent pair in your multi-panel infographic or explainer, "What jumps from this panel to the next, and what does the reader have to fill in?" Then decide where to add context and where to spell out what changed.

## What the book argues: comics arrange images to trade space for time

McCloud starts by redefining the problem. He accepts his mentor Will Eisner's term "sequential art" but finds it imprecise, since animation is also a sequence of images; in the [99% Invisible interview](https://99percentinvisible.org/episode/speech-bubbles-understanding-comics-scott-mccloud/transcript) he recalls settling on "juxtaposed pictorial and other images in deliberate sequence." He puts the essential element more plainly in the same interview:

> The essential elements of comics are just putting one picture after another, and substituting space for time.

Put one picture beside the next, and moving from one space to another becomes moving from one moment to the next. In his [TED talk](https://www.ted.com/talks/scott_mccloud_the_visual_magic_of_comics) he sums this up as "space equals time": read one panel to the right and time steps forward; enlarge a panel or widen the gap and the pace slows down. This idea links size, distance, and order on the page to the feeling of time, and it is the starting point for his analysis of comics.

What about the part between panels that is never drawn? McCloud calls the reader's act of connecting across that gap "closure." [Cohn's 2010 paper](https://visuallanguagelab.com/P/NC_Time%26Transitions.pdf) quotes the book (citing p. 67):

> Comics panels fracture both time and space, offering a jagged staccato rhythm of unconnected moments. But closure allows us to connect these moments and mentally construct a continuous unified reality.

A panel transition, then, is really a designed gap that the reader can bridge. If adjacent panels share enough cues, readers fill in what happened between them; if the cues are too thin, they get stuck or infer the wrong thing. That is the most useful idea to carry over to multi-panel infographics.

## The six panel transitions: what jumps between two panels

McCloud sorts the relation between adjacent panels into six types. Both [Cohn (2010)](https://visuallanguagelab.com/P/NC_Time%26Transitions.pdf) and the data-comics team in [Bach et al. (2018)](https://www.pure.ed.ac.uk/ws/files/57948259/Bach2018designpatterns.pdf) summarize the same list, and their definitions agree:

| Transition | What happens between panels | Infographic example (my own mapping, not from the book) |
|---|---|---|
| Moment-to-moment | A small step in time within one action | The same cup of coffee goes from full to one sip left, a clock hand moves one tick |
| Action-to-action | The same subject completes a sequence of actions | A hand flips a switch; the next panel shows the light on |
| Subject-to-subject | Stay in the same scene or idea but switch characters or objects | At the same press conference, cut from the speaker to the numbers on the slide behind her |
| Scene-to-scene | Move across time and space to a different scene | Jump from a Taipei street in 1970 to the same street today |
| Aspect-to-aspect | Wander among facets, details, or angles of the same setting or idea without emphasizing passing time | An old house card: first a crack in the roof, next the house number down the lane |
| Non-sequitur | No apparent logical relation between the panels | One panel is about drought; the next is an unrelated mascot sticker |

Cohn notes that McCloud's is not the only breakdown — Christiansen offered one in 2000, and several studies have extended McCloud's own scheme. The table is still fast to share: when a colleague says "these two panels don't connect," you can point to the table and say, "You jump from moment-to-moment straight to scene-to-scene without a cue for why the place changed."

Remember that the six names are categories the author distilled from reading and making comics; they were not validated by reader experiments. They describe the creator's intent — whether this panel is meant to feel like a short step in time, a new subject, or a whole new world. What readers actually take away is a question for later research.

## How the author wrote the book, and where he draws its limits

*Understanding Comics* is itself a 215-page comic: McCloud draws himself as a bespectacled guide who explains as he goes, demonstrating juxtaposition, closure, and the feeling of time with drawn examples. The [1993 Publishers Weekly review](https://www.publishersweekly.com/978-1-56862-019-0) called it a "rare and exciting work" that turns the theory itself into comics; the [1994 Los Angeles Times review](https://www.latimes.com/archives/la-xpm-1994-06-26-bk-8519-story.html) said comics had received remarkably little serious criticism and this book offered an "unusually intelligent overview." His method, in other words, was to demonstrate the argument by making the book a comic: comics have enough room for complex explanation.

McCloud is also candid about the limits of the theory. In the [2004 interview with Gunnar Swanson](http://www.gunnarswanson.com/writing/McCloudInterview.pdf) he said academics who fault him for ignoring semiotic theory and being naïve are right: "they're right, too because it does." He admitted he "backed into semiotics," describing what he saw from direct observation and moving on. He called the first three parts of the book a foundation he can stand on, said if the rest is wrong "history will sort it out," and stressed that the book is not prescriptive.

He is even more direct about the Big Triangle (the [interactive walkthrough](https://scottmccloud.com/4-inventions/triangle/index.html)). The diagram maps comics' visual vocabulary onto a triangle whose corners are realistic representation, simplified cartooning, and abstraction, so you can discuss how a face drawn like a photo, as a few lines, or as geometric shapes conveys meaning differently. On the last page he writes: "The Big Triangle isn't a particularly scientific or exact tool. It glosses over important aspects of artist intent and viewer interpretation." He labels it himself as a filter for looking at style relationships, not a scientific measuring instrument.

## The infinite canvas: an experiment the author admits did not go mainstream

McCloud later took "space equals time" into predictions about digital comics. In *Reinventing Comics* (2000) and his [2005 TED talk](https://www.ted.com/talks/scott_mccloud_the_visual_magic_of_comics) he proposed the "infinite canvas": the screen should be treated not as a page but as a window. If comics need not be paginated, they can sprawl along the X and Y axes or down staircases; the distance between panels can map directly onto durations; parallel storylines can literally run in parallel. He also drew an [explanatory comic for Google about the Chrome browser](https://www.scottmccloud.com/googlechrome/), an early large-scale case of comics explaining technology.

Over a decade later, he took stock on his own site. The [infinite canvas essay](https://scottmccloud.com/4-inventions/canvas/) says such formats are "still a poor fit for most readers' day-to-day reading habits." His [Webcomics retrospective](https://scottmccloud.com/1-webcomics/index.html) (February 2009) is blunter: "Today, most webcomics are short gag strips and most long-form comics are page-by-page formats that look a lot like their paper counterparts." He calls the early adopters "a fringe movement," and the [Inventions index](https://scottmccloud.com/4-inventions/index.html) now describes the infinite canvas as "a spatial concept with a checkered history and potentially interesting future."

That history is useful for anyone making multi-panel infographics: panel length, size, and side-by-side layout really can steer pacing, but letting readers wander a single larger canvas is not the default best move. Readers are used to page-by-page, panel-by-panel formats; there is no evidence that a longer canvas alone makes things easier to understand. Only testing with readers tells you.

## What later research and criticism changed

**The definition is read as a map with a point of view.** In [Inventing Comics: Scott McCloud's Definition of Comics](http://hicksvillecomics.com/wp-content/uploads/2018/10/Inventing-Comics-final.pdf) (*The Comics Journal* #234, 2001), comics scholar Dylan Horrocks calls the book "a powerful piece of polemic" as well as a work of theory. It picks "sequential art" as the essence of comics because that definition highlights closure, the thing McCloud values most, not because it is uniquely correct. Horrocks argues this smuggles a set of values into the reader's dictionary; even the border between comics and picture books needed a condition added in a later interview (the pictures must dominate the narrative) to be drawn, which shows how arbitrary the line is.

**The linear panel-to-panel account is challenged.** Cohn's 2010 paper targets McCloud's six transitions and the "time equals space" thesis directly. Mapping spatial reading motion onto story time conflates the time a reader spends looking with time passing in the story; a single panel can contain duration or show two people acting at different moments, so one panel is not one instant. His conclusion is that analyzing linear transitions between neighboring panels is inadequate to account for comprehension; understanding looks more like hierarchically organized structures of events in the mind. Cohn does credit McCloud with a key insight: it is not enough to say a transition exists; you have to explain what happens in the reader's mind, and McCloud astutely sensed that.

**A 2024 experiment supports the idea that the size of the gap matters.** [Brich, Papenmeier, Huff, and Merkt (2024)](https://link.springer.com/article/10.3758/s13423-023-02424-w) in *Psychonomic Bulletin & Review* had 80 participants view short visual narratives while the researchers manipulated two kinds of break: switching between two events, or deleting a bridging panel inside one event. They measured viewing time, event segmentation, and comprehensibility. At event boundaries, viewing time and segmentation both jumped, as if readers were building a new event model. Deleting a panel inside an ongoing event lengthened viewing time (readers made inferences) but comprehension stayed high; deleting a panel just before an event boundary added no further cost. The authors caution that their materials used extreme cases (blank panels and abrupt switches), not the most typical breaks in real comics. Translated for chart makers: readers can bridge small gaps within the same event; jumping to a new event or scene costs more and needs signposts.

**Data comics borrowed the six transitions, and ran experiments.** The [Bach et al. (2018)](https://www.pure.ed.ac.uk/ws/files/57948259/Bach2018designpatterns.pdf) data-comics design patterns explicitly cite McCloud's transitions, organizing relations between panel contents along dimensions such as time, granularity, and facets and pairing them with panel layouts. Their set grew out of a workshop: an author proposal, not a controlled experiment. The lab study by [Wang et al. (2019)](https://www.pure.ed.ac.uk/ws/files/78946952/Data_Comics_Study_CHI_2019_2_.pdf) had participants read the same stories as data comics, infographics, or illustrated text; comics were on average about 23% more accurate, though not on every question, and preferences between comics and infographics did not differ much. Participants also complained that too much visual repetition between panels made it hard to notice what had changed; the authors recommend highlighting changes directly or giving an overview panel as a mental map. ([Fogwill & Manataki](https://research-repository.st-andrews.ac.uk/handle/10023/30818) compared an interactive data comic with the same content as plain text: the comic group found it more engaging and recalled and understood more, though the comparison was text, not an infographic.)

## Is it still worth reading today?

Yes, as long as you know what it offers. Horrocks wrote in 2001 that it is "arguably the most important book of comics theory published in English so far"; it gave people a shared vocabulary — closure, panel transitions, the Big Triangle — and a way of asking how a sequence of images works. Data-comics research still treats it as a theoretical starting point, and the 2024 experiment still cites its account of omissions and switches.

Its limits are just as clear: the six transitions are categories distilled from the author's direct observation, with no experimental proof of what each type does; the Big Triangle is not a scientific tool, by its author's own admission; the infinite canvas did not become a mainstream way of reading; and the definition itself has been criticized as persuasive rhetoric. In the terms this series keeps asking — does this rule have experiments behind it, is it consensus, or is it the author's claim? — the panel transitions are the author's claim. The later event-model experiment supports a broader distinction between small gaps inside an event and switches between events; data-comics experiments support panels as a format improving accuracy on particular tasks, without testing each of the six transitions one by one. Treat the taxonomy as a diagnostic and discussion tool, not as a guarantee that readers will understand.

To learn the vocabulary, the Traditional Chinese edition 《漫畫原來要這樣看》 is a direct route to the original. If you do not want to buy the book, the Big Triangle walkthrough and the TED talk on McCloud's website are free starting points, though they cover only part of the concepts.

## One thing you can do tonight

Take a recent sequence of panels you made — five to eight panels is enough, whether an explainer, slides, or social cards — and do three things between every pair of adjacent panels:

1. **Label the transition.** Write between the two panels: moment-to-moment, action-to-action, subject-to-subject, scene-to-scene, aspect-to-aspect, or non-sequitur. If you cannot name it, that is likely where a reader will get stuck too.
2. **Handle small gaps and big jumps differently.** For small gaps inside the same event or scene, check that the two panels share enough cues (the same object, the same axis, the same color code) for readers to fill in the gap. For panels that switch scenes or subjects, add a title cue, an arrow, or a small overview map to say where the reader has jumped to. If two panels look too much alike, add an accent color or a short label stating what changed in this panel.
3. **Hand it to one reader.** Give the file to someone who has never seen it and ask, starting from panel two, "How is this panel different from the one before?" Where they stumble is the transition that needs a better cue; fix it and ask again.

## References

- [Scott McCloud's official site](https://scottmccloud.com/): [Understanding Comics book page](https://scottmccloud.com/2-print/1-uc/), [The Big Triangle interactive walkthrough](https://scottmccloud.com/4-inventions/triangle/index.html) (final page at [12.html](https://scottmccloud.com/4-inventions/triangle/12.html)), [The "Infinite Canvas"](https://scottmccloud.com/4-inventions/canvas/), [Webcomics retrospective](https://scottmccloud.com/1-webcomics/index.html), [Inventions index](https://scottmccloud.com/4-inventions/index.html), [Google Chrome comic](https://www.scottmccloud.com/googlechrome/)
- McCloud, S. (2005-02). [The visual magic of comics](https://www.ted.com/talks/scott_mccloud_the_visual_magic_of_comics). TED2005. (Transcript)
- McCloud, S. (2018). [Speech Bubbles: Understanding Comics with Scott McCloud](https://99percentinvisible.org/episode/speech-bubbles-understanding-comics-scott-mccloud/transcript). 99% Invisible. (Interview transcript)
- Swanson, G. (2004-01-28). [An interview with Scott McCloud](http://www.gunnarswanson.com/writing/McCloudInterview.pdf). (PDF)
- [Understanding Comics: The Invisible Art](https://www.publishersweekly.com/978-1-56862-019-0). Publishers Weekly review, 1993-01-04.
- Solomon, C. (1994-06-26). [UNDERSTANDING COMICS: The Invisible Art](https://www.latimes.com/archives/la-xpm-1994-06-26-bk-8519-story.html). Los Angeles Times.
- Horrocks, D. (2001-06). [Inventing Comics: Scott McCloud's Definition of Comics](http://hicksvillecomics.com/wp-content/uploads/2018/10/Inventing-Comics-final.pdf). *The Comics Journal* #234. (Reprinted PDF)
- Cohn, N. (2010). [The limits of time and transitions: challenges to theories of sequential image comprehension](https://visuallanguagelab.com/P/NC_Time%26Transitions.pdf). *Studies in Comics*, 1(1), 127–147.
- Brich, I. R., Papenmeier, F., Huff, M., & Merkt, M. (2024). [Construction or updating? Event model processes during visual narrative comprehension](https://link.springer.com/article/10.3758/s13423-023-02424-w). *Psychonomic Bulletin & Review*, 31, 2092–2101.
- Bach, B., Wang, Z., Farinella, M., Murray-Rust, D., & Henry Riche, N. (2018). [Design Patterns for Data Comics](https://www.pure.ed.ac.uk/ws/files/57948259/Bach2018designpatterns.pdf). CHI 2018.
- Wang, Z., Wang, S., Farinella, M., Murray-Rust, D., Henry Riche, N., & Bach, B. (2019). [Comparing Effectiveness and Engagement of Data Comics and Infographics](https://www.pure.ed.ac.uk/ws/files/78946952/Data_Comics_Study_CHI_2019_2_.pdf). CHI 2019.
- Fogwill, M., & Manataki, A. (2024). [Interactive data comics for communicating medical data to the general public: a study of engagement and ease of understanding](https://research-repository.st-andrews.ac.uk/handle/10023/30818). *Computers & Graphics*, 124. (Abstract only)
- Scott McCloud, *Understanding Comics: The Invisible Art*, Traditional Chinese edition 《漫畫原來要這樣看》, translated by 朱浩一, 愛米粒, 2017 ([three-volume boxed set listing](https://www.sanmin.com.tw/product/index/007061981), in Chinese)
- Related posts on this site: [Infographic Design: Series Overview](/posts/design/2026-12-10-infographic-design-series-intro-en), [How to Lay Out Explainers and Multi-Panel Graphics](/posts/design/2026-12-10-infographic-explainer-panels-en), [Which Structure for a Data Story](/posts/design/2026-12-10-infographic-segel-heer-narrative-en), [Clicked, Remembered, and Understood Are Three Different Things](/posts/design/2026-12-10-infographic-click-remember-understand-en)
