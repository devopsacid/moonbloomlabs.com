---
title: 'GDPR and AI over internal documents: what to settle first'
description: 'Before an AI prototype reads your internal documents: data minimisation, anonymised samples, processors, EU hosting, DPAs and retention, in plain terms.'
date: 2026-12-19
key: gdpr-ai-internal-documents
service: knowledge_management
draft: true
reviewed: true
---

[TODO: legal review]

You can build an AI prototype over internal documents in a GDPR-compliant way, but a few questions are much easier to settle before the first file is shared than after. The short list: use only the data the prototype needs, prefer anonymised or sample data, know which processors will see the text and where, have a data processing agreement in place, and agree how long everything is kept. This article is a practical checklist, not legal advice; your data protection officer or lawyer has the final word.

## Why do internal documents need care at all?

Internal documents rarely look like personal data at first glance. A support manual, a project wiki, a shared drive of contracts. Yet almost all of them contain some: names and email addresses of colleagues, customer details in tickets, signatures in contracts, sometimes health or salary information in HR files.

As soon as an AI system reads those documents, it processes that personal data. The [General Data Protection Regulation](https://eur-lex.europa.eu/eli/reg/2016/679/oj) applies to that processing the same way it applies to any other system. The AI part does not create an exception, but it does add places where data can end up: indexes, logs, model providers and test sets.

## What is the purpose, and what is the legal basis?

Start by writing down, in one or two sentences, what the prototype is for. "Test whether employees can find answers in our IT policies faster" is a purpose. "Explore what AI can do with our data" is not.

A clear purpose does three things:

- it determines which documents are actually needed,
- it gives your data protection officer something concrete to assess the legal basis against (Article 6 GDPR),
- it keeps scope creep in check later.

Deciding the legal basis is your organisation's call, as the controller. A prototype does not change who that is.

## How little data can the prototype work with?

Data minimisation (Article 5(1)(c)) is the principle that does the most practical good here. For a prototype, the question is rarely "can we use this data?" and more often "do we need it at all?"

In order of preference:

1. **Documents without personal data.** Policies, manuals, product documentation and technical specifications often answer the core question on their own.
2. **Anonymised documents.** Names, contact details and identifiers removed in a way that cannot reasonably be reversed. Truly anonymised data falls outside the GDPR (Recital 26).
3. **Pseudonymised documents.** Identifiers replaced with placeholders while a key exists somewhere. This lowers risk, but pseudonymised data is still personal data, and all the rules still apply.
4. **Real documents with personal data**, only when the question cannot be answered otherwise, and with the rest of this list settled.

A representative sample is usually enough. The point of a prototype is to learn whether the approach works on your kind of content, not to load everything you have.

## Who processes the data, and where?

An AI system over documents typically involves several parties, and each one needs to be on your list:

- **The model provider** that receives the question and the retrieved passages.
- **The embedding provider**, if different, which turns passages into vectors.
- **The hosting provider** for the index, the application and the logs.
- **Whoever builds the prototype**, if they handle the documents.

For each of them, check:

- **Their role.** Most will act as processors on your behalf, which requires a contract meeting Article 28 GDPR, usually called a data processing agreement (DPA).
- **Their sub-processors.** Your DPA should tell you who they pass data on to.
- **Location.** Hosting in the EU or EEA keeps things simpler. Transfers outside it are possible, but need a basis under Chapter V, such as an adequacy decision or standard contractual clauses.
- **Use of your data for training.** Many business offerings from model providers state that customer inputs are not used for training. Read the terms for the specific service and tier you will use, rather than assuming.

Open-weight models hosted in your own environment remove the external model provider from this list. They bring their own trade-offs in quality, cost and operations, which is exactly the kind of decision a prototype can make visible.

## What happens to the data after the prototype?

Storage limitation (Article 5(1)(e)) applies to the prototype as much as to production. Agree up front:

- how long the sample documents, the index and the vectors are kept,
- what is logged: questions, retrieved passages, answers, and for how long,
- what the model provider retains on their side, and for how long,
- how everything is deleted at the end, and who confirms it.

One detail is easy to miss. Chunks and vectors derived from documents with personal data should be treated as personal data too. If a document has to be deleted, for example after an erasure request, its passages must also leave the index. A RAG design makes that a delete operation. A model trained on the data does not.

## Do you need a DPIA?

A data protection impact assessment (Article 35) is required when processing is likely to result in a high risk to people. A prototype over anonymised policy documents is unlikely to reach that bar. A system over HR files, customer communication or special categories of data may well do so.

National supervisory authorities publish lists of processing types that require a DPIA, and the [European Data Protection Board](https://www.edpb.europa.eu/) publishes guidance that is worth reading. Ask early: a DPIA is far easier to write for a clearly scoped prototype than to retrofit for a production system.

## What about access rights inside the company?

GDPR also expects appropriate security (Article 32) and data protection by design (Article 25). For AI over documents, the most common gap is permissions: a chat that can answer from every document will happily tell anyone what is in the HR folder.

For a prototype, the simple answer is to include only documents everyone in the test group may already see. For production, permissions need to be enforced when passages are retrieved, so answers are built only from documents the person asking is allowed to read.

## A short checklist before the first document is shared

- The purpose is written down in one or two sentences.
- The sample contains only what the purpose needs, anonymised where possible.
- Every party that will see the text is listed, with role, location and a DPA.
- Training on your data is excluded in the terms of the service you use.
- Retention and deletion are agreed for documents, index, vectors and logs.
- Your data protection officer has seen the plan and decided whether a DPIA is needed.
- An NDA is signed if the content is sensitive.

## How can a one-night prototype test this safely?

A prototype is a good moment to settle these questions, because the scope is small and the decisions are still cheap to change.

An overnight build for this would typically start in the evening by agreeing which documents go in, in which form, and which AI services may process them. In the morning, alongside the working prototype, you would receive a short list of open decisions: model and hosting options with their data locations, what is logged and for how long, and what changes if the system moves to real data. That gives your data protection officer something concrete to review, before anything larger is built.
