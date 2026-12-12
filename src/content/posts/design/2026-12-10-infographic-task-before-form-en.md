---
title: "Write Down the Reader's Judgment Before Choosing a Form: Charts or Tables for Reading Values, Ranking, Trends and Outliers"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, tables, benchmark]
lang: en
series:
  name: "Infographic Design"
  order: 4
tldr: "Before picking a chart, write one sentence: what should the reader be able to answer? Look-ups and precise values go in a table, finding the best goes in a sorted bar chart with labels, how-much-different gets the difference plotted directly, trends get a line chart, outliers get a dot plot, and a single number becomes a sentence. The position-beats-angle ranking holds for reading precise proportions; change the judgment and the best form changes too."
description: "What to draw for the same data, and when not to draw at all: which form fits six judgments (read a value, rank, size of a difference, trend, outlier, overall pattern), the experimental evidence on tasks and individual differences, when tables, sentences and big numbers win, and a worked example with one set of model benchmark scores plus a judgment-form-avoid table."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-task-before-form)

Say you have five models' scores on one benchmark and you need them in a technical article. The usual move is to open a spreadsheet, pick a chart type and hit generate. The trouble is that readers may arrive with three different questions: which model is best? How far behind is the one I use now? Who improved most in the last six months? Each question suits a different form, and one of them does not need a chart at all.

This post has one step: before you design, write down the judgment the reader has to make, then choose the form that fits it. Part 1 of the series, [Clicked, Remembered, Understood Are Three Different Goals](/posts/design/2026-12-10-infographic-click-remember-understand-en), is about choosing the goal first. When the goal is "understood", this step picks the form that lets readers read the data correctly.

## Six judgments readers make

Experiments on visualization effectiveness rarely ask "is this chart good?" They give participants a task and measure how accurately and quickly they answer. Translated into reader questions, six judgments cover most everyday charts:

| Judgment | Question in the reader's head | Example |
|---|---|---|
| Read a value | How much is this one? | What did model C score in September? |
| Rank | Which is biggest, what is the order? | Which model scores highest? |
| Size of a difference | How far apart are these two? | If we switch to A, how many points do we gain over D? |
| Trend | Which way is it moving over time? | Who improved most in six months? |
| Outlier | Which one looks wrong? | Which score jumped implausibly? |
| Overall pattern | What does a group look like on average? | How far behind are open models overall? |

Write the judgment as a question in the reader's voice, not as "show the scores". "Show" is not a judgment, and it cannot help you choose between bars, lines and a table.

## "Position beats angle" holds for one kind of judgment

