---
title: 'What does an AI assistant for a whole university need?'
description: 'An AI assistant for thousands of students and staff rests on sources, citations and freshness, not on the model. What we learned building the STU AI Platform.'
date: 2026-12-20
key: university-ai-assistant
service: rag_ai_search
draft: false
reviewed: false
---

An AI assistant for a whole university needs four things: a clear list of the sources it may answer from, answers that link back to those sources, a way to keep the sources current, and sign-in that knows who is asking. The language model itself is the smallest worry on that list. Below, each point is worked through on the example of [the STU AI Platform, where we mentored and led the university team](/work/#stubarag), which more than 15,000 students and staff use.

## Why not just give students an ordinary chatbot?

A general-purpose chatbot does not know your faculty's study regulations, this semester's deadlines or which form goes to the study office. Ask it and it either admits it does not know or, worse, says something that only sounds plausible. At a university, where someone files a request or misses a deadline based on the answer, that is a real problem.

That is why an assistant like this is built on RAG: it first finds the relevant passages in university documents and only then writes an answer from them. We explain how RAG works in [What is RAG, and when does a company actually need it?](/blog/what-is-rag/). Here we focus on what changes when a whole university is asking.

## Where may the assistant answer from?

The first decision is not technical. It is a list of sources the university stands behind: study regulations, internal rules, faculty and department pages, the academic calendar, course information. Every source needs an owner who knows whether the text is still valid.

Without that, old versions, drafts and duplicates end up in the index, and the assistant will quote them faithfully. RAG cannot tell a valid regulation from the one that replaced it two years ago. Whoever chooses the sources has to.

## Why does a citation matter more than a polished answer?

A student who gets an answer about the enrolment deadline needs to be able to check it. An answer that links to a specific passage of a specific document lets them do that in seconds. An answer without a source leaves them only trust.

Citations help the people running the system too. When an answer is wrong, the citation shows whether the error came from retrieval (the wrong passage was found), from the source (the passage is out of date) or from generation (the model misread the passage). Each of those is fixed differently.

## How do you serve very different users?

At a university, first-year students, doctoral candidates, lecturers and administrators all ask, and each needs something different. A few things help:

- **Sign-in with the university account.** The assistant knows a member of the university is asking, and access can be managed the way the university is used to.
- **More than one channel.** Some people open the web chat, others ask where they already are, such as Discord. The STU AI Platform supports both.
- **Metadata on sources.** Faculty, validity and document type make it possible to filter out what does not concern the question.
- **An honest "I don't know".** When the sources do not contain the answer, the assistant should say so and point to who can help.

## Why isn't text similarity enough?

University information is full of relationships: a course belongs to a study programme, a programme to a faculty, one regulation refers to another. Pure vector search by similarity does not see those relationships. That is why the STU AI Platform combines classic search with the graph-based approach of [LightRAG](https://arxiv.org/abs/2410.05779), which also uses the relationships between entities in the texts during retrieval.

Graph retrieval is not required equipment for every RAG system. It pays off where the answer depends on how things relate to each other, not only on which passage sounds most similar.

## How do you keep answers current?

A university changes every semester. Deadlines move, regulations are amended, courses appear and disappear. An assistant that answers from last year's sources is worse than none.

In practice that means regular, automatic updates of the sources in the index, removal of outdated versions, and a set of real questions used after every change to check that the answers still hold. Running such a system matters as much as its first version.

## What can a company take from this?

A company with thousands of employees faces the same things as a university: many documents, different groups of people, the need to check a source and content that keeps changing. If you are considering an internal AI assistant, start with a list of sources and a few dozen real questions. A prototype built on them overnight will show whether the answers hold up on your own content.
