---
title: "Moving Western Typography Rules onto Chinese Long-Form Graphics: Lupton's Thinking with Type on Letter, Text, and Grid, Checked Against Bringhurst and clreq"
date: 2026-12-10
category: design
type: deep-dive
tags: [infographic, reading-guide, book, cjk, traditional-chinese]
lang: en
series:
  name: "Infographic Design"
  order: 90
tldr: "Lupton's rules on hierarchy, grids, and never distorting letterforms carry over as they are; line length, line spacing, paragraph indents, and emphasis need Chinese rules instead. clreq suggests 17 to 40 characters per line for book text, a line height of roughly 1.5 to 2 times the type size, and a two-character indent on every paragraph; Chinese has no italic, so emphasis uses bold sans (hei) or color. Do not carry the Western 45 to 75 character measure, 120% leading, or unindented first paragraph straight into a Chinese long-form graphic."
description: "A reading guide to Ellen Lupton's Thinking with Type (Traditional Chinese edition 2026), based on the Letter, Text, and Grid excerpts and the opening essay of the Text chapter that the author published on the book's official website. It compares them with Bringhurst's line-length rule from The Elements of Typographic Style and with the W3C Requirements for Chinese Text Layout (clreq), and sorts which Western rules carry over to Chinese long-form graphics, which need changing, and which do not apply."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-lupton-thinking-with-type)

