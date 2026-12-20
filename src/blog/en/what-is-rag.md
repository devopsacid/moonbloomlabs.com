---
title: 'What is RAG, and when does a company actually need it?'
description: 'RAG lets a language model answer from your own documents and cite them. When it beats plain search or an off-the-shelf chatbot, and when it does not.'
date: 2026-12-19
key: what-is-rag
service: rag_ai_search
draft: false
reviewed: true
---

RAG (retrieval-augmented generation) is a pattern where a language model first retrieves relevant passages from your own documents and then writes an answer based on those passages, citing where each part came from. A company needs it when people ask questions in their own words, the answers live in private documents, and someone has to be able to check the source. If people mostly look for a known file, or the questions are about public knowledge, plain search or an off-the-shelf chatbot is often enough.

## What does RAG actually do?

A language model on its own knows only what was in its training data. It has never seen your contracts, your internal policies or last month's product manual. Ask it about them and it will either say it does not know or, worse, produce a confident answer that sounds right.

RAG closes that gap without retraining the model. The idea was described by Lewis et al. in [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401) (2020), and the basic shape has stayed the same since:

1. **Ingest.** Documents are split into passages (chunks), and each passage is turned into a vector, a numerical representation of its meaning. The vectors go into an index, often alongside a classic keyword index.
2. **Retrieve.** When someone asks a question, the system finds the passages most relevant to it, usually by combining semantic similarity with keyword matching.
3. **Generate.** The model receives the question together with those passages and is instructed to answer only from them, and to say which passage supports which claim.

The model's role shifts from "remember everything" to "read these five pages and answer carefully". That is a job language models do well.

## How is RAG different from plain search?

Search returns documents. RAG returns an answer, with the documents attached as evidence.

That difference matters when:

- the question does not share words with the answer ("Can I take my laptop to a client in Switzerland?" versus a travel policy section titled "Equipment outside the EU"),
- the answer is spread across two or three documents,
- the person asking does not know which document to look for.

Plain search is still the better tool when people know what they want ("the 2025 framework agreement with supplier X") or when they need the whole document, not a sentence from it. Good RAG systems keep a search underneath anyway: retrieval _is_ search, and a weak retrieval step is the most common reason a RAG system gives poor answers.

## Why not just use an off-the-shelf chatbot?

General-purpose assistants have become very capable, and many now let you upload files or connect a drive. For one person working with a handful of documents, that can be enough.

It tends to stop being enough when:

- **The document set is large or changes often.** Uploading files by hand does not scale to thousands of pages that are updated weekly.
- **Access rights matter.** A finance policy and an HR file should not be visible to everyone who can ask a question. Permissions have to be enforced at retrieval time, before anything reaches the model.
- **Answers must be traceable.** If an answer will be acted on, someone needs to click through to the exact passage it came from.
- **You need control over where data goes.** Which model processes the text, where it is hosted, what is logged and for how long are decisions you may want to make yourself rather than inherit from a product's defaults.
- **You want to measure quality.** A custom system can be tested against a fixed set of real questions every time something changes.

## When does a company actually need RAG?

A useful rule of thumb: RAG earns its place when all three of these hold.

1. **The questions are recurring and phrased in natural language.** Your team, your customers or new colleagues ask similar things again and again.
2. **The answers live in your own content.** Manuals, contracts, policies, tickets, specifications, research notes.
3. **A wrong answer has a cost.** So answers need a source that someone can verify.

Typical examples: an internal helpdesk over IT and HR policies, support agents searching product documentation, a legal or compliance team asking questions across contracts, engineers looking up decisions buried in design documents.

## When is RAG the wrong tool?

It is worth being honest about this, because RAG is often proposed by default.

- **The corpus is small and stable.** If everything fits into the model's context window and rarely changes, you can sometimes pass the documents in directly and skip the retrieval layer.
- **The answer is a number in a database.** "How many orders did we ship last week?" is a query against structured data, not a document question. Text-to-SQL or a simple report is a better fit.
- **The documents are wrong or contradictory.** RAG faithfully repeats what it finds. If three versions of a policy disagree, the system will surface that disagreement, which is useful, but it will not resolve it for you.
- **Nobody asks the questions.** If the real problem is that knowledge is never written down, the first step is capturing it, not searching it.

## What makes a RAG system good or bad?

Most of the quality comes from unglamorous parts:

- **Chunking.** Passages that cut a table in half or separate a heading from its paragraph retrieve poorly.
- **Retrieval quality.** Hybrid search (semantic plus keyword) and a re-ranking step usually beat either approach alone.
- **Metadata.** Dates, document owners, versions and permissions let you filter out what is outdated or off-limits.
- **Grounding instructions.** The model should answer from the retrieved text, cite it, and say "I could not find this" when the passages do not contain the answer.
- **Evaluation.** A test set of real questions with expected answers turns "it feels better" into something you can check after every change.

The choice of language model matters less than people expect. A strong model on top of poor retrieval still gives poor answers.

## How can a one-night prototype test whether you need RAG?

You do not need to decide on a platform to find out whether RAG fits your problem. A prototype over a representative sample of your documents answers the question that matters first: do the answers hold up on your own content?

A useful overnight test looks like this:

- a sample of documents that reflects the real mix of formats and quality, anonymised where possible,
- a small set of real questions your team actually asks, with the answers you would expect,
- a working chat that answers those questions and cites the source passage for each answer,
- a short list of open decisions for the morning: which model, where it is hosted, how access rights should work, which sources to add next.

If the answers are good, you have evidence for the next step. If they are not, the test set usually shows why, whether that is retrieval, the documents themselves or a question that RAG should not be answering at all. Either way, you decide with something working in front of you rather than a slide.
