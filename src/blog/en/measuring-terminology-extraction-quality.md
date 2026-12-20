---
title: 'How do you measure the quality of automatic terminology extraction?'
description: 'A language model can pull terms out of documents in minutes. How to tell whether they are right, and why you still need a person and a gold dataset.'
date: 2026-12-21
key: measuring-terminology-extraction
service: knowledge_management
draft: false
reviewed: false
---

You measure the quality of automatic terminology extraction by comparing its output with a gold dataset: a list of terms that experts approved for the same documents. The comparison gives two basic numbers: precision (how many of the suggested terms really are terms) and recall (how many of the real terms the system found). Without a gold dataset, quality can only be guessed. This principle is at the heart of [language-analytics, developed in-house at Moonbloom Labs in collaboration with EUBA](/work/#language-analytics).

## Why is terminology a problem at all?

Every field has its own language. A law, a methodology or a technical standard uses terms with a precise meaning, and when a translator, an analyst or a new colleague gets one wrong, the mistake spreads. Companies and institutions therefore keep glossaries: lists of terms with a definition, a translation and the domain they belong to.

A glossary built by hand is reliable but slow. Across hundreds of documents it takes months, and even then the question remains whether anything is missing.

## What can a language model do today?

A language model can suggest a list of terms from a professional text very quickly, and often surprisingly well. It has three weaknesses that matter for terminology:

- **It also suggests ordinary phrases.** Not every multi-word expression is a term.
- **The output changes.** The same document and a slightly different prompt can give a different list.
- **It cannot say where a term came from.** Without a link to a specific place in the document, a suggestion is hard to check.

The article [The Recent Advances in Automatic Term Extraction: A survey](https://arxiv.org/abs/2301.06767) gives an overview of extraction methods, from statistical to neural. The common conclusion is that without careful evaluation, methods cannot be compared.

## What is a gold dataset, and how do you measure with it?

A gold dataset is a set of documents in which experts have marked every term. Once you have one and "freeze" it, meaning you stop changing it, you can compare any method or change against it:

- **Precision** is the share of suggested terms that are in the gold dataset. Low precision means a lot of noise that someone has to remove by hand.
- **Recall** is the share of gold-dataset terms the system found. Low recall means the glossary will have gaps.
- **F1** combines both numbers into one, so that variants are easy to rank.

What matters is that the gold dataset does not change along with the system. Otherwise you would be measuring a moving target, and every improvement could just be a change of rules.

## Why a hybrid workflow with a person?

In practice a combination works best: the machine suggests, a person decides. The model and other methods prepare candidates, each candidate links to its document, page and exact character range, and a reviewer approves it, edits it, merges it with another or rejects it.

This is faster than building a glossary by hand and more reliable than fully automatic output. Every reviewer decision also goes into an audit log, so it is clear who approved what and when.

## How does language-analytics do it?

language-analytics reads Slovak professional documents in PDF, DOCX, DOC, XLSX and HTML, and handles scans through OCR. It adds definitions, English equivalents and subdomains to the suggested terms. Every generated field links to the source excerpt, so a reviewer can always check it. Quality is measured continuously against frozen gold datasets. The application has been tested on 193 source files in six domains.

## What does the research say?

Our research paper _Measuring the Quality of Monolingual Automatic Terminology Extraction. A comparative case study of prompt assistance and a hybrid terminology workflow_ (Jozef Štefčík, Filip Kalaš, Michal Maxian, Boris Hnila) compares two approaches: extraction with prompt assistance and a hybrid terminology workflow. The paper is under peer review. Once it is published, we will add it to the [Research](/work/#research) section.

## When is this worth it for you?

If you have hundreds of professional documents, a glossary nobody has time to maintain, or translators who need consistent terminology, start with a small sample. A few documents are enough to show quickly which terms the machine suggests, how many of them hold up and how much work is left for the reviewer.
