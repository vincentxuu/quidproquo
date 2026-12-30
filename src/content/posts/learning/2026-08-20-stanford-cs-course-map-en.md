---
title: "A Reading Guide to Stanford's CS Courses: Ordered by Prerequisites, from CS106A to CS336 | Stanford's Main-Line CS Courses Course Map"
date: 2026-08-20
category: learning
tags:
  - stanford
  - cs-course
  - learning-path
  - ai-course
  - self-study
  - llm
lang: en
series:
  name: "Reading Stanford's Main-Line CS Courses"
  order: 1
additionalSeries:
  - name: "Global AI/CS Course Map"
    order: 1
type: guide
tldr: "Stanford CS rests on CS103, CS107, CS109, CS111, and CS161; CS221 names three of those plus CS106B as preparation. This guide combines official prerequisites with an explicitly editorial reading order and marks public-material and offering risks."
description: "A prerequisite-ordered ladder through Stanford CS from CS106A to CS336 and CS329A, built on the department's official core requirements and ExploreCourses entries, covering NLP/LLM, vision, reinforcement learning, graphs, and systems, with public-material status, self-study limits, and recent offering records."
draft: false
---

> :globe: [中文版](/posts/learning/2026-08-20-stanford-cs-course-map)

**Video status: Official entry or recording index only.** [Source details](#course-video-sources)

Stanford's computer science department runs more than three hundred courses a year, and a large batch of them put lectures, assignments, and even past exams at a public URL — no registration, no login, no payment. That fact helps self-learners almost not at all: it doesn't tell you where to start, or which of those URLs open onto an empty shell.

This is that map. It's ordered by **official prerequisites**, from the first programming class to an LLM course you have to apply to take, and each rung marks what the course teaches and what its public materials actually contain. The second half handles two things course maps usually skip: where someone not enrolled for credit hits a wall, and the fact that **several widely cited advanced courses haven't run in years.**

This guide's core course information (prerequisites, units, and offering history) was audited against Stanford ExploreCourses and official course sites on **2026-08-20**; video status was re-checked on **2026-10-10**. Fall 2026 schedule changes, newly opened or discontinued courses, were not re-verified here—confirm on the official course site before self-study.

Scope first: **this only covers courses whose materials are public enough to learn from**. On the [global map's scale](/posts/learning/2026-08-21-global-ai-cs-course-map-en), A0 is a catalog entry, A1 adds a syllabus, A2 exposes substantive partial material, and A3 supports a continuous self-study course. Versions on the main route meet the A3 threshold; catalog-only, Canvas-only, dormant, and placeholder subjects are excluded or called out separately. This measures access, not teaching quality or difficulty.

## First, kill one assumption: the number is not the difficulty

Plenty of people read CS106B as easier than CS103, or CS336 as harder than CS229, because of the digits. That inference doesn't hold at Stanford, and it's the university that says so. The [academic advising handbook's page on the course catalog](https://advising.stanford.edu/current-students/advising-student-handbook/course-catalog) puts it flatly:

> Stanford does not have a standardized course numbering system. This means that each department is free to number its courses in its own way.

The same page offers a "common though not universal" convention (full ranges in the appendix); roughly, a bigger number means more assumed background. CS follows it loosely, so treat the number as **a rough indicator of what a course assumes you know**, not as a difficulty ranking.

Counterexamples are everywhere: CS221 sits at the 200 level but is the entry point to AI; CS124 sits at 100 yet wants CS109 and roughly CS107's level behind you; CS336 sits in the graduate range, and its barrier isn't the math, it's whether you can finish five assignments with almost no scaffolding.

So this guide uses a different test: **what each course's ExploreCourses `Prerequisites` field actually says.** That's the dependency graph the university wrote down, and it beats any impression.

## Rung one: intro programming, two courses and two languages

**CS106A: Programming Methodology** teaches Python, starting with Karel, a robot that can only move forward, turn, and pick things up. The assignments run Karel, a Khan-Academy-style practice system, image manipulation, text generation, and finally writing a search engine. It assumes no programming background — the only course in the department that genuinely starts from zero.

**CS106B: Programming Abstractions** switches to C++ and is where most people actually start learning computer science. Its lecture index reads like a standard data structures syllabus: stacks and queues, sets and maps, Big-O, recursion and backtracking, sorting, pointers and dynamic memory, linked lists, binary search trees, Huffman coding, hashing, graphs and Dijkstra. Finish it and you have the tools for most technical interview questions.

Wedged between them is **CS106L: Standard C++ Programming** — one unit, seven very short assignments, no exams, satisfactory/no-credit. It fills in what CS106B deliberately skips to teach concepts: initialization, references, iterators, templates, lambdas, move semantics, RAII, smart pointers. If your goal is C++ that looks like C++ rather than Java with pointers, that unit pays well.

**What to do**: open the CS106B lecture index, find "Big O and Algorithmic Analysis," read the slides, then close them and write down every complexity class you remember with an example for each. The gaps are the parts you only thought you understood.

## Rung two: the degree's skeleton is these five

This is the most important section here. Stanford's [BS degree requirements](https://www.cs.stanford.edu/bs-degree-requirements) pin the undergraduate skeleton to five courses, with one hard rule: **CS103, CS107, CS109, CS111, and CS161 must be taken for five units**. Not recommended — the reduced-unit version isn't accepted.

What makes their status clearer is something else: [CS221's prerequisite field](https://bulletin.stanford.edu/courses/1057301) names three of the five — CS103, CS109, and CS161 — plus CS106B, adding that the staff highly recommend comfort with these concepts first. People heading for AI often want to skip this rung, but the AI entry course disagrees.

| Number | Title | The intuition it replaces |
|---|---|---|
| CS103 | Mathematical Foundations of Computing | "It runs, so it's correct" → prove it |
| CS107 | Computer Organization and Systems | "A variable is a box" → it's bytes at an address |
| CS109 | Probability for Computer Scientists | "The average is enough" → distributions, independence, Bayes |
| CS111 | Principles of Computer Systems | "Programs run start to finish" → processes, scheduling, virtual memory |
| CS161 | Design and Analysis of Algorithms | "Fast enough" → why, how fast, could it be faster |

Things worth knowing:

**[CS111](/posts/learning/2026-08-21-stanford-cs111-operating-systems-en) substitutes for CS110; it is not a rename.** The retired core requirements page did carry the note "Formerly known as CS110," and this post originally concluded from that the two are one course and CS110 self-study guides still apply. **That conclusion misleads.** CS111's current ExploreCourses description reads "Available as a substitute for CS110 that fulfills any requirement satisfied by CS110" — substitutes for, not equals — and the CS110 number is still live, with its supplemental lab CS110L listed for 2026-27.

The difference is substantive. CS110's assignments included a Stanford Shell, an HTTP proxy, and MapReduce, and its schedule ran three lectures on networking. Today's CS111 has no networking lecture at all; in its place are virtual memory, demand paging, page replacement, and crash recovery. Concurrency is the only stretch the two share. Follow a CS110 guide and you will build things that aren't in CS111 while missing half of what is. Both bodies of material are worth having — they just aren't two editions of one course.

**[CS103](/posts/learning/2026-08-21-stanford-cs103-math-foundations-en)'s second half matters more than its first.** The first half is discrete math and proof technique; the second goes into finite automata, regular expressions, context-free grammars, Turing machines, decidability, the halting problem, and closes on P versus NP. It's the course that settles what a computer can compute.

**[CS107](/posts/learning/2026-08-21-stanford-cs107-computer-systems-en) is the most painful and the most worthwhile.** The assignments start at Unix and C and work up through C strings, the heap, generic operations with `void *`, function pointers, x86-64 assembly, and end with writing your own memory allocator. Even the lab handouts ship with solutions.

**CS111's assignment list is an operating system.** Lambdas, threads and processes; synchronization; a thread dispatcher; implementing locks and condition variables; memory-mapped encrypted files; page replacement with the clock algorithm; reading Unix v6 filesystems; a journaling filesystem.

**[CS109](/posts/learning/2026-08-21-stanford-cs109-probability-en) is the one you can least afford to skip.** Its 2026 edition also carries something new: next to the slides, each lecture's "outside class" column has an *LLM Learning Guide*. A probability course shipping official guidance on studying a lecture with a language model is a signal in itself.

Skipping CS109 doesn't cost you in the next course, it costs you in every course after: CS224W lists CS109 plus any introductory ML, CS234 wants basic probability, CS336 wants CS109-level probability and statistics.

**[CS161](/posts/learning/2026-08-21-stanford-cs161-algorithms-en) used to have two official names; now it has one.** The department's core requirements page once called it "Data Structures and Algorithms," while ExploreCourses, the summer session, and the course's own site all said "Design and Analysis of Algorithms." That contradiction is gone now — not because the two sides converged, but because **the page carrying the old name went offline entirely** (see the changelog). Every live official source now says Design and Analysis of Algorithms; the old wording survives only in a [Wayback snapshot](https://web.archive.org/web/20260510054742/https://www.cs.stanford.edu/bs-core-requirements). Search with the current name.

**What to do**: if you already program but have never taken a systems course, download the first CS107 assignment handout and finish `Assign0`. It will tell you quickly how much of your model of "what an integer looks like in memory" is guesswork.

## Rung three: three entry points, take at least two

Past the base, the way into AI isn't one course — it's three doors facing different directions.

[**CS221: Artificial Intelligence: Principles and Techniques**](/posts/ai/2026-08-21-stanford-cs221-ai-principles-en) is the standard one. It frames AI as making good decisions given incomplete information (hence probability) and limited computation (hence algorithms), covering search, constraint satisfaction, game playing, Markov decision processes, graphical models, machine learning, and logic. It's the only entry course that shows you the AI that isn't deep learning.

[**CS124: From Languages to Information**](/posts/ai/2026-08-21-stanford-cs124-languages-to-information-en) is the language-and-information door and the formal start of the NLP line. The official description runs from regular expressions through logistic regression and gradient descent to transformers and large language models, with applications in chatbots, information retrieval, social computing, and recommender systems. Its prerequisites are stiffer than the number suggests: CS106B, Python at CS106A level, CS109, plus CS107-level UNIX and programming maturity.

**CS238: Decision Making under Uncertainty** (cross-listed as AA228) is the decision-and-uncertainty door — the smoothest way in for reinforcement learning, planning, or autonomous systems.

## Rung four: the trunk, CS229 and CS230

Past the entry courses comes the work of building modelling ability.

[**CS229**](/posts/ai/2026-08-21-stanford-cs229-machine-learning-en) is the theory side, laying the statistical assumptions bare. It publishes a several-hundred-page set of notes as a single PDF, from linear regression through self-supervised learning and foundation models; Stanford Online's YouTube channel has long carried Andrew Ng's 2018 edition, and the spring 2026 edition is now up too. If you want notes, video, and assignments as a set, this one is most complete.

**CS230** is the practice side, run as a flipped classroom: videos and programming assignments on the deeplearning.ai Coursera specialization, with only lectures and project meetings in the room. That cuts two ways — the core material is unusually available to self-learners, because it was always on Coursera, but the differentiated part, the project feedback, is exactly what you can't get. This site's [CS230 series](/posts/ai/2026-08-16-cs230-when-prompting-stops-working-en) unpacks those lectures one by one.

They aren't either/or; they're complementary.

[**CS228: Probabilistic Graphical Models**](/posts/ai/2026-08-21-stanford-cs228-graphical-models-en) fills in probabilistic reasoning: Bayesian and Markov networks, hidden Markov models, dynamic Bayesian networks, exact and approximate inference. Its stated prerequisites are only "basic probability theory and algorithm design and analysis" — lower than most people assume.

**What to do**: if you can't decide between CS229 and CS230, read chapter one of CS229's public notes PDF. If it doesn't go down, start with CS230. That beats any self-assessment.

## Rung five: five branches

### A. NLP / LLM / agents

This branch has the most complete prerequisite chain of the five — you can follow it end to end.

| Number | Title | Official prerequisites |
|---|---|---|
| [CS124](/posts/ai/2026-08-21-stanford-cs124-languages-to-information-en) | From Languages to Information | CS106B, Python, CS109, CS107-level |
| [CS224N](/posts/ai/2026-08-21-stanford-cs224n-nlp-deep-learning-en) | Natural Language Processing with Deep Learning | calculus and linear algebra; CS124, CS221, or CS229 |
| [CME295](/posts/ai/2026-09-29-cme295-course-overview-en) | Transformers & Large Language Models | machine learning basics and linear algebra |
| [CS224U](/posts/ai/2026-08-21-stanford-cs224u-natural-language-understanding-en) | Natural Language Understanding | CS224N or CS224S |
| [CS224V](/posts/ai/2026-08-21-stanford-cs224v-agentic-ai-en) | Agentic AI | one of LINGUIST 180/280, CS124, CS224N, CS224S, CS224U |
| CS329X | Human Centered NLP | — |
| [CS329A](/posts/ai/2026-08-20-stanford-cs329a-self-improving-agents-en) | Self-Improving AI Agents | CS224N or CS229S |
| [CS336](/posts/ai/2026-08-21-stanford-cs336-language-modeling-from-scratch-en) | Language Modeling from Scratch | Python, PyTorch, systems concepts, calculus and linear algebra, CS109-level probability |

**CS224N's site does something unusual**: it keeps every edition back to 2000. Open the 2019 version, see how the course taught the Transformer when it was new, and set it against today's — same course, same people, and the difference in framing is right there.

**CS224V is now called Agentic AI** — a 2026 name. It works directly on RAG and formal task descriptions, hybrid reasoning across databases and knowledge bases, AI-driven knowledge curation for scientific research, improving the accuracy and interpretability of decision-making agents through formal methods, and efficiency for long-horizon agents. If you want to build agents and would rather have a real course, this one is underrated.

**CME295 is not a CS course number, yet it is the biggest time-saver on this track.** Offered by ICME, it is two units with no assignments, graded only on a midterm and a final; nine lectures run from the Transformer through LLM training, reasoning, and agents. The 2025 edition's videos, slides, and exam solutions are all public, and Autumn 2026 is in session with three new lectures on LLM systems, reinforcement learning, and diffusion LLMs. It works as a map before CS224N or as catch-up after it; this site has a [lecture-by-lecture guide](/posts/ai/2026-09-29-cme295-course-overview-en).

**CS329X: Human Centered NLP** covers human-centered design, human-in-the-loop algorithms, fairness, and accessibility. Easy to write off as a soft elective, but it handles exactly the class of problems that blows up first when a model becomes a product.

### B. Vision

**CS231A: Computer Vision** covers cameras and projection models, filtering and edge detection, segmentation and clustering, stereo reconstruction, and object and scene recognition. Its old number was CS223B, and the prerequisites are only linear algebra and basic probability and statistics.

**CS231N: Deep Learning for Computer Vision** is the deep learning side. Its notes site is where a lot of people first genuinely understood backpropagation, and the spring 2026 assignments reach diffusion models, CLIP, and DINO by the third one — still named for computer vision, but that stopped being all of it a while ago. Note the title is no longer "Convolutional Neural Networks for Visual Recognition," which many course maps still use.

For self-study, CS231N is the most complete course in the vision branch. The Spring 2026 slides and the handouts and Colab starter code for all three assignments, A1–A3, are public, so this site rates it A3 (self-study-ready). The 2026 recordings stay inside Canvas, so outside readers watch the Spring 2025 recordings Stanford Online posted on YouTube instead; the lecture titles barely changed between the two years. This site's [CS231N guide series](/posts/ai/2026-09-30-cs231n-course-overview-en) pairs the 2026 materials with the 2025 videos and lays them out as a 10-week plan following the official schedule.

On ordering, having CS229 or CS230 before CS231N makes it much smoother; CS231A can run alongside or after.

### C. Reinforcement learning and robotics

`CS221 → CS238 → CS234 → CS224R → CS223A → CS333`.

[**CS234: Reinforcement Learning**](/posts/ai/2026-09-30-cs234-course-overview-en) states its prerequisites plainly: proficiency in Python, CS229 or equivalent, linear algebra, basic probability. Emma Brunskill runs from model-based MDP planning through policy gradients, RLHF/DPO, bandit exploration, and MCTS, spending more time than Stanford's deep RL course on convergence and sample-complexity analysis. The Winter 2026 slides for 14 lectures, the handouts and starter code for all three assignments, and the project spec can all be downloaded anonymously, so this site rates it A3. The site has no 2026 recordings; the public videos are the Spring 2024 edition, and its two Offline RL lectures have no counterpart in the 2026 slides.

[**CS224R: Deep Reinforcement Learning**](/posts/ai/2026-09-30-cs224r-course-overview-en) is Chelsea Finn's deep RL course, running from imitation learning to RL for LLMs and robot foundation models. Its first lecture sends theory to CS234, and its prerequisites assume you already know RL basics, so it fits best after CS234. The Spring 2026 slides (17 decks), all three assignments, and the default project starter code are public, so this site rates it A3; the 2026 recordings stay in Canvas, the public recordings are the Spring 2025 edition, and HW2 and HW3 are required to run on Modal. The course page says the next offering moves to Fall 2027, so Spring 2026 is the latest complete edition.

 **CS223A** is the robotics foundation course, taught by Oussama Khatib. **CS333** is a project-based graduate course pulling robotics, machine learning, and control theory into human-AI interaction; officially it only recommends an introductory AI course.

### D. Graphs and networks

[**CS224W: Machine Learning with Graphs**](/posts/ai/2026-08-21-stanford-cs224w-ml-with-graphs-en) asks for CS109 plus any introductory machine learning course — a low bar for this tier. It covers representation learning and graph neural networks, web algorithms, reasoning over knowledge graphs, influence maximization, and social network analysis. Next to it, **CS246: Mining Massive Data Sets** handles the case where the data doesn't fit on one machine.

### E. Systems and performance

This branch doesn't grow out of AI, it grows out of CS107 — but anyone doing AI engineering rather than only reading models will want it. Judged on how complete the public materials are, three stand out:

**CS143: Compilers** is the ceiling for self-study friendliness. Five programming assignments, four written assignments with solutions, the Cool language reference manual and runtime documentation, eighteen lecture decks, and the last three years of midterms and finals with solutions — all on one page.

**CS144: Introduction to Computer Networking** is famous for its assignment design. Seven checkpoints take you from "build reliability out of unreliability" through implementing TCP, down the stack to the network interface, then an IP router, and finally a checkpoint called "making an Internet."

[**CS149: Parallel Computing**](/posts/ai/2026-09-30-cs149-course-overview-en) covers multi-core CPUs, GPUs and CUDA, scheduling DNNs on GPUs, and hardware specialization. Its five programming assignments run from analyzing quad-core performance to "make the world's fastest CUDA kernels," with one targeting the Trainium2 accelerator. Fall 2025 was co-taught by Kayvon Fatahalian and Kunle Olukotun; the 18 slide decks, starter code for the 5 programming assignments, and the 4 written-assignment PDFs are all available anonymously, so this site rates it A3. The gaps are in the execution environment: PA4 needs self-paid AWS Trainium2 time and the course AMI is private, and PA5's H100 queue and leaderboard require a SUNet ID.

## Rung six: research level

What these have in common isn't teaching models again, it's demanding that you do research, build systems, or run a whole pipeline from zero.

[**CS336: Language Modeling from Scratch**](/posts/ai/2026-08-21-stanford-cs336-language-modeling-from-scratch-en) (Tatsunori Hashimoto, Percy Liang) is the only one flagged **Application required**. Across five assignments you implement a tokenizer, write a Transformer, write Triton kernels, do multi-machine parallelism, run scaling laws, build evaluation, handle data, and finish with SFT and RLVR post-training. The site is blunt about prerequisites:

> The amount of code you will write will be at least an order of magnitude greater than for other classes.

Its lectures ship in an unusual form — **executable lectures**. In the GitHub `lectures` repo, a lecture is a file like `lecture_01.py`; running it produces a full trace that renders to a web page. The repo has thousands of stars, and the assignment starter code and handouts are public.

**CS312** takes a different line. It argues that knowledge and math ability alone aren't enough — inventing the next generation of architectures takes running very many experiments — so the course walks students through gaining mastery in computationally tractable domains via efficient experimentation and predicting experiment outcomes. It's taught by Hashimoto, who also co-teaches CS336.

[**CS329A: Self-Improving AI Agents**](/posts/ai/2026-08-20-stanford-cs329a-self-improving-agents-en) is a graduate seminar covering constitutional AI, learned verifiers, scaling test-time compute, combining search with LLMs, tool use and retrieval, multimodal web interaction, multi-step reasoning and planning, and robust evaluation and orchestration frameworks. All nine lectures are public on Stanford Online's YouTube channel.

[**CS329Z: Engineering AI Agents**](/posts/ai/2026-08-21-stanford-cs329z-engineering-ai-agents-en) teaches compound AI systems: students first build the core components — RAG, tool use, agent loops — from scratch, then learn how frameworks like DSPy abstract those patterns.

The safety and reliability group is the most notable shift in this tier, because it has stopped being peripheral. **CS221M: Mechanistic Interpretability** covers probing, steering, causal abstraction, and sparse autoencoders, with emphasis on causal methods and large language models. **CS329H: Machine Learning from Human Preferences** handles preference heterogeneity and aggregation, interpretation of human feedback, and privacy. **CS329T** runs from foundation models, prompting, and RAG through agent architectures and evaluation.

One more course sits off this line but is worth knowing separately: **CS146S: The Modern Software Developer**, a three-unit for-credit course that teaches not how to write code but how to direct a coding agent. The listed prerequisite is programming experience equivalent to CS111/CS161, with CS221 or CS229 recommended. This site has a [week-by-week series](/posts/ai/2026-08-16-cs146s-course-map-en) on it.

## Where self-study actually breaks down

Everything above is about what exists. This section is about what you can't get, and none of these four have anything to do with your ability.

**One: starter code gets gated behind classroom process.** CS106B's spring 2025 announcements say it plainly — the fourth assignment's starter code unlocks after you complete the mid-quarter survey. Common in intro courses, because staff use it to track progress. The workaround is to go backwards: archived editions of past quarters are usually already unlocked.

**Two: video is the least reliable piece.** CS149's site states outright that it can't distribute this year's recordings publicly, then links the 2023 edition on Stanford's official YouTube channel. CS330 does the same: current recordings on Canvas, previous offerings public. So "this course has no video" is usually the wrong conclusion; the right question is which edition has video.

**Three: some assignments require you to buy GPU time.** CS336 is the clearest case — the whole point is making models run fast across multiple GPUs. That's not a limit free Colab routes around, so price it before you start.

**Four: nobody will grade your work.** This one gets underestimated. Most autograders are wired to Gradescope, which self-learners can't reach. CS143 is the rare exception: it publishes exams *and* solutions, so you can at least check yourself.

**What to do**: Stanford course sites are archived at URLs shaped like `web.stanford.edu/class/archive/cs/<number>/<number>.<term code>/`. There's no browsable index (I tried; that directory returns a 404), so the practical route is the "Previous offerings" block on the current course site — CS224N, CS224W, and CS246 all list past editions on the front page.

Those term codes follow a rule worth memorizing: the last digit 2, 4, 6, 8 means autumn, winter, spring, summer, and the preceding digits are the academic year. So `1262` is autumn 2025, `1264` winter 2026, `1266` spring 2026, `1268` summer 2026 — while `1256` belongs to the previous academic year and is **spring 2025**, not autumn 2025. That off-by-one is easy to make; this post made it (see the changelog). When in doubt, don't compute it — archived pages state it themselves at the top: "This page is not current. It is an archive from X Quarter YYYY."

## Check whether it runs before you check prerequisites

There's one more obstacle, earlier than those four and the likeliest to void a whole plan: **the course you scheduled may not have been offered in years.**

Stanford AI course maps circulating online routinely list a batch of advanced courses as offered this year. Checked course by course against ExploreCourses, several look like this:

| Number | Title | Last offered, per ExploreCourses |
|---|---|---|
| CS329S | Machine Learning Systems Design | Winter 2022 |
| CS324 | Advances in Foundation Models | Winter 2023 |
| CS329D | Machine Learning Under Distributional Shifts | Spring 2023 |
| CS229S | Systems for Machine Learning | Autumn 2024 |
| CS329A | Self-Improving AI Agents | Autumn 2025 |
| CS228 | Probabilistic Graphical Models | Winter 2024 |
| CS124 | From Languages to Information | Winter 2026 |
| CS224U | Natural Language Understanding | Spring 2023 |

There's a small knot in there: **CS329A lists CS224N or CS229S as prerequisites, and CS229S hasn't run in two years.** For an enrolled student that just means "take the CS224N route," but for a self-learner building a plan off an online map, this kind of detail is where the plan quietly dies.

The last three rows were added later, and how they got added is the best illustration of this section — **the method this section originally taught does not find them**. CS228 has a 2026-2027 winter entry with a class number, so it looks like it runs; but its meeting time is blank and its instructor field is empty, and only the 2024-2025 academic year tab shows the line "Last offered: Winter 2024." CS124 and CS224U are the same shape: the current-year view won't tell you how long they have been dormant.

Not offered doesn't mean not useful. CS324's course site and CS329A's nine recorded lectures are still up, and the content hasn't aged out. But **"is this course still running" and "can I still learn from its materials" are two different questions, and merging them produces a plan made of courses you can't take.**

**What to do**: search a course number on ExploreCourses and look at whether it shows "2026-2027 Autumn/Winter/Spring" or "Last offered: …". **But doing only that misses a whole category** — courses that are scheduled but don't actually run, because on the current-year view a placeholder entry looks identical to a real one.

Two extra steps close the gap. First, check that entry's **meeting time and instructor fields**: a course that will really run has a time slot and a name; a placeholder has neither. Second, click the **earlier academic year tabs** (2024-2025, 2025-2026), where a dormant course reveals its "Last offered" line.

To check every year at once, ExploreCourses has a public XML interface that beats clicking through pages:

```
https://explorecourses.stanford.edu/search?view=xml-20200810&academicYear=20252026&q=CS228&filter-departmentcode-CS=on
```

Swap `academicYear` and pull each year in turn, then look for a `<term>` element in that year's entry — **no `<term>` means it didn't run that year**. This is more reliable than reading the web page, which is rendered by JavaScript and often yields nothing but "Loading…" when fetched.

## Five routes — pick one

**If you're switching into software engineering**: CS106B → CS107 → CS161. Three courses. CS106B gives you data structures, CS107 gives you how a program actually runs on a machine, CS161 gives you the composure not to panic at an algorithms question. CS103 can wait; skipping it doesn't hurt the first three.

**If you already program but feel a layer is missing**: CS111 plus one of CS143 or CS144. Choose by what you spend your time debugging. If it's performance and memory, take CS143 and find out what the compiler has been doing to your code. If it's connections, timeouts, and retries, take CS144 — those seven checkpoints move your understanding of TCP from "I know it exists" to "I wrote one."

**If you're going for general AI research**: the five base courses → CS221 → CS229 → CS230 → CS228 → one branch → CS312 or CS221M. The closest thing to full foundations before going research-directed.

**If the goal is LLMs and agents**: the five base courses → CS124/CS221/CS229 → CS224N → CS224U or CS224V → CS329X/CS329Z → CS336. This is an **editorial self-study order based on capability gaps**, not a claim that every arrow is an official prerequisite. CS224N to CS224U is explicit; CS336 accepts several forms of ML preparation and does not require CS329Z. Courses in the middle can be skipped when your background covers them, but CS336's Python, PyTorch, systems, mathematics, and probability expectations remain real.

**If you're going for vision or robotics**: vision is the five base courses → CS229 → CS230 → CS231A → CS231N; robotics is the five base courses → CS221 → CS238 → CS234 → CS224R → CS223A → CS333.

All five routes share one condition: **pick one and do its assignments.** Downloading the notes for two dozen courses is the failure mode this map most easily produces.

One more warning: **don't make CS329A, CS329Z, or CS336 your first stop.** Read the prerequisite structure and these assume you already have machine learning, deep learning, NLP or LLM work, and systems and evaluation behind you. The five base courses look far from AI, but they're the only part with no shortcut.

<!-- process-leak: topic -->
## Appendix: numbers and how they were checked

Course information comes from official course sites and Stanford ExploreCourses entries for the 2026-2027 academic year, read on 2026-08-20. Prerequisites and offering records follow what those pages display; secondary summaries were not taken on trust. These are the numbers held back from the body for readability:

- **Units**: each of the five core courses is five units (and won't be accepted at fewer); CS106L is one; CS146S is three; CS221M, CS329H, CS329X, CS329T, CS329Z are three each; CS224V, CS224W, CS228, CS231A are 3–4; CS312 and CS336 are 3–5.
- **CS221's official prerequisites**: CS103 (or CS103B/X), CS106B (or CS106X), CS109, CS161.
- **Paying for credit**: in Stanford Online's remote-credit versions, CS107 is $8,110 and CS161 and CS336 are $7,875 each, all five units. Free materials, expensive credit — that gap is the premise of this map.
- **CS231N grade breakdown**: assignments 45%, midterm 20%, final project 35%.
- **CS336 lecture repo**: roughly 3.6k stars and 757 forks on GitHub (read 2026-08-20).
- **Advanced courses with concrete 2026-27 offering details**: CS224N (winter), CS224V (autumn), CS224W (autumn), CS223A (winter), CS231A (winter), CS329H (autumn), CS329T (spring), CS329X (autumn), CS329Z (autumn), CS312 (autumn), CS333 (winter), CS336 (spring, application required). **CS221M, CS224U, and CS228 are excluded**: CS221M's 2026-27 entry no longer lists any offering term — its last was Spring 2026; CS224U and CS228 have entries but lack complete time or instructor details. The latest complete public CS224U edition is Spring 2023; an older-year view says CS228 was last offered in Winter 2024.
- **Numbering convention**: 1–99 introductory for all students, 100–199 primarily for majors, 200–299 for advanced undergraduates and beginning graduate students, 300 and above for graduate students. The university states explicitly that this is a common guideline, not a standard.
- **CS231A's old number**: CS223B. **CS111 and CS110**: the current description says CS111 substitutes for CS110; it is not a rename or former-name relationship.

Three items could not be fully confirmed, and none for lack of searching. Stanford's course archive has no public index page, so there's no way to say how many courses keep past editions online. CS312's title did not render as a heading in ExploreCourses search results, though searching the exact phrase "Deep Learning Alchemy" returns that entry. CS238's own entry likewise failed to render; its existence and the AA228 cross-listing are inferred from CS239's prerequisite field, "AA 228/CS 238 or CS 221." The latter two don't affect the ordering conclusions.

## Changelog


- 2026-10-10: Added explicit video status and checked recording sources and access notes.
- 2026-10-01: Added self-study status and guide links for CS234 (Winter 2026, A3) and CS224R (Spring 2026, A3) to the reinforcement learning and robotics branch, with CS224R placed after CS234 in the suggested order; added CS149's (Fall 2025, A3) public materials and execution-environment gaps to the systems branch; added the CS224R course site and the three guide series to References.

- 2026-09-30: Added CS231N's self-study status to the vision branch (Spring 2026 slides and assignments A1–A3 public, recordings from the Spring 2025 YouTube playlist, rated A3) with a link to this site's guide; added the guide to the related links in References.

- 2026-09-29: Added CME295 (Autumn 2026 in session, 2025 edition fully public) to the NLP / LLM / agent branch with a link to this site's guide; linked the CS124 guide in the prerequisites table.

- 2026-08-26: Backfilled internal links — the per-course overview deep dives for the five core courses (CS103, CS107, CS109, CS111, CS161) plus CS221, CS124, CS229, CS228, CS224N, CS224U, CS224V, CS224W, CS329A, CS329Z, and CS336 are now live; the body text and the prerequisite table now link to them. Also re-checked ExploreCourses (2026-08-26): CS221M was removed from the appendix's "concrete 2026-27 offering details" list — its 2026-27 entry no longer lists any term, with Spring 2026 as its last; the other seven dormant courses and twelve listed courses were re-verified unchanged.

- 2026-08-22: Standardized the A0–A3 access language and corrected the CS221 core-course count, the editorial LLM/agent route, the CS224U placeholder, and the CS111/CS110 relationship.

- 2026-08-21: After expanding the main-line courses into individual deep dives, seven corrections came back to this post. **(1)** The five-unit rule cited `www-cs.stanford.edu/bs-core-requirements`, which is now offline (301, then 404); it now cites the live BS Degree Requirements page, with a Wayback snapshot for the retired one. **(2)** The CS106B archive was labelled Fall 2025 but is Spring 2025; the term-code rule is now spelled out. **(3)** CS161's "two official names" contradiction no longer holds — the page carrying the old name vanished with the retirement above. **(4)** The dormant-courses table gained CS228 (Winter 2024), CS124 (Winter 2026), and CS224U (Spring 2023). **(5)** CS228 was removed from the "offered in 2026-27" list; its winter entry has neither a time slot nor an instructor. **(6)** The check taught in "Check whether it runs before you check prerequisites" missed placeholder entries, so it now covers the instructor/time fields, the earlier academic year tabs, and the ExploreCourses XML interface. **(7)** The post said "CS111 is the old CS110" and that CS110 self-study resources still apply; the live official description says "substitute for CS110" rather than a rename, and the two differ substantially in assignments and lectures (CS110 had a shell, an HTTP proxy, MapReduce, and three networking lectures; CS111 has none of these), so that passage was rewritten.
- 2026-10-10: Rechecked video status. This multi-course map embeds no video; confirmed the official source page opens and kept the official-entry-only status with an updated check date.

- 2026-11-09: Rechecked the video sources live; the official pages and public channels are unchanged, so only the check date was updated.
- 2026-12-06: Rechecked the video sources live; the official pages and public channels are unchanged, so only the check date was updated.

## Course video sources

This article maps multiple courses and does not correspond to a single lecture, so no video is embedded; see each linked course guide for its recording sources. The official source below is the Stanford CS bachelor’s degree requirements page (opened live on 2026-11-09); it lists degree requirements, not recordings.

Course and recording entries:

- [Official course / lecture source](https://www.cs.stanford.edu/bs-degree-requirements)

Checked: 2026-12-06.

## References

- [Stanford CS BS Degree Requirements](https://www.cs.stanford.edu/bs-degree-requirements) — the live source for the five-unit rule ("all undergraduate students (regardless of major) enrolling in CS 103, 107, 109, 111 or 161 must take it for 5 units")
- [Former CS BS Core Requirements (Wayback snapshot, 2026-05-10)](https://web.archive.org/web/20260510054742/https://www.cs.stanford.edu/bs-core-requirements) — preserves the retired "formerly known as CS110" wording and CS161's old title; this post does not treat the former as a current rename claim
- [Understanding the Course Catalog | Stanford Academic Advising](https://advising.stanford.edu/current-students/advising-student-handbook/course-catalog) — the numbering convention and the "no standardized numbering system" statement
- [Stanford Explore Courses](https://explorecourses.stanford.edu/) — source for every prerequisite, unit count, and offering record here
- [Stanford Explore Courses: Course Catalog Numbering](https://explorecourses.stanford.edu/about) — a second official source on the numbering ranges
- [CS106A: Programming Methodology](https://web.stanford.edu/class/cs106a/) — Summer 2026 lectures and assignments
- [CS106B: Programming Abstractions](https://web.stanford.edu/class/cs106b/) — Summer 2026 overview and lecture index
- [CS106B Spring 2025 archive](https://web.stanford.edu/class/archive/cs/cs106b/cs106b.1256/) — the survey-gated starter code announcement, and a working example of the archive URL format (the page labels itself "an archive from Spring Quarter 2025")
- [CS106L: Standard C++ Programming](https://web.stanford.edu/class/cs106l/) — one unit, seven assignments, S/NC
- [CS103: Mathematical Foundations of Computing](https://web.stanford.edu/class/cs103/) — overview and lecture list
- [CS107: Computer Organization & Systems](https://web.stanford.edu/class/cs107/) — assignments, labs, and lab solutions
- [CS109: Probability for Computer Scientists](https://web.stanford.edu/class/cs109/) — the lecture table with per-lecture LLM Learning Guides
- [CS111: Operating Systems Principles](https://web.stanford.edu/class/cs111/) — the full nine-assignment list
- [CS161: Design and Analysis of Algorithms (Winter 2026)](https://stanford-cs161.github.io/winter2026) — the course's own title and description
- [CS 221: Artificial Intelligence: Principles and Techniques](https://explorecourses.stanford.edu/search?q=Artificial+Intelligence+Principles+and+Techniques&view=catalog) — the four prerequisites, named officially
- [CS 124: From Languages to Information](https://explorecourses.stanford.edu/search?q=CS+124&view=catalog) — description running from regex to large language models, plus prerequisites
- [CS143: Compilers](https://web.stanford.edu/class/cs143/) — assignments with solutions, past exams, and the Cool manual
- [CS144: Introduction to Computer Networking](https://cs144.github.io/) — the seven-checkpoint lab design
- [CS149: Parallel Computing (Fall 2025)](https://gfxcourses.stanford.edu/cs149/fall25) — five assignments, plus the note that recordings can't be distributed publicly this year
- [CS229: Machine Learning](https://cs229.stanford.edu/) — course description and public materials
- [CS229 lecture notes PDF](https://cs229.stanford.edu/main_notes.pdf) — linear regression through foundation models, and chapter one for the self-assessment above
- [Stanford CS229 Spring 2026 Lecture 1 (YouTube)](https://www.youtube.com/watch?v=DATnpGoGhM8) — the public recording of the 2026 spring edition
- [CS 229S: Systems for Machine Learning](https://explorecourses.stanford.edu/search?q=CS+229S&view=catalog) — description and "Last offered: Autumn 2024"
- [CS230: Deep Learning](https://cs230.stanford.edu/) — the flipped-classroom format and its relationship to the Coursera specialization
- [CS 228: Probabilistic Graphical Models](https://explorecourses.stanford.edu/search?q=Probabilistic+Graphical+Models&view=catalog) — scope and prerequisites
- [CS231n: Deep Learning for Computer Vision](https://cs231n.stanford.edu/) — Spring 2026 logistics and grade breakdown
- [CS231n notes site](https://cs231n.github.io/) — Spring 2026 assignment contents
- [CS 231A: Computer Vision](https://explorecourses.stanford.edu/search?q=CS+231A&view=catalog) — the old CS223B number and prerequisites
- [CS224n: NLP with Deep Learning](https://web.stanford.edu/class/cs224n/) — index of past course sites and lecture videos
- [CS 224N official entry](https://explorecourses.stanford.edu/search?q=Natural+Language+Processing+with+Deep+Learning&view=catalog) — 2026-27 winter offering and prerequisites
- [CS 224U: Natural Language Understanding](https://explorecourses.stanford.edu/search?q=CS+224U&view=catalog) — prerequisite CS224N or CS224S
- [CS 224V: Agentic AI](https://explorecourses.stanford.edu/search?q=CS+224V&view=catalog) — the renamed course's description and prerequisite list
- [CS224W: Machine Learning with Graphs](https://web.stanford.edu/class/cs224w/) — archived past offerings
- [CS 224W official entry](https://explorecourses.stanford.edu/search?q=CS+224W&view=catalog) — prerequisite CS109 plus any introductory ML
- [CS234: Reinforcement Learning (Winter 2026)](https://web.stanford.edu/class/cs234/) — schedule and assignments
- [CS224R: Deep Reinforcement Learning (Spring 2026)](https://cs224r.stanford.edu/) — prerequisites, grading, slides and assignments, and the note that the next offering moves to Fall 2027
- [CS 234 official entry](https://explorecourses.stanford.edu/search?q=CS+234&view=catalog) — prerequisites and scope
- [CS236: Deep Generative Models](https://deepgenerativemodels.github.io/) — prerequisites and self-contained notes
- [CS246: Mining Massive Data Sets](https://web.stanford.edu/class/cs246/) — past sites and Colab assignments
- [CS330: Deep Multi-Task and Meta Learning](https://cs330.stanford.edu/) — prerequisites and how to get recordings
- [CS 312](https://explorecourses.stanford.edu/search?q=Deep+Learning+Alchemy&view=catalog) — the mastery-through-experiments stance and instructors
- [CS 324: Advances in Foundation Models](https://explorecourses.stanford.edu/search?q=CS+324&view=catalog) — description and "Last offered: Winter 2023"
- [CS 329A: Self-Improving AI Agents](https://explorecourses.stanford.edu/search?q=CS+329A&view=catalog) — full topic list, prerequisite CS224N or CS229S, "Last offered: Autumn 2025"
- [Stanford CS329A Self-Improving AI Agents, Part 1 (YouTube)](https://www.youtube.com/watch?v=6YnLB0XbTnI) — the public nine-lecture recordings
- [CS 329D](https://explorecourses.stanford.edu/search?q=CS+329D&view=catalog) and [CS 329S](https://explorecourses.stanford.edu/search?q=CS+329S&view=catalog) — "Last offered" of Spring 2023 and Winter 2022 respectively
- [CS 329H: Machine Learning from Human Preferences](https://explorecourses.stanford.edu/search?q=CS+329H&view=catalog) — description and 2026-27 autumn offering
- [CS 329T](https://explorecourses.stanford.edu/search?q=CS+329T&view=catalog) — prerequisite CS229-level ML plus deep learning
- [CS 329X: Human Centered NLP](https://explorecourses.stanford.edu/search?q=CS+329X&view=catalog) — description and 2026-27 autumn offering
- [CME 295: Transformers & Large Language Models](https://cme295.stanford.edu/syllabus/) — 2026 and 2025 schedules, slides, and recording links
- [CS 329Z: Engineering AI Agents](https://explorecourses.stanford.edu/search?q=Engineering+AI+Agents&view=catalog) — compound AI systems and DSPy in the course description
- [CS 333](https://explorecourses.stanford.edu/search?q=CS+333&view=catalog) — project-based course on human-AI interaction
- [CS221M: Mechanistic Interpretability](https://explorecourses.stanford.edu/search?q=CS+221M&view=catalog) — probing, steering, causal abstraction, sparse autoencoders
- [CS336: Language Modeling from Scratch](https://cs336.stanford.edu) — lectures, assignments, and the prerequisite text quoted above
- [CS 336 official entry](https://explorecourses.stanford.edu/search?q=Language+Modeling+from+Scratch&view=catalog) — the application-required note and 2026-27 spring offering
- [CS336 lectures repo](https://github.com/stanford-cs336/lectures) — the executable-lecture format and star count
- [CS25: Transformers United V6](https://web.stanford.edu/class/cs25/) — spring 2026 speakers and topics
- [CS146S: The Modern Software Developer](https://themodernsoftware.dev/) — units, prerequisites, and course description
- Stanford Online: [CS107](https://online.stanford.edu/courses/cs107-computer-organization-and-systems), [CS161](https://online.stanford.edu/courses/cs161-design-and-analysis-algorithms), [CS336](https://online.stanford.edu/courses/cs336-language-modeling-scratch) — tuition and schedule for the remote-credit versions
- Related on this site: [Which AI courses to take in 2026](/posts/ai/2026-07-10-ai-courses-2026-guide), [CS146S syllabus diff](/posts/ai/2026-08-16-cs146s-course-map-en), [the CS230 series, part one](/posts/ai/2026-08-16-cs230-when-prompting-stops-working-en), [the CS231N guide overview](/posts/ai/2026-09-30-cs231n-course-overview-en), [the CS234 guide overview](/posts/ai/2026-09-30-cs234-course-overview-en), [the CS224R guide overview](/posts/ai/2026-09-30-cs224r-course-overview-en), [the CS149 guide overview](/posts/ai/2026-09-30-cs149-course-overview-en)
