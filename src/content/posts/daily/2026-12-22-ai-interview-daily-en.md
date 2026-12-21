---
title: "AI Engineer Interview Daily — 2026-12-22: Deep Learning & NLP"
date: 2026-12-22
category: daily
type: digest
tags: [ai-engineer-interview, daily, deep-learning]
lang: en
description: "Tuesday's topic is Deep Learning & NLP: practice answering 'how do you pick the vocabulary size for a new model?' by connecting BPE merges and byte-level design to the trade-off between embedding parameters and sequence length."
tldr: "Vocabulary size trades sequence length against parameter count. A larger vocabulary means fewer tokens for the same text, but bigger embedding and output layers, and rare tokens that get too few training examples. GPT-2's 50,257-token vocabulary puts about 38.6 million weights in the embedding table alone, roughly a third of the smallest model's 117 million parameters."
series:
  name: "AI Engineer 面試日練"
  order: 125
---

> :globe: [中文版](/posts/daily/2026-12-22-ai-interview-daily)

## Today's topic

Tuesday is Deep Learning & NLP. The last two Tuesdays covered LoRA and pre-norm versus post-norm. Today goes one level lower, to the tokenizer.

Natively's tokenization question bank, updated on December 12, lists "pick a vocabulary size for a new model" as a standard scenario question. TensorTonic's BPE guide from the same week ties merge rules, byte-level design and vocabulary size into one thread. These questions usually show up in phone screens or LLM-fundamentals rounds. The interviewer wants to hear you connect the vocabulary to cost, context and parameter count, not recite the BPE steps.

## Core concepts

### Why subwords, not words or characters

A word-level vocabulary needs a cap, so names, compounds and typos outside it become unknown tokens. A character-level vocabulary has no unknowns, but sequences get several times longer, and attention cost grows with sequence length. Subwords sit in between: common words stay one token, and rare words split into pieces the model has already learned.

### How BPE builds the vocabulary

BPE works bottom-up. Start from base symbols, repeatedly merge the most frequent adjacent pair into a new symbol, and stop when the vocabulary hits the target size. Vocabulary size equals base symbols plus merges. WordPiece is also bottom-up, but it merges pairs that occur together more often than their parts' individual frequencies predict (BERT-family models use it). Unigram goes the other way: it starts with many candidates and prunes (T5 uses it).

### Byte-level BPE: no unknown tokens

Byte-level BPE merges over UTF-8 bytes, so the base vocabulary is the 256 byte values, and any language or emoji can be encoded. GPT-2's 50,257 entries are 256 bytes, 50,000 merges and one end-of-text token. The GPT-2 paper notes that using Unicode characters as the base would need over 130,000 symbols before any merge.

### Vocabulary size: sequence length versus parameters

A bigger vocabulary turns the same text into fewer tokens, so more fits in the context window and attention costs less. The price is three-fold: the embedding table grows (vocabulary times model width), the output softmax covers the whole vocabulary at every step, and rare tokens see too few examples to train well.

### Do the arithmetic in your head

GPT-2's smallest model has width 768, so the embedding table is 50,257 × 768, about 38.6 million weights, roughly a third of the 117 million total listed in the paper. An untied output layer adds another copy. A big vocabulary hurts small models most; in large models the cost is diluted.

## Today's practice question

### Question

You are pretraining a mid-sized model from scratch on English, code and five other languages, including a non-Latin script such as Hindi. How do you decide the vocabulary size? What do you watch for if you later add a few special tokens?

**Source**: self-written (based on tokenization question types from Natively and TensorTonic)　**Difficulty**: Medium　**Round**: phone screen

### How to break it down

1. **Clarify first**: How large is the model? What share of the data is multilingual? Is the goal cheaper inference or more effective context? Can the tokenizer change later?
2. **Build a framework**: Split the vocabulary decision into two ledgers, sequence length (cost and context) and parameters (embedding plus output layer), then add the hidden cost of undertrained rare tokens.
3. **Go to the core**: With multilingual data, a small vocabulary shatters non-Latin scripts. TensorTonic measured the same Hindi sentence at 37 tokens with GPT-2's vocabulary, 27 with cl100k_base and 11 with o200k_base, while the English sentence is 7 tokens in all three.
4. **Close**: Settle it with an experiment. On your own corpus, measure average tokens per thousand characters at several vocabulary sizes, and check how uneven compression is across languages.

### Sample answer (how you could say it in the interview)

> **Start with the ledger.** Vocabulary size trades sequence length against parameters. A larger vocabulary means fewer tokens for the same text, cheaper inference and more usable context. But the embedding table is vocabulary times width, and the output layer scores the whole vocabulary at every position. In GPT-2 small, a 50k vocabulary at width 768 is about 38.6 million embedding parameters, roughly a third of the model, so I would stay conservative for a small model.
>
> **Multilingual data is the deciding factor.** With five extra languages, including non-Latin scripts, a small vocabulary splits them into many tokens, which raises cost and shrinks effective context. I would use byte-level BPE to avoid unknown tokens, then sweep a few vocabulary sizes on our own corpus. I would measure average tokens per language and pick the point where compression is reasonably even across languages and the embedding share stays under control. I would not copy someone else's number.
>
> **The trap with new tokens.** New tokens add embedding and output rows that have never been trained, so they mean nothing until you fine-tune them. With LoRA, you also have to make the embedding and output head trainable or save them, otherwise the new tokens never learn.

### Self-check

Use this table to see whether your answer covered the key points:

| Checklist item | Mentioned? |
|---------|---------|
| Vocabulary size trades sequence length against parameters | |
| Estimates embedding parameters as vocabulary × width | |
| Multilingual data drives the size; non-Latin scripts compress worse | |
| Byte-level BPE avoids unknown tokens | |
| Measures tokens per thousand characters on your own corpus instead of copying a number | |
| Bonus: new-token rows are untrained, and LoRA needs extra handling | |

## Further reading

- [Byte Pair Encoding Explained (TensorTonic)](https://www.tensortonic.com/guides/byte-pair-encoding) — from the merge loop to the GPT-2 tokenizer, with measured token counts across vocabulary sizes.
- [Tokenization Interview Questions for LLMs (Natively)](https://heynatively.com/interview-questions/tokenization) — BPE, WordPiece, Unigram and SentencePiece compared, plus the vocabulary arithmetic.
- [55 Fine-Tuning LLM Interview Questions and Answers for 2026 (CloudSoftSol)](https://cloudsoftsol.com/blog/fine-tuning-llm-interview-questions/) — has a question on adding tokens under LoRA.

## References

- [Byte Pair Encoding Explained (TensorTonic)](https://www.tensortonic.com/guides/byte-pair-encoding) — byte-level BPE, GPT-2's 50,257 vocabulary, about 38.6 million embedding parameters, and the Hindi 37/27/11 token measurements.
- [Tokenization Interview Questions for LLMs (Natively)](https://heynatively.com/interview-questions/tokenization) — BPE, WordPiece and Unigram comparison and the vocabulary-size trade-off.
- [55 Fine-Tuning LLM Interview Questions and Answers for 2026 (CloudSoftSol)](https://cloudsoftsol.com/blog/fine-tuning-llm-interview-questions/) — new tokens add untrained embedding and output rows (search snippet only, full page not read).
