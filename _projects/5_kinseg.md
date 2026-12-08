---
layout: page
title: "KinSeg: Kinyarwanda Word Splitter"
description: Neural model that splits Kinyarwanda words into prefixes, root and endings
img: assets/img/projects/kinseg.jpg
start: "2026-02"
when: "2026"
importance: 0
category: machine learning
---

**KinSeg** is a small neural model I co-built with Aidan and Moses that splits every Kinyarwanda word into its parts: prefixes, root and endings. A single Kinyarwanda verb can carry a whole English sentence. For example, _twarahamubonye_ means "we saw him there." General-purpose tokenizers, like the ones behind large language models, cut such words in the wrong places.

KinSeg undoes sound changes when parts join (_ku + iga = kwiga_), and it keeps English inside slang whole. For example, _barazipostinga_ becomes _ba &#124; ra &#124; zi &#124; posting &#124; a_.

### Results

We hand-wrote the correct split for 100 test words: 41 verbs, 29 nouns, 9 possessives, adjectives and numerals, and 21 slang words from tweets. On this benchmark, KinSeg reaches a **boundary F1 of 89.5** and splits **71% of words exactly right**. For comparison:

| System                  | Boundary F1 (0–100) |
| ----------------------- | ------------------- |
| **KinSeg (ours)**       | **89.5**            |
| KinSeg-Rules (ours)     | 85.7                |
| XLM-R                   | 37.7                |
| kin-tokenizer           | 34.0                |
| SentencePiece (Unigram) | 29.2                |
| KinyaBERT-large         | 19.7                |
| Morfessor 2.0           | 18.3                |
| GPT-4o tokenizer        | 12.7                |

### How it works

KinSeg was trained **without any hand-labeled answers**. It learns from raw text, guided by the structure of the language:

1. **Read the language:** 4.78 million words of Kinyarwanda, from news, Wikipedia, MasakhaPOS, translated GLUE, and tweets full of slang.
2. **Know the word shapes:** DeepKIN's slot tables give the order of subject, tense, object, root and endings, plus sound rules like _mu + a = mwa_.
3. **Learn what's likely:** a cost model picks the most probable split, guided by 73,566 words that DeepKIN's analyzer had already parsed.
4. **Keep English whole:** letters that can't be Kinyarwanda mark an English part.
5. **Train the neural net:** steps 2–4 form the rule engine, KinSeg-Rules. It splits 117,000 real words, we add 15,000 synthetic slang words, and a small neural net learns from all of them. The result, KinSeg, is a 2.4 MB model that runs on a CPU.

Built on DeepKIN by Antoine Nzeyimana (MIT-licensed tables and published analyses). Tweets come from AfriSenti, and part-of-speech data from MasakhaPOS.

**Links:** [Live demo](https://kinseg-kinyarwanda.vercel.app/) · [Code on GitHub](https://github.com/mosesmmoisebidth/kinseg-kinyarwanda) · [Run it in Colab](https://colab.research.google.com/github/mosesmmoisebidth/kinseg-kinyarwanda/blob/main/KinSeg_Colab.ipynb)