The best-known rule for choosing charts is the accuracy ranking of visual encodings: position (dots or bar tops compared against the same scale) first, length (say, the middle segment of a stacked bar, where the starting points differ and only the lengths can be compared) and angle next, area worse and colour last. It comes from [Cleveland and McGill's 1984 experiments](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf), where participants judged what percentage the smaller value was of the larger. [Heer and Bostock (2010)](https://vis.stanford.edu/files/2010-MTurk-CHI.pdf) reran them with online participants and the rough ranking held. Both experiments, and the samples and methods of the follow-up studies below, are covered in the series paper guide "[How "Position Beats Angle" Was Measured](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock-en)".

The condition is what matters: the ranking measures one judgment, reading precise proportions. Change the judgment and the result changes.

- **Five chart types, ten tasks, no overall winner.** [Saket, Endert and Demiralp (2019)](https://arxiv.org/pdf/1709.08546) compared tables, bar charts, line charts, scatterplots and pie charts across ten tasks. For retrieving a single value, tables, bars and pies were faster than lines and scatterplots; for finding the maximum or minimum, bars were fastest; for finding anomalies, scatterplots were accurate, fast and preferred. One of the authors' recommendations: avoid line charts when readers need the precise value of a specific point.
- **Comparing points and comparing averages point in opposite directions.** [Kim and Heer (2018)](https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf) found that scatterplots with categories coded by colour did well for comparing individual points and poorly for comparing category averages once there were many categories. Encoding values as dot size lost to position for comparing points but did about as well as position for summary tasks.
- **The survey's conclusion.** [Quadri and Rosen (2022)](https://arxiv.org/abs/2107.07477) reviewed perception studies since 1980, organised by task, and put it plainly: no single visualization suits all situations.

So treat the ranking as a default. When readers need to read a number accurately, use position or length. When they need a trend, an average or the odd one out, look at the evidence for that judgment.

## The same chart, read with different accuracy by different people

Even with the judgment fixed, readers differ a lot. [Davis et al. (2024)](https://mucollective.northwestern.edu/files/2022-perception-individual-differences.pdf) replicated Cleveland and McGill's comparison task, estimated each person separately, and found that some people's accuracy patterns credibly deviate from the canonical ranking. The authors conclude that variation between individuals can dwarf the average differences between chart types.

That does not make the ranking useless; it tells you what happens on average. Who your readers are and which charts they are used to are questions no experiment answers for you. Saket's study also saw preference and performance come apart: for some tasks participants preferred tables and bar charts even though those were not the most effective forms, and one said simply, "I deal with bars a lot. I know how to read them."

The practical step is simple: once the chart is done, show it to three people who have not seen it, ask them the judgment question you wrote down, and check the answers. That beats choosing from any ranking table.

## Not drawing is an option: tables, sentences, big numbers

Once the judgment is written down, the answer is often not a chart.

**Use a table when readers look up values or need precise numbers.** Stephen Few's [Effectively Communicating Numbers](https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf) draws the line clearly: tables work best for looking up individual values or when values must be precise; graphs work best when the message lies in the shape of the data (patterns, trends, exceptions). Datawrapper's [guide to tables](https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables) adds more cases: readers looking for the row that applies to them, readers who will act on the numbers, comparisons in two directions (each model across months and each month across models), and ranks. On ranks, the reasoning is that first place is not twice as good as second, and bars of different lengths invite exactly that reading.

**Tables lose sometimes.** When readers judge trends, [Katsarava and Gaschler (2025)](https://link.springer.com/article/10.1007/s43545-025-01165-y) found no significant difference in accuracy between graphs and tables, but graph readers answered faster and with more confidence. Trends are chart territory.

**With one or two numbers, write a sentence.** "Latency dropped from 800 ms to 200 ms" does not need two bars. A large standalone number is fine too, but always give it something to compare against: "200 ms" on its own tells readers nothing about whether that is good. The designer Giorgia Lupi, in [Data Humanism](https://www.printmag.com/article/data-humanism-future-of-data-visualization/), criticised the idea that a couple of pictograms and a few big numbers can simplify complexity (for how to read that manifesto, see "[How to Read Data Visualization Manifestos](/posts/design/2026-12-10-infographic-dataviz-manifestos-en)"). Big numbers suit answers that really are one number, not as a substitute for a comparison.

**Same data, different readers, different judgments.** One-page slides from Japan's central ministries (nicknamed Kasumigaseki ponchi-e) have several times been redrawn by consultants and designers to be "easier to read", and each time the redraws drew pushback online. Critics argued that the first goal of an administrative document is to leave no room for misunderstanding, and that the deleted words matter to someone's interests ([Togetter 2021](https://togetter.com/li/1766292), [Hatena 2023](https://b.hatena.ne.jp/entry/s/togetter.com/li/2249060), both in Japanese). This is public debate, not research, but it shows the same point: an official checking every condition and a citizen who wants the gist make different judgments. Write down who is reading and what they need to judge before deciding which words can go.

## Example: one set of model scores, three questions, three forms

Below is made-up data for demonstration: five models on one benchmark, scored at three evaluation rounds.

| Model | 2026-03 | 2026-06 | 2026-09 |
|---|---|---|---|
| A | 61.2 | 66.0 | 71.4 |
| B | 68.5 | 69.1 | 69.8 |
| C | 55.0 | 63.2 | 70.9 |
| D | 70.2 | 70.5 | 70.6 |
| E | 48.7 | 52.3 | 58.1 |

### Question 1: "Which model is best in September?"

The judgment is ranking. Choose **horizontal bars sorted from highest to lowest, each labelled with its value**:

| Decision | Choice | Why |
|---|---|---|
| Order | Highest to lowest: A, C, D, B, E | Readers are looking for first place; sorting saves them the search |
| Value axis | Starts at 0 | A, C and D are less than a point apart, so their bars look almost equal, which is the truth |
| Labels | Score at the end of each bar | The gaps are small, so readers will want exact numbers |
| Title | "A, C and D within one point in September" | The answer is not "A wins" but that the top three are hard to separate |

Forms to avoid: a **truncated value axis** (starting at 69 turns a sub-point gap into a bar several times longer), and **ranks only** (ranks hide that the top three are nearly tied).

### Question 2: "If we switch to A, how many points do we gain over D, which we use now?"

The judgment is the size of a difference. The number readers want is the difference, so **plot the difference directly** instead of making them subtract between two bars:

| Model | Difference from D (September) |
|---|---|
| A | +0.8 |
| C | +0.3 |
| B | −0.8 |
| E | −12.5 |

Draw bars with D as zero: the zero line in the middle, positive values to the right, negative to the left, each bar labelled. If readers only care about A and D, skip the chart; "A scores 0.8 points above D" answers the question.

Forms to avoid: **five bars of raw scores** (readers have to do the subtraction) and a **pie chart** (this is not part-to-whole data).

### Question 3: "Who improved most in the last six months?"

The judgment is a trend. Choose a **line chart**: the three evaluation rounds on the x-axis, one line per model, the model name written at the end of each line instead of a separate legend. Put the one or two lines you want to stress (say C, which improved most) in an accent colour and the rest in grey.

[Zacks and Tversky (1999)](https://bpb-us-e2.wpmucdn.com/sites.wustl.edu/dist/e/952/files/2017/09/zacksmemcog99-12d5ktx.pdf) found that the same two numbers drawn as a line get described as a trend ("as X increases, Y decreases"), while drawn as bars they get described as a comparison ("A is larger than B"). If you want readers to see change, use the form that gets read as change.

Forms to avoid: **grouped bars per month** (readers compare within each group and miss the direction) and **the raw table above** (readers have to connect the trend in their heads).

All three questions use the same data. The only difference is the sentence written down before designing.

## Reference table: judgment → form → what to avoid

| Reader's judgment | Choose | Avoid | Why |
|---|---|---|---|
| Read a value | A table, or numbers labelled on the chart | Unlabelled line charts | Lines do worst for reading one point precisely (Saket 2019) |
| Find my own row | A sortable, searchable table | Any chart | Readers only look at their own row (Datawrapper 2019) |
| Rank: biggest, order | Sorted bars, axis from 0, values labelled | Truncated axis, ranks only | Truncation exaggerates gaps; ranks hide their size |
| Size of a difference | Plot the difference against a zero baseline, or write a sentence | Side-by-side bars readers must subtract | The difference is the number they want |
| Trend | Line chart, names at line ends | Grouped bars, raw table | Bars get read as separate comparisons (Zacks & Tversky 1999); tables are slower (Katsarava 2025) |
| Outlier | Dot plot (one dot per item along a single axis) or scatterplot | Long tables | Scatterplots find anomalies accurately and fast (Saket 2019); long tables need row-by-row scanning |
| Overall pattern: group averages | Compute the averages and plot them, or one small chart per group (on the same scale, so they can be compared directly) | Scatterplots with many categories told apart only by colour | With many categories, readers cannot see group averages (Kim & Heer 2018) |
| One or two numbers | A sentence, or a big number with a comparison | A chart for a single number | The chart adds no judgment for the reader |

This table is a set of defaults, not laws. When your readers are unusual, the data is large (Saket's study used 5 to 34 data points), or the judgment is not on the list, fall back on the earlier step: ask three people the judgment question.

## Things you can do tonight

1. Open a chart you made recently and write next to it: "After reading, the reader should be able to answer: ___?" If you cannot write it, or you end up with two or three questions, the chart is probably trying to do too much; split it in two or turn it into a table.
2. Check that sentence against the table above. If your form sits in the "Avoid" column, change it first.
3. Ask three people who have not seen the chart that question, after showing it for 10 seconds. If many get it wrong, fix the form before touching colour or type.

## Self-check

Match each of these five judgment sentences to a form, then think about what to avoid.

1. "The new model's scores in 20 languages; I want to know the Japanese score."
2. "How this API's price per million tokens changed over the past 12 months."
3. "How far apart our model and a competitor's are on three benchmarks."
4. "Among 30 benchmark scores, is any one implausibly high?"
5. "The headline of this release: time to first token is down to 200 ms."

<details>
<summary>Suggested answers</summary>

1. **Read a value, find my own row** → a sortable or searchable table. Avoid a chart of 20 bars: readers want one row, and the chart makes them scan everything.
2. **Trend** → a line chart with months on the x-axis and price changes annotated where they happen. Avoid one bar per month and avoid a table.
3. **Size of a difference** → one row per benchmark, plotting "ours minus theirs" against a zero line in the middle, with labels. With only three numbers, a table with a difference column or a single sentence also works. Avoid grouped bars with three bars per company.
4. **Outlier** → a dot plot or scatterplot (for example, the average score of comparable models on the x-axis and this model's score on the y-axis), with the point that strays labelled. Avoid a 30-row table.
5. **One number** → a sentence or a big number with a comparison ("down from 800 ms to 200 ms"). Avoid a bar chart drawn for a single number.

</details>

If you have not read the series introduction yet, start with the [series overview](/posts/design/2026-12-10-infographic-design-series-intro-en). For whether to draw a figure at all in teaching material, see [When teaching articles need diagrams](/posts/learning/2026-10-13-diagrams-in-teaching-articles-en).

## References

- Cleveland, W. S., & McGill, R. (1984). [Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf). *Journal of the American Statistical Association*, 79(387).
- Heer, J., & Bostock, M. (2010). [Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design](https://vis.stanford.edu/files/2010-MTurk-CHI.pdf). CHI.
- Saket, B., Endert, A., & Demiralp, Ç. (2019). [Task-Based Effectiveness of Basic Visualizations](https://arxiv.org/pdf/1709.08546). *IEEE TVCG*.
- Kim, Y., & Heer, J. (2018). [Assessing Effects of Task and Data Distribution on the Effectiveness of Visual Encodings](https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf). *Computer Graphics Forum* (EuroVis).
- Quadri, G. J., & Rosen, P. (2022). [A Survey of Perception-Based Visualization Studies by Task](https://arxiv.org/abs/2107.07477). *IEEE TVCG*.
- Davis, R., Pu, X., Ding, Y., Hall, B. D., Bonilla, K., Feng, M., Kay, M., & Harrison, L. (2024). [The Risks of Ranking: Revisiting Graphical Perception to Model Individual Differences in Visualization Performance](https://mucollective.northwestern.edu/files/2022-perception-individual-differences.pdf). *IEEE TVCG*, 30(3).
- Few, S. (2005). [Effectively Communicating Numbers: Selecting the Best Means and Manner of Display](https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf). Perceptual Edge.
- Muth, L. C. (2019). [What to consider when creating tables](https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables). Datawrapper Blog.
- Katsarava, M., & Gaschler, R. (2025). [Trend evaluation in short time series of climate change data: numerous advantages of line graphs over numbers](https://link.springer.com/article/10.1007/s43545-025-01165-y). *SN Social Sciences*.
- Zacks, J., & Tversky, B. (1999). [Bars and lines: A study of graphic communication](https://bpb-us-e2.wpmucdn.com/sites.wustl.edu/dist/e/952/files/2017/09/zacksmemcog99-12d5ktx.pdf). *Memory & Cognition*, 27(6).
- Lupi, G. (2017). [Data Humanism: The Revolutionary Future of Data Visualization](https://www.printmag.com/article/data-humanism-future-of-data-visualization/). PRINT.
- Togetter (2021). [「見やすくなった」「なにもわからん」政府が出すポンチ絵を「わかりやすく」手直しした資料へ賛否両論](https://togetter.com/li/1766292) (in Japanese).
- Hatena Bookmark (2023). [霞ヶ関パワポをデザイナーが作り直してみた→ポンチ絵には単語一つ一つに利権が絡んでいてプレゼン資料とは目的が異なるという話](https://b.hatena.ne.jp/entry/s/togetter.com/li/2249060) (in Japanese).
