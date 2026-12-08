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

**KinSeg** is a small neural model I co-built with Aidan and Moses that splits Kinyarwanda words into their parts: prefixes, root and endings. One Kinyarwanda verb can carry a whole sentence (_twarahamubonye_ = "we saw him there"), and general-purpose tokenizers like GPT-4o's cut these words in the wrong places.

- **Results:** on 100 hand-labeled test words, KinSeg scores a **boundary F1 of 89.5**, compared with **12.7 for the GPT-4o tokenizer**, and splits 71% of words exactly right.
- **Approach:** it was trained without hand-labeled answers, using 4.78M words of raw Kinyarwanda text plus a rule engine built on DeepKIN's word structure. It also keeps English inside slang whole.
- **Size:** a 2.4 MB model that runs on a CPU.

**Links:** [Live demo](https://kinseg-kinyarwanda.vercel.app/) · [Code on GitHub](https://github.com/mosesmmoisebidth/kinseg-kinyarwanda) · [Run it in Colab](https://colab.research.google.com/github/mosesmmoisebidth/kinseg-kinyarwanda/blob/main/KinSeg_Colab.ipynb)