People who make Chinese long-form graphics often pick up a few rules from Western typography books: 45 to 75 characters per line, leading at 120% of the type size, no indent on the first paragraph, italics for emphasis. Applied straight to Chinese, these rules make lines too long and too cramped, and software slants emphasized characters into distorted shapes. This guide takes a classic Western typography primer and checks it rule by rule against the W3C *[Requirements for Chinese Text Layout](https://www.w3.org/TR/clreq/)* (clreq), sorting the rules into keep, change, and does not apply. Afterwards you can fix the four things that go wrong most often in your own long-form graphics: line length, line spacing, paragraph indents, and emphasis.

The book is *Thinking with Type* by [Ellen Lupton](https://www.aiga.org/inspiration/talks/ellen-lupton-thinking-with-type-with-ellen-lupton), an American graphic designer, curator, and design educator. She teaches graphic design at the Maryland Institute College of Art (MICA) in Baltimore, spent many years curating contemporary design at Cooper-Hewitt, National Design Museum, and received the AIGA Gold Medal in 2007. The book is written for "designers, writers, editors, and students" (its subtitle). It first came out in 2004, and the [third edition](https://papress.com/products/thinking-with-type-3-edition) appeared in March 2024. The Traditional Chinese edition, translated from the third edition by Lin Ting-ju, was published by Business Weekly in March 2026 as *[圖解字型思考指南](https://www.books.com.tw/products/0011046511)* (in Chinese).

This guide is based on what the author published on the book's official website: the book has three parts, Letter, Text, and Grid, and the site posted a few thousand words from each plus the essay that opens the Text chapter. The site has since closed, so quotations come from the [Internet Archive's 2020 snapshots](https://web.archive.org/web/2020/http://thinkingwithtype.com/) and reflect the second edition. Robert Bringhurst's *[The Elements of Typographic Style](http://webtypography.net/2.1.2)*, used here for comparison, has no published chapters, so it is quoted only through the publisher's excerpted lines and passages quoted on the web.

## What Lupton argues: typography is an interface that lets readers read less

The [essay](https://web.archive.org/web/2020/http://thinkingwithtype.com/misc/TextEssay.pdf) that opens the Text chapter states its position on the first page:

> Although many books define the purpose of typography as enhancing the readability of the written word, one of design's most humane functions is, in actuality, to help readers avoid reading.

Most typography books say typography exists to make text easier to read. Lupton says one of design's kindest jobs is to spare readers from reading. An indent tells you a new idea starts here; a link tells you that you can jump elsewhere; page numbers, headings, and indexes all let people get in and out of a one-way stream of words. A reader may be hunting for one number, or trying to pull something usable out of a large pile of content in very little time.

The essay also recalls a classical metaphor: typography as a clear crystal goblet for content, where readers see the wine and not the glass. Designers began challenging that metaphor in the 1980s. By the end, Lupton calls typography "an interface to the alphabet," the interface between readers and written language. She grants that readers usually ignore this interface, but also says "the interface should be allowed to fail."

Read "fail" inside the interface metaphor: a good interface goes unnoticed, so the moment readers notice the typography, the interface has, in that sense, failed. Lupton's point is that this failure is sometimes deliberate: when the typography shows itself, readers can see how a page is put together. The Text excerpt has an example. In *Design beyond Design* (2004), designed by Jan van Toorn, an ongoing conversation is laid out so that whole lines and blocks of text slide into the margin each time the speaker changes. Readers see the layout move, and so they see the voice change.

Bringhurst's position is closer to the goblet. *The Elements of Typographic Style* first appeared in 1992; the Traditional Chinese edition, translated by Chen Chung-kuan, was published by Net and Books in 2021 as *[字體的技藝](https://www.books.com.tw/products/0010900654)* (in Chinese). The lines the publisher excerpts open with the idea that typography exists to honor the content of the text. Another says the typesetter should do the job well and then disappear from view.

For people who make infographics, Lupton's view is the more useful one. Infographic readers rarely read top to bottom; they scan headings, look for numbers, and check annotations. Two more passages in the essay bear directly on infographics. One says icons are less universal than people assume: text often gives a more specific cue than a picture, and icons still need explanations when translated into other languages. The other says white space is not always a kindness. She cites [Edward Tufte](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia-en)'s case for packing more information onto a single surface: a well-organized, densely packed page is sometimes easier to search than several pages of empty space.

## Letter: size is relative, and letterforms should not be distorted

The [Letter excerpt](https://web.archive.org/web/2020/http://thinkingwithtype.com/contents/letter/) starts with size. Western type is measured in points, and one point is 1/72 inch. She immediately adds "Scale is relative": the same 12-point type looks tiny on a 32-inch monitor and flabby on a printed book page. How big type looks depends on how it compares with the elements around it and with the reader's distance.

Next comes a rule she returns to: do not use software to squash or stretch type horizontally or vertically. Stretching distorts stroke weights, making thick parts thin and thin parts thick. If the type does not fit, choose a face designed to be condensed or wide. The site's "Type Crimes" games list this as the first crime. The other two are using straight inch marks (") in place of curly quotation marks, and slanting a roman face to fake an italic (pseudo italics). A true italic is a separately designed set of letterforms, not a slanted roman.

On mixing typefaces, she compares it to making a salad: few ingredients, each with a clear role, chosen so that each typeface is clearly different from the others, rather than two faces that look nearly alike. When two Western typefaces share a line, designers usually adjust sizes so the x-heights (the height of lowercase x) line up.

The remaining sections handle things specific to Western type: all caps and small caps, and two kinds of numerals. Lining numerals are the height of capital letters; old-style numerals have ascenders and descenders like lowercase letters, so they sit more quietly in running text. Lupton also describes lining numerals as sharing one width so that they line up in columns. Height and width are separate properties, though. Numerals that all take the same width are tabular figures, and the [OpenType specification](https://learn.microsoft.com/en-us/typography/opentype/spec/features_pt) lists them as a separate feature from lining figures; old-style numerals can be tabular too. Tables need tabular figures so that digits line up.

## Text: spacing, leading, alignment, paragraphs, and hierarchy

The [Text excerpt](https://web.archive.org/web/2020/http://thinkingwithtype.com/contents/text/) is the part of the three that clashes most with Chinese, because it deals with text line by line and paragraph by paragraph.

**Spacing.** The Latin alphabet was never designed for mechanical spacing, so gaps open up around W, Y, V, and T. Western fonts therefore carry a kerning table that adjusts the space between specific pairs of letters. Tracking across a block of text is usually changed only in small steps; she notes that white type on a black background is considered more legible when it is tracked out a little.

**Leading.** Line spacing is the distance from one baseline to the next. She writes that most layout and imaging software defaults to 120% of the type size, so 10-point type gets 12 points of line spacing. Designers adjust from there: tighter leading makes a denser block of text, while looser leading turns each line into a separate graphic element.

**Alignment.** Centered, justified, flush left, and flush right each have traditional uses. Title pages are centered; poetry is set flush left because the line breaks are part of the form.

**Vertical text.** Latin letters are designed to sit side by side, and stacking them one on top of another looks precarious, especially in lowercase. She notes that Chinese and other Asian scripts are traditionally written vertically and that their square characters support this. To set Latin text vertically, the simplest method is to rotate the whole line 90 degrees rather than stack letters.

**Paragraphs.** "Paragraphs do not occur in nature": they are a literary convention for cutting content into digestible portions. A typical indent is one em (roughly the width of the type size), but she advises against indenting the very first paragraph, since nothing needs separating when the text has just begun. Space between paragraphs is another option.

**Hierarchy.** This is the rule in the excerpt that transfers most directly to infographics. Each level of a hierarchy is signaled by one or more cues, applied consistently across the document. A cue can be spatial (indent, line spacing, placement) or graphic (size, typeface, color). Some redundancy is fine, such as marking a paragraph with both a line break and an indent so that each backs up the other, but she suggests "no more than three cues" for each level or break. Emphasizing a word inside a paragraph usually needs only one signal, and "Italic is the standard form of emphasis."

## Grid: leading as the unit

The [Grid excerpt](https://web.archive.org/web/2020/http://thinkingwithtype.com/contents/grid/) is the shortest. It opens with the golden section and lays out both sides: some designers are fascinated by it, while others think it is no better a basis for proportions than standard paper sizes, halving a page, or whole-number formats.

Then come three kinds of grid. A multicolumn grid lets text and images occupy one column or span several, and "Not all the space has to be filled." A horizontal hang line lets all body text hang from the same line. A modular grid divides the page into equal units both across and down, a method Swiss designers devised in the 1950s and 1960s.

The modular grid takes its unit from the baseline grid. Choose the size and leading of the body text, say 10-point type on 12 points of leading, and anchor every element in the document to that 12-point rhythm. If a column holds 42 lines, it divides neatly into 7 modules of 6 lines each. Headlines and captions also get leading that fits the baseline grid; her example is an 18-point headline on 24 points of leading, exactly two grid units. Pictures follow the modules for placement and cropping: align the top edge to a grid line and crop the height to a whole number of modules, so with six-line modules a picture is 72 or 144 points tall. She ends with "Don't force it": sometimes a layout works better when you override the grid.

## Moving to Chinese long-form graphics: what to keep, what to change

Checking those rules one by one against clreq sorts them into three groups. clreq is written by the Chinese Layout Task Force of the W3C Internationalization Interest Group and documents layout practice for Traditional and Simplified Chinese; it is not a binding standard. The current version is a Group Note Draft from November 2026. Every entry in the Chinese column below comes from clreq.

| Rule | Western practice | Chinese practice | What to do in a long-form graphic |
|---|---|---|---|
| Line length | Bringhurst ([quoted passage](http://webtypography.net/2.1.2)): 45 to 75 characters, counting spaces | Book text mostly 17 to 40 characters; no fewer than 10, and no more than 48 in horizontal text; line length an integer multiple of the type size | Count the Chinese characters per line |
| Line spacing | Lupton: software default about 120% of type size, baseline to baseline | Gap between lines about 50% to 100% of type size, i.e. a line height of 1.5 to 2 times; going higher does not improve readability | Set line height to 1.5 to 2 times |
| Paragraphs | Lupton: indent one em, leave the first paragraph unindented | Indent every paragraph by two characters, including the first; leaving the first unindented is a Western book convention. Alternatively, no indent plus paragraph spacing | Pick one and use it throughout |
| Emphasis | Lupton: italic is the standard | Heavier hei (sans) type; dots placed under characters (clreq's emphasis marks) are another option, but Taiwan's Ministry of Education punctuation manual does not include them | Bold hei or color, never italic |
| Letter spacing | Kerning tables, small tracking adjustments | Character frames are square and set solid by default; extra spacing only for headings, short captions, and children's books | No extra tracking in body text |
| Alignment | Four modes, each with its uses | Every line except the last in a paragraph aligns at both start and end | Justify body text |
| Mixed scripts | Match x-heights by adjusting size | No more than a quarter of a Chinese character's width between Han characters and Latin letters or digits | Follow clreq's spacing |
| Vertical text | Rotate Latin lines 90 degrees, do not stack | Latin words in vertical text rotate 90 degrees clockwise; two- or three-digit numbers can sit horizontally in one cell | The two agree |
| Grid | Baseline grid built on leading | Character grid aligned both ways; headings occupy a whole number of lines | Build the grid in character units |

**Keep**: hierarchy with at most three cues, the logic of grids, judging size relative to context, not distorting letterforms, not faking italics. These rules govern how readers scan a page, whatever the script. The grid rule even matches across both: Lupton wants heading leading to fit the baseline grid, and clreq measures heading space by "occupied lines." A one-line heading occupying three lines, for example, means the heading itself takes one line and the other two are blank space above and below it; a two-line heading occupying five lines adds three blank lines. clreq does not say how to split the space between above and below. In an infographic a heading should read as part of the block beneath it, so I put the extra line above: for a five-line slot, two blank lines above and one below. The only difference is the unit: Western grids use leading, Chinese grids use characters.

**Change**: line length, line spacing, paragraphs, and emphasis. Line length is the easiest to get wrong, because the two sides count different things. Bringhurst counts Latin letters plus spaces; the original passage is quoted on Richard Rutter's *[The Elements of Typographic Style Applied to the Web](http://webtypography.net/2.1.2)*. clreq counts full-width Chinese characters. So do not halve 66 characters to get a Chinese measure; use clreq's numbers directly. Line spacing works the same way: Chinese set at the Western default of 120% leaves only a fifth of the character height between lines, tighter than clreq's minimum.

**Does not apply**: small caps, old-style numerals, kerning tables, x-height matching. All of them depend on the uppercase and lowercase letters and the ascenders and descenders of the Latin alphabet, which have no counterpart in Chinese.

Spacing in mixed Chinese and Latin text, punctuation that cannot start a line, and the use of 「」 quotation marks are covered point by point in the series article [Fixing charts for phones and Chinese text](/posts/design/2026-12-10-infographic-mobile-cjk-type-en), so they are not repeated here.

## Why the numbers in this table are only a starting point

A long-form graphic is not a book. clreq's 17 to 40 characters is a reference range for book text, and clreq itself notes that newspapers and magazines use shorter lines than books. Long-form graphics viewed on phones are usually narrower still, so the 10-character floor matters more often than the 40-character ceiling. clreq sets that floor to keep readers from changing lines too often and losing their place.

Lupton does not treat rules as dogma either. The [official site's home page](https://web.archive.org/web/2020/http://thinkingwithtype.com/) quotes design curator Andrew Blauvelt saying the book "offers principles without dogma." The "Don't force it" in the grid section and the two-sided treatment of the golden section reflect the same attitude.

## Are these two books still worth reading?

*Thinking with Type* is, especially in the third edition. The excerpts are strongest on vocabulary and exercises: you come away knowing that kerning and tracking differ, that a typeface is how a set of letters looks while a font is the software that lets a computer use it, and why tables need tabular figures. Each part comes with a classroom project, such as using a single type size and flush-left alignment only, so that hierarchy must come from spatial arrangement alone. Some software in the second-edition excerpts is dated, for example QuarkXPress and Type 1 fonts. The third edition rewrote the content and added 32 pages. The publisher lists new chapters on writing systems around the world, variable fonts, and advice on readability and accessibility; the Korean chapter, for instance, was written by Taekyeom Lee of the University of Wisconsin–Madison and coauthors. The Traditional Chinese edition is translated from this edition.

Its rules, though, are built mainly on the Latin alphabet. Use it to learn how to think, and use clreq to look up how Chinese is set. Keeping both at hand is safer.

*The Elements of Typographic Style* suits readers who want to know where the rules come from. Its stance that typography should be invisible is the opposite of Lupton's "sometimes the interface should be noticed," and reading the two side by side helps you decide which kind of typography your graphic needs. It too is about Western book typography, so its numbers for line length and leading should not be applied directly to Chinese.

## Are these rules norms, consensus, or experimental findings?

Whether a design rule rests on experiments, on industry consensus, or only on the author's judgment determines how far you can trust it. Nearly every rule read here falls into the latter two. Lupton's rules come from print tradition and teaching experience; "no more than three cues" per level, for example, is her advice, and the excerpt cites no experiment for it. When Bringhurst gives 45 to 75 characters, his phrase is "widely regarded." clreq is a document that records existing publishing practice.

The essay cites experimental work in one place: human-computer interaction studies from the late 1980s found that crisp black text on a white background can be read as efficiently on screen as on paper. Lupton uses this to argue that web readers' impatience comes from culture, not from the screen itself.

On the Chinese side the evidence is thinner. The series [overview](/posts/design/2026-12-10-infographic-design-series-intro-en) and the phones-and-Chinese-layout article both note that no direct experiment yet tests what line length or line spacing makes chart labels easiest for Chinese readers. So the advice here is "set it by the norms first, then test with readers," not "set it this way and it will read best."

To decide whether a Western rule can be moved over, ask what it governs:

1. **The shapes of Latin letters** (case, x-height, italics, gaps between letters): the rule itself does not apply; look up the Chinese counterpart in clreq.
2. **How long lines are, how close they sit, and how paragraphs start** (line length, line spacing, indents): borrow the principle, but replace the numbers with clreq's.
3. **How readers scan** (hierarchy, grids, contrast, relative size): keep it, then test with people.

## What you can do tonight

Open a Chinese long-form graphic you made recently, find its longest block of body text, and check four things:

1. **Count characters.** How many Chinese characters per line? More than 40: split into two columns or narrow the text area. Fewer than 10: do not shrink the type first. On phones type size comes first, and it must not go below the floor worked out in the phones-and-Chinese-text article (a character height of about 2.3 mm on a phone). If the type is already at that floor and a line still cannot hold 10 characters, change the layout: drop side-by-side panels, widen the text area, or move content to the next screen.
2. **Measure line height.** How many times the type size is it? Below 1.5, open it up; above 2, bring it back.
3. **Check paragraph starts.** Are paragraphs indented two characters, or separated by paragraph spacing? Either works; use only one per graphic.
4. **Find emphasis.** Is any Chinese text slanted by software? Change it to bold hei or a different color. For each level of the hierarchy, count the cues and check there are no more than three.

Then give the graphic to someone who has not seen it and ask them to find, within ten seconds, the one number you most want them to see. If they cannot, check the hierarchy first, then the type.

## References

- Ellen Lupton. *[Thinking with Type](https://web.archive.org/web/2020/http://thinkingwithtype.com/)* official website (Internet Archive, 2020 snapshots): [Letter](https://web.archive.org/web/2020/http://thinkingwithtype.com/contents/letter/), [Text](https://web.archive.org/web/2020/http://thinkingwithtype.com/contents/text/), [Grid](https://web.archive.org/web/2020/http://thinkingwithtype.com/contents/grid/), [Extras](https://web.archive.org/web/2020/http://thinkingwithtype.com/extras/)
- Ellen Lupton. [Text Essay from Thinking with Type](https://web.archive.org/web/2020/http://thinkingwithtype.com/misc/TextEssay.pdf) (PDF from the official site, Internet Archive snapshot)
- Princeton Architectural Press. [Thinking with Type, 3rd Edition](https://papress.com/products/thinking-with-type-3-edition) (publisher's page)
- AIGA. [Thinking With Type with Ellen Lupton](https://www.aiga.org/inspiration/talks/ellen-lupton-thinking-with-type-with-ellen-lupton)
- UW–Madison School of Education. [Graphic design faculty member is coauthor of book chapter](https://education.wisc.edu/news/graphic-design-faculty-member-is-coauthor-of-book-chapter/) (2024-05-15)
- Books.com.tw. *[圖解字型思考指南](https://www.books.com.tw/products/0011046511)* (Business Weekly, 2026, trans. Lin Ting-ju) (in Chinese)
- Books.com.tw. *[字體的技藝](https://www.books.com.tw/products/0010900654)* (Net and Books, 2021, trans. Chen Chung-kuan; publisher's excerpted lines) (in Chinese)
- Richard Rutter. [2.1.2 Choose a comfortable measure](http://webtypography.net/2.1.2), *The Elements of Typographic Style Applied to the Web*
- W3C. [Requirements for Chinese Text Layout](https://www.w3.org/TR/clreq/) (clreq), W3C Group Note Draft, 2026-11-04
- [Fixing charts for phones and Chinese text: type size by visual angle, cut before you shrink, line-break rules and right-to-left time axes](/posts/design/2026-12-10-infographic-mobile-cjk-type-en)
- [Does PowerPoint Make Us Stupid? Tufte's The Cognitive Style of PowerPoint, the Columbia Slide, and Its Critics](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia-en)
